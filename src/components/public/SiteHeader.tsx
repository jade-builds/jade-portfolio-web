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
  {
    label: "Algorithm",
    href: "/algorithm",
    match: (pathname) => pathname === "/algorithm" || pathname.startsWith("/algorithm/"),
  },
  {
    label: "Kubernetes",
    href: "/kubernetes",
    match: (pathname) => pathname === "/kubernetes" || pathname.startsWith("/kubernetes/"),
  },
  {
    label: "CS & Arch",
    href: "/cs-architecture",
    match: (pathname) =>
      pathname === "/cs-architecture" || pathname.startsWith("/cs-architecture/"),
  },
  {
    label: "Kafka",
    href: "/kafka",
    match: (pathname) => pathname === "/kafka" || pathname.startsWith("/kafka/"),
  },
  {
    label: "Redis",
    href: "/redis",
    match: (pathname) => pathname === "/redis" || pathname.startsWith("/redis/"),
  },
  {
    label: "AWS AI",
    href: "/aws-ai",
    match: (pathname) => pathname === "/aws-ai" || pathname.startsWith("/aws-ai/"),
  },
];

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const workspaceEntryLinks = [
    {
      href: `/sign-in?callbackUrl=${encodeURIComponent(pathname || "/")}`,
      ariaLabel: "Owner Sign In",
      title: "Owner Sign In",
      Icon: Lock,
    },
    {
      href: "/workspace/jobs",
      ariaLabel: "Private Jobs CRM",
      title: "Jobs CRM",
      Icon: Briefcase,
    },
  ] as const;

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-3.5 md:gap-x-6">
        <Link
          href="/"
          aria-label="Jade Home"
          className="group inline-flex shrink-0 items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <BrandLogo />
        </Link>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 md:flex-nowrap md:gap-x-4">
          <nav
            aria-label="Primary navigation"
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 md:flex-nowrap md:gap-x-3.5 lg:gap-x-4"
          >
            {PUBLIC_NAV_ITEMS.map((item) => {
              const isActive = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "inline-flex items-center whitespace-nowrap border-b-2 border-accent pb-1 text-[13px] font-semibold text-ink no-underline transition-colors duration-150 lg:text-[13.5px]"
                      : "inline-flex items-center whitespace-nowrap border-b-2 border-transparent pb-1 text-[13px] font-medium text-muted no-underline transition-colors duration-150 hover:text-accent lg:text-[13.5px]"
                  }
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {workspaceEntryLinks.map(({ href, ariaLabel, title, Icon }) => (
              <Link
                key={href}
                href={href}
                prefetch={false}
                aria-label={ariaLabel}
                title={title}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-rule bg-surface text-muted no-underline transition-colors duration-150 hover:border-rule-strong hover:bg-cover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
