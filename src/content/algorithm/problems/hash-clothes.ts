import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "hash-clothes",
  categoryId: "hash",
  title: "의상",
  level: 2,
  programmersId: "42578",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42578",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "카테고리별 조합 문제를 부분집합 백트래킹으로 풀다가 2^30 폭발에 빠지지 않고, '종류별 (개수 + 1) 곱셈 원리 - 1(공집합 제외)'의 조합론 수식과 HashMap 빈도 집계를 결합해 O(N)에 푸는 사고력을 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "5 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(2^K) → O(N log N) → O(N)",
    keyPattern: "HashMap 카테고리 빈도 집계 + 곱셈 원리 ∏(c_i + 1) - 1",
  },
  spec: {
    problemStatement: [
      "각 의상의 [이름, 종류] 쌍이 담긴 2차원 문자열 배열 clothes가 주어집니다. 서로 다른 조합의 의상을 착용하려 할 때, 가능한 총 조합 수를 구해야 합니다.",
      "각 의상 종류(카테고리)에서는 최대 1개의 의상만 선택할 수 있고, 선택하지 않는 것(0개)도 가능합니다. 단, 아무 의상도 전혀 착용하지 않는 경우(모든 종류에서 0개 선택)는 제외하고 최소 1개 이상의 의상을 입어야 합니다.",
      "같은 이름을 가진 의상은 중복해서 주어지지 않으므로 이름 중복 제거를 신경 쓸 필요는 없으며, 핵심은 카테고리별 의상 개수 c_1, c_2, ..., c_K를 센 뒤 각 카테고리마다 '착용 안 함' 1가지를 더해 (c_1 + 1) × (c_2 + 1) × ... × (c_K + 1) - 1을 계산하는 것입니다.",
    ],
    sampleCases: [
      {
        input:
          'clothes = [["yellow_hat", "headgear"], ["blue_sunglasses", "eyewear"], ["green_turban", "headgear"]]',
        output: "5",
        explanation:
          "headgear 2개(선택지 3가지), eyewear 1개(선택지 2가지) → 3 × 2 - 1 = 5가지 조합이 가능합니다.",
      },
      {
        input:
          'clothes = [["crow_mask", "face"], ["blue_sunglasses", "face"], ["smoky_makeup", "face"]]',
        output: "3",
        explanation: "face 종류만 3개 존재하므로 (3 + 1) - 1 = 3가지입니다.",
      },
    ],
    summary:
      "[이름, 종류] 배열에서 종류별 최대 1개씩, 전체 최소 1개 이상 의상을 고르는 경우의 수를 반환합니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    specSummary: {
      goal: "종류별 최대 1벌, 전체 최소 1벌 이상 착용하는 서로 다른 의상 조합 수 반환",
      input: "[의상 이름, 의상 종류] 2차원 배열 clothes (1 ≤ N ≤ 30)",
      output: "공집합을 제외한 총 의상 조합 수 (int)",
      keyConstraints: [
        "1 ≤ N ≤ 30",
        "이름 중복 없음",
        "종류별 최대 1개",
        "최소 1개 착용",
      ],
    },
    deductionFormula: {
      constraint: "N = 30 (최대 2³⁰ 분기)",
      budget: "O(2^N) 불가 → 10² 연산 이내",
      targetComplexity: "O(N)",
    },
    edgeCaseMatrix: [
      {
        caseName: "N = 1 최소 입력",
        sampleInput: '[["hat", "head"]]',
        handling: "(1 + 1) − 1 = 1 즉시 반환",
      },
      {
        caseName: "단일 카테고리",
        sampleInput: '[["a", "face"], ["b", "face"], ["c", "face"]]',
        handling: "카테고리 1개 빈도 3 → (3 + 1) − 1 = 3 반환",
      },
      {
        caseName: "전부 서로 다른 30개 종류",
        sampleInput: '[["item_0", "cat_0"], ..., ["item_29", "cat_29"]]',
        handling: "DFS 2³⁰ 시간 초과 방지 · 곱셈 원리로 1,073,741,823 (32비트 int 안전) 계산",
      },
      {
        caseName: "의상 이름 정보",
        sampleInput: '이름 무관, 종류만 참조',
        handling: "이름 중복이 없으므로 HashMap 키로 카테고리(clothes[i][1])만 집계",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: '빈도 1/3 · "headgear" ("yellow_hat")',
        arrayTitle: "clothes 카테고리 빈도 집계",
        items: [
          { value: "yellow_hat:headgear", state: "active" },
          { value: "blue_sunglasses:eyewear", state: "idle" },
          { value: "green_turban:headgear", state: "idle" },
        ],
        mapState: [{ key: "headgear", count: 1, delta: "inc" }],
        note: '신규 카테고리 "headgear" 등록 → 카운트 0 → 1 (+1)',
      },
      {
        step: 2,
        label: '빈도 2/3 · "eyewear" ("blue_sunglasses")',
        arrayTitle: "clothes 카테고리 빈도 집계",
        items: [
          { value: "yellow_hat:headgear", state: "done" },
          { value: "blue_sunglasses:eyewear", state: "active" },
          { value: "green_turban:headgear", state: "idle" },
        ],
        mapState: [
          { key: "headgear", count: 1 },
          { key: "eyewear", count: 1, delta: "inc" },
        ],
        note: '신규 카테고리 "eyewear" 등록 → 카운트 0 → 1 (+1)',
      },
      {
        step: 3,
        label: '빈도 3/3 · "headgear" ("green_turban")',
        arrayTitle: "clothes 카테고리 빈도 집계",
        items: [
          { value: "yellow_hat:headgear", state: "done" },
          { value: "blue_sunglasses:eyewear", state: "done" },
          { value: "green_turban:headgear", state: "active" },
        ],
        mapState: [
          { key: "headgear", count: 2, delta: "inc" },
          { key: "eyewear", count: 1 },
        ],
        note: '"headgear" 누적 카운트 1 → 2 (+1) · 집계 완료',
      },
      {
        step: 4,
        label: "곱셈 원리 · (2 + 1) × (1 + 1)",
        arrayTitle: "카테고리별 선택지 (안 입기 +1 포함)",
        items: [
          { value: "yellow_hat:headgear", state: "done" },
          { value: "blue_sunglasses:eyewear", state: "done" },
          { value: "green_turban:headgear", state: "done" },
        ],
        mapState: [
          { key: "headgear 선택지", count: 3, delta: "remain" },
          { key: "eyewear 선택지", count: 2, delta: "remain" },
          { key: "전체 곱", count: 6, delta: "inc" },
        ],
        note: "미착용 1가지를 더한 3 × 2 = 6가지 전체 조합 산출",
      },
      {
        step: 5,
        label: "공집합 제외 · 6 − 1 = 5 반환",
        arrayTitle: "최종 조합 수 확정",
        items: [
          { value: "yellow_hat:headgear", state: "done" },
          { value: "blue_sunglasses:eyewear", state: "done" },
          { value: "green_turban:headgear", state: "done" },
        ],
        mapState: [
          { key: "전체 곱", count: 6 },
          { key: "공집합 제외", count: 1, delta: "dec" },
          { key: "최종 조합", count: 5, delta: "remain" },
        ],
        note: "모두 미착용인 1가지를 빼고 최종 5 반환",
      },
    ],
    signature: {
      java: "int solution(String[][] clothes)",
      python: "def solution(clothes: list[list[str]]) -> int:",
    },
    inputOutput: {
      input: ["clothes: [의상 이름, 의상 종류] 길이 2 배열들의 목록 (1 ≤ N ≤ 30)"],
      output: "최소 1벌 이상 착용하는 서로 다른 조합의 개수 (int)",
    },
    constraints: [
      {
        label: "의상 총 개수 N",
        value: "1 ≤ N ≤ 30",
        implication: "30개 모두 서로 다른 종류일 때 답은 2³⁰ - 1 = 1,073,741,823 (32비트 int 범위 이내, DFS는 약 10억 회 호출로 시간 초과)",
      },
      {
        label: "문자열 길이",
        value: "1 ≤ len ≤ 20 (영문 소문자 및 '_')",
        implication: "해시 키 비교 비용은 작은 상수로 취급 가능",
      },
      {
        label: "이름 유일성",
        value: "같은 이름의 의상 중복 없음",
        implication: "의상 이름은 저장할 필요 없이 종류(clothes[i][1]) 빈도만 카운팅",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 함정: N=30이어도 백트래킹은 2³⁰으로 시간 초과",
      rationale: [
        "N ≤ 30이라는 작은 숫자만 보고 카테고리별 부분집합 DFS를 짜면, 30개가 전부 다른 종류일 때 2³⁰ - 1 ≈ 1.07 × 10⁹번 재귀 호출이 발생해 시간 초과합니다.",
        "반면 각 카테고리의 선택은 서로 독립이므로(착용 안 함 포함 c_i + 1가지) 곱셈 원리로 O(N)에 정확히 닫힌 식(Closed-form)을 얻을 수 있습니다.",
        "만약 N이 더 커진다면 곱셈 결과가 32비트 int를 넘길 수 있으므로 확장 질문에서는 long/BigInteger 오버플로까지 고려해야 합니다.",
      ],
    },
    edgeCases: [
      "N = 1 최소 입력: [[\"hat\", \"head\"]] → (1 + 1) - 1 = 1",
      "모든 의상이 1개 카테고리: N개 → (N + 1) - 1 = N",
      "모든 의상이 서로 다른 30개 카테고리: 2³⁰ - 1 = 1,073,741,823 (int 최댓값 2,147,483,647의 약 절반으로 안전하지만 N=31부터는 long 필수)",
      "의상 이름 무시: 같은 종류 내에서는 이름이 달라도 선택지 수(+1)에만 기여",
    ],
    examples: [
      {
        label: "예시 1 (복수 카테고리)",
        input: '[["yellow_hat", "headgear"], ["blue_sunglasses", "eyewear"], ["green_turban", "headgear"]]',
        output: "5",
        note: "(2+1)*(1+1)-1 = 5",
      },
      {
        label: "예시 2 (단일 카테고리)",
        input: '[["crow_mask", "face"], ["blue_sunglasses", "face"], ["smoky_makeup", "face"]]',
        output: "3",
        note: "(3+1)-1 = 3",
      },
      {
        label: "예시 3 (최대 분기 N=30 고유 카테고리)",
        input: '[["item_0", "cat_0"], ..., ["item_29", "cat_29"]]',
        output: "1073741823",
        note: "2^30 - 1 경계값 검증",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-dfs",
      stepLabel: "Approach 1 · Baseline",
      title: "카테고리별 조합 백트래킹 DFS",
      verdict: "baseline",
      timeComplexity: "O(∏(c_i + 1)) (최악 2^N ≈ 10⁹)",
      spaceComplexity: "O(N)",
      summary:
        "카테고리 목록을 만든 뒤 각 카테고리에서 '안 입음' 또는 k번 의상을 선택하며 리프 노드에서 전체 카운트를 +1 합니다.",
      interviewScript:
        "N ≤ 30 제약을 보면 무심코 카테고리별 백트래킹 DFS를 떠올릴 수 있습니다. 하지만 30개 의상이 모두 다른 종류일 때 가능한 조합 수가 2³⁰ - 1 ≈ 10억 7천만 개이므로, 리프를 일일이 세는 DFS는 무조건 시간 초과가 납니다. 우리에게 필요한 건 조합 목록이 아니라 개수이므로 곱셈 원리로 O(N)에 즉시 계산하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "N=30이 모두 다른 종류면 조합이 2³⁰−1 ≈ 10억 회에 달해 DFS 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "조합 열거를 버리고 카테고리별 (빈도 + 1) 곱셈 원리 − 1 수식으로 환원.",
        },
        {
          cue: "복잡도 근거",
          text: "O(∏(c_i+1)) 지수 시간 → 소규모 입력 검증 오라클로만 활용.",
        },
      ],
      pros: [
        "직관적 검증: 소규모 입력(N ≤ 15)에서 수식 정답 확인용 오라클로 유용",
        "조합 열거 가능: 실제 착장 리스트를 출력해야 할 때만 필요",
      ],
      cons: [
        "지수 시간 폭발: N=30 최악 케이스에서 10⁹회 이상 호출로 시간 초과",
        "불필요한 탐색: 개수만 요구하는 문제에서 모든 경로를 순회",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline (최악 2^30 탐색으로 시간 초과)
long countCombinations(List<Integer> counts, int idx) {
    if (idx == counts.size()) return 1;
    // 현재 카테고리 안 입기(1) + counts.get(idx)가지 중 택1
    long total = countCombinations(counts, idx + 1);
    for (int i = 0; i < counts.get(idx); i++) {
        total += countCombinations(counts, idx + 1);
    }
    return total;
}`,
    },
    {
      id: "approach-2-sort",
      stepLabel: "Approach 2 · 1차 개선",
      title: "카테고리 문자열 정렬 후 연속 구간 카운팅",
      verdict: "improved",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      summary:
        "clothes[i][1] 카테고리 문자열만 추출해 정렬한 뒤, 같은 카테고리가 연속으로 등장하는 횟수 cnt를 세어 (cnt + 1)을 누적 곱합니다.",
      interviewScript:
        "HashMap 할당 없이 풀어야 한다면 종류 문자열만 뽑아 정렬한 뒤 연속 구간의 길이를 세어 (cnt + 1)을 곱할 수 있습니다. N ≤ 30에서는 해시 테이블 초기화 오버헤드가 없어서 아주 빠르지만, N이 수만 이상으로 커지면 O(N log N) 정렬 비용이 발생하므로 일반성과 확장성 면에서는 HashMap 집계가 정석입니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "N이 커지면 O(N log N) 정렬 비용이 생기고 카테고리별 조건 확장이 불편.",
        },
        {
          cue: "전환 아이디어",
          text: "정렬 대신 HashMap으로 종류별 빈도를 O(N) 단일 패스로 즉시 집계.",
        },
        {
          cue: "복잡도 근거",
          text: "N ≤ 30 극소 입력에선 Java 0.008 ms로 빠르나 대규모 확장성은 O(N) 열세.",
        },
      ],
      pros: [
        "초소형 입력 속도: N=30에서 해시 할당이 없어 Java 0.0081 ms로 최속",
        "낮은 구조 복잡도: 문자열 배열 정렬 + 연속 카운트만으로 완결",
      ],
      cons: [
        "대규모 확장 열세: N 증가 시 O(N log N) 정렬 비용 누적",
        "조건 확장 불편: 필수/금기 카테고리 같은 규칙 추가 시 조회 비효율",
      ],
      snippetLang: "java",
      snippetCode: `String[] cats = new String[clothes.length];
for (int i = 0; i < clothes.length; i++) cats[i] = clothes[i][1];
Arrays.sort(cats);
int ans = 1, cnt = 1;
for (int i = 1; i < cats.length; i++) {
    if (cats[i].equals(cats[i - 1])) cnt++;
    else { ans *= (cnt + 1); cnt = 1; }
}
return ans * (cnt + 1) - 1;`,
    },
    {
      id: "approach-3-hashmap",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "HashMap 카테고리 빈도 집계 + 곱셈 원리",
      verdict: "optimal",
      timeComplexity: "O(N) 평균",
      spaceComplexity: "O(K) (K ≤ N, 카테고리 수)",
      summary:
        "HashMap<String, Integer>로 종류별 빈도를 누적한 뒤, 모든 빈도에 대해 ans *= (cnt + 1)을 곱하고 마지막에 1(전부 미착용)을 빼서 반환합니다.",
      interviewScript:
        "최적 풀이는 HashMap에 카테고리별 개수를 O(N)으로 집계한 뒤, 각 카테고리에서 '안 입는 경우' 1을 더해 모두 곱하고 마지막에 아무것도 입지 않은 1가지를 빼는 것입니다. 코드는 매우 간결하며 N이 커져도 선형 시간을 유지합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "N ≤ 30 극소 입력에선 HashMap 버킷 할당 비용이 미세하게 존재.",
        },
        {
          cue: "전환 아이디어",
          text: "종류별 빈도 + 1(미착용)의 곱에서 공집합 1을 빼는 닫힌 수식을 O(N) 집계.",
        },
        {
          cue: "복잡도 근거",
          text: "평균 O(N) 시간 · O(K) 공간(Python 0.0026 ms)으로 입력 증가에도 선형 유지.",
        },
      ],
      pros: [
        "선형 확장성: 평균 O(N) 시간 · O(K) 공간 (Python 0.0026 ms)",
        "확장 용이성: Map 구조 덕분에 필수/제외 카테고리 규칙 추가에 유리",
      ],
      cons: [
        "초기 할당 비용: N ≤ 30에선 Java HashMap 버킷 생성으로 0.013 ms(정렬 0.008 ms)",
        "독립성 가정: 금기 의상 쌍처럼 카테고리 간 종속성이 생기면 공식 깨짐",
      ],
      snippetLang: "java",
      snippetCode: `Map<String, Integer> counts = new HashMap<>((int) (clothes.length / 0.75f) + 1);
for (String[] item : clothes) {
    counts.merge(item[1], 1, Integer::sum);
}
int ans = 1;
for (int cnt : counts.values()) {
    ans *= (cnt + 1);
}
return ans - 1;`,
    },
  ],
  implementations: [
    {
      id: "java-hashmap",
      language: "java",
      approachId: "approach-3-hashmap",
      label: "Approach 3 · HashMap 빈도 집계 (권장)",
      complexity: "평균 O(N) time / O(K) space",
      notes:
        "merge(category, 1, Integer::sum)으로 카테고리 빈도를 집계하고 (cnt + 1) 누적 곱에서 1을 감산합니다. N=30 전원 고유 카테고리(1,073,741,823)까지 int 범위 내 정확 통과를 검증했습니다.",
      code: `import java.util.HashMap;
import java.util.Map;

public class Solution {
    public int solution(String[][] clothes) {
        Map<String, Integer> counts = new HashMap<>((int) (clothes.length / 0.75f) + 1);
        for (String[] item : clothes) {
            counts.merge(item[1], 1, Integer::sum);
        }
        int ans = 1;
        for (int cnt : counts.values()) {
            ans *= (cnt + 1);
        }
        return ans - 1;
    }
}`,
    },
    {
      id: "java-sort",
      language: "java",
      approachId: "approach-2-sort",
      label: "Approach 2 · 카테고리 정렬 구간 카운팅",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "N ≤ 30 제약에서 HashMap 버킷/Entry 객체 생성을 피하기 때문에 마이크로벤치마크상 0.0081 ms로 가장 빠릅니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int solutionSort(String[][] clothes) {
        String[] cats = new String[clothes.length];
        for (int i = 0; i < clothes.length; i++) {
            cats[i] = clothes[i][1];
        }
        Arrays.sort(cats);
        int ans = 1;
        int cnt = 1;
        for (int i = 1; i < cats.length; i++) {
            if (cats[i].equals(cats[i - 1])) {
                cnt++;
            } else {
                ans *= (cnt + 1);
                cnt = 1;
            }
        }
        return ans * (cnt + 1) - 1;
    }
}`,
    },
    {
      id: "python-dict",
      language: "python",
      approachId: "approach-3-hashmap",
      label: "Approach 3 · dict 빈도 집계 (권장)",
      complexity: "평균 O(N) time / O(K) space",
      notes:
        "dict 단일 집계는 N=30 기준 0.0026 ms로 Python 내에서도 가장 빠르고 간결합니다.",
      code: `def solution(clothes: list[list[str]]) -> int:
    counts: dict[str, int] = {}
    for _, category in clothes:
        counts[category] = counts.get(category, 0) + 1
    ans = 1
    for cnt in counts.values():
        ans *= cnt + 1
    return ans - 1`,
    },
    {
      id: "python-sort",
      language: "python",
      approachId: "approach-2-sort",
      label: "Approach 2 · sorted() 구간 카운팅",
      complexity: "O(N log N) time / O(N) space",
      notes:
        "카테고리만 뽑아 정렬한 뒤 연속 동일 카테고리를 묶어 곱셈 원리를 적용합니다.",
      code: `def solution_sort(clothes: list[list[str]]) -> int:
    cats = sorted(c[1] for c in clothes)
    ans = 1
    cnt = 1
    for i in range(1, len(cats)):
        if cats[i] == cats[i - 1]:
            cnt += 1
        else:
            ans *= cnt + 1
            cnt = 1
    return ans * (cnt + 1) - 1`,
    },
  ],
  dryRun: {
    title: "HashMap 집계 + 곱셈 원리 상태 추적 (Dry-Run)",
    inputDescription:
      'clothes = [["yellow_hat", "headgear"], ["blue_sunglasses", "eyewear"], ["green_turban", "headgear"]]',
    expectedOutput: "5",
    steps: [
      {
        step: 1,
        phase: "빈도 집계",
        action: 'category = "headgear"',
        state: '{ "headgear": 1 }',
        note: "첫 번째 모자 등록",
      },
      {
        step: 2,
        phase: "빈도 집계",
        action: 'category = "eyewear"',
        state: '{ "headgear": 1, "eyewear": 1 }',
        note: "안경 카테고리 등록",
      },
      {
        step: 3,
        phase: "빈도 집계",
        action: 'category = "headgear"',
        state: '{ "headgear": 2, "eyewear": 1 }',
        note: "모자 카테고리 2로 누적",
      },
      {
        step: 4,
        phase: "곱셈 원리",
        action: "ans = 1 * (2 + 1) * (1 + 1)",
        state: "ans = 6",
        note: "안 입는 경우(∅, ∅) 1가지를 포함한 전체 선택지 6가지",
      },
      {
        step: 5,
        phase: "공집합 제외",
        action: "return ans - 1",
        state: "return 5",
        note: "아무것도 입지 않은 1가지 제외",
      },
    ],
    resultSummary: "3개 원소 순회 + 2개 카테고리 곱셈 후 -1 보정으로 정확히 5를 계산했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 30,
      nCompletion: 30,
      nameLength: 6,
      uniqueNames: 30,
      duplicateEntries: 0,
      missingName: "1073741823",
      description:
        "최대 제약 N=30에서 30개 의상이 모두 서로 다른 카테고리(cat_0..cat_29, 최대 문자열 길이 6)에 속해 백트래킹 시 2³⁰ 분기가 발생하고 정답이 32비트 int 최대 근접값 1,073,741,823이 되는 최악 경계로 검증했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "5", status: "PASS", note: "headgear 2, eyewear 1" },
          { caseName: "case2_single_cat", n: 3, expected: "3", status: "PASS", note: "face 3 단일 카테고리" },
          { caseName: "case5_max_n30_all_distinct", n: 30, expected: "1073741823", status: "PASS", note: "N=30 고유 카테고리(2^30-1)" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort",
            label: "Approach 2 · Arrays.sort (N=30)",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 0.0087,
            medianMs: 0.0081,
            minMs: 0.008,
            p95Ms: 0.0092,
            maxMs: 0.0189,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "approach3_hashmap",
            label: "Approach 3 · HashMap (N=30)",
            complexity: "O(N) 평균",
            runs: 20,
            meanMs: 0.0163,
            medianMs: 0.0131,
            minMs: 0.0108,
            p95Ms: 0.0206,
            maxMs: 0.0802,
            ratioVsBest: "1.62x",
          },
        ],
        takeaway:
          "두 풀이 모두 0.02 ms 미만으로 즉시 실행됩니다. N=30이라는 극소 입력에서는 HashMap 버킷 할당 오버헤드가 상대적으로 드러나지만, N이 커지면 O(N) HashMap이 우세합니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "5", status: "PASS", note: "headgear 2, eyewear 1" },
          { caseName: "case2_single_cat", n: 3, expected: "3", status: "PASS", note: "face 3 단일 카테고리" },
          { caseName: "case3_min_n1", n: 1, expected: "1", status: "PASS", note: "최소 경계 N=1" },
          { caseName: "case4_multi_cat", n: 4, expected: "11", status: "PASS", note: "t1=2, t2=1, t3=1" },
          { caseName: "case5_max_n30_all_distinct", n: 30, expected: "1073741823", status: "PASS", note: "N=30 고유 카테고리(2^30-1)" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_sort",
            label: "Approach 2 · sorted (N=30)",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 0.0032,
            medianMs: 0.0032,
            minMs: 0.0031,
            p95Ms: 0.0034,
            maxMs: 0.0037,
            ratioVsBest: "1.23x",
          },
          {
            approachKey: "approach3_dict",
            label: "Approach 3 · dict 빈도 집계 (N=30)",
            complexity: "O(N) 평균",
            runs: 20,
            meanMs: 0.0026,
            medianMs: 0.0026,
            minMs: 0.0025,
            p95Ms: 0.0027,
            maxMs: 0.0028,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서는 dict 빈도 집계가 0.0026 ms(2.6 μs)로 가장 빠르고 안정적입니다.",
      },
    ],
    interpretationNotes: [
      "마이크로초 단위의 초고속 연산이므로 워밍업을 10회 수행한 뒤 20회 측정해 JIT/캐시 예열 후의 순수 연산 시간을 기록했습니다.",
      "N=30일 때 결과가 2³⁰ - 1 = 1,073,741,823임을 직접 확인해 Java 32비트 int 오버플로가 문제 제약 범위 안에서는 발생하지 않음을 검증했습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-overflow",
      title: "의상 수 N이 100개로 늘어나고 모듈러 연산(10⁹+7)이 추가된다면?",
      interviewerQuestion:
        "N 상한이 30이 아니라 100,000으로 늘어나면 어떤 문제가 발생하고 어떻게 수정해야 하나요?",
      intent: "정수 오버플로 감지와 모듈러 곱셈 처리 능력 검증",
      keyPoints: [
        "N = 31만 되어도 2³¹ - 1 이상이 될 수 있어 32비트 signed int 오버플로 발생 → 최소 long, 일반적으론 문제에서 요구하는 MOD(예: 1,000,000,007) 나머지 연산 또는 BigInteger 필요",
        "주의: 마지막에 '- 1'을 할 때 ans가 0(MOD 배수)이면 음수(-1)가 되므로 `(ans - 1 + MOD) % MOD`로 양수 정규화 필수",
      ],
      answerScript:
        "N이 31 이상이면 32비트 int가 오버플로되므로 누적 곱 매 단계마다 `(ans * (cnt + 1)) % MOD`를 적용합니다. 마지막에 1을 뺄 때 `ans == 0`이면 음수가 되므로 `(ans - 1 + MOD) % MOD`로 양수 정규화합니다.",
      tradeoffNote: "정확한 임의 정밀도 정수 반환이 필요하면 Java BigInteger나 Python int를 쓰되, 곱셈 비용이 결과 자릿수에 비례함을 인지해야 합니다.",
    },
    {
      id: "fu-2-mandatory-category",
      title: "특정 카테고리(예: 하의)는 반드시 1벌 이상 입어야 한다는 조건이 붙으면?",
      interviewerQuestion:
        "전체 중 최소 1벌이 아니라, '상의와 하의는 반드시 착용하고, 나머지 액세서리류는 선택사항'이라는 규칙이 추가된다면 어떻게 바꿀까요?",
      intent: "도메인 규칙 변경에 따른 수식 변형 능력 확인",
      keyPoints: [
        "필수 카테고리 집합 M에 속한 종류는 '안 입음' 선택지가 없으므로 (cnt + 1)이 아니라 cnt를 그대로 곱함",
        "필수 카테고리의 빈도가 0이면 가능한 조합은 즉시 0 반환",
        "필수 카테고리가 하나 이상 존재해 최소 1벌 착용이 이미 보장된다면 마지막 '- 1'(공집합 제거)은 빼지 않아야 함",
      ],
      answerScript:
        "필수 카테고리는 미착용 선택지를 제외해 `cnt`만 곱하고, 입력에 필수 카테고리가 없으면 즉시 0을 반환합니다. 필수 카테고리가 1개 이상이면 공집합이 불가능하므로 마지막 `- 1` 보정을 제거합니다.",
      tradeoffNote: "필수 카테고리 존재 여부에 따라 마지막 `- 1` 제거 여부가 달라지는 경계 조건을 짚는 것이 핵심입니다.",
    },
    {
      id: "fu-3-mutual-exclusion",
      title: "서로 어울리지 않는 의상 쌍(금기 조합) 제약이 추가된다면?",
      interviewerQuestion:
        "만약 '특정 모자와 특정 안경은 같이 쓸 수 없다'는 금기 쌍 리스트가 함께 주어진다면 단순 곱셈 원리로 풀 수 있을까요?",
      intent: "독립성 가정이 깨질 때 포함-배제 원리 또는 DP/그래프로 전환하는 한계 인식 평가",
      keyPoints: [
        "카테고리 간 선택이 독립이 아니게 되므로 단순 곱셈 ∏(cnt + 1) 적용 불가",
        "금기 쌍 K개가 적다면 포함-배제 원리(전체 - 위반1 + 위반2...)로 O(2^K) 보정, 또는 카테고리 순서대로 상태를 정의하는 비트마스크/DP로 전환",
      ],
      answerScript:
        "금기 쌍이 생기면 카테고리 간 선택 독립성이 깨져 단순 곱셈 원리를 쓸 수 없습니다. 금기 쌍 K개가 적으면 포함-배제 원리로 O(2^K) 보정하고, 제약이 많으면 이전 선택 상태를 키로 두는 DP나 백트래킹으로 전환합니다.",
      tradeoffNote: "곱셈 원리가 '카테고리 간 독립성' 위에서 성립함을 역으로 설명하면 설계 근거가 명확해집니다.",
    },
  ],
};
