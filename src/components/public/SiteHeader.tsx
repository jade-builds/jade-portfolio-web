"use client";

import { Briefcase, Lock } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

interface NavItem {
  label: string;
  href: string;
  match: (pathname: string) => boolean;
}

const PUBLIC_NAV_ITEMS: readonly NavItem[] = [
  {
    label: "Home",
    href: "/",
    match: (pathname) => pathname === "/",
  },
  {
    label: "About",
    href: "/about",
    match: (pathname) => pathname === "/about",
  },
  {
    label: "Projects",
    href: "/projects",
    match: (pathname) => pathname === "/projects" || pathname.startsWith("/projects/"),
  },
  {
    label: "Writing",
    href: "/blog",
    match: (pathname) => pathname === "/blog" || pathname.startsWith("/blog/"),
  },
];

const WORKSPACE_ENTRY_LINKS = [
  {
    href: "/workspace/interview",
    ariaLabel: "Private Interview Workspace",
    title: "Interview Workspace",
    Icon: Lock,
  },
  {
    href: "/workspace/jobs",
    ariaLabel: "Private Jobs CRM",
    title: "Jobs CRM",
    Icon: Briefcase,
  },
] as const;

export function SiteHeader() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-canvas/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-4">
        <Link
          href="/"
          aria-label="Jade Home"
          className="group inline-flex items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <BrandLogo />
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <nav aria-label="Primary navigation" className="flex items-center gap-4 sm:gap-6">
            {PUBLIC_NAV_ITEMS.map((item) => {
              const isActive = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "border-b-2 border-accent pb-0.5 text-[14px] font-medium text-accent no-underline"
                      : "border-b-2 border-transparent pb-0.5 text-[14px] text-muted no-underline transition-colors hover:text-ink"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {WORKSPACE_ENTRY_LINKS.map(({ href, ariaLabel, title, Icon }) => (
              <Link
                key={href}
                href={href}
                prefetch={false}
                aria-label={ariaLabel}
                title={title}
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-rule bg-canvas text-muted no-underline transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
