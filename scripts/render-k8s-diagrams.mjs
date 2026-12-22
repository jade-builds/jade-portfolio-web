import { createRequire } from "node:module";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const CHROME_PATH =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUTPUT_DIR = path.join(ROOT_DIR, "public", "diagrams", "k8s");
const MANIFEST_PATH = path.join(
  ROOT_DIR,
  "src",
  "content",
  "kubernetes",
  "diagram-manifest.json",
);

const PADDING = 24;
const VIEWPORT_WIDTH = 1200;
const VIEWPORT_HEIGHT = 900;
const DEVICE_SCALE_FACTOR = 2;
const FONT_FAMILY =
  "'Apple SD Gothic Neo', 'Pretendard', -apple-system, sans-serif";

const THEMES = {
  light: {
    background: "#FFFFFF",
    nodeBg: "#FFFFFF",
    nodeBorder: "#09090B",
    clusterBg: "#FAFAFA",
    clusterBorder: "#D4D4D8",
    text: "#09090B",
    line: "#52525B",
    accentFill: "#EEF4FF",
    accentStroke: "#0055FF",
    warnFill: "#FFF7ED",
    warnStroke: "#EA580C",
    classDefs: [
      "classDef accent fill:#EEF4FF,stroke:#0055FF,color:#09090B,stroke-width:1.5px;",
      "classDef warn fill:#FFF7ED,stroke:#EA580C,color:#09090B,stroke-width:1.5px;",
    ],
  },
  dark: {
    background: "#111114",
    nodeBg: "#18181B",
    nodeBorder: "#3F3F46",
    clusterBg: "#09090B",
    clusterBorder: "#27272A",
    text: "#FAFAFA",
    line: "#A1A1AA",
    accentFill: "#172554",
    accentStroke: "#60A5FA",
    warnFill: "#2B180B",
    warnStroke: "#FB923C",
    classDefs: [
      "classDef accent fill:#172554,stroke:#60A5FA,color:#FAFAFA,stroke-width:1.5px;",
      "classDef warn fill:#2B180B,stroke:#FB923C,color:#FAFAFA,stroke-width:1.5px;",
    ],
  },
};

const TEST_SAMPLE_MERMAID = `flowchart LR
  User["사용자 요청 (kubectl apply)"]:::accent --> API["API Server<br/>인증·인가 및 검증"]
  subgraph CP["Control Plane (제어 플레인)"]
    direction TB
    API --> ETCD[("etcd<br/>클러스터 상태 저장소")]
    API --> Sched["kube-scheduler<br/>노드 배치 결정"]
    API --> CM["Controller Manager<br/>원하는 상태(Desired State) 조정"]
  end
  subgraph WN["Worker Node (워커 노드)"]
    direction TB
    Kubelet["kubelet<br/>파드 라이프사이클 관리"] --> Pod["Pod 컨테이너 실행"]
    WarnBox["리소스 부족 시 Pending / Evicted"]:::warn
  end
  Sched -.->|"바인딩 결정"| Kubelet
  Kubelet -.->|"상태 보고"| API`;

function buildThemeConfig(theme) {
  return {
    startOnLoad: false,
    securityLevel: "loose",
    theme: "base",
    fontFamily: FONT_FAMILY,
    htmlLabels: true,
    flowchart: {
      htmlLabels: true,
      useMaxWidth: false,
      padding: 18,
      nodeSpacing: 42,
      rankSpacing: 52,
    },
    sequence: {
      useMaxWidth: false,
    },
    themeVariables: {
      background: theme.background,
      fontFamily: FONT_FAMILY,
      fontSize: "14px",
      primaryColor: theme.nodeBg,
      primaryBorderColor: theme.nodeBorder,
      primaryTextColor: theme.text,
      secondaryColor: theme.clusterBg,
      secondaryBorderColor: theme.clusterBorder,
      secondaryTextColor: theme.text,
      tertiaryColor: theme.clusterBg,
      tertiaryBorderColor: theme.clusterBorder,
      tertiaryTextColor: theme.text,
      mainBkg: theme.nodeBg,
      nodeBorder: theme.nodeBorder,
      clusterBkg: theme.clusterBg,
      clusterBorder: theme.clusterBorder,
      lineColor: theme.line,
      textColor: theme.text,
      titleColor: theme.text,
      edgeLabelBackground: theme.background,
      actorBkg: theme.nodeBg,
      actorBorder: theme.nodeBorder,
      actorTextColor: theme.text,
      actorLineColor: theme.line,
      signalColor: theme.line,
      signalTextColor: theme.text,
      labelBoxBkgColor: theme.clusterBg,
      labelBoxBorderColor: theme.clusterBorder,
      labelTextColor: theme.text,
      loopTextColor: theme.text,
      noteBkgColor: theme.accentFill,
      noteBorderColor: theme.accentStroke,
      noteTextColor: theme.text,
      activationBkgColor: theme.clusterBg,
      activationBorderColor: theme.nodeBorder,
    },
    themeCSS: `
      .node rect,
      .node polygon,
      .node path,
      .node circle,
      .node ellipse {
        stroke-width: 1.5px;
      }
      .node rect {
        rx: 2px;
        ry: 2px;
      }
      .cluster rect {
        fill: ${theme.clusterBg};
        stroke: ${theme.clusterBorder};
        stroke-width: 1.25px;
        rx: 2px;
        ry: 2px;
      }
      .cluster-label .nodeLabel,
      .cluster-label span,
      .cluster-label p {
        color: ${theme.text};
        font-weight: 600;
      }
      .edgePath .path,
      .flowchart-link {
        stroke: ${theme.line};
        stroke-width: 1.5px;
      }
      .edgeLabel,
      .edgeLabel rect,
      .labelBkg {
        background-color: ${theme.background};
        fill: ${theme.background};
      }
      .edgeLabel span,
      .edgeLabel p {
        color: ${theme.text};
      }
      .nodeLabel,
      .nodeLabel p,
      .nodeLabel span,
      .label {
        font-family: ${FONT_FAMILY};
      }
    `,
  };
}

function prepareMermaidSource(rawCode, theme) {
  const code = rawCode.trim();
  const stripped = code
    .replace(/^\s*---[\s\S]*?---\s*/g, "")
    .replace(/^(?:\s*%%[^\n]*\n)+/g, "");
  if (/^(?:flowchart|graph)\b/i.test(stripped)) {
    return `${code}\n${theme.classDefs.join("\n")}`;
  }
  return code;
}

async function createThemePage(browser, mermaidScriptPath, themeName, theme) {
  const page = await browser.newPage();
  await page.setViewport({
    width: VIEWPORT_WIDTH,
    height: VIEWPORT_HEIGHT,
    deviceScaleFactor: DEVICE_SCALE_FACTOR,
  });

  page.on("pageerror", (err) => {
    console.error(`[${themeName}] pageerror:`, err.message);
  });

  const html = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: ${theme.background};
      color: ${theme.text};
      font-family: ${FONT_FAMILY};
      -webkit-font-smoothing: antialiased;
    }
    body {
      padding: 36px;
    }
    #stage {
      display: inline-block;
      line-height: 1;
    }
    #stage svg {
      max-width: none !important;
      height: auto;
      display: block;
    }
  </style>
</head>
<body>
  <div id="stage"></div>
</body>
</html>`;

  await page.setContent(html, { waitUntil: "domcontentloaded" });
  await page.addScriptTag({ path: mermaidScriptPath });

  const config = buildThemeConfig(theme);
  await page.evaluate((cfg) => {
    if (!window.mermaid) {
      throw new Error("window.mermaid failed to load from local bundle");
    }
    window.mermaid.initialize(cfg);
  }, config);

  return page;
}

async function renderDiagramToPng(
  page,
  renderId,
  rawMermaid,
  theme,
  outputPath,
) {
  await page.setViewport({
    width: VIEWPORT_WIDTH,
    height: VIEWPORT_HEIGHT,
    deviceScaleFactor: DEVICE_SCALE_FACTOR,
  });

  const source = prepareMermaidSource(rawMermaid, theme);

  const bbox = await page.evaluate(
    async ({ id, code }) => {
      const stage = document.getElementById("stage");
      stage.innerHTML = "";

      await window.mermaid.parse(code);
      const { svg } = await window.mermaid.render(id, code);
      stage.innerHTML = svg;

      const svgEl = stage.querySelector("svg");
      if (!svgEl) {
        throw new Error("Rendered output does not contain an <svg> element");
      }
      if (
        svgEl.getAttribute("aria-roledescription") === "error" ||
        svgEl.querySelector(".error-icon")
      ) {
        throw new Error("Mermaid rendered an error SVG");
      }

      svgEl.querySelectorAll(".node rect, .cluster rect").forEach((rect) => {
        const currentRx = Number.parseFloat(rect.getAttribute("rx") || "0");
        if (Number.isNaN(currentRx) || currentRx <= 10) {
          rect.setAttribute("rx", "2");
          rect.setAttribute("ry", "2");
        }
      });

      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      await new Promise((resolve) => setTimeout(resolve, 30));

      const rect = svgEl.getBoundingClientRect();
      return {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    },
    { id: renderId, code: source },
  );

  if (!bbox || !Number.isFinite(bbox.width) || !Number.isFinite(bbox.height)) {
    throw new Error(`Invalid SVG bounding box for ${renderId}`);
  }

  const clipX = Math.max(0, Math.floor(bbox.left - PADDING));
  const clipY = Math.max(0, Math.floor(bbox.top - PADDING));
  const clipWidth = Math.ceil(bbox.width + PADDING * 2);
  const clipHeight = Math.ceil(bbox.height + PADDING * 2);

  if (clipWidth < 100 || clipHeight < 60) {
    throw new Error(
      `Rendered diagram too small (${clipWidth}x${clipHeight} < 100x60) for ${renderId}`,
    );
  }

  const neededWidth = Math.max(VIEWPORT_WIDTH, clipX + clipWidth + PADDING);
  const neededHeight = Math.max(VIEWPORT_HEIGHT, clipY + clipHeight + PADDING);
  if (neededWidth > VIEWPORT_WIDTH || neededHeight > VIEWPORT_HEIGHT) {
    await page.setViewport({
      width: neededWidth,
      height: neededHeight,
      deviceScaleFactor: DEVICE_SCALE_FACTOR,
    });
  }

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await page.screenshot({
    path: outputPath,
    type: "png",
    clip: {
      x: clipX,
      y: clipY,
      width: clipWidth,
      height: clipHeight,
    },
  });

  return { width: clipWidth, height: clipHeight };
}

async function readPngDimensions(filePath) {
  const buf = await fs.readFile(filePath);
  if (buf.length < 24 || buf.toString("ascii", 1, 4) !== "PNG") {
    throw new Error(`Invalid PNG file: ${filePath}`);
  }
  return {
    pixelWidth: buf.readUInt32BE(16),
    pixelHeight: buf.readUInt32BE(20),
  };
}

async function runTestMode(browser, mermaidScriptPath) {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "k8s-diagram-test-"));
  const lightPath = path.join(tempDir, "sample-light.png");
  const darkPath = path.join(tempDir, "sample-dark.png");

  const lightPage = await createThemePage(
    browser,
    mermaidScriptPath,
    "light",
    THEMES.light,
  );
  let lightSize;
  try {
    lightSize = await renderDiagramToPng(
      lightPage,
      "k8s-test-light",
      TEST_SAMPLE_MERMAID,
      THEMES.light,
      lightPath,
    );
  } finally {
    await lightPage.close();
  }

  const darkPage = await createThemePage(
    browser,
    mermaidScriptPath,
    "dark",
    THEMES.dark,
  );
  let darkSize;
  try {
    darkSize = await renderDiagramToPng(
      darkPage,
      "k8s-test-dark",
      TEST_SAMPLE_MERMAID,
      THEMES.dark,
      darkPath,
    );
  } finally {
    await darkPage.close();
  }

  const lightPng = await readPngDimensions(lightPath);
  const darkPng = await readPngDimensions(darkPath);

  console.log(
    JSON.stringify(
      {
        mode: "test",
        tempDir,
        light: { path: lightPath, logical: lightSize, png: lightPng },
        dark: { path: darkPath, logical: darkSize, png: darkPng },
      },
      null,
      2,
    ),
  );
}

async function runBatchMode(browser, mermaidScriptPath) {
  const { getPublishedK8sTopics } = await import(
    "../src/content/kubernetes/index.ts"
  );
  const topics = getPublishedK8sTopics().filter((topic) => {
    const hasMermaid = Boolean(topic.architectureMermaid?.trim());
    if (!hasMermaid) {
      console.warn(`[warn] Skipping "${topic.slug}": missing architectureMermaid`);
    }
    return hasMermaid;
  });

  if (topics.length === 0) {
    throw new Error("No topics with architectureMermaid were found to render.");
  }

  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const results = new Map();

  const lightPage = await createThemePage(
    browser,
    mermaidScriptPath,
    "light",
    THEMES.light,
  );
  try {
    for (let i = 0; i < topics.length; i += 1) {
      const topic = topics[i];
      const lightFilename = `${topic.slug}-light.png`;
      const lightOutPath = path.join(OUTPUT_DIR, lightFilename);
      const safeId = topic.slug.replace(/[^a-zA-Z0-9_-]/g, "_");
      const lightSize = await renderDiagramToPng(
        lightPage,
        `k8s-${safeId}-light-${i}`,
        topic.architectureMermaid.trim(),
        THEMES.light,
        lightOutPath,
      );
      results.set(topic.slug, { lightFilename, lightSize });
    }
  } finally {
    await lightPage.close();
  }

  const darkPage = await createThemePage(
    browser,
    mermaidScriptPath,
    "dark",
    THEMES.dark,
  );
  const manifest = {};
  try {
    for (let i = 0; i < topics.length; i += 1) {
      const topic = topics[i];
      const darkFilename = `${topic.slug}-dark.png`;
      const darkOutPath = path.join(OUTPUT_DIR, darkFilename);
      const safeId = topic.slug.replace(/[^a-zA-Z0-9_-]/g, "_");
      const darkSize = await renderDiagramToPng(
        darkPage,
        `k8s-${safeId}-dark-${i}`,
        topic.architectureMermaid.trim(),
        THEMES.dark,
        darkOutPath,
      );
      const { lightFilename, lightSize } = results.get(topic.slug);
      manifest[topic.slug] = {
        width: Math.max(lightSize.width, darkSize.width),
        height: Math.max(lightSize.height, darkSize.height),
        light: `/diagrams/k8s/${lightFilename}`,
        dark: `/diagrams/k8s/${darkFilename}`,
      };
      console.log(
        `[ok] ${topic.slug} -> light (${lightSize.width}x${lightSize.height}), dark (${darkSize.width}x${darkSize.height})`,
      );
    }
  } finally {
    await darkPage.close();
  }

  await fs.writeFile(
    MANIFEST_PATH,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );
  console.log(
    `[done] Rendered ${topics.length} diagram pair(s). Manifest written to ${MANIFEST_PATH}`,
  );
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const isTest = args.has("--test");

  await fs.access(CHROME_PATH);
  const mermaidScriptPath = require.resolve("mermaid/dist/mermaid.min.js");

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    protocolTimeout: 30000,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--font-render-hinting=none",
    ],
  });

  try {
    if (isTest) {
      await runTestMode(browser, mermaidScriptPath);
    } else {
      await runBatchMode(browser, mermaidScriptPath);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("[render-k8s-diagrams] Failed:", err);
  process.exit(1);
});
