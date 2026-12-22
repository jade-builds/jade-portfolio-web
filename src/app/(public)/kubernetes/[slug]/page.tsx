import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KubernetesDetailClient } from "@/components/public/KubernetesDetailClient";
import {
  getAdjacentPublishedK8sTopics,
  getK8sSectionById,
  getK8sTopicDetailBySlug,
  getPublishedK8sTopics,
} from "@/content/kubernetes";
import { highlightCodeHtml } from "@/lib/markdown";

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

  return {
    title: `${topic.title} · Kubernetes`,
    description: topic.subtitle,
    openGraph: {
      title: `${topic.title} — CKAD 예습 노트`,
      description: topic.subtitle,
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

  const snippetEntries = await Promise.all(
    topic.codeSnippets.map(async (snippet) => [
      snippet.id,
      await highlightCodeHtml(snippet.code, snippet.language),
    ] as const),
  );

  const snippetHtmlById = Object.fromEntries(snippetEntries);

  return (
    <article className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="font-mono text-[12px] text-muted">
        <Link href="/kubernetes" className="no-underline hover:text-cat-k8s">
          Kubernetes
        </Link>
        <span className="mx-2 text-rule-strong">/</span>
        <span>
          {section
            ? `${String(section.order).padStart(2, "0")} · ${section.title}`
            : topic.sectionId}
        </span>
        <span className="mx-2 text-rule-strong">/</span>
        <span className="font-semibold text-cat-k8s">{topic.title}</span>
      </nav>

      {/* Topic Header */}
      <header className="mt-5 max-w-[820px]">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="cat-badge cat-badge-k8s">
            <span className="cat-badge-dot" aria-hidden="true" />
            발행 완료 (예습 노트)
          </span>
          {section ? (
            <span className="rounded-md border border-rule bg-cover px-2 py-0.5 font-medium text-ink tabular-nums">
              Section {String(section.order).padStart(2, "0")} · {section.title}
            </span>
          ) : null}
          {section ? (
            <span className="rounded-md border border-cat-cs-border bg-cat-cs-bg px-2 py-0.5 font-semibold text-cat-cs">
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
          {topic.title}
        </h1>

        <p className="mt-3 text-[15.5px] leading-relaxed text-body">
          {topic.subtitle}
        </p>
      </header>

      <KubernetesDetailClient
        topic={topic}
        snippetHtmlById={snippetHtmlById}
        prevTopic={prev}
        nextTopic={next}
      />
    </article>
  );
}
