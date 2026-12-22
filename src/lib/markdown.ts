import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import {
  bundledLanguages,
  createHighlighter,
  type BundledLanguage,
  type Highlighter,
} from "shiki";
import { unified } from "unified";

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RenderedMarkdown {
  html: string;
  toc: TocItem[];
  readingMinutes: number;
}

interface HastText {
  type: "text";
  value: string;
}

interface HastElement {
  type: "element";
  tagName: string;
  properties: Record<string, unknown>;
  children: HastChild[];
}

interface HastCommentOrRaw {
  type: string;
  value?: string;
  children?: HastChild[];
}

type HastChild = HastElement | HastText | HastCommentOrRaw;

interface HastRoot {
  type: "root";
  children: HastChild[];
}

const PRELOADED_LANGUAGES: BundledLanguage[] = [
  "ts",
  "tsx",
  "js",
  "jsx",
  "json",
  "yaml",
  "sql",
  "bash",
  "sh",
  "java",
  "python",
  "go",
  "dockerfile",
  "xml",
  "markdown",
  "diff",
  "html",
  "css",
];

let highlighterPromise: Promise<Highlighter> | null = null;

async function getMarkdownHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["vitesse-light", "vitesse-dark"],
      langs: PRELOADED_LANGUAGES,
    });
  }
  return highlighterPromise;
}

function isHastElement(node: HastChild): node is HastElement {
  return node.type === "element" && typeof (node as HastElement).tagName === "string";
}

function extractText(node: HastChild): string {
  if (node.type === "text" && typeof node.value === "string") {
    return node.value;
  }
  if ("children" in node && Array.isArray(node.children)) {
    return node.children.map(extractText).join("");
  }
  return "";
}

function slugifyHeading(text: string, seen: Map<string, number>): string {
  const base = text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  const normalizedBase = base || "section";
  const count = seen.get(normalizedBase) ?? 0;
  seen.set(normalizedBase, count + 1);
  return count === 0 ? normalizedBase : `${normalizedBase}-${count + 1}`;
}

function sanitizeHref(rawHref: unknown): string {
  if (typeof rawHref !== "string") return "#";
  const trimmed = rawHref.trim();
  if (!trimmed) return "#";

  const lowered = trimmed.toLowerCase();
  if (
    lowered.startsWith("javascript:") ||
    lowered.startsWith("vbscript:") ||
    lowered.startsWith("data:")
  ) {
    return "#";
  }

  return trimmed;
}

function extractLanguageFromCodeNode(codeNode: HastElement): string {
  const classNames = codeNode.properties.className;
  if (Array.isArray(classNames)) {
    for (const item of classNames) {
      if (typeof item === "string" && item.startsWith("language-")) {
        return item.slice("language-".length).trim().toLowerCase() || "text";
      }
    }
  } else if (typeof classNames === "string" && classNames.startsWith("language-")) {
    return classNames.slice("language-".length).trim().toLowerCase() || "text";
  }
  return "text";
}

async function highlightCodeBlock(
  code: string,
  requestedLang: string,
): Promise<HastElement> {
  const highlighter = await getMarkdownHighlighter();
  const normalizedLang = requestedLang || "text";

  let effectiveLang: string = "text";
  if (normalizedLang !== "text" && normalizedLang in bundledLanguages) {
    const loaded = highlighter.getLoadedLanguages();
    if (!loaded.includes(normalizedLang)) {
      await highlighter.loadLanguage(normalizedLang as BundledLanguage);
    }
    effectiveLang = normalizedLang;
  }

  const hast = (await highlighter.codeToHast(code, {
    lang: effectiveLang,
    themes: {
      light: "vitesse-light",
      dark: "vitesse-dark",
    },
    defaultColor: false,
  })) as unknown as HastRoot;

  const preElement = hast.children.find(isHastElement);

  const headerNode: HastElement = {
    type: "element",
    tagName: "div",
    properties: { className: ["code-block-header"] },
    children: [
      {
        type: "element",
        tagName: "span",
        properties: { className: ["code-block-lang"] },
        children: [{ type: "text", value: normalizedLang }],
      },
      {
        type: "element",
        tagName: "button",
        properties: {
          type: "button",
          className: ["code-block-copy"],
          "data-code-copy": "true",
          "aria-label": "Copy code snippet",
        },
        children: [{ type: "text", value: "Copy" }],
      },
    ],
  };

  const fallbackPre: HastElement = {
    type: "element",
    tagName: "pre",
    properties: { className: ["shiki"] },
    children: [
      {
        type: "element",
        tagName: "code",
        properties: {},
        children: [{ type: "text", value: code }],
      },
    ],
  };

  return {
    type: "element",
    tagName: "div",
    properties: {
      className: ["code-block"],
      "data-language": normalizedLang,
      ...(normalizedLang === "mermaid" ? { "data-mermaid": "true" } : {}),
    },
    children: [headerNode, preElement ?? fallbackPre],
  };
}

async function transformHastTree(root: HastRoot, toc: TocItem[]): Promise<void> {
  const headingCounts = new Map<string, number>();

  async function walkChildren(children: HastChild[]): Promise<HastChild[]> {
    const nextChildren: HastChild[] = [];

    for (const child of children) {
      if (!isHastElement(child)) {
        nextChildren.push(child);
        continue;
      }

      if (child.tagName === "h2" || child.tagName === "h3") {
        const text = extractText(child).trim();
        const id = slugifyHeading(text, headingCounts);
        child.properties = { ...child.properties, id };
        if (text) {
          toc.push({
            id,
            text,
            level: child.tagName === "h2" ? 2 : 3,
          });
        }
        nextChildren.push(child);
        continue;
      }

      if (child.tagName === "a") {
        const safeHref = sanitizeHref(child.properties.href);
        const isExternal = /^https?:\/\//i.test(safeHref);
        child.properties = {
          ...child.properties,
          href: safeHref,
          ...(isExternal
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {}),
        };
      }

      if (child.tagName === "pre") {
        const codeNode = child.children.find(
          (inner): inner is HastElement =>
            isHastElement(inner) && inner.tagName === "code",
        );

        if (codeNode) {
          const rawCode = extractText(codeNode).replace(/\n$/, "");
          const lang = extractLanguageFromCodeNode(codeNode);
          const wrappedBlock = await highlightCodeBlock(rawCode, lang);
          nextChildren.push(wrappedBlock);
          continue;
        }
      }

      if (Array.isArray(child.children) && child.children.length > 0) {
        child.children = await walkChildren(child.children);
      }

      nextChildren.push(child);
    }

    return nextChildren;
  }

  root.children = await walkChildren(root.children);
}

/**
 * Estimates Korean/English technical reading time in whole minutes.
 */
export function calculateReadingMinutes(markdown: string): number {
  const codeBlockRegex = /```[\s\S]*?```/g;
  const codeBlocks = markdown.match(codeBlockRegex) ?? [];
  const codeLines = codeBlocks.reduce((acc, block) => {
    const lines = block
      .split("\n")
      .slice(1, -1)
      .filter((line) => line.trim().length > 0);
    return acc + lines.length;
  }, 0);

  const proseWithoutCode = markdown
    .replace(codeBlockRegex, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`#>*_|~\-]+/g, " ");

  const compactProseLength = proseWithoutCode.replace(/\s+/g, "").length;
  const minutes = compactProseLength / 450 + codeLines / 25;
  return Math.max(1, Math.round(minutes));
}

/**
 * Renders a standalone fenced code snippet into a dual-theme Shiki `.code-block` HTML string
 * compatible with `CodeCopyEnhancer`.
 */
export async function highlightCodeHtml(
  code: string,
  requestedLang: string,
): Promise<string> {
  const block = await highlightCodeBlock(code.replace(/\n$/, ""), requestedLang);
  const processor = unified().use(rehypeStringify);
  return processor.stringify({
    type: "root",
    children: [block],
  } as unknown as Parameters<typeof processor.stringify>[0]);
}

/**
 * Compiles Markdown on the server with GFM support, heading IDs, sticky TOC extraction,
 * dual-theme Shiki syntax highlighting, and reading time calculation.
 */
export async function renderMarkdown(markdown: string): Promise<RenderedMarkdown> {
  const toc: TocItem[] = [];
  const readingMinutes = calculateReadingMinutes(markdown);

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(() => async (tree) => {
      await transformHastTree(tree as unknown as HastRoot, toc);
    })
    .use(rehypeStringify)
    .process(markdown);

  return {
    html: String(file),
    toc,
    readingMinutes,
  };
}
