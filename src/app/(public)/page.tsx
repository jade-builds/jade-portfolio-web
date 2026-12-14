import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BioToggle } from "@/components/public/BioToggle";
import {
  CAREER_PROFILE,
  FEATURED_PROJECTS,
  ROUND_ROBIN_PROJECT_IDS,
  getProjectById,
} from "@/data/career";
import { getPublicPosts } from "@/lib/posts";
import { formatDateDot } from "@/lib/site";

export default async function HomePage() {
  const allPosts = await getPublicPosts();
  const latestPosts = allPosts.slice(0, 5);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      {/* Hero Section: Left-aligned Declarative Identity */}
      <section className="max-w-[780px]">
        <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
          {CAREER_PROFILE.kicker}
        </p>

        <h1 className="mt-4 text-[28px] font-semibold leading-[1.28] tracking-tight text-ink sm:text-[38px]">
          {CAREER_PROFILE.headline}
        </h1>

        <p className="mt-4 font-mono text-[13px] leading-relaxed text-muted tabular-nums">
          {CAREER_PROFILE.summaryMeta}
        </p>

        <BioToggle
          shortBio={CAREER_PROFILE.bio.short}
          detailedBio={CAREER_PROFILE.bio.detailed}
        />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex h-10 items-center rounded-sm border border-accent bg-accent px-4 font-mono text-[12.5px] font-medium text-canvas no-underline transition-opacity hover:opacity-90"
          >
            Projects 보기
          </Link>
          <Link
            href="/about"
            className="inline-flex h-10 items-center rounded-sm border border-rule bg-surface px-4 font-mono text-[12.5px] font-medium text-ink no-underline transition-colors hover:border-accent hover:text-accent"
          >
            About &amp; 경력
          </Link>
          <a
            href={CAREER_PROFILE.publicLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1 px-2.5 font-mono text-[12.5px] text-muted no-underline transition-colors hover:text-accent"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Selected Work (5 Featured Cases) */}
      <section className="mt-16 border-t border-rule pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
              Selected Work
            </p>
            <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
              대표 실무 사례 5선
            </h2>
          </div>
          <Link
            href="/projects"
            className="font-mono text-[12.5px] text-accent no-underline hover:underline"
          >
            전체 12개 프로젝트 보기 →
          </Link>
        </div>

        <ol className="mt-6 divide-y divide-rule border-y border-rule">
          {FEATURED_PROJECTS.map((project) => {
            const leadMetric = project.verifiedMetrics[0];
            return (
              <li key={project.id} className="py-5">
                <article className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-8">
                  <div className="space-y-1 font-mono text-[12px] text-muted tabular-nums">
                    <p className="tracking-wider text-accent uppercase">{project.code}</p>
                    <p>{project.period}</p>
                    <p className="font-sans text-[13px] text-muted">{project.company}</p>
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-[18px] font-semibold leading-snug tracking-tight text-ink">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="no-underline transition-colors hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                      {project.oneLineImpact}
                    </p>

                    {leadMetric ? (
                      <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] tabular-nums">
                        <span className="text-muted">{leadMetric.label}:</span>
                        {leadMetric.before ? (
                          <>
                            <span className="text-warn">{leadMetric.before}</span>
                            <span className="text-muted">→</span>
                          </>
                        ) : null}
                        <span className="font-medium text-accent">{leadMetric.after}</span>
                        {leadMetric.delta ? (
                          <span className="text-muted">({leadMetric.delta})</span>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Latest Writing */}
      <section className="mt-16 border-t border-rule pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
              Latest Writing
            </p>
            <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
              엔지니어링 노트 &amp; Daily CS
            </h2>
          </div>
          <Link
            href="/blog"
            className="font-mono text-[12.5px] text-accent no-underline hover:underline"
          >
            전체 글 아카이브 →
          </Link>
        </div>

        {latestPosts.length > 0 ? (
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {latestPosts.map((post) => {
              const linkedProject = post.projectId ? getProjectById(post.projectId) : undefined;
              const summaryText = post.summary || post.tldr[0] || "";
              return (
                <li key={post.id} className="py-4">
                  <article className="flex flex-col gap-2 sm:grid sm:grid-cols-[150px_1fr_auto] sm:items-baseline sm:gap-6">
                    <div className="flex items-center gap-2 font-mono text-[12px] text-muted tabular-nums">
                      <time dateTime={new Date(post.publishedAt).toISOString()}>
                        {formatDateDot(post.publishedAt)}
                      </time>
                      <span className="text-rule">·</span>
                      <span className="text-accent uppercase">
                        {post.kind === "daily_cs" ? "Daily CS" : "Essay"}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[17px] font-medium leading-snug text-ink">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="no-underline transition-colors hover:text-accent"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      {summaryText ? (
                        <p className="mt-1 line-clamp-1 text-[14px] text-muted">
                          {summaryText}
                        </p>
                      ) : null}
                      {linkedProject ? (
                        <p className="mt-1 font-mono text-[11px] text-muted">
                          Applied in {linkedProject.code} · {linkedProject.titleShort}
                        </p>
                      ) : null}
                    </div>

                    <span className="font-mono text-[12px] text-muted tabular-nums sm:text-right">
                      {post.readingMinutes} min
                    </span>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-6 rounded-sm border border-rule bg-surface p-6">
            <p className="font-mono text-[11px] tracking-widest text-accent uppercase">
              Daily 09:00 KST Automated CS Deep-Dive
            </p>
            <p className="mt-2 max-w-[700px] text-[15px] leading-relaxed text-ink">
              실무 {ROUND_ROBIN_PROJECT_IDS.length}개 프로젝트를 순환하며 중복 없는 5주제 통합 CS 딥다이브 아티클이 매일 자동 발행될 예정입니다. 발행되는 모든 글은{" "}
              <Link href="/blog" className="text-accent underline underline-offset-4">
                Writing 아카이브
              </Link>
              와{" "}
              <a href="/feed.xml" className="text-accent underline underline-offset-4">
                RSS 피드
              </a>
              에서 바로 열람할 수 있습니다.
            </p>
          </div>
        )}
      </section>

      {/* Operating Principles */}
      <section className="mt-16 border-t border-rule pt-10">
        <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
          Engineering Principles
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {CAREER_PROFILE.engineeringPrinciples.map((principle, idx) => (
            <div
              key={idx}
              className="rounded-sm border border-rule bg-surface p-5 text-[15px] leading-relaxed text-ink"
            >
              <span className="font-mono text-[11px] tracking-wider text-accent uppercase">
                0{idx + 1}
              </span>
              <p className="mt-2">{principle}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
