import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "sort-kth-number",
  categoryId: "sort",
  title: "K번째수",
  level: 1,
  programmersId: "42748",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42748",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "1-indexed 구간 슬라이싱과 불변성(원본 배열 보존)을 실수 없이 처리하고, 원소 값 범위(1~100)를 활용한 계수 정렬(Counting Sort) 및 대규모 쿼리 확장(Quickselect / Merge Sort Tree)까지 연결합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "2 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "6 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "3 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(M · N log N) (구간 정렬) → O(M · (N + V)) (계수 정렬)",
    keyPattern: "구간 슬라이스 정렬 / 계수 정렬(Counting Sort)",
  },
  spec: {
    problemStatement: [
      "정수 배열 array와 [i, j, k] 형태의 질의 목록 commands가 주어집니다. 각 질의마다 array의 i번째 원소부터 j번째 원소까지(1-indexed 양끝 포함)를 잘라낸 뒤 오름차순으로 정렬하고, 그 결과에서 k번째 위치에 있는 원소를 찾아 순서대로 배열에 담아 반환해야 합니다.",
      "배열 array의 길이는 1 이상 100 이하이며 각 원소는 1 이상 100 이하의 자연수입니다. commands의 길이는 1 이상 50 이하로 주어집니다.",
      "핵심 구현 포인트는 1-indexed 구간 [i, j]를 언어별 0-indexed 슬라이스 `[i-1, j)`(끝 인덱스 exclusive)로 정확히 변환하는 것과, 질의 간에 원본 배열 array의 원소 순서가 변경되지 않도록 복사본(또는 읽기 전용 카운팅)으로 처리하는 것입니다.",
    ],
    sampleCases: [
      {
        input: "array = [1, 5, 2, 6, 3, 7, 4]\ncommands = [[2, 5, 3], [4, 4, 1], [1, 7, 3]]",
        output: "[5, 6, 3]",
        explanation:
          "1) [5, 2, 6, 3] 정렬 → [2, 3, 5, 6]의 3번째는 5, 2) [6]의 1번째는 6, 3) 전체 정렬 [1..7]의 3번째는 3입니다.",
      },
      {
        input: "array = [42]\ncommands = [[1, 1, 1]]",
        output: "[42]",
        explanation:
          "길이 1인 배열에서 단일 원소 구간 [1, 1]의 1번째 원소는 42입니다.",
      },
      {
        input: "array = [3, 3, 3, 1, 1]\ncommands = [[1, 5, 3], [2, 4, 2]]",
        output: "[3, 3]",
        explanation:
          "중복 원소가 포함된 구간에서도 정렬 후 중복을 보존한 채 k번째(1-indexed) 값을 그대로 선택합니다.",
      },
    ],
    summary:
      "원본 배열의 [i, j] 구간(1-indexed)을 추출·정렬해 k번째 원소를 구하는 복수 질의를 처리하는 문제로, 슬라이스 경계와 값 범위 활용 최적화가 핵심입니다.",
    specSummary: {
      goal: "각 [i, j, k] 질의마다 1-indexed 구간 정렬 후 k번째 원소 추출",
      input: "array (1 ≤ N ≤ 100, 값 1~100), commands ([i, j, k] 질의 M ≤ 50)",
      output: "질의별 k번째 값을 순서대로 담은 길이 M 정수 배열",
      keyConstraints: [
        "1 ≤ N ≤ 100, M ≤ 50",
        "원소 값 1 ≤ V ≤ 100",
        "1-indexed 반열린 변환",
        "원본 배열 불변 유지",
      ],
    },
    deductionFormula: {
      constraint: "N = 100, M = 50 (확장 10k × 500)",
      budget: "구간 정렬 ~3.3×10⁴ / 확장 시 10⁷ 이내",
      targetComplexity: "O(M · N log N) → O(M · (N + V))",
    },
    edgeCaseMatrix: [
      {
        caseName: "단일 원소 구간",
        sampleInput: "array=[42], cmd=[1, 1, 1]",
        handling: "0-indexed [0, 1) 슬라이스로 길이 1 배열 인덱스 0 안전 추출",
      },
      {
        caseName: "전체 배열 구간",
        sampleInput: "i=1, j=N",
        handling: "copyOfRange(0, N) / array[0:N] 반열린 끝 경계 일치 확인",
      },
      {
        caseName: "중복 원소 포함",
        sampleInput: "[3, 3, 3, 1, 1], cmd=[1, 5, 3]",
        handling: "Set 중복 제거 금지 · 다중집합 빈도 그대로 k번째 선택",
      },
      {
        caseName: "복수 질의 간섭",
        sampleInput: "commands=[[2,5,3], [1,7,3]]",
        handling: "원본 array 직접 정렬 금지 · 구간 복사 또는 읽기 전용 카운팅",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "질의 1 추출 · [2, 5, 3] → array[1..4]",
        arrayTitle: "array (1-indexed [2, 5] 구간 추출)",
        items: [
          { value: "1", state: "idle" },
          { value: "5", state: "active" },
          { value: "2", state: "active" },
          { value: "6", state: "active" },
          { value: "3", state: "active" },
          { value: "7", state: "idle" },
          { value: "4", state: "idle" },
        ],
        mapState: [
          { key: "from(i-1)", count: 1 },
          { key: "to(j)", count: 5 },
          { key: "target k", count: 3 },
        ],
        note: "0-indexed 반열린 구간 [1, 5) → [5, 2, 6, 3] 추출 (원본 불변)",
      },
      {
        step: 2,
        label: "질의 1 정렬 · k=3 선택 → 5",
        arrayTitle: "정렬된 슬라이스 [2, 3, 5, 6]",
        items: [
          { value: "2", state: "done" },
          { value: "3", state: "done" },
          { value: "5", state: "missing" },
          { value: "6", state: "done" },
        ],
        mapState: [{ key: "ans[0]", count: 5, delta: "inc" }],
        note: "오름차순 정렬 후 k-1 = 인덱스 2 값 5 확정",
      },
      {
        step: 3,
        label: "질의 2 · [4, 4, 1] 단일 원소 → 6",
        arrayTitle: "array (1-indexed [4, 4] 구간 추출)",
        items: [
          { value: "1", state: "idle" },
          { value: "5", state: "idle" },
          { value: "2", state: "idle" },
          { value: "6", state: "missing" },
          { value: "3", state: "idle" },
          { value: "7", state: "idle" },
          { value: "4", state: "idle" },
        ],
        mapState: [
          { key: "ans[0]", count: 5 },
          { key: "ans[1]", count: 6, delta: "inc" },
        ],
        note: "구간 [3, 4)는 [6] 단일 원소 → 1번째 값 6 확정",
      },
      {
        step: 4,
        label: "질의 3 추출 · [1, 7, 3] 전체 구간",
        arrayTitle: "array (1-indexed [1, 7] 전체 추출)",
        items: [
          { value: "1", state: "active" },
          { value: "5", state: "active" },
          { value: "2", state: "active" },
          { value: "6", state: "active" },
          { value: "3", state: "active" },
          { value: "7", state: "active" },
          { value: "4", state: "active" },
        ],
        mapState: [
          { key: "from(i-1)", count: 0 },
          { key: "to(j)", count: 7 },
          { key: "target k", count: 3 },
        ],
        note: "구간 [0, 7) 전체 복사 → [1, 5, 2, 6, 3, 7, 4]",
      },
      {
        step: 5,
        label: "질의 3 정렬 · k=3 선택 → 3",
        arrayTitle: "정렬된 슬라이스 [1..7]",
        items: [
          { value: "1", state: "done" },
          { value: "2", state: "done" },
          { value: "3", state: "missing" },
          { value: "4", state: "done" },
          { value: "5", state: "done" },
          { value: "6", state: "done" },
          { value: "7", state: "done" },
        ],
        mapState: [
          { key: "ans[0]", count: 5 },
          { key: "ans[1]", count: 6 },
          { key: "ans[2]", count: 3, delta: "inc" },
        ],
        note: "정렬 후 인덱스 k-1 = 2 위치의 값 3 확정",
      },
      {
        step: 6,
        label: "최종 결과 확정 · [5, 6, 3]",
        arrayTitle: "원본 array 불변 확인",
        items: [
          { value: "1", state: "done" },
          { value: "5", state: "done" },
          { value: "2", state: "done" },
          { value: "6", state: "done" },
          { value: "3", state: "done" },
          { value: "7", state: "done" },
          { value: "4", state: "done" },
        ],
        mapState: [
          { key: "ans[0]", count: 5, delta: "remain" },
          { key: "ans[1]", count: 6, delta: "remain" },
          { key: "ans[2]", count: 3, delta: "remain" },
        ],
        note: "원본 배열 훼손 없이 3건 질의 결과 [5, 6, 3] 반환",
      },
    ],
    signature: {
      java: "int[] solve(int[] array, int[][] commands)",
      python: "def solve(array: list[int], commands: list[list[int]]) -> list[int]:",
    },
    inputOutput: {
      input: [
        "array: 1~100 범위의 정수 배열 (1 ≤ N ≤ 100)",
        "commands: [i, j, k] 1-indexed 질의 배열 (1 ≤ M ≤ 50, 1 ≤ i ≤ j ≤ N, 1 ≤ k ≤ j - i + 1)",
      ],
      output: "각 질의의 정렬된 구간 내 k번째 원소를 담은 길이 M 정수 배열",
    },
    constraints: [
      {
        label: "배열 길이 N / 질의 수 M",
        value: "1 ≤ N ≤ 100, 1 ≤ M ≤ 50",
        implication: "최악 M·N log N ≈ 3.3×10⁴ 연산으로 기본 구간 정렬도 1ms 이내 통과. 단 N=10⁵ 확장 대비 필요",
      },
      {
        label: "원소 값 범위 V",
        value: "1 ≤ array[x] ≤ 100",
        implication: "값의 도메인이 100으로 고정되어 있어 비교 정렬(N log N) 대신 계수 정렬 O(N + V) 가능",
      },
      {
        label: "1-indexed 경계",
        value: "1 ≤ i ≤ j ≤ N, 1 ≤ k ≤ j-i+1",
        implication: "Java copyOfRange(i - 1, j), Python array[i - 1 : j]는 모두 반열린 구간 [i-1, j)로 정확히 일치",
      },
      {
        label: "원본 불변성",
        value: "복수 질의 독립 실행",
        implication: "in-place sort를 원본에 직접 적용하면 이후 질의가 오염됨 → 반드시 구간 복사 또는 읽기 전용 스캔",
      },
    ],
    complexityDeduction: {
      headline: "소규모 N ≤ 100은 슬라이스 정렬로 충분, 값 범위(≤100) 및 규모 확장 시 계수 정렬/Quickselect",
      rationale: [
        "질의당 구간 복사 O(N) + 정렬 O(N log N)을 수행하면 M개 질의에 O(M · N log N)이 걸리며, 기본 제약(N≤100, M≤50)에서는 가장 코드가 짧고 읽기 좋습니다.",
        "만약 N = 10,000, M = 500으로 규모가 커지고 값 범위가 여전히 1..100이라면, 길이 101 빈도 배열에 구간 값을 세고 누적합으로 k번째를 찾는 계수 정렬이 O(M · (N + V))로 비교 정렬보다 훨씬 빠릅니다(실측 Java 61.15배, Python 3.83배).",
        "값 범위가 10⁹처럼 넓고 N이 크다면 평균 O(N) Quickselect 또는 오프라인 질의 시 Merge Sort Tree(O((N + M log²N) log N))로 확장할 수 있습니다.",
      ],
    },
    edgeCases: [
      "i == j, k == 1 (단일 원소 슬라이스): 길이 1 배열에서 인덱스 0 접근 안전성",
      "i == 1, j == N (전체 배열 슬라이스): 끝 경계 exclusive 인덱스가 배열 길이 N과 일치",
      "중복 원소가 k번째 경계에 걸친 경우: Set으로 중복 제거하면 오답, 다중집합(Multiset) 그대로 정렬/카운트",
      "질의 간 원본 배열 오염: Python 슬라이싱(`array[i-1:j]`)과 Java `Arrays.copyOfRange`는 새 배열을 반환하므로 안전",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "array = [1, 5, 2, 6, 3, 7, 4], commands = [[2,5,3],[4,4,1],[1,7,3]]",
        output: "[5, 6, 3]",
        note: "1-indexed 구간 슬라이스와 k번째 선택",
      },
      {
        label: "예시 2 (단일 원소)",
        input: "array = [42], commands = [[1, 1, 1]]",
        output: "[42]",
        note: "최소 길이 N=1, i=j=1 경계",
      },
      {
        label: "예시 3 (중복 포함)",
        input: "array = [3, 3, 3, 1, 1], commands = [[1, 5, 3], [2, 4, 2]]",
        output: "[3, 3]",
        note: "중복값 보존 확인",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-slice-sort",
      stepLabel: "Approach 1 · Baseline (스펙 표준)",
      title: "구간 복사 + 표준 비교 정렬 (copyOfRange / sorted)",
      verdict: "improved",
      timeComplexity: "O(M · N log N)",
      spaceComplexity: "O(N) (임시 슬라이스)",
      summary:
        "질의마다 [i-1, j) 구간을 새 배열로 복사해 정렬한 뒤 k-1 인덱스를 추출합니다.",
      interviewScript:
        "현재 제약 N≤100, M≤50에서는 구간을 copyOfRange(i-1, j)로 복사해 Arrays.sort한 뒤 [k-1]을 꺼내는 풀이가 가장 간결하고 가독성이 좋습니다. 다만 N=10,000, M=500처럼 규모가 커지면 매번 O(N log N) 비교 정렬을 반복하는 점이 병목이 되므로, 값 범위(1..100)를 활용한 계수 정렬이나 Quickselect로 개선할 수 있습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "질의마다 구간 배열을 새로 할당하고 O(N log N) 비교 정렬을 반복.",
        },
        {
          cue: "전환 아이디어",
          text: "copyOfRange(i−1, j)로 원본을 보존한 채 슬라이스만 정렬해 [k−1] 반환.",
        },
        {
          cue: "복잡도 근거",
          text: "O(M·N log N)으로 N≤100, M≤50 통과 · 단 10k×500에선 계수 정렬 대비 61x 느림.",
        },
      ],
      pros: [
        "간결한 구현: 1~3줄로 끝나 인덱스 실수 여지 최소화",
        "범용성: 값 범위 제한(1~100)이 사라져도 그대로 동작",
      ],
      cons: [
        "대규모 병목: 10k×500 실측 기준 계수 정렬 대비 Java 61.15배 느림",
      ],
      snippetLang: "java",
      snippetCode: `int[] slice = Arrays.copyOfRange(array, cmd[0] - 1, cmd[1]);
Arrays.sort(slice);
ans[idx] = slice[cmd[2] - 1];`,
    },
    {
      id: "approach-2-quickselect",
      stepLabel: "Approach 2 · 비교 기반 개선",
      title: "구간 복사 + Quickselect (부분 선택)",
      verdict: "baseline",
      timeComplexity: "평균 O(M · N), 최악 O(M · N²)",
      spaceComplexity: "O(N)",
      summary:
        "구간 전체를 정렬할 필요 없이 k-1번째 피벗 위치만 확정하는 Hoare/Lomuto 파티션 기반 Quickselect를 적용합니다.",
      interviewScript:
        "값 범위가 넓어 계수 정렬을 못 쓰지만 N이 크다면, 전체 정렬 대신 k번째 원소만 찾는 Quickselect를 써서 평균 O(N)으로 낮출 수 있습니다. 단, 정렬된 입력에서 고정 피벗을 쓰면 O(N²)으로 퇴화할 수 있어 랜덤 피벗이나 Median-of-Three 선택이 필요합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "소규모 N≤100에서는 파티션·재귀 오버헤드가 있어 표준 정렬보다 느릴 수 있음.",
        },
        {
          cue: "전환 아이디어",
          text: "전체 정렬 대신 k−1번째 피벗 위치만 확정하는 파티션 선택(Quickselect) 적용.",
        },
        {
          cue: "복잡도 근거",
          text: "평균 O(M·N)이지만 최악 O(M·N²) 방어를 위해 랜덤 피벗/Introselect 필요.",
        },
      ],
      pros: [
        "도메인 독립: 값 범위가 10⁹로 넓어도 평균 O(N)으로 k번째 선택",
      ],
      cons: [
        "작은 구간 비효율: N≤100에선 캐시 친화적인 Timsort/Dual-Pivot보다 불리",
      ],
      snippetLang: "python",
      snippetCode: `# 개념 스니펫: k번째만 확정할 때 평균 O(N)
# 실무에서는 랜덤 피벗 또는 Introselect 사용`,
    },
    {
      id: "approach-3-counting",
      stepLabel: "Approach 3 · 최적 풀이 (도메인 특화)",
      title: "고정 버킷(1..100) 계수 정렬 + 누적 빈도 탐색",
      verdict: "optimal",
      timeComplexity: "O(M · (N + V)) (V = 100)",
      spaceComplexity: "O(V) (추가 배열 재사용)",
      summary:
        "값 범위가 1~100으로 좁다는 제약을 활용해 길이 101 카운트 배열 하나를 재사용하며 구간 빈도를 세고, 누적합이 k 이상이 되는 첫 값을 반환합니다.",
      interviewScript:
        "문제의 숨은 조건인 '원소가 1~100 이하'를 활용하면 비교 정렬과 슬라이스 메모리 할당 자체를 없앨 수 있습니다. 길이 101 int 배열 하나만 두고 [i-1, j)를 읽으며 카운팅한 뒤 1부터 누적합이 k 이상이 되는 첫 값을 반환하면, 10,000건·500질의 기준 Java에서 61.15배, Python에서 3.83배 빠릅니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "원소 값 상한 V가 10⁹로 넓어지면 고정 빈도 배열 적용 불가.",
        },
        {
          cue: "전환 아이디어",
          text: "길이 101 버퍼를 재사용해 [i−1, j) 빈도를 세고 누적합 ≥ k 첫 값 반환.",
        },
        {
          cue: "복잡도 근거",
          text: "O(M·(N+V)) · 10k×500 기준 Java 0.76 ms(61.15x), Python 31.95 ms(3.83x).",
        },
      ],
      pros: [
        "할당 제로: 슬라이스 복사 없이 길이 101 재사용 버퍼로 동작",
        "압도적 속도: 10k×500 실측 Java 0.76 ms(61.15x), Python 31.95 ms(3.83x)",
      ],
      cons: [
        "도메인 의존: 값 상한 V가 10⁹로 커지면 Quickselect/PST로 전환 필수",
      ],
      snippetLang: "java",
      snippetCode: `Arrays.fill(counts, 0);
for (int i = from; i < to; i++) counts[array[i]]++;
int acc = 0;
for (int v = 1; v <= 100; v++) {
    acc += counts[v];
    if (acc >= k) { ans[idx] = v; break; }
}`,
    },
  ],
  implementations: [
    {
      id: "java-counting",
      language: "java",
      approachId: "approach-3-counting",
      label: "Approach 3 · 계수 정렬 (대규모 최고 속도)",
      complexity: "O(M · (N + V)) time / O(V) space",
      notes:
        "원소 범위 1..100을 활용해 동적 배열 할당과 비교 정렬을 제거했습니다. N=10k, M=500 기준 0.76 ms.",
      code: `import java.util.Arrays;

public class Solution {
    public int[] solveCounting(int[] array, int[][] commands) {
        int[] ans = new int[commands.length];
        int[] counts = new int[101];
        for (int idx = 0; idx < commands.length; idx++) {
            Arrays.fill(counts, 0);
            int from = commands[idx][0] - 1;
            int to = commands[idx][1];
            int k = commands[idx][2];
            for (int i = from; i < to; i++) {
                counts[array[i]]++;
            }
            int acc = 0;
            for (int v = 1; v <= 100; v++) {
                acc += counts[v];
                if (acc >= k) {
                    ans[idx] = v;
                    break;
                }
            }
        }
        return ans;
    }
}`,
    },
    {
      id: "java-slice-sort",
      language: "java",
      approachId: "approach-1-slice-sort",
      label: "Approach 1 · copyOfRange + Arrays.sort (표준)",
      complexity: "O(M · N log N) time / O(N) space",
      notes:
        "원소 값 범위에 의존하지 않는 가장 간결한 표준 구현입니다. N≤100 스펙에서는 매우 깔끔합니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int[] solveSort(int[] array, int[][] commands) {
        int[] ans = new int[commands.length];
        for (int idx = 0; idx < commands.length; idx++) {
            int[] cmd = commands[idx];
            int[] slice = Arrays.copyOfRange(array, cmd[0] - 1, cmd[1]);
            Arrays.sort(slice);
            ans[idx] = slice[cmd[2] - 1];
        }
        return ans;
    }
}`,
    },
    {
      id: "python-counting",
      language: "python",
      approachId: "approach-3-counting",
      label: "Approach 3 · 계수 정렬",
      complexity: "O(M · (N + V)) time / O(V) space",
      notes:
        "N=10k, M=500 기준 31.95 ms로 슬라이스 정렬(122.23 ms)보다 3.83배 빠릅니다.",
      code: `def solve_counting(array: list[int], commands: list[list[int]]) -> list[int]:
    ans = []
    for i, j, k in commands:
        counts = [0] * 101
        for x in array[i - 1 : j]:
            counts[x] += 1
        acc = 0
        for v in range(1, 101):
            acc += counts[v]
            if acc >= k:
                ans.append(v)
                break
    return ans`,
    },
    {
      id: "python-slice-sort",
      language: "python",
      approachId: "approach-1-slice-sort",
      label: "Approach 1 · 슬라이스 + sorted (표준)",
      complexity: "O(M · N log N) time / O(N) space",
      notes:
        "한 줄 리스트 컴프리헨션으로 간결하게 작성 가능한 표준 풀이입니다.",
      code: `def solve_sort(array: list[int], commands: list[list[int]]) -> list[int]:
    return [sorted(array[i - 1 : j])[k - 1] for i, j, k in commands]`,
    },
  ],
  dryRun: {
    title: "질의별 구간 슬라이스 정렬 추적 (Dry-Run)",
    inputDescription: "array = [1, 5, 2, 6, 3, 7, 4], commands = [[2, 5, 3], [4, 4, 1], [1, 7, 3]]",
    expectedOutput: "[5, 6, 3]",
    steps: [
      {
        step: 1,
        phase: "질의 1: [2, 5, 3]",
        action: "slice = array[1 : 5]",
        state: "[5, 2, 6, 3]",
        note: "1-indexed 2~5번째 → 0-indexed [1, 5)",
      },
      {
        step: 2,
        phase: "질의 1: 정렬·선택",
        action: "sort(slice)[2]",
        state: "[2, 3, 5, 6] → 5",
        note: "3번째 원소 → 인덱스 2인 5 선택",
      },
      {
        step: 3,
        phase: "질의 2: [4, 4, 1]",
        action: "slice = array[3 : 4]",
        state: "[6] → 6",
        note: "단일 원소 구간, 인덱스 0인 6 선택",
      },
      {
        step: 4,
        phase: "질의 3: [1, 7, 3]",
        action: "slice = array[0 : 7]",
        state: "[1, 2, 3, 4, 5, 6, 7] → 3",
        note: "전체 구간 정렬 후 3번째 원소 3 선택",
      },
      {
        step: 5,
        phase: "결과 반환",
        action: "return ans",
        state: "return [5, 6, 3]",
        note: "원본 array는 [1, 5, 2, 6, 3, 7, 4] 그대로 보존",
      },
    ],
    resultSummary:
      "반열린 구간 변환 `[i-1, j)`과 `[k-1]` 인덱싱으로 원본 변형 없이 `[5, 6, 3]`을 반환했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 10000,
      nCompletion: 500,
      nameLength: 3,
      uniqueNames: 100,
      duplicateEntries: 9900,
      missingName: "scale 10k x 500q (V=100)",
      description:
        "기본 스펙(N≤100, M≤50)은 sub-ms로 구분되지 않아, 동일 값 범위(1..100)를 유지한 채 N=10,000, 질의 M=500(seed=42748) 스케일업 데이터셋으로 구간 정렬 vs 계수 정렬 성능을 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 7, expected: "[5, 6, 3]", status: "PASS", note: "기본 예시 3건 질의" },
          { caseName: "case2_single", n: 1, expected: "[42]", status: "PASS", note: "단일 원소 N=1 경계" },
          { caseName: "case3_scale_10k_500q", n: 10000, expected: "len=500", status: "PASS", note: "N=10,000, 500질의 정렬 vs 계수 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_slice_sort",
            label: "Approach 1 · copyOfRange + Arrays.sort",
            complexity: "O(M · N log N)",
            runs: 20,
            meanMs: 48.8846,
            medianMs: 46.3561,
            minMs: 44.0043,
            p95Ms: 57.3664,
            maxMs: 59.5731,
            ratioVsBest: "61.15x",
          },
          {
            approachKey: "approach3_counting",
            label: "Approach 3 · 계수 정렬 (버퍼 재사용)",
            complexity: "O(M · (N + V))",
            runs: 20,
            meanMs: 0.9164,
            medianMs: 0.7581,
            minMs: 0.7374,
            p95Ms: 1.1397,
            maxMs: 3.0801,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "값 도메인(1..100)을 활용한 계수 정렬(0.76 ms)이 슬라이스 복사+Arrays.sort(46.36 ms)보다 61.15배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 3,
        measuredRuns: 15,
        testCases: [
          { caseName: "case1_basic", n: 7, expected: "[5, 6, 3]", status: "PASS", note: "기본 예시 3건 질의" },
          { caseName: "case2_single", n: 1, expected: "[42]", status: "PASS", note: "단일 원소 N=1 경계" },
          { caseName: "case3_duplicates", n: 5, expected: "[3, 3]", status: "PASS", note: "중복 원소 구간 질의" },
          { caseName: "case4_scale_10k_500q", n: 10000, expected: "len=500", status: "PASS", note: "N=10,000, 500질의 일치" },
        ],
        benchmarks: [
          {
            approachKey: "approach1_slice_sort",
            label: "Approach 1 · slice + sorted",
            complexity: "O(M · N log N)",
            runs: 15,
            meanMs: 125.2838,
            medianMs: 122.229,
            minMs: 119.9381,
            p95Ms: 125.5718,
            maxMs: 167.532,
            ratioVsBest: "3.83x",
          },
          {
            approachKey: "approach3_counting",
            label: "Approach 3 · 계수 정렬",
            complexity: "O(M · (N + V))",
            runs: 15,
            meanMs: 32.2434,
            medianMs: 31.9498,
            minMs: 31.5898,
            p95Ms: 32.8446,
            maxMs: 35.1077,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서도 계수 정렬(31.95 ms)이 Timsort(122.23 ms) 대비 3.83배 빠릅니다(단 Python은 내장 C Timsort가 빨라 Java만큼 극단적 격차는 아님).",
      },
    ],
    interpretationNotes: [
      "원본 스펙(N=100, M=50)에서는 두 방식 모두 마이크로초 단위로 끝나므로, 알고리즘 복잡도 차이를 체감하기 위해 N=10,000, M=500 스케일업 픽스처(seed=42748)를 사용했습니다.",
      "Java 계수 정렬에서는 루프 밖에서 `new int[101]` 1개만 할당하고 `Arrays.fill`로 재사용해 GC 오버헤드를 없앴습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-prefix-counting",
      title: "N=100,000, M=100,000이고 값 범위가 1~100일 때 O(1) 질의",
      interviewerQuestion:
        "질의 개수 M도 100,000개로 늘어난다면 매 질의마다 구간 [i-1, j)를 훑는 O(M·N) 계수 정렬도 시간 초과가 납니다. 어떻게 O((N + M)·V)로 줄일 수 있나요?",
      intent: "2차원 누적합(Prefix Sum over Value Domain) 사고 확장 확인",
      keyPoints: [
        "크기 `(N + 1) × 101`의 누적 빈도 테이블 `prefix[idx][v]`를 O(N·V)에 1회 전처리",
        "각 질의마다 `count(v) = prefix[j][v] - prefix[i - 1][v]`를 v = 1..100에 대해 합산하면 질의당 O(V) = O(100)에 완료",
        "전체 시간복잡도가 O(M·N) → O((N + M)·V)로 대폭 감소",
      ],
      answerScript:
        "`(N + 1) × 101` 크기의 누적 빈도 테이블 `prefix[idx][v]`를 O(N·V)에 전처리합니다. 이후 각 질의마다 `prefix[j][v] - prefix[i-1][v]`를 v=1..100 순으로 더해 k 이상인 첫 v를 찾으면 질의당 O(100) = O(1)에 해결됩니다.",
      tradeoffNote: "공간은 O(N·V)가 들지만 N=100,000, V=100 기준 int 약 40MB로 충분히 실용적입니다.",
    },
    {
      id: "fu-2-wide-value-range",
      title: "값 범위가 10⁹로 넓고 N, M이 100,000일 때 (Merge Sort Tree / PST)",
      interviewerQuestion:
        "이제 원소 값도 10⁹까지 커져서 계수 배열이나 prefix[N][V]를 만들 수 없다면, 10만 건·10만 질의를 어떻게 해결하나요?",
      intent: "대규모 Range K-th Order Statistic 자료구조 이해도 확인",
      keyPoints: [
        "오프라인/온라인 모두 **Persistent Segment Tree(PST / 회장님 트리)**로 좌표 압축 O(N log N) 후 질의당 O(log N)에 K번째 수 조회 가능",
        "또는 **Merge Sort Tree** + 값 이분탐색으로 질의당 O(log³ N)(또는 Fractional Cascading으로 O(log² N)) 처리 가능",
        "오프라인 질의라면 **Mo's Algorithm** + Fenwick Tree로 O((N + M)√N log N)도 실용적 대안",
      ],
      answerScript:
        "좌표 압축 후 인덱스 1..N의 누적 버전을 저장하는 Persistent Segment Tree(PST)를 구축합니다. 질의마다 `tree[j] - tree[i-1]`의 왼쪽 서브트리 개수를 비교하며 내려가면 전처리 O(N log N) 후 질의당 O(log N)에 k번째 수를 찾습니다.",
      tradeoffNote: "면접에서는 구현 세부보다 두 prefix 버전 트리 차분으로 구간 빈도를 표현하는 PST 핵심 아이디어를 짚는 것이 효과적입니다.",
    },
    {
      id: "fu-3-quickselect-vs-sort",
      title: "부분 정렬 대신 Quickselect를 선택해야 하는 기준",
      interviewerQuestion:
        "한 구간에서 k번째 수 1개만 필요할 때 전체 구간을 O(L log L)로 정렬하는 대신 평균 O(L) Quickselect를 쓰는 게 항상 유리한가요?",
      intent: "이론적 평균 복잡도(O(L))와 실측 상수 계수·최악 O(L²) 리스크 비교",
      keyPoints: [
        "Quickselect는 평균 O(L)이지만 피벗 편향 시 최악 O(L²) 위험이 있으며, 작은 구간(L ≤ 100)에서는 Dual-Pivot Quicksort/Timsort 대비 분기·파티션 오버헤드 이점이 크지 않음",
        "Java `Arrays.sort(int[])`는 원시 타입에 Dual-Pivot Quicksort를 쓰며 작은 배열은 Insertion Sort로 전환해 캐시 지역성이 매우 뛰어남",
        "L이 수십만 이상이고 1회성 단발 질의라면 Quickselect(또는 Introselect / Floyd-Rivest)가 메모리 할당과 비교 횟수를 크게 절약",
      ],
      answerScript:
        "L ≤ 100 소규모 구간에서는 캐시 효율과 단순성 면에서 `Arrays.sort`나 계수 정렬이 더 유리합니다. 반면 L = 1,000,000 규모 단발 질의라면 평균 O(L) Quickselect(최악 방어용 랜덤 피벗·Introselect)로 불필요한 전체 정렬을 피합니다.",
      tradeoffNote: "Java는 C++ `nth_element`가 없으므로 직접 구현 시 랜덤 피벗이나 Median-of-3으로 최악 O(L²)를 반드시 방어해야 합니다.",
    },
  ],
};
