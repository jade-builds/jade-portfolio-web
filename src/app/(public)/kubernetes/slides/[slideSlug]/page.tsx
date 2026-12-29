import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlideDeepDiveClient } from "@/components/public/cs-study/SlideDeepDiveClient";
import {
  K8S_SLIDE_DEEP_DIVES,
  getAdjacentK8sSlideDeepDives,
  getK8sSlideDeepDive,
} from "@/content/k8s-study";
import { highlightCodeHtml } from "@/lib/markdown";

export const dynamic = "force-static";

interface KubernetesSlidePageProps {
  params: Promise<{ slideSlug: string }>;
}

export async function generateStaticParams() {
  return K8S_SLIDE_DEEP_DIVES.map((item) => ({
    slideSlug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: KubernetesSlidePageProps): Promise<Metadata> {
  const { slideSlug } = await params;
  const dive = getK8sSlideDeepDive(slideSlug);
  if (!dive) {
    return { title: "Kubernetes Slide Concept Not Found" };
  }
  return {
    title: `${dive.title} · Kubernetes SLIDE ${String(dive.slideNumber).padStart(2, "0")}`,
    description: dive.subtitle,
  };
}

export default async function KubernetesSlideDeepDivePage({
  params,
}: KubernetesSlidePageProps) {
  const { slideSlug } = await params;
  const dive = getK8sSlideDeepDive(slideSlug);
  if (!dive) {
    notFound();
  }

  const [highlightedCodeHtml, { prev, next }] = await Promise.all([
    highlightCodeHtml(dive.codeExample.code, dive.codeExample.language),
    Promise.resolve(getAdjacentK8sSlideDeepDives(slideSlug)),
  ]);

  return (
    <SlideDeepDiveClient
      dive={dive}
      highlightedCodeHtml={highlightedCodeHtml}
      prevSlide={prev}
      nextSlide={next}
      basePath="/kubernetes"
      hubLabel="Kubernetes"
      stageHref="/kubernetes"
      slideHrefBase="/kubernetes/slides"
    />
  );
}
