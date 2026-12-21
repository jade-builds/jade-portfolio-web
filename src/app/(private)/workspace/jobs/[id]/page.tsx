import { JobDetailEditor } from "@/components/private/JobDetailEditor";
import {
  getJobStatusBadgeClass,
  getJobStatusBucket,
  getSafeExternalJobUrl,
} from "@/components/private/job-status";
import { getDb } from "@/db";
import { jobApplications } from "@/db/schema";
import { renderMarkdown } from "@/lib/markdown";
import { requireOwnerSession } from "@/lib/owner-guard";
import { formatDateIso } from "@/lib/site";
import { eq } from "drizzle-orm";
import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { z } from "zod";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "공고 상세",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const idCheck = z.string().uuid().safeParse(id);
  await requireOwnerSession({
    callbackUrl: idCheck.success ? `/workspace/jobs/${idCheck.data}` : "/workspace/jobs",
  });

  if (!idCheck.success) {
    notFound();
  }

  const [job] = await getDb()
    .select()
    .from(jobApplications)
    .where(eq(jobApplications.id, idCheck.data))
    .limit(1);

  if (!job) {
    notFound();
  }

  const renderedBody = job.bodyMd.trim()
    ? await renderMarkdown(job.bodyMd)
    : null;
  const bucket = getJobStatusBucket(job);
  const badgeClass = getJobStatusBadgeClass(bucket);
  const externalUrl = getSafeExternalJobUrl(job.jobUrl, job.normalizedUrl);

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/workspace/jobs"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>공고 · 지원 CRM 목록으로</span>
        </Link>
      </div>

      {/* Metadata Header */}
      <header className="space-y-4 border-b border-rule pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="border border-rule bg-surface px-2.5 py-0.5 font-mono text-xs text-ink tabular-nums">
            No.{job.jobNumber}
          </span>
          <span
            className={`border px-2.5 py-0.5 font-mono text-xs font-medium ${badgeClass}`}
          >
            {bucket}
          </span>
          {job.fitScore !== null && (
            <span className="border border-rule bg-surface px-2.5 py-0.5 font-mono text-xs text-ink tabular-nums">
              적합도 {job.fitScore}점
            </span>
          )}
          {job.sourceChannel && (
            <span className="border border-rule bg-surface px-2.5 py-0.5 font-mono text-xs text-muted">
              {job.sourceChannel}
            </span>
          )}
          {job.notionPageId && (
            <span className="border border-rule bg-surface px-2.5 py-0.5 font-mono text-xs text-muted">
              Notion: {job.notionPageId}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted uppercase">
              {job.company || "미상"} · {job.position || "포지션 미상"}
              {job.postingNumber ? ` · #${job.postingNumber}` : ""}
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {job.title}
            </h1>
          </div>

          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-accent bg-accent px-4 py-2 font-mono text-xs font-medium text-canvas transition-opacity hover:opacity-90"
            >
              <span>공고 원문 열기</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <dl className="grid grid-cols-2 gap-3 border border-rule bg-surface p-4 text-xs sm:grid-cols-3 lg:grid-cols-6">
          <div>
            <dt className="font-mono text-muted">조사일</dt>
            <dd className="mt-1 font-mono text-ink tabular-nums">
              {job.researchedDate ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-muted">시작일</dt>
            <dd className="mt-1 font-mono text-ink tabular-nums">
              {job.startDate ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-muted">마감일</dt>
            <dd className="mt-1 font-mono text-ink tabular-nums">
              {job.endDate ?? "상시/미정"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-muted">지원일</dt>
            <dd className="mt-1 font-mono text-ink tabular-nums">
              {job.appliedDate ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-muted">최근 상태 변경일</dt>
            <dd className="mt-1 font-mono text-ink tabular-nums">
              {job.statusChangedAt ? formatDateIso(job.statusChangedAt) || "—" : "—"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-muted">최종 수정</dt>
            <dd className="mt-1 font-mono text-ink tabular-nums">
              {job.updatedAt.toISOString().slice(0, 10)}
            </dd>
          </div>
        </dl>

        {job.coreCompetenciesJson.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-xs text-muted">핵심 역량:</span>
            {job.coreCompetenciesJson.map((comp) => (
              <span
                key={comp}
                className="border border-rule bg-surface px-2 py-0.5 font-mono text-xs text-ink"
              >
                {comp}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Markdown Research Body */}
        <section className="space-y-4 lg:col-span-7">
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            공고 분석 · 기업 리서치 본문
          </p>
          {renderedBody ? (
            <div
              className="editorial-prose max-w-none border border-rule bg-canvas p-6"
              dangerouslySetInnerHTML={{ __html: renderedBody.html }}
            />
          ) : (
            <div className="border border-rule bg-surface p-6 text-sm text-muted">
              등록된 리서치 본문(body_md)이 없습니다.
            </div>
          )}
        </section>

        {/* Right: Tracking Editor */}
        <section className="lg:col-span-5">
          <JobDetailEditor
            jobId={job.id}
            initialStatus={job.status}
            initialResearchedDate={job.researchedDate}
            initialAppliedDate={job.appliedDate}
            initialDocVersion={job.docVersion}
            initialNextAction={job.nextAction}
            initialRetrospective={job.retrospective}
          />
        </section>
      </div>
    </div>
  );
}
