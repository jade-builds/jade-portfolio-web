import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "dfs-target-number",
  categoryId: "dfs-bfs",
  title: "타겟 넘버",
  level: 2,
  programmersId: "43165",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/43165",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (완전탐색 상한 계산 → 가지치기 → 0/1 배낭 DP 전환)",
    sessionGoal:
      "N ≤ 20 제약에서 2^N 이진 DFS가 통과하는 이유를 수치로 설명하고, 잔여 합 가지치기 및 부분집합 합 DP(O(N·P))로 차원을 전환하는 판단 기준을 구술합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. DFS → 가지치기 → 부분집합 DP 구술", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(2^N) → O(2^N) 가지치기 → O(N · S)",
    keyPattern: "이진 선택 DFS / 부분집합 합 0-1 배낭 DP",
  },
  spec: {
    problemStatement: [
      "양의 정수로 이루어진 배열 numbers가 주어집니다. 배열에 담긴 각 숫자의 순서는 유지한 채, 각 원소 앞에 덧셈(+) 또는 뺄셈(-) 부호 중 하나를 선택해 배치할 수 있습니다.",
      "모든 원소에 부호를 지정해 계산한 최종 합계가 정수 target과 정확히 일치하도록 만드는 서로 다른 부호 조합의 총 개수를 구해야 합니다.",
      "배열의 길이 N은 2 이상 20 이하이며, 각 원소는 1 이상 50 이하의 자연수입니다. 목표값 target은 1 이상 1,000 이하의 자연수로 주어집니다.",
    ],
    sampleCases: [
      {
        input: "numbers = [1, 1, 1, 1, 1]\ntarget = 3",
        output: "5",
        explanation:
          "5개의 1 중 4개에 +, 1개에 -를 배치하면 합이 3이 되며, '-'를 놓을 위치 5가지가 모두 서로 다른 조합입니다.",
      },
      {
        input: "numbers = [4, 1, 2, 1]\ntarget = 4",
        output: "2",
        explanation:
          "+4+1-2+1 = 4, +4-1+2-1 = 4 총 2가지 부호 조합이 목표값 4를 만듭니다.",
      },
    ],
    summary:
      "길이 N(2 ≤ N ≤ 20)의 자연수 배열 각 원소에 +/- 부호를 부여해 합계가 target이 되는 경우의 수를 반환하세요. (원문 복제 대신 엔지니어링 스펙으로 재구성했으며, 정확한 조건은 하단 프로그래머스 원문 링크를 참고하세요.)",
    specSummary: {
      goal: "배열 원소마다 +/- 부호를 부여해 합이 target이 되는 경우의 수 반환",
      input: "자연수 배열 numbers (길이 N: 2~20, 원소 1~50), target (1~1,000)",
      output: "합계가 target과 일치하는 부호 조합 수 int",
      keyConstraints: [
        "N ≤ 20 (2^20 ≈ 10⁶)",
        "총합 S ≤ 1,000",
        "(S + target) 짝수 필수",
        "원소 모두 양의 정수",
      ],
    },
    deductionFormula: {
      constraint: "N = 20, 총합 S ≤ 1,000",
      budget: "2^20 ≈ 10⁶ (DFS) vs N·P ≤ 2×10⁴ (DP)",
      targetComplexity: "O(N · P) (P = (S + target)/2)",
    },
    edgeCaseMatrix: [
      {
        caseName: "총합 미달 (S < target)",
        sampleInput: "numbers=[1,2,3], target=10",
        handling: "전부 +를 선택해도 도달 불가하므로 DP 전 즉시 0 반환",
      },
      {
        caseName: "패리티 불일치",
        sampleInput: "numbers=[1,2,3], target=1",
        handling: "(S + target)이 홀수면 P가 정수가 아니므로 즉시 0 반환",
      },
      {
        caseName: "최소 길이 N=2",
        sampleInput: "numbers=[2,1], target=1",
        handling: "P = (3 + 1) / 2 = 2 → dp[2] = 1 반환",
      },
      {
        caseName: "동일 원소 최대 밀집",
        sampleInput: "numbers=[1]*20, target=2",
        handling: "C(20, 11) = 167,960 경우의 수 정확 누적 검증",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "수식 환원 · P = (5 + 3) / 2 = 4",
        arrayTitle: "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP)",
        items: [
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "dp[0]", count: 1, delta: "inc" },
          { key: "dp[1]", count: 0 },
          { key: "dp[2]", count: 0 },
          { key: "dp[3]", count: 0 },
          { key: "dp[4]", count: 0 },
        ],
        note: "양수(+) 합 P=4 부분집합 개수로 환원, dp[0]=1 기저 초기화",
      },
      {
        step: 2,
        label: "원소 1/5 (num=1) · 역순 갱신",
        arrayTitle: "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP)",
        items: [
          { value: "1", state: "active" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "dp[0]", count: 1 },
          { key: "dp[1]", count: 1, delta: "inc" },
          { key: "dp[2]", count: 0 },
          { key: "dp[3]", count: 0 },
          { key: "dp[4]", count: 0 },
        ],
        note: "s=4..1 역순 순회 → dp[1] += dp[0] (합 1인 조합 1개)",
      },
      {
        step: 3,
        label: "원소 2/5 (num=1) · 역순 갱신",
        arrayTitle: "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP)",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "active" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "dp[0]", count: 1 },
          { key: "dp[1]", count: 2, delta: "inc" },
          { key: "dp[2]", count: 1, delta: "inc" },
          { key: "dp[3]", count: 0 },
          { key: "dp[4]", count: 0 },
        ],
        note: "dp[2]=1, dp[1]=2 (파스칼 삼각형 2행 누적)",
      },
      {
        step: 4,
        label: "원소 3/5 (num=1) · 역순 갱신",
        arrayTitle: "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP)",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "1", state: "active" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "dp[0]", count: 1 },
          { key: "dp[1]", count: 3, delta: "inc" },
          { key: "dp[2]", count: 3, delta: "inc" },
          { key: "dp[3]", count: 1, delta: "inc" },
          { key: "dp[4]", count: 0 },
        ],
        note: "dp[3]=1, dp[2]=3, dp[1]=3 갱신",
      },
      {
        step: 5,
        label: "원소 4/5 (num=1) · 역순 갱신",
        arrayTitle: "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP)",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "1", state: "active" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "dp[0]", count: 1 },
          { key: "dp[1]", count: 4, delta: "inc" },
          { key: "dp[2]", count: 6, delta: "inc" },
          { key: "dp[3]", count: 4, delta: "inc" },
          { key: "dp[4]", count: 1, delta: "inc" },
        ],
        note: "dp[4]=1 최초 도달 (앞 4개 모두 + 선택)",
      },
      {
        step: 6,
        label: "원소 5/5 (num=1) · 역순 갱신",
        arrayTitle: "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP)",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "1", state: "active" },
        ],
        mapState: [
          { key: "dp[1]", count: 5, delta: "inc" },
          { key: "dp[2]", count: 10, delta: "inc" },
          { key: "dp[3]", count: 10, delta: "inc" },
          { key: "dp[4]", count: 5, delta: "inc" },
        ],
        note: "dp[4] += dp[3] → 1 + 4 = 5 누적 완료",
      },
      {
        step: 7,
        label: "결과 반환 · dp[4] = 5 확정",
        arrayTitle: "최종 부분집합 합 경우의 수",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "1", state: "done" },
        ],
        mapState: [
          { key: "P_target", count: 4 },
          { key: "dp[4]", count: 5, delta: "remain" },
        ],
        note: "5개 중 + 4개(- 1개) 고르는 조합 수 C(5, 4) = 5 반환",
      },
    ],
    signature: {
      java: "int solve(int[] numbers, int target)",
      python: "def solve(numbers: list[int], target: list[int] | int) -> int:",
    },
    inputOutput: {
      input: [
        "numbers: 1 이상 50 이하 자연수 배열 (길이 N, 2 ≤ N ≤ 20)",
        "target: 목표 합계 정수 (1 ≤ target ≤ 1,000)",
      ],
      output: "모든 원소에 +/- 부호를 배정해 합계가 target과 같아지는 조합 수 (int)",
    },
    constraints: [
      {
        label: "배열 길이 N",
        value: "2 ≤ N ≤ 20",
        implication: "2^20 = 1,048,576 상태로 완전탐색 DFS가 시간 제한 내 충분히 통과 가능",
      },
      {
        label: "원소 값 & 총합 S",
        value: "1 ≤ numbers[i] ≤ 50 (총합 S ≤ 1,000)",
        implication: "총합 상한이 1,000으로 매우 작아 1차원 부분집합 합 DP 테이블 크기가 O(1,000)에 불과함",
      },
      {
        label: "목표값 target",
        value: "1 ≤ target ≤ 1,000",
        implication: "S < target이거나 (S + target)이 홀수이면 부호 조합으로 절대 도달 불가능(즉시 0 반환)",
      },
    ],
    complexityDeduction: {
      headline: "N ≤ 20에서는 O(2^N) 통과 가능, N이 커지면 O(N · S) DP 또는 Meet-in-the-Middle 전환",
      rationale: [
        "각 원소마다 + / - 두 가지 선택이 있으므로 전체 상태 공간은 2^N개입니다. N=20일 때 2^20 ≈ 1.05 × 10^6회 호출로 Java는 약 2.7 ms, Python도 약 149 ms 내외로 처리됩니다.",
        "양수(+)로 선택한 부분집합의 합을 P, 음수(-)로 선택한 부분집합의 합을 M이라 두면 P + M = S, P - M = target이므로 P = (S + target) / 2가 됩니다.",
        "따라서 문제는 '합이 P가 되는 부분집합 개수'를 구하는 0/1 배낭 DP(시간 O(N · P), 공간 O(P))로 환원되며, N=20, S ≤ 1,000 기준 연산 횟수가 최대 20,000회로 약 1,200배 이상(Python 기준) 빨라집니다.",
      ],
    },
    edgeCases: [
      "총합 부족 (sum(numbers) < target): 모두 '+'를 택해도 target에 도달할 수 없어 0 반환",
      "패리티 불일치 ((sum(numbers) + target) % 2 != 0): 부호를 반전할 때마다 합계가 2*x씩 변하므로 기우성이 다르면 해가 0개",
      "최소 길이 N = 2: numbers = [2, 1], target = 1 → 1가지",
      "중복 원소 밀집(예: [1] * 20, target = 2): C(20, 11) = 167,960으로 경우의 수 누적 검증",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "numbers = [1, 1, 1, 1, 1], target = 3",
        output: "5",
        note: "5개 중 1개만 '-' 선택",
      },
      {
        label: "예시 2 (패리티 불일치)",
        input: "numbers = [1, 2, 3], target = 1",
        output: "0",
        note: "총합 6과 target 1의 합이 7(홀수)이므로 불가능",
      },
      {
        label: "예시 3 (최대 N=20)",
        input: "numbers = [1]*20, target = 2",
        output: "167960",
        note: "양수 11개 선택 조합 C(20, 11)",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-dfs-plain",
      stepLabel: "Approach 1 · Baseline",
      title: "이진 선택 재귀 DFS",
      verdict: "baseline",
      timeComplexity: "O(2^N)",
      spaceComplexity: "O(N) (재귀 호출 스택)",
      summary:
        "인덱스 idx와 누적 합 sum을 상태로 두고, 매 단계 +numbers[idx]와 -numbers[idx] 두 갈래로 재귀 분기합니다. idx == N에 도달했을 때 sum == target이면 1을 반환해 합산합니다.",
      interviewScript:
        "N의 최댓값이 20이므로 전체 부호 조합은 2^20 약 104만 개입니다. 먼저 가장 직관적으로 각 인덱스에서 +와 -를 분기하는 재귀 DFS를 기준으로 설명드리겠습니다. 재귀 깊이가 최대 20이라 스택 오버플로 위험이 없고 코드가 5줄 내외로 명확합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "도달 불가 가지도 리프까지 탐색하며 N ≥ 30이면 2^30으로 즉시 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "각 인덱스마다 + / - 두 갈래 재귀 분기 후 리프에서 sum == target 카운트.",
        },
        {
          cue: "복잡도 근거",
          text: "O(2^N) · N=20에서 약 10⁶ 연산으로 Java 2.7 ms, Python 149 ms 내외 통과.",
        },
      ],
      pros: [
        "직관적 구조: 5줄 재귀 코드로 부호 분기 정의를 실수 없이 구현",
        "낮은 스택 공간: 추가 테이블 없이 호출 스택 O(N)만 사용",
      ],
      cons: [
        "불필요 리프 탐색: 도달 불가능한 가지도 끝까지 내려가 Python 149 ms 소요",
        "지수 복잡도 한계: N ≥ 30 확장 시 시간 초과 확정",
      ],
      snippetLang: "java",
      snippetCode: `int dfs(int[] numbers, int target, int idx, int sum) {
    if (idx == numbers.length) {
        return sum == target ? 1 : 0;
    }
    return dfs(numbers, target, idx + 1, sum + numbers[idx])
         + dfs(numbers, target, idx + 1, sum - numbers[idx]);
}`,
    },
    {
      id: "approach-2-dfs-pruned",
      stepLabel: "Approach 2 · 1차 개선",
      title: "잔여 누적합(Suffix Sum) 가지치기 DFS",
      verdict: "improved",
      timeComplexity: "O(2^N) 최악 (평균 탐색 노드 감소)",
      spaceComplexity: "O(N)",
      summary:
        "사전에 suffix[idx] = sum(numbers[idx:])를 계산해 두고, 현재 합에서 남은 원소를 모두 더해도 target보다 작거나 모두 빼도 target보다 크면 즉시 0을 반환해 가지를 잘라냅니다.",
      interviewScript:
        "DFS에서 불필요한 리프 탐색을 줄이기 위해 suffix sum 배열을 전처리하겠습니다. 남은 원소를 전부 더해도 target에 못 미치거나 전부 빼도 target을 초과한다면 하위 트리는 볼 필요가 없으므로 O(1)에 가지치기할 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "target이 중앙(예: 모두 25, target 50)에 몰리면 가지치기 효과가 줄고 최악은 여전히 O(2^N).",
        },
        {
          cue: "전환 아이디어",
          text: "suffix[idx] 전처리 후 잔여 합으로 target 도달이 불가능한 가지를 O(1) 조기 차단.",
        },
        {
          cue: "복잡도 근거",
          text: "최악 O(2^N)이지만 실측 탐색 노드가 절반 가까이 줄어 Java 1.69 ms / Python 87.97 ms.",
        },
      ],
      pros: [
        "탐색 노드 절감: 극단 target 입력에서 리프 도달 전 조기 가지치기 (Java 1.6x 가속)",
        "간편한 적용: 기존 DFS에 O(N) suffix 전처리와 조건 1줄만 추가",
      ],
      cons: [
        "근본 클래스 유지: 최악 시간복잡도는 여전히 지수 시간 O(2^N)",
        "중앙 밀집 비효율: [25]*20 케이스처럼 중간 target이면 절감 폭 제한적",
      ],
      snippetLang: "python",
      snippetCode: `suffix = [0] * (len(numbers) + 1)
for i in range(len(numbers) - 1, -1, -1):
    suffix[i] = suffix[i + 1] + numbers[i]

def dfs(idx: int, total: int) -> int:
    if total + suffix[idx] < target or total - suffix[idx] > target:
        return 0
    if idx == len(numbers):
        return 1
    return dfs(idx + 1, total + numbers[idx]) + dfs(idx + 1, total - numbers[idx])`,
    },
    {
      id: "approach-3-subset-dp",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "부분집합 합 0/1 배낭 DP",
      verdict: "optimal",
      timeComplexity: "O(N · P) (P = (S + target) / 2 ≤ 1,000)",
      spaceComplexity: "O(P)",
      summary:
        "양수 집합 P와 음수 집합 M에 대해 P + M = S, P - M = target 연립방정식을 풀면 P = (S + target) / 2입니다. 0/1 배낭 역순 1차원 DP로 합이 P가 되는 부분집합 개수를 구해 지수 시간을 다항 시간으로 낮춥니다.",
      interviewScript:
        "더 근본적으로 최적화하면 이 문제는 0/1 배낭 부분집합 합 DP로 환원됩니다. 양수 부호 원소들의 합을 P, 음수 부호 원소들의 합을 M이라 하면 P = (전체 합 + target) / 2입니다. 전체 합이 target보다 작거나 분자가 홀수면 즉시 0을 반환하고, 그렇지 않으면 크기 P+1의 1차원 dp 배열을 역순 갱신해 O(N·P)에 해결하겠습니다. Python 실측 기준 149ms가 0.12ms로 1,200배 이상 빨라집니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "값·target 범위가 10⁹로 커지면 DP 배열 크기 P가 메모리 초과로 불가.",
        },
        {
          cue: "전환 아이디어",
          text: "P + M = S, P - M = target 연립방정식으로 합 P=(S+target)/2 부분집합 배낭 DP 환원.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N·P) 다항 시간 전환 · Python 1,217x(0.12 ms), Java 49.55x(0.055 ms) 실측 가속.",
        },
      ],
      pros: [
        "다항 시간 전환: O(2^N) → O(N·P)로 Python 1,217x, Java 49.55x 압도적 가속",
        "대규모 N 확장: 총합 S만 작다면 N=100 이상에서도 1 ms 이내 통과",
      ],
      cons: [
        "값 범위 의존: 원소·target이 10⁹ 이상이면 DP 불가 (Meet-in-the-Middle 필요)",
        "음수 원소 제약: 음수 입력 추가 시 배열 오프셋 또는 Map DP 필요",
      ],
      snippetLang: "java",
      snippetCode: `int total = 0;
for (int x : numbers) total += x;
if (total < target || (total + target) % 2 != 0) return 0;
int posSum = (total + target) / 2;
int[] dp = new int[posSum + 1];
dp[0] = 1;
for (int num : numbers) {
    for (int s = posSum; s >= num; s--) {
        dp[s] += dp[s - num];
    }
}
return dp[posSum];`,
    },
  ],
  implementations: [
    {
      id: "java-dp",
      language: "java",
      approachId: "approach-3-subset-dp",
      label: "Approach 3 · 0/1 배낭 DP (권장)",
      complexity: "O(N · P) time / O(P) space",
      notes:
        "내부 루프를 posSum부터 num까지 역순 순회하여 동일 원소를 중복 선택하지 않도록 보장합니다.",
      code: `public class Solution {
    public int solution(int[] numbers, int target) {
        int total = 0;
        for (int num : numbers) {
            total += num;
        }
        if (total < target || (total + target) % 2 != 0) {
            return 0;
        }
        int posSum = (total + target) / 2;
        int[] dp = new int[posSum + 1];
        dp[0] = 1;
        for (int num : numbers) {
            for (int s = posSum; s >= num; s--) {
                dp[s] += dp[s - num];
            }
        }
        return dp[posSum];
    }
}`,
    },
    {
      id: "java-dfs-pruned",
      language: "java",
      approachId: "approach-2-dfs-pruned",
      label: "Approach 2 · 가지치기 DFS",
      complexity: "O(2^N) worst / O(N) space",
      notes:
        "원소 값 범위가 매우 커서 DP 배열을 잡을 수 없을 때 선택하는 DFS 정석 구현입니다.",
      code: `public class Solution {
    public int solution(int[] numbers, int target) {
        int n = numbers.length;
        int[] suffix = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            suffix[i] = suffix[i + 1] + numbers[i];
        }
        return dfs(numbers, target, 0, 0, suffix);
    }

    private int dfs(int[] numbers, int target, int idx, int sum, int[] suffix) {
        if (sum + suffix[idx] < target || sum - suffix[idx] > target) {
            return 0;
        }
        if (idx == numbers.length) {
            return 1;
        }
        return dfs(numbers, target, idx + 1, sum + numbers[idx], suffix)
             + dfs(numbers, target, idx + 1, sum - numbers[idx], suffix);
    }
}`,
    },
    {
      id: "python-dp",
      language: "python",
      approachId: "approach-3-subset-dp",
      label: "Approach 3 · 0/1 배낭 DP (권장)",
      complexity: "O(N · P) time / O(P) space",
      notes:
        "Python에서는 2^20 재귀 호출 오버헤드(약 149ms)를 피할 수 있어 DP 전환의 실측 효과가 극적으로 나타납니다(0.12ms).",
      code: `def solution(numbers: list[int], target: int) -> int:
    total_sum = sum(numbers)
    if total_sum < target or (total_sum + target) % 2 != 0:
        return 0
    pos_sum = (total_sum + target) // 2
    dp = [0] * (pos_sum + 1)
    dp[0] = 1
    for num in numbers:
        for s in range(pos_sum, num - 1, -1):
            dp[s] += dp[s - num]
    return dp[pos_sum]`,
    },
    {
      id: "python-dfs-pruned",
      language: "python",
      approachId: "approach-2-dfs-pruned",
      label: "Approach 2 · 가지치기 DFS",
      complexity: "O(2^N) worst / O(N) space",
      notes:
        "N ≤ 20 제약에서 재귀 DFS 기본 구조를 확인할 때 사용하는 코드입니다.",
      code: `def solution(numbers: list[int], target: int) -> int:
    n = len(numbers)
    suffix = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] + numbers[i]

    def dfs(idx: int, total: int) -> int:
        if total + suffix[idx] < target or total - suffix[idx] > target:
            return 0
        if idx == n:
            return 1
        return dfs(idx + 1, total + numbers[idx]) + dfs(idx + 1, total - numbers[idx])

    return dfs(0, 0)`,
    },
  ],
  dryRun: {
    title: "부분집합 합 DP 전환 추적 (Dry-Run)",
    inputDescription: "numbers = [4, 1, 2, 1], target = 4",
    expectedOutput: "2",
    steps: [
      {
        step: 1,
        phase: "수식 환원",
        action: "S = 8, P = (8 + 4) / 2 = 6",
        state: "dp = [1, 0, 0, 0, 0, 0, 0]",
        note: "합이 6이 되는 부분집합(+) 개수 탐색으로 변환",
      },
      {
        step: 2,
        phase: "num = 4",
        action: "s = 6..4 역순 갱신",
        state: "dp = [1, 0, 0, 0, 1, 0, 0]",
        note: "dp[4] += dp[0] → 1",
      },
      {
        step: 3,
        phase: "num = 1",
        action: "s = 6..1 역순 갱신",
        state: "dp = [1, 1, 0, 0, 1, 1, 0]",
        note: "합 {0,1,4,5} 각 1가지",
      },
      {
        step: 4,
        phase: "num = 2",
        action: "s = 6..2 역순 갱신",
        state: "dp = [1, 1, 1, 1, 1, 1, 1]",
        note: "dp[6] += dp[4] → {4, 2} 조합 1건 형성",
      },
      {
        step: 5,
        phase: "num = 1",
        action: "s = 6..1 역순 갱신",
        state: "dp[6] = 1 + dp[5] = 2",
        note: "{4, 2}와 {4, 1, 1} 두 조합이 합 6 달성 → 반환 2",
      },
    ],
    resultSummary: "총합 S=8, target=4를 양수 합 P=6 부분집합 문제로 환원해 4번의 배열 순회로 2를 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 20,
      nCompletion: 275,
      nameLength: 2,
      uniqueNames: 167960,
      duplicateEntries: 20,
      missingName: "target=50",
      description:
        "최대 길이 N=20, 원소 [25]*20 (총합 S=500), target=50 조건(양수 합 P=275, 정답 C(20, 11)=167,960)에서 재귀 DFS, 가지치기 DFS, 0/1 배낭 DP 3종을 비교 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "5", status: "PASS", note: "[1,1,1,1,1], target=3" },
          { caseName: "case6_max_n20_dense", n: 20, expected: "167960", status: "PASS", note: "[25]*20, target=50" },
        ],
        benchmarks: [
          {
            approachKey: "plain_dfs",
            label: "Approach 1 · 재귀 DFS",
            complexity: "O(2^N)",
            runs: 15,
            meanMs: 2.8275,
            medianMs: 2.7154,
            minMs: 2.5236,
            p95Ms: 3.1986,
            maxMs: 4.4507,
            ratioVsBest: "49.55x",
          },
          {
            approachKey: "pruned_dfs",
            label: "Approach 2 · 가지치기 DFS",
            complexity: "O(2^N) 가지치기",
            runs: 15,
            meanMs: 2.2948,
            medianMs: 1.6888,
            minMs: 1.5693,
            p95Ms: 3.5312,
            maxMs: 5.1364,
            ratioVsBest: "30.82x",
          },
          {
            approachKey: "subset_dp",
            label: "Approach 3 · 0/1 배낭 DP",
            complexity: "O(N · P)",
            runs: 20,
            meanMs: 0.056,
            medianMs: 0.0548,
            minMs: 0.0531,
            p95Ms: 0.0651,
            maxMs: 0.073,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서도 0/1 배낭 DP(0.055 ms)가 재귀 DFS(2.715 ms)보다 중앙값 기준 49.55배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "5", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_basic", n: 4, expected: "2", status: "PASS", note: "기본 예제 2" },
          { caseName: "case3_min_n2", n: 2, expected: "1", status: "PASS", note: "최소 길이 N=2" },
          { caseName: "case4_impossible_parity", n: 3, expected: "0", status: "PASS", note: "패리티 불일치" },
          { caseName: "case5_impossible_sum", n: 3, expected: "0", status: "PASS", note: "총합 미달" },
          { caseName: "case6_max_n20_dense", n: 20, expected: "167960", status: "PASS", note: "N=20 C(20,11)" },
        ],
        benchmarks: [
          {
            approachKey: "plain_dfs",
            label: "Approach 1 · 재귀 DFS",
            complexity: "O(2^N)",
            runs: 10,
            meanMs: 154.1787,
            medianMs: 149.1876,
            minMs: 120.7877,
            p95Ms: 196.7683,
            maxMs: 216.7197,
            ratioVsBest: "1216.86x",
          },
          {
            approachKey: "pruned_dfs",
            label: "Approach 2 · 가지치기 DFS",
            complexity: "O(2^N) 가지치기",
            runs: 10,
            meanMs: 89.976,
            medianMs: 87.9735,
            minMs: 85.2082,
            p95Ms: 99.5997,
            maxMs: 102.966,
            ratioVsBest: "717.57x",
          },
          {
            approachKey: "subset_dp",
            label: "Approach 3 · 0/1 배낭 DP",
            complexity: "O(N · P)",
            runs: 20,
            meanMs: 0.1266,
            medianMs: 0.1226,
            minMs: 0.1223,
            p95Ms: 0.1453,
            maxMs: 0.1782,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서는 함수 호출 오버헤드가 큰 2^20 DFS(149.19 ms) 대비 0/1 배낭 DP(0.12 ms)가 약 1,217배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Python DFS는 100만 번의 인터프리터 함수 호출 비용 때문에 약 149 ms가 소요되며, 가지치기를 추가하면 약 88 ms로 줄지만 여전히 O(2^N) 구간입니다.",
      "부분집합 합 DP는 N × P = 20 × 275 = 5,500회 정수 덧셈만으로 계산하므로 언어와 무관하게 0.1 ms대 응답을 보장합니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-large-values",
      title: "원소 값이 10^9이고 N = 40으로 늘어난다면?",
      interviewerQuestion:
        "만약 N = 40이고 각 원소가 최대 10^9까지 커진다면, 2^40 DFS도 안 되고 배낭 DP 배열도 메모리 초과가 납니다. 어떻게 해결하시겠습니까?",
      intent: "DFS와 DP의 한계를 인지하고 Meet-in-the-Middle(반으로 나누기)을 떠올릴 수 있는지 검증",
      keyPoints: [
        "배열을 절반(앞 N/2=20개, 뒤 N/2=20개)으로 분할해 각 절반의 가능한 합계를 2^20 ≈ 10^6개씩 생성",
        "앞쪽 합 목록을 빈도 HashMap(또는 정렬 후 이분탐색)에 저장한 뒤, 뒤쪽 합 s2마다 (target - s2)의 등장 횟수를 O(1) 조회해 누적",
        "시간복잡도 O(2^(N/2)), 공간복잡도 O(2^(N/2))로 N=40까지 해결 가능",
      ],
      answerScript:
        "N=40에 값 범위가 10⁹라면 2⁴⁰ 탐색과 값 기반 DP 모두 불가능하므로 Meet-in-the-Middle로 배열을 20개씩 절반 분할합니다. 왼쪽 합 빈도를 HashMap에 담고 오른쪽 합 s2마다 `target - s2`를 O(1) 조회하면 O(2^(N/2))에 풀립니다.",
      tradeoffNote: "메모리가 부족하면 양쪽 합 배열을 정렬한 뒤 투 포인터로 매칭해 HashMap 오버헤드를 줄입니다.",
    },
    {
      id: "fu-2-dp-overflow",
      title: "N = 100일 때 반환 타입 오버플로와 0 포함 예외",
      interviewerQuestion:
        "N = 100으로 늘어나면 경우의 수가 int 범위를 넘을 텐데, 추가로 numbers에 0이 포함될 수 있다면 DP 코드에서 어떤 주의가 필요한가요?",
      intent: "자료형 확장(long/BigInteger)과 0 원소 처리 시 역순 순회 경계 확인",
      keyPoints: [
        "N = 100이면 경우의 수가 2^100까지 가능하므로 BigInteger 또는 문제 조건에 따른 모듈러(MOD) 연산 적용 필수",
        "numbers에 0이 포함되면 s = posSum부터 num(=0)까지 역순 순회 시 s == 0에서도 dp[0] += dp[0]가 발생해 정확히 2배(+0/-0 분기)가 반영됨",
        "단, 0이 P 계산에 영향을 주진 않으므로 posSum 범위는 변하지 않지만 역순 루프 하한이 s >= 0인지 반드시 점검해야 함",
      ],
      answerScript:
        "N이 커지면 조합 수가 64비트 long도 초과하므로 모듈러 연산이나 BigInteger 적용이 필요합니다. 원소에 0이 포함되면 `s >= num` 역순 루프가 s=0까지 돌아 `dp[s] += dp[s-0]`으로 +0/-0 분기를 정확히 2배 반영합니다.",
      tradeoffNote: "+0과 -0을 하나로 취급하는 변형 조건이라면 DP 전 입력에서 0을 사전 제거해야 합니다.",
    },
    {
      id: "fu-3-return-expressions",
      title: "개수가 아니라 실제 수식 문자열 목록을 모두 반환해야 한다면?",
      interviewerQuestion:
        "경우의 수만 세는 게 아니라 조건을 만족하는 모든 수식 문자열(예: '+1+1+1-1+1')을 반환하라고 요구사항이 바뀌면 어떻게 바꾸시겠습니까?",
      intent: "카운팅 DP에서 경로 복원/백트래킹으로의 전환 판단력 평가",
      keyPoints: [
        "카운팅용 1차원 DP는 개별 경로 정보를 버렸으므로 그대로 수식을 출력할 수 없음",
        "백트래킹 DFS로 되돌아가 char[] 버퍼에 '+'/'-'를 기록하며 리프에서 문자열을 생성하거나, DP 테이블이 꼭 필요하면 2차원 DP 역추적(Parent Backtracking) 사용",
        "출력 크기 자체가 결과 개수 K × N에 비례하므로 시간 하한이 Ω(K · N)임을 명시",
      ],
      answerScript:
        "1차원 카운팅 DP는 경로 정보를 버리므로 suffix sum 가지치기를 곁들인 백트래킹 DFS로 전환해야 합니다. `char[]` 버퍼를 재사용하고 리프 도달 시에만 문자열을 생성하면 메모리 할당을 최소화할 수 있습니다.",
      tradeoffNote: "출력 건수 K에 대해 생성만으로도 Ω(K·N)이 드므로 N이 작을 땐 가지치기 DFS가 가장 깔끔합니다.",
    },
  ],
};
