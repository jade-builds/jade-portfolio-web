import type { Metadata } from "next";
import { BlogFilterClient } from "@/components/public/BlogFilterClient";
import { ALL_PROJECTS } from "@/data/career";
import { getPublicPosts, serializePostSummary } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "실무 10개 프로젝트에서 도출한 Daily CS 딥다이브 아티클과 백엔드·플랫폼 아키텍처 에세이.",
};

export default async function BlogIndexPage() {
  const posts = await getPublicPosts();
  const serializedPosts = posts.map(serializePostSummary);

  const projectTitles: Record<string, string> = {};
  for (const project of ALL_PROJECTS) {
    projectTitles[project.id] = `${project.code} · ${project.titleShort}`;
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <header className="max-w-[760px]">
        <span className="cat-badge cat-badge-cs">
          <span className="cat-badge-dot" aria-hidden="true" />
          CS · Essays &amp; Daily Deep-Dive
        </span>
        <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
          Technical Writing
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-body">
          아키텍처 의사결정 회고(Essays)와 매일 09:00 KST 실무 프로젝트 기반 5주제 통합 CS 딥다이브(Daily CS) 아티클을 기록합니다.
        </p>
      </header>

      <BlogFilterClient posts={serializedPosts} projectTitles={projectTitles} />
    </div>
  );
}
