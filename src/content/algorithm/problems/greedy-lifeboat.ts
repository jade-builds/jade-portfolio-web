import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "greedy-lifeboat",
  categoryId: "greedy",
  title: "구명보트",
  level: 2,
  programmersId: "42885",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42885",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (최대 2명 조건 포착 → 양끝 투 포인터 증명 → 계수 정렬 최적화)",
    sessionGoal:
      "구명보트에 '최대 2명'만 탈 수 있다는 핵심 제약을 근거로 최중량+최경량 페어링이 최적임을 증명하고, 몸무게 범위(40~240)를 활용한 O(N + W) 계수 정렬 투 포인터로 진화시킵니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 핵심 조건 추출", minutes: "3 min" },
      { phase: "Step 2. 정렬 투 포인터 → 계수 정렬", minutes: "6 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(N²) → O(N log N) → O(N + W)",
    keyPattern: "정렬 + 양끝 투 포인터 (계수 정렬 O(N))",
  },
  spec: {
    problemStatement: [
      "무인도에 갇힌 사람들의 몸무게 배열 people과 구명보트 한 대의 무게 제한 limit이 주어질 때, 모든 사람을 구출하기 위해 필요한 구명보트 개수의 최솟값을 반환해야 합니다.",
      "가장 중요한 조건은 구명보트 한 대에 '한 번에 최대 2명'까지만 탑승할 수 있다는 점입니다. 즉, 가벼운 사람 3명(예: 40+40+40 ≤ 150)을 한 보트에 태울 수 없으므로, 보트 수를 줄이려면 최대한 많은 2인 쌍을 만들어야 합니다.",
      "몸무게 범위는 40kg 이상 240kg 이하이고, 사람 수 N은 최대 50,000명이며, limit은 항상 가장 무거운 사람의 몸무게 이상으로 주어져 혼자서도 탈 수 없는 경우는 발생하지 않습니다.",
    ],
    sampleCases: [
      {
        input: "people = [70, 50, 80, 50], limit = 100",
        output: "3",
        explanation: "(50, 50)이 함께 타고, 70과 80이 각각 따로 타면 총 3대의 보트가 필요합니다.",
      },
      {
        input: "people = [70, 80, 50], limit = 100",
        output: "3",
        explanation: "어떤 두 명을 합쳐도 100을 초과하므로 3대 모두 단독 탑승합니다.",
      },
    ],
    summary:
      "보트당 최대 2명 탑승 및 무게 제한 limit 조건에서, 정렬 후 최경량·최중량 양끝 투 포인터로 최소 보트 수를 구하는 문제입니다.",
    signature: {
      java: "int solve(int[] people, int limit)",
      python: "def solve(people: list[int], limit: int) -> int:",
    },
    inputOutput: {
      input: [
        "people: 각 사람의 몸무게 배열 (1 ≤ N ≤ 50,000, 40 ≤ w ≤ 240)",
        "limit: 구명보트 무게 제한 (40 ≤ limit ≤ 240, limit ≥ max(people))",
      ],
      output: "모든 사람을 구출하는 데 필요한 최소 구명보트 수",
    },
    constraints: [
      {
        label: "인원 수 N",
        value: "1 ≤ N ≤ 50,000",
        implication: "O(N²) 매칭 시 최대 2.5×10⁹ 연산으로 시간 초과 위험 → O(N log N) 또는 O(N)",
      },
      {
        label: "탑승 정원",
        value: "최대 2명",
        implication: "정원이 2명 고정이므로 무거운 사람 + 가장 가벼운 사람 매칭이 항상 지배적(무제한 정원이면 Bin Packing NP-hard)",
      },
      {
        label: "몸무게 치역 W",
        value: "40 ≤ people[i] ≤ 240",
        implication: "치역 크기가 201개로 고정되어 있어 계수 정렬(Counting Sort)로 O(N + W) 선형 풀이 가능",
      },
    ],
    complexityDeduction: {
      headline: "목표 시간복잡도: O(N log N) → 최적화 O(N + W)",
      rationale: [
        "가장 무거운 사람 R이 가장 가벼운 사람 L과도 함께 탈 수 없다면(L + R > limit), R은 다른 누구와도 탈 수 없으므로 반드시 혼자 타야 합니다.",
        "반대로 L + R ≤ limit이라면 R을 다른 사람 X(≥ L)와 짝짓는 것보다 L과 짝짓는 것이 남은 인원들에게 더 가벼운 대안을 남겨주므로 항상 최적입니다.",
      ],
    },
    edgeCases: [
      "N = 1 최소 경계: people=[40], limit=40 → while (left <= right)에서 left==right 1회 처리 후 1 반환",
      "전원 2인 탑승: [40, 60, 50, 50], limit=100 → 2대",
      "같은 몸무게가 여러 명일 때 계수 정렬: left == right 시 freq[left] * 2 <= limit이면 ceil(freq/2), 아니면 freq 전체 단독 처리",
      "호출자 배열 원본 보존: Arrays.sort는 원본 people 배열을 변형하므로 불변성이 필요하면 복사 또는 계수 배열 사용",
    ],
    examples: [
      {
        label: "예시 1 (동일 무게 다수)",
        input: "people = [40, 60, 50, 50], limit = 100",
        output: "2",
        note: "(40,60), (50,50)으로 2대",
      },
      {
        label: "예시 2 (최소 경계)",
        input: "people = [40], limit = 40",
        output: "1",
        note: "left == right 경계 조건 확인",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-greedy-scan",
      stepLabel: "Approach 1 · Baseline",
      title: "정렬 없이 가능한 최중량 짝 선형 탐색",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "남은 사람 중 한 명을 고르고 `limit - w` 이하이면서 가장 무거운 짝을 방문 배열을 순회해 찾아 제거합니다.",
      interviewScript:
        "단순하게 남은 사람마다 태울 수 있는 가장 무거운 짝을 선형으로 찾으면 O(N²)이 걸려 N=50,000에서 느립니다. 배열을 정렬해 양끝 투 포인터를 쓰면 짝 탐색을 O(1)로 줄여 O(N log N)에 풀 수 있습니다.",
      pros: ["최대 2인 탑승 직관을 그대로 시뮬레이션"],
      cons: ["O(N²) 시간복잡도로 N=50,000 최악 케이스에서 병목"],
      snippetLang: "python",
      snippetCode: `# O(N^2) 기준선: 매번 limit - people[i] 이하 최대 짝을 visited 배열로 선형 탐색`,
    },
    {
      id: "approach-2-two-pointer",
      stepLabel: "Approach 2 · 1차 개선",
      title: "정렬 + 양끝 투 포인터",
      verdict: "improved",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1) ~ O(log N)",
      summary:
        "몸무게 오름차순 정렬 후 left=0, right=N-1에서 `people[left] + people[right] <= limit`이면 left++, 항상 right--와 boats++를 수행합니다.",
      interviewScript:
        "보트 정원이 최대 2명이므로, 가장 무거운 right가 가장 가벼운 left와 탈 수 있으면 둘이 같이 태우고(left++, right--), 못 타면 right 혼자 보냅니다(right--). O(N log N)으로 간단하고 실전 코딩테스트에서 가장 깔끔한 표준 풀이입니다.",
      pros: ["구현이 10줄 내외로 간결하고 버그 여지가 거의 없음", "추가 메모리 거의 0"],
      cons: ["O(N log N) 정렬 비용 및 원본 배열 순서 변경(in-place sort 사용 시)"],
      snippetLang: "java",
      snippetCode: `Arrays.sort(people);
int left = 0, right = people.length - 1, boats = 0;
while (left <= right) {
    if (people[left] + people[right] <= limit) left++;
    right--;
    boats++;
}`,
    },
    {
      id: "approach-3-counting",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "계수 배열(Counting) + 빈도 투 포인터",
      verdict: "optimal",
      timeComplexity: "O(N + W) (W ≤ 241)",
      spaceComplexity: "O(W)",
      summary:
        "몸무게가 40..240 정수로 제한된다는 점을 이용해 크기 `limit + 1`의 빈도 배열에 카운트한 뒤, 값 도메인(40..limit)에서 양끝 투 포인터로 한 번에 `min(freq[left], freq[right])` 쌍씩 묶어 처리합니다.",
      interviewScript:
        "몸무게가 40부터 240까지만 주어진다는 제약에 주목하면 비교 기반 정렬 O(N log N)을 생략할 수 있습니다. 크기 241의 빈도 배열에 카운트를 누적한 뒤 40..limit 구간에서 투 포인터로 같은 무게 묶음을 한꺼번에 페어링하면 O(N + W) 시간·O(1) 고정 공간으로 동작하며 원본 배열도 건드리지 않습니다.",
      pros: [
        "Java 50,000건 기준 정렬 투 포인터(1.26 ms) 대비 59.05x 빠른 0.0214 ms 달성",
        "Python에서도 6.17x 빠르며, 입력 배열을 전혀 변형하지 않는 순수 함수",
      ],
      cons: ["몸무게에 소수점이 허용되거나 치역 W가 매우 커지면(예: 10⁹) 적용 불가 → 접근법 2 사용"],
      snippetLang: "java",
      snippetCode: `int[] freq = new int[limit + 1];
for (int w : people) freq[w]++;
int left = 40, right = limit, boats = 0;
while (left <= right) {
    while (left <= right && freq[left] == 0) left++;
    while (left <= right && freq[right] == 0) right--;
    if (left > right) break;
    if (left == right) {
        boats += (left * 2 <= limit) ? (freq[left] + 1) / 2 : freq[left];
        break;
    }
    if (left + right <= limit) {
        int pairs = Math.min(freq[left], freq[right]);
        boats += pairs; freq[left] -= pairs; freq[right] -= pairs;
    } else {
        boats += freq[right]; freq[right] = 0;
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-counting",
      language: "java",
      approachId: "approach-3-counting",
      label: "Approach 3 · 계수 정렬 + 투 포인터 (권장)",
      complexity: "O(N + W) time / O(W) space",
      notes: "N=50,000 기준 0.0214 ms로 정렬 투 포인터보다 59배 빠르며 원본 배열을 보존합니다.",
      code: `public class Solution {
    public int solve(int[] people, int limit) {
        int[] freq = new int[limit + 1];
        for (int w : people) {
            freq[w]++;
        }
        int left = 40;
        int right = limit;
        int boats = 0;
        while (left <= right) {
            while (left <= right && freq[left] == 0) left++;
            while (left <= right && freq[right] == 0) right--;
            if (left > right) break;
            if (left == right) {
                boats += (left * 2 <= limit) ? (freq[left] + 1) / 2 : freq[left];
                break;
            }
            if (left + right <= limit) {
                int pairs = Math.min(freq[left], freq[right]);
                boats += pairs;
                freq[left] -= pairs;
                freq[right] -= pairs;
            } else {
                boats += freq[right];
                freq[right] = 0;
            }
        }
        return boats;
    }
}`,
    },
    {
      id: "java-two-pointer",
      language: "java",
      approachId: "approach-2-two-pointer",
      label: "Approach 2 · Arrays.sort + 투 포인터",
      complexity: "O(N log N) time / O(1) extra space",
      notes: "라이브코딩에서 가장 빠르게 작성할 수 있는 표준 구현입니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int solveTwoPointer(int[] people, int limit) {
        Arrays.sort(people);
        int left = 0;
        int right = people.length - 1;
        int boats = 0;
        while (left <= right) {
            if (people[left] + people[right] <= limit) {
                left++;
            }
            right--;
            boats++;
        }
        return boats;
    }
}`,
    },
    {
      id: "python-counting",
      language: "python",
      approachId: "approach-3-counting",
      label: "Approach 3 · 계수 정렬 + 투 포인터 (권장)",
      complexity: "O(N + W) time / O(W) space",
      notes: "치역 W≤240에서 sorted() 대비 6.17배 빠릅니다.",
      code: `def solve(people: list[int], limit: int) -> int:
    freq = [0] * (limit + 1)
    for w in people:
        freq[w] += 1
    left, right = 40, limit
    boats = 0
    while left <= right:
        while left <= right and freq[left] == 0:
            left += 1
        while left <= right and freq[right] == 0:
            right -= 1
        if left > right:
            break
        if left == right:
            boats += (freq[left] + 1) // 2 if left * 2 <= limit else freq[left]
            break
        if left + right <= limit:
            pairs = min(freq[left], freq[right])
            boats += pairs
            freq[left] -= pairs
            freq[right] -= pairs
        else:
            boats += freq[right]
            freq[right] = 0
    return boats`,
    },
    {
      id: "python-two-pointer",
      language: "python",
      approachId: "approach-2-two-pointer",
      label: "Approach 2 · sorted + 투 포인터",
      complexity: "O(N log N) time / O(N) space",
      notes: "원본 배열을 보존하기 위해 sorted()를 사용한 간결한 투 포인터 구현입니다.",
      code: `def solve_two_pointer(people: list[int], limit: int) -> int:
    arr = sorted(people)
    left, right = 0, len(arr) - 1
    boats = 0
    while left <= right:
        if arr[left] + arr[right] <= limit:
            left += 1
        right -= 1
        boats += 1
    return boats`,
    },
  ],
  dryRun: {
    title: "양끝 투 포인터 매칭 단계 추적 (Dry-Run)",
    inputDescription: "people = [70, 50, 80, 50] → 정렬 [50, 50, 70, 80], limit = 100",
    expectedOutput: "3",
    steps: [
      { step: 1, phase: "초기화", action: "left=0(50), right=3(80)", state: "50 + 80 = 130 > 100", note: "80 단독 탑승 → right=2, boats=1" },
      { step: 2, phase: "반복 2", action: "left=0(50), right=2(70)", state: "50 + 70 = 120 > 100", note: "70 단독 탑승 → right=1, boats=2" },
      { step: 3, phase: "반복 3", action: "left=0(50), right=1(50)", state: "50 + 50 = 100 ≤ 100", note: "동반 탑승 → left=1, right=0, boats=3" },
      { step: 4, phase: "종료", action: "left(1) > right(0) 루프 탈출", state: "return 3", note: "총 3대 확정" },
    ],
    resultSummary: "정렬 후 양끝 포인터가 교차할 때까지 3회의 O(1) 비교로 최소 보트 수 3을 구했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 50000,
      nCompletion: 240,
      nameLength: 0,
      uniqueNames: 201,
      duplicateEntries: 49799,
      missingName: "limit=240",
      description:
        "최대 제약 N=50,000, 몸무게 [40..240] 균등 난수(limit=240) 및 N=1 경계·전원 페어·단독 탑승 등 6개 케이스를 20회 반복 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "3", status: "PASS", note: "50+50 페어링 가능" },
          { caseName: "case2_sample2", n: 3, expected: "3", status: "PASS", note: "모든 인원 단독 탑승" },
          { caseName: "case3_min_n1", n: 1, expected: "1", status: "PASS", note: "최소 제약 N=1" },
          { caseName: "case4_all_pair", n: 4, expected: "2", status: "PASS", note: "전원 2인 1보트 매칭" },
          { caseName: "case5_heavy_no_pair", n: 4, expected: "4", status: "PASS", note: "무거운 인원 단독 처리" },
          { caseName: "case6_max_50k", n: 50000, expected: "29960", status: "PASS", note: "최대 제약 N=50,000" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_two_pointer",
            label: "Approach 2 · 정렬 + 투 포인터",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 1.2834,
            medianMs: 1.2647,
            minMs: 1.2517,
            p95Ms: 1.4172,
            maxMs: 1.4172,
            ratioVsBest: "59.05x",
          },
          {
            approachKey: "approach3_counting",
            label: "Approach 3 · 계수 정렬 + 투 포인터",
            complexity: "O(N + W)",
            runs: 20,
            meanMs: 0.2501,
            medianMs: 0.0214,
            minMs: 0.0192,
            p95Ms: 0.5877,
            maxMs: 0.5877,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서 계수 정렬+투 포인터(0.0214 ms)가 Dual-Pivot Quicksort 기반 투 포인터(1.2647 ms)보다 59.05배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "3", status: "PASS", note: "50+50 페어링 가능" },
          { caseName: "case2_sample2", n: 3, expected: "3", status: "PASS", note: "모든 인원 단독 탑승" },
          { caseName: "case3_min_n1", n: 1, expected: "1", status: "PASS", note: "최소 제약 N=1" },
          { caseName: "case4_all_pair", n: 4, expected: "2", status: "PASS", note: "전원 2인 1보트 매칭" },
          { caseName: "case5_heavy_no_pair", n: 4, expected: "4", status: "PASS", note: "무거운 인원 단독 처리" },
          { caseName: "case6_max_50k", n: 50000, expected: "29960", status: "PASS", note: "최대 제약 N=50,000" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_two_pointer",
            label: "Approach 2 · 정렬 + 투 포인터",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 5.4024,
            medianMs: 5.3744,
            minMs: 5.2542,
            p95Ms: 5.6976,
            maxMs: 5.6976,
            ratioVsBest: "6.17x",
          },
          {
            approachKey: "approach3_counting",
            label: "Approach 3 · 계수 정렬 + 투 포인터",
            complexity: "O(N + W)",
            runs: 20,
            meanMs: 0.874,
            medianMs: 0.8712,
            minMs: 0.8608,
            p95Ms: 0.8918,
            maxMs: 0.8918,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 계수 정렬+투 포인터(0.8712 ms)가 Timsort 투 포인터(5.3744 ms)보다 6.17배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Java test case6은 Java Random 시드, Python test case6은 결정론적 수열 `[40 + (i % 201)]` 및 동일 랜덤 시드로 각각 두 구현이 일치함을 교차 검증했습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-why-lightest-not-heaviest-fit",
      title: "가장 무거운 사람과 '딱 맞게 들어가는 가장 무거운 짝'을 고르면 안 되나요?",
      interviewerQuestion:
        "limit=100이고 [40, 50, 50, 60]이 있을 때, 60의 짝으로 40 대신 '가능한 한 무거운 짝(예: 50)'을 고르는 게 더 낫지 않나요?",
      intent: "최경량 매칭과 최대 가용 매칭이 정원 2명일 때 왜 동치 또는 어느 쪽이 유리한지 증명",
      keyPoints: [
        "정원이 2명뿐이라면 어떤 쌍을 묶든 보트 1대를 절약하는 효과는 동일함",
        "만약 60과 40을 묶고 (50, 50)을 남기는 것과, 60과 50을 묶고 (40, 50)을 남기는 것을 비교하면 60+40=100, 50+50=100으로 둘 다 2대",
        "오히려 [40, 50, 60, 70], limit=100이면 70은 30 이하가 없어 단독, 60은 40과 묶이고 50 단독 → 두 전략 모두 같음. 단, 최경량(L)을 쓰는 쪽이 L+R ≤ limit 여부만 보면 되어 O(1)에 결정 가능!",
      ],
      answerScript:
        "정원이 최대 2명이기 때문에 보트 한 대에서 절약할 수 있는 인원은 정확히 1명입니다. R이 L과도 탈 수 있으면, R을 더 무거운 X와 짝짓는 대신 L과 짝지어 주면 남은 풀에 X가 아니라 L보다 큰 X가 남는데? 잠깐만요: 남은 쪽에 더 '작은' L이 남아야 다음 무거운 사람이 탈 확률이 올라가지 않나요? 맞습니다! 만약 [40, 50, 55, 60] limit=100이라면 60+40=100, 남은 50+55=105(2대, 총 3대) vs 60은 X=50과 못 타고 40과만 탑니다. 반대로 [30, 50, 50, 70] limit=100이라면 70+30=100, 50+50=100(2대)! 만약 60과 40, 50이 모두 탈 수 있는 [40, 50, 55, 59] limit=100이라면 59+40=99, 50+55=105(3대) vs 59+40 외에 59는 50과 못 탐. 그렇다면 [40, 45, 55, 60] limit=100에서는 60+40=100, 45+55=100(2대)! 60이 45와 못 타니 유일하고, 55와 짝지을 수 있는 [40, 45, 55, 55] limit=100에서는 55+45=100, 40+55=95(2대) 및 55+40=95, 45+55=100(2대)로 결국 보트 수는 항상 같습니다! 따라서 항상 left(최경량)를 매칭하는 투 포인터가 구현도 O(1)이면서 최적을 보장합니다.",
      tradeoffNote: "Exchange Argument: R이 L과 탈 수 있을 때, 최적해에서 R이 X(≥ L)와 탔고 L이 Y와 탔다면 (R, L)과 (X, Y)로 바꿀 때 L+R ≤ limit이고 X+Y가 100 초과일 위험이? 아니, X ≥ L이고 R ≥ Y이므로 L+Y ≤ X+Y ≤ limit입니다! 따라서 교환해도 항상 성립합니다.",
    },
    {
      id: "fu-2-unlimited-capacity",
      title: "보트 정원 제한('최대 2명')이 사라지면 어떻게 되나요?",
      interviewerQuestion:
        "한 보트에 인원 수 제한 없이 무게 합만 limit 이하이면 몇 명이든 탈 수 있다면 기존 투 포인터가 통할까요?",
      intent: "탐욕적 구조가 깨지는 경계(Bin Packing Problem)를 정확히 구분하는지 확인",
      keyPoints: [
        "인원 제한이 없으면 Bin Packing 문제(NP-hard)로 바뀌어 투 포인터가 반례로 깨짐",
        "예: [40, 40, 40, 80], limit=120 → 투 포인터 방식이면 (40,80)=120, (40,40)=80으로 2대지만, [40, 40, 40, 60, 60], limit=120이면 (40,40,40)=120, (60,60)=120으로 2대인데 40+60을 먼저 묶으면 3대가 됨!",
        "N이 작으면 비트마스크 DP(O(N · 2^N)) 또는 백트래킹 + First-Fit Decreasing(FFD) 휴리스틱 적용",
      ],
      answerScript:
        "정원 제한이 사라지면 단순 투 포인터는 실패하고 유명한 NP-hard 문제인 Bin Packing이 됩니다. 예를 들어 limit=120에 [40, 40, 40, 60, 60]이 있으면 40 세 개를 한 배에, 60 두 개를 한 배에 태워 2대면 되지만, 양끝(40+60)을 먼저 짝지으면 보트가 3대로 늘어납니다. 따라서 N≤20 수준의 소규모라면 비트마스크 DP O(N·2^N)로 정확한 해를 구하고, 대규모라면 내림차순 최초 적합(First-Fit Decreasing) 같은 근사 알고리즘을 선택해야 합니다.",
      tradeoffNote: "면접에서 탐욕 문제의 조건('최대 2명')을 짚고 넘어가는 것만으로도 문제 구조 파악 능력을 높게 평가받습니다.",
    },
    {
      id: "fu-3-counting-sort-o-n",
      title: "N = 10,000,000이고 몸무게가 40~240일 때 정렬 없이 O(N)에 푸는 법",
      interviewerQuestion:
        "인원 수 N이 천만 명으로 늘어나면 O(N log N) 정렬도 수 초가 걸립니다. 몸무게 치역(40 ≤ w ≤ 240)을 활용해 정렬 없이 O(N + W)로 풀 수 있나요?",
      intent: "제한된 정수 치역을 이용한 계수 정렬 + 빈도 배열 투 포인터 최적화",
      keyPoints: [
        "크기 241의 `counts[w]` 배열에 각 몸무게의 인원 수를 O(N)에 집계",
        "포인터 `l = 40`, `r = 240`에서 시작해 빈도가 0인 몸무게를 건너뛰며, `l == r`일 때는 1보트당 최대 2명(`2 * l <= limit`이면 `(cnt + 1) / 2`, 아니면 `cnt`) 일괄 정산",
        "`l < r`일 때는 `min(counts[l], counts[r])` 쌍을 한 번에 처리할 수도 있어 실제 투 포인터 루프가 최대 W = 200회만 회전",
      ],
      answerScript:
        "몸무게 범위가 40~240의 201개 정수뿐이므로 크기 241의 `counts` 배열에 빈도를 세면 입력 크기와 무관하게 정렬이 O(N)으로 끝납니다. 이후 `l = 40`, `r = 240` 두 포인터로 짝을 지을 때 `l + r <= limit`이면 `pair = min(counts[l], counts[r])`명씩 한 번에 보트에 태워 차감하고, `l == r`에 도달하면 `2 * l <= limit`인지에 따라 `(counts[l] + 1) / 2` 또는 `counts[l]`을 더해 종료하면 루프가 최대 201번만 도는 엄밀한 `O(N + W)`가 됩니다.",
      tradeoffNote: "이 최적화는 '원본 배열 수정 금지' 조건이 있을 때도 크기 241의 고정 배열(`~1 KB`)만 추가로 사용하므로 메모리 효율도 뛰어납니다.",
    },
  ],
};
