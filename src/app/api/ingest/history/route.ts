import { getDb } from "@/db";
import { questionHistory, type QuestionHistoryKind } from "@/db/schema";
import {
  INGEST_NO_STORE_HEADERS,
  verifyIngestBearer,
} from "@/lib/ingest-auth";
import { and, desc, eq, type SQL } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = verifyIngestBearer(request);
  if (!auth.ok) {
    return auth.response;
  }

  const url = new URL(request.url);
  const projectId = (
    url.searchParams.get("project_id") ??
    url.searchParams.get("projectId") ??
    ""
  ).trim();
  const rawLimit = url.searchParams.get("limit");
  const rawKind = url.searchParams.get("kind")?.trim();

  let limit = 100;
  if (rawLimit !== null && rawLimit.trim() !== "") {
    const parsedLimit = Number(rawLimit);
    if (!Number.isInteger(parsedLimit) || parsedLimit <= 0) {
      return NextResponse.json(
        { ok: false, error: "limit must be a positive integer" },
        { status: 400, headers: INGEST_NO_STORE_HEADERS },
      );
    }
    limit = Math.min(parsedLimit, 500);
  }

  let kindFilter: QuestionHistoryKind | null = null;
  if (rawKind) {
    if (rawKind !== "interview" && rawKind !== "cs") {
      return NextResponse.json(
        { ok: false, error: "kind must be 'interview' or 'cs'" },
        { status: 400, headers: INGEST_NO_STORE_HEADERS },
      );
    }
    kindFilter = rawKind;
  }

  const conditions: SQL[] = [];
  if (projectId) {
    conditions.push(eq(questionHistory.projectId, projectId));
  }
  if (kindFilter) {
    conditions.push(eq(questionHistory.kind, kindFilter));
  }

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(questionHistory)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(questionHistory.askedDate), desc(questionHistory.createdAt))
      .limit(limit);

    const items = rows.map((row) => ({
      id: row.id,
      project_id: row.projectId,
      kind: row.kind,
      topic_fingerprint: row.topicFingerprint,
      question_title: row.questionTitle,
      keywords: row.keywordsJson,
      asked_date: row.askedDate,
      created_at: row.createdAt.toISOString(),
    }));

    return NextResponse.json(
      {
        ok: true,
        project_id: projectId || null,
        limit,
        count: items.length,
        items,
      },
      { status: 200, headers: INGEST_NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to fetch question history" },
      { status: 500, headers: INGEST_NO_STORE_HEADERS },
    );
  }
}
