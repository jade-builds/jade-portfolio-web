import { getDb } from "@/db";
import * as schema from "@/db/schema";
import { APIError, betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { and, eq } from "drizzle-orm";

function getOwnerEmail(): string {
  return process.env.OWNER_EMAIL?.trim().toLowerCase() ?? "";
}

function getOwnerGoogleSub(): string {
  return process.env.OWNER_GOOGLE_SUB?.trim() ?? "";
}

function assertOwnerIdentity(email?: string | null, emailVerified?: boolean | null): void {
  const ownerEmail = getOwnerEmail();
  if (!ownerEmail) {
    throw new APIError("FORBIDDEN", {
      code: "OWNER_NOT_CONFIGURED",
      message: "OWNER_EMAIL is not configured.",
    });
  }

  const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!normalizedEmail || normalizedEmail !== ownerEmail || emailVerified !== true) {
    throw new APIError("FORBIDDEN", {
      code: "OWNER_ONLY",
      message: "Access is restricted to the verified owner account.",
    });
  }
}

function createAuth() {
  const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  return betterAuth({
    baseURL: process.env.BETTER_AUTH_URL?.trim() || undefined,
    secret: process.env.BETTER_AUTH_SECRET?.trim() || undefined,
    trustedOrigins: siteOrigin ? [siteOrigin] : undefined,
    database: drizzleAdapter(getDb(), {
      provider: "pg",
      schema,
    }),
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID ?? "",
        clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      },
    },
    session: {
      cookieCache: {
        enabled: true,
        maxAge: 5 * 60,
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            assertOwnerIdentity(user.email, user.emailVerified);
            return { data: user };
          },
        },
      },
      account: {
        create: {
          before: async (account) => {
            if (account.providerId !== "google") {
              throw new APIError("FORBIDDEN", {
                code: "PROVIDER_NOT_ALLOWED",
                message: "Only Google OAuth accounts are permitted.",
              });
            }

            const ownerGoogleSub = getOwnerGoogleSub();
            if (ownerGoogleSub && account.accountId !== ownerGoogleSub) {
              throw new APIError("FORBIDDEN", {
                code: "OWNER_SUB_MISMATCH",
                message: "Google subject does not match OWNER_GOOGLE_SUB.",
              });
            }
            return { data: account };
          },
        },
      },
      session: {
        create: {
          before: async (session) => {
            const ownerEmail = getOwnerEmail();
            if (!ownerEmail) {
              throw new APIError("FORBIDDEN", {
                code: "OWNER_NOT_CONFIGURED",
                message: "OWNER_EMAIL is not configured.",
              });
            }

            const db = getDb();
            const [dbUser] = await db
              .select({
                id: schema.user.id,
                email: schema.user.email,
                emailVerified: schema.user.emailVerified,
              })
              .from(schema.user)
              .where(eq(schema.user.id, session.userId))
              .limit(1);

            assertOwnerIdentity(dbUser?.email, dbUser?.emailVerified);

            const ownerGoogleSub = getOwnerGoogleSub();
            if (ownerGoogleSub) {
              const [linkedGoogle] = await db
                .select({ accountId: schema.account.accountId })
                .from(schema.account)
                .where(
                  and(
                    eq(schema.account.userId, session.userId),
                    eq(schema.account.providerId, "google"),
                  ),
                )
                .limit(1);

              if (!linkedGoogle || linkedGoogle.accountId !== ownerGoogleSub) {
                throw new APIError("FORBIDDEN", {
                  code: "OWNER_SUB_MISMATCH",
                  message: "Google subject does not match OWNER_GOOGLE_SUB.",
                });
              }
            }

            return { data: session };
          },
        },
      },
    },
    plugins: [nextCookies()],
  });
}

export type AuthInstance = ReturnType<typeof createAuth>;

let _auth: AuthInstance | null = null;

/**
 * Lazy-initialized Better Auth instance to avoid touching DATABASE_URL at build time.
 */
export function getAuth(): AuthInstance {
  if (!_auth) {
    _auth = createAuth();
  }
  return _auth;
}
