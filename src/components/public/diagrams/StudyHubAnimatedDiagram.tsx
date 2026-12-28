"use client";

import { DrawioFlowViewer } from "@/components/public/diagrams/DrawioFlowViewer";
import { CS_DRAWIO_DIAGRAMS } from "@/content/diagrams/generated/cs-architecture";
import { KAFKA_DRAWIO_DIAGRAMS } from "@/content/diagrams/generated/kafka";
import { REDIS_DRAWIO_DIAGRAMS } from "@/content/diagrams/generated/redis";
import type { StudyTopicDetail } from "@/content/study-hub/types";

export function StudyHubAnimatedDiagram({ topic }: { topic: StudyTopicDetail }) {
  const entry =
    CS_DRAWIO_DIAGRAMS[topic.slug] ??
    KAFKA_DRAWIO_DIAGRAMS[topic.slug] ??
    REDIS_DRAWIO_DIAGRAMS[topic.slug];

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
