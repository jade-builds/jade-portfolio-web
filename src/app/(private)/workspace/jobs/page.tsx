import {
  JobsClient,
  type JobApplicationView,
} from "@/components/private/JobsClient";
import {
  JOB_STATUS_BUCKETS,
  countJobStatusBuckets,
} from "@/components/private/job-status";
import { getDb } from "@/db";
import { jobApplications } from "@/db/schema";
import { requireOwnerSession } from "@/lib/owner-guard";
import { desc } from "drizzle-orm";
import type { Metadata } from "next";
import { connection } from "next/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "공고 · 지원 CRM",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function JobsWorkspacePage() {
  await connection();
  await requireOwnerSession({ callbackUrl: "/workspace/jobs" });

  let rows: Array<typeof jobApplications.$inferSelect> = [];
  let dbLoadError: string | null = null;

  try {
    rows = await getDb()
      .select()
      .from(jobApplications)
      .orderBy(desc(jobApplications.updatedAt), desc(jobApplications.fitScore));
  } catch {
    dbLoadError =
      "공고 CRM 데이터를 불러오지 못했습니다. Neon Postgres 연결 상태를 확인해 주세요.";
  }

  const jobs: JobApplicationView[] = rows.map((row) => ({
    id: row.id,
    notionPageId: row.notionPageId,
    title: row.title,
    company: row.company,
    position: row.position,
    postingNumber: row.postingNumber,
    jobUrl: row.jobUrl,
    normalizedUrl: row.normalizedUrl,
    status: row.status,
    sourceChannel: row.sourceChannel,
    coreCompetencies: row.coreCompetenciesJson,
    researchedDate: row.researchedDate,
    startDate: row.startDate,
    endDate: row.endDate,
    appliedDate: row.appliedDate,
    fitScore: row.fitScore,
    docVersion: row.docVersion,
    nextAction: row.nextAction,
    retrospective: row.retrospective,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }));

  const statusCounts = countJobStatusBuckets(jobs);

  return (
    <div className="space-y-6">
      <div className="border-b border-rule pb-5">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          Private Career CRM · Notion Migration &amp; Weekly Sync
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          공고 조사 · 지원 CRM
        </h1>
        <p className="mt-2 text-sm text-muted">
          수집된 공고와 지원 이력, 적합도, 다음 액션 및 서류·면접 회고를 한
          곳에서 추적합니다.
        </p>

        {!dbLoadError && (
          <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {JOB_STATUS_BUCKETS.map((bucket) => (
              <div
                key={bucket}
                className="border border-rule bg-surface px-3 py-2"
              >
                <dt className="truncate font-mono text-[11px] text-muted">
                  {bucket}
                </dt>
                <dd className="mt-1 font-mono text-lg font-semibold text-ink tabular-nums">
                  {statusCounts[bucket]}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {dbLoadError ? (
        <div className="border border-warn/40 bg-surface p-6 text-sm text-ink">
          <p className="font-mono text-xs text-warn uppercase">Database Error</p>
          <p className="mt-2">{dbLoadError}</p>
        </div>
      ) : (
        <JobsClient initialJobs={jobs} />
      )}
    </div>
  );
}
