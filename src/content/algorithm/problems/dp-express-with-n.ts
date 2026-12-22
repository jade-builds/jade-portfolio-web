import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "dp-express-with-n",
  categoryId: "dp",
  title: "N으로 표현",
  level: 3,
  programmersId: "42895",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42895",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (상태 축 뒤집기 → 집합 분할 DP 유도 → 괄호/중복 가지치기)",
    sessionGoal:
      "목표 숫자 `number`를 상태 인덱스로 잡지 않고 'N의 사용 횟수 k(1~8)'를 상태로 뒤집는 역발상을 설명하고, `dp[k-1] op N`만 보면 `(5+5)*(5+5)` 같은 괄호 결합을 놓침을 증명합니다.",
    timeAllocation: [
      { phase: "Step 1. 상태 정의 역발상 & 엣지 도출", minutes: "4 min" },
      { phase: "Step 2. 점화식 dp[i] × dp[k-i] 설계", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "8 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "8 min" },
    ],
    complexityEvolution: "지수 백트래킹 → 집합 분할 DP → 대칭+전역중복제거 DP",
    keyPattern: "집합 기반 분할 DP (사용 횟수 k를 상태로 정의)",
  },
  spec: {
    problemStatement: [
      "숫자 N(1~9)과 목표 정수 number(1~32,000)가 주어질 때, 숫자 N과 사칙연산(+, -, *, /) 및 이어붙이기(예: 55, 555)만을 사용하여 number를 표현할 수 있는 N 사용 횟수의 최솟값을 반환해야 합니다. 단, 8번을 초과해 사용해야 하거나 표현할 수 없는 경우에는 -1을 반환합니다.",
      "나눗셈은 정수 나눗셈으로 처리하여 나머지를 버리며(0으로 나누는 연산은 제외), 괄호 사용 횟수에는 제한이 없습니다. 특히 `N == number`인 경우 1번 사용으로 즉시 완성되므로 루프 시작 시 `k = 1`에서 바로 1을 반환해야 합니다.",
      "값의 범위가 괄호 연산 중간 과정에서 32,000을 훌쩍 넘거나 음수가 될 수 있으므로, `dp[target]` 형태 대신 'N을 정확히 k번 사용해 만들 수 있는 모든 숫자의 집합 `dp[k]`'로 상태를 정의하고 `dp[i]`와 `dp[k - i]`의 모든 쌍을 사칙연산으로 결합해야 합니다.",
    ],
    sampleCases: [
      {
        input: "N = 5, number = 12",
        output: "4",
        explanation: "(55 + 5) / 5 = 12 처럼 5를 4번 사용해 표현할 수 있습니다.",
      },
      {
        input: "N = 2, number = 11",
        output: "3",
        explanation: "22 / 2 = 11 로 2를 3번 사용해 표현합니다.",
      },
    ],
    summary:
      "N을 k번(1≤k≤8) 사용해 만들 수 있는 결과 집합을 dp[k]로 두고 dp[i] × dp[k-i] 사칙연산 분할로 최소 횟수를 찾는 DP 문제입니다.",
    signature: {
      java: "int solve(int N, int number)",
      python: "def solve(N: int, number: int) -> int:",
    },
    inputOutput: {
      input: [
        "N: 사용할 1자리 자연수 (1 ≤ N ≤ 9)",
        "number: 목표로 하는 자연수 (1 ≤ number ≤ 32,000)",
      ],
      output: "number를 표현하는 N의 최소 사용 횟수 (8 초과 시 -1)",
    },
    constraints: [
      {
        label: "사용 횟수 상한",
        value: "최대 8회 (초과 시 -1)",
        implication: "k ≤ 8이므로 dp 테이블의 크기가 고작 8개 집합 → 완전 분할 DP 가능",
      },
      {
        label: "중간 연산 치역",
        value: "음수 및 32,000 초과 중간값 가능",
        implication: "배열 인덱스 대신 HashSet으로 값을 저장해야 하며, 나눗셈 전 제수 != 0 가드 필수",
      },
      {
        label: "Python 나눗셈 주의",
        value: "나머지 버림(0 방향 절삭)",
        implication: "음수 나눗셈 시 Python `a // b`는 내림(-inf 방향)이므로 Java `a / b`와 맞추려면 `int(a / b)` 사용",
      },
    ],
    complexityDeduction: {
      headline: "핵심 통찰: 값 기준 DP 불가 → 횟수 k(1~8) 기준 집합 DP",
      rationale: [
        "k를 1부터 8까지 증가시키며 `dp[k]`에 N을 k번 이어붙인 수(NN..N)를 넣고, `i = 1..k-1`에 대해 `dp[i]`와 `dp[k-i]`를 조합하면 모든 괄호 트리를 빠짐없이 생성합니다.",
        "덧셈·곱셈은 교환법칙이 성립하므로 `i <= k // 2`까지만 순회하고 `a - b, b - a, a / b, b / a`를 함께 처리하면 연산량이 절반으로 줄고, 이미 `dp[1..k-1]`에 나온 값은 전역 `seen` 집합으로 걸러내면 k=7, 8에서의 집합 폭발을 크게 억제할 수 있습니다.",
      ],
    },
    edgeCases: [
      "N == number (예: N=7, number=7): 즉시 1 반환 (k=1에서 dp[1] = {N} 검사)",
      "균형 괄호 결합 필요: N=5, number=100 → (5+5)*(5+5) = 100은 dp[2] × dp[2]에서만 생성되며 dp[3] × dp[1]만 보면 놓침",
      "8회 초과 불가 케이스: N=5, number=31168 → 8까지 탐색 후 -1 반환",
      "0으로 나누기 방어: `a - a = 0`이 집합에 포함되므로 `b != 0`, `a != 0` 체크 누락 시 ArithmeticException / ZeroDivisionError",
    ],
    examples: [
      {
        label: "예시 1 (동일 값)",
        input: "N = 7, number = 7",
        output: "1",
        note: "k=1에서 즉시 반환",
      },
      {
        label: "예시 2 (dp[2] × dp[2] 필수)",
        input: "N = 5, number = 100",
        output: "4",
        note: "(5+5) * (5+5) = 100",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-dfs",
      stepLabel: "Approach 1 · Baseline",
      title: "재귀 DFS 탐색 (현재 누적값 + 사용 횟수)",
      verdict: "baseline",
      timeComplexity: "지수 시간 (가지수 폭발)",
      spaceComplexity: "O(8) 콜스택",
      summary:
        "현재 누적 값과 남은 횟수를 인자로 넘기며 `N`, `NN`, `NNN` 등을 사칙연산으로 이어 붙이는 DFS를 돌립니다.",
      interviewScript:
        "단순하게 현재 값에서 `N`, `NN` 등을 더하고 빼고 곱하고 나누는 DFS를 짜면 구현은 쉬워 보이지만, `dp[2] * dp[2]`처럼 양쪽 모두 괄호로 묶인 부분식을 표현하려면 트리 분할 DFS가 필요하고 동일 값이 중복 탐색되어 지수적으로 느려집니다.",
      pros: ["최소 횟수 갱신 로직이 직관적임"],
      cons: ["선형 DFS는 `(5+5)*(5+5)` 괄호 구조를 누락하며, 트리 DFS는 중복 부분 문제가 심함"],
      snippetLang: "python",
      snippetCode: `# 단순 선형 DFS는 (a op b) * (c op d) 형태를 놓치므로 집합 DP로 전환 필요`,
    },
    {
      id: "approach-2-set-dp",
      stepLabel: "Approach 2 · 1차 개선",
      title: "기본 집합 분할 DP (dp[1..8])",
      verdict: "improved",
      timeComplexity: "O(Σ |dp[i]| · |dp[k-i]|)",
      spaceComplexity: "O(Σ |dp[k]|)",
      summary:
        "k=1부터 8까지 각 `dp[k]`에 N을 k번 이어붙인 수를 넣고, `i=1..k-1`에 대해 `dp[i] × dp[k-i]`의 4칙연산 결과를 모두 삽입합니다.",
      interviewScript:
        "사용 횟수 k를 1부터 8까지 올리면서, k번 사용해 만들 수 있는 모든 숫자를 Set에 담겠습니다. k를 i와 k-i로 쪼개면 두 부분 트리의 모든 사칙연산 조합이 커버됩니다. 다만 교환법칙이 성립하는 `+`, `*` 때문에 `(i, k-i)`와 `(k-i, i)`를 두 번 돌고, 이미 k-1 이하에서 최소 횟수로 만들 수 있던 값까지 `dp[k]`에 다시 쌓여 k=7,8에서 집합 크기가 커집니다.",
      pros: ["모든 괄호 조합을 누락 없이 생성", "코드가 간결하고 명확함"],
      cons: ["대칭 쌍 중복 연산 및 이전 단계 값 재삽입으로 k=8에서 불필요한 연산 증가"],
      snippetLang: "java",
      snippetCode: `for (int k = 1; k <= 8; k++) {
    concat = concat * 10 + N;
    dp.get(k).add(concat);
    for (int i = 1; i < k; i++) {
        for (int a : dp.get(i)) for (int b : dp.get(k - i)) {
            dp.get(k).add(a + b); dp.get(k).add(a - b); dp.get(k).add(a * b);
            if (b != 0) dp.get(k).add(a / b);
        }
    }
    if (dp.get(k).contains(number)) return k;
}`,
    },
    {
      id: "approach-3-pruned-dp",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "대칭 분할(i ≤ k/2) + 전역 중복 제거(seen) DP",
      verdict: "optimal",
      timeComplexity: "O(중복 제거된 부분집합 곱)",
      spaceComplexity: "O(|seen|)",
      summary:
        "1) `i`를 `1..k/2`까지만 순회하고 `-`, `/`만 양방향(`a-b, b-a, a/b, b/a`)을 계산하며, 2) 이미 더 작은 횟수 `1..k-1`에서 등장한 값은 전역 `seen` 집합으로 걸러내 `dp[k]`에는 '최소 횟수가 정확히 k인 새 값'만 남깁니다.",
      interviewScript:
        "어떤 값 x가 이미 `dp[2]`에서 만들어졌다면, 굳이 `dp[5]`에 x를 또 넣어 `dp[5] × dp[3]`을 계산할 필요가 없습니다. 왜냐하면 그 결과는 어차피 `dp[2] × dp[3]`에서 5회 이내로 이미 만들어지기 때문입니다! 따라서 전역 `seen` 집합으로 중복을 제거하고 `i <= k/2` 대칭 최적화까지 적용하면 Java 실측 기준 8.93 ms에서 1.61 ms로 약 5.53배 빨라집니다.",
      pros: [
        "Java 실측 5.53x, Python 1.50x 성능 향상 (불가능한 31,168 탐색 기준)",
        "정답이 나오자마자 즉시 `return k`로 k=8까지 가지 않고 조기 종료",
      ],
      cons: ["전역 seen 집합 하나가 추가로 필요하지만 오히려 전체 메모리 합은 줄어듦"],
      snippetLang: "java",
      snippetCode: `for (int i = 1; i <= k / 2; i++) {
    int j = k - i;
    for (int a : dp.get(i)) for (int b : dp.get(j)) {
        // +, *, a-b, b-a, a/b, b/a 계산 후 number 일치 시 즉시 return k
        // seen.add(v) 성공 시에만 dp[k]에 추가!
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-pruned-dp",
      language: "java",
      approachId: "approach-3-pruned-dp",
      label: "Approach 3 · 대칭 + 전역 중복 제거 DP (권장)",
      complexity: "최악(8회 불가) Java 1.6149 ms",
      notes: "이미 더 적은 횟수로 도달 가능한 값을 seen으로 차단해 조합 폭발을 억제한 코드입니다.",
      code: `import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class Solution {
    public int solve(int N, int number) {
        if (N == number) {
            return 1;
        }
        List<Set<Integer>> dp = new ArrayList<>(9);
        for (int i = 0; i <= 8; i++) {
            dp.add(new HashSet<>());
        }
        Set<Integer> seen = new HashSet<>();
        int concat = 0;
        for (int k = 1; k <= 8; k++) {
            concat = concat * 10 + N;
            if (concat == number) {
                return k;
            }
            Set<Integer> cur = dp.get(k);
            if (seen.add(concat)) {
                cur.add(concat);
            }
            for (int i = 1; i <= k / 2; i++) {
                int j = k - i;
                for (int a : dp.get(i)) {
                    for (int b : dp.get(j)) {
                        int[] vals = {a + b, a * b, a - b, b - a};
                        for (int v : vals) {
                            if (v == number) return k;
                            if (seen.add(v)) cur.add(v);
                        }
                        if (b != 0) {
                            int v = a / b;
                            if (v == number) return k;
                            if (seen.add(v)) cur.add(v);
                        }
                        if (a != 0) {
                            int v = b / a;
                            if (v == number) return k;
                            if (seen.add(v)) cur.add(v);
                        }
                    }
                }
            }
        }
        return -1;
    }
}`,
    },
    {
      id: "java-set-dp",
      language: "java",
      approachId: "approach-2-set-dp",
      label: "Approach 2 · 기본 집합 분할 DP",
      complexity: "최악(8회 불가) Java 8.9279 ms",
      notes: "대칭/seen 최적화 없는 기본 집합 DP 구현입니다.",
      code: `import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class Solution {
    public int solveSetDp(int N, int number) {
        if (N == number) {
            return 1;
        }
        List<Set<Integer>> dp = new ArrayList<>(9);
        for (int i = 0; i <= 8; i++) {
            dp.add(new HashSet<>());
        }
        int concat = 0;
        for (int k = 1; k <= 8; k++) {
            concat = concat * 10 + N;
            dp.get(k).add(concat);
            for (int i = 1; i < k; i++) {
                for (int a : dp.get(i)) {
                    for (int b : dp.get(k - i)) {
                        dp.get(k).add(a + b);
                        dp.get(k).add(a - b);
                        dp.get(k).add(a * b);
                        if (b != 0) {
                            dp.get(k).add(a / b);
                        }
                    }
                }
            }
            if (dp.get(k).contains(number)) {
                return k;
            }
        }
        return -1;
    }
}`,
    },
    {
      id: "python-pruned-dp",
      language: "python",
      approachId: "approach-3-pruned-dp",
      label: "Approach 3 · 대칭 + 전역 중복 제거 DP (권장)",
      complexity: "최악(8회 불가) Python 3.5291 ms",
      notes: "int(a / b)로 0 방향 정수 나눗셈을 유지하고 seen 차집합으로 중복을 차단했습니다.",
      code: `def solve(N: int, number: int) -> int:
    if N == number:
        return 1
    dp: list[set[int]] = [set() for _ in range(9)]
    seen: set[int] = set()
    concat = 0
    for k in range(1, 9):
        concat = concat * 10 + N
        candidates = {concat}
        for i in range(1, k // 2 + 1):
            j = k - i
            for a in dp[i]:
                for b in dp[j]:
                    candidates.add(a + b)
                    candidates.add(a * b)
                    candidates.add(a - b)
                    candidates.add(b - a)
                    if b != 0:
                        candidates.add(int(a / b))
                    if a != 0:
                        candidates.add(int(b / a))
        if number in candidates:
            return k
        dp[k] = candidates - seen
        seen |= dp[k]
    return -1`,
    },
  ],
  dryRun: {
    title: "N=5, number=12 집합 분할 DP 상태 추적 (Dry-Run)",
    inputDescription: "N = 5, number = 12",
    expectedOutput: "4",
    steps: [
      { step: 1, phase: "k = 1", action: "concat = 5", state: "dp[1] = {5}", note: "12 미포함" },
      { step: 2, phase: "k = 2", action: "55 및 dp[1]×dp[1]", state: "dp[2] = {55, 10, 0, 25, 1}", note: "12 미포함" },
      { step: 3, phase: "k = 3", action: "555 및 dp[1]×dp[2]", state: "dp[3] = {555, 60, 50, 275, 11, 15, ...}", note: "55+5=60 포함, 12 미포함" },
      { step: 4, phase: "k = 4", action: "dp[1]×dp[3] 중 60 / 5 = 12 발견!", state: "number(12) ∈ candidates", note: "즉시 return 4" },
    ],
    resultSummary: "k=4 단계에서 (55+5)/5 = 12를 발견해 최소 횟수 4를 반환했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 8,
      nCompletion: 32000,
      nameLength: 0,
      uniqueNames: 9,
      duplicateEntries: 0,
      missingName: "N=5, number=31168 (-1 최악)",
      description:
        "k=8 끝까지 모든 조합을 생성해야 하는 최악 불가 케이스(N=5, number=31168)와 샘플 2종, N==number, dp[2]×dp[2](100), 최대 target=32,000 포함 6개 케이스를 15회 반복 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_sample1", n: 12, expected: "4", status: "PASS", note: "(55+5)/5 = 12 (4회)" },
          { caseName: "case2_sample2", n: 11, expected: "3", status: "PASS", note: "22/2 = 11 (3회)" },
          { caseName: "case3_equal_n", n: 7, expected: "1", status: "PASS", note: "N == number 즉시 1 반환" },
          { caseName: "case4_unreachable", n: 31168, expected: "-1", status: "PASS", note: "8회 초과 불가 케이스 → -1" },
          { caseName: "case5_split_pair", n: 100, expected: "4", status: "PASS", note: "(5+5)*(5+5) = 100 (dp[2]×dp[2] 분할 필수)" },
          { caseName: "case6_max_target", n: 32000, expected: "-1", status: "PASS", note: "최대 target=32,000 탐색" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_set_dp",
            label: "Approach 2 · 기본 집합 분할 DP",
            complexity: "O(Σ|dp[i]|·|dp[k-i]|)",
            runs: 15,
            meanMs: 9.0078,
            medianMs: 8.9279,
            minMs: 2.1308,
            p95Ms: 15.4973,
            maxMs: 15.4973,
            ratioVsBest: "5.53x",
          },
          {
            approachKey: "approach3_pruned_dp",
            label: "Approach 3 · 대칭+전역중복제거 DP",
            complexity: "O(중복 제거 집합 곱)",
            runs: 15,
            meanMs: 1.6611,
            medianMs: 1.6149,
            minMs: 1.5552,
            p95Ms: 2.0897,
            maxMs: 2.0897,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서 대칭 분할 + 전역 seen 중복 제거(1.6149 ms)가 기본 집합 DP(8.9279 ms)보다 5.53배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_sample1", n: 12, expected: "4", status: "PASS", note: "(55+5)/5 = 12 (4회)" },
          { caseName: "case2_sample2", n: 11, expected: "3", status: "PASS", note: "22/2 = 11 (3회)" },
          { caseName: "case3_equal_n", n: 7, expected: "1", status: "PASS", note: "N == number 즉시 1 반환" },
          { caseName: "case4_unreachable", n: 31168, expected: "-1", status: "PASS", note: "8회 초과 불가 케이스 → -1" },
          { caseName: "case5_split_pair", n: 100, expected: "4", status: "PASS", note: "(5+5)*(5+5) = 100 (dp[2]×dp[2] 분할 필수)" },
          { caseName: "case6_max_target", n: 32000, expected: "-1", status: "PASS", note: "최대 target=32,000 탐색" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_set_dp",
            label: "Approach 2 · 기본 집합 분할 DP",
            complexity: "O(Σ|dp[i]|·|dp[k-i]|)",
            runs: 15,
            meanMs: 5.3526,
            medianMs: 5.2882,
            minMs: 5.2447,
            p95Ms: 5.7359,
            maxMs: 5.7359,
            ratioVsBest: "1.50x",
          },
          {
            approachKey: "approach3_pruned_dp",
            label: "Approach 3 · 대칭+전역중복제거 DP",
            complexity: "O(중복 제거 집합 곱)",
            runs: 15,
            meanMs: 3.6027,
            medianMs: 3.5291,
            minMs: 3.5038,
            p95Ms: 3.8956,
            maxMs: 3.8956,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 중복 제거 DP(3.5291 ms)가 기본 집합 DP(5.2882 ms) 대비 1.50배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "seen 필터링으로 이미 k-1 이하에서 생성된 값을 dp[k]에서 제외해도, 그 값에 다른 수를 연산해 k+1 이상을 만드는 경로는 k-1 이하의 집합과의 조합에서 이미 모두 커버되므로 최적성이 100% 보존됩니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-seen-correctness",
      title: "전역 seen 집합으로 dp[k]에서 중복 값을 빼도 정답이 누락되지 않나요?",
      interviewerQuestion:
        "dp[2]에 있던 값 x가 dp[4]에서도 만들어졌을 때 dp[4]에서 x를 지워버리면, k=6에서 dp[4] × dp[2]로 만들 수 있는 값이 빠지지 않을까요?",
      intent: "집합 DP의 단조성(최소 횟수 우선 원칙)을 논리적으로 증명할 수 있는지 검증",
      keyPoints: [
        "x가 dp[2]에 이미 있다는 것은 N을 2번 써서 x를 만들 수 있다는 뜻",
        "따라서 k=6에서 x와 dp[2]의 어떤 값 y를 결합한 `x op y`는 N을 2+2=4번 써서 `dp[4]`에서 이미 만들어짐",
        "결국 더 큰 k에 같은 값 x를 넣는 것은 항상 엄격히 비최적(횟수만 +2 증가)이므로 제거해도 100% 안전",
      ],
      answerScript:
        "전혀 누락되지 않습니다. 어떤 값 x가 `dp[2]`에 이미 등장했다면, 이후 `dp[4]`에서 x를 다시 넣어 `dp[6] = dp[4] op dp[2]`를 만드는 조합은 사실 `dp[2] op dp[2]`로 `dp[4]`에서 이미 더 적은 횟수(4회)로 만들어진 값입니다. 우리가 구하는 것은 '최소 사용 횟수'이므로 모든 값은 가장 처음 등장한 최소 횟수 `dp[k]`에만 남겨두면 충분합니다.",
      tradeoffNote: "이는 BFS에서 처음 방문한 최단 거리의 노드만 큐에 넣고 재방문을 막는 것과 정확히 같은 원리입니다.",
    },
    {
      id: "fu-2-limit-increased",
      title: "사용 횟수 상한이 8이 아니라 12 이상으로 늘어난다면 어떻게 최적화할까요?",
      interviewerQuestion:
        "만약 상한이 8이 아니라 12라면 집합 크기가 기하급수적으로 커질 텐데, 어떤 추가 기법을 적용할 수 있나요?",
      intent: "Meet-in-the-Middle(양방향 탐색) 및 상한 가지치기 아이디어 확인",
      keyPoints: [
        "Meet-in-the-Middle: k ≤ 6까지만 dp[1..6]을 만들고, k > 6인 경우 목표 `number`에서 역연산하거나 `dp[i]`(i≤6)와 `dp[k-i]`를 직접 조합할 때 전체 합집합을 만들지 않고 `target` 존재 여부만 해시 조회!",
        "특히 k=12일 때 dp[6]과 dp[6]의 모든 곱을 Set에 다 저장하지 않고 `a + b == number` 등을 즉석 확인하면 `dp[7..12]` Set 할당 자체를 없앨 수 있음",
      ],
      answerScript:
        "상한이 12라면 `dp[1..6]`까지만 실제로 집합에 저장하고, 7부터 12까지는 결과를 새 집합에 적재하는 대신 Meet-in-the-Middle처럼 `dp[i]`의 원소 a에 대해 `number`를 만들 수 있는 상대 원소 b가 `dp[k-i]`에 있는지 역산(`number - a`, `a - number`, `number / a` 등)으로 O(1) 해시 조회만 수행해 메모리 폭발을 막겠습니다.",
      tradeoffNote: "실제로 본 문제에서도 k=8은 새로 Set을 만들지 않고 목표값 `number`와 일치하는지만 체크해도 충분합니다.",
    },
    {
      id: "fu-3-bfs-shortest-path-alternative",
      title: "사칙연산 집합 DP 대신 최단거리 BFS로 풀면 안 되는 이유",
      interviewerQuestion:
        "최소 사용 횟수를 찾는 문제이니 목표 숫자까지의 BFS로 풀 수 있지 않나요? 왜 BFS가 적합하지 않고 집합 분할 DP를 써야 하나요?",
      intent: "상태 전이 간선이 '사칙연산으로 연결된 두 부분식 결합'임과 BFS 모델의 한계 설명",
      keyPoints: [
        "단순 선형 BFS(`cur + N`, `cur * N` 등)는 `((5+5)*(5+5))`처럼 **괄호로 묶인 두 복합 부분식의 결합**을 표현하지 못함",
        "예: `N=5, number=26`은 `5 * 5 + 5 / 5` (4회) 또는 `(55 - 5) / ...`처럼 두 부분 결과의 결합이 필요해 1회씩 N을 붙이는 상태 전이만으로는 오답",
        "따라서 '사용 횟수 k'를 기준으로 모든 가능한 분할 `(i, k - i)`를 합쳐야 괄호 연산 순서를 빠짐없이 포괄",
      ],
      answerScript:
        "선형 BFS는 이전 값 `x`에 `N` 하나만 연산하는 꼴이라 `(5 + 5) * (5 + 5)`처럼 양쪽 괄호에서 만든 두 중간 결과를 결합하는 경우를 놓칩니다. 따라서 이 문제의 상태는 숫자 자체가 아니라 'N을 정확히 k번 써서 만들 수 있는 값들의 집합 `dp[k]`'로 정의하고, `dp[i]`와 `dp[k-i]`의 카테시안 곱으로 합쳐야 모든 괄호 트리를 누락 없이 탐색할 수 있습니다.",
      tradeoffNote: "또한 `dp[i]`와 `dp[k-i]`를 조합할 때 `i <= k / 2`까지만 돌리고 비대칭 연산(`a - b`, `b - a`, `a / b`, `b / a`)만 양방향 계산하면 중복 조합을 절반으로 줄일 수 있습니다.",
    },
  ],
};
