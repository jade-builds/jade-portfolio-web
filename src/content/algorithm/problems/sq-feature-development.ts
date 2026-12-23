import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "sq-feature-development",
  categoryId: "stack-queue",
  title: "기능개발",
  level: 2,
  programmersId: "42586",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/42586",
  updatedAt: "2026-12-22",
  estimatedMinutes: 20,
  liveCodingContext: {
    targetStyle: "오늘의집 스타일 실전 라이브코딩 (사고 구술 → 점진 개선 → 엣지 검증 → 확장 질문)",
    sessionGoal:
      "날짜를 하루씩 더하는 O(D·N) 시뮬레이션에서 올림 나눗셈 `(100 - p + s - 1) / s`로 완료 일수를 직접 계산하는 큐 풀이로, 나아가 큐 할당조차 없는 O(N) 시간 · O(1) 보조 공간 단일 패스 배치 집계로 진화시키는 사고를 훈련합니다.",
    timeAllocation: [
      { phase: "Step 1. 제약 역산 & 엣지 도출", minutes: "3 min" },
      { phase: "Step 2. Baseline → 개선 → 최적 구술", minutes: "5 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "5 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "2 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "5 min" },
    ],
    complexityEvolution: "O(D · N) → O(N) 큐 시뮬레이션 → O(N) 시간 · O(1) 보조 공간 단일 패스",
    keyPattern: "올림 나눗셈 완료 일수 + 선행 기준일(leadDay) 배치 집계",
  },
  spec: {
    problemStatement: [
      "배포 순서대로 나열된 여러 기능의 현재 작업 진도율 배열 progresses(각 원소는 100 미만 자연수)와 하루당 작업 속도 배열 speeds(각 원소는 100 이하 자연수)가 주어집니다.",
      "각 기능은 진도가 100% 이상이 될 때 서비스에 반영할 수 있습니다. 단, 뒤에 있는 기능이 앞선 기능보다 먼저 100%에 도달하더라도 앞선 기능이 배포될 때까지 대기했다가 같은 날 함께 배포되어야 합니다.",
      "각 배포 시점마다 한 번에 몇 개의 기능이 묶여 배포되는지 순서대로 배열에 담아 반환해야 합니다. 핵심은 부동소수점 오차 없는 정수 올림 나눗셈으로 각 기능의 완료 소요일을 구한 뒤, 앞선 배포 기준일(lead)보다 작거나 같은 후속 기능들을 한 배치로 묶는 것입니다.",
    ],
    sampleCases: [
      {
        input: "progresses = [93, 30, 55]\nspeeds = [1, 30, 5]",
        output: "[2, 1]",
        explanation:
          "완료 소요일은 각각 7일, 3일, 9일입니다. 2번 기능(3일)은 1번(7일)을 기다려 7일째에 2개가 함께 배포되고, 3번(9일)은 9일째에 단독 배포됩니다.",
      },
      {
        input: "progresses = [95, 90, 99, 99, 80, 99]\nspeeds = [1, 1, 1, 1, 1, 1]",
        output: "[1, 3, 2]",
        explanation:
          "완료 소요일은 [5, 10, 1, 1, 20, 1]입니다. 5일(1개), 10일(10,1,1 → 3개), 20일(20,1 → 2개)로 배포됩니다.",
      },
    ],
    summary:
      "선행 기능 완료 시 후행 완료 기능들을 함께 배포할 때, 각 배포 배치의 기능 수를 순서대로 반환합니다. (엔지니어링 스펙으로 재구성했으며 원문은 하단 프로그래머스 링크를 참고하세요.)",
    specSummary: {
      goal: "선행 기능 완료일에 맞춰 후속 완료 기능들을 묶은 배포 배치 크기 배열 반환",
      input: "progresses (< 100), speeds (1~100) 길이 N (1 ≤ N ≤ 100) 정수 배열",
      output: "각 배포 시점별 동시 배포 기능 개수를 담은 int[]",
      keyConstraints: [
        "1 ≤ N ≤ 100",
        "progresses < 100, speed ≥ 1",
        "정수 올림 나눗셈",
        "day ≤ lead 동시 배포",
      ],
    },
    deductionFormula: {
      constraint: "N = 100 (확장 100,000, D ≤ 10⁹)",
      budget: "일별 O(D·N) 제거 → 1패스 이내",
      targetComplexity: "O(N) 시간 · O(1) 보조 공간",
    },
    edgeCaseMatrix: [
      {
        caseName: "올림 경계값",
        sampleInput: "p=90/s=5 vs p=89/s=5",
        handling: "(100 - p + s - 1) / s 정수 올림으로 2일 vs 3일 오차 없이 산출",
      },
      {
        caseName: "동일 완료일 병합",
        sampleInput: "[90, 91, 90], speeds=[5, 5, 5]",
        handling: "소요일 [2, 2, 2] → day <= lead 등호 포함으로 [3] 일괄 배포",
      },
      {
        caseName: "최소 입력 N=1",
        sampleInput: "progresses=[99], speeds=[1]",
        handling: "단일 배치 lead=1, cnt=1 후 루프 종료 시 [1] flush",
      },
      {
        caseName: "마지막 배치 flush",
        sampleInput: "[93, 30, 55], [1, 30, 5]",
        handling: "루프 종료 후 남은 cnt > 0을 결과 배열에 추가 누락 방지",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: "소요일 올림 계산 · (100 - p + s - 1) // s",
        arrayTitle: "기능별 완료 소요일 [7, 3, 9]",
        items: [
          { value: "93 (+1/d → 7d)", state: "active" },
          { value: "30 (+30/d → 3d)", state: "active" },
          { value: "55 (+5/d → 9d)", state: "active" },
        ],
        mapState: [
          { key: "day[0]", count: 7 },
          { key: "day[1]", count: 3 },
          { key: "day[2]", count: 9 },
        ],
        note: "부동소수점 없이 정수 올림으로 각 기능의 완료 소요일 [7, 3, 9] 산출",
      },
      {
        step: 2,
        label: "기능 0 (day=7) · 첫 배치 시작",
        arrayTitle: "소요일 [7, 3, 9] (기준일 lead 추적)",
        items: [
          { value: "7일", state: "active" },
          { value: "3일", state: "idle" },
          { value: "9일", state: "idle" },
        ],
        mapState: [
          { key: "lead", count: 7 },
          { key: "cnt", count: 1, delta: "inc" },
        ],
        note: "첫 기능이므로 기준일 lead = 7, 현재 배치 cnt = 1 초기화",
      },
      {
        step: 3,
        label: "기능 1 (day=3 ≤ 7) · 선행 대기 병합",
        arrayTitle: "소요일 [7, 3, 9] (3 ≤ lead 7)",
        items: [
          { value: "7일", state: "done" },
          { value: "3일", state: "active" },
          { value: "9일", state: "idle" },
        ],
        mapState: [
          { key: "lead", count: 7 },
          { key: "cnt", count: 2, delta: "inc" },
        ],
        note: "3일째 완료되나 선행 기능(7일)을 기다려 같은 배치 cnt 1 → 2 (+1)",
      },
      {
        step: 4,
        label: "기능 2 (day=9 > 7) · 1차 배치(2) 확정",
        arrayTitle: "소요일 [7, 3, 9] (9 > lead 7 → 새 배치)",
        items: [
          { value: "7일", state: "done" },
          { value: "3일", state: "done" },
          { value: "9일", state: "active" },
        ],
        mapState: [
          { key: "res[0] 확정", count: 2, delta: "remain" },
          { key: "새 lead", count: 9 },
          { key: "cnt 리셋", count: 1, delta: "inc" },
        ],
        note: "day(9) > lead(7)이므로 이전 배치 2개 확정 후 lead=9, cnt=1 시작",
      },
      {
        step: 5,
        label: "루프 종료 flush · 최종 [2, 1] 반환",
        arrayTitle: "배포 배치 결과 [2, 1]",
        items: [
          { value: "배치1: 2개 (7d)", state: "done" },
          { value: "배치2: 1개 (9d)", state: "missing" },
        ],
        mapState: [
          { key: "res[0]", count: 2, delta: "remain" },
          { key: "res[1] (flush)", count: 1, delta: "remain" },
        ],
        note: "루프 종료 후 남은 cnt(1)를 flush하여 최종 [2, 1] 반환",
      },
    ],
    signature: {
      java: "int[] solution(int[] progresses, int[] speeds)",
      python: "def solution(progresses: list[int], speeds: list[int]) -> list[int]:",
    },
    inputOutput: {
      input: [
        "progresses: 배포 순서대로의 현재 진도율(%) 배열 (1 ≤ N ≤ 100, 각 값 < 100)",
        "speeds: 각 기능의 일일 개발 속도(%) 배열 (길이 N, 각 값 ≤ 100)",
      ],
      output: "배포 회차별 함께 배포되는 기능 수의 배열",
    },
    constraints: [
      {
        label: "기능 개수 N",
        value: "1 ≤ N ≤ 100",
        implication: "시간 제한 여유는 크지만, 실무 스케일링(N=100,000)을 가정한 O(N) 단일 패스 설계가 모범 답안",
      },
      {
        label: "진도 및 속도",
        value: "progresses[i] < 100, 1 ≤ speeds[i] ≤ 100",
        implication: "남은 진도(100 - p)는 최소 1 이상, speeds[i]는 0이 아니므로 ZeroDivision 안전",
      },
      {
        label: "올림 나눗셈 정확도",
        value: "정수 연산 (100 - p + s - 1) / s",
        implication: "double Math.ceil 사용 시 큰 수에서 부동소수점 정밀도 오차 가능 → 정수 올림 공식 권장",
      },
    ],
    complexityDeduction: {
      headline: "30초 안에 잡아야 하는 포인트: 일별 시뮬레이션(O(D·N)) 제거 → O(N)",
      rationale: [
        "날짜를 1일씩 증가시키며 맨 앞 기능이 100 이상이 될 때마다 pop하면 일수 D가 클 때(예: speed=1, 진도 0 → D=100, 확장 시 D=10⁹) O(D·N)으로 비효율적입니다.",
        "각 기능의 완료 일수 day_i = ceil((100 - progresses[i]) / speeds[i])를 즉시 구해 큐에 넣으면 O(N)에 배치 집계가 끝납니다.",
        "더 나아가 큐에 전부 넣었다 빼지 않아도 현재 배포 그룹의 기준일 `lead`와 누적 개수 `cnt` 변수 2개만으로 단일 패스 O(N) 시간 / O(1) 보조 공간으로 해결됩니다.",
      ],
    },
    edgeCases: [
      "올림 경계값: 남은 작업 10, 속도 5 → 정확히 2일 / 남은 작업 11, 속도 5 → 3일 (`(100 - p + s - 1) // s` 검증)",
      "동일 완료일: 앞 기능이 7일, 뒤 기능도 정확히 7일이면 같은 날 배포(`day <= lead` 등호 포함 필수!)",
      "N = 1 최소 입력: [99], [1] → [1]",
      "마지막 배치 flush 누락: 루프 종료 후 마지막 `cnt`를 결과에 반드시 추가해야 함",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: "progresses = [93, 30, 55], speeds = [1, 30, 5]",
        output: "[2, 1]",
        note: "소요일 [7, 3, 9] → [2, 1]",
      },
      {
        label: "예시 2 (정확히 나누어떨어지는 올림)",
        input: "progresses = [90, 91, 90], speeds = [5, 5, 5]",
        output: "[3]",
        note: "소요일 [2, 2, 2] → day <= lead 동시 배포",
      },
      {
        label: "예시 3 (모두 단독 배포)",
        input: "progresses = [99, 90, 80], speeds = [1, 1, 1]",
        output: "[1, 1, 1]",
        note: "소요일 [1, 10, 20] 순증가",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-day-sim",
      stepLabel: "Approach 1 · Baseline",
      title: "날짜(day)를 1씩 증가시키는 큐 시뮬레이션",
      verdict: "baseline",
      timeComplexity: "O(D · N) (D는 최대 소요일)",
      spaceComplexity: "O(N)",
      summary:
        "day를 0부터 시작해 매일 모든 남은 작업의 진도를 확인하거나, front 작업이 100 이상이 될 때까지 day를 1씩 올리며 연속 완료된 작업들을 큐에서 꺼냅니다.",
      interviewScript:
        "먼저 문제 흐름을 그대로 따라가며 날짜 `day`를 1씩 늘리고, 맨 앞 작업이 `progress + day * speed >= 100`이 될 때마다 연속으로 완료된 뒤쪽 작업들을 큐에서 뽑는 시뮬레이션을 생각할 수 있습니다. 하지만 만약 속도가 1이고 목표 진도가 10억처럼 큰 범위로 확장되면 하루씩 더하는 루프가 시간 초과가 납니다. 따라서 각 작업의 완료 일수를 올림 나눗셈으로 한 번에 계산하겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "최대 소요일 D에 선형 의존해 D가 커지면 O(D·N) 시간 초과.",
        },
        {
          cue: "전환 아이디어",
          text: "하루씩 더하는 대신 정수 올림 나눗셈으로 완료 일수를 즉시 계산.",
        },
        {
          cue: "복잡도 근거",
          text: "O(D·N) → D=10⁹ 확장 불가 기준선(시간 흐름 모사 검증용).",
        },
      ],
      pros: [
        "직관적 흐름: 날짜 경과와 100% 도달 시뮬레이션을 그대로 표현",
      ],
      cons: [
        "일수 의존성: 완료 소요일 D가 커질수록 O(D·N)으로 비효율적",
      ],
      snippetLang: "java",
      snippetCode: `// Baseline: 날짜 day를 1씩 증가 (D가 크면 비효율)
int day = 0, idx = 0;
while (idx < progresses.length) {
    while (progresses[idx] + day * speeds[idx] < 100) day++;
    int cnt = 0;
    while (idx < progresses.length && progresses[idx] + day * speeds[idx] >= 100) {
        idx++; cnt++;
    }
    res.add(cnt);
}`,
    },
    {
      id: "approach-2-queue",
      stepLabel: "Approach 2 · 1차 개선",
      title: "완료 소요일 계산 후 Queue 배치 집계",
      verdict: "improved",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      summary:
        "각 기능의 완료 일수 `(100 - p + s - 1) / s`를 Queue에 순서대로 넣고, 큐에서 front `lead`를 꺼낸 뒤 `q.peek() <= lead`인 동안 연속으로 poll하며 카운트를 세어 배치 크기를 확정합니다.",
      interviewScript:
        "정수 올림 나눗셈 `(100 - progresses[i] + speeds[i] - 1) / speeds[i]`로 완료 일수를 미리 구해 Queue에 넣으면 날짜 D와 무관하게 O(N)이 됩니다. 큐의 맨 앞 원소 `lead`보다 작거나 같은 후속 원소는 모두 같은 날 배포되므로 while 문으로 묶어 세면 로직이 매우 명확합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "Queue와 Integer 박싱 할당 비용으로 Java 0.0256 ms 소요.",
        },
        {
          cue: "전환 아이디어",
          text: "정수 올림 나눗셈으로 일수를 구해 Queue에 넣고 lead 이하를 묶어 poll.",
        },
        {
          cue: "복잡도 근거",
          text: "D와 무관한 O(N) 시간 · O(N) 공간 달성 및 부동소수점 오차 제거.",
        },
      ],
      pros: [
        "시간 독립성: 소요일 D 크기와 무관한 O(N) 보장",
        "정확한 올림: 정수 나눗셈으로 Math.ceil 부동소수점 오차 차단",
      ],
      cons: [
        "박싱 오버헤드: Queue 및 Integer 할당 비용(Java 0.0256 ms)",
      ],
      snippetLang: "java",
      snippetCode: `Deque<Integer> q = new ArrayDeque<>(progresses.length);
for (int i = 0; i < progresses.length; i++) {
    q.offer((100 - progresses[i] + speeds[i] - 1) / speeds[i]);
}
while (!q.isEmpty()) {
    int lead = q.poll(), cnt = 1;
    while (!q.isEmpty() && q.peek() <= lead) { q.poll(); cnt++; }
    res.add(cnt);
}`,
    },
    {
      id: "approach-3-single-pass",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "큐 할당 없는 단일 패스 기준일(lead) 집계",
      verdict: "optimal",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) 보조 공간 (출력 버퍼 제외)",
      summary:
        "완료 일수를 큐에 쌓을 필요 없이, 순회하면서 현재 배포 그룹의 기준일 `lead`보다 작거나 같으면 `cnt++`, 더 큰 완료일이 나오면 이전 `cnt`를 확정하고 새 그룹을 시작합니다.",
      interviewScript:
        "여기서 한 단계 더 최적화하면 굳이 Queue에 일수를 전부 넣었다 뺄 필요가 없습니다. 선입선출(FIFO) 순서로 앞 기능의 기준일 `lead`만 유지하면 되므로, 순회하면서 `day <= lead`면 현재 배치 `cnt`를 늘리고, `day > lead`면 지금까지 모인 `cnt`를 결과 배열에 기록한 뒤 `lead = day, cnt = 1`로 리셋합니다. Java에서는 원시 int 버퍼를 쓰면 박싱이 0건이라 Queue 대비 약 9.85배(0.0026 ms vs 0.0256 ms) 빠릅니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "루프 종료 후 마지막 진행 중인 배치 cnt를 flush하는 처리 누락 주의.",
        },
        {
          cue: "전환 아이디어",
          text: "Queue 적재 없이 lead와 cnt 변수 2개만으로 단일 패스 배치 집계.",
        },
        {
          cue: "복잡도 근거",
          text: "O(N) 시간 · O(1) 보조 공간 · Java 0.0026 ms(Queue 대비 9.85x).",
        },
      ],
      pros: [
        "무박싱 가속: Queue/Integer 할당 0건으로 Java 9.85x, Python 1.63x 빠름",
        "스트리밍 처리: 전체 일수 적재 없이 O(1) 보조 공간으로 동작",
      ],
      cons: [
        "종료 경계 주의: 루프 종료 후 마지막 배치 cnt flush 누락 유의",
      ],
      snippetLang: "java",
      snippetCode: `int[] buf = new int[progresses.length];
int size = 0, lead = -1, cnt = 0;
for (int i = 0; i < progresses.length; i++) {
    int day = (100 - progresses[i] + speeds[i] - 1) / speeds[i];
    if (lead == -1) { lead = day; cnt = 1; }
    else if (day <= lead) { cnt++; }
    else { buf[size++] = cnt; lead = day; cnt = 1; }
}
if (cnt > 0) buf[size++] = cnt;
return Arrays.copyOf(buf, size);`,
    },
  ],
  implementations: [
    {
      id: "java-single-pass",
      language: "java",
      approachId: "approach-3-single-pass",
      label: "Approach 3 · 단일 패스 무박싱 (권장)",
      complexity: "O(N) time / O(1) extra space",
      notes:
        "정수 올림 나눗셈과 원시 int[] 버퍼를 결합해 Queue 박싱 대비 약 9.85배 빠른 0.0026 ms를 기록했습니다.",
      code: `import java.util.Arrays;

public class Solution {
    public int[] solution(int[] progresses, int[] speeds) {
        int[] buf = new int[progresses.length];
        int size = 0;
        int lead = -1;
        int cnt = 0;

        for (int i = 0; i < progresses.length; i++) {
            int day = (100 - progresses[i] + speeds[i] - 1) / speeds[i];
            if (lead == -1) {
                lead = day;
                cnt = 1;
            } else if (day <= lead) {
                cnt++;
            } else {
                buf[size++] = cnt;
                lead = day;
                cnt = 1;
            }
        }
        if (cnt > 0) {
            buf[size++] = cnt;
        }
        return Arrays.copyOf(buf, size);
    }
}`,
    },
    {
      id: "java-queue",
      language: "java",
      approachId: "approach-2-queue",
      label: "Approach 2 · ArrayDeque 큐 배치",
      complexity: "O(N) time / O(N) space",
      notes:
        "큐 FIFO 모델로 각 배포 배치를 분리해 가독성이 뛰어난 구현입니다.",
      code: `import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

public class Solution {
    public int[] solutionQueue(int[] progresses, int[] speeds) {
        Deque<Integer> q = new ArrayDeque<>(progresses.length);
        for (int i = 0; i < progresses.length; i++) {
            q.offer((100 - progresses[i] + speeds[i] - 1) / speeds[i]);
        }

        List<Integer> res = new ArrayList<>();
        while (!q.isEmpty()) {
            int lead = q.poll();
            int cnt = 1;
            while (!q.isEmpty() && q.peek() <= lead) {
                q.poll();
                cnt++;
            }
            res.add(cnt);
        }
        return res.stream().mapToInt(Integer::intValue).toArray();
    }
}`,
    },
    {
      id: "python-single-pass",
      language: "python",
      approachId: "approach-3-single-pass",
      label: "Approach 3 · 단일 패스 배치 집계 (권장)",
      complexity: "O(N) time / O(1) extra space",
      notes:
        "deque 생성 없이 lead와 cnt만으로 N=100 기준 0.0063 ms를 기록했습니다.",
      code: `def solution(progresses: list[int], speeds: list[int]) -> list[int]:
    res: list[int] = []
    lead = -1
    cnt = 0
    for p, s in zip(progresses, speeds):
        day = (100 - p + s - 1) // s
        if lead == -1:
            lead = day
            cnt = 1
        elif day <= lead:
            cnt += 1
        else:
            res.append(cnt)
            lead = day
            cnt = 1
    if cnt > 0:
        res.append(cnt)
    return res`,
    },
    {
      id: "python-queue",
      language: "python",
      approachId: "approach-2-queue",
      label: "Approach 2 · deque 배치 집계",
      complexity: "O(N) time / O(N) space",
      notes:
        "collections.deque에 완료 일수를 담아 popleft로 배치 단위를 끊어냅니다.",
      code: `from collections import deque


def solution_queue(progresses: list[int], speeds: list[int]) -> list[int]:
    q = deque((100 - p + s - 1) // s for p, s in zip(progresses, speeds))
    res: list[int] = []
    while q:
        lead = q.popleft()
        cnt = 1
        while q and q[0] <= lead:
            q.popleft()
            cnt += 1
        res.append(cnt)
    return res`,
    },
  ],
  dryRun: {
    title: "단일 패스 기준일(lead) 배치 집계 (Dry-Run)",
    inputDescription: "progresses = [93, 30, 55]  /  speeds = [1, 30, 5]",
    expectedOutput: "[2, 1]",
    steps: [
      {
        step: 1,
        phase: "기능 0",
        action: "day = (100 - 93 + 1 - 1) / 1 = 7",
        state: "lead = 7, cnt = 1, res = []",
        note: "첫 번째 배포 그룹 시작",
      },
      {
        step: 2,
        phase: "기능 1",
        action: "day = (100 - 30 + 30 - 1) / 30 = 3 <= lead(7)",
        state: "lead = 7, cnt = 2, res = []",
        note: "3일에 끝나지만 7일째 기능 0과 함께 배포 대기",
      },
      {
        step: 3,
        phase: "기능 2",
        action: "day = (100 - 55 + 5 - 1) / 5 = 9 > lead(7)",
        state: "res = [2], lead = 9, cnt = 1",
        note: "이전 그룹(2개) 확정 배포 후 9일째 새 그룹 시작",
      },
      {
        step: 4,
        phase: "종료 flush",
        action: "루프 종료, cnt(1) > 0",
        state: "res = [2, 1]",
        note: "마지막 배치 flush 후 반환",
      },
    ],
    resultSummary: "큐 할당 없이 3단계 순회 + 1회 flush로 [2, 1]을 도출했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 100,
      nCompletion: 1,
      nameLength: 2,
      uniqueNames: 99,
      duplicateEntries: 1,
      missingName: "[100]",
      description:
        "최대 제약 N=100, progresses[i] = i % 99 (최대 99일 소요 첫 작업이 모든 후속 작업을 묶는 최악 단일 배치 [100]) 구성으로 20회 실측했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "[2, 1]", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_basic", n: 6, expected: "[1, 3, 2]", status: "PASS", note: "기본 예제 2" },
          { caseName: "case6_max_n100", n: 100, expected: "[100]", status: "PASS", note: "N=100 단일 대배치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_queue",
            label: "Approach 2 · ArrayDeque<Integer>",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.0257,
            medianMs: 0.0256,
            minMs: 0.0245,
            p95Ms: 0.0262,
            maxMs: 0.0306,
            ratioVsBest: "9.85x",
          },
          {
            approachKey: "approach3_single_pass",
            label: "Approach 3 · 단일 패스 무박싱 int[]",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.003,
            medianMs: 0.0026,
            minMs: 0.0026,
            p95Ms: 0.0033,
            maxMs: 0.0086,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "단일 패스 무박싱(0.0026 ms)이 ArrayDeque + Stream 변환(0.0256 ms)보다 약 9.85배 빠릅니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "[2, 1]", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_basic", n: 6, expected: "[1, 3, 2]", status: "PASS", note: "기본 예제 2" },
          { caseName: "case3_min_n1", n: 1, expected: "[1]", status: "PASS", note: "최소 입력 N=1" },
          { caseName: "case4_exact_ceil", n: 3, expected: "[3]", status: "PASS", note: "정확히 나누어떨어지는 올림 경계" },
          { caseName: "case5_strictly_increasing_days", n: 3, expected: "[1, 1, 1]", status: "PASS", note: "소요일 순증가 단독 배포" },
          { caseName: "case6_max_n100", n: 100, expected: "[100]", status: "PASS", note: "N=100 단일 대배치" },
        ],
        benchmarks: [
          {
            approachKey: "approach2_queue",
            label: "Approach 2 · deque 배치 집계",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.0103,
            medianMs: 0.0103,
            minMs: 0.0102,
            p95Ms: 0.0105,
            maxMs: 0.0106,
            ratioVsBest: "1.63x",
          },
          {
            approachKey: "approach3_single_pass",
            label: "Approach 3 · 단일 패스 lead 변수",
            complexity: "O(N)",
            runs: 20,
            meanMs: 0.0064,
            medianMs: 0.0063,
            minMs: 0.0061,
            p95Ms: 0.0066,
            maxMs: 0.0067,
            ratioVsBest: "1.00x (기준)",
          },
        ],
        takeaway:
          "Python에서도 deque를 거치지 않는 단일 패스(0.0063 ms)가 deque(0.0103 ms)보다 약 1.63배 빠릅니다.",
      },
    ],
    interpretationNotes: [
      "N=100 최대 제약에서 10회 워밍업 후 20회 측정했으며, Java의 ArrayDeque 풀이는 List->int[] 변환 비용까지 포함해 측정했습니다.",
      "특히 Java 정수 올림 나눗셈 `(100 - p + s - 1) / s`는 `Math.ceil((double)(100-p)/s)` 대비 부동소수점 변환 비용과 정밀도 오류를 함께 피합니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-dag-dependency",
      title: "선형 순서(i-1 → i)가 아니라 임의의 DAG 선행 작업 의존성이 주어진다면?",
      interviewerQuestion:
        "지금은 i번째 기능이 0..i-1에 의존하는 단순 배열이지만, 실무 CI/CD 파이프라인처럼 '기능 C는 A와 B가 모두 끝나야 배포 가능'한 DAG 의존성이라면 어떻게 풀까요?",
      intent: "선형 큐 배치를 위상 정렬(Topological Sort) + DP로 일반화할 수 있는지 평가",
      keyPoints: [
        "각 기능의 개별 완료일 `baseDay[u]` 계산 후, 선행 조건 그래프(DAG)에서 진입차수(in-degree) 기반 Kahn 위상 정렬 수행",
        "실제 배포 가능일 `deployDay[v] = max(baseDay[v], max_{u→v} deployDay[u])`로 전파",
        "마지막에 같은 `deployDay`를 가진 기능들을 날짜 오름차순으로 묶어 배포 횟수 집계",
      ],
      answerScript:
        "DAG 의존성에서는 선형 `lead` 비교 대신 Kahn 위상 정렬과 DP를 결합합니다. 노드별 단독 완료일 `baseDay[v]`에 대해 간선 `u → v`를 따라 `deployDay[v] = max(deployDay[v], deployDay[u])`를 전파한 뒤 같은 `deployDay`끼리 묶어 출력합니다.",
      tradeoffNote: "순환 의존성(Cycle)이 있으면 배포가 불가능하므로 위상 정렬 방문 노드 수 < N 가드를 함께 둡니다.",
    },
    {
      id: "fu-2-batch-limit",
      title: "한 번 배포할 때 최대 K개까지만 배포 가능(예: 롤백 리스크 제한)하다면?",
      interviewerQuestion:
        "장애 영향도를 줄이기 위해 한 번의 배포 배치에 최대 K개 기능까지만 묶어서 배포하고, 나머지는 다음 날(또는 같은 날 다음 배치)로 넘겨야 한다면 어떻게 바꿀까요?",
      intent: "단순 배치 카운팅에 용량 상한(Batch Size Cap) 제약이 추가되었을 때의 상태 전이 확인",
      keyPoints: [
        "현재 배치 `cnt == K`에 도달하면 `day <= lead`이더라도 강제로 배치를 끊고 결과에 기록",
        "만약 '하루 최대 1번 배포' 조건이라면, 남은 기능이 그다음 날(lead + 1일 이후)에 별도 배치로 밀리는지 아니면 같은 날 2차 배포인지 정책 확인 필요",
      ],
      answerScript:
        "병합 조건을 `day <= lead && cnt < K`로 제한하고 `cnt == K`가 차는 즉시 배치를 확정합니다. 만약 '1일 1회 배포' 정책까지 있다면 넘친 배치의 기준일을 `Math.max(day, prevLead + 1)`로 보정합니다.",
      tradeoffNote: "같은 날 추가 배치 vs 익일 이월 정책 여지를 먼저 확인하고 분기 코드를 제시하는 것이 실무 강점입니다.",
    },
    {
      id: "fu-3-ceil-overflow",
      title: "정수 올림 나눗셈 `(a + b - 1) / b`의 오버플로 위험과 0 나눗셈 방어",
      interviewerQuestion:
        "만약 남은 작업량이 `Integer.MAX_VALUE`에 가깝게 매우 커질 수 있는 환경이라면 `(a + b - 1) / b` 식은 안전한가요?",
      intent: "정수 산술 오버플로 감각과 안전한 대체 공식 이해도 확인",
      keyPoints: [
        "`a + b - 1`이 `Integer.MAX_VALUE`를 넘으면 오버플로로 음수가 되는 버그 발생",
        "안전 공식: `a == 0 ? 0 : (a - 1) / b + 1` (단 `a > 0` 보장 시 `1 + (a - 1) / b`는 오버플로가 절대 발생하지 않음!)",
      ],
      answerScript:
        "`a + b`가 int 상한에 근접하면 `(a + b - 1) / b`는 오버플로로 음수가 될 수 있습니다. `a > 0`일 때 `(a - 1) / b + 1` 공식을 쓰면 분자가 `a`보다 커지지 않아 오버플로 없이 안전합니다.",
      tradeoffNote: "Java 18+에서는 표준 라이브러리 `Math.ceilDiv(int, int)`를 직접 사용할 수도 있습니다.",
    },
  ],
};
