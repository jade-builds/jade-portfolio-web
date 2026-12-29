import type { Metadata } from "next";
import { CsStudyArticleClient } from "@/components/public/cs-study/CsStudyArticleClient";
import { k8sMasterStudy } from "@/content/k8s-study";
import { highlightCodeHtml } from "@/lib/markdown";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Kubernetes · Visual-First 마스터 가이드",
  description:
    "Control Plane과 Kubelet 내부 동작부터 Deployment 무중단 배포, Service/Ingress 네트워킹, PV/PVC, RBAC, 리소스 제한, 실전 트러블슈팅까지 시각적 학습 허브.",
};

export default async function KubernetesStudyPage() {
  const codeEntries: (readonly [string, string])[] = [];
  for (const chapter of k8sMasterStudy.chapters) {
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
      article={k8sMasterStudy}
      highlightedCodeMap={highlightedCodeMap}
      basePath="/kubernetes"
      hubLabel="Kubernetes"
      detailHrefBase="/kubernetes/slides"
      hideBackToHub={true}
    />
  );
}
