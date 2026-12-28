"use client";

import { ArrowRight, CheckCircle2, Clock3, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { StudyProgressToggle } from "@/components/public/StudyProgressToggle";
import type {
  CsInterviewLevel,
  CsStageMeta,
  CsTopicCatalogItem,
  CsTrackStats,
} from "@/content/cs-architecture/types";
import { useStudyProgress } from "@/lib/use-study-progress";

interface CsCatalogClientProps {
  stages: readonly CsStageMeta[];
  catalog: readonly CsTopicCatalogItem[];
  stats: CsTrackStats;
}

const LEVEL_BADGE_MAP: Record<CsInterviewLevel, string> = {
  Core: "border-rule bg-cover text-ink",
  Senior: "border-accent/40 bg-accent-soft text-accent",
  Staff: "border-rule-strong bg-surface text-ink",
};

export function CsCatalogClient({
  stages,
  catalog,
  stats,
}: CsCatalogClientProps) {
  const [selectedStageId, setSelectedStageId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { items: progressItems, loading: progressLoading } =
    useStudyProgress("cs-architecture");

  const stageMap = useMemo(
    () => new Map(stages.map((s) => [s.id, s])),
    [stages],
  );

  const completedCount = useMemo(
    () =>
      catalog.filter((item) => Boolean(progressItems[item.slug]?.completed))
        .length,
    [catalog, progressItems],
  );

  const completionPct =
    stats.totalCount > 0
      ? Math.round((completedCount / stats.totalCount) * 100)
      : 0;

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalog.filter((item) => {
      if (selectedStageId !== "all" && item.stageId !== selectedStageId) {
        return false;
      }
      if (!q) return true;
      const stage = stageMap.get(item.stageId);
      return [
        item.code,
        item.title,
        item.summary,
        item.flowHook,
        ...item.keywords,
        stage?.koreanTitle ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [catalog, searchQuery, selectedStageId, stageMap]);

  const groupedByStage = useMemo(() => {
    const groups = new Map<string, CsTopicCatalogItem[]>();
    for (const st of stages) groups.set(st.id, []);
    for (const item of filteredCatalog) {
      groups.get(item.stageId)?.push(item);
    }
    return stages
      .map((stage) => ({
        stage,
        items: (groups.get(stage.id) ?? []).sort(
          (a, b) => a.orderInStage - b.orderInStage,
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [filteredCatalog, stages]);

  return (
    <div className="space-y-8">
      {/* Progress & Filter */}
      <section className="rounded-[2px] border border-rule bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="font-mono text-[12px] font-semibold text-ink">
              CS &amp; Architecture 학습 진도율
            </span>
            <span className="font-mono text-[12px] text-muted tabular-nums">
              {progressLoading
                ? "불러오는 중..."
                : `${completedCount} / ${stats.totalCount} 완료 (${completionPct}%)`}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-[2px] bg-cover sm:w-56">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedStageId("all")}
            className={`cursor-pointer rounded-[2px] border px-2.5 py-1 font-mono text-[11.5px] transition-colors ${
              selectedStageId === "all"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-canvas text-muted hover:border-rule-strong hover:text-ink"
            }`}
          >
            전체 ({stats.totalCount})
          </button>
          {stages.map((stage) => {
            const active = selectedStageId === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStageId(stage.id)}
                className={`cursor-pointer rounded-[2px] border px-2.5 py-1 font-mono text-[11.5px] transition-colors ${
                  active
                    ? "border-accent bg-accent-soft font-semibold text-accent"
                    : "border-rule bg-canvas text-muted hover:border-rule-strong hover:text-ink"
                }`}
              >
                {stage.code} · {stage.koreanTitle}
              </button>
            );
          })}
        </div>

        <div className="relative mt-4">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="핵심 용어·개념 검색 (예: 64B 캐시 라인, epoll, MVCC, Outbox, Snowflake)..."
            aria-label="CS & Architecture 토픽 검색"
            className="h-9 w-full rounded-[2px] border border-rule bg-canvas pr-9 pl-9 text-[13.5px] text-ink placeholder:text-muted focus:border-accent focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="검색어 지우기"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </section>

      {/* Stage Groups */}
      <div className="space-y-10">
        {groupedByStage.map(({ stage, items }) => (
          <section key={stage.id} aria-labelledby={`stage-${stage.id}`}>
            <div className="mb-4 rounded-[2px] border border-rule bg-cover/35 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  {stage.actLabel} · {stage.code} ({stage.title})
                </span>
                <span className="font-mono text-[11.5px] text-muted tabular-nums">
                  {items.length}편 순차 흐름
                </span>
              </div>
              <h2
                id={`stage-${stage.id}`}
                className="mt-1 text-[20px] font-bold tracking-tight text-ink"
              >
                {stage.koreanTitle}
              </h2>
              <p className="mt-1 text-[13.5px] text-body">{stage.description}</p>
              <p className="mt-2 font-mono text-[12px] font-semibold text-ink">
                핵심 공리: <span className="text-accent">{stage.corePrinciple}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {items.map((item) => (
                <article
                  key={item.slug}
                  className="b-card b-card-interactive flex flex-col justify-between p-4 sm:p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                        <span className="rounded-[2px] border border-rule bg-cover px-1.5 py-0.5 font-semibold text-ink tabular-nums">
                          {item.code}
                        </span>
                        <span
                          className={`rounded-[2px] border px-1.5 py-0.5 font-medium ${LEVEL_BADGE_MAP[item.interviewLevel]}`}
                        >
                          {item.interviewLevel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-muted tabular-nums">
                          <Clock3 className="h-3 w-3" aria-hidden="true" />
                          {item.estimatedMinutes}분
                        </span>
                      </div>
                      <StudyProgressToggle
                        domain="cs-architecture"
                        slug={item.slug}
                      />
                    </div>

                    <h3 className="mt-3 text-[16.5px] font-bold leading-snug text-ink">
                      <Link
                        href={`/cs-architecture/${item.slug}`}
                        className="no-underline hover:text-accent"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-body">
                      {item.summary}
                    </p>
                    <p className="mt-2 border-l-2 border-accent/60 pl-2.5 text-[12px] text-muted">
                      흐름 연결: {item.flowHook}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.keywords.slice(0, 3).map((kw) => (
                        <span
                          key={kw}
                          className="rounded-[2px] border border-rule bg-canvas px-1.5 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/cs-architecture/${item.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-accent no-underline hover:underline"
                    >
                      <span>학습하기</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
