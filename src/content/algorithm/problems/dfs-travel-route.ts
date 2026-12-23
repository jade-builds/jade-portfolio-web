import type { AlgorithmProblemDetail } from "../types";

export const problem: AlgorithmProblemDetail = {
  slug: "dfs-travel-route",
  categoryId: "dfs-bfs",
  title: "여행경로",
  level: 3,
  programmersId: "43164",
  programmersUrl: "https://school.programmers.co.kr/learn/courses/30/lessons/43164",
  updatedAt: "2026-12-22",
  estimatedMinutes: 30,
  liveCodingContext: {
    targetStyle: "실전 라이브코딩 (사전순 탐욕 함정 검증 → 백트래킹 DFS → 반복 Hierholzer 오일러 경로)",
    sessionGoal:
      "모든 간선을 정확히 한 번씩 지나는 오일러 경로(Eulerian Path) 특성을 파악하고, 사전순 최소 경로가 막다른 길(Dead-End)에 갇히는 반례를 백트래킹과 Hierholzer 알고리즘으로 어떻게 O(E log E)에 해결하는지 설명합니다.",
    timeAllocation: [
      { phase: "Step 1. 오일러 경로 모델링 & 막다른 길 반례 도출", minutes: "4 min" },
      { phase: "Step 2. 백트래킹 DFS → 반복 Hierholzer 전환", minutes: "8 min" },
      { phase: "Step 3. 구현 & Dry-Run 검증", minutes: "8 min" },
      { phase: "Step 4. 실측 벤치마크 점검", minutes: "4 min" },
      { phase: "Step 5. 면접관 후속 질문 대응", minutes: "6 min" },
    ],
    complexityEvolution: "백트래킹 DFS (최악 지수 분기) → 반복 Hierholzer O(E log E)",
    keyPattern: "사전순 오일러 경로 (Hierholzer's Algorithm)",
  },
  spec: {
    problemStatement: [
      "항공권 정보 목록 tickets가 [출발 공항, 도착 공항] 형태의 문자열 쌍 배열로 주어집니다. 모든 항공권은 중복된 노선(동일 출발·도착 공항 쌍)을 포함할 수 있으며, 공항 코드는 알파벳 대문자 3글자로 이루어집니다.",
      "여행자는 항상 \"ICN\" 공항에서 출발해 주어진 모든 항공권을 단 한 번씩만 사용해 전체 일정을 완주해야 합니다. 문제 조건상 모든 항공권을 소진할 수 있는 경로는 적어도 하나 이상 존재함이 보장됩니다.",
      "만약 모든 항공권을 소비하는 유효한 여행 경로가 두 가지 이상 존재한다면, 방문 공항 순서 배열을 앞에서부터 비교했을 때 알파벳 사전순으로 가장 앞서는 경로를 반환해야 합니다.",
    ],
    sampleCases: [
      {
        input: 'tickets = [["ICN", "JFK"], ["HND", "IAD"], ["JFK", "HND"]]',
        output: '["ICN", "JFK", "HND", "IAD"]',
        explanation: "ICN → JFK → HND → IAD 순서로 3장의 항공권을 모두 사용합니다.",
      },
      {
        input: 'tickets = [["ICN", "SFO"], ["ICN", "ATL"], ["SFO", "ATL"], ["ATL", "ICN"], ["ATL", "SFO"]]',
        output: '["ICN", "ATL", "ICN", "SFO", "ATL", "SFO"]',
        explanation:
          "ICN에서 SFO와 ATL 두 갈래가 가능하지만 사전순으로 앞선 ATL을 선택해도 모든 항공권을 소진할 수 있어 해당 경로가 정답입니다.",
      },
    ],
    summary:
      "ICN에서 출발해 주어진 모든 방향 간선(항공권)을 정확히 1회씩 모두 통과하는 사전순 최소 오일러 경로를 반환하세요. (원문 복제 대신 엔지니어링 스펙으로 재구성했으며, 정확한 조건은 하단 프로그래머스 원문 링크를 참고하세요.)",
    specSummary: {
      goal: "ICN에서 출발해 모든 항공권을 정확히 1회씩 사용하는 사전순 최소 경로 반환",
      input: "[출발, 도착] 항공권 배열 tickets (공항 V ≤ 10,000, 대문자 3글자)",
      output: "ICN으로 시작하는 길이 E + 1의 공항 문자열 배열",
      keyConstraints: [
        "항상 ICN 출발",
        "모든 티켓 1회 소진",
        "중복 노선 허용",
        "사전순 최소 (막다른 길 주의)",
      ],
    },
    deductionFormula: {
      constraint: "공항 V ≤ 10,000, 티켓 E 수천+",
      budget: "백트래킹 최악 지수·스택 오버플로 위험",
      targetComplexity: "O(E log E) (반복 Hierholzer)",
    },
    edgeCaseMatrix: [
      {
        caseName: "사전순 우선 막다른 길",
        sampleInput: '[["ICN","AAA"],["ICN","BBB"],["BBB","ICN"]]',
        handling: "AAA 후위 pop으로 맨 끝에 배치 → ICN→BBB→ICN→AAA",
      },
      {
        caseName: "동일 노선 중복 티켓",
        sampleInput: '[["ICN","A"],["ICN","A"],["A","ICN"]]',
        handling: "Set 사용 금지 · 리스트/PQ 카운팅으로 동일 간선 2장 모두 소비",
      },
      {
        caseName: "대규모 체인 (E ≥ 5,000)",
        sampleInput: "50개 공항 × 100회전 (E=5,001)",
        handling: "Python 재귀 한도(1,000) 회피를 위해 명시적 스택 Hierholzer 사용",
      },
      {
        caseName: "백트래킹 중복 가지치기",
        sampleInput: "동일 목적지 다수 실패 분기",
        handling: "직전 실패 목적지 nxt == prev 스킵으로 불필요 분기 차단",
      },
    ],
    visualTrace: [
      {
        step: 1,
        label: '초기화 · 인접 리스트 정렬 & stack=["ICN"]',
        arrayTitle: "tickets (3장 항공권 소비 상태)",
        items: [
          { value: "ICN→JFK", state: "idle" },
          { value: "HND→IAD", state: "idle" },
          { value: "JFK→HND", state: "idle" },
        ],
        mapState: [
          { key: "rem_ICN", count: 1 },
          { key: "rem_JFK", count: 1 },
          { key: "rem_HND", count: 1 },
          { key: "stack_len", count: 1, delta: "inc" },
        ],
        note: '각 출발 공항의 도착지 정렬 완료, stack = ["ICN"]으로 시작',
      },
      {
        step: 2,
        label: "전진 1 · ICN → JFK",
        arrayTitle: "tickets (3장 항공권 소비 상태)",
        items: [
          { value: "ICN→JFK", state: "active" },
          { value: "HND→IAD", state: "idle" },
          { value: "JFK→HND", state: "idle" },
        ],
        mapState: [
          { key: "rem_ICN", count: 0, delta: "zero" },
          { key: "rem_JFK", count: 1 },
          { key: "rem_HND", count: 1 },
          { key: "stack_len", count: 2, delta: "inc" },
        ],
        note: 'adj["ICN"]에서 "JFK" 소비 → stack = ["ICN", "JFK"]',
      },
      {
        step: 3,
        label: "전진 2 · JFK → HND",
        arrayTitle: "tickets (3장 항공권 소비 상태)",
        items: [
          { value: "ICN→JFK", state: "done" },
          { value: "HND→IAD", state: "idle" },
          { value: "JFK→HND", state: "active" },
        ],
        mapState: [
          { key: "rem_JFK", count: 0, delta: "zero" },
          { key: "rem_HND", count: 1 },
          { key: "stack_len", count: 3, delta: "inc" },
        ],
        note: 'adj["JFK"]에서 "HND" 소비 → stack = ["ICN", "JFK", "HND"]',
      },
      {
        step: 4,
        label: "전진 3 · HND → IAD (종착)",
        arrayTitle: "tickets (3장 항공권 소비 상태)",
        items: [
          { value: "ICN→JFK", state: "done" },
          { value: "HND→IAD", state: "active" },
          { value: "JFK→HND", state: "done" },
        ],
        mapState: [
          { key: "rem_HND", count: 0, delta: "zero" },
          { key: "rem_IAD", count: 0 },
          { key: "stack_len", count: 4, delta: "inc" },
        ],
        note: 'adj["HND"]에서 "IAD" 소비 → stack = ["ICN", "JFK", "HND", "IAD"]',
      },
      {
        step: 5,
        label: "후위 pop · 막다른 IAD부터 역순 기록",
        arrayTitle: "tickets (3장 모두 소진 완료)",
        items: [
          { value: "ICN→JFK", state: "done" },
          { value: "HND→IAD", state: "done" },
          { value: "JFK→HND", state: "done" },
        ],
        mapState: [
          { key: "route_len", count: 4, delta: "inc" },
          { key: "stack_len", count: 0, delta: "zero" },
        ],
        note: "진출 간선 없는 IAD → HND → JFK → ICN 순으로 pop해 route 적재",
      },
      {
        step: 6,
        label: '역순 뒤집기 · ["ICN","JFK","HND","IAD"]',
        arrayTitle: "최종 오일러 경로 완성",
        items: [
          { value: "ICN→JFK", state: "done" },
          { value: "HND→IAD", state: "done" },
          { value: "JFK→HND", state: "done" },
        ],
        mapState: [
          { key: "tickets_used", count: 3, delta: "zero" },
          { key: "path_len", count: 4, delta: "remain" },
        ],
        note: "route.reverse() 수행 → 길이 4의 사전순 최소 오일러 경로 반환",
      },
    ],
    signature: {
      java: "String[] solve(String[][] tickets)",
      python: "def solve(tickets: list[list[str]]) -> list[str]:",
    },
    inputOutput: {
      input: [
        "tickets: [출발지, 도착지] 쌍의 2차원 문자열 배열 (항공권 수 E: 1 ≤ E, 공항 수 V: 3 ≤ V ≤ 10,000)",
      ],
      output: "ICN으로 시작하는 길이 E+1의 방문 공항 문자열 배열 (사전순 최소)",
    },
    constraints: [
      {
        label: "공항 수 V",
        value: "3 ≤ V ≤ 10,000 (대문자 3글자)",
        implication: "공항/티켓 수가 수천~만 개로 커지면 재귀 DFS는 스택 오버플로(Python 1000 제한) 위험 → 반복 스택 Hierholzer 필수",
      },
      {
        label: "중복 항공권 허용",
        value: "동일 [A, B] 티켓 다수 존재 가능",
        implication: "Set 대신 리스트/우선순위 큐/카운터로 티켓별 잔여 수량 또는 인덱스 사용 여부를 추적해야 함",
      },
      {
        label: "막다른 길(Dead-End) 함정",
        value: "사전순 최소 선택이 모든 간선 소진을 보장하지 않음",
        implication: "단순 그리디 선택은 오답; 후위 역순 기록(Hierholzer) 또는 전체 소진 확인 백트래킹 필수",
      },
    ],
    complexityDeduction: {
      headline: "단순 탐욕 선택은 막다른 길에서 실패하며, Hierholzer 알고리즘은 O(E log E) 단일 패스로 보장",
      rationale: [
        "반례 `[['ICN','AAA'], ['ICN','BBB'], ['BBB','ICN']]`에서 사전순 앞선 `AAA`를 먼저 택하면 `AAA`에 갇혀 나머지 티켓을 못 씁니다. 올바른 답은 `ICN → BBB → ICN → AAA`입니다.",
        "백트래킹 DFS는 정렬 후 첫 성공 시 종료하더라도, 막다른 길이나 중복 티켓 가지치기(`nxt == prev_dst` 스킵)가 없으면 최악 지수 분기가 발생할 수 있고, E > 1,000에서 재귀 한도에 걸립니다.",
        "Hierholzer 오일러 경로 알고리즘은 각 정점의 진출 간선을 정렬한 뒤 더 이상 갈 곳이 없을 때 스택에서 꺼내 결과에 기록하고 마지막에 뒤집습니다. 막다른 길 노드(`AAA`)가 항상 맨 먼저 결과(`route`의 0번, 뒤집으면 맨 끝)에 배치되어 O(E log E)에 완벽한 해를 찾습니다.",
      ],
    },
    edgeCases: [
      "사전순 우선 막다른 길: [['ICN', 'AAA'], ['ICN', 'BBB'], ['BBB', 'ICN']] → ['ICN', 'BBB', 'ICN', 'AAA']",
      "동일 노선 중복 티켓: [['ICN', 'A'], ['ICN', 'A'], ['A', 'ICN']] → ['ICN', 'A', 'ICN', 'A']",
      "대규모 티켓 E = 5,000+: 재귀 깊이 제한 회피를 위해 반드시 명시적 스택(Iterative Hierholzer) 사용",
      "백트래킹 중복 가지치기: 정렬된 인접 리스트에서 직전에 실패한 동일 목적지 문자열은 재시도하지 않아 지수 폭발 완화",
    ],
    examples: [
      {
        label: "예시 1 (기본)",
        input: '[["ICN","JFK"],["HND","IAD"],["JFK","HND"]]',
        output: '["ICN","JFK","HND","IAD"]',
        note: "단순 일직선 경로",
      },
      {
        label: "예시 2 (막다른 길 역전)",
        input: '[["ICN","AAA"],["ICN","BBB"],["BBB","ICN"]]',
        output: '["ICN","BBB","ICN","AAA"]',
        note: "AAA가 사전순 우선이지만 막다른 길 → 맨 마지막 방문",
      },
      {
        label: "예시 3 (중복 항공권)",
        input: '[["ICN","A"],["ICN","A"],["A","ICN"]]',
        output: '["ICN","A","ICN","A"]',
        note: "동일 간선 2장 모두 소비",
      },
    ],
  },
  approaches: [
    {
      id: "approach-1-greedy-pitfall",
      stepLabel: "Approach 1 · Baseline (함정 분석)",
      title: "단순 사전순 그리디 선택 (실패 사례)",
      verdict: "baseline",
      timeComplexity: "O(E log E)",
      spaceComplexity: "O(V + E)",
      summary:
        "현재 공항에서 남은 티켓 중 사전순 최소 도착지를 무조건 선택해 전진합니다. 모든 티켓이 한 사이클이 아닌 경우 막다른 길에 먼저 빠져 미사용 티켓이 남으므로 오답이 됩니다.",
      interviewScript:
        "처음 이 문제를 보면 각 공항의 도착지를 사전순 정렬해 무조건 가장 앞선 공항으로 가면 될 것 같지만, [['ICN','AAA'], ['ICN','BBB'], ['BBB','ICN']] 같은 반례에서 'AAA'로 먼저 가면 더 이상 나가는 티켓이 없어 실패합니다. 따라서 전체 E장을 모두 소진했는지 검증하며 되돌아가거나(백트래킹), 오일러 경로 후위 기록(Hierholzer)을 써야 합니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "막다른 길 공항(예: AAA)을 사전순 우선으로 먼저 가면 잔여 티켓을 못 쓰고 실패.",
        },
        {
          cue: "전환 아이디어",
          text: "전체 간선 소진을 보장하는 백트래킹 DFS 또는 후위 역순 기록 Hierholzer로 전환.",
        },
        {
          cue: "복잡도 근거",
          text: "O(E log E)로 빠르지만 정합성 결여 · 반례 설명 및 테스트 기준선으로 활용.",
        },
      ],
      pros: [
        "반례 도출 기준: 단순 사전순 그리디가 실패하는 막다른 길 조건을 명확히 시연",
      ],
      cons: [
        "오답 발생: 막다른 길 정점 존재 시 미사용 항공권을 남기고 조기 종료",
      ],
      snippetLang: "python",
      snippetCode: `# 잘못된 그리디 (반례: [["ICN","AAA"],["ICN","BBB"],["BBB","ICN"]]에서 실패)
while adj[curr]:
    curr = heappop(adj[curr])
    route.append(curr)  # BBB->ICN 티켓이 남아있는데 종료됨`,
    },
    {
      id: "approach-2-backtracking",
      stepLabel: "Approach 2 · 1차 개선",
      title: "사전순 정렬 + 중복 스킵 백트래킹 DFS",
      verdict: "improved",
      timeComplexity: "O(E log E + 백트래킹 분기)",
      spaceComplexity: "O(V + E)",
      summary:
        "각 출발지별 도착 공항을 오름차순 정렬하고 used 플래그로 티켓 사용 여부를 관리합니다. 경로 길이가 E+1에 도달한 첫 순간이 사전순 최소 정답이므로 즉시 종료하며, 실패한 동일 도착지 중복 재시도를 건너뜁니다.",
      interviewScript:
        "1차 해결책으로 출발지별 도착 공항을 오름차순 정렬한 뒤 백트래킹 DFS를 수행하겠습니다. 정렬 덕분에 가장 먼저 길이 E+1을 완성한 경로가 사전순 최소임이 보장됩니다. 단, 같은 공항으로 가는 중복 티켓이 많을 때 직전에 실패한 목적지를 다시 밟지 않도록 `prev_dst` 가지치기를 넣겠습니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "재귀 깊이가 E에 비례해 E ≥ 5,000에서 RecursionError 위험 · 최악 분기 폭발 가능.",
        },
        {
          cue: "전환 아이디어",
          text: "도착지 정렬 후 첫 완성 경로에서 즉시 종료하고, 직전 실패 목적지(prev)는 스킵.",
        },
        {
          cue: "복잡도 근거",
          text: "O(E log E + 분기) · Java E=501 단순 사이클 실측 0.113 ms (조기 종료 효과).",
        },
      ],
      pros: [
        "정방향 추적: ICN에서 출발지 순서대로 path가 쌓여 동작 이해가 직관적",
        "소규모 조기 종료: 첫 유효 경로 완성 즉시 반환 (Java E=501 실측 0.113 ms)",
      ],
      cons: [
        "재귀 한도 위험: E ≥ 5,000 규모에서 Python RecursionError / 스택 오버플로 발생",
        "최악 분기 비용: 다중 사이클·막다른 길 조합 시 백트래킹 탐색 급증 가능",
      ],
      snippetLang: "java",
      snippetCode: `boolean dfs(String cur, int totalTickets) {
    if (path.size() == totalTickets + 1) return true;
    List<String> dsts = adj.get(cur);
    if (dsts == null) return false;
    String prev = "";
    for (int i = 0; i < dsts.size(); i++) {
        String nxt = dsts.get(i);
        if (flags[i] || nxt.equals(prev)) continue;
        flags[i] = true; path.add(nxt);
        if (dfs(nxt, totalTickets)) return true;
        path.remove(path.size() - 1); flags[i] = false;
        prev = nxt;
    }
    return false;
}`,
    },
    {
      id: "approach-3-hierholzer",
      stepLabel: "Approach 3 · 최적 풀이",
      title: "반복 스택 기반 Hierholzer 오일러 경로",
      verdict: "optimal",
      timeComplexity: "O(E log E)",
      spaceComplexity: "O(V + E)",
      summary:
        "오일러 경로의 핵심 성질에 따라, 각 공항에서 사전순으로 간선을 소모하며 스택에 쌓다가 더 이상 나갈 간선이 없는 공항을 만났을 때 결과 리스트에 추가(후위 순회)한 뒤 최종 결과를 뒤집습니다.",
      interviewScript:
        "재귀 한도와 최악 백트래킹 분기를 모두 없애기 위해 반복형 Hierholzer 오일러 경로 알고리즘을 사용하겠습니다. 스택의 최상단 공항에 남은 티켓이 있으면 사전순 최소 공항을 꺼내 push하고, 남은 티켓이 없으면 그 공항을 스택에서 pop해 결과 리스트에 담습니다. 막다른 길 공항이 결과 리스트 맨 앞(뒤집으면 맨 끝)에 배치되므로, 백트래킹 없이도 엄격한 O(E log E) 시간에 사전순 최소 오일러 경로가 완성됩니다.",
      spokenCues: [
        {
          cue: "한계 지적",
          text: "모든 간선을 1회씩 소비하는 오일러 경로 존재 보장이 전제되어야 단일 패스 성립.",
        },
        {
          cue: "전환 아이디어",
          text: "명시적 스택에서 진출 간선이 없는 정점을 후위 pop해 route에 담고 마지막에 reverse.",
        },
        {
          cue: "복잡도 근거",
          text: "백트래킹 없이 최악 O(E log E) 확정 · Python E=5,001 0.99 ms 스택 안전 통과.",
        },
      ],
      pros: [
        "엄격한 다항 로그: 중복 티켓·막다른 길에서도 백트래킹 없이 O(E log E) 보장",
        "무제한 스택 안전: 반복 스택 구현으로 Python E=5,001에서도 0.99 ms 통과",
      ],
      cons: [
        "문제 전제 의존: 유효한 오일러 경로가 존재하지 않는 비정상 입력은 길이 검증 필요",
      ],
      snippetLang: "python",
      snippetCode: `adj = defaultdict(list)
for src, dst in tickets:
    adj[src].append(dst)
for src in adj:
    adj[src].sort(reverse=True)  # list.pop()이 O(1)에 사전순 최소 반환

route, stack = [], ["ICN"]
while stack:
    curr = stack[-1]
    if adj.get(curr):
        stack.append(adj[curr].pop())
    else:
        route.append(stack.pop())
route.reverse()`,
    },
  ],
  implementations: [
    {
      id: "java-hierholzer",
      language: "java",
      approachId: "approach-3-hierholzer",
      label: "Approach 3 · 반복 Hierholzer (권장)",
      complexity: "O(E log E) time / O(V + E) space",
      notes:
        "PriorityQueue와 ArrayDeque 스택을 조합해 재귀 깊이 한계 없이 모든 규모의 오일러 경로를 O(E log E)에 복원합니다.",
      code: `import java.util.*;

public class Solution {
    public String[] solution(String[][] tickets) {
        Map<String, PriorityQueue<String>> adj = new HashMap<>();
        for (String[] t : tickets) {
            adj.computeIfAbsent(t[0], k -> new PriorityQueue<>()).offer(t[1]);
        }

        List<String> route = new ArrayList<>(tickets.length + 1);
        ArrayDeque<String> stack = new ArrayDeque<>();
        stack.push("ICN");

        while (!stack.isEmpty()) {
            String cur = stack.peek();
            PriorityQueue<String> pq = adj.get(cur);
            if (pq != null && !pq.isEmpty()) {
                stack.push(pq.poll());
            } else {
                route.add(stack.pop());
            }
        }
        Collections.reverse(route);
        return route.toArray(new String[0]);
    }
}`,
    },
    {
      id: "java-backtracking",
      language: "java",
      approachId: "approach-2-backtracking",
      label: "Approach 2 · 백트래킹 DFS",
      complexity: "O(E log E + branch) time / O(V + E) space",
      notes:
        "정렬 후 중복 목적지 스킵(`nxt.equals(prev)`)을 포함한 백트래킹 구현입니다.",
      code: `import java.util.*;

public class Solution {
    public String[] solution(String[][] tickets) {
        Map<String, List<String>> adj = new HashMap<>();
        for (String[] t : tickets) {
            adj.computeIfAbsent(t[0], k -> new ArrayList<>()).add(t[1]);
        }
        Map<String, boolean[]> used = new HashMap<>();
        for (Map.Entry<String, List<String>> entry : adj.entrySet()) {
            Collections.sort(entry.getValue());
            used.put(entry.getKey(), new boolean[entry.getValue().size()]);
        }

        List<String> path = new ArrayList<>(tickets.length + 1);
        path.add("ICN");
        dfs("ICN", tickets.length, adj, used, path);
        return path.toArray(new String[0]);
    }

    private boolean dfs(
            String cur,
            int totalTickets,
            Map<String, List<String>> adj,
            Map<String, boolean[]> used,
            List<String> path) {
        if (path.size() == totalTickets + 1) return true;
        List<String> dsts = adj.get(cur);
        if (dsts == null) return false;
        boolean[] flags = used.get(cur);
        String prev = "";
        for (int i = 0; i < dsts.size(); i++) {
            String nxt = dsts.get(i);
            if (flags[i] || nxt.equals(prev)) continue;
            flags[i] = true;
            path.add(nxt);
            if (dfs(nxt, totalTickets, adj, used, path)) return true;
            path.remove(path.size() - 1);
            flags[i] = false;
            prev = nxt;
        }
        return false;
    }
}`,
    },
    {
      id: "python-hierholzer",
      language: "python",
      approachId: "approach-3-hierholzer",
      label: "Approach 3 · 반복 Hierholzer (권장)",
      complexity: "O(E log E) time / O(V + E) space",
      notes:
        "내림차순 정렬 후 list.pop()을 써서 힙 오버헤드 없이 O(1)에 사전순 최소 도착지를 추출하며, Python 재귀 한도(1,000)에도 안전합니다.",
      code: `from collections import defaultdict


def solution(tickets: list[list[str]]) -> list[str]:
    adj: dict[str, list[str]] = defaultdict(list)
    for src, dst in tickets:
        adj[src].append(dst)
    for src in adj:
        adj[src].sort(reverse=True)

    route: list[str] = []
    stack = ["ICN"]
    while stack:
        curr = stack[-1]
        if adj.get(curr):
            stack.append(adj[curr].pop())
        else:
            route.append(stack.pop())
    route.reverse()
    return route`,
    },
    {
      id: "python-backtracking",
      language: "python",
      approachId: "approach-2-backtracking",
      label: "Approach 2 · 백트래킹 DFS",
      complexity: "O(E log E + branch) time / O(V + E) space",
      notes:
        "소규모(E < 900)에서 백트래킹 동작을 직관적으로 설명할 때 활용하는 구현입니다.",
      code: `from collections import defaultdict


def solution(tickets: list[list[str]]) -> list[str]:
    adj: dict[str, list[str]] = defaultdict(list)
    for src, dst in tickets:
        adj[src].append(dst)
    for src in adj:
        adj[src].sort()

    n = len(tickets)
    used = {src: [False] * len(dsts) for src, dsts in adj.items()}
    path = ["ICN"]

    def dfs(curr: str) -> bool:
        if len(path) == n + 1:
            return True
        dsts = adj.get(curr)
        if not dsts:
            return False
        flags = used[curr]
        prev_dst = ""
        for i, nxt in enumerate(dsts):
            if flags[i] or nxt == prev_dst:
                continue
            flags[i] = True
            path.append(nxt)
            if dfs(nxt):
                return True
            path.pop()
            flags[i] = False
            prev_dst = nxt
        return False

    dfs("ICN")
    return path`,
    },
  ],
  dryRun: {
    title: "막다른 길 반례에서 Hierholzer 역순 배치 추적 (Dry-Run)",
    inputDescription: 'tickets = [["ICN", "AAA"], ["ICN", "BBB"], ["BBB", "ICN"]]',
    expectedOutput: '["ICN", "BBB", "ICN", "AAA"]',
    steps: [
      {
        step: 1,
        phase: "인접 리스트",
        action: 'adj["ICN"] = ["BBB", "AAA"] (내림차순), adj["BBB"] = ["ICN"]',
        state: 'stack = ["ICN"], route = []',
        note: 'pop() 시 "AAA"가 먼저 나옴',
      },
      {
        step: 2,
        phase: "전진 (막다른 길)",
        action: '"ICN"에서 "AAA" pop → stack.push("AAA")',
        state: 'stack = ["ICN", "AAA"], adj["ICN"] = ["BBB"]',
        note: '"AAA"는 진출 티켓이 없음',
      },
      {
        step: 3,
        phase: "후위 기록",
        action: 'adj["AAA"] 비어 있음 → pop "AAA"하여 route 추가',
        state: 'stack = ["ICN"], route = ["AAA"]',
        note: "막다른 길 정점이 route 0번(뒤집으면 마지막)에 고정됨!",
      },
      {
        step: 4,
        phase: "사이클 소진",
        action: '"ICN" → "BBB" → "ICN" 순으로 남은 간선 소비',
        state: 'stack = ["ICN", "BBB", "ICN"]',
        note: "이제 모든 adj가 비어 있음",
      },
      {
        step: 5,
        phase: "스택 비우기 & 역순",
        action: '스택에서 ICN, BBB, ICN 순으로 pop 후 route.reverse()',
        state: 'route = ["ICN", "BBB", "ICN", "AAA"]',
        note: "단 1패스로 정확한 사전순 오일러 경로 반환",
      },
    ],
    resultSummary: "사전순 우선이었던 막다른 길 'AAA'를 후위 pop으로 맨 끝에 배치해 백트래킹 없이 정답을 구했습니다.",
  },
  executionVerification: {
    datasetSummary: {
      nParticipant: 501,
      nCompletion: 5001,
      nameLength: 3,
      uniqueNames: 100,
      duplicateEntries: 50,
      missingName: "ICN -> ... -> ZZZ",
      description:
        "50개 공항 10회전 사이클 + 막다른 길(['ICN','ZZZ'])로 구성된 E=501 케이스에서 백트래킹과 Hierholzer를 비교하고, E=5,001(100개 공항 50회전 + 막다른 길)에서 반복 Hierholzer의 스택 안전성을 추가 검증했습니다.",
    },
    runtimes: [
      {
        language: "java",
        runtime: "OpenJDK 26.0.2.1",
        warmupRuns: 10,
        measuredRuns: 20,
        testCases: [
          { caseName: "case_e501_cycle_deadend", n: 501, expected: "len=502 (ICN..ZZZ)", status: "PASS", note: "E=501 사이클+막다른길" },
        ],
        benchmarks: [
          {
            approachKey: "backtracking",
            label: "Approach 2 · 백트래킹 DFS (ArrayList)",
            complexity: "O(E log E + branch)",
            runs: 20,
            meanMs: 0.5612,
            medianMs: 0.1125,
            minMs: 0.0893,
            p95Ms: 1.711,
            maxMs: 6.5111,
            ratioVsBest: "1.00x (E=501 기준)",
          },
          {
            approachKey: "hierholzer",
            label: "Approach 3 · 반복 Hierholzer (PriorityQueue)",
            complexity: "O(E log E)",
            runs: 20,
            meanMs: 0.3005,
            medianMs: 0.1894,
            minMs: 0.1437,
            p95Ms: 1.1533,
            maxMs: 1.2251,
            ratioVsBest: "1.68x",
          },
        ],
        takeaway: "E=501 단순 사이클에선 ArrayList 정렬 백트래킹 중앙값(0.113 ms)이 PriorityQueue Hierholzer(0.189 ms)보다 소폭 낮지만, 평균·최악 안정성과 E=10,000 스택 안전성은 Hierholzer가 우월합니다.",
      },
      {
        language: "python",
        runtime: "Python 3.14.4",
        warmupRuns: 5,
        measuredRuns: 20,
        testCases: [
          { caseName: "case1_basic", n: 3, expected: "ICN -> JFK -> HND -> IAD", status: "PASS", note: "기본 예제 1" },
          { caseName: "case2_cycle_lex", n: 5, expected: "ICN -> ATL -> ICN -> SFO -> ATL -> SFO", status: "PASS", note: "기본 예제 2" },
          { caseName: "case3_dead_end_trap", n: 3, expected: "ICN -> BBB -> ICN -> AAA", status: "PASS", note: "사전순 막다른 길 반례" },
          { caseName: "case4_duplicate_tickets", n: 3, expected: "ICN -> A -> ICN -> A", status: "PASS", note: "중복 항공권 처리" },
          { caseName: "case5_min_3_tickets", n: 3, expected: "ICN -> B -> C -> D", status: "PASS", note: "일직선 3티켓" },
          { caseName: "case6_scale_e501", n: 501, expected: "len=502 (ICN..ZZZ)", status: "PASS", note: "E=501 사이클+막다른길" },
          { caseName: "case7_large_e5001", n: 5001, expected: "len=5002 (ICN..ZZZ)", status: "PASS", note: "E=5001 반복 Hierholzer 전용" },
        ],
        benchmarks: [
          {
            approachKey: "backtracking",
            label: "Approach 2 · 백트래킹 DFS (E=501)",
            complexity: "O(E log E + branch)",
            runs: 20,
            meanMs: 0.2011,
            medianMs: 0.1998,
            minMs: 0.1967,
            p95Ms: 0.2025,
            maxMs: 0.2395,
            ratioVsBest: "1.80x",
          },
          {
            approachKey: "hierholzer",
            label: "Approach 3 · 반복 Hierholzer (E=501)",
            complexity: "O(E log E)",
            runs: 20,
            meanMs: 0.1167,
            medianMs: 0.1111,
            minMs: 0.106,
            p95Ms: 0.1371,
            maxMs: 0.2023,
            ratioVsBest: "1.00x (기준)",
          },
          {
            approachKey: "hierholzer_e5001",
            label: "Approach 3 · 반복 Hierholzer (E=5,001)",
            complexity: "O(E log E)",
            runs: 20,
            meanMs: 1.0675,
            medianMs: 0.9863,
            minMs: 0.9572,
            p95Ms: 1.5316,
            maxMs: 1.8946,
            ratioVsBest: "8.88x (입력 10x 규모)",
          },
        ],
        takeaway: "Python에서는 역순 정렬 + list.pop() 반복 Hierholzer(0.111 ms)가 재귀 백트래킹(0.200 ms)보다 1.80배 빠르며, E=5,001 규모도 0.99 ms에 스택 에러 없이 통과합니다.",
      },
    ],
    interpretationNotes: [
      "Python E=5,001 케이스는 재귀 백트래킹이 sys.setrecursionlimit 없이는 RecursionError로 실패하므로 반복 스택 Hierholzer의 필요성을 실증합니다.",
      "Java에서 PriorityQueue 대신 List<String>을 내림차순 정렬하고 끝에서 remove(last)를 쓰면 PriorityQueue 힙 유지 비용을 더 줄여 Python과 동일한 스타일로 최적화할 수 있습니다.",
    ],
  },
  followUps: [
    {
      id: "fu-1-verify-eulerian",
      title: "모든 티켓을 소진하는 경로가 아예 없는 비정상 입력이 들어온다면?",
      interviewerQuestion:
        "실제 서비스 데이터라 항공권 목록이 단절되어 모든 티켓을 한 번에 잇는 경로가 없을 수도 있다면 어떻게 검증하고 예외 처리해야 하나요?",
      intent: "오일러 경로 존재 조건(연결성 + 차수 조건)과 Hierholzer 출력 길이 검증 확인",
      keyPoints: [
        "Hierholzer 실행 후 `route.size() == tickets.length + 1`인지 검사하면 단절 컴포넌트나 막힌 차수 때문에 일부 티켓을 못 쓴 경우를 O(1)에 탐지 가능",
        "실행 전에 그래프 수준에서 판별하려면: ICN에서 도달 가능한 간선 수 == E인지 확인하고, 각 정점의 `outDeg - inDeg`가 시작점(+1)과 끝점(-1)을 제외하면 모두 0인지 검사(오일러 회로라면 전부 0)",
      ],
      answerScript:
        "Hierholzer는 ICN 연결 컴포넌트만 순회하므로 단절된 티켓이 있으면 결과 길이가 `tickets.length + 1`보다 작아져 O(1)로 실패를 탐지할 수 있습니다. 사전 검증이 필요하면 방향 그래프 차수 조건(`out-in=1` 시작점, `in-out=1` 끝점, 나머지 0)과 연결성을 함께 확인합니다.",
      tradeoffNote: "차수 검사만 하면 분리된 사이클 컴포넌트를 놓치므로 길이 검증이나 도달성 체크를 병행해야 합니다.",
    },
    {
      id: "fu-2-duplicate-tickets-scale",
      title: "동일한 [ICN, SFO] 항공권이 10만 장 중복된다면?",
      interviewerQuestion:
        "같은 출발·도착 공항을 가진 중복 항공권이 수만 장씩 있을 때, 인접 리스트 정렬 비용과 메모리 사용량을 어떻게 줄일 수 있나요?",
      intent: "중복 간선 압축(Edge Multiplicity / Count Map)을 통한 Hierholzer 최적화",
      keyPoints: [
        "동일 목적지가 K번 반복되어도 TreeMap<String, Integer>(목적지별 잔여 매수) 또는 (목적지, 수량)으로 묶으면 고유 간선 수 U로 압축 가능",
        "다만 홀수/짝수 왕복 사이클(A↔B가 수만 장)을 한 번에 2씩 건너뛰는 것은 주의가 필요하지만, 정렬/힙 크기를 `unique(dst)`로 줄이는 것만으로도 메모리와 log 인자가 O(E log U)로 축소됨",
      ],
      answerScript:
        "동일 노선이 대량 중복되면 목적지를 E개 나열하지 않고 `Map<String, TreeMap<String, Integer>>`로 목적지별 잔여 매수만 압축 관리합니다. 정렬·힙 대상이 전체 E가 아니라 고유 공항 수 V 이하로 줄어 메모리와 로그 인자가 O(E log U)로 감소합니다.",
      tradeoffNote: "Java에선 `PriorityQueue` 대신 `TreeMap`의 `firstEntry()` 카운트를 감소시키다 0이 되면 삭제하는 패턴이 깔끔합니다.",
    },
    {
      id: "fu-3-start-unknown",
      title: "출발 공항이 'ICN'으로 고정되지 않고 임의 출발 가능해진다면?",
      interviewerQuestion:
        "항상 ICN에서 출발하는 제약이 사라지고, 어느 공항에서든 출발해 모든 항공권을 쓰는 사전순 최소 경로를 찾으라면 시작 공항을 어떻게 고르시겠습니까?",
      intent: "오일러 경로의 시작 정점 판별(out-degree - in-degree == 1) 이해 여부",
      keyPoints: [
        "모든 정점의 in-degree와 out-degree를 계산했을 때, `outDeg - inDeg == 1`인 정점이 존재하면 그 정점이 유일한 강제 출발점",
        "모든 정점이 `outDeg == inDeg`라면 오일러 회로이므로 간선이 존재하는 공항 중 사전순으로 가장 앞선 공항이 출발점",
      ],
      answerScript:
        "모든 공항의 진입 차수(in)와 진출 차수(out)를 집계해 `out - in == 1`인 정점이 있으면 그곳이 유일한 강제 출발점입니다. 모든 공항의 차수가 같으면 오일러 회로이므로 진출 간선이 있는 공항 중 사전순 최솟값을 시작점으로 Hierholzer를 수행합니다.",
      tradeoffNote: "`out - in == 1` 정점이 2개 이상이거나 `|out - in| > 1`이면 오일러 경로 자체가 성립하지 않습니다.",
    },
  ],
};
