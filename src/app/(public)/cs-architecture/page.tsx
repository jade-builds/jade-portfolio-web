import { ArrowRight, BookOpen, Layers, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CS_SLIDE_DEEP_DIVES, CS_STUDY_ARTICLES } from "@/content/cs-study";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "CS & Architecture · Visual-First 학습 허브",
  description:
    "CPU 캐시·OS부터 네트워크 I/O, DB 내부 원리, 분산 시스템 회복 탄력성, 6대 실전 시스템 설계까지 NotebookLM 슬라이드 기반 6단계 시각적 학습 허브.",
};

export default function CsArchitecturePage() {
  const totalSlides = CS_STUDY_ARTICLES.reduce(
    (acc, art) =>
      acc +
      art.chapters.reduce(
        (cAcc, ch) =>
          cAcc +
          ch.blocks.filter(
            (block) =>
              block.type === "slide" || block.type === "case-blueprint",
          ).length,
        0,
      ) +
      (art.heroSlide ? 1 : 0),
    0,
  );

  return (
    <div>
      <section className="theme-hero-backdrop border-b border-rule">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <header className="max-w-3xl">
            <span className="cat-badge">
              Visual-First Study · {CS_STUDY_ARTICLES.length} Stages · {totalSlides} Visuals · {CS_SLIDE_DEEP_DIVES.length} Deep-Dives
            </span>
            <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
              CS &amp; System Architecture
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              하드웨어 0.5ns 캐시에서 출발해 OS, 네트워크, 데이터베이스, 분산
              회복성, 그리고 6대 실전 시스템 디자인까지{" "}
              <strong>슬라이드 도표 + 인터랙티브 랩 + Active Recall</strong>로
              바닥부터 쌓아 올리는 6단계 학습 허브입니다.
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-10 px-6 py-10 sm:py-12">
        {/* Highlighted Slide Deep-Dive Sample */}
        {CS_SLIDE_DEEP_DIVES.length > 0 ? (
          <section className="rounded-[4px] border border-accent/40 bg-accent-soft/35 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>전 슬라이드 세부 개념 페이지 ({CS_SLIDE_DEEP_DIVES.length}편 완비)</span>
                </div>
                <h2 className="text-[17px] font-bold text-ink">
                  추천 시작: Stage 1 · SLIDE 05 — 프로세스 vs 스레드: 메모리 격리와 자원 공유
                </h2>
                <p className="text-[13.5px] text-body">
                  모든 스테이지의 각 슬라이드 카드 상단 &quot;세부 개념 페이지 ↗&quot; 버튼으로 심화 해부 페이지로 바로 이동할 수 있습니다.
                </p>
              </div>
              <Link
                href="/cs-architecture/stage-1-os/slide-05-process-vs-thread"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border border-accent bg-accent px-4 py-2 font-mono text-[12px] font-semibold text-paper no-underline transition-opacity hover:opacity-90"
              >
                <span>SLIDE 05 바로 보기</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        ) : null}

        {/* 6 Stages Grid */}
        <section aria-label="6단계 학습 로드맵" className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
              <h2 className="text-[18px] font-bold text-ink">
                Stage 0 ~ Stage {CS_STUDY_ARTICLES.length - 1} 전체 커리큘럼
              </h2>
            </div>
            <span className="font-mono text-[12px] text-muted">
              Stage 0(전체 지도)부터 순서대로 읽는 것을 권장합니다
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CS_STUDY_ARTICLES.map((article) => {
              const slideCount =
                article.chapters.reduce(
                  (sum, ch) =>
                    sum +
                    ch.blocks.filter(
                      (b) => b.type === "slide" || b.type === "case-blueprint",
                    ).length,
                  0,
                ) + (article.heroSlide ? 1 : 0);
              return (
                <article
                  key={article.slug}
                  className="flex flex-col overflow-hidden rounded-[4px] border border-rule bg-paper transition-colors hover:border-accent"
                >
                  <Link
                    href={`/cs-architecture/${article.slug}`}
                    className="block overflow-hidden border-b border-rule bg-[#0a1320] no-underline"
                  >
                    {article.heroSlide ? (
                      <img
                        src={article.heroSlide.imagePath}
                        alt={article.heroSlide.alt}
                        className="aspect-[16/9] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex aspect-[16/9] flex-col justify-between p-5">
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                          {article.stageLabel}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {(article.heroDiagramSteps ?? []).map((step) => (
                            <span
                              key={step}
                              className="rounded-[2px] border border-white/15 bg-white/5 px-2 py-1 font-mono text-[11px] text-[#e6edf6]"
                            >
                              {step}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-semibold text-accent uppercase">
                          {article.stageLabel}
                        </span>
                        <span className="text-muted tabular-nums">
                          {article.episodeNumber} · {slideCount} Slides ·{" "}
                          {article.readingMinutes}분
                        </span>
                      </div>
                      <h3 className="mt-2 text-[19px] font-bold leading-snug text-ink">
                        <Link
                          href={`/cs-architecture/${article.slug}`}
                          className="no-underline hover:text-accent"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-body">
                        {article.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-rule pt-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-muted">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{article.chapters.length} Chapters</span>
                      </span>
                      <Link
                        href={`/cs-architecture/${article.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-accent no-underline hover:underline"
                      >
                        <span>학습 시작하기</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
