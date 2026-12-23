import type { Metadata } from "next";
import Link from "next/link";
import {
  BACKGROUND_SUMMARY,
  CAREER_COMPANIES,
  CAREER_PROFILE,
  CORE_SKILL_GROUPS,
  PERSONAL_PROJECTS,
  STRENGTH_MITIGATION_AXES,
  getProjectById,
} from "@/data/career";
import { getPublicContactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "현대오토에버·다우기술·MDS테크 경력, 핵심 기술 스택, 강점과 보완 방식, 사이트 제작 원칙.",
};

export default function AboutPage() {
  const contactEmail = getPublicContactEmail();

  return (
    <div>
      {/* Intro Header */}
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          <header className="max-w-[820px]">
            <span className="cat-badge">
              About · Background &amp; Practice
            </span>
            <h1 className="mt-3 text-[29px] font-bold leading-[1.28] tracking-tight text-ink sm:text-[38px]">
              임재원 (Jaewon Lim)
            </h1>
            <p className="mt-3 font-mono text-[13px] text-muted tabular-nums">
              {CAREER_PROFILE.summaryMeta}
            </p>
            <div className="mt-5 space-y-3 text-[16px] leading-[1.72] text-body">
              {CAREER_PROFILE.bio.detailed.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-14 px-6 py-10 sm:py-14">
        {/* Experience Timeline */}
        <section>
        <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
          Experience Timeline
        </p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          경력 이력
        </h2>

        <ol className="mt-6 divide-y divide-rule border-y border-rule">
          {CAREER_COMPANIES.map((company) => (
            <li key={company.id} className="py-8">
              <article className="grid gap-4 md:grid-cols-[210px_1fr] md:gap-8">
                <div className="space-y-1 font-mono text-[12px] text-muted tabular-nums">
                  <p className="text-[13px] font-medium text-ink">{company.period}</p>
                  <p>{company.employmentType}</p>
                  <p className="font-sans text-[13px] text-muted">{company.team}</p>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[20px] font-semibold text-ink">{company.company}</h3>
                    <span className="font-mono text-[12px] text-muted">{company.client}</span>
                  </div>
                  <p className="mt-1 font-mono text-[12.5px] text-accent">{company.role}</p>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-ink">{company.summary}</p>

                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-muted">
                    {company.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  {company.note ? (
                    <p className="callout-b callout-warn mt-4 px-4 py-2.5 text-[13.5px] text-body">
                      {company.note}
                    </p>
                  ) : null}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {company.projectIds.map((projectId) => {
                      const proj = getProjectById(projectId);
                      if (!proj) return null;
                      return (
                        <Link
                          key={proj.id}
                          href={`/projects/${proj.slug}`}
                          className="rounded-[2px] border border-rule bg-surface px-2.5 py-1 font-mono text-[11.5px] font-medium text-ink no-underline transition-colors duration-150 hover:border-rule-strong hover:bg-cover hover:text-accent"
                        >
                          {proj.code} · {proj.titleShort}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </section>

      {/* Core Capabilities (2-column hairline matrix, no progress bars/ratings) */}
      <section className="border-t border-rule pt-10">
        <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
          Core Capabilities
        </p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          핵심 기술 역량
        </h2>
        <p className="mt-2 text-[14.5px] text-muted">
          주관적 숙련도 점수 대신 실제 운영·검증 사례와 이어진 기술 범주를 모았습니다.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {CORE_SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="b-card flex flex-col justify-between p-5"
            >
              <div>
                <h3 className="font-mono text-[12px] font-semibold tracking-widest text-accent uppercase">
                  {group.category}
                </h3>
                <ul className="mt-3 space-y-1.5 text-[14.5px] leading-relaxed text-body">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2">
                      <span className="font-mono text-muted" aria-hidden="true">–</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-rule pt-3">
                {group.linkedProjectIds.map((projectId) => {
                  const proj = getProjectById(projectId);
                  if (!proj) return null;
                  return (
                    <Link
                      key={proj.id}
                      href={`/projects/${proj.slug}`}
                      className="rounded-[2px] border border-rule bg-cover px-2 py-0.5 font-mono text-[11px] text-muted no-underline transition-colors duration-150 hover:border-rule-strong hover:text-ink"
                    >
                      {proj.code}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Strengths vs Growth Areas & Mitigations (2-column Editorial Layout) */}
      <section className="border-t border-rule pt-10">
        <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
          Self-Calibration
        </p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          강점과 의식적 보완점 · 완화 장치
        </h2>
        <p className="mt-2 max-w-[720px] text-[14.5px] text-muted">
          실무에서 확인된 강점과 함께, 작업 중 반복해서 나타난 편향을 어떤 장치로 줄이는지 나란히 적었습니다.
        </p>

        <div className="mt-6 divide-y divide-rule border-y border-rule">
          {STRENGTH_MITIGATION_AXES.map((item) => (
            <div key={item.axis} className="py-7">
              <p className="font-mono text-[11.5px] tracking-widest text-muted uppercase">
                {item.axis}
              </p>

              <div className="mt-3 grid gap-5 md:grid-cols-2">
                {/* Strengths */}
                <div className="callout-b callout-portfolio p-5">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Strength · 검증된 강점
                  </p>
                  <h3 className="mt-1.5 text-[17px] font-bold text-ink">
                    {item.strengthTitle}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-body">
                    {item.strengthDetail}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.evidenceProjectIds.map((id) => {
                      const proj = getProjectById(id);
                      if (!proj) return null;
                      return (
                        <Link
                          key={proj.id}
                          href={`/projects/${proj.slug}`}
                          className="rounded-[2px] border border-rule bg-cover px-2 py-0.5 font-mono text-[11px] font-medium text-ink no-underline transition-colors duration-150 hover:border-rule-strong hover:bg-accent hover:text-canvas"
                        >
                          {proj.code} · {proj.titleShort}
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Growth Areas & Mitigations */}
                <div className="b-card p-5">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-warn uppercase">
                      Growth Area · 의식적 보완점
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-body">
                      {item.growthArea}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-rule pt-4">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-ink uppercase">
                      Mitigation · 적용 중인 완화 장치
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-body">
                      {item.mitigation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Personal Engineering Work */}
      <section className="border-t border-rule pt-10">
        <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
          Personal Systems
        </p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          개인 엔지니어링 작업
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {PERSONAL_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="b-card b-card-interactive flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-muted tabular-nums">
                  <span className="font-semibold text-accent">{project.code}</span>
                  <span>{project.period}</span>
                </div>
                <h3 className="mt-2 text-[17px] font-bold leading-snug text-ink">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="no-underline transition-colors duration-150 hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-body">
                  {project.oneLineImpact}
                </p>
              </div>
              <div className="mt-4 border-t border-rule pt-3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-mono text-[12px] font-medium text-accent no-underline hover:underline"
                >
                  케이스 스터디 보기 →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education, Certifications, Awards, Military */}
      <section className="border-t border-rule pt-10">
        <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
          Background
        </p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          학력 · 자격 · 기반 이력
        </h2>

        <dl className="mt-6 divide-y divide-rule border-y border-rule text-[14.5px]">
          <div className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-mono text-[12px] text-muted uppercase">Education</dt>
            <dd className="text-ink">
              {BACKGROUND_SUMMARY.education.school} {BACKGROUND_SUMMARY.education.college}{" "}
              {BACKGROUND_SUMMARY.education.major} {BACKGROUND_SUMMARY.education.degree} (
              <span className="font-mono tabular-nums">{BACKGROUND_SUMMARY.education.period}</span> ·{" "}
              {BACKGROUND_SUMMARY.education.note})
            </dd>
          </div>

          <div className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-mono text-[12px] text-muted uppercase">Certification</dt>
            <dd className="text-ink">
              {BACKGROUND_SUMMARY.certifications
                .map((cert) => `${cert.name} (${cert.issuer}, ${cert.acquiredDate})`)
                .join(" · ")}
            </dd>
          </div>

          <div className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-mono text-[12px] text-muted uppercase">Internship</dt>
            <dd className="text-ink">
              {BACKGROUND_SUMMARY.internship.company} ({BACKGROUND_SUMMARY.internship.period} ·{" "}
              {BACKGROUND_SUMMARY.internship.duration}) — {BACKGROUND_SUMMARY.internship.summary}
            </dd>
          </div>

          <div className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-mono text-[12px] text-muted uppercase">Awards</dt>
            <dd className="space-y-1 text-ink">
              {BACKGROUND_SUMMARY.awards.map((award) => (
                <div key={`${award.title}-${award.date}`}>
                  {award.title} — <span className="text-muted">{award.organizer}</span> (
                  <span className="font-mono text-[12.5px] tabular-nums">{award.date}</span> ·{" "}
                  {award.project})
                </div>
              ))}
            </dd>
          </div>

          <div className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-mono text-[12px] text-muted uppercase">Military Service</dt>
            <dd className="text-ink">
              {BACKGROUND_SUMMARY.militaryService.branch} (
              <span className="font-mono tabular-nums">
                {BACKGROUND_SUMMARY.militaryService.period}
              </span>
              )
            </dd>
          </div>
        </dl>
      </section>

      {/* Colophon */}
      <section id="colophon" className="scroll-mt-24 border-t border-rule pt-10">
        <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
          Colophon
        </p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
          사이트 설계 및 출처 원칙
        </h2>
        <div className="mt-4 max-w-[720px] space-y-3 text-[15px] leading-relaxed text-muted">
          <p>
            이 사이트는 <strong className="font-medium text-ink">Next.js 16</strong>과{" "}
            <strong className="font-medium text-ink">Neon Postgres</strong>,{" "}
            <strong className="font-medium text-ink">Drizzle ORM</strong>,{" "}
            <strong className="font-medium text-ink">Shiki</strong>로 만들었습니다. 글꼴은{" "}
            <strong className="font-medium text-ink">Newsreader</strong>,{" "}
            <strong className="font-medium text-ink">Pretendard</strong>,{" "}
            <strong className="font-medium text-ink">JetBrains Mono</strong>를 사용합니다.
          </p>
          <p>
            공개 페이지의 프로젝트 수치와 한계 사항은 Career-OS 원장에서 확인된 사실만 적습니다. 정적 아카이브인{" "}
            <a
              href={CAREER_PROFILE.publicLinks.engineeringNotebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4"
            >
              Engineering Notebook
            </a>
            과 나란히 Daily CS 글을 쌓아 갑니다.
          </p>
          <p className="font-mono text-[13px]">
            GitHub:{" "}
            <a
              href={CAREER_PROFILE.publicLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4"
            >
              {CAREER_PROFILE.publicLinks.github}
            </a>
            {contactEmail ? (
              <>
                {" · "}Email:{" "}
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-accent underline underline-offset-4"
                >
                  {contactEmail}
                </a>
              </>
            ) : null}
          </p>
        </div>
      </section>
      </div>
    </div>
  );
}
