import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "bf-mock-exam",
  categoryId: "exhaustive-search",
  title: "모의고사",
  level: 1,
  programmersId: "42840",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42840",
  updatedAt: "2026-12-22",
  estimatedMinutes: 15,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (주기 패턴 모듈러화 → 동점자 정렬 검증 → 확장성)",
    sessionGoal:
      "각 수포자의 반복 패턴을 O(N) 배열 복제 대신 나머지(%) 연산으로 O(1) 공간에 매핑하고, 동점자 오름차순 반환과 0점 동점 경계를 깔끔하게 처리합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "2 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "4 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "4 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "3 min" },
    ],
    complexityEvolution: "O(N) space 확장 → O(N) time / O(1) space 모듈러 단일 패스",
    keyPattern: "주기 패턴 나머지 연산 (Cyclic Modulo Indexing)",
  },
  spec: {
    problemStatement: [
      "1번부터 마지막 문제까지 정답이 담긴 정수 배열 answers가 주어집니다. 세 명의 수포자는 각기 서로 다른 고정된 찍기 주기 패턴으로 모든 문제에 답안을 제출합니다.",
      "1번 수포자는 [1, 2, 3, 4, 5] (주기 5), 2번 수포자는 [2, 1, 2, 3, 2, 4, 2, 5] (주기 8), 3번 수포자는 [3, 3, 1, 1, 2, 2, 4, 4, 5, 5] (주기 10) 순서로 반복해 답을 찍습니다.",
      "answers 배열의 길이는 최대 10,000이며 각 원소는 1부터 5까지의 자연수입니다. 가장 많은 문제를 맞힌 사람(들)의 번호를 1-based 오름차순 정수 배열로 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: "answers = [1, 2, 3, 4, 5]",
        output: "[1]",
        explanation:
          "1번 수포자가 5문제를 모두 맞혀 단독 최고 득점(5점)을 기록합니다.",
      },
      {
        input: "answers = [1, 3, 2, 4, 2]",
        output: "[1, 2, 3]",
        explanation:
          "세 명 모두 각 2문제씩 맞혀 공동 최고 득점이므로 오름차순 [1, 2, 3]을 반환합니다.",
      },
    ],
    summary:
      "정답 배열 answers와 세 수포자의 주기적 찍기 패턴을 대조해 최고 득점자의 번호를 오름차순 배열로 반환하세요.",
    specSummary: {
      goal: "세 수포자의 주기 패턴 대비 정답 수를 집계해 최고 득점자(오름차순) 반환",
      input: "1~5 정수 배열 answers (길이 1 ≤ N ≤ 10,000)",
      output: "최고 득점자 번호(1, 2, 3)의 오름차순 배열",
      keyConstraints: [
        "1 ≤ N ≤ 10,000",
        "주기 5 · 8 · 10 고정",
        "동점자 오름차순 반환",
        "O(1) 보조 공간 가능",
      ],
    },
    deductionFormula: {
      constraint: "N = 10,000 (패턴 길이 5, 8, 10)",
      budget: "10⁵ 이내 (단일 순회)",
      targetComplexity: "O(N) 시간 · O(1) 공간",
    },
    edgeCaseMatrix: [
      {
        caseName: "N=1 최소 입력",
        sampleInput: "answers = [3]",
        handling: "3번만 1점 적중 → [3] 반환",
      },
      {
        caseName: "전원 0점 동점",
        sampleInput: "answers = [4]",
        handling: "maxScore=0 == 0 포함 처리로 [1, 2, 3] 반환",
      },
      {
        caseName: "전원 2점 공동 1위",
        sampleInput: "answers = [1, 3, 2, 4, 2]",
        handling: "1→2→3 순 비교로 별도 정렬 없이 [1, 2, 3] 반환",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "문항 1/5 · ans=1 (i=0)",
        arrayTitle: "answers = [1, 2, 3, 4, 5] 채점",
        items: [
          { value: "1", state: "active" },
          { value: "2", state: "idle" },
          { value: "3", state: "idle" },
          { value: "4", state: "idle" },
          { value: "5", state: "idle" },
        ],
        mapState: [
          { key: "1번(p=1)", count: 1, delta: "inc" },
          { key: "2번(p=2)", count: 0, delta: "zero" },
          { key: "3번(p=3)", count: 0, delta: "zero" },
        ],
        note: "p1[0%5]=1 일치 → 1번 +1점",
      },
      {
        step: 2,
        label: "문항 2/5 · ans=2 (i=1)",
        arrayTitle: "answers = [1, 2, 3, 4, 5] 채점",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "active" },
          { value: "3", state: "idle" },
          { value: "4", state: "idle" },
          { value: "5", state: "idle" },
        ],
        mapState: [
          { key: "1번(p=2)", count: 2, delta: "inc" },
          { key: "2번(p=1)", count: 0, delta: "zero" },
          { key: "3번(p=3)", count: 0, delta: "zero" },
        ],
        note: "p1[1%5]=2 일치 → 1번 +1점 (누적 2점)",
      },
      {
        step: 3,
        label: "문항 3/5 · ans=3 (i=2)",
        arrayTitle: "answers = [1, 2, 3, 4, 5] 채점",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "active" },
          { value: "4", state: "idle" },
          { value: "5", state: "idle" },
        ],
        mapState: [
          { key: "1번(p=3)", count: 3, delta: "inc" },
          { key: "2번(p=2)", count: 0, delta: "zero" },
          { key: "3번(p=1)", count: 0, delta: "zero" },
        ],
        note: "p1[2%5]=3 일치 → 1번 +1점 (누적 3점)",
      },
      {
        step: 4,
        label: "문항 4/5 · ans=4 (i=3)",
        arrayTitle: "answers = [1, 2, 3, 4, 5] 채점",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "done" },
          { value: "4", state: "active" },
          { value: "5", state: "idle" },
        ],
        mapState: [
          { key: "1번(p=4)", count: 4, delta: "inc" },
          { key: "2번(p=3)", count: 0, delta: "zero" },
          { key: "3번(p=1)", count: 0, delta: "zero" },
        ],
        note: "p1[3%5]=4 일치 → 1번 +1점 (누적 4점)",
      },
      {
        step: 5,
        label: "문항 5/5 · ans=5 (i=4)",
        arrayTitle: "answers = [1, 2, 3, 4, 5] 채점",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "done" },
          { value: "4", state: "done" },
          { value: "5", state: "active" },
        ],
        mapState: [
          { key: "1번(p=5)", count: 5, delta: "inc" },
          { key: "2번(p=2)", count: 0, delta: "zero" },
          { key: "3번(p=2)", count: 0, delta: "zero" },
        ],
        note: "p1[4%5]=5 일치 → 1번 5점 만점 달성",
      },
      {
        step: 6,
        label: "결과 집계 · maxScore=5 → [1]",
        arrayTitle: "1→2→3 순 최댓값 비교",
        items: [
          { value: "1번:5점", state: "done" },
          { value: "2번:0점", state: "missing" },
          { value: "3번:0점", state: "missing" },
        ],
        mapState: [
          { key: "maxScore", count: 5, delta: "remain" },
          { key: "1번", count: 5, delta: "remain" },
        ],
        note: "정렬 없이 1→2→3 순차 비교로 [1] 반환",
      },
    ],
    signature: {
      java: "int[] solve(int[] answers)",
      python: "def solve(answers: list[int]) -> list[int]:",
    },
    inputOutput: {
      input: ["answers: 1~5 사이의 정수로 이루어진 정답 배열 (길이 N)"],
      output: "최고 점수를 얻은 수포자 번호(1, 2, 3)의 오름차순 배열",
    },
    constraints: [
      {
        label: "문제 수 N",
        value: "1 ≤ N ≤ 10,000",
        implication: "단일 패스 O(N)으로 충분하며, 10,000건 배열을 불필요하게 복제하지 않는 것이 유리",
      },
      {
        label: "정답 선택지 범위",
        value: "1, 2, 3, 4, 5 중 하나",
        implication: "원시 타입 int 비교로 충분하며 유효성 분기 불필요",
      },
      {
        label: "동점자 처리",
        value: "오름차순 정렬 반환",
        implication: "1→2→3 번호 순서로 maxScore와 비교해 추가하면 별도 정렬 없이 오름차순 보장",
      },
    ],
    complexityDeduction: {
      headline: "목표 복잡도: O(N) 시간 · O(1) 보조 공간 (주기 배열 상수)",
      rationale: [
        "세 수포자의 답안 패턴 길이는 각각 5, 8, 10으로 고정된 상수입니다.",
        "i번째 문제의 찍기 답안은 pattern[i % pattern.length]로 O(1)에 즉시 계산할 수 있어 길이 N짜리 답안 배열을 미리 생성할 필요가 없습니다.",
        "answers를 단 한 번 순회하며 점수 3개를 동시에 누적한 뒤, 1번→2번→3번 순으로 최댓값과 비교하면 정렬 없이 O(N) 시간 · O(1) 공간으로 완료됩니다.",
      ],
    },
    edgeCases: [
      "N = 1 최소 입력: answers = [3] → 3번만 1점이므로 [3]",
      "전원 0점 동점 케이스: answers = [4] → 최댓값 0으로 3명 모두 동점이므로 [1, 2, 3] 반환 (maxScore 초기값을 -1 또는 0으로 둬도 0 == 0 포함 필수)",
      "모든 문제 정답이 2인 경우 등 특정 패턴이 50% 이상 적중하는 극단 케이스",
    ],
    examples: [
      {
        label: "예시 1 (단독 1위)",
        input: "answers = [1, 2, 3, 4, 5]",
        output: "[1]",
        note: "1번 5점, 2번 0점, 3번 0점",
      },
      {
        label: "예시 2 (0점 전원 동점)",
        input: "answers = [4]",
        output: "[1, 2, 3]",
        note: "1번(1), 2번(2), 3번(3) 모두 오답 → 0점 동점으로 전원 반환",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-expand",
      stepLabel: "Approach 1 · Baseline",
      title: "패턴 배열을 길이 N까지 복제 확장 후 비교",
      verdict: "baseline",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "세 수포자의 패턴을 문제 수 N 길이에 맞게 미리 반복 생성해 둔 뒤 answers와 원소별로 비교합니다. 직관적이지만 O(N) 추가 메모리를 할당합니다.",
      interviewScript:
        "가장 직관적인 기준선은 각 수포자의 패턴을 N 길이만큼 반복 복제한 배열 3개를 만들고 answers와 비교하는 방식입니다. 시간은 O(N)이지만 N=10,000일 때 불필요한 O(N) 공간 3개를 할당하게 됩니다. 인덱스 나머지 연산(%)을 쓰면 추가 배열 할당을 완전히 없앨 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "N 길이에 비례해 O(N) 배열 3개를 불필요하게 할당해 대용량에서 메모리 낭비.",
        },
        {
          cue: "전환 아이디어",
          text: "각 수포자 패턴을 길이 N까지 미리 반복 생성한 뒤 answers와 1:1 대조.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간·O(N) 공간 · 인덱스 나머지(%) 조회로 O(1) 공간 최적화 가능.",
        },
      ],
      pros: [
        "시각적 디버깅: 확장된 수포자 답안 전체를 직관적으로 확인 가능",
        "CPython 가속: C 레벨 zip 순회 덕분에 소규모 Python 입력에서 빠름",
      ],
      cons: [
        "메모리 3배 할당: N에 비례하는 O(N) 배열 3개를 추가로 생성",
        "대용량 한계: N이 수백만 건 이상으로 커지면 메모리 초과 위험",
      ],
      snippetLang: "java",
      snippetCode: `int[] p1 = new int[n], p2 = new int[n], p3 = new int[n];
for (int i = 0; i < n; i++) {
    p1[i] = b1[i % 5]; p2[i] = b2[i % 8]; p3[i] = b3[i % 10];
}
// 이후 answers와 1:1 비교`,
    },
    {
      id: "approach-2-modulo-single-pass",
      stepLabel: "Approach 2 · 최적 풀이",
      title: "단일 패스 나머지(%) 인덱싱 + 고정 배열 반환",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      summary:
        "답안 배열을 복제하지 않고 i % 5, i % 8, i % 10으로 즉시 매칭하며 1번의 순회로 3명의 점수를 동시에 집계합니다. 이후 1→2→3 순차 비교로 동점자를 정렬 없이 반환합니다.",
      interviewScript:
        "answers를 단 한 번만 순회하면서 인덱스 i에 대해 i % 5, i % 8, i % 10으로 각 수포자의 답안을 바로 조회하면 추가 공간이 상수 O(1)로 줄어듭니다. 점수를 모두 모은 뒤 1번부터 3번까지 순서대로 maxScore와 같은 번호를 결과 배열에 넣으면 별도 정렬 없이 오름차순 반환까지 보장됩니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Python 바이트코드 루프에서는 % 연산 3만 회가 C-level zip보다 소폭(0.98 vs 0.83 ms) 느림.",
        },
        {
          cue: "전환 아이디어",
          text: "배열 복제 없이 i % 5, i % 8, i % 10으로 즉시 조회해 단일 루프로 채점.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간·O(1) 공간 달성 · Java 실측 0.0631 ms로 확장 배열 대비 1.62배 가속.",
        },
      ],
      pros: [
        "공간 복잡도 최적: O(N) 시간 · O(1) 보조 공간으로 대용량 스트림 대응",
        "캐시 지역성: answers 1회 순회로 Java 실측 0.0631 ms 달성",
        "정렬 생략: 1→2→3 순회 비교만으로 오름차순 반환 보장",
      ],
      cons: [
        "인터프리터 비용: Python 순수 루프에서는 % 연산으로 인해 C zip 대비 1.19배 차이",
      ],
      snippetLang: "java",
      snippetCode: `int s1 = 0, s2 = 0, s3 = 0;
for (int i = 0; i < answers.length; i++) {
    int a = answers[i];
    if (a == p1[i % 5]) s1++;
    if (a == p2[i % 8]) s2++;
    if (a == p3[i % 10]) s3++;
}`,
    },
  ],
  implementations: [
    {
      id: "java-modulo",
      language: "java",
      approachId: "approach-2-modulo-single-pass",
      label: "Approach 2 · 단일 패스 Modulo (권장)",
      complexity: "O(N) time / O(1) space",
      notes: "동점자 개수만큼 정확한 크기의 int[]를 1회 할당해 List/Stream 박싱 오버헤드를 제거했습니다. 실측 0.0631 ms.",
      code: `public class Solution {
    public int[] solve(int[] answers) {
        int[] p1 = {1, 2, 3, 4, 5};
        int[] p2 = {2, 1, 2, 3, 2, 4, 2, 5};
        int[] p3 = {3, 3, 1, 1, 2, 2, 4, 4, 5, 5};

        int s1 = 0, s2 = 0, s3 = 0;
        for (int i = 0; i < answers.length; i++) {
            int a = answers[i];
            if (a == p1[i % 5]) s1++;
            if (a == p2[i % 8]) s2++;
            if (a == p3[i % 10]) s3++;
        }

        int mx = Math.max(s1, Math.max(s2, s3));
        int cnt = (s1 == mx ? 1 : 0) + (s2 == mx ? 1 : 0) + (s3 == mx ? 1 : 0);
        int[] out = new int[cnt];
        int idx = 0;
        if (s1 == mx) out[idx++] = 1;
        if (s2 == mx) out[idx++] = 2;
        if (s3 == mx) out[idx++] = 3;
        return out;
    }
}`,
    },
    {
      id: "python-modulo",
      language: "python",
      approachId: "approach-2-modulo-single-pass",
      label: "Approach 2 · 단일 패스 Modulo (권장)",
      complexity: "O(N) time / O(1) space",
      notes: "튜플 상수와 단일 루프로 O(1) 공간을 유지합니다. 실측 0.9805 ms.",
      code: `def solve(answers: list[int]) -> list[int]:
    p1 = (1, 2, 3, 4, 5)
    p2 = (2, 1, 2, 3, 2, 4, 2, 5)
    p3 = (3, 3, 1, 1, 2, 2, 4, 4, 5, 5)
    s1 = s2 = s3 = 0

    for i, ans in enumerate(answers):
        if ans == p1[i % 5]:
            s1 += 1
        if ans == p2[i % 8]:
            s2 += 1
        if ans == p3[i % 10]:
            s3 += 1

    mx = max(s1, s2, s3)
    res: list[int] = []
    if s1 == mx:
        res.append(1)
    if s2 == mx:
        res.append(2)
    if s3 == mx:
        res.append(3)
    return res`,
    },
    {
      id: "python-expand",
      language: "python",
      approachId: "approach-1-expand",
      label: "Approach 1 · 패턴 확장 + zip (비교군)",
      complexity: "O(N) time / O(N) space",
      notes: "O(N) 메모리를 쓰지만 CPython의 zip C 루프 덕분에 N=10,000에서는 0.8273 ms로 소폭 빠른 결과를 보입니다.",
      code: `def solve_expand(answers: list[int]) -> list[int]:
    n = len(answers)
    p1 = ([1, 2, 3, 4, 5] * (n // 5 + 1))[:n]
    p2 = ([2, 1, 2, 3, 2, 4, 2, 5] * (n // 8 + 1))[:n]
    p3 = ([3, 3, 1, 1, 2, 2, 4, 4, 5, 5] * (n // 10 + 1))[:n]
    s1 = sum(1 for a, b in zip(answers, p1) if a == b)
    s2 = sum(1 for a, b in zip(answers, p2) if a == b)
    s3 = sum(1 for a, b in zip(answers, p3) if a == b)
    mx = max(s1, s2, s3)
    return [i + 1 for i, s in enumerate((s1, s2, s3)) if s == mx]`,
    },
  ],
  dryRun: {
    title: "동점자 발생 케이스 Modulo 카운팅 추적 (Dry-Run)",
    inputDescription: "answers = [1, 3, 2, 4, 2]",
    expectedOutput: "[1, 2, 3]",
    steps: [
      {
        step: 1,
        phase: "i = 0 (ans = 1)",
        action: "p1[0]=1, p2[0]=2, p3[0]=3",
        state: "scores = [1, 0, 0]",
        note: "1번 정답",
      },
      {
        step: 2,
        phase: "i = 1 (ans = 3)",
        action: "p1[1]=2, p2[1]=1, p3[1]=3",
        state: "scores = [1, 0, 1]",
        note: "3번 정답",
      },
      {
        step: 3,
        phase: "i = 2 (ans = 2)",
        action: "p1[2]=3, p2[2]=2, p3[2]=1",
        state: "scores = [1, 1, 1]",
        note: "2번 정답",
      },
      {
        step: 4,
        phase: "i = 3 (ans = 4)",
        action: "p1[3]=4, p2[3]=3, p3[3]=1",
        state: "scores = [2, 1, 1]",
        note: "1번 정답",
      },
      {
        step: 5,
        phase: "i = 4 (ans = 2)",
        action: "p1[4]=5, p2[4]=2, p3[4]=2",
        state: "scores = [2, 2, 2]",
        note: "2번·3번 정답 → mx=2, 전원 동점 [1, 2, 3]",
      },
    ],
    resultSummary: "모든 수포자가 2점 동점이므로 번호 오름차순 [1, 2, 3]을 반환합니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 10000,
      nCompletion: 3,
      nameLength: 10,
      uniqueNames: 5,
      duplicateEntries: 0,
      missingName: "[1]",
      description:
        "최대 제약 N=10,000, 1~5 난수 정답(seed=20261221) 및 N=1 전원 0점 동점 경계 케이스 포함 20회 반복 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "[1]", status: "PASS", note: "1번 단독 최고점" },
          { caseName: "case2_tie_all", n: 5, expected: "[1, 2, 3]", status: "PASS", note: "전원 2점 동점" },
          { caseName: "case3_min_n1", n: 1, expected: "[3]", status: "PASS", note: "N=1 최소 경계" },
          { caseName: "case4_zero_tie", n: 1, expected: "[1, 2, 3]", status: "PASS", note: "전원 0점 동점" },
          { caseName: "case5_max_10k", n: 10000, expected: "[1]", status: "PASS", note: "N=10,000 최대 제약" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_expand",
            label: "Approach 1 · 패턴 확장 배열",
            complexity: "O(N) space",
            runs: 20,
            meanMs: 0.1233,
            medianMs: 0.102,
            minMs: 0.1006,
            p95Ms: 0.1138,
            maxMs: 0.5043,
            ratioVsBest: "1.62x",
          },
          {
            approachKey: "approach2_modulo",
            label: "Approach 2 · 단일 패스 Modulo",
            complexity: "O(1) space",
            runs: 20,
            meanMs: 0.0656,
            medianMs: 0.0631,
            minMs: 0.0617,
            p95Ms: 0.0803,
            maxMs: 0.0819,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서는 불필요한 배열 할당을 없앤 단일 패스 Modulo(0.0631 ms)가 패턴 확장(0.1020 ms)보다 1.62배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 5, expected: "[1]", status: "PASS", note: "1번 단독 최고점" },
          { caseName: "case2_tie_all", n: 5, expected: "[1, 2, 3]", status: "PASS", note: "전원 2점 동점" },
          { caseName: "case3_min_n1", n: 1, expected: "[3]", status: "PASS", note: "N=1 최소 경계" },
          { caseName: "case4_zero_tie", n: 1, expected: "[1, 2, 3]", status: "PASS", note: "전원 0점 동점" },
          { caseName: "case5_max_10k", n: 10000, expected: "[1]", status: "PASS", note: "N=10,000 최대 제약" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_expand",
            label: "Approach 1 · 패턴 확장 + zip",
            complexity: "O(N) space",
            runs: 20,
            meanMs: 0.8387,
            medianMs: 0.8273,
            minMs: 0.8214,
            p95Ms: 0.8793,
            maxMs: 0.9271,
            ratioVsBest: "1.00x (C 루프)",
          },
          {
            approachKey: "approach2_modulo",
            label: "Approach 2 · 단일 패스 Modulo",
            complexity: "O(1) space",
            runs: 20,
            meanMs: 0.9804,
            medianMs: 0.9805,
            minMs: 0.9788,
            p95Ms: 0.9824,
            maxMs: 0.9829,
            ratioVsBest: "1.19x",
          },
        ],
        takeaway: "Python에서는 zip()이 C 레벨에서 동작해 N=10,000에서 약간(0.827 ms vs 0.981 ms) 빠르지만, O(1) 메모리와 확장성 면에서는 Modulo가 정석입니다.",
      },
    ],
    interpretationNotes: [
      "Java는 JIT 컴파일된 원시 루프 덕분에 O(1) 공간 Modulo 방식이 더 빠르며, Python은 바이트코드 루프 % 연산 3만 회보다 C 레벨 zip() 순회가 소폭 빠른 흥미로운 런타임 차이를 보였습니다.",
      "그러나 N이 수천만 건으로 증가하면 패턴 확장 방식은 O(N) 메모리 압박으로 급격히 느려지므로 실무와 라이브코딩에서는 Modulo 방식이 표준입니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-many-students",
      title: "수포자가 K명(10만 명)이고 각각 다른 패턴 길이를 가질 때",
      interviewerQuestion:
        "수포자가 3명이 아니라 K명(수만 명)으로 늘어나고 패턴이 동적으로 주어진다면 어떻게 일반화하고 최적화할 수 있나요?",
      intent: "하드코딩된 s1/s2/s3를 데이터 기반 루프로 일반화하고 주기성(LCM) 활용 가능성을 파악하는지 확인",
      keyPoints: [
        "List<int[]> patterns로 수포자 패턴을 추상화해 O(N · K) 일반 채점 엔진 구성",
        "각 패턴 길이 L_j가 작다면(예: ≤ 20) answers의 빈도나 주기별(i % L_j) 위치별 선택지 빈도표 count[j][pos][choice]를 미리 집계하면 O(N + ΣL_j)에 채점 가능",
      ],
      answerScript:
        "patterns 배열로 수포자 패턴을 추상화하면 K명에게 O(N · K)로 일반화됩니다. 문제 수 N과 수포자 K가 크고 패턴 길이 L이 작다면, 고유 주기 길이별로 freq[pos][answer] 빈도표를 한 번만 집계해 각 수포자는 자기 패턴 길이만큼만 합산하는 O(N·D + ΣL)로 최적화할 수 있습니다.",
      tradeoffNote: "고유 패턴 길이 종류 수 D가 적을수록 빈도표 재사용의 이득이 극대화됩니다.",
    },
    {
      id: "fu-2-zero-tie",
      title: "전원 0점일 때의 반환 정책",
      interviewerQuestion:
        "아무도 한 문제도 맞히지 못해 모두가 0점이라면 빈 배열을 반환해야 할까요, 아니면 [1, 2, 3]을 반환해야 할까요?",
      intent: "경계 조건 해석 및 명세 확인 습관 점검",
      keyPoints: [
        "문제 명세상 '가장 문제를 많이 맞힌 사람'이 동점일 때 전원 오름차순 반환이므로 0점 동점도 [1, 2, 3]",
        "구현 시 maxScore 초기값을 0이 아닌 -1로 두면 비교 로직의 일관성을 명확히 유지 가능",
      ],
      answerScript:
        "문제 명세가 최고 득점자 전원 오름차순 반환이므로 전원 0점이어도 최고점 0점에 해당하는 [1, 2, 3]을 반환합니다. 실무 API라면 '최소 1문항 이상 정답자만 인정' 같은 정책 여부를 먼저 확인하고, maxScore 비교 기준을 명확히 정의하겠습니다.",
      tradeoffNote: "maxScore 초기값을 Integer.MIN_VALUE로 두면 음수 감점이 추가되어도 일관성이 유지됩니다.",
    },
    {
      id: "fu-3-streaming-and-weighted",
      title: "문제별 배점이 다르고 답안이 스트리밍으로 들어온다면?",
      interviewerQuestion:
        "모든 문항이 1점이 아니라 문항별 배점 `weights[i]`가 주어지고, 문항 수 N이 1억 개로 스트리밍 입력된다면 어떻게 대응하시겠습니까?",
      intent: "주기 패턴 스트리밍 채점 및 정수 오버플로 방어 설계 확인",
      keyPoints: [
        "단일 패스 모듈러 인덱싱 구조는 각 수포자의 누적 점수 변수 3개만 유지하므로 스트리밍 환경에서도 O(1) 공간으로 그대로 동작",
        "문항 배점이 `10^4` 이상이고 N = `10^8`이면 총점이 `10^12`를 넘어 32비트 `int`가 오버플로 → 점수 누적 타입을 `long`으로 승격",
        "주기 패턴 길이가 고정되어 있으므로 `idx % patternLen`만 순차 증가시켜 나눗셈(`%`) 대신 조건부 리셋(`if (++p == len) p = 0`)으로 CPU 파이프라인 분기 최적화 가능",
      ],
      answerScript:
        "O(1) 공간 스트리밍 구조 그대로 (answer, weight) 쌍을 1건씩 읽으며 각 수포자의 포인터를 전진시키고 일치 시 score += weight를 누적합니다. N=1억이면 총점이 int를 초과하므로 누적 배열을 long[]으로 승격하고, % 대신 포인터 래핑(if (++p == len) p = 0)으로 분기 비용을 줄이겠습니다.",
      tradeoffNote: "조건부 포인터 리셋은 정수 나눗셈(%) 명령어보다 CPU 사이클이 짧아 스트리밍 채점에 유리합니다.",
    },
  ],
};
