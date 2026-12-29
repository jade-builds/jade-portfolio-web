import type { Metadata } from "next";
import { CsStudyArticleClient } from "@/components/public/cs-study/CsStudyArticleClient";
import { redisMasterStudy } from "@/content/redis-study";
import { highlightCodeHtml } from "@/lib/markdown";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Redis · Visual-First 마스터 가이드",
  description:
    "싱글 스레드 I/O 멀티플렉싱과 메모리 인코딩(redisObject·listpack)부터 ZSet SkipList, Streams, RDB/AOF, Sentinel/Cluster, 분산 락까지 시각적 학습 허브.",
};

export default async function RedisStudyPage() {
  const codeEntries: (readonly [string, string])[] = [];
  for (const chapter of redisMasterStudy.chapters) {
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
      article={redisMasterStudy}
      highlightedCodeMap={highlightedCodeMap}
      basePath="/redis"
      hubLabel="Redis"
      detailHrefBase="/redis/slides"
      hideBackToHub={true}
    />
  );
}
