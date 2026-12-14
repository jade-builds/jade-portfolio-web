import type { JobApplicationStatus } from "@/db/schema";

export type JobStatusBucket =
  | "미작성(공란)"
  | "작성 중"
  | "지원 완료"
  | "서류 합격"
  | "서류 불합격"
  | "면접 진행"
  | "최종 합격"
  | "지원 철회";

export const JOB_STATUS_BUCKETS: readonly JobStatusBucket[] = [
  "미작성(공란)",
  "작성 중",
  "지원 완료",
  "서류 합격",
  "서류 불합격",
  "면접 진행",
  "최종 합격",
  "지원 철회",
] as const;

export const JOB_STATUS_OPTIONS: ReadonlyArray<{
  value: JobApplicationStatus;
  label: string;
}> = [
  { value: "radar", label: "미작성(공란)" },
  { value: "reviewing", label: "작성 중" },
  { value: "applied", label: "지원 완료" },
  { value: "assignment", label: "서류 합격" },
  { value: "rejected", label: "서류 불합격" },
  { value: "interview", label: "면접 진행" },
  { value: "offer", label: "최종 합격" },
] as const;

export interface JobStatusLike {
  status: JobApplicationStatus | string;
  docVersion?: string | null;
  nextAction?: string | null;
  retrospective?: string | null;
}

const WITHDRAWN_RE = /지원\s*철회|철회/;

export function getJobStatusBucket(row: JobStatusLike): JobStatusBucket {
  const raw = String(row.status ?? "").trim().toLowerCase();

  if (
    raw === "지원 철회" ||
    raw === "지원철회" ||
    raw === "withdrawn" ||
    (raw === "rejected" &&
      WITHDRAWN_RE.test(
        `${row.docVersion ?? ""}\n${row.nextAction ?? ""}\n${row.retrospective ?? ""}`,
      ))
  ) {
    return "지원 철회";
  }

  switch (raw) {
    case "":
    case "radar":
    case "미작성":
    case "미작성(공란)":
      return "미작성(공란)";
    case "reviewing":
    case "작성 중":
    case "작성중":
      return "작성 중";
    case "applied":
    case "지원 완료":
    case "지원완료":
      return "지원 완료";
    case "assignment":
    case "서류 합격":
    case "서류합격":
      return "서류 합격";
    case "interview":
    case "면접 진행":
    case "면접진행":
      return "면접 진행";
    case "offer":
    case "최종 합격":
    case "최종합격":
      return "최종 합격";
    case "rejected":
    case "서류 불합격":
    case "서류불합격":
      return "서류 불합격";
    default:
      return "미작성(공란)";
  }
}

export function getJobStatusBadgeClass(bucket: JobStatusBucket): string {
  switch (bucket) {
    case "최종 합격":
    case "면접 진행":
    case "서류 합격":
      return "border-accent bg-accent-soft text-accent";
    case "지원 완료":
    case "작성 중":
      return "border-rule bg-cover text-ink";
    case "서류 불합격":
    case "지원 철회":
      return "border-warn/40 bg-surface text-warn";
    case "미작성(공란)":
    default:
      return "border-rule bg-surface text-muted";
  }
}

export function countJobStatusBuckets(
  rows: readonly JobStatusLike[],
): Record<JobStatusBucket, number> {
  const counts: Record<JobStatusBucket, number> = {
    "미작성(공란)": 0,
    "작성 중": 0,
    "지원 완료": 0,
    "서류 합격": 0,
    "서류 불합격": 0,
    "면접 진행": 0,
    "최종 합격": 0,
    "지원 철회": 0,
  };

  for (const row of rows) {
    const bucket = getJobStatusBucket(row);
    counts[bucket] += 1;
  }

  return counts;
}

export function getSafeExternalJobUrl(
  jobUrl?: string | null,
  normalizedUrl?: string | null,
): string | null {
  for (const candidate of [jobUrl, normalizedUrl]) {
    if (!candidate) continue;
    const trimmed = candidate.trim();
    if (/^https?:\/\//i.test(trimmed)) {
      return trimmed;
    }
  }
  return null;
}
