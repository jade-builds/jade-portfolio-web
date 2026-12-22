"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { PostKind } from "@/db/schema";
import type { PublicPostSummary } from "@/lib/posts";
import { formatDateDot, formatTagLabel } from "@/lib/site";

interface BlogFilterClientProps {
  posts: readonly PublicPostSummary[];
  projectTitles: Readonly<Record<string, string>>;
}

type KindFilter = "all" | PostKind;

export function BlogFilterClient({ posts, projectTitles }: BlogFilterClientProps) {
  const [kind, setKind] = useState<KindFilter>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  // Read optional URL filters on client mount so the page route stays statically cacheable.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramKind = params.get("kind");
    const paramTag = params.get("tag");
    const paramQuery = params.get("q");

    if (paramKind === "daily_cs" || paramKind === "essay") {
      setKind(paramKind);
    }
    if (paramTag) {
      setSelectedTag(paramTag);
    }
    if (paramQuery) {
      setQuery(paramQuery);
    }
  }, []);

  const syncUrlParams = (nextKind: KindFilter, nextTag: string, nextQuery: string) => {
    const params = new URLSearchParams();
    if (nextKind !== "all") params.set("kind", nextKind);
    if (nextTag !== "all") params.set("tag", nextTag);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  };

  const counts = useMemo(() => {
    let dailyCs = 0;
    let essays = 0;
    for (const post of posts) {
      if (post.kind === "daily_cs") dailyCs += 1;
      else essays += 1;
    }
    return {
      all: posts.length,
      daily_cs: dailyCs,
      essay: essays,
    };
  }, [posts]);

  const availableTags = useMemo(() => {
    const freq = new Map<string, number>();
    for (const post of posts) {
      if (kind !== "all" && post.kind !== kind) continue;
      for (const rawTag of post.tags) {
        const tag = rawTag.trim();
        if (!tag) continue;
        freq.set(tag, (freq.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, count]) => ({ tag, count }));
  }, [posts, kind]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return posts.filter((post) => {
      if (kind !== "all" && post.kind !== kind) {
        return false;
      }
      if (selectedTag !== "all" && !post.tags.includes(selectedTag)) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }

      const projectName = post.projectId ? (projectTitles[post.projectId] ?? "") : "";
      const haystack = [
        post.title,
        post.summary,
        ...post.tldr,
        ...post.tags,
        ...post.topicsJson.map((topic) => `${topic.title} ${topic.domain} ${topic.summary}`),
        projectName,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [posts, kind, selectedTag, query, projectTitles]);

  const handleKindChange = (nextKind: KindFilter) => {
    setKind(nextKind);
    setSelectedTag("all");
    syncUrlParams(nextKind, "all", query);
  };

  const handleTagToggle = (tag: string) => {
    const nextTag = selectedTag === tag ? "all" : tag;
    setSelectedTag(nextTag);
    syncUrlParams(kind, nextTag, query);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    syncUrlParams(kind, selectedTag, value);
  };

  const handleReset = () => {
    setKind("all");
    setSelectedTag("all");
    setQuery("");
    syncUrlParams("all", "all", "");
  };

  if (posts.length === 0) {
    return (
      <section className="callout-b callout-cs mt-10 px-6 py-10">
        <p className="font-mono text-xs font-semibold tracking-widest text-cat-cs uppercase">
          Automated Publishing Pipeline Ready
        </p>
        <h2 className="mt-2 text-lg font-bold text-ink">
          아직 발행된 아티클이 없습니다.
        </h2>
        <p className="mt-2 max-w-[650px] text-[15px] leading-relaxed text-body">
          매일 09:00 KST 파이프라인이 실무 10개 프로젝트를 순환하며 중복 없는 5주제 통합 Daily CS 딥다이브 아티클을 자동 발행합니다. 그동안{" "}
          <Link href="/projects" className="font-medium text-cat-portfolio underline underline-offset-4">
            12개 엔지니어링 케이스 스터디
          </Link>
          와{" "}
          <a
            href="https://jade-builds.github.io/blogs/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-cat-cs underline underline-offset-4"
          >
            Engineering Notebook 아카이브
          </a>
          를 먼저 확인하실 수 있습니다.
        </p>
      </section>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-4 border-b border-rule pb-6 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="글 구분 필터"
          className="inline-flex flex-wrap items-center gap-2"
        >
          {(
            [
              { key: "all", label: `All (${counts.all})` },
              { key: "daily_cs", label: `Daily CS (${counts.daily_cs})` },
              { key: "essay", label: `Essays (${counts.essay})` },
            ] as const
          ).map((tab) => {
            const isActive = kind === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleKindChange(tab.key)}
                className={
                  isActive
                    ? "cursor-pointer rounded-lg border-[1.5px] border-cat-cs-border bg-cat-cs-bg px-3.5 py-1.5 font-mono text-[12px] font-semibold text-cat-cs transition-all duration-150"
                    : "cursor-pointer rounded-lg border border-rule bg-surface px-3.5 py-1.5 font-mono text-[12px] text-muted transition-colors duration-150 hover:border-rule-strong hover:text-ink"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="제목, TL;DR, 태그 검색..."
            aria-label="글 검색"
            className="h-9 w-full rounded-lg border border-rule bg-surface pr-8 pl-9 text-[14px] text-ink placeholder:text-muted/75 shadow-xs focus:border-cat-cs-dot focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              aria-label="검색어 지우기"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {availableTags.length > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] tracking-wider text-muted uppercase">
            Tags:
          </span>
          <button
            type="button"
            onClick={() => handleTagToggle("all")}
            className={
              selectedTag === "all"
                ? "cursor-pointer rounded-md border border-cat-cs-border bg-cat-cs-bg px-2 py-0.5 font-mono text-[11px] font-semibold text-cat-cs"
                : "cursor-pointer rounded-md border border-rule bg-cover px-2 py-0.5 font-mono text-[11px] text-muted hover:text-ink"
            }
          >
            All
          </button>
          {availableTags.map(({ tag, count }) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagToggle(tag)}
                className={
                  isSelected
                    ? "cursor-pointer rounded-md border border-cat-cs-border bg-cat-cs-bg px-2 py-0.5 font-mono text-[11px] font-semibold text-cat-cs"
                    : "cursor-pointer rounded-md border border-rule bg-cover px-2 py-0.5 font-mono text-[11px] text-muted hover:text-ink"
                }
              >
                #{formatTagLabel(tag)} ({count})
              </button>
            );
          })}
        </div>
      ) : null}

      {filteredPosts.length === 0 ? (
        <div className="mt-8 border-y border-rule bg-surface px-5 py-8 text-center">
          <p className="text-[15px] text-muted">선택한 조건과 일치하는 글이 없습니다.</p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-3 rounded-sm border border-rule bg-canvas px-3.5 py-1.5 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
          >
            필터 초기화
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4">
          {filteredPosts.map((post) => {
            const leadText = post.summary || post.tldr[0] || "";
            const projectLabel = post.projectId ? projectTitles[post.projectId] : undefined;
            const isDailyCs = post.kind === "daily_cs";

            return (
              <li key={post.id}>
                <article className="b-card b-card-interactive group p-5">
                  <div className="flex flex-col gap-2.5 sm:grid sm:grid-cols-[160px_1fr_auto] sm:items-baseline sm:gap-6">
                    <div className="flex items-center gap-2.5 font-mono text-[12px] text-muted tabular-nums sm:flex-col sm:items-start sm:gap-1.5">
                      <time dateTime={post.publishedAt}>{formatDateDot(post.publishedAt)}</time>
                      <span
                        className={
                          isDailyCs
                            ? "cat-badge cat-badge-cs"
                            : "cat-badge cat-badge-portfolio"
                        }
                      >
                        <span className="cat-badge-dot" aria-hidden="true" />
                        {isDailyCs ? "Daily CS" : "Essay"}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-[18px] font-bold leading-snug tracking-tight text-ink">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="no-underline transition-colors duration-150 group-hover:text-cat-cs"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      {leadText ? (
                        <p className="mt-1.5 line-clamp-2 text-[14.5px] leading-relaxed text-body">
                          {leadText}
                        </p>
                      ) : null}

                      {(projectLabel || post.tags.length > 0) ? (
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-muted">
                          {projectLabel ? (
                            <span className="font-medium text-cat-portfolio">Project: {projectLabel}</span>
                          ) : null}
                          {post.tags.slice(0, 4).map((tag) => (
                            <span key={tag}>#{formatTagLabel(tag)}</span>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div className="font-mono text-[12px] text-muted tabular-nums sm:text-right">
                      {post.readingMinutes} min read
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
