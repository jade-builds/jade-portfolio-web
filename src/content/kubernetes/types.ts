export type K8sSectionId =
  | "core-concepts"
  | "configuration"
  | "multi-container-pods"
  | "observability"
  | "pod-design"
  | "services-networking"
  | "state-persistence"
  | "security-rbac"
  | "crd-helm-kustomize"
  | "exam-strategy";

export type K8sTopicStatus = "published" | "planned";

export interface K8sSection {
  id: K8sSectionId;
  order: number;
  title: string;
  subtitle: string;
  ckadWeight: string;
  description: string;
}

export interface K8sTopicCatalogItem {
  slug: string;
  sectionId: K8sSectionId;
  orderInSection: number;
  title: string;
  summary: string;
  status: K8sTopicStatus;
  estimatedMinutes: number;
  keywords: string[];
}

export interface K8sCoreConcept {
  title: string;
  summary: string;
  bullets: string[];
}

export interface K8sSummaryPoint {
  label: string;
  text: string;
}

export interface K8sSnippetHighlight {
  token: string;
  note: string;
}

export interface K8sTriageRow {
  symptom: string;
  stage: string;
  command: string;
  cause: string;
}

export interface K8sCodeSnippet {
  id: string;
  title: string;
  description: string;
  language: "yaml" | "bash";
  code: string;
  highlights?: K8sSnippetHighlight[];
}

export interface K8sExamTrap {
  trap: string;
  reason: string;
  fix: string;
}

export interface K8sOfficialDoc {
  label: string;
  url: string;
}

export interface K8sDeepDiveConcept {
  id: string;
  term: string;
  englishTerm?: string;
  oneLineDef: string;
  whyItExists: string;
  howItWorks: string[];
  keyFieldsOrFlags?: { name: string; role: string; example?: string }[];
  comparison?: {
    title: string;
    headers: [string, string, string];
    rows: [string, string, string][];
  };
  mentalModel: string;
}

export interface K8sTopicDetail {
  slug: string;
  sectionId: K8sSectionId;
  title: string;
  subtitle: string;
  updatedAt: string;
  estimatedMinutes: number;
  preWatchSummary: string;
  summaryPoints?: K8sSummaryPoint[];
  deepDiveConcepts: K8sDeepDiveConcept[];
  architectureMermaid: string;
  diagramCaption: string;
  triageTable?: K8sTriageRow[];
  coreConcepts: K8sCoreConcept[];
  codeSnippets: K8sCodeSnippet[];
  examTraps: K8sExamTrap[];
  watchChecklist: string[];
  officialDocs: K8sOfficialDoc[];
}

export interface K8sSectionProgress {
  published: number;
  total: number;
}

export interface K8sStats {
  publishedCount: number;
  totalCount: number;
  sectionProgress: Record<K8sSectionId, K8sSectionProgress>;
}
