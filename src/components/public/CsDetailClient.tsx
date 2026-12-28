"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  GitCommitHorizontal,
  Lightbulb,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode, useMemo, useState } from "react";
import { CodeCopyEnhancer } from "@/components/public/CodeCopyEnhancer";
import { StickyToc } from "@/components/public/StickyToc";
import { StudyProgressToggle } from "@/components/public/StudyProgressToggle";
import { StudyHubAnimatedDiagram } from "@/components/public/diagrams/StudyHubAnimatedDiagram";
import type {
  CsStageMeta,
  CsTopicCatalogItem,
  CsTopicDetail,
} from "@/content/cs-architecture/types";
import type { TocItem } from "@/lib/markdown";

interface CsDetailClientProps {
  topic: CsTopicDetail;
  stage: CsStageMeta | undefined;
  prevTopic: CsTopicCatalogItem | null;
  nextTopic: CsTopicCatalogItem | null;
  totalCount: number;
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

export function CsDetailClient({
  topic,
  stage,
  prevTopic,
  nextTopic,
  totalCount,
}: CsDetailClientProps) {
  const [revealedQaIds, setRevealedQaIds] = useState<Record<string, boolean>>({});

  const tocItems: TocItem[] = useMemo(
    () => [
      { id: "key-terms", text: "1. 5초 핵심 용어 지도", level: 2 },
      { id: "blueprint", text: "2. 아키텍처 블루프린트", level: 2 },
      { id: "narrative", text: "3. 핵심 원리 & 실무 대비", level: 2 },
      ...topic.sections.map((sec) => ({
        id: `sec-${sec.id}`,
        text: sec.title,
        level: 3 as const,
      })),
      { id: "tradeoffs", text: "4. 실무 선택 기준 & 함정", level: 2 },
      { id: "interview", text: "5. 면접 꼬리질문 & 다음 편", level: 2 },
    ],
    [topic.sections],
  );

  const allRevealed =
    topic.interviewQAs.length > 0 &&
    topic.interviewQAs.every((qa) => Boolean(revealedQaIds[qa.id]));

  const toggleAllQAs = () => {
    const next = !allRevealed;
    const map: Record<string, boolean> = {};
    for (const qa of topic.interviewQAs) map[qa.id] = next;
    setRevealedQaIds(map);
  };

  return (
    <CodeCopyEnhancer>
      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-12">
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-10">
          <div className="min-w-0 space-y-10">
            <StickyToc items={tocItems} variant="mobile" />

            {/* Story Bridge (Top): Connection from Previous Episode */}
            <div className="flex flex-wrap items-start justify-between gap-3 rounded-[2px] border border-accent/35 bg-accent-soft/50 px-4 py-3.5">
              <div className="min-w-0 flex-1 space-y-1">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>이전 편에서 이어지는 문제</span>
                </p>
                <p className="text-[14px] leading-relaxed text-ink">
                  {renderInline(topic.storyBridge.fromPrev)}
                </p>
              </div>
              <StudyProgressToggle domain="cs-architecture" slug={topic.slug} />
            </div>

            {/* 1. 5-Second Key Terms Map */}
            <section id="key-terms" className="scroll-mt-24 space-y-4">
              <div className="border-b border-rule pb-2">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  01 · 5-Second Key Terms
                </p>
                <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                  이 글의 핵심 용어 지도
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {topic.keyTerms.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-[2px] border border-rule bg-surface p-4"
                  >
                    <p className="font-mono text-[13px] font-bold text-accent">
                      {item.term}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-ink">
                      {renderInline(item.shortDef)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Core Axiom + Physical Metaphor */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-[2px] border-l-2 border-accent bg-surface p-4">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    핵심 공리 (Core Axiom)
                  </p>
                  <p className="mt-1 text-[14.5px] font-semibold leading-relaxed text-ink">
                    {renderInline(topic.coreAxiom)}
                  </p>
                </div>
                <div className="rounded-[2px] border border-rule bg-cover/40 p-4">
                  <p className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold tracking-wider text-muted uppercase">
                    <Lightbulb className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>직관 비유 (Mental Model)</span>
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-body">
                    {renderInline(topic.metaphor)}
                  </p>
                </div>
              </div>
            </section>

            {/* 2. Draw.io + TSX Flow Blueprint */}
            <section id="blueprint" className="scroll-mt-24 space-y-3">
              <div className="border-b border-rule pb-2">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  02 · Engineering Blueprint
                </p>
                <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                  아키텍처 블루프린트 &amp; 동작 흐름
                </h2>
              </div>
              <StudyHubAnimatedDiagram topic={topic} />
              <p className="text-[13px] text-muted">{topic.diagramCaption}</p>
            </section>

            {/* 3. Slide-Style Narrative Sections */}
            <section id="narrative" className="scroll-mt-24 space-y-6">
              <div className="border-b border-rule pb-2">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  03 · Slide-by-Slide Deep Dive
                </p>
                <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                  핵심 원리 &amp; 병목 해결 스토리
                </h2>
              </div>

              <div className="space-y-6">
                {topic.sections.map((sec, idx) => (
                  <article
                    key={sec.id}
                    id={`sec-${sec.id}`}
                    className="scroll-mt-24 rounded-[2px] border border-rule bg-surface p-5 sm:p-6 space-y-4"
                  >
                    <div className="border-b border-rule pb-3">
                      <span className="font-mono text-[11px] font-semibold text-accent">
                        SLIDE {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-0.5 text-[19px] font-bold text-ink">
                        {sec.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] font-semibold text-accent">
                        → {renderInline(sec.takeaway)}
                      </p>
                    </div>

                    <ol className="space-y-2 text-[14px] leading-[1.68] text-body">
                      {sec.steps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border border-rule bg-cover font-mono text-[11px] font-semibold text-ink">
                            {sIdx + 1}
                          </span>
                          <span>{renderInline(step)}</span>
                        </li>
                      ))}
                    </ol>

                    {sec.contrast ? (
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        <div className="rounded-[2px] border border-warn/40 bg-warn-soft/50 p-4">
                          <p className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-bold text-warn">
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{sec.contrast.problemTitle}</span>
                          </p>
                          <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink">
                            {renderInline(sec.contrast.problemDetail)}
                          </p>
                        </div>
                        <div className="rounded-[2px] border border-accent/40 bg-accent-soft/50 p-4">
                          <p className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-bold text-accent">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{sec.contrast.solutionTitle}</span>
                          </p>
                          <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink">
                            {renderInline(sec.contrast.solutionDetail)}
                          </p>
                        </div>
                      </div>
                    ) : null}

                    {sec.comparison ? (
                      <div className="overflow-x-auto rounded-[2px] border border-rule">
                        <table className="w-full border-collapse text-left text-[13px]">
                          <thead>
                            <tr className="border-b border-rule bg-cover/50 font-mono text-[11px] text-muted uppercase">
                              {sec.comparison.headers.map((h) => (
                                <th key={h} className="px-3.5 py-2 font-medium">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-rule bg-canvas">
                            {sec.comparison.rows.map((r, rIdx) => (
                              <tr key={rIdx}>
                                <td className="px-3.5 py-2 font-semibold text-ink">
                                  {renderInline(r[0])}
                                </td>
                                <td className="px-3.5 py-2 text-body">
                                  {renderInline(r[1])}
                                </td>
                                <td className="px-3.5 py-2 text-body">
                                  {renderInline(r[2])}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}

                    <div className="rounded-[2px] border border-rule bg-canvas px-3.5 py-2.5 text-[13px] text-ink">
                      <span className="font-mono text-[11px] font-semibold text-accent uppercase">
                        실무 아키텍처 연결 ·{" "}
                      </span>
                      {renderInline(sec.realWorldBridge)}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 4. Decision Matrix & Traps */}
            <section id="tradeoffs" className="scroll-mt-24 space-y-5">
              <div className="border-b border-rule pb-2">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  04 · Senior Decision &amp; Pitfalls
                </p>
                <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                  실무 선택 기준 &amp; 단골 함정
                </h2>
              </div>

              <div className="overflow-x-auto rounded-[2px] border border-rule bg-surface">
                <table className="w-full border-collapse text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-rule bg-cover/50 font-mono text-[11px] text-muted uppercase">
                      <th className="px-4 py-2.5">상황</th>
                      <th className="px-4 py-2.5">권장 선택</th>
                      <th className="px-4 py-2.5">근거</th>
                      <th className="px-4 py-2.5">주의점</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule bg-canvas">
                    {topic.decisionMatrix.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 font-medium text-ink">
                          {renderInline(row.scenario)}
                        </td>
                        <td className="px-4 py-3 font-semibold text-accent">
                          {renderInline(row.choice)}
                        </td>
                        <td className="px-4 py-3 text-body">
                          {renderInline(row.why)}
                        </td>
                        <td className="px-4 py-3 text-muted">
                          {renderInline(row.pitfall)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {topic.examTraps.map((trap, idx) => (
                  <div
                    key={idx}
                    className="rounded-[2px] border border-rule bg-surface p-4 space-y-1.5"
                  >
                    <p className="text-[14px] font-bold text-warn">
                      함정: {renderInline(trap.trap)}
                    </p>
                    <p className="text-[13px] text-body">
                      원인: {renderInline(trap.reason)}
                    </p>
                    <p className="text-[13px] font-medium text-accent">
                      대응: {renderInline(trap.fix)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Interview Q&A & Next Episode Story Bridge */}
            <section id="interview" className="scroll-mt-24 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-rule pb-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    05 · Interview Drill &amp; Next Chapter
                  </p>
                  <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                    면접 꼬리질문 Q&amp;A
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={toggleAllQAs}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[11.5px] font-medium text-ink hover:border-rule-strong hover:bg-cover"
                >
                  {allRevealed ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>전체 답변 숨기기</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>전체 답변 펼치기</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3">
                {topic.interviewQAs.map((qa, idx) => {
                  const open = Boolean(revealedQaIds[qa.id]);
                  return (
                    <div
                      key={qa.id}
                      className="rounded-[2px] border border-rule bg-surface p-4 sm:p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-[11px] font-semibold text-accent">
                            Q{idx + 1} · {qa.intent}
                          </span>
                          <h3 className="mt-0.5 text-[15.5px] font-bold text-ink">
                            {renderInline(qa.question)}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedQaIds((p) => ({
                              ...p,
                              [qa.id]: !p[qa.id],
                            }))
                          }
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[2px] border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-ink hover:border-accent hover:text-accent"
                        >
                          <span>{open ? "접기" : "모범답안"}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform ${
                              open ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                      {open ? (
                        <div className="mt-3 space-y-2 border-t border-rule pt-3 text-[14px] leading-relaxed text-body">
                          <p>{renderInline(qa.modelAnswer)}</p>
                          <p className="rounded-[2px] border border-rule bg-canvas px-3 py-2 text-[13px] text-ink">
                            <span className="font-mono text-[11px] font-semibold text-accent uppercase">
                              꼬리질문 ·{" "}
                            </span>
                            {renderInline(qa.followUp)}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* Story Bridge (Bottom): Next Problem Teaser */}
              <div className="rounded-[2px] border border-accent/40 bg-accent-soft/40 p-4 sm:p-5 space-y-2">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  이번 구조의 한계 → 다음 편 연결
                </p>
                <p className="text-[14.5px] leading-relaxed text-ink">
                  {renderInline(topic.storyBridge.toNext)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {topic.officialDocs.map((doc) => (
                  <a
                    key={doc.url}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="b-card b-card-interactive inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                  >
                    <span>{doc.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>

            {/* Prev / Next Navigation */}
            <nav
              aria-label="CS & Architecture 순차 이동"
              className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-8"
            >
              {prevTopic ? (
                <Link
                  href={`/cs-architecture/${prevTopic.slug}`}
                  className="b-card b-card-interactive inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    이전: {prevTopic.code} {prevTopic.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/cs-architecture"
                  className="b-card b-card-interactive inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {stage ? `${stage.code} · ` : ""}전체 {totalCount}편 목차로
                  </span>
                </Link>
              )}

              {nextTopic ? (
                <Link
                  href={`/cs-architecture/${nextTopic.slug}`}
                  className="b-card b-card-interactive inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                >
                  <span>
                    다음: {nextTopic.code} {nextTopic.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href="/cs-architecture"
                  className="b-card b-card-interactive inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                >
                  <span>전체 목차로</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </nav>
          </div>

          <aside className="hidden xl:block">
            <StickyToc items={tocItems} variant="desktop" />
          </aside>
        </div>
      </div>
    </CodeCopyEnhancer>
  );
}
