import type { Metadata } from "next";
import { CsStudyArticleClient } from "@/components/public/cs-study/CsStudyArticleClient";
import { kafkaMasterStudy } from "@/content/kafka-study";
import { highlightCodeHtml } from "@/lib/markdown";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Kafka · Visual-First 마스터 가이드",
  description:
    "분산 커밋 로그와 Zero-copy DMA부터 Producer 배칭, ISR · KRaft, Cooperative Sticky 리밸런싱, EOS · DLQ, Transactional Outbox + Debezium CDC까지 시각적 학습 허브.",
};

export default async function KafkaStudyPage() {
  const codeEntries: (readonly [string, string])[] = [];
  for (const chapter of kafkaMasterStudy.chapters) {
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
      article={kafkaMasterStudy}
      highlightedCodeMap={highlightedCodeMap}
      basePath="/kafka"
      hubLabel="Kafka"
      detailHrefBase="/kafka/slides"
      hideBackToHub={true}
    />
  );
}
