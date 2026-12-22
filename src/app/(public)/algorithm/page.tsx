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

  return (
    <div>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <header className="max-w-[780px]">
            <span className="cat-badge">
              Algorithm · Programmers Kit {stats.totalCount}
            </span>
            <h1 className="mt-3 text-[32px] font-bold leading-[1.22] tracking-tight text-ink sm:text-[42px]">
              Algorithm
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              프로그래머스 고득점 Kit {categories.length}개 카테고리({stats.totalCount}문제) 전체를 오늘의집 스타일 라이브코딩 사고 흐름으로 훈련하는 공개 노트입니다.
              단순 정답 코드가 아니라 제약 역산 → Baseline → 복잡도 개선 → 실측 벤치마크 → 면접관 후속 질문까지 단계별로 기록합니다.
            </p>
            <p className="mt-4 font-mono text-[12px] text-muted tabular-nums">
              {stats.totalCount} Problems · {categories.length} Categories · Java &amp; Python ·{" "}
              {stats.publishedCount}/{stats.totalCount} Published
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
        {/* 5-Step Training Workflow (Flat Hairline Strip) */}
        <section
          aria-label="라이브코딩 5단계 훈련 프레임워크"
          className="border-y border-rule"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule py-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
              5-Step Training Workflow
            </p>
            <p className="text-[13px] text-body">
              풀이 화면은 기본 <strong className="font-semibold text-ink">훈련 모드</strong>(Step 1만 펼침)로 열립니다.
            </p>
          </div>

          <ol className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {TRAINING_FRAMEWORK.map((item) => (
              <li key={item.step} className="px-0 py-3 sm:px-3.5 sm:first:pl-0 lg:py-3.5">
                <span className="font-mono text-[10.5px] font-medium text-muted tabular-nums">
                  STEP {item.step}
                </span>
                <p className="mt-1 text-[13.5px] font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-muted">{item.desc}</p>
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
    </div>
  );
}
