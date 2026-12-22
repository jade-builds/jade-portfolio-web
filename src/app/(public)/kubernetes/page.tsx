import type { Metadata } from "next";
import { KubernetesCatalogClient } from "@/components/public/KubernetesCatalogClient";
import {
  getK8sCatalog,
  getK8sSections,
  getK8sStats,
  getPublishedK8sTopics,
} from "@/content/kubernetes";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Kubernetes · CKAD 예습 허브",
  description:
    "공식 Kubernetes 문서(kubernetes.io/docs)와 CNCF CKAD 블루프린트 기반 10개 섹션 33토픽 영상 시청 전 예습 허브.",
};

const PRE_WATCH_GUIDE = [
  {
    step: "01",
    title: "1분 예습 요약",
    desc: "핵심 목표와 사전 배경을 1분 안에 압축 파악",
  },
  {
    step: "02",
    title: "핵심 개념 상세 학습",
    desc: "Why·How·필드표·비교표·멘탈 모델로 원리 정독",
  },
  {
    step: "03",
    title: "아키텍처 · YAML/kubectl",
    desc: "구조도와 --dry-run=client 실전 명령어 익히기",
  },
  {
    step: "04",
    title: "CKAD 시험 함정",
    desc: "실전에서 자주 틀리는 스펙·네임스페이스 점검",
  },
  {
    step: "05",
    title: "강의 시청 & 체크",
    desc: "체크리스트에 시청 전·후 이해 상태를 로컬 저장",
  },
] as const;

export default function KubernetesPage() {
  const sections = getK8sSections();
  const catalog = getK8sCatalog();
  const stats = getK8sStats();
  const publishedTopics = getPublishedK8sTopics();
  const deepDiveCountMap: Record<string, number> = Object.fromEntries(
    publishedTopics.map((detail) => [detail.slug, detail.deepDiveConcepts.length]),
  );

  return (
    <div>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <header className="max-w-[760px]">
            <span className="cat-badge">
              Kubernetes · CKAD Pre-Watch Hub
            </span>
            <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
              Kubernetes
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              공식 Kubernetes 문서(
              <code className="rounded-[2px] border border-rule bg-cover px-1.5 py-0.5 font-mono text-[0.86em] text-ink">
                kubernetes.io/docs
              </code>
              )와 CNCF CKAD 출제 블루프린트를 바탕으로 직접 정리한 {sections.length}개 섹션·{stats.totalCount}토픽 예습 허브입니다.
              강의를 보기 전에 전체 그림, 핵심 YAML/CLI, 자주 틀리는 함정을 10분 만에 먼저 고정하는 것을 목표로 합니다.
            </p>
            <p className="mt-4 font-mono text-[12px] text-muted tabular-nums">
              {stats.totalCount} Topics · {sections.length} Sections · CKAD Pre-Watch ·{" "}
              {stats.publishedCount}/{stats.totalCount} Published
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
        {/* Pre-Watch Study Workflow (Flat Hairline Strip) */}
        <section
          aria-label="CKAD 예습 활용 가이드"
          className="border-y border-rule"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule py-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              CKAD Study Workflow
            </p>
            <p className="text-[13px] text-body">
              상세 개념 학습(Deep Dive)과 체크리스트 상태(localStorage 자동 보존)를 제공합니다.
            </p>
          </div>

          <ol className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {PRE_WATCH_GUIDE.map((item) => (
              <li key={item.step} className="px-0 py-3 sm:px-3.5 sm:first:pl-0 lg:py-3.5">
                <span className="font-mono text-[10.5px] font-medium text-muted tabular-nums">
                  STEP {item.step}
                </span>
                <p className="mt-1 text-[13.5px] font-semibold text-ink">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-muted">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <KubernetesCatalogClient
          sections={sections}
          catalog={catalog}
          stats={stats}
          deepDiveCountBySlug={deepDiveCountMap}
        />
      </div>
    </div>
  );
}
