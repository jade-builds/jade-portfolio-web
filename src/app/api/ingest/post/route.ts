import { getProjectById } from "@/data/career";
import { getDb } from "@/db";
import { posts, type PostTopicItem } from "@/db/schema";
import {
  INGEST_NO_STORE_HEADERS,
  verifyIngestBearer,
} from "@/lib/ingest-auth";
import { calculateReadingMinutes } from "@/lib/markdown";
import { eq } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { z } from "zod";

export const dynamic = "force-dynamic";

const ISO_DATETIME_RE =
  /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/i;

function isSafeSlugSegment(value: string): boolean {
  return (
    value.length > 0 &&
    value !== "." &&
    value !== ".." &&
    !/[/\\\s?#]/.test(value)
  );
}

function normalizeNullableString(raw: unknown): string | null {
  if (raw === null || raw === undefined) return null;
  const trimmed = String(raw).trim();
  return trimmed ? trimmed : null;
}

const stringListSchema = z.preprocess((raw) => {
  if (Array.isArray(raw)) {
    return Array.from(
      new Set(raw.map((item) => String(item ?? "").trim()).filter(Boolean)),
    );
  }
  if (typeof raw === "string") {
    return Array.from(
      new Set(
        raw
          .split(/\r?\n|,/)
          .map((item) => item.trim())
          .filter(Boolean),
      ),
    );
  }
  return [];
}, z.array(z.string()));

const tldrSchema = z.preprocess((raw) => {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item ?? "").trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}, z.array(z.string()));

const topicItemSchema = z.preprocess(
  (raw) => {
    if (typeof raw === "string") {
      return {
        category: "",
        title: raw.trim(),
        summary: "",
      };
    }
    if (raw && typeof raw === "object") {
      const obj = raw as Record<string, unknown>;
      return {
        category: String(obj.category ?? obj.domain ?? "").trim(),
        title: String(obj.title ?? obj.label ?? "").trim(),
        summary: String(obj.summary ?? obj.description ?? "").trim(),
      };
    }
    return raw;
  },
  z.object({
    category: z.string().optional().default(""),
    title: z.string().min(1),
    summary: z.string().optional().default(""),
  }),
);

const postIngestSchema = z.preprocess(
  (raw) => {
    if (!raw || typeof raw !== "object") return raw;
    const obj = raw as Record<string, unknown>;
    const rawPublishedAt = obj.published_at ?? obj.publishedAt;
    const normalizedPublishedAt =
      rawPublishedAt === null || rawPublishedAt === undefined
        ? undefined
        : typeof rawPublishedAt === "string"
          ? rawPublishedAt.trim() || undefined
          : rawPublishedAt;

    return {
      slug: typeof obj.slug === "string" ? obj.slug.trim() : obj.slug,
      kind: obj.kind ?? "essay",
      title: typeof obj.title === "string" ? obj.title.trim() : obj.title,
      tldr: obj.tldr ?? [],
      summary: typeof obj.summary === "string" ? obj.summary.trim() : obj.summary,
      content_md: obj.content_md ?? obj.contentMd,
      project_id: normalizeNullableString(obj.project_id ?? obj.projectId),
      tags: obj.tags ?? [],
      topics: obj.topics ?? obj.topicsJson ?? [],
      published: obj.published ?? true,
      published_at: normalizedPublishedAt,
    };
  },
  z.object({
    slug: z
      .string()
      .trim()
      .min(1)
      .max(200)
      .refine(isSafeSlugSegment, "slug must be a single valid URL path segment"),
    kind: z.enum(["essay", "daily_cs"]).default("essay"),
    title: z.string().trim().min(1),
    tldr: tldrSchema.default([]),
    summary: z.string().trim().optional(),
    content_md: z
      .string()
      .refine((val) => val.trim().length > 0, "content_md must not be empty"),
    project_id: z.string().nullable().default(null),
    tags: stringListSchema.default([]),
    topics: z.array(topicItemSchema).default([]),
    published: z.boolean().default(true),
    published_at: z
      .string()
      .trim()
      .refine(
        (val) => ISO_DATETIME_RE.test(val) && !Number.isNaN(Date.parse(val)),
        "published_at must be a valid ISO date or datetime string",
      )
      .optional(),
  }),
);

/**
 * Upserts a standalone essay or Daily CS article by slug and immediately
 * invalidates all public blog, home, and linked project caches.
 */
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

  const parsed = postIngestSchema.safeParse(rawBody);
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
    slug,
    kind,
    title,
    tldr,
    summary,
    content_md,
    project_id,
    tags,
    topics,
    published,
    published_at,
  } = parsed.data;

  const resolvedSummary = summary ?? tldr[0] ?? "";
  const readingMinutes = calculateReadingMinutes(content_md);
  const resolvedPublishedAt = published_at ? new Date(published_at) : undefined;
  const topicsJson: PostTopicItem[] = topics.map((topic) => ({
    title: topic.title,
    domain: topic.category || (kind === "daily_cs" ? "CS" : ""),
    summary: topic.summary,
  }));

  const db = getDb();

  let previous: { kind: string; projectId: string | null } | undefined;
  let upserted: {
    id: string;
    slug: string;
    kind: string;
    projectId: string | null;
  };

  try {
    const [existing] = await db
      .select({ kind: posts.kind, projectId: posts.projectId })
      .from(posts)
      .where(eq(posts.slug, slug))
      .limit(1);
    previous = existing;

    const now = new Date();
    const [row] = await db
      .insert(posts)
      .values({
        id: randomUUID(),
        slug,
        kind,
        title,
        tldr,
        summary: resolvedSummary,
        contentMd: content_md,
        projectId: project_id,
        tags,
        topicsJson,
        readingMinutes,
        published,
        publishedAt: resolvedPublishedAt ?? now,
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: posts.slug,
        set: {
          kind,
          title,
          tldr,
          summary: resolvedSummary,
          contentMd: content_md,
          projectId: project_id,
          tags,
          topicsJson,
          readingMinutes,
          published,
          ...(resolvedPublishedAt ? { publishedAt: resolvedPublishedAt } : {}),
          updatedAt: now,
        },
      })
      .returning({
        id: posts.id,
        slug: posts.slug,
        kind: posts.kind,
        projectId: posts.projectId,
      });

    if (!row) {
      return NextResponse.json(
        { ok: false, error: "Failed to persist post payload" },
        { status: 500, headers: INGEST_NO_STORE_HEADERS },
      );
    }

    upserted = row;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to persist post payload" },
      { status: 500, headers: INGEST_NO_STORE_HEADERS },
    );
  }

  revalidateTag("blog:list", { expire: 0 });
  revalidateTag(`blog:kind:${upserted.kind}`, { expire: 0 });
  if (previous?.kind && previous.kind !== upserted.kind) {
    revalidateTag(`blog:kind:${previous.kind}`, { expire: 0 });
  }
  revalidateTag(`blog:${upserted.slug}`, { expire: 0 });
  if (upserted.projectId) {
    revalidateTag(`blog:project:${upserted.projectId}`, { expire: 0 });
  }
  if (previous?.projectId && previous.projectId !== upserted.projectId) {
    revalidateTag(`blog:project:${previous.projectId}`, { expire: 0 });
  }

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${upserted.slug}`);
  revalidatePath("/projects");

  const projectIdsToRevalidate = new Set<string>(
    [upserted.projectId, previous?.projectId].filter((id): id is string => Boolean(id)),
  );
  for (const pid of projectIdsToRevalidate) {
    const project = getProjectById(pid);
    if (project) {
      revalidatePath(`/projects/${project.slug}`);
    }
  }

  revalidatePath("/feed.xml");
  revalidatePath("/sitemap.xml");

  return NextResponse.json(
    {
      ok: true,
      id: upserted.id,
      slug: upserted.slug,
      kind: upserted.kind,
      url: `/blog/${upserted.slug}`,
    },
    { status: 200, headers: INGEST_NO_STORE_HEADERS },
  );
}
