import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudyHubDetailClient } from "@/components/public/StudyHubDetailClient";
import {
  getAdjacentPublishedRedisTopics,
  getPublishedRedisTopics,
  getRedisStageById,
  getRedisStats,
  getRedisTopicDetailBySlug,
} from "@/content/redis";

export const dynamic = "force-static";

interface RedisDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedRedisTopics().map((topic) => ({
    slug: topic.slug,
  }));
}

export async function generateMetadata({
  params,
}: RedisDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getRedisTopicDetailBySlug(slug);
  if (!topic) {
    return { title: "Redis Topic Not Found" };
  }
  return {
    title: `${topic.title} · Redis`,
    description: topic.subtitle,
  };
}

export default async function RedisDetailPage({
  params,
}: RedisDetailPageProps) {
  const { slug } = await params;
  const topic = getRedisTopicDetailBySlug(slug);
  if (!topic) {
    notFound();
  }

  const stage = getRedisStageById(topic.stageId);
  const stats = getRedisStats();
  const { prev, next } = getAdjacentPublishedRedisTopics(topic.slug);

  return (
    <article>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="font-mono text-[12px] text-muted">
            <Link href="/redis" className="no-underline hover:text-accent">
              Redis
            </Link>
            <span className="mx-2 text-rule-strong">/</span>
            <span>{stage ? `${stage.code} · ${stage.koreanTitle}` : topic.stageId}</span>
            <span className="mx-2 text-rule-strong">/</span>
            <span className="font-semibold text-accent">{topic.title}</span>
          </nav>

          <header className="mt-5 max-w-[820px]">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="cat-badge">Redis 학습 노트</span>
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
        trackId="redis"
        basePath="/redis"
        trackLabel="Redis"
        totalCount={stats.totalCount}
        topic={topic}
        stage={stage}
        prevTopic={prev}
        nextTopic={next}
      />
    </article>
  );
}
