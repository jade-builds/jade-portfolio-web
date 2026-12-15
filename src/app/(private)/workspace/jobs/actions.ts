"use server";

import { getDb } from "@/db";
import { jobApplications, type JobApplicationStatus } from "@/db/schema";
import { normalizeJobStatus } from "@/lib/ingest-auth";
import { requireOwnerSession } from "@/lib/owner-guard";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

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
      };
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

  const updateSet: {
    status?: JobApplicationStatus;
    researchedDate?: string | null;
    appliedDate?: string | null;
    docVersion?: string | null;
    nextAction?: string | null;
    retrospective?: string | null;
    updatedAt: Date;
  } = {
    updatedAt: new Date(),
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
    const [updated] = await getDb()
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
      },
    };
  } catch {
    return { ok: false, error: "공고 상태 저장 중 오류가 발생했습니다." };
  }
}
