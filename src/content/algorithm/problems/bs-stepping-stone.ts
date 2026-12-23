import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bs-stepping-stone",
  categoryId: "binary-search",
  title: "징검다리",
  level: 4,
  programmersId: "43236",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/43236",
  updatedAt: "2026-12-22",
  estimatedMinutes: 35,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "전형적인 '최솟값의 최댓값(Max-Min)' 문제를 Parametric Search Upper Bound로 환원하고, 탐욕적 바위 제거 카운트 로직과 마지막 도착지(distance) 구간 역방향 제거 함정을 정확히 증명·검증합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "5 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "9 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "10 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "8 min" },
    ],
    complexityEvolution: "O(C(R, n) · R) (조합 탐색) → O(R log R + R log D) (정렬 + Parametric Search)",
    keyPattern: "Parametric Search (Upper Bound) + Greedy 간격 검증",
  },
  spec: {
    problemStatement: [
      "출발점 0에서 도착점 distance까지 이어진 징검다리 경로 위에 바위 R개가 놓여 있으며, 각 바위의 위치가 정수 배열 rocks로 주어집니다. 이 중 정확히 n개의 바위를 제거했을 때, 남아 있는 인접 지점(출발점 0과 도착점 distance 포함) 사이 거리의 최솟값이 가능한 한 최대가 되도록 만들어야 합니다.",
      "총 거리 distance는 1 이상 1,000,000,000 이하, 바위 개수 R은 1 이상 50,000 이하, 제거할 바위 수 n은 1 이상 R 이하이며 rocks 배열은 정렬되어 있지 않을 수 있습니다.",
      "핵심 구현 포인트는 목표 최소 간격 D를 가정했을 때 왼쪽부터 탐욕적으로 `rock - prev < D`인 바위를 제거하는 것뿐 아니라, 마지막으로 남긴 바위 prev에서 도착점 distance까지의 거리 `distance - prev` 역시 D 미만이라면 직전 바위 prev를 추가로 제거해야 하는 마지막 구간 검증을 누락하지 않는 것입니다.",
    ],
    sampleCases: [
      {
        input: "distance = 25\nrocks = [2, 14, 11, 21, 17]\nn = 2",
        output: "4",
        explanation:
          "정렬된 바위 [2, 11, 14, 17, 21]에서 2와 14를 제거하면 남은 지점 [0, 11, 17, 21, 25]의 간격이 [11, 6, 4, 4]가 되어 최솟값의 최댓값은 4입니다.",
      },
      {
        input: "distance = 10\nrocks = [4, 9]\nn = 1",
        output: "4",
        explanation:
          "D=5로 시도하면 4를 제거해 prev=9가 남지만 마지막 구간 10-9=1 < 5이므로 9도 제거해야 해 2개 제거가 필요해집니다. 반면 9만 제거하면 [0, 4, 10] 간격 [4, 6]으로 최솟값 4가 가능합니다.",
      },
      {
        input: "distance = 100\nrocks = [10, 50, 80]\nn = 3",
        output: "100",
        explanation:
          "모든 바위 3개를 전부 제거하면 출발점(0)과 도착점(100)만 남아 거리가 100이 됩니다.",
      },
    ],
    summary:
      "R ≤ 50,000개 바위 중 n개를 제거해 인접 간격의 최솟값을 최대화하는 Max-Min 문제로, 정렬 후 '최소 간격 D를 n개 이하 제거로 달성 가능한가'를 이분탐색으로 푸는 레벨 4 정석 문제입니다.",
    specSummary: {
      goal: "바위 n개 제거 후 남은 인접 지점 간 거리 최솟값의 최댓값(Max-Min) 반환",
      input: "distance (≤ 10⁹), 미정렬 rocks (R ≤ 50,000), 제거 수 n (≤ R)",
      output: "달성 가능한 최소 간격의 최댓값 int",
      keyConstraints: [
        "R ≤ 50,000",
        "distance ≤ 10⁹",
        "rocks 미정렬 입력",
        "말단 distance-prev 검증",
      ],
    },
    deductionFormula: {
      constraint: "R = 50,000, distance = 10⁹",
      budget: "O(R log R) + 30회 × O(R) ≈ 2.3 × 10⁶ 연산",
      targetComplexity: "O(R log R + R log D)",
    },
    edgeCaseMatrix: [
      {
        caseName: "말단 구간 distance-prev 함정",
        sampleInput: "d=10, rocks=[4, 9], n=1",
        handling: "루프 후 distance - prev < mid면 직전 바위 제거(removed++) 처리",
      },
      {
        caseName: "모든 바위 제거 (n == R)",
        sampleInput: "d=100, rocks=[10, 50, 80], n=3",
        handling: "상한 hi = distance까지 탐색해 정답 100 포함",
      },
      {
        caseName: "rocks 미정렬 입력",
        sampleInput: "rocks=[2, 14, 11, 21, 17]",
        handling: "이분탐색 전 rocks 복사 후 오름차순 정렬 선행",
      },
      {
        caseName: "여유 제거 (removed < n)",
        sampleInput: "removed=1, n=2",
        handling: "남은 바위 추가 제거 시 간격은 넓어질 뿐이므로 removed ≤ n이면 유효",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "정렬 · rocks = [2, 11, 14, 17, 21]",
        arrayTitle: "정렬된 바위 위치 (distance=25, n=2)",
        items: [
          { value: "2", state: "idle" },
          { value: "11", state: "idle" },
          { value: "14", state: "idle" },
          { value: "17", state: "idle" },
          { value: "21", state: "idle" },
        ],
        mapState: [
          { key: "lo", count: 1 },
          { key: "hi", count: 25 },
          { key: "n_limit", count: 2 },
        ],
        note: "원본 복사 정렬 후 [1, 25] 범위에서 최소 간격 D 이분탐색 시작",
      },
      {
        step: 2,
        label: "1회차 · mid = 13 (제거 4 > 2)",
        arrayTitle: "정렬된 바위 위치 (distance=25, n=2)",
        items: [
          { value: "2", state: "missing" },
          { value: "11", state: "missing" },
          { value: "14", state: "active" },
          { value: "17", state: "missing" },
          { value: "21", state: "missing" },
        ],
        mapState: [
          { key: "mid", count: 13 },
          { key: "removed", count: 4, delta: "inc" },
          { key: "hi_next", count: 12, delta: "dec" },
        ],
        note: "간격 13 미만 바위 2,11,17,21 제거 → removed=4 > n=2 실패, hi=12",
      },
      {
        step: 3,
        label: "2회차 · mid = 6 (제거 3 > 2)",
        arrayTitle: "정렬된 바위 위치 (distance=25, n=2)",
        items: [
          { value: "2", state: "missing" },
          { value: "11", state: "done" },
          { value: "14", state: "missing" },
          { value: "17", state: "done" },
          { value: "21", state: "missing" },
        ],
        mapState: [
          { key: "mid", count: 6 },
          { key: "removed", count: 3, delta: "inc" },
          { key: "hi_next", count: 5, delta: "dec" },
        ],
        note: "2,14 제거 후 말단 25-21=4 < 6이라 21도 제거 → removed=3 > 2 실패",
      },
      {
        step: 4,
        label: "3회차 · mid = 3 (제거 1 ≤ 2)",
        arrayTitle: "정렬된 바위 위치 (distance=25, n=2)",
        items: [
          { value: "2", state: "missing" },
          { value: "11", state: "done" },
          { value: "14", state: "done" },
          { value: "17", state: "done" },
          { value: "21", state: "done" },
        ],
        mapState: [
          { key: "mid", count: 3 },
          { key: "removed", count: 1, delta: "zero" },
          { key: "ans", count: 3, delta: "inc" },
        ],
        note: "2만 제거(1 ≤ 2)로 모든 간격 ≥ 3 달성 → ans=3 기록 후 lo=4",
      },
      {
        step: 5,
        label: "4회차 (mid=4) · 바위 2 제거 (2-0 < 4)",
        arrayTitle: "정렬된 바위 위치 (distance=25, n=2)",
        items: [
          { value: "2", state: "missing" },
          { value: "11", state: "active" },
          { value: "14", state: "idle" },
          { value: "17", state: "idle" },
          { value: "21", state: "idle" },
        ],
        mapState: [
          { key: "mid", count: 4 },
          { key: "prev", count: 11 },
          { key: "removed", count: 1, delta: "inc" },
        ],
        note: "2 제거(removed=1), 11-0=11 ≥ 4이므로 11 유지(prev=11)",
      },
      {
        step: 6,
        label: "4회차 (mid=4) · 바위 14 제거 (14-11 < 4)",
        arrayTitle: "정렬된 바위 위치 (distance=25, n=2)",
        items: [
          { value: "2", state: "missing" },
          { value: "11", state: "done" },
          { value: "14", state: "missing" },
          { value: "17", state: "done" },
          { value: "21", state: "done" },
        ],
        mapState: [
          { key: "mid", count: 4 },
          { key: "prev", count: 21 },
          { key: "removed", count: 2, delta: "inc" },
        ],
        note: "14 제거(removed=2), 17-11=6 ≥ 4 및 21-17=4 ≥ 4로 유지",
      },
      {
        step: 7,
        label: "4회차 말단 검증 · 25-21=4 ≥ 4 → 4 확정",
        arrayTitle: "최종 남긴 지점 [0, 11, 17, 21, 25]",
        items: [
          { value: "2", state: "missing" },
          { value: "11", state: "done" },
          { value: "14", state: "missing" },
          { value: "17", state: "done" },
          { value: "21", state: "done" },
        ],
        mapState: [
          { key: "removed", count: 2, delta: "zero" },
          { key: "end_gap", count: 4 },
          { key: "ans", count: 4, delta: "remain" },
        ],
        note: "말단 간격 4 ≥ 4 통과(ans=4), 다음 mid=5 실패로 lo>hi 종료 → 4 반환",
      },
    ],
    signature: {
      java: "int solve(int distance, int[] rocks, int n)",
      python: "def solve(distance: int, rocks: list[int], n: int) -> int:",
    },
    inputOutput: {
      input: [
        "distance: 출발점(0)에서 도착점까지의 총 거리 (1 ≤ distance ≤ 1,000,000,000)",
        "rocks: 바위 위치 정수 배열 (1 ≤ R ≤ 50,000, 1 ≤ rock < distance)",
        "n: 제거할 바위 개수 (1 ≤ n ≤ R)",
      ],
      output: "n개 바위 제거 후 지점 간 거리 최솟값의 최댓값",
    },
    constraints: [
      {
        label: "바위 개수 R",
        value: "1 ≤ R ≤ 50,000",
        implication: "조합 C(50000, n) 완전탐색 불가 → 정렬 O(R log R) 후 결정 문제 O(R) 판별 필요",
      },
      {
        label: "총 거리 D",
        value: "1 ≤ distance ≤ 1,000,000,000",
        implication: "이분탐색 반복 횟수 ⌈log₂(10⁹)⌉ ≈ 30회 → 총 O(R log R + R log D) ≈ 2.3×10⁶ 연산으로 통과",
      },
      {
        label: "제거 수 n",
        value: "1 ≤ n ≤ R",
        implication: "최소 n개 '이하' 제거로 D 이상 간격을 만들 수 있으면, 남는 여유 제거는 아무 바위나 더 빼서 정확히 n개에 맞출 수 있음 (간격은 감소하지 않음)",
      },
      {
        label: "32비트 정수 범위",
        value: "distance ≤ 10⁹",
        implication: "lo + hi ≤ 2×10⁹로 Java 32비트 int 범위 이내(단 `lo + (hi - lo) / 2` 습관 유지)",
      },
    ],
    complexityDeduction: {
      headline: "Max-Min 최적화 → 단조 결정 문제('모든 간격 ≥ D를 n개 이하 제거로 만들 수 있는가?')",
      rationale: [
        "목표 최소 간격 D가 커질수록 유지해야 할 간격 기준이 엄격해지므로 필요한 최소 제거 바위 수 `minRemoved(D)`는 단조 비감소합니다. 따라서 `minRemoved(D) <= n`을 만족하는 가장 큰 D(Upper Bound)를 이분탐색으로 찾으면 됩니다.",
        "고정된 D에 대해 왼쪽(prev = 0)부터 스캔하며 `rock - prev < D`이면 현재 바위를 무조건 제거하는 탐욕 선택이 최적입니다: 현재 간격이 D 미만인데 `rock`을 살리려면 앞선 `prev`를 지워야 하는데, 그보다 `rock`을 지우는 편이 다음 바위와의 거리를 더 길게 남겨 이후 제거 횟수를 늘리지 않기 때문입니다.",
        "마지막 바위 스캔이 끝난 뒤 `distance - prev < D`라면, 도착점 `distance`는 제거할 수 없으므로 직전에 유지한 바위 `prev`를 제거해야 합니다(`removed++`). 이때 직전 바위 `prev` 앞의 유지 지점 `prev2`에 대해 이미 `prev - prev2 ≥ D`였으므로 `distance - prev2 = (distance - prev) + (prev - prev2) > D`가 보장되어 연쇄 제거는 발생하지 않습니다.",
      ],
    },
    edgeCases: [
      "마지막 구간(`distance - prev < D`) 누락 함정: 예 `distance=10, rocks=[4, 9], n=1`에서 이 검사를 빼면 오답 5 반환 (정답 4)",
      "rocks 배열 미정렬 입력: 반드시 이분탐색 전에 정렬 (`clone()` 후 `Arrays.sort` 권장)",
      "n == R (모든 바위 제거): 정답은 `distance` (상한 `hi = distance` 포함 필수)",
      "'최대 n개 이하 제거'와 '정확히 n개 제거'의 동치성: `removed < n`이어도 이미 모든 간격 ≥ D라면, 남은 `n - removed`개의 바위를 추가로 빼면 간격이 합쳐져 더 커질 뿐 D 미만으로 줄어들지 않음",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "distance = 25, rocks = [2, 14, 11, 21, 17], n = 2",
        output: "4",
        note: "2, 14 제거 → [0, 11, 17, 21, 25], 최소 간격 4",
      },
      {
        label: "예시 2 (마지막 구간 함정)",
        input: "distance = 10, rocks = [4, 9], n = 1",
        output: "4",
        note: "distance - prev < D 처리 여부 검증 필수 케이스",
      },
      {
        label: "예시 3 (전부 제거)",
        input: "distance = 100, rocks = [10, 50, 80], n = 3",
        output: "100",
        note: "n == len(rocks)일 때 정답 distance",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-combination",
      stepLabel: "Approach 1 · Baseline",
      title: "제거할 바위 n개 조합 전수 탐색",
      verdict: "baseline",
      timeComplexity: "O(C(R, n) · R)",
      spaceComplexity: "O(R)",
      summary:
        "R개 중 n개의 바위를 제거하는 모든 조합을 시도하며 남은 인접 거리의 최솟값 중 최댓값을 계산합니다.",
      interviewScript:
        "가장 직접적으로는 R개 중 n개를 뽑아 지워보는 조합 탐색을 떠올릴 수 있지만, R ≤ 50,000에서 C(50000, 25000)은 천문학적 숫자입니다. 최솟값을 최대화하는 문제는 '모든 간격이 D 이상이 되도록 n개 이하만 지울 수 있는가'라는 결정 문제로 바꾸면 이분탐색이 가능합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "R ≤ 50,000에서 C(R, n) 조합 탐색은 천문학적 경우의 수로 시간 초과 확정.",
        },
        {
          cue: "전환 아이디어",
          text: "'모든 간격 ≥ D를 n개 이하 제거로 달성 가능한가' 결정 문제(Parametric Search)로 전환.",
        },
        {
          cue: "복잡도 근거",
          text: "O(C(R, n)·R)으로 제출 불가 · R ≤ 15 소규모 정합성 검증 오라클로만 사용.",
        },
      ],
      pros: [
        "검증 오라클: 소규모(R ≤ 15) 테스트에서 탐욕 판별식 정합성 교차 검증용으로 유용",
      ],
      cons: [
        "지수 시간 초과: R > 20부터 조합 폭발로 즉시 시간 초과",
      ],
      snippetLang: "python",
      snippetCode: `# Baseline (R <= 15 검증용)
# combinations(sorted_rocks, len(rocks) - n)마다 인접 최소 간격 계산`,
    },
    {
      id: "approach-2-append-dist",
      stepLabel: "Approach 2 · 1차 개선",
      title: "rocks + [distance] 통합 루프 Parametric Search",
      verdict: "improved",
      timeComplexity: "O(R log R + R log D)",
      spaceComplexity: "O(R)",
      summary:
        "정렬된 바위 배열 끝에 도착점 `distance`를 하나의 가상 지점으로 덧붙이면 `distance - prev < mid` 검사가 루프 안의 동일한 조건식으로 자연스럽게 합쳐집니다.",
      interviewScript:
        "구현 관점에서 도착점 `distance`를 정렬된 배열 끝에 덧붙여 순회하면 마지막 구간 `distance - prev < mid` 조건을 별도로 분기할 필요가 없습니다. 만약 `distance - prev < mid`이면 `removed`가 1 증가하고 `prev`가 갱신되지 않는데, 이는 실질적으로 직전 바위 `prev`를 제거한 것과 횟수가 정확히 같습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "distance를 붙인 새 배열을 매번 할당해야 해 Java 등 정적 언어에선 복사 비용 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "정렬된 바위 끝에 distance를 sentinel로 붙여 말단 분기 없이 단일 루프로 처리.",
        },
        {
          cue: "복잡도 근거",
          text: "O(R log R + R log D) · Python R=50k 실측 103.65 ms로 분기 제거 덕에 가장 안정적.",
        },
      ],
      pros: [
        "분기 실수 방지: 말단 구간 distance - prev 체크 누락을 원천 차단",
        "Python 실측 우위: 조건 분기 최소화로 50k 기준 103.65 ms 최속 기록",
      ],
      cons: [
        "배열 재할당 필요: 정렬된 rocks 끝에 distance를 붙인 길이 R+1 새 배열 생성",
      ],
      snippetLang: "python",
      snippetCode: `sorted_rocks = sorted(rocks) + [distance]
for r in sorted_rocks:
    if r - prev < mid: removed += 1
    else: prev = r`,
    },
    {
      id: "approach-3-explicit-early-break",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "정렬 후 Parametric Search + 명시적 말단 체크 & 조기 탈출",
      verdict: "optimal",
      timeComplexity: "O(R log R + R log D)",
      spaceComplexity: "O(R) (원본 보존 복사 시)",
      summary:
        "`rocks` 복사 정렬 후 `[1, distance]` 구간에서 Upper Bound 이분탐색을 수행합니다. 결정 루프 중 `removed > n`이 되는 즉시 조기 종료하고, 루프 통과 시 `distance - prev < mid` 말단 간격을 명시적으로 검증합니다.",
      interviewScript:
        "저는 배열 재할당 없이 정렬된 배열만 순회하되 `removed > n`이면 즉시 break해 불필요한 스캔을 멈추고, 루프 후 `removed <= n && distance - prev < mid`일 때만 `removed++`를 수행하는 방식을 쓰겠습니다. 이 방식은 마지막 구간에 대한 불변식을 코드로 명확히 드러내며 Java 기준 7.36 ms로 매우 빠르게 동작합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "루프 뒤 말단 간격(distance - prev < mid) 체크 2줄을 빼먹으면 즉시 오답.",
        },
        {
          cue: "전환 아이디어",
          text: "removed > n 시 즉시 break로 불필요 순회를 끊고 말단 구간만 명시적으로 검증.",
        },
        {
          cue: "복잡도 근거",
          text: "O(R log R + R log D) · Java 50k 실측 7.36 ms · 추가 distance 배열 할당 없음.",
        },
      ],
      pros: [
        "불필요 할당 제거: sentinel 배열 없이 원본 복사 정렬본만 재사용",
        "조기 탈출 최적화: removed > n 도달 시 즉시 중단해 Java 50k 실측 7.36 ms",
      ],
      cons: [
        "말단 검증 주의: distance - prev < mid 후처리를 누락하면 오답 발생",
      ],
      snippetLang: "java",
      snippetCode: `for (int r : sorted) {
    if (r - prev < mid) {
        removed++;
        if (removed > n) break;
    } else {
        prev = r;
    }
}
if (removed <= n && distance - prev < mid) removed++;`,
    },
  ],
  implementations: [
    {
      id: "java-bs-early",
      language: "java",
      approachId: "approach-3-explicit-early-break",
      label: "Approach 3 · 조기 탈출 + 명시적 말단 검증 (권장)",
      complexity: "O(R log R + R log D) time / O(R) space",
      notes:
        "원본 rocks를 clone 정렬하고 `removed > n` 시 즉시 탈출합니다. 50k 기준 중앙값 7.36 ms.",
      code: `import java.util.Arrays;

public class Solution {
    public int solveEarlyBreak(int distance, int[] rocks, int n) {
        int[] sorted = rocks.clone();
        Arrays.sort(sorted);
        int lo = 1;
        int hi = distance;
        int ans = 1;

        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int prev = 0;
            int removed = 0;
            for (int r : sorted) {
                if (r - prev < mid) {
                    removed++;
                    if (removed > n) {
                        break;
                    }
                } else {
                    prev = r;
                }
            }
            if (removed <= n && distance - prev < mid) {
                removed++;
            }
            if (removed <= n) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}`,
    },
    {
      id: "java-bs-full",
      language: "java",
      approachId: "approach-2-append-dist",
      label: "Approach 2 · 전체 스캔 비교군",
      complexity: "O(R log R + R log D) time / O(R) space",
      notes:
        "조기 탈출 분기 없이 끝까지 순회하는 비교 구현입니다(50k 기준 7.40 ms).",
      code: `import java.util.Arrays;

public class Solution {
    public int solveNoBreak(int distance, int[] rocks, int n) {
        int[] sorted = rocks.clone();
        Arrays.sort(sorted);
        int lo = 1;
        int hi = distance;
        int ans = 1;

        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int prev = 0;
            int removed = 0;
            for (int r : sorted) {
                if (r - prev < mid) {
                    removed++;
                } else {
                    prev = r;
                }
            }
            if (distance - prev < mid) {
                removed++;
            }
            if (removed <= n) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}`,
    },
    {
      id: "python-bs-early",
      language: "python",
      approachId: "approach-3-explicit-early-break",
      label: "Approach 3 · 조기 탈출 + 명시적 말단 검증",
      complexity: "O(R log R + R log D) time / O(R) space",
      notes:
        "명시적 말단 간격 검증과 `removed > n` 조기 종료가 적용된 Python 구현입니다.",
      code: `def solve_early_break(distance: int, rocks: list[int], n: int) -> int:
    sorted_rocks = sorted(rocks)
    lo = 1
    hi = distance
    ans = 1

    while lo <= hi:
        mid = (lo + hi) // 2
        prev = 0
        removed = 0
        for r in sorted_rocks:
            if r - prev < mid:
                removed += 1
                if removed > n:
                    break
            else:
                prev = r
        if removed <= n and distance - prev < mid:
            removed += 1
        if removed <= n:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1

    return ans`,
    },
    {
      id: "python-bs-append",
      language: "python",
      approachId: "approach-2-append-dist",
      label: "Approach 2 · rocks + [distance] 통합 루프",
      complexity: "O(R log R + R log D) time / O(R) space",
      notes:
        "도착점 distance를 리스트 끝에 붙여 단일 루프로 처리한 버전입니다(50k 기준 103.65 ms).",
      code: `def solve_append_dist(distance: int, rocks: list[int], n: int) -> int:
    sorted_rocks = sorted(rocks) + [distance]
    lo = 1
    hi = distance
    ans = 1

    while lo <= hi:
        mid = (lo + hi) // 2
        prev = 0
        removed = 0
        for r in sorted_rocks:
            if r - prev < mid:
                removed += 1
            else:
                prev = r
        if removed <= n:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1

    return ans`,
    },
  ],
  dryRun: {
    title: "말단 구간 함정 케이스(rocks=[4, 9], distance=10, n=1) 추적 (Dry-Run)",
    inputDescription: "distance = 10, rocks = [4, 9], n = 1",
    expectedOutput: "4",
    steps: [
      {
        step: 1,
        phase: "초기 정렬",
        action: "sorted = [4, 9]",
        state: "lo = 1, hi = 10, ans = 1",
        note: "유효한 최소 간격 탐색 범위 [1, 10]",
      },
      {
        step: 2,
        phase: "1회차 (mid=5)",
        action: "4-0=4<5(제거1), 9-0=9≥5(유지 prev=9)",
        state: "루프 후 removed=1, prev=9",
        note: "만약 여기서 멈추면 removed=1 ≤ 1로 오답 5!",
      },
      {
        step: 3,
        phase: "말단 구간 검증",
        action: "distance - prev = 10 - 9 = 1 < 5",
        state: "removed = 2 > 1 → hi = 4",
        note: "마지막 지점 9도 제거 필요해 실패, 왼쪽 탐색",
      },
      {
        step: 4,
        phase: "2회차 (mid=2)",
        action: "4-0=4≥2, 9-4=5≥2, 10-9=1<2 → removed=1",
        state: "removed=1 ≤ 1 → ans=2, lo=3",
        note: "가능 → 답 2 갱신",
      },
      {
        step: 5,
        phase: "3회차 (mid=3)",
        action: "4-0=4≥3, 9-4=5≥3, 10-9=1<3 → removed=1",
        state: "removed=1 ≤ 1 → ans=3, lo=4",
        note: "가능 → 답 3 갱신",
      },
      {
        step: 6,
        phase: "4회차 (mid=4)",
        action: "4-0=4≥4, 9-4=5≥4, 10-9=1<4 → removed=1",
        state: "removed=1 ≤ 1 → ans=4, lo=5 → 종료",
        note: "lo=5 > hi=4 종료, 정답 4 반환",
      },
    ],
    resultSummary:
      "mid=5 시점에 마지막 구간 `10 - 9 < 5`를 정확히 감지해 오답 5를 걸러내고 최종 정답 4를 반환했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 50000,
      nCompletion: 25000,
      nameLength: 10,
      uniqueNames: 50000,
      duplicateEntries: 0,
      missingName: "Java 19881 / Python 20080",
      description:
        "최대 제약 R=50,000개 바위(1..10⁹-1 중 중복 없이 샘플링, seed=43236), distance=10⁹, n=25,000 조건으로 이분탐색 두 변형의 정합성과 속도를 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "4", status: "PASS", note: "기본 예시" },
          { caseName: "case2_remove_all", n: 3, expected: "100", status: "PASS", note: "n == len(rocks) 전체 제거" },
          { caseName: "case3_end_gap_trap", n: 2, expected: "4", status: "PASS", note: "말단 구간 [4,9], d=10, n=1 함정" },
          { caseName: "case4_max_dist", n: 1, expected: "1000000000", status: "PASS", note: "distance=10⁹ 경계" },
          { caseName: "case5_max_50k", n: 50000, expected: "19881", status: "PASS", note: "최대 R=50,000 실측 PASS" },
        ],
        benchmarks: [
          {
            approachKey: "approach3_early_break",
            label: "Approach 3 · 조기 탈출 + 말단 검증",
            complexity: "O(R log R + R log D)",
            runs: 20,
            meanMs: 9.5554,
            medianMs: 7.3607,
            minMs: 4.8492,
            p95Ms: 16.5901,
            maxMs: 37.9122,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "approach2_no_break",
            label: "Approach 2 · 전체 스캔",
            complexity: "O(R log R + R log D)",
            runs: 20,
            meanMs: 7.9839,
            medianMs: 7.3979,
            minMs: 4.9596,
            p95Ms: 13.3172,
            maxMs: 14.9288,
            ratioVsBest: "1.01x",
          },
        ],
        takeaway:
          "Java에서 50,000개 바위 정렬 + 30회 이분탐색 전체가 중앙값 7.36 ms 만에 완료됩니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "4", status: "PASS", note: "기본 예시" },
          { caseName: "case2_remove_all", n: 3, expected: "100", status: "PASS", note: "n == len(rocks) 전체 제거" },
          { caseName: "case3_end_gap_trap", n: 2, expected: "4", status: "PASS", note: "말단 구간 [4,9], d=10, n=1 함정" },
          { caseName: "case4_max_dist", n: 1, expected: "1000000000", status: "PASS", note: "distance=10⁹ 경계" },
          { caseName: "case5_max_50k", n: 50000, expected: "20080", status: "PASS", note: "최대 R=50,000 실측 PASS" },
        ],
        benchmarks: [
          {
            approachKey: "approach3_early_break",
            label: "Approach 3 · 조기 탈출 + 명시적 말단 검증",
            complexity: "O(R log R + R log D)",
            runs: 15,
            meanMs: 121.633,
            medianMs: 108.316,
            minMs: 75.1516,
            p95Ms: 179.3197,
            maxMs: 265.8131,
            ratioVsBest: "1.04x",
          },
          {
            approachKey: "approach2_append_dist",
            label: "Approach 2 · rocks + [distance] 통합 루프",
            complexity: "O(R log R + R log D)",
            runs: 15,
            meanMs: 99.8019,
            medianMs: 103.6533,
            minMs: 63.5939,
            p95Ms: 126.5987,
            maxMs: 148.9874,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서는 30회 탐색 중 정답 이하 구간(removed ≤ n)이 절반 이상이라 조기 탈출이 안 걸리는 루프가 많고, 조기 탈출 조건문(`if removed > n`)의 파이썬 바이트코드 분기 오버헤드 때문에 단일 루프(`rocks + [distance]`, 103.65 ms)가 오히려 4% 더 안정적이었습니다.",
      },
    ],
    interpretationNotes: [
      "Python에서 `early_break`의 `maxMs`가 265.81 ms로 일시적으로 튄 것은 OS 스케줄링 지터이며 중앙값은 108.32 ms vs 103.65 ms로 오차 범위 내입니다.",
      "Java는 JIT 최적화를 통해 50k 정렬 포함 약 7.36 ms로 Python 대비 약 14배 빠르게 실행됩니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-greedy-proof",
      title: "결정 함수 내 '왼쪽부터 제거' 탐욕 선택의 정당성 증명",
      interviewerQuestion:
        "간격이 D 미만인 인접 두 점 `(prev, rock)`이 있을 때 왜 `prev`를 지우는 대신 항상 뒤쪽 바위 `rock`을 지워도 최적해를 놓치지 않나요?",
      intent: "Parametric Search 내부 Greedy 검증 로직의 Exchange Argument 증명 능력 평가",
      keyPoints: [
        "지점 순서를 `prev2 < prev < rock < next_rock`이라 하자 (이미 `prev - prev2 ≥ D`를 만족해 `prev`를 남긴 상태)",
        "선택 A(`rock` 제거): 남은 기준점은 `prev`, 다음 간격은 `next_rock - prev`",
        "선택 B(`prev` 제거): 남은 기준점은 `rock`, 다음 간격은 `next_rock - rock`",
        "`prev < rock`이므로 항상 `next_rock - prev > next_rock - rock` → `prev`를 남기고 `rock`을 지우는 편이 이후 구간에서 간격 조건을 만족하기가 엄격히 더 유리하며 제거 개수도 동일(1개)",
      ],
      answerScript:
        "간격이 D 미만인 `(prev, rock)` 중 `prev`를 남기고 `rock`을 지우면 다음 바위까지 거리가 `next - prev`가 되어 `next - rock`보다 엄격히 깁니다. 이후 구간 조건 만족에 기준점이 왼쪽일수록 항상 유리하므로(Exchange Argument) 뒤쪽 바위 제거가 최적입니다.",
      tradeoffNote: "단, 마지막 구간 `distance - prev < D`에선 `distance`를 지울 수 없어 `prev`를 제거하지만 이미 `prev - prev2 ≥ D`이므로 연쇄 제거는 없습니다.",
    },
    {
      id: "fu-2-add-rocks-variant",
      title: "반대로 바위를 n개 '추가'해서 최대 간격을 최소화하는 문제라면?",
      interviewerQuestion:
        "문제가 바뀌어 바위를 제거하는 대신 최대 n개의 징검다리를 추가로 설치해 '최대 간격의 최솟값(Min-Max)'을 구한다면 결정 함수가 어떻게 바뀌나요?",
      intent: "Max-Min과 Min-Max Parametric Search의 대칭 구조 이해도 점검",
      keyPoints: [
        "목표 최대 간격 M을 정하면, 각 기존 간격 `gap = r_i - r_{i-1}`에 대해 모든 조각이 M 이하가 되도록 쪼개기 위해 필요한 최소 추가 바위 수는 `ceil(gap / M) - 1 = (gap - 1) // M`",
        "모든 구간의 필요 바위 수 합 `sum((gap - 1) // M) <= n`을 만족하는 **가장 작은 M**(Lower Bound)을 이분탐색으로 찾으면 됨",
        "시간복잡도는 동일하게 O(R log R + R log D)",
      ],
      answerScript:
        "Min-Max 문제로 바뀌면 '모든 간격을 M 이하로 만들기 위한 추가 바위 수 합 ≤ n'이 결정 조건이 됩니다. 각 간격 `gap`에 `(gap - 1) // M`개만 추가하면 되므로, 합이 n 이하인 가장 작은 M(Lower Bound)을 O(R log R + R log D)에 찾습니다.",
      tradeoffNote: "탐색 범위는 `lo = 1`(중복 위치 없을 때), `hi = max(gap)`으로 설정합니다.",
    },
    {
      id: "fu-3-final-gap-boundary",
      title: "마지막 바위와 도착 지점(`distance`) 사이 간격 처리 실수",
      interviewerQuestion:
        "바위를 순회하며 간격을 검사할 때 마지막 바위와 도착 지점(`distance`) 사이 구간에서 흔히 발생하는 버그는 무엇인가요?",
      intent: "경계 구간(`lastRock → distance`) 처리 및 Upper Bound 탐색 범위 검증",
      keyPoints: [
        "중간 바위는 제거할 수 있지만 도착 지점(`distance`) 자체는 제거할 수 없는 고정 벽이므로, `distance - prev < mid`일 때는 반드시 직전 바위(`prev`)를 제거해 `removed++`해야 함",
        "이를 누락하거나 루프 끝에 `rocks`에 `distance`를 sentinel로 넣었다가 `distance`를 지워버리는 구현 실수가 잦음",
        "`hi = distance`까지 탐색해야 `n == R`(모든 바위를 다 제거해 간격이 `distance`가 되는 경우)에서 정답을 놓치지 않음",
      ],
      answerScript:
        "도착점 `distance`를 sentinel로 넣고 `prev = distance`로 덮어쓰거나 마지막 구간 `distance - prev < mid` 검사를 빼먹는 실수가 흔합니다. 루프 종료 후 별도로 말단 간격을 검증하고 `n == R` 대비를 위해 `hi = distance`까지 포함해야 안전합니다.",
      tradeoffNote: "무한 루프 방지를 위해 `ans = mid; lo = mid + 1;` 형태의 안전한 Upper Bound 템플릿을 권장합니다.",
    },
  ],
};
