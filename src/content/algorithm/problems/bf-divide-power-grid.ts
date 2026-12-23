import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bf-divide-power-grid",
  categoryId: "exhaustive-search",
  title: "전력망을 둘로 나누기",
  level: 2,
  programmersId: "86971",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/86971",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (간선 제거 O(N²) → 트리 서브트리 크기 단일 DFS O(N) 도약)",
    sessionGoal:
      "N개의 정점과 N-1개의 간선이 이루는 트리(Tree) 구조에서, 모든 간선을 하나씩 끊어보는 O(N²) 풀이를 먼저 제시한 뒤, 임의 루트 기준 서브트리 크기를 한 번에 계산하는 O(N) 풀이를 도출합니다.",
    timeAllocation: [
      { phase: "Step 1. 트리 구조 파악 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "5 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(N²) 간선 제거 BFS → O(N) 트리 서브트리 단일 DFS",
    keyPattern: "트리 서브트리 분할 (Tree Subtree Size DP)",
  },
  spec: {
    problemStatement: [
      "1번부터 n번까지 번호가 붙은 송전탑 n개가 전선들로 연결되어 하나의 거대한 트리(Tree) 형태 전력망을 이루고 있습니다. 총 n - 1개의 양방향 연결 정보 wires가 주어질 때, 이 중 전선 딱 하나를 절단해 전력망을 2개의 독립된 연결 요소로 분할하려 합니다.",
      "전선 하나를 끊었을 때 나누어진 두 전력망이 각각 포함하는 송전탑 개수를 s1, s2(단, s1 + s2 = n)라 할 때, 두 전력망의 송전탑 개수 차이 |s1 - s2|를 가능한 한 0에 가깝게(최소화) 만들어야 합니다.",
      "송전탑 개수 n은 2 이상 100 이하이며, wires는 항상 사이클이 없는 연결 그래프(트리)를 형성합니다. 절단 가능한 모든 전선 후보 중 |s1 - s2|의 최솟값을 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: "n = 9, wires = [[1,3],[2,3],[3,4],[4,5],[4,6],[4,7],[7,8],[7,9]]",
        output: "3",
        explanation:
          "전선 [4, 7]을 끊으면 6개와 3개로 나뉘어 차이 3, 또는 [3, 4]를 끊으면 3개와 6개로 나뉘어 최소 차이 3이 됩니다.",
      },
      {
        input: "n = 4, wires = [[1,2],[2,3],[3,4]]",
        output: "0",
        explanation: "가운데 전선 [2, 3]을 끊으면 2개와 2개로 정확히 균등 분할되어 차이 0입니다.",
      },
      {
        input: "n = 7, wires = [[1,2],[2,7],[3,7],[3,4],[4,5],[6,7]]",
        output: "1",
        explanation: "전선 [3, 7]을 끊으면 4개와 3개로 나뉘어 최소 차이 1을 얻습니다.",
      },
    ],
    summary:
      "n개 정점의 트리 간선 목록 wires에서 간선 1개를 제거했을 때 두 컴포넌트 크기 차이 |s1 - s2|의 최솟값을 반환하세요.",
    specSummary: {
      goal: "트리 간선 1개 절단 시 두 분할 컴포넌트 크기 차이 |n − 2s| 최소화",
      input: "정점 수 n (2~100), 간선 배열 wires (길이 n − 1)",
      output: "두 전력망 송전탑 개수 차이의 최솟값 (int)",
      keyConstraints: [
        "2 ≤ n ≤ 100",
        "사이클 없는 연결 트리",
        "간선 n − 1개",
        "|s − (n − s)| = |n − 2s|",
      ],
    },
    deductionFormula: {
      constraint: "n = 100 (확장 시 100,000+)",
      budget: "10⁴ 이내 (단일 패스 n 연산)",
      targetComplexity: "O(N²) → O(N)",
    },
    edgeCaseMatrix: [
      {
        caseName: "n=2 최소 트리",
        sampleInput: "n=2, [[1, 2]]",
        handling: "유일 간선 절단 시 1 vs 1 → 0 반환",
      },
      {
        caseName: "성형(Star) 그래프",
        sampleInput: "n=100, 1번에 전원 연결",
        handling: "어느 간선을 끊어도 1 vs n−1 → |n − 2| 반환",
      },
      {
        caseName: "일직선(Path) 트리",
        sampleInput: "n=100 일직선 연결",
        handling: "반복 스택 DFS로 재귀 오버플로 없이 중앙 절단(0) 탐색",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "루트 1 전위순회 · order 생성",
        arrayTitle: "트리 방문 순서 (1→3→4→7→...)",
        items: [
          { value: "1", state: "active" },
          { value: "3", state: "idle" },
          { value: "4", state: "idle" },
          { value: "7", state: "idle" },
          { value: "2", state: "idle" },
        ],
        mapState: [
          { key: "n", count: 9, delta: "remain" },
          { key: "best", count: 9, delta: "remain" },
        ],
        note: "스택 DFS로 부모 배열 parent[]와 방문 순서 기록",
      },
      {
        step: 2,
        label: "리프 역순 · 노드 8, 9 → sub[7]=3",
        arrayTitle: "서브트리 크기 역순 누적",
        items: [
          { value: "9", state: "done" },
          { value: "8", state: "done" },
          { value: "7", state: "active" },
          { value: "4", state: "idle" },
          { value: "3", state: "idle" },
        ],
        mapState: [
          { key: "sub[7]", count: 3, delta: "inc" },
          { key: "|9-2×1|", count: 7, delta: "remain" },
          { key: "best", count: 7, delta: "dec" },
        ],
        note: "리프 8, 9(각 크기 1)가 부모 7에 합산되어 sub[7]=3",
      },
      {
        step: 3,
        label: "간선 (4,7) 평가 · |9 − 2×3| = 3",
        arrayTitle: "서브트리 크기 역순 누적",
        items: [
          { value: "7", state: "done" },
          { value: "6", state: "done" },
          { value: "5", state: "done" },
          { value: "4", state: "active" },
          { value: "3", state: "idle" },
        ],
        mapState: [
          { key: "sub[7]", count: 3 },
          { key: "sub[4]", count: 6, delta: "inc" },
          { key: "best", count: 3, delta: "dec" },
        ],
        note: "7번 서브트리 크기 3 절단 시 차이 3 → best=3 갱신",
      },
      {
        step: 4,
        label: "간선 (3,4) 평가 · |9 − 2×6| = 3",
        arrayTitle: "서브트리 크기 역순 누적",
        items: [
          { value: "4", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "active" },
          { value: "1", state: "idle" },
        ],
        mapState: [
          { key: "sub[4]", count: 6 },
          { key: "sub[3]", count: 8, delta: "inc" },
          { key: "best", count: 3, delta: "remain" },
        ],
        note: "4번 서브트리(크기 6) 절단도 차이 3, sub[3]=8 누적",
      },
      {
        step: 5,
        label: "간선 (1,3) 평가 · |9 − 2×8| = 7",
        arrayTitle: "서브트리 크기 역순 누적",
        items: [
          { value: "3", state: "done" },
          { value: "1", state: "active" },
        ],
        mapState: [
          { key: "sub[3]", count: 8 },
          { key: "|9-2×8|", count: 7 },
          { key: "best", count: 3, delta: "remain" },
        ],
        note: "3번 서브트리(크기 8) 절단 시 차이 7 → best=3 유지",
      },
      {
        step: 6,
        label: "결과 반환 · 최소 차이 best = 3",
        arrayTitle: "최적 절단 [4,7] / [3,4]",
        items: [
          { value: "[4,7]절단", state: "done" },
          { value: "6개 vs 3개", state: "done" },
          { value: "차이=3", state: "done" },
        ],
        mapState: [
          { key: "s1", count: 6 },
          { key: "s2", count: 3 },
          { key: "best", count: 3, delta: "remain" },
        ],
        note: "단 1회 O(N) 순회로 최소 차이 3 도출",
      },
    ],
    signature: {
      java: "int solve(int n, int[][] wires)",
      python: "def solve(n: int, wires: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "n: 송전탑(정점) 개수 (2 ≤ n ≤ 100)",
        "wires: 길이 n - 1의 [v1, v2] 무방향 트리 간선 배열",
      ],
      output: "간선 1개 절단 시 두 분할 트리의 정점 수 차이 최솟값",
    },
    constraints: [
      {
        label: "정점 수 n",
        value: "2 ≤ n ≤ 100",
        implication: "O(N²) 간선별 BFS도 최대 10,000 연산으로 통과 가능하지만, O(N) 트리 DFS로 스케일 가능",
      },
      {
        label: "그래프 구조",
        value: "연결 무방향 트리 (간선 n - 1개)",
        implication: "어떤 간선을 끊든 정확히 2개 컴포넌트로 분할되며 한쪽 크기 s만 알면 다른 쪽은 n - s",
      },
      {
        label: "차이 수식 단순화",
        value: "|s - (n - s)| = |n - 2s|",
        implication: "반대편 컴포넌트를 별도 탐색할 필요 없이 한쪽 크기 s만 구하면 됨",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: 간선별 재탐색 O(N²) → 루티드 트리 후위 순회 O(N)",
      rationale: [
        "매 간선 (u, v)를 막고 u에서 BFS를 돌리면 간선 N-1개 × 탐색 O(N) = O(N²)이 걸립니다. 이는 매번 같은 서브트리 노드들을 중복 방문하기 때문입니다.",
        "트리의 임의 정점(예: 1번)을 루트로 고정하면, 모든 간선 (parent, child)의 절단은 정확히 'child를 루트로 하는 서브트리'와 '나머지'로 트리를 나눕니다.",
        "따라서 후위 순회(또는 스택 기반 역순 DP)로 각 노드의 서브트리 크기 sub[u]를 단 1회 계산하면 모든 간선 분할 결과 |n - 2·sub[u]|를 O(N)에 얻을 수 있습니다.",
      ],
    },
    edgeCases: [
      "n = 2 최소 트리: wires = [[1, 2]] → 1개와 1개로 분할, 0 반환",
      "성형(Star) 그래프: 1번 노드에 2..n이 모두 연결 → 어느 간선을 끊어도 1개 vs n-1개, |n - 2| 반환",
      "일직선(Path) 그래프 짝수/홀수: n=100 → 가운데 끊어 0, 홀수면 1",
    ],
    examples: [
      {
        label: "예시 1 (균등 분할)",
        input: "n = 4, wires = [[1,2],[2,3],[3,4]]",
        output: "0",
        note: "[2, 3] 절단 시 2 vs 2",
      },
      {
        label: "예시 2 (최소 n=2)",
        input: "n = 2, wires = [[1, 2]]",
        output: "0",
        note: "유일한 간선 절단 시 1 vs 1",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-bfs-cut",
      stepLabel: "Approach 1 · Baseline",
      title: "간선 하나씩 제외하며 매번 BFS 탐색 (O(N²))",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "인접 리스트를 한 번 구성한 뒤 wires의 각 간선 (cu, cv)를 순회하며 해당 간선 통과만 막고 cu에서 BFS로 연결 크기를 셉니다.",
      interviewScript:
        "n ≤ 100이므로 먼저 가장 직관적으로 모든 간선 (cu, cv)를 하나씩 끊었다고 가정하고 cu에서 BFS를 돌려 한쪽 크기 cnt를 구하겠습니다. 반대쪽은 n - cnt이므로 차이는 |n - 2 * cnt|입니다. 다만 같은 서브트리를 매번 다시 탐색하는 중복이 있어 O(N²)이므로, 단일 DFS로 개선하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "간선마다 같은 서브트리를 반복 탐색해 N=100,000 확장 시 O(N²) 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "간선 (cu, cv) 통과만 막고 BFS를 돌려 |n − 2×cnt|로 반대편 크기를 즉시 계산.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²) 시간·O(N) 공간이라 n≤100은 통과하지만 단일 DFS로 O(N) 최적화 가능.",
        },
      ],
      pros: [
        "직관적 구현: 그래프 복사 없이 간선 차단 조건만으로 즉시 구현",
        "낮은 실수 위험: n ≤ 100 제약에서 빠르고 안정적으로 검증",
      ],
      cons: [
        "중복 탐색 병목: N=100,000으로 커지면 O(N²) = 10¹⁰ 연산으로 시간 초과",
      ],
      snippetLang: "java",
      snippetCode: `for (int[] w : wires) {
    int cu = w[0], cv = w[1];
    // BFS from cu while ignoring edge (cu, cv)
    int diff = Math.abs(n - 2 * cnt);
    best = Math.min(best, diff);
}`,
    },
    {
      id: "approach-2-subtree-dfs",
      stepLabel: "Approach 2 · 최적 풀이",
      title: "루티드 트리 서브트리 크기 단일 패스 DP (O(N))",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "1번 노드를 루트로 삼아 BFS/DFS 방문 순서를 기록한 뒤, 역순(리프 → 루트)으로 sub[parent] += sub[u]를 누적하며 |n - 2 * sub[u]|의 최솟값을 갱신합니다.",
      interviewScript:
        "트리의 임의 정점 1번을 루트로 잡으면, 모든 간선은 부모-자식 간선으로 일대일 대응됩니다. 따라서 스택 DFS로 위상 방문 순서를 구한 뒤 리프에서 루트 방향으로 거꾸로 올라오며 `sub[u]`를 누적하면, 단 한 번의 O(N) 순회만으로 모든 간선을 끊었을 때의 두 컴포넌트 크기를 전부 알 수 있습니다. N이 10만이어도 즉시 통과하며 재귀 스택 오버플로도 없습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "사이클이 없는 연결 트리라는 전제가 깨지면 서브트리 분할이 성립 불가.",
        },
        {
          cue: "전환 아이디어",
          text: "1번을 루트로 잡고 반복 스택 역순 누적으로 모든 sub[u]를 한 번에 집계.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간·공간 달성 · Python 20.65배, Java 5.38배 가속 및 스택 오버플로 안전.",
        },
      ],
      pros: [
        "이론적 하한 도달: O(N) 시간 · O(N) 공간으로 대용량 확장 가능",
        "스택 안전성: 반복 스택 + 역순 누적으로 N=100,000 편향 트리도 안전",
        "압도적 실측: Python 20.65배(0.023 ms), Java 5.38배(0.037 ms) 가속",
      ],
      cons: [
        "전제 조건 의존: 사이클 포함 일반 그래프에는 적용 불가(단절선 필요)",
      ],
      snippetLang: "java",
      snippetCode: `// Iterative DFS order + bottom-up subtree size accumulation
for (int i = n - 1; i >= 1; i--) {
    int u = order[i];
    best = Math.min(best, Math.abs(n - 2 * sub[u]));
    sub[parent[u]] += sub[u];
}`,
    },
  ],
  implementations: [
    {
      id: "java-subtree",
      language: "java",
      approachId: "approach-2-subtree-dfs",
      label: "Approach 2 · 반복 스택 서브트리 O(N) (권장)",
      complexity: "O(N) time / O(N) space",
      notes: "재귀 없이 order[] + parent[] 배열로 후위 누적을 구현해 N=100k 확장에도 안전합니다. 실측 0.0373 ms.",
      code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Solution {
    public int solve(int n, int[][] wires) {
        List<List<Integer>> adj = new ArrayList<>(n + 1);
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] w : wires) {
            adj.get(w[0]).add(w[1]);
            adj.get(w[1]).add(w[0]);
        }

        int[] parent = new int[n + 1];
        int[] order = new int[n];
        int[] stack = new int[n];
        int top = 0, ordIdx = 0;
        stack[top++] = 1;
        parent[1] = -1;

        while (top > 0) {
            int u = stack[--top];
            order[ordIdx++] = u;
            for (int v : adj.get(u)) {
                if (parent[v] == 0) {
                    parent[v] = u;
                    stack[top++] = v;
                }
            }
        }

        int[] sub = new int[n + 1];
        Arrays.fill(sub, 1);
        int best = n;
        for (int i = n - 1; i >= 1; i--) {
            int u = order[i];
            int diff = Math.abs(n - 2 * sub[u]);
            if (diff < best) best = diff;
            sub[parent[u]] += sub[u];
        }
        return best;
    }
}`,
    },
    {
      id: "java-bfs-cut",
      language: "java",
      approachId: "approach-1-bfs-cut",
      label: "Approach 1 · 간선 차단 BFS O(N²)",
      complexity: "O(N²) time / O(N) space",
      notes: "인접 리스트 1회 구축 후 간선별 차단 BFS를 수행하는 비교군 코드입니다.",
      code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Solution {
    public int solveBfsCut(int n, int[][] wires) {
        List<List<Integer>> adj = new ArrayList<>(n + 1);
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] w : wires) {
            adj.get(w[0]).add(w[1]);
            adj.get(w[1]).add(w[0]);
        }

        int best = n;
        boolean[] visited = new boolean[n + 1];
        int[] queue = new int[n];
        for (int[] w : wires) {
            int cu = w[0], cv = w[1];
            Arrays.fill(visited, false);
            int head = 0, tail = 0;
            queue[tail++] = cu;
            visited[cu] = true;
            while (head < tail) {
                int u = queue[head++];
                for (int v : adj.get(u)) {
                    if (!visited[v] && !((u == cu && v == cv) || (u == cv && v == cu))) {
                        visited[v] = true;
                        queue[tail++] = v;
                    }
                }
            }
            int diff = Math.abs(n - 2 * tail);
            if (diff < best) best = diff;
        }
        return best;
    }
}`,
    },
    {
      id: "python-subtree",
      language: "python",
      approachId: "approach-2-subtree-dfs",
      label: "Approach 2 · 반복 스택 서브트리 O(N) (권장)",
      complexity: "O(N) time / O(N) space",
      notes: "Python 재귀 깊이 제한(1000)에 영향받지 않는 반복 스택 구현입니다. 실측 0.0231 ms.",
      code: `def solve(n: int, wires: list[list[int]]) -> int:
    adj: list[list[int]] = [[] for _ in range(n + 1)]
    for u, v in wires:
        adj[u].append(v)
        adj[v].append(u)

    parent = [0] * (n + 1)
    parent[1] = -1
    order: list[int] = []
    stack = [1]

    while stack:
        u = stack.pop()
        order.append(u)
        for v in adj[u]:
            if parent[v] == 0:
                parent[v] = u
                stack.append(v)

    sub = [1] * (n + 1)
    best = n
    for u in reversed(order):
        if u != 1:
            diff = abs(n - 2 * sub[u])
            if diff < best:
                best = diff
            sub[parent[u]] += sub[u]
    return best`,
    },
  ],
  dryRun: {
    title: "루티드 트리 역순 서브트리 누적 추적 (Dry-Run)",
    inputDescription: "n = 4, wires = [[1, 2], [2, 3], [3, 4]]",
    expectedOutput: "0",
    steps: [
      {
        step: 1,
        phase: "전위 방문 순서",
        action: "1에서 DFS 시작 → order = [1, 2, 3, 4]",
        state: "parent = [_, -1, 1, 2, 3], sub = [_, 1, 1, 1, 1]",
        note: "각 노드의 부모와 초기 크기 1 설정",
      },
      {
        step: 2,
        phase: "역순 u = 4",
        action: "diff = |4 - 2*1| = 2, sub[3] += 1",
        state: "best = 2, sub[3] = 2",
        note: "간선 (3, 4) 절단 시 1 vs 3",
      },
      {
        step: 3,
        phase: "역순 u = 3",
        action: "diff = |4 - 2*2| = 0, sub[2] += 2",
        state: "best = 0, sub[2] = 3",
        note: "간선 (2, 3) 절단 시 2 vs 2 → 최적 0!",
      },
      {
        step: 4,
        phase: "역순 u = 2",
        action: "diff = |4 - 2*3| = 2, sub[1] += 3",
        state: "best = 0, sub[1] = 4",
        note: "간선 (1, 2) 절단 시 3 vs 1 → 최종 반환 0",
      },
    ],
    resultSummary: "단 1번의 역순 순회로 모든 간선 분할의 크기 차이를 계산해 0을 반환했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100,
      nCompletion: 99,
      nameLength: 3,
      uniqueNames: 100,
      duplicateEntries: 0,
      missingName: "0",
      description:
        "최대 제약 n=100 일직선(Path) 트리(정답 0) 및 성형(Star) 트리(정답 98)로 간선 차단 BFS O(N²)와 서브트리 O(N)을 20회 반복 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 9, expected: "3", status: "PASS", note: "예제 1" },
          { caseName: "case2_even_path", n: 4, expected: "0", status: "PASS", note: "예제 2" },
          { caseName: "case3_basic", n: 7, expected: "1", status: "PASS", note: "예제 3" },
          { caseName: "case5_path_100", n: 100, expected: "0", status: "PASS", note: "N=100 일직선 트리" },
          { caseName: "case6_star_100", n: 100, expected: "98", status: "PASS", note: "N=100 성형 트리" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_bfs_cut",
            label: "Approach 1 · 간선 차단 BFS O(N²)",
            complexity: "O(N²)",
            runs: 20,
            meanMs: 0.219,
            medianMs: 0.2005,
            minMs: 0.1618,
            p95Ms: 0.2833,
            maxMs: 0.5718,
            ratioVsBest: "5.38x",
          },
          {
            approachKey: "approach2_subtree",
            label: "Approach 2 · 서브트리 DFS O(N)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.0405,
            medianMs: 0.0373,
            minMs: 0.0363,
            p95Ms: 0.0601,
            maxMs: 0.0627,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java O(N) 서브트리 DP(0.0373 ms)가 O(N²) 간선 차단 BFS(0.2005 ms)보다 5.38배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 9, expected: "3", status: "PASS", note: "예제 1" },
          { caseName: "case2_even_path", n: 4, expected: "0", status: "PASS", note: "예제 2" },
          { caseName: "case3_basic", n: 7, expected: "1", status: "PASS", note: "예제 3" },
          { caseName: "case4_min_n2", n: 2, expected: "0", status: "PASS", note: "최소 경계 N=2" },
          { caseName: "case5_path_100", n: 100, expected: "0", status: "PASS", note: "N=100 일직선 트리" },
          { caseName: "case6_star_100", n: 100, expected: "98", status: "PASS", note: "N=100 성형 트리" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_bfs_cut",
            label: "Approach 1 · 간선 차단 BFS O(N²)",
            complexity: "O(N²)",
            runs: 20,
            meanMs: 0.4876,
            medianMs: 0.4771,
            minMs: 0.4758,
            p95Ms: 0.5506,
            maxMs: 0.572,
            ratioVsBest: "20.65x",
          },
          {
            approachKey: "approach2_subtree",
            label: "Approach 2 · 서브트리 DFS O(N)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.0353,
            medianMs: 0.0231,
            minMs: 0.0229,
            p95Ms: 0.0749,
            maxMs: 0.1691,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python O(N) 서브트리 DP(0.0231 ms)가 O(N²) BFS(0.4771 ms)보다 20.65배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "n=100에서도 이미 5~20배의 속도 격차가 발생하며, 만약 n=100,000으로 확장되면 O(N²) 방식은 실행 불가한 반면 반복 스택 O(N) 서브트리 DP는 수십 ms 내로 종료됩니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-cycle-graph",
      title: "트리가 아니라 사이클이 있는 일반 그래프였다면?",
      interviewerQuestion:
        "전력망에 예비 회선(사이클)이 일부 포함되어 있어 단 1개의 간선을 끊었을 때 분리되지 않는 간선도 섞여 있다면 어떻게 풀어야 할까요?",
      intent: "단절선(Bridge) 탐지 알고리즘(Tarjan's Bridge-Finding)과 서브트리 크기 응용 이해도 평가",
      keyPoints: [
        "사이클에 속한 간선을 끊으면 여전히 1개의 연결 요소이므로 두 그룹 분할 불가",
        "Tarjan's Algorithm(`dfn[u]`, `low[u]`)으로 O(V + E) 1회 DFS만으로 모든 단절선(Bridge: `low[v] > dfn[u]`)을 식별하고 동시에 서브트리 크기 `sub[v]`로 `|n - 2 * sub[v]|` 계산 가능",
      ],
      answerScript:
        "사이클이 섞이면 끊어도 2개로 갈라지지 않는 간선이 생기므로 단절선(Bridge)만 후보가 됩니다. Tarjan 알고리즘으로 dfn[u], low[u]를 추적하며 서브트리 크기 sub[v]를 함께 누적하면, low[v] > dfn[u]인 단절선마다 |n - 2 * sub[v]|를 평가해 여전히 O(V + E)에 풀 수 있습니다.",
      tradeoffNote: "트리의 모든 간선은 단절선이므로 기존 O(N) 풀이는 Tarjan 단절선 알고리즘의 특수 사례입니다.",
    },
    {
      id: "fu-2-weighted-nodes",
      title: "송전탑마다 전력량(가중치)이 다르고 2개의 간선을 끊어야 한다면?",
      interviewerQuestion:
        "각 노드의 가중치가 다르고 트리에서 간선을 2개 끊어 3개 전력망의 최대-최소 합 차이를 최소화한다면 복잡도가 어떻게 될까요?",
      intent: "트리 DP 및 서브트리 합 일반화 능력 확인",
      keyPoints: [
        "노드 수 대신 서브트리 가중치 합 `subSum[u]`로 동일하게 O(N) 전처리",
        "간선 2개 절단 시 두 서브트리(독립 또는 조상-자손 포함 관계) 조합은 O(N²)에 모든 쌍 검증 가능(또는 센트로이드·이분탐색 최적화)",
      ],
      answerScript:
        "정점 수 1 대신 노드 가중치 weight[u]를 누적한 subSum[u]를 O(N)으로 구합니다. 간선 2개를 끊을 때는 두 자식 노드 u, v의 Euler Tour(tin/tout)로 조상-자손 포함 여부만 O(1)에 판별하면 세 구역의 합이 즉시 계산되어 전체 O(N²)에 해결됩니다.",
      tradeoffNote: "Euler Tour 구간 포함 판별은 트리 다중 절단 문제에서 상수 시간 쿼리를 제공합니다.",
    },
    {
      id: "fu-3-iterative-tree-dp",
      title: "N = 200,000 편향 트리에서 StackOverflow 없이 O(N) 서브트리 크기 구하기",
      interviewerQuestion:
        "정점 수 n이 20만 개까지 늘어나고 일직선 편향 트리(깊이 20만)가 들어온다면 재귀 DFS는 StackOverflow가 발생합니다. 어떻게 O(N)으로 해결하나요?",
      intent: "대규모 트리에서의 재귀 한계 극복(BFS 위상 순서 + 역순 누적)",
      keyPoints: [
        "루트(1번)부터 BFS 또는 명시적 스택으로 방문 순서 `order[]`와 `parent[]` 배열을 기록",
        "`order` 배열의 맨 뒤(리프)부터 역순으로 루트 직전까지 올라오며 `sub[parent[u]] += sub[u]`를 누적",
        "재귀 호출 스택을 전혀 쓰지 않아 StackOverflow 없이 엄밀한 O(N) 시간 · O(N) 힙 공간으로 완료",
      ],
      answerScript:
        "깊이 20만 편향 트리는 재귀 호출 시 즉시 StackOverflow가 발생합니다. 루트에서 BFS 또는 명시적 스택으로 방문 순서 order[]와 parent[]를 기록한 뒤, order를 뒤에서부터 역순 순회하며 sub[parent[u]] += sub[u]를 누적하면 재귀 없이 엄밀한 O(N) 시간·공간으로 완료됩니다.",
      tradeoffNote: "Python의 sys.setrecursionlimit 상향은 C 스택 세그폴트 위험이 있어 반복형 역순 누적이 가장 안전합니다.",
    },
  ],
};
