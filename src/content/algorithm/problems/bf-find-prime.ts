import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bf-find-prime",
  categoryId: "exhaustive-search",
  title: "소수 찾기",
  level: 2,
  programmersId: "42839",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42839",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (순열 상태 공간 계산 → 중복 가지치기 → √M 소수 판별)",
    sessionGoal:
      "길이 N ≤ 7 제한에서 가능한 숫자 조합의 상한(∑ P(7, k) = 13,699)을 계산해 순열 백트래킹을 정당화하고, 정렬 기반 중복 가지치기 및 √M(6k±1) 소수 판별로 에라토스테네스의 체(10⁷ 메모리)와의 트레이드오프를 설명합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "6 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "4 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(N! · M) → O(N! · √M) → 정렬 가지치기 정수 DFS + O(√M)",
    keyPattern: "순열 백트래킹 + Set 중복 제거 + √M 소수 판별",
  },
  spec: {
    problemStatement: [
      "0부터 9까지의 숫자 문자로만 이루어진 문자열 numbers가 주어집니다. 이 문자열에 포함된 각 숫자 카드를 1개 이상 선택해 임의의 순서로 이어 붙여서 만들 수 있는 서로 다른 정수 가운데 소수(Prime Number)가 총 몇 개인지 구해야 합니다.",
      "예를 들어 '011'에서 '0', '1', '1'을 조합해 만든 '011'과 '11'은 정수 값으로는 동일한 11이므로 하나의 소수로만 카운트합니다. 반대로 101은 별개의 소수입니다.",
      "문자열 numbers의 길이는 1 이상 7 이하입니다. 0과 1은 소수가 아니라는 점과, 같은 숫자 문자가 여러 번 등장할 때 중복 탐색을 줄이면서도 서로 다른 위치의 카드는 최대 보유 개수만큼만 사용할 수 있다는 점을 정확히 제어해야 합니다.",
    ],
    sampleCases: [
      {
        input: 'numbers = "17"',
        output: "3",
        explanation:
          "만들 수 있는 수는 [1, 7, 17, 71]이며 이 중 소수는 7, 17, 71 총 3개입니다.",
      },
      {
        input: 'numbers = "011"',
        output: "2",
        explanation:
          "만들 수 있는 서로 다른 수는 [0, 1, 10, 11, 101, 110]이며 소수는 11과 101 총 2개입니다.",
      },
    ],
    summary:
      "숫자 조각 문자열 numbers에서 1개 이상을 골라 순열로 조합할 수 있는 서로 다른 소수의 개수를 반환하세요.",
    signature: {
      java: "int solve(String numbers)",
      python: "def solve(numbers: str) -> int:",
    },
    inputOutput: {
      input: ["numbers: 길이 1~7의 숫자('0'~'9') 문자열"],
      output: "조합 가능한 서로 다른 소수의 총 개수",
    },
    constraints: [
      {
        label: "문자열 길이 N",
        value: "1 ≤ N ≤ 7",
        implication: "부분 순열 총 개수 ∑ P(7, k) = 13,699건 → 완전탐색 백트래킹으로 충분히 고속 처리 가능",
      },
      {
        label: "구성 문자",
        value: "'0' ~ '9' (중복 허용)",
        implication: "최대 정수는 9,999,999 (< 10⁷)로 int 범위 내이며 √M ≤ 3,162",
      },
      {
        label: "앞자리 0 처리",
        value: '"011" == 11 (정수 동일시)',
        implication: "문자열이 아닌 정수 값 기준 Set으로 중복 제거 필수",
      },
    ],
    complexityDeduction: {
      headline: "탐색 경우의 수 ≤ 13,699건 × √M(≤ 3,162) 연산",
      rationale: [
        "길이 7일 때 1자리부터 7자리까지 중복 없는 부분 순열 개수는 7 + 42 + 210 + 840 + 2,520 + 5,040 + 5,040 = 13,699개입니다.",
        "각 후보 숫자 M(≤ 9,999,999)의 소수 판별을 6k±1 최적화 √M 나눗셈으로 수행하면 최악 루프 반복 횟수가 약 527회 이하(3162 / 6)로 제한됩니다.",
        "반면 10⁷ 크기의 에라토스테네스 체 배열을 매번 할당하면 약 10 MB 초기화 비용이 발생하므로, 실제 후보 수가 최대 ~13,000개인 이 문제에서는 on-demand √M 판별이 메모리·시간 모두 유리합니다.",
      ],
    },
    edgeCases: [
      '"0" 또는 "1" 단일 입력 → 소수 아님, 0 반환',
      '"2" 단일 입력 → 최소 소수 2 포함, 1 반환',
      '"0000000" 전원 0 입력 → 0만 생성되므로 0 반환(중복 가지치기 없으면 5,040번 이상 헛돎)',
      '"1122337" 중복 다수 입력 → 정렬 기반 동일 depth 중복 스킵 적용 시 탐색 노드 수 대폭 감소',
    ],
    examples: [
      {
        label: "예시 1 (선행 0)",
        input: 'numbers = "011"',
        output: "2",
        note: "011과 11은 같은 정수 11로 중복 제거",
      },
      {
        label: "예시 2 (전원 0, N=7)",
        input: 'numbers = "0000000"',
        output: "0",
        note: "깊이별 중복 가지치기 유무에 따라 탐색 횟수 차이가 극명함",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-str-dfs",
      stepLabel: "Approach 1 · Baseline",
      title: "문자열 누적 순열 DFS + Set + O(√M) 판별",
      verdict: "baseline",
      timeComplexity: "O(N! · √(10^N))",
      spaceComplexity: "O(N!)",
      summary:
        "visited 배열로 모든 위치의 문자를 순열로 이어 붙이며 매번 문자열 연결 및 Integer.parseInt를 수행하고, Set에 담은 뒤 √M 나눗셈으로 소수를 셉니다.",
      interviewScript:
        "N이 최대 7이므로 모든 부분 순열을 만들어도 13,699개 이하입니다. 먼저 직관적으로 문자열을 이어 붙여 Set<Integer>에 넣고 √M으로 소수를 세겠습니다. 다만 매 재귀마다 String 객체가 생성되고 같은 숫자가 반복될 때 중복 분기를 그대로 타는 비효율이 있어 정수 누적과 정렬 가지치기로 개선하겠습니다.",
      pros: [
        "구현이 단순하고 이해하기 쉬움",
        "N ≤ 7에서는 문자열 방식도 수십 ms 내 통과",
      ],
      cons: [
        "재귀 깊이마다 새 String 할당 및 int 파싱 오버헤드 발생",
        "\"0000000\"처럼 중복 숫자가 많을 때 동일 재귀 트리를 수천 번 중복 방문",
      ],
      snippetLang: "java",
      snippetCode: `void dfs(String numbers, String cur, boolean[] used, Set<Integer> cands) {
    if (!cur.isEmpty()) cands.add(Integer.parseInt(cur));
    for (int i = 0; i < numbers.length(); i++) {
        if (!used[i]) {
            used[i] = true;
            dfs(numbers, cur + numbers.charAt(i), used, cands);
            used[i] = false;
        }
    }
}`,
    },
    {
      id: "approach-2-int-pruned",
      stepLabel: "Approach 2 · 최적 풀이",
      title: "정렬 기반 중복 가지치기 + 정수 누적 DFS + 6k±1 소수 판별",
      verdict: "optimal",
      timeComplexity: "O(P_unique · √M)",
      spaceComplexity: "O(P_unique + N)",
      summary:
        "숫자 배열을 정렬한 뒤 동일 재귀 깊이에서 직전에 사용한 숫자와 같으면 건너뛰어 중복 순열 트리를 원천 차단하고, 문자열 대신 `cur * 10 + d` 정수 연산으로 후보를 생성합니다.",
      interviewScript:
        "두 가지를 최적화하겠습니다. 첫째, 문자열 연결 대신 `cur * 10 + digit` 정수 누적과 `depth == 0 && digit == 0`을 자연스럽게 처리해 객체 할당을 없앱니다. 둘째, 입력 숫자를 미리 정렬하고 같은 depth에서 직전 선택 값 `prev`와 같은 숫자를 스킵하면 중복 문자가 많을 때 탐색 횟수를 극적으로 줄일 수 있습니다. 소수 판별은 6k±1 패턴으로 √M까지만 확인합니다.",
      pros: [
        "중복 숫자 입력(\"1122337\")에서 실측 Java 4.80배, Python 2.02배 빠른 탐색",
        "문자열 생성·파싱 GC 오버헤드 제로",
        "10⁷ 크기 에라토스테네스의 체 메모리 할당 없이 O(1) 작업 메모리로 소수 판별",
      ],
      cons: [
        "정렬 및 동일 depth `prev` 체크 불변식을 정확히 작성해야 함",
      ],
      snippetLang: "java",
      snippetCode: `void dfs(int[] digits, int cur, int depth, boolean[] used, Set<Integer> cands) {
    if (depth > 0) cands.add(cur);
    int prev = -1;
    for (int i = 0; i < digits.length; i++) {
        if (used[i] || digits[i] == prev) continue;
        prev = digits[i];
        used[i] = true;
        dfs(digits, cur * 10 + digits[i], depth + 1, used, cands);
        used[i] = false;
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-int-pruned",
      language: "java",
      approachId: "approach-2-int-pruned",
      label: "Approach 2 · 정수 가지치기 DFS + 6k±1 (권장)",
      complexity: "O(P_unique · √M) time / O(P_unique) space",
      notes: "1234567 최악 케이스 1.6283 ms, 1122337 중복 케이스 0.1545 ms를 기록했습니다. d*d 오버플로를 막기 위해 (long) d * d <= n을 사용합니다.",
      code: `import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

public class Solution {
    public int solve(String numbers) {
        int n = numbers.length();
        int[] digits = new int[n];
        for (int i = 0; i < n; i++) {
            digits[i] = numbers.charAt(i) - '0';
        }
        Arrays.sort(digits);

        boolean[] used = new boolean[n];
        Set<Integer> cands = new HashSet<>();
        dfs(digits, 0, 0, used, cands);

        int count = 0;
        for (int v : cands) {
            if (isPrime(v)) count++;
        }
        return count;
    }

    private void dfs(int[] digits, int cur, int depth, boolean[] used, Set<Integer> cands) {
        if (depth > 0) cands.add(cur);
        int prev = -1;
        for (int i = 0; i < digits.length; i++) {
            if (used[i] || digits[i] == prev) continue;
            prev = digits[i];
            used[i] = true;
            dfs(digits, cur * 10 + digits[i], depth + 1, used, cands);
            used[i] = false;
        }
    }

    private boolean isPrime(int n) {
        if (n < 2) return false;
        if (n == 2 || n == 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (int d = 5; (long) d * d <= n; d += 6) {
            if (n % d == 0 || n % (d + 2) == 0) return false;
        }
        return true;
    }
}`,
    },
    {
      id: "python-int-pruned",
      language: "python",
      approachId: "approach-2-int-pruned",
      label: "Approach 2 · 정수 가지치기 DFS + 6k±1 (권장)",
      complexity: "O(P_unique · √M) time / O(P_unique) space",
      notes: "문자열 슬라이싱·결합 없이 정수 누적으로 후보 집합을 생성해 중복 입력 시 4.6596 ms에 완료됩니다.",
      code: `def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n == 2 or n == 3:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    d = 5
    while d * d <= n:
        if n % d == 0 or n % (d + 2) == 0:
            return False
        d += 6
    return True


def solve(numbers: str) -> int:
    digits = sorted(int(c) for c in numbers)
    n = len(digits)
    used = [False] * n
    candidates: set[int] = set()

    def dfs(cur: int, depth: int) -> None:
        if depth > 0:
            candidates.add(cur)
        prev = -1
        for i in range(n):
            if used[i] or digits[i] == prev:
                continue
            prev = digits[i]
            used[i] = True
            dfs(cur * 10 + digits[i], depth + 1)
            used[i] = False

    dfs(0, 0)
    return sum(1 for x in candidates if is_prime(x))`,
    },
  ],
  dryRun: {
    title: '중복·선행 0 포함 케이스("011") 가지치기 DFS 추적 (Dry-Run)',
    inputDescription: 'numbers = "011" (정렬 후 digits = [0, 1, 1])',
    expectedOutput: "2",
    steps: [
      {
        step: 1,
        phase: "depth=0, i=0 (0)",
        action: "cur = 0, used=[T, F, F]",
        state: "cands = {0}",
        note: "0 선택 후 하위 탐색 진행",
      },
      {
        step: 2,
        phase: "depth=1, i=1 (1)",
        action: "cur = 0*10 + 1 = 1",
        state: "cands = {0, 1}",
        note: "앞자리 0이 정수 누적에서 자연스럽게 제거됨",
      },
      {
        step: 3,
        phase: "depth=2, i=2 (1)",
        action: "cur = 1*10 + 1 = 11",
        state: "cands = {0, 1, 11}",
        note: "소수 11 후보 추가 후 백트래킹(depth=1에서 두 번째 '1'은 prev==1로 스킵!)",
      },
      {
        step: 4,
        phase: "depth=0, i=1 (1)",
        action: "cur = 1 → 분기 10, 11, 101, 110 생성",
        state: "cands = {0, 1, 10, 11, 101, 110}",
        note: "depth=0의 i=2('1')도 prev==1이므로 가지치기 스킵!",
      },
      {
        step: 5,
        phase: "소수 판별",
        action: "isPrime over {0, 1, 10, 11, 101, 110}",
        state: "primes = {11, 101} → count = 2",
        note: "단 6개 고유 숫자만 검증해 정답 2 반환",
      },
    ],
    resultSummary: "정렬 가지치기로 중복 1에 의한 불필요한 하위 트리 전체를 건너뛰고 2를 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 7,
      nCompletion: 13699,
      nameLength: 7,
      uniqueNames: 1336,
      duplicateEntries: 317,
      missingName: "1336 primes",
      description:
        '최대 길이 N=7 최악 케이스 2종("1234567" 고유 순열 13,699건/소수 1,336개, "1122337" 중복 다수/소수 317개)에 대해 문자열 DFS와 정수 가지치기 DFS를 각각 10회 반복 측정했습니다.',
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 10,
        testCases: [
          { caseName: "case1_basic", n: 2, expected: "3", status: "PASS", note: '"17" → 7, 17, 71' },
          { caseName: "case2_leading_zero", n: 3, expected: "2", status: "PASS", note: '"011" → 11, 101' },
          { caseName: "case3_single_zero", n: 1, expected: "0", status: "PASS", note: '"0" → 0개' },
          { caseName: "case4_single_prime", n: 1, expected: "1", status: "PASS", note: '"2" → 1개' },
          { caseName: "case5_all_zeros_7", n: 7, expected: "0", status: "PASS", note: '"0000000" → 0개' },
          { caseName: "case6_max_7_distinct", n: 7, expected: "1336", status: "PASS", note: '"1234567" 최대 13,699개 순열' },
          { caseName: "case7_max_7_dups", n: 7, expected: "317", status: "PASS", note: '"1122337" 중복 포함 N=7' },
        ],
        benchmarks: [
          {
            approachKey: "str_dfs_distinct",
            label: 'Baseline · 문자열 DFS ("1234567")',
            complexity: "O(N! · √M)",
            runs: 10,
            meanMs: 2.8901,
            medianMs: 3.0413,
            minMs: 1.9582,
            p95Ms: 4.749,
            maxMs: 4.749,
            ratioVsBest: "1.87x (vs int)",
          },
          {
            approachKey: "int_pruned_distinct",
            label: 'Optimal · 정수 가지치기 ("1234567")',
            complexity: "O(P_unique · √M)",
            runs: 10,
            meanMs: 1.6492,
            medianMs: 1.6283,
            minMs: 1.5594,
            p95Ms: 1.8722,
            maxMs: 1.8722,
            ratioVsBest: "1.00x (distinct 기준)",
          },
          {
            approachKey: "str_dfs_dups",
            label: 'Baseline · 문자열 DFS ("1122337")',
            complexity: "O(N! · √M)",
            runs: 10,
            meanMs: 0.8078,
            medianMs: 0.7418,
            minMs: 0.672,
            p95Ms: 1.2103,
            maxMs: 1.2103,
            ratioVsBest: "4.80x (vs dup int)",
          },
          {
            approachKey: "int_pruned_dups",
            label: 'Optimal · 정수 가지치기 ("1122337")',
            complexity: "O(P_unique · √M)",
            runs: 10,
            meanMs: 0.1602,
            medianMs: 0.1545,
            minMs: 0.1417,
            p95Ms: 0.2038,
            maxMs: 0.2038,
            ratioVsBest: "1.00x (dup 기준)",
          },
        ],
        takeaway: "정수 누적 + 중복 가지치기가 \"1234567\"에서 1.87배, 중복이 있는 \"1122337\"에서 4.80배 더 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 2,
        measuredRuns: 10,
        testCases: [
          { caseName: "case1_basic", n: 2, expected: "3", status: "PASS", note: '"17" → 3' },
          { caseName: "case2_leading_zero", n: 3, expected: "2", status: "PASS", note: '"011" → 2' },
          { caseName: "case3_single_zero", n: 1, expected: "0", status: "PASS", note: '"0" → 0' },
          { caseName: "case4_single_prime", n: 1, expected: "1", status: "PASS", note: '"2" → 1' },
          { caseName: "case5_all_zeros_7", n: 7, expected: "0", status: "PASS", note: '"0000000" → 0' },
          { caseName: "case6_max_7_distinct", n: 7, expected: "1336", status: "PASS", note: '"1234567" 최대 순열' },
          { caseName: "case7_max_7_dups", n: 7, expected: "317", status: "PASS", note: '"1122337" 중복 포함 N=7' },
        ],
        benchmarks: [
          {
            approachKey: "str_dfs_distinct",
            label: 'Baseline · 문자열 DFS ("1234567")',
            complexity: "O(N! · √M)",
            runs: 10,
            meanMs: 34.622,
            medianMs: 33.8574,
            minMs: 29.4264,
            p95Ms: 41.2988,
            maxMs: 41.2988,
            ratioVsBest: "1.11x (vs int)",
          },
          {
            approachKey: "int_pruned_distinct",
            label: 'Optimal · 정수 가지치기 ("1234567")',
            complexity: "O(P_unique · √M)",
            runs: 10,
            meanMs: 30.5693,
            medianMs: 30.4183,
            minMs: 29.1393,
            p95Ms: 32.8319,
            maxMs: 32.8319,
            ratioVsBest: "1.00x (distinct 기준)",
          },
          {
            approachKey: "str_dfs_dups",
            label: 'Baseline · 문자열 DFS ("1122337")',
            complexity: "O(N! · √M)",
            runs: 10,
            meanMs: 9.9243,
            medianMs: 9.4275,
            minMs: 9.2206,
            p95Ms: 12.7295,
            maxMs: 12.7295,
            ratioVsBest: "2.02x (vs dup int)",
          },
          {
            approachKey: "int_pruned_dups",
            label: 'Optimal · 정수 가지치기 ("1122337")',
            complexity: "O(P_unique · √M)",
            runs: 10,
            meanMs: 5.0205,
            medianMs: 4.6596,
            minMs: 4.6074,
            p95Ms: 6.9245,
            maxMs: 6.9245,
            ratioVsBest: "1.00x (dup 기준)",
          },
        ],
        takeaway: "Python에서도 중복 숫자가 포함된 \"1122337\"에서 가지치기가 2.02배 속도를 개선했습니다.",
      },
    ],
    interpretationNotes: [
      "숫자가 모두 다른 최악 케이스(\"1234567\")와 중복이 많은 케이스(\"1122337\")를 분리해 가지치기 효과를 정량 비교했습니다.",
      "정수 가지치기 DFS는 선행 0(`0`으로 시작)을 밟은 뒤 다음 숫자를 붙여도 `0*10 + 1 == 1`이 되며, 만약 `depth == 0`에서 `0` 선택 자체를 막는다면 \"0\" 단일 소수 판별엔 영향이 없지만 주의할 점은 `011`을 만들 때 `0`으로 시작해도 어차피 `11`은 `1`에서 시작하는 경로에서 중복 생성되므로 `depth == 0 && digits[i] == 0`도 스킵이 가능합니다(단, 본 구현은 단순성·안정성을 위해 Set 중복 제거를 병행).",
    ],
  },
  followUps: [
    {
      id: "fu-1-sieve-vs-sqrt",
      title: "에라토스테네스의 체 vs On-demand √M 소수 판별 선택 기준",
      interviewerQuestion:
        "소수 판별에 에라토스테네스의 체를 쓰지 않고 매번 √M 나눗셈을 쓰셨는데, 언제 체가 더 유리하고 언제 지금 방식이 유리한가요?",
      intent: "전처리 비용과 쿼리 횟수(후보 수) 간의 손익분기점을 계산할 수 있는지 평가",
      keyPoints: [
        "에라토스테네스의 체는 maxVal = 10^7까지 O(M log log M) 시간(약 2~3천만 연산)과 ~10 MB 배열 메모리를 선제 지출",
        "이 문제에서 실제 판별할 후보 수 P는 최대 13,699개이며, 절반 이상이 짝수/3배수라 O(1)에 걸러지고 남은 후보만 √M(≤ 3,162) 검사를 수행해 총 연산량이 수십만 회에 불과",
        "따라서 단발성 호출·후보 수 ≪ M인 경우는 √M 판별이, 수십만~수백만 번 쿼리하거나 M ≤ 10^6일 때는 체가 유리",
      ],
      answerScript:
        "이 문제는 최대 숫자가 9,999,999(10^7)에 달하는 반면, 실제 생성되는 고유 후보 수는 많아야 13,699개입니다. 10^7 크기 체를 한 번 구축하면 ~10 MB 메모리와 수천만 번의 배열 마킹이 필요하지만, √M 판별은 짝수·3의 배수를 즉시 거른 뒤 남은 수천 개만 최대 ~500회 루프를 돌므로 단발성 실행에서 메모리와 시간 모두 압도적으로 유리합니다. 반대로 동일 프로세스에서 요청이 수만 번 반복된다면 체를 1회 정적 캐싱해 O(1) 조회로 바꾸겠습니다.",
      tradeoffNote: "참고로 2, 5를 제외한 2자리 이상 숫자는 일의 자리가 짝수/5이면 소수가 될 수 없으므로 DFS 단말 가지치기도 가능합니다.",
    },
    {
      id: "fu-2-duplicate-pruning",
      title: "정렬 가지치기를 쓸 때 `Set`까지 꼭 필요한가?",
      interviewerQuestion:
        "정렬 후 동일 깊이에서 중복 숫자를 건너뛰었는데도 왜 Set을 유지하셨나요? Set 없이 카운트만 세면 안 되나요?",
      intent: "선행 0(\"011\" vs \"11\")으로 인한 서로 다른 경로의 동일 정수 생성을 인지하는지 점검",
      keyPoints: [
        "같은 길이 순열의 중복은 정렬+prev 스킵으로 제거되지만, '0'으로 시작하는 경로(\"011\" → 11)와 '1'로 시작하는 경로(\"11\" → 11)는 길이가 달라 서로 다른 depth 경로에서 같은 정수를 만듦",
        "Set 없이 카운트하려면 `depth == 0 && digits[i] == 0`을 반드시 금지해야 함(0 자체가 소수가 아니므로 앞자리 0 분기를 완전히 끊어도 무방!)",
      ],
      answerScript:
        "좋은 지적입니다. 정렬과 동일 깊이 스킵만으로는 `0→1→1` 경로와 `1→1` 경로가 둘 다 정수 11을 만들어 냅니다. 만약 Set을 완전히 제거하고 싶다면 0은 소수가 아니므로 `depth == 0 && digits[i] == 0`일 때 아예 시작 자체를 금지하면 됩니다. 그러면 모든 생성 정수가 선행 0 없는 정규 표현이 되어 정렬 가지치기와 결합 시 Set 없이도 100% 중복 없는 카운트가 가능합니다.",
      tradeoffNote: "Set을 제거하면 메모리 사용량까지 O(N)으로 줄일 수 있는 아주 깔끔한 개선 포인트입니다.",
    },
    {
      id: "fu-3-larger-n-digits",
      title: "문자열 길이 N이 7에서 12로 늘어난다면 어떤 최적화가 필요한가요?",
      interviewerQuestion:
        "종이 조각이 최대 12장(`12! ≈ 4.79 × 10^8`)으로 늘어나면 단순 순열 탐색은 시간 초과가 납니다. 어떻게 탐색 공간을 줄이겠습니까?",
      intent: "조합 기반 탐색 전환 및 마지막 자리 수(1,3,7,9) 가지치기 적용",
      keyPoints: [
        "2와 5를 제외한 모든 두 자리 이상 소수는 끝자리가 반드시 홀수 `{1, 3, 7, 9}` 중 하나이고, 각 자릿수 합이 3의 배수가 아니어야 함",
        "재귀 마지막 자리 후보가 짝수(0, 2, 4, 6, 8)나 5일 때 두 자리 이상 소수가 절대 될 수 없으므로 말단 판별 호출 자체를 스킵",
        "N=12에서는 10^12 - 1까지 √M 판별도 부담되므로 결정론적 Miller-Rabin 소수 판별(64비트 정수 기준 base 7개)로 O(k log³ M)에 처리",
      ],
      answerScript:
        "N=12에서는 모든 순열이 `12! × e`에 달하므로 두 가지를 결합하겠습니다. 첫째, 2 이상 길이의 수는 끝자리가 `{1, 3, 7, 9}`일 때만 소수 후보이므로 마지막 자리가 짝수나 5이면 소수 판별을 즉시 생략하고, 남은 숫자들의 자릿수 합이 3의 배수인 조합(단 3 자체 제외)은 아예 순열을 생성하지 않습니다. 둘째, 수가 10^12까지 커지므로 √M 나눗셈 대신 64비트 결정론적 Miller-Rabin 소수 판별로 판정 속도를 크게 높이겠습니다.",
      tradeoffNote: "자릿수 합이 3의 배수인지 여부는 순서와 무관하므로 DFS 진입 전 조합 단계에서 미리 가지치기할 수 있습니다.",
    },
  ],
};
