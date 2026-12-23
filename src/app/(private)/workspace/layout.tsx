import { SignOutButton } from "@/components/private/SignOutButton";
import { WorkspaceNav } from "@/components/private/WorkspaceNav";
import { requireOwnerSession } from "@/lib/owner-guard";
import { Lock } from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { connection } from "next/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Private Workspace",
    template: "%s | Private Workspace",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function WorkspaceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connection();
  const requestHeaders = await headers();
  const requestedPath = requestHeaders.get("x-workspace-callback-url") ?? undefined;
  const owner = await requireOwnerSession({ callbackUrl: requestedPath });

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header
        data-print-hide="true"
        className="no-print sticky top-0 z-30 border-b border-rule bg-canvas"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link
              href="/workspace/interview"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-accent uppercase"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Private Workspace</span>
            </Link>
            <WorkspaceNav />
          </div>

          <div className="flex items-center gap-3">
            <span
              className="hidden font-mono text-xs text-muted sm:inline"
              title={owner.user.email}
            >
              {owner.user.email}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}
