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
    <div className="mt-0">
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
                    ? "cursor-pointer rounded-[2px] border border-rule-strong bg-ink px-3.5 py-1.5 font-mono text-[12px] font-semibold text-canvas transition-colors duration-150"
                    : "cursor-pointer rounded-[2px] border border-rule bg-surface px-3.5 py-1.5 font-mono text-[12px] text-muted transition-colors duration-150 hover:border-rule-strong hover:bg-cover hover:text-ink"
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
              ? "cursor-pointer rounded-[2px] border border-accent bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent"
              : "cursor-pointer rounded-[2px] border border-rule bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted transition-colors duration-150 hover:border-rule-strong hover:text-ink"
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
                  ? "cursor-pointer rounded-[2px] border border-accent bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent"
                  : "cursor-pointer rounded-[2px] border border-rule bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted transition-colors duration-150 hover:border-rule-strong hover:text-ink"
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
            className="mt-3 rounded-[2px] border border-rule-strong bg-canvas px-3.5 py-1.5 font-mono text-[12px] text-ink transition-colors duration-150 hover:bg-cover"
          >
            필터 초기화
          </button>
        </div>
      ) : (
        <ol className="mt-8 divide-y divide-rule border-y border-rule-strong bg-surface">
          {filteredProjects.map((project) => {
            const leadMetric = project.verifiedMetrics[0];
            const relatedCount = postCountByProjectId[project.id] ?? 0;

            return (
              <li key={project.id}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group grid grid-cols-1 gap-2 px-4 py-4 no-underline transition-colors duration-150 hover:bg-cover sm:grid-cols-[82px_210px_1fr_130px] sm:items-start sm:gap-4"
                >
                  <div className="space-y-0.5 font-mono tabular-nums">
                    <span className="block text-[11px] font-semibold tracking-wider text-accent uppercase">
                      {project.code}
                    </span>
                    <span className="block text-[10px] tracking-wider text-muted uppercase">
                      {project.category === "professional" ? "Prod" : "Personal"}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-[14.5px] font-semibold leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-accent">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-[12px] leading-snug text-muted">{project.company}</p>
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <p className="text-[13.5px] leading-snug text-body">
                      {project.oneLineImpact}
                    </p>

                    {leadMetric ? (
                      <p className="font-mono text-[11px] text-muted tabular-nums">
                        {leadMetric.label}:{" "}
                        {leadMetric.before ? (
                          <>
                            <span className="text-muted">{leadMetric.before}</span>
                            <span> → </span>
                          </>
                        ) : null}
                        <span className="font-semibold text-ink">{leadMetric.after}</span>
                        {leadMetric.delta ? ` (${leadMetric.delta})` : ""}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[2px] border border-rule bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-muted"
                        >
                          {formatTagLabel(tag)}
                        </span>
                      ))}
                      {relatedCount > 0 ? (
                        <span className="font-mono text-[10.5px] font-medium text-accent">
                          · CS Notes {relatedCount}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-between gap-1 font-mono text-[11px] text-muted tabular-nums sm:flex-col sm:items-end sm:text-right">
                    <span>{project.period}</span>
                    <span className="text-[10.5px] text-accent opacity-80 transition-opacity duration-150 group-hover:opacity-100">
                      Read →
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
