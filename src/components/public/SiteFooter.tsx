import Link from "next/link";
import { CAREER_PROFILE } from "@/data/career";
import { getPublicContactEmail } from "@/lib/site";

export function SiteFooter() {
  const contactEmail = getPublicContactEmail();

  return (
    <footer className="border-t border-rule bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-relaxed text-muted">
          © 2026 {CAREER_PROFILE.name} · Next.js 16, Neon Postgres, Shiki 기반 포트폴리오 &amp; 기술 노트.
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] text-muted">
          <a
            href={CAREER_PROFILE.publicLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-accent"
          >
            GitHub
          </a>
          {contactEmail ? (
            <a
              href={`mailto:${contactEmail}`}
              className="transition-colors duration-150 hover:text-accent"
            >
              Email
            </a>
          ) : (
            <a
              href={CAREER_PROFILE.publicLinks.engineeringNotebook}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-accent"
            >
              Notebook
            </a>
          )}
          <Link
            href="/projects"
            className="transition-colors duration-150 hover:text-accent"
          >
            Projects
          </Link>
          <Link
            href="/blog"
            className="transition-colors duration-150 hover:text-accent"
          >
            Writing
          </Link>
          <Link
            href="/algorithm"
            className="transition-colors duration-150 hover:text-accent"
          >
            Algorithm
          </Link>
          <Link
            href="/kubernetes"
            className="transition-colors duration-150 hover:text-accent"
          >
            Kubernetes
          </Link>
          <Link
            href="/cs-architecture"
            className="transition-colors duration-150 hover:text-accent"
          >
            CS &amp; Arch
          </Link>
          <Link
            href="/kafka"
            className="transition-colors duration-150 hover:text-accent"
          >
            Kafka
          </Link>
          <Link
            href="/redis"
            className="transition-colors duration-150 hover:text-accent"
          >
            Redis
          </Link>
          <Link
            href="/aws-ai"
            className="transition-colors duration-150 hover:text-accent"
          >
            AWS AI
          </Link>
          <Link
            href="/about#colophon"
            className="transition-colors duration-150 hover:text-accent"
          >
            Colophon
          </Link>
          <a
            href="/feed.xml"
            className="transition-colors duration-150 hover:text-accent"
          >
            RSS
          </a>
          <Link
            href="/workspace/interview"
            prefetch={false}
            className="transition-colors duration-150 hover:text-accent"
          >
            Interview
          </Link>
          <Link
            href="/workspace/jobs"
            prefetch={false}
            className="transition-colors duration-150 hover:text-accent"
          >
            Jobs
          </Link>
        </div>
      </div>
    </footer>
  );
}
