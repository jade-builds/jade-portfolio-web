import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bfs-game-map-shortest-path",
  categoryId: "dfs-bfs",
  title: "게임 맵 최단거리",
  level: 2,
  programmersId: "1844",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/1844",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (DFS 불가 근거 → BFS 최단거리 불변식 → 1차원 평탄화 최적화)",
    sessionGoal:
      "가중치 1 격자에서 BFS가 최초 도달 시 최단거리를 보장하는 이유와, 큐 삽입(enqueue) 시점 방문 체크가 메모리·시간을 지키는 핵심 불변식임을 설명합니다.",
    timeAllocation: [
      { phase: "Step 1. 격자 제약 & DFS vs BFS 판별", minutes: "3 min" },
      { phase: "Step 2. 표준 BFS → 1D 평탄화 BFS 구술", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "백트래킹 DFS O(4^(N·M)) → 표준 BFS O(N·M) → 1D 평탄화 BFS O(N·M)",
    keyPattern: "무가중치 2D 격자 최단거리 BFS",
  },
  spec: {
    problemStatement: [
      "n행 m열 크기의 2차원 게임 맵 maps가 주어집니다. 맵의 각 칸은 0(벽으로 막혀 이동 불가) 또는 1(이동 가능한 빈 공간)로 표시되어 있습니다.",
      "캐릭터는 좌측 상단 모서리 (0, 0)에서 출발해 상·하·좌·우 인접한 1칸씩만 이동할 수 있으며, 우측 하단 모서리 (n-1, m-1)에 위치한 상대 진영에 도착해야 합니다.",
      "도착지까지 이동할 때 지나야 하는 칸 수의 최솟값(시작 칸과 도착 칸 모두 포함)을 반환해야 하며, 벽에 가로막혀 도착할 수 없는 경우에는 -1을 반환합니다.",
    ],
    sampleCases: [
      {
        input: "maps = [[1,0,1,1,1],[1,0,1,0,1],[1,0,1,1,1],[1,1,1,0,1],[0,0,0,0,1]]",
        output: "11",
        explanation: "좌측 상단(0,0)에서 아래→오른쪽→위→오른쪽→아래 우회 경로로 총 11칸을 밟고 (4,4)에 도달합니다.",
      },
      {
        input: "maps = [[1,0,1,1,1],[1,0,1,0,1],[1,0,1,1,1],[1,1,1,0,0],[0,0,0,0,1]]",
        output: "-1",
        explanation: "도착지 (4,4) 주변의 (3,4)와 (4,3)이 모두 0(벽)으로 막혀 있어 도달할 수 없습니다.",
      },
    ],
    summary:
      "n × m 이진 격자 maps(1 ≤ n, m ≤ 100)에서 (0, 0)부터 (n-1, m-1)까지 4방향 이동으로 도달하는 최소 방문 칸 수를 구하고, 불가능하면 -1을 반환하세요. (원문 복제 대신 엔지니어링 스펙으로 재구성했으며, 정확한 조건은 하단 프로그래머스 원문 링크를 참고하세요.)",
    specSummary: {
      goal: "n × m 격자에서 (0,0) → (n−1,m−1) 최소 방문 칸 수 반환 (불가 시 −1)",
      input: "0(벽)/1(길) 2차원 배열 maps (1 ≤ n, m ≤ 100)",
      output: "시작·도착 칸 포함 최단 칸 수 또는 −1",
      keyConstraints: [
        "1 ≤ n, m ≤ 100 (V ≤ 10,000)",
        "4방향 균일 가중치(1)",
        "직사각형(n != m) 허용",
        "enqueue 시점 방문 체크",
      ],
    },
    deductionFormula: {
      constraint: "V = n · m ≤ 10,000, 간선 E ≤ 40,000",
      budget: "10⁵ 이내 (레벨 순서 1회 방문)",
      targetComplexity: "O(4^(N·M)) → O(N · M)",
    },
    edgeCaseMatrix: [
      {
        caseName: "직사각형 경계 (1×2 / 2×1)",
        sampleInput: "[[1, 1]], [[1], [0]]",
        handling: "행 n과 열 m 엄격 분리로 각각 2, −1 반환",
      },
      {
        caseName: "도착지 직전 사방 차단",
        sampleInput: "(3,4), (4,3)이 모두 0인 5×5 맵",
        handling: "큐 소진 후 도달 실패 판정으로 −1 반환",
      },
      {
        caseName: "dequeue 시점 방문 처리 실수",
        sampleInput: "개방형 100×100 격자",
        handling: "반드시 enqueue 직전 dist 기록으로 큐 중복 적재 차단",
      },
      {
        caseName: "1-based 칸 수 시작",
        sampleInput: "dist[0][0] = 1",
        handling: "이동 횟수(0)가 아닌 방문 칸 수(1)로 시작",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "시작 · (0,0) 큐 삽입 (dist=1)",
        arrayTitle: "5×5 맵 BFS 레벨 확장",
        items: [
          { value: "(0,0)", state: "active" },
          { value: "(1,0)", state: "idle" },
          { value: "(3,0)", state: "idle" },
          { value: "(3,2)", state: "idle" },
          { value: "(4,4)", state: "idle" },
        ],
        mapState: [
          { key: "dist", count: 1, delta: "inc" },
          { key: "queueSize", count: 1, delta: "inc" },
        ],
        note: "시작 칸 (0,0) 방문 기록 dist=1 후 큐 적재",
      },
      {
        step: 2,
        label: "dist=2..4 · 좌측 통로 (1,0)→(2,0)→(3,0)",
        arrayTitle: "5×5 맵 BFS 레벨 확장",
        items: [
          { value: "(0,0)", state: "done" },
          { value: "(1,0)", state: "done" },
          { value: "(2,0)", state: "done" },
          { value: "(3,0)", state: "active" },
          { value: "(4,4)", state: "idle" },
        ],
        mapState: [
          { key: "dist", count: 4, delta: "inc" },
          { key: "queueSize", count: 1, delta: "remain" },
        ],
        note: "0열을 따라 (3,0)까지 거리 4로 직진 확장",
      },
      {
        step: 3,
        label: "dist=5..6 · 하단 우회 (3,1)→(3,2)",
        arrayTitle: "5×5 맵 BFS 레벨 확장",
        items: [
          { value: "(3,0)", state: "done" },
          { value: "(3,1)", state: "done" },
          { value: "(3,2)", state: "active" },
          { value: "(2,2)", state: "idle" },
          { value: "(4,4)", state: "idle" },
        ],
        mapState: [
          { key: "dist", count: 6, delta: "inc" },
          { key: "queueSize", count: 1, delta: "remain" },
        ],
        note: "(4,x) 벽을 피해 3행으로 이동해 거리 6 도달",
      },
      {
        step: 4,
        label: "dist=7..8 · 상단 우회 (2,2)→(2,3),(1,2)",
        arrayTitle: "5×5 맵 BFS 레벨 확장",
        items: [
          { value: "(3,2)", state: "done" },
          { value: "(2,2)", state: "done" },
          { value: "(2,3)", state: "active" },
          { value: "(1,2)", state: "active" },
          { value: "(4,4)", state: "idle" },
        ],
        mapState: [
          { key: "dist", count: 8, delta: "inc" },
          { key: "queueSize", count: 2, delta: "inc" },
        ],
        note: "교차로 (2,2)에서 (2,3)과 (1,2) 양방향 동시 확장",
      },
      {
        step: 5,
        label: "dist=9..10 · 우측 진입 (2,4)→(3,4)",
        arrayTitle: "5×5 맵 BFS 레벨 확장",
        items: [
          { value: "(2,3)", state: "done" },
          { value: "(2,4)", state: "done" },
          { value: "(3,4)", state: "active" },
          { value: "(4,4)", state: "idle" },
        ],
        mapState: [
          { key: "dist", count: 10, delta: "inc" },
          { key: "queueSize", count: 2, delta: "remain" },
        ],
        note: "(2,4)에서 아래 (3,4)에 거리 10 기록",
      },
      {
        step: 6,
        label: "도착 · (4,4) enqueue 시 dist=11 반환",
        arrayTitle: "최단 거리 확정 (target = (4,4))",
        items: [
          { value: "(3,4)", state: "done" },
          { value: "(4,4)", state: "done" },
        ],
        mapState: [
          { key: "dist", count: 11, delta: "remain" },
          { key: "target(4,4)", count: 11, delta: "inc" },
        ],
        note: "enqueue 시점 target 감지 → 최단 방문 칸 수 11 즉시 반환",
      },
    ],
    signature: {
      java: "int solve(int[][] maps)",
      python: "def solve(maps: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "maps: n × m 크기의 2차원 정수 배열 (1 ≤ n, m ≤ 100, n·m ≥ 2, 값은 0 또는 1)",
      ],
      output: "시작·종료 칸을 포함한 최단 이동 칸 수, 도달 불가 시 -1",
    },
    constraints: [
      {
        label: "격자 크기 n, m",
        value: "1 ≤ n, m ≤ 100 (단, 1×1 제외)",
        implication: "총 칸 수 V = n·m ≤ 10,000, 간선 E ≤ 4V → O(n·m) BFS가 약 1~2ms 내외로 통과",
      },
      {
        label: "간선 가중치",
        value: "모든 상하좌우 이동 비용 동일(1)",
        implication: "다익스트라(O(V log V)) 대신 FIFO 큐 BFS(O(V))로 최단거리 즉시 보장",
      },
      {
        label: "직사각형 격자",
        value: "n과 m이 다를 수 있음 (n != m)",
        implication: "행 경계는 n(maps.length), 열 경계는 m(maps[0].length)으로 엄격히 분리해야 IndexError 방지",
      },
    ],
    complexityDeduction: {
      headline: "모든 간선 가중치가 1이므로 BFS 최초 방문 = 최단거리 O(N · M)",
      rationale: [
        "DFS 백트래킹으로 모든 단순 경로를 탐색하면 최악 O(4^(N·M))로 100×100 격자에서 즉시 시간 초과가 발생합니다.",
        "BFS는 FIFO 큐 특성상 거리 d인 정점을 모두 확장한 뒤에만 거리 d+1 정점을 확장하므로, 목표 지점 (n-1, m-1)을 처음 발견한 순간이 곧 전역 최단거리입니다.",
        "각 칸을 큐에 넣는 순간(enqueue 시점) 방문 처리를 해야 같은 칸이 여러 이웃으로부터 중복 삽입되는 큐 폭발(메모리 초과)을 막을 수 있습니다.",
      ],
    },
    edgeCases: [
      "직사각형 1×2 또는 2×1 최소 격자: [[1, 1]] → 2, [[1], [0]] → -1 (행·열 혼동 버그 점검)",
      "도착지 직전 사방 차단: 출발지·도착지가 1이어도 주변이 0이면 -1",
      "dequeue 시점 방문 처리 실수: 인접 칸이 큐에 중복 삽입되어 시간·메모리 초과 유발",
      "거리 1 시작: 이동 횟수(0-based)가 아니라 방문 칸 수(1-based)이므로 dist[0][0] = 1",
    ],
    examples: [
      {
        label: "예시 1 (기본 도달)",
        input: "5×5 맵 (우회 경로 존재)",
        output: "11",
        note: "시작 칸 포함 11칸",
      },
      {
        label: "예시 2 (도달 불가)",
        input: "5×5 맵 (도착지 고립)",
        output: "-1",
        note: "큐 소진 후 -1 반환",
      },
      {
        label: "예시 3 (1×2 직사각형)",
        input: "maps = [[1, 1]]",
        output: "2",
        note: "n != m 경계 검증",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-dfs-baseline",
      stepLabel: "Approach 1 · Baseline (한계 분석)",
      title: "백트래킹 DFS + 최솟값 갱신",
      verdict: "baseline",
      timeComplexity: "O(4^(N·M))",
      spaceComplexity: "O(N·M)",
      summary:
        "방문 체크 후 상하좌우로 재귀 탐색하고 복귀 시 방문을 해제하며 모든 단순 경로 중 최소 길이를 구합니다. 최단거리 문제에서 DFS가 부적합한 이유를 설명하기 위한 기준선입니다.",
      interviewScript:
        "단순히 DFS로 모든 경로를 시도하면 한 경로에서 방문했던 칸을 다른 경로가 다시 밟아야 하므로 방문 해제가 필요하고, 최악 O(4^(N·M)) 지수 시간이 걸립니다. 모든 이동 비용이 1로 동일하므로 레벨 단위 탐색을 보장하는 BFS로 즉시 전환하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "10×10만 넘어도 O(4^(N·M)) 지수 폭발 및 재귀 깊이 N·M 스택 오버플로 위험.",
        },
        {
          cue: "전환 아이디어",
          text: "방문 체크·해제를 반복하는 백트래킹 DFS로 모든 단순 경로의 최소 길이를 탐색.",
        },
        {
          cue: "복잡도 근거",
          text: "모든 간선 가중치가 1로 동일하므로 레벨 단위 탐색 BFS O(N·M)으로 즉시 전환.",
        },
      ],
      pros: [
        "특수 변형 대응: 전체 경로 복원이나 가중치가 복잡한 변형 문제에 적용 가능",
      ],
      cons: [
        "지수 시간 초과: 10×10 이상에서 O(4^(N·M)) 폭발로 시간 초과 확정",
        "스택 오버플로: 재귀 깊이 최대 N·M = 10,000으로 호출 스택 위험",
      ],
      snippetLang: "java",
      snippetCode: `// 개념 비교용 Baseline (100x100에서 시간 초과)
void dfs(int r, int c, int steps) {
    if (steps >= best) return;
    if (r == n - 1 && c == m - 1) { best = steps; return; }
    // 상하좌우 백트래킹...
}`,
    },
    {
      id: "approach-2-bfs-matrix",
      stepLabel: "Approach 2 · 1차 개선",
      title: "별도 dist 2D 배열 표준 BFS",
      verdict: "improved",
      timeComplexity: "O(N · M)",
      spaceComplexity: "O(N · M)",
      summary:
        "입력 배열 maps를 읽기 전용으로 보존하고 별도의 n×m 거리 배열 dist를 -1로 초기화합니다. 큐에 삽입(enqueue)하는 순간 dist[nr][nc] = dist[r][c] + 1을 기록해 중복 방문을 차단합니다.",
      interviewScript:
        "표준 BFS에서는 원본 maps를 훼손하지 않기 위해 별도 dist 2차원 배열을 두고 -1로 초기화하겠습니다. 여기서 가장 중요한 구현 디테일은 큐에서 꺼낼 때(dequeue)가 아니라 큐에 넣을 때(enqueue) 거리 기록과 방문 체크를 동시에 하는 것입니다. 그렇지 않으면 격자에서 같은 칸이 큐에 최대 수백만 번 중복 적재될 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Java Queue<int[]> 사용 시 최대 10,000개의 int[2] 힙 객체와 2D 간접 참조 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "별도 dist 2D 배열을 두고 dequeue가 아닌 enqueue 시점에 거리 기록·방문 차단.",
        },
        {
          cue: "복잡도 근거",
          text: "엄격한 O(N·M) 시간·공간 달성 · 1D 평탄화 원시 큐로 GC 제거 가능.",
        },
      ],
      pros: [
        "입력 불변 보장: 원본 maps 배열을 전혀 변형하지 않음",
        "중복 적재 방지: enqueue 방문 체크로 모든 칸을 최대 1회만 삽입(O(N·M))",
      ],
      cons: [
        "힙 할당 오버헤드: Java에서 최대 10,000개의 int[2] 객체 생성 및 2D 참조 비용",
      ],
      snippetLang: "java",
      snippetCode: `int[][] dist = new int[n][m];
for (int[] row : dist) Arrays.fill(row, -1);
dist[0][0] = 1;
ArrayDeque<int[]> q = new ArrayDeque<>();
q.offer(new int[]{0, 0});
while (!q.isEmpty()) {
    int[] cur = q.poll();
    int r = cur[0], c = cur[1];
    if (r == n - 1 && c == m - 1) return dist[r][c];
    for (int d = 0; d < 4; d++) { /* enqueue 시 dist 기록 */ }
}`,
    },
    {
      id: "approach-3-bfs-flat",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "1차원 평탄화(Flat Index) + 조기 종료 BFS",
      verdict: "optimal",
      timeComplexity: "O(N · M)",
      spaceComplexity: "O(N · M) (단일 1D 배열)",
      summary:
        "2차원 좌표를 idx = r * m + c 단일 정수로 평탄화하고, 복사된 1차원 flat 배열 자체에 거리(1→2→3...)를 기록하며 원시 int[] 큐를 사용합니다. 목표 인덱스 도달 시 enqueue 직후 즉시 반환합니다.",
      interviewScript:
        "실행 효율과 캐시 지역성을 극대화하려면 2차원 좌표를 r * m + c 1차원 정수로 패킹하고 원시 int[] 배열 큐를 사용하는 것이 좋습니다. Java에서는 int[2] 객체 생성과 2차원 배열 포인터 추적을 없애고, 목표 칸을 enqueue하는 시점에 바로 반환해 불필요한 잔여 큐 탐색을 줄입니다. 실측 결과 Java에서 0.201ms가 0.064ms로 약 3.15배 빨라졌습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "4방향 경계 검사를 상하좌우로 분리 작성해 표준 2D 루프보다 코드 가독성이 낮음.",
        },
        {
          cue: "전환 아이디어",
          text: "좌표를 r*m+c 단일 정수로 패킹해 1D flat 배열과 원시 int[] 큐로 조기 종료 BFS.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N·M) 시간·공간 · 객체 할당 제로로 Java 3.15배(0.064 ms), Python 1.52배 가속.",
        },
      ],
      pros: [
        "객체 할당 제로: int[]/tuple 생성 제거로 Java 3.15배(0.064 ms), Python 1.52배 가속",
        "캐시 친화 배치: 1차원 연속 메모리로 CPU 캐시 적중률 극대화",
        "원본 불변 유지: 복사본 flat 배열에만 거리를 기록해 입력 보존",
      ],
      cons: [
        "경계 분기 코드: 4방향 인덱스 경계를 직접 분리 작성해야 해 가독성 소폭 저하",
      ],
      snippetLang: "java",
      snippetCode: `int[] flat = new int[n * m];
for (int r = 0; r < n; r++) System.arraycopy(maps[r], 0, flat, r * m, m);
int target = n * m - 1;
int[] q = new int[n * m];
int head = 0, tail = 0;
q[tail++] = 0;
while (head < tail) {
    int idx = q[head++];
    if (idx == target) return flat[idx];
    // 4방향 경계 체크 후 flat[nxt] == 1이면 flat[nxt] = flat[idx] + 1 기록
}`,
    },
  ],
  implementations: [
    {
      id: "java-flat-bfs",
      language: "java",
      approachId: "approach-3-bfs-flat",
      label: "Approach 3 · 1D 평탄화 BFS (권장)",
      complexity: "O(N · M) time / O(N · M) space",
      notes:
        "원본 maps를 1차원 flat 배열로 복사해 거리값(시작=1, 미방문 통로=1, 방문 시 >=2)을 기록하고 enqueue 시점에 target을 확인합니다.",
      code: `public class Solution {
    public int solution(int[][] maps) {
        int n = maps.length;
        int m = maps[0].length;
        if (n == 1 && m == 1) {
            return maps[0][0] == 1 ? 1 : -1;
        }
        int[] flat = new int[n * m];
        for (int r = 0; r < n; r++) {
            System.arraycopy(maps[r], 0, flat, r * m, m);
        }
        int target = n * m - 1;
        int[] q = new int[n * m];
        int head = 0, tail = 0;
        q[tail++] = 0;

        while (head < tail) {
            int idx = q[head++];
            if (idx == target) {
                return flat[idx];
            }
            int r = idx / m;
            int c = idx % m;
            int nd = flat[idx] + 1;

            if (r > 0 && flat[idx - m] == 1) {
                flat[idx - m] = nd;
                if (idx - m == target) return nd;
                q[tail++] = idx - m;
            }
            if (r + 1 < n && flat[idx + m] == 1) {
                flat[idx + m] = nd;
                if (idx + m == target) return nd;
                q[tail++] = idx + m;
            }
            if (c > 0 && flat[idx - 1] == 1) {
                flat[idx - 1] = nd;
                if (idx - 1 == target) return nd;
                q[tail++] = idx - 1;
            }
            if (c + 1 < m && flat[idx + 1] == 1) {
                flat[idx + 1] = nd;
                if (idx + 1 == target) return nd;
                q[tail++] = idx + 1;
            }
        }
        return -1;
    }
}`,
    },
    {
      id: "java-dist-bfs",
      language: "java",
      approachId: "approach-2-bfs-matrix",
      label: "Approach 2 · dist 2D 표준 BFS",
      complexity: "O(N · M) time / O(N · M) space",
      notes:
        "가장 읽기 쉬워 라이브코딩 면접에서 기본 답안으로 빠르게 작성하기 좋습니다.",
      code: `import java.util.ArrayDeque;
import java.util.Arrays;

public class Solution {
    private static final int[] DR = {-1, 1, 0, 0};
    private static final int[] DC = {0, 0, -1, 1};

    public int solution(int[][] maps) {
        int n = maps.length;
        int m = maps[0].length;
        int[][] dist = new int[n][m];
        for (int[] row : dist) {
            Arrays.fill(row, -1);
        }
        dist[0][0] = 1;
        ArrayDeque<int[]> q = new ArrayDeque<>();
        q.offer(new int[]{0, 0});

        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int r = cur[0], c = cur[1];
            if (r == n - 1 && c == m - 1) {
                return dist[r][c];
            }
            int nd = dist[r][c] + 1;
            for (int d = 0; d < 4; d++) {
                int nr = r + DR[d];
                int nc = c + DC[d];
                if (nr >= 0 && nr < n && nc >= 0 && nc < m
                        && maps[nr][nc] == 1 && dist[nr][nc] == -1) {
                    dist[nr][nc] = nd;
                    q.offer(new int[]{nr, nc});
                }
            }
        }
        return -1;
    }
}`,
    },
    {
      id: "python-flat-bfs",
      language: "python",
      approachId: "approach-3-bfs-flat",
      label: "Approach 3 · 1D 평탄화 BFS (권장)",
      complexity: "O(N · M) time / O(N · M) space",
      notes:
        "2D 튜플 (r, c) 생성 없이 정수 인덱스만 큐에 넣어 Python 실측 기준 34% 단축됩니다.",
      code: `from collections import deque


def solution(maps: list[list[int]]) -> int:
    n, m = len(maps), len(maps[0])
    if n == 1 and m == 1:
        return 1 if maps[0][0] == 1 else -1
    flat = [cell for row in maps for cell in row]
    target = n * m - 1
    q = deque([0])
    while q:
        idx = q.popleft()
        if idx == target:
            return flat[idx]
        r, c = divmod(idx, m)
        nd = flat[idx] + 1
        if r > 0 and flat[idx - m] == 1:
            flat[idx - m] = nd
            if idx - m == target:
                return nd
            q.append(idx - m)
        if r + 1 < n and flat[idx + m] == 1:
            flat[idx + m] = nd
            if idx + m == target:
                return nd
            q.append(idx + m)
        if c > 0 and flat[idx - 1] == 1:
            flat[idx - 1] = nd
            if idx - 1 == target:
                return nd
            q.append(idx - 1)
        if c + 1 < m and flat[idx + 1] == 1:
            flat[idx + 1] = nd
            if idx + 1 == target:
                return nd
            q.append(idx + 1)
    return -1`,
    },
    {
      id: "python-dist-bfs",
      language: "python",
      approachId: "approach-2-bfs-matrix",
      label: "Approach 2 · dist 2D 표준 BFS",
      complexity: "O(N · M) time / O(N · M) space",
      notes:
        "입력 불변성과 높은 가독성을 갖춘 표준 Python BFS 구현입니다.",
      code: `from collections import deque


def solution(maps: list[list[int]]) -> int:
    n, m = len(maps), len(maps[0])
    dist = [[-1] * m for _ in range(n)]
    dist[0][0] = 1
    q = deque([(0, 0)])
    dirs = ((-1, 0), (1, 0), (0, -1), (0, 1))
    while q:
        r, c = q.popleft()
        if r == n - 1 and c == m - 1:
            return dist[r][c]
        nd = dist[r][c] + 1
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < m and maps[nr][nc] == 1 and dist[nr][nc] == -1:
                dist[nr][nc] = nd
                q.append((nr, nc))
    return -1`,
    },
  ],
  dryRun: {
    title: "enqueue 시점 거리 갱신 BFS 추적 (Dry-Run)",
    inputDescription: "maps = [[1, 0, 1], [1, 1, 1], [0, 1, 1]] (3×3 격자, 목표 (2, 2))",
    expectedOutput: "5",
    steps: [
      {
        step: 1,
        phase: "초기화",
        action: "start=(0,0), dist[0][0]=1",
        state: "Q = [(0,0)]",
        note: "시작 칸도 방문 수에 포함(1)",
      },
      {
        step: 2,
        phase: "pop (0,0)",
        action: "하단 (1,0)만 이동 가능 → dist[1][0]=2",
        state: "Q = [(1,0)]",
        note: "(0,1)은 벽(0)이라 스킵",
      },
      {
        step: 3,
        phase: "pop (1,0)",
        action: "우측 (1,1) 이동 → dist[1][1]=3",
        state: "Q = [(1,1)]",
        note: "(0,0)은 dist!=-1이므로 재방문 차단",
      },
      {
        step: 4,
        phase: "pop (1,1)",
        action: "(1,2), (2,1) 동시 확장 → dist=4 기록",
        state: "Q = [(1,2), (2,1)]",
        note: "두 갈래 모두 동일 거리 4",
      },
      {
        step: 5,
        phase: "pop (1,2)",
        action: "(2,2) 목표 도달 → dist[2][2]=5 즉시 반환",
        state: "return 5",
        note: "enqueue 시 조기 종료 시 (2,1) 확장 생략 가능",
      },
    ],
    resultSummary: "enqueue 시점 방문 처리로 중복 삽입 없이 거리 5로 목표 지점에 도달했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 9900,
      nCompletion: 4950,
      nameLength: 100,
      uniqueNames: 99,
      duplicateEntries: 0,
      missingName: "(98, 99)",
      description:
        "99×100(9,900칸) 지그재그 스네이크 미로(최단 경로 4,950칸) 최악 순회 케이스에서 표준 2D dist BFS와 1D 평탄화 BFS를 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case_snake_99x100", n: 9900, expected: "4950", status: "PASS", note: "스네이크 미로 4950칸" },
        ],
        benchmarks: [
          {
            approachKey: "dist_matrix",
            label: "Approach 2 · dist 2D BFS (ArrayDeque<int[]>)",
            complexity: "O(N · M)",
            runs: 20,
            meanMs: 0.4147,
            medianMs: 0.2013,
            minMs: 0.1865,
            p95Ms: 1.4878,
            maxMs: 1.9082,
            ratioVsBest: "3.15x",
          },
          {
            approachKey: "flat_packed",
            label: "Approach 3 · 1D 평탄화 원시 큐 BFS",
            complexity: "O(N · M)",
            runs: 20,
            meanMs: 0.1238,
            medianMs: 0.0639,
            minMs: 0.0476,
            p95Ms: 0.4289,
            maxMs: 0.4373,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서 1D 평탄화 원시 큐 BFS(0.064 ms)가 int[] 박싱 BFS(0.201 ms)보다 3.15배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 25, expected: "11", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_blocked", n: 25, expected: "-1", status: "PASS", note: "기본 예제 2 (도달 불가)" },
          { caseName: "case3_min_1x2", n: 2, expected: "2", status: "PASS", note: "최소 직사각형 1×2" },
          { caseName: "case4_min_blocked_2x1", n: 2, expected: "-1", status: "PASS", note: "최소 차단 2×1" },
          { caseName: "case5_open_100x100", n: 10000, expected: "199", status: "PASS", note: "100×100 빈 격자" },
        ],
        benchmarks: [
          {
            approachKey: "bfs_dist_matrix",
            label: "Approach 2 · dist 2D BFS",
            complexity: "O(N · M)",
            runs: 20,
            meanMs: 1.9501,
            medianMs: 1.9459,
            minMs: 1.942,
            p95Ms: 1.9774,
            maxMs: 1.9776,
            ratioVsBest: "1.52x",
          },
          {
            approachKey: "bfs_inplace",
            label: "Approach 2b · 2D 복사본 제자리 갱신",
            complexity: "O(N · M)",
            runs: 20,
            meanMs: 1.8935,
            medianMs: 1.8641,
            minMs: 1.8248,
            p95Ms: 2.0038,
            maxMs: 2.0446,
            ratioVsBest: "1.46x",
          },
          {
            approachKey: "bfs_flat_packed",
            label: "Approach 3 · 1D 평탄화 BFS",
            complexity: "O(N · M)",
            runs: 20,
            meanMs: 1.3863,
            medianMs: 1.2769,
            minMs: 1.2276,
            p95Ms: 1.8913,
            maxMs: 1.9408,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 1D 평탄화 BFS(1.28 ms)가 2D 튜플 BFS(1.95 ms)보다 1.52배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "스네이크 미로는 전체 9,900칸 중 4,950칸을 강제 순회하므로 평균적인 빈 격자(100×100)보다 더 엄격한 최악 부하 조건입니다.",
      "Java 1D 평탄화에서는 시작 칸 값이 1이고 미방문 통로도 1이므로, 시작점 자체로 되돌아오는 걸 막고 싶다면 flat[0]은 방문 전 1로 두어도 인접 칸 값이 2로 시작하기 때문에 문제없으나, 엄격하게 하려면 offset +2를 두고 마지막에 -2를 빼는 패턴을 씁니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-bidirectional-bfs",
      title: "격자가 2,000 × 2,000으로 커지고 장애물이 희소하다면?",
      interviewerQuestion:
        "격자가 2,000 × 2,000(400만 칸)으로 커졌을 때, 장애물이 적은 개방형 맵에서 탐색 칸 수를 줄이는 방법은 무엇인가요?",
      intent: "양방향 BFS(Bidirectional BFS)와 A* 휴리스틱 탐색의 적용 조건 비교",
      keyPoints: [
        "단방향 BFS는 반경 d의 원(O(d²)) 전체를 확장하지만, 출발지와 도착지가 모두 고정되어 있으므로 양쪽에서 동시에 확장하는 Bidirectional BFS는 탐색 면적을 약 절반(2 × (d/2)² = d²/2)으로 줄임",
        "유클리드/맨해튼 거리가 허용되는 A* 탐색을 사용하면 목표 방향으로 우선 탐색해 개방 격자에서 방문 칸을 크게 감소",
        "단, A*는 우선순위 큐 O(V log V) 오버헤드가 있어 미로가 꼬인 경우 BFS보다 느려질 수 있음",
      ],
      answerScript:
        "출발지 (0,0)과 도착지 (n-1,m-1)가 모두 고정되어 있으므로 양방향 BFS로 두 프론트가 만날 때 즉시 종료하면 개방 격자 탐색 면적을 약 절반으로 줄일 수 있습니다. 목표 방향성이 강할 때는 맨해튼 거리 휴리스틱의 A*도 유효하지만, 꼬인 미로에서는 힙 연산이 없는 양방향 BFS가 안정적입니다.",
      tradeoffNote: "양방향 BFS는 매 스텝 더 작은 큐 쪽만 1레벨 전체를 확장해야 최단거리가 보장됩니다.",
    },
    {
      id: "fu-2-wall-breaker",
      title: "벽을 최대 K번 부수고 지나갈 수 있는 조건이 추가된다면?",
      interviewerQuestion:
        "이동 도중 벽(0)을 최대 K번까지 부수고 통과할 수 있다는 조건이 붙으면 visited/dist 배열을 어떻게 확장해야 하나요?",
      intent: "상태 공간 확장(State-Space BFS: (r, c, broken_count)) 설계 능력 평가",
      keyPoints: [
        "같은 (r, c) 좌표라도 벽을 0번 부수고 온 상태와 1번 부수고 온 상태는 이후 도달 가능 영역이 다름",
        "visited/dist 차원을 3차원 `dist[r][c][k]` (또는 각 좌표에 최소 파괴 횟수 `minBroken[r][c]` 기록)로 확장",
        "시간복잡도는 O(N · M · K)이며, `minBroken` 최적화 시 공간은 O(N · M)으로 유지 가능(단, 더 적은 파괴 횟수로 늦게 도달한 경로도 허용해야 하므로 주의)",
      ],
      answerScript:
        "같은 (r, c)라도 벽을 부순 횟수 k에 따라 이후 도달 범위가 달라지므로 dist[r][c][k] 3차원 상태 공간 BFS로 확장합니다. 벽을 만났을 때 k < K이면 (nr, nc, k + 1) 상태로 전이하며 전체 시간·공간 복잡도는 O(N · M · K)가 됩니다.",
      tradeoffNote: "K가 클 때는 각 칸의 최소 파괴 횟수 minBroken[r][c]보다 작은 k만 재방문하는 2D 가지치기로 메모리를 줄일 수 있습니다.",
    },
    {
      id: "fu-3-weighted-grid",
      title: "칸마다 이동 비용(늪 3, 도로 1)이 달라진다면?",
      interviewerQuestion:
        "0/1 대신 각 칸을 밟는 데 드는 비용이 1~9까지 다양하게 주어진다면 BFS를 그대로 써도 될까요?",
      intent: "0-1 BFS vs 다익스트라(Dijkstra) 전환 판단 기준 확인",
      keyPoints: [
        "가중치가 1이 아닌 양수가 섞이면 먼저 도착한 경로가 더 비싼 칸을 거쳤을 수 있어 일반 BFS는 최단비용 보장 실패",
        "비용이 {0, 1} 두 종류뿐이라면 Deque를 쓰는 0-1 BFS(O(V))로 해결 가능",
        "1~9 등 임의 양의 정수 가중치라면 우선순위 큐 기반 다익스트라 O(V log V)로 전환 필수",
      ],
      answerScript:
        "가중치가 균일하지 않으면 큐의 FIFO 순서가 최소 비용을 보장하지 못해 일반 BFS는 오답을 냅니다. 비용이 1~9의 임의 양수라면 PriorityQueue 기반 다익스트라 O(N·M log(N·M))로 전환하며, {0, 1} 두 비용만 존재한다면 Deque를 쓰는 0-1 BFS로 O(N·M)을 유지합니다.",
      tradeoffNote: "간선 비용 상한 C가 작은 정수라면 Dial's Algorithm(버킷 큐)으로 O(N·M·C)에 처리할 수도 있습니다.",
    },
  ],
};
