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
  }
};
