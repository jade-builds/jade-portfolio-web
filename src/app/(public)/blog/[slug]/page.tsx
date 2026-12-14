import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeCopyEnhancer } from "@/components/public/CodeCopyEnhancer";
import { StickyToc } from "@/components/public/StickyToc";
import { getProjectById } from "@/data/career";
import { renderMarkdown } from "@/lib/markdown";
import { getPublicPostBySlug, getPublicPosts } from "@/lib/posts";
import { formatDateDot, formatTagLabel } from "@/lib/site";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const description =
    post.summary || post.tldr[0] || "임재원 엔지니어링 블로그 기술 노트";

  return {
    title: post.title,
    description,
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: new Date(post.publishedAt).toISOString(),
      modifiedTime: new Date(post.updatedAt).toISOString(),
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublicPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [rendered, allPosts] = await Promise.all([
    renderMarkdown(post.contentMd),
    getPublicPosts(),
  ]);

  const linkedProject = post.projectId ? getProjectById(post.projectId) : undefined;
  const readingMinutes = post.readingMinutes || rendered.readingMinutes;

  const currentIndex = allPosts.findIndex((item) => item.slug === post.slug);
  const prevPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

  return (
    <article className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="font-mono text-[12px] text-muted">
        <Link href="/blog" className="no-underline hover:text-accent">
          Writing
        </Link>
        <span className="mx-2 text-rule">/</span>
        <span className="text-accent uppercase">
          {post.kind === "daily_cs" ? "Daily CS" : "Essay"}
        </span>
      </nav>

      {/* Article Header */}
      <header className="mt-5 max-w-[760px]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] text-muted tabular-nums">
          <time dateTime={new Date(post.publishedAt).toISOString()}>
            {formatDateDot(post.publishedAt)}
          </time>
          <span className="text-rule">·</span>
          <span className="text-accent uppercase">
            {post.kind === "daily_cs" ? "Daily CS Deep-Dive" : "Architecture Essay"}
          </span>
          <span className="text-rule">·</span>
          <span>{readingMinutes} min read</span>
        </div>

        <h1 className="mt-3 text-[27px] font-semibold leading-[1.3] tracking-tight text-ink sm:text-[36px]">
          {post.title}
        </h1>

        {post.summary ? (
          <p className="mt-3 text-[16.5px] leading-relaxed text-muted">{post.summary}</p>
        ) : null}

        {post.tags.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className="rounded-xs border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] text-muted no-underline transition-colors hover:border-accent hover:text-accent"
              >
                #{formatTagLabel(tag)}
              </Link>
            ))}
          </div>
        ) : null}
      </header>

      {/* 3-Line TL;DR Box */}
      {post.tldr.length > 0 ? (
        <section
          aria-label="TL;DR summary"
          className="mt-8 max-w-[700px] rounded-sm border border-rule bg-surface p-5"
        >
          <p className="font-mono text-[11px] tracking-widest text-accent uppercase">
            TL;DR · 핵심 3줄 요약
          </p>
          <ul className="mt-2.5 space-y-1.5 text-[15px] leading-relaxed text-ink">
            {post.tldr.slice(0, 3).map((line, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-[12px] text-accent tabular-nums">
                  0{idx + 1}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Optional Structured 5 Topics Overview */}
      {post.topicsJson.length > 0 ? (
        <section
          aria-label="Covered CS topics"
          className="mt-6 max-w-[700px] rounded-sm border border-rule bg-canvas p-5"
        >
          <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
            Covered Topics ({post.topicsJson.length})
          </p>
          <ol className="mt-3 divide-y divide-rule border-t border-rule text-[14px]">
            {post.topicsJson.map((topic, idx) => (
              <li key={`${topic.title}-${idx}`} className="py-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium text-ink">
                    {idx + 1}. {topic.title}
                  </span>
                  <span className="font-mono text-[11px] text-accent uppercase">
                    {topic.domain}
                  </span>
                </div>
                {topic.summary ? (
                  <p className="mt-0.5 text-[13.5px] text-muted">{topic.summary}</p>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {/* Reading Body + Sticky TOC */}
      <div className="mt-10 flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0 flex-1">
          <StickyToc items={rendered.toc} variant="mobile" />
          <CodeCopyEnhancer>
            <div
              className="editorial-prose"
              dangerouslySetInnerHTML={{ __html: rendered.html }}
            />
          </CodeCopyEnhancer>
        </div>

        <StickyToc items={rendered.toc} variant="desktop" />
      </div>

      {/* Associated Project Minimal Banner Card */}
      {linkedProject ? (
        <section className="mt-14 max-w-[700px] border-t border-rule pt-8">
          <div className="rounded-sm border border-rule bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] tracking-widest text-accent uppercase">
                Applied In Project · {linkedProject.code}
              </p>
              <span className="font-mono text-[11.5px] text-muted tabular-nums">
                {linkedProject.period}
              </span>
            </div>
            <h2 className="mt-2 text-[18px] font-semibold leading-snug text-ink">
              <Link
                href={`/projects/${linkedProject.slug}`}
                className="no-underline hover:text-accent"
              >
                {linkedProject.title}
              </Link>
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">
              {linkedProject.oneLineImpact}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3">
              <span className="font-mono text-[12px] text-muted">
                {linkedProject.company}
              </span>
              <Link
                href={`/projects/${linkedProject.slug}`}
                className="font-mono text-[12px] font-medium text-accent no-underline hover:underline"
              >
                연관 케이스 스터디 보기 →
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* Prev / Next Article Navigation */}
      {(prevPost || nextPost) ? (
        <nav
          aria-label="Article navigation"
          className="mt-12 grid max-w-[700px] gap-4 border-t border-rule pt-8 sm:grid-cols-2"
        >
          <div>
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="block rounded-sm border border-rule bg-surface p-4 no-underline transition-colors hover:border-accent"
              >
                <span className="font-mono text-[11px] text-muted uppercase">
                  ← Older Article
                </span>
                <p className="mt-1 line-clamp-2 text-[14.5px] font-medium text-ink">
                  {prevPost.title}
                </p>
              </Link>
            ) : null}
          </div>
          <div className="sm:text-right">
            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="block rounded-sm border border-rule bg-surface p-4 no-underline transition-colors hover:border-accent"
              >
                <span className="font-mono text-[11px] text-muted uppercase">
                  Newer Article →
                </span>
                <p className="mt-1 line-clamp-2 text-[14.5px] font-medium text-ink">
                  {nextPost.title}
                </p>
              </Link>
            ) : null}
          </div>
        </nav>
      ) : null}
    </article>
  );
}
