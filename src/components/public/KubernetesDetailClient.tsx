"use client";

import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { CodeCopyEnhancer } from "@/components/public/CodeCopyEnhancer";
import type {
  K8sTopicCatalogItem,
  K8sTopicDetail,
} from "@/content/kubernetes/types";

interface KubernetesDetailClientProps {
  topic: K8sTopicDetail;
  snippetHtmlById: Record<string, string>;
  prevTopic: K8sTopicCatalogItem | null;
  nextTopic: K8sTopicCatalogItem | null;
}

const SECTION_LINKS = [
  { id: "summary", label: "1. 1분 예습 요약" },
  { id: "deep-dive", label: "2. 핵심 개념 상세 학습" },
  { id: "architecture", label: "3. 아키텍처 & 핵심 요약" },
  { id: "cheatsheet", label: "4. YAML · kubectl 치트시트" },
  { id: "traps", label: "5. CKAD 시험 함정" },
  { id: "checklist", label: "6. 영상 시청 체크리스트" },
  { id: "docs", label: "7. 공식 문서" },
] as const;

function renderInlineCode(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={index}
          className="rounded-xs border border-rule bg-surface px-1 py-0.5 font-mono text-[0.86em] text-ink"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function parseSavedIndices(raw: string | null, maxLength: number): number[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const unique = new Set<number>();
    for (const item of parsed) {
      if (
        typeof item === "number" &&
        Number.isInteger(item) &&
        item >= 0 &&
        item < maxLength
      ) {
        unique.add(item);
      }
    }
    return Array.from(unique).sort((a, b) => a - b);
  } catch {
    return [];
  }
}

export function KubernetesDetailClient({
  topic,
  snippetHtmlById,
  prevTopic,
  nextTopic,
}: KubernetesDetailClientProps) {
  const storageKey = `jade-k8s-checklist-${topic.slug}-v1`;
  const [checkedIndices, setCheckedIndices] = useState<number[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [collapsedDeepDiveIds, setCollapsedDeepDiveIds] = useState<string[]>([]);

  useEffect(() => {
    setCollapsedDeepDiveIds([]);
  }, [topic.slug]);

  useEffect(() => {
    let saved: number[] = [];
    try {
      saved = parseSavedIndices(
        window.localStorage.getItem(storageKey),
        topic.watchChecklist.length,
      );
    } catch {
      saved = [];
    }
    setCheckedIndices(saved);
    setIsHydrated(true);
  }, [storageKey, topic.watchChecklist.length]);

  const checkedSet = new Set(checkedIndices);
  const completedCount = checkedIndices.length;
  const totalChecklist = topic.watchChecklist.length;
  const checklistPct =
    totalChecklist > 0 ? Math.round((completedCount / totalChecklist) * 100) : 0;

  function persistIndices(next: number[]) {
    setCheckedIndices(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage quota / privacy mode errors gracefully.
    }
  }

  function handleToggle(index: number) {
    const next = checkedSet.has(index)
      ? checkedIndices.filter((item) => item !== index)
      : [...checkedIndices, index].sort((a, b) => a - b);
    persistIndices(next);
  }

  function handleResetChecklist() {
    persistIndices([]);
  }

  const collapsedDeepDiveSet = new Set(collapsedDeepDiveIds);
  const allDeepDiveCollapsed =
    topic.deepDiveConcepts.length > 0 &&
    topic.deepDiveConcepts.every((item) => collapsedDeepDiveSet.has(item.id));

  function handleToggleDeepDive(id: string) {
    setCollapsedDeepDiveIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleToggleAllDeepDive() {
    if (allDeepDiveCollapsed) {
      setCollapsedDeepDiveIds([]);
    } else {
      setCollapsedDeepDiveIds(topic.deepDiveConcepts.map((item) => item.id));
    }
  }

  return (
    <div className="mt-8 space-y-12">
      {/* Quick Section Jump Navigation */}
      <nav
        aria-label="페이지 섹션 바로가기"
        className="flex flex-wrap items-center gap-2 border-b border-rule pb-5"
      >
        {SECTION_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className="rounded-lg border border-rule bg-surface px-2.5 py-1 font-mono text-[11.5px] text-muted no-underline shadow-xs transition-colors duration-150 hover:border-cat-k8s-border hover:bg-cat-k8s-bg hover:text-cat-k8s"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* 1. 1-Minute Pre-Watch Summary */}
      <section id="summary" className="scroll-mt-24">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-k8s uppercase">
          01 · 1-Minute Pre-Watch Summary
        </p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
          1분 예습 요약
        </h2>
        <div className="callout-b callout-k8s mt-4 p-5 sm:p-6">
          <p className="text-[15.5px] leading-[1.78] text-ink">
            {renderInlineCode(topic.preWatchSummary)}
          </p>
        </div>
      </section>

      {/* 2. Core Concept Deep Dive */}
      <section id="deep-dive" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-k8s uppercase">
              02 · Core Concept Deep Dive
            </p>
            <h2 className="mt-1 flex items-center gap-2 text-[24px] font-bold tracking-tight text-ink">
              <Layers className="h-5 w-5 shrink-0 text-cat-k8s" aria-hidden="true" />
              <span>
                핵심 개념 상세 학습 ({topic.deepDiveConcepts.length})
              </span>
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-body">
              단어 뜻만 훑지 않고 각 개념이 왜 필요하며 내부에서 어떻게 동작하는지,
              핵심 필드·비교표·실무 멘탈 모델까지 먼저 익힙니다.
            </p>
          </div>

          {topic.deepDiveConcepts.length > 0 ? (
            <button
              type="button"
              onClick={handleToggleAllDeepDive}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xs border border-rule bg-surface px-3 py-1.5 font-mono text-[11.5px] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {allDeepDiveCollapsed ? (
                <>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>전체 펼치기</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>전체 접기</span>
                </>
              )}
            </button>
          ) : null}
        </div>

        <div className="mt-5 grid gap-5">
          {topic.deepDiveConcepts.map((item, index) => {
            const isExpanded = !collapsedDeepDiveSet.has(item.id);
            const hasExampleCol =
              item.keyFieldsOrFlags?.some((field) => Boolean(field.example)) ??
              false;

            return (
              <article
                key={item.id}
                id={`concept-${item.id}`}
                className="b-card overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => handleToggleDeepDive(item.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`deep-dive-panel-${item.id}`}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-cover/50 sm:px-6 sm:py-5"
                >
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="cat-badge cat-badge-k8s tabular-nums">
                        <span className="cat-badge-dot" aria-hidden="true" />
                        CONCEPT {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.englishTerm ? (
                        <span className="font-mono text-[11.5px] text-muted">
                          {item.englishTerm}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="text-[18px] font-bold leading-snug tracking-tight text-ink sm:text-[19px]">
                      {renderInlineCode(item.term)}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-body">
                      {renderInlineCode(item.oneLineDef)}
                    </p>
                  </div>

                  <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-xs border border-rule bg-canvas px-2 py-1 font-mono text-[11px] text-muted">
                    <span>{isExpanded ? "접기" : "펼치기"}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <div
                  id={`deep-dive-panel-${item.id}`}
                  data-accordion-content
                  className={
                    isExpanded
                      ? "space-y-5 border-t border-rule px-5 py-5 sm:px-6 sm:py-6"
                      : "hidden space-y-5 border-t border-rule px-5 py-5 sm:px-6 sm:py-6"
                  }
                >
                  {/* Why It Exists */}
                  <div className="callout-b callout-k8s p-4">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-cat-k8s uppercase">
                      왜 필요한가 · Why It Exists
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.72] text-ink">
                      {renderInlineCode(item.whyItExists)}
                    </p>
                  </div>

                  {/* How It Works */}
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-cat-k8s uppercase">
                      내부 동작 원리 · Step by Step
                    </p>
                    <ol className="mt-2.5 space-y-2.5">
                      {item.howItWorks.map((step, stepIndex) => (
                        <li
                          key={stepIndex}
                          className="flex items-start gap-3 text-[14.5px] leading-[1.7] text-body"
                        >
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-cat-k8s-border bg-cat-k8s-bg font-mono text-[10.5px] font-semibold text-cat-k8s tabular-nums">
                            {String(stepIndex + 1).padStart(2, "0")}
                          </span>
                          <span>{renderInlineCode(step)}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Key Fields / Flags */}
                  {item.keyFieldsOrFlags && item.keyFieldsOrFlags.length > 0 ? (
                    <div>
                      <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-accent uppercase">
                        핵심 필드 / 플래그 · Key Fields &amp; Flags
                      </p>
                      <div className="mt-2.5 overflow-x-auto rounded-xs border border-rule bg-canvas/75">
                        <table className="w-full min-w-[520px] border-collapse text-left text-[13.5px]">
                          <thead>
                            <tr className="border-b border-rule bg-cover/75 font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
                              <th className="px-3.5 py-2.5 font-medium">
                                필드 / 플래그
                              </th>
                              <th className="px-3.5 py-2.5 font-medium">역할</th>
                              {hasExampleCol ? (
                                <th className="px-3.5 py-2.5 font-medium">
                                  예시
                                </th>
                              ) : null}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-rule">
                            {item.keyFieldsOrFlags.map((field) => (
                              <tr key={field.name} className="align-top">
                                <td className="px-3.5 py-2.5 font-mono text-[12.5px] font-medium whitespace-nowrap text-accent">
                                  {field.name}
                                </td>
                                <td className="px-3.5 py-2.5 leading-relaxed text-ink">
                                  {renderInlineCode(field.role)}
                                </td>
                                {hasExampleCol ? (
                                  <td className="px-3.5 py-2.5 font-mono text-[12px] leading-relaxed text-muted">
                                    {field.example ? (
                                      <code className="rounded-xs border border-rule bg-surface px-1.5 py-0.5 text-ink">
                                        {field.example}
                                      </code>
                                    ) : (
                                      <span>—</span>
                                    )}
                                  </td>
                                ) : null}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : null}

                  {/* Comparison Table */}
                  {item.comparison ? (
                    <div>
                      <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-accent uppercase">
                        비교표 · {renderInlineCode(item.comparison.title)}
                      </p>
                      <div className="mt-2.5 overflow-x-auto rounded-xs border border-rule bg-canvas/75">
                        <table className="w-full min-w-[540px] border-collapse text-left text-[13.5px]">
                          <thead>
                            <tr className="border-b border-rule bg-cover/75 font-mono text-[11px] tracking-[0.04em] text-muted">
                              {item.comparison.headers.map((header, headerIdx) => (
                                <th
                                  key={headerIdx}
                                  className="px-3.5 py-2.5 font-semibold text-ink"
                                >
                                  {renderInlineCode(header)}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-rule">
                            {item.comparison.rows.map((row, rowIdx) => (
                              <tr key={rowIdx} className="align-top">
                                <td className="bg-surface/45 px-3.5 py-2.5 font-medium text-ink">
                                  {renderInlineCode(row[0])}
                                </td>
                                <td className="px-3.5 py-2.5 leading-relaxed text-ink">
                                  {renderInlineCode(row[1])}
                                </td>
                                <td className="px-3.5 py-2.5 leading-relaxed text-muted">
                                  {renderInlineCode(row[2])}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : null}

                  {/* Mental Model */}
                  <div className="callout-b callout-algo p-4">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-cat-algo uppercase">
                      실무 멘탈 모델 · Mental Model
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.72] text-ink">
                      {renderInlineCode(item.mentalModel)}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Architecture Diagram & Core Summary */}
      <section id="architecture" className="scroll-mt-24">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-k8s uppercase">
          03 · Architecture &amp; Core Summary
        </p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
          아키텍처 구조도 &amp; 핵심 요약
        </h2>
        <div className="b-card mt-4 overflow-hidden">
          <div className="flex items-center justify-between border-b border-rule bg-cover px-4 py-2 font-mono text-[11px] text-muted">
            <span className="tracking-[0.08em] uppercase">
              ASCII Request &amp; Ownership Diagram
            </span>
            <span>Scroll horizontally on small screens</span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.58] text-ink sm:p-5 sm:text-[13px]">
            <code>{topic.architectureDiagram}</code>
          </pre>
        </div>

        <div id="concepts" className="mt-6 scroll-mt-24">
          <h3 className="font-mono text-[12px] font-semibold tracking-[0.1em] text-muted uppercase">
            핵심 요약 카드 ({topic.coreConcepts.length})
          </h3>
          <div className="mt-3 grid gap-4">
            {topic.coreConcepts.map((concept) => (
              <article
                key={concept.title}
                className="b-card p-5 sm:p-6"
              >
                <h4 className="text-[17.5px] font-semibold tracking-tight text-ink">
                  {renderInlineCode(concept.title)}
                </h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                  {renderInlineCode(concept.summary)}
                </p>
                <ul className="mt-4 space-y-2 border-t border-rule pt-4 text-[14.5px] leading-[1.7] text-ink">
                  {concept.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="flex items-start gap-2.5">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{renderInlineCode(bullet)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. YAML & kubectl Cheatsheet */}
      <section id="cheatsheet" className="scroll-mt-24">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-k8s uppercase">
          04 · Hands-On Snippets
        </p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
          실전 YAML &amp; kubectl 치트시트
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
          각 코드 블록 우측 상단의 <strong className="text-ink">Copy</strong>{" "}
          버튼으로 복사해 실습 클러스터(kind/minikube/killer.sh)에서 바로 실행해 보세요.
        </p>

        <CodeCopyEnhancer>
          <div className="mt-5 space-y-7">
            {topic.codeSnippets.map((snippet, index) => (
              <div key={snippet.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[17px] font-semibold text-ink">
                    <span className="mr-2 font-mono text-[12px] text-accent tabular-nums">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    {renderInlineCode(snippet.title)}
                  </h3>
                  <span className="rounded-xs border border-rule bg-surface px-2 py-0.5 font-mono text-[10.5px] tracking-wider text-muted uppercase">
                    {snippet.language}
                  </span>
                </div>
                <p className="mt-1 text-[14px] leading-relaxed text-muted">
                  {renderInlineCode(snippet.description)}
                </p>
                <div
                  className="-my-2"
                  dangerouslySetInnerHTML={{
                    __html: snippetHtmlById[snippet.id] ?? "",
                  }}
                />
              </div>
            ))}
          </div>
        </CodeCopyEnhancer>
      </section>

      {/* 5. CKAD Exam Traps */}
      <section id="traps" className="scroll-mt-24">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-cs uppercase">
          05 · Common Exam Traps
        </p>
        <h2 className="mt-1 flex items-center gap-2 text-[24px] font-bold tracking-tight text-ink">
          <AlertTriangle
            className="h-5 w-5 shrink-0 text-warn"
            aria-hidden="true"
          />
          <span>CKAD 시험에서 자주 틀리는 함정 ({topic.examTraps.length})</span>
        </h2>

        <div className="mt-5 grid gap-4">
          {topic.examTraps.map((item, index) => (
            <article
              key={index}
              className="callout-b callout-warn p-5"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0 rounded-md border border-cat-cs-border bg-cat-cs-bg px-2 py-0.5 font-mono text-[10.5px] font-semibold text-cat-cs tabular-nums">
                  TRAP {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[15.5px] font-bold leading-snug text-ink">
                  {renderInlineCode(item.trap)}
                </h3>
              </div>

              <dl className="mt-3.5 space-y-2 border-t border-cat-cs-border/60 pt-3.5 text-[14px] leading-relaxed">
                <div className="grid gap-1 sm:grid-cols-[72px_1fr] sm:gap-3">
                  <dt className="font-mono text-[11.5px] font-semibold text-cat-cs uppercase">
                    원인
                  </dt>
                  <dd className="text-body">{renderInlineCode(item.reason)}</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[72px_1fr] sm:gap-3">
                  <dt className="font-mono text-[11.5px] font-semibold text-cat-k8s uppercase">
                    해결
                  </dt>
                  <dd className="text-ink">{renderInlineCode(item.fix)}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Watch Checklist (localStorage persisted) */}
      <section
        id="checklist"
        className="b-card scroll-mt-24 p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-k8s uppercase">
              06 · Self-Check Progress
            </p>
            <h2 className="mt-1 text-[23px] font-bold tracking-tight text-ink">
              영상 시청 전/후 체크리스트
            </h2>
            <p className="mt-1 text-[13.5px] text-muted">
              체크 상태는 이 브라우저에 저장됩니다. (키:{" "}
              <code className="rounded-md border border-rule bg-cover px-1 py-0.5 font-mono text-[11px] text-ink">
                {storageKey}
              </code>
              )
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-mono text-[13px] font-semibold text-cat-k8s tabular-nums">
                {isHydrated ? `${completedCount} / ${totalChecklist}` : `0 / ${totalChecklist}`}{" "}
                완료
              </p>
              <div
                className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-cover"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full bg-cat-k8s-dot transition-all"
                  style={{ width: `${isHydrated ? checklistPct : 0}%` }}
                />
              </div>
            </div>

            {completedCount > 0 ? (
              <button
                type="button"
                onClick={handleResetChecklist}
                className="inline-flex items-center gap-1 rounded-xs border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-ink/40 hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>초기화</span>
              </button>
            ) : null}
          </div>
        </div>

        <ul className="mt-4 space-y-2.5">
          {topic.watchChecklist.map((label, index) => {
            const isChecked = isHydrated && checkedSet.has(index);
            return (
              <li key={index}>
                <label
                  className={
                    isChecked
                      ? "flex cursor-pointer items-start gap-3 rounded-xl border-[1.5px] border-cat-k8s-border bg-cat-k8s-bg px-3.5 py-3 transition-colors duration-150"
                      : "flex cursor-pointer items-start gap-3 rounded-xl border border-rule bg-canvas px-3.5 py-3 transition-colors duration-150 hover:border-cat-k8s-border"
                  }
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggle(index)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={
                      isChecked
                        ? "mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border border-cat-k8s-dot bg-cat-k8s-dot text-canvas"
                        : "mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border border-muted/60 bg-surface"
                    }
                  >
                    {isChecked ? (
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    ) : null}
                  </span>
                  <span
                    className={
                      isChecked
                        ? "text-[14.5px] leading-relaxed text-muted line-through"
                        : "text-[14.5px] leading-relaxed text-ink"
                    }
                  >
                    {renderInlineCode(label)}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 7. Official Docs References */}
      <section id="docs" className="scroll-mt-24">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-k8s uppercase">
          07 · Official References
        </p>
        <h2 className="mt-1 flex items-center gap-2 text-[23px] font-bold tracking-tight text-ink">
          <BookOpen className="h-5 w-5 text-cat-k8s" aria-hidden="true" />
          <span>공식 kubernetes.io/docs 레퍼런스</span>
        </h2>

        <ul className="mt-4 divide-y divide-rule border-y border-rule">
          {topic.officialDocs.map((doc) => (
            <li key={doc.url}>
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-3.5 text-[14.5px] no-underline transition-colors hover:text-accent"
              >
                <div className="min-w-0">
                  <p className="font-medium text-ink group-hover:text-accent">
                    {doc.label}
                  </p>
                  <p className="truncate font-mono text-[11.5px] text-muted">
                    {doc.url}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Prev / Next Topic Navigation */}
      <nav
        aria-label="이전 및 다음 발행 토픽"
        className="grid gap-4 border-t border-rule pt-8 sm:grid-cols-2"
      >
        {prevTopic ? (
          <Link
            href={`/kubernetes/${prevTopic.slug}`}
            className="b-card b-card-interactive group flex flex-col justify-between p-5 no-underline"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>이전 예습 노트</span>
            </span>
            <span className="mt-2 text-[15.5px] font-bold text-ink group-hover:text-cat-k8s">
              {prevTopic.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/kubernetes"
            className="b-card b-card-interactive group flex flex-col justify-between p-5 no-underline"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>허브로 돌아가기</span>
            </span>
            <span className="mt-2 text-[15px] font-medium text-muted group-hover:text-cat-k8s">
              Kubernetes CKAD 전체 로드맵 보기
            </span>
          </Link>
        )}

        {nextTopic ? (
          <Link
            href={`/kubernetes/${nextTopic.slug}`}
            className="b-card b-card-interactive group flex flex-col justify-between p-5 text-left no-underline sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
              <span>다음 예습 노트</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 text-[15.5px] font-bold text-ink group-hover:text-cat-k8s">
              {nextTopic.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/kubernetes"
            className="b-card b-card-interactive group flex flex-col justify-between p-5 no-underline sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
              <span>목록으로 이동</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 text-[15px] font-medium text-muted group-hover:text-cat-k8s">
              전체 10개 섹션 로드맵 보기
            </span>
          </Link>
        )}
      </nav>
    </div>
  );
}
