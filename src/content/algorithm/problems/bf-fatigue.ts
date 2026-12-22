import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bf-fatigue",
  categoryId: "exhaustive-search",
  title: "피로도",
  level: 2,
  programmersId: "87946",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/87946",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (탐욕 반례 입증 → 백트래킹 상태 복원 → 비트마스크 DP 도약)",
    sessionGoal:
      "왜 탐욕법(소모량 최소 / 최소 필요 피로도 최대 등)이 실패하는지 반례로 즉시 입증한 뒤, N ≤ 8 제약에서 백트래킹 DFS를 거쳐 중복 부분 상태를 제거하는 비트마스크 DP O(N · 2^N)까지 진화시킵니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 탐욕 반례", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "5 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(N! · N) 순열 시뮬레이션 → O(N!) 가지치기 DFS → O(N · 2^N) 비트마스크 DP",
    keyPattern: "DFS 백트래킹 / 비트마스크 DP (Bitmask DP)",
  },
  spec: {
    problemStatement: [
      "탐험 시작 시점의 초기 피로도 k와, 각 던전의 [최소 필요 피로도, 소모 피로도] 정보가 담긴 2차원 배열 dungeons가 주어집니다. 한 번 탐험한 던전은 다시 입장할 수 없으며, 유저는 원하는 순서대로 던전을 공략해 가능한 한 많은 던전을 탐험하려 합니다.",
      "특정 던전에 들어가려면 현재 남은 피로도가 해당 던전의 '최소 필요 피로도' 이상이어야 합니다. 탐험을 마친 직후에는 현재 피로도에서 해당 던전의 '소모 피로도'만큼 차감됩니다.",
      "초기 피로도 k는 1 이상 5,000 이하이고, 던전 개수 N은 1 이상 8 이하입니다. 각 던전의 소모 피로도는 항상 최소 필요 피로도 이하의 자연수(1~1,000)로 주어질 때, 탐험할 수 있는 최대 던전 수를 구해야 합니다.",
    ],
    sampleCases: [
      {
        input: "k = 80, dungeons = [[80, 20], [50, 40], [30, 10]]",
        output: "3",
        explanation:
          "1번([80,20], 남은 피로도 60) → 3번([30,10], 남은 피로도 50) → 2번([50,40], 남은 피로도 10) 순서로 방문하면 3개 모두 탐험 가능합니다.",
      },
      {
        input: "k = 100, dungeons = [[100, 90], [20, 10], [20, 10], [20, 10]]",
        output: "3",
        explanation:
          "[100, 90]을 먼저 돌면 남은 피로도가 10이 되어 종료되지만, [20, 10] 3개를 먼저 돌면 최대 3개 던전을 탐험할 수 있습니다.",
      },
    ],
    summary:
      "초기 피로도 k와 [최소 필요 피로도, 소모 피로도] 배열 dungeons가 주어질 때, 탐험 가능한 최대 던전 개수를 반환하세요.",
    signature: {
      java: "int solve(int k, int[][] dungeons)",
      python: "def solve(k: int, dungeons: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "k: 초기 피로도 (1 ≤ k ≤ 5,000)",
        "dungeons: 각 행이 [최소 필요 피로도, 소모 피로도]인 2차원 배열 (1 ≤ N ≤ 8)",
      ],
      output: "탐험할 수 있는 최대 던전 수 (0 ~ N)",
    },
    constraints: [
      {
        label: "던전 수 N",
        value: "1 ≤ N ≤ 8",
        implication: "8! = 40,320으로 순열 완전탐색도 가능하며, 비트마스크 DP 시 2^8 × 8 = 2,048 연산으로 더 빠름",
      },
      {
        label: "피로도 조건",
        value: "1 ≤ consume ≤ minRequired ≤ 1,000",
        implication: "탐험마다 피로도가 엄격히 감소(consume ≥ 1)하며 음수가 되지 않음",
      },
      {
        label: "그리디 불가",
        value: "입장 조건(req)과 비용(cost)의 이중 기준",
        implication: "단일 정렬 기준(req 내림차순, cost 오름차순 등) 모두 반례 존재 → 상태 탐색 필수",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: 백트래킹 O(N!) → 비트마스크 DP O(N · 2^N)",
      rationale: [
        "예를 들어 k=100, dungeons=[[100,90], [20,10], [20,10], [20,10]]에서 '필요 피로도 큰 순'으로 [100,90]을 먼저 가면 남은 피로도 10으로 나머지 3개를 모두 못 가 1개에 그치지만, 뒤의 3개를 먼저 가면 3개를 탐험합니다. 반대로 '소모 적은 순' 역시 sample case 1의 [30,10]을 먼저 가면 70→[50,40]→30이 되어 [80,20]을 못 가 2개에 그칩니다.",
        "따라서 모든 순서를 고려해야 하며 N ≤ 8이므로 DFS 백트래킹(8! = 40,320)이 충분히 통과합니다.",
        "여기에 '이미 방문한 던전 집합(mask)이 같다면 순서와 무관하게 남은 피로도가 가장 큰 상태가 지배(dominate)한다'는 DP 성질을 적용하면 O(N · 2^N)(최대 2,048 상태 전이)으로 복잡도를 대폭 낮출 수 있습니다.",
      ],
    },
    edgeCases: [
      "모든 던전의 최소 필요 피로도가 k보다 큰 경우: k=10, [[20, 5]] → 0 반환",
      "필요 피로도와 남은 피로도가 정확히 일치하는 경계: k=20, [[20, 20]] → 입장 가능(>=), 남은 피로도 0, 1 반환",
      "탐욕법 반례 입력: k=100, [[100, 90], [20, 10], [20, 10], [20, 10]] → 3 반환",
    ],
    examples: [
      {
        label: "예시 1 (탐욕 반례)",
        input: "k = 100, dungeons = [[100, 90], [20, 10], [20, 10], [20, 10]]",
        output: "3",
        note: "필요 피로도 큰 [100,90]을 먼저 돌면 1개, 반대로 소모 작은 3개를 먼저 돌면 3개",
      },
      {
        label: "예시 2 (0개 입장)",
        input: "k = 10, dungeons = [[20, 5]]",
        output: "0",
        note: "초기 피로도 부족으로 단 1개도 입장 불가",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-perm",
      stepLabel: "Approach 1 · Baseline",
      title: "전체 순열 생성 후 시뮬레이션 (O(N! · N))",
      verdict: "baseline",
      timeComplexity: "O(N! · N)",
      spaceComplexity: "O(N)",
      summary:
        "던전 방문 순서 N!가지를 모두 나열한 뒤 각 순열마다 앞에서부터 입장 가능 여부를 시뮬레이션해 최대 개수를 구합니다.",
      interviewScript:
        "먼저 N ≤ 8이므로 가능한 순열 8! = 40,320개를 모두 생성해 시뮬레이션하는 기준선을 생각할 수 있습니다. 다만 입장 조건을 어긴 지점 이후의 분기까지 전부 순열로 전개하는 낭비가 있어 백트래킹 가지치기로 개선하겠습니다.",
      pros: [
        "Python itertools.permutations 등으로 매우 짧게 작성 가능",
        "N ≤ 8 제한에서는 약 10 ms 내로 통과",
      ],
      cons: [
        "첫 번째 던전부터 입장 불가여도 (N-1)!개 순열을 모두 시뮬레이션함",
        "Python 실측 9.81 ms로 최적 풀이 대비 63배 느림",
      ],
      snippetLang: "python",
      snippetCode: `from itertools import permutations

best = 0
for order in permutations(dungeons):
    cur, cnt = k, 0
    for req, cost in order:
        if cur >= req:
            cur -= cost
            cnt += 1
        else:
            break
    best = max(best, cnt)`,
    },
    {
      id: "approach-2-dfs",
      stepLabel: "Approach 2 · 1차 개선",
      title: "조건부 가지치기 DFS 백트래킹",
      verdict: "improved",
      timeComplexity: "O(N!) 최악 (가지치기 적용)",
      spaceComplexity: "O(N)",
      summary:
        "현재 남은 피로도가 최소 필요 피로도 이상인 던전으로만 재귀를 뻗고, 이미 전체 N개를 다 돌았으면 즉시 조기 종료(best == N)합니다.",
      interviewScript:
        "재귀 DFS 백트래킹을 쓰면 현재 피로도로 들어갈 수 없는 던전은 애초에 재귀 호출을 하지 않고 차단할 수 있습니다. 또한 최대치인 N에 도달하면 추가 분기를 즉시 중단합니다.",
      pros: [
        "방문 불가 분기를 초기에 차단해 실무적으로 매우 빠름",
        "코드가 직관적이고 상태 복원(visited[i] = false)이 명확함",
      ],
      cons: [
        "같은 던전 집합 {A, B, C}를 A→B→C와 B→A→C로 방문할 때, 이후의 탐색을 중복 수행",
      ],
      snippetLang: "java",
      snippetCode: `void dfs(int curK, int cnt, int[][] dungeons, boolean[] visited) {
    best = Math.max(best, cnt);
    if (best == dungeons.length) return;
    for (int i = 0; i < dungeons.length; i++) {
        if (!visited[i] && curK >= dungeons[i][0]) {
            visited[i] = true;
            dfs(curK - dungeons[i][1], cnt + 1, dungeons, visited);
            visited[i] = false;
        }
    }
}`,
    },
    {
      id: "approach-3-bitmask-dp",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "부분집합 비트마스크 DP (dp[mask] = 최대 잔여 피로도)",
      verdict: "optimal",
      timeComplexity: "O(N · 2^N)",
      spaceComplexity: "O(2^N)",
      summary:
        "방문한 던전 집합을 비트마스크 `mask`로 표현하고 `dp[mask]`에 '해당 집합을 탐험한 뒤 남길 수 있는 최대 피로도'를 기록합니다. 순열 순서와 무관하게 중복 부분 문제를 병합합니다.",
      interviewScript:
        "던전 1, 2, 3을 어떤 순서로 돌았든 결국 중요한 상태는 '지금까지 깬 던전 집합'과 '남은 피로도'뿐입니다. 같은 집합을 돌았을 때 남은 피로도가 더 큰 경로가 항상 유리하므로 `dp[mask] = 최대 잔여 피로도`로 정의하면 N!가 아니라 O(N · 2^N)에 풀 수 있습니다. N=8이면 상태가 256개뿐이라 Python에서도 26.9배 더 빠르게 동작합니다.",
      pros: [
        "중복 순열 상태를 제거해 O(N!) → O(N · 2^N)으로 점근적 개선",
        "N이 15~18 수준으로 커져도 팩토리얼 폭발 없이 확장 가능",
        "실측상 Python에서 DFS 대비 26.9배(0.155 ms vs 4.173 ms), Java에서 2.17배 빠름",
      ],
      cons: [
        "N > 20 이상이면 2^N 공간 한계에 도달(단, 해당 규모면 피로도 범위 기반 DP 고려)",
      ],
      snippetLang: "java",
      snippetCode: `int[] dp = new int[1 << n];
Arrays.fill(dp, -1);
dp[0] = k;
int best = 0;
for (int mask = 0; mask < (1 << n); mask++) {
    if (dp[mask] < 0) continue;
    best = Math.max(best, Integer.bitCount(mask));
    for (int i = 0; i < n; i++) {
        if ((mask & (1 << i)) == 0 && dp[mask] >= dungeons[i][0]) {
            dp[mask | (1 << i)] = Math.max(dp[mask | (1 << i)], dp[mask] - dungeons[i][1]);
        }
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-bitmask-dp",
      language: "java",
      approachId: "approach-3-bitmask-dp",
      label: "Approach 3 · 비트마스크 DP (권장)",
      complexity: "O(N · 2^N) time / O(2^N) space",
      notes: "2^N 크기 int 배열 하나로 팩토리얼 재귀를 대체하며 실측 0.0598 ms를 기록했습니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int solve(int k, int[][] dungeons) {
        int n = dungeons.length;
        int size = 1 << n;
        int[] dp = new int[size];
        Arrays.fill(dp, -1);
        dp[0] = k;

        int best = 0;
        for (int mask = 0; mask < size; mask++) {
            int cur = dp[mask];
            if (cur < 0) continue;
            int cnt = Integer.bitCount(mask);
            if (cnt > best) best = cnt;

            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) == 0 && cur >= dungeons[i][0]) {
                    int nxt = mask | (1 << i);
                    int rem = cur - dungeons[i][1];
                    if (rem > dp[nxt]) dp[nxt] = rem;
                }
            }
        }
        return best;
    }
}`,
    },
    {
      id: "java-dfs",
      language: "java",
      approachId: "approach-2-dfs",
      label: "Approach 2 · 백트래킹 DFS",
      complexity: "O(N!) time / O(N) space",
      notes: "가장 보편적인 완전탐색 구현으로, best == n 도달 시 즉시 탈출하는 가지치기가 적용되었습니다.",
      code: `public class Solution {
    private int best;

    public int solveDfs(int k, int[][] dungeons) {
        best = 0;
        boolean[] visited = new boolean[dungeons.length];
        dfs(k, 0, dungeons, visited);
        return best;
    }

    private void dfs(int curK, int cnt, int[][] dungeons, boolean[] visited) {
        if (cnt > best) best = cnt;
        if (best == dungeons.length) return;
        for (int i = 0; i < dungeons.length; i++) {
            if (!visited[i] && curK >= dungeons[i][0]) {
                visited[i] = true;
                dfs(curK - dungeons[i][1], cnt + 1, dungeons, visited);
                visited[i] = false;
            }
        }
    }
}`,
    },
    {
      id: "python-bitmask-dp",
      language: "python",
      approachId: "approach-3-bitmask-dp",
      label: "Approach 3 · 비트마스크 DP (권장)",
      complexity: "O(N · 2^N) time / O(2^N) space",
      notes: "Python 3.10+ int.bit_count()를 활용해 N=8 최악 케이스를 0.1551 ms에 처리했습니다.",
      code: `def solve(k: int, dungeons: list[list[int]]) -> int:
    n = len(dungeons)
    size = 1 << n
    dp = [-1] * size
    dp[0] = k
    best = 0

    for mask in range(size):
        cur = dp[mask]
        if cur < 0:
            continue
        cnt = mask.bit_count()
        if cnt > best:
            best = cnt
        for i in range(n):
            if not (mask & (1 << i)) and cur >= dungeons[i][0]:
                nxt = mask | (1 << i)
                rem = cur - dungeons[i][1]
                if rem > dp[nxt]:
                    dp[nxt] = rem
    return best`,
    },
    {
      id: "python-dfs",
      language: "python",
      approachId: "approach-2-dfs",
      label: "Approach 2 · 백트래킹 DFS",
      complexity: "O(N!) time / O(N) space",
      notes: "직관적인 재귀 백트래킹 구현입니다.",
      code: `def solve_dfs(k: int, dungeons: list[list[int]]) -> int:
    n = len(dungeons)
    visited = [False] * n
    best = 0

    def dfs(cur_k: int, cnt: int) -> None:
        nonlocal best
        if cnt > best:
            best = cnt
        if best == n:
            return
        for i in range(n):
            if not visited[i] and cur_k >= dungeons[i][0]:
                visited[i] = True
                dfs(cur_k - dungeons[i][1], cnt + 1)
                visited[i] = False

    dfs(k, 0)
    return best`,
    },
  ],
  dryRun: {
    title: "비트마스크 DP 상태 전이 추적 (Dry-Run)",
    inputDescription: "k = 80, dungeons = [[80, 20], [50, 40], [30, 10]]",
    expectedOutput: "3",
    steps: [
      {
        step: 1,
        phase: "mask = 000 (0개)",
        action: "dp[000] = 80에서 0, 1, 2번 모두 입장 가능",
        state: "dp[001]=60, dp[010]=40, dp[100]=70",
        note: "1개 던전 방문 집합의 최대 잔여 피로도 갱신",
      },
      {
        step: 2,
        phase: "mask = 001 (0번)",
        action: "cur = 60 → 1번(req 50), 2번(req 30) 입장 가능",
        state: "dp[011]=20, dp[101]=50",
        note: "0→1이면 남은 피로도 20, 0→2이면 50",
      },
      {
        step: 3,
        phase: "mask = 100 (2번)",
        action: "cur = 70 → 0번(req 80 불가!), 1번(req 50 가능)",
        state: "dp[110]=30",
        note: "순서가 다르면 0번 입장 불가함이 자연스럽게 걸러짐",
      },
      {
        step: 4,
        phase: "mask = 101 (0, 2번)",
        action: "dp[101] = 50 (0→2 경로가 2→0보다 우수) → 1번(req 50) 입장 가능",
        state: "dp[111]=10",
        note: "집합 {0, 1, 2} 모두 클리어 달성",
      },
      {
        step: 5,
        phase: "최종 집계",
        action: "dp[mask] >= 0 중 max bit_count",
        state: "bit_count(111) = 3",
        note: "최대 탐험 던전 수 3 반환",
      },
    ],
    resultSummary: "집합 {0, 2}에 대한 최적 피로도 50을 dp[101]에 유지한 뒤 1번 던전까지 연결해 3을 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 8,
      nCompletion: 40320,
      nameLength: 8,
      uniqueNames: 256,
      duplicateEntries: 0,
      missingName: "7",
      description:
        "최대 제약 N=8 (k=600, 7개까지 탐험 가능한 혼합 던전 및 8개 전부 탐험 가능한 k=5000)에서 순열, 가지치기 DFS, 비트마스크 DP를 비교 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "3", status: "PASS", note: "k=80, 3개 모두 클리어" },
          { caseName: "case2_min_zero", n: 1, expected: "0", status: "PASS", note: "입장 불가 N=1" },
          { caseName: "case4_greedy_trap", n: 4, expected: "3", status: "PASS", note: "탐욕법 반례 케이스" },
          { caseName: "case5_max_n8_partial", n: 8, expected: "7", status: "PASS", note: "N=8 최악 DFS 분기 케이스" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_dfs",
            label: "Approach 2 · 백트래킹 DFS",
            complexity: "O(N!)",
            runs: 20,
            meanMs: 0.1723,
            medianMs: 0.1297,
            minMs: 0.1102,
            p95Ms: 0.3789,
            maxMs: 0.4542,
            ratioVsBest: "2.17x",
          },
          {
            approachKey: "approach3_bitmask_dp",
            label: "Approach 3 · 비트마스크 DP",
            complexity: "O(N · 2^N)",
            runs: 20,
            meanMs: 0.0651,
            medianMs: 0.0598,
            minMs: 0.0585,
            p95Ms: 0.0845,
            maxMs: 0.0856,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java 비트마스크 DP(0.0598 ms)가 백트래킹 DFS(0.1297 ms)보다 2.17배 빠르고 분산도 훨씬 안정적입니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 2,
        measuredRuns: 10,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "3", status: "PASS", note: "기본 3개" },
          { caseName: "case2_min_zero", n: 1, expected: "0", status: "PASS", note: "0개 입장" },
          { caseName: "case3_min_one", n: 1, expected: "1", status: "PASS", note: "k == req 경계" },
          { caseName: "case4_greedy_trap", n: 4, expected: "3", status: "PASS", note: "탐욕 반례" },
          { caseName: "case5_max_n8_partial", n: 8, expected: "7", status: "PASS", note: "N=8 최악 분기" },
          { caseName: "case6_max_n8_full", n: 8, expected: "8", status: "PASS", note: "N=8 전체 통과" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_perm",
            label: "Approach 1 · 전체 순열 시뮬레이션",
            complexity: "O(N! · N)",
            runs: 10,
            meanMs: 10.2684,
            medianMs: 9.8093,
            minMs: 9.7137,
            p95Ms: 12.8077,
            maxMs: 12.8077,
            ratioVsBest: "63.24x",
          },
          {
            approachKey: "approach2_dfs",
            label: "Approach 2 · 백트래킹 DFS",
            complexity: "O(N!)",
            runs: 10,
            meanMs: 4.475,
            medianMs: 4.1725,
            minMs: 3.83,
            p95Ms: 5.6524,
            maxMs: 5.6524,
            ratioVsBest: "26.90x",
          },
          {
            approachKey: "approach3_bitmask_dp",
            label: "Approach 3 · 비트마스크 DP",
            complexity: "O(N · 2^N)",
            runs: 10,
            meanMs: 0.1579,
            medianMs: 0.1551,
            minMs: 0.1547,
            p95Ms: 0.1827,
            maxMs: 0.1827,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서 비트마스크 DP(0.1551 ms)는 DFS(4.1725 ms) 대비 26.90배, itertools.permutations(9.8093 ms) 대비 63.24배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "최대 던전 수가 8이지만 전부 깰 수 없는 경우(정답 7)에는 `best == n` 조기 종료가 동작하지 않아 DFS가 사실상 모든 유효 분기를 탑니다.",
      "이때 중복 순열을 병합하는 비트마스크 DP는 256개의 상태만 선형 순회하므로 Python에서 약 27배의 압도적인 격차를 만들었습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-large-n-greedy",
      title: "N이 1,000개로 늘어나면 어떤 정렬/DP 전략이 가능한가?",
      interviewerQuestion:
        "던전이 8개가 아니라 1,000개이고 k ≤ 10,000이라면 2^N도 불가능합니다. 이때 최적해를 구하는 방법이 있을까요?",
      intent: "Exchange Argument로 던전 정렬 순서(req - cost 내림차순)를 찾고 0-1 배낭 DP로 환원할 수 있는지 평가",
      keyPoints: [
        "두 던전 A(reqA, costA), B(reqB, costB)를 연속 방문할 때 A→B가 유리하려면 B→A보다 요구 초기 피로도가 작거나 같아야 함",
        "A→B 필요 초기 피로도 = max(reqA, costA + reqB), B→A = max(reqB, costB + reqA)",
        "정리하면 `reqA - costA ≥ reqB - costB` 순서(남는 여유분이 큰 순)로 먼저 고려하는 것이 최적(Exchange Argument)! 이후 0-1 Knapsack DP로 O(N · K) 또는 O(N²)에 해결 가능",
      ],
      answerScript:
        "N=1,000이라면 먼저 Exchange Argument로 최적 상대 순서를 유도할 수 있습니다. 어떤 부분집합을 깨기로 결정했다면, 두 던전 A, B를 놓을 때 `req - cost`가 큰 던전을 앞에 배치하는 편이 두 던전을 모두 깰 수 있는 초기 피로도 요구량을 항상 최소화합니다. 따라서 전체 던전을 `(req - cost)` 내림차순으로 정렬한 뒤, 남은 피로도 또는 탐험 개수를 상태로 두는 0-1 Knapsack DP를 돌리면 O(N · k) 또는 O(N²)에 정확히 최적해를 구할 수 있습니다.",
      tradeoffNote: "이 Exchange Argument는 0-1 Knapsack과 스케줄링이 결합된 시니어 면접 단골 심화 주제입니다.",
    },
    {
      id: "fu-2-dp-mask-order",
      title: "비트마스크 DP에서 mask를 0 → 2^N - 1 오름차순으로 순회해도 안전한 이유",
      interviewerQuestion:
        "비트마스크 DP 루프에서 별도 위상정렬이나 bitCount 순 정렬 없이 `mask = 0 .. (1<<N)-1` 순서로만 돌려도 전이가 누락되지 않나요?",
      intent: "비트 연산의 단조성(mask < mask | (1 << i)) 이해 점검",
      keyPoints: [
        "전이 `nxt = mask | (1 << i)`에서 i번째 비트가 0에서 1로 바뀌므로 항상 `nxt > mask` 성립",
        "따라서 작은 `mask`부터 오름차순으로 순회하면 모든 선행 상태가 이미 계산 완료된 상태에서 전이됨",
      ],
      answerScript:
        "아직 방문하지 않은 던전 `i`의 비트를 켜면 `nxt = mask | (1 << i) = mask + 2^i > mask`가 항상 성립합니다. 즉 정수 크기 순서 자체가 부분집합 포함 관계의 완벽한 위상 순서(Topological Order)이므로, `0`부터 `(1 << N) - 1`까지 단순 오름차순 루프만으로 전이 누락 없이 DP가 완성됩니다.",
      tradeoffNote: "만약 방문 해제(되돌아가기) 같은 역방향 전이가 있다면 단순 오름차순은 깨지고 BFS/다익스트라가 필요해집니다.",
    },
    {
      id: "fu-3-early-exit-and-pruning",
      title: "탐색 중 `ans == N` 조기 종료 및 상한 가지치기(Branch & Bound)",
      interviewerQuestion:
        "N ≤ 14 수준까지 커졌을 때 DFS 백트래킹만으로 성능을 극대화하려면 어떤 가지치기(Pruning) 조건을 넣을 수 있나요?",
      intent: "Branch and Bound 기반 탐색 트리 절단 아이디어 확인",
      keyPoints: [
        "`count == N`에 도달하면 더 이상 더 큰 답은 없으므로 플래그를 세워 전체 재귀 즉시 종료",
        "현재 방문 수 `count` + 남은 미방문 중 입장 가능(`curFatigue >= req`)한 던전 수 `possible`의 합이 이미 찾은 `best` 이하라면 해당 분기 즉시 컷",
        "던전을 `(req - cost)` 내림차순으로 정렬해 두면 유리한 경로를 먼저 방문해 `best`를 초기에 높게 끌어올려 가지치기 효율 극대화",
      ],
      answerScript:
        "첫째로 `best == N`에 도달하면 이론상 최대치를 달성한 것이므로 즉시 탐색을 중단합니다. 둘째로 현재 남은 피로도 `cur`에서 남은 미방문 던전 중 `req <= cur`인 개수 `avail`을 세었을 때 `count + avail <= best`이면 이 분기에서는 절대 기존 최적해를 넘을 수 없으므로 재귀를 컷합니다. 여기에 `(req - cost)` 내림차순 정렬을 곁들이면 초기 단계부터 큰 `best`를 확보해 방문 노드 수를 극적으로 줄일 수 있습니다.",
      tradeoffNote: "입력이 적대적일 때는 최악 분기가 여전히 클 수 있으므로 N ≤ 20 이내에서 Branch & Bound가 유효합니다.",
    },
  ],
};
