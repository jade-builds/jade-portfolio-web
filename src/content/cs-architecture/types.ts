export type CsTopicStatus = "published" | "planned";
export type CsInterviewLevel = "Core" | "Senior" | "Staff";

export interface CsStageMeta {
  id: string;
  order: number;
  code: string;
  actLabel: string;
  title: string;
  koreanTitle: string;
  corePrinciple: string;
  description: string;
}

export interface CsTopicCatalogItem {
  slug: string;
  stageId: string;
  orderInStage: number;
  code: string;
  title: string;
  summary: string;
  status: CsTopicStatus;
  interviewLevel: CsInterviewLevel;
  estimatedMinutes: number;
  keywords: string[];
  flowHook: string;
}

export interface CsKeyTerm {
  term: string;
  shortDef: string;
}

export interface CsStoryBridge {
  fromPrev: string;
  toNext: string;
}

export interface CsContrastBox {
  problemTitle: string;
  problemDetail: string;
  solutionTitle: string;
  solutionDetail: string;
}

export interface CsComparisonTable {
  title: string;
  headers: [string, string, string];
  rows: [string, string, string][];
}

export interface CsNarrativeSection {
  id: string;
  title: string;
  takeaway: string;
  steps: string[];
  contrast?: CsContrastBox;
  comparison?: CsComparisonTable;
  realWorldBridge: string;
}

export interface CsDecisionRow {
  scenario: string;
  choice: string;
  why: string;
  pitfall: string;
}

export interface CsInterviewQA {
  id: string;
  question: string;
  intent: string;
  modelAnswer: string;
  followUp: string;
}

export interface CsExamTrap {
  trap: string;
  reason: string;
  fix: string;
}

export interface CsOfficialDoc {
  label: string;
  url: string;
}

export interface CsTopicDetail {
  slug: string;
  stageId: string;
  code: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  estimatedMinutes: number;
  keyTerms: CsKeyTerm[];
  storyBridge: CsStoryBridge;
  coreAxiom: string;
  metaphor: string;
  sections: CsNarrativeSection[];
  architectureMermaid: string;
  diagramCaption: string;
  decisionMatrix: CsDecisionRow[];
  interviewQAs: CsInterviewQA[];
  examTraps: CsExamTrap[];
  officialDocs: CsOfficialDoc[];
}

export interface CsStageProgress {
  published: number;
  total: number;
}

export interface CsTrackStats {
  publishedCount: number;
  totalCount: number;
  stageProgress: Record<string, CsStageProgress>;
}
