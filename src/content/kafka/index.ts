import type {
  StudyStageMeta,
  StudyStageProgress,
  StudyTopicCatalogItem,
  StudyTopicDetail,
  StudyTrackStats,
} from "../study-hub/types";
import { KAFKA_CATALOG, KAFKA_STAGES } from "./catalog";
import { STAGE1_KAFKA_TOPICS } from "./topics/stage1-fundamentals";
import { STAGE2_KAFKA_TOPICS } from "./topics/stage2-broker-kraft";
import { STAGE3_KAFKA_TOPICS } from "./topics/stage3-consumer-eos";
import { STAGE4_KAFKA_TOPICS } from "./topics/stage4-operations-patterns";

const TOPIC_DETAILS: readonly StudyTopicDetail[] = [
  ...STAGE1_KAFKA_TOPICS,
  ...STAGE2_KAFKA_TOPICS,
  ...STAGE3_KAFKA_TOPICS,
  ...STAGE4_KAFKA_TOPICS,
];

const TOPIC_DETAIL_MAP = new Map<string, StudyTopicDetail>(
  TOPIC_DETAILS.map((detail) => [detail.slug, detail]),
);

const STAGE_ORDER_MAP = new Map<string, number>(
  KAFKA_STAGES.map((stage) => [stage.id, stage.order]),
);

function sortCatalogItems(
  a: StudyTopicCatalogItem,
  b: StudyTopicCatalogItem,
): number {
  const orderA = STAGE_ORDER_MAP.get(a.stageId) ?? Number.MAX_SAFE_INTEGER;
  const orderB = STAGE_ORDER_MAP.get(b.stageId) ?? Number.MAX_SAFE_INTEGER;
  if (orderA !== orderB) return orderA - orderB;
  return a.orderInStage - b.orderInStage;
}

const ORDERED_PUBLISHED_CATALOG: readonly StudyTopicCatalogItem[] = [
  ...KAFKA_CATALOG,
]
  .filter((item) => item.status === "published" && TOPIC_DETAIL_MAP.has(item.slug))
  .sort(sortCatalogItems);

export function getKafkaStages(): readonly StudyStageMeta[] {
  return KAFKA_STAGES;
}

export function getKafkaStageById(id: string): StudyStageMeta | undefined {
  return KAFKA_STAGES.find((stage) => stage.id === id);
}

export function getKafkaCatalog(): readonly StudyTopicCatalogItem[] {
  return KAFKA_CATALOG;
}

export function getPublishedKafkaTopics(): StudyTopicDetail[] {
  const ordered: StudyTopicDetail[] = [];
  for (const item of ORDERED_PUBLISHED_CATALOG) {
    const detail = TOPIC_DETAIL_MAP.get(item.slug);
    if (detail) {
      ordered.push(detail);
    }
  }
  return ordered;
}

export function getKafkaTopicDetailBySlug(
  slug: string,
): StudyTopicDetail | undefined {
  return TOPIC_DETAIL_MAP.get(slug);
}

export function getAdjacentPublishedKafkaTopics(slug: string): {
  prev: StudyTopicCatalogItem | null;
  next: StudyTopicCatalogItem | null;
} {
  const index = ORDERED_PUBLISHED_CATALOG.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? ORDERED_PUBLISHED_CATALOG[index - 1] : null,
    next:
      index < ORDERED_PUBLISHED_CATALOG.length - 1
        ? ORDERED_PUBLISHED_CATALOG[index + 1]
        : null,
  };
}

export function getKafkaStats(): StudyTrackStats {
  const stageProgress = KAFKA_STAGES.reduce(
    (acc, stage) => {
      acc[stage.id] = { published: 0, total: 0 };
      return acc;
    },
    {} as Record<string, StudyStageProgress>,
  );

  let publishedCount = 0;

  for (const item of KAFKA_CATALOG) {
    if (!stageProgress[item.stageId]) {
      stageProgress[item.stageId] = { published: 0, total: 0 };
    }
    stageProgress[item.stageId].total += 1;
    if (item.status === "published" && TOPIC_DETAIL_MAP.has(item.slug)) {
      stageProgress[item.stageId].published += 1;
      publishedCount += 1;
    }
  }

  return {
    publishedCount,
    totalCount: KAFKA_CATALOG.length,
    stageProgress,
  };
}
