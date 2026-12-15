"use client";

import { updateJobApplication } from "@/app/(private)/workspace/jobs/actions";
import {
  JOB_STATUS_BUCKETS,
  JOB_STATUS_OPTIONS,
  countJobStatusBuckets,
  getJobStatusBadgeClass,
  getJobStatusBucket,
  getSafeExternalJobUrl,
  type JobStatusBucket,
} from "@/components/private/job-status";
import type { JobApplicationStatus } from "@/db/schema";
import { ExternalLink, RotateCcw, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";

export interface JobApplicationView {
  id: string;
  notionPageId: string | null;
  title: string;
  company: string;
  position: string;
  postingNumber: string | null;
  jobUrl: string | null;
  normalizedUrl: string;
  status: JobApplicationStatus;
  sourceChannel: string | null;
  coreCompetencies: string[];
  researchedDate: string | null;
  startDate: string | null;
  endDate: string | null;
  appliedDate: string | null;
  fitScore: number | null;
  docVersion: string | null;
  nextAction: string | null;
  retrospective: string | null;
  createdAt: string;
  updatedAt: string;
}

type SortKey =
  | "updated_desc"
  | "researched_desc"
  | "fit_desc"
  | "end_asc"
  | "applied_desc";

interface JobsClientProps {
  initialJobs: JobApplicationView[];
}

export function JobsClient({ initialJobs }: JobsClientProps) {
  const [jobs, setJobs] = useState<JobApplicationView[]>(initialJobs);
  const [statusFilter, setStatusFilter] = useState<"all" | JobStatusBucket>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("updated_desc");
  const [savingIds, setSavingIds] = useState<Set<string>>(() => new Set());
  const [actionError, setActionError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  useEffect(() => {
    setJobs(initialJobs);
  }, [initialJobs]);

  const bucketCounts = useMemo(() => countJobStatusBuckets(jobs), [jobs]);

  const filteredAndSorted = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase();

    const filtered = jobs.filter((job) => {
      if (statusFilter !== "all" && getJobStatusBucket(job) !== statusFilter) {
        return false;
      }

      if (kw) {
        const haystack = [
          job.title,
          job.company,
          job.position,
          job.postingNumber ?? "",
          job.sourceChannel ?? "",
          job.docVersion ?? "",
          job.nextAction ?? "",
          ...job.coreCompetencies,
        ]
          .join("\n")
          .toLowerCase();
        if (!haystack.includes(kw)) return false;
      }

      return true;
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sortBy === "researched_desc") {
        const resA = a.researchedDate ?? "";
        const resB = b.researchedDate ?? "";
        if (resA !== resB) return resB.localeCompare(resA);
        return b.updatedAt.localeCompare(a.updatedAt);
      }

      if (sortBy === "fit_desc") {
        const scoreA = a.fitScore ?? -1;
        const scoreB = b.fitScore ?? -1;
        if (scoreA !== scoreB) return scoreB - scoreA;
        return b.updatedAt.localeCompare(a.updatedAt);
      }

      if (sortBy === "end_asc") {
        const endA = a.endDate ?? "9999-12-31";
        const endB = b.endDate ?? "9999-12-31";
        if (endA !== endB) return endA.localeCompare(endB);
        return (b.fitScore ?? -1) - (a.fitScore ?? -1);
      }

      if (sortBy === "applied_desc") {
        const appA = a.appliedDate ?? "";
        const appB = b.appliedDate ?? "";
        if (appA !== appB) return appB.localeCompare(appA);
        return b.updatedAt.localeCompare(a.updatedAt);
      }

      return b.updatedAt.localeCompare(a.updatedAt);
    });

    return sorted;
  }, [jobs, statusFilter, searchQuery, sortBy]);

  function handleInlineStatusChange(
    job: JobApplicationView,
    nextStatus: JobApplicationStatus,
  ) {
    if (job.status === nextStatus) return;

    const prevStatus = job.status;
    setActionError(null);
    setSavingIds((prev) => new Set(prev).add(job.id));
    setJobs((prev) =>
      prev.map((item) =>
        item.id === job.id ? { ...item, status: nextStatus } : item,
      ),
    );

    startTransition(async () => {
      const result = await updateJobApplication(job.id, { status: nextStatus });
      setSavingIds((prev) => {
        const next = new Set(prev);
        next.delete(job.id);
        return next;
      });

      if (!result.ok) {
        setJobs((prev) =>
          prev.map((item) =>
            item.id === job.id ? { ...item, status: prevStatus } : item,
          ),
        );
        setActionError(result.error);
        return;
      }

      setJobs((prev) =>
        prev.map((item) =>
          item.id === job.id
            ? {
                ...item,
                status: result.item.status,
                updatedAt: result.item.updatedAt,
              }
            : item,
        ),
      );
    });
  }

  function handleResetFilters() {
    setStatusFilter("all");
    setSearchQuery("");
    setSortBy("updated_desc");
  }

  if (jobs.length === 0) {
    return (
      <section className="border border-rule bg-surface p-8">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          Empty CRM
        </p>
        <h2 className="mt-2 text-lg font-semibold text-ink">
          아직 등록된 채용 공고가 없습니다.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Career-OS의{" "}
          <code className="font-mono text-xs">POST /api/ingest/weekly-jobs</code>
          로 기존 Notion 이력 또는 주간 신규 공고를 동기화하면 이 CRM에서
          일괄 관리할 수 있습니다.
        </p>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      {/* Status Filter Chips & Search/Sort */}
      <section className="space-y-4 border border-rule bg-surface p-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
              statusFilter === "all"
                ? "border-accent bg-accent-soft text-accent"
                : "border-rule bg-canvas text-muted hover:text-ink"
            }`}
          >
            <span>전체</span>
            <span className="font-mono tabular-nums">({jobs.length})</span>
          </button>

          {JOB_STATUS_BUCKETS.map((bucket) => {
            const active = statusFilter === bucket;
            return (
              <button
                key={bucket}
                type="button"
                onClick={() => setStatusFilter(bucket)}
                className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-rule bg-canvas text-muted hover:text-ink"
                }`}
              >
                <span>{bucket}</span>
                <span className="font-mono tabular-nums">
                  ({bucketCounts[bucket]})
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="md:col-span-2">
            <label
              htmlFor="jobs-search-input"
              className="mb-1 block font-mono text-xs text-muted"
            >
              회사 · 직무 · 공고번호 검색
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="jobs-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="회사명, 직무, 공고번호, 핵심 역량, 문서 버전 검색"
                className="w-full border border-rule bg-canvas py-2 pr-3 pl-9 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="jobs-sort-select"
              className="mb-1 block font-mono text-xs text-muted"
            >
              정렬 기준
            </label>
            <select
              id="jobs-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="w-full border border-rule bg-canvas px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            >
              <option value="updated_desc">최신 수정순</option>
              <option value="researched_desc">조사일 최신순</option>
              <option value="fit_desc">적합도 높은순</option>
              <option value="end_asc">마감일 임박순</option>
              <option value="applied_desc">지원일 최신순</option>
            </select>
          </div>
        </div>

        {(statusFilter !== "all" || searchQuery.trim() !== "") && (
          <div className="flex items-center justify-between border-t border-rule pt-3 text-xs text-muted">
            <span className="font-mono tabular-nums">
              표시 중: {filteredAndSorted.length} / {jobs.length}건
            </span>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-accent hover:underline"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>필터 초기화</span>
            </button>
          </div>
        )}
      </section>

      {actionError && (
        <div
          role="alert"
          className="border border-warn/40 bg-surface p-3 text-sm text-warn"
        >
          {actionError}
        </div>
      )}

      {/* Editorial Table */}
      {filteredAndSorted.length === 0 ? (
        <div className="border border-rule bg-surface p-8 text-center">
          <p className="text-sm text-muted">조건에 해당하는 공고가 없습니다.</p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-3 inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-canvas px-3 py-1.5 font-mono text-xs text-ink hover:border-accent"
          >
            전체 공고 보기
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto border border-rule bg-canvas">
          <table className="w-full min-w-[940px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-rule bg-surface font-mono text-xs text-muted">
                <th className="px-4 py-3 font-medium">회사 · 지원명</th>
                <th className="px-4 py-3 font-medium">직무</th>
                <th className="px-4 py-3 font-medium">공고번호</th>
                <th className="px-4 py-3 font-medium">상태</th>
                <th className="px-4 py-3 font-medium">적합도</th>
                <th className="px-4 py-3 font-medium">조사일</th>
                <th className="px-4 py-3 font-medium">마감일</th>
                <th className="px-4 py-3 font-medium">지원일</th>
                <th className="px-4 py-3 text-right font-medium">링크</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {filteredAndSorted.map((job) => {
                const bucket = getJobStatusBucket(job);
                const badgeClass = getJobStatusBadgeClass(bucket);
                const externalUrl = getSafeExternalJobUrl(
                  job.jobUrl,
                  job.normalizedUrl,
                );
                const isSaving = savingIds.has(job.id);

                return (
                  <tr
                    key={job.id}
                    className="transition-colors hover:bg-surface/60"
                  >
                    <td className="px-4 py-3.5 align-top">
                      <div className="font-semibold text-ink">
                        <Link
                          href={`/workspace/jobs/${job.id}`}
                          className="hover:text-accent hover:underline"
                        >
                          {job.company || "미상"}
                        </Link>
                      </div>
                      <p className="mt-0.5 text-xs text-muted">{job.title}</p>
                      {(job.sourceChannel || job.coreCompetencies.length > 0) && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {job.sourceChannel && (
                            <span className="border border-rule bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted">
                              {job.sourceChannel}
                            </span>
                          )}
                          {job.coreCompetencies.slice(0, 3).map((comp) => (
                            <span
                              key={comp}
                              className="border border-rule bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-muted"
                            >
                              {comp}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3.5 align-top text-ink">
                      {job.position || "—"}
                    </td>

                    <td className="px-4 py-3.5 align-top font-mono text-xs text-muted tabular-nums">
                      {job.postingNumber || "—"}
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <div className="flex flex-col gap-1">
                        <select
                          aria-label={`${job.company} ${job.position} 상태 변경`}
                          value={job.status}
                          disabled={isSaving}
                          onChange={(e) =>
                            handleInlineStatusChange(
                              job,
                              e.target.value as JobApplicationStatus,
                            )
                          }
                          className={`cursor-pointer border px-2 py-1 text-xs font-medium focus:border-accent focus:outline-none disabled:opacity-60 ${badgeClass}`}
                        >
                          {JOB_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {isSaving && (
                          <span className="font-mono text-[11px] text-muted">
                            저장 중...
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-top font-mono text-xs tabular-nums">
                      {job.fitScore !== null ? (
                        <span
                          className={
                            job.fitScore >= 80
                              ? "font-semibold text-accent"
                              : "text-ink"
                          }
                        >
                          {job.fitScore}점
                        </span>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 align-top font-mono text-xs text-muted tabular-nums">
                      {job.researchedDate || "—"}
                    </td>

                    <td className="px-4 py-3.5 align-top font-mono text-xs text-muted tabular-nums">
                      {job.endDate || "상시/미정"}
                    </td>

                    <td className="px-4 py-3.5 align-top font-mono text-xs text-muted tabular-nums">
                      {job.appliedDate || "—"}
                    </td>

                    <td className="px-4 py-3.5 align-top text-right">
                      <div className="inline-flex items-center gap-2.5 font-mono text-xs">
                        {externalUrl && (
                          <a
                            href={externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-muted hover:text-accent hover:underline"
                          >
                            <span>원문</span>
                            <ExternalLink
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                        <Link
                          href={`/workspace/jobs/${job.id}`}
                          className="border border-rule bg-surface px-2.5 py-1 text-ink transition-colors hover:border-accent hover:text-accent"
                        >
                          상세
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
