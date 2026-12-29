import { k8sMasterStudy } from "./article";
import { K8S_SLIDE_DEEP_DIVES } from "./slides";
import type { CsSlideDeepDive } from "../cs-study/types";

export { k8sMasterStudy, K8S_SLIDE_DEEP_DIVES };

export function getK8sSlideDeepDive(
  slideSlug: string,
): CsSlideDeepDive | undefined {
  return K8S_SLIDE_DEEP_DIVES.find((item) => item.slug === slideSlug);
}

export function getAdjacentK8sSlideDeepDives(slideSlug: string): {
  prev: CsSlideDeepDive | null;
  next: CsSlideDeepDive | null;
} {
  const idx = K8S_SLIDE_DEEP_DIVES.findIndex((item) => item.slug === slideSlug);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? K8S_SLIDE_DEEP_DIVES[idx - 1] : null,
    next:
      idx < K8S_SLIDE_DEEP_DIVES.length - 1
        ? K8S_SLIDE_DEEP_DIVES[idx + 1]
        : null,
  };
}
