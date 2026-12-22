import type { AlgorithmProblemDetail } from "../types";

export const HASH_UNFINISHED_RUNNER_DETAIL: AlgorithmProblemDetail = {
  slug: "hash-unfinished-runner",
  categoryId: "hash",
  title: "완주하지 못한 선수",
  level: 1,
  programmersId: "42576",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42576",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "단순 정답 제출이 아니라, N ≤ 100,000 제약에서 이중 루프를 버리고 정렬·해시로 진화시키는 의사결정 근거와 동명이인·해시 충돌 트레이드오프를 말로 설명할 수 있는지 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(N²) → O(N log N) → O(N)",
    keyPattern: "HashMap 빈도 카운팅 (Frequency Counting)",
  },
  spec: {
    problemStatement: [
      "수많은 마라톤 선수가 참여한 경기에서 단 한 명의 선수를 제외하고 모든 선수가 결승선을 통과했습니다. 마라톤 경기에 등록된 전체 참가자 명단 participant와 완주에 성공한 선수 명단 completion이 문자열 배열로 주어질 때, 완주하지 못한 유일한 선수의 이름을 찾아 반환해야 합니다.",
      "completion 배열의 길이는 항상 participant 배열의 길이보다 정확히 1 작으며(len(completion) == len(participant) - 1), 참가자 수는 1명 이상 100,000명 이하입니다. 각 선수의 이름은 1자 이상 20자 이하의 영문 소문자로만 이루어져 있습니다.",
      "핵심 주의사항으로 참가자 중에는 이름이 같은 동명이인이 여러 명 존재할 수 있습니다. 따라서 이름의 단순 포함 여부(Set)만 확인해서는 안 되며, 이름별 등장 빈도를 기준으로 완주자 명단과 1:1로 소거한 뒤 남는 단 1명의 이름을 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: 'participant = ["leo", "kiki", "eden"]\ncompletion = ["eden", "kiki"]',
        output: '"leo"',
        explanation:
          '"leo"는 참여자 명단에 있지만 완주자 명단에 없으므로 완주하지 못했습니다.',
      },
      {
        input:
          'participant = ["marina", "josipa", "nikola", "vinko", "filipa"]\ncompletion = ["josipa", "filipa", "marina", "nikola"]',
        output: '"vinko"',
        explanation:
          '"vinko"는 참여자 명단에 있지만 완주자 명단에 없으므로 완주하지 못했습니다.',
      },
      {
        input:
          'participant = ["mislav", "stanko", "mislav", "ana"]\ncompletion = ["stanko", "ana", "mislav"]',
        output: '"mislav"',
        explanation:
          '"mislav"는 참여자 명단에 두 명이 있지만 완주자 명단에는 한 명만 있으므로 한 명의 "mislav"는 완주하지 못했습니다.',
      },
    ],
    summary:
      "참가자 이름 배열과 완주자 이름 배열이 주어집니다. 완주자 배열은 참가자 배열보다 정확히 길이가 1 짧으며, 동명이인이 존재할 수 있습니다. 참가자 중 완주하지 못한 단 1명의 이름을 찾아 반환하세요. (원문 복제 대신 엔지니어링 스펙으로 재구성했으며, 정확한 조건은 하단 프로그래머스 원문 링크를 참고하세요.)",
    signature: {
      java: "String solve(String[] participant, String[] completion)",
      python: "def solve(participant: list[str], completion: list[str]) -> str:",
    },
    inputOutput: {
      input: [
        "participant: 마라톤에 참여한 선수 이름 문자열 배열 (길이 N)",
        "completion: 완주한 선수 이름 문자열 배열 (길이 N - 1)",
      ],
      output: "participant에는 포함되었으나 completion에서 짝지어 소거되지 않은 유일한 선수 이름 1건",
    },
    constraints: [
      {
        label: "참가자 수 N",
        value: "1 ≤ N ≤ 100,000",
        implication: "O(N²)는 최악 약 10¹⁰ 연산으로 시간 초과 확정 → O(N log N) 이하 필수",
      },
      {
        label: "완주자 수",
        value: "len(completion) == N - 1",
        implication: "정확히 1명만 미완주하므로, 소거 후 양수 잔여 키는 반드시 1개 존재",
      },
      {
        label: "이름 길이 L",
        value: "1 ≤ L ≤ 20 (영문 소문자)",
        implication: "문자열 비교·해시 비용은 O(L) 상수 계수(≤ 20)로 취급 가능",
      },
      {
        label: "동명이인 허용",
        value: "중복 문자열 존재 가능",
        implication: "HashSet 단독 사용 불가 → 반드시 빈도(Count) 기반 자료구조 필요",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 복잡도 상한: O(N log N) ~ O(N)",
      rationale: [
        "N = 100,000일 때 N² = 10¹⁰회 비교가 발생해 일반 코딩테스트(초당 약 10⁷~10⁸ 연산)에서는 시간 초과됩니다.",
        "정렬 기반 풀이는 O(N log N) (N log₂ N ≈ 1.66 × 10⁶ 수준)으로 통과 가능하지만, 문자열 비교 상수 계수와 원본 배열 변형 비용이 따릅니다.",
        "모든 참가자·완주자 원소를 최소 한 번씩은 읽어야 하므로 정보이론적 시간 하한은 Ω(N)이며, 해시 테이블 빈도 집계는 평균 O(N)으로 하한에 도달합니다.",
      ],
    },
    edgeCases: [
      "N = 1 최소 입력: participant = [\"solo\"], completion = [] (빈 배열 순회 안전성 확인)",
      "전원 동명이인: [\"alpha\", \"alpha\", \"alpha\", \"alpha\", \"alpha\"] vs 4명 완주 → 단순 Set 사용 시 즉시 오답",
      "미완주자가 정렬상 맨 끝(예: \"zzzz...\")인 경우: 루프 종료 후 participant[N - 1] 반환 누락 주의",
      "입력 배열 원본 보존 여부: Arrays.sort / list.sort는 호출자 배열을 in-place 변형함",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: 'participant = ["leo", "kiki", "eden"], completion = ["eden", "kiki"]',
        output: '"leo"',
        note: "중복 없는 기본 차집합 케이스",
      },
      {
        label: "예시 2 (동명이인)",
        input: 'participant = ["mislav", "stanko", "mislav", "ana"], completion = ["stanko", "ana", "mislav"]',
        output: '"mislav"',
        note: "mislav 2명 중 1명만 완주 → 카운트 2→1로 남아야 정답",
      },
      {
        label: "예시 3 (최소 경계 N=1)",
        input: 'participant = ["solo"], completion = []',
        output: '"solo"',
        note: "completion 루프가 0회 도는 경계 조건",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-bruteforce",
      stepLabel: "Approach 1 · Baseline",
      title: "이중 루프 + 방문 체크 배열",
      verdict: "baseline",
      timeComplexity: "O(N² · L)",
      spaceComplexity: "O(N)",
      summary:
        "각 참가자마다 completion 배열을 처음부터 훑어 아직 매칭되지 않은 동일 이름을 visited 배열로 소거합니다. 가장 직관적으로 문제 정의를 옮긴 기준선(Baseline)입니다.",
      interviewScript:
        "먼저 문제 정의를 그대로 옮기면 참가자마다 완주자 배열을 순회하며 visited 배열로 중복 매칭을 막는 O(N²) 풀이가 가능합니다. 다만 N이 최대 100,000이므로 최악 약 10¹⁰번의 문자열 비교가 발생해 시간 초과가 납니다. 이 병목인 '선형 탐색'을 없애기 위해 정렬 또는 해시 맵으로 전환하겠습니다.",
      pros: [
        "문제 요구사항(1:1 소거 및 동명이인 처리)을 가장 직관적으로 표현",
        "별도의 자료구조 지식 없이도 엣지 케이스 검증용 기준선(Oracle)으로 활용 가능",
      ],
      cons: [
        "N = 100,000 최악 케이스에서 약 5×10⁹~10¹⁰회 비교로 즉시 시간 초과",
        "문자열 길이 L(최대 20)까지 곱해져 캐시 효율도 급격히 저하",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline (N=100,000에서 시간 초과 - 사고 전개 설명용)
boolean[] used = new boolean[completion.length];
for (String p : participant) {
    boolean matched = false;
    for (int j = 0; j < completion.length; j++) {
        if (!used[j] && p.equals(completion[j])) {
            used[j] = true;
            matched = true;
            break;
        }
    }
    if (!matched) return p;
}`,
    },
    {
      id: "approach-2-sort",
      stepLabel: "Approach 2 · 1차 개선",
      title: "정렬 후 인덱스 순차 비교",
      verdict: "improved",
      timeComplexity: "O(N log N · L)",
      spaceComplexity: "O(1) ~ O(log N) / TimSort 버퍼",
      summary:
        "두 배열을 사전순으로 정렬하면 같은 이름(동명이인 포함)이 동일한 인덱스 구간에 나란히 놓입니다. 앞에서부터 비교하다 처음 달라지는 지점의 participant[i], 모두 같다면 마지막 원소가 미완주자입니다.",
      interviewScript:
        "선형 탐색 병목을 줄이기 위한 1차 대안으로 두 배열을 정렬한 뒤 인덱스별로 1:1 비교하겠습니다. 추가 HashMap 메모리를 거의 쓰지 않는 장점이 있고 시간복잡도도 O(N log N)으로 내려갑니다. 단, 원본 배열을 in-place로 변경하고 문자열 전체 비교가 N log N번 반복된다는 점이 아쉽습니다.",
      pros: [
        "추가 해시 테이블 할당 없이(특히 원시 정렬 기준) 비교적 작은 보조 메모리로 동작",
        "구현이 짧고, 정렬 완료 후 첫 불일치에서 즉시 종료 가능",
      ],
      cons: [
        "Arrays.sort / list.sort가 호출자 입력 배열의 순서를 변경(부수효과)",
        "Java TimSort/Python Timsort 특성상 최악의 경우(정렬상 맨 끝 미완주자) O(N log N) 비교를 끝까지 수행",
      ],
      snippetLang: "java",
      snippetCode: `Arrays.sort(participant);
Arrays.sort(completion);
for (int i = 0; i < completion.length; i++) {
    if (!participant[i].equals(completion[i])) {
        return participant[i];
    }
}
return participant[participant.length - 1];`,
    },
    {
      id: "approach-3-hashmap",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "HashMap / dict 빈도 카운팅",
      verdict: "optimal",
      timeComplexity: "O(N · L) 평균",
      spaceComplexity: "O(U · L) (U ≤ N)",
      summary:
        "참가자 이름을 키로 등장 횟수를 +1 누적(merge 또는 getOrDefault)하고, 완주자 이름을 순회하며 -1 감산합니다. 최종적으로 값이 0보다 큰 유일한 키가 미완주자입니다. 모든 입력을 최소 1회는 읽어야 하는 Ω(N) 하한에 평균적으로 도달합니다.",
      interviewScript:
        "추가 O(N) 메모리가 허용된다면 HashMap으로 이름별 빈도를 집계해 평균 O(N)에 해결할 수 있습니다. Java에서는 participant 길이를 기준으로 load factor 0.75를 반영한 초기 용량을 지정해 리해싱을 방지하고, merge(name, 1, Integer::sum)으로 가산 후 -1 감산해 값이 양수인 키를 반환하겠습니다. 동명이인은 카운트가 2 이상으로 저장되어 정확히 소거됩니다.",
      pros: [
        "평균 O(N)으로 이론적 시간 하한 Ω(N)에 도달(실측상 정렬 대비 Java 8.23x, Python 4.05x 빠름)",
        "원본 입력 배열(participant, completion)을 전혀 변형하지 않는 순수 함수",
        "미완주자가 K명으로 늘어나도 마지막 스캔 조건만 바꾸면 그대로 확장 가능",
      ],
      cons: [
        "고유 이름 수 U에 비례하는 추가 메모리 O(U) 필요",
        "이론상 최악 해시 충돌 시 O(N²) 위험(Java 8+ HashMap은 버킷당 트리화로 O(N log N) 완화)",
      ],
      snippetLang: "java",
      snippetCode: `// getOrDefault 기반 동일 의미 패턴
Map<String, Integer> counts = new HashMap<>((int) (participant.length / 0.75f) + 1);
for (String p : participant) {
    counts.put(p, counts.getOrDefault(p, 0) + 1);
}
for (String c : completion) {
    counts.put(c, counts.get(c) - 1);
}
// 실측 벤치마크 코드(Step 3)는 동일 동작의 counts.merge(k, ±1, Integer::sum) 사용`,
    },
  ],
  implementations: [
    {
      id: "java-hashmap",
      language: "java",
      approachId: "approach-3-hashmap",
      label: "Approach 3 · HashMap (권장)",
      complexity: "평균 O(N) time / O(N) space",
      notes:
        "초기 용량을 (int)(N / 0.75f) + 1로 선할당해 10만 건 삽입 시 테이블 리사이즈(rehash) 오버헤드를 제거합니다. 벤치마크 스크립트(Bench42576.java)에서 6개 테스트 및 100k 최악 케이스를 통과한 원본 코드입니다.",
      code: `import java.util.HashMap;
import java.util.Map;

public class Solution {
    public String solveHashMap(String[] participant, String[] completion) {
        Map<String, Integer> counts = new HashMap<>((int) (participant.length / 0.75f) + 1);
        for (String p : participant) {
            counts.merge(p, 1, Integer::sum);
        }
        for (String c : completion) {
            counts.merge(c, -1, Integer::sum);
        }
        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            if (entry.getValue() > 0) {
                return entry.getKey();
            }
        }
        return "";
    }
}`,
    },
    {
      id: "java-sort",
      language: "java",
      approachId: "approach-2-sort",
      label: "Approach 2 · Arrays.sort",
      complexity: "O(N log N) time / TimSort buffer",
      notes:
        "HashMap 추가 공간 할당을 피해야 할 때 제시하는 대안입니다. 단, 입력 배열을 직접 정렬하므로 불변성이 필요하면 방어적 복사 비용 O(N)이 추가됩니다. 벤치마크 스크립트(Bench42576.java)에서 검증된 코드입니다.",
      code: `import java.util.Arrays;

public class Solution {
    public String solveSort(String[] participant, String[] completion) {
        Arrays.sort(participant);
        Arrays.sort(completion);
        for (int i = 0; i < completion.length; i++) {
            if (!participant[i].equals(completion[i])) {
                return participant[i];
            }
        }
        return participant[participant.length - 1];
    }
}`,
    },
    {
      id: "python-dict",
      language: "python",
      approachId: "approach-3-hashmap",
      label: "Approach 3 · dict (권장)",
      complexity: "평균 O(N) time / O(N) space",
      notes:
        "Counter 차집합보다 dict 단일 테이블 가감산이 중간 Counter 객체 생성과 연산 오버헤드를 피해 실측 중앙값 기준 약 2.35배 빠릅니다. 벤치마크 스크립트(bench_42576.py)에서 검증된 코드입니다.",
      code: `def solve_dict(participant: list[str], completion: list[str]) -> str:
    counts: dict[str, int] = {}
    for p in participant:
        counts[p] = counts.get(p, 0) + 1
    for c in completion:
        counts[c] -= 1
    for name, cnt in counts.items():
        if cnt > 0:
            return name
    return ""`,
    },
    {
      id: "python-counter",
      language: "python",
      approachId: "approach-3-hashmap",
      label: "Approach 3 · Counter 차집합",
      complexity: "평균 O(N) time / O(N) space",
      notes:
        "코드 가독성은 가장 간결하지만 Counter 두 개 생성 + 차집합 결과 Counter 생성 비용 때문에 10만 건 기준 dict 직접 조작보다 느립니다. 라이브코딩에서는 dict 풀이를 작성한 뒤 축약 대안으로 언급하면 좋습니다.",
      code: `from collections import Counter


def solve_counter(participant: list[str], completion: list[str]) -> str:
    diff = Counter(participant) - Counter(completion)
    return next(iter(diff))`,
    },
    {
      id: "python-sort-zip",
      language: "python",
      approachId: "approach-2-sort",
      label: "Approach 2 · sort + zip",
      complexity: "O(N log N) time / Timsort buffer",
      notes:
        "메모리 제약을 우선시할 때 제시하는 정렬 기반 풀이입니다. 모든 prefix가 일치하고 마지막 원소가 정답이면 zip 루프를 빠져나온 뒤 participant[-1]을 반환합니다.",
      code: `def solve_sort_zip(participant: list[str], completion: list[str]) -> str:
    participant.sort()
    completion.sort()
    for p, c in zip(participant, completion):
        if p != c:
            return p
    return participant[-1]`,
    },
  ],
  dryRun: {
    title: "동명이인 케이스 단계별 HashMap 상태 추적 (Dry-Run)",
    inputDescription:
      'participant = ["mislav", "stanko", "mislav", "ana"]  /  completion = ["stanko", "ana", "mislav"]',
    expectedOutput: '"mislav"',
    steps: [
      {
        step: 1,
        phase: "가산 (+1)",
        action: 'p = "mislav"',
        state: '{ "mislav": 1 }',
        note: "신규 키 삽입",
      },
      {
        step: 2,
        phase: "가산 (+1)",
        action: 'p = "stanko"',
        state: '{ "mislav": 1, "stanko": 1 }',
        note: "신규 키 삽입",
      },
      {
        step: 3,
        phase: "가산 (+1)",
        action: 'p = "mislav"',
        state: '{ "mislav": 2, "stanko": 1 }',
        note: "동명이인 감지 → 카운트 1 → 2 누적",
      },
      {
        step: 4,
        phase: "가산 (+1)",
        action: 'p = "ana"',
        state: '{ "mislav": 2, "stanko": 1, "ana": 1 }',
        note: "신규 키 삽입 (참가자 순회 종료)",
      },
      {
        step: 5,
        phase: "감산 (-1)",
        action: 'c = "stanko"',
        state: '{ "mislav": 2, "stanko": 0, "ana": 1 }',
        note: "완주 처리 → 0",
      },
      {
        step: 6,
        phase: "감산 (-1)",
        action: 'c = "ana"',
        state: '{ "mislav": 2, "stanko": 0, "ana": 0 }',
        note: "완주 처리 → 0",
      },
      {
        step: 7,
        phase: "감산 (-1)",
        action: 'c = "mislav"',
        state: '{ "mislav": 1, "stanko": 0, "ana": 0 }',
        note: "동명이인 1명만 완주 → 잔여 1 유지",
      },
      {
        step: 8,
        phase: "결과 스캔",
        action: 'entry("mislav") == 1 > 0',
        state: 'return "mislav"',
        note: "유일한 양수 키 발견 즉시 반환",
      },
    ],
    resultSummary:
      '총 4 + 3 + 1 = 8번의 O(1) 평균 해시 연산으로 동명이인 2명 중 미완주한 "mislav" 1명을 정확히 식별했습니다.',
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100000,
      nCompletion: 99999,
      nameLength: 20,
      uniqueNames: 80001,
      duplicateEntries: 19999,
      missingName: "zzzzzzzzzzzzzzzzzzzz",
      description:
        "최대 제약 N=100,000, 20자 영문 소문자 이름, 고유 80,001명 + 동명이인 중복 19,999건 구성. 미완주자를 사전순 최댓값이자 배열 맨 끝에 배치해 정렬 비교와 해시 전체 스캔 모두에 최악 조건으로 측정했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "leo", status: "PASS", note: "기본 단일 차집합" },
          { caseName: "case2_basic", n: 5, expected: "vinko", status: "PASS", note: "기본 순서 비정렬" },
          { caseName: "case3_duplicate", n: 4, expected: "mislav", status: "PASS", note: "동명이인 2명 중 1명 미완주" },
          { caseName: "case4_min_n1", n: 1, expected: "solo", status: "PASS", note: "최소 경계 N=1, 빈 completion" },
          { caseName: "case5_all_same_n5", n: 5, expected: "alpha", status: "PASS", note: "전원 동명이인(5명 동일 이름)" },
          {
            caseName: "case6_max_100k_worst",
            n: 100000,
            expected: "zzzzzzzzzzzzzzzzzzzz",
            status: "PASS",
            note: "N=100,000, 20자 문자열 최악 위치",
          },
        ],
        benchmarks: [
          {
            approachKey: "approach2_arrays_sort",
            label: "Approach 2 · Arrays.sort",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 43.6627,
            medianMs: 42.5009,
            minMs: 39.1773,
            p95Ms: 48.0235,
            maxMs: 56.2536,
            ratioVsBest: "8.23x",
          },
          {
            approachKey: "approach3_hashmap",
            label: "Approach 3 · HashMap (merge)",
            complexity: "O(N) 평균",
            runs: 20,
            meanMs: 8.1086,
            medianMs: 5.1667,
            minMs: 4.7096,
            p95Ms: 8.7034,
            maxMs: 55.7992,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "중앙값 기준 HashMap(5.17 ms)이 Arrays.sort(42.50 ms)보다 약 8.23배 빠릅니다. (초기 용량 선할당으로 리해싱을 방지한 조건)",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "leo", status: "PASS", note: "기본 단일 차집합" },
          { caseName: "case2_basic", n: 5, expected: "vinko", status: "PASS", note: "기본 순서 비정렬" },
          { caseName: "case3_duplicate", n: 4, expected: "mislav", status: "PASS", note: "동명이인 2명 중 1명 미완주" },
          { caseName: "case4_min_n1", n: 1, expected: "solo", status: "PASS", note: "최소 경계 N=1, 빈 completion" },
          { caseName: "case5_all_same_n5", n: 5, expected: "alpha", status: "PASS", note: "전원 동명이인(5명 동일 이름)" },
          {
            caseName: "case6_max_100k_worst",
            n: 100000,
            expected: "zzzzzzzzzzzzzzzzzzzz",
            status: "PASS",
            note: "N=100,000, 20자 문자열 최악 위치",
          },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort_zip",
            label: "Approach 2 · sort + zip",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 53.431,
            medianMs: 54.6219,
            minMs: 46.9531,
            p95Ms: 58.8837,
            maxMs: 60.4211,
            ratioVsBest: "4.05x",
          },
          {
            approachKey: "approach3_counter",
            label: "Approach 3 · Counter 차집합",
            complexity: "O(N) 평균",
            runs: 20,
            meanMs: 32.6706,
            medianMs: 31.6321,
            minMs: 19.44,
            p95Ms: 46.4926,
            maxMs: 51.3816,
            ratioVsBest: "2.35x",
          },
          {
            approachKey: "approach3_dict",
            label: "Approach 3 · dict 직접 카운팅",
            complexity: "O(N) 평균",
            runs: 20,
            meanMs: 14.1853,
            medianMs: 13.4883,
            minMs: 12.9915,
            p95Ms: 17.008,
            maxMs: 17.4361,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "같은 O(N)이라도 dict 단일 테이블(13.49 ms)이 Counter 차집합(31.63 ms)보다 약 2.35배, sort+zip(54.62 ms)보다 약 4.05배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "모든 수치는 로컬에서 생성한 동일 fixture(100,000건 / 99,999건, seed=42576)로 20회 반복 실행한 benchmark_42576.json 실측값입니다.",
      "Java HashMap의 20회 샘플 중 max_ms가 55.7992 ms로 1회 튀었습니다(나머지 중앙값 5.1667 ms, p95 8.7034 ms). JVM GC 또는 OS 스케줄링 지터로 인해 단일 최대치가 평균(8.1086 ms)을 끌어올리므로, 성능 비교는 중앙값과 p95를 함께 확인해야 합니다.",
      "Approach 1(이중 루프 O(N²))은 N=100,000에서 수십 초 이상 소요되므로 정량 벤치마크에서 제외했습니다.",
      "벤치마크 측정은 각 회차마다 입력 복사본을 사전 준비한 상태에서 순수 함수 실행 시간(System.nanoTime / time.perf_counter_ns)만 계측했으며, Approach 2의 호출자 배열 in-place 변형 비용은 포함하지 않았습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-memory-limit",
      title: "메모리 극한 제약(추가 O(N) HashMap 불가)",
      interviewerQuestion:
        "추가로 O(N) 크기의 HashMap을 할당할 메모리가 없다면 어떻게 전환하시겠습니까? 그 대가로 무엇을 포기해야 하나요?",
      intent: "시간-공간 트레이드오프를 명확히 인지하고, 부수효과(원본 변형)와 안정성을 함께 설명하는지 확인",
      keyPoints: [
        "Approach 2인 in-place 정렬(Arrays.sort / list.sort) + 인덱스 순차 비교로 전환해 해시 테이블 할당을 제거",
        "시간복잡도가 평균 O(N) → O(N log N)으로 상승하고, 입력 배열 원본 순서가 변형됨(불변성이 필요하면 복사본 생성으로 다시 O(N) 공간 발생)",
        "참고: 이름이 정수 ID나 바이트 스트림으로 고정된 특수 조건이라면 XOR 누적으로 O(1) 공간 · O(N) 시간이 가능하지만, 임의 길이 문자열에서는 인코딩·버퍼 비용 때문에 실효성이 낮음을 구분해 설명",
      ],
      answerScript:
        "가장 먼저 in-place 정렬 후 선형 스캔으로 전환합니다. 추가 O(N) 해시 버킷과 엔트리 객체 할당을 없앨 수 있는 대신, 시간복잡도가 O(N log N)으로 오르고 원본 배열이 변형되는 트레이드오프가 있습니다. 만약 호출자가 원본 순서를 보존해야 한다면 결국 방어적 복사 비용이 들기 때문에, 정렬 전에 불변성 요구사항부터 확인하겠습니다. 덧붙여 단 1명 차이이고 값이 고정 폭 정수 ID라면 XOR 누적만으로 O(N) 시간 · O(1) 공간도 가능합니다.",
      tradeoffNote: "Java Arrays.sort(Object[])는 TimSort 구현상 부분 run 병합용 임시 버퍼를 사용할 수 있어 엄밀히 O(1)이 아닌 O(N) 최악 보조 공간 가능성까지 덧붙이면 시니어 수준 답변이 됩니다.",
    },
    {
      id: "fu-2-hash-collision",
      title: "HashMap 최악 O(N²) 충돌 공격과 Java 8+ 방어 기법",
      interviewerQuestion:
        "HashMap은 정말 항상 O(N)인가요? 의도적인 해시 충돌 입력이 들어오면 어떻게 되고, Java는 이를 어떻게 방어하나요?",
      intent: "자료구조 내부 동작(버킷 체이닝, Treeify, 문자열 해시 함수)에 대한 실무 이해도 평가",
      keyPoints: [
        "모든 키가 동일 버킷으로 몰리는 해시 충돌(Hash Flooding) 시 단순 체이닝은 탐색·삽입이 O(N), 전체 N건 처리 시 O(N²)로 퇴화",
        "Java 8+ HashMap은 버킷 노드 수가 TREEIFY_THRESHOLD(8) 이상이고 전체 테이블 용량이 MIN_TREEIFY_CAPACITY(64) 이상이면 해당 버킷을 Red-Black Tree(TreeNode)로 전환해 단일 버킷 최악 비용을 O(log N), 전체를 O(N log N)으로 제한",
        "String.hashCode()는 31 곱셈 다항 롤링 해시(결정론적)이므로 같은 해시 충돌 쌍(\"Aa\", \"BB\")을 반복 조합해 충돌 입력 생성 가능 → 보안 경계에서는 랜덤 시드 해시(Python PYTHONHASHSEED / SipHash) 또는 입력 길이·횟수 제한이 필요",
      ],
      answerScript:
        "HashMap은 평균 O(1)이지만, 모든 키가 같은 버킷에 몰리면 체이닝 길이가 N이 되어 전체가 O(N²)로 무너질 수 있습니다. Java 8 이후 HashMap은 한 버킷에 8개 이상이 쌓이고 테이블 용량이 64 이상이면 연결 리스트를 Red-Black Tree로 전환해 최악을 O(N log N)으로 방어합니다. 다만 String.hashCode()는 결정론적 31 배수 해시라 외부 입력 기반 서비스에서는 충돌 공격이 가능하므로, Python의 SipHash(랜덤 시드)처럼 예측 불가능한 해시나 요청 레이트 리밋을 함께 고려해야 합니다.",
      tradeoffNote: "트리 노드는 일반 Node보다 메모리 오버헤드가 크고, 버킷 크기가 6(UNTREEIFY_THRESHOLD) 이하로 줄어들면 다시 연결 리스트로 되돌아갑니다.",
    },
    {
      id: "fu-3-k-non-completers",
      title: "미완주자가 1명이 아니라 K명(동명이인 횟수 포함)인 경우",
      interviewerQuestion:
        "조건이 바뀌어 미완주자가 K명이고, 동명이인 중 여러 명이 완주하지 못했다면 중복된 횟수까지 모두 반환하도록 어떻게 수정하겠습니까?",
      intent: "설계한 빈도 카운팅 추상화가 요구사항 변경에 유연하게 확장되는지 검증",
      keyPoints: [
        "Approach 3(HashMap 빈도 카운팅)은 핵심 가감산 로직을 한 줄도 바꾸지 않고 확장 가능",
        "마지막 스캔에서 첫 양수 키를 반환하는 대신, entry.getValue() > 0인 동안 해당 키를 count번 결과 리스트에 추가",
        "결과 정렬 순서 요구사항이 추가되면 반환 리스트만 O(K log K) 정렬(단 K가 작으면 전체 정렬보다 훨씬 유리)",
      ],
      answerScript:
        "HashMap 빈도 카운팅 구조는 그대로 유지됩니다. 가산·감산이 끝난 뒤 값이 0보다 큰 첫 키에서 return하는 대신, 값이 양수인 모든 엔트리에 대해 value 횟수만큼 이름을 결과 리스트에 append하면 됩니다. 전체 시간복잡도는 여전히 평균 O(N)이고, 만약 사전순 출력 조건이 붙는다면 결과 K건만 O(K log K)로 정렬하면 되므로 전체 입력을 정렬하는 것보다 효율적입니다.",
      tradeoffNote: "정렬 기반(Approach 2)은 투 포인터로 불일치 시 participant 포인터만 전진시켜야 하며, 인덱스 오프셋 관리 실수가 잦아져 확장성 면에서 HashMap이 훨씬 안전합니다.",
    },
    {
      id: "fu-4-external-memory",
      title: "메모리에 올라가지 않는 1억 건 스트림/디스크 환경",
      interviewerQuestion:
        "참가자가 1억 건(수 GB 이상)이라 단일 머신 메모리에 배열도, HashMap도 올릴 수 없다면 어떻게 처리하시겠습니까?",
      intent: "알고리즘을 분산/외부 메모리(External Memory) 백엔드 아키텍처로 연결하는 시야 확인",
      keyPoints: [
        "방법 A — 해시 파티셔닝(Partitioned Hash Join/Count): 동일 해시 함수 hash(name) % M으로 participant/completion을 M개 디스크 버킷 파일로 분할 → 같은 이름은 반드시 같은 버킷에 모이므로 버킷별 메모리 HashMap 집계 수행",
        "방법 B — 외부 병합 정렬(External Merge Sort): 메모리 청크 단위로 정렬한 run 파일들을 생성한 뒤 k-way merge로 스트리밍 비교",
        "운영 관점 체크: 특정 인기 이름(핫 키/스큐) 때문에 한 버킷이 메모리를 초과하면 2차 해시 파티셔닝(Salting) 또는 외부 정렬로 폴백",
      ],
      answerScript:
        "단일 메모리에 올릴 수 없다면 디스크 기반 분할 정복으로 접근하겠습니다. 우선 동일한 해시 함수로 두 파일을 M개 파티션 파일로 나누는 해시 파티셔닝을 쓰면, 동명이인까지 같은 파티션에 모이므로 각 파티션만 메모리에 올려 O(N) 빈도 카운팅을 수행할 수 있습니다. 만약 특정 이름이 비정상적으로 많아 파티션 스큐가 발생한다면 2차 파티셔닝이나 청크 정렬 후 k-way merge를 쓰는 외부 정렬(External Merge Sort)로 전환하고, 실제 분산 환경이라면 MapReduce/Spark shuffle 모델과 동일하게 키 기준 리듀스 집계를 적용하겠습니다.",
      tradeoffNote: "해시 파티셔닝은 평균 I/O 패스(분할 1회 + 집계 1회)가 적어 빠르지만 스큐에 취약하고, 외부 병합 정렬은 최악 메모리 상한 예측이 안정적입니다.",
    },
  ],
};
