import type { CsSlideDeepDive } from "../cs-study/types";
import { kafkaMasterStudy } from "./article";
import { KAFKA_SLIDE_DEEP_DIVES } from "./slides";

export { kafkaMasterStudy, KAFKA_SLIDE_DEEP_DIVES };

export function getKafkaSlideDeepDive(
  slideSlug: string,
): CsSlideDeepDive | undefined {
  return KAFKA_SLIDE_DEEP_DIVES.find((item) => item.slug === slideSlug);
}

export function getAdjacentKafkaSlideDeepDives(slideSlug: string): {
  prev: CsSlideDeepDive | null;
  next: CsSlideDeepDive | null;
} {
  const idx = KAFKA_SLIDE_DEEP_DIVES.findIndex((item) => item.slug === slideSlug);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? KAFKA_SLIDE_DEEP_DIVES[idx - 1] : null,
    next:
      idx < KAFKA_SLIDE_DEEP_DIVES.length - 1
        ? KAFKA_SLIDE_DEEP_DIVES[idx + 1]
        : null,
  };
}
