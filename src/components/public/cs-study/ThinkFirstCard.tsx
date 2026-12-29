"use client";

import { BrainCircuit, Eye, EyeOff, Lightbulb } from "lucide-react";
import { useState } from "react";
import type { ThinkFirstPrompt } from "@/content/cs-study/types";

interface ThinkFirstCardProps {
  chapterNumber: string;
  prompt: ThinkFirstPrompt;
}

export function ThinkFirstCard({ chapterNumber, prompt }: ThinkFirstCardProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <aside className="rounded-[4px] border border-accent/35 bg-accent-soft/35 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
            Think First · Chapter {chapterNumber} Active Recall
          </span>
        </div>
        <button
          type="button"
          onClick={() => setRevealed((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-[2px] border border-accent/40 bg-paper px-3 py-1 font-mono text-[11px] font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {revealed ? (
            <>
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>해설 접기</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>생각 정리 후 해설 보기</span>
            </>
          )}
        </button>
      </div>

      <p className="mt-3 text-[15px] font-semibold leading-relaxed text-ink">
        {prompt.question}
      </p>

      {prompt.hint && !revealed ? (
        <p className="mt-2 font-mono text-[12px] text-muted">
          힌트: {prompt.hint}
        </p>
      ) : null}

      {revealed ? (
        <div className="mt-4 space-y-3 border-t border-accent/25 pt-4">
          <p className="text-[14.5px] leading-relaxed text-body">
            {prompt.answer}
          </p>
          <div className="flex items-start gap-2 rounded-[2px] border border-rule bg-paper px-3.5 py-2.5">
            <Lightbulb
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <p className="text-[13.5px] leading-relaxed text-ink">
              <strong className="font-semibold">실무 적용:</strong>{" "}
              {prompt.backendTakeaway}
            </p>
          </div>
        </div>
      ) : null}
    </aside>
  );
}
