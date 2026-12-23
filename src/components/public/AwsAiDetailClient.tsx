"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Maximize2,
  RotateCcw,
  X,
} from "lucide-react";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { StudyProgressToggle } from "@/components/public/StudyProgressToggle";
import type {
  AwsAiPracticeQuestion,
  AwsAiTopicCatalogItem,
  AwsAiTopicDetail,
} from "@/content/aws-ai/types";

export interface AwsAiDiagramMeta {
  width: number;
  height: number;
  light: string;
  dark: string;
}

interface AwsAiDetailClientProps {
  topic: AwsAiTopicDetail;
  diagramMeta: AwsAiDiagramMeta | null;
  prevTopic: AwsAiTopicCatalogItem | null;
  nextTopic: AwsAiTopicCatalogItem | null;
}

const SECTION_LINKS = [
  { id: "summary", label: "01 3단 요약" },
  { id: "deep-dive", label: "02 핵심 개념" },
  { id: "architecture", label: "03 아키텍처" },
  { id: "decision-matrix", label: "04 선택 매트릭스" },
  { id: "practice", label: "05 연습문항" },
  { id: "review", label: "06 함정 · 체크 · 문서" },
] as const;

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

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

function stripBackticks(text: string): string {
  return text.replace(/`([^`\n]+)`/g, "$1");
}

function findTopLevelColon(text: string): number {
  let inBacktick = false;
  let parenDepth = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "`") {
      inBacktick = !inBacktick;
      continue;
    }
    if (inBacktick) continue;
    if (ch === "(") {
      parenDepth += 1;
      continue;
    }
    if (ch === ")" && parenDepth > 0) {
      parenDepth -= 1;
      continue;
    }
    if (ch === ":" && parenDepth === 0) {
      const next = text[i + 1];
      if (next === " " || next === "\t") {
        return i;
      }
    }
  }
  return -1;
}

function parseHowItWorksStep(raw: string): {
  title: string | null;
  actor: string | null;
  body: string;
} {
  const cleaned = raw.trim();
  const colonIdx = findTopLevelColon(cleaned);
  if (colonIdx <= 0) {
    return { title: null, actor: null, body: cleaned };
  }

  const rawLead = cleaned.slice(0, colonIdx).trim();
  const body = cleaned.slice(colonIdx + 1).trim();
  if (!body || rawLead.length > 64 || /\.\s/.test(rawLead)) {
    return { title: null, actor: null, body: cleaned };
  }

  const actorMatch = rawLead.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
  if (actorMatch) {
    const titlePart = actorMatch[1].trim();
    const actorPart = stripBackticks(actorMatch[2]).trim();
    if (titlePart && actorPart) {
      return { title: titlePart, actor: actorPart, body };
    }
  }

  return { title: rawLead, actor: null, body };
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

function isQuestionCorrect(
  question: AwsAiPracticeQuestion,
  selected: number[],
): boolean {
  const sortedSelected = [...new Set(selected)].sort((a, b) => a - b);
  const sortedAnswer = [...new Set(question.answerIndices)].sort((a, b) => a - b);
  if (sortedSelected.length !== sortedAnswer.length) return false;
  return sortedSelected.every((value, index) => value === sortedAnswer[index]);
}

export function AwsAiDetailClient({
  topic,
  diagramMeta,
  prevTopic,
  nextTopic,
}: AwsAiDetailClientProps) {
  const storageKey = `jade-aws-ai-checklist-${topic.slug}-v1`;
  const [checkedIndices, setCheckedIndices] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [expandedDeepDiveIds, setExpandedDeepDiveIds] = useState<string[]>(() =>
    topic.deepDiveConcepts[0] ? [topic.deepDiveConcepts[0].id] : [],
  );

  // Interactive practice quiz state
  const [selectedByQuestion, setSelectedByQuestion] = useState<
    Record<string, number[]>
  >({});
  const [revealedByQuestion, setRevealedByQuestion] = useState<
    Record<string, boolean>
  >({});

  const [activeSectionId, setActiveSectionId] = useState<string>(
    SECTION_LINKS[0].id,
  );
  const [headerHeight, setHeaderHeight] = useState<number>(61);
  const [isDiagramOpen, setIsDiagramOpen] = useState(false);

  const navScrollRef = useRef<HTMLDivElement | null>(null);
  const diagramTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setExpandedDeepDiveIds(
      topic.deepDiveConcepts[0] ? [topic.deepDiveConcepts[0].id] : [],
    );
    setSelectedByQuestion({});
    setRevealedByQuestion({});
    setActiveSectionId(SECTION_LINKS[0].id);
    setIsDiagramOpen(false);
  }, [topic.slug, topic.deepDiveConcepts]);

  useEffect(() => {
    let saved: number[] = [];
    try {
      saved = parseSavedIndices(
        window.localStorage.getItem(storageKey),
        topic.studyChecklist.length,
      );
    } catch {
      saved = [];
    }
    setCheckedIndices(saved);
    setHydrated(true);
  }, [storageKey, topic.studyChecklist.length]);

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const updateHeight = () => {
      const next = Math.round(header.getBoundingClientRect().height);
      if (next > 0) setHeaderHeight(next);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  useEffect(() => {
    const sections = SECTION_LINKS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: `-${headerHeight + 56}px 0px -60% 0px`,
        threshold: [0, 0.2],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    const handleScrollBoundary = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (window.scrollY < 160) {
        setActiveSectionId(SECTION_LINKS[0].id);
      } else if (docHeight - scrollBottom < 64) {
        setActiveSectionId(SECTION_LINKS[SECTION_LINKS.length - 1].id);
      }
    };

    window.addEventListener("scroll", handleScrollBoundary, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBoundary);
    };
  }, [headerHeight, topic.slug]);

  useEffect(() => {
    const container = navScrollRef.current;
    if (!container) return;
    const activeLink = container.querySelector<HTMLAnchorElement>(
      `[data-section-link="${activeSectionId}"]`,
    );
    if (!activeLink) return;

    const containerRect = container.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (
      linkRect.left < containerRect.left ||
      linkRect.right > containerRect.right
    ) {
      const offset =
        activeLink.offsetLeft -
        container.clientWidth / 2 +
        activeLink.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, offset), behavior: "smooth" });
    }
  }, [activeSectionId]);

  useEffect(() => {
    if (!isDiagramOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modalCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDiagramOpen(false);
        diagramTriggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDiagramOpen]);

  function handleCloseDiagram() {
    setIsDiagramOpen(false);
    diagramTriggerRef.current?.focus();
  }

  const checkedSet = new Set(checkedIndices);
  const completedCount = checkedIndices.length;
  const totalChecklist = topic.studyChecklist.length;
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

  function handleToggleChecklist(index: number) {
    const next = checkedSet.has(index)
      ? checkedIndices.filter((item) => item !== index)
      : [...checkedIndices, index].sort((a, b) => a - b);
    persistIndices(next);
  }

  function handleResetChecklist() {
    persistIndices([]);
  }

  const expandedDeepDiveSet = new Set(expandedDeepDiveIds);
  const allDeepDiveExpanded =
    topic.deepDiveConcepts.length > 0 &&
    topic.deepDiveConcepts.every((item) => expandedDeepDiveSet.has(item.id));

  function handleToggleDeepDive(id: string) {
    setExpandedDeepDiveIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleToggleAllDeepDive() {
    if (allDeepDiveExpanded) {
      setExpandedDeepDiveIds([]);
    } else {
      setExpandedDeepDiveIds(topic.deepDiveConcepts.map((item) => item.id));
    }
  }

  function handleToggleOption(
    question: AwsAiPracticeQuestion,
    optionIndex: number,
  ) {
    if (revealedByQuestion[question.id]) return;
    setSelectedByQuestion((prev) => {
      const current = prev[question.id] ?? [];
      if (question.type === "single") {
        return { ...prev, [question.id]: [optionIndex] };
      }
      const next = current.includes(optionIndex)
        ? current.filter((item) => item !== optionIndex)
        : [...current, optionIndex].sort((a, b) => a - b);
      return { ...prev, [question.id]: next };
    });
  }

  function handleCheckAnswer(questionId: string) {
    const selected = selectedByQuestion[questionId] ?? [];
    if (selected.length === 0) return;
    setRevealedByQuestion((prev) => ({ ...prev, [questionId]: true }));
  }

  function handleResetQuestion(questionId: string) {
    setSelectedByQuestion((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    setRevealedByQuestion((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }

  function handleResetAllQuestions() {
    setSelectedByQuestion({});
    setRevealedByQuestion({});
  }

  const totalQuestions = topic.practiceQuestions.length;
  const gradedCount = topic.practiceQuestions.filter(
    (q) => revealedByQuestion[q.id],
  ).length;
  const correctCount = topic.practiceQuestions.filter(
    (q) =>
      revealedByQuestion[q.id] &&
      isQuestionCorrect(q, selectedByQuestion[q.id] ?? []),
  ).length;

  const lightDiagramSrc =
    diagramMeta?.light ?? `/diagrams/aws-ai/${topic.slug}-light.png`;
  const darkDiagramSrc =
    diagramMeta?.dark ?? `/diagrams/aws-ai/${topic.slug}-dark.png`;
  const diagramAlt = `${topic.title} 아키텍처 다이어그램`;

  return (
    <div className="space-y-12">
      {/* Sticky Single-Row Section Jump Navigation */}
      <nav
        aria-label="페이지 섹션 바로가기"
        style={{ top: `${headerHeight}px` }}
        className="sticky z-20 -mx-6 border-b border-rule bg-canvas/95 px-6 py-2.5 backdrop-blur-md no-print"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div
            ref={navScrollRef}
            className="flex min-w-0 flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto whitespace-nowrap"
          >
            {SECTION_LINKS.map((link) => {
              const isActive = activeSectionId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  data-section-link={link.id}
                  onClick={() => setActiveSectionId(link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={
                    isActive
                      ? "shrink-0 rounded-[2px] border border-rule-strong bg-ink px-2.5 py-1 font-mono text-[11.5px] font-semibold text-canvas no-underline transition-colors duration-150"
                      : "shrink-0 rounded-[2px] border border-rule bg-surface px-2.5 py-1 font-mono text-[11.5px] text-muted no-underline transition-colors duration-150 hover:border-rule-strong hover:bg-cover hover:text-ink"
                  }
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <StudyProgressToggle
            domain="aws-ai"
            slug={topic.slug}
            className="shrink-0"
          />
        </div>
      </nav>

      {/* 1. 3-Step Inverted Pyramid Summary */}
      <section id="summary" className="scroll-mt-32">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
          01 · Inverted Pyramid Summary
        </p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
          3단 핵심 요약
        </h2>
        <div className="mt-4 grid gap-px overflow-hidden rounded-[2px] border border-rule bg-rule sm:grid-cols-3">
          {topic.summaryPoints.map((point, index) => (
            <div
              key={`${point.label}-${index}`}
              className="flex flex-col gap-2 bg-surface p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase">
                <span className="text-accent tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-ink">{point.label}</span>
              </div>
              <p className="text-[14px] leading-[1.68] text-body">
                {renderRichInline(point.text)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. MECE 4-Step Core Concepts */}
      <section id="deep-dive" className="scroll-mt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              02 · Core Concept Deep Dive
            </p>
            <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
              핵심 개념 상세 학습 ({topic.deepDiveConcepts.length})
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-body">
              왜 필요한가 · 동작 순서 · 단일 레퍼런스 표 · 멘탈 모델의 4단
              구조로 중복 없이 정리합니다.
            </p>
          </div>

          {topic.deepDiveConcepts.length > 0 ? (
            <button
              type="button"
              onClick={handleToggleAllDeepDive}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[11.5px] font-medium text-ink transition-colors hover:border-rule-strong hover:bg-cover no-print"
            >
              {allDeepDiveExpanded ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>모두 접기</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>모두 펼치기</span>
                </>
              )}
            </button>
          ) : null}
        </div>

        <div className="mt-5 grid gap-4">
          {topic.deepDiveConcepts.map((item, index) => {
            const isExpanded = expandedDeepDiveSet.has(item.id);
            const keyFields =
              item.keyFieldsOrFlags && item.keyFieldsOrFlags.length > 0
                ? item.keyFieldsOrFlags
                : null;
            const comparison =
              !keyFields && item.comparison && item.comparison.rows.length > 0
                ? item.comparison
                : null;
            const hasExampleCol =
              keyFields?.some((field) => Boolean(field.example)) ?? false;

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
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-[2px] border border-rule bg-cover/75 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink tabular-nums">
                        [{String(index + 1).padStart(2, "0")}]
                      </span>
                      {item.englishTerm ? (
                        <span className="font-mono text-[11.5px] text-muted">
                          {item.englishTerm}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 text-[16px] font-bold leading-snug tracking-tight text-ink sm:text-[17px]">
                      {renderRichInline(item.term)}
                    </h3>
                    <p className="mt-2.5 border-t border-rule/60 pt-2.5 text-[14px] leading-[1.68] text-body sm:text-[14.5px]">
                      {renderRichInline(item.oneLineDef)}
                    </p>
                  </div>

                  <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-[2px] border border-rule bg-canvas px-2 py-1 font-mono text-[11px] text-muted">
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
                      ? "space-y-6 border-t border-rule px-5 py-6 sm:px-6 sm:py-7"
                      : "hidden space-y-6 border-t border-rule px-5 py-6 sm:px-6 sm:py-7"
                  }
                >
                  {/* 1. Why It Exists */}
                  <div>
                    <p className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-muted uppercase">
                      왜 필요한가
                    </p>
                    <p className="mt-1.5 text-[15px] leading-[1.78] text-body">
                      {renderRichInline(item.whyItExists)}
                    </p>
                  </div>

                  {/* 2. How It Works */}
                  <div className="space-y-2.5">
                    <p className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-muted uppercase">
                      동작 순서
                    </p>
                    <ol className="divide-y divide-rule/50 border-y border-rule/70">
                      {item.howItWorks.map((step, stepIndex) => {
                        const parsed = parseHowItWorksStep(step);
                        return (
                          <li
                            key={stepIndex}
                            className="flex items-start gap-3 py-3 text-[14px] leading-[1.65] text-body sm:text-[14.5px]"
                          >
                            <span className="mt-0.5 w-5 shrink-0 font-mono text-[11px] font-medium text-muted tabular-nums">
                              {String(stepIndex + 1).padStart(2, "0")}
                            </span>
                            {parsed.title ? (
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <strong className="font-semibold text-ink">
                                    {renderInlineCode(
                                      parsed.title,
                                      `ht-${stepIndex}`,
                                    )}
                                  </strong>
                                  {parsed.actor ? (
                                    <span className="rounded-[2px] border border-rule bg-cover/80 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-accent">
                                      {parsed.actor}
                                    </span>
                                  ) : null}
                                </div>
                                <p className="text-[14px] leading-[1.65] text-body">
                                  {renderRichInline(parsed.body)}
                                </p>
                              </div>
                            ) : (
                              <span className="min-w-0 flex-1">
                                {renderRichInline(parsed.body)}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  {/* 3. Single Reference Table (Key Fields XOR Comparison) */}
                  {keyFields ? (
                    <div className="space-y-2.5">
                      <p className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-muted uppercase">
                        핵심 구성 · 옵션
                      </p>

                      {/* Mobile Stacked View */}
                      <dl className="divide-y divide-rule border-y border-rule sm:hidden">
                        {keyFields.map((field) => (
                          <div key={field.name} className="space-y-1.5 py-3">
                            <dt className="font-mono text-[12.5px] font-semibold break-words text-ink">
                              {field.name}
                            </dt>
                            <dd className="text-[14px] leading-[1.68] text-body">
                              {renderRichInline(field.role)}
                            </dd>
                            {field.example ? (
                              <dd className="pt-0.5">
                                <code className="inline-block max-w-full rounded-[2px] border border-rule bg-cover/75 px-1.5 py-0.5 font-mono text-[11.5px] break-words text-ink">
                                  {field.example}
                                </code>
                              </dd>
                            ) : null}
                          </div>
                        ))}
                      </dl>

                      {/* Desktop Table View */}
                      <div className="hidden overflow-x-auto border-y border-rule sm:block">
                        <table className="w-full min-w-[520px] border-collapse text-left text-[13.5px]">
                          <thead>
                            <tr className="border-b border-rule bg-cover/55 font-mono text-[10.5px] tracking-[0.06em] text-muted uppercase">
                              <th className="w-[26%] px-3.5 py-2 font-medium">
                                항목 / API
                              </th>
                              <th className="px-3.5 py-2 font-medium">역할</th>
                              {hasExampleCol ? (
                                <th className="w-[30%] px-3.5 py-2 font-medium">
                                  예시
                                </th>
                              ) : null}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-rule/80">
                            {keyFields.map((field) => (
                              <tr key={field.name} className="align-top">
                                <td className="px-3.5 py-2.5 font-mono text-[12px] font-medium break-words text-ink">
                                  {field.name}
                                </td>
                                <td className="px-3.5 py-2.5 leading-[1.68] text-body">
                                  {renderRichInline(field.role)}
                                </td>
                                {hasExampleCol ? (
                                  <td className="px-3.5 py-2.5 font-mono text-[11.5px] leading-relaxed text-muted">
                                    {field.example ? (
                                      <code className="inline-block max-w-full rounded-[2px] border border-rule bg-cover/75 px-1.5 py-0.5 break-words text-ink">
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
                  ) : comparison ? (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-muted uppercase">
                          한눈에 비교
                          {comparison.title ? (
                            <span className="ml-2 font-sans text-[12px] font-normal tracking-normal text-muted normal-case">
                              · {renderRichInline(comparison.title)}
                            </span>
                          ) : null}
                        </p>
                        <span className="shrink-0 font-mono text-[10.5px] text-muted sm:hidden">
                          ← 좌우 스크롤
                        </span>
                      </div>
                      <div className="overflow-x-auto border-y border-rule">
                        <table className="w-full min-w-[480px] border-collapse text-left text-[13.5px]">
                          <thead>
                            <tr className="border-b border-rule bg-cover/55 font-mono text-[10.5px] tracking-[0.04em] text-muted">
                              {comparison.headers.map((header, headerIdx) => (
                                <th
                                  key={headerIdx}
                                  className="px-3 py-2 font-medium text-ink sm:px-3.5"
                                >
                                  {renderRichInline(header)}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-rule/80">
                            {comparison.rows.map((row, rowIdx) => (
                              <tr key={rowIdx} className="align-top">
                                {row.map((cell, cellIdx) => (
                                  <td
                                    key={cellIdx}
                                    className={
                                      cellIdx === 0
                                        ? "bg-cover/25 px-3 py-2.5 font-medium text-ink sm:px-3.5"
                                        : cellIdx === 1
                                          ? "px-3 py-2.5 leading-[1.68] text-body sm:px-3.5"
                                          : "px-3 py-2.5 leading-[1.68] text-muted sm:px-3.5"
                                    }
                                  >
                                    {renderRichInline(cell)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : null}

                  {/* 4. Mental Model Footnote */}
                  <div className="flex flex-col gap-1 border-t border-rule/70 pt-4 sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="shrink-0 font-mono text-[10.5px] font-medium tracking-[0.12em] text-muted uppercase">
                      MENTAL MODEL
                    </span>
                    <p className="min-w-0 text-[13.5px] leading-[1.68] text-muted">
                      {renderRichInline(item.mentalModel)}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Architecture Diagram */}
      <section id="architecture" className="scroll-mt-32">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
          03 · Architecture Diagram
        </p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
          아키텍처 구조도
        </h2>

        <figure className="mt-5 overflow-hidden rounded-[2px] border border-rule bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-cover/70 px-4 py-2 font-mono text-[11px] text-muted">
            <span className="tracking-[0.08em] uppercase">
              ARCHITECTURE DIAGRAM · CLICK TO ENLARGE
            </span>
            <span className="inline-flex items-center gap-1 text-ink no-print">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>확대 보기</span>
            </span>
          </div>

          <button
            ref={diagramTriggerRef}
            type="button"
            onClick={() => setIsDiagramOpen(true)}
            aria-label={`${topic.title} 아키텍처 다이어그램 확대 보기`}
            className="block w-full cursor-zoom-in bg-surface p-4 text-left transition-colors duration-150 hover:bg-cover/25 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:p-6"
          >
            <img
              src={lightDiagramSrc}
              alt={diagramAlt}
              width={diagramMeta?.width}
              height={diagramMeta?.height}
              decoding="async"
              className="diagram-img-light mx-auto max-h-[680px] w-auto max-w-full object-contain"
            />
            <img
              src={darkDiagramSrc}
              alt={diagramAlt}
              width={diagramMeta?.width}
              height={diagramMeta?.height}
              decoding="async"
              className="diagram-img-dark mx-auto max-h-[680px] w-auto max-w-full object-contain"
            />
          </button>

          <figcaption className="border-t border-rule bg-cover/35 px-4 py-3 text-[13.5px] leading-[1.7] text-body sm:px-5">
            {renderRichInline(topic.diagramCaption)}
          </figcaption>
        </figure>
      </section>

      {/* 4. Scenario -> AWS Service Decision Matrix */}
      <section id="decision-matrix" className="scroll-mt-32">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              04 · Decision Matrix
            </p>
            <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
              시나리오 → AWS 서비스 · 기법 선택 매트릭스
            </h2>
          </div>
          <span className="font-mono text-[11px] text-muted">
            {topic.decisionMatrix.length} scenarios
          </span>
        </div>

        {/* Mobile Stacked Cards */}
        <dl className="mt-4 divide-y divide-rule rounded-[2px] border border-rule bg-surface sm:hidden">
          {topic.decisionMatrix.map((row, idx) => (
            <div key={idx} className="space-y-2 p-4">
              <dt className="text-[14px] font-semibold leading-snug text-ink">
                {renderRichInline(row.scenario)}
              </dt>
              <dd className="rounded-[2px] border border-rule bg-accent-soft px-2.5 py-1.5 text-[13px] font-semibold text-accent">
                {renderRichInline(row.choice)}
              </dd>
              <dd className="text-[13.5px] leading-[1.6] text-body">
                <span className="mr-1.5 font-mono text-[10.5px] font-semibold text-muted uppercase">
                  WHY
                </span>
                {renderRichInline(row.why)}
              </dd>
              <dd className="text-[13px] leading-[1.6] text-muted">
                <span className="mr-1.5 font-mono text-[10.5px] font-semibold text-warn uppercase">
                  DISTRACTOR
                </span>
                {renderRichInline(row.distractor)}
              </dd>
            </div>
          ))}
        </dl>

        {/* Desktop Hairline Table */}
        <div className="mt-4 hidden overflow-x-auto rounded-[2px] border border-rule bg-surface sm:block">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-rule bg-cover/60 font-mono text-[10.5px] tracking-[0.06em] text-muted uppercase">
                <th className="w-[28%] px-4 py-2.5 font-medium">시나리오</th>
                <th className="w-[22%] px-4 py-2.5 font-medium">권장 선택</th>
                <th className="w-[26%] px-4 py-2.5 font-medium">선정 근거</th>
                <th className="w-[24%] px-4 py-2.5 font-medium">
                  오답 선지 구분
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule/80">
              {topic.decisionMatrix.map((row, idx) => (
                <tr key={idx} className="align-top">
                  <td className="px-4 py-3 font-medium leading-[1.6] text-ink">
                    {renderRichInline(row.scenario)}
                  </td>
                  <td className="px-4 py-3 font-semibold leading-[1.55] text-accent">
                    {renderRichInline(row.choice)}
                  </td>
                  <td className="px-4 py-3 leading-[1.62] text-body">
                    {renderRichInline(row.why)}
                  </td>
                  <td className="px-4 py-3 leading-[1.62] text-muted">
                    {renderRichInline(row.distractor)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Interactive Practice Questions */}
      <section id="practice" className="scroll-mt-32">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              05 · Original Practice Questions
            </p>
            <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
              인터랙티브 연습문항 ({totalQuestions})
            </h2>
            <p className="mt-1 text-[13.5px] text-muted">
              AIF-C01 출제 도메인을 바탕으로 자체 제작한 확인 문항입니다. 선택
              후 <strong className="text-ink">정답 확인</strong>을 눌러 즉시
              채점하세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[12px] text-ink tabular-nums">
              채점 {gradedCount} / {totalQuestions}
              <span className="mx-2 text-rule-strong">·</span>
              정답{" "}
              <span className="font-semibold text-accent">
                {correctCount}
              </span>{" "}
              / {totalQuestions}
            </div>

            {gradedCount > 0 ||
            Object.keys(selectedByQuestion).length > 0 ? (
              <button
                type="button"
                onClick={handleResetAllQuestions}
                className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-rule bg-canvas px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-rule-strong hover:text-ink no-print"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>전체 초기화</span>
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-5 grid gap-5">
          {topic.practiceQuestions.map((question, qIndex) => {
            const selected = selectedByQuestion[question.id] ?? [];
            const isRevealed = Boolean(revealedByQuestion[question.id]);
            const isCorrect = isRevealed && isQuestionCorrect(question, selected);
            const answerSet = new Set(question.answerIndices);
            const selectedSet = new Set(selected);

            return (
              <article
                key={question.id}
                className="b-card overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-cover/45 px-5 py-3 sm:px-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="font-semibold text-ink tabular-nums">
                      Q{String(qIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-[2px] border border-rule bg-surface px-1.5 py-0.5 text-muted">
                      {question.type === "multi"
                        ? `복수 선택 (${question.answerIndices.length}개)`
                        : "단일 선택"}
                    </span>
                  </div>

                  {isRevealed ? (
                    <span
                      className={
                        isCorrect
                          ? "rounded-[2px] border border-accent bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-accent"
                          : "rounded-[2px] border border-warn bg-warn-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-warn"
                      }
                    >
                      {isCorrect ? "정답" : "오답"}
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      선택 {selected.length}개
                    </span>
                  )}
                </div>

                <div className="space-y-4 px-5 py-5 sm:px-6">
                  <p className="text-[15px] font-semibold leading-[1.68] text-ink">
                    {renderRichInline(question.prompt)}
                  </p>

                  <div
                    role={question.type === "single" ? "radiogroup" : "group"}
                    aria-label={`문항 ${qIndex + 1} 선택지`}
                    className="grid gap-2"
                  >
                    {question.options.map((option, optIndex) => {
                      const isSelected = selectedSet.has(optIndex);
                      const isAnswer = answerSet.has(optIndex);
                      const letter =
                        OPTION_LETTERS[optIndex] ?? String(optIndex + 1);

                      let containerClass =
                        "border-rule bg-canvas text-body hover:border-rule-strong hover:bg-cover";
                      let statusLabel: string | null = null;
                      let badgeClass =
                        "border-rule bg-surface text-muted";

                      if (!isRevealed && isSelected) {
                        containerClass =
                          "border-rule-strong bg-cover text-ink";
                        badgeClass =
                          "border-rule-strong bg-ink text-canvas";
                      } else if (isRevealed) {
                        if (isAnswer) {
                          containerClass =
                            "border-accent bg-accent-soft text-ink";
                          badgeClass =
                            "border-accent bg-accent text-canvas";
                          statusLabel = isSelected ? "정답" : "정답 선지";
                        } else if (isSelected && !isAnswer) {
                          containerClass =
                            "border-warn bg-warn-soft text-ink";
                          badgeClass =
                            "border-warn bg-warn text-canvas";
                          statusLabel = "선택 · 오답";
                        } else {
                          containerClass =
                            "border-rule bg-surface text-muted opacity-75";
                        }
                      }

                      return (
                        <button
                          key={optIndex}
                          type="button"
                          disabled={isRevealed}
                          role={
                            question.type === "single" ? "radio" : "checkbox"
                          }
                          aria-checked={isSelected}
                          onClick={() => handleToggleOption(question, optIndex)}
                          className={`flex w-full items-start gap-3 rounded-[2px] border px-3.5 py-3 text-left text-[14px] leading-[1.6] transition-colors duration-150 disabled:cursor-default ${
                            !isRevealed ? "cursor-pointer" : ""
                          } ${containerClass}`}
                        >
                          <span
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border font-mono text-[11px] font-semibold ${badgeClass}`}
                          >
                            {letter}
                          </span>
                          <span className="min-w-0 flex-1">
                            {renderRichInline(option)}
                          </span>
                          {statusLabel ? (
                            <span
                              className={
                                isAnswer
                                  ? "shrink-0 font-mono text-[10.5px] font-semibold text-accent"
                                  : "shrink-0 font-mono text-[10.5px] font-semibold text-warn"
                              }
                            >
                              {statusLabel}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1 no-print">
                    {!isRevealed ? (
                      <button
                        type="button"
                        disabled={selected.length === 0}
                        onClick={() => handleCheckAnswer(question.id)}
                        className="b-btn-primary inline-flex cursor-pointer items-center px-3.5 py-1.5 font-mono text-[12px] font-semibold disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        정답 확인
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleResetQuestion(question.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[11.5px] text-ink transition-colors hover:border-rule-strong hover:bg-cover"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        <span>다시 풀기</span>
                      </button>
                    )}

                    {!isRevealed && selected.length === 0 ? (
                      <span className="font-mono text-[11px] text-muted">
                        보기를 먼저 선택하세요.
                      </span>
                    ) : null}
                  </div>

                  {isRevealed ? (
                    <div
                      className={
                        isCorrect
                          ? "rounded-[2px] border border-accent bg-accent-soft/50 px-4 py-3 text-[13.5px] leading-[1.68] text-body"
                          : "rounded-[2px] border border-warn bg-warn-soft/60 px-4 py-3 text-[13.5px] leading-[1.68] text-body"
                      }
                    >
                      <p className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-ink uppercase">
                        정답 해설 ·{" "}
                        {question.answerIndices
                          .map((i) => OPTION_LETTERS[i] ?? String(i + 1))
                          .join(", ")}
                      </p>
                      <p className="mt-1">
                        {renderRichInline(question.explanation)}
                      </p>
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. Exam Traps + Self-Check Checklist + Official AWS Docs */}
      <div id="review" className="scroll-mt-32 space-y-12">
        {/* 6-1. TRAP / WHY / FIX */}
        <section id="traps" className="scroll-mt-32">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-warn uppercase">
            06 · Common Exam Traps
          </p>
          <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
            AIF-C01 자주 틀리는 함정 ({topic.examTraps.length})
          </h2>

          <div className="mt-5 grid gap-4">
            {topic.examTraps.map((item, index) => (
              <article
                key={index}
                className="callout-b callout-warn overflow-hidden"
              >
                <div className="grid gap-1.5 bg-cover/35 px-5 py-3.5 sm:grid-cols-[76px_1fr] sm:items-baseline sm:gap-4 sm:px-6">
                  <span className="inline-flex w-fit shrink-0 items-center rounded-[2px] border border-rule bg-surface px-2 py-0.5 font-mono text-[10.5px] font-semibold text-warn tabular-nums">
                    TRAP {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[15px] font-semibold leading-snug text-ink sm:text-[15.5px]">
                    {renderRichInline(item.trap)}
                  </h3>
                </div>

                <dl className="divide-y divide-rule/70 border-t border-rule text-[14px] leading-[1.68]">
                  <div className="grid gap-1 px-5 py-3 sm:grid-cols-[76px_1fr] sm:items-baseline sm:gap-4 sm:px-6">
                    <dt className="font-mono text-[11px] font-semibold tracking-[0.08em] text-warn uppercase">
                      WHY
                    </dt>
                    <dd className="text-body">
                      {renderRichInline(item.reason)}
                    </dd>
                  </div>
                  <div className="grid gap-1 px-5 py-3 sm:grid-cols-[76px_1fr] sm:items-baseline sm:gap-4 sm:px-6">
                    <dt className="font-mono text-[11px] font-semibold tracking-[0.08em] text-accent uppercase">
                      FIX
                    </dt>
                    <dd className="font-medium text-ink">
                      {renderRichInline(item.fix)}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        {/* 6-2. Study Checklist (localStorage persisted) */}
        <section id="checklist" className="b-card scroll-mt-32 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                Self-Check Progress
              </p>
              <h2 className="mt-1 text-[23px] font-bold tracking-tight text-ink">
                학습 완료 체크리스트
              </h2>
              <p className="mt-1 text-[13.5px] text-muted">
                체크 상태는 이 브라우저에 자동 저장됩니다. (키:{" "}
                <code className="rounded-[2px] border border-rule bg-cover px-1 py-0.5 font-mono text-[11px] text-ink">
                  {storageKey}
                </code>
                )
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="font-mono text-[13px] font-semibold text-ink tabular-nums">
                  {hydrated
                    ? `${completedCount} / ${totalChecklist} 완료`
                    : `— / ${totalChecklist} 완료`}
                </p>
                <div
                  className="mt-1 h-1.5 w-24 overflow-hidden rounded-[1px] border border-rule bg-cover"
                  aria-hidden="true"
                >
                  {hydrated ? (
                    <div
                      className="h-full bg-ink"
                      style={{ width: `${checklistPct}%` }}
                    />
                  ) : null}
                </div>
              </div>

              {hydrated && completedCount > 0 ? (
                <button
                  type="button"
                  onClick={handleResetChecklist}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-rule-strong hover:text-ink no-print"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>초기화</span>
                </button>
              ) : null}
            </div>
          </div>

          <ul className="mt-4 space-y-2.5">
            {topic.studyChecklist.map((label, index) => {
              const isChecked = hydrated && checkedSet.has(index);
              return (
                <li key={index}>
                  <label
                    className={
                      isChecked
                        ? "flex cursor-pointer items-start gap-3 rounded-[2px] border border-rule-strong bg-cover px-3.5 py-3 transition-colors duration-150"
                        : "flex cursor-pointer items-start gap-3 rounded-[2px] border border-rule bg-canvas px-3.5 py-3 transition-colors duration-150 hover:border-rule-strong hover:bg-cover"
                    }
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleChecklist(index)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={
                        isChecked
                          ? "mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[2px] border border-rule-strong bg-ink text-canvas"
                          : "mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[2px] border border-muted/70 bg-surface"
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
                      {renderRichInline(label)}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 6-3. Official AWS Docs References */}
        <section id="docs" className="scroll-mt-32">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
            Official AWS References
          </p>
          <h2 className="mt-1 text-[23px] font-bold tracking-tight text-ink">
            공식 AWS 문서 레퍼런스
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
                      {renderRichInline(doc.label)}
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
      </div>

      {/* Prev / Next Topic Navigation */}
      <nav
        aria-label="이전 및 다음 발행 토픽"
        className="grid gap-4 border-t border-rule pt-8 sm:grid-cols-2"
      >
        {prevTopic ? (
          <Link
            href={`/aws-ai/${prevTopic.slug}`}
            className="b-card b-card-interactive group flex flex-col justify-between p-5 no-underline"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>이전 노트 ({prevTopic.code})</span>
            </span>
            <span className="mt-2 text-[15.5px] font-bold text-ink group-hover:text-accent">
              {prevTopic.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/aws-ai"
            className="b-card b-card-interactive group flex flex-col justify-between p-5 no-underline"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>허브로 돌아가기</span>
            </span>
            <span className="mt-2 text-[15px] font-medium text-muted group-hover:text-accent">
              AWS AI Practitioner 전체 18편 목차 보기
            </span>
          </Link>
        )}

        {nextTopic ? (
          <Link
            href={`/aws-ai/${nextTopic.slug}`}
            className="b-card b-card-interactive group flex flex-col justify-between p-5 text-left no-underline sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
              <span>다음 노트 ({nextTopic.code})</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 text-[15.5px] font-bold text-ink group-hover:text-accent">
              {nextTopic.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/aws-ai"
            className="b-card b-card-interactive group flex flex-col justify-between p-5 no-underline sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
              <span>목록으로 이동</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 text-[15px] font-medium text-muted group-hover:text-accent">
              전체 5개 도메인 로드맵 보기
            </span>
          </Link>
        )}
      </nav>

      {/* Architecture Diagram Lightbox Modal */}
      {isDiagramOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${topic.title} 아키텍처 다이어그램 확대 보기`}
          onClick={handleCloseDiagram}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6 no-print"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-[1280px] flex-col overflow-hidden rounded-[2px] border border-rule-strong bg-surface"
          >
            <div className="flex items-center justify-between gap-4 border-b border-rule bg-cover/75 px-4 py-2.5 sm:px-5">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-muted uppercase">
                  Architecture Diagram
                </p>
                <p className="truncate text-[14px] font-semibold text-ink">
                  {topic.title}
                </p>
              </div>
              <button
                ref={modalCloseRef}
                type="button"
                onClick={handleCloseDiagram}
                aria-label="다이어그램 확대 보기 닫기"
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] border border-rule bg-surface px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-rule-strong hover:bg-cover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="hidden sm:inline">ESC · 닫기</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-auto bg-surface p-4 sm:p-6">
              <img
                src={lightDiagramSrc}
                alt={diagramAlt}
                width={diagramMeta?.width}
                height={diagramMeta?.height}
                className="diagram-img-light mx-auto h-auto w-auto max-w-full"
              />
              <img
                src={darkDiagramSrc}
                alt={diagramAlt}
                width={diagramMeta?.width}
                height={diagramMeta?.height}
                className="diagram-img-dark mx-auto h-auto w-auto max-w-full"
              />
            </div>

            <div className="border-t border-rule bg-cover/35 px-4 py-2.5 text-[13px] leading-[1.6] text-body sm:px-5">
              {renderRichInline(topic.diagramCaption)}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
