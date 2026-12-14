"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/workspace/interview", label: "면접 · CS 준비" },
  { href: "/workspace/jobs", label: "공고 · 지원 CRM" },
  { href: "/", label: "공개 사이트" },
] as const;

export function WorkspaceNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="비공개 워크스페이스 탐색" className="flex flex-wrap items-center gap-1.5 sm:gap-3">
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.href !== "/" &&
          (pathname === item.href || pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`px-2.5 py-1.5 text-sm transition-colors ${
              isActive
                ? "border-b-2 border-accent font-semibold text-accent"
                : "text-muted hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
