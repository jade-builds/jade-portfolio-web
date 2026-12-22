"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "jade-theme";

function readSystemTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function readStoredTheme(): ThemeMode | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyThemeAttribute(theme: ThemeMode | null): void {
  const root = document.documentElement;
  if (theme) {
    root.setAttribute("data-theme", theme);
  } else {
    root.removeAttribute("data-theme");
  }
}

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const stored = readStoredTheme();
    if (stored) {
      applyThemeAttribute(stored);
      setTheme(stored);
    } else {
      setTheme(readSystemTheme());
    }
    setMounted(true);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      if (!readStoredTheme()) {
        setTheme(media.matches ? "dark" : "light");
      }
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const handleToggle = () => {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyThemeAttribute(nextTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={mounted ? (theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환") : "테마 전환"}
      title={mounted ? (theme === "dark" ? "Light mode" : "Dark mode") : "Toggle theme"}
      className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-rule bg-surface px-2.5 font-mono text-[11px] font-medium tracking-wider text-muted uppercase shadow-xs transition-all duration-150 hover:border-accent hover:bg-accent-soft hover:text-ink"
    >
      {mounted ? (
        theme === "dark" ? (
          <>
            <Sun className="h-3.5 w-3.5 text-cat-algo-dot" strokeWidth={2} aria-hidden="true" />
            <span className="hidden sm:inline">Light</span>
          </>
        ) : (
          <>
            <Moon className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden="true" />
            <span className="hidden sm:inline">Dark</span>
          </>
        )
      ) : (
        <span className="inline-block h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
