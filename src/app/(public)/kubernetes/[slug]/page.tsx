import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import {
  KubernetesDetailClient,
  type K8sDiagramMeta,
} from "@/components/public/KubernetesDetailClient";
import {
  getAdjacentPublishedK8sTopics,
  getK8sSectionById,
  getK8sTopicDetailBySlug,
  getPublishedK8sTopics,
} from "@/content/kubernetes";
import diagramManifest from "@/content/kubernetes/diagram-manifest.json";
import { highlightCodeHtml } from "@/lib/markdown";

const DIAGRAM_MANIFEST = diagramManifest as Record<string, K8sDiagramMeta>;

function stripInlineMarkdown(text: string): string {
  return text.replace(/`([^`\n]+)`/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1");
}

function renderInlineCode(text: string, keyPrefix = "c"): ReactNode {
  const parts = text.split(/(`[^`\n]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={`${keyPrefix}-${index}`}
          className="rounded-[2px] border border-rule bg-cover/75 px-1 py-0.5 font-mono text-[0.86em] text-ink"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={`${keyPrefix}-${index}`}>{part}</Fragment>;
  });
}

function renderRichInline(text: string): ReactNode {
  const nodes: ReactNode[] = [];
  const pattern = /(`[^`\n]+`|\*\*(?:(?!\*\*).)+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={`t-${key++}`}>{text.slice(lastIndex, match.index)}</Fragment>,
      );
    }

    const token = match[0];
    if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={`c-${key++}`}
          className="rounded-[2px] border border-rule bg-cover/75 px-1 py-0.5 font-mono text-[0.86em] text-ink"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={`b-${key++}`} className="font-semibold text-ink">
          {renderInlineCode(token.slice(2, -2), `bi-${key}`)}
        </strong>,
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(<Fragment key={`t-${key++}`}>{text.slice(lastIndex)}</Fragment>);
  }

  return nodes;
}

export const dynamic = "force-static";

interface KubernetesDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedK8sTopics().map((topic) => ({
    slug: topic.slug,
  }));
}

export async function generateMetadata({
  params,
}: KubernetesDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getK8sTopicDetailBySlug(slug);

  if (!topic) {
    return {
      title: "Kubernetes Topic Not Found",
    };
  }

  const plainDescription = stripInlineMarkdown(topic.subtitle);

  return {
    title: `${stripInlineMarkdown(topic.title)} · Kubernetes`,
    description: plainDescription,
    openGraph: {
      title: `${stripInlineMarkdown(topic.title)} — CKAD 예습 노트`,
      description: plainDescription,
      type: "article",
    },
  };
}

export default async function KubernetesDetailPage({
  params,
}: KubernetesDetailPageProps) {
  const { slug } = await params;
  const topic = getK8sTopicDetailBySlug(slug);

  if (!topic) {
    notFound();
  }

  const section = getK8sSectionById(topic.sectionId);
  const { prev, next } = getAdjacentPublishedK8sTopics(topic.slug);
  const diagramMeta = DIAGRAM_MANIFEST[topic.slug] ?? null;

  const snippetEntries = await Promise.all(
    topic.codeSnippets.map(async (snippet) => [
      snippet.id,
      await highlightCodeHtml(snippet.code, snippet.language),
    ] as const),
  );

  const snippetHtmlById = Object.fromEntries(snippetEntries);

  return (
    <article>
      <section className="theme-hero-backdrop">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="font-mono text-[12px] text-muted">
            <Link href="/kubernetes" className="no-underline hover:text-accent">
              Kubernetes
            </Link>
            <span className="mx-2 text-rule-strong">/</span>
            <span>
              {section
                ? `${String(section.order).padStart(2, "0")} · ${section.title}`
                : topic.sectionId}
            </span>
            <span className="mx-2 text-rule-strong">/</span>
            <span className="font-semibold text-accent">{topic.title}</span>
          </nav>

          {/* Topic Header */}
          <header className="mt-5 max-w-[820px]">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="cat-badge">
                발행 완료 (예습 노트)
              </span>
              {section ? (
                <span className="rounded-[2px] border border-rule bg-cover px-2 py-0.5 font-medium text-ink tabular-nums">
                  Section {String(section.order).padStart(2, "0")} · {section.title}
                </span>
              ) : null}
              {section ? (
                <span className="rounded-[2px] border border-rule bg-surface px-2 py-0.5 font-medium text-muted">
                  {section.ckadWeight}
                </span>
              ) : null}
              <span className="text-muted tabular-nums">
                권장 {topic.estimatedMinutes}분
              </span>
              <span className="text-rule-strong">·</span>
              <span className="text-muted tabular-nums">
                Updated {topic.updatedAt}
              </span>
            </div>

            <h1 className="mt-3 text-[30px] font-bold leading-[1.24] tracking-tight text-ink sm:text-[40px]">
              {renderRichInline(topic.title)}
            </h1>

            <p className="mt-3 text-[15.5px] leading-relaxed text-body">
              {renderRichInline(topic.subtitle)}
            </p>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
        <KubernetesDetailClient
          topic={topic}
          diagramMeta={diagramMeta}
          snippetHtmlById={snippetHtmlById}
          prevTopic={prev}
          nextTopic={next}
        />
      </div>
    </article>
  );
}
