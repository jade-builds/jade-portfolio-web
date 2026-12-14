"use client";

import { authClient } from "@/lib/auth-client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignOutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  async function handleSignOut() {
    setIsPending(true);
    try {
      await authClient.signOut();
    } finally {
      router.push("/sign-in");
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={isPending}
      className="inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-surface px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-ink/40 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <LogOut className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
      <span>{isPending ? "로그아웃 중..." : "로그아웃"}</span>
    </button>
  );
}
