import Link from "next/link";
import { CAREER_PROFILE } from "@/data/career";
import { getPublicContactEmail } from "@/lib/site";

export function SiteFooter() {
  const contactEmail = getPublicContactEmail();

  return (
    <footer className="border-t border-rule bg-canvas">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-relaxed text-muted">
          © 2026 {CAREER_PROFILE.name} · Next.js 16, Neon Postgres, Shiki 기반 에디토리얼 포트폴리오 &amp; 기술 노트.
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] text-muted">
          <a
            href={CAREER_PROFILE.publicLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          {contactEmail ? (
            <a
              href={`mailto:${contactEmail}`}
              className="transition-colors hover:text-accent"
            >
              Email
            </a>
          ) : (
            <a
              href={CAREER_PROFILE.publicLinks.engineeringNotebook}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              Notebook
            </a>
          )}
          <Link
            href="/about#colophon"
            className="transition-colors hover:text-accent"
          >
            Colophon
          </Link>
          <a
            href="/feed.xml"
            className="transition-colors hover:text-accent"
          >
            RSS
          </a>
          <Link
            href="/workspace/interview"
            prefetch={false}
            className="transition-colors hover:text-accent"
          >
            Interview
          </Link>
          <Link
            href="/workspace/jobs"
            prefetch={false}
            className="transition-colors hover:text-accent"
          >
            Jobs
          </Link>
        </div>
      </div>
    </footer>
  );
}
