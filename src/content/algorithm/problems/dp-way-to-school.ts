import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "dp-way-to-school",
  categoryId: "dp",
  title: "등굣길",
  level: 3,
  programmersId: "42898",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42898",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (행·열 좌표 반전 차단 → 웅덩이 차단 전파 → 1D 공간 최적화)",
    sessionGoal:
      "입력 `(m, n)`과 `puddles[x, y]`가 통상적인 `[row][col]`과 반대(가로 m, 세로 n)인 함정을 정확히 정규화하고, 1행/1열 웅덩이 이후 경로가 0으로 막히는 경계 조건을 실수 없이 처리합니다.",
    timeAllocation: [
      { phase: "Step 1. 좌표계 정규화 & 엣지 도출", minutes: "4 min" },
      { phase: "Step 2. 2D 격자 DP → 1D 롤링 DP", minutes: "6 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(2^(M+N)) → O(M·N) space → O(M) space",
    keyPattern: "격자 경로 수 DP + 좌표축 정규화 + 모듈러 연산",
  },
  spec: {
    problemStatement: [
      "가로 길이 m(열 개수), 세로 길이 n(행 개수)인 격자 지도에서 왼쪽 위 집 `(1, 1)`에서 오른쪽 아래 학교 `(m, n)`까지 오른쪽과 아래쪽으로만 이동해 갈 수 있는 최단 경로의 개수를 `1,000,000,007`로 나눈 나머지를 반환해야 합니다.",
      "물웅덩이 목록 puddles는 각 원소가 `[x, y]` 형태로 주어지며(1-indexed), 여기서 `x`는 가로(열, `1 ≤ x ≤ m`), `y`는 세로(행, `1 ≤ y ≤ n`)입니다. 2차원 배열을 `dp[row][col]`로 선언했다면 반드시 `dp[y][x]`로 매핑해야 하며, 정사각형이 아닌 `m ≠ n` 테스트에서 좌표축을 뒤집으면 즉시 `ArrayIndexOutOfBoundsException` 또는 오답이 발생합니다.",
      "덧셈 과정에서는 매 셀마다 `(up + left) % 1_000_000_007`로 모듈러를 취해야 하며(중간값 최대 `2 × 10⁹`로 32비트 int 범위 이내), 물웅덩이 칸은 항상 경로 수를 `0`으로 유지해야 첫 행이나 첫 열에 웅덩이가 있을 때 그 뒤쪽 칸들까지 정확히 0으로 전파됩니다.",
    ],
    sampleCases: [
      {
        input: "m = 4, n = 3, puddles = [[2, 2]]",
        output: "4",
        explanation: "4×3 격자에서 (2, 2) 웅덩이를 피해 (1, 1)에서 (4, 3)으로 가는 최단 경로는 4가지입니다.",
      },
      {
        input: "m = 3, n = 3, puddles = [[2, 1], [1, 2]]",
        output: "0",
        explanation: "집 (1, 1)에서 오른쪽 (2, 1)과 아래쪽 (1, 2)이 모두 웅덩이로 막혀 도달 가능한 경로가 0가지입니다.",
      },
    ],
    summary:
      "m×n 격자에서 물웅덩이를 피해 우·하 이동으로 도달하는 최단 경로 수를 구하며 [x, y]↔[row, col] 좌표 반전과 모듈러가 핵심인 DP 문제입니다.",
    signature: {
      java: "int solve(int m, int n, int[][] puddles)",
      python: "def solve(m: int, n: int, puddles: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "m: 격자의 가로 크기 (열 수, 1 ≤ m ≤ 100)",
        "n: 격자의 세로 크기 (행 수, 1 ≤ n ≤ 100)",
        "puddles: 웅덩이 좌표 [x, y] 목록 (0 ≤ len ≤ 10)",
      ],
      output: "집 (1, 1)에서 학교 (m, n)까지 가는 최단 경로 수 % 1,000,000,007",
    },
    constraints: [
      {
        label: "격자 크기 m, n",
        value: "1 ≤ m, n ≤ 100",
        implication: "총 10,000칸 → O(M·N) DP는 1ms 미만 완료. 비대칭 m≠n에서 행=n, 열=m 매핑 엄수",
      },
      {
        label: "모듈러 상수",
        value: "MOD = 1,000,000,007",
        implication: "up < MOD, left < MOD이므로 up + left < 2×10⁹ < Integer.MAX_VALUE(2.14×10⁹)로 int 오버플로 안전",
      },
      {
        label: "웅덩이 개수",
        value: "0 ≤ len(puddles) ≤ 10",
        implication: "단일 웅덩이 체크는 boolean[n+1][m+1] 또는 Set{(y, x)}로 O(1) 조회 가능",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: 시간 O(M·N), 공간 O(M) (1D 롤링 DP)",
      rationale: [
        "오른쪽과 아래쪽으로만 이동하면 모든 경로의 길이가 `m + n - 2`로 고정되므로 '최단 경로 수'는 곧 '모든 우/하 경로 수'입니다.",
        "현재 행 `r`의 `dp[r][c]`는 위 칸 `dp[r-1][c]`와 왼쪽 칸 `dp[r][c-1]`만 참조하므로 길이 `m+1`짜리 1차원 배열 `dp[c]`로 덮어쓰며 `dp[c] = (dp[c] + dp[c-1]) % MOD`를 수행하면 공간이 O(M)으로 줄어듭니다(단 웅덩이면 `dp[c] = 0`).",
      ],
    },
    edgeCases: [
      "비대칭 격자 좌표 반전: m=5, n=2, puddles=[[3, 1]] → [row=1][col=3] 차단 (m, n 반전 시 IndexError)",
      "첫 행·첫 열 웅덩이: [1, 2]가 웅덩이면 (1, 3), (1, 4)는 모두 0이 되어야 함(초기값을 무작정 1로 채우면 오답)",
      "완전 차단: m=3, n=3, puddles=[[2, 1], [1, 2]] → 출발점 주변이 모두 막혀 0 반환",
      "최소 격자 1×1: m=1, n=1, puddles=[] → 1 반환",
    ],
    examples: [
      {
        label: "예시 1 (비대칭 m≠n)",
        input: "m = 5, n = 2, puddles = [[3, 1]]",
        output: "2",
        note: "열 3, 행 1이 웅덩이 → (1,1)→(1,2) 경로 또는 (1,1)→(2,1)→(2,2) 경로 2개",
      },
      {
        label: "예시 2 (완전 차단)",
        input: "m = 3, n = 3, puddles = [[2, 1], [1, 2]]",
        output: "0",
        note: "집 바로 오른쪽과 아래쪽이 모두 웅덩이",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-memo-dfs",
      stepLabel: "Approach 1 · Baseline",
      title: "Top-Down 메모이제이션 DFS",
      verdict: "baseline",
      timeComplexity: "O(M · N)",
      spaceComplexity: "O(M · N)",
      summary:
        "`(r, c)`에서 학교 `(n, m)`까지 가는 경로 수를 재귀적으로 `dfs(r+1, c) + dfs(r, c+1)`로 구하고 `memo[r][c]`에 캐싱합니다.",
      interviewScript:
        "재귀 함수로 웅덩이·경계 밖이면 0, 도착점이면 1을 반환하고 메모이제이션하면 O(M·N)에 풀 수 있습니다. 하지만 M, N이 커지면 재귀 깊이가 M+N까지 늘어나므로 반복문 2D 또는 1D DP로 바꾸는 것이 실전에서 더 안전합니다.",
      pros: ["기저 조건(웅덩이=0, 목적지=1)을 직관적으로 표현"],
      cons: ["재귀 호출 오버헤드 및 O(M·N) 메모 테이블 필요"],
      snippetLang: "python",
      snippetCode: `def dfs(r, c):
    if r > n or c > m or (r, c) in puddle_set: return 0
    if r == n and c == m: return 1
    if memo[r][c] != -1: return memo[r][c]
    memo[r][c] = (dfs(r + 1, c) + dfs(r, c + 1)) % MOD
    return memo[r][c]`,
    },
    {
      id: "approach-2-2d-dp",
      stepLabel: "Approach 2 · 1차 개선",
      title: "Bottom-Up 2D 격자 DP (1-indexed 패딩)",
      verdict: "improved",
      timeComplexity: "O(M · N)",
      spaceComplexity: "O(M · N)",
      summary:
        "`dp[n+1][m+1]`을 0으로 초기화하고 `dp[1][1] = 1`을 둔 뒤, 웅덩이가 아닌 모든 `(r, c)`에 대해 `dp[r][c] = (dp[r-1][c] + dp[r][c-1]) % MOD`를 채웁니다.",
      interviewScript:
        "0번 행과 0번 열을 패딩으로 비워 두면 r=1이나 c=1 경계에서도 예외 분기 없이 `dp[r-1][c] + dp[r][c-1]`가 그대로 동작합니다. 웅덩이 칸은 아예 0으로 건너뛰므로 첫 행이나 첫 열 웅덩이 뒤쪽의 전파도 자동으로 0으로 막힙니다.",
      pros: ["0번 행/열 패딩으로 경계 분기 제거", "좌표 디버깅이 쉬움"],
      cons: ["O(M·N) 2차원 테이블 할당 필요"],
      snippetLang: "java",
      snippetCode: `dp[1][1] = 1;
for (int r = 1; r <= n; r++) {
    for (int c = 1; c <= m; c++) {
        if ((r == 1 && c == 1) || blocked[r][c]) continue;
        dp[r][c] = (dp[r - 1][c] + dp[r][c - 1]) % MOD;
    }
}`,
    },
    {
      id: "approach-3-1d-dp",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "1D 롤링 배열 DP (O(M) 공간)",
      verdict: "optimal",
      timeComplexity: "O(M · N)",
      spaceComplexity: "O(M)",
      summary:
        "길이 `m + 1`의 1차원 배열 `dp`를 두고 `dp[1] = 1`로 시작한 뒤, 행 `r = 1..n`, 열 `c = 1..m`을 순회하며 웅덩이면 `dp[c] = 0`, 아니면 `dp[c] = (dp[c] + dp[c-1]) % MOD`로 갱신합니다.",
      interviewScript:
        "2D 테이블에서 `dp[r][c]`를 계산할 때 직전 행의 같은 열(`dp[c]`의 기존 값)과 현재 행의 왼쪽 열(`dp[c-1]`의 갱신된 값)만 필요합니다. 따라서 `dp[m+1]` 1차원 배열 하나로 줄이면 Java와 Python 모두 메모리 할당이 줄고 실측 실행 시간도 빨라집니다.",
      pros: [
        "공간복잡도 O(M·N) → O(M)으로 축소 (Java 1.33x, Python 1.08x 빠름)",
        "1차원 배열 내 캐시 지역성 향상",
      ],
      cons: ["웅덩이 칸에서 반드시 `dp[c] = 0`으로 명시적 초기화를 잊지 말아야 함(이전 행 값이 남아있을 수 있음)"],
      snippetLang: "java",
      snippetCode: `int[] dp = new int[m + 1];
dp[1] = 1;
for (int r = 1; r <= n; r++) {
    for (int c = 1; c <= m; c++) {
        if (blocked[r][c]) dp[c] = 0;
        else if (!(r == 1 && c == 1)) dp[c] = (dp[c] + dp[c - 1]) % MOD;
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-1d-dp",
      language: "java",
      approachId: "approach-3-1d-dp",
      label: "Approach 3 · 1D 롤링 DP (권장)",
      complexity: "O(M·N) time / O(M) space",
      notes: "p[1]이 row(y), p[0]이 col(x)임을 명시해 좌표 반전을 방지하고 100×100 기준 0.0746 ms를 기록했습니다.",
      code: `public class Solution {
    private static final int MOD = 1_000_000_007;

    public int solve(int m, int n, int[][] puddles) {
        boolean[][] blocked = new boolean[n + 1][m + 1];
        for (int[] p : puddles) {
            blocked[p[1]][p[0]] = true;
        }
        int[] dp = new int[m + 1];
        dp[1] = 1;
        for (int r = 1; r <= n; r++) {
            for (int c = 1; c <= m; c++) {
                if (blocked[r][c]) {
                    dp[c] = 0;
                } else if (!(r == 1 && c == 1)) {
                    dp[c] = (dp[c] + dp[c - 1]) % MOD;
                }
            }
        }
        return dp[m];
    }
}`,
    },
    {
      id: "java-2d-dp",
      language: "java",
      approachId: "approach-2-2d-dp",
      label: "Approach 2 · 2D 격자 DP",
      complexity: "O(M·N) time / O(M·N) space",
      notes: "직관적인 2차원 패딩 테이블 버전입니다.",
      code: `public class Solution {
    private static final int MOD = 1_000_000_007;

    public int solve2d(int m, int n, int[][] puddles) {
        boolean[][] blocked = new boolean[n + 1][m + 1];
        for (int[] p : puddles) {
            blocked[p[1]][p[0]] = true;
        }
        int[][] dp = new int[n + 1][m + 1];
        dp[1][1] = 1;
        for (int r = 1; r <= n; r++) {
            for (int c = 1; c <= m; c++) {
                if ((r == 1 && c == 1) || blocked[r][c]) {
                    continue;
                }
                dp[r][c] = (dp[r - 1][c] + dp[r][c - 1]) % MOD;
            }
        }
        return dp[n][m];
    }
}`,
    },
    {
      id: "python-1d-dp",
      language: "python",
      approachId: "approach-3-1d-dp",
      label: "Approach 3 · 1D 롤링 DP (권장)",
      complexity: "O(M·N) time / O(M) space",
      notes: "웅덩이 좌표를 (y, x) 튜플 집합으로 정규화해 O(1) 조회로 0.8325 ms를 기록했습니다.",
      code: `def solve(m: int, n: int, puddles: list[list[int]]) -> int:
    MOD = 1_000_000_007
    puddle_set = {(y, x) for x, y in puddles}
    dp = [0] * (m + 1)
    dp[1] = 1
    for r in range(1, n + 1):
        for c in range(1, m + 1):
            if (r, c) in puddle_set:
                dp[c] = 0
            elif not (r == 1 and c == 1):
                dp[c] = (dp[c] + dp[c - 1]) % MOD
    return dp[m]`,
    },
  ],
  dryRun: {
    title: "4×3 격자 1D 롤링 배열 상태 추적 (Dry-Run)",
    inputDescription: "m = 4, n = 3, puddles = [[2, 2]] (row=2, col=2)",
    expectedOutput: "4",
    steps: [
      { step: 1, phase: "r = 1", action: "1행 전체(웅덩이 없음)", state: "dp = [0, 1, 1, 1, 1]", note: "출발점 dp[1]=1에서 오른쪽으로 누적" },
      { step: 2, phase: "r = 2", action: "c=2 웅덩이(dp[2]=0) 처리", state: "dp = [0, 1, 0, 1, 2]", note: "c=1:1, c=2:0, c=3:1+0=1, c=4:1+1=2" },
      { step: 3, phase: "r = 3", action: "3행 누적 계산", state: "dp = [0, 1, 1, 2, 4]", note: "c=1:1, c=2:0+1=1, c=3:1+1=2, c=4:2+2=4" },
      { step: 4, phase: "반환", action: "dp[m] = dp[4]", state: "return 4", note: "총 4가지 경로 확정" },
    ],
    resultSummary: "1차원 길이 5 배열만으로 웅덩이 (2, 2) 우회 경로 수 4를 정확히 산출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100,
      nCompletion: 100,
      nameLength: 0,
      uniqueNames: 5,
      duplicateEntries: 0,
      missingName: "100×100 격자 (웅덩이 5개)",
      description:
        "최대 제약 m=100, n=100(10,000셀, 웅덩이 5개) 격자와 비대칭 5×2, 첫 열 차단 3×4, 완전 차단 3×3, 최소 1×1 등 6개 케이스를 20회 반복 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 12, expected: "4", status: "PASS", note: "기본 4×3 격자, [2,2] 웅덩이" },
          { caseName: "case2_axis_check", n: 10, expected: "2", status: "PASS", note: "비대칭 5×2 격자 첫 행 웅덩이 차단 검증" },
          { caseName: "case3_first_col_block", n: 12, expected: "4", status: "PASS", note: "첫 열 웅덩이 [1,2] 이후 셀 0 유지" },
          { caseName: "case4_fully_blocked", n: 9, expected: "0", status: "PASS", note: "출발점 우·하 모두 막힘 → 0" },
          { caseName: "case5_min_1x1", n: 1, expected: "1", status: "PASS", note: "최소 경계 1×1 격자" },
          { caseName: "case6_max_100x100", n: 10000, expected: "900731860", status: "PASS", note: "최대 제약 100×100 격자 모듈러 검증" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_2d_dp",
            label: "Approach 2 · 2D 격자 DP",
            complexity: "O(M·N) time / O(M·N) space",
            runs: 20,
            meanMs: 0.206,
            medianMs: 0.0991,
            minMs: 0.092,
            p95Ms: 0.3437,
            maxMs: 0.3437,
            ratioVsBest: "1.33x",
          },
          {
            approachKey: "approach3_1d_dp",
            label: "Approach 3 · 1D 롤링 DP",
            complexity: "O(M·N) time / O(M) space",
            runs: 20,
            meanMs: 0.1371,
            medianMs: 0.0746,
            minMs: 0.0728,
            p95Ms: 0.2598,
            maxMs: 0.2598,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서 1D 롤링 DP(0.0746 ms)가 2D DP(0.0991 ms)보다 1.33배 빠르고 공간도 O(M)만 사용합니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 12, expected: "4", status: "PASS", note: "기본 4×3 격자, [2,2] 웅덩이" },
          { caseName: "case2_axis_check", n: 10, expected: "2", status: "PASS", note: "비대칭 5×2 격자 첫 행 웅덩이 차단 검증" },
          { caseName: "case3_first_col_block", n: 12, expected: "4", status: "PASS", note: "첫 열 웅덩이 [1,2] 이후 셀 0 유지" },
          { caseName: "case4_fully_blocked", n: 9, expected: "0", status: "PASS", note: "출발점 우·하 모두 막힘 → 0" },
          { caseName: "case5_min_1x1", n: 1, expected: "1", status: "PASS", note: "최소 경계 1×1 격자" },
          { caseName: "case6_max_100x100", n: 10000, expected: "900731860", status: "PASS", note: "최대 제약 100×100 격자 모듈러 검증" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_2d_dp",
            label: "Approach 2 · 2D 격자 DP",
            complexity: "O(M·N) time / O(M·N) space",
            runs: 20,
            meanMs: 0.8988,
            medianMs: 0.8977,
            minMs: 0.8943,
            p95Ms: 0.9068,
            maxMs: 0.9068,
            ratioVsBest: "1.08x",
          },
          {
            approachKey: "approach3_1d_dp",
            label: "Approach 3 · 1D 롤링 DP",
            complexity: "O(M·N) time / O(M) space",
            runs: 20,
            meanMs: 0.8328,
            medianMs: 0.8325,
            minMs: 0.829,
            p95Ms: 0.8392,
            maxMs: 0.8392,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 1D 롤링 DP(0.8325 ms)가 2D DP(0.8977 ms)보다 1.08배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "m < n인 극단적 직사각형(예: m=10, n=10,000)이라면 길이가 더 짧은 쪽(min(m, n))을 열 방향으로 회전시켜 롤링 배열 크기를 더 줄일 수 있습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-huge-grid-combinatorics",
      title: "격자 크기 M, N이 100,000 × 100,000으로 커지고 웅덩이는 여전히 10개뿐이라면?",
      interviewerQuestion:
        "M, N이 10만으로 커져서 O(M·N) 격자 DP가 불가능하지만 웅덩이 개수 K가 최대 10개라면 어떻게 푸시겠습니까?",
      intent: "조합론(페르마 소정리 모듈러 역원) + 포함배제/웅덩이 기준 DP로의 도약 능력 확인",
      keyPoints: [
        "두 지점 (x1, y1) → (x2, y2) 사이의 장애물 없는 경로 수는 이항계수 C(dx + dy, dx) % MOD로 팩토리얼 전처리 O(M+N) 후 O(1)에 계산 가능",
        "웅덩이 K개(≤10)와 도착점을 좌표순 정렬한 뒤, `ways[i] = C(p_i) - Σ_{j < i} ways[j] * C(p_j → p_i)`로 O(K²) 만에 계산!",
      ],
      answerScript:
        "격자가 10만×10만이면 10¹⁰ 셀을 순회할 수 없지만, 웅덩이 수 K가 작다면 조합론 DP로 O(M + N + K²)에 풀 수 있습니다. 먼저 20만까지 팩토리얼과 페르마 소정리 역원을 전처리해 두면 장애물 없는 경로 수를 O(1)에 구합니다. 그다음 웅덩이들과 도착점을 `(x+y)` 순으로 정렬하고, '다른 웅덩이를 전혀 밟지 않고 i번째 웅덩이에 처음 도달하는 경로 수'를 `전체 경로(시작→i) - Σ(이전 웅덩이 j를 처음 밟고 i로 가는 경로)`로 빼주면 K²=100번의 계산만으로 정답을 구합니다.",
      tradeoffNote: "이것이 백준/AtCoder의 초대형 격자 장애물 경로(Grid 2)의 정석 풀이입니다.",
    },
    {
      id: "fu-2-four-directions",
      title: "상하좌우 4방향 이동이 허용되고 최단 거리 경로 수를 구해야 한다면?",
      interviewerQuestion:
        "오른쪽·아래뿐만 아니라 왼쪽·위 방향 이동도 가능해진다면, 여전히 DP로 최단 경로 수를 구할 수 있나요?",
      intent: "DAG(비순환 유향 그래프) 조건이 깨졌을 때 BFS 최단거리 + 경로 카운팅으로 전환하는 능력 점검",
      keyPoints: [
        "4방향 이동은 사이클이 생기므로 단순 행·열 순회 DP 불가",
        "가중치 1 격자이므로 BFS로 최단 거리 `dist[r][c]`를 구하면서, `dist[nr][nc] == dist[r][c] + 1`일 때 `ways[nr][nc] = (ways[nr][nc] + ways[r][c]) % MOD`로 누적",
      ],
      answerScript:
        "4방향 이동이 허용되면 격자에 사이클이 생겨 위상 정렬 순서(행/열 순회)가 성립하지 않으므로 단순 DP를 쓸 수 없습니다. 대신 최단 경로의 길이가 고정이 아니므로 BFS를 돌리면서 각 셀의 최단 거리 `dist`와 경로 수 `ways`를 함께 관리합니다. 다음 칸을 처음 방문할 때는 `dist`를 갱신하고 `ways`를 그대로 복사하며, 이미 같은 최단 거리(`dist[nr][nc] == dist[r][c] + 1`)로 재도달한 경우에는 큐에 다시 넣지 않고 `ways`만 모듈러 덧셈으로 누적하면 O(M·N)에 풀 수 있습니다.",
      tradeoffNote: "가중치가 서로 다른 간선이라면 BFS 대신 Dijkstra 최단거리 DAG 위에서 동일하게 `ways`를 누적합니다.",
    },
    {
      id: "fu-3-coordinate-swap-and-mod",
      title: "행·열 좌표 반전(`puddles = [x, y]`)과 매 스텝 모듈러 연산의 필요성",
      interviewerQuestion:
        "이 문제에서 가장 잦은 실수 2가지인 'puddles 좌표 순서'와 '모듈러 연산 타이밍'을 놓치면 어떤 증상이 발생하나요?",
      intent: "실전 구현 함정(x/y 축 혼동 및 중간 덧셈 오버플로) 방어 점검",
      keyPoints: [
        "문제 명세가 `(열 m, 행 n)` 순서이므로 `puddles`의 `[x, y]`를 2차원 배열 `dp[y][x]`(row=y, col=x)로 매핑해야 하며, 반대로 쓰면 비대칭 격자(`m ≠ n`)에서 `ArrayIndexOutOfBounds` 또는 오답 발생",
        "덧셈 결과를 마지막에만 `% 1_000_000_007`로 나누면 격자 경로 수가 기하급수적으로 커져 `2^63`을 넘어 `long`마저 오버플로",
        "두 값 `a, b < MOD`를 더할 때 `a + b`는 최대 `2 * MOD - 2 < 2^31`이므로 `int`로도 오버플로 없이 `(a + b) % MOD` 안전",
      ],
      answerScript:
        "첫째로 문제의 `m`이 가로(열), `n`이 세로(행)이고 `puddles`도 `[열, 행]`으로 주어지므로 코드 최상단에서 `blocked[y][x] = true`처럼 행·열을 명시적으로 주석과 함께 정규화해야 합니다. 둘째로 격자 경로 수는 `C(200, 100) ≈ 9 × 10^58`에 달해 마지막에 한 번만 나누면 `long`도 오버플로되므로 반드시 매 덧셈마다 `% 1_000_000_007`을 적용해야 합니다.",
      tradeoffNote: "Java에서 `%` 연산을 피하고 싶다면 `int sum = left + up; if (sum >= MOD) sum -= MOD;` 분기로 대체해 나눗셈 명령어를 줄일 수 있습니다.",
    },
  ],
};
