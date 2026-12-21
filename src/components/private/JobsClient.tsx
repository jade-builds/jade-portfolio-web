"use client";

import {
  bulkDeleteJobApplications,
  bulkUpdateJobApplications,
  updateJobApplication,
  type BulkUpdateJobApplicationsInput,
} from "@/app/(private)/workspace/jobs/actions";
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
import { formatDateIso } from "@/lib/site";
import { ExternalLink, RotateCcw, Search, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";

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
  statusChangedAt: string | null;
}

type SortColumn =
  | "updatedAt"
  | "company"
  | "position"
  | "postingNumber"
  | "status"
  | "fitScore"
  | "researchedDate"
  | "statusChangedAt"
  | "endDate"
  | "appliedDate";

type SortDirection = "asc" | "desc";

interface SortState {
  column: SortColumn;
  direction: SortDirection;
}

const SORT_STORAGE_KEY = "jade-workspace-jobs-sort-v1";
const DEFAULT_SORT: SortState = { column: "updatedAt", direction: "desc" };
const BULK_CHUNK_SIZE = 100;

const COLUMN_LABELS: Record<SortColumn, string> = {
  updatedAt: "최신 수정일",
  company: "회사 · 지원명",
  position: "직무",
  postingNumber: "공고번호",
  status: "상태",
  fitScore: "적합도",
  researchedDate: "조사일",
  statusChangedAt: "상태 변경일",
  endDate: "마감일",
  appliedDate: "지원일",
};

const DEFAULT_COLUMN_DIRECTION: Record<SortColumn, SortDirection> = {
  updatedAt: "desc",
  company: "asc",
  position: "asc",
  postingNumber: "asc",
  status: "asc",
  fitScore: "desc",
  researchedDate: "desc",
  statusChangedAt: "desc",
  endDate: "asc",
  appliedDate: "desc",
};

const PRESET_SORT_OPTIONS: ReadonlyArray<{
  value: `${SortColumn}:${SortDirection}`;
  label: string;
}> = [
  { value: "updatedAt:desc", label: "최신 수정순" },
  { value: "researchedDate:desc", label: "조사일 최신순" },
  { value: "statusChangedAt:desc", label: "상태 변경일 최신순" },
  { value: "fitScore:desc", label: "적합도 높은순" },
  { value: "endDate:asc", label: "마감일 임박순" },
  { value: "appliedDate:desc", label: "지원일 최신순" },
  { value: "company:asc", label: "회사명 가나다순" },
];

const SORTABLE_COLUMNS = new Set<SortColumn>(
  Object.keys(COLUMN_LABELS) as SortColumn[],
);

function isValidSortColumn(value: string): value is SortColumn {
  return SORTABLE_COLUMNS.has(value as SortColumn);
}

function formatKstDate(value: string | null): string {
  if (!value) return "—";
  return formatDateIso(value) || "—";
}

function compareNullable<T>(
  aVal: T | null | undefined,
  bVal: T | null | undefined,
  direction: SortDirection,
  compareNonNull: (a: T, b: T) => number,
): number {
  const aEmpty = aVal === null || aVal === undefined || aVal === "";
  const bEmpty = bVal === null || bVal === undefined || bVal === "";
  if (aEmpty && bEmpty) return 0;
  if (aEmpty) return 1;
  if (bEmpty) return -1;
  const cmp = compareNonNull(aVal as T, bVal as T);
  return direction === "asc" ? cmp : -cmp;
}

function compareJobs(
  a: JobApplicationView,
  b: JobApplicationView,
  sort: SortState,
): number {
  let primary = 0;

  switch (sort.column) {
    case "company": {
      const aText = (a.company || a.title).trim();
      const bText = (b.company || b.title).trim();
      primary = compareNullable(aText, bText, sort.direction, (x, y) => {
        const compCmp = x.localeCompare(y, "ko", { sensitivity: "base" });
        if (compCmp !== 0) return compCmp;
        return a.title.localeCompare(b.title, "ko", { sensitivity: "base" });
      });
      break;
    }
    case "position":
      primary = compareNullable(
        a.position.trim() || null,
        b.position.trim() || null,
        sort.direction,
        (x, y) => x.localeCompare(y, "ko", { sensitivity: "base" }),
      );
      break;
    case "postingNumber":
      primary = compareNullable(
        a.postingNumber?.trim() || null,
        b.postingNumber?.trim() || null,
        sort.direction,
        (x, y) => x.localeCompare(y, "ko", { numeric: true, sensitivity: "base" }),
      );
      break;
    case "status": {
      const aRank = JOB_STATUS_BUCKETS.indexOf(getJobStatusBucket(a));
      const bRank = JOB_STATUS_BUCKETS.indexOf(getJobStatusBucket(b));
      primary = compareNullable(aRank, bRank, sort.direction, (x, y) => x - y);
      break;
    }
    case "fitScore":
      primary = compareNullable(
        a.fitScore,
        b.fitScore,
        sort.direction,
        (x, y) => x - y,
      );
      break;
    case "researchedDate":
      primary = compareNullable(
        a.researchedDate?.trim() || null,
        b.researchedDate?.trim() || null,
        sort.direction,
        (x, y) => x.localeCompare(y),
      );
      break;
    case "statusChangedAt":
      primary = compareNullable(
        a.statusChangedAt?.trim() || null,
        b.statusChangedAt?.trim() || null,
        sort.direction,
        (x, y) => x.localeCompare(y),
      );
      break;
    case "endDate":
      primary = compareNullable(
        a.endDate?.trim() || null,
        b.endDate?.trim() || null,
        sort.direction,
        (x, y) => x.localeCompare(y),
      );
      break;
    case "appliedDate":
      primary = compareNullable(
        a.appliedDate?.trim() || null,
        b.appliedDate?.trim() || null,
        sort.direction,
        (x, y) => x.localeCompare(y),
      );
      break;
    case "updatedAt":
    default:
      primary = compareNullable(
        a.updatedAt,
        b.updatedAt,
        sort.direction,
        (x, y) => x.localeCompare(y),
      );
      break;
  }

  if (primary !== 0) return primary;
  if (sort.column === "endDate") {
    const fitDiff = (b.fitScore ?? -1) - (a.fitScore ?? -1);
    if (fitDiff !== 0) return fitDiff;
  }
  return b.updatedAt.localeCompare(a.updatedAt);
}

function chunkArray<T>(items: readonly T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

interface JobsClientProps {
  initialJobs: JobApplicationView[];
}

export function JobsClient({ initialJobs }: JobsClientProps) {
  const [jobs, setJobs] = useState<JobApplicationView[]>(initialJobs);
  const [statusFilter, setStatusFilter] = useState<"all" | JobStatusBucket>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortState, setSortState] = useState<SortState>(DEFAULT_SORT);
  const [savingIds, setSavingIds] = useState<Set<string>>(() => new Set());
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [bulkStatus, setBulkStatus] = useState<"" | JobApplicationStatus>("");
  const [bulkAppliedDate, setBulkAppliedDate] = useState("");
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [isBulkPending, setIsBulkPending] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const headerCheckboxRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setJobs(initialJobs);
    const validIds = new Set(initialJobs.map((j) => j.id));
    setSelectedIds((prev) => {
      if (prev.size === 0) return prev;
      const next = new Set<string>();
      for (const id of prev) {
        if (validIds.has(id)) next.add(id);
      }
      return next.size === prev.size ? prev : next;
    });
  }, [initialJobs]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SORT_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<SortState>;
      if (
        parsed &&
        typeof parsed.column === "string" &&
        isValidSortColumn(parsed.column) &&
        (parsed.direction === "asc" || parsed.direction === "desc")
      ) {
        setSortState({ column: parsed.column, direction: parsed.direction });
      }
    } catch {
      // Ignore storage access or malformed JSON errors
    }
  }, []);

  function updateSortState(next: SortState) {
    setSortState(next);
    try {
      window.localStorage.setItem(SORT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage access errors
    }
  }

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
    sorted.sort((a, b) => compareJobs(a, b, sortState));
    return sorted;
  }, [jobs, statusFilter, searchQuery, sortState]);

  const visibleSelectedCount = useMemo(() => {
    let count = 0;
    for (const job of filteredAndSorted) {
      if (selectedIds.has(job.id)) count += 1;
    }
    return count;
  }, [filteredAndSorted, selectedIds]);

  const allVisibleSelected =
    filteredAndSorted.length > 0 &&
    visibleSelectedCount === filteredAndSorted.length;
  const someVisibleSelected =
    visibleSelectedCount > 0 && !allVisibleSelected;

  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate = someVisibleSelected;
    }
  }, [someVisibleSelected, filteredAndSorted.length]);

  const selectedJobs = useMemo(
    () => jobs.filter((job) => selectedIds.has(job.id)),
    [jobs, selectedIds],
  );

  const previewCompanies = useMemo(() => {
    const names: string[] = [];
    const seen = new Set<string>();
    for (const job of selectedJobs) {
      const label = job.company.trim() || job.title.trim() || "미상";
      if (!seen.has(label)) {
        seen.add(label);
        names.push(label);
        if (names.length >= 3) break;
      }
    }
    return names;
  }, [selectedJobs]);

  const isDefaultSort =
    sortState.column === DEFAULT_SORT.column &&
    sortState.direction === DEFAULT_SORT.direction;
  const sortValue = `${sortState.column}:${sortState.direction}`;
  const hasPresetSortOption = PRESET_SORT_OPTIONS.some(
    (opt) => opt.value === sortValue,
  );
  const sortBadgeText = `정렬: ${COLUMN_LABELS[sortState.column]} ${
    sortState.direction === "asc" ? "오름차순" : "내림차순"
  }`;

  function handleColumnSort(column: SortColumn) {
    if (sortState.column === column) {
      updateSortState({
        column,
        direction: sortState.direction === "asc" ? "desc" : "asc",
      });
      return;
    }
    updateSortState({
      column,
      direction: DEFAULT_COLUMN_DIRECTION[column],
    });
  }

  function handleSelectSortChange(raw: string) {
    const [col, dir] = raw.split(":");
    if (
      col &&
      isValidSortColumn(col) &&
      (dir === "asc" || dir === "desc")
    ) {
      updateSortState({ column: col, direction: dir });
    }
  }

  function handleResetSort() {
    updateSortState(DEFAULT_SORT);
  }

  function handleToggleSelectAllVisible() {
    setConfirmDeleteOpen(false);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleSelected) {
        for (const job of filteredAndSorted) {
          next.delete(job.id);
        }
      } else {
        for (const job of filteredAndSorted) {
          next.add(job.id);
        }
      }
      return next;
    });
  }

  function handleToggleSelectRow(id: string) {
    setConfirmDeleteOpen(false);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function handleClearSelection() {
    setSelectedIds(new Set());
    setConfirmDeleteOpen(false);
  }

  function handleInlineStatusChange(
    job: JobApplicationView,
    nextStatus: JobApplicationStatus,
  ) {
    if (job.status === nextStatus) return;

    const prevStatus = job.status;
    const prevStatusChangedAt = job.statusChangedAt;
    const optimisticChangedAt = new Date().toISOString();

    setActionError(null);
    setActionMessage(null);
    setSavingIds((prev) => new Set(prev).add(job.id));
    setJobs((prev) =>
      prev.map((item) =>
        item.id === job.id
          ? { ...item, status: nextStatus, statusChangedAt: optimisticChangedAt }
          : item,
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
            item.id === job.id
              ? {
                  ...item,
                  status: prevStatus,
                  statusChangedAt: prevStatusChangedAt,
                }
              : item,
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
                statusChangedAt: result.item.statusChangedAt,
              }
            : item,
        ),
      );
    });
  }

  async function handleBulkUpdate() {
    const targetIds = Array.from(selectedIds);
    if (targetIds.length === 0) return;
    if (!bulkStatus && !bulkAppliedDate) {
      setActionError("일괄 수정할 상태 또는 지원일을 선택해 주세요.");
      return;
    }

    const payload: BulkUpdateJobApplicationsInput = {};
    if (bulkStatus) {
      payload.status = bulkStatus;
    }
    if (bulkAppliedDate) {
      payload.appliedDate = bulkAppliedDate;
    }

    setActionError(null);
    setActionMessage(null);
    setConfirmDeleteOpen(false);
    setIsBulkPending(true);

    try {
      const updatedMap = new Map<
        string,
        {
          status: JobApplicationStatus;
          appliedDate: string | null;
          nextAction: string | null;
          updatedAt: string;
          statusChangedAt: string | null;
        }
      >();

      for (const chunk of chunkArray(targetIds, BULK_CHUNK_SIZE)) {
        const result = await bulkUpdateJobApplications(chunk, payload);
        if (!result.ok) {
          setActionError(result.error);
          return;
        }
        for (const item of result.updatedJobs) {
          updatedMap.set(item.id, {
            status: item.status,
            appliedDate: item.appliedDate,
            nextAction: item.nextAction,
            updatedAt: item.updatedAt,
            statusChangedAt: item.statusChangedAt,
          });
        }
      }

      setJobs((prev) =>
        prev.map((job) => {
          const patch = updatedMap.get(job.id);
          return patch ? { ...job, ...patch } : job;
        }),
      );
      setBulkStatus("");
      setBulkAppliedDate("");
      setActionMessage(`${updatedMap.size}건의 공고 정보가 일괄 수정되었습니다.`);
    } catch {
      setActionError("일괄 수정 처리 중 오류가 발생했습니다.");
    } finally {
      setIsBulkPending(false);
    }
  }

  async function handleConfirmBulkDelete() {
    const targetIds = Array.from(selectedIds);
    if (targetIds.length === 0) return;

    setActionError(null);
    setActionMessage(null);
    setIsBulkPending(true);

    try {
      const deletedIdSet = new Set<string>();
      let totalDeleted = 0;

      for (const chunk of chunkArray(targetIds, BULK_CHUNK_SIZE)) {
        const result = await bulkDeleteJobApplications(chunk);
        if (!result.ok) {
          setActionError(result.error);
          return;
        }
        totalDeleted += result.deletedCount;
        for (const id of result.deletedIds) {
          deletedIdSet.add(id);
        }
      }

      setJobs((prev) => prev.filter((job) => !deletedIdSet.has(job.id)));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        for (const id of deletedIdSet) {
          next.delete(id);
        }
        return next;
      });
      setConfirmDeleteOpen(false);
      setActionMessage(`${totalDeleted}건의 공고가 삭제되었습니다.`);
    } catch {
      setActionError("일괄 삭제 처리 중 오류가 발생했습니다.");
    } finally {
      setIsBulkPending(false);
    }
  }

  function handleResetFilters() {
    setStatusFilter("all");
    setSearchQuery("");
  }

  function renderSortableHeader(column: SortColumn, label: string) {
    const active = sortState.column === column;
    const ariaSort: "ascending" | "descending" | "none" = active
      ? sortState.direction === "asc"
        ? "ascending"
        : "descending"
      : "none";
    const arrow = active ? (sortState.direction === "asc" ? "↑" : "↓") : "↕";

    return (
      <th aria-sort={ariaSort} className="px-4 py-3 font-medium">
        <button
          type="button"
          onClick={() => handleColumnSort(column)}
          className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap font-medium transition-colors hover:text-ink ${
            active ? "text-ink" : "text-muted"
          }`}
        >
          <span>{label}</span>
          <span
            aria-hidden="true"
            className={active ? "text-accent" : "text-muted/60"}
          >
            {arrow}
          </span>
        </button>
      </th>
    );
  }

  return (
    <div className="space-y-5">
      {/* Top Status Bucket Summary (live-synced with local state) */}
      <dl className="grid grid-cols-2 gap-2 border-b border-rule pb-5 sm:grid-cols-4 lg:grid-cols-8">
        {JOB_STATUS_BUCKETS.map((bucket) => (
          <div
            key={bucket}
            className="border border-rule bg-surface px-3 py-2"
          >
            <dt className="truncate font-mono text-[11px] text-muted">
              {bucket}
            </dt>
            <dd className="mt-1 font-mono text-lg font-semibold text-ink tabular-nums">
              {bucketCounts[bucket]}
            </dd>
          </div>
        ))}
      </dl>

      {jobs.length === 0 ? (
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
      ) : (
        <>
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
                  value={sortValue}
                  onChange={(e) => handleSelectSortChange(e.target.value)}
                  className="w-full border border-rule bg-canvas px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  {PRESET_SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                  {!hasPresetSortOption && (
                    <option value={sortValue}>
                      {COLUMN_LABELS[sortState.column]}{" "}
                      {sortState.direction === "asc" ? "오름차순" : "내림차순"}
                    </option>
                  )}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 text-xs text-muted">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono tabular-nums">
                  표시 중: {filteredAndSorted.length} / {jobs.length}건
                </span>
                {(statusFilter !== "all" || searchQuery.trim() !== "") && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-accent hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>필터 초기화</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="border border-rule bg-canvas px-2.5 py-1 font-mono text-xs text-ink">
                  {sortBadgeText}
                </span>
                <button
                  type="button"
                  onClick={handleResetSort}
                  disabled={isDefaultSort}
                  className="inline-flex cursor-pointer items-center gap-1 border border-rule bg-canvas px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>기본 정렬 초기화</span>
                </button>
              </div>
            </div>
          </section>

          {actionError && (
            <div
              role="alert"
              className="border border-warn/40 bg-surface p-3 text-sm text-warn"
            >
              {actionError}
            </div>
          )}

          {actionMessage && (
            <div
              role="status"
              className="border border-accent/40 bg-accent-soft p-3 text-sm text-accent"
            >
              {actionMessage}
            </div>
          )}

          {/* Bulk Action Bar */}
          {selectedIds.size > 0 && (
            <section
              aria-label="일괄 작업 도구"
              className="space-y-3 border border-accent bg-surface p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-accent tabular-nums">
                    {selectedIds.size}건 선택됨
                  </span>
                  <button
                    type="button"
                    onClick={handleClearSelection}
                    disabled={isBulkPending}
                    className="cursor-pointer border border-rule bg-canvas px-2.5 py-1 font-mono text-xs text-muted hover:border-accent hover:text-ink disabled:opacity-50"
                  >
                    선택 해제
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label className="sr-only" htmlFor="bulk-status-select">
                    일괄 변경 상태
                  </label>
                  <select
                    id="bulk-status-select"
                    value={bulkStatus}
                    disabled={isBulkPending}
                    onChange={(e) =>
                      setBulkStatus(e.target.value as "" | JobApplicationStatus)
                    }
                    className="border border-rule bg-canvas px-2.5 py-1.5 text-xs text-ink focus:border-accent focus:outline-none disabled:opacity-60"
                  >
                    <option value="">상태 변경 안 함</option>
                    {JOB_STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <label className="sr-only" htmlFor="bulk-applied-date-input">
                    지원일(선택)
                  </label>
                  <input
                    id="bulk-applied-date-input"
                    type="date"
                    value={bulkAppliedDate}
                    disabled={isBulkPending}
                    aria-label="지원일(선택)"
                    onChange={(e) => setBulkAppliedDate(e.target.value)}
                    className="border border-rule bg-canvas px-2.5 py-1.5 font-mono text-xs text-ink focus:border-accent focus:outline-none disabled:opacity-60"
                  />

                  <button
                    type="button"
                    onClick={handleBulkUpdate}
                    disabled={
                      isBulkPending || (!bulkStatus && !bulkAppliedDate)
                    }
                    className="cursor-pointer border border-accent bg-accent px-3 py-1.5 font-mono text-xs font-medium text-canvas transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isBulkPending ? "적용 중..." : "일괄 수정 적용"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmDeleteOpen((prev) => !prev)}
                    disabled={isBulkPending}
                    className="inline-flex cursor-pointer items-center gap-1 border border-warn/50 bg-canvas px-3 py-1.5 font-mono text-xs font-medium text-warn transition-colors hover:bg-warn hover:text-canvas disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>일괄 삭제</span>
                  </button>
                </div>
              </div>

              {confirmDeleteOpen && (
                <div
                  role="alertdialog"
                  aria-label="일괄 삭제 확인"
                  className="flex flex-wrap items-center justify-between gap-3 border border-warn/50 bg-canvas p-3 text-xs"
                >
                  <div className="space-y-1">
                    <p className="font-medium text-warn">
                      선택한 {selectedIds.size}건의 공고를 영구 삭제하시겠습니까?
                    </p>
                    <p className="font-mono text-muted">
                      대상 기업: {previewCompanies.join(", ")}
                      {selectedIds.size > previewCompanies.length
                        ? ` 외 ${selectedIds.size - previewCompanies.length}건`
                        : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteOpen(false)}
                      disabled={isBulkPending}
                      className="cursor-pointer border border-rule bg-surface px-3 py-1.5 font-mono text-xs text-ink hover:border-accent disabled:opacity-50"
                    >
                      취소
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmBulkDelete}
                      disabled={isBulkPending}
                      className="cursor-pointer border border-warn bg-warn px-3 py-1.5 font-mono text-xs font-medium text-canvas transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                      {isBulkPending ? "삭제 중..." : "최종 삭제"}
                    </button>
                  </div>
                </div>
              )}
            </section>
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
              <table className="w-full min-w-[1120px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-rule bg-surface font-mono text-xs text-muted">
                    <th className="w-10 px-3 py-3 text-center font-medium">
                      <input
                        ref={headerCheckboxRef}
                        type="checkbox"
                        aria-label="현재 표시된 공고 전체 선택"
                        checked={allVisibleSelected}
                        onChange={handleToggleSelectAllVisible}
                        className="h-4 w-4 cursor-pointer accent-accent"
                      />
                    </th>
                    <th className="w-14 px-3 py-3 font-medium">번호</th>
                    {renderSortableHeader("company", "회사 · 지원명")}
                    {renderSortableHeader("position", "직무")}
                    {renderSortableHeader("postingNumber", "공고번호")}
                    {renderSortableHeader("status", "상태")}
                    {renderSortableHeader("fitScore", "적합도")}
                    {renderSortableHeader("researchedDate", "조사일")}
                    {renderSortableHeader("statusChangedAt", "상태 변경일")}
                    {renderSortableHeader("endDate", "마감일")}
                    {renderSortableHeader("appliedDate", "지원일")}
                    <th className="px-4 py-3 text-right font-medium">링크</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {filteredAndSorted.map((job, index) => {
                    const bucket = getJobStatusBucket(job);
                    const badgeClass = getJobStatusBadgeClass(bucket);
                    const externalUrl = getSafeExternalJobUrl(
                      job.jobUrl,
                      job.normalizedUrl,
                    );
                    const isSaving = savingIds.has(job.id);
                    const isSelected = selectedIds.has(job.id);

                    return (
                      <tr
                        key={job.id}
                        className={`transition-colors ${
                          isSelected
                            ? "bg-accent-soft/30"
                            : "hover:bg-surface/60"
                        }`}
                      >
                        <td className="px-3 py-3.5 text-center align-top">
                          <input
                            type="checkbox"
                            aria-label={`${job.company || "미상"} ${job.position || ""} 선택`}
                            checked={isSelected}
                            onChange={() => handleToggleSelectRow(job.id)}
                            className="mt-0.5 h-4 w-4 cursor-pointer accent-accent"
                          />
                        </td>

                        <td className="px-3 py-3.5 align-top font-mono text-xs text-muted tabular-nums">
                          {index + 1}
                        </td>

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
                          {formatKstDate(job.statusChangedAt)}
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
        </>
      )}
    </div>
  );
}
