"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";

export interface DiagramStepMeta {
  label: string;
  caption: string;
}

interface AnimatedDiagramFrameProps {
  title: string;
  subtitle: string;
  steps: readonly DiagramStepMeta[];
  intervalMs?: number;
  children: (activeStep: number) => ReactNode;
}

export function AnimatedDiagramFrame({
  title,
  subtitle,
  steps,
  intervalMs = 2400,
  children,
}: AnimatedDiagramFrameProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying || steps.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, isPlaying, steps.length]);

  const current = steps[activeStep] ?? steps[0];

  return (
    <div className="rounded-[2px] border border-rule bg-surface">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-cover/40 px-4 py-3">
        <div>
          <p className="font-mono text-[10.5px] font-semibold tracking-wider text-accent uppercase">
            Interactive Architecture Flow
          </p>
          <h3 className="text-[14.5px] font-bold text-ink">{title}</h3>
          <p className="text-[12px] text-muted">{subtitle}</p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "애니메이션 일시정지" : "애니메이션 재생"}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-rule bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-rule-strong hover:bg-cover"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveStep(0)}
            aria-label="처음 단계로 리셋"
            className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border border-rule bg-surface px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:border-rule-strong hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="overflow-x-auto bg-canvas px-4 py-5">
        <div className="mx-auto min-w-[560px] max-w-[740px]">
          {children(activeStep)}
        </div>
      </div>

      {/* Step Scrubber & Caption */}
      <div className="space-y-2.5 border-t border-rule bg-surface px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {steps.map((step, idx) => {
            const active = idx === activeStep;
            return (
              <button
                key={step.label}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStep(idx);
                }}
                className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                  active
                    ? "border-accent bg-accent-soft font-semibold text-accent"
                    : "border-rule bg-canvas text-muted hover:border-rule-strong hover:text-ink"
                }`}
              >
                {idx + 1}. {step.label}
              </button>
            );
          })}
        </div>
        <p className="text-[13px] leading-relaxed text-ink">
          <span className="mr-1.5 font-mono text-[11px] font-semibold text-accent">
            STEP {activeStep + 1}/{steps.length}
          </span>
          {current?.caption}
        </p>
      </div>
    </div>
  );
}
