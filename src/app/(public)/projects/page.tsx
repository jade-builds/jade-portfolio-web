import type { Metadata } from "next";
import { ProjectFilterClient } from "@/components/public/ProjectFilterClient";
import { ALL_PROJECTS } from "@/data/career";
import { getPublicPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "금융·MLOps·스마트팩토리·차량 HMI 실무 사례 10건과 Career-OS·정적 생성기 개인 작업 2건의 문제 해결 기록.",
};

export default async function ProjectsPage() {
  const posts = await getPublicPosts();
  const postCountByProjectId: Record<string, number> = {};

  for (const post of posts) {
    if (post.projectId) {
      postCountByProjectId[post.projectId] =
        (postCountByProjectId[post.projectId] ?? 0) + 1;
    }
  }

  return (
    <div>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <header className="max-w-[760px]">
            <span className="cat-badge">
              Portfolio · 12 Engineering Cases
            </span>
            <h1 className="mt-3 text-[30px] font-bold leading-[1.26] tracking-tight text-ink sm:text-[38px]">
              Projects &amp; Systems
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-body">
              실무 사례 10건과 개인 엔지니어링 작업 2건을 모았습니다. 각 사례마다 문제 배경, 설계 선택과 트레이드오프, 실측 지표, 검증 한계를 나눠 적었습니다.
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
        <ProjectFilterClient
          projects={ALL_PROJECTS}
          postCountByProjectId={postCountByProjectId}
        />
      </div>
    </div>
  );
}
