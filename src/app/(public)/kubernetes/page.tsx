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
  const progressPct =
    stats.totalCount > 0
      ? Math.round((stats.publishedCount / stats.totalCount) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <header className="max-w-[780px]">
        <span className="cat-badge cat-badge-k8s">
          <span className="cat-badge-dot" aria-hidden="true" />
          Kubernetes · CKAD Pre-Watch Hub
        </span>
        <h1 className="mt-3 text-[32px] font-bold leading-[1.22] tracking-tight text-ink sm:text-[42px]">
          Kubernetes
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-body">
          공식 Kubernetes 문서(
          <code className="rounded-md border border-rule bg-cover px-1.5 py-0.5 font-mono text-[0.86em] text-ink">
            kubernetes.io/docs
          </code>
          )와 CNCF CKAD 출제 블루프린트를 바탕으로 직접 정리한 10개 섹션·{stats.totalCount}토픽 예습 허브입니다.
          강의를 보기 전에 전체 그림, 핵심 YAML/CLI, 자주 틀리는 함정을 10분 만에 먼저 고정하는 것을 목표로 합니다.
        </p>
      </header>

      {/* Pre-Watch Guide Banner */}
      <section
        aria-label="CKAD 예습 활용 가이드"
        className="b-card mt-8 p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-k8s uppercase">
              CKAD Study Workflow
            </p>
            <p className="mt-1 text-[14.5px] font-medium text-ink">
              영상 시청 전 5단계 예습 루틴 —{" "}
              <span className="text-body">
                상세 개념 학습(Deep Dive)과 체크리스트 상태(localStorage 자동 보존)를 제공합니다.
              </span>
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-cat-k8s-border bg-cat-k8s-bg/70 px-4 py-2.5 text-right">
            <p className="font-mono text-[10.5px] font-semibold tracking-wider text-cat-k8s uppercase">
              Progress
            </p>
            <p className="mt-0.5 font-mono text-[15px] font-bold text-cat-k8s tabular-nums">
              {stats.publishedCount} / {stats.totalCount} 발행
            </p>
            <div
              className="mt-1.5 h-1.5 w-28 overflow-hidden rounded-full bg-surface"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-cat-k8s-dot transition-all"
                style={{
                  width: `${Math.max(progressPct, stats.publishedCount > 0 ? 6 : 0)}%`,
                }}
              />
            </div>
          </div>
        </div>

        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PRE_WATCH_GUIDE.map((item, idx) => (
            <li
              key={item.step}
              className="relative rounded-xl border border-rule bg-cover/70 px-3.5 py-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold text-cat-k8s tabular-nums">
                  STEP {item.step}
                </span>
                {idx < PRE_WATCH_GUIDE.length - 1 ? (
                  <span
                    className="hidden font-mono text-[11px] text-muted lg:inline"
                    aria-hidden="true"
                  >
                    →
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-[14px] font-bold text-ink">
                {item.title}
              </p>
              <p className="mt-0.5 text-[12.5px] leading-snug text-body">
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
  );
}
