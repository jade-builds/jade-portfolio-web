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
      {/* Hero Section: Preset B Expressive Radial Backdrop */}
      <section className="theme-hero-backdrop border-b border-rule">
        <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
          <div className="max-w-[780px]">
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
              {CAREER_PROFILE.kicker}
            </p>

            <h1 className="mt-4 text-[29px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[40px]">
              {CAREER_PROFILE.headline}
            </h1>

            <p className="mt-4 font-mono text-[13px] leading-relaxed text-muted tabular-nums">
              {CAREER_PROFILE.summaryMeta}
            </p>

            {/* 4-Category Semantic Quick Navigation */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Link href="/projects" className="cat-badge cat-badge-portfolio no-underline transition-transform duration-150 hover:-translate-y-0.5">
                <span className="cat-badge-dot" aria-hidden="true" />
                Portfolio
              </Link>
              <Link href="/blog" className="cat-badge cat-badge-cs no-underline transition-transform duration-150 hover:-translate-y-0.5">
                <span className="cat-badge-dot" aria-hidden="true" />
                CS
              </Link>
              <Link href="/algorithm" className="cat-badge cat-badge-algo no-underline transition-transform duration-150 hover:-translate-y-0.5">
                <span className="cat-badge-dot" aria-hidden="true" />
                Algorithm
              </Link>
              <Link href="/kubernetes" className="cat-badge cat-badge-k8s no-underline transition-transform duration-150 hover:-translate-y-0.5">
                <span className="cat-badge-dot" aria-hidden="true" />
                Kubernetes
              </Link>
            </div>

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
                className="inline-flex h-10 items-center rounded-[10px] border border-rule-strong bg-surface px-4.5 font-mono text-[12.5px] font-medium text-ink no-underline shadow-xs transition-all duration-150 hover:border-accent hover:bg-accent-soft hover:text-accent"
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

      <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
        {/* Selected Work (5 Featured Cases) */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="cat-badge cat-badge-portfolio">
                <span className="cat-badge-dot" aria-hidden="true" />
                Selected Work
              </span>
              <h2 className="mt-2.5 text-[24px] font-bold tracking-tight text-ink">
                대표 실무 사례 5선
              </h2>
            </div>
            <Link
              href="/projects"
              className="font-mono text-[12.5px] font-medium text-cat-portfolio no-underline hover:underline"
            >
              전체 12개 프로젝트 보기 →
            </Link>
          </div>

          <ol className="mt-6 grid gap-4">
            {FEATURED_PROJECTS.map((project) => {
              const leadMetric = project.verifiedMetrics[0];
              return (
                <li key={project.id}>
                  <article className="b-card b-card-interactive border-t-2 border-t-cat-portfolio-dot/70 p-5 sm:p-6">
                    <div className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-8">
                      <div className="space-y-1 font-mono text-[12px] text-muted tabular-nums">
                        <p className="font-semibold tracking-wider text-cat-portfolio uppercase">
                          {project.code}
                        </p>
                        <p>{project.period}</p>
                        <p className="font-sans text-[13px] text-muted">{project.company}</p>
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-[18px] font-bold leading-snug tracking-tight text-ink">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="no-underline transition-colors duration-150 hover:text-accent"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-body">
                          {project.oneLineImpact}
                        </p>

                        {leadMetric ? (
                          <div className="mt-3.5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-lg border border-rule bg-cover px-3 py-1.5 font-mono text-[12px] tabular-nums">
                            <span className="text-muted">{leadMetric.label}:</span>
                            {leadMetric.before ? (
                              <>
                                <span className="text-cat-cs">{leadMetric.before}</span>
                                <span className="text-muted">→</span>
                              </>
                            ) : null}
                            <span className="font-semibold text-cat-portfolio">{leadMetric.after}</span>
                            {leadMetric.delta ? (
                              <span className="text-muted">({leadMetric.delta})</span>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Latest Writing */}
        <section className="mt-16 border-t border-rule pt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="cat-badge cat-badge-cs">
                <span className="cat-badge-dot" aria-hidden="true" />
                Latest Writing
              </span>
              <h2 className="mt-2.5 text-[24px] font-bold tracking-tight text-ink">
                엔지니어링 노트 &amp; Daily CS
              </h2>
            </div>
            <Link
              href="/blog"
              className="font-mono text-[12.5px] font-medium text-cat-cs no-underline hover:underline"
            >
              전체 글 아카이브 →
            </Link>
          </div>

          {latestPosts.length > 0 ? (
            <ul className="mt-6 grid gap-3.5">
              {latestPosts.map((post) => {
                const linkedProject = post.projectId ? getProjectById(post.projectId) : undefined;
                const summaryText = post.summary || post.tldr[0] || "";
                const isDailyCs = post.kind === "daily_cs";
                return (
                  <li key={post.id}>
                    <article className="b-card b-card-interactive p-5">
                      <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[160px_1fr_auto] sm:items-baseline sm:gap-6">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-muted tabular-nums sm:flex-col sm:items-start sm:gap-1.5">
                          <time dateTime={new Date(post.publishedAt).toISOString()}>
                            {formatDateDot(post.publishedAt)}
                          </time>
                          <span className={isDailyCs ? "cat-badge cat-badge-cs" : "cat-badge cat-badge-portfolio"}>
                            <span className="cat-badge-dot" aria-hidden="true" />
                            {isDailyCs ? "Daily CS" : "Essay"}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-[17px] font-semibold leading-snug text-ink">
                            <Link
                              href={`/blog/${post.slug}`}
                              className="no-underline transition-colors duration-150 hover:text-cat-cs"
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
                            <p className="mt-1.5 font-mono text-[11px] font-medium text-cat-portfolio">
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
              <p className="font-mono text-[11px] font-semibold tracking-widest text-cat-cs uppercase">
                Daily 09:00 KST Automated CS Deep-Dive
              </p>
              <p className="mt-2 max-w-[700px] text-[15px] leading-relaxed text-body">
                실무 {ROUND_ROBIN_PROJECT_IDS.length}개 프로젝트를 순환하며 중복 없는 5주제 통합 CS 딥다이브 아티클이 매일 자동 발행될 예정입니다. 발행되는 모든 글은{" "}
                <Link href="/blog" className="font-medium text-cat-cs underline underline-offset-4">
                  Writing 아카이브
                </Link>
                와{" "}
                <a href="/feed.xml" className="font-medium text-cat-cs underline underline-offset-4">
                  RSS 피드
                </a>
                에서 바로 열람할 수 있습니다.
              </p>
            </div>
          )}
        </section>

        {/* Operating Principles */}
        <section className="mt-16 border-t border-rule pt-12">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-accent uppercase">
            Engineering Principles
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {CAREER_PROFILE.engineeringPrinciples.map((principle, idx) => (
              <div
                key={idx}
                className="b-card p-5 text-[15px] leading-relaxed text-body"
              >
                <span className="inline-flex rounded-md border border-cat-portfolio-border bg-cat-portfolio-bg px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-cat-portfolio uppercase">
                  0{idx + 1}
                </span>
                <p className="mt-2.5 text-ink">{principle}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
