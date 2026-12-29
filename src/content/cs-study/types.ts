export type CsStudyLabKind =
  | "architecture-scale"
  | "cache-latency"
  | "concurrency-deadlock"
  | "io-model"
  | "db-internals"
  | "resilience-circuit"
  | "system-design-tradeoff"
  | "k8s-pod-troubleshoot"
  | "redis-internals";

export interface SlideBlock {
  type: "slide";
  slideNumber: number;
  imagePath: string;
  title: string;
  caption: string;
  keyInsight: string;
  detailSlug?: string;
}

export interface ProseBlock {
  type: "prose";
  paragraphs: readonly string[];
}

export interface CalloutBlock {
  type: "callout";
  variant: "friction" | "insight" | "backend-tip";
  title: string;
  body: string;
}

export interface CodeBlock {
  type: "code";
  title: string;
  language: string;
  code: string;
  explanation?: string;
}

export interface TableBlock {
  type: "table";
  title?: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}

export interface LabBlock {
  type: "lab";
  kind: CsStudyLabKind;
}

export type CsStudyBlock =
  | SlideBlock
  | ProseBlock
  | CalloutBlock
  | CodeBlock
  | TableBlock
  | LabBlock;

export interface ThinkFirstPrompt {
  question: string;
  hint?: string;
  answer: string;
  backendTakeaway: string;
}

export interface CsStudyChapter {
  id: string;
  number: string;
  title: string;
  lead: string;
  blocks: readonly CsStudyBlock[];
  thinkFirst: ThinkFirstPrompt;
}

export interface CsStudySelfAuditItem {
  id: string;
  prompt: string;
  checkHint: string;
}

export interface CsStudyArticle {
  slug: string;
  episodeNumber: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  readingMinutes: number;
  hook: string;
  learningGoals: readonly string[];
  heroSlide: {
    imagePath: string;
    alt: string;
    caption: string;
  };
  chapters: readonly CsStudyChapter[];
  selfAudit: readonly CsStudySelfAuditItem[];
}

export interface CsSlideConceptCard {
  label: string;
  title: string;
  sharedOrIsolated: "공유 (Shared)" | "격리 (Isolated)" | "커널 메타데이터";
  summary: string;
  backendImpact: string;
}

export interface CsSlideDeepDive {
  slug: string;
  stageSlug: string;
  stageTitle: string;
  slideNumber: number;
  imagePath: string;
  title: string;
  subtitle: string;
  readingMinutes: number;
  coreQuestion: string;
  conceptCards: readonly CsSlideConceptCard[];
  comparisonTable: {
    title: string;
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
  kernelDeepDive: {
    title: string;
    lead: string;
    points: readonly {
      title: string;
      detail: string;
    }[];
  };
  interactiveLabKind?: "process-vs-thread";
  codeExample: {
    title: string;
    language: string;
    code: string;
    explanation: string;
  };
  realWorldSystems: {
    title: string;
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
  deepRecalls: readonly ThinkFirstPrompt[];
  backToChapterId: string;
}
