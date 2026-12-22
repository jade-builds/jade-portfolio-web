import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bs-immigration",
  categoryId: "binary-search",
  title: "입국심사",
  level: 3,
  programmersId: "43238",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/43238",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "n ≤ 10⁹ 환경에서 힙 시뮬레이션의 한계를 짚고 '시간 T 이하로 n명 처리 가능한가?' 결정 문제(Parametric Search)로 전환하며, hi 계산과 내부 합산 과정의 64비트 long 오버플로까지 완벽히 방어합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "4 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "8 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "8 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "7 min" },
    ],
    complexityEvolution: "O(n log M) (힙 시뮬레이션, 시간 초과) → O(M log(maxT · n)) → O(M log(minT · n))",
    keyPattern: "Parametric Search (Lower Bound) + 64-bit Overflow 방어",
  },
  spec: {
    problemStatement: [
      "n명의 사람이 입국심사를 받기 위해 줄을 서 있고, 각 심사관마다 한 명을 심사하는 데 걸리는 시간 배열 times가 주어집니다. 처음에는 모든 심사대가 비어 있으며 한 심사대에서는 동시에 한 명만 심사할 수 있습니다.",
      "가장 앞에 선 사람은 비어 있는 심사대에 즉시 들어갈 수도 있고, 더 빨리 끝나는 심사대가 빌 때까지 기다렸다가 들어갈 수도 있습니다. 대기자 수 n은 1 이상 1,000,000,000 이하, 심사관 수 M은 1 이상 100,000 이하, 각 심사 시간 t는 1 이상 1,000,000,000 이하입니다.",
      "모든 사람이 심사를 마치는 데 걸리는 총 시간의 최솟값을 64비트 정수로 반환해야 합니다. 특히 심사 인원 n과 심사 시간 t의 곱이 최대 10¹⁸에 달하므로 Java 구현 시 int 곱셈 오버플로와 내부 합산 오버플로를 반드시 차단해야 합니다.",
    ],
    sampleCases: [
      {
        input: "n = 6\ntimes = [7, 10]",
        output: "28",
        explanation:
          "T=28분 동안 7분 심사관은 4명(0~28), 10분 심사관은 2명(0~20)을 처리해 총 6명을 마칩니다. T=27분에서는 ⌊27/7⌋ + ⌊27/10⌋ = 3 + 2 = 5명으로 부족하므로 최솟값은 28입니다.",
      },
      {
        input: "n = 1\ntimes = [100, 200]",
        output: "100",
        explanation:
          "1명만 심사하면 되므로 가장 빠른 심사관(100분)에게 바로 배정되어 100분에 완료됩니다.",
      },
      {
        input: "n = 1000000000\ntimes = [1000000000]",
        output: "1000000000000000000",
        explanation:
          "심사관 1명(10⁹분)이 10⁹명을 처리해야 하므로 정확히 10¹⁸분이 걸리며 64비트 long 범위가 필요합니다.",
      },
    ],
    summary:
      "최대 10⁹명의 대기자를 M ≤ 100,000명의 심사관이 병렬 처리할 때 전체 완료 시간의 최솟값을 구하는 대표 Parametric Search(매개변수 탐색) 문제입니다.",
    signature: {
      java: "long solve(int n, int[] times)",
      python: "def solve(n: int, times: list[int]) -> int:",
    },
    inputOutput: {
      input: [
        "n: 입국심사 대기자 수 (1 ≤ n ≤ 1,000,000,000)",
        "times: 각 심사관의 1인당 소요 시간 배열 (1 ≤ M ≤ 100,000, 1 ≤ t ≤ 1,000,000,000)",
      ],
      output: "모든 사람이 심사를 마치는 최소 시간 (64-bit integer)",
    },
    constraints: [
      {
        label: "대기자 수 n",
        value: "1 ≤ n ≤ 1,000,000,000",
        implication: "1명씩 힙 시뮬레이션 O(n log M)은 10⁹번 루프로 시간 초과 → n에 비례하지 않는 탐색 필요",
      },
      {
        label: "심사관 수 M",
        value: "1 ≤ M ≤ 100,000",
        implication: "이분탐색 결정 함수 1회 비용이 O(M) → 총 O(M log R) ≈ 6×10⁶ 연산으로 10ms 이내 통과",
      },
      {
        label: "정답 상한 R",
        value: "최대 10⁹ × 10⁹ = 10¹⁸",
        implication: "32비트 int(2.14×10⁹) 즉시 오버플로! Java에서는 `(long) minTime * n`처럼 long 캐스팅 필수",
      },
      {
        label: "합산 오버플로 위험",
        value: "sum(mid / t) ≤ 10⁵ × 10¹⁸ = 10²³",
        implication: "조기 중단(if processed >= n break) 없이 다 더하면 signed 64-bit long(9.22×10¹⁸)마저 오버플로 가능!",
      },
    ],
    complexityDeduction: {
      headline: "최적화 문제 → 단조 결정 문제('시간 T에 n명 이상 처리 가능한가?') 환원",
      rationale: [
        "시간 T가 주어졌을 때, 각 심사관은 서로 독립적으로 최대 `⌊T / t⌋`명을 심사할 수 있습니다. 따라서 시간 T까지 전체 심사관이 처리할 수 있는 최대 인원은 `sum(⌊T / t⌋)`입니다.",
        "`f(T) = sum(⌊T / t⌋)`는 T에 대해 단조 비감소 함수입니다. 즉 어떤 T가 가능(`f(T) ≥ n`)하면 `T+1`도 항상 가능하므로, `f(T) ≥ n`을 만족하는 가장 작은 T(Lower Bound)를 이분탐색으로 찾을 수 있습니다.",
        "탐색 상한 `hi`를 `max(times) * n` 대신 `min(times) * n`으로 잡으면 탐색 구간이 줄어들 뿐 아니라, `t_i = 1`이고 `M = 100,000`인 극단 입력에서도 `mid / t` 누적 시 `if (processed >= n) break;` 조기 탈출을 두어 64비트 `long` 오버플로를 원천 차단할 수 있습니다.",
      ],
    },
    edgeCases: [
      "Java `(long)` 캐스팅 누락: `long hi = minT * n;`에서 `minT`와 `n`이 모두 `int`면 32비트 곱셈 오버플로 후 long으로 변환되어 음수 발생 → 반드시 `long minT` 선언",
      "64비트 `long` 합산 오버플로: `times = [1, 1, ..., 1]`(10만 개)이고 `mid = 5×10¹⁷`이면 조기 `break` 없이 모두 더할 때 `5×10²² > Long.MAX_VALUE(9.22×10¹⁸)` 오버플로 발생!",
      "`mid` 계산 오버플로: `(lo + hi) / 2`는 `lo + hi`가 `10¹⁸ + 10¹⁸` 수준이라 long 범위 안에서는 안전하나 `lo + (hi - lo) / 2` 습관 권장",
      "심사관 1명, 최대 입력(`n = 10⁹, times = [10⁹]`): 정답 `10¹⁸`이 long으로 정확히 반환되는지 확인",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "n = 6, times = [7, 10]",
        output: "28",
        note: "T=27(5명) 불가, T=28(6명) 가능 → 28",
      },
      {
        label: "예시 2 (64비트 극한)",
        input: "n = 1000000000, times = [1000000000]",
        output: "1000000000000000000",
        note: "10¹⁸ 64비트 long 검증",
      },
      {
        label: "예시 3 (극단 편차)",
        input: "n = 1000000000, times = [1, 1000000000]",
        output: "1000000000",
        note: "1분 심사관 혼자 10⁹분 걸려 10⁹명 + 10⁹분 심사관 1명 처리",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-heap-sim",
      stepLabel: "Approach 1 · Baseline",
      title: "최소 힙 시뮬레이션 (다음 완료 시각 기준 1명씩 배정)",
      verdict: "baseline",
      timeComplexity: "O(n log M)",
      spaceComplexity: "O(M)",
      summary:
        "각 심사관의 '다음 가용 시각 = 현재 종료 시각 + 소요 시간'을 최소 힙에 넣고 n번 pop하며 가장 빨리 비는 심사대에 다음 사람을 배정합니다.",
      interviewScript:
        "사람을 한 명씩 가장 빨리 비는 심사대에 넣는 최소 힙 시뮬레이션은 n이 작을 때 직관적이지만, n이 최대 10억이므로 O(n log M)은 수백 초가 걸려 시간 초과합니다. 대신 '완료 시간 T를 고정하고 그 안에 n명을 처리할 수 있는가'를 묻는 Parametric Search로 방향을 전환하겠습니다.",
      pros: [
        "각 사람이 실제로 몇 번 심사대에 언제 배정되는지 스케줄까지 복원 가능",
      ],
      cons: [
        "n = 10⁹에서 즉시 시간 초과",
      ],
      snippetLang: "python",
      snippetCode: `# Baseline (n = 10^9에서 시간 초과)
# heap = [(t, t) for t in times]  # (다음 완료시각, 심사관 소요시간)
# n번 heappop/heappush → O(n log M)`,
    },
    {
      id: "approach-2-bs-max",
      stepLabel: "Approach 2 · 1차 개선",
      title: "Parametric Search (상한 hi = max(times) × n)",
      verdict: "improved",
      timeComplexity: "O(M log(maxT · n))",
      spaceComplexity: "O(1)",
      summary:
        "탐색 범위를 [1, max(times) * n]으로 잡고 결정 함수 `sum(mid / t) >= n`으로 Lower Bound를 찾습니다.",
      interviewScript:
        "시간 T 안에 처리 가능한 총 인원은 sum(T // t)이고 이는 T에 대해 단조 증가하므로 이분탐색이 가능합니다. 가장 느린 심사관 기준으로도 `max(times) * n` 안에 무조건 끝나므로 이를 상한으로 잡을 수 있습니다. 여기에 상한을 min(times) * n으로 줄이고, 내부 합산 시 n 이상이 되면 즉시 break해 long 오버플로를 막겠습니다.",
      pros: [
        "O(M log R) (R ≤ 10¹⁸이므로 log₂ R ≤ 60)으로 10만 심사관도 수 밀리초 내 통과",
      ],
      cons: [
        "가장 빠른 심사관 혼자 모든 인원을 처리하는 시간 `min(times) * n`보다 불필요하게 넓은 탐색 구간 사용",
      ],
      snippetLang: "java",
      snippetCode: `long hi = maxT * n; // maxT는 반드시 long`,
    },
    {
      id: "approach-3-bs-min-early",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "Parametric Search (상한 min(times) × n + 조기 탈출 오버플로 방어)",
      verdict: "optimal",
      timeComplexity: "O(M log(minT · n))",
      spaceComplexity: "O(1)",
      summary:
        "가장 빠른 심사관 한 명만 사용해도 `min(times) * n` 시간이면 모두 처리하므로 이를 상한 `hi`로 두고, 결정 루프에서 `processed >= n` 도달 즉시 `break`하여 64비트 long 합산 오버플로를 차단합니다.",
      interviewScript:
        "상한을 가장 빠른 심사관 기준 `minT * n`으로 좁히면 편차가 큰 입력에서 이분탐색 반복 횟수를 최대 30회 가까이 줄일 수 있습니다. 또한 결정 함수 루프 안에서 `processed += mid / t`를 계산할 때, 10만 명이 모두 t=1이면 합이 `10^23`까지 커져 Java 64비트 long마저 오버플로될 수 있으므로 반드시 `if (processed >= n) break;`로 포화 즉시 탈출하겠습니다.",
      pros: [
        "64비트 signed long 합산 오버플로를 원천 차단 (`processed ≤ n + mid / t ≤ 2×10¹⁸ < 9.22×10¹⁸`)",
        "탐색 구간 최소화로 Java 100k 실측 2.95 ms (bsMax 3.37 ms 대비 1.14x 빠름)",
        "추가 메모리 O(1)",
      ],
      cons: [
        "정답이 0이 될 수 있는 변형 문제(n=0)라면 `lo = 0`으로 시작해야 함",
      ],
      snippetLang: "java",
      snippetCode: `long lo = 1L, hi = minT * n, ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    long processed = 0;
    for (int t : times) {
        processed += mid / t;
        if (processed >= n) break; // 64-bit overflow 방어 & 조기 탈출
    }
    if (processed >= n) { ans = mid; hi = mid - 1; }
    else { lo = mid + 1; }
}`,
    },
  ],
  implementations: [
    {
      id: "java-bs-min",
      language: "java",
      approachId: "approach-3-bs-min-early",
      label: "Approach 3 · minT 상한 + 조기 탈출 (권장)",
      complexity: "O(M log(minT · n)) time / O(1) space",
      notes:
        "long minT 선언과 `if (processed >= n) break;` 두 가지로 int 곱셈 오버플로와 long 합산 오버플로를 모두 차단합니다. 100k 기준 2.95 ms.",
      code: `public class Solution {
    public long solveBsMin(int n, int[] times) {
        long minT = Long.MAX_VALUE;
        for (int t : times) {
            if (t < minT) {
                minT = t;
            }
        }
        long lo = 1L;
        long hi = minT * n;
        long ans = hi;

        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long processed = 0;
            for (int t : times) {
                processed += mid / t;
                if (processed >= n) {
                    break;
                }
            }
            if (processed >= n) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }
}`,
    },
    {
      id: "java-bs-max",
      language: "java",
      approachId: "approach-2-bs-max",
      label: "Approach 2 · maxT 상한 비교군",
      complexity: "O(M log(maxT · n)) time / O(1) space",
      notes:
        "maxT * n 상한 버전(100k 기준 3.37 ms). 동일하게 long 캐스팅과 조기 break가 필수입니다.",
      code: `public class Solution {
    public long solveBsMax(int n, int[] times) {
        long maxT = 0;
        for (int t : times) {
            if (t > maxT) {
                maxT = t;
            }
        }
        long lo = 1L;
        long hi = maxT * n;
        long ans = hi;

        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long processed = 0;
            for (int t : times) {
                processed += mid / t;
                if (processed >= n) {
                    break;
                }
            }
            if (processed >= n) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }
}`,
    },
    {
      id: "python-bs-min",
      language: "python",
      approachId: "approach-3-bs-min-early",
      label: "Approach 3 · min(times) 상한 + 조기 탈출 (권장)",
      complexity: "O(M log(minT · n)) time / O(1) space",
      notes:
        "Python은 임의 정밀도 정수로 오버플로가 없지만, `processed >= n` 조기 탈출로 불필요한 순회를 줄입니다.",
      code: `def solve_bs_min(n: int, times: list[int]) -> int:
    lo = 1
    hi = min(times) * n
    ans = hi

    while lo <= hi:
        mid = (lo + hi) // 2
        processed = 0
        for t in times:
            processed += mid // t
            if processed >= n:
                break
        if processed >= n:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans`,
    },
    {
      id: "python-bs-max",
      language: "python",
      approachId: "approach-2-bs-max",
      label: "Approach 2 · max(times) 상한 비교군",
      complexity: "O(M log(maxT · n)) time / O(1) space",
      notes:
        "max(times) * n 상한 비교 버전입니다.",
      code: `def solve_bs_max(n: int, times: list[int]) -> int:
    lo = 1
    hi = max(times) * n
    ans = hi

    while lo <= hi:
        mid = (lo + hi) // 2
        processed = 0
        for t in times:
            processed += mid // t
            if processed >= n:
                break
        if processed >= n:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans`,
    },
  ],
  dryRun: {
    title: "Parametric Search(Lower Bound) 구간 축소 추적 (Dry-Run)",
    inputDescription: "n = 6, times = [7, 10]",
    expectedOutput: "28",
    steps: [
      {
        step: 1,
        phase: "초기 범위 설정",
        action: "lo = 1, hi = min(7, 10) × 6 = 42",
        state: "[1, 42], ans = 42",
        note: "가장 빠른 7분 심사관 혼자서도 42분이면 6명 완료",
      },
      {
        step: 2,
        phase: "1회차 (mid=21)",
        action: "21//7 + 21//10 = 3 + 2 = 5 < 6",
        state: "lo = 22, hi = 42",
        note: "불가능 → 오른쪽 절반 탐색",
      },
      {
        step: 3,
        phase: "2회차 (mid=32)",
        action: "32//7 + 32//10 = 4 + 3 = 7 ≥ 6",
        state: "ans = 32, lo = 22, hi = 31",
        note: "가능 → 답 기록 후 왼쪽 절반 탐색",
      },
      {
        step: 4,
        phase: "3회차 (mid=26)",
        action: "26//7 + 26//10 = 3 + 2 = 5 < 6",
        state: "lo = 27, hi = 31",
        note: "불가능 → 오른쪽 탐색",
      },
      {
        step: 5,
        phase: "4회차 (mid=29)",
        action: "29//7 + 29//10 = 4 + 2 = 6 ≥ 6",
        state: "ans = 29, lo = 27, hi = 28",
        note: "가능 → 답 29 갱신 후 더 작은 해 탐색",
      },
      {
        step: 6,
        phase: "5회차 (mid=27)",
        action: "27//7 + 27//10 = 3 + 2 = 5 < 6",
        state: "lo = 28, hi = 28",
        note: "27 불가 → lo = 28",
      },
      {
        step: 7,
        phase: "6회차 (mid=28)",
        action: "28//7 + 28//10 = 4 + 2 = 6 ≥ 6",
        state: "ans = 28, lo = 28, hi = 27 → 종료",
        note: "lo > hi 종료, 최소 시간 28 반환",
      },
    ],
    resultSummary:
      "단 6회의 이분탐색으로 [1, 42] 범위에서 f(T) ≥ 6의 최솟값 28을 정확히 찾아냈습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100000,
      nCompletion: 1000000000,
      nameLength: 18,
      uniqueNames: 100000,
      duplicateEntries: 0,
      missingName: "Java 612924889683 / Py 616971452715",
      description:
        "심사관 M=100,000명(심사 시간 1..10⁹, seed=43238), 대기자 n=1,000,000,000의 최대 스펙 케이스로 64비트 연산과 두 상한 전략(maxT vs minT)을 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 2, expected: "28", status: "PASS", note: "기본 예시" },
          { caseName: "case2_min_n1", n: 2, expected: "100", status: "PASS", note: "n=1 최소 대기자" },
          { caseName: "case3_64bit_max", n: 1, expected: "1000000000000000000", status: "PASS", note: "10¹⁸ 64비트 경계 검증" },
          { caseName: "case4_skewed", n: 2, expected: "1000000000", status: "PASS", note: "[1, 10⁹] 편차 극단 케이스" },
          { caseName: "case5_max_100k_1e9", n: 100000, expected: "612924889683", status: "PASS", note: "M=100k, n=10⁹ 실측 PASS" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_bs_max",
            label: "Approach 2 · maxT × n 상한",
            complexity: "O(M log(maxT · n))",
            runs: 20,
            meanMs: 4.3268,
            medianMs: 3.3725,
            minMs: 2.8297,
            p95Ms: 6.6619,
            maxMs: 10.2048,
            ratioVsBest: "1.14x",
          },
          {
            approachKey: "approach3_bs_min",
            label: "Approach 3 · minT × n 상한 + 조기 탈출",
            complexity: "O(M log(minT · n))",
            runs: 20,
            meanMs: 4.9194,
            medianMs: 2.9494,
            minMs: 2.7764,
            p95Ms: 9.9015,
            maxMs: 13.1762,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Java에서 두 상한 모두 3 ms 안팎으로 매우 빠르며, minT 상한(2.95 ms)이 maxT 상한(3.37 ms)보다 탐색 횟수가 적어 중앙값 기준 1.14배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 2, expected: "28", status: "PASS", note: "기본 예시" },
          { caseName: "case2_min_n1", n: 2, expected: "100", status: "PASS", note: "n=1 최소 대기자" },
          { caseName: "case3_64bit_max", n: 1, expected: "1000000000000000000", status: "PASS", note: "10¹⁸ 64비트 경계 검증" },
          { caseName: "case4_skewed", n: 2, expected: "1000000000", status: "PASS", note: "[1, 10⁹] 편차 케이스" },
          { caseName: "case5_max_100k_1e9", n: 100000, expected: "616971452715", status: "PASS", note: "M=100k, n=10⁹ 실측 PASS" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_bs_max",
            label: "Approach 2 · max(times) × n 상한",
            complexity: "O(M log(maxT · n))",
            runs: 15,
            meanMs: 207.5041,
            medianMs: 207.1513,
            minMs: 203.8958,
            p95Ms: 211.4498,
            maxMs: 212.4053,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "approach3_bs_min",
            label: "Approach 3 · min(times) × n 상한 + 조기 탈출",
            complexity: "O(M log(minT · n))",
            runs: 15,
            meanMs: 212.3266,
            medianMs: 207.4244,
            minMs: 200.4031,
            p95Ms: 220.8908,
            maxMs: 273.4867,
            ratioVsBest: "1.00x",
          },
        ],
        takeaway:
          "균등 난수(1..10⁹) 10만 개에서는 조기 탈출 덕분에 상위 반복 구간(mid ≫ ans)이 수십 루프 만에 끝나므로 bsMax(207.15 ms)와 bsMin(207.42 ms)이 거의 동일한 시간을 보였습니다.",
      },
    ],
    interpretationNotes: [
      "M=100,000 균등 난수에서는 maxT * n으로 시작해도 초반 mid가 매우 커서 조기 `break`로 10만 루프를 거의 돌지 않기 때문에 실제 연산량의 대부분은 정답(≈6.1×10¹¹) 근처의 후반 20여 회 탐색에서 발생합니다.",
      "반면 편차가 큰 입력(예: times = [1, 10⁹, ...])에서는 minT 상한이 30회의 탐색 루프를 절약하고 오버플로 위험도 낮춥니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-overflow-deep",
      title: "64비트 long 합산 오버플로가 실제로 터지는 반례 입력",
      interviewerQuestion:
        "hi를 `long`으로 잡았는데도 결정 함수 `for (int t : times) processed += mid / t;`에서 `if (processed >= n) break;`를 빼면 왜 오답이 날 수 있나요?",
      intent: "64비트 자료형 사용만으로는 부족한 중간 합산 포화(Saturation) 이해도 검증",
      keyPoints: [
        "`times`에 `1`이 100,000개 있고 `n = 10⁹`, `maxT = 10⁹`(예: 마지막 심사관 1명만 `10⁹`)라면 `hi = 10¹⁸`, 첫 `mid = 5×10¹⁷`",
        "조기 `break` 없이 모두 더하면 `processed = 99,999 × 5×10¹⁷ ≈ 5×10²²`가 되어 signed 64-bit `long` 최댓값 `9.22×10¹⁸`을 5,000배 넘게 초과",
        "오버플로로 음수가 되면 `processed >= n`이 false로 판정되어 이분탐색이 오른쪽으로 잘못 분기하는 치명적 버그 발생",
      ],
      answerScript:
        "예를 들어 99,999명의 심사관이 1분, 1명이 10⁹분이고 `maxT * n`으로 상한을 잡으면 첫 `mid`가 `5×10¹⁷`이 됩니다. 조기 `break` 없이 10만 명분을 다 더하면 약 `5×10²²`가 되어 64비트 `long` 상한 `9.22×10¹⁸`마저 오버플로되어 음수로 뒤집힙니다. 따라서 `processed >= n`이 되는 순간 즉시 루프를 빠져나와 합산을 포화시키는 것이 정확성·성능 양쪽에서 필수입니다.",
      tradeoffNote: "만약 `minT * n` 상한까지 함께 적용하면 위 예시에서 `minT = 1`이므로 `hi = 10⁹`가 되어 `mid` 자체가 작아지는 이중 안전장치가 됩니다.",
    },
    {
      id: "fu-2-duplicate-times",
      title: "times 배열 내 중복 값이 많을 때 결정 함수 O(U) 최적화",
      interviewerQuestion:
        "심사관은 100만 명인데 실제 심사 시간 종류(unique values)가 100종류뿐이라면 결정 함수 속도를 어떻게 높일 수 있나요?",
      intent: "데이터 분포 특성을 반영한 빈도 그룹화 최적화 사고 확인",
      keyPoints: [
        "전처리로 `times`의 `(소요시간 t, 심사관 수 count)` 빈도 맵(또는 정렬 후 런-길이 압축)을 O(M)에 생성",
        "이분탐색 결정 루프에서 M명 전체 대신 고유 시간 U개만 순회하며 `(mid / t) * count` 누적 (단 곱셈 오버플로 방어를 위해 `mid / t >= n` 또는 `(mid / t) * count` 대신 `count` 기반 상한 체크 필수)",
        "복잡도가 O(M log R) → O(M + U log R)로 축소",
      ],
      answerScript:
        "고유 심사 시간 종류 U가 심사관 수 M보다 훨씬 적다면, 먼저 `(시간 t, 인원수 count)`로 압축한 뒤 이분탐색에서는 U개만 순회하며 `(mid / t) * count`를 더하면 됩니다. 이때도 곱셈 오버플로를 막기 위해 `long quota = mid / t; if (quota >= (n - processed + count - 1) / count)` 형태로 조기 포화 검사를 넣으면 안전하게 O(M + U log R)로 단축할 수 있습니다.",
      tradeoffNote: "모든 심사 시간 값이 서로 다를 때는 압축 효과가 없으므로 실제 데이터 분포에 따라 적용 여부를 결정합니다.",
    },
    {
      id: "fu-3-tie-breaking-and-assignment",
      title: "마지막 N번째 사람이 어느 심사대에서 끝나는지/각 심사대 배정 인원 구하기",
      interviewerQuestion:
        "최소 전체 시간 `T`를 구한 뒤, '마지막 N번째 사람은 정확히 몇 번 심사관에게 배정되는가'까지 구해야 한다면 어떻게 이어서 풀겠습니까?",
      intent: "Parametric Search 후 경계 시각 T에서의 결정적 타이브레이킹 시뮬레이션",
      keyPoints: [
        "`T - 1`분까지 모든 심사관이 처리할 수 있는 확정 인원 `doneBefore = sum((T - 1) / times[i])` 계산",
        "`T`분에 정확히 비는 심사관(`T % times[i] == 0`)을 인덱스 오름차순으로 훑으며 `doneBefore + 1`번째부터 `n`번째까지 차례로 배정",
        "`O(M log R)` 이분탐색 후 `O(M)` 단일 스캔만으로 전체 시뮬레이션 없이 배정 완료",
      ],
      answerScript:
        "최적 시각 `T`를 찾았다면 `T - 1`분까지 이미 심사를 마친 인원 `doneBefore = sum((T - 1) / times[i])`를 먼저 계산합니다. 그다음 아직 남아 있는 `rem = n - doneBefore`명의 사람은 모두 정확히 `T`분에 심사가 끝나는 심사관들, 즉 `T % times[i] == 0`을 만족하는 심사관들에게 앞 번호부터 순서대로 1명씩 배정되므로 `O(M)` 스캔 1회로 N번째 사람의 심사관 번호를 정확히 찾아낼 수 있습니다.",
      tradeoffNote: "이 패턴은 백준 1561(놀이 공원) 등 Parametric Search + 마지막 원소 추적 유형의 정석 마무리 패턴입니다.",
    },
  ],
};
