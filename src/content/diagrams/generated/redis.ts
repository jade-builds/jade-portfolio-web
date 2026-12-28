import type { DrawioFlowStep } from "@/components/public/diagrams/DrawioFlowViewer";

export interface GeneratedDrawioEntry {
  title: string;
  subtitle: string;
  downloadHref: string;
  xml: string;
  flowSteps: readonly DrawioFlowStep[];
}

export const REDIS_DRAWIO_DIAGRAMS: Record<string, GeneratedDrawioEntry> = {
  "redis-single-thread-event-loop-io": {
    "title": "Redis 싱글 스레드 이벤트 루프와 epoll I/O (Draw.io + TSX)",
    "subtitle": "I/O 멀티플렉싱, 단일 스레드 원자 실행, O(N) 블로킹 경고를 확인합니다.",
    "downloadHref": "/diagrams/drawio/redis-event-loop.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-event-loop\" name=\"Redis Event Loop\">\n    <mxGraphModel dx=\"900\" dy=\"500\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"760\" pageHeight=\"260\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"clients\" value=\"Client Sockets\" style=\"swimlane;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"16\" y=\"24\" width=\"144\" height=\"190\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"c1\" value=\"GET / INCR\" style=\"rounded=1;\" vertex=\"1\" parent=\"clients\">\n          <mxGeometry x=\"14\" y=\"38\" width=\"116\" height=\"44\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"c2\" value=\"KEYS * (Slow)\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"clients\">\n          <mxGeometry x=\"14\" y=\"108\" width=\"116\" height=\"44\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"mux\" value=\"epoll / kqueue&lt;br/&gt;I/O Threads (6.0+)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"196\" y=\"78\" width=\"138\" height=\"72\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"loop\" value=\"Single-Thread&lt;br/&gt;Event Loop\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"372\" y=\"78\" width=\"138\" height=\"72\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"ram\" value=\"In-Memory RAM&lt;br/&gt;redisObject\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"556\" y=\"26\" width=\"148\" height=\"68\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"bg\" value=\"Background Thread&lt;br/&gt;UNLINK / AOF\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"556\" y=\"138\" width=\"148\" height=\"60\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e1\" value=\"Ready\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"c1\" target=\"mux\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e2\" value=\"Blocking\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"c2\" target=\"mux\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e3\" value=\"Queue\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"mux\" target=\"loop\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e4\" value=\"Atomic us\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"loop\" target=\"ram\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e5\" value=\"Async\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"loop\" target=\"bg\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "epoll 준비 큐",
        "caption": "수만 개 소켓 중 데이터가 도착한 소켓만 epoll/kqueue가 감지해 준비 큐에 올립니다.",
        "activeNodeIds": [
          "c1",
          "mux"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "epoll_wait()",
          "Non-blocking I/O"
        ]
      },
      {
        "label": "단일 스레드 원자 실행",
        "caption": "Event Loop가 명령을 락 없이 순차 실행해 인메모리에서 수 마이크로초 만에 완료합니다.",
        "activeNodeIds": [
          "mux",
          "loop",
          "ram"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "Lock-free Atomic",
          "Latency: µs"
        ]
      },
      {
        "label": "백그라운드 위임",
        "caption": "UNLINK 비동기 삭제와 AOF 디스크 쓰기는 Background Thread로 넘겨 루프 지연을 막습니다.",
        "activeNodeIds": [
          "loop",
          "bg"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "BIO Thread",
          "UNLINK / AOF"
        ]
      },
      {
        "label": "O(N) 블로킹 경고",
        "caption": "KEYS * 같은 O(N) 명령이 들어오면 단일 이벤트 루프가 멈춰 후속 요청이 모두 대기합니다.",
        "activeNodeIds": [
          "c2",
          "mux",
          "loop"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "warnNodeIds": [
          "c2",
          "loop"
        ],
        "stateChips": [
          "⚠ Loop Stall",
          "대안: SCAN 사용"
        ]
      }
    ]
  },
  "redis-object-internal-encoding-memory": {
    "title": "`redisObject`, 내부 인코딩(`int`/`embstr`/`listpack`/`skiplist`)과 메모리 단편화",
    "subtitle": "Redis는 데이터 크기에 따라 int·embstr·listpack 같은 압축 인코딩을 우선 선택하고, 임계치를 초과하면 hashtable·skiplist로 단방향 승격하며 모든 블록은 jemalloc이 관리합니다.",
    "downloadHref": "/diagrams/drawio/redis-object-internal-encoding-memory.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-object-internal-encoding-memory\" name=\"`redisObject`, 내부 인코딩(`int`/`embstr`/`listpack`/`skiplist`)과 메모리 단편화\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"864\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"CMD\" value=\"SET / HSET 명령\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"344\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CHK\" value=\"크기 · 타입 검사\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"344\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"INT\" value=\"int 인코딩 · ptr에 값 직접 저장\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"44\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"EMB\" value=\"embstr 인코딩 · 64B 단일 연속 할당\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"244\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"RAW\" value=\"raw 인코딩 · redisObject + SDS…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"444\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LP\" value=\"listpack 인코딩 · 포인터 없는 연속 배열\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"644\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"HT\" value=\"hashtable / skiplist · 단방향 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"344\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CMD\" target=\"CHK\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"64-bit 정수\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CHK\" target=\"INT\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"문자열 &lt;= 44B\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CHK\" target=\"EMB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"문자열 &gt; 44B\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CHK\" target=\"RAW\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"소형 Hash/ZSet\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CHK\" target=\"LP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"entries/value 임계 …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"LP\" target=\"HT\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "SET / HSET 명령",
        "caption": "SET / HSET 명령",
        "activeNodeIds": [
          "CMD"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "SET / HSET 명령"
        ]
      },
      {
        "label": "크기 · 타입 검사",
        "caption": "크기 · 타입 검사",
        "activeNodeIds": [
          "CHK"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "크기 · 타입 검사"
        ]
      },
      {
        "label": "int 인코딩 · ptr에…",
        "caption": "int 인코딩 · ptr에 값 직접… · embstr 인코딩 · 64B 단일… · raw 인코딩 · redisObje… · listpack 인코딩 · 포인터 …",
        "activeNodeIds": [
          "INT",
          "EMB",
          "RAW",
          "LP"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "int 인코딩 · ptr에 값 …",
          "embstr 인코딩 · 64B …",
          "raw 인코딩 · redisOb…"
        ]
      },
      {
        "label": "hashtable / sk…",
        "caption": "hashtable / skiplis…",
        "activeNodeIds": [
          "HT"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "hashtable / skipl…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 짧은 String 키에 `APPEND`를 호출해도 44B 이하라면 계속 `embstr`을 유지할 거라 생각함 — `embstr`은 읽기 전용으로 설계되어, 길이가 44B 이하라도 `APPEND` 등 수정 명령이 들어오면 즉시 `raw` 인코딩으로 변환된 뒤 수정됩니다.",
        "activeNodeIds": [
          "HT"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "HT"
        ],
        "stateChips": [
          "짧은 String 키에 `APPEND`를 …"
        ]
      }
    ]
  },
  "redis-pipelining-lua-transactions": {
    "title": "Pipelining, `MULTI/EXEC` 트랜잭션과 Lua Script 원자성",
    "subtitle": "Pipelining은 RTT 절감, MULTI/EXEC는 명령 묶음 격리 실행(Rollback 미지원), Lua Script는 서버 내 조건부 분기를 포함한 완전한 원자적 실행을 제공합니다.",
    "downloadHref": "/diagrams/drawio/redis-pipelining-lua-transactions.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-pipelining-lua-transactions\" name=\"Pipelining, `MULTI/EXEC` 트랜잭션과 Lua Script 원자성\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"P1\" value=\"CMD 1, 2, 3 일괄 전송\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"T1\" value=\"WATCH key &amp; GET\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L1\" value=\"KEYS / ARGV 전달\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"P2\" value=\"서버 순차 실행 · (타 요청 끼어들기 가능)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"T2\" value=\"MULTI 큐잉 -&gt; EXEC\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L2\" value=\"단일 스레드 원자 실행 · Read + 조건 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"T3\" value=\"nil 반환 (낙관적 실패)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"76\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"T4\" value=\"일괄 실행 (Rollback 없음)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"154\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P1\" target=\"P2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T1\" target=\"T2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"key 변경됨\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T2\" target=\"T3\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"미변경\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T2\" target=\"T4\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L1\" target=\"L2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "CMD 1, 2, 3 일괄…",
        "caption": "CMD 1, 2, 3 일괄 전송 · WATCH key & GET · KEYS / ARGV 전달",
        "activeNodeIds": [
          "P1",
          "T1",
          "L1"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e5"
        ],
        "stateChips": [
          "CMD 1, 2, 3 일괄 전송",
          "WATCH key & GET",
          "KEYS / ARGV 전달"
        ]
      },
      {
        "label": "서버 순차 실행 · (타 …",
        "caption": "서버 순차 실행 · (타 요청 끼어… · MULTI 큐잉 -> EXEC · 단일 스레드 원자 실행 · Read…",
        "activeNodeIds": [
          "P2",
          "T2",
          "L2"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "서버 순차 실행 · (타 요청 …",
          "MULTI 큐잉 -> EXEC",
          "단일 스레드 원자 실행 · Re…"
        ]
      },
      {
        "label": "nil 반환 (낙관적 실패)",
        "caption": "nil 반환 (낙관적 실패) · 일괄 실행 (Rollback 없음)",
        "activeNodeIds": [
          "T3",
          "T4"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "nil 반환 (낙관적 실패)",
          "일괄 실행 (Rollback 없…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `MULTI/EXEC` 블록 안에 넣으면 중간에 하나가 실패해도 전부 원복될 거라 가정함 — Redis `MULTI/EXEC`는 런타임 실패 시 부분 커밋됩니다. 조건부 취소나 일관된 검증이 필요하면 반드시 Lua Script나 사전 검증 + `WATCH`를 사용하세요.",
        "activeNodeIds": [
          "T3"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "T3"
        ],
        "stateChips": [
          "`MULTI/EXEC` 블록 안에 넣으면 …"
        ]
      }
    ]
  },
  "redis-string-hash-list-patterns": {
    "title": "String, Hash, List 내부 구조와 캐싱·세션·경량 큐 활용",
    "subtitle": "단순 카운터/락은 String, 부분 수정이 잦은 객체는 Hash, 순차 큐는 List(BLMOVE 백업 패턴 포함)로 분리해 경합과 메모리 낭비를 최소화합니다.",
    "downloadHref": "/diagrams/drawio/redis-string-hash-list-patterns.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-string-hash-list-patterns\" name=\"String, Hash, List 내부 구조와 캐싱·세션·경량 큐 활용\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"APP\" value=\"애플리케이션 / 워커\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"STR\" value=\"String · INCR · SET NX EX…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"HSH\" value=\"Hash (listpack) · HSET · …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LST\" value=\"List (quicklist) · LPUSH …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PROC\" value=\"jobs:doing 백업 리스트\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DONE\" value=\"완료 (유실 방지)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"카운터 · 락\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"APP\" target=\"STR\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"세션 · 장바구니\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"APP\" target=\"HSH\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"작업 큐 Push\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"APP\" target=\"LST\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"BLMOVE 원자 이동\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"LST\" target=\"PROC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"처리 성공 시 LREM\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PROC\" target=\"DONE\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "애플리케이션 / 워커",
        "caption": "애플리케이션 / 워커",
        "activeNodeIds": [
          "APP"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3"
        ],
        "stateChips": [
          "애플리케이션 / 워커"
        ]
      },
      {
        "label": "String · INCR …",
        "caption": "String · INCR · SET… · Hash (listpack) · H… · List (quicklist) · …",
        "activeNodeIds": [
          "STR",
          "HSH",
          "LST"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "String · INCR · S…",
          "Hash (listpack) ·…",
          "List (quicklist) …"
        ]
      },
      {
        "label": "jobs:doing 백업 …",
        "caption": "jobs:doing 백업 리스트",
        "activeNodeIds": [
          "PROC"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "jobs:doing 백업 리스트"
        ]
      },
      {
        "label": "완료 (유실 방지)",
        "caption": "완료 (유실 방지)",
        "activeNodeIds": [
          "DONE"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "완료 (유실 방지)"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 거대한 `List`에 `LINDEX`나 `LRANGE 0 -1`을 습관적으로 호출함 — `LRANGE 0 -1`이나 중간 인덱스 탐색은 $O(N)$입니다. 피드/로그용 List는 `LPUSH` 직후 `LTRIM`으로 길이를 제한하고 페이징 범위를 좁게 지정해야 합니다.",
        "activeNodeIds": [
          "PROC"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "PROC"
        ],
        "stateChips": [
          "거대한 `List`에 `LINDEX`나 `…"
        ]
      }
    ]
  },
  "redis-set-zset-leaderboard-rate-limiter": {
    "title": "Set, Sorted Set(SkipList)과 실시간 랭킹·지연 큐·Rate Limiter 구현",
    "subtitle": "Sorted Set은 Hash Table과 SkipList의 이중 구조로 O(1) 멤버 조회와 O(log N) 범위 탐색을 동시에 제공하며, Lua Script와 결합해 Sliding Window Rate Limiter를 원자적으로 구현합니다.",
    "downloadHref": "/diagrams/drawio/redis-set-zset-leaderboard-rate-limiter.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-set-zset-leaderboard-rate-limiter\" name=\"Set, Sorted Set(SkipList)과 실시간 랭킹·지연 큐·Rate Limiter 구현\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"REQ\" value=\"요청 / 이벤트\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"HT\" value=\"Hash Table: member -&gt; score…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SL\" value=\"SkipList: score 정렬 O(log N)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LUA\" value=\"Lua Script (원자 실행)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"REM\" value=\"ZREMRANGEBYSCORE · 0 ~ (now…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CNT\" value=\"ZCARD key\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ADD\" value=\"ZADD now uuid + PEXPIRE\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"REJ\" value=\"429 Too Many Requests\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ZSET\" value=\"ZSET\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"REQ\" target=\"LUA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"1. 만료 로그 제거\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"LUA\" target=\"REM\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"2. 현재 윈도우 카운트\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"REM\" target=\"CNT\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"&lt; limit\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CNT\" target=\"ADD\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"&gt;= limit\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CNT\" target=\"REJ\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"ADD\" target=\"ZSET\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "요청 / 이벤트",
        "caption": "요청 / 이벤트 · Hash Table: member … · SkipList: score 정렬 …",
        "activeNodeIds": [
          "REQ",
          "HT",
          "SL"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "요청 / 이벤트",
          "Hash Table: membe…",
          "SkipList: score 정…"
        ]
      },
      {
        "label": "Lua Script (원자…",
        "caption": "Lua Script (원자 실행)",
        "activeNodeIds": [
          "LUA"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Lua Script (원자 실행)"
        ]
      },
      {
        "label": "ZREMRANGEBYSCO…",
        "caption": "ZREMRANGEBYSCORE · …",
        "activeNodeIds": [
          "REM"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "ZREMRANGEBYSCORE …"
        ]
      },
      {
        "label": "ZCARD key",
        "caption": "ZCARD key",
        "activeNodeIds": [
          "CNT"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "ZCARD key"
        ]
      },
      {
        "label": "ZADD now uuid …",
        "caption": "ZADD now uuid + PEX… · 429 Too Many Reques…",
        "activeNodeIds": [
          "ADD",
          "REJ"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "ZADD now uuid + P…",
          "429 Too Many Requ…"
        ]
      },
      {
        "label": "ZSET",
        "caption": "ZSET",
        "activeNodeIds": [
          "ZSET"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "ZSET"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Rate Limiter `ZSet`의 `member`로 밀리초 타임스탬프 문자열만 넣음 — `ZSet`의 멤버는 고유해야 하므로 동일 밀리초 내 2번째 요청이 첫 번째를 덮어써 카운트가 누락됩니다. 반드시 `ts:uuid`나 요청 시퀀스 등 유니크 값을 멤버로 써야 합니다.",
        "activeNodeIds": [
          "REJ"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "REJ"
        ],
        "stateChips": [
          "Rate Limiter `ZSet`의 `m…"
        ]
      }
    ]
  },
  "redis-streams-pubsub-comparison": {
    "title": "Redis Pub/Sub과 Streams(`XREADGROUP`/`XACK`), Kafka 아키텍처 비교",
    "subtitle": "Redis Streams는 단일 스트림을 여러 Consumer Group에 팬아웃하면서 그룹 내부에서는 메시지를 분산 소비하고, PEL과 XACK/XAUTOCLAIM으로 워커 장애 시 유실을 방지합니다.",
    "downloadHref": "/diagrams/drawio/redis-streams-pubsub-comparison.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-streams-pubsub-comparison\" name=\"Redis Pub/Sub과 Streams(`XREADGROUP`/`XACK`), Kafka 아키텍처 비교\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"P\" value=\"Producer\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"STR\" value=\"Redis Stream · Radix Tree…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"G1\" value=\"Consumer Group A · (c1, c…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"G2\" value=\"Consumer Group B · (독립 팬아…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PEL\" value=\"PEL (XPENDING)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"XADD MAXLEN ~ N\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P\" target=\"STR\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"XREADGROUP &gt;\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"STR\" target=\"G1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"XREADGROUP &gt;\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"STR\" target=\"G2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"미확인 기록\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"G1\" target=\"PEL\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"처리 완료 XACK\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"G1\" target=\"PEL\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Idle 초과 시 XAUTOCL…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PEL\" target=\"G1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Producer",
        "caption": "Producer",
        "activeNodeIds": [
          "P"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Producer"
        ]
      },
      {
        "label": "Redis Stream ·…",
        "caption": "Redis Stream · Radi…",
        "activeNodeIds": [
          "STR"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "Redis Stream · Ra…"
        ]
      },
      {
        "label": "Consumer Group…",
        "caption": "Consumer Group A · … · Consumer Group B · …",
        "activeNodeIds": [
          "G1",
          "G2"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "Consumer Group A …",
          "Consumer Group B …"
        ]
      },
      {
        "label": "PEL (XPENDING)",
        "caption": "PEL (XPENDING)",
        "activeNodeIds": [
          "PEL"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "PEL (XPENDING)"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `XACK`를 호출하면 메시지가 Redis Stream 메모리에서 즉시 삭제된다고 생각함 — `XACK`는 Consumer Group의 **PEL(미확인 목록)에서만 제거**할 뿐, Stream 본체(`XADD`된 로그)의 메모리는 그대로 남습니다. 다른 그룹이 읽을 수 있도록 유지되므로 반드시 `XADD ... MAXLEN ~` 또는 주기적 `XTRIM`으로 메모리를 비워야 합니다.",
        "activeNodeIds": [
          "PEL"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "PEL"
        ],
        "stateChips": [
          "`XACK`를 호출하면 메시지가 Redis…"
        ]
      }
    ]
  },
  "redis-persistence-rdb-aof-hybrid": {
    "title": "Redis 영속성: RDB(CoW `fork`), AOF(`appendfsync`), Hybrid 복구 전략",
    "subtitle": "실무 표준인 Hybrid 영속성 전략은 평소 BIO 스레드로 1초 단위 AOF fsync를 유지하고, Rewrite 시 fork() CoW를 통해 RDB 베이스와 증분 AOF를 결합해 복구 속도와 내구성을 동시에 챙깁니다.",
    "downloadHref": "/diagrams/drawio/redis-persistence-rdb-aof-hybrid.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-persistence-rdb-aof-hybrid\" name=\"Redis 영속성: RDB(CoW `fork`), AOF(`appendfsync`), Hybrid 복구 전략\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"W\" value=\"쓰기 명령\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"MEM\" value=\"메인 스레드 메모리 반영\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"AOF\" value=\"증분 AOF 파일 (BIO fsync)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"FORK\" value=\"fork() 자식 프로세스 · Copy-on-Wr…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"HYB\" value=\"Hybrid Base(RDB) + 증분 AOF\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"REC\" value=\"고속 + 최소 유실 복구\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"W\" target=\"MEM\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"appendfsync every…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"MEM\" target=\"AOF\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"BGSAVE / BGREWRIT…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"MEM\" target=\"FORK\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"aof-use-rdb-pream…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"FORK\" target=\"HYB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"재기동 시 우선 로드\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"HYB\" target=\"REC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "쓰기 명령",
        "caption": "쓰기 명령",
        "activeNodeIds": [
          "W"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "쓰기 명령"
        ]
      },
      {
        "label": "메인 스레드 메모리 반영",
        "caption": "메인 스레드 메모리 반영",
        "activeNodeIds": [
          "MEM"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "메인 스레드 메모리 반영"
        ]
      },
      {
        "label": "증분 AOF 파일 (BIO…",
        "caption": "증분 AOF 파일 (BIO fsyn… · fork() 자식 프로세스 · Co…",
        "activeNodeIds": [
          "AOF",
          "FORK"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "증분 AOF 파일 (BIO fs…",
          "fork() 자식 프로세스 · …"
        ]
      },
      {
        "label": "Hybrid Base(RD…",
        "caption": "Hybrid Base(RDB) + …",
        "activeNodeIds": [
          "HYB"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Hybrid Base(RDB) …"
        ]
      },
      {
        "label": "고속 + 최소 유실 복구",
        "caption": "고속 + 최소 유실 복구",
        "activeNodeIds": [
          "REC"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "고속 + 최소 유실 복구"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: \"Master의 부담을 줄이려고 Master 영속성을 끄고 `systemd` 자동 재시작을 켜둔 채 Replica에만 RDB를 둔다\" — Master가 크래시 후 **빈 상태로 자동 재시작**되면 Replica가 새 빈 Master와 동기화하면서 **Replica의 데이터까지 싹 삭제**해 버립니다. 영속성을 끈 Master는 절대 자동 재시작을 켜지 말고 수동 Failover를 먼저 수행해야 합니다.",
        "activeNodeIds": [
          "FORK"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "FORK"
        ],
        "stateChips": [
          "\"Master의 부담을 줄이려고 Maste…"
        ]
      }
    ]
  },
  "redis-replication-and-sentinel-ha": {
    "title": "Master-Replica 복제(`PSYNC`, `WAIT`)와 Sentinel 자동 Failover",
    "subtitle": "Sentinel은 홀수 노드로 구성되어 Quorum으로 ODOWN을 합의하고 과반수로 Leader를 뽑아 최신 offset Replica를 승격하며, Master는 min-replicas-to-write로 Split-Brain 쓰기를 방어합니다.",
    "downloadHref": "/diagrams/drawio/redis-replication-and-sentinel-ha.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-replication-and-sentinel-ha\" name=\"Master-Replica 복제(`PSYNC`, `WAIT`)와 Sentinel 자동 Failover\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"CLI\" value=\"클라이언트 (Lettuce / Jedis)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S1\" value=\"Sentinel 1] &amp; S2[Sentinel 2…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"M\" value=\"Master (고립 시 min-replicas로 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R1\" value=\"Replica 1 (최신 offset)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R2\" value=\"Replica 2\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"쓰기 요청\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CLI\" target=\"M\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"비동기 복제 (offset / …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"M\" target=\"R1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"비동기 복제\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"M\" target=\"R2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"PING 감시 · Quorum …\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"S1\" target=\"M\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "클라이언트 (Lettuce…",
        "caption": "클라이언트 (Lettuce / Je… · Sentinel 1] & S2[Se…",
        "activeNodeIds": [
          "CLI",
          "S1"
        ],
        "activeEdgeIds": [
          "e1",
          "e4"
        ],
        "stateChips": [
          "클라이언트 (Lettuce / …",
          "Sentinel 1] & S2[…"
        ]
      },
      {
        "label": "Master (고립 시 m…",
        "caption": "Master (고립 시 min-re…",
        "activeNodeIds": [
          "M"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "Master (고립 시 min-…"
        ]
      },
      {
        "label": "Replica 1 (최신 …",
        "caption": "Replica 1 (최신 offse… · Replica 2",
        "activeNodeIds": [
          "R1",
          "R2"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Replica 1 (최신 off…",
          "Replica 2"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Sentinel 2대를 띄우고 `quorum 1`로 설정해 고가용성(HA)을 구성했다고 안심함 — `ODOWN` 판정은 `quorum`을 따르지만 **Leader Sentinel 선출은 항상 전체의 과반수(`N/2 + 1`)**가 필요합니다. 2대 중 1대가 죽으면 과반(2표)을 얻을 수 없어 Failover가 절대 실행되지 않습니다. Sentinel은 반드시 **3대 이상 홀수**로 구성해야 합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "S1"
        ],
        "stateChips": [
          "Sentinel 2대를 띄우고 `quoru…"
        ]
      }
    ]
  },
  "redis-cluster-hash-slots-resarding": {
    "title": "Redis Cluster: 16,384 Hash Slot 샤딩, Gossip 프로토콜과 Hash Tag(`{key}`)",
    "subtitle": "Redis Cluster는 16,384개 해시 슬롯을 마스터 노드들에 분산 배치하고, +10000 Gossip 버스로 장애 감지와 토폴로지를 유지하며 MOVED/ASK 응답으로 Smart Client를 라우팅합니다.",
    "downloadHref": "/diagrams/drawio/redis-cluster-hash-slots-resarding.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-cluster-hash-slots-resarding\" name=\"Redis Cluster: 16,384 Hash Slot 샤딩, Gossip 프로토콜과 Hash Tag(`{key}`)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"236\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"CLI\" value=\"Smart Client · CRC16(key or…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"M1\" value=\"Master 1 · (+ Replica 1)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"M2\" value=\"Master 2 · (+ Replica 2)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"M3\" value=\"Master 3 · (+ Replica 3)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"슬롯 0~5460\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CLI\" target=\"M1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"슬롯 5461~10922\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CLI\" target=\"M2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"슬롯 10923~16383\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CLI\" target=\"M3\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Gossip (+10000 포트…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"M1\" target=\"M2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Gossip\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"M2\" target=\"M3\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"잘못된 노드 요청 시 · MOV…\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"M1\" target=\"CLI\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Smart Client ·…",
        "caption": "Smart Client · CRC1…",
        "activeNodeIds": [
          "CLI"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3"
        ],
        "stateChips": [
          "Smart Client · CR…"
        ]
      },
      {
        "label": "Master 1 · (+ …",
        "caption": "Master 1 · (+ Repli… · Master 2 · (+ Repli… · Master 3 · (+ Repli…",
        "activeNodeIds": [
          "M1",
          "M2",
          "M3"
        ],
        "activeEdgeIds": [
          "e4",
          "e5",
          "e6"
        ],
        "stateChips": [
          "Master 1 · (+ Rep…",
          "Master 2 · (+ Rep…",
          "Master 3 · (+ Rep…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 클러스터 방화벽에서 Redis 기본 포트(6379)만 열고 `+10000` 클러스터 버스 포트(16379)를 막아둠 — 노드 간 Gossip 통신과 Failover 투표는 모두 `client_port + 10000`(16379)으로 이루어집니다. 이 포트가 막히면 클러스터가 합쳐지지 않거나 Split 상태에 빠집니다.",
        "activeNodeIds": [
          "CLI"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "CLI"
        ],
        "stateChips": [
          "클러스터 방화벽에서 Redis 기본 포트(…"
        ]
      }
    ]
  },
  "redis-eviction-policies-oom-prevention": {
    "title": "`maxmemory`와 Eviction 정책(LRU/LFU) 선택 기준 및 OOM 방지",
    "subtitle": "Redis는 maxmemory 초과 시 정책에 따라 OOM을 반환하거나 랜덤 샘플링 기반 Eviction Pool(LRU/LFU)로 희생 키를 골라 BIO 스레드로 비동기 해제한 뒤 신규 쓰기를 수용합니다.",
    "downloadHref": "/diagrams/drawio/redis-eviction-policies-oom-prevention.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-eviction-policies-oom-prevention\" name=\"`maxmemory`와 Eviction 정책(LRU/LFU) 선택 기준 및 OOM 방지\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"CMD\" value=\"쓰기 명령 수신\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CHK\" value=\"used_memory &gt; · maxmemory?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"EXEC\" value=\"정상 실행 &amp; Passive TTL 체크\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"POL\" value=\"정책 확인\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ERR\" value=\"OOM 에러 반환\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SMP\" value=\"samples개 랜덤 추출 · Eviction P…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"BIO\" value=\"BIO 스레드 비동기 해제 후 쓰기 진행\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CMD\" target=\"CHK\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"No\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CHK\" target=\"EXEC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Yes\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CHK\" target=\"POL\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"noeviction\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"POL\" target=\"ERR\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"allkeys / volatile\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"POL\" target=\"SMP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"lazyfree yes\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SMP\" target=\"BIO\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "쓰기 명령 수신",
        "caption": "쓰기 명령 수신",
        "activeNodeIds": [
          "CMD"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "쓰기 명령 수신"
        ]
      },
      {
        "label": "used_memory > …",
        "caption": "used_memory > · max…",
        "activeNodeIds": [
          "CHK"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "used_memory > · m…"
        ]
      },
      {
        "label": "정상 실행 & Passiv…",
        "caption": "정상 실행 & Passive TTL… · 정책 확인",
        "activeNodeIds": [
          "EXEC",
          "POL"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "정상 실행 & Passive T…",
          "정책 확인"
        ]
      },
      {
        "label": "OOM 에러 반환",
        "caption": "OOM 에러 반환 · samples개 랜덤 추출 · Ev…",
        "activeNodeIds": [
          "ERR",
          "SMP"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "OOM 에러 반환",
          "samples개 랜덤 추출 · …"
        ]
      },
      {
        "label": "BIO 스레드 비동기 해제…",
        "caption": "BIO 스레드 비동기 해제 후 쓰기…",
        "activeNodeIds": [
          "BIO"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "BIO 스레드 비동기 해제 후 …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 분산 락이나 세션 저장소와 캐시를 한 Redis에 두고 `volatile-lru`를 설정하면 안전할 거라 생각함 — 분산 락(`SET lock NX PX 30000`)과 세션 키에도 모두 TTL이 걸려 있으므로 `volatile-lru`의 제거 대상에 포함됩니다. 락·세션·큐와 캐시는 반드시 별도 Redis 인스턴스로 분리하고 락/큐는 `noeviction`으로 운영해야 합니다.",
        "activeNodeIds": [
          "ERR"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "ERR"
        ],
        "stateChips": [
          "분산 락이나 세션 저장소와 캐시를 한 Re…"
        ]
      }
    ]
  },
  "redis-cache-stampede-penetration-avalanche": {
    "title": "캐시 3대 장애(Stampede·Penetration·Avalanche)와 Blocking 명령(`KEYS`→`SCAN`) 대응",
    "subtitle": "다층 캐시 아키텍처는 Bloom Filter(Penetration), TTL Jitter(Avalanche), Singleflight/PER(Stampede), 그리고 로컬 2-Tier 캐시(Hot Key)를 결합해 DB 연쇄 장애를 차단합니다.",
    "downloadHref": "/diagrams/drawio/redis-cache-stampede-penetration-avalanche.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-cache-stampede-penetration-avalanche\" name=\"캐시 3대 장애(Stampede·Penetration·Avalanche)와 Blocking 명령(`KEYS`→`SCAN`) 대응\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"REQ\" value=\"클라이언트 조회\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L1\" value=\"1차: 로컬 캐시 / Bloom Filter\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"BLOCK\" value=\"404 반환 (DB 보호)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L2\" value=\"2차: Redis 조회 · (TTL Jitter …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"OK\" value=\"응답 반환\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SF\" value=\"Singleflight / 분산 락 · 1개 요청…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"Origin DB\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"REQ\" target=\"L1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"없는 ID 즉시 차단\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L1\" target=\"BLOCK\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"L1 미스\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L1\" target=\"L2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"히트 / PER 임박 시 백그라…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L2\" target=\"OK\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"미스\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L2\" target=\"SF\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SF\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"Null이면 단기 Null 캐시\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"DB\" target=\"L2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "클라이언트 조회",
        "caption": "클라이언트 조회",
        "activeNodeIds": [
          "REQ"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "클라이언트 조회"
        ]
      },
      {
        "label": "1차: 로컬 캐시 / Bl…",
        "caption": "1차: 로컬 캐시 / Bloom F…",
        "activeNodeIds": [
          "L1"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "1차: 로컬 캐시 / Bloom…"
        ]
      },
      {
        "label": "404 반환 (DB 보호)",
        "caption": "404 반환 (DB 보호) · 2차: Redis 조회 · (TTL…",
        "activeNodeIds": [
          "BLOCK",
          "L2"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "404 반환 (DB 보호)",
          "2차: Redis 조회 · (T…"
        ]
      },
      {
        "label": "응답 반환",
        "caption": "응답 반환 · Singleflight / 분산 락…",
        "activeNodeIds": [
          "OK",
          "SF"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "응답 반환",
          "Singleflight / 분산…"
        ]
      },
      {
        "label": "Origin DB",
        "caption": "Origin DB",
        "activeNodeIds": [
          "DB"
        ],
        "activeEdgeIds": [
          "e7"
        ],
        "stateChips": [
          "Origin DB"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `SCAN 0 MATCH user:123:* COUNT 10`을 한 번만 호출했는데 빈 배열이 나왔다고 해당 키가 없다고 단정함 — `COUNT`는 '스캔할 해시 테이블 슬롯 수 힌트'입니다. `MATCH` 조건에 맞는 키가 그 10개 버킷에 없으면 `cursor != 0`이면서 빈 리스트가 반환됩니다. 반드시 **`cursor`가 `0`으로 돌아올 때까지 반복**해야 합니다.",
        "activeNodeIds": [
          "SF"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "SF"
        ],
        "stateChips": [
          "`SCAN 0 MATCH user:123:…"
        ]
      }
    ]
  },
  "redis-distributed-lock-redlock-interview": {
    "title": "분산 락(`SET NX PX`·Redisson Watchdog·Redlock)과 Redis 운영 설계 정리",
    "subtitle": "실무 분산 락은 SET NX PX/Redisson Watchdog으로 경합과 만료를 제어하고 Lua로 안전하게 해제하되, GC Pause나 비동기 복제 Failover 한계를 DB 정합성 검증으로 보완합니다.",
    "downloadHref": "/diagrams/drawio/redis-distributed-lock-redlock-interview.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"redis-distributed-lock-redlock-interview\" name=\"분산 락(`SET NX PX`·Redisson Watchdog·Redlock)과 Redis 운영 설계 정리\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"A\" value=\"클라이언트 A\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R\" value=\"Redis 락 저장소\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"Origin DB · 낙관적 락 / Fencing…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"B\" value=\"클라이언트 B\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"WARN\" value=\"Redlock 또는 DB 이중 방어 필수\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. SET lock uuid …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"A\" target=\"R\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"획득 실패 -&gt; Pub/Sub …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"B\" target=\"R\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"2. 작업 수행 (필요 시 Wa…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"A\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"3. finally: Lua(G…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"A\" target=\"R\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"해제 알림 -&gt; B 재시도\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"R\" target=\"B\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Master 비동기 Failov…\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"R\" target=\"WARN\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "클라이언트 A",
        "caption": "클라이언트 A",
        "activeNodeIds": [
          "A"
        ],
        "activeEdgeIds": [
          "e1",
          "e3",
          "e4"
        ],
        "stateChips": [
          "클라이언트 A"
        ]
      },
      {
        "label": "Redis 락 저장소",
        "caption": "Redis 락 저장소 · Origin DB · 낙관적 락 /…",
        "activeNodeIds": [
          "R",
          "DB"
        ],
        "activeEdgeIds": [
          "e5",
          "e6"
        ],
        "stateChips": [
          "Redis 락 저장소",
          "Origin DB · 낙관적 락…"
        ]
      },
      {
        "label": "클라이언트 B",
        "caption": "클라이언트 B · Redlock 또는 DB 이중 방어…",
        "activeNodeIds": [
          "B",
          "WARN"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "클라이언트 B",
          "Redlock 또는 DB 이중 …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `@Transactional` 메서드 안에서 Redis 분산 락을 획득하고 `finally`에서 해제함 — 트랜잭션 커밋은 메서드가 끝난 뒤 스프링 AOP 프록시에서 실행됩니다. 커밋 전에 락이 먼저 풀리면 다른 스레드가 이전 잔액/재고를 읽어 동시성 버그가 재발하므로, **반드시 락 획득 → 별도 `@Transactional(REQUIRES_NEW)` 호출(커밋 완료) → 락 해제** 순서를 지켜야 합니다.",
        "activeNodeIds": [
          "WARN"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "WARN"
        ],
        "stateChips": [
          "`@Transactional` 메서드 안에…"
        ]
      }
    ]
  }
};
