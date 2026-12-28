"use client";

import { DrawioFlowViewer } from "@/components/public/diagrams/DrawioFlowViewer";
import type { AlgorithmProblemDetail } from "@/content/algorithm/types";
import { ALGO_DRAWIO_DIAGRAMS } from "@/content/diagrams/generated/algorithm";

export function AlgorithmAnimatedDiagram({
  problem,
  approachId,
}: {
  problem: AlgorithmProblemDetail;
  approachId?: string;
}) {
  const entry =
    (approachId
      ? ALGO_DRAWIO_DIAGRAMS[`${problem.slug}--${approachId}`]
      : undefined) ?? ALGO_DRAWIO_DIAGRAMS[problem.slug];

  if (!entry) {
    return null;
  }

  return (
    <DrawioFlowViewer
      title={entry.title}
      subtitle={entry.subtitle}
      xml={entry.xml}
      downloadHref={entry.downloadHref}
      flowSteps={entry.flowSteps}
    />
  );
}
