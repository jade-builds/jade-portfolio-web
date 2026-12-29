import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlideDeepDiveClient } from "@/components/public/cs-study/SlideDeepDiveClient";
import {
  KAFKA_SLIDE_DEEP_DIVES,
  getAdjacentKafkaSlideDeepDives,
  getKafkaSlideDeepDive,
} from "@/content/kafka-study";
import { highlightCodeHtml } from "@/lib/markdown";

export const dynamic = "force-static";

interface KafkaSlidePageProps {
  params: Promise<{ slideSlug: string }>;
}

export async function generateStaticParams() {
  return KAFKA_SLIDE_DEEP_DIVES.map((item) => ({
    slideSlug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: KafkaSlidePageProps): Promise<Metadata> {
  const { slideSlug } = await params;
  const dive = getKafkaSlideDeepDive(slideSlug);
  if (!dive) {
    return { title: "Kafka Slide Concept Not Found" };
  }
  return {
    title: `${dive.title} · Kafka SLIDE ${String(dive.slideNumber).padStart(2, "0")}`,
    description: dive.subtitle,
  };
}

export default async function KafkaSlideDeepDivePage({
  params,
}: KafkaSlidePageProps) {
  const { slideSlug } = await params;
  const dive = getKafkaSlideDeepDive(slideSlug);
  if (!dive) {
    notFound();
  }

  const [highlightedCodeHtml, { prev, next }] = await Promise.all([
    highlightCodeHtml(dive.codeExample.code, dive.codeExample.language),
    Promise.resolve(getAdjacentKafkaSlideDeepDives(slideSlug)),
  ]);

  return (
    <SlideDeepDiveClient
      dive={dive}
      highlightedCodeHtml={highlightedCodeHtml}
      prevSlide={prev}
      nextSlide={next}
      basePath="/kafka"
      hubLabel="Kafka"
      stageHref="/kafka"
      slideHrefBase="/kafka/slides"
    />
  );
}
