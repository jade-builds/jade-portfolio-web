"use client";

import { ArrowLeft, ArrowRight, Cpu, ExternalLink, Layers, Terminal } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { CodeCopyEnhancer } from "@/components/public/CodeCopyEnhancer";
import { SlideFigure } from "@/components/public/cs-study/SlideFigure";
import { ProcessVsThreadLab } from "@/components/public/cs-study/StageInteractiveLabs";
import { ThinkFirstCard } from "@/components/public/cs-study/ThinkFirstCard";
import type { CsSlideDeepDive } from "@/content/cs-study/types";

interface SlideDeepDiveClientProps {
  dive: CsSlideDeepDive;
  highlightedCodeHtml?: string;
  prevSlide?: CsSlideDeepDive | null;
  nextSlide?: CsSlideDeepDive | null;
  basePath?: string;
  hubLabel?: string;
  stageHref?: string;
  slideHrefBase?: string;
}

export function SlideDeepDiveClient({
  dive,
  highlightedCodeHtml,
  prevSlide,
  nextSlide,
  basePath = "/cs-architecture",
  hubLabel = "CS & Architecture",
  stageHref,
  slideHrefBase,
}: SlideDeepDiveClientProps) {
  const slideLabel = `SLIDE ${String(dive.slideNumber).padStart(2, "0")}`;
  const resolvedStageHref = stageHref ?? `/cs-architecture/${dive.stageSlug}`;
  const resolvedSlideBase =
    slideHrefBase ?? `/cs-architecture/${dive.stageSlug}`;

  return (
    <CodeCopyEnhancer>
      <div>
        <section className="theme-hero-backdrop border-b border-rule">
          <div className="mx-auto max-w-4xl px-6 py-10 sm:py-12">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-muted"
            >
              <Link href={basePath} className="no-underline hover:text-ink">
                {hubLabel}
              </Link>
              <span>/</span>
              <Link
                href={resolvedStageHref}
                className="no-underline hover:text-ink"
              >
                {dive.stageTitle}
              </Link>
              <span>/</span>
              <span className="font-semibold text-accent">{slideLabel}</span>
            </nav>

            <div className="mt-5">
              <span className="rounded-[2px] border border-accent/40 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                SLIDE DEEP-DIVE · 약 {dive.readingMinutes}분 소요
              </span>
              <h1 className="mt-3 text-[28px] font-bold leading-[1.25] tracking-tight text-ink sm:text-[36px]">
                {dive.title}
              </h1>
              <p className="mt-3 text-[16px] leading-relaxed text-body">
                {dive.subtitle}
              </p>
            </div>
          </div>
        </section>

        <main className="mx-auto max-w-4xl space-y-12 px-6 py-10 sm:py-12">
          {/* Core Question */}
          <section className="rounded-[4px] border border-accent/35 bg-accent-soft/35 p-5">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
              Core Engineering Question
            </p>
            <p className="mt-2 text-[16px] font-semibold leading-relaxed text-ink">
              {dive.coreQuestion}
            </p>
          </section>

          {/* Reference Slide or Flow Blueprint */}
          {dive.imagePath ? (
            <div className="space-y-3">
              <SlideFigure
                slide={{
                  type: "slide",
                  slideNumber: dive.slideNumber,
                  imagePath: dive.imagePath,
                  title: dive.title,
                  caption: dive.subtitle,
                  keyInsight:
                    "클릭해 전체 화면으로 확대하면 아키텍처 세부 흐름과 상태 전이를 선명하게 볼 수 있습니다.",
                }}
              />
              {dive.sourceUrl || dive.instructorName ? (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-rule bg-cover/50 px-4 py-2.5 font-mono text-[11.5px] text-muted">
                  <span>
                    {dive.instructorName
                      ? `강의 출처: 인프런 · ${dive.instructorName}`
                      : "강의 출처: 인프런"}
                  </span>
                  {dive.sourceUrl ? (
                    <a
                      href={dive.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-accent no-underline hover:underline"
                    >
                      <span>인프런 강의 원문 보기</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : dive.flowSteps ? (
            <section className="space-y-3 rounded-[4px] border border-rule bg-[#0a1320] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  Architecture Flow Blueprint · {slideLabel}
                </span>
                <div className="flex items-center gap-3">
                  {dive.instructorName ? (
                    <span className="font-mono text-[11px] text-white/70">
                      강사: {dive.instructorName}
                    </span>
                  ) : null}
                  {dive.sourceUrl ? (
                    <a
                      href={dive.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-[2px] border border-white/20 px-2.5 py-1 font-mono text-[11px] text-white/85 no-underline hover:bg-white/10"
                    >
                      <span>인프런 강의 원문</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {dive.flowSteps.map((step, sIdx) => (
                  <Fragment key={`${step}-${sIdx}`}>
                    <span className="rounded-[2px] border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[12px] font-medium text-[#e6edf6]">
                      {step}
                    </span>
                    {sIdx < dive.flowSteps!.length - 1 ? (
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Fragment>
                ))}
              </div>
            </section>
          ) : null}

          {/* Memory Segments & Kernel Struct Anatomy */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-accent" aria-hidden="true" />
              <h2 className="text-[22px] font-bold text-ink">
                메모리 영역 &amp; 커널 구조 해부
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {dive.conceptCards.map((card) => (
                <article
                  key={card.label}
                  className="rounded-[4px] border border-rule bg-paper p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-accent">
                      {card.label}
                    </span>
                    <span className="rounded-[2px] border border-rule bg-cover px-2 py-0.5 font-mono text-[10.5px] text-muted">
                      {card.sharedOrIsolated}
                    </span>
                  </div>
                  <h3 className="mt-2 text-[16px] font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-body">
                    {card.summary}
                  </p>
                  <p className="mt-2.5 border-t border-rule pt-2.5 text-[13px] leading-relaxed text-ink">
                    <strong className="font-semibold text-accent">실무 영향:</strong>{" "}
                    {card.backendImpact}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Interactive Lab */}
          {dive.interactiveLabKind === "process-vs-thread" ? (
            <ProcessVsThreadLab />
          ) : null}

          {/* Comparison Table */}
          <section className="overflow-hidden rounded-[4px] border border-rule">
            <div className="border-b border-rule bg-cover/70 px-4 py-2.5 text-[14px] font-bold text-ink">
              {dive.comparisonTable.title}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-rule bg-cover/45">
                    {dive.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-4 py-2.5 font-semibold text-ink">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule bg-paper">
                  {dive.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-2.5 align-top leading-relaxed ${
                            cIdx === 0 ? "font-semibold text-ink" : "text-body"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Kernel Deep Dive */}
          <section className="space-y-4 rounded-[4px] border border-rule bg-cover/50 p-6">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-accent" aria-hidden="true" />
              <h2 className="text-[20px] font-bold text-ink">
                {dive.kernelDeepDive.title}
              </h2>
            </div>
            <p className="text-[14.5px] leading-relaxed text-body">
              {dive.kernelDeepDive.lead}
            </p>
            <div className="space-y-3">
              {dive.kernelDeepDive.points.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-[2px] border border-rule bg-paper p-4"
                >
                  <h3 className="text-[14.5px] font-bold text-ink">{pt.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-body">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Code Example */}
          <section className="overflow-hidden rounded-[4px] border border-rule bg-paper">
            <div className="flex items-center justify-between border-b border-rule bg-cover/70 px-4 py-2">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="text-[13px] font-semibold text-ink">
                  {dive.codeExample.title}
                </span>
              </div>
              <span className="font-mono text-[11px] uppercase text-muted">
                {dive.codeExample.language}
              </span>
            </div>
            {highlightedCodeHtml ? (
              <div
                className="[&_.code-block]:my-0 [&_.code-block]:rounded-none [&_.code-block]:border-0"
                dangerouslySetInnerHTML={{ __html: highlightedCodeHtml }}
              />
            ) : (
              <pre className="overflow-x-auto bg-[#0d1420] p-4 font-mono text-[13px] leading-relaxed text-[#e6edf6]">
                <code>{dive.codeExample.code}</code>
              </pre>
            )}
            <p className="border-t border-rule bg-cover/40 px-4 py-3 text-[13.5px] leading-relaxed text-body">
              {dive.codeExample.explanation}
            </p>
          </section>

          {/* Real World Matrix */}
          <section className="overflow-hidden rounded-[4px] border border-rule">
            <div className="border-b border-rule bg-cover/70 px-4 py-2.5 text-[14px] font-bold text-ink">
              {dive.realWorldSystems.title}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-rule bg-cover/45">
                    {dive.realWorldSystems.headers.map((h) => (
                      <th key={h} className="px-4 py-2.5 font-semibold text-ink">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule bg-paper">
                  {dive.realWorldSystems.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-2.5 align-top leading-relaxed ${
                            cIdx === 0 ? "font-semibold text-ink" : "text-body"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Deep Active Recalls */}
          <section className="space-y-4">
            <h2 className="text-[20px] font-bold text-ink">
              심화 Active Recall (3문항)
            </h2>
            <div className="space-y-4">
              {dive.deepRecalls.map((recall, idx) => (
                <ThinkFirstCard
                  key={idx}
                  chapterNumber={`05-${idx + 1}`}
                  prompt={recall}
                />
              ))}
            </div>
          </section>

          {/* Prev / Next Slide & Back to Stage */}
          <div className="space-y-4 border-t border-rule pt-6">
            {prevSlide || nextSlide ? (
              <nav
                aria-label="슬라이드 이동"
                className="grid gap-4 sm:grid-cols-2"
              >
                {prevSlide ? (
                  <Link
                    href={`${resolvedSlideBase}/${prevSlide.slug}`}
                    className="rounded-[4px] border border-rule bg-cover/50 p-4 no-underline transition-colors hover:border-accent"
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        이전 SLIDE {String(prevSlide.slideNumber).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14px] font-bold text-ink">
                      {prevSlide.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}
                {nextSlide ? (
                  <Link
                    href={`${resolvedSlideBase}/${nextSlide.slug}`}
                    className="rounded-[4px] border border-rule bg-cover/50 p-4 text-right no-underline transition-colors hover:border-accent"
                  >
                    <div className="flex items-center justify-end gap-1.5 font-mono text-[11px] text-accent">
                      <span>
                        다음 SLIDE {String(nextSlide.slideNumber).padStart(2, "0")}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="mt-1.5 text-[14px] font-bold text-ink">
                      {nextSlide.title}
                    </p>
                  </Link>
                ) : null}
              </nav>
            ) : null}

            <div>
              <Link
                href={`${resolvedStageHref}#${dive.backToChapterId}`}
                className="inline-flex items-center gap-2 rounded-[2px] border border-accent/40 bg-accent-soft px-4 py-2 font-mono text-[12px] font-semibold text-accent no-underline transition-colors hover:bg-accent hover:text-paper"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{dive.stageTitle} 본문으로 돌아가기</span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </CodeCopyEnhancer>
  );
}
