import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "heap-disk-controller",
  categoryId: "heap",
  title: "디스크 컨트롤러",
  level: 3,
  programmersId: "42627",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42627",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "비선점 디스크 스케줄링에서 최신 우선순위(소요시간 → 요청시각 → 작업번호)를 정확히 모델링하고, 유휴 시간 점프(Idle Jump)와 요청시각 정렬 + 최소 힙 결합을 깔끔하게 구현합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "4 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "8 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "9 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "6 min" },
    ],
    complexityEvolution: "O(N²) (매번 선형 스캔) → O(N log N) (정렬 + 최소 힙)",
    keyPattern: "이벤트 정렬 + 최소 힙 (SJF 비선점 스케줄링)",
  },
  spec: {
    problemStatement: [
      "하드디스크가 한 번에 하나의 작업만 비선점(Non-preemptive) 방식으로 처리할 때, 각 작업의 [요청 시각, 소요 시간] 목록 jobs가 주어집니다. 0번부터 N-1번까지 고유 작업 번호가 매겨진 상태에서, 대기 큐에 쌓인 작업 중 우선순위가 가장 높은 작업을 선택해 처리합니다.",
      "개편된 최신 기준에 따른 대기 작업의 우선순위는 1) 소요 시간이 짧은 작업, 2) 요청 시각이 빠른 작업, 3) 작업 번호가 작은 작업 순서입니다. 한 작업을 수행하는 도중에는 중단하지 않으며, 작업이 끝나는 시점에 대기 중인 작업이 없다면 다음 작업의 요청 시각까지 디스크가 유휴 상태로 기다린 뒤 즉시 처리합니다.",
      "각 작업의 반환 시간(Turnaround Time)은 '작업 종료 시각 - 요청 시각'으로 정의됩니다. 모든 작업을 완료했을 때 반환 시간 평균의 정수부(소수점 이하 버림)를 반환해야 합니다. 입력 크기는 1 ≤ N ≤ 500, 요청 시각 0 ≤ s ≤ 1,000, 소요 시간 1 ≤ l ≤ 1,000입니다.",
    ],
    sampleCases: [
      {
        input: "jobs = [[0, 3], [1, 9], [3, 5]]",
        output: "8",
        explanation:
          "0번(0~3, 반환 3) 종료 시점 t=3에 1번(1,9)과 2번(3,5)이 대기 중입니다. 소요 시간이 짧은 2번을 먼저 처리해 3~8(반환 8-3=5), 마지막 1번을 8~17(반환 17-1=16)에 끝내 평균 (3+5+16)/3 = 8이 됩니다.",
      },
      {
        input: "jobs = [[0, 3], [1, 9], [2, 6]]",
        output: "9",
        explanation:
          "0번(0~3, 반환 3) 후 t=3에서 소요 시간이 짧은 2번(2,6)을 3~9(반환 7), 1번(1,9)을 9~18(반환 17)에 처리해 (3+7+17)/3 = 9를 반환합니다.",
      },
      {
        input: "jobs = [[0, 3], [10, 4], [12, 2]]",
        output: "3",
        explanation:
          "0번이 t=3에 끝난 뒤 대기 큐가 비어 있으므로 t=10으로 유휴 점프합니다. 10~14(반환 4), 14~16(반환 16-12=4)으로 총합 11, 정수 나눗셈 11/3 = 3이 됩니다.",
      },
    ],
    summary:
      "요청 시각이 주어지는 비선점 작업들을 우선순위(소요 시간 → 요청 시각 → 작업 번호)에 따라 처리할 때, 평균 반환 시간(종료 시각 - 요청 시각)의 최솟값(정수부)을 구하는 힙 스케줄링 문제입니다.",
    signature: {
      java: "int solve(int[][] jobs)",
      python: "def solve(jobs: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "jobs: [요청 시각 s, 소요 시간 l] 쌍의 2차원 배열 (1 ≤ N ≤ 500, 0 ≤ s ≤ 1,000, 1 ≤ l ≤ 1,000)",
      ],
      output: "모든 작업의 평균 반환 시간의 정수부(버림 나눗셈)",
    },
    constraints: [
      {
        label: "작업 개수 N",
        value: "1 ≤ N ≤ 500",
        implication: "O(N²) 선형 탐색도 N=500에선 통과하지만, 이벤트 정렬 + 최소 힙 O(N log N)이 확장성 면에서 정석",
      },
      {
        label: "요청 시각 · 소요 시간",
        value: "0 ≤ s ≤ 1,000 / 1 ≤ l ≤ 1,000",
        implication: "최악 누적 시각은 1,000 + 500×1,000 = 501,000, 총 반환 시간 ≤ 2.5×10⁸으로 32비트 int 안전(단 N 확장 시 long 고려)",
      },
      {
        label: "입력 순서 미보장",
        value: "요청 시각 정렬 안 됨",
        implication: "원래 인덱스(작업 번호)를 보존한 채 요청 시각 순으로 먼저 정렬해야 3차 타이브레이커 준수 가능",
      },
      {
        label: "유휴(Idle) 구간",
        value: "대기 큐 공백 가능",
        implication: "1초씩 증가시키는 시뮬레이션 대신 다음 작업의 요청 시각으로 즉시 시간 점프(now = nextReq)",
      },
    ],
    complexityDeduction: {
      headline: "정렬 1회 + 최소 힙 O(N log N)으로 N 확장에도 안정적",
      rationale: [
        "대기 중인 작업 중 최단 소요 시간 작업을 선택하는 이유(SJF, Shortest Job First): 대기 작업 k개가 남아 있을 때 먼저 실행한 작업의 소요 시간 d는 뒤따르는 나머지 k-1개 작업의 대기 시간에도 모두 더해지므로, d가 작은 작업부터 실행해야 총합이 최소화됩니다(Exchange Argument).",
        "현재 스펙 N ≤ 500에서는 매 완료 시점마다 전체 배열을 훑는 O(N²)도 수십만 연산으로 통과하지만, N = 50,000으로 늘어나면 즉시 시간 초과됩니다.",
        "따라서 (요청 시각, 소요 시간, 원래 작업 번호) 튜플로 요청 시각 기준 정렬 O(N log N) 후, (소요 시간, 요청 시각, 작업 번호) 기준 최소 힙을 사용하면 매 작업당 1회 push/pop으로 O(N log N)을 달성합니다.",
      ],
    },
    edgeCases: [
      "입력 배열 jobs가 요청 시각 순으로 정렬되어 있지 않은 경우: 반드시 작업 번호(원래 인덱스 i)를 함께 저장 후 정렬",
      "같은 시각에 여러 작업이 도착하고 소요 시간까지 같은 경우: (소요 시간, 요청 시각, 작업 번호) 3단 비교자 필수",
      "유휴 구간 발생([[0, 3], [10, 4]]): now = 3에서 대기 큐가 비었을 때 now++ 대신 다음 미투입 작업의 요청 시각(10)으로 점프",
      "작업 완료 직후 동일 시각에 새로 도착한 작업 누락 주의: `now += dur` 갱신 뒤 다음 루프 선두에서 `req <= now`인 모든 작업을 힙에 투입",
    ],
    examples: [
      {
        label: "예시 1 (개편 기본)",
        input: "jobs = [[0, 3], [1, 9], [3, 5]]",
        output: "8",
        note: "t=3에 도착한 [3,5]까지 포함해 최단 작업 선택",
      },
      {
        label: "예시 2 (유휴 점프)",
        input: "jobs = [[0, 3], [10, 4], [12, 2]]",
        output: "3",
        note: "t=3→10 유휴 점프 후 [10,4] 단독 실행",
      },
      {
        label: "예시 3 (단일 작업)",
        input: "jobs = [[5, 7]]",
        output: "7",
        note: "t=0→5 점프 후 5~12 실행, 반환 12-5 = 7",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-tick",
      stepLabel: "Approach 1 · Baseline (비효율)",
      title: "1ms 단위 시간 틱 시뮬레이션",
      verdict: "baseline",
      timeComplexity: "O(T · N) (T = 최대 완료 시각)",
      spaceComplexity: "O(N)",
      summary:
        "t = 0부터 1씩 증가시키며 현재 실행 중인 작업이 끝날 때까지 기다리고 대기열을 선형 탐색하는 방식입니다.",
      interviewScript:
        "가장 naive하게는 시간 t를 1씩 증가시키며 시뮬레이션할 수 있지만, 요청 시각이 10⁹처럼 커지면 유휴 구간에서 불필요한 틱 루프를 수억 번 돌게 됩니다. 이벤트 기반 시뮬레이션으로 바꿔 작업 완료 시점과 다음 요청 시각으로만 점프하겠습니다.",
      pros: [
        "현실 시간 흐름을 그대로 모사해 개념 검증용으로 직관적",
      ],
      cons: [
        "유휴 구간이 길거나 시간 단위가 커지면 즉시 시간 초과",
      ],
      snippetLang: "python",
      snippetCode: `# 이벤트 점프 없이 매 완료마다 전체 선형 스캔 O(N^2)
while completed < n:
    best = select_best_ready_linear(jobs, done, now)
    if best == -1:
        now = min(req for i, (req, _) in enumerate(jobs) if not done[i])
        continue
    now += jobs[best][1]`,
    },
    {
      id: "approach-2-linear-scan",
      stepLabel: "Approach 2 · 1차 개선",
      title: "완료 시점 이벤트 점프 + 대기 작업 선형 스캔",
      verdict: "improved",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "시간을 작업 완료 시점이나 다음 요청 시각으로 점프하되, 대기 중인 작업 중 최고 우선순위를 매번 전체 배열 스캔으로 찾습니다.",
      interviewScript:
        "이벤트 점프를 도입하면 시간축 크기 T에 무관하게 N번의 선택으로 끝납니다. 다만 매 선택마다 전체 jobs를 훑어 O(N²)이 되므로, N이 커지는 상황에 대비해 대기 큐를 최소 힙으로 관리하겠습니다.",
      pros: [
        "정렬이나 힙 없이 구현 가능하며 N ≤ 500 스펙에서는 매우 빠름",
      ],
      cons: [
        "Python N=500에서도 힙(0.33 ms) 대비 52.91배 느리며(17.57 ms), N=10,000 이상에서 시간 초과",
      ],
      snippetLang: "java",
      snippetCode: `// 완료마다 O(N) 스캔 → 총 O(N^2)
for (int i = 0; i < n; i++) {
    if (!done[i] && jobs[i][0] <= now) { /* 3단 우선순위 비교 */ }
}`,
    },
    {
      id: "approach-3-sort-heap",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "요청 시각 정렬 + 3단 우선순위 최소 힙",
      verdict: "optimal",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      summary:
        "작업을 (요청시각, 소요시간, 작업번호)로 만들어 요청 시각 오름차순으로 정렬한 뒤, 현재 시각 이하의 작업을 모두 (소요시간, 요청시각, 작업번호) 최소 힙에 넣고 하나씩 꺼내 실행합니다.",
      interviewScript:
        "원래 인덱스인 작업 번호까지 포함해 요청 시각 기준으로 1회 정렬하고, 포인터 ptr을 전진시키며 now 이하로 도착한 작업을 최소 힙에 넣겠습니다. 힙 비교자는 최신 스펙대로 소요 시간 오름차순 → 요청 시각 오름차순 → 작업 번호 오름차순으로 정의하고, 힙이 비어 있으면 now를 indexed[ptr].req로 바로 점프하겠습니다.",
      pros: [
        "O(N log N)으로 N이 수십만으로 늘어나도 즉시 통과 (Python N=500 기준 52.91배 빠름)",
        "유휴 시간 점프와 동시 도착 처리(req <= now)가 깔끔한 단일 while 루프로 정리됨",
      ],
      cons: [
        "원래 작업 번호 보존을 위해 인덱스 매핑 배열/튜플 O(N) 추가 필요",
      ],
      snippetLang: "java",
      snippetCode: `Arrays.sort(indexed, Comparator.comparingInt(a -> a[0]));
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> {
    if (a[1] != b[1]) return Integer.compare(a[1], b[1]);
    if (a[0] != b[0]) return Integer.compare(a[0], b[0]);
    return Integer.compare(a[2], b[2]);
});`,
    },
  ],
  implementations: [
    {
      id: "java-sort-heap",
      language: "java",
      approachId: "approach-3-sort-heap",
      label: "Approach 3 · 정렬 + PriorityQueue (권장)",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "요청 시각(a[0]), 소요 시간(a[1]), 원래 작업 번호(a[2])를 보존해 최신 우선순위 3단 기준을 정확히 구현합니다.",
      code: `import java.util.Arrays;
import java.util.Comparator;
import java.util.PriorityQueue;

public class Solution {
    public int solveHeap(int[][] jobs) {
        int n = jobs.length;
        int[][] indexed = new int[n][3];
        for (int i = 0; i < n; i++) {
            indexed[i][0] = jobs[i][0];
            indexed[i][1] = jobs[i][1];
            indexed[i][2] = i;
        }
        Arrays.sort(indexed, Comparator.comparingInt(a -> a[0]));

        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> {
            if (a[1] != b[1]) return Integer.compare(a[1], b[1]);
            if (a[0] != b[0]) return Integer.compare(a[0], b[0]);
            return Integer.compare(a[2], b[2]);
        });

        int now = 0;
        int ptr = 0;
        int totalTurnaround = 0;
        int completed = 0;

        while (completed < n) {
            while (ptr < n && indexed[ptr][0] <= now) {
                pq.offer(indexed[ptr++]);
            }
            if (pq.isEmpty()) {
                now = indexed[ptr][0];
                continue;
            }
            int[] cur = pq.poll();
            now += cur[1];
            totalTurnaround += now - cur[0];
            completed++;
        }
        return totalTurnaround / n;
    }
}`,
    },
    {
      id: "java-linear-scan",
      language: "java",
      approachId: "approach-2-linear-scan",
      label: "Approach 2 · 선형 스캔 비교군",
      complexity: "O(N²) time / O(N) space",
      notes:
        "N ≤ 500에서 힙과 정합성 교차 검증 및 성능 대비용으로 작성한 선형 스캔 버전입니다.",
      code: `public class Solution {
    public int solveLinear(int[][] jobs) {
        int n = jobs.length;
        boolean[] done = new boolean[n];
        int completed = 0, now = 0, total = 0;
        while (completed < n) {
            int best = -1;
            for (int i = 0; i < n; i++) {
                if (!done[i] && jobs[i][0] <= now) {
                    if (best == -1) {
                        best = i;
                    } else if (jobs[i][1] != jobs[best][1]) {
                        if (jobs[i][1] < jobs[best][1]) best = i;
                    } else if (jobs[i][0] != jobs[best][0]) {
                        if (jobs[i][0] < jobs[best][0]) best = i;
                    } else if (i < best) {
                        best = i;
                    }
                }
            }
            if (best == -1) {
                int minReq = Integer.MAX_VALUE;
                for (int i = 0; i < n; i++) {
                    if (!done[i]) minReq = Math.min(minReq, jobs[i][0]);
                }
                now = minReq;
                continue;
            }
            now += jobs[best][1];
            total += now - jobs[best][0];
            done[best] = true;
            completed++;
        }
        return total / n;
    }
}`,
    },
    {
      id: "python-sort-heap",
      language: "python",
      approachId: "approach-3-sort-heap",
      label: "Approach 3 · 정렬 + heapq (권장)",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "튜플 (dur, req, idx)를 힙 원소로 두면 Python 튜플 사전식 비교가 자동으로 3단 우선순위를 처리합니다.",
      code: `import heapq


def solve_heap(jobs: list[list[int]]) -> int:
    n = len(jobs)
    indexed = sorted((req, dur, idx) for idx, (req, dur) in enumerate(jobs))
    heap: list[tuple[int, int, int]] = []
    now = 0
    ptr = 0
    total_turnaround = 0
    completed = 0

    while completed < n:
        while ptr < n and indexed[ptr][0] <= now:
            req, dur, idx = indexed[ptr]
            heapq.heappush(heap, (dur, req, idx))
            ptr += 1
        if not heap:
            now = indexed[ptr][0]
            continue
        dur, req, _ = heapq.heappop(heap)
        now += dur
        total_turnaround += now - req
        completed += 1

    return total_turnaround // n`,
    },
    {
      id: "python-linear-scan",
      language: "python",
      approachId: "approach-2-linear-scan",
      label: "Approach 2 · 선형 스캔 비교군",
      complexity: "O(N²) time / O(N) space",
      notes:
        "N=500 기준 heapq(0.33 ms) 대비 52.91배 느린(17.57 ms) O(N²) 비교 구현입니다.",
      code: `def solve_linear(jobs: list[list[int]]) -> int:
    n = len(jobs)
    done = [False] * n
    completed = 0
    now = 0
    total_turnaround = 0

    while completed < n:
        best_idx = -1
        for i, (req, dur) in enumerate(jobs):
            if not done[i] and req <= now:
                if best_idx == -1:
                    best_idx = i
                else:
                    b_req, b_dur = jobs[best_idx]
                    if (dur, req, i) < (b_dur, b_req, best_idx):
                        best_idx = i
        if best_idx == -1:
            now = min(req for i, (req, _) in enumerate(jobs) if not done[i])
            continue
        req, dur = jobs[best_idx]
        now += dur
        total_turnaround += now - req
        done[best_idx] = True
        completed += 1

    return total_turnaround // n`,
    },
  ],
  dryRun: {
    title: "개편 예시 기준 이벤트 정렬 + 최소 힙 추적 (Dry-Run)",
    inputDescription: "jobs = [[0, 3], [1, 9], [3, 5]]",
    expectedOutput: "8",
    steps: [
      {
        step: 1,
        phase: "초기 정렬",
        action: "indexed = [(0,3,0), (1,9,1), (3,5,2)]",
        state: "now = 0, ptr = 0, heap = [], total = 0",
        note: "(요청시각, 소요시간, 작업번호) 정렬 완료",
      },
      {
        step: 2,
        phase: "시각 0 투입",
        action: "req ≤ 0 → push (3, 0, 0)",
        state: "ptr = 1, heap = [(3,0,0)]",
        note: "0번 작업만 도착",
      },
      {
        step: 3,
        phase: "0번 실행",
        action: "pop (3,0,0) → now = 3, total += 3-0",
        state: "now = 3, total = 3, completed = 1",
        note: "0번 완료 시점 t=3",
      },
      {
        step: 4,
        phase: "시각 3 투입",
        action: "req ≤ 3 → push (9,1,1), (5,3,2)",
        state: "ptr = 3, heap = [(5,3,2), (9,1,1)]",
        note: "소요시간 짧은 2번(5)이 루트로 올라옴",
      },
      {
        step: 5,
        phase: "2번 실행",
        action: "pop (5,3,2) → now = 8, total += 8-3",
        state: "now = 8, total = 8, completed = 2",
        note: "2번 반환 시간 5 누적",
      },
      {
        step: 6,
        phase: "1번 실행",
        action: "pop (9,1,1) → now = 17, total += 17-1",
        state: "now = 17, total = 24, completed = 3",
        note: "1번 반환 시간 16 누적 → 24 // 3 = 8 반환",
      },
    ],
    resultSummary:
      "t=3 시점에 이미 도착한 2번 작업을 최소 힙으로 우선 선택해 총 반환 시간 24(평균 8)를 달성했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 500,
      nCompletion: 500,
      nameLength: 2,
      uniqueNames: 500,
      duplicateEntries: 0,
      missingName: "Python 80419 / Java 85071",
      description:
        "문제 최대 제약 N=500, 요청 시각 0..1,000, 소요 시간 1..1,000(seed=42627) 무작위 작업셋을 생성해 Python과 Java 각각 선형 스캔 O(N²) vs 최소 힙 O(N log N) 정합성과 성능을 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "8", status: "PASS", note: "개편 스펙 기본 예시" },
          { caseName: "case2_classic", n: 3, expected: "9", status: "PASS", note: "[[0,3],[1,9],[2,6]] 검증" },
          { caseName: "case3_idle_gap", n: 3, expected: "3", status: "PASS", note: "t=3→10 유휴 점프" },
          { caseName: "case4_tie_break", n: 3, expected: "9", status: "PASS", note: "동일 소요시간 타이브레이커" },
          { caseName: "case5_single", n: 1, expected: "7", status: "PASS", note: "단일 작업 N=1" },
          { caseName: "case6_max_spec_500", n: 500, expected: "85071", status: "PASS", note: "최대 제약 N=500 교차 PASS" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_linear_scan",
            label: "Approach 2 · 선형 스캔 O(N²)",
            complexity: "O(N²)",
            runs: 20,
            meanMs: 0.5054,
            medianMs: 0.4348,
            minMs: 0.3289,
            p95Ms: 0.9429,
            maxMs: 1.2557,
            ratioVsBest: "1.08x",
          },
          {
            approachKey: "approach3_sort_heap",
            label: "Approach 3 · 정렬 + PriorityQueue",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 0.453,
            medianMs: 0.402,
            minMs: 0.2262,
            p95Ms: 0.6264,
            maxMs: 1.5816,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Java JIT 환경에서는 스펙 상한 N=500이 작아 두 방식 모두 ~0.4 ms대이나, Python에서는 힙이 52.91배 빠르며 N이 커질수록 O(N log N) 격차가 기하급수적으로 벌어집니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "8", status: "PASS", note: "개편 스펙 기본 예시" },
          { caseName: "case2_classic", n: 3, expected: "9", status: "PASS", note: "[[0,3],[1,9],[2,6]] 검증" },
          { caseName: "case3_idle_gap", n: 3, expected: "3", status: "PASS", note: "t=3→10 유휴 점프" },
          { caseName: "case4_tie_break", n: 3, expected: "9", status: "PASS", note: "동일 소요시간 타이브레이커" },
          { caseName: "case5_single", n: 1, expected: "7", status: "PASS", note: "단일 작업 N=1" },
          { caseName: "case6_max_spec_500", n: 500, expected: "80419", status: "PASS", note: "최대 제약 N=500 교차 PASS" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_linear_scan",
            label: "Approach 2 · 선형 스캔 O(N²)",
            complexity: "O(N²)",
            runs: 20,
            meanMs: 17.7007,
            medianMs: 17.5673,
            minMs: 17.1934,
            p95Ms: 18.7015,
            maxMs: 19.2474,
            ratioVsBest: "52.91x",
          },
          {
            approachKey: "approach3_sort_heap",
            label: "Approach 3 · 정렬 + heapq",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 0.3327,
            medianMs: 0.332,
            minMs: 0.3302,
            p95Ms: 0.3368,
            maxMs: 0.3392,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서는 N=500만 되어도 heapq(0.33 ms)가 선형 스캔(17.57 ms)보다 52.91배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Java Random과 Python random의 PRNG 차이로 N=500 무작위 시드 42627 결과값은 각각 85071, 80419로 생성되었으나, 동일 입력에 대해 각 언어의 선형 스캔과 힙 풀이는 100% 일치했습니다.",
      "Java에서 N=500일 때 PriorityQueue<int[]> 객체 생성 오버헤드 때문에 선형 스캔(0.43 ms)과 힙(0.40 ms) 차이가 작게 보이지만, 대용량 입력에서는 힙이 필수입니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-sjf-starvation",
      title: "SJF(최단 작업 우선)의 기아 현상(Starvation)과 실무 보완",
      interviewerQuestion:
        "실제 OS나 백엔드 잡 큐에서 소요 시간 짧은 작업만 계속 우선 처리하면 어떤 문제가 생기고, 어떻게 해결하나요?",
      intent: "알고리즘 최적해(SJF)와 실제 시스템 공정성(Fairness) 사이의 트레이드오프 이해 평가",
      keyPoints: [
        "짧은 작업이 끊임없이 유입되면 소요 시간이 긴 작업은 영원히 실행되지 못하는 기아(Starvation) 현상 발생",
        "해결책 1 — 에이징(Aging): 대기 시간이 길어질수록 우선순위 가중치를 높여(예: effective_priority = duration - alpha * wait_time) 장기 대기 작업 승격",
        "해결책 2 — 멀티 레벨 피드백 큐(MLFQ) 또는 가중 공정 큐(WFQ)로 긴 작업 전용 타임슬롯/워커 풀 분리",
      ],
      answerScript:
        "SJF는 평균 반환 시간을 수학적으로 최소화하지만, 짧은 작업이 계속 들어오면 긴 작업이 무한 대기하는 기아 현상이 생깁니다. 실무 스케줄러에서는 대기 시간에 비례해 우선순위를 높이는 에이징(Aging)을 적용하거나, 짧은 요청 풀과 무거운 배치 워커 풀을 분리해 공정성과 지연 시간 상한(p99 latency)을 함께 보장합니다.",
      tradeoffNote: "Aging을 넣으면 동적으로 대기열 우선순위가 변하므로 단순 정적 힙 대신 주기적 재평가 또는 시간 버킷 큐가 필요해집니다.",
    },
    {
      id: "fu-2-preemptive",
      title: "선점형(Preemptive, SRTF)으로 조건이 바뀐다면?",
      interviewerQuestion:
        "만약 실행 도중 더 짧은 작업이 도착했을 때 현재 작업을 중단하고 교체(선점)할 수 있다면 평균 반환 시간이 더 줄어드나요? 어떻게 구현할까요?",
      intent: "비선점 SJF와 선점 SRTF(Shortest Remaining Time First)의 알고리즘 전환 능력 검증",
      keyPoints: [
        "선점 허용 시 남은 소요 시간 기준 SRTF가 비선점 SJF보다 평균 반환 시간을 추가로 줄일 수 있음",
        "구현: 다음 작업 도착 시각 `nextReq`와 현재 작업 완료 시각 `now + rem` 중 더 이른 이벤트 시점까지만 진행하고, 남은 시간 `rem`을 갱신해 다시 힙에 push",
        "주의: 실제 시스템에서는 컨텍스트 스위칭 비용 때문에 잦은 선점이 오히려 처리량(throughput)을 떨어뜨릴 수 있음",
      ],
      answerScript:
        "선점이 허용되면 남은 시간이 더 짧은 새 작업 도착 시 즉시 교체하는 SRTF로 평균 반환 시간을 더 낮출 수 있습니다. 구현은 다음 요청 시각과 현재 작업 완료 시각 중 작은 값만큼만 시간을 전진시키고, 중단 시 남은 소요 시간을 갱신해 힙에 재삽입하면 됩니다. 다만 실제 서버에서는 컨텍스트 스위칭 오버헤드가 커서 타임 퀀텀이나 최소 실행 보장 시간을 둡니다.",
      tradeoffNote: "SRTF에서도 작업 번호나 요청 시각이 이벤트 수를 늘리지 않으므로 여전히 O(N log N)으로 동작합니다.",
    },
    {
      id: "fu-3-tie-breaker",
      title: "작업 번호 타이브레이커가 평균 반환 시간에 미치는 영향",
      interviewerQuestion:
        "소요 시간이 같은 두 작업이 대기 중일 때 요청 시각이나 작업 번호 타이브레이커를 바꾸면 최종 평균 반환 시간이 달라질 수 있나요?",
      intent: "목적함수(평균 반환 시간)의 교환 불변성(Exchange Invariance) 통찰 확인",
      keyPoints: [
        "시각 t에 대기 중인 두 작업 A(r_A, d), B(r_B, d)의 소요 시간이 동일하게 d라면, A→B 순서는 (t+d - r_A) + (t+2d - r_B), B→A 순서는 (t+d - r_B) + (t+2d - r_A)로 총합이 완전히 동일",
        "따라서 비선점 환경에서 소요 시간만 같다면 어떤 순서로 처리해도 평균 반환 시간은 불변임",
        "단, 요청 시각·작업 번호 타이브레이커는 개별 작업의 최대 대기 시간(Tail Latency) 및 문제 명세 일치성 측면에서 중요",
      ],
      answerScript:
        "소요 시간이 같으면 두 작업의 종료 시각 집합 {t+d, t+2d}와 요청 시각 집합 {r_A, r_B}가 변하지 않아 합이 동일하므로 평균 반환 시간은 달라지지 않습니다. 하지만 개별 작업의 최대 지연 시간(p99)을 줄이려면 먼저 요청한 작업을 우선하는 것이 합리적이고, 문제의 명시된 우선순위 규약을 엄밀히 따르기 위해 3단 비교자를 모두 구현했습니다.",
      tradeoffNote: "만약 소요 시간 동점 시 특정 작업의 SLA 마감 시한(Deadline)이 다르면 EDF(Earliest Deadline First) 타이브레이커가 유효해집니다.",
    },
  ],
};
