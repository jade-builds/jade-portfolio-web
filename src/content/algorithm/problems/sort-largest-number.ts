import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "sort-largest-number",
  categoryId: "sort",
  title: "가장 큰 수",
  level: 2,
  programmersId: "42746",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42746",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "두 문자열 결합 비교(b+a vs a+b)의 수학적 전이성(Transitivity)을 증명하고, '000' → '0' 선행 0 엣지 케이스 및 Java 무할당 비교자·Python 3회 반복 키 최적화를 실측 검증합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(N! · N) (순열) → O(N log N) (결합 비교자) → O(N log N) (무할당/반복키)",
    keyPattern: "커스텀 Comparator (문자열 결합 순서 비교)",
  },
  spec: {
    problemStatement: [
      "0 또는 양의 정수로 구성된 배열 numbers가 주어질 때, 이 수들을 임의의 순서로 이어 붙여 만들 수 있는 가장 큰 정수를 문자열 형태로 반환해야 합니다.",
      "배열 길이는 1 이상 100,000 이하이며 각 원소는 0 이상 1,000 이하의 정수입니다. 결과 문자열이 매우 길어져 64비트 정수형으로도 표현할 수 없기 때문에 반드시 문자열로 반환합니다.",
      "핵심 함정은 입력의 모든 원소가 0인 경우(예: [0, 0, 0])입니다. 단순 결합 시 '000'이 되지만 유효한 정수 표기인 '0'으로 정규화해 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: "numbers = [6, 10, 2]",
        output: '"6210"',
        explanation:
          "가능한 배치 중 '6', '2', '10' 순서로 이어 붙인 '6210'이 가장 큽니다.",
      },
      {
        input: "numbers = [3, 30, 34, 5, 9]",
        output: '"9534330"',
        explanation:
          "접두사가 같은 '3', '30', '34'는 '34' > '3' > '30' 순으로 배치되어야 '34330'이 되어 최댓값 '9534330'을 만듭니다.",
      },
      {
        input: "numbers = [0, 0, 0]",
        output: '"0"',
        explanation:
          "모든 원소가 0이므로 정렬 후 첫 원소가 '0'입니다. '000' 대신 단일 '0'을 반환합니다.",
      },
    ],
    summary:
      "음이 아닌 정수 배열을 이어 붙여 만들 수 있는 가장 큰 수 문자열을 구하는 커스텀 정렬 문제입니다. 결합 비교자 정당성과 '000' → '0' 예외 처리가 핵심입니다.",
    specSummary: {
      goal: "정수들을 이어 붙여 만들 수 있는 가장 큰 수 문자열 반환",
      input: "numbers: 0 이상 1,000 이하 정수 배열 (1 ≤ N ≤ 100,000)",
      output: "최대 결합 결과 숫자 문자열 (전원 0이면 \"0\")",
      keyConstraints: [
        "1 ≤ N ≤ 100,000",
        "0 ≤ num ≤ 1,000",
        "64비트 정수 오버플로",
        "전원 0 → \"0\" 정규화",
      ],
    },
    deductionFormula: {
      constraint: "N = 100,000 (최대 40만 자리)",
      budget: "O(N!) 불가 → 비교 정렬 이내",
      targetComplexity: "O(N log N · D)",
    },
    edgeCaseMatrix: [
      {
        caseName: "전원 0 입력",
        sampleInput: "[0, 0, 0]",
        handling: "정렬 후 strs[0] == \"0\"이면 \"000\" 대신 즉시 \"0\" 반환",
      },
      {
        caseName: "단일 원소 0",
        sampleInput: "[0]",
        handling: "선행 0 분기 통과해 \"0\" 반환 (BigInteger 파싱 불필요)",
      },
      {
        caseName: "접두어·자릿수 경계",
        sampleInput: "[1000, 100, 10, 1]",
        handling: "결합 비교(b+a vs a+b)로 짧은 \"1\" 최우선 → \"1101001000\"",
      },
      {
        caseName: "Strict Weak Ordering",
        sampleInput: "동일 문자열 또는 순환 비교",
        handling: "a+b vs b+a 전이성 보장으로 TimSort IllegalArgumentException 방지",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "문자열 변환 · int[] → String[]",
        arrayTitle: "numbers 문자열 변환 결과",
        items: [
          { value: "6", state: "active" },
          { value: "10", state: "active" },
          { value: "2", state: "active" },
        ],
        mapState: [{ key: "변환 길이", count: 3, delta: "inc" }],
        note: "각 정수를 문자열 [\"6\", \"10\", \"2\"]로 변환",
      },
      {
        step: 2,
        label: "결합 비교 1 · \"6\" vs \"10\"",
        arrayTitle: "커스텀 비교자 (b+a vs a+b)",
        items: [
          { value: "6", state: "active" },
          { value: "10", state: "active" },
          { value: "2", state: "idle" },
        ],
        mapState: [
          { key: "6+10", count: 610, delta: "inc" },
          { key: "10+6", count: 106 },
        ],
        note: "\"610\" > \"106\" → \"6\"이 \"10\"보다 앞에 위치",
      },
      {
        step: 3,
        label: "결합 비교 2 · \"10\" vs \"2\"",
        arrayTitle: "커스텀 비교자 (b+a vs a+b)",
        items: [
          { value: "6", state: "done" },
          { value: "10", state: "active" },
          { value: "2", state: "active" },
        ],
        mapState: [
          { key: "2+10", count: 210, delta: "inc" },
          { key: "10+2", count: 102 },
        ],
        note: "\"210\" > \"102\" → \"2\"가 \"10\"보다 앞에 위치",
      },
      {
        step: 4,
        label: "결합 비교 3 · \"6\" vs \"2\" 정렬 완료",
        arrayTitle: "정렬 확정 순서 [\"6\", \"2\", \"10\"]",
        items: [
          { value: "6", state: "active" },
          { value: "2", state: "active" },
          { value: "10", state: "done" },
        ],
        mapState: [
          { key: "6+2", count: 62, delta: "inc" },
          { key: "2+6", count: 26 },
        ],
        note: "\"62\" > \"26\" → 최종 내림차순 배열 [\"6\", \"2\", \"10\"] 확정",
      },
      {
        step: 5,
        label: "선행 \"0\" 검증 및 결합 반환",
        arrayTitle: "최종 결합 문자열 \"6210\"",
        items: [
          { value: "6", state: "missing" },
          { value: "2", state: "missing" },
          { value: "10", state: "missing" },
        ],
        mapState: [{ key: "strs[0] != \"0\"", count: 6210, delta: "remain" }],
        note: "첫 원소 \"6\" ≠ \"0\" 확인 후 join(\"6\", \"2\", \"10\") → \"6210\" 반환",
      },
    ],
    signature: {
      java: "String solve(int[] numbers)",
      python: "def solve(numbers: list[int]) -> str:",
    },
    inputOutput: {
      input: [
        "numbers: 0 이상 1,000 이하 정수의 배열 (1 ≤ N ≤ 100,000)",
      ],
      output: "가장 큰 조합 결과를 나타내는 숫자 문자열 (모두 0이면 \"0\")",
    },
    constraints: [
      {
        label: "배열 길이 N",
        value: "1 ≤ N ≤ 100,000",
        implication: "전체 순열 O(N!) 불가 → 전순서(Total Order)를 만족하는 O(N log N) 커스텀 정렬 필수",
      },
      {
        label: "원소 크기",
        value: "0 ≤ num ≤ 1,000",
        implication: "최대 4자리(1~4자)이므로 Python에서 `s * 3` 키 확장이 0..1000 모든 쌍에서 결합 비교와 동치",
      },
      {
        label: "출력 타입",
        value: "String (최대 40만 자리)",
        implication: "정수 파싱(Integer/Long) 시 오버플로 발생 → 문자열 결합 유지, 단 선행 '0' 중복만 '0'으로 축약",
      },
      {
        label: "비교자 규약",
        value: "Strict Weak Ordering",
        implication: "a+b vs b+a 비교는 수치 크기 `(a*10^len(b) + b)` 비교와 동치여서 전이성이 수학적으로 보장됨",
      },
    ],
    complexityDeduction: {
      headline: "두 문자열 결합 비교 `b+a` vs `a+b`의 전이성 증명과 O(N log N) 정렬",
      rationale: [
        "단순 문자열 내림차순으로는 '30' > '3'이 되어 '303' < '330' 반례에 걸립니다. 따라서 두 문자열 a, b를 앞뒤로 붙인 `a+b`와 `b+a`를 직접 비교해야 합니다.",
        "두 결합 문자열 `a+b`와 `b+a`는 길이가 `len(a)+len(b)`로 항상 동일하므로, 사전식 비교 결과가 실제 정수 크기 `a·10^{len(b)} + b` 대소 비교와 100% 일치합니다. 실수 부등식 `a/(10^{len(a)}-1) > b/(10^{len(b)}-1)`(무한 반복 소수)에 대응하므로 반사·반대칭·전이성이 엄밀히 성립합니다.",
        "매 비교마다 `b+a` 문자열을 새로 할당하는 대신, Java에서는 인덱스 접근 기반 무할당 비교자로 GC 부담을 줄이고(59.63 ms → 33.20 ms), Python에서는 원소가 0..1000(최대 4자리)일 때 `s * 3` 키 정렬이 0..1000의 모든 1,002,001쌍에서 완전히 동치임을 전수 검증해 6.09배 가속을 얻었습니다.",
      ],
    },
    edgeCases: [
      "전원 0 입력([0, 0, 0] → \"0\"): 정렬 후 맨 앞 원소 `strs[0].equals(\"0\")`이면 즉시 \"0\" 반환 (\"000\" 방지)",
      "단일 원소 [0] → \"0\", [1000] → \"1000\"",
      "10의 거듭제곱 경계([1000, 100, 10, 1]): 모두 앞자리가 '1'이지만 짧은 '1'이 가장 먼저 와서 \"1101001000\" 형성",
      "Java 비교자 일관성: 0..1000 범위에 `s.repeat(3)`만 쓰면 `1000`과 `10` 비교 등에서 길이 차이가 나지만 `b+a` / 무할당 순회 비교자는 자릿수 제한 없이 전이성 보장",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "numbers = [6, 10, 2]",
        output: '"6210"',
        note: "6 > 2 > 10 순 배치",
      },
      {
        label: "예시 2 (접두어 충돌)",
        input: "numbers = [3, 30, 34, 5, 9]",
        output: '"9534330"',
        note: "34+3 > 3+34, 3+30 > 30+3",
      },
      {
        label: "예시 3 (전원 0 정규화)",
        input: "numbers = [0, 0, 0]",
        output: '"0"',
        note: "선행 '0'이 최댓값이면 모든 원소가 '0'",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-permutation",
      stepLabel: "Approach 1 · Baseline",
      title: "전체 순열 생성 후 최댓값 비교",
      verdict: "baseline",
      timeComplexity: "O(N! · N)",
      spaceComplexity: "O(N)",
      summary:
        "가능한 모든 원소 순열을 생성해 이어 붙인 문자열 중 사전순/수치상 최댓값을 고릅니다.",
      interviewScript:
        "가장 직관적으로는 모든 배치 순열을 만들어 비교할 수 있지만 N ≤ 100,000에서 O(N!)은 불가능합니다. 인접한 두 원소 a, b의 상대 순서가 전체 자릿수 기여도에서 독립적임을 이용해 O(N log N) 커스텀 정렬로 전환하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "전체 순열 생성은 N=11만 넘어도 O(N!)으로 즉시 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "두 수의 앞뒤 결합 대소(a+b vs b+a)가 전이성을 만족하므로 커스텀 정렬 적용.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N!·N)이라 제출 불가 · N ≤ 8 검증용 오라클(Oracle)로만 활용.",
        },
      ],
      pros: [
        "정당성 검증: 소규모 입력(N ≤ 8)에서 비교자 오라클로 활용",
      ],
      cons: [
        "조합 폭발: N ≥ 11부터 즉시 시간 초과 확정",
      ],
      snippetLang: "python",
      snippetCode: `# Baseline (N <= 8 검증용)
from itertools import permutations
best = max("".join(map(str, p)) for p in permutations(numbers))`,
    },
    {
      id: "approach-2-concat-cmp",
      stepLabel: "Approach 2 · 1차 개선 (표준)",
      title: "문자열 결합 `(b + a).compareTo(a + b)` 커스텀 정렬",
      verdict: "improved",
      timeComplexity: "O(N log N · D) (D = 평균 자릿수 ≤ 4)",
      spaceComplexity: "O(N · D)",
      summary:
        "정수를 문자열로 변환한 뒤 두 문자열을 앞뒤로 이어 붙인 결과를 직접 비교해 내림차순 정렬합니다.",
      interviewScript:
        "표준적인 해법은 각 숫자를 문자열로 바꾼 뒤 `(b + a).compareTo(a + b)` 비교자로 정렬하는 것입니다. 길이가 같아진 두 결합 문자열의 사전순 비교는 수치 크기 비교와 동일해 TimSort의 전이성 조건을 만족합니다. 정렬 후 첫 원소가 '0'이면 전부 '0'이라는 뜻이므로 '0'을 반환하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "비교마다 새 문자열(b+a, a+b)을 힙에 할당해 10만 건 정렬 시 GC 부담 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "길이 동일 결합 문자열 (b+a).compareTo(a+b)로 엄밀한 전순서 내림차순 정렬.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N log N·D) (D≤4) 통과 · 단 Java 59.63 ms, Python cmp_to_key 220.69 ms.",
        },
      ],
      pros: [
        "자릿수 독립: 원소 크기 제한(≤1,000)이 사라져도 100% 동작",
        "구현 단순: 람다 한 줄로 라이브코딩에서 즉시 설명·작성 가능",
      ],
      cons: [
        "임시 객체 할당: 비교당 2개 문자열 생성(Java 59.63 ms, Python 220.69 ms)",
      ],
      snippetLang: "java",
      snippetCode: `Arrays.sort(strs, (a, b) -> (b + a).compareTo(a + b));
if (strs[0].equals("0")) return "0";`,
    },
    {
      id: "approach-3-zero-alloc-and-key",
      stepLabel: "Approach 3 · 최적 풀이 (할당/키 최적화)",
      title: "Java 무할당 인덱스 비교자 / Python `s * 3` 키 정렬",
      verdict: "optimal",
      timeComplexity: "O(N log N · D)",
      spaceComplexity: "O(N · D)",
      summary:
        "Java에서는 새 String을 만들지 않고 가상 결합 인덱스 `0..la+lb-1`를 순회 비교해 1.80배 가속하고, Python에서는 `cmp_to_key` 콜백 대신 C 레벨 정렬을 활용하는 `key=lambda s: s * 3`으로 6.09배 가속합니다.",
      interviewScript:
        "성능을 한 단계 더 끌어올리면, Java 비교자 내부에서 `b+a` 문자열을 매번 new String으로 생성하는 대신 두 문자열 길이를 합한 가상의 인덱스를 돌며 `charAt`으로 직접 비교하면 할당이 0건이 됩니다. Python에서는 `cmp_to_key`가 매 비교마다 파이썬 함수를 호출해 느리므로, 원소 상한 1000(최대 4자리)에 대해 `s * 3` 키 변환이 0..1000 모든 쌍에서 `a+b > b+a`와 정확히 일치함을 이용해 C 레벨 정렬 속도를 그대로 활용할 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Python s*3 트릭은 원소 최대 자릿수(≤4) 제약에 의존해 임의 길이에선 불가.",
        },
        {
          cue: "전환 아이디어",
          text: "Java는 가상 인덱스 charAt 무할당 비교, Python은 C 레벨 키(s*3) 정렬 전환.",
        },
        {
          cue: "복잡도 근거",
          text: "동일 O(N log N·D)에서 Java 1.80x(33.20 ms), Python 6.09x(36.26 ms) 가속.",
        },
      ],
      pros: [
        "Java 무할당: 비교 중 힙 할당 0건으로 59.63 ms → 33.20 ms(1.80x)",
        "Python 키 정렬: s*3 C-레벨 정렬로 220.69 ms → 36.26 ms(6.09x)",
      ],
      cons: [
        "도메인 제약: Python s*3는 0..1000 범위 전제(임의 길이는 순환 비교자 사용)",
      ],
      snippetLang: "java",
      snippetCode: `Arrays.sort(strs, (a, b) -> {
    int la = a.length(), lb = b.length(), total = la + lb;
    for (int i = 0; i < total; i++) {
        char ca = (i < lb) ? b.charAt(i) : a.charAt(i - lb);
        char cb = (i < la) ? a.charAt(i) : b.charAt(i - la);
        if (ca != cb) return ca - cb;
    }
    return 0;
});`,
    },
  ],
  implementations: [
    {
      id: "java-zero-alloc-cmp",
      language: "java",
      approachId: "approach-3-zero-alloc-and-key",
      label: "Approach 3 · 무할당 문자 비교자 (최고 속도)",
      complexity: "O(N log N · D) time / O(N · D) space",
      notes:
        "정렬 비교 중 `b+a`/`a+b` 임시 문자열 객체를 전혀 생성하지 않습니다. N=100k 기준 중앙값 33.20 ms (concat 대비 1.80배).",
      code: `import java.util.Arrays;

public class Solution {
    public String solveZeroAlloc(int[] numbers) {
        String[] strs = new String[numbers.length];
        for (int i = 0; i < numbers.length; i++) {
            strs[i] = String.valueOf(numbers[i]);
        }
        Arrays.sort(strs, (a, b) -> {
            int la = a.length();
            int lb = b.length();
            int total = la + lb;
            for (int i = 0; i < total; i++) {
                char ca = (i < lb) ? b.charAt(i) : a.charAt(i - lb);
                char cb = (i < la) ? a.charAt(i) : b.charAt(i - la);
                if (ca != cb) {
                    return ca - cb;
                }
            }
            return 0;
        });
        if (strs[0].equals("0")) {
            return "0";
        }
        StringBuilder sb = new StringBuilder();
        for (String s : strs) {
            sb.append(s);
        }
        return sb.toString();
    }
}`,
    },
    {
      id: "java-concat-cmp",
      language: "java",
      approachId: "approach-2-concat-cmp",
      label: "Approach 2 · (b+a).compareTo(a+b) (표준)",
      complexity: "O(N log N · D) time / O(N · D) space",
      notes:
        "가장 직관적인 표준 비교자 코드입니다. N=100k 기준 중앙값 59.63 ms.",
      code: `import java.util.Arrays;

public class Solution {
    public String solveConcat(int[] numbers) {
        String[] strs = new String[numbers.length];
        for (int i = 0; i < numbers.length; i++) {
            strs[i] = String.valueOf(numbers[i]);
        }
        Arrays.sort(strs, (a, b) -> (b + a).compareTo(a + b));
        if (strs[0].equals("0")) {
            return "0";
        }
        StringBuilder sb = new StringBuilder();
        for (String s : strs) {
            sb.append(s);
        }
        return sb.toString();
    }
}`,
    },
    {
      id: "python-repeat-key",
      language: "python",
      approachId: "approach-3-zero-alloc-and-key",
      label: "Approach 3 · s * 3 키 정렬 (최고 속도)",
      complexity: "O(N log N · D) time / O(N · D) space",
      notes:
        "0..1000 범위의 모든 1,002,001개 정수 쌍에서 `a+b > b+a`와 `(a*3) > (b*3)`이 일치함을 전수 검증했습니다. N=100k 기준 36.26 ms (6.09x).",
      code: `def solve_repeat_key(numbers: list[int]) -> str:
    strs = [str(n) for n in numbers]
    strs.sort(key=lambda s: s * 3, reverse=True)
    if strs[0] == "0":
        return "0"
    return "".join(strs)`,
    },
    {
      id: "python-cmp-to-key",
      language: "python",
      approachId: "approach-2-concat-cmp",
      label: "Approach 2 · cmp_to_key (범용 표준)",
      complexity: "O(N log N · D) time / O(N · D) space",
      notes:
        "원소 자릿수 상한이 없어도 동작하는 범용 풀이입니다. N=100k 기준 220.69 ms.",
      code: `from functools import cmp_to_key


def solve_cmp(numbers: list[int]) -> str:
    strs = [str(n) for n in numbers]

    def cmp(a: str, b: str) -> int:
        if a + b > b + a:
            return -1
        if a + b < b + a:
            return 1
        return 0

    strs.sort(key=cmp_to_key(cmp))
    if strs[0] == "0":
        return "0"
    return "".join(strs)`,
    },
  ],
  dryRun: {
    title: "접두어 충돌 케이스 비교자 정렬 추적 (Dry-Run)",
    inputDescription: "numbers = [3, 30, 34, 5, 9]",
    expectedOutput: '"9534330"',
    steps: [
      {
        step: 1,
        phase: "문자열 변환",
        action: 'map(String.valueOf)',
        state: '["3", "30", "34", "5", "9"]',
        note: "정수를 문자열 배열로 변환",
      },
      {
        step: 2,
        phase: "핵심 비교 (3 vs 30)",
        action: '"30"+"3"="303" vs "3"+"30"="330"',
        state: '"3"이 "30"보다 앞',
        note: '"330" > "303" 이므로 "3" 우선',
      },
      {
        step: 3,
        phase: "핵심 비교 (3 vs 34)",
        action: '"34"+"3"="343" vs "3"+"34"="334"',
        state: '"34"가 "3"보다 앞',
        note: '"343" > "334" 이므로 "34" 우선',
      },
      {
        step: 4,
        phase: "전체 정렬 완료",
        action: "sort 완료",
        state: '["9", "5", "34", "3", "30"]',
        note: '첫 원소 "9" ≠ "0" 확인',
      },
      {
        step: 5,
        phase: "문자열 결합",
        action: 'join("")',
        state: 'return "9534330"',
        note: "선행 0 없이 최종 문자열 반환",
      },
    ],
    resultSummary:
      '접두사가 같은 "3", "30", "34"를 결합 대소 비교로 "34" → "3" → "30" 순으로 정렬해 "9534330"을 생성했습니다.',
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100000,
      nCompletion: 289168,
      nameLength: 4,
      uniqueNames: 1001,
      duplicateEntries: 98999,
      missingName: "len=289,168 (0..1000)",
      description:
        "최대 제약 N=100,000, 값 범위 0..1,000(seed=42746) 난수 배열로 출력 길이 약 28.9만 자 문자열을 생성·비교하며 Java 할당/무할당 비교자와 Python cmp_to_key/repeat_key 성능을 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: '"6210"', status: "PASS", note: "기본 예시" },
          { caseName: "case2_prefix", n: 5, expected: '"9534330"', status: "PASS", note: "접두어 충돌 [3, 30, 34]" },
          { caseName: "case3_all_zeros", n: 3, expected: '"0"', status: "PASS", note: '"000" → "0" 정규화' },
          { caseName: "case4_single_zero", n: 1, expected: '"0"', status: "PASS", note: "단일 0" },
          { caseName: "case5_1000_boundary", n: 4, expected: '"1101001000"', status: "PASS", note: "1000/100/10/1 자릿수 경계" },
          { caseName: "case6_max_100k", n: 100000, expected: "concat == zeroAlloc", status: "PASS", note: "10만 건 두 구현 출력 100% 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_concat_cmp",
            label: "Approach 2 · (b+a).compareTo(a+b)",
            complexity: "O(N log N · D)",
            runs: 20,
            meanMs: 60.0956,
            medianMs: 59.6314,
            minMs: 51.4625,
            p95Ms: 75.923,
            maxMs: 77.376,
            ratioVsBest: "1.80x",
          },
          {
            approachKey: "approach3_zero_alloc",
            label: "Approach 3 · 무할당 문자 비교자",
            complexity: "O(N log N · D)",
            runs: 20,
            meanMs: 34.7393,
            medianMs: 33.2001,
            minMs: 27.2284,
            p95Ms: 42.8405,
            maxMs: 43.5644,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Java에서 비교자 내 임시 String 결합을 없앤 무할당 비교자(33.20 ms)가 (b+a).compareTo(a+b)(59.63 ms)보다 1.80배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: '"6210"', status: "PASS", note: "기본 예시" },
          { caseName: "case2_prefix", n: 5, expected: '"9534330"', status: "PASS", note: "접두어 충돌" },
          { caseName: "case3_all_zeros", n: 3, expected: '"0"', status: "PASS", note: '"000" → "0" 정규화' },
          { caseName: "case4_single_zero", n: 1, expected: '"0"', status: "PASS", note: "단일 0" },
          { caseName: "case5_1000_boundary", n: 4, expected: '"1101001000"', status: "PASS", note: "1000/100/10/1 자릿수 경계" },
          { caseName: "case6_max_100k", n: 100000, expected: "len=289168", status: "PASS", note: "10만 건 cmp vs repeat_key 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_cmp_to_key",
            label: "Approach 2 · functools.cmp_to_key",
            complexity: "O(N log N · D)",
            runs: 15,
            meanMs: 223.5523,
            medianMs: 220.6927,
            minMs: 202.0976,
            p95Ms: 238.5942,
            maxMs: 249.3857,
            ratioVsBest: "6.09x",
          },
          {
            approachKey: "approach3_repeat_key",
            label: "Approach 3 · lambda s: s * 3",
            complexity: "O(N log N · D)",
            runs: 15,
            meanMs: 37.7858,
            medianMs: 36.2633,
            minMs: 34.518,
            p95Ms: 42.4285,
            maxMs: 45.4468,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서는 `cmp_to_key` 콜백 오버헤드를 피하는 `s * 3` 키 정렬(36.26 ms)이 `cmp_to_key`(220.69 ms)보다 6.09배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "Python `s * 3` 키 방식은 실행 스크립트에서 0..1000 구간의 모든 1,002,001쌍 `(a, b)`에 대해 `(a+b > b+a) == ((a*3) > (b*3))`임을 전수 검증했습니다.",
      "Java 100k 데이터는 `java.util.Random(42746)`, Python 100k 데이터는 `random.Random(42746)` 시드로 생성되었습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-transitivity-proof",
      title: "커스텀 비교자(b+a vs a+b)의 전이성(Transitivity) 수학 증명",
      interviewerQuestion:
        "TimSort는 비교자가 Strict Weak Ordering(반사·반대칭·전이성)을 어기면 예외를 던집니다. `a+b > b+a` 관계가 항상 전이성을 만족한다고 어떻게 증명하나요?",
      intent: "단순 암기가 아니라 정렬 비교자의 수학적 정합성을 설명할 수 있는지 평가",
      keyPoints: [
        "길이 L_a의 수 a, 길이 L_b의 수 b에 대해 결합 값 `a ○ b = a · 10^{L_b} + b`",
        "`a ○ b > b ○ a` ↔ `a · (10^{L_b} - 1) > b · (10^{L_a} - 1)` ↔ `a / (10^{L_a} - 1) > b / (10^{L_b} - 1)` (단 0은 0으로 매핑)",
        "각 원소를 실수 `f(x) = x / (10^{L_x} - 1)`로 매핑하는 단조 함수(무한 순환소수 `0.xxxx...`)의 대소 비교와 정확히 동치이므로 실수 전순서의 전이성이 그대로 성립",
      ],
      answerScript:
        "`a ○ b > b ○ a` 부등식을 정리하면 양변이 `a / (10^len(a) - 1) > b / (10^len(b) - 1)`과 정확히 동치가 됩니다. 각 숫자를 순환소수 `0.aaa...` 실수로 매핑해 대소를 비교하는 것과 같으므로 실수 전순서의 전이성이 그대로 보존됩니다.",
      tradeoffNote: "0은 `f(0) = 0`으로 항상 맨 뒤에 놓이며, 선행 0이 있는 문자열 입력이 따로 주어지면 길이가 다른 0 정규화만 주의하면 됩니다.",
    },
    {
      id: "fu-2-arbitrary-digits",
      title: "원소가 1000 이하가 아니라 10억 자리 임의 길이 문자열이라면?",
      interviewerQuestion:
        "만약 원소 상한 1,000 제약이 사라지고 임의 길이 숫자 문자열이 들어온다면 `s * 3` 트릭을 계속 쓸 수 있나요?",
      intent: "제한 조건에 의존한 트릭(`s * 3`)과 일반 해법의 경계를 명확히 구분하는지 확인",
      keyPoints: [
        "`s * 3`은 최대 길이가 4이고 4자리가 '1000'뿐일 때만 유효하며, 예: `'12'` vs `'12121'`처럼 길이 차가 큰 임의 길이 문자열에서는 실패 가능",
        "실제로 `'121'`과 `'12112'` 비교 등에서 반복 횟수가 부족하면 잘못 정렬될 수 있음(두 수의 결합 길이 `len(a)+len(b)`까지 비교하거나 순환 포인터 비교 필요)",
        "임의 길이에서는 Java 무할당 순환 비교자 또는 `cmp_to_key` + `a+b` vs `b+a` 직접 비교로 회귀해야 안전",
      ],
      answerScript:
        "`s * 3`은 원소 상한 1,000 전용 최적화이므로 `'12'` vs `'12121'` 같은 임의 길이 비교에서는 반례가 생깁니다. 자릿수 상한이 없어지면 Java 무할당 인덱스 비교자나 `cmp_to_key`로 `len(a) + len(b)`를 직접 비교하도록 회귀합니다.",
      tradeoffNote: "Fine and Wilf's theorem에 따라 두 문자열 비교는 최대 `len(a) + len(b) - gcd(len(a), len(b))`번까지만 확인해도 결정됩니다.",
    },
    {
      id: "fu-3-leading-zero-and-radix",
      title: "선행 0('000') 예외와 버킷/기수 정렬(Radix Sort) 가능성",
      interviewerQuestion:
        "배열이 [0, 0, 0]일 때 \"000\"이 아닌 \"0\"을 반환해야 하는 이유와, 원소가 0~1000일 때 O(N log N)보다 빠른 선형 시간 정렬이 가능한가요?",
      intent: "경계 케이스 방어 및 도메인 특화 선형 정렬 적용 가능성 검토",
      keyPoints: [
        "비교자 정렬 결과의 첫 번째 원소가 \"0\"이면 나머지 원소도 모두 \"0\"이므로 첫 원소만 검사해 즉시 \"0\" 반환 (전체 join 후 BigInteger 변환은 O(N²) 위험)",
        "정렬 키를 고정 폭 문자열(예: 4자리 순환 반복 키)로 변환하면 Radix Sort로 O(N · D) (D=4) 선형 시간 정렬도 이론상 가능",
        "실무 가독성 측면에서는 `O(N log N)` 무할당 비교자 정렬이 충분히 빠르고 버그 여지가 적음",
      ],
      answerScript:
        "모든 수가 0 이상이므로 정렬 후 `strs[0]`이 `\"0\"`이면 전부 0이라 O(1)에 `\"0\"`을 반환합니다(join 후 BigInteger 파싱 금지). 또한 0~1,000 범위에서는 순환 패딩 키 기반 Radix Sort로 이론상 O(N)도 가능하지만 실무에서는 무할당 비교 정렬이 더 실용적입니다.",
      tradeoffNote: "TimSort는 Strict Weak Ordering 위반 시 `IllegalArgumentException`을 던지므로 비교자 대칭·전이성 검증이 필수입니다.",
    },
  ],
};
