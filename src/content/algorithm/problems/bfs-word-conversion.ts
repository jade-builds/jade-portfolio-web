import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bfs-word-conversion",
  categoryId: "dfs-bfs",
  title: "단어 변환",
  level: 3,
  programmersId: "43163",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/43163",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (암묵적 그래프 모델링 → Pairwise BFS vs 와일드카드 버킷 BFS)",
    sessionGoal:
      "단어들을 정점으로, '정확히 1글자 차이'를 간선으로 추상화해 최단 변환 단계를 BFS로 찾고, N 증가 시 와일드카드 전처리(O(N·L²))의 확장성 트레이드오프를 설명합니다.",
    timeAllocation: [
      { phase: "Step 1. 암묵적 그래프 & 불가능 조기 종료", minutes: "3 min" },
      { phase: "Step 2. 백트래킹 → Pairwise BFS → 와일드카드 BFS", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "DFS 백트래킹 O(N!) → Pairwise BFS O(N²·L) → 와일드카드 버킷 BFS O(N·L²)",
    keyPattern: "암묵적 상태 그래프 BFS / 와일드카드 해시 버킷",
  },
  spec: {
    problemStatement: [
      "시작 단어 begin, 목표 단어 target, 그리고 변환 과정에서 사용할 수 있는 단어 사전 words가 주어집니다.",
      "한 번의 변환 단계에서는 현재 단어에서 정확히 한 개의 알파벳만 바꿀 수 있으며, 바꾼 결과 단어는 반드시 words 배열 안에 포함되어 있어야 합니다.",
      "begin에서 시작해 최소 몇 번의 변환 과정을 거쳐 target에 도달할 수 있는지 반환해야 하며, target을 만들 수 없는 경우에는 0을 반환합니다.",
    ],
    sampleCases: [
      {
        input: 'begin = "hit"\ntarget = "cog"\nwords = ["hot", "dot", "dog", "lot", "log", "cog"]',
        output: "4",
        explanation: '"hit" → "hot" → "dot" → "dog" → "cog" 순서로 총 4단계를 거쳐 변환할 수 있습니다.',
      },
      {
        input: 'begin = "hit"\ntarget = "cog"\nwords = ["hot", "dot", "dog", "lot", "log"]',
        output: "0",
        explanation: '목표 단어 "cog"가 words 사전에 없으므로 어떤 경로로도 변환할 수 없습니다.',
      },
    ],
    summary:
      "시작 단어 begin을 한 번에 한 글자씩 words 내 단어로만 치환하여 target으로 바꾸는 최소 변환 횟수를 구하세요. 변환 불가 시 0을 반환합니다. (원문 복제 대신 엔지니어링 스펙으로 재구성했으며, 정확한 조건은 하단 프로그래머스 원문 링크를 참고하세요.)",
    specSummary: {
      goal: "begin에서 한 번에 한 글자씩 치환해 target에 도달하는 최소 변환 횟수 반환",
      input: "begin, target (길이 L: 3~10), words 배열 (길이 N: 3~50)",
      output: "최소 변환 단계 수 int (도달 불가 시 0)",
      keyConstraints: [
        "N ≤ 50",
        "단어 길이 L ≤ 10",
        "1글자 치환만 허용",
        "변환 불가 시 0 반환",
      ],
    },
    deductionFormula: {
      constraint: "N = 50, L = 10",
      budget: "약 2.5 × 10⁴ ~ 10⁵ 연산 이내",
      targetComplexity: "O(N² · L) ~ O(N · L²)",
    },
    edgeCaseMatrix: [
      {
        caseName: "target 사전에 없음",
        sampleInput: 'target="cog", words=["hot","dot","dog"]',
        handling: "탐색 전 words 내 target 존재 검사 후 즉시 0 반환",
      },
      {
        caseName: "단절 그래프 (경로 없음)",
        sampleInput: 'begin="hit", target="xyz", words=["hot","xyz"]',
        handling: "BFS 큐 소진 후 도달 실패 시 0 반환",
      },
      {
        caseName: "1단계 직접 변환",
        sampleInput: 'begin="hit", target="hot", words=["hot","dot"]',
        handling: "첫 레벨 확장 즉시 target 일치 → 최솟값 1 반환",
      },
      {
        caseName: "대규모 확장 (N ≥ 5,000)",
        sampleInput: "N = 10,000, L = 10",
        handling: "Pairwise O(N²) 대신 와일드카드 버킷 O(N·L²)로 전환",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: '초기화 · 시작점 begin = "hit"',
        arrayTitle: "words 사전 (BFS 방문 상태)",
        items: [
          { value: "hot", state: "idle" },
          { value: "dot", state: "idle" },
          { value: "dog", state: "idle" },
          { value: "lot", state: "idle" },
          { value: "log", state: "idle" },
          { value: "cog", state: "idle" },
        ],
        mapState: [
          { key: "dist:hit", count: 0, delta: "inc" },
          { key: "target:cog", count: 0, delta: "remain" },
        ],
        note: 'target "cog" 존재 확인 → 큐에 ("hit", 0) 삽입',
      },
      {
        step: 2,
        label: 'dist=1 · "hit" → "hot"',
        arrayTitle: "words 사전 (BFS 방문 상태)",
        items: [
          { value: "hot", state: "active" },
          { value: "dot", state: "idle" },
          { value: "dog", state: "idle" },
          { value: "lot", state: "idle" },
          { value: "log", state: "idle" },
          { value: "cog", state: "idle" },
        ],
        mapState: [
          { key: "dist:hit", count: 0, delta: "zero" },
          { key: "dist:hot", count: 1, delta: "inc" },
        ],
        note: '"h*t" 패턴으로 "hot" 발견 → dist=1 큐 삽입',
      },
      {
        step: 3,
        label: 'dist=2 · "hot" → "dot", "lot"',
        arrayTitle: "words 사전 (BFS 방문 상태)",
        items: [
          { value: "hot", state: "done" },
          { value: "dot", state: "active" },
          { value: "dog", state: "idle" },
          { value: "lot", state: "active" },
          { value: "log", state: "idle" },
          { value: "cog", state: "idle" },
        ],
        mapState: [
          { key: "dist:hot", count: 1, delta: "zero" },
          { key: "dist:dot", count: 2, delta: "inc" },
          { key: "dist:lot", count: 2, delta: "inc" },
        ],
        note: '"*ot" 버킷에서 미방문 "dot", "lot" 일괄 확장 (dist=2)',
      },
      {
        step: 4,
        label: 'dist=3 · "dot"→"dog", "lot"→"log"',
        arrayTitle: "words 사전 (BFS 방문 상태)",
        items: [
          { value: "hot", state: "done" },
          { value: "dot", state: "done" },
          { value: "dog", state: "active" },
          { value: "lot", state: "done" },
          { value: "log", state: "active" },
          { value: "cog", state: "idle" },
        ],
        mapState: [
          { key: "dist:dot", count: 2, delta: "zero" },
          { key: "dist:dog", count: 3, delta: "inc" },
          { key: "dist:log", count: 3, delta: "inc" },
        ],
        note: '"do*" → "dog", "lo*" → "log" 확장 (dist=3)',
      },
      {
        step: 5,
        label: 'dist=4 · "dog" → "cog" 발견',
        arrayTitle: "words 사전 (BFS 방문 상태)",
        items: [
          { value: "hot", state: "done" },
          { value: "dot", state: "done" },
          { value: "dog", state: "done" },
          { value: "lot", state: "done" },
          { value: "log", state: "done" },
          { value: "cog", state: "active" },
        ],
        mapState: [
          { key: "dist:dog", count: 3, delta: "zero" },
          { key: "dist:cog", count: 4, delta: "inc" },
        ],
        note: '"*og" 버킷에서 "cog" 발견 → dist=4 큐 삽입 후 버킷 비움',
      },
      {
        step: 6,
        label: '결과 반환 · "cog" pop (dist=4)',
        arrayTitle: "words 사전 (최종 도달 완료)",
        items: [
          { value: "hot", state: "done" },
          { value: "dot", state: "done" },
          { value: "dog", state: "done" },
          { value: "lot", state: "done" },
          { value: "log", state: "done" },
          { value: "cog", state: "done" },
        ],
        mapState: [{ key: "answer", count: 4, delta: "remain" }],
        note: '"cog" == target 확인 → 최단 변환 횟수 4 즉시 반환',
      },
    ],
    signature: {
      java: "int solve(String begin, String target, String[] words)",
      python: "def solve(begin: str, target: str, words: list[str]) -> int:",
    },
    inputOutput: {
      input: [
        "begin: 시작 단어 (소문자, 길이 L: 3 ≤ L ≤ 10)",
        "target: 목표 단어 (소문자, 길이 L, begin != target)",
        "words: 사용 가능한 중복 없는 단어 배열 (길이 N: 3 ≤ N ≤ 50)",
      ],
      output: "최소 변환 단계 수 (도달 불가 또는 target 미포함 시 0)",
    },
    constraints: [
      {
        label: "단어 수 N",
        value: "3 ≤ N ≤ 50",
        implication: "N²·L ≤ 25,000으로 Pairwise BFS와 와일드카드 BFS 모두 1 ms 미만으로 통과",
      },
      {
        label: "단어 길이 L",
        value: "3 ≤ L ≤ 10 (모든 단어 동일 길이, 중복 없음)",
        implication: "와일드카드 패턴 생성 시 단어당 L개 패턴만 발생해 N이 커질수록 O(N·L²)가 유리해짐",
      },
      {
        label: "도달 불가 조건",
        value: "target ∉ words 또는 연결 경로 없음",
        implication: "시작 직후 target 존재 여부를 O(N) 선제 검사해 불필요한 탐색 차단",
      },
    ],
    complexityDeduction: {
      headline: "N=50에서는 Pairwise O(N²·L)가 가볍고, N이 수천 이상이면 와일드카드 O(N·L²)가 압도적",
      rationale: [
        "각 단어를 정점으로, 두 단어의 해밍 거리(Hamming Distance)가 1인 쌍을 무방향 간선으로 보면 가중치 1 최단 경로 문제입니다.",
        "Pairwise BFS는 현재 단어마다 words 전체 N개를 순회해 1글자 차이를 검사하므로 최악 O(N²·L)입니다. N=50일 땐 최대 25,000번의 문자 비교만 수행해 힙 할당 오버헤드가 거의 없습니다.",
        "와일드카드 버킷(`*ot`, `h*t`, `ho*`) BFS는 각 단어를 L개 패턴 버킷에 넣어 두면 O(N·L²)에 이웃을 찾습니다. N이 5,000 이상으로 커지는 대규모 사전(예: LeetCode Word Ladder)에서는 필수 최적화입니다.",
      ],
    },
    edgeCases: [
      "target이 words에 아예 없는 경우: 탐색 전에 즉시 0 반환",
      "target은 words에 있지만 begin과 연결 컴포넌트가 분리된 경우: BFS 소진 후 0 반환",
      "begin이 target과 바로 1글자 차이이고 target이 words에 있는 경우: 최솟값 1 반환",
      "문자열 비교 중 차이가 2글자 이상이면 즉시 조기 종료(early break)해 불필요한 문자 스캔 방지",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: 'begin="hit", target="cog", words=["hot","dot","dog","lot","log","cog"]',
        output: "4",
        note: "hit→hot→dot→dog→cog",
      },
      {
        label: "예시 2 (target 미존재)",
        input: 'begin="hit", target="cog", words=["hot","dot","dog","lot","log"]',
        output: "0",
        note: "사전에 cog 없음",
      },
      {
        label: "예시 3 (단절 그래프)",
        input: 'begin="hit", target="xyz", words=["hot","dot","xyz"]',
        output: "0",
        note: "사전엔 있으나 연결 간선 없음",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-dfs",
      stepLabel: "Approach 1 · Baseline",
      title: "DFS 백트래킹 최소 깊이 탐색",
      verdict: "baseline",
      timeComplexity: "O(N! · L) 최악",
      spaceComplexity: "O(N)",
      summary:
        "현재 단어에서 1글자 다른 모든 미사용 단어로 재귀 이동하며 target 도달 시 최소 깊이를 갱신합니다. 현재 깊이가 이미 찾은 최적해 이상이면 가지치기합니다.",
      interviewScript:
        "먼저 직관적으로 생각할 수 있는 방식은 DFS로 가능한 변환 체인을 모두 탐색해 최소 깊이를 찾는 것입니다. 하지만 1글자 차이 그래프가 밀집되면 동일 단어를 다른 경로로 중복 탐색해 최악 지수 시간이 걸릴 수 있으므로 최단 단계를 보장하는 BFS로 전환하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "밀집 그래프·병렬 경로에서 중복 방문 누적으로 최악 O(N!·L) 지수 시간 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "모든 간선 가중치가 1인 최단 단계 문제이므로 레벨 순 탐색인 BFS로 전환.",
        },
        {
          cue: "복잡도 근거",
          text: "DFS는 최단 보장 위해 전수 분기 필요 · 소규모 기준선 검증용으로만 활용.",
        },
      ],
      pros: [
        "경로 추적 용이: 최소 깊이뿐 아니라 실제 변환 문자열 목록까지 단순 기록 가능",
      ],
      cons: [
        "최악 지수 폭발: 사이클·분기 밀집 시 중복 방문으로 O(N!·L) 시간 초과 위험",
      ],
      snippetLang: "python",
      snippetCode: `def dfs(curr: str, depth: int) -> None:
    if depth >= best[0]:
        return
    if curr == target:
        best[0] = depth
        return
    for i in range(n):
        if not used[i] and diff_one(curr, words[i]):
            used[i] = True
            dfs(words[i], depth + 1)
            used[i] = False`,
    },
    {
      id: "approach-2-bfs-pairwise",
      stepLabel: "Approach 2 · 1차 개선 (N≤50 최적 실측)",
      title: "Pairwise 1글자 비교 BFS",
      verdict: "improved",
      timeComplexity: "O(N² · L)",
      spaceComplexity: "O(N)",
      summary:
        "visited boolean[N] 배열을 두고 큐에서 꺼낸 단어마다 words 전체를 순회하며 미방문이고 1글자만 다른 단어를 enqueue합니다.",
      interviewScript:
        "가중치 1 최단 단계이므로 BFS가 최적입니다. N ≤ 50이라는 작은 제약에서는 별도의 해시맵과 문자열 슬라이싱 객체들을 생성하는 대신, 배열을 순회하며 charAt 비교로 1글자 차이를 판별하는 Pairwise BFS가 객체 할당이 없어 오히려 실측(Java 0.053 ms)이 매우 빠릅니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "매 정점마다 words 전체 N개를 순회해 N이 수천 이상이면 O(N²·L) 병목 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "큐에서 단어를 꺼내 charAt 비교로 1글자 차이 미방문 단어만 즉시 enqueue.",
        },
        {
          cue: "복잡도 근거",
          text: "N≤50에서 O(N²·L) ≤ 25,000 연산 · 해시 할당 없어 Java 실측 0.053 ms 최속.",
        },
      ],
      pros: [
        "소규모 최속 실측: 해시·문자열 할당 없어 N≤50 Java 기준 0.053 ms 최단",
        "간결한 구현: visited[N] 배열만으로 실수 없이 최단 거리 보장",
      ],
      cons: [
        "대규모 확장 한계: N≥5,000 이상이면 O(N²·L) 비교 비용 급증",
      ],
      snippetLang: "java",
      snippetCode: `while (!qWord.isEmpty()) {
    String cur = qWord.poll();
    int dist = qDist.poll();
    if (cur.equals(target)) return dist;
    for (int i = 0; i < n; i++) {
        if (!visited[i] && diffOne(cur, words[i])) {
            visited[i] = true;
            qWord.offer(words[i]);
            qDist.offer(dist + 1);
        }
    }
}`,
    },
    {
      id: "approach-3-bfs-wildcard",
      stepLabel: "Approach 3 · 확장성 최적 풀이",
      title: "와일드카드 패턴 버킷 BFS",
      verdict: "optimal",
      timeComplexity: "O(N · L²)",
      spaceComplexity: "O(N · L²)",
      summary:
        "사전의 모든 단어 w에 대해 L개의 와일드카드 키(예: *ot, h*t, ho*)를 HashMap 버킷에 색인한 뒤, BFS에서 현재 단어의 L개 패턴 버킷만 조회하고 사용한 버킷은 즉시 비웁니다.",
      interviewScript:
        "만약 면접 후속 질문처럼 사전 단어 수 N이 5,000~50,000개로 늘어난다면 O(N²) 비교는 시간 초과입니다. 각 단어를 한 글자씩 '*'로 가린 L개의 와일드카드 패턴 버킷에 사전 인덱싱하면, BFS 시 한 단어당 L개 버킷만 조회하면 되므로 시간복잡도가 O(N · L²)로 떨어집니다. 한 번 방문한 패턴 버킷은 비워(remove/clear) 재탐색까지 막겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "N=50 Java에선 N·L개 패턴 String·List 할당 오버헤드로 Pairwise보다 느림.",
        },
        {
          cue: "전환 아이디어",
          text: "단어당 L개 와일드카드(*ot 등) 버킷 색인 후 조회 즉시 버킷 clear로 재탐색 차단.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N·L²)로 N에 선형 확장 · Python N=50 실측 0.249 ms (Pairwise 대비 1.38x 빠름).",
        },
      ],
      pros: [
        "대규모 선형 확장: O(N·L²)로 N=10,000+ 대규모 사전에서도 안정 통과",
        "Python 실측 우위: C 해시 버킷 조회로 Pairwise(0.343 ms) 대비 0.249 ms (1.38x)",
      ],
      cons: [
        "소규모 할당 비용: N=50 Java에서는 패턴 객체 생성으로 0.224 ms (vs 0.053 ms)",
      ],
      snippetLang: "python",
      snippetCode: `buckets = defaultdict(list)
for w in words:
    for i in range(L):
        buckets[w[:i] + "*" + w[i + 1:]].append(w)

while q:
    curr, dist = q.popleft()
    if curr == target:
        return dist
    for i in range(L):
        pat = curr[:i] + "*" + curr[i + 1:]
        for nxt in buckets.get(pat, ()):
            if nxt not in visited:
                visited.add(nxt)
                q.append((nxt, dist + 1))
        buckets[pat].clear()`,
    },
  ],
  implementations: [
    {
      id: "java-pairwise",
      language: "java",
      approachId: "approach-2-bfs-pairwise",
      label: "Approach 2 · Pairwise BFS (N≤50 권장)",
      complexity: "O(N² · L) time / O(N) space",
      notes:
        "N ≤ 50 조건에서는 문자열 버킷 할당 없는 Pairwise BFS가 Java 실측 0.053 ms로 가장 빠릅니다.",
      code: `import java.util.ArrayDeque;

public class Solution {
    public int solution(String begin, String target, String[] words) {
        boolean exists = false;
        for (String w : words) {
            if (w.equals(target)) {
                exists = true;
                break;
            }
        }
        if (!exists) return 0;

        int n = words.length;
        boolean[] visited = new boolean[n];
        ArrayDeque<String> qWord = new ArrayDeque<>();
        ArrayDeque<Integer> qDist = new ArrayDeque<>();
        qWord.offer(begin);
        qDist.offer(0);

        while (!qWord.isEmpty()) {
            String cur = qWord.poll();
            int dist = qDist.poll();
            if (cur.equals(target)) {
                return dist;
            }
            for (int i = 0; i < n; i++) {
                if (!visited[i] && diffOne(cur, words[i])) {
                    visited[i] = true;
                    qWord.offer(words[i]);
                    qDist.offer(dist + 1);
                }
            }
        }
        return 0;
    }

    private boolean diffOne(String a, String b) {
        int diff = 0;
        for (int i = 0; i < a.length(); i++) {
            if (a.charAt(i) != b.charAt(i)) {
                if (++diff > 1) return false;
            }
        }
        return diff == 1;
    }
}`,
    },
    {
      id: "java-wildcard",
      language: "java",
      approachId: "approach-3-bfs-wildcard",
      label: "Approach 3 · 와일드카드 버킷 BFS (대규모 확장)",
      complexity: "O(N · L²) time / O(N · L²) space",
      notes:
        "N이 수천 이상으로 확장되는 경우를 대비한 O(N·L²) 구현입니다. 사용한 패턴은 remove()로 즉시 제거합니다.",
      code: `import java.util.*;

public class Solution {
    public int solution(String begin, String target, String[] words) {
        boolean exists = false;
        for (String w : words) {
            if (w.equals(target)) {
                exists = true;
                break;
            }
        }
        if (!exists) return 0;

        int L = begin.length();
        Map<String, List<String>> buckets = new HashMap<>();
        StringBuilder sb = new StringBuilder(L);
        for (String w : words) {
            sb.setLength(0);
            sb.append(w);
            for (int i = 0; i < L; i++) {
                char orig = sb.charAt(i);
                sb.setCharAt(i, '*');
                buckets.computeIfAbsent(sb.toString(), k -> new ArrayList<>()).add(w);
                sb.setCharAt(i, orig);
            }
        }

        Set<String> visited = new HashSet<>();
        visited.add(begin);
        ArrayDeque<String> qWord = new ArrayDeque<>();
        ArrayDeque<Integer> qDist = new ArrayDeque<>();
        qWord.offer(begin);
        qDist.offer(0);

        while (!qWord.isEmpty()) {
            String cur = qWord.poll();
            int dist = qDist.poll();
            if (cur.equals(target)) {
                return dist;
            }
            sb.setLength(0);
            sb.append(cur);
            for (int i = 0; i < L; i++) {
                char orig = sb.charAt(i);
                sb.setCharAt(i, '*');
                String pat = sb.toString();
                sb.setCharAt(i, orig);
                List<String> list = buckets.remove(pat);
                if (list != null) {
                    for (String nxt : list) {
                        if (visited.add(nxt)) {
                            qWord.offer(nxt);
                            qDist.offer(dist + 1);
                        }
                    }
                }
            }
        }
        return 0;
    }
}`,
    },
    {
      id: "python-wildcard",
      language: "python",
      approachId: "approach-3-bfs-wildcard",
      label: "Approach 3 · 와일드카드 버킷 BFS (권장)",
      complexity: "O(N · L²) time / O(N · L²) space",
      notes:
        "Python에서는 문자 단위 파이썬 루프보다 C 구현 해시/슬라이싱 버킷 조회가 N=50에서도 더 빠릅니다.",
      code: `from collections import defaultdict, deque


def solution(begin: str, target: str, words: list[str]) -> int:
    if target not in words:
        return 0
    L = len(begin)
    buckets: dict[str, list[str]] = defaultdict(list)
    for w in words:
        for i in range(L):
            buckets[w[:i] + "*" + w[i + 1:]].append(w)

    visited = {begin}
    q = deque([(begin, 0)])
    while q:
        curr, dist = q.popleft()
        if curr == target:
            return dist
        for i in range(L):
            pattern = curr[:i] + "*" + curr[i + 1:]
            for nxt in buckets.get(pattern, ()):
                if nxt not in visited:
                    visited.add(nxt)
                    q.append((nxt, dist + 1))
            buckets[pattern].clear()
    return 0`,
    },
    {
      id: "python-pairwise",
      language: "python",
      approachId: "approach-2-bfs-pairwise",
      label: "Approach 2 · Pairwise BFS",
      complexity: "O(N² · L) time / O(N) space",
      notes:
        "메모리 할당이 최소화되어 구현이 직관적인 기본 BFS입니다.",
      code: `from collections import deque


def solution(begin: str, target: str, words: list[str]) -> int:
    if target not in words:
        return 0
    n = len(words)
    visited = [False] * n
    q = deque([(begin, 0)])

    while q:
        curr, dist = q.popleft()
        if curr == target:
            return dist
        for i in range(n):
            if not visited[i]:
                diff = 0
                for ca, cb in zip(curr, words[i]):
                    if ca != cb:
                        diff += 1
                        if diff > 1:
                            break
                if diff == 1:
                    visited[i] = True
                    q.append((words[i], dist + 1))
    return 0`,
    },
  ],
  dryRun: {
    title: "와일드카드 버킷 BFS 단계 추적 (Dry-Run)",
    inputDescription: 'begin = "hit", target = "cog", words = ["hot", "dot", "dog", "lot", "log", "cog"]',
    expectedOutput: "4",
    steps: [
      {
        step: 1,
        phase: "전처리",
        action: '버킷 색인 예: "*ot" → ["hot", "dot", "lot"]',
        state: 'Q = [("hit", 0)]',
        note: "L=3이므로 단어당 3개 패턴 생성",
      },
      {
        step: 2,
        phase: "pop ('hit', 0)",
        action: '패턴 "h*t" 조회 → "hot" 발견, 버킷 clear',
        state: 'Q = [("hot", 1)]',
        note: "*it, hi*는 매칭 단어 없음",
      },
      {
        step: 3,
        phase: "pop ('hot', 1)",
        action: '패턴 "*ot" 조회 → "dot", "lot" enqueue',
        state: 'Q = [("dot", 2), ("lot", 2)]',
        note: '"*ot" 버킷 비워 이후 중복 스캔 차단',
      },
      {
        step: 4,
        phase: "pop ('dot', 2) / ('lot', 2)",
        action: '"do*" → "dog", "lo*" → "log" 확장',
        state: 'Q = [("dog", 3), ("log", 3)]',
        note: "동일 거리 3 확장",
      },
      {
        step: 5,
        phase: "pop ('dog', 3)",
        action: '"*og" 조회 → "cog" 발견 후 다음 pop에서 4 반환',
        state: 'return 4',
        note: "최단 4단계 확정",
      },
    ],
    resultSummary: "버킷 clear 덕분에 각 와일드카드 간선 그룹을 최대 1회만 순회하고 4를 반환했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 50,
      nCompletion: 10,
      nameLength: 10,
      uniqueNames: 51,
      duplicateEntries: 0,
      missingName: "50-step chain",
      description:
        "최대 단어 수 N=50, 단어 길이 L=10으로 구성된 50단계 선형 체인 그래프(begin='aaaaaaaaaa' → 50회 1글자 변환)에서 Pairwise BFS와 와일드카드 버킷 BFS를 계측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 30,
        testCases: [
          { caseName: "case_chain_n50_l10", n: 50, expected: "50", status: "PASS", note: "최대 N=50, L=10 체인" },
        ],
        benchmarks: [
          {
            approachKey: "pairwise_bfs",
            label: "Approach 2 · Pairwise BFS",
            complexity: "O(N² · L)",
            runs: 30,
            meanMs: 0.0502,
            medianMs: 0.0529,
            minMs: 0.0161,
            p95Ms: 0.0671,
            maxMs: 0.1246,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "wildcard_bfs",
            label: "Approach 3 · 와일드카드 버킷 BFS",
            complexity: "O(N · L²)",
            runs: 30,
            meanMs: 0.3074,
            medianMs: 0.224,
            minMs: 0.2085,
            p95Ms: 0.248,
            maxMs: 1.4707,
            ratioVsBest: "4.23x",
          },
        ],
        takeaway: "N=50 소규모에서는 Java HashMap+String 객체 할당 없는 Pairwise BFS(0.053 ms)가 와일드카드(0.224 ms)보다 4.23배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 30,
        testCases: [
          { caseName: "case1_basic", n: 6, expected: "4", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_no_target", n: 5, expected: "0", status: "PASS", note: "target 미포함" },
          { caseName: "case3_direct_1step", n: 3, expected: "1", status: "PASS", note: "1단계 직접 변환" },
          { caseName: "case4_disconnected", n: 3, expected: "0", status: "PASS", note: "target 존재하나 단절" },
          { caseName: "case5_max_n50_l10", n: 50, expected: "50", status: "PASS", note: "최대 N=50, L=10 체인" },
        ],
        benchmarks: [
          {
            approachKey: "bfs_pairwise",
            label: "Approach 2 · Pairwise BFS",
            complexity: "O(N² · L)",
            runs: 30,
            meanMs: 0.3571,
            medianMs: 0.3428,
            minMs: 0.3412,
            p95Ms: 0.3519,
            maxMs: 0.5522,
            ratioVsBest: "1.38x",
          },
          {
            approachKey: "bfs_wildcard",
            label: "Approach 3 · 와일드카드 버킷 BFS",
            complexity: "O(N · L²)",
            runs: 30,
            meanMs: 0.2679,
            medianMs: 0.2485,
            minMs: 0.2469,
            p95Ms: 0.262,
            maxMs: 0.6505,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서는 인터프리터 zip 문자 루프보다 C 레벨 해시/슬라이싱을 쓰는 와일드카드 BFS(0.249 ms)가 1.38배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "N=50에서 Java와 Python의 순위가 엇갈린 점은 실무적 시사점이 큽니다. JVM은 원시 문자열 charAt 비교가 극도로 빠른 반면 HashMap 버킷·ArrayList 할당 비용이 상대적으로 크고, Python은 반대로 문자열 루프 비용이 크고 dict 해시가 C로 최적화되어 있습니다.",
      "단, N이 1,000 이상으로 커지면 점근 복잡도 O(N·L²)인 와일드카드 버킷 BFS가 Java에서도 Pairwise O(N²·L)를 압도하게 됩니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-all-shortest-paths",
      title: "최단 길이뿐 아니라 모든 최단 변환 경로 목록을 출력해야 한다면?",
      interviewerQuestion:
        "최소 단계 횟수만 구하는 게 아니라, 최단 거리에 해당하는 모든 변환 경로([['hit','hot','dot','dog','cog'], ...])를 다 반환해야 한다면 어떻게 수정해야 하나요?",
      intent: "레벨 단위 BFS(DAG 구축) + 백트래킹 경로 복원 설계 능력 평가",
      keyPoints: [
        "일반 BFS처럼 enqueue 즉시 전역 visited 처리하면, 같은 거리의 다른 부모 경로가 막혀 일부 최단 경로가 누락됨",
        "BFS를 레벨 단위(layer-by-layer)로 진행하면서 현재 레벨이 끝난 뒤에야 `visited`에 일괄 병합하고, 각 단어의 선행자 목록 `parents[nxt].add(cur)`를 기록",
        "BFS 종료 후 target에서 begin으로(또는 begin에서 target으로) `parents` DAG를 따라 DFS 백트래킹으로 모든 경로를 복원",
      ],
      answerScript:
        "단순 boolean visited는 동일 거리 합류 경로를 막아 버립니다. BFS를 레벨 단위로 돌며 현재 레벨 종료 후 일괄 visited에 반영하고 `parents[nxt].add(cur)`로 최단 경로 DAG를 구축한 뒤 target부터 역방향 DFS로 복원합니다.",
      tradeoffNote: "target부터 역추적하면 막다른 가지를 밟지 않아 경로 복원 비용이 줄어듭니다.",
    },
    {
      id: "fu-2-scale-n-5000",
      title: "사전 크기 N = 5,000이고 양방향 BFS를 적용한다면?",
      interviewerQuestion:
        "사전이 5,000단어 이상으로 커졌을 때, 와일드카드 버킷 외에 탐색 정점 수를 절반 이하로 줄이는 방법은 무엇인가요?",
      intent: "양방향 BFS(Bidirectional BFS)의 적용과 Word Ladder에서의 26문자 치환 vs 버킷 비교",
      keyPoints: [
        "target이 words에 존재함이 보장되므로 begin과 target 양쪽에서 동시에 BFS를 전개(매 턴 집합 크기가 더 작은 쪽만 확장)",
        "또한 L ≤ 10이고 N = 50,000처럼 N이 매우 크다면 26 × L = 260개 후보 문자열을 만들어 HashSet 사전에서 O(1) 조회하는 방식이 N·L개 버킷 메모리보다 가벼울 수 있음",
      ],
      answerScript:
        "begin과 target 양쪽에서 집합 크기가 작은 쪽만 확장하는 Bidirectional BFS로 탐색 공간을 대폭 축소합니다. 또한 N이 수만 개고 L ≤ 10이면 와일드카드 맵 대신 26·L개 치환 후보를 HashSet 사전에서 조회하는 편이 메모리 효율이 높습니다.",
      tradeoffNote: "양방향 BFS는 두 집합 교차 순간 즉시 종료되어 밀집 그래프에서 특히 큰 효과를 냅니다.",
    },
    {
      id: "fu-3-weighted-cost",
      title: "특정 글자 치환마다 비용(모음→자음 2, 그 외 1)이 다르다면?",
      interviewerQuestion:
        "변환 단계 수가 아니라 모음-자음 간 치환은 비용 2, 같은 그룹 내 치환은 비용 1일 때 최소 비용을 구하려면 어떻게 바뀌나요?",
      intent: "가중치 그래프 다익스트라 전환 판단",
      keyPoints: [
        "치환 비용이 1과 2로 균일하지 않으므로 단순 BFS의 최초 방문 최단성 불변식이 깨짐",
        "우선순위 큐 기반 다익스트라(O((V+E) log V)) 또는 1/2 가중치 특화(비용 2를 더미 노드 2단계로 쪼개거나 큐 2개 유지)로 전환",
      ],
      answerScript:
        "간선 가중치가 1과 2로 혼재하면 먼저 방문한 경로가 최소 비용이 아닐 수 있어 BFS 불변식이 깨집니다. 우선순위 큐 기반 다익스트라로 전환해 누적 비용이 가장 작은 단어부터 확정하겠습니다.",
      tradeoffNote: "가중치가 1·2뿐이라면 더미 정점이나 2-버킷 큐로 log V 인자도 제거할 수 있습니다.",
    },
  ],
};
