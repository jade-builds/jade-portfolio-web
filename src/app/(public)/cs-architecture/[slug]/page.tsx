import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CsStudyArticleClient } from "@/components/public/cs-study/CsStudyArticleClient";
import {
  CS_STUDY_ARTICLES,
  getAdjacentCsStudyArticles,
  getCsStudyArticleBySlug,
} from "@/content/cs-study";
import { highlightCodeHtml } from "@/lib/markdown";

export const dynamic = "force-static";

interface CsStudyStagePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CS_STUDY_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: CsStudyStagePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getCsStudyArticleBySlug(slug);
  if (!article) {
    return { title: "CS & Architecture Topic Not Found" };
  }
  return {
    title: `${article.title} · CS & Architecture`,
    description: article.subtitle,
  };
}

export default async function CsStudyStagePage({
  params,
}: CsStudyStagePageProps) {
  const { slug } = await params;
  const article = getCsStudyArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const { prev, next } = getAdjacentCsStudyArticles(slug);

  const codeEntries: (readonly [string, string])[] = [];
  for (const chapter of article.chapters) {
    for (let idx = 0; idx < chapter.blocks.length; idx++) {
      const block = chapter.blocks[idx];
      if (block.type === "code") {
        const html = await highlightCodeHtml(block.code, block.language);
        codeEntries.push([`${chapter.id}:${idx}`, html] as const);
      }
    }
  }
  const highlightedCodeMap = Object.fromEntries(codeEntries);

  return (
    <CsStudyArticleClient
      article={article}
      prevArticle={prev}
      nextArticle={next}
      highlightedCodeMap={highlightedCodeMap}
    />
  );
}
