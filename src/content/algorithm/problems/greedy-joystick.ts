import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "greedy-joystick",
  categoryId: "greedy",
  title: "조이스틱",
  level: 2,
  programmersId: "42860",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42860",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (상하·좌우 비용 분리 → 반례 격파 → 투 포인터 최적화)",
    sessionGoal:
      "알파벳 변경(상하)과 커서 이동(좌우)이 독립적임을 분리해 증명하고, 단순 최근접 'non-A' 탐욕이 실패하는 반례를 짚어 연속 'A' 구간 우회(최대 1회 꺾기) 공식을 유도합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 반례 도출", minutes: "4 min" },
      { phase: "Step 2. 상하/좌우 분리 & 꺾기 증명", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(N · 2^N) → O(N²) → O(N)",
    keyPattern: "상하·좌우 비용 분리 + 연속 'A' 구간 꺾기",
  },
  spec: {
    problemStatement: [
      "길이 N의 'A'로만 초기화된 문자열에서 조이스틱을 조작해 목표 대문자 문자열 name을 완성하는 데 필요한 최소 조작 횟수를 구해야 합니다. 커서는 인덱스 0에서 시작하며 상/하 조작으로 현재 위치 알파벳을 변경(A↔Z 순환 포함)하고, 좌/우 조작으로 커서를 원형 배열처럼 이동(0에서 왼쪽→N-1, N-1에서 오른쪽→0)할 수 있습니다.",
      "상/하 조작 횟수는 각 인덱스 i에서 목표 문자와 'A' 사이의 최단 거리 min(c - 'A', 'Z' - c + 1)의 합으로 유일하게 결정되며 이동 순서와 무관합니다. 따라서 문제의 본질은 'A'가 아닌 모든 인덱스를 최소 한 번씩 방문하는 최단 커서 이동 거리를 구하는 것입니다.",
      "단순히 매번 현재 위치에서 가장 가까운 미완성 문자로 이동하는 탐욕 알고리즘은 좌우 왕복에서 손해를 보는 반례가 존재합니다. 모든 유효한 최단 경로는 한 방향으로 직진하거나 특정 지점에서 최대 1번 방향을 꺾는 형태뿐이므로, 모든 연속 'A' 구간을 건너뛰는 꺾기 후보를 비교해 최솟값을 확정해야 합니다.",
    ],
    sampleCases: [
      {
        input: 'name = "JEROEN"',
        output: "56",
        explanation: "상하 조작 합 51회 + 좌우 직진 5회 = 56회입니다.",
      },
      {
        input: 'name = "JAN"',
        output: "23",
        explanation: "J(9) → 왼쪽 이동 1회 → N(13) = 총 23회입니다.",
      },
    ],
    summary:
      "원형 커서와 순환 알파벳 조작으로 목표 문자열을 만드는 최소 횟수를 구하며, 연속된 'A' 구간을 우회하는 좌우 커서 방향 전환이 핵심인 문제입니다.",
    signature: {
      java: "int solve(String name)",
      python: "def solve(name: str) -> int:",
    },
    inputOutput: {
      input: ["name: 알파벳 대문자로 이루어진 목표 문자열 (길이 1 ≤ N ≤ 20)"],
      output: "목표 문자열을 완성하기 위한 조이스틱 최소 조작 횟수",
    },
    constraints: [
      {
        label: "문자열 길이 N",
        value: "1 ≤ N ≤ 20",
        implication: "N≤20이라 상태공간 BFS도 동작할 수 있으나, O(N) 구간 우회 풀이가 메모리·속도 면에서 압도적",
      },
      {
        label: "문자 집합",
        value: "영문 대문자 A~Z (26자)",
        implication: "상하 비용은 min(ch - 'A', 26 - (ch - 'A'))로 O(1) 계산",
      },
      {
        label: "커서 원형성",
        value: "0에서 왼쪽 이동 시 N - 1",
        implication: "최대 1번 방향 전환 시 오른쪽 i까지 갔다가 돌아가거나(2i + N - next), 왼쪽 먼저 갔다가 돌아오는(i + 2(N - next)) 두 경우 존재",
      },
    ],
    complexityDeduction: {
      headline: "목표 시간복잡도: O(N) (공간 O(1))",
      rationale: [
        "어떤 방문 경로든 2번 이상 방향을 꺾으면 중복 구간이 3회 이상 밟혀 직진 또는 1회 꺾기보다 항상 손해입니다.",
        "따라서 가능한 최적 경로는 ① 오른쪽 직진(N-1) ② 0→i 찍고 되돌아 왼쪽으로 next까지(2i + N - next) ③ 0→왼쪽으로 next 찍고 되돌아 i까지(i + 2(N - next))뿐입니다.",
        "next 포인터는 i에 대해 단조 증가하므로 전체 시간복잡도는 O(N)입니다.",
      ],
    },
    edgeCases: [
      "전부 'A'인 경우(\"AAAAA\"): i=0일 때 next=N이므로 2*0 + (N - N) = 0이 도출되어야 함(N-1=4로 초기화했더라도 덮어씀)",
      "왼쪽 먼저 갔다 돌아오는 경우가 더 짧은 경우(\"ABAAAAAAAAABB\"): 오른쪽 1칸(2*1+2=4)보다 왼쪽 2칸 왕복(1+2*2=5) vs 오른쪽 1칸 왕복(4) 비교",
      "\"BBBBAAAABA\": 길이 10에서 i=3, next=8일 때 2*3+2=8 vs 3+2*2=7 → 왼쪽 먼저 갔다 오는 7이 최소",
      "단일 문자(\"Z\"): N=1 → N-1=0, 상하 1회 = 총 1회",
    ],
    examples: [
      {
        label: "예시 1 (왼쪽 먼저 꺾기 우세)",
        input: 'name = "BBBBAAAABA"',
        output: "12",
        note: "상하 5 + 좌우 min(9, 2*3+2=8, 3+2*2=7) = 12",
      },
      {
        label: "예시 2 (전부 A)",
        input: 'name = "AAAAA"',
        output: "0",
        note: "이동도 변경도 불필요",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-bfs",
      stepLabel: "Approach 1 · Baseline",
      title: "비트마스크 상태공간 BFS",
      verdict: "baseline",
      timeComplexity: "O(N · 2^N)",
      spaceComplexity: "O(N · 2^N)",
      summary:
        "현재 커서 위치와 방문 완료한 non-'A' 비트마스크 `(pos, mask)`를 상태로 두고 BFS로 최소 이동 거리를 탐색합니다.",
      interviewScript:
        "좌우 커서 이동의 예외를 놓치지 않기 위해 먼저 상태 `(pos, visitedMask)`에 대한 최단거리 BFS를 떠올릴 수 있습니다. 하지만 N=20이면 상태 수가 최대 20 × 2²⁰ ≈ 2,000만 개에 달해 메모리와 시간 부담이 큽니다. 대신 최적 경로가 방향을 최대 1번만 꺾는다는 기하학적 성질을 이용하면 O(N)으로 축소할 수 있습니다.",
      pros: ["방향 전환 규칙을 증명하지 않고도 모든 이동 조합을 검증하는 기준선으로 유용"],
      cons: ["Java 기준 boolean[20][1<<20] 할당만 ~20MB 소요, 실측 6.04 ms (O(N) 대비 1,725x 느림)"],
      snippetLang: "python",
      snippetCode: `# (pos, visited_mask) 최단 거리 BFS (N이 작을 때 검증용)
q = deque([(0, start_mask, 0)])
while q:
    pos, mask, dist = q.popleft()
    for nxt in ((pos + 1) % n, (pos - 1 + n) % n):
        nmask = mask | ((1 << nxt) if name[nxt] != "A" else 0)
        if nmask == target_mask:
            return vertical + dist + 1`,
    },
    {
      id: "approach-2-turn-scan",
      stepLabel: "Approach 2 · 1차 개선",
      title: "모든 중단점 (i, j) 쌍 꺾기 검사",
      verdict: "improved",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(1)",
      summary:
        "0에서 오른쪽으로 i까지 처리하고, 나머지 구간 [i+1, N-1] 중 처음으로 'A'가 아닌 위치 next를 매번 선형 탐색해 왕복 비용을 계산합니다.",
      interviewScript:
        "최근접 문자만 쫓아가면 'ABABAAAAABA' 같은 반례에서 틀립니다. 따라서 모든 인덱스 i를 오른쪽 끝점으로 가정하고, i 이후 연속된 'A'가 끝나는 지점 next를 찾아 두 가지 꺾기 비용(2i + N - next, i + 2(N - next))을 모두 비교하겠습니다.",
      pros: ["추가 메모리 O(1)", "상태공간 폭발 없이 모든 유효 우회 경로를 커버"],
      cons: ["i마다 while로 next를 탐색하므로 연속 'A' 구간이 길 때 O(N²) 반복 가능"],
      snippetLang: "java",
      snippetCode: `int minMove = n - 1;
for (int i = 0; i < n; i++) {
    int next = i + 1;
    while (next < n && name.charAt(next) == 'A') next++;
    minMove = Math.min(minMove, 2 * i + n - next);
    minMove = Math.min(minMove, i + 2 * (n - next));
}`,
    },
    {
      id: "approach-3-linear-turn",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "단조 포인터 기반 연속 'A' 우회 O(N)",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      summary:
        "상하 비용 누적과 동시에 다음 non-'A' 위치를 단조롭게 추적(next가 A 구간을 한 번만 건너뜀)하거나 N≤20 기준 O(N) 한 패스로 좌우 최솟값을 확정합니다. 실제로 위 루프에서도 while문이 지나간 'A' 구간의 i들은 next가 그대로 유지되거나 단조 전진하도록 포인터를 유지하면 엄밀한 O(N)이 됩니다.",
      interviewScript:
        "연속된 'A' 구간 `[i+1, next-1]`을 한 번 찾으면 그 사이의 j에 대해서는 어차피 오른쪽 끝점을 j로 늘리는 것이 i보다 불리하거나, `next` 포인터를 `Math.max(next, i + 1)`로 유지해 한 번만 전진시키면 전체 루프가 엄밀히 O(N) 시간, O(1) 공간에 끝납니다.",
      pros: [
        "엄밀한 O(N) 시간 / O(1) 공간 달성 (N=20 기준 Java 0.0035 ms, Python 0.0044 ms)",
        "좌우 꺾기 두 방향(오→왼, 왼→오)을 단 두 줄의 수식으로 누락 없이 처리",
      ],
      cons: ["초기화 `minMove = n - 1`과 `next = Math.max(next, i + 1)` 단조 조건을 정확히 맞춰야 함"],
      snippetLang: "java",
      snippetCode: `int next = 1;
int minMove = n - 1;
for (int i = 0; i < n; i++) {
    if (next <= i) next = i + 1;
    while (next < n && name.charAt(next) == 'A') next++;
    minMove = Math.min(minMove, Math.min(2 * i + n - next, i + 2 * (n - next)));
}`,
    },
  ],
  implementations: [
    {
      id: "java-optimal",
      language: "java",
      approachId: "approach-3-linear-turn",
      label: "Approach 3 · 연속 A 구간 우회 O(N) (권장)",
      complexity: "O(N) time / O(1) space",
      notes: "next 포인터를 i에 맞춰 단조 전진시켜 어떤 길이 N에서도 엄밀히 O(N)으로 동작합니다.",
      code: `public class Solution {
    public int solve(String name) {
        int n = name.length();
        int vertical = 0;
        int minMove = n - 1;
        int next = 1;
        for (int i = 0; i < n; i++) {
            char c = name.charAt(i);
            vertical += Math.min(c - 'A', 'Z' - c + 1);
            if (next <= i) {
                next = i + 1;
            }
            while (next < n && name.charAt(next) == 'A') {
                next++;
            }
            int rightThenLeft = 2 * i + (n - next);
            int leftThenRight = i + 2 * (n - next);
            minMove = Math.min(minMove, Math.min(rightThenLeft, leftThenRight));
        }
        return vertical + minMove;
    }
}`,
    },
    {
      id: "java-bfs",
      language: "java",
      approachId: "approach-1-bfs",
      label: "Approach 1 · 상태공간 BFS (검증용)",
      complexity: "O(N · 2^N) time / O(N · 2^N) space",
      notes: "반례 검증용 기준선 코드입니다. Java 실측 6.0385 ms로 O(N) 풀이 대비 약 1,725배 느립니다.",
      code: `import java.util.ArrayDeque;

public class Solution {
    public int solveBfs(String name) {
        int n = name.length();
        int vertical = 0;
        int targetMask = 0;
        for (int i = 0; i < n; i++) {
            char c = name.charAt(i);
            vertical += Math.min(c - 'A', 'Z' - c + 1);
            if (c != 'A') {
                targetMask |= (1 << i);
            }
        }
        int startMask = (name.charAt(0) != 'A') ? 1 : 0;
        if (startMask == targetMask) {
            return vertical;
        }
        ArrayDeque<int[]> q = new ArrayDeque<>();
        boolean[][] visited = new boolean[n][1 << n];
        q.offer(new int[]{0, startMask, 0});
        visited[0][startMask] = true;
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int pos = cur[0], mask = cur[1], dist = cur[2];
            int[] nexts = {(pos + 1) % n, (pos - 1 + n) % n};
            for (int nxt : nexts) {
                int nmask = mask | (name.charAt(nxt) != 'A' ? (1 << nxt) : 0);
                if (nmask == targetMask) {
                    return vertical + dist + 1;
                }
                if (!visited[nxt][nmask]) {
                    visited[nxt][nmask] = true;
                    q.offer(new int[]{nxt, nmask, dist + 1});
                }
            }
        }
        return vertical;
    }
}`,
    },
    {
      id: "python-optimal",
      language: "python",
      approachId: "approach-3-linear-turn",
      label: "Approach 3 · 연속 A 구간 우회 O(N) (권장)",
      complexity: "O(N) time / O(1) space",
      notes: "상하 비용 계산과 좌우 우회 최솟값 계산을 단일 루프로 결합한 O(N) 구현입니다.",
      code: `def solve(name: str) -> int:
    n = len(name)
    vertical = 0
    min_move = n - 1
    next_idx = 1
    for i, ch in enumerate(name):
        vertical += min(ord(ch) - 65, 91 - ord(ch))
        if next_idx <= i:
            next_idx = i + 1
        while next_idx < n and name[next_idx] == "A":
            next_idx += 1
        min_move = min(
            min_move,
            2 * i + (n - next_idx),
            i + 2 * (n - next_idx),
        )
    return vertical + min_move`,
    },
  ],
  dryRun: {
    title: "왼쪽 먼저 꺾기 최적 케이스 단계 추적 (Dry-Run)",
    inputDescription: 'name = "ABAAAAAAAAABB" (길이 N = 13)',
    expectedOutput: "7",
    steps: [
      {
        step: 1,
        phase: "상하 합산",
        action: "B 3개 × 1 = 3, A 10개 × 0 = 0",
        state: "vertical = 3, min_move = 12",
        note: "non-'A' 인덱스: 1, 11, 12",
      },
      {
        step: 2,
        phase: "i = 0",
        action: "next_idx = 1 ('B') → n - next_idx = 12",
        state: "min(12, 0+12, 0+24) = 12",
        note: "직진과 동일",
      },
      {
        step: 3,
        phase: "i = 1",
        action: "index 2..10은 모두 'A' → next_idx = 11",
        state: "2*1 + (13-11) = 4 / 1 + 2*(13-11) = 5",
        note: "0→1(1칸) 왕복(1칸) 후 왼쪽 12, 11(2칸) = 총 4칸!",
      },
      {
        step: 4,
        phase: "i = 2..12",
        action: "next_idx = 11 유지 후 i=11에서 12→13",
        state: "min_move = 4 유지",
        note: "더 짧은 경로 없음",
      },
      {
        step: 5,
        phase: "결과",
        action: "vertical(3) + min_move(4)",
        state: "return 7",
        note: "단순 직진(12+3=15)보다 8회 절감",
      },
    ],
    resultSummary: "긴 연속 'A' 구간(인덱스 2..10)을 건너뛰는 1회 꺾기로 좌우 이동을 12에서 4로 줄여 총 7회를 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 20,
      nCompletion: 0,
      nameLength: 20,
      uniqueNames: 26,
      duplicateEntries: 0,
      missingName: "JAZBAAAAAACAAAADAAAZ",
      description:
        "최대 길이 N=20에서 다중 'A' 구간이 섞인 문자열('JAZBAAAAAACAAAADAAAZ')과 'ABAAAAAAAAABB', 'AAAAA', 'Z' 등 6개 케이스를 BFS 오라클과 교차 검증하고 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 50,
        measuredRuns: 200,
        testCases: [
          { caseName: "case1_sample1", n: 6, expected: "56", status: "PASS", note: "연속 A 없는 기본 문자열" },
          { caseName: "case2_sample2", n: 3, expected: "23", status: "PASS", note: "중간 A 1개 우회(왼쪽 래핑)" },
          { caseName: "case3_all_a", n: 5, expected: "0", status: "PASS", note: "전부 A → 이동 0" },
          { caseName: "case4_left_turn_optimal", n: 13, expected: "7", status: "PASS", note: "오른쪽 1칸 후 되돌아 왼쪽 2칸 우회" },
          { caseName: "case5_single_z", n: 1, expected: "1", status: "PASS", note: "최소 길이 1, Z 래핑 1회" },
          { caseName: "case6_max_n20", n: 20, expected: "33", status: "PASS", note: "최대 길이 20, 다중 A 구간 최적 꺾기" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_bfs",
            label: "Approach 1 · 상태공간 BFS",
            complexity: "O(N · 2^N)",
            runs: 10,
            meanMs: 6.3067,
            medianMs: 6.0385,
            minMs: 2.7407,
            p95Ms: 11.4321,
            maxMs: 11.4321,
            ratioVsBest: "1725.27x",
          },
          {
            approachKey: "approach3_greedy_turn",
            label: "Approach 3 · 연속 A 구간 우회",
            complexity: "O(N)",
            runs: 200,
            meanMs: 0.0051,
            medianMs: 0.0035,
            minMs: 0.0032,
            p95Ms: 0.007,
            maxMs: 0.1571,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서 O(N) 연속 A 우회(0.0035 ms)가 상태공간 BFS(6.0385 ms)보다 1,725배 빠르며 20MB 배열 할당도 제거합니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 50,
        measuredRuns: 200,
        testCases: [
          { caseName: "case1_sample1", n: 6, expected: "56", status: "PASS", note: "연속 A 없는 기본 문자열" },
          { caseName: "case2_sample2", n: 3, expected: "23", status: "PASS", note: "중간 A 1개 우회(왼쪽 래핑)" },
          { caseName: "case3_all_a", n: 5, expected: "0", status: "PASS", note: "전부 A → 이동 0" },
          { caseName: "case4_left_turn_optimal", n: 13, expected: "7", status: "PASS", note: "오른쪽 1칸 후 되돌아 왼쪽 2칸 우회" },
          { caseName: "case5_single_z", n: 1, expected: "1", status: "PASS", note: "최소 길이 1, Z 래핑 1회" },
          { caseName: "case6_max_n20", n: 20, expected: "33", status: "PASS", note: "최대 길이 20, 다중 A 구간 최적 꺾기" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_bfs",
            label: "Approach 1 · 상태공간 BFS",
            complexity: "O(N · 2^N)",
            runs: 10,
            meanMs: 0.038,
            medianMs: 0.038,
            minMs: 0.0379,
            p95Ms: 0.0383,
            maxMs: 0.0383,
            ratioVsBest: "8.64x",
          },
          {
            approachKey: "approach3_greedy_turn",
            label: "Approach 3 · 연속 A 구간 우회",
            complexity: "O(N)",
            runs: 200,
            meanMs: 0.0044,
            medianMs: 0.0044,
            minMs: 0.0043,
            p95Ms: 0.0045,
            maxMs: 0.0046,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 O(N) 풀이가 0.0044 ms로 BFS(0.0380 ms) 대비 8.64배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Java BFS는 매 호출마다 boolean[20][1<<20](약 20MB)을 할당해 6 ms가 걸린 반면, Python deque+set은 non-'A' 문자가 5개뿐인 테스트 케이스에서 도달 가능 상태(≤640개)만 생성해 0.038 ms에 끝났습니다. non-'A' 문자가 20개 모두인 입력이라면 BFS는 두 언어 모두에서 급격히 느려집니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-why-one-turn",
      title: "왜 방향 전환은 최대 1번까지만 고려하면 충분한가?",
      interviewerQuestion:
        "오른쪽 → 왼쪽 → 다시 오른쪽처럼 2번 이상 방향을 꺾는 경로가 더 짧아질 가능성은 없나요?",
      intent: "탐욕적 구조(기하학적 최단 투어)의 증명 능력 확인",
      keyPoints: [
        "0에서 시작해 모든 필수 점을 방문하는 원형 선분 투어는 연결된 1개 이상의 아크(호) 커버와 동일",
        "2번 꺾으면 최소 한 구간이 왕복+재왕복되어 3번 이상 지나가게 됨",
        "그럴 바엔 처음부터 반대쪽 호를 1번만 왕복하거나 직진하는 경로가 항상 엄격히 짧거나 같음",
      ],
      answerScript:
        "원형 배열에서 0을 포함해 한 구간을 비우고 나머지 모든 non-'A'를 방문할 때, 가장 긴 연속 'A' 구간만 밟지 않는 것이 최적입니다. 만약 방향을 2번 이상 꺾어 다시 원래 진행 방향으로 돌아간다면, 중간에 이미 방문한 구간을 최소 3번 밟게 됩니다. 그 구간을 1번만 왕복하고 반대 방향으로 직진하는 1회 꺾기 경로가 항상 거리가 작거나 같으므로 최대 1번의 방향 전환만 확인하면 충분합니다.",
      tradeoffNote: "따라서 연속 'A' 구간 `[i+1, next-1]`을 하나 선택해 제외하는 문제가 곧 원형 최소 스패닝 경로 문제가 됩니다.",
    },
    {
      id: "fu-2-nearest-greedy-trap",
      title: "현재 위치에서 가장 가까운 non-'A'를 고르는 탐욕이 왜 실패하나요?",
      interviewerQuestion:
        "매번 왼쪽/오른쪽 중 가까운 non-'A' 문자로 이동하는 단순 탐욕법은 통과할 수 없나요?",
      intent: "구현 전에 반례를 스스로 구성할 수 있는지 점검",
      keyPoints: [
        "예시: \"ABABAAAAABA\" (N=11) — 인덱스 0의 오른쪽 1칸에 'B'(1), 왼쪽 2칸에 'B'(9)",
        "가까운 쪽인 오른쪽을 계속 타면 1→3(총 3칸) 후 왼쪽으로 9까지 가야 해서 3+3+2=8칸 소모",
        "반면 왼쪽 2칸(9)을 먼저 찍고 되돌아와 1, 3을 가면 2*2 + 3 = 7칸으로 더 짧음",
      ],
      answerScript:
        "최근접 탐욕은 좌우 거리가 같은 타이브레이커나 당장 가까운 쪽을 따라가다가 먼 반대쪽을 나중에 왕복해야 하는 전역 비용을 놓칩니다. 예를 들어 'ABABAAAAABA'에서는 1, 3이 가깝다고 오른쪽부터 가면 3까지 갔다가 되돌아 9로 가야 해 8칸이 들지만, 왼쪽 9를 먼저 갔다 되돌아오면 7칸으로 줄어듭니다. 그래서 국소 거리 대신 전체 연속 'A' 구간을 제외한 꺾기 공식을 전수 비교해야 합니다.",
      tradeoffNote: "라이브코딩에서 탐욕 풀이가 맞는지 의심될 때는 길이 5~11 수준의 비대칭 반례를 먼저 손으로 만들어 보는 습관이 중요합니다.",
    },
    {
      id: "fu-3-linear-move-optimization",
      title: "문자열 길이 N = 1,000,000일 때 좌우 이동 최솟값 O(N) 계산",
      interviewerQuestion:
        "현재 코드가 각 인덱스 `i`마다 다음 non-'A' 인덱스 `next`를 찾는 while 루프를 도는데, 이것의 실제 시간복잡도는 O(N²)인가요, O(N)인가요?",
      intent: "중첩 while 루프의 분할상환(Amortized) O(N) 분석 및 투 포인터 이해",
      keyPoints: [
        "`next` 포인터가 매 `i`마다 `i + 1`부터 전진하더라도, 실은 '연속된 'A' 블록의 끝'을 찾는 것이므로 투 포인터를 쓰면 `next`가 후퇴하지 않아 엄밀한 O(N)",
        "단순 while(`while (next < n && name[next] == 'A') next++`)는 최악 케이스(모두 'A'인 길이 N 문자열)에서 O(N²)이 될 수 있음",
        "`next`를 전역 단조 포인터(`next = Math.max(next, i + 1)`)로 유지하면 모든 'A' 문자를 최대 1번씩만 확인해 최악 O(N) 보장",
      ],
      answerScript:
        "좋은 지적입니다. 매 `i`마다 `next = i + 1`에서 출발하는 단순 while문은 문자열이 전부 `'A'`일 때 `N(N-1)/2`번 돌아 최악 `O(N²)`이 됩니다. N이 100만으로 커진다면 `next` 변수를 루프 밖에 두고 `if (next <= i) next = i + 1; while (next < n && name[next] == 'A') next++;`처럼 단조 증가시키면, `next`가 전체 문자열을 최대 1번만 스캔하므로 엄밀한 `O(N)` 시간 · `O(1)` 공간으로 해결할 수 있습니다.",
      tradeoffNote: "단 `i`에서 `next`가 이미 연속 `'A'` 블록 내부를 지나고 있을 때 `i`가 같은 블록 내부라면 `next`는 이전 블록의 끝을 그대로 재사용하므로 정확성도 완벽히 동일합니다.",
    },
  ],
};
