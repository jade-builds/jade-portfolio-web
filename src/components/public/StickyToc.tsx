"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/markdown";

interface StickyTocProps {
  items: readonly TocItem[];
  variant?: "responsive" | "desktop" | "mobile";
}

export function StickyToc({ items, variant = "responsive" }: StickyTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (headings.length === 0) {
      return;
    }

    setActiveId(headings[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-84px 0px -68% 0px",
        threshold: [0, 1],
      },
    );

    for (const heading of headings) {
      observer.observe(heading);
    }

    const handleScrollBoundary = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 64 && headings.length > 0) {
        setActiveId(headings[headings.length - 1].id);
      }
    };

    window.addEventListener("scroll", handleScrollBoundary, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBoundary);
    };
  }, [items]);

  if (items.length === 0) {
    return null;
  }

  const showMobile = variant === "responsive" || variant === "mobile";
  const showDesktop = variant === "responsive" || variant === "desktop";

  return (
    <>
      {showMobile ? (
        <details className="mb-8 rounded-sm border border-rule bg-surface px-4 py-3 xl:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-[12px] tracking-wider text-ink uppercase">
            <span>On This Page ({items.length})</span>
            <ChevronDown className="h-4 w-4 text-muted" aria-hidden="true" />
          </summary>
          <nav aria-label="Article table of contents" className="mt-3 border-t border-rule pt-3">
            <ul className="space-y-2 text-[14px]">
              {items.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      className={
                        isActive
                          ? "block font-medium text-accent no-underline"
                          : "block text-muted no-underline hover:text-ink"
                      }
                    >
                      {item.text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </details>
      ) : null}

      {showDesktop ? (
        <aside className="hidden w-[220px] shrink-0 xl:block">
          <nav
            aria-label="Sticky table of contents"
            className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2"
          >
            <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
              On This Page
            </p>
            <ul className="mt-3 border-l border-rule">
              {items.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      className={[
                        "block py-1.5 text-[13px] leading-snug no-underline transition-colors",
                        item.level === 3 ? "pl-5" : "pl-3",
                        isActive
                          ? "-ml-[1px] border-l-2 border-accent font-medium text-accent"
                          : "text-muted hover:text-ink",
                      ].join(" ")}
                    >
                      {item.text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>
      ) : null}
    </>
  );
}
