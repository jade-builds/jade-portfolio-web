import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "dp-thievery",
  categoryId: "dp",
  title: "도둑질",
  level: 4,
  programmersId: "42897",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42897",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (원형 의존성 분해 → 선형 DP 2회 → O(1) 공간 롤링 변수)",
    sessionGoal:
      "원형 배치의 첫 집과 마지막 집 인접 제약을 '첫 집 선택(마지막 제외: 0..N-2)'과 '첫 집 미선택(마지막 허용: 1..N-1)' 두 선형 DP로 끊어내고, N=1,000,000에서 배열 할당을 없앤 O(1) 공간 풀이를 구현합니다.",
    timeAllocation: [
      { phase: "Step 1. 원형 제약 분해 & 경계 도출", minutes: "3 min" },
      { phase: "Step 2. 1D 배열 → O(1) 롤링 변수", minutes: "6 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(2^N) → O(N) time / O(N) space → O(N) time / O(1) space",
    keyPattern: "원형 분리 선형 DP (O(1) 롤링 변수)",
  },
  spec: {
    problemStatement: [
      "동그랗게(원형으로) 배치된 N개의 집마다 놓인 돈의 액수 배열 money가 주어집니다. 서로 인접한 두 집을 동시에 털 수 없을 때(첫 번째 집과 마지막 집도 인접함), 도둑이 훔칠 수 있는 돈의 최댓값을 반환해야 합니다.",
      "집의 개수 N은 최소 3개 이상 최대 1,000,000개 이하이며, 각 집의 금액은 0 이상 1,000 이하의 정수입니다. N=1,000,000일 때 각 집 최대 합은 최대 5×10⁸이므로 32비트 int 범위 내에 안전하게 들어오지만, 재귀 DP는 스택 오버플로가 나므로 반드시 반복문을 사용해야 합니다.",
      "핵심은 원형의 순환 의존성을 끊는 것입니다. 0번 집을 터는 경우(마지막 N-1번 집은 절대 털 수 없으므로 `[0 .. N-2]` 선형 DP)와 0번 집을 털지 않는 경우(`[1 .. N-1]` 선형 DP) 두 가지로 나누어 최댓값을 구하면 원형 제약이 완벽히 해결되며, `prev2, prev1` 두 변수만으로 O(1) 공간에 끝납니다.",
    ],
    sampleCases: [
      {
        input: "money = [1, 2, 3, 1]",
        output: "4",
        explanation: "1번(값 1)과 3번(값 3)을 털어 총합 4를 얻는 것이 최대입니다.",
      },
      {
        input: "money = [10, 1, 1, 10, 1]",
        output: "20",
        explanation: "원형 구조이므로 0번(10)과 3번(10)은 인접하지 않으며 두 집을 털어 총합 20을 얻습니다.",
      },
    ],
    summary:
      "원형 배치로 첫 집과 끝 집이 인접한 House Robber 문제를 2회의 선형 DP와 O(1) 롤링 변수로 푸는 문제입니다.",
    specSummary: {
      goal: "원형 배치 집들 중 인접 제약 없이 털 수 있는 최대 금액 반환",
      input: "각 집의 금액 정수 배열 money (3 ≤ N ≤ 1,000,000)",
      output: "0번·N-1번 동시 선택 없이 얻는 최대 합계 int",
      keyConstraints: [
        "3 ≤ N ≤ 1,000,000",
        "0 ≤ money[i] ≤ 1,000",
        "0번과 N-1번 인접",
        "반복문 O(1) 공간 권장",
      ],
    },
    deductionFormula: {
      constraint: "N = 1,000,000",
      budget: "재귀 스택 초과 · 약 10⁷ 연산 이내",
      targetComplexity: "O(N) 시간 · O(1) 공간",
    },
    edgeCaseMatrix: [
      {
        caseName: "N=3 최소 경계",
        sampleInput: "[10, 20, 15]",
        handling: "세 집 모두 인접하므로 1채 최댓값 20만 선택",
      },
      {
        caseName: "2칸 건너뛰기 반례",
        sampleInput: "[10, 1, 1, 10, 1]",
        handling: "홀짝 합(12 vs 11) 오답 · DP로 0번+3번=20 도출",
      },
      {
        caseName: "전원 0원 경계",
        sampleInput: "[0, 0, 0, 0]",
        handling: "prev1, prev2 초기 0 유지로 안전하게 0 반환",
      },
      {
        caseName: "최대 합계 int 범위",
        sampleInput: "N=10⁶, money[i]=1,000",
        handling: "최대 합 5×10⁸ ≤ 2.14×10⁹로 32-bit int 안전",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "Case A [0..2] · i=0 (1)",
        arrayTitle: "money = [1, 2, 3, 1] · 0..N-2 구간",
        items: [
          { value: "1", state: "active" },
          { value: "2", state: "idle" },
          { value: "3", state: "idle" },
          { value: "1", state: "missing" },
        ],
        mapState: [
          { key: "prev2", count: 0, delta: "zero" },
          { key: "prev1", count: 1, delta: "inc" },
          { key: "caseA", count: 1, delta: "inc" },
        ],
        note: "마지막 집 제외 · 0번 집(1) 선택 → cur = max(0, 0+1) = 1",
      },
      {
        step: 2,
        label: "Case A [0..2] · i=1 (2)",
        arrayTitle: "money = [1, 2, 3, 1] · 0..N-2 구간",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "active" },
          { value: "3", state: "idle" },
          { value: "1", state: "missing" },
        ],
        mapState: [
          { key: "prev2", count: 1 },
          { key: "prev1", count: 2, delta: "inc" },
          { key: "caseA", count: 2, delta: "inc" },
        ],
        note: "1번 집(2) 선택 우세 → cur = max(1, 0+2) = 2",
      },
      {
        step: 3,
        label: "Case A [0..2] · i=2 (3)",
        arrayTitle: "money = [1, 2, 3, 1] · 0..N-2 구간",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "active" },
          { value: "1", state: "missing" },
        ],
        mapState: [
          { key: "prev2", count: 2 },
          { key: "prev1", count: 4, delta: "inc" },
          { key: "caseA", count: 4, delta: "inc" },
        ],
        note: "0번(1)+2번(3)=4 vs 1번(2) → Case A 최댓값 4 확정",
      },
      {
        step: 4,
        label: "Case B [1..3] · i=1 (2)",
        arrayTitle: "money = [1, 2, 3, 1] · 1..N-1 구간",
        items: [
          { value: "1", state: "missing" },
          { value: "2", state: "active" },
          { value: "3", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "prev2", count: 0, delta: "zero" },
          { key: "prev1", count: 2, delta: "inc" },
          { key: "caseA", count: 4, delta: "remain" },
        ],
        note: "0번 집 제외 · 1번 집(2) 선택으로 두 번째 패스 시작",
      },
      {
        step: 5,
        label: "Case B [1..3] · i=2 (3)",
        arrayTitle: "money = [1, 2, 3, 1] · 1..N-1 구간",
        items: [
          { value: "1", state: "missing" },
          { value: "2", state: "done" },
          { value: "3", state: "active" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "prev2", count: 2 },
          { key: "prev1", count: 3, delta: "inc" },
          { key: "caseA", count: 4, delta: "remain" },
        ],
        note: "2번 집(3) vs 1번 집(2) → cur = 3 갱신",
      },
      {
        step: 6,
        label: "Case B [1..3] · i=3 (1) 및 최종 비교",
        arrayTitle: "최종 선택 결과 (max(Case A, Case B))",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "idle" },
          { value: "3", state: "done" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "caseA", count: 4, delta: "remain" },
          { key: "caseB", count: 3 },
          { key: "max", count: 4, delta: "remain" },
        ],
        note: "Case B cur = max(3, 2+1) = 3 → max(4, 3) = 4 반환",
      },
    ],
    signature: {
      java: "int solve(int[] money)",
      python: "def solve(money: list[int]) -> int:",
    },
    inputOutput: {
      input: ["money: 각 집에 있는 돈의 액수 배열 (3 ≤ N ≤ 1,000,000, 0 ≤ money[i] ≤ 1,000)"],
      output: "인접한 두 집을 털지 않고 얻을 수 있는 돈의 최댓값",
    },
    constraints: [
      {
        label: "집의 개수 N",
        value: "3 ≤ N ≤ 1,000,000",
        implication: "재귀 DP 불가(RecursionError/StackOverflow). O(N) 반복문 필수, O(1) 공간으로 8MB 배열 할당 절약 가능",
      },
      {
        label: "금액 범위",
        value: "0 ≤ money[i] ≤ 1,000",
        implication: "최대 합 ≤ 500,000,000 (int 안전), 모든 값이 0인 경계 포함",
      },
      {
        label: "원형 인접성",
        value: "0번 집과 N-1번 집 인접",
        implication: "0번 포함 여부로 `[0..N-2]`와 `[1..N-1]` 두 선형 구간으로 분리",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: 시간 O(N), 공간 O(1)",
      rationale: [
        "선형 House Robber 점화식은 `dp[i] = max(dp[i-1], dp[i-2] + money[i])`로 직전 2개 상태만 참조합니다.",
        "따라서 크기 N짜리 DP 배열 두 개(N=100만 기준 Java ~8MB, Python 수십 MB)를 할당할 필요 없이 `prev2, prev1` 두 정수 변수만 슬라이딩하면 캐시 히트율이 올라가며 Java 3.57x, Python 1.86x 빨라집니다.",
      ],
    },
    edgeCases: [
      "최소 길이 N = 3: `[10, 20, 15]` → 원형이므로 단 1채만 선택 가능 → `max(10, 20, 15) = 20`",
      "두 칸 연속 건너뛰기: `[10, 1, 1, 10, 1]` → 인덱스 0과 3 선택으로 `20` (짝수/홀수 인덱스 합 비교 탐욕 반례!)",
      "모든 금액이 0: `[0, 0, 0, 0]` → `0`",
      "1D 배열 방식에서 `N=3`일 때 `dp1[0]`, `dp1[1]` 접근 안전 확인 (`N >= 3` 보장이므로 인덱스 0, 1 안전)",
    ],
    examples: [
      {
        label: "예시 1 (짝/홀 단순 합 반례)",
        input: "money = [10, 1, 1, 10, 1]",
        output: "20",
        note: "0번(10)과 3번(10) 선택 — 두 칸을 건너뛰는 경우가 최적",
      },
      {
        label: "예시 2 (최소 경계 N=3)",
        input: "money = [10, 20, 15]",
        output: "20",
        note: "세 집이 서로 모두 인접하므로 최댓값 1채만 선택",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-greedy-parity-or-dfs",
      stepLabel: "Approach 1 · Baseline",
      title: "재귀 선택/비선택 탐색 (또는 상태 2차원 DP)",
      verdict: "baseline",
      timeComplexity: "O(2^N) (재귀) / O(N) (메모)",
      spaceComplexity: "O(N) 콜스택",
      summary:
        "첫 집 선택 여부를 상태 플래그로 들고 `i`번째 집을 터는 경우와 건너뛰는 경우를 분기 탐색합니다.",
      interviewScript:
        "원형 제약 때문에 단순히 짝수/홀수 인덱스 합을 구하면 `[10, 1, 1, 10, 1]`처럼 2칸을 건너뛰어야 하는 반례에서 틀립니다. 첫 집 선택 여부를 상태로 재귀를 돌리면 O(2^N)이고, 메모이제이션을 붙이더라도 N=1,000,000에서는 호출 스택이 넘치므로 선형 구간 2개에 대한 반복문 DP로 전환해야 합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "재귀 탐색 O(2^N) 및 메모이제이션도 N=10⁶에서 스택 오버플로 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "0번 집 포함 여부를 두 번의 선형 반복 DP로 분리해 원형 의존성 제거.",
        },
        {
          cue: "복잡도 근거",
          text: "홀짝 단순 합 반례([10,1,1,10,1]) 검증용 개념 모델 · 제출 불가.",
        },
      ],
      pros: ["원형 분리 직관: 첫 집 선택 상태가 순환 제약을 끊는 핵심임을 명확히 표현"],
      cons: ["스택 오버플로: N=1,000,000에서 재귀 깊이 초과 및 O(2^N) 시간 폭발"],
      snippetLang: "python",
      snippetCode: `# 반례: money = [10, 1, 1, 10, 1] → 홀짝 인덱스 합(12, 11)은 오답, 정답은 20!`,
    },
    {
      id: "approach-2-1d-array",
      stepLabel: "Approach 2 · 1차 개선",
      title: "선형 1D DP 배열 2회 (`dp1[0..N-2]`, `dp2[1..N-1]`)",
      verdict: "improved",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "길이 N 배열 `dp1`(0번 포함 가능, N-1 제외)과 `dp2`(0번 제외, N-1 포함 가능)를 각각 채운 뒤 `max(dp1[N-2], dp2[N-1])`을 반환합니다.",
      interviewScript:
        "원형을 풀기 위해 0번 집을 고려하는 `dp1`과 0번 집을 포기하는 `dp2` 두 개의 1차원 배열을 채우겠습니다. 시간복잡도는 O(N)이지만 N=1,000,000에서 길이 100만 배열을 두 번 할당하므로 불필요한 메모리와 GC 비용이 큽니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "N=10⁶ 배열 2회 할당(~8MB)으로 힙 메모리·GC·캐시 미스 부담 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "직전 2개 상태(dp[i-1], dp[i-2])만 참조하므로 롤링 변수 2개로 축소.",
        },
        {
          cue: "복잡도 근거",
          text: "시간 O(N) 달성 · 공간 O(N)이라 O(1) 대비 Java 3.57x 느림.",
        },
      ],
      pros: ["점화식 명시성: dp[i] 인덱스 대응과 경로 복원 확장이 쉬움"],
      cons: ["대용량 배열 할당: N=10⁶ 기준 O(N) 힙 메모리 사용으로 O(1) 대비 1.86~3.57x 느림"],
      snippetLang: "java",
      snippetCode: `int[] dp1 = new int[n];
dp1[0] = money[0];
dp1[1] = Math.max(money[0], money[1]);
for (int i = 2; i < n - 1; i++) dp1[i] = Math.max(dp1[i - 1], dp1[i - 2] + money[i]);
int[] dp2 = new int[n];
dp2[1] = money[1];
for (int i = 2; i < n; i++) dp2[i] = Math.max(dp2[i - 1], dp2[i - 2] + money[i]);`,
    },
    {
      id: "approach-3-o1-rolling",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "O(1) 공간 롤링 변수 2회 (`robLinear(0, N-1)` vs `robLinear(1, N)`)",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      summary:
        "선형 구간 `[start, end)`의 최대 도둑질 금액을 구하는 헬퍼 `robLinear`를 `prev2, prev1` 두 변수만으로 구현해 `(0, N-1)`과 `(1, N)` 두 구간을 각각 계산합니다.",
      interviewScript:
        "점화식에서 `dp[i]`는 오직 `dp[i-1]`과 `dp[i-2]`만 필요하므로 배열을 아예 없애고 `prev2`, `prev1` 두 개의 지역 변수로만 돌리겠습니다. 헬퍼 함수 `robLinear(start, end)`를 재사용하면 코드 중복도 없고, N=1,000,000에서 힙 할당 0바이트로 Java 기준 1.30 ms(배열 버전 대비 3.57x 빠름)에 끝납니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "O(1) 공간에서는 어떤 집을 선택했는지 역추적 경로 복원은 불가.",
        },
        {
          cue: "전환 아이디어",
          text: "robLinear(start, end) 헬퍼와 prev2/prev1 두 변수로 두 구간 중복 제거.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간 · O(1) 공간(0-byte 힙 할당)으로 Java 3.57x, Python 1.86x 가속.",
        },
      ],
      pros: [
        "0-byte 힙 할당: 추가 메모리 O(1)로 GC 오버헤드 완전 제거",
        "캐시 친화 가속: Java 3.57x (4.64→1.30 ms), Python 1.86x (193.03→103.82 ms) 향상",
        "헬퍼 재사용: robLinear(0, N-1)과 (1, N)을 단일 함수로 처리",
      ],
      cons: ["경로 복원 불가: 선택된 집 인덱스 목록이 필요하면 O(N) 배열 유지 필요"],
      snippetLang: "java",
      snippetCode: `private int robLinear(int[] money, int start, int end) {
    int prev2 = 0, prev1 = 0;
    for (int i = start; i < end; i++) {
        int cur = Math.max(prev1, prev2 + money[i]);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
    },
  ],
  implementations: [
    {
      id: "java-o1-rolling",
      language: "java",
      approachId: "approach-3-o1-rolling",
      label: "Approach 3 · O(1) 롤링 변수 2회 (권장)",
      complexity: "O(N) time / O(1) space",
      notes: "N=1,000,000 기준 힙 할당 없이 1.2990 ms에 완료됩니다.",
      code: `public class Solution {
    private int robLinear(int[] money, int start, int end) {
        int prev2 = 0;
        int prev1 = 0;
        for (int i = start; i < end; i++) {
            int cur = Math.max(prev1, prev2 + money[i]);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }

    public int solve(int[] money) {
        return Math.max(
            robLinear(money, 0, money.length - 1),
            robLinear(money, 1, money.length)
        );
    }
}`,
    },
    {
      id: "java-1d-array",
      language: "java",
      approachId: "approach-2-1d-array",
      label: "Approach 2 · 1D DP 배열 2회",
      complexity: "O(N) time / O(N) space",
      notes: "배열 할당이 포함된 1D DP 버전으로, 경로 복원 확장 시 기반이 됩니다.",
      code: `public class Solution {
    public int solve1dArray(int[] money) {
        int n = money.length;
        int[] dp1 = new int[n];
        dp1[0] = money[0];
        dp1[1] = Math.max(money[0], money[1]);
        for (int i = 2; i < n - 1; i++) {
            dp1[i] = Math.max(dp1[i - 1], dp1[i - 2] + money[i]);
        }
        int[] dp2 = new int[n];
        dp2[1] = money[1];
        for (int i = 2; i < n; i++) {
            dp2[i] = Math.max(dp2[i - 1], dp2[i - 2] + money[i]);
        }
        return Math.max(dp1[n - 2], dp2[n - 1]);
    }
}`,
    },
    {
      id: "python-o1-rolling",
      language: "python",
      approachId: "approach-3-o1-rolling",
      label: "Approach 3 · O(1) 롤링 변수 2회 (권장)",
      complexity: "O(N) time / O(1) space",
      notes: "1D 배열 대비 Python 실측 1.86배 빠른 103.8244 ms를 기록했습니다.",
      code: `def solve(money: list[int]) -> int:
    def rob_linear(start: int, end: int) -> int:
        prev2 = 0
        prev1 = 0
        for i in range(start, end):
            cur = prev1 if prev1 >= prev2 + money[i] else prev2 + money[i]
            prev2 = prev1
            prev1 = cur
        return prev1

    return max(rob_linear(0, len(money) - 1), rob_linear(1, len(money)))`,
    },
  ],
  dryRun: {
    title: "원형 분리 O(1) 롤링 변수 추적 (Dry-Run)",
    inputDescription: "money = [10, 1, 1, 10, 1] (N = 5)",
    expectedOutput: "20",
    steps: [
      { step: 1, phase: "Case A: [0..3]", action: "i=0(10): cur=10, i=1(1): cur=10", state: "prev2=10, prev1=10", note: "0번 집 선택 상태 유지" },
      { step: 2, phase: "Case A: [0..3]", action: "i=2(1): max(10, 11)=11 → i=3(10): max(11, 10+10)=20", state: "robLinear(0, 4) = 20", note: "두 칸 건너뛴 0번+3번 = 20!" },
      { step: 3, phase: "Case B: [1..4]", action: "i=1(1), i=2(1), i=3(10), i=4(1)", state: "robLinear(1, 5) = 11", note: "1번+3번 또는 3번+...=11" },
      { step: 4, phase: "최댓값", action: "max(20, 11)", state: "return 20", note: "최종 20 반환" },
    ],
    resultSummary: "단순 짝수/홀수 합(12 vs 11)으로는 놓치는 '2칸 건너뛰기' 최적해 20을 두 번의 선형 롤링으로 정확히 찾아냈습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 1000000,
      nCompletion: 0,
      nameLength: 0,
      uniqueNames: 1001,
      duplicateEntries: 999000,
      missingName: "N=1,000,000 원형 배열",
      description:
        "최대 제약 N=1,000,000(0~1,000 균등 난수)과 N=3 최소 경계, 두 칸 건너뛰기 반례([10,1,1,10,1]), 전부 0 등 6개 케이스를 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "4", status: "PASS", note: "기본 원형 4채" },
          { caseName: "case2_min_n3", n: 3, expected: "20", status: "PASS", note: "최소 제약 3채 → 1채만 선택" },
          { caseName: "case3_all_equal", n: 5, expected: "10", status: "PASS", note: "동일 금액 홀수 원형(5채→2채)" },
          { caseName: "case4_skip_two", n: 5, expected: "20", status: "PASS", note: "두 칸 연속 건너뛰기 최적 케이스" },
          { caseName: "case5_zeros", n: 4, expected: "0", status: "PASS", note: "모든 집 금액 0 경계" },
          { caseName: "case6_max_1m", n: 1000000, expected: "293515044", status: "PASS", note: "최대 제약 N=1,000,000 원형 배치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_1d_array",
            label: "Approach 2 · 1D DP 배열 2회",
            complexity: "O(N) time / O(N) space",
            runs: 20,
            meanMs: 4.6912,
            medianMs: 4.6426,
            minMs: 3.1098,
            p95Ms: 6.8837,
            maxMs: 6.8837,
            ratioVsBest: "3.57x",
          },
          {
            approachKey: "approach3_o1_rolling",
            label: "Approach 3 · O(1) 롤링 변수 2회",
            complexity: "O(N) time / O(1) space",
            runs: 20,
            meanMs: 1.3073,
            medianMs: 1.299,
            minMs: 1.2939,
            p95Ms: 1.3677,
            maxMs: 1.3677,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서 O(1) 롤링 변수 방식(1.2990 ms)이 100만 개 배열을 2회 할당하는 1D 배열 방식(4.6426 ms)보다 3.57배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 10,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "4", status: "PASS", note: "기본 원형 4채" },
          { caseName: "case2_min_n3", n: 3, expected: "20", status: "PASS", note: "최소 제약 3채 → 1채만 선택" },
          { caseName: "case3_all_equal", n: 5, expected: "10", status: "PASS", note: "동일 금액 홀수 원형(5채→2채)" },
          { caseName: "case4_skip_two", n: 5, expected: "20", status: "PASS", note: "두 칸 연속 건너뛰기 최적 케이스" },
          { caseName: "case5_zeros", n: 4, expected: "0", status: "PASS", note: "모든 집 금액 0 경계" },
          { caseName: "case6_max_1m", n: 1000000, expected: "293515044", status: "PASS", note: "최대 제약 N=1,000,000 원형 배치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_1d_array",
            label: "Approach 2 · 1D DP 배열 2회",
            complexity: "O(N) time / O(N) space",
            runs: 10,
            meanMs: 194.6925,
            medianMs: 193.0317,
            minMs: 180.2708,
            p95Ms: 218.7496,
            maxMs: 218.7496,
            ratioVsBest: "1.86x",
          },
          {
            approachKey: "approach3_o1_rolling",
            label: "Approach 3 · O(1) 롤링 변수 2회",
            complexity: "O(N) time / O(1) space",
            runs: 10,
            meanMs: 106.8901,
            medianMs: 103.8244,
            minMs: 100.9458,
            p95Ms: 132.2202,
            maxMs: 132.2202,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 리스트 할당과 인덱싱 쓰기를 없앤 O(1) 롤링 변수 방식(103.82 ms)이 1D 리스트 방식(193.03 ms)보다 1.86배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "원형 분리의 첫 번째 패스 [0..N-2]는 정확히는 '0번 집을 반드시 선택한다'가 아니라 'N-1번 집을 선택하지 않는다'입니다. 0번을 안 고르고 N-1번도 안 고르는 해는 [1..N-1] 패스에도 포함되므로 두 패스의 합집합이 모든 유효 원형 선택을 빠짐없이 덮습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-why-not-force-first",
      title: "첫 번째 패스 `[0..N-2]`가 '0번 집을 반드시 턴다'가 아닌데도 괜찮나요?",
      interviewerQuestion:
        "robLinear(0, N-1)는 0번 집을 안 터는 경우도 포함할 텐데, 그래도 두 패스의 max가 원형 문제의 정확한 해가 되나요?",
      intent: "포함 관계(집합 피복) 관점에서 원형 분리의 정당성을 명확히 설명하는지 확인",
      keyPoints: [
        "유효한 원형 해는 '0번과 N-1번을 동시에 고르지 않는 모든 독립 집합'",
        "따라서 모든 유효 해는 반드시 (A) 'N-1번을 고르지 않는 해'([0..N-2]) 또는 (B) '0번을 고르지 않는 해'([1..N-1]) 중 최소 하나에 속함",
        "두 집합이 '둘 다 안 고르는 해'를 중복 포함하더라도 최댓값(max) 연산은 멱등(idempotent)이므로 중복이 정답에 아무런 영향을 주지 않음",
      ],
      answerScript:
        "원형에서 금지되는 것은 오직 '0번과 N-1번의 동시 선택'뿐입니다. 모든 합법적 해는 N-1번을 제외한 `[0..N-2]` 또는 0번을 제외한 `[1..N-1]` 중 최소 하나에 속하므로, 둘 다 안 고르는 경우가 겹쳐도 멱등한 `max` 연산에는 영향이 없습니다.",
      tradeoffNote: "최댓값이 아닌 '경우의 수'를 세는 문제라면 겹치는 구간 `[1..N-2]`를 한 번 빼는 포함-배제가 필요합니다.",
    },
    {
      id: "fu-2-house-robber-iii",
      title: "집들이 원형이 아니라 이진 트리(Tree) 형태로 연결되어 있다면?",
      interviewerQuestion:
        "직접 간선으로 연결된 부모-자식 집을 동시에 털 수 없는 트리 구조(House Robber III)로 바뀌면 어떻게 푸시겠습니까?",
      intent: "선형/원형 DP에서 트리 DP(Post-order DFS)로의 확장 능력 평가",
      keyPoints: [
        "각 노드 u에서 반환값 2개 `(take, skip)`를 반환하는 후위 순회(Tree DP) 수행",
        "`take = val[u] + Σ skip[child]`, `skip = Σ max(take[child], skip[child])`",
        "시간복잡도 O(N), 공간복잡도 O(트리 높이)",
      ],
      answerScript:
        "각 노드 u가 `[u 선택 시 최대, u 미선택 시 최대]` 2원소 상태를 반환하도록 후위 순회(Tree DP)를 수행합니다. u를 털면 자식의 skip만 합산하고, u를 안 털면 자식의 `max(take, skip)`을 합산해 `O(V)` 시간으로 해결합니다.",
      tradeoffNote: "임의 일반 그래프에서는 NP-hard(Maximum Independent Set)이지만, 트리·원형·선형 구조는 다항 시간 DP가 가능합니다.",
    },
    {
      id: "fu-3-cooldown-or-k-apart",
      title: "바로 옆집뿐 아니라 '양옆 K칸 이내'의 집을 모두 털 수 없다면?",
      interviewerQuestion:
        "인접 제약이 1칸(`i-1`, `i+1`)이 아니라 K칸 이내의 집을 털 수 없는 원형 거리(예: `K = 2`)로 확장된다면 점화식과 원형 분리를 어떻게 바꿀까요?",
      intent: "선형 DP 윈도우 일반화 및 원형 경계 절단 규칙 이해",
      keyPoints: [
        "선형 구간 점화식은 `dp[i] = max(dp[i - 1], dp[i - K - 1] + money[i])`로 확장 (단, `i <= K`일 때는 `dp[i] = max(dp[i-1], money[i])`)",
        "원형 경계 분리는 1칸일 때 `[0..N-2]`(N-1 제외)와 `[1..N-1]`(0 제외) 2개였지만, K칸일 때는 처음 K개 중 어느 집도 털지 않거나 특정 시작 집 `s ∈ [0..K-1]`을 털고 양옆 K칸(`N-K+s .. N-1` 및 `0..s-1`)을 제외하는 K+1개 구간으로 분리",
        "각 선형 DP도 최근 K+1개 상태만 유지하는 슬라이딩 버퍼로 `O(K)` 공간 구현 가능",
      ],
      answerScript:
        "선형 점화식에서 `i - 2` 대신 `i - K - 1`을 참조하고 최근 K+1개만 순환 버퍼로 유지해 `O(K)` 공간으로 낮춥니다. 원형은 `[K..N-1]` 구간과 첫 K개 중 `s`를 선택해 양옆 K칸을 제외한 구간 등 `K + 1`개 선형 DP의 최댓값으로 `O(K·N)`에 해결합니다.",
      tradeoffNote: "K가 작은 상수(2~3)일 때 가장 깔끔한 일반화이며, K가 N에 가까워지면 선형 구간 분할 반복 비용이 커집니다.",
    },
  ],
};
