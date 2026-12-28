import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { DrawioFlowViewer } from "@/components/public/diagrams/DrawioFlowViewer";
import { DRAWIO_SAMPLES } from "@/content/diagrams/drawio-samples";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Draw.io + TSX 플로우 아키텍처 샘플 5종",
  description:
    "Algorithm, Kubernetes, CS & Architecture, Kafka, Redis 카테고리별 Draw.io 기반 아키텍처 및 TSX 플로우 오버레이 샘플.",
};

export default function DiagramSamplesPage() {
  const sampleList = Object.values(DRAWIO_SAMPLES);

  return (
    <div>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <span className="cat-badge">
            Draw.io (.drawio XML) + TSX Flow Overlay · 5 Categories
          </span>
          <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
            Draw.io 기반 아키텍처 &amp; TSX 플로우 샘플
          </h1>
          <p className="mt-3 max-w-[760px] text-[15.5px] leading-relaxed text-body">
            각 카테고리의 아키텍처 구조는 표준 <code>.drawio</code> XML 파일로
            정의하고, 알고리즘·데이터 흐름이 중요한 구간은 TSX 상태 칩과 패킷
            애니메이션으로 겹쳐 보여주는 샘플 5종입니다.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-6 py-10 sm:py-14">
        {sampleList.map((sample) => (
          <section key={sample.id} className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-2">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  {sample.category}
                </span>
                <h2 className="mt-0.5 text-[20px] font-bold text-ink">
                  {sample.title}
                </h2>
              </div>
              <Link
                href={sample.postHref}
                className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-accent no-underline hover:underline"
              >
                <span>실제 게시물에서 보기</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <DrawioFlowViewer
              title={sample.title}
              subtitle={sample.subtitle}
              xml={sample.xml}
              downloadHref={sample.downloadHref}
              flowSteps={sample.flowSteps}
            />
          </section>
        ))}
      </div>
    </div>
  );
}
