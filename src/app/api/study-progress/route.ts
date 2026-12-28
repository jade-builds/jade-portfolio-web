import { getDb } from "@/db";
import { studyProgress, type StudyDomain } from "@/db/schema";
import {
  getOptionalOwnerSession,
  requireOwnerApiSession,
} from "@/lib/owner-guard";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";

export const dynamic = "force-dynamic";

const STUDY_DOMAINS = [
  "algorithm",
  "kubernetes",
  "aws-ai",
  "cs-architecture",
  "kafka",
  "redis",
] as const;
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

const KST_DATE_FORMATTER = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const studyDomainSchema = z.enum(STUDY_DOMAINS);

const updateStudyProgressSchema = z.object({
  domain: studyDomainSchema,
  slug: z.string().trim().min(1).max(160),
  completed: z.boolean(),
});

interface StudyProgressItemResponse {
  completed: boolean;
  completedAt: string | null;
  completedDate: string | null;
}

function formatKstDate(date: Date): string {
  return KST_DATE_FORMATTER.format(date);
}

function serializeItem(
  completed: boolean,
  completedAt: Date | null,
): StudyProgressItemResponse {
  if (!completed || !completedAt) {
    return {
      completed,
      completedAt: null,
      completedDate: null,
    };
  }

  return {
    completed: true,
    completedAt: completedAt.toISOString(),
    completedDate: formatKstDate(completedAt),
  };
}

/**
 * Returns study completion status for one domain (keyed by slug)
 * or all domains (keyed by `${domain}:${slug}`).
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawDomain = searchParams.get("domain");

  let parsedDomain: StudyDomain | null = null;
  if (rawDomain !== null) {
    const result = studyDomainSchema.safeParse(rawDomain);
    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid domain query parameter" },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }
    parsedDomain = result.data;
  }

  const ownerSession = await getOptionalOwnerSession();
  const isOwner = ownerSession !== null;

  try {
    const db = getDb();
    const rows = parsedDomain
      ? await db
          .select({
            domain: studyProgress.domain,
            slug: studyProgress.slug,
            completed: studyProgress.completed,
            completedAt: studyProgress.completedAt,
          })
          .from(studyProgress)
          .where(eq(studyProgress.domain, parsedDomain))
      : await db
          .select({
            domain: studyProgress.domain,
            slug: studyProgress.slug,
            completed: studyProgress.completed,
            completedAt: studyProgress.completedAt,
          })
          .from(studyProgress);

    const items: Record<string, StudyProgressItemResponse> = {};
    for (const row of rows) {
      if (!row.completed && !isOwner) {
        continue;
      }
      const key = parsedDomain ? row.slug : `${row.domain}:${row.slug}`;
      items[key] = serializeItem(row.completed, row.completedAt);
    }

    return NextResponse.json(
      { isOwner, items },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to load study progress" },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}

/**
 * Owner-only upsert for toggling completion state of a study item.
 */
export async function POST(request: Request) {
  const guard = await requireOwnerApiSession();
  if (!guard.ok) {
    return guard.response;
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const parsed = updateStudyProgressSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        details: z.flattenError(parsed.error),
      },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const { domain, slug, completed } = parsed.data;
  const now = new Date();
  const completedAt = completed ? now : null;
  const updatedAt = now;

  try {
    const [row] = await getDb()
      .insert(studyProgress)
      .values({
        domain,
        slug,
        completed,
        completedAt,
        updatedAt,
      })
      .onConflictDoUpdate({
        target: [studyProgress.domain, studyProgress.slug],
        set: {
          completed,
          completedAt,
          updatedAt,
        },
      })
      .returning({
        completed: studyProgress.completed,
        completedAt: studyProgress.completedAt,
      });

    const item = serializeItem(
      row?.completed ?? completed,
      row?.completedAt ?? completedAt,
    );

    return NextResponse.json(
      { ok: true, domain, slug, item },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to save study progress" },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}
