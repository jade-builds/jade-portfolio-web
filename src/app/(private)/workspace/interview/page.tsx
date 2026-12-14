import {
  InterviewClient,
  type InterviewProjectOption,
  type InterviewQuestionView,
  type InterviewSetView,
} from "@/components/private/InterviewClient";
import { PROFESSIONAL_PROJECTS } from "@/data/career";
import { getDb } from "@/db";
import { interviewQuestions, interviewSets } from "@/db/schema";
import { renderMarkdown } from "@/lib/markdown";
import { requireOwnerSession } from "@/lib/owner-guard";
import { asc, desc } from "drizzle-orm";
import type { Metadata } from "next";
import { connection } from "next/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "면접 · CS 준비",
  robots: {
    index: false,
    follow: false,
  },
};

function readParam(raw?: string | string[]): string {
  const val = Array.isArray(raw) ? raw[0] : raw;
  return val?.trim() ?? "";
}

export default async function InterviewWorkspacePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  await requireOwnerSession({ callbackUrl: "/workspace/interview" });

  const params = await searchParams;
  const initialDate = readParam(params.date);
  const initialProject = readParam(params.project);

  let setsRows: Array<typeof interviewSets.$inferSelect> = [];
  let questionsRows: Array<typeof interviewQuestions.$inferSelect> = [];
  let dbLoadError: string | null = null;

  try {
    const db = getDb();
    [setsRows, questionsRows] = await Promise.all([
      db
        .select()
        .from(interviewSets)
        .orderBy(desc(interviewSets.dateKst), desc(interviewSets.createdAt)),
      db
        .select()
        .from(interviewQuestions)
        .orderBy(asc(interviewQuestions.orderIndex), asc(interviewQuestions.createdAt)),
    ]);
  } catch {
    dbLoadError =
      "데이터베이스에서 면접 세트를 불러오지 못했습니다. Neon Postgres 연결 상태를 확인해 주세요.";
  }

  const setById = new Map(setsRows.map((s) => [s.id, s]));

  const renderedQuestions: InterviewQuestionView[] = await Promise.all(
    questionsRows.map(async (q) => {
      const parentSet = setById.get(q.setId);
      const rendered = await renderMarkdown(q.deepDiveMd || "");
      return {
        id: q.id,
        setId: q.setId,
        dateKst: parentSet?.dateKst ?? "",
        projectTitle: parentSet?.projectTitle ?? q.projectId,
        orderIndex: q.orderIndex,
        projectId: q.projectId,
        question: q.question,
        spokenSummary: q.spokenSummary,
        deepDiveMd: q.deepDiveMd,
        deepDiveHtml: rendered.html,
        followUps: q.followUpsJson,
        tags: q.tagsJson,
        isReviewed: q.isReviewed,
        isBookmarked: q.isBookmarked,
        reviewedAt: q.reviewedAt ? q.reviewedAt.toISOString() : null,
      };
    }),
  );

  // Sort by dateKst desc, then orderIndex asc
  renderedQuestions.sort((a, b) => {
    if (a.dateKst !== b.dateKst) {
      return a.dateKst < b.dateKst ? 1 : -1;
    }
    return a.orderIndex - b.orderIndex;
  });

  const sets: InterviewSetView[] = setsRows.map((s) => ({
    id: s.id,
    dateKst: s.dateKst,
    projectId: s.projectId,
    projectTitle: s.projectTitle,
    summary: s.summary,
  }));

  const projectMap = new Map<string, InterviewProjectOption>();
  for (const proj of PROFESSIONAL_PROJECTS) {
    projectMap.set(proj.id, {
      id: proj.id,
      label: `${proj.code} · ${proj.titleShort}`,
    });
  }
  for (const s of setsRows) {
    if (!projectMap.has(s.projectId)) {
      projectMap.set(s.projectId, {
        id: s.projectId,
        label: s.projectTitle || s.projectId,
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-rule pb-5">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          Private Study Hub · Daily 09:00 KST Round-Robin
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          면접 · CS 딥다이브 학습 허브
        </h1>
        <p className="mt-2 text-sm text-muted">
          실무 10대 프로젝트를 순환하며 적재된 예상 면접 문항과 3단 답변(1분 구술 ·
          원리/비교표/경험 · 꼬리질문)을 복습하고 인쇄할 수 있습니다.
        </p>
      </div>

      {dbLoadError ? (
        <div className="border border-warn/40 bg-surface p-6 text-sm text-ink">
          <p className="font-mono text-xs text-warn uppercase">Database Error</p>
          <p className="mt-2">{dbLoadError}</p>
        </div>
      ) : (
        <InterviewClient
          sets={sets}
          initialQuestions={renderedQuestions}
          projectOptions={Array.from(projectMap.values())}
          initialDate={initialDate}
          initialProject={initialProject}
        />
      )}
    </div>
  );
}
