import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "sort-h-index",
  categoryId: "sort",
  title: "H-Index",
  level: 2,
  programmersId: "42747",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42747",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "H-Index 정의에서 '나머지 논문이 h번 이하' 조건이 최댓값 h 선택 시 자동 충족되는 수학적 동치성을 짚고, 정렬 O(N log N)에서 계수 누적(Bucket Counting) O(N)으로 진화시킵니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(N²) (h 전수 탐색) → O(N log N) (정렬 스캔) → O(N) (카운팅 버킷)",
    keyPattern: "정렬 임계값 매칭 / N 상한 버킷 누적",
  },
  spec: {
    problemStatement: [
      "어떤 연구자가 발표한 N편의 논문에 대해 각 논문의 인용 횟수를 담은 배열 citations가 주어집니다. 이 연구자의 생산성과 영향력을 나타내는 지표인 H-Index를 계산해 반환해야 합니다.",
      "H-Index는 발표한 N편의 논문 중 h번 이상 인용된 논문이 h편 이상이고, 나머지 N - h편의 논문이 h번 이하 인용되었을 때 가능한 h의 최댓값으로 정의됩니다. 논문 편수 N은 1 이상 1,000 이하이며 각 논문의 인용 횟수는 0 이상 10,000 이하입니다.",
      "핵심 통찰은 H-Index의 상한이 개별 인용 횟수가 아니라 전체 논문 편수 N을 절대 넘을 수 없다는 점입니다(0 ≤ h ≤ N). 따라서 인용 횟수가 N을 초과하는 논문은 모두 버킷 N에 합산해 O(N) 시간에 정확히 H-Index를 도출할 수 있습니다.",
    ],
    sampleCases: [
      {
        input: "citations = [3, 0, 6, 1, 5]",
        output: "3",
        explanation:
          "5편 중 3번 이상 인용된 논문이 [3, 6, 5]로 3편이고 나머지 [0, 1]은 3번 이하이므로 H-Index는 3입니다.",
      },
      {
        input: "citations = [1000, 2000, 3000]",
        output: "3",
        explanation:
          "인용 횟수가 크더라도 총 논문이 3편뿐이므로 3번 이상 인용된 논문이 3편 존재해 최댓값 h = 3이 됩니다.",
      },
      {
        input: "citations = [0, 0, 0]",
        output: "0",
        explanation:
          "1번 이상 인용된 논문이 0편이므로 h ≥ 1을 만족할 수 없어 H-Index는 0입니다.",
      },
    ],
    summary:
      "N편의 논문 인용 횟수 배열에서 'h번 이상 인용된 논문이 h편 이상'이 되는 최대 정수 h를 구하는 문제입니다. 정렬 O(N log N)과 N 상한 버킷 누적 O(N) 풀이를 비교합니다.",
    signature: {
      java: "int solve(int[] citations)",
      python: "def solve(citations: list[int]) -> int:",
    },
    inputOutput: {
      input: [
        "citations: 각 논문의 인용 횟수 정수 배열 (1 ≤ N ≤ 1,000, 0 ≤ c ≤ 10,000)",
      ],
      output: "연구자의 H-Index (0 ≤ h ≤ N)",
    },
    constraints: [
      {
        label: "논문 수 N",
        value: "1 ≤ N ≤ 1,000",
        implication: "O(N²)도 통과 가능하나, N=100,000 확장 시 O(N log N) 정렬 또는 O(N) 계수 누적 필수",
      },
      {
        label: "인용 수 c",
        value: "0 ≤ c ≤ 10,000",
        implication: "정답 h는 절대 N을 넘지 못하므로 c > N인 값은 모두 N으로 클램핑(min(c, N)) 가능",
      },
      {
        label: "최솟값 / 최댓값 경계",
        value: "0 ≤ h ≤ N",
        implication: "전부 0이면 0, 모두 N 이상이면 N 반환 (배열 내 실제 원소 값이 아닌 '논문 수 h'가 정답)",
      },
      {
        label: "나머지 논문 조건",
        value: "나머지 ≤ h",
        implication: "h를 최댓값으로 잡으면 상위 h편을 제외한 (h+1)번째 논문 인용 수는 < h+1 즉 ≤ h가 자동 성립",
      },
    ],
    complexityDeduction: {
      headline: "정렬 O(N log N)에서 값 클램핑 버킷 누적 O(N)으로 하한 달성",
      rationale: [
        "오름차순 정렬 후 인덱스 i(0-indexed)에서 자기 자신 포함 오른쪽에 남은 논문 수는 `h = N - i`편입니다. 처음으로 `citations[i] >= N - i`를 만족하면 남은 N-i편 모두가 N-i 이상 인용되었고, 왼쪽 논문들은 모두 `citations[i-1] < N - (i - 1) = h + 1`이므로 `≤ h`가 자동 보장됩니다.",
        "더 나아가 정답 `h`는 항상 `0..N` 범위 안에 있으므로, `citations` 원소가 아무리 커도 `min(c, N)`으로 매핑한 길이 `N + 1` 카운팅 배열에 빈도를 누적할 수 있습니다.",
        "이후 `h = N`부터 `0`까지 역순 누적합 `acc`가 `acc >= h`를 처음 만족하는 순간을 반환하면 인용 수 상한(10⁹여도 무관)에 독립적인 엄밀한 **O(N) 시간 · O(N) 공간** 풀이가 됩니다.",
      ],
    },
    edgeCases: [
      "모든 원소가 0인 경우([0, 0, 0] → 0): 정렬 루프에서 조건을 한 번도 못 만나고 끝나며 0 반환 누락 주의",
      "모든 원소가 N보다 큰 경우([1000, 2000, 3000] → 3): 정답은 인용 횟수가 아니라 편수 N=3",
      "정답 h가 배열 원소에 없는 경우([6, 6, 5, 5, 5, 5] → 5): 5 이상이 6편이지만 6 이상은 2편뿐이므로 h = 5",
      "단일 원소 경계: [0] → 0, [10] → 1",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "citations = [3, 0, 6, 1, 5]",
        output: "3",
        note: "정렬 [0,1,3,5,6], i=2에서 3 ≥ 5-2=3",
      },
      {
        label: "예시 2 (전원 고인용)",
        input: "citations = [1000, 2000, 3000]",
        output: "3",
        note: "정답 상한은 N=3",
      },
      {
        label: "예시 3 (경계 중복)",
        input: "citations = [6, 6, 5, 5, 5, 5]",
        output: "5",
        note: "6 이상은 2편(<6), 5 이상은 6편(≥5) → h=5",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-bruteforce",
      stepLabel: "Approach 1 · Baseline",
      title: "h = N부터 0까지 역순 전수 카운팅",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      summary:
        "가능한 후보 h = N, N-1, ..., 0마다 전체 배열을 순회해 h 이상인 원소 개수를 직접 세고 처음으로 count ≥ h를 만족하는 h를 반환합니다.",
      interviewScript:
        "정의 그대로 접근하면 h 후보를 N부터 0까지 내려가며 매번 citations 전체를 훑어 h번 이상 인용된 논문 수를 셀 수 있습니다. 구현이 단순하지만 O(N²)이므로, 10만 건 이상에서는 정렬 O(N log N) 또는 버킷 누적 O(N)으로 최적화하겠습니다.",
      pros: [
        "추가 메모리 O(1)이며 문제 정의와 1:1 대응",
      ],
      cons: [
        "N = 100,000일 때 10¹⁰ 연산으로 시간 초과",
      ],
      snippetLang: "python",
      snippetCode: `for h in range(len(citations), -1, -1):
    if sum(1 for c in citations if c >= h) >= h:
        return h`,
    },
    {
      id: "approach-2-sort",
      stepLabel: "Approach 2 · 1차 개선",
      title: "오름차순 정렬 후 `citations[i] >= N - i` 첫 지점 탐색",
      verdict: "improved",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N) (원본 보존 시) / O(1)",
      summary:
        "인용 수를 오름차순으로 정렬하면 인덱스 i 이후 남은 논문 수 h = N - i편이 모두 citations[i] 이상 인용되었음이 보장됩니다.",
      interviewScript:
        "배열을 오름차순 정렬하면 인덱스 i에서 자신 이상 인용된 논문이 정확히 `h = N - i`편 남아 있습니다. 따라서 왼쪽부터 보다가 처음으로 `citations[i] >= N - i`를 만족하는 순간의 `N - i`가 곧 최댓값 H-Index입니다. 끝까지 만족하지 못하면 0을 반환하겠습니다.",
      pros: [
        "5줄 내외로 간결하고 버그 가능성이 거의 없음",
        "값 범위가 10⁹로 커도 동일 속도로 동작",
      ],
      cons: [
        "정렬 비용 O(N log N)이 들며, 10만 건 실측에서 계수 누적보다 Java 17.51배, Python 3.15배 느림",
      ],
      snippetLang: "java",
      snippetCode: `Arrays.sort(copy);
int n = copy.length;
for (int i = 0; i < n; i++) {
    int h = n - i;
    if (copy[i] >= h) return h;
}
return 0;`,
    },
    {
      id: "approach-3-counting",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "N-상한 클램핑 버킷 + 역순 누적합 O(N)",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "H-Index는 절대 N을 넘을 수 없으므로 `buckets[min(c, N)]++`로 빈도를 모으고, h = N부터 0까지 역순 누적합 `acc >= h`가 되는 첫 h를 반환합니다.",
      interviewScript:
        "H-Index의 최댓값은 논문 편수 N을 절대 초과할 수 없습니다. 즉 N번을 초과해 인용된 논문도 H-Index 판정 관점에서는 N번 인용된 것과 완전히 동일합니다. 따라서 길이 N+1의 버킷 배열에 `min(c, N)` 위치로 빈도를 1회 누적한 뒤, N부터 거꾸로 누적합을 더하다가 `acc >= h`가 되는 첫 h를 반환하면 O(N) 시간에 끝납니다. 실제 10만 건 테스트에서 Java는 17.51배, Python은 3.15배 빨라졌습니다.",
      pros: [
        "이론적 시간 하한 Ω(N) 달성 (Java 100k 기준 0.29 ms)",
        "원본 배열 `citations`를 전혀 변형하지 않음",
        "인용 수 c가 10⁹처럼 커도 공간은 논문 수 N+1에만 비례",
      ],
      cons: [
        "길이 N+1의 추가 정수 배열 할당 필요",
      ],
      snippetLang: "java",
      snippetCode: `int n = citations.length;
int[] buckets = new int[n + 1];
for (int c : citations) buckets[Math.min(c, n)]++;
int acc = 0;
for (int h = n; h >= 0; h--) {
    acc += buckets[h];
    if (acc >= h) return h;
}`,
    },
  ],
  implementations: [
    {
      id: "java-counting",
      language: "java",
      approachId: "approach-3-counting",
      label: "Approach 3 · 버킷 누적 O(N) (최고 속도)",
      complexity: "O(N) time / O(N) space",
      notes:
        "원본 배열 복사나 정렬 없이 N+1 버킷으로 O(N)에 해결합니다. 100k 기준 0.29 ms로 정렬(5.00 ms)보다 17.51배 빠릅니다.",
      code: `public class Solution {
    public int solveCounting(int[] citations) {
        int n = citations.length;
        int[] buckets = new int[n + 1];
        for (int c : citations) {
            buckets[Math.min(c, n)]++;
        }
        int acc = 0;
        for (int h = n; h >= 0; h--) {
            acc += buckets[h];
            if (acc >= h) {
                return h;
            }
        }
        return 0;
    }
}`,
    },
    {
      id: "java-sort",
      language: "java",
      approachId: "approach-2-sort",
      label: "Approach 2 · Arrays.sort O(N log N)",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "방어적 복사(`clone()`) 후 오름차순 정렬해 `copy[i] >= n - i`를 만족하는 첫 구간 길이를 반환합니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int solveSort(int[] citations) {
        int[] copy = citations.clone();
        Arrays.sort(copy);
        int n = copy.length;
        for (int i = 0; i < n; i++) {
            int h = n - i;
            if (copy[i] >= h) {
                return h;
            }
        }
        return 0;
    }
}`,
    },
    {
      id: "python-counting",
      language: "python",
      approachId: "approach-3-counting",
      label: "Approach 3 · 버킷 누적 O(N) (최고 속도)",
      complexity: "O(N) time / O(N) space",
      notes:
        "100k 기준 4.99 ms로 sorted(15.72 ms)보다 3.15배 빠르며 원본 리스트를 유지합니다.",
      code: `def solve_counting(citations: list[int]) -> int:
    n = len(citations)
    buckets = [0] * (n + 1)
    for c in citations:
        buckets[n if c >= n else c] += 1
    acc = 0
    for h in range(n, -1, -1):
        acc += buckets[h]
        if acc >= h:
            return h
    return 0`,
    },
    {
      id: "python-sort",
      language: "python",
      approachId: "approach-2-sort",
      label: "Approach 2 · sorted O(N log N)",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "가장 짧은 6줄 표준 풀이입니다.",
      code: `def solve_sort(citations: list[int]) -> int:
    s = sorted(citations)
    n = len(s)
    for i, c in enumerate(s):
        h = n - i
        if c >= h:
            return h
    return 0`,
    },
  ],
  dryRun: {
    title: "버킷 클램핑 + 역순 누적합 추적 (Dry-Run)",
    inputDescription: "citations = [3, 0, 6, 1, 5] (N = 5)",
    expectedOutput: "3",
    steps: [
      {
        step: 1,
        phase: "버킷 집계",
        action: "buckets[min(c, 5)]++",
        state: "buckets = [1, 1, 0, 1, 0, 2]",
        note: "6과 5는 모두 인덱스 5에 집계됨 (0:1, 1:1, 3:1, 5+:2)",
      },
      {
        step: 2,
        phase: "h = 5 검사",
        action: "acc += buckets[5] (2)",
        state: "acc = 2 < 5",
        note: "5회 이상 인용 논문 2편 (미달)",
      },
      {
        step: 3,
        phase: "h = 4 검사",
        action: "acc += buckets[4] (0)",
        state: "acc = 2 < 4",
        note: "4회 이상 인용 논문 2편 (미달)",
      },
      {
        step: 4,
        phase: "h = 3 검사",
        action: "acc += buckets[3] (1)",
        state: "acc = 3 ≥ 3 → return 3",
        note: "3회 이상 인용 논문 3편 달성 즉시 반환",
      },
    ],
    resultSummary:
      "정렬 없이 O(N) 버킷 한 번과 역순 스캔 3스텝만으로 최댓값 H-Index = 3을 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100000,
      nCompletion: 100000,
      nameLength: 5,
      uniqueNames: 10001,
      duplicateEntries: 89999,
      missingName: "Java 9086 / Python 9090",
      description:
        "기본 스펙(N≤1,000)은 sub-ms로 구분되지 않아 N=100,000, 인용 수 0..10,000(seed=42747) 스케일업 데이터셋으로 정렬 O(N log N) vs 버킷 누적 O(N) 성능을 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "3", status: "PASS", note: "기본 예시" },
          { caseName: "case2_all_zeros", n: 3, expected: "0", status: "PASS", note: "전부 0" },
          { caseName: "case3_all_large", n: 3, expected: "3", status: "PASS", note: "전부 N 이상 → N" },
          { caseName: "case4_tie_boundary", n: 6, expected: "5", status: "PASS", note: "[6,6,5,5,5,5] → 5" },
          { caseName: "case5_scale_100k", n: 100000, expected: "9086", status: "PASS", note: "10만 건 정렬 vs 계수 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort",
            label: "Approach 2 · Arrays.sort",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 5.1768,
            medianMs: 4.9968,
            minMs: 4.8633,
            p95Ms: 5.9401,
            maxMs: 6.9164,
            ratioVsBest: "17.51x",
          },
          {
            approachKey: "approach3_counting",
            label: "Approach 3 · 버킷 누적 O(N)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.3584,
            medianMs: 0.2853,
            minMs: 0.0855,
            p95Ms: 0.4494,
            maxMs: 2.7777,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Java에서 원시 배열 버킷 누적(0.29 ms)이 Arrays.sort(5.00 ms)보다 17.51배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "3", status: "PASS", note: "기본 예시" },
          { caseName: "case2_all_zeros", n: 3, expected: "0", status: "PASS", note: "전부 0" },
          { caseName: "case3_all_large", n: 3, expected: "3", status: "PASS", note: "전부 N 이상 → N" },
          { caseName: "case4_single_zero", n: 1, expected: "0", status: "PASS", note: "[0] → 0" },
          { caseName: "case5_single_pos", n: 1, expected: "1", status: "PASS", note: "[10] → 1" },
          { caseName: "case6_tie_boundary", n: 6, expected: "5", status: "PASS", note: "[6,6,5,5,5,5] → 5" },
          { caseName: "case7_scale_100k", n: 100000, expected: "9090", status: "PASS", note: "10만 건 정렬 vs 계수 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort",
            label: "Approach 2 · sorted O(N log N)",
            complexity: "O(N log N)",
            runs: 15,
            meanMs: 15.7828,
            medianMs: 15.719,
            minMs: 14.702,
            p95Ms: 16.9221,
            maxMs: 17.8187,
            ratioVsBest: "3.15x",
          },
          {
            approachKey: "approach3_counting",
            label: "Approach 3 · 버킷 누적 O(N)",
            complexity: "O(N)",
            runs: 15,
            meanMs: 5.0158,
            medianMs: 4.9896,
            minMs: 4.7693,
            p95Ms: 5.3472,
            maxMs: 5.4492,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서도 버킷 누적(4.99 ms)이 sorted(15.72 ms)보다 3.15배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "N=100,000 무작위 데이터는 각 언어 PRNG(seed=42747)로 생성해 Java(9086), Python(9090) 모두 O(N log N)과 O(N) 구현이 동일 결과를 냈습니다.",
      "c > N을 `N`으로 클램핑하므로, 인용 수 범위가 10⁹로 늘어나도 버킷 배열 크기는 여전히 `N + 1`로 유지됩니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-already-sorted",
      title: "입력이 이미 정렬되어 있을 때 O(log N) 이분탐색",
      interviewerQuestion:
        "만약 citations 배열이 이미 오름차순으로 정렬된 상태로 주어진다면 O(N)보다 더 빠르게 풀 수 있나요?",
      intent: "정렬 상태 활용 Binary Search(LeetCode 275 H-Index II) 연계 확인",
      keyPoints: [
        "오름차순 정렬 배열에서 `citations[mid] >= N - mid` 조건은 `mid`가 커질수록 단조롭게 참이 됨(False → True)",
        "따라서 `lo = 0, hi = N - 1` 이분탐색으로 `citations[mid] >= N - mid`를 만족하는 가장 작은 `mid`를 찾으면 `N - mid`를 O(log N) 시간 · O(1) 공간에 반환 가능",
      ],
      answerScript:
        "이미 오름차순으로 정렬되어 있다면 `citations[i] >= N - i` 조건이 단조성을 가지므로 이분탐색으로 전환할 수 있습니다. `citations[mid] >= N - mid`를 만족하는 최솟값 인덱스 `mid`를 찾으면 답은 `N - mid`가 되어 O(log N) 시간과 O(1) 추가 공간으로 끝낼 수 있습니다.",
      tradeoffNote: "모든 원소가 0일 때는 조건을 만족하는 `mid`가 없으므로 초기 `ans = 0` 설정이 필수입니다.",
    },
    {
      id: "fu-2-streaming",
      title: "논문이 실시간으로 추가·인용되는 스트리밍 환경에서의 H-Index",
      interviewerQuestion:
        "새로운 논문이 계속 발행되고 기존 논문 인용 수도 1씩 실시간 증가하는 서비스에서 매번 O(N) 재계산 없이 H-Index를 유지하려면 어떻게 설계하나요?",
      intent: "증분(Incremental) H-Index 자료구조 설계 능력 평가",
      keyPoints: [
        "현재 H-Index는 `h`이고, 최소 힙에 '현재 H-Index 집합에 속한 h편의 인용 수(모두 > h 이상)'를 유지하는 전략 가능",
        "논문 인용 수 증가 또는 새 논문 추가 시 최소 힙에 넣고, `heap.peek() <= heap.size()`가 깨지면 힙 top이 현재 힙 크기보다 작을 때만 pop — H-Index는 최대 1씩 단조 증가하므로 분할상환 O(log N) / O(1) 유지 가능",
      ],
      answerScript:
        "실시간 스트리밍에서는 인용 수가 감소하지 않고 H-Index가 단조 증가한다는 점을 이용합니다. 현재 H-Index 이상의 인용 수를 가진 논문들만 최소 힙으로 관리하면서, 새 인용이 들어올 때 기존 H보다 큰 논문이면 힙에 넣고, 힙의 최솟값이 힙 크기 이상이면 H-Index가 1 증가하고 `top <= 현재 H`인 원소를 pop하는 방식으로 분할상환 O(log N)에 실시간 H-Index를 유지할 수 있습니다.",
      tradeoffNote: "실제 서비스에서는 수십만 논문을 메모리 힙에 두기보다 Redis Sorted Set이나 주기적 배치 스냅샷과 결합합니다.",
    },
    {
      id: "fu-3-in-place-space",
      title: "추가 배열 O(N) 없이 O(1) 보조 공간으로 풀어야 한다면?",
      interviewerQuestion:
        "카운팅 버킷 배열 `buckets[N + 1]`을 할당할 메모리조차 허용되지 않고 입력 배열 수정만 가능하다면 어떻게 처리하시겠습니까?",
      intent: "카운팅 O(N) 공간 vs in-place 정렬 O(1)/O(log N) 공간 트레이드오프 설명",
      keyPoints: [
        "원시 배열 `int[] citations`를 `Arrays.sort` (in-place Dual-Pivot Quicksort, 스택 O(log N))로 정렬한 뒤 끝에서부터 역순 스캔",
        "또는 `citations[i]`의 값이 0..N 범위를 넘을 때 in-place 순환 스왑(Cyclic Sort) 변형은 부적합하므로 정렬 후 스캔이 가장 안전",
        "정렬 후에는 `citations[i] >= N - i`를 만족하는 가장 작은 인덱스 `i`를 이분탐색으로 찾아 O(N log N) 시간 · O(log N) 스택 공간에 완료",
      ],
      answerScript:
        "추가 버킷 배열을 만들 수 없다면 입력 배열을 in-place로 정렬한 뒤 역순 스캔하거나 이분탐색으로 경계를 찾겠습니다. `Arrays.sort(int[])`는 힙 메모리를 추가로 쓰지 않고 재귀 스택 O(log N)만 소비하므로 시간 O(N log N)과 바꾸어 보조 메모리를 최소화할 수 있습니다. 만약 입력 배열 수정마저 금지된다면, 0..N 범위에 대해 매 h를 이분탐색하며 원본 배열을 훑는 O(N log N) 시간 · O(1) 공간 풀이도 가능합니다.",
      tradeoffNote: "배열 불변성 + O(1) 공간이 동시에 요구될 때는 값 범위 `[0, N]`에 대한 Parametric Search(O(N log N))가 유일한 무수정·무할당 해법입니다.",
    },
  ],
};
