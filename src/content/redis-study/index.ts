import type { CsSlideDeepDive } from "../cs-study/types";
import { redisMasterStudy } from "./article";
import { REDIS_SLIDE_DEEP_DIVES } from "./slides";

export { redisMasterStudy, REDIS_SLIDE_DEEP_DIVES };

export function getRedisSlideDeepDive(
  slideSlug: string,
): CsSlideDeepDive | undefined {
  return REDIS_SLIDE_DEEP_DIVES.find((item) => item.slug === slideSlug);
}

export function getAdjacentRedisSlideDeepDives(slideSlug: string): {
  prev: CsSlideDeepDive | null;
  next: CsSlideDeepDive | null;
} {
  const idx = REDIS_SLIDE_DEEP_DIVES.findIndex((item) => item.slug === slideSlug);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? REDIS_SLIDE_DEEP_DIVES[idx - 1] : null,
    next:
      idx < REDIS_SLIDE_DEEP_DIVES.length - 1
        ? REDIS_SLIDE_DEEP_DIVES[idx + 1]
        : null,
  };
}
