"use client";

import { DrawioFlowViewer } from "@/components/public/diagrams/DrawioFlowViewer";
import { K8S_DRAWIO_DIAGRAMS } from "@/content/diagrams/generated/kubernetes";
import type { K8sTopicDetail } from "@/content/kubernetes/types";

export function KubernetesAnimatedDiagram({ topic }: { topic: K8sTopicDetail }) {
  const entry = K8S_DRAWIO_DIAGRAMS[topic.slug];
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
