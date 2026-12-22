import type { Metadata } from "next";
import { AlgorithmCatalogClient } from "@/components/public/AlgorithmCatalogClient";
import {
  getAlgorithmCatalog,
  getAlgorithmCategories,
  getAlgorithmStats,
} from "@/content/algorithm";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Algorithm",
  description:
    "프로그래머스 고득점 Kit 10개 카테고리 47문제 로드맵과 오늘의집 스타일 5단계 라이브코딩 훈련 노트.",
};

const TRAINING_FRAMEWORK = [
  { step: "01", title: "제약 역산", desc: "N 상한에서 허용 복잡도와 엣지 도출" },
  { step: "02", title: "Baseline", desc: "가장 직관적인 기준선과 병목 정의" },
  { step: "03", title: "복잡도 개선", desc: "정렬·해시·자료구조로 점진 진화 구술" },
  { step: "04", title: "구현 · Dry-Run", desc: "Java/Python 구현, 상태 추적, 실측 검증" },
  { step: "05", title: "후속 확장", desc: "메모리 제약·충돌·외부 정렬 압박 질문" },
] as const;

export default function AlgorithmPage() {
  const categories = getAlgorithmCategories();
  const catalog = getAlgorithmCatalog();
  const stats = getAlgorithmStats();
  const progressPct =
    stats.totalCount > 0
      ? Math.round((stats.publishedCount / stats.totalCount) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <header className="max-w-[780px]">
        <span className="cat-badge cat-badge-algo">
          <span className="cat-badge-dot" aria-hidden="true" />
          Algorithm · Programmers Kit 47
        </span>
        <h1 className="mt-3 text-[32px] font-bold leading-[1.22] tracking-tight text-ink sm:text-[42px]">
          Algorithm
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-body">
          프로그래머스 고득점 Kit 10개 카테고리(47문제) 전체를 오늘의집 스타일 라이브코딩 사고 흐름으로 훈련하는 공개 노트입니다.
          단순 정답 코드가 아니라 제약 역산 → Baseline → 복잡도 개선 → 실측 벤치마크 → 면접관 후속 질문까지 단계별로 기록합니다.
        </p>
      </header>

      {/* Training Framework Banner */}
      <section
        aria-label="라이브코딩 5단계 훈련 프레임워크"
        className="b-card mt-8 p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cat-algo uppercase">
              5-Step Training Framework
            </p>
            <p className="mt-1 text-[14.5px] font-medium text-ink">
              풀이 화면은 기본 <strong>훈련 모드</strong>(Step 1만 펼침)로 열리며, 스스로 접근법을 고민한 뒤 한 단계씩 열어볼 수 있습니다.
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-cat-algo-border bg-cat-algo-bg/70 px-4 py-2.5 text-right">
            <p className="font-mono text-[10.5px] font-semibold tracking-wider text-cat-algo uppercase">
              Progress
            </p>
            <p className="mt-0.5 font-mono text-[15px] font-bold text-cat-algo tabular-nums">
              {stats.publishedCount} / {stats.totalCount} 발행
            </p>
            <div
              className="mt-1.5 h-1.5 w-28 overflow-hidden rounded-full bg-surface"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-cat-algo-dot"
                style={{ width: `${Math.max(progressPct, stats.publishedCount > 0 ? 4 : 0)}%` }}
              />
            </div>
          </div>
        </div>

        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TRAINING_FRAMEWORK.map((item, idx) => (
            <li
              key={item.step}
              className="relative rounded-xl border border-rule bg-cover/70 px-3.5 py-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold text-cat-algo tabular-nums">
                  STEP {item.step}
                </span>
                {idx < TRAINING_FRAMEWORK.length - 1 ? (
                  <span className="hidden font-mono text-[11px] text-muted lg:inline" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-[14px] font-bold text-ink">{item.title}</p>
              <p className="mt-0.5 text-[12.5px] leading-snug text-body">{item.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <AlgorithmCatalogClient
        categories={categories}
        catalog={catalog}
        stats={stats}
      />
    </div>
  );
}
