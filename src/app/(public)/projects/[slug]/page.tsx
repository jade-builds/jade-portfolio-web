import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_PROJECTS, getProjectBySlug } from "@/data/career";
import { getPostsByProjectId } from "@/lib/posts";
import { formatDateDot, formatTagLabel } from "@/lib/site";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.titleShort} (${project.code})`,
    description: project.oneLineImpact,
    openGraph: {
      title: project.title,
      description: project.oneLineImpact,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedPosts = await getPostsByProjectId(project.id);

  const currentIndex = ALL_PROJECTS.findIndex((item) => item.slug === project.slug);
  const prevProject = currentIndex > 0 ? ALL_PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < ALL_PROJECTS.length - 1
      ? ALL_PROJECTS[currentIndex + 1]
      : null;

  return (
    <article>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="font-mono text-[12px] text-muted">
            <Link href="/projects" className="no-underline hover:text-accent">
              Projects
            </Link>
            <span className="mx-2 text-rule-strong">/</span>
            <span className="font-semibold text-ink">{project.code}</span>
          </nav>

          {/* Case Header */}
          <header className="mt-5 max-w-[780px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="cat-badge">
                Portfolio · {project.code}
              </span>
              <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                {project.kicker}
              </p>
            </div>
            <h1 className="mt-3 text-[27px] font-bold leading-[1.28] tracking-tight text-ink sm:text-[36px]">
              {project.title}
            </h1>
            <p className="mt-3 font-mono text-[13px] text-muted tabular-nums">
              {project.company} · {project.period}
            </p>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-body">
              {project.roleSummary}
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-6 py-10 sm:py-14">
        <div>
          <dl className="b-card grid gap-3 p-4 text-[13.5px] sm:grid-cols-3 sm:p-5">
            <div>
              <dt className="font-mono text-[11px] text-muted uppercase">Organization</dt>
              <dd className="mt-0.5 font-medium text-ink">{project.company}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-muted uppercase">Period</dt>
              <dd className="mt-0.5 font-mono font-medium text-ink tabular-nums">{project.period}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-muted uppercase">Role</dt>
              <dd className="mt-0.5 font-medium text-ink">{project.roleSummary}</dd>
            </div>
          </dl>

          <div className="callout-b callout-portfolio mt-5 p-5">
            <p className="font-mono text-[11px] font-semibold tracking-widest text-muted uppercase">
              Key Impact Summary
            </p>
            <p className="mt-1.5 text-[16px] font-medium leading-relaxed text-ink">
              {project.oneLineImpact}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[2px] border border-rule bg-cover px-2.5 py-0.5 font-mono text-[11px] text-muted"
              >
                {formatTagLabel(tag)}
              </span>
            ))}
          </div>
        </div>

        {/* 01. Context & Problem */}
        <section className="max-w-[760px] border-t border-rule pt-8">
        <p className="font-mono text-[11px] tracking-widest text-accent uppercase">01</p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          Context &amp; Problem
        </h2>
        <div className="mt-4 space-y-3 text-[16px] leading-[1.7] text-ink">
          {project.contextAndScale.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 02. Architecture & Trade-off */}
      <section className="border-t border-rule pt-8">
        <p className="font-mono text-[11px] tracking-widest text-accent uppercase">02</p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          Architecture &amp; Trade-off
        </h2>

        <div className="b-card mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[14.5px]">
            <thead>
              <tr className="border-b border-rule bg-cover font-mono text-[11.5px] tracking-wider text-muted uppercase">
                <th className="w-1/4 px-4 py-3 font-semibold">Decision Point</th>
                <th className="w-1/3 px-4 py-3 font-semibold">Alternatives vs Choice</th>
                <th className="px-4 py-3 font-semibold">Trade-off &amp; Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule bg-surface">
              {project.tradeoffs.map((item) => (
                <tr key={item.issue} className="align-top">
                  <td className="px-4 py-4 font-semibold text-ink">{item.issue}</td>
                  <td className="px-4 py-4 font-mono text-[13px] leading-relaxed text-accent">
                    {item.choice}
                  </td>
                  <td className="px-4 py-4 leading-relaxed text-body">{item.tradeoff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 03. Verified Impact */}
      <section className="border-t border-rule pt-8">
        <p className="font-mono text-[11px] tracking-widest text-accent uppercase">03</p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          Verified Impact
        </h2>

        <div className="mt-5 divide-y divide-rule border-y border-rule">
          {project.verifiedMetrics.map((metric) => (
            <div
              key={metric.label}
              className="grid gap-3 py-5 md:grid-cols-[240px_1fr] md:items-baseline md:gap-8"
            >
              <div>
                <h3 className="text-[15.5px] font-semibold text-ink">{metric.label}</h3>
              </div>

              <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[14px] tabular-nums">
                    {metric.before ? (
                      <>
                        <span className="text-muted">{metric.before}</span>
                        <span className="text-muted">→</span>
                      </>
                    ) : null}
                    <span className="font-semibold text-ink">{metric.after}</span>
                    {metric.delta ? (
                      <span className="rounded-[2px] border border-rule bg-cover px-2 py-0.5 text-[11.5px] font-semibold text-accent">
                        {metric.delta}
                      </span>
                    ) : null}
                  </div>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{metric.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04. Limitation & Boundary */}
      <section className="max-w-[780px] border-t border-rule pt-8">
        <p className="font-mono text-[11px] tracking-widest text-warn uppercase">04</p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          Limitation &amp; Boundary
        </h2>

        <div className="callout-b callout-warn mt-4 space-y-2.5 p-5">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-warn uppercase">
            Boundaries &amp; Known Caveats
          </p>
          {project.boundaries.map((boundary, idx) => (
            <p key={idx} className="text-[14.5px] leading-relaxed text-body">
              {boundary}
            </p>
          ))}
        </div>

        <div className="b-card mt-6 p-5">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-muted uppercase">
            Next Step &amp; Architectural Extension
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-body">{project.nextStep}</p>
        </div>

        {project.links && project.links.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="b-card b-card-interactive inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : null}
      </section>

      {/* Related Daily CS & Engineering Writing */}
      <section className="border-t border-rule pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
              Related Writing
            </p>
            <h2 className="mt-1 text-[20px] font-semibold tracking-tight text-ink">
              이 프로젝트와 연결된 Daily CS &amp; 기술 노트
            </h2>
          </div>
          <Link
            href="/blog"
            className="font-mono text-[12px] text-accent no-underline hover:underline"
          >
            전체 글 보기 →
          </Link>
        </div>

        {relatedPosts.length > 0 ? (
          <ul className="mt-5 divide-y divide-rule border-y border-rule">
            {relatedPosts.map((post) => {
              const summaryText = post.summary || post.tldr[0] || "";
              return (
                <li key={post.id} className="py-4">
                  <article className="flex flex-col gap-1.5 sm:grid sm:grid-cols-[150px_1fr_auto] sm:items-baseline sm:gap-6">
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
                      <h3 className="text-[16.5px] font-medium text-ink">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="no-underline hover:text-accent"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      {summaryText ? (
                        <p className="mt-1 line-clamp-1 text-[14px] text-muted">
                          {summaryText}
                        </p>
                      ) : null}
                    </div>

                    <span className="font-mono text-[12px] text-muted tabular-nums">
                      {post.readingMinutes} min
                    </span>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-4 rounded-[2px] border border-rule bg-surface p-4 text-[14.5px] text-muted">
            아직 이 프로젝트에 연결된 공개 Daily CS 글이 발행되지 않았습니다.{" "}
            <Link href="/blog" className="text-accent underline underline-offset-4">
              Writing 아카이브
            </Link>
            에서 다른 주제의 기술 노트를 확인하실 수 있습니다.
          </p>
        )}
      </section>

      {/* Previous / Next Case Navigation */}
      <nav
        aria-label="Project case navigation"
        className="grid gap-4 border-t border-rule pt-8 sm:grid-cols-2"
      >
        <div>
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="b-card b-card-interactive block p-4 no-underline"
            >
              <span className="font-mono text-[11px] text-muted uppercase">
                ← Previous Case ({prevProject.code})
              </span>
              <p className="mt-1 text-[15px] font-semibold text-ink">{prevProject.titleShort}</p>
            </Link>
          ) : null}
        </div>
        <div className="sm:text-right">
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="b-card b-card-interactive block p-4 no-underline"
            >
              <span className="font-mono text-[11px] text-muted uppercase">
                Next Case ({nextProject.code}) →
              </span>
              <p className="mt-1 text-[15px] font-semibold text-ink">{nextProject.titleShort}</p>
            </Link>
          ) : null}
        </div>
      </nav>
      </div>
    </article>
  );
}
