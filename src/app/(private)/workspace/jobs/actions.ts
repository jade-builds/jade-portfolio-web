"use server";

import { getDb } from "@/db";
import { jobApplications, type JobApplicationStatus } from "@/db/schema";
import { normalizeJobStatus } from "@/lib/ingest-auth";
import { requireOwnerSession } from "@/lib/owner-guard";
import { eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const JOB_STATUS_VALUES = [
  "radar",
  "reviewing",
  "applied",
  "assignment",
  "interview",
  "offer",
  "rejected",
] as const;

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

const updateJobSchema = z.object({
  status: z.string().optional(),
  researchedDate: z
    .string()
    .nullable()
    .optional()
    .refine(
      (val) => val === undefined || val === null || val === "" || isValidIsoDate(val),
      "조사일은 YYYY-MM-DD 형식이어야 합니다.",
    ),
  appliedDate: z
    .string()
    .nullable()
    .optional()
    .refine(
      (val) => val === undefined || val === null || val === "" || isValidIsoDate(val),
      "지원일은 YYYY-MM-DD 형식이어야 합니다.",
    ),
  docVersion: z.string().nullable().optional(),
  nextAction: z.string().nullable().optional(),
  retrospective: z.string().nullable().optional(),
});

const bulkIdsSchema = z
  .array(z.string().uuid("유효하지 않은 공고 ID가 포함되어 있습니다."))
  .min(1, "최소 1개 이상의 공고를 선택해야 합니다.")
  .max(100, "한 번에 최대 100건까지만 처리할 수 있습니다.");

const bulkUpdateSchema = z.object({
  status: z.enum(JOB_STATUS_VALUES).optional(),
  appliedDate: z
    .string()
    .nullable()
    .optional()
    .refine(
      (val) => val === undefined || val === null || val === "" || isValidIsoDate(val),
      "지원일은 YYYY-MM-DD 형식이어야 합니다.",
    ),
  nextAction: z.string().nullable().optional(),
});

export interface UpdateJobApplicationInput {
  status?: JobApplicationStatus | string;
  researchedDate?: string | null;
  appliedDate?: string | null;
  docVersion?: string | null;
  nextAction?: string | null;
  retrospective?: string | null;
}

export type UpdateJobApplicationResult =
  | {
      ok: true;
      item: {
        id: string;
        status: JobApplicationStatus;
        researchedDate: string | null;
        appliedDate: string | null;
        docVersion: string | null;
        nextAction: string | null;
        retrospective: string | null;
        updatedAt: string;
        statusChangedAt: string | null;
      };
    }
  | {
      ok: false;
      error: string;
    };

export interface BulkUpdateJobApplicationsInput {
  status?: JobApplicationStatus;
  appliedDate?: string | null;
  nextAction?: string | null;
}

export type BulkUpdateJobApplicationsResult =
  | {
      ok: true;
      updatedJobs: Array<{
        id: string;
        status: JobApplicationStatus;
        appliedDate: string | null;
        nextAction: string | null;
        updatedAt: string;
        statusChangedAt: string | null;
      }>;
    }
  | {
      ok: false;
      error: string;
    };

export type BulkDeleteJobApplicationsResult =
  | {
      ok: true;
      deletedIds: string[];
      deletedCount: number;
    }
  | {
      ok: false;
      error: string;
    };

function toNullableTrimmed(val: string | null | undefined): string | null | undefined {
  if (val === undefined) return undefined;
  if (val === null) return null;
  const trimmed = val.trim();
  return trimmed ? trimmed : null;
}

export async function updateJobApplication(
  id: string,
  input: UpdateJobApplicationInput,
): Promise<UpdateJobApplicationResult> {
  await requireOwnerSession({ callbackUrl: "/workspace/jobs" });

  const idParsed = z.string().uuid().safeParse(id);
  if (!idParsed.success) {
    return { ok: false, error: "유효하지 않은 공고 ID입니다." };
  }

  const parsed = updateJobSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "입력 형식이 올바르지 않습니다." };
  }

  const now = new Date();
  const updateSet: {
    status?: JobApplicationStatus;
    researchedDate?: string | null;
    appliedDate?: string | null;
    docVersion?: string | null;
    nextAction?: string | null;
    retrospective?: string | null;
    updatedAt: Date;
    statusChangedAt?: Date;
  } = {
    updatedAt: now,
  };

  if (parsed.data.status !== undefined) {
    updateSet.status = normalizeJobStatus(parsed.data.status, "radar");
  }
  if (parsed.data.researchedDate !== undefined) {
    updateSet.researchedDate = toNullableTrimmed(parsed.data.researchedDate);
  }
  if (parsed.data.appliedDate !== undefined) {
    updateSet.appliedDate = toNullableTrimmed(parsed.data.appliedDate);
  }
  if (parsed.data.docVersion !== undefined) {
    updateSet.docVersion = toNullableTrimmed(parsed.data.docVersion);
  }
  if (parsed.data.nextAction !== undefined) {
    updateSet.nextAction = toNullableTrimmed(parsed.data.nextAction);
  }
  if (parsed.data.retrospective !== undefined) {
    updateSet.retrospective = toNullableTrimmed(parsed.data.retrospective);
  }

  try {
    const db = getDb();
    const [existing] = await db
      .select({
        id: jobApplications.id,
        status: jobApplications.status,
      })
      .from(jobApplications)
      .where(eq(jobApplications.id, idParsed.data))
      .limit(1);

    if (!existing) {
      return { ok: false, error: "대상 공고 레코드를 찾을 수 없습니다." };
    }

    if (updateSet.status !== undefined && updateSet.status !== existing.status) {
      updateSet.statusChangedAt = now;
    }

    const [updated] = await db
      .update(jobApplications)
      .set(updateSet)
      .where(eq(jobApplications.id, idParsed.data))
      .returning({
        id: jobApplications.id,
        status: jobApplications.status,
        researchedDate: jobApplications.researchedDate,
        appliedDate: jobApplications.appliedDate,
        docVersion: jobApplications.docVersion,
        nextAction: jobApplications.nextAction,
        retrospective: jobApplications.retrospective,
        updatedAt: jobApplications.updatedAt,
        statusChangedAt: jobApplications.statusChangedAt,
      });

    if (!updated) {
      return { ok: false, error: "대상 공고 레코드를 찾을 수 없습니다." };
    }

    revalidatePath("/workspace/jobs");
    revalidatePath(`/workspace/jobs/${idParsed.data}`);

    return {
      ok: true,
      item: {
        id: updated.id,
        status: updated.status,
        researchedDate: updated.researchedDate,
        appliedDate: updated.appliedDate,
        docVersion: updated.docVersion,
        nextAction: updated.nextAction,
        retrospective: updated.retrospective,
        updatedAt: updated.updatedAt.toISOString(),
        statusChangedAt: updated.statusChangedAt?.toISOString() ?? null,
      },
    };
  } catch {
    return { ok: false, error: "공고 상태 저장 중 오류가 발생했습니다." };
  }
}

export async function bulkUpdateJobApplications(
  ids: string[],
  input: BulkUpdateJobApplicationsInput,
): Promise<BulkUpdateJobApplicationsResult> {
  await requireOwnerSession({ callbackUrl: "/workspace/jobs" });

  const idsParsed = bulkIdsSchema.safeParse(ids);
  if (!idsParsed.success) {
    return {
      ok: false,
      error: idsParsed.error.issues[0]?.message ?? "유효하지 않은 공고 선택입니다.",
    };
  }

  const parsed = bulkUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "입력 형식이 올바르지 않습니다.",
    };
  }

  if (
    parsed.data.status === undefined &&
    parsed.data.appliedDate === undefined &&
    parsed.data.nextAction === undefined
  ) {
    return { ok: false, error: "일괄 변경할 항목을 하나 이상 지정해 주세요." };
  }

  const uniqueIds = Array.from(new Set(idsParsed.data));
  const now = new Date();
  const commonSet: {
    status?: JobApplicationStatus;
    appliedDate?: string | null;
    nextAction?: string | null;
    updatedAt: Date;
  } = {
    updatedAt: now,
  };

  if (parsed.data.status !== undefined) {
    commonSet.status = parsed.data.status;
  }
  if (parsed.data.appliedDate !== undefined) {
    commonSet.appliedDate = toNullableTrimmed(parsed.data.appliedDate);
  }
  if (parsed.data.nextAction !== undefined) {
    commonSet.nextAction = toNullableTrimmed(parsed.data.nextAction);
  }

  try {
    const db = getDb();
    const existingRows = await db
      .select({
        id: jobApplications.id,
        status: jobApplications.status,
      })
      .from(jobApplications)
      .where(inArray(jobApplications.id, uniqueIds));

    if (existingRows.length === 0) {
      return { ok: false, error: "대상 공고 레코드를 찾을 수 없습니다." };
    }

    const statusChangingIds: string[] = [];
    const statusUnchangedIds: string[] = [];

    for (const row of existingRows) {
      if (commonSet.status !== undefined && commonSet.status !== row.status) {
        statusChangingIds.push(row.id);
      } else {
        statusUnchangedIds.push(row.id);
      }
    }

    const returningFields = {
      id: jobApplications.id,
      status: jobApplications.status,
      appliedDate: jobApplications.appliedDate,
      nextAction: jobApplications.nextAction,
      updatedAt: jobApplications.updatedAt,
      statusChangedAt: jobApplications.statusChangedAt,
    };

    const updatedRows: Array<{
      id: string;
      status: JobApplicationStatus;
      appliedDate: string | null;
      nextAction: string | null;
      updatedAt: Date;
      statusChangedAt: Date | null;
    }> = [];

    if (statusChangingIds.length > 0) {
      const changed = await db
        .update(jobApplications)
        .set({
          ...commonSet,
          statusChangedAt: now,
        })
        .where(inArray(jobApplications.id, statusChangingIds))
        .returning(returningFields);
      updatedRows.push(...changed);
    }

    if (statusUnchangedIds.length > 0) {
      const unchanged = await db
        .update(jobApplications)
        .set(commonSet)
        .where(inArray(jobApplications.id, statusUnchangedIds))
        .returning(returningFields);
      updatedRows.push(...unchanged);
    }

    revalidatePath("/workspace/jobs");
    for (const row of updatedRows) {
      revalidatePath(`/workspace/jobs/${row.id}`);
    }

    return {
      ok: true,
      updatedJobs: updatedRows.map((row) => ({
        id: row.id,
        status: row.status,
        appliedDate: row.appliedDate,
        nextAction: row.nextAction,
        updatedAt: row.updatedAt.toISOString(),
        statusChangedAt: row.statusChangedAt?.toISOString() ?? null,
      })),
    };
  } catch {
    return { ok: false, error: "공고 일괄 수정 중 오류가 발생했습니다." };
  }
}

export async function bulkDeleteJobApplications(
  ids: string[],
): Promise<BulkDeleteJobApplicationsResult> {
  await requireOwnerSession({ callbackUrl: "/workspace/jobs" });

  const idsParsed = bulkIdsSchema.safeParse(ids);
  if (!idsParsed.success) {
    return {
      ok: false,
      error: idsParsed.error.issues[0]?.message ?? "유효하지 않은 공고 선택입니다.",
    };
  }

  const uniqueIds = Array.from(new Set(idsParsed.data));

  try {
    const deletedRows = await getDb()
      .delete(jobApplications)
      .where(inArray(jobApplications.id, uniqueIds))
      .returning({ id: jobApplications.id });

    const deletedIds = deletedRows.map((row) => row.id);
    revalidatePath("/workspace/jobs");

    return {
      ok: true,
      deletedIds,
      deletedCount: deletedIds.length,
    };
  } catch {
    return { ok: false, error: "공고 일괄 삭제 중 오류가 발생했습니다." };
  }
}
