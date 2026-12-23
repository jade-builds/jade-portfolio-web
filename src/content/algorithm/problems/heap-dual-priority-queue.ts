import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "heap-dual-priority-queue",
  categoryId: "heap",
  title: "이중우선순위큐",
  level: 3,
  programmersId: "42628",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42628",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "최솟값과 최댓값 양방향 삭제를 동시에 지원하기 위해 최소·최대 힙 + 지연 삭제(Lazy Deletion)와 균형 이진 탐색 트리(TreeMap)의 시간·공간·중복원소 처리 트레이드오프를 비교 구현합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "4 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "8 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "9 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "6 min" },
    ],
    complexityEvolution: "O(N²) (정렬 리스트 삽입/삭제) → O(N log N) (TreeMap / 이중 힙 지연 삭제)",
    keyPattern: "지연 삭제 이중 힙 (Lazy Deletion) / TreeMap 빈도 맵",
  },
  spec: {
    problemStatement: [
      "정수 삽입과 최댓값·최솟값 삭제 명령을 모두 처리하는 이중 우선순위 큐를 구현해야 합니다. 명령어 배열 operations의 각 원소는 'I 정수' (해당 정수 삽입), 'D 1' (큐에서 최댓값 1개 삭제), 'D -1' (큐에서 최솟값 1개 삭제) 세 가지 형태로 주어집니다.",
      "명령어 개수는 1개 이상 1,000,000개 이하이며, 삽입되는 정수는 32비트 부호 있는 정수 범위입니다. 큐가 비어 있는 상태에서 삭제('D 1' 또는 'D -1') 명령이 들어오면 오류 없이 해당 명령을 무시해야 합니다.",
      "또한 같은 정수가 여러 번 삽입될 수 있으며, 삭제 명령은 해당 극단값 1개만 제거합니다. 모든 명령을 처리한 뒤 큐가 비어 있으면 [0, 0]을, 비어 있지 않다면 [최댓값, 최솟값]을 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: 'operations = ["I 16", "I -5643", "D -1", "D 1", "D 1", "I 123", "D -1"]',
        output: "[0, 0]",
        explanation:
          "16, -5643 삽입 후 최솟값(-5643)과 최댓값(16)을 삭제하고 빈 큐에 대한 D 1은 무시합니다. 이후 123을 넣고 다시 삭제해 최종 빈 큐가 되어 [0, 0]을 반환합니다.",
      },
      {
        input: 'operations = ["I -45", "I 653", "D 1", "I -642", "I 45", "I 97", "D 1", "D -1", "I 333"]',
        output: "[333, -45]",
        explanation:
          "최댓값 653, 97과 최솟값 -642가 차례로 삭제되고 마지막에 333이 남아 [-45, 45, 333] 중 [333, -45]를 반환합니다.",
      },
      {
        input: 'operations = ["I 5", "I 5", "D 1"]',
        output: "[5, 5]",
        explanation:
          "동일 값 5가 두 번 삽입된 뒤 1개만 삭제되었으므로 나머지 5가 1개 남아 최댓값과 최솟값이 모두 5입니다.",
      },
    ],
    summary:
      "삽입('I x'), 최댓값 삭제('D 1'), 최솟값 삭제('D -1') 연산 시퀀스를 처리한 뒤 최종 [최댓값, 최솟값] (빈 큐는 [0, 0])을 반환하는 양방향 우선순위 큐 문제입니다.",
    specSummary: {
      goal: "삽입·최대삭제·최소삭제 시퀀스 처리 후 최종 [최댓값, 최솟값] (빈 큐 [0, 0]) 반환",
      input: "명령어 문자열 배열 operations (1 ≤ N ≤ 1,000,000, 'I n' / 'D 1' / 'D -1')",
      output: "[최댓값, 최솟값] 길이 2 정수 배열",
      keyConstraints: [
        "1 ≤ N ≤ 1,000,000",
        "중복 값 삽입 허용",
        "빈 큐 삭제 무시",
        "32비트 부호 정수 극값",
      ],
    },
    deductionFormula: {
      constraint: "N = 1,000,000",
      budget: "명령당 O(log N) · 총 10⁷ 연산 이내",
      targetComplexity: "O(N log N)",
    },
    edgeCaseMatrix: [
      {
        caseName: "중복 값 다중 삽입",
        sampleInput: '["I 5", "I 5", "D 1"]',
        handling: "Set 사용 시 1회 삭제로 소멸 → 삽입 ID(alive[]) 또는 빈도 맵으로 [5, 5] 유지",
      },
      {
        caseName: "빈 큐 삭제 무시 & 단일 잔여",
        sampleInput: '["D 1", "D -1", "I 42"]',
        handling: "고아 원소 정리(purge) 후 비었으면 삭제 스킵 · 1개 남으면 [42, 42]",
      },
      {
        caseName: "최종 반환 전 고아 정리 누락",
        sampleInput: '["I 16", "I -5643", "D -1", "D 1", ...]',
        handling: "루프 종료 후에도 양쪽 힙 top의 !alive 원소를 모두 pop해야 정확한 극값 조회",
      },
      {
        caseName: "32비트 정수 극값 비교자",
        sampleInput: '["I 2147483647", "I -2147483648", "I 0", "D -1"]',
        handling: "(b - a) 뺄셈 오버플로 금지 → Integer.compare(b, a) 필수",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "op 1/7 · I 16 (id=0)",
        arrayTitle: "operations 지연 삭제 힙 추적",
        items: [
          { value: "I 16", state: "active" },
          { value: "I -5643", state: "idle" },
          { value: "D -1", state: "idle" },
          { value: "D 1", state: "idle" },
          { value: "D 1", state: "idle" },
          { value: "I 123", state: "idle" },
          { value: "D -1", state: "idle" },
        ],
        mapState: [
          { key: "alive count", count: 1, delta: "inc" },
          { key: "minTop", count: 16 },
          { key: "maxTop", count: 16 },
        ],
        note: "alive[0]=T · min_h=[(16,0)], max_h=[(-16,0)] 적재",
      },
      {
        step: 2,
        label: "op 2/7 · I -5643 (id=1)",
        arrayTitle: "operations 지연 삭제 힙 추적",
        items: [
          { value: "I 16", state: "done" },
          { value: "I -5643", state: "active" },
          { value: "D -1", state: "idle" },
          { value: "D 1", state: "idle" },
          { value: "D 1", state: "idle" },
          { value: "I 123", state: "idle" },
          { value: "D -1", state: "idle" },
        ],
        mapState: [
          { key: "alive count", count: 2, delta: "inc" },
          { key: "minTop", count: -5643 },
          { key: "maxTop", count: 16 },
        ],
        note: "alive[1]=T · 최솟값 -5643, 최댓값 16 양쪽 힙 동기 삽입",
      },
      {
        step: 3,
        label: "op 3/7 · D -1 (최솟값 -5643 삭제)",
        arrayTitle: "operations 지연 삭제 힙 추적",
        items: [
          { value: "I 16", state: "done" },
          { value: "I -5643", state: "missing" },
          { value: "D -1", state: "active" },
          { value: "D 1", state: "idle" },
          { value: "D 1", state: "idle" },
          { value: "I 123", state: "idle" },
          { value: "D -1", state: "idle" },
        ],
        mapState: [
          { key: "alive count", count: 1, delta: "dec" },
          { key: "minTop", count: 16 },
          { key: "stale (max_h)", count: 1, delta: "inc" },
        ],
        note: "min_h에서 (-5643,1) pop 후 alive[1]=F 마킹(max_h 내 잔류)",
      },
      {
        step: 4,
        label: "op 4/7 · D 1 (최댓값 16 삭제)",
        arrayTitle: "operations 지연 삭제 힙 추적",
        items: [
          { value: "I 16", state: "missing" },
          { value: "I -5643", state: "missing" },
          { value: "D -1", state: "done" },
          { value: "D 1", state: "active" },
          { value: "D 1", state: "idle" },
          { value: "I 123", state: "idle" },
          { value: "D -1", state: "idle" },
        ],
        mapState: [
          { key: "alive count", count: 0, delta: "zero" },
          { key: "stale 총합", count: 2, delta: "inc" },
        ],
        note: "max_h에서 (-16,0) pop 후 alive[0]=F 마킹 → 유효 원소 0개",
      },
      {
        step: 5,
        label: "op 5/7 · D 1 (고아 청소 후 무시)",
        arrayTitle: "operations 지연 삭제 힙 추적",
        items: [
          { value: "I 16", state: "missing" },
          { value: "I -5643", state: "missing" },
          { value: "D -1", state: "done" },
          { value: "D 1", state: "done" },
          { value: "D 1", state: "active" },
          { value: "I 123", state: "idle" },
          { value: "D -1", state: "idle" },
        ],
        mapState: [
          { key: "alive count", count: 0, delta: "zero" },
          { key: "max_h size", count: 0, delta: "zero" },
        ],
        note: "max_h top 고아 (5643,1) purge 후 빈 힙 확인 → D 1 무시",
      },
      {
        step: 6,
        label: "op 6/7 · I 123 (id=5)",
        arrayTitle: "operations 지연 삭제 힙 추적",
        items: [
          { value: "I 16", state: "missing" },
          { value: "I -5643", state: "missing" },
          { value: "D -1", state: "done" },
          { value: "D 1", state: "done" },
          { value: "D 1", state: "done" },
          { value: "I 123", state: "active" },
          { value: "D -1", state: "idle" },
        ],
        mapState: [
          { key: "alive count", count: 1, delta: "inc" },
          { key: "minTop (고아)", count: 16 },
          { key: "maxTop", count: 123 },
        ],
        note: "alive[5]=T 삽입 · min_h top엔 아직 고아 (16,0)이 존재",
      },
      {
        step: 7,
        label: "op 7/7 · D -1 (고아 16 건너뛰고 123 삭제)",
        arrayTitle: "operations 지연 삭제 힙 추적",
        items: [
          { value: "I 16", state: "missing" },
          { value: "I -5643", state: "missing" },
          { value: "D -1", state: "done" },
          { value: "D 1", state: "done" },
          { value: "D 1", state: "done" },
          { value: "I 123", state: "missing" },
          { value: "D -1", state: "active" },
        ],
        mapState: [
          { key: "alive count", count: 0, delta: "zero" },
          { key: "min_h size", count: 0, delta: "zero" },
        ],
        note: "min_h top 고아 (16,0) purge 후 유효 원소 (123,5) 삭제 (alive[5]=F)",
      },
      {
        step: 8,
        label: "최종 정리 · max_h purge → [0, 0]",
        arrayTitle: "최종 반환 결과 ([0, 0])",
        items: [
          { value: "I 16", state: "missing" },
          { value: "I -5643", state: "missing" },
          { value: "D -1", state: "done" },
          { value: "D 1", state: "done" },
          { value: "D 1", state: "done" },
          { value: "I 123", state: "missing" },
          { value: "D -1", state: "done" },
        ],
        mapState: [
          { key: "alive count", count: 0, delta: "zero" },
          { key: "반환 [max,min]", count: 0, delta: "zero" },
        ],
        note: "max_h 고아 (-123,5) 청소 후 두 힙 모두 비어 [0, 0] 반환",
      },
    ],
    signature: {
      java: "int[] solve(String[] operations)",
      python: "def solve(operations: list[str]) -> list[int]:",
    },
    inputOutput: {
      input: [
        "operations: 명령어 문자열 배열 (1 ≤ N ≤ 1,000,000, 각 명령은 'I n', 'D 1', 'D -1')",
      ],
      output: "모든 연산 후 [최댓값, 최솟값] (큐가 비어 있으면 [0, 0])",
    },
    constraints: [
      {
        label: "명령어 수 N",
        value: "1 ≤ N ≤ 1,000,000",
        implication: "정렬 유지 리스트의 중간/앞단 시프트 O(N²)는 시간 초과 → 모든 연산 평균/최악 O(log N) 필수",
      },
      {
        label: "중복 값 허용",
        value: "동일 정수 다중 삽입 가능",
        implication: "단순 HashSet/TreeSet 사용 시 중복 원소가 1개로 합쳐져 오답 → 고유 ID 또는 빈도 카운트 필수",
      },
      {
        label: "빈 큐 삭제 무시",
        value: "Empty Queue + D 1 / D -1",
        implication: "지연 삭제 힙 사용 시 이미 삭제된 고아(stale) 원소를 먼저 정리(purge)한 뒤 empty 여부 확인 필수",
      },
      {
        label: "32비트 정수 극값",
        value: "-2³¹ ≤ val ≤ 2³¹ - 1",
        implication: "Java 최대 힙 비교자에서 `(a, b) -> b - a` 뺄셈은 오버플로로 정렬 순서 붕괴 → `Integer.compare(b, a)` 필수",
      },
    ],
    complexityDeduction: {
      headline: "최대 N = 1,000,000 → 연산당 O(log N) 자료구조 필수",
      rationale: [
        "정렬된 배열을 유지하면 `bisect`/이진 탐색으로 삽입 위치는 O(log N)에 찾지만, 배열 중간 삽입 및 최솟값 `pop(0)`이 O(N) 시프트를 유발해 전체 O(N²)가 됩니다.",
        "Java는 Red-Black Tree 기반 `TreeMap<Integer, Integer>`(값 → 빈도)를 쓰면 `firstKey()`, `lastKey()`, 삽입/삭제 모두 엄밀한 최악 O(log N)으로 양쪽 극값을 동기화할 수 있습니다.",
        "Python 표준 라이브러리에는 균형 BST가 없으므로, 최소 힙 + 최대 힙 두 개를 두고 각 삽입에 고유 인덱스 `id`와 `alive[id]` 불리언 배열을 매핑하는 지연 삭제(Lazy Deletion)가 총 O(N log N)으로 최적입니다.",
      ],
    },
    edgeCases: [
      "중복 원소 처리: [I 5, I 5, D 1] 후 [5, 5] 반환 여부 (TreeSet 사용 시 1번 삭제로 비어버리는 치명적 버그)",
      "최종 1개 남는 경우: [D 1, D -1, I 42] → 최댓값이자 최솟값이 동일 원소 42이므로 [42, 42]",
      "최종 결과 반환 전 지연 삭제 정리 누락: 모든 루프 종료 후에도 양쪽 힙 top의 `!alive` 원소를 정리해야 정확한 max/min 조회 가능",
      "Java 뺄셈 비교자 오버플로: `I 2147483647`, `I -2147483648` 비교 시 `(b - a)`는 오버플로 발생 → `Integer.compare(b, a)` 또는 `Collections.reverseOrder()` 필수",
    ],
    examples: [
      {
        label: "예시 1 (빈 큐 반환)",
        input: '["I 16", "I -5643", "D -1", "D 1", "D 1", "I 123", "D -1"]',
        output: "[0, 0]",
        note: "빈 큐 삭제 무시 및 최종 빈 큐 [0, 0]",
      },
      {
        label: "예시 2 (중복 보존)",
        input: '["I 5", "I 5", "D 1"]',
        output: "[5, 5]",
        note: "중복 삽입 시 1건만 삭제되고 잔여 1건 유지",
      },
      {
        label: "예시 3 (32비트 극값)",
        input: '["I 2147483647", "I -2147483648", "I 0", "D -1"]',
        output: "[2147483647, 0]",
        note: "뺄셈 비교자 오버플로 방어 검증",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-sorted-list",
      stepLabel: "Approach 1 · Baseline",
      title: "이진 삽입 정렬 리스트(bisect.insort / ArrayList)",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "정렬된 배열을 유지하면서 삽입 시 이진 탐색 위치에 끼워 넣고, D 1은 맨 뒤, D -1은 맨 앞에서 제거합니다.",
      interviewScript:
        "정렬된 배열에 bisect.insort로 삽입하고 양 끝을 pop하면 양방향 극값 접근은 간단합니다. 하지만 배열 중간 삽입과 맨 앞 원소 pop(0)이 O(N) 시프트를 발생시켜 N=1,000,000에서 O(N²)으로 시간 초과합니다. 따라서 힙이나 균형 트리로 전환하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "배열 중간 삽입·pop(0)마다 O(N) 시프트가 발생해 N=10⁶에서 O(N²) 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "연속 배열 대신 균형 BST(TreeMap) 또는 지연 삭제 이중 힙으로 O(log N)화.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²) · Python 100k에서도 201.87 ms로 이중 힙(66.46 ms) 대비 3.04배 느림.",
        },
      ],
      pros: [
        "단순 구현: bisect + pop()만으로 양끝 극값 접근 구현 가능",
        "소규모 기준선: N ≤ 10,000 테스트에서 정답 교차 검증용으로 유용",
      ],
      cons: [
        "시프트 병목: Python 100k에서도 201.87 ms (이중 힙 대비 3.04x 느림)",
        "시간 초과 확정: 최대 N=1,000,000에서 O(N²) 연산으로 제출 불가",
      ],
      snippetLang: "python",
      snippetCode: `# Baseline (O(N^2) 시프트 비용)
import bisect
arr = []
for op in operations:
    cmd, v = op.split()
    val = int(v)
    if cmd == "I":
        bisect.insort(arr, val)
    elif arr:
        arr.pop() if val == 1 else arr.pop(0)`,
    },
    {
      id: "approach-2-treemap",
      stepLabel: "Approach 2 · 균형 트리",
      title: "TreeMap<Integer, Integer> 빈도 매핑 (Java)",
      verdict: "improved",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(U) (U ≤ N)",
      summary:
        "Red-Black Tree 기반 TreeMap에 값별 등장 횟수를 저장해 firstKey(최솟값)와 lastKey(최댓값)를 단일 자료구조에서 즉시 조회·감산합니다.",
      interviewScript:
        "Java에서는 TreeMap에 값별 빈도를 저장하는 방식이 가장 깔끔합니다. 지연 삭제용 보조 배열이나 동기화 정리가 전혀 필요 없고, 중복값도 빈도 카운트로 자연스럽게 처리되며 firstKey/lastKey 모두 O(log N)입니다. 다만 노드 객체 오버헤드가 있어 고성능 힙과 실측 비교해 보겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Python 표준 라이브러리엔 TreeMap이 없고, Java에선 Entry 노드 객체 오버헤드 존재.",
        },
        {
          cue: "전환 아이디어",
          text: "TreeMap<값, 빈도> 단일 트리로 firstKey/lastKey를 O(log N) 동기 조회·삭제.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N log N) 시간 · O(U) 공간으로 Java 100k 15.87 ms (이중 힙 15.22 ms와 대등).",
        },
      ],
      pros: [
        "동기화 버그 0%: 지연 삭제 정리 누락 없이 단일 자료구조로 완결",
        "중복 메모리 절감: 고유 값 수 U만큼만 트리 노드 유지",
      ],
      cons: [
        "언어 종속성: Python 표준 라이브러리에 균형 BST가 없어 범용 적용 불가",
        "트리 노드 비용: Java 노드 할당·박싱으로 이중 힙(15.22ms) 대비 소폭 느림(15.87ms)",
      ],
      snippetLang: "java",
      snippetCode: `TreeMap<Integer, Integer> map = new TreeMap<>();
// 삽입: map.merge(val, 1, Integer::sum);
// 삭제: int k = (val == 1) ? map.lastKey() : map.firstKey();
//      if (map.get(k) == 1) map.remove(k); else map.put(k, map.get(k) - 1);`,
    },
    {
      id: "approach-3-dual-heap",
      stepLabel: "Approach 3 · 최적 풀이 (범용)",
      title: "최소·최대 힙 + 고유 ID 기반 지연 삭제(Lazy Deletion)",
      verdict: "optimal",
      timeComplexity: "O(N log N) 분할상환",
      spaceComplexity: "O(N)",
      summary:
        "매 삽입에 연산 인덱스 i를 ID로 부여해 `alive[i] = true`로 표시하고, 최소 힙과 최대 힙 양쪽에 `(값, i)`를 동시에 넣습니다. 삭제 또는 최종 조회 전 각 힙 top의 `!alive[id]`를 모두 pop해 동기화합니다.",
      interviewScript:
        "Python과 Java 모두에서 동일 패턴으로 쓸 수 있는 해법은 최소 힙과 최대 힙에 (값, 삽입ID)를 함께 넣고 alive 불리언 배열로 지연 삭제하는 것입니다. 각 원소는 각 힙에 최대 1번 들어가고 최대 1번 나오므로 전체 시간복잡도는 정확히 O(N log N)입니다. 특히 값 자체의 빈도 맵 대신 삽입 ID를 쓰면 중복값 구분이 O(1) 배열 인덱싱으로 끝나 해시 조회조차 필요 없습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "삭제 직전(2곳)과 최종 반환 직전(1곳) 총 3곳의 stale purge 누락 주의 및 최악 2N 공간.",
        },
        {
          cue: "전환 아이디어",
          text: "삽입 인덱스 id + boolean[] alive로 중복 원소까지 1:1 식별하며 최소·최대 힙 동기화.",
        },
        {
          cue: "복잡도 근거",
          text: "분할상환 O(N log N)으로 Java(15.22 ms)·Python(66.46 ms) 모두 최속.",
        },
      ],
      pros: [
        "언어 비의존 최속: Java 15.22 ms, Python 66.46 ms로 양쪽 모두 최속",
        "O(1) 중복 식별: 해시 맵 대신 boolean[] alive 인덱싱만으로 중복 원소 구분",
      ],
      cons: [
        "3곳 동기화 필수: 최대 삭제, 최소 삭제, 최종 반환 전 고아 정리 누락 시 오답",
        "공간 팽창 가능: 한쪽 극값만 삭제하면 반대쪽 힙에 죽은 원소가 최대 N개 잔존",
      ],
      snippetLang: "python",
      snippetCode: `alive[idx] = True
heapq.heappush(min_h, (val, idx))
heapq.heappush(max_h, (-val, idx))
# 삭제 시: while h and not alive[h[0][1]]: heapq.heappop(h)`,
    },
  ],
  implementations: [
    {
      id: "java-dual-heap",
      language: "java",
      approachId: "approach-3-dual-heap",
      label: "Approach 3 · 이중 힙 + alive[] 지연 삭제 (최고 속도)",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "Comparator에 Integer.compare(b[0], a[0])를 사용해 32비트 극값 뺄셈 오버플로를 방지합니다. 100k 기준 중앙값 15.22 ms.",
      code: `import java.util.Comparator;
import java.util.PriorityQueue;

public class Solution {
    public int[] solveDualHeap(String[] operations) {
        int n = operations.length;
        boolean[] alive = new boolean[n];
        PriorityQueue<int[]> minPq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        PriorityQueue<int[]> maxPq = new PriorityQueue<>((a, b) -> Integer.compare(b[0], a[0]));

        for (int i = 0; i < n; i++) {
            String op = operations[i];
            char cmd = op.charAt(0);
            int val = Integer.parseInt(op.substring(2));
            if (cmd == 'I') {
                alive[i] = true;
                int[] node = new int[]{val, i};
                minPq.offer(node);
                maxPq.offer(node);
            } else if (val == 1) {
                while (!maxPq.isEmpty() && !alive[maxPq.peek()[1]]) maxPq.poll();
                if (!maxPq.isEmpty()) alive[maxPq.poll()[1]] = false;
            } else {
                while (!minPq.isEmpty() && !alive[minPq.peek()[1]]) minPq.poll();
                if (!minPq.isEmpty()) alive[minPq.poll()[1]] = false;
            }
        }
        while (!maxPq.isEmpty() && !alive[maxPq.peek()[1]]) maxPq.poll();
        while (!minPq.isEmpty() && !alive[minPq.peek()[1]]) minPq.poll();

        if (minPq.isEmpty()) return new int[]{0, 0};
        return new int[]{maxPq.peek()[0], minPq.peek()[0]};
    }
}`,
    },
    {
      id: "java-treemap",
      language: "java",
      approachId: "approach-2-treemap",
      label: "Approach 2 · TreeMap<Integer, Integer>",
      complexity: "O(N log N) time / O(U) space",
      notes:
        "지연 삭제 동기화가 필요 없어 Java 라이브코딩에서 실수 위험이 가장 적은 코드입니다. 100k 기준 중앙값 15.87 ms.",
      code: `import java.util.TreeMap;

public class Solution {
    public int[] solveTreeMap(String[] operations) {
        TreeMap<Integer, Integer> map = new TreeMap<>();
        for (String op : operations) {
            char cmd = op.charAt(0);
            int val = Integer.parseInt(op.substring(2));
            if (cmd == 'I') {
                map.merge(val, 1, Integer::sum);
            } else if (!map.isEmpty()) {
                int key = (val == 1) ? map.lastKey() : map.firstKey();
                int cnt = map.get(key);
                if (cnt == 1) {
                    map.remove(key);
                } else {
                    map.put(key, cnt - 1);
                }
            }
        }
        if (map.isEmpty()) {
            return new int[]{0, 0};
        }
        return new int[]{map.lastKey(), map.firstKey()};
    }
}`,
    },
    {
      id: "python-dual-heap",
      language: "python",
      approachId: "approach-3-dual-heap",
      label: "Approach 3 · 이중 heapq + alive[] (권장)",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "최대 힙에는 `-val`을 넣어 Python min-heap으로 max-heap을 구현하고 `alive` 리스트로 O(1) 유효성 판별을 수행합니다.",
      code: `import heapq


def solve_dual_heap(operations: list[str]) -> list[int]:
    min_h: list[tuple[int, int]] = []
    max_h: list[tuple[int, int]] = []
    alive = [False] * len(operations)

    for idx, op in enumerate(operations):
        cmd, val_str = op.split()
        val = int(val_str)
        if cmd == "I":
            alive[idx] = True
            heapq.heappush(min_h, (val, idx))
            heapq.heappush(max_h, (-val, idx))
        elif val == 1:
            while max_h and not alive[max_h[0][1]]:
                heapq.heappop(max_h)
            if max_h:
                _, pop_id = heapq.heappop(max_h)
                alive[pop_id] = False
        else:
            while min_h and not alive[min_h[0][1]]:
                heapq.heappop(min_h)
            if min_h:
                _, pop_id = heapq.heappop(min_h)
                alive[pop_id] = False

    while max_h and not alive[max_h[0][1]]:
        heapq.heappop(max_h)
    while min_h and not alive[min_h[0][1]]:
        heapq.heappop(min_h)

    if not min_h:
        return [0, 0]
    return [-max_h[0][0], min_h[0][0]]`,
    },
    {
      id: "python-bisect",
      language: "python",
      approachId: "approach-1-sorted-list",
      label: "Approach 1 · bisect 정렬 리스트 (비교군)",
      complexity: "O(N²) time / O(N) space",
      notes:
        "정렬 유지 배열의 pop(0)/insort 시프트 병목을 실측 비교하기 위한 Baseline 구현입니다.",
      code: `import bisect


def solve_bisect(operations: list[str]) -> list[int]:
    arr: list[int] = []
    for op in operations:
        cmd, val_str = op.split()
        val = int(val_str)
        if cmd == "I":
            bisect.insort(arr, val)
        elif arr:
            if val == 1:
                arr.pop()
            else:
                arr.pop(0)
    return [arr[-1], arr[0]] if arr else [0, 0]`,
    },
  ],
  dryRun: {
    title: "이중 힙 + 지연 삭제(alive[]) 상태 추적 (Dry-Run)",
    inputDescription: 'operations = ["I 16", "I -5643", "D -1", "D 1", "D 1", "I 123", "D -1"]',
    expectedOutput: "[0, 0]",
    steps: [
      {
        step: 1,
        phase: "id=0: I 16",
        action: "alive[0]=T, push min/max",
        state: "min=[(16,0)], max=[(-16,0)]",
        note: "유효 원소 {0: 16}",
      },
      {
        step: 2,
        phase: "id=1: I -5643",
        action: "alive[1]=T, push min/max",
        state: "min=[(-5643,1),(16,0)], max=[(-16,0),(5643,1)]",
        note: "유효 원소 {0:16, 1:-5643}",
      },
      {
        step: 3,
        phase: "id=2: D -1",
        action: "pop min → ( -5643, 1 ), alive[1]=F",
        state: "min=[(16,0)], max=[(-16,0),(5643,1)]",
        note: "max_h 내 (5643,1)은 아직 지연 삭제 대기",
      },
      {
        step: 4,
        phase: "id=3: D 1",
        action: "pop max → (-16, 0), alive[0]=F",
        state: "min=[(16,0)], max=[(5643,1)]",
        note: "현재 유효 원소 없음(모두 false)",
      },
      {
        step: 5,
        phase: "id=4: D 1",
        action: "max top (5643,1) alive=F → purge 후 빈 힙",
        state: "min=[(16,0)], max=[]",
        note: "빈 큐 삭제 무시됨",
      },
      {
        step: 6,
        phase: "id=5: I 123",
        action: "alive[5]=T, push min/max",
        state: "min=[(16,0),(123,5)], max=[(-123,5)]",
        note: "min_h top에는 여전히 고아 (16,0)이 존재",
      },
      {
        step: 7,
        phase: "id=6: D -1",
        action: "min top (16,0) alive=F 제거 → (123,5) 삭제",
        state: "min=[], max=[(-123,5)]",
        note: "지연 삭제가 정확히 고아 (16,0)을 건너뛰고 123 제거",
      },
      {
        step: 8,
        phase: "최종 정리",
        action: "max top (-123,5) alive=F 제거 → 빈 힙",
        state: "return [0, 0]",
        note: "두 힙 모두 비어 [0, 0] 반환",
      },
    ],
    resultSummary:
      "지연 삭제(alive 배열)를 통해 양쪽 힙에 남아 있던 고아 원소를 필요할 때만 O(log N)으로 청소해 정확히 [0, 0]을 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100000,
      nCompletion: 100000,
      nameLength: 8,
      uniqueNames: 60000,
      duplicateEntries: 40000,
      missingName: "Java [476071,-446819] / Py [658706,-671651]",
      description:
        "삽입 60% · 최대 삭제 20% · 최소 삭제 20% 비율로 구성된 N=100,000 명령어 시퀀스(값 범위 -10⁶..10⁶, seed=42628)를 실행해 정합성과 지연시간을 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 7, expected: "[0, 0]", status: "PASS", note: "빈 큐 삭제 무시 포함 기본" },
          { caseName: "case2_remain", n: 9, expected: "[333, -45]", status: "PASS", note: "복합 삽입·양방향 삭제" },
          { caseName: "case3_duplicates", n: 3, expected: "[5, 5]", status: "PASS", note: "동일 값 중복 2건 중 1건 삭제" },
          { caseName: "case4_empty_deletes", n: 3, expected: "[42, 42]", status: "PASS", note: "초기 빈 큐 연속 삭제 후 1건 삽입" },
          { caseName: "case5_int_extremes", n: 4, expected: "[2147483647, 0]", status: "PASS", note: "MIN_VALUE/MAX_VALUE 비교자 오버플로 검증" },
          { caseName: "case6_large_100k", n: 100000, expected: "[476071, -446819]", status: "PASS", note: "10만 명령 TreeMap vs 이중힙 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_treemap",
            label: "Approach 2 · TreeMap<Integer, Integer>",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 17.4047,
            medianMs: 15.872,
            minMs: 12.5304,
            p95Ms: 25.269,
            maxMs: 28.1159,
            ratioVsBest: "1.04x",
          },
          {
            approachKey: "approach3_dual_heap",
            label: "Approach 3 · 이중 힙 + alive[]",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 15.6084,
            medianMs: 15.2167,
            minMs: 13.8657,
            p95Ms: 18.7548,
            maxMs: 20.4006,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Java에서 이중 힙(15.22 ms)과 TreeMap(15.87 ms)은 거의 대등한 성능을 보이나, TreeMap은 지연 삭제 동기화가 필요 없고 힙에 고아 노드가 쌓이지 않는 장점이 있습니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 7, expected: "[0, 0]", status: "PASS", note: "빈 큐 삭제 무시 포함 기본" },
          { caseName: "case2_remain", n: 9, expected: "[333, -45]", status: "PASS", note: "복합 삽입·양방향 삭제" },
          { caseName: "case3_duplicates", n: 3, expected: "[5, 5]", status: "PASS", note: "중복 2건 중 1건 삭제" },
          { caseName: "case4_empty_deletes", n: 3, expected: "[42, 42]", status: "PASS", note: "빈 큐 연속 삭제 후 1건 삽입" },
          { caseName: "case5_int_extremes", n: 4, expected: "[2147483647, 0]", status: "PASS", note: "32비트 경계" },
          { caseName: "case6_large_100k", n: 100000, expected: "[658706, -671651]", status: "PASS", note: "10만 명령 bisect vs 이중힙 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_sorted_list",
            label: "Approach 1 · bisect.insort + pop(0)",
            complexity: "O(N²)",
            runs: 10,
            meanMs: 217.8876,
            medianMs: 201.8674,
            minMs: 190.2608,
            p95Ms: 245.5415,
            maxMs: 325.8802,
            ratioVsBest: "3.04x",
          },
          {
            approachKey: "approach3_dual_heap",
            label: "Approach 3 · 이중 heapq + alive[]",
            complexity: "O(N log N)",
            runs: 15,
            meanMs: 67.3586,
            medianMs: 66.4588,
            minMs: 63.4086,
            p95Ms: 73.5875,
            maxMs: 73.6053,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서 이중 heapq(66.46 ms)가 bisect 리스트(201.87 ms)보다 3.04배 빠르며, 100만 건 규모에서는 O(N²)과 O(N log N) 격차가 수십 배 이상으로 벌어집니다.",
      },
    ],
    interpretationNotes: [
      "bisect Baseline은 실행 시간 제어상 10회 측정(warmup 2회), 나머지는 15~20회 측정한 실측값입니다.",
      "Java Random과 Python random 시퀀스 차이로 10만 건 최종 잔여 극값은 각 언어별 결정적 시퀀스로 교차 검증했습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-min-max-heap",
      title: "단일 배열 기반 Min-Max Heap vs 이중 힙 메모리 오버헤드",
      interviewerQuestion:
        "이중 힙은 삽입 후 삭제가 한쪽으로만 치우치면 반대쪽 힙에 죽은 원소가 최대 N개까지 쌓여 메모리가 2배 이상 들 수 있습니다. 단일 자료구조로 이를 해결할 방법이 있나요?",
      intent: "지연 삭제의 메모리 팽창 한계와 대안 자료구조(Min-Max Heap, Interval Heap, Balanced BST) 인지 여부 확인",
      keyPoints: [
        "한쪽 극값만 반복 삭제(예: D 1만 N/2회)하면 min_h에는 죽은 원소가 계속 남아 최대 2N 공간 점유",
        "대안 1: Java `TreeMap` / C++ `std::multiset` 같은 균형 BST는 즉시 삭제로 항상 현재 원소 수만큼만 O(K) 메모리 사용",
        "대안 2: 짝수 레벨은 최소 힙, 홀수 레벨은 최대 힙 불변식을 유지하는 단일 배열 **Min-Max Heap**은 O(K) 공간 + 포인터 없는 배열 캐시 효율 제공",
        "실무 타협안: 이중 힙을 쓰되 죽은 원소 비율이 50%를 넘으면 살아있는 원소만으로 양쪽 힙을 O(K) 재구축(Compaction)",
      ],
      answerScript:
        "한쪽 극값만 반복 삭제하면 반대쪽 힙에 죽은 원소가 누적되므로, 메모리 상한을 생존 원소 수 K로 묶으려면 TreeMap 같은 균형 BST나 단일 배열 Min-Max Heap을 사용합니다. 이중 힙을 유지해야 한다면 죽은 원소 비율이 50%를 넘을 때 살아있는 원소만으로 O(K) 재구축(Compaction)합니다.",
      tradeoffNote: "대칭 최소-최대 힙(SMMH)이나 Interval Heap도 단일 배열 O(N) 공간으로 O(log N) 양방향 삭제를 지원합니다.",
    },
    {
      id: "fu-2-comparator-overflow",
      title: "Java PriorityQueue 비교자 뺄셈 오버플로 함정",
      interviewerQuestion:
        "Java에서 최대 힙을 만들 때 `(a, b) -> b - a`로 작성하면 왜 위험하고, 실제로 어떤 장애로 이어지나요?",
      intent: "정수 오버플로가 비교자의 추이성(Transitivity)을 깨뜨리는 실전 버그 인지 점검",
      keyPoints: [
        "`a = -2,147,483,648`, `b = 1`일 때 `b - a = 1 - (-2^31) = -2^31 + 1`(음수!)로 오버플로",
        "즉 `b > a`인데도 `b - a < 0`이 반환되어 힙/TimSort의 비교 불변식(Strict Weak Ordering)이 붕괴되고 오답 또는 IllegalArgumentException 발생",
        "반드시 `Integer.compare(b, a)` 또는 `Comparator.reverseOrder()`를 사용해야 안전",
      ],
      answerScript:
        "`b - a`는 두 값의 차가 32비트 정수 범위를 넘으면 부호가 반전되어(예: `1 - Integer.MIN_VALUE < 0`) 힙 불변식이 붕괴됩니다. Java에서는 반드시 `Integer.compare(b, a)`나 `Comparator.reverseOrder()`로 오버플로 없는 크기 비교를 해야 합니다.",
      tradeoffNote: "Arrays.sort에서 뺄셈 비교자를 쓰면 TimSort가 비교 계약 위반을 감지해 런타임 예외(`IllegalArgumentException`)를 던지기도 합니다.",
    },
    {
      id: "fu-3-kth-query",
      title: "양끝이 아니라 실시간 중앙값 / K번째 값 조회로 확장",
      interviewerQuestion:
        "최댓값·최솟값 삭제 외에 '현재 큐의 중앙값 조회'나 '상위 K번째 값 조회' 요구가 추가되면 어떤 자료구조로 전환해야 하나요?",
      intent: "Order Statistic Tree(순위 통계 트리) 또는 2-Heap 중앙값 구조로 아키텍처 전환 판단력 평가",
      keyPoints: [
        "중앙값 조회만 추가된다면 Max-Heap(하위 절반) + Min-Heap(상위 절반) 크기 균형 유지로 O(log N) 삽입 / O(1) 중앙값 가능",
        "임의의 K번째 값 조회 및 삭제까지 필요하면 각 서브트리 크기(size)를 저장하는 Order Statistic Tree(Treap / PBDS / Fenwick Tree + 좌표압축) 필요",
      ],
      answerScript:
        "중앙값 조회만 추가되면 하단 최대 힙과 상단 최소 힙의 크기 균형을 1 이하로 유지해 O(1)에 조회합니다. 임의의 K번째 값 조회·삭제가 필요하면 서브트리 크기를 관리하는 Order Statistic Tree나 좌표 압축 + 펜윅 트리로 O(log N)에 처리합니다.",
      tradeoffNote: "좌표 압축 + 펜윅 트리는 삽입 가능한 값 후보가 사전에 알려져 있거나 오프라인 처리가 가능할 때 구현이 가장 간결합니다.",
    },
  ],
};
