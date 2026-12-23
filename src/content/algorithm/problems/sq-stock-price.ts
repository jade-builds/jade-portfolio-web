import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "sq-stock-price",
  categoryId: "stack-queue",
  title: "주식가격",
  level: 2,
  programmersId: "42584",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42584",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "이중 루프 O(N²) 풀이를 '인덱스 기반 단조 비내림(증가) 스택(Monotonic Stack)'으로 O(N) 전환하고, 10만 건에서 Java ArrayDeque<Integer> 박싱 대신 원시 int[] 스택으로 6.96배 속도를 높이는 실전 최적화까지 완성합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(N²) → O(N) ArrayDeque<Integer> 단조 스택 → O(N) 원시 int[] 단조 스택",
    keyPattern: "단조 증가 스택 (Monotonic Increasing Stack, Next Smaller Element)",
  },
  spec: {
    problemStatement: [
      "초 단위로 기록된 주식 가격 정수 배열 prices가 주어질 때, 각 시점 i(0 ≤ i < N)마다 그 시점 이후로 가격이 처음으로 떨어지기 전까지 몇 초 동안 가격이 떨어지지 않았는지(유지 또는 상승한 기간) 배열로 반환해야 합니다.",
      "핵심 경계 조건은 가격이 떨어진 바로 그 순간까지의 1초도 유지 기간에 포함된다는 점입니다. 예를 들어 prices = [5, 1]일 때, 0초 시점(가격 5)은 1초 뒤(가격 1)에 즉시 떨어졌지만 1초 동안 버틴 것으로 간주해 answer[0] = 1이 됩니다. 마지막 시점 N-1은 이후 시간이 없으므로 항상 0입니다.",
      "N이 최대 100,000이므로 가격이 계속 오르는 입력에서 이중 루프는 약 5×10⁹회 비교로 시간 초과 위험이 있습니다. 아직 가격이 떨어지지 않은 시점의 '인덱스'만 단조 비내림 스택에 보관하면 각 원소가 최대 1회 push, 1회 pop되어 O(N)에 해결됩니다.",
    ],
    sampleCases: [
      {
        input: "prices = [1, 2, 3, 2, 3]",
        output: "[4, 3, 1, 1, 0]",
        explanation:
          "시점 0(1)은 끝까지 1 이상이므로 4초, 시점 1(2)은 끝까지 2 이상이므로 3초, 시점 2(3)은 3초 시점(가격 2)에 떨어져 1초, 시점 3(2)은 1초, 시점 4(3)은 0초입니다.",
      },
      {
        input: "prices = [3, 3, 3, 3]",
        output: "[3, 2, 1, 0]",
        explanation:
          "가격이 동일한 경우는 하락이 아니므로 모든 시점이 끝까지 버틴 시간(3, 2, 1, 0초)을 반환합니다.",
      },
    ],
    summary:
      "각 시점의 주식 가격이 자신보다 낮은 가격을 처음 만날 때까지 걸리는 초(없으면 끝까지의 초)를 배열로 반환합니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    specSummary: {
      goal: "각 시점 i 이후 가격이 떨어지지 않은(유지/상승) 초 단위 기간 계산",
      input: "prices: 초 단위 주식 가격 배열 (2 ≤ N ≤ 100,000, 1 ≤ p ≤ 10,000)",
      output: "시점별 유지 기간(초)을 담은 길이 N 정수 배열",
      keyConstraints: [
        "2 ≤ N ≤ 100,000",
        "동일 가격 유지 인정",
        "하락 순간 1초 포함",
        "스택에 인덱스 저장",
      ],
    },
    deductionFormula: {
      constraint: "N = 100,000 (우상향 최악)",
      budget: "O(N²) 5×10⁹ 회피 → 단일 패스",
      targetComplexity: "O(N) 단조 증가 스택",
    },
    edgeCaseMatrix: [
      {
        caseName: "동일 가격 연속",
        sampleInput: "[3, 3, 3, 3]",
        handling: "동점은 하락이 아니므로 엄격 부등호(>)만 pop → [3, 2, 1, 0]",
      },
      {
        caseName: "즉시 연속 하락",
        sampleInput: "[5, 4, 3, 2, 1]",
        handling: "1초 뒤 떨어져도 1초 유지 인정 → [1, 1, 1, 1, 0]",
      },
      {
        caseName: "최소 길이 N=2",
        sampleInput: "[5, 1]",
        handling: "시점 0은 1초 후 하락(1), 마지막 시점 1은 항상 0 → [1, 0]",
      },
      {
        caseName: "잔여 스택 정산",
        sampleInput: "단조 비내림 입력 [1, 2, ...]",
        handling: "루프 종료 후 남은 인덱스를 (N - 1) - idx로 일괄 정산 필수",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "i = 0 (p=1) · 스택 비어 push(0)",
        arrayTitle: "prices = [1, 2, 3, 2, 3] (단조 증가 스택)",
        items: [
          { value: "1 (i=0)", state: "active" },
          { value: "2 (i=1)", state: "idle" },
          { value: "3 (i=2)", state: "idle" },
          { value: "2 (i=3)", state: "idle" },
          { value: "3 (i=4)", state: "idle" },
        ],
        mapState: [{ key: "stack top (idx 0)", count: 1, delta: "inc" }],
        note: "스택이 비어 있으므로 인덱스 0(가격 1) push",
      },
      {
        step: 2,
        label: "i = 1 (p=2) · 단조 유지 push(1)",
        arrayTitle: "prices = [1, 2, 3, 2, 3]",
        items: [
          { value: "1 (i=0)", state: "done" },
          { value: "2 (i=1)", state: "active" },
          { value: "3 (i=2)", state: "idle" },
          { value: "2 (i=3)", state: "idle" },
          { value: "3 (i=4)", state: "idle" },
        ],
        mapState: [
          { key: "idx 0 (p=1)", count: 1 },
          { key: "stack top (idx 1)", count: 2, delta: "inc" },
        ],
        note: "prices[0](1) ≤ 2 이므로 하락 아님 → 인덱스 1 push",
      },
      {
        step: 3,
        label: "i = 2 (p=3) · 단조 유지 push(2)",
        arrayTitle: "prices = [1, 2, 3, 2, 3]",
        items: [
          { value: "1 (i=0)", state: "done" },
          { value: "2 (i=1)", state: "done" },
          { value: "3 (i=2)", state: "active" },
          { value: "2 (i=3)", state: "idle" },
          { value: "3 (i=4)", state: "idle" },
        ],
        mapState: [
          { key: "idx 0 (p=1)", count: 1 },
          { key: "idx 1 (p=2)", count: 2 },
          { key: "stack top (idx 2)", count: 3, delta: "inc" },
        ],
        note: "prices[1](2) ≤ 3 이므로 단조 비내림 유지 → 인덱스 2 push",
      },
      {
        step: 4,
        label: "i = 3 (p=2) · 하락 감지 pop(2) → ans[2]=1",
        arrayTitle: "prices = [1, 2, 3, 2, 3] (3 > 2 하락 확정)",
        items: [
          { value: "1 (i=0)", state: "done" },
          { value: "2 (i=1)", state: "done" },
          { value: "3 (i=2)", state: "missing" },
          { value: "2 (i=3)", state: "active" },
          { value: "3 (i=4)", state: "idle" },
        ],
        mapState: [
          { key: "ans[2] (3→2)", count: 1, delta: "dec" },
          { key: "stack top (idx 3)", count: 2, delta: "inc" },
        ],
        note: "prices[2](3) > 2 → pop(2), ans[2]=3-2=1 확정. 동점 idx 1(2)은 유지 후 push(3)",
      },
      {
        step: 5,
        label: "i = 4 (p=3) · 순회 종료 push(4)",
        arrayTitle: "prices = [1, 2, 3, 2, 3]",
        items: [
          { value: "1 (i=0)", state: "done" },
          { value: "2 (i=1)", state: "done" },
          { value: "3 (i=2)", state: "done" },
          { value: "2 (i=3)", state: "done" },
          { value: "3 (i=4)", state: "active" },
        ],
        mapState: [
          { key: "stack 잔여 수", count: 4, delta: "inc" },
          { key: "ans[2]", count: 1 },
        ],
        note: "prices[3](2) ≤ 3 → push(4), 잔여 스택 [0, 1, 3, 4]로 순회 완료",
      },
      {
        step: 6,
        label: "잔여 스택 정산 · last = 4 일괄 계산",
        arrayTitle: "최종 결과 ans = [4, 3, 1, 1, 0]",
        items: [
          { value: "ans[0]=4", state: "done" },
          { value: "ans[1]=3", state: "done" },
          { value: "ans[2]=1", state: "missing" },
          { value: "ans[3]=1", state: "done" },
          { value: "ans[4]=0", state: "done" },
        ],
        mapState: [
          { key: "ans[0] (4-0)", count: 4, delta: "remain" },
          { key: "ans[1] (4-1)", count: 3, delta: "remain" },
          { key: "ans[3] (4-3)", count: 1, delta: "remain" },
          { key: "ans[4] (4-4)", count: 0, delta: "zero" },
        ],
        note: "잔여 인덱스 (N-1)-idx 정산 완료 → [4, 3, 1, 1, 0] 반환",
      },
    ],
    signature: {
      java: "int[] solution(int[] prices)",
      python: "def solution(prices: list[int]) -> list[int]:",
    },
    inputOutput: {
      input: ["prices: 초 단위 주식 가격 배열 (2 ≤ N ≤ 100,000, 각 값 1 ≤ p ≤ 10,000)"],
      output: "각 시점별로 가격이 떨어지지 않은 기간(초)을 담은 동일 길이 정수 배열",
    },
    constraints: [
      {
        label: "배열 길이 N",
        value: "2 ≤ N ≤ 100,000",
        implication: "단조 비내림(오름차순) 최악 입력에서 이중 루프는 N(N-1)/2 ≈ 5×10⁹ 연산 → O(N) 단조 스택 필수",
      },
      {
        label: "가격 범위",
        value: "1 ≤ prices[i] ≤ 10,000",
        implication: "오버플로 없음. 스택에는 가격 값이 아니라 반드시 '인덱스'를 저장해야 경과 시간 `i - idx` 계산 가능",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 패턴: Next Smaller Element → 단조 스택 O(N)",
      rationale: [
        "각 인덱스 i에 대해 'i 이후 최초로 prices[j] < prices[i]가 되는 j'를 찾는 문제입니다(없으면 j = N - 1).",
        "이중 루프는 단조 증가 입력 [1, 2, ..., 100000]에서 break 없이 끝까지 돌아 O(N²) 시간 초과를 유발합니다.",
        "스택에 아직 하락을 만나지 못한 인덱스들을 쌓아두면, 스택 내부의 가격들은 자연스럽게 단조 비내림(`<=`) 순서를 유지합니다. 현재 가격 `prices[i]`가 `prices[stack.peek()]`보다 엄격히 작을 때만 pop하며 `answer[idx] = i - idx`를 확정하고, 끝까지 남은 인덱스는 `(N - 1) - idx`로 처리하면 모든 원소가 최대 1회 push, 1회 pop되어 정확히 O(N)입니다.",
      ],
    },
    edgeCases: [
      "동일 가격 유지: [3, 3, 3, 3] → 떨어지지 않은 것이므로 pop하지 않고 끝까지 유지 → [3, 2, 1, 0] (`prices[top] > price` 엄격 부등호 필수!)",
      "즉시 하락: [5, 4, 3, 2, 1] → 1초 뒤 바로 떨어져도 기간은 1초 → [1, 1, 1, 1, 0]",
      "최소 길이 N = 2: [5, 1] → [1, 0]",
      "루프 종료 후 잔여 스택 flush: 끝까지 떨어지지 않은 인덱스들을 `(N - 1) - idx`로 정산하는 후처리 누락 주의",
    ],
    examples: [
      { label: "예시 1 (기본)", input: "prices = [1, 2, 3, 2, 3]", output: "[4, 3, 1, 1, 0]", note: "2번 시점만 중간 하락" },
      { label: "예시 2 (동일 가격 연속)", input: "prices = [3, 3, 3, 3]", output: "[3, 2, 1, 0]", note: "같을 때는 하락이 아님" },
      { label: "예시 3 (단조 하락)", input: "prices = [5, 4, 3, 2, 1]", output: "[1, 1, 1, 1, 0]", note: "매 시점 1초 후 즉시 하락" },
    ],
  },
  approaches: [
    {
      id: "approach-1-bruteforce",
      stepLabel: "Approach 1 · Baseline",
      title: "이중 루프로 각 시점마다 첫 하락 지점 탐색",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1) 보조 공간",
      summary:
        "각 인덱스 i에 대해 j = i+1부터 순회하며 `cnt++` 하다가 `prices[j] < prices[i]`를 만나면 즉시 break합니다. (실제 단조 증가 최악 케이스 10만 건에서는 약 5×10⁹회 비교 발생)",
      interviewScript:
        "가장 먼저 떠오르는 기준선은 각 시점 i마다 i+1부터 오른쪽으로 스캔하면서 가격이 떨어지는 순간 break하는 이중 루프 O(N²) 풀이입니다. 랜덤 데이터에서는 조기 break가 자주 걸려 빨라 보일 수 있지만, 주가가 계속 우상향하는 단조 비내림 입력 100,000건에서는 break가 단 한 번도 걸리지 않아 약 50억 번 비교가 일어납니다. 따라서 아직 하락하지 않은 시점만 스택에 보관하는 단조 스택으로 O(N)까지 줄이겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "우상향 단조 입력 10만 건에서 조기 break 없이 약 5×10⁹회 비교로 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "아직 하락하지 않은 인덱스만 단조 비내림 스택에 모아 O(N) 일괄 정산.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²) → N=3,000에서도 Python 단조 스택 대비 714.35배 느린 기준선.",
        },
      ],
      pros: [
        "오라클 활용: 추가 자료구조 없이 소규모 랜덤 교차 검증에 적합",
      ],
      cons: [
        "우상향 최악: N=3,000에서도 단조 스택 대비 Python 714.35x 느림",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline: 단조 비내림 입력(100k)에서 O(N^2) = 5e9 연산으로 위험
for (int i = 0; i < n; i++) {
    int cnt = 0;
    for (int j = i + 1; j < n; j++) {
        cnt++;
        if (prices[j] < prices[i]) break;
    }
    ans[i] = cnt;
}`,
    },
    {
      id: "approach-2-deque-stack",
      stepLabel: "Approach 2 · 1차 개선",
      title: "ArrayDeque<Integer> 단조 증가 스택",
      verdict: "improved",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "아직 가격이 떨어지지 않은 시점의 인덱스를 `ArrayDeque<Integer>`에 보관합니다. `prices[stack.peek()] > prices[i]`인 동안 pop하여 `ans[idx] = i - idx`를 확정합니다.",
      interviewScript:
        "단조 스택의 핵심은 스택에 인덱스만 저장하되, 스택 맨 위 인덱스의 가격이 현재 가격보다 클 때만 꺼내서 기간 `i - idx`를 확정하는 것입니다. 모든 인덱스가 스택에 정확히 한 번 들어가고 한 번 나오므로 전체 시간복잡도는 O(N)으로 떨어집니다. 여기서 Java 성능을 더 끌어올리려면 `ArrayDeque<Integer>`의 10만 개 Integer 오토박싱을 원시 `int[]` 배열 스택으로 치환하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Java ArrayDeque<Integer>는 10만 건 Integer 박싱으로 2.69 ms 소요.",
        },
        {
          cue: "전환 아이디어",
          text: "prices[top] > prices[i]일 때만 pop해 경과 시간 i − idx를 즉시 확정.",
        },
        {
          cue: "복잡도 근거",
          text: "push N회 + pop ≤ N회 = 분할상환 O(N) · Python list로 8.97 ms 통과.",
        },
      ],
      pros: [
        "선형 전환: 이중 루프 O(N²)를 완전한 분할상환 O(N)으로 해결",
        "Python 적합: list 동적 스택으로 10만 건 8.97 ms 달성",
      ],
      cons: [
        "Java 박싱: ArrayDeque<Integer> 오토박싱 비용으로 2.69 ms 소요",
      ],
      snippetLang: "java",
      snippetCode: `Deque<Integer> stack = new ArrayDeque<>(n);
for (int i = 0; i < n; i++) {
    while (!stack.isEmpty() && prices[stack.peek()] > prices[i]) {
        int idx = stack.pop();
        ans[idx] = i - idx;
    }
    stack.push(i);
}
while (!stack.isEmpty()) {
    int idx = stack.pop();
    ans[idx] = (n - 1) - idx;
}`,
    },
    {
      id: "approach-3-primitive-stack",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "원시 int[] 배열 기반 단조 증가 스택 (무박싱)",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "크기 N짜리 고정 원시 배열 `int[] stack = new int[n]`과 `top = 0` 포인터로 스택을 직접 구현합니다. 스택 오버플로 위험도 없고(최대 N개만 push), 힙 객체 박싱이 0건입니다.",
      interviewScript:
        "스택에 들어가는 최대 원소 수가 N개이므로 `new int[n]`과 `top` 포인터 하나로 스택을 대체하면 Integer 박싱과 덱 리사이징을 완전히 없앨 수 있습니다. 실측 결과 N=100,000 단조 비내림 최악 입력에서 `ArrayDeque<Integer>`(2.6887 ms)보다 6.96배 빠른 0.3861 ms에 통과했습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "최대 스택 크기가 N 이내라는 사전 보장이 있을 때만 고정 배열 적용 가능.",
        },
        {
          cue: "전환 아이디어",
          text: "크기 N 원시 int[] + top 포인터로 힙 객체 박싱과 리사이징 완전 제거.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간 · Java 100k 최악 0.3861 ms(ArrayDeque 대비 6.96x 고속화).",
        },
      ],
      pros: [
        "무박싱 최고속: Java 0.3861 ms(ArrayDeque 대비 6.96x 가속)",
        "캐시 지역성: 연속 int[] 메모리로 GC·리사이징 0건",
      ],
      cons: [
        "고정 크기 전제: 최대 푸시 횟수가 N 이하인 문제에서만 안전",
      ],
      snippetLang: "java",
      snippetCode: `int[] ans = new int[n];
int[] stack = new int[n];
int top = 0;
for (int i = 0; i < n; i++) {
    while (top > 0 && prices[stack[top - 1]] > prices[i]) {
        int idx = stack[--top];
        ans[idx] = i - idx;
    }
    stack[top++] = i;
}
int last = n - 1;
while (top > 0) {
    int idx = stack[--top];
    ans[idx] = last - idx;
}`,
    },
  ],
  implementations: [
    {
      id: "java-primitive-stack",
      language: "java",
      approachId: "approach-3-primitive-stack",
      label: "Approach 3 · 원시 int[] 단조 스택 (권장)",
      complexity: "O(N) time / O(N) space",
      notes:
        "인덱스만 다루는 원시 스택으로 10만 건 단조 비내림 최악 입력을 0.3861 ms에 처리했습니다(`ArrayDeque<Integer>` 대비 6.96배 빠름).",
      code: `public class Solution {
    public int[] solution(int[] prices) {
        int n = prices.length;
        int[] ans = new int[n];
        int[] stack = new int[n];
        int top = 0;

        for (int i = 0; i < n; i++) {
            while (top > 0 && prices[stack[top - 1]] > prices[i]) {
                int idx = stack[--top];
                ans[idx] = i - idx;
            }
            stack[top++] = i;
        }

        int last = n - 1;
        while (top > 0) {
            int idx = stack[--top];
            ans[idx] = last - idx;
        }
        return ans;
    }
}`,
    },
    {
      id: "java-deque-stack",
      language: "java",
      approachId: "approach-2-deque-stack",
      label: "Approach 2 · ArrayDeque<Integer> 단조 스택",
      complexity: "O(N) time / O(N) space",
      notes:
        "표준 컬렉션 API를 사용한 정석 단조 스택 코드입니다. 실측 중앙값은 2.6887 ms입니다.",
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class Solution {
    public int[] solutionDeque(int[] prices) {
        int n = prices.length;
        int[] ans = new int[n];
        Deque<Integer> stack = new ArrayDeque<>(n);

        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && prices[stack.peek()] > prices[i]) {
                int idx = stack.pop();
                ans[idx] = i - idx;
            }
            stack.push(i);
        }

        int last = n - 1;
        while (!stack.isEmpty()) {
            int idx = stack.pop();
            ans[idx] = last - idx;
        }
        return ans;
    }
}`,
    },
    {
      id: "python-monotonic-stack",
      language: "python",
      approachId: "approach-2-deque-stack",
      label: "Approach 2/3 · list 인덱스 단조 스택 (권장)",
      complexity: "O(N) time / O(N) space",
      notes:
        "Python list의 append/pop으로 단조 스택을 구현해 10만 건 단조 비내림 최악 입력을 8.9676 ms에 통과했습니다(N=3,000 기준 이중 루프 대비 714.35배 빠름).",
      code: `def solution(prices: list[int]) -> list[int]:
    n = len(prices)
    ans = [0] * n
    stack: list[int] = []

    for i, price in enumerate(prices):
        while stack and prices[stack[-1]] > price:
            idx = stack.pop()
            ans[idx] = i - idx
        stack.append(i)

    last = n - 1
    while stack:
        idx = stack.pop()
        ans[idx] = last - idx
    return ans`,
    },
    {
      id: "python-bruteforce",
      language: "python",
      approachId: "approach-1-bruteforce",
      label: "Approach 1 · 이중 루프 (비교 기준선)",
      complexity: "O(N²) time / O(1) extra space",
      notes:
        "랜덤 200건 교차 검증 오라클 및 N=3,000 성능 비교용 기준선 코드입니다.",
      code: `def solution_bruteforce(prices: list[int]) -> list[int]:
    n = len(prices)
    ans = [0] * n
    for i in range(n):
        cnt = 0
        for j in range(i + 1, n):
            cnt += 1
            if prices[j] < prices[i]:
                break
        ans[i] = cnt
    return ans`,
    },
  ],
  dryRun: {
    title: "인덱스 기반 단조 증가 스택 상태 추적 (Dry-Run)",
    inputDescription: "prices = [1, 2, 3, 2, 3]  (N = 5)",
    expectedOutput: "[4, 3, 1, 1, 0]",
    steps: [
      {
        step: 1,
        phase: "i = 0 (p=1)",
        action: "스택 비어 있음 → push(0)",
        state: "stack = [0], ans = [0,0,0,0,0]",
        note: "가격 1 대기",
      },
      {
        step: 2,
        phase: "i = 1 (p=2)",
        action: "prices[0](1) <= 2 → push(1)",
        state: "stack = [0, 1], ans = [0,0,0,0,0]",
        note: "단조 증가 유지",
      },
      {
        step: 3,
        phase: "i = 2 (p=3)",
        action: "prices[1](2) <= 3 → push(2)",
        state: "stack = [0, 1, 2], ans = [0,0,0,0,0]",
        note: "단조 증가 유지",
      },
      {
        step: 4,
        phase: "i = 3 (p=2)",
        action: "prices[2](3) > 2 → pop(2), ans[2]=3-2=1; prices[1](2) <= 2 중단 → push(3)",
        state: "stack = [0, 1, 3], ans = [0,0,1,0,0]",
        note: "시점 2의 하락 확정(1초), 동점인 시점 1은 유지!",
      },
      {
        step: 5,
        phase: "i = 4 (p=3)",
        action: "prices[3](2) <= 3 → push(4)",
        state: "stack = [0, 1, 3, 4], ans = [0,0,1,0,0]",
        note: "순회 종료",
      },
      {
        step: 6,
        phase: "잔여 스택 정산",
        action: "last = 4 기준 pop: 4→0, 3→1, 1→3, 0→4",
        state: "ans = [4, 3, 1, 1, 0]",
        note: "끝까지 떨어지지 않은 시점 일괄 정산 후 반환",
      },
    ],
    resultSummary: "모든 인덱스가 정확히 1회 push, 1회 pop되어 [4, 3, 1, 1, 0]을 O(N)에 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100000,
      nCompletion: 3000,
      nameLength: 5,
      uniqueNames: 10000,
      duplicateEntries: 90000,
      missingName: "ans[0]=99999",
      description:
        "최대 제약 N=100,000을 단조 비내림(1~10000 완만 증가)으로 구성해 이중 루프의 조기 break를 0건으로 만드는 최악 조건으로 측정했고, O(N²) 비교를 위해 N=3,000 동일 패턴을 함께 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "[4, 3, 1, 1, 0]", status: "PASS", note: "기본 예제" },
          { caseName: "case_3k_oracle", n: 3000, expected: "len=3000", status: "PASS", note: "이중루프 vs 단조스택 전수 일치" },
          { caseName: "case6_max_100k_nondec", n: 100000, expected: "ans[0]=99999", status: "PASS", note: "N=100,000 단조 비내림 최악" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_bruteforce_3k",
            label: "Approach 1 · 이중 루프 (N=3,000만 측정, 10회)",
            complexity: "O(N²)",
            runs: 10,
            meanMs: 1.6539,
            medianMs: 1.5538,
            minMs: 0.9707,
            p95Ms: 2.6232,
            maxMs: 3.129,
            ratioVsBest: "N=3k에서도 100k 스택보다 4.02x 느림",
          },
          {
            approachKey: "approach2_deque_100k",
            label: "Approach 2 · ArrayDeque<Integer> (N=100,000)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 3.2844,
            medianMs: 2.6887,
            minMs: 1.0398,
            p95Ms: 6.4729,
            maxMs: 8.6513,
            ratioVsBest: "6.96x",
          },
          {
            approachKey: "approach3_primitive_100k",
            label: "Approach 3 · 원시 int[] 단조 스택 (N=100,000)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.5999,
            medianMs: 0.3861,
            minMs: 0.3191,
            p95Ms: 1.1666,
            maxMs: 1.2261,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "원시 int[] 단조 스택은 N=100,000 최악 입력을 0.3861 ms에 해결해 ArrayDeque<Integer>(2.6887 ms)보다 6.96배 빠릅니다. 반면 이중 루프는 33배 작은 N=3,000에서도 1.5538 ms가 소요되었습니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "[4, 3, 1, 1, 0]", status: "PASS", note: "기본 예제" },
          { caseName: "case2_min_n2", n: 2, expected: "[1, 0]", status: "PASS", note: "최소 입력 N=2" },
          { caseName: "case3_strictly_decreasing", n: 5, expected: "[1, 1, 1, 1, 0]", status: "PASS", note: "엄격 감소" },
          { caseName: "case4_all_equal", n: 4, expected: "[3, 2, 1, 0]", status: "PASS", note: "전원 동일 가격" },
          { caseName: "case5_immediate_drop", n: 4, expected: "[1, 2, 1, 0]", status: "PASS", note: "즉시 등락 반복" },
          { caseName: "case6_max_100k_nondec", n: 100000, expected: "ans[0]=99999", status: "PASS", note: "N=100,000 단조 비내림 최악" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_bruteforce_3k",
            label: "Approach 1 · 이중 루프 (N=3,000, 10회)",
            complexity: "O(N²)",
            runs: 10,
            meanMs: 186.8631,
            medianMs: 186.518,
            minMs: 149.8638,
            p95Ms: 221.0961,
            maxMs: 231.709,
            ratioVsBest: "714.35x (N=3k 대비)",
          },
          {
            approachKey: "approach2_stack_3k",
            label: "Approach 2 · 단조 스택 (N=3,000)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.2688,
            medianMs: 0.2611,
            minMs: 0.2594,
            p95Ms: 0.3195,
            maxMs: 0.355,
            ratioVsBest: "1.00x (N=3k 기준)",
          },
          {
            approachKey: "approach2_stack_100k",
            label: "Approach 2 · 단조 스택 (N=100,000)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 8.9296,
            medianMs: 8.9676,
            minMs: 8.1437,
            p95Ms: 9.1277,
            maxMs: 10.6661,
            ratioVsBest: "N=100,000에서 8.97 ms",
          },
        ],
        takeaway:
          "Python에서 N=3,000만 되어도 단조 스택(0.2611 ms)이 이중 루프(186.52 ms)보다 714.35배 빠릅니다. N=100,000에서는 이중 루프가 약 200초 이상 걸리지만 단조 스택은 8.97 ms에 완료됩니다.",
      },
    ],
    interpretationNotes: [
      "이중 루프 O(N²)는 N=100,000에서 수십~수백 초 이상 걸리므로 동일 단조 비내림 패턴의 N=3,000 규모로 10회 실측했습니다.",
      "추가로 seed=42584 무작위 200건 배열에 대해 이중 루프(Oracle)와 단조 스택 결과가 100% 일치함을 교차 검증했습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-why-on",
      title: "while 문 안에 pop이 있는데 왜 시간복잡도가 O(N²)이 아니라 O(N)인가요?",
      interviewerQuestion:
        "for 루프 안에 while 루프가 중첩되어 있는데, 이 코드의 시간복잡도가 왜 O(N²)이 아니라 O(N)인지 증명해 주세요.",
      intent: "분할상환 분석(Amortized Analysis)을 논리적으로 설명할 수 있는지 평가",
      keyPoints: [
        "전체 인덱스 `0..N-1` 각각은 외부 for 루프에서 단 1회만 스택에 `push`됨",
        "한 번 `pop`된 인덱스는 다시는 스택에 들어가지 않으므로, 내부 while 문과 종료 정산 루프를 모두 합쳐도 전체 실행 동안 `pop` 연산은 총합 최대 N회만 수행됨",
        "따라서 전체 연산 수는 `N(push) + N(pop) = 2N` 상한 → 분할상환(Amortized) O(N)",
      ],
      answerScript:
        "모든 인덱스 `0..N-1`은 외부 루프에서 정확히 1회만 push되고, 한 번 pop된 인덱스는 재삽입되지 않으므로 내부 while과 잔여 정산을 합쳐도 총 pop 횟수는 N회를 넘지 않습니다. 즉 총 연산이 최대 2N회로 제한되어 분할상환 O(N)입니다.",
      tradeoffNote: "단조 스택 문제에서 면접관이 가장 자주 확인하는 분할상환(Amortized) 증명 포인트입니다.",
    },
    {
      id: "fu-2-strict-vs-non-strict",
      title: "'가격이 떨어지지 않은 기간'이 아니라 '엄격히 상승만 유지한 기간(같아져도 종료)'이라면?",
      interviewerQuestion:
        "만약 가격이 같아지는 것도 유지 실패로 보고 '자신보다 작거나 같은(<=) 가격을 처음 만날 때까지'로 조건이 바뀌면 어디를 수정해야 하나요?",
      intent: "단조 스택 비교 부등호(`>` vs `>=`)와 동점 처리 경계 이해도 점검",
      keyPoints: [
        "`while` 조건의 `prices[stack[top - 1]] > prices[i]`를 `>=`로 변경하면 같은 가격이 왔을 때도 pop되어 종료됨",
        "반대로 '현재 가격보다 처음으로 큰 가격이 나오는 시점(Next Greater Element, 예: Daily Temperatures)'이면 스택을 단조 감소로 유지하며 `<`로 부등호만 뒤집으면 됨",
      ],
      answerScript:
        "while 조건의 부등호만 `prices[stack[top - 1]] >= prices[i]`로 바꾸면 동일 가격이 올 때도 즉시 pop되어 기간이 확정됩니다. 반대로 더 비싼 가격을 처음 만나는 기간(Next Greater Element)은 부등호를 `<`로 뒤집어 단조 감소 스택을 유지하면 됩니다.",
      tradeoffNote: "스택 내부 원소들이 유지하는 단조성 불변식과 pop 조건이 항상 여집합 관계임을 짚으면 명확합니다.",
    },
    {
      id: "fu-3-streaming-window",
      title: "실시간 시세 스트림(무한 데이터)에서 과거 K초 이내 하락 여부만 알람으로 보내야 한다면?",
      interviewerQuestion:
        "배열이 끝까지 주어지지 않고 매초 실시간 틱이 들어오는 트레이딩/모니터링 시스템이라면, 메모리가 무한정 커지지 않게 어떻게 관리할까요?",
      intent: "단조 스택 + 슬라이딩 윈도우(Deque) 및 메모리 상한 제어 실무 감각 평가",
      keyPoints: [
        "단조 비내림 스택 자체가 '아직 하락하지 않은 후보'만 남기므로, 현재가보다 비싼 과거 기록은 즉시 pop & emit되어 메모리에 남지 않음",
        "만약 최대 추적 윈도우 K초(예: 1시간=3,600초)가 있다면 스택 바닥(`deque.peekFirst()`)에서 `i - frontIdx >= K`인 만료 인덱스를 함께 만료 처리해 최대 메모리를 O(K)로 제한",
        "가격 범위가 `1..10,000`으로 작다면 스택 대신 크기 10,001 배열로도 상태 추적 가능",
      ],
      answerScript:
        "단조 스택 대신 Deque를 사용해 뒤쪽(tail)에서는 `prices[tail] > price`인 항목을 pop하며 즉시 이벤트를 발행합니다. 동시에 앞쪽(head)에서는 `currentTime - headTime >= K`인 만료 시점을 정리하면 무한 스트림에서도 메모리를 O(K) 이하로 제한합니다.",
      tradeoffNote: "모노톤 데크(Monotonic Deque)로 확장해 슬라이딩 윈도우 메모리 상한을 거는 실시간 시계열 표준 패턴입니다.",
    },
  ],
};
