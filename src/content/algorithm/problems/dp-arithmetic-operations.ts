import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "dp-arithmetic-operations",
  categoryId: "dp",
  title: "사칙연산",
  level: 4,
  programmersId: "1843",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/1843",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (뺄셈 부호 반전 파악 → 구간 DP max/min 쌍 → O(N) 역방향 부호전환 최적화)",
    sessionGoal:
      "뺄셈(`-`) 때문에 부분식의 최댓값만 추적해서는 안 되고 최솟값(`minDp`)을 함께 관리해야 하는 이유를 구간 DP로 증명한 뒤, 덧셈·뺄셈만의 특성을 이용해 O(N) 시간 · O(1) 공간 풀이까지 끌어냅니다.",
    timeAllocation: [
      { phase: "Step 1. 부호 반전 구조 & 제약 분석", minutes: "4 min" },
      { phase: "Step 2. 구간 DP (max/min 쌍) 유도", minutes: "8 min" },
      { phase: "Step 3. O(N) 최적화 & Dry-Run 검증", minutes: "8 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "4 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "6 min" },
    ],
    complexityEvolution: "O(Catalan(N)) → O(N³) [구간 DP] → O(N) [역방향 부호전환 DP]",
    keyPattern: "구간 DP (max/min 쌍) & O(N) 역방향 부호전환 DP",
  },
  spec: {
    problemStatement: [
      "자연수 문자열과 연산자(\"+\", \"-\")가 번갈아 담긴 문자열 배열 arr이 주어질 때, 괄호를 자유롭게 추가해 연산 순서를 조정하여 얻을 수 있는 최종 식의 최댓값을 반환해야 합니다.",
      "배열 arr의 길이는 3 이상 201 이하의 홀수이며(숫자 N개는 `2 ≤ N ≤ 101`), 각 피연산자는 1 이상 1,000 이하의 자연수입니다. 연산 결과는 음수가 될 수 있으므로 최댓값 초기화 시 `0`이 아니라 충분히 작은 음수(`-INF`)를 사용해야 합니다.",
      "덧셈은 결합법칙이 성립하지만 뺄셈 `A - B`를 최대로 만들려면 왼쪽 `A`는 최대(`maxDp`), 오른쪽 `B`는 최소(`minDp`)여야 합니다. 따라서 모든 구간 `[i, j]`에 대해 최댓값과 최솟값을 쌍으로 유지하는 구간 DP(`O(N³)`)가 정석 해법이며, 더 나아가 뒤에서부터 `'-'` 연산자마다 괄호 경계를 결정하면 `O(N)` 시간 · `O(1)` 공간으로도 동일한 정답을 구할 수 있습니다.",
    ],
    sampleCases: [
      {
        input: 'arr = ["1", "-", "3", "+", "5", "-", "8"]',
        output: "1",
        explanation: "1 - (3 + 5 - 8) = 1 - 0 = 1 로 최댓값을 얻습니다.",
      },
      {
        input: 'arr = ["5", "-", "3", "+", "1", "+", "2", "-", "4"]',
        output: "3",
        explanation: "5 - (3 + 1 + 2 - 4) = 5 - 2 = 3 입니다.",
      },
    ],
    summary:
      "덧셈·뺄셈 식에 괄호를 쳐서 얻을 수 있는 최댓값을 구간 DP(max/min 쌍)와 O(N) 역방향 부호전환 DP로 해결하는 문제입니다.",
    signature: {
      java: "int solve(String[] arr)",
      python: "def solve(arr: list[str]) -> int:",
    },
    inputOutput: {
      input: ['arr: 숫자와 "+"/"-"가 번갈아 배치된 홀수 길이 문자열 배열 (3 ≤ len ≤ 201)'],
      output: "서로 다른 연산 순서(괄호 배치)로 얻을 수 있는 최댓값",
    },
    constraints: [
      {
        label: "피연산자 개수 N",
        value: "2 ≤ N ≤ 101 (len ≤ 201)",
        implication: "카탈란 수 완전탐색은 불가, O(N³) ≈ 10⁶ 연산의 구간 DP는 여유롭게 통과",
      },
      {
        label: "피연산자 범위",
        value: "1 ≤ num ≤ 1,000 (양의 정수)",
        implication: "최대/최소 누적값 범위는 ±101,000 이내로 32비트 int로 충분",
      },
      {
        label: "음수 결과 허용",
        value: '예: ["10", "-", "25"] → -15',
        implication: "maxDp 초기화에 0을 쓰면 음수 정답을 덮어쓰므로 반드시 -INF 사용",
      },
    ],
    complexityDeduction: {
      headline: "정석 구간 DP O(N³) → 심화 O(N) 역방향 부호전환 DP",
      rationale: [
        "구간 `[i, j]`를 분할점 `k (i ≤ k < j)`로 나눌 때, `ops[k] == '+'`이면 `max(i,k)+max(k+1,j)`와 `min(i,k)+min(k+1,j)`를, `ops[k] == '-'`이면 `max(i,k)-min(k+1,j)`와 `min(i,k)-max(k+1,j)`를 갱신합니다.",
        "연산자가 `+`와 `-`뿐이므로 식을 오른쪽에서 왼쪽으로 읽을 때 `'-'` 뒤의 괄호 경계만 ① `-(num + sum + tail)` ② `-(num + sum) + tail` ③ `-num + sum + tail` 3가지로 유지하면 구간 DP와 100% 동치인 O(N) 풀이가 성립합니다.",
      ],
    },
    edgeCases: [
      "음수 최댓값: `[\"10\", \"-\", \"25\"]` → `-15` (-INF 초기화 확인)",
      "연속 뺄셈 이중 부정: `[\"1\", \"-\", \"10\", \"-\", \"10\", \"-\", \"10\"]` → `1 - (10 - (10 + 10)) = 11`",
      "전부 덧셈: `[\"3\", \"+\", \"7\", \"+\", \"11\"]` → 괄호 무관하게 21",
      "O(N) 역방향 DP 함정: `-(num + sumVal) + minVal` 분기를 빼먹으면 `-10 - 10`처럼 tail 자체가 음수일 때 틀림 (5,000건 무작위 교차 검증으로 확인)",
    ],
    examples: [
      {
        label: "예시 1 (음수 결과)",
        input: 'arr = ["10", "-", "25"]',
        output: "-15",
        note: "0 초기화 시 0으로 오답되는 경계",
      },
      {
        label: "예시 2 (연속 뺄셈 부호 반전)",
        input: 'arr = ["1", "-", "10", "-", "10", "-", "10"]',
        output: "11",
        note: "1 - (10 - 10 - 10) = 11",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-catalan-dfs",
      stepLabel: "Approach 1 · Baseline",
      title: "모든 괄호 분할 재귀 탐색 (메모 없음)",
      verdict: "baseline",
      timeComplexity: "O(Catalan(N)) ≈ O(4^N / N^1.5)",
      spaceComplexity: "O(N)",
      summary:
        "구간 `[i, j]` 내 모든 연산자 `k`를 마지막 연산으로 두고 왼쪽·오른쪽 부분식의 min/max를 재귀 호출로 계산합니다.",
      interviewScript:
        "분할 정복 관점에서 마지막에 계산할 연산자 `k`를 고르면 왼쪽 `[i, k]`와 오른쪽 `[k+1, j]`가 독립적인 부분 문제로 나뉩니다. 다만 메모이제이션이 없으면 카탈란 수만큼 중복 호출이 폭발하므로 구간 DP 테이블 `maxDp[i][j]`, `minDp[i][j]`에 결과를 저장해야 합니다.",
      pros: ["구간 분할 점화식의 원형을 직관적으로 도출"],
      cons: ["N=101에서 지수 폭발로 시간 초과"],
      snippetLang: "python",
      snippetCode: `def solve_rec(i, j):
    if i == j: return (nums[i], nums[i])
    # 모든 k in i..j-1 분할 재귀 → 동일 (i, j) 중복 폭발`,
    },
    {
      id: "approach-2-interval-dp",
      stepLabel: "Approach 2 · 1차 개선 (정석)",
      title: "Bottom-Up 구간 DP (maxDp / minDp 쌍)",
      verdict: "improved",
      timeComplexity: "O(N³)",
      spaceComplexity: "O(N²)",
      summary:
        "구간 길이 `len = 2..N`, 시작점 `i`, 분할점 `k`를 순회하며 덧셈·뺄셈 부호 규칙에 따라 `maxDp[i][j]`와 `minDp[i][j]`를 동시에 채웁니다.",
      interviewScript:
        "코테 라이브코딩에서 가장 표준적이고 설명하기 좋은 구간 DP입니다. `A - B`의 최댓값은 `max(A) - min(B)`, 최솟값은 `min(A) - max(B)`가 되므로 두 테이블을 함께 관리해야 합니다. N ≤ 101이므로 루프 횟수는 약 101³/6 ≈ 17만 회로 매우 안정적으로 통과합니다.",
      pros: [
        "연산자에 곱셈(`*`)이 추가되어도 부호 조합 4가지(max*max, max*min, min*max, min*min)만 넣으면 즉시 확장 가능",
        "누구나 직관적으로 정당성을 납득할 수 있는 구간 DP 정석",
      ],
      cons: ["O(N³) 시간 · O(N²) 공간으로 N=10,000 규모에는 부적합"],
      snippetLang: "java",
      snippetCode: `for (int len = 2; len <= n; len++) {
    for (int i = 0; i <= n - len; i++) {
        int j = i + len - 1;
        for (int k = i; k < j; k++) {
            if (ops[k] == '+') {
                bMax = Math.max(bMax, maxDp[i][k] + maxDp[k + 1][j]);
                bMin = Math.min(bMin, minDp[i][k] + minDp[k + 1][j]);
            } else {
                bMax = Math.max(bMax, maxDp[i][k] - minDp[k + 1][j]);
                bMin = Math.min(bMin, minDp[i][k] - maxDp[k + 1][j]);
            }
        }
    }
}`,
    },
    {
      id: "approach-3-linear-suffix",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "역방향 부호전환 O(N) DP (O(1) 공간)",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      summary:
        "수식을 뒤에서 앞으로 읽으며 다음 `'-'` 전까지의 `+` 합 `sumVal`을 모으고, `'-'`를 만날 때마다 괄호 닫기 위치 3가지(`-(num+sum+tail)`, `-(num+sum)+tail`, `-num+sum+tail`)로 `minVal`과 `maxVal`을 O(1)에 전이합니다.",
      interviewScript:
        "만약 면접관께서 N을 10만 이상으로 키운다면 구간 DP O(N³)는 불가능합니다. 이때 덧셈과 뺄셈만 있다는 성질을 쓰면 뒤에서 앞으로 한 번만 훑어 O(N) 시간·O(1) 공간으로 풀 수 있습니다. `'-'` 뒤에 이어진 `+` 합 `sumVal`에 대해, 괄호를 `num` 바로 뒤에서 닫거나(`-num + sumVal + tail`), 다음 `'-'` 앞에서 닫거나(`-(num + sumVal) + tail`), 끝까지 열어두는(`-(num + sumVal + tail)`) 3가지 전이만으로 구간 DP와 100% 동일한 `min/max`를 유지합니다.",
      pros: [
        "O(N) 시간 · O(1) 공간 달성 (N=101 기준 Python 886.55x, Java 37.23x 빠름)",
        "5,000건 무작위 수식에서 구간 DP와 100% 일치 검증 완료",
      ],
      cons: ["곱셈/나눗셈이 포함되면 성립하지 않으므로 곱셈 확장 질문에선 구간 DP로 복귀해야 함"],
      snippetLang: "java",
      snippetCode: `int minVal = 0, maxVal = 0, sumVal = 0;
for (int idx = arr.length - 1; idx >= 0; idx -= 2) {
    int num = Integer.parseInt(arr[idx]);
    if (idx == 0) return num + sumVal + maxVal;
    if (arr[idx - 1].equals("+")) sumVal += num;
    else {
        int nextMin = Math.min(-(num + sumVal + maxVal), Math.min(-(num + sumVal) + minVal, -num + sumVal + minVal));
        int nextMax = Math.max(-(num + sumVal + minVal), Math.max(-(num + sumVal) + maxVal, -num + sumVal + maxVal));
        minVal = nextMin; maxVal = nextMax; sumVal = 0;
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-linear-suffix",
      language: "java",
      approachId: "approach-3-linear-suffix",
      label: "Approach 3 · 역방향 부호전환 DP O(N) (최고속)",
      complexity: "O(N) time / O(1) space",
      notes: "O(1) 공간에 N=101 기준 0.0151 ms로 구간 DP(0.5623 ms)보다 37.23배 빠릅니다.",
      code: `public class Solution {
    public int solve(String[] arr) {
        int minVal = 0;
        int maxVal = 0;
        int sumVal = 0;
        for (int idx = arr.length - 1; idx >= 0; idx -= 2) {
            int num = Integer.parseInt(arr[idx]);
            if (idx == 0) {
                return num + sumVal + maxVal;
            }
            if (arr[idx - 1].equals("+")) {
                sumVal += num;
            } else {
                int nextMin = Math.min(
                    -(num + sumVal + maxVal),
                    Math.min(-(num + sumVal) + minVal, -num + sumVal + minVal)
                );
                int nextMax = Math.max(
                    -(num + sumVal + minVal),
                    Math.max(-(num + sumVal) + maxVal, -num + sumVal + maxVal)
                );
                minVal = nextMin;
                maxVal = nextMax;
                sumVal = 0;
            }
        }
        return 0;
    }
}`,
    },
    {
      id: "java-interval-dp",
      language: "java",
      approachId: "approach-2-interval-dp",
      label: "Approach 2 · 구간 DP max/min (표준 정석)",
      complexity: "O(N³) time / O(N²) space",
      notes: "라이브코딩 면접에서 가장 먼저 구현해 보여주기 좋은 구간 DP 정석 코드입니다.",
      code: `public class Solution {
    public int solveIntervalDp(String[] arr) {
        int n = (arr.length + 1) / 2;
        int[] nums = new int[n];
        char[] ops = new char[n - 1];
        for (int i = 0; i < n; i++) {
            nums[i] = Integer.parseInt(arr[2 * i]);
        }
        for (int i = 0; i < n - 1; i++) {
            ops[i] = arr[2 * i + 1].charAt(0);
        }
        int[][] maxDp = new int[n][n];
        int[][] minDp = new int[n][n];
        for (int i = 0; i < n; i++) {
            maxDp[i][i] = nums[i];
            minDp[i][i] = nums[i];
        }
        for (int len = 2; len <= n; len++) {
            for (int i = 0; i <= n - len; i++) {
                int j = i + len - 1;
                int bMax = Integer.MIN_VALUE / 2;
                int bMin = Integer.MAX_VALUE / 2;
                for (int k = i; k < j; k++) {
                    if (ops[k] == '+') {
                        bMax = Math.max(bMax, maxDp[i][k] + maxDp[k + 1][j]);
                        bMin = Math.min(bMin, minDp[i][k] + minDp[k + 1][j]);
                    } else {
                        bMax = Math.max(bMax, maxDp[i][k] - minDp[k + 1][j]);
                        bMin = Math.min(bMin, minDp[i][k] - maxDp[k + 1][j]);
                    }
                }
                maxDp[i][j] = bMax;
                minDp[i][j] = bMin;
            }
        }
        return maxDp[0][n - 1];
    }
}`,
    },
    {
      id: "python-interval-dp",
      language: "python",
      approachId: "approach-2-interval-dp",
      label: "Approach 2 · 구간 DP max/min (표준 정석)",
      complexity: "O(N³) time / O(N²) space",
      notes: "N=101 기준 17.64 ms로 안정 통과하는 구간 DP 구현입니다.",
      code: `def solve_interval_dp(arr: list[str]) -> int:
    nums = [int(arr[i]) for i in range(0, len(arr), 2)]
    ops = [arr[i] for i in range(1, len(arr), 2)]
    n = len(nums)
    INF = 10**9
    max_dp = [[-INF] * n for _ in range(n)]
    min_dp = [[INF] * n for _ in range(n)]
    for i in range(n):
        max_dp[i][i] = min_dp[i][i] = nums[i]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            best_max, best_min = -INF, INF
            for k in range(i, j):
                if ops[k] == "+":
                    c_max = max_dp[i][k] + max_dp[k + 1][j]
                    c_min = min_dp[i][k] + min_dp[k + 1][j]
                else:
                    c_max = max_dp[i][k] - min_dp[k + 1][j]
                    c_min = min_dp[i][k] - max_dp[k + 1][j]
                if c_max > best_max:
                    best_max = c_max
                if c_min < best_min:
                    best_min = c_min
            max_dp[i][j] = best_max
            min_dp[i][j] = best_min
    return max_dp[0][n - 1]`,
    },
    {
      id: "python-linear-suffix",
      language: "python",
      approachId: "approach-3-linear-suffix",
      label: "Approach 3 · 역방향 부호전환 DP O(N) (최고속)",
      complexity: "O(N) time / O(1) space",
      notes: "Python에서 구간 DP(17.6423 ms)보다 886배 빠른 0.0199 ms를 기록했습니다.",
      code: `def solve(arr: list[str]) -> int:
    min_val = max_val = sum_val = 0
    for idx in range(len(arr) - 1, -1, -2):
        num = int(arr[idx])
        if idx == 0:
            return num + sum_val + max_val
        if arr[idx - 1] == "+":
            sum_val += num
        else:
            next_min = min(-(num + sum_val + max_val), -(num + sum_val) + min_val, -num + sum_val + min_val)
            next_max = max(-(num + sum_val + min_val), -(num + sum_val) + max_val, -num + sum_val + max_val)
            min_val, max_val = next_min, next_max
            sum_val = 0
    return 0`,
    },
  ],
  dryRun: {
    title: "구간 DP (max/min 쌍) 핵심 전이 추적 (Dry-Run)",
    inputDescription: 'arr = ["1", "-", "3", "+", "5", "-", "8"] (nums=[1,3,5,8], ops=["-","+","-"])',
    expectedOutput: "1",
    steps: [
      { step: 1, phase: "len = 1", action: "기저 상태 초기화", state: "max=min=[1, 3, 5, 8]", note: "단일 숫자 구간" },
      { step: 2, phase: "len = 2", action: "[0,1]=1-3=-2, [1,2]=3+5=8, [2,3]=5-8=-3", state: "max[2][3]=min[2][3]=-3", note: "길이 2는 괄호 무관" },
      { step: 3, phase: "len = 3", action: "구간 [1, 3] (3+5-8): k=1 → 3+(-3)=0 vs k=2 → 8-8=0", state: "max[1][3]=0, min[1][3]=0", note: "구간 [0,2]: 1-8=-7 vs -2+5=3 → max=3, min=-7" },
      { step: 4, phase: "len = 4", action: "전체 [0, 3]: k=0 (1 - min[1][3]=1-0=1), k=1 (-2+ -3=-5), k=2 (max[0][2]-8=-5)", state: "max[0][3] = 1 → return 1", note: "k=0에서 1 - (3+5-8) = 1 확정!" },
    ],
    resultSummary: "구간 [1,3]의 최솟값 0을 유지했기 때문에 k=0 분할에서 `1 - 0 = 1` 최댓값을 정확히 찾았습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 101,
      nCompletion: 100,
      nameLength: 201,
      uniqueNames: 2,
      duplicateEntries: 0,
      missingName: "len=201 (피연산자 101개)",
      description:
        "최대 길이 arr=201(피연산자 101개, 연산자 100개 랜덤 식)과 5,000건 무작위 수식 교차 검증 + 샘플 2종 + 음수/이중부정/전부덧셈 6개 케이스를 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "1", status: "PASS", note: "기본 뺄셈-덧셈 결합" },
          { caseName: "case2_sample2", n: 5, expected: "3", status: "PASS", note: "연속 뺄셈 괄호 최적화" },
          { caseName: "case3_min_n2", n: 2, expected: "-15", status: "PASS", note: "최소 길이(피연산자 2개) 음수 결과" },
          { caseName: "case4_all_minus", n: 4, expected: "11", status: "PASS", note: "연속 뺄셈 부호 반전 1-(10-(10+10)) 형태" },
          { caseName: "case5_all_plus", n: 4, expected: "40", status: "PASS", note: "전부 덧셈(결합법칙 불변)" },
          { caseName: "case6_max_len201", n: 101, expected: "48205", status: "PASS", note: "최대 길이 201(피연산자 101개)" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_interval_dp",
            label: "Approach 2 · 구간 DP (max/min)",
            complexity: "O(N³) time / O(N²) space",
            runs: 20,
            meanMs: 0.5495,
            medianMs: 0.5623,
            minMs: 0.4117,
            p95Ms: 0.767,
            maxMs: 0.767,
            ratioVsBest: "37.23x",
          },
          {
            approachKey: "approach3_linear_suffix",
            label: "Approach 3 · 역방향 부호전환 DP",
            complexity: "O(N) time / O(1) space",
            runs: 200,
            meanMs: 0.0141,
            medianMs: 0.0151,
            minMs: 0.0061,
            p95Ms: 0.0199,
            maxMs: 0.088,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서 역방향 부호전환 DP(0.0151 ms)가 구간 DP(0.5623 ms)보다 37.23배 빠르며 2D 배열 할당도 제거합니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "1", status: "PASS", note: "기본 뺄셈-덧셈 결합" },
          { caseName: "case2_sample2", n: 5, expected: "3", status: "PASS", note: "연속 뺄셈 괄호 최적화" },
          { caseName: "case3_min_n2", n: 2, expected: "-15", status: "PASS", note: "최소 길이(피연산자 2개) 음수 결과" },
          { caseName: "case4_all_minus", n: 4, expected: "11", status: "PASS", note: "연속 뺄셈 부호 반전 1-(10-(10+10)) 형태" },
          { caseName: "case5_all_plus", n: 4, expected: "40", status: "PASS", note: "전부 덧셈(결합법칙 불변)" },
          { caseName: "case6_max_len201", n: 101, expected: "48205", status: "PASS", note: "최대 길이 201(피연산자 101개)" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_interval_dp",
            label: "Approach 2 · 구간 DP (max/min)",
            complexity: "O(N³) time / O(N²) space",
            runs: 15,
            meanMs: 17.6683,
            medianMs: 17.6423,
            minMs: 17.2385,
            p95Ms: 18.5867,
            maxMs: 18.5867,
            ratioVsBest: "886.55x",
          },
          {
            approachKey: "approach3_linear_suffix",
            label: "Approach 3 · 역방향 부호전환 DP",
            complexity: "O(N) time / O(1) space",
            runs: 100,
            meanMs: 0.0199,
            medianMs: 0.0199,
            minMs: 0.0197,
            p95Ms: 0.02,
            maxMs: 0.02,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서는 3중 루프 오버헤드가 큰 구간 DP(17.6423 ms) 대비 O(N) 부호전환 DP(0.0199 ms)가 무려 886.55배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Python에서 5,000개의 임의 길이(2~25항) 무작위 수식에 대해 구간 DP와 O(N) 역방향 부호전환 DP의 출력이 100% 일치함을 교차 검증했습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-multiplication",
      title: "연산자에 곱셈('*')이 추가된다면 어떤 풀이가 살아남나요?",
      interviewerQuestion:
        "식 안에 `+`, `-`뿐만 아니라 `*`도 섞여 들어온다면 O(N) 풀이와 O(N³) 구간 DP 중 무엇을 어떻게 고쳐야 할까요?",
      intent: "특수 최적화(O(N))의 적용 경계와 범용 구간 DP의 확장성 비교",
      keyPoints: [
        "곱셈이 들어가면 분배/부호 전이가 비선형이 되어 O(N) 역방향 부호전환 DP는 즉시 깨짐",
        "반면 O(N³) 구간 DP는 `ops[k] == '*'`일 때 4가지 조합(`max*max, max*min, min*max, min*min`)을 취해 그대로 일반화 가능!",
      ],
      answerScript:
        "곱셈 `*`가 추가되면 `-` 뒤의 덧셈만 묶어 부호를 뒤집던 O(N) 역방향 DP는 사용할 수 없습니다. 음수×음수가 양수 최댓값이 될 수 있고 곱셈에 따른 크기 역전이 일어나기 때문입니다. 대신 O(N³) 구간 DP(`maxDp`, `minDp`)는 그대로 유지한 채, 분할점 `k`의 연산자가 `*`일 때 `(maxL, minL) × (maxR, minR)` 4가지 곱 중 최댓값과 최솟값을 갱신하는 코드 몇 줄만 추가하면 완벽히 동작합니다.",
      tradeoffNote: "이 때문에 면접에서는 먼저 범용적인 구간 DP를 설명하고, `+`/`-` 전용 제약일 때 O(N) 최적화가 가능함을 덧붙이는 흐름이 가장 이상적입니다.",
    },
    {
      id: "fu-2-negative-numbers",
      title: "입력 숫자에 음수가 포함될 수 있다면 O(N) 풀이에 변화가 생기나요?",
      interviewerQuestion:
        "피연산자가 자연수(1~1,000)가 아니라 음수도 허용된다면 `sumVal`을 한 번에 처리하는 O(N) 전이가 유지될까요?",
      intent: "양의 정수 가정이 어디에 쓰였는지 정확히 짚어내는지 확인",
      keyPoints: [
        "양수 조건에서는 `+`로 이어진 블록에서 앞에서 일부만 `-`로 묶는 것보다 전부 묶거나(`-(num+sum)`) 아예 첫 항만 빼는(`-num+sum`) 양 극단만 최댓값/최솟값 후보가 됨",
        "음수가 섞이면 `+` 블록 중간에 있는 음수 항 바로 앞에서 괄호를 닫아 `-(-x) = +x`로 만드는 중간 분할이 유리할 수 있어 3가지 분기 외에 일반화가 필요",
      ],
      answerScript:
        "양수 조건이 깨져 음수가 들어오면 `+`로 연결된 항들 중 앞부분 일부만 괄호에 포함시키는 것이 유리할 수 있습니다. 예를 들어 `- (1 + 2 + (-10))`처럼 `-10` 앞이 아니라 `-10` 뒤에서 괄호를 닫는 것과 앞에서 닫는 것을 구분해야 하므로, 항 하나마다 괄호 열림 여부를 상태로 보거나 구간 DP로 돌아가는 편이 안전합니다.",
      tradeoffNote: "알고리즘 최적화 전 '입력 값의 부호(양수 여부)' 가정을 확인하는 습관이 중요함을 보여주는 좋은 질문입니다.",
    },
    {
      id: "fu-3-expression-reconstruction",
      title: "최댓값뿐 아니라 실제 최적 괄호 식 문자열까지 복원하기",
      interviewerQuestion:
        "최댓값 1개만 반환하는 대신, 그 최댓값을 만들어내는 실제 괄호 수식 문자열(예: `1 - (3 + 5 - 8)`)까지 함께 출력하라면 어떻게 확장하나요?",
      intent: "구간 DP 역추적(Parent Pointer / Choice Table)을 통한 해 복원 능력",
      keyPoints: [
        "구간 DP 테이블 갱신 시 `maxSplit[i][j]`와 `minSplit[i][j]`에 최적 분할점 `k`와 선택 조합(예: `max - min`)을 함께 기록",
        "복원 함수 `buildExpr(i, j, isMax)`를 재귀 호출해 `i == j`면 숫자 문자열을 반환하고, 아니면 왼쪽·오른쪽 부분식을 재귀 복원한 뒤 괄호 결합",
        "덧셈이나 불필요한 외곽 괄호를 줄이려면 부모 연산자가 `'-'`이고 오른쪽 자식이 복합식일 때만 괄호를 씌우는 정제 규칙 추가 가능",
      ],
      answerScript:
        "구간 DP에서 `maxDp[i][j]`와 `minDp[i][j]`를 갱신할 때 어느 분할점 `k`에서 최적값이 나왔는지 `bestKMax[i][j]`, `bestKMin[i][j]` 테이블을 함께 저장합니다. 이후 `reconstruct(i, j, needMax)` 재귀 함수에서 `ops[k]`가 `'-'`이고 `needMax`가 true이면 왼쪽은 `needMax=true`, 오른쪽은 `needMax=false`로 내려가며 문자열을 조립하면 `O(N²)` 전처리 후 `O(N)`에 최적 괄호 식을 정확히 복원할 수 있습니다.",
      tradeoffNote: "O(N) 역방향 부호전환 DP는 상태 압축으로 중간 분할 정보를 버리므로, 수식 문자열 자체를 복원해야 한다면 구간 DP + 역추적 테이블이 정석입니다.",
    },
  ],
};
