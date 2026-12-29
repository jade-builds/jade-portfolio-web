import { stage0OverviewStudy } from "./stage-0-overview";
import { stage1OsStudy } from "./stage-1-os";
import { stage2NetworkStudy } from "./stage-2-network";
import { stage3DatabaseStudy } from "./stage-3-database";
import { stage4DistributedStudy } from "./stage-4-distributed";
import { stage5SystemDesignStudy } from "./stage-5-system-design";
import { stage6RealWorldCasesStudy } from "./stage-6-real-world-cases";
import { STAGE_0_SLIDE_DEEP_DIVES } from "./slides/stage-0-slides";
import { STAGE_1_SLIDE_DEEP_DIVES } from "./slides/stage-1-slides";
import { STAGE_2_SLIDE_DEEP_DIVES } from "./slides/stage-2-slides";
import { STAGE_3_SLIDE_DEEP_DIVES } from "./slides/stage-3-slides";
import { STAGE_4_SLIDE_DEEP_DIVES } from "./slides/stage-4-slides";
import { STAGE_5_SLIDE_DEEP_DIVES } from "./slides/stage-5-slides";
import { STAGE_6_PART1_DEEP_DIVES } from "./slides/stage-6-part1";
import { STAGE_6_PART2_DEEP_DIVES } from "./slides/stage-6-part2";
import type { CsSlideDeepDive, CsStudyArticle } from "./types";

export const CS_STUDY_ARTICLES: readonly CsStudyArticle[] = [
  stage0OverviewStudy,
  stage1OsStudy,
  stage2NetworkStudy,
  stage3DatabaseStudy,
  stage4DistributedStudy,
  stage5SystemDesignStudy,
  stage6RealWorldCasesStudy,
];

export const CS_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  ...STAGE_0_SLIDE_DEEP_DIVES,
  ...STAGE_1_SLIDE_DEEP_DIVES,
  ...STAGE_2_SLIDE_DEEP_DIVES,
  ...STAGE_3_SLIDE_DEEP_DIVES,
  ...STAGE_4_SLIDE_DEEP_DIVES,
  ...STAGE_5_SLIDE_DEEP_DIVES,
  ...STAGE_6_PART1_DEEP_DIVES,
  ...STAGE_6_PART2_DEEP_DIVES,
];

export function getCsStudyArticleBySlug(
  slug: string,
): CsStudyArticle | undefined {
  return CS_STUDY_ARTICLES.find((article) => article.slug === slug);
}

export function getAdjacentCsStudyArticles(slug: string): {
  prev: CsStudyArticle | null;
  next: CsStudyArticle | null;
} {
  const idx = CS_STUDY_ARTICLES.findIndex((article) => article.slug === slug);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? CS_STUDY_ARTICLES[idx - 1] : null,
    next:
      idx < CS_STUDY_ARTICLES.length - 1 ? CS_STUDY_ARTICLES[idx + 1] : null,
  };
}

export function getCsSlideDeepDive(
  stageSlug: string,
  slideSlug: string,
): CsSlideDeepDive | undefined {
  return CS_SLIDE_DEEP_DIVES.find(
    (item) => item.stageSlug === stageSlug && item.slug === slideSlug,
  );
}

export function getAdjacentCsSlideDeepDives(
  stageSlug: string,
  slideSlug: string,
): {
  prev: CsSlideDeepDive | null;
  next: CsSlideDeepDive | null;
} {
  const stageSlides = CS_SLIDE_DEEP_DIVES.filter(
    (item) => item.stageSlug === stageSlug,
  );
  const idx = stageSlides.findIndex((item) => item.slug === slideSlug);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? stageSlides[idx - 1] : null,
    next: idx < stageSlides.length - 1 ? stageSlides[idx + 1] : null,
  };
}
