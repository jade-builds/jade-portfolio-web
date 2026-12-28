import type { DrawioFlowStep } from "@/components/public/diagrams/DrawioFlowViewer";

export interface GeneratedDrawioEntry {
  title: string;
  subtitle: string;
  downloadHref: string;
  xml: string;
  flowSteps: readonly DrawioFlowStep[];
}

export const ALGO_DRAWIO_DIAGRAMS: Record<string, GeneratedDrawioEntry> = {
  "hash-ponketmon": {
    "title": "폰켓몬 — 고유 종류 집합(HashSet) + 조기 종료 플로우",
    "subtitle": "세로 탐색 + 루프백 분기(Draw.io) 위에서 집합 크기와 조기 종료 조건을 추적합니다.",
    "downloadHref": "/diagrams/drawio/algorithm-hash-ponketmon.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"algo-ponketmon\" name=\"HashSet Early Exit Flow\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"390\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"1. 입력 배열 (총 4마리, 선택 정원 limit = 2)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"84\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"arr-0\" value=\"0번: 3\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\">\n          <mxGeometry x=\"16\" y=\"34\" width=\"84\" height=\"36\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"arr-1\" value=\"1번: 1\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\">\n          <mxGeometry x=\"112\" y=\"34\" width=\"84\" height=\"36\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"arr-2\" value=\"2~3번: [2, 3] (스킵)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\">\n          <mxGeometry x=\"210\" y=\"34\" width=\"194\" height=\"36\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"hashset\" value=\"고유 종류 집합 (HashSet)&lt;br/&gt;중복 제거 · O(1) 삽입\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"260\" y=\"136\" width=\"200\" height=\"68\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"cond\" value=\"고유 종류 수 == 2?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"275\" y=\"246\" width=\"170\" height=\"82\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"next\" value=\"다음 원소 이동&lt;br/&gt;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"24\" y=\"258\" width=\"144\" height=\"58\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"exit\" value=\"조기 종료 (Early Exit)&lt;br/&gt;최댓값 2 즉시 반환\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"536\" y=\"256\" width=\"168\" height=\"62\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e1\" value=\"3 삽입\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"arr-0\" target=\"hashset\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e2\" value=\"1 삽입\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"arr-1\" target=\"hashset\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e3\" value=\"크기 확인\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"hashset\" target=\"cond\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e4\" value=\"아니오 (1 &lt; 2)\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e5\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"arr-1\">\n          <mxGeometry relative=\"1\" as=\"geometry\">\n            <Array as=\"points\">\n              <mxPoint x=\"96\" y=\"130\" />\n              <mxPoint x=\"200\" y=\"130\" />\n            </Array>\n          </mxGeometry>\n        </mxCell>\n        <mxCell id=\"e6\" value=\"예 (2 == 2)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"exit\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "원소 3 삽입",
        "caption": "0번 원소(3)를 고유 종류 집합에 O(1)로 삽입합니다. 현재 크기는 1입니다.",
        "activeNodeIds": [
          "arr-0",
          "hashset"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "정원 limit = 2",
          "집합 = {3}",
          "크기 = 1"
        ]
      },
      {
        "label": "루프백 (1 < 2)",
        "caption": "크기(1)가 정원(2)보다 작으므로 다음 원소(1번: 1)로 루프를 이어갑니다.",
        "activeNodeIds": [
          "hashset",
          "cond",
          "next",
          "arr-1"
        ],
        "activeEdgeIds": [
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "크기(1) < 정원(2)",
          "다음 원소 이동"
        ]
      },
      {
        "label": "원소 1 삽입",
        "caption": "1번 원소(1)를 집합에 추가해 집합 = {3, 1}, 크기 2가 됩니다.",
        "activeNodeIds": [
          "arr-1",
          "hashset"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "집합 = {3, 1}",
          "크기 = 2"
        ]
      },
      {
        "label": "조기 종료 (2 반환)",
        "caption": "고유 종류 수가 정원(2)에 도달해 나머지 [2, 3]을 보지 않고 즉시 2를 반환합니다.",
        "activeNodeIds": [
          "cond",
          "exit"
        ],
        "activeEdgeIds": [
          "e3",
          "e6"
        ],
        "warnNodeIds": [
          "arr-2"
        ],
        "stateChips": [
          "크기 == 정원 (2)",
          "조기 종료 → 2",
          "[2, 3] 스킵"
        ]
      }
    ]
  },
  "hash-ponketmon--approach-2-sort": {
    "title": "Approach 2 · 1차 개선 · 정렬 후 인접 원소 비교로 고유 개수 집계",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) / O(N) (방어적 복사 시) / O(1) (in-place))",
    "downloadHref": "/diagrams/drawio/hash-ponketmon--approach-2-sort.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-ponketmon--approach-2-sort\" name=\"정렬 후 인접 원소 비교로 고유 개수 집계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (3, 1, 2, 3)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N) (방어적 복사 …\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N) (방어적 복사 시)…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "정렬 후 인접 원소 비교로 고유 개수 집계: 배열을 정렬하면 같은 종류 번호가 연속 구간으로 모입니다. 인접 원소가 달라질 때마다 unique 카운터를 1씩 증가시켜 min(unique, N/2)를 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(N) (방어적 복사 시) / O(1) (in-place)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "정렬 후 인접 비교 대신 HashSet 삽입 + size == N/2 조기 종료로 O(N) 달성.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "점근적 열세: 이론 하한 Ω(N)보다 느린 O(N log N) (Python 3.41x 느림)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "점근적 열세: 이론 하한 Ω(N)보다 느린 O(N…"
        ]
      }
    ]
  },
  "hash-ponketmon--approach-3-hashset": {
    "title": "폰켓몬 — 고유 종류 집합(HashSet) + 조기 종료 플로우",
    "subtitle": "세로 탐색 + 루프백 분기(Draw.io) 위에서 집합 크기와 조기 종료 조건을 추적합니다.",
    "downloadHref": "/diagrams/drawio/algorithm-hash-ponketmon.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"algo-ponketmon\" name=\"HashSet Early Exit Flow\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"390\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"1. 입력 배열 (총 4마리, 선택 정원 limit = 2)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"84\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"arr-0\" value=\"0번: 3\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\">\n          <mxGeometry x=\"16\" y=\"34\" width=\"84\" height=\"36\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"arr-1\" value=\"1번: 1\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\">\n          <mxGeometry x=\"112\" y=\"34\" width=\"84\" height=\"36\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"arr-2\" value=\"2~3번: [2, 3] (스킵)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\">\n          <mxGeometry x=\"210\" y=\"34\" width=\"194\" height=\"36\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"hashset\" value=\"고유 종류 집합 (HashSet)&lt;br/&gt;중복 제거 · O(1) 삽입\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"260\" y=\"136\" width=\"200\" height=\"68\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"cond\" value=\"고유 종류 수 == 2?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"275\" y=\"246\" width=\"170\" height=\"82\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"next\" value=\"다음 원소 이동&lt;br/&gt;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"24\" y=\"258\" width=\"144\" height=\"58\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"exit\" value=\"조기 종료 (Early Exit)&lt;br/&gt;최댓값 2 즉시 반환\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"536\" y=\"256\" width=\"168\" height=\"62\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e1\" value=\"3 삽입\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"arr-0\" target=\"hashset\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e2\" value=\"1 삽입\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"arr-1\" target=\"hashset\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e3\" value=\"크기 확인\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"hashset\" target=\"cond\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e4\" value=\"아니오 (1 &lt; 2)\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e5\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"arr-1\">\n          <mxGeometry relative=\"1\" as=\"geometry\">\n            <Array as=\"points\">\n              <mxPoint x=\"96\" y=\"130\" />\n              <mxPoint x=\"200\" y=\"130\" />\n            </Array>\n          </mxGeometry>\n        </mxCell>\n        <mxCell id=\"e6\" value=\"예 (2 == 2)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"exit\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "원소 3 삽입",
        "caption": "0번 원소(3)를 고유 종류 집합에 O(1)로 삽입합니다. 현재 크기는 1입니다.",
        "activeNodeIds": [
          "arr-0",
          "hashset"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "정원 limit = 2",
          "집합 = {3}",
          "크기 = 1"
        ]
      },
      {
        "label": "루프백 (1 < 2)",
        "caption": "크기(1)가 정원(2)보다 작으므로 다음 원소(1번: 1)로 루프를 이어갑니다.",
        "activeNodeIds": [
          "hashset",
          "cond",
          "next",
          "arr-1"
        ],
        "activeEdgeIds": [
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "크기(1) < 정원(2)",
          "다음 원소 이동"
        ]
      },
      {
        "label": "원소 1 삽입",
        "caption": "1번 원소(1)를 집합에 추가해 집합 = {3, 1}, 크기 2가 됩니다.",
        "activeNodeIds": [
          "arr-1",
          "hashset"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "집합 = {3, 1}",
          "크기 = 2"
        ]
      },
      {
        "label": "조기 종료 (2 반환)",
        "caption": "고유 종류 수가 정원(2)에 도달해 나머지 [2, 3]을 보지 않고 즉시 2를 반환합니다.",
        "activeNodeIds": [
          "cond",
          "exit"
        ],
        "activeEdgeIds": [
          "e3",
          "e6"
        ],
        "warnNodeIds": [
          "arr-2"
        ],
        "stateChips": [
          "크기 == 정원 (2)",
          "조기 종료 → 2",
          "[2, 3] 스킵"
        ]
      }
    ]
  },
  "hash-unfinished-runner": {
    "title": "완주하지 못한 선수 — 해시 테이블 조회 (O(1)) 플로우",
    "subtitle": "HashMap / dict 빈도 카운팅 (O(N · L) 평균)",
    "downloadHref": "/diagrams/drawio/hash-unfinished-runner.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-unfinished-runner\" name=\"완주하지 못한 선수\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (mislav, stanko, mislav,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"해시 테이블 조회 (O(1))&lt;br/&gt;O(N · L) 평균\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;&quot;mislav&quot;\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "가산 1/4 · p = \"m…",
        "caption": "participant (가산 +1 순회) — 신규 키 \"mislav\" 삽입 → 카운트 0 → 1 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "mislav: 1"
        ]
      },
      {
        "label": "가산 2/4 · p = \"s…",
        "caption": "participant (가산 +1 순회) — 신규 키 \"stanko\" 삽입 → 카운트 0 → 1 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "mislav: 1",
          "stanko: 1"
        ]
      },
      {
        "label": "가산 3/4 · p = \"m…",
        "caption": "participant (가산 +1 순회) — 동명이인 감지 → \"mislav\" 카운트 1 → 2 (+1 누적)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "mislav: 2",
          "stanko: 1"
        ]
      },
      {
        "label": "가산 4/4 · p = \"a…",
        "caption": "participant (가산 +1 순회) — 신규 키 \"ana\" 삽입 → 참가자 배열 순회 종료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "mislav: 2",
          "stanko: 1",
          "ana: 1"
        ]
      },
      {
        "label": "감산 1/3 · c = \"s…",
        "caption": "completion (감산 -1 순회) — \"stanko\" 완주 처리 (-1) → 카운트 0 소거 완료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "mislav: 2",
          "stanko: 0",
          "ana: 1"
        ]
      },
      {
        "label": "감산 2/3 · c = \"a…",
        "caption": "completion (감산 -1 순회) — \"ana\" 완주 처리 (-1) → 카운트 0 소거 완료",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "mislav: 2",
          "stanko: 0",
          "ana: 0"
        ]
      }
    ]
  },
  "hash-unfinished-runner--approach-2-sort": {
    "title": "Approach 2 · 1차 개선 · 정렬 후 인덱스 순차 비교",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N · L) / O(1) ~ O(log N) / TimSort 버퍼)",
    "downloadHref": "/diagrams/drawio/hash-unfinished-runner--approach-2-sort.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-unfinished-runner--approach-2-sort\" name=\"정렬 후 인덱스 순차 비교\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (mislav, stanko, mis…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1) ~ O(log …\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(1) ~ O(log N)…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;&quot;mislav&quot;\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "정렬 후 인덱스 순차 비교: 두 배열을 사전순으로 정렬하면 같은 이름(동명이인 포함)이 동일한 인덱스 구간에 나란히 놓입니다. 앞에서부터 비교하다 처음 달라지는 지점의 participant[i], 모두 같다면 마지막 원소가 미완주자입니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N · L)",
          "Space: O(1) ~ O(log N) / TimSort 버퍼"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "사전순 정렬로 동명이인까지 같은 인덱스에 맞춰 첫 불일치만 검출.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N · L)로 최종 출력(\"mislav\")을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: \"mislav\"",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "원본 배열 변형: Arrays.sort / list.sort의 in-place 부수효과",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "원본 배열 변형: Arrays.sort / lis…"
        ]
      }
    ]
  },
  "hash-unfinished-runner--approach-3-hashmap": {
    "title": "Approach 3 · 최적 풀이 · HashMap / dict 빈도 카운팅",
    "subtitle": "키-값 매핑 (HashMap O(1)) (O(N · L) 평균 / O(U · L) (U ≤ N))",
    "downloadHref": "/diagrams/drawio/hash-unfinished-runner--approach-3-hashmap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-unfinished-runner--approach-3-hashmap\" name=\"HashMap / dict 빈도 카운팅\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (mislav, stanko, mis…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"빈도 · 인덱스 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(U · L) (U ≤…\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"카운트 / 매핑 테이블&lt;br/&gt;O(N · L) 평균\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"키 카운트 / 목표값 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;&quot;mislav&quot;\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "HashMap / dict 빈도 카운팅: 참가자 이름을 키로 등장 횟수를 +1 누적(merge 또는 getOrDefault)하고, 완주자 이름을 순회하며 -1 감산합니다. 최종적으로 값이 0보다 큰 유일한 키가 미완주자입니다. 모든 입력을 최소 1회는 읽어야 하는 Ω(N) 하한에 평균적으로 도달합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N · L) 평균",
          "Space: O(U · L) (U ≤ N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "참가자 +1, 완주자 −1 빈도 집계로 동명이인(2→1)까지 정확히 소거.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "키-값 매핑 (HashMap O(1))",
          "빈도 · 인덱스 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N · L) 평균로 최종 출력(\"mislav\")을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: \"mislav\"",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "추가 메모리 사용: 고유 이름 수 U에 비례하는 O(U) 공간 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "추가 메모리 사용: 고유 이름 수 U에 비례하는 …"
        ]
      }
    ]
  },
  "hash-phone-book": {
    "title": "전화번호 목록 — 해시 테이블 조회 (O(1)) 플로우",
    "subtitle": "HashSet 등록 후 1..L-1 접두어 슬라이스 탐색 (O(N · L²))",
    "downloadHref": "/diagrams/drawio/hash-phone-book.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-phone-book\" name=\"전화번호 목록\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (119, 97674…, 11955…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"해시 테이블 조회 (O(1))&lt;br/&gt;O(N · L²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;false\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기 입력 · phone_b…",
        "caption": "원본 배열 (정렬 전) — 정렬 전에는 \"119\"와 \"1195524421\"이 떨어져 있음",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "배열 길이: 3",
          "충돌 쌍: 0"
        ]
      },
      {
        "label": "사전순 정렬 · Arrays…",
        "caption": "사전순 정렬 완료 — 접두어 후보 \"119\"와 \"1195524421\"이 인덱스 0, 1로 인접 배치됨",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "정렬 원소: 3",
          "충돌 쌍: 0"
        ]
      },
      {
        "label": "인접 비교 1/2 · i=0…",
        "caption": "copy[i+1].startsWith(copy[i]) — \"1195524421\".startsWith(\"119\") == true 판별",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "접두어 길이: 3",
          "충돌 쌍: 1"
        ]
      },
      {
        "label": "접두어 충돌 확정",
        "caption": "충돌 쌍 검출 — 단 1회 인접 비교만으로 접두어 충돌 확정",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "충돌 쌍: 1",
          "잔여 비교: 1"
        ]
      },
      {
        "label": "조기 종료 · return …",
        "caption": "최종 판별 결과 (false) — 뒤쪽 원소(\"97674223\")를 더 볼 필요 없이 즉시 false 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "스킵 비교: 1",
          "결과 (false=0): 0"
        ]
      }
    ]
  },
  "hash-phone-book--approach-2-sort": {
    "title": "Approach 2 · 정렬 인접 비교 (실측 최속) · 사전순 정렬 후 인접 쌍 startsWith 비교",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N · L) / O(N) (방어적 복사 시) / O(log N))",
    "downloadHref": "/diagrams/drawio/hash-phone-book--approach-2-sort.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-phone-book--approach-2-sort\" name=\"사전순 정렬 후 인접 쌍 startsWith 비교\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 정렬 인접 비교 (실측 최속) · 입력 (119, 97674…, 11955…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N) (방어적 복사 …\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N) (방어적 복사 시)…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;false\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "사전순 정렬 후 인접 쌍 startsWith 비교: 문자열을 사전순(ASCII) 정렬하면 어떤 문자열 A가 B의 접두어일 때 A는 B보다 항상 앞에 오며, A와 B 사이에 A로 시작하지 않는 문자열이 끼어들 수 없습니다. 따라서 i와 i+1만 비교하면 충분합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N · L)",
          "Space: O(N) (방어적 복사 시) / O(log N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "사전순 정렬 시 접두어 쌍은 반드시 인접 배치되므로 (i, i+1)만 startsWith 확인.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N · L)로 최종 출력(false)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: false",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "배열 순서 변경: 불변성 유지 시 phoneBook.clone() O(N) 복사 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "배열 순서 변경: 불변성 유지 시 phoneBoo…"
        ]
      }
    ]
  },
  "hash-phone-book--approach-3-hashset": {
    "title": "Approach 3 · 해시 접두어 조회 · HashSet 등록 후 1..L-1 접두어 슬라이스 탐색",
    "subtitle": "고유 집합 (HashSet O(1)) (O(N · L²) / O(N · L))",
    "downloadHref": "/diagrams/drawio/hash-phone-book--approach-3-hashset.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-phone-book--approach-3-hashset\" name=\"HashSet 등록 후 1..L-1 접두어 슬라이스 탐색\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 해시 접두어 조회 · 입력 (119, 97674…, 11955…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"집합 삽입 · 조회\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N · L)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"고유 집합 (HashSet)&lt;br/&gt;O(N · L²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"포함 여부 / 크기 조건?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;false\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "HashSet 등록 후 1..L-1 접두어 슬라이스 탐색: 전체 전화번호를 HashSet에 넣은 뒤, 각 번호마다 길이 1부터 len-1까지의 모든 접두어 부분 문자열을 잘라 HashSet에 존재하는지 조회합니다. L ≤ 20이므로 점근적으로 O(N) 계열입니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N · L²)",
          "Space: O(N · L)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "모든 번호를 Set에 적재 후 각 번호의 길이 1..L−1 진접두어만 조회.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "고유 집합 (HashSet O(1))",
          "집합 삽입 · 조회"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N · L²)로 최종 출력(false)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: false",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "문자열 슬라이스 부하: 최대 1,900만 회 substring 할당으로 실측 속도 저하",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "문자열 슬라이스 부하: 최대 1,900만 회 su…"
        ]
      }
    ]
  },
  "hash-clothes": {
    "title": "의상 — 해시 테이블 조회 (O(1)) 플로우",
    "subtitle": "HashMap 카테고리 빈도 집계 + 곱셈 원리 (O(N) 평균)",
    "downloadHref": "/diagrams/drawio/hash-clothes.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-clothes\" name=\"의상\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (yello…, blue_…, green…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"해시 테이블 조회 (O(1))&lt;br/&gt;O(N) 평균\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;5\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "빈도 1/3 · \"headg…",
        "caption": "clothes 카테고리 빈도 집계 — 신규 카테고리 \"headgear\" 등록 → 카운트 0 → 1 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "headgear: 1"
        ]
      },
      {
        "label": "빈도 2/3 · \"eyewe…",
        "caption": "clothes 카테고리 빈도 집계 — 신규 카테고리 \"eyewear\" 등록 → 카운트 0 → 1 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "headgear: 1",
          "eyewear: 1"
        ]
      },
      {
        "label": "빈도 3/3 · \"headg…",
        "caption": "clothes 카테고리 빈도 집계 — \"headgear\" 누적 카운트 1 → 2 (+1) · 집계 완료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "headgear: 2",
          "eyewear: 1"
        ]
      },
      {
        "label": "곱셈 원리 · (2 + 1)…",
        "caption": "카테고리별 선택지 (안 입기 +1 포함) — 미착용 1가지를 더한 3 × 2 = 6가지 전체 조합 산출",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "headgear 선택지: 3",
          "eyewear 선택지: 2",
          "전체 곱: 6"
        ]
      },
      {
        "label": "공집합 제외 · 6 − 1 …",
        "caption": "최종 조합 수 확정 — 모두 미착용인 1가지를 빼고 최종 5 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "전체 곱: 6",
          "공집합 제외: 1",
          "최종 조합: 5"
        ]
      }
    ]
  },
  "hash-clothes--approach-2-sort": {
    "title": "Approach 2 · 1차 개선 · 카테고리 문자열 정렬 후 연속 구간 카운팅",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) / O(N))",
    "downloadHref": "/diagrams/drawio/hash-clothes--approach-2-sort.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-clothes--approach-2-sort\" name=\"카테고리 문자열 정렬 후 연속 구간 카운팅\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (yello…, blue_…, gre…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;5\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "카테고리 문자열 정렬 후 연속 구간 카운팅: clothes[i][1] 카테고리 문자열만 추출해 정렬한 뒤, 같은 카테고리가 연속으로 등장하는 횟수 cnt를 세어 (cnt + 1)을 누적 곱합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "정렬 대신 HashMap으로 종류별 빈도를 O(N) 단일 패스로 즉시 집계.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(5)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 5",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "대규모 확장 열세: N 증가 시 O(N log N) 정렬 비용 누적",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "대규모 확장 열세: N 증가 시 O(N log N…"
        ]
      }
    ]
  },
  "hash-clothes--approach-3-hashmap": {
    "title": "Approach 3 · 최적 풀이 · HashMap 카테고리 빈도 집계 + 곱셈 원리",
    "subtitle": "키-값 매핑 (HashMap O(1)) (O(N) 평균 / O(K) (K ≤ N, 카테고리 수))",
    "downloadHref": "/diagrams/drawio/hash-clothes--approach-3-hashmap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-clothes--approach-3-hashmap\" name=\"HashMap 카테고리 빈도 집계 + 곱셈 원리\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (yello…, blue_…, gre…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"빈도 · 인덱스 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(K) (K ≤ N, …\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"카운트 / 매핑 테이블&lt;br/&gt;O(N) 평균\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"키 카운트 / 목표값 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;5\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "HashMap 카테고리 빈도 집계 + 곱셈 원리: HashMap<String, Integer>로 종류별 빈도를 누적한 뒤, 모든 빈도에 대해 ans *= (cnt + 1)을 곱하고 마지막에 1(전부 미착용)을 빼서 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N) 평균",
          "Space: O(K) (K ≤ N, 카테고리 수)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "종류별 빈도 + 1(미착용)의 곱에서 공집합 1을 빼는 닫힌 수식을 O(N) 집계.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "키-값 매핑 (HashMap O(1))",
          "빈도 · 인덱스 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N) 평균로 최종 출력(5)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 5",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "초기 할당 비용: N ≤ 30에선 Java HashMap 버킷 생성으로 0.013 ms(정렬 0.008 ms)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "초기 할당 비용: N ≤ 30에선 Java Has…"
        ]
      }
    ]
  },
  "hash-best-album": {
    "title": "베스트앨범 — 해시 테이블 조회 (O(1)) 플로우",
    "subtitle": "HashMap 그룹핑 + 단일 패스 Top-2 슬롯 추적 (정렬 제거) (O(N + G log G))",
    "downloadHref": "/diagrams/drawio/hash-best-album.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-best-album\" name=\"베스트앨범\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (0:cla…, 1:pop…, 2:cla…,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"해시 테이블 조회 (O(1))&lt;br/&gt;O(N + G log G)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;[4, 1, 3, 0]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "수집 1/5 · i=0 (c…",
        "caption": "genres / plays 단일 패스 수집 — classic 총합 500 등록 · Top-2 = [0(500)]",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "classic: 500"
        ]
      },
      {
        "label": "수집 2/5 · i=1 (p…",
        "caption": "genres / plays 단일 패스 수집 — pop 총합 600 등록 · Top-2 = [1(600)]",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "classic: 500",
          "pop: 600"
        ]
      },
      {
        "label": "수집 3/5 · i=2 (c…",
        "caption": "genres / plays 단일 패스 수집 — classic 총합 650 · 2위 슬롯에 곡 2(150) 배치",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "classic: 650",
          "pop: 600"
        ]
      },
      {
        "label": "수집 4/5 · i=3 (c…",
        "caption": "genres / plays 단일 패스 수집 — 800 > 500 → 곡 3이 1위, 곡 0이 2위로 밀리며 곡 2 탈락",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "classic: 1450",
          "pop: 600"
        ]
      },
      {
        "label": "수집 5/5 · i=4 (p…",
        "caption": "genres / plays 단일 패스 수집 — 2500 > 600 → pop Top-2 = [4(2500), 1(600)] 갱신",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "classic: 1450",
          "pop: 3100"
        ]
      },
      {
        "label": "장르 정렬 · pop(310…",
        "caption": "장르 총합 내림차순 정렬 — 총 재생 수 3100인 pop부터 Top-2 슬롯 추출 개시",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "pop (1위 장르): 3100",
          "classic (2위 장르): 1450"
        ]
      }
    ]
  },
  "hash-best-album--approach-2-sort-all": {
    "title": "Approach 2 · 1차 개선 · HashMap 그룹핑 + 장르 내 전체 곡 다중 기준 정렬",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N + G log G) / O(N))",
    "downloadHref": "/diagrams/drawio/hash-best-album--approach-2-sort-all.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-best-album--approach-2-sort-all\" name=\"HashMap 그룹핑 + 장르 내 전체 곡 다중 기준 정렬\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (0:cla…, 1:pop…, 2:c…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[4, 1, 3, 0]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "HashMap 그룹핑 + 장르 내 전체 곡 다중 기준 정렬: HashMap에 장르별 총합과 곡 리스트(plays, index)를 모은 뒤, 장르 정렬 후 각 장르의 곡 리스트를 (재생 수 내림차순, 인덱스 오름차순)으로 정렬해 최대 2개를 꺼냅니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N + G log G)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "곡 리스트 대신 장르별 1·2위 고정 슬롯만 유지해 정렬과 N개 객체 할당 제거.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N + G log G)로 최종 출력([4, 1, 3, 0])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [4, 1, 3, 0]",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "과도한 정렬 비용: 상위 2곡만 필요한데 O(N log N) 전체 정렬 수행",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "과도한 정렬 비용: 상위 2곡만 필요한데 O(N …"
        ]
      }
    ]
  },
  "hash-best-album--approach-3-top2": {
    "title": "Approach 3 · 최적 풀이 · HashMap 그룹핑 + 단일 패스 Top-2 슬롯 추적 (정렬 제거)",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N + G log G) / O(G))",
    "downloadHref": "/diagrams/drawio/hash-best-album--approach-3-top2.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"hash-best-album--approach-3-top2\" name=\"HashMap 그룹핑 + 단일 패스 Top-2 슬롯 추적 (정렬 제거)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (0:cla…, 1:pop…, 2:c…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(G)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(G)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[4, 1, 3, 0]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "HashMap 그룹핑 + 단일 패스 Top-2 슬롯 추적 (정렬 제거): 각 장르에 대해 모든 곡을 저장하지 않고 `int[4] { id1, play1, id2, play2 }` 고정 슬롯만 유지합니다. 0→N-1 순회 중 `p > play1`이면 기존 1등을 2등으로 밀고 갱신하며, `p > play2`이면 2등만 갱신합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N + G log G)",
          "Space: O(G)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "인덱스 순회 + 엄격 부등호(p > best)로 동점 규칙까지 만족하는 int[4] Top-2 슬롯 유지.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N + G log G)로 최종 출력([4, 1, 3, 0])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [4, 1, 3, 0]",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "K 고정 한계: 수록 곡 수 K가 커지면 고정 변수 대신 크기 K 최소 힙 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "K 고정 한계: 수록 곡 수 K가 커지면 고정 변…"
        ]
      }
    ]
  },
  "sq-hate-same-number": {
    "title": "같은 숫자는 싫어 — 스택 · 큐 버퍼 (FIFO/LIFO) 플로우",
    "subtitle": "원시 배열(int[]) + prev 상태 변수 (무박싱) (O(N))",
    "downloadHref": "/diagrams/drawio/sq-hate-same-number.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-hate-same-number\" name=\"같은 숫자는 싫어\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 1, 3, 3)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 버퍼 (FIFO/LIFO)&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;[1, 3, 0, 1]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "스캔 1/7 · i=0 x=…",
        "caption": "arr = [1, 1, 3, 3, 0, 1, 1] (prev = -1 시작) — 1 != prev(-1) → 결과에 1 추가 후 prev = 1 갱신",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "prev: 1",
          "out len: 1"
        ]
      },
      {
        "label": "스캔 2/7 · i=1 x=…",
        "caption": "arr = [1, 1, 3, 3, 0, 1, 1] — x(1) == prev(1) → 연속 중복이므로 건너뜀",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "prev: 1",
          "out len: 1"
        ]
      },
      {
        "label": "스캔 3/7 · i=2 x=…",
        "caption": "arr = [1, 1, 3, 3, 0, 1, 1] — 3 != prev(1) → 결과 [1, 3] 추가, prev = 3",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "prev: 3",
          "out len: 2"
        ]
      },
      {
        "label": "스캔 4/7 · i=3 x=…",
        "caption": "arr = [1, 1, 3, 3, 0, 1, 1] — x(3) == prev(3) → 연속 중복이므로 건너뜀",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "prev: 3",
          "out len: 2"
        ]
      },
      {
        "label": "스캔 5/7 · i=4 x=…",
        "caption": "arr = [1, 1, 3, 3, 0, 1, 1] — 0 != prev(3) → 결과 [1, 3, 0] 추가, prev = 0",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "prev: 0",
          "out len: 3"
        ]
      },
      {
        "label": "스캔 6/7 · i=5 x=…",
        "caption": "arr = [1, 1, 3, 3, 0, 1, 1] — 1 != prev(0) → 비연속 1이므로 결과 [1, 3, 0, 1]에 유지",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "prev: 1",
          "out len: 4"
        ]
      }
    ]
  },
  "sq-hate-same-number--approach-2-stack-deque": {
    "title": "Approach 2 · 1차 개선 · Stack / ArrayDeque top 비교 방식",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/sq-hate-same-number--approach-2-stack-deque.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-hate-same-number--approach-2-stack-deque\" name=\"Stack / ArrayDeque top 비교 방식\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (1, 1, 3, 3)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[1, 3, 0, 1]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Stack / ArrayDeque top 비교 방식: 스택이 비어 있거나 stack.peek() != x일 때만 push해 연속 중복을 제거합니다. 스택 자료구조의 직전 원소 비교 특성을 그대로 보여줍니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "스택 top(peek)과 현재 원소가 다를 때만 push해 연속 중복 차단.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력([1, 3, 0, 1])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [1, 3, 0, 1]",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "박싱 비용: Java Integer 100만 개 생성으로 23.14 ms 및 GC 지터 발생",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "박싱 비용: Java Integer 100만 개 …"
        ]
      }
    ]
  },
  "sq-hate-same-number--approach-3-primitive": {
    "title": "Approach 3 · 최적 풀이 · 원시 배열(int[]) + prev 상태 변수 (무박싱)",
    "subtitle": "스택 · 큐 버퍼 (FIFO/LIFO) (O(N) / O(1) 보조 공간 (출력 배열 제외))",
    "downloadHref": "/diagrams/drawio/sq-hate-same-number--approach-3-primitive.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-hate-same-number--approach-3-primitive\" name=\"원시 배열(int[]) + prev 상태 변수 (무박싱)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (1, 1, 3, 3)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1) 보조 공간 (출…\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 버퍼 (FIFO/LIFO)&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[1, 3, 0, 1]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "원시 배열(int[]) + prev 상태 변수 (무박싱): 1차 패스로 결과 길이 count만 계산하고, 2차 패스로 정확히 크기 count의 int[]에 채웁니다(또는 Python에서는 prev 변수 비교로 list[-1] 인덱스 참조를 제거). Java 실측상 6.37배 빠릅니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(1) 보조 공간 (출력 배열 제외)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "0~9 범위 밖 prev=-1로 1패스 크기 측정 후 정확한 int[count] 1회 할당.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 · 큐 버퍼 (FIFO/LIFO)",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력([1, 3, 0, 1])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [1, 3, 0, 1]",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "2회 순회: 스트림 입력에는 1-pass emit 방식으로 전환 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "2회 순회: 스트림 입력에는 1-pass emit…"
        ]
      }
    ]
  },
  "sq-feature-development": {
    "title": "기능개발 — 스택 · 큐 버퍼 (FIFO/LIFO) 플로우",
    "subtitle": "큐 할당 없는 단일 패스 기준일(lead) 집계 (O(N))",
    "downloadHref": "/diagrams/drawio/sq-feature-development.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-feature-development\" name=\"기능개발\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (93 (+…, 30 (+…, 55 (+…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 버퍼 (FIFO/LIFO)&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;[2, 1]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "소요일 올림 계산 · (10…",
        "caption": "기능별 완료 소요일 [7, 3, 9] — 부동소수점 없이 정수 올림으로 각 기능의 완료 소요일 [7, 3, 9] 산출",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "day[0]: 7",
          "day[1]: 3",
          "day[2]: 9"
        ]
      },
      {
        "label": "기능 0 (day=7) · …",
        "caption": "소요일 [7, 3, 9] (기준일 lead 추적) — 첫 기능이므로 기준일 lead = 7, 현재 배치 cnt = 1 초기화",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "lead: 7",
          "cnt: 1"
        ]
      },
      {
        "label": "기능 1 (day=3 ≤ 7…",
        "caption": "소요일 [7, 3, 9] (3 ≤ lead 7) — 3일째 완료되나 선행 기능(7일)을 기다려 같은 배치 cnt 1 → 2 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "lead: 7",
          "cnt: 2"
        ]
      },
      {
        "label": "기능 2 (day=9 > 7…",
        "caption": "소요일 [7, 3, 9] (9 > lead 7 → 새 배치) — day(9) > lead(7)이므로 이전 배치 2개 확정 후 lead=9, cnt=1 시작",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "res[0] 확정: 2",
          "새 lead: 9",
          "cnt 리셋: 1"
        ]
      },
      {
        "label": "루프 종료 flush · 최…",
        "caption": "배포 배치 결과 [2, 1] — 루프 종료 후 남은 cnt(1)를 flush하여 최종 [2, 1] 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "res[0]: 2",
          "res[1] (flush): 1"
        ]
      }
    ]
  },
  "sq-feature-development--approach-2-queue": {
    "title": "Approach 2 · 1차 개선 · 완료 소요일 계산 후 Queue 배치 집계",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/sq-feature-development--approach-2-queue.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-feature-development--approach-2-queue\" name=\"완료 소요일 계산 후 Queue 배치 집계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (93 (+…, 30 (+…, 55 …)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[2, 1]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "완료 소요일 계산 후 Queue 배치 집계: 각 기능의 완료 일수 `(100 - p + s - 1) / s`를 Queue에 순서대로 넣고, 큐에서 front `lead`를 꺼낸 뒤 `q.peek() <= lead`인 동안 연속으로 poll하며 카운트를 세어 배치 크기를 확정합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "정수 올림 나눗셈으로 일수를 구해 Queue에 넣고 lead 이하를 묶어 poll.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력([2, 1])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [2, 1]",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "박싱 오버헤드: Queue 및 Integer 할당 비용(Java 0.0256 ms)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "박싱 오버헤드: Queue 및 Integer 할당…"
        ]
      }
    ]
  },
  "sq-feature-development--approach-3-single-pass": {
    "title": "Approach 3 · 최적 풀이 · 큐 할당 없는 단일 패스 기준일(lead) 집계",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N) / O(1) 보조 공간 (출력 버퍼 제외))",
    "downloadHref": "/diagrams/drawio/sq-feature-development--approach-3-single-pass.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-feature-development--approach-3-single-pass\" name=\"큐 할당 없는 단일 패스 기준일(lead) 집계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (93 (+…, 30 (+…, 55 …)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1) 보조 공간 (출…\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[2, 1]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "큐 할당 없는 단일 패스 기준일(lead) 집계: 완료 일수를 큐에 쌓을 필요 없이, 순회하면서 현재 배포 그룹의 기준일 `lead`보다 작거나 같으면 `cnt++`, 더 큰 완료일이 나오면 이전 `cnt`를 확정하고 새 그룹을 시작합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(1) 보조 공간 (출력 버퍼 제외)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "Queue 적재 없이 lead와 cnt 변수 2개만으로 단일 패스 배치 집계.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력([2, 1])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [2, 1]",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "종료 경계 주의: 루프 종료 후 마지막 배치 cnt flush 누락 유의",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "종료 경계 주의: 루프 종료 후 마지막 배치 cn…"
        ]
      }
    ]
  },
  "sq-correct-parentheses": {
    "title": "올바른 괄호 — 스택 · 큐 버퍼 (FIFO/LIFO) 플로우",
    "subtitle": "단일 정수 밸런스 카운터 (O(1) 공간) (O(N))",
    "downloadHref": "/diagrams/drawio/sq-correct-parentheses.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-correct-parentheses\" name=\"올바른 괄호\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 ((, ), (, ))\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 버퍼 (FIFO/LIFO)&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;true\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "사전 검사 · len = 4…",
        "caption": "s = \"()()\" (balance = 0 초기화) — 길이 4가 짝수이므로 O(1) 홀수 거절을 통과하고 스캔 시작",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "length: 4",
          "balance: 0"
        ]
      },
      {
        "label": "스캔 1/4 · i=0 '('",
        "caption": "s = \"()()\" (현재 위치 i=0) — 여는 괄호 '(' → balance 0 → 1 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "balance: 1"
        ]
      },
      {
        "label": "스캔 2/4 · i=1 ')'",
        "caption": "s = \"()()\" (현재 위치 i=1) — balance(1) > 0 확인 후 닫힘 ')' → balance 1 → 0 (첫 쌍 완료)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "balance: 0"
        ]
      },
      {
        "label": "스캔 3/4 · i=2 '('",
        "caption": "s = \"()()\" (현재 위치 i=2) — 여는 괄호 '(' → balance 0 → 1 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "balance: 1"
        ]
      },
      {
        "label": "스캔 4/4 · i=3 ')…",
        "caption": "s = \"()()\" (최종 balance == 0 검증) — 마지막 ')' 소거 후 balance == 0 확인 → true 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "balance: 0"
        ]
      }
    ]
  },
  "sq-correct-parentheses--approach-2-stack": {
    "title": "Approach 2 · 1차 개선 · ArrayDeque<Character> 스택 매칭",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/sq-correct-parentheses--approach-2-stack.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-correct-parentheses--approach-2-stack\" name=\"ArrayDeque&lt;Character&gt; 스택 매칭\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 ((, ), (, ))\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;true\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "ArrayDeque<Character> 스택 매칭: '('를 만나면 스택에 push, ')'를 만나면 스택이 비어 있을 때 false, 아니면 pop합니다. 루프 종료 후 스택이 비어 있는지 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "'(' push / ')' pop으로 LIFO 짝 매칭 및 빈 스택 즉시 false.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(true)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: true",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "박싱 오버헤드: Java Character 박싱 + O(N) 힙 메모리(0.523 ms)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "박싱 오버헤드: Java Character 박싱 …"
        ]
      }
    ]
  },
  "sq-correct-parentheses--approach-3-counter": {
    "title": "Approach 3 · 최적 풀이 · 단일 정수 밸런스 카운터 (O(1) 공간)",
    "subtitle": "스택 · 큐 버퍼 (FIFO/LIFO) (O(N) / O(1))",
    "downloadHref": "/diagrams/drawio/sq-correct-parentheses--approach-3-counter.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-correct-parentheses--approach-3-counter\" name=\"단일 정수 밸런스 카운터 (O(1) 공간)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 ((, ), (, ))\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 버퍼 (FIFO/LIFO)&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;true\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "단일 정수 밸런스 카운터 (O(1) 공간): 정수 `balance = 0`을 두고 `'('`면 `+1`, `')'`면 `-1`(0이면 즉시 false)을 수행합니다. 종료 시 `balance == 0`을 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "단일 '('만 쌓이므로 스택 내용물 대신 크기(balance)만 정수로 추적.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 · 큐 버퍼 (FIFO/LIFO)",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(true)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: true",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "단일 괄호 전용: 다중 괄호('([)]') 교차 검증에는 스택 필수",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "단일 괄호 전용: 다중 괄호('([)]') 교차 …"
        ]
      }
    ]
  },
  "sq-process": {
    "title": "프로세스 — 스택 · 큐 버퍼 (FIFO/LIFO) 플로우",
    "subtitle": "중요도 빈도 배열 counts[10] + curMax 포인터 (O(N²) 최악 원형 회전 / O(1) 최댓값 판별)",
    "downloadHref": "/diagrams/drawio/sq-process.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-process\" name=\"프로세스\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (2 (id…, 1 (id…, 3 (id…,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 버퍼 (FIFO/LIFO)&lt;br/&gt;O(N²) 최악 원형 회전 / O(1) 최댓값 판별\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · counts[10…",
        "caption": "대기 큐 [(2,0), (1,1), (3,2), (2,3)] (target=2) — 중요도 빈도 집계 후 최고 중요도 curMax = 3 설정",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "curMax: 3",
          "counts[3]: 1",
          "counts[2]: 2"
        ]
      },
      {
        "label": "회전 1 · poll (2,…",
        "caption": "대기 큐 회전 후 [(1,1), (3,2), (2,3), (2,0)] — 2 < curMax(3)이므로 실행 불가 → (2,0)을 큐 맨 뒤로 이동",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "curMax: 3",
          "order: 0"
        ]
      },
      {
        "label": "회전 2 · poll (1,…",
        "caption": "대기 큐 회전 후 [(3,2), (2,3), (2,0), (1,1)] — 1 < curMax(3)이므로 실행 불가 → (1,1)을 큐 맨 뒤로 이동",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "curMax: 3",
          "order: 0"
        ]
      },
      {
        "label": "실행 · poll (3,2)…",
        "caption": "맨 앞 (3,2) 실행 처리 — 현재 최고 중요도 3과 일치 → 1번째로 실행 확정 (order = 1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "curMax: 3",
          "counts[3]: 0",
          "order: 1"
        ]
      },
      {
        "label": "목표 확인 · idx(2) …",
        "caption": "실행 확정 결과 (order = 1) — 목표 프로세스(idx=2)가 실행되었으므로 즉시 1 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "return order: 1"
        ]
      }
    ]
  },
  "sq-process--approach-2-heap": {
    "title": "Approach 2 · 1차 개선 · 최대 힙(PriorityQueue)으로 현재 최고 중요도 추적",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N + 큐 회전 비용) / O(N))",
    "downloadHref": "/diagrams/drawio/sq-process--approach-2-heap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-process--approach-2-heap\" name=\"최대 힙(PriorityQueue)으로 현재 최고 중요도 추적\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (2 (id…, 1 (id…, 3 (…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "최대 힙(PriorityQueue)으로 현재 최고 중요도 추적: 중요도들을 최대 힙(또는 내림차순 정렬 배열)에 따로 관리해 현재 남은 프로세스 중 최고 중요도를 O(1)에 확인하고, 실행될 때만 힙에서 pop합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N + 큐 회전 비용)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "최대 힙 top으로 현재 최고 중요도를 O(1) 확인하고 실행 시에만 pop.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N + 큐 회전 비용)로 최종 출력(1)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 1",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "불필요한 로그 비용: 1~9 제한에선 counts[10]보다 1.42x 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "불필요한 로그 비용: 1~9 제한에선 counts…"
        ]
      }
    ]
  },
  "sq-process--approach-3-counts": {
    "title": "Approach 3 · 최적 풀이 · 중요도 빈도 배열 counts[10] + curMax 포인터",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N²) 최악 원형 회전 / O(1) 최댓값 판별 / O(N) (큐))",
    "downloadHref": "/diagrams/drawio/sq-process--approach-3-counts.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-process--approach-3-counts\" name=\"중요도 빈도 배열 counts[10] + curMax 포인터\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (2 (id…, 1 (id…, 3 (…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N) (큐)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N²) 최악 원형 회전 …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "중요도 빈도 배열 counts[10] + curMax 포인터: 중요도별 개수 `counts[1..9]`를 미리 세고 `curMax`를 가장 높은 비어있지 않은 중요도로 둡니다. 큐의 front가 `curMax`보다 작으면 즉시 재삽입하고, 같으면 실행 후 `counts[curMax]--`하여 0이 되었을 때만 `curMax`를 내립니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N²) 최악 원형 회전 / O(1) 최댓값 판별",
          "Space: O(N) (큐)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "int[10] 빈도 배열과 curMax 포인터로 힙 없이 O(1) 최댓값 판별.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N²) 최악 원형 회전 / O(1) 최댓값 판별로 최종 출력(1)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 1",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "대규모 회전: N=100,000 확장 시 버킷 커서 점프로 회전 제거 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "대규모 회전: N=100,000 확장 시 버킷 커…"
        ]
      }
    ]
  },
  "sq-bridge-truck": {
    "title": "다리를 지나는 트럭 — 스택 · 큐 버퍼 (FIFO/LIFO) 플로우",
    "subtitle": "(무게, 퇴장 시각) 큐 + 이벤트 시간 점프 (O(N))",
    "downloadHref": "/diagrams/drawio/sq-bridge-truck.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-bridge-truck\" name=\"다리를 지나는 트럭\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (7, 4, 5, 6)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 버퍼 (FIFO/LIFO)&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;8\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "t = 1 · 트럭 7 진입…",
        "caption": "truck_weights [7, 4, 5, 6] (L=2, W=10) — t=1에 트럭 7 진입 (0 + 7 ≤ 10), 3초에 퇴장 예정",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "timeSec: 1",
          "curWeight: 7",
          "7 exitTime: 3"
        ]
      },
      {
        "label": "t = 3 점프 · 7 퇴장…",
        "caption": "truck_weights (7+4=11 > 10 → 3초 점프) — t=2에 하중 초과 → 7의 exitTime=3으로 점프해 7 하차 및 4 진입",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "timeSec (점프): 3",
          "curWeight: 4",
          "4 exitTime: 5"
        ]
      },
      {
        "label": "t = 4 · 트럭 5 동시…",
        "caption": "truck_weights (4+5=9 ≤ 10 동시 탑승) — t=4에 4가 아직 다리 위(exit=5)이지만 4+5 ≤ 10이므로 5 진입",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "timeSec: 4",
          "curWeight: 9",
          "4 exitTime: 5"
        ]
      },
      {
        "label": "t = 5 · 4 퇴장 후에…",
        "caption": "truck_weights (4 퇴장, 6 대기) — t=5에 4는 퇴장했으나 curW(5)+6=11 > 10이라 5의 exitTime 대기",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "timeSec: 5",
          "curWeight (4 하차): 5",
          "5 exitTime: 6"
        ]
      },
      {
        "label": "t = 6 점프 · 5 퇴장…",
        "caption": "truck_weights (마지막 트럭 6 진입) — 5의 exitTime=6으로 점프해 5 하차 후 마지막 트럭 6 진입 (exit=8)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "timeSec (점프): 6",
          "curWeight: 6",
          "6 exitTime: 8"
        ]
      },
      {
        "label": "종료 · 마지막 트럭 exi…",
        "caption": "모든 트럭 횡단 완료 (8초) — 빈 틱 없이 N=4회 순회만으로 최종 경과 시간 8초 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "lastExit: 8",
          "curWeight: 0"
        ]
      }
    ]
  },
  "sq-bridge-truck--approach-2-tick-queue": {
    "title": "Approach 2 · 1차 개선 · 고정 길이 L 큐 + curWeight 증분 관리 (1초 틱 시뮬레이션)",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N · L) / O(L))",
    "downloadHref": "/diagrams/drawio/sq-bridge-truck--approach-2-tick-queue.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-bridge-truck--approach-2-tick-queue\" name=\"고정 길이 L 큐 + curWeight 증분 관리 (1초 틱 시뮬레이션)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (7, 4, 5, 6)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(L)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N · L)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;8\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "고정 길이 L 큐 + curWeight 증분 관리 (1초 틱 시뮬레이션): `curWeight` 변수를 유지해 poll할 때 빼고 offer할 때 더함으로써 매 틱 비용을 O(1)로 줄였습니다. 단, 여전히 무게 초과 구간마다 1초씩 0을 넣으며 N×L회 반복합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N · L)",
          "Space: O(L)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "curWeight 증분 합산으로 매 틱 비용을 O(1)로 단축.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N · L)로 최종 출력(8)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 8",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "최악 루프 폭발: N·L=10⁸ 틱 반복(500×500 Python 241x, Java 4.3x 느림)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "최악 루프 폭발: N·L=10⁸ 틱 반복(500×…"
        ]
      }
    ]
  },
  "sq-bridge-truck--approach-3-event-jump": {
    "title": "Approach 3 · 최적 풀이 · (무게, 퇴장 시각) 큐 + 이벤트 시간 점프",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N) / O(min(N, L)))",
    "downloadHref": "/diagrams/drawio/sq-bridge-truck--approach-3-event-jump.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-bridge-truck--approach-3-event-jump\" name=\"(무게, 퇴장 시각) 큐 + 이벤트 시간 점프\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (7, 4, 5, 6)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(min(N, L))\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;8\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "(무게, 퇴장 시각) 큐 + 이벤트 시간 점프: 큐에 0을 채우지 않고 실제 진입한 트럭의 `(무게, exitTime)`만 저장합니다. 각 트럭을 진입시킬 때 `timeSec++` 후 `exitTime <= timeSec`인 트럭을 내보내고, 여전히 무게가 초과되면 큐의 맨 앞 트럭의 `exitTime`으로 `timeSec`을 바로 점프합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(min(N, L))"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "(무게, exitTime)만 큐에 담아 진입 불가 시 front.exitTime으로 즉시 점프.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(8)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 8",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "경계 주의: timeSec++와 exitTime 퇴장 조건의 +1/-1 오프바이원 검증 필수",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "경계 주의: timeSec++와 exitTime …"
        ]
      }
    ]
  },
  "sq-stock-price": {
    "title": "주식가격 — 스택 · 큐 버퍼 (FIFO/LIFO) 플로우",
    "subtitle": "원시 int[] 배열 기반 단조 증가 스택 (무박싱) (O(N))",
    "downloadHref": "/diagrams/drawio/sq-stock-price.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-stock-price\" name=\"주식가격\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1 (i=…, 2 (i=…, 3 (i=…,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 버퍼 (FIFO/LIFO)&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;[4, 3, 1, 1, 0]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "i = 0 (p=1) · 스…",
        "caption": "prices = [1, 2, 3, 2, 3] (단조 증가 스택) — 스택이 비어 있으므로 인덱스 0(가격 1) push",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "stack top (idx 0): 1"
        ]
      },
      {
        "label": "i = 1 (p=2) · 단…",
        "caption": "prices = [1, 2, 3, 2, 3] — prices[0](1) ≤ 2 이므로 하락 아님 → 인덱스 1 push",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "idx 0 (p=1): 1",
          "stack top (idx 1): 2"
        ]
      },
      {
        "label": "i = 2 (p=3) · 단…",
        "caption": "prices = [1, 2, 3, 2, 3] — prices[1](2) ≤ 3 이므로 단조 비내림 유지 → 인덱스 2 push",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "idx 0 (p=1): 1",
          "idx 1 (p=2): 2",
          "stack top (idx 2): 3"
        ]
      },
      {
        "label": "i = 3 (p=2) · 하…",
        "caption": "prices = [1, 2, 3, 2, 3] (3 > 2 하락 확정) — prices[2](3) > 2 → pop(2), ans[2]=3-2=1 확정. 동점 idx 1(2)은 유지 후 push(3)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "ans[2] (3→2): 1",
          "stack top (idx 3): 2"
        ]
      },
      {
        "label": "i = 4 (p=3) · 순…",
        "caption": "prices = [1, 2, 3, 2, 3] — prices[3](2) ≤ 3 → push(4), 잔여 스택 [0, 1, 3, 4]로 순회 완료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "stack 잔여 수: 4",
          "ans[2]: 1"
        ]
      },
      {
        "label": "잔여 스택 정산 · last…",
        "caption": "최종 결과 ans = [4, 3, 1, 1, 0] — 잔여 인덱스 (N-1)-idx 정산 완료 → [4, 3, 1, 1, 0] 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "ans[0] (4-0): 4",
          "ans[1] (4-1): 3",
          "ans[3] (4-3): 1"
        ]
      }
    ]
  },
  "sq-stock-price--approach-2-deque-stack": {
    "title": "Approach 2 · 1차 개선 · ArrayDeque<Integer> 단조 증가 스택",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/sq-stock-price--approach-2-deque-stack.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-stock-price--approach-2-deque-stack\" name=\"ArrayDeque&lt;Integer&gt; 단조 증가 스택\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (1 (i=…, 2 (i=…, 3 (…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[4, 3, 1, 1, 0]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "ArrayDeque<Integer> 단조 증가 스택: 아직 가격이 떨어지지 않은 시점의 인덱스를 `ArrayDeque<Integer>`에 보관합니다. `prices[stack.peek()] > prices[i]`인 동안 pop하여 `ans[idx] = i - idx`를 확정합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "prices[top] > prices[i]일 때만 pop해 경과 시간 i − idx를 즉시 확정.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력([4, 3, 1, 1, 0])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [4, 3, 1, 1, 0]",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "Java 박싱: ArrayDeque<Integer> 오토박싱 비용으로 2.69 ms 소요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "Java 박싱: ArrayDeque<Integer…"
        ]
      }
    ]
  },
  "sq-stock-price--approach-3-primitive-stack": {
    "title": "Approach 3 · 최적 풀이 · 원시 int[] 배열 기반 단조 증가 스택 (무박싱)",
    "subtitle": "우선순위 큐 (Heap) (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/sq-stock-price--approach-3-primitive-stack.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sq-stock-price--approach-3-primitive-stack\" name=\"원시 int[] 배열 기반 단조 증가 스택 (무박싱)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (1 (i=…, 2 (i=…, 3 (…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 재정렬\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최소/최대 힙 유지&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top(Peek) 기준 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[4, 3, 1, 1, 0]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "원시 int[] 배열 기반 단조 증가 스택 (무박싱): 크기 N짜리 고정 원시 배열 `int[] stack = new int[n]`과 `top = 0` 포인터로 스택을 직접 구현합니다. 스택 오버플로 위험도 없고(최대 N개만 push), 힙 객체 박싱이 0건입니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "크기 N 원시 int[] + top 포인터로 힙 객체 박싱과 리사이징 완전 제거.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "우선순위 큐 (Heap)",
          "Push / Pop 재정렬"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력([4, 3, 1, 1, 0])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [4, 3, 1, 1, 0]",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "고정 크기 전제: 최대 푸시 횟수가 N 이하인 문제에서만 안전",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "고정 크기 전제: 최대 푸시 횟수가 N 이하인 문…"
        ]
      }
    ]
  },
  "heap-more-spicy": {
    "title": "더 맵게 — 우선순위 큐 (최소/최대 힙) 플로우",
    "subtitle": "초기 정렬 + 단조성 2-Queue 병합 (O(N log N) (정렬 1회 + O(N) 병합))",
    "downloadHref": "/diagrams/drawio/heap-more-spicy.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"heap-more-spicy\" name=\"더 맵게\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 2, 3, 9)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"우선순위 큐 (최소/최대 힙)&lt;br/&gt;O(N log N) (정렬 1회 + O(N) 병합)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · min-heap …",
        "caption": "scoville = [1, 2, 3, 9, 10, 12] — heapify 후 최솟값 peek(1) < 7 이므로 혼합 루프 진입",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "peek: 1",
          "K: 7",
          "mixes: 0"
        ]
      },
      {
        "label": "1회차 추출 · 1, 2 p…",
        "caption": "최소 두 원소 추출 (size ≥ 2) — 가장 작은 1과 2를 pop해 새 스코빌 1 + 2×2 = 5 계산",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "a (min1): 1",
          "b (min2): 2",
          "heap size: 4"
        ]
      },
      {
        "label": "1회차 삽입 · 5 push…",
        "caption": "최소 힙 재정렬 ([3, 5, 10, 9, 12]) — 5 삽입 후 최솟값 peek(3) < 7 이므로 2회차 진행",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "신규 스코빌: 5",
          "peek: 3",
          "mixes: 1"
        ]
      },
      {
        "label": "2회차 추출 · 3, 5 p…",
        "caption": "최소 두 원소 추출 (size ≥ 2) — 두 번째 최소 쌍 3, 5 pop → 3 + 2×5 = 13 계산",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "a (min1): 3",
          "b (min2): 5",
          "heap size: 3"
        ]
      },
      {
        "label": "2회차 삽입 · 13 pus…",
        "caption": "최소 힙 재정렬 ([9, 12, 10, 13]) — 13 삽입 후 새 최솟값 peek(9) ≥ 7 달성",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "신규 스코빌: 13",
          "peek: 9",
          "mixes: 2"
        ]
      },
      {
        "label": "종료 · peek(9) ≥ …",
        "caption": "목표 달성 완료 (mixes = 2) — 모든 원소가 7 이상이므로 루프를 종료하고 2 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "최종 peek: 9",
          "총 혼합 횟수: 2"
        ]
      }
    ]
  },
  "heap-more-spicy--approach-2-min-heap": {
    "title": "Approach 2 · 1차 개선 (표준 최적) · 최소 힙(PriorityQueue / heapq) + long 방어",
    "subtitle": "우선순위 큐 (Heap) (O(N log N) / O(N))",
    "downloadHref": "/diagrams/drawio/heap-more-spicy--approach-2-min-heap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"heap-more-spicy--approach-2-min-heap\" name=\"최소 힙(PriorityQueue / heapq) + long 방어\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 (표준 최적) · 입력 (1, 2, 3, 9)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 재정렬\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최소/최대 힙 유지&lt;br/&gt;O(N log N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top(Peek) 기준 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "최소 힙(PriorityQueue / heapq) + long 방어: 모든 원소를 최소 힙에 넣은 뒤, 최솟값(peek)이 K 미만인 동안 2개를 꺼내 a + 2*b를 재삽입합니다. Java에서는 32비트 오버플로를 막기 위해 PriorityQueue<Long>을 사용합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "표준 최소 힙으로 O(N log N) 보장 후, 음이 아닌 수 단조성을 활용해 2-Queue로 가속 가능.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "우선순위 큐 (Heap)",
          "Push / Pop 재정렬"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "박싱·캐시 열세: 200k 기준 Java PriorityQueue<Long> 170.97ms (2-Queue 대비 24.08x)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "박싱·캐시 열세: 200k 기준 Java Prio…"
        ]
      }
    ]
  },
  "heap-more-spicy--approach-3-two-queue": {
    "title": "Approach 3 · 심화 최적 · 초기 정렬 + 단조성 2-Queue 병합",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) (정렬 1회 + O(N) 병합) / O(N))",
    "downloadHref": "/diagrams/drawio/heap-more-spicy--approach-3-two-queue.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"heap-more-spicy--approach-3-two-queue\" name=\"초기 정렬 + 단조성 2-Queue 병합\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 심화 최적 · 입력 (1, 2, 3, 9)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "초기 정렬 + 단조성 2-Queue 병합: 원소가 모두 0 이상이면, 매 스텝 꺼내는 두 최솟값 (a₁ ≤ b₁)과 다음 스텝의 (a₂ ≤ b₂) 사이에 a₁ ≤ a₂, b₁ ≤ b₂가 항상 성립하므로 새로 생성되는 값 a + 2b 역시 단조 비감소 수열이 됩니다. 따라서 초기 1회 정렬 후 원배열 큐와 혼합결과 큐 두 개의 앞단만 비교해 O(1)로 추출·삽입할 수 있습니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N) (정렬 1회 + O(N) 병합)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "1회 정렬 후 원본 큐·혼합 큐 두 head만 O(1) 비교해 힙 재정렬과 박싱 제거.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N) (정렬 1회 + O(N) 병합)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "비음수 전제 필수: 음수 스코빌이 허용되면 단조성이 깨져 최소 힙 필수",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "비음수 전제 필수: 음수 스코빌이 허용되면 단조성…"
        ]
      }
    ]
  },
  "heap-disk-controller": {
    "title": "디스크 컨트롤러 — 우선순위 큐 (최소/최대 힙) 플로우",
    "subtitle": "요청 시각 정렬 + 3단 우선순위 최소 힙 (O(N log N))",
    "downloadHref": "/diagrams/drawio/heap-disk-controller.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"heap-disk-controller\" name=\"디스크 컨트롤러\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (0:(0,…, 1:(1,…, 2:(3,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"우선순위 큐 (최소/최대 힙)&lt;br/&gt;O(N log N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;8\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · 요청 시각 정렬",
        "caption": "jobs (req, dur, id) 정렬 — 원래 작업 번호를 보존해 (req, dur, id) 오름차순 정렬 완료",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "now: 0",
          "heap size: 0",
          "total: 0"
        ]
      },
      {
        "label": "t=0 투입 · 0번(0,3…",
        "caption": "대기 힙 상태 (t = 0) — req ≤ 0 조건을 만족하는 0번 작업만 최소 힙에 투입",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "now: 0",
          "heap size: 1",
          "total: 0"
        ]
      },
      {
        "label": "0번 실행 완료 · 0~3 …",
        "caption": "0번 처리 완료 (t = 3) — 0번 pop → now = 3, 반환 시간 (3 − 0) = 3 누적",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "now: 3",
          "heap size: 0",
          "total: 3"
        ]
      },
      {
        "label": "t=3 투입 · 1번(1,9…",
        "caption": "대기 힙 우선순위 비교 (t = 3) — 소요시간 5인 2번이 9인 1번보다 힙 루트로 상승",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "now: 3",
          "heap size: 2",
          "루트 소요(2번): 5"
        ]
      },
      {
        "label": "2번 실행 완료 · 3~8 …",
        "caption": "2번 처리 완료 (t = 8) — 2번 pop → now = 8, 반환 시간 (8 − 3) = 5 누적 (total = 8)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "now: 8",
          "heap size: 1",
          "total: 8"
        ]
      },
      {
        "label": "1번 완료 · 8~17 (반…",
        "caption": "전체 완료 (24 / 3 = 8) — 1번 pop → 반환 16 누적(total = 24), 정수 나눗셈 24 / 3 = 8 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "now: 17",
          "total: 24",
          "평균 반환: 8"
        ]
      }
    ]
  },
  "heap-disk-controller--approach-2-linear-scan": {
    "title": "Approach 2 · 1차 개선 · 완료 시점 이벤트 점프 + 대기 작업 선형 스캔",
    "subtitle": "우선순위 큐 (최소/최대 힙) (O(N²) / O(N))",
    "downloadHref": "/diagrams/drawio/heap-disk-controller--approach-2-linear-scan.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"heap-disk-controller--approach-2-linear-scan\" name=\"완료 시점 이벤트 점프 + 대기 작업 선형 스캔\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (0:(0,…, 1:(1,…, 2:(…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"우선순위 큐 (최소/최대 힙)&lt;br/&gt;O(N²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;8\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "완료 시점 이벤트 점프 + 대기 작업 선형 스캔: 시간을 작업 완료 시점이나 다음 요청 시각으로 점프하되, 대기 중인 작업 중 최고 우선순위를 매번 전체 배열 스캔으로 찾습니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N²)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "대기 작업 선형 스캔을 요청 시각 정렬 + 최소 힙 추출로 대체.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "우선순위 큐 (최소/최대 힙)",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N²)로 최종 출력(8)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 8",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "실측 52.91x 열세: Python N=500에서 17.57ms로 힙(0.33ms) 대비 현저히 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "실측 52.91x 열세: Python N=500에…"
        ]
      }
    ]
  },
  "heap-disk-controller--approach-3-sort-heap": {
    "title": "Approach 3 · 최적 풀이 · 요청 시각 정렬 + 3단 우선순위 최소 힙",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) / O(N))",
    "downloadHref": "/diagrams/drawio/heap-disk-controller--approach-3-sort-heap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"heap-disk-controller--approach-3-sort-heap\" name=\"요청 시각 정렬 + 3단 우선순위 최소 힙\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (0:(0,…, 1:(1,…, 2:(…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;8\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "요청 시각 정렬 + 3단 우선순위 최소 힙: 작업을 (요청시각, 소요시간, 작업번호)로 만들어 요청 시각 오름차순으로 정렬한 뒤, 현재 시각 이하의 작업을 모두 (소요시간, 요청시각, 작업번호) 최소 힙에 넣고 하나씩 꺼내 실행합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "(req, dur, idx) 선행 정렬 + 포인터 투입 + (dur, req, idx) 최소 힙으로 3단 우선순위 구현.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(8)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 8",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "인덱스 매핑 비용: 작업 번호 보존을 위해 N개 3튜플/배열 O(N) 추가 할당",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "인덱스 매핑 비용: 작업 번호 보존을 위해 N개 …"
        ]
      }
    ]
  },
  "heap-dual-priority-queue": {
    "title": "이중우선순위큐 — 우선순위 큐 (최소/최대 힙) 플로우",
    "subtitle": "최소·최대 힙 + 고유 ID 기반 지연 삭제(Lazy Deletion) (O(N log N) 분할상환)",
    "downloadHref": "/diagrams/drawio/heap-dual-priority-queue.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"heap-dual-priority-queue\" name=\"이중우선순위큐\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (I 16, I -56…, D -1, D 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"우선순위 큐 (최소/최대 힙)&lt;br/&gt;O(N log N) 분할상환\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;[0, 0]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "op 1/7 · I 16 (…",
        "caption": "operations 지연 삭제 힙 추적 — alive[0]=T · min_h=[(16,0)], max_h=[(-16,0)] 적재",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "alive count: 1",
          "minTop: 16",
          "maxTop: 16"
        ]
      },
      {
        "label": "op 2/7 · I -564…",
        "caption": "operations 지연 삭제 힙 추적 — alive[1]=T · 최솟값 -5643, 최댓값 16 양쪽 힙 동기 삽입",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "alive count: 2",
          "minTop: -5643",
          "maxTop: 16"
        ]
      },
      {
        "label": "op 3/7 · D -1 (…",
        "caption": "operations 지연 삭제 힙 추적 — min_h에서 (-5643,1) pop 후 alive[1]=F 마킹(max_h 내 잔류)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "alive count: 1",
          "minTop: 16",
          "stale (max_h): 1"
        ]
      },
      {
        "label": "op 4/7 · D 1 (최…",
        "caption": "operations 지연 삭제 힙 추적 — max_h에서 (-16,0) pop 후 alive[0]=F 마킹 → 유효 원소 0개",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "alive count: 0",
          "stale 총합: 2"
        ]
      },
      {
        "label": "op 5/7 · D 1 (고…",
        "caption": "operations 지연 삭제 힙 추적 — max_h top 고아 (5643,1) purge 후 빈 힙 확인 → D 1 무시",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "alive count: 0",
          "max_h size: 0"
        ]
      },
      {
        "label": "op 6/7 · I 123 …",
        "caption": "operations 지연 삭제 힙 추적 — alive[5]=T 삽입 · min_h top엔 아직 고아 (16,0)이 존재",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "alive count: 1",
          "minTop (고아): 16",
          "maxTop: 123"
        ]
      }
    ]
  },
  "heap-dual-priority-queue--approach-2-treemap": {
    "title": "Approach 2 · 균형 트리 · TreeMap<Integer, Integer> 빈도 매핑 (Java)",
    "subtitle": "우선순위 큐 (최소/최대 힙) (O(N log N) / O(U) (U ≤ N))",
    "downloadHref": "/diagrams/drawio/heap-dual-priority-queue--approach-2-treemap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"heap-dual-priority-queue--approach-2-treemap\" name=\"TreeMap&lt;Integer, Integer&gt; 빈도 매핑 (Java)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 균형 트리 · 입력 (I 16, I -56…, D -1,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(U) (U ≤ N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"우선순위 큐 (최소/최대 힙)&lt;br/&gt;O(N log N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[0, 0]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "TreeMap<Integer, Integer> 빈도 매핑 (Java): Red-Black Tree 기반 TreeMap에 값별 등장 횟수를 저장해 firstKey(최솟값)와 lastKey(최댓값)를 단일 자료구조에서 즉시 조회·감산합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(U) (U ≤ N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "TreeMap<값, 빈도> 단일 트리로 firstKey/lastKey를 O(log N) 동기 조회·삭제.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "우선순위 큐 (최소/최대 힙)",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력([0, 0])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [0, 0]",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "언어 종속성: Python 표준 라이브러리에 균형 BST가 없어 범용 적용 불가",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "언어 종속성: Python 표준 라이브러리에 균형…"
        ]
      }
    ]
  },
  "heap-dual-priority-queue--approach-3-dual-heap": {
    "title": "Approach 3 · 최적 풀이 (범용) · 최소·최대 힙 + 고유 ID 기반 지연 삭제(Lazy Deletion)",
    "subtitle": "우선순위 큐 (Heap) (O(N log N) 분할상환 / O(N))",
    "downloadHref": "/diagrams/drawio/heap-dual-priority-queue--approach-3-dual-heap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"heap-dual-priority-queue--approach-3-dual-heap\" name=\"최소·최대 힙 + 고유 ID 기반 지연 삭제(Lazy Deletion)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 (범용) · 입력 (I 16, I -56…, D -1,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 재정렬\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최소/최대 힙 유지&lt;br/&gt;O(N log N) 분할상환\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top(Peek) 기준 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[0, 0]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "최소·최대 힙 + 고유 ID 기반 지연 삭제(Lazy Deletion): 매 삽입에 연산 인덱스 i를 ID로 부여해 `alive[i] = true`로 표시하고, 최소 힙과 최대 힙 양쪽에 `(값, i)`를 동시에 넣습니다. 삭제 또는 최종 조회 전 각 힙 top의 `!alive[id]`를 모두 pop해 동기화합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N) 분할상환",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "삽입 인덱스 id + boolean[] alive로 중복 원소까지 1:1 식별하며 최소·최대 힙 동기화.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "우선순위 큐 (Heap)",
          "Push / Pop 재정렬"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N) 분할상환로 최종 출력([0, 0])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [0, 0]",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "3곳 동기화 필수: 최대 삭제, 최소 삭제, 최종 반환 전 고아 정리 누락 시 오답",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "3곳 동기화 필수: 최대 삭제, 최소 삭제, 최종…"
        ]
      }
    ]
  },
  "sort-kth-number": {
    "title": "K번째수 — 정렬 후 투 포인터 스캔 플로우",
    "subtitle": "고정 버킷(1..100) 계수 정렬 + 누적 빈도 탐색 (O(M · (N + V)) (V = 100))",
    "downloadHref": "/diagrams/drawio/sort-kth-number.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sort-kth-number\" name=\"K번째수\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 5, 2, 6)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 후 투 포인터 스캔&lt;br/&gt;O(M · (N + V)) (V = 100)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;[5, 6, 3]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "질의 1 추출 · [2, 5…",
        "caption": "array (1-indexed [2, 5] 구간 추출) — 0-indexed 반열린 구간 [1, 5) → [5, 2, 6, 3] 추출 (원본 불변)",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "from(i-1): 1",
          "to(j): 5",
          "target k: 3"
        ]
      },
      {
        "label": "질의 1 정렬 · k=3 선…",
        "caption": "정렬된 슬라이스 [2, 3, 5, 6] — 오름차순 정렬 후 k-1 = 인덱스 2 값 5 확정",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "ans[0]: 5"
        ]
      },
      {
        "label": "질의 2 · [4, 4, 1…",
        "caption": "array (1-indexed [4, 4] 구간 추출) — 구간 [3, 4)는 [6] 단일 원소 → 1번째 값 6 확정",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "ans[0]: 5",
          "ans[1]: 6"
        ]
      },
      {
        "label": "질의 3 추출 · [1, 7…",
        "caption": "array (1-indexed [1, 7] 전체 추출) — 구간 [0, 7) 전체 복사 → [1, 5, 2, 6, 3, 7, 4]",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "from(i-1): 0",
          "to(j): 7",
          "target k: 3"
        ]
      },
      {
        "label": "질의 3 정렬 · k=3 선…",
        "caption": "정렬된 슬라이스 [1..7] — 정렬 후 인덱스 k-1 = 2 위치의 값 3 확정",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "ans[0]: 5",
          "ans[1]: 6",
          "ans[2]: 3"
        ]
      },
      {
        "label": "최종 결과 확정 · [5, …",
        "caption": "원본 array 불변 확인 — 원본 배열 훼손 없이 3건 질의 결과 [5, 6, 3] 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "ans[0]: 5",
          "ans[1]: 6",
          "ans[2]: 3"
        ]
      }
    ]
  },
  "sort-kth-number--approach-2-quickselect": {
    "title": "Approach 2 · 비교 기반 개선 · 구간 복사 + Quickselect (부분 선택)",
    "subtitle": "사전/값 정렬 후 인접 비교 (평균 O(M · N), 최악 O(M · N²) / O(N))",
    "downloadHref": "/diagrams/drawio/sort-kth-number--approach-2-quickselect.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sort-kth-number--approach-2-quickselect\" name=\"구간 복사 + Quickselect (부분 선택)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 비교 기반 개선 · 입력 (1, 5, 2, 6)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[5, 6, 3]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "구간 복사 + Quickselect (부분 선택): 구간 전체를 정렬할 필요 없이 k-1번째 피벗 위치만 확정하는 Hoare/Lomuto 파티션 기반 Quickselect를 적용합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: 평균 O(M · N), 최악 O(M · N²)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "전체 정렬 대신 k−1번째 피벗 위치만 확정하는 파티션 선택(Quickselect) 적용.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 평균 O(M · N), 최악 O(M · N²)로 최종 출력([5, 6, 3])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [5, 6, 3]",
          "baseline"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "작은 구간 비효율: N≤100에선 캐시 친화적인 Timsort/Dual-Pivot보다 불리",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "작은 구간 비효율: N≤100에선 캐시 친화적인 …"
        ]
      }
    ]
  },
  "sort-kth-number--approach-3-counting": {
    "title": "Approach 3 · 최적 풀이 (도메인 특화) · 고정 버킷(1..100) 계수 정렬 + 누적 빈도 탐색",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(M · (N + V)) (V = 100) / O(V) (추가 배열 재사용))",
    "downloadHref": "/diagrams/drawio/sort-kth-number--approach-3-counting.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sort-kth-number--approach-3-counting\" name=\"고정 버킷(1..100) 계수 정렬 + 누적 빈도 탐색\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 (도메인 특화) · 입력 (1, 5, 2, 6)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(V) (추가 배열 재…\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(V) (추가 배열 재사용)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[5, 6, 3]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "고정 버킷(1..100) 계수 정렬 + 누적 빈도 탐색: 값 범위가 1~100으로 좁다는 제약을 활용해 길이 101 카운트 배열 하나를 재사용하며 구간 빈도를 세고, 누적합이 k 이상이 되는 첫 값을 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(M · (N + V)) (V = 100)",
          "Space: O(V) (추가 배열 재사용)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "길이 101 버퍼를 재사용해 [i−1, j) 빈도를 세고 누적합 ≥ k 첫 값 반환.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(M · (N + V)) (V = 100)로 최종 출력([5, 6, 3])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [5, 6, 3]",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "도메인 의존: 값 상한 V가 10⁹로 커지면 Quickselect/PST로 전환 필수",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "도메인 의존: 값 상한 V가 10⁹로 커지면 Qu…"
        ]
      }
    ]
  },
  "sort-largest-number": {
    "title": "가장 큰 수 — 정렬 후 투 포인터 스캔 플로우",
    "subtitle": "Java 무할당 인덱스 비교자 / Python `s * 3` 키 정렬 (O(N log N · D))",
    "downloadHref": "/diagrams/drawio/sort-largest-number.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sort-largest-number\" name=\"가장 큰 수\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (6, 10, 2)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 후 투 포인터 스캔&lt;br/&gt;O(N log N · D)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;&quot;9534330&quot;\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "문자열 변환 · int[] …",
        "caption": "numbers 문자열 변환 결과 — 각 정수를 문자열 [\"6\", \"10\", \"2\"]로 변환",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "변환 길이: 3"
        ]
      },
      {
        "label": "결합 비교 1 · \"6\" v…",
        "caption": "커스텀 비교자 (b+a vs a+b) — \"610\" > \"106\" → \"6\"이 \"10\"보다 앞에 위치",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "6+10: 610",
          "10+6: 106"
        ]
      },
      {
        "label": "결합 비교 2 · \"10\" …",
        "caption": "커스텀 비교자 (b+a vs a+b) — \"210\" > \"102\" → \"2\"가 \"10\"보다 앞에 위치",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "2+10: 210",
          "10+2: 102"
        ]
      },
      {
        "label": "결합 비교 3 · \"6\" v…",
        "caption": "정렬 확정 순서 [\"6\", \"2\", \"10\"] — \"62\" > \"26\" → 최종 내림차순 배열 [\"6\", \"2\", \"10\"] 확정",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "6+2: 62",
          "2+6: 26"
        ]
      },
      {
        "label": "선행 \"0\" 검증 및 결합 …",
        "caption": "최종 결합 문자열 \"6210\" — 첫 원소 \"6\" ≠ \"0\" 확인 후 join(\"6\", \"2\", \"10\") → \"6210\" 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "strs[0] != \"0\": 6210"
        ]
      }
    ]
  },
  "sort-largest-number--approach-2-concat-cmp": {
    "title": "Approach 2 · 1차 개선 (표준) · 문자열 결합 `(b + a).compareTo(a + b)` 커스텀 정렬",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N · D) (D = 평균 자릿수 ≤ 4) / O(N · D))",
    "downloadHref": "/diagrams/drawio/sort-largest-number--approach-2-concat-cmp.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sort-largest-number--approach-2-concat-cmp\" name=\"문자열 결합 `(b + a).compareTo(a + b)` 커스텀 정렬\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 (표준) · 입력 (6, 10, 2)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N · D)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N · D)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;&quot;9534330&quot;\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "문자열 결합 `(b + a).compareTo(a + b)` 커스텀 정렬: 정수를 문자열로 변환한 뒤 두 문자열을 앞뒤로 이어 붙인 결과를 직접 비교해 내림차순 정렬합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N · D) (D = 평균 자릿수 ≤ 4)",
          "Space: O(N · D)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "길이 동일 결합 문자열 (b+a).compareTo(a+b)로 엄밀한 전순서 내림차순 정렬.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N · D) (D = 평균 자릿수 ≤ 4)로 최종 출력(\"9534330\")을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: \"9534330\"",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "임시 객체 할당: 비교당 2개 문자열 생성(Java 59.63 ms, Python 220.69 ms)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "임시 객체 할당: 비교당 2개 문자열 생성(Jav…"
        ]
      }
    ]
  },
  "sort-largest-number--approach-3-zero-alloc-and-key": {
    "title": "Approach 3 · 최적 풀이 (할당/키 최적화) · Java 무할당 인덱스 비교자 / Python `s * 3` 키 정렬",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N · D) / O(N · D))",
    "downloadHref": "/diagrams/drawio/sort-largest-number--approach-3-zero-alloc-and-key.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sort-largest-number--approach-3-zero-alloc-and-key\" name=\"Java 무할당 인덱스 비교자 / Python `s * 3` 키 정렬\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 (할당/키 최적화) · 입력 (6, 10, 2)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N · D)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N · D)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;&quot;9534330&quot;\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Java 무할당 인덱스 비교자 / Python `s * 3` 키 정렬: Java에서는 새 String을 만들지 않고 가상 결합 인덱스 `0..la+lb-1`를 순회 비교해 1.80배 가속하고, Python에서는 `cmp_to_key` 콜백 대신 C 레벨 정렬을 활용하는 `key=lambda s: s * 3`으로 6.09배 가속합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N · D)",
          "Space: O(N · D)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "Java는 가상 인덱스 charAt 무할당 비교, Python은 C 레벨 키(s*3) 정렬 전환.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N · D)로 최종 출력(\"9534330\")을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: \"9534330\"",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "도메인 제약: Python s*3는 0..1000 범위 전제(임의 길이는 순환 비교자 사용)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "도메인 제약: Python s*3는 0..1000…"
        ]
      }
    ]
  },
  "sort-h-index": {
    "title": "H-Index — 정렬 후 투 포인터 스캔 플로우",
    "subtitle": "N-상한 클램핑 버킷 + 역순 누적합 O(N) (O(N))",
    "downloadHref": "/diagrams/drawio/sort-h-index.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sort-h-index\" name=\"H-Index\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (3, 0, 6, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 후 투 포인터 스캔&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "버킷 집계 1/5 · c =…",
        "caption": "citations (min(c, 5) 버킷 누적) — c=3 ≤ N(5) → bucket[3] 카운트 0 → 1 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "bucket[3]: 1"
        ]
      },
      {
        "label": "버킷 집계 2/5 · c =…",
        "caption": "citations (min(c, 5) 버킷 누적) — c=0 → bucket[0] 카운트 0 → 1 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "bucket[0]: 1",
          "bucket[3]: 1"
        ]
      },
      {
        "label": "버킷 집계 3/5 · c =…",
        "caption": "citations (min(c, 5) 버킷 누적) — 6 > N(5)이므로 min(6, 5)=5 버킷에 합산 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "bucket[0]: 1",
          "bucket[3]: 1",
          "bucket[5+]: 1"
        ]
      },
      {
        "label": "버킷 집계 4/5 · c =…",
        "caption": "citations (min(c, 5) 버킷 누적) — c=1 → bucket[1] 카운트 0 → 1 (+1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "bucket[0]: 1",
          "bucket[1]: 1",
          "bucket[3]: 1"
        ]
      },
      {
        "label": "버킷 집계 5/5 · c =…",
        "caption": "citations (min(c, 5) 버킷 누적) — c=5 → bucket[5+] 카운트 1 → 2, 전체 집계 완료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "bucket[0]: 1",
          "bucket[1]: 1",
          "bucket[3]: 1"
        ]
      },
      {
        "label": "역순 누적 h = 5, 4 …",
        "caption": "역순 누적 스캔 (acc ≥ h 확인) — bucket[5]=2, bucket[4]=0 → 누적 acc=2 < 4 이므로 계속 하향",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "h=5 acc: 2",
          "h=4 acc: 2"
        ]
      }
    ]
  },
  "sort-h-index--approach-2-sort": {
    "title": "Approach 2 · 1차 개선 · 오름차순 정렬 후 `citations[i] >= N - i` 첫 지점 탐색",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) / O(N) (원본 보존 시) / O(1))",
    "downloadHref": "/diagrams/drawio/sort-h-index--approach-2-sort.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sort-h-index--approach-2-sort\" name=\"오름차순 정렬 후 `citations[i] &gt;= N - i` 첫 지점 탐색\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (3, 0, 6, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N) (원본 보존 시…\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N) (원본 보존 시) …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "오름차순 정렬 후 `citations[i] >= N - i` 첫 지점 탐색: 인용 수를 오름차순으로 정렬하면 인덱스 i 이후 남은 논문 수 h = N - i편이 모두 citations[i] 이상 인용되었음이 보장됩니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(N) (원본 보존 시) / O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "오름차순 정렬 후 처음 citations[i] ≥ N − i가 되는 N − i를 즉시 반환.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(3)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 3",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "정렬 오버헤드: 10만 건 실측에서 버킷 누적 대비 Java 17.51배, Python 3.15배 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "정렬 오버헤드: 10만 건 실측에서 버킷 누적 대…"
        ]
      }
    ]
  },
  "sort-h-index--approach-3-counting": {
    "title": "Approach 3 · 최적 풀이 · N-상한 클램핑 버킷 + 역순 누적합 O(N)",
    "subtitle": "정렬 후 투 포인터 스캔 (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/sort-h-index--approach-3-counting.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sort-h-index--approach-3-counting\" name=\"N-상한 클램핑 버킷 + 역순 누적합 O(N)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (3, 0, 6, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 후 투 포인터 스캔&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "N-상한 클램핑 버킷 + 역순 누적합 O(N): H-Index는 절대 N을 넘을 수 없으므로 `buckets[min(c, N)]++`로 빈도를 모으고, h = N부터 0까지 역순 누적합 `acc >= h`가 되는 첫 h를 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "정답 상한이 N이므로 min(c, N) 클램핑 후 N부터 역순 누적합으로 첫 acc ≥ h 탐색.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "정렬 후 투 포인터 스캔",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(3)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 3",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "추가 메모리: 길이 N + 1 보조 버킷 배열 할당 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "추가 메모리: 길이 N + 1 보조 버킷 배열 할…"
        ]
      }
    ]
  },
  "bf-min-rectangle": {
    "title": "최소직사각형 — 백트래킹 · 상태 공간 탐색 플로우",
    "subtitle": "단일 패스 회전 정규화 + 최댓값 누적 (O(N))",
    "downloadHref": "/diagrams/drawio/bf-min-rectangle.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-min-rectangle\" name=\"최소직사각형\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 ([60,5…, [30,7…, [60,3…,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;4000\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "명함 1/4 · [60, 5…",
        "caption": "sizes 회전 정규화 단일 순회 — 긴 변 60, 짧은 변 50으로 초기 최댓값 설정",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "maxW: 60",
          "maxH: 50"
        ]
      },
      {
        "label": "명함 2/4 · [30, 7…",
        "caption": "sizes 회전 정규화 단일 순회 — 90도 회전으로 긴 변 70→maxW 갱신, maxH는 50 유지",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "maxW: 70",
          "maxH: 50"
        ]
      },
      {
        "label": "명함 3/4 · [60, 3…",
        "caption": "sizes 회전 정규화 단일 순회 — 60 ≤ 70, 30 ≤ 50이므로 기존 최댓값 그대로 유지",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "maxW: 70",
          "maxH: 50"
        ]
      },
      {
        "label": "명함 4/4 · [80, 4…",
        "caption": "sizes 회전 정규화 단일 순회 — 80 > 70으로 maxW=80 갱신, 순회 종료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "maxW: 80",
          "maxH: 50"
        ]
      },
      {
        "label": "결과 반환 · 80 × 50…",
        "caption": "최소 지갑 넓이 확정 — O(N) 시간·O(1) 공간으로 넓이 4000 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "maxW: 80",
          "maxH: 50",
          "area: 4000"
        ]
      }
    ]
  },
  "bf-min-rectangle--approach-2-sort": {
    "title": "Approach 2 · 1차 개선 · 정규화 후 긴 변·짧은 변 배열 정렬",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) / O(N))",
    "downloadHref": "/diagrams/drawio/bf-min-rectangle--approach-2-sort.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-min-rectangle--approach-2-sort\" name=\"정규화 후 긴 변·짧은 변 배열 정렬\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 ([60,5…, [30,7…, [60…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4000\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "정규화 후 긴 변·짧은 변 배열 정렬: 모든 명함을 (긴 변, 짧은 변)으로 분리해 두 배열에 담은 뒤 각각 내림차순(또는 오름차순) 정렬해 최댓값을 꺼냅니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "모든 명함을 (긴 변, 짧은 변)으로 정규화해 두 배열로 분리한 뒤 정렬.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(4000)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4000",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "불필요한 정렬 비용: 최댓값만 필요한 상황에서 O(N log N) 시간·O(N) 메모리 낭비",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "불필요한 정렬 비용: 최댓값만 필요한 상황에서 O…"
        ]
      }
    ]
  },
  "bf-min-rectangle--approach-3-single-pass": {
    "title": "Approach 3 · 최적 풀이 · 단일 패스 회전 정규화 + 최댓값 누적",
    "subtitle": "백트래킹 · 상태 공간 탐색 (O(N) / O(1))",
    "downloadHref": "/diagrams/drawio/bf-min-rectangle--approach-3-single-pass.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-min-rectangle--approach-3-single-pass\" name=\"단일 패스 회전 정규화 + 최댓값 누적\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 ([60,5…, [30,7…, [60…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4000\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "단일 패스 회전 정규화 + 최댓값 누적: 각 명함을 순회하면서 max(w, h)의 최댓값과 min(w, h)의 최댓값을 변수 두 개에 즉시 갱신합니다. 입력 변형 없이 O(N) 시간 · O(1) 공간으로 이론적 하한에 도달합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "단일 순회 중 max(w,h)의 최댓값과 min(w,h)의 최댓값 2개만 즉시 갱신.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "백트래킹 · 상태 공간 탐색",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(4000)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4000",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "불변식 설명 필수: 정규화 최적성 증명이 빠지면 직관 의존으로 보일 수 있음",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "불변식 설명 필수: 정규화 최적성 증명이 빠지면 …"
        ]
      }
    ]
  },
  "bf-mock-exam": {
    "title": "모의고사 — 백트래킹 · 상태 공간 탐색 플로우",
    "subtitle": "단일 패스 나머지(%) 인덱싱 + 고정 배열 반환 (O(N))",
    "downloadHref": "/diagrams/drawio/bf-mock-exam.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-mock-exam\" name=\"모의고사\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 2, 3, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;[1, 2, 3]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "문항 1/5 · ans=1 …",
        "caption": "answers = [1, 2, 3, 4, 5] 채점 — p1[0%5]=1 일치 → 1번 +1점",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "1번(p=1): 1",
          "2번(p=2): 0",
          "3번(p=3): 0"
        ]
      },
      {
        "label": "문항 2/5 · ans=2 …",
        "caption": "answers = [1, 2, 3, 4, 5] 채점 — p1[1%5]=2 일치 → 1번 +1점 (누적 2점)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "1번(p=2): 2",
          "2번(p=1): 0",
          "3번(p=3): 0"
        ]
      },
      {
        "label": "문항 3/5 · ans=3 …",
        "caption": "answers = [1, 2, 3, 4, 5] 채점 — p1[2%5]=3 일치 → 1번 +1점 (누적 3점)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "1번(p=3): 3",
          "2번(p=2): 0",
          "3번(p=1): 0"
        ]
      },
      {
        "label": "문항 4/5 · ans=4 …",
        "caption": "answers = [1, 2, 3, 4, 5] 채점 — p1[3%5]=4 일치 → 1번 +1점 (누적 4점)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "1번(p=4): 4",
          "2번(p=3): 0",
          "3번(p=1): 0"
        ]
      },
      {
        "label": "문항 5/5 · ans=5 …",
        "caption": "answers = [1, 2, 3, 4, 5] 채점 — p1[4%5]=5 일치 → 1번 5점 만점 달성",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "1번(p=5): 5",
          "2번(p=2): 0",
          "3번(p=2): 0"
        ]
      },
      {
        "label": "결과 집계 · maxScor…",
        "caption": "1→2→3 순 최댓값 비교 — 정렬 없이 1→2→3 순차 비교로 [1] 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "maxScore: 5",
          "1번: 5"
        ]
      }
    ]
  },
  "bf-mock-exam--approach-2-modulo-single-pass": {
    "title": "Approach 2 · 최적 풀이 · 단일 패스 나머지(%) 인덱싱 + 고정 배열 반환",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N) / O(1))",
    "downloadHref": "/diagrams/drawio/bf-mock-exam--approach-2-modulo-single-pass.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-mock-exam--approach-2-modulo-single-pass\" name=\"단일 패스 나머지(%) 인덱싱 + 고정 배열 반환\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 최적 풀이 · 입력 (1, 2, 3, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(1)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[1, 2, 3]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "단일 패스 나머지(%) 인덱싱 + 고정 배열 반환: 답안 배열을 복제하지 않고 i % 5, i % 8, i % 10으로 즉시 매칭하며 1번의 순회로 3명의 점수를 동시에 집계합니다. 이후 1→2→3 순차 비교로 동점자를 정렬 없이 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "배열 복제 없이 i % 5, i % 8, i % 10으로 즉시 조회해 단일 루프로 채점.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력([1, 2, 3])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [1, 2, 3]",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "인터프리터 비용: Python 순수 루프에서는 % 연산으로 인해 C zip 대비 1.19배 차이",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "인터프리터 비용: Python 순수 루프에서는 %…"
        ]
      }
    ]
  },
  "bf-find-prime": {
    "title": "소수 찾기 — 백트래킹 · 상태 공간 탐색 플로우",
    "subtitle": "정렬 기반 중복 가지치기 + 정수 누적 DFS + 6k±1 소수 판별 (O(P_unique · √M))",
    "downloadHref": "/diagrams/drawio/bf-find-prime.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-find-prime\" name=\"소수 찾기\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 7)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(P_unique · √M)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "정렬 초기화 · digits…",
        "caption": "numbers = \"17\" 정렬 결과 — 문자열 파싱 및 오름차순 정렬 완료",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "candidates: 0",
          "primes: 0"
        ]
      },
      {
        "label": "depth=0 · '1' 선…",
        "caption": "정수 누적 DFS (1 → 17) — Set에 {1, 17} 삽입 후 백트래킹",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "cur=1: 1",
          "cur=17: 17",
          "candidates: 2"
        ]
      },
      {
        "label": "depth=0 · '7' 선…",
        "caption": "정수 누적 DFS (7 → 71) — Set에 {7, 71} 추가 → 후보 4개 완성",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "cur=7: 7",
          "cur=71: 71",
          "candidates: 4"
        ]
      },
      {
        "label": "6k±1 소수 판별 · 1(…",
        "caption": "후보 집합 소수 검증 — 1 < 2 제외, 7·17·71은 √M 이하 약수 없음 확인",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "비소수(1): 1",
          "소수(7,17,71): 3"
        ]
      },
      {
        "label": "결과 반환 · 소수 3개",
        "caption": "최종 소수 집합 — 고유 소수 개수 3 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "candidates: 4",
          "primes: 3"
        ]
      }
    ]
  },
  "bf-find-prime--approach-2-int-pruned": {
    "title": "Approach 2 · 최적 풀이 · 정렬 기반 중복 가지치기 + 정수 누적 DFS + 6k±1 소수 판별",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(P_unique · √M) / O(P_unique + N))",
    "downloadHref": "/diagrams/drawio/bf-find-prime--approach-2-int-pruned.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-find-prime--approach-2-int-pruned\" name=\"정렬 기반 중복 가지치기 + 정수 누적 DFS + 6k±1 소수 판별\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 최적 풀이 · 입력 (1, 7)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(P_unique + …\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(P_unique + N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "정렬 기반 중복 가지치기 + 정수 누적 DFS + 6k±1 소수 판별: 숫자 배열을 정렬한 뒤 동일 재귀 깊이에서 직전에 사용한 숫자와 같으면 건너뛰어 중복 순열 트리를 원천 차단하고, 문자열 대신 `cur * 10 + d` 정수 연산으로 후보를 생성합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(P_unique · √M)",
          "Space: O(P_unique + N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "정수 누적(cur*10+d) + 정렬 후 동일 깊이 중복 스킵 + 6k±1 √M 판별 결합.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(P_unique · √M)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "구현 정밀도: 정렬 및 동일 depth prev 체크 불변식 관리 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "구현 정밀도: 정렬 및 동일 depth prev …"
        ]
      }
    ]
  },
  "bf-carpet": {
    "title": "카펫 — 백트래킹 · 상태 공간 탐색 플로우",
    "subtitle": "합·곱 연립 이차방정식 근의 공식 (O(1)) (O(1))",
    "downloadHref": "/diagrams/drawio/bf-carpet.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-carpet\" name=\"카펫\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (brown…, yello…, w≥h≥3)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(1)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;[8, 6]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 확인 · brown=1…",
        "caption": "입력 격자 구성 — 총 넓이 S = 12, 테두리 1줄 구조 확인",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "brown: 10",
          "yellow: 2"
        ]
      },
      {
        "label": "합·곱 도출 · s=7, p…",
        "caption": "연립방정식 변환 — w + h = 7, w × h = 12 연립식 세팅",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "s (w+h): 7",
          "p (w×h): 12"
        ]
      },
      {
        "label": "판별식 계산 · D = 7²…",
        "caption": "이차방정식 판별식 — (w − h)² = 49 − 48 = 1 도출",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "s (w+h): 7",
          "p (w×h): 12",
          "D (s²-4p): 1"
        ]
      },
      {
        "label": "정수 제곱근 · disc =…",
        "caption": "가로·세로 차 계산 — w − h = 1 확인 (부동소수점 오차 보정 완료)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "s (w+h): 7",
          "disc (w-h): 1"
        ]
      },
      {
        "label": "결과 확정 · [4, 3]",
        "caption": "최종 직사각형 크기 — 4×3=12, 내부 (4−2)(3−2)=2 검증 후 [4, 3] 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "w: 4",
          "h: 3",
          "yellow검증: 2"
        ]
      }
    ]
  },
  "bf-carpet--approach-2-div-yellow": {
    "title": "Approach 2 · 1차 개선 · yellow 약수 쌍 탐색 (O(√yellow))",
    "subtitle": "그래프 / 상태 공간 탐색 (O(√yellow) / O(1))",
    "downloadHref": "/diagrams/drawio/bf-carpet--approach-2-div-yellow.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-carpet--approach-2-div-yellow\" name=\"yellow 약수 쌍 탐색 (O(√yellow))\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (brown…, yello…, w≥h…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"인접 노드 확장\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"방문 체크 + Frontier&lt;br/&gt;O(√yellow)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 / 정점 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[8, 6]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "yellow 약수 쌍 탐색 (O(√yellow)): 내부 노란색 직사각형의 크기 (yw, yh)가 yellow의 약수 쌍임을 이용해 yh를 1부터 √yellow까지 탐색하며 2(yw + yh) + 4 == brown을 검증합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(√yellow)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "내부 영역 yellow의 약수 (yw, yh)만 분해해 테두리 2(yw+yh)+4 == brown 확인.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그래프 / 상태 공간 탐색",
          "인접 노드 확장"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(√yellow)로 최종 출력([8, 6])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [8, 6]",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "루프 의존성: √yellow 순회가 남아 O(1) 닫힌 식보다 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "루프 의존성: √yellow 순회가 남아 O(1)…"
        ]
      }
    ]
  },
  "bf-carpet--approach-3-quadratic": {
    "title": "Approach 3 · 최적 풀이 · 합·곱 연립 이차방정식 근의 공식 (O(1))",
    "subtitle": "백트래킹 · 상태 공간 탐색 (O(1) / O(1))",
    "downloadHref": "/diagrams/drawio/bf-carpet--approach-3-quadratic.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-carpet--approach-3-quadratic\" name=\"합·곱 연립 이차방정식 근의 공식 (O(1))\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (brown…, yello…, w≥h…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(1)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[8, 6]\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "합·곱 연립 이차방정식 근의 공식 (O(1)): w + h = (brown + 4) / 2, w · h = brown + yellow 연립을 x² - sx + p = 0으로 풀어 정수 제곱근 √(s² - 4p)로 루프 없이 답을 계산합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(1)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "합 s=(brown+4)/2와 곱 p=brown+yellow를 이차방정식으로 풀어 √(s²−4p) 계산.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "백트래킹 · 상태 공간 탐색",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(1)로 최종 출력([8, 6])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [8, 6]",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "정밀도 방어 필요: 부동소수점 sqrt 오차 방지를 위한 long 승격 및 ±1 보정 필수",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "정밀도 방어 필요: 부동소수점 sqrt 오차 방지…"
        ]
      }
    ]
  },
  "bf-fatigue": {
    "title": "피로도 — 백트래킹 · 상태 공간 탐색 플로우",
    "subtitle": "부분집합 비트마스크 DP (dp[mask] = 최대 잔여 피로도) (O(N · 2^N))",
    "downloadHref": "/diagrams/drawio/bf-fatigue.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-fatigue\" name=\"피로도\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (0:[80…, 1:[50…, 2:[30…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(N · 2^N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · mask=000 …",
        "caption": "비트마스크 DP (k=80, N=3) — 공집합(000) 잔여 피로도 80으로 시작",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "dp[000]: 80",
          "best: 0"
        ]
      },
      {
        "label": "1개 방문 · 001(60)…",
        "caption": "비트마스크 1-비트 전이 — k=80에서 3개 던전 모두 1회차 입장 가능",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[001]: 60",
          "dp[010]: 40",
          "dp[100]: 70"
        ]
      },
      {
        "label": "mask=001(dp=60)…",
        "caption": "비트마스크 2-비트 전이 — 0→2 순서로 dp[101] = 50 확보 (최고 잔여 피로도)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[011]: 20",
          "dp[101]: 50",
          "best: 2"
        ]
      },
      {
        "label": "mask=100(dp=70)…",
        "caption": "불가 분기 차단 & 2→1 전이 — 2→0 순서 불가로 dp[101]=50 지배 유지",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[101]: 50",
          "dp[110]: 30"
        ]
      },
      {
        "label": "mask=101(dp=50)…",
        "caption": "비트마스크 3-비트 전이 — 잔여 50 == req 50 경계 통과 → 111(잔여 10) 달성",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[101]: 50",
          "dp[111]: 10",
          "best: 3"
        ]
      },
      {
        "label": "결과 반환 · bit_cou…",
        "caption": "최대 탐험 던전 수 확정 — 가능한 모든 상태 중 최대 3개 탐험 확정",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "dp[111]: 10",
          "best: 3"
        ]
      }
    ]
  },
  "bf-fatigue--approach-2-dfs": {
    "title": "Approach 2 · 1차 개선 · 조건부 가지치기 DFS 백트래킹",
    "subtitle": "그래프 / 상태 공간 탐색 (O(N!) 최악 (가지치기 적용) / O(N))",
    "downloadHref": "/diagrams/drawio/bf-fatigue--approach-2-dfs.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-fatigue--approach-2-dfs\" name=\"조건부 가지치기 DFS 백트래킹\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (0:[80…, 1:[50…, 2:[…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"인접 노드 확장\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"방문 체크 + Frontier&lt;br/&gt;O(N!) 최악 (가지치기 …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 / 정점 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "조건부 가지치기 DFS 백트래킹: 현재 남은 피로도가 최소 필요 피로도 이상인 던전으로만 재귀를 뻗고, 이미 전체 N개를 다 돌았으면 즉시 조기 종료(best == N)합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N!) 최악 (가지치기 적용)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "curK ≥ req 조건만 재귀 전개하고 best == N 도달 시 즉시 조기 종료.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그래프 / 상태 공간 탐색",
          "인접 노드 확장"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N!) 최악 (가지치기 적용)로 최종 출력(3)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 3",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "부분집합 중복: 동일 집합을 다른 순서로 방문할 때 후속 탐색 중복",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "부분집합 중복: 동일 집합을 다른 순서로 방문할 …"
        ]
      }
    ]
  },
  "bf-fatigue--approach-3-bitmask-dp": {
    "title": "Approach 3 · 최적 풀이 · 부분집합 비트마스크 DP (dp[mask] = 최대 잔여 피로도)",
    "subtitle": "고유 집합 (HashSet O(1)) (O(N · 2^N) / O(2^N))",
    "downloadHref": "/diagrams/drawio/bf-fatigue--approach-3-bitmask-dp.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-fatigue--approach-3-bitmask-dp\" name=\"부분집합 비트마스크 DP (dp[mask] = 최대 잔여 피로도)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (0:[80…, 1:[50…, 2:[…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"집합 삽입 · 조회\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(2^N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"고유 집합 (HashSet)&lt;br/&gt;O(N · 2^N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"포함 여부 / 크기 조건?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "부분집합 비트마스크 DP (dp[mask] = 최대 잔여 피로도): 방문한 던전 집합을 비트마스크 `mask`로 표현하고 `dp[mask]`에 '해당 집합을 탐험한 뒤 남길 수 있는 최대 피로도'를 기록합니다. 순열 순서와 무관하게 중복 부분 문제를 병합합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N · 2^N)",
          "Space: O(2^N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "방문 집합 mask별 최대 잔여 피로도 dp[mask]만 유지해 순서 중복을 병합.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "고유 집합 (HashSet O(1))",
          "집합 삽입 · 조회"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N · 2^N)로 최종 출력(3)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 3",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "지수 공간 한계: N > 20 이상에서는 2^N 테이블 대신 피로도·정렬 기반 DP 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "지수 공간 한계: N > 20 이상에서는 2^N …"
        ]
      }
    ]
  },
  "bf-divide-power-grid": {
    "title": "전력망을 둘로 나누기 — 백트래킹 · 상태 공간 탐색 플로우",
    "subtitle": "루티드 트리 서브트리 크기 단일 패스 DP (O(N)) (O(N))",
    "downloadHref": "/diagrams/drawio/bf-divide-power-grid.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-divide-power-grid\" name=\"전력망을 둘로 나누기\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 3, 4, 7)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;0\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "루트 1 전위순회 · ord…",
        "caption": "트리 방문 순서 (1→3→4→7→...) — 스택 DFS로 부모 배열 parent[]와 방문 순서 기록",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "n: 9",
          "best: 9"
        ]
      },
      {
        "label": "리프 역순 · 노드 8, 9…",
        "caption": "서브트리 크기 역순 누적 — 리프 8, 9(각 크기 1)가 부모 7에 합산되어 sub[7]=3",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "sub[7]: 3",
          "|9-2×1|: 7",
          "best: 7"
        ]
      },
      {
        "label": "간선 (4,7) 평가 · |…",
        "caption": "서브트리 크기 역순 누적 — 7번 서브트리 크기 3 절단 시 차이 3 → best=3 갱신",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "sub[7]: 3",
          "sub[4]: 6",
          "best: 3"
        ]
      },
      {
        "label": "간선 (3,4) 평가 · |…",
        "caption": "서브트리 크기 역순 누적 — 4번 서브트리(크기 6) 절단도 차이 3, sub[3]=8 누적",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "sub[4]: 6",
          "sub[3]: 8",
          "best: 3"
        ]
      },
      {
        "label": "간선 (1,3) 평가 · |…",
        "caption": "서브트리 크기 역순 누적 — 3번 서브트리(크기 8) 절단 시 차이 7 → best=3 유지",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "sub[3]: 8",
          "|9-2×8|: 7",
          "best: 3"
        ]
      },
      {
        "label": "결과 반환 · 최소 차이 b…",
        "caption": "최적 절단 [4,7] / [3,4] — 단 1회 O(N) 순회로 최소 차이 3 도출",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "s1: 6",
          "s2: 3",
          "best: 3"
        ]
      }
    ]
  },
  "bf-divide-power-grid--approach-2-subtree-dfs": {
    "title": "Approach 2 · 최적 풀이 · 루티드 트리 서브트리 크기 단일 패스 DP (O(N))",
    "subtitle": "그래프 / 상태 공간 탐색 (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/bf-divide-power-grid--approach-2-subtree-dfs.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-divide-power-grid--approach-2-subtree-dfs\" name=\"루티드 트리 서브트리 크기 단일 패스 DP (O(N))\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 최적 풀이 · 입력 (1, 3, 4, 7)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"인접 노드 확장\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"방문 체크 + Frontier&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 / 정점 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;0\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "루티드 트리 서브트리 크기 단일 패스 DP (O(N)): 1번 노드를 루트로 삼아 BFS/DFS 방문 순서를 기록한 뒤, 역순(리프 → 루트)으로 sub[parent] += sub[u]를 누적하며 |n - 2 * sub[u]|의 최솟값을 갱신합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "1번을 루트로 잡고 반복 스택 역순 누적으로 모든 sub[u]를 한 번에 집계.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그래프 / 상태 공간 탐색",
          "인접 노드 확장"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(0)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 0",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "전제 조건 의존: 사이클 포함 일반 그래프에는 적용 불가(단절선 필요)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "전제 조건 의존: 사이클 포함 일반 그래프에는 적…"
        ]
      }
    ]
  },
  "bf-vowel-dictionary": {
    "title": "모음사전 — 백트래킹 · 상태 공간 탐색 플로우",
    "subtitle": "자리별 서브트리 가중치 [781, 156, 31, 6, 1] 수식 (O(L)) (O(L))",
    "downloadHref": "/diagrams/drawio/bf-vowel-dictionary.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-vowel-dictionary\" name=\"모음사전\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (A, A, A, A)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(L)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;1189\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · word = \"A…",
        "caption": "자리별 가중치 [781, 156, 31, 6, 1] — 총 5자리 가중치 매핑 준비",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "ans: 0"
        ]
      },
      {
        "label": "i=0, 'A'(0) · 0…",
        "caption": "word = \"AAAAE\" 자리별 누적 — 'A' 자체 카운트 +1 (ans = 1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "w[0]: 781",
          "ans: 1"
        ]
      },
      {
        "label": "i=1, 'A'(0) · 0…",
        "caption": "word = \"AAAAE\" 자리별 누적 — 'AA' 자체 카운트 +1 (ans = 2)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "w[1]: 156",
          "ans: 2"
        ]
      },
      {
        "label": "i=2, 'A'(0) · 0…",
        "caption": "word = \"AAAAE\" 자리별 누적 — 'AAA' 자체 카운트 +1 (ans = 3)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "w[2]: 31",
          "ans: 3"
        ]
      },
      {
        "label": "i=3, 'A'(0) · 0…",
        "caption": "word = \"AAAAE\" 자리별 누적 — 'AAAA' 자체 카운트 +1 (ans = 4)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "w[3]: 6",
          "ans: 4"
        ]
      },
      {
        "label": "i=4, 'E'(1) · 1…",
        "caption": "word = \"AAAAE\" 자리별 누적 — 'AAAAA'(1개) 건너뛰고 'AAAAE'(+1) 도착 → 6 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "w[4]: 1",
          "ans: 6"
        ]
      }
    ]
  },
  "bf-vowel-dictionary--approach-2-early-dfs": {
    "title": "Approach 2 · 1차 개선 · 조기 종료(Early-Exit) 전위 DFS",
    "subtitle": "그래프 / 상태 공간 탐색 (O(5^L) 최악 / O(L))",
    "downloadHref": "/diagrams/drawio/bf-vowel-dictionary--approach-2-early-dfs.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-vowel-dictionary--approach-2-early-dfs\" name=\"조기 종료(Early-Exit) 전위 DFS\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (A, A, A, A)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"인접 노드 확장\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(L)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"방문 체크 + Frontier&lt;br/&gt;O(5^L) 최악\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 / 정점 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;1189\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "조기 종료(Early-Exit) 전위 DFS: 단어를 리스트에 저장하지 않고 카운터만 증가시키다가 목표 word를 만난 순간 true를 반환해 재귀를 즉시 탈출합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(5^L) 최악",
          "Space: O(L)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "리스트 저장 없이 카운터만 증가시키다 target 일치 시 즉시 true 반환.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그래프 / 상태 공간 탐색",
          "인접 노드 확장"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(5^L) 최악로 최종 출력(1189)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 1189",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "최악 경로 잔존: 'UUUUU' 입력 시 3,905회 호출 및 비교 비용 발생",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "최악 경로 잔존: 'UUUUU' 입력 시 3,90…"
        ]
      }
    ]
  },
  "bf-vowel-dictionary--approach-3-weights": {
    "title": "Approach 3 · 최적 풀이 · 자리별 서브트리 가중치 [781, 156, 31, 6, 1] 수식 (O(L))",
    "subtitle": "백트래킹 · 상태 공간 탐색 (O(L) / O(1))",
    "downloadHref": "/diagrams/drawio/bf-vowel-dictionary--approach-3-weights.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bf-vowel-dictionary--approach-3-weights\" name=\"자리별 서브트리 가중치 [781, 156, 31, 6, 1] 수식 (O(L))\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (A, A, A, A)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"백트래킹 · 상태 공간 탐색&lt;br/&gt;O(L)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;1189\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "자리별 서브트리 가중치 [781, 156, 31, 6, 1] 수식 (O(L)): 5진 트라이에서 각 깊이의 서브트리 크기 f(d) = 5·f(d+1) + 1 (781, 156, 31, 6, 1)을 이용해, 각 자리 문자의 인덱스만큼 서브트리를 건너뛰고 자기 자신(+1)을 더해 O(L)에 계산합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(L)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "5진 트라이 서브트리 크기 [781,156,31,6,1]로 idx * weights[i] + 1 누적.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "백트래킹 · 상태 공간 탐색",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(L)로 최종 출력(1189)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 1189",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "도출 설명 필요: 자리 가중치 점화식 w[i]=w[i+1]*K+1 유도 근거 제시 필수",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "도출 설명 필요: 자리 가중치 점화식 w[i]=w…"
        ]
      }
    ]
  },
  "greedy-gym-suit": {
    "title": "체육복 — 그리디 최적 선택 플로우",
    "subtitle": "크기 N+2 상태 배열 단일 스캔 (O(N))",
    "downloadHref": "/diagrams/drawio/greedy-gym-suit.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-gym-suit\" name=\"체육복\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 1, 1, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"그리디 최적 선택&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · 전 학생 1벌 설정",
        "caption": "clothes[1..5] (n+2 패딩 상태 배열) — 1번~5번 학생 초기 보유 벌수를 1로 초기화 (0·6번은 패딩)",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "students: 5",
          "needSuit: 0",
          "extra: 0"
        ]
      },
      {
        "label": "lost(-1) · rese…",
        "caption": "clothes[1..5] (도난·여벌 반영 직후) — lost=[2,4] 감산, reserve=[1,3,5] 가산 → 교집합 없이 [2,0,2,0,2]",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "needSuit: 2",
          "extra: 3"
        ]
      },
      {
        "label": "i = 2 (0벌) · 앞번…",
        "caption": "clothes[1..5] (앞번호 우선 대여) — clothes[1]==2 확인 → 1번에서 1벌 이동 (1→1, 2→1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "needSuit: 1",
          "extra: 2"
        ]
      },
      {
        "label": "i = 4 (0벌) · 앞번…",
        "caption": "clothes[1..5] (앞번호 우선 대여) — clothes[3]==2 확인 → 3번에서 1벌 이동 (3→1, 4→1)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "needSuit: 0",
          "extra: 1"
        ]
      },
      {
        "label": "집계 · clothes[i]…",
        "caption": "최종 보유 벌수 [1, 1, 1, 1, 2] — 1~5번 모두 1벌 이상 보유 → 총 5명 참여 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "answer: 5",
          "extraLeft: 1"
        ]
      }
    ]
  },
  "greedy-gym-suit--approach-2-set-sort": {
    "title": "Approach 2 · 1차 개선 · Set 차집합 + 정렬 후 앞번호 우선 대여",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) / O(N))",
    "downloadHref": "/diagrams/drawio/greedy-gym-suit--approach-2-set-sort.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-gym-suit--approach-2-set-sort\" name=\"Set 차집합 + 정렬 후 앞번호 우선 대여\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (1, 1, 1, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Set 차집합 + 정렬 후 앞번호 우선 대여: lost와 reserve의 교집합을 Set으로 먼저 소거하고, 남은 realLost를 오름차순 정렬한 뒤 s-1 → s+1 순으로 realReserve에서 제거합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "학번이 1..N 연속 정수인 점을 활용해 크기 N+2 상태 배열로 대체.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "Set·정렬 비용: Java에서 오토박싱과 HashSet 할당으로 배열 대비 5.88x 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "Set·정렬 비용: Java에서 오토박싱과 Has…"
        ]
      }
    ]
  },
  "greedy-gym-suit--approach-3-array": {
    "title": "Approach 3 · 최적 풀이 · 크기 N+2 상태 배열 단일 스캔",
    "subtitle": "고유 집합 (HashSet O(1)) (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/greedy-gym-suit--approach-3-array.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-gym-suit--approach-3-array\" name=\"크기 N+2 상태 배열 단일 스캔\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (1, 1, 1, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"집합 삽입 · 조회\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"고유 집합 (HashSet)&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"포함 여부 / 크기 조건?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "크기 N+2 상태 배열 단일 스캔: 모든 학생을 1벌로 초기화한 뒤 lost는 -1, reserve는 +1을 누적하면 교집합 학생은 자동으로 1이 됩니다. 1번부터 n번까지 0인 학생에게 i-1 → i+1 순으로 2인 여벌을 넘겨줍니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "크기 N+2 배열에 -1/+1 누적으로 교집합 상쇄와 오름차순 순회를 동시 해결.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "고유 집합 (HashSet O(1))",
          "집합 삽입 · 조회"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "연속 정수 제약: 학번이 희소하고 범위가 크면 Set+정렬(Approach 2) 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "연속 정수 제약: 학번이 희소하고 범위가 크면 S…"
        ]
      }
    ]
  },
  "greedy-joystick": {
    "title": "조이스틱 — 그리디 최적 선택 플로우",
    "subtitle": "단조 포인터 기반 연속 'A' 우회 O(N) (O(N))",
    "downloadHref": "/diagrams/drawio/greedy-joystick.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-joystick\" name=\"조이스틱\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (J, E, R, O)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"그리디 최적 선택&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;7\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "i=0 ('J') · 상하 …",
        "caption": "name = \"J E R O E N\" (길이 6) — J: min(9, 17)=9 · 꺾기 min(5, 0+5, 0+10)=5",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "vertical: 9",
          "minMove: 5"
        ]
      },
      {
        "label": "i=1 ('E') · 상하 …",
        "caption": "name = \"J E R O E N\" (길이 6) — E: min(4, 22)=4 · 꺾기 min(5, 2+4, 1+8)=5",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "vertical: 13",
          "minMove: 5"
        ]
      },
      {
        "label": "i=2 ('R') · 상하 …",
        "caption": "name = \"J E R O E N\" (길이 6) — R: min(17, 9)=9 (아래 방향 유리) · minMove=5 유지",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "vertical: 22",
          "minMove: 5"
        ]
      },
      {
        "label": "i=3 ('O') · 상하 …",
        "caption": "name = \"J E R O E N\" (길이 6) — O: min(14, 12)=12 · 꺾기 min(5, 6+2, 3+4)=5",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "vertical: 34",
          "minMove: 5"
        ]
      },
      {
        "label": "i=4 ('E') · 상하 …",
        "caption": "name = \"J E R O E N\" (길이 6) — E: +4 → 누적 vertical=38 · minMove=5 유지",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "vertical: 38",
          "minMove: 5"
        ]
      },
      {
        "label": "i=5 ('N') · 상하 …",
        "caption": "name = \"J E R O E N\" (길이 6) — N: min(13, 13)=13 → 상하 합계 51, 연속 'A' 없어 직진 5 유지",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "vertical: 51",
          "minMove: 5"
        ]
      }
    ]
  },
  "greedy-joystick--approach-2-turn-scan": {
    "title": "Approach 2 · 1차 개선 · 모든 중단점 (i, j) 쌍 꺾기 검사",
    "subtitle": "그래프 / 상태 공간 탐색 (O(N²) / O(1))",
    "downloadHref": "/diagrams/drawio/greedy-joystick--approach-2-turn-scan.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-joystick--approach-2-turn-scan\" name=\"모든 중단점 (i, j) 쌍 꺾기 검사\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (J, E, R, O)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"인접 노드 확장\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"방문 체크 + Frontier&lt;br/&gt;O(N²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 / 정점 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;7\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "모든 중단점 (i, j) 쌍 꺾기 검사: 0에서 오른쪽으로 i까지 처리하고, 나머지 구간 [i+1, N-1] 중 처음으로 'A'가 아닌 위치 next를 매번 선형 탐색해 왕복 비용을 계산합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N²)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "next 포인터를 `max(next, i+1)`로 단조 전진시켜 전체 문자열 1회만 스캔.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그래프 / 상태 공간 탐색",
          "인접 노드 확장"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N²)로 최종 출력(7)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 7",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "중복 'A' 스캔: 매 i마다 while 탐색 시 전부 'A'인 긴 입력에서 O(N²)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "중복 'A' 스캔: 매 i마다 while 탐색 시…"
        ]
      }
    ]
  },
  "greedy-joystick--approach-3-linear-turn": {
    "title": "Approach 3 · 최적 풀이 · 단조 포인터 기반 연속 'A' 우회 O(N)",
    "subtitle": "그리디 최적 선택 (O(N) / O(1))",
    "downloadHref": "/diagrams/drawio/greedy-joystick--approach-3-linear-turn.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-joystick--approach-3-linear-turn\" name=\"단조 포인터 기반 연속 'A' 우회 O(N)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (J, E, R, O)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"그리디 최적 선택&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;7\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "단조 포인터 기반 연속 'A' 우회 O(N): 상하 비용 누적과 동시에 다음 non-'A' 위치를 단조롭게 추적(next가 A 구간을 한 번만 건너뜀)하거나 N≤20 기준 O(N) 한 패스로 좌우 최솟값을 확정합니다. 실제로 위 루프에서도 while문이 지나간 'A' 구간의 i들은 next가 그대로 유지되거나 단조 전진하도록 포인터를 유지하면 엄밀한 O(N)이 됩니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "상하 비용 합산과 단조 `next` 포인터 우회 계산을 단일 루프로 통합.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그리디 최적 선택",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(7)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 7",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "경계 초기화 주의: `minMove = n - 1` 및 `next <= i` 단조 갱신 정확성 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "경계 초기화 주의: `minMove = n - 1…"
        ]
      }
    ]
  },
  "greedy-make-big-number": {
    "title": "큰 수 만들기 — 그리디 최적 선택 플로우",
    "subtitle": "단조 감소 스택 + 잔여 k 절단 (O(N))",
    "downloadHref": "/diagrams/drawio/greedy-make-big-number.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-make-big-number\" name=\"큰 수 만들기\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 9, 2, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"그리디 최적 선택&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;&quot;775841&quot;\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "스캔 1/4 · ch = '…",
        "caption": "number = \"1924\" (k = 2) — 스택이 비어 있으므로 '1' push → stack = ['1']",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "stack: 1",
          "rem (k): 2"
        ]
      },
      {
        "label": "스캔 2/4 · ch = '…",
        "caption": "number = \"1924\" (k = 2) — '1' < '9'이므로 '1' pop (rem 2 → 1) 후 '9' push → stack = ['9']",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "pop '1': 1",
          "rem (k): 1",
          "stack: 1"
        ]
      },
      {
        "label": "스캔 3/4 · ch = '…",
        "caption": "number = \"1924\" (k = 2) — top '9' >= '2'이므로 제거 없이 '2' push → stack = ['9', '2']",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "stack: 2",
          "rem (k): 1"
        ]
      },
      {
        "label": "스캔 4/4 · ch = '…",
        "caption": "number = \"1924\" (k = 2) — '2' < '4'이므로 '2' pop (rem 1 → 0 소진) 후 '4' push → stack = ['9', '4']",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "pop '2': 1",
          "rem (k): 0",
          "stack: 2"
        ]
      },
      {
        "label": "결과 확정 · rem == 0",
        "caption": "최종 선택 결과 (\"94\") — 잔여 k=0이므로 절삭 없이 \"94\" 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "rem (k): 0",
          "결과 자릿수: 2"
        ]
      }
    ]
  },
  "greedy-make-big-number--approach-2-digit-queues": {
    "title": "Approach 2 · 1차 개선 · 0~9 숫자별 인덱스 큐 + 이분/포인터 탐색",
    "subtitle": "스택 / 큐 버퍼 제어 (O(10 · N) / O(N))",
    "downloadHref": "/diagrams/drawio/greedy-make-big-number--approach-2-digit-queues.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-make-big-number--approach-2-digit-queues\" name=\"0~9 숫자별 인덱스 큐 + 이분/포인터 탐색\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (1, 9, 2, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(10 · N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;&quot;775841&quot;\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "0~9 숫자별 인덱스 큐 + 이분/포인터 탐색: 숫자 '9'부터 '0'까지 각 숫자의 등장 인덱스 리스트를 미리 모아두고, 현재 위치 이후면서 end 이하인 가장 큰 숫자를 찾습니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(10 · N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "큰 숫자부터 인덱스 조회 대신, 왼쪽부터 읽으며 작은 직전 문자를 pop하는 단일 스택 사용.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(10 · N)로 최종 출력(\"775841\")을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: \"775841\"",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "추가 메모리 증가: 큐 10개 생성·관리에 따른 객체 할당 오버헤드",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "추가 메모리 증가: 큐 10개 생성·관리에 따른 …"
        ]
      }
    ]
  },
  "greedy-make-big-number--approach-3-monotonic-stack": {
    "title": "Approach 3 · 최적 풀이 · 단조 감소 스택 + 잔여 k 절단",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/greedy-make-big-number--approach-3-monotonic-stack.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-make-big-number--approach-3-monotonic-stack\" name=\"단조 감소 스택 + 잔여 k 절단\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (1, 9, 2, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;&quot;775841&quot;\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "단조 감소 스택 + 잔여 k 절단: 스택을 단조 비증가(앞자리가 뒷자리보다 크거나 같음) 상태로 유지합니다. 새 문자가 top보다 크고 k > 0이면 pop하고, 모든 문자 처리 후 k가 남아있으면 뒤에서 k개를 잘라냅니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "top < cur일 때 k를 소모해 pop하고, 종료 후 top - rem 길이만 취함.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(\"775841\")을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: \"775841\"",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "스택 버퍼 공간: 결과 문자열 조립용 O(N) 배열(약 1~2MB) 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "스택 버퍼 공간: 결과 문자열 조립용 O(N) 배…"
        ]
      }
    ]
  },
  "greedy-lifeboat": {
    "title": "구명보트 — 그리디 최적 선택 플로우",
    "subtitle": "계수 배열(Counting) + 빈도 투 포인터 (O(N + W) (W ≤ 241))",
    "downloadHref": "/diagrams/drawio/greedy-lifeboat.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-lifeboat\" name=\"구명보트\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (50, 50, 70, 80)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"그리디 최적 선택&lt;br/&gt;O(N + W) (W ≤ 241)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "정렬 완료 · 양끝 포인터 …",
        "caption": "people 정렬 결과 [50, 50, 70, 80] (limit = 100) — left=0(50), right=3(80) 설정 · 최소+최대 조합부터 확인",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "boats: 0",
          "remaining: 4"
        ]
      },
      {
        "label": "비교 1 · 50 + 80 …",
        "caption": "people 정렬 결과 [50, 50, 70, 80] (limit = 100) — 80kg는 최경량 50kg와도 못 타므로 단독 탑승 → right=2",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "boats: 1",
          "remaining: 3"
        ]
      },
      {
        "label": "비교 2 · 50 + 70 …",
        "caption": "people 정렬 결과 [50, 50, 70, 80] (limit = 100) — 70kg 역시 50kg와 합 120 초과로 단독 탑승 → right=1",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "boats: 2",
          "remaining: 2"
        ]
      },
      {
        "label": "비교 3 · 50 + 50 …",
        "caption": "people 정렬 결과 [50, 50, 70, 80] (limit = 100) — 50+50 ≤ 100 성립 → 두 명 동반 탑승 (left=1, right=0)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "boats: 3",
          "remaining: 0"
        ]
      },
      {
        "label": "종료 · left > rig…",
        "caption": "최종 구출 보트 배치 (총 3대) — (50,50), (70), (80) 총 3대의 보트 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "boats: 3",
          "paired: 1"
        ]
      }
    ]
  },
  "greedy-lifeboat--approach-2-two-pointer": {
    "title": "Approach 2 · 1차 개선 · 정렬 + 양끝 투 포인터",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) / O(1) ~ O(log N))",
    "downloadHref": "/diagrams/drawio/greedy-lifeboat--approach-2-two-pointer.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-lifeboat--approach-2-two-pointer\" name=\"정렬 + 양끝 투 포인터\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (50, 50, 70, 80)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1) ~ O(log …\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(1) ~ O(log N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "정렬 + 양끝 투 포인터: 몸무게 오름차순 정렬 후 left=0, right=N-1에서 `people[left] + people[right] <= limit`이면 left++, 항상 right--와 boats++를 수행합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(1) ~ O(log N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "몸무게 범위가 40~240 고정 정수이므로 계수 배열 빈도 투 포인터로 가속.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(3)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 3",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "정렬·변형 비용: O(N log N) 정렬로 계수 방식 대비 Java 59.05x 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "정렬·변형 비용: O(N log N) 정렬로 계수…"
        ]
      }
    ]
  },
  "greedy-lifeboat--approach-3-counting": {
    "title": "Approach 3 · 최적 풀이 · 계수 배열(Counting) + 빈도 투 포인터",
    "subtitle": "그리디 최적 선택 (O(N + W) (W ≤ 241) / O(W))",
    "downloadHref": "/diagrams/drawio/greedy-lifeboat--approach-3-counting.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-lifeboat--approach-3-counting\" name=\"계수 배열(Counting) + 빈도 투 포인터\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (50, 50, 70, 80)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(W)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"그리디 최적 선택&lt;br/&gt;O(N + W) (W ≤ 2…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "계수 배열(Counting) + 빈도 투 포인터: 몸무게가 40..240 정수로 제한된다는 점을 이용해 크기 `limit + 1`의 빈도 배열에 카운트한 뒤, 값 도메인(40..limit)에서 양끝 투 포인터로 한 번에 `min(freq[left], freq[right])` 쌍씩 묶어 처리합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N + W) (W ≤ 241)",
          "Space: O(W)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "크기 241 빈도 배열에 집계 후 `min(freq[l], freq[r])` 쌍 일괄 페어링.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그리디 최적 선택",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N + W) (W ≤ 241)로 최종 출력(3)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 3",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "치역 제약 의존: 실수 몸무게 또는 대규모 치역 W에서는 정렬 투 포인터 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "치역 제약 의존: 실수 몸무게 또는 대규모 치역 …"
        ]
      }
    ]
  },
  "greedy-connect-islands": {
    "title": "섬 연결하기 — 그리디 최적 선택 플로우",
    "subtitle": "Kruskal + Union-Find (경로 압축 & 랭크) (O(E log E))",
    "downloadHref": "/diagrams/drawio/greedy-connect-islands.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-connect-islands\" name=\"섬 연결하기\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 ([0,1]…, [1,3]…, [0,2]…,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"그리디 최적 선택&lt;br/&gt;O(E log E)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · 간선 비용 오름차…",
        "caption": "정렬된 간선 costs ([u, v]:w) — 5개 간선을 비용 오름차순 정렬 · 4개 독립 집합으로 시작",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "total: 0",
          "picked: 0",
          "components: 4"
        ]
      },
      {
        "label": "간선 1 · [0, 1, 1…",
        "caption": "정렬된 간선 costs ([u, v]:w) — find(0) != find(1) → union(0, 1) 병합 ({0,1}, {2}, {3})",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "total: 1",
          "picked: 1",
          "components: 3"
        ]
      },
      {
        "label": "간선 2 · [1, 3, 1…",
        "caption": "정렬된 간선 costs ([u, v]:w) — find(1) != find(3) → union(1, 3) 병합 ({0,1,3}, {2})",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "total: 2",
          "picked: 2",
          "components: 2"
        ]
      },
      {
        "label": "간선 3 · [0, 2, 2…",
        "caption": "정렬된 간선 costs ([u, v]:w) — find(0) != find(2) → union(0, 2) 병합 · picked == 3 (n-1) 도달",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "total: 4",
          "picked: 3",
          "components: 1"
        ]
      },
      {
        "label": "조기 종료 · 잔여 간선 2…",
        "caption": "최종 MST 간선 선택 결과 — 컴포넌트 1개로 통합 완료 → [1,2]:5, [2,3]:8 확인 없이 4 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "total: 4",
          "picked: 3",
          "skipped: 2"
        ]
      }
    ]
  },
  "greedy-connect-islands--approach-2-prim-heap": {
    "title": "Approach 2 · 1차 개선 · 우선순위 큐 기반 Prim O(E log V)",
    "subtitle": "우선순위 큐 (Heap) (O(E log V) / O(V + E))",
    "downloadHref": "/diagrams/drawio/greedy-connect-islands--approach-2-prim-heap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-connect-islands--approach-2-prim-heap\" name=\"우선순위 큐 기반 Prim O(E log V)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 ([0,1]…, [1,3]…, [0,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 재정렬\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(V + E)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최소/최대 힙 유지&lt;br/&gt;O(E log V)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top(Peek) 기준 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "우선순위 큐 기반 Prim O(E log V): 0번 섬에서 시작해 인접 간선을 최소 힙에 넣고, 아직 트리에 포함되지 않은 가장 저렴한 섬을 반복 확장합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(E log V)",
          "Space: O(V + E)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "입력 간선 배열을 그대로 정렬해 Union-Find로 합치는 Kruskal로 전환.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "우선순위 큐 (Heap)",
          "Push / Pop 재정렬"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(E log V)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "할당 오버헤드: 인접 리스트·힙 노드 생성으로 Kruskal 대비 1.92~2.86x 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "할당 오버헤드: 인접 리스트·힙 노드 생성으로 K…"
        ]
      }
    ]
  },
  "greedy-connect-islands--approach-3-kruskal": {
    "title": "Approach 3 · 최적 풀이 · Kruskal + Union-Find (경로 압축 & 랭크)",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(E log E) / O(V) (입력 정렬 제외))",
    "downloadHref": "/diagrams/drawio/greedy-connect-islands--approach-3-kruskal.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-connect-islands--approach-3-kruskal\" name=\"Kruskal + Union-Find (경로 압축 &amp; 랭크)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 ([0,1]…, [1,3]…, [0,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(V) (입력 정렬 제…\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(V) (입력 정렬 제외)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Kruskal + Union-Find (경로 압축 & 랭크): 간선 배열 `costs`를 비용 오름차순으로 정렬한 뒤, Union-Find로 서로 다른 집합에 속한 두 섬을 잇는 간선만 선택하며 `n - 1`개가 채워지면 즉시 종료합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(E log E)",
          "Space: O(V) (입력 정렬 제외)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "비용 정렬 후 Path-Halving + Union-by-Rank로 n-1개 선택 시 조기 종료.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(E log E)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "원본 변형 주의: Arrays.sort가 호출자 costs 순서를 바꾸므로 불변 시 복사 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "원본 변형 주의: Arrays.sort가 호출자 …"
        ]
      }
    ]
  },
  "greedy-speed-camera": {
    "title": "단속카메라 — 그리디 최적 선택 플로우",
    "subtitle": "진출점(exit) 오름차순 정렬 + 단일 카메라 포인터 (O(N log N))",
    "downloadHref": "/diagrams/drawio/greedy-speed-camera.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-speed-camera\" name=\"단속카메라\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 ([-20,…, [-18,…, [-14,…,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"그리디 최적 선택&lt;br/&gt;O(N log N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "정렬 · 진출점(exit) …",
        "caption": "routes 정렬 결과 — route[1] 기준 오름차순 정렬 후 센티넬 camPos = -30001 초기화",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "cameras: 0",
          "camPos: -30001"
        ]
      },
      {
        "label": "차량 1/4 · [-20, …",
        "caption": "routes 순회 — 진입 -20 > camPos(-30001) → 진출점 -15에 1번 카메라 설치",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "cameras: 1",
          "camPos: -15"
        ]
      },
      {
        "label": "차량 2/4 · [-18, …",
        "caption": "routes 순회 — 진입 -18 <= camPos(-15)이므로 기존 카메라로 단속 완료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "cameras: 1",
          "camPos: -15"
        ]
      },
      {
        "label": "차량 3/4 · [-14, …",
        "caption": "routes 순회 — 진입 -14 > camPos(-15) → 진출점 -5에 2번 카메라 설치",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "cameras: 2",
          "camPos: -5"
        ]
      },
      {
        "label": "차량 4/4 · [-5, -…",
        "caption": "routes 순회 — 진입 -5 <= camPos(-5) 경계 일치로 추가 설치 없이 단속",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "cameras: 2",
          "camPos: -5"
        ]
      },
      {
        "label": "결과 확정 · 총 2대 반환",
        "caption": "단속 완료 (cameras = 2) — 위치 -15, -5의 카메라 2대로 전체 4대 단속 완료 → 2 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "cameras: 2",
          "camPos: -5"
        ]
      }
    ]
  },
  "greedy-speed-camera--approach-2-start-sort": {
    "title": "Approach 2 · 1차 개선 · 진입점(entry) 오름차순 정렬 + 교집합 끝점 축소",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) / O(1) ~ O(N))",
    "downloadHref": "/diagrams/drawio/greedy-speed-camera--approach-2-start-sort.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-speed-camera--approach-2-start-sort\" name=\"진입점(entry) 오름차순 정렬 + 교집합 끝점 축소\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 ([-20,…, [-18,…, [-1…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1) ~ O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(1) ~ O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "진입점(entry) 오름차순 정렬 + 교집합 끝점 축소: 진입 지점 기준으로 정렬한 뒤, 현재 카메라 그룹의 유효 끝점 `curEnd`를 유지하며 다음 구간이 겹치면 `curEnd = min(curEnd, route[1])`로 좁혀 나갑니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(1) ~ O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "진출점(exit) 단일 키 정렬로 바꾸면 교집합 축소 없이 camPos만 비교.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "실측 열세: 2중 비교자로 인해 진출점 정렬 대비 Java 2.24x / Python 2.15x 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "실측 열세: 2중 비교자로 인해 진출점 정렬 대비…"
        ]
      }
    ]
  },
  "greedy-speed-camera--approach-3-end-sort": {
    "title": "Approach 3 · 최적 풀이 · 진출점(exit) 오름차순 정렬 + 단일 카메라 포인터",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N log N) / O(1) extra (정렬 제외))",
    "downloadHref": "/diagrams/drawio/greedy-speed-camera--approach-3-end-sort.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"greedy-speed-camera--approach-3-end-sort\" name=\"진출점(exit) 오름차순 정렬 + 단일 카메라 포인터\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 ([-20,…, [-18,…, [-1…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1) extra (정…\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(1) extra (정렬 …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "진출점(exit) 오름차순 정렬 + 단일 카메라 포인터: 진출 지점 `route[1]` 기준으로 오름차순 정렬하고 `camPos = -30001`로 시작합니다. `route[0] > camPos`인 차량을 만날 때마다 `cameras++` 하고 `camPos = route[1]`로 갱신합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N log N)",
          "Space: O(1) extra (정렬 제외)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "exit 오름차순 정렬 후 미단속(entry > camPos) 구간만 exit에 카메라 배치.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N log N)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "원본 배열 변형: Java Arrays.sort 사용 시 호출자 배열 순서가 변경됨",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "원본 배열 변형: Java Arrays.sort …"
        ]
      }
    ]
  },
  "dp-express-with-n": {
    "title": "N으로 표현 — 동적 계획법 상태 전이 플로우",
    "subtitle": "대칭 분할(i ≤ k/2) + 전역 중복 제거(seen) DP (O(중복 제거된 부분집합 곱))",
    "downloadHref": "/diagrams/drawio/dp-express-with-n.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-express-with-n\" name=\"N으로 표현\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (k=1, k=2, k=3, k=4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"동적 계획법 상태 전이&lt;br/&gt;O(중복 제거된 부분집합 곱)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "k = 1 · 이어붙이기 {…",
        "caption": "사용 횟수 k별 집합 dp[1..4] (N=5, target=12) — 5 != 12 → dp[1] = {5}, seen = {5} 기록",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "dp[1]_size: 1",
          "seen_total: 1",
          "has_12: 0"
        ]
      },
      {
        "label": "k = 2 · 55 및 dp…",
        "caption": "사용 횟수 k별 집합 dp[1..4] (N=5, target=12) — dp[2] = {55, 10, 0, 25, 1} 생성, 12 미포함",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "concat: 55",
          "dp[2]_size: 5",
          "seen_total: 6"
        ]
      },
      {
        "label": "k = 3 · 555 및 d…",
        "caption": "사용 횟수 k별 집합 dp[1..4] (N=5, target=12) — 555 및 60, 50, 275, 11 등 신규 값만 seen 차집합으로 dp[3] 적재",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "55+5: 60",
          "55-5: 50",
          "dp[3]_new: 17"
        ]
      },
      {
        "label": "k = 4 · 분할 i=1 …",
        "caption": "사용 횟수 k별 집합 dp[1..4] (N=5, target=12) — dp[1]={5}와 dp[3]의 60 조합 중 60 / 5 = 12 발견 → (55 + 5) / 5",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "60/5: 12",
          "target: 12",
          "k: 4"
        ]
      },
      {
        "label": "조기 종료 · number(…",
        "caption": "사용 횟수 k별 집합 dp[1..4] (N=5, target=12) — 12 == number 확인 순간 dp[2]×dp[2] 및 k=5..8 탐색 없이 즉시 종료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[2]x[2]_skip: 0",
          "found_k: 4"
        ]
      },
      {
        "label": "결과 반환 · 최소 횟수 4…",
        "caption": "최소 사용 횟수 k = 4 확정 — 5를 최소 4번 사용해 12 표현 완료 → 4 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "answer: 4"
        ]
      }
    ]
  },
  "dp-express-with-n--approach-2-set-dp": {
    "title": "Approach 2 · 1차 개선 · 기본 집합 분할 DP (dp[1..8])",
    "subtitle": "고유 집합 (HashSet O(1)) (O(Σ |dp[i]| · |dp[k-i]|) / O(Σ |dp[k]|))",
    "downloadHref": "/diagrams/drawio/dp-express-with-n--approach-2-set-dp.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-express-with-n--approach-2-set-dp\" name=\"기본 집합 분할 DP (dp[1..8])\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (k=1, k=2, k=3, k=4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"집합 삽입 · 조회\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(Σ |dp[k]|)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"고유 집합 (HashSet)&lt;br/&gt;O(Σ |dp[i]| · |…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"포함 여부 / 크기 조건?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "기본 집합 분할 DP (dp[1..8]): k=1부터 8까지 각 `dp[k]`에 N을 k번 이어붙인 수를 넣고, `i=1..k-1`에 대해 `dp[i] × dp[k-i]`의 4칙연산 결과를 모두 삽입합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(Σ |dp[i]| · |dp[k-i]|)",
          "Space: O(Σ |dp[k]|)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "k=1..8 집합 dp[k]에 이어붙이기 수와 dp[i] × dp[k-i] 4칙연산 결과를 누적.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "고유 집합 (HashSet O(1))",
          "집합 삽입 · 조회"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(Σ |dp[i]| · |dp[k-i]|)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "중복 연산 비대: 대칭 쌍 재계산 및 기출현 값 재삽입으로 k=8 연산량 증가",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "중복 연산 비대: 대칭 쌍 재계산 및 기출현 값 …"
        ]
      }
    ]
  },
  "dp-express-with-n--approach-3-pruned-dp": {
    "title": "Approach 3 · 최적 풀이 · 대칭 분할(i ≤ k/2) + 전역 중복 제거(seen) DP",
    "subtitle": "고유 집합 (HashSet O(1)) (O(중복 제거된 부분집합 곱) / O(|seen|))",
    "downloadHref": "/diagrams/drawio/dp-express-with-n--approach-3-pruned-dp.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-express-with-n--approach-3-pruned-dp\" name=\"대칭 분할(i ≤ k/2) + 전역 중복 제거(seen) DP\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (k=1, k=2, k=3, k=4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"집합 삽입 · 조회\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(|seen|)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"고유 집합 (HashSet)&lt;br/&gt;O(중복 제거된 부분집합 곱)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"포함 여부 / 크기 조건?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "대칭 분할(i ≤ k/2) + 전역 중복 제거(seen) DP: 1) `i`를 `1..k/2`까지만 순회하고 `-`, `/`만 양방향(`a-b, b-a, a/b, b/a`)을 계산하며, 2) 이미 더 작은 횟수 `1..k-1`에서 등장한 값은 전역 `seen` 집합으로 걸러내 `dp[k]`에는 '최소 횟수가 정확히 k인 새 값'만 남깁니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(중복 제거된 부분집합 곱)",
          "Space: O(|seen|)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "i ≤ k/2 대칭 축소(-, /만 양방향) + 전역 seen 필터로 최소 횟수 신규 값만 적재.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "고유 집합 (HashSet O(1))",
          "집합 삽입 · 조회"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(중복 제거된 부분집합 곱)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "전역 집합 추가: seen Set 1개가 필요하나 전체 메모리 사용량은 오히려 감소",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "전역 집합 추가: seen Set 1개가 필요하나…"
        ]
      }
    ]
  },
  "dp-integer-triangle": {
    "title": "정수 삼각형 — 동적 계획법 상태 전이 플로우",
    "subtitle": "아래 → 위 1D 롤링 배열 DP (O(H) 공간) (O(H²))",
    "downloadHref": "/diagrams/drawio/dp-integer-triangle.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-integer-triangle\" name=\"정수 삼각형\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (r0:[7], r1:[3…, r2:[8…,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"동적 계획법 상태 전이&lt;br/&gt;O(H²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;30\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · 바닥 행(i=4)…",
        "caption": "삼각형 행 진행 (아래 → 위 1D DP) — 원본 triangle 보존을 위해 마지막 행을 1D 배열 dp[0..4]에 복사",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "dp[0]: 4",
          "dp[1]: 5",
          "dp[2]: 2"
        ]
      },
      {
        "label": "i = 3 · [2, 7, …",
        "caption": "삼각형 행 진행 (아래 → 위 1D DP) — 2+max(4,5)=7, 7+max(5,2)=12, 4+max(2,6)=10, 4+max(6,5)=10",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[0]: 7",
          "dp[1]: 12",
          "dp[2]: 10"
        ]
      },
      {
        "label": "i = 2 · [8, 1, …",
        "caption": "삼각형 행 진행 (아래 → 위 1D DP) — 8+max(7,12)=20, 1+max(12,10)=13, 0+max(10,10)=10",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[0]: 20",
          "dp[1]: 13",
          "dp[2]: 10"
        ]
      },
      {
        "label": "i = 1 · [3, 8] …",
        "caption": "삼각형 행 진행 (아래 → 위 1D DP) — 3+max(20,13)=23, 8+max(13,10)=21",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[0]: 23",
          "dp[1]: 21"
        ]
      },
      {
        "label": "i = 0 · 꼭대기 [7]…",
        "caption": "최대 경로 합 dp[0] = 30 확정 — 7 + max(23, 21) = 30 확정 · 경계 분기 없이 dp[0] 즉시 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "dp[0]: 30"
        ]
      }
    ]
  },
  "dp-integer-triangle--approach-2-2d-dp": {
    "title": "Approach 2 · 1차 개선 · Bottom-Up 2D 테이블 DP (위 → 아래)",
    "subtitle": "DP 상태 테이블 전이 (O(H²) / O(H²))",
    "downloadHref": "/diagrams/drawio/dp-integer-triangle--approach-2-2d-dp.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-integer-triangle--approach-2-2d-dp\" name=\"Bottom-Up 2D 테이블 DP (위 → 아래)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (r0:[7], r1:[3…, r2:…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"부분 문제 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(H²)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DP 테이블 점화식&lt;br/&gt;O(H²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 계산 완료?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;30\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Bottom-Up 2D 테이블 DP (위 → 아래): 위 행부터 아래 행으로 내려오며 좌측 끝(`j=0`), 우측 끝(`j=i`), 내부(`1..i-1`)를 나누어 누적 최댓값을 구한 뒤 마지막 행의 `max`를 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(H²)",
          "Space: O(H²)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "바닥 행에서 꼭대기로 올라가는 1D 롤링 배열로 전환해 경계 분기·2D 테이블 제거.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "DP 상태 테이블 전이",
          "부분 문제 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(H²)로 최종 출력(30)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 30",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "경계 분기·메모리: 양 끝 예외 처리와 O(H²) 배열 할당 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "경계 분기·메모리: 양 끝 예외 처리와 O(H²)…"
        ]
      }
    ]
  },
  "dp-integer-triangle--approach-3-1d-bottom-up": {
    "title": "Approach 3 · 최적 풀이 · 아래 → 위 1D 롤링 배열 DP (O(H) 공간)",
    "subtitle": "DP 상태 테이블 전이 (O(H²) / O(H))",
    "downloadHref": "/diagrams/drawio/dp-integer-triangle--approach-3-1d-bottom-up.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-integer-triangle--approach-3-1d-bottom-up\" name=\"아래 → 위 1D 롤링 배열 DP (O(H) 공간)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (r0:[7], r1:[3…, r2:…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"부분 문제 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(H)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DP 테이블 점화식&lt;br/&gt;O(H²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 계산 완료?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;30\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "아래 → 위 1D 롤링 배열 DP (O(H) 공간): 마지막 행을 복사해 `dp[0..H-1]`로 초기화한 뒤, `H-2`행부터 `0`행까지 거슬러 올라가며 `dp[j] = row[j] + max(dp[j], dp[j+1])`로 제자리 갱신해 `dp[0]`을 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(H²)",
          "Space: O(H)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "바닥 행 복사 후 아래→위 순방향 갱신(`dp[j] = row[j] + max(dp[j], dp[j+1])`).",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "DP 상태 테이블 전이",
          "부분 문제 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(H²)로 최종 출력(30)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 30",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "경로 역추적 불가: 밟은 숫자 경로 출력 시 2D 테이블 또는 선택 비트 기록 추가 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "경로 역추적 불가: 밟은 숫자 경로 출력 시 2D…"
        ]
      }
    ]
  },
  "dp-way-to-school": {
    "title": "등굣길 — 동적 계획법 상태 전이 플로우",
    "subtitle": "1D 롤링 배열 DP (O(M) 공간) (O(M · N))",
    "downloadHref": "/diagrams/drawio/dp-way-to-school.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-way-to-school\" name=\"등굣길\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 0, 0, 0)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"동적 계획법 상태 전이&lt;br/&gt;O(M · N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · dp[1] = 1",
        "caption": "dp[1..4] (1D 롤링 배열) — 1-indexed 패딩 배열 생성 후 시작점 dp[1]=1 설정",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "row: 1",
          "puddles: 1",
          "dp[4]: 0"
        ]
      },
      {
        "label": "r=1 행 순회 · c=1.…",
        "caption": "dp[1..4] (1D 롤링 배열) — 1행에는 웅덩이가 없어 오른쪽으로 경로 수 1씩 전파",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "row: 1",
          "dp[2]: 1",
          "dp[4]: 1"
        ]
      },
      {
        "label": "r=2, c=2 · 웅덩이 …",
        "caption": "dp[1..4] (1D 롤링 배열) — blocked[2][2] 감지 → 기존 dp[2]=1을 0으로 덮어써 차단",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "row: 2",
          "dp[2]: 0",
          "dp[4]: 1"
        ]
      },
      {
        "label": "r=2, c=3..4 · 우…",
        "caption": "dp[1..4] (1D 롤링 배열) — c=3: 1+0=1, c=4: 1(위)+1(왼)=2 갱신",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "row: 2",
          "dp[3]: 1",
          "dp[4]: 2"
        ]
      },
      {
        "label": "r=3, c=1..3 · 3…",
        "caption": "dp[1..4] (1D 롤링 배열) — c=2: 0(위)+1(왼)=1, c=3: 1(위)+1(왼)=2 누적",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "row: 3",
          "dp[2]: 1",
          "dp[3]: 2"
        ]
      },
      {
        "label": "r=3, c=4 · 학교 (…",
        "caption": "dp[1..4] (최종 결과) — dp[4] = (2 + 2) % MOD = 4 → 총 4가지 경로 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "row: 3",
          "dp[4]: 4",
          "answer: 4"
        ]
      }
    ]
  },
  "dp-way-to-school--approach-2-2d-dp": {
    "title": "Approach 2 · 1차 개선 · Bottom-Up 2D 격자 DP (1-indexed 패딩)",
    "subtitle": "DP 상태 테이블 전이 (O(M · N) / O(M · N))",
    "downloadHref": "/diagrams/drawio/dp-way-to-school--approach-2-2d-dp.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-way-to-school--approach-2-2d-dp\" name=\"Bottom-Up 2D 격자 DP (1-indexed 패딩)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (1, 0, 0, 0)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"부분 문제 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(M · N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DP 테이블 점화식&lt;br/&gt;O(M · N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 계산 완료?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Bottom-Up 2D 격자 DP (1-indexed 패딩): `dp[n+1][m+1]`을 0으로 초기화하고 `dp[1][1] = 1`을 둔 뒤, 웅덩이가 아닌 모든 `(r, c)`에 대해 `dp[r][c] = (dp[r-1][c] + dp[r][c-1]) % MOD`를 채웁니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(M · N)",
          "Space: O(M · N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "0번 행·열 패딩으로 경계 분기를 없앤 뒤 1D 롤링 배열로 축소.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "DP 상태 테이블 전이",
          "부분 문제 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(M · N)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "불필요한 공간: O(M·N) 2차원 테이블 할당으로 1D 대비 1.08~1.33x 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "불필요한 공간: O(M·N) 2차원 테이블 할당으…"
        ]
      }
    ]
  },
  "dp-way-to-school--approach-3-1d-dp": {
    "title": "Approach 3 · 최적 풀이 · 1D 롤링 배열 DP (O(M) 공간)",
    "subtitle": "DP 상태 테이블 전이 (O(M · N) / O(M))",
    "downloadHref": "/diagrams/drawio/dp-way-to-school--approach-3-1d-dp.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-way-to-school--approach-3-1d-dp\" name=\"1D 롤링 배열 DP (O(M) 공간)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (1, 0, 0, 0)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"부분 문제 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(M)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DP 테이블 점화식&lt;br/&gt;O(M · N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 계산 완료?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "1D 롤링 배열 DP (O(M) 공간): 길이 `m + 1`의 1차원 배열 `dp`를 두고 `dp[1] = 1`로 시작한 뒤, 행 `r = 1..n`, 열 `c = 1..m`을 순회하며 웅덩이면 `dp[c] = 0`, 아니면 `dp[c] = (dp[c] + dp[c-1]) % MOD`로 갱신합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(M · N)",
          "Space: O(M)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "`dp[c]`(위 칸)와 `dp[c-1]`(왼쪽 칸)만 유지하는 길이 M+1 1D 롤링 배열 적용.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "DP 상태 테이블 전이",
          "부분 문제 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(M · N)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "잔존값 주의: 웅덩이 셀에서 `dp[c] = 0` 명시 초기화 누락 시 오답",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "잔존값 주의: 웅덩이 셀에서 `dp[c] = 0`…"
        ]
      }
    ]
  },
  "dp-arithmetic-operations": {
    "title": "사칙연산 — 동적 계획법 상태 전이 플로우",
    "subtitle": "역방향 부호전환 O(N) DP (O(1) 공간) (O(N))",
    "downloadHref": "/diagrams/drawio/dp-arithmetic-operations.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-arithmetic-operations\" name=\"사칙연산\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, -, 3, +)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"동적 계획법 상태 전이&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "len=1 · 단일 숫자 기…",
        "caption": "arr = [\"1\", \"-\", \"3\", \"+\", \"5\", \"-\", \"8\"] — 피연산자 4개 구간 [i, i]의 maxDp = minDp = nums[i] 초기화",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "dp[0][0]: 1",
          "dp[1][1]: 3",
          "dp[2][2]: 5"
        ]
      },
      {
        "label": "len=2 · 인접 2항 구…",
        "caption": "arr = [\"1\", \"-\", \"3\", \"+\", \"5\", \"-\", \"8\"] — 길이 2 구간은 분할점이 1개뿐이므로 max == min 확정",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "[0,1] (1-3): -2",
          "[1,2] (3+5): 8",
          "[2,3] (5-8): -3"
        ]
      },
      {
        "label": "len=3 · 구간 [0, …",
        "caption": "arr = [\"1\", \"-\", \"3\", \"+\", \"5\", \"-\", \"8\"] — 분할점 k=0(-7)과 k=1(3) 비교 → max[0][2]=3, min[0][2]=-7",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "k=0: 1-(3+5): -7",
          "k=1: (1-3)+5: 3",
          "max[0][2]: 3"
        ]
      },
      {
        "label": "len=3 · 구간 [1, …",
        "caption": "arr = [\"1\", \"-\", \"3\", \"+\", \"5\", \"-\", \"8\"] — 두 분할 모두 0 → 구간 [1, 3]의 최솟값 0 확보",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "k=1: 3+(5-8): 0",
          "k=2: (3+5)-8: 0",
          "max[1][3]: 0"
        ]
      },
      {
        "label": "len=4 · 전체 [0, …",
        "caption": "arr = [\"1\", \"-\", \"3\", \"+\", \"5\", \"-\", \"8\"] — k=0에서 max[0][0] - min[1][3] = 1 - 0 = 1 최댓값 도출",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "k=0: 1-min[1][3]: 1",
          "k=1: -2+(-3): -5",
          "k=2: max[0][2]-8: -5"
        ]
      },
      {
        "label": "결과 반환 · maxDp[0…",
        "caption": "최적 괄호 식: 1 - (3 + 5 - 8) = 1 — minDp 추적으로 뺄셈 뒤 최소화로 최종 최댓값 1 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "maxDp[0][3]: 1",
          "minDp[0][3]: -15"
        ]
      }
    ]
  },
  "dp-arithmetic-operations--approach-2-interval-dp": {
    "title": "Approach 2 · 1차 개선 (정석) · Bottom-Up 구간 DP (maxDp / minDp 쌍)",
    "subtitle": "DP 상태 테이블 전이 (O(N³) / O(N²))",
    "downloadHref": "/diagrams/drawio/dp-arithmetic-operations--approach-2-interval-dp.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-arithmetic-operations--approach-2-interval-dp\" name=\"Bottom-Up 구간 DP (maxDp / minDp 쌍)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 (정석) · 입력 (1, -, 3, +)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"부분 문제 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N²)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DP 테이블 점화식&lt;br/&gt;O(N³)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 계산 완료?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Bottom-Up 구간 DP (maxDp / minDp 쌍): 구간 길이 `len = 2..N`, 시작점 `i`, 분할점 `k`를 순회하며 덧셈·뺄셈 부호 규칙에 따라 `maxDp[i][j]`와 `minDp[i][j]`를 동시에 채웁니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N³)",
          "Space: O(N²)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "모든 구간 [i, j]의 maxDp와 minDp를 함께 갱신해 뺄셈 부호 반전에 대응.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "DP 상태 테이블 전이",
          "부분 문제 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N³)로 최종 출력(1)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 1",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "대규모 한계: O(N³) 시간·O(N²) 공간으로 N=10,000 규모에는 부적합",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "대규모 한계: O(N³) 시간·O(N²) 공간으로…"
        ]
      }
    ]
  },
  "dp-arithmetic-operations--approach-3-linear-suffix": {
    "title": "Approach 3 · 최적 풀이 · 역방향 부호전환 O(N) DP (O(1) 공간)",
    "subtitle": "DP 상태 테이블 전이 (O(N) / O(1))",
    "downloadHref": "/diagrams/drawio/dp-arithmetic-operations--approach-3-linear-suffix.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-arithmetic-operations--approach-3-linear-suffix\" name=\"역방향 부호전환 O(N) DP (O(1) 공간)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (1, -, 3, +)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"부분 문제 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DP 테이블 점화식&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 계산 완료?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "역방향 부호전환 O(N) DP (O(1) 공간): 수식을 뒤에서 앞으로 읽으며 다음 `'-'` 전까지의 `+` 합 `sumVal`을 모으고, `'-'`를 만날 때마다 괄호 닫기 위치 3가지(`-(num+sum+tail)`, `-(num+sum)+tail`, `-num+sum+tail`)로 `minVal`과 `maxVal`을 O(1)에 전이합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "역방향 순회 중 '-'마다 괄호 경계 3가지 전이로 minVal/maxVal을 O(1)에 갱신.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "DP 상태 테이블 전이",
          "부분 문제 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(1)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 1",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "연산 제약 의존: 곱셈(*)이나 수식 문자열 복원 요구 시 구간 DP로 복귀 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "연산 제약 의존: 곱셈(*)이나 수식 문자열 복원…"
        ]
      }
    ]
  },
  "dp-thievery": {
    "title": "도둑질 — 동적 계획법 상태 전이 플로우",
    "subtitle": "O(1) 공간 롤링 변수 2회 (`robLinear(0, N-1)` vs `robLinear(1, N)`) (O(N))",
    "downloadHref": "/diagrams/drawio/dp-thievery.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-thievery\" name=\"도둑질\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 2, 3, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"동적 계획법 상태 전이&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;20\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Case A [0..2] ·…",
        "caption": "money = [1, 2, 3, 1] · 0..N-2 구간 — 마지막 집 제외 · 0번 집(1) 선택 → cur = max(0, 0+1) = 1",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "prev2: 0",
          "prev1: 1",
          "caseA: 1"
        ]
      },
      {
        "label": "Case A [0..2] ·…",
        "caption": "money = [1, 2, 3, 1] · 0..N-2 구간 — 1번 집(2) 선택 우세 → cur = max(1, 0+2) = 2",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "prev2: 1",
          "prev1: 2",
          "caseA: 2"
        ]
      },
      {
        "label": "Case A [0..2] ·…",
        "caption": "money = [1, 2, 3, 1] · 0..N-2 구간 — 0번(1)+2번(3)=4 vs 1번(2) → Case A 최댓값 4 확정",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "prev2: 2",
          "prev1: 4",
          "caseA: 4"
        ]
      },
      {
        "label": "Case B [1..3] ·…",
        "caption": "money = [1, 2, 3, 1] · 1..N-1 구간 — 0번 집 제외 · 1번 집(2) 선택으로 두 번째 패스 시작",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "prev2: 0",
          "prev1: 2",
          "caseA: 4"
        ]
      },
      {
        "label": "Case B [1..3] ·…",
        "caption": "money = [1, 2, 3, 1] · 1..N-1 구간 — 2번 집(3) vs 1번 집(2) → cur = 3 갱신",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "prev2: 2",
          "prev1: 3",
          "caseA: 4"
        ]
      },
      {
        "label": "Case B [1..3] ·…",
        "caption": "최종 선택 결과 (max(Case A, Case B)) — Case B cur = max(3, 2+1) = 3 → max(4, 3) = 4 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "caseA: 4",
          "caseB: 3",
          "max: 4"
        ]
      }
    ]
  },
  "dp-thievery--approach-2-1d-array": {
    "title": "Approach 2 · 1차 개선 · 선형 1D DP 배열 2회 (`dp1[0..N-2]`, `dp2[1..N-1]`)",
    "subtitle": "DP 상태 테이블 전이 (O(N) / O(N))",
    "downloadHref": "/diagrams/drawio/dp-thievery--approach-2-1d-array.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-thievery--approach-2-1d-array\" name=\"선형 1D DP 배열 2회 (`dp1[0..N-2]`, `dp2[1..N-1]`)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (1, 2, 3, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"부분 문제 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DP 테이블 점화식&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 계산 완료?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;20\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "선형 1D DP 배열 2회 (`dp1[0..N-2]`, `dp2[1..N-1]`): 길이 N 배열 `dp1`(0번 포함 가능, N-1 제외)과 `dp2`(0번 제외, N-1 포함 가능)를 각각 채운 뒤 `max(dp1[N-2], dp2[N-1])`을 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "직전 2개 상태(dp[i-1], dp[i-2])만 참조하므로 롤링 변수 2개로 축소.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "DP 상태 테이블 전이",
          "부분 문제 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(20)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 20",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "대용량 배열 할당: N=10⁶ 기준 O(N) 힙 메모리 사용으로 O(1) 대비 1.86~3.57x 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "대용량 배열 할당: N=10⁶ 기준 O(N) 힙 …"
        ]
      }
    ]
  },
  "dp-thievery--approach-3-o1-rolling": {
    "title": "Approach 3 · 최적 풀이 · O(1) 공간 롤링 변수 2회 (`robLinear(0, N-1)` vs `robLinear(1, N)`)",
    "subtitle": "동적 계획법 상태 전이 (O(N) / O(1))",
    "downloadHref": "/diagrams/drawio/dp-thievery--approach-3-o1-rolling.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dp-thievery--approach-3-o1-rolling\" name=\"O(1) 공간 롤링 변수 2회 (`robLinear(0, N-1)` vs `robLinear(1, N)`)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (1, 2, 3, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"동적 계획법 상태 전이&lt;br/&gt;O(N)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;20\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "O(1) 공간 롤링 변수 2회 (`robLinear(0, N-1)` vs `robLinear(1, N)`): 선형 구간 `[start, end)`의 최대 도둑질 금액을 구하는 헬퍼 `robLinear`를 `prev2, prev1` 두 변수만으로 구현해 `(0, N-1)`과 `(1, N)` 두 구간을 각각 계산합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N)",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "robLinear(start, end) 헬퍼와 prev2/prev1 두 변수로 두 구간 중복 제거.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "동적 계획법 상태 전이",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N)로 최종 출력(20)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 20",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "경로 복원 불가: 선택된 집 인덱스 목록이 필요하면 O(N) 배열 유지 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "경로 복원 불가: 선택된 집 인덱스 목록이 필요하…"
        ]
      }
    ]
  },
  "dfs-target-number": {
    "title": "타겟 넘버 — DFS / BFS 그래프 탐색 플로우",
    "subtitle": "부분집합 합 0/1 배낭 DP (O(N · P) (P = (S + target) / 2 ≤ 1,000))",
    "downloadHref": "/diagrams/drawio/dfs-target-number.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dfs-target-number\" name=\"타겟 넘버\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 1, 1, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DFS / BFS 그래프 탐색&lt;br/&gt;O(N · P) (P = (S + target) / 2 ≤ 1,000)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "수식 환원 · P = (5 …",
        "caption": "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP) — 양수(+) 합 P=4 부분집합 개수로 환원, dp[0]=1 기저 초기화",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "dp[0]: 1",
          "dp[1]: 0",
          "dp[2]: 0"
        ]
      },
      {
        "label": "원소 1/5 (num=1) …",
        "caption": "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP) — s=4..1 역순 순회 → dp[1] += dp[0] (합 1인 조합 1개)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[0]: 1",
          "dp[1]: 1",
          "dp[2]: 0"
        ]
      },
      {
        "label": "원소 2/5 (num=1) …",
        "caption": "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP) — dp[2]=1, dp[1]=2 (파스칼 삼각형 2행 누적)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[0]: 1",
          "dp[1]: 2",
          "dp[2]: 1"
        ]
      },
      {
        "label": "원소 3/5 (num=1) …",
        "caption": "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP) — dp[3]=1, dp[2]=3, dp[1]=3 갱신",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[0]: 1",
          "dp[1]: 3",
          "dp[2]: 3"
        ]
      },
      {
        "label": "원소 4/5 (num=1) …",
        "caption": "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP) — dp[4]=1 최초 도달 (앞 4개 모두 + 선택)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dp[0]: 1",
          "dp[1]: 4",
          "dp[2]: 6"
        ]
      },
      {
        "label": "원소 5/5 (num=1) …",
        "caption": "numbers = [1, 1, 1, 1, 1] (0/1 배낭 DP) — dp[4] += dp[3] → 1 + 4 = 5 누적 완료",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "dp[1]: 5",
          "dp[2]: 10",
          "dp[3]: 10"
        ]
      }
    ]
  },
  "dfs-target-number--approach-2-dfs-pruned": {
    "title": "Approach 2 · 1차 개선 · 잔여 누적합(Suffix Sum) 가지치기 DFS",
    "subtitle": "그래프 / 상태 공간 탐색 (O(2^N) 최악 (평균 탐색 노드 감소) / O(N))",
    "downloadHref": "/diagrams/drawio/dfs-target-number--approach-2-dfs-pruned.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dfs-target-number--approach-2-dfs-pruned\" name=\"잔여 누적합(Suffix Sum) 가지치기 DFS\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (1, 1, 1, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"인접 노드 확장\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"방문 체크 + Frontier&lt;br/&gt;O(2^N) 최악 (평균 탐…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 / 정점 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "잔여 누적합(Suffix Sum) 가지치기 DFS: 사전에 suffix[idx] = sum(numbers[idx:])를 계산해 두고, 현재 합에서 남은 원소를 모두 더해도 target보다 작거나 모두 빼도 target보다 크면 즉시 0을 반환해 가지를 잘라냅니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(2^N) 최악 (평균 탐색 노드 감소)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "suffix[idx] 전처리 후 잔여 합으로 target 도달이 불가능한 가지를 O(1) 조기 차단.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그래프 / 상태 공간 탐색",
          "인접 노드 확장"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(2^N) 최악 (평균 탐색 노드 감소)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "근본 클래스 유지: 최악 시간복잡도는 여전히 지수 시간 O(2^N)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "근본 클래스 유지: 최악 시간복잡도는 여전히 지수…"
        ]
      }
    ]
  },
  "dfs-target-number--approach-3-subset-dp": {
    "title": "Approach 3 · 최적 풀이 · 부분집합 합 0/1 배낭 DP",
    "subtitle": "고유 집합 (HashSet O(1)) (O(N · P) (P = (S + target) / 2 ≤ 1,000) / O(P))",
    "downloadHref": "/diagrams/drawio/dfs-target-number--approach-3-subset-dp.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dfs-target-number--approach-3-subset-dp\" name=\"부분집합 합 0/1 배낭 DP\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (1, 1, 1, 1)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"집합 삽입 · 조회\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(P)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"고유 집합 (HashSet)&lt;br/&gt;O(N · P) (P = (…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"포함 여부 / 크기 조건?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "부분집합 합 0/1 배낭 DP: 양수 집합 P와 음수 집합 M에 대해 P + M = S, P - M = target 연립방정식을 풀면 P = (S + target) / 2입니다. 0/1 배낭 역순 1차원 DP로 합이 P가 되는 부분집합 개수를 구해 지수 시간을 다항 시간으로 낮춥니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N · P) (P = (S + target) / 2 ≤ 1,000)",
          "Space: O(P)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "P + M = S, P - M = target 연립방정식으로 합 P=(S+target)/2 부분집합 배낭 DP 환원.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "고유 집합 (HashSet O(1))",
          "집합 삽입 · 조회"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N · P) (P = (S + target) / 2 ≤ 1,000)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "값 범위 의존: 원소·target이 10⁹ 이상이면 DP 불가 (Meet-in-the-Middle 필요)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "값 범위 의존: 원소·target이 10⁹ 이상이…"
        ]
      }
    ]
  },
  "dfs-network": {
    "title": "네트워크 — DFS / BFS 그래프 탐색 플로우",
    "subtitle": "상삼각 스캔 Union-Find (Disjoint Set) (O(N² · α(N)) (상삼각 절반 스캔))",
    "downloadHref": "/diagrams/drawio/dfs-network.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dfs-network\" name=\"네트워크\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (0, 1, 2)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DFS / BFS 그래프 탐색&lt;br/&gt;O(N² · α(N)) (상삼각 절반 스캔)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · 3개 독립 노드 …",
        "caption": "컴퓨터 정점 (상삼각 Union-Find 추적) — 각 노드가 자기 자신을 루트로 초기화, 초기 네트워크 수 3으로 시작",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "parent[0]: 0",
          "parent[1]: 1",
          "parent[2]: 2"
        ]
      },
      {
        "label": "상삼각 (0, 1) · co…",
        "caption": "컴퓨터 정점 (상삼각 Union-Find 추적) — 0-1 직접 연결 확인 → union(0, 1) 병합 후 components 3 → 2 감소",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "parent[0]: 0",
          "parent[1]: 0",
          "parent[2]: 2"
        ]
      },
      {
        "label": "상삼각 (0, 2) · co…",
        "caption": "컴퓨터 정점 (상삼각 Union-Find 추적) — 0-2 간선 없음(0) → 병합 없이 스킵",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "parent[0]: 0",
          "parent[1]: 0",
          "parent[2]: 2"
        ]
      },
      {
        "label": "상삼각 (1, 2) · co…",
        "caption": "컴퓨터 정점 (상삼각 Union-Find 추적) — 1-2 간선 없음(0) → 대각선·하삼각 생략으로 스캔 종료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "parent[0]: 0",
          "parent[1]: 0",
          "parent[2]: 2"
        ]
      },
      {
        "label": "결과 반환 · 최종 2개 네…",
        "caption": "최종 연결 요소 ({0, 1}, {2}) — {0, 1}과 {2} 총 2개의 독립 네트워크 확인 → 2 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "net_{0,1}: 2",
          "net_{2}: 1",
          "answer: 2"
        ]
      }
    ]
  },
  "dfs-network--approach-2-bfs": {
    "title": "Approach 2 · 1차 개선 · 원시 배열 큐 기반 반복 BFS",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N²) / O(N))",
    "downloadHref": "/diagrams/drawio/dfs-network--approach-2-bfs.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dfs-network--approach-2-bfs\" name=\"원시 배열 큐 기반 반복 BFS\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (0, 1, 2)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "원시 배열 큐 기반 반복 BFS: 재귀 호출 대신 고정 크기 int[n] 큐(또는 deque)를 사용하는 BFS로 전환해 스택 오버플로 위험을 완전히 제거하고 enqueue 시점에 방문 체크를 수행합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N²)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "재귀 대신 고정 길이 원시 int[n] 큐를 쓰고 enqueue 즉시 방문 마킹.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N²)로 최종 출력(1)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 1",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "대칭 중복 스캔: 행렬 전체 원소를 훑어 상삼각만 읽는 방식 대비 2배 검사",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "대칭 중복 스캔: 행렬 전체 원소를 훑어 상삼각만…"
        ]
      }
    ]
  },
  "dfs-network--approach-3-union-find": {
    "title": "Approach 3 · 최적 풀이 · 상삼각 스캔 Union-Find (Disjoint Set)",
    "subtitle": "고유 집합 (HashSet O(1)) (O(N² · α(N)) (상삼각 절반 스캔) / O(N))",
    "downloadHref": "/diagrams/drawio/dfs-network--approach-3-union-find.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dfs-network--approach-3-union-find\" name=\"상삼각 스캔 Union-Find (Disjoint Set)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (0, 1, 2)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"집합 삽입 · 조회\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"고유 집합 (HashSet)&lt;br/&gt;O(N² · α(N)) (상…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"포함 여부 / 크기 조건?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "상삼각 스캔 Union-Find (Disjoint Set): 대칭 행렬의 위쪽 삼각형(j > i)만 순회하면서 연결된 두 정점을 Union하고, 실제 병합이 일어날 때마다 컴포넌트 수(초기값 n)를 1씩 감소시킵니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N² · α(N)) (상삼각 절반 스캔)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "대칭 행렬의 상삼각(j > i)만 순회해 Union하고 병합마다 components-- 감소.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "고유 집합 (HashSet O(1))",
          "집합 삽입 · 조회"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N² · α(N)) (상삼각 절반 스캔)로 최종 출력(1)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 1",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "멤버 조회 불편: 네트워크별 정점 목록 출력 시 루트별 그룹핑 후처리 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "멤버 조회 불편: 네트워크별 정점 목록 출력 시 …"
        ]
      }
    ]
  },
  "bfs-game-map-shortest-path": {
    "title": "게임 맵 최단거리 — DFS / BFS 그래프 탐색 플로우",
    "subtitle": "1차원 평탄화(Flat Index) + 조기 종료 BFS (O(N · M))",
    "downloadHref": "/diagrams/drawio/bfs-game-map-shortest-path.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-game-map-shortest-path\" name=\"게임 맵 최단거리\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 ((0,0), (1,0), (3,0), (3…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DFS / BFS 그래프 탐색&lt;br/&gt;O(N · M)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;5\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "시작 · (0,0) 큐 삽입…",
        "caption": "5×5 맵 BFS 레벨 확장 — 시작 칸 (0,0) 방문 기록 dist=1 후 큐 적재",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "dist: 1",
          "queueSize: 1"
        ]
      },
      {
        "label": "dist=2..4 · 좌측 …",
        "caption": "5×5 맵 BFS 레벨 확장 — 0열을 따라 (3,0)까지 거리 4로 직진 확장",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist: 4",
          "queueSize: 1"
        ]
      },
      {
        "label": "dist=5..6 · 하단 …",
        "caption": "5×5 맵 BFS 레벨 확장 — (4,x) 벽을 피해 3행으로 이동해 거리 6 도달",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist: 6",
          "queueSize: 1"
        ]
      },
      {
        "label": "dist=7..8 · 상단 …",
        "caption": "5×5 맵 BFS 레벨 확장 — 교차로 (2,2)에서 (2,3)과 (1,2) 양방향 동시 확장",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist: 8",
          "queueSize: 2"
        ]
      },
      {
        "label": "dist=9..10 · 우측…",
        "caption": "5×5 맵 BFS 레벨 확장 — (2,4)에서 아래 (3,4)에 거리 10 기록",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist: 10",
          "queueSize: 2"
        ]
      },
      {
        "label": "도착 · (4,4) enqu…",
        "caption": "최단 거리 확정 (target = (4,4)) — enqueue 시점 target 감지 → 최단 방문 칸 수 11 즉시 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "dist: 11",
          "target(4,4): 11"
        ]
      }
    ]
  },
  "bfs-game-map-shortest-path--approach-2-bfs-matrix": {
    "title": "Approach 2 · 1차 개선 · 별도 dist 2D 배열 표준 BFS",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N · M) / O(N · M))",
    "downloadHref": "/diagrams/drawio/bfs-game-map-shortest-path--approach-2-bfs-matrix.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-game-map-shortest-path--approach-2-bfs-matrix\" name=\"별도 dist 2D 배열 표준 BFS\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 ((0,0), (1,0), (3,0)…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N · M)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N · M)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;5\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "별도 dist 2D 배열 표준 BFS: 입력 배열 maps를 읽기 전용으로 보존하고 별도의 n×m 거리 배열 dist를 -1로 초기화합니다. 큐에 삽입(enqueue)하는 순간 dist[nr][nc] = dist[r][c] + 1을 기록해 중복 방문을 차단합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N · M)",
          "Space: O(N · M)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "별도 dist 2D 배열을 두고 dequeue가 아닌 enqueue 시점에 거리 기록·방문 차단.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N · M)로 최종 출력(5)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 5",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "힙 할당 오버헤드: Java에서 최대 10,000개의 int[2] 객체 생성 및 2D 참조 비용",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "힙 할당 오버헤드: Java에서 최대 10,000…"
        ]
      }
    ]
  },
  "bfs-game-map-shortest-path--approach-3-bfs-flat": {
    "title": "Approach 3 · 최적 풀이 · 1차원 평탄화(Flat Index) + 조기 종료 BFS",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N · M) / O(N · M) (단일 1D 배열))",
    "downloadHref": "/diagrams/drawio/bfs-game-map-shortest-path--approach-3-bfs-flat.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-game-map-shortest-path--approach-3-bfs-flat\" name=\"1차원 평탄화(Flat Index) + 조기 종료 BFS\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 ((0,0), (1,0), (3,0)…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N · M) (단일 …\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N · M)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;5\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "1차원 평탄화(Flat Index) + 조기 종료 BFS: 2차원 좌표를 idx = r * m + c 단일 정수로 평탄화하고, 복사된 1차원 flat 배열 자체에 거리(1→2→3...)를 기록하며 원시 int[] 큐를 사용합니다. 목표 인덱스 도달 시 enqueue 직후 즉시 반환합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N · M)",
          "Space: O(N · M) (단일 1D 배열)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "좌표를 r*m+c 단일 정수로 패킹해 1D flat 배열과 원시 int[] 큐로 조기 종료 BFS.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N · M)로 최종 출력(5)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 5",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "경계 분기 코드: 4방향 인덱스 경계를 직접 분리 작성해야 해 가독성 소폭 저하",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "경계 분기 코드: 4방향 인덱스 경계를 직접 분리…"
        ]
      }
    ]
  },
  "bfs-word-conversion": {
    "title": "단어 변환 — DFS / BFS 그래프 탐색 플로우",
    "subtitle": "와일드카드 패턴 버킷 BFS (O(N · L²))",
    "downloadHref": "/diagrams/drawio/bfs-word-conversion.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-word-conversion\" name=\"단어 변환\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (hot, dot, dog, lot)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DFS / BFS 그래프 탐색&lt;br/&gt;O(N · L²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · 시작점 begin…",
        "caption": "words 사전 (BFS 방문 상태) — target \"cog\" 존재 확인 → 큐에 (\"hit\", 0) 삽입",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "dist:hit: 0",
          "target:cog: 0"
        ]
      },
      {
        "label": "dist=1 · \"hit\" …",
        "caption": "words 사전 (BFS 방문 상태) — \"h*t\" 패턴으로 \"hot\" 발견 → dist=1 큐 삽입",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist:hit: 0",
          "dist:hot: 1"
        ]
      },
      {
        "label": "dist=2 · \"hot\" …",
        "caption": "words 사전 (BFS 방문 상태) — \"*ot\" 버킷에서 미방문 \"dot\", \"lot\" 일괄 확장 (dist=2)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist:hot: 1",
          "dist:dot: 2",
          "dist:lot: 2"
        ]
      },
      {
        "label": "dist=3 · \"dot\"→…",
        "caption": "words 사전 (BFS 방문 상태) — \"do*\" → \"dog\", \"lo*\" → \"log\" 확장 (dist=3)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist:dot: 2",
          "dist:dog: 3",
          "dist:log: 3"
        ]
      },
      {
        "label": "dist=4 · \"dog\" …",
        "caption": "words 사전 (BFS 방문 상태) — \"*og\" 버킷에서 \"cog\" 발견 → dist=4 큐 삽입 후 버킷 비움",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist:dog: 3",
          "dist:cog: 4"
        ]
      },
      {
        "label": "결과 반환 · \"cog\" p…",
        "caption": "words 사전 (최종 도달 완료) — \"cog\" == target 확인 → 최단 변환 횟수 4 즉시 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "answer: 4"
        ]
      }
    ]
  },
  "bfs-word-conversion--approach-2-bfs-pairwise": {
    "title": "Approach 2 · 1차 개선 (N≤50 최적 실측) · Pairwise 1글자 비교 BFS",
    "subtitle": "스택 / 큐 버퍼 제어 (O(N² · L) / O(N))",
    "downloadHref": "/diagrams/drawio/bfs-word-conversion--approach-2-bfs-pairwise.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-word-conversion--approach-2-bfs-pairwise\" name=\"Pairwise 1글자 비교 BFS\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 (N≤50 최적 실측) · 입력 (hot, dot, dog, lot)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(N² · L)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Pairwise 1글자 비교 BFS: visited boolean[N] 배열을 두고 큐에서 꺼낸 단어마다 words 전체를 순회하며 미방문이고 1글자만 다른 단어를 enqueue합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N² · L)",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "큐에서 단어를 꺼내 charAt 비교로 1글자 차이 미방문 단어만 즉시 enqueue.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N² · L)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "대규모 확장 한계: N≥5,000 이상이면 O(N²·L) 비교 비용 급증",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "대규모 확장 한계: N≥5,000 이상이면 O(N…"
        ]
      }
    ]
  },
  "bfs-word-conversion--approach-3-bfs-wildcard": {
    "title": "Approach 3 · 확장성 최적 풀이 · 와일드카드 패턴 버킷 BFS",
    "subtitle": "키-값 매핑 (HashMap O(1)) (O(N · L²) / O(N · L²))",
    "downloadHref": "/diagrams/drawio/bfs-word-conversion--approach-3-bfs-wildcard.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-word-conversion--approach-3-bfs-wildcard\" name=\"와일드카드 패턴 버킷 BFS\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 확장성 최적 풀이 · 입력 (hot, dot, dog, lot)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"빈도 · 인덱스 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N · L²)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"카운트 / 매핑 테이블&lt;br/&gt;O(N · L²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"키 카운트 / 목표값 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "와일드카드 패턴 버킷 BFS: 사전의 모든 단어 w에 대해 L개의 와일드카드 키(예: *ot, h*t, ho*)를 HashMap 버킷에 색인한 뒤, BFS에서 현재 단어의 L개 패턴 버킷만 조회하고 사용한 버킷은 즉시 비웁니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N · L²)",
          "Space: O(N · L²)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "단어당 L개 와일드카드(*ot 등) 버킷 색인 후 조회 즉시 버킷 clear로 재탐색 차단.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "키-값 매핑 (HashMap O(1))",
          "빈도 · 인덱스 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N · L²)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "소규모 할당 비용: N=50 Java에서는 패턴 객체 생성으로 0.224 ms (vs 0.053 ms)",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "소규모 할당 비용: N=50 Java에서는 패턴 …"
        ]
      }
    ]
  },
  "dfs-travel-route": {
    "title": "여행경로 — DFS / BFS 그래프 탐색 플로우",
    "subtitle": "반복 스택 기반 Hierholzer 오일러 경로 (O(E log E))",
    "downloadHref": "/diagrams/drawio/dfs-travel-route.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dfs-travel-route\" name=\"여행경로\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (ICN→J…, HND→I…, JFK→H…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DFS / BFS 그래프 탐색&lt;br/&gt;O(E log E)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;[&quot;ICN&quot;, &quot;BBB&quot;, &quot;I…\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · 인접 리스트 정렬…",
        "caption": "tickets (3장 항공권 소비 상태) — 각 출발 공항의 도착지 정렬 완료, stack = [\"ICN\"]으로 시작",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "rem_ICN: 1",
          "rem_JFK: 1",
          "rem_HND: 1"
        ]
      },
      {
        "label": "전진 1 · ICN → JFK",
        "caption": "tickets (3장 항공권 소비 상태) — adj[\"ICN\"]에서 \"JFK\" 소비 → stack = [\"ICN\", \"JFK\"]",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "rem_ICN: 0",
          "rem_JFK: 1",
          "rem_HND: 1"
        ]
      },
      {
        "label": "전진 2 · JFK → HND",
        "caption": "tickets (3장 항공권 소비 상태) — adj[\"JFK\"]에서 \"HND\" 소비 → stack = [\"ICN\", \"JFK\", \"HND\"]",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "rem_JFK: 0",
          "rem_HND: 1",
          "stack_len: 3"
        ]
      },
      {
        "label": "전진 3 · HND → IA…",
        "caption": "tickets (3장 항공권 소비 상태) — adj[\"HND\"]에서 \"IAD\" 소비 → stack = [\"ICN\", \"JFK\", \"HND\", \"IAD\"]",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "rem_HND: 0",
          "rem_IAD: 0",
          "stack_len: 4"
        ]
      },
      {
        "label": "후위 pop · 막다른 IA…",
        "caption": "tickets (3장 모두 소진 완료) — 진출 간선 없는 IAD → HND → JFK → ICN 순으로 pop해 route 적재",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "route_len: 4",
          "stack_len: 0"
        ]
      },
      {
        "label": "역순 뒤집기 · [\"ICN\"…",
        "caption": "최종 오일러 경로 완성 — route.reverse() 수행 → 길이 4의 사전순 최소 오일러 경로 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "tickets_used: 3",
          "path_len: 4"
        ]
      }
    ]
  },
  "dfs-travel-route--approach-2-backtracking": {
    "title": "Approach 2 · 1차 개선 · 사전순 정렬 + 중복 스킵 백트래킹 DFS",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(E log E + 백트래킹 분기) / O(V + E))",
    "downloadHref": "/diagrams/drawio/dfs-travel-route--approach-2-backtracking.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dfs-travel-route--approach-2-backtracking\" name=\"사전순 정렬 + 중복 스킵 백트래킹 DFS\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (ICN→J…, HND→I…, JFK…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(V + E)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(V + E)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[&quot;ICN&quot;, &quot;BBB&quot;, &quot;I…\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "사전순 정렬 + 중복 스킵 백트래킹 DFS: 각 출발지별 도착 공항을 오름차순 정렬하고 used 플래그로 티켓 사용 여부를 관리합니다. 경로 길이가 E+1에 도달한 첫 순간이 사전순 최소 정답이므로 즉시 종료하며, 실패한 동일 도착지 중복 재시도를 건너뜁니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(E log E + 백트래킹 분기)",
          "Space: O(V + E)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "도착지 정렬 후 첫 완성 경로에서 즉시 종료하고, 직전 실패 목적지(prev)는 스킵.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(E log E + 백트래킹 분기)로 최종 출력([\"ICN\", \"BBB\", \"ICN\", \"AAA\"])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [\"ICN\", \"BBB\", \"I…",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "재귀 한도 위험: E ≥ 5,000 규모에서 Python RecursionError / 스택 오버플로 발생",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "재귀 한도 위험: E ≥ 5,000 규모에서 Py…"
        ]
      }
    ]
  },
  "dfs-travel-route--approach-3-hierholzer": {
    "title": "Approach 3 · 최적 풀이 · 반복 스택 기반 Hierholzer 오일러 경로",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(E log E) / O(V + E))",
    "downloadHref": "/diagrams/drawio/dfs-travel-route--approach-3-hierholzer.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"dfs-travel-route--approach-3-hierholzer\" name=\"반복 스택 기반 Hierholzer 오일러 경로\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (ICN→J…, HND→I…, JFK…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(V + E)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(V + E)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;[&quot;ICN&quot;, &quot;BBB&quot;, &quot;I…\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "반복 스택 기반 Hierholzer 오일러 경로: 오일러 경로의 핵심 성질에 따라, 각 공항에서 사전순으로 간선을 소모하며 스택에 쌓다가 더 이상 나갈 간선이 없는 공항을 만났을 때 결과 리스트에 추가(후위 순회)한 뒤 최종 결과를 뒤집습니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(E log E)",
          "Space: O(V + E)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "명시적 스택에서 진출 간선이 없는 정점을 후위 pop해 route에 담고 마지막에 reverse.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(E log E)로 최종 출력([\"ICN\", \"BBB\", \"ICN\", \"AAA\"])을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: [\"ICN\", \"BBB\", \"I…",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "문제 전제 의존: 유효한 오일러 경로가 존재하지 않는 비정상 입력은 길이 검증 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "문제 전제 의존: 유효한 오일러 경로가 존재하지 …"
        ]
      }
    ]
  },
  "bfs-pick-up-item": {
    "title": "아이템 줍기 — DFS / BFS 그래프 탐색 플로우",
    "subtitle": "2배 스케일링 + 바운딩 박스 1D 평탄화 BFS / 동적 경계 판별 (O(M²) (Java) / O(P · R) (Python 동적 판별, P=둘레))",
    "downloadHref": "/diagrams/drawio/bfs-pick-up-item.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-pick-up-item\" name=\"아이템 줍기\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (4개사각형…, start…, targe…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DFS / BFS 그래프 탐색&lt;br/&gt;O(M²) (Java) / O(P · R) (Python 동적 판별, P=둘레)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;17 (1배 격자 오답 15 차…\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "좌표 2배 확장 · (1,3…",
        "caption": "2배 스케일링 변환 (102×102) — 0.5 단위 틈을 정수 격자에 표현하기 위해 모든 좌표 ×2",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "scale: 2",
          "rects: 4"
        ]
      },
      {
        "label": "Pass 1 · 4개 사각형…",
        "caption": "2-Pass 격자 마킹 (Pass 1) — 테두리 포함 전체 사각형 영역을 1로 채움",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "채운사각형: 4",
          "(6,11)간극: 0"
        ]
      },
      {
        "label": "Pass 2 · 엄격 내부(…",
        "caption": "2-Pass 격자 마킹 (Pass 2) — 겹친 내부 테두리 제거 완료, y=11 빈 행이 ㄷ자 점프 차단",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "(6,10)변: 1",
          "(6,11)간극: 0",
          "(6,12)변: 1"
        ]
      },
      {
        "label": "BFS 시작 · (2,6)에…",
        "caption": "2배 격자 BFS 탐색 — grid==1인 외곽선 픽셀만 따라 4방향 BFS 전진",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "2xDist: 0",
          "queueSize: 2"
        ]
      },
      {
        "label": "ㄷ자 우회 검증 · (6,1…",
        "caption": "2배 격자 BFS 탐색 — 1배 격자 오답(15) 경로를 물리적으로 막고 외곽 따라 도달",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "2xDist: 34",
          "1x오답(차단): 15"
        ]
      },
      {
        "label": "도착 및 복원 · 2x 거리…",
        "caption": "최종 최단 거리 확정 — 2배 스케일 거리 34를 2로 나눠 정답 17 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "2xDist: 34",
          "answer: 17"
        ]
      }
    ]
  },
  "bfs-pick-up-item--approach-2-2x-twopass": {
    "title": "Approach 2 · 1차 개선 (표준 정석) · 2배 스케일링 + 2-Pass 채우기/파내기 BFS",
    "subtitle": "그래프 / 상태 공간 탐색 (O(R · M² + M²) (M ≤ 102) / O(M²))",
    "downloadHref": "/diagrams/drawio/bfs-pick-up-item--approach-2-2x-twopass.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-pick-up-item--approach-2-2x-twopass\" name=\"2배 스케일링 + 2-Pass 채우기/파내기 BFS\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 (표준 정석) · 입력 (4개사각형…, start…, tar…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"인접 노드 확장\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(M²)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"방문 체크 + Frontier&lt;br/&gt;O(R · M² + M²) …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 / 정점 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;17 (1배 격자 오답 15 차…\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "2배 스케일링 + 2-Pass 채우기/파내기 BFS: 모든 좌표를 2배로 키운 102×102 격자에서 1패스로 모든 사각형 영역(테두리 포함)을 1로 채우고, 2패스로 모든 사각형의 엄격한 내부(lx*2+1 .. rx*2-1)를 0으로 파냅니다. 남은 1 위를 BFS로 탐색한 뒤 거리를 2로 나눕니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(R · M² + M²) (M ≤ 102)",
          "Space: O(M²)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "좌표 2배 확장 후 Pass 1에서 전체 1 채움 → Pass 2에서 엄격 내부만 0 파내기.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그래프 / 상태 공간 탐색",
          "인접 노드 확장"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(R · M² + M²) (M ≤ 102)로 최종 출력(17 (1배 격자 오답 15 차단))을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 17 (1배 격자 오답 15 차…",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "면적 전처리 비용: R개 사각형 전체 면적을 채워 R 증가 시 전처리 부담",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "면적 전처리 비용: R개 사각형 전체 면적을 채워…"
        ]
      }
    ]
  },
  "bfs-pick-up-item--approach-3-optimized": {
    "title": "Approach 3 · 최적 풀이 · 2배 스케일링 + 바운딩 박스 1D 평탄화 BFS / 동적 경계 판별",
    "subtitle": "우선순위 큐 (Heap) (O(M²) (Java) / O(P · R) (Python 동적 판별, P=둘레) / O(M²))",
    "downloadHref": "/diagrams/drawio/bfs-pick-up-item--approach-3-optimized.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-pick-up-item--approach-3-optimized\" name=\"2배 스케일링 + 바운딩 박스 1D 평탄화 BFS / 동적 경계 판별\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (4개사각형…, start…, tar…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 재정렬\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(M²)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최소/최대 힙 유지&lt;br/&gt;O(M²) (Java) / …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top(Peek) 기준 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;17 (1배 격자 오답 15 차…\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "2배 스케일링 + 바운딩 박스 1D 평탄화 BFS / 동적 경계 판별: Java에서는 최대 좌표 바운딩 박스로 크기를 줄인 1차원 int[] 격자와 원시 배열 큐로 힙 할당 없는 0.118 ms 구현을 만들고, Python에서는 10,000칸 전체를 채우는 대신 BFS로 밟는 둘레 셀(~400칸)에 대해서만 R ≤ 4개 사각형 경계 조건을 검사하면 0.415 ms로 더 빠르게 동작합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(M²) (Java) / O(P · R) (Python 동적 판별, P=둘레)",
          "Space: O(M²)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "Java는 바운딩박스 1D 평탄화+원시 큐, Python은 실제 밟는 둘레 셀만 동적 경계 판별.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "우선순위 큐 (Heap)",
          "Push / Pop 재정렬"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(M²) (Java) / O(P · R) (Python 동적 판별, P=둘레)로 최종 출력(17 (1배 격자 오답 15 차단))을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 17 (1배 격자 오답 15 차…",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "R 제약 의존: 동적 경계 판별은 R이 크면 느려져 2D Imos 전환 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "R 제약 의존: 동적 경계 판별은 R이 크면 느려…"
        ]
      }
    ]
  },
  "bfs-fill-puzzle-pieces": {
    "title": "퍼즐 조각 채우기 — DFS / BFS 그래프 탐색 플로우",
    "subtitle": "캐노니컬 시그니처 해싱 (O(1) 버킷 매칭) (O(N² + (H + P) · K log K))",
    "downloadHref": "/diagrams/drawio/bfs-fill-puzzle-pieces.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-fill-puzzle-pieces\" name=\"퍼즐 조각 채우기\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (hole1…, hole2…, hole3…,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"DFS / BFS 그래프 탐색&lt;br/&gt;O(N² + (H + P) · K log K)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "보드 빈칸(0) 추출 · 6…",
        "caption": "game_board 0-컴포넌트 목록 — BFS로 보드 빈칸 6개를 추출 후 (0,0) 원점 정규화",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "holes: 6",
          "total: 0"
        ]
      },
      {
        "label": "테이블 조각(1) 추출 · …",
        "caption": "table 1-컴포넌트 목록 — 테이블 조각 5개를 추출 후 (0,0) 원점 정규화",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "holes: 6",
          "pieces: 5",
          "total: 0"
        ]
      },
      {
        "label": "hole1(2칸) 매칭 · …",
        "caption": "회전 정규화 1:1 매칭 — p1(2칸) 0°에서 즉시 일치 → used[p1]=true, +2칸",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "matched: 1",
          "total: 2"
        ]
      },
      {
        "label": "hole2(5칸) 매칭 · …",
        "caption": "회전 정규화 1:1 매칭 — p2(5칸) 0°에서 일치 → used[p2]=true, 누적 7칸",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "matched: 2",
          "total: 7"
        ]
      },
      {
        "label": "hole3(3칸) 매칭 · …",
        "caption": "회전 정규화 1:1 매칭 — p4(3칸) 270° 회전 후 정규화 일치 → 누적 10칸",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "matched: 3",
          "total: 10"
        ]
      },
      {
        "label": "hole4(4칸) 매칭 · …",
        "caption": "최종 매칭 결과 (총 14칸) — p3(4칸) 90° 회전 일치(+4) 후 잔여 불일치 → 총 14 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "matched: 4",
          "total: 14"
        ]
      }
    ]
  },
  "bfs-fill-puzzle-pieces--approach-2-coords-rot": {
    "title": "Approach 2 · 1차 개선 (실전 라이브코딩 최적) · 좌표 리스트 원점 정규화 + 90도 회전 비교",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(N² + H · P · K log K) / O(N²))",
    "downloadHref": "/diagrams/drawio/bfs-fill-puzzle-pieces--approach-2-coords-rot.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-fill-puzzle-pieces--approach-2-coords-rot\" name=\"좌표 리스트 원점 정규화 + 90도 회전 비교\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 (실전 라이브코딩 최적) · 입력 (hole1…, hole2…, hol…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N²)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(N²)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "좌표 리스트 원점 정규화 + 90도 회전 비교: 2D 부분행렬 대신 실제 셀 좌표 목록만 보관합니다. 모든 좌표를 `(r - minR, c - minC)`로 평행이동 후 정렬해 정규화하고, 90도 회전은 `(r, c) -> (c, -r)` 변환 뒤 다시 정규화하여 비교합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N² + H · P · K log K)",
          "Space: O(N²)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "실제 셀 좌표만 (r−minR, c−minC) 원점 정규화 후 (c, −r) 회전·재정규화로 비교.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N² + H · P · K log K)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "쌍별 비교 병목: 동일 크기·상이 모양 조각 대량 입력 시 O(H·P) 비교 발생",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "쌍별 비교 병목: 동일 크기·상이 모양 조각 대량…"
        ]
      }
    ]
  },
  "bfs-fill-puzzle-pieces--approach-3-canonical-hash": {
    "title": "Approach 3 · 확장성 최적 풀이 · 캐노니컬 시그니처 해싱 (O(1) 버킷 매칭)",
    "subtitle": "키-값 매핑 (HashMap O(1)) (O(N² + (H + P) · K log K) / O(N²))",
    "downloadHref": "/diagrams/drawio/bfs-fill-puzzle-pieces--approach-3-canonical-hash.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bfs-fill-puzzle-pieces--approach-3-canonical-hash\" name=\"캐노니컬 시그니처 해싱 (O(1) 버킷 매칭)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 확장성 최적 풀이 · 입력 (hole1…, hole2…, hol…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"빈도 · 인덱스 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N²)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"카운트 / 매핑 테이블&lt;br/&gt;O(N² + (H + P) …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"키 카운트 / 목표값 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "캐노니컬 시그니처 해싱 (O(1) 버킷 매칭): 각 빈칸과 퍼즐 조각의 0°·90°·180°·270° 정규화 좌표 중 사전순으로 가장 앞선 대표 형태(Canonical Form) 하나만을 해시 키로 삼아, HashMap 빈도 차감으로 O(1)에 매칭합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N² + (H + P) · K log K)",
          "Space: O(N²)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "4회전 정규화 좌표 중 사전순 최소 시그니처를 해시 키로 삼아 HashMap O(1) 매칭.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "키-값 매핑 (HashMap O(1))",
          "빈도 · 인덱스 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N² + (H + P) · K log K)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "고정 전처리 비용: 항상 4회 회전+직렬화를 수행해 N≤50에선 Java 0.394 ms로 소폭 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "고정 전처리 비용: 항상 4회 회전+직렬화를 수행…"
        ]
      }
    ]
  },
  "bs-immigration": {
    "title": "입국심사 — 이분 탐색 [left, right] 플로우",
    "subtitle": "Parametric Search (상한 min(times) × n + 조기 탈출 오버플로 방어) (O(M log(minT · n)))",
    "downloadHref": "/diagrams/drawio/bs-immigration.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bs-immigration\" name=\"입국심사\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (lo=1, mid=-, hi=42)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"이분 탐색 [left, right]&lt;br/&gt;O(M log(minT · n))\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;28\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · hi = min(…",
        "caption": "이분탐색 구간 [lo, mid, hi] — 가장 빠른 7분 심사관 단독 상한 42로 탐색 구간 [1, 42] 설정",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "target_n: 6",
          "ans: 42"
        ]
      },
      {
        "label": "1회차 · mid = 21 …",
        "caption": "이분탐색 구간 [lo, mid, hi] — 3 + 2 = 5명 < 6 → 시간 부족, lo = 22로 우측 이동",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "t7(21/7): 3",
          "t10(21/10): 2",
          "processed: 5"
        ]
      },
      {
        "label": "2회차 · mid = 32 …",
        "caption": "이분탐색 구간 [lo, mid, hi] — 4 + 3 = 7명 ≥ 6 → 가능, ans = 32 기록 후 hi = 31",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "t7(32/7): 4",
          "t10(32/10): 3",
          "processed: 7"
        ]
      },
      {
        "label": "3회차 · mid = 26 …",
        "caption": "이분탐색 구간 [lo, mid, hi] — 3 + 2 = 5명 < 6 → 시간 부족, lo = 27로 우측 이동",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "t7(26/7): 3",
          "t10(26/10): 2",
          "processed: 5"
        ]
      },
      {
        "label": "4회차 · mid = 29 …",
        "caption": "이분탐색 구간 [lo, mid, hi] — 4 + 2 = 6명 ≥ 6 → 가능, ans = 29 갱신 후 hi = 28",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "t7(29/7): 4",
          "t10(29/10): 2",
          "processed: 6"
        ]
      },
      {
        "label": "5회차 · mid = 27 …",
        "caption": "이분탐색 구간 [lo, mid, hi] — 3 + 2 = 5명 < 6 → 시간 부족, lo = 28로 우측 이동",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "t7(27/7): 3",
          "t10(27/10): 2",
          "processed: 5"
        ]
      }
    ]
  },
  "bs-immigration--approach-2-bs-max": {
    "title": "Approach 2 · 1차 개선 · Parametric Search (상한 hi = max(times) × n)",
    "subtitle": "그래프 / 상태 공간 탐색 (O(M log(maxT · n)) / O(1))",
    "downloadHref": "/diagrams/drawio/bs-immigration--approach-2-bs-max.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bs-immigration--approach-2-bs-max\" name=\"Parametric Search (상한 hi = max(times) × n)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (lo=1, mid=-, hi=42)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"인접 노드 확장\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"방문 체크 + Frontier&lt;br/&gt;O(M log(maxT · …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"목표 상태 / 정점 도달?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;28\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Parametric Search (상한 hi = max(times) × n): 탐색 범위를 [1, max(times) * n]으로 잡고 결정 함수 `sum(mid / t) >= n`으로 Lower Bound를 찾습니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(M log(maxT · n))",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "단조 함수 f(T)=Σ⌊T/t⌋ ≥ n의 Lower Bound를 [1, maxT·n]에서 이분탐색.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "그래프 / 상태 공간 탐색",
          "인접 노드 확장"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(M log(maxT · n))로 최종 출력(28)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 28",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "넓은 탐색 상한: 가장 빠른 심사관 단독 완료 시간 minT·n보다 불필요하게 넓은 구간 사용",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "넓은 탐색 상한: 가장 빠른 심사관 단독 완료 시…"
        ]
      }
    ]
  },
  "bs-immigration--approach-3-bs-min-early": {
    "title": "Approach 3 · 최적 풀이 · Parametric Search (상한 min(times) × n + 조기 탈출 오버플로 방어)",
    "subtitle": "파라메트릭 이분 탐색 (O(M log(minT · n)) / O(1))",
    "downloadHref": "/diagrams/drawio/bs-immigration--approach-3-bs-min-early.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bs-immigration--approach-3-bs-min-early\" name=\"Parametric Search (상한 min(times) × n + 조기 탈출 오버플로 방어)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (lo=1, mid=-, hi=42)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"구간 절반 축소\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(1)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"탐색 구간 [left, right]&lt;br/&gt;O(M log(minT · …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"mid 판별식 통과?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;28\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Parametric Search (상한 min(times) × n + 조기 탈출 오버플로 방어): 가장 빠른 심사관 한 명만 사용해도 `min(times) * n` 시간이면 모두 처리하므로 이를 상한 `hi`로 두고, 결정 루프에서 `processed >= n` 도달 즉시 `break`하여 64비트 long 합산 오버플로를 차단합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(M log(minT · n))",
          "Space: O(1)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "상한을 minT × n으로 축소하고, 누적 중 processed ≥ n 도달 즉시 break.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "파라메트릭 이분 탐색",
          "구간 절반 축소"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(M log(minT · n))로 최종 출력(28)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 28",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "n=0 변형 주의: 대기자 0명 조건 추가 시 하한 lo = 0으로 시작 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "n=0 변형 주의: 대기자 0명 조건 추가 시 하…"
        ]
      }
    ]
  },
  "bs-stepping-stone": {
    "title": "징검다리 — 이분 탐색 [left, right] 플로우",
    "subtitle": "정렬 후 Parametric Search + 명시적 말단 체크 & 조기 탈출 (O(R log R + R log D))",
    "downloadHref": "/diagrams/drawio/bs-stepping-stone.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bs-stepping-stone\" name=\"징검다리\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (2, 11, 14, 17)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"이분 탐색 [left, right]&lt;br/&gt;O(R log R + R log D)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "정렬 · rocks = [2…",
        "caption": "정렬된 바위 위치 (distance=25, n=2) — 원본 복사 정렬 후 [1, 25] 범위에서 최소 간격 D 이분탐색 시작",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "lo: 1",
          "hi: 25",
          "n_limit: 2"
        ]
      },
      {
        "label": "1회차 · mid = 13 …",
        "caption": "정렬된 바위 위치 (distance=25, n=2) — 간격 13 미만 바위 2,11,17,21 제거 → removed=4 > n=2 실패, hi=12",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "mid: 13",
          "removed: 4",
          "hi_next: 12"
        ]
      },
      {
        "label": "2회차 · mid = 6 (…",
        "caption": "정렬된 바위 위치 (distance=25, n=2) — 2,14 제거 후 말단 25-21=4 < 6이라 21도 제거 → removed=3 > 2 실패",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "mid: 6",
          "removed: 3",
          "hi_next: 5"
        ]
      },
      {
        "label": "3회차 · mid = 3 (…",
        "caption": "정렬된 바위 위치 (distance=25, n=2) — 2만 제거(1 ≤ 2)로 모든 간격 ≥ 3 달성 → ans=3 기록 후 lo=4",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "mid: 3",
          "removed: 1",
          "ans: 3"
        ]
      },
      {
        "label": "4회차 (mid=4) · 바…",
        "caption": "정렬된 바위 위치 (distance=25, n=2) — 2 제거(removed=1), 11-0=11 ≥ 4이므로 11 유지(prev=11)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "mid: 4",
          "prev: 11",
          "removed: 1"
        ]
      },
      {
        "label": "4회차 (mid=4) · 바…",
        "caption": "정렬된 바위 위치 (distance=25, n=2) — 14 제거(removed=2), 17-11=6 ≥ 4 및 21-17=4 ≥ 4로 유지",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "mid: 4",
          "prev: 21",
          "removed: 2"
        ]
      }
    ]
  },
  "bs-stepping-stone--approach-2-append-dist": {
    "title": "Approach 2 · 1차 개선 · rocks + [distance] 통합 루프 Parametric Search",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(R log R + R log D) / O(R))",
    "downloadHref": "/diagrams/drawio/bs-stepping-stone--approach-2-append-dist.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bs-stepping-stone--approach-2-append-dist\" name=\"rocks + [distance] 통합 루프 Parametric Search\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (2, 11, 14, 17)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(R)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(R)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "rocks + [distance] 통합 루프 Parametric Search: 정렬된 바위 배열 끝에 도착점 `distance`를 하나의 가상 지점으로 덧붙이면 `distance - prev < mid` 검사가 루프 안의 동일한 조건식으로 자연스럽게 합쳐집니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(R log R + R log D)",
          "Space: O(R)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "정렬된 바위 끝에 distance를 sentinel로 붙여 말단 분기 없이 단일 루프로 처리.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(R log R + R log D)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "배열 재할당 필요: 정렬된 rocks 끝에 distance를 붙인 길이 R+1 새 배열 생성",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "배열 재할당 필요: 정렬된 rocks 끝에 dis…"
        ]
      }
    ]
  },
  "bs-stepping-stone--approach-3-explicit-early-break": {
    "title": "Approach 3 · 최적 풀이 · 정렬 후 Parametric Search + 명시적 말단 체크 & 조기 탈출",
    "subtitle": "사전/값 정렬 후 인접 비교 (O(R log R + R log D) / O(R) (원본 보존 복사 시))",
    "downloadHref": "/diagrams/drawio/bs-stepping-stone--approach-3-explicit-early-break.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"bs-stepping-stone--approach-3-explicit-early-break\" name=\"정렬 후 Parametric Search + 명시적 말단 체크 &amp; 조기 탈출\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (2, 11, 14, 17)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(R) (원본 보존 복…\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(R) (원본 보존 복사 …\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;4\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "정렬 후 Parametric Search + 명시적 말단 체크 & 조기 탈출: `rocks` 복사 정렬 후 `[1, distance]` 구간에서 Upper Bound 이분탐색을 수행합니다. 결정 루프 중 `removed > n`이 되는 즉시 조기 종료하고, 루프 통과 시 `distance - prev < mid` 말단 간격을 명시적으로 검증합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(R log R + R log D)",
          "Space: O(R) (원본 보존 복사 시)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "removed > n 시 즉시 break로 불필요 순회를 끊고 말단 구간만 명시적으로 검증.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(R log R + R log D)로 최종 출력(4)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 4",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "말단 검증 주의: distance - prev < mid 후처리를 누락하면 오답 발생",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "말단 검증 주의: distance - prev <…"
        ]
      }
    ]
  },
  "graph-farthest-node": {
    "title": "가장 먼 노드 — 최단 경로 / 연결 요소 탐색 플로우",
    "subtitle": "인접 리스트 + 배열 큐 BFS (O(V + E)) (O(V + E))",
    "downloadHref": "/diagrams/drawio/graph-farthest-node.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"graph-farthest-node\" name=\"가장 먼 노드\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 2, 3, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최단 경로 / 연결 요소 탐색&lt;br/&gt;O(V + E)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기화 · 시작 정점 1 삽입",
        "caption": "노드 1..6 BFS 탐색 상태 — dist = [-1..], dist[1] = 0 설정 후 큐에 1번 삽입",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "dist[1]: 0",
          "queue: 1"
        ]
      },
      {
        "label": "u=1 pop · 거리 1 …",
        "caption": "노드 1..6 BFS 탐색 상태 — 1번의 이웃 3, 2를 enqueue 시점에 거리 1로 확정",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist[3]: 1",
          "dist[2]: 1",
          "queue: 2"
        ]
      },
      {
        "label": "u=3 pop · 거리 2 …",
        "caption": "노드 1..6 BFS 탐색 상태 — 1, 2는 이미 dist != -1이므로 스킵하고 6, 4만 큐 삽입",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist[6]: 2",
          "dist[4]: 2",
          "queue: 3"
        ]
      },
      {
        "label": "u=2 pop · 거리 2 …",
        "caption": "노드 1..6 BFS 탐색 상태 — 3, 1, 4는 이미 방문 상태 → 미방문 5만 거리 2로 삽입",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "dist[5]: 2",
          "queue: 3"
        ]
      },
      {
        "label": "u=6, 4, 5 pop ·…",
        "caption": "노드 1..6 BFS 탐색 상태 — 더 이상 미방문 이웃 없음 → 모든 노드 최단 거리 확정",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "maxDist: 2",
          "queue: 0"
        ]
      },
      {
        "label": "결과 집계 · 최장 거리(2…",
        "caption": "최종 거리 비교 (dist == maxDist) — 거리 2인 노드 {4, 5, 6} 총 3개 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "maxDist: 2",
          "answer: 3"
        ]
      }
    ]
  },
  "graph-farthest-node--approach-2-dijkstra": {
    "title": "Approach 2 · 1차 개선 · 인접 리스트 + 우선순위 큐 Dijkstra (O((V+E) log V))",
    "subtitle": "사전/값 정렬 후 인접 비교 (O((V + E) log V) / O(V + E))",
    "downloadHref": "/diagrams/drawio/graph-farthest-node--approach-2-dijkstra.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"graph-farthest-node--approach-2-dijkstra\" name=\"인접 리스트 + 우선순위 큐 Dijkstra (O((V+E) log V))\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (1, 2, 3, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"정렬 커서 이동\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(V + E)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"정렬 버퍼 (O(N log N))&lt;br/&gt;O(V + E)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"인접 쌍 / 경계 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "인접 리스트 + 우선순위 큐 Dijkstra (O((V+E) log V)): 인접 리스트로 메모리를 O(V+E)로 줄였으나, 최단거리 습관으로 PriorityQueue 기반 다익스트라를 적용한 방식입니다. 가중치가 모두 1일 때는 불필요한 log V 힙 정렬 비용이 추가됩니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O((V + E) log V)",
          "Space: O(V + E)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "FIFO 큐 자체가 거리 단조성을 보장하므로 일반 BFS로 대체.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "사전/값 정렬 후 인접 비교",
          "정렬 커서 이동"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O((V + E) log V)로 최종 출력(3)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 3",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "불필요한 힙 비용: O(log V) 정렬로 BFS 대비 Java 1.73x, Python 1.48x 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "불필요한 힙 비용: O(log V) 정렬로 BFS…"
        ]
      }
    ]
  },
  "graph-farthest-node--approach-3-bfs": {
    "title": "Approach 3 · 최적 풀이 · 인접 리스트 + 배열 큐 BFS (O(V + E))",
    "subtitle": "스택 / 큐 버퍼 제어 (O(V + E) / O(V + E))",
    "downloadHref": "/diagrams/drawio/graph-farthest-node--approach-3-bfs.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"graph-farthest-node--approach-3-bfs\" name=\"인접 리스트 + 배열 큐 BFS (O(V + E))\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (1, 2, 3, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"Push / Pop 전이\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(V + E)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"스택 · 큐 상태 버퍼&lt;br/&gt;O(V + E)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"Top / Front 조건 판별?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;3\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "인접 리스트 + 배열 큐 BFS (O(V + E)): dist 배열을 -1로 초기화하고, enqueue 시점에 dist[v] = dist[u] + 1을 확정해 각 정점을 큐에 정확히 1번만 삽입합니다. Java에서는 원시 int[] 고정 큐로 객체 할당을 제거합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(V + E)",
          "Space: O(V + E)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "enqueue 시점 `dist[v]` 확정 + Java 원시 `int[n]` 큐로 GC 제거.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "스택 / 큐 버퍼 제어",
          "Push / Pop 전이"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(V + E)로 최종 출력(3)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 3",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "가중치 제약: 간선 가중치가 0 또는 다중 값이면 0-1 BFS·Dijkstra 전환 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "가중치 제약: 간선 가중치가 0 또는 다중 값이면…"
        ]
      }
    ]
  },
  "graph-ranking": {
    "title": "순위 — 최단 경로 / 연결 요소 탐색 플로우",
    "subtitle": "비트셋 / 정수 비트마스크 전이 폐포 (O(N³ / W)) (O(N² · ⌈N/W⌉))",
    "downloadHref": "/diagrams/drawio/graph-ranking.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"graph-ranking\" name=\"순위\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (1, 2, 3, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최단 경로 / 연결 요소 탐색&lt;br/&gt;O(N² · ⌈N/W⌉)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "초기 간선 반영 · 5개 경…",
        "caption": "선수 1..5 확정 상대 수 (known) — 직접 결과 [4,3],[4,2],[3,2],[1,2],[2,5] 기록 → 2번은 이미 4명 확정",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "1_known: 1",
          "2_known: 4",
          "3_known: 2"
        ]
      },
      {
        "label": "k = 1 경유 전파",
        "caption": "선수 1..5 확정 상대 수 (known) — 1번을 이긴 선수가 없어 win[*][1] 부재 → 신규 전이 없음",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "1_known: 1",
          "2_known: 4",
          "5_known: 1"
        ]
      },
      {
        "label": "k = 2 경유 전파 · (…",
        "caption": "선수 1..5 확정 상대 수 (known) — 2번 경유로 1>5, 3>5, 4>5 확정 → 5번이 1,3,4에게 패배 확정(known=4)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "1_known: 2",
          "3_known: 3",
          "4_known: 3"
        ]
      },
      {
        "label": "k = 3, 4, 5 경유 …",
        "caption": "선수 1..5 확정 상대 수 (known) — 1·3·4 상호 간 승패 정보 부재로 추가 전이 없이 폐포 완료",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "1_known: 2",
          "2_known: 4",
          "3_known: 3"
        ]
      },
      {
        "label": "최종 집계 · known =…",
        "caption": "순위 확정 선수 판별 (2번=4위, 5번=5위) — 나머지 4명과 모두 확정된 2번·5번 총 2명 반환",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "2_rank4: 4",
          "5_rank5: 4",
          "answer: 2"
        ]
      }
    ]
  },
  "graph-ranking--approach-2-floyd": {
    "title": "Approach 2 · 1차 개선 (Java 실측 최고) · Floyd-Warshall 전이 폐포 (boolean[N+1][N+1])",
    "subtitle": "최단 경로 / 연결 요소 탐색 (O(N³) / O(N²))",
    "downloadHref": "/diagrams/drawio/graph-ranking--approach-2-floyd.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"graph-ranking--approach-2-floyd\" name=\"Floyd-Warshall 전이 폐포 (boolean[N+1][N+1])\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 (Java 실측 최고) · 입력 (1, 2, 3, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N²)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최단 경로 / 연결 요소 탐색&lt;br/&gt;O(N³)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "Floyd-Warshall 전이 폐포 (boolean[N+1][N+1]): 경유지 k를 가장 바깥 루프로 두고 `win[i][k] && win[k][j]`이면 `win[i][j] = true`를 전파합니다. Java에서는 N=100 크기의 원시 2차원 boolean 배열이 L1 캐시에 완전히 올라가 실측 최고 속도(0.1830 ms)를 기록했습니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N³)",
          "Space: O(N²)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "Java는 10KB boolean[][] L1 캐시 적중 활용, Python은 비트마스크 OR 적용.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "최단 경로 / 연결 요소 탐색",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N³)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "Python 루프 부하: 인터프리터 3중 루프 오버헤드로 9.87 ms 소요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "Python 루프 부하: 인터프리터 3중 루프 오…"
        ]
      }
    ]
  },
  "graph-ranking--approach-3-bitmask": {
    "title": "Approach 3 · 최적 풀이 (워드 병렬 전이) · 비트셋 / 정수 비트마스크 전이 폐포 (O(N³ / W))",
    "subtitle": "최단 경로 / 연결 요소 탐색 (O(N² · ⌈N/W⌉) / O(N · ⌈N/W⌉))",
    "downloadHref": "/diagrams/drawio/graph-ranking--approach-3-bitmask.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"graph-ranking--approach-3-bitmask\" name=\"비트셋 / 정수 비트마스크 전이 폐포 (O(N³ / W))\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 (워드 병렬 전이) · 입력 (1, 2, 3, 4)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N · ⌈N/W⌉)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최단 경로 / 연결 요소 탐색&lt;br/&gt;O(N² · ⌈N/W⌉)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "비트셋 / 정수 비트마스크 전이 폐포 (O(N³ / W)): 가장 안쪽 `j` 루프(1..N)를 비트 OR(`win[i] |= win[k]`) 단일 연산으로 압축합니다. Python에서는 100비트 정수의 C 레벨 비트 연산으로 6.24배 가속(1.58 ms)되며, N이 수천 명으로 늘어나도 워드 크기 W(64비트)만큼 빠릅니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N² · ⌈N/W⌉)",
          "Space: O(N · ⌈N/W⌉)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "가장 안쪽 `j` 루프를 단일 비트 OR(`win[i] |= win[k]`)로 워드 병렬화.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "최단 경로 / 연결 요소 탐색",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N² · ⌈N/W⌉)로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "소규모 Java 오버헤드: N=100 이하에서는 BitSet 객체 접근(0.296 ms)이 boolean[][](0.183 ms)보다 느림",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "소규모 Java 오버헤드: N=100 이하에서는 …"
        ]
      }
    ]
  },
  "graph-number-of-rooms": {
    "title": "방의 개수 — 최단 경로 / 연결 요소 탐색 플로우",
    "subtitle": "40-bit 패킹 + 원시 long[] 오픈 어드레싱 해시셋 (0-Boxing) (O(N) 평균)",
    "downloadHref": "/diagrams/drawio/graph-number-of-rooms.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"graph-number-of-rooms\" name=\"방의 개수\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"입력 시퀀스 (6,6,6, 4,4,4, 2,2,2, 0,…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"현재 원소 / 상태 선택\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"잔여 입력 대기열\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최단 경로 / 연결 요소 탐색&lt;br/&gt;O(N) 평균\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 상태 갱신&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"최종 결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"상태 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "외곽 3변 이동 · 서/남/…",
        "caption": "arrows[0..18] 2배 스텝 추적 — (0,0)→(-6,0)→(-6,-6)→(0,-6) 18스텝 모두 신규 정점·간선",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "nodes: 19",
          "edges: 18",
          "rooms: 0"
        ]
      },
      {
        "label": "북쪽 복귀 · [0, 0, …",
        "caption": "arrows[0..18] 2배 스텝 추적 — 원점 (0,0) 재방문 + 미방문 간선 → 첫 번째 방 +1 (3×3 사각형)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "nodes: 24",
          "edges: 24",
          "rooms: 1"
        ]
      },
      {
        "label": "대각 외출 · [1, 6] …",
        "caption": "arrows[0..18] 2배 스텝 추적 — 신규 정점 4개·간선 4개 추가 (아직 닫히지 않음)",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "nodes: 28",
          "edges: 28",
          "rooms: 1"
        ]
      },
      {
        "label": "사각형 관통 · [5] → …",
        "caption": "arrows[0..18] 2배 스텝 추적 — 기존 정점 (-2,0)에 신규 간선으로 재도달 → 두 번째 방 +1",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "nodes: 29",
          "edges: 30",
          "rooms: 2"
        ]
      },
      {
        "label": "내부 지그재그 · [5, 3…",
        "caption": "arrows[0..18] 2배 스텝 추적 — (-4,-2)→(-2,-4)→(-4,-4) 신규 정점 6개·간선 6개 진행",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "nodes: 35",
          "edges: 36",
          "rooms: 2"
        ]
      },
      {
        "label": "최종 폐합 · [0] → (…",
        "caption": "최종 오일러 지표 결과 (E - V + 1 = 3) — (-4,-2) 재방문 + 미방문 간선 → 세 번째 방 +1 (총 3개 반환)",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "nodes: 36",
          "edges: 38",
          "rooms: 3"
        ]
      }
    ]
  },
  "graph-number-of-rooms--approach-2-bitpack-set": {
    "title": "Approach 2 · 1차 개선 · 2배 스텝 + 40-bit 정수 패킹 (방향 정규화 간선 인코딩)",
    "subtitle": "최단 경로 / 연결 요소 탐색 (O(N) 평균 / O(N))",
    "downloadHref": "/diagrams/drawio/graph-number-of-rooms--approach-2-bitpack-set.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"graph-number-of-rooms--approach-2-bitpack-set\" name=\"2배 스텝 + 40-bit 정수 패킹 (방향 정규화 간선 인코딩)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 2 · 1차 개선 · 입력 (6,6,6, 4,4,4, 2,2,2…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"다음 상태 갱신\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"최단 경로 / 연결 요소 탐색&lt;br/&gt;O(N) 평균\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"종료 / 정답 조건 충족?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "2배 스텝 + 40-bit 정수 패킹 (방향 정규화 간선 인코딩): 좌표 범위(|x|, |y| ≤ 200,000)에 오프셋(+200,005)을 더해 19비트 양수로 만들고, 무방향 간선을 `(시작점, 정규화 방향 0..3)`의 단 40비트 정수로 압축합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N) 평균",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "Java는 `-1L` 센티넬 기반 원시 `long[]` 오픈 어드레싱 해시셋으로 전환.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "최단 경로 / 연결 요소 탐색",
          "다음 상태 갱신"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N) 평균로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "improved"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "Java 박싱 스파이크: `HashSet<Long>`은 Long 래퍼 할당으로 max 174.86 ms 지연",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "Java 박싱 스파이크: `HashSet<Long…"
        ]
      }
    ]
  },
  "graph-number-of-rooms--approach-3-primitive-open-set": {
    "title": "Approach 3 · 최적 풀이 · 40-bit 패킹 + 원시 long[] 오픈 어드레싱 해시셋 (0-Boxing)",
    "subtitle": "고유 집합 (HashSet O(1)) (O(N) 평균 / O(N))",
    "downloadHref": "/diagrams/drawio/graph-number-of-rooms--approach-3-primitive-open-set.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"graph-number-of-rooms--approach-3-primitive-open-set\" name=\"40-bit 패킹 + 원시 long[] 오픈 어드레싱 해시셋 (0-Boxing)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"350\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"lane-in\" value=\"Approach 3 · 최적 풀이 · 입력 (6,6,6, 4,4,4, 2,2,2…)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"150\" y=\"14\" width=\"420\" height=\"82\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-cur\" value=\"집합 삽입 · 조회\" style=\"rounded=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"18\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"input-rest\" value=\"추가 공간: O(N)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"lane-in\"><mxGeometry x=\"220\" y=\"34\" width=\"180\" height=\"36\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"engine\" value=\"고유 집합 (HashSet)&lt;br/&gt;O(N) 평균\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"240\" y=\"132\" width=\"240\" height=\"68\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"cond\" value=\"포함 여부 / 크기 조건?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"270\" y=\"240\" width=\"180\" height=\"80\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"next\" value=\"다음 원소/상태&#xa;(루프 계속)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"24\" y=\"252\" width=\"144\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"done\" value=\"결과 반환&lt;br/&gt;2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"540\" y=\"252\" width=\"166\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"연산 반영\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"input-cur\" target=\"engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"조건 판별\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"engine\" target=\"cond\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"계속\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"next\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"루프백\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"next\" target=\"input-cur\"><mxGeometry relative=\"1\" as=\"geometry\"><Array as=\"points\"><mxPoint x=\"96\" y=\"128\" /><mxPoint x=\"200\" y=\"128\" /></Array></mxGeometry></mxCell>\n        <mxCell id=\"e5\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"cond\" target=\"done\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "입력 & 구조 초기화",
        "caption": "40-bit 패킹 + 원시 long[] 오픈 어드레싱 해시셋 (0-Boxing): Java에서 `HashSet<Long>`의 오토박싱과 GC 스파이크를 완전히 없애기 위해 고정 크기 `long[]` 선형 탐사(SplitMix64 해시 믹싱) 오픈 어드레싱 집합을 직접 사용합니다.",
        "activeNodeIds": [
          "input-cur",
          "engine"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Time: O(N) 평균",
          "Space: O(N)"
        ]
      },
      {
        "label": "핵심 루프 전이",
        "caption": "40-bit 양수 키 + `-1L` 빈 슬롯 센티넬로 0-Boxing `long[]` 오픈 해시 구현.",
        "activeNodeIds": [
          "input-cur",
          "engine",
          "cond",
          "next"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "고유 집합 (HashSet O(1))",
          "집합 삽입 · 조회"
        ]
      },
      {
        "label": "결과 도출",
        "caption": "복잡도 O(N) 평균로 최종 출력(2)을 반환합니다.",
        "activeNodeIds": [
          "cond",
          "done"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "Expected: 2",
          "optimal"
        ]
      },
      {
        "label": "트레이드오프 주의",
        "caption": "구현 복잡도: 2의 거듭제곱 테이블 용량 산정 및 SplitMix64 비트 믹싱 코드 필요",
        "activeNodeIds": [
          "engine",
          "input-rest"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "warnNodeIds": [
          "engine"
        ],
        "stateChips": [
          "구현 복잡도: 2의 거듭제곱 테이블 용량 산정 및…"
        ]
      }
    ]
  }
};
