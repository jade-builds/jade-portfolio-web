import { and, desc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { getDb } from "@/db";
import { posts, type PostKind, type PostRecord, type PostTopicItem } from "@/db/schema";

export interface PublicPostSummary {
  id: string;
  slug: string;
  kind: PostKind;
  title: string;
  tldr: string[];
  summary: string;
  projectId: string | null;
  tags: string[];
  topicsJson: PostTopicItem[];
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
}

function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

function toIsoString(value: Date | string): string {
  if (value instanceof Date) {
    return value.toISOString();
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date(0).toISOString() : parsed.toISOString();
}

export function serializePostSummary(post: PostRecord): PublicPostSummary {
  return {
    id: post.id,
    slug: post.slug,
    kind: post.kind,
    title: post.title,
    tldr: Array.isArray(post.tldr) ? post.tldr : [],
    summary: post.summary ?? "",
    projectId: post.projectId ?? null,
    tags: Array.isArray(post.tags) ? post.tags : [],
    topicsJson: Array.isArray(post.topicsJson) ? post.topicsJson : [],
    readingMinutes: post.readingMinutes ?? 5,
    publishedAt: toIsoString(post.publishedAt),
    updatedAt: toIsoString(post.updatedAt),
  };
}

/**
 * Fetches published public writing entries ordered by latest publication date.
 * Returns [] safely when DATABASE_URL is missing or the database is unreachable.
 */
export async function getPublicPosts(kind?: PostKind): Promise<PostRecord[]> {
  if (!hasDatabaseUrl()) {
    return [];
  }

  try {
    const cachedFetch = unstable_cache(
      async () => {
        const db = getDb();
        const conditions = [eq(posts.published, true)];
        if (kind) {
          conditions.push(eq(posts.kind, kind));
        }

        return db
          .select()
          .from(posts)
          .where(and(...conditions))
          .orderBy(desc(posts.publishedAt), desc(posts.createdAt));
      },
      ["public-posts", kind ?? "all"],
      {
        revalidate: 3600,
        tags: kind ? ["blog:list", `blog:kind:${kind}`] : ["blog:list"],
      },
    );

    return await cachedFetch();
  } catch {
    return [];
  }
}

/**
 * Fetches a single published post by slug.
 * Returns null safely when DATABASE_URL is missing, DB fails, or post is unpublished.
 */
export async function getPublicPostBySlug(slug: string): Promise<PostRecord | null> {
  const normalizedSlug = slug.trim();
  if (!hasDatabaseUrl() || !normalizedSlug) {
    return null;
  }

  try {
    const cachedFetch = unstable_cache(
      async () => {
        const db = getDb();
        const rows = await db
          .select()
          .from(posts)
          .where(and(eq(posts.slug, normalizedSlug), eq(posts.published, true)))
          .limit(1);
        return rows[0] ?? null;
      },
      ["public-post-by-slug", normalizedSlug],
      {
        revalidate: 3600,
        tags: ["blog:list", `blog:${normalizedSlug}`],
      },
    );

    return await cachedFetch();
  } catch {
    return null;
  }
}

/**
 * Fetches published posts associated with a given portfolio projectId.
 */
export async function getPostsByProjectId(projectId: string): Promise<PostRecord[]> {
  const normalizedId = projectId.trim();
  if (!hasDatabaseUrl() || !normalizedId) {
    return [];
  }

  try {
    const cachedFetch = unstable_cache(
      async () => {
        const db = getDb();
        return db
          .select()
          .from(posts)
          .where(and(eq(posts.projectId, normalizedId), eq(posts.published, true)))
          .orderBy(desc(posts.publishedAt), desc(posts.createdAt));
      },
      ["public-posts-by-project", normalizedId],
      {
        revalidate: 3600,
        tags: ["blog:list", `blog:project:${normalizedId}`],
      },
    );

    return await cachedFetch();
  } catch {
    return [];
  }
}
