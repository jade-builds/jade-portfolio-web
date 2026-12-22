"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ProjectCase } from "@/data/career";
import { formatTagLabel } from "@/lib/site";

interface ProjectFilterClientProps {
  projects: readonly ProjectCase[];
  postCountByProjectId?: Readonly<Record<string, number>>;
}

type CategoryFilter = "all" | "professional" | "personal";

const CURATED_DOMAIN_TAGS = [
  "backend",
  "database",
  "fintech",
  "kubernetes",
  "mlops",
  "ai_native",
  "testing",
  "leadership",
  "performance",
] as const;

export function ProjectFilterClient({
  projects,
  postCountByProjectId = {},
}: ProjectFilterClientProps) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const counts = useMemo(() => {
    let professional = 0;
    let personal = 0;
    for (const project of projects) {
      if (project.category === "professional") professional += 1;
      else personal += 1;
    }
    return {
      all: projects.length,
      professional,
      personal,
    };
  }, [projects]);

  const domainTags = useMemo(() => {
    const present = new Set<string>();
    for (const project of projects) {
      if (category !== "all" && project.category !== category) continue;
      for (const tag of project.tags) {
        present.add(tag);
      }
    }
    return CURATED_DOMAIN_TAGS.filter((tag) => present.has(tag));
  }, [projects, category]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (category !== "all" && project.category !== category) {
        return false;
      }
      if (selectedTag !== "all" && !project.tags.includes(selectedTag)) {
        return false;
      }
      return true;
    });
  }, [projects, category, selectedTag]);

  const handleCategoryChange = (nextCategory: CategoryFilter) => {
    setCategory(nextCategory);
    setSelectedTag("all");
  };

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-4 border-b border-rule pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="프로젝트 분류 필터" className="flex flex-wrap gap-2">
          {(
            [
              { key: "all", label: `All (${counts.all})` },
              { key: "professional", label: `실무 프로젝트 (${counts.professional})` },
              { key: "personal", label: `개인 작업 (${counts.personal})` },
            ] as const
          ).map((tab) => {
            const isActive = category === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(tab.key)}
                className={
                  isActive
                    ? "cursor-pointer rounded-lg border-[1.5px] border-cat-portfolio-border bg-cat-portfolio-bg px-3.5 py-1.5 font-mono text-[12px] font-semibold text-cat-portfolio transition-all duration-150"
                    : "cursor-pointer rounded-lg border border-rule bg-surface px-3.5 py-1.5 font-mono text-[12px] text-muted transition-colors duration-150 hover:border-rule-strong hover:text-ink"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[12px] text-muted tabular-nums">
          Showing {filteredProjects.length} / {projects.length} cases
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 font-mono text-[11px] tracking-wider text-muted uppercase">
          Domain:
        </span>
        <button
          type="button"
          onClick={() => setSelectedTag("all")}
          className={
            selectedTag === "all"
              ? "cursor-pointer rounded-md border border-cat-portfolio-border bg-cat-portfolio-bg px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cat-portfolio"
              : "cursor-pointer rounded-md border border-rule bg-cover px-2.5 py-0.5 font-mono text-[11px] text-muted transition-colors duration-150 hover:text-ink"
          }
        >
          All Domains
        </button>
        {domainTags.map((tag) => {
          const isSelected = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(isSelected ? "all" : tag)}
              className={
                isSelected
                  ? "cursor-pointer rounded-md border border-cat-portfolio-border bg-cat-portfolio-bg px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cat-portfolio"
                  : "cursor-pointer rounded-md border border-rule bg-cover px-2.5 py-0.5 font-mono text-[11px] text-muted transition-colors duration-150 hover:text-ink"
              }
            >
              {formatTagLabel(tag)}
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="mt-8 border-y border-rule bg-surface px-6 py-8 text-center">
          <p className="text-[15px] text-muted">선택한 도메인 조건과 일치하는 프로젝트가 없습니다.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setSelectedTag("all");
            }}
            className="mt-3 rounded-sm border border-rule bg-canvas px-3.5 py-1.5 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
          >
            필터 초기화
          </button>
        </div>
      ) : (
        <ol className="mt-8 grid gap-4">
          {filteredProjects.map((project) => {
            const leadMetric = project.verifiedMetrics[0];
            const relatedCount = postCountByProjectId[project.id] ?? 0;

            return (
              <li key={project.id}>
                <article className="b-card b-card-interactive border-t-2 border-t-cat-portfolio-dot/70 p-5 sm:p-6">
                  <div className="grid gap-4 md:grid-cols-[210px_1fr] md:gap-8">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase">
                        <span className="font-semibold text-cat-portfolio">{project.code}</span>
                        <span className="text-muted">·</span>
                        <span className="text-muted">
                          {project.category === "professional" ? "Production" : "Personal"}
                        </span>
                      </div>
                      <p className="font-mono text-[12px] text-muted tabular-nums">
                        {project.period}
                      </p>
                      <p className="text-[13px] leading-snug text-muted">{project.company}</p>
                      {relatedCount > 0 ? (
                        <p className="pt-1 font-mono text-[11px] font-medium text-cat-cs">
                          Linked CS Notes: {relatedCount}
                        </p>
                      ) : null}
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-[20px] font-bold leading-snug tracking-tight text-ink">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="no-underline transition-colors duration-150 hover:text-accent"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="mt-2 text-[15.5px] leading-relaxed text-body">
                        {project.oneLineImpact}
                      </p>

                      <p className="mt-1.5 text-[13.5px] text-muted">{project.roleSummary}</p>

                      {leadMetric ? (
                        <div className="mt-3.5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-lg border border-rule bg-cover px-3 py-1.5 font-mono text-[12px] tabular-nums">
                          <span className="text-muted">{leadMetric.label}:</span>
                          {leadMetric.before ? (
                            <>
                              <span className="text-cat-cs">{leadMetric.before}</span>
                              <span className="text-muted">→</span>
                            </>
                          ) : null}
                          <span className="font-semibold text-cat-portfolio">{leadMetric.after}</span>
                          {leadMetric.delta ? (
                            <span className="text-muted">({leadMetric.delta})</span>
                          ) : null}
                        </div>
                      ) : null}

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 5).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-rule bg-cover px-2 py-0.5 font-mono text-[11px] text-muted"
                            >
                              {formatTagLabel(tag)}
                            </span>
                          ))}
                        </div>

                        <Link
                          href={`/projects/${project.slug}`}
                          className="font-mono text-[12px] font-semibold text-cat-portfolio no-underline hover:underline"
                        >
                          Read Case Study →
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
