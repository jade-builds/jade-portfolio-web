import { getDb } from "@/db";
import {
  ingestRuns,
  jobApplications,
  type JobApplicationRecord,
  type JobApplicationStatus,
} from "@/db/schema";
import {
  INGEST_NO_STORE_HEADERS,
  isProtectedAppliedJob,
  normalizeCompany,
  normalizeJobNumber,
  normalizeJobStatus,
  normalizeJobUrl,
  normalizePosition,
  unescapeNotionMarkdown,
  verifyIngestBearer,
} from "@/lib/ingest-auth";
import { formatDateIso } from "@/lib/site";
import { and, eq } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { z } from "zod";

export const dynamic = "force-dynamic";

const ISO_DATE_RE = /(\d{4})[-./](\d{1,2})[-./](\d{1,2})/;

function parseNullableDate(raw: unknown): string | null {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === "object" && raw !== null) {
    const obj = raw as Record<string, unknown>;
    return parseNullableDate(obj.end ?? obj.start ?? null);
  }
  const text = unescapeNotionMarkdown(String(raw)).trim();
  if (!text) return null;
  const match = ISO_DATE_RE.exec(text);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseNullableFitScore(raw: unknown): number | null {
  if (raw === null || raw === undefined || typeof raw === "boolean") {
    return null;
  }
  if (typeof raw === "number") {
    return Number.isFinite(raw) ? Math.round(raw) : null;
  }
  const text = unescapeNotionMarkdown(String(raw))
    .trim()
    .replace(/[점%]$/, "");
  if (!text) return null;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? Math.round(parsed) : null;
}

function parseOptionalText(raw: unknown): string | null {
  if (raw === null || raw === undefined) return null;
  const text = unescapeNotionMarkdown(String(raw)).trim();
  return text ? text : null;
}

const competenciesSchema = z.preprocess((raw) => {
  if (Array.isArray(raw)) {
    return raw.map((item) => unescapeNotionMarkdown(String(item ?? "")).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return unescapeNotionMarkdown(raw)
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}, z.array(z.string()));

const jobInputSchema = z.preprocess(
  (raw) => {
    if (!raw || typeof raw !== "object") return raw;
    const obj = raw as Record<string, unknown>;

    const company = unescapeNotionMarkdown(
      String(obj.company ?? obj.회사 ?? ""),
    ).trim();
    const position = unescapeNotionMarkdown(
      String(obj.position ?? obj.직무 ?? ""),
    ).trim();
    const postingNumber = parseOptionalText(
      obj.posting_number ?? obj.postingNumber ?? obj.job_number ?? obj.공고번호,
    );
    const rawTitle = unescapeNotionMarkdown(
      String(obj.title ?? obj.지원명 ?? ""),
    ).trim();
    const fallbackTitle = [company, position, postingNumber]
      .filter(Boolean)
      .join(" | ");
    const rawUrl = parseOptionalText(
      obj.job_url ?? obj.jobUrl ?? obj.url ?? obj["공고 URL"],
    );
    const rawStatus = obj.status ?? obj.상태;
    const rawStatusText =
      rawStatus === null || rawStatus === undefined
        ? null
        : unescapeNotionMarkdown(String(rawStatus)).trim();

    return {
      notion_page_id: parseOptionalText(obj.notion_page_id ?? obj.notionPageId),
      title: rawTitle || fallbackTitle || (rawUrl ? "미정 공고" : ""),
      company,
      position,
      posting_number: postingNumber,
      job_url: rawUrl,
      raw_status: rawStatusText,
      status: normalizeJobStatus(rawStatusText, "radar"),
      source_channel: parseOptionalText(
        obj.source_channel ?? obj.sourceChannel ?? obj.source ?? obj["지원 경로"],
      ),
      core_competencies:
        obj.core_competencies ?? obj.coreCompetencies ?? obj["핵심 역량"] ?? [],
      researched_date: parseNullableDate(
        obj.researched_date ?? obj.researchedDate ?? obj.조사일,
      ),
      start_date: parseNullableDate(obj.start_date ?? obj.startDate ?? obj.시작일),
      end_date: parseNullableDate(
        obj.end_date ?? obj.endDate ?? obj.deadline ?? obj.종료일 ?? obj.마감일,
      ),
      applied_date: parseNullableDate(
        obj.applied_date ?? obj.appliedDate ?? obj.지원일,
      ),
      fit_score: parseNullableFitScore(obj.fit_score ?? obj.fitScore ?? obj.적합도),
      doc_version: parseOptionalText(
        obj.doc_version ?? obj.docVersion ?? obj["문서 버전"],
      ),
      next_action: parseOptionalText(
        obj.next_action ?? obj.nextAction ?? obj["다음 액션"],
      ),
      retrospective: parseOptionalText(obj.retrospective ?? obj.회고),
      body_md:
        typeof (obj.body_md ?? obj.bodyMd) === "string"
          ? String(obj.body_md ?? obj.bodyMd)
          : "",
    };
  },
  z.object({
    notion_page_id: z.string().nullable(),
    title: z.string().trim().min(1),
    company: z.string(),
    position: z.string(),
    posting_number: z.string().nullable(),
    job_url: z.string().nullable(),
    raw_status: z.string().nullable(),
    status: z.enum([
      "radar",
      "reviewing",
      "applied",
      "assignment",
      "interview",
      "offer",
      "rejected",
    ]),
    source_channel: z.string().nullable(),
    core_competencies: competenciesSchema,
    researched_date: z.string().nullable(),
    start_date: z.string().nullable(),
    end_date: z.string().nullable(),
    applied_date: z.string().nullable(),
    fit_score: z.number().int().nullable(),
    doc_version: z.string().nullable(),
    next_action: z.string().nullable(),
    retrospective: z.string().nullable(),
    body_md: z.string(),
  }),
);

const weeklyJobsSchema = z.preprocess(
  (raw) => {
    if (!raw || typeof raw !== "object") return raw;
    const obj = raw as Record<string, unknown>;
    return {
      mode: obj.mode ?? "weekly_sync",
      idempotency_key: parseOptionalText(obj.idempotency_key ?? obj.idempotencyKey),
      update_existing: Boolean(obj.update_existing ?? obj.updateExisting ?? false),
      jobs: obj.jobs,
    };
  },
  z.object({
    mode: z
      .enum(["weekly_sync", "notion_migration", "metadata_backfill"])
      .default("weekly_sync"),
    idempotency_key: z.string().nullable().optional(),
    update_existing: z.boolean().default(false),
    jobs: z.array(jobInputSchema),
  }),
);

type WeeklyJobsMode = z.infer<typeof weeklyJobsSchema>["mode"];
type ParsedJob = z.infer<typeof jobInputSchema>;

interface DedupeIndex {
  byNotionId: Map<string, JobApplicationRecord>;
  byNormalizedUrl: Map<string, JobApplicationRecord>;
  byCompanyPosting: Map<string, JobApplicationRecord>;
  byCompanyPosition: Map<string, JobApplicationRecord[]>;
}

function createDedupeIndex(rows: JobApplicationRecord[]): DedupeIndex {
  const index: DedupeIndex = {
    byNotionId: new Map(),
    byNormalizedUrl: new Map(),
    byCompanyPosting: new Map(),
    byCompanyPosition: new Map(),
  };

  for (const row of rows) {
    registerInIndex(index, row);
  }
  return index;
}

function registerInIndex(index: DedupeIndex, row: JobApplicationRecord): void {
  if (row.notionPageId) {
    index.byNotionId.set(row.notionPageId, row);
  }
  if (row.normalizedUrl) {
    index.byNormalizedUrl.set(row.normalizedUrl, row);
  }
  const normComp = normalizeCompany(row.company);
  const normPost = normalizeJobNumber(row.postingNumber);
  const normPos = normalizePosition(row.position);

  if (normComp && normPost) {
    const key2 = `${normComp}\0${normPost}`;
    index.byCompanyPosting.set(key2, row);
  }
  if (normComp && normPos) {
    const key3 = `${normComp}\0${normPos}`;
    const list = index.byCompanyPosition.get(key3) ?? [];
    const existingIdx = list.findIndex((item) => item.id === row.id);
    if (existingIdx >= 0) {
      list[existingIdx] = row;
    } else {
      list.push(row);
    }
    index.byCompanyPosition.set(key3, list);
  }
}

function findMatchingRow(
  index: DedupeIndex,
  cand: ParsedJob,
  computedNormalizedUrl: string,
): { tier: 0 | 1 | 2 | 3; reason: string; row: JobApplicationRecord } | null {
  if (cand.notion_page_id) {
    const byNotion = index.byNotionId.get(cand.notion_page_id);
    if (byNotion) {
      return { tier: 0, reason: "notion_page_id_match", row: byNotion };
    }
  }

  if (computedNormalizedUrl) {
    const byUrl = index.byNormalizedUrl.get(computedNormalizedUrl);
    if (byUrl) {
      return { tier: 1, reason: "tier1_normalized_url_match", row: byUrl };
    }
  }

  const normComp = normalizeCompany(cand.company);
  const normPost = normalizeJobNumber(cand.posting_number);
  const normPos = normalizePosition(cand.position);

  if (normComp && normPost) {
    const byCompPost = index.byCompanyPosting.get(`${normComp}\0${normPost}`);
    if (byCompPost) {
      return {
        tier: 2,
        reason: "tier2_company_posting_number_match",
        row: byCompPost,
      };
    }
  }

  if (normComp && normPos) {
    const candidates = index.byCompanyPosition.get(`${normComp}\0${normPos}`) ?? [];
    for (const existing of candidates) {
      const existingPosting = normalizeJobNumber(existing.postingNumber);
      if (!normPost || !existingPosting) {
        return {
          tier: 3,
          reason: "tier3_company_position_match",
          row: existing,
        };
      }
    }
  }

  return null;
}

const STATUS_PROGRESSION_RANK: Record<JobApplicationStatus, number> = {
  radar: 0,
  reviewing: 1,
  applied: 2,
  assignment: 3,
  interview: 4,
  offer: 5,
  rejected: 6,
};

function resolveUpsertStatus(
  existingStatus: JobApplicationStatus,
  cand: ParsedJob,
  mode: WeeklyJobsMode,
): JobApplicationStatus {
  if (cand.raw_status === null) {
    return existingStatus;
  }
  if (cand.raw_status === "" && existingStatus !== "radar") {
    return existingStatus;
  }
  if (mode === "notion_migration") {
    return cand.status;
  }
  // In weekly_sync update_existing, avoid downgrading manual progress back to radar/reviewing.
  if (
    STATUS_PROGRESSION_RANK[existingStatus] >= STATUS_PROGRESSION_RANK.applied &&
    STATUS_PROGRESSION_RANK[cand.status] < STATUS_PROGRESSION_RANK.applied
  ) {
    return existingStatus;
  }
  return cand.status;
}

export async function POST(request: Request) {
  const auth = verifyIngestBearer(request);
  if (!auth.ok) {
    return auth.response;
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400, headers: INGEST_NO_STORE_HEADERS },
    );
  }

  const parsed = weeklyJobsSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        details: z.flattenError(parsed.error),
      },
      { status: 400, headers: INGEST_NO_STORE_HEADERS },
    );
  }

  const { mode, idempotency_key, update_existing, jobs } = parsed.data;
  const db = getDb();
  const explicitKey = idempotency_key ? `weekly_jobs:${idempotency_key}` : null;
  const runKey = explicitKey ?? `weekly_jobs:${randomUUID()}`;

  const runSummaryBase = {
    mode,
    total: jobs.length,
    update_existing,
  };

  const [claimed] = await db
    .insert(ingestRuns)
    .values({
      idempotencyKey: runKey,
      kind: "weekly_jobs",
      status: "processing",
      payloadSummaryJson: runSummaryBase,
    })
    .onConflictDoNothing({ target: ingestRuns.idempotencyKey })
    .returning();

  if (!claimed && explicitKey) {
    const [existingRun] = await db
      .select()
      .from(ingestRuns)
      .where(eq(ingestRuns.idempotencyKey, explicitKey))
      .limit(1);

    if (existingRun?.status === "failed") {
      const [retried] = await db
        .update(ingestRuns)
        .set({
          status: "processing",
          payloadSummaryJson: runSummaryBase,
        })
        .where(
          and(
            eq(ingestRuns.idempotencyKey, explicitKey),
            eq(ingestRuns.status, "failed"),
          ),
        )
        .returning();

      if (!retried) {
        return NextResponse.json(
          {
            ok: true,
            deduplicated: true,
            mode,
            total: jobs.length,
            inserted: 0,
            updated: 0,
            skipped_duplicates: jobs.length,
            items: [],
          },
          { status: 200, headers: INGEST_NO_STORE_HEADERS },
        );
      }
    } else {
      return NextResponse.json(
        {
          ok: true,
          deduplicated: true,
          mode,
          total: jobs.length,
          inserted: 0,
          updated: 0,
          skipped_duplicates: jobs.length,
          items: [],
        },
        { status: 200, headers: INGEST_NO_STORE_HEADERS },
      );
    }
  }

  let inserted = 0;
  let updated = 0;
  let skippedDuplicates = 0;
  const items: Array<{
    action: "inserted" | "updated" | "skipped_duplicate" | "skipped";
    reason?: "already_applied_protected";
    id: string;
    title: string;
    company: string;
    position: string;
    normalized_url: string;
    match_tier?: number;
    match_reason?: string;
  }> = [];

  try {
    const todayKst = formatDateIso(new Date());
    const existingRows = await db.select().from(jobApplications);
    const index = createDedupeIndex(existingRows);
    const shouldUpsert =
      mode === "notion_migration" ||
      mode === "metadata_backfill" ||
      update_existing;

    for (const cand of jobs) {
      const computedNormalizedUrl = cand.job_url
        ? normalizeJobUrl(cand.job_url)
        : "";
      const match = findMatchingRow(index, cand, computedNormalizedUrl);

      if (!match) {
        const effectiveNormalizedUrl =
          computedNormalizedUrl ||
          (cand.notion_page_id
            ? `urn:notion:${cand.notion_page_id}`
            : `urn:job:${randomUUID()}`);

        const now = new Date();
        const [created] = await db
          .insert(jobApplications)
          .values({
            notionPageId: cand.notion_page_id,
            title: cand.title,
            company: cand.company,
            position: cand.position,
            postingNumber: cand.posting_number,
            jobUrl: cand.job_url,
            normalizedUrl: effectiveNormalizedUrl,
            status: cand.status,
            sourceChannel: cand.source_channel,
            coreCompetenciesJson: cand.core_competencies,
            researchedDate: cand.researched_date ?? todayKst,
            startDate: cand.start_date,
            endDate: cand.end_date,
            appliedDate: cand.applied_date,
            fitScore: cand.fit_score,
            docVersion: cand.doc_version,
            nextAction: cand.next_action,
            retrospective: cand.retrospective,
            bodyMd: cand.body_md,
            statusChangedAt: now,
          })
          .returning();

        registerInIndex(index, created);
        inserted += 1;
        items.push({
          action: "inserted",
          id: created.id,
          title: created.title,
          company: created.company,
          position: created.position,
          normalized_url: created.normalizedUrl,
        });
        continue;
      }

      const existing = match.row;

      if (mode === "metadata_backfill") {
        const isProtected = isProtectedAppliedJob(existing);
        const nextResearchedDate =
          existing.researchedDate ?? cand.researched_date ?? null;

        if (isProtected) {
          // For protected rows, only backfill researched_date when it is currently null.
          if (existing.researchedDate || !cand.researched_date) {
            skippedDuplicates += 1;
            items.push({
              action: "skipped",
              reason: "already_applied_protected",
              id: existing.id,
              title: existing.title,
              company: existing.company,
              position: existing.position,
              normalized_url: existing.normalizedUrl,
              match_tier: match.tier,
              match_reason: match.reason,
            });
            continue;
          }

          const [updatedRow] = await db
            .update(jobApplications)
            .set({
              researchedDate: nextResearchedDate,
              updatedAt: new Date(),
            })
            .where(eq(jobApplications.id, existing.id))
            .returning();

          registerInIndex(index, updatedRow);
          updated += 1;
          items.push({
            action: "updated",
            id: updatedRow.id,
            title: updatedRow.title,
            company: updatedRow.company,
            position: updatedRow.position,
            normalized_url: updatedRow.normalizedUrl,
            match_tier: match.tier,
            match_reason: match.reason,
          });
          continue;
        }

        const nextFitScore =
          cand.fit_score !== null ? cand.fit_score : existing.fitScore;
        const nextDocVersion = cand.doc_version ?? existing.docVersion;
        const nextNextAction = cand.next_action ?? existing.nextAction;
        const hasChanges =
          nextResearchedDate !== existing.researchedDate ||
          nextFitScore !== existing.fitScore ||
          nextDocVersion !== existing.docVersion ||
          nextNextAction !== existing.nextAction;

        if (!hasChanges) {
          skippedDuplicates += 1;
          items.push({
            action: "skipped_duplicate",
            id: existing.id,
            title: existing.title,
            company: existing.company,
            position: existing.position,
            normalized_url: existing.normalizedUrl,
            match_tier: match.tier,
            match_reason: match.reason,
          });
          continue;
        }

        const [updatedRow] = await db
          .update(jobApplications)
          .set({
            researchedDate: nextResearchedDate,
            fitScore: nextFitScore,
            docVersion: nextDocVersion,
            nextAction: nextNextAction,
            updatedAt: new Date(),
          })
          .where(eq(jobApplications.id, existing.id))
          .returning();

        registerInIndex(index, updatedRow);
        updated += 1;
        items.push({
          action: "updated",
          id: updatedRow.id,
          title: updatedRow.title,
          company: updatedRow.company,
          position: updatedRow.position,
          normalized_url: updatedRow.normalizedUrl,
          match_tier: match.tier,
          match_reason: match.reason,
        });
        continue;
      }

      // Never overwrite already-applied, in-progress, or finalized records during weekly_sync.
      if (mode === "weekly_sync" && isProtectedAppliedJob(existing)) {
        skippedDuplicates += 1;
        items.push({
          action: "skipped",
          reason: "already_applied_protected",
          id: existing.id,
          title: existing.title,
          company: existing.company,
          position: existing.position,
          normalized_url: existing.normalizedUrl,
          match_tier: match.tier,
          match_reason: match.reason,
        });
        continue;
      }

      if (!shouldUpsert) {
        skippedDuplicates += 1;
        items.push({
          action: "skipped_duplicate",
          id: existing.id,
          title: existing.title,
          company: existing.company,
          position: existing.position,
          normalized_url: existing.normalizedUrl,
          match_tier: match.tier,
          match_reason: match.reason,
        });
        continue;
      }
      const canSetNotionId =
        !existing.notionPageId &&
        cand.notion_page_id &&
        !index.byNotionId.has(cand.notion_page_id);
      const canUpdateNormalizedUrl =
        Boolean(computedNormalizedUrl) &&
        (computedNormalizedUrl === existing.normalizedUrl ||
          !index.byNormalizedUrl.has(computedNormalizedUrl));

      const nextStatus = resolveUpsertStatus(existing.status, cand, mode);
      const now = new Date();
      const [updatedRow] = await db
        .update(jobApplications)
        .set({
          notionPageId: canSetNotionId
            ? cand.notion_page_id
            : existing.notionPageId,
          title: cand.title || existing.title,
          company: cand.company || existing.company,
          position: cand.position || existing.position,
          postingNumber: cand.posting_number ?? existing.postingNumber,
          jobUrl: cand.job_url ?? existing.jobUrl,
          normalizedUrl: canUpdateNormalizedUrl
            ? computedNormalizedUrl
            : existing.normalizedUrl,
          status: nextStatus,
          ...(nextStatus !== existing.status ? { statusChangedAt: now } : {}),
          sourceChannel: cand.source_channel ?? existing.sourceChannel,
          coreCompetenciesJson:
            cand.core_competencies.length > 0
              ? cand.core_competencies
              : existing.coreCompetenciesJson,
          researchedDate:
            mode === "notion_migration"
              ? (cand.researched_date ?? existing.researchedDate)
              : (existing.researchedDate ?? cand.researched_date ?? null),
          startDate: cand.start_date ?? existing.startDate,
          endDate: cand.end_date ?? existing.endDate,
          appliedDate: cand.applied_date ?? existing.appliedDate,
          fitScore: cand.fit_score !== null ? cand.fit_score : existing.fitScore,
          docVersion: cand.doc_version ?? existing.docVersion,
          nextAction: cand.next_action ?? existing.nextAction,
          retrospective: cand.retrospective ?? existing.retrospective,
          bodyMd: cand.body_md ? cand.body_md : existing.bodyMd,
          updatedAt: now,
        })
        .where(eq(jobApplications.id, existing.id))
        .returning();

      registerInIndex(index, updatedRow);
      updated += 1;
      items.push({
        action: "updated",
        id: updatedRow.id,
        title: updatedRow.title,
        company: updatedRow.company,
        position: updatedRow.position,
        normalized_url: updatedRow.normalizedUrl,
        match_tier: match.tier,
        match_reason: match.reason,
      });
    }

    await db
      .update(ingestRuns)
      .set({
        status: "completed",
        payloadSummaryJson: {
          ...runSummaryBase,
          inserted,
          updated,
          skipped_duplicates: skippedDuplicates,
        },
      })
      .where(eq(ingestRuns.idempotencyKey, runKey));
  } catch (error) {
    try {
      await db
        .update(ingestRuns)
        .set({
          status: "failed",
          payloadSummaryJson: {
            ...runSummaryBase,
            inserted,
            updated,
            skipped_duplicates: skippedDuplicates,
            error: error instanceof Error ? error.message : "Database error",
          },
        })
        .where(eq(ingestRuns.idempotencyKey, runKey));
    } catch {
      // Best-effort failure marking
    }

    return NextResponse.json(
      { ok: false, error: "Failed to persist weekly jobs payload" },
      { status: 500, headers: INGEST_NO_STORE_HEADERS },
    );
  }

  revalidateTag("jobs:list", { expire: 0 });
  revalidatePath("/workspace/jobs");

  return NextResponse.json(
    {
      ok: true,
      mode,
      total: jobs.length,
      inserted,
      updated,
      skipped_duplicates: skippedDuplicates,
      items,
    },
    { status: 200, headers: INGEST_NO_STORE_HEADERS },
  );
}
