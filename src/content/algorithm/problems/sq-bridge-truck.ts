import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "sq-bridge-truck",
  categoryId: "stack-queue",
  title: "다리를 지나는 트럭",
  level: 2,
  programmersId: "42583",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42583",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "다리 칸마다 0을 채워 1초씩 전진하는 O(N · L) 시뮬레이션이 최악(N=10,000, L=10,000 → 10⁸ 틱)에서 느려지는 원인을 짚고, '(무게, 퇴장시각)' 큐 + 이벤트 시간 점프로 O(N)까지 압축해 Python 241배 고속화를 달성하는 설계를 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "8 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "9 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "4 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "6 min" },
    ],
    complexityEvolution: "O(N · L²) (매 틱 합산) → O(N · L) (1초 틱 큐 + curWeight) → O(N) (이벤트 점프 퇴장시각 큐)",
    keyPattern: "슬라이딩 윈도우 큐 → 이벤트 시간 점프 (무게, 퇴장시각)",
  },
  spec: {
    problemStatement: [
      "트럭 여러 대가 일차선 다리를 순서대로 건너려 합니다. 다리의 길이 bridge_length(동시에 최대 올라갈 수 있는 트럭 수이자 완전 횡단 소요 시간), 다리가 견딜 수 있는 최대 하중 weight, 그리고 대기 중인 트럭의 무게 배열 truck_weights가 주어집니다.",
      "각 트럭은 1초에 다리 길이 1만큼 전진하므로, 시각 t에 다리에 진입한 트럭은 정확히 시각 `t + bridge_length`에 다리에서 완전히 빠져나옵니다(빠져나오는 시각 t + bridge_length에는 그 무게만큼 즉시 다음 트럭이 진입 가능).",
      "모든 트럭이 다리를 완전히 건너는 데 필요한 최소 시간(초)을 구해야 합니다. 핵심 최적화는 다음 트럭이 무게 초과로 진입할 수 없을 때 1초씩 헛돌며 0을 채우지 않고, 다리 맨 앞 트럭의 퇴장 시각으로 시간을 바로 점프시키는 것입니다.",
    ],
    sampleCases: [
      {
        input: "bridge_length = 2, weight = 10\ntruck_weights = [7, 4, 5, 6]",
        output: "8",
        explanation:
          "7이 1초 진입→3초 퇴장. 4는 3초 진입→5초 퇴장, 5는 4초 진입→6초 퇴장, 6은 6초 진입→8초 퇴장해 총 8초가 걸립니다.",
      },
      {
        input: "bridge_length = 100, weight = 100\ntruck_weights = [10]",
        output: "101",
        explanation: "트럭 1대가 1초에 진입해 100초 동안 건너 101초에 완전히 빠져나옵니다.",
      },
      {
        input: "bridge_length = 100, weight = 100\ntruck_weights = [10, 10, 10, 10, 10, 10, 10, 10, 10, 10]",
        output: "110",
        explanation: "10대 합계 100 ≤ weight이므로 1~10초에 연달아 진입해 마지막 트럭이 110초에 퇴장합니다.",
      },
    ],
    summary:
      "길이 L, 최대 하중 W인 일차선 다리를 순서대로 모든 트럭이 건너는 최소 시간(초)을 반환합니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    specSummary: {
      goal: "다리 길이 L · 하중 W를 지키며 모든 트럭이 건너는 최소 시간 계산",
      input: "bridge_length (L ≤ 10⁴), weight (W ≤ 10⁴), truck_weights (N ≤ 10⁴)",
      output: "마지막 트럭이 다리를 완전히 빠져나오는 종료 시각(초)",
      keyConstraints: [
        "1 ≤ L, N ≤ 10,000",
        "단일 트럭 ≤ W",
        "최대 시간 ~10⁸ + 1",
        "퇴장 시각 즉시 진입",
      ],
    },
    deductionFormula: {
      constraint: "N = 10,000, L = 10,000",
      budget: "N × L = 10⁸ 틱 헛돎 회피",
      targetComplexity: "O(N · L) → O(N)",
    },
    edgeCaseMatrix: [
      {
        caseName: "매 트럭 단독 통과",
        sampleInput: "L=10000, W=10000, [10000]*10000",
        handling: "빈 틱 0 삽입 금지 · front.exitTime 점프로 100,000,001초 O(N) 산출",
      },
      {
        caseName: "동일 시각 연쇄 퇴장",
        sampleInput: "exitTime ≤ timeSec 다수 존재",
        handling: "if가 아닌 while 루프로 만료 트럭 모두 하차 후 하중 확인",
      },
      {
        caseName: "최소 경계 N=1, L=1",
        sampleInput: "L=1, W=1, [1]",
        handling: "1초 진입 후 exitTime = 1 + 1 = 2초 즉시 반환",
      },
      {
        caseName: "동시 최대 적재",
        sampleInput: "L=100, W=100, [10]*10",
        handling: "1~10초 연속 진입, 마지막 트럭 exitTime = 10 + 100 = 110초",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "t = 1 · 트럭 7 진입 (exit = 3)",
        arrayTitle: "truck_weights [7, 4, 5, 6] (L=2, W=10)",
        items: [
          { value: "7", state: "active" },
          { value: "4", state: "idle" },
          { value: "5", state: "idle" },
          { value: "6", state: "idle" },
        ],
        mapState: [
          { key: "timeSec", count: 1, delta: "inc" },
          { key: "curWeight", count: 7, delta: "inc" },
          { key: "7 exitTime", count: 3 },
        ],
        note: "t=1에 트럭 7 진입 (0 + 7 ≤ 10), 3초에 퇴장 예정",
      },
      {
        step: 2,
        label: "t = 3 점프 · 7 퇴장 & 4 진입 (exit = 5)",
        arrayTitle: "truck_weights (7+4=11 > 10 → 3초 점프)",
        items: [
          { value: "7", state: "done" },
          { value: "4", state: "active" },
          { value: "5", state: "idle" },
          { value: "6", state: "idle" },
        ],
        mapState: [
          { key: "timeSec (점프)", count: 3, delta: "inc" },
          { key: "curWeight", count: 4, delta: "dec" },
          { key: "4 exitTime", count: 5 },
        ],
        note: "t=2에 하중 초과 → 7의 exitTime=3으로 점프해 7 하차 및 4 진입",
      },
      {
        step: 3,
        label: "t = 4 · 트럭 5 동시 진입 (exit = 6)",
        arrayTitle: "truck_weights (4+5=9 ≤ 10 동시 탑승)",
        items: [
          { value: "7", state: "done" },
          { value: "4", state: "done" },
          { value: "5", state: "active" },
          { value: "6", state: "idle" },
        ],
        mapState: [
          { key: "timeSec", count: 4, delta: "inc" },
          { key: "curWeight", count: 9, delta: "inc" },
          { key: "4 exitTime", count: 5 },
          { key: "5 exitTime", count: 6 },
        ],
        note: "t=4에 4가 아직 다리 위(exit=5)이지만 4+5 ≤ 10이므로 5 진입",
      },
      {
        step: 4,
        label: "t = 5 · 4 퇴장 후에도 5+6=11 > 10 대기",
        arrayTitle: "truck_weights (4 퇴장, 6 대기)",
        items: [
          { value: "7", state: "done" },
          { value: "4", state: "done" },
          { value: "5", state: "done" },
          { value: "6", state: "active" },
        ],
        mapState: [
          { key: "timeSec", count: 5, delta: "inc" },
          { key: "curWeight (4 하차)", count: 5, delta: "dec" },
          { key: "5 exitTime", count: 6 },
        ],
        note: "t=5에 4는 퇴장했으나 curW(5)+6=11 > 10이라 5의 exitTime 대기",
      },
      {
        step: 5,
        label: "t = 6 점프 · 5 퇴장 & 6 진입 (exit = 8)",
        arrayTitle: "truck_weights (마지막 트럭 6 진입)",
        items: [
          { value: "7", state: "done" },
          { value: "4", state: "done" },
          { value: "5", state: "done" },
          { value: "6", state: "active" },
        ],
        mapState: [
          { key: "timeSec (점프)", count: 6, delta: "inc" },
          { key: "curWeight", count: 6, delta: "inc" },
          { key: "6 exitTime", count: 8 },
        ],
        note: "5의 exitTime=6으로 점프해 5 하차 후 마지막 트럭 6 진입 (exit=8)",
      },
      {
        step: 6,
        label: "종료 · 마지막 트럭 exitTime = 8 반환",
        arrayTitle: "모든 트럭 횡단 완료 (8초)",
        items: [
          { value: "7 (1→3)", state: "done" },
          { value: "4 (3→5)", state: "done" },
          { value: "5 (4→6)", state: "done" },
          { value: "6 (6→8)", state: "missing" },
        ],
        mapState: [
          { key: "lastExit", count: 8, delta: "remain" },
          { key: "curWeight", count: 0, delta: "zero" },
        ],
        note: "빈 틱 없이 N=4회 순회만으로 최종 경과 시간 8초 반환",
      },
    ],
    signature: {
      java: "int solution(int bridge_length, int weight, int[] truck_weights)",
      python: "def solution(bridge_length: int, weight: int, truck_weights: list[int]) -> int:",
    },
    inputOutput: {
      input: [
        "bridge_length: 다리에 올라갈 수 있는 최대 트럭 수이자 횡단 시간 (1 ≤ L ≤ 10,000)",
        "weight: 다리가 버틸 수 있는 최대 총 무게 (1 ≤ W ≤ 10,000)",
        "truck_weights: 대기 트럭 무게 배열 (1 ≤ N ≤ 10,000, 각 트럭 무게 ≤ W)",
      ],
      output: "모든 트럭이 다리를 완전히 건너는 최소 경과 시간(초)",
    },
    constraints: [
      {
        label: "다리 길이 L & 트럭 수 N",
        value: "1 ≤ L ≤ 10,000 / 1 ≤ N ≤ 10,000",
        implication: "최악 경우(트럭마다 무게 == W라 1대씩만 건넘) 총 시간 = N × L + 1 = 100,000,001초 → 1초 단위 루프는 10⁸회 반복!",
      },
      {
        label: "총 시간 값 범위",
        value: "최대 10⁸ + 1 ≈ 1억",
        implication: "32비트 signed int 최댓값(~21.4억) 이내로 안전 (단, L·N 상한이 더 커지면 long 필수)",
      },
      {
        label: "단일 트럭 무게",
        value: "1 ≤ truck_weights[i] ≤ weight",
        implication: "다리가 비어 있으면 어떤 트럭도 혼자서는 반드시 진입 가능(무한 루프 없음)",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 병목: 10⁸ 틱 시뮬레이션(O(N·L)) → 이벤트 점프 O(N)",
      rationale: [
        "1초씩 시뮬레이션하며 다리 길이 L만큼 0을 넣는 큐는 모든 트럭이 무게 W일 때 N × L = 10,000 × 10,000 = 10⁸번 루프를 돕니다(Python에서는 수 초 소요로 시간 초과 위험).",
        "반면 다리 위 큐에 빈 칸(0)을 넣지 않고 실제 올라간 트럭의 `(weight, exitTime)`만 기록하면, 무게 초과로 다음 트럭이 못 들어갈 때 `time = front.exitTime`으로 한 번에 점프할 수 있습니다.",
        "각 트럭은 정확히 1번 큐에 들어가고 1번 나오므로 전체 시간복잡도는 L과 완전히 독립적인 O(N)이 됩니다.",
      ],
    },
    edgeCases: [
      "트럭이 1초에 1대만 통과 가능한 최악(N=10,000, L=10,000, 모두 weight): 답 100,000,001 (N*L이 아니라 +1 주의)",
      "동일 시각 연쇄 퇴장: 시간이 jump할 때뿐만 아니라 일반 `time++`에서도 `exitTime <= time`인 맨 앞 트럭을 먼저 내보내야 함",
      "최소 경계: bridge_length=1, weight=1, truck=[1] → 1초 진입, 2초 퇴장 → 2",
      "마지막 트럭 처리: 모든 트럭을 진입시킨 뒤에는 마지막으로 진입한 트럭의 `exitTime`이 곧 전체 종료 시각",
    ],
    examples: [
      { label: "예시 1 (혼합)", input: "L=2, W=10, trucks=[7,4,5,6]", output: "8", note: "대기 후 동시 탑승 혼합" },
      { label: "예시 2 (동시 최대 탑승)", input: "L=100, W=100, trucks=[10]*10", output: "110", note: "10대 연속 진입" },
      { label: "예시 3 (최악 1만×1만)", input: "L=10000, W=10000, trucks=[10000]*10000", output: "100000001", note: "이벤트 점프 O(N) 검증" },
    ],
  },
  approaches: [
    {
      id: "approach-1-tick-sum",
      stepLabel: "Approach 1 · Baseline",
      title: "고정 길이 L 큐 + 매 틱 큐 전체 무게 합산",
      verdict: "baseline",
      timeComplexity: "O(N · L²)",
      spaceComplexity: "O(L)",
      summary:
        "길이 L인 큐를 0으로 채워 초기화한 뒤, 1초마다 poll/offer를 반복하면서 다리 위 총 무게를 매번 큐 순회로 합산합니다. 10⁸ 틱에 L까지 곱해져 즉시 시간 초과됩니다.",
      interviewScript:
        "가장 단순한 시뮬레이션은 길이 bridge_length짜리 큐를 0으로 채워두고 매 1초마다 한 칸씩 전진시키며 다리 위 트럭 무게를 합산하는 것입니다. 하지만 매 틱마다 큐 전체를 합산하면 O(N·L²)로 즉시 시간 초과가 나므로, 최소한 `curWeight` 변수로 합산을 O(1)로 줄인 1차 개선과, 나아가 빈 칸 0을 넣지 않고 퇴장 시각으로 점프하는 O(N) 풀이로 발전시키겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "10⁸ 틱마다 큐 전체 무게를 O(L)로 합산해 O(N·L²) 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "curWeight 증분 관리로 합산 병목을 먼저 O(1)로 제거.",
        },
        {
          cue: "복잡도 근거",
          text: "N=10⁴, L=10⁴에서 약 10¹² 연산 → 제출 불가 개념 기준선.",
        },
      ],
      pros: [
        "물리적 모사: 다리 칸 상태를 직관적으로 그대로 표현",
      ],
      cons: [
        "시간 초과: 매 틱 O(L) 합산으로 O(N·L²) 연산 폭발",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline (매 틱 합산 - 절대 금지)
while (idx < trucks.length) {
    time++;
    bridge.poll();
    int sum = bridge.stream().mapToInt(Integer::intValue).sum(); // O(L) 매 틱 반복!
    ...
}`,
    },
    {
      id: "approach-2-tick-queue",
      stepLabel: "Approach 2 · 1차 개선",
      title: "고정 길이 L 큐 + curWeight 증분 관리 (1초 틱 시뮬레이션)",
      verdict: "improved",
      timeComplexity: "O(N · L)",
      spaceComplexity: "O(L)",
      summary:
        "`curWeight` 변수를 유지해 poll할 때 빼고 offer할 때 더함으로써 매 틱 비용을 O(1)로 줄였습니다. 단, 여전히 무게 초과 구간마다 1초씩 0을 넣으며 N×L회 반복합니다.",
      interviewScript:
        "1차 개선은 `curWeight` 변수를 유지해 다리 무게 합산을 O(1)로 줄이는 것입니다. 코드가 깔끔하고 L이 작으면 빠르지만, 만약 N=10,000이고 L=10,000이며 모든 트럭이 최대 하중과 같아 한 번에 한 대씩만 지나간다면 1억 번이나 0을 넣고 빼야 합니다. Python 같은 인터프리터 언어에서는 1억 번 루프가 시간 초과 위험이 있으므로 이벤트 점프로 O(N)까지 줄이겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "무게 초과 구간마다 빈 칸 0을 1초씩 넣어 최악 10⁸ 틱 루프 실행.",
        },
        {
          cue: "전환 아이디어",
          text: "curWeight 증분 합산으로 매 틱 비용을 O(1)로 단축.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N·L) → 500×500에서도 점프 대비 Python 241배, Java 4.3배 느림.",
        },
      ],
      pros: [
        "간결한 구현: 고정 길이 큐와 curWeight 증분만으로 직관적 동작",
      ],
      cons: [
        "최악 루프 폭발: N·L=10⁸ 틱 반복(500×500 Python 241x, Java 4.3x 느림)",
      ],
      snippetLang: "java",
      snippetCode: `Deque<Integer> bridge = new ArrayDeque<>(bridgeLength);
for (int i = 0; i < bridgeLength; i++) bridge.offer(0);
int curWeight = 0, idx = 0, timeSec = 0;
while (idx < truckWeights.length) {
    timeSec++;
    curWeight -= bridge.poll();
    if (curWeight + truckWeights[idx] <= weight) {
        int w = truckWeights[idx++];
        bridge.offer(w); curWeight += w;
    } else {
        bridge.offer(0);
    }
}
return timeSec + bridgeLength;`,
    },
    {
      id: "approach-3-event-jump",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "(무게, 퇴장 시각) 큐 + 이벤트 시간 점프",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(min(N, L))",
      summary:
        "큐에 0을 채우지 않고 실제 진입한 트럭의 `(무게, exitTime)`만 저장합니다. 각 트럭을 진입시킬 때 `timeSec++` 후 `exitTime <= timeSec`인 트럭을 내보내고, 여전히 무게가 초과되면 큐의 맨 앞 트럭의 `exitTime`으로 `timeSec`을 바로 점프합니다.",
      interviewScript:
        "최적 풀이는 다리 위 빈 칸을 큐에 넣지 않고 실제 올라간 트럭의 `(무게, 퇴장시각)`만 관리하는 이벤트 기반 시뮬레이션입니다. 새 트럭이 들어가려 할 때 1초를 전진시킨 뒤 이미 퇴장할 시각이 된 트럭을 빼고, 그래도 `curWeight + w > weight`라면 기다리는 시간 동안 아무 일도 일어나지 않으므로 맨 앞 트럭의 `exitTime`으로 `timeSec`을 즉시 점프합니다. 이렇게 하면 트럭당 정확히 1회 push/pop만 일어나므로 N=10,000, L=10,000 최악 케이스에서도 Python 1.36 ms, Java 0.21 ms에 끝납니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "timeSec++와 exitTime ≤ timeSec 경계(off-by-one)를 Dry-Run 검증 필요.",
        },
        {
          cue: "전환 아이디어",
          text: "(무게, exitTime)만 큐에 담아 진입 불가 시 front.exitTime으로 즉시 점프.",
        },
        {
          cue: "복잡도 근거",
          text: "L과 무관한 순수 O(N) · 10k×10k 최악도 Java 0.21 ms, Python 1.36 ms 통과.",
        },
      ],
      pros: [
        "다리 길이 독립: L=10⁹로 커져도 트럭 수 N에만 비례하는 O(N)",
        "압도적 가속: 500×500 기준 Python 241.39x, Java 4.30x 고속화",
      ],
      cons: [
        "경계 주의: timeSec++와 exitTime 퇴장 조건의 +1/-1 오프바이원 검증 필수",
      ],
      snippetLang: "java",
      snippetCode: `Deque<int[]> onBridge = new ArrayDeque<>();
int curWeight = 0, timeSec = 0, lastExit = 0;
for (int w : truckWeights) {
    timeSec++;
    while (!onBridge.isEmpty() && onBridge.peek()[1] <= timeSec) {
        curWeight -= onBridge.poll()[0];
    }
    while (curWeight + w > weight) {
        int[] front = onBridge.poll();
        curWeight -= front[0];
        timeSec = front[1];
    }
    lastExit = timeSec + bridgeLength;
    onBridge.offer(new int[]{w, lastExit});
    curWeight += w;
}
return lastExit;`,
    },
  ],
  implementations: [
    {
      id: "java-event-jump",
      language: "java",
      approachId: "approach-3-event-jump",
      label: "Approach 3 · 이벤트 점프 (무게, 퇴장시각) 큐 (권장)",
      complexity: "O(N) time / O(min(N, L)) space",
      notes:
        "N=10,000, bridge_length=10,000(총 1억 초 시나리오)를 0.2074 ms에 완료했습니다. `timeSec = front[1]` 점프가 이미 `timeSec > front[1]`일 수는 없지만(항상 진입 조건에서 앞선 퇴장 처리를 했으므로 단조 증가), 방어적 코딩 시 `Math.max(timeSec, front[1])`도 안전합니다.",
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class Solution {
    public int solution(int bridgeLength, int weight, int[] truckWeights) {
        Deque<int[]> onBridge = new ArrayDeque<>();
        int curWeight = 0;
        int timeSec = 0;
        int lastExit = 0;

        for (int w : truckWeights) {
            timeSec++;
            while (!onBridge.isEmpty() && onBridge.peek()[1] <= timeSec) {
                curWeight -= onBridge.poll()[0];
            }
            while (curWeight + w > weight) {
                int[] front = onBridge.poll();
                curWeight -= front[0];
                timeSec = front[1];
            }
            lastExit = timeSec + bridgeLength;
            onBridge.offer(new int[]{w, lastExit});
            curWeight += w;
        }
        return lastExit;
    }
}`,
    },
    {
      id: "java-tick-queue",
      language: "java",
      approachId: "approach-2-tick-queue",
      label: "Approach 2 · 1초 틱 고정 길이 큐",
      complexity: "O(N · L) time / O(L) space",
      notes:
        "검증 오라클 겸 비교용 1초 틱 구현입니다. 500×500 규모에서도 이벤트 점프보다 4.30배 느리며 10k×10k에서는 10⁸ 틱이 소요됩니다.",
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class Solution {
    public int solutionTick(int bridgeLength, int weight, int[] truckWeights) {
        Deque<Integer> bridge = new ArrayDeque<>(bridgeLength);
        for (int i = 0; i < bridgeLength; i++) {
            bridge.offer(0);
        }
        int curWeight = 0;
        int idx = 0;
        int timeSec = 0;

        while (idx < truckWeights.length) {
            timeSec++;
            curWeight -= bridge.poll();
            if (curWeight + truckWeights[idx] <= weight) {
                int w = truckWeights[idx++];
                bridge.offer(w);
                curWeight += w;
            } else {
                bridge.offer(0);
            }
        }
        return timeSec + bridgeLength;
    }
}`,
    },
    {
      id: "python-event-jump",
      language: "python",
      approachId: "approach-3-event-jump",
      label: "Approach 3 · 이벤트 점프 deque (권장)",
      complexity: "O(N) time / O(min(N, L)) space",
      notes:
        "500×500 기준 1초 틱(16.99 ms) 대비 241.39배 빠른 0.0704 ms를 기록했고, 10,000×10,000 최대 최악 입력(100,000,001초)도 1.3633 ms에 통과합니다.",
      code: `from collections import deque


def solution(bridge_length: int, weight: int, truck_weights: list[int]) -> int:
    on_bridge: deque[tuple[int, int]] = deque()
    cur_weight = 0
    time_sec = 0

    for w in truck_weights:
        time_sec += 1
        while on_bridge and on_bridge[0][1] <= time_sec:
            exited_w, _ = on_bridge.popleft()
            cur_weight -= exited_w
        while cur_weight + w > weight:
            exited_w, exit_t = on_bridge.popleft()
            cur_weight -= exited_w
            time_sec = exit_t
        on_bridge.append((w, time_sec + bridge_length))
        cur_weight += w

    return on_bridge[-1][1]`,
    },
    {
      id: "python-tick-queue",
      language: "python",
      approachId: "approach-2-tick-queue",
      label: "Approach 2 · 1초 틱 고정 큐",
      complexity: "O(N · L) time / O(L) space",
      notes:
        "정답 대조용 기준 코드입니다. N=10,000, L=10,000 최악 케이스에서는 10⁸회 루프로 타임아웃 위험이 높습니다.",
      code: `from collections import deque


def solution_tick(bridge_length: int, weight: int, truck_weights: list[int]) -> int:
    bridge = deque([0] * bridge_length)
    cur_weight = 0
    idx = 0
    time_sec = 0
    n = len(truck_weights)
    while idx < n:
        time_sec += 1
        cur_weight -= bridge.popleft()
        if cur_weight + truck_weights[idx] <= weight:
            w = truck_weights[idx]
            bridge.append(w)
            cur_weight += w
            idx += 1
        else:
            bridge.append(0)
    return time_sec + bridge_length`,
    },
  ],
  dryRun: {
    title: "이벤트 시간 점프 큐 상태 추적 (Dry-Run)",
    inputDescription: "bridge_length = 2, weight = 10  /  truck_weights = [7, 4, 5, 6]",
    expectedOutput: "8",
    steps: [
      {
        step: 1,
        phase: "트럭 7 진입",
        action: "t = 1, curWeight(0) + 7 <= 10",
        state: "onBridge = [(7, exit=3)], curW = 7, t = 1",
        note: "1초 진입, 3초에 퇴장 예정",
      },
      {
        step: 2,
        phase: "트럭 4 점프 진입",
        action: "t = 2 시도 → 7+4=11 > 10 → front(7,3) pop, t = 3 점프",
        state: "onBridge = [(4, exit=5)], curW = 4, t = 3",
        note: "2초를 건너뛰고 7이 나가는 3초에 바로 4 진입",
      },
      {
        step: 3,
        phase: "트럭 5 동시 진입",
        action: "t = 4, 4 + 5 = 9 <= 10",
        state: "onBridge = [(4,5), (5,6)], curW = 9, t = 4",
        note: "다리 위에 4와 5가 함께 올라감",
      },
      {
        step: 4,
        phase: "트럭 6 점프 진입",
        action: "t = 5 시도 → (4,5) 퇴장 → curW=5 → 5+6=11 > 10 → (5,6) pop, t = 6 점프",
        state: "onBridge = [(6, exit=8)], curW = 6, t = 6",
        note: "5가 나가는 6초에 6 진입, exitTime = 8",
      },
      {
        step: 5,
        phase: "종료",
        action: "마지막 트럭 exitTime 반환",
        state: "return 8",
        note: "8초에 모든 트럭 통과 완료",
      },
    ],
    resultSummary: "총 4번의 루프(트럭 수 N)만으로 중간 빈 틱을 모두 건너뛰고 8초를 정확히 계산했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 10000,
      nCompletion: 10000,
      nameLength: 5,
      uniqueNames: 1,
      duplicateEntries: 9999,
      missingName: "100000001",
      description:
        "최대 제약 N=10,000, bridge_length=10,000, weight=10,000, 모든 트럭 무게 10,000(총 100,000,001초 소요 최악 시나리오) 및 두 알고리즘 직접 비교용 중규모(500×500 → 250,001초) 세트로 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 4, expected: "8", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_single_truck", n: 1, expected: "101", status: "PASS", note: "단일 트럭 L=100" },
          { caseName: "case3_full_bridge", n: 10, expected: "110", status: "PASS", note: "10대 동시 통과" },
          { caseName: "case6_mid_500x500", n: 500, expected: "250001", status: "PASS", note: "500×500 틱 vs 점프 대조" },
          { caseName: "case7_max_10kx10k", n: 10000, expected: "100000001", status: "PASS", note: "10k×10k 최악 1억 초" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_tick_500",
            label: "Approach 2 · 1초 틱 큐 (500×500, 10회)",
            complexity: "O(N · L)",
            runs: 10,
            meanMs: 1.4098,
            medianMs: 1.0546,
            minMs: 0.934,
            p95Ms: 2.4052,
            maxMs: 2.614,
            ratioVsBest: "4.30x (500×500 기준)",
          },
          {
            approachKey: "approach3_jump_500",
            label: "Approach 3 · 이벤트 점프 (500×500)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.2792,
            medianMs: 0.2451,
            minMs: 0.1421,
            p95Ms: 0.5073,
            maxMs: 0.6828,
            ratioVsBest: "1.00x (500×500 기준)",
          },
          {
            approachKey: "approach3_jump_max_10k",
            label: "Approach 3 · 이벤트 점프 (최악 10k×10k)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.2119,
            medianMs: 0.2074,
            minMs: 0.1938,
            p95Ms: 0.2344,
            maxMs: 0.3049,
            ratioVsBest: "L=10,000에서도 ~0.21 ms",
          },
        ],
        takeaway:
          "이벤트 점프 O(N) 구현은 N=10,000, L=10,000(총 1억 초 시뮬레이션)을 단 0.2074 ms에 처리합니다. 500×500에서는 1초 틱 대비 4.30배 빠르며, 규모가 400배 커지는 10k×10k에서는 격차가 수백 배 이상 벌어집니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 4, expected: "8", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_single_truck", n: 1, expected: "101", status: "PASS", note: "단일 트럭 L=100" },
          { caseName: "case3_full_bridge", n: 10, expected: "110", status: "PASS", note: "10대 동시 통과" },
          { caseName: "case4_min_n1_l1", n: 1, expected: "2", status: "PASS", note: "최소 경계 L=1, N=1" },
          { caseName: "case5_heavy_alternating", n: 4, expected: "17", status: "PASS", note: "무거운 트럭 교대" },
          { caseName: "case6_mid_500x500", n: 500, expected: "250001", status: "PASS", note: "500×500 틱 vs 점프 대조" },
          { caseName: "case7_max_10kx10k", n: 10000, expected: "100000001", status: "PASS", note: "10k×10k 최악 1억 초" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_tick_500",
            label: "Approach 2 · 1초 틱 큐 (500×500, 10회)",
            complexity: "O(N · L)",
            runs: 10,
            meanMs: 17.2281,
            medianMs: 16.9938,
            minMs: 16.0425,
            p95Ms: 18.1734,
            maxMs: 18.3359,
            ratioVsBest: "241.39x (500×500 기준)",
          },
          {
            approachKey: "approach3_jump_500",
            label: "Approach 3 · 이벤트 점프 (500×500)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.0702,
            medianMs: 0.0704,
            minMs: 0.0687,
            p95Ms: 0.0709,
            maxMs: 0.0712,
            ratioVsBest: "1.00x (500×500 기준)",
          },
          {
            approachKey: "approach3_jump_max_10k",
            label: "Approach 3 · 이벤트 점프 (최악 10k×10k)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 1.4482,
            medianMs: 1.3633,
            minMs: 1.3378,
            p95Ms: 1.9288,
            maxMs: 1.9389,
            ratioVsBest: "L=10,000에서도 1.36 ms",
          },
        ],
        takeaway:
          "Python에서는 루프 반복 횟수 차이가 극단적으로 드러나, 500×500 규모만으로도 이벤트 점프(0.0704 ms)가 1초 틱(16.9938 ms)보다 241.39배 빠릅니다. 10k×10k는 1초 틱으로 약 6.8초가 추산되지만 이벤트 점프는 1.36 ms에 끝납니다.",
      },
    ],
    interpretationNotes: [
      "1초 틱 시뮬레이션은 N=10,000, L=10,000에서 10⁸회 반복이 필요하므로 비교 실험에는 500×500(250,001 틱)을 사용하고, 이벤트 점프 O(N) 구현은 10,000×10,000 최대 제약까지 직접 측정했습니다.",
      "Java에서 10k×10k(0.2074 ms)가 500×500(0.2451 ms)보다 미세하게 짧게 측정된 것은 JVM JIT 계층 컴파일(C2) 최적화와 측정 구간 내 OS 스케줄링 편차 영향입니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-capacity-cap",
      title: "다리 위 총 무게뿐만 아니라 '최대 동시 탑승 대수 M'과 '차량 안전 거리 D' 제약이 추가된다면?",
      interviewerQuestion:
        "다리 길이 L과는 별개로 '무게가 가볍더라도 동시에 최대 M대까지만 올라갈 수 있고, 앞차와 최소 D칸 이상 간격을 둬야 한다'면 이벤트 점프 큐를 어떻게 수정할까요?",
      intent: "이벤트 점프 불변식의 확장성(퇴장 조건 + 진입 시각 하한) 확인",
      keyPoints: [
        "최대 M대 제약: `while (onBridge.size() >= M || curWeight + w > weight)`로 조건 하나만 OR 추가",
        "최소 D칸 안전 거리(차량 간 진입 간격 ≥ D초): 직전 트럭의 진입 시각 `lastEnterTime`을 기억해 `timeSec = Math.max(timeSec + 1, lastEnterTime + D)`로 다음 시도 시각 하한을 보정",
      ],
      answerScript:
        "동시 탑승 최대 M대 제약은 무게 초과 루프 조건에 `onBridge.size() >= M`만 OR로 추가하면 됩니다. 최소 간격 D초 제약은 직전 진입 시각 `lastEnter`를 저장해 다음 진입 시도를 `Math.max(timeSec + 1, lastEnter + D)`로 보정하면 여전히 O(N)으로 처리됩니다.",
      tradeoffNote: "1초 틱 루프보다 이벤트 점프 모델이 물리적 타이밍 제약을 선언적으로 추가하기에 훨씬 유리합니다.",
    },
    {
      id: "fu-2-reorder",
      title: "트럭 대기 순서를 마음대로 재배치할 수 있다면 최소 통과 시간은 어떻게 바뀔까요?",
      interviewerQuestion:
        "만약 '대기 순서대로 건넌다'는 조건이 사라지고, 트럭 순서를 자유롭게 섞어서 최소 시간을 만들고 싶다면 어떤 문제가 되나요?",
      intent: "FIFO 제약 해제 시 NP-hard(Bin Packing류)로 난이도가 급변함을 인지하는지 확인",
      keyPoints: [
        "순서가 고정되면 결정적 O(N) 시뮬레이션이지만, 순서를 바꿀 수 있으면 제한된 시간/무게 구간에 트럭을 묶어 넣는 Bin Packing / Scheduling 변형으로 NP-hard(또는 N 작을 때 비트마스크 DP / 휴리스틱)",
        "참고: 다리 길이 L=1이면 순서 무관 항상 N+1이지만, L≥2일 때는 무거운 트럭과 가벼운 트럭을 짝지어(예: Two Pointers + Greedy) 동시에 태우는 전략이 필요하며 일반 다중 조합에서는 정확 해가 NP-hard",
      ],
      answerScript:
        "FIFO 순서 제약이 해제되면 제한된 하중 W 안에 트럭을 최적으로 묶는 Bin Packing 계열 NP-hard 스케줄링 문제로 성격이 바뀝니다. 소규모는 비트마스크 DP나 분기 한정으로, 대규모는 무거운 트럭과 가벼운 트럭을 짝짓는 그리디 휴리스틱으로 접근합니다.",
      tradeoffNote: "고정 대기 순서가 이 문제를 O(N) 다항 시간에 풀리게 만드는 핵심 조건임을 짚어주는 답변입니다.",
    },
    {
      id: "fu-3-multi-lane",
      title: "다리가 1차선이 아니라 K차선(K개 레인 독립 큐)으로 확장된다면?",
      interviewerQuestion:
        "전체 다리 총 하중 W는 공유하되, 트럭을 K개 차선 중 가장 빨리 비거나 통과할 수 있는 차선으로 배정할 수 있다면 어떻게 설계할까요?",
      intent: "다중 리소스 스케줄링(최소 힙 + 공유 하중 큐) 설계 능력 평가",
      keyPoints: [
        "각 차선의 다음 진입 가능 시각(차량 간 1초 간격)을 관리하는 크기 K 최소 힙과, 다리 전체 공유 하중 퇴장을 관리하는 `exitTime` 최소 힙 2개를 운영",
        "시간은 두 이벤트(차선 가용 시각 vs 공유 하중 퇴장 시각) 중 필요한 시점으로 점프해 O(N log K + N log N)에 시뮬레이션 가능",
      ],
      answerScript:
        "차선별 다음 진입 시각을 관리하는 크기 K 최소 힙과 공유 하중 퇴장 시각을 관리하는 전역 최소 힙을 함께 둡니다. 매 트럭마다 가장 빨리 열리는 차선 시각과 하중 조건을 만족하는 퇴장 시각 중 최댓값으로 점프하면 O(N log K + N log N)에 시뮬레이션됩니다.",
      tradeoffNote: "1차선에서는 퇴장 순서가 단조 증가해 FIFO 큐로 충분했지만, K차선이나 속도 차이 시 역전될 수 있어 PriorityQueue가 필수입니다.",
    },
  ],
};
