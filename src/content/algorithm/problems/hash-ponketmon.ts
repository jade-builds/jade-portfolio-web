import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "hash-ponketmon",
  categoryId: "hash",
  title: "폰켓몬",
  level: 1,
  programmersId: "1845",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/1845",
  updatedAt: "2026-12-22",
  estimatedMinutes: 15,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "조합(Combination)을 전부 열거하려는 함정을 피하고, 문제의 본질을 '고유 원소 집합 크기 vs 선택 정원(N/2)'의 카디널리티 상한 문제로 환원해 O(N)에 풀어내는 사고 전환을 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "2 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "4 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "4 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "3 min" },
    ],
    complexityEvolution: "O(C(N, N/2)) → O(N log N) → O(N)",
    keyPattern: "HashSet 카디널리티 + 상한 클램핑 (min(|Set|, N/2))",
  },
  spec: {
    problemStatement: [
      "연구실에 총 N마리의 개체가 보관되어 있으며, 각 개체의 종류를 식별하는 양의 정수 번호가 배열 nums에 담겨 있습니다. 전체 개체 수 N은 항상 짝수입니다.",
      "이 중에서 정확히 N/2마리를 선택해 데려가려 할 때, 서로 다른 종류 번호의 개수가 최대 몇 종류가 되도록 고를 수 있는지 구해야 합니다.",
      "핵심 통찰은 어떤 구체적인 조합을 고르느냐가 아니라 '전체 고유 종류 수 U'와 '선택 정원 N/2'의 대소 관계입니다. U가 N/2보다 크거나 같다면 서로 다른 종류만 N/2개 뽑을 수 있으므로 답은 N/2이고, U가 N/2보다 작다면 아무리 잘 골라도 U종류를 넘길 수 없으므로 답은 U가 됩니다.",
    ],
    sampleCases: [
      {
        input: "nums = [3, 1, 2, 3]",
        output: "2",
        explanation:
          "전체 4마리(N/2 = 2) 중 고유 종류는 {1, 2, 3}으로 3종류입니다. 최대 선택 정원이 2마리이므로 2종류까지 선택할 수 있습니다.",
      },
      {
        input: "nums = [3, 3, 3, 2, 2, 4]",
        output: "3",
        explanation:
          "전체 6마리(N/2 = 3) 중 고유 종류는 {2, 3, 4}로 3종류이므로, 각 종류에서 1마리씩 고르면 최대 3종류입니다.",
      },
      {
        input: "nums = [3, 3, 3, 2, 2, 2]",
        output: "2",
        explanation:
          "전체 6마리(N/2 = 3)를 뽑아야 하지만 고유 종류가 {2, 3} 2종류뿐이므로 최대 2종류만 선택 가능합니다.",
      },
    ],
    summary:
      "짝수 길이 N의 정수 ID 배열에서 N/2개를 고를 때 확보할 수 있는 서로 다른 ID의 최댓값을 반환하는 문제입니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    signature: {
      java: "int solution(int[] nums)",
      python: "def solution(nums: list[int]) -> int:",
    },
    inputOutput: {
      input: ["nums: 각 개체의 종류 번호가 담긴 1차원 정수 배열 (길이 N은 짝수)"],
      output: "N/2마리를 선택했을 때 가질 수 있는 서로 다른 종류 번호의 최댓값 (int)",
    },
    constraints: [
      {
        label: "배열 길이 N",
        value: "1 ≤ N ≤ 10,000 (항상 짝수)",
        implication: "조합 완전탐색 C(10000, 5000)은 불가능하지만 O(N log N)과 O(N) 모두 밀리초 미만 통과 가능",
      },
      {
        label: "종류 번호 범위",
        value: "1 ≤ nums[i] ≤ 200,000 (자연수)",
        implication: "HashSet 외에 값 범위가 작아 boolean[200001] 비트셋/배열 직접 인덱싱도 가능",
      },
      {
        label: "선택 정원",
        value: "항상 N / 2 (짝수 보장)",
        implication: "홀수 나눗셈 버림/올림 분기 없이 N / 2 정수로 정확히 상한 계산",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 복잡도 상한: O(N)",
      rationale: [
        "N = 10,000에서 N/2개를 실제로 뽑는 조합 백트래킹은 지수 폭발로 즉시 시간 초과됩니다.",
        "정렬 후 인접 중복 제거는 O(N log N)으로 충분히 통과하지만, 입력 배열을 복제/변경하지 않으려면 추가 공간이 듭니다.",
        "HashSet에 삽입하면서 집합 크기가 N/2에 도달하는 즉시 early return하면 최선 Ω(N/2), 최악 O(N)으로 최적입니다.",
      ],
    },
    edgeCases: [
      "N = 2 최소 입력: [7, 7] → 고유 1종류, N/2 = 1 → 결과 1",
      "모든 원소가 동일한 경우: [5, 5, 5, 5, 5, 5] → 고유 1종류 < N/2(3) → 결과 1",
      "모든 원소가 서로 다른 경우: [1, 2, 3, 4, 5, 6] → 고유 6 > N/2(3) → 조기 종료로 3 반환",
      "원본 배열 불변성: 정렬 접근 시 nums를 직접 정렬하면 호출자 배열이 변형됨",
    ],
    examples: [
      {
        label: "예시 1 (고유 수 > N/2)",
        input: "nums = [3, 1, 2, 3]",
        output: "2",
        note: "N/2 상한에 걸리는 일반 케이스",
      },
      {
        label: "예시 2 (고유 수 < N/2)",
        input: "nums = [3, 3, 3, 2, 2, 2]",
        output: "2",
        note: "고유 집합 크기 자체가 답이 되는 케이스",
      },
      {
        label: "예시 3 (최소 경계 N=2)",
        input: "nums = [7, 7]",
        output: "1",
        note: "최소 짝수 길이 경계",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-combination",
      stepLabel: "Approach 1 · Baseline",
      title: "조합(DFS) 열거 후 Set 크기 최댓값 탐색",
      verdict: "baseline",
      timeComplexity: "O(C(N, N/2) · N)",
      spaceComplexity: "O(N)",
      summary:
        "N개 중 N/2개를 고르는 모든 조합을 재귀로 생성하고 각 조합의 고유 종류 수를 세어 최댓값을 갱신합니다. 문제 문장을 그대로 옮긴 기준선이지만 조합 폭발로 실전 사용이 불가능합니다.",
      interviewScript:
        "가장 단순하게 문제 문장을 그대로 옮기면 N개에서 N/2개를 뽑는 모든 조합을 DFS로 생성해 각각의 고유 종류 수를 세는 방법이 있습니다. 하지만 N=10,000일 때 조합의 수가 천문학적으로 폭발합니다. 여기서 우리가 필요한 건 실제 조합 구성이 아니라 개수 상한뿐이므로, 전체 고유 종류 수 U와 N/2의 최솟값만 구하면 된다는 점으로 환원하겠습니다.",
      pros: [
        "문제 설명을 수학적 환원 없이 1:1로 그대로 구현해 검증용 작은 입력 기준선으로 활용 가능",
      ],
      cons: [
        "N ≥ 30만 되어도 조합 수 폭발로 시간 초과 확정",
        "불필요한 상태 복원/배열 탐색 비용 발생",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline 사고 전개용 (N <= 20 소규모 검증 전용)
void dfs(int idx, int picked, Set<Integer> chosen, int[] nums) {
    if (picked == nums.length / 2) {
        best = Math.max(best, chosen.size());
        return;
    }
    // ... 조합 분기 시 지수 폭발 C(N, N/2)
}`,
    },
    {
      id: "approach-2-sort",
      stepLabel: "Approach 2 · 1차 개선",
      title: "정렬 후 인접 원소 비교로 고유 개수 집계",
      verdict: "improved",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N) (방어적 복사 시) / O(1) (in-place)",
      summary:
        "배열을 정렬하면 같은 종류 번호가 연속 구간으로 모입니다. 인접 원소가 달라질 때마다 unique 카운터를 1씩 증가시켜 min(unique, N/2)를 반환합니다.",
      interviewScript:
        "해시 테이블 없이 메모리를 아껴야 한다면 배열을 정렬한 뒤 인접 원소가 바뀔 때마다 고유 종류 수를 카운트해 O(N log N)에 구할 수 있습니다. 다만 원본 배열을 보호하려면 복사본을 만들어야 해서 결국 O(N) 공간이 들고, 시간도 O(N log N)이 걸리므로 HashSet으로 O(N)까지 줄여보겠습니다.",
      pros: [
        "Integer 박싱이나 해시 버킷 할당 없이 원시 int[] Dual-Pivot Quicksort로 처리 가능",
        "원본 변형이 허용되면 추가 힙 할당 거의 없이 O(1) 보조 공간으로 동작",
      ],
      cons: [
        "O(N log N) 시간으로 이론적 하한 Ω(N)보다 느림",
        "조기 종료(early exit)를 적용하기 어려움",
      ],
      snippetLang: "java",
      snippetCode: `int[] copy = nums.clone();
Arrays.sort(copy);
int unique = 1;
for (int i = 1; i < copy.length; i++) {
    if (copy[i] != copy[i - 1]) unique++;
}
return Math.min(unique, copy.length / 2);`,
    },
    {
      id: "approach-3-hashset",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "HashSet 조기 종료 (Early Exit)",
      verdict: "optimal",
      timeComplexity: "O(N) 평균",
      spaceComplexity: "O(min(U, N/2))",
      summary:
        "HashSet에 원소를 순차 삽입하다 집합 크기가 N/2에 도달하는 순간 더 이상 볼 필요 없이 즉시 N/2를 반환합니다. 루프가 끝까지 돌더라도 전체 고유 크기 |Set| ≤ N/2가 정답이 됩니다.",
      interviewScript:
        "최적 풀이는 HashSet을 이용해 중복을 제거하되, 집합 크기가 N/2에 도달하면 어차피 최댓값이 N/2로 고정되므로 즉시 조기 종료하는 방식입니다. Java에서는 (int)(nums.length / 0.75f) + 1 또는 (int)(limit / 0.75f) + 1로 초기 용량을 잡아 리해싱을 막고, Python에서는 set(nums) C-레벨 빌드가 워낙 빨라 데이터 크기에 따라 min(len(set(nums)), len(nums)//2)가 가장 빠를 수 있다는 점까지 인지하고 구현하겠습니다.",
      pros: [
        "평균 O(N) 시간에 동작하며, 다양한 종류가 앞쪽에 많을수록 N/2 이전 조기 종료 가능",
        "원본 배열을 전혀 변형하지 않는 순수 함수",
      ],
      cons: [
        "Java HashSet<Integer>는 int → Integer 오토박싱 오버헤드가 발생함(N=10,000에서는 0.16ms 수준으로 무시 가능)",
      ],
      snippetLang: "java",
      snippetCode: `int limit = nums.length / 2;
Set<Integer> seen = new HashSet<>((int) (nums.length / 0.75f) + 1);
for (int x : nums) {
    seen.add(x);
    if (seen.size() == limit) return limit;
}
return seen.size();`,
    },
  ],
  implementations: [
    {
      id: "java-hashset",
      language: "java",
      approachId: "approach-3-hashset",
      label: "Approach 3 · HashSet + Early Exit (권장)",
      complexity: "평균 O(N) time / O(N) space",
      notes:
        "초기 용량을 선할당해 리해싱을 방지하고, seen.size() == N/2 도달 시 즉시 반환합니다. VerifyBatch1.java에서 기본·경계·10,000건 테스트를 모두 통과했습니다.",
      code: `import java.util.HashSet;
import java.util.Set;

public class Solution {
    public int solution(int[] nums) {
        int limit = nums.length / 2;
        Set<Integer> seen = new HashSet<>((int) (nums.length / 0.75f) + 1);
        for (int x : nums) {
            seen.add(x);
            if (seen.size() == limit) {
                return limit;
            }
        }
        return seen.size();
    }
}`,
    },
    {
      id: "java-sort",
      language: "java",
      approachId: "approach-2-sort",
      label: "Approach 2 · Arrays.sort (박싱 회피)",
      complexity: "O(N log N) time / O(N) copy",
      notes:
        "원시 배열 정렬은 오토박싱이 없어 N=10,000 규모에서 Java JIT 상 HashSet과 대등하거나 미세하게 빠른 0.14ms를 기록했습니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int solution(int[] nums) {
        int[] copy = nums.clone();
        Arrays.sort(copy);
        int unique = 1;
        for (int i = 1; i < copy.length; i++) {
            if (copy[i] != copy[i - 1]) {
                unique++;
            }
        }
        return Math.min(unique, copy.length / 2);
    }
}`,
    },
    {
      id: "python-set",
      language: "python",
      approachId: "approach-3-hashset",
      label: "Approach 3 · set() 내장 생성자 (권장)",
      complexity: "평균 O(N) time / O(N) space",
      notes:
        "CPython의 C-레벨 set(nums) 빌드는 파이썬 루프 조기 종료보다 실측상 약 3.18배(0.12ms vs 0.39ms) 빠릅니다. verify_batch1.py 검증 코드입니다.",
      code: `def solution(nums: list[int]) -> int:
    return min(len(set(nums)), len(nums) // 2)`,
    },
    {
      id: "python-set-early",
      language: "python",
      approachId: "approach-3-hashset",
      label: "Approach 3 · 조기 종료 루프 (대용량 스트림형)",
      complexity: "평균 O(N) time / O(N/2) space",
      notes:
        "입력 크기가 수백만 이상이거나 스트림 입력이라 전체 set을 한 번에 만들기 부담스러울 때 N/2 상한 도달 즉시 중단하는 형태입니다.",
      code: `def solution_early(nums: list[int]) -> int:
    limit = len(nums) // 2
    seen: set[int] = set()
    for x in nums:
        seen.add(x)
        if len(seen) == limit:
            return limit
    return len(seen)`,
    },
  ],
  dryRun: {
    title: "HashSet Early-Exit 상태 추적 (Dry-Run)",
    inputDescription: "nums = [3, 1, 2, 3]  (N = 4, limit = N/2 = 2)",
    expectedOutput: "2",
    steps: [
      {
        step: 1,
        phase: "초기화",
        action: "limit = 4 / 2 = 2",
        state: "seen = {}, limit = 2",
        note: "최대 선택 가능 마릿수 산출",
      },
      {
        step: 2,
        phase: "원소 삽입",
        action: "x = 3 → seen.add(3)",
        state: "seen = {3} (size = 1)",
        note: "size < 2 이므로 계속 진행",
      },
      {
        step: 3,
        phase: "원소 삽입 & 조기 종료",
        action: "x = 1 → seen.add(1)",
        state: "seen = {3, 1} (size = 2 == limit)",
        note: "limit(2)에 도달했으므로 남은 원소(2, 3)를 보지 않고 즉시 2 반환",
      },
    ],
    resultSummary:
      "전체 4개 원소 중 앞의 2개만 확인하고 상한 N/2=2에 도달해 즉시 2를 반환했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 10000,
      nCompletion: 5000,
      nameLength: 6,
      uniqueNames: 4000,
      duplicateEntries: 6000,
      missingName: "4000",
      description:
        "최대 제약 N=10,000(선택 정원 N/2=5,000), 고유 종류 4,000개(최대 번호 6자리 이하 정수 1~4000) + 중복 6,000건으로 구성해 Early Exit에 걸리지 않고 전수 스캔하는 최악 조건(정답 4000)으로 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 4, expected: "2", status: "PASS", note: "고유 3 > N/2(2)" },
          { caseName: "case2_basic", n: 6, expected: "3", status: "PASS", note: "고유 3 == N/2(3)" },
          { caseName: "case3_basic", n: 6, expected: "2", status: "PASS", note: "고유 2 < N/2(3)" },
          { caseName: "case4_min_n2", n: 2, expected: "1", status: "PASS", note: "최소 경계 N=2, 전원 동일" },
          { caseName: "case6_max_10k", n: 10000, expected: "4000", status: "PASS", note: "N=10,000 전수 스캔 최악 조건" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_arrays_sort",
            label: "Approach 2 · Arrays.sort (clone)",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 0.1775,
            medianMs: 0.1387,
            minMs: 0.1138,
            p95Ms: 0.3979,
            maxMs: 0.4942,
            ratioVsBest: "1.00x (원시 정렬)",
          },
          {
            approachKey: "approach3_hashset",
            label: "Approach 3 · HashSet<Integer>",
            complexity: "O(N) 평균",
            runs: 20,
            meanMs: 0.1961,
            medianMs: 0.1576,
            minMs: 0.1323,
            p95Ms: 0.2268,
            maxMs: 1.0462,
            ratioVsBest: "1.14x (오토박싱 영향)",
          },
        ],
        takeaway:
          "N=10,000 규모에서는 두 방식 모두 0.15 ms 내외로 극도로 빠릅니다. Java는 Integer 박싱 비용 때문에 원시 int[] Arrays.sort(0.1387 ms)가 HashSet(0.1576 ms)과 비슷하지만, N이 커질수록 O(N) HashSet과 조기 종료가 유리합니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 4, expected: "2", status: "PASS", note: "고유 3 > N/2(2)" },
          { caseName: "case2_basic", n: 6, expected: "3", status: "PASS", note: "고유 3 == N/2(3)" },
          { caseName: "case3_basic", n: 6, expected: "2", status: "PASS", note: "고유 2 < N/2(3)" },
          { caseName: "case4_min_n2", n: 2, expected: "1", status: "PASS", note: "최소 경계 N=2, 전원 동일" },
          { caseName: "case5_all_unique_n6", n: 6, expected: "3", status: "PASS", note: "전원 고유 원소" },
          { caseName: "case6_max_10k", n: 10000, expected: "4000", status: "PASS", note: "N=10,000 전수 스캔 최악 조건" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort",
            label: "Approach 2 · sorted + 인접 비교",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 0.542,
            medianMs: 0.4218,
            minMs: 0.4084,
            p95Ms: 1.0038,
            maxMs: 1.0935,
            ratioVsBest: "3.41x",
          },
          {
            approachKey: "approach3_set_early",
            label: "Approach 3 · set 루프 + Early Exit",
            complexity: "O(N) 평균",
            runs: 20,
            meanMs: 0.3983,
            medianMs: 0.3934,
            minMs: 0.3919,
            p95Ms: 0.4203,
            maxMs: 0.4226,
            ratioVsBest: "3.18x",
          },
          {
            approachKey: "approach3_set_builtin",
            label: "Approach 3 · min(len(set(nums)), N//2)",
            complexity: "O(N) 평균",
            runs: 20,
            meanMs: 0.1453,
            medianMs: 0.1238,
            minMs: 0.123,
            p95Ms: 0.3079,
            maxMs: 0.3257,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서는 C로 구현된 내장 set(nums) 한 줄(0.1238 ms)이 바이트코드 루프 조기 종료(0.3934 ms)보다 약 3.18배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Java와 Python 모두 VerifyBatch1.java / verify_batch1.py에서 N=10,000, 고유 4,000종 데이터로 20회 실측했습니다.",
      "Java에서 HashSet<Integer>는 박싱 객체(Integer) 생성 비용 때문에 N=10,000에서는 원시 배열 정렬과 대등하지만, p95(0.2268 ms vs 0.3979 ms) 안정성은 HashSet이 더 좋습니다.",
      "Python의 Early Exit 루프는 고유 종류가 N/2를 크게 초과하는 데이터(예: 앞쪽 N/2개가 전부 고유)에서는 전체 set(nums)보다 적은 원소를 순회할 수 있습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-unboxing",
      title: "Java에서 Integer 오토박싱을 없애는 메모리/속도 최적화",
      interviewerQuestion:
        "종류 번호가 최대 200,000 이하 자연수로 제한되어 있다면, HashSet<Integer>의 박싱 오버헤드를 없애고 더 빠르게 만들 수 있나요?",
      intent: "값 도메인 제약을 읽어 비트셋/직접 인덱싱 배열(Direct-Address Table)로 전환할 수 있는지 확인",
      keyPoints: [
        "1 ≤ nums[i] ≤ 200,000 이므로 boolean[200_001] 또는 BitSet(약 25KB)으로 O(1) 최악 시간 보장 및 박싱 0건 달성",
        "반대로 종류 번호 상한이 10^9처럼 커지면 boolean[] 할당 불가(OOM) → HashSet 또는 원시 해시셋(open addressing int[])이 필요",
      ],
      answerScript:
        "종류 번호 상한이 200,000으로 고정되어 있다면 HashSet<Integer> 대신 boolean[200_001] 또는 BitSet을 사용해 Integer 오토박싱과 해시 버킷 할당을 완전히 없앨 수 있습니다. BitSet 기준 약 25KB 고정 메모리로 최악에도 O(1) 조회가 보장됩니다. 다만 번호 범위가 32비트 정수 전체로 확장되면 배열 할당이 불가능해지므로 그때는 HashSet이나 open-addressing 기반 원시 int 셋으로 되돌아가야 합니다.",
      tradeoffNote: "작은 N(예: N=100)에서는 boolean[200_001] 초기화 비용(200KB memset)이 오히려 HashSet보다 느릴 수 있어, N과 값 도메인 크기를 함께 보고 선택해야 합니다.",
    },
    {
      id: "fu-2-general-k",
      title: "N/2마리가 아니라 임의의 K마리를 뽑아야 하고, 특정 종류별 최대 보유 제한이 추가된다면?",
      interviewerQuestion:
        "각 종류마다 최대 M마리까지만 가져갈 수 있거나, N/2 대신 임의의 K마리를 뽑아야 한다면 공식이 어떻게 달라지나요?",
      intent: "단순 공식 암기가 아니라 조건 일반화 능력(탐욕/빈도 상한 클램핑) 검증",
      keyPoints: [
        "단순 K마리 선택이면 min(|Set|, K)로 즉시 일반화 (단 K > N 불가 체크)",
        "종류별 최대 M마리 제한이 있고 K마리를 고를 수 있는 최대 종류 수는 여전히 min(|Set|, K)로 동일(각 종류에서 1마리씩만 뽑는 게 종류 수 극대화 전략이므로)",
        "반대로 '최소 M마리 이상 같은 종류를 뽑아야 한다' 같은 제약이 추가되면 빈도 Map(HashMap)과 정렬/그리디가 필요",
      ],
      answerScript:
        "임의의 K마리를 고르는 경우에도 서로 다른 종류를 최대로 만들려면 각 종류에서 1마리씩 먼저 고르는 것이 항상 최적이므로 답은 min(고유 종류 수, K)로 동일합니다. 반면 '가져가는 종류는 최소 2마리 이상씩 짝을 맞춰야 한다'처럼 빈도 조건이 붙으면 Set만으로는 부족하고 HashMap으로 종류별 빈도를 센 뒤 짝수 개수가 충분한 종류만 추려야 합니다.",
      tradeoffNote: "질문의 '종류 수 최대화' 목적함수가 바뀌지 않는 한 각 종류의 여분 개수는 불필요하다는 불변식을 짚어주는 것이 핵심입니다.",
    },
    {
      id: "fu-3-streaming-cardinality",
      title: "데이터가 10억 건 스트림으로 들어와 HashSet을 메모리에 둘 수 없다면?",
      interviewerQuestion:
        "전체 폰켓몬이 10억 마리 스트림이고 고유 종류 수도 수억 개라 단일 서버 메모리에 HashSet을 유지할 수 없다면 어떻게 근사 또는 해결할까요?",
      intent: "백엔드 실무의 카디널리티 추정(HyperLogLog) 및 해시 샤딩 시야 평가",
      keyPoints: [
        "정확한 값이 필요하면 hash(id) % P로 P개 파티션/노드에 샤딩해 각 노드가 담당 키셋의 고유 개수만 계산 후 합산",
        "오차(약 0.8~2%)가 허용되는 대시보드/모니터링 목적이라면 Redis HyperLogLog(PFADD/PFCOUNT)로 약 12KB 고정 메모리에 O(1) 근사 카운팅",
      ],
      answerScript:
        "정확한 고유 종류 수가 반드시 필요하다면 ID를 해시 파티셔닝해 여러 워커의 로컬 Set이나 외부 스토리지로 분산 집계한 뒤 각 파티션의 고유 크기를 합산합니다. 만약 약 1% 내외 오차가 허용되는 실시간 지표라면 Redis HyperLogLog를 도입해 단 12KB 고정 메모리만으로 수억 건의 고유 카디널리티 U를 추정한 뒤 min(U_est, N/2)를 계산하겠습니다.",
      tradeoffNote: "HyperLogLog는 N/2가 매우 작고 고유 수가 비슷한 경계에서는 오차 영향이 있을 수 있으므로, 실제로는 N/2 도달 전까지만 정확 Set으로 세다가 임계치 초과 시 HLL로 승격하는 하이브리드 패턴도 유용합니다.",
    },
  ],
};
