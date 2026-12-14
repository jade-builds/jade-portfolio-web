"use client";

import {
  toggleQuestionBookmarked,
  toggleQuestionReviewed,
} from "@/app/(private)/workspace/interview/actions";
import type { InterviewFollowUpItem } from "@/db/schema";
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  CircleCheck,
  Printer,
  RotateCcw,
  Search,
} from "lucide-react";
import { useEffect, useMemo, useState, useTransition } from "react";

export interface InterviewSetView {
  id: string;
  dateKst: string;
  projectId: string;
  projectTitle: string;
  summary: string;
}

export interface InterviewProjectOption {
  id: string;
  label: string;
}

export interface InterviewQuestionView {
  id: string;
  setId: string;
  dateKst: string;
  projectTitle: string;
  orderIndex: number;
  projectId: string;
  question: string;
  spokenSummary: string;
  deepDiveMd: string;
  deepDiveHtml: string;
  followUps: InterviewFollowUpItem[];
  tags: string[];
  isReviewed: boolean;
  isBookmarked: boolean;
  reviewedAt: string | null;
}

type ReviewFilter = "all" | "unreviewed" | "reviewed" | "bookmarked";

interface InterviewClientProps {
  sets: InterviewSetView[];
  initialQuestions: InterviewQuestionView[];
  projectOptions: InterviewProjectOption[];
  initialDate?: string;
  initialProject?: string;
}

export function InterviewClient({
  sets,
  initialQuestions,
  projectOptions,
  initialDate = "",
  initialProject = "",
}: InterviewClientProps) {
  const [questions, setQuestions] =
    useState<InterviewQuestionView[]>(initialQuestions);
  const [selectedProject, setSelectedProject] = useState<string>(() => {
    if (initialProject && projectOptions.some((p) => p.id === initialProject)) {
      return initialProject;
    }
    return "all";
  });
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    if (initialDate && sets.some((s) => s.dateKst === initialDate)) {
      return initialDate;
    }
    return "all";
  });
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    const firstId = initialQuestions[0]?.id;
    return firstId ? new Set([firstId]) : new Set();
  });
  const [actionError, setActionError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  useEffect(() => {
    setQuestions(initialQuestions);
  }, [initialQuestions]);

  const dateOptions = useMemo(() => {
    const seen = new Map<string, string>();
    for (const s of sets) {
      if (!seen.has(s.dateKst)) {
        seen.set(s.dateKst, s.projectTitle);
      }
    }
    return Array.from(seen.entries()).map(([dateKst, projectTitle]) => ({
      dateKst,
      projectTitle,
    }));
  }, [sets]);

  const stats = useMemo(() => {
    const total = questions.length;
    const reviewed = questions.filter((q) => q.isReviewed).length;
    const unreviewed = total - reviewed;
    const bookmarked = questions.filter((q) => q.isBookmarked).length;
    return { total, reviewed, unreviewed, bookmarked };
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase();
    return questions.filter((q) => {
      if (selectedProject !== "all" && q.projectId !== selectedProject) {
        return false;
      }
      if (selectedDate !== "all" && q.dateKst !== selectedDate) {
        return false;
      }
      if (reviewFilter === "unreviewed" && q.isReviewed) return false;
      if (reviewFilter === "reviewed" && !q.isReviewed) return false;
      if (reviewFilter === "bookmarked" && !q.isBookmarked) return false;

      if (kw) {
        const haystack = [
          q.question,
          q.spokenSummary,
          q.deepDiveMd,
          q.projectTitle,
          q.dateKst,
          ...q.tags,
          ...q.followUps.map((f) => `${f.question} ${f.keyPoint}`),
        ]
          .join("\n")
          .toLowerCase();
        if (!haystack.includes(kw)) return false;
      }

      return true;
    });
  }, [questions, selectedProject, selectedDate, reviewFilter, searchQuery]);

  function toggleExpanded(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function expandAllFiltered() {
    setExpandedIds(new Set(filteredQuestions.map((q) => q.id)));
  }

  function collapseAll() {
    setExpandedIds(new Set());
  }

  function handleResetFilters() {
    setSelectedProject("all");
    setSelectedDate("all");
    setReviewFilter("all");
    setSearchQuery("");
  }

  function handleToggleReviewed(question: InterviewQuestionView) {
    const nextVal = !question.isReviewed;
    const prevVal = question.isReviewed;
    const prevReviewedAt = question.reviewedAt;

    setActionError(null);
    setQuestions((prev) =>
      prev.map((item) =>
        item.id === question.id
          ? {
              ...item,
              isReviewed: nextVal,
              reviewedAt: nextVal ? new Date().toISOString() : null,
            }
          : item,
      ),
    );

    startTransition(async () => {
      const result = await toggleQuestionReviewed(question.id, nextVal);
      if (!result.ok) {
        setQuestions((prev) =>
          prev.map((item) =>
            item.id === question.id
              ? { ...item, isReviewed: prevVal, reviewedAt: prevReviewedAt }
              : item,
          ),
        );
        setActionError(result.error);
      } else {
        setQuestions((prev) =>
          prev.map((item) =>
            item.id === question.id
              ? {
                  ...item,
                  isReviewed: result.isReviewed,
                  reviewedAt: result.reviewedAt,
                }
              : item,
          ),
        );
      }
    });
  }

  function handleToggleBookmarked(question: InterviewQuestionView) {
    const nextVal = !question.isBookmarked;
    const prevVal = question.isBookmarked;

    setActionError(null);
    setQuestions((prev) =>
      prev.map((item) =>
        item.id === question.id ? { ...item, isBookmarked: nextVal } : item,
      ),
    );

    startTransition(async () => {
      const result = await toggleQuestionBookmarked(question.id, nextVal);
      if (!result.ok) {
        setQuestions((prev) =>
          prev.map((item) =>
            item.id === question.id
              ? { ...item, isBookmarked: prevVal }
              : item,
          ),
        );
        setActionError(result.error);
      }
    });
  }

  function handleProseClick(event: React.MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement | null;
    const copyButton = target?.closest<HTMLButtonElement>(
      "button[data-code-copy='true']",
    );
    if (!copyButton) return;

    const codeBlock = copyButton.closest(".code-block");
    const pre = codeBlock?.querySelector("pre");
    const codeText = pre?.textContent ?? "";
    if (!codeText) return;

    void navigator.clipboard?.writeText(codeText).then(() => {
      const original = copyButton.textContent;
      copyButton.textContent = "Copied";
      window.setTimeout(() => {
        copyButton.textContent = original || "Copy";
      }, 1400);
    });
  }

  if (questions.length === 0) {
    return (
      <section className="border border-rule bg-surface p-8">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          Empty State
        </p>
        <h2 className="mt-2 text-lg font-semibold text-ink">
          아직 적재된 면접 질문 세트가 없습니다.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Career-OS의 <code className="font-mono text-xs">daily-interview-cs</code>{" "}
          파이프라인 또는{" "}
          <code className="font-mono text-xs">POST /api/ingest/daily</code>{" "}
          엔드를 통해 일일 CS 딥다이브와 예상 면접 문항을 적재하면 이 화면에
          자동으로 표시됩니다.
        </p>
      </section>
    );
  }

  const filterChips: Array<{
    key: ReviewFilter;
    label: string;
    count: number;
  }> = [
    { key: "all", label: "전체", count: stats.total },
    { key: "unreviewed", label: "미복습", count: stats.unreviewed },
    { key: "reviewed", label: "복습 완료", count: stats.reviewed },
    { key: "bookmarked", label: "북마크", count: stats.bookmarked },
  ];

  return (
    <div className="space-y-6">
      {/* Summary & Controls (Hidden in Print) */}
      <section
        data-print-hide="true"
        className="no-print space-y-4 border border-rule bg-surface p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {filterChips.map((chip) => {
              const active = reviewFilter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setReviewFilter(chip.key)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-rule bg-canvas text-muted hover:text-ink"
                  }`}
                >
                  <span>{chip.label}</span>
                  <span className="font-mono tabular-nums">({chip.count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={expandAllFiltered}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-canvas px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-ink/40"
            >
              <ChevronsUpDown className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              <span>전체 펼치기</span>
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-canvas px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-ink/40"
            >
              <span>전체 접기</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-accent bg-accent px-3 py-1.5 font-mono text-xs text-canvas transition-opacity hover:opacity-90"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>인쇄</span>
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label
              htmlFor="interview-project-filter"
              className="mb-1 block font-mono text-xs text-muted"
            >
              프로젝트 (실무 10선)
            </label>
            <select
              id="interview-project-filter"
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full border border-rule bg-canvas px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            >
              <option value="all">전체 프로젝트 (All)</option>
              {projectOptions.map((proj) => (
                <option key={proj.id} value={proj.id}>
                  {proj.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="interview-date-filter"
              className="mb-1 block font-mono text-xs text-muted"
            >
              일자 선택 (KST)
            </label>
            <select
              id="interview-date-filter"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full border border-rule bg-canvas px-3 py-2 font-mono text-sm text-ink focus:border-accent focus:outline-none"
            >
              <option value="all">전체 날짜 ({dateOptions.length}일)</option>
              {dateOptions.map((opt) => (
                <option key={opt.dateKst} value={opt.dateKst}>
                  {opt.dateKst} — {opt.projectTitle}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="interview-keyword-search"
              className="mb-1 block font-mono text-xs text-muted"
            >
              실시간 키워드 검색
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="interview-keyword-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="질문 · 원리 · 꼬리질문 · 태그 검색"
                className="w-full border border-rule bg-canvas py-2 pr-3 pl-9 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        </div>

        {(selectedProject !== "all" ||
          selectedDate !== "all" ||
          reviewFilter !== "all" ||
          searchQuery.trim() !== "") && (
          <div className="flex items-center justify-between border-t border-rule pt-3 text-xs text-muted">
            <span className="font-mono tabular-nums">
              필터 결과: {filteredQuestions.length} / {questions.length}문항
            </span>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-accent hover:underline"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>필터 초기화</span>
            </button>
          </div>
        )}
      </section>

      {actionError && (
        <div
          role="alert"
          className="no-print border border-warn/40 bg-surface p-3 text-sm text-warn"
        >
          {actionError}
        </div>
      )}

      {/* Question List */}
      {filteredQuestions.length === 0 ? (
        <div className="border border-rule bg-surface p-8 text-center">
          <p className="text-sm text-muted">
            조건에 일치하는 면접 질문이 없습니다.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-3 inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-canvas px-3 py-1.5 font-mono text-xs text-ink hover:border-accent"
          >
            전체 문항 보기
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q) => {
            const isExpanded = expandedIds.has(q.id);
            return (
              <article
                key={q.id}
                className="border border-rule bg-canvas transition-colors"
              >
                {/* Accordion Header */}
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpanded(q.id)}
                    className="flex flex-1 cursor-pointer items-start gap-3 text-left"
                  >
                    <span className="mt-0.5 shrink-0 border border-rule bg-surface px-2 py-0.5 font-mono text-xs font-medium text-ink tabular-nums">
                      Q{q.orderIndex}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted tabular-nums">
                        {q.dateKst && <span>{q.dateKst}</span>}
                        <span>·</span>
                        <span className="text-ink/80">{q.projectTitle}</span>
                        {q.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="border border-rule bg-surface px-1.5 py-0.5 text-[11px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h2 className="mt-2 text-base font-semibold leading-snug text-ink sm:text-lg">
                        {q.question}
                      </h2>
                    </div>

                    <span className="no-print mt-1 shrink-0 text-muted">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {/* Action Toggles */}
                  <div
                    data-print-hide="true"
                    className="no-print flex shrink-0 items-center gap-2 sm:pl-3"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleBookmarked(q)}
                      aria-pressed={q.isBookmarked}
                      className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                        q.isBookmarked
                          ? "border-warn bg-surface text-warn"
                          : "border-rule bg-canvas text-muted hover:text-ink"
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${q.isBookmarked ? "fill-current" : ""}`}
                        aria-hidden="true"
                      />
                      <span>북마크</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleReviewed(q)}
                      aria-pressed={q.isReviewed}
                      className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                        q.isReviewed
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-rule bg-canvas text-muted hover:text-ink"
                      }`}
                    >
                      <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{q.isReviewed ? "복습 완료" : "복습 체크"}</span>
                    </button>
                  </div>
                </div>

                {/* Hybrid 3-Tier Body (always in DOM for @media print auto-expansion) */}
                <div
                  data-accordion-content="true"
                  className={
                    isExpanded
                      ? "block border-t border-rule px-5 py-6"
                      : "hidden border-t border-rule px-5 py-6"
                  }
                >
                  <div className="space-y-6">
                    {/* Tier 1: 1분 구술 핵심 답변 */}
                    <section className="border border-rule bg-surface p-4 sm:p-5">
                      <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
                        01 · 1분 구술 핵심 답변
                      </p>
                      <p className="mt-2.5 whitespace-pre-line text-[15px] leading-relaxed text-ink">
                        {q.spokenSummary}
                      </p>
                    </section>

                    {/* Tier 2: 개념 · 원리 · 비교표 · 내 경험 연결 */}
                    <section>
                      <p className="mb-3 font-mono text-xs font-medium tracking-widest text-muted uppercase">
                        02 · 개념 · 원리 · 비교표 · 내 경험 연결
                      </p>
                      <div
                        onClick={handleProseClick}
                        className="editorial-prose max-w-none"
                        dangerouslySetInnerHTML={{ __html: q.deepDiveHtml }}
                      />
                    </section>

                    {/* Tier 3: 예상 꼬리질문 */}
                    {q.followUps.length > 0 && (
                      <section className="border-t border-rule pt-5">
                        <p className="font-mono text-xs font-medium tracking-widest text-warn uppercase">
                          03 · 예상 꼬리질문 ({q.followUps.length})
                        </p>
                        <ul className="mt-3 space-y-3">
                          {q.followUps.map((fu, idx) => (
                            <li
                              key={`${q.id}-fu-${idx}`}
                              className="border border-rule bg-surface p-4"
                            >
                              <p className="text-sm font-semibold text-ink">
                                <span className="mr-2 font-mono text-xs text-warn">
                                  F{idx + 1}.
                                </span>
                                {fu.question}
                              </p>
                              {fu.keyPoint && (
                                <p className="mt-2 text-sm leading-relaxed text-muted">
                                  <span className="mr-1.5 font-mono text-xs text-accent">
                                    핵심 논리:
                                  </span>
                                  {fu.keyPoint}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
