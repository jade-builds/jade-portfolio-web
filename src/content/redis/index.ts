import type {
  StudyStageMeta,
  StudyStageProgress,
  StudyTopicCatalogItem,
  StudyTopicDetail,
  StudyTrackStats,
} from "../study-hub/types";
import { REDIS_CATALOG, REDIS_STAGES } from "./catalog";
import { STAGE1_REDIS_TOPICS } from "./topics/stage1-architecture";
import { STAGE2_REDIS_TOPICS } from "./topics/stage2-data-structures";
import { STAGE3_REDIS_TOPICS } from "./topics/stage3-persistence-ha";
import { STAGE4_REDIS_TOPICS } from "./topics/stage4-memory-locks";

const TOPIC_DETAILS: readonly StudyTopicDetail[] = [
  ...STAGE1_REDIS_TOPICS,
  ...STAGE2_REDIS_TOPICS,
  ...STAGE3_REDIS_TOPICS,
  ...STAGE4_REDIS_TOPICS,
];

const TOPIC_DETAIL_MAP = new Map<string, StudyTopicDetail>(
  TOPIC_DETAILS.map((detail) => [detail.slug, detail]),
);

const STAGE_ORDER_MAP = new Map<string, number>(
  REDIS_STAGES.map((stage) => [stage.id, stage.order]),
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
  ...REDIS_CATALOG,
]
  .filter(
    (item) => item.status === "published" && TOPIC_DETAIL_MAP.has(item.slug),
  )
  .sort(sortCatalogItems);

export function getRedisStages(): readonly StudyStageMeta[] {
  return REDIS_STAGES;
}

export function getRedisStageById(id: string): StudyStageMeta | undefined {
  return REDIS_STAGES.find((stage) => stage.id === id);
}

export function getRedisCatalog(): readonly StudyTopicCatalogItem[] {
  return REDIS_CATALOG;
}

export function getPublishedRedisTopics(): StudyTopicDetail[] {
  const ordered: StudyTopicDetail[] = [];
  for (const item of ORDERED_PUBLISHED_CATALOG) {
    const detail = TOPIC_DETAIL_MAP.get(item.slug);
    if (detail) {
      ordered.push(detail);
    }
  }
  return ordered;
}

export function getRedisTopicDetailBySlug(
  slug: string,
): StudyTopicDetail | undefined {
  return TOPIC_DETAIL_MAP.get(slug);
}

export function getAdjacentPublishedRedisTopics(slug: string): {
  prev: StudyTopicCatalogItem | null;
  next: StudyTopicCatalogItem | null;
} {
  const index = ORDERED_PUBLISHED_CATALOG.findIndex(
    (item) => item.slug === slug,
  );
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

export function getRedisStats(): StudyTrackStats {
  const stageProgress = REDIS_STAGES.reduce(
    (acc, stage) => {
      acc[stage.id] = { published: 0, total: 0 };
      return acc;
    },
    {} as Record<string, StudyStageProgress>,
  );

  let publishedCount = 0;

  for (const item of REDIS_CATALOG) {
    const bucket = stageProgress[item.stageId];
    if (!bucket) continue;
    bucket.total += 1;
    if (item.status === "published" && TOPIC_DETAIL_MAP.has(item.slug)) {
      bucket.published += 1;
      publishedCount += 1;
    }
  }

  return {
    publishedCount,
    totalCount: REDIS_CATALOG.length,
    stageProgress,
  };
}
