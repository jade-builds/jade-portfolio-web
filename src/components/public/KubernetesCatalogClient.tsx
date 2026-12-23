"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { Fragment, useMemo, useState, type ReactNode } from "react";
import { useStudyProgress } from "@/lib/use-study-progress";
import type {
  K8sSection,
  K8sSectionId,
  K8sStats,
  K8sTopicCatalogItem,
  K8sTopicStatus,
} from "@/content/kubernetes/types";

interface KubernetesCatalogClientProps {
  sections: readonly K8sSection[];
  catalog: readonly K8sTopicCatalogItem[];
  stats: K8sStats;
  deepDiveCountBySlug?: Record<string, number>;
}

type SectionFilter = "all" | K8sSectionId;
type StatusFilter = "all" | K8sTopicStatus;
type CompletionFilter = "all" | "completed" | "incomplete";

const COMPACT_CKAD_WEIGHT_BY_SECTION: Partial<Record<K8sSectionId, string>> = {
  "core-concepts": "공통 기반",
  configuration: "CKAD 25%",
  "multi-container-pods": "CKAD 20%",
  observability: "CKAD 15%",
  "pod-design": "20% · 20%",
  "services-networking": "CKAD 20%",
  "state-persistence": "CKAD 20%",
  "security-rbac": "CKAD 25%",
  "crd-helm-kustomize": "20% · 25%",
  "exam-strategy": "실전 통합",
};

function getCompactCkadWeight(section: K8sSection): string {
  const mapped = COMPACT_CKAD_WEIGHT_BY_SECTION[section.id];
  if (mapped) return mapped;
  const match = section.ckadWeight.match(/\d+%/);
  return match ? `CKAD ${match[0]}` : "CKAD";
}

function renderInlineCode(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={index}
          className="rounded-[2px] border border-rule bg-canvas px-1 py-0.5 font-mono text-[0.88em] text-ink"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function KubernetesCatalogClient({
  sections,
  catalog,
  stats,
  deepDiveCountBySlug = {},
}: KubernetesCatalogClientProps) {
  const [selectedSection, setSelectedSection] = useState<SectionFilter>("all");
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("all");
  const [completionFilter, setCompletionFilter] = useState<CompletionFilter>("all");
  const [query, setQuery] = useState("");

  const {
    isOwner,
    items: progressItems,
    loading: progressLoading,
    pendingSlugs,
    error: progressError,
    toggleProgress,
  } = useStudyProgress("kubernetes");

  const completedCount = useMemo(
    () =>
      catalog.filter((item) => progressItems[item.slug]?.completed === true)
        .length,
    [catalog, progressItems],
  );

  const sectionMap = useMemo(
    () => new Map(sections.map((section) => [section.id, section])),
    [sections],
  );

  const plannedCount = useMemo(
    () => catalog.filter((item) => item.status === "planned").length,
    [catalog],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return catalog.filter((item) => {
      if (selectedSection !== "all" && item.sectionId !== selectedSection) {
        return false;
      }
      if (plannedCount > 0 && selectedStatus !== "all" && item.status !== selectedStatus) {
        return false;
      }
      const isCompleted = progressItems[item.slug]?.completed === true;
      if (completionFilter === "completed" && !isCompleted) {
        return false;
      }
      if (completionFilter === "incomplete" && isCompleted) {
        return false;
      }
      if (normalizedQuery) {
        const section = sectionMap.get(item.sectionId);
        const haystack = [
          item.title,
          item.summary,
          item.slug,
          section?.title ?? "",
          section?.subtitle ?? "",
          section?.ckadWeight ?? "",
          ...item.keywords,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });
  }, [
    catalog,
    selectedSection,
    plannedCount,
    selectedStatus,
    completionFilter,
    progressItems,
    normalizedQuery,
    sectionMap,
  ]);

  const groupedBySection = useMemo(() => {
    return sections
      .filter(
        (section) => selectedSection === "all" || section.id === selectedSection,
      )
      .map((section) => ({
        section,
        items: filteredItems
          .filter((item) => item.sectionId === section.id)
          .sort((a, b) => a.orderInSection - b.orderInSection),
      }))
      .filter((group) => group.items.length > 0);
  }, [sections, filteredItems, selectedSection]);

  const hasActiveFilter =
    selectedSection !== "all" ||
    (plannedCount > 0 && selectedStatus !== "all") ||
    completionFilter !== "all" ||
    normalizedQuery.length > 0;

  const resetFilters = () => {
    setSelectedSection("all");
    setSelectedStatus("all");
    setCompletionFilter("all");
    setQuery("");
  };

  return (
    <div className="mt-8">
      {/* Section Tabs */}
      <div className="border-b border-rule pb-5">
        <div
          role="tablist"
          aria-label="CKAD 섹션 필터"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSection === "all"}
            onClick={() => setSelectedSection("all")}
            className={
              selectedSection === "all"
                ? "cursor-pointer rounded-[2px] border border-rule-strong bg-ink px-3 py-1.5 font-mono text-[12px] font-semibold text-canvas tabular-nums transition-colors duration-150"
                : "cursor-pointer rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[12px] text-body tabular-nums transition-colors duration-150 hover:border-rule-strong hover:bg-cover"
            }
          >
            All ({stats.totalCount})
          </button>

          {sections.map((section) => {
            const progress = stats.sectionProgress[section.id];
            const isActive = selectedSection === section.id;
            const countLabel =
              plannedCount > 0
                ? `${progress.published}/${progress.total}`
                : `${progress.total}`;

            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedSection(section.id)}
                className={
                  isActive
                    ? "cursor-pointer rounded-[2px] border border-rule-strong bg-ink px-3 py-1.5 font-mono text-[12px] font-semibold text-canvas tabular-nums transition-colors duration-150"
                    : "cursor-pointer rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[12px] text-body tabular-nums transition-colors duration-150 hover:border-rule-strong hover:bg-cover"
                }
              >
                {section.title} ({countLabel})
              </button>
            );
          })}
        </div>
      </div>

      {/* Search, Optional Status Filter, Completion Filter & Result Counter */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative w-full sm:w-[320px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="토픽명, 리소스(Pod, RBAC, Helm) 검색"
              aria-label="Kubernetes 예습 토픽 검색"
              className="w-full rounded-[2px] border border-rule bg-surface py-1.5 pr-9 pl-9 text-[13.5px] text-ink placeholder:text-muted/80 focus:border-rule-strong focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="검색어 지우기"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-[2px] p-0.5 text-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {plannedCount > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[11px] tracking-wider text-muted uppercase">
                Status:
              </span>
              {(
                [
                  { value: "all", label: "전체" },
                  { value: "published", label: "발행 완료" },
                  { value: "planned", label: "작성 예정" },
                ] as const
              ).map((option) => {
                const isSelected = selectedStatus === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSelectedStatus(option.value)}
                    className={
                      isSelected
                        ? "cursor-pointer rounded-[2px] border border-accent bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent"
                        : "cursor-pointer rounded-[2px] border border-rule bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted transition-colors duration-150 hover:border-rule-strong hover:text-ink"
                    }
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          ) : null}

          <div
            role="group"
            aria-label="완료 상태 필터"
            className="flex flex-wrap items-center gap-1.5"
          >
            <span className="mr-1 font-mono text-[11px] tracking-wider text-muted uppercase">
              Progress:
            </span>
            {(
              [
                { value: "all", label: "전체" },
                { value: "completed", label: "완료" },
                { value: "incomplete", label: "미완료" },
              ] as const
            ).map((option) => {
              const isSelected = completionFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setCompletionFilter(option.value)}
                  className={
                    isSelected
                      ? "cursor-pointer rounded-[2px] border border-accent bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent"
                      : "cursor-pointer rounded-[2px] border border-rule bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted transition-colors duration-150 hover:border-rule-strong hover:text-ink"
                  }
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] text-muted tabular-nums sm:justify-end">
          <span className="text-ink">
            완료 {progressLoading ? "—" : completedCount} / {catalog.length}
          </span>
          <span className="text-rule" aria-hidden="true">
            |
          </span>
          <span>
            Showing {filteredItems.length} / {stats.totalCount}
          </span>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer text-accent underline underline-offset-4 hover:opacity-80"
            >
              초기화
            </button>
          ) : null}
        </div>
      </div>

      {progressError ? (
        <p
          role="alert"
          className="mt-3 rounded-[2px] border border-warn bg-warn-soft px-3 py-2 font-mono text-[12px] text-warn"
        >
          {progressError}
        </p>
      ) : null}

      {/* Single-Row Hairline Matrix List */}
      {groupedBySection.length === 0 ? (
        <div className="mt-6 border-y border-rule bg-surface px-6 py-10 text-center">
          <p className="text-[15px] text-muted">
            선택한 조건과 일치하는 Kubernetes 예습 토픽이 없습니다.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 cursor-pointer rounded-[2px] border border-rule-strong bg-canvas px-3.5 py-1.5 font-mono text-[12px] text-ink transition-colors duration-150 hover:bg-cover"
          >
            필터 초기화
          </button>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-rule border-y border-rule-strong bg-surface">
          {/* Desktop Column Header Row */}
          <div
            aria-hidden="true"
            className="hidden bg-cover/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:grid sm:grid-cols-[96px_220px_1fr_112px_132px] sm:gap-4"
          >
            <span>CODE</span>
            <span>TOPIC / SECTION</span>
            <span>SUMMARY &amp; KEYWORDS</span>
            <span className="text-right">COMPLETED</span>
            <span className="text-right">STUDY / LINK</span>
          </div>

          {groupedBySection.map(({ section, items }) => {
            const progress = stats.sectionProgress[section.id];
            const isSingleFilteredSection = selectedSection !== "all";
            const countLabel =
              plannedCount > 0
                ? `${items.length} / ${progress.total}`
                : `${items.length}`;

            return (
              <Fragment key={section.id}>
                {/* Section Divider / Summary Bar */}
                <div
                  id={`sec-${section.id}`}
                  className="flex flex-wrap items-center justify-between gap-2 bg-cover/55 px-4 py-2 font-mono text-[11px]"
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-semibold text-ink tabular-nums">
                      {String(section.order).padStart(2, "0")} · {section.title}
                    </span>
                    {isSingleFilteredSection ? (
                      <span className="hidden text-muted md:inline">
                        — {section.subtitle}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-muted tabular-nums">
                    <span>{section.ckadWeight}</span>
                    <span>{countLabel} topics</span>
                  </div>
                </div>

                {/* Topic Rows */}
                {items.map((item) => {
                  const isPublished = item.status === "published";
                  const deepDiveCount = deepDiveCountBySlug[item.slug] ?? 0;
                  const topicCode = `S${String(section.order).padStart(2, "0")}-${String(item.orderInSection).padStart(2, "0")}`;
                  const compactWeight = getCompactCkadWeight(section);
                  const studyProgress = progressItems[item.slug];
                  const completed = studyProgress?.completed === true;
                  const completedDate = completed
                    ? (studyProgress?.completedDate ?? "완료")
                    : null;
                  const isPending = pendingSlugs.has(item.slug);

                  return (
                    <div
                      key={item.slug}
                      className={
                        isPublished
                          ? "group grid grid-cols-1 gap-2 px-4 py-4 transition-colors duration-150 hover:bg-cover sm:grid-cols-[96px_220px_1fr_112px_132px] sm:items-start sm:gap-4"
                          : "grid grid-cols-1 gap-2 px-4 py-4 opacity-75 sm:grid-cols-[96px_220px_1fr_112px_132px] sm:items-start sm:gap-4"
                      }
                    >
                      <div className="flex items-start gap-2 font-mono tabular-nums">
                        {isOwner && isPublished ? (
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={completed}
                            aria-busy={isPending}
                            aria-label={`${item.title} 학습 완료 체크`}
                            disabled={isPending}
                            onClick={() => void toggleProgress(item.slug)}
                            className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border transition-colors disabled:cursor-wait disabled:opacity-60 ${
                              completed
                                ? "border-accent bg-accent text-canvas"
                                : "border-rule bg-surface hover:border-rule-strong"
                            }`}
                          >
                            {completed ? (
                              <svg
                                viewBox="0 0 12 12"
                                className="h-3 w-3"
                                fill="none"
                                aria-hidden="true"
                              >
                                <path
                                  d="M2.5 6.2L5 8.7L9.5 3.5"
                                  stroke="currentColor"
                                  strokeWidth="1.75"
                                  strokeLinecap="square"
                                  strokeLinejoin="miter"
                                />
                              </svg>
                            ) : null}
                          </button>
                        ) : null}

                        <div className="min-w-0 space-y-0.5">
                          <span className="block text-[11px] font-semibold text-ink">
                            {topicCode}
                          </span>
                          <span className="block text-[11px] leading-tight text-muted">
                            {compactWeight}
                          </span>
                          {!isOwner && completed ? (
                            <span className="inline-block rounded-[2px] border border-accent bg-accent-soft px-1 py-0.5 text-[10px] font-semibold leading-none tracking-[0.06em] text-accent">
                              DONE
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-[15px] font-semibold leading-snug tracking-tight text-ink">
                          {isPublished ? (
                            <Link
                              href={`/kubernetes/${item.slug}`}
                              className="no-underline transition-colors duration-150 hover:text-accent group-hover:text-accent"
                            >
                              {item.title}
                            </Link>
                          ) : (
                            item.title
                          )}
                        </h2>
                        <p className="mt-1 text-xs leading-snug text-muted">
                          {section.title}
                        </p>
                      </div>

                      <div className="min-w-0 space-y-2">
                        <p className="text-[13.5px] leading-relaxed text-body">
                          {renderInlineCode(item.summary)}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {item.keywords.slice(0, 4).map((keyword) => (
                            <span
                              key={keyword}
                              className="rounded-[2px] border border-rule bg-cover/60 px-1.5 py-0.5 font-mono text-[11px] text-body"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="hidden font-mono tabular-nums sm:block sm:text-right">
                        {completedDate ? (
                          <span className="text-[12px] text-ink">
                            {completedDate}
                          </span>
                        ) : (
                          <span className="text-[12px] text-muted">—</span>
                        )}
                      </div>

                      <div className="flex flex-row flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted tabular-nums sm:flex-col sm:items-end sm:justify-start sm:gap-1 sm:text-right">
                        <span>약 {item.estimatedMinutes}분</span>
                        {deepDiveCount > 0 ? (
                          <span className="text-ink">
                            상세 개념 {deepDiveCount}건
                          </span>
                        ) : null}
                        {completedDate ? (
                          <span className="rounded-[2px] border border-accent bg-accent-soft px-1.5 py-0.5 text-[10.5px] font-medium text-accent sm:hidden">
                            {completedDate === "완료"
                              ? "완료"
                              : `완료일 ${completedDate}`}
                          </span>
                        ) : null}
                        {isPublished ? (
                          <Link
                            href={`/kubernetes/${item.slug}`}
                            className="font-mono text-xs font-medium text-muted no-underline transition-colors duration-150 hover:text-accent group-hover:text-accent"
                          >
                            Read →
                          </Link>
                        ) : (
                          <span className="rounded-[2px] border border-rule bg-cover px-1.5 py-0.5 font-mono text-[10.5px] text-muted">
                            작성 예정
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
}
