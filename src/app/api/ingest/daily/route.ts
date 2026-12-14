import { getDb } from "@/db";
import {
  ingestRuns,
  interviewQuestions,
  interviewSets,
  posts,
  questionHistory,
  type InterviewFollowUpItem,
  type PostTopicItem,
  type QuestionHistoryKind,
} from "@/db/schema";
import {
  INGEST_NO_STORE_HEADERS,
  verifyIngestBearer,
} from "@/lib/ingest-auth";
import { calculateReadingMinutes } from "@/lib/markdown";
import { and, eq } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { createHash, randomUUID } from "node:crypto";
import { z } from "zod";

export const dynamic = "force-dynamic";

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

const stringListSchema = z.preprocess((raw) => {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item ?? "").trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}, z.array(z.string()));

const topicItemSchema = z.preprocess(
  (raw) => {
    if (typeof raw === "string") {
      const trimmed = raw.trim();
      return { title: trimmed, domain: "CS", summary: "" };
    }
    if (raw && typeof raw === "object") {
      const obj = raw as Record<string, unknown>;
      return {
        title: String(obj.title ?? obj.label ?? "").trim(),
        domain: String(obj.domain ?? obj.category ?? "CS").trim() || "CS",
        summary: String(obj.summary ?? obj.description ?? "").trim(),
      };
    }
    return raw;
  },
  z.object({
    title: z.string().min(1),
    domain: z.string().min(1),
    summary: z.string().default(""),
  }),
);

const followUpItemSchema = z.preprocess(
  (raw) => {
    if (typeof raw === "string") {
      return { question: raw.trim(), keyPoint: "" };
    }
    if (raw && typeof raw === "object") {
      const obj = raw as Record<string, unknown>;
      return {
        question: String(obj.question ?? "").trim(),
        keyPoint: String(
          obj.keyPoint ?? obj.key_point ?? obj.answer_hint ?? "",
        ).trim(),
      };
    }
    return raw;
  },
  z.object({
    question: z.string().min(1),
    keyPoint: z.string().default(""),
  }),
);

const csPostSchema = z.preprocess(
  (raw) => {
    if (!raw || typeof raw !== "object") return raw;
    const obj = raw as Record<string, unknown>;
    const tldrVal = obj.tldr;
    const normalizedTldr = Array.isArray(tldrVal)
      ? tldrVal.map((item) => String(item ?? "").trim()).filter(Boolean)
      : typeof tldrVal === "string"
        ? tldrVal
            .split(/\r?\n/)
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
    const rawSummary = obj.summary;
    const resolvedSummary =
      typeof rawSummary === "string"
        ? rawSummary.trim()
        : (normalizedTldr[0] ?? "");

    return {
      slug: typeof obj.slug === "string" ? obj.slug.trim() : obj.slug,
      title: typeof obj.title === "string" ? obj.title.trim() : obj.title,
      tldr: normalizedTldr,
      summary: resolvedSummary,
      content_md: obj.content_md ?? obj.contentMd,
      tags: obj.tags ?? [],
      topics: obj.topics ?? obj.topicsJson ?? [],
      reading_minutes: obj.reading_minutes ?? obj.readingTimeMin,
    };
  },
  z.object({
    slug: z.string().min(1),
    title: z.string().min(1),
    tldr: z.array(z.string()).default([]),
    summary: z.string().default(""),
    content_md: z.string().min(1),
    tags: stringListSchema.default([]),
    topics: z.array(topicItemSchema).default([]),
    reading_minutes: z.number().int().positive().optional(),
  }),
);

const interviewQuestionSchema = z.preprocess(
  (raw) => {
    if (!raw || typeof raw !== "object") return raw;
    const obj = raw as Record<string, unknown>;
    return {
      question: obj.question,
      spoken_summary: obj.spoken_summary ?? obj.spokenSummary,
      deep_dive_md: obj.deep_dive_md ?? obj.deepDiveMd,
      follow_ups: obj.follow_ups ?? obj.followUps ?? obj.followUpsJson ?? [],
      tags: obj.tags ?? obj.tagsJson ?? [],
      topic_fingerprint:
        obj.topic_fingerprint ?? obj.topicFingerprint ?? obj.fingerprint,
    };
  },
  z.object({
    question: z.string().trim().min(1),
    spoken_summary: z.string().trim().min(1),
    deep_dive_md: z.string().trim().min(1),
    follow_ups: z.array(followUpItemSchema).default([]),
    tags: stringListSchema.default([]),
    topic_fingerprint: z.string().trim().min(1),
  }),
);

const historyEntrySchema = z.preprocess(
  (raw) => {
    if (!raw || typeof raw !== "object") return raw;
    const obj = raw as Record<string, unknown>;
    return {
      kind: obj.kind ?? obj.sourceKind ?? obj.source_kind ?? "cs",
      topic_fingerprint:
        obj.topic_fingerprint ?? obj.topicFingerprint ?? obj.fingerprint,
      question_title:
        obj.question_title ??
        obj.questionTitle ??
        obj.topicLabel ??
        obj.topic_label ??
        obj.questionSummary,
      keywords: obj.keywords ?? obj.keywordsJson ?? [],
    };
  },
  z.object({
    kind: z.enum(["interview", "cs"]).default("cs"),
    topic_fingerprint: z.string().trim().min(1),
    question_title: z.string().trim().min(1),
    keywords: stringListSchema.default([]),
  }),
);

const dailyIngestSchema = z.preprocess(
  (raw) => {
    if (!raw || typeof raw !== "object") return raw;
    const obj = raw as Record<string, unknown>;
    const interviewSet =
      obj.interviewSet && typeof obj.interviewSet === "object"
        ? (obj.interviewSet as Record<string, unknown>)
        : null;

    return {
      date_kst: obj.date_kst ?? obj.runDate ?? obj.run_date,
      project_id: obj.project_id ?? obj.projectId,
      project_title:
        obj.project_title ??
        obj.projectTitle ??
        interviewSet?.projectTitle ??
        obj.project_id ??
        obj.projectId,
      summary:
        obj.summary ??
        interviewSet?.summary ??
        interviewSet?.focusTheme ??
        obj.focusTheme ??
        "",
      cs_post: obj.cs_post ?? obj.post,
      interview_questions: obj.interview_questions ?? obj.questions,
      history_entries: obj.history_entries ?? obj.historyEntries,
    };
  },
  z.object({
    date_kst: z
      .string()
      .trim()
      .refine(isValidIsoDate, "date_kst must be a valid YYYY-MM-DD date"),
    project_id: z.string().trim().min(1),
    project_title: z.string().trim().min(1),
    summary: z.string().trim().default(""),
    cs_post: csPostSchema,
    interview_questions: z.array(interviewQuestionSchema).min(1).max(10),
    history_entries: z.array(historyEntrySchema).optional(),
  }),
);

function buildPublicUrl(path: string): string {
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  return origin ? `${origin}${path}` : path;
}

function isPgUniqueViolation(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const record = error as { code?: unknown; cause?: unknown };
  if (record.code === "23505") return true;
  if (record.cause && typeof record.cause === "object") {
    return (record.cause as { code?: unknown }).code === "23505";
  }
  return false;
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

  const parsed = dailyIngestSchema.safeParse(rawBody);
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

  const {
    date_kst,
    project_id,
    project_title,
    summary,
    cs_post,
    interview_questions,
    history_entries,
  } = parsed.data;

  const idempotencyKey = `daily:${date_kst}`;
  const db = getDb();

  const initialSummary = {
    date_kst,
    project_id,
    project_title,
    post_slug: cs_post.slug,
    question_count: interview_questions.length,
  };

  const [claimed] = await db
    .insert(ingestRuns)
    .values({
      idempotencyKey,
      kind: "daily",
      status: "processing",
      payloadSummaryJson: initialSummary,
    })
    .onConflictDoNothing({ target: ingestRuns.idempotencyKey })
    .returning();

  if (!claimed) {
    const [existingRun] = await db
      .select()
      .from(ingestRuns)
      .where(eq(ingestRuns.idempotencyKey, idempotencyKey))
      .limit(1);

    if (existingRun?.status === "failed") {
      const [retried] = await db
        .update(ingestRuns)
        .set({
          status: "processing",
          payloadSummaryJson: initialSummary,
        })
        .where(
          and(
            eq(ingestRuns.idempotencyKey, idempotencyKey),
            eq(ingestRuns.status, "failed"),
          ),
        )
        .returning();

      if (!retried) {
        return NextResponse.json(
          {
            ok: true,
            deduplicated: true,
            idempotency_key: idempotencyKey,
            date_kst,
          },
          { status: 200, headers: INGEST_NO_STORE_HEADERS },
        );
      }
    } else {
      return NextResponse.json(
        {
          ok: true,
          deduplicated: true,
          idempotency_key: idempotencyKey,
          date_kst,
          status: existingRun?.status ?? "completed",
        },
        { status: 200, headers: INGEST_NO_STORE_HEADERS },
      );
    }
  }

  const postId = randomUUID();
  const setId = randomUUID();
  const readingMinutes =
    cs_post.reading_minutes ?? calculateReadingMinutes(cs_post.content_md);

  const historyMap = new Map<
    string,
    {
      projectId: string;
      kind: QuestionHistoryKind;
      topicFingerprint: string;
      questionTitle: string;
      keywordsJson: string[];
      askedDate: string;
    }
  >();

  for (const q of interview_questions) {
    historyMap.set(q.topic_fingerprint, {
      projectId: project_id,
      kind: "interview",
      topicFingerprint: q.topic_fingerprint,
      questionTitle: q.question,
      keywordsJson: q.tags,
      askedDate: date_kst,
    });
  }

  if (history_entries && history_entries.length > 0) {
    for (const entry of history_entries) {
      if (!historyMap.has(entry.topic_fingerprint)) {
        historyMap.set(entry.topic_fingerprint, {
          projectId: project_id,
          kind: entry.kind,
          topicFingerprint: entry.topic_fingerprint,
          questionTitle: entry.question_title,
          keywordsJson: entry.keywords,
          askedDate: date_kst,
        });
      }
    }
  } else {
    for (const topic of cs_post.topics) {
      const fingerprint = createHash("sha256")
        .update(`${project_id}:cs:${topic.title.toLowerCase()}`)
        .digest("hex");
      if (!historyMap.has(fingerprint)) {
        historyMap.set(fingerprint, {
          projectId: project_id,
          kind: "cs",
          topicFingerprint: fingerprint,
          questionTitle: topic.title,
          keywordsJson: Array.from(
            new Set([topic.domain, ...cs_post.tags].filter(Boolean)),
          ),
          askedDate: date_kst,
        });
      }
    }
  }

  const historyRows = Array.from(historyMap.values());
  const topicsJson: PostTopicItem[] = cs_post.topics.map((t) => ({
    title: t.title,
    domain: t.domain,
    summary: t.summary,
  }));

  const questionRows = interview_questions.map((q, index) => ({
    setId,
    orderIndex: index + 1,
    projectId: project_id,
    question: q.question,
    spokenSummary: q.spoken_summary,
    deepDiveMd: q.deep_dive_md,
    followUpsJson: q.follow_ups.map(
      (f): InterviewFollowUpItem => ({
        question: f.question,
        keyPoint: f.keyPoint,
      }),
    ),
    tagsJson: q.tags,
  }));

  try {
    await db.batch([
      db.insert(posts).values({
        id: postId,
        slug: cs_post.slug,
        kind: "daily_cs",
        title: cs_post.title,
        tldr: cs_post.tldr,
        summary: cs_post.summary,
        contentMd: cs_post.content_md,
        projectId: project_id,
        tags: cs_post.tags,
        topicsJson,
        readingMinutes,
        published: true,
        publishedAt: new Date(),
      }),
      db.insert(interviewSets).values({
        id: setId,
        dateKst: date_kst,
        projectId: project_id,
        projectTitle: project_title,
        summary,
      }),
      db.insert(interviewQuestions).values(questionRows),
      db
        .insert(questionHistory)
        .values(historyRows)
        .onConflictDoNothing({ target: questionHistory.topicFingerprint }),
      db
        .update(ingestRuns)
        .set({
          status: "completed",
          payloadSummaryJson: {
            ...initialSummary,
            post_id: postId,
            interview_set_id: setId,
            history_count: historyRows.length,
          },
        })
        .where(eq(ingestRuns.idempotencyKey, idempotencyKey)),
    ]);
  } catch (error) {
    try {
      await db
        .update(ingestRuns)
        .set({
          status: "failed",
          payloadSummaryJson: {
            ...initialSummary,
            error: error instanceof Error ? error.message : "Database error",
          },
        })
        .where(eq(ingestRuns.idempotencyKey, idempotencyKey));
    } catch {
      // Best-effort failure marking
    }

    const conflict = isPgUniqueViolation(error);
    return NextResponse.json(
      {
        ok: false,
        error: conflict
          ? "Duplicate post slug or interview date already exists"
          : "Failed to persist daily ingest payload",
      },
      { status: conflict ? 409 : 500, headers: INGEST_NO_STORE_HEADERS },
    );
  }

  revalidateTag("blog:list", { expire: 0 });
  revalidateTag("blog:kind:daily_cs", { expire: 0 });
  revalidateTag(`blog:${cs_post.slug}`, { expire: 0 });
  revalidateTag(`blog:project:${project_id}`, { expire: 0 });
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${cs_post.slug}`);
  revalidatePath("/projects");
  revalidatePath("/feed.xml");
  revalidatePath("/sitemap.xml");
  revalidatePath("/workspace/interview");

  return NextResponse.json(
    {
      ok: true,
      deduplicated: false,
      idempotency_key: idempotencyKey,
      date_kst,
      project_id,
      post_id: postId,
      post_slug: cs_post.slug,
      postUrl: buildPublicUrl(`/blog/${cs_post.slug}`),
      interview_set_id: setId,
      interviewUrl: buildPublicUrl(`/workspace/interview?date=${date_kst}`),
      question_count: interview_questions.length,
    },
    { status: 201, headers: INGEST_NO_STORE_HEADERS },
  );
}
