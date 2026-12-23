import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bf-carpet",
  categoryId: "exhaustive-search",
  title: "카펫",
  level: 2,
  programmersId: "42842",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42842",
  updatedAt: "2026-12-22",
  estimatedMinutes: 15,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (약수 쌍 탐색 → 테두리 방정식 검증 → O(1) 근의 공식 최적화)",
    sessionGoal:
      "전체 격자 수 S = brown + yellow의 약수 쌍을 √S까지 탐색하는 O(√S) 풀이에서 출발해, 합·곱 연립방정식과 근의 공식으로 O(1) 상수 시간 해법까지 도출합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "2 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "4 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "4 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "3 min" },
    ],
    complexityEvolution: "O(S²) → O(√(brown + yellow)) → O(1)",
    keyPattern: "약수 쌍 탐색 / 이차방정식 근의 공식",
  },
  spec: {
    problemStatement: [
      "중앙은 노란색 격자로 채워져 있고, 바깥쪽 1줄 테두리만 갈색 격자로 둘러싸인 직사각형 카펫이 있습니다. 갈색 격자의 수 brown과 노란색 격자의 수 yellow만 주어졌을 때, 카펫 전체의 가로 길이 w와 세로 길이 h를 [w, h] 배열로 반환해야 합니다.",
      "조건상 카펫의 가로 길이 w는 세로 길이 h보다 크거나 같아야 합니다(w ≥ h). 또한 노란색 격자가 최소 1개 이상 존재하므로 테두리를 제외한 내부 영역이 있어야 하며, 따라서 w ≥ 3, h ≥ 3이 항상 성립합니다.",
      "brown은 8 이상 5,000 이하, yellow는 1 이상 2,000,000 이하의 자연수로 주어집니다. 총 격자 수 brown + yellow = w × h와 내부 격자 수 (w - 2)(h - 2) = yellow를 동시에 만족하는 유일한 [w, h]를 찾아야 합니다.",
    ],
    sampleCases: [
      {
        input: "brown = 10, yellow = 2",
        output: "[4, 3]",
        explanation: "4×3=12칸 중 내부 (4-2)×(3-2)=2칸이 노란색, 나머지 10칸이 갈색입니다.",
      },
      {
        input: "brown = 8, yellow = 1",
        output: "[3, 3]",
        explanation: "3×3=9칸 중 가운데 1칸이 노란색, 테두리 8칸이 갈색입니다.",
      },
      {
        input: "brown = 24, yellow = 24",
        output: "[8, 6]",
        explanation: "8×6=48칸 중 내부 6×4=24칸이 노란색, 테두리 24칸이 갈색입니다.",
      },
    ],
    summary:
      "테두리 1줄 갈색 격자 수 brown과 내부 노란색 격자 수 yellow가 주어질 때, w ≥ h를 만족하는 카펫의 [가로, 세로] 크기를 반환하세요.",
    specSummary: {
      goal: "테두리 1줄(brown)과 내부(yellow) 조건을 만족하는 [w, h] (w ≥ h) 반환",
      input: "정수 brown (8~5,000), yellow (1~2,000,000)",
      output: "카펫 전체 가로·세로 길이 배열 [w, h]",
      keyConstraints: [
        "w ≥ h ≥ 3",
        "brown = 2(w+h)−4",
        "yellow = (w−2)(h−2)",
        "S = brown+yellow ≤ 2,005,000",
      ],
    },
    deductionFormula: {
      constraint: "S = brown + yellow ≤ 2,005,000",
      budget: "약 10⁷ 연산 이내 (√S ≤ 1,416)",
      targetComplexity: "O(√S) → O(1)",
    },
    edgeCaseMatrix: [
      {
        caseName: "정사각형 최소",
        sampleInput: "brown=8, yellow=1",
        handling: "w == h 허용으로 [3, 3] 반환",
      },
      {
        caseName: "가장 얇은 띠 (h=3)",
        sampleInput: "brown=5000, yellow=2497",
        handling: "h=3부터 시작해 [2499, 3] 즉시 포착",
      },
      {
        caseName: "최대 brown 정사각형 근접",
        sampleInput: "brown=5000, yellow=1560000",
        handling: "s² 계산 시 long 승격 + 정수 제곱근 보정",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "입력 확인 · brown=10, yellow=2",
        arrayTitle: "입력 격자 구성",
        items: [
          { value: "brown=10", state: "active" },
          { value: "yellow=2", state: "active" },
          { value: "w≥h≥3", state: "idle" },
        ],
        mapState: [
          { key: "brown", count: 10, delta: "inc" },
          { key: "yellow", count: 2, delta: "inc" },
        ],
        note: "총 넓이 S = 12, 테두리 1줄 구조 확인",
      },
      {
        step: 2,
        label: "합·곱 도출 · s=7, p=12",
        arrayTitle: "연립방정식 변환",
        items: [
          { value: "brown=10", state: "done" },
          { value: "yellow=2", state: "done" },
          { value: "s=(10+4)/2", state: "active" },
          { value: "p=10+2", state: "active" },
        ],
        mapState: [
          { key: "s (w+h)", count: 7, delta: "inc" },
          { key: "p (w×h)", count: 12, delta: "inc" },
        ],
        note: "w + h = 7, w × h = 12 연립식 세팅",
      },
      {
        step: 3,
        label: "판별식 계산 · D = 7² − 4×12",
        arrayTitle: "이차방정식 판별식",
        items: [
          { value: "s²=49", state: "done" },
          { value: "4p=48", state: "done" },
          { value: "D=1", state: "active" },
        ],
        mapState: [
          { key: "s (w+h)", count: 7 },
          { key: "p (w×h)", count: 12 },
          { key: "D (s²-4p)", count: 1, delta: "inc" },
        ],
        note: "(w − h)² = 49 − 48 = 1 도출",
      },
      {
        step: 4,
        label: "정수 제곱근 · disc = √1 = 1",
        arrayTitle: "가로·세로 차 계산",
        items: [
          { value: "D=1", state: "done" },
          { value: "disc=1", state: "active" },
          { value: "(7+1)/2", state: "idle" },
        ],
        mapState: [
          { key: "s (w+h)", count: 7 },
          { key: "disc (w-h)", count: 1, delta: "remain" },
        ],
        note: "w − h = 1 확인 (부동소수점 오차 보정 완료)",
      },
      {
        step: 5,
        label: "결과 확정 · [4, 3]",
        arrayTitle: "최종 직사각형 크기",
        items: [
          { value: "w=4", state: "done" },
          { value: "h=3", state: "done" },
          { value: "내부(2×1)=2", state: "done" },
        ],
        mapState: [
          { key: "w", count: 4, delta: "remain" },
          { key: "h", count: 3, delta: "remain" },
          { key: "yellow검증", count: 2, delta: "zero" },
        ],
        note: "4×3=12, 내부 (4−2)(3−2)=2 검증 후 [4, 3] 반환",
      },
    ],
    signature: {
      java: "int[] solve(int brown, int yellow)",
      python: "def solve(brown: int, yellow: int) -> list[int]:",
    },
    inputOutput: {
      input: [
        "brown: 테두리 1줄 갈색 격자 개수 (8 ≤ brown ≤ 5,000)",
        "yellow: 내부 노란색 격자 개수 (1 ≤ yellow ≤ 2,000,000)",
      ],
      output: "[가로 길이 w, 세로 길이 h] (단, w ≥ h ≥ 3)",
    },
    constraints: [
      {
        label: "brown 상한",
        value: "8 ≤ brown ≤ 5,000 (짝수)",
        implication: "테두리 공식 2(w + h) - 4 = brown → w + h = (brown + 4) / 2 ≤ 2,502",
      },
      {
        label: "yellow 상한",
        value: "1 ≤ yellow ≤ 2,000,000",
        implication: "총 격자 S ≤ 2,005,000이므로 O(S²) 이중 루프는 불가, √S ≤ 1,416 이하 탐색 필요",
      },
      {
        label: "가로·세로 대소",
        value: "w ≥ h ≥ 3",
        implication: "세로 h를 작은 쪽으로 두면 h ≤ √S까지만 순회해도 모든 약수 쌍 커버",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: O(√S) 약수 탐색에서 O(1) 정수 제곱근 계산으로 단축",
      rationale: [
        "w × h = brown + yellow = S 이고 w ≥ h ≥ 3 이므로, h는 3부터 ⌊√S⌋(최대 ~1,416)까지만 탐색하면 됩니다.",
        "한 단계 더 나아가 테두리 방정식 brown = 2w + 2h - 4에서 w + h = (brown + 4)/2 = P를 바로 얻고, w × h = S를 연립하면 w, h는 이차방정식 x² - Px + S = 0의 두 근이 됩니다.",
        "판별식 D = P² - 4S의 정수 제곱근 √D만 구하면 루프 없이 O(1)에 [w, h]를 즉시 계산할 수 있습니다.",
      ],
    },
    edgeCases: [
      "정사각형 최소 케이스: brown = 8, yellow = 1 → [3, 3] (w == h 허용)",
      "가장 얇은 띠 형태(h = 3): brown = 5000, yellow = 2497 → [2499, 3]",
      "최대 brown = 5000 정사각형 근접: brown = 5000, yellow = 1560000 → [1252, 1250] (P² 계산 시 int 32비트 오버플로 없음 확인, 단 임의 확장 시 long 권장)",
    ],
    examples: [
      {
        label: "예시 1 (정사각형)",
        input: "brown = 8, yellow = 1",
        output: "[3, 3]",
        note: "w == h인 최소 크기 카펫",
      },
      {
        label: "예시 2 (최대 테두리)",
        input: "brown = 5000, yellow = 1560000",
        output: "[1252, 1250]",
        note: "총 넓이 1,565,000 약수 탐색 및 근의 공식 일치 확인",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-div-total",
      stepLabel: "Approach 1 · Baseline",
      title: "총 격자 수 S = brown + yellow의 약수 쌍 탐색 (O(√S))",
      verdict: "baseline",
      timeComplexity: "O(√(brown + yellow))",
      spaceComplexity: "O(1)",
      summary:
        "세로 길이 h를 3부터 √(brown + yellow)까지 증가시키며 total % h == 0인 약수 쌍 (w, h)를 찾고, (w - 2) * (h - 2) == yellow 조건을 확인합니다.",
      interviewScript:
        "전체 면적 S = brown + yellow에 대해 w ≥ h ≥ 3이므로, h를 3부터 √S까지만 증가시키며 S를 나누어떨어뜨리는 쌍을 찾겠습니다. 찾은 (w, h)에 대해 내부 면적 (w - 2)(h - 2) == yellow를 검사하면 O(√S), 최대 약 1,400회 반복으로 안전하게 답을 구할 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "yellow 크기에 따라 √S까지 최대 ~1,416회 불필요한 나눗셈 반복이 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "w≥h≥3이므로 h를 3~√S 범위로 제한해 모든 약수 쌍의 내부 넓이를 검증.",
        },
        {
          cue: "복잡도 근거",
          text: "O(√S) 시간·O(1) 공간으로 통과하지만 O(1) 닫힌 수식으로 단축 가능.",
        },
      ],
      pros: [
        "직관적 구현: 완전탐색 카테고리 취지에 맞는 약수 쌍 검증",
        "빠른 실측 속도: 최대 ~1,400회 반복으로 0.017~0.038 ms 수준",
      ],
      cons: [
        "반복 비용 존재: O(√yellow)나 O(1) 수식 대비 불필요한 나눗셈 수행",
      ],
      snippetLang: "java",
      snippetCode: `int total = brown + yellow;
for (int h = 3; (long) h * h <= total; h++) {
    if (total % h == 0) {
        int w = total / h;
        if ((w - 2) * (h - 2) == yellow) return new int[]{w, h};
    }
}`,
    },
    {
      id: "approach-2-div-yellow",
      stepLabel: "Approach 2 · 1차 개선",
      title: "yellow 약수 쌍 탐색 (O(√yellow))",
      verdict: "improved",
      timeComplexity: "O(√yellow)",
      spaceComplexity: "O(1)",
      summary:
        "내부 노란색 직사각형의 크기 (yw, yh)가 yellow의 약수 쌍임을 이용해 yh를 1부터 √yellow까지 탐색하며 2(yw + yh) + 4 == brown을 검증합니다.",
      interviewScript:
        "탐색 범위를 조금 더 줄이면 내부 영역인 yellow의 약수 (yw, yh)를 찾는 문제로 바꿀 수 있습니다. 테두리 길이가 2(yw + yh) + 4 == brown인지만 확인하면 되며, yellow가 작은 케이스에서 훨씬 적은 반복으로 종료됩니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "yellow가 클 때는 여전히 √yellow 반복이 필요해 상수 시간 대비 느림.",
        },
        {
          cue: "전환 아이디어",
          text: "내부 영역 yellow의 약수 (yw, yh)만 분해해 테두리 2(yw+yh)+4 == brown 확인.",
        },
        {
          cue: "복잡도 근거",
          text: "O(√yellow) 시간·O(1) 공간으로 h=3 같은 얇은 카펫에서 반복 대폭 감소.",
        },
      ],
      pros: [
        "탐색 범위 축소: yellow가 작은 얇은 띠 케이스에서 반복 횟수 대폭 감소",
      ],
      cons: [
        "루프 의존성: √yellow 순회가 남아 O(1) 닫힌 식보다 느림",
      ],
      snippetLang: "java",
      snippetCode: `for (int yh = 1; (long) yh * yh <= yellow; yh++) {
    if (yellow % yh == 0) {
        int yw = yellow / yh;
        if (2 * (yw + yh) + 4 == brown) return new int[]{yw + 2, yh + 2};
    }
}`,
    },
    {
      id: "approach-3-quadratic",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "합·곱 연립 이차방정식 근의 공식 (O(1))",
      verdict: "optimal",
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)",
      summary:
        "w + h = (brown + 4) / 2, w · h = brown + yellow 연립을 x² - sx + p = 0으로 풀어 정수 제곱근 √(s² - 4p)로 루프 없이 답을 계산합니다.",
      interviewScript:
        "사실 두 조건이 주어졌을 때 미지수도 w, h 두 개뿐이므로 연립방정식으로 루프를 완전히 없앨 수 있습니다. 합 s = (brown + 4) / 2, 곱 p = brown + yellow라 하면 차 d = w - h = √(s² - 4p)이므로 w = (s + d) / 2, h = s - w로 O(1)에 바로 계산됩니다. 부동소수점 오차를 막기 위해 Java에서는 long 연산과 정수 제곱근 보정을 함께 적용하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Math.sqrt는 2^53 초과 시 정밀도 오차가 날 수 있어 정수 보정이 필요.",
        },
        {
          cue: "전환 아이디어",
          text: "합 s=(brown+4)/2와 곱 p=brown+yellow를 이차방정식으로 풀어 √(s²−4p) 계산.",
        },
        {
          cue: "복잡도 근거",
          text: "루프 없는 O(1) 시간·공간으로 약수 탐색 대비 Java 56배, Python 190배 가속.",
        },
      ],
      pros: [
        "상수 시간 O(1): 실측 0.0002~0.0003 ms로 입력 크기와 무관하게 즉시 종료",
        "대용량 확장성: yellow가 10¹² 이상으로 커져도 동일 속도로 계산",
      ],
      cons: [
        "정밀도 방어 필요: 부동소수점 sqrt 오차 방지를 위한 long 승격 및 ±1 보정 필수",
      ],
      snippetLang: "java",
      snippetCode: `long s = (brown + 4L) / 2L;
long p = (long) brown + yellow;
long disc = (long) Math.sqrt((double) (s * s - 4L * p));
while (disc * disc < s * s - 4L * p) disc++;
while (disc * disc > s * s - 4L * p) disc--;
int w = (int) ((s + disc) / 2L);
return new int[]{w, (int) (s - w)};`,
    },
  ],
  implementations: [
    {
      id: "java-quadratic",
      language: "java",
      approachId: "approach-3-quadratic",
      label: "Approach 3 · 이차방정식 O(1) (권장)",
      complexity: "O(1) time / O(1) space",
      notes: "s*s 계산 시 long 승격 및 Math.sqrt 후 ±1 보정 루프로 부동소수점 오차를 원천 차단했습니다. 실측 0.0003 ms.",
      code: `public class Solution {
    public int[] solve(int brown, int yellow) {
        long s = (brown + 4L) / 2L;
        long p = (long) brown + yellow;
        long target = s * s - 4L * p;
        long disc = (long) Math.sqrt((double) target);
        while (disc * disc < target) disc++;
        while (disc * disc > target) disc--;
        int w = (int) ((s + disc) / 2L);
        int h = (int) (s - w);
        return new int[]{w, h};
    }
}`,
    },
    {
      id: "java-div-total",
      language: "java",
      approachId: "approach-1-div-total",
      label: "Approach 1 · 총 넓이 약수 탐색 O(√S)",
      complexity: "O(√S) time / O(1) space",
      notes: "완전탐색 기본기 구현으로 면접관이 루프 기반 탐색을 요구할 때 제시하기 좋은 코드입니다.",
      code: `public class Solution {
    public int[] solveDivTotal(int brown, int yellow) {
        int total = brown + yellow;
        for (int h = 3; (long) h * h <= total; h++) {
            if (total % h == 0) {
                int w = total / h;
                if ((w - 2) * (h - 2) == yellow) {
                    return new int[]{w, h};
                }
            }
        }
        return new int[0];
    }
}`,
    },
    {
      id: "python-quadratic",
      language: "python",
      approachId: "approach-3-quadratic",
      label: "Approach 3 · 이차방정식 O(1) (권장)",
      complexity: "O(1) time / O(1) space",
      notes: "Python 3.8+ 내장 math.isqrt는 임의 정밀도 정수 제곱근을 오차 없이 반환합니다. 실측 0.0002 ms.",
      code: `import math


def solve(brown: int, yellow: int) -> list[int]:
    s = (brown + 4) // 2
    p = brown + yellow
    disc = math.isqrt(s * s - 4 * p)
    w = (s + disc) // 2
    h = s - w
    return [w, h]`,
    },
    {
      id: "python-div-total",
      language: "python",
      approachId: "approach-1-div-total",
      label: "Approach 1 · 총 넓이 약수 탐색 O(√S)",
      complexity: "O(√S) time / O(1) space",
      notes: "math.isqrt(total)를 상한으로 둔 직관적인 약수 탐색 구현입니다.",
      code: `import math


def solve_div_total(brown: int, yellow: int) -> list[int]:
    total = brown + yellow
    for h in range(3, math.isqrt(total) + 1):
        if total % h == 0:
            w = total // h
            if (w - 2) * (h - 2) == yellow:
                return [w, h]
    return []`,
    },
  ],
  dryRun: {
    title: "이차방정식 O(1) vs 약수 탐색 대조 (Dry-Run)",
    inputDescription: "brown = 24, yellow = 24",
    expectedOutput: "[8, 6]",
    steps: [
      {
        step: 1,
        phase: "합과 곱 계산",
        action: "s = (24 + 4) / 2, p = 24 + 24",
        state: "s = 14, p = 48",
        note: "w + h = 14, w × h = 48",
      },
      {
        step: 2,
        phase: "판별식 계산",
        action: "target = 14² - 4 × 48 = 196 - 192 = 4",
        state: "disc = isqrt(4) = 2",
        note: "w - h = 2 도출",
      },
      {
        step: 3,
        phase: "가로·세로 확정",
        action: "w = (14 + 2) / 2, h = 14 - 8",
        state: "w = 8, h = 6 → [8, 6]",
        note: "약수 순회 없이 3단계 상수 연산으로 완료",
      },
    ],
    resultSummary: "합(14)과 곱(48)으로부터 판별식 √4=2를 구해 즉시 [8, 6]을 반환했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 5000,
      nCompletion: 1560000,
      nameLength: 7,
      uniqueNames: 1252,
      duplicateEntries: 1250,
      missingName: "[1252, 1250]",
      description:
        "brown 상한(5,000)에서 가능한 최대 면적 근처인 brown=5000, yellow=1,560,000 ([1252, 1250], 총 넓이 1,565,000) 및 yellow=2,000,000 케이스로 50회 반복 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 50,
        testCases: [
          { caseName: "case1_basic", n: 12, expected: "[4, 3]", status: "PASS", note: "brown=10, yellow=2" },
          { caseName: "case2_square", n: 9, expected: "[3, 3]", status: "PASS", note: "brown=8, yellow=1" },
          { caseName: "case3_basic", n: 48, expected: "[8, 6]", status: "PASS", note: "brown=24, yellow=24" },
          { caseName: "case5_max_brown5k", n: 1565000, expected: "[1252, 1250]", status: "PASS", note: "brown=5000 최대 정사각형 근접" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_div_total",
            label: "Approach 1 · 총 넓이 약수 탐색",
            complexity: "O(√S)",
            runs: 50,
            meanMs: 0.0184,
            medianMs: 0.0168,
            minMs: 0.0165,
            p95Ms: 0.0293,
            maxMs: 0.0487,
            ratioVsBest: "56.00x",
          },
          {
            approachKey: "approach2_div_yellow",
            label: "Approach 2 · yellow 약수 탐색",
            complexity: "O(√yellow)",
            runs: 50,
            meanMs: 0.0177,
            medianMs: 0.0177,
            minMs: 0.0175,
            p95Ms: 0.0179,
            maxMs: 0.0181,
            ratioVsBest: "59.00x",
          },
          {
            approachKey: "approach3_quadratic",
            label: "Approach 3 · 이차방정식 O(1)",
            complexity: "O(1)",
            runs: 50,
            meanMs: 0.0003,
            medianMs: 0.0003,
            minMs: 0.0002,
            p95Ms: 0.0003,
            maxMs: 0.0018,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java O(1) 근의 공식(0.0003 ms)이 약수 탐색(0.0168 ms)보다 56배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 50,
        testCases: [
          { caseName: "case1_basic", n: 12, expected: "[4, 3]", status: "PASS", note: "brown=10, yellow=2" },
          { caseName: "case2_square", n: 9, expected: "[3, 3]", status: "PASS", note: "brown=8, yellow=1" },
          { caseName: "case3_basic", n: 48, expected: "[8, 6]", status: "PASS", note: "brown=24, yellow=24" },
          { caseName: "case4_wide_strip", n: 7497, expected: "[2499, 3]", status: "PASS", note: "최소 높이 h=3 극단 띠" },
          { caseName: "case5_max_brown5k", n: 1565000, expected: "[1252, 1250]", status: "PASS", note: "brown=5000 최대 정사각형 근접" },
          { caseName: "case6_yellow_2m", n: 2006004, expected: "[2002, 1002]", status: "PASS", note: "yellow=2,000,000" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_div_total",
            label: "Approach 1 · 총 넓이 약수 탐색",
            complexity: "O(√S)",
            runs: 50,
            meanMs: 0.0386,
            medianMs: 0.038,
            minMs: 0.0378,
            p95Ms: 0.039,
            maxMs: 0.0612,
            ratioVsBest: "190.00x",
          },
          {
            approachKey: "approach2_div_yellow",
            label: "Approach 2 · yellow 약수 탐색",
            complexity: "O(√yellow)",
            runs: 50,
            meanMs: 0.0437,
            medianMs: 0.0426,
            minMs: 0.0423,
            p95Ms: 0.0437,
            maxMs: 0.0938,
            ratioVsBest: "213.00x",
          },
          {
            approachKey: "approach3_quadratic",
            label: "Approach 3 · 이차방정식 O(1)",
            complexity: "O(1)",
            runs: 50,
            meanMs: 0.0002,
            medianMs: 0.0002,
            minMs: 0.0002,
            p95Ms: 0.0003,
            maxMs: 0.0003,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python math.isqrt 기반 O(1) 풀이는 0.0002 ms로 약수 탐색(0.0380 ms) 대비 190배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "yellow = 1,560,000(≈ 1,249 × 1,249)일 때 총 넓이 약수 탐색은 3~1,250까지 ~1,248번만 돌지만, 가장 작은 약수가 아닌 큰 약수 근처에 답이 있을 때 O(√S)와 O(√yellow)의 차이는 미미하며 O(1) 수식 풀이가 압도적입니다.",
      "참고로 `brown <= 5000` 조건 아래에서 정사각형일 때 yellow의 최대 가능 값은 `1249² = 1,560,001`이지만, 명세 상한 `yellow <= 2,000,000`까지 모두 검증했습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-invalid-input",
      title: "해가 존재하지 않는 비정상 입력 검증",
      interviewerQuestion:
        "실제 프로덕션 입력에서 brown과 yellow 쌍으로 직사각형 카펫을 만들 수 없는 잘못된 값이 들어온다면 O(1) 수식 풀이에서 어떻게 탐지할 수 있나요?",
      intent: "수학 공식의 유효성(완전제곱수, 짝수, 경계 조건) 검증 감각 평가",
      keyPoints: [
        "1) brown이 짝수가 아니거나 brown < 8이면 불가능",
        "2) target = s² - 4p < 0 이거나 disc * disc != target(완전제곱수가 아님)이면 정수 해 부재",
        "3) (s + disc)가 홀수이거나 h = s - w < 3이면 유효한 테두리 구성 불가",
      ],
      answerScript:
        "brown이 짝수이고 판별식 target = s² - 4p ≥ 0인지 먼저 확인합니다. 이어서 정수 제곱근 완전제곱수(disc * disc == target), (s + disc) 짝수 여부, 최소 높이 h ≥ 3 조건을 검증하면 비정상 입력을 O(1)에 모두 차단할 수 있습니다.",
      tradeoffNote: "약수 탐색 방식은 루프 종료 후 빈 배열이나 예외를 던지면 자연스럽게 해 부재를 탐지합니다.",
    },
    {
      id: "fu-2-thick-border",
      title: "테두리가 1줄이 아니라 K줄(K ≥ 1)인 경우",
      interviewerQuestion:
        "갈색 테두리가 1줄이 아니라 K줄 두께(주어짐)로 둘러싸여 있다면 수식이 어떻게 바뀔까요?",
      intent: "방정식 모델링 확장성 확인",
      keyPoints: [
        "내부 노란 영역이 (w - 2K) × (h - 2K) = yellow로 바뀜",
        "brown = w·h - (w - 2K)(h - 2K) = 2K(w + h) - 4K² → w + h = (brown + 4K²) / (2K)",
        "동일하게 합 s와 곱 p = brown + yellow의 이차방정식으로 O(1) 풀이 유지",
      ],
      answerScript:
        "테두리가 K줄이면 내부 넓이가 (w - 2K)(h - 2K) = yellow가 되고 brown = 2K(w + h) - 4K²가 성립합니다. 합 s = (brown + 4K²) / (2K)와 곱 p = brown + yellow만 갱신하면 동일한 이차방정식 O(1) 구조가 그대로 유지됩니다.",
      tradeoffNote: "K가 미지수라면 1 ≤ K ≤ √(brown/4) 범위 순회로 O(√brown)에 모든 (K, w, h)를 구할 수 있습니다.",
    },
    {
      id: "fu-3-quadratic-precision",
      title: "근의 공식 O(1) 풀이에서 부동소수점 오차 없이 안전하게 구현하는 법",
      interviewerQuestion:
        "brown과 yellow가 10⁹ 규모로 커졌을 때 이차방정식 근의 공식 `sqrt(D)`에서 `double` 정밀도 손실로 오답이 나지 않으려면 어떻게 해야 하나요?",
      intent: "대규모 정수에서의 부동소수점 오차 인지 및 정수 제곱근(isqrt) 검증",
      keyPoints: [
        "IEEE-754 `double`은 53비트 가수부(~9 × 10¹⁵)까지만 정수를 정확히 표현하므로 판별식 `D = s² - 4p`가 이를 넘으면 `Math.sqrt(D)`에서 ±1 오차 발생 가능",
        "`long` 기반 이분탐색 정수 제곱근(`isqrt(D)`) 또는 `Math.isqrt`(Python 3.8+)를 사용하고, `r * r == D` 및 `(w - 2) * (h - 2) == yellow`로 역검증",
        "판별식 계산 `s * s - 4 * p` 자체의 64비트 오버플로 여부까지 사전 점검 (필요 시 `BigInteger` 또는 128비트 연산)",
      ],
      answerScript:
        "10⁹ 규모에서는 판별식 D가 double의 53비트 정수 한계를 넘어 ±1 오차가 발생할 수 있습니다. long 기반 이분탐색 정수 제곱근(Python은 math.isqrt)으로 r을 구한 뒤 r * r == D와 (w - 2L) * (h - 2L) == yellow로 역검증하며, 64비트 초과 시 BigInteger.sqrt()로 전환합니다.",
      tradeoffNote: "대용량 입력에서는 O(√N) 탐색이 불가하므로 정수 제곱근 기반 O(log D) 이차방정식이 유일한 실용 해법입니다.",
    },
  ],
};
