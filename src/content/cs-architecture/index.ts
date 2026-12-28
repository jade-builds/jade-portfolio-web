import { CS_CATALOG, CS_STAGES } from "@/content/cs-architecture/catalog";
import { STAGE1_CS_TOPICS } from "@/content/cs-architecture/topics/stage1-os-hardware";
import { STAGE2_CS_TOPICS } from "@/content/cs-architecture/topics/stage2-network";
import { STAGE3_CS_TOPICS } from "@/content/cs-architecture/topics/stage3-database";
import { STAGE4_CS_TOPICS } from "@/content/cs-architecture/topics/stage4-distributed-arch";
import { STAGE5_CS_TOPICS } from "@/content/cs-architecture/topics/stage5-system-design";
import type {
  CsStageMeta,
  CsStageProgress,
  CsTopicCatalogItem,
  CsTopicDetail,
  CsTrackStats,
} from "@/content/cs-architecture/types";

const TOPIC_DETAIL_LIST: readonly CsTopicDetail[] = [
  ...STAGE1_CS_TOPICS,
  ...STAGE2_CS_TOPICS,
  ...STAGE3_CS_TOPICS,
  ...STAGE4_CS_TOPICS,
  ...STAGE5_CS_TOPICS,
];

const TOPIC_DETAIL_MAP: ReadonlyMap<string, CsTopicDetail> = new Map(
  TOPIC_DETAIL_LIST.map((topic) => [topic.slug, topic]),
);

const STAGE_MAP: ReadonlyMap<string, CsStageMeta> = new Map(
  CS_STAGES.map((stage) => [stage.id, stage]),
);

export function getCsStages(): readonly CsStageMeta[] {
  return CS_STAGES;
}

export function getCsStageById(stageId: string): CsStageMeta | undefined {
  return STAGE_MAP.get(stageId);
}

export function getCsCatalog(): readonly CsTopicCatalogItem[] {
  return CS_CATALOG;
}

export function getCsStats(): CsTrackStats {
  const stageProgress: Record<string, CsStageProgress> = {};
  for (const stage of CS_STAGES) {
    stageProgress[stage.id] = { published: 0, total: 0 };
  }

  let publishedCount = 0;
  for (const item of CS_CATALOG) {
    const bucket = stageProgress[item.stageId];
    if (bucket) {
      bucket.total += 1;
      if (item.status === "published") {
        bucket.published += 1;
      }
    }
    if (item.status === "published") {
      publishedCount += 1;
    }
  }

  return {
    publishedCount,
    totalCount: CS_CATALOG.length,
    stageProgress,
  };
}

export function getPublishedCsTopics(): readonly CsTopicDetail[] {
  return CS_CATALOG.filter((item) => item.status === "published")
    .map((item) => TOPIC_DETAIL_MAP.get(item.slug))
    .filter((detail): detail is CsTopicDetail => Boolean(detail));
}

export function getCsTopicDetailBySlug(
  slug: string,
): CsTopicDetail | undefined {
  return TOPIC_DETAIL_MAP.get(slug);
}

export function getAdjacentPublishedCsTopics(slug: string): {
  prev: CsTopicCatalogItem | null;
  next: CsTopicCatalogItem | null;
} {
  const publishedCatalog = CS_CATALOG.filter(
    (item) => item.status === "published" && TOPIC_DETAIL_MAP.has(item.slug),
  );
  const index = publishedCatalog.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? publishedCatalog[index - 1] : null,
    next:
      index < publishedCatalog.length - 1 ? publishedCatalog[index + 1] : null,
  };
}
