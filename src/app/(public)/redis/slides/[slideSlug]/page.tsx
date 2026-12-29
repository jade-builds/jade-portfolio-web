import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlideDeepDiveClient } from "@/components/public/cs-study/SlideDeepDiveClient";
import {
  REDIS_SLIDE_DEEP_DIVES,
  getAdjacentRedisSlideDeepDives,
  getRedisSlideDeepDive,
} from "@/content/redis-study";
import { highlightCodeHtml } from "@/lib/markdown";

export const dynamic = "force-static";

interface RedisSlidePageProps {
  params: Promise<{ slideSlug: string }>;
}

export async function generateStaticParams() {
  return REDIS_SLIDE_DEEP_DIVES.map((item) => ({
    slideSlug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: RedisSlidePageProps): Promise<Metadata> {
  const { slideSlug } = await params;
  const dive = getRedisSlideDeepDive(slideSlug);
  if (!dive) {
    return { title: "Redis Slide Concept Not Found" };
  }
  return {
    title: `${dive.title} · Redis SLIDE ${String(dive.slideNumber).padStart(2, "0")}`,
    description: dive.subtitle,
  };
}

export default async function RedisSlideDeepDivePage({
  params,
}: RedisSlidePageProps) {
  const { slideSlug } = await params;
  const dive = getRedisSlideDeepDive(slideSlug);
  if (!dive) {
    notFound();
  }

  const [highlightedCodeHtml, { prev, next }] = await Promise.all([
    highlightCodeHtml(dive.codeExample.code, dive.codeExample.language),
    Promise.resolve(getAdjacentRedisSlideDeepDives(slideSlug)),
  ]);

  return (
    <SlideDeepDiveClient
      dive={dive}
      highlightedCodeHtml={highlightedCodeHtml}
      prevSlide={prev}
      nextSlide={next}
      basePath="/redis"
      hubLabel="Redis"
      stageHref="/redis"
      slideHrefBase="/redis/slides"
    />
  );
}
