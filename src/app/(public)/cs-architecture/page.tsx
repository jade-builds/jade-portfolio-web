import type { Metadata } from "next";
import { CsCatalogClient } from "@/components/public/CsCatalogClient";
import {
  getCsCatalog,
  getCsStages,
  getCsStats,
} from "@/content/cs-architecture";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "CS & Architecture 면접 대비 학습 허브",
  description:
    "CPU 캐시·OS·네트워크·DB 내부 원리부터 분산 아키텍처 패턴과 6대 실전 시스템 디자인까지 Micro→Macro 순차 학습 허브.",
};

export default function CsArchitecturePage() {
  const stages = getCsStages();
  const catalog = getCsCatalog();
  const stats = getCsStats();

  return (
    <div>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <header className="max-w-[780px]">
            <span className="cat-badge">
              Micro → Macro Blueprint · 5 Acts · {stats.totalCount} Topics
            </span>
            <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
              CS &amp; System Architecture
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              하드웨어(CPU 캐시·OS)에서 시작해 네트워크·데이터베이스 내부 원리,
              분산 시스템 패턴, 그리고 6대 실전 시스템 디자인 청사진까지{" "}
              <strong>“왜 다음 단계 아키텍처가 필요한가”</strong>라는 인과
              흐름으로 연결한 {stats.totalCount}편 학습 허브입니다.
            </p>
            <p className="mt-4 font-mono text-[12px] text-muted tabular-nums">
              {stats.publishedCount} / {stats.totalCount} Published ·{" "}
              {stages.length} Acts (Micro → Macro)
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-10 px-6 py-10 sm:py-14">
        <section aria-label="5막 학습 흐름" className="border-y border-rule">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule py-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              5-Act Engineering Blueprint
            </p>
            <p className="text-[13px] text-body">
              각 단계의 한계점이 다음 단계 아키텍처의 출발점이 됩니다.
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
                    <span className="font-semibold text-accent">
                      {stage.actLabel}
                    </span>
                    <span className="text-muted">
                      {progress?.published ?? 0}/{progress?.total ?? 0}
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] font-semibold text-ink">
                    {stage.koreanTitle}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-muted">
                    {stage.corePrinciple}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        <CsCatalogClient stages={stages} catalog={catalog} stats={stats} />
      </div>
    </div>
  );
}
