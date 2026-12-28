import type { Metadata } from "next";
import { StudyHubCatalogClient } from "@/components/public/StudyHubCatalogClient";
import {
  getCsCatalog,
  getCsStages,
  getCsStats,
  getPublishedCsTopics,
} from "@/content/cs-architecture";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "CS & Architecture 면접 대비 학습 허브",
  description:
    "컴퓨터 구조·OS, 네트워크, DB 내부 원리, 분산 시스템 패턴부터 6대 실전 시스템 디자인까지 22편 순차 학습 허브.",
};

export default function CsArchitecturePage() {
  const stages = getCsStages();
  const catalog = getCsCatalog();
  const stats = getCsStats();
  const publishedTopics = getPublishedCsTopics();

  const deepDiveCountMap: Record<string, number> = Object.fromEntries(
    publishedTopics.map((detail) => [detail.slug, detail.deepDiveConcepts.length]),
  );
  const interviewQaCountMap: Record<string, number> = Object.fromEntries(
    publishedTopics.map((detail) => [detail.slug, detail.interviewQAs.length]),
  );

  return (
    <div>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <header className="max-w-[780px]">
            <span className="cat-badge">
              CS Fundamentals · System Architecture · 22 Topics
            </span>
            <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
              CS &amp; System Architecture
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              CPU 캐시·OS·네트워크·DB 내부 원리라는 바닥 기초부터 분산 아키텍처
              패턴과 6대 실전 시스템 디자인(티켓팅·결제·피드·URL 단축·Rate
              Limiter·검색/랭킹·스트리밍)까지 면접 대비를 위해 순차적으로
              빌드업하는 22편 학습 허브입니다.
            </p>
            <p className="mt-4 font-mono text-[12px] text-muted tabular-nums">
              {stats.publishedCount} / {stats.totalCount} Published ·{" "}
              {stages.length} Progressive Stages
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-10 px-6 py-10 sm:py-14">
        <section aria-label="5단계 학습 로드맵" className="border-y border-rule">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule py-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              5-Stage Learning Path
            </p>
            <p className="text-[13px] text-body">
              하드웨어/OS 기초에서 실전 시스템 디자인까지 단계별로 연결합니다.
            </p>
          </div>
          <ol className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {stages.map((stage) => {
              const progress = stats.stageProgress[stage.id];
              return (
                <li
                  key={stage.id}
                  className="px-0 py-3 sm:px-3.5 sm:first:pl-0 lg:py-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] tabular-nums">
                    <span className="font-semibold text-ink">{stage.code}</span>
                    <span className="text-muted">
                      {progress?.published ?? 0}/{progress?.total ?? 0}
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] font-semibold text-ink">
                    {stage.koreanTitle}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-snug text-muted">
                    {stage.focus}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        <StudyHubCatalogClient
          trackId="cs-architecture"
          basePath="/cs-architecture"
          trackLabel="CS & Architecture"
          stages={stages}
          catalog={catalog}
          stats={stats}
          deepDiveCountMap={deepDiveCountMap}
          interviewQaCountMap={interviewQaCountMap}
        />
      </div>
    </div>
  );
}
