"use client";

import { ArrowUpRight, Maximize2, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { SlideBlock } from "@/content/cs-study/types";

interface SlideFigureProps {
  slide: SlideBlock;
  stageSlug?: string;
  detailHrefBase?: string;
}

export function SlideFigure({
  slide,
  stageSlug,
  detailHrefBase,
}: SlideFigureProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setZoomed(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomed]);

  const slideLabel = `SLIDE ${String(slide.slideNumber).padStart(2, "0")}`;
  const resolvedBase =
    detailHrefBase ?? (stageSlug ? `/cs-architecture/${stageSlug}` : null);
  const detailHref =
    slide.detailSlug && resolvedBase
      ? `${resolvedBase}/${slide.detailSlug}`
      : null;

  return (
    <>
      <figure className="overflow-hidden rounded-[4px] border border-rule bg-cover/60 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-paper/80 px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="rounded-[2px] border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-accent">
              {slideLabel}
            </span>
            <span className="text-[13px] font-semibold text-ink">
              {slide.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {detailHref ? (
              <Link
                href={detailHref}
                className="inline-flex items-center gap-1 rounded-[2px] border border-accent/50 bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-accent no-underline transition-colors hover:bg-accent hover:text-paper"
              >
                <span>세부 개념 페이지</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : null}
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-rule bg-paper px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-ink"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>크게 보기</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="group relative block w-full cursor-zoom-in overflow-hidden bg-[#0a1320] text-left"
          aria-label={`${slide.title} 슬라이드 확대`}
        >
          <img
            src={slide.imagePath}
            alt={slide.title}
            loading="lazy"
            className="aspect-[16/9] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </button>

        <figcaption className="space-y-2.5 border-t border-rule px-4 py-3.5">
          <p className="text-[13.5px] leading-relaxed text-body">
            {slide.caption}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[2px] border border-accent/25 bg-accent-soft/45 px-3 py-2">
            <div className="flex items-start gap-2">
              <Sparkles
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <p className="text-[13px] font-medium leading-snug text-ink">
                {slide.keyInsight}
              </p>
            </div>
            {detailHref ? (
              <Link
                href={detailHref}
                className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-accent no-underline hover:underline"
              >
                <span>깊게 파고들기 →</span>
              </Link>
            ) : null}
          </div>
        </figcaption>
      </figure>

      {zoomed ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${slideLabel} ${slide.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs sm:p-8"
          onClick={() => setZoomed(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[4px] border border-white/15 bg-[#0a1320] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <span className="rounded-[2px] bg-white/10 px-2 py-0.5 font-mono text-[11px] font-semibold">
                  {slideLabel}
                </span>
                <span className="text-[14px] font-semibold">{slide.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="inline-flex items-center gap-1 rounded-[2px] border border-white/20 px-2.5 py-1 font-mono text-[11px] text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ESC</span>
              </button>
            </div>
            <div className="flex max-h-[78vh] items-center justify-center bg-[#070e17] p-2 sm:p-4">
              <img
                src={slide.imagePath}
                alt={slide.title}
                className="max-h-[74vh] w-auto object-contain"
              />
            </div>
            <div className="border-t border-white/10 bg-[#0d1828] px-4 py-2.5 text-[13px] text-white/85">
              {slide.keyInsight}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
