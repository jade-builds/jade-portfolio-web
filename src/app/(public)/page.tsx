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
    <div>
      {/* Hero Section: 36px Hairline Grid Backdrop with 1px Bottom Rule */}
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
          <div className="max-w-[780px]">
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
              {CAREER_PROFILE.kicker}
            </p>

            <h1 className="mt-4 text-[29px] font-bold leading-[1.24] tracking-tight text-ink sm:text-[40px]">
              {CAREER_PROFILE.headline}
            </h1>

            <p className="mt-4 font-mono text-[13px] leading-relaxed text-muted tabular-nums">
              {CAREER_PROFILE.summaryMeta}
            </p>

            {/* Clean Typographic Section Index Strip */}
            <nav
              aria-label="콘텐츠 섹션 바로가기"
              className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[12px] text-muted"
            >
              <Link
                href="/projects"
                className="no-underline transition-colors duration-150 hover:text-accent"
              >
                01 Portfolio
              </Link>
              <span aria-hidden="true" className="text-rule-strong">·</span>
              <Link
                href="/blog"
                className="no-underline transition-colors duration-150 hover:text-accent"
              >
                02 CS Writing
              </Link>
              <span aria-hidden="true" className="text-rule-strong">·</span>
              <Link
                href="/algorithm"
                className="no-underline transition-colors duration-150 hover:text-accent"
              >
                03 Algorithm
              </Link>
              <span aria-hidden="true" className="text-rule-strong">·</span>
              <Link
                href="/kubernetes"
                className="no-underline transition-colors duration-150 hover:text-accent"
              >
                04 Kubernetes
              </Link>
              <span aria-hidden="true" className="text-rule-strong">·</span>
              <Link
                href="/cs-architecture"
                className="no-underline transition-colors duration-150 hover:text-accent"
              >
                05 CS &amp; Arch
              </Link>
              <span aria-hidden="true" className="text-rule-strong">·</span>
              <Link
                href="/kafka"
                className="no-underline transition-colors duration-150 hover:text-accent"
              >
                06 Kafka
              </Link>
              <span aria-hidden="true" className="text-rule-strong">·</span>
              <Link
                href="/redis"
                className="no-underline transition-colors duration-150 hover:text-accent"
              >
                07 Redis
              </Link>
              <span aria-hidden="true" className="text-rule-strong">·</span>
              <Link
                href="/aws-ai"
                className="no-underline transition-colors duration-150 hover:text-accent"
              >
                08 AWS AI
              </Link>
            </nav>

            <BioToggle
              shortBio={CAREER_PROFILE.bio.short}
              detailedBio={CAREER_PROFILE.bio.detailed}
            />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="b-btn-primary inline-flex h-10 items-center px-4.5 font-mono text-[12.5px] font-semibold no-underline"
              >
                Projects 보기
              </Link>
              <Link
                href="/about"
                className="inline-flex h-10 items-center rounded-[2px] border border-rule-strong bg-surface px-4.5 font-mono text-[12.5px] font-medium text-ink no-underline transition-colors duration-150 hover:bg-cover"
              >
                About &amp; 경력
              </Link>
              <a
                href={CAREER_PROFILE.publicLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1 px-2.5 font-mono text-[12.5px] text-muted no-underline transition-colors duration-150 hover:text-accent"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-14 px-6 py-12 sm:py-16">
        {/* Selected Work — 1-Row Hairline Matrix */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                Selected Work
              </p>
              <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">
                대표 실무 사례 5선
              </h2>
            </div>
            <Link
              href="/projects"
              className="font-mono text-[12.5px] font-medium text-accent no-underline hover:underline"
            >
              전체 12개 프로젝트 보기 →
            </Link>
          </div>

          <ol className="mt-6 divide-y divide-rule border-y border-rule-strong bg-surface">
            {FEATURED_PROJECTS.map((project) => {
              const leadMetric = project.verifiedMetrics[0];
              return (
                <li key={project.id}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid grid-cols-1 gap-2 px-4 py-3.5 no-underline transition-colors duration-150 hover:bg-cover sm:grid-cols-[82px_210px_1fr_130px] sm:items-center sm:gap-4"
                  >
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase tabular-nums">
                      {project.code}
                    </span>

                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold leading-snug text-ink transition-colors duration-150 group-hover:text-accent">
                        {project.titleShort}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] text-muted">
                        {project.company}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[13px] leading-snug text-body">
                        {project.oneLineImpact}
                      </p>
                      {leadMetric ? (
                        <p className="mt-1 font-mono text-[11px] text-muted tabular-nums">
                          {leadMetric.label}:{" "}
                          {leadMetric.before ? (
                            <>
                              <span className="text-muted">{leadMetric.before}</span>
                              <span> → </span>
                            </>
                          ) : null}
                          <span className="font-semibold text-ink">{leadMetric.after}</span>
                          {leadMetric.delta ? ` (${leadMetric.delta})` : ""}
                        </p>
                      ) : null}
                    </div>

                    <span className="font-mono text-[11px] text-muted tabular-nums sm:text-right">
                      {project.period}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Latest Writing */}
        <section className="border-t border-rule pt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                Latest Writing
              </p>
              <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">
                엔지니어링 노트 &amp; Daily CS
              </h2>
            </div>
            <Link
              href="/blog"
              className="font-mono text-[12.5px] font-medium text-accent no-underline hover:underline"
            >
              전체 글 아카이브 →
            </Link>
          </div>

          {latestPosts.length > 0 ? (
            <ul className="mt-6 divide-y divide-rule border-y border-rule-strong bg-surface">
              {latestPosts.map((post) => {
                const linkedProject = post.projectId ? getProjectById(post.projectId) : undefined;
                const summaryText = post.summary || post.tldr[0] || "";
                const isDailyCs = post.kind === "daily_cs";
                return (
                  <li key={post.id}>
                    <article className="group px-4 py-4 transition-colors duration-150 hover:bg-cover">
                      <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[160px_1fr_auto] sm:items-baseline sm:gap-6">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-muted tabular-nums sm:flex-col sm:items-start sm:gap-1.5">
                          <time dateTime={new Date(post.publishedAt).toISOString()}>
                            {formatDateDot(post.publishedAt)}
                          </time>
                          <span className="cat-badge">
                            {isDailyCs ? "Daily CS" : "Essay"}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-[17px] font-semibold leading-snug text-ink">
                            <Link
                              href={`/blog/${post.slug}`}
                              className="no-underline transition-colors duration-150 hover:text-accent"
                            >
                              {post.title}
                            </Link>
                          </h3>
                          {summaryText ? (
                            <p className="mt-1 line-clamp-1 text-[14px] text-body">
                              {summaryText}
                            </p>
                          ) : null}
                          {linkedProject ? (
                            <p className="mt-1.5 font-mono text-[11px] font-medium text-muted">
                              Applied in {linkedProject.code} · {linkedProject.titleShort}
                            </p>
                          ) : null}
                        </div>

                        <span className="font-mono text-[12px] text-muted tabular-nums sm:text-right">
                          {post.readingMinutes} min
                        </span>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="callout-b callout-cs mt-6 p-6">
              <p className="font-mono text-[11px] font-semibold tracking-widest text-accent uppercase">
                Daily 09:00 KST Automated CS Deep-Dive
              </p>
              <p className="mt-2 max-w-[700px] text-[15px] leading-relaxed text-body">
                실무 {ROUND_ROBIN_PROJECT_IDS.length}개 프로젝트를 차례로 돌며 주제가 겹치지 않는 5주제 CS 글을 매일 발행합니다. 올라온 글은{" "}
                <Link href="/blog" className="font-medium text-accent underline underline-offset-4">
                  Writing 아카이브
                </Link>
                와{" "}
                <a href="/feed.xml" className="font-medium text-accent underline underline-offset-4">
                  RSS 피드
                </a>
                에서 바로 읽을 수 있습니다.
              </p>
            </div>
          )}
        </section>

        {/* Operating Principles */}
        <section className="border-t border-rule pt-10">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-muted uppercase">
            Engineering Principles
          </p>
          <div className="mt-4 divide-y divide-rule border-y border-rule">
            {CAREER_PROFILE.engineeringPrinciples.map((principle, idx) => (
              <div
                key={idx}
                className="grid gap-2 py-4 text-[15px] leading-relaxed text-ink sm:grid-cols-[56px_1fr] sm:items-baseline sm:gap-4"
              >
                <span className="font-mono text-[11px] font-semibold tracking-wider text-muted tabular-nums">
                  0{idx + 1}
                </span>
                <p>{principle}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
