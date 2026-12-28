import type { Metadata } from "next";
import { StudyHubCatalogClient } from "@/components/public/StudyHubCatalogClient";
import {
  getPublishedRedisTopics,
  getRedisCatalog,
  getRedisStages,
  getRedisStats,
} from "@/content/redis";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Redis 아키텍처 · 자료구조 · 운영 학습 허브",
  description:
    "싱글 스레드 이벤트 루프, redisObject, ZSet/Streams, RDB/AOF, Sentinel/Cluster, 캐시 스탬피드·분산 락까지 12편 Redis 학습 허브.",
};

export default function RedisPage() {
  const stages = getRedisStages();
  const catalog = getRedisCatalog();
  const stats = getRedisStats();
  const publishedTopics = getPublishedRedisTopics();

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
              Redis · In-Memory Data Store · 12 Topics
            </span>
            <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
              Redis
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              싱글 스레드 이벤트 루프와 `redisObject` 인코딩, SkipList/Streams
              자료구조, RDB·AOF 영속성과 Sentinel·Cluster 샤딩, 그리고 캐시
              스탬피드·분산 락 실무 패턴까지 순차 학습하는 12편 허브입니다.
            </p>
            <p className="mt-4 font-mono text-[12px] text-muted tabular-nums">
              {stats.publishedCount} / {stats.totalCount} Published ·{" "}
              {stages.length} Progressive Stages
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-10 px-6 py-10 sm:py-14">
        <section aria-label="Redis 4단계 학습 로드맵" className="border-y border-rule">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule py-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              4-Stage Redis Learning Path
            </p>
            <p className="text-[13px] text-body">
              이벤트 루프·메모리 구조에서 HA/클러스터·장애 대응·분산 락까지 연결합니다.
            </p>
          </div>
          <ol className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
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
          trackId="redis"
          basePath="/redis"
          trackLabel="Redis"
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
