import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlgorithmDetailClient } from "@/components/public/AlgorithmDetailClient";
import {
  getAlgorithmCategoryById,
  getProblemDetailBySlug,
  getPublishedProblems,
} from "@/content/algorithm";
import { highlightCodeHtml } from "@/lib/markdown";

export const dynamic = "force-static";

interface AlgorithmDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedProblems().map((problem) => ({
    slug: problem.slug,
  }));
}

export async function generateMetadata({
  params,
}: AlgorithmDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const problem = getProblemDetailBySlug(slug);

  if (!problem) {
    return {
      title: "Algorithm Problem Not Found",
    };
  }

  return {
    title: `${problem.title} (#${problem.programmersId}) · Algorithm`,
    description: `${problem.liveCodingContext.complexityEvolution} — ${problem.liveCodingContext.sessionGoal}`,
    openGraph: {
      title: `${problem.title} — 라이브코딩 5단계 훈련`,
      description: `${problem.liveCodingContext.complexityEvolution} · ${problem.liveCodingContext.keyPattern}`,
      type: "article",
    },
  };
}

export default async function AlgorithmDetailPage({
  params,
}: AlgorithmDetailPageProps) {
  const { slug } = await params;
  const problem = getProblemDetailBySlug(slug);

  if (!problem) {
    notFound();
  }

  const category = getAlgorithmCategoryById(problem.categoryId);

  const [approachSnippetEntries, implementationEntries] = await Promise.all([
    Promise.all(
      problem.approaches.map(async (approach) => [
        approach.id,
        await highlightCodeHtml(approach.snippetCode, approach.snippetLang),
      ] as const),
    ),
    Promise.all(
      problem.implementations.map(async (impl) => [
        impl.id,
        await highlightCodeHtml(impl.code, impl.language),
      ] as const),
    ),
  ]);

  const approachSnippetHtml = Object.fromEntries(approachSnippetEntries);
  const implementationHtml = Object.fromEntries(implementationEntries);

  return (
    <article>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="font-mono text-[12px] text-muted">
            <Link href="/algorithm" className="no-underline hover:text-accent">
              Algorithm
            </Link>
            <span className="mx-2 text-rule-strong">/</span>
            <span>{category?.name ?? problem.categoryId}</span>
            <span className="mx-2 text-rule-strong">/</span>
            <span className="font-semibold text-ink">#{problem.programmersId}</span>
          </nav>

          {/* Problem Header */}
          <header className="mt-5 max-w-[820px]">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="cat-badge">
                공개 완료
              </span>
              <span className="rounded-[2px] border border-rule bg-cover px-2 py-0.5 font-semibold text-ink tabular-nums">
                Lv.{problem.level}
              </span>
              <span className="text-muted">
                {category?.name ?? problem.categoryId} ({category?.englishName ?? ""})
              </span>
              <span className="text-rule-strong">·</span>
              <span className="text-muted tabular-nums">
                권장 {problem.estimatedMinutes}분
              </span>
              <span className="text-rule-strong">·</span>
              <span className="text-muted tabular-nums">
                Updated {problem.updatedAt}
              </span>
            </div>

            <h1 className="mt-3 text-[30px] font-bold leading-[1.24] tracking-tight text-ink sm:text-[40px]">
              {problem.title}
            </h1>

            <p className="mt-3 text-[15.5px] leading-relaxed text-body">
              {problem.liveCodingContext.sessionGoal}
            </p>

            <dl className="b-card mt-6 grid gap-3 p-4 text-[13.5px] sm:grid-cols-3 sm:p-5">
              <div>
                <dt className="font-mono text-[11px] text-muted uppercase">
                  Complexity Evolution
                </dt>
                <dd className="mt-0.5 font-mono font-semibold text-ink tabular-nums">
                  {problem.liveCodingContext.complexityEvolution}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted uppercase">
                  Core Pattern
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {problem.liveCodingContext.keyPattern}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted uppercase">
                  Original Problem
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={problem.programmersUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[12.5px] font-semibold text-accent no-underline hover:underline"
                  >
                    <span>Programmers #{problem.programmersId}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>

            {/* Time Allocation Ribbon */}
            <div className="mt-4 flex flex-wrap gap-2">
              {problem.liveCodingContext.timeAllocation.map((slot) => (
                <span
                  key={slot.phase}
                  className="rounded-[2px] border border-rule bg-cover px-2.5 py-1 font-mono text-[11px] text-muted tabular-nums"
                >
                  <span className="font-medium text-ink">{slot.phase}</span> · {slot.minutes}
                </span>
              ))}
            </div>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
        <AlgorithmDetailClient
          problem={problem}
          categoryName={category?.name ?? problem.categoryId}
          approachSnippetHtml={approachSnippetHtml}
          implementationHtml={implementationHtml}
        />
      </div>
    </article>
  );
}
