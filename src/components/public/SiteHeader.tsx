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
  activeClass: string;
  dotClass?: string;
}

const PUBLIC_NAV_ITEMS: readonly NavItem[] = [
  {
    label: "Home",
    href: "/",
    match: (pathname) => pathname === "/",
    activeClass: "border-accent text-accent",
  },
  {
    label: "About",
    href: "/about",
    match: (pathname) => pathname === "/about",
    activeClass: "border-accent text-accent",
  },
  {
    label: "Projects",
    href: "/projects",
    match: (pathname) => pathname === "/projects" || pathname.startsWith("/projects/"),
    activeClass: "border-cat-portfolio-dot text-cat-portfolio",
    dotClass: "bg-cat-portfolio-dot",
  },
  {
    label: "Writing",
    href: "/blog",
    match: (pathname) => pathname === "/blog" || pathname.startsWith("/blog/"),
    activeClass: "border-cat-cs-dot text-cat-cs",
    dotClass: "bg-cat-cs-dot",
  },
  {
    label: "Algorithm",
    href: "/algorithm",
    match: (pathname) => pathname === "/algorithm" || pathname.startsWith("/algorithm/"),
    activeClass: "border-cat-algo-dot text-cat-algo",
    dotClass: "bg-cat-algo-dot",
  },
  {
    label: "Kubernetes",
    href: "/kubernetes",
    match: (pathname) => pathname === "/kubernetes" || pathname.startsWith("/kubernetes/"),
    activeClass: "border-cat-k8s-dot text-cat-k8s",
    dotClass: "bg-cat-k8s-dot",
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
    <header className="sticky top-0 z-30 border-b border-rule bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-3.5 md:gap-x-6">
        <Link
          href="/"
          aria-label="Jade Home"
          className="group inline-flex shrink-0 items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <BrandLogo />
        </Link>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:flex-nowrap md:gap-x-5">
          <nav
            aria-label="Primary navigation"
            className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 md:flex-nowrap md:gap-x-5"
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
                      ? `inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 pb-1 text-[13.5px] font-semibold no-underline transition-colors duration-150 sm:text-[14px] ${item.activeClass}`
                      : "inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 border-transparent pb-1 text-[13.5px] font-medium text-muted no-underline transition-colors duration-150 hover:text-ink sm:text-[14px]"
                  }
                >
                  {item.dotClass ? (
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-opacity duration-150 ${item.dotClass} ${isActive ? "opacity-100" : "opacity-45"}`}
                    />
                  ) : null}
                  <span>{item.label}</span>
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rule bg-surface text-muted no-underline shadow-xs transition-all duration-150 hover:border-accent hover:bg-accent-soft hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
