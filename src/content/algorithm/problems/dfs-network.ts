import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "dfs-network",
  categoryId: "dfs-bfs",
  title: "네트워크",
  level: 3,
  programmersId: "43162",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/43162",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (인접 행렬 연결 요소 탐색 → 비재귀 BFS → Union-Find 비교)",
    sessionGoal:
      "인접 행렬 입력에서 연결 요소(Connected Components) 개수를 구하고, DFS/BFS/Union-Find 세 접근의 시간·공간·스택 안전성 차이를 비교 설명합니다.",
    timeAllocation: [
      { phase: "Step 1. 그래프 표현 & 제약 분석", minutes: "3 min" },
      { phase: "Step 2. DFS → BFS → Union-Find 비교", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "재귀 DFS O(N²) → 반복 BFS O(N²) → 상삼각 Union-Find O(N²·α(N))",
    keyPattern: "무방향 그래프 연결 요소 (Connected Components)",
  },
  spec: {
    problemStatement: [
      "서로 통신이 가능한 컴퓨터들은 하나의 네트워크로 묶입니다. 컴퓨터 A와 B가 직접 연결되어 있고, B와 C가 직접 연결되어 있다면 A와 C 역시 간접적으로 정보를 주고받을 수 있으므로 모두 같은 네트워크에 속합니다.",
      "전체 컴퓨터의 개수 n과 각 컴퓨터 쌍의 직접 연결 여부를 나타내는 n × n 크기의 대칭 인접 행렬 computers가 주어질 때, 독립된 네트워크가 총 몇 개 존재하는지 계산해 반환해야 합니다.",
      "컴퓨터 번호는 0부터 n-1까지 매겨지며, i번과 j번 컴퓨터가 직접 연결되어 있으면 computers[i][j]와 computers[j][i]가 모두 1이고, 연결되어 있지 않으면 0입니다. 자기 자신을 의미하는 대각 원소 computers[i][i]는 항상 1입니다.",
    ],
    sampleCases: [
      {
        input: "n = 3\ncomputers = [[1, 1, 0], [1, 1, 0], [0, 0, 1]]",
        output: "2",
        explanation: "0번과 1번 컴퓨터가 하나의 네트워크를 이루고, 2번 컴퓨터는 홀로 독립된 네트워크이므로 총 2개입니다.",
      },
      {
        input: "n = 3\ncomputers = [[1, 1, 0], [1, 1, 1], [0, 1, 1]]",
        output: "1",
        explanation: "0-1과 1-2가 연결되어 세 컴퓨터가 모두 하나의 네트워크로 이어집니다.",
      },
    ],
    summary:
      "컴퓨터 수 n(1 ≤ n ≤ 200)과 n×n 연결 행렬 computers가 주어질 때, 그래프 내 연결 요소(네트워크)의 총 개수를 구하세요. (원문 복제 대신 엔지니어링 스펙으로 재구성했으며, 정확한 조건은 하단 프로그래머스 원문 링크를 참고하세요.)",
    specSummary: {
      goal: "무방향 연결 그래프에서 독립된 연결 요소(네트워크) 총 개수 반환",
      input: "컴퓨터 수 n (1 ≤ n ≤ 200), n × n 대칭 이진 인접 행렬 computers",
      output: "독립된 네트워크 개수 int",
      keyConstraints: [
        "n ≤ 200 (n² ≤ 40,000)",
        "대칭 인접 행렬",
        "대각선 항상 1",
        "자기 루프 스킵",
      ],
    },
    deductionFormula: {
      constraint: "n = 200, 행렬 크기 40,000",
      budget: "행렬 전체 스캔 하한 Ω(n²) = 4×10⁴",
      targetComplexity: "O(n²) ~ O(n² · α(n))",
    },
    edgeCaseMatrix: [
      {
        caseName: "최소 입력 n=1",
        sampleInput: "n=1, [[1]]",
        handling: "상삼각 루프 0회 수행 후 초기 컴포넌트 수 1 즉시 반환",
      },
      {
        caseName: "완전 단절 (단위 행렬)",
        sampleInput: "n=200, 대각선만 1",
        handling: "병합 0회 발생으로 초기 컴포넌트 수 n(200) 그대로 반환",
      },
      {
        caseName: "완전 연결 그래프",
        sampleInput: "n=200, 모든 원소 1",
        handling: "n-1회 병합 후 컴포넌트 1 반환",
      },
      {
        caseName: "길이 200 일직선 체인",
        sampleInput: "0-1-2-...-199 직선",
        handling: "n ≥ 1,000 확장 시 재귀 스택 오버플로 방지를 위해 반복 BFS/UF 사용",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "초기화 · 3개 독립 노드 [0, 1, 2]",
        arrayTitle: "컴퓨터 정점 (상삼각 Union-Find 추적)",
        items: [
          { value: "0", state: "idle" },
          { value: "1", state: "idle" },
          { value: "2", state: "idle" },
        ],
        mapState: [
          { key: "parent[0]", count: 0 },
          { key: "parent[1]", count: 1 },
          { key: "parent[2]", count: 2 },
          { key: "components", count: 3, delta: "inc" },
        ],
        note: "각 노드가 자기 자신을 루트로 초기화, 초기 네트워크 수 3으로 시작",
      },
      {
        step: 2,
        label: "상삼각 (0, 1) · computers[0][1] == 1",
        arrayTitle: "컴퓨터 정점 (상삼각 Union-Find 추적)",
        items: [
          { value: "0", state: "active" },
          { value: "1", state: "active" },
          { value: "2", state: "idle" },
        ],
        mapState: [
          { key: "parent[0]", count: 0 },
          { key: "parent[1]", count: 0, delta: "dec" },
          { key: "parent[2]", count: 2 },
          { key: "components", count: 2, delta: "dec" },
        ],
        note: "0-1 직접 연결 확인 → union(0, 1) 병합 후 components 3 → 2 감소",
      },
      {
        step: 3,
        label: "상삼각 (0, 2) · computers[0][2] == 0",
        arrayTitle: "컴퓨터 정점 (상삼각 Union-Find 추적)",
        items: [
          { value: "0", state: "done" },
          { value: "1", state: "done" },
          { value: "2", state: "active" },
        ],
        mapState: [
          { key: "parent[0]", count: 0 },
          { key: "parent[1]", count: 0 },
          { key: "parent[2]", count: 2 },
          { key: "components", count: 2, delta: "zero" },
        ],
        note: "0-2 간선 없음(0) → 병합 없이 스킵",
      },
      {
        step: 4,
        label: "상삼각 (1, 2) · computers[1][2] == 0",
        arrayTitle: "컴퓨터 정점 (상삼각 Union-Find 추적)",
        items: [
          { value: "0", state: "done" },
          { value: "1", state: "active" },
          { value: "2", state: "active" },
        ],
        mapState: [
          { key: "parent[0]", count: 0 },
          { key: "parent[1]", count: 0 },
          { key: "parent[2]", count: 2 },
          { key: "components", count: 2, delta: "zero" },
        ],
        note: "1-2 간선 없음(0) → 대각선·하삼각 생략으로 스캔 종료",
      },
      {
        step: 5,
        label: "결과 반환 · 최종 2개 네트워크 확정",
        arrayTitle: "최종 연결 요소 ({0, 1}, {2})",
        items: [
          { value: "0", state: "done" },
          { value: "1", state: "done" },
          { value: "2", state: "missing" },
        ],
        mapState: [
          { key: "net_{0,1}", count: 2 },
          { key: "net_{2}", count: 1 },
          { key: "answer", count: 2, delta: "remain" },
        ],
        note: "{0, 1}과 {2} 총 2개의 독립 네트워크 확인 → 2 반환",
      },
    ],
    signature: {
      java: "int solve(int n, int[][] computers)",
      python: "def solve(n: int, computers: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "n: 컴퓨터 총 개수 (1 ≤ n ≤ 200)",
        "computers: n × n 대칭 이진 인접 행렬 (0 또는 1, 대각선 computers[i][i] == 1)",
      ],
      output: "독립된 연결 요소(네트워크) 개수 (int)",
    },
    constraints: [
      {
        label: "정점 수 n",
        value: "1 ≤ n ≤ 200",
        implication: "인접 행렬 전체 크기 n² ≤ 40,000이므로 O(n²) 단일 스캔으로 수십~수백 마이크로초 내 완료",
      },
      {
        label: "입력 형식",
        value: "n × n 대칭 인접 행렬",
        implication: "인접 리스트로 재변환하지 않고 행렬을 직접 탐색해도 O(n²) 하한과 동일(별도 O(n²) 리스트 할당 불필요)",
      },
      {
        label: "대각 원소",
        value: "computers[i][i] == 1",
        implication: "자기 루프 스킵(v != u 또는 visited 선체크) 없이는 무한 루프 위험 → 방문 배열 선체크 필수",
      },
    ],
    complexityDeduction: {
      headline: "인접 행렬 입력 크기가 n²이므로 정보이론적 시간 하한도 Ω(n²)",
      rationale: [
        "n × n 행렬에서 어느 위치에 간선(1)이 있는지 확인하려면 모든 원소를 최소 한 번은 읽어야 하므로 최적 시간복잡도는 Θ(n²)입니다.",
        "n ≤ 200이므로 최대 셀 수는 40,000칸입니다. DFS와 BFS는 각 정점을 1회만 방문하고 해당 행의 n개 열을 1회만 훑으므로 정확히 O(n²)에 동작합니다.",
        "Union-Find는 무방향 대칭 성질을 이용해 상삼각 영역(j > i)만 스캔하므로 행렬 읽기 횟수를 절반(n(n-1)/2)으로 줄이고, 재귀 스택 없이 O(n² · α(n))에 동작합니다.",
      ],
    },
    edgeCases: [
      "n = 1 최소 입력: [[1]] → 1 반환",
      "완전 단절 그래프 (n = 200 단위 행렬): 모든 컴퓨터가 독립 → n 반환",
      "완전 그래프 (n = 200 모든 원소 1): 단 1개 네트워크 → 1 반환",
      "길이 200 일직선 체인 그래프: 재귀 DFS 시 깊이 200(Python 기본 limit 1000 이내이나 n이 1000+로 늘어나면 RecursionError 주의)",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "n = 3, computers = [[1,1,0],[1,1,0],[0,0,1]]",
        output: "2",
        note: "{0, 1}, {2} 2개 네트워크",
      },
      {
        label: "예시 2 (간접 연결)",
        input: "n = 3, computers = [[1,1,0],[1,1,1],[0,1,1]]",
        output: "1",
        note: "0-1-2 전체 연결",
      },
      {
        label: "예시 3 (n=1)",
        input: "n = 1, computers = [[1]]",
        output: "1",
        note: "최소 입력 경계",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-dfs",
      stepLabel: "Approach 1 · Baseline",
      title: "인접 행렬 재귀 DFS",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N) (visited + 재귀 스택)",
      summary:
        "0번부터 n-1번 정점을 순회하며 미방문 정점을 만날 때마다 네트워크 카운트를 +1 하고, 재귀 DFS로 연결된 모든 정점을 방문 처리합니다.",
      interviewScript:
        "인접 행렬이 주어지므로 별도 그래프 변환 없이 바로 visited 배열을 두고 미방문 정점에서 DFS를 시작하겠습니다. 연결된 정점을 모두 방문 처리하고 나면 네트워크 개수를 1 증가시킵니다. 모든 정점은 최대 1번 방문되고 행당 N개의 열을 1번씩만 확인하므로 O(N²)입니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "대칭 행렬의 양쪽 셀을 모두 확인하며 N ≥ 1,000 체인에선 재귀 스택 오버플로 위험.",
        },
        {
          cue: "전환 아이디어",
          text: "미방문 정점마다 재귀 DFS를 1회 실행해 연결 요소 전체를 visited 마킹.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²) 시간 · O(N) 공간으로 N≤200 통과 · 라이브코딩 첫 기준선으로 적합.",
        },
      ],
      pros: [
        "직관적 구현: 코드가 가장 짧고 visited boolean 배열 하나만 사용",
        "변환 비용 없음: 인접 리스트 생성 없이 입력 행렬 직접 순회",
      ],
      cons: [
        "재귀 깊이 위험: N ≥ 1,000 일직선 체인에서 Python RecursionError 가능",
        "대칭 중복 스캔: 상·하삼각 원소를 모두 검사",
      ],
      snippetLang: "java",
      snippetCode: `void dfs(int u, int n, int[][] computers, boolean[] visited) {
    visited[u] = true;
    for (int v = 0; v < n; v++) {
        if (computers[u][v] == 1 && !visited[v]) {
            dfs(v, n, computers, visited);
        }
    }
}`,
    },
    {
      id: "approach-2-bfs",
      stepLabel: "Approach 2 · 1차 개선",
      title: "원시 배열 큐 기반 반복 BFS",
      verdict: "improved",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "재귀 호출 대신 고정 크기 int[n] 큐(또는 deque)를 사용하는 BFS로 전환해 스택 오버플로 위험을 완전히 제거하고 enqueue 시점에 방문 체크를 수행합니다.",
      interviewScript:
        "만약 N이 수천 이상으로 늘어나 재귀 깊이 제한이 우려된다면 반복문 기반 BFS로 전환하겠습니다. 정점을 큐에 넣는 즉시 visited[v] = true로 마킹하면 동일 정점이 큐에 중복 삽입되지 않아 큐 크기가 최대 N으로 제한됩니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "DFS와 동일하게 대칭 인접 행렬의 상·하삼각 전체(N² 셀)를 모두 검사함.",
        },
        {
          cue: "전환 아이디어",
          text: "재귀 대신 고정 길이 원시 int[n] 큐를 쓰고 enqueue 즉시 방문 마킹.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²) 시간 · O(N) 공간으로 재귀 한계 제거 · Java 실측 0.114 ms (DFS 대비 1.17x).",
        },
      ],
      pros: [
        "스택 안전성: 반복문 큐 사용으로 StackOverflowError / RecursionError 원천 차단",
        "중복 삽입 방지: enqueue 시점 visited 마킹으로 큐 크기 ≤ N 보장",
      ],
      cons: [
        "대칭 중복 스캔: 행렬 전체 원소를 훑어 상삼각만 읽는 방식 대비 2배 검사",
      ],
      snippetLang: "python",
      snippetCode: `from collections import deque

visited = [False] * n
count = 0
for i in range(n):
    if not visited[i]:
        visited[i] = True
        q = deque([i])
        while q:
            u = q.popleft()
            for v in range(n):
                if computers[u][v] == 1 and not visited[v]:
                    visited[v] = True
                    q.append(v)
        count += 1`,
    },
    {
      id: "approach-3-union-find",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "상삼각 스캔 Union-Find (Disjoint Set)",
      verdict: "optimal",
      timeComplexity: "O(N² · α(N)) (상삼각 절반 스캔)",
      spaceComplexity: "O(N)",
      summary:
        "대칭 행렬의 위쪽 삼각형(j > i)만 순회하면서 연결된 두 정점을 Union하고, 실제 병합이 일어날 때마다 컴포넌트 수(초기값 n)를 1씩 감소시킵니다.",
      interviewScript:
        "무방향 그래프이므로 행렬이 대칭이라는 성질을 활용하면 Union-Find로 상삼각(j > i) 절반만 스캔할 수 있습니다. 초기 컴포넌트 수를 n으로 두고, 다른 집합이 합쳐질 때마다 1씩 빼면 마지막에 별도 루트 카운트 없이 바로 정답을 얻습니다. 실제 벤치마크에서도 Java 0.068ms, Python 0.393ms로 세 방식 중 가장 빨랐습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "집합 개수 집계에 최적이라 특정 네트워크의 멤버 목록이나 경로 조회는 별도 루프 필요.",
        },
        {
          cue: "전환 아이디어",
          text: "대칭 행렬의 상삼각(j > i)만 순회해 Union하고 병합마다 components-- 감소.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²·α(N)) 절반 스캔 · Java 0.068 ms / Python 0.393 ms로 3종 중 최속.",
        },
      ],
      pros: [
        "절반 스캔 최속: 대각선·하삼각 생략으로 Java 1.97x, Python 1.36x 가속",
        "스트리밍 확장성: 동적 간선 추가 입력에도 O(α(N))로 즉시 병합 가능",
        "재귀·큐 불필요: Path halving 반복문으로 스택 오버플로 없음",
      ],
      cons: [
        "멤버 조회 불편: 네트워크별 정점 목록 출력 시 루트별 그룹핑 후처리 필요",
      ],
      snippetLang: "java",
      snippetCode: `int components = n;
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        if (computers[i][j] == 1) {
            int ri = find(parent, i);
            int rj = find(parent, j);
            if (ri != rj) {
                // union by rank
                components--;
            }
        }
    }
}
return components;`,
    },
  ],
  implementations: [
    {
      id: "java-union-find",
      language: "java",
      approachId: "approach-3-union-find",
      label: "Approach 3 · 상삼각 Union-Find (권장)",
      complexity: "O(N² · α(N)) time / O(N) space",
      notes:
        "Path halving과 Union by rank를 결합해 재귀 없이 반복문으로 find를 수행합니다.",
      code: `public class Solution {
    public int solution(int n, int[][] computers) {
        int[] parent = new int[n];
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
        int components = n;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (computers[i][j] == 1) {
                    int ri = find(parent, i);
                    int rj = find(parent, j);
                    if (ri != rj) {
                        if (rank[ri] < rank[rj]) {
                            int tmp = ri;
                            ri = rj;
                            rj = tmp;
                        }
                        parent[rj] = ri;
                        if (rank[ri] == rank[rj]) {
                            rank[ri]++;
                        }
                        components--;
                    }
                }
            }
        }
        return components;
    }

    private int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}`,
    },
    {
      id: "java-bfs",
      language: "java",
      approachId: "approach-2-bfs",
      label: "Approach 2 · 원시 배열 큐 BFS",
      complexity: "O(N²) time / O(N) space",
      notes:
        "ArrayDeque 박싱 대신 고정 길이 int[n] 원시 배열 큐를 사용해 GC 부담을 제거했습니다.",
      code: `public class Solution {
    public int solution(int n, int[][] computers) {
        boolean[] visited = new boolean[n];
        int[] queue = new int[n];
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                visited[i] = true;
                int head = 0, tail = 0;
                queue[tail++] = i;
                while (head < tail) {
                    int u = queue[head++];
                    for (int v = 0; v < n; v++) {
                        if (computers[u][v] == 1 && !visited[v]) {
                            visited[v] = true;
                            queue[tail++] = v;
                        }
                    }
                }
                count++;
            }
        }
        return count;
    }
}`,
    },
    {
      id: "python-union-find",
      language: "python",
      approachId: "approach-3-union-find",
      label: "Approach 3 · 상삼각 Union-Find (권장)",
      complexity: "O(N² · α(N)) time / O(N) space",
      notes:
        "상삼각 순회(range(i+1, n))로 불필요한 대칭 검사를 생략해 Python 실측에서도 가장 빠릅니다.",
      code: `def solution(n: int, computers: list[list[int]]) -> int:
    parent = list(range(n))
    rank = [0] * n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    components = n
    for i in range(n):
        row = computers[i]
        for j in range(i + 1, n):
            if row[j] == 1:
                ri = find(i)
                rj = find(j)
                if ri != rj:
                    if rank[ri] < rank[rj]:
                        ri, rj = rj, ri
                    parent[rj] = ri
                    if rank[ri] == rank[rj]:
                        rank[ri] += 1
                    components -= 1
    return components`,
    },
    {
      id: "python-dfs",
      language: "python",
      approachId: "approach-1-dfs",
      label: "Approach 1 · 재귀 DFS",
      complexity: "O(N²) time / O(N) space",
      notes:
        "n ≤ 200 조건에서 안전하게 동작하며 라이브코딩 설명 시 가장 빠르게 작성할 수 있습니다.",
      code: `def solution(n: int, computers: list[list[int]]) -> int:
    visited = [False] * n

    def dfs(u: int) -> None:
        visited[u] = True
        row = computers[u]
        for v in range(n):
            if row[v] == 1 and not visited[v]:
                dfs(v)

    count = 0
    for i in range(n):
        if not visited[i]:
            dfs(i)
            count += 1
    return count`,
    },
  ],
  dryRun: {
    title: "상삼각 Union-Find 컴포넌트 감소 추적 (Dry-Run)",
    inputDescription: "n = 3, computers = [[1, 1, 0], [1, 1, 1], [0, 1, 1]]",
    expectedOutput: "1",
    steps: [
      {
        step: 1,
        phase: "초기화",
        action: "parent = [0, 1, 2]",
        state: "components = 3",
        note: "3개 정점이 각각 독립 집합으로 시작",
      },
      {
        step: 2,
        phase: "상삼각 (0, 1)",
        action: "computers[0][1] == 1 → union(0, 1)",
        state: "parent = [0, 0, 2], components = 2",
        note: "0과 1 병합 → 2개 네트워크",
      },
      {
        step: 3,
        phase: "상삼각 (0, 2)",
        action: "computers[0][2] == 0 → 스킵",
        state: "parent = [0, 0, 2], components = 2",
        note: "직접 간선 없음",
      },
      {
        step: 4,
        phase: "상삼각 (1, 2)",
        action: "computers[1][2] == 1 → find(1)=0, find(2)=2 → union(0, 2)",
        state: "parent = [0, 0, 0], components = 1",
        note: "간접 연결 반영 → 최종 1 반환",
      },
    ],
    resultSummary: "단 3쌍의 상삼각 조회만으로 전체 연결 요소 개수 1을 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 200,
      nCompletion: 20,
      nameLength: 10,
      uniqueNames: 20,
      duplicateEntries: 1800,
      missingName: "N/A",
      description:
        "최대 정점 수 N=200을 크기 10짜리 클러스터 20개(정답=20)로 구성한 200×200 인접 행렬에서 DFS, BFS, Union-Find 3종을 반복 계측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 30,
        testCases: [
          { caseName: "case_cluster_200", n: 200, expected: "20", status: "PASS", note: "N=200, 20 클러스터" },
        ],
        benchmarks: [
          {
            approachKey: "dfs",
            label: "Approach 1 · 재귀 DFS",
            complexity: "O(N²)",
            runs: 30,
            meanMs: 0.1487,
            medianMs: 0.133,
            minMs: 0.0334,
            p95Ms: 0.397,
            maxMs: 0.4224,
            ratioVsBest: "1.97x",
          },
          {
            approachKey: "bfs",
            label: "Approach 2 · 원시 큐 BFS",
            complexity: "O(N²)",
            runs: 30,
            meanMs: 0.1115,
            medianMs: 0.1139,
            minMs: 0.0665,
            p95Ms: 0.1834,
            maxMs: 0.1977,
            ratioVsBest: "1.68x",
          },
          {
            approachKey: "union_find",
            label: "Approach 3 · 상삼각 Union-Find",
            complexity: "O(N²·α(N))",
            runs: 30,
            meanMs: 0.0856,
            medianMs: 0.0676,
            minMs: 0.0501,
            p95Ms: 0.1717,
            maxMs: 0.203,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서는 상삼각만 스캔하는 Union-Find(0.068 ms)가 재귀 DFS(0.133 ms)보다 1.97배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 30,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "2", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_basic", n: 3, expected: "1", status: "PASS", note: "기본 예제 2" },
          { caseName: "case3_min_n1", n: 1, expected: "1", status: "PASS", note: "최소 N=1" },
          { caseName: "case4_all_isolated_200", n: 200, expected: "200", status: "PASS", note: "단위행렬 N=200" },
          { caseName: "case5_all_connected_200", n: 200, expected: "1", status: "PASS", note: "완전그래프 N=200" },
          { caseName: "case6_chain_200", n: 200, expected: "1", status: "PASS", note: "일직선 체인 N=200" },
        ],
        benchmarks: [
          {
            approachKey: "dfs",
            label: "Approach 1 · 재귀 DFS",
            complexity: "O(N²)",
            runs: 30,
            meanMs: 0.5897,
            medianMs: 0.5352,
            minMs: 0.533,
            p95Ms: 0.6437,
            maxMs: 1.6566,
            ratioVsBest: "1.36x",
          },
          {
            approachKey: "bfs",
            label: "Approach 2 · deque BFS",
            complexity: "O(N²)",
            runs: 30,
            meanMs: 0.5385,
            medianMs: 0.5373,
            minMs: 0.5368,
            p95Ms: 0.5403,
            maxMs: 0.5454,
            ratioVsBest: "1.37x",
          },
          {
            approachKey: "union_find",
            label: "Approach 3 · 상삼각 Union-Find",
            complexity: "O(N²·α(N))",
            runs: 30,
            meanMs: 0.3971,
            medianMs: 0.3932,
            minMs: 0.3865,
            p95Ms: 0.3988,
            maxMs: 0.4626,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 상삼각 Union-Find(0.393 ms)가 DFS/BFS(0.535~0.537 ms)보다 1.36배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "세 알고리즘 모두 N=200 기준 1 ms 미만으로 매우 빠르며, Union-Find가 상삼각 절반 스캔과 재귀/큐 배제 덕분에 양 언어 모두에서 최단 시간을 기록했습니다.",
      "단, 입력이 인접 행렬이 아닌 희소 간선 리스트(N=100,000, E=200,000)로 주어진다면 인접 리스트 변환 BFS/DFS나 간선 리스트 기반 Union-Find O(E·α(N))를 사용해야 합니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-sparse-scale",
      title: "N = 100,000이고 간선 리스트 E = 200,000으로 주어진다면?",
      interviewerQuestion:
        "컴퓨터 수가 100,000대로 늘어나면서 입력이 인접 행렬 대신 간선 리스트 [u, v] 20만 개로 주어지면 어떻게 변경해야 하나요?",
      intent: "희소 그래프에서 인접 행렬 O(N²)의 메모리 초과 문제를 인지하고 O(N+E) 구조로 전환하는지 확인",
      keyPoints: [
        "100,000 × 100,000 int 행렬은 약 40 GB 메모리가 필요해 즉시 OOM 발생",
        "간선 리스트 입력이라면 인접 리스트 구축 없이 바로 Union-Find를 수행하면 O(N) 메모리와 O(E·α(N)) 시간으로 가장 경제적",
        "만약 정점별 이웃 순회까지 필요하다면 ArrayList[]/list[list] 인접 리스트를 구성해 반복 BFS/DFS 수행",
      ],
      answerScript:
        "N=100,000이면 인접 행렬은 40GB가 넘어 OOM이 발생합니다. 간선 리스트만 주어지고 개수만 센다면 인접 리스트조차 만들지 않고 O(N) 크기의 parent/rank 배열로 간선 입력 즉시 Union-Find 병합하는 것이 O(E·α(N)) 시간·O(N) 공간으로 최적입니다.",
      tradeoffNote: "네트워크 멤버 리스트 출력이 필요하면 마지막에 루트별 그룹핑 O(N)만 추가합니다.",
    },
    {
      id: "fu-2-dynamic-disconnect",
      title: "동적으로 링크가 연결되거나 끊어진다면?",
      interviewerQuestion:
        "실시간 네트워크 모니터링에서 간선이 추가될 뿐 아니라 장애로 끊어지기도(Delete) 한다면 Union-Find를 그대로 쓸 수 있나요?",
      intent: "Union-Find의 단방향(병합 전용) 한계를 이해하고 오프라인 쿼리 역순 처리나 동적 그래프 개념을 아는지 평가",
      keyPoints: [
        "표준 Union-Find는 경로 압축 때문에 간선 삭제(Split)를 직접 지원하지 못함",
        "모든 추가/삭제 쿼리가 사전에 주어진 오프라인 문제라면 시간을 거꾸로 돌려 삭제를 삽입으로 바꾸는 'Offline Dynamic Connectivity(역순 Union-Find)' 또는 Segment Tree over Time 사용",
        "실시간 온라인 삭제가 필수라면 Link-Cut Tree나 Euler Tour Tree가 필요하며 실무에서는 그래프 크기·갱신 빈도에 따라 재계산이나 BFS 캐싱을 선택",
      ],
      answerScript:
        "표준 Union-Find는 경로 압축 구조상 간선 삭제를 되돌릴 수 없습니다. 오프라인 배치 분석이라면 쿼리를 시간 역순으로 실행해 삭제를 삽입으로 뒤집는 Offline Dynamic Connectivity를, 실시간 온라인 질의라면 Euler Tour Tree 등 동적 자료구조를 사용합니다.",
      tradeoffNote: "간선 롤백이 필요할 땐 경로 압축을 끄고 Union-by-Rank만 쓰는 Rollback DSU를 활용합니다.",
    },
    {
      id: "fu-3-directed-scc",
      title: "단방향 통신(방향 그래프)으로 바뀐다면?",
      interviewerQuestion:
        "A→B 통신은 되지만 B→A 통신은 안 되는 단방향 네트워크에서 '서로 왕복 가능한 네트워크' 그룹을 구하라고 바뀌면 어떻게 푸시겠습니까?",
      intent: "무방향 연결 요소와 방향 그래프의 강한 연결 요소(SCC)를 정확히 구분하는지 확인",
      keyPoints: [
        "단방향 그래프에서 상호 도달 가능 그룹은 연결 요소가 아니라 강한 연결 요소(SCC: Strongly Connected Component)",
        "Union-Find는 방향 그래프의 SCC를 판별할 수 없음",
        "Tarjan 알고리즘(단일 DFS + low-link 스택) 또는 Kosaraju 알고리즘(정방향 DFS 후 역방향 그래프 DFS)을 사용해 O(V + E)에 해결",
      ],
      answerScript:
        "단방향 그래프에서 상호 왕복 가능한 최대 집합은 연결 요소가 아닌 강한 연결 요소(SCC)입니다. Union-Find·단순 BFS로는 판별할 수 없으므로 Tarjan 또는 Kosaraju 알고리즘으로 O(V + E) 시간에 SCC를 분해해야 합니다.",
      tradeoffNote: "Tarjan은 단일 순회로 역그래프가 불필요하고, Kosaraju는 구현이 단순해 실수가 적습니다.",
    },
  ],
};
