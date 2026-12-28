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
import { CodeCopyEnhancer } from "@/components/public/CodeCopyEnhancer";
import { StudyProgressToggle } from "@/components/public/StudyProgressToggle";
import { KubernetesAnimatedDiagram } from "@/components/public/diagrams/KubernetesAnimatedDiagram";
import type {
  K8sTopicCatalogItem,
  K8sTopicDetail,
} from "@/content/kubernetes/types";

export interface K8sDiagramMeta {
  width: number;
  height: number;
  light: string;
  dark: string;
}

interface KubernetesDetailClientProps {
  topic: K8sTopicDetail;
  diagramMeta: K8sDiagramMeta | null;
  snippetHtmlById: Record<string, string>;
  prevTopic: K8sTopicCatalogItem | null;
  nextTopic: K8sTopicCatalogItem | null;
}

const SECTION_LINKS = [
  { id: "summary", label: "01 1분 요약" },
  { id: "deep-dive", label: "02 핵심 개념" },
  { id: "architecture", label: "03 구조도 · 요약" },
  { id: "cheatsheet", label: "04 치트시트" },
  { id: "traps", label: "05 시험 함정" },
  { id: "checklist", label: "06 체크리스트" },
  { id: "docs", label: "07 공식 문서" },
] as const;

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

function stripStepPrefix(text: string): string {
  return text.replace(/^\s*\d+단계\s*[—:-]\s*/, "");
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

function splitSummarySentences(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  const sentences: string[] = [];
  let inBacktick = false;
  let start = 0;

  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === "`") {
      inBacktick = !inBacktick;
      continue;
    }
    if (inBacktick) continue;
    if (ch === "." || ch === "!" || ch === "?") {
      const next = trimmed[i + 1];
      if (next === " " || next === "\n") {
        const chunk = trimmed.slice(start, i + 1).trim();
        if (chunk.length >= 8) {
          sentences.push(chunk);
          start = i + 1;
          while (start < trimmed.length && /\s/.test(trimmed[start])) {
            start += 1;
          }
          i = start - 1;
        }
      }
    }
  }

  const tail = trimmed.slice(start).trim();
  if (tail) {
    sentences.push(tail);
  }

  if (sentences.length <= 4) return sentences;

  const grouped = sentences.slice(0, 3);
  grouped.push(sentences.slice(3).join(" "));
  return grouped;
}

function parseHowItWorksStep(raw: string): {
  title: string | null;
  actor: string | null;
  body: string;
} {
  const cleaned = stripStepPrefix(raw).trim();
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

function parseKeywordBullet(raw: string): {
  keyword: string;
  body: string;
} | null {
  const cleaned = raw.trim();
  const colonIdx = findTopLevelColon(cleaned);
  if (colonIdx <= 0) return null;

  const rawKeyword = cleaned.slice(0, colonIdx).trim();
  const body = cleaned.slice(colonIdx + 1).trim();
  const visibleKeyword = stripBackticks(rawKeyword).trim();

  if (
    !body ||
    !visibleKeyword ||
    visibleKeyword.length > 38 ||
    /https?:\/\//i.test(visibleKeyword) ||
    /\.\s/.test(visibleKeyword)
  ) {
    return null;
  }

  return { keyword: visibleKeyword, body };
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
  diagramMeta,
  snippetHtmlById,
  prevTopic,
  nextTopic,
}: KubernetesDetailClientProps) {
  const storageKey = `jade-k8s-checklist-${topic.slug}-v1`;
  const [checkedIndices, setCheckedIndices] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [expandedDeepDiveIds, setExpandedDeepDiveIds] = useState<string[]>(() =>
    topic.deepDiveConcepts[0] ? [topic.deepDiveConcepts[0].id] : [],
  );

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
    setActiveSectionId(SECTION_LINKS[0].id);
    setIsDiagramOpen(false);
  }, [topic.slug, topic.deepDiveConcepts]);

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
    setHydrated(true);
  }, [storageKey, topic.watchChecklist.length]);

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
    if (linkRect.left < containerRect.left || linkRect.right > containerRect.right) {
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

  const lightDiagramSrc =
    diagramMeta?.light ?? `/diagrams/k8s/${topic.slug}-light.png`;
  const darkDiagramSrc =
    diagramMeta?.dark ?? `/diagrams/k8s/${topic.slug}-dark.png`;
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
            domain="kubernetes"
            slug={topic.slug}
            className="shrink-0"
          />
        </div>
      </nav>

      {/* 1. 1-Minute Pre-Watch Summary */}
      <section id="summary" className="scroll-mt-32">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
          01 · 1-Minute Pre-Watch Summary
        </p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
          1분 예습 요약
        </h2>
        {topic.summaryPoints && topic.summaryPoints.length > 0 ? (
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
        ) : (
          <div className="b-card mt-4 overflow-hidden">
            {(() => {
              const sentences = splitSummarySentences(topic.preWatchSummary);
              if (sentences.length <= 1) {
                return (
                  <p className="p-5 text-[15px] leading-[1.72] text-body sm:p-6">
                    {renderRichInline(topic.preWatchSummary)}
                  </p>
                );
              }
              return (
                <ul className="divide-y divide-rule/70">
                  {sentences.map((sentence, index) => (
                    <li
                      key={index}
                      className="flex items-baseline gap-3 px-5 py-3.5 text-[14.5px] leading-[1.68] text-body sm:px-6"
                    >
                      <span className="w-5 shrink-0 font-mono text-[11px] font-semibold text-accent tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        {renderRichInline(sentence)}
                      </span>
                    </li>
                  ))}
                </ul>
              );
            })()}
          </div>
        )}
      </section>

      {/* 2. Core Concept Deep Dive */}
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
              각 개념을 왜 필요한가 · 동작 순서 · 단일 레퍼런스 표 · 기억용 비유의
              4단 흐름으로 차분히 익힙니다.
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
                                    {renderInlineCode(parsed.title, `ht-${stepIndex}`)}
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

                  {/* 3. Single Reference Table (Key Fields OR Comparison) */}
                  {keyFields ? (
                    <div className="space-y-2.5">
                      <p className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-muted uppercase">
                        핵심 설정 · 플래그
                      </p>

                      {/* Mobile Stacked View */}
                      <dl className="divide-y divide-rule border-y border-rule sm:hidden">
                        {keyFields.map((field) => (
                          <div key={field.name} className="space-y-1.5 py-3">
                            <dt className="font-mono text-[12.5px] font-semibold break-all text-ink">
                              {field.name}
                            </dt>
                            <dd className="text-[14px] leading-[1.68] text-body">
                              {renderRichInline(field.role)}
                            </dd>
                            {field.example ? (
                              <dd className="pt-0.5">
                                <code className="inline-block max-w-full rounded-[2px] border border-rule bg-cover/75 px-1.5 py-0.5 font-mono text-[11.5px] break-all text-ink">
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
                                필드 / 플래그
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
                                      <code className="inline-block max-w-full rounded-[2px] border border-rule bg-cover/75 px-1.5 py-0.5 break-all text-ink">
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

      {/* 3. Architecture Diagram & Core Summary */}
      <section id="architecture" className="scroll-mt-32">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
          03 · Architecture &amp; Core Summary
        </p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
          아키텍처 구조도 &amp; 핵심 요약
        </h2>

        <div className="mt-5">
          <KubernetesAnimatedDiagram topic={topic} />
        </div>

        <details className="group mt-4 rounded-[2px] border border-rule bg-surface">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-2.5 font-mono text-[11.5px] font-medium text-muted hover:bg-cover hover:text-ink">
            <span>정적 고해상도 PNG 다이어그램 보기 (클릭 시 확대 가능)</span>
            <ChevronDown className="h-4 w-4 transition-transform duration-150 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <figure className="overflow-hidden border-t border-rule bg-surface">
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
        </details>

        {topic.triageTable && topic.triageTable.length > 0 ? (
          <div className="mt-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-mono text-[11.5px] font-semibold tracking-[0.12em] text-muted uppercase">
                장애 증상 빠른 진단 매트릭스 ({topic.triageTable.length})
              </h3>
              <span className="font-mono text-[10.5px] text-muted">
                증상 → 발생 시점 → 1초 명령 → 핵심 원인
              </span>
            </div>

            {/* Mobile Stacked Cards */}
            <dl className="mt-3 divide-y divide-rule rounded-[2px] border border-rule bg-surface sm:hidden">
              {topic.triageTable.map((row, idx) => (
                <div key={`${row.symptom}-${idx}`} className="space-y-2 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="font-mono text-[12.5px] font-semibold text-warn">
                      {stripBackticks(row.symptom)}
                    </dt>
                    <span className="rounded-[2px] border border-rule bg-cover/75 px-1.5 py-0.5 font-mono text-[10.5px] text-muted">
                      {stripBackticks(row.stage)}
                    </span>
                  </div>
                  <dd>
                    <code className="inline-block max-w-full rounded-[2px] border border-rule bg-cover/75 px-2 py-1 font-mono text-[11.5px] break-all text-accent">
                      {stripBackticks(row.command)}
                    </code>
                  </dd>
                  <dd className="text-[13.5px] leading-[1.6] text-body">
                    {renderRichInline(row.cause)}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Desktop Hairline Table */}
            <div className="mt-3 hidden overflow-x-auto rounded-[2px] border border-rule bg-surface sm:block">
              <table className="w-full min-w-[600px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-rule bg-cover/60 font-mono text-[10.5px] tracking-[0.06em] text-muted uppercase">
                    <th className="w-[22%] px-4 py-2.5 font-medium">증상</th>
                    <th className="w-[18%] px-4 py-2.5 font-medium">발생 시점</th>
                    <th className="w-[28%] px-4 py-2.5 font-medium">
                      1초 진단 명령
                    </th>
                    <th className="px-4 py-2.5 font-medium">핵심 원인</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/80">
                  {topic.triageTable.map((row, idx) => (
                    <tr key={`${row.symptom}-${idx}`} className="align-top">
                      <td className="px-4 py-3 font-mono text-[12px] font-semibold text-warn">
                        {stripBackticks(row.symptom)}
                      </td>
                      <td className="px-4 py-3 text-[13px] text-muted">
                        {renderRichInline(row.stage)}
                      </td>
                      <td className="px-4 py-3">
                        <code className="inline-block max-w-full rounded-[2px] border border-rule bg-cover/75 px-1.5 py-0.5 font-mono text-[11.5px] break-all text-accent">
                          {stripBackticks(row.command)}
                        </code>
                      </td>
                      <td className="px-4 py-3 text-[13.5px] leading-[1.62] text-body">
                        {renderRichInline(row.cause)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        <div id="concepts" className="mt-7 scroll-mt-32">
          <h3 className="font-mono text-[11.5px] font-semibold tracking-[0.12em] text-muted uppercase">
            핵심 요약 카드 ({topic.coreConcepts.length})
          </h3>
          <div
            className={
              topic.coreConcepts.length === 3
                ? "mt-3 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                : "mt-3 grid gap-4 sm:grid-cols-2"
            }
          >
            {topic.coreConcepts.map((concept) => (
              <article
                key={concept.title}
                className="b-card flex h-full flex-col p-5"
              >
                <h4 className="text-[15.5px] font-semibold leading-snug tracking-tight text-ink">
                  {renderRichInline(concept.title)}
                </h4>
                <p className="mt-1.5 text-[13.5px] leading-[1.68] text-muted">
                  {renderRichInline(concept.summary)}
                </p>
                <ul className="mt-3.5 space-y-2.5 border-t border-rule pt-3.5 text-[13.5px] leading-[1.62] text-body">
                  {concept.bullets.map((bullet, bulletIndex) => {
                    const parsed = parseKeywordBullet(bullet);
                    if (parsed) {
                      return (
                        <li
                          key={bulletIndex}
                          className="flex flex-col items-start gap-1"
                        >
                          <span className="max-w-full rounded-[2px] border border-rule bg-cover/80 px-1.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                            {parsed.keyword}
                          </span>
                          <span className="min-w-0">
                            {renderRichInline(parsed.body)}
                          </span>
                        </li>
                      );
                    }
                    return (
                      <li key={bulletIndex} className="flex items-start gap-2">
                        <span
                          className="shrink-0 font-mono text-muted"
                          aria-hidden="true"
                        >
                          –
                        </span>
                        <span className="min-w-0">
                          {renderRichInline(bullet)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. YAML & kubectl Cheatsheet */}
      <section id="cheatsheet" className="scroll-mt-32">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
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
                    {renderRichInline(snippet.title)}
                  </h3>
                  <span className="rounded-[2px] border border-rule bg-surface px-2 py-0.5 font-mono text-[10.5px] tracking-wider text-muted uppercase">
                    {snippet.language}
                  </span>
                </div>
                <p className="mt-1 text-[14.5px] leading-relaxed text-muted">
                  {renderRichInline(snippet.description)}
                </p>
                {snippet.highlights && snippet.highlights.length > 0 ? (
                  <div className="mt-3">
                    <div className="rounded-t-[2px] border border-b-0 border-rule bg-cover/60 px-3.5 py-2.5 sm:px-4">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-muted uppercase">
                        Key Flags &amp; Parameters
                      </p>
                      <ul className="mt-2 grid gap-1.5 sm:grid-cols-1">
                        {snippet.highlights.map((hl, hlIndex) => (
                          <li
                            key={`${hl.token}-${hlIndex}`}
                            className="flex flex-col items-start gap-1 text-[12.5px] leading-[1.55] sm:flex-row sm:items-baseline sm:gap-2.5"
                          >
                            <code className="shrink-0 rounded-[2px] border border-rule bg-surface px-1.5 py-0.5 font-mono text-[11.5px] font-medium text-accent">
                              {hl.token}
                            </code>
                            <span className="min-w-0 text-body">
                              {renderRichInline(hl.note)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div
                      className="[&_.code-block]:my-0 [&_.code-block]:rounded-t-none"
                      dangerouslySetInnerHTML={{
                        __html: snippetHtmlById[snippet.id] ?? "",
                      }}
                    />
                  </div>
                ) : (
                  <div
                    className="-my-2"
                    dangerouslySetInnerHTML={{
                      __html: snippetHtmlById[snippet.id] ?? "",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </CodeCopyEnhancer>
      </section>

      {/* 5. CKAD Exam Traps */}
      <section id="traps" className="scroll-mt-32">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-warn uppercase">
          05 · Common Exam Traps
        </p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
          CKAD 시험에서 자주 틀리는 함정 ({topic.examTraps.length})
        </h2>

        <div className="mt-5 grid gap-4">
          {topic.examTraps.map((item, index) => (
            <article key={index} className="callout-b callout-warn overflow-hidden">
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
                  <dd className="text-body">{renderRichInline(item.reason)}</dd>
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

      {/* 6. Watch Checklist (localStorage persisted) */}
      <section id="checklist" className="b-card scroll-mt-32 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              06 · Self-Check Progress
            </p>
            <h2 className="mt-1 text-[23px] font-bold tracking-tight text-ink">
              영상 시청 전/후 체크리스트
            </h2>
            <p className="mt-1 text-[13.5px] text-muted">
              체크 상태는 이 브라우저에 저장됩니다. (키:{" "}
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
          {topic.watchChecklist.map((label, index) => {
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
                    onChange={() => handleToggle(index)}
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

      {/* 7. Official Docs References */}
      <section id="docs" className="scroll-mt-32">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
          07 · Official References
        </p>
        <h2 className="mt-1 text-[23px] font-bold tracking-tight text-ink">
          공식 kubernetes.io/docs 레퍼런스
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
            <span className="mt-2 text-[15.5px] font-bold text-ink group-hover:text-accent">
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
            <span className="mt-2 text-[15px] font-medium text-muted group-hover:text-accent">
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
            <span className="mt-2 text-[15.5px] font-bold text-ink group-hover:text-accent">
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
            <span className="mt-2 text-[15px] font-medium text-muted group-hover:text-accent">
              전체 10개 섹션 로드맵 보기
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
