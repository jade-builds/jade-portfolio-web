import type { Metadata } from "next";
import { StudyHubCatalogClient } from "@/components/public/StudyHubCatalogClient";
import {
  getKafkaCatalog,
  getKafkaStages,
  getKafkaStats,
  getPublishedKafkaTopics,
} from "@/content/kafka";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Apache Kafka 아키텍처 & 운영 학습 허브",
  description:
    "분산 커밋 로그, Page Cache/Zero-copy, ISR·KRaft, 리밸런싱·EOS, Outbox/CDC까지 12편 Kafka 면접 대비 학습 허브.",
};

export default function KafkaPage() {
  const stages = getKafkaStages();
  const catalog = getKafkaCatalog();
  const stats = getKafkaStats();
  const publishedTopics = getPublishedKafkaTopics();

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
              Apache Kafka · Distributed Event Streaming · 12 Topics
            </span>
            <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
              Apache Kafka
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              전통적 메시지 큐와의 차이부터 Topic/Partition/Segment, OS Page
              Cache &amp; Zero-copy, ISR·KRaft, CooperativeSticky 리밸런싱,
              Idempotent/EOS, 그리고 Outbox·CDC 실무 패턴까지 순차 학습하는
              12편 허브입니다.
            </p>
            <p className="mt-4 font-mono text-[12px] text-muted tabular-nums">
              {stats.publishedCount} / {stats.totalCount} Published ·{" "}
              {stages.length} Progressive Stages
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-10 px-6 py-10 sm:py-14">
        <section aria-label="Kafka 4단계 학습 로드맵" className="border-y border-rule">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule py-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              4-Stage Kafka Learning Path
            </p>
            <p className="text-[13px] text-body">
              커밋 로그 기초에서 분산 복제·전송 보장·운영 패턴까지 단계별로 정리합니다.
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
          trackId="kafka"
          basePath="/kafka"
          trackLabel="Kafka"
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
