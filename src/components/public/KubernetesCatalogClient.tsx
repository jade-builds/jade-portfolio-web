"use client";

import { Clock, Search, X } from "lucide-react";
import Link from "next/link";
import { Fragment, useMemo, useState, type ReactNode } from "react";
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

function renderInlineCode(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={index}
          className="rounded-xs border border-rule bg-canvas px-1 py-0.5 font-mono text-[0.88em] text-ink"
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
  const [query, setQuery] = useState("");

  const sectionMap = useMemo(
    () => new Map(sections.map((section) => [section.id, section])),
    [sections],
  );

  const publishedItems = useMemo(
    () => catalog.filter((item) => item.status === "published"),
    [catalog],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return catalog.filter((item) => {
      if (selectedSection !== "all" && item.sectionId !== selectedSection) {
        return false;
      }
      if (selectedStatus !== "all" && item.status !== selectedStatus) {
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
  }, [catalog, selectedSection, selectedStatus, normalizedQuery, sectionMap]);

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
    selectedStatus !== "all" ||
    normalizedQuery.length > 0;

  return (
    <div className="mt-10 space-y-12">
      {/* Published Highlights */}
      {publishedItems.length > 0 && !hasActiveFilter ? (
        <section aria-labelledby="k8s-published-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-k8s uppercase">
                Ready for Pre-Watch Study
              </p>
              <h2
                id="k8s-published-heading"
                className="mt-1 text-[24px] font-bold tracking-tight text-ink sm:text-[26px]"
              >
                발행 완료 예습 노트 ({publishedItems.length})
              </h2>
            </div>
            <span className="font-mono text-[12px] text-muted tabular-nums">
              {publishedItems.length === stats.totalCount
                ? `전체 ${stats.totalCount}편 발행 완료 · 10개 섹션 완결`
                : `${publishedItems.length} / ${stats.totalCount}편 공개 · 순차 발행 예정`}
            </span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {publishedItems.map((item) => {
              const section = sectionMap.get(item.sectionId);
              const deepDiveCount = deepDiveCountBySlug[item.slug] ?? 0;
              return (
                <article
                  key={item.slug}
                  className="b-card b-card-interactive flex flex-col justify-between border-t-2 border-t-cat-k8s-dot p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="cat-badge cat-badge-k8s">
                          <span className="cat-badge-dot" aria-hidden="true" />
                          발행 완료
                        </span>
                        {deepDiveCount > 0 ? (
                          <span className="rounded-md border border-cat-k8s-border bg-cover px-2 py-0.5 font-medium text-ink tabular-nums">
                            상세 개념 {deepDiveCount}건
                          </span>
                        ) : null}
                        <span className="text-muted tabular-nums">
                          {String(section?.order ?? 1).padStart(2, "0")} ·{" "}
                          {section?.title ?? item.sectionId}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-muted tabular-nums">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {item.estimatedMinutes}분
                      </span>
                    </div>

                    <h3 className="mt-3 text-[19px] font-bold leading-snug tracking-tight text-ink">
                      <Link
                        href={`/kubernetes/${item.slug}`}
                        className="no-underline transition-colors duration-150 hover:text-cat-k8s"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="mt-2 text-[14.5px] leading-relaxed text-body">
                      {renderInlineCode(item.summary)}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-rule pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.keywords.slice(0, 4).map((keyword) => (
                        <span
                          key={keyword}
                          className="rounded-md border border-rule bg-cover px-2 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/kubernetes/${item.slug}`}
                      className="b-btn-primary inline-flex shrink-0 items-center px-3.5 py-1.5 font-mono text-[12px] font-semibold no-underline"
                    >
                      예습 시작 →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Filter & Search Bar */}
      <section
        aria-label="CKAD 예습 로드맵 필터"
        className="border-t border-rule pt-8"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              CNCF CKAD Blueprint Roadmap
            </p>
            <h2 className="mt-1 text-[24px] font-bold tracking-tight text-ink">
              {sections.length}개 섹션 · {stats.totalCount}토픽 전체 로드맵
            </h2>
          </div>

          <div className="relative w-full lg:w-[300px]">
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
              className="w-full rounded-lg border border-rule bg-surface py-2 pr-9 pl-9 text-[13.5px] text-ink placeholder:text-muted/80 shadow-xs focus:border-cat-k8s-dot focus:outline-none"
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

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="CKAD 섹션 필터"
          className="mt-5 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSection === "all"}
            onClick={() => setSelectedSection("all")}
            className={
              selectedSection === "all"
                ? "cursor-pointer rounded-lg border-[1.5px] border-cat-k8s-border bg-cat-k8s-bg px-3 py-1.5 font-mono text-[12px] font-semibold text-cat-k8s tabular-nums transition-all duration-150"
                : "cursor-pointer rounded-lg border border-rule bg-surface px-3 py-1.5 font-mono text-[12px] text-muted tabular-nums transition-colors duration-150 hover:border-rule-strong hover:text-ink"
            }
          >
            전체 ({stats.publishedCount}/{stats.totalCount})
          </button>

          {sections.map((section) => {
            const progress = stats.sectionProgress[section.id];
            const isActive = selectedSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedSection(section.id)}
                className={
                  isActive
                    ? "cursor-pointer rounded-lg border-[1.5px] border-cat-k8s-border bg-cat-k8s-bg px-3 py-1.5 font-mono text-[12px] font-semibold text-cat-k8s tabular-nums transition-all duration-150"
                    : "cursor-pointer rounded-lg border border-rule bg-surface px-3 py-1.5 font-mono text-[12px] text-muted tabular-nums transition-colors duration-150 hover:border-rule-strong hover:text-ink"
                }
              >
                {section.title} ({progress.published}/{progress.total})
              </button>
            );
          })}
        </div>

        {/* Status Filter & Result Counter */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-5">
          <div className="flex flex-wrap items-center gap-2">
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
                      ? "cursor-pointer rounded-md border border-cat-k8s-border bg-cat-k8s-bg px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cat-k8s"
                      : "cursor-pointer rounded-md border border-rule bg-cover px-2.5 py-0.5 font-mono text-[11px] text-muted hover:text-ink"
                  }
                >
                  {option.label}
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
                  setSelectedSection("all");
                  setSelectedStatus("all");
                  setQuery("");
                }}
                className="text-accent underline underline-offset-4 hover:opacity-80"
              >
                초기화
              </button>
            ) : null}
          </div>
        </div>

        {/* Full 10-Section Roadmap */}
        {groupedBySection.length === 0 ? (
          <div className="mt-8 border-y border-rule bg-surface px-6 py-10 text-center">
            <p className="text-[15px] text-muted">
              선택한 조건과 일치하는 Kubernetes 예습 토픽이 없습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSection("all");
                setSelectedStatus("all");
                setQuery("");
              }}
              className="mt-3 rounded-sm border border-rule bg-canvas px-3.5 py-1.5 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
            >
              필터 초기화
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {groupedBySection.map(({ section, items }) => {
              const progress = stats.sectionProgress[section.id];
              const pct =
                progress.total > 0
                  ? Math.round((progress.published / progress.total) * 100)
                  : 0;

              return (
                <section key={section.id} id={`sec-${section.id}`} className="b-card overflow-hidden">
                  <header className="flex flex-col gap-3 border-b border-rule bg-cover/60 px-5 py-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-[700px]">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-k8s tabular-nums">
                          {String(section.order).padStart(2, "0")}
                        </span>
                        <h3 className="text-[19px] font-bold tracking-tight text-ink">
                          {section.title}
                        </h3>
                        <span className="rounded-md border border-cat-cs-border bg-cat-cs-bg px-2 py-0.5 font-mono text-[10.5px] font-semibold text-cat-cs">
                          {section.ckadWeight}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] font-medium text-ink">
                        {section.subtitle}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-body">
                        {renderInlineCode(section.description)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                      <span className="font-mono text-[12px] text-muted tabular-nums">
                        {progress.published} / {progress.total} 발행
                      </span>
                      <div
                        className="h-1.5 w-24 overflow-hidden rounded-full bg-surface"
                        aria-hidden="true"
                      >
                        <div
                          className="h-full rounded-full bg-cat-k8s-dot transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </header>

                  <ol className="divide-y divide-rule">
                    {items.map((item) => {
                      const isPublished = item.status === "published";
                      const deepDiveCount = deepDiveCountBySlug[item.slug] ?? 0;
                      return (
                        <li
                          key={item.slug}
                          className={
                            isPublished
                              ? "px-4 py-4 transition-colors duration-150 hover:bg-cat-k8s-bg/35 sm:px-5"
                              : "px-4 py-3.5 sm:px-5"
                          }
                        >
                          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                            <div className="flex min-w-0 items-start gap-3">
                              <span className="mt-0.5 w-5 shrink-0 font-mono text-[12px] text-muted tabular-nums">
                                {item.orderInSection}.
                              </span>

                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  {isPublished ? (
                                    <Link
                                      href={`/kubernetes/${item.slug}`}
                                      className="text-[15.5px] font-semibold text-ink no-underline hover:text-accent"
                                    >
                                      {item.title}
                                    </Link>
                                  ) : (
                                    <span className="text-[15px] font-medium text-ink">
                                      {item.title}
                                    </span>
                                  )}

                                  {isPublished ? (
                                    <>
                                      <span className="rounded-md border border-cat-k8s-border bg-cat-k8s-bg px-2 py-0.5 font-mono text-[10.5px] font-semibold text-cat-k8s">
                                        발행 완료
                                      </span>
                                      {deepDiveCount > 0 ? (
                                        <span className="rounded-md border border-cat-k8s-border bg-cover px-2 py-0.5 font-mono text-[10.5px] font-medium text-ink tabular-nums">
                                          상세 개념 {deepDiveCount}건
                                        </span>
                                      ) : null}
                                    </>
                                  ) : (
                                    <span className="rounded-md border border-rule bg-cover px-2 py-0.5 font-mono text-[10.5px] text-muted">
                                      작성 예정
                                    </span>
                                  )}

                                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted tabular-nums">
                                    <Clock className="h-3 w-3" aria-hidden="true" />
                                    {item.estimatedMinutes}분
                                  </span>
                                </div>

                                <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                                  {renderInlineCode(item.summary)}
                                </p>

                                <div className="mt-2 flex flex-wrap gap-1.5">
                                  {item.keywords.map((keyword) => (
                                    <span
                                      key={keyword}
                                      className="rounded-xs border border-rule bg-canvas px-1.5 py-0.5 font-mono text-[10.5px] text-muted"
                                    >
                                      {keyword}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {isPublished ? (
                              <div className="flex shrink-0 items-center pl-8 sm:pl-0">
                                <Link
                                  href={`/kubernetes/${item.slug}`}
                                  className="inline-flex items-center rounded-xs border border-accent bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent no-underline transition-colors hover:bg-accent hover:text-canvas"
                                >
                                  예습하기 →
                                </Link>
                              </div>
                            ) : null}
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
