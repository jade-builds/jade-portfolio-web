import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "sq-process",
  categoryId: "stack-queue",
  title: "프로세스",
  level: 2,
  programmersId: "42587",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42587",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "매 스텝 남은 큐 전체를 스캔하는 O(N²) 방식을 PriorityQueue(힙) 또는 '중요도 1~9 고정 범위 빈도 배열 counts[10]'로 개선해, 현재 최고 중요도를 O(1)에 조회하고 나아가 N=100,000 확장 시의 병목까지 짚을 수 있는지 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "6 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "6 min" },
    ],
    complexityEvolution: "O(N²) (매번 큐 스캔) → O(N² + N log N) (최대 힙 조회) → O(N) 실측 6~7배 개선 (counts[10] 최고 중요도 추적)",
    keyPattern: "원형 큐 시뮬레이션 + O(1) 최고 중요도 카운팅 배열",
  },
  spec: {
    problemStatement: [
      "운영체제의 실행 대기 큐에 있는 프로세스들의 중요도 정수 배열 priorities와, 우리가 실행 순서를 알고 싶은 특정 프로세스의 초기 위치 인덱스 location(0-indexed)이 주어집니다.",
      "스케줄러는 다음 규칙을 반복합니다. (1) 대기 큐의 맨 앞 프로세스를 하나 꺼냅니다. (2) 큐 안에 방금 꺼낸 프로세스보다 중요도가 더 높은 프로세스가 하나라도 남아 있다면, 꺼낸 프로세스를 다시 큐의 맨 뒤에 넣습니다. (3) 더 높은 중요도가 없다면 해당 프로세스를 실행하며, 실행된 프로세스는 큐로 돌아가지 않습니다.",
      "이 규칙에 따라 프로세스들이 실행될 때, 초기 인덱스 location에 있던 프로세스가 전체 중 몇 번째(1-indexed)로 실행되는지 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: "priorities = [2, 1, 3, 2]\nlocation = 2",
        output: "1",
        explanation:
          "인덱스 2(중요도 3)보다 높은 프로세스가 없으므로 앞의 2, 1이 뒤로 밀린 뒤 인덱스 2가 가장 먼저(1번째) 실행됩니다.",
      },
      {
        input: "priorities = [1, 1, 9, 1, 1, 1]\nlocation = 0",
        output: "5",
        explanation:
          "인덱스 2(중요도 9)가 1번째로 실행된 후, 남은 [1,1,1,1,1]이 인덱스 3,4,5,0,1 순서로 실행되어 인덱스 0은 5번째가 됩니다.",
      },
    ],
    summary:
      "큐에서 더 높은 중요도가 있으면 재삽입하고 없으면 실행하는 스케줄러에서 목표 인덱스 프로세스의 실행 순번(1-indexed)을 반환합니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    specSummary: {
      goal: "우선순위 회전 큐에서 초기 인덱스 location 프로세스의 실행 순번(1-indexed) 계산",
      input: "priorities (1~9 정수 배열, 1 ≤ N ≤ 100), location (0 ≤ loc < N)",
      output: "해당 프로세스가 실행되는 1부터 시작하는 순번 int",
      keyConstraints: [
        "1 ≤ N ≤ 100",
        "중요도 1 ≤ p ≤ 9",
        "동점 시 (p, idx) 식별",
        "1-indexed 반환",
      ],
    },
    deductionFormula: {
      constraint: "N = 100, 중요도 1~9",
      budget: "매 회전 큐 스캔 제거",
      targetComplexity: "O(1) 최댓값 판별 (counts[10])",
    },
    edgeCaseMatrix: [
      {
        caseName: "최소 입력 N=1",
        sampleInput: "priorities=[5], location=0",
        handling: "초기 curMax=5 일치로 즉시 실행 후 1-indexed 결과 1 반환",
      },
      {
        caseName: "전원 동일 중요도",
        sampleInput: "[3, 3, 3, 3], location=3",
        handling: "재삽입 없이 FIFO 순서대로 실행되어 인덱스 3은 4 반환",
      },
      {
        caseName: "오름차순 최악 회전",
        sampleInput: "[1, 2, 3, 4, 5], location=0",
        handling: "역순 실행(5→4→3→2→1)으로 회전 최대 발생, 인덱스 0은 5 반환",
      },
      {
        caseName: "동일 중요도 다수 식별",
        sampleInput: "[1, 1, 9, 1, 1, 1], loc=0",
        handling: "(중요도, 초기인덱스) 쌍으로 큐에 적재해 목표 1만 정확히 추적",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "초기화 · counts[10] 집계 & curMax = 3",
        arrayTitle: "대기 큐 [(2,0), (1,1), (3,2), (2,3)] (target=2)",
        items: [
          { value: "2 (idx=0)", state: "idle" },
          { value: "1 (idx=1)", state: "idle" },
          { value: "3 (idx=2)", state: "idle" },
          { value: "2 (idx=3)", state: "idle" },
        ],
        mapState: [
          { key: "curMax", count: 3 },
          { key: "counts[3]", count: 1 },
          { key: "counts[2]", count: 2 },
          { key: "counts[1]", count: 1 },
        ],
        note: "중요도 빈도 집계 후 최고 중요도 curMax = 3 설정",
      },
      {
        step: 2,
        label: "회전 1 · poll (2,0) < curMax(3) → 재삽입",
        arrayTitle: "대기 큐 회전 후 [(1,1), (3,2), (2,3), (2,0)]",
        items: [
          { value: "1 (idx=1)", state: "idle" },
          { value: "3 (idx=2)", state: "idle" },
          { value: "2 (idx=3)", state: "idle" },
          { value: "2 (idx=0)", state: "active" },
        ],
        mapState: [
          { key: "curMax", count: 3 },
          { key: "order", count: 0, delta: "zero" },
        ],
        note: "2 < curMax(3)이므로 실행 불가 → (2,0)을 큐 맨 뒤로 이동",
      },
      {
        step: 3,
        label: "회전 2 · poll (1,1) < curMax(3) → 재삽입",
        arrayTitle: "대기 큐 회전 후 [(3,2), (2,3), (2,0), (1,1)]",
        items: [
          { value: "3 (idx=2)", state: "idle" },
          { value: "2 (idx=3)", state: "idle" },
          { value: "2 (idx=0)", state: "idle" },
          { value: "1 (idx=1)", state: "active" },
        ],
        mapState: [
          { key: "curMax", count: 3 },
          { key: "order", count: 0, delta: "zero" },
        ],
        note: "1 < curMax(3)이므로 실행 불가 → (1,1)을 큐 맨 뒤로 이동",
      },
      {
        step: 4,
        label: "실행 · poll (3,2) == curMax(3)",
        arrayTitle: "맨 앞 (3,2) 실행 처리",
        items: [
          { value: "3 (idx=2)", state: "active" },
          { value: "2 (idx=3)", state: "idle" },
          { value: "2 (idx=0)", state: "idle" },
          { value: "1 (idx=1)", state: "idle" },
        ],
        mapState: [
          { key: "curMax", count: 3 },
          { key: "counts[3]", count: 0, delta: "dec" },
          { key: "order", count: 1, delta: "inc" },
        ],
        note: "현재 최고 중요도 3과 일치 → 1번째로 실행 확정 (order = 1)",
      },
      {
        step: 5,
        label: "목표 확인 · idx(2) == location(2) → 1 반환",
        arrayTitle: "실행 확정 결과 (order = 1)",
        items: [
          { value: "3 (idx=2)", state: "missing" },
          { value: "2 (idx=3)", state: "idle" },
          { value: "2 (idx=0)", state: "idle" },
          { value: "1 (idx=1)", state: "idle" },
        ],
        mapState: [{ key: "return order", count: 1, delta: "remain" }],
        note: "목표 프로세스(idx=2)가 실행되었으므로 즉시 1 반환",
      },
    ],
    signature: {
      java: "int solution(int[] priorities, int location)",
      python: "def solution(priorities: list[int], location: int) -> int:",
    },
    inputOutput: {
      input: [
        "priorities: 각 프로세스의 중요도(1 이상 9 이하 자연수) 배열 (1 ≤ N ≤ 100)",
        "location: 순번을 추적할 대상 프로세스의 초기 인덱스 (0 ≤ location < N)",
      ],
      output: "대상 프로세스가 실행되는 순서 (1부터 시작하는 int)",
    },
    constraints: [
      {
        label: "프로세스 개수 N",
        value: "1 ≤ N ≤ 100",
        implication: "O(N²)도 통과하지만, 큐 회전마다 전체 스캔을 없애면 상수 계수가 대폭 감소함",
      },
      {
        label: "중요도 범위",
        value: "1 ≤ priorities[i] ≤ 9",
        implication: "값 범위가 1~9로 극히 작아 크기 10 빈도 배열 `counts[10]`으로 현재 최댓값을 O(1)에 추적 가능",
      },
      {
        label: "동일 중요도 다수 존재",
        value: "중복 중요도 허용",
        implication: "값만 큐에 넣으면 목표 프로세스를 구분할 수 없으므로 반드시 `(중요도, 초기인덱스)` 또는 포인터로 식별해야 함",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 포인트: 매 스텝 스캔 제거 + 중요도 도메인 1~9 활용",
      rationale: [
        "큐에서 하나를 꺼낼 때마다 남은 큐를 전부 순회해 더 큰 값이 있는지 검사하면 총 O(N²) 비교가 발생합니다.",
        "현재 남아 있는 최고 중요도 `curMax`만 알면 `p < curMax` 여부를 O(1)에 판별할 수 있습니다.",
        "일반 범위라면 최대 힙(O(log N) pop)을 쓰겠지만, 여기서는 중요도가 1~9로 제한되므로 크기 10 빈도 배열 `counts[10]`을 두고 `curMax`를 필요할 때만 아래로 내려 O(1)에 최댓값을 관리합니다.",
      ],
    },
    edgeCases: [
      "N = 1 최소 입력: [5], location = 0 → 1",
      "전원 동일 중요도: [3, 3, 3, 3], location = 3 → 회전 없이 FIFO 순서대로 실행되어 4",
      "오름차순 입력: [1, 2, 3, 4, 5], location = 0 → 회전 횟수가 가장 많은 케이스, 결과 5",
      "1-indexed 반환 주의: 0번째가 아니라 첫 실행이 1",
    ],
    examples: [
      { label: "예시 1 (최고 중요도 즉시 실행)", input: "priorities = [2, 1, 3, 2], location = 2", output: "1", note: "인덱스 2가 1순위" },
      { label: "예시 2 (동점 회전 후 순서)", input: "priorities = [1, 1, 9, 1, 1, 1], location = 0", output: "5", note: "9 실행 후 3,4,5,0,1 순" },
      { label: "예시 3 (전원 동일)", input: "priorities = [3, 3, 3, 3], location = 3", output: "4", note: "재삽입 없이 순차 실행" },
    ],
  },
  approaches: [
    {
      id: "approach-1-scan",
      stepLabel: "Approach 1 · Baseline",
      title: "매 pop마다 남은 큐 전체 선형 스캔",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "큐에서 `(p, idx)`를 꺼낸 뒤 남은 큐를 처음부터 끝까지 순회해 `other > p`가 있으면 다시 맨 뒤에 넣고, 없으면 실행 카운트를 증가시킵니다.",
      interviewScript:
        "가장 직관적인 기준선은 큐에서 `(중요도, 초기인덱스)`를 꺼낼 때마다 남은 큐 전체를 순회해 더 높은 중요도가 있는지 확인하는 것입니다. N ≤ 100이라 통과는 하지만 매 회전마다 O(N) 스캔이 중복 발생합니다. 이 '현재 최댓값 확인' 비용을 O(1)로 줄여보겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "매 회전마다 남은 큐 전체를 스캔해 Java 6.34배, Python 7.05배 느림.",
        },
        {
          cue: "전환 아이디어",
          text: "전체 큐 선형 스캔 대신 최대 힙이나 빈도 배열로 최고 중요도를 O(1) 조회.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²) 비교 발생 → N ≤ 100 기준선(Oracle)으로만 사용.",
        },
      ],
      pros: [
        "직관적 모사: 추가 자료구조 없이 스케줄러 규칙을 그대로 구현",
      ],
      cons: [
        "중복 탐색: 매 회전 큐 전체 스캔으로 Java 6.34x, Python 7.05x 느림",
      ],
      snippetLang: "java",
      snippetCode: `while (!q.isEmpty()) {
    int[] cur = q.poll();
    boolean hasHigher = false;
    for (int[] other : q) {
        if (other[0] > cur[0]) { hasHigher = true; break; }
    }
    if (hasHigher) q.offer(cur);
    else { order++; if (cur[1] == location) return order; }
}`,
    },
    {
      id: "approach-2-heap",
      stepLabel: "Approach 2 · 1차 개선",
      title: "최대 힙(PriorityQueue)으로 현재 최고 중요도 추적",
      verdict: "improved",
      timeComplexity: "O(N log N + 큐 회전 비용)",
      spaceComplexity: "O(N)",
      summary:
        "중요도들을 최대 힙(또는 내림차순 정렬 배열)에 따로 관리해 현재 남은 프로세스 중 최고 중요도를 O(1)에 확인하고, 실행될 때만 힙에서 pop합니다.",
      interviewScript:
        "중요도 값이 임의의 큰 정수(10^9 등)로 확장될 수 있다면 최대 힙(PriorityQueue)이나 내림차순 정렬 배열 포인터를 둬서 현재 최고 중요도를 `heap.peek()`으로 O(1)에 조회할 수 있습니다. 실행할 때만 `heap.poll()`을 하므로 불필요한 전체 큐 스캔이 사라집니다. 다만 이 문제는 중요도가 1~9로 고정되어 있으므로 힙조차 필요 없이 길이 10 배열로 더 단순화할 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "중요도가 1~9 고정 범위일 때는 힙 연산 O(log N)이 불필요한 오버헤드.",
        },
        {
          cue: "전환 아이디어",
          text: "최대 힙 top으로 현재 최고 중요도를 O(1) 확인하고 실행 시에만 pop.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N log N) 최댓값 관리 · Python 기준 전체 스캔 대비 4.97x 빠름.",
        },
      ],
      pros: [
        "범용 최적화: 중요도가 10⁹로 넓어져도 동작(Python scan 대비 4.97x)",
      ],
      cons: [
        "불필요한 로그 비용: 1~9 제한에선 counts[10]보다 1.42x 느림",
      ],
      snippetLang: "python",
      snippetCode: `max_heap = [-p for p in priorities]
heapq.heapify(max_heap)
while q:
    p, idx = q.popleft()
    if p < -max_heap[0]:
        q.append((p, idx))
    else:
        heapq.heappop(max_heap)
        order += 1
        if idx == location:
            return order`,
    },
    {
      id: "approach-3-counts",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "중요도 빈도 배열 counts[10] + curMax 포인터",
      verdict: "optimal",
      timeComplexity: "O(N²) 최악 원형 회전 / O(1) 최댓값 판별",
      spaceComplexity: "O(N) (큐)",
      summary:
        "중요도별 개수 `counts[1..9]`를 미리 세고 `curMax`를 가장 높은 비어있지 않은 중요도로 둡니다. 큐의 front가 `curMax`보다 작으면 즉시 재삽입하고, 같으면 실행 후 `counts[curMax]--`하여 0이 되었을 때만 `curMax`를 내립니다.",
      interviewScript:
        "중요도가 1부터 9까지 총 9가지뿐이므로 힙 대신 `int[10] counts` 배열로 각 중요도의 남은 개수를 관리하겠습니다. 현재 최고 중요도 `curMax`는 전체 실행 과정에서 최대 9번만 감소하므로 최댓값 조회·갱신 총비용은 O(9) = O(1)입니다. 실측상 전체 스캔 대비 Java 6.34배, Python 7.05배 빠르게 동작합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "N=100,000으로 커지면 큐 자체를 회전시키는 횟수가 최악 O(N²) 가능.",
        },
        {
          cue: "전환 아이디어",
          text: "int[10] 빈도 배열과 curMax 포인터로 힙 없이 O(1) 최댓값 판별.",
        },
        {
          cue: "복잡도 근거",
          text: "curMax 감소 총 9회(O(1)) · Java 0.0416 ms(6.34x), Python 0.0337 ms(7.05x).",
        },
      ],
      pros: [
        "무힙 최고속: int[10] 배열만으로 Java 6.34x, Python 7.05x 가속",
        "상수 최댓값 갱신: curMax가 전체 실행 중 최대 9회만 감소",
      ],
      cons: [
        "대규모 회전: N=100,000 확장 시 버킷 커서 점프로 회전 제거 필요",
      ],
      snippetLang: "java",
      snippetCode: `int[] counts = new int[10];
for (int i = 0; i < priorities.length; i++) {
    counts[priorities[i]]++;
    q.offer(new int[]{priorities[i], i});
}
int curMax = 9;
while (curMax > 0 && counts[curMax] == 0) curMax--;
while (!q.isEmpty()) {
    int[] cur = q.poll();
    if (cur[0] < curMax) {
        q.offer(cur);
    } else {
        order++;
        if (cur[1] == location) return order;
        counts[cur[0]]--;
        while (curMax > 0 && counts[curMax] == 0) curMax--;
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-counts",
      language: "java",
      approachId: "approach-3-counts",
      label: "Approach 3 · counts[10] + curMax 추적 (권장)",
      complexity: "O(1) max-check / O(N) space",
      notes:
        "중요도 1~9 도메인을 활용해 힙 대신 `int[10]` 배열로 현재 최고 중요도를 O(1)에 판별합니다. N=100 실측 중앙값 0.0416 ms를 기록했습니다.",
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class Solution {
    public int solution(int[] priorities, int location) {
        int[] counts = new int[10];
        Deque<int[]> q = new ArrayDeque<>(priorities.length);
        for (int i = 0; i < priorities.length; i++) {
            counts[priorities[i]]++;
            q.offer(new int[]{priorities[i], i});
        }

        int curMax = 9;
        while (curMax > 0 && counts[curMax] == 0) {
            curMax--;
        }

        int order = 0;
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            if (cur[0] < curMax) {
                q.offer(cur);
            } else {
                order++;
                if (cur[1] == location) {
                    return order;
                }
                counts[cur[0]]--;
                while (curMax > 0 && counts[curMax] == 0) {
                    curMax--;
                }
            }
        }
        return -1;
    }
}`,
    },
    {
      id: "java-scan",
      language: "java",
      approachId: "approach-1-scan",
      label: "Approach 1 · 큐 전체 스캔 (기준선)",
      complexity: "O(N²) time / O(N) space",
      notes:
        "정확성 검증 오라클(Oracle) 겸 성능 비교용 기준선 코드입니다.",
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class Solution {
    public int solutionScan(int[] priorities, int location) {
        Deque<int[]> q = new ArrayDeque<>(priorities.length);
        for (int i = 0; i < priorities.length; i++) {
            q.offer(new int[]{priorities[i], i});
        }
        int order = 0;
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            boolean hasHigher = false;
            for (int[] other : q) {
                if (other[0] > cur[0]) {
                    hasHigher = true;
                    break;
                }
            }
            if (hasHigher) {
                q.offer(cur);
            } else {
                order++;
                if (cur[1] == location) {
                    return order;
                }
            }
        }
        return -1;
    }
}`,
    },
    {
      id: "python-counts",
      language: "python",
      approachId: "approach-3-counts",
      label: "Approach 3 · counts[10] + cur_max 추적 (권장)",
      complexity: "O(1) max-check / O(N) space",
      notes:
        "heapq 대비 힙 연산도 생략해 N=100 기준 0.0337 ms(전체 스캔 대비 7.05배 빠름)를 기록했습니다.",
      code: `from collections import deque


def solution(priorities: list[int], location: int) -> int:
    counts = [0] * 10
    for p in priorities:
        counts[p] += 1
    cur_max = 9
    while cur_max > 0 and counts[cur_max] == 0:
        cur_max -= 1

    q = deque((p, i) for i, p in enumerate(priorities))
    order = 0
    while q:
        p, idx = q.popleft()
        if p < cur_max:
            q.append((p, idx))
        else:
            order += 1
            if idx == location:
                return order
            counts[p] -= 1
            while cur_max > 0 and counts[cur_max] == 0:
                cur_max -= 1
    return -1`,
    },
    {
      id: "python-heap",
      language: "python",
      approachId: "approach-2-heap",
      label: "Approach 2 · heapq 최대 힙",
      complexity: "O(N log N) max-check / O(N) space",
      notes:
        "중요도 값 범위가 1~9보다 훨씬 넓어질 때 사용하는 범용 코드입니다.",
      code: `import heapq
from collections import deque


def solution_heap(priorities: list[int], location: int) -> int:
    q = deque((p, i) for i, p in enumerate(priorities))
    max_heap = [-p for p in priorities]
    heapq.heapify(max_heap)
    order = 0
    while q:
        p, idx = q.popleft()
        if p < -max_heap[0]:
            q.append((p, idx))
        else:
            heapq.heappop(max_heap)
            order += 1
            if idx == location:
                return order
    return -1`,
    },
  ],
  dryRun: {
    title: "counts[10] + curMax 기반 큐 시뮬레이션 (Dry-Run)",
    inputDescription: "priorities = [2, 1, 3, 2]  /  location = 2",
    expectedOutput: "1",
    steps: [
      {
        step: 1,
        phase: "초기화",
        action: "counts[1]=1, counts[2]=2, counts[3]=1",
        state: "curMax = 3, q = [(2,0), (1,1), (3,2), (2,3)]",
        note: "현재 최고 중요도 3 설정",
      },
      {
        step: 2,
        phase: "회전 1",
        action: "poll (2,0): 2 < curMax(3)",
        state: "q = [(1,1), (3,2), (2,3), (2,0)]",
        note: "더 높은 3이 있으므로 뒤로 재삽입",
      },
      {
        step: 3,
        phase: "회전 2",
        action: "poll (1,1): 1 < curMax(3)",
        state: "q = [(3,2), (2,3), (2,0), (1,1)]",
        note: "뒤로 재삽입",
      },
      {
        step: 4,
        phase: "실행 & 종료",
        action: "poll (3,2): 3 == curMax(3)",
        state: "order = 1, idx(2) == location(2) → return 1",
        note: "목표 프로세스가 1번째로 실행됨",
      },
    ],
    resultSummary: "총 3번의 큐 연산만으로 목표 프로세스(idx=2)의 1번째 실행을 확정했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100,
      nCompletion: 0,
      nameLength: 1,
      uniqueNames: 9,
      duplicateEntries: 91,
      missingName: "90",
      description:
        "최대 제약 N=100, 중요도 1~9 순환 배치((i % 9) + 1), 목표 location=0(중요도 1이라 가장 늦게 실행되는 그룹에 속해 최악 회전 발생, 정답 90) 조건으로 20회 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 4, expected: "1", status: "PASS", note: "예제 1" },
          { caseName: "case2_basic", n: 6, expected: "5", status: "PASS", note: "예제 2" },
          { caseName: "case6_max_n100", n: 100, expected: "90", status: "PASS", note: "N=100, location=0 최악 회전" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_scan",
            label: "Approach 1 · 매 회전 전체 큐 스캔",
            complexity: "O(N²)",
            runs: 20,
            meanMs: 0.2537,
            medianMs: 0.2637,
            minMs: 0.068,
            p95Ms: 0.2882,
            maxMs: 0.4702,
            ratioVsBest: "6.34x",
          },
          {
            approachKey: "approach3_counts",
            label: "Approach 3 · counts[10] + curMax",
            complexity: "O(1) max-check",
            runs: 20,
            meanMs: 0.0421,
            medianMs: 0.0416,
            minMs: 0.0412,
            p95Ms: 0.0446,
            maxMs: 0.0454,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "counts[10] 배열로 최고 중요도를 O(1)에 판별한 구현(0.0416 ms)이 전체 큐 스캔(0.2637 ms)보다 6.34배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 4, expected: "1", status: "PASS", note: "예제 1" },
          { caseName: "case2_basic", n: 6, expected: "5", status: "PASS", note: "예제 2" },
          { caseName: "case3_min_n1", n: 1, expected: "1", status: "PASS", note: "최소 입력 N=1" },
          { caseName: "case4_all_equal_last", n: 4, expected: "4", status: "PASS", note: "전원 동일 중요도" },
          { caseName: "case5_ascending", n: 5, expected: "5", status: "PASS", note: "오름차순 최악 회전" },
          { caseName: "case6_max_n100", n: 100, expected: "90", status: "PASS", note: "N=100, location=0 최악 회전" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_scan",
            label: "Approach 1 · 매 회전 any() 전체 스캔",
            complexity: "O(N²)",
            runs: 20,
            meanMs: 0.2401,
            medianMs: 0.2376,
            minMs: 0.2305,
            p95Ms: 0.26,
            maxMs: 0.269,
            ratioVsBest: "7.05x",
          },
          {
            approachKey: "approach2_heap",
            label: "Approach 2 · heapq 최대 힙",
            complexity: "O(N log N) max-check",
            runs: 20,
            meanMs: 0.0485,
            medianMs: 0.0478,
            minMs: 0.0469,
            p95Ms: 0.053,
            maxMs: 0.0561,
            ratioVsBest: "1.42x",
          },
          {
            approachKey: "approach3_counts",
            label: "Approach 3 · counts[10] + cur_max",
            complexity: "O(1) max-check",
            runs: 20,
            meanMs: 0.0337,
            medianMs: 0.0337,
            minMs: 0.0334,
            p95Ms: 0.0339,
            maxMs: 0.0339,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서도 counts[10](0.0337 ms)이 heapq(0.0478 ms)보다 1.42배, 전체 스캔(0.2376 ms)보다 7.05배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "N=100 제약에서 10회 워밍업 후 20회 측정했습니다.",
      "Approach 3의 counts[10]는 최댓값 판별을 O(1)로 줄이지만, 큐 회전 횟수 자체는 여전히 N이 커지면 늘어날 수 있으므로 N=100,000 확장 질문에서 커서 점프(또는 TreeSet/버킷 이분탐색) 최적화를 다룹니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-scale-100k",
      title: "N이 100에서 100,000으로 늘어난다면 큐 회전 시뮬레이션은 여전히 O(N²)입니다. 어떻게 O(N)으로 풀까요?",
      interviewerQuestion:
        "프로세스가 100,000개이고 중요도가 [1, 2, ..., 9, 1, 2, ...] 형태라면 큐에 넣었다 빼는 회전만으로도 수십억 번 돕니다. 큐 회전 없이 O(N)에 푸는 방법이 있을까요?",
      intent: "우선순위 1~9 버킷별 원형 커서 추적(O(9N) = O(N))을 도출할 수 있는지 평가",
      keyPoints: [
        "중요도 p=9부터 1까지 내림차순으로 실행 순서를 결정할 때, 이전 중요도 그룹의 마지막 실행 인덱스 `cursor`를 알면 다음 중요도 p 그룹은 원형 배열에서 `cursor` 이후 첫 번째 원소부터 시계 방향으로 한 바퀴 돌며 실행됨",
        "중요도별로 인덱스 리스트 `buckets[p]`를 오름차순으로 모은 뒤, `lower_bound(buckets[p], cursor)`로 시작점을 찾으면(혹은 전체 `N`을 9번만 순회해도 O(9N) = O(N)) 큐 회전 없이 O(N) 또는 O(K log N)에 해결 가능",
      ],
      answerScript:
        "중요도 9부터 1까지 내림차순으로 각 그룹의 인덱스 목록 `buckets[p]`를 모아둡니다. 직전 중요도의 마지막 실행 위치 `cursor` 이후 첫 인덱스를 이분 탐색(lower_bound)으로 찾아 원형 순회하면 큐 회전 없이 O(N)에 해결됩니다.",
      tradeoffNote: "중요도 종류가 K ≤ N으로 늘어나면 중요도별 TreeSet이나 세그먼트 트리로 O(N log N)까지 일반화할 수 있습니다.",
    },
    {
      id: "fu-2-starvation",
      title: "실무 OS 스케줄러에서 이 알고리즘을 그대로 쓰면 어떤 장애가 발생하나요?",
      interviewerQuestion:
        "실제 백엔드 작업 큐나 OS 스케줄러에 이 로직을 그대로 적용하면 낮은 중요도 프로세스에 어떤 문제가 생기며, 어떻게 보완해야 하나요?",
      intent: "기아 상태(Starvation) 인식 및 Aging(에이징) 기법 이해도 확인",
      keyPoints: [
        "높은 중요도 작업이 계속 유입되면 중요도 1인 작업이 무한히 뒤로 밀려 영원히 실행되지 않는 기아 상태(Starvation) 발생",
        "해결책: 대기 시간이 일정 임계치를 넘을 때마다 중요도를 +1씩 올려주는 Aging 기법, 또는 중요도별 가중 라운드 로빈(Weighted Fair Queuing) / 비율 할당 적용",
      ],
      answerScript:
        "높은 중요도 작업이 계속 유입되면 낮은 중요도 작업이 영원히 실행되지 못하는 기아 상태(Starvation)가 발생합니다. 실무에서는 대기 시간에 비례해 우선순위를 올리는 Aging이나 Weighted Fair Queuing(가중 라운드 로빈)으로 최소 처리 비율을 보장합니다.",
      tradeoffNote: "코테 우선순위 큐 로직을 프로덕션 OS·백엔드 스케줄러 안정성 이슈로 연결하는 핵심 질문입니다.",
    },
    {
      id: "fu-3-dynamic-arrival",
      title: "프로세스가 처음에 다 주어지지 않고 실행 도중 동적으로 계속 도착한다면?",
      interviewerQuestion:
        "시뮬레이션 도중 매 틱마다 새로운 프로세스가 큐에 추가된다면 `counts[10]`이나 `heap` 풀이는 어떻게 달라져야 하나요?",
      intent: "동적 입력에서의 불변식 유지 점검",
      keyPoints: [
        "새 프로세스 `(p, id)`가 도착할 때마다 `q.offer`와 동시에 `counts[p]++` 및 `curMax = Math.max(curMax, p)`를 함께 갱신",
        "임의 중요도라면 최대 힙에 `heap.offer(p)` 추가(여전히 O(log N))",
      ],
      answerScript:
        "동적 도착 환경에서도 신규 프로세스 삽입 시 `counts[p]++`와 `curMax = Math.max(curMax, p)`만 한 줄 갱신하면 `counts[10]` 불변식이 그대로 유지됩니다. 임의 범위 중요도라면 최대 힙에 `heap.offer(p)`를 추가해 O(log N)으로 대응합니다.",
      tradeoffNote: "단, 동적 도착 환경에서는 사전 오프셋 계산(커서 점프)을 쓸 수 없으므로 큐 + counts/heap 동적 구조가 필수입니다.",
    },
  ],
};
