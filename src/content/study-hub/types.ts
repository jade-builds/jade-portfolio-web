export type StudyHubTrackId = "cs-architecture" | "kafka" | "redis";

export type StudyTopicStatus = "published" | "planned";

export type StudyInterviewLevel = "Core" | "Senior" | "Staff";

export interface StudyStageMeta {
  id: string;
  order: number;
  code: string;
  title: string;
  koreanTitle: string;
  focus: string;
  description: string;
}

export interface StudyTopicCatalogItem {
  slug: string;
  stageId: string;
  orderInStage: number;
  code: string;
  title: string;
  summary: string;
  status: StudyTopicStatus;
  interviewLevel: StudyInterviewLevel;
  estimatedMinutes: number;
  keywords: string[];
}

export interface StudySummaryPoint {
  label: string;
  text: string;
}

export interface StudyKeyField {
  name: string;
  role: string;
  example?: string;
}

export interface StudyComparisonTable {
  title: string;
  headers: [string, string, string];
  rows: [string, string, string][];
}

export interface StudyDeepDiveConcept {
  id: string;
  term: string;
  englishTerm?: string;
  oneLineDef: string;
  whyItExists: string;
  howItWorks: string[];
  keyFieldsOrFlags?: StudyKeyField[];
  comparison?: StudyComparisonTable;
  mentalModel: string;
}

export interface StudyArchitectureStep {
  step: string;
  title: string;
  detail: string;
  tag?: string;
}

export interface StudyDecisionRow {
  scenario: string;
  choice: string;
  why: string;
  pitfall: string;
}

export interface StudyInterviewQA {
  id: string;
  question: string;
  intent: string;
  modelAnswer: string;
  followUp: string;
}

export interface StudyExamTrap {
  trap: string;
  reason: string;
  fix: string;
}

export interface StudyOfficialDoc {
  label: string;
  url: string;
}

export interface StudyTopicDetail {
  slug: string;
  stageId: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  estimatedMinutes: number;
  summaryPoints: StudySummaryPoint[];
  deepDiveConcepts: StudyDeepDiveConcept[];
  architectureSteps: StudyArchitectureStep[];
  architectureMermaid: string;
  diagramCaption: string;
  decisionMatrix: StudyDecisionRow[];
  interviewQAs: StudyInterviewQA[];
  examTraps: StudyExamTrap[];
  studyChecklist: string[];
  officialDocs: StudyOfficialDoc[];
}

export interface StudyStageProgress {
  published: number;
  total: number;
}

export interface StudyTrackStats {
  publishedCount: number;
  totalCount: number;
  stageProgress: Record<string, StudyStageProgress>;
}
