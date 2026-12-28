import fs from "node:fs";
import path from "node:path";
import { getPublishedProblems, getProblemDetailBySlug } from "../src/content/algorithm";
import type { AlgorithmApproach, AlgorithmCategoryId, AlgorithmProblemDetail } from "../src/content/algorithm/types";
import { getPublishedCsTopics } from "../src/content/cs-architecture";
import { DRAWIO_SAMPLES } from "../src/content/diagrams/drawio-samples";
import { getPublishedKafkaTopics } from "../src/content/kafka";
import { getPublishedK8sTopics } from "../src/content/kubernetes";
import type { K8sTopicDetail } from "../src/content/kubernetes/types";
import { getPublishedRedisTopics } from "../src/content/redis";
import type { StudyTopicDetail } from "../src/content/study-hub/types";

interface FlowStepOut {
  label: string;
  caption: string;
  activeNodeIds: string[];
  activeEdgeIds: string[];
  warnNodeIds?: string[];
  stateChips?: string[];
}

interface GeneratedDiagramEntry {
  title: string;
  subtitle: string;
  downloadHref: string;
  xml: string;
  flowSteps: FlowStepOut[];
}

function sanitizeLabel(raw: string): string {
  return raw
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/\\n/g, "\n")
    .replace(/<[A-Za-z0-9_,\s\[\]]+>/g, "") // strip Java/TS generics like <Integer>
    .replace(/[`"']/g, "")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
}

function escapeXmlAttr(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "&lt;br/&gt;");
}

function trunc(text: string, maxLen: number): string {
  const oneLine = text.replace(/\n/g, " · ");
  if (oneLine.length <= maxLen) return oneLine;
  return `${oneLine.slice(0, maxLen - 1)}…`;
}

function wrapXml(diagramId: string, name: string, width: number, height: number, cellsXml: string): string {
  return `<mxfile host="app.diagrams.net">
  <diagram id="${diagramId}" name="${escapeXmlAttr(name)}">
    <mxGraphModel dx="900" dy="540" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${width}" pageHeight="${height}">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
${cellsXml}
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`;
}

interface ParsedNode {
  id: string;
  label: string;
  shape: "rect" | "rounded" | "db" | "diamond";
  tone: "default" | "accent" | "warn";
  subgraph?: string;
}

interface ParsedEdge {
  from: string;
  to: string;
  label?: string;
  dashed: boolean;
}

function parseMermaidFlow(mermaid: string): {
  direction: "LR" | "TD";
  nodes: ParsedNode[];
  edges: ParsedEdge[];
} {
  const lines = mermaid.split(/\r?\n/);
  const firstLine = (lines[0] ?? "").trim();
  const direction: "LR" | "TD" =
    firstLine.includes("TD") || firstLine.includes("TB") ? "TD" : "LR";

  const nodeMap = new Map<string, ParsedNode>();
  const edges: ParsedEdge[] = [];
  const classAssignments: { ids: string[]; tone: "accent" | "warn" }[] = [];
  const subStack: string[] = [];

  const parseTok = (token: string) => {
    const t = token.trim();
    if (!t) return null;
    let tone: "accent" | "warn" | undefined;
    let body = t;
    const tm = body.match(/:::(warn|accent)$/);
    if (tm) {
      tone = tm[1] as "accent" | "warn";
      body = body.slice(0, tm.index).trim();
    }
    let m = body.match(/^([A-Za-z0-9_-]+)\[\((.+)\)\]$/);
    if (m) return { id: m[1], label: sanitizeLabel(m[2]), shape: "db" as const, tone };
    m = body.match(/^([A-Za-z0-9_-]+)\[(.+)\]$/);
    if (m) return { id: m[1], label: sanitizeLabel(m[2]), shape: "rect" as const, tone };
    m = body.match(/^([A-Za-z0-9_-]+)\{(.+)\}$/);
    if (m) return { id: m[1], label: sanitizeLabel(m[2]), shape: "diamond" as const, tone };
    m = body.match(/^([A-Za-z0-9_-]+)\((.+)\)$/);
    if (m) return { id: m[1], label: sanitizeLabel(m[2]), shape: "rounded" as const, tone };
    m = body.match(/^([A-Za-z0-9_-]+)$/);
    if (m) return { id: m[1], tone };
    return null;
  };

  const upsert = (tok: ReturnType<typeof parseTok>) => {
    if (!tok) return;
    const cur = nodeMap.get(tok.id);
    if (!cur) {
      nodeMap.set(tok.id, {
        id: tok.id,
        label: tok.label ?? tok.id,
        shape: tok.shape ?? "rounded",
        tone: tok.tone ?? "default",
        subgraph: subStack[subStack.length - 1],
      });
    } else {
      if (tok.label) cur.label = tok.label;
      if (tok.shape) cur.shape = tok.shape;
      if (tok.tone) cur.tone = tok.tone;
      if (!cur.subgraph && subStack.length > 0) {
        cur.subgraph = subStack[subStack.length - 1];
      }
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (
      !line ||
      line.startsWith("%%") ||
      line.startsWith("flowchart") ||
      line.startsWith("graph") ||
      line.startsWith("direction") ||
      line.startsWith("classDef") ||
      line.startsWith("style ") ||
      line.startsWith("linkStyle")
    ) {
      continue;
    }
    if (line.startsWith("subgraph ")) {
      const sm = line.match(/subgraph\s+(?:[A-Za-z0-9_-]+\s*)?\[?["']?([^"'\]]+)["']?\]?/);
      subStack.push(sm ? sanitizeLabel(sm[1]) : "Group");
      continue;
    }
    if (line === "end") {
      subStack.pop();
      continue;
    }
    const cm = line.match(/^class\s+([A-Za-z0-9_,-]+)\s+(warn|accent)/);
    if (cm) {
      classAssignments.push({
        ids: cm[1].split(",").map((s) => s.trim()),
        tone: cm[2] as "accent" | "warn",
      });
      continue;
    }
    const em = line.match(/^(.+?)\s*(<-->|-->|-.->|==>|--)\s*(?:\|([^|]+)\|\s*)?(.+)$/);
    if (em) {
      const left = parseTok(em[1]);
      const right = parseTok(em[4]);
      if (left && right) {
        upsert(left);
        upsert(right);
        edges.push({
          from: left.id,
          to: right.id,
          label: em[3] ? sanitizeLabel(em[3]) : undefined,
          dashed: em[2] === "-.->",
        });
      }
      continue;
    }
    const single = parseTok(line);
    if (single) upsert(single);
  }

  for (const a of classAssignments) {
    for (const id of a.ids) {
      const n = nodeMap.get(id);
      if (n) n.tone = a.tone;
    }
  }

  return { direction, nodes: Array.from(nodeMap.values()), edges };
}

function buildDrawioFromMermaid(
  slug: string,
  title: string,
  subtitle: string,
  mermaid: string,
  trap?: { trap: string; fix: string },
): GeneratedDiagramEntry {
  const trimmed = mermaid.trim();
  if (trimmed.startsWith("sequenceDiagram")) {
    return buildDrawioFromSequence(slug, title, subtitle, trimmed, trap);
  }

  const { direction, nodes, edges } = parseMermaidFlow(trimmed);
  if (nodes.length === 0) {
    // Fallback minimal 2-node vertical diagram
    const xml = wrapXml(
      slug,
      title,
      720,
      240,
      `        <mxCell id="n1" value="${escapeXmlAttr(trunc(title, 24))}" style="rounded=1;" vertex="1" parent="1"><mxGeometry x="220" y="30" width="280" height="56" as="geometry" /></mxCell>
        <mxCell id="n2" value="${escapeXmlAttr(trunc(subtitle, 28))}" style="rounded=1;" vertex="1" parent="1"><mxGeometry x="220" y="130" width="280" height="56" as="geometry" /></mxCell>
        <mxCell id="e1" value="실행 흐름" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="n1" target="n2"><mxGeometry relative="1" as="geometry" /></mxCell>`,
    );
    return {
      title,
      subtitle,
      downloadHref: `/diagrams/drawio/${slug}.drawio`,
      xml,
      flowSteps: [
        {
          label: "핵심 구조",
          caption: subtitle,
          activeNodeIds: ["n1", "n2"],
          activeEdgeIds: ["e1"],
          stateChips: ["아키텍처 개요"],
        },
      ],
    };
  }

  // BFS Topological layers
  const inDeg = new Map<string, number>();
  const adj = new Map<string, string[]>();
  nodes.forEach((n) => {
    inDeg.set(n.id, 0);
    adj.set(n.id, []);
  });
  edges.forEach((e) => {
    if (e.from !== e.to) {
      adj.get(e.from)?.push(e.to);
      inDeg.set(e.to, (inDeg.get(e.to) ?? 0) + 1);
    }
  });
  const layerOf = new Map<string, number>();
  const q: string[] = [];
  nodes.forEach((n) => {
    if ((inDeg.get(n.id) ?? 0) === 0) {
      q.push(n.id);
      layerOf.set(n.id, 0);
    }
  });
  if (q.length === 0) {
    q.push(nodes[0].id);
    layerOf.set(nodes[0].id, 0);
  }
  let head = 0;
  while (head < q.length) {
    const u = q[head++];
    const curL = layerOf.get(u) ?? 0;
    for (const v of adj.get(u) ?? []) {
      if (!layerOf.has(v)) {
        layerOf.set(v, curL + 1);
        q.push(v);
      }
    }
  }
  nodes.forEach((n) => {
    if (!layerOf.has(n.id)) layerOf.set(n.id, 0);
  });

  const layers = new Map<number, ParsedNode[]>();
  nodes.forEach((n) => {
    const l = layerOf.get(n.id) ?? 0;
    const arr = layers.get(l) ?? [];
    arr.push(n);
    layers.set(l, arr);
  });
  const sortedLayers = Array.from(layers.keys()).sort((a, b) => a - b);

  // Use vertical layout when TD or when >=5 layers, otherwise 2D/horizontal
  const useVertical = direction === "TD" || sortedLayers.length >= 5;
  const cells: string[] = [];
  const boxW = useVertical ? 176 : 154;
  const boxH = 56;
  let canvasW = 740;
  let canvasH = 260;

  if (useVertical) {
    const maxCols = Math.max(...sortedLayers.map((l) => (layers.get(l) ?? []).length), 1);
    canvasW = Math.max(720, maxCols * (boxW + 28) + 48);
    canvasH = sortedLayers.length * (boxH + 46) + 32;
    sortedLayers.forEach((l, rowIdx) => {
      const rowNodes = layers.get(l) ?? [];
      const totalW = rowNodes.length * boxW + (rowNodes.length - 1) * 24;
      const startX = Math.max(20, (canvasW - totalW) / 2);
      const y = 20 + rowIdx * (boxH + 46);
      rowNodes.forEach((n, colIdx) => {
        const x = Math.round(startX + colIdx * (boxW + 24));
        const style =
          n.shape === "db"
            ? "shape=cylinder3;"
            : n.shape === "diamond"
              ? "rhombus;"
              : n.shape === "rect"
                ? "rounded=0;"
                : "rounded=1;";
        const label = trunc(n.label, 28);
        cells.push(
          `        <mxCell id="${n.id}" value="${escapeXmlAttr(label)}" style="${style}" vertex="1" parent="1"><mxGeometry x="${x}" y="${y}" width="${boxW}" height="${boxH}" as="geometry" /></mxCell>`,
        );
      });
    });
  } else {
    const maxRows = Math.max(...sortedLayers.map((l) => (layers.get(l) ?? []).length), 1);
    canvasW = Math.max(740, sortedLayers.length * (boxW + 36) + 40);
    canvasH = Math.max(240, maxRows * (boxH + 26) + 40);
    sortedLayers.forEach((l, colIdx) => {
      const colNodes = layers.get(l) ?? [];
      const totalH = colNodes.length * boxH + (colNodes.length - 1) * 22;
      const startY = Math.max(20, (canvasH - totalH) / 2);
      const x = 20 + colIdx * (boxW + 36);
      colNodes.forEach((n, rowIdx) => {
        const y = Math.round(startY + rowIdx * (boxH + 22));
        const style =
          n.shape === "db"
            ? "shape=cylinder3;"
            : n.shape === "diamond"
              ? "rhombus;"
              : n.shape === "rect"
                ? "rounded=0;"
                : "rounded=1;";
        const label = trunc(n.label, 26);
        cells.push(
          `        <mxCell id="${n.id}" value="${escapeXmlAttr(label)}" style="${style}" vertex="1" parent="1"><mxGeometry x="${x}" y="${y}" width="${boxW}" height="${boxH}" as="geometry" /></mxCell>`,
        );
      });
    });
  }

  const edgeIdsByFromLayer = new Map<number, string[]>();
  edges.forEach((e, idx) => {
    const eid = `e${idx + 1}`;
    const style = `edgeStyle=orthogonalEdgeStyle;${e.dashed ? "dashed=1;" : ""}`;
    const lbl = e.label ? escapeXmlAttr(trunc(e.label, 18)) : "";
    cells.push(
      `        <mxCell id="${eid}" value="${lbl}" style="${style}" edge="1" parent="1" source="${e.from}" target="${e.to}"><mxGeometry relative="1" as="geometry" /></mxCell>`,
    );
    const fl = layerOf.get(e.from) ?? 0;
    const list = edgeIdsByFromLayer.get(fl) ?? [];
    list.push(eid);
    edgeIdsByFromLayer.set(fl, list);
  });

  const flowSteps: FlowStepOut[] = sortedLayers.map((l, idx) => {
    const lNodes = layers.get(l) ?? [];
    const activeEdges = edgeIdsByFromLayer.get(l) ?? [];
    const names = lNodes.map((n) => trunc(n.label, 20)).join(" · ");
    return {
      label: trunc(lNodes[0]?.label ?? `단계 ${idx + 1}`, 15),
      caption: `${names}`,
      activeNodeIds: lNodes.map((n) => n.id),
      activeEdgeIds: activeEdges,
      stateChips: lNodes.slice(0, 3).map((n) => trunc(n.label, 18)),
    };
  });

  const warnNodes = nodes.filter((n) => n.tone === "warn");
  if (warnNodes.length > 0 || trap) {
    flowSteps.push({
      label: "주의·장애 포인트",
      caption: trap
        ? `주의: ${trap.trap} — ${trap.fix}`
        : `주의 구간: ${warnNodes.map((n) => trunc(n.label, 20)).join(", ")}`,
      activeNodeIds: warnNodes.map((n) => n.id),
      activeEdgeIds: [],
      warnNodeIds: warnNodes.length > 0 ? warnNodes.map((n) => n.id) : [nodes[nodes.length - 1].id],
      stateChips: [trap ? trunc(trap.trap, 24) : "장애 경계 점검"],
    });
  }

  return {
    title,
    subtitle,
    downloadHref: `/diagrams/drawio/${slug}.drawio`,
    xml: wrapXml(slug, title, canvasW, canvasH, cells.join("\n")),
    flowSteps,
  };
}

function buildDrawioFromSequence(
  slug: string,
  title: string,
  subtitle: string,
  mermaid: string,
  trap?: { trap: string; fix: string },
): GeneratedDiagramEntry {
  const participantMap = new Map<string, string>();
  const msgs: { from: string; to: string; text: string; dashed: boolean }[] = [];

  for (const raw of mermaid.split(/\r?\n/)) {
    const line = raw.trim();
    const pm = line.match(/^participant\s+([A-Za-z0-9_-]+)(?:\s+as\s+(.+))?$/);
    if (pm) {
      participantMap.set(pm[1], sanitizeLabel(pm[2] ?? pm[1]));
      continue;
    }
    const mm = line.match(/^([A-Za-z0-9_-]+)\s*(-->>|->>|-->|->)\s*([A-Za-z0-9_-]+)\s*:\s*(.+)$/);
    if (mm) {
      if (!participantMap.has(mm[1])) participantMap.set(mm[1], mm[1]);
      if (!participantMap.has(mm[3])) participantMap.set(mm[3], mm[3]);
      msgs.push({
        from: mm[1],
        to: mm[3],
        text: sanitizeLabel(mm[4]),
        dashed: mm[2].startsWith("--"),
      });
    }
  }

  const parts = Array.from(participantMap.entries()).map(([id, label]) => ({ id, label }));
  const boxW = 148;
  const boxH = 56;
  const canvasW = Math.max(720, parts.length * (boxW + 30) + 40);
  const canvasH = 220;
  const cells: string[] = [];

  parts.forEach((p, idx) => {
    const x = 20 + idx * (boxW + 30);
    const y = idx % 2 === 0 ? 34 : 118;
    cells.push(
      `        <mxCell id="${p.id}" value="${escapeXmlAttr(trunc(p.label, 24))}" style="rounded=1;" vertex="1" parent="1"><mxGeometry x="${x}" y="${y}" width="${boxW}" height="${boxH}" as="geometry" /></mxCell>`,
    );
  });

  const flowSteps: FlowStepOut[] = [];
  msgs.slice(0, 6).forEach((m, idx) => {
    const eid = `e${idx + 1}`;
    if (m.from !== m.to) {
      cells.push(
        `        <mxCell id="${eid}" value="${escapeXmlAttr(trunc(m.text, 20))}" style="edgeStyle=orthogonalEdgeStyle;${m.dashed ? "dashed=1;" : ""}" edge="1" parent="1" source="${m.from}" target="${m.to}"><mxGeometry relative="1" as="geometry" /></mxCell>`,
      );
    }
    flowSteps.push({
      label: trunc(m.text, 15),
      caption: `${participantMap.get(m.from) ?? m.from} → ${participantMap.get(m.to) ?? m.to}: ${m.text}`,
      activeNodeIds: m.from === m.to ? [m.from] : [m.from, m.to],
      activeEdgeIds: m.from === m.to ? [] : [eid],
      stateChips: [trunc(m.text, 24)],
    });
  });

  if (trap) {
    flowSteps.push({
      label: "주의·함정",
      caption: `${trap.trap} — ${trap.fix}`,
      activeNodeIds: parts.slice(-1).map((p) => p.id),
      activeEdgeIds: [],
      warnNodeIds: parts.slice(-1).map((p) => p.id),
      stateChips: [trunc(trap.trap, 24)],
    });
  }

  return {
    title,
    subtitle,
    downloadHref: `/diagrams/drawio/${slug}.drawio`,
    xml: wrapXml(slug, title, canvasW, canvasH, cells.join("\n")),
    flowSteps,
  };
}

const ALGO_ENGINE_LABEL: Record<AlgorithmCategoryId, string> = {
  hash: "해시 테이블 조회 (O(1))",
  "stack-queue": "스택 · 큐 버퍼 (FIFO/LIFO)",
  heap: "우선순위 큐 (최소/최대 힙)",
  sort: "정렬 후 투 포인터 스캔",
  "exhaustive-search": "백트래킹 · 상태 공간 탐색",
  greedy: "그리디 최적 선택",
  dp: "동적 계획법 상태 전이",
  "dfs-bfs": "DFS / BFS 그래프 탐색",
  "binary-search": "이분 탐색 [left, right]",
  graph: "최단 경로 / 연결 요소 탐색",
};

function inferApproachArch(
  p: AlgorithmProblemDetail,
  approach: AlgorithmApproach,
): {
  modeLabel: string;
  dsTitle: string;
  condLabel: string;
  stepAction: string;
} {
  const hay = `${approach.title} ${approach.summary} ${approach.snippetCode}`.toLowerCase();
  if (hay.includes("sort") || hay.includes("정렬")) {
    return {
      modeLabel: "사전/값 정렬 후 인접 비교",
      dsTitle: `정렬 버퍼 (O(N log N))\n${trunc(approach.spaceComplexity, 16)}`,
      condLabel: "인접 쌍 / 경계 조건 충족?",
      stepAction: "정렬 커서 이동",
    };
  }
  if (hay.includes("hashset") || hay.includes("집합") || hay.includes("set")) {
    return {
      modeLabel: "고유 집합 (HashSet O(1))",
      dsTitle: `고유 집합 (HashSet)\n${trunc(approach.timeComplexity, 16)}`,
      condLabel: "포함 여부 / 크기 조건?",
      stepAction: "집합 삽입 · 조회",
    };
  }
  if (hay.includes("hashmap") || hay.includes("해시") || hay.includes("dict")) {
    return {
      modeLabel: "키-값 매핑 (HashMap O(1))",
      dsTitle: `카운트 / 매핑 테이블\n${trunc(approach.timeComplexity, 16)}`,
      condLabel: "키 카운트 / 목표값 도달?",
      stepAction: "빈도 · 인덱스 갱신",
    };
  }
  if (hay.includes("priorityqueue") || hay.includes("heapq") || hay.includes("힙")) {
    return {
      modeLabel: "우선순위 큐 (Heap)",
      dsTitle: `최소/최대 힙 유지\n${trunc(approach.timeComplexity, 16)}`,
      condLabel: "Top(Peek) 기준 충족?",
      stepAction: "Push / Pop 재정렬",
    };
  }
  if (hay.includes("stack") || hay.includes("queue") || hay.includes("deque") || hay.includes("스택") || hay.includes("큐")) {
    return {
      modeLabel: "스택 / 큐 버퍼 제어",
      dsTitle: `스택 · 큐 상태 버퍼\n${trunc(approach.timeComplexity, 16)}`,
      condLabel: "Top / Front 조건 판별?",
      stepAction: "Push / Pop 전이",
    };
  }
  if (hay.includes("bfs") || hay.includes("dfs") || hay.includes("탐색")) {
    return {
      modeLabel: "그래프 / 상태 공간 탐색",
      dsTitle: `방문 체크 + Frontier\n${trunc(approach.timeComplexity, 16)}`,
      condLabel: "목표 상태 / 정점 도달?",
      stepAction: "인접 노드 확장",
    };
  }
  if (hay.includes("dp") || hay.includes("메모") || hay.includes("점화식")) {
    return {
      modeLabel: "DP 상태 테이블 전이",
      dsTitle: `DP 테이블 점화식\n${trunc(approach.timeComplexity, 16)}`,
      condLabel: "목표 상태 계산 완료?",
      stepAction: "부분 문제 전이",
    };
  }
  if (hay.includes("이분") || hay.includes("binary") || hay.includes("mid")) {
    return {
      modeLabel: "파라메트릭 이분 탐색",
      dsTitle: `탐색 구간 [left, right]\n${trunc(approach.timeComplexity, 16)}`,
      condLabel: "mid 판별식 통과?",
      stepAction: "구간 절반 축소",
    };
  }
  return {
    modeLabel: ALGO_ENGINE_LABEL[p.categoryId],
    dsTitle: `${ALGO_ENGINE_LABEL[p.categoryId]}\n${trunc(approach.timeComplexity, 16)}`,
    condLabel: "종료 / 정답 조건 충족?",
    stepAction: "다음 상태 갱신",
  };
}

function buildDrawioForApproach(
  p: AlgorithmProblemDetail,
  approach: AlgorithmApproach,
): GeneratedDiagramEntry {
  const keySlug = `${p.slug}--${approach.id}`;
  const traces = p.spec.visualTrace ?? [];
  const arch = inferApproachArch(p, approach);
  const firstTrace = traces[0];
  const itemsPreview = firstTrace
    ? firstTrace.items.slice(0, 4).map((i) => trunc(i.value, 6)).join(", ")
    : trunc(p.dryRun.inputDescription, 22);

  const cells = `        <mxCell id="lane-in" value="${escapeXmlAttr(`${approach.stepLabel} · 입력 (${trunc(itemsPreview, 20)})`)}" style="swimlane;" vertex="1" parent="1"><mxGeometry x="150" y="14" width="420" height="82" as="geometry" /></mxCell>
        <mxCell id="input-cur" value="${escapeXmlAttr(trunc(arch.stepAction, 20))}" style="rounded=1;" vertex="1" parent="lane-in"><mxGeometry x="18" y="34" width="180" height="36" as="geometry" /></mxCell>
        <mxCell id="input-rest" value="${escapeXmlAttr(`추가 공간: ${trunc(approach.spaceComplexity, 14)}`)}" style="rounded=1;dashed=1;" vertex="1" parent="lane-in"><mxGeometry x="220" y="34" width="180" height="36" as="geometry" /></mxCell>
        <mxCell id="engine" value="${escapeXmlAttr(arch.dsTitle)}" style="shape=cylinder3;" vertex="1" parent="1"><mxGeometry x="240" y="132" width="240" height="68" as="geometry" /></mxCell>
        <mxCell id="cond" value="${escapeXmlAttr(trunc(arch.condLabel, 22))}" style="rhombus;" vertex="1" parent="1"><mxGeometry x="270" y="240" width="180" height="80" as="geometry" /></mxCell>
        <mxCell id="next" value="다음 원소/상태&#xa;(루프 계속)" style="rounded=1;dashed=1;" vertex="1" parent="1"><mxGeometry x="24" y="252" width="144" height="56" as="geometry" /></mxCell>
        <mxCell id="done" value="${escapeXmlAttr(`결과 반환\n${trunc(p.dryRun.expectedOutput, 18)}`)}" style="rounded=1;" vertex="1" parent="1"><mxGeometry x="540" y="252" width="166" height="56" as="geometry" /></mxCell>
        <mxCell id="e1" value="연산 반영" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="input-cur" target="engine"><mxGeometry relative="1" as="geometry" /></mxCell>
        <mxCell id="e2" value="조건 판별" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="engine" target="cond"><mxGeometry relative="1" as="geometry" /></mxCell>
        <mxCell id="e3" value="계속" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="cond" target="next"><mxGeometry relative="1" as="geometry" /></mxCell>
        <mxCell id="e4" value="루프백" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="next" target="input-cur"><mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="96" y="128" /><mxPoint x="200" y="128" /></Array></mxGeometry></mxCell>
        <mxCell id="e5" value="완료" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="cond" target="done"><mxGeometry relative="1" as="geometry" /></mxCell>`;

  const flowSteps: FlowStepOut[] = [
    {
      label: "입력 & 구조 초기화",
      caption: `${approach.title}: ${approach.summary}`,
      activeNodeIds: ["input-cur", "engine"],
      activeEdgeIds: ["e1"],
      stateChips: [`Time: ${approach.timeComplexity}`, `Space: ${approach.spaceComplexity}`],
    },
    {
      label: "핵심 루프 전이",
      caption: approach.spokenCues?.[1]?.text ?? approach.summary,
      activeNodeIds: ["input-cur", "engine", "cond", "next"],
      activeEdgeIds: ["e1", "e2", "e3", "e4"],
      stateChips: [arch.modeLabel, arch.stepAction],
    },
    {
      label: "결과 도출",
      caption: `복잡도 ${approach.timeComplexity}로 최종 출력(${p.dryRun.expectedOutput})을 반환합니다.`,
      activeNodeIds: ["cond", "done"],
      activeEdgeIds: ["e2", "e5"],
      stateChips: [`Expected: ${trunc(p.dryRun.expectedOutput, 18)}`, approach.verdict],
    },
    {
      label: "트레이드오프 주의",
      caption: approach.cons[0] ?? "경계 조건과 공간 복잡도를 함께 점검합니다.",
      activeNodeIds: ["engine", "input-rest"],
      activeEdgeIds: ["e1"],
      warnNodeIds: ["engine"],
      stateChips: [trunc(approach.cons[0] ?? "트레이드오프 확인", 28)],
    },
  ];

  return {
    title: `${approach.stepLabel} · ${approach.title}`,
    subtitle: `${arch.modeLabel} (${approach.timeComplexity} / ${approach.spaceComplexity})`,
    downloadHref: `/diagrams/drawio/${keySlug}.drawio`,
    xml: wrapXml(keySlug, approach.title, 740, 350, cells),
    flowSteps,
  };
}

function buildDrawioForAlgorithm(p: AlgorithmProblemDetail): GeneratedDiagramEntry {
  const traces = p.spec.visualTrace ?? [];
  const optimal = p.approaches[p.approaches.length - 1];
  const engineLabel = ALGO_ENGINE_LABEL[p.categoryId];
  const firstTrace = traces[0];
  const itemsPreview = firstTrace
    ? firstTrace.items.slice(0, 4).map((i) => trunc(i.value, 6)).join(", ")
    : trunc(p.dryRun.inputDescription, 22);

  // Vertical + Loopback 2D control flow
  const cells = `        <mxCell id="lane-in" value="${escapeXmlAttr(`입력 시퀀스 (${trunc(itemsPreview, 24)})`)}" style="swimlane;" vertex="1" parent="1"><mxGeometry x="150" y="14" width="420" height="82" as="geometry" /></mxCell>
        <mxCell id="input-cur" value="현재 원소 / 상태 선택" style="rounded=1;" vertex="1" parent="lane-in"><mxGeometry x="18" y="34" width="180" height="36" as="geometry" /></mxCell>
        <mxCell id="input-rest" value="잔여 입력 대기열" style="rounded=1;dashed=1;" vertex="1" parent="lane-in"><mxGeometry x="220" y="34" width="180" height="36" as="geometry" /></mxCell>
        <mxCell id="engine" value="${escapeXmlAttr(`${engineLabel}\n${optimal?.timeComplexity ?? "O(N)"}`)}" style="shape=cylinder3;" vertex="1" parent="1"><mxGeometry x="240" y="132" width="240" height="68" as="geometry" /></mxCell>
        <mxCell id="cond" value="종료 / 정답 조건 충족?" style="rhombus;" vertex="1" parent="1"><mxGeometry x="270" y="240" width="180" height="80" as="geometry" /></mxCell>
        <mxCell id="next" value="다음 상태 갱신&#xa;(루프 계속)" style="rounded=1;dashed=1;" vertex="1" parent="1"><mxGeometry x="24" y="252" width="144" height="56" as="geometry" /></mxCell>
        <mxCell id="done" value="${escapeXmlAttr(`최종 결과 반환\n${trunc(p.dryRun.expectedOutput, 18)}`)}" style="rounded=1;" vertex="1" parent="1"><mxGeometry x="540" y="252" width="166" height="56" as="geometry" /></mxCell>
        <mxCell id="e1" value="상태 반영" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="input-cur" target="engine"><mxGeometry relative="1" as="geometry" /></mxCell>
        <mxCell id="e2" value="조건 판별" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="engine" target="cond"><mxGeometry relative="1" as="geometry" /></mxCell>
        <mxCell id="e3" value="계속" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="cond" target="next"><mxGeometry relative="1" as="geometry" /></mxCell>
        <mxCell id="e4" value="루프백" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="next" target="input-cur"><mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="96" y="128" /><mxPoint x="200" y="128" /></Array></mxGeometry></mxCell>
        <mxCell id="e5" value="완료" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="cond" target="done"><mxGeometry relative="1" as="geometry" /></mxCell>`;

  const flowSteps: FlowStepOut[] =
    traces.length > 0
      ? traces.slice(0, 6).map((t, idx) => {
          const isLast = idx === Math.min(traces.length, 6) - 1;
          const chips = t.mapState.slice(0, 3).map((m) => `${m.key}: ${m.count}`);
          return {
            label: trunc(t.label, 16),
            caption: `${t.arrayTitle} — ${t.note}`,
            activeNodeIds: isLast
              ? ["cond", "done"]
              : idx === 0
                ? ["input-cur", "engine"]
                : ["input-cur", "engine", "cond", "next"],
            activeEdgeIds: isLast ? ["e2", "e5"] : idx === 0 ? ["e1"] : ["e1", "e2", "e3", "e4"],
            stateChips: chips.length > 0 ? chips : [trunc(t.label, 22)],
          };
        })
      : p.dryRun.steps.slice(0, 5).map((d, idx) => ({
          label: trunc(d.phase, 16),
          caption: `${d.action} → ${d.state}`,
          activeNodeIds: idx === p.dryRun.steps.length - 1 ? ["cond", "done"] : ["input-cur", "engine"],
          activeEdgeIds: idx === p.dryRun.steps.length - 1 ? ["e2", "e5"] : ["e1", "e2"],
          stateChips: [trunc(d.state, 24)],
        }));

  return {
    title: `${p.title} — ${engineLabel} 플로우`,
    subtitle: `${optimal?.title ?? "최적 풀이"} (${optimal?.timeComplexity ?? ""})`,
    downloadHref: `/diagrams/drawio/${p.slug}.drawio`,
    xml: wrapXml(p.slug, p.title, 740, 350, cells),
    flowSteps,
  };
}

function writeOut(
  drawioDir: string,
  outFile: string,
  exportName: string,
  entries: Record<string, GeneratedDiagramEntry>,
) {
  for (const [slug, entry] of Object.entries(entries)) {
    const cleanXml = entry.xml;
    fs.writeFileSync(path.join(drawioDir, `${slug}.drawio`), cleanXml, "utf8");
  }
  const ts = `import type { DrawioFlowStep } from "@/components/public/diagrams/DrawioFlowViewer";

export interface GeneratedDrawioEntry {
  title: string;
  subtitle: string;
  downloadHref: string;
  xml: string;
  flowSteps: readonly DrawioFlowStep[];
}

export const ${exportName}: Record<string, GeneratedDrawioEntry> = ${JSON.stringify(entries, null, 2)};
`;
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, ts, "utf8");
  console.log(`Wrote ${Object.keys(entries).length} entries -> ${outFile}`);
}

function mapStudyHub(
  topics: readonly {
    slug: string;
    title: string;
    subtitle: string;
    architectureMermaid: string;
    diagramCaption: string;
    examTraps: readonly { trap: string; fix: string }[];
  }[],
): Record<string, GeneratedDiagramEntry> {
  const out: Record<string, GeneratedDiagramEntry> = {};
  for (const t of topics) {
    const sample = DRAWIO_SAMPLES[t.slug];
    if (sample) {
      out[t.slug] = {
        title: sample.title,
        subtitle: sample.subtitle,
        downloadHref: sample.downloadHref,
        xml: sample.xml,
        flowSteps: sample.flowSteps.map((s) => ({
          label: s.label,
          caption: s.caption,
          activeNodeIds: [...s.activeNodeIds],
          activeEdgeIds: [...s.activeEdgeIds],
          warnNodeIds: s.warnNodeIds ? [...s.warnNodeIds] : undefined,
          stateChips: s.stateChips ? [...s.stateChips] : undefined,
        })),
      };
    } else {
      out[t.slug] = buildDrawioFromMermaid(
        t.slug,
        t.title,
        t.diagramCaption || t.subtitle,
        t.architectureMermaid,
        t.examTraps[0],
      );
    }
  }
  return out;
}

function mapK8s(topics: readonly K8sTopicDetail[]): Record<string, GeneratedDiagramEntry> {
  const out: Record<string, GeneratedDiagramEntry> = {};
  for (const t of topics) {
    const sample = DRAWIO_SAMPLES[t.slug];
    if (sample) {
      out[t.slug] = {
        title: sample.title,
        subtitle: sample.subtitle,
        downloadHref: sample.downloadHref,
        xml: sample.xml,
        flowSteps: sample.flowSteps.map((s) => ({
          label: s.label,
          caption: s.caption,
          activeNodeIds: [...s.activeNodeIds],
          activeEdgeIds: [...s.activeEdgeIds],
          warnNodeIds: s.warnNodeIds ? [...s.warnNodeIds] : undefined,
          stateChips: s.stateChips ? [...s.stateChips] : undefined,
        })),
      };
    } else {
      out[t.slug] = buildDrawioFromMermaid(
        t.slug,
        `${t.title} 아키텍처 흐름`,
        t.diagramCaption,
        t.architectureMermaid,
        t.examTraps[0],
      );
    }
  }
  return out;
}

function mapAlgo(): Record<string, GeneratedDiagramEntry> {
  const out: Record<string, GeneratedDiagramEntry> = {};
  for (const item of getPublishedProblems()) {
    const detail = getProblemDetailBySlug(item.slug);
    const sample = DRAWIO_SAMPLES[item.slug];
    if (sample) {
      out[item.slug] = {
        title: sample.title,
        subtitle: sample.subtitle,
        downloadHref: sample.downloadHref,
        xml: sample.xml,
        flowSteps: sample.flowSteps.map((s) => ({
          label: s.label,
          caption: s.caption,
          activeNodeIds: [...s.activeNodeIds],
          activeEdgeIds: [...s.activeEdgeIds],
          warnNodeIds: s.warnNodeIds ? [...s.warnNodeIds] : undefined,
          stateChips: s.stateChips ? [...s.stateChips] : undefined,
        })),
      };
    } else if (detail) {
      out[item.slug] = buildDrawioForAlgorithm(detail);
    }

    if (detail) {
      detail.approaches.slice(1).forEach((approach, idx) => {
        const isFinalSample =
          Boolean(sample) && idx === detail.approaches.slice(1).length - 1;
        const key = `${item.slug}--${approach.id}`;
        out[key] = isFinalSample ? out[item.slug] : buildDrawioForApproach(detail, approach);
      });
    }
  }
  return out;
}

const drawioDir = path.resolve("public/diagrams/drawio");
fs.mkdirSync(drawioDir, { recursive: true });

writeOut(
  drawioDir,
  path.resolve("src/content/diagrams/generated/cs-architecture.ts"),
  "CS_DRAWIO_DIAGRAMS",
  mapStudyHub(getPublishedCsTopics()),
);
writeOut(
  drawioDir,
  path.resolve("src/content/diagrams/generated/kafka.ts"),
  "KAFKA_DRAWIO_DIAGRAMS",
  mapStudyHub(getPublishedKafkaTopics()),
);
writeOut(
  drawioDir,
  path.resolve("src/content/diagrams/generated/redis.ts"),
  "REDIS_DRAWIO_DIAGRAMS",
  mapStudyHub(getPublishedRedisTopics()),
);
writeOut(
  drawioDir,
  path.resolve("src/content/diagrams/generated/kubernetes.ts"),
  "K8S_DRAWIO_DIAGRAMS",
  mapK8s(getPublishedK8sTopics()),
);
writeOut(
  drawioDir,
  path.resolve("src/content/diagrams/generated/algorithm.ts"),
  "ALGO_DRAWIO_DIAGRAMS",
  mapAlgo(),
);
