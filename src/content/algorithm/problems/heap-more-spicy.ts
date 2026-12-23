import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "heap-more-spicy",
  categoryId: "heap",
  title: "더 맵게",
  level: 2,
  programmersId: "42626",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42626",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "매 스텝 가장 작은 두 원소를 추출·결합할 때 반복 정렬의 O(N² log N) 병목을 최소 힙 O(N log N)으로 해소하고, 음이 아닌 수의 결합 단조성을 이용한 정렬+2큐 O(N log N) 최적화 및 long 오버플로 방어까지 설명합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(N² log N) → O(N log N) (Heap) → O(N log N) (2-Queue)",
    keyPattern: "최소 힙 반복 추출 / 단조성 2-Queue",
  },
  spec: {
    problemStatement: [
      "각 음식의 매운 정도(스코빌 지수)를 담은 정수 배열 scoville과 목표 기준치 K가 주어집니다. 모든 음식의 스코빌 지수가 K 이상이 되도록 만들기 위해, 스코빌 지수가 가장 낮은 두 음식을 골라 '가장 작은 값 + (두 번째로 작은 값 × 2)' 공식으로 하나의 새 음식으로 합치는 작업을 반복합니다.",
      "배열의 길이는 2 이상 1,000,000 이하이며, 초기 스코빌 원소는 0 이상 1,000,000 이하, 목표값 K는 0 이상 1,000,000,000 이하입니다. 최솟값이 K 이상이 되는 순간 즉시 작업을 멈추고 최소 혼합 횟수를 반환합니다.",
      "모든 음식을 하나로 합칠 때까지 반복했음에도 마지막 남은 음식의 스코빌 지수가 K 미만이라면 목표 달성이 불가능하므로 -1을 반환해야 합니다. 또한 K ≤ 10⁹ 환경에서 두 값의 결합 결과가 32비트 정수 상한을 넘을 수 있으므로 Java 구현 시 64비트 long 사용이 필수입니다.",
    ],
    sampleCases: [
      {
        input: "scoville = [1, 2, 3, 9, 10, 12]\nK = 7",
        output: "2",
        explanation:
          "1회차에 (1, 2)를 합쳐 5가 되고, 2회차에 (3, 5)를 합쳐 13이 되면 남은 원소 [9, 10, 12, 13] 모두 7 이상이므로 2를 반환합니다.",
      },
      {
        input: "scoville = [10, 12, 15]\nK = 7",
        output: "0",
        explanation:
          "초기 최솟값 10이 이미 목표치 7 이상이므로 한 번도 섞지 않고 0을 반환합니다.",
      },
      {
        input: "scoville = [1, 2]\nK = 10",
        output: "-1",
        explanation:
          "1 + 2×2 = 5로 1개만 남았으나 10 미만이므로 더 이상 섞을 수 없어 -1을 반환합니다.",
      },
    ],
    summary:
      "최소 두 원소를 추출해 `a + 2*b`로 재삽입하는 과정을 모든 원소가 K 이상이 될 때까지 반복할 때의 최소 횟수(불가능 시 -1)를 구하는 우선순위 큐 표준 문제입니다.",
    specSummary: {
      goal: "모든 음식 스코빌 지수를 K 이상으로 만드는 최소 혼합 횟수 (불가 시 -1) 반환",
      input: "스코빌 지수 배열 scoville (2 ≤ N ≤ 10⁶, 0 ≤ s ≤ 10⁶), 목표 K (0 ≤ K ≤ 10⁹)",
      output: "최소 혼합 횟수 int (달성 불가 시 -1)",
      keyConstraints: [
        "2 ≤ N ≤ 1,000,000",
        "0 ≤ K ≤ 1,000,000,000",
        "음이 아닌 정수 (단조성)",
        "Java 64비트 long 필수",
      ],
    },
    deductionFormula: {
      constraint: "N = 1,000,000",
      budget: "약 10⁷ ~ 10⁸ 연산 이내",
      targetComplexity: "O(N log N)",
    },
    edgeCaseMatrix: [
      {
        caseName: "초기 최솟값 ≥ K (또는 K=0)",
        sampleInput: "scoville = [10, 12, 15], K = 7",
        handling: "루프 조건 peek < K 거짓으로 0회 실행 후 즉시 0 반환",
      },
      {
        caseName: "전원 0 불가 케이스",
        sampleInput: "scoville = [0, 0, 0], K = 1",
        handling: "0 + 2×0 = 0 반복 후 size < 2 도달 시 -1 반환",
      },
      {
        caseName: "1회 결합 정확히 K 일치",
        sampleInput: "scoville = [1, 1], K = 3",
        handling: "1 + 2×1 = 3 >= K 달성 · 엄격 부등호(< K)로 종료해 1 반환",
      },
      {
        caseName: "32비트 int 오버플로",
        sampleInput: "K = 10⁹ 부근 결합 (10⁹ + 2×10⁹)",
        handling: "합산 결과가 3×10⁹ > 2³¹−1 초과 가능 → Java long 사용 필수",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "초기화 · min-heap 구성 (K=7)",
        arrayTitle: "scoville = [1, 2, 3, 9, 10, 12]",
        items: [
          { value: "1", state: "idle" },
          { value: "2", state: "idle" },
          { value: "3", state: "idle" },
          { value: "9", state: "idle" },
          { value: "10", state: "idle" },
          { value: "12", state: "idle" },
        ],
        mapState: [
          { key: "peek", count: 1 },
          { key: "K", count: 7 },
          { key: "mixes", count: 0, delta: "zero" },
        ],
        note: "heapify 후 최솟값 peek(1) < 7 이므로 혼합 루프 진입",
      },
      {
        step: 2,
        label: "1회차 추출 · 1, 2 pop",
        arrayTitle: "최소 두 원소 추출 (size ≥ 2)",
        items: [
          { value: "1", state: "missing" },
          { value: "2", state: "missing" },
          { value: "3", state: "idle" },
          { value: "9", state: "idle" },
          { value: "10", state: "idle" },
          { value: "12", state: "idle" },
        ],
        mapState: [
          { key: "a (min1)", count: 1, delta: "dec" },
          { key: "b (min2)", count: 2, delta: "dec" },
          { key: "heap size", count: 4, delta: "dec" },
        ],
        note: "가장 작은 1과 2를 pop해 새 스코빌 1 + 2×2 = 5 계산",
      },
      {
        step: 3,
        label: "1회차 삽입 · 5 push (mixes=1)",
        arrayTitle: "최소 힙 재정렬 ([3, 5, 10, 9, 12])",
        items: [
          { value: "5", state: "active" },
          { value: "3", state: "idle" },
          { value: "9", state: "idle" },
          { value: "10", state: "idle" },
          { value: "12", state: "idle" },
        ],
        mapState: [
          { key: "신규 스코빌", count: 5, delta: "inc" },
          { key: "peek", count: 3 },
          { key: "mixes", count: 1, delta: "inc" },
        ],
        note: "5 삽입 후 최솟값 peek(3) < 7 이므로 2회차 진행",
      },
      {
        step: 4,
        label: "2회차 추출 · 3, 5 pop",
        arrayTitle: "최소 두 원소 추출 (size ≥ 2)",
        items: [
          { value: "3", state: "missing" },
          { value: "5", state: "missing" },
          { value: "9", state: "idle" },
          { value: "10", state: "idle" },
          { value: "12", state: "idle" },
        ],
        mapState: [
          { key: "a (min1)", count: 3, delta: "dec" },
          { key: "b (min2)", count: 5, delta: "dec" },
          { key: "heap size", count: 3, delta: "dec" },
        ],
        note: "두 번째 최소 쌍 3, 5 pop → 3 + 2×5 = 13 계산",
      },
      {
        step: 5,
        label: "2회차 삽입 · 13 push (mixes=2)",
        arrayTitle: "최소 힙 재정렬 ([9, 12, 10, 13])",
        items: [
          { value: "9", state: "done" },
          { value: "10", state: "done" },
          { value: "12", state: "done" },
          { value: "13", state: "active" },
        ],
        mapState: [
          { key: "신규 스코빌", count: 13, delta: "inc" },
          { key: "peek", count: 9, delta: "inc" },
          { key: "mixes", count: 2, delta: "inc" },
        ],
        note: "13 삽입 후 새 최솟값 peek(9) ≥ 7 달성",
      },
      {
        step: 6,
        label: "종료 · peek(9) ≥ K(7) → 2 반환",
        arrayTitle: "목표 달성 완료 (mixes = 2)",
        items: [
          { value: "9", state: "done" },
          { value: "10", state: "done" },
          { value: "12", state: "done" },
          { value: "13", state: "done" },
        ],
        mapState: [
          { key: "최종 peek", count: 9, delta: "remain" },
          { key: "총 혼합 횟수", count: 2, delta: "remain" },
        ],
        note: "모든 원소가 7 이상이므로 루프를 종료하고 2 반환",
      },
    ],
    signature: {
      java: "int solve(int[] scoville, int K)",
      python: "def solve(scoville: list[int], K: int) -> int:",
    },
    inputOutput: {
      input: [
        "scoville: 각 음식의 스코빌 지수 배열 (2 ≤ N ≤ 1,000,000, 원소 0 ≤ s ≤ 1,000,000)",
        "K: 목표 스코빌 하한 (0 ≤ K ≤ 1,000,000,000)",
      ],
      output: "모든 원소가 K 이상이 되는 최소 혼합 횟수 (달성 불가 시 -1)",
    },
    constraints: [
      {
        label: "음식 개수 N",
        value: "2 ≤ N ≤ 1,000,000",
        implication: "매 스텝 정렬·선형 탐색 O(N²)는 최대 10¹² 연산으로 시간 초과 → O(N log N) 이하 필수",
      },
      {
        label: "목표 지수 K",
        value: "0 ≤ K ≤ 1,000,000,000",
        implication: "결합식 a + 2b가 3×10⁹에 근접해 32비트 int 오버플로 가능 → Java long 필수",
      },
      {
        label: "초기 지수 s",
        value: "0 ≤ s ≤ 1,000,000",
        implication: "모두 음이 아닌 정수이므로 결합값 a + 2b ≥ b ≥ a가 항상 성립해 생성값도 비감소 수열 유지",
      },
      {
        label: "불가능 조건",
        value: "원소 1개 & min < K",
        implication: "원소 2개를 꺼내기 전 size < 2 또는 peek() < K 루프 내 길이 검사를 반드시 선행",
      },
    ],
    complexityDeduction: {
      headline: "최대 N = 1,000,000 제약 → 매 추출·삽입 O(log N) 이하 필수",
      rationale: [
        "혼합 횟수는 최대 N - 1회입니다. 매 스텝 배열을 재정렬하면 O(N² log N), 선형 스캔으로 최솟값 2개를 찾아도 O(N²)로 100만 건에서 시간 초과가 확정됩니다.",
        "이진 최소 힙을 사용하면 초기 힙 구성 O(N)(Python heapify) 또는 O(N log N)(Java offer) 후 최대 N - 1회 pop·push를 각각 O(log N)에 처리하므로 전체 O(N log N)으로 통과합니다.",
        "더 나아가 모든 원소가 0 이상이므로 초기 정렬 O(N log N) 뒤 새 혼합 결과를 별도 큐에 push하면 두 큐 모두 비감소 순서를 유지해 O(N) 투-큐 병합으로 힙 재정렬 오버헤드까지 제거할 수 있습니다.",
      ],
    },
    edgeCases: [
      "이미 모든 원소가 K 이상인 경우(또는 K = 0): 루프 0회 실행 후 즉시 0 반환",
      "모든 원소가 0이고 K ≥ 1인 경우: 0 + 2×0 = 0만 반복되다 원소 1개 남아 -1 반환",
      "N = 2에서 1회 결합으로 정확히 K와 같아지는 경우([1, 1], K = 3 → 1 반환): '< K' 종료 조건 엄수",
      "Java 32비트 int 오버플로: K = 10⁹ 부근에서 10⁹-1과 10⁹ 결합 시 3×10⁹-1 > Integer.MAX_VALUE(2.14×10⁹)",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "scoville = [1, 2, 3, 9, 10, 12], K = 7",
        output: "2",
        note: "2회 혼합 후 최솟값 9 ≥ 7 달성",
      },
      {
        label: "예시 2 (무작업 0회)",
        input: "scoville = [10, 12, 15], K = 7",
        output: "0",
        note: "초기 peek() ≥ K이면 혼합 0회",
      },
      {
        label: "예시 3 (전원 0 불가)",
        input: "scoville = [0, 0, 0], K = 1",
        output: "-1",
        note: "0을 아무리 섞어도 0이므로 -1",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-rescan",
      stepLabel: "Approach 1 · Baseline",
      title: "매 스텝 배열 정렬 / 선형 최솟값 탐색",
      verdict: "baseline",
      timeComplexity: "O(N² log N) / O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "리스트에서 매번 정렬하거나 선형 스캔으로 최솟값 2개를 찾아 합친 뒤 다시 넣는 직관적인 시뮬레이션입니다.",
      interviewScript:
        "가장 단순하게는 매 반복마다 리스트를 정렬하거나 두 번 선형 탐색해 최솟값 두 개를 뽑을 수 있습니다. 하지만 N이 최대 100만이기 때문에 최악 O(N²) 연산이 10¹²에 달해 시간 초과가 납니다. 필요한 연산이 '최솟값 조회·삭제'와 '새 값 삽입'뿐이므로 최소 힙으로 전환하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "매 혼합마다 정렬(O(N² log N))·선형 탐색(O(N²)) 수행 시 N=10⁶에서 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "최솟값 추출·삽입을 최소 힙 O(log N) 또는 정렬+2-Queue O(1) 병합으로 교체.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N² log N) / O(N²) → 소규모 검증용 기준선(Oracle)으로만 사용.",
        },
      ],
      pros: [
        "직관적 기준선: 문제 정의를 그대로 옮겨 소규모 정답 검증용으로 유용",
        "추가 구조 불필요: 별도 힙/큐 라이브러리 없이 리스트 연산만으로 구현",
      ],
      cons: [
        "시간 초과 확정: N=1,000,000에서 10¹²급 연산 발생",
        "중복 정렬 낭비: 원소 1개 추가마다 기존 정렬 상태를 반복 파괴",
      ],
      snippetLang: "python",
      snippetCode: `# Baseline (O(N^2 log N) - 시간 초과)
arr = sorted(scoville)
mixes = 0
while arr[0] < K:
    if len(arr) < 2:
        return -1
    a = arr.pop(0)
    b = arr.pop(0)
    arr.append(a + 2 * b)
    arr.sort()
    mixes += 1
return mixes`,
    },
    {
      id: "approach-2-min-heap",
      stepLabel: "Approach 2 · 1차 개선 (표준 최적)",
      title: "최소 힙(PriorityQueue / heapq) + long 방어",
      verdict: "improved",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      summary:
        "모든 원소를 최소 힙에 넣은 뒤, 최솟값(peek)이 K 미만인 동안 2개를 꺼내 a + 2*b를 재삽입합니다. Java에서는 32비트 오버플로를 막기 위해 PriorityQueue<Long>을 사용합니다.",
      interviewScript:
        "최솟값 2개 추출과 1개 삽입을 반복하므로 최소 힙이 표준 해법입니다. Python은 heapq.heapify로 초기 힙을 O(N)에 구축하고, Java는 PriorityQueue<Long>으로 a + 2L * b가 int 범위를 넘어도 안전하게 처리하겠습니다. 루프 진입 조건을 'peek < K'로 두면 이미 조건을 만족한 경우 즉시 0을 반환하고, 원소가 2개 미만이면 -1을 반환합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Java PriorityQueue<Long>은 오토박싱과 힙 sift-down으로 200k 170.97 ms 소요.",
        },
        {
          cue: "전환 아이디어",
          text: "표준 최소 힙으로 O(N log N) 보장 후, 음이 아닌 수 단조성을 활용해 2-Queue로 가속 가능.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N log N)으로 100만 건 통과 · 2L long 연산으로 K=10⁹ 오버플로 방어.",
        },
      ],
      pros: [
        "범용 표준 풀이: 음수 포함 등 도메인 제약이 깨져도 그대로 동작",
        "간결한 구현: Python heapify O(N) 초기화 및 라이브코딩 안전성 우수",
      ],
      cons: [
        "박싱·캐시 열세: 200k 기준 Java PriorityQueue<Long> 170.97ms (2-Queue 대비 24.08x)",
        "오버플로 주의: Java PriorityQueue<Integer> 사용 시 a+2b 계산에서 32비트 초과",
      ],
      snippetLang: "java",
      snippetCode: `PriorityQueue<Long> pq = new PriorityQueue<>(scoville.length);
for (int s : scoville) pq.offer((long) s);
int mixes = 0;
while (pq.peek() < K) {
    if (pq.size() < 2) return -1;
    long a = pq.poll();
    long b = pq.poll();
    pq.offer(a + 2L * b);
    mixes++;
}
return mixes;`,
    },
    {
      id: "approach-3-two-queue",
      stepLabel: "Approach 3 · 심화 최적",
      title: "초기 정렬 + 단조성 2-Queue 병합",
      verdict: "optimal",
      timeComplexity: "O(N log N) (정렬 1회 + O(N) 병합)",
      spaceComplexity: "O(N)",
      summary:
        "원소가 모두 0 이상이면, 매 스텝 꺼내는 두 최솟값 (a₁ ≤ b₁)과 다음 스텝의 (a₂ ≤ b₂) 사이에 a₁ ≤ a₂, b₁ ≤ b₂가 항상 성립하므로 새로 생성되는 값 a + 2b 역시 단조 비감소 수열이 됩니다. 따라서 초기 1회 정렬 후 원배열 큐와 혼합결과 큐 두 개의 앞단만 비교해 O(1)로 추출·삽입할 수 있습니다.",
      interviewScript:
        "한 단계 더 최적화하면, 모든 스코빌 값이 음이 아니기 때문에 새로 만든 값 a+2b는 방금 꺼낸 b보다 항상 크거나 같고, 이후 만들어지는 혼합 값들도 단조 증가합니다. 따라서 처음 한 번만 배열을 정렬한 뒤 원본 큐와 혼합 큐 두 개의 head만 비교하면 힙 재정렬과 Java Long 박싱 없이 O(N) 병합으로 끝낼 수 있습니다. 실제로 20만 건에서 Java는 24.08배, Python은 2.20배 빨라졌습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "원소에 음수가 허용되는 변형 문제에선 생성값의 비감소 단조성이 깨져 적용 불가.",
        },
        {
          cue: "전환 아이디어",
          text: "1회 정렬 후 원본 큐·혼합 큐 두 head만 O(1) 비교해 힙 재정렬과 박싱 제거.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N log N) 정렬 + O(N) 병합으로 Java 24.08x(7.10 ms), Python 2.20x(98.64 ms) 가속.",
        },
      ],
      pros: [
        "압도적 실측 속도: Java 24.08x(7.10 ms), Python 2.20x(98.64 ms) 가속",
        "박싱·힙 제거: 원시 long[] 배열만으로 구현해 GC 압박 및 maxMs 스파이크 최소화",
      ],
      cons: [
        "비음수 전제 필수: 음수 스코빌이 허용되면 단조성이 깨져 최소 힙 필수",
        "투 포인터 분기: 두 큐 공백 여부를 다루는 코드가 heapq 대비 다소 김",
      ],
      snippetLang: "java",
      snippetCode: `Arrays.sort(sorted);
long[] mixed = new long[n];
int oHead = 0, mHead = 0, mTail = 0, mixes = 0;
// 두 큐 head 중 작은 값 2개를 O(1)로 꺼내 mixed[mTail++]에 a + 2L * b 적재`,
    },
  ],
  implementations: [
    {
      id: "java-two-queue",
      language: "java",
      approachId: "approach-3-two-queue",
      label: "Approach 3 · 정렬 + 2-Queue (최고 속도)",
      complexity: "O(N log N) sort + O(N) merge / O(N) space",
      notes:
        "원시 배열 정렬 후 long[] 혼합 큐를 투 포인터로 소비해 박싱과 힙 연산을 제거한 구현입니다. 200k 기준 중앙값 7.10 ms로 PriorityQueue<Long>(170.97 ms)보다 24.08배 빠릅니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int solveTwoQueue(int[] scoville, int K) {
        int[] sorted = scoville.clone();
        Arrays.sort(sorted);
        int n = sorted.length;
        long[] mixed = new long[n];
        int oHead = 0, mHead = 0, mTail = 0;
        int mixes = 0;

        while ((n - oHead) + (mTail - mHead) > 0) {
            long minVal = (mHead == mTail) ? sorted[oHead]
                : (oHead == n) ? mixed[mHead]
                : Math.min(sorted[oHead], mixed[mHead]);
            if (minVal >= K) {
                return mixes;
            }
            if ((n - oHead) + (mTail - mHead) < 2) {
                return -1;
            }
            long a = (mHead == mTail || (oHead < n && sorted[oHead] <= mixed[mHead]))
                ? sorted[oHead++] : mixed[mHead++];
            long b = (mHead == mTail || (oHead < n && sorted[oHead] <= mixed[mHead]))
                ? sorted[oHead++] : mixed[mHead++];
            mixed[mTail++] = a + 2L * b;
            mixes++;
        }
        return -1;
    }
}`,
    },
    {
      id: "java-min-heap",
      language: "java",
      approachId: "approach-2-min-heap",
      label: "Approach 2 · PriorityQueue<Long> (표준)",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "가장 직관적인 표준 힙 풀이입니다. 32비트 int 오버플로를 방지하기 위해 PriorityQueue<Long>과 2L 곱셈을 사용합니다.",
      code: `import java.util.PriorityQueue;

public class Solution {
    public int solveHeap(int[] scoville, int K) {
        PriorityQueue<Long> pq = new PriorityQueue<>(scoville.length);
        for (int s : scoville) {
            pq.offer((long) s);
        }
        int mixes = 0;
        while (pq.peek() < K) {
            if (pq.size() < 2) {
                return -1;
            }
            long a = pq.poll();
            long b = pq.poll();
            pq.offer(a + 2L * b);
            mixes++;
        }
        return mixes;
    }
}`,
    },
    {
      id: "python-two-queue",
      language: "python",
      approachId: "approach-3-two-queue",
      label: "Approach 3 · 정렬 + deque 2개 (최고 속도)",
      complexity: "O(N log N) sort + O(N) merge / O(N) space",
      notes:
        "Python에서도 C 구현 Timsort 1회 + deque 양단 팝 조합이 heapq 루프보다 2.20배 빠릅니다(200k 기준 98.64 ms vs 217.42 ms).",
      code: `from collections import deque


def solve_two_queue(scoville: list[int], K: int) -> int:
    orig = deque(sorted(scoville))
    mixed: deque[int] = deque()
    mixes = 0

    def pop_min() -> int:
        if not mixed:
            return orig.popleft()
        if not orig:
            return mixed.popleft()
        return orig.popleft() if orig[0] <= mixed[0] else mixed.popleft()

    def peek_min() -> int:
        if not mixed:
            return orig[0]
        if not orig:
            return mixed[0]
        return orig[0] if orig[0] <= mixed[0] else mixed[0]

    while len(orig) + len(mixed) > 0 and peek_min() < K:
        if len(orig) + len(mixed) < 2:
            return -1
        a = pop_min()
        b = pop_min()
        mixed.append(a + 2 * b)
        mixes += 1
    return mixes`,
    },
    {
      id: "python-heapq",
      language: "python",
      approachId: "approach-2-min-heap",
      label: "Approach 2 · heapq (표준)",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "Python 임의 정밀도 정수 덕분에 오버플로 걱정이 없고 heapify가 O(N)으로 동작해 라이브코딩에서 가장 안전하게 작성할 수 있습니다.",
      code: `import heapq


def solve_heap(scoville: list[int], K: int) -> int:
    heap = list(scoville)
    heapq.heapify(heap)
    mixes = 0
    while heap[0] < K:
        if len(heap) < 2:
            return -1
        a = heapq.heappop(heap)
        b = heapq.heappop(heap)
        heapq.heappush(heap, a + 2 * b)
        mixes += 1
    return mixes`,
    },
  ],
  dryRun: {
    title: "기본 케이스 최소 힙 상태 추적 (Dry-Run)",
    inputDescription: "scoville = [1, 2, 3, 9, 10, 12], K = 7",
    expectedOutput: "2",
    steps: [
      {
        step: 1,
        phase: "초기화",
        action: "heapify([1, 2, 3, 9, 10, 12])",
        state: "heap = [1, 2, 3, 9, 10, 12], mixes = 0",
        note: "최솟값 peek = 1 < 7 이므로 루프 진입",
      },
      {
        step: 2,
        phase: "1회차 추출",
        action: "a = pop() → 1, b = pop() → 2",
        state: "heap = [3, 9, 10, 12]",
        note: "size ≥ 2 확인 후 두 최솟값 추출",
      },
      {
        step: 3,
        phase: "1회차 삽입",
        action: "push(1 + 2×2 = 5)",
        state: "heap = [3, 5, 10, 9, 12], mixes = 1",
        note: "최솟값 peek = 3 < 7 이므로 계속 진행",
      },
      {
        step: 4,
        phase: "2회차 추출",
        action: "a = pop() → 3, b = pop() → 5",
        state: "heap = [9, 12, 10]",
        note: "두 번째 혼합 수행",
      },
      {
        step: 5,
        phase: "2회차 삽입",
        action: "push(3 + 2×5 = 13)",
        state: "heap = [9, 12, 10, 13], mixes = 2",
        note: "최솟값 peek = 9 ≥ 7 → 루프 종료",
      },
      {
        step: 6,
        phase: "결과 반환",
        action: "return mixes",
        state: "return 2",
        note: "총 2회 혼합으로 모든 원소 K 이상 달성",
      },
    ],
    resultSummary:
      "최솟값 2개 추출과 1개 재삽입을 2회 반복해 모든 원소가 7 이상(최소 9)이 되는 시점을 즉시 감지했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 200000,
      nCompletion: 199985,
      nameLength: 10,
      uniqueNames: 1001,
      duplicateEntries: 198999,
      missingName: "K=1,000,000,000 (ans=199985)",
      description:
        "200,000개 원소(값 범위 0..1,000, seed=42626), 목표치 K=1,000,000,000 조건으로 199,985회 혼합이 발생하는 대규모 최악 케이스(Java PriorityQueue<Long> 박싱 및 힙 깊이 스트레스)를 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 6, expected: "2", status: "PASS", note: "기본 예시 ([1,2,3,9,10,12], K=7)" },
          { caseName: "case2_already_ok", n: 3, expected: "0", status: "PASS", note: "초기 최솟값 ≥ K → 0회" },
          { caseName: "case3_impossible", n: 2, expected: "-1", status: "PASS", note: "1개 남아 K 미달 → -1" },
          { caseName: "case4_all_zeros", n: 3, expected: "-1", status: "PASS", note: "전원 0, K=1 → -1" },
          { caseName: "case5_min_exact", n: 2, expected: "1", status: "PASS", note: "[1,1], K=3 경계 정확 일치" },
          { caseName: "case6_overflow_check", n: 3, expected: "1", status: "PASS", note: "10^9 결합 32-bit int 초과 검증" },
          { caseName: "case7_large_200k", n: 200000, expected: "199985", status: "PASS", note: "N=200,000, K=10^9 대규모 검증" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_min_heap",
            label: "Approach 2 · PriorityQueue<Long>",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 200.8335,
            medianMs: 170.9688,
            minMs: 93.6727,
            p95Ms: 369.518,
            maxMs: 428.3575,
            ratioVsBest: "24.08x",
          },
          {
            approachKey: "approach3_two_queue",
            label: "Approach 3 · 정렬 + 2-Queue",
            complexity: "O(N log N) + O(N)",
            runs: 20,
            meanMs: 7.4198,
            medianMs: 7.1013,
            minMs: 6.832,
            p95Ms: 9.149,
            maxMs: 9.6849,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "중앙값 기준 정렬+2-Queue(7.10 ms)가 PriorityQueue<Long>(170.97 ms)보다 24.08배 빠릅니다. Long 오토박싱 제거와 순차 배열 캐시 적중 효과입니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 6, expected: "2", status: "PASS", note: "기본 예시" },
          { caseName: "case2_already_ok", n: 3, expected: "0", status: "PASS", note: "초기 최솟값 ≥ K → 0회" },
          { caseName: "case3_impossible", n: 2, expected: "-1", status: "PASS", note: "목표 미달 → -1" },
          { caseName: "case4_all_zeros", n: 3, expected: "-1", status: "PASS", note: "전원 0, K=1 → -1" },
          { caseName: "case5_min_exact", n: 2, expected: "1", status: "PASS", note: "[1,1], K=3 경계" },
          { caseName: "case6_large_200k", n: 200000, expected: "199985", status: "PASS", note: "N=200,000, K=10^9 대규모 검증" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_min_heap",
            label: "Approach 2 · heapq",
            complexity: "O(N log N)",
            runs: 15,
            meanMs: 204.1855,
            medianMs: 217.417,
            minMs: 159.6847,
            p95Ms: 235.0902,
            maxMs: 239.2544,
            ratioVsBest: "2.20x",
          },
          {
            approachKey: "approach3_two_queue",
            label: "Approach 3 · sorted + deque 2-Queue",
            complexity: "O(N log N) + O(N)",
            runs: 15,
            meanMs: 97.6571,
            medianMs: 98.6398,
            minMs: 93.2599,
            p95Ms: 101.0931,
            maxMs: 101.1214,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서도 Timsort(C 구현) 1회 후 deque 2개 팝(98.64 ms)이 heapq 루프(217.42 ms)보다 2.20배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "모든 수치는 로컬(OpenJDK 26.0.2.1 / Python 3.14.4)에서 동일 조건(N=200,000, seed=42626)으로 실행한 실측값입니다.",
      "Java PriorityQueue<Long>은 20회 실행 중 GC 영향으로 maxMs가 428.36 ms까지 상승했으나 2-Queue는 원시 long[]만 사용해 maxMs 9.68 ms로 매우 안정적입니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-monotonicity-proof",
      title: "2-Queue 방식의 단조성 증명과 음수 입력 시 한계",
      interviewerQuestion:
        "정렬 후 두 개의 큐만 쓰는 방식이 왜 항상 힙과 동일한 결과를 보장하나요? 만약 스코빌 지수에 음수가 허용된다면 어떻게 되나요?",
      intent: "자료구조 최적화의 수학적 전제 조건을 정확히 이해하고 있는지 검증",
      keyPoints: [
        "스텝 t에서 뽑은 두 최솟값 (a_t ≤ b_t) 이후 남아 있는 모든 원소는 b_t 이상이며, 새로 삽입된 a_t + 2b_t 역시 b_t ≥ 0이면 b_t 이상임",
        "따라서 다음 스텝의 두 최솟값 (a_{t+1} ≤ b_{t+1})은 a_t ≤ a_{t+1}, b_t ≤ b_{t+1}을 만족해 a_t + 2b_t ≤ a_{t+1} + 2b_{t+1}이 성립",
        "하지만 음수가 허용되면 예: (-5, -1) → -5 + 2(-1) = -7 < -5로 생성값이 기존값보다 작아져 혼합 큐의 단조성이 깨지므로 최소 힙(PriorityQueue)으로 되돌아가야 함",
      ],
      answerScript:
        "모든 원소가 0 이상이면 방금 꺼낸 `b` 이상인 값만 남아 다음 스텝의 두 최솟값도 이전 회차 이상이 되므로, 결합값 `a + 2b` 역시 비감소 수열을 이룹니다. 반면 음수가 허용되면 `(-5, -1) → -7`처럼 더 작은 값이 새로 생겨 단조성이 깨지므로 반드시 최소 힙을 써야 합니다.",
      tradeoffNote: "최소 힙은 도메인 부호 제약 없이 범용 동작하지만, 비음수 조건이 보장될 때는 2-Queue가 박싱과 log N 힙 연산을 모두 제거합니다.",
    },
    {
      id: "fu-2-overflow",
      title: "Java PriorityQueue 박싱 비용과 Primitive Min-Heap",
      interviewerQuestion:
        "20만 건에서 Java PriorityQueue<Long>이 170ms나 걸린 주된 이유와, 힙 구조를 유지하면서 이를 줄이려면 어떻게 해야 하나요?",
      intent: "JVM 객체 오버헤드(Boxing, 포인터 체이싱)와 대안 설계 이해도 확인",
      keyPoints: [
        "PriorityQueue<Long>은 원소마다 16~24바이트 Long 객체 힙 할당 및 캐시 미스를 유발",
        "힙 구조를 꼭 유지해야 하는 동적 스트림 환경이라면 primitive long[] 기반 커스텀 binary heap 또는 4-ary heap으로 박싱을 제거 가능",
        "또한 K 이상인 원소는 힙에 더 이상 섞일 대상이 아니거나, K를 넘는 값이 나온 뒤에는 size가 줄어들수록 상한만 체크하면 됨",
      ],
      answerScript:
        "원소마다 Long 객체 오토박싱에 따른 힙 할당과 포인터 역참조 캐시 미스가 겹쳤기 때문입니다. 동적 스트림에서 힙을 유지해야 한다면 primitive `long[]` 커스텀 이진 힙으로 박싱을 없애거나, K 이상 원소는 1개 존재 플래그만 별도 관리해 힙 크기를 줄입니다.",
      tradeoffNote: "K 이상 원소는 한 번 존재 여부(boolean)만 추적해도 불가능(-1) 판정과 종료 조건을 힙 크기를 크게 줄인 채 처리할 수 있습니다.",
    },
    {
      id: "fu-3-k-merge",
      title: "한 번에 2개가 아니라 M개씩 섞는 일반화",
      interviewerQuestion:
        "가장 안 매운 음식 M개를 꺼내 가중합을 구하는 문제로 확장된다면 복잡도와 불가능 조건이 어떻게 바뀌나요?",
      intent: "문제 일반화 능력과 엣지 조건(모듈로/잔여 원소) 처리 점검",
      keyPoints: [
        "혼합 1회당 원소 수가 M-1개 감소하므로 최대 (N-1)/(M-1)회 반복, 시간복잡도는 여전히 O(N log N)",
        "불가능 조건: peek() < K인 상태에서 힙 크기가 M 미만이면 더 이상 M개를 묶을 수 없으므로 -1 반환",
        "가중치 계수가 모두 양수이고 ≥ 1이면 여전히 단조성이 유지되는지 가중치 조건 확인 필요",
      ],
      answerScript:
        "매 회차 M개를 꺼내 1개를 넣으므로 원소가 M−1개씩 줄어 반복 횟수는 감소하고 복잡도는 O(N log N)을 유지합니다. 루프 내 불가능 조건만 `pq.size() < M`일 때 `-1`을 반환하도록 바꾸면 동일하게 동작합니다.",
      tradeoffNote: "마지막 남은 원소가 M개 미만일 때 일부만 섞는 것이 허용되는지 여부는 스펙에 따라 다르므로 면접 시 확인이 필요합니다.",
    },
  ],
};
