"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Square,
} from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode, useMemo, useState } from "react";
import { CodeCopyEnhancer } from "@/components/public/CodeCopyEnhancer";
import { StickyToc } from "@/components/public/StickyToc";
import { StudyProgressToggle } from "@/components/public/StudyProgressToggle";
import { StudyHubAnimatedDiagram } from "@/components/public/diagrams/StudyHubAnimatedDiagram";
import type {
  StudyHubTrackId,
  StudyStageMeta,
  StudyTopicCatalogItem,
  StudyTopicDetail,
} from "@/content/study-hub/types";
import type { TocItem } from "@/lib/markdown";

interface StudyHubDetailClientProps {
  trackId: StudyHubTrackId;
  basePath: string;
  trackLabel: string;
  totalCount: number;
  topic: StudyTopicDetail;
  stage: StudyStageMeta | undefined;
  prevTopic: StudyTopicCatalogItem | null;
  nextTopic: StudyTopicCatalogItem | null;
}

function renderInlineCode(text: string, keyPrefix = "c"): ReactNode {
  const parts = text.split(/(`[^`\n]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={`${keyPrefix}-${index}`}
          className="rounded-[2px] border border-rule bg-cover/75 px-1 py-0.5 font-mono text-[0.86em] text-ink"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={`${keyPrefix}-${index}`}>{part}</Fragment>;
  });
}

function renderRichInline(text: string): ReactNode {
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
    if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={`c-${key++}`}
          className="rounded-[2px] border border-rule bg-cover/75 px-1 py-0.5 font-mono text-[0.86em] text-ink"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={`b-${key++}`} className="font-semibold text-ink">
          {renderInlineCode(token.slice(2, -2), `bi-${key}`)}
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

export function StudyHubDetailClient({
  trackId,
  basePath,
  trackLabel,
  totalCount,
  topic,
  stage,
  prevTopic,
  nextTopic,
}: StudyHubDetailClientProps) {
  const [revealedQaIds, setRevealedQaIds] = useState<Record<string, boolean>>({});
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const tocItems: TocItem[] = useMemo(() => {
    const items: TocItem[] = [
      { id: "summary", text: "1. 면접 30초 핵심 요약", level: 2 },
      { id: "deep-dive", text: "2. 기초 · 내부 원리 Deep Dive", level: 2 },
      ...topic.deepDiveConcepts.map((concept) => ({
        id: `concept-${concept.id}`,
        text: concept.term,
        level: 3 as const,
      })),
      { id: "architecture", text: "3. 아키텍처 & 동작 흐름", level: 2 },
      { id: "decision-matrix", text: "4. 실무 트레이드오프 & 장애 진단", level: 2 },
      { id: "interview-qa", text: "5. 면접관 꼬리질문 Q&A & 실수 함정", level: 2 },
      { id: "checklist", text: "6. 학습 체크리스트 & 참고 원문", level: 2 },
    ];
    return items;
  }, [topic.deepDiveConcepts]);

  const allRevealed =
    topic.interviewQAs.length > 0 &&
    topic.interviewQAs.every((qa) => Boolean(revealedQaIds[qa.id]));

  const toggleAllAnswers = () => {
    const nextState = !allRevealed;
    const updated: Record<string, boolean> = {};
    for (const qa of topic.interviewQAs) {
      updated[qa.id] = nextState;
    }
    setRevealedQaIds(updated);
  };

  return (
    <CodeCopyEnhancer>
      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-12">
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-10">
          <div className="min-w-0 space-y-12">
            <StickyToc items={tocItems} variant="mobile" />

            {/* 1. 30-second Summary */}
            <section id="summary" className="scroll-mt-24 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    01 · Interview Quick Summary
                  </p>
                  <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                    면접 30초 핵심 요약
                  </h2>
                </div>
                <StudyProgressToggle domain={trackId} slug={topic.slug} />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {topic.summaryPoints.map((point, index) => (
                  <div
                    key={index}
                    className="rounded-[2px] border border-rule bg-surface p-4"
                  >
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                      {point.label}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink">
                      {renderRichInline(point.text)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 2. Deep Dive Concepts */}
            <section id="deep-dive" className="scroll-mt-24 space-y-6">
              <div className="border-b border-rule pb-2">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  02 · First-Principles Deep Dive
                </p>
                <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                  기초부터 내부 동작까지 ({topic.deepDiveConcepts.length}대 핵심)
                </h2>
              </div>

              <div className="space-y-6">
                {topic.deepDiveConcepts.map((concept, idx) => (
                  <div
                    key={concept.id}
                    id={`concept-${concept.id}`}
                    className="scroll-mt-24 rounded-[2px] border border-rule bg-surface p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
                      <div>
                        <span className="font-mono text-[11px] font-semibold text-accent">
                          CONCEPT 0{idx + 1}
                        </span>
                        <h3 className="mt-0.5 text-[18.5px] font-bold text-ink">
                          {renderRichInline(concept.term)}
                        </h3>
                      </div>
                      {concept.englishTerm ? (
                        <span className="font-mono text-[11.5px] text-muted">
                          {concept.englishTerm}
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-3 rounded-[2px] border-l-2 border-accent bg-canvas px-3.5 py-2.5 text-[14.5px] font-medium leading-relaxed text-ink">
                      {renderRichInline(concept.oneLineDef)}
                    </p>

                    <div className="mt-4 space-y-4 text-[14.5px] leading-[1.7] text-body">
                      <div>
                        <h4 className="font-mono text-[11.5px] font-semibold tracking-wider text-muted uppercase">
                          왜 필요한가 (Why It Exists)
                        </h4>
                        <p className="mt-1">{renderRichInline(concept.whyItExists)}</p>
                      </div>

                      <div>
                        <h4 className="font-mono text-[11.5px] font-semibold tracking-wider text-muted uppercase">
                          내부 동작 원리 (How It Works)
                        </h4>
                        <ul className="mt-1.5 list-disc space-y-1.5 pl-5">
                          {concept.howItWorks.map((step, sIdx) => (
                            <li key={sIdx}>{renderRichInline(step)}</li>
                          ))}
                        </ul>
                      </div>

                      {concept.keyFieldsOrFlags &&
                      concept.keyFieldsOrFlags.length > 0 ? (
                        <div>
                          <h4 className="font-mono text-[11.5px] font-semibold tracking-wider text-muted uppercase">
                            핵심 파라미터 · 설정 · 메커니즘
                          </h4>
                          <div className="mt-2 overflow-x-auto rounded-[2px] border border-rule">
                            <table className="w-full border-collapse text-left text-[13px]">
                              <thead>
                                <tr className="border-b border-rule bg-cover/50 font-mono text-[11px] text-muted uppercase">
                                  <th className="px-3 py-2 font-medium">항목</th>
                                  <th className="px-3 py-2 font-medium">역할 및 동작</th>
                                  <th className="px-3 py-2 font-medium">실무 예시</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-rule bg-canvas">
                                {concept.keyFieldsOrFlags.map((field, fIdx) => (
                                  <tr key={fIdx}>
                                    <td className="px-3 py-2 font-mono text-[12px] font-semibold text-ink">
                                      {renderInlineCode(field.name)}
                                    </td>
                                    <td className="px-3 py-2 text-body">
                                      {renderRichInline(field.role)}
                                    </td>
                                    <td className="px-3 py-2 font-mono text-[12px] text-muted">
                                      {field.example
                                        ? renderInlineCode(field.example)
                                        : "-"}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ) : null}

                      {concept.comparison ? (
                        <div>
                          <h4 className="font-mono text-[11.5px] font-semibold tracking-wider text-muted uppercase">
                            {renderRichInline(concept.comparison.title)}
                          </h4>
                          <div className="mt-2 overflow-x-auto rounded-[2px] border border-rule">
                            <table className="w-full border-collapse text-left text-[13px]">
                              <thead>
                                <tr className="border-b border-rule bg-cover/50 font-mono text-[11px] text-muted uppercase">
                                  {concept.comparison.headers.map((header, hIdx) => (
                                    <th key={hIdx} className="px-3 py-2 font-medium">
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-rule bg-canvas">
                                {concept.comparison.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    <td className="px-3 py-2 font-semibold text-ink">
                                      {renderRichInline(row[0])}
                                    </td>
                                    <td className="px-3 py-2 text-body">
                                      {renderRichInline(row[1])}
                                    </td>
                                    <td className="px-3 py-2 text-body">
                                      {renderRichInline(row[2])}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ) : null}

                      <div className="rounded-[2px] border border-rule bg-cover/40 px-3.5 py-2.5">
                        <span className="font-mono text-[11px] font-semibold text-accent uppercase">
                          Mental Model ·{" "}
                        </span>
                        <span className="text-[13.5px] text-ink">
                          {renderRichInline(concept.mentalModel)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Architecture Flow */}
            <section id="architecture" className="scroll-mt-24 space-y-4">
              <div className="border-b border-rule pb-2">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  03 · Architecture &amp; Execution Flow
                </p>
                <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                  아키텍처 &amp; 동작 흐름
                </h2>
              </div>

              <StudyHubAnimatedDiagram topic={topic} />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {topic.architectureSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-[2px] border border-rule bg-surface p-4"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="font-semibold text-accent">{step.step}</span>
                      {step.tag ? (
                        <span className="rounded-[2px] border border-rule bg-canvas px-1.5 py-0.5 text-[10px] text-muted">
                          {step.tag}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 text-[14.5px] font-bold text-ink">
                      {renderRichInline(step.title)}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-body">
                      {renderRichInline(step.detail)}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-[13px] text-muted">{topic.diagramCaption}</p>

              <details className="group rounded-[2px] border border-rule bg-surface">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 font-mono text-[12px] font-medium text-muted hover:bg-cover hover:text-ink">
                  <span>Mermaid 아키텍처 다이어그램 소스 보기</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-150 group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <pre className="overflow-x-auto border-t border-rule bg-canvas p-4 font-mono text-[12px] leading-relaxed text-ink">
                  <code>{topic.architectureMermaid}</code>
                </pre>
              </details>
            </section>

            {/* 4. Decision Matrix */}
            <section id="decision-matrix" className="scroll-mt-24 space-y-4">
              <div className="border-b border-rule pb-2">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  04 · Production Tradeoffs &amp; Triage
                </p>
                <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                  실무 트레이드오프 &amp; 장애 진단 매트릭스
                </h2>
              </div>

              <div className="overflow-x-auto rounded-[2px] border border-rule bg-surface">
                <table className="w-full border-collapse text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-rule bg-cover/50 font-mono text-[11px] tracking-wider text-muted uppercase">
                      <th className="px-4 py-2.5 font-medium">상황 / 증상</th>
                      <th className="px-4 py-2.5 font-medium">권장 선택</th>
                      <th className="px-4 py-2.5 font-medium">설계 근거</th>
                      <th className="px-4 py-2.5 font-medium">주의할 함정</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule bg-canvas">
                    {topic.decisionMatrix.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 font-medium text-ink">
                          {renderRichInline(row.scenario)}
                        </td>
                        <td className="px-4 py-3 font-semibold text-accent">
                          {renderRichInline(row.choice)}
                        </td>
                        <td className="px-4 py-3 text-body">
                          {renderRichInline(row.why)}
                        </td>
                        <td className="px-4 py-3 text-muted">
                          {renderRichInline(row.pitfall)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 5. Interview Q&A & Traps */}
            <section id="interview-qa" className="scroll-mt-24 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-rule pb-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    05 · Interview Drill &amp; Pitfalls
                  </p>
                  <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                    면접관 꼬리질문 Q&amp;A &amp; 단골 실수
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={toggleAllAnswers}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[11.5px] font-medium text-ink hover:border-rule-strong hover:bg-cover"
                >
                  {allRevealed ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>전체 모범답안 숨기기</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>전체 모범답안 펼치기</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3.5">
                {topic.interviewQAs.map((qa, idx) => {
                  const isOpen = Boolean(revealedQaIds[qa.id]);
                  return (
                    <div
                      key={qa.id}
                      className="rounded-[2px] border border-rule bg-surface p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span className="font-mono text-[11px] font-semibold text-accent">
                            Q{idx + 1} · 출제 의도: {qa.intent}
                          </span>
                          <h3 className="text-[16px] font-bold leading-snug text-ink">
                            {renderRichInline(qa.question)}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedQaIds((prev) => ({
                              ...prev,
                              [qa.id]: !prev[qa.id],
                            }))
                          }
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[2px] border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-ink hover:border-accent hover:text-accent"
                        >
                          <span>{isOpen ? "답변 접기" : "모범답안 보기"}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {isOpen ? (
                        <div className="mt-3.5 space-y-2.5 border-t border-rule pt-3.5 text-[14px] leading-[1.7] text-body">
                          <p>{renderRichInline(qa.modelAnswer)}</p>
                          <p className="rounded-[2px] border border-rule bg-canvas px-3 py-2 text-[13px] text-ink">
                            <span className="font-mono text-[11px] font-semibold text-accent uppercase">
                              꼬리질문 대비 ·{" "}
                            </span>
                            {renderRichInline(qa.followUp)}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* Common Traps */}
              <div className="space-y-3">
                <h3 className="font-mono text-[12px] font-semibold tracking-wider text-muted uppercase">
                  실무·면접 단골 실수 함정
                </h3>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {topic.examTraps.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-[2px] border border-rule bg-surface p-4"
                    >
                      <p className="text-[14px] font-bold text-ink">
                        함정: {renderRichInline(item.trap)}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-body">
                        원인: {renderRichInline(item.reason)}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-accent">
                        교정: {renderRichInline(item.fix)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. Checklist & Official Docs */}
            <section id="checklist" className="scroll-mt-24 space-y-6">
              <div className="border-b border-rule pb-2">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  06 · Self-Check &amp; References
                </p>
                <h2 className="mt-0.5 text-[22px] font-bold tracking-tight text-ink">
                  학습 체크리스트 &amp; 참고 원문
                </h2>
              </div>

              <div className="rounded-[2px] border border-rule bg-surface p-4 sm:p-5">
                <ul className="space-y-2.5">
                  {topic.studyChecklist.map((item, idx) => {
                    const checked = Boolean(checkedItems[idx]);
                    return (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() =>
                            setCheckedItems((prev) => ({
                              ...prev,
                              [idx]: !prev[idx],
                            }))
                          }
                          className="flex w-full cursor-pointer items-start gap-2.5 text-left text-[14px] leading-relaxed text-ink"
                        >
                          {checked ? (
                            <CheckSquare
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square
                              className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                              aria-hidden="true"
                            />
                          )}
                          <span className={checked ? "text-muted line-through" : ""}>
                            {renderRichInline(item)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {topic.officialDocs.map((doc) => (
                  <a
                    key={doc.url}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="b-card b-card-interactive inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                  >
                    <span>{doc.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>

            {/* Bottom Prev / Next Navigation */}
            <nav
              aria-label={`${trackLabel} 순차 학습 이동`}
              className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-8"
            >
              {prevTopic ? (
                <Link
                  href={`${basePath}/${prevTopic.slug}`}
                  className="b-card b-card-interactive inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    이전: {prevTopic.code} {prevTopic.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href={basePath}
                  className="b-card b-card-interactive inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {stage ? `${stage.code} · ` : ""}
                    {trackLabel} 전체 {totalCount}편 목차로
                  </span>
                </Link>
              )}

              {nextTopic ? (
                <Link
                  href={`${basePath}/${nextTopic.slug}`}
                  className="b-card b-card-interactive inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                >
                  <span>
                    다음: {nextTopic.code} {nextTopic.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href={basePath}
                  className="b-card b-card-interactive inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium text-ink no-underline hover:text-accent"
                >
                  <span>{trackLabel} 전체 목차 보기</span>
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
