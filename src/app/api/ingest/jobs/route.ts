import { getJobStatusBucket } from "@/components/private/job-status";
import { getDb } from "@/db";
import { jobApplications } from "@/db/schema";
import {
  INGEST_NO_STORE_HEADERS,
  isEligibleForTailor,
  verifyIngestBearer,
} from "@/lib/ingest-auth";
import { formatDateIso } from "@/lib/site";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function parseBooleanQuery(raw: string | null): boolean | null {
  if (raw === null) return false;
  const normalized = raw.trim().toLowerCase();
  if (normalized === "" || normalized === "false" || normalized === "0") {
    return false;
  }
  if (normalized === "true" || normalized === "1") {
    return true;
  }
  return null;
}

/**
 * Returns live job_applications records for Career-OS deduplication and
 * optionally filters down to unapplied/draft jobs eligible for tailoring.
 */
export async function GET(request: Request) {
  const auth = verifyIngestBearer(request);
  if (!auth.ok) {
    return auth.response;
  }

  const url = new URL(request.url);
  const eligibleForTailor = parseBooleanQuery(
    url.searchParams.get("eligible_for_tailor"),
  );
  if (eligibleForTailor === null) {
    return NextResponse.json(
      { ok: false, error: "eligible_for_tailor must be 'true' or 'false'" },
      { status: 400, headers: INGEST_NO_STORE_HEADERS },
    );
  }

  try {
    const db = getDb();
    const todayKst = formatDateIso(new Date());

    const rows = await db
      .select({
        id: jobApplications.id,
        jobNumber: jobApplications.jobNumber,
        notionPageId: jobApplications.notionPageId,
        title: jobApplications.title,
        company: jobApplications.company,
        position: jobApplications.position,
        postingNumber: jobApplications.postingNumber,
        jobUrl: jobApplications.jobUrl,
        normalizedUrl: jobApplications.normalizedUrl,
        status: jobApplications.status,
        researchedDate: jobApplications.researchedDate,
        appliedDate: jobApplications.appliedDate,
        endDate: jobApplications.endDate,
        fitScore: jobApplications.fitScore,
        docVersion: jobApplications.docVersion,
        nextAction: jobApplications.nextAction,
        retrospective: jobApplications.retrospective,
        updatedAt: jobApplications.updatedAt,
        statusChangedAt: jobApplications.statusChangedAt,
      })
      .from(jobApplications)
      .orderBy(desc(jobApplications.updatedAt), desc(jobApplications.fitScore));

    const filteredRows = eligibleForTailor
      ? rows.filter((row) => isEligibleForTailor(row, todayKst))
      : rows;

    const items = filteredRows.map((row) => ({
      id: row.id,
      job_number: row.jobNumber,
      notion_page_id: row.notionPageId,
      title: row.title,
      company: row.company,
      position: row.position,
      posting_number: row.postingNumber,
      job_url: row.jobUrl,
      normalized_url: row.normalizedUrl,
      status: row.status,
      status_label: getJobStatusBucket(row),
      researched_date: row.researchedDate,
      applied_date: row.appliedDate,
      end_date: row.endDate,
      fit_score: row.fitScore,
      doc_version: row.docVersion,
      next_action: row.nextAction,
      updated_at: row.updatedAt.toISOString(),
      status_changed_at: row.statusChangedAt?.toISOString() ?? null,
    }));

    return NextResponse.json(
      {
        ok: true,
        eligible_for_tailor: eligibleForTailor,
        today_kst: todayKst,
        total_count: rows.length,
        count: items.length,
        items,
      },
      { status: 200, headers: INGEST_NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to fetch job applications" },
      { status: 500, headers: INGEST_NO_STORE_HEADERS },
    );
  }
}
