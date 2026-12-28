import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudyHubDetailClient } from "@/components/public/StudyHubDetailClient";
import {
  getAdjacentPublishedKafkaTopics,
  getKafkaStageById,
  getKafkaStats,
  getKafkaTopicDetailBySlug,
  getPublishedKafkaTopics,
} from "@/content/kafka";

export const dynamic = "force-static";

interface KafkaDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedKafkaTopics().map((topic) => ({
    slug: topic.slug,
  }));
}

export async function generateMetadata({
  params,
}: KafkaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getKafkaTopicDetailBySlug(slug);
  if (!topic) {
    return { title: "Kafka Topic Not Found" };
  }
  return {
    title: `${topic.title} · Apache Kafka`,
    description: topic.subtitle,
  };
}

export default async function KafkaDetailPage({
  params,
}: KafkaDetailPageProps) {
  const { slug } = await params;
  const topic = getKafkaTopicDetailBySlug(slug);
  if (!topic) {
    notFound();
  }

  const stage = getKafkaStageById(topic.stageId);
  const stats = getKafkaStats();
  const { prev, next } = getAdjacentPublishedKafkaTopics(topic.slug);

  return (
    <article>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="font-mono text-[12px] text-muted">
            <Link href="/kafka" className="no-underline hover:text-accent">
              Kafka
            </Link>
            <span className="mx-2 text-rule-strong">/</span>
            <span>{stage ? `${stage.code} · ${stage.koreanTitle}` : topic.stageId}</span>
            <span className="mx-2 text-rule-strong">/</span>
            <span className="font-semibold text-accent">{topic.title}</span>
          </nav>

          <header className="mt-5 max-w-[820px]">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="cat-badge">Apache Kafka 학습 노트</span>
              {stage ? (
                <span className="rounded-[2px] border border-rule bg-cover px-2 py-0.5 font-medium text-ink">
                  {stage.code} · {stage.title}
                </span>
              ) : null}
              <span className="text-muted tabular-nums">
                예상 {topic.estimatedMinutes}분 · 업데이트 {topic.updatedAt}
              </span>
            </div>
            <h1 className="mt-3 text-[28px] font-bold leading-[1.28] tracking-tight text-ink sm:text-[36px]">
              {topic.title}
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              {topic.subtitle}
            </p>
          </header>
        </div>
      </section>

      <StudyHubDetailClient
        trackId="kafka"
        basePath="/kafka"
        trackLabel="Kafka"
        totalCount={stats.totalCount}
        topic={topic}
        stage={stage}
        prevTopic={prev}
        nextTopic={next}
      />
    </article>
  );
}
