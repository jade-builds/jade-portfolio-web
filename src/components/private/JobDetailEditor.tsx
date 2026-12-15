"use client";

import { updateJobApplication } from "@/app/(private)/workspace/jobs/actions";
import { JOB_STATUS_OPTIONS } from "@/components/private/job-status";
import type { JobApplicationStatus } from "@/db/schema";
import { Save } from "lucide-react";
import { useState, useTransition } from "react";

interface JobDetailEditorProps {
  jobId: string;
  initialStatus: JobApplicationStatus;
  initialResearchedDate: string | null;
  initialAppliedDate: string | null;
  initialDocVersion: string | null;
  initialNextAction: string | null;
  initialRetrospective: string | null;
}

export function JobDetailEditor({
  jobId,
  initialStatus,
  initialResearchedDate,
  initialAppliedDate,
  initialDocVersion,
  initialNextAction,
  initialRetrospective,
}: JobDetailEditorProps) {
  const [status, setStatus] = useState<JobApplicationStatus>(initialStatus);
  const [researchedDate, setResearchedDate] = useState(
    initialResearchedDate ?? "",
  );
  const [appliedDate, setAppliedDate] = useState(initialAppliedDate ?? "");
  const [docVersion, setDocVersion] = useState(initialDocVersion ?? "");
  const [nextAction, setNextAction] = useState(initialNextAction ?? "");
  const [retrospective, setRetrospective] = useState(
    initialRetrospective ?? "",
  );
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    startTransition(async () => {
      const result = await updateJobApplication(jobId, {
        status,
        researchedDate: researchedDate.trim() || null,
        appliedDate: appliedDate.trim() || null,
        docVersion: docVersion.trim() || null,
        nextAction: nextAction.trim() || null,
        retrospective: retrospective.trim() || null,
      });

      if (!result.ok) {
        setFeedback({ type: "error", message: result.error });
        return;
      }

      setStatus(result.item.status);
      setResearchedDate(result.item.researchedDate ?? "");
      setAppliedDate(result.item.appliedDate ?? "");
      setDocVersion(result.item.docVersion ?? "");
      setNextAction(result.item.nextAction ?? "");
      setRetrospective(result.item.retrospective ?? "");
      setFeedback({
        type: "success",
        message: "변경 사항이 저장되었습니다.",
      });
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-rule bg-surface p-6"
    >
      <div className="border-b border-rule pb-3">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          Application Tracking Editor
        </p>
        <h2 className="mt-1 text-lg font-semibold text-ink">
          지원 상태 · 문서 · 회고 관리
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="job-editor-status"
            className="mb-1.5 block font-mono text-xs text-muted"
          >
            진행 상태
          </label>
          <select
            id="job-editor-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as JobApplicationStatus)}
            className="w-full border border-rule bg-canvas px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {JOB_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="job-editor-researched-date"
            className="mb-1.5 block font-mono text-xs text-muted"
          >
            조사일 (YYYY-MM-DD)
          </label>
          <input
            id="job-editor-researched-date"
            type="date"
            value={researchedDate}
            onChange={(e) => setResearchedDate(e.target.value)}
            className="w-full border border-rule bg-canvas px-3 py-2 font-mono text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="job-editor-applied-date"
            className="mb-1.5 block font-mono text-xs text-muted"
          >
            지원일 (YYYY-MM-DD)
          </label>
          <input
            id="job-editor-applied-date"
            type="date"
            value={appliedDate}
            onChange={(e) => setAppliedDate(e.target.value)}
            className="w-full border border-rule bg-canvas px-3 py-2 font-mono text-sm text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="job-editor-doc-version"
          className="mb-1.5 block font-mono text-xs text-muted"
        >
          문서 버전
        </label>
        <input
          id="job-editor-doc-version"
          type="text"
          value={docVersion}
          onChange={(e) => setDocVersion(e.target.value)}
          placeholder="예: 2026-12-14 자동 작성 완료 (이력서 2p · 포트폴리오 9p)"
          className="w-full border border-rule bg-canvas px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="job-editor-next-action"
          className="mb-1.5 block font-mono text-xs text-muted"
        >
          다음 액션
        </label>
        <input
          id="job-editor-next-action"
          type="text"
          value={nextAction}
          onChange={(e) => setNextAction(e.target.value)}
          placeholder="예: 서류 육안 검토 및 지원 제출 / 1차 기술면접 예상 질문 복습"
          className="w-full border border-rule bg-canvas px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="job-editor-retrospective"
          className="mb-1.5 block font-mono text-xs text-muted"
        >
          지원 · 면접 회고 (Retrospective)
        </label>
        <textarea
          id="job-editor-retrospective"
          rows={6}
          value={retrospective}
          onChange={(e) => setRetrospective(e.target.value)}
          placeholder="서류 피드백, 코딩테스트·면접 복기, 보완 포인트를 기록하세요."
          className="w-full border border-rule bg-canvas px-3 py-2.5 text-sm leading-relaxed text-ink placeholder:text-muted focus:border-accent focus:outline-none"
        />
      </div>

      {feedback && (
        <div
          role={feedback.type === "error" ? "alert" : "status"}
          className={`border px-4 py-2.5 text-sm ${
            feedback.type === "error"
              ? "border-warn/40 bg-canvas text-warn"
              : "border-accent/40 bg-accent-soft text-accent"
          }`}
        >
          {feedback.message}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex cursor-pointer items-center gap-2 border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{isPending ? "저장 중..." : "변경 사항 저장"}</span>
        </button>
      </div>
    </form>
  );
}
