import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "greedy-speed-camera",
  categoryId: "greedy",
  title: "단속카메라",
  level: 3,
  programmersId: "42884",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42884",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (인터벌 스케줄링 도출 → 시작점 vs 종료점 정렬 비교 → 경계 조건 검증)",
    sessionGoal:
      "구간 커버(Interval Stabbing) 문제에서 시작점 정렬의 함정(포함 구간)을 짚고, 종료 지점(route[1]) 오름차순 정렬 + 단일 카메라 포인터가 왜 항상 최적인지 증명합니다.",
    timeAllocation: [
      { phase: "Step 1. 구간 모델링 & 경계 도출", minutes: "3 min" },
      { phase: "Step 2. 시작점 교집합 vs 종료점 정렬", minutes: "6 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "4 min" },
    ],
    complexityEvolution: "O(N²) → O(N log N) [진입점 교집합] → O(N log N) [진출점 단일 스캔]",
    keyPattern: "구간 종료 지점 정렬 (Interval Stabbing)",
  },
  spec: {
    problemStatement: [
      "고속도로를 이동하는 N대 차량의 진입 지점과 진출 지점이 닫힌 구간 `[entry, exit]` 형태로 주어집니다. 차량이 경로상의 임의 지점(진입·진출 경계점 포함)에 설치된 단속카메라를 최소 한 번 만나면 단속된다고 할 때, 모든 차량을 단속하기 위해 필요한 최소 카메라 대수를 반환해야 합니다.",
      "차량 대수 N은 1 이상 10,000 이하이며, 각 차량의 좌표는 -30,000 이상 30,000 이하의 정수입니다. 좌표에 음수가 포함되므로 초기 카메라 위치를 0이나 -1로 잡으면 오답이 되며 반드시 `-30001` 이하의 센티넬 값을 사용해야 합니다.",
      "고전적인 구간 커버(Interval Stabbing / Piercing) 문제로, 진출 지점(exit) 기준 오름차순 정렬 후 아직 카메라에 찍히지 않은 차량(`entry > camPos`)을 만날 때마다 그 차량의 진출 지점 `exit`에 카메라를 설치하는 탐욕 전략이 전역 최적을 보장합니다.",
    ],
    sampleCases: [
      {
        input: "routes = [[-20,-15], [-14,-5], [-18,-13], [-5,-3]]",
        output: "2",
        explanation: "-15에 1대(-20~-15, -18~-13 단속), -5에 1대(-14~-5, -5~-3 단속) 설치해 총 2대로 모든 차량을 단속합니다.",
      },
      {
        input: "routes = [[-20, 20], [-10, 10], [-5, -1]]",
        output: "1",
        explanation: "진출 지점이 가장 빠른 -1 위치에 카메라 1대를 설치하면 세 차량의 경로가 모두 포함됩니다.",
      },
    ],
    summary:
      "닫힌 구간 집합을 모두 관통하는 최소 점 개수를 진출 지점 오름차순 정렬 기반 인터벌 탐욕으로 구하는 문제입니다.",
    specSummary: {
      goal: "모든 차량 구간 [entry, exit]를 최소 1회 단속하는 카메라 최소 개수 반환",
      input: "차량 이동 구간 배열 routes (1 ≤ N ≤ 10,000, 좌표 -30,000 ~ 30,000)",
      output: "전체 구간을 관통하는 최소 단속카메라 대수 (int)",
      keyConstraints: [
        "1 ≤ N ≤ 10,000",
        "좌표 -30,000 ~ 30,000",
        "경계점 단속 포함",
        "진출점 기준 정렬",
      ],
    },
    deductionFormula: {
      constraint: "N = 10,000",
      budget: "약 10⁵ ~ 10⁶ 연산 이내",
      targetComplexity: "O(N log N)",
    },
    edgeCaseMatrix: [
      {
        caseName: "경계점 일치",
        sampleInput: "[[-10, -5], [-5, 0]]",
        handling: "-5에서 동시 단속 성공 → 엄격 부등호(entry > camPos)로 1대 반환",
      },
      {
        caseName: "완전 중첩 구간",
        sampleInput: "[[-20, 20], [-10, 10], [-5, -1]]",
        handling: "진출점 오름차순 정렬 시 가장 빠른 -1에 1대 설치로 3대 모두 커버",
      },
      {
        caseName: "점 구간 & 음수 최솟값",
        sampleInput: "[[-30000, -30000]]",
        handling: "camPos 초기값을 -30001로 설정해 -30000 진입 누락 방지",
      },
      {
        caseName: "서로소 구간",
        sampleInput: "[[1, 2], [3, 4], [5, 6]]",
        handling: "모든 구간이 겹치지 않아 각 진출점에 1대씩 총 3대 설치",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "정렬 · 진출점(exit) 오름차순",
        arrayTitle: "routes 정렬 결과",
        items: [
          { value: "[-20,-15]", state: "idle" },
          { value: "[-18,-13]", state: "idle" },
          { value: "[-14,-5]", state: "idle" },
          { value: "[-5,-3]", state: "idle" },
        ],
        mapState: [
          { key: "cameras", count: 0, delta: "zero" },
          { key: "camPos", count: -30001 },
        ],
        note: "route[1] 기준 오름차순 정렬 후 센티넬 camPos = -30001 초기화",
      },
      {
        step: 2,
        label: "차량 1/4 · [-20, -15] (신규 설치)",
        arrayTitle: "routes 순회",
        items: [
          { value: "[-20,-15]", state: "active" },
          { value: "[-18,-13]", state: "idle" },
          { value: "[-14,-5]", state: "idle" },
          { value: "[-5,-3]", state: "idle" },
        ],
        mapState: [
          { key: "cameras", count: 1, delta: "inc" },
          { key: "camPos", count: -15 },
        ],
        note: "진입 -20 > camPos(-30001) → 진출점 -15에 1번 카메라 설치",
      },
      {
        step: 3,
        label: "차량 2/4 · [-18, -13] (기존 단속)",
        arrayTitle: "routes 순회",
        items: [
          { value: "[-20,-15]", state: "done" },
          { value: "[-18,-13]", state: "active" },
          { value: "[-14,-5]", state: "idle" },
          { value: "[-5,-3]", state: "idle" },
        ],
        mapState: [
          { key: "cameras", count: 1 },
          { key: "camPos", count: -15 },
        ],
        note: "진입 -18 <= camPos(-15)이므로 기존 카메라로 단속 완료",
      },
      {
        step: 4,
        label: "차량 3/4 · [-14, -5] (신규 설치)",
        arrayTitle: "routes 순회",
        items: [
          { value: "[-20,-15]", state: "done" },
          { value: "[-18,-13]", state: "done" },
          { value: "[-14,-5]", state: "active" },
          { value: "[-5,-3]", state: "idle" },
        ],
        mapState: [
          { key: "cameras", count: 2, delta: "inc" },
          { key: "camPos", count: -5 },
        ],
        note: "진입 -14 > camPos(-15) → 진출점 -5에 2번 카메라 설치",
      },
      {
        step: 5,
        label: "차량 4/4 · [-5, -3] (경계 포함 단속)",
        arrayTitle: "routes 순회",
        items: [
          { value: "[-20,-15]", state: "done" },
          { value: "[-18,-13]", state: "done" },
          { value: "[-14,-5]", state: "done" },
          { value: "[-5,-3]", state: "active" },
        ],
        mapState: [
          { key: "cameras", count: 2 },
          { key: "camPos", count: -5 },
        ],
        note: "진입 -5 <= camPos(-5) 경계 일치로 추가 설치 없이 단속",
      },
      {
        step: 6,
        label: "결과 확정 · 총 2대 반환",
        arrayTitle: "단속 완료 (cameras = 2)",
        items: [
          { value: "[-20,-15]", state: "done" },
          { value: "[-18,-13]", state: "done" },
          { value: "[-14,-5]", state: "done" },
          { value: "[-5,-3]", state: "done" },
        ],
        mapState: [
          { key: "cameras", count: 2, delta: "remain" },
          { key: "camPos", count: -5 },
        ],
        note: "위치 -15, -5의 카메라 2대로 전체 4대 단속 완료 → 2 반환",
      },
    ],
    signature: {
      java: "int solve(int[][] routes)",
      python: "def solve(routes: list[list[int]]) -> int:",
    },
    inputOutput: {
      input: ["routes: [진입 지점, 진출 지점] 2차원 배열 (1 ≤ N ≤ 10,000, -30,000 ≤ entry ≤ exit ≤ 30,000)"],
      output: "모든 차량을 단속하기 위한 최소 단속카메라 개수",
    },
    constraints: [
      {
        label: "차량 대수 N",
        value: "1 ≤ N ≤ 10,000",
        implication: "O(N log N) 정렬 후 O(N) 단일 스캔으로 수 밀리초 내 통과",
      },
      {
        label: "좌표 범위",
        value: "-30,000 ≤ entry ≤ exit ≤ 30,000",
        implication: "음수 좌표가 존재하므로 camPos 초기값은 반드시 -30,001(또는 Integer.MIN_VALUE)",
      },
      {
        label: "경계 포함 규칙",
        value: "진입·진출 지점도 단속 포함",
        implication: "이전 카메라 위치와 새 차량의 진입 지점이 같으면(entry == camPos) 단속 성공 → `entry > camPos` 조건 사용",
      },
    ],
    complexityDeduction: {
      headline: "목표 시간복잡도: O(N log N) (정렬 지배)",
      rationale: [
        "가장 먼저 도로를 빠져나가는 차량(최소 exit)은 늦어도 `exit` 지점 이전에는 반드시 카메라를 한 번 지나야 합니다.",
        "그중 가장 오른쪽인 `exit`에 카메라를 설치하면, 이후의 다른 차량들과 겹칠 확률이 극대화되어 선택 가능한 모든 위치를 지배합니다.",
      ],
    },
    edgeCases: [
      "경계점 일치: [[-10, -5], [-5, 0]] → -5에서 1대로 동시 단속 (entry > camPos 엄격 부등호 필수)",
      "완전 중첩 구간: [[-20, 20], [-10, 10], [-5, -1]] → 진입점 정렬만 하고 끝점 갱신을 잊으면 -20 기준 20으로 잡혀 오류 가능; 진출점 정렬 시 -1에 1대",
      "점 구간 & 최솟값 경계: [[-30000, -30000]] → camPos 초기값 -30001이어야 1대 정상 카운트",
      "서로소 구간: [[1, 2], [3, 4], [5, 6]] → 총 3대",
    ],
    examples: [
      {
        label: "예시 1 (경계 접합)",
        input: "routes = [[-10, -5], [-5, 0]]",
        output: "1",
        note: "-5 위치에 1대 설치로 두 차량 모두 커버",
      },
      {
        label: "예시 2 (중첩 구간)",
        input: "routes = [[-20, 20], [-10, 10], [-5, -1]]",
        output: "1",
        note: "-1 위치에 1대 설치로 3대 모두 커버",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-candidate-points",
      stepLabel: "Approach 1 · Baseline",
      title: "후보 좌표별 최다 커버 탐욕 셋 커버",
      verdict: "baseline",
      timeComplexity: "O(N²)",
      spaceComplexity: "O(N)",
      summary:
        "모든 구간의 끝점들을 후보 카메라 위치로 보고, 매 라운드 아직 찍히지 않은 차량을 가장 많이 커버하는 좌표를 선택합니다.",
      interviewScript:
        "가장 단순한 접근은 각 구간의 진출 지점을 후보 좌표로 두고, 남은 차량을 최대로 덮는 좌표를 반복 고르는 것입니다. 하지만 구간 그래프가 아닌 일반 셋 커버로 풀면 O(N²)가 걸리고 구현도 번거롭습니다. 1차원 구간은 정렬만으로 O(N log N)에 최적 지점이 바로 결정됩니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "매 라운드 모든 후보 좌표별 커버 수를 재계산해 O(N²) 연산 발생.",
        },
        {
          cue: "전환 아이디어",
          text: "1차원 구간 특성을 활용해 끝점 기준 정렬 후 단일 스캔으로 교체.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N²) (N=10,000에서 10⁸ 연산) → 불필요한 Set Cover 복잡성 제거.",
        },
      ],
      pros: [
        "일반 모델링: 1차원 기하 성질 없이도 Set Cover 관점으로 이해 가능",
        "검증 기준선: 작은 입력에서 최적 그리디 정답 교차 확인용으로 유용",
      ],
      cons: [
        "이중 반복 비용: O(N²) 시간복잡도로 입력 확장 시 시간 초과 위험",
        "구현 과잉: 1D 구간 관통 문제에 과도한 상태 집합 관리 필요",
      ],
      snippetLang: "python",
      snippetCode: `# 각 구간 끝점마다 미커버 차량 수를 세어 최다 커버 지점 선택 반복 (O(N^2))`,
    },
    {
      id: "approach-2-start-sort",
      stepLabel: "Approach 2 · 1차 개선",
      title: "진입점(entry) 오름차순 정렬 + 교집합 끝점 축소",
      verdict: "improved",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1) ~ O(N)",
      summary:
        "진입 지점 기준으로 정렬한 뒤, 현재 카메라 그룹의 유효 끝점 `curEnd`를 유지하며 다음 구간이 겹치면 `curEnd = min(curEnd, route[1])`로 좁혀 나갑니다.",
      interviewScript:
        "진입 지점 순으로 정렬하면 겹치는 구간들의 공통 교집합 끝점 `curEnd`를 계속 `min`으로 좁히며 순회할 수 있습니다. 다만 매 스텝 `min` 갱신과 다중 기준 비교가 필요하므로, 아예 진출 지점(`route[1]`)으로 정렬하면 분기가 훨씬 단순해집니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "(entry, exit) 2중 비교자 정렬과 매 루프 min(curEnd) 갱신으로 분기 복잡.",
        },
        {
          cue: "전환 아이디어",
          text: "진출점(exit) 단일 키 정렬로 바꾸면 교집합 축소 없이 camPos만 비교.",
        },
        {
          cue: "복잡도 근거",
          text: "동일한 O(N log N)이나 다중 키 정렬 비용으로 진출점 정렬 대비 ~2.2배 느림.",
        },
      ],
      pros: [
        "직관적 교집합: 진입 순 그룹 교집합 끝점을 좁히는 흐름이 이해하기 쉬움",
        "정답 보장: curEnd = min 갱신으로 완전 포함 구간 함정을 정확히 회피",
      ],
      cons: [
        "실측 열세: 2중 비교자로 인해 진출점 정렬 대비 Java 2.24x / Python 2.15x 느림",
        "상태 관리 실수: min(curEnd, route[1]) 갱신을 누락하면 포함 구간에서 오답",
      ],
      snippetLang: "java",
      snippetCode: `Arrays.sort(routes, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
int cameras = 1, curEnd = routes[0][1];
for (int i = 1; i < routes.length; i++) {
    if (routes[i][0] <= curEnd) curEnd = Math.min(curEnd, routes[i][1]);
    else { cameras++; curEnd = routes[i][1]; }
}`,
    },
    {
      id: "approach-3-end-sort",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "진출점(exit) 오름차순 정렬 + 단일 카메라 포인터",
      verdict: "optimal",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1) extra (정렬 제외)",
      summary:
        "진출 지점 `route[1]` 기준으로 오름차순 정렬하고 `camPos = -30001`로 시작합니다. `route[0] > camPos`인 차량을 만날 때마다 `cameras++` 하고 `camPos = route[1]`로 갱신합니다.",
      interviewScript:
        "진출 지점 오름차순으로 정렬하면 가장 빨리 끝나는 구간의 끝점 `route[1]`에 카메라를 두는 것이 항상 최선입니다. 그 지점보다 일찍 진입한(`route[0] <= camPos`) 모든 뒤쪽 구간들은 아직 끝나지 않았으므로(정렬 순서상 `route[1] >= camPos`) 자동으로 단속됩니다. 따라서 `route[0] > camPos`일 때만 카메라를 1대 추가하면 됩니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "in-place 정렬 시 호출자 배열 변형 및 음수 좌표(-30,000) 센티넬 초기화 주의.",
        },
        {
          cue: "전환 아이디어",
          text: "exit 오름차순 정렬 후 미단속(entry > camPos) 구간만 exit에 카메라 배치.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N log N) 단일 정수 키 정렬 + O(N) 스캔으로 Java 1.59 ms, Python 1.39 ms.",
        },
      ],
      pros: [
        "간결한 최속 구현: 단일 키 정렬로 진입점 방식 대비 Java 2.24x / Python 2.15x 빠름",
        "표준 패턴: Interval Stabbing / Scheduling 정석으로 K회 단속 확장에 유리",
      ],
      cons: [
        "원본 배열 변형: Java Arrays.sort 사용 시 호출자 배열 순서가 변경됨",
        "센티넬 의존: 초기 camPos를 좌표 최솟값 미만(-30001)으로 지정해야 함",
      ],
      snippetLang: "java",
      snippetCode: `Arrays.sort(routes, Comparator.comparingInt(a -> a[1]));
int cameras = 0, camPos = -30001;
for (int[] r : routes) {
    if (r[0] > camPos) {
        cameras++;
        camPos = r[1];
    }
}`,
    },
  ],
  implementations: [
    {
      id: "java-end-sort",
      language: "java",
      approachId: "approach-3-end-sort",
      label: "Approach 3 · 진출점 정렬 단일 스캔 (권장)",
      complexity: "O(N log N) time / O(1) extra space",
      notes: "N=10,000 기준 Java 중앙값 1.5860 ms로 진입점 정렬(3.5593 ms)보다 2.24배 빠릅니다.",
      code: `import java.util.Arrays;
import java.util.Comparator;

public class Solution {
    public int solve(int[][] routes) {
        Arrays.sort(routes, Comparator.comparingInt(a -> a[1]));
        int cameras = 0;
        int camPos = -30001;
        for (int[] route : routes) {
            if (route[0] > camPos) {
                cameras++;
                camPos = route[1];
            }
        }
        return cameras;
    }
}`,
    },
    {
      id: "java-start-sort",
      language: "java",
      approachId: "approach-2-start-sort",
      label: "Approach 2 · 진입점 정렬 + 교집합",
      complexity: "O(N log N) time / O(1) extra space",
      notes: "진입점 정렬 시 교집합 끝점(curEnd)을 min으로 계속 줄여나가는 방식입니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int solveStartSort(int[][] routes) {
        Arrays.sort(routes, (a, b) ->
            a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1])
        );
        int cameras = 1;
        int curEnd = routes[0][1];
        for (int i = 1; i < routes.length; i++) {
            if (routes[i][0] <= curEnd) {
                if (routes[i][1] < curEnd) {
                    curEnd = routes[i][1];
                }
            } else {
                cameras++;
                curEnd = routes[i][1];
            }
        }
        return cameras;
    }
}`,
    },
    {
      id: "python-end-sort",
      language: "python",
      approachId: "approach-3-end-sort",
      label: "Approach 3 · 진출점 정렬 단일 스캔 (권장)",
      complexity: "O(N log N) time / O(N) Timsort space",
      notes: "sorted(..., key=lambda r: r[1])로 원본을 보존하며 Python 실측 1.3895 ms를 기록했습니다.",
      code: `def solve(routes: list[list[int]]) -> int:
    cameras = 0
    cam_pos = -30001
    for start, end in sorted(routes, key=lambda r: r[1]):
        if start > cam_pos:
            cameras += 1
            cam_pos = end
    return cameras`,
    },
    {
      id: "python-start-sort",
      language: "python",
      approachId: "approach-2-start-sort",
      label: "Approach 2 · 진입점 정렬 + 교집합",
      complexity: "O(N log N) time / O(N) space",
      notes: "튜플 키 비교로 인해 진출점 단일 키 정렬보다 약 2.15배 느립니다.",
      code: `def solve_start_sort(routes: list[list[int]]) -> int:
    sorted_routes = sorted(routes, key=lambda r: (r[0], r[1]))
    cameras = 1
    cur_end = sorted_routes[0][1]
    for start, end in sorted_routes[1:]:
        if start <= cur_end:
            if end < cur_end:
                cur_end = end
        else:
            cameras += 1
            cur_end = end
    return cameras`,
    },
  ],
  dryRun: {
    title: "진출 지점 정렬 + 단일 카메라 스캔 추적 (Dry-Run)",
    inputDescription: "routes = [[-20,-15], [-14,-5], [-18,-13], [-5,-3]]",
    expectedOutput: "2",
    steps: [
      { step: 1, phase: "정렬", action: "진출 지점(r[1]) 오름차순 정렬", state: "[-20,-15], [-18,-13], [-14,-5], [-5,-3]", note: "cam_pos=-30001, cameras=0" },
      { step: 2, phase: "차량 1", action: "[-20, -15]: -20 > -30001", state: "cameras=1, cam_pos=-15", note: "-15에 첫 카메라 설치" },
      { step: 3, phase: "차량 2", action: "[-18, -13]: -18 <= -15", state: "cameras=1, cam_pos=-15", note: "기존 -15 카메라로 단속됨" },
      { step: 4, phase: "차량 3", action: "[-14, -5]: -14 > -15", state: "cameras=2, cam_pos=-5", note: "-5에 두 번째 카메라 설치" },
      { step: 5, phase: "차량 4", action: "[-5, -3]: -5 <= -5 (경계 포함!)", state: "cameras=2, return 2", note: "-5 카메라로 경계 단속 성공" },
    ],
    resultSummary: "진출점 정렬 후 단 4번의 비교로 카메라 2대(-15, -5)를 확정했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 10000,
      nCompletion: 0,
      nameLength: 0,
      uniqueNames: 60001,
      duplicateEntries: 0,
      missingName: "[-30000, 30000]",
      description:
        "최대 제약 N=10,000 랜덤 구간([-30,000..30,000])과 경계 접합, 완전 중첩, 점 구간([-30000,-30000]), 서로소 구간 등 6개 케이스를 20회 반복 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "2", status: "PASS", note: "기본 4대 구간" },
          { caseName: "case2_boundary_touch", n: 2, expected: "1", status: "PASS", note: "경계점 -5 접합 → 1대" },
          { caseName: "case3_nested", n: 3, expected: "1", status: "PASS", note: "중첩 포함 구간 → 1대" },
          { caseName: "case4_min_n1", n: 1, expected: "1", status: "PASS", note: "최소 N=1 및 점 구간 [-30000,-30000]" },
          { caseName: "case5_disjoint", n: 3, expected: "3", status: "PASS", note: "서로소 구간 → N대" },
          { caseName: "case6_max_10k", n: 10000, expected: "602", status: "PASS", note: "최대 제약 N=10,000 랜덤 구간" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_start_sort",
            label: "Approach 2 · 진입점 정렬 + 교집합",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 4.0097,
            medianMs: 3.5593,
            minMs: 2.37,
            p95Ms: 6.5071,
            maxMs: 6.5071,
            ratioVsBest: "2.24x",
          },
          {
            approachKey: "approach3_end_sort",
            label: "Approach 3 · 진출점 정렬 단일 스캔",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 1.6649,
            medianMs: 1.586,
            minMs: 1.5629,
            p95Ms: 2.0114,
            maxMs: 2.0114,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Java에서 단일 키 진출점 정렬(1.5860 ms)이 다중 기준 진입점 정렬(3.5593 ms)보다 2.24배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_sample1", n: 4, expected: "2", status: "PASS", note: "기본 4대 구간" },
          { caseName: "case2_boundary_touch", n: 2, expected: "1", status: "PASS", note: "경계점 -5 접합 → 1대" },
          { caseName: "case3_nested", n: 3, expected: "1", status: "PASS", note: "중첩 포함 구간 → 1대" },
          { caseName: "case4_min_n1", n: 1, expected: "1", status: "PASS", note: "최소 N=1 및 점 구간 [-30000,-30000]" },
          { caseName: "case5_disjoint", n: 3, expected: "3", status: "PASS", note: "서로소 구간 → N대" },
          { caseName: "case6_max_10k", n: 10000, expected: "602", status: "PASS", note: "최대 제약 N=10,000 랜덤 구간" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_start_sort",
            label: "Approach 2 · 진입점 정렬 + 교집합",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 2.9942,
            medianMs: 2.9808,
            minMs: 2.9594,
            p95Ms: 3.0389,
            maxMs: 3.0389,
            ratioVsBest: "2.15x",
          },
          {
            approachKey: "approach3_end_sort",
            label: "Approach 3 · 진출점 정렬 단일 스캔",
            complexity: "O(N log N)",
            runs: 20,
            meanMs: 1.3984,
            medianMs: 1.3895,
            minMs: 1.3556,
            p95Ms: 1.4881,
            maxMs: 1.4881,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway: "Python에서도 튜플 키 대신 단일 정수 키 `r[1]` 정렬(1.3895 ms)이 2.15배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "진출점 정렬은 키 추출이 정수 1개(`a[1]`)여서 비교자 호출 비용과 분기 예측 실패가 모두 줄어듭니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-open-interval",
      title: "열린 구간 (entry, exit)으로 바뀌어 양 끝점에서 단속이 안 된다면?",
      interviewerQuestion:
        "진입 지점과 진출 지점 정위치에서는 카메라에 찍히지 않고 반드시 구간 내부 정수 지점에만 설치해야 한다면 어떻게 바꿀까요?",
      intent: "경계 부등호(`>` vs `>=`) 및 좌표 오프셋 조정 능력 확인",
      keyPoints: [
        "차량 구간이 (entry, exit)이고 카메라도 정수 좌표라면 유효 범위는 [entry + 1, exit - 1]",
        "그대로 exit - 1에 카메라를 두고 `entry + 1 > camPos` (즉 `entry + 1 > prev_exit - 1` → `entry >= camPos`)로 부등호만 조정",
        "실수 좌표도 허용되는 열린 구간이라면 exit - ε 개념으로 `entry >= camPos` 판별",
      ],
      answerScript:
        "정수 좌표만 허용되는 열린 구간 `(entry, exit)`라면 각 구간을 `[entry + 1, exit - 1]` 닫힌 구간으로 변환해 동일 로직을 적용합니다. 실수 좌표가 허용된다면 `camPos`를 `exit - ε`에 둔 것과 같으므로 조건만 `route[0] >= camPos`로 바꾸면 됩니다.",
      tradeoffNote: "길이 1 이하인 정수 열린 구간 `(x, x+1)`은 내부 정수점이 없으므로 `exit - entry >= 2` 조건이 전제되어야 해가 존재합니다.",
    },
    {
      id: "fu-2-k-hits",
      title: "각 차량이 최소 1번이 아니라 최소 K번(예: 2번) 단속되어야 한다면?",
      interviewerQuestion:
        "과속 구간 단속처럼 모든 차량이 카메라를 최소 2개 지점에서 만나야 한다면 그리디가 어떻게 확장되나요?",
      intent: "단일 포인트 추적에서 다중 포인트/최근 2개 카메라 위치 추적으로의 확장성 평가",
      keyPoints: [
        "여전히 진출 지점 오름차순 정렬이 유효함",
        "지금까지 설치된 카메라 중 마지막 2개 위치 `(c1, c2)` 또는 스택/배열을 유지하고, 현재 구간에 포함된 카메라 수를 0/1/2로 셈",
        "포함된 수가 0개면 `exit - 1, exit`에 2대 설치, 1개면 `exit`에 1대 추가(단 이미 `exit`에 설치돼 있으면 `exit - 1`에 설치)",
      ],
      answerScript:
        "진출점 오름차순 정렬은 유지한 채 설치된 카메라 좌표를 기록하고 현재 구간 `[start, end]` 내 기존 카메라 수 `hit`를 셉니다. 부족한 `K - hit`대만큼 `end`, `end - 1` 순으로 미설치된 가장 오른쪽 정수 좌표부터 채우면 최적해가 보장됩니다.",
      tradeoffNote: "백준 2170 확장형인 K-interval piercing 패턴으로, 최근 K개 좌표만 추적하면 동일 Exchange Argument가 성립합니다.",
    },
    {
      id: "fu-3-entry-vs-exit-sort",
      title: "진입 지점 정렬 방식과 진출 지점 정렬 방식의 차이",
      interviewerQuestion:
        "구간을 시작점(entry) 오름차순으로 정렬하고 공통 교집합의 끝(minExit)을 좁혀가는 풀이와, 종료점(exit) 오름차순 정렬 풀이 중 무엇이 더 안전하고 일반화하기 좋나요?",
      intent: "인터벌 스케줄링/관통 문제의 표준 정렬 기준 정당화",
      keyPoints: [
        "종료점(`exit`) 오름차순 정렬 + `camPos < start` 체크는 단일 조건문으로 끝나며, 카메라 위치가 단조 증가해 추후 '카메라 설치 좌표 리스트 반환' 요구에도 즉시 대응 가능",
        "진입점(`entry`) 정렬 + `minExit` 갱신은 역으로 '왼쪽 끝으로 모으는 것'이 아니라 현재 묶음의 가장 빠른 종료점으로 밀어주는 형태여서 `minExit` 상태 관리 실수가 잦음",
        "또한 구간 가중치나 최소 K번 단속, 활동 선택(Activity Selection) 문제로 확장될 때도 종료점 오름차순이 표준 불변식을 그대로 유지",
      ],
      answerScript:
        "두 방식 모두 O(N log N)이지만 실전에서는 진출점(exit) 오름차순 정렬이 훨씬 간결하고 확장에 강합니다. `start > cam`일 때만 `end`에 카메라를 두므로 분기가 단순하고, 설치 좌표들도 오름차순으로 자연스럽게 기록됩니다.",
      tradeoffNote: "Java에서 `(a, b) -> a[1] - b[1]` 뺄셈 비교자는 큰 좌표 범위에서 오버플로 위험이 있으므로 반드시 `Integer.compare`를 써야 합니다.",
    },
  ],
};
