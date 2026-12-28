import type { DrawioFlowStep } from "@/components/public/diagrams/DrawioFlowViewer";

export interface GeneratedDrawioEntry {
  title: string;
  subtitle: string;
  downloadHref: string;
  xml: string;
  flowSteps: readonly DrawioFlowStep[];
}

export const CS_DRAWIO_DIAGRAMS: Record<string, GeneratedDrawioEntry> = {
  "cs-cpu-memory-cache-hierarchy": {
    "title": "CPU 메모리 계층 피라미드 (세로 계층 흐름)",
    "subtitle": "상단 CPU 코어에서 하단 NVMe SSD까지 내려가는 수직 메모리 계층을 시각화합니다.",
    "downloadHref": "/diagrams/drawio/cs-cpu-memory-cache-hierarchy.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"cs-cache-hierarchy\" name=\"CPU Memory Hierarchy Vertical\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"430\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"cpu-pkg\" value=\"CPU 패키지 내부 (초고속 SRAM 계층)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"60\" y=\"14\" width=\"600\" height=\"206\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"core0\" value=\"CPU Core 0&lt;br/&gt;명령 실행 (0.5ns)\" style=\"rounded=1;\" vertex=\"1\" parent=\"cpu-pkg\">\n          <mxGeometry x=\"44\" y=\"34\" width=\"170\" height=\"52\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"core1\" value=\"CPU Core 1&lt;br/&gt;동일 캐시 라인 경쟁\" style=\"rounded=1;dashed=1;\" vertex=\"1\" parent=\"cpu-pkg\">\n          <mxGeometry x=\"386\" y=\"34\" width=\"170\" height=\"52\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"l1\" value=\"L1 / L2 캐시 (~1~4ns)&lt;br/&gt;64바이트 캐시 라인 단위 적재\" style=\"rounded=1;\" vertex=\"1\" parent=\"cpu-pkg\">\n          <mxGeometry x=\"165\" y=\"100\" width=\"270\" height=\"48\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"l3\" value=\"공유 L3 캐시 (~12ns)\" style=\"rounded=1;\" vertex=\"1\" parent=\"cpu-pkg\">\n          <mxGeometry x=\"200\" y=\"156\" width=\"200\" height=\"38\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"ram\" value=\"메인 메모리 RAM (~80ns)&lt;br/&gt;캐시 미스 시 64B 블록 로드\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"235\" y=\"246\" width=\"250\" height=\"66\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"ssd\" value=\"NVMe SSD (~50µs)&lt;br/&gt;OS Page Fault 발생 시 디스크 I/O\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"220\" y=\"344\" width=\"280\" height=\"68\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e1\" value=\"Hit (1ns)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"core0\" target=\"l1\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e2\" value=\"MESI 무효화\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"core1\" target=\"l1\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e3\" value=\"L1/L2 Miss\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"l1\" target=\"l3\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e4\" value=\"64B 채우기\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"l3\" target=\"ram\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e5\" value=\"Page Fault\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"ram\" target=\"ssd\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "L1 Hit (~1ns)",
        "caption": "배열의 연속 원소를 순회하면 이미 적재된 64바이트 캐시 라인에서 1ns 만에 즉시 Hit됩니다.",
        "activeNodeIds": [
          "core0",
          "l1"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Latency: ~1ns",
          "공간 지역성 Hit"
        ]
      },
      {
        "label": "캐시 미스 → RAM",
        "caption": "L1/L3에 모두 없으면 하단 RAM(~80ns)에서 64바이트 블록 전체를 캐시로 끌어올립니다.",
        "activeNodeIds": [
          "l1",
          "l3",
          "ram"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "Latency: ~80ns",
          "64B 캐시 라인 적재"
        ]
      },
      {
        "label": "Page Fault → NVMe",
        "caption": "RAM에도 페이지가 없으면 OS Page Fault로 최하단 NVMe SSD(~50µs)까지 내려갑니다.",
        "activeNodeIds": [
          "ram",
          "ssd"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "warnNodeIds": [
          "ssd"
        ],
        "stateChips": [
          "Latency: ~50µs",
          "OS Page Fault"
        ]
      },
      {
        "label": "False Sharing",
        "caption": "Core 0과 Core 1이 같은 64바이트 라인의 다른 변수를 쓰면 MESI 무효화가 반복됩니다.",
        "activeNodeIds": [
          "core0",
          "core1",
          "l1"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "warnNodeIds": [
          "core1",
          "l1"
        ],
        "stateChips": [
          "MESI 무효화 반복",
          "해결: 64B 패딩"
        ]
      }
    ]
  },
  "cs-process-thread-context-switch": {
    "title": "프로세스 vs 스레드, PCB/TCB와 컨텍스트 스위칭 비용",
    "subtitle": "스레드 A에서 OS 커널 스케줄러를 거쳐 스레드 B로 문맥이 전환되는 시퀀스",
    "downloadHref": "/diagrams/drawio/cs-process-thread-context-switch.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"cs-process-thread-context-switch\" name=\"프로세스 vs 스레드, PCB/TCB와 컨텍스트 스위칭 비용\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"T1\" value=\"Thread A (User)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Kernel\" value=\"OS Kernel / Scheduler\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"T2\" value=\"Thread B (User)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"376\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"Timer Interrupt / B…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T1\" target=\"Kernel\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Restore Thread B Re…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Kernel\" target=\"T2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Timer Interrup…",
        "caption": "Thread A (User) → OS Kernel / Scheduler: Timer Interrupt / Blocking Syscall",
        "activeNodeIds": [
          "T1",
          "Kernel"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Timer Interrupt / Block…"
        ]
      },
      {
        "label": "Restore Thread…",
        "caption": "OS Kernel / Scheduler → Thread B (User): Restore Thread B Registers & PC",
        "activeNodeIds": [
          "Kernel",
          "T2"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Restore Thread B Regist…"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "스레드는 프로세스 내의 모든 메모리 영역을 공유하므로 Stack도 공유한다고 답함 — Heap은 공유·동기화 대상, Stack은 스레드 전용(단, 포인터로 타 스레드 스택 주소를 넘기면 물리적 접근은 가능하므로 주의)으로 구분하세요.",
        "activeNodeIds": [
          "T2"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "T2"
        ],
        "stateChips": [
          "스레드는 프로세스 내의 모든 메모리 영역을…"
        ]
      }
    ]
  },
  "cs-virtual-memory-paging-gc": {
    "title": "가상 메모리·페이징·TLB와 OOM 및 GC Stop-the-world",
    "subtitle": "가상 주소가 TLB, 다단계 페이지 테이블 워크, Page Fault 핸들러 및 OOM 회수 경로를 거치는 흐름",
    "downloadHref": "/diagrams/drawio/cs-virtual-memory-paging-gc.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"cs-virtual-memory-paging-gc\" name=\"가상 메모리·페이징·TLB와 OOM 및 GC Stop-the-world\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"VA\" value=\"Virtual Address (VPN + Offs…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"MMU\" value=\"MMU / TLB Lookup\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PA\" value=\"Physical Frame (RAM)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PTW\" value=\"4-Level Page Table Walk\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Kernel\" value=\"Kernel Fault Handler\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"OOM\" value=\"Reclaim / Swap / OOM Killer\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"VA\" target=\"MMU\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"TLB Hit\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"MMU\" target=\"PA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"TLB Miss\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"MMU\" target=\"PTW\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Present = 1\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PTW\" target=\"PA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Present = 0 (Page…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PTW\" target=\"Kernel\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Alloc Frame / Dis…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Kernel\" target=\"PA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"RAM Exhausted\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Kernel\" target=\"OOM\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Virtual Addres…",
        "caption": "Virtual Address (VP…",
        "activeNodeIds": [
          "VA"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Virtual Address (…"
        ]
      },
      {
        "label": "MMU / TLB Look…",
        "caption": "MMU / TLB Lookup",
        "activeNodeIds": [
          "MMU"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "MMU / TLB Lookup"
        ]
      },
      {
        "label": "Physical Frame…",
        "caption": "Physical Frame (RAM) · 4-Level Page Table …",
        "activeNodeIds": [
          "PA",
          "PTW"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "Physical Frame (R…",
          "4-Level Page Tabl…"
        ]
      },
      {
        "label": "Kernel Fault H…",
        "caption": "Kernel Fault Handler",
        "activeNodeIds": [
          "Kernel"
        ],
        "activeEdgeIds": [
          "e6",
          "e7"
        ],
        "stateChips": [
          "Kernel Fault Hand…"
        ]
      },
      {
        "label": "Reclaim / Swap…",
        "caption": "Reclaim / Swap / OO…",
        "activeNodeIds": [
          "OOM"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Reclaim / Swap / …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 가상 메모리 크기(VSZ)와 실제 물리 메모리 점유량(RSS)을 동일시함 — 모니터링 지표는 VSZ 대신 실제 물리 메모리 점유량인 **RSS(또는 컨테이너 `working_set_bytes`)**를 기준으로 포화 여부를 판단해야 합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "OOM"
        ],
        "stateChips": [
          "가상 메모리 크기(VSZ)와 실제 물리 메…"
        ]
      }
    ]
  },
  "cs-concurrency-lock-deadlock": {
    "title": "동시성 제어: Race Condition, Mutex/Semaphore/CAS와 데드락",
    "subtitle": "현대 Futex 기반 Mutex의 유저 공간 Fast-Path CAS 시도와 경합 시 커널 대기/기상 흐름",
    "downloadHref": "/diagrams/drawio/cs-concurrency-lock-deadlock.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"cs-concurrency-lock-deadlock\" name=\"동시성 제어: Race Condition, Mutex/Semaphore/CAS와 데드락\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Req\" value=\"Thread Requests Lock\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CAS\" value=\"User-space CAS (Fast-Path)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CS\" value=\"Execute Critical Section\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Spin\" value=\"Adaptive Spin / Futex Wait\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Wake\" value=\"Woken by Owner Unlock\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Unlock\" value=\"Release Barrier + Unlock …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Req\" target=\"CAS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Success (No Conte…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CAS\" target=\"CS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Fail (Contended)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CAS\" target=\"Spin\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Kernel Sleep Queue\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Spin\" target=\"Wake\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Wake\" target=\"CAS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CS\" target=\"Unlock\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Thread Request…",
        "caption": "Thread Requests Lock",
        "activeNodeIds": [
          "Req"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Thread Requests L…"
        ]
      },
      {
        "label": "User-space CAS…",
        "caption": "User-space CAS (Fas…",
        "activeNodeIds": [
          "CAS"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "User-space CAS (F…"
        ]
      },
      {
        "label": "Execute Critic…",
        "caption": "Execute Critical Se… · Adaptive Spin / Fut…",
        "activeNodeIds": [
          "CS",
          "Spin"
        ],
        "activeEdgeIds": [
          "e4",
          "e6"
        ],
        "stateChips": [
          "Execute Critical …",
          "Adaptive Spin / F…"
        ]
      },
      {
        "label": "Woken by Owner…",
        "caption": "Woken by Owner Unlo… · Release Barrier + U…",
        "activeNodeIds": [
          "Wake",
          "Unlock"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Woken by Owner Un…",
          "Release Barrier +…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `volatile` 키워드만 붙이면 `count++` 연산도 스레드 안전(Thread-Safe)해진다고 착각함 — 복합 연산에는 반드시 `Atomic*`(CAS) 또는 `Mutex/synchronized`를 사용해야 합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Unlock"
        ],
        "stateChips": [
          "`volatile` 키워드만 붙이면 `co…"
        ]
      }
    ]
  },
  "net-osi-tcp-ip-handshake": {
    "title": "OSI 7계층과 TCP 3-Way Handshake, 흐름 제어·혼잡 제어",
    "subtitle": "TCP 3-Way 연결 수립(SYN/Accept Queue), 윈도우 기반 전송, 4-Way 종료 및 TIME_WAIT 전체 생애주기",
    "downloadHref": "/diagrams/drawio/net-osi-tcp-ip-handshake.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"net-osi-tcp-ip-handshake\" name=\"OSI 7계층과 TCP 3-Way Handshake, 흐름 제어·혼잡 제어\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Client\" value=\"Client Socket\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Server\" value=\"Server Kernel (SYN/Acce…\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"SYN (seq=x, MSS, WS…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Client\" target=\"Server\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"SYN + ACK (seq=y, a…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Server\" target=\"Client\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"ACK (ack=y+1)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Client\" target=\"Server\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Data Segments &lt;= mi…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Client\" target=\"Server\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"FIN (Active Close)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Client\" target=\"Server\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"ACK\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Server\" target=\"Client\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "SYN (seq=x, MS…",
        "caption": "Client Socket → Server Kernel (SYN/Accept Q): SYN (seq=x, MSS, WScale)",
        "activeNodeIds": [
          "Client",
          "Server"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "SYN (seq=x, MSS, WScale)"
        ]
      },
      {
        "label": "SYN + ACK (seq…",
        "caption": "Server Kernel (SYN/Accept Q) → Client Socket: SYN + ACK (seq=y, ack=x+1)",
        "activeNodeIds": [
          "Server",
          "Client"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "SYN + ACK (seq=y, ack=x…"
        ]
      },
      {
        "label": "ACK (ack=y+1)",
        "caption": "Client Socket → Server Kernel (SYN/Accept Q): ACK (ack=y+1)",
        "activeNodeIds": [
          "Client",
          "Server"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "ACK (ack=y+1)"
        ]
      },
      {
        "label": "Data Segments …",
        "caption": "Client Socket → Server Kernel (SYN/Accept Q): Data Segments <= min(rwnd, cwnd)",
        "activeNodeIds": [
          "Client",
          "Server"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Data Segments <= min(rw…"
        ]
      },
      {
        "label": "FIN (Active Cl…",
        "caption": "Client Socket → Server Kernel (SYN/Accept Q): FIN (Active Close)",
        "activeNodeIds": [
          "Client",
          "Server"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "FIN (Active Close)"
        ]
      },
      {
        "label": "ACK",
        "caption": "Server Kernel (SYN/Accept Q) → Client Socket: ACK",
        "activeNodeIds": [
          "Server",
          "Client"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "ACK"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "서버에서 클라이언트가 연결을 먼저 끊어 서버에 `TIME_WAIT`가 남으면 80/443 포트가 고갈된다고 오해함 — 인바운드 443 포트는 여러 클라이언트 IP/포트 조합을 무제한 수용 가능하며, 아웃바운드 연결의 임시 포트 고갈과 구분해 설명하세요.",
        "activeNodeIds": [
          "Server"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Server"
        ],
        "stateChips": [
          "서버에서 클라이언트가 연결을 먼저 끊어 서…"
        ]
      }
    ]
  },
  "net-http-https-tls-evolution": {
    "title": "HTTP/1.1 → HTTP/2 → HTTP/3(QUIC) 진화와 TLS 핸드셰이크",
    "subtitle": "TLS 1.3의 1-RTT 키 교환/인증서 검증 후 즉시 HTTP/2 멀티플렉싱 프레임이 교환되는 과정",
    "downloadHref": "/diagrams/drawio/net-http-https-tls-evolution.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"net-http-https-tls-evolution\" name=\"HTTP/1.1 → HTTP/2 → HTTP/3(QUIC) 진화와 TLS 핸드셰이크\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S\" value=\"Server (TLS 1.3 + HTTP/…\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"ClientHello (SNI, A…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"S\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"ServerHello (key_sh…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Finished + HTTP/2 S…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"S\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"HTTP/2 Interleaved …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "ClientHello (S…",
        "caption": "Client → Server (TLS 1.3 + HTTP/2): ClientHello (SNI, ALPN=h2, key_share)",
        "activeNodeIds": [
          "C",
          "S"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "ClientHello (SNI, ALPN=…"
        ]
      },
      {
        "label": "ServerHello (k…",
        "caption": "Server (TLS 1.3 + HTTP/2) → Client: ServerHello (key_share) + Encrypted(Cert, CertVerify, Finished)",
        "activeNodeIds": [
          "S",
          "C"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "ServerHello (key_share)…"
        ]
      },
      {
        "label": "Finished + HTT…",
        "caption": "Client → Server (TLS 1.3 + HTTP/2): Finished + HTTP/2 Stream 1 & 3 (AES-GCM Encrypted)",
        "activeNodeIds": [
          "C",
          "S"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Finished + HTTP/2 Strea…"
        ]
      },
      {
        "label": "HTTP/2 Interle…",
        "caption": "Server (TLS 1.3 + HTTP/2) → Client: HTTP/2 Interleaved Frames (Stream 1 & 3)",
        "activeNodeIds": [
          "S",
          "C"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "HTTP/2 Interleaved Fram…"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "HTTP/2를 쓰면 패킷 유실 상황에서도 모든 스트림이 막히지 않고 독립 처리된다고 답변함 — HTTP/2는 'HTTP HOL 해소 + TCP HOL 잔존', HTTP/3는 '둘 다 해소'로 명확히 구분하세요.",
        "activeNodeIds": [
          "S"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "S"
        ],
        "stateChips": [
          "HTTP/2를 쓰면 패킷 유실 상황에서도 …"
        ]
      }
    ]
  },
  "net-dns-loadbalancer-io-multiplexing": {
    "title": "DNS, L4/L7 로드밸런서와 커널 I/O 멀티플렉싱(epoll/kqueue)",
    "subtitle": "DNS 해석부터 L4/L7 로드밸런서, 그리고 백엔드 커널 `epoll` 이벤트 루프까지 이어지는 요청 처리 파이프라인",
    "downloadHref": "/diagrams/drawio/net-dns-loadbalancer-io-multiplexing.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"net-dns-loadbalancer-io-multiplexing\" name=\"DNS, L4/L7 로드밸런서와 커널 I/O 멀티플렉싱(epoll/kqueue)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Client\" value=\"Client Browser / App\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DNS\" value=\"Recursive -&gt; Auth DNS\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L4\" value=\"L4 LB (NLB / DSR)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L7\" value=\"L7 LB / Proxy (Envoy / Ngin…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Loop\" value=\"Event Loop (epoll / kqueue)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"App\" value=\"Upstream Backend Workers\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. DNS Lookup\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Client\" target=\"DNS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"2. TCP/TLS\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Client\" target=\"L4\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Forward Packet\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L4\" target=\"L7\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"epoll_wait Ready …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L7\" target=\"Loop\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Non-blocking read…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Loop\" target=\"App\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Client Browser…",
        "caption": "Client Browser / App",
        "activeNodeIds": [
          "Client"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "Client Browser / …"
        ]
      },
      {
        "label": "Recursive -> A…",
        "caption": "Recursive -> Auth D… · L4 LB (NLB / DSR)",
        "activeNodeIds": [
          "DNS",
          "L4"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Recursive -> Auth…",
          "L4 LB (NLB / DSR)"
        ]
      },
      {
        "label": "L7 LB / Proxy …",
        "caption": "L7 LB / Proxy (Envo…",
        "activeNodeIds": [
          "L7"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "L7 LB / Proxy (En…"
        ]
      },
      {
        "label": "Event Loop (ep…",
        "caption": "Event Loop (epoll /…",
        "activeNodeIds": [
          "Loop"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Event Loop (epoll…"
        ]
      },
      {
        "label": "Upstream Backe…",
        "caption": "Upstream Backend Wo…",
        "activeNodeIds": [
          "App"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Upstream Backend …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `epoll`은 커널이 읽기/쓰기까지 비동기로 다 끝내준 뒤 완료 알림만 주는 Asynchronous I/O라고 답함 — `epoll`/`kqueue`는 **Synchronous I/O Multiplexing**으로 분류하고, 진짜 완료 통지형 비동기(Completion-based Async I/O)는 `io_uring`이나 POSIX AIO/IOCP로 구분하세요.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "App"
        ],
        "stateChips": [
          "`epoll`은 커널이 읽기/쓰기까지 비동…"
        ]
      }
    ]
  },
  "db-btree-index-execution-plan": {
    "title": "B+Tree 인덱스의 물리 구조, 커버링 인덱스와 실행 계획(EXPLAIN)",
    "subtitle": "옵티마이저 계획 선택 후 세컨더리 B+Tree에서 커버링 인덱스 직행 vs ICP 및 클러스터드 PK 2차 탐색 경로",
    "downloadHref": "/diagrams/drawio/db-btree-index-execution-plan.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"db-btree-index-execution-plan\" name=\"B+Tree 인덱스의 물리 구조, 커버링 인덱스와 실행 계획(EXPLAIN)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"SQL\" value=\"SQL Query\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Opt\" value=\"Optimizer (Stats &amp; Cost)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Sec\" value=\"B+Tree Root -&gt; Branch -&gt; Le…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Result\" value=\"Return Rows Directly\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ICP\" value=\"ICP Filter on Index Leaf\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Clus\" value=\"Clustered Index (PK B+Tree)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SQL\" target=\"Opt\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Secondary Index\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Opt\" target=\"Sec\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Covering Index (U…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Sec\" target=\"Result\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Need Extra Columns\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Sec\" target=\"ICP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Extract PK\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"ICP\" target=\"Clus\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Clus\" target=\"Result\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "SQL Query",
        "caption": "SQL Query",
        "activeNodeIds": [
          "SQL"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "SQL Query"
        ]
      },
      {
        "label": "Optimizer (Sta…",
        "caption": "Optimizer (Stats & …",
        "activeNodeIds": [
          "Opt"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Optimizer (Stats …"
        ]
      },
      {
        "label": "B+Tree Root ->…",
        "caption": "B+Tree Root -> Bran…",
        "activeNodeIds": [
          "Sec"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "B+Tree Root -> Br…"
        ]
      },
      {
        "label": "Return Rows Di…",
        "caption": "Return Rows Directly · ICP Filter on Index…",
        "activeNodeIds": [
          "Result",
          "ICP"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Return Rows Direc…",
          "ICP Filter on Ind…"
        ]
      },
      {
        "label": "Clustered Inde…",
        "caption": "Clustered Index (PK…",
        "activeNodeIds": [
          "Clus"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "Clustered Index (…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 카디널리티(선택도)가 낮아도 무조건 인덱스를 많이 걸수록 조회 성능이 좋아진다고 생각함 — 인덱스는 카디널리티와 쿼리 패턴을 보고 최소한으로 유지하되, 저카디널리티 컬럼은 단독이 아니라 복합 인덱스의 후위나 조건부 인덱스 활용을 검토하세요.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Clus"
        ],
        "stateChips": [
          "카디널리티(선택도)가 낮아도 무조건 인덱스…"
        ]
      }
    ]
  },
  "db-acid-transaction-isolation-mvcc": {
    "title": "ACID 트랜잭션, 격리 수준 4단계와 MVCC(Undo Log) 내부 동작",
    "subtitle": "쓰기 트랜잭션의 Undo/Buffer Pool/Redo 갱신과 읽기 트랜잭션의 Read View·Undo 체인 스냅샷 조회 흐름",
    "downloadHref": "/diagrams/drawio/db-acid-transaction-isolation-mvcc.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"db-acid-transaction-isolation-mvcc\" name=\"ACID 트랜잭션, 격리 수준 4단계와 MVCC(Undo Log) 내부 동작\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"T1\" value=\"Tx B (UPDATE Row)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Undo\" value=\"Undo Log Chain (DB_ROLL_P…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"BP\" value=\"Buffer Pool (Dirty Page)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Redo\" value=\"Redo Log (WAL Disk)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"T2\" value=\"Tx A (Consistent SELECT)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"Write Old Version\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T1\" target=\"Undo\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Update Page + DB_…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T1\" target=\"BP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"COMMIT (fsync)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T1\" target=\"Redo\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Check Read View\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T2\" target=\"BP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"DB_TRX_ID Not Vis…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"BP\" target=\"Undo\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Return Snapshot R…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Undo\" target=\"T2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Tx B (UPDATE R…",
        "caption": "Tx B (UPDATE Row)",
        "activeNodeIds": [
          "T1"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3"
        ],
        "stateChips": [
          "Tx B (UPDATE Row)"
        ]
      },
      {
        "label": "Undo Log Chain…",
        "caption": "Undo Log Chain (DB_… · Buffer Pool (Dirty … · Redo Log (WAL Disk)",
        "activeNodeIds": [
          "Undo",
          "BP",
          "Redo"
        ],
        "activeEdgeIds": [
          "e5",
          "e6"
        ],
        "stateChips": [
          "Undo Log Chain (D…",
          "Buffer Pool (Dirt…",
          "Redo Log (WAL Dis…"
        ]
      },
      {
        "label": "Tx A (Consiste…",
        "caption": "Tx A (Consistent SE…",
        "activeNodeIds": [
          "T2"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Tx A (Consistent …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Repeatable Read에서 `SELECT`한 값과 같은 트랜잭션 내 `UPDATE`가 보는 값이 항상 같다고 가정함 — 조회한 값을 기반으로 수정·차감하려면 반드시 처음부터 `SELECT ... FOR UPDATE`로 현재 읽기를 하거나, `UPDATE ... WHERE stock >= ?`처럼 조건부 원자 업데이트를 해야 Lost Update를 막습니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "T2"
        ],
        "stateChips": [
          "Repeatable Read에서 `SELE…"
        ]
      }
    ]
  },
  "db-locking-deadlock-optimistic-pessimistic": {
    "title": "DB 락(Record/Gap/Next-Key), 낙관적 vs 비관적 락과 데드락 대응",
    "subtitle": "서로 공존 가능한 Gap Lock을 두 트랜잭션이 동시에 잡은 뒤 INSERT를 시도할 때 발생하는 전형적인 Gap Lock 데드락 시퀀스",
    "downloadHref": "/diagrams/drawio/db-locking-deadlock-optimistic-pessimistic.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"db-locking-deadlock-optimistic-pessimistic\" name=\"DB 락(Record/Gap/Next-Key), 낙관적 vs 비관적 락과 데드락 대응\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Tx1\" value=\"Tx 1\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LockMgr\" value=\"InnoDB Lock Manager\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Tx2\" value=\"Tx 2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"376\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"SELECT ... WHERE id…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Tx1\" target=\"LockMgr\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"SELECT ... WHERE id…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Tx2\" target=\"LockMgr\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"INSERT id=11 (Wait …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Tx1\" target=\"LockMgr\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"INSERT id=11 (Wait …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Tx2\" target=\"LockMgr\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "SELECT ... WHE…",
        "caption": "Tx 1 → InnoDB Lock Manager: SELECT ... WHERE id=10 FOR UPDATE (Gap Lock on Gap)",
        "activeNodeIds": [
          "Tx1",
          "LockMgr"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "SELECT ... WHERE id=10 …"
        ]
      },
      {
        "label": "SELECT ... WHE…",
        "caption": "Tx 2 → InnoDB Lock Manager: SELECT ... WHERE id=12 FOR UPDATE (Gap Lock on Same Gap)",
        "activeNodeIds": [
          "Tx2",
          "LockMgr"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "SELECT ... WHERE id=12 …"
        ]
      },
      {
        "label": "INSERT id=11 (…",
        "caption": "Tx 1 → InnoDB Lock Manager: INSERT id=11 (Wait Insert Intention vs Tx2 Gap)",
        "activeNodeIds": [
          "Tx1",
          "LockMgr"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "INSERT id=11 (Wait Inse…"
        ]
      },
      {
        "label": "INSERT id=11 (…",
        "caption": "Tx 2 → InnoDB Lock Manager: INSERT id=11 (Wait Insert Intention vs Tx1 Gap)",
        "activeNodeIds": [
          "Tx2",
          "LockMgr"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "INSERT id=11 (Wait Inse…"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "PK 인덱스가 없는 조건으로 `UPDATE`를 실행해도 `WHERE` 절에 맞는 1개 행만 잠긴다고 생각함 — `UPDATE`/`DELETE`/`SELECT FOR UPDATE`의 `WHERE` 조건에는 반드시 적절한 인덱스가 걸려 있는지 실행 계획으로 검증하세요.",
        "activeNodeIds": [
          "Tx2"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Tx2"
        ],
        "stateChips": [
          "PK 인덱스가 없는 조건으로 `UPDATE…"
        ]
      }
    ]
  },
  "db-replication-sharding-nosql-cap": {
    "title": "대용량 DB 확장: Replication, Partitioning, Sharding과 CAP/PACELC",
    "subtitle": "샤드 키 라우팅, Primary-Replica 복제 경로 및 내부 스토리지 엔진(B+Tree/LSM)의 확장 아키텍처",
    "downloadHref": "/diagrams/drawio/db-replication-sharding-nosql-cap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"db-replication-sharding-nosql-cap\" name=\"대용량 DB 확장: Replication, Partitioning, Sharding과 CAP/PACELC\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"App\" value=\"App / Router (Shard Key)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"P1\" value=\"Shard 1 Primary\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R1\" value=\"Shard 1 Replica\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"P2\" value=\"Shard 2 Primary\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Engine\" value=\"B+Tree (In-Place) or LSM-…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"Write / Strong Re…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"App\" target=\"P1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Eventual Read\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"App\" target=\"R1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Hash Range 2\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"App\" target=\"P2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Async / Semi-Sync…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P1\" target=\"R1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Storage\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P1\" target=\"Engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "App / Router (…",
        "caption": "App / Router (Shard…",
        "activeNodeIds": [
          "App"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3"
        ],
        "stateChips": [
          "App / Router (Sha…"
        ]
      },
      {
        "label": "Shard 1 Primary",
        "caption": "Shard 1 Primary · Shard 1 Replica · Shard 2 Primary",
        "activeNodeIds": [
          "P1",
          "R1",
          "P2"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "Shard 1 Primary",
          "Shard 1 Replica",
          "Shard 2 Primary"
        ]
      },
      {
        "label": "B+Tree (In-Pla…",
        "caption": "B+Tree (In-Place) o…",
        "activeNodeIds": [
          "Engine"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "B+Tree (In-Place)…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: CAP 정리에 따라 네트워크 분단이 일어나지 않는 시스템(CA)을 선택하면 일관성과 가용성을 둘 다 100% 얻는다고 답함 — 분산 DB는 반드시 `P`를 전제로 `CP` vs `AP`를 고르며, 정상 시점까지 고려한 **PACELC** 프레임워크로 설명하세요.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Engine"
        ],
        "stateChips": [
          "CAP 정리에 따라 네트워크 분단이 일어나…"
        ]
      }
    ]
  },
  "arch-caching-cdn-consistency": {
    "title": "다계층 캐싱 전략과 정합성 · 스탬피드 대응",
    "subtitle": "CDN → L1 로컬 캐시 → L2 Redis → DB로 이어지는 다계층 읽기 경로와 CDC 기반 비동기 캐시 무효화 루프",
    "downloadHref": "/diagrams/drawio/arch-caching-cdn-consistency.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"arch-caching-cdn-consistency\" name=\"다계층 캐싱 전략과 정합성 · 스탬피드 대응\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"746\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CDN\" value=\"CDN Edge Cache\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"APP\" value=\"App Server\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L1\" value=\"L1 Local Cache (Caffeine)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L2\" value=\"L2 Redis Cluster\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"Primary / Replica DB\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"KAFKA\" value=\"Kafka\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"632\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"CDN\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Cache Miss\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CDN\" target=\"APP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"APP\" target=\"L1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Miss + Singleflig…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L1\" target=\"L2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Miss\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L2\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Binlog CDC\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"DB\" target=\"KAFKA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"Invalidate L1 &amp; L2\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"KAFKA\" target=\"APP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Client",
        "caption": "Client",
        "activeNodeIds": [
          "C"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Client"
        ]
      },
      {
        "label": "CDN Edge Cache",
        "caption": "CDN Edge Cache",
        "activeNodeIds": [
          "CDN"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "CDN Edge Cache"
        ]
      },
      {
        "label": "App Server",
        "caption": "App Server",
        "activeNodeIds": [
          "APP"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "App Server"
        ]
      },
      {
        "label": "L1 Local Cache…",
        "caption": "L1 Local Cache (Caf…",
        "activeNodeIds": [
          "L1"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "L1 Local Cache (C…"
        ]
      },
      {
        "label": "L2 Redis Clust…",
        "caption": "L2 Redis Cluster",
        "activeNodeIds": [
          "L2"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "L2 Redis Cluster"
        ]
      },
      {
        "label": "Primary / Repl…",
        "caption": "Primary / Replica DB",
        "activeNodeIds": [
          "DB"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "Primary / Replica…"
        ]
      },
      {
        "label": "Kafka",
        "caption": "Kafka",
        "activeNodeIds": [
          "KAFKA"
        ],
        "activeEdgeIds": [
          "e7"
        ],
        "stateChips": [
          "Kafka"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Look-Aside 패턴에서 @Transactional 내부에서 캐시 삭제(DEL)를 호출한다 — 반드시 DB 트랜잭션 커밋 완료 후(`TransactionSynchronizationManager.afterCommit` 또는 Transactional Outbox/CDC) 캐시를 무효화합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "KAFKA"
        ],
        "stateChips": [
          "Look-Aside 패턴에서 @Transa…"
        ]
      }
    ]
  },
  "arch-async-messaging-eda-outbox": {
    "title": "비동기 메시징, EDA와 Transactional Outbox · Saga 패턴",
    "subtitle": "Transactional Outbox + Debezium CDC 기반 이벤트 발행과 결제 실패 시 보상 트랜잭션(Saga) 실행 흐름",
    "downloadHref": "/diagrams/drawio/arch-async-messaging-eda-outbox.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"arch-async-messaging-eda-outbox\" name=\"비동기 메시징, EDA와 Transactional Outbox · Saga 패턴\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"1108\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"O\" value=\"Order Service\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"Order DB (Outbox)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CDC\" value=\"Debezium CDC\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"376\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"K\" value=\"Kafka Broker\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"554\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"P\" value=\"Payment Service\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"732\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB-\" value=\"DB-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"910\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"BEGIN TX: INSERT or…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"O\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"COMMIT\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"DB-\" target=\"O\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Tail WAL / Binlog\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CDC\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Publish OrderCreate…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CDC\" target=\"K\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Deliver OrderCreated\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"K\" target=\"P\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "BEGIN TX: INSE…",
        "caption": "Order Service → Order DB (Outbox): BEGIN TX: INSERT orders + INSERT outbox",
        "activeNodeIds": [
          "O",
          "DB"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "BEGIN TX: INSERT orders…"
        ]
      },
      {
        "label": "COMMIT",
        "caption": "DB- → Order Service: COMMIT",
        "activeNodeIds": [
          "DB-",
          "O"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "COMMIT"
        ]
      },
      {
        "label": "Tail WAL / Bin…",
        "caption": "Debezium CDC → Order DB (Outbox): Tail WAL / Binlog",
        "activeNodeIds": [
          "CDC",
          "DB"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Tail WAL / Binlog"
        ]
      },
      {
        "label": "Publish OrderC…",
        "caption": "Debezium CDC → Kafka Broker: Publish OrderCreated (key=orderId)",
        "activeNodeIds": [
          "CDC",
          "K"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Publish OrderCreated (k…"
        ]
      },
      {
        "label": "Deliver OrderC…",
        "caption": "Kafka Broker → Payment Service: Deliver OrderCreated",
        "activeNodeIds": [
          "K",
          "P"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Deliver OrderCreated"
        ]
      },
      {
        "label": "Check Inbox (e…",
        "caption": "Payment Service → Payment Service: Check Inbox (event_id) & Process Payment",
        "activeNodeIds": [
          "P"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Check Inbox (event_id) …"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "Kafka가 Exactly-once Semantics(EOS)를 지원하므로 컨슈머 DB 저장도 별도 멱등성 처리가 필요 없다 — 외부 DB를 갱신하는 모든 컨슈머는 반드시 `event_id` Unique Key(Inbox 패턴)나 상태 전이 조건(`WHERE status = 'PENDING'`)으로 멱등성을 구현합니다.",
        "activeNodeIds": [
          "DB-"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "DB-"
        ],
        "stateChips": [
          "Kafka가 Exactly-once Sem…"
        ]
      }
    ]
  },
  "arch-resilience-rate-limit-circuit-breaker": {
    "title": "장애 격리 전략: Rate Limiter, Circuit Breaker, Retry와 멱등성",
    "subtitle": "Rate Limiter → Idempotency 검증 → Bulkhead 격리 → Circuit Breaker 및 Fallback으로 이어지는 다층 장애 격리 파이프라인",
    "downloadHref": "/diagrams/drawio/arch-resilience-rate-limit-circuit-breaker.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"arch-resilience-rate-limit-circuit-breaker\" name=\"장애 격리 전략: Rate Limiter, Circuit Breaker, Retry와 멱등성\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client + Idempotency-Key\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"GW\" value=\"API Gateway (Rate Limiter)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SVC\" value=\"Order Service\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"IDEM\" value=\"Idempotency Store (DB/Redis)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"BH\" value=\"Bulkhead Pool\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CB\" value=\"Circuit Breaker\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"EXT\" value=\"External Payment API\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"FB\" value=\"Fallback Response\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"GW\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"429 Rejected\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GW\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Allowed\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GW\" target=\"SVC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SVC\" target=\"IDEM\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SVC\" target=\"BH\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"BH\" target=\"CB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"Closed / Half-Open\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CB\" target=\"EXT\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"Open -&gt; Fail-Fast\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CB\" target=\"FB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Client + Idemp…",
        "caption": "Client + Idempotenc…",
        "activeNodeIds": [
          "C"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Client + Idempote…"
        ]
      },
      {
        "label": "API Gateway (R…",
        "caption": "API Gateway (Rate L…",
        "activeNodeIds": [
          "GW"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "API Gateway (Rate…"
        ]
      },
      {
        "label": "Order Service",
        "caption": "Order Service",
        "activeNodeIds": [
          "SVC"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "Order Service"
        ]
      },
      {
        "label": "Idempotency St…",
        "caption": "Idempotency Store (… · Bulkhead Pool",
        "activeNodeIds": [
          "IDEM",
          "BH"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "Idempotency Store…",
          "Bulkhead Pool"
        ]
      },
      {
        "label": "Circuit Breaker",
        "caption": "Circuit Breaker",
        "activeNodeIds": [
          "CB"
        ],
        "activeEdgeIds": [
          "e7",
          "e8"
        ],
        "stateChips": [
          "Circuit Breaker"
        ]
      },
      {
        "label": "External Payme…",
        "caption": "External Payment API · Fallback Response",
        "activeNodeIds": [
          "EXT",
          "FB"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "External Payment …",
          "Fallback Response"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: HTTP Client에 Timeout을 무제한(0) 또는 60초 이상 기본값 그대로 둔다 — 모든 HTTP/DB/RPC 클라이언트에 Connect Timeout, Read/Socket Timeout, Pool Acquire Timeout을 명시적으로 짧게 설정합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "FB"
        ],
        "stateChips": [
          "HTTP Client에 Timeout을 무…"
        ]
      }
    ]
  },
  "arch-observability-sre-slo": {
    "title": "Observability 3축(Metrics/Logs/Traces)과 SRE SLI · SLO · Error Budget",
    "subtitle": "OpenTelemetry Collector 기반 MELT(Metrics·Events·Logs·Traces) 파이프라인과 Exemplar·SLO Burn Rate 연동 구조",
    "downloadHref": "/diagrams/drawio/arch-observability-sre-slo.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"arch-observability-sre-slo\" name=\"Observability 3축(Metrics/Logs/Traces)과 SRE SLI · SLO · Error Budget\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"APP\" value=\"Services (OTel SDK)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"COL\" value=\"OTel Collector (Tail Samp…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PROM\" value=\"Metrics Store (RED / USE)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LOG\" value=\"Log Store (JSON + trace_i…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TRC\" value=\"Trace Store (Spans)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ALERT\" value=\"SLO Alerting / On-Call\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"Metrics / Logs / …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"APP\" target=\"COL\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"COL\" target=\"PROM\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"COL\" target=\"LOG\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"COL\" target=\"TRC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Multi-Window Burn…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PROM\" target=\"ALERT\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Exemplar trace_id\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"PROM\" target=\"TRC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Services (OTel…",
        "caption": "Services (OTel SDK)",
        "activeNodeIds": [
          "APP"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Services (OTel SD…"
        ]
      },
      {
        "label": "OTel Collector…",
        "caption": "OTel Collector (Tai…",
        "activeNodeIds": [
          "COL"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "OTel Collector (T…"
        ]
      },
      {
        "label": "Metrics Store …",
        "caption": "Metrics Store (RED … · Log Store (JSON + t… · Trace Store (Spans)",
        "activeNodeIds": [
          "PROM",
          "LOG",
          "TRC"
        ],
        "activeEdgeIds": [
          "e5",
          "e6"
        ],
        "stateChips": [
          "Metrics Store (RE…",
          "Log Store (JSON +…",
          "Trace Store (Span…"
        ]
      },
      {
        "label": "SLO Alerting /…",
        "caption": "SLO Alerting / On-C…",
        "activeNodeIds": [
          "ALERT"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "SLO Alerting / On…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 각 파드(Pod)에서 계산한 P99 지연시간 게이지를 PromQL로 `avg()` 합산해 대시보드에 표시한다 — 각 인스턴스는 누적 히스토그램 버킷(`_bucket`)을 노출하고, 쿼리 시점에 `histogram_quantile(0.99, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))`로 합산 후 분위수를 계산합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "ALERT"
        ],
        "stateChips": [
          "각 파드(Pod)에서 계산한 P99 지연시…"
        ]
      }
    ]
  },
  "sd-framework-capacity-estimation": {
    "title": "시스템 디자인 면접 4단계 프레임워크와 용량 산정 공식",
    "subtitle": "시스템 디자인 면접에서 요구사항 정의부터 용량 산정, 심화 설계, 트레이드오프 정리까지 이어지는 45분 표준 진행 로드맵",
    "downloadHref": "/diagrams/drawio/sd-framework-capacity-estimation.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-framework-capacity-estimation\" name=\"시스템 디자인 면접 4단계 프레임워크와 용량 산정 공식\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"S1\" value=\"1. Requirements (FR / NFR)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S2\" value=\"2. Capacity Math (QPS / Sto…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S3\" value=\"3. High-Level Architecture …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S4\" value=\"4. Deep Dive (Sharding / Ca…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S5\" value=\"5. Bottlenecks, SPOF &amp; Trad…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S1\" target=\"S2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S2\" target=\"S3\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S3\" target=\"S4\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S4\" target=\"S5\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "1. Requirement…",
        "caption": "1. Requirements (FR…",
        "activeNodeIds": [
          "S1"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "1. Requirements (…"
        ]
      },
      {
        "label": "2. Capacity Ma…",
        "caption": "2. Capacity Math (Q…",
        "activeNodeIds": [
          "S2"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "2. Capacity Math …"
        ]
      },
      {
        "label": "3. High-Level …",
        "caption": "3. High-Level Archi…",
        "activeNodeIds": [
          "S3"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "3. High-Level Arc…"
        ]
      },
      {
        "label": "4. Deep Dive (…",
        "caption": "4. Deep Dive (Shard…",
        "activeNodeIds": [
          "S4"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "4. Deep Dive (Sha…"
        ]
      },
      {
        "label": "5. Bottlenecks…",
        "caption": "5. Bottlenecks, SPO…",
        "activeNodeIds": [
          "S5"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "5. Bottlenecks, S…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 평균 QPS만으로 서버 대수와 DB 스펙을 산정한다 — 항상 `Peak QPS = Avg QPS × (2~5배, 이벤트성은 10배+)`를 기준으로 용량과 Auto-scaling 버퍼를 산정합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "S5"
        ],
        "stateChips": [
          "평균 QPS만으로 서버 대수와 DB 스펙을…"
        ]
      }
    ]
  },
  "sd-case-high-concurrency-payment-ticketing": {
    "title": "선착순 티켓팅과 대규모 결제 정산 시스템 설계",
    "subtitle": "가상 대기열 입장 제어 → Redis TTL 좌석 선점 → DB 트랜잭션 분리형 PG 승인 및 복식부기 원장 기록 흐름",
    "downloadHref": "/diagrams/drawio/sd-case-high-concurrency-payment-ticketing.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-high-concurrency-payment-ticketing\" name=\"선착순 티켓팅과 대규모 결제 정산 시스템 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"1642\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"U\" value=\"User\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Q\" value=\"Waiting Queue (Redis ZS…\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"T\" value=\"Ticket API\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"376\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R\" value=\"Redis Seat Lock\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"554\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"Order/Ledger DB\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"732\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PG\" value=\"External PG\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"910\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Q-\" value=\"Q-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"1088\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R-\" value=\"R-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"1266\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PG-\" value=\"PG-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"1444\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"Enter Queue &amp; Poll …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U\" target=\"Q\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Issue Admission Tok…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Q-\" target=\"U\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Hold Seat (Token)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U\" target=\"T\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"SET seat:A12 userId…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T\" target=\"R\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"OK (Hold 5m)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"R-\" target=\"T\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Request Pay (Idempo…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U\" target=\"T\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Enter Queue & …",
        "caption": "User → Waiting Queue (Redis ZSET): Enter Queue & Poll Rank",
        "activeNodeIds": [
          "U",
          "Q"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Enter Queue & Poll Rank"
        ]
      },
      {
        "label": "Issue Admissio…",
        "caption": "Q- → User: Issue Admission Token",
        "activeNodeIds": [
          "Q-",
          "U"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Issue Admission Token"
        ]
      },
      {
        "label": "Hold Seat (Tok…",
        "caption": "User → Ticket API: Hold Seat (Token)",
        "activeNodeIds": [
          "U",
          "T"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Hold Seat (Token)"
        ]
      },
      {
        "label": "SET seat:A12 u…",
        "caption": "Ticket API → Redis Seat Lock: SET seat:A12 userId NX EX 300",
        "activeNodeIds": [
          "T",
          "R"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "SET seat:A12 userId NX …"
        ]
      },
      {
        "label": "OK (Hold 5m)",
        "caption": "R- → Ticket API: OK (Hold 5m)",
        "activeNodeIds": [
          "R-",
          "T"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "OK (Hold 5m)"
        ]
      },
      {
        "label": "Request Pay (I…",
        "caption": "User → Ticket API: Request Pay (Idempotency-Key)",
        "activeNodeIds": [
          "U",
          "T"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "Request Pay (Idempotenc…"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "애플리케이션 코드에서 `if (stock > 0) { stock = stock - 1; save(stock); }` 형태의 Read-Modify-Write를 사용한다 — RDB `UPDATE items SET stock = stock - 1 WHERE id = ? AND stock > 0`, 비관적 락(`FOR UPDATE`), 또는 Redis Lua 원자 스크립트를 사용합니다.",
        "activeNodeIds": [
          "PG-"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "PG-"
        ],
        "stateChips": [
          "애플리케이션 코드에서 `if (stock …"
        ]
      }
    ]
  },
  "sd-case-feed-chat-notification": {
    "title": "대용량 뉴스 피드와 실시간 채팅 · 알림 시스템 설계",
    "subtitle": "실시간 WebSocket 게이트웨이 세션 라우팅, 메시지 영속화, 피드 캐시 및 오프라인 APNs/FCM 푸시 분기 아키텍처",
    "downloadHref": "/diagrams/drawio/sd-case-feed-chat-notification.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-feed-chat-notification\" name=\"대용량 뉴스 피드와 실시간 채팅 · 알림 시스템 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"UA\" value=\"User A (WebSocket)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"GW1\" value=\"Gateway Node 1\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CHAT\" value=\"Chat / Feed Service\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"MSGDB\" value=\"Message DB (Cassandra)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"REDIS\" value=\"Redis (Session Map + Feed Z…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PUB\" value=\"Redis Pub/Sub / Kafka\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"GW2\" value=\"Gateway Node 2] --&gt; UB[User…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PUSH\" value=\"Push Worker (APNs / FCM)] -…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"UA\" target=\"GW1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GW1\" target=\"CHAT\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CHAT\" target=\"MSGDB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CHAT\" target=\"REDIS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CHAT\" target=\"PUB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PUB\" target=\"GW2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PUB\" target=\"PUSH\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "User A (WebSoc…",
        "caption": "User A (WebSocket)",
        "activeNodeIds": [
          "UA"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "User A (WebSocket)"
        ]
      },
      {
        "label": "Gateway Node 1",
        "caption": "Gateway Node 1",
        "activeNodeIds": [
          "GW1"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Gateway Node 1"
        ]
      },
      {
        "label": "Chat / Feed Se…",
        "caption": "Chat / Feed Service",
        "activeNodeIds": [
          "CHAT"
        ],
        "activeEdgeIds": [
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "Chat / Feed Servi…"
        ]
      },
      {
        "label": "Message DB (Ca…",
        "caption": "Message DB (Cassand… · Redis (Session Map … · Redis Pub/Sub / Kaf…",
        "activeNodeIds": [
          "MSGDB",
          "REDIS",
          "PUB"
        ],
        "activeEdgeIds": [
          "e6",
          "e7"
        ],
        "stateChips": [
          "Message DB (Cassa…",
          "Redis (Session Ma…",
          "Redis Pub/Sub / K…"
        ]
      },
      {
        "label": "Gateway Node 2…",
        "caption": "Gateway Node 2] -->… · Push Worker (APNs /…",
        "activeNodeIds": [
          "GW2",
          "PUSH"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Gateway Node 2] -…",
          "Push Worker (APNs…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 피드 캐시(Redis)에 게시글 본문, 작성자 프로필, 좋아요 수 전체 JSON을 복사해 저장한다 — 피드 리스트에는 `(post_id, timestamp)`만 저장하고, 조회 시점에 별도 Post/User 캐시(MGET)로 조합(Hydration)합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "PUSH"
        ],
        "stateChips": [
          "피드 캐시(Redis)에 게시글 본문, 작…"
        ]
      }
    ]
  },
  "sd-case-url-shortener-id-generator": {
    "title": "URL 단축기와 분산 고유 ID 생성기(Snowflake) 설계",
    "subtitle": "Snowflake 기반 무충돌 단축 키 생성 경로와 Bloom Filter·Redis·비동기 클릭 집계를 결합한 리다이렉트 읽기 경로",
    "downloadHref": "/diagrams/drawio/sd-case-url-shortener-id-generator.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-url-shortener-id-generator\" name=\"URL 단축기와 분산 고유 ID 생성기(Snowflake) 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"532\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"199\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C2\" value=\"Visitor\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"277\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"Shortener API\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"199\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"EDGE\" value=\"Edge / API\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"277\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"IDGEN\" value=\"Snowflake / Ticket ID Gen\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"43\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"Sharded DB / NoSQL\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"121\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CACHE\" value=\"Redis Cache\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"199\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"BF\" value=\"Bloom Filter\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"277\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TARGET\" value=\"Original URL\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"355\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"KAFKA\" value=\"Kafka -&gt; Analytics\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"433\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"POST /shorten\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"IDGEN\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"CACHE\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"GET /:shortCode\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C2\" target=\"EDGE\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"EDGE\" target=\"BF\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"BF\" target=\"CACHE\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"Miss\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CACHE\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e9\" value=\"302 Redirect\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"EDGE\" target=\"TARGET\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e10\" value=\"Async Click Event\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"EDGE\" target=\"KAFKA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Client",
        "caption": "Client · Visitor",
        "activeNodeIds": [
          "C",
          "C2"
        ],
        "activeEdgeIds": [
          "e1",
          "e5"
        ],
        "stateChips": [
          "Client",
          "Visitor"
        ]
      },
      {
        "label": "Shortener API",
        "caption": "Shortener API · Edge / API",
        "activeNodeIds": [
          "API",
          "EDGE"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e4",
          "e6",
          "e9",
          "e10"
        ],
        "stateChips": [
          "Shortener API",
          "Edge / API"
        ]
      },
      {
        "label": "Snowflake / Ti…",
        "caption": "Snowflake / Ticket … · Sharded DB / NoSQL · Redis Cache · Bloom Filter · Original URL · Kafka -> Analytics",
        "activeNodeIds": [
          "IDGEN",
          "DB",
          "CACHE",
          "BF",
          "TARGET",
          "KAFKA"
        ],
        "activeEdgeIds": [
          "e7",
          "e8"
        ],
        "stateChips": [
          "Snowflake / Ticke…",
          "Sharded DB / NoSQL",
          "Redis Cache"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 64비트 Snowflake 정수 ID를 JSON Number 타입 그대로 브라우저(JavaScript)에 전달한다 — API 응답 JSON에서는 반드시 64비트 ID를 **String**으로 직렬화(`\"id\": \"1784920194829107201\"`)해 내려줍니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "KAFKA"
        ],
        "stateChips": [
          "64비트 Snowflake 정수 ID를 J…"
        ]
      }
    ]
  },
  "sd-case-rate-limiter-api-gateway": {
    "title": "분산 API Rate Limiter와 API Gateway 설계",
    "subtitle": "동적 규칙 동기화, Redis Lua 원자적 토큰 검증, 장애 시 로컬 비상 폴백을 갖춘 분산 API Gateway Rate Limiter 아키텍처",
    "downloadHref": "/diagrams/drawio/sd-case-rate-limiter-api-gateway.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-rate-limiter-api-gateway\" name=\"분산 API Rate Limiter와 API Gateway 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"368\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"CFG\" value=\"Dynamic Rule Config\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"156\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"GW\" value=\"API Gateway Cluster\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"156\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C\" value=\"Client\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"39\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"REDIS\" value=\"Redis Cluster (Token Buck…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"117\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LOCAL\" value=\"Local Emergency Limiter\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"195\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SVC\" value=\"Backend Services\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"273\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LB\" value=\"L4/L7 Load Balancer\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"156\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"LB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"LB\" target=\"GW\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Watch / Push\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"CFG\" target=\"GW\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"1. Atomic Lua Che…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GW\" target=\"REDIS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Redis Down -&gt; Fal…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GW\" target=\"LOCAL\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Allowed\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GW\" target=\"SVC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"Exceeded -&gt; 429 +…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GW\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Dynamic Rule C…",
        "caption": "Dynamic Rule Config",
        "activeNodeIds": [
          "CFG"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Dynamic Rule Conf…"
        ]
      },
      {
        "label": "API Gateway Cl…",
        "caption": "API Gateway Cluster",
        "activeNodeIds": [
          "GW"
        ],
        "activeEdgeIds": [
          "e4",
          "e5",
          "e6",
          "e7"
        ],
        "stateChips": [
          "API Gateway Clust…"
        ]
      },
      {
        "label": "Client",
        "caption": "Client · Redis Cluster (Toke… · Local Emergency Lim… · Backend Services",
        "activeNodeIds": [
          "C",
          "REDIS",
          "LOCAL",
          "SVC"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Client",
          "Redis Cluster (To…",
          "Local Emergency L…"
        ]
      },
      {
        "label": "L4/L7 Load Bal…",
        "caption": "L4/L7 Load Balancer",
        "activeNodeIds": [
          "LB"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "L4/L7 Load Balanc…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Rate Limiter 규칙의 식별자를 무조건 클라이언트 IP(`X-Forwarded-For`)로만 설정한다 — 인증된 트래픽은 `user_id`/`api_key`를 우선 사용하고, 신뢰된 프록시가 주입한 실제 IP만 보조 식별자로 씁니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "SVC"
        ],
        "stateChips": [
          "Rate Limiter 규칙의 식별자를 무…"
        ]
      }
    ]
  },
  "sd-case-search-autocomplete-ranking": {
    "title": "검색 자동완성(Trie)과 실시간 랭킹 · 리더보드 설계",
    "subtitle": "비동기 스트림 집계 기반 Trie 스냅샷 교체형 검색 자동완성과 Redis ZSET 실시간 랭킹 파이프라인",
    "downloadHref": "/diagrams/drawio/sd-case-search-autocomplete-ranking.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-search-autocomplete-ranking\" name=\"검색 자동완성(Trie)과 실시간 랭킹 · 리더보드 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"U\" value=\"User Typing / Action\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"AUTO\" value=\"Autocomplete Service (In-…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"KAFKA\" value=\"Kafka Event Bus\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"BUILD\" value=\"Trie Builder + Filter\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"REDIS\" value=\"Redis ZSET Leaderboard\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"Debounced Prefix\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U\" target=\"AUTO\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Search / Score Ev…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U\" target=\"KAFKA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Batch / Stream De…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"KAFKA\" target=\"BUILD\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Atomic Snapshot S…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"BUILD\" target=\"AUTO\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Realtime Score Up…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"KAFKA\" target=\"REDIS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "User Typing / …",
        "caption": "User Typing / Action",
        "activeNodeIds": [
          "U"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "User Typing / Act…"
        ]
      },
      {
        "label": "Autocomplete S…",
        "caption": "Autocomplete Servic… · Kafka Event Bus",
        "activeNodeIds": [
          "AUTO",
          "KAFKA"
        ],
        "activeEdgeIds": [
          "e3",
          "e5"
        ],
        "stateChips": [
          "Autocomplete Serv…",
          "Kafka Event Bus"
        ]
      },
      {
        "label": "Trie Builder +…",
        "caption": "Trie Builder + Filt… · Redis ZSET Leaderbo…",
        "activeNodeIds": [
          "BUILD",
          "REDIS"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Trie Builder + Fi…",
          "Redis ZSET Leader…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Trie를 서빙 스레드가 실행 중인 동일 인스턴스 위에서 실시간으로 노드를 수정(Mutate)한다 — Trie 빌드는 오프라인/백그라운드 워커가 전담하고, 서빙 서버는 불변 스냅샷을 통째로 Atomic Reference Swap 합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "REDIS"
        ],
        "stateChips": [
          "Trie를 서빙 스레드가 실행 중인 동일 …"
        ]
      }
    ]
  },
  "sd-case-distributed-file-video-streaming": {
    "title": "대용량 파일 업로드와 동영상 스트리밍(HLS · CDN) 설계",
    "subtitle": "Presigned Multipart 직결 업로드, S3 이벤트 기반 병렬 DAG 트랜스코딩, HLS 세그먼트 CDN 엣지 스트리밍 파이프라인",
    "downloadHref": "/diagrams/drawio/sd-case-distributed-file-video-streaming.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-distributed-file-video-streaming\" name=\"대용량 파일 업로드와 동영상 스트리밍(HLS · CDN) 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"VIEWER\" value=\"Viewer Player (ABR)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"Media API + Metadata DB\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S3IN\" value=\"S3 Quarantine Bucket\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CDN\" value=\"CDN Edge Cache\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Q\" value=\"Kafka / SQS\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DAG\" value=\"Transcoding DAG Workers (Sp…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S3OUT\" value=\"S3 Delivery Bucket (.m3u8 +…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. Init &amp; Get Pre…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"2. Direct Paralle…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"S3IN\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"3. ObjectCreated …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S3IN\" target=\"Q\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Q\" target=\"DAG\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"DAG\" target=\"S3OUT\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S3OUT\" target=\"CDN\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"4. Fetch Manifest…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"VIEWER\" target=\"CDN\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Client",
        "caption": "Client · Viewer Player (ABR)",
        "activeNodeIds": [
          "C",
          "VIEWER"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e7"
        ],
        "stateChips": [
          "Client",
          "Viewer Player (AB…"
        ]
      },
      {
        "label": "Media API + Me…",
        "caption": "Media API + Metadat… · S3 Quarantine Bucket · CDN Edge Cache",
        "activeNodeIds": [
          "API",
          "S3IN",
          "CDN"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Media API + Metad…",
          "S3 Quarantine Buc…",
          "CDN Edge Cache"
        ]
      },
      {
        "label": "Kafka / SQS",
        "caption": "Kafka / SQS",
        "activeNodeIds": [
          "Q"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Kafka / SQS"
        ]
      },
      {
        "label": "Transcoding DA…",
        "caption": "Transcoding DAG Wor…",
        "activeNodeIds": [
          "DAG"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Transcoding DAG W…"
        ]
      },
      {
        "label": "S3 Delivery Bu…",
        "caption": "S3 Delivery Bucket …",
        "activeNodeIds": [
          "S3OUT"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "S3 Delivery Bucke…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 대용량 파일 업로드를 REST API `multipart/form-data`로 WAS가 직접 받아 S3 SDK로 중계한다 — WAS는 권한 검증과 Presigned URL 서명(Control Plane)만 수행하고 실제 바이트 전송(Data Plane)은 S3 직결로 분리합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "VIEWER"
        ],
        "stateChips": [
          "대용량 파일 업로드를 REST API `m…"
        ]
      }
    ]
  }
};
