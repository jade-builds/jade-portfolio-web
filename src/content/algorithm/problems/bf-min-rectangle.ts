import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bf-min-rectangle",
  categoryId: "exhaustive-search",
  title: "최소직사각형",
  level: 1,
  programmersId: "86491",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/86491",
  updatedAt: "2026-12-22",
  estimatedMinutes: 15,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (정규화 불변식 도출 → 공간·시간 최적화 → 엣지 검증)",
    sessionGoal:
      "각 명함을 90도 회전할 수 있다는 조건에서 2^N 조합 탐색을 피하고, '긴 변과 짧은 변의 분리 정규화'라는 불변식을 세워 단일 순회 O(N) · O(1) 공간 해법을 논리적으로 증명합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "2 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "4 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "4 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "3 min" },
    ],
    complexityEvolution: "O(2^N) → O(N log N) → O(N)",
    keyPattern: "회전 정규화 + 최댓값 집계 (Normalization + Max Aggregation)",
  },
  spec: {
    problemStatement: [
      "가로 길이 w와 세로 길이 h로 구성된 명함 N장의 크기 목록 sizes가 2차원 정수 배열로 주어집니다. 모든 명함을 빠짐없이 수납할 수 있는 직사각형 지갑을 제작하려 할 때, 지갑의 최소 넓이(가로 × 세로)를 구해 반환해야 합니다.",
      "핵심 조건은 각 명함을 필요에 따라 90도 회전해 가로와 세로를 맞바꿔 넣을 수 있다는 점입니다. 즉, 어떤 명함의 크기가 [w, h]일 때 지갑 크기 [W, H]에 수납 가능하려면 (w ≤ W ∧ h ≤ H) 또는 (h ≤ W ∧ w ≤ H) 중 하나를 만족해야 합니다.",
      "명함 개수 N은 1 이상 10,000 이하이며, 각 변의 길이 w와 h는 1 이상 1,000 이하의 자연수입니다. 모든 명함을 회전 포함 자유롭게 배치했을 때 W × H의 최솟값을 도출하는 것이 목표입니다.",
    ],
    sampleCases: [
      {
        input: "sizes = [[60, 50], [30, 70], [60, 30], [80, 40]]",
        output: "4000",
        explanation:
          "모든 명함의 긴 변을 가로로 정렬하면 [60, 50], [70, 30], [60, 30], [80, 40]이 되며, 최댓값 (80, 50)으로 넓이 4000을 얻습니다.",
      },
      {
        input: "sizes = [[10, 7], [12, 3], [8, 15], [14, 7], [5, 15]]",
        output: "120",
        explanation:
          "긴 변 최댓값 15, 짧은 변 최댓값 8을 선택하면 회전 포함 모든 명함을 수납하는 최소 넓이 120이 됩니다.",
      },
      {
        input: "sizes = [[14, 4], [19, 6], [6, 16], [18, 7], [7, 11]]",
        output: "133",
        explanation:
          "긴 변 최댓값 19, 짧은 변 최댓값 7이 되어 최소 넓이는 19 × 7 = 133입니다.",
      },
    ],
    summary:
      "회전 가능한 명함 크기 목록 sizes가 주어질 때, 모든 명함을 수납하는 직사각형의 최소 넓이를 반환하세요.",
    signature: {
      java: "int solve(int[][] sizes)",
      python: "def solve(sizes: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: ["sizes: 각 원소가 [가로, 세로] 형태인 2차원 정수 배열 (길이 N)"],
      output: "모든 명함을 회전 허용 조건 하에 수납할 수 있는 최소 직사각형 넓이",
    },
    constraints: [
      {
        label: "명함 수 N",
        value: "1 ≤ N ≤ 10,000",
        implication: "각 명함의 회전 여부를 모두 분기하는 O(2^N) 탐색은 불가능하며 O(N log N) 이하 필요",
      },
      {
        label: "가로·세로 길이 w, h",
        value: "1 ≤ w, h ≤ 1,000",
        implication: "최대 넓이는 1,000 × 1,000 = 1,000,000으로 32비트 signed int 범위에 안전하게 수용",
      },
      {
        label: "90도 회전 허용",
        value: "[w, h] ↔ [h, w] 동치",
        implication: "각 쌍을 (max(w, h), min(w, h))로 표준화해도 문제의 해가 변하지 않음",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: 모든 원소를 1회씩 읽는 O(N) 시간 · O(1) 추가 공간",
      rationale: [
        "가장 긴 변 L_max = max(max(w_i, h_i))를 갖는 명함은 어떤 방향으로 회전하든 지갑의 한 변이 최소 L_max 이상이어야 합니다.",
        "일반성을 잃지 않고 지갑의 가로 W ≥ L_max로 두면, 모든 명함의 긴 변은 W에 들어가므로 지갑의 세로 H는 모든 명함의 짧은 변 min(w_i, h_i) 이상이기만 하면 됩니다.",
        "따라서 W = max(max(w_i, h_i)), H = max(min(w_i, h_i))가 필요충분조건이자 최솟값이며, 단일 순회 O(N)으로 Ω(N) 하한에 도달합니다.",
      ],
    },
    edgeCases: [
      "N = 1 최소 입력: [[1, 1000]] → 1000 (반복문 1회 종료 후 정상 곱셈)",
      "모든 명함이 정사각형 또는 동일 크기인 경우: [[10, 20], ..., [10, 20]] → 200",
      "가장 긴 변이 처음에는 세로(h)에만 몰려 있는 경우: [[10, 100], [20, 90]] → 회전 정규화 미적용 시 오답",
    ],
    examples: [
      {
        label: "예시 1 (회전 필요)",
        input: "sizes = [[60, 50], [30, 70], [60, 30], [80, 40]]",
        output: "4000",
        note: "[30, 70]을 [70, 30]으로 회전해 세로 상한을 50으로 유지",
      },
      {
        label: "예시 2 (최소 경계 N=1)",
        input: "sizes = [[1, 1000]]",
        output: "1000",
        note: "단일 명함 극단 종횡비 케이스",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-bruteforce",
      stepLabel: "Approach 1 · Baseline",
      title: "회전 조합 완전탐색 (2^N) / 후보 쌍 검증",
      verdict: "baseline",
      timeComplexity: "O(2^N · N) 또는 O(N³)",
      spaceComplexity: "O(N)",
      summary:
        "각 명함마다 그대로 둘지 90도 회전할지 2가지 선택지를 모두 탐색하거나, 등장한 변 길이들의 (W, H) 후보 쌍마다 전수 검증하는 원초적 기준선입니다.",
      interviewScript:
        "가장 단순하게는 N개 명함의 회전 여부 2^N가지를 모두 시도해 최대 가로·세로의 곱을 구할 수 있습니다. 하지만 N이 최대 10,000이므로 지수 시간 탐색은 불가능합니다. 각 명함의 긴 변을 항상 가로로 맞춘다는 정규화 관점을 도입하면 조합 폭발을 즉시 제거할 수 있습니다.",
      pros: [
        "문제의 '90도 회전 가능' 문구를 별도 증명 없이 그대로 시뮬레이션",
        "작은 N(≤ 10)에서 최적해 검증용 오라클로 사용 가능",
      ],
      cons: [
        "N = 10,000에서 2^N 연산이 발생해 실행 불가",
        "후보 (W, H) 쌍 전수 검증도 O(N²) 이상으로 비효율적",
      ],
      snippetLang: "java",
      snippetCode: `// 개념적 Baseline (N <= 15 수준에서만 가능)
int dfs(int idx, int maxW, int maxH, int[][] sizes) {
    if (idx == sizes.length) return maxW * maxH;
    int keep = dfs(idx + 1, Math.max(maxW, sizes[idx][0]), Math.max(maxH, sizes[idx][1]), sizes);
    int flip = dfs(idx + 1, Math.max(maxW, sizes[idx][1]), Math.max(maxH, sizes[idx][0]), sizes);
    return Math.min(keep, flip);
}`,
    },
    {
      id: "approach-2-sort",
      stepLabel: "Approach 2 · 1차 개선",
      title: "정규화 후 긴 변·짧은 변 배열 정렬",
      verdict: "improved",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      summary:
        "모든 명함을 (긴 변, 짧은 변)으로 분리해 두 배열에 담은 뒤 각각 내림차순(또는 오름차순) 정렬해 최댓값을 꺼냅니다.",
      interviewScript:
        "모든 명함의 긴 변을 가로, 짧은 변을 세로로 정렬(정규화)해 두 배열로 모으면 각각을 정렬해 최댓값을 취할 수 있습니다. O(N log N)으로 10,000건도 충분히 통과하지만, 사실 필요한 값은 전체 중 최댓값 1개씩뿐이므로 정렬과 O(N) 배열 할당까지도 불필요합니다.",
      pros: [
        "정규화된 긴 변/짧은 변 분포를 한눈에 확인 가능",
        "O(N log N)으로 N=10,000 제약 내 1 ms 내외 통과",
      ],
      cons: [
        "최댓값만 필요한데 전체를 정렬해 O(N log N) 시간과 O(N) 추가 메모리 낭비",
      ],
      snippetLang: "java",
      snippetCode: `int n = sizes.length;
int[] ws = new int[n], hs = new int[n];
for (int i = 0; i < n; i++) {
    ws[i] = Math.max(sizes[i][0], sizes[i][1]);
    hs[i] = Math.min(sizes[i][0], sizes[i][1]);
}
Arrays.sort(ws);
Arrays.sort(hs);
return ws[n - 1] * hs[n - 1];`,
    },
    {
      id: "approach-3-single-pass",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "단일 패스 회전 정규화 + 최댓값 누적",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      summary:
        "각 명함을 순회하면서 max(w, h)의 최댓값과 min(w, h)의 최댓값을 변수 두 개에 즉시 갱신합니다. 입력 변형 없이 O(N) 시간 · O(1) 공간으로 이론적 하한에 도달합니다.",
      interviewScript:
        "모든 명함을 (긴 변, 짧은 변)으로 통일해 생각하면, 지갑의 한 변은 모든 긴 변 중 최댓값, 다른 한 변은 모든 짧은 변 중 최댓값 이상이어야 합니다. 반대로 이 두 최댓값이면 모든 명함을 회전해 넣을 수 있으므로 이것이 곧 최소 넓이입니다. 단일 루프로 O(N) 시간 · O(1) 공간에 해결하겠습니다.",
      pros: [
        "이론적 하한 Ω(N) 시간과 O(1) 보조 공간 달성",
        "원본 입력 배열을 수정하지 않는 순수 함수",
        "실측상 정렬 방식 대비 Java 12.04배, Python 7.55배 빠른 성능",
      ],
      cons: [
        "정규화가 최적이라는 그리디 불변식 설명이 빠지면 직관만 푼 것처럼 보일 수 있음",
      ],
      snippetLang: "java",
      snippetCode: `int maxW = 0, maxH = 0;
for (int[] card : sizes) {
    int w = Math.max(card[0], card[1]);
    int h = Math.min(card[0], card[1]);
    if (w > maxW) maxW = w;
    if (h > maxH) maxH = h;
}
return maxW * maxH;`,
    },
  ],
  implementations: [
    {
      id: "java-single-pass",
      language: "java",
      approachId: "approach-3-single-pass",
      label: "Approach 3 · 단일 패스 O(N) (권장)",
      complexity: "O(N) time / O(1) space",
      notes: "불필요한 배열 할당이나 정렬 없이 두 변수 maxW, maxH만 갱신합니다. N=10,000 기준 실측 0.0856 ms.",
      code: `public class Solution {
    public int solve(int[][] sizes) {
        int maxW = 0;
        int maxH = 0;
        for (int[] card : sizes) {
            int w = Math.max(card[0], card[1]);
            int h = Math.min(card[0], card[1]);
            if (w > maxW) maxW = w;
            if (h > maxH) maxH = h;
        }
        return maxW * maxH;
    }
}`,
    },
    {
      id: "java-sort",
      language: "java",
      approachId: "approach-2-sort",
      label: "Approach 2 · 정규화 정렬 O(N log N)",
      complexity: "O(N log N) time / O(N) space",
      notes: "긴 변/짧은 변을 분리한 뒤 정렬로 최댓값을 찾는 비교군 코드입니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int solveSort(int[][] sizes) {
        int n = sizes.length;
        int[] ws = new int[n];
        int[] hs = new int[n];
        for (int i = 0; i < n; i++) {
            ws[i] = Math.max(sizes[i][0], sizes[i][1]);
            hs[i] = Math.min(sizes[i][0], sizes[i][1]);
        }
        Arrays.sort(ws);
        Arrays.sort(hs);
        return ws[n - 1] * hs[n - 1];
    }
}`,
    },
    {
      id: "python-single-pass",
      language: "python",
      approachId: "approach-3-single-pass",
      label: "Approach 3 · 단일 패스 O(N) (권장)",
      complexity: "O(N) time / O(1) space",
      notes: "지역 변수 언패킹(if w < h: w, h = h, w)으로 함수 호출 오버헤드를 줄여 실측 0.3775 ms를 기록했습니다.",
      code: `def solve(sizes: list[list[int]]) -> int:
    max_w = 0
    max_h = 0
    for w, h in sizes:
        if w < h:
            w, h = h, w
        if w > max_w:
            max_w = w
        if h > max_h:
            max_h = h
    return max_w * max_h`,
    },
    {
      id: "python-sort",
      language: "python",
      approachId: "approach-2-sort",
      label: "Approach 2 · 정규화 정렬 O(N log N)",
      complexity: "O(N log N) time / O(N) space",
      notes: "제너레이터 표현식을 정렬해 최댓값을 구하는 비교군 구현입니다.",
      code: `def solve_sort(sizes: list[list[int]]) -> int:
    ws = sorted((max(w, h) for w, h in sizes), reverse=True)
    hs = sorted((min(w, h) for w, h in sizes), reverse=True)
    return ws[0] * hs[0]`,
    },
  ],
  dryRun: {
    title: "회전 정규화 기반 단일 패스 추적 (Dry-Run)",
    inputDescription: "sizes = [[60, 50], [30, 70], [60, 30], [80, 40]]",
    expectedOutput: "4000",
    steps: [
      {
        step: 1,
        phase: "초기화",
        action: "maxW = 0, maxH = 0",
        state: "maxW = 0, maxH = 0",
        note: "누적 최댓값 0으로 시작",
      },
      {
        step: 2,
        phase: "명함 1",
        action: "[60, 50] → (w=60, h=50)",
        state: "maxW = 60, maxH = 50",
        note: "이미 긴 변이 앞쪽, 두 최댓값 갱신",
      },
      {
        step: 3,
        phase: "명함 2",
        action: "[30, 70] → 회전 (w=70, h=30)",
        state: "maxW = 70, maxH = 50",
        note: "회전 덕분에 maxH는 70이 아닌 50 유지",
      },
      {
        step: 4,
        phase: "명함 3",
        action: "[60, 30] → (w=60, h=30)",
        state: "maxW = 70, maxH = 50",
        note: "둘 다 기존 최댓값 이하이므로 유지",
      },
      {
        step: 5,
        phase: "명함 4",
        action: "[80, 40] → (w=80, h=40)",
        state: "maxW = 80, maxH = 50",
        note: "maxW가 80으로 갱신 → 최종 넓이 80 × 50 = 4000",
      },
    ],
    resultSummary: "4번의 상수 연산만으로 회전 포함 최소 직사각형 넓이 4000을 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 10000,
      nCompletion: 2,
      nameLength: 4,
      uniqueNames: 1000,
      duplicateEntries: 0,
      missingName: "999000",
      description:
        "최대 제약 N=10,000건, 각 변 1~1,000 난수(seed=20261221) 및 마지막 원소 [1000, 999] 배치(정답 넓이 999,000)로 O(N log N) 정렬 대비 O(N) 단일 순회 성능을 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 4, expected: "4000", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_basic", n: 5, expected: "120", status: "PASS", note: "기본 예제 2" },
          { caseName: "case3_basic", n: 5, expected: "133", status: "PASS", note: "기본 예제 3" },
          { caseName: "case4_min_n1", n: 1, expected: "1000", status: "PASS", note: "최소 경계 N=1" },
          { caseName: "case6_max_10k", n: 10000, expected: "999000", status: "PASS", note: "N=10,000 최대 제약" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort",
            label: "Approach 2 · 정규화 정렬",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 1.012,
            medianMs: 1.0305,
            minMs: 0.8342,
            p95Ms: 1.147,
            maxMs: 1.1947,
            ratioVsBest: "12.04x",
          },
          {
            approachKey: "approach3_single_pass",
            label: "Approach 3 · 단일 패스 O(N)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.0856,
            medianMs: 0.0856,
            minMs: 0.0821,
            p95Ms: 0.0875,
            maxMs: 0.0878,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java 단일 패스(0.0856 ms)가 정렬 방식(1.0305 ms)보다 12.04배 빠르며 추가 메모리도 0입니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 4, expected: "4000", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_basic", n: 5, expected: "120", status: "PASS", note: "기본 예제 2" },
          { caseName: "case3_basic", n: 5, expected: "133", status: "PASS", note: "기본 예제 3" },
          { caseName: "case4_min_n1", n: 1, expected: "1000", status: "PASS", note: "최소 경계 N=1" },
          { caseName: "case5_same_100", n: 100, expected: "200", status: "PASS", note: "전원 동일 크기 100건" },
          { caseName: "case6_max_10k", n: 10000, expected: "999000", status: "PASS", note: "N=10,000 최대 제약" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort",
            label: "Approach 2 · 정규화 정렬",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 3.2857,
            medianMs: 2.8516,
            minMs: 2.834,
            p95Ms: 5.1487,
            maxMs: 6.1881,
            ratioVsBest: "7.55x",
          },
          {
            approachKey: "approach3_single_pass",
            label: "Approach 3 · 단일 패스 O(N)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.3796,
            medianMs: 0.3775,
            minMs: 0.3766,
            p95Ms: 0.3925,
            maxMs: 0.3981,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python 단일 패스(0.3775 ms)가 정렬 방식(2.8516 ms)보다 7.55배 빠르고 지터도 극히 낮습니다.",
      },
    ],
    interpretationNotes: [
      "모든 측정은 동일 seed=20261221, N=10,000 fixture에서 20회 반복 측정한 실측값입니다.",
      "단일 패스 O(N)는 분기 예측 친화적이며 힙 할당이 없어 Java/Python 모두 p95와 min의 편차가 0.02 ms 이내로 매우 안정적입니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-proof",
      title: "긴 변·짧은 변 분리가 항상 최솟값을 보장하는 증명",
      interviewerQuestion:
        "어떤 명함 하나만 회전하지 않고 반대로 세우면 전체 지갑 넓이가 더 작아질 가능성은 없나요? 왜 max(긴 변) × max(짧은 변)이 항상 최소인가요?",
      intent: "직관적 풀이를 수학적 필요충분조건으로 엄밀히 증명할 수 있는지 확인",
      keyPoints: [
        "L_max = max_i max(w_i, h_i)인 명함 k를 수납하려면 지갑의 두 변 W, H 중 적어도 하나는 L_max 이상이어야 함",
        "일반성을 잃지 않고 W ≥ L_max라 하면, 다른 변 H는 모든 명함 i에 대해 min(w_i, h_i) 이상이어야 함(그렇지 않으면 둘 다 L_max 미만인 H보다 크거나 같은 쪽이 W뿐인데, w_i와 h_i 중 큰 쪽이 H보다 크면 긴 쪽만 W에 넣고 짧은 쪽이 H에 들어가야 하므로 H ≥ min(w_i, h_i) 필수)",
        "따라서 W ≥ L_max, H ≥ max_i min(w_i, h_i)가 모든 유효 지갑의 하한이므로 곱 WH의 최솟값은 정확히 두 하한의 곱",
      ],
      answerScript:
        "전체 명함 중 가장 긴 변을 L이라고 할 때, 어떤 지갑이든 L 이상의 변을 최소 하나는 가져야 합니다. 그 변을 가로 W로 잡으면 W ≥ L은 절대 하한입니다. 이때 나머지 세로 H에 대해, 각 명함의 두 변 중 긴 변은 이미 W 이하이므로 가로로 눕힐 수 있고, 결국 짧은 변 min(w_i, h_i)만 세로 H 이하이면 됩니다. 반대로 어떤 명함이든 짧은 변조차 H보다 크다면 가로·세로 어느 쪽으로 놓아도 H를 넘기므로 수납이 불가능합니다. 즉 W ≥ max(긴 변)와 H ≥ max(짧은 변)이 필요충분조건이므로 두 최댓값의 곱이 유일한 최솟값입니다.",
      tradeoffNote: "증명 자체에 추가 조건이 필요 없으며, 2차원 회전 자유도가 180도(동치)와 90도뿐인 직사각형 기하 특성에서 성립합니다.",
    },
    {
      id: "fu-2-3d-box",
      title: "3차원 직육면체 상자([w, h, d])로의 확장",
      interviewerQuestion:
        "2차원 명함이 아니라 3차원 택배 상자 N개가 주어지고 6방향(축 정렬 90도 회전)이 모두 허용된다면 동일한 논리가 적용되나요?",
      intent: "불변식 일반화 능력 평가 (3개 차원 정렬 후 각 순위별 최댓값)",
      keyPoints: [
        "각 상자의 세 변을 오름차순 (a_i ≤ b_i ≤ c_i)으로 정규화",
        "가장 긴 변 max(c_i)는 상자 한 축에 들어가야 하고, 두 번째 변은 나머지 두 축 중 큰 쪽에 배치 가능",
        "단, 2차원과 달리 '두 번째 변 b_i'의 상한과 '가장 짧은 변 a_i'의 상한을 (max(a_i), max(b_i), max(c_i))로 잡으면 항상 수납 가능하며 이것이 최소 부피인지 여부 검증(각 차원별 독립 하한 성립)",
      ],
      answerScript:
        "축 정렬 회전만 허용된다면 각 상자의 세 변을 a_i ≤ b_i ≤ c_i로 정렬했을 때, (max(a_i), max(b_i), max(c_i)) 크기의 외곽 박스가 모든 상자를 수납할 수 있는 최소 부피 상자입니다. 가장 큰 변 max(c_i)가 한 축을 점유하면 나머지 두 변 (a_i, b_i)의 2차원 문제로 환원되기 때문에 귀납적으로 동일하게 성립합니다.",
      tradeoffNote: "단, 비스듬한(임의 각도) 회전이 허용되는 기하 문제라면 축 정렬 논리가 깨지므로 Bounding Box 회전 최적화가 필요합니다.",
    },
    {
      id: "fu-3-streaming",
      title: "초대용량 스트리밍 입력 및 정수 오버플로 방어",
      interviewerQuestion:
        "명함이 수억 건 스트림으로 들어오고 변 길이가 최대 10^9까지 커진다면 코드를 어떻게 수정해야 할까요?",
      intent: "백엔드 실무의 스트리밍 메모리 제한과 64비트 오버플로 방어 감각 확인",
      keyPoints: [
        "단일 패스 O(1) 공간 알고리즘이므로 스트리밍 입력에서도 메모리 증분 없이 그대로 적용 가능",
        "w, h ≤ 10^9이면 넓이 w × h ≤ 10^18이므로 Java int(최대 약 2.14×10^9)에서 오버플로 발생 → 반환 타입을 long으로 승격",
      ],
      answerScript:
        "이미 O(1) 공간 스트리밍 알고리즘이므로 배열 전체를 메모리에 올릴 필요 없이 Iterator/Stream으로 1건씩 읽어 maxW와 maxH만 갱신하면 됩니다. 단, 변의 상한이 10^9라면 곱셈 결과가 최대 10^18에 달해 32비트 int가 오버플로되므로 Java에서는 반환 타입과 곱셈 피연산자를 반드시 long으로 선언하겠습니다.",
      tradeoffNote: "Python은 임의 정밀도 int라 오버플로는 없지만, 대용량 스트림에서는 제너레이터 입력과 C 확장 min/max 루프를 활용합니다.",
    },
  ],
};
