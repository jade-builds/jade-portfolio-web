import { getDb } from "@/db";
import { account } from "@/db/schema";
import { getAuth } from "@/lib/auth";
import { and, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export interface OwnerSession {
  session: {
    id: string;
    userId: string;
    expiresAt: Date;
    token: string;
  };
  user: {
    id: string;
    email: string;
    emailVerified: boolean;
    name: string;
    image?: string | null;
  };
  googleSub: string | null;
}

type VerificationResult =
  | { ok: true; data: OwnerSession }
  | { ok: false; reason: "unauthenticated" | "forbidden" };

const PRIVATE_NO_STORE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
} as const;

function sanitizeCallbackUrl(callbackUrl?: string): string | null {
  if (!callbackUrl) return null;
  if (
    !callbackUrl.startsWith("/") ||
    callbackUrl.startsWith("//") ||
    callbackUrl.startsWith("/\\") ||
    callbackUrl.startsWith("/sign-in")
  ) {
    return null;
  }
  return callbackUrl;
}

async function verifyOwnerSession(requestHeaders: Headers): Promise<VerificationResult> {
  const sessionResult = await getAuth().api.getSession({
    headers: requestHeaders,
  });

  if (!sessionResult?.user || !sessionResult?.session) {
    return { ok: false, reason: "unauthenticated" };
  }

  const ownerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase() ?? "";
  if (!ownerEmail) {
    return { ok: false, reason: "forbidden" };
  }

  const userEmail = sessionResult.user.email?.trim().toLowerCase() ?? "";
  if (sessionResult.user.emailVerified !== true || userEmail !== ownerEmail) {
    return { ok: false, reason: "forbidden" };
  }

  const [linkedGoogle] = await getDb()
    .select({ accountId: account.accountId })
    .from(account)
    .where(
      and(
        eq(account.userId, sessionResult.user.id),
        eq(account.providerId, "google"),
      ),
    )
    .limit(1);

  const googleSub = linkedGoogle?.accountId ?? null;
  const expectedSub = process.env.OWNER_GOOGLE_SUB?.trim() ?? "";

  if (expectedSub && googleSub !== expectedSub) {
    return { ok: false, reason: "forbidden" };
  }

  return {
    ok: true,
    data: {
      session: {
        id: sessionResult.session.id,
        userId: sessionResult.session.userId,
        expiresAt: sessionResult.session.expiresAt,
        token: sessionResult.session.token,
      },
      user: {
        id: sessionResult.user.id,
        email: sessionResult.user.email,
        emailVerified: sessionResult.user.emailVerified,
        name: sessionResult.user.name,
        image: sessionResult.user.image,
      },
      googleSub,
    },
  };
}

/**
 * Server-side owner verification for Server Components and Server Actions.
 * Redirects to `/sign-in` when unauthenticated or when owner verification fails.
 */
export async function requireOwnerSession(options?: {
  callbackUrl?: string;
}): Promise<OwnerSession> {
  const requestHeaders = await headers();
  const result = await verifyOwnerSession(requestHeaders);

  if (!result.ok) {
    const rawCallback =
      options?.callbackUrl ??
      requestHeaders.get("x-workspace-callback-url") ??
      undefined;
    const safeCallback = sanitizeCallbackUrl(rawCallback);
    const params = new URLSearchParams();
    if (result.reason === "forbidden") {
      params.set("error", "forbidden");
    }
    if (safeCallback) {
      params.set("callbackUrl", safeCallback);
    }
    const query = params.toString();
    redirect(query ? `/sign-in?${query}` : "/sign-in");
  }

  return result.data;
}

/**
 * Non-redirecting owner session check for Route Handlers (`/api/private/*`).
 * Returns 401 when unauthenticated and 403 when email/sub verification fails.
 */
export async function requireOwnerApiSession(): Promise<
  | { ok: true; session: OwnerSession }
  | { ok: false; response: NextResponse }
> {
  const result = await verifyOwnerSession(await headers());

  if (!result.ok) {
    if (result.reason === "unauthenticated") {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "Unauthorized" },
          { status: 401, headers: PRIVATE_NO_STORE_HEADERS },
        ),
      };
    }

    return {
      ok: false,
      response: NextResponse.json(
        { error: "Forbidden" },
        { status: 403, headers: PRIVATE_NO_STORE_HEADERS },
      ),
    };
  }

  return { ok: true, session: result.data };
}

/**
 * Optional owner session lookup without throwing or redirecting.
 */
export async function getOptionalOwnerSession(): Promise<OwnerSession | null> {
  const result = await verifyOwnerSession(await headers());
  return result.ok ? result.data : null;
}
