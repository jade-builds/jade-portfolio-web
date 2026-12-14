"use server";

import { getDb } from "@/db";
import { interviewQuestions } from "@/db/schema";
import { requireOwnerSession } from "@/lib/owner-guard";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const toggleInputSchema = z.object({
  id: z.string().uuid(),
  nextVal: z.boolean(),
});

export type ToggleQuestionResult =
  | {
      ok: true;
      id: string;
      isReviewed: boolean;
      isBookmarked: boolean;
      reviewedAt: string | null;
    }
  | {
      ok: false;
      error: string;
    };

export async function toggleQuestionReviewed(
  id: string,
  nextVal: boolean,
): Promise<ToggleQuestionResult> {
  await requireOwnerSession({ callbackUrl: "/workspace/interview" });

  const parsed = toggleInputSchema.safeParse({ id, nextVal });
  if (!parsed.success) {
    return { ok: false, error: "유효하지 않은 문항 식별자입니다." };
  }

  try {
    const [updated] = await getDb()
      .update(interviewQuestions)
      .set({
        isReviewed: parsed.data.nextVal,
        reviewedAt: parsed.data.nextVal ? new Date() : null,
      })
      .where(eq(interviewQuestions.id, parsed.data.id))
      .returning({
        id: interviewQuestions.id,
        isReviewed: interviewQuestions.isReviewed,
        isBookmarked: interviewQuestions.isBookmarked,
        reviewedAt: interviewQuestions.reviewedAt,
      });

    if (!updated) {
      return { ok: false, error: "대상 문항을 찾을 수 없습니다." };
    }

    revalidatePath("/workspace/interview");
    return {
      ok: true,
      id: updated.id,
      isReviewed: updated.isReviewed,
      isBookmarked: updated.isBookmarked,
      reviewedAt: updated.reviewedAt ? updated.reviewedAt.toISOString() : null,
    };
  } catch {
    return { ok: false, error: "복습 상태 저장 중 오류가 발생했습니다." };
  }
}

export async function toggleQuestionBookmarked(
  id: string,
  nextVal: boolean,
): Promise<ToggleQuestionResult> {
  await requireOwnerSession({ callbackUrl: "/workspace/interview" });

  const parsed = toggleInputSchema.safeParse({ id, nextVal });
  if (!parsed.success) {
    return { ok: false, error: "유효하지 않은 문항 식별자입니다." };
  }

  try {
    const [updated] = await getDb()
      .update(interviewQuestions)
      .set({
        isBookmarked: parsed.data.nextVal,
      })
      .where(eq(interviewQuestions.id, parsed.data.id))
      .returning({
        id: interviewQuestions.id,
        isReviewed: interviewQuestions.isReviewed,
        isBookmarked: interviewQuestions.isBookmarked,
        reviewedAt: interviewQuestions.reviewedAt,
      });

    if (!updated) {
      return { ok: false, error: "대상 문항을 찾을 수 없습니다." };
    }

    revalidatePath("/workspace/interview");
    return {
      ok: true,
      id: updated.id,
      isReviewed: updated.isReviewed,
      isBookmarked: updated.isBookmarked,
      reviewedAt: updated.reviewedAt ? updated.reviewedAt.toISOString() : null,
    };
  } catch {
    return { ok: false, error: "북마크 저장 중 오류가 발생했습니다." };
  }
}
