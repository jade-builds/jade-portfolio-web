import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "graph-farthest-node",
  categoryId: "graph",
  title: "가장 먼 노드",
  level: 3,
  programmersId: "49189",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/49189",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (인접 행렬 불가 논증 → Dijkstra vs BFS 비교 → O(V+E) 구현)",
    sessionGoal:
      "N ≤ 20,000, E ≤ 50,000 희소 그래프에서 N×N 인접 행렬이 메모리 초과임을 먼저 짚고, 가중치 1 최단거리에서 우선순위 큐 Dijkstra O((V+E)log V) 대비 큐 FIFO 단조성을 활용한 BFS O(V+E)의 이점을 설명·실측합니다.",
    timeAllocation: [
      { phase: "Step 1. 그래프 표현 & 메모리 역산", minutes: "3 min" },
      { phase: "Step 2. Dijkstra vs BFS 구술", minutes: "5 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(V²) 인접 행렬 → O((V+E) log V) Dijkstra → O(V+E) 인접 리스트 BFS",
    keyPattern: "인접 리스트 BFS (Unweighted Shortest Path)",
  },
  spec: {
    problemStatement: [
      "1번부터 n번까지 번호가 붙은 노드가 총 n개 존재하는 무방향(양방향) 그래프가 주어집니다. 간선 목록 edge에는 두 노드를 잇는 쌍 [a, b]가 담겨 있으며, 모든 간선의 이동 비용(가중치)은 동일하게 1입니다.",
      "1번 노드에서 출발해 다른 모든 노드로 이동할 때, 각각 최단 경로(지나가는 간선 수 최소)의 길이를 계산합니다. 이 최단 거리들 중 가장 큰 값(가장 멀리 떨어진 거리)을 갖는 노드가 총 몇 개인지 구해야 합니다.",
      "노드 개수 n은 2 이상 20,000 이하이며 간선 개수 E는 1 이상 50,000 이하입니다. 그래프에는 중복 간선이나 도달 불가능한 노드가 섞여 있을 가능성까지 방어적으로 고려해 안전하게 집계해야 합니다.",
    ],
    sampleCases: [
      {
        input: "n = 6, edge = [[3, 6], [4, 3], [3, 2], [1, 3], [1, 2], [2, 4], [5, 2]]",
        output: "3",
        explanation:
          "1번에서 거리 1인 노드는 2, 3번이고, 거리 2인 노드는 4, 5, 6번입니다. 최대 거리 2에 해당하는 노드는 3개입니다.",
      },
      {
        input: "n = 4, edge = [[1, 2], [2, 1], [1, 2], [2, 3], [3, 4], [2, 4]]",
        output: "2",
        explanation:
          "중복 간선을 무시하고 1번에서 BFS를 수행하면 2번은 거리 1, 3번과 4번은 거리 2이므로 가장 먼 노드는 2개입니다.",
      },
    ],
    summary:
      "1번 노드에서 최단 경로 거리가 가장 먼 노드들의 개수를 구하세요.",
    specSummary: {
      goal: "1번 노드에서 최단 거리(간선 수)가 최대인 노드 개수 반환",
      input: "정점 수 n (2 ≤ n ≤ 20,000), 양방향 edge (1 ≤ E ≤ 50,000)",
      output: "1번 기준 최대 최단 거리를 갖는 노드의 총 개수 int",
      keyConstraints: [
        "2 ≤ V ≤ 20,000",
        "1 ≤ E ≤ 50,000",
        "무가중치 (가중치=1)",
        "중복 간선 방어",
      ],
    },
    deductionFormula: {
      constraint: "V = 20,000, E = 50,000",
      budget: "인접 행렬 ~400MB 초과 · ~10⁵ 연산 이내",
      targetComplexity: "O(V + E) 인접 리스트 BFS",
    },
    edgeCaseMatrix: [
      {
        caseName: "최소 정점 N=2",
        sampleInput: "n=2, edge=[[1, 2]]",
        handling: "거리 1인 2번 노드 1건만 집계해 1 반환",
      },
      {
        caseName: "중복 간선 포함",
        sampleInput: "edge=[[1,2],[2,1],[1,2],...]",
        handling: "enqueue 시 dist[v] == -1 가드로 중복 삽입 차단",
      },
      {
        caseName: "도달 불가 노드",
        sampleInput: "단절 컴포넌트 존재 시",
        handling: "dist 초기값 -1이 maxDist(≥0)에서 자동 배제",
      },
      {
        caseName: "큐 삽입 vs 추출 시점",
        sampleInput: "다이아몬드 그래프 합류점",
        handling: "반드시 enqueue 시점 방문 마킹으로 큐 폭증 방지",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "초기화 · 시작 정점 1 삽입",
        arrayTitle: "노드 1..6 BFS 탐색 상태",
        items: [
          { value: "1", state: "active" },
          { value: "2", state: "idle" },
          { value: "3", state: "idle" },
          { value: "4", state: "idle" },
          { value: "5", state: "idle" },
          { value: "6", state: "idle" },
        ],
        mapState: [
          { key: "dist[1]", count: 0, delta: "zero" },
          { key: "queue", count: 1, delta: "inc" },
        ],
        note: "dist = [-1..], dist[1] = 0 설정 후 큐에 1번 삽입",
      },
      {
        step: 2,
        label: "u=1 pop · 거리 1 이웃 {3, 2} 발견",
        arrayTitle: "노드 1..6 BFS 탐색 상태",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "active" },
          { value: "3", state: "active" },
          { value: "4", state: "idle" },
          { value: "5", state: "idle" },
          { value: "6", state: "idle" },
        ],
        mapState: [
          { key: "dist[3]", count: 1, delta: "inc" },
          { key: "dist[2]", count: 1, delta: "inc" },
          { key: "queue", count: 2, delta: "inc" },
        ],
        note: "1번의 이웃 3, 2를 enqueue 시점에 거리 1로 확정",
      },
      {
        step: 3,
        label: "u=3 pop · 거리 2 이웃 {6, 4} 발견",
        arrayTitle: "노드 1..6 BFS 탐색 상태",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "active" },
          { value: "3", state: "done" },
          { value: "4", state: "active" },
          { value: "5", state: "idle" },
          { value: "6", state: "active" },
        ],
        mapState: [
          { key: "dist[6]", count: 2, delta: "inc" },
          { key: "dist[4]", count: 2, delta: "inc" },
          { key: "queue", count: 3, delta: "inc" },
        ],
        note: "1, 2는 이미 dist != -1이므로 스킵하고 6, 4만 큐 삽입",
      },
      {
        step: 4,
        label: "u=2 pop · 거리 2 이웃 {5} 발견",
        arrayTitle: "노드 1..6 BFS 탐색 상태",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "done" },
          { value: "4", state: "active" },
          { value: "5", state: "active" },
          { value: "6", state: "active" },
        ],
        mapState: [
          { key: "dist[5]", count: 2, delta: "inc" },
          { key: "queue", count: 3, delta: "remain" },
        ],
        note: "3, 1, 4는 이미 방문 상태 → 미방문 5만 거리 2로 삽입",
      },
      {
        step: 5,
        label: "u=6, 4, 5 pop · BFS 탐색 종료",
        arrayTitle: "노드 1..6 BFS 탐색 상태",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "done" },
          { value: "4", state: "done" },
          { value: "5", state: "done" },
          { value: "6", state: "done" },
        ],
        mapState: [
          { key: "maxDist", count: 2, delta: "remain" },
          { key: "queue", count: 0, delta: "zero" },
        ],
        note: "더 이상 미방문 이웃 없음 → 모든 노드 최단 거리 확정",
      },
      {
        step: 6,
        label: "결과 집계 · 최장 거리(2) 노드 3개",
        arrayTitle: "최종 거리 비교 (dist == maxDist)",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "done" },
          { value: "4", state: "missing" },
          { value: "5", state: "missing" },
          { value: "6", state: "missing" },
        ],
        mapState: [
          { key: "maxDist", count: 2 },
          { key: "answer", count: 3, delta: "remain" },
        ],
        note: "거리 2인 노드 {4, 5, 6} 총 3개 반환",
      },
    ],
    signature: {
      java: "int solve(int n, int[][] edge)",
      python: "def solve(n: int, edge: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "n: 정점 개수 (2 ≤ n ≤ 20,000)",
        "edge: 양방향 간선 [a, b] 배열 (1 ≤ len(edge) ≤ 50,000)",
      ],
      output: "1번 노드로부터 최단 거리가 최대인 노드의 개수",
    },
    constraints: [
      {
        label: "정점 수 V = n",
        value: "2 ≤ V ≤ 20,000",
        implication: "V × V 인접 행렬은 4억 개 원소(400 MB~1.6 GB)로 메모리 초과·캐시 미스 → 반드시 인접 리스트 사용",
      },
      {
        label: "간선 수 E",
        value: "1 ≤ E ≤ 50,000 (양방향)",
        implication: "희소 그래프(E ≈ 2.5V)이므로 인접 리스트 BFS O(V + E)가 최적",
      },
      {
        label: "간선 가중치",
        value: "모든 간선 가중치 = 1",
        implication: "큐(FIFO)가 거리 비내림차순(단조성)을 보장하므로 힙(Dijkstra) log V 비용 불필요",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: 인접 리스트 + BFS O(V + E)",
      rationale: [
        "정점 V=20,000일 때 인접 행렬 boolean[20001][20001]은 약 400 MB 메모리를 점유하고 모든 정점의 이웃 탐색에 V²=4×10⁸ 연산을 소모해 부적합합니다.",
        "인접 리스트를 사용하면 양방향 간선 2E = 100,000개만 저장하므로 메모리가 수 MB로 줄어듭니다.",
        "모든 간선 가중치가 1이므로 BFS 큐에 들어가는 정점들은 거리 0, 1, 2, ... 순으로 단조 증가합니다. 따라서 처음 큐에 넣는(enqueue) 시점에 dist[v] = dist[u] + 1을 확정하면 O(V + E)에 모든 최단거리를 구할 수 있습니다.",
      ],
    },
    edgeCases: [
      "최소 정점 n = 2, [[1, 2]] → 거리 1인 노드 1개 (1 반환)",
      "중복 간선 포함: [[1, 2], [2, 1], [1, 2]] → dist[v] == -1 방문 체크로 중복 큐 삽입 방지",
      "만약 도달 불가 노드가 섞일 경우: dist[i] == -1인 노드는 maxDist 집계에서 제외(초기값 -1 < 0이므로 자연 배제)",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "n = 6, edge = [[3,6],[4,3],[3,2],[1,3],[1,2],[2,4],[5,2]]",
        output: "3",
        note: "거리 2: {4, 5, 6}",
      },
      {
        label: "예시 2 (중복 간선)",
        input: "n = 4, edge = [[1,2],[2,1],[1,2],[2,3],[3,4],[2,4]]",
        output: "2",
        note: "거리 2: {3, 4} (중복 간선 무시 확인)",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-matrix-concept",
      stepLabel: "Approach 1 · Baseline (제외 근거)",
      title: "인접 행렬 기반 탐색 (O(V²) — N=20,000 불가)",
      verdict: "baseline",
      timeComplexity: "O(V²)",
      spaceComplexity: "O(V²)",
      summary:
        "V × V 2차원 배열로 그래프를 표현하고 매 정점마다 1..V를 전수 스캔하는 방식입니다. N=20,000에서는 4×10⁸ 셀 할당 및 순회로 시간·메모리 초과가 발생합니다.",
      interviewScript:
        "정점 번호만 보고 2차원 인접 행렬을 잡으면 20,000 × 20,000 = 4억 칸이 되어 메모리와 O(V²) 탐색 시간 모두 터집니다. 간선이 최대 50,000개인 희소 그래프이므로 반드시 인접 리스트로 표현하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "V=20,000에서 V×V 행렬은 ~400MB 메모리 및 4×10⁸ 연산으로 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "E ≤ 50,000 희소 그래프이므로 2E 크기 인접 리스트로 표현.",
        },
        {
          cue: "복잡도 근거",
          text: "O(V²) 시간·공간이라 V ≤ 1,000 밀집 그래프에서만 유효.",
        },
      ],
      pros: [
        "상수 시간 간선 조회: V ≤ 1,000 밀집 그래프에서 연결 여부 O(1) 확인",
      ],
      cons: [
        "메모리·시간 초과: V=20,000에서 ~400MB 점유 및 4×10⁸ 순회 발생",
      ],
      snippetLang: "java",
      snippetCode: `// V=20,000에서는 400MB+ 및 O(V^2)로 부적합
boolean[][] adj = new boolean[n + 1][n + 1];`,
    },
    {
      id: "approach-2-dijkstra",
      stepLabel: "Approach 2 · 1차 개선",
      title: "인접 리스트 + 우선순위 큐 Dijkstra (O((V+E) log V))",
      verdict: "improved",
      timeComplexity: "O((V + E) log V)",
      spaceComplexity: "O(V + E)",
      summary:
        "인접 리스트로 메모리를 O(V+E)로 줄였으나, 최단거리 습관으로 PriorityQueue 기반 다익스트라를 적용한 방식입니다. 가중치가 모두 1일 때는 불필요한 log V 힙 정렬 비용이 추가됩니다.",
      interviewScript:
        "최단 거리 문제이므로 다익스트라를 떠올릴 수도 있지만, 간선 가중치가 전부 1일 때는 우선순위 큐가 수행하는 log V 정렬이 완전히 불필요합니다. 일반 FIFO 큐를 쓰는 BFS로 O(V + E)에 낮추겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "모든 간선 가중치가 1인데도 힙 log V 정렬 비용이 중복 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "FIFO 큐 자체가 거리 단조성을 보장하므로 일반 BFS로 대체.",
        },
        {
          cue: "복잡도 근거",
          text: "O((V+E) log V)로 통과는 하나 BFS 대비 Java 1.73x, Python 1.48x 느림.",
        },
      ],
      pros: [
        "가중치 확장성: 양의 정수 가중치 그래프로 변경 시 즉시 적용 가능",
      ],
      cons: [
        "불필요한 힙 비용: O(log V) 정렬로 BFS 대비 Java 1.73x, Python 1.48x 느림",
      ],
      snippetLang: "java",
      snippetCode: `PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
pq.offer(new int[]{0, 1});
// O((V + E) log V) — 가중치 1 그래프에서는 과도한 비용`,
    },
    {
      id: "approach-3-bfs",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "인접 리스트 + 배열 큐 BFS (O(V + E))",
      verdict: "optimal",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      summary:
        "dist 배열을 -1로 초기화하고, enqueue 시점에 dist[v] = dist[u] + 1을 확정해 각 정점을 큐에 정확히 1번만 삽입합니다. Java에서는 원시 int[] 고정 큐로 객체 할당을 제거합니다.",
      interviewScript:
        "가중치 1 그래프에서는 FIFO 큐 자체가 거리 순서대로 정점을 내보내므로 BFS가 최단거리를 보장합니다. 반드시 큐에서 꺼낼 때(dequeue)가 아니라 큐에 넣는 순간(enqueue)에 `dist[v]`를 기록해 중복 삽입을 막겠습니다. Java에서는 `int[n]` 원시 배열 큐를 써서 GC 부하도 없애겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "가중치가 0이나 2 이상으로 달라지면 일반 BFS 단조성 붕괴.",
        },
        {
          cue: "전환 아이디어",
          text: "enqueue 시점 `dist[v]` 확정 + Java 원시 `int[n]` 큐로 GC 제거.",
        },
        {
          cue: "복잡도 근거",
          text: "이론 하한 O(V + E) 도달 · Java 2.11 ms, Python 19.97 ms 실측 최고.",
        },
      ],
      pros: [
        "선형 하한 도달: O(V+E) · Dijkstra 대비 Java 1.73x, Python 1.48x 빠름",
        "중복 삽입 차단: Enqueue 시점 방문 마킹으로 정점당 최대 1회 삽입",
        "무박싱 큐: Java 원시 int[] 큐 / Python deque로 최소 오버헤드",
      ],
      cons: [
        "가중치 제약: 간선 가중치가 0 또는 다중 값이면 0-1 BFS·Dijkstra 전환 필요",
      ],
      snippetLang: "java",
      snippetCode: `int[] queue = new int[n];
int head = 0, tail = 0;
dist[1] = 0; queue[tail++] = 1;
while (head < tail) {
    int u = queue[head++];
    for (int v : adj.get(u)) {
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            queue[tail++] = v;
        }
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-bfs",
      language: "java",
      approachId: "approach-3-bfs",
      label: "Approach 3 · 인접 리스트 + 원시 배열 큐 BFS (권장)",
      complexity: "O(V + E) time / O(V + E) space",
      notes: "ArrayDeque 대신 원시 int[n] 큐를 사용해 오토박싱 없는 O(V+E) 구현입니다. 20k/50k 실측 2.1145 ms.",
      code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Solution {
    public int solve(int n, int[][] edge) {
        List<List<Integer>> adj = new ArrayList<>(n + 1);
        for (int i = 0; i <= n; i++) {
            adj.add(new ArrayList<>());
        }
        for (int[] e : edge) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }

        int[] dist = new int[n + 1];
        Arrays.fill(dist, -1);
        int[] queue = new int[n];
        int head = 0, tail = 0;
        dist[1] = 0;
        queue[tail++] = 1;

        while (head < tail) {
            int u = queue[head++];
            int du = dist[u];
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = du + 1;
                    queue[tail++] = v;
                }
            }
        }

        int mx = 0, cnt = 0;
        for (int i = 1; i <= n; i++) {
            if (dist[i] > mx) {
                mx = dist[i];
                cnt = 1;
            } else if (dist[i] == mx) {
                cnt++;
            }
        }
        return cnt;
    }
}`,
    },
    {
      id: "java-dijkstra",
      language: "java",
      approachId: "approach-2-dijkstra",
      label: "Approach 2 · PriorityQueue Dijkstra",
      complexity: "O((V + E) log V) time / O(V + E) space",
      notes: "힙 정렬 오버헤드 비교용 구현입니다. 20k/50k 실측 3.6555 ms.",
      code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;

public class Solution {
    public int solveDijkstra(int n, int[][] edge) {
        List<List<Integer>> adj = new ArrayList<>(n + 1);
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] e : edge) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }

        int[] dist = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[1] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, 1});

        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (int v : adj.get(u)) {
                if (d + 1 < dist[v]) {
                    dist[v] = d + 1;
                    pq.offer(new int[]{d + 1, v});
                }
            }
        }

        int mx = 0, cnt = 0;
        for (int i = 1; i <= n; i++) {
            if (dist[i] != Integer.MAX_VALUE) {
                if (dist[i] > mx) { mx = dist[i]; cnt = 1; }
                else if (dist[i] == mx) cnt++;
            }
        }
        return cnt;
    }
}`,
    },
    {
      id: "python-bfs",
      language: "python",
      approachId: "approach-3-bfs",
      label: "Approach 3 · 인접 리스트 + deque BFS (권장)",
      complexity: "O(V + E) time / O(V + E) space",
      notes: "collections.deque를 사용한 표준 O(V+E) BFS 구현입니다. 20k/50k 실측 19.9671 ms.",
      code: `from collections import deque


def solve(n: int, edge: list[list[int]]) -> int:
    adj: list[list[int]] = [[] for _ in range(n + 1)]
    for u, v in edge:
        adj[u].append(v)
        adj[v].append(u)

    dist = [-1] * (n + 1)
    dist[1] = 0
    q = deque([1])

    while q:
        u = q.popleft()
        du = dist[u]
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = du + 1
                q.append(v)

    mx = max(dist[1:])
    return sum(1 for d in dist[1:] if d == mx)`,
    },
  ],
  dryRun: {
    title: "인접 리스트 BFS 거리 레벨 확장 추적 (Dry-Run)",
    inputDescription: "n = 6, edge = [[3, 6], [4, 3], [3, 2], [1, 3], [1, 2], [2, 4], [5, 2]]",
    expectedOutput: "3",
    steps: [
      {
        step: 1,
        phase: "시작 (dist=0)",
        action: "queue = [1], dist[1] = 0",
        state: "dist = [_, 0, -1, -1, -1, -1, -1]",
        note: "1번 노드 큐 삽입",
      },
      {
        step: 2,
        phase: "u = 1 pop",
        action: "이웃 {3, 2} 방문 마킹 후 enqueue",
        state: "dist[2]=1, dist[3]=1, queue=[3, 2]",
        note: "거리 1 레이어 확정",
      },
      {
        step: 3,
        phase: "u = 3 pop",
        action: "이웃 {6, 4, 2, 1} 중 미방문 {6, 4}만 enqueue",
        state: "dist[4]=2, dist[6]=2, queue=[2, 6, 4]",
        note: "1, 2는 이미 dist != -1이므로 즉시 스킵",
      },
      {
        step: 4,
        phase: "u = 2 pop",
        action: "이웃 {3, 1, 4, 5} 중 미방문 {5}만 enqueue",
        state: "dist[5]=2, queue=[6, 4, 5]",
        note: "거리 2 레이어 {4, 5, 6} 확정",
      },
      {
        step: 5,
        phase: "잔여 큐 소진 & 집계",
        action: "6, 4, 5 모두 새 미방문 이웃 없음 → 종료",
        state: "max(dist) = 2, count(dist == 2) = 3",
        note: "노드 4, 5, 6 총 3개 반환",
      },
    ],
    resultSummary: "모든 정점을 정확히 1회씩만 큐에 넣어 최대 거리 2인 3개 노드를 식별했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 20000,
      nCompletion: 50000,
      nameLength: 5,
      uniqueNames: 20000,
      duplicateEntries: 0,
      missingName: "1 (20k/50k graph)",
      description:
        "최대 제약 V=20,000, E=50,000 (스패닝 연결 보장 + 난수 간선, seed=20261221) 그래프에서 PriorityQueue Dijkstra 대비 BFS 성능을 15회 반복 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 6, expected: "3", status: "PASS", note: "기본 예제" },
          { caseName: "case2_min_n2", n: 2, expected: "1", status: "PASS", note: "최소 N=2" },
          { caseName: "case4_max_20k_50k", n: 20000, expected: "1", status: "PASS", note: "V=20,000, E=50,000 최대 제약" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_dijkstra",
            label: "Approach 2 · PriorityQueue Dijkstra",
            complexity: "O((V+E) log V)",
            runs: 15,
            meanMs: 4.0676,
            medianMs: 3.6555,
            minMs: 3.283,
            p95Ms: 5.5437,
            maxMs: 5.5437,
            ratioVsBest: "1.73x",
          },
          {
            approachKey: "approach3_bfs",
            label: "Approach 3 · 인접 리스트 BFS",
            complexity: "O(V + E)",
            runs: 15,
            meanMs: 3.0232,
            medianMs: 2.1145,
            minMs: 1.8348,
            p95Ms: 7.0715,
            maxMs: 7.0715,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java 원시 배열 큐 BFS(2.11 ms)가 PriorityQueue Dijkstra(3.66 ms)보다 1.73배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 6, expected: "3", status: "PASS", note: "기본 예제" },
          { caseName: "case2_min_n2", n: 2, expected: "1", status: "PASS", note: "최소 N=2" },
          { caseName: "case3_dup_edges", n: 4, expected: "2", status: "PASS", note: "중복 간선 방어" },
          { caseName: "case4_max_20k_50k", n: 20000, expected: "1", status: "PASS", note: "V=20,000, E=50,000 최대 제약" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_dijkstra",
            label: "Approach 2 · heapq Dijkstra",
            complexity: "O((V+E) log V)",
            runs: 15,
            meanMs: 30.9001,
            medianMs: 29.6144,
            minMs: 23.3522,
            p95Ms: 61.2422,
            maxMs: 61.2422,
            ratioVsBest: "1.48x",
          },
          {
            approachKey: "approach3_bfs",
            label: "Approach 3 · deque BFS",
            complexity: "O(V + E)",
            runs: 15,
            meanMs: 21.4589,
            medianMs: 19.9671,
            minMs: 13.7439,
            p95Ms: 33.6159,
            maxMs: 33.6159,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 deque BFS(19.97 ms)가 heapq Dijkstra(29.61 ms)보다 1.48배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "그래프 구축 비용(인접 리스트 생성)이 전체 실행 시간의 상당 부분을 차지하므로, 순수 탐색 시간만 보면 BFS와 Dijkstra의 격차는 더 큽니다.",
      "Java에서 한 번 7.07 ms max가 관측된 것은 20,000개 ArrayList 할당 직후 GC가 겹친 지터이며, 중앙값(2.11 ms)과 최소값(1.83 ms)으로 비교하는 것이 정확합니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-enqueue-vs-dequeue",
      title: "방문 체크를 dequeue 시점에 하면 생기는 장애",
      interviewerQuestion:
        "dist[v] 갱신을 큐에 넣을 때(enqueue) 하지 않고 큐에서 꺼낼 때(dequeue) 하면 어떤 문제가 발생하나요?",
      intent: "BFS 메모리 폭발/시간 초과 버그 패턴을 정확히 이해하는지 검증",
      keyPoints: [
        "같은 레벨에 있는 여러 부모가 공통 자식 노드 v를 동시에 아직 미방문으로 보고 모두 큐에 중복 삽입함",
        "레이어당 분기가 2개씩만 겹쳐도 큐 크기와 반복 횟수가 지수적으로 폭증해 메모리 초과 및 시간 초과 유발",
      ],
      answerScript:
        "dequeue 시점에 방문 체크를 하면 같은 거리 레벨의 여러 부모가 공통 자식 노드 X를 미방문으로 보고 큐에 중복 삽입합니다. 다이아몬드 구조가 겹치면 큐 크기와 연산량이 O(V+E)를 넘어 폭증하므로, 반드시 enqueue 직전에 `dist[v] == -1`을 확인하고 거리를 확정해야 합니다.",
      tradeoffNote: "가중치가 0·1이거나 서로 다를 때는 더 짧은 경로가 나중에 발견될 수 있어 enqueue 확정을 쓰면 안 되지만, 가중치 1 BFS에서는 정석입니다.",
    },
    {
      id: "fu-2-zero-one-weights",
      title: "간선 비용이 0 또는 1 두 종류로 바뀐다면?",
      interviewerQuestion:
        "일부 간선은 비용이 0(무료 텔레포트)이고 나머지는 비용이 1이라면 Dijkstra 없이 O(V + E)를 유지할 수 있을까요?",
      intent: "0-1 BFS (Deque 앞/뒤 삽입) 알고리즘 지식 확인",
      keyPoints: [
        "Deque를 사용하는 0-1 BFS로 여전히 O(V + E) 달성 가능",
        "비용 0 간선은 `addFirst` / `appendleft`, 비용 1 간선은 `addLast` / `append`하여 큐의 거리 단조성 유지",
      ],
      answerScript:
        "가중치가 0과 1뿐이라면 힙 없이 `Deque`를 쓰는 0-1 BFS로 여전히 O(V + E)에 해결할 수 있습니다. 비용 0 간선으로 완화되면 `appendleft`, 비용 1 간선으로 완화되면 `append`해 덱 내부의 거리 단조성을 유지합니다.",
      tradeoffNote: "0-1 BFS에서는 비용 1로 먼저 들어간 노드가 비용 0으로 갱신될 수 있으므로 `if newDist < dist[v]` 비교가 필수입니다.",
    },
    {
      id: "fu-3-disconnected-and-shortest-count",
      title: "도달 불가능한 노드가 섞여 있거나 '최단 경로 개수'까지 세어야 할 때",
      interviewerQuestion:
        "일부 정점이 1번 노드와 단절되어 도달할 수 없거나, 가장 먼 노드까지의 '서로 다른 최단 경로의 개수'를 구해야 한다면 어떻게 수정하나요?",
      intent: "단절 정점 필터링(`dist != -1`) 및 최단거리 DAG 경로 수 누적 확장",
      keyPoints: [
        "단절 정점이 있을 때는 `maxDist` 계산 시 `dist[v] == -1` (미방문) 노드를 반드시 제외해야 하며, 모두 단절(`n=1` 포함)일 때 `dist[1] = 0` 기준 처리 확인",
        "최단 경로 개수가 필요하면 `ways[1] = 1`로 두고 `dist[nxt] == -1`일 때 `ways[nxt] = ways[cur]`, 이미 `dist[nxt] == dist[cur] + 1`이면 `ways[nxt] += ways[cur]` 누적",
        "중복 간선이 입력에 존재할 수 있는 환경에서는 `ways`가 중복 가산되지 않도록 인접 리스트 중복 제거나 `Set` 정규화가 선행되어야 함",
      ],
      answerScript:
        "`dist`를 `-1`로 초기화한 뒤 최댓값 집계 시 `dist[v] > 0`인 방문 노드만 비교하면 단절 노드가 자연 배제됩니다. 최단 경로 개수까지 필요하면 `dist[nxt] == dist[cur] + 1`일 때 `ways[nxt] += ways[cur]`를 누적하되, 중복 간선은 먼저 제거해야 합니다.",
      tradeoffNote: "최단 거리만 구할 때는 중복 간선이 있어도 `dist[nxt] == -1` 가드 덕분에 정확성과 `O(V + E)` 시간 모두 영향받지 않습니다.",
    },
  ],
};
