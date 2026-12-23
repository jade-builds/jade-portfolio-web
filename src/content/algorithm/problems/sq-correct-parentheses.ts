import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "sq-correct-parentheses",
  categoryId: "stack-queue",
  title: "올바른 괄호",
  level: 2,
  programmersId: "12909",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/12909",
  updatedAt: "2026-12-22",
  estimatedMinutes: 15,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "단일 종류 괄호('(', ')')에서는 스택 대신 단일 정수 카운터(balance)로 공간을 O(N) → O(1)로 줄여 Java 기준 6.88배 속도를 높이고, 반대로 다중 괄호('()', '[]', '{}')에서는 왜 스택이 필수인지 구조적 차이를 설명할 수 있는지 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "2 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "4 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "4 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "3 min" },
    ],
    complexityEvolution: "O(N) Stack<Character> → O(N) ArrayDeque + 가지치기 → O(N) 시간 · O(1) 정수 카운터",
    keyPattern: "단일 괄호 O(1) 밸런스 카운터 (vs 다중 괄호 Stack)",
  },
  spec: {
    problemStatement: [
      "'(' 문자와 ')' 문자로만 이루어진 문자열 s가 주어질 때, 모든 괄호가 올바르게 짝지어져 열리고 닫혔는지 판별해 boolean을 반환해야 합니다.",
      "올바른 괄호 문자열의 두 가지 불변 조건은 다음과 같습니다. 첫째, 문자열의 어떤 접두사를 보더라도 ')'의 개수가 '('의 개수를 초과해서는 안 됩니다(음수 밸런스 즉시 실패). 둘째, 전체 문자열 스캔이 끝났을 때 열려 있는 '('가 남아있지 않아야 합니다(최종 밸런스 0).",
      "문자열 길이 N이 최대 100,000이므로 O(N) 선형 순회로 풀어야 하며, 괄호 종류가 1종류뿐이기 때문에 스택에 '(' 문자를 실제로 쌓지 않고 정수 카운터 1개로 O(1) 공간 최적화가 가능합니다.",
    ],
    sampleCases: [
      {
        input: 's = "()()"',
        output: "true",
        explanation: "열림과 닫힘이 순서대로 짝을 이룹니다.",
      },
      {
        input: 's = "(())()"',
        output: "true",
        explanation: "중첩된 괄호와 이어진 괄호가 모두 정상적으로 닫혔습니다.",
      },
      {
        input: 's = ")()("',
        output: "false",
        explanation: "첫 글자 ')'에서 짝지을 '('가 없으므로 즉시 false입니다.",
      },
      {
        input: 's = "(()("',
        output: "false",
        explanation: "문자열이 끝났을 때 닫히지 않은 '('가 2개 남아 false입니다.",
      },
    ],
    summary:
      "'('와 ')'로 구성된 문자열이 올바른 괄호 쌍을 이루는지 판별합니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    specSummary: {
      goal: "단일 종류 괄호 문자열 s의 올바른 쌍 매칭 여부(boolean) 판별",
      input: "s: '('와 ')'만으로 이루어진 문자열 (1 ≤ N ≤ 100,000)",
      output: "모든 괄호 짝·순서가 유효하면 true, 아니면 false",
      keyConstraints: [
        "1 ≤ N ≤ 100,000",
        "괄호 종류 1쌍('(', ')')",
        "접두사 balance ≥ 0",
        "종료 시 balance == 0",
      ],
    },
    deductionFormula: {
      constraint: "N = 100,000 (홀수 즉시 거절)",
      budget: "10⁷ 연산 · O(1) 공간 가능",
      targetComplexity: "O(N) 시간 · O(1) 공간",
    },
    edgeCaseMatrix: [
      {
        caseName: "홀수 길이 입력",
        sampleInput: '"(()"',
        handling: "(len & 1) == 1 검사로 루프 진입 전 O(1) 즉시 false 반환",
      },
      {
        caseName: "선행 닫힘 괄호",
        sampleInput: '")()("',
        handling: "balance == 0에서 ')' 등장 시 즉시 false (종료 0 오탐 방지)",
      },
      {
        caseName: "미종료 열림 괄호",
        sampleInput: '"(()("',
        handling: "순회 완료 후 balance == 2 != 0 확인하여 false 반환",
      },
      {
        caseName: "최소 유효 괄호",
        sampleInput: '"()" / "("',
        handling: '"()"는 true, 길이 1인 "("는 홀수 거절로 즉시 false',
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "사전 검사 · len = 4 (짝수 통과)",
        arrayTitle: 's = "()()" (balance = 0 초기화)',
        items: [
          { value: "(", state: "idle" },
          { value: ")", state: "idle" },
          { value: "(", state: "idle" },
          { value: ")", state: "idle" },
        ],
        mapState: [
          { key: "length", count: 4 },
          { key: "balance", count: 0, delta: "zero" },
        ],
        note: "길이 4가 짝수이므로 O(1) 홀수 거절을 통과하고 스캔 시작",
      },
      {
        step: 2,
        label: "스캔 1/4 · i=0 '('",
        arrayTitle: 's = "()()" (현재 위치 i=0)',
        items: [
          { value: "(", state: "active" },
          { value: ")", state: "idle" },
          { value: "(", state: "idle" },
          { value: ")", state: "idle" },
        ],
        mapState: [{ key: "balance", count: 1, delta: "inc" }],
        note: "여는 괄호 '(' → balance 0 → 1 (+1)",
      },
      {
        step: 3,
        label: "스캔 2/4 · i=1 ')'",
        arrayTitle: 's = "()()" (현재 위치 i=1)',
        items: [
          { value: "(", state: "done" },
          { value: ")", state: "active" },
          { value: "(", state: "idle" },
          { value: ")", state: "idle" },
        ],
        mapState: [{ key: "balance", count: 0, delta: "zero" }],
        note: "balance(1) > 0 확인 후 닫힘 ')' → balance 1 → 0 (첫 쌍 완료)",
      },
      {
        step: 4,
        label: "스캔 3/4 · i=2 '('",
        arrayTitle: 's = "()()" (현재 위치 i=2)',
        items: [
          { value: "(", state: "done" },
          { value: ")", state: "done" },
          { value: "(", state: "active" },
          { value: ")", state: "idle" },
        ],
        mapState: [{ key: "balance", count: 1, delta: "inc" }],
        note: "여는 괄호 '(' → balance 0 → 1 (+1)",
      },
      {
        step: 5,
        label: "스캔 4/4 · i=3 ')' & 최종 true 반환",
        arrayTitle: 's = "()()" (최종 balance == 0 검증)',
        items: [
          { value: "(", state: "done" },
          { value: ")", state: "done" },
          { value: "(", state: "done" },
          { value: ")", state: "active" },
        ],
        mapState: [{ key: "balance", count: 0, delta: "zero" }],
        note: "마지막 ')' 소거 후 balance == 0 확인 → true 반환",
      },
    ],
    signature: {
      java: "boolean solution(String s)",
      python: "def solution(s: str) -> bool:",
    },
    inputOutput: {
      input: ["s: '('와 ')'로만 구성된 문자열 (1 ≤ len(s) ≤ 100,000)"],
      output: "올바른 괄호 문자열이면 true, 아니면 false",
    },
    constraints: [
      {
        label: "문자열 길이 N",
        value: "1 ≤ N ≤ 100,000",
        implication: "O(N) 필수. 홀수 길이는 무조건 짝이 맞지 않으므로 O(1) 조기 거절 가능",
      },
      {
        label: "문자 집합",
        value: "'(' 또는 ')' 2종류만 등장",
        implication: "종류가 1쌍뿐이므로 스택에 실제 문자를 저장할 필요 없이 카운터 1개로 대체 가능",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 포인트: 스택 O(N) 공간 → 카운터 O(1) 공간",
      rationale: [
        "전형적인 스택 풀이(Stack<Character> / ArrayDeque<Character>)는 시간 O(N), 공간 O(N)으로 동작하지만 Java에서는 char → Character 오토박싱 오버헤드가 큽니다.",
        "괄호 종류가 '(' 한 가지뿐이면 스택에 쌓이는 원소가 전부 '('이므로, 스택의 현재 크기(balance)만 int 변수로 추적하면 O(1) 공간에 완벽히 동일한 상태 전이를 수행합니다.",
        "추가로 문자열 길이가 홀수이거나, 남은 글자 수보다 balance가 커지면 끝까지 가지 않고 즉시 false로 조기 종료할 수 있습니다.",
      ],
    },
    edgeCases: [
      "홀수 길이: \"(()\" → 어떤 배치든 짝이 맞지 않으므로 (len & 1) == 1이면 즉시 false",
      "첫 글자 닫힘: \")(\" → balance < 0이 되는 순간 즉시 false 반환(끝까지 보면 0이 되는 오탐 방지)",
      "미종료 열림: \"(()(\" → 루프 종료 시 balance == 2 != 0 → false",
      "최소 짝 길이: \"()\" → true / 단일 문자 \"(\" → false",
    ],
    examples: [
      { label: "예시 1 (중첩 정상)", input: 's = "(())()"', output: "true", note: "최대 깊이 2 후 balance=0" },
      { label: "예시 2 (음수 밸런스)", input: 's = ")()("', output: "false", note: "인덱스 0에서 즉시 false" },
      { label: "예시 3 (홀수 조기 거절)", input: 's = "(()"', output: "false", note: "길이 홀수 O(1) 거절" },
    ],
  },
  approaches: [
    {
      id: "approach-1-replace",
      stepLabel: "Approach 1 · Baseline",
      title: "문자열에서 '()' 쌍을 반복 치환 제거",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "문자열 안에 '()'가 없을 때까지 반복해서 빈 문자열로 치환한 뒤 최종 길이가 0인지 확인합니다. 구현은 짧지만 중첩 깊이가 N/2일 때 매 패스 O(N) 문자열 재할당이 일어나 O(N²) 시간 초과가 납니다.",
      interviewScript:
        "가장 단순하게는 안쪽 '()'를 반복해서 지워 나가는 문자열 치환을 떠올릴 수 있지만, '(((...)))' 형태에서는 매번 한 쌍씩만 지워져 O(N²) 시간 초과가 납니다. 따라서 한 번의 순회로 열고 닫히는 깊이를 추적하는 스택 또는 카운터로 O(N)에 해결하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "깊이 N/2 중첩 시 매 패스 새 문자열 할당으로 O(N²) 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "반복 치환 대신 1회 선형 스캔으로 열림/닫힘 균형 추적.",
        },
        {
          cue: "복잡도 근거",
          text: "N=100,000에서 약 2.5×10⁹ 연산 → 제출 불가 개념 기준선.",
        },
      ],
      pros: [
        "짧은 표현: 소규모 개념 설명용으로 이해가 빠름",
      ],
      cons: [
        "시간 초과: N=100,000 중첩 시 약 2.5×10⁹ 연산 발생",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline (O(N^2) - 100,000 중첩 시 시간 초과)
while (s.contains("()")) {
    s = s.replace("()", "");
}
return s.isEmpty();`,
    },
    {
      id: "approach-2-stack",
      stepLabel: "Approach 2 · 1차 개선",
      title: "ArrayDeque<Character> 스택 매칭",
      verdict: "improved",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "'('를 만나면 스택에 push, ')'를 만나면 스택이 비어 있을 때 false, 아니면 pop합니다. 루프 종료 후 스택이 비어 있는지 반환합니다.",
      interviewScript:
        "정석적인 스택 풀이는 '('일 때 ArrayDeque에 push하고 ')'일 때 pop하되 빈 스택이면 즉시 false를 반환합니다. O(N) 시간으로 통과하지만, N=100,000일 때 50,000개의 Character 박싱 객체와 스택 메모리를 씁니다. 여기서는 괄호가 한 종류뿐이므로 정수 카운터 1개로 공간을 O(1)까지 줄이겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Java Character 오토박싱과 O(N) 스택 힙 할당 비용 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "'(' push / ')' pop으로 LIFO 짝 매칭 및 빈 스택 즉시 false.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간 · O(N) 공간 통과(Java 0.523 ms) · 다중 괄호 확장에 유리.",
        },
      ],
      pros: [
        "다중 괄호 확장: '()', '[]', '{}' 복합 괄호로 변경 시 그대로 적용",
      ],
      cons: [
        "박싱 오버헤드: Java Character 박싱 + O(N) 힙 메모리(0.523 ms)",
      ],
      snippetLang: "java",
      snippetCode: `if ((s.length() & 1) == 1) return false;
Deque<Character> stack = new ArrayDeque<>();
for (int i = 0; i < s.length(); i++) {
    if (s.charAt(i) == '(') stack.push('(');
    else {
        if (stack.isEmpty()) return false;
        stack.pop();
    }
}
return stack.isEmpty();`,
    },
    {
      id: "approach-3-counter",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "단일 정수 밸런스 카운터 (O(1) 공간)",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      summary:
        "정수 `balance = 0`을 두고 `'('`면 `+1`, `')'`면 `-1`(0이면 즉시 false)을 수행합니다. 종료 시 `balance == 0`을 반환합니다.",
      interviewScript:
        "스택에 들어가는 문자가 오직 `'('` 하나뿐이므로 스택의 내용물이 아니라 스택의 '크기(balance)'만 정수로 들고 있으면 됩니다. `'('`에서 +1, `')'`에서 0이면 즉시 false 아니면 -1을 하며, 루프가 끝났을 때 0인지 확인합니다. 공간복잡도가 O(1)로 줄어들고 Java에서는 Character 박싱까지 완전히 사라져 ArrayDeque 대비 약 6.88배(0.076 ms vs 0.523 ms) 빠르게 동작합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "괄호 종류가 2종 이상('()', '[]')이면 교차 중첩 판별 불가해 스택 복귀 필요.",
        },
        {
          cue: "전환 아이디어",
          text: "단일 '('만 쌓이므로 스택 내용물 대신 크기(balance)만 정수로 추적.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간 · O(1) 공간 달성 · Java 0.076 ms(ArrayDeque 대비 6.88x).",
        },
      ],
      pros: [
        "무할당 공간: O(1) 추가 공간 + 객체 박싱 0건",
        "압도적 속도: Java 0.0760 ms(ArrayDeque 대비 6.88x 고속화)",
      ],
      cons: [
        "단일 괄호 전용: 다중 괄호('([)]') 교차 검증에는 스택 필수",
      ],
      snippetLang: "java",
      snippetCode: `int n = s.length();
if ((n & 1) == 1) return false;
int balance = 0;
for (int i = 0; i < n; i++) {
    if (s.charAt(i) == '(') {
        balance++;
    } else {
        if (balance == 0) return false;
        balance--;
    }
}
return balance == 0;`,
    },
  ],
  implementations: [
    {
      id: "java-counter",
      language: "java",
      approachId: "approach-3-counter",
      label: "Approach 3 · O(1) 정수 카운터 (권장)",
      complexity: "O(N) time / O(1) space",
      notes:
        "홀수 길이 O(1) 조기 거절과 무박싱 정수 카운터로 10만 자 중첩 문자열 실측 중앙값 0.0760 ms를 기록했습니다.",
      code: `public class Solution {
    public boolean solution(String s) {
        int n = s.length();
        if ((n & 1) == 1) {
            return false;
        }
        int balance = 0;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == '(') {
                balance++;
            } else {
                if (balance == 0) {
                    return false;
                }
                balance--;
            }
        }
        return balance == 0;
    }
}`,
    },
    {
      id: "java-stack",
      language: "java",
      approachId: "approach-2-stack",
      label: "Approach 2 · ArrayDeque 스택",
      complexity: "O(N) time / O(N) space",
      notes:
        "다중 괄호 확장성을 보여줄 때 비교용으로 제시하는 스택 코드입니다. Character 박싱으로 인해 0.5231 ms가 소요됩니다.",
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class Solution {
    public boolean solutionStack(String s) {
        if ((s.length() & 1) == 1) {
            return false;
        }
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '(') {
                stack.push(ch);
            } else {
                if (stack.isEmpty()) {
                    return false;
                }
                stack.pop();
            }
        }
        return stack.isEmpty();
    }
}`,
    },
    {
      id: "python-counter",
      language: "python",
      approachId: "approach-3-counter",
      label: "Approach 3 · O(1) 정수 카운터 (권장)",
      complexity: "O(N) time / O(1) space",
      notes:
        "O(1) 공간으로 동작합니다. CPython에서는 정수 객체 덧셈과 list.append/pop의 바이트코드 루프 비용이 비슷해 실측 속도도 약 2.6 ms로 대등합니다.",
      code: `def solution(s: str) -> bool:
    if len(s) % 2 == 1:
        return False
    balance = 0
    for ch in s:
        if ch == "(":
            balance += 1
        else:
            if balance == 0:
                return False
            balance -= 1
    return balance == 0`,
    },
    {
      id: "python-stack",
      language: "python",
      approachId: "approach-2-stack",
      label: "Approach 2 · 리스트 스택",
      complexity: "O(N) time / O(N) space",
      notes:
        "CPython C-레벨 list append/pop 최적화가 빨라 10만 자에서 2.4160 ms를 기록했지만, 중첩 깊이에 비례한 O(N) 메모리를 사용합니다.",
      code: `def solution_stack(s: str) -> bool:
    if len(s) % 2 == 1:
        return False
    stack: list[str] = []
    for ch in s:
        if ch == "(":
            stack.append(ch)
        else:
            if not stack:
                return False
            stack.pop()
    return not stack`,
    },
  ],
  dryRun: {
    title: "밸런스 카운터 상태 전이 (Dry-Run)",
    inputDescription: 's = "(())()"',
    expectedOutput: "true",
    steps: [
      { step: 1, phase: "사전 체크", action: "len = 6 (짝수)", state: "balance = 0", note: "진행" },
      { step: 2, phase: "스캔", action: "ch = '(' (i=0)", state: "balance = 1", note: "열림 +1" },
      { step: 3, phase: "스캔", action: "ch = '(' (i=1)", state: "balance = 2", note: "중첩 열림 +1" },
      { step: 4, phase: "스캔", action: "ch = ')' (i=2)", state: "balance = 1", note: "닫힘 -1" },
      { step: 5, phase: "스캔", action: "ch = ')' (i=3)", state: "balance = 0", note: "내부 쌍 완료" },
      { step: 6, phase: "스캔", action: "ch = '(' (i=4) → ')' (i=5)", state: "balance = 1 → 0", note: "balance == 0 → true 반환" },
    ],
    resultSummary: "추가 메모리 할당 없이 balance 카운터 전이만으로 true를 확인했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100000,
      nCompletion: 50000,
      nameLength: 100000,
      uniqueNames: 2,
      duplicateEntries: 99998,
      missingName: "true",
      description:
        "최대 제약 N=100,000을 50,000개의 '(' 뒤에 50,000개의 ')'가 이어지는 최대 중첩 유효 문자열로 구성해 조기 종료 없이 끝까지 전수 스캔하는 최악 조건(스택 최대 깊이 50,000)으로 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic_true", n: 4, expected: "true", status: "PASS", note: "()()" },
          { caseName: "case2_nested_true", n: 6, expected: "true", status: "PASS", note: "(())()" },
          { caseName: "case3_close_first_false", n: 4, expected: "false", status: "PASS", note: ")()(" },
          { caseName: "case4_unclosed_false", n: 4, expected: "false", status: "PASS", note: "(()(" },
          { caseName: "case7_max_100k_nested", n: 100000, expected: "true", status: "PASS", note: "50k 중첩 최악 깊이" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_stack",
            label: "Approach 2 · ArrayDeque<Character>",
            complexity: "O(N) space",
            runs: 20,
            meanMs: 0.7408,
            medianMs: 0.5231,
            minMs: 0.4751,
            p95Ms: 1.6003,
            maxMs: 1.6453,
            ratioVsBest: "6.88x",
          },
          {
            approachKey: "approach3_counter",
            label: "Approach 3 · O(1) 정수 카운터",
            complexity: "O(1) space",
            runs: 20,
            meanMs: 0.076,
            medianMs: 0.076,
            minMs: 0.0757,
            p95Ms: 0.0764,
            maxMs: 0.0765,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Java에서는 Character 박싱과 5만 개 스택 저장을 제거한 O(1) 카운터(0.0760 ms)가 ArrayDeque(0.5231 ms)보다 6.88배 빠르고 p95/max 지터가 사실상 0입니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic_true", n: 4, expected: "true", status: "PASS", note: "()()" },
          { caseName: "case2_nested_true", n: 6, expected: "true", status: "PASS", note: "(())()" },
          { caseName: "case3_close_first_false", n: 4, expected: "false", status: "PASS", note: ")()(" },
          { caseName: "case4_unclosed_false", n: 4, expected: "false", status: "PASS", note: "(()(" },
          { caseName: "case5_odd_length_false", n: 3, expected: "false", status: "PASS", note: "홀수 길이" },
          { caseName: "case6_min_n2", n: 2, expected: "true", status: "PASS", note: "최소 유효 문자열 ()" },
          { caseName: "case7_max_100k_nested", n: 100000, expected: "true", status: "PASS", note: "50k 중첩 최악 깊이" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_stack",
            label: "Approach 2 · list 스택",
            complexity: "O(N) space",
            runs: 20,
            meanMs: 2.7227,
            medianMs: 2.416,
            minMs: 2.1674,
            p95Ms: 3.5628,
            maxMs: 4.3314,
            ratioVsBest: "1.00x (바이트코드 상 동등)",
          },
          {
            approachKey: "approach3_counter",
            label: "Approach 3 · O(1) 정수 카운터",
            complexity: "O(1) space",
            runs: 20,
            meanMs: 2.7834,
            medianMs: 2.6057,
            minMs: 2.5051,
            p95Ms: 3.3399,
            maxMs: 4.666,
            ratioVsBest: "1.08x (공간 O(1) 우위)",
          },
        ],
        takeaway:
          "Python에서는 인터프리터 문자 순회 비용이 지배적이라 속도는 두 풀이가 2.4~2.6 ms로 비슷하지만, 카운터 방식은 스택 O(N) 메모리를 전혀 쓰지 않는 점에서 우월합니다.",
      },
    ],
    interpretationNotes: [
      "Java 카운터 구현은 20회 측정에서 min 0.0757 ms ~ max 0.0765 ms로 분산이 거의 0에 수렴했습니다(GC 미발생).",
      "Python에서는 인터프리터의 `for ch in s:` 루프 오버헤드가 대부분을 차지하므로 C-레벨 `list.append/pop`과 정수 `balance += 1`의 시간 차이가 0.19 ms 이내로 거의 없습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-multi-brackets",
      title: "다중 괄호('()', '[]', '{}')가 섞여 들어오면 왜 정수 카운터를 쓸 수 없나요?",
      interviewerQuestion:
        "소괄호 외에 중괄호('{}')와 대괄호('[]')가 함께 들어온다면 카운터 3개(bal1, bal2, bal3)로 풀 수 있나요? 안 된다면 왜인가요?",
      intent: "카운터의 한계(교차 중첩 '([)]' 판별 불가)와 스택 LIFO 성질의 본질적 필요성 이해도 평가",
      keyPoints: [
        "반례 `\"([)]\"`: 각 종류별 카운터 2개를 따로 세면 둘 다 최종 0이고 음수도 안 되지만, 가장 최근에 열린 `'['`가 닫히기 전에 `'('`를 닫았으므로 잘못된 괄호",
        "따라서 가장 최근에 열린 괄호 종류를 LIFO 순서로 기억하는 실제 Stack이 반드시 필요",
        "구현 시 닫힘 괄호에 대응하는 열림 괄호 매핑(Map 또는 switch)을 두고, mismatch 시 즉시 false",
      ],
      answerScript:
        "카운터 3개로는 `\"([)]\"`처럼 개수는 맞지만 교차 중첩된 오답을 걸러낼 수 없습니다. 가장 최근에 열린 괄호 종류를 LIFO 순서로 기억해야 하므로 다중 괄호에서는 반드시 실제 Stack을 사용해야 합니다.",
      tradeoffNote: "여는 괄호 대신 기대되는 닫는 괄호(`'('` → `')'`)를 push하면 `stack.pop() != ch` 한 줄로 깔끔하게 매칭됩니다.",
    },
    {
      id: "fu-2-wildcard",
      title: "와일드카드 '*'('(', ')', 빈 문자열 중 택1)가 추가된다면?",
      interviewerQuestion:
        "문자열에 `'('`, `')'` 외에 와일드카드 `'*'`가 포함되어 있고, `'*'`를 `'('`, `')'`, 혹은 빈 문자로 바꿀 수 있다면 어떻게 O(N)에 판별할까요?",
      intent: "단일 정수 밸런스를 `[minBalance, maxBalance]` 구간 밸런스로 확장하는 심화 사고력",
      keyPoints: [
        "가능한 열린 괄호 수의 최솟값 `lo`와 최댓값 `hi`를 동시에 추적",
        "`'('`: lo++, hi++ / `')'`: lo--, hi-- / `'*'`: lo--, hi++",
        "`hi < 0`이면 어떤 선택을 해도 음수이므로 즉시 false, `lo < 0`이면 `lo = 0`으로 클램핑(빈 문자 선택). 종료 시 `lo == 0` 확인",
      ],
      answerScript:
        "가능한 밸런스의 최솟값 `lo`와 최댓값 `hi` 구간만 추적하면 O(N) 시간 · O(1) 공간에 해결됩니다. `*`에서 `lo--, hi++`로 범위를 넓히고 `hi < 0`이면 즉시 false, `lo < 0`이면 0으로 클램핑한 뒤 종료 시 `lo == 0`을 확인합니다.",
      tradeoffNote: "LeetCode 678(Valid Parenthesis String) 패턴으로 연결되는 대표적인 시니어 면접 확장 질문입니다.",
    },
    {
      id: "fu-3-early-prune",
      title: "루프 도중 끝까지 보지 않고도 조기 종료할 수 있는 조건이 하나 더 있다면?",
      interviewerQuestion:
        "\"((((((((((\"처럼 처음부터 끝까지 `'('`만 나오거나 닫는 괄호가 부족한 경우, 음수 밸런스 외에 추가로 조기 거절할 수 있는 조건이 있나요?",
      intent: "남은 문자열 길이와 현재 balance 사이의 상한 불변식 도출",
      keyPoints: [
        "남은 문자 개수 `remaining = n - 1 - i`보다 현재 `balance`가 더 크다면(`balance > n - 1 - i`), 남은 문자가 전부 `')'`여도 0으로 만들 수 없으므로 즉시 `false` 반환 가능",
        "참고: 실무 분기 예측(branch prediction) 관점에서는 단순 루프에 분기를 하나 추가하는 비용과 조기 종료 이득을 벤치마크로 저울질해야 함",
      ],
      answerScript:
        "현재 `balance`가 남은 문자 수 `(n - 1 - i)`를 초과하면 남은 문자가 전부 `')'`여도 0이 될 수 없으므로 즉시 false로 중단할 수 있습니다. 단, 정상 입력이 대다수일 때는 루프 내 추가 분기와 CPU 분기 예측 비용을 벤치마크로 저울질해 결정합니다.",
      tradeoffNote: "알고리즘 가지치기 이득과 CPU 파이프라인 분기 예측 비용의 트레이드오프를 짚어주는 답변입니다.",
    },
  ],
};
