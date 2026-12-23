import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bf-vowel-dictionary",
  categoryId: "exhaustive-search",
  title: "모음사전",
  level: 2,
  programmersId: "84512",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/84512",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (전체 사전 DFS 생성 → 조기 종료 DFS → 자리별 가중치 O(L) 등비수열)",
    sessionGoal:
      "길이 5 이하의 모음 문자열 전체 크기(3,905개)를 먼저 계산해 완전탐색을 정당화한 뒤, 각 자리의 하위 트리 크기(781, 156, 31, 6, 1)를 등비수열의 합으로 유도해 O(L) 수학 해법으로 끌어올립니다.",
    timeAllocation: [
      { phase: "Step 1. 상태 공간(3,905) 계산", minutes: "2 min" },
      { phase: "Step 2. Baseline → 조기 종료 → O(L) 수식 구술", minutes: "6 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(5^L) 전체 생성 → O(5^L) 조기 종료 DFS → O(L) 자리 가중치 수식",
    keyPattern: "사전순 DFS / 자리별 가중치 수식 (781, 156, 31, 6, 1)",
  },
  spec: {
    problemStatement: [
      "알파벳 모음 'A', 'E', 'I', 'O', 'U' 다섯 글자만을 조합하여 길이 1 이상 5 이하의 모든 단어를 수록한 사전이 있습니다. 이 사전은 'A', 'AA', 'AAA', 'AAAA', 'AAAAA', 'AAAAE', ... 순서처럼 표준 사전순(Lexicographical Order)으로 정렬되어 있습니다.",
      "모음으로만 구성된 길이 1 이상 5 이하의 문자열 word가 주어질 때, 이 단어가 사전의 몇 번째 항목인지 1-based 순번을 반환해야 합니다.",
      "사전에 수록된 전체 단어 수는 5¹ + 5² + 5³ + 5⁴ + 5⁵ = 3,905개입니다. 첫 번째 단어 'A'는 1, 마지막 단어 'UUUUU'는 3905를 반환해야 합니다.",
    ],
    sampleCases: [
      { input: 'word = "AAAAE"', output: "6", explanation: '"A", "AA", "AAA", "AAAA", "AAAAA" 다음 6번째입니다.' },
      { input: 'word = "AAAE"', output: "10", explanation: '"AAAA*"(5개)와 "AAA"(4번째) 직후인 10번째입니다.' },
      { input: 'word = "I"', output: "1563", explanation: '"A..."(781개)와 "E..."(781개)를 지나 "I" 자체가 1563번째입니다.' },
      { input: 'word = "EIO"', output: "1189", explanation: "782('E') + 156*2('I') + 1 + 31*3('O') + 1 = 1189번째입니다." },
    ],
    summary:
      "모음 ['A','E','I','O','U']로 만든 길이 1~5 사전순 사전에서 word가 몇 번째 단어인지 반환하세요.",
    specSummary: {
      goal: "5진 트라이 전위 순회 기준 사전 내 word의 1-based 순번 반환",
      input: "['A','E','I','O','U']로 구성된 길이 1~5 문자열 word",
      output: "사전 순번 정수 (1 ~ 3,905)",
      keyConstraints: [
        "문자 집합 K = 5",
        "길이 1 ≤ L ≤ 5",
        "전체 단어 3,905개",
        "가중치 [781,156,31,6,1]",
      ],
    },
    deductionFormula: {
      constraint: "L = 5, K = 5 (5^L = 3,125, 총 3,905개)",
      budget: "최대 5회 산술 연산",
      targetComplexity: "O(5^L) → O(L)",
    },
    edgeCaseMatrix: [
      {
        caseName: "사전 첫 단어",
        sampleInput: 'word = "A"',
        handling: "0×781 + 1 = 1 반환",
      },
      {
        caseName: "사전 마지막 단어 (DFS 최악)",
        sampleInput: 'word = "UUUUU"',
        handling: "조기 종료 DFS는 3,905회 방문 vs 수식은 5회 연산으로 3905",
      },
      {
        caseName: "단일 중간 모음",
        sampleInput: 'word = "I"',
        handling: "2×781 + 1 = 1563 반환",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: '초기화 · word = "AAAAE"',
        arrayTitle: "자리별 가중치 [781, 156, 31, 6, 1]",
        items: [
          { value: "A", state: "idle" },
          { value: "A", state: "idle" },
          { value: "A", state: "idle" },
          { value: "A", state: "idle" },
          { value: "E", state: "idle" },
        ],
        mapState: [{ key: "ans", count: 0, delta: "zero" }],
        note: "총 5자리 가중치 매핑 준비",
      },
      {
        step: 2,
        label: "i=0, 'A'(0) · 0×781 + 1 = +1",
        arrayTitle: 'word = "AAAAE" 자리별 누적',
        items: [
          { value: "A", state: "active" },
          { value: "A", state: "idle" },
          { value: "A", state: "idle" },
          { value: "A", state: "idle" },
          { value: "E", state: "idle" },
        ],
        mapState: [
          { key: "w[0]", count: 781 },
          { key: "ans", count: 1, delta: "inc" },
        ],
        note: "'A' 자체 카운트 +1 (ans = 1)",
      },
      {
        step: 3,
        label: "i=1, 'A'(0) · 0×156 + 1 = +1",
        arrayTitle: 'word = "AAAAE" 자리별 누적',
        items: [
          { value: "A", state: "done" },
          { value: "A", state: "active" },
          { value: "A", state: "idle" },
          { value: "A", state: "idle" },
          { value: "E", state: "idle" },
        ],
        mapState: [
          { key: "w[1]", count: 156 },
          { key: "ans", count: 2, delta: "inc" },
        ],
        note: "'AA' 자체 카운트 +1 (ans = 2)",
      },
      {
        step: 4,
        label: "i=2, 'A'(0) · 0×31 + 1 = +1",
        arrayTitle: 'word = "AAAAE" 자리별 누적',
        items: [
          { value: "A", state: "done" },
          { value: "A", state: "done" },
          { value: "A", state: "active" },
          { value: "A", state: "idle" },
          { value: "E", state: "idle" },
        ],
        mapState: [
          { key: "w[2]", count: 31 },
          { key: "ans", count: 3, delta: "inc" },
        ],
        note: "'AAA' 자체 카운트 +1 (ans = 3)",
      },
      {
        step: 5,
        label: "i=3, 'A'(0) · 0×6 + 1 = +1",
        arrayTitle: 'word = "AAAAE" 자리별 누적',
        items: [
          { value: "A", state: "done" },
          { value: "A", state: "done" },
          { value: "A", state: "done" },
          { value: "A", state: "active" },
          { value: "E", state: "idle" },
        ],
        mapState: [
          { key: "w[3]", count: 6 },
          { key: "ans", count: 4, delta: "inc" },
        ],
        note: "'AAAA' 자체 카운트 +1 (ans = 4)",
      },
      {
        step: 6,
        label: "i=4, 'E'(1) · 1×1 + 1 = +2 → 6",
        arrayTitle: 'word = "AAAAE" 자리별 누적',
        items: [
          { value: "A", state: "done" },
          { value: "A", state: "done" },
          { value: "A", state: "done" },
          { value: "A", state: "done" },
          { value: "E", state: "active" },
        ],
        mapState: [
          { key: "w[4]", count: 1 },
          { key: "ans", count: 6, delta: "inc" },
        ],
        note: "'AAAAA'(1개) 건너뛰고 'AAAAE'(+1) 도착 → 6 반환",
      },
    ],
    signature: {
      java: "int solve(String word)",
      python: "def solve(word: str) -> int:",
    },
    inputOutput: {
      input: ["word: 'A','E','I','O','U'로 구성된 길이 1~5 문자열"],
      output: "사전 내 1-based 순번 (1 ~ 3,905)",
    },
    constraints: [
      {
        label: "문자 집합 크기 K",
        value: "K = 5 ('A', 'E', 'I', 'O', 'U')",
        implication: "5진수 트라이(Trie)의 전위 순회(Preorder Traversal) 순서와 일치",
      },
      {
        label: "단어 최대 길이 L",
        value: "1 ≤ len(word) ≤ 5",
        implication: "전체 노드 수 5+25+125+625+3125 = 3,905개 → DFS도 1ms 이내, 가중치 수식은 O(L) ≤ 5 연산",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: 전체 DFS O(5^L) → 자리별 가중치 공식 O(L)",
      rationale: [
        "길이 5인 5진 트리를 전위 순회(현재 노드 카운트 → 자식 A, E, I, O, U 순서 재귀)하면 정확히 사전순이 됩니다.",
        "이때 i번째 자리(0-indexed)에서 한 글자를 다음 모음(예: 'A' → 'E')으로 건너뛸 때 지나치는 서브트리 크기는 1 + 5 + 5² + ... + 5^(4-i)입니다.",
        "i = 0, 1, 2, 3, 4에 대해 가중치 weights = [781, 156, 31, 6, 1]이 되며, 각 자리 i의 문자 ch에 대해 `index(ch) * weights[i] + 1`을 누적하면 루프 최대 5회 O(L)에 정답을 구합니다.",
      ],
    },
    edgeCases: [
      '사전 첫 번째 단어 "A" → 1',
      '사전 마지막 단어 "UUUUU" → 3905 (DFS 최악 탐색 경로)',
      '단일 문자 "I" → 1563 (0*781 + 1? 아니 2*781 + 1 = 1563)',
    ],
    examples: [
      { label: "예시 1 (최소)", input: 'word = "A"', output: "1", note: "사전 첫 항목" },
      { label: "예시 2 (최악 끝)", input: 'word = "UUUUU"', output: "3905", note: "DFS 최악 3,905회 방문 vs 수식 5회 연산" },
    ],
  },
  approaches: [
    {
      id: "approach-1-gen-all",
      stepLabel: "Approach 1 · Baseline",
      title: "전체 사전 3,905개 DFS 생성 후 인덱스 조회",
      verdict: "baseline",
      timeComplexity: "O(5^L · L)",
      spaceComplexity: "O(5^L · L)",
      summary:
        "빈 문자열에서 시작해 A→E→I→O→U 순으로 길이 5까지 전위 DFS를 돌며 모든 단어를 리스트에 저장한 뒤 indexOf(word) + 1을 반환합니다.",
      interviewScript:
        "사전 전체 단어 개수가 3,905개에 불과하므로, 전위 DFS로 모든 단어를 생성해 리스트에 담고 `indexOf(word) + 1`을 반환하면 간단히 풀립니다. 다만 메모리와 문자열 할당이 발생하므로 조기 종료 또는 자리별 가중치 수식으로 개선할 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "3,905개 String을 힙에 전부 저장하며 앞쪽 단어를 찾아도 끝까지 생성.",
        },
        {
          cue: "전환 아이디어",
          text: "전위 DFS가 곧 사전순임을 이용해 전체 리스트 생성 후 indexOf+1 조회.",
        },
        {
          cue: "복잡도 근거",
          text: "O(5^L·L) 시간·공간 · 조기 종료 또는 자리별 가중치 수식으로 O(L) 단축.",
        },
      ],
      pros: [
        "직관적 증명: 전위 순회 순서가 사전순임을 코드로 그대로 확인",
      ],
      cons: [
        "힙 메모리 낭비: 3,905개 String 전체 생성 및 조기 탈출 불가",
      ],
      snippetLang: "java",
      snippetCode: `void dfs(StringBuilder sb, List<String> list) {
    if (sb.length() > 0) list.add(sb.toString());
    if (sb.length() == 5) return;
    for (char c : VOWELS) {
        sb.append(c); dfs(sb, list); sb.deleteCharAt(sb.length() - 1);
    }
}`,
    },
    {
      id: "approach-2-early-dfs",
      stepLabel: "Approach 2 · 1차 개선",
      title: "조기 종료(Early-Exit) 전위 DFS",
      verdict: "improved",
      timeComplexity: "O(5^L) 최악",
      spaceComplexity: "O(L)",
      summary:
        "단어를 리스트에 저장하지 않고 카운터만 증가시키다가 목표 word를 만난 순간 true를 반환해 재귀를 즉시 탈출합니다.",
      interviewScript:
        "목록을 저장할 필요 없이 전역 카운터만 증가시키다 `cur.equals(word)`일 때 즉시 true를 반환하면 공간을 O(L)로 줄이고 평균 탐색량을 절반으로 낮출 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "'UUUUU' 같은 끝 단어에서는 여전히 3,905번 재귀 호출과 문자열 비교 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "리스트 저장 없이 카운터만 증가시키다 target 일치 시 즉시 true 반환.",
        },
        {
          cue: "복잡도 근거",
          text: "최악 O(5^L) 시간·O(L) 공간 · 등비수열 가중치 수식으로 O(L) 도약 가능.",
        },
      ],
      pros: [
        "공간 절약: O(L) 재귀 스택만 사용하며 리스트 할당 제거",
        "조기 탈출: 목표 단어 발견 즉시 나머지 탐색 중단",
      ],
      cons: [
        "최악 경로 잔존: 'UUUUU' 입력 시 3,905회 호출 및 비교 비용 발생",
      ],
      snippetLang: "java",
      snippetCode: `boolean dfs(StringBuilder sb, String target) {
    if (sb.length() > 0) {
        count++;
        if (sb.length() == target.length() && sb.toString().equals(target)) return true;
    }
    if (sb.length() == 5) return false;
    for (char c : VOWELS) {
        sb.append(c);
        if (dfs(sb, target)) return true;
        sb.deleteCharAt(sb.length() - 1);
    }
    return false;
}`,
    },
    {
      id: "approach-3-weights",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "자리별 서브트리 가중치 [781, 156, 31, 6, 1] 수식 (O(L))",
      verdict: "optimal",
      timeComplexity: "O(L)",
      spaceComplexity: "O(1)",
      summary:
        "5진 트라이에서 각 깊이의 서브트리 크기 f(d) = 5·f(d+1) + 1 (781, 156, 31, 6, 1)을 이용해, 각 자리 문자의 인덱스만큼 서브트리를 건너뛰고 자기 자신(+1)을 더해 O(L)에 계산합니다.",
      interviewScript:
        "사전이 5진 트리의 전위 순회 순서라는 점을 수식으로 바꾸면 O(L)에 풀립니다. 다섯 번째 자리에서 다음 모음으로 넘어가면 자기 자신 1개만 건너뛰고, 네 번째 자리는 `1 + 5 = 6`개, 차례로 `31, 156, 781`개씩 건너뜁니다. 따라서 각 자리 i에 대해 `(문자 인덱스) * weights[i] + 1`을 모두 더하면 최대 5번의 곱셈·덧셈으로 즉시 순번을 얻습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "가중치 점화식 w[i] = w[i+1]*K + 1의 트라이 도출 근거를 말로 설명해야 함.",
        },
        {
          cue: "전환 아이디어",
          text: "5진 트라이 서브트리 크기 [781,156,31,6,1]로 idx * weights[i] + 1 누적.",
        },
        {
          cue: "복잡도 근거",
          text: "O(L) 시간·O(1) 공간 · DFS 대비 Java 330~414배(0.0004 ms) 가속.",
        },
      ],
      pros: [
        "압도적 속도: O(L) (≤ 5 연산)·O(1) 공간, Java 0.0004 ms / Python 0.0005 ms",
        "확장성 확보: L=12(5^12 ≈ 2.4억)에서도 루프 12회로 즉시 계산",
      ],
      cons: [
        "도출 설명 필요: 자리 가중치 점화식 w[i]=w[i+1]*K+1 유도 근거 제시 필수",
      ],
      snippetLang: "java",
      snippetCode: `int[] weights = {781, 156, 31, 6, 1};
int ans = 0;
for (int i = 0; i < word.length(); i++) {
    int idx = "AEIOU".indexOf(word.charAt(i));
    ans += idx * weights[i] + 1;
}
return ans;`,
    },
  ],
  implementations: [
    {
      id: "java-weights",
      language: "java",
      approachId: "approach-3-weights",
      label: "Approach 3 · 자리별 가중치 O(L) (권장)",
      complexity: "O(L) time / O(1) space",
      notes: "switch 문으로 문자→인덱스 매핑을 분기 예측 친화적으로 처리해 실측 0.0004 ms를 기록했습니다.",
      code: `public class Solution {
    public int solve(String word) {
        int[] weights = {781, 156, 31, 6, 1};
        int ans = 0;
        for (int i = 0; i < word.length(); i++) {
            int idx = switch (word.charAt(i)) {
                case 'A' -> 0;
                case 'E' -> 1;
                case 'I' -> 2;
                case 'O' -> 3;
                default -> 4;
            };
            ans += idx * weights[i] + 1;
        }
        return ans;
    }
}`,
    },
    {
      id: "java-early-dfs",
      language: "java",
      approachId: "approach-2-early-dfs",
      label: "Approach 2 · 조기 종료 전위 DFS",
      complexity: "O(5^L) time / O(L) space",
      notes: "완전탐색 DFS 풀이 확인 시 사용하는 공간 O(L) 버전입니다.",
      code: `public class Solution {
    private static final char[] VOWELS = {'A', 'E', 'I', 'O', 'U'};
    private int count;
    private int answer;

    public int solveEarlyDfs(String word) {
        count = 0;
        answer = 0;
        dfs(new StringBuilder(), word);
        return answer;
    }

    private boolean dfs(StringBuilder sb, String target) {
        if (sb.length() > 0) {
            count++;
            if (sb.length() == target.length() && sb.toString().equals(target)) {
                answer = count;
                return true;
            }
        }
        if (sb.length() == 5) return false;
        for (char c : VOWELS) {
            sb.append(c);
            if (dfs(sb, target)) return true;
            sb.deleteCharAt(sb.length() - 1);
        }
        return false;
    }
}`,
    },
    {
      id: "python-weights",
      language: "python",
      approachId: "approach-3-weights",
      label: "Approach 3 · 자리별 가중치 O(L) (권장)",
      complexity: "O(L) time / O(1) space",
      notes: "가중치 튜플과 딕셔너리 조회로 실측 0.0005 ms에 동작합니다.",
      code: `def solve(word: str) -> int:
    weights = (781, 156, 31, 6, 1)
    pos = {"A": 0, "E": 1, "I": 2, "O": 3, "U": 4}
    ans = 0
    for i, ch in enumerate(word):
        ans += pos[ch] * weights[i] + 1
    return ans`,
    },
  ],
  dryRun: {
    title: '자리별 가중치 누적 추적 ("EIO") (Dry-Run)',
    inputDescription: 'word = "EIO" (weights = [781, 156, 31, 6, 1])',
    expectedOutput: "1189",
    steps: [
      {
        step: 1,
        phase: "i = 0, ch = 'E' (idx=1)",
        action: "ans += 1 * 781 + 1 = 782",
        state: "ans = 782",
        note: "'A*' 서브트리 781개 건너뛰고 'E' 자체(+1) 도착",
      },
      {
        step: 2,
        phase: "i = 1, ch = 'I' (idx=2)",
        action: "ans += 2 * 156 + 1 = 313",
        state: "ans = 1095",
        note: "'EA*', 'EE*' 서브트리 312개 건너뛰고 'EI' 도착",
      },
      {
        step: 3,
        phase: "i = 2, ch = 'O' (idx=3)",
        action: "ans += 3 * 31 + 1 = 94",
        state: "ans = 1189",
        note: "'EIA*', 'EIE*', 'EII*' 서브트리 93개 건너뛰고 'EIO' 도착!",
      },
    ],
    resultSummary: "단 3단계 산술 연산으로 'EIO'의 정확한 사전 순번 1189를 계산했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 3905,
      nCompletion: 5,
      nameLength: 5,
      uniqueNames: 3905,
      duplicateEntries: 0,
      missingName: "3905 (UUUUU)",
      description:
        '사전 최악 끝 단어 "UUUUU"(순번 3905) 포함 6개 케이스에서 전체 DFS 생성, 조기 종료 DFS, O(L) 가중치 수식을 20회 반복 측정했습니다.',
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "6", status: "PASS", note: '"AAAAE"' },
          { caseName: "case2_basic", n: 4, expected: "10", status: "PASS", note: '"AAAE"' },
          { caseName: "case3_basic", n: 1, expected: "1563", status: "PASS", note: '"I"' },
          { caseName: "case4_basic", n: 3, expected: "1189", status: "PASS", note: '"EIO"' },
          { caseName: "case6_last_worst", n: 5, expected: "3905", status: "PASS", note: '"UUUUU" 사전 끝' },
        ],
        benchmarks: [
          {
            approachKey: "approach1_gen_all",
            label: "Approach 1 · 전체 생성 DFS",
            complexity: "O(5^L)",
            runs: 20,
            meanMs: 0.1901,
            medianMs: 0.1657,
            minMs: 0.1603,
            p95Ms: 0.2571,
            maxMs: 0.3071,
            ratioVsBest: "414.25x",
          },
          {
            approachKey: "approach2_early_dfs",
            label: "Approach 2 · 조기 종료 DFS",
            complexity: "O(5^L)",
            runs: 20,
            meanMs: 0.1358,
            medianMs: 0.1324,
            minMs: 0.1239,
            p95Ms: 0.1598,
            maxMs: 0.1981,
            ratioVsBest: "331.00x",
          },
          {
            approachKey: "approach3_weights",
            label: "Approach 3 · 자리 가중치 수식",
            complexity: "O(L)",
            runs: 20,
            meanMs: 0.0004,
            medianMs: 0.0004,
            minMs: 0.0004,
            p95Ms: 0.0005,
            maxMs: 0.0005,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java 가중치 수식(0.0004 ms)은 전체/조기 종료 DFS 대비 330~414배 빠르며 추가 할당이 없습니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "6", status: "PASS", note: '"AAAAE"' },
          { caseName: "case2_basic", n: 4, expected: "10", status: "PASS", note: '"AAAE"' },
          { caseName: "case3_basic", n: 1, expected: "1563", status: "PASS", note: '"I"' },
          { caseName: "case4_basic", n: 3, expected: "1189", status: "PASS", note: '"EIO"' },
          { caseName: "case5_first", n: 1, expected: "1", status: "PASS", note: '"A"' },
          { caseName: "case6_last_worst", n: 5, expected: "3905", status: "PASS", note: '"UUUUU"' },
        ],
        benchmarks: [
          {
            approachKey: "approach1_gen_all",
            label: "Approach 1 · 전체 생성 DFS",
            complexity: "O(5^L)",
            runs: 20,
            meanMs: 0.4309,
            medianMs: 0.3564,
            minMs: 0.3481,
            p95Ms: 0.8455,
            maxMs: 0.9515,
            ratioVsBest: "712.80x",
          },
          {
            approachKey: "approach2_early_dfs",
            label: "Approach 2 · 조기 종료 DFS",
            complexity: "O(5^L)",
            runs: 20,
            meanMs: 0.4751,
            medianMs: 0.3825,
            minMs: 0.377,
            p95Ms: 0.8549,
            maxMs: 1.5269,
            ratioVsBest: "765.00x",
          },
          {
            approachKey: "approach3_weights",
            label: "Approach 3 · 자리 가중치 수식",
            complexity: "O(L)",
            runs: 20,
            meanMs: 0.0006,
            medianMs: 0.0005,
            minMs: 0.0005,
            p95Ms: 0.0006,
            maxMs: 0.0008,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 O(L) 수식(0.0005 ms)이 압도적이며, 'UUUUU' 최악 위치에서는 조기 종료 DFS가 매 노드 비교 비용 때문에 전체 생성보다 약간 느렸습니다.",
      },
    ],
    interpretationNotes: [
      "\"UUUUU\"는 사전의 맨 마지막(3905번째) 항목이므로 조기 종료 DFS가 단 1개 노드도 건너뛰지 못하고 매 단계 문자열 비교(`cur == word`)까지 수행하여 전체 생성보다 소폭 느리게 측정되었습니다.",
      "가중치 수식 풀이는 입력 길이가 최대 5이므로 어느 단어가 오든 일정하게 sub-microsecond로 종료됩니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-reverse-query",
      title: "역방향 질의: 순번 k가 주어졌을 때 k번째 단어 복원하기",
      interviewerQuestion:
        "반대로 순번 k (1 ≤ k ≤ 3905)가 주어졌을 때 그 순번에 해당하는 모음 단어를 O(L)에 역으로 복원하려면 어떻게 구현하나요?",
      intent: "가중치 기반 진법 변환(Bijective Base-K / Trie 순위 역변환)을 이해하는지 평가",
      keyPoints: [
        "i = 0부터 `rem = k - 1`에서 시작해 현재 자리 문자 인덱스 `idx = rem / weights[i]`를 구하고, `rem = rem % weights[i]`로 갱신",
        "만약 `rem == 0`이면 현재 글자에서 정확히 멈춘 것이므로 반복 종료! 아니면 `rem -= 1` 후 다음 자리로 진행",
      ],
      answerScript:
        "같은 weights = [781, 156, 31, 6, 1]을 역으로 적용해 rem = k - 1에서 시작합니다. 자리 i마다 idx = rem / weights[i]로 문자를 결정하고 rem %= weights[i]로 갱신하되, rem == 0이면 현재 단어에서 종료하고 아니면 자기 자신(+1) 몫인 1을 뺀 rem -= 1로 다음 자리에 내려가면 O(L)에 복원됩니다.",
      tradeoffNote: "순번→단어(decode)와 단어→순번(encode)의 대칭 테스트로 경계 오차를 완벽히 검증할 수 있습니다.",
    },
    {
      id: "fu-2-general-alphabet",
      title: "임의의 문자 집합 크기 K와 최대 길이 L 일반화",
      interviewerQuestion:
        "모음 5개·길이 5가 아니라 크기 K의 정렬된 문자 집합과 최대 길이 L (≤ 12)이 매개변수로 주어진다면 어떻게 일반화할 수 있나요?",
      intent: "하드코딩 상수(781, 156...)를 점화식으로 동적 생성할 수 있는지 확인",
      keyPoints: [
        "뒤쪽 자리부터 `w[L - 1] = 1`, `w[i] = w[i + 1] * K + 1`로 O(L)에 가중치 배열 동적 생성",
        "총 사전 크기와 가중치가 32비트 int를 넘을 수 있으므로(예: K=26, L=8) `long` 또는 `BigInteger` 사용",
      ],
      answerScript:
        "하드코딩 대신 w[L - 1] = 1에서 시작해 w[i] = w[i + 1] * K + 1 점화식으로 O(L)에 가중치 배열을 동적 생성합니다. K=26, L=8처럼 총 사전 크기가 2³¹을 넘길 수 있으므로 가중치와 누적 합 타입을 반드시 long 또는 BigInteger로 선언하겠습니다.",
      tradeoffNote: "문자 집합에 중복 문자가 없고 사전순 정렬이 보장될 때 성립합니다.",
    },
    {
      id: "fu-3-why-weight-781",
      title: "자리별 가중치 `[781, 156, 31, 6, 1]`이 왜 등비수열의 합인가요?",
      interviewerQuestion:
        "수식 풀이에서 `781`이라는 숫자가 직관적으로 어떻게 도출되는지 면접관에게 30초 안에 설명해 보시겠어요?",
      intent: "암기식 매직 넘버가 아닌 서브트리 크기 기반 수학적 도출 설명력 확인",
      keyPoints: [
        "길이 5인 5진 트라이(Trie)에서 깊이 d(0~4)의 한 노드를 건너뛸 때 지나치는 단어 수는 자기 자신(1) + 아래 깊이 서브트리 전체 크기",
        "가장 마지막 자리(인덱스 4)는 자식 노드가 없으므로 가중치 `w[4] = 1`",
        "인덱스 3은 자기 자신 1개 + 5개 자식(각 가중치 1) = `1 + 5×1 = 6`, 인덱스 2는 `1 + 5×6 = 31`, 인덱스 1은 `1 + 5×31 = 156`, 인덱스 0은 `1 + 5×156 = 781`",
      ],
      answerScript:
        "5진 트라이에서 한 글자를 다음 모음으로 넘길 때 건너뛰는 서브트리 크기로 보면 직관적입니다. 끝자리(w[4]=1)는 자식이 없어 1개만 건너뛰고, 앞자리로 갈수록 자기 자신(1) + 5개 자식 서브트리 크기인 w[i] = 1 + 5*w[i+1]로 6, 31, 156, 781이 되며 각 자리 선택(+1)이 더해집니다.",
      tradeoffNote: "트라이 서브트리 크기 관점은 역방향 질의(k번째 단어 복원)까지 자연스럽게 연결됩니다.",
    },
  ],
};
