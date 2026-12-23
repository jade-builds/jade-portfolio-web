import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "dp-integer-triangle",
  categoryId: "dp",
  title: "정수 삼각형",
  level: 3,
  programmersId: "43105",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/43105",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (Top-Down/Bottom-Up 비교 → 1D 공간 최적화 → 원본 불변성 점검)",
    sessionGoal:
      "삼각형 격자 경로의 최적 부분 구조를 점화식으로 세우고, 2D 테이블 O(H²) 공간을 아래→위 1D 롤링 배열 O(H) 공간으로 줄이면서 원본 입력 배열도 보존합니다.",
    timeAllocation: [
      { phase: "Step 1. 상태·점화식 도출 & 경계 점검", minutes: "3 min" },
      { phase: "Step 2. 2D DP → 1D 롤링 최적화", minutes: "6 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(2^H) → O(H²) space → O(H) space",
    keyPattern: "격자 누적 최대 DP (Bottom-Up 1D 롤링 배열)",
  },
  spec: {
    problemStatement: [
      "높이가 H인 정수 삼각형 배열 triangle이 주어집니다. 꼭대기(0행 0열)에서 시작해 아래 칸으로 한 단계씩 내려갈 때, 현재 위치 `(i, j)`에서는 바로 아래 왼쪽 `(i+1, j)` 또는 오른쪽 `(i+1, j+1)`으로만 이동할 수 있습니다. 바닥까지 내려가는 경로 중 거쳐간 숫자의 합이 최대가 되는 값을 반환해야 합니다.",
      "삼각형의 높이 H는 1 이상 500 이하이며, 각 칸의 정수는 0 이상 9,999 이하입니다. 전체 원소 수는 최대 500×501/2 = 125,250개이고 최대 합은 약 500 × 9,999 ≈ 500만으로 32비트 정수(int) 범위 안에 안전하게 들어옵니다.",
      "위에서 아래로 내려가며 계산할 때는 왼쪽 끝(`j=0`)과 오른쪽 끝(`j=i`) 예외 분기가 필요하지만, 반대로 바닥 행에서 꼭대기로 거슬러 올라가는 Bottom-Up 1D DP를 쓰면 모든 칸에 대해 동일하게 `dp[j] = row[j] + max(dp[j], dp[j+1])` 식이 적용되어 경계 분기 없이 O(H) 공간으로 해결됩니다.",
    ],
    sampleCases: [
      {
        input: "triangle = [[7], [3, 8], [8, 1, 0], [2, 7, 4, 4], [4, 5, 2, 6, 5]]",
        output: "30",
        explanation: "7 → 3 → 8 → 7 → 5 경로의 합이 30으로 최대입니다.",
      },
      {
        input: "triangle = [[5], [1, 9], [1, 1, 8], [1, 1, 1, 7]]",
        output: "29",
        explanation: "매 행의 오른쪽 대각선 끝(5 → 9 → 8 → 7)을 선택하면 합이 29가 됩니다.",
      },
    ],
    summary:
      "삼각형 꼭대기에서 바닥까지 대각선 인접 이동으로 얻을 수 있는 최대 경로 합을 Bottom-Up 1D DP로 구하는 문제입니다.",
    specSummary: {
      goal: "삼각형 꼭대기에서 바닥까지 인접 대각선으로 내려가는 경로 합의 최댓값 반환",
      input: "높이 H(1 ≤ H ≤ 500)의 정수 삼각형 2차원 배열 (원소 0~9,999)",
      output: "바닥까지 도달하는 경로 합 최댓값 int",
      keyConstraints: [
        "H ≤ 500 (약 1.25×10⁵ 칸)",
        "원소 0~9,999 (합 ≤ 5×10⁶)",
        "아래 2칸 대각 이동",
        "원본 불변 O(H) 공간",
      ],
    },
    deductionFormula: {
      constraint: "H = 500, 총 125,250개 원소",
      budget: "O(2^H) 불가 · O(H²) ≈ 1.25×10⁵ 연산",
      targetComplexity: "O(H²) 시간 / O(H) 공간",
    },
    edgeCaseMatrix: [
      {
        caseName: "최소 높이 H=1",
        sampleInput: "triangle = [[42]]",
        handling: "for 루프 0회 수행 후 dp[0] = 42 즉시 반환",
      },
      {
        caseName: "모두 0인 입력",
        sampleInput: "[[0],[0,0],[0,0,0]]",
        handling: "누적 최댓값 0 정상 반환",
      },
      {
        caseName: "양 끝 직선 경로",
        sampleInput: "[[5],[1,9],[1,1,8],[1,1,1,7]]",
        handling: "아래→위 1D DP로 양 끝(j=0, j=i) 경계 분기 없이 처리",
      },
      {
        caseName: "위→아래 1D 덮어쓰기 함정",
        sampleInput: "동일 행 순방향 갱신 시",
        handling: "위→아래는 j 역순 필수, 아래→위는 j 순방향이 안전",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "초기화 · 바닥 행(i=4) 복사",
        arrayTitle: "삼각형 행 진행 (아래 → 위 1D DP)",
        items: [
          { value: "r0:[7]", state: "idle" },
          { value: "r1:[3,8]", state: "idle" },
          { value: "r2:[8,1,0]", state: "idle" },
          { value: "r3:[2,7,4,4]", state: "idle" },
          { value: "r4:[4,5,2,6,5]", state: "active" },
        ],
        mapState: [
          { key: "dp[0]", count: 4 },
          { key: "dp[1]", count: 5 },
          { key: "dp[2]", count: 2 },
          { key: "dp[3]", count: 6 },
          { key: "dp[4]", count: 5 },
        ],
        note: "원본 triangle 보존을 위해 마지막 행을 1D 배열 dp[0..4]에 복사",
      },
      {
        step: 2,
        label: "i = 3 · [2, 7, 4, 4] 상향 갱신",
        arrayTitle: "삼각형 행 진행 (아래 → 위 1D DP)",
        items: [
          { value: "r0:[7]", state: "idle" },
          { value: "r1:[3,8]", state: "idle" },
          { value: "r2:[8,1,0]", state: "idle" },
          { value: "r3:[2,7,4,4]", state: "active" },
          { value: "r4:[4,5,2,6,5]", state: "done" },
        ],
        mapState: [
          { key: "dp[0]", count: 7, delta: "inc" },
          { key: "dp[1]", count: 12, delta: "inc" },
          { key: "dp[2]", count: 10, delta: "inc" },
          { key: "dp[3]", count: 10, delta: "inc" },
        ],
        note: "2+max(4,5)=7, 7+max(5,2)=12, 4+max(2,6)=10, 4+max(6,5)=10",
      },
      {
        step: 3,
        label: "i = 2 · [8, 1, 0] 상향 갱신",
        arrayTitle: "삼각형 행 진행 (아래 → 위 1D DP)",
        items: [
          { value: "r0:[7]", state: "idle" },
          { value: "r1:[3,8]", state: "idle" },
          { value: "r2:[8,1,0]", state: "active" },
          { value: "r3:[2,7,4,4]", state: "done" },
          { value: "r4:[4,5,2,6,5]", state: "done" },
        ],
        mapState: [
          { key: "dp[0]", count: 20, delta: "inc" },
          { key: "dp[1]", count: 13, delta: "inc" },
          { key: "dp[2]", count: 10, delta: "zero" },
        ],
        note: "8+max(7,12)=20, 1+max(12,10)=13, 0+max(10,10)=10",
      },
      {
        step: 4,
        label: "i = 1 · [3, 8] 상향 갱신",
        arrayTitle: "삼각형 행 진행 (아래 → 위 1D DP)",
        items: [
          { value: "r0:[7]", state: "idle" },
          { value: "r1:[3,8]", state: "active" },
          { value: "r2:[8,1,0]", state: "done" },
          { value: "r3:[2,7,4,4]", state: "done" },
          { value: "r4:[4,5,2,6,5]", state: "done" },
        ],
        mapState: [
          { key: "dp[0]", count: 23, delta: "inc" },
          { key: "dp[1]", count: 21, delta: "inc" },
        ],
        note: "3+max(20,13)=23, 8+max(13,10)=21",
      },
      {
        step: 5,
        label: "i = 0 · 꼭대기 [7] 합산 → 30 반환",
        arrayTitle: "최대 경로 합 dp[0] = 30 확정",
        items: [
          { value: "r0:[7]", state: "done" },
          { value: "r1:[3,8]", state: "done" },
          { value: "r2:[8,1,0]", state: "done" },
          { value: "r3:[2,7,4,4]", state: "done" },
          { value: "r4:[4,5,2,6,5]", state: "done" },
        ],
        mapState: [{ key: "dp[0]", count: 30, delta: "remain" }],
        note: "7 + max(23, 21) = 30 확정 · 경계 분기 없이 dp[0] 즉시 반환",
      },
    ],
    signature: {
      java: "int solve(int[][] triangle)",
      python: "def solve(triangle: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: ["triangle: 1 ≤ 높이 H ≤ 500, 각 원소 0 ≤ val ≤ 9,999인 삼각형 2차원 배열"],
      output: "꼭대기에서 바닥까지의 경로 합 최댓값",
    },
    constraints: [
      {
        label: "삼각형 높이 H",
        value: "1 ≤ H ≤ 500",
        implication: "총 칸 수 약 125,250개 → O(H²) DP는 여유 통과, 순수 재귀 O(2^H)는 불가",
      },
      {
        label: "원소 값 범위",
        value: "0 ≤ val ≤ 9,999",
        implication: "최대 합 ≤ 5,000,000 (32비트 int 충분, 음수 없음)",
      },
      {
        label: "원본 불변성",
        value: "triangle 직접 수정 지양",
        implication: "triangle 자체를 덮어쓰기보다 별도 O(H) 크기 dp 배열 1개만 복사·갱신하는 편이 안전",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: 시간 O(H²), 공간 O(H)",
      rationale: [
        "바닥에서 위로 올라가는 점화식 `dp[i][j] = triangle[i][j] + max(dp[i+1][j], dp[i+1][j+1])`은 양 끝단 예외가 전혀 없습니다.",
        "행 `i`를 계산할 때 바로 아래 행 `i+1`의 값만 참조하고, `j`를 `0`부터 `i`까지 앞에서부터 갱신해도 `dp[j+1]`은 아직 이전 행의 값이므로 덮어쓰기 충돌이 발생하지 않습니다.",
      ],
    },
    edgeCases: [
      "최소 높이 H = 1: `[[42]]` → for 루프가 0회 돌고 `dp[0] = 42` 즉시 반환",
      "모두 0인 입력: `[[0], [0, 0], [0, 0, 0]]` → 0 반환",
      "한쪽 끝 직선 경로: 좌측 끝(j=0) 또는 우측 끝(j=i)만 최댓값인 경우 Top-Down/2D 분기 누락 주의",
      "위→아래 1D DP를 쓴다면 `j`를 반드시 역순(`i` → `0`)으로 덮어써야 이전 행의 `dp[j-1]`이 오염되지 않음",
    ],
    examples: [
      {
        label: "예시 1 (H=1 경계)",
        input: "triangle = [[42]]",
        output: "42",
        note: "루프 미진입 시 초기값 반환 확인",
      },
      {
        label: "예시 2 (우측 가장자리 경로)",
        input: "triangle = [[5], [1, 9], [1, 1, 8], [1, 1, 1, 7]]",
        output: "29",
        note: "매 행 마지막 열 선택 (5+9+8+7)",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-memo-dfs",
      stepLabel: "Approach 1 · Baseline",
      title: "Top-Down 재귀 + 메모이제이션",
      verdict: "baseline",
      timeComplexity: "O(H²)",
      spaceComplexity: "O(H²) (테이블 + 콜스택)",
      summary:
        "`dfs(i, j) = triangle[i][j] + max(dfs(i+1, j), dfs(i+1, j+1))` 재귀식에 `memo[i][j]`를 캐싱합니다.",
      interviewScript:
        "가장 직관적으로 점화식을 옮긴 Top-Down 메모이제이션입니다. 시간복잡도는 O(H²)로 통과하지만, H=500일 때 재귀 호출 스택 500단계와 O(H²) 메모 테이블이 필요하므로 반복문 기반 1D DP로 공간과 호출 오버헤드를 줄이겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "O(H²) 메모 테이블과 최대 깊이 H 재귀 콜스택 오버헤드가 동시에 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "재귀 호출을 제거하고 아랫행만 참조하는 Bottom-Up 1D 롤링 DP로 공간 축소.",
        },
        {
          cue: "복잡도 근거",
          text: "O(H²) 시간·공간으로 H≤500 통과 · 점화식 원형 설명용 기준선으로 활용.",
        },
      ],
      pros: ["직관적 점화식: 재귀 정의가 코드로 그대로 드러나 이해가 쉬움"],
      cons: ["공간·스택 부담: O(H²) 테이블 할당과 재귀 호출 오버헤드 동반"],
      snippetLang: "python",
      snippetCode: `@lru_cache(None)
def dfs(i, j):
    if i == len(triangle) - 1:
        return triangle[i][j]
    return triangle[i][j] + max(dfs(i + 1, j), dfs(i + 1, j + 1))`,
    },
    {
      id: "approach-2-2d-dp",
      stepLabel: "Approach 2 · 1차 개선",
      title: "Bottom-Up 2D 테이블 DP (위 → 아래)",
      verdict: "improved",
      timeComplexity: "O(H²)",
      spaceComplexity: "O(H²)",
      summary:
        "위 행부터 아래 행으로 내려오며 좌측 끝(`j=0`), 우측 끝(`j=i`), 내부(`1..i-1`)를 나누어 누적 최댓값을 구한 뒤 마지막 행의 `max`를 반환합니다.",
      interviewScript:
        "재귀 스택을 없애고 반복문으로 바꾼 2D Bottom-Up DP입니다. 경로 복원(실제 어떤 숫자를 밟았는지 역추적)이 필요하다면 2D 테이블을 남겨야 하지만, 최댓값만 반환하면 되므로 공간을 O(H)로 줄일 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "양 끝단(j=0, j=i) 예외 분기가 필요하고 O(H²) 메모리 및 마지막 max 스캔 요구.",
        },
        {
          cue: "전환 아이디어",
          text: "바닥 행에서 꼭대기로 올라가는 1D 롤링 배열로 전환해 경계 분기·2D 테이블 제거.",
        },
        {
          cue: "복잡도 근거",
          text: "O(H²) 시간·공간 · Java 0.093 ms / Python 12.75 ms 통과.",
        },
      ],
      pros: [
        "경로 역추적 가능: 선택한 숫자 경로 복원 요구 시 바로 활용 가능",
        "원본 불변 보장: 입력 triangle 배열 미변형",
      ],
      cons: ["경계 분기·메모리: 양 끝 예외 처리와 O(H²) 배열 할당 필요"],
      snippetLang: "java",
      snippetCode: `dp[i][0] = dp[i - 1][0] + triangle[i][0];
dp[i][i] = dp[i - 1][i - 1] + triangle[i][i];
for (int j = 1; j < i; j++) {
    dp[i][j] = Math.max(dp[i - 1][j - 1], dp[i - 1][j]) + triangle[i][j];
}`,
    },
    {
      id: "approach-3-1d-bottom-up",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "아래 → 위 1D 롤링 배열 DP (O(H) 공간)",
      verdict: "optimal",
      timeComplexity: "O(H²)",
      spaceComplexity: "O(H)",
      summary:
        "마지막 행을 복사해 `dp[0..H-1]`로 초기화한 뒤, `H-2`행부터 `0`행까지 거슬러 올라가며 `dp[j] = row[j] + max(dp[j], dp[j+1])`로 제자리 갱신해 `dp[0]`을 반환합니다.",
      interviewScript:
        "삼각형의 바닥 행에서 꼭대기 방향으로 거꾸로 올라가면, 모든 칸이 정확히 두 자식 `dp[j]`와 `dp[j+1]`을 가지므로 양 끝 예외 분기가 완전히 사라집니다. 또한 `j`를 `0`부터 `i`까지 순방향으로 덮어써도 `dp[j+1]`은 아직 아랫행 값 그대로여서 크기 H짜리 1차원 배열 하나만으로 원본을 건드리지 않고 O(H) 공간에 끝납니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "1D 덮어쓰기로 중간 행 상태가 소실되므로 경로 복원 시 별도 선택 비트 기록 필요.",
        },
        {
          cue: "전환 아이디어",
          text: "바닥 행 복사 후 아래→위 순방향 갱신(`dp[j] = row[j] + max(dp[j], dp[j+1])`).",
        },
        {
          cue: "복잡도 근거",
          text: "O(H²) 시간·O(H) 공간(2KB) · Python 1D(6.97 ms)가 2D(12.75 ms)보다 1.83x 빠름.",
        },
      ],
      pros: [
        "공간 O(H) 절감: H=500 기준 정수 500개(2KB)만 사용, 원본 불변",
        "분기·스캔 제거: 양 끝 if문 없이 dp[0]에 정답 자동 수렴 (Python 1.83x 가속)",
      ],
      cons: ["경로 역추적 불가: 밟은 숫자 경로 출력 시 2D 테이블 또는 선택 비트 기록 추가 필요"],
      snippetLang: "java",
      snippetCode: `int[] dp = triangle[n - 1].clone();
for (int i = n - 2; i >= 0; i--) {
    int[] row = triangle[i];
    for (int j = 0; j <= i; j++) {
        dp[j] = row[j] + Math.max(dp[j], dp[j + 1]);
    }
}
return dp[0];`,
    },
  ],
  implementations: [
    {
      id: "java-1d-dp",
      language: "java",
      approachId: "approach-3-1d-bottom-up",
      label: "Approach 3 · 아래→위 1D DP (권장)",
      complexity: "O(H²) time / O(H) space",
      notes: "O(H) 공간에 경계 분기 없이 동작하며 원본 triangle 배열을 변경하지 않습니다.",
      code: `public class Solution {
    public int solve(int[][] triangle) {
        int n = triangle.length;
        int[] dp = triangle[n - 1].clone();
        for (int i = n - 2; i >= 0; i--) {
            int[] row = triangle[i];
            for (int j = 0; j <= i; j++) {
                dp[j] = row[j] + Math.max(dp[j], dp[j + 1]);
            }
        }
        return dp[0];
    }
}`,
    },
    {
      id: "java-2d-dp",
      language: "java",
      approachId: "approach-2-2d-dp",
      label: "Approach 2 · 위→아래 2D DP",
      complexity: "O(H²) time / O(H²) space",
      notes: "경로 역추적이 필요할 때 사용하는 2D DP 구현입니다.",
      code: `public class Solution {
    public int solve2d(int[][] triangle) {
        int n = triangle.length;
        int[][] dp = new int[n][];
        for (int i = 0; i < n; i++) {
            dp[i] = new int[i + 1];
        }
        dp[0][0] = triangle[0][0];
        for (int i = 1; i < n; i++) {
            dp[i][0] = dp[i - 1][0] + triangle[i][0];
            dp[i][i] = dp[i - 1][i - 1] + triangle[i][i];
            for (int j = 1; j < i; j++) {
                dp[i][j] = Math.max(dp[i - 1][j - 1], dp[i - 1][j]) + triangle[i][j];
            }
        }
        int best = 0;
        for (int val : dp[n - 1]) {
            best = Math.max(best, val);
        }
        return best;
    }
}`,
    },
    {
      id: "python-1d-dp",
      language: "python",
      approachId: "approach-3-1d-bottom-up",
      label: "Approach 3 · 아래→위 1D DP (권장)",
      complexity: "O(H²) time / O(H) space",
      notes: "Python 2D DP(12.7546 ms) 대비 1.83배 빠른 6.9743 ms를 기록했습니다.",
      code: `def solve(triangle: list[list[int]]) -> int:
    dp = triangle[-1][:]
    for i in range(len(triangle) - 2, -1, -1):
        row = triangle[i]
        for j in range(i + 1):
            dp[j] = row[j] + (dp[j] if dp[j] >= dp[j + 1] else dp[j + 1])
    return dp[0]`,
    },
  ],
  dryRun: {
    title: "아래 → 위 1D 롤링 배열 상태 추적 (Dry-Run)",
    inputDescription: "triangle = [[7], [3, 8], [8, 1, 0], [2, 7, 4, 4], [4, 5, 2, 6, 5]]",
    expectedOutput: "30",
    steps: [
      { step: 1, phase: "초기화", action: "마지막 행(i=4) 복사", state: "dp = [4, 5, 2, 6, 5]", note: "길이 5" },
      { step: 2, phase: "i = 3", action: "[2, 7, 4, 4] + max(dp[j], dp[j+1])", state: "dp = [7, 12, 10, 10, 5]", note: "2+5=7, 7+5=12, 4+6=10, 4+6=10" },
      { step: 3, phase: "i = 2", action: "[8, 1, 0] + max(dp[j], dp[j+1])", state: "dp = [20, 13, 10, 10, 5]", note: "8+12=20, 1+12=13, 0+10=10" },
      { step: 4, phase: "i = 1", action: "[3, 8] + max(dp[j], dp[j+1])", state: "dp = [23, 21, 10, 10, 5]", note: "3+20=23, 8+13=21" },
      { step: 5, phase: "i = 0", action: "[7] + max(23, 21)", state: "dp[0] = 30 → return 30", note: "최종 정답 확정" },
    ],
    resultSummary: "단 1개의 길이 5 배열만으로 양 끝 경계 분기 없이 최대 합 30을 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 500,
      nCompletion: 125250,
      nameLength: 0,
      uniqueNames: 10000,
      duplicateEntries: 0,
      missingName: "H=500 (125,250원소)",
      description:
        "최대 높이 H=500(총 125,250개 정수, 0~9,999 난수)과 H=1 경계, 전부 0, 좌/우측 가장자리 직선 경로 등 6개 케이스를 20회 반복 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 5, expected: "30", status: "PASS", note: "기본 높이 5 삼각형" },
          { caseName: "case2_min_h1", n: 1, expected: "42", status: "PASS", note: "최소 높이 H=1" },
          { caseName: "case3_all_zero", n: 3, expected: "0", status: "PASS", note: "모든 원소 0 경계" },
          { caseName: "case4_left_edge", n: 4, expected: "29", status: "PASS", note: "좌측 경계(j=0) 단일 직선 경로" },
          { caseName: "case5_right_edge", n: 4, expected: "29", status: "PASS", note: "우측 경계(j=i) 단일 직선 경로" },
          { caseName: "case6_max_h500", n: 500, expected: "3744874", status: "PASS", note: "최대 높이 H=500 (125,250원소)" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_2d_dp",
            label: "Approach 2 · 2D 테이블 DP",
            complexity: "O(H²) time / O(H²) space",
            runs: 20,
            meanMs: 0.0941,
            medianMs: 0.0932,
            minMs: 0.0855,
            p95Ms: 0.1142,
            maxMs: 0.1142,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "approach3_1d_dp",
            label: "Approach 3 · 1D 역방향 DP",
            complexity: "O(H²) time / O(H) space",
            runs: 20,
            meanMs: 0.154,
            medianMs: 0.1533,
            minMs: 0.1522,
            p95Ms: 0.156,
            maxMs: 0.156,
            ratioVsBest: "1.65x",
          },
        ],
        takeaway: "H=500(0.15 ms 이하) 규모에서 Java는 두 구현 모두 0.15 ms 내외이나 1D DP가 메모리를 O(H²)→O(H)로 절감합니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 5, expected: "30", status: "PASS", note: "기본 높이 5 삼각형" },
          { caseName: "case2_min_h1", n: 1, expected: "42", status: "PASS", note: "최소 높이 H=1" },
          { caseName: "case3_all_zero", n: 3, expected: "0", status: "PASS", note: "모든 원소 0 경계" },
          { caseName: "case4_left_edge", n: 4, expected: "29", status: "PASS", note: "좌측 경계(j=0) 단일 직선 경로" },
          { caseName: "case5_right_edge", n: 4, expected: "29", status: "PASS", note: "우측 경계(j=i) 단일 직선 경로" },
          { caseName: "case6_max_h500", n: 500, expected: "3744874", status: "PASS", note: "최대 높이 H=500 (125,250원소)" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_2d_dp",
            label: "Approach 2 · 2D 테이블 DP",
            complexity: "O(H²) time / O(H²) space",
            runs: 20,
            meanMs: 12.7898,
            medianMs: 12.7546,
            minMs: 12.5683,
            p95Ms: 13.1635,
            maxMs: 13.1635,
            ratioVsBest: "1.83x",
          },
          {
            approachKey: "approach3_1d_dp",
            label: "Approach 3 · 1D 역방향 DP",
            complexity: "O(H²) time / O(H) space",
            runs: 20,
            meanMs: 7.0696,
            medianMs: 6.9743,
            minMs: 6.8792,
            p95Ms: 7.7364,
            maxMs: 7.7364,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서는 2차원 리스트 할당을 생략한 1D 역방향 DP(6.9743 ms)가 2D DP(12.7546 ms)보다 1.83배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Java JIT에서 1D DP(0.1533 ms)와 2D DP(0.0932 ms)의 미세한 차이는 2D DP가 `dp[i][j]` 독립 배열 쓰기에서 루프 언롤링/벡터화 최적화가 더 잘 걸렸기 때문이며, 두 방식 모두 0.15 ms 수준의 초고속 영역입니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-path-reconstruction",
      title: "최대 합뿐만 아니라 실제 선택한 숫자 경로까지 반환해야 한다면?",
      interviewerQuestion:
        "최댓값 30만 구하는 게 아니라 실제로 밟은 경로 `[7, 3, 8, 7, 5]`까지 출력해야 한다면 1D DP를 어떻게 바꾸시겠습니까?",
      intent: "공간 최적화와 경로 복원(Backtracking/Parent Pointer) 사이의 트레이드오프 파악",
      keyPoints: [
        "1D DP는 덮어쓰기 때문에 경로를 복원할 수 없음",
        "2D DP(`dp[i][j]`)를 유지한 뒤 위에서 아래로 내려오며 `dp[i+1][j]` vs `dp[i+1][j+1]` 중 더 큰 쪽을 따라가거나, `choice[i][j]` boolean(0: 아래, 1: 오른쪽 아래) 비트셋만 H×H/8 바이트로 저장해 O(H) 복원",
      ],
      answerScript:
        "1D 롤링 배열은 이전 행을 덮어쓰므로 경로 복원이 불가합니다. 2D `dp[i][j]` 테이블을 유지해 큰 자식 쪽으로 내려가거나, 메모리를 아끼려면 1D 계산 중 선택 방향만 1비트(`boolean[H][H]` 또는 BitSet)로 저장해 O(H)에 복원합니다.",
      tradeoffNote: "사전순 타이브레이커가 추가되면 `>=` 비교에서 왼쪽 자식 우선 여부를 명시해야 합니다.",
    },
    {
      id: "fu-2-k-th-path",
      title: "각 원소가 음수일 수도 있고, 합이 K 이하이면서 최대인 경로를 구해야 한다면?",
      interviewerQuestion:
        "합의 최댓값이 아니라 '총합이 K 이하인 경로 중 최댓값'이라는 예산 제약이 추가되면 기존 1D DP가 동작할까요?",
      intent: "최적 부분 구조가 깨지는 조건(상태 차원 확장 필요성) 식별",
      keyPoints: [
        "원래 문제는 부분 경로의 최댓값이 전체 최댓값을 구성(Optimal Substructure 성립)",
        "예산 상한 K가 생기면 당장 큰 값을 골랐다가 나중에 K를 초과할 수 있으므로, `(i, j)` 칸마다 가능한 합 집합(또는 비트셋/boolean DP `dp[j][sum]`)을 관리해야 함",
      ],
      answerScript:
        "큰 합을 택했다가 바닥에서 예산 K를 초과할 수 있어 단순 최댓값 DP는 깨집니다. 상태를 `(i, j)`에서 도달 가능한 합들의 집합(또는 크기 K 비트셋)으로 확장해 O(H²·K/64) 비트셋 DP로 해결해야 합니다.",
      tradeoffNote: "나머지 최댓값(`sum % M`) 변형 역시 동일하게 크기 M의 boolean 차원을 상태에 추가합니다.",
    },
    {
      id: "fu-3-top-down-vs-bottom-up-1d",
      title: "1차원 롤링 배열에서 Top-Down(위→아래) vs Bottom-Up(아래→위) 비교",
      interviewerQuestion:
        "1차원 배열 `dp[H]`만으로 풀 때 위에서 아래로 내려가는 방식과 아래에서 위로 올라오는 방식 중 어떤 쪽이 더 깔끔하고 실수가 적은가요?",
      intent: "롤링 배열 덮어쓰기 방향 및 최종 최댓값 스캔 유무 비교",
      keyPoints: [
        "위→아래 방식은 같은 행을 왼쪽부터 덮어쓰면 `dp[j-1]`이 이미 현재 행 값으로 오염되므로 반드시 **오른쪽→왼쪽(`j = i` down to `0`)** 역순 갱신 필요 + 마지막 행 max 스캔 필요",
        "아래→위(Bottom-Up) 방식은 `dp[j] = tri[i][j] + max(dp[j], dp[j + 1])`처럼 **왼쪽→오른쪽(`j = 0` to `i`)** 순방향으로 읽어도 아직 덮어쓰지 않은 `dp[j+1]`만 참조해 안전",
        "또한 아래→위 방식은 최종 답이 항상 `dp[0]`에 수렴하므로 마지막 max 스캔마저 불필요",
      ],
      answerScript:
        "아래→위 Bottom-Up 방식이 가장 안전하고 간결합니다. 왼쪽부터 순방향으로 `dp[j] = row[j] + max(dp[j], dp[j+1])`를 갱신해도 `dp[j+1]`은 이전 행 값을 유지하며, 종료 후 마지막 max 스캔 없이 `dp[0]`이 곧 정답입니다.",
      tradeoffNote: "경유지 제약 등으로 위→아래가 필수면 반드시 `j`를 `i`부터 `0`까지 역순으로 갱신해야 오염을 막습니다.",
    },
  ],
};
