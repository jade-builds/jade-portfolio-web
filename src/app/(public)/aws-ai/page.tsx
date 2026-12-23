import type { Metadata } from "next";
import { AwsAiCatalogClient } from "@/components/public/AwsAiCatalogClient";
import {
  getAwsAiCatalog,
  getAwsAiDomains,
  getAwsAiStats,
  getPublishedAwsAiTopics,
} from "@/content/aws-ai";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "AWS Certified AI Practitioner (AIF-C01) 학습 허브",
  description:
    "공식 AWS AIF-C01 출제 가이드 5개 도메인 기반 18편 한국어 개념·아키텍처·연습문항 학습 허브.",
};

export default function AwsAiPage() {
  const domains = getAwsAiDomains();
  const catalog = getAwsAiCatalog();
  const stats = getAwsAiStats();
  const publishedTopics = getPublishedAwsAiTopics();

  const deepDiveCountMap: Record<string, number> = Object.fromEntries(
    publishedTopics.map((detail) => [
      detail.slug,
      detail.deepDiveConcepts.length,
    ]),
  );
  const questionCountMap: Record<string, number> = Object.fromEntries(
    publishedTopics.map((detail) => [
      detail.slug,
      detail.practiceQuestions.length,
    ]),
  );

  return (
    <div>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <header className="max-w-[780px]">
            <span className="cat-badge">
              AWS Certified AI Practitioner · AIF-C01 Korean
            </span>
            <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
              AWS AI Practitioner
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              공식{" "}
              <code className="rounded-[2px] border border-rule bg-cover px-1.5 py-0.5 font-mono text-[0.86em] text-ink">
                AIF-C01
              </code>{" "}
              출제 가이드 5개 도메인(20% · 24% · 28% · 14% · 14%)을 바탕으로
              구성한 18편 한국어 학습 허브입니다. 핵심 개념 4단 정리, 아키텍처
              다이어그램, 시나리오 선택 매트릭스, 자체 제작 인터랙티브
              연습문항을 제공합니다.
            </p>
            <p className="mt-4 font-mono text-[12px] text-muted tabular-nums">
              {stats.publishedCount} / {stats.totalCount} Published ·{" "}
              {domains.length} Official Domains · AIF-C01 Korean
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
        {/* Official 5-Domain Weight Strip (Flat Hairline Grid) */}
        <section
          aria-label="AIF-C01 공식 5개 도메인 비중"
          className="border-y border-rule"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule py-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              AIF-C01 Official Exam Domains
            </p>
            <p className="text-[13px] text-body">
              도메인 비중 순서를 기준으로 단계별 학습 노트를 발행합니다.
            </p>
          </div>

          <ol className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {domains.map((domain) => {
              const progress = stats.domainProgress[domain.id];
              return (
                <li
                  key={domain.id}
                  className="px-0 py-3 sm:px-3.5 sm:first:pl-0 lg:py-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] tabular-nums">
                    <span className="font-semibold text-ink">
                      {domain.code} · {domain.weight}
                    </span>
                    <span className="text-muted">
                      {progress.published}/{progress.total}
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] font-semibold text-ink">
                    {domain.koreanTitle}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-snug text-muted">
                    {domain.title}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        <AwsAiCatalogClient
          domains={domains}
          catalog={catalog}
          stats={stats}
          deepDiveCountBySlug={deepDiveCountMap}
          questionCountBySlug={questionCountMap}
        />
      </div>
    </div>
  );
}
