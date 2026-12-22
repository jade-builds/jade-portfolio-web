"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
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

function levelBadgeClass(level: AlgorithmLevel): string {
  if (level === 1) {
    return "border-cat-k8s-border bg-cat-k8s-bg text-cat-k8s";
  }
  if (level === 2) {
    return "border-cat-portfolio-border bg-cat-portfolio-bg text-cat-portfolio";
  }
  if (level === 3) {
    return "border-cat-algo-border bg-cat-algo-bg text-cat-algo";
  }
  return "border-cat-cs-border bg-cat-cs-bg text-cat-cs";
}

export function AlgorithmCatalogClient({
  categories,
  catalog,
  stats,
}: AlgorithmCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>("all");
  const [query, setQuery] = useState("");

  const availableLevels = useMemo<readonly AlgorithmLevel[]>(() => {
    const set = new Set<AlgorithmLevel>();
    for (const item of catalog) {
      set.add(item.level);
    }
    return Array.from(set).sort((a, b) => a - b);
  }, [catalog]);

  const publishedItems = useMemo(
    () => catalog.filter((item) => item.status === "published"),
    [catalog],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return catalog.filter((item) => {
      if (selectedCategory !== "all" && item.categoryId !== selectedCategory) {
        return false;
      }
      if (selectedLevel !== "all" && item.level !== selectedLevel) {
        return false;
      }
      if (normalizedQuery) {
        const haystack = [
          item.title,
          item.programmersId,
          item.summary,
          item.keyPattern ?? "",
          item.complexityEvolution ?? "",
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
  }, [catalog, selectedCategory, selectedLevel, normalizedQuery]);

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

  const categoryNameMap = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat])),
    [categories],
  );

  const hasActiveFilter =
    selectedCategory !== "all" || selectedLevel !== "all" || normalizedQuery.length > 0;

  return (
    <div className="mt-10 space-y-12">
      {/* Published Highlights */}
      {publishedItems.length > 0 && !hasActiveFilter ? (
        <section aria-labelledby="published-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-algo uppercase">
                Ready for Live-Coding Drill
              </p>
              <h2
                id="published-heading"
                className="mt-1 text-[24px] font-bold tracking-tight text-ink sm:text-[26px]"
              >
                공개 완료 문제 ({publishedItems.length})
              </h2>
            </div>
            <span className="font-mono text-[12px] text-muted tabular-nums">
              {publishedItems.length} / {stats.totalCount} 전편 공개 완료 · 실측 벤치마크 포함
            </span>
          </div>

          <div className="mt-4 grid gap-4">
            {publishedItems.map((item) => {
              const category = categoryNameMap.get(item.categoryId);
              return (
                <article
                  key={item.slug}
                  className="b-card b-card-interactive border-t-2 border-t-cat-algo-dot p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="cat-badge cat-badge-algo">
                        <span className="cat-badge-dot" aria-hidden="true" />
                        {item.badgeLabel ?? "공개 완료"}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-semibold tabular-nums ${levelBadgeClass(item.level)}`}
                      >
                        Lv.{item.level}
                      </span>
                      <span className="text-muted">
                        {category?.name ?? item.categoryId} #{item.orderInCategory}
                      </span>
                      <span className="text-rule-strong">·</span>
                      <span className="text-muted tabular-nums">
                        Programmers #{item.programmersId}
                      </span>
                    </div>

                    {item.complexityEvolution ? (
                      <span className="rounded-lg border border-cat-algo-border bg-cat-algo-bg px-2.5 py-1 font-mono text-[11.5px] font-semibold text-cat-algo tabular-nums">
                        {item.complexityEvolution}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-[21px] font-bold tracking-tight text-ink">
                    <Link
                      href={`/algorithm/${item.slug}`}
                      className="no-underline transition-colors duration-150 hover:text-cat-algo"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="mt-2 max-w-[740px] text-[15px] leading-relaxed text-body">
                    {item.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-muted">
                      {item.keyPattern ? (
                        <span className="rounded-md border border-rule bg-cover px-2 py-0.5 font-medium text-ink">
                          패턴: {item.keyPattern}
                        </span>
                      ) : null}
                      <span>Java · Python 실측 검증 완료</span>
                    </div>

                    <Link
                      href={`/algorithm/${item.slug}`}
                      className="b-btn-primary inline-flex items-center px-4 py-2 font-mono text-[12px] font-semibold no-underline"
                    >
                      풀이·훈련 시작 →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Filter Bar */}
      <section aria-label="문제 로드맵 필터" className="border-t border-rule pt-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              Programmers High-Score Kit Roadmap
            </p>
            <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
              10개 카테고리 · {stats.totalCount}문제 전체 로드맵
            </h2>
          </div>

          <div className="relative w-full lg:w-[290px]">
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
              className="w-full rounded-lg border border-rule bg-surface py-2 pr-9 pl-9 text-[13.5px] text-ink placeholder:text-muted/80 shadow-xs focus:border-cat-algo-dot focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="검색어 지우기"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-xs p-0.5 text-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="알고리즘 카테고리 필터"
          className="mt-5 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={
              selectedCategory === "all"
                ? "cursor-pointer rounded-lg border-[1.5px] border-cat-algo-border bg-cat-algo-bg px-3 py-1.5 font-mono text-[12px] font-semibold text-cat-algo tabular-nums transition-all duration-150"
                : "cursor-pointer rounded-lg border border-rule bg-surface px-3 py-1.5 font-mono text-[12px] text-muted tabular-nums transition-colors duration-150 hover:border-rule-strong hover:text-ink"
            }
          >
            전체 ({stats.publishedCount}/{stats.totalCount})
          </button>

          {categories.map((category) => {
            const progress = stats.categoryProgress[category.id];
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={
                  isActive
                    ? "cursor-pointer rounded-lg border-[1.5px] border-cat-algo-border bg-cat-algo-bg px-3 py-1.5 font-mono text-[12px] font-semibold text-cat-algo tabular-nums transition-all duration-150"
                    : "cursor-pointer rounded-lg border border-rule bg-surface px-3 py-1.5 font-mono text-[12px] text-muted tabular-nums transition-colors duration-150 hover:border-rule-strong hover:text-ink"
                }
              >
                {category.name} ({progress.published}/{progress.total})
              </button>
            );
          })}
        </div>

        {/* Level Filter & Result Counter */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] tracking-wider text-muted uppercase">
              Level:
            </span>
            <button
              type="button"
              onClick={() => setSelectedLevel("all")}
            className={
              selectedLevel === "all"
                ? "cursor-pointer rounded-md border border-cat-algo-border bg-cat-algo-bg px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cat-algo"
                : "cursor-pointer rounded-md border border-rule bg-cover px-2.5 py-0.5 font-mono text-[11px] text-muted hover:text-ink"
            }
          >
            전체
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
                    ? "cursor-pointer rounded-md border border-cat-algo-border bg-cat-algo-bg px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cat-algo tabular-nums"
                    : "cursor-pointer rounded-md border border-rule bg-cover px-2.5 py-0.5 font-mono text-[11px] text-muted tabular-nums hover:text-ink"
                }
              >
                  Lv.{lvl}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 font-mono text-[12px] text-muted tabular-nums">
            <span>
              Showing {filteredItems.length} / {stats.totalCount}
            </span>
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedLevel("all");
                  setQuery("");
                }}
                className="text-accent underline underline-offset-4 hover:opacity-80"
              >
                초기화
              </button>
            ) : null}
          </div>
        </div>

        {/* Category Roadmap Sections */}
        {groupedByCategory.length === 0 ? (
          <div className="mt-8 border-y border-rule bg-surface px-6 py-10 text-center">
            <p className="text-[15px] text-muted">
              선택한 조건과 일치하는 문제가 없습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSelectedLevel("all");
                setQuery("");
              }}
              className="mt-3 rounded-sm border border-rule bg-canvas px-3.5 py-1.5 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
            >
              필터 초기화
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {groupedByCategory.map(({ category, items }) => {
              const progress = stats.categoryProgress[category.id];
              const pct =
                progress.total > 0
                  ? Math.round((progress.published / progress.total) * 100)
                  : 0;

              return (
                <section key={category.id} id={`cat-${category.id}`} className="b-card overflow-hidden">
                  <header className="flex flex-col gap-2 border-b border-rule bg-cover/60 px-5 py-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-[680px]">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-algo tabular-nums">
                          {String(category.order).padStart(2, "0")}
                        </span>
                        <h3 className="text-[19px] font-bold tracking-tight text-ink">
                          {category.name}
                        </h3>
                        <span className="font-mono text-[11.5px] text-muted">
                          {category.englishName}
                        </span>
                      </div>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-body">
                        <span className="font-semibold text-ink">라이브코딩 포인트:</span>{" "}
                        {category.liveCodingFocus}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                      <span className="font-mono text-[12px] text-muted tabular-nums">
                        {progress.published} / {progress.total} 발행
                      </span>
                      <div
                        className="h-1.5 w-24 overflow-hidden rounded-full bg-surface"
                        aria-hidden="true"
                      >
                        <div
                          className="h-full rounded-full bg-cat-algo-dot transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </header>

                  <ol className="divide-y divide-rule">
                    {items.map((item) => {
                      const isPublished = item.status === "published";
                      return (
                        <li
                          key={item.slug}
                          className={
                            isPublished
                              ? "px-4 py-4 transition-colors duration-150 hover:bg-cat-algo-bg/35 sm:px-5"
                              : "px-4 py-3.5 sm:px-5"
                          }
                        >
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                            <div className="flex min-w-0 items-start gap-3">
                              <span className="mt-0.5 w-5 shrink-0 font-mono text-[12px] text-muted tabular-nums">
                                {item.orderInCategory}.
                              </span>

                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  {isPublished ? (
                                    <Link
                                      href={`/algorithm/${item.slug}`}
                                      className="text-[15.5px] font-semibold text-ink no-underline hover:text-accent"
                                    >
                                      {item.title}
                                    </Link>
                                  ) : (
                                    <span className="text-[15px] font-medium text-ink">
                                      {item.title}
                                    </span>
                                  )}

                                  <span
                                    className={`rounded-xs border px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums ${levelBadgeClass(item.level)}`}
                                  >
                                    Lv.{item.level}
                                  </span>

                                  <span className="font-mono text-[11px] text-muted tabular-nums">
                                    #{item.programmersId}
                                  </span>

                                  {isPublished ? (
                                    <span className="rounded-md border border-cat-algo-border bg-cat-algo-bg px-2 py-0.5 font-mono text-[10.5px] font-semibold text-cat-algo">
                                      {item.badgeLabel ?? "공개 완료"}
                                    </span>
                                  ) : (
                                    <span className="rounded-md border border-rule bg-cover px-2 py-0.5 font-mono text-[10.5px] text-muted">
                                      작성 예정
                                    </span>
                                  )}
                                </div>

                                <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                                  {item.keyPattern ? (
                                    <span className="mr-2 font-mono text-[11.5px] text-ink/80">
                                      [{item.keyPattern}]
                                    </span>
                                  ) : null}
                                  {item.summary}
                                </p>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
                              <a
                                href={item.programmersUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-xs border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted no-underline transition-colors hover:border-ink/40 hover:text-ink"
                              >
                                <span>원문</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>

                              {isPublished ? (
                                <Link
                                  href={`/algorithm/${item.slug}`}
                                  className="inline-flex items-center rounded-xs border border-accent bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-accent no-underline transition-colors hover:bg-accent hover:text-canvas"
                                >
                                  훈련하기 →
                                </Link>
                              ) : null}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
