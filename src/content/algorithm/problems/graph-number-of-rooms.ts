import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "graph-number-of-rooms",
  categoryId: "graph",
  title: "방의 개수",
  level: 5,
  programmersId: "49190",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/49190",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (대각선 교차 2칸 확장 → 오일러 지표 사이클 카운팅 → 0-박싱 비트 패킹)",
    sessionGoal:
      "단순 1칸 이동 시 X자 대각선 교차에서 정점이 누락되는 기하 함정을 발견하고 2칸 스텝으로 해결한 뒤, '방문 정점 재방문 && 미방문 간선' 사이클 카운팅(Euler Characteristic)과 64-bit 정수 비트 패킹으로 GC 없는 고속 풀이를 완성합니다.",
    timeAllocation: [
      { phase: "Step 1. 2칸 스텝 확장 & 왕복 엣지 분석", minutes: "5 min" },
      { phase: "Step 2. 문자열 Set → 64-bit 패킹 → 원시 오픈 해시 구술", minutes: "8 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "8 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "4 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "1배 좌표 오답 함정 → 2배 스텝 문자열 Set O(N) → 64-bit 패킹 원시 오픈 해시 O(N)",
    keyPattern: "2배 스텝 확장 + 방문 정점·미방문 간선 사이클 카운팅 (오일러 지표)",
  },
  spec: {
    problemStatement: [
      "원점 (0, 0)에서 시작해 8방위(0: 북, 1: 북동, 2: 동, 3: 남동, 4: 남, 5: 남서, 6: 서, 7: 북서) 중 하나를 가리키는 이동 명령 배열 arrows를 순서대로 따라가며 직선 선분을 긋습니다.",
      "그려진 선분들로 사방이 완전히 둘러싸인 닫힌 평면 영역을 하나의 '방'으로 정의합니다. 단, 한 선분 위에 이미 그은 선분을 왕복해 다시 덧그리는 경우는 새로운 방을 만들지 않으며, 반대로 대각선 두 선분이 정점 없이 허공에서 X자로 교차할 때는 교차점을 기준으로 방이 나뉩니다.",
      "이동 명령 개수 arrows의 길이는 1 이상 100,000 이하입니다. 모든 이동을 마쳤을 때 평면 위에 형성된 총 방의 개수를 구해 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: "arrows = [6, 6, 6, 4, 4, 4, 2, 2, 2, 0, 0, 0, 1, 6, 5, 5, 3, 6, 0]",
        output: "3",
        explanation:
          "3×3 정사각형(1개) 내부 및 외곽을 대각선 이동들이 관통하면서 총 3개의 닫힌 방을 형성합니다.",
      },
      {
        input: "arrows = [1, 4, 7, 4]",
        output: "2",
        explanation:
          "(0,0)→(2,2)→(2,0)→(0,2)→(0,0) 경로가 중앙 (1,1)에서 대각선 X자 교차를 일으켜 삼각형 방 2개를 만듭니다.",
      },
    ],
    summary:
      "8방위 이동 배열 arrows를 따라 선분을 그릴 때 대각선 교차를 포함해 형성되는 닫힌 방의 총 개수를 구하세요.",
    signature: {
      java: "int solve(int[] arrows)",
      python: "def solve(arrows: list[int]) -> int:",
    },
    inputOutput: {
      input: ["arrows: 0~7 사이의 방향 정수 배열 (1 ≤ len(arrows) ≤ 100,000)"],
      output: "사방이 선분으로 닫힌 방의 총 개수",
    },
    constraints: [
      {
        label: "명령 길이 N",
        value: "1 ≤ N ≤ 100,000",
        implication: "2배 스텝 적용 시 총 2N ≤ 200,000 스텝 → O(N) 해시 집합 필수, 박싱/문자열 GC 주의",
      },
      {
        label: "대각선 X 교차",
        value: "(0,0)→(1,1)과 (1,0)→(0,1) 교차",
        implication: "정수 격자 위 교차점 (0.5, 0.5)를 표현하기 위해 화살표 1회당 2스텝 이동 필수",
      },
      {
        label: "왕복 간선 / 중복 경로",
        value: "같은 간선 재통과 가능",
        implication: "방문 정점 재도달뿐 아니라 '해당 간선이 미방문'일 때만 방 개수 +1 (방향 무관 정규화)",
      },
    ],
    complexityDeduction: {
      headline: "핵심 불변식: 2칸 스텝 + 오일러 지표(F - 1 = E - V + 1)",
      rationale: [
        "평면 연결 그래프의 오일러 공식 V - E + F = 2에서 유한한 방 개수(F - 1)는 `E - V + 1`과 정확히 같습니다. 즉 새로운 간선(E+1)을 걸어 이미 방문한 정점(V 불변)에 도착할 때마다 방이 정확히 1개 늘어납니다.",
        "이미 지나간 간선을 왕복(예: 동→서→동→서)하면 E도 변하지 않고 V도 변하지 않으므로 방이 늘어나지 않습니다. 따라서 무방향 간선 정규화 집합 `visitedEdges` 검사가 필수입니다.",
        "대각선이 격자 중앙 (0.5, 0.5)에서 X자로 교차할 때 정수로 인식되지 않는 문제를 막기 위해 매 이동을 절반 크기 두 번(=좌표 2배 확장)으로 쪼개어 실행하면 모든 교차점이 격자 정점에 떨어집니다.",
      ],
    },
    edgeCases: [
      "대각선 X자 나비넥타이 교차([1, 4, 7, 4]): 1칸 스텝 시 1개로 오답, 2칸 스텝 시 교차점 인식해 정확한 2개 반환",
      "같은 선분 단순 왕복([2, 6, 2, 6, 0, 4, 0, 4]): 정점은 재방문하지만 간선이 이미 방문 상태 → 0 반환",
      "이미 닫힌 사각형 위를 정방향·역방향 재통과([0, 2, 4, 6, 0, 2, 4, 6, 2, 0, 6, 4]): 중복 카운팅 없이 1 반환",
      "최대 N = 100,000 난수 이동: 최대 200,001 정점/간선 삽입 시 Java HashSet<Long>은 박싱으로 174 ms 스파이크 가능 → 원시 오픈 해시 4.64 ms",
    ],
    examples: [
      {
        label: "예시 1 (대각선 X 교차)",
        input: "arrows = [1, 4, 7, 4]",
        output: "2",
        note: "(0,0)→(2,2)→(2,0)→(0,2)→(0,0): 중앙 (1,1) 교차로 삼각형 2개 생성",
      },
      {
        label: "예시 2 (선분 왕복)",
        input: "arrows = [2, 6, 2, 6, 0, 4, 0, 4]",
        output: "0",
        note: "정점 재방문이지만 모두 기존 간선 재통과이므로 0개",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-str-set",
      stepLabel: "Approach 1 · Baseline",
      title: "2배 스텝 + 문자열 키(\"x,y\") HashSet",
      verdict: "baseline",
      timeComplexity: "O(N) 평균",
      spaceComplexity: "O(N)",
      summary:
        "2스텝 이동을 적용해 정점과 간선을 문자열 키로 인코딩해 Set에 저장합니다. 논리는 정확하지만 N=100,000(20만 스텝)에서 문자열 40만 개 이상을 생성해 GC와 해시 비용이 매우 큽니다.",
      interviewScript:
        "먼저 핵심 아이디어는 두 가지입니다. 첫째, 대각선 교차점 누락을 막기 위해 매 화살표를 2스텝으로 쪼개어 좌표를 2배 확장합니다. 둘째, 이미 방문한 정점에 새(미방문) 무방향 간선으로 도착할 때마다 방을 +1 합니다. 직관적으로 좌표를 문자열 키로 넣어 검증할 수 있지만, 20만 스텝에서 문자열 할당 부하가 커서 정수 비트 패킹으로 최적화하겠습니다.",
      pros: [
        "좌표 범위 오프셋 계산 없이 디버깅이 직관적",
        "기하 교차·왕복 간선 논리를 100% 정확하게 검증하는 기준선",
      ],
      cons: [
        "스텝당 문자열 2~3개 생성으로 N=100,000에서 Java 38 ms, Python 161 ms 소요",
      ],
      snippetLang: "java",
      snippetCode: `String nodeKey = nx + "," + ny;
String edgeKey = (x < nx || (x == nx && y < ny))
    ? (x + "," + y + ":" + nx + "," + ny)
    : (nx + "," + ny + ":" + x + "," + y);`,
    },
    {
      id: "approach-2-bitpack-set",
      stepLabel: "Approach 2 · 1차 개선",
      title: "2배 스텝 + 40-bit 정수 패킹 (방향 정규화 간선 인코딩)",
      verdict: "improved",
      timeComplexity: "O(N) 평균",
      spaceComplexity: "O(N)",
      summary:
        "좌표 범위(|x|, |y| ≤ 200,000)에 오프셋(+200,005)을 더해 19비트 양수로 만들고, 무방향 간선을 `(시작점, 정규화 방향 0..3)`의 단 40비트 정수로 압축합니다.",
      interviewScript:
        "간선 하나는 결국 정점 `(x, y)`에서 8방향 중 하나로 뻗는 선분입니다. 반대 방향 4~7은 도착점 `(nx, ny)`에서 `d - 4` 방향으로 뻗는 것과 동일하므로, 오직 4개 정규화 방향 `0..3`과 19비트 좌표 2개를 합친 40비트 정수 하나로 정점과 간선을 모두 인코딩할 수 있습니다. Python에서 문자열 대비 1.64배(161 ms → 98 ms) 빨라집니다.",
      pros: [
        "문자열 생성·파싱·비교 오버헤드 완전 제거",
        "무방향 간선 정규화가 `d < 4 ? (x,y,d) : (nx,ny,d&3)` 삼항식으로 O(1) 처리",
      ],
      cons: [
        "Java `HashSet<Long>`은 20만 건 삽입 시 `Long` 박싱 객체 생성으로 max latency가 174 ms까지 튈 수 있음",
      ],
      snippetLang: "python",
      snippetCode: `canon_dir = d & 3
node_key = (nx << 19) | ny
edge_key = ((x << 21) | (y << 2) | canon_dir) if d < 4 else ((nx << 21) | (ny << 2) | canon_dir)`,
    },
    {
      id: "approach-3-primitive-open-set",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "40-bit 패킹 + 원시 long[] 오픈 어드레싱 해시셋 (0-Boxing)",
      verdict: "optimal",
      timeComplexity: "O(N) 평균",
      spaceComplexity: "O(N)",
      summary:
        "Java에서 `HashSet<Long>`의 오토박싱과 GC 스파이크를 완전히 없애기 위해 고정 크기 `long[]` 선형 탐사(SplitMix64 해시 믹싱) 오픈 어드레싱 집합을 직접 사용합니다.",
      interviewScript:
        "Java에서 `HashSet<Long>`은 20만 스텝 동안 `Long` 래퍼 객체와 `HashMap$Node`를 수십만 개 생성해 GC 스파이크(max 174 ms)를 유발합니다. 40비트 패킹 키가 모두 음수가 아닌 양수이므로 `-1L`을 빈 슬롯 센티넬로 쓰는 원시 `long[]` 오픈 어드레싱 해시셋을 쓰면 오토박싱이 0건이 되어 중앙값 4.64 ms로 약 6배 빨라집니다.",
      pros: [
        "Java 기준 `HashSet<Long>`(27.63 ms) 대비 5.95배, `HashSet<String>`(38.01 ms) 대비 8.19배 고속",
        "최대 지연(max)도 174.86 ms → 6.72 ms로 26배 안정화(GC 스파이크 제거)",
      ],
      cons: [
        "오픈 어드레싱 테이블 크기(다음 2의 거듭제곱 ≥ 4N) 산정과 비트 믹싱 코드 필요",
      ],
      snippetLang: "java",
      snippetCode: `if (nodes.contains(nodeKey)) {
    if (edges.add(edgeKey)) rooms++;
} else {
    nodes.add(nodeKey);
    edges.add(edgeKey);
}`,
    },
  ],
  implementations: [
    {
      id: "java-primitive-open-set",
      language: "java",
      approachId: "approach-3-primitive-open-set",
      label: "Approach 3 · 원시 long[] 오픈 해시셋 (Java 권장)",
      complexity: "O(N) time / O(N) space (0-Boxing)",
      notes: "20만 스텝 N=100,000 기준 중앙값 4.6426 ms, max 6.7152 ms로 GC 지터 없이 통과한 코드입니다.",
      code: `import java.util.Arrays;

public class Solution {
    private static final int[] DX = {0, 1, 1, 1, 0, -1, -1, -1};
    private static final int[] DY = {1, 1, 0, -1, -1, -1, 0, 1};

    private static final class LongOpenSet {
        private final long[] keys;
        private final int mask;

        LongOpenSet(int expected) {
            int cap = 16;
            while (cap < expected * 2) cap <<= 1;
            keys = new long[cap];
            Arrays.fill(keys, -1L);
            mask = cap - 1;
        }

        boolean contains(long key) {
            int idx = mix(key) & mask;
            while (true) {
                long k = keys[idx];
                if (k == -1L) return false;
                if (k == key) return true;
                idx = (idx + 1) & mask;
            }
        }

        boolean add(long key) {
            int idx = mix(key) & mask;
            while (true) {
                long k = keys[idx];
                if (k == -1L) {
                    keys[idx] = key;
                    return true;
                }
                if (k == key) return false;
                idx = (idx + 1) & mask;
            }
        }

        private static int mix(long z) {
            z = (z ^ (z >>> 30)) * 0xbf58476d1ce4e5b9L;
            z = (z ^ (z >>> 27)) * 0x94d049bb133111ebL;
            return (int) (z ^ (z >>> 31));
        }
    }

    public int solve(int[] arrows) {
        final long OFFSET = 200_005L;
        int maxSteps = arrows.length * 2 + 1;
        LongOpenSet nodes = new LongOpenSet(maxSteps);
        LongOpenSet edges = new LongOpenSet(maxSteps);

        long x = OFFSET, y = OFFSET;
        nodes.add((x << 19) | y);
        int rooms = 0;

        for (int d : arrows) {
            int dx = DX[d], dy = DY[d];
            long canonDir = d & 3L;
            for (int s = 0; s < 2; s++) {
                long nx = x + dx, ny = y + dy;
                long nodeKey = (nx << 19) | ny;
                long edgeKey = (d < 4)
                    ? ((x << 21) | (y << 2) | canonDir)
                    : ((nx << 21) | (ny << 2) | canonDir);
                if (nodes.contains(nodeKey)) {
                    if (edges.add(edgeKey)) rooms++;
                } else {
                    nodes.add(nodeKey);
                    edges.add(edgeKey);
                }
                x = nx;
                y = ny;
            }
        }
        return rooms;
    }
}`,
    },
    {
      id: "java-long-hashset",
      language: "java",
      approachId: "approach-2-bitpack-set",
      label: "Approach 2 · 40-bit HashSet<Long> (표준 라이브러리)",
      complexity: "O(N) time / O(N) space",
      notes: "커스텀 해시셋 없이 표준 HashSet만 사용하는 간결한 버전입니다. N=100k 실측 중앙값 27.6286 ms.",
      code: `import java.util.HashSet;
import java.util.Set;

public class Solution {
    private static final int[] DX = {0, 1, 1, 1, 0, -1, -1, -1};
    private static final int[] DY = {1, 1, 0, -1, -1, -1, 0, 1};

    public int solveHashSet(int[] arrows) {
        final long OFFSET = 200_005L;
        long x = OFFSET, y = OFFSET;
        Set<Long> nodes = new HashSet<>(arrows.length * 2 + 16);
        Set<Long> edges = new HashSet<>(arrows.length * 2 + 16);
        nodes.add((x << 19) | y);
        int rooms = 0;

        for (int d : arrows) {
            int dx = DX[d], dy = DY[d];
            long canonDir = d & 3L;
            for (int s = 0; s < 2; s++) {
                long nx = x + dx, ny = y + dy;
                long nodeKey = (nx << 19) | ny;
                long edgeKey = (d < 4)
                    ? ((x << 21) | (y << 2) | canonDir)
                    : ((nx << 21) | (ny << 2) | canonDir);
                if (nodes.contains(nodeKey) && !edges.contains(edgeKey)) {
                    rooms++;
                }
                nodes.add(nodeKey);
                edges.add(edgeKey);
                x = nx;
                y = ny;
            }
        }
        return rooms;
    }
}`,
    },
    {
      id: "python-bitpack",
      language: "python",
      approachId: "approach-2-bitpack-set",
      label: "Approach 2 · 40-bit 정수 패킹 set (Python 권장)",
      complexity: "O(N) time / O(N) space",
      notes: "튜플·문자열 할당 없이 단일 int 해시로 처리해 N=100,000 실측 97.9663 ms를 기록했습니다.",
      code: `DX = (0, 1, 1, 1, 0, -1, -1, -1)
DY = (1, 1, 0, -1, -1, -1, 0, 1)


def solve(arrows: list[int]) -> int:
    offset = 200005
    x = y = offset
    visited_nodes = {(x << 19) | y}
    visited_edges: set[int] = set()
    rooms = 0

    for d in arrows:
        dx, dy = DX[d], DY[d]
        canon_dir = d & 3
        for _ in range(2):
            nx, ny = x + dx, y + dy
            node_key = (nx << 19) | ny
            if d < 4:
                edge_key = (x << 21) | (y << 2) | canon_dir
            else:
                edge_key = (nx << 21) | (ny << 2) | canon_dir

            if node_key in visited_nodes and edge_key not in visited_edges:
                rooms += 1
            visited_nodes.add(node_key)
            visited_edges.add(edge_key)
            x, y = nx, ny

    return rooms`,
    },
  ],
  dryRun: {
    title: "대각선 X자 교차 케이스([1, 4, 7, 4]) 2배 스텝 추적 (Dry-Run)",
    inputDescription: "arrows = [1, 4, 7, 4] (1: NE, 4: S, 7: NW, 4: S)",
    expectedOutput: "2",
    steps: [
      {
        step: 1,
        phase: "arrow=1 (NE, 2스텝)",
        action: "(0,0) → (1,1) → (2,2)",
        state: "nodes={(0,0),(1,1),(2,2)}, rooms=0",
        note: "대각선 중간 교차점 (1,1)이 정점으로 등록됨!",
      },
      {
        step: 2,
        phase: "arrow=4 (S, 2스텝)",
        action: "(2,2) → (2,1) → (2,0)",
        state: "nodes += {(2,1),(2,0)}, rooms=0",
        note: "모두 신규 정점·신규 간선",
      },
      {
        step: 3,
        phase: "arrow=7 (NW, 2스텝 1/2)",
        action: "(2,0) → (1,1) 도착!",
        state: "(1,1) ∈ visited_nodes ∧ ((2,0)-(1,1)) ∉ visited_edges → rooms=1",
        note: "1칸 스텝이었다면 (1,1)을 못 보고 지나쳤을 첫 번째 삼각형 완성!",
      },
      {
        step: 4,
        phase: "arrow=7 (NW, 2스텝 2/2)",
        action: "(1,1) → (0,2)",
        state: "nodes += {(0,2)}, rooms=1",
        note: "중앙 교차점을 뚫고 반대편으로 진출",
      },
      {
        step: 5,
        phase: "arrow=4 (S, 2스텝)",
        action: "(0,2) → (0,1) → (0,0) 도착!",
        state: "(0,0) ∈ visited_nodes ∧ ((0,1)-(0,0)) ∉ visited_edges → rooms=2",
        note: "두 번째 삼각형 완성 → 총 2개의 방 반환",
      },
    ],
    resultSummary: "2칸 스텝 덕분에 중앙 교차점 (1,1)에서 첫 번째 방(+1)을 정확히 포착해 총 2를 반환했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100000,
      nCompletion: 200000,
      nameLength: 19,
      uniqueNames: 200001,
      duplicateEntries: 36106,
      missingName: "36106 rooms (100k)",
      description:
        "대각선 X교차([1,4,7,4]→2), 왕복([2,6,2,6,0,4,0,4]→0), 중복 사각형([0,2,4,6,0,2,4,6,2,0,6,4]→1) 및 N=100,000 난수(20만 스텝, 방 36,106개, seed=20261221)를 10회 반복 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 10,
        testCases: [
          { caseName: "case1_sample", n: 19, expected: "3", status: "PASS", note: "기본 예제(방 3개)" },
          { caseName: "case2_diagonal_x_bowtie", n: 4, expected: "2", status: "PASS", note: "대각선 X교차 [1,4,7,4]" },
          { caseName: "case4_back_and_forth_retrace", n: 8, expected: "0", status: "PASS", note: "왕복 간선 재방문 0개" },
          { caseName: "case7_max_100k_random", n: 100000, expected: "36106", status: "PASS", note: "N=100,000 최대 제약" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_str_set",
            label: "Approach 1 · 문자열 HashSet",
            complexity: "O(N)",
            runs: 10,
            meanMs: 41.6677,
            medianMs: 38.0095,
            minMs: 31.3637,
            p95Ms: 61.8123,
            maxMs: 61.8123,
            ratioVsBest: "8.19x",
          },
          {
            approachKey: "approach2_long_hashset",
            label: "Approach 2 · 40-bit HashSet<Long>",
            complexity: "O(N)",
            runs: 10,
            meanMs: 43.1369,
            medianMs: 27.6286,
            minMs: 25.6972,
            p95Ms: 174.8571,
            maxMs: 174.8571,
            ratioVsBest: "5.95x",
          },
          {
            approachKey: "approach3_primitive_open",
            label: "Approach 3 · 원시 long[] 오픈 해시",
            complexity: "O(N)",
            runs: 10,
            meanMs: 4.896,
            medianMs: 4.6426,
            minMs: 3.9354,
            p95Ms: 6.7152,
            maxMs: 6.7152,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java 원시 long[] 오픈 해시(4.64 ms)는 HashSet<Long>(27.63 ms) 대비 5.95배 빠르며 GC max 스파이크(174.86 ms → 6.72 ms)를 제거합니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 10,
        testCases: [
          { caseName: "case1_sample", n: 19, expected: "3", status: "PASS", note: "기본 예제(방 3개)" },
          { caseName: "case2_diagonal_x_bowtie", n: 4, expected: "2", status: "PASS", note: "대각선 X교차 [1,4,7,4]" },
          { caseName: "case3_hourglass_cross", n: 8, expected: "3", status: "PASS", note: "모래시계+격자 교차 3개" },
          { caseName: "case4_back_and_forth_retrace", n: 8, expected: "0", status: "PASS", note: "왕복 간선 0개" },
          { caseName: "case5_square_with_retrace", n: 12, expected: "1", status: "PASS", note: "정방향+역방향 재통과 1개" },
          { caseName: "case6_adjacent_diagonal_diamonds", n: 8, expected: "2", status: "PASS", note: "공유 변 마름모 2개" },
          { caseName: "case7_max_100k_random", n: 100000, expected: "36106", status: "PASS", note: "N=100,000 최대 제약" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_str_set",
            label: "Approach 1 · 문자열 set",
            complexity: "O(N)",
            runs: 10,
            meanMs: 164.1488,
            medianMs: 161.0697,
            minMs: 141.9143,
            p95Ms: 218.2127,
            maxMs: 218.2127,
            ratioVsBest: "1.64x",
          },
          {
            approachKey: "approach2_tuple_set",
            label: "Approach 2 · 튜플 set",
            complexity: "O(N)",
            runs: 10,
            meanMs: 101.5182,
            medianMs: 100.2335,
            minMs: 84.8614,
            p95Ms: 136.8526,
            maxMs: 136.8526,
            ratioVsBest: "1.02x",
          },
          {
            approachKey: "approach3_bitpack",
            label: "Approach 3 · 40-bit 정수 패킹 set",
            complexity: "O(N)",
            runs: 10,
            meanMs: 97.9636,
            medianMs: 97.9663,
            minMs: 92.3068,
            p95Ms: 101.994,
            maxMs: 101.994,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서는 40-bit 정수 패킹 set(97.97 ms)이 문자열 set(161.07 ms)보다 1.64배 빠르고 p95/max 편차가 가장 작습니다.",
      },
    ],
    interpretationNotes: [
      "Java `HashSet<Long>`에서 p95/max가 174.86 ms로 튄 것은 20만 스텝에서 두 개의 HashSet이 리사이징되면서 대량의 박싱 `Long` 노드들이 GC를 유발했기 때문입니다.",
      "원시 `long[]` 오픈 어드레싱 해시는 전체 메모리를 1회 사전 할당하므로 GC 부담이 0에 수렴하고, Python에서도 튜플 할당 대신 비트 패킹 int를 쓰면 지터가 현저히 줄어듭니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-euler-formula",
      title: "왜 '방문 정점 재방문 + 미방문 간선'만으로 중첩된 방까지 정확히 세어지는가?",
      interviewerQuestion:
        "하나의 큰 방 내부를 가로지르며 여러 번 분할하는 복잡한 경로에서도, 단순히 `visitedNodes && !visitedEdges` 조건만으로 방 개수가 항상 정확한 수학적 근거가 있나요?",
      intent: "평면 그래프의 오일러 특성(V - E + F = 2)과 연결 그래프 불변식 이해 여부 평가",
      keyPoints: [
        "한 붓 그리기 경로는 항상 하나의 연결 평면 그래프(Connected Planar Graph)를 유지함",
        "2칸 스텝 확장 덕분에 모든 선분 교차가 정점으로 승격되어 평면 임베딩(Planar Embedding) 성립",
        "오일러 공식에 의해 유한 면(방) 개수 F_bounded = E - V + 1이며, 새 간선 추가 시 ΔE=1, 정점이 이미 있으면 ΔV=0이므로 ΔF_bounded = +1이 정확히 일치",
      ],
      answerScript:
        "네, 평면 연결 그래프의 오일러 지표 `V - E + F = 2` 때문입니다. 2칸 스텝 확장을 통해 두 선분이 교차하는 곳은 반드시 정점 V에 포함되므로 그려진 도형은 완벽한 평면 그래프가 됩니다. 여기서 바깥 무한 영역 1개를 뺀 방의 개수 `F - 1 = E - V + 1`입니다. 매 스텝마다 이미 있던 간선이면 V, E 모두 불변이고, 새로운 간선(E+1)일 때 새 정점(V+1)이면 상쇄되어 0, 이미 방문한 정점(V 불변)이면 정확히 `+1`이 되므로 어떤 중첩 분할이 일어나도 100% 정확합니다.",
      tradeoffNote: "만약 중간에 펜을 떼고 다른 좌표로 점프하는 비연결 경로가 허용된다면 연결 요소 개수 C를 반영한 `E - V + C`를 추적해야 합니다.",
    },
    {
      id: "fu-2-memory-grid",
      title: "2차원 배열 visited[400001][400001] 대신 해시를 써야 하는 이유",
      interviewerQuestion:
        "좌표 범위가 ±200,000이니 그냥 2차원 배열로 방문 체크하면 O(1) 조회가 더 빠르지 않을까요?",
      intent: "희소 좌표 공간의 메모리 계산 능력 확인",
      keyPoints: [
        "400,001 × 400,001 ≈ 1.6 × 10¹¹ 셀 = 약 160 GB(1바이트 기준)로 물리 메모리 초과",
        "실제 방문하는 정점·간선은 최대 200,001개뿐인 극희소(Sparse) 집합이므로 HashSet 또는 오픈 어드레싱 해시가 유일한 해법",
      ],
      answerScript:
        "좌표 범위 폭이 ±200,000이므로 2차원 배열을 잡으면 `400,000 × 400,000 = 1.6 × 10¹¹`칸, 즉 1바이트 boolean으로도 160 GB 메모리가 필요해 불가능합니다. 실제 지나가는 칸은 최대 20만 개에 불과한 극희소 공간이므로 해시 기반 집합이 필수이며, Java에서 속도와 메모리를 극대화하려면 2차원 배열 대신 원시 `long[]` 오픈 어드레싱 해시셋을 쓰는 것이 정석입니다.",
      tradeoffNote: "C++이라면 `unordered_set`에 커스텀 SplitMix64 해시를 쓰거나 정렬 후 `unique` 오프라인 처리도 가능하지만 온라인 사이클 판정에는 오픈 어드레싱 해시가 가장 빠릅니다.",
    },
    {
      id: "fu-3-long-packing-and-collision",
      title: "정점/간선 64비트 비트 패킹 시 음수 좌표 비트 오염과 해시 충돌 방어",
      interviewerQuestion:
        "2배 스텝 좌표 `(x, y)`를 하나의 `long` 정수로 패킹해 해시셋에 넣을 때, 음수 좌표 때문에 상위 비트가 오염되거나 해시 충돌이 나는 걸 어떻게 막나요?",
      intent: "음수 좌표 오프셋 정규화 및 양방향 간선 정규화(Canonical Edge Key) 구현 정확성",
      keyPoints: [
        "좌표 범위가 `[-200,000, +200,000]`이므로 `OFFSET = 200_000L`을 더해 항상 양수 `[0, 400_000]` (19비트 이내)로 변환한 뒤 `(ux << 20) | uy`로 패킹",
        "음수 `y`에 `OFFSET` 없이 그대로 비트 OR(`|`)하면 부호 확장(Sign Extension)으로 상위 비트가 `1`로 채워져 `x` 좌표가 깨지는 치명적 버그 발생",
        "간선 `(u, v)`는 무방향이므로 `u < v`로 정규화해 `(u << 40)`에 합치거나 두 방향 `(u, v)`와 `(v, u)`를 모두 삽입·조회, 그리고 원시 오픈 해시 테이블에서는 SplitMix64 믹싱으로 클러스터링 방지",
      ],
      answerScript:
        "음수 좌표를 그대로 비트 시프트·OR하면 부호 확장으로 상위 비트가 모두 `1`로 오염되므로 반드시 `OFFSET = 200_000L`을 더해 비음수 정수로 정규화한 뒤 패킹해야 합니다. 또한 간선 `(u, v)`를 64비트에 하나로 패킹할 때는 좌표 하나당 20비트씩 두 정점이 총 80비트가 되어 64비트에 다 못 들어가므로, 정점 `(x, y)` + 방향 `dir` (0..7) 형태로 표현하면 `x(19bit) + y(19bit) + dir(3bit) = 41비트`로 단일 `long`에 완벽히 패킹할 수 있고 반대 방향 `(nx, ny, dir ^ 4)`까지 함께 마킹하면 1개의 `LongHashSet`으로 깔끔히 처리됩니다.",
      tradeoffNote: "방향 대칭(`dir ^ 4` 또는 `(dir + 4) % 8`)을 활용한 `(x, y, dir)` 41비트 패킹은 두 정점을 80비트로 잇는 것보다 훨씬 간결하고 `long` 1개에 안전하게 들어갑니다.",
    },
  ],
};
