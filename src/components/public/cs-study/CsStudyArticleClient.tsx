"use client";

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Flame,
  Lightbulb,
  Sparkles,
  Target,
} from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode, useMemo, useState } from "react";
import { CodeCopyEnhancer } from "@/components/public/CodeCopyEnhancer";
import { StickyToc } from "@/components/public/StickyToc";
import { SlideFigure } from "@/components/public/cs-study/SlideFigure";
import {
  ArchitectureScaleLab,
  CacheLatencyLab,
  ConcurrencyDeadlockLab,
  DbInternalsLab,
  IoModelLab,
  K8sPodTroubleshootLab,
  KafkaInternalsLab,
  RedisInternalsLab,
  ResilienceCircuitLab,
  SystemDesignTradeoffLab,
} from "@/components/public/cs-study/StageInteractiveLabs";
import { ThinkFirstCard } from "@/components/public/cs-study/ThinkFirstCard";
import type {
  CsStudyArticle,
  CsStudyBlock,
  CsStudyLabKind,
} from "@/content/cs-study/types";
import type { TocItem } from "@/lib/markdown";

interface CsStudyArticleClientProps {
  article: CsStudyArticle;
  prevArticle?: CsStudyArticle | null;
  nextArticle?: CsStudyArticle | null;
  highlightedCodeMap?: Record<string, string>;
  basePath?: string;
  hubLabel?: string;
  detailHrefBase?: string;
  hideBackToHub?: boolean;
}

function renderInline(text: string): ReactNode {
  const nodes: ReactNode[] = [];
  const pattern = /(`[^`\n]+`|\*\*(?:(?!\*\*).)+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={`t-${key++}`}>
          {text.slice(lastIndex, match.index)}
        </Fragment>,
      );
    }
    const token = match[0];
    if (token.startsWith("`")) {
      nodes.push(
        <code
          key={`c-${key++}`}
          className="rounded-[2px] border border-rule bg-cover/75 px-1 py-0.5 font-mono text-[0.86em] text-ink"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else {
      nodes.push(
        <strong key={`b-${key++}`} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>,
      );
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) {
    nodes.push(<Fragment key={`t-${key++}`}>{text.slice(lastIndex)}</Fragment>);
  }
  return nodes;
}

function renderLab(kind: CsStudyLabKind, key: string) {
  switch (kind) {
    case "architecture-scale":
      return <ArchitectureScaleLab key={key} />;
    case "cache-latency":
      return <CacheLatencyLab key={key} />;
    case "concurrency-deadlock":
      return <ConcurrencyDeadlockLab key={key} />;
    case "io-model":
      return <IoModelLab key={key} />;
    case "db-internals":
      return <DbInternalsLab key={key} />;
    case "resilience-circuit":
      return <ResilienceCircuitLab key={key} />;
    case "system-design-tradeoff":
      return <SystemDesignTradeoffLab key={key} />;
    case "k8s-pod-troubleshoot":
      return <K8sPodTroubleshootLab key={key} />;
    case "redis-internals":
      return <RedisInternalsLab key={key} />;
    case "kafka-internals":
      return <KafkaInternalsLab key={key} />;
  }
}

function renderBlock(
  block: CsStudyBlock,
  index: number,
  stageSlug: string,
  chapterId: string,
  highlightedCodeMap?: Record<string, string>,
  detailHrefBase?: string,
) {
  switch (block.type) {
    case "slide":
      return (
        <SlideFigure
          key={`slide-${block.slideNumber}-${index}`}
          slide={block}
          stageSlug={stageSlug}
          detailHrefBase={detailHrefBase}
        />
      );

    case "case-blueprint": {
      const resolvedBase = detailHrefBase ?? `/cs-architecture/${stageSlug}`;
      const detailHref = `${resolvedBase}/${block.detailSlug}`;
      const lectureLabel = `LECTURE ${String(block.lectureNumber).padStart(2, "0")}`;
      return (
        <article
          key={`case-${block.lectureNumber}-${index}`}
          className="overflow-hidden rounded-[4px] border border-rule bg-cover/60 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-paper/80 px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-[2px] border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-accent">
                {lectureLabel} · {block.badge}
              </span>
              <h3 className="text-[14px] font-bold text-ink">{block.title}</h3>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={block.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-[2px] border border-rule bg-paper px-2.5 py-1 font-mono text-[11px] text-muted no-underline transition-colors hover:border-accent hover:text-ink"
              >
                <span>인프런 원문</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <Link
                href={detailHref}
                className="inline-flex items-center gap-1 rounded-[2px] border border-accent/50 bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-accent no-underline transition-colors hover:bg-accent hover:text-paper"
              >
                <span>세부 케이스 깊게 보기</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-4 p-4">
            <p className="text-[14px] leading-relaxed text-body">
              {block.summary}
            </p>

            {block.imagePath ? (
              <Link
                href={detailHref}
                className="group block overflow-hidden rounded-[4px] border border-rule bg-[#0a1320]"
                aria-label={`${block.title} 다이어그램 및 세부 해설 보기`}
              >
                <img
                  src={block.imagePath}
                  alt={block.title}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </Link>
            ) : null}

            <div className="flex flex-wrap items-center gap-1.5 rounded-[2px] border border-rule bg-[#0a1320] p-3">
              {block.flowSteps.map((step, sIdx) => (
                <Fragment key={`${step}-${sIdx}`}>
                  <span className="rounded-[2px] border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11.5px] font-medium text-[#e6edf6]">
                    {step}
                  </span>
                  {sIdx < block.flowSteps.length - 1 ? (
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                </Fragment>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[2px] border border-accent/25 bg-accent-soft/45 px-3 py-2">
              <div className="flex items-start gap-2">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <p className="text-[13px] font-medium leading-snug text-ink">
                  {block.keyInsight}
                </p>
              </div>
              <span className="font-mono text-[11px] text-muted">
                강의: {block.instructorName}
              </span>
            </div>
          </div>
        </article>
      );
    }

    case "prose":
      return (
        <div key={`prose-${index}`} className="space-y-4">
          {block.paragraphs.map((paragraph, pIdx) => (
            <p
              key={`p-${pIdx}`}
              className="text-[15.5px] leading-[1.82] text-body"
            >
              {renderInline(paragraph)}
            </p>
          ))}
        </div>
      );

    case "callout": {
      const Icon =
        block.variant === "friction"
          ? Flame
          : block.variant === "backend-tip"
            ? Lightbulb
            : AlertCircle;
      const borderClass =
        block.variant === "friction"
          ? "border-amber-500/40 bg-amber-500/5"
          : "border-rule bg-cover/60";
      return (
        <div
          key={`callout-${index}`}
          className={`rounded-[4px] border p-4 ${borderClass}`}
        >
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <h4 className="text-[14px] font-bold text-ink">{block.title}</h4>
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-body">
            {renderInline(block.body)}
          </p>
        </div>
      );
    }

    case "code": {
      const highlightedHtml = highlightedCodeMap?.[`${chapterId}:${index}`];
      return (
        <div
          key={`code-${index}`}
          className="overflow-hidden rounded-[4px] border border-rule bg-paper"
        >
          <div className="flex items-center justify-between border-b border-rule bg-cover/70 px-4 py-2">
            <span className="text-[12.5px] font-semibold text-ink">
              {block.title}
            </span>
            <span className="font-mono text-[11px] uppercase text-muted">
              {block.language}
            </span>
          </div>
          {highlightedHtml ? (
            <div
              className="[&_.code-block]:my-0 [&_.code-block]:rounded-none [&_.code-block]:border-0"
              dangerouslySetInnerHTML={{ __html: highlightedHtml }}
            />
          ) : (
            <pre className="overflow-x-auto bg-[#0d1420] p-4 font-mono text-[13px] leading-relaxed text-[#e6edf6]">
              <code>{block.code}</code>
            </pre>
          )}
          {block.explanation ? (
            <p className="border-t border-rule bg-cover/40 px-4 py-3 text-[13.5px] leading-relaxed text-body">
              {renderInline(block.explanation)}
            </p>
          ) : null}
        </div>
      );
    }

    case "table":
      return (
        <div
          key={`table-${index}`}
          className="overflow-hidden rounded-[4px] border border-rule"
        >
          {block.title ? (
            <div className="border-b border-rule bg-cover/70 px-4 py-2.5 text-[13px] font-bold text-ink">
              {block.title}
            </div>
          ) : null}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-rule bg-cover/45">
                  {block.headers.map((header) => (
                    <th
                      key={header}
                      className="px-4 py-2.5 font-semibold text-ink"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-rule bg-paper">
                {block.rows.map((row, rIdx) => (
                  <tr key={`row-${rIdx}`}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={`cell-${cIdx}`}
                        className={`px-4 py-2.5 align-top leading-relaxed ${
                          cIdx === 0
                            ? "font-semibold text-ink"
                            : "text-body"
                        }`}
                      >
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "lab":
      return renderLab(block.kind, `lab-${index}`);
  }
}

export function CsStudyArticleClient({
  article,
  prevArticle,
  nextArticle,
  highlightedCodeMap,
  basePath = "/cs-architecture",
  hubLabel = "CS & Architecture",
  detailHrefBase,
  hideBackToHub = false,
}: CsStudyArticleClientProps) {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});

  const tocItems: TocItem[] = useMemo(
    () => [
      { id: "overview", text: "학습 목표 & 전체 지도", level: 2 },
      ...article.chapters.map((ch) => ({
        id: ch.id,
        text: `${ch.number}. ${ch.title}`,
        level: 2 as const,
      })),
      { id: "self-audit", text: "백지 복습 셀프 체크", level: 2 },
    ],
    [article.chapters],
  );

  const completedCount = article.selfAudit.filter(
    (item) => checkedIds[item.id],
  ).length;

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleHint = (id: string) => {
    setShowHints((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <CodeCopyEnhancer>
      <div>
        <section className="theme-hero-backdrop border-b border-rule">
          <div className="mx-auto max-w-5xl px-6 py-10 sm:py-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {hideBackToHub ? (
                <span className="font-mono text-[12px] font-semibold text-muted">
                  {hubLabel} · Visual-First Master Guide
                </span>
              ) : (
                <Link
                  href={basePath}
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted transition-colors hover:text-ink"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{hubLabel} 허브로 돌아가기</span>
                </Link>
              )}
              <span className="rounded-[2px] border border-accent/40 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                VISUAL-FIRST STUDY · {article.episodeNumber}
              </span>
            </div>

            <div className="mt-5 max-w-3xl">
              <p className="font-mono text-[12px] font-semibold tracking-wider text-accent uppercase">
                {article.stageLabel} · 약 {article.readingMinutes}분 소요
              </p>
              <h1 className="mt-2 text-[28px] font-bold leading-[1.25] tracking-tight text-ink sm:text-[38px]">
                {article.title}
              </h1>
              <p className="mt-3 text-[16px] leading-relaxed text-body">
                {article.subtitle}
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-12">
          <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_230px] xl:gap-10">
            <main className="min-w-0 space-y-12">
              <StickyToc items={tocItems} variant="mobile" />

              <section id="overview" className="scroll-mt-24 space-y-6">
                <div className="rounded-[4px] border border-rule bg-cover/60 p-5">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    Why This Matters
                  </p>
                  <p className="mt-2 text-[15.5px] leading-[1.8] text-ink">
                    {article.hook}
                  </p>
                </div>

                {article.heroSlide ? (
                  <figure className="overflow-hidden rounded-[4px] border border-rule bg-[#0a1320]">
                    <img
                      src={article.heroSlide.imagePath}
                      alt={article.heroSlide.alt}
                      className="aspect-[16/9] w-full object-contain"
                    />
                    <figcaption className="border-t border-rule bg-cover/75 px-4 py-2.5 font-mono text-[11.5px] text-muted">
                      {article.heroSlide.caption}
                    </figcaption>
                  </figure>
                ) : article.heroDiagramSteps ? (
                  <div className="space-y-3 rounded-[4px] border border-rule bg-[#0a1320] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                        Architecture Case Blueprint Flow
                      </span>
                      {article.sourceAttribution ? (
                        <a
                          href={article.sourceAttribution.courseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-white/75 no-underline hover:text-white"
                        >
                          <span>
                            {article.sourceAttribution.courseTitle} (
                            {article.sourceAttribution.instructorName})
                          </span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {article.heroDiagramSteps.map((step, idx) => (
                        <Fragment key={`${step}-${idx}`}>
                          <span className="rounded-[2px] border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[12px] font-medium text-[#e6edf6]">
                            {step}
                          </span>
                          {idx < article.heroDiagramSteps!.length - 1 ? (
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                          ) : null}
                        </Fragment>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="rounded-[4px] border border-rule bg-paper p-5">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-accent" aria-hidden="true" />
                    <h2 className="text-[15px] font-bold text-ink">
                      이 글을 읽고 나면 설명할 수 있는 것
                    </h2>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {article.learningGoals.map((goal, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[14px] leading-relaxed text-body"
                      >
                        <span className="mt-0.5 font-mono text-[11px] font-bold text-accent">
                          0{idx + 1}
                        </span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {article.chapters.map((chapter) => (
                <section
                  key={chapter.id}
                  id={chapter.id}
                  className="scroll-mt-24 space-y-6 border-t border-rule pt-10"
                >
                  <header className="space-y-2">
                    <span className="font-mono text-[12px] font-semibold tracking-wider text-accent uppercase">
                      Chapter {chapter.number}
                    </span>
                    <h2 className="text-[22px] font-bold leading-snug tracking-tight text-ink sm:text-[26px]">
                      {chapter.title}
                    </h2>
                    <p className="text-[15px] leading-relaxed text-muted">
                      {chapter.lead}
                    </p>
                  </header>

                  <div className="space-y-6">
                    {chapter.blocks.map((block, idx) =>
                      renderBlock(
                        block,
                        idx,
                        article.slug,
                        chapter.id,
                        highlightedCodeMap,
                        detailHrefBase,
                      ),
                    )}
                  </div>

                  <ThinkFirstCard
                    chapterNumber={chapter.number}
                    prompt={chapter.thinkFirst}
                  />
                </section>
              ))}

              <section
                id="self-audit"
                className="scroll-mt-24 space-y-4 border-t border-rule pt-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck
                      className="h-5 w-5 text-accent"
                      aria-hidden="true"
                    />
                    <h2 className="text-[20px] font-bold text-ink">
                      백지 복습 셀프 체크
                    </h2>
                  </div>
                  <span className="font-mono text-[12px] font-semibold text-accent tabular-nums">
                    {completedCount} / {article.selfAudit.length} 완료
                  </span>
                </div>
                <p className="text-[14px] text-body">
                  글을 다 읽은 뒤 화면을 보지 않고 아래 질문에 입으로 답해
                  보세요. 막히는 항목이 있다면 해당 챕터 슬라이드를 다시
                  확인하면 됩니다.
                </p>

                <div className="divide-y divide-rule rounded-[4px] border border-rule bg-paper">
                  {article.selfAudit.map((item) => {
                    const checked = Boolean(checkedIds[item.id]);
                    const hintOpen = Boolean(showHints[item.id]);
                    return (
                      <div key={item.id} className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => toggleCheck(item.id)}
                            className="flex items-start gap-3 text-left"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-5 w-5 shrink-0 transition-colors ${
                                checked
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : "text-muted/50"
                              }`}
                              aria-hidden="true"
                            />
                            <span
                              className={`text-[14.5px] leading-relaxed ${
                                checked
                                  ? "text-muted line-through"
                                  : "font-medium text-ink"
                              }`}
                            >
                              {item.prompt}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleHint(item.id)}
                            className="shrink-0 rounded-[2px] border border-rule px-2 py-0.5 font-mono text-[11px] text-muted hover:text-ink"
                          >
                            {hintOpen ? "핵심 숨기기" : "핵심 키워드"}
                          </button>
                        </div>
                        {hintOpen ? (
                          <p className="mt-2 pl-8 font-mono text-[12px] text-accent">
                            → {item.checkHint}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </section>

              {prevArticle || nextArticle ? (
                <nav
                  aria-label="스테이지 이동"
                  className="grid gap-4 border-t border-rule pt-8 sm:grid-cols-2"
                >
                  {prevArticle ? (
                    <Link
                      href={`${basePath}/${prevArticle.slug}`}
                      className="rounded-[4px] border border-rule bg-cover/50 p-4 no-underline transition-colors hover:border-accent"
                    >
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>이전 스테이지 · {prevArticle.episodeNumber}</span>
                      </div>
                      <p className="mt-1.5 text-[14.5px] font-bold text-ink">
                        {prevArticle.title}
                      </p>
                    </Link>
                  ) : (
                    <div />
                  )}
                  {nextArticle ? (
                    <Link
                      href={`${basePath}/${nextArticle.slug}`}
                      className="rounded-[4px] border border-rule bg-cover/50 p-4 text-right no-underline transition-colors hover:border-accent"
                    >
                      <div className="flex items-center justify-end gap-1.5 font-mono text-[11px] text-accent">
                        <span>다음 스테이지 · {nextArticle.episodeNumber}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <p className="mt-1.5 text-[14.5px] font-bold text-ink">
                        {nextArticle.title}
                      </p>
                    </Link>
                  ) : null}
                </nav>
              ) : null}
            </main>

            <aside className="hidden xl:block">
              <div className="sticky top-24">
                <StickyToc items={tocItems} variant="desktop" />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </CodeCopyEnhancer>
  );
}
