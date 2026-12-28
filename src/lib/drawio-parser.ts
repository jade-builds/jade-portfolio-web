export type DrawioShape = "rect" | "rounded" | "db" | "diamond" | "swimlane";

export interface DrawioNode {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  shape: DrawioShape;
  parentId: string;
  dashed: boolean;
}

export interface DrawioPoint {
  x: number;
  y: number;
}

export interface DrawioEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  dashed: boolean;
  bidirectional: boolean;
  waypoints: DrawioPoint[];
}

export interface DrawioModel {
  width: number;
  height: number;
  swimlanes: DrawioNode[];
  nodes: DrawioNode[];
  edges: DrawioEdge[];
}

function parseAttributes(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRegex = /([A-Za-z0-9_:-]+)="([^"]*)"/g;
  let match: RegExpExecArray | null;
  while ((match = attrRegex.exec(raw)) !== null) {
    attrs[match[1]] = match[2];
  }
  return attrs;
}

function decodeHtmlEntities(text: string): string {
  let out = text;
  // Decode &amp; first so double-encoded entities (&amp;lt;) decode cleanly
  for (let pass = 0; pass < 2; pass++) {
    out = out
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&#xa;/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n");
  }
  return out;
}

function detectShape(style: string): DrawioShape {
  if (style.includes("swimlane")) return "swimlane";
  if (style.includes("shape=cylinder")) return "db";
  if (style.includes("rhombus")) return "diamond";
  if (style.includes("rounded=1")) return "rounded";
  return "rect";
}

function parseWaypoints(inner: string): DrawioPoint[] {
  const points: DrawioPoint[] = [];
  const arrayMatch = inner.match(
    /<Array\b[^>]*as="points"[^>]*>([\s\S]*?)<\/Array>/,
  );
  if (!arrayMatch) return points;

  const ptRegex = /<mxPoint\b([^>]*?)\/?>/g;
  let pm: RegExpExecArray | null;
  while ((pm = ptRegex.exec(arrayMatch[1])) !== null) {
    const ptAttrs = parseAttributes(pm[1]);
    if (ptAttrs.x !== undefined && ptAttrs.y !== undefined) {
      points.push({ x: Number(ptAttrs.x), y: Number(ptAttrs.y) });
    }
  }
  return points;
}

/**
 * Parses standard Draw.io (.drawio) mxfile XML into absolute-positioned
 * swimlanes, vertex nodes, and waypoint-aware edges for theme-aware SVG + TSX flow rendering.
 */
export function parseDrawioXml(xml: string): DrawioModel {
  const rawCells: {
    attrs: Record<string, string>;
    inner: string;
    geo?: { x: number; y: number; width: number; height: number };
  }[] = [];

  const cellBlockRegex =
    /<mxCell\b([^>]*?)(?:\/>|>([\s\S]*?)<\/mxCell>)/g;
  let m: RegExpExecArray | null;
  while ((m = cellBlockRegex.exec(xml)) !== null) {
    const attrs = parseAttributes(m[1]);
    const inner = m[2] ?? "";
    const geoMatch = inner.match(/<mxGeometry\b([^>]*?)\/?>/);
    const geoAttrs = geoMatch ? parseAttributes(geoMatch[1]) : null;
    rawCells.push({
      attrs,
      inner,
      geo: geoAttrs
        ? {
            x: Number(geoAttrs.x ?? 0),
            y: Number(geoAttrs.y ?? 0),
            width: Number(geoAttrs.width ?? 120),
            height: Number(geoAttrs.height ?? 56),
          }
        : undefined,
    });
  }

  // First pass: collect vertices & swimlanes with relative coordinates
  const cellMap = new Map<string, DrawioNode>();
  for (const cell of rawCells) {
    const { attrs, geo } = cell;
    if (attrs.vertex !== "1" || !attrs.id || !geo) continue;
    const style = attrs.style ?? "";
    cellMap.set(attrs.id, {
      id: attrs.id,
      label: decodeHtmlEntities(attrs.value ?? ""),
      x: geo.x,
      y: geo.y,
      width: geo.width,
      height: geo.height,
      shape: detectShape(style),
      parentId: attrs.parent ?? "1",
      dashed: style.includes("dashed=1"),
    });
  }

  // Second pass: resolve absolute coordinates for child vertices inside swimlanes
  const resolved = new Map<string, DrawioNode>();
  const resolvePos = (node: DrawioNode): DrawioNode => {
    const cached = resolved.get(node.id);
    if (cached) return cached;

    let absX = node.x;
    let absY = node.y;
    let curParent = cellMap.get(node.parentId);
    let guard = 0;
    while (curParent && guard < 6) {
      absX += curParent.x;
      absY += curParent.y;
      curParent = cellMap.get(curParent.parentId);
      guard += 1;
    }

    const out: DrawioNode = { ...node, x: absX, y: absY };
    resolved.set(node.id, out);
    return out;
  };

  const swimlanes: DrawioNode[] = [];
  const nodes: DrawioNode[] = [];
  for (const node of cellMap.values()) {
    const abs = resolvePos(node);
    if (abs.shape === "swimlane") {
      swimlanes.push(abs);
    } else {
      nodes.push(abs);
    }
  }

  // Third pass: collect edges + waypoints
  const edges: DrawioEdge[] = [];
  for (const cell of rawCells) {
    const { attrs, inner } = cell;
    if (attrs.edge !== "1" || !attrs.id || !attrs.source || !attrs.target) {
      continue;
    }
    const style = attrs.style ?? "";
    edges.push({
      id: attrs.id,
      source: attrs.source,
      target: attrs.target,
      label: attrs.value
        ? decodeHtmlEntities(attrs.value).replace(/\n/g, " ")
        : undefined,
      dashed: style.includes("dashed=1"),
      bidirectional: style.includes("startArrow=classic"),
      waypoints: parseWaypoints(inner),
    });
  }

  const allBoxes = [...swimlanes, ...nodes];
  const allPoints = edges.flatMap((e) => e.waypoints);
  const maxX = Math.max(
    720,
    ...allBoxes.map((b) => b.x + b.width + 24),
    ...allPoints.map((p) => p.x + 28),
  );
  const maxY = Math.max(
    240,
    ...allBoxes.map((b) => b.y + b.height + 24),
    ...allPoints.map((p) => p.y + 28),
  );

  return {
    width: maxX,
    height: maxY,
    swimlanes,
    nodes,
    edges,
  };
}
