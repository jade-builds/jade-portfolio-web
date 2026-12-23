import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "hash-phone-book",
  categoryId: "hash",
  title: "전화번호 목록",
  level: 2,
  programmersId: "42577",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42577",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "N ≤ 1,000,000의 대용량 문자열 배열에서 O(N²)을 배제하고, '사전순 정렬 후 인접 비교 O(N log N)'와 'HashSet 접두어 조회 O(N·L²)'의 실제 상수 계수·메모리 할당 차이를 비교 설명할 수 있는지 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(N² · L) → O(N log N · L) / O(N · L²)",
    keyPattern: "사전순 정렬 인접 비교 vs 접두어 HashSet 조회",
  },
  spec: {
    problemStatement: [
      "전화번호부에 적힌 여러 전화번호 문자열 배열 phone_book이 주어질 때, 임의의 한 번호가 다른 번호의 앞부분(접두어, prefix)과 완전히 일치하는 쌍이 하나라도 존재하는지 검사해야 합니다.",
      "단 한 쌍이라도 접두어 관계가 성립하면 false를 반환하고, 어떤 번호도 다른 번호의 접두어가 아니면 true를 반환합니다.",
      "주의할 점은 '부분 문자열(substring)'이 아니라 반드시 인덱스 0부터 시작하는 '접두어(prefix)'여야 한다는 점입니다. 또한 전체 번호 개수 N이 최대 1,000,000개에 달하고 각 번호 길이 L이 최대 20자이므로 이중 루프는 즉시 시간 초과가 발생합니다.",
    ],
    sampleCases: [
      {
        input: 'phone_book = ["119", "97674223", "1195524421"]',
        output: "false",
        explanation: '"119"가 "1195524421"의 접두어이므로 false입니다.',
      },
      {
        input: 'phone_book = ["123", "456", "789"]',
        output: "true",
        explanation: "어떤 번호도 다른 번호의 접두어가 아니므로 true입니다.",
      },
      {
        input: 'phone_book = ["12", "123", "1235", "567", "88"]',
        output: "false",
        explanation: '"12"는 "123"과 "1235"의 접두어이므로 false입니다.',
      },
    ],
    summary:
      "최대 100만 개의 숫자 문자열 배열에서 한 문자열이 다른 문자열의 접두어인 경우가 있는지 판별합니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    specSummary: {
      goal: "임의의 한 번호가 다른 번호의 접두어(prefix)인지 판별 (충돌 없으면 true)",
      input: "중복 없는 전화번호 문자열 배열 phone_book (1 ≤ N ≤ 1,000,000)",
      output: "접두어 충돌 여부 boolean (충돌 없음 true / 있음 false)",
      keyConstraints: [
        "1 ≤ N ≤ 1,000,000",
        "번호 길이 1 ≤ L ≤ 20",
        "중복 번호 없음",
        "접두어(startsWith)만 검사",
      ],
    },
    deductionFormula: {
      constraint: "N = 1,000,000, L ≤ 20",
      budget: "약 10⁷ ~ 10⁸ 연산 이내",
      targetComplexity: "O(N log N · L) / O(N · L²)",
    },
    edgeCaseMatrix: [
      {
        caseName: "N = 1 최소 입력",
        sampleInput: '["1"]',
        handling: "비교 쌍이 없으므로 루프 범위(length − 1) 안전 통과 후 true 반환",
      },
      {
        caseName: "부분 문자열 함정",
        sampleInput: '["1234", "234", "51234"]',
        handling: "contains가 아닌 startsWith만 검사해야 하므로 true 반환",
      },
      {
        caseName: "자기 자신 매칭 방지",
        sampleInput: 'HashSet 길이 1..L-1 슬라이스',
        handling: "substring(0, len)까지 검사하면 무조건 false → len − 1까지만 순회",
      },
      {
        caseName: "긴 번호 선행 배치",
        sampleInput: '["1195524421", "97674223", "119"]',
        handling: "사전순 정렬 또는 전체 HashSet 선적재로 순서 무관하게 충돌 검출",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "초기 입력 · phone_book (N=3)",
        arrayTitle: "원본 배열 (정렬 전)",
        items: [
          { value: "119", state: "idle" },
          { value: "97674223", state: "idle" },
          { value: "1195524421", state: "idle" },
        ],
        mapState: [
          { key: "배열 길이", count: 3 },
          { key: "충돌 쌍", count: 0, delta: "zero" },
        ],
        note: "정렬 전에는 \"119\"와 \"1195524421\"이 떨어져 있음",
      },
      {
        step: 2,
        label: "사전순 정렬 · Arrays.sort",
        arrayTitle: "사전순 정렬 완료",
        items: [
          { value: "119", state: "done" },
          { value: "1195524421", state: "done" },
          { value: "97674223", state: "done" },
        ],
        mapState: [
          { key: "정렬 원소", count: 3, delta: "inc" },
          { key: "충돌 쌍", count: 0, delta: "zero" },
        ],
        note: "접두어 후보 \"119\"와 \"1195524421\"이 인덱스 0, 1로 인접 배치됨",
      },
      {
        step: 3,
        label: "인접 비교 1/2 · i=0 vs i=1",
        arrayTitle: "copy[i+1].startsWith(copy[i])",
        items: [
          { value: "119", state: "active" },
          { value: "1195524421", state: "active" },
          { value: "97674223", state: "idle" },
        ],
        mapState: [
          { key: "접두어 길이", count: 3, delta: "remain" },
          { key: "충돌 쌍", count: 1, delta: "inc" },
        ],
        note: "\"1195524421\".startsWith(\"119\") == true 판별",
      },
      {
        step: 4,
        label: "접두어 충돌 확정",
        arrayTitle: "충돌 쌍 검출",
        items: [
          { value: "119", state: "missing" },
          { value: "1195524421", state: "missing" },
          { value: "97674223", state: "idle" },
        ],
        mapState: [
          { key: "충돌 쌍", count: 1, delta: "remain" },
          { key: "잔여 비교", count: 1 },
        ],
        note: "단 1회 인접 비교만으로 접두어 충돌 확정",
      },
      {
        step: 5,
        label: "조기 종료 · return false",
        arrayTitle: "최종 판별 결과 (false)",
        items: [
          { value: "119", state: "missing" },
          { value: "1195524421", state: "missing" },
          { value: "97674223", state: "done" },
        ],
        mapState: [
          { key: "스킵 비교", count: 1, delta: "zero" },
          { key: "결과 (false=0)", count: 0, delta: "zero" },
        ],
        note: "뒤쪽 원소(\"97674223\")를 더 볼 필요 없이 즉시 false 반환",
      },
    ],
    signature: {
      java: "boolean solution(String[] phone_book)",
      python: "def solution(phone_book: list[str]) -> bool:",
    },
    inputOutput: {
      input: ["phone_book: 중복 없는 전화번호 문자열 배열 (1 ≤ N ≤ 1,000,000)"],
      output: "접두어 충돌이 없으면 true, 하나라도 있으면 false",
    },
    constraints: [
      {
        label: "전화번호 개수 N",
        value: "1 ≤ N ≤ 1,000,000",
        implication: "O(N²)은 최대 10¹² 연산으로 절대 불가 → O(N log N) 또는 O(N · L²) 필수",
      },
      {
        label: "번호 문자열 길이 L",
        value: "1 ≤ L ≤ 20",
        implication: "번호당 가능한 진접두어(proper prefix) 개수는 최대 L-1 = 19개로 작은 상수",
      },
      {
        label: "중복 번호",
        value: "같은 전화번호가 중복해서 주어지지 않음",
        implication: "HashSet에 전체를 넣고 길이 1..L-1까지만 검사해도 자기 자신과 오매칭되지 않음",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 핵심 비교: O(N log N · L) vs O(N · L²)",
      rationale: [
        "N = 1,000,000에서 N² = 10¹²이므로 이중 루프는 불가능합니다.",
        "사전순(Lexicographical) 정렬을 하면 만약 A가 B의 접두어일 때, 정렬된 배열에서 A의 바로 뒤에 B(또는 A를 접두어로 갖는 가장 가까운 문자열)가 반드시 인접 배치됩니다. 따라서 인접한 pair (i, i+1)만 비교하면 O(N log N · L)에 해결됩니다.",
        "해시 테이블에 모든 번호를 넣고 각 번호의 길이 1..L-1 접두어를 조회하면 이론적 점근 복잡도는 O(N · L²)입니다. 단, L=20일 때 100만 건 × 19번 = 1,900만 개의 부분 문자열 객체 생성이 발생해 실제 힙/GC 비용이 큽니다.",
      ],
    },
    edgeCases: [
      "N = 1 최소 입력: [\"1\"] → 비교할 쌍이 없으므로 true (루프 범위 length - 1 주의)",
      "접두어가 아닌 부분 문자열: [\"1234\", \"234\"] → contains가 아니라 startsWith만 검사해야 하므로 true",
      "자기 자신 매칭 방지: HashSet 풀이에서 substring(0, len)까지 검사하면 자기 자신을 찾아 무조건 false가 되므로 반드시 len - 1까지만 순회",
      "긴 번호가 먼저 등장: [\"11955\", \"119\"] → 정렬 없이 한 방향으로만 확인하면 누락됨",
    ],
    examples: [
      {
        label: "예시 1 (역순 배치 접두어)",
        input: 'phone_book = ["1195524421", "97674223", "119"]',
        output: "false",
        note: "정렬 또는 전체 HashSet 선적재로 순서 무관 검출",
      },
      {
        label: "예시 2 (중간 부분문자열 함정)",
        input: 'phone_book = ["1234", "234", "51234"]',
        output: "true",
        note: '"234"와 "1234"가 중간에 겹치지만 접두어가 아님',
      },
      {
        label: "예시 3 (최소 입력 N=1)",
        input: 'phone_book = ["1"]',
        output: "true",
        note: "단일 원소는 비교 쌍 없음",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-bruteforce",
      stepLabel: "Approach 1 · Baseline",
      title: "모든 쌍(i, j)에 대해 startsWith 비교",
      verdict: "baseline",
      timeComplexity: "O(N² · L)",
      spaceComplexity: "O(1)",
      summary:
        "모든 서로 다른 인덱스 쌍 (i, j)에 대해 짧은 쪽이 긴 쪽의 접두어인지 확인합니다. 정확하지만 N=100만에서 10¹²번 비교로 시간 초과됩니다.",
      interviewScript:
        "먼저 모든 쌍 (i, j)를 순회하며 startsWith를 검사하는 O(N²) 기준선이 떠오릅니다. 하지만 N이 최대 100만이므로 약 5×10¹¹번 비교가 일어나 시간 초과가 납니다. 이 병목을 해결하려면 '정렬로 접두어 후보를 인접 위치로 모으거나', 'HashSet으로 각 번호의 접두어(최대 19개)를 직접 조회'하는 두 가지 방향이 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "N=100만에서 모든 쌍 비교 시 약 5×10¹¹번 연산으로 시간 초과 확정.",
        },
        {
          cue: "전환 아이디어",
          text: "사전순 정렬로 인접 쌍만 보거나, HashSet으로 길이 1..L−1 접두어 직접 조회.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²·L) → 소규모 테스트 오라클 외 실전 제출 불가.",
        },
      ],
      pros: [
        "추가 메모리 0: 별도 자료구조 없이 O(1) 공간으로 구현",
        "테스트 오라클: 소규모 입력에서 최적 풀이 정합성 교차 검증용",
      ],
      cons: [
        "시간 초과 확정: N=10⁶에서 O(N²·L) 연산 폭발",
        "중복 비교 낭비: 접두어 가능성이 없는 무관한 쌍까지 전부 대조",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline (N=1,000,000에서 시간 초과)
for (int i = 0; i < phoneBook.length; i++) {
    for (int j = i + 1; j < phoneBook.length; j++) {
        if (phoneBook[i].startsWith(phoneBook[j]) || phoneBook[j].startsWith(phoneBook[i])) {
            return false;
        }
    }
}`,
    },
    {
      id: "approach-2-sort",
      stepLabel: "Approach 2 · 정렬 인접 비교 (실측 최속)",
      title: "사전순 정렬 후 인접 쌍 startsWith 비교",
      verdict: "optimal",
      timeComplexity: "O(N log N · L)",
      spaceComplexity: "O(N) (방어적 복사 시) / O(log N)",
      summary:
        "문자열을 사전순(ASCII) 정렬하면 어떤 문자열 A가 B의 접두어일 때 A는 B보다 항상 앞에 오며, A와 B 사이에 A로 시작하지 않는 문자열이 끼어들 수 없습니다. 따라서 i와 i+1만 비교하면 충분합니다.",
      interviewScript:
        "사전순 정렬의 성질을 이용하면, 만약 P가 Q의 접두어라면 사전순으로 P가 Q보다 앞에 있고 그 사이에 P로 시작하지 않는 다른 문자열이 끼어들 수 없습니다. 즉 바로 다음 원소인 i+1만 startsWith로 보면 충분합니다. 이론상 O(N log N)이지만, 부분 문자열 객체를 전혀 새로 할당하지 않아 100만 건 셔플 실측에서 HashSet보다 오히려 Java 1.43배, Python 3.74배 더 빠릅니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "원본 배열 순서 변경(방어적 복사 O(N) 필요) 및 온라인 스트림 처리 부적합.",
        },
        {
          cue: "전환 아이디어",
          text: "사전순 정렬 시 접두어 쌍은 반드시 인접 배치되므로 (i, i+1)만 startsWith 확인.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N log N·L)이나 substring 힙 할당 0건으로 1M 셔플 Java 447ms · Python 469ms 최속.",
        },
      ],
      pros: [
        "실측 최속: 1M 셔플 기준 HashSet 대비 Java 1.43x(447ms), Python 3.74x(469ms) 빠름",
        "제로 힙 할당: substring/slice 생성이 없어 GC 압력 최소화",
      ],
      cons: [
        "배열 순서 변경: 불변성 유지 시 phoneBook.clone() O(N) 복사 필요",
        "배치 전용: 정렬 완료 전 판별 불가해 실시간 단건 추가 API에는 부적합",
      ],
      snippetLang: "java",
      snippetCode: `String[] copy = phoneBook.clone();
Arrays.sort(copy);
for (int i = 0; i < copy.length - 1; i++) {
    if (copy[i + 1].startsWith(copy[i])) {
        return false;
    }
}
return true;`,
    },
    {
      id: "approach-3-hashset",
      stepLabel: "Approach 3 · 해시 접두어 조회",
      title: "HashSet 등록 후 1..L-1 접두어 슬라이스 탐색",
      verdict: "improved",
      timeComplexity: "O(N · L²)",
      spaceComplexity: "O(N · L)",
      summary:
        "전체 전화번호를 HashSet에 넣은 뒤, 각 번호마다 길이 1부터 len-1까지의 모든 접두어 부분 문자열을 잘라 HashSet에 존재하는지 조회합니다. L ≤ 20이므로 점근적으로 O(N) 계열입니다.",
      interviewScript:
        "해시 카테고리의 정석 풀이는 모든 번호를 HashSet에 넣어두고, 각 번호의 길이 1부터 L-1까지 접두어를 잘라 조회하는 방식입니다. 점근 표기상 L ≤ 20이 상수이므로 O(N)이지만, 실전에서는 번호당 최대 19번의 substring 객체 생성과 해시 계산이 발생하므로 N=100만·L=20 최악에서는 메모리·GC 비용이 상당히 큽니다. 면접에서는 이 둘의 점근 복잡도와 실제 할당 비용 트레이드오프까지 짚어주는 것이 중요합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "번호당 최대 19개 substring 힙 할당(1,900만 건)으로 GC·해싱 비용이 정렬을 역전.",
        },
        {
          cue: "전환 아이디어",
          text: "모든 번호를 Set에 적재 후 각 번호의 길이 1..L−1 진접두어만 조회.",
        },
        {
          cue: "복잡도 근거",
          text: "점근 O(N·L²)로 N이 극단적으로 커지면 유리하나 L=20·1M에선 정렬보다 1.4~3.7x 느림.",
        },
      ],
      pros: [
        "이론적 O(N) 계열: L이 매우 작고 N이 극대인 환경에서 점근 우위",
        "원본 불변성: 입력 배열 순서 유지 및 충돌 발견 즉시 조기 반환",
      ],
      cons: [
        "문자열 슬라이스 부하: 최대 1,900만 회 substring 할당으로 실측 속도 저하",
        "메모리 사용량 증가: 100만 개 문자열 HashSet 버킷 유지 비용 큼",
      ],
      snippetLang: "java",
      snippetCode: `Set<String> set = new HashSet<>((int) (phoneBook.length / 0.75f) + 1);
Collections.addAll(set, phoneBook);
for (String num : phoneBook) {
    for (int i = 1; i < num.length(); i++) {
        if (set.contains(num.substring(0, i))) {
            return false;
        }
    }
}
return true;`,
    },
  ],
  implementations: [
    {
      id: "java-sort",
      language: "java",
      approachId: "approach-2-sort",
      label: "Approach 2 · Arrays.sort 인접 비교 (실측 최속)",
      complexity: "O(N log N · L) time / O(N) clone",
      notes:
        "100만 건 무작위 셔플·20자리 데이터 실측 중앙값 447.04 ms로 HashSet(637.42 ms)보다 1.43배 빠릅니다. substring 객체 생성이 전혀 없어 GC 압력이 낮습니다.",
      code: `import java.util.Arrays;

public class Solution {
    public boolean solution(String[] phoneBook) {
        String[] copy = phoneBook.clone();
        Arrays.sort(copy);
        for (int i = 0; i < copy.length - 1; i++) {
            if (copy[i + 1].startsWith(copy[i])) {
                return false;
            }
        }
        return true;
    }
}`,
    },
    {
      id: "java-hashset",
      language: "java",
      approachId: "approach-3-hashset",
      label: "Approach 3 · HashSet 접두어 조회",
      complexity: "O(N · L²) time / O(N) space",
      notes:
        "초기 용량을 선할당해 리해싱을 막았으나 substring(0, i) 할당 비용 때문에 L=20, N=1,000,000에서는 정렬보다 느립니다. 해시 풀이를 요청받을 때 제시하는 정석 코드입니다.",
      code: `import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

public class Solution {
    public boolean solutionHash(String[] phoneBook) {
        Set<String> set = new HashSet<>((int) (phoneBook.length / 0.75f) + 1);
        Collections.addAll(set, phoneBook);
        for (String num : phoneBook) {
            for (int i = 1; i < num.length(); i++) {
                if (set.contains(num.substring(0, i))) {
                    return false;
                }
            }
        }
        return true;
    }
}`,
    },
    {
      id: "python-sort",
      language: "python",
      approachId: "approach-2-sort",
      label: "Approach 2 · sorted() 인접 비교 (실측 최속)",
      complexity: "O(N log N · L) time / O(N) space",
      notes:
        "CPython C-레벨 Timsort 덕분에 100만 건 셔플 데이터에서 469.31 ms로 set 슬라이싱(1756.02 ms)보다 약 3.74배 빠릅니다.",
      code: `def solution(phone_book: list[str]) -> bool:
    arr = sorted(phone_book)
    for i in range(len(arr) - 1):
        if arr[i + 1].startswith(arr[i]):
            return False
    return True`,
    },
    {
      id: "python-hash",
      language: "python",
      approachId: "approach-3-hashset",
      label: "Approach 3 · set 접두어 슬라이스 조회",
      complexity: "O(N · L²) time / O(N) space",
      notes:
        "코드가 간결하고 원본을 변경하지 않지만, 길이 20 기준 1,900만 회 문자열 슬라이스 생성으로 인해 실측 시간이 1.75초까지 늘어납니다.",
      code: `def solution_hash(phone_book: list[str]) -> bool:
    book = set(phone_book)
    for num in phone_book:
        for i in range(1, len(num)):
            if num[:i] in book:
                return False
    return True`,
    },
  ],
  dryRun: {
    title: "사전순 정렬 후 인접 startsWith 검증 (Dry-Run)",
    inputDescription: 'phone_book = ["12", "123", "1235", "567", "88"]',
    expectedOutput: "false",
    steps: [
      {
        step: 1,
        phase: "정렬",
        action: "Arrays.sort(copy)",
        state: '["12", "123", "1235", "567", "88"]',
        note: "사전순 정렬 완료(짧은 접두어가 항상 긴 문자열 직전에 배치)",
      },
      {
        step: 2,
        phase: "인접 비교",
        action: 'i = 0: "123".startsWith("12")',
        state: "true → 즉시 return false",
        note: "첫 번째 인접 쌍에서 접두어 충돌을 검출해 조기 종료",
      },
    ],
    resultSummary:
      '사전순 정렬 후 단 1회 인접 비교("123".startsWith("12"))만으로 접두어 충돌을 찾아 false를 반환했습니다.',
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 1000000,
      nCompletion: 0,
      nameLength: 20,
      uniqueNames: 1000000,
      duplicateEntries: 0,
      missingName: "true",
      description:
        "최대 제약 N=1,000,000, 길이 20자리 숫자 문자열(10000000000000000000 ~ +999999), 접두어 충돌 없음(최악 전수 검사)을 무작위 셔플(seed=42577)해 TimSort의 기정렬 run 이점을 제거한 공정 조건으로 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 3,
        measuredRuns: 10,
        testCases: [
          { caseName: "case1_prefix_true", n: 3, expected: "false", status: "PASS", note: "119 접두어 충돌" },
          { caseName: "case2_disjoint", n: 3, expected: "true", status: "PASS", note: "서로소 번호" },
          { caseName: "case3_chain", n: 5, expected: "false", status: "PASS", note: "연쇄 접두어 12->123->1235" },
          { caseName: "case4_min_n1", n: 1, expected: "true", status: "PASS", note: "최소 경계 N=1" },
          { caseName: "case6_max_1m_20len", n: 1000000, expected: "true", status: "PASS", note: "N=1,000,000 셔플 최악 스캔" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_arrays_sort",
            label: "Approach 2 · Arrays.sort (셔플 1M)",
            complexity: "O(N log N · L)",
            runs: 10,
            meanMs: 450.0331,
            medianMs: 447.0414,
            minMs: 398.7264,
            p95Ms: 496.5516,
            maxMs: 515.2807,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "approach3_hashset",
            label: "Approach 3 · HashSet + substring (셔플 1M)",
            complexity: "O(N · L²)",
            runs: 10,
            meanMs: 655.0047,
            medianMs: 637.4186,
            minMs: 561.3389,
            p95Ms: 757.6191,
            maxMs: 776.7249,
            ratioVsBest: "1.43x",
          },
        ],
        takeaway:
          "이론상 O(N·L²)인 HashSet(637.42 ms)보다 O(N log N·L)인 Arrays.sort(447.04 ms)가 1.43배 빠릅니다. L=20일 때 1,900만 개의 substring 객체 생성·해싱 비용이 정렬 비교 비용을 역전하기 때문입니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 2,
        measuredRuns: 10,
        testCases: [
          { caseName: "case1_prefix_true", n: 3, expected: "false", status: "PASS", note: "119 접두어 충돌" },
          { caseName: "case2_disjoint", n: 3, expected: "true", status: "PASS", note: "서로소 번호" },
          { caseName: "case3_chain", n: 5, expected: "false", status: "PASS", note: "연쇄 접두어" },
          { caseName: "case4_min_n1", n: 1, expected: "true", status: "PASS", note: "최소 경계 N=1" },
          { caseName: "case5_substring_not_prefix", n: 3, expected: "true", status: "PASS", note: "부분문자열 오탐 방지" },
          { caseName: "case6_max_1m_20len", n: 1000000, expected: "true", status: "PASS", note: "N=1,000,000 셔플 최악 스캔" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sorted",
            label: "Approach 2 · sorted + startswith (셔플 1M)",
            complexity: "O(N log N · L)",
            runs: 10,
            meanMs: 477.9095,
            medianMs: 469.3099,
            minMs: 442.0887,
            p95Ms: 531.4753,
            maxMs: 557.9288,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "approach3_hashset",
            label: "Approach 3 · set + slice 조회 (셔플 1M)",
            complexity: "O(N · L²)",
            runs: 10,
            meanMs: 1788.3342,
            medianMs: 1756.0245,
            minMs: 1553.136,
            p95Ms: 2047.2684,
            maxMs: 2121.6283,
            ratioVsBest: "3.74x",
          },
        ],
        takeaway:
          "Python에서는 C-레벨 sorted(469.31 ms)가 1,900만 회 슬라이스를 생성하는 set 풀이(1756.02 ms)보다 3.74배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "참고로 기정렬된 상태(1000...0 ~ +999999)에서는 TimSort가 단일 정렬 구간을 감지해 Java 12.85 ms, Python 54.85 ms로 동작하므로, 공정 비교를 위해 seed=42577 무작위 셔플 데이터를 별도 실측했습니다.",
      "HashSet 풀이가 느린 핵심 원인은 해시 조회 자체가 아니라 num.substring(0, i) / num[:i]로 인해 N×(L-1)개의 문자열 힙 객체가 새로 할당되기 때문입니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-why-sort-faster",
      title: "왜 O(N log N) 정렬이 O(N · L²) 해시보다 실제 100만 건에서 더 빠른가?",
      interviewerQuestion:
        "빅오 표기상 L이 상수면 해시가 O(N)이고 정렬이 O(N log N)인데, 왜 실제로는 정렬이 더 빠르게 나오나요?",
      intent: "빅오 표기 뒤에 숨은 상수 계수(L² ≈ 380)와 힙 객체 할당(GC) 비용을 분석할 수 있는지 평가",
      keyPoints: [
        "N = 1,000,000일 때 log₂ N ≈ 20이지만, HashSet 접두어 검사는 번호당 L-1=19번의 substring(길이 평균 10, 총 문자 복사 L²/2 ≈ 190바이트) + 19번의 hashCode 계산이 발생",
        "정렬은 기존 String 참조만 swap하므로 추가 문자열 힙 할당이 0건",
        "Java에서 HashSet을 최적화하려면 substring 대신 직접 CharSequence/롤링 해시(long)를 계산해 객체 할당을 없앨 수 있음",
      ],
      answerScript:
        "N=10⁶에서 log₂ N ≈ 20인 반면, HashSet 방식은 문자열마다 최대 19개의 substring 객체를 힙에 새로 할당하고 매번 해시를 재계산해 L² 상수가 붙습니다. 정렬은 기존 String 참조만 swap해 힙 할당이 없으며, 해시를 가속하려면 롤링 해시나 트라이(Trie)로 substring 생성을 없애야 합니다.",
      tradeoffNote: "숫자 길이 L이 19 이하라면 64비트 롤링 해시 또는 정수 패킹으로 객체 할당 0건의 O(N·L) 해시 구현이 가능합니다.",
    },
    {
      id: "fu-2-trie-and-streaming",
      title: "실시간으로 전화번호가 1건씩 추가되는 API라면 어떻게 설계하시겠습니까?",
      interviewerQuestion:
        "배치 배열이 아니라 사용자가 새 전화번호를 등록할 때마다 기존 번호들과 접두어 충돌이 없는지 실시간 검증해야 한다면 어떤 자료구조를 쓰겠습니까?",
      intent: "정적 배치(Sort)와 동적 온라인 삽입/조회(Trie / Radix Tree)의 아키텍처 전환 능력 확인",
      keyPoints: [
        "매 요청마다 100만 개를 정렬할 수 없으므로 트라이(Trie, 각 노드 자식은 '0'~'9' 10칸 배열) 도입",
        "삽입 시 ① 내려가는 도중 이미 isEndOfWord == true인 노드를 만나면 기존 번호가 내 접두어 ② 내 마지막 노드 도달 후 이미 자식 노드가 존재하면 내가 기존 번호의 접두어 → O(L) = 최대 20스텝에 판별",
        "메모리 최적화: 10칸 배열 대신 압축 트라이(Radix Tree/Patricia Trie) 또는 Redis/DB 인덱스 RANGE 쿼리(>= num AND < num + nextPrefix) 활용",
      ],
      answerScript:
        "실시간 API에서는 '0'~'9' 10진 트라이(Trie)를 써서 최대 20단계 탐색 중 기존 종료 노드를 지나거나 끝에 자식 노드가 있는지 확인해 O(L)에 판별합니다. 분산 DB 환경에서는 전화번호 B-Tree 인덱스에서 앞뒤 인접 레코드 2건만 RANGE 조회하면 정렬 인접 비교 성질을 O(log N)으로 유지할 수 있습니다.",
      tradeoffNote: "실무 DB에서는 인메모리 트라이 복제 대신 B-Tree 인접 2행 조회가 영속성과 동시성 제어(락) 면에서 유리합니다.",
    },
    {
      id: "fu-3-duplicate-numbers",
      title: "중복된 전화번호 입력이 허용되는 조건으로 바뀐다면?",
      interviewerQuestion:
        "문제 조건에서 '중복 번호는 없다'는 전제가 사라지고, 같은 번호가 2번 들어왔을 때 false(또는 허용)로 처리해야 한다면 기존 코드에 어떤 버그가 생기나요?",
      intent: "코드의 암묵적 전제 조건과 경계 버그 점검",
      keyPoints: [
        "정렬 풀이는 copy[i+1].startsWith(copy[i])가 동일 문자열에도 true를 반환하므로 중복을 충돌(false)로 판정함(중복 불허라면 그대로 안전, 중복 허용이면 equals 스킵 필요)",
        "HashSet 풀이는 1..len-1까지만 검사하므로 동일 문자열 중복이 들어가도 set이 1개로 합쳐져 true를 반환함(중복을 충돌로 보려면 입력 단계에서 !set.add(num) 체크 필수)",
      ],
      answerScript:
        "동일 번호를 충돌(false)로 본다면 HashSet 풀이는 1..len-1만 확인해 중복을 놓치므로 적재 시 `!set.add(num)` 체크를 추가해야 합니다. 반대로 동일 번호를 허용하고 진접두어만 막아야 한다면 정렬 풀이에서 `copy[i+1].equals(copy[i])`인 경우를 건너뛰어야 합니다.",
      tradeoffNote: "정렬과 HashSet의 중복 처리 동작이 정반대임을 짚어내는 것이 암묵적 가정 검증의 핵심입니다.",
    },
  ],
};
