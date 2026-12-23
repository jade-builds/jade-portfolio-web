export type AlgorithmCategoryId =
  | "hash"
  | "stack-queue"
  | "heap"
  | "sort"
  | "exhaustive-search"
  | "greedy"
  | "dp"
  | "dfs-bfs"
  | "binary-search"
  | "graph";

export type AlgorithmLevel = 1 | 2 | 3 | 4 | 5;

export type AlgorithmStatus = "published" | "planned";

export interface AlgorithmCategory {
  id: AlgorithmCategoryId;
  name: string;
  englishName: string;
  order: number;
  description: string;
  liveCodingFocus: string;
}

export interface AlgorithmCatalogItem {
  slug: string;
  categoryId: AlgorithmCategoryId;
  orderInCategory: number;
  title: string;
  level: AlgorithmLevel;
  programmersId: string;
  programmersUrl: string;
  status: AlgorithmStatus;
  badgeLabel?: string;
  summary: string;
  complexityEvolution?: string;
  keyPattern?: string;
  tags: readonly string[];
}

export interface AlgorithmSpecConstraint {
  label: string;
  value: string;
  implication: string;
}

export interface AlgorithmExampleIO {
  label: string;
  input: string;
  output: string;
  note: string;
}

export interface AlgorithmSampleCase {
  input: string;
  output: string;
  explanation: string;
}

export interface AlgorithmSpecSummary {
  goal: string;
  input: string;
  output: string;
  keyConstraints: string[];
}

export interface AlgorithmDeductionFormula {
  constraint: string;
  budget: string;
  targetComplexity: string;
}

export interface AlgorithmEdgeCaseRow {
  caseName: string;
  sampleInput: string;
  handling: string;
}

export interface AlgorithmVisualTraceItem {
  value: string;
  state: "idle" | "active" | "done" | "missing";
}

export interface AlgorithmVisualTraceMapEntry {
  key: string;
  count: number;
  delta?: "inc" | "dec" | "zero" | "remain";
}

export interface AlgorithmVisualTraceStep {
  step: number;
  label: string;
  arrayTitle: string;
  items: AlgorithmVisualTraceItem[];
  mapState: AlgorithmVisualTraceMapEntry[];
  note: string;
}

export interface AlgorithmSpokenCue {
  cue: string;
  text: string;
}

export interface AlgorithmSpec {
  problemStatement: string[];
  sampleCases: AlgorithmSampleCase[];
  summary: string;
  specSummary?: AlgorithmSpecSummary;
  deductionFormula?: AlgorithmDeductionFormula;
  edgeCaseMatrix?: AlgorithmEdgeCaseRow[];
  visualTrace?: AlgorithmVisualTraceStep[];
  signature: {
    java: string;
    python: string;
  };
  inputOutput: {
    input: readonly string[];
    output: string;
  };
  constraints: readonly AlgorithmSpecConstraint[];
  complexityDeduction: {
    headline: string;
    rationale: readonly string[];
  };
  edgeCases: readonly string[];
  examples: readonly AlgorithmExampleIO[];
}

export interface AlgorithmApproach {
  id: string;
  stepLabel: string;
  title: string;
  verdict: "baseline" | "improved" | "optimal";
  timeComplexity: string;
  spaceComplexity: string;
  summary: string;
  interviewScript: string;
  spokenCues?: AlgorithmSpokenCue[];
  pros: readonly string[];
  cons: readonly string[];
  snippetLang: "java" | "python";
  snippetCode: string;
}

export interface AlgorithmImplementation {
  id: string;
  language: "java" | "python";
  approachId: string;
  label: string;
  complexity: string;
  notes: string;
  code: string;
}

export interface AlgorithmDryRunStep {
  step: number;
  phase: string;
  action: string;
  state: string;
  note: string;
}

export interface AlgorithmDryRun {
  title: string;
  inputDescription: string;
  expectedOutput: string;
  steps: readonly AlgorithmDryRunStep[];
  resultSummary: string;
}

export interface AlgorithmTestCaseResult {
  caseName: string;
  n: number;
  expected: string;
  status: "PASS" | "FAIL";
  note: string;
}

export interface AlgorithmBenchmarkRow {
  approachKey: string;
  label: string;
  complexity: string;
  runs: number;
  meanMs: number;
  medianMs: number;
  minMs: number;
  p95Ms: number;
  maxMs: number;
  ratioVsBest: string;
}

export interface AlgorithmRuntimeVerification {
  language: "java" | "python";
  runtime: string;
  warmupRuns: number;
  measuredRuns: number;
  testCases: readonly AlgorithmTestCaseResult[];
  benchmarks: readonly AlgorithmBenchmarkRow[];
  takeaway: string;
}

export interface AlgorithmExecutionVerification {
  datasetSummary: {
    nParticipant: number;
    nCompletion: number;
    nameLength: number;
    uniqueNames: number;
    duplicateEntries: number;
    missingName: string;
    description: string;
  };
  runtimes: readonly AlgorithmRuntimeVerification[];
  interpretationNotes: readonly string[];
}

export interface AlgorithmFollowUp {
  id: string;
  title: string;
  interviewerQuestion: string;
  intent: string;
  keyPoints: readonly string[];
  answerScript: string;
  tradeoffNote: string;
}

export interface AlgorithmProblemDetail {
  slug: string;
  categoryId: AlgorithmCategoryId;
  title: string;
  level: AlgorithmLevel;
  programmersId: string;
  programmersUrl: string;
  updatedAt: string;
  estimatedMinutes: number;
  liveCodingContext: {
    targetStyle: string;
    sessionGoal: string;
    timeAllocation: readonly { phase: string; minutes: string }[];
    complexityEvolution: string;
    keyPattern: string;
  };
  spec: AlgorithmSpec;
  approaches: readonly AlgorithmApproach[];
  implementations: readonly AlgorithmImplementation[];
  dryRun: AlgorithmDryRun;
  executionVerification: AlgorithmExecutionVerification;
  followUps: readonly AlgorithmFollowUp[];
}

export interface AlgorithmCategoryProgress {
  categoryId: AlgorithmCategoryId;
  published: number;
  total: number;
}

export interface AlgorithmStats {
  publishedCount: number;
  totalCount: number;
  categoryProgress: Record<AlgorithmCategoryId, AlgorithmCategoryProgress>;
}
