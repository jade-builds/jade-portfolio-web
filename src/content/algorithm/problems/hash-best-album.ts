import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "hash-best-album",
  categoryId: "hash",
  title: "베스트앨범",
  level: 3,
  programmersId: "42579",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42579",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "단순 다중 기준 정렬(O(N log N))을 넘어, '각 장르에서 실제로 필요한 곡은 최대 2개뿐'이라는 요구사항을 포착해 장르 내 정렬을 O(1) Top-2 단일 패스 추적으로 대체할 수 있는지 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "8 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "9 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "4 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "6 min" },
    ],
    complexityEvolution: "O(G · N) → O(N log N + G log G) → O(N + G log G)",
    keyPattern: "HashMap 그룹 집계 + 단일 패스 Top-2 추적 (정렬 제거)",
  },
  spec: {
    problemStatement: [
      "스트리밍 서비스의 곡별 장르 문자열 배열 genres와 재생 횟수 정수 배열 plays가 같은 길이 N으로 주어집니다. 각 곡의 고유 번호는 배열 인덱스 i(0부터 N-1)입니다.",
      "다음 3단계 우선순위 규칙에 따라 장르별로 가장 인기 있는 곡을 최대 2곡씩 수록한 베스트 앨범의 고유 번호 목록을 반환해야 합니다. (1) 속한 노래가 많이 재생된 장르를 먼저 수록합니다. (2) 같은 장르 내에서는 재생 횟수가 많은 노래를 먼저 수록합니다. (3) 재생 횟수가 같다면 고유 번호가 낮은 노래를 먼저 수록합니다.",
      "장르에 속한 곡이 1곡뿐이라면 1곡만 수록하며, 모든 장르는 총 재생 횟수가 서로 다름이 보장됩니다.",
    ],
    sampleCases: [
      {
        input:
          'genres = ["classic", "pop", "classic", "classic", "pop"]\nplays = [500, 600, 150, 800, 2500]',
        output: "[4, 1, 3, 0]",
        explanation:
          "pop 총 재생 3100(곡 4:2500, 곡 1:600) > classic 총 재생 1450(곡 3:800, 곡 0:500, 곡 2:150). 각 상위 2곡을 뽑으면 [4, 1, 3, 0]입니다.",
      },
      {
        input: 'genres = ["jazz", "rock", "jazz"]\nplays = [100, 500, 200]',
        output: "[1, 2, 0]",
        explanation:
          "rock 총 재생 500(1곡만 존재해 [1] 수록) > jazz 총 재생 300(곡 2:200, 곡 0:100) 순서로 [1, 2, 0]을 반환합니다.",
      },
    ],
    summary:
      "장르별 총 재생 수 순으로 장르를 나열하고, 각 장르 내 재생 수 내림차순·인덱스 오름차순 상위 최대 2곡의 고유 번호를 반환합니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    specSummary: {
      goal: "장르 총 재생 수 순으로 각 장르 상위 최대 2곡의 고유 번호 반환",
      input: "genres (장르 문자열 배열), plays (재생 수 정수 배열), 길이 N",
      output: "수록 기준대로 선별·정렬된 곡 고유 번호 int 배열",
      keyConstraints: [
        "1 ≤ N ≤ 10,000",
        "장르 수 G < 100",
        "장르별 최대 2곡",
        "동점 시 낮은 인덱스 우선",
      ],
    },
    deductionFormula: {
      constraint: "N = 10,000, G < 100",
      budget: "약 10⁵ 연산 이내",
      targetComplexity: "O(N + G log G)",
    },
    edgeCaseMatrix: [
      {
        caseName: "1곡만 속한 장르",
        sampleInput: '["jazz", "rock", "jazz"] / [100, 500, 200]',
        handling: "2위 슬롯이 -1이면 1곡([1])만 수록해 IndexOutOfBounds 방지",
      },
      {
        caseName: "동일 재생 수 타이브레이킹",
        sampleInput: '["pop", "pop", "pop"] / [300, 300, 300]',
        handling: "인덱스 오름차순 순회 + 엄격 부등호(p > bestPlay)로 앞 번호 [0, 1] 보존",
      },
      {
        caseName: "N = 1 최소 입력",
        sampleInput: '["edm"] / [42]',
        handling: "단일 장르 1곡만 처리 후 [0] 반환",
      },
      {
        caseName: "대규모 재생 수 총합",
        sampleInput: "곡 수 10,000 · 합산 > 2³¹ − 1 확장 시",
        handling: "실무 확장 시 장르 총합 누적 Map은 long 타입 권장",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "수집 1/5 · i=0 (classic, 500)",
        arrayTitle: "genres / plays 단일 패스 수집",
        items: [
          { value: "0:classic(500)", state: "active" },
          { value: "1:pop(600)", state: "idle" },
          { value: "2:classic(150)", state: "idle" },
          { value: "3:classic(800)", state: "idle" },
          { value: "4:pop(2500)", state: "idle" },
        ],
        mapState: [{ key: "classic", count: 500, delta: "inc" }],
        note: "classic 총합 500 등록 · Top-2 = [0(500)]",
      },
      {
        step: 2,
        label: "수집 2/5 · i=1 (pop, 600)",
        arrayTitle: "genres / plays 단일 패스 수집",
        items: [
          { value: "0:classic(500)", state: "done" },
          { value: "1:pop(600)", state: "active" },
          { value: "2:classic(150)", state: "idle" },
          { value: "3:classic(800)", state: "idle" },
          { value: "4:pop(2500)", state: "idle" },
        ],
        mapState: [
          { key: "classic", count: 500 },
          { key: "pop", count: 600, delta: "inc" },
        ],
        note: "pop 총합 600 등록 · Top-2 = [1(600)]",
      },
      {
        step: 3,
        label: "수집 3/5 · i=2 (classic, 150)",
        arrayTitle: "genres / plays 단일 패스 수집",
        items: [
          { value: "0:classic(500)", state: "done" },
          { value: "1:pop(600)", state: "done" },
          { value: "2:classic(150)", state: "active" },
          { value: "3:classic(800)", state: "idle" },
          { value: "4:pop(2500)", state: "idle" },
        ],
        mapState: [
          { key: "classic", count: 650, delta: "inc" },
          { key: "pop", count: 600 },
        ],
        note: "classic 총합 650 · 2위 슬롯에 곡 2(150) 배치",
      },
      {
        step: 4,
        label: "수집 4/5 · i=3 (classic, 800)",
        arrayTitle: "genres / plays 단일 패스 수집",
        items: [
          { value: "0:classic(500)", state: "done" },
          { value: "1:pop(600)", state: "done" },
          { value: "2:classic(150)", state: "missing" },
          { value: "3:classic(800)", state: "active" },
          { value: "4:pop(2500)", state: "idle" },
        ],
        mapState: [
          { key: "classic", count: 1450, delta: "inc" },
          { key: "pop", count: 600 },
        ],
        note: "800 > 500 → 곡 3이 1위, 곡 0이 2위로 밀리며 곡 2 탈락",
      },
      {
        step: 5,
        label: "수집 5/5 · i=4 (pop, 2500)",
        arrayTitle: "genres / plays 단일 패스 수집",
        items: [
          { value: "0:classic(500)", state: "done" },
          { value: "1:pop(600)", state: "done" },
          { value: "2:classic(150)", state: "missing" },
          { value: "3:classic(800)", state: "done" },
          { value: "4:pop(2500)", state: "active" },
        ],
        mapState: [
          { key: "classic", count: 1450 },
          { key: "pop", count: 3100, delta: "inc" },
        ],
        note: "2500 > 600 → pop Top-2 = [4(2500), 1(600)] 갱신",
      },
      {
        step: 6,
        label: "장르 정렬 · pop(3100) → classic(1450)",
        arrayTitle: "장르 총합 내림차순 정렬",
        items: [
          { value: "4:pop(2500)", state: "active" },
          { value: "1:pop(600)", state: "active" },
          { value: "3:classic(800)", state: "idle" },
          { value: "0:classic(500)", state: "idle" },
          { value: "2:classic(150)", state: "missing" },
        ],
        mapState: [
          { key: "pop (1위 장르)", count: 3100, delta: "remain" },
          { key: "classic (2위 장르)", count: 1450, delta: "remain" },
        ],
        note: "총 재생 수 3100인 pop부터 Top-2 슬롯 추출 개시",
      },
      {
        step: 7,
        label: "결과 반환 · [4, 1, 3, 0]",
        arrayTitle: "최종 수록 순서 (총 4곡)",
        items: [
          { value: "4:pop(2500)", state: "done" },
          { value: "1:pop(600)", state: "done" },
          { value: "3:classic(800)", state: "done" },
          { value: "0:classic(500)", state: "done" },
          { value: "2:classic(150)", state: "missing" },
        ],
        mapState: [
          { key: "수록 곡 수", count: 4, delta: "remain" },
          { key: "제외 곡 수", count: 1, delta: "zero" },
        ],
        note: "pop [4, 1] + classic [3, 0] 결합해 [4, 1, 3, 0] 반환",
      },
    ],
    signature: {
      java: "int[] solution(String[] genres, int[] plays)",
      python: "def solution(genres: list[str], plays: list[int]) -> list[int]:",
    },
    inputOutput: {
      input: [
        "genres: 각 곡의 장르 문자열 배열 (길이 N)",
        "plays: 각 곡의 재생 횟수 정수 배열 (길이 N, genres[i]와 쌍)",
      ],
      output: "베스트 앨범 수록 기준에 맞게 정렬·선별된 곡의 고유 번호(0-indexed) int 배열",
    },
    constraints: [
      {
        label: "전체 곡 수 N",
        value: "1 ≤ N ≤ 10,000",
        implication: "O(N log N)도 충분하지만, Top-2 단일 패스는 O(N + G log G)로 훨씬 적은 메모리와 할당으로 동작",
      },
      {
        label: "장르 종류 수 G",
        value: "1 ≤ G < 100",
        implication: "장르 정렬 비용 O(G log G)는 최대 약 660번 비교에 불과해 사실상 상수",
      },
      {
        label: "동점 규칙",
        value: "장르 총합은 모두 다름 / 곡 재생 수는 동점 가능",
        implication: "곡 비교 시 plays > currentBest 일 때만 1·2위를 갱신하면 인덱스 오름차순 방문 덕분에 동점 시 앞 번호가 자동 유지됨",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 포인트: 전체 정렬(O(N log N)) vs Top-2 추적(O(N))",
      rationale: [
        "장르별 총 재생 수를 집계하는 데 O(N)이 반드시 필요합니다.",
        "일반적인 풀이는 장르마다 곡 목록을 List에 모두 담고 Collections.sort로 전체 정렬(O(N log N))한 뒤 앞에서 2개만 취합니다.",
        "하지만 실제로 필요한 건 각 장르당 최대 2곡뿐이므로, 인덱스 0→N-1 순서대로 순회하며 1등·2등 슬롯만 유지하면 곡 리스트 할당과 곡 정렬을 모두 없애고 O(N + G log G)에 끝낼 수 있습니다.",
      ],
    },
    edgeCases: [
      "장르에 1곡만 속한 경우: [\"jazz\", \"rock\", \"jazz\"] → rock은 1곡만 수록(IndexOutOfBounds 주의)",
      "동일 재생 수 타이브레이킹: plays가 같으면 고유 번호가 작은 곡이 우선 → 인덱스 오름차순 순회 시 엄격 부등호(p > bestPlay)만 갱신하면 자동 충족",
      "N = 1 최소 입력: [\"edm\"], [42] → [0]",
      "장르 총합 오버플로 점검: 곡당 재생 수 상한이 크지 않지만 실무 확장 시 총합은 long 타입 권장",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: 'genres = ["classic", "pop", "classic", "classic", "pop"], plays = [500, 600, 150, 800, 2500]',
        output: "[4, 1, 3, 0]",
        note: "pop 2곡 + classic 3곡 중 상위 2곡",
      },
      {
        label: "예시 2 (1곡만 있는 장르 포함)",
        input: 'genres = ["jazz", "rock", "jazz"], plays = [100, 500, 200]',
        output: "[1, 2, 0]",
        note: "rock(500)은 1곡만 수록, jazz(300)은 2곡 수록",
      },
      {
        label: "예시 3 (재생 수 전원 동일)",
        input: 'genres = ["pop", "pop", "pop"], plays = [300, 300, 300]',
        output: "[0, 1]",
        note: "고유 번호 낮은 0, 1 우선 선택",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-scan",
      stepLabel: "Approach 1 · Baseline",
      title: "장르별 총합 집계 후 매 장르마다 전체 배열 재스캔",
      verdict: "baseline",
      timeComplexity: "O(G · N + G log G)",
      spaceComplexity: "O(G)",
      summary:
        "먼저 HashMap으로 장르별 총 재생 수를 구해 정렬한 뒤, 각 장르마다 전체 plays 배열을 처음부터 끝까지 훑으며 해당 장르의 1등·2등 곡을 찾습니다.",
      interviewScript:
        "가장 단순하게는 장르별 총 재생 수만 Map으로 모아 정렬한 뒤, 정렬된 장르마다 원래 배열을 다시 순회하며 1·2등을 뽑는 O(G·N) 방법이 있습니다. 장르 수가 G < 100이라 N=10,000에서는 통과할 수도 있지만, G가 커지면 최악 O(N²)으로 퇴화하므로 한 번의 순회로 장르별 곡 정보까지 같이 모으겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "정렬된 장르마다 전체 배열을 반복 스캔해 G가 커지면 O(N²)로 퇴화.",
        },
        {
          cue: "전환 아이디어",
          text: "단일 패스 순회에서 장르별 총합과 곡 후보를 동시에 집계해 재스캔 제거.",
        },
        {
          cue: "복잡도 근거",
          text: "O(G·N + G log G)라 G가 N에 비례할 경우 시간 초과 위험.",
        },
      ],
      pros: [
        "힙 할당 절감: 장르별 곡 목록 List 객체를 생성하지 않음",
        "간단한 구조: 총합 Map 하나만으로 Top-2 탐색 가능",
      ],
      cons: [
        "퇴화 위험: G가 커지는 입력에서 O(G·N) → O(N²)로 급증",
        "중복 스캔: 이미 확인한 타 장르 원소를 G번 반복 검사",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline: 정렬된 장르마다 전체 배열을 재스캔 O(G * N)
for (String g : orderedGenres) {
    int id1 = -1, id2 = -1;
    for (int i = 0; i < genres.length; i++) {
        if (!genres[i].equals(g)) continue;
        // 1등, 2등 갱신...
    }
}`,
    },
    {
      id: "approach-2-sort-all",
      stepLabel: "Approach 2 · 1차 개선",
      title: "HashMap 그룹핑 + 장르 내 전체 곡 다중 기준 정렬",
      verdict: "improved",
      timeComplexity: "O(N log N + G log G)",
      spaceComplexity: "O(N)",
      summary:
        "HashMap에 장르별 총합과 곡 리스트(plays, index)를 모은 뒤, 장르 정렬 후 각 장르의 곡 리스트를 (재생 수 내림차순, 인덱스 오름차순)으로 정렬해 최대 2개를 꺼냅니다.",
      interviewScript:
        "1차 개선으로는 한 번의 순회로 장르별 총합 Map과 장르별 곡 리스트 Map을 동시에 채운 뒤, 장르를 총합 내림차순으로 정렬하고 각 장르의 곡 리스트를 다중 기준 Comparator로 정렬해 상위 2개씩 뽑겠습니다. 가독성이 매우 좋고 안정적이지만, 곡이 1만 개일 때 각 장르마다 상위 2개만 필요한데도 전체를 정렬하고 List<int[]>를 전부 할당한다는 점을 한 단계 더 최적화할 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "장르당 2곡만 필요한데 모든 곡을 List에 힙 할당하고 전체 정렬 수행.",
        },
        {
          cue: "전환 아이디어",
          text: "곡 리스트 대신 장르별 1·2위 고정 슬롯만 유지해 정렬과 N개 객체 할당 제거.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N log N + G log G)를 O(N + G log G)로 낮춰 실측 3.4x~3.7x 가속.",
        },
      ],
      pros: [
        "Top-K 확장성: 수록 곡 수가 2에서 K로 늘어나도 slice 크기만 수정",
        "명쾌한 가독성: 다중 기준 Comparator로 우선순위가 직관적",
      ],
      cons: [
        "과도한 정렬 비용: 상위 2곡만 필요한데 O(N log N) 전체 정렬 수행",
        "GC 압력 증가: N개 곡마다 int[]·튜플 객체를 힙에 할당",
      ],
      snippetLang: "java",
      snippetCode: `list.sort((a, b) -> a[0] != b[0]
    ? Integer.compare(b[0], a[0])
    : Integer.compare(a[1], b[1]));
for (int i = 0; i < Math.min(2, list.size()); i++) {
    res.add(list.get(i)[1]);
}`,
    },
    {
      id: "approach-3-top2",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "HashMap 그룹핑 + 단일 패스 Top-2 슬롯 추적 (정렬 제거)",
      verdict: "optimal",
      timeComplexity: "O(N + G log G)",
      spaceComplexity: "O(G)",
      summary:
        "각 장르에 대해 모든 곡을 저장하지 않고 `int[4] { id1, play1, id2, play2 }` 고정 슬롯만 유지합니다. 0→N-1 순회 중 `p > play1`이면 기존 1등을 2등으로 밀고 갱신하며, `p > play2`이면 2등만 갱신합니다.",
      interviewScript:
        "각 장르에서 필요한 건 결국 상위 2곡뿐이므로, 곡 리스트를 아예 만들지 않고 장르당 1위·2위 슬롯 2개만 유지하겠습니다. 인덱스 0부터 오름차순으로 순회하므로, 동점일 때는 기존 앞 인덱스를 유지하기 위해 엄격 부등호(p > bestPlay)로만 갱신하면 타이브레이킹 규칙까지 자동으로 만족합니다. 덕분에 곡 수 N에 비례한 힙 할당과 정렬을 완전히 없애고 Java 워밍업 후 실측 기준 전체 정렬 대비 3.42배, Python 기준 3.70배 더 빠르게 동작합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Top-K가 2보다 커지면 고정 슬롯 대신 크기 K 최소 힙으로 구조 전환 필요.",
        },
        {
          cue: "전환 아이디어",
          text: "인덱스 순회 + 엄격 부등호(p > best)로 동점 규칙까지 만족하는 int[4] Top-2 슬롯 유지.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N + G log G) 시간 · O(G) 공간으로 Java 3.42x(0.36ms), Python 3.70x(1.72ms) 가속.",
        },
      ],
      pros: [
        "정렬 비용 제거: O(N + G log G)로 Java 3.42x(0.36ms), Python 3.70x(1.72ms) 빠름",
        "고정 메모리 O(G): 1만 곡이어도 장르 수(<100)만큼의 int[4]만 할당",
      ],
      cons: [
        "K 고정 한계: 수록 곡 수 K가 커지면 고정 변수 대신 크기 K 최소 힙 필요",
        "인덱스 순서 의존: 동점 타이브레이킹이 0→N-1 순회 순서에 암묵적으로 의존",
      ],
      snippetLang: "java",
      snippetCode: `// best = { id1, play1, id2, play2 }
if (best == null) {
    top2.put(g, new int[]{i, p, -1, -1});
} else if (p > best[1]) {
    best[2] = best[0]; best[3] = best[1];
    best[0] = i; best[1] = p;
} else if (p > best[3]) {
    best[2] = i; best[3] = p;
}`,
    },
  ],
  implementations: [
    {
      id: "java-top2",
      language: "java",
      approachId: "approach-3-top2",
      label: "Approach 3 · 단일 패스 Top-2 슬롯 (권장)",
      complexity: "O(N + G log G) time / O(G) space",
      notes:
        "장르당 int[4] 고정 배열만 사용해 10,000곡 기준 힙 할당과 정렬을 제거했습니다. 인덱스 순회 순서를 이용해 p > play1, p > play2 엄격 비교만으로 동점 인덱스 오름차순 규칙을 완벽히 보장합니다.",
      code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Solution {
    public int[] solution(String[] genres, int[] plays) {
        Map<String, Integer> totals = new HashMap<>(128);
        Map<String, int[]> top2 = new HashMap<>(128);

        for (int i = 0; i < genres.length; i++) {
            String g = genres[i];
            int p = plays[i];
            totals.merge(g, p, Integer::sum);

            int[] best = top2.get(g);
            if (best == null) {
                top2.put(g, new int[]{i, p, -1, -1});
            } else if (p > best[1]) {
                best[2] = best[0];
                best[3] = best[1];
                best[0] = i;
                best[1] = p;
            } else if (p > best[3]) {
                best[2] = i;
                best[3] = p;
            }
        }

        List<String> orderedGenres = new ArrayList<>(totals.keySet());
        orderedGenres.sort((a, b) -> Integer.compare(totals.get(b), totals.get(a)));

        int[] buf = new int[orderedGenres.size() * 2];
        int len = 0;
        for (String g : orderedGenres) {
            int[] best = top2.get(g);
            buf[len++] = best[0];
            if (best[2] != -1) {
                buf[len++] = best[2];
            }
        }
        return Arrays.copyOf(buf, len);
    }
}`,
    },
    {
      id: "java-sort-all",
      language: "java",
      approachId: "approach-2-sort-all",
      label: "Approach 2 · 다중 기준 전체 정렬",
      complexity: "O(N log N + G log G) time / O(N) space",
      notes:
        "추후 장르별 Top-K(K 가변)로 확장하기 쉬운 정석 그룹 정렬 구현입니다.",
      code: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Solution {
    public int[] solutionSortAll(String[] genres, int[] plays) {
        Map<String, Integer> totals = new HashMap<>(128);
        Map<String, List<int[]>> songs = new HashMap<>(128);

        for (int i = 0; i < genres.length; i++) {
            totals.merge(genres[i], plays[i], Integer::sum);
            songs.computeIfAbsent(genres[i], k -> new ArrayList<>()).add(new int[]{plays[i], i});
        }

        List<String> orderedGenres = new ArrayList<>(totals.keySet());
        orderedGenres.sort((a, b) -> Integer.compare(totals.get(b), totals.get(a)));

        List<Integer> res = new ArrayList<>();
        for (String g : orderedGenres) {
            List<int[]> list = songs.get(g);
            list.sort((a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(a[1], b[1]));
            for (int i = 0; i < Math.min(2, list.size()); i++) {
                res.add(list.get(i)[1]);
            }
        }
        return res.stream().mapToInt(Integer::intValue).toArray();
    }
}`,
    },
    {
      id: "python-top2",
      language: "python",
      approachId: "approach-3-top2",
      label: "Approach 3 · dict Top-2 단일 패스 (권장)",
      complexity: "O(N + G log G) time / O(G) space",
      notes:
        "장르당 최대 2개 (play, idx) 튜플만 보관해 10,000건 기준 전체 정렬 대비 중앙값 약 3.70배(1.72 ms vs 6.37 ms) 빠릅니다.",
      code: `def solution(genres: list[str], plays: list[int]) -> list[int]:
    totals: dict[str, int] = {}
    top2: dict[str, list[tuple[int, int]]] = {}

    for i, (g, p) in enumerate(zip(genres, plays)):
        totals[g] = totals.get(g, 0) + p
        cand = top2.get(g)
        if cand is None:
            top2[g] = [(p, i)]
        elif len(cand) == 1:
            if p > cand[0][0]:
                cand.insert(0, (p, i))
            else:
                cand.append((p, i))
        else:
            if p > cand[0][0]:
                cand[1] = cand[0]
                cand[0] = (p, i)
            elif p > cand[1][0]:
                cand[1] = (p, i)

    res: list[int] = []
    for g in sorted(totals.keys(), key=lambda k: -totals[k]):
        for _, idx in top2[g]:
            res.append(idx)
    return res`,
    },
    {
      id: "python-sort-all",
      language: "python",
      approachId: "approach-2-sort-all",
      label: "Approach 2 · 그룹별 다중 정렬",
      complexity: "O(N log N + G log G) time / O(N) space",
      notes:
        "장르별 리스트에 (plays, idx)를 모은 뒤 (-x[0], x[1]) 키로 정렬해 상위 2곡을 슬라이스합니다.",
      code: `def solution_sort_all(genres: list[str], plays: list[int]) -> list[int]:
    totals: dict[str, int] = {}
    songs: dict[str, list[tuple[int, int]]] = {}
    for i, (g, p) in enumerate(zip(genres, plays)):
        totals[g] = totals.get(g, 0) + p
        songs.setdefault(g, []).append((p, i))

    res: list[int] = []
    for g in sorted(totals.keys(), key=lambda k: -totals[k]):
        songs[g].sort(key=lambda x: (-x[0], x[1]))
        for _, idx in songs[g][:2]:
            res.append(idx)
    return res`,
    },
  ],
  dryRun: {
    title: "단일 패스 Top-2 추적 상태 변화 (Dry-Run)",
    inputDescription:
      'genres = ["classic", "pop", "classic", "classic", "pop"]  /  plays = [500, 600, 150, 800, 2500]',
    expectedOutput: "[4, 1, 3, 0]",
    steps: [
      {
        step: 1,
        phase: "수집",
        action: 'i=0, classic, 500',
        state: 'totals={classic:500}, top2[classic]=[(500,0)]',
        note: "classic 1등 등록",
      },
      {
        step: 2,
        phase: "수집",
        action: 'i=1, pop, 600',
        state: 'totals={classic:500, pop:600}, top2[pop]=[(600,1)]',
        note: "pop 1등 등록",
      },
      {
        step: 3,
        phase: "수집",
        action: 'i=2, classic, 150',
        state: 'totals={classic:650, pop:600}, top2[classic]=[(500,0), (150,2)]',
        note: "classic 2등 채움",
      },
      {
        step: 4,
        phase: "수집",
        action: 'i=3, classic, 800',
        state: 'totals={classic:1450, pop:600}, top2[classic]=[(800,3), (500,0)]',
        note: "800 > 500 → 기존 1등(0)이 2등으로 밀리고 (800,3)이 1등",
      },
      {
        step: 5,
        phase: "수집",
        action: 'i=4, pop, 2500',
        state: 'totals={classic:1450, pop:3100}, top2[pop]=[(2500,4), (600,1)]',
        note: "2500 > 600 → (2500,4)가 1등",
      },
      {
        step: 6,
        phase: "장르 정렬 & 추출",
        action: "pop(3100) → classic(1450)",
        state: "return [4, 1, 3, 0]",
        note: "각 장르 top2 슬롯을 순서대로 결합",
      },
    ],
    resultSummary:
      "단 1회 선형 스캔 + 2개 장르 정렬로 각 장르 상위 2곡 [4, 1, 3, 0]을 추출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 10000,
      nCompletion: 99,
      nameLength: 8,
      uniqueNames: 99,
      duplicateEntries: 9901,
      missingName: "len=198",
      description:
        "최대 제약 N=10,000곡, 장르 G=99개(장르당 ~101곡, 각 장르 총 재생 수 유일 보장, seed=42579 난수 재생 수) 구성으로 전체 정렬(sort_all)과 Top-2 단일 패스를 비교 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 30,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "[4, 1, 3, 0]", status: "PASS", note: "기본 예제" },
          { caseName: "case5_max_10k_99g", n: 10000, expected: "len=198", status: "PASS", note: "N=10,000, 99장르 출력 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort_all",
            label: "Approach 2 · 그룹별 전체 정렬",
            complexity: "O(N log N + G log G)",
            runs: 20,
            meanMs: 1.8818,
            medianMs: 1.2431,
            minMs: 1.1322,
            p95Ms: 4.6259,
            maxMs: 9.346,
            ratioVsBest: "3.42x",
          },
          {
            approachKey: "approach3_top2",
            label: "Approach 3 · 단일 패스 Top-2 추적",
            complexity: "O(N + G log G)",
            runs: 20,
            meanMs: 0.406,
            medianMs: 0.3633,
            minMs: 0.344,
            p95Ms: 0.5646,
            maxMs: 0.9903,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "30회 JIT 워밍업 후 안정화된 중앙값 기준 Top-2 단일 패스(0.3633 ms)가 전체 정렬(1.2431 ms)보다 3.42배 빠르고 p95 지연(0.56 ms vs 4.63 ms)도 훨씬 안정적입니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "[4, 1, 3, 0]", status: "PASS", note: "기본 예제" },
          { caseName: "case2_single_song_genre", n: 3, expected: "[1, 2, 0]", status: "PASS", note: "1곡만 있는 장르" },
          { caseName: "case3_tie_index", n: 3, expected: "[0, 1]", status: "PASS", note: "동일 재생 수 타이브레이킹" },
          { caseName: "case4_min_n1", n: 1, expected: "[0]", status: "PASS", note: "최소 입력 N=1" },
          { caseName: "case5_max_10k_99g", n: 10000, expected: "len=198", status: "PASS", note: "N=10,000, 99장르 출력 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort_all",
            label: "Approach 2 · 그룹별 전체 정렬",
            complexity: "O(N log N + G log G)",
            runs: 20,
            meanMs: 6.2738,
            medianMs: 6.366,
            minMs: 3.6147,
            p95Ms: 8.7282,
            maxMs: 11.2829,
            ratioVsBest: "3.70x",
          },
          {
            approachKey: "approach3_top2",
            label: "Approach 3 · 단일 패스 Top-2 추적",
            complexity: "O(N + G log G)",
            runs: 20,
            meanMs: 2.8028,
            medianMs: 1.7212,
            minMs: 1.5892,
            p95Ms: 5.7895,
            maxMs: 6.3177,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서도 단일 패스 Top-2 추적(1.7212 ms)이 전체 정렬(6.3660 ms)보다 약 3.70배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Java 42579는 1만 건 객체 할당이 포함된 코드라 초기 10회 워밍업에서는 GC 지터가 섞여 재측정(warmup=30, Rebench42577And42579.java)을 수행해 안정된 JIT 성능을 확인했습니다.",
      "Top-2 방식은 99개 장르분의 int[4] 배열만 할당하므로 N=1,000,000으로 커질수록 GC 압력 차이가 훨씬 더 벌어집니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-topk",
      title: "장르별 최대 2곡이 아니라 임의의 K곡(예: K=50)을 뽑아야 한다면?",
      interviewerQuestion:
        "만약 장르당 2곡이 아니라 K곡을 뽑도록 요구사항이 바뀌고, 한 장르에 100만 곡이 들어 있다면 어떻게 구현하시겠습니까?",
      intent: "Top-2 고정 변수와 전체 정렬 사이의 중간 해법인 크기 K 최소 힙(Min-Heap) 적용 능력 평가",
      keyPoints: [
        "전체 정렬 O(M log M) 대신 장르마다 크기 K인 최소 힙(PriorityQueue)을 유지해 O(M log K)로 처리",
        "최소 힙의 비교 기준을 '재생 수 오름차순, 동점 시 고유 번호 내림차순'으로 뒤집어야 힙 루트(가장 약한 후보)를 poll()로 버리고 상위 K개만 남길 수 있음",
        "K개 추출 후 결과 반환 시 역순(내림차순)으로 꺼내야 함",
      ],
      answerScript:
        "장르당 크기 K의 최소 힙(PriorityQueue)을 유지해 O(M log K)로 처리합니다. 힙 루트에 가장 약한 후보를 두기 위해 Comparator를 '재생 수 오름차순·고유 번호 내림차순'으로 뒤집고, 크기가 K를 넘을 때마다 poll()한 뒤 최종 역순으로 꺼냅니다.",
      tradeoffNote: "K=2처럼 작은 고정 상수에서는 힙 연산 오버헤드보다 조건문 2개(Top-2 슬롯)가 압도적으로 빠르고 간결합니다.",
    },
    {
      id: "fu-2-genre-tie",
      title: "서로 다른 장르의 총 재생 횟수가 같을 수 있도록 조건이 바뀐다면?",
      interviewerQuestion:
        "문제에 있던 '모든 장르의 총 재생 횟수는 다르다'는 보장이 사라지고, 총합이 같은 장르가 생긴다면 정렬 기준이 깨질 수 있는데 어떻게 정의·처리해야 하나요?",
      intent: "요구사항 모호성 탐지 및 결정론적 정렬(Deterministic Tie-Breaking) 설계 능력",
      keyPoints: [
        "장르 총합이 같을 때 정렬 Comparator가 0을 반환하면 JVM TimSort는 키 삽입 순서(HashMap 순회 순서)에 의존해 비결정적이 될 수 있음",
        "면접관에게 타이브레이킹 기준(예: 장르명 사전순, 또는 해당 장르 최고 재생 곡의 재생 수/최초 등장 인덱스)을 역질문해 2차 정렬 기준을 명시해야 함",
        "Java에서 총합이 int 범위를 넘을 수 있는 대용량 스트림이면 totals Map의 값 타입을 Long으로 선언해 Integer 오버플로 방지",
      ],
      answerScript:
        "HashMap 키 순회 순서에 의존한 비결정적 정렬을 막기 위해 2차 정렬 기준(예: 장르명 사전순 또는 최고 재생 곡 우선)을 Comparator의 thenComparing으로 명시합니다. 대용량 스트림에서는 총합 오버플로를 막기 위해 totals 값을 Long으로 승격합니다.",
      tradeoffNote: "실무 랭킹 API에서 타이브레이커가 누락되면 페이지네이션이나 캐시 갱신 시 순위가 흔들리는 버그로 이어집니다.",
    },
    {
      id: "fu-3-realtime-ranking",
      title: "재생 횟수가 실시간으로 계속 증가하는 음원 플랫폼 베스트앨범이라면?",
      interviewerQuestion:
        "배치 배열이 아니라 초당 수만 건의 재생 이벤트가 들어오는 환경에서 실시간 장르별 Top-2를 서빙하려면 어떻게 아키텍처를 잡겠습니까?",
      intent: "알고리즘을 Redis Sorted Set / 스트림 집계 아키텍처로 연결하는 백엔드 역량 평가",
      keyPoints: [
        "장르 총 재생 수: `ranking:genres` Redis Sorted Set(ZINCRBY)으로 O(log G) 갱신",
        "장르별 곡 랭킹: `ranking:genre:{name}` Sorted Set에 ZINCRBY 또는 복합 스코어 `(plays * 10^6 + (MAX_ID - songId))`로 동점 인덱스 오름차순까지 단일 score에 인코딩",
        "읽기 API는 ZREVRANGE 0 1로 각 장르 Top-2를 O(log M + 2)에 즉시 조회(필요 시 단기 캐싱)",
      ],
      answerScript:
        "장르 총합 ZSET과 장르별 곡 랭킹 ZSET을 두고 재생 이벤트마다 ZINCRBY로 O(log M) 갱신합니다. 동점 시 낮은 곡 ID 우선 규칙은 score에 `(MAX_ID - songId)`를 하위 정밀도로 인코딩하면 ZREVRANGE 0 1만으로 즉시 조회됩니다.",
      tradeoffNote: "Redis double(IEEE 754 53비트) 정밀도 한계 때문에 복합 스코어 인코딩 시 재생 수와 곡 ID 비트 폭 합이 53비트를 넘지 않아야 합니다.",
    },
  ],
};
