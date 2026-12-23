import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bfs-fill-puzzle-pieces",
  categoryId: "dfs-bfs",
  title: "퍼즐 조각 채우기",
  level: 3,
  programmersId: "84021",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/84021",
  updatedAt: "2026-12-22",
  estimatedMinutes: 35,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (BFS 컴포넌트 추출 → 원점 정규화 → 90도 4회 회전 vs 캐노니컬 해싱)",
    sessionGoal:
      "빈칸(0)과 퍼즐 조각(1)을 BFS로 추출한 뒤, 원점 기준 정규화·90도 회전(4방향, 반전 금지)을 버그 없이 모듈화하는 구현 역량과 캐노니컬 시그니처 해싱의 확장성을 설명합니다.",
    timeAllocation: [
      { phase: "Step 1. 규칙 해석(인접 공백 0, 반전 금지) & 모듈 분해", minutes: "5 min" },
      { phase: "Step 2. 2D 행렬 회전 vs 좌표 정규화 vs 캐노니컬 해싱", minutes: "8 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "11 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "5 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "6 min" },
    ],
    complexityEvolution: "부분행렬 회전 매칭 O(H·P·K) → 좌표 정규화 매칭 O(H·P·K) → 캐노니컬 해싱 O((H+P)·K log K)",
    keyPattern: "BFS 컴포넌트 정규화 + 90도 회전 매칭",
  },
  spec: {
    problemStatement: [
      "N × N 크기의 정사각형 게임 보드 game_board와 퍼즐 조각이 놓인 테이블 table이 주어집니다. game_board에서는 0이 빈칸, 1이 이미 채워진 칸을 의미하며, 반대로 table에서는 1이 퍼즐 조각, 0이 빈 공간을 의미합니다.",
      "테이블 위에서 상·하·좌·우로 연결된 1들의 묶음이 하나의 퍼즐 조각입니다. 조각은 90도씩 회전할 수 있지만 뒤집기(좌우·상하 반전)는 불가능하며, 게임 보드의 빈칸 묶음(연결된 0들)에 딱 맞게 끼워 넣어야 합니다. 조각을 끼운 뒤 주변에 인접한 빈칸이 남으면 안 되므로, 결국 보드의 최대 연결 빈칸 컴포넌트와 퍼즐 조각의 모양이 정확히 일치해야 합니다.",
      "규칙에 맞게 퍼즐 조각을 최대한 많이 채워 넣었을 때, 게임 보드에서 채울 수 있는 총 칸 수의 최댓값을 반환하세요.",
    ],
    sampleCases: [
      {
        input:
          "game_board = [[1,1,0,0,1,0],[0,0,1,0,1,0],[0,1,1,0,0,1],[1,1,0,1,1,1],[1,0,0,0,1,0],[0,1,1,1,0,0]]\ntable = [[1,0,0,1,1,0],[1,0,1,0,1,0],[0,1,1,0,1,1],[0,0,1,0,0,0],[1,1,0,1,1,0],[0,1,0,0,0,0]]",
        output: "14",
        explanation: "크기 6, 5, 3짜리 퍼즐 조각을 각각 회전해 빈칸 컴포넌트에 정확히 맞춰 총 14칸을 채울 수 있습니다.",
      },
      {
        input: "game_board = [[0,0,0],[1,1,0],[1,1,1]]\ntable = [[1,1,1],[1,0,0],[0,0,0]]",
        output: "0",
        explanation: "4칸짜리 빈칸과 퍼즐 조각이 서로 거울 대칭(반전 관계)이어서 90도 회전만으로는 일치시킬 수 없습니다.",
      },
    ],
    summary:
      "N×N(3 ≤ N ≤ 50) 보드의 빈칸(0) 연결 요소와 테이블의 조각(1) 연결 요소를 추출해 90도 회전(반전 불가)으로 정확히 일치하는 쌍을 최대한 매칭하고 총 채운 칸 수를 반환하세요. (원문 복제 대신 엔지니어링 스펙으로 재구성했으며, 정확한 조건은 하단 프로그래머스 원문 링크를 참고하세요.)",
    specSummary: {
      goal: "보드의 0-컴포넌트와 테이블의 1-컴포넌트를 90도 회전(반전 금지)으로 1:1 매칭해 채운 칸 수 최대화",
      input: "N×N 격자 game_board(0: 빈칸), table(1: 조각) (3 ≤ N ≤ 50)",
      output: "규칙에 맞게 채운 총 칸 수의 최댓값 (int)",
      keyConstraints: [
        "3 ≤ N ≤ 50 (셀 ≤ 2,500)",
        "4방향 연결 (대각선 제외)",
        "90도 4회전만 허용 (반전 금지)",
        "인접 빈칸 잔여 금지 (1:1 일치)",
      ],
    },
    deductionFormula: {
      constraint: "N = 50 (셀 ≤ 2,500)",
      budget: "10⁶ 연산 이내",
      targetComplexity: "O(N² + H·P·K log K) / O(N² + (H+P)·K log K)",
    },
    edgeCaseMatrix: [
      {
        caseName: "거울상(L vs J) 반전 트랩",
        sampleInput: "L형 빈칸 vs J형 4칸 조각",
        handling: "반전 금지이므로 4회전 불일치 → 0 반환",
      },
      {
        caseName: "회전 후 음수 좌표 발생",
        sampleInput: "(r, c) → (c, −r) 회전 직후",
        handling: "매 회전마다 minR, minC 재차감 및 사전순 정렬 수행",
      },
      {
        caseName: "보드·테이블 타깃 값 반전",
        sampleInput: "board(0 추출) vs table(1 추출)",
        handling: "공통 extract(board, targetVal) 파라미터화로 추출 통합",
      },
      {
        caseName: "270도 회전 매칭",
        sampleInput: "3번째 회전에서 일치하는 L형",
        handling: "0°·90°·180°·270° 4회 루프에서 조기 break 매칭",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "보드 빈칸(0) 추출 · 6개 컴포넌트",
        arrayTitle: "game_board 0-컴포넌트 목록",
        items: [
          { value: "hole1(2칸)", state: "idle" },
          { value: "hole2(5칸)", state: "idle" },
          { value: "hole3(3칸)", state: "idle" },
          { value: "hole4(4칸)", state: "idle" },
          { value: "hole5(3칸)", state: "idle" },
          { value: "hole6(1칸)", state: "idle" },
        ],
        mapState: [
          { key: "holes", count: 6, delta: "inc" },
          { key: "total", count: 0, delta: "zero" },
        ],
        note: "BFS로 보드 빈칸 6개를 추출 후 (0,0) 원점 정규화",
      },
      {
        step: 2,
        label: "테이블 조각(1) 추출 · 5개 컴포넌트",
        arrayTitle: "table 1-컴포넌트 목록",
        items: [
          { value: "p1(2칸)", state: "idle" },
          { value: "p2(5칸)", state: "idle" },
          { value: "p3(4칸)", state: "idle" },
          { value: "p4(3칸)", state: "idle" },
          { value: "p5(2칸)", state: "idle" },
        ],
        mapState: [
          { key: "holes", count: 6 },
          { key: "pieces", count: 5, delta: "inc" },
          { key: "total", count: 0 },
        ],
        note: "테이블 조각 5개를 추출 후 (0,0) 원점 정규화",
      },
      {
        step: 3,
        label: "hole1(2칸) 매칭 · p1과 0° 일치 (+2)",
        arrayTitle: "회전 정규화 1:1 매칭",
        items: [
          { value: "hole1(2칸)", state: "done" },
          { value: "hole2(5칸)", state: "idle" },
          { value: "hole3(3칸)", state: "idle" },
          { value: "hole4(4칸)", state: "idle" },
        ],
        mapState: [
          { key: "matched", count: 1, delta: "inc" },
          { key: "total", count: 2, delta: "inc" },
        ],
        note: "p1(2칸) 0°에서 즉시 일치 → used[p1]=true, +2칸",
      },
      {
        step: 4,
        label: "hole2(5칸) 매칭 · p2와 0° 일치 (+5)",
        arrayTitle: "회전 정규화 1:1 매칭",
        items: [
          { value: "hole1(2칸)", state: "done" },
          { value: "hole2(5칸)", state: "done" },
          { value: "hole3(3칸)", state: "idle" },
          { value: "hole4(4칸)", state: "idle" },
        ],
        mapState: [
          { key: "matched", count: 2, delta: "inc" },
          { key: "total", count: 7, delta: "inc" },
        ],
        note: "p2(5칸) 0°에서 일치 → used[p2]=true, 누적 7칸",
      },
      {
        step: 5,
        label: "hole3(3칸) 매칭 · p4를 270° 회전 (+3)",
        arrayTitle: "회전 정규화 1:1 매칭",
        items: [
          { value: "hole1(2칸)", state: "done" },
          { value: "hole2(5칸)", state: "done" },
          { value: "hole3(3칸)", state: "done" },
          { value: "hole4(4칸)", state: "idle" },
        ],
        mapState: [
          { key: "matched", count: 3, delta: "inc" },
          { key: "total", count: 10, delta: "inc" },
        ],
        note: "p4(3칸) 270° 회전 후 정규화 일치 → 누적 10칸",
      },
      {
        step: 6,
        label: "hole4(4칸) 매칭 · p3을 90° 회전 (+4 → 14)",
        arrayTitle: "최종 매칭 결과 (총 14칸)",
        items: [
          { value: "hole1(2)", state: "done" },
          { value: "hole2(5)", state: "done" },
          { value: "hole3(3)", state: "done" },
          { value: "hole4(4)", state: "done" },
          { value: "잔여(3,1)", state: "missing" },
        ],
        mapState: [
          { key: "matched", count: 4, delta: "inc" },
          { key: "total", count: 14, delta: "remain" },
        ],
        note: "p3(4칸) 90° 회전 일치(+4) 후 잔여 불일치 → 총 14 반환",
      },
    ],
    signature: {
      java: "int solve(int[][] game_board, int[][] table)",
      python: "def solve(game_board: list[list[int]], table: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: [
        "game_board: N × N 이진 격자 (3 ≤ N ≤ 50, 0: 빈칸, 1: 블록)",
        "table: N × N 이진 격자 (3 ≤ N ≤ 50, 1: 퍼즐 조각, 0: 빈 공간)",
      ],
      output: "규칙을 만족하며 빈칸에 채운 퍼즐 조각들의 총 칸 수 최댓값",
    },
    constraints: [
      {
        label: "격자 크기 N",
        value: "3 ≤ N ≤ 50",
        implication: "총 셀 수 N² ≤ 2,500이므로 BFS 추출은 매우 가볍고, 핵심 승부처는 '정규화·회전 함수의 버그 없는 모듈화'",
      },
      {
        label: "빈칸·조각 대조",
        value: "인접 빈칸 잔여 금지 (1:1 정확 일치) & 대각선 비연결",
        implication: "game_board의 0-컴포넌트 전체와 table의 1-컴포넌트 전체의 합동(회전) 매칭으로 환원됨 (부분 삽입 고려 불필요)",
      },
      {
        label: "변환 제약",
        value: "0° / 90° / 180° / 270° 회전만 허용, 반전(Flip) 불가",
        implication: "대칭이 아닌 L자 vs J자 같은 거울상 조각은 절대 매칭되면 안 됨",
      },
    ],
    complexityDeduction: {
      headline: "최대 연결 요소 단위로 1:1 합동 매칭되므로 그리디(아무 동일 모양 매칭)가 최적이며, 핵심은 정규화 + 회전 모듈화",
      rationale: [
        "퍼즐 조각은 빈칸 컴포넌트 일부만 채울 수 없고 정확히 꽉 채워야 하므로, 크기와 회전 모양이 같은 빈칸과 조각은 항상 1:1로만 짝지어집니다. 따라서 매칭 순서에 따른 손해가 없어 발견 즉시 소거하는 그리디 매칭이 곧 최적해입니다.",
        "두 도형의 회전 일치 여부를 판별할 때는 (1) 모든 좌표를 `(r - minR, c - minC)`로 원점 정렬(정규화)해 시작 위치 차이를 없애고, (2) 90도 회전 `(r, c) -> (c, -r)` 후 다시 원점 정규화·정렬을 수행합니다.",
        "조각 수가 적고 유형이 반복될 때는 쌍별 회전 비교가 빠르고, 수백 개 이상의 서로 다른 조각이 쏟아질 때는 4회전 중 사전순 최소 시그니처로 묶는 캐노니컬 해싱이 O(H·P) 비교를 O(1) 해시 조회로 줄여 줍니다.",
      ],
    },
    edgeCases: [
      "거울상 반전 함정: L형([[0,1,1],[0,1,1],[0,0,1]]) vs J형([[0,1,0],[0,1,0],[1,1,0]]) → 크기 4로 동일하지만 회전만으로 불일치(0 반환)",
      "회전 후 원점 재정규화 누락: `(r, c) -> (c, -r)` 회전 시 음수 좌표가 발생하므로 매 회전마다 반드시 `minR, minC` 재차감 및 `(r, c)` 사전순 정렬 필요",
      "game_board와 table의 의미 반전: 보드는 `0`을 추출하고 테이블은 `1`을 추출해야 하므로 BFS 헬퍼에 `targetVal`을 파라미터화해 중복 코드 제거",
      "1×1 단일 칸 조각 다수: 크기 1은 회전과 무관하게 항상 `[(0, 0)]`으로 일치",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "6×6 보드 & 테이블 (예제 1)",
        output: "14",
        note: "6 + 5 + 3 = 14칸 매칭",
      },
      {
        label: "예시 2 (거울상 불일치)",
        input: "3×3 L형 빈칸 vs J형 조각",
        output: "0",
        note: "뒤집기 불가 규칙 검증",
      },
      {
        label: "예시 3 (270도 회전)",
        input: "3×3 L형 빈칸 vs 270도 회전된 조각",
        output: "4",
        note: "4회전 중 3번째 회전에서 일치",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-matrix-rot",
      stepLabel: "Approach 1 · Baseline",
      title: "바운딩 박스 2D 부분행렬 추출 + 행렬 회전",
      verdict: "baseline",
      timeComplexity: "O(N² + H · P · B²) (B=바운딩박스 한 변)",
      spaceComplexity: "O(N²)",
      summary:
        "각 BFS 컴포넌트의 min/max 행·열로 직사각형 2D 0/1 부분행렬을 만든 뒤, 빈칸 행렬과 크기가 같은 조각 행렬을 최대 4회 행렬 회전(`mat[h-1-r][c]`)해 비교합니다.",
      interviewScript:
        "가장 직관적인 접근은 각 빈칸과 조각을 최소 바운딩 박스 크기의 2차원 0/1 배열로 잘라내어 비교하는 것입니다. 다만 매번 2차원 배열을 새로 할당해 90도 회전 행렬을 만들어야 하고, 직사각형 모양에 따라 가로·세로가 바뀔 때마다 배열 차원 처리에 신경 써야 합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "매 회전마다 2D 배열을 새로 할당해야 하며 계단형 도형은 바운딩 박스 면적 B² 낭비.",
        },
        {
          cue: "전환 아이디어",
          text: "각 컴포넌트의 최소 바운딩 박스 2D 0/1 행렬을 잘라 최대 4회 행렬 회전 비교.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N² + H·P·B²) · 좌표 리스트 정규화로 빈칸 할당을 제거해 구현 간소화.",
        },
      ],
      pros: [
        "직관적 회전: 2D 행렬 회전(newMat[c][h-1-r])을 시각적으로 이해하기 쉬움",
        "Python C-가속: 작은 2D 리스트 == 비교가 C 레벨에서 빠르게 동작(1.41 ms)",
      ],
      cons: [
        "바운딩 박스 낭비: 계단형 도형에서 실제 셀 수 K 대비 B² 공간 낭비",
        "반복 배열 할당: 회전마다 새 2차원 행렬 생성 비용 발생",
      ],
      snippetLang: "python",
      snippetCode: `def to_matrix(cells):
    min_r, max_r = min(r for r, _ in cells), max(r for r, _ in cells)
    min_c, max_c = min(c for _, c in cells), max(c for _, c in cells)
    mat = [[0] * (max_c - min_c + 1) for _ in range(max_r - min_r + 1)]
    for r, c in cells:
        mat[r - min_r][c - min_c] = 1
    return mat

def rotate_matrix(mat):
    h, w = len(mat), len(mat[0])
    return [[mat[h - 1 - r][c] for r in range(h)] for c in range(w)]`,
    },
    {
      id: "approach-2-coords-rot",
      stepLabel: "Approach 2 · 1차 개선 (실전 라이브코딩 최적)",
      title: "좌표 리스트 원점 정규화 + 90도 회전 비교",
      verdict: "improved",
      timeComplexity: "O(N² + H · P · K log K)",
      spaceComplexity: "O(N²)",
      summary:
        "2D 부분행렬 대신 실제 셀 좌표 목록만 보관합니다. 모든 좌표를 `(r - minR, c - minC)`로 평행이동 후 정렬해 정규화하고, 90도 회전은 `(r, c) -> (c, -r)` 변환 뒤 다시 정규화하여 비교합니다.",
      interviewScript:
        "2차원 부분행렬 대신 실제 칸들의 좌표 목록으로 다루면 바운딩 박스 빈칸 낭비를 없애고 코드가 훨씬 깔끔해집니다. 핵심 헬퍼 3개—BFS 추출, 원점 정규화(minR/minC 빼고 정렬), 90도 회전((c, -r) 후 재정규화)—만 작성하면 되므로 면접 중 버그 없이 10분 내 구현 가능하며, Java 실측 기준 0.218ms로 가장 빨랐습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "같은 크기·다른 모양 조각이 수백 개 몰리면 O(H·P) 쌍별 비교가 병목으로 상승.",
        },
        {
          cue: "전환 아이디어",
          text: "실제 셀 좌표만 (r−minR, c−minC) 원점 정규화 후 (c, −r) 회전·재정규화로 비교.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N² + H·P·K log K) · 조기 break 덕분에 N≤50 Java 실측 최저(0.218 ms).",
        },
      ],
      pros: [
        "희소 표현 효율: 실제 셀 K개만 저장·회전해 바운딩 박스 낭비 제거",
        "모듈 재사용: targetVal 파라미터 BFS 1개로 보드(0)·테이블(1) 통합 처리",
        "최저 실측 지연: 조기 break 덕분에 Java 0.218 ms 실측 최저 기록",
      ],
      cons: [
        "쌍별 비교 병목: 동일 크기·상이 모양 조각 대량 입력 시 O(H·P) 비교 발생",
      ],
      snippetLang: "java",
      snippetCode: `List<int[]> normalize(List<int[]> cells) {
    int minR = Integer.MAX_VALUE, minC = Integer.MAX_VALUE;
    for (int[] p : cells) { minR = Math.min(minR, p[0]); minC = Math.min(minC, p[1]); }
    List<int[]> res = new ArrayList<>(cells.size());
    for (int[] p : cells) res.add(new int[]{p[0] - minR, p[1] - minC});
    res.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
    return res;
}

List<int[]> rotate(List<int[]> cells) {
    List<int[]> rot = new ArrayList<>(cells.size());
    for (int[] p : cells) rot.add(new int[]{p[1], -p[0]});
    return normalize(rot);
}`,
    },
    {
      id: "approach-3-canonical-hash",
      stepLabel: "Approach 3 · 확장성 최적 풀이",
      title: "캐노니컬 시그니처 해싱 (O(1) 버킷 매칭)",
      verdict: "optimal",
      timeComplexity: "O(N² + (H + P) · K log K)",
      spaceComplexity: "O(N²)",
      summary:
        "각 빈칸과 퍼즐 조각의 0°·90°·180°·270° 정규화 좌표 중 사전순으로 가장 앞선 대표 형태(Canonical Form) 하나만을 해시 키로 삼아, HashMap 빈도 차감으로 O(1)에 매칭합니다.",
      interviewScript:
        "만약 보드가 500×500 이상으로 커져 조각이 수천 개에 달한다면, 빈칸마다 모든 조각을 대조하는 O(H · P) 비교가 병목이 됩니다. 이를 해결하려면 도형의 4가지 회전 상태 중 사전순으로 가장 작은 정규화 좌표를 '캐노니컬 시그니처'로 정의하고, 빈칸들의 시그니처 빈도를 HashMap에 저장한 뒤 테이블의 조각 시그니처가 맵에 있으면 O(1)에 차감하면 됩니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "모든 조각을 무조건 4회전+직렬화하므로 소규모 N≤50에선 쌍별 비교보다 약간 느림(0.394 vs 0.218 ms).",
        },
        {
          cue: "전환 아이디어",
          text: "4회전 정규화 좌표 중 사전순 최소 시그니처를 해시 키로 삼아 HashMap O(1) 매칭.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N² + (H+P)·K log K) · O(H·P) 곱 연산을 선형 합으로 제거해 대규모 확장성 보장.",
        },
      ],
      pros: [
        "선형 매칭 달성: O(H·P) 쌍별 비교를 O(H+P) HashMap 차감으로 단축",
        "최악 입력 방어: 동일 크기·상이 모양 조각이 수천 개여도 안정적",
      ],
      cons: [
        "고정 전처리 비용: 항상 4회 회전+직렬화를 수행해 N≤50에선 Java 0.394 ms로 소폭 느림",
      ],
      snippetLang: "python",
      snippetCode: `def canonical_signature(cells):
    cur = normalize_coords(cells)
    best = cur
    for _ in range(3):
        cur = rotate_coords(cur)
        if cur < best:
            best = cur
    return best

hole_counts = Counter(canonical_signature(c) for c in extract(game_board, 0))
total = 0
for p_cells in extract(table, 1):
    sig = canonical_signature(p_cells)
    if hole_counts[sig] > 0:
        hole_counts[sig] -= 1
        total += len(sig)`,
    },
  ],
  implementations: [
    {
      id: "java-coords-pairwise",
      language: "java",
      approachId: "approach-2-coords-rot",
      label: "Approach 2 · 좌표 정규화 + 회전 매칭 (N≤50 권장)",
      complexity: "O(N² + H·P·K log K) time / O(N²) space",
      notes:
        "조기 break 덕분에 N ≤ 50 실측(0.218 ms)에서 시그니처 문자열 생성 없이 가장 빠르게 동작합니다.",
      code: `import java.util.ArrayList;
import java.util.List;

public class Solution {
    private static final int[] DR = {-1, 1, 0, 0};
    private static final int[] DC = {0, 0, -1, 1};

    public int solution(int[][] game_board, int[][] table) {
        List<List<int[]>> holes = new ArrayList<>();
        for (List<int[]> comp : extractComponents(game_board, 0)) {
            holes.add(normalize(comp));
        }
        List<List<int[]>> pieces = new ArrayList<>();
        for (List<int[]> comp : extractComponents(table, 1)) {
            pieces.add(normalize(comp));
        }

        boolean[] used = new boolean[pieces.size()];
        int total = 0;
        for (List<int[]> hole : holes) {
            for (int i = 0; i < pieces.size(); i++) {
                if (used[i] || pieces.get(i).size() != hole.size()) continue;
                List<int[]> cur = pieces.get(i);
                boolean matched = false;
                for (int rot = 0; rot < 4; rot++) {
                    if (sameShape(cur, hole)) {
                        used[i] = true;
                        total += hole.size();
                        matched = true;
                        break;
                    }
                    cur = rotate(cur);
                }
                if (matched) break;
            }
        }
        return total;
    }

    private List<List<int[]>> extractComponents(int[][] board, int targetVal) {
        int n = board.length;
        boolean[][] visited = new boolean[n][n];
        List<List<int[]>> comps = new ArrayList<>();
        int[] q = new int[n * n];

        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (board[r][c] == targetVal && !visited[r][c]) {
                    visited[r][c] = true;
                    int head = 0, tail = 0;
                    q[tail++] = r * n + c;
                    List<int[]> cells = new ArrayList<>();
                    while (head < tail) {
                        int idx = q[head++];
                        int cr = idx / n, cc = idx % n;
                        cells.add(new int[]{cr, cc});
                        for (int d = 0; d < 4; d++) {
                            int nr = cr + DR[d], nc = cc + DC[d];
                            if (nr >= 0 && nr < n && nc >= 0 && nc < n
                                    && !visited[nr][nc] && board[nr][nc] == targetVal) {
                                visited[nr][nc] = true;
                                q[tail++] = nr * n + nc;
                            }
                        }
                    }
                    comps.add(cells);
                }
            }
        }
        return comps;
    }

    private List<int[]> normalize(List<int[]> cells) {
        int minR = Integer.MAX_VALUE, minC = Integer.MAX_VALUE;
        for (int[] p : cells) {
            if (p[0] < minR) minR = p[0];
            if (p[1] < minC) minC = p[1];
        }
        List<int[]> res = new ArrayList<>(cells.size());
        for (int[] p : cells) {
            res.add(new int[]{p[0] - minR, p[1] - minC});
        }
        res.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        return res;
    }

    private List<int[]> rotate(List<int[]> cells) {
        List<int[]> rot = new ArrayList<>(cells.size());
        for (int[] p : cells) {
            rot.add(new int[]{p[1], -p[0]});
        }
        return normalize(rot);
    }

    private boolean sameShape(List<int[]> a, List<int[]> b) {
        for (int i = 0; i < a.size(); i++) {
            if (a.get(i)[0] != b.get(i)[0] || a.get(i)[1] != b.get(i)[1]) return false;
        }
        return true;
    }
}`,
    },
    {
      id: "java-canonical-hash",
      language: "java",
      approachId: "approach-3-canonical-hash",
      label: "Approach 3 · 캐노니컬 시그니처 해싱 (대규모 확장)",
      complexity: "O(N² + (H+P)·K log K) time / O(N²) space",
      notes:
        "조각 수가 수천 개 이상으로 커져 쌍별 매칭 O(H·P)를 피해야 할 때 쓰는 O(1) 해시 매칭 구현입니다.",
      code: `import java.util.*;

public class Solution {
    private static final int[] DR = {-1, 1, 0, 0};
    private static final int[] DC = {0, 0, -1, 1};

    public int solution(int[][] game_board, int[][] table) {
        Map<String, Integer> holeCounts = new HashMap<>();
        for (List<int[]> comp : extractComponents(game_board, 0)) {
            holeCounts.merge(canonicalSignature(comp), 1, Integer::sum);
        }
        int total = 0;
        for (List<int[]> comp : extractComponents(table, 1)) {
            String sig = canonicalSignature(comp);
            Integer cnt = holeCounts.get(sig);
            if (cnt != null && cnt > 0) {
                holeCounts.put(sig, cnt - 1);
                total += comp.size();
            }
        }
        return total;
    }

    private String canonicalSignature(List<int[]> raw) {
        List<int[]> cur = normalize(raw);
        String best = encode(cur);
        for (int r = 0; r < 3; r++) {
            cur = rotate(cur);
            String s = encode(cur);
            if (s.compareTo(best) < 0) best = s;
        }
        return best;
    }

    private String encode(List<int[]> cells) {
        StringBuilder sb = new StringBuilder(cells.size() * 4);
        for (int[] p : cells) sb.append(p[0]).append(',').append(p[1]).append(';');
        return sb.toString();
    }

    private List<List<int[]>> extractComponents(int[][] board, int targetVal) {
        int n = board.length;
        boolean[][] visited = new boolean[n][n];
        List<List<int[]>> comps = new ArrayList<>();
        int[] q = new int[n * n];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (board[r][c] == targetVal && !visited[r][c]) {
                    visited[r][c] = true;
                    int head = 0, tail = 0;
                    q[tail++] = r * n + c;
                    List<int[]> cells = new ArrayList<>();
                    while (head < tail) {
                        int idx = q[head++];
                        int cr = idx / n, cc = idx % n;
                        cells.add(new int[]{cr, cc});
                        for (int d = 0; d < 4; d++) {
                            int nr = cr + DR[d], nc = cc + DC[d];
                            if (nr >= 0 && nr < n && nc >= 0 && nc < n
                                    && !visited[nr][nc] && board[nr][nc] == targetVal) {
                                visited[nr][nc] = true;
                                q[tail++] = nr * n + nc;
                            }
                        }
                    }
                    comps.add(cells);
                }
            }
        }
        return comps;
    }

    private List<int[]> normalize(List<int[]> cells) {
        int minR = Integer.MAX_VALUE, minC = Integer.MAX_VALUE;
        for (int[] p : cells) {
            if (p[0] < minR) minR = p[0];
            if (p[1] < minC) minC = p[1];
        }
        List<int[]> res = new ArrayList<>(cells.size());
        for (int[] p : cells) res.add(new int[]{p[0] - minR, p[1] - minC});
        res.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        return res;
    }

    private List<int[]> rotate(List<int[]> cells) {
        List<int[]> rot = new ArrayList<>(cells.size());
        for (int[] p : cells) rot.add(new int[]{p[1], -p[0]});
        return normalize(rot);
    }
}`,
    },
    {
      id: "python-coords-pairwise",
      language: "python",
      approachId: "approach-2-coords-rot",
      label: "Approach 2 · 좌표 정규화 + 회전 매칭 (권장)",
      complexity: "O(N² + H·P·K log K) time / O(N²) space",
      notes:
        "튜플 기반 정규화와 4회전 비교로 가독성과 실행 속도(1.57 ms)의 균형이 가장 좋습니다.",
      code: `from collections import deque


def solution(game_board: list[list[int]], table: list[list[int]]) -> int:
    n = len(game_board)
    dirs = ((-1, 0), (1, 0), (0, -1), (0, 1))

    def extract(board: list[list[int]], target_val: int) -> list[list[tuple[int, int]]]:
        visited = [[False] * n for _ in range(n)]
        comps = []
        for r in range(n):
            for c in range(n):
                if board[r][c] == target_val and not visited[r][c]:
                    visited[r][c] = True
                    q = deque([(r, c)])
                    cells = []
                    while q:
                        cr, cc = q.popleft()
                        cells.append((cr, cc))
                        for dr, dc in dirs:
                            nr, nc = cr + dr, cc + dc
                            if 0 <= nr < n and 0 <= nc < n and not visited[nr][nc] and board[nr][nc] == target_val:
                                visited[nr][nc] = True
                                q.append((nr, nc))
                    comps.append(cells)
        return comps

    def normalize(cells: list[tuple[int, int]]) -> tuple[tuple[int, int], ...]:
        min_r = min(r for r, _ in cells)
        min_c = min(c for _, c in cells)
        return tuple(sorted((r - min_r, c - min_c) for r, c in cells))

    def rotate(cells: tuple[tuple[int, int], ...]) -> tuple[tuple[int, int], ...]:
        return normalize([(c, -r) for r, c in cells])

    holes = [normalize(c) for c in extract(game_board, 0)]
    pieces = [normalize(c) for c in extract(table, 1)]
    used = [False] * len(pieces)
    total = 0

    for h in holes:
        for i, p in enumerate(pieces):
            if used[i] or len(p) != len(h):
                continue
            cur = p
            matched = False
            for _ in range(4):
                if cur == h:
                    used[i] = True
                    total += len(h)
                    matched = True
                    break
                cur = rotate(cur)
            if matched:
                break
    return total`,
    },
    {
      id: "python-canonical-hash",
      language: "python",
      approachId: "approach-3-canonical-hash",
      label: "Approach 3 · 캐노니컬 시그니처 해싱",
      complexity: "O(N² + (H+P)·K log K) time / O(N²) space",
      notes:
        "조각 유형이 매우 다양해 쌍별 비교가 길어질 때 Counter 조회로 O(1) 매칭을 수행합니다.",
      code: `from collections import Counter, deque


def solution(game_board: list[list[int]], table: list[list[int]]) -> int:
    n = len(game_board)
    dirs = ((-1, 0), (1, 0), (0, -1), (0, 1))

    def extract(board: list[list[int]], target_val: int) -> list[list[tuple[int, int]]]:
        visited = [[False] * n for _ in range(n)]
        comps = []
        for r in range(n):
            for c in range(n):
                if board[r][c] == target_val and not visited[r][c]:
                    visited[r][c] = True
                    q = deque([(r, c)])
                    cells = []
                    while q:
                        cr, cc = q.popleft()
                        cells.append((cr, cc))
                        for dr, dc in dirs:
                            nr, nc = cr + dr, cc + dc
                            if 0 <= nr < n and 0 <= nc < n and not visited[nr][nc] and board[nr][nc] == target_val:
                                visited[nr][nc] = True
                                q.append((nr, nc))
                    comps.append(cells)
        return comps

    def normalize(cells: list[tuple[int, int]]) -> tuple[tuple[int, int], ...]:
        min_r = min(r for r, _ in cells)
        min_c = min(c for _, c in cells)
        return tuple(sorted((r - min_r, c - min_c) for r, c in cells))

    def canonical(cells: list[tuple[int, int]]) -> tuple[tuple[int, int], ...]:
        cur = normalize(cells)
        best = cur
        for _ in range(3):
            cur = normalize([(c, -r) for r, c in cur])
            if cur < best:
                best = cur
        return best

    hole_counts = Counter(canonical(c) for c in extract(game_board, 0))
    total = 0
    for p_cells in extract(table, 1):
        sig = canonical(p_cells)
        if hole_counts[sig] > 0:
            hole_counts[sig] -= 1
            total += len(sig)
    return total`,
    },
  ],
  dryRun: {
    title: "좌표 정규화 + 90도 회전 매칭 추적 (Dry-Run)",
    inputDescription: "L형 빈칸 [(0,0),(1,0),(2,0),(2,1)] vs 회전된 조각 [(0,0),(0,1),(0,2),(1,0)]",
    expectedOutput: "4",
    steps: [
      {
        step: 1,
        phase: "빈칸 정규화",
        action: "minR=0, minC=0 차감 후 정렬",
        state: "hole = [(0,0), (1,0), (2,0), (2,1)]",
        note: "원점 기준 4칸 L자",
      },
      {
        step: 2,
        phase: "조각 0°",
        action: "piece0 = [(0,0), (0,1), (0,2), (1,0)]",
        state: "piece0 != hole",
        note: "불일치 → 90도 회전 수행",
      },
      {
        step: 3,
        phase: "조각 90°",
        action: "(r,c)→(c,-r): [(0,0),(1,0),(2,0),(0,-1)] → minC=-1 보정",
        state: "piece90 = [(0,1), (1,1), (2,1), (0,0)] → 정렬 [(0,0),(0,1),(1,1),(2,1)]",
        note: "불일치 → 180도 회전 수행",
      },
      {
        step: 4,
        phase: "조각 180°",
        action: "(r,c)→(c,-r) 후 minR=-2 보정 및 정렬",
        state: "piece180 = [(0,2), (1,0), (1,1), (1,2)]",
        note: "불일치 → 270도 회전 수행",
      },
      {
        step: 5,
        phase: "조각 270°",
        action: "(r,c)→(c,-r) 후 minR=-2, minC=-1 보정 및 정렬",
        state: "piece270 = [(0,0), (1,0), (2,0), (2,1)] == hole",
        note: "정확히 일치 → used=True, total += 4",
      },
    ],
    resultSummary: "매 회전 후 (r - minR, c - minC) 재정규화와 정렬을 거쳐 270도 회전에서 L형 빈칸과 일치(4칸)를 검증했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 50,
      nCompletion: 144,
      nameLength: 4,
      uniqueNames: 2,
      duplicateEntries: 504,
      missingName: "L/J mirror trap",
      description:
        "최대 격자 50×50 위에 144개의 3~4칸 폴리오미노 빈칸·조각(총 504칸)을 배치한 최악 크기 입력과 거울상(L vs J) 반례, 270도 회전 매칭 케이스를 검증했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 15,
        testCases: [
          { caseName: "case6_50x50_144_pieces", n: 2500, expected: "504", status: "PASS", note: "50×50 격자 144개 조각" },
        ],
        benchmarks: [
          {
            approachKey: "coords_pairwise",
            label: "Approach 2 · 좌표 정규화 + 조기 break 매칭",
            complexity: "O(N² + H·P·K log K)",
            runs: 15,
            meanMs: 0.2373,
            medianMs: 0.2181,
            minMs: 0.1908,
            p95Ms: 0.3294,
            maxMs: 0.3705,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "canonical_hash",
            label: "Approach 3 · 캐노니컬 시그니처 해싱",
            complexity: "O(N² + (H+P)·K log K)",
            runs: 15,
            meanMs: 0.8153,
            medianMs: 0.3935,
            minMs: 0.3247,
            p95Ms: 0.9521,
            maxMs: 5.5389,
            ratioVsBest: "1.80x",
          },
        ],
        takeaway: "N≤50(144조각) 규모에서는 일치 즉시 break하는 좌표 쌍별 매칭(0.218 ms)이 모든 조각을 4회전+문자열 직렬화하는 캐노니컬 해싱(0.394 ms)보다 1.80배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 36, expected: "14", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_no_match", n: 9, expected: "0", status: "PASS", note: "기본 예제 2 (반전 불일치)" },
          { caseName: "case3_mirror_trap", n: 9, expected: "0", status: "PASS", note: "4칸 L vs J 거울상 트랩" },
          { caseName: "case4_rot_270_match", n: 9, expected: "4", status: "PASS", note: "270도 회전 매칭" },
          { caseName: "case5_min_3x3_all_1x1", n: 9, expected: "3", status: "PASS", note: "3×3 단일 1칸 조각 다수" },
          { caseName: "case6_50x50_144_pieces", n: 2500, expected: "504", status: "PASS", note: "50×50 격자 144개 조각" },
        ],
        benchmarks: [
          {
            approachKey: "matrix_match",
            label: "Approach 1 · 2D 부분행렬 회전",
            complexity: "O(N² + H·P·B²)",
            runs: 15,
            meanMs: 1.4126,
            medianMs: 1.41,
            minMs: 1.3942,
            p95Ms: 1.4248,
            maxMs: 1.4481,
            ratioVsBest: "1.00x (소형 조각 기준)",
          },
          {
            approachKey: "coords_pairwise",
            label: "Approach 2 · 좌표 정규화 회전",
            complexity: "O(N² + H·P·K log K)",
            runs: 15,
            meanMs: 1.5867,
            medianMs: 1.5737,
            minMs: 1.5628,
            p95Ms: 1.617,
            maxMs: 1.7062,
            ratioVsBest: "1.12x",
          },
          {
            approachKey: "canonical_hash",
            label: "Approach 3 · 캐노니컬 시그니처 해싱",
            complexity: "O(N² + (H+P)·K log K)",
            runs: 15,
            meanMs: 2.1742,
            medianMs: 2.1643,
            minMs: 2.1545,
            p95Ms: 2.2156,
            maxMs: 2.229,
            ratioVsBest: "1.54x",
          },
        ],
        takeaway: "Python에서는 작은 2~3×3 부분행렬 회전/비교가 C 레벨 list== 덕분에 1.41 ms로 빨랐으며, 좌표 정규화도 1.57 ms로 2 ms 미만입니다.",
      },
    ],
    interpretationNotes: [
      "캐노니컬 해싱은 항상 4회전을 모두 수행하는 고정 오버헤드가 있어 조각이 적거나(N≤50) 일찍 매칭되는 데이터에서는 쌍별 비교보다 약간 느릴 수 있습니다.",
      "그러나 서로 다른 모양의 같은 크기 조각이 수백~수천 개 존재해 매칭 실패 비교가 O(H·P)로 치솟는 최악 케이스에서는 캐노니컬 해싱만이 점근적 안정성을 보장합니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-flip-allowed",
      title: "조각 뒤집기(좌우/상하 반전)까지 허용되도록 규칙이 바뀐다면?",
      interviewerQuestion:
        "회전(4가지)뿐만 아니라 뒤집기(반전)까지 허용되어 총 8가지 이면체군(Dihedral Group D4) 대칭을 지원해야 한다면 어떻게 수정하시겠습니까?",
      intent: "2D 기하 대칭군 D4(4회전 × 2반전) 확장 가능성 확인",
      keyPoints: [
        "기존 4회전 루프를 수행한 뒤, 좌표를 x축 반전 `(-r, c)`(또는 `(r, -c)`)시켜 다시 4회전을 수행하면 D4의 8가지 상태를 모두 커버",
        "캐노니컬 해싱 구현에서는 `canonicalSignature` 함수 내부에서 4회전 + 반전 후 4회전 총 8개 중 최솟값만 고르면 매칭 로직 수정 없이 그대로 동작",
      ],
      answerScript:
        "반전이 허용되면 기존 4회전에 더해 (r, -c)로 뒤집은 상태에서 다시 90도씩 4회전해 총 8가지 D4 대칭 형태를 검사합니다. 특히 캐노니컬 해싱 구조에서는 canonicalSignature 내부에서 8가지 변환 중 사전순 최솟값만 선택하면 나머지 매칭 로직은 그대로 재사용됩니다.",
      tradeoffNote: "정사각형·일자 막대 같은 대칭 도형은 8가지 중 중복이 많지만 정규화 결과는 동일해 빈도 집계에 무관합니다.",
    },
    {
      id: "fu-2-sub-hole-packing",
      title: "빈칸이 남아도 상관없고 여러 조각을 한 빈칸에 합쳐 넣을 수 있다면?",
      interviewerQuestion:
        "지금 문제처럼 '딱 맞게 1:1'이 아니라, 큰 빈칸 하나에 작은 조각 여러 개를 조합해 최대한 많이 채우는 문제(예: 테트리스/Exact Cover)로 바뀐다면 기존 풀이가 통할까요?",
      intent: "1:1 합동 매칭(그리디 가능)과 다대일 타일링(NP-Complete 백트래킹/DLX)의 난이도 격차 이해 확인",
      keyPoints: [
        "빈칸에 여러 조각을 배치할 수 있게 되면 어떤 조각을 어떤 빈칸에 어떤 각도로 먼저 놓느냐에 따라 남은 공간이 달라지므로 그리디가 불가능",
        "이 문제는 NP-Complete에 속하는 폴리노미노 타일링(Exact Cover / Packing) 문제가 되어, 비트마스크 상태 백트래킹 또는 Knuth의 Algorithm X(Dancing Links)로 전환해야 함",
      ],
      answerScript:
        "한 빈칸에 여러 조각 조합이 허용되면 먼저 놓는 조각과 각도에 따라 남은 빈칸 모양이 달라져 그리디가 성립하지 않습니다. 조합 최적화(폴리노미노 패킹, NP-Complete) 문제가 되므로 격자·비트마스크 상태 기반 백트래킹이나 Knuth의 Algorithm X(Dancing Links)로 전환해야 합니다.",
      tradeoffNote: "'인접 빈칸 잔여 금지' 조건이 이 문제를 NP-Complete에서 다항 시간 1:1 매칭으로 단순화하는 핵심 제약입니다.",
    },
    {
      id: "fu-3-canonical-worst-case",
      title: "50×50 격자에서 캐노니컬 해싱이 쌍별 비교를 역전하는 조건은?",
      interviewerQuestion:
        "실측에서는 좌표 쌍별 비교가 빨랐는데, 반대로 캐노니컬 해싱이 훨씬 빨라지는 입력 패턴은 무엇일까요?",
      intent: "실측 결과 해석과 점근적 최악 입력(All same-size distinct shapes) 설계 감각 평가",
      keyPoints: [
        "모든 빈칸과 조각이 크기 K=8~10 정도로 같지만 서로 완전히 다른 모양이어서 매칭이 거의 일어나지 않을 때",
        "쌍별 비교는 매번 조기 break 없이 P개 전부 × 4회전을 모두 시도하므로 O(H · P · 4K)로 급증",
        "반면 캐노니컬 해싱은 조각당 정확히 4회전만 하고 HashMap 조회 1번으로 끝내므로 O((H+P) · 4K) 유지",
      ],
      answerScript:
        "실측 셋은 3~4칸 동일 도형이 반복되어 조기 break로 쌍별 비교가 빨랐습니다. 반대로 크기 10짜리 서로 다른 모양의 빈칸·조각이 100개씩 있고 대부분 불일치하는 입력이라면, 쌍별 비교는 100×100×4=4만 번 회전하지만 캐노니컬 해싱은 200×4=800번만 회전해 수십 배 빨라집니다.",
      tradeoffNote: "크기 K별 버킷 분할 후 원소 수가 임계치를 넘을 때만 캐노니컬 해싱을 적용하는 하이브리드 전략도 유효합니다.",
    },
  ],
};
