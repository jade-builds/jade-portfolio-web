import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "sq-hate-same-number",
  categoryId: "stack-queue",
  title: "같은 숫자는 싫어",
  level: 1,
  programmersId: "12906",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/12906",
  updatedAt: "2026-12-22",
  estimatedMinutes: 15,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "N ≤ 1,000,000 제약에서 Set 중복 제거와의 차이를 명확히 구분하고, Stack/Deque 박싱 오버헤드를 원시 배열(int[]) 2-pass 또는 직전 값(prev) 비교로 줄여 메모리·속도를 6배 이상 최적화하는 감각을 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "2 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "4 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "4 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "3 min" },
    ],
    complexityEvolution: "O(N²) (리스트 앞/중간 삭제) → O(N) 박싱 스택 → O(N) 원시 배열/단일 패스",
    keyPattern: "단일 패스 연속 중복 압축 (prev 상태 추적)",
  },
  spec: {
    problemStatement: [
      "0부터 9까지의 숫자로 이루어진 정수 배열 arr가 주어집니다. 배열에서 연속적으로 같은 숫자가 나타나는 구간은 단 1개만 남기고 나머지를 모두 제거하려 합니다.",
      "단, 전체 배열에서 중복을 없애는(Set) 것이 아니라 '인접해 연속으로 등장한 숫자'만 압축해야 하며, 제거 후 남은 원소들의 원래 상대적 순서는 반드시 유지되어야 합니다.",
      "배열 길이 N이 최대 1,000,000이므로 반드시 O(N) 단일 선형 스캔 계열로 풀어야 하며, 100만 개 원소의 오토박싱 비용이 실제 실행 시간에 큰 차이를 만듭니다.",
    ],
    sampleCases: [
      {
        input: "arr = [1, 1, 3, 3, 0, 1, 1]",
        output: "[1, 3, 0, 1]",
        explanation:
          "연속된 1, 3, 1을 각각 1개로 압축하면 [1, 3, 0, 1]이 됩니다. 앞의 1과 뒤의 1은 연속하지 않으므로 모두 유지됩니다.",
      },
      {
        input: "arr = [4, 4, 4, 3, 3]",
        output: "[4, 3]",
        explanation: "연속된 4와 3을 각각 하나씩 남겨 [4, 3]을 반환합니다.",
      },
    ],
    summary:
      "0~9 정수 배열에서 인접해 연속 반복되는 숫자만 하나로 압축하고 순서를 유지해 반환합니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    specSummary: {
      goal: "인접해 연속 중복되는 숫자만 1개로 압축하고 원래 순서 보존",
      input: "arr: 0~9 사이 정수 배열 (1 ≤ N ≤ 1,000,000)",
      output: "연속 중복이 제거된 순서 보존 int[]",
      keyConstraints: [
        "1 ≤ N ≤ 1,000,000",
        "원소 값 0 ≤ x ≤ 9",
        "Set 중복 제거 금지",
        "sentinel prev = -1",
      ],
    },
    deductionFormula: {
      constraint: "N = 1,000,000",
      budget: "O(N) 단일 스캔 · 박싱 제거",
      targetComplexity: "O(N) 시간 · O(1) 보조 공간",
    },
    edgeCaseMatrix: [
      {
        caseName: "최소 입력 N=1 (값 0)",
        sampleInput: "[0]",
        handling: "prev를 0이 아닌 -1 sentinel로 초기화해 첫 원소 0 누락 방지",
      },
      {
        caseName: "전원 동일 숫자",
        sampleInput: "[9, 9, 9, 9, 9]",
        handling: "첫 9만 채택 후 나머지 4개 연속 스킵 → [9] 반환",
      },
      {
        caseName: "비연속 동일 값 재등장",
        sampleInput: "[1, 1, 0, 1]",
        handling: "Set 사용 금지 · 직전 값(prev)과만 비교해 [1, 0, 1] 유지",
      },
      {
        caseName: "중복 없는 교대 입력",
        sampleInput: "[0, 1, 0, 1, ...]",
        handling: "결과 길이 == N이므로 Java 2-Pass로 리사이징 없는 1회 할당",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "스캔 1/7 · i=0 x=1 (신규 추가)",
        arrayTitle: "arr = [1, 1, 3, 3, 0, 1, 1] (prev = -1 시작)",
        items: [
          { value: "1", state: "active" },
          { value: "1", state: "idle" },
          { value: "3", state: "idle" },
          { value: "3", state: "idle" },
          { value: "0", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "prev", count: 1 },
          { key: "out len", count: 1, delta: "inc" },
        ],
        note: "1 != prev(-1) → 결과에 1 추가 후 prev = 1 갱신",
      },
      {
        step: 2,
        label: "스캔 2/7 · i=1 x=1 (연속 중복 스킵)",
        arrayTitle: "arr = [1, 1, 3, 3, 0, 1, 1]",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "active" },
          { value: "3", state: "idle" },
          { value: "3", state: "idle" },
          { value: "0", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "prev", count: 1 },
          { key: "out len", count: 1, delta: "zero" },
        ],
        note: "x(1) == prev(1) → 연속 중복이므로 건너뜀",
      },
      {
        step: 3,
        label: "스캔 3/7 · i=2 x=3 (신규 추가)",
        arrayTitle: "arr = [1, 1, 3, 3, 0, 1, 1]",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "3", state: "active" },
          { value: "3", state: "idle" },
          { value: "0", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "prev", count: 3 },
          { key: "out len", count: 2, delta: "inc" },
        ],
        note: "3 != prev(1) → 결과 [1, 3] 추가, prev = 3",
      },
      {
        step: 4,
        label: "스캔 4/7 · i=3 x=3 (연속 중복 스킵)",
        arrayTitle: "arr = [1, 1, 3, 3, 0, 1, 1]",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "3", state: "done" },
          { value: "3", state: "active" },
          { value: "0", state: "idle" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "prev", count: 3 },
          { key: "out len", count: 2, delta: "zero" },
        ],
        note: "x(3) == prev(3) → 연속 중복이므로 건너뜀",
      },
      {
        step: 5,
        label: "스캔 5/7 · i=4 x=0 (신규 추가)",
        arrayTitle: "arr = [1, 1, 3, 3, 0, 1, 1]",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "3", state: "done" },
          { value: "3", state: "done" },
          { value: "0", state: "active" },
          { value: "1", state: "idle" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "prev", count: 0 },
          { key: "out len", count: 3, delta: "inc" },
        ],
        note: "0 != prev(3) → 결과 [1, 3, 0] 추가, prev = 0",
      },
      {
        step: 6,
        label: "스캔 6/7 · i=5 x=1 (비연속 재등장 추가)",
        arrayTitle: "arr = [1, 1, 3, 3, 0, 1, 1]",
        items: [
          { value: "1", state: "done" },
          { value: "1", state: "done" },
          { value: "3", state: "done" },
          { value: "3", state: "done" },
          { value: "0", state: "done" },
          { value: "1", state: "active" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "prev", count: 1 },
          { key: "out len", count: 4, delta: "inc" },
        ],
        note: "1 != prev(0) → 비연속 1이므로 결과 [1, 3, 0, 1]에 유지",
      },
      {
        step: 7,
        label: "스캔 7/7 · i=6 스킵 & [1, 3, 0, 1] 반환",
        arrayTitle: "최종 압축 결과 [1, 3, 0, 1]",
        items: [
          { value: "1", state: "missing" },
          { value: "3", state: "missing" },
          { value: "0", state: "missing" },
          { value: "1", state: "missing" },
        ],
        mapState: [
          { key: "prev", count: 1 },
          { key: "최종 길이", count: 4, delta: "remain" },
        ],
        note: "마지막 i=6(1) 스킵 후 순서 보존된 [1, 3, 0, 1] 반환",
      },
    ],
    signature: {
      java: "int[] solution(int[] arr)",
      python: "def solution(arr: list[int]) -> list[int]:",
    },
    inputOutput: {
      input: ["arr: 0 이상 9 이하의 정수로 이루어진 배열 (1 ≤ N ≤ 1,000,000)"],
      output: "연속 중복이 제거된 순서 보존 정수 배열",
    },
    constraints: [
      {
        label: "배열 크기 N",
        value: "1 ≤ N ≤ 1,000,000",
        implication: "O(N) 필수. 100만 건 규모에서는 객체 박싱(Integer)과 동기화(Stack) 비용이 크게 측정됨",
      },
      {
        label: "원소 값 범위",
        value: "0 ≤ arr[i] ≤ 9",
        implication: "입력에 등장할 수 없는 sentinel 값(-1)으로 직전 원소 prev를 안전하게 초기화 가능",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 포인트: O(N) 알고리즘 + JVM 박싱 제거",
      rationale: [
        "앞에서부터 원소를 읽으며 직전에 남긴 원소와 다를 때만 결과에 추가하면 O(N)에 끝납니다.",
        "Java에서 Deque<Integer>나 Stack<Integer>를 쓰면 100만 개의 Integer 객체가 힙에 생성되어 GC와 박싱 비용이 큽니다(실측 23.14 ms).",
        "반면 원시 int[]로 먼저 유효 개수 count를 센 뒤 정확히 크기 count의 int[]를 채우는 2-pass 방식은 힙 할당이 결과 배열 단 1회뿐이라 실측 3.63 ms로 6.37배 빠릅니다.",
      ],
    },
    edgeCases: [
      "N = 1 최소 입력: [0] → [0] (sentinel을 0이 아닌 -1로 둬야 첫 원소 0이 누락되지 않음)",
      "모든 원소 동일: [9, 9, 9, 9, 9] → [9]",
      "중복이 전혀 없는 교대 패턴: [0, 1, 0, 1, ...] → 크기 N 그대로 출력(최대 메모리 할당)",
      "Set 사용 함정: [1, 1, 0, 1] → [1, 0]이 아니라 [1, 0, 1]이어야 함",
    ],
    examples: [
      {
        label: "예시 1 (재등장 숫자 유지)",
        input: "arr = [1, 1, 3, 3, 0, 1, 1]",
        output: "[1, 3, 0, 1]",
        note: "비연속 1은 유지",
      },
      {
        label: "예시 2 (최소 입력 0)",
        input: "arr = [0]",
        output: "[0]",
        note: "sentinel = -1 검증",
      },
      {
        label: "예시 3 (전부 동일)",
        input: "arr = [9, 9, 9, 9, 9]",
        output: "[9]",
        note: "길이 1 압축",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-inplace-shift",
      stepLabel: "Approach 1 · Baseline",
      title: "리스트 순회 중 연속 원소 즉시 remove(i)",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "가변 리스트에 원소를 다 담은 뒤 arr[i] == arr[i-1]일 때마다 remove(i)로 지우고 뒤 원소들을 한 칸씩 당깁니다. 100만 건에서 배열 시프트 비용으로 시간 초과합니다.",
      interviewScript:
        "만약 가변 리스트에서 연속 중복 원소를 만날 때마다 remove(i)로 지우면 뒤쪽 원소들을 매번 시프트해야 해서 최악 O(N²)가 됩니다. N=1,000,000에서는 시간 초과이므로, 삭제 대신 새 버퍼에 필요한 원소만 append하는 방식으로 O(N)으로 바꾸겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "remove(i) 호출마다 뒤 원소 전체 시프트가 일어나 O(N²) 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "제자리 삭제를 버리고 새 버퍼에 비중복 원소만 append하는 방식으로 전환.",
        },
        {
          cue: "복잡도 근거",
          text: "N=1,000,000에서 수십 초 이상 소요 → 제출 불가 개념 기준선.",
        },
      ],
      pros: [
        "직관적 의미: 문제의 '중복 제거' 서술을 그대로 반영",
      ],
      cons: [
        "시프트 폭발: 100만 건 연속 중복 시 O(N²) 시간 초과",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline (ArrayList.remove 시프트로 O(N²) 시간 초과 위험)
for (int i = 1; i < list.size(); ) {
    if (list.get(i).equals(list.get(i - 1))) list.remove(i);
    else i++;
}`,
    },
    {
      id: "approach-2-stack-deque",
      stepLabel: "Approach 2 · 1차 개선",
      title: "Stack / ArrayDeque top 비교 방식",
      verdict: "improved",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "스택이 비어 있거나 stack.peek() != x일 때만 push해 연속 중복을 제거합니다. 스택 자료구조의 직전 원소 비교 특성을 그대로 보여줍니다.",
      interviewScript:
        "스택/큐 유형의 의도에 맞춰 풀면 ArrayDeque<Integer>를 스택으로 두고, 비어 있거나 peek()와 다를 때만 push한 뒤 최종 결과를 역순(또는 Deque pollFirst)으로 꺼내 O(N)에 해결할 수 있습니다. 다만 Java에서는 Deque<Integer>가 100만 건 모두를 Integer로 박싱하므로, 실전 최적화로는 원시 int[]와 직전 값 변수 prev로 박싱을 완전히 없애겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Java Integer 오토박싱 100만 건과 덱 할당·역순 복사 비용(23.14 ms).",
        },
        {
          cue: "전환 아이디어",
          text: "스택 top(peek)과 현재 원소가 다를 때만 push해 연속 중복 차단.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간 · O(N) 공간 통과 · 음수 등 임의 정수 범위에 범용 안전.",
        },
      ],
      pros: [
        "도메인 독립: 음수 포함 임의 정수 범위에서도 sentinel 없이 안전",
        "명확한 불변식: 스택 top 비교 패턴을 직관적으로 표현",
      ],
      cons: [
        "박싱 비용: Java Integer 100만 개 생성으로 23.14 ms 및 GC 지터 발생",
      ],
      snippetLang: "java",
      snippetCode: `Deque<Integer> stack = new ArrayDeque<>();
for (int x : arr) {
    if (stack.isEmpty() || stack.peek() != x) {
        stack.push(x);
    }
}
int[] out = new int[stack.size()];
for (int i = out.length - 1; i >= 0; i--) out[i] = stack.pop();`,
    },
    {
      id: "approach-3-primitive",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "원시 배열(int[]) + prev 상태 변수 (무박싱)",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) 보조 공간 (출력 배열 제외)",
      summary:
        "1차 패스로 결과 길이 count만 계산하고, 2차 패스로 정확히 크기 count의 int[]에 채웁니다(또는 Python에서는 prev 변수 비교로 list[-1] 인덱스 참조를 제거). Java 실측상 6.37배 빠릅니다.",
      interviewScript:
        "100만 건에서 최고의 성능을 내려면 Deque<Integer> 박싱과 동적 리사이징을 없애야 합니다. 원소 값이 0~9로 정해져 있으므로 sentinel을 -1로 두고 첫 번째 패스에서 고유 연속 구간의 개수 count만 셉니다. 그다음 정확히 `new int[count]`를 한 번만 할당해 두 번째 패스에서 값을 채우면 불필요한 객체 생성이나 Arrays.copyOf 재복사가 전혀 없어 Java 기준 3.63 ms에 완료됩니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Java 2-Pass는 전체 길이를 알아야 해서 무한 스트림에는 직접 적용 불가.",
        },
        {
          cue: "전환 아이디어",
          text: "0~9 범위 밖 prev=-1로 1패스 크기 측정 후 정확한 int[count] 1회 할당.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간 · O(1) 보조 공간 · Java 6.37x(3.63 ms), Python 1.91x(22.72 ms).",
        },
      ],
      pros: [
        "무박싱 최고속: Java 3.63 ms(6.37x), Python 22.72 ms(1.91x) 달성",
        "정확한 메모리: 결과 배열 int[count] 단 1회만 할당해 낭비 0",
      ],
      cons: [
        "2회 순회: 스트림 입력에는 1-pass emit 방식으로 전환 필요",
      ],
      snippetLang: "java",
      snippetCode: `int count = 0, prev = -1;
for (int x : arr) {
    if (x != prev) { count++; prev = x; }
}
int[] out = new int[count];
int idx = 0; prev = -1;
for (int x : arr) {
    if (x != prev) { out[idx++] = x; prev = x; }
}
return out;`,
    },
  ],
  implementations: [
    {
      id: "java-primitive",
      language: "java",
      approachId: "approach-3-primitive",
      label: "Approach 3 · 원시 배열 2-Pass (권장)",
      complexity: "O(N) time / O(1) extra space",
      notes:
        "Integer 박싱과 동적 배열 복사를 완전히 제거해 100만 건 실측 중앙값 3.6310 ms를 달성했습니다. 1-pass `int[arr.length]` + `Arrays.copyOf` 대안과 비교해 최악 메모리 낭비도 없습니다.",
      code: `public class Solution {
    public int[] solution(int[] arr) {
        int count = 0;
        int prev = -1;
        for (int x : arr) {
            if (x != prev) {
                count++;
                prev = x;
            }
        }

        int[] out = new int[count];
        int idx = 0;
        prev = -1;
        for (int x : arr) {
            if (x != prev) {
                out[idx++] = x;
                prev = x;
            }
        }
        return out;
    }
}`,
    },
    {
      id: "java-deque",
      language: "java",
      approachId: "approach-2-stack-deque",
      label: "Approach 2 · ArrayDeque 스택 풀이",
      complexity: "O(N) time / O(N) space",
      notes:
        "스택 자료구조의 직전 원소 비교 패턴을 그대로 표현한 구현입니다. 100만 건 기준 박싱 비용으로 23.1418 ms가 소요됩니다.",
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class Solution {
    public int[] solutionStack(int[] arr) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (int x : arr) {
            if (stack.isEmpty() || stack.peek() != x) {
                stack.push(x);
            }
        }
        int[] out = new int[stack.size()];
        for (int i = out.length - 1; i >= 0; i--) {
            out[i] = stack.pop();
        }
        return out;
    }
}`,
    },
    {
      id: "python-prev",
      language: "python",
      approachId: "approach-3-primitive",
      label: "Approach 3 · prev 변수 비교 (권장)",
      complexity: "O(N) time / O(1) extra space",
      notes:
        "매 루프마다 `not stack` 분기와 `stack[-1]` 인덱스 조회를 생략해 100만 건 실측 22.7197 ms로 스택 체크(43.2852 ms)보다 1.91배 빠릅니다.",
      code: `def solution(arr: list[int]) -> list[int]:
    res: list[int] = []
    prev = -1
    for x in arr:
        if x != prev:
            res.append(x)
            prev = x
    return res`,
    },
    {
      id: "python-stack",
      language: "python",
      approachId: "approach-2-stack-deque",
      label: "Approach 2 · 리스트 스택 peek 비교",
      complexity: "O(N) time / O(N) space",
      notes:
        "값 도메인이 음수/무제한 정수라서 sentinel(-1)을 쓰기 어려운 범용 입력에도 안전하게 동작하는 스택 패턴입니다.",
      code: `def solution_stack(arr: list[int]) -> list[int]:
    stack: list[int] = []
    for x in arr:
        if not stack or stack[-1] != x:
            stack.append(x)
    return stack`,
    },
  ],
  dryRun: {
    title: "prev 변수 기반 연속 중복 압축 (Dry-Run)",
    inputDescription: "arr = [1, 1, 3, 3, 0, 1, 1]",
    expectedOutput: "[1, 3, 0, 1]",
    steps: [
      { step: 1, phase: "초기화", action: "prev = -1, res = []", state: "res=[]", note: "입력 범위(0~9) 밖 sentinel" },
      { step: 2, phase: "스캔", action: "x=1 != prev(-1)", state: "res=[1], prev=1", note: "추가 및 prev 갱신" },
      { step: 3, phase: "스캔", action: "x=1 == prev(1)", state: "res=[1], prev=1", note: "연속 중복 스킵" },
      { step: 4, phase: "스캔", action: "x=3 != prev(1)", state: "res=[1,3], prev=3", note: "추가" },
      { step: 5, phase: "스캔", action: "x=3 == prev(3)", state: "res=[1,3], prev=3", note: "연속 중복 스킵" },
      { step: 6, phase: "스캔", action: "x=0 != prev(3)", state: "res=[1,3,0], prev=0", note: "추가" },
      { step: 7, phase: "스캔", action: "x=1 != prev(0) → 다음 x=1 스킵", state: "res=[1,3,0,1], prev=1", note: "최종 반환" },
    ],
    resultSummary: "7개 원소를 단 한 번의 조건 분기로 훑어 [1, 3, 0, 1]을 생성했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 1000000,
      nCompletion: 1000000,
      nameLength: 1,
      uniqueNames: 10,
      duplicateEntries: 0,
      missingName: "len=1000000",
      description:
        "최대 제약 N=1,000,000, 연속 중복이 전혀 없는 순환 패턴(i % 10, 0~9)으로 구성해 100만 개가 전부 결과 스택/배열에 삽입되는 최악 메모리·할당 조건으로 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 7, expected: "[1, 3, 0, 1]", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_basic", n: 5, expected: "[4, 3]", status: "PASS", note: "기본 예제 2" },
          { caseName: "case6_max_1m_no_dup", n: 1000000, expected: "len=1000000", status: "PASS", note: "N=1,000,000 최악 할당" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_stack_boxed",
            label: "Approach 2 · ArrayDeque<Integer> (박싱)",
            complexity: "O(N)",
            runs: 15,
            meanMs: 27.3623,
            medianMs: 23.1418,
            minMs: 13.8273,
            p95Ms: 52.8391,
            maxMs: 78.8593,
            ratioVsBest: "6.37x",
          },
          {
            approachKey: "approach3_primitive_2pass",
            label: "Approach 3 · 원시 int[] 2-Pass (무박싱)",
            complexity: "O(N)",
            runs: 15,
            meanMs: 5.9702,
            medianMs: 3.631,
            minMs: 1.6717,
            p95Ms: 12.2596,
            maxMs: 12.2876,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "같은 O(N)이라도 100만 건에서 Integer 오토박싱을 제거한 원시 int[] 2-Pass(3.63 ms)가 ArrayDeque<Integer>(23.14 ms)보다 6.37배 빠르고 p95 꼬리 지연도 4.3배 낮습니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 7, expected: "[1, 3, 0, 1]", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_basic", n: 5, expected: "[4, 3]", status: "PASS", note: "기본 예제 2" },
          { caseName: "case3_min_n1", n: 1, expected: "[0]", status: "PASS", note: "최소 입력 0" },
          { caseName: "case4_all_same", n: 5, expected: "[9]", status: "PASS", note: "전원 동일" },
          { caseName: "case5_alternating", n: 6, expected: "[0, 1, 0, 1, 0, 1]", status: "PASS", note: "교대 패턴" },
          { caseName: "case6_max_1m_no_dup", n: 1000000, expected: "len=1000000", status: "PASS", note: "N=1,000,000 최악 할당" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_stack_check",
            label: "Approach 2 · stack[-1] 비교 루프",
            complexity: "O(N)",
            runs: 15,
            meanMs: 45.6614,
            medianMs: 43.2852,
            minMs: 35.7852,
            p95Ms: 58.8029,
            maxMs: 67.19,
            ratioVsBest: "1.91x",
          },
          {
            approachKey: "approach3_prev",
            label: "Approach 3 · prev 단일 변수 비교",
            complexity: "O(N)",
            runs: 15,
            meanMs: 23.6792,
            medianMs: 22.7197,
            minMs: 19.2731,
            p95Ms: 29.4211,
            maxMs: 31.8871,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서도 매 원소마다 빈 스택 확인과 음수 인덱싱(stack[-1])을 하는 대신 지역 변수 prev를 비교하면 약 1.91배(22.72 ms vs 43.29 ms) 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "100만 건 전부 고유 연속 값인 최악 케이스에서 15회 반복 측정했습니다(워밍업 Java 5회, Python 3회).",
      "Java의 ArrayDeque<Integer>는 max_ms가 78.86 ms까지 튀는데, 이는 100만 개의 Integer 객체 생성에 따른 GC(Garbage Collection) 부담 때문입니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-k-consecutive",
      title: "연속 중복을 1개가 아니라 '최대 K개까지' 허용하거나, K개 연속 시 전부 폭발(제거)해야 한다면?",
      interviewerQuestion:
        "만약 '같은 숫자가 2번 이상 연속되면 아예 쌍으로 지워서 연쇄 제거한다(예: 1, 2, 2, 1 → 1, 1 → 빈 배열)'처럼 바뀌면 prev 변수만으로 풀 수 있을까요?",
      intent: "단순 prev 변수 풀이가 '진정한 스택'이 필요한 연쇄 삭제 문제(LeetCode 1047/1209류)와 어떻게 다른지 구분하는지 평가",
      keyPoints: [
        "단순 압축은 이전에 지운 원소 때문에 새로운 인접 쌍이 생기지 않으므로 O(1) prev 변수만으로 충분",
        "반면 짝이 맞으면 연쇄 폭발(Remove All Adjacent Duplicates)하는 문제는 pop 이후 직전 원소와 새 원소가 다시 맞닿으므로 반드시 실제 Stack에 `(값, 연속 카운트)`를 쌓아야 O(N) 처리 가능",
      ],
      answerScript:
        "단순 연속 압축은 원소 하나를 남겨 새 인접 충돌이 없으므로 prev 변수만으로 충분합니다. 반면 연속 K개를 지워 앞뒤를 다시 합치는 연쇄 제거는 pop 후 새 인접 쌍이 맞닿을 수 있어 반드시 스택에 `(값, 연속 카운트)`를 유지해야 O(N)에 풀립니다.",
      tradeoffNote: "이 문제는 스택 개념을 차용하지만 prev 1개로 O(1) 축약이 가능한 예외적 케이스임을 짚으면 설득력이 높습니다.",
    },
    {
      id: "fu-2-arbitrary-int",
      title: "원소 값 범위가 0~9가 아니라 32비트 정수 전체(음수 포함)라면 sentinel -1을 쓸 수 있나요?",
      interviewerQuestion:
        "만약 입력 배열에 -1을 포함한 Integer.MIN_VALUE ~ Integer.MAX_VALUE 아무 정수나 들어올 수 있다면 prev = -1 코드는 어떤 버그가 나고 어떻게 고칠까요?",
      intent: "도메인 가정(-1 sentinel)에 의존한 코드의 취약점과 방어적 수정 능력 확인",
      keyPoints: [
        "첫 원소가 -1일 때 `x != prev`가 false가 되어 첫 원소가 누락되는 치명적 버그 발생",
        "해결 1: 빈 입력(`arr.length == 0`) 가드 후 `prev = arr[0]`, 첫 원소는 무조건 포함하고 `i = 1`부터 순회",
        "해결 2: `boolean hasPrev = false` 플래그 또는 `long prev = Long.MIN_VALUE` (단 long 전체 범위면 플래그/인덱스1 방식이 유일하게 안전)",
      ],
      answerScript:
        "첫 원소가 -1이면 누락되는 치명적 버그가 납니다. 임의 정수 범위에서는 빈 배열 가드 후 `arr[0]`을 무조건 채택하고 `i = 1`부터 `arr[i] != arr[i - 1]`를 비교하도록 고치면 sentinel 없이 모든 범위에서 안전합니다.",
      tradeoffNote: "`arr[i] != arr[i - 1]` 비교는 2-pass에서도 별도 변수나 sentinel이 전혀 필요 없는 가장 깔끔한 일반화입니다.",
    },
    {
      id: "fu-3-streaming-iterator",
      title: "1TB 크기 로그 스트림에서 연속 중복 라인을 압축(uniq)해야 한다면?",
      interviewerQuestion:
        "입력 배열을 메모리에 통째로 올릴 수 없는 스트리밍 파이프라인(예: Kafka/파일 스트림)이라면 어떻게 구현하시겠습니까?",
      intent: "배열 기반 풀이를 O(1) 메모리 스트리밍 제너레이터/이터레이터로 전환하는 실무 감각",
      keyPoints: [
        "연속 중복 제거는 본질적으로 직전 1개 상태(`lastValue`)만 메모리에 유지하면 되는 완벽한 스트리밍(Online) 알고리즘",
        "Python 제너레이터(`yield x`)나 Java `Iterator` / Stream 연산으로 O(1) 메모리에 무한 스트림 처리 가능",
      ],
      answerScript:
        "직전 원소 1개만 유지하면 되므로 전체 적재 없이 O(1) 공간 온라인 처리가 가능합니다. Python 제너레이터(`yield`)나 Java `Iterator` 래퍼로 직전 값 `prev`와 다를 때만 다음 단계로 방출하도록 구현합니다.",
      tradeoffNote: "단, 2-pass 배열 크기 선계산은 전체 길이를 알아야 하므로 스트리밍 환경에서는 1-pass 방출 방식으로 전환해야 합니다.",
    },
  ],
};
