"use client";

import { useState } from "react";

interface BioToggleProps {
  shortBio: readonly string[];
  detailedBio: readonly string[];
}

type BioMode = "short" | "detailed";

export function BioToggle({ shortBio, detailedBio }: BioToggleProps) {
  const [mode, setMode] = useState<BioMode>("short");
  const paragraphs = mode === "short" ? shortBio : detailedBio;

  return (
    <div className="mt-7">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-widest text-muted uppercase">
          Bio Length
        </span>
        <div
          role="group"
          aria-label="자기소개 길이 선택"
          className="inline-flex rounded-[2px] border border-rule bg-cover p-0.5"
        >
          <button
            type="button"
            onClick={() => setMode("short")}
            aria-pressed={mode === "short"}
            className={
              mode === "short"
                ? "cursor-pointer rounded-[2px] border border-rule-strong bg-surface px-3 py-1 font-mono text-[12px] font-semibold text-ink transition-colors duration-150"
                : "cursor-pointer rounded-[2px] border border-transparent px-3 py-1 font-mono text-[12px] text-muted transition-colors duration-150 hover:text-ink"
            }
          >
            Short
          </button>
          <button
            type="button"
            onClick={() => setMode("detailed")}
            aria-pressed={mode === "detailed"}
            className={
              mode === "detailed"
                ? "cursor-pointer rounded-[2px] border border-rule-strong bg-surface px-3 py-1 font-mono text-[12px] font-semibold text-ink transition-colors duration-150"
                : "cursor-pointer rounded-[2px] border border-transparent px-3 py-1 font-mono text-[12px] text-muted transition-colors duration-150 hover:text-ink"
            }
          >
            Detailed
          </button>
        </div>
      </div>

      <div className="mt-4 max-w-[700px] space-y-3 text-[16.5px] leading-[1.72] text-body">
        {paragraphs.map((paragraph, index) => (
          <p key={`${mode}-${index}`}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
