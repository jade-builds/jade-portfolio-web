"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { useStudyProgress } from "@/lib/use-study-progress";
import type {
  AlgorithmCatalogItem,
  AlgorithmCategory,
  AlgorithmCategoryId,
  AlgorithmLevel,
  AlgorithmStats,
} from "@/content/algorithm/types";

interface AlgorithmCatalogClientProps {
  categories: readonly AlgorithmCategory[];
  catalog: readonly AlgorithmCatalogItem[];
  stats: AlgorithmStats;
}

type CategoryFilter = "all" | AlgorithmCategoryId;
type LevelFilter = "all" | AlgorithmLevel;
type CompletionFilter = "all" | "completed" | "incomplete";

function getFinalComplexity(complexityEvolution?: string): string | null {
  if (!complexityEvolution) return null;
  const parts = complexityEvolution
    .split("→")
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : null;
}

export function AlgorithmCatalogClient({
  categories,
  catalog,
  stats,
}: AlgorithmCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>("all");
  const [completionFilter, setCompletionFilter] = useState<CompletionFilter>("all");
  const [query, setQuery] = useState("");

  const {
    isOwner,
    items: progressItems,
    loading: progressLoading,
    pendingSlugs,
    error: progressError,
    toggleProgress,
  } = useStudyProgress("algorithm");

  const completedCount = useMemo(
    () =>
      catalog.filter((item) => progressItems[item.slug]?.completed === true)
        .length,
    [catalog, progressItems],
  );

  const categoryMap = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat])),
    [categories],
  );

  const codeBySlug = useMemo(() => {
    const orderByCategory = new Map(categories.map((cat) => [cat.id, cat.order]));
    const sorted = [...catalog].sort((a, b) => {
      const catDiff =
        (orderByCategory.get(a.categoryId) ?? 999) -
        (orderByCategory.get(b.categoryId) ?? 999);
      if (catDiff !== 0) return catDiff;
      return a.orderInCategory - b.orderInCategory;
    });
    const map = new Map<string, string>();
    sorted.forEach((item, index) => {
      map.set(item.slug, `ALG-${String(index + 1).padStart(2, "0")}`);
    });
    return map;
  }, [categories, catalog]);

  const plannedCount = useMemo(
    () => catalog.filter((item) => item.status === "planned").length,
    [catalog],
  );

  const availableLevels = useMemo<readonly AlgorithmLevel[]>(() => {
    const set = new Set<AlgorithmLevel>();
    for (const item of catalog) {
      set.add(item.level);
    }
    return Array.from(set).sort((a, b) => a - b);
  }, [catalog]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return catalog.filter((item) => {
      if (selectedCategory !== "all" && item.categoryId !== selectedCategory) {
        return false;
      }
      if (selectedLevel !== "all" && item.level !== selectedLevel) {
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
        const category = categoryMap.get(item.categoryId);
        const code = codeBySlug.get(item.slug) ?? "";
        const haystack = [
          code,
          item.title,
          item.programmersId,
          item.summary,
          item.keyPattern ?? "",
          item.complexityEvolution ?? "",
          category?.name ?? "",
          category?.englishName ?? "",
          ...item.tags,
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
    selectedCategory,
    selectedLevel,
    completionFilter,
    progressItems,
    normalizedQuery,
    categoryMap,
    codeBySlug,
  ]);

  const groupedByCategory = useMemo(() => {
    return categories
      .filter((category) => selectedCategory === "all" || category.id === selectedCategory)
      .map((category) => ({
        category,
        items: filteredItems
          .filter((item) => item.categoryId === category.id)
          .sort((a, b) => a.orderInCategory - b.orderInCategory),
      }))
      .filter((group) => group.items.length > 0);
  }, [categories, filteredItems, selectedCategory]);

  const hasActiveFilter =
    selectedCategory !== "all" ||
    selectedLevel !== "all" ||
    completionFilter !== "all" ||
    normalizedQuery.length > 0;

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedLevel("all");
    setCompletionFilter("all");
    setQuery("");
  };

  return (
    <div className="mt-8">
      {/* Category Tabs */}
      <div className="border-b border-rule pb-5">
        <div
          role="tablist"
          aria-label="알고리즘 카테고리 필터"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={
              selectedCategory === "all"
                ? "cursor-pointer rounded-[2px] border border-rule-strong bg-ink px-3 py-1.5 font-mono text-[12px] font-semibold text-canvas tabular-nums transition-colors duration-150"
                : "cursor-pointer rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[12px] text-body tabular-nums transition-colors duration-150 hover:border-rule-strong hover:bg-cover"
            }
          >
            All ({stats.totalCount})
          </button>

          {categories.map((category) => {
            const progress = stats.categoryProgress[category.id];
            const isActive = selectedCategory === category.id;
            const countLabel =
              plannedCount > 0
                ? `${progress.published}/${progress.total}`
                : `${progress.total}`;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={
                  isActive
                    ? "cursor-pointer rounded-[2px] border border-rule-strong bg-ink px-3 py-1.5 font-mono text-[12px] font-semibold text-canvas tabular-nums transition-colors duration-150"
                    : "cursor-pointer rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[12px] text-body tabular-nums transition-colors duration-150 hover:border-rule-strong hover:bg-cover"
                }
              >
                {category.name} ({countLabel})
              </button>
            );
          })}
        </div>
      </div>

      {/* Level Filter, Completion Filter, Search & Result Counter */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative w-full sm:w-[300px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="문제명, 번호(42576), 패턴 검색"
              aria-label="알고리즘 문제 검색"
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

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] tracking-wider text-muted uppercase">
              Level:
            </span>
            <button
              type="button"
              onClick={() => setSelectedLevel("all")}
              className={
                selectedLevel === "all"
                  ? "cursor-pointer rounded-[2px] border border-accent bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent"
                  : "cursor-pointer rounded-[2px] border border-rule bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted transition-colors duration-150 hover:border-rule-strong hover:text-ink"
              }
            >
              All
            </button>
            {availableLevels.map((lvl) => {
              const isSelected = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(isSelected ? "all" : lvl)}
                  className={
                    isSelected
                      ? "cursor-pointer rounded-[2px] border border-accent bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent tabular-nums"
                      : "cursor-pointer rounded-[2px] border border-rule bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted tabular-nums transition-colors duration-150 hover:border-rule-strong hover:text-ink"
                  }
                >
                  Lv.{lvl}
                </button>
              );
            })}
          </div>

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
      {groupedByCategory.length === 0 ? (
        <div className="mt-6 border-y border-rule bg-surface px-6 py-10 text-center">
          <p className="text-[15px] text-muted">
            선택한 조건과 일치하는 알고리즘 문제가 없습니다.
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
            <span>PROBLEM / CATEGORY</span>
            <span>PATTERN &amp; COMPLEXITY</span>
            <span className="text-right">COMPLETED</span>
            <span className="text-right">LEVEL / LINK</span>
          </div>

          {groupedByCategory.map(({ category, items }) => {
            const isSingleFilteredCategory = selectedCategory !== "all";
            const countLabel =
              plannedCount > 0
                ? `${items.length} / ${stats.categoryProgress[category.id].total}`
                : `${items.length}`;

            return (
              <Fragment key={category.id}>
                {/* Category Divider Bar */}
                <div
                  id={`cat-${category.id}`}
                  className="flex flex-wrap items-center justify-between gap-2 bg-cover/55 px-4 py-2 font-mono text-[11px]"
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-semibold text-ink tabular-nums">
                      {String(category.order).padStart(2, "0")} · {category.name}
                    </span>
                    <span className="text-muted">{category.englishName}</span>
                    {isSingleFilteredCategory ? (
                      <span className="hidden text-muted md:inline">
                        — {category.liveCodingFocus}
                      </span>
                    ) : null}
                  </div>
                  <span className="text-muted tabular-nums">{countLabel} problems</span>
                </div>

                {/* Problem Rows */}
                {items.map((item) => {
                  const isPublished = item.status === "published";
                  const code = codeBySlug.get(item.slug) ?? "ALG-00";
                  const finalComplexity = getFinalComplexity(item.complexityEvolution);
                  const displayChips = item.tags.slice(0, 4);
                  const progress = progressItems[item.slug];
                  const completed = progress?.completed === true;
                  const completedDate = completed
                    ? (progress?.completedDate ?? "완료")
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
                            {code}
                          </span>
                          <span className="block text-[11px] leading-tight text-muted">
                            Lv.{item.level}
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
                              href={`/algorithm/${item.slug}`}
                              className="no-underline transition-colors duration-150 hover:text-accent group-hover:text-accent"
                            >
                              {item.title}
                            </Link>
                          ) : (
                            item.title
                          )}
                        </h2>
                        <p className="mt-1 text-xs leading-snug text-muted tabular-nums">
                          {category.name} · #{item.programmersId}
                        </p>
                      </div>

                      <div className="min-w-0 space-y-2">
                        <p className="text-[13.5px] leading-relaxed text-body">
                          {item.summary}
                        </p>
                        {item.keyPattern ? (
                          <p className="font-mono text-[11px] leading-snug text-muted">
                            {item.keyPattern}
                          </p>
                        ) : null}
                        {displayChips.length > 0 ? (
                          <div className="flex flex-wrap items-center gap-1.5">
                            {displayChips.map((chip) => (
                              <span
                                key={chip}
                                className="rounded-[2px] border border-rule bg-cover/60 px-1.5 py-0.5 font-mono text-[11px] text-body"
                              >
                                {chip}
                              </span>
                            ))}
                          </div>
                        ) : null}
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
                        {finalComplexity ? (
                          <span className="text-ink">{finalComplexity}</span>
                        ) : null}
                        <span>Java · Python</span>
                        {completedDate ? (
                          <span className="rounded-[2px] border border-accent bg-accent-soft px-1.5 py-0.5 text-[10.5px] font-medium text-accent sm:hidden">
                            {completedDate === "완료"
                              ? "완료"
                              : `완료일 ${completedDate}`}
                          </span>
                        ) : null}
                        {isPublished ? (
                          <Link
                            href={`/algorithm/${item.slug}`}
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
