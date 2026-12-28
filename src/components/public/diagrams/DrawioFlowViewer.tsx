"use client";

import { Download } from "lucide-react";
import { useMemo } from "react";
import {
  AnimatedDiagramFrame,
  type DiagramStepMeta,
} from "@/components/public/diagrams/AnimatedDiagramFrame";
import {
  parseDrawioXml,
  type DrawioEdge,
  type DrawioNode,
  type DrawioPoint,
} from "@/lib/drawio-parser";

export interface DrawioFlowStep extends DiagramStepMeta {
  activeNodeIds: readonly string[];
  activeEdgeIds: readonly string[];
  warnNodeIds?: readonly string[];
  stateChips?: readonly string[];
}

interface DrawioFlowViewerProps {
  title: string;
  subtitle: string;
  xml: string;
  downloadHref?: string;
  flowSteps: readonly DrawioFlowStep[];
}

function getEdgeSidePoint(node: DrawioNode, toward: DrawioPoint): DrawioPoint {
  const cx = node.x + node.width / 2;
  const cy = node.y + node.height / 2;
  const dx = toward.x - cx;
  const dy = toward.y - cy;

  if (Math.abs(dx) * node.height >= Math.abs(dy) * node.width) {
    return dx >= 0
      ? { x: node.x + node.width, y: cy }
      : { x: node.x, y: cy };
  }
  return dy >= 0
    ? { x: cx, y: node.y + node.height }
    : { x: cx, y: node.y };
}

function buildEdgePath(
  src: DrawioNode,
  dst: DrawioNode,
  waypoints: readonly DrawioPoint[],
): {
  d: string;
  labelX: number;
  labelY: number;
} {
  const dstCenter = { x: dst.x + dst.width / 2, y: dst.y + dst.height / 2 };
  const srcCenter = { x: src.x + src.width / 2, y: src.y + src.height / 2 };

  if (waypoints.length > 0) {
    const start = getEdgeSidePoint(src, waypoints[0]);
    const end = getEdgeSidePoint(dst, waypoints[waypoints.length - 1]);
    const pts = [start, ...waypoints, end];
    const d = pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
      .join(" ");
    const midPt = pts[Math.floor(pts.length / 2)];
    return { d, labelX: midPt.x, labelY: midPt.y - 8 };
  }

  const p1 = getEdgeSidePoint(src, dstCenter);
  const p2 = getEdgeSidePoint(dst, srcCenter);
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const horizontal = Math.abs(p2.x - p1.x) >= Math.abs(p2.y - p1.y);
  const d = horizontal
    ? `M ${p1.x} ${p1.y} C ${mx} ${p1.y}, ${mx} ${p2.y}, ${p2.x} ${p2.y}`
    : `M ${p1.x} ${p1.y} C ${p1.x} ${my}, ${p2.x} ${my}, ${p2.x} ${p2.y}`;
  return { d, labelX: mx, labelY: my - 4 };
}

function renderNodeShape(
  node: DrawioNode,
  isActive: boolean,
  isWarn: boolean,
) {
  const fill = isWarn
    ? "var(--warn-soft)"
    : isActive
      ? "var(--accent-soft)"
      : "var(--bg-surface)";
  const stroke = isWarn
    ? "var(--accent-warn)"
    : isActive
      ? "var(--accent-primary)"
      : "var(--border-strong)";
  const strokeWidth = isActive || isWarn ? 2.2 : 1.2;

  if (node.shape === "diamond") {
    const cx = node.x + node.width / 2;
    const cy = node.y + node.height / 2;
    const pts = `${cx},${node.y} ${node.x + node.width},${cy} ${cx},${node.y + node.height} ${node.x},${cy}`;
    return (
      <g>
        <polygon
          points={`${cx},${node.y + 3} ${node.x + node.width + 3},${cy + 3} ${cx},${node.y + node.height + 3} ${node.x + 3},${cy + 3}`}
          fill="var(--bg-cover)"
          opacity="0.7"
        />
        <polygon
          points={pts}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      </g>
    );
  }

  if (node.shape === "db") {
    const rx = node.width / 2;
    const ry = 7;
    return (
      <g>
        <path
          d={`M ${node.x + 3} ${node.y + ry + 3} L ${node.x + 3} ${node.y + node.height - ry + 3} A ${rx} ${ry} 0 0 0 ${node.x + node.width + 3} ${node.y + node.height - ry + 3} L ${node.x + node.width + 3} ${node.y + ry + 3} Z`}
          fill="var(--bg-cover)"
          opacity="0.7"
        />
        <path
          d={`M ${node.x} ${node.y + ry} L ${node.x} ${node.y + node.height - ry} A ${rx} ${ry} 0 0 0 ${node.x + node.width} ${node.y + node.height - ry} L ${node.x + node.width} ${node.y + ry} Z`}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
        <ellipse
          cx={node.x + rx}
          cy={node.y + ry}
          rx={rx}
          ry={ry}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      </g>
    );
  }

  return (
    <g>
      <rect
        x={node.x + 3}
        y={node.y + 3}
        width={node.width}
        height={node.height}
        rx={node.shape === "rounded" ? 12 : 3}
        fill="var(--bg-cover)"
        opacity="0.75"
      />
      <rect
        x={node.x}
        y={node.y}
        width={node.width}
        height={node.height}
        rx={node.shape === "rounded" ? 12 : 3}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={node.dashed ? "4 3" : undefined}
      />
    </g>
  );
}

export function DrawioFlowViewer({
  title,
  subtitle,
  xml,
  downloadHref,
  flowSteps,
}: DrawioFlowViewerProps) {
  const model = useMemo(() => parseDrawioXml(xml), [xml]);

  const nodeLookup = useMemo(() => {
    const map = new Map<string, DrawioNode>();
    for (const s of model.swimlanes) map.set(s.id, s);
    for (const n of model.nodes) map.set(n.id, n);
    return map;
  }, [model]);

  const stepsMeta: readonly DiagramStepMeta[] = flowSteps.map((s) => ({
    label: s.label,
    caption: s.caption,
  }));

  return (
    <div className="space-y-2">
      <AnimatedDiagramFrame
        title={title}
        subtitle={subtitle}
        steps={stepsMeta}
      >
        {(stepIdx) => {
          const step = flowSteps[stepIdx] ?? flowSteps[0];
          const activeNodes = new Set(step?.activeNodeIds ?? []);
          const activeEdges = new Set(step?.activeEdgeIds ?? []);
          const warnNodes = new Set(step?.warnNodeIds ?? []);

          return (
            <div className="space-y-3">
              {/* TSX Flow State Chips */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                {step?.stateChips && step.stateChips.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                    <span className="text-muted">FLOW STATE:</span>
                    {step.stateChips.map((chip, idx) => (
                      <span
                        key={idx}
                        className="rounded-[2px] border border-accent/40 bg-accent-soft px-2 py-0.5 font-medium text-accent"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div />
                )}
                {downloadHref ? (
                  <a
                    href={downloadHref}
                    download
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-muted no-underline hover:text-accent"
                  >
                    <Download className="h-3 w-3" aria-hidden="true" />
                    <span>.drawio 원본</span>
                  </a>
                ) : null}
              </div>

              <svg
                viewBox={`0 0 ${model.width} ${model.height}`}
                role="img"
                aria-label={`${title} Draw.io 아키텍처 플로우`}
                className="h-auto w-full font-mono"
              >
                <defs>
                  <marker
                    id="drawio-arrow-idle"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
                  </marker>
                  <marker
                    id="drawio-arrow-active"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
                  </marker>
                </defs>

                {/* Swimlanes (with subtle 3D offset depth) */}
                {model.swimlanes.map((lane) => (
                  <g key={lane.id}>
                    <rect
                      x={lane.x + 4}
                      y={lane.y + 4}
                      width={lane.width}
                      height={lane.height}
                      rx="4"
                      fill="var(--bg-cover)"
                      opacity="0.45"
                    />
                    <rect
                      x={lane.x}
                      y={lane.y}
                      width={lane.width}
                      height={lane.height}
                      rx="4"
                      fill="var(--bg-surface)"
                      fillOpacity="0.65"
                      stroke="var(--border-rule)"
                      strokeWidth="1.2"
                    />
                    <rect
                      x={lane.x}
                      y={lane.y}
                      width={lane.width}
                      height="24"
                      rx="4"
                      fill="var(--bg-cover)"
                      stroke="var(--border-rule)"
                      strokeWidth="1"
                    />
                    <text
                      x={lane.x + 10}
                      y={lane.y + 15.5}
                      fontSize="10"
                      fontWeight="700"
                      fill="var(--text-secondary)"
                    >
                      {lane.label}
                    </text>
                  </g>
                ))}

                {/* Edges + Animated Packet */}
                {model.edges.map((edge: DrawioEdge) => {
                  const src = nodeLookup.get(edge.source);
                  const dst = nodeLookup.get(edge.target);
                  if (!src || !dst) return null;

                  const isActive = activeEdges.has(edge.id);
                  const { d, labelX, labelY } = buildEdgePath(
                    src,
                    dst,
                    edge.waypoints,
                  );
                  const pillW = edge.label ? Math.max(46, edge.label.length * 6.5 + 12) : 0;

                  return (
                    <g key={edge.id}>
                      <path
                        d={d}
                        fill="none"
                        stroke={
                          isActive
                            ? "var(--accent-primary)"
                            : "var(--border-strong)"
                        }
                        strokeWidth={isActive ? 2.2 : 1.2}
                        strokeDasharray={edge.dashed ? "4 3" : undefined}
                        markerEnd={
                          isActive
                            ? "url(#drawio-arrow-active)"
                            : "url(#drawio-arrow-idle)"
                        }
                      />
                      {isActive ? (
                        <circle r="4" fill="var(--accent-primary)">
                          <animateMotion dur="1.3s" repeatCount="indefinite" path={d} />
                        </circle>
                      ) : null}
                      {edge.label ? (
                        <g>
                          <rect
                            x={labelX - pillW / 2}
                            y={labelY - 10}
                            width={pillW}
                            height="14"
                            rx="2"
                            fill="var(--bg-canvas)"
                            stroke={
                              isActive ? "var(--accent-primary)" : "var(--border-rule)"
                            }
                            strokeWidth="0.8"
                          />
                          <text
                            x={labelX}
                            y={labelY}
                            textAnchor="middle"
                            fontSize="8.5"
                            fontWeight={isActive ? "700" : "500"}
                            fill={
                              isActive
                                ? "var(--accent-primary)"
                                : "var(--text-secondary)"
                            }
                          >
                            {edge.label}
                          </text>
                        </g>
                      ) : null}
                    </g>
                  );
                })}

                {/* Vertex Nodes */}
                {model.nodes.map((node) => {
                  const isWarn = warnNodes.has(node.id);
                  const isActive = activeNodes.has(node.id);
                  const lines = node.label.split("\n");
                  const lineHeight = 13;
                  const startY =
                    node.y +
                    node.height / 2 -
                    ((lines.length - 1) * lineHeight) / 2 +
                    (node.shape === "db" ? 6 : 3);

                  return (
                    <g key={node.id}>
                      {renderNodeShape(node, isActive, isWarn)}
                      {lines.map((line, i) => (
                        <text
                          key={i}
                          x={node.x + node.width / 2}
                          y={startY + i * lineHeight}
                          textAnchor="middle"
                          fontSize={i === 0 ? "10.5" : "9"}
                          fontWeight={i === 0 ? "700" : "500"}
                          fill={
                            isWarn
                              ? "var(--accent-warn)"
                              : i === 0
                                ? "var(--text-primary)"
                                : "var(--text-secondary)"
                          }
                        >
                          {line}
                        </text>
                      ))}
                    </g>
                  );
                })}
              </svg>
            </div>
          );
        }}
      </AnimatedDiagramFrame>
    </div>
  );
}
