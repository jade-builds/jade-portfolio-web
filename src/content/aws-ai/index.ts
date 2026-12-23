import { AWS_AI_DOMAINS, AWS_AI_TOPIC_CATALOG } from "./catalog";
import { D1_AI_ML_DL_TERMINOLOGY } from "./topics/d1-ai-ml-dl-terminology";
import { topic as d1MlUsecasesAndAwsAiServices } from "./topics/d1-ml-usecases-and-aws-ai-services";
import { topic as d1MlLifecycleAndMetrics } from "./topics/d1-ml-lifecycle-and-metrics";
import { topic as d2GenaiTokensEmbeddingsTransformers } from "./topics/d2-genai-tokens-embeddings-transformers";
import { topic as d2GenaiCapabilitiesLimitationsRoi } from "./topics/d2-genai-capabilities-limitations-roi";
import { topic as d2AwsGenaiStackBedrockSagemakerQ } from "./topics/d2-aws-genai-stack-bedrock-sagemaker-q";
import { topic as d2AiInfraTrainiumInferentiaVectorDb } from "./topics/d2-ai-infra-trainium-inferentia-vector-db";
import { topic as d3FmSelectionInferenceAndThroughput } from "./topics/d3-fm-selection-inference-and-throughput";
import { D3_RAG_KNOWLEDGE_BASES_AND_VECTORS } from "./topics/d3-rag-knowledge-bases-and-vectors";
import { topic as d3PromptEngineeringAndInjection } from "./topics/d3-prompt-engineering-and-injection";
import { topic as d3FmCustomizationVsRagFinetuning } from "./topics/d3-fm-customization-vs-rag-finetuning";
import { topic as d3AgenticAiAndFmEvaluation } from "./topics/d3-agentic-ai-and-fm-evaluation";
import { topic as d4ResponsibleAiPrinciplesAndRisks } from "./topics/d4-responsible-ai-principles-and-risks";
import { topic as d4BedrockGuardrailsAndA2i } from "./topics/d4-bedrock-guardrails-and-a2i";
import { topic as d4ExplainabilityClarifyAndModelCards } from "./topics/d4-explainability-clarify-and-model-cards";
import { topic as d5AiSecurityIamKmsPrivatelinkMacie } from "./topics/d5-ai-security-iam-kms-privatelink-macie";
import { topic as d5GovernanceComplianceAndScoping } from "./topics/d5-governance-compliance-and-scoping";
import { topic as d5AifC01ExamStrategyAndServiceMap } from "./topics/d5-aif-c01-exam-strategy-and-service-map";
import type {
  AwsAiDomainId,
  AwsAiDomainMeta,
  AwsAiDomainProgress,
  AwsAiStats,
  AwsAiTopicCatalogItem,
  AwsAiTopicDetail,
} from "./types";

export type {
  AwsAiComparisonTable,
  AwsAiDecisionRow,
  AwsAiDeepDiveConcept,
  AwsAiDomainId,
  AwsAiDomainMeta,
  AwsAiDomainProgress,
  AwsAiExamTrap,
  AwsAiKeyField,
  AwsAiOfficialDoc,
  AwsAiPracticeQuestion,
  AwsAiStats,
  AwsAiSummaryPoint,
  AwsAiTopicCatalogItem,
  AwsAiTopicDetail,
  AwsAiTopicStatus,
} from "./types";

const TOPIC_DETAILS: readonly AwsAiTopicDetail[] = [
  D1_AI_ML_DL_TERMINOLOGY,
  d1MlUsecasesAndAwsAiServices,
  d1MlLifecycleAndMetrics,
  d2GenaiTokensEmbeddingsTransformers,
  d2GenaiCapabilitiesLimitationsRoi,
  d2AwsGenaiStackBedrockSagemakerQ,
  d2AiInfraTrainiumInferentiaVectorDb,
  d3FmSelectionInferenceAndThroughput,
  D3_RAG_KNOWLEDGE_BASES_AND_VECTORS,
  d3PromptEngineeringAndInjection,
  d3FmCustomizationVsRagFinetuning,
  d3AgenticAiAndFmEvaluation,
  d4ResponsibleAiPrinciplesAndRisks,
  d4BedrockGuardrailsAndA2i,
  d4ExplainabilityClarifyAndModelCards,
  d5AiSecurityIamKmsPrivatelinkMacie,
  d5GovernanceComplianceAndScoping,
  d5AifC01ExamStrategyAndServiceMap,
];

const TOPIC_DETAIL_MAP = new Map<string, AwsAiTopicDetail>(
  TOPIC_DETAILS.map((detail) => [detail.slug, detail]),
);

const DOMAIN_ORDER_MAP = new Map<AwsAiDomainId, number>(
  AWS_AI_DOMAINS.map((domain) => [domain.id, domain.order]),
);

function sortCatalogItems(
  a: AwsAiTopicCatalogItem,
  b: AwsAiTopicCatalogItem,
): number {
  const orderA = DOMAIN_ORDER_MAP.get(a.domainId) ?? Number.MAX_SAFE_INTEGER;
  const orderB = DOMAIN_ORDER_MAP.get(b.domainId) ?? Number.MAX_SAFE_INTEGER;
  if (orderA !== orderB) return orderA - orderB;
  return a.orderInDomain - b.orderInDomain;
}

const ORDERED_PUBLISHED_CATALOG: readonly AwsAiTopicCatalogItem[] = [
  ...AWS_AI_TOPIC_CATALOG,
]
  .filter((item) => item.status === "published" && TOPIC_DETAIL_MAP.has(item.slug))
  .sort(sortCatalogItems);

export function getAwsAiDomains(): readonly AwsAiDomainMeta[] {
  return AWS_AI_DOMAINS;
}

export function getAwsAiDomainById(
  id: AwsAiDomainId,
): AwsAiDomainMeta | undefined {
  return AWS_AI_DOMAINS.find((domain) => domain.id === id);
}

export function getAwsAiCatalog(): readonly AwsAiTopicCatalogItem[] {
  return AWS_AI_TOPIC_CATALOG;
}

export function getAwsAiTopicsByDomain(
  domainId: AwsAiDomainId,
): AwsAiTopicCatalogItem[] {
  return AWS_AI_TOPIC_CATALOG.filter((item) => item.domainId === domainId).sort(
    (a, b) => a.orderInDomain - b.orderInDomain,
  );
}

export function getPublishedAwsAiTopics(): AwsAiTopicDetail[] {
  const ordered: AwsAiTopicDetail[] = [];
  for (const item of ORDERED_PUBLISHED_CATALOG) {
    const detail = TOPIC_DETAIL_MAP.get(item.slug);
    if (detail) {
      ordered.push(detail);
    }
  }
  return ordered;
}

export function getAwsAiTopicDetailBySlug(
  slug: string,
): AwsAiTopicDetail | undefined {
  return TOPIC_DETAIL_MAP.get(slug);
}

export function getAdjacentPublishedAwsAiTopics(slug: string): {
  prev: AwsAiTopicCatalogItem | null;
  next: AwsAiTopicCatalogItem | null;
} {
  const index = ORDERED_PUBLISHED_CATALOG.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? ORDERED_PUBLISHED_CATALOG[index - 1] : null,
    next:
      index < ORDERED_PUBLISHED_CATALOG.length - 1
        ? ORDERED_PUBLISHED_CATALOG[index + 1]
        : null,
  };
}

export function getAwsAiStats(): AwsAiStats {
  const domainProgress = AWS_AI_DOMAINS.reduce(
    (acc, domain) => {
      acc[domain.id] = { published: 0, total: 0 };
      return acc;
    },
    {} as Record<AwsAiDomainId, AwsAiDomainProgress>,
  );

  let publishedCount = 0;

  for (const item of AWS_AI_TOPIC_CATALOG) {
    domainProgress[item.domainId].total += 1;
    if (item.status === "published" && TOPIC_DETAIL_MAP.has(item.slug)) {
      domainProgress[item.domainId].published += 1;
      publishedCount += 1;
    }
  }

  return {
    publishedCount,
    totalCount: AWS_AI_TOPIC_CATALOG.length,
    domainProgress,
  };
}
