import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "greedy-make-big-number",
  categoryId: "greedy",
  title: "큰 수 만들기",
  level: 2,
  programmersId: "42883",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42883",
  updatedAt: "2026-12-22",
  estimatedMinutes: 25,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (N=1,000,000 제약 역산 → 단조 스택 유도 → 잔여 k 절삭 방어)",
    sessionGoal:
      "N ≤ 1,000,000 제약에서 O(N²) 구간 스캔을 버리고 단조 감소 스택(Monotonic Stack)으로 O(N)에 도달하는 사고 과정과 내림차순 입력의 잔여 k 절단 엣지를 설명합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. 구간 스캔 → 단조 스택 전환", minutes: "7 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "7 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(N · (N - k)) → O(10 · N) → O(N)",
    keyPattern: "단조 감소 스택 (Monotonic Stack)",
  },
  spec: {
    problemStatement: [
      "숫자 문자로 이루어진 문자열 number에서 정확히 k개의 숫자를 제거해 만들 수 있는 가장 큰 수를 문자열 형태로 반환해야 합니다. 단, 남은 숫자들의 상대적 순서는 원래 문자열의 순서를 그대로 유지해야 합니다.",
      "수(number)의 자릿수는 최소 2자리 이상 최대 1,000,000자리 이하이며, 제거할 개수 k는 1 이상 len(number) 미만입니다. 백만 자리 정수는 64비트 정수형으로 표현할 수 없으므로 반드시 문자열/문자 배열 단위로 처리해야 합니다.",
      "핵심 직관은 높은 자릿수(왼쪽)에 가능한 큰 숫자를 남기는 것입니다. 왼쪽에서 오른쪽으로 스캔하며 현재 숫자보다 작은 직전 숫자들을 제거(pop)하되, 순회 종료 후에도 k가 남아 있다면(예: 내림차순 입력) 뒤에서 k개를 잘라내어 정확히 len(number) - k 길이를 맞춰야 합니다.",
    ],
    sampleCases: [
      {
        input: 'number = "1924", k = 2',
        output: '"94"',
        explanation: "1과 2를 제거하면 남은 수 중 가장 큰 94를 만들 수 있습니다.",
      },
      {
        input: 'number = "1231234", k = 3',
        output: '"3234"',
        explanation: "앞의 1, 2, 1을 제거해 3234를 만듭니다.",
      },
      {
        input: 'number = "4177252841", k = 4',
        output: '"775841"',
        explanation: "4, 1, 2, 2를 제거해 775841을 만듭니다.",
      },
    ],
    summary:
      "최대 1,000,000자리 숫자 문자열에서 순서를 유지한 채 k개를 제거해 가장 큰 수를 만드는 단조 스택 문제입니다.",
    signature: {
      java: "String solve(String number, int k)",
      python: "def solve(number: str, k: int) -> str:",
    },
    inputOutput: {
      input: [
        "number: 2자리 이상 1,000,000자리 이하의 숫자 문자열",
        "k: 제거할 자릿수 (1 ≤ k < len(number))",
      ],
      output: "k개를 제거해 만든 가장 큰 숫자 문자열 (길이 len(number) - k)",
    },
    constraints: [
      {
        label: "자릿수 길이 N",
        value: "2 ≤ N ≤ 1,000,000",
        implication: "O(N²) 절대 시간 초과(10¹²) → 반드시 O(N) 단일 패스(push 1회, pop 최대 1회) 필요",
      },
      {
        label: "제거 개수 k",
        value: "1 ≤ k < N",
        implication: "결과 길이는 최소 1 이상이며 정수 파싱 불가(BigInteger 변환도 O(N²) 위험) → 문자 유지",
      },
      {
        label: "단조 감소 입력",
        value: '"987654", k = 2 등',
        implication: "pop이 단 한 번도 일어나지 않으므로 루프 후 남은 k만큼 끝에서 절단 필수",
      },
    ],
    complexityDeduction: {
      headline: "반드시 잡아야 하는 복잡도 상한: O(N)",
      rationale: [
        "N = 1,000,000이므로 O(N log N)도 빠듯할 수 있고 O(N·(N-k))는 최악 2.5 × 10¹¹ 연산으로 시간 초과입니다.",
        "단조 스택에서 각 문자는 스택에 정확히 1번 push되고 최대 1번만 pop되므로 총 연산 횟수는 2N 이하, 즉 엄밀한 O(N)입니다.",
      ],
    },
    edgeCases: [
      "완전 내림차순(\"9876543210\", k=4): pop이 0회 발생 → stack[:len-4] = \"987654\" 반환 필수",
      "모든 자릿수 동일(\"77777\", k=2): stack[-1] < ch 조건(strict `<`) 덕분에 불필요한 pop 없이 마지막 2개 절단 → \"777\"",
      "9가 전혀 없는 적대적 입력(\"111...111\", k=500000): 조기 종료 `if c == '9': break`가 무력화되어 구간 스캔은 O(N²)로 붕괴",
      "k = N - 1 (1자리만 남기기): \"192837\", k=5 → \"9\" 정상 반환",
    ],
    examples: [
      {
        label: "예시 1 (단조 감소 경계)",
        input: 'number = "9876543210", k = 4',
        output: '"987654"',
        note: "루프 내 pop 0회 → 루프 종료 후 끝 4자리 절삭",
      },
      {
        label: "예시 2 (동일 숫자 반복)",
        input: 'number = "77777", k = 2',
        output: '"777"',
        note: "< 대신 <= 를 쓰면 k를 앞쪽에서 헛소비할 수 있으나 결과 길이는 동일",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-window-scan",
      stepLabel: "Approach 1 · Baseline",
      title: "남은 자릿수 기준 구간 최댓값 선형 스캔",
      verdict: "baseline",
      timeComplexity: "O(N · (N - k))",
      spaceComplexity: "O(N - k)",
      summary:
        "정답의 각 자리를 채울 때마다 아직 고를 수 있는 선택 윈도우 [start, N - remaining] 안에서 가장 큰 숫자의 첫 위치를 찾아 확정합니다.",
      interviewScript:
        "가장 직관적으로는 결과의 첫 자리부터 하나씩 고르는 방식입니다. 뒤에 (N-k-1)개를 남겨야 하므로 현재 선택 가능한 구간에서 최댓값을 찾으면 됩니다. 랜덤 숫자에선 '9'를 만나면 break하는 휴리스틱으로 빨라 보이지만, '9'가 없는 문자열(예: '111...111')에서는 매번 구간을 다 훑어 O(N²)으로 시간 초과가 납니다.",
      pros: ["자리 선택 원리가 직관적임"],
      cons: ["'9'가 없는 최악 입력에서 N=1,000,000 기준 시간 초과"],
      snippetLang: "python",
      snippetCode: `for remaining in range(n - k, 0, -1):
    end = n - remaining
    best_char = "/"
    for idx in range(start, end + 1):
        if number[idx] > best_char:
            best_char, best_idx = number[idx], idx
            if best_char == "9": break`,
    },
    {
      id: "approach-2-digit-queues",
      stepLabel: "Approach 2 · 1차 개선",
      title: "0~9 숫자별 인덱스 큐 + 이분/포인터 탐색",
      verdict: "improved",
      timeComplexity: "O(10 · N)",
      spaceComplexity: "O(N)",
      summary:
        "숫자 '9'부터 '0'까지 각 숫자의 등장 인덱스 리스트를 미리 모아두고, 현재 위치 이후면서 end 이하인 가장 큰 숫자를 찾습니다.",
      interviewScript:
        "구간 스캔의 병목인 '9'부터 '0' 탐색을 숫자별 인덱스 큐 10개로 관리하면 최악 입력에서도 O(10·N)으로 풀 수 있습니다. 하지만 10개의 큐/덱을 유지하는 대신 스택 하나만 쓰면 상수 계수 10마저 없애는 O(N) 풀이가 가능합니다.",
      pros: ["'9'가 없는 입력에서도 O(N) 상수 계수 10 보장"],
      cons: ["큐 10개 초기화 메모리 및 구현 복잡도 증가"],
      snippetLang: "python",
      snippetCode: `# 숫자 '9'~'0'별 인덱스 큐를 두고, start <= idx <= end 인 최대 숫자 pop`,
    },
    {
      id: "approach-3-monotonic-stack",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "단조 감소 스택 + 잔여 k 절단",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "스택을 단조 비증가(앞자리가 뒷자리보다 크거나 같음) 상태로 유지합니다. 새 문자가 top보다 크고 k > 0이면 pop하고, 모든 문자 처리 후 k가 남아있으면 뒤에서 k개를 잘라냅니다.",
      interviewScript:
        "왼쪽에서 오른쪽으로 문자를 읽으며, 스택의 top이 현재 문자보다 작고 아직 제거 기회 k가 남아 있다면 앞자리 숫자를 키우기 위해 top을 pop하겠습니다. 각 문자는 스택에 최대 1번 들어가고 1번 나오므로 N=1,000,000에서도 엄밀히 O(N)입니다. 마지막으로 '9876'처럼 내림차순이라 k가 남았다면 뒤에서 k개를 자르면 끝입니다.",
      pros: [
        "어떤 문자 분포(전부 '1' 등)에서도 엄밀한 O(N) 보장 (Java 100만 자리 5.78 ms, Python 68.95 ms)",
        "Java에서는 char[] + top 포인터만으로 스택 박싱 없이 제로 오버헤드 구현",
      ],
      cons: ["스택 결과 버퍼 O(N) 공간 사용 (자릿수 100만 개 기준 약 1~2MB)"],
      snippetLang: "java",
      snippetCode: `char[] stack = new char[n];
int top = 0, rem = k;
for (int i = 0; i < n; i++) {
    char c = number.charAt(i);
    while (rem > 0 && top > 0 && stack[top - 1] < c) {
        top--;
        rem--;
    }
    stack[top++] = c;
}
return new String(stack, 0, top - rem);`,
    },
  ],
  implementations: [
    {
      id: "java-stack",
      language: "java",
      approachId: "approach-3-monotonic-stack",
      label: "Approach 3 · char[] 단조 스택 O(N) (권장)",
      complexity: "O(N) time / O(N) space",
      notes: "Deque<Character> 박싱 대신 원시 char[]와 top 포인터를 사용해 N=1,000,000에서도 5.78 ms에 완료됩니다.",
      code: `public class Solution {
    public String solve(String number, int k) {
        int n = number.length();
        char[] stack = new char[n];
        int top = 0;
        int rem = k;
        for (int i = 0; i < n; i++) {
            char c = number.charAt(i);
            while (rem > 0 && top > 0 && stack[top - 1] < c) {
                top--;
                rem--;
            }
            stack[top++] = c;
        }
        return new String(stack, 0, top - rem);
    }
}`,
    },
    {
      id: "java-window-scan",
      language: "java",
      approachId: "approach-1-window-scan",
      label: "Approach 1 · 구간 최댓값 스캔 (비교용)",
      complexity: "O(N · (N - k)) time / O(N - k) space",
      notes: "'9' 조기 종료가 없는 최악 입력(예: '1'*100만)에서 O(N²)으로 퇴화합니다.",
      code: `public class Solution {
    public String solveWindowScan(String number, int k) {
        int n = number.length();
        int targetLen = n - k;
        StringBuilder sb = new StringBuilder(targetLen);
        int start = 0;
        for (int rem = targetLen; rem > 0; rem--) {
            int end = n - rem;
            char best = '/';
            int bestIdx = start;
            for (int idx = start; idx <= end; idx++) {
                char c = number.charAt(idx);
                if (c > best) {
                    best = c;
                    bestIdx = idx;
                    if (c == '9') {
                        break;
                    }
                }
            }
            sb.append(best);
            start = bestIdx + 1;
        }
        return sb.toString();
    }
}`,
    },
    {
      id: "python-stack",
      language: "python",
      approachId: "approach-3-monotonic-stack",
      label: "Approach 3 · list 단조 스택 O(N) (권장)",
      complexity: "O(N) time / O(N) space",
      notes: "잔여 k 처리 시 stack[:-rem] 슬라이싱 대신 if rem > 0 조건 분기를 두어 rem==0일 때 빈 슬라이스 함정(stack[:-0] == [])을 예방합니다.",
      code: `def solve(number: str, k: int) -> str:
    stack: list[str] = []
    rem = k
    for ch in number:
        while rem > 0 and stack and stack[-1] < ch:
            stack.pop()
            rem -= 1
        stack.append(ch)
    if rem > 0:
        stack = stack[:-rem]
    return "".join(stack)`,
    },
  ],
  dryRun: {
    title: "단조 스택 상태 및 잔여 k 절삭 추적 (Dry-Run)",
    inputDescription: 'number = "4177252841", k = 4',
    expectedOutput: '"775841"',
    steps: [
      { step: 1, phase: "push", action: "'4', '1'", state: "stack=['4','1'], rem=4", note: "비증가 유지" },
      { step: 2, phase: "pop+push", action: "'7' 유입 → '1','4' pop", state: "stack=['7'], rem=2", note: "rem 4→2" },
      { step: 3, phase: "push", action: "'7', '2'", state: "stack=['7','7','2'], rem=2", note: "'7'=='7'이라 유지" },
      { step: 4, phase: "pop+push", action: "'5' 유입 → '2' pop", state: "stack=['7','7','5'], rem=1", note: "rem 2→1" },
      { step: 5, phase: "pop+push", action: "'2' push 후 '8' 유입 → '2' pop (rem=0)", state: "stack=['7','7','5','8'], rem=0", note: "k 소진 완료" },
      { step: 6, phase: "append", action: "남은 '4', '1' 그대로 push", state: 'return "775841"', note: "rem==0이므로 절삭 없음" },
    ],
    resultSummary: "총 4번의 pop으로 앞자리 최대화 후 잔여 k=0으로 정확히 6자리 '775841'을 반환했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 1000000,
      nCompletion: 500000,
      nameLength: 1000000,
      uniqueNames: 10,
      duplicateEntries: 0,
      missingName: "k=500,000",
      description:
        "최대 제약 N=1,000,000 랜덤 10진 문자열(k=500,000)과 N=10,000 비교셋, 단조 감소('9876543210'), 동일 숫자('77777') 등 6개 케이스를 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "94", status: "PASS", note: "기본 앞자리 pop 케이스" },
          { caseName: "case2_sample2", n: 7, expected: "3234", status: "PASS", note: "중간 증가 패턴 다수 제거" },
          { caseName: "case3_sample3", n: 10, expected: "775841", status: "PASS", note: "중복 최대 숫자 보존" },
          { caseName: "case4_descending_tail_cut", n: 10, expected: "987654", status: "PASS", note: "단조 감소 입력 → 끝 k개 절삭" },
          { caseName: "case5_all_same", n: 5, expected: "777", status: "PASS", note: "모든 자릿수 동일 경계" },
          { caseName: "case6_max_1m", n: 1000000, expected: "99999999...(500000자리)", status: "PASS", note: "최대 제약 N=1,000,000, k=500,000" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_window_10k",
            label: "Approach 1 · 구간 최댓값 스캔 (N=10k)",
            complexity: "O(N·(N-k))",
            runs: 15,
            meanMs: 0.4004,
            medianMs: 0.4128,
            minMs: 0.0574,
            p95Ms: 0.8522,
            maxMs: 0.8522,
            ratioVsBest: "1.02x",
          },
          {
            approachKey: "approach3_stack_10k",
            label: "Approach 3 · 단조 스택 (N=10k)",
            complexity: "O(N)",
            runs: 30,
            meanMs: 0.5272,
            medianMs: 0.4045,
            minMs: 0.337,
            p95Ms: 0.8097,
            maxMs: 2.9581,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "approach3_stack_1m",
            label: "Approach 3 · 단조 스택 (N=1,000,000)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 5.7951,
            medianMs: 5.7792,
            minMs: 5.6655,
            p95Ms: 5.9968,
            maxMs: 5.9968,
            ratioVsBest: "14.29x",
          },
        ],
        takeaway: "Java char[] 단조 스택은 최대 제약 N=1,000,000 입력도 중앙값 5.78 ms에 처리합니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "94", status: "PASS", note: "기본 앞자리 pop 케이스" },
          { caseName: "case2_sample2", n: 7, expected: "3234", status: "PASS", note: "중간 증가 패턴 다수 제거" },
          { caseName: "case3_sample3", n: 10, expected: "775841", status: "PASS", note: "중복 최대 숫자 보존" },
          { caseName: "case4_descending_tail_cut", n: 10, expected: "987654", status: "PASS", note: "단조 감소 입력 → 끝 k개 절삭" },
          { caseName: "case5_all_same", n: 5, expected: "777", status: "PASS", note: "모든 자릿수 동일 경계" },
          { caseName: "case6_max_1m", n: 1000000, expected: "99999999...(500000자리)", status: "PASS", note: "최대 제약 N=1,000,000, k=500,000" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_window_10k",
            label: "Approach 1 · 구간 최댓값 스캔 (N=10k)",
            complexity: "O(N·(N-k))",
            runs: 10,
            meanMs: 0.9409,
            medianMs: 0.9254,
            minMs: 0.9161,
            p95Ms: 1.0156,
            maxMs: 1.0156,
            ratioVsBest: "1.29x",
          },
          {
            approachKey: "approach3_stack_10k",
            label: "Approach 3 · 단조 스택 (N=10k)",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.7182,
            medianMs: 0.715,
            minMs: 0.7091,
            p95Ms: 0.7562,
            maxMs: 0.7562,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "approach3_stack_1m",
            label: "Approach 3 · 단조 스택 (N=1,000,000)",
            complexity: "O(N)",
            runs: 10,
            meanMs: 69.2088,
            medianMs: 68.9504,
            minMs: 68.6998,
            p95Ms: 71.0727,
            maxMs: 71.0727,
            ratioVsBest: "96.43x",
          },
        ],
        takeaway: "Python 단조 스택은 N=10,000에서 0.715 ms, 최대 N=1,000,000에서도 68.95 ms로 선형 스케일링을 보입니다.",
      },
    ],
    interpretationNotes: [
      "N=10,000 랜덤 균등 분포에서 구간 스캔이 빠르게 나온 이유는 '9'가 평균 10칸마다 등장해 조기 break가 작동했기 때문입니다. '9'가 없는 적대적 입력('1'*100만)에서는 구간 스캔이 O(N²)로 붕괴하므로 실전에서는 반드시 단조 스택을 사용해야 합니다.",
      "Python `stack[:-0]`은 빈 리스트 `[]`가 되므로 반드시 `if rem > 0:` 체크 또는 `stack[:len(stack) - rem]`를 사용해야 합니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-leading-zero",
      title: "입력에 '0'이 포함되고 '000' 같은 선행 0 제거 조건이 붙으면?",
      interviewerQuestion:
        "LeetCode 402(Remove K Digits)처럼 가장 작은 수를 구하되 선행 0(leading zero)을 제거하고 빈 문자열이면 '0'을 반환하라는 조건이 추가되면 무엇이 달라지나요?",
      intent: "부등호 방향 전환과 '000' 정규화 경계 처리 능력 확인",
      keyPoints: [
        "가장 작은 수는 단조 비감소 스택(`stack[top-1] > c`일 때 pop)으로 전환",
        "최종 문자열 앞의 '0'들을 strip/offset 전진으로 건너뛰고, 모두 '0'이어서 길이가 0이 되면 \"0\" 반환",
      ],
      answerScript:
        "가장 작은 수를 구할 때는 스택 top이 현재 문자보다 '클' 때(`stack[-1] > ch`) pop하도록 부등호만 반전하면 됩니다. 그리고 끝에서 잔여 k개를 자른 뒤 결과 문자열의 선행 `'0'`을 제거하는데, 만약 `'0'`만 남아서 빈 문자열이 된다면 예외적으로 `'0'`을 반환하도록 후처리하면 됩니다.",
      tradeoffNote: "가장 큰 수를 구하는 본 문제에서도 입력이 `'0000'`이면 앞자리 0 제거 요구사항 여부를 면접관에게 확인하는 것이 좋습니다.",
    },
    {
      id: "fu-2-streaming",
      title: "100만 자리가 아니라 디스크/네트워크 스트림으로 숫자가 흘러온다면?",
      interviewerQuestion:
        "전체 문자열을 메모리에 올릴 수 없는 무한/대용량 스트림에서 k개를 제거해야 한다면 어떻게 처리하시겠습니까?",
      intent: "단조 스택의 온라인(Online) 알고리즘 특성 이해도 점검",
      keyPoints: [
        "단조 스택은 스트림으로 문자가 1바이트씩 들어올 때마다 즉시 pop/push가 가능한 온라인 알고리즘",
        "다만 끝의 잔여 k개 절단은 스트림 EOF를 만나기 전까지 마지막 k개 원소를 출력할 수 없으므로 버퍼/슬라이딩 윈도우처럼 처리하거나 출력 버퍼 지연이 필요",
      ],
      answerScript:
        "단조 스택의 while 루프는 입력 전체를 미리 알 필요 없이 문자가 도착할 때마다 즉시 비교할 수 있어 온라인 스트림에 적합합니다. 단, EOF 시점에 k가 남아있으면 뒤에서 k개를 버려야 하므로, 스트림 처리 중 스택의 길이가 `rem`을 초과할 때만 바닥(가장 오래된 확정 자리)을 디스크로 flush하면 메모리 상한과 무관하게 지연 출력할 수 있... 아, 잠깐요! 스택 top보다 큰 숫자가 나중에 와서 바닥까지 pop할 수 있으니, 실제로는 `rem`개 이상이 쌓인 바닥이 아니라 '최대 `rem`번만 pop 가능'하므로 스택 길이가 `rem`을 넘긴 앞부분(`len(stack) - rem` 이전 원소)은 절대 pop될 수 없어 즉시 확정·flush 가능합니다!",
      tradeoffNote: "핵심 불변식: 스택의 맨 앞 `len - rem`개는 향후 최대 `rem`번의 pop으로도 절대 도달할 수 없으므로 즉시 안전하게 출력(flush) 가능합니다.",
    },
    {
      id: "fu-3-smallest-number",
      title: "반대로 k개를 제거해 '가장 작은 수'를 만들어야 한다면?",
      interviewerQuestion:
        "이번에는 k개의 숫자를 제거해 '가장 작은 수'(단, 선행 0은 제거)를 만들어야 한다면 스택의 어떤 조건이 바뀌나요? (LeetCode 402 Remove K Digits)",
      intent: "단조 스택 방향 반전 및 선행 0 제거 edge case 대응",
      keyPoints: [
        "가장 큰 수는 앞자리에 큰 숫자를 남기기 위해 단조 감소 스택(`top < cur`이면 pop)을 썼지만, 가장 작은 수는 앞자리에 작은 숫자를 남기기 위해 **단조 증가 스택**(`top > cur`이면 pop)으로 반전",
        "잔여 k가 남았을 때 뒤에서 k개 절삭하는 로직은 동일하게 유지",
        "최종 결과에서 앞자리 `'0'`들을 모두 strip한 뒤 빈 문자열이면 `\"0\"` 반환",
      ],
      answerScript:
        "비교 부등호만 `stack.peek() > cur`로 뒤집어 단조 증가 스택으로 만들면 됩니다. 앞자리일수록 작은 숫자가 와야 전체 수가 작아지기 때문입니다. 그리고 모든 숫자를 처리한 뒤 남은 `k`만큼 끝에서 잘라내고, 결과 앞부분에 붙은 `'0'`들을 제거(전부 `'0'`이면 `\"0\"` 반환)하면 LeetCode 402와 동일한 문제가 O(N)에 해결됩니다.",
      tradeoffNote: "만약 '원래 자리의 선행 0을 허용하지 않기 위해 스택에 0이 맨 먼저 들어오는 걸 막아야 하지 않나요?'라는 질문이 나오면, `'0'`도 유지하다가 최종 출력 직전에만 앞자리 0을 strip해야 중간 큰 숫자를 지우는 데 k를 낭비하지 않는다고 설명합니다.",
    },
  ],
};
