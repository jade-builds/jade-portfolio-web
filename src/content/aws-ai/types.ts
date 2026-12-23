export type AwsAiDomainId =
  | "d1-ai-ml-fundamentals"
  | "d2-generative-ai"
  | "d3-fm-applications"
  | "d4-responsible-ai"
  | "d5-security-governance";

export type AwsAiTopicStatus = "published" | "planned";

export interface AwsAiDomainMeta {
  id: AwsAiDomainId;
  order: number;
  code: string;
  title: string;
  koreanTitle: string;
  weight: string;
  description: string;
}

export interface AwsAiTopicCatalogItem {
  slug: string;
  domainId: AwsAiDomainId;
  orderInDomain: number;
  code: string;
  title: string;
  summary: string;
  status: AwsAiTopicStatus;
  examWeight: string;
  estimatedMinutes: number;
  keywords: string[];
}

export interface AwsAiSummaryPoint {
  label: string;
  text: string;
}

export interface AwsAiKeyField {
  name: string;
  role: string;
  example?: string;
}

export interface AwsAiComparisonTable {
  title: string;
  headers: [string, string, string];
  rows: [string, string, string][];
}

type AwsAiDeepDiveReference =
  | {
      keyFieldsOrFlags: AwsAiKeyField[];
      comparison?: never;
    }
  | {
      keyFieldsOrFlags?: never;
      comparison: AwsAiComparisonTable;
    };

export type AwsAiDeepDiveConcept = {
  id: string;
  term: string;
  englishTerm?: string;
  oneLineDef: string;
  whyItExists: string;
  howItWorks: string[];
  mentalModel: string;
} & AwsAiDeepDiveReference;

export interface AwsAiDecisionRow {
  scenario: string;
  choice: string;
  why: string;
  distractor: string;
}

export interface AwsAiPracticeQuestion {
  id: string;
  type: "single" | "multi";
  prompt: string;
  options: string[];
  answerIndices: number[];
  explanation: string;
}

export interface AwsAiExamTrap {
  trap: string;
  reason: string;
  fix: string;
}

export interface AwsAiOfficialDoc {
  label: string;
  url: string;
}

export interface AwsAiTopicDetail {
  slug: string;
  domainId: AwsAiDomainId;
  title: string;
  subtitle: string;
  updatedAt: string;
  estimatedMinutes: number;
  summaryPoints: AwsAiSummaryPoint[];
  deepDiveConcepts: AwsAiDeepDiveConcept[];
  architectureMermaid: string;
  diagramCaption: string;
  decisionMatrix: AwsAiDecisionRow[];
  practiceQuestions: AwsAiPracticeQuestion[];
  examTraps: AwsAiExamTrap[];
  studyChecklist: string[];
  officialDocs: AwsAiOfficialDoc[];
}

export interface AwsAiDomainProgress {
  published: number;
  total: number;
}

export interface AwsAiStats {
  publishedCount: number;
  totalCount: number;
  domainProgress: Record<AwsAiDomainId, AwsAiDomainProgress>;
}
