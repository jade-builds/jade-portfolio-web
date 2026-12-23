import { getOptionalOwnerSession } from "@/lib/owner-guard";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { SignInCard } from "./SignInCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "소유자 로그인",
  robots: {
    index: false,
    follow: false,
  },
};

function sanitizeCallbackUrl(raw?: string | string[]): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.startsWith("/\\") ||
    value.startsWith("/sign-in")
  ) {
    return "/";
  }
  return value;
}

function normalizeErrorParam(raw?: string | string[]): string | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const params = await searchParams;
  const callbackUrl = sanitizeCallbackUrl(params.callbackUrl);
  const errorCode = normalizeErrorParam(params.error);

  let existingOwner = null;
  if (!errorCode) {
    try {
      existingOwner = await getOptionalOwnerSession();
    } catch {
      existingOwner = null;
    }
  }

  if (existingOwner) {
    redirect(callbackUrl);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6 py-16">
      <SignInCard callbackUrl={callbackUrl} errorCode={errorCode} />
    </main>
  );
}
