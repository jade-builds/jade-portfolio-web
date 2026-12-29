import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlideDeepDiveClient } from "@/components/public/cs-study/SlideDeepDiveClient";
import {
  CS_SLIDE_DEEP_DIVES,
  getAdjacentCsSlideDeepDives,
  getCsSlideDeepDive,
} from "@/content/cs-study";
import { highlightCodeHtml } from "@/lib/markdown";

export const dynamic = "force-static";

interface SlideDeepDivePageProps {
  params: Promise<{ slug: string; slideSlug: string }>;
}

export async function generateStaticParams() {
  return CS_SLIDE_DEEP_DIVES.map((item) => ({
    slug: item.stageSlug,
    slideSlug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: SlideDeepDivePageProps): Promise<Metadata> {
  const { slug, slideSlug } = await params;
  const dive = getCsSlideDeepDive(slug, slideSlug);
  if (!dive) {
    return { title: "Slide Concept Not Found" };
  }
  return {
    title: `${dive.title} · SLIDE ${String(dive.slideNumber).padStart(2, "0")}`,
    description: dive.subtitle,
  };
}

export default async function SlideDeepDivePage({
  params,
}: SlideDeepDivePageProps) {
  const { slug, slideSlug } = await params;
  const dive = getCsSlideDeepDive(slug, slideSlug);
  if (!dive) {
    notFound();
  }

  const [highlightedCodeHtml, { prev, next }] = await Promise.all([
    highlightCodeHtml(dive.codeExample.code, dive.codeExample.language),
    Promise.resolve(getAdjacentCsSlideDeepDives(slug, slideSlug)),
  ]);

  return (
    <SlideDeepDiveClient
      dive={dive}
      highlightedCodeHtml={highlightedCodeHtml}
      prevSlide={prev}
      nextSlide={next}
    />
  );
}
