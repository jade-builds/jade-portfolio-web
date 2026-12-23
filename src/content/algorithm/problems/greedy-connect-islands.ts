import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "greedy-connect-islands",
  categoryId: "greedy",
  title: "섬 연결하기",
  level: 3,
  programmersId: "42861",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42861",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (MST Cut Property 설명 → Kruskal vs Prim 비교 → Union-Find 최적화)",
    sessionGoal:
      "최소 신장 트리(MST)의 정당성(Cut Property)을 설명하고, 간선 중심 Kruskal(Union-Find 경로 압축 + 랭크)과 정점 중심 Prim(우선순위 큐)의 밀집/희소 그래프 트레이드오프를 비교합니다.",
    timeAllocation: [
      { phase: "Step 1. 그래프 모델링 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Prim vs Kruskal 비교 설계", minutes: "6 min" },
      { phase: "Step 3. Union-Find 구현 & Dry-Run", minutes: "8 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(V² + E) → O(E log V) [Prim] → O(E log E) [Kruskal]",
    keyPattern: "MST (Kruskal / Union-Find + Prim 비교)",
  },
  spec: {
    problemStatement: [
      "0번부터 n-1번까지 번호가 붙은 n개의 섬과 두 섬 사이에 다리를 건설하는 비용 목록 costs(`[u, v, cost]`)가 주어집니다. 모든 섬이 서로 통행 가능하도록(직접 또는 간접 연결) 다리를 건설할 때 필요한 최소 총비용을 반환해야 합니다.",
      "다리는 양방향(무방향 그래프)으로 통행 가능하며, 같은 두 섬을 잇는 중복 간선은 주어지지 않고, 입력 그래프는 항상 모든 섬을 연결할 수 있는 연결 그래프임이 보장됩니다.",
      "핵심은 사이클을 만들지 않으면서 n개의 정점을 n-1개의 간선으로 연결하는 최소 신장 트리(Minimum Spanning Tree)를 구하는 것입니다. 특히 정점 수 `n = 1`이고 `costs = []`인 최소 경계 입력에서는 비용 `0`을 안전하게 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: "n = 4, costs = [[0,1,1],[0,2,2],[1,2,5],[1,3,1],[2,3,8]]",
        output: "4",
        explanation: "간선 (0,1,1), (1,3,1), (0,2,2)를 선택하면 총비용 4로 4개의 섬이 모두 연결됩니다.",
      },
      {
        input: "n = 5, costs = [[0,1,1],[2,3,1],[3,4,2],[0,2,10],[1,4,5]]",
        output: "9",
        explanation: "비용이 작은 간선 (0,1,1), (2,3,1), (3,4,2)로 두 컴포넌트를 만든 뒤, 비용 10 대신 (1,4,5)로 병합하면 총비용 9가 됩니다.",
      },
    ],
    summary:
      "무방향 가중치 그래프에서 모든 섬을 연결하는 최소 비용(MST)을 Kruskal(Union-Find)과 Prim으로 구현하고 비교하는 문제입니다.",
    specSummary: {
      goal: "모든 섬을 직·간접으로 연결하는 최소 다리 건설 총비용(MST) 반환",
      input: "섬 개수 n (1 ≤ n ≤ 100), 간선 비용 costs[u, v, cost]",
      output: "사이클 없이 n-1개 간선으로 연결하는 최소 비용 int",
      keyConstraints: [
        "1 ≤ n ≤ 100",
        "E ≤ n(n-1)/2",
        "무방향 연결 그래프",
        "n=1, costs=[] 방어",
      ],
    },
    deductionFormula: {
      constraint: "n ≤ 100, E ≤ 4,950",
      budget: "정렬 ~6×10⁴ 연산 · 수 ms 내",
      targetComplexity: "O(E log E) Kruskal + Union-Find",
    },
    edgeCaseMatrix: [
      {
        caseName: "N=1 최소 경계",
        sampleInput: "n=1, costs=[]",
        handling: "다리 건설 불필요 · n <= 1 조기 분기로 즉시 0 반환",
      },
      {
        caseName: "동일 가중치 사이클",
        sampleInput: "가중치 같은 삼각형 간선 다수",
        handling: "find(u) == find(v) 검사로 사이클 형성 간선 안전 스킵",
      },
      {
        caseName: "분리 컴포넌트 브릿지",
        sampleInput: "(0-1), (2-3-4) 후 브릿지 병합",
        handling: "비용 순 정렬 + Union-Find로 최소 브릿지(5 vs 10) 선택",
      },
      {
        caseName: "호출자 배열 변형",
        sampleInput: "Arrays.sort(costs, ...)",
        handling: "원본 불변 필요 시 인덱스 정렬 또는 Python sorted() 사용",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "초기화 · 간선 비용 오름차순 정렬",
        arrayTitle: "정렬된 간선 costs ([u, v]:w)",
        items: [
          { value: "[0,1]:1", state: "idle" },
          { value: "[1,3]:1", state: "idle" },
          { value: "[0,2]:2", state: "idle" },
          { value: "[1,2]:5", state: "idle" },
          { value: "[2,3]:8", state: "idle" },
        ],
        mapState: [
          { key: "total", count: 0, delta: "zero" },
          { key: "picked", count: 0, delta: "zero" },
          { key: "components", count: 4 },
        ],
        note: "5개 간선을 비용 오름차순 정렬 · 4개 독립 집합으로 시작",
      },
      {
        step: 2,
        label: "간선 1 · [0, 1, 1] 채택",
        arrayTitle: "정렬된 간선 costs ([u, v]:w)",
        items: [
          { value: "[0,1]:1", state: "active" },
          { value: "[1,3]:1", state: "idle" },
          { value: "[0,2]:2", state: "idle" },
          { value: "[1,2]:5", state: "idle" },
          { value: "[2,3]:8", state: "idle" },
        ],
        mapState: [
          { key: "total", count: 1, delta: "inc" },
          { key: "picked", count: 1, delta: "inc" },
          { key: "components", count: 3, delta: "dec" },
        ],
        note: "find(0) != find(1) → union(0, 1) 병합 ({0,1}, {2}, {3})",
      },
      {
        step: 3,
        label: "간선 2 · [1, 3, 1] 채택",
        arrayTitle: "정렬된 간선 costs ([u, v]:w)",
        items: [
          { value: "[0,1]:1", state: "done" },
          { value: "[1,3]:1", state: "active" },
          { value: "[0,2]:2", state: "idle" },
          { value: "[1,2]:5", state: "idle" },
          { value: "[2,3]:8", state: "idle" },
        ],
        mapState: [
          { key: "total", count: 2, delta: "inc" },
          { key: "picked", count: 2, delta: "inc" },
          { key: "components", count: 2, delta: "dec" },
        ],
        note: "find(1) != find(3) → union(1, 3) 병합 ({0,1,3}, {2})",
      },
      {
        step: 4,
        label: "간선 3 · [0, 2, 2] 채택 (n-1개 완성)",
        arrayTitle: "정렬된 간선 costs ([u, v]:w)",
        items: [
          { value: "[0,1]:1", state: "done" },
          { value: "[1,3]:1", state: "done" },
          { value: "[0,2]:2", state: "active" },
          { value: "[1,2]:5", state: "idle" },
          { value: "[2,3]:8", state: "idle" },
        ],
        mapState: [
          { key: "total", count: 4, delta: "inc" },
          { key: "picked", count: 3, delta: "inc" },
          { key: "components", count: 1, delta: "dec" },
        ],
        note: "find(0) != find(2) → union(0, 2) 병합 · picked == 3 (n-1) 도달",
      },
      {
        step: 5,
        label: "조기 종료 · 잔여 간선 2건 생략",
        arrayTitle: "최종 MST 간선 선택 결과",
        items: [
          { value: "[0,1]:1", state: "done" },
          { value: "[1,3]:1", state: "done" },
          { value: "[0,2]:2", state: "done" },
          { value: "[1,2]:5", state: "missing" },
          { value: "[2,3]:8", state: "missing" },
        ],
        mapState: [
          { key: "total", count: 4, delta: "remain" },
          { key: "picked", count: 3, delta: "remain" },
          { key: "skipped", count: 2 },
        ],
        note: "컴포넌트 1개로 통합 완료 → [1,2]:5, [2,3]:8 확인 없이 4 반환",
      },
    ],
    signature: {
      java: "int solve(int n, int[][] costs)",
      python: "def solve(n: int, costs: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "n: 섬의 개수 (1 ≤ n ≤ 100)",
        "costs: [섬A, 섬B, 건설비용] 간선 배열 (길이 ≤ n(n-1)/2)",
      ],
      output: "모든 섬을 연결하는 데 드는 최소 비용",
    },
    constraints: [
      {
        label: "섬의 개수 n",
        value: "1 ≤ n ≤ 100",
        implication: "최대 간선 수 E ≤ 4,950으로 Kruskal/Prim 모두 수 밀리초 내 통과. 단 n=1, costs=[] 경계 처리 필수",
      },
      {
        label: "연결성 보장",
        value: "항상 모든 섬 연결 가능",
        implication: "Kruskal은 간선 n-1개 선택 시 조기 종료 가능(비연결 그래프라면 picked == n-1 체크 필요)",
      },
      {
        label: "가중치",
        value: "양의 정수 또는 0",
        implication: "음수 가중치가 있어도 MST(Kruskal/Prim)는 최단경로(Dijkstra)와 달리 정상 동작",
      },
    ],
    complexityDeduction: {
      headline: "목표 시간복잡도: O(E log E) (Kruskal) / O(E log V) (Prim)",
      rationale: [
        "간선 가중치를 오름차순으로 정렬하는 데 O(E log E)가 소요되며, 경로 압축 + 랭크 합치기(Union by Rank)를 적용한 Union-Find는 간선당 거의 상수 시간 O(α(V))입니다.",
        "정점 n=100, 완전 그래프 E=4,950에서 Kruskal은 인접 리스트 할당 없이 간선 배열 정렬만으로 끝나므로 Prim 힙 연산보다 오버헤드가 작습니다.",
      ],
    },
    edgeCases: [
      "n = 1, costs = []: 다리를 놓을 필요가 없으므로 0 반환 (Prim에서 adj[0] 접근 전 n<=1 조기 반환 안전)",
      "동일 가중치 간선 다수: 사이클을 형성하는 동일 가중치 간선은 Union-Find가 find(u) == find(v)로 건너뛰어야 함",
      "분리된 컴포넌트 후 브릿지 병합: (0-1)과 (2-3-4)가 각각 연결된 뒤 비싼 브릿지로 합쳐지는 경우 MST 불변식 확인",
      "호출자 배열 변형: Kruskal의 Arrays.sort(costs, ...)는 입력 2차원 배열 순서를 바꿈",
    ],
    examples: [
      {
        label: "예시 1 (최소 경계 n=1)",
        input: "n = 1, costs = []",
        output: "0",
        note: "0개 간선으로 이미 연결 상태",
      },
      {
        label: "예시 2 (분리 컴포넌트 병합)",
        input: "n = 5, costs = [[0,1,1],[2,3,1],[3,4,2],[0,2,10],[1,4,5]]",
        output: "9",
        note: "비용 1,1,2 선택 후 마지막 연결 간선으로 10 대신 5 선택",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-prim-matrix",
      stepLabel: "Approach 1 · Baseline",
      title: "인접 행렬 기반 Prim O(V²)",
      verdict: "baseline",
      timeComplexity: "O(V²)",
      spaceComplexity: "O(V²)",
      summary:
        "트리에서 각 정점까지의 최소 간선 비용 배열 `minEdge[v]`를 유지하며 매 스텝 최소 비용 정점을 선형 탐색으로 뽑습니다.",
      interviewScript:
        "정점 수가 100 이하이고 완전 그래프에 가까울 때는 우선순위 큐 없이 V×V 인접 행렬로 Prim을 짜도 O(V²)=10,000 연산으로 충분히 빠릅니다. 다만 그래프가 희소해지거나 V가 10,000 이상으로 커지면 인접 리스트+힙 Prim 또는 Kruskal로 전환해야 합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "V ≥ 10,000 희소 그래프에서는 O(V²) 행렬 공간과 선형 스캔이 병목.",
        },
        {
          cue: "전환 아이디어",
          text: "간선 리스트가 이미 주어졌으므로 인접 행렬 대신 Kruskal 또는 힙 Prim 사용.",
        },
        {
          cue: "복잡도 근거",
          text: "O(V²) 시간·공간 · E ≈ V² 초밀집 소규모 그래프에서만 적합.",
        },
      ],
      pros: ["밀집 힙 생략: E ≈ V² 밀집 그래프에서 우선순위 큐 오버헤드 없이 O(V²)"],
      cons: ["희소·대규모 비효율: 정점이 늘고 간선이 적을수록 O(V²) 스캔·공간 낭비"],
      snippetLang: "python",
      snippetCode: `# min_edge[v]를 V번 선형 스캔해 방문하지 않은 최소 비용 정점 선택`,
    },
    {
      id: "approach-2-prim-heap",
      stepLabel: "Approach 2 · 1차 개선",
      title: "우선순위 큐 기반 Prim O(E log V)",
      verdict: "improved",
      timeComplexity: "O(E log V)",
      spaceComplexity: "O(V + E)",
      summary:
        "0번 섬에서 시작해 인접 간선을 최소 힙에 넣고, 아직 트리에 포함되지 않은 가장 저렴한 섬을 반복 확장합니다.",
      interviewScript:
        "인접 리스트와 PriorityQueue를 이용한 Prim 알고리즘입니다. 간선이 입력으로 이미 리스트 형태(`costs`)로 주어졌기 때문에 인접 리스트를 새로 구축하는 비용과 힙 삽입 비용이 추가로 듭니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "간선 목록 입력을 인접 리스트로 변환하고 힙 노드를 할당하는 부하 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "입력 간선 배열을 그대로 정렬해 Union-Find로 합치는 Kruskal로 전환.",
        },
        {
          cue: "복잡도 근거",
          text: "O(E log V) · Kruskal 대비 Java 1.92x(1.29 ms), Python 2.86x(1.21 ms) 느림.",
        },
      ],
      pros: ["정점 기준 확장: 간선 전체 정렬 없이 0번 정점부터 직관적 확장"],
      cons: ["할당 오버헤드: 인접 리스트·힙 노드 생성으로 Kruskal 대비 1.92~2.86x 느림"],
      snippetLang: "java",
      snippetCode: `PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
pq.offer(new int[]{0, 0});
while (!pq.isEmpty() && count < n) {
    int[] cur = pq.poll();
    if (visited[cur[1]]) continue;
    visited[cur[1]] = true;
    total += cur[0];
    count++;
    for (int[] nxt : adj[cur[1]]) if (!visited[nxt[1]]) pq.offer(nxt);
}`,
    },
    {
      id: "approach-3-kruskal",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "Kruskal + Union-Find (경로 압축 & 랭크)",
      verdict: "optimal",
      timeComplexity: "O(E log E)",
      spaceComplexity: "O(V) (입력 정렬 제외)",
      summary:
        "간선 배열 `costs`를 비용 오름차순으로 정렬한 뒤, Union-Find로 서로 다른 집합에 속한 두 섬을 잇는 간선만 선택하며 `n - 1`개가 채워지면 즉시 종료합니다.",
      interviewScript:
        "입력 자체가 간선 리스트 `[u, v, cost]` 형태이므로 인접 리스트를 다시 만들지 않고 Kruskal을 쓰는 것이 가장 깔끔합니다. 경로 압축(halving)과 union-by-rank를 적용한 Union-Find로 사이클을 O(α(V))에 판별하고, 간선을 n-1개 고르면 즉시 break하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Arrays.sort(costs)가 입력 2차원 배열 순서를 in-place로 변경함.",
        },
        {
          cue: "전환 아이디어",
          text: "비용 정렬 후 Path-Halving + Union-by-Rank로 n-1개 선택 시 조기 종료.",
        },
        {
          cue: "복잡도 근거",
          text: "O(E log E) · Java 0.6733 ms(Prim 1.92x↑), Python 0.4218 ms(2.86x↑) 최고.",
        },
      ],
      pros: [
        "인접 리스트 생략: 간선 배열만 정렬해 Java 0.6733 ms, Python 0.4218 ms 최고속",
        "조기 종료 가능: 간선 n-1개 선택 즉시 break해 불필요한 스캔 생략",
      ],
      cons: ["원본 변형 주의: Arrays.sort가 호출자 costs 순서를 바꾸므로 불변 시 복사 필요"],
      snippetLang: "java",
      snippetCode: `Arrays.sort(costs, Comparator.comparingInt(a -> a[2]));
int total = 0, picked = 0;
for (int[] e : costs) {
    if (union(parent, rank, e[0], e[1])) {
        total += e[2];
        if (++picked == n - 1) break;
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-kruskal",
      language: "java",
      approachId: "approach-3-kruskal",
      label: "Approach 3 · Kruskal + Union-Find (권장)",
      complexity: "O(E log E) time / O(V) space",
      notes: "반복문 기반 경로 압축(path halving)으로 재귀 스택 오버헤드를 없애고 n-1 간선 선택 시 즉시 종료합니다.",
      code: `import java.util.Arrays;
import java.util.Comparator;

public class Solution {
    private int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public int solve(int n, int[][] costs) {
        if (n <= 1) {
            return 0;
        }
        Arrays.sort(costs, Comparator.comparingInt(a -> a[2]));
        int[] parent = new int[n];
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
        int total = 0;
        int picked = 0;
        for (int[] edge : costs) {
            int ra = find(parent, edge[0]);
            int rb = find(parent, edge[1]);
            if (ra != rb) {
                if (rank[ra] < rank[rb]) {
                    int tmp = ra;
                    ra = rb;
                    rb = tmp;
                }
                parent[rb] = ra;
                if (rank[ra] == rank[rb]) {
                    rank[ra]++;
                }
                total += edge[2];
                if (++picked == n - 1) {
                    break;
                }
            }
        }
        return total;
    }
}`,
    },
    {
      id: "java-prim",
      language: "java",
      approachId: "approach-2-prim-heap",
      label: "Approach 2 · Prim (우선순위 큐)",
      complexity: "O(E log V) time / O(V + E) space",
      notes: "원본 costs 배열을 변형하지 않고 인접 리스트를 구성해 MST를 구합니다.",
      code: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;

public class Solution {
    @SuppressWarnings("unchecked")
    public int solvePrim(int n, int[][] costs) {
        if (n <= 1) {
            return 0;
        }
        List<int[]>[] adj = new ArrayList[n];
        for (int i = 0; i < n; i++) {
            adj[i] = new ArrayList<>();
        }
        for (int[] e : costs) {
            adj[e[0]].add(new int[]{e[2], e[1]});
            adj[e[1]].add(new int[]{e[2], e[0]});
        }
        boolean[] visited = new boolean[n];
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, 0});
        int total = 0;
        int count = 0;
        while (!pq.isEmpty() && count < n) {
            int[] cur = pq.poll();
            int w = cur[0], u = cur[1];
            if (visited[u]) continue;
            visited[u] = true;
            total += w;
            count++;
            for (int[] nxt : adj[u]) {
                if (!visited[nxt[1]]) {
                    pq.offer(nxt);
                }
            }
        }
        return total;
    }
}`,
    },
    {
      id: "python-kruskal",
      language: "python",
      approachId: "approach-3-kruskal",
      label: "Approach 3 · Kruskal + Union-Find (권장)",
      complexity: "O(E log E) time / O(V + E) space",
      notes: "sorted()를 사용해 원본 costs 리스트를 보존하며 Python 실측 0.4218 ms를 기록했습니다.",
      code: `def solve(n: int, costs: list[list[int]]) -> int:
    if n <= 1:
        return 0
    parent = list(range(n))
    rank = [0] * n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a: int, b: int) -> bool:
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        if rank[ra] < rank[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        if rank[ra] == rank[rb]:
            rank[ra] += 1
        return True

    total = 0
    picked = 0
    for u, v, w in sorted(costs, key=lambda e: e[2]):
        if union(u, v):
            total += w
            picked += 1
            if picked == n - 1:
                break
    return total`,
    },
    {
      id: "python-prim",
      language: "python",
      approachId: "approach-2-prim-heap",
      label: "Approach 2 · Prim (heapq)",
      complexity: "O(E log V) time / O(V + E) space",
      notes: "인접 리스트와 heapq를 이용한 Prim 구현입니다.",
      code: `import heapq


def solve_prim(n: int, costs: list[list[int]]) -> int:
    if n <= 1:
        return 0
    adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]
    for u, v, w in costs:
        adj[u].append((w, v))
        adj[v].append((w, u))
    visited = [False] * n
    pq = [(0, 0)]
    total = 0
    count = 0
    while pq and count < n:
        w, u = heapq.heappop(pq)
        if visited[u]:
            continue
        visited[u] = True
        total += w
        count += 1
        for nw, v in adj[u]:
            if not visited[v]:
                heapq.heappush(pq, (nw, v))
    return total`,
    },
  ],
  dryRun: {
    title: "Kruskal + Union-Find 간선 선택 추적 (Dry-Run)",
    inputDescription: "n = 4, costs = [[0,1,1],[0,2,2],[1,2,5],[1,3,1],[2,3,8]]",
    expectedOutput: "4",
    steps: [
      { step: 1, phase: "정렬", action: "비용 오름차순 정렬", state: "[0,1,1], [1,3,1], [0,2,2], [1,2,5], [2,3,8]", note: "총 5간선" },
      { step: 2, phase: "간선 1", action: "[0, 1, 1] → union(0, 1) 성공", state: "total=1, picked=1, 집합:{0,1},{2},{3}", note: "채택" },
      { step: 3, phase: "간선 2", action: "[1, 3, 1] → union(1, 3) 성공", state: "total=2, picked=2, 집합:{0,1,3},{2}", note: "채택" },
      { step: 4, phase: "간선 3", action: "[0, 2, 2] → union(0, 2) 성공", state: "total=4, picked=3 == n-1", note: "조기 종료!" },
    ],
    resultSummary: "정렬된 상위 3개 간선만으로 사이클 없이 4개 섬을 모두 연결(총비용 4)하고 즉시 종료했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100,
      nCompletion: 4950,
      nameLength: 0,
      uniqueNames: 100,
      duplicateEntries: 0,
      missingName: "E=4,950 (완전 그래프)",
      description:
        "최대 정점 n=100 완전 그래프(4,950개 간선, 결정론적 가중치 1~100)와 n=1 경계, 동일 가중치 사이클, 분리 컴포넌트 병합 등 6개 케이스를 20회 반복 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "4", status: "PASS", note: "기본 4개 섬 MST" },
          { caseName: "case2_min_n1", n: 1, expected: "0", status: "PASS", note: "최소 경계 n=1, 간선 0개" },
          { caseName: "case3_line_n2", n: 2, expected: "7", status: "PASS", note: "섬 2개 단일 다리" },
          { caseName: "case4_equal_weights", n: 4, expected: "9", status: "PASS", note: "동일 가중치 다수 사이클" },
          { caseName: "case5_delayed_merge", n: 5, expected: "9", status: "PASS", note: "분리 컴포넌트 후 브릿지 병합" },
          { caseName: "case6_max_n100_dense", n: 100, expected: "153", status: "PASS", note: "최대 정점 n=100, 완전 그래프 4,950간선" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_prim",
            label: "Approach 2 · Prim (우선순위 큐)",
            complexity: "O(E log V)",
            runs: 20,
            meanMs: 1.3242,
            medianMs: 1.2938,
            minMs: 1.251,
            p95Ms: 1.7207,
            maxMs: 1.7207,
            ratioVsBest: "1.92x",
          },
          {
            approachKey: "approach3_kruskal",
            label: "Approach 3 · Kruskal (Union-Find)",
            complexity: "O(E log E)",
            runs: 20,
            meanMs: 1.192,
            medianMs: 0.6733,
            minMs: 0.5925,
            p95Ms: 4.611,
            maxMs: 4.611,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서 Kruskal(0.6733 ms)이 인접 리스트+힙 할당이 있는 Prim(1.2938 ms)보다 약 1.92배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "4", status: "PASS", note: "기본 4개 섬 MST" },
          { caseName: "case2_min_n1", n: 1, expected: "0", status: "PASS", note: "최소 경계 n=1, 간선 0개" },
          { caseName: "case3_line_n2", n: 2, expected: "7", status: "PASS", note: "섬 2개 단일 다리" },
          { caseName: "case4_equal_weights", n: 4, expected: "9", status: "PASS", note: "동일 가중치 다수 사이클" },
          { caseName: "case5_delayed_merge", n: 5, expected: "9", status: "PASS", note: "분리 컴포넌트 후 브릿지 병합" },
          { caseName: "case6_max_n100_dense", n: 100, expected: "153", status: "PASS", note: "최대 정점 n=100, 완전 그래프 4,950간선" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_prim",
            label: "Approach 2 · Prim (우선순위 큐)",
            complexity: "O(E log V)",
            runs: 20,
            meanMs: 1.2103,
            medianMs: 1.2074,
            minMs: 1.2012,
            p95Ms: 1.2333,
            maxMs: 1.2333,
            ratioVsBest: "2.86x",
          },
          {
            approachKey: "approach3_kruskal",
            label: "Approach 3 · Kruskal (Union-Find)",
            complexity: "O(E log E)",
            runs: 20,
            meanMs: 0.4236,
            medianMs: 0.4218,
            minMs: 0.4193,
            p95Ms: 0.4476,
            maxMs: 0.4476,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 C 레벨 Timsort 기반 Kruskal(0.4218 ms)이 heapq Prim(1.2074 ms)보다 2.86배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "n=100 완전 그래프(E=4,950)에서 간선 정렬이 매우 짧게 끝나고, n-1=99개 간선만 선택하면 조기 종료되므로 Kruskal이 Prim보다 유리했습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-kruskal-vs-prim",
      title: "실무에서 Kruskal과 Prim 중 어떤 기준으로 선택하나요?",
      interviewerQuestion:
        "어떤 그래프 조건에서 Prim이 Kruskal보다 유리해지나요? 시간·공간 관점에서 설명해 보세요.",
      intent: "희소/밀집 그래프 및 입력 형태에 따른 알고리즘 선택 기준 평가",
      keyPoints: [
        "희소 그래프(E ≈ V) & 간선 목록 입력: Kruskal O(E log E)가 인접 리스트 구성 없이 간결하고 빠름",
        "초밀집 그래프(E ≈ V²), 특히 좌표간 거리 계산처럼 간선이 암묵적으로 존재할 때: 힙 없는 O(V²) Prim이 모든 V² 간선을 저장·정렬하는 Kruskal보다 메모리·시간 모두 압도적",
        "이미 일부 간선이 필수 연결(고정 도로)로 주어졌을 때: Kruskal에서 사전 union으로 바로 확장 가능",
      ],
      answerScript:
        "간선 목록이 주어지는 희소 그래프에서는 인접 리스트나 힙 할당 없이 정렬만 하는 Kruskal이 가장 효율적입니다. 반면 평면 좌표 거리처럼 E=V²인 초밀집 그래프에서는 E개 간선을 모두 저장해 정렬하는 Kruskal보다 `O(V)` 공간만으로 동작하는 `O(V²)` Prim이 메모리·시간 모두 압도적으로 유리합니다.",
      tradeoffNote: "이미 일부 도로가 건설된 상태라면 Kruskal의 Union-Find에 사전 `union`만 적용해 몇 줄 만에 확장할 수 있습니다.",
    },
    {
      id: "fu-2-second-best-mst",
      title: "최소 신장 트리가 유일한지, 또는 두 번째로 작은 MST를 구하려면?",
      interviewerQuestion:
        "가중치가 같은 간선이 있을 때 MST 비용이 아니라 트리 구성이 유일한지 판별하거나 차선 MST(Second-Best MST)를 어떻게 구할까요?",
      intent: "MST의 사이클 성질(Cycle Property)에 대한 심화 이해 확인",
      keyPoints: [
        "유일성 판별: Kruskal에서 동일 가중치 간선 묶음을 처리할 때, union 전에 선택 가능한 후보가 2개 이상인데 사이클이 생기는 쌍이 있다면 대체 가능 MST 존재 가능",
        "차선 MST: MST에 포함되지 않은 간선 (u, v, w) 하나를 추가하면 u-v 경로에 사이클이 생기며, 그 경로상 최대 가중치 간선 w_max를 제거한 비용 차이 (w - w_max)의 최솟값을 찾음",
      ],
      answerScript:
        "MST의 사이클 성질을 이용해, 비트리 간선 `(u, v, w)`를 하나 넣었을 때 생기는 u~v 경로상 최대 간선 `w_max`를 제거하는 비용 차이 `w - w_max`의 최솟값으로 차선 MST를 구합니다. `w - w_max == 0`인 비트리 간선이 존재하면 MST가 유일하지 않음을 판별할 수 있습니다.",
      tradeoffNote: "n ≤ 100 소규모라면 MST 간선을 1개씩 빼고 Kruskal을 재실행하는 O(V·E) 구현도 간단하고 실용적입니다.",
    },
    {
      id: "fu-3-preinstalled-edges-and-disconnected",
      title: "이미 연결된 섬들이 주어지거나 전체 연결이 불가능한 경우",
      interviewerQuestion:
        "일부 다리가 이미 건설되어 있는 상태에서 시작하거나, 간선이 부족해 모든 섬을 연결할 수 없는 경우(-1 반환)에는 코드를 어떻게 보완하나요?",
      intent: "Union-Find 초기 컴포넌트 상태 관리 및 조기 종료 조건 점검",
      keyPoints: [
        "이미 건설된 간선 `(u, v)`들을 정렬·루프 시작 전에 먼저 `union(u, v)` 처리하고 성공 시 `components--`만 감소(비용 0)",
        "Kruskal 종료 후 `components !== 1` (또는 선택된 신규 간선 + 기존 병합 수 < `n - 1`)이면 비연결 그래프이므로 `-1` 반환",
        "이미 `components === 1`이면 정렬된 간선 루프를 즉시 `break`해 불필요한 탐색 생략",
      ],
      answerScript:
        "Union-Find에서 `components = n`으로 시작해 기존 간선들을 먼저 `union`으로 병합하고, 나머지 후보 간선을 비용 순 정렬해 Kruskal을 진행합니다. `components == 1`이 되면 즉시 종료하고, 모든 간선 소진 후에도 `components > 1`이면 연결 불가이므로 `-1`을 반환합니다.",
      tradeoffNote: "Prim에서 비연결을 판별할 때는 루프 종료 시 방문 정점 수 `count < n` 여부로 `-1`을 반환합니다.",
    },
  ],
};
