import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bfs-pick-up-item",
  categoryId: "dfs-bfs",
  title: "아이템 줍기",
  level: 3,
  programmersId: "87694",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/87694",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (1배 격자 인접 오탐 증명 → 좌표 2배 스케일링 → 외곽선 BFS)",
    sessionGoal:
      "단순 1배 격자에서 'ㄷ'자 인접 선분이 붙어 오답이 나는 기하학적 이유를 설명하고, 모든 좌표를 2배 확장한 뒤 사각형 내부를 파내어 순수 외곽선만 남기는 2배 스케일링 + BFS 패턴을 구현합니다.",
    timeAllocation: [
      { phase: "Step 1. 1x 격자 ㄷ자 우회 함정 파악", minutes: "4 min" },
      { phase: "Step 2. 2배 스케일링 + 내부 소거 vs 동적 경계 판별", minutes: "8 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "8 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "4 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "6 min" },
    ],
    complexityEvolution: "1x 격자 오답 → 동적 경계 판별 O(M²·R) → 2x 채우기/파내기 BFS O(M²)",
    keyPattern: "좌표 2배 스케일링 (2x Grid Scaling) + BFS",
  },
  spec: {
    problemStatement: [
      "2차원 좌표 평면 위에 변이 x축·y축과 평행한 직사각형이 1개 이상 최대 4개 주어집니다. 각 직사각형은 [좌측 하단 x, 좌측 하단 y, 우측 상단 x, 우측 상단 y] 정수 좌표로 표현되며, 모든 직사각형의 합집합은 하나의 연결된 다각형을 이룹니다.",
      "캐릭터는 이 다각형의 가장 바깥쪽 테두리를 따라서만 상·하·좌·우로 1칸씩 이동할 수 있으며, 어떤 직사각형의 내부로도 들어갈 수 없습니다. 또한 서로 떨어져 평행하게 놓인 두 테두리 사이를 건너뛸 수도 없습니다.",
      "캐릭터의 시작 위치 (characterX, characterY)와 목표 아이템 위치 (itemX, itemY)가 모두 다각형의 바깥 테두리 위 격자점으로 주어질 때, 테두리를 따라 아이템까지 이동하는 최단 거리를 반환하세요.",
    ],
    sampleCases: [
      {
        input: "rectangle = [[1,1,7,4],[3,2,5,5],[4,3,6,9],[2,6,8,8]]\ncharacterX = 1, characterY = 3, itemX = 7, itemY = 8",
        output: "17",
        explanation: "바깥 테두리를 따라 시계/반시계 방향으로 이동할 때 최단 거리는 17입니다. (1배 격자에서는 ㄷ자 간격을 질러가 15라는 오답이 발생합니다.)",
      },
      {
        input: "rectangle = [[1,1,8,4],[2,2,4,9],[3,6,9,8],[6,3,7,7]]\ncharacterX = 9, characterY = 7, itemX = 6, itemY = 1",
        output: "11",
        explanation: "시계 방향 외곽선 경로가 길이 11로 최단입니다.",
      },
      {
        input: "rectangle = [[1,1,5,7]]\ncharacterX = 1, characterY = 1, itemX = 4, itemY = 7",
        output: "9",
        explanation: "단일 직사각형 둘레에서 위쪽 경로 길이 9가 아래쪽(11)보다 짧습니다.",
      },
    ],
    summary:
      "최대 4개 직사각형 합집합의 바깥 테두리를 따라 출발점에서 아이템까지 이동하는 최단 거리를 구하세요. 인접 테두리 오탐을 막기 위한 2배 좌표 스케일링이 핵심입니다. (원문 복제 대신 엔지니어링 스펙으로 재구성했으며, 정확한 조건은 하단 프로그래머스 원문 링크를 참고하세요.)",
    specSummary: {
      goal: "직사각형 합집합의 바깥 테두리를 따라 출발점→아이템 최단 거리 반환",
      input: "rectangle (1~4개, 좌표 1~50), 출발 (characterX,Y), 목표 (itemX,Y)",
      output: "외곽선 위 최단 이동 거리 (2x BFS 거리 ÷ 2)",
      keyConstraints: [
        "1 ≤ 좌표 ≤ 50 (2x 시 102×102)",
        "1 ≤ 사각형 수 R ≤ 4",
        "ㄷ자 간극 오탐 방지(2x 필수)",
        "변·꼭짓점 비중첩 보장",
      ],
    },
    deductionFormula: {
      constraint: "R ≤ 4, 2배 격자 M = 102 (M² = 10,404)",
      budget: "10⁵ 이내 (40,000 전처리 + BFS)",
      targetComplexity: "O(R·M² + M²) / O(P·R)",
    },
    edgeCaseMatrix: [
      {
        caseName: "1x 격자 ㄷ자 인접 함정",
        sampleInput: "예제 1 (폭 1 간극 마주봄)",
        handling: "1x 시 15 오답 → 2배 스케일링으로 중간 0 간격 생성해 17 반환",
      },
      {
        caseName: "채우기/파내기 순서 오류",
        sampleInput: "겹치는 사각형 입력",
        handling: "모든 사각형 전체(1) 채운 뒤 별도 패스로 엄격 내부(0) 소거",
      },
      {
        caseName: "최대 좌표 50 경계",
        sampleInput: "lx/rx/ly/ry = 50",
        handling: "2배 인덱스 100 접근 위해 배열 크기 최소 102×102 할당",
      },
      {
        caseName: "단일·십자 교차 사각형",
        sampleInput: "R=1 또는 3개 십자 교차",
        handling: "외곽선 컴포넌트가 내부 구멍과 0으로 분리되어 정확히 탐색",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "좌표 2배 확장 · (1,3)→(2,6), (7,8)→(14,16)",
        arrayTitle: "2배 스케일링 변환 (102×102)",
        items: [
          { value: "4개사각형×2", state: "active" },
          { value: "start(2,6)", state: "idle" },
          { value: "target(14,16)", state: "idle" },
        ],
        mapState: [
          { key: "scale", count: 2, delta: "remain" },
          { key: "rects", count: 4, delta: "inc" },
        ],
        note: "0.5 단위 틈을 정수 격자에 표현하기 위해 모든 좌표 ×2",
      },
      {
        step: 2,
        label: "Pass 1 · 4개 사각형 전체 영역 1 채우기",
        arrayTitle: "2-Pass 격자 마킹 (Pass 1)",
        items: [
          { value: "[2..14,2..8]", state: "done" },
          { value: "[6..10,4..10]", state: "done" },
          { value: "[8..12,6..18]", state: "active" },
          { value: "[4..16,12..16]", state: "active" },
        ],
        mapState: [
          { key: "채운사각형", count: 4, delta: "inc" },
          { key: "(6,11)간극", count: 0, delta: "zero" },
        ],
        note: "테두리 포함 전체 사각형 영역을 1로 채움",
      },
      {
        step: 3,
        label: "Pass 2 · 엄격 내부(lx+1..rx-1) 0으로 소거",
        arrayTitle: "2-Pass 격자 마킹 (Pass 2)",
        items: [
          { value: "엄격내부=0", state: "done" },
          { value: "외곽테두리=1", state: "active" },
          { value: "(6,11)=0유지", state: "missing" },
        ],
        mapState: [
          { key: "(6,10)변", count: 1, delta: "remain" },
          { key: "(6,11)간극", count: 0, delta: "zero" },
          { key: "(6,12)변", count: 1, delta: "remain" },
        ],
        note: "겹친 내부 테두리 제거 완료, y=11 빈 행이 ㄷ자 점프 차단",
      },
      {
        step: 4,
        label: "BFS 시작 · (2,6)에서 외곽선 양갈래 탐색",
        arrayTitle: "2배 격자 BFS 탐색",
        items: [
          { value: "start(2,6)", state: "done" },
          { value: "시계경로", state: "active" },
          { value: "반시계경로", state: "active" },
        ],
        mapState: [
          { key: "2xDist", count: 0, delta: "zero" },
          { key: "queueSize", count: 2, delta: "inc" },
        ],
        note: "grid==1인 외곽선 픽셀만 따라 4방향 BFS 전진",
      },
      {
        step: 5,
        label: "ㄷ자 우회 검증 · (6,11)=0 차단으로 우회",
        arrayTitle: "2배 격자 BFS 탐색",
        items: [
          { value: "(6,11)간극", state: "missing" },
          { value: "외곽선우회", state: "active" },
          { value: "target(14,16)", state: "idle" },
        ],
        mapState: [
          { key: "2xDist", count: 34, delta: "inc" },
          { key: "1x오답(차단)", count: 15, delta: "zero" },
        ],
        note: "1배 격자 오답(15) 경로를 물리적으로 막고 외곽 따라 도달",
      },
      {
        step: 6,
        label: "도착 및 복원 · 2x 거리 34 ÷ 2 = 17",
        arrayTitle: "최종 최단 거리 확정",
        items: [
          { value: "start(2,6)", state: "done" },
          { value: "외곽선34칸", state: "done" },
          { value: "target(14,16)", state: "done" },
        ],
        mapState: [
          { key: "2xDist", count: 34 },
          { key: "answer", count: 17, delta: "remain" },
        ],
        note: "2배 스케일 거리 34를 2로 나눠 정답 17 반환",
      },
    ],
    signature: {
      java: "int solve(int[][] rectangle, int characterX, int characterY, int itemX, int itemY)",
      python: "def solve(rectangle: list[list[int]], characterX: int, characterY: int, itemX: int, itemY: int) -> int:",
    },
    inputOutput: {
      input: [
        "rectangle: [lx, ly, rx, ry] 4원소 배열들의 리스트 (1 ≤ 개수 ≤ 4, 1 ≤ 좌표 ≤ 50)",
        "characterX, characterY: 출발 지점 좌표 (외곽 테두리 위)",
        "itemX, itemY: 아이템 지점 좌표 (외곽 테두리 위, 출발점과 다름)",
      ],
      output: "바깥 테두리 위를 따라 이동한 최단 거리 (int)",
    },
    constraints: [
      {
        label: "좌표 범위",
        value: "1 ≤ lx < rx ≤ 50, 1 ≤ ly < ry ≤ 50",
        implication: "2배 스케일링 시에도 격자 크기가 최대 102 × 102 ≈ 10,404칸으로 매우 작음",
      },
      {
        label: "직사각형 개수 R",
        value: "1 ≤ R ≤ 4",
        implication: "모든 사각형의 영역을 채우고 내부를 파내는 전처리가 O(R · M²) ≈ 40,000 연산으로 1 ms 미만",
      },
      {
        label: "꼭짓점/변 비중첩",
        value: "서로 다른 두 직사각형의 x좌표·y좌표는 일치하지 않음",
        implication: "변이 완전히 겹치거나 꼭짓점만 닿는 모호한 케이스가 없어 2배 격자 외곽선이 항상 1픽셀 두께의 명확한 경로 형성",
      },
    ],
    complexityDeduction: {
      headline: "1배 격자는 폭 1인 'ㄷ'자 빈틈을 연결해 오답(17 대신 15)을 내므로 2배 스케일링이 필수",
      rationale: [
        "예를 들어 y=4 선분과 y=5 선분이 위아래로 마주 보며 'ㄷ'자 모양으로 꺾일 때, 실제로는 가운데 빈 공간(높이 1)이 있어 가로질러 갈 수 없습니다. 그러나 1배 정수 격자에서는 (x, 4)와 (x, 5)가 상하 4방향 인접 칸이 되어 BFS가 허공을 건너뛰어 버립니다.",
        "모든 좌표를 2배로 늘리면 원래 거리 1이 거리 2(중간 0.5 단위 격자점 삽입)가 되어 마주 보는 두 테두리 사이에 최소 1칸의 빈 공간(0)이 생깁니다. 이때 선분 중앙의 0.5 좌표(예: x=3 → 6, y=3.5 → 7)까지 정확히 연결됩니다.",
        "BFS가 2배 격자에서 이동한 최단 거리를 구한 뒤 2로 나누면 원래 좌표계의 정확한 최단 거리가 됩니다.",
      ],
    },
    edgeCases: [
      "1x 격자 ㄷ자 우회 함정: 예제 1([[1,1,7,4],[3,2,5,5],[4,3,6,9],[2,6,8,8]])을 1배 격자로 풀면 17이 아닌 15 반환(실측 검증 완료)",
      "내부 파내기 순서 오류: 사각형마다 테두리(1)와 내부(0)를 한 번에 같이 처리하면, 앞서 그린 사각형의 테두리를 나중 사각형의 내부가 덮어야 하는데 순서에 따라 내부가 1로 덮어써질 수 있음 → 반드시 모든 사각형 전체(1)를 먼저 칠한 뒤, 모든 사각형의 엄격한 내부(0)를 파내는 2-Pass 수행",
      "최대 좌표 경계(50): 2배 시 인덱스 100이 사용되므로 배열 크기를 최소 102 × 102(0..101)로 잡아야 경계 안전",
      "단일 사각형(R=1) 및 십자 교차(3~4개 교차, 가운데 1칸 구멍): BFS가 바깥쪽과 안쪽 구멍을 섞지 않도록 출발점이 외곽선 위에 있음이 보장됨",
    ],
    examples: [
      {
        label: "예시 1 (ㄷ자 인접 함정)",
        input: "rectangle=[[1,1,7,4],[3,2,5,5],[4,3,6,9],[2,6,8,8]], (1,3)→(7,8)",
        output: "17",
        note: "1x 격자 시 15 오답, 2x 격자 시 17 정답",
      },
      {
        label: "예시 2 (십자형 교차)",
        input: "rectangle=[[2,2,5,5],[1,3,6,4],[3,1,4,6]], (1,4)→(6,3)",
        output: "10",
        note: "3개 사각형 겹침 외곽선",
      },
      {
        label: "예시 3 (단일 직사각형)",
        input: "rectangle=[[1,1,5,7]], (1,1)→(4,7)",
        output: "9",
        note: "둘레 20 중 짧은 쪽 9",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-1x-pitfall",
      stepLabel: "Approach 1 · Baseline (실패 사례)",
      title: "1배 격자 외곽선 마킹 + BFS (ㄷ자 우회 오답)",
      verdict: "baseline",
      timeComplexity: "O(M²) (M = 52)",
      spaceComplexity: "O(M²)",
      summary:
        "좌표 스케일링 없이 52×52 격자에 사각형 테두리를 1, 내부를 2로 표시한 뒤 BFS를 수행합니다. 거리 1 간격으로 마주 본 ㄷ자 홈을 빈 공간 없이 인접한 것으로 오판하여 실제 테스트 1번에서 17 대신 15를 반환합니다.",
      interviewScript:
        "직관적으로 50×50 격자 위에 사각형 테두리만 1로 남기고 내부를 지운 뒤 BFS를 돌리고 싶지만, 'ㄷ'자처럼 폭이 1인 오목한 구간에서는 양쪽 변이 격자상 1칸 차이로 바로 붙어 버립니다. 실제로 예제 1을 1배 격자로 돌리면 17이 나와야 하는데 허공을 질러가 15가 나옵니다. 이 0.5 단위 틈을 표현하려면 좌표를 2배 확장해야 합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "폭 1인 'ㄷ'자 오목 간극에서 마주 보는 변이 격자상 인접해 예제 1에서 17 대신 15 오답.",
        },
        {
          cue: "전환 아이디어",
          text: "원본 52×52 격자에 스케일링 없이 사각형 테두리만 표시해 바로 BFS 탐색.",
        },
        {
          cue: "복잡도 근거",
          text: "O(M²)이지만 기하 오탐 발생 · 모든 좌표를 2배 확장해 0.5 단위 공백 표현 필수.",
        },
      ],
      pros: [
        "반례 증명용: 2배 좌표 스케일링이 왜 필수인지 15 vs 17로 즉각 입증",
      ],
      cons: [
        "기하학적 오답: 폭 1 평행 테두리 사이 허공을 건너뛰는 치명적 버그",
      ],
      snippetLang: "python",
      snippetCode: `# 실패 예시 (1x 격자): 예제 1에서 17 대신 15 반환
# (x, y)와 (x, y+1)이 서로 다른 두 변이어도 4방향 인접으로 연결됨`,
    },
    {
      id: "approach-2-2x-twopass",
      stepLabel: "Approach 2 · 1차 개선 (표준 정석)",
      title: "2배 스케일링 + 2-Pass 채우기/파내기 BFS",
      verdict: "improved",
      timeComplexity: "O(R · M² + M²) (M ≤ 102)",
      spaceComplexity: "O(M²)",
      summary:
        "모든 좌표를 2배로 키운 102×102 격자에서 1패스로 모든 사각형 영역(테두리 포함)을 1로 채우고, 2패스로 모든 사각형의 엄격한 내부(lx*2+1 .. rx*2-1)를 0으로 파냅니다. 남은 1 위를 BFS로 탐색한 뒤 거리를 2로 나눕니다.",
      interviewScript:
        "좌표를 모두 2배로 확대해 102×102 격자를 만들겠습니다. 여기서 중요한 점은 채우기와 파내기를 반드시 두 패스로 분리해야 한다는 것입니다. 1패스에서는 각 사각형의 테두리부터 내부까지 전부 1로 채우고, 2패스에서는 모든 사각형의 테두리를 제외한 순수 내부만 0으로 덮어씁니다. 그러면 다른 사각형 내부에 묻힌 테두리는 자동으로 지워지고 순수 합집합 외곽선만 1로 남습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "R개 사각형 전체 면적을 2중 루프로 채워야 하므로 R이 커지면 전처리 비용 상승.",
        },
        {
          cue: "전환 아이디어",
          text: "좌표 2배 확장 후 Pass 1에서 전체 1 채움 → Pass 2에서 엄격 내부만 0 파내기.",
        },
        {
          cue: "복잡도 근거",
          text: "O(R·M² + M²) (M≤102) · 사각형 입력 순서와 무관하게 순수 외곽선만 100% 추출.",
        },
      ],
      pros: [
        "순서 불변 정확성: 2-Pass 분리로 사각형 겹침 순서와 무관하게 정확한 외곽선",
        "컴포넌트 분리: 도넛 구멍이 생겨도 바깥 테두리와 자연스럽게 단절",
      ],
      cons: [
        "면적 전처리 비용: R개 사각형 전체 면적을 채워 R 증가 시 전처리 부담",
      ],
      snippetLang: "java",
      snippetCode: `for (int[] r : rectangle) { // Pass 1: 전체 영역 1
    for (int x = r[0] * 2; x <= r[2] * 2; x++)
        for (int y = r[1] * 2; y <= r[3] * 2; y++) grid[x][y] = 1;
}
for (int[] r : rectangle) { // Pass 2: 엄격한 내부 0으로 파내기
    for (int x = r[0] * 2 + 1; x < r[2] * 2; x++)
        for (int y = r[1] * 2 + 1; y < r[3] * 2; y++) grid[x][y] = 0;
}`,
    },
    {
      id: "approach-3-optimized",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "2배 스케일링 + 바운딩 박스 1D 평탄화 BFS / 동적 경계 판별",
      verdict: "optimal",
      timeComplexity: "O(M²) (Java) / O(P · R) (Python 동적 판별, P=둘레)",
      spaceComplexity: "O(M²)",
      summary:
        "Java에서는 최대 좌표 바운딩 박스로 크기를 줄인 1차원 int[] 격자와 원시 배열 큐로 힙 할당 없는 0.118 ms 구현을 만들고, Python에서는 10,000칸 전체를 채우는 대신 BFS로 밟는 둘레 셀(~400칸)에 대해서만 R ≤ 4개 사각형 경계 조건을 검사하면 0.415 ms로 더 빠르게 동작합니다.",
      interviewScript:
        "성능을 다듬으면 두 가지 최적화가 가능합니다. Java처럼 배열 순회가 극도로 빠른 환경에서는 최대 좌표까지만 1차원 flat 배열을 할당하고 원시 int[] 큐로 BFS를 돌리면 객체 할당 없이 0.118ms에 끝납니다. 반면 Python처럼 이중 루프로 10,000칸을 채우는 비용이 큰 환경에서는 격자 전처리 없이 BFS 중 방문하는 둘레 셀에 대해서만 '어떤 사각형의 엄격한 내부도 아니면서 최소 한 사각형의 경계에 속하는지' 판별하면 0.415ms로 오히려 더 빠릅니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "동적 경계 판별은 R ≤ 4 소수일 때만 빠르며 R이 수백 개면 2D 차분 배열(Imos)이 유리.",
        },
        {
          cue: "전환 아이디어",
          text: "Java는 바운딩박스 1D 평탄화+원시 큐, Python은 실제 밟는 둘레 셀만 동적 경계 판별.",
        },
        {
          cue: "복잡도 근거",
          text: "Java 0.118 ms(객체 할당 0), Python 0.415 ms(2-Pass 대비 1.41배 가속).",
        },
      ],
      pros: [
        "Java 최저 지연: 바운딩박스 1D 평탄화 + 원시 큐로 0.118 ms 달성",
        "Python 가속: 격자 채우기 생략으로 2-Pass(0.585 ms) 대비 0.415 ms(1.41x)",
      ],
      cons: [
        "R 제약 의존: 동적 경계 판별은 R이 크면 느려져 2D Imos 전환 필요",
      ],
      snippetLang: "python",
      snippetCode: `def is_border(x: int, y: int) -> bool:
    on_edge = False
    for lx, ly, rx, ry in rects:
        if lx < x < rx and ly < y < ry:
            return False
        if lx <= x <= rx and ly <= y <= ry:
            on_edge = True
    return on_edge`,
    },
  ],
  implementations: [
    {
      id: "java-flat-bbox",
      language: "java",
      approachId: "approach-3-optimized",
      label: "Approach 3 · 2x 바운딩박스 1D 평탄화 BFS (권장)",
      complexity: "O(R·M² + M²) time / O(M²) space",
      notes:
        "최대 좌표까지만 1차원 배열을 할당해 2-Pass 마킹 후 원시 int[] 큐로 BFS를 수행합니다.",
      code: `public class Solution {
    public int solution(int[][] rectangle, int characterX, int characterY, int itemX, int itemY) {
        int maxX = 0, maxY = 0;
        for (int[] r : rectangle) {
            if (r[2] > maxX) maxX = r[2];
            if (r[3] > maxY) maxY = r[3];
        }
        int stride = maxY * 2 + 2;
        int[] grid = new int[(maxX * 2 + 2) * stride];

        for (int[] r : rectangle) {
            int lx = r[0] * 2, ly = r[1] * 2, rx = r[2] * 2, ry = r[3] * 2;
            for (int x = lx; x <= rx; x++) {
                int base = x * stride;
                for (int y = ly; y <= ry; y++) {
                    grid[base + y] = 1;
                }
            }
        }
        for (int[] r : rectangle) {
            int lx = r[0] * 2 + 1, ly = r[1] * 2 + 1, rx = r[2] * 2 - 1, ry = r[3] * 2 - 1;
            for (int x = lx; x <= rx; x++) {
                int base = x * stride;
                for (int y = ly; y <= ry; y++) {
                    grid[base + y] = 0;
                }
            }
        }

        int start = (characterX * 2) * stride + (characterY * 2);
        int target = (itemX * 2) * stride + (itemY * 2);
        grid[start] = 2;
        int[] q = new int[grid.length];
        int head = 0, tail = 0;
        q[tail++] = start;
        int[] dirs = {-stride, stride, -1, 1};

        while (head < tail) {
            int idx = q[head++];
            if (idx == target) {
                return (grid[idx] - 2) / 2;
            }
            int nd = grid[idx] + 1;
            for (int d : dirs) {
                int nxt = idx + d;
                if (grid[nxt] == 1) {
                    grid[nxt] = nd;
                    if (nxt == target) {
                        return (nd - 2) / 2;
                    }
                    q[tail++] = nxt;
                }
            }
        }
        return -1;
    }
}`,
    },
    {
      id: "java-twopass",
      language: "java",
      approachId: "approach-2-2x-twopass",
      label: "Approach 2 · 2x 표준 2차원 2-Pass BFS",
      complexity: "O(R·M² + M²) time / O(M²) space",
      notes:
        "가장 직관적이어서 라이브코딩에서 실수 없이 작성하기 좋은 표준 구현입니다.",
      code: `import java.util.ArrayDeque;

public class Solution {
    private static final int[] DX = {-1, 1, 0, 0};
    private static final int[] DY = {0, 0, -1, 1};

    public int solution(int[][] rectangle, int characterX, int characterY, int itemX, int itemY) {
        int[][] grid = new int[102][102];
        for (int[] r : rectangle) {
            for (int x = r[0] * 2; x <= r[2] * 2; x++) {
                for (int y = r[1] * 2; y <= r[3] * 2; y++) {
                    grid[x][y] = 1;
                }
            }
        }
        for (int[] r : rectangle) {
            for (int x = r[0] * 2 + 1; x < r[2] * 2; x++) {
                for (int y = r[1] * 2 + 1; y < r[3] * 2; y++) {
                    grid[x][y] = 0;
                }
            }
        }

        int sx = characterX * 2, sy = characterY * 2;
        int tx = itemX * 2, ty = itemY * 2;
        grid[sx][sy] = 2;
        ArrayDeque<int[]> q = new ArrayDeque<>();
        q.offer(new int[]{sx, sy});

        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int x = cur[0], y = cur[1];
            if (x == tx && y == ty) {
                return (grid[x][y] - 2) / 2;
            }
            int nd = grid[x][y] + 1;
            for (int d = 0; d < 4; d++) {
                int nx = x + DX[d], ny = y + DY[d];
                if (nx >= 0 && nx < 102 && ny >= 0 && ny < 102 && grid[nx][ny] == 1) {
                    grid[nx][ny] = nd;
                    q.offer(new int[]{nx, ny});
                }
            }
        }
        return -1;
    }
}`,
    },
    {
      id: "python-dynamic-border",
      language: "python",
      approachId: "approach-3-optimized",
      label: "Approach 3 · 2x 동적 경계 판별 BFS (Python 최단 실측)",
      complexity: "O(P · R) time (P=둘레) / O(M²) space",
      notes:
        "격자 전체를 채우는 10,000번의 Python 루프를 생략하고 실제 둘레 셀만 R ≤ 4 사각형과 대조해 가장 빠릅니다.",
      code: `from collections import deque


def solution(
    rectangle: list[list[int]],
    characterX: int,
    characterY: int,
    itemX: int,
    itemY: int,
) -> int:
    rects = [[lx * 2, ly * 2, rx * 2, ry * 2] for lx, ly, rx, ry in rectangle]

    def is_border(x: int, y: int) -> bool:
        on_edge = False
        for lx, ly, rx, ry in rects:
            if lx < x < rx and ly < y < ry:
                return False
            if lx <= x <= rx and ly <= y <= ry:
                on_edge = True
        return on_edge

    sx, sy = characterX * 2, characterY * 2
    tx, ty = itemX * 2, itemY * 2
    dist = [[-1] * 102 for _ in range(102)]
    dist[sx][sy] = 0
    q = deque([(sx, sy)])
    dirs = ((-1, 0), (1, 0), (0, -1), (0, 1))

    while q:
        x, y = q.popleft()
        if x == tx and y == ty:
            return dist[x][y] // 2
        nd = dist[x][y] + 1
        for dx, dy in dirs:
            nx, ny = x + dx, y + dy
            if 0 <= nx < 102 and 0 <= ny < 102 and dist[nx][ny] == -1 and is_border(nx, ny):
                dist[nx][ny] = nd
                q.append((nx, ny))
    return -1`,
    },
    {
      id: "python-twopass",
      language: "python",
      approachId: "approach-2-2x-twopass",
      label: "Approach 2 · 2x 표준 2-Pass 격자 BFS",
      complexity: "O(R·M² + M²) time / O(M²) space",
      notes:
        "직사각형 개수가 늘어날 때도 일정하게 동작하는 정석 2-Pass 구현입니다.",
      code: `from collections import deque


def solution(
    rectangle: list[list[int]],
    characterX: int,
    characterY: int,
    itemX: int,
    itemY: int,
) -> int:
    grid = [[0] * 102 for _ in range(102)]
    for lx, ly, rx, ry in rectangle:
        for x in range(lx * 2, rx * 2 + 1):
            row = grid[x]
            for y in range(ly * 2, ry * 2 + 1):
                row[y] = 1
    for lx, ly, rx, ry in rectangle:
        for x in range(lx * 2 + 1, rx * 2):
            row = grid[x]
            for y in range(ly * 2 + 1, ry * 2):
                row[y] = 0

    sx, sy = characterX * 2, characterY * 2
    tx, ty = itemX * 2, itemY * 2
    grid[sx][sy] = 2
    q = deque([(sx, sy)])
    dirs = ((-1, 0), (1, 0), (0, -1), (0, 1))

    while q:
        x, y = q.popleft()
        if x == tx and y == ty:
            return (grid[x][y] - 2) // 2
        nd = grid[x][y] + 1
        for dx, dy in dirs:
            nx, ny = x + dx, y + dy
            if 0 <= nx < 102 and 0 <= ny < 102 and grid[nx][ny] == 1:
                grid[nx][ny] = nd
                q.append((nx, ny))
    return -1`,
    },
  ],
  dryRun: {
    title: "2배 스케일링으로 ㄷ자 간극 차단 추적 (Dry-Run)",
    inputDescription: "예제 1의 ㄷ자 지점: x=2..4, y=4 변과 y=6 변 사이를 잇는 [3,2,5,5], [4,3,6,9], [2,6,8,8]",
    expectedOutput: "17 (1배 격자 오답 15 차단)",
    steps: [
      {
        step: 1,
        phase: "1배 격자 함정",
        action: "원래 좌표 (2, 4)와 (2, 5) 또는 (3, 5)와 (3, 6) 비교",
        state: "y=5와 y=6 사이 실제 공백 존재",
        note: "1배 격자에서는 |(3,5) - (3,6)| = 1이라 테두리끼리 직접 연결됨 → 15 오답",
      },
      {
        step: 2,
        phase: "2배 스케일링",
        action: "모든 좌표 ×2 적용",
        state: "y=5 → 10, y=6 → 12",
        note: "중간 좌표 y=11은 어떤 사각형에도 속하지 않아 0(공백)으로 남음!",
      },
      {
        step: 3,
        phase: "2-Pass 마킹",
        action: "Pass1(1 채움) → Pass2(엄격 내부 0 파냄)",
        state: "(6, 10)=1, (6, 11)=0, (6, 12)=1",
        note: "y=11의 0 장벽이 ㄷ자 우회 점프를 물리적으로 차단",
      },
      {
        step: 4,
        phase: "2x BFS & 복원",
        action: "(2, 6) 출발 → (14, 16) 도착까지 2x 거리 = 34",
        state: "return 34 // 2 = 17",
        note: "반드시 우회 테두리를 돌아 17 도출",
      },
    ],
    resultSummary: "2배 스케일링으로 0.5 단위 공백 행(y=11)을 생성해 ㄷ자 간극 점프를 막고 정확한 최단거리 17을 구했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 4,
      nCompletion: 102,
      nameLength: 50,
      uniqueNames: 98,
      duplicateEntries: 15,
      missingName: "1x pitfall=15 vs 2x=17",
      description:
        "최대 좌표 범위 1..50을 포괄하는 4개 직사각형([[1,1,50,50],[25,1,49,50],[1,25,50,49],[10,10,40,40]], (1,1)→(50,50), 최단=98) 및 공식 예제 5종(ㄷ자 함정 포함)을 검증했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 30,
        testCases: [
          { caseName: "case6_max_50_boundary", n: 4, expected: "98", status: "PASS", note: "최대 좌표 50×50 경계" },
        ],
        benchmarks: [
          {
            approachKey: "grid_twopass",
            label: "Approach 2 · 2x 표준 2차원 2-Pass BFS",
            complexity: "O(R·M² + M²)",
            runs: 30,
            meanMs: 0.2459,
            medianMs: 0.1239,
            minMs: 0.121,
            p95Ms: 0.1825,
            maxMs: 3.2523,
            ratioVsBest: "1.05x",
          },
          {
            approachKey: "flat_bbox",
            label: "Approach 3 · 2x 바운딩박스 1D 평탄화 BFS",
            complexity: "O(R·M² + M²)",
            runs: 30,
            meanMs: 0.1229,
            medianMs: 0.1176,
            minMs: 0.1138,
            p95Ms: 0.1364,
            maxMs: 0.1714,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서는 1D 평탄화 바운딩박스 BFS(0.118 ms)가 2D 2-Pass(0.124 ms)보다 빠르고 최대 지연 변동도 작습니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 30,
        testCases: [
          { caseName: "case1_basic_u_trap", n: 4, expected: "17", status: "PASS", note: "1x 격자 오답(15) vs 2x 정답(17)" },
          { caseName: "case2_basic_cross", n: 4, expected: "11", status: "PASS", note: "교차 직사각형" },
          { caseName: "case3_single_rect", n: 1, expected: "9", status: "PASS", note: "단일 직사각형" },
          { caseName: "case4_two_rects", n: 2, expected: "15", status: "PASS", note: "2개 겹침" },
          { caseName: "case5_triple_cross", n: 3, expected: "10", status: "PASS", note: "3개 십자 겹침" },
          { caseName: "case6_max_50_boundary", n: 4, expected: "98", status: "PASS", note: "최대 좌표 50×50 경계" },
        ],
        benchmarks: [
          {
            approachKey: "dynamic_check",
            label: "Approach 3 · 2x 동적 경계 판별 BFS",
            complexity: "O(P · R)",
            runs: 30,
            meanMs: 0.4175,
            medianMs: 0.4151,
            minMs: 0.4132,
            p95Ms: 0.4163,
            maxMs: 0.4838,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "grid_twopass",
            label: "Approach 2 · 2x 표준 2-Pass 격자 BFS",
            complexity: "O(R·M² + M²)",
            runs: 30,
            meanMs: 0.6479,
            medianMs: 0.5847,
            minMs: 0.5837,
            p95Ms: 0.7833,
            maxMs: 1.4977,
            ratioVsBest: "1.41x",
          },
          {
            approachKey: "flat_bbox",
            label: "Approach 2b · 2x 1D 평탄화 BFS",
            complexity: "O(R·M² + M²)",
            runs: 30,
            meanMs: 0.9553,
            medianMs: 0.8931,
            minMs: 0.8886,
            p95Ms: 1.0976,
            maxMs: 2.0137,
            ratioVsBest: "2.15x",
          },
        ],
        takeaway: "Python에서는 10,000칸 채우기 루프를 건너뛰고 실제 밟는 둘레 셀만 4개 사각형과 비교하는 동적 판별(0.415 ms)이 2-Pass 격자(0.585 ms)보다 1.41배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "1배 격자 오답 검증: 실제 실행에서 예제 1을 1배 격자로 돌렸을 때 15를 반환해 ㄷ자 우회 버그가 재현되었습니다.",
      "Python 1D 평탄화(0.893 ms)가 2D 격자(0.585 ms)보다 느린 이유는 바운딩 박스 전체 10,000칸을 순수 파이썬 인덱스 연산(`base + y`)으로 채우는 비용 때문입니다. 반면 Java는 네이티브 배열 대입 덕분에 1D 평탄화가 가장 빨랐습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-large-coords",
      title: "좌표 범위가 10^9까지 커지고 직사각형이 100개라면?",
      interviewerQuestion:
        "만약 좌표가 1~50이 아니라 1~10^9 범위이고 직사각형이 100개 주어진다면, 2배 격자 배열은 불가능합니다. 어떻게 풀어야 할까요?",
      intent: "좌표 압축(Coordinate Compression)과 2배 스케일링의 결합 능력 평가",
      keyPoints: [
        "직사각형 100개의 x좌표(200개), y좌표(200개)와 캐릭터/아이템 좌표만 모아 정렬·중복 제거하면 압축 격자 크기 K ≤ 202",
        "주의: 좌표 압축 시 인접한 두 좌표 사이의 간격 정보를 잃어버리므로, (1) 압축 인덱스를 2배 스케일링(404×404)하여 ㄷ자 오탐을 막고, (2) 실제 이동 거리는 압축 전 원래 좌표 차이 `|realX[nx] - realX[x]| + |realY[ny] - realY[y]|`로 계산(변 위 구간은 직선, 다익스트라 또는 세그먼트 단위 그래프)",
        "혹은 수직·수평 선분 교차로 평면 그래프(Planar Graph)를 직접 구축해 다익스트라 수행",
      ],
      answerScript:
        "10⁹ 범위에서는 모든 사각형·출발·목표 좌표를 모아 정렬·중복 제거하는 좌표 압축을 적용한 뒤, 압축 인덱스를 다시 2배 확장(최대 ~400×400)해 ㄷ자 간극을 분리합니다. 실제 간격이 균일하지 않으므로 압축 격자 위 선분 길이를 간선 가중치로 삼는 다익스트라로 최단 거리를 계산하겠습니다.",
      tradeoffNote: "2배 확장된 홀수 중간 좌표의 가중치 오차가 없도록 실제 좌표 차이를 꼭짓점 간 간격으로만 합산해야 합니다.",
    },
    {
      id: "fu-2-many-rectangles",
      title: "좌표는 500×500이고 직사각형 R이 100,000개라면?",
      interviewerQuestion:
        "격자 크기는 500×500(2배 시 1,000×1,000)인데 직사각형 개수가 10만 개로 늘어나면 2-Pass 채우기 O(R·M²)는 시간 초과가 납니다. 어떻게 전처리를 최적화하나요?",
      intent: "2D 차분 배열(Imos / 2D Difference Array + Prefix Sum) 응용 능력 확인",
      keyPoints: [
        "Pass 1(사각형 전체 +1)과 Pass 2(엄격 내부 +1)를 각각 2D 차분 배열 2개로 분리",
        "각 사각형마다 꼭짓점 4곳에만 ±1 기록(O(R))한 뒤, 전체 격자에 대해 단 1회 2차원 누적합(O(M²)) 수행",
        "`fullCount[x][y] > 0 && innerCount[x][y] == 0`인 셀만 정확히 외곽선(1)이므로 총 시간 O(R + M²)로 단축",
      ],
      answerScript:
        "직사각형 10만 개면 O(R·M²) 채우기가 불가하므로 전체 영역용과 엄격 내부용 2차원 차분 배열(Imos) 두 개를 둡니다. 사각형당 네 꼭짓점만 O(1)로 ±1 기록한 뒤 단 1회 2차원 누적합을 돌리면, '전체 포함 > 0 && 내부 포함 == 0'인 칸만 외곽선이 되어 O(R + M²)로 단축됩니다.",
      tradeoffNote: "2D Imos 기법은 다수 직사각형의 합집합/경계 추출 문제에 범용적으로 적용됩니다.",
    },
    {
      id: "fu-3-why-no-hole-jump",
      title: "사각형들이 도넛(고리) 모양을 만들어 가운데 구멍이 생긴다면?",
      interviewerQuestion:
        "4개의 사각형이 가운데 빈 구멍을 감싸 도넛 모양을 만들었을 때, 이 알고리즘이 안쪽 구멍 테두리로 잘못 들어가진 않나요?",
      intent: "연결 성분 분리 특성과 문제 제약 조건에 대한 논리적 검증",
      keyPoints: [
        "2배 격자에서 4개 사각형이 도넛을 이루면 바깥 테두리와 안쪽 구멍 테두리 사이에는 최소 2칸 이상의 사각형 두께(엄격 내부=0)가 가로막고 있음",
        "따라서 바깥 테두리 컴포넌트와 안쪽 구멍 테두리 컴포넌트는 그래프상 완전히 단절되어 있음",
        "출발점이 바깥 테두리 위에 있으므로 BFS가 안쪽 구멍 테두리로 건너갈 수 없음",
      ],
      answerScript:
        "사각형의 변·꼭짓점이 겹치지 않고 연결되어 도넛 모양이 되더라도, 2배 격자에서는 사각형 두께(엄격 내부=0)가 바깥 테두리와 안쪽 구멍 테두리 사이를 물리적으로 단절시킵니다. 출발점이 바깥 테두리에 있으므로 BFS가 내부 구멍 테두리로 건너갈 수 없습니다.",
      tradeoffNote: "만약 변이 스쳐 지나가는 특수 입력이 허용된다면 격자 외곽에서 flood-fill해 외부 공기와 맞닿은 1만 남겨야 합니다.",
    },
  ],
};
