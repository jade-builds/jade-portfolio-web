import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "graph-ranking",
  categoryId: "graph",
  title: "순위",
  level: 3,
  programmersId: "49191",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/49191",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (순위 확정 수학적 조건 도출 → 양방향 BFS vs Floyd-Warshall vs 비트마스크)",
    sessionGoal:
      "'나보다 확실히 강한 사람 수 + 나보다 확실히 약한 사람 수 == n - 1'이라는 순위 확정 필요충분조건을 세우고, 양방향 BFS · Floyd-Warshall 전이 폐포 · 비트셋/정수 비트마스크의 시간·캐시 특성을 실측 대조합니다.",
    timeAllocation: [
      { phase: "Step 1. 순위 확정 조건 & 제약 역산", minutes: "3 min" },
      { phase: "Step 2. 양방향 BFS → Floyd → Bitmask 구술", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "6 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "4 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(N · (N + E)) 양방향 BFS → O(N³) Floyd-Warshall → O(N³ / W) Bitset 전이 폐포",
    keyPattern: "Floyd-Warshall 전이 폐포 / 비트마스크 전이 (Transitive Closure)",
  },
  spec: {
    problemStatement: [
      "1번부터 n번까지 번호가 붙은 권투 선수 n명이 일대일 경기를 치렀습니다. 항상 실력이 높은 선수가 이기는 일관된 체계 아래, 일부 경기 결과 results ([이긴 선수, 진 선수])만 주어졌을 때 최종 순위를 정확히 확정할 수 있는 선수가 총 몇 명인지 구해야 합니다.",
      "특정 선수 i가 자신의 정확한 순위를 알 수 있으려면, 나머지 n - 1명의 모든 선수 j에 대해 'i가 j를 직간접적으로 이긴다' 또는 'j가 i를 직간접적으로 이긴다' 중 하나가 반드시 확정되어야 합니다. 승패 관계에는 모순(사이클)이 없다고 보장됩니다.",
      "선수 수 n은 1 이상 100 이하이고, 경기 결과 개수 E는 1 이상 4,500 이하입니다. A가 B를 이기고 B가 C를 이기면 A가 C를 이긴다는 전이 관계(Transitive Closure)를 모두 전파한 뒤 순위가 확정되는 선수 수를 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: "n = 5, results = [[4, 3], [4, 2], [3, 2], [1, 2], [2, 5]]",
        output: "2",
        explanation:
          "2번 선수는 1, 3, 4에게 지고 5를 이겨 4명이 확정되므로 4위가 확정됩니다. 5번은 2에게 졌고 2가 1, 3, 4에게 졌으므로 4명 모두에게 진 5위가 확정됩니다.",
      },
      {
        input: "n = 1, results = []",
        output: "1",
        explanation:
          "선수가 1명뿐일 때는 경기 결과가 없어도 나머지 0명과의 관계가 모두 확정되어 1위가 확정됩니다.",
      },
    ],
    summary:
      "단방향 승패 그래프 results에서 전이 폐포를 계산해 나머지 n-1명 모두와 승패 관계가 확정된 선수의 수를 반환하세요.",
    specSummary: {
      goal: "전이적 승패 관계가 나머지 n-1명 모두와 확정된 선수 수 반환",
      input: "선수 수 n (1 ≤ n ≤ 100), 승패 쌍 results (1 ≤ E ≤ 4,500)",
      output: "정확한 순위를 확정할 수 있는 선수의 총 수 int",
      keyConstraints: [
        "1 ≤ n ≤ 100",
        "1 ≤ E ≤ 4,500",
        "모순 없는 DAG",
        "win + lose == n - 1",
      ],
    },
    deductionFormula: {
      constraint: "n = 100, E = 4,500 (밀집 DAG)",
      budget: "N³ = 10⁶ 연산 · L1 캐시 10KB 내",
      targetComplexity: "O(N³) Floyd / O(N²·⌈N/W⌉) Bitmask",
    },
    edgeCaseMatrix: [
      {
        caseName: "N=1 최소 경계",
        sampleInput: "n=1, results=[]",
        handling: "나머지 0명 확정(0 == 1-1) 조건으로 즉시 1 반환",
      },
      {
        caseName: "간선 0개 다수 선수",
        sampleInput: "n=5, results=[]",
        handling: "아무 쌍도 비교 불가 → 전원 known=0으로 0 반환",
      },
      {
        caseName: "완전 사슬 그래프",
        sampleInput: "n=100, 1>2>...>100",
        handling: "경유지 k 최외곽 루프로 99단계 전이 누락 없이 100 반환",
      },
      {
        caseName: "중복 경기 결과",
        sampleInput: "동일 [w, l] 반복 입력",
        handling: "boolean / 비트 OR 대입의 멱등성으로 자동 중복 무효화",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "초기 간선 반영 · 5개 경기 결과",
        arrayTitle: "선수 1..5 확정 상대 수 (known)",
        items: [
          { value: "1", state: "idle" },
          { value: "2", state: "active" },
          { value: "3", state: "idle" },
          { value: "4", state: "idle" },
          { value: "5", state: "idle" },
        ],
        mapState: [
          { key: "1_known", count: 1 },
          { key: "2_known", count: 4, delta: "inc" },
          { key: "3_known", count: 2 },
          { key: "4_known", count: 2 },
          { key: "5_known", count: 1 },
        ],
        note: "직접 결과 [4,3],[4,2],[3,2],[1,2],[2,5] 기록 → 2번은 이미 4명 확정",
      },
      {
        step: 2,
        label: "k = 1 경유 전파",
        arrayTitle: "선수 1..5 확정 상대 수 (known)",
        items: [
          { value: "1", state: "active" },
          { value: "2", state: "done" },
          { value: "3", state: "idle" },
          { value: "4", state: "idle" },
          { value: "5", state: "idle" },
        ],
        mapState: [
          { key: "1_known", count: 1 },
          { key: "2_known", count: 4 },
          { key: "5_known", count: 1 },
        ],
        note: "1번을 이긴 선수가 없어 win[*][1] 부재 → 신규 전이 없음",
      },
      {
        step: 3,
        label: "k = 2 경유 전파 · (1,3,4 → 2 → 5)",
        arrayTitle: "선수 1..5 확정 상대 수 (known)",
        items: [
          { value: "1", state: "active" },
          { value: "2", state: "done" },
          { value: "3", state: "active" },
          { value: "4", state: "active" },
          { value: "5", state: "active" },
        ],
        mapState: [
          { key: "1_known", count: 2, delta: "inc" },
          { key: "3_known", count: 3, delta: "inc" },
          { key: "4_known", count: 3, delta: "inc" },
          { key: "5_known", count: 4, delta: "inc" },
        ],
        note: "2번 경유로 1>5, 3>5, 4>5 확정 → 5번이 1,3,4에게 패배 확정(known=4)",
      },
      {
        step: 4,
        label: "k = 3, 4, 5 경유 전파 완료",
        arrayTitle: "선수 1..5 확정 상대 수 (known)",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "done" },
          { value: "4", state: "done" },
          { value: "5", state: "done" },
        ],
        mapState: [
          { key: "1_known", count: 2, delta: "remain" },
          { key: "2_known", count: 4, delta: "remain" },
          { key: "3_known", count: 3, delta: "remain" },
          { key: "4_known", count: 3, delta: "remain" },
          { key: "5_known", count: 4, delta: "remain" },
        ],
        note: "1·3·4 상호 간 승패 정보 부재로 추가 전이 없이 폐포 완료",
      },
      {
        step: 5,
        label: "최종 집계 · known == n - 1 (4명)",
        arrayTitle: "순위 확정 선수 판별 (2번=4위, 5번=5위)",
        items: [
          { value: "1", state: "idle" },
          { value: "2", state: "missing" },
          { value: "3", state: "idle" },
          { value: "4", state: "idle" },
          { value: "5", state: "missing" },
        ],
        mapState: [
          { key: "2_rank4", count: 4, delta: "remain" },
          { key: "5_rank5", count: 4, delta: "remain" },
          { key: "answer", count: 2, delta: "remain" },
        ],
        note: "나머지 4명과 모두 확정된 2번·5번 총 2명 반환",
      },
    ],
    signature: {
      java: "int solve(int n, int[][] results)",
      python: "def solve(n: int, results: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "n: 선수 수 (1 ≤ n ≤ 100)",
        "results: [winner, loser] 단방향 승패 쌍 배열 (1 ≤ len ≤ 4,500)",
      ],
      output: "정확한 순위를 확정할 수 있는 선수의 수",
    },
    constraints: [
      {
        label: "선수 수 n",
        value: "1 ≤ n ≤ 100",
        implication: "N³ = 10⁶이므로 O(N³) Floyd-Warshall 전이 폐포가 충분히 고속 동작",
      },
      {
        label: "경기 결과 수 E",
        value: "1 ≤ E ≤ 4,500",
        implication: "단방향 DAG에서 최대 간선 n(n-1)/2 = 4,950개까지 가능 → 밀집 그래프 가능성 높음",
      },
      {
        label: "모순 없음 (DAG)",
        value: "A > B, B > C ⇒ A > C (사이클 없음)",
        implication: "어떤 선수 쌍에서도 동시에 승·패 양방향 도달 불가 → 도달 승수 + 피도달 패수 == n - 1이 정확",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: O(N³) Floyd-Warshall 및 O(N² · (N/W)) 비트마스크 전이 폐포",
      rationale: [
        "순위 확정 조건은 '자신 제외 n - 1명의 모든 선수와 전이적 승패 경로가 존재하는가'입니다.",
        "정점마다 승 그래프·패 그래프 BFS를 돌리면 O(N(N + E))로, E ≈ N²/2인 밀집 그래프에서는 O(N³)이 됩니다.",
        "Floyd-Warshall 전이 폐포 `if (win[i][k] && win[k][j]) win[i][j] = true`는 N=100에서 10⁶회 boolean 연산만 수행해 매우 빠르며, Python에서는 100비트 정수 비트마스크 `win[i] |= win[k]`로 O(N²) 수준까지 가속할 수 있습니다.",
      ],
    },
    edgeCases: [
      "n = 1, results = [] → 나머지 0명 모두 확정(0 == 1 - 1) → 1 반환",
      "n = 5, results = [] → 아무도 확정 불가 → 0 반환",
      "일직선 토너먼트 사슬(n=100, 1>2>...>100) → 전원 순위 확정 → 100 반환",
      "중복 경기 결과 [w, l]가 여러 번 들어온 경우 → boolean/비트셋 대입이므로 자동 멱등(idempotent) 처리",
    ],
    examples: [
      {
        label: "예시 1 (n=1 최소 경계)",
        input: "n = 1, results = []",
        output: "1",
        note: "1명뿐이므로 자동으로 1위 확정",
      },
      {
        label: "예시 2 (완전 사슬 n=100)",
        input: "n = 100, results = [[1,2],[2,3],...,[99,100]]",
        output: "100",
        note: "전이 폐포가 99단계까지 정상 전파되는지 검증",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-bfs",
      stepLabel: "Approach 1 · Baseline",
      title: "정점별 정방향(승)·역방향(패) BFS/DFS 탐색",
      verdict: "baseline",
      timeComplexity: "O(N · (N + E))",
      spaceComplexity: "O(N + E)",
      summary:
        "각 선수 i에 대해 이긴 상대 방향 그래프와 진 상대 방향 그래프를 각각 BFS로 탐색해 도달 정점 수 합이 n - 1인지 확인합니다.",
      interviewScript:
        "각 선수 입장에서 '내가 직간접으로 이기는 사람 수'와 '나를 직간접으로 이기는 사람 수'의 합이 n - 1이면 순위가 확정됩니다. 정방향·역방향 인접 리스트를 만들고 각 정점마다 BFS를 2번씩 수행하면 O(N(N + E))에 풀 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "E ≈ 4,500 밀집 그래프에서 정점마다 수천 간선을 반복 순회하는 중복 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "N ≤ 100이므로 인접 행렬 Floyd-Warshall로 간접 승패를 한 번에 전파.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N(N + E)) · 밀집 DAG 기준 Java 0.876 ms(Floyd 대비 4.79x 느림).",
        },
      ],
      pros: [
        "희소 그래프 유리: E ≪ N²이고 N ≥ 1,000일 때 N³ 행렬보다 빠름",
        "직관적 모델링: 정방향(승)·역방향(패) 도달 정점 합산을 직접 구현",
      ],
      cons: [
        "밀집 그래프 중복: E ≈ 4,500에서 매 정점 BFS 반복으로 Java 4.79x 느림",
      ],
      snippetLang: "java",
      snippetCode: `for (int i = 1; i <= n; i++) {
    int winCount = bfsCount(i, winAdj);
    int loseCount = bfsCount(i, loseAdj);
    if (winCount + loseCount == n - 1) ans++;
}`,
    },
    {
      id: "approach-2-floyd",
      stepLabel: "Approach 2 · 1차 개선 (Java 실측 최고)",
      title: "Floyd-Warshall 전이 폐포 (boolean[N+1][N+1])",
      verdict: "improved",
      timeComplexity: "O(N³)",
      spaceComplexity: "O(N²)",
      summary:
        "경유지 k를 가장 바깥 루프로 두고 `win[i][k] && win[k][j]`이면 `win[i][j] = true`를 전파합니다. Java에서는 N=100 크기의 원시 2차원 boolean 배열이 L1 캐시에 완전히 올라가 실측 최고 속도(0.1830 ms)를 기록했습니다.",
      interviewScript:
        "n ≤ 100으로 작고 간선이 최대 4,500개까지 밀집될 수 있으므로 인접 행렬 기반 Floyd-Warshall 전이 폐포가 매우 깔끔합니다. 핵심 실수 포인트는 중간 경유 정점 `k`를 반드시 가장 바깥 루프에 두어야 모든 길이의 전이 경로가 누락 없이 전파된다는 점입니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Python 순수 3중 루프는 바이트코드 해석 비용 때문에 9.87 ms로 느림.",
        },
        {
          cue: "전환 아이디어",
          text: "Java는 10KB boolean[][] L1 캐시 적중 활용, Python은 비트마스크 OR 적용.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N³) · N=100 Java 실측 0.1830 ms로 BitSet(0.296 ms)보다 빠른 최고속.",
        },
      ],
      pros: [
        "극강의 간결함: 15줄 내외 구현 · 중복 간선 자동 멱등 처리",
        "Java L1 캐시 최고속: 100×100 배열이 L1에 올라가 실측 0.1830 ms (최고)",
      ],
      cons: [
        "Python 루프 부하: 인터프리터 3중 루프 오버헤드로 9.87 ms 소요",
        "대규모 확장 한계: N ≥ 1,000 시 O(N³) 시간 및 O(N²) 공간 부담",
      ],
      snippetLang: "java",
      snippetCode: `for (int k = 1; k <= n; k++) {
    for (int i = 1; i <= n; i++) {
        if (!win[i][k]) continue;
        for (int j = 1; j <= n; j++) {
            if (win[k][j]) win[i][j] = true;
        }
    }
}`,
    },
    {
      id: "approach-3-bitmask",
      stepLabel: "Approach 3 · 최적 풀이 (워드 병렬 전이)",
      title: "비트셋 / 정수 비트마스크 전이 폐포 (O(N³ / W))",
      verdict: "optimal",
      timeComplexity: "O(N² · ⌈N/W⌉)",
      spaceComplexity: "O(N · ⌈N/W⌉)",
      summary:
        "가장 안쪽 `j` 루프(1..N)를 비트 OR(`win[i] |= win[k]`) 단일 연산으로 압축합니다. Python에서는 100비트 정수의 C 레벨 비트 연산으로 6.24배 가속(1.58 ms)되며, N이 수천 명으로 늘어나도 워드 크기 W(64비트)만큼 빠릅니다.",
      interviewScript:
        "Floyd-Warshall의 가장 안쪽 `j` 루프는 결국 `win[i]` 행 전체에 `win[k]` 행을 비트 OR 하는 연산입니다. Python에서는 임의 정밀도 정수를 비트마스크로 쓰면 3중 루프가 2중 루프로 줄어 실측 6.24배 빨라집니다. Java에서도 N이 수백~수천 명으로 커지면 `BitSet`이나 `long[]` 비트 패킹이 대폭 유리해집니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "N ≤ 100 Java에서는 `BitSet` 202개 객체 오버헤드(0.296 ms)가 raw 배열보다 약간 큼.",
        },
        {
          cue: "전환 아이디어",
          text: "가장 안쪽 `j` 루프를 단일 비트 OR(`win[i] |= win[k]`)로 워드 병렬화.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²·⌈N/W⌉) · Python 1.58 ms(Floyd 6.24x↑, BFS 2.51x↑) 실측 최고.",
        },
      ],
      pros: [
        "Python 최고속: Floyd 대비 6.24x, BFS 대비 2.51x 빠른 1.58 ms 달성",
        "대규모 확장성: N=500~2,000 이상에서 워드 크기(64비트)만큼 압도적 가속",
      ],
      cons: [
        "소규모 Java 오버헤드: N=100 이하에서는 BitSet 객체 접근(0.296 ms)이 boolean[][](0.183 ms)보다 느림",
      ],
      snippetLang: "python",
      snippetCode: `for k in range(n):
    bit_k = 1 << k
    wk = win[k]
    for i in range(n):
        if win[i] & bit_k:
            win[i] |= wk`,
    },
  ],
  implementations: [
    {
      id: "java-floyd",
      language: "java",
      approachId: "approach-2-floyd",
      label: "Approach 2 · Floyd-Warshall boolean[][] (Java 권장)",
      complexity: "O(N³) time / O(N²) space",
      notes: "N ≤ 100에서 L1 캐시 친화적이며 `if (!win[i][k]) continue;` 분기로 희소 행을 건너뜁니다. 실측 0.1830 ms.",
      code: `public class Solution {
    public int solve(int n, int[][] results) {
        boolean[][] win = new boolean[n + 1][n + 1];
        for (int[] r : results) {
            win[r[0]][r[1]] = true;
        }

        for (int k = 1; k <= n; k++) {
            for (int i = 1; i <= n; i++) {
                if (!win[i][k]) continue;
                for (int j = 1; j <= n; j++) {
                    if (win[k][j]) {
                        win[i][j] = true;
                    }
                }
            }
        }

        int ans = 0;
        for (int i = 1; i <= n; i++) {
            int known = 0;
            for (int j = 1; j <= n; j++) {
                if (i != j && (win[i][j] || win[j][i])) {
                    known++;
                }
            }
            if (known == n - 1) ans++;
        }
        return ans;
    }
}`,
    },
    {
      id: "java-bitset",
      language: "java",
      approachId: "approach-3-bitmask",
      label: "Approach 3 · BitSet 전이 폐포 (대규모 N 확장용)",
      complexity: "O(N³ / 64) time / O(N² / 64) space",
      notes: "N이 500 이상으로 커질 때 가장 강력한 BitSet 전이 폐포 구현입니다. N=100 실측 0.2964 ms.",
      code: `import java.util.BitSet;

public class Solution {
    public int solveBitSet(int n, int[][] results) {
        BitSet[] win = new BitSet[n + 1];
        BitSet[] lose = new BitSet[n + 1];
        for (int i = 1; i <= n; i++) {
            win[i] = new BitSet(n + 1);
            lose[i] = new BitSet(n + 1);
        }
        for (int[] r : results) {
            win[r[0]].set(r[1]);
            lose[r[1]].set(r[0]);
        }

        for (int k = 1; k <= n; k++) {
            for (int i = 1; i <= n; i++) {
                if (win[i].get(k)) win[i].or(win[k]);
                if (lose[i].get(k)) lose[i].or(lose[k]);
            }
        }

        int ans = 0;
        for (int i = 1; i <= n; i++) {
            if (win[i].cardinality() + lose[i].cardinality() == n - 1) {
                ans++;
            }
        }
        return ans;
    }
}`,
    },
    {
      id: "python-bitmask",
      language: "python",
      approachId: "approach-3-bitmask",
      label: "Approach 3 · 정수 비트마스크 전이 폐포 (Python 권장)",
      complexity: "O(N² · ⌈N/W⌉) time / O(N) space",
      notes: "Python 3.10+ int.bit_count()와 C-level 비트 OR로 N=100 밀집 그래프를 1.5818 ms에 처리합니다.",
      code: `def solve(n: int, results: list[list[int]]) -> int:
    win = [0] * n
    for w, l in results:
        win[w - 1] |= 1 << (l - 1)

    for k in range(n):
        bit_k = 1 << k
        wk = win[k]
        for i in range(n):
            if win[i] & bit_k:
                win[i] |= wk

    lose = [0] * n
    for i in range(n):
        mask = win[i]
        bit_i = 1 << i
        while mask:
            lsb = mask & -mask
            j = lsb.bit_length() - 1
            lose[j] |= bit_i
            mask ^= lsb

    return sum(1 for i in range(n) if (win[i] | lose[i]).bit_count() == n - 1)`,
    },
  ],
  dryRun: {
    title: "Floyd-Warshall 전이 폐포 & 순위 확정 추적 (Dry-Run)",
    inputDescription: "n = 5, results = [[4, 3], [4, 2], [3, 2], [1, 2], [2, 5]]",
    expectedOutput: "2",
    steps: [
      {
        step: 1,
        phase: "초기 인접 행렬",
        action: "직접 경기 결과 기록",
        state: "win[1]={2}, win[2]={5}, win[3]={2}, win[4]={2,3}, win[5]={}",
        note: "초기 간선 5개 반영",
      },
      {
        step: 2,
        phase: "k = 2 전파",
        action: "i→2 이고 2→5 이므로 1→5, 3→5, 4→5 추가",
        state: "win[1]={2,5}, win[3]={2,5}, win[4]={2,3,5}",
        note: "2번을 경유해 5번과의 간접 승패가 모두 확정!",
      },
      {
        step: 3,
        phase: "k = 3, 4, 5 전파",
        action: "추가 전이 없음 (4→3→2→5 이미 포함)",
        state: "전이 폐포 완료",
        note: "1, 3, 4 상호 간에는 승패 미확정",
      },
      {
        step: 4,
        phase: "known 카운트 집계",
        action: "각 선수 i의 win 수 + lose 수 확인",
        state: "1: 2명, 2: 4명(확정!), 3: 3명, 4: 3명, 5: 4명(확정!)",
        note: "known == 4(n-1)인 선수는 2번(4위)과 5번(5위) 총 2명",
      },
    ],
    resultSummary: "k=2 경유 전파로 1,3,4→5가 연결되어 2번과 5번의 순위 확정을 정확히 탐지했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100,
      nCompletion: 4500,
      nameLength: 3,
      uniqueNames: 100,
      duplicateEntries: 0,
      missingName: "69",
      description:
        "최대 제약 n=100, E=4,500 밀집 DAG(정답 69명 확정) 및 n=100 사슬 그래프(정답 100)에서 양방향 BFS, Floyd-Warshall, 비트셋/비트마스크를 20회 반복 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "2", status: "PASS", note: "기본 예제" },
          { caseName: "case2_min_n1", n: 1, expected: "1", status: "PASS", note: "최소 경계 N=1" },
          { caseName: "case5_dense_100_4500", n: 100, expected: "69", status: "PASS", note: "N=100, E=4,500 밀집 DAG" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_bfs",
            label: "Approach 1 · 정점별 양방향 BFS",
            complexity: "O(N(N+E))",
            runs: 20,
            meanMs: 0.8835,
            medianMs: 0.8761,
            minMs: 0.8652,
            p95Ms: 0.9069,
            maxMs: 0.9791,
            ratioVsBest: "4.79x",
          },
          {
            approachKey: "approach2_floyd",
            label: "Approach 2 · Floyd boolean[][]",
            complexity: "O(N³)",
            runs: 20,
            meanMs: 0.1843,
            medianMs: 0.183,
            minMs: 0.1828,
            p95Ms: 0.1852,
            maxMs: 0.2056,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "approach3_bitset",
            label: "Approach 3 · BitSet 전이 폐포",
            complexity: "O(N³/64)",
            runs: 20,
            meanMs: 0.491,
            medianMs: 0.2964,
            minMs: 0.2739,
            p95Ms: 0.8544,
            maxMs: 0.9285,
            ratioVsBest: "1.62x",
          },
        ],
        takeaway: "N=100 규모에서는 L1 캐시에 완전히 적중하는 boolean[][] Floyd(0.183 ms)가 BitSet(0.296 ms) 및 BFS(0.876 ms)보다 빨랐습니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "2", status: "PASS", note: "기본 예제" },
          { caseName: "case2_min_n1", n: 1, expected: "1", status: "PASS", note: "최소 경계 N=1" },
          { caseName: "case3_empty_n5", n: 5, expected: "0", status: "PASS", note: "간선 0개" },
          { caseName: "case4_chain_100", n: 100, expected: "100", status: "PASS", note: "N=100 완전 사슬" },
          { caseName: "case5_dense_100_4500", n: 100, expected: "69", status: "PASS", note: "N=100, E=4,500 밀집 DAG" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_bfs",
            label: "Approach 1 · 정점별 양방향 BFS",
            complexity: "O(N(N+E))",
            runs: 20,
            meanMs: 5.1374,
            medianMs: 3.9739,
            minMs: 3.4345,
            p95Ms: 10.2066,
            maxMs: 11.4801,
            ratioVsBest: "2.51x",
          },
          {
            approachKey: "approach2_floyd",
            label: "Approach 2 · Floyd 3중 루프",
            complexity: "O(N³)",
            runs: 20,
            meanMs: 12.3716,
            medianMs: 9.8675,
            minMs: 5.7236,
            p95Ms: 23.958,
            maxMs: 31.241,
            ratioVsBest: "6.24x",
          },
          {
            approachKey: "approach3_bitmask",
            label: "Approach 3 · 정수 비트마스크 전이",
            complexity: "O(N² · ⌈N/W⌉)",
            runs: 20,
            meanMs: 2.4149,
            medianMs: 1.5818,
            minMs: 1.4539,
            p95Ms: 4.8897,
            maxMs: 5.01,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서는 3중 루프 Floyd(9.87 ms) 대신 정수 비트마스크 전이(1.58 ms)가 6.24배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Java와 Python의 승자가 갈린 이유가 명확합니다: Java는 100×100 boolean 배열(10 KB)이 CPU L1 캐시에 통째로 들어가며 내부 루프 비용이 극소화되는 반면, BitSet은 202개 객체 및 2-word 루프 호출 비용이 더 컸습니다.",
      "반면 Python은 3중 루프 바이트코드 해석 비용이 크므로, 안쪽 루프를 C 레벨 정수 비트 OR(`win[i] |= wk`)로 치환한 비트마스크 풀이가 압도적인 성능을 냈습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-floyd-loop-order",
      title: "Floyd-Warshall에서 k 루프를 안쪽에 두면 발생하는 버그",
      interviewerQuestion:
        "for (i) for (j) for (k) 순서로 루프를 작성하면 어떤 반례에서 틀리나요?",
      intent: "DP 점화식 상태 순서(경유 집합 {1..k})의 원리를 정확히 아는지 검증",
      keyPoints: [
        "k를 가장 바깥에 두어야 `k번째 경유 정점을 쓰기 전에 i→k와 k→j 경로가 1..k-1 경유로 완성`됨",
        "예: 1→3→4→2 사슬에서 (i=1, j=2)를 k=3일 때 먼저 확인하면 아직 3→2(4 경유)가 계산되지 않아 `1→2` 연결을 영영 놓치게 됨",
      ],
      answerScript:
        "k를 안쪽에 두면 `i→k`와 `k→j` 경로가 다른 경유 정점을 거쳐 완성되기 전에 `win[i][j]`를 판정해 버립니다. 예를 들어 `1→3→4→2`에서 `k=3`일 때 `3→2`가 아직 미완성이고 `k=4`일 때 `1→4`가 미완성이라 결국 `win[1][2]`가 누락됩니다.",
      tradeoffNote: "따라서 경유 집합 `{1..k}`를 확장하는 수학적 귀납법이 성립하려면 반드시 `k`가 최외곽 루프여야 합니다.",
    },
    {
      id: "fu-2-topo-dag-dp",
      title: "N = 2,000, E = 20,000일 때 위상정렬 + BitSet DAG DP",
      interviewerQuestion:
        "선수가 2,000명이고 모순 없는 경기 결과만 있다면 O(N³) 대신 더 빠른 전이 폐포 방법이 있나요?",
      intent: "DAG 특성을 활용한 위상정렬 기반 비트셋 병합 O(N + E · ⌈N/W⌉) 이해도 평가",
      keyPoints: [
        "모순이 없으므로 그래프는 반드시 DAG(비순환 방향 그래프)",
        "위상정렬 역순(리프 → 루트)으로 `win[u] |= win[v]`를 모든 간선 `(u, v)`에 대해 딱 1번씩만 OR하면 전체 O((N + E) · ⌈N/W⌉)에 전이 폐포 완성!",
      ],
      answerScript:
        "모순 없는 경기 결과는 사이클이 없는 DAG이므로 위상정렬이 가능합니다. 위상정렬 역순으로 각 간선 `(u, v)`마다 `win[u] |= win[v]`를 한 번씩만 OR하면 간선 수에 비례하는 `O((V + E) · ⌈V/64⌉)` 시간에 전이 폐포를 완성합니다.",
      tradeoffNote: "모순(사이클) 탐지가 추가 요구되더라도 위상정렬 진입차수 잔여 정점 여부로 동시에 검증할 수 있습니다.",
    },
    {
      id: "fu-3-exact-rank-interval",
      title: "순위가 확정되지 않은 선수도 '가능한 순위 범위 [minRank, maxRank]'를 구하려면?",
      interviewerQuestion:
        "단순히 확정 선수 수만 세는 것이 아니라, 모든 선수에 대해 '가능한 최고 순위와 최저 순위 범위'를 출력하라면 전이 폐포 결과를 어떻게 해석하나요?",
      intent: "부분 순서 집합(Poset)에서 이긴 수·진 수 기반 순위 상하한 도출",
      keyPoints: [
        "선수 `i`를 이긴 확정 상위자 수를 `loseCount`(= 나에게 이긴 사람 수), 내가 이긴 확정 하위자 수를 `winCount`라 정의",
        "선수 `i`의 가능한 최고 순위는 `loseCount + 1`, 가능한 최저 순위는 `n - winCount`",
        "두 값이 같을 때(`loseCount + 1 == n - winCount`, 즉 `winCount + loseCount == n - 1`)가 정확히 순위가 하나로 확정되는 조건과 일치",
      ],
      answerScript:
        "전이 폐포로 구한 확정 상위자 수 `loseCount[i]`와 확정 하위자 수 `winCount[i]`를 이용하면 됩니다. `i`보다 앞설 사람이 최소 `loseCount[i]`명이므로 최고 순위는 `loseCount[i] + 1`, 뒤질 사람이 최소 `winCount[i]`명이므로 최저 순위는 `n - winCount[i]`입니다.",
      tradeoffNote: "이 문제의 확정 조건 `winCount + loseCount == n - 1`은 결국 최고 순위와 최저 순위가 일치하는 특수 경우입니다.",
    },
  ],
};
