"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CodeCopyEnhancer } from "@/components/public/CodeCopyEnhancer";
import type {
  AlgorithmApproach,
  AlgorithmProblemDetail,
} from "@/content/algorithm/types";

interface AlgorithmDetailClientProps {
  problem: AlgorithmProblemDetail;
  categoryName: string;
  approachSnippetHtml: Record<string, string>;
  implementationHtml: Record<string, string>;
}

type StepNumber = 1 | 2 | 3 | 4 | 5;

const STEP_META: readonly { step: StepNumber; short: string; label: string }[] = [
  { step: 1, short: "Step 1", label: "문제 스펙 · 제약 역산" },
  { step: 2, short: "Step 2", label: "사고 흐름 (3단계 진화)" },
  { step: 3, short: "Step 3", label: "구현 코드 · Dry-Run" },
  { step: 4, short: "Step 4", label: "풀이 결과 · 실측 벤치마크" },
  { step: 5, short: "Step 5", label: "면접관 후속 질문" },
];

function verdictMeta(verdict: AlgorithmApproach["verdict"]): {
  label: string;
  className: string;
} {
  if (verdict === "baseline") {
    return {
      label: "Baseline",
      className: "border-cat-cs-border bg-cat-cs-bg text-cat-cs font-semibold",
    };
  }
  if (verdict === "improved") {
    return {
      label: "1차 개선",
      className: "border-cat-algo-border bg-cat-algo-bg text-cat-algo font-semibold",
    };
  }
  return {
    label: "최적 풀이",
    className: "border-cat-k8s-border bg-cat-k8s-bg text-cat-k8s font-semibold",
  };
}

function formatMs(value: number): string {
  return `${value.toFixed(2)} ms`;
}

export function AlgorithmDetailClient({
  problem,
  categoryName,
  approachSnippetHtml,
  implementationHtml,
}: AlgorithmDetailClientProps) {
  const [trainingMode, setTrainingMode] = useState(true);
  const [openSteps, setOpenSteps] = useState<Set<StepNumber>>(() => new Set([1]));
  const [openApproaches, setOpenApproaches] = useState<Set<string>>(() => new Set());
  const [openFollowUps, setOpenFollowUps] = useState<Set<string>>(() => new Set());

  const [selectedLang, setSelectedLang] = useState<"java" | "python">("java");
  const implementationsByLang = useMemo(() => {
    return {
      java: problem.implementations.filter((impl) => impl.language === "java"),
      python: problem.implementations.filter((impl) => impl.language === "python"),
    };
  }, [problem.implementations]);

  const [selectedImplId, setSelectedImplId] = useState<Record<"java" | "python", string>>({
    java: implementationsByLang.java[0]?.id ?? "",
    python: implementationsByLang.python[0]?.id ?? "",
  });

  const activeImplList = implementationsByLang[selectedLang];
  const activeImpl =
    activeImplList.find((item) => item.id === selectedImplId[selectedLang]) ??
    activeImplList[0];

  const enableTrainingMode = () => {
    setTrainingMode(true);
    setOpenSteps(new Set([1]));
    setOpenApproaches(new Set());
    setOpenFollowUps(new Set());
  };

  const expandAll = () => {
    setTrainingMode(false);
    setOpenSteps(new Set([1, 2, 3, 4, 5]));
    setOpenApproaches(new Set(problem.approaches.map((a) => a.id)));
    setOpenFollowUps(new Set(problem.followUps.map((f) => f.id)));
  };

  const toggleStep = (step: StepNumber) => {
    setOpenSteps((prev) => {
      const next = new Set(prev);
      if (next.has(step)) {
        next.delete(step);
      } else {
        next.add(step);
      }
      return next;
    });
  };

  const jumpToStep = (step: StepNumber) => {
    setOpenSteps((prev) => {
      const next = new Set(prev);
      next.add(step);
      return next;
    });
    const el = document.getElementById(`step-${step}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleApproach = (id: string) => {
    setOpenApproaches((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleFollowUp = (id: string) => {
    setOpenFollowUps((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const openCount = openSteps.size;

  return (
    <CodeCopyEnhancer>
      <div className="mt-8 space-y-8">
        {/* Training Control Bar & Step Progress */}
        <section
          aria-label="훈련 모드 및 단계 진행바"
          className="b-card p-4 sm:p-5 no-print"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={enableTrainingMode}
                aria-pressed={trainingMode}
                className={
                  trainingMode
                    ? "inline-flex items-center gap-1.5 rounded-sm border border-accent bg-accent px-3 py-1.5 font-mono text-[12px] font-medium text-canvas transition-colors"
                    : "inline-flex items-center gap-1.5 rounded-sm border border-rule bg-canvas px-3 py-1.5 font-mono text-[12px] text-muted transition-colors hover:border-accent hover:text-accent"
                }
              >
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>훈련 모드 (단계별 접기)</span>
              </button>

              <button
                type="button"
                onClick={expandAll}
                aria-pressed={!trainingMode}
                className={
                  !trainingMode
                    ? "inline-flex items-center gap-1.5 rounded-sm border border-accent bg-accent-soft px-3 py-1.5 font-mono text-[12px] font-medium text-accent transition-colors"
                    : "inline-flex items-center gap-1.5 rounded-sm border border-rule bg-canvas px-3 py-1.5 font-mono text-[12px] text-muted transition-colors hover:border-accent hover:text-accent"
                }
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>전체 펼치기</span>
              </button>
            </div>

            <span className="font-mono text-[12px] text-muted tabular-nums">
              열린 단계 {openCount} / 5
            </span>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-5">
            {STEP_META.map((item) => {
              const isOpen = openSteps.has(item.step);
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => jumpToStep(item.step)}
                  className={
                    isOpen
                      ? "rounded-xs border border-accent bg-accent-soft px-2.5 py-2 text-left transition-colors"
                      : "rounded-xs border border-rule bg-canvas px-2.5 py-2 text-left transition-colors hover:border-ink/40"
                  }
                >
                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase">
                    <span className={isOpen ? "font-semibold text-accent" : "text-muted"}>
                      {item.short}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${isOpen ? "bg-accent" : "bg-rule"}`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 truncate text-[12px] font-medium text-ink">
                    {item.label}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 1 */}
        <section
          id="step-1"
          className="b-card scroll-mt-24 overflow-hidden"
        >
          <button
            type="button"
            onClick={() => toggleStep(1)}
            aria-expanded={openSteps.has(1)}
            className="flex w-full cursor-pointer items-center justify-between gap-4 border-b border-rule bg-cover/55 px-5 py-4 text-left transition-colors duration-150 hover:bg-cover"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                Step 1 · Problem Spec &amp; Constraints
              </p>
              <h2 className="mt-0.5 text-[19px] font-semibold tracking-tight text-ink">
                문제 스펙 &amp; 제약 조건 역산
              </h2>
            </div>
            {openSteps.has(1) ? (
              <ChevronDown className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            )}
          </button>

          {openSteps.has(1) ? (
            <div data-accordion-content className="space-y-6 p-5 sm:p-6">
              {/* Problem Statement & Sample Cases */}
              {problem.spec.problemStatement.length > 0 ? (
                <div className="rounded-xs border border-rule bg-surface p-4 sm:p-5">
                  <p className="font-mono text-[11px] tracking-wider text-accent uppercase">
                    Problem Statement
                  </p>
                  <h3 className="mt-1 text-[16px] font-semibold text-ink">
                    문제 설명
                  </h3>
                  <div className="mt-2.5 space-y-2.5 text-[14.5px] leading-[1.7] text-ink">
                    {problem.spec.problemStatement.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ) : null}

              {problem.spec.sampleCases.length > 0 ? (
                <div className="space-y-2.5">
                  <h3 className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    입출력 예 및 설명
                  </h3>
                  <div className="overflow-x-auto rounded-xs border border-rule bg-surface">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-rule bg-cover/50 font-mono text-[11px] tracking-wider text-muted uppercase">
                          <th className="px-4 py-2.5 font-medium">
                            입력 (participant / completion)
                          </th>
                          <th className="whitespace-nowrap px-4 py-2.5 font-medium">
                            반환값
                          </th>
                          <th className="px-4 py-2.5 font-medium">설명</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-rule">
                        {problem.spec.sampleCases.map((sample, idx) => (
                          <tr key={idx} className="align-top">
                            <td className="min-w-[260px] px-4 py-3">
                              <code className="block whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-ink">
                                {sample.input}
                              </code>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 font-mono text-[12.5px] font-medium text-accent">
                              <code>{sample.output}</code>
                            </td>
                            <td className="min-w-[240px] px-4 py-3 leading-relaxed text-ink">
                              {sample.explanation}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}

              <p className="max-w-[760px] text-[15.5px] leading-[1.7] text-ink">
                {problem.spec.summary}
              </p>

              {/* Signatures */}
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-xs border border-rule bg-surface px-4 py-3">
                  <p className="font-mono text-[10.5px] tracking-wider text-muted uppercase">
                    Java Signature
                  </p>
                  <code className="mt-1 block overflow-x-auto text-[12.5px] text-ink">
                    {problem.spec.signature.java}
                  </code>
                </div>
                <div className="rounded-xs border border-rule bg-surface px-4 py-3">
                  <p className="font-mono text-[10.5px] tracking-wider text-muted uppercase">
                    Python Signature
                  </p>
                  <code className="mt-1 block overflow-x-auto text-[12.5px] text-ink">
                    {problem.spec.signature.python}
                  </code>
                </div>
              </div>

              {/* I/O */}
              <div className="grid gap-4 border-y border-rule py-4 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Input
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[14px] text-ink">
                    {problem.spec.inputOutput.input.map((line) => (
                      <li key={line} className="leading-relaxed">
                        • {line}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Output
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink">
                    {problem.spec.inputOutput.output}
                  </p>
                </div>
              </div>

              {/* Constraints Table */}
              <div className="overflow-x-auto border border-rule">
                <table className="w-full border-collapse text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-rule bg-surface font-mono text-[11px] tracking-wider text-muted uppercase">
                      <th className="px-4 py-2.5 font-medium">제약 항목</th>
                      <th className="px-4 py-2.5 font-medium">조건</th>
                      <th className="px-4 py-2.5 font-medium">설계 시사점</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {problem.spec.constraints.map((row) => (
                      <tr key={row.label} className="align-top">
                        <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">
                          {row.label}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-[12.5px] text-accent">
                          {row.value}
                        </td>
                        <td className="px-4 py-3 leading-relaxed text-ink">
                          {row.implication}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Complexity Deduction Callout */}
              <div className="callout-b callout-algo p-5">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-cat-algo uppercase">
                  30-Second Complexity Deduction
                </p>
                <h3 className="mt-1 text-[16px] font-bold text-ink">
                  {problem.spec.complexityDeduction.headline}
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-[14px] leading-relaxed text-body">
                  {problem.spec.complexityDeduction.rationale.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              </div>

              {/* Edge Cases & Examples */}
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="callout-b callout-warn p-4">
                  <h3 className="font-mono text-[11px] font-semibold tracking-wider text-cat-cs uppercase">
                    Edge Case Checklist
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-body">
                    {problem.spec.edgeCases.map((edge) => (
                      <li key={edge} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cat-cs-dot" />
                        <span>{edge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xs border border-rule bg-surface p-4">
                  <h3 className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Examples
                  </h3>
                  <div className="mt-2.5 space-y-3">
                    {problem.spec.examples.map((ex) => (
                      <div
                        key={ex.label}
                        className="rounded-xs border border-rule bg-canvas px-3 py-2.5"
                      >
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="font-medium text-ink">{ex.label}</span>
                          <span className="text-accent">→ {ex.output}</span>
                        </div>
                        <code className="mt-1 block overflow-x-auto text-[11.5px] text-muted">
                          {ex.input}
                        </code>
                        <p className="mt-1 text-[12px] text-muted">{ex.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {trainingMode ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-cat-algo-border bg-cat-algo-bg/45 px-4 py-3 no-print">
                  <p className="text-[13.5px] text-muted">
                    스스로 시간복잡도와 자료구조를 떠올렸다면 다음 단계를 열어 비교해 보세요.
                  </p>
                  <button
                    type="button"
                    onClick={() => jumpToStep(2)}
                    className="rounded-sm border border-accent bg-accent-soft px-3 py-1.5 font-mono text-[12px] font-medium text-accent hover:bg-accent hover:text-canvas"
                  >
                    Step 2 사고 흐름 열기 →
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>

        {/* STEP 2 */}
        <section
          id="step-2"
          className="b-card scroll-mt-24 overflow-hidden"
        >
          <button
            type="button"
            onClick={() => toggleStep(2)}
            aria-expanded={openSteps.has(2)}
            className="flex w-full cursor-pointer items-center justify-between gap-4 border-b border-rule bg-cover/55 px-5 py-4 text-left transition-colors duration-150 hover:bg-cover"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                Step 2 · Thinking Evolution (3 Approaches)
              </p>
              <h2 className="mt-0.5 text-[19px] font-semibold tracking-tight text-ink">
                라이브코딩 사고 흐름 — 3단계 진화 &amp; 트레이드오프
              </h2>
            </div>
            {openSteps.has(2) ? (
              <ChevronDown className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            )}
          </button>

          {openSteps.has(2) ? (
            <div data-accordion-content className="space-y-6 p-5 sm:p-6">
              {/* Comparison Matrix */}
              <div className="overflow-x-auto border border-rule">
                <table className="w-full border-collapse text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-rule bg-surface font-mono text-[11px] tracking-wider text-muted uppercase">
                      <th className="px-4 py-2.5 font-medium">접근법</th>
                      <th className="px-4 py-2.5 font-medium">시간복잡도</th>
                      <th className="px-4 py-2.5 font-medium">추가 공간</th>
                      <th className="px-4 py-2.5 font-medium">핵심 트레이드오프</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {problem.approaches.map((approach) => {
                      const badge = verdictMeta(approach.verdict);
                      return (
                        <tr key={approach.id} className="align-top">
                          <td className="px-4 py-3">
                            <span
                              className={`inline-block rounded-xs border px-1.5 py-0.5 font-mono text-[10px] ${badge.className}`}
                            >
                              {badge.label}
                            </span>
                            <p className="mt-1 font-medium text-ink">{approach.title}</p>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 font-mono text-[12.5px] text-accent">
                            {approach.timeComplexity}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 font-mono text-[12.5px] text-ink">
                            {approach.spaceComplexity}
                          </td>
                          <td className="px-4 py-3 text-[13px] leading-relaxed text-muted">
                            {approach.cons[0]}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Individual Approach Accordions */}
              <div className="space-y-3">
                <div className="flex items-center justify-between no-print">
                  <p className="font-mono text-[11.5px] text-muted">
                    Approach 1 → 2 → 3 순서대로 하나씩 열어 구술 스크립트를 점검하세요.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenApproaches(
                        openApproaches.size === problem.approaches.length
                          ? new Set()
                          : new Set(problem.approaches.map((a) => a.id)),
                      )
                    }
                    className="font-mono text-[11.5px] text-accent hover:underline"
                  >
                    {openApproaches.size === problem.approaches.length
                      ? "모두 접기"
                      : "접근법 모두 펼치기"}
                  </button>
                </div>

                {problem.approaches.map((approach) => {
                  const isOpen = openApproaches.has(approach.id);
                  const badge = verdictMeta(approach.verdict);
                  const snippetHtml = approachSnippetHtml[approach.id] ?? "";
                  return (
                    <div
                      key={approach.id}
                      className="rounded-xs border border-rule bg-surface/40"
                    >
                      <button
                        type="button"
                        onClick={() => toggleApproach(approach.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-surface"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-xs border px-2 py-0.5 font-mono text-[10.5px] ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                          <span className="font-mono text-[11.5px] text-muted">
                            {approach.stepLabel}
                          </span>
                          <span className="text-[15.5px] font-semibold text-ink">
                            {approach.title}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                        )}
                      </button>

                      {isOpen ? (
                        <div
                          data-accordion-content
                          className="space-y-4 border-t border-rule bg-canvas p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap gap-2 font-mono text-[11.5px]">
                            <span className="rounded-xs border border-accent/30 bg-accent-soft px-2.5 py-0.5 text-accent">
                              Time: {approach.timeComplexity}
                            </span>
                            <span className="rounded-xs border border-rule bg-surface px-2.5 py-0.5 text-ink">
                              Space: {approach.spaceComplexity}
                            </span>
                          </div>

                          <p className="text-[14.5px] leading-relaxed text-ink">
                            {approach.summary}
                          </p>

                          <blockquote className="callout-b callout-portfolio px-4 py-3.5">
                            <p className="font-mono text-[10.5px] font-semibold tracking-wider text-cat-portfolio uppercase">
                              Interviewer Spoken Script
                            </p>
                            <p className="mt-1.5 text-[14px] leading-relaxed text-ink">
                              “{approach.interviewScript}”
                            </p>
                          </blockquote>

                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-lg border border-cat-k8s-border/70 bg-cat-k8s-bg/45 p-3">
                              <p className="font-mono text-[10.5px] font-semibold tracking-wider text-cat-k8s uppercase">
                                Pros
                              </p>
                              <ul className="mt-1.5 space-y-1 text-[13px] leading-relaxed text-ink">
                                {approach.pros.map((pro) => (
                                  <li key={pro}>+ {pro}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="rounded-lg border border-cat-cs-border/70 bg-cat-cs-bg/45 p-3">
                              <p className="font-mono text-[10.5px] font-semibold tracking-wider text-cat-cs uppercase">
                                Cons
                              </p>
                              <ul className="mt-1.5 space-y-1 text-[13px] leading-relaxed text-ink">
                                {approach.cons.map((con) => (
                                  <li key={con}>− {con}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {snippetHtml ? (
                            <div
                              dangerouslySetInnerHTML={{ __html: snippetHtml }}
                            />
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {trainingMode ? (
                <div className="flex justify-end no-print">
                  <button
                    type="button"
                    onClick={() => jumpToStep(3)}
                    className="rounded-sm border border-accent bg-accent-soft px-3 py-1.5 font-mono text-[12px] font-medium text-accent hover:bg-accent hover:text-canvas"
                  >
                    Step 3 구현 코드 &amp; Dry-Run 열기 →
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>

        {/* STEP 3 */}
        <section
          id="step-3"
          className="b-card scroll-mt-24 overflow-hidden"
        >
          <button
            type="button"
            onClick={() => toggleStep(3)}
            aria-expanded={openSteps.has(3)}
            className="flex w-full cursor-pointer items-center justify-between gap-4 border-b border-rule bg-cover/55 px-5 py-4 text-left transition-colors duration-150 hover:bg-cover"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                Step 3 · Implementation &amp; Dry-Run Trace
              </p>
              <h2 className="mt-0.5 text-[19px] font-semibold tracking-tight text-ink">
                구현 코드 (Java / Python) &amp; 단계별 상태 추적
              </h2>
            </div>
            {openSteps.has(3) ? (
              <ChevronDown className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            )}
          </button>

          {openSteps.has(3) ? (
            <div data-accordion-content className="space-y-8 p-5 sm:p-6">
              {/* Language Switcher */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
                  <div role="tablist" aria-label="구현 언어 선택" className="flex gap-2">
                    {(["java", "python"] as const).map((lang) => {
                      const isActive = selectedLang === lang;
                      return (
                        <button
                          key={lang}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setSelectedLang(lang)}
                          className={
                            isActive
                              ? "rounded-sm border border-accent bg-accent px-3.5 py-1.5 font-mono text-[12px] font-medium text-canvas uppercase"
                              : "rounded-sm border border-rule bg-canvas px-3.5 py-1.5 font-mono text-[12px] text-muted uppercase hover:border-ink/40 hover:text-ink"
                          }
                        >
                          {lang}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeImplList.map((impl) => {
                      const isSelected = activeImpl?.id === impl.id;
                      return (
                        <button
                          key={impl.id}
                          type="button"
                          onClick={() =>
                            setSelectedImplId((prev) => ({
                              ...prev,
                              [selectedLang]: impl.id,
                            }))
                          }
                          className={
                            isSelected
                              ? "rounded-xs border border-accent bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-accent"
                              : "rounded-xs border border-rule bg-surface px-2.5 py-1 font-mono text-[11px] text-muted hover:text-ink"
                          }
                        >
                          {impl.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeImpl ? (
                  <div className="mt-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[14px] leading-relaxed text-ink">
                        {activeImpl.notes}
                      </p>
                      <span className="shrink-0 font-mono text-[11.5px] text-accent">
                        {activeImpl.complexity}
                      </span>
                    </div>

                    <div
                      className="mt-3"
                      dangerouslySetInnerHTML={{
                        __html: implementationHtml[activeImpl.id] ?? "",
                      }}
                    />
                  </div>
                ) : null}
              </div>

              {/* Dry-Run Table */}
              <div className="border-t border-rule pt-6">
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                  Step-by-Step Dry-Run
                </p>
                <h3 className="mt-1 text-[17px] font-semibold text-ink">
                  {problem.dryRun.title}
                </h3>
                <p className="mt-1 font-mono text-[12px] text-muted">
                  {problem.dryRun.inputDescription} → Expected{" "}
                  <span className="font-semibold text-accent">
                    {problem.dryRun.expectedOutput}
                  </span>
                </p>

                <div className="mt-4 overflow-x-auto border border-rule">
                  <table className="w-full border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-rule bg-surface font-mono text-[11px] tracking-wider text-muted uppercase">
                        <th className="w-12 px-3 py-2.5 font-medium">#</th>
                        <th className="whitespace-nowrap px-3 py-2.5 font-medium">단계</th>
                        <th className="whitespace-nowrap px-3 py-2.5 font-medium">연산</th>
                        <th className="px-3 py-2.5 font-medium">HashMap / dict 상태</th>
                        <th className="px-3 py-2.5 font-medium">비고</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rule">
                      {problem.dryRun.steps.map((row) => (
                        <tr key={row.step} className="align-top">
                          <td className="px-3 py-2.5 font-mono text-muted tabular-nums">
                            {row.step}
                          </td>
                          <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[11.5px] text-ink">
                            {row.phase}
                          </td>
                          <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[12px] text-accent">
                            {row.action}
                          </td>
                          <td className="px-3 py-2.5 font-mono text-[12px] text-ink">
                            {row.state}
                          </td>
                          <td className="px-3 py-2.5 text-[12.5px] text-muted">
                            {row.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-3 rounded-xs border border-rule bg-surface px-4 py-2.5 text-[13.5px] text-ink">
                  {problem.dryRun.resultSummary}
                </p>
              </div>

              {trainingMode ? (
                <div className="flex justify-end no-print">
                  <button
                    type="button"
                    onClick={() => jumpToStep(4)}
                    className="rounded-sm border border-accent bg-accent-soft px-3 py-1.5 font-mono text-[12px] font-medium text-accent hover:bg-accent hover:text-canvas"
                  >
                    Step 4 풀이 결과 &amp; 실측 벤치마크 열기 →
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>

        {/* STEP 4 */}
        <section
          id="step-4"
          className="b-card scroll-mt-24 overflow-hidden"
        >
          <button
            type="button"
            onClick={() => toggleStep(4)}
            aria-expanded={openSteps.has(4)}
            className="flex w-full cursor-pointer items-center justify-between gap-4 border-b border-rule bg-cover/55 px-5 py-4 text-left transition-colors duration-150 hover:bg-cover"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                Step 4 · Verification &amp; Benchmark (N = 100,000)
              </p>
              <h2 className="mt-0.5 text-[19px] font-semibold tracking-tight text-ink">
                풀이 결과 &amp; 실측 벤치마크
              </h2>
            </div>
            {openSteps.has(4) ? (
              <ChevronDown className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            )}
          </button>

          {openSteps.has(4) ? (
            <div data-accordion-content className="space-y-8 p-5 sm:p-6">
              {/* Dataset Banner */}
              <div className="rounded-xs border border-rule bg-surface p-4">
                <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
                  Measured Worst-Case Fixture
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink">
                  {problem.executionVerification.datasetSummary.description}
                </p>
                <dl className="mt-3 grid gap-2 border-t border-rule pt-3 font-mono text-[11.5px] sm:grid-cols-4">
                  <div>
                    <dt className="text-muted">participant / completion</dt>
                    <dd className="text-ink tabular-nums">
                      {problem.executionVerification.datasetSummary.nParticipant.toLocaleString()} /{" "}
                      {problem.executionVerification.datasetSummary.nCompletion.toLocaleString()}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">고유 이름 / 중복</dt>
                    <dd className="text-ink tabular-nums">
                      {problem.executionVerification.datasetSummary.uniqueNames.toLocaleString()} /{" "}
                      {problem.executionVerification.datasetSummary.duplicateEntries.toLocaleString()}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">문자열 길이</dt>
                    <dd className="text-ink tabular-nums">
                      {problem.executionVerification.datasetSummary.nameLength} chars
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">미완주 타깃</dt>
                    <dd className="truncate text-accent">
                      {problem.executionVerification.datasetSummary.missingName}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Per-runtime results */}
              {problem.executionVerification.runtimes.map((rt) => {
                const maxMedian = Math.max(
                  ...rt.benchmarks.map((b) => b.medianMs),
                  1,
                );
                return (
                  <div key={rt.language} className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-2">
                      <h3 className="text-[17px] font-semibold text-ink uppercase">
                        {rt.language}{" "}
                        <span className="font-mono text-[13px] font-normal normal-case text-muted">
                          ({rt.runtime})
                        </span>
                      </h3>
                      <span className="font-mono text-[11.5px] text-muted tabular-nums">
                        Warmup {rt.warmupRuns}회 · Measured {rt.measuredRuns}회
                      </span>
                    </div>

                    {/* Visual Bars (Median) */}
                    <div className="space-y-2.5 rounded-xl border border-rule bg-cover/55 p-4">
                      <p className="font-mono text-[10.5px] tracking-wider text-muted uppercase">
                        Median Latency Comparison (Lower is Better)
                      </p>
                      {rt.benchmarks.map((row) => {
                        const widthPct = Math.max(
                          6,
                          Math.round((row.medianMs / maxMedian) * 100),
                        );
                        const isBest = row.ratioVsBest.startsWith("1.00x");
                        return (
                          <div key={row.approachKey} className="space-y-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
                              <span className="font-medium text-ink">
                                {row.label}{" "}
                                <span className="font-mono text-[11px] text-muted">
                                  ({row.complexity})
                                </span>
                              </span>
                              <span className="font-mono text-[12px] text-ink tabular-nums">
                                <strong className={isBest ? "text-accent" : "text-ink"}>
                                  {formatMs(row.medianMs)}
                                </strong>{" "}
                                <span className="text-muted">({row.ratioVsBest})</span>
                              </span>
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-cover">
                              <div
                                className={`h-full rounded-full ${isBest ? "bg-cat-k8s-dot" : "bg-cat-algo-dot/80"}`}
                                style={{ width: `${widthPct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Full Benchmark Table */}
                    <div className="overflow-x-auto border border-rule">
                      <table className="w-full border-collapse text-left font-mono text-[12px] tabular-nums">
                        <thead>
                          <tr className="border-b border-rule bg-surface text-[10.5px] tracking-wider text-muted uppercase">
                            <th className="px-3 py-2.5 font-medium font-sans">Approach</th>
                            <th className="px-3 py-2.5 font-medium">Runs</th>
                            <th className="px-3 py-2.5 font-medium">Median</th>
                            <th className="px-3 py-2.5 font-medium">Mean</th>
                            <th className="px-3 py-2.5 font-medium">Min</th>
                            <th className="px-3 py-2.5 font-medium">p95</th>
                            <th className="px-3 py-2.5 font-medium">Max</th>
                            <th className="px-3 py-2.5 font-medium">vs Best</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-rule">
                          {rt.benchmarks.map((row) => {
                            const isBest = row.ratioVsBest.startsWith("1.00x");
                            return (
                              <tr key={row.approachKey}>
                                <td className="whitespace-nowrap px-3 py-2.5 font-sans text-[13px] font-medium text-ink">
                                  {row.label}
                                </td>
                                <td className="px-3 py-2.5 text-muted">{row.runs}</td>
                                <td
                                  className={`px-3 py-2.5 font-semibold ${isBest ? "text-accent" : "text-ink"}`}
                                >
                                  {row.medianMs.toFixed(4)} ms
                                </td>
                                <td className="px-3 py-2.5 text-ink">
                                  {row.meanMs.toFixed(4)} ms
                                </td>
                                <td className="px-3 py-2.5 text-muted">
                                  {row.minMs.toFixed(4)} ms
                                </td>
                                <td className="px-3 py-2.5 text-ink">
                                  {row.p95Ms.toFixed(4)} ms
                                </td>
                                <td className="px-3 py-2.5 text-muted">
                                  {row.maxMs.toFixed(4)} ms
                                </td>
                                <td className="whitespace-nowrap px-3 py-2.5 text-accent">
                                  {row.ratioVsBest}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    <p className="text-[13.5px] leading-relaxed text-ink">
                      {rt.takeaway}
                    </p>

                    {/* 6 Test Cases Table */}
                    <div className="overflow-x-auto border border-rule">
                      <table className="w-full border-collapse text-left text-[12.5px]">
                        <thead>
                          <tr className="border-b border-rule bg-surface font-mono text-[10.5px] tracking-wider text-muted uppercase">
                            <th className="px-3 py-2 font-medium">Test Case</th>
                            <th className="px-3 py-2 font-medium">N</th>
                            <th className="px-3 py-2 font-medium">Expected</th>
                            <th className="px-3 py-2 font-medium">검증 포인트</th>
                            <th className="px-3 py-2 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-rule">
                          {rt.testCases.map((tc) => (
                            <tr key={tc.caseName}>
                              <td className="whitespace-nowrap px-3 py-2 font-mono text-[11.5px] text-ink">
                                {tc.caseName}
                              </td>
                              <td className="whitespace-nowrap px-3 py-2 font-mono text-[11.5px] text-muted tabular-nums">
                                {tc.n.toLocaleString()}
                              </td>
                              <td className="whitespace-nowrap px-3 py-2 font-mono text-[11.5px] text-ink">
                                {tc.expected}
                              </td>
                              <td className="px-3 py-2 text-muted">{tc.note}</td>
                              <td className="whitespace-nowrap px-3 py-2">
                                <span className="inline-flex items-center gap-1 rounded-md border border-cat-k8s-border bg-cat-k8s-bg px-2 py-0.5 font-mono text-[10.5px] font-semibold text-cat-k8s">
                                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                  {tc.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}

              {/* Honest Notes */}
              <div className="callout-b callout-warn p-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-cat-cs uppercase">
                  Measurement Notes &amp; Boundaries
                </p>
                <ul className="mt-2 space-y-1.5 text-[13.5px] leading-relaxed text-body">
                  {problem.executionVerification.interpretationNotes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>

              {trainingMode ? (
                <div className="flex justify-end no-print">
                  <button
                    type="button"
                    onClick={() => jumpToStep(5)}
                    className="rounded-sm border border-accent bg-accent-soft px-3 py-1.5 font-mono text-[12px] font-medium text-accent hover:bg-accent hover:text-canvas"
                  >
                    Step 5 면접관 후속 질문 열기 →
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>

        {/* STEP 5 */}
        <section
          id="step-5"
          className="b-card scroll-mt-24 overflow-hidden"
        >
          <button
            type="button"
            onClick={() => toggleStep(5)}
            aria-expanded={openSteps.has(5)}
            className="flex w-full cursor-pointer items-center justify-between gap-4 border-b border-rule bg-cover/55 px-5 py-4 text-left transition-colors duration-150 hover:bg-cover"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                Step 5 · Follow-Up Pressure Questions ({problem.followUps.length})
              </p>
              <h2 className="mt-0.5 text-[19px] font-semibold tracking-tight text-ink">
                면접관 후속 개선 질문 (오늘의집 스타일)
              </h2>
            </div>
            {openSteps.has(5) ? (
              <ChevronDown className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            )}
          </button>

          {openSteps.has(5) ? (
            <div data-accordion-content className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 no-print">
                <p className="text-[13.5px] text-muted">
                  질문만 보고 1분간 구두 답변을 연습한 뒤 아코디언을 열어 핵심 포인트를 대조하세요.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setOpenFollowUps(
                      openFollowUps.size === problem.followUps.length
                        ? new Set()
                        : new Set(problem.followUps.map((f) => f.id)),
                    )
                  }
                  className="font-mono text-[11.5px] text-accent hover:underline"
                >
                  {openFollowUps.size === problem.followUps.length
                    ? "모범 답변 모두 접기"
                    : "모범 답변 모두 펼치기"}
                </button>
              </div>

              <div className="space-y-3">
                {problem.followUps.map((fu, idx) => {
                  const isOpen = openFollowUps.has(fu.id);
                  return (
                    <div
                      key={fu.id}
                      className="rounded-xs border border-rule bg-surface/40"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFollowUp(fu.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-surface"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                            <span className="text-accent">Q{idx + 1}</span>
                            <span className="text-rule">·</span>
                            <span className="text-muted">{fu.title}</span>
                          </div>
                          <p className="mt-1.5 text-[15px] font-semibold leading-snug text-ink">
                            “{fu.interviewerQuestion}”
                          </p>
                          <p className="mt-1 text-[12.5px] text-muted">
                            평가 의도: {fu.intent}
                          </p>
                        </div>
                        {isOpen ? (
                          <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                        )}
                      </button>

                      {isOpen ? (
                        <div
                          data-accordion-content
                          className="space-y-4 border-t border-rule bg-canvas p-4 sm:p-5"
                        >
                          <div>
                            <p className="font-mono text-[10.5px] tracking-wider text-accent uppercase">
                              Key Points to Hit
                            </p>
                            <ul className="mt-2 space-y-1.5 text-[13.5px] leading-relaxed text-ink">
                              {fu.keyPoints.map((pt) => (
                                <li key={pt}>• {pt}</li>
                              ))}
                            </ul>
                          </div>

                          <blockquote className="callout-b callout-portfolio px-4 py-3.5">
                            <p className="font-mono text-[10.5px] font-semibold tracking-wider text-cat-portfolio uppercase">
                              Spoken Answer Script
                            </p>
                            <p className="mt-1.5 text-[14px] leading-relaxed text-ink">
                              “{fu.answerScript}”
                            </p>
                          </blockquote>

                          <p className="rounded-lg border border-cat-algo-border/70 bg-cat-algo-bg/45 px-3.5 py-2.5 text-[13px] leading-relaxed text-body">
                            <span className="font-mono text-[11px] font-semibold text-cat-algo uppercase">
                              Trade-off Note:{" "}
                            </span>
                            {fu.tradeoffNote}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </section>

        {/* Bottom Navigation */}
        <nav
          aria-label="Algorithm detail navigation"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-8"
        >
          <Link
            href="/algorithm"
            className="b-card b-card-interactive inline-flex items-center px-4 py-2 font-mono text-[12px] font-medium text-ink no-underline hover:text-cat-algo"
          >
            ← {categoryName} · 전체 47문제 로드맵으로
          </Link>

          <a
            href={problem.programmersUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="b-card b-card-interactive inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[12px] font-medium text-muted no-underline hover:text-accent"
          >
            <span>프로그래머스 원문 문제 풀기 (#{problem.programmersId})</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </CodeCopyEnhancer>
  );
}
