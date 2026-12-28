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
    "subtitle": "프로세스 전환은 CR3 교체로 TLB 무효화를 동반하고, 스레드 전환도 새 작업 데이터로 L1/L2 캐시를 다시 채우는 간접 비용을 냅니다.",
    "downloadHref": "/diagrams/drawio/cs-process-thread-context-switch.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"cs-process-thread-context-switch\" name=\"프로세스 vs 스레드, PCB/TCB와 컨텍스트 스위칭 비용\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Req\" value=\"Thread A Running (User Mode)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Kernel\" value=\"Kernel Mode Trap\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Save\" value=\"Save Registers &amp; PC to TCB A\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Check\" value=\"Same Process?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Flush\" value=\"Switch CR3 -&gt; TLB Flush\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pick\" value=\"Pick Next Runnable TCB B\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Restore\" value=\"Restore TCB B -&gt; L1/L2 Cach…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"System Call / Tim…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Req\" target=\"Kernel\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Kernel\" target=\"Save\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Save\" target=\"Check\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"No (Process Switc…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Check\" target=\"Flush\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Yes (Thread Switc…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Check\" target=\"Pick\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Flush\" target=\"Pick\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pick\" target=\"Restore\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Thread A Runni…",
        "caption": "Thread A Running (U…",
        "activeNodeIds": [
          "Req"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Thread A Running …"
        ]
      },
      {
        "label": "Kernel Mode Tr…",
        "caption": "Kernel Mode Trap",
        "activeNodeIds": [
          "Kernel"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Kernel Mode Trap"
        ]
      },
      {
        "label": "Save Registers…",
        "caption": "Save Registers & PC…",
        "activeNodeIds": [
          "Save"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Save Registers & …"
        ]
      },
      {
        "label": "Same Process?",
        "caption": "Same Process?",
        "activeNodeIds": [
          "Check"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "Same Process?"
        ]
      },
      {
        "label": "Switch CR3 -> …",
        "caption": "Switch CR3 -> TLB F… · Pick Next Runnable …",
        "activeNodeIds": [
          "Flush",
          "Pick"
        ],
        "activeEdgeIds": [
          "e6",
          "e7"
        ],
        "stateChips": [
          "Switch CR3 -> TLB…",
          "Pick Next Runnabl…"
        ]
      },
      {
        "label": "Restore TCB B …",
        "caption": "Restore TCB B -> L1…",
        "activeNodeIds": [
          "Restore"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Restore TCB B -> …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 스레드는 무조건 독립 메모리를 전혀 갖지 않는다고 설명하는 경우 — Thread-Safe하지 않은 코드는 공유 Heap을 만질 때 터지며, 지역 변수는 각 스레드 Stack에 격리됩니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Restore"
        ],
        "stateChips": [
          "스레드는 무조건 독립 메모리를 전혀 갖지 …"
        ]
      }
    ]
  },
  "cs-virtual-memory-paging-gc": {
    "title": "가상 메모리·페이징·TLB와 OOM 및 GC Stop-the-world",
    "subtitle": "TLB 미스는 4단계 페이지 테이블 탐색으로, 물리 프레임 부재는 Page Fault와 Swap I/O·OOM Killer로 이어집니다.",
    "downloadHref": "/diagrams/drawio/cs-virtual-memory-paging-gc.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"cs-virtual-memory-paging-gc\" name=\"가상 메모리·페이징·TLB와 OOM 및 GC Stop-the-world\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"VA\" value=\"Virtual Address (48-bit)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TLB\" value=\"TLB Hit?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PA\" value=\"Physical Address (RAM)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PT\" value=\"4-Level Page Table Walk\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PF\" value=\"Page Fault Handler\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Disk\" value=\"Disk Swap I/O (ms Lag)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"OOM\" value=\"OOM Killer (SIGKILL 137)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"VA\" target=\"TLB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Yes (1 cycle)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"TLB\" target=\"PA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"No\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"TLB\" target=\"PT\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Present\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PT\" target=\"PA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Not Mapped\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PT\" target=\"PF\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"In RAM / CoW\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PF\" target=\"PA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"Swapped Out\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PF\" target=\"Disk\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"Memory Exhausted\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Disk\" target=\"OOM\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Virtual Addres…",
        "caption": "Virtual Address (48…",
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
        "label": "TLB Hit?",
        "caption": "TLB Hit?",
        "activeNodeIds": [
          "TLB"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "TLB Hit?"
        ]
      },
      {
        "label": "Physical Addre…",
        "caption": "Physical Address (R… · 4-Level Page Table …",
        "activeNodeIds": [
          "PA",
          "PT"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "Physical Address …",
          "4-Level Page Tabl…"
        ]
      },
      {
        "label": "Page Fault Han…",
        "caption": "Page Fault Handler",
        "activeNodeIds": [
          "PF"
        ],
        "activeEdgeIds": [
          "e6",
          "e7"
        ],
        "stateChips": [
          "Page Fault Handler"
        ]
      },
      {
        "label": "Disk Swap I/O …",
        "caption": "Disk Swap I/O (ms L…",
        "activeNodeIds": [
          "Disk"
        ],
        "activeEdgeIds": [
          "e8"
        ],
        "stateChips": [
          "Disk Swap I/O (ms…"
        ]
      },
      {
        "label": "OOM Killer (SI…",
        "caption": "OOM Killer (SIGKILL…",
        "activeNodeIds": [
          "OOM"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "OOM Killer (SIGKI…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 가상 메모리 = 디스크 스왑 공간이라고 동일시하는 경우 — 스왑을 완전히 꺼도(`swapoff -a`) OS의 가상 메모리·페이징·TLB는 그대로 작동합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "OOM"
        ],
        "stateChips": [
          "가상 메모리 = 디스크 스왑 공간이라고 동…"
        ]
      }
    ]
  },
  "cs-concurrency-lock-deadlock": {
    "title": "동시성 제어: Race Condition, Mutex/Semaphore/CAS와 데드락",
    "subtitle": "짧은 경합은 유저 공간 CAS로 처리하고, 복수 락이 필요하면 키 오름차순 정렬과 타임아웃·Jitter로 데드락·라이브락을 차단합니다.",
    "downloadHref": "/diagrams/drawio/cs-concurrency-lock-deadlock.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"cs-concurrency-lock-deadlock\" name=\"동시성 제어: Race Condition, Mutex/Semaphore/CAS와 데드락\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Start\" value=\"Need Shared State Update\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Contention\" value=\"High Contention / I/O Insid…\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CAS\" value=\"User-space CAS (Atomic)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Order\" value=\"Sort Resource Keys (PK Asc)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Lock\" value=\"Acquire Mutex / tryLock(tim…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Jitter\" value=\"Release &amp; Backoff + Jitter\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Start\" target=\"Contention\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Short &amp; Low Conte…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Contention\" target=\"CAS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"ABA / Retry Loop\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CAS\" target=\"CAS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Long / Blocking\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Contention\" target=\"Order\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Order\" target=\"Lock\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Timeout\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Lock\" target=\"Jitter\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Jitter\" target=\"Order\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Need Shared St…",
        "caption": "Need Shared State U…",
        "activeNodeIds": [
          "Start"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Need Shared State…"
        ]
      },
      {
        "label": "High Contentio…",
        "caption": "High Contention / I…",
        "activeNodeIds": [
          "Contention"
        ],
        "activeEdgeIds": [
          "e2",
          "e4"
        ],
        "stateChips": [
          "High Contention /…"
        ]
      },
      {
        "label": "User-space CAS…",
        "caption": "User-space CAS (Ato… · Sort Resource Keys …",
        "activeNodeIds": [
          "CAS",
          "Order"
        ],
        "activeEdgeIds": [
          "e3",
          "e5"
        ],
        "stateChips": [
          "User-space CAS (A…",
          "Sort Resource Key…"
        ]
      },
      {
        "label": "Acquire Mutex …",
        "caption": "Acquire Mutex / try…",
        "activeNodeIds": [
          "Lock"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "Acquire Mutex / t…"
        ]
      },
      {
        "label": "Release & Back…",
        "caption": "Release & Backoff +…",
        "activeNodeIds": [
          "Jitter"
        ],
        "activeEdgeIds": [
          "e7"
        ],
        "stateChips": [
          "Release & Backoff…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Lock-Free / CAS는 기다림(Wait)이 없으니 CPU를 전혀 쓰지 않는다고 여기는 경우 — 고경합 구간은 백오프(Backoff)를 주거나 Blocking Mutex, 또는 아예 경합 없는 파티셔닝/큐 직렬화로 바꿉니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Jitter"
        ],
        "stateChips": [
          "Lock-Free / CAS는 기다림(Wa…"
        ]
      }
    ]
  },
  "net-osi-tcp-ip-handshake": {
    "title": "OSI 7계층과 TCP 3-Way Handshake, 흐름 제어·혼잡 제어",
    "subtitle": "3-Way Handshake는 커널 SYN Queue와 Accept Queue를 거쳐 소켓을 완성하며, 능동 종료 측은 마지막 ACK 보장을 위해 TIME_WAIT(2MSL)에 머뭅니다.",
    "downloadHref": "/diagrams/drawio/net-osi-tcp-ip-handshake.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"net-osi-tcp-ip-handshake\" name=\"OSI 7계층과 TCP 3-Way Handshake, 흐름 제어·혼잡 제어\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"930\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S\" value=\"Server Kernel\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"App\" value=\"Server App\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"376\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S-\" value=\"S-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"554\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C-\" value=\"C-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"732\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. SYN (Enter SYN Q…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"S\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"2. SYN + ACK\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S-\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"3. ACK (Move to Acc…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"S\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"4. accept() returns…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S\" target=\"App\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"5. FIN (Active Clos…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"S\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"6. ACK -&gt; FIN\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S-\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "1. SYN (Enter …",
        "caption": "Client → Server Kernel: 1. SYN (Enter SYN Queue)",
        "activeNodeIds": [
          "C",
          "S"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "1. SYN (Enter SYN Queue)"
        ]
      },
      {
        "label": "2. SYN + ACK",
        "caption": "S- → Client: 2. SYN + ACK",
        "activeNodeIds": [
          "S-",
          "C"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "2. SYN + ACK"
        ]
      },
      {
        "label": "3. ACK (Move t…",
        "caption": "Client → Server Kernel: 3. ACK (Move to Accept Queue)",
        "activeNodeIds": [
          "C",
          "S"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "3. ACK (Move to Accept …"
        ]
      },
      {
        "label": "4. accept() re…",
        "caption": "Server Kernel → Server App: 4. accept() returns Socket",
        "activeNodeIds": [
          "S",
          "App"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "4. accept() returns Soc…"
        ]
      },
      {
        "label": "5. FIN (Active…",
        "caption": "Client → Server Kernel: 5. FIN (Active Close)",
        "activeNodeIds": [
          "C",
          "S"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "5. FIN (Active Close)"
        ]
      },
      {
        "label": "6. ACK -> FIN",
        "caption": "S- → Client: 6. ACK -> FIN",
        "activeNodeIds": [
          "S-",
          "C"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "6. ACK -> FIN"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "TCP 4-Way Handshake에서 서버(클라이언트 요청을 받은 쪽)에 `TIME_WAIT`가 쌓인다고 착각하는 경우 — 서버에 `TIME_WAIT`가 수만 개 보인다면 서버가 외부 API/Redis/DB 쪽 연결을 직접 열고 먼저 끊고 있는지 확인합니다.",
        "activeNodeIds": [
          "C-"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "C-"
        ],
        "stateChips": [
          "TCP 4-Way Handshake에서 서…"
        ]
      }
    ]
  },
  "net-http-https-tls-evolution": {
    "title": "HTTP/1.1 → HTTP/2 → HTTP/3(QUIC) 진화와 TLS 핸드셰이크",
    "subtitle": "TLS 1.3은 키 교환을 1-RTT로 줄였고, QUIC은 TCP와 TLS 1.3 핸드셰이크를 하나로 합쳐 초기 연결 지연을 최소화합니다.",
    "downloadHref": "/diagrams/drawio/net-http-https-tls-evolution.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"net-http-https-tls-evolution\" name=\"HTTP/1.1 → HTTP/2 → HTTP/3(QUIC) 진화와 TLS 핸드셰이크\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S\" value=\"Server (Edge/LB)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S-\" value=\"S-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"376\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"TCP SYN\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"S\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"TCP SYN+ACK\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S-\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"TCP ACK + TLS Clien…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"S\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"ServerHello (key_sh…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S-\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"QUIC Initial + Clie…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"S\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Handshake + Encrypt…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S-\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "TCP SYN",
        "caption": "Client → Server (Edge/LB): TCP SYN",
        "activeNodeIds": [
          "C",
          "S"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "TCP SYN"
        ]
      },
      {
        "label": "TCP SYN+ACK",
        "caption": "S- → Client: TCP SYN+ACK",
        "activeNodeIds": [
          "S-",
          "C"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "TCP SYN+ACK"
        ]
      },
      {
        "label": "TCP ACK + TLS …",
        "caption": "Client → Server (Edge/LB): TCP ACK + TLS ClientHello (key_share)",
        "activeNodeIds": [
          "C",
          "S"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "TCP ACK + TLS ClientHel…"
        ]
      },
      {
        "label": "ServerHello (k…",
        "caption": "S- → Client: ServerHello (key_share) + Cert + Finished",
        "activeNodeIds": [
          "S-",
          "C"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "ServerHello (key_share)…"
        ]
      },
      {
        "label": "QUIC Initial +…",
        "caption": "Client → Server (Edge/LB): QUIC Initial + ClientHello (+ Early Data if 0-RTT)",
        "activeNodeIds": [
          "C",
          "S"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "QUIC Initial + ClientHe…"
        ]
      },
      {
        "label": "Handshake + En…",
        "caption": "S- → Client: Handshake + Encrypted Response",
        "activeNodeIds": [
          "S-",
          "C"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "Handshake + Encrypted R…"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "QUIC은 UDP 기반이므로 신뢰성과 순서 보장이 없다고 오해하는 경우 — HTTP/3는 비신뢰성 통신이 아니라 TCP의 커널 제약을 우회한 신뢰성 있는 암호화 전송 규격입니다.",
        "activeNodeIds": [
          "S-"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "S-"
        ],
        "stateChips": [
          "QUIC은 UDP 기반이므로 신뢰성과 순서…"
        ]
      }
    ]
  },
  "net-dns-loadbalancer-io-multiplexing": {
    "title": "DNS, L4/L7 로드밸런서와 커널 I/O 멀티플렉싱(epoll/kqueue)",
    "subtitle": "DNS와 L4 DSR·L7 프록시를 거쳐 서버 커널에 도달한 수만 개 소켓은 epoll Ready List를 통해 소수의 논블로킹 이벤트 루프로 전달됩니다.",
    "downloadHref": "/diagrams/drawio/net-dns-loadbalancer-io-multiplexing.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"net-dns-loadbalancer-io-multiplexing\" name=\"DNS, L4/L7 로드밸런서와 커널 I/O 멀티플렉싱(epoll/kqueue)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"User\" value=\"Client\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L4\" value=\"L4 Load Balancer (DSR)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L7\" value=\"L7 Proxy (Envoy/Nginx)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Kernel\" value=\"Linux Kernel epoll\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Wait\" value=\"NIC Interrupt -&gt; Ready List\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Loop\" value=\"Non-blocking Worker (Cores)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"DNS Anycast\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"User\" target=\"L4\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"TCP Packet\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L4\" target=\"L7\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Thousands of Sock…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L7\" target=\"Kernel\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"epoll_ctl (RB-Tre…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Kernel\" target=\"Wait\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"epoll_wait O(1)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Wait\" target=\"Loop\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Client",
        "caption": "Client",
        "activeNodeIds": [
          "User"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Client"
        ]
      },
      {
        "label": "L4 Load Balanc…",
        "caption": "L4 Load Balancer (D…",
        "activeNodeIds": [
          "L4"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "L4 Load Balancer …"
        ]
      },
      {
        "label": "L7 Proxy (Envo…",
        "caption": "L7 Proxy (Envoy/Ngi…",
        "activeNodeIds": [
          "L7"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "L7 Proxy (Envoy/N…"
        ]
      },
      {
        "label": "Linux Kernel e…",
        "caption": "Linux Kernel epoll",
        "activeNodeIds": [
          "Kernel"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Linux Kernel epoll"
        ]
      },
      {
        "label": "NIC Interrupt …",
        "caption": "NIC Interrupt -> Re…",
        "activeNodeIds": [
          "Wait"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "NIC Interrupt -> …"
        ]
      },
      {
        "label": "Non-blocking W…",
        "caption": "Non-blocking Worker…",
        "activeNodeIds": [
          "Loop"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Non-blocking Work…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 논블로킹(`epoll`)을 쓰면 CPU 바운드 연산 속도까지 빨라진다고 생각하는 경우 — 무거운 CPU 연산이 이벤트 루프에 들어오면 워커 스레드 풀로 넘겨 다른 소켓의 I/O 응답성이 죽지 않게 보호합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Loop"
        ],
        "stateChips": [
          "논블로킹(`epoll`)을 쓰면 CPU 바…"
        ]
      }
    ]
  },
  "db-btree-index-execution-plan": {
    "title": "B+Tree 인덱스의 물리 구조, 커버링 인덱스와 실행 계획(EXPLAIN)",
    "subtitle": "실행 계획이 const/ref/range를 타더라도 커버링 인덱스가 아니면 세컨더리 리프의 PK를 꺼내 클러스터드 B+Tree를 한 번 더 탐색합니다.",
    "downloadHref": "/diagrams/drawio/db-btree-index-execution-plan.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"db-btree-index-execution-plan\" name=\"B+Tree 인덱스의 물리 구조, 커버링 인덱스와 실행 계획(EXPLAIN)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Query\" value=\"SQL Query\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Explain\" value=\"EXPLAIN Plan\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Sec\" value=\"Secondary B+Tree (16KB Page…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Full\" value=\"Full Scan Bottleneck\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Cover\" value=\"All Columns in Index?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Fast\" value=\"Covering Index Fast Path\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Clus\" value=\"Clustered PK B+Tree (Double…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Query\" target=\"Explain\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"const / ref / ran…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Explain\" target=\"Sec\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"index / ALL (Slow)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Explain\" target=\"Full\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Sec\" target=\"Cover\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Yes (Using index)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Cover\" target=\"Fast\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"No\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Cover\" target=\"Clus\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "SQL Query",
        "caption": "SQL Query",
        "activeNodeIds": [
          "Query"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "SQL Query"
        ]
      },
      {
        "label": "EXPLAIN Plan",
        "caption": "EXPLAIN Plan",
        "activeNodeIds": [
          "Explain"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "EXPLAIN Plan"
        ]
      },
      {
        "label": "Secondary B+Tr…",
        "caption": "Secondary B+Tree (1… · Full Scan Bottleneck",
        "activeNodeIds": [
          "Sec",
          "Full"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Secondary B+Tree …",
          "Full Scan Bottlen…"
        ]
      },
      {
        "label": "All Columns in…",
        "caption": "All Columns in Inde…",
        "activeNodeIds": [
          "Cover"
        ],
        "activeEdgeIds": [
          "e5",
          "e6"
        ],
        "stateChips": [
          "All Columns in In…"
        ]
      },
      {
        "label": "Covering Index…",
        "caption": "Covering Index Fast… · Clustered PK B+Tree…",
        "activeNodeIds": [
          "Fast",
          "Clus"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Covering Index Fa…",
          "Clustered PK B+Tr…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 인덱스를 걸었는데도 `WHERE YEAR(created_at) = 2026` 또는 암묵적 형변환(`varchar_col = 123`)을 쓰는 경우 — `created_at >= '2026-01-01' AND created_at < '2027-01-01'`처럼 우변 상수 쪽을 가공하고 컬럼 타입을 정확히 맞춥니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Clus"
        ],
        "stateChips": [
          "인덱스를 걸었는데도 `WHERE YEAR(…"
        ]
      }
    ]
  },
  "db-acid-transaction-isolation-mvcc": {
    "title": "ACID 트랜잭션, 격리 수준 4단계와 MVCC(Undo Log) 내부 동작",
    "subtitle": "T1은 현재 행의 TRX_ID가 자신의 Read View에서 보이지 않으면 DB_ROLL_PTR을 타고 Undo Log 버전 체인을 거슬러 올라가 과거 스냅샷을 잠금 없이 읽습니다.",
    "downloadHref": "/diagrams/drawio/db-acid-transaction-isolation-mvcc.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"db-acid-transaction-isolation-mvcc\" name=\"ACID 트랜잭션, 격리 수준 4단계와 MVCC(Undo Log) 내부 동작\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"T1\" value=\"T1 Read View (max_id=100)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Row\" value=\"Current Row (val=500, TRX…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Undo2\" value=\"Undo Log v1 (val=1000, TR…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Undo1\" value=\"Undo Log v2 (val=800, TRX…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Out\" value=\"Return 1000 (Lock-Free)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"DB_ROLL_PTR\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Row\" target=\"Undo1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"prev ptr\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Undo1\" target=\"Undo2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"105 &gt;= 100 (Invis…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T1\" target=\"Row\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Traverse Undo Cha…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T1\" target=\"Undo2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"95 &lt; 100 (Visible…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Undo2\" target=\"Out\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "T1 Read View (…",
        "caption": "T1 Read View (max_i…",
        "activeNodeIds": [
          "T1"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "T1 Read View (max…"
        ]
      },
      {
        "label": "Current Row (v…",
        "caption": "Current Row (val=50… · Undo Log v1 (val=10…",
        "activeNodeIds": [
          "Row",
          "Undo2"
        ],
        "activeEdgeIds": [
          "e1",
          "e5"
        ],
        "stateChips": [
          "Current Row (val=…",
          "Undo Log v1 (val=…"
        ]
      },
      {
        "label": "Undo Log v2 (v…",
        "caption": "Undo Log v2 (val=80… · Return 1000 (Lock-F…",
        "activeNodeIds": [
          "Undo1",
          "Out"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Undo Log v2 (val=…",
          "Return 1000 (Lock…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: MVCC는 읽기뿐만 아니라 쓰기(UPDATE) 간의 충돌까지 락 없이 해결해 준다고 믿는 경우 — 동시 쓰기 경합 제어는 다음 편(CS-10)의 비관적 락이나 낙관적 락 버전 비교로 풀어야 합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Out"
        ],
        "stateChips": [
          "MVCC는 읽기뿐만 아니라 쓰기(UPDAT…"
        ]
      }
    ]
  },
  "db-locking-deadlock-optimistic-pessimistic": {
    "title": "DB 락(Record/Gap/Next-Key), 낙관적 vs 비관적 락과 데드락 대응",
    "subtitle": "경합도에 따라 낙관적 락(저경합)과 조건부 원자적 UPDATE·비관적 락(고경합)을 나누고, 다건 잠금은 PK 오름차순으로 데드락을 차단합니다.",
    "downloadHref": "/diagrams/drawio/db-locking-deadlock-optimistic-pessimistic.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"db-locking-deadlock-optimistic-pessimistic\" name=\"DB 락(Record/Gap/Next-Key), 낙관적 vs 비관적 락과 데드락 대응\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Req\" value=\"Concurrent Write Request\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Cont\" value=\"Conflict Rate?\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Opt\" value=\"Optimistic Lock (version Ch…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Order\" value=\"Sort Target PKs Ascending\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Jitter\" value=\"Retry with Backoff + Jitter\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pess\" value=\"Single Counter or Multi-Ste…\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Atom\" value=\"Atomic Conditional UPDATE (…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ForUpd\" value=\"SELECT ... FOR UPDATE (Inde…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Req\" target=\"Cont\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Low (Profile / CM…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Cont\" target=\"Opt\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"0 Rows Updated\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Opt\" target=\"Jitter\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"High (Inventory /…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Cont\" target=\"Order\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Order\" target=\"Pess\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Single Row Decrem…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pess\" target=\"Atom\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"Multi-Step Logic\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pess\" target=\"ForUpd\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Concurrent Wri…",
        "caption": "Concurrent Write Re…",
        "activeNodeIds": [
          "Req"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Concurrent Write …"
        ]
      },
      {
        "label": "Conflict Rate?",
        "caption": "Conflict Rate?",
        "activeNodeIds": [
          "Cont"
        ],
        "activeEdgeIds": [
          "e2",
          "e4"
        ],
        "stateChips": [
          "Conflict Rate?"
        ]
      },
      {
        "label": "Optimistic Loc…",
        "caption": "Optimistic Lock (ve… · Sort Target PKs Asc…",
        "activeNodeIds": [
          "Opt",
          "Order"
        ],
        "activeEdgeIds": [
          "e3",
          "e5"
        ],
        "stateChips": [
          "Optimistic Lock (…",
          "Sort Target PKs A…"
        ]
      },
      {
        "label": "Retry with Bac…",
        "caption": "Retry with Backoff … · Single Counter or M…",
        "activeNodeIds": [
          "Jitter",
          "Pess"
        ],
        "activeEdgeIds": [
          "e6",
          "e7"
        ],
        "stateChips": [
          "Retry with Backof…",
          "Single Counter or…"
        ]
      },
      {
        "label": "Atomic Conditi…",
        "caption": "Atomic Conditional … · SELECT ... FOR UPDA…",
        "activeNodeIds": [
          "Atom",
          "ForUpd"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Atomic Conditiona…",
          "SELECT ... FOR UP…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 낙관적 락은 DB 커넥션이나 트랜잭션이 전혀 필요 없다고 생각하는 경우 — 낙관적 락의 이점은 '조회~수정 사이 사용자 생각 시간이나 로직 수행 중'에 DB 락을 쥐고 있지 않는다는 점입니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "ForUpd"
        ],
        "stateChips": [
          "낙관적 락은 DB 커넥션이나 트랜잭션이 전…"
        ]
      }
    ]
  },
  "db-replication-sharding-nosql-cap": {
    "title": "대용량 DB 확장: Replication, Partitioning, Sharding과 CAP/PACELC",
    "subtitle": "단일 노드 한계를 넘을 때 Primary-Replica 복제와 Outbox 비동기 전파, Consistent Hashing 기반 샤딩, 워크로드별 NoSQL 분리를 조합합니다.",
    "downloadHref": "/diagrams/drawio/db-replication-sharding-nosql-cap.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"db-replication-sharding-nosql-cap\" name=\"대용량 DB 확장: Replication, Partitioning, Sharding과 CAP/PACELC\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"368\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"App\" value=\"App Service\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"156\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Primary\" value=\"Primary DB (B+Tree + Outb…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"78\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LSM\" value=\"NoSQL (LSM-Tree, PA/EL)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"156\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Router\" value=\"Shard Router (Consistent …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"234\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Rep\" value=\"Read Replicas (Eventual R…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"39\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"MQ\" value=\"Event Bus (Kafka)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"117\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S1\" value=\"Shard 1 (User 0..N)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"195\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S2\" value=\"Shard 2 (User N+1..M)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"273\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. Critical Write…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"App\" target=\"Primary\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Async Binlog / WAL\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Primary\" target=\"Rep\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"CDC / Outbox Relay\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Primary\" target=\"MQ\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"2. High-Throughpu…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"App\" target=\"LSM\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"3. Scale Out Beyo…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"App\" target=\"Router\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Router\" target=\"S1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Router\" target=\"S2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "App Service",
        "caption": "App Service",
        "activeNodeIds": [
          "App"
        ],
        "activeEdgeIds": [
          "e1",
          "e4",
          "e5"
        ],
        "stateChips": [
          "App Service"
        ]
      },
      {
        "label": "Primary DB (B+…",
        "caption": "Primary DB (B+Tree … · NoSQL (LSM-Tree, PA… · Shard Router (Consi…",
        "activeNodeIds": [
          "Primary",
          "LSM",
          "Router"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e6",
          "e7"
        ],
        "stateChips": [
          "Primary DB (B+Tre…",
          "NoSQL (LSM-Tree, …",
          "Shard Router (Con…"
        ]
      },
      {
        "label": "Read Replicas …",
        "caption": "Read Replicas (Even… · Event Bus (Kafka) · Shard 1 (User 0..N) · Shard 2 (User N+1..…",
        "activeNodeIds": [
          "Rep",
          "MQ",
          "S1",
          "S2"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Read Replicas (Ev…",
          "Event Bus (Kafka)",
          "Shard 1 (User 0..…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: CAP 정리에서 네트워크 장애가 없는 평상시에도 C와 A 중 하나를 포기해야 한다고 설명하는 경우 — 면접에서는 CAP과 함께 PACELC를 언급해 '평상시 동기 복제로 인한 지연(L) vs 강한 일관성(C)'까지 짚어주면 훨씬 정확합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "S2"
        ],
        "stateChips": [
          "CAP 정리에서 네트워크 장애가 없는 평상…"
        ]
      }
    ]
  },
  "arch-caching-cdn-consistency": {
    "title": "다계층 캐싱 전략과 정합성 · 스탬피드 대응",
    "subtitle": "CDN → L1 로컬 캐시 → L2 Redis → RDB로 이어지는 4단계 읽기 퍼널과 CDC 기반 비동기 캐시 무효화 루프",
    "downloadHref": "/diagrams/drawio/arch-caching-cdn-consistency.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"arch-caching-cdn-consistency\" name=\"다계층 캐싱 전략과 정합성 · 스탬피드 대응\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"746\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CDN\" value=\"1. CDN Edge Cache\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"APP\" value=\"App Server\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L1\" value=\"2. L1 Local Cache (Caffeine)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L2\" value=\"3. L2 Redis Cluster\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"4. RDB Primary / Replica\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"KAFKA\" value=\"Kafka\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"632\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"CDN\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Miss\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CDN\" target=\"APP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"APP\" target=\"L1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Miss + Singleflig…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L1\" target=\"L2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Miss + Bloom Filt…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L2\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Binlog CDC\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"DB\" target=\"KAFKA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"Invalidate L1 &amp; L2\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"KAFKA\" target=\"APP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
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
        "label": "1. CDN Edge Ca…",
        "caption": "1. CDN Edge Cache",
        "activeNodeIds": [
          "CDN"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "1. CDN Edge Cache"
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
        "label": "2. L1 Local Ca…",
        "caption": "2. L1 Local Cache (…",
        "activeNodeIds": [
          "L1"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "2. L1 Local Cache…"
        ]
      },
      {
        "label": "3. L2 Redis Cl…",
        "caption": "3. L2 Redis Cluster",
        "activeNodeIds": [
          "L2"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "3. L2 Redis Clust…"
        ]
      },
      {
        "label": "4. RDB Primary…",
        "caption": "4. RDB Primary / Re…",
        "activeNodeIds": [
          "DB"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "4. RDB Primary / …"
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
        "caption": "주의: `@Transactional` 메서드 내부에서 DB UPDATE 직후 `redis.del()`을 호출한다 — 반드시 DB 커밋 완료 후(`afterCommit` 훅 또는 `Debezium CDC`) 캐시 무효화를 실행합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "KAFKA"
        ],
        "stateChips": [
          "`@Transactional` 메서드 내부…"
        ]
      }
    ]
  },
  "arch-async-messaging-eda-outbox": {
    "title": "비동기 메시징, EDA와 Transactional Outbox · Saga 패턴",
    "subtitle": "Transactional Outbox + Debezium CDC 기반 이벤트 발행과 결제 실패 시 Saga Choreography 보상 트랜잭션 흐름",
    "downloadHref": "/diagrams/drawio/arch-async-messaging-eda-outbox.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"arch-async-messaging-eda-outbox\" name=\"비동기 메시징, EDA와 Transactional Outbox · Saga 패턴\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"1286\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"O\" value=\"Order Service\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"Order DB (Outbox)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CDC\" value=\"Debezium CDC\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"376\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"K\" value=\"Kafka Broker\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"554\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S\" value=\"Stock Service\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"732\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"P\" value=\"Payment Service\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"910\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB-\" value=\"DB-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"1088\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"BEGIN TX: INSERT or…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"O\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"COMMIT\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"DB-\" target=\"O\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Tail Binlog / WAL\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CDC\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Publish OrderCreate…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CDC\" target=\"K\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Reserve Stock (Chec…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"K\" target=\"S\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Publish StockReserv…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S\" target=\"K\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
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
        "label": "Tail Binlog / …",
        "caption": "Debezium CDC → Order DB (Outbox): Tail Binlog / WAL",
        "activeNodeIds": [
          "CDC",
          "DB"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Tail Binlog / WAL"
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
        "label": "Reserve Stock …",
        "caption": "Kafka Broker → Stock Service: Reserve Stock (Check Inbox event_id)",
        "activeNodeIds": [
          "K",
          "S"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Reserve Stock (Check In…"
        ]
      },
      {
        "label": "Publish StockR…",
        "caption": "Stock Service → Kafka Broker: Publish StockReserved",
        "activeNodeIds": [
          "S",
          "K"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "Publish StockReserved"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "Kafka가 `Exactly-once Semantics(EOS)`를 지원하므로 컨슈머 RDB 저장은 멱등 처리가 필요 없다 — 외부 저장소를 갱신하는 모든 컨슈머는 `inbox_events(event_id PK)` 또는 조건부 상태 전이(`WHERE status = 'PENDING'`)로 멱등성을 강제합니다.",
        "activeNodeIds": [
          "DB-"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "DB-"
        ],
        "stateChips": [
          "Kafka가 `Exactly-once Se…"
        ]
      }
    ]
  },
  "arch-resilience-rate-limit-circuit-breaker": {
    "title": "장애 격리 전략: Rate Limiter, Circuit Breaker, Retry와 멱등성",
    "subtitle": "Circuit Breaker 3상태 머신(CLOSED → OPEN → HALF-OPEN) 전이 조건",
    "downloadHref": "/diagrams/drawio/arch-resilience-rate-limit-circuit-breaker.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"arch-resilience-rate-limit-circuit-breaker\" name=\"장애 격리 전략: Rate Limiter, Circuit Breaker, Retry와 멱등성\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"stateDiagram-v2\" value=\"stateDiagram-v2\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "stateDiagram-v2",
        "caption": "stateDiagram-v2",
        "activeNodeIds": [
          "stateDiagram-v2"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "stateDiagram-v2"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: HTTP 클라이언트의 Socket/Read Timeout을 기본값(무제한 또는 60초)으로 방치한다 — 모든 HTTP/DB/RPC 클라이언트에 Connect Timeout, Read Timeout, Pool Acquire Timeout을 명시적으로 짧게 지정합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "stateDiagram-v2"
        ],
        "stateChips": [
          "HTTP 클라이언트의 Socket/Read…"
        ]
      }
    ]
  },
  "arch-observability-sre-slo": {
    "title": "Observability(MELT)와 SRE SLI · SLO · Error Budget",
    "subtitle": "OpenTelemetry MELT 수집·Tail Sampling 파이프라인과 Exemplar·SLO Burn Rate 기반 배포 동결 거버넌스",
    "downloadHref": "/diagrams/drawio/arch-observability-sre-slo.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"arch-observability-sre-slo\" name=\"Observability(MELT)와 SRE SLI · SLO · Error Budget\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"APP\" value=\"Services (W3C traceparent)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"COL\" value=\"OTel Collector (Tail Samp…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PROM\" value=\"Metrics (RED / USE)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LOG\" value=\"Logs (JSON + trace_id)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TRC\" value=\"Traces (Spans)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SLO\" value=\"SLO Policy (Budget &lt;= 20%…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"Metrics / Logs / …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"APP\" target=\"COL\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"COL\" target=\"PROM\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"COL\" target=\"LOG\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"COL\" target=\"TRC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Exemplar trace_id\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PROM\" target=\"TRC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"5m &amp; 1h Burn Rate\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PROM\" target=\"SLO\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Services (W3C …",
        "caption": "Services (W3C trace…",
        "activeNodeIds": [
          "APP"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Services (W3C tra…"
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
        "label": "Metrics (RED /…",
        "caption": "Metrics (RED / USE) · Logs (JSON + trace_… · Traces (Spans)",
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
          "Metrics (RED / US…",
          "Logs (JSON + trac…",
          "Traces (Spans)"
        ]
      },
      {
        "label": "SLO Policy (Bu…",
        "caption": "SLO Policy (Budget …",
        "activeNodeIds": [
          "SLO"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "SLO Policy (Budge…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 각 서버에서 뽑은 P99 게이지를 Prometheus에서 `avg()` 합산해 전체 P99로 표시한다 — 각 서버는 누적 히스토그램(`_bucket`)만 노출하고, 쿼리 시점에 버킷을 먼저 `sum by (le)`로 합산한 뒤 `histogram_quantile(0.99, ...)`을 계산합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "SLO"
        ],
        "stateChips": [
          "각 서버에서 뽑은 P99 게이지를 Prom…"
        ]
      }
    ]
  },
  "sd-framework-capacity-estimation": {
    "title": "시스템 디자인 면접 4단계 프레임워크와 용량 산정 · 문서화",
    "subtitle": "시스템 디자인 4단계 면접 진행 흐름과 용량 산정·C4/ADR/arc42 문서화 연결 구조",
    "downloadHref": "/diagrams/drawio/sd-framework-capacity-estimation.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-framework-capacity-estimation\" name=\"시스템 디자인 면접 4단계 프레임워크와 용량 산정 · 문서화\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"S1\" value=\"Step 1. Scope (5m) · Func…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S2\" value=\"Step 2. Estimate &amp; HLD (1…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S3\" value=\"Step 3. Deep Dive (20m) ·…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S4\" value=\"Step 4. Trade-offs &amp; Docs…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S1\" target=\"S2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S2\" target=\"S3\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S3\" target=\"S4\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Step 1. Scope …",
        "caption": "Step 1. Scope (5m) …",
        "activeNodeIds": [
          "S1"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Step 1. Scope (5m…"
        ]
      },
      {
        "label": "Step 2. Estima…",
        "caption": "Step 2. Estimate & …",
        "activeNodeIds": [
          "S2"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Step 2. Estimate …"
        ]
      },
      {
        "label": "Step 3. Deep D…",
        "caption": "Step 3. Deep Dive (…",
        "activeNodeIds": [
          "S3"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Step 3. Deep Dive…"
        ]
      },
      {
        "label": "Step 4. Trade-…",
        "caption": "Step 4. Trade-offs …",
        "activeNodeIds": [
          "S4"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Step 4. Trade-off…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 평균 QPS만 계산하고 피크 배수(2~5x, 이벤트 시 10x+)와 Byte→bit(×8) 환산을 빠뜨린다 — 항상 `Peak QPS = Avg × 3~5`와 `Bandwidth = QPS × Bytes × 8` 공식을 세트로 적어 검증합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "S4"
        ],
        "stateChips": [
          "평균 QPS만 계산하고 피크 배수(2~5x…"
        ]
      }
    ]
  },
  "sd-case-high-concurrency-payment-ticketing": {
    "title": "선착순 티켓팅과 대규모 결제 정산 시스템 설계",
    "subtitle": "Redis ZSet 대기열 유량 제어, Lua 원자 차감, 복식부기 원장 DB 및 Outbox+CDC 정산 파이프라인",
    "downloadHref": "/diagrams/drawio/sd-case-high-concurrency-payment-ticketing.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-high-concurrency-payment-ticketing\" name=\"선착순 티켓팅과 대규모 결제 정산 시스템 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"U\" value=\"100k Users\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Q\" value=\"Redis ZSet Waiting Queue\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"Ticketing API\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LUA\" value=\"Redis Lua (Stock &amp; Seat NX)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PG\" value=\"External PG API\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LEDGER\" value=\"Ledger DB + Outbox\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"K\" value=\"Kafka\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ISS\" value=\"Ticket Issue &amp; Reconciliati…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U\" target=\"Q\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Throttle Token\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Q\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Atomic Check &amp; De…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"LUA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Idempotency-Key\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"PG\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Single Local TX\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"LEDGER\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Debezium CDC\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"LEDGER\" target=\"K\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"K\" target=\"ISS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "100k Users",
        "caption": "100k Users",
        "activeNodeIds": [
          "U"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "100k Users"
        ]
      },
      {
        "label": "Redis ZSet Wai…",
        "caption": "Redis ZSet Waiting …",
        "activeNodeIds": [
          "Q"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Redis ZSet Waitin…"
        ]
      },
      {
        "label": "Ticketing API",
        "caption": "Ticketing API",
        "activeNodeIds": [
          "API"
        ],
        "activeEdgeIds": [
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "Ticketing API"
        ]
      },
      {
        "label": "Redis Lua (Sto…",
        "caption": "Redis Lua (Stock & … · External PG API · Ledger DB + Outbox",
        "activeNodeIds": [
          "LUA",
          "PG",
          "LEDGER"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "Redis Lua (Stock …",
          "External PG API",
          "Ledger DB + Outbox"
        ]
      },
      {
        "label": "Kafka",
        "caption": "Kafka",
        "activeNodeIds": [
          "K"
        ],
        "activeEdgeIds": [
          "e7"
        ],
        "stateChips": [
          "Kafka"
        ]
      },
      {
        "label": "Ticket Issue &…",
        "caption": "Ticket Issue & Reco…",
        "activeNodeIds": [
          "ISS"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Ticket Issue & Re…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 대기열을 통과하지 않은 클라이언트가 예매 `POST /reserve` 엔드포인트를 직접 호출하는 것을 막지 않는다 — 대기열 통과 시 짧은 TTL과 `userId`가 바인딩된 HMAC/JWT 입장 토큰을 발급하고 API Gateway에서 필수 검증합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "ISS"
        ],
        "stateChips": [
          "대기열을 통과하지 않은 클라이언트가 예매 …"
        ]
      }
    ]
  },
  "sd-case-feed-chat-notification": {
    "title": "대용량 뉴스 피드와 실시간 채팅 · 알림 시스템 설계",
    "subtitle": "일반/셀럽 하이브리드 Fan-out 피드와 Redis 세션 레지스트리·Pub/Sub 기반 WebSocket 채팅 라우팅 구조",
    "downloadHref": "/diagrams/drawio/sd-case-feed-chat-notification.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-feed-chat-notification\" name=\"대용량 뉴스 피드와 실시간 채팅 · 알림 시스템 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"450\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"P\" value=\"Post / Msg Author\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"197\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SVC\" value=\"Feed / Chat Service\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"197\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"FW\" value=\"Fan-out Worker (Kafka)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"41\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"MSGDB\" value=\"Chat DB (Shard by channel…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"119\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"REG\" value=\"Redis Session Registry\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"197\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PS\" value=\"Redis Pub/Sub\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"275\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PUSH\" value=\"APNs / FCM Workers\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"353\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"FDB\" value=\"Redis Feed ZSet\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"158\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"WS\" value=\"WebSocket Gateway Cluster\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"236\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P\" target=\"SVC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Normal User\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SVC\" target=\"FW\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Push postId\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"FW\" target=\"FDB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Persist Msg\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SVC\" target=\"MSGDB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Lookup Online Node\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SVC\" target=\"REG\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Route Message\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SVC\" target=\"PS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PS\" target=\"WS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"Offline User\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SVC\" target=\"PUSH\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Post / Msg Aut…",
        "caption": "Post / Msg Author",
        "activeNodeIds": [
          "P"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Post / Msg Author"
        ]
      },
      {
        "label": "Feed / Chat Se…",
        "caption": "Feed / Chat Service",
        "activeNodeIds": [
          "SVC"
        ],
        "activeEdgeIds": [
          "e2",
          "e4",
          "e5",
          "e6",
          "e8"
        ],
        "stateChips": [
          "Feed / Chat Servi…"
        ]
      },
      {
        "label": "Fan-out Worker…",
        "caption": "Fan-out Worker (Kaf… · Chat DB (Shard by c… · Redis Session Regis… · Redis Pub/Sub · APNs / FCM Workers",
        "activeNodeIds": [
          "FW",
          "MSGDB",
          "REG",
          "PS",
          "PUSH"
        ],
        "activeEdgeIds": [
          "e3",
          "e7"
        ],
        "stateChips": [
          "Fan-out Worker (K…",
          "Chat DB (Shard by…",
          "Redis Session Reg…"
        ]
      },
      {
        "label": "Redis Feed ZSet",
        "caption": "Redis Feed ZSet · WebSocket Gateway C…",
        "activeNodeIds": [
          "FDB",
          "WS"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Redis Feed ZSet",
          "WebSocket Gateway…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: WebSocket 게이트웨이 메모리에만 채팅방 참여자 목록과 세션을 보관하고 Redis 매핑을 두지 않는다 — 외부 Redis 세션 레지스트리 + Pub/Sub(또는 Kafka)으로 상태 라우팅을 게이트웨이 외부로 분리합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "PUSH"
        ],
        "stateChips": [
          "WebSocket 게이트웨이 메모리에만 채…"
        ]
      }
    ]
  },
  "sd-case-url-shortener-id-generator": {
    "title": "URL 단축기와 분산 고유 ID 생성기(Snowflake) 설계",
    "subtitle": "Snowflake 64-bit ID → Base62 단축 코드 생성 흐름과 Redis·Bloom Filter·302 클릭 로그 파이프라인",
    "downloadHref": "/diagrams/drawio/sd-case-url-shortener-id-generator.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-url-shortener-id-generator\" name=\"URL 단축기와 분산 고유 ID 생성기(Snowflake) 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"76\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C2\" value=\"Click User\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"154\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"Shortener API\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"76\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"EDGE\" value=\"CDN / App Cache (Redis)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"154\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SF\" value=\"Snowflake ID Gen (1+41+10…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"URL DB (short_code PK)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TARGET\" value=\"Original Long URL\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"POST /shorten\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Next 64-bit ID\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"SF\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Encode Base62\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"GET /:code\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C2\" target=\"EDGE\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Miss + Bloom Filt…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"EDGE\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"302 Found + Async…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"EDGE\" target=\"TARGET\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Client",
        "caption": "Client · Click User",
        "activeNodeIds": [
          "C",
          "C2"
        ],
        "activeEdgeIds": [
          "e1",
          "e4"
        ],
        "stateChips": [
          "Client",
          "Click User"
        ]
      },
      {
        "label": "Shortener API",
        "caption": "Shortener API · CDN / App Cache (Re…",
        "activeNodeIds": [
          "API",
          "EDGE"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e5",
          "e6"
        ],
        "stateChips": [
          "Shortener API",
          "CDN / App Cache (…"
        ]
      },
      {
        "label": "Snowflake ID G…",
        "caption": "Snowflake ID Gen (1… · URL DB (short_code … · Original Long URL",
        "activeNodeIds": [
          "SF",
          "DB",
          "TARGET"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Snowflake ID Gen …",
          "URL DB (short_cod…",
          "Original Long URL"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Snowflake 64비트 정수 ID를 JSON Number 타입 그대로 프론트엔드 브라우저에 내려준다 — API JSON 직렬화 시 64비트 ID 필드는 문자열(`string`)로 변환해 전달합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "TARGET"
        ],
        "stateChips": [
          "Snowflake 64비트 정수 ID를 J…"
        ]
      }
    ]
  },
  "sd-case-rate-limiter-api-gateway": {
    "title": "분산 API Rate Limiter와 API Gateway 설계",
    "subtitle": "API Gateway 클러스터의 Redis Lua 원자적 처리량 제한과 Redis 장애 시 Fail-Open 로컬 폴백 구조",
    "downloadHref": "/diagrams/drawio/sd-case-rate-limiter-api-gateway.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-rate-limiter-api-gateway\" name=\"분산 API Rate Limiter와 API Gateway 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C\" value=\"Client Requests\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"GW\" value=\"API Gateway Cluster (Envo…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LUA\" value=\"Redis Cluster (Lua Atomic)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"FALL\" value=\"Fail-Open + Local In-Memo…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SVC\" value=\"Backend Services\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R429\" value=\"429 Too Many Requests + R…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"GW\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"1. EVALSHA Token …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GW\" target=\"LUA\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Allowed + X-RateL…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"LUA\" target=\"SVC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Exceeded\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"LUA\" target=\"R429\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Redis Timeout -&gt; …\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"GW\" target=\"FALL\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Client Requests",
        "caption": "Client Requests",
        "activeNodeIds": [
          "C"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Client Requests"
        ]
      },
      {
        "label": "API Gateway Cl…",
        "caption": "API Gateway Cluster…",
        "activeNodeIds": [
          "GW"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "API Gateway Clust…"
        ]
      },
      {
        "label": "Redis Cluster …",
        "caption": "Redis Cluster (Lua … · Fail-Open + Local I…",
        "activeNodeIds": [
          "LUA",
          "FALL"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "Redis Cluster (Lu…",
          "Fail-Open + Local…"
        ]
      },
      {
        "label": "Backend Servic…",
        "caption": "Backend Services · 429 Too Many Reques…",
        "activeNodeIds": [
          "SVC",
          "R429"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Backend Services",
          "429 Too Many Requ…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Redis 클러스터에서 Sliding Window의 `prev_key`와 `curr_key`를 Hash Tag 없이 Lua 스크립트에 넘긴다 — 키 이름에 `{user_id}` 같은 Hash Tag를 감싸(`rl:{user:42}:170000`) 동일 슬롯에 고정하거나 단일 Hash 키 안에 두 필드를 함께 저장합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "FALL"
        ],
        "stateChips": [
          "Redis 클러스터에서 Sliding Wi…"
        ]
      }
    ]
  },
  "sd-case-search-autocomplete-ranking": {
    "title": "검색 자동완성(Trie)과 실시간 랭킹 · 리더보드 설계",
    "subtitle": "Trie + Top-K 스냅샷 기반 검색 자동완성 파이프라인과 점수 범위 샤딩 기반 Redis ZSet 리더보드 구조",
    "downloadHref": "/diagrams/drawio/sd-case-search-autocomplete-ranking.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-search-autocomplete-ranking\" name=\"검색 자동완성(Trie)과 실시간 랭킹 · 리더보드 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"368\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"LOG\" value=\"Search Logs (Kafka)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"39\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"U1\" value=\"Typing User\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"117\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"U2\" value=\"Game/Activity Event\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"195\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"U3\" value=\"Rank Query\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"273\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"AGG\" value=\"Batch / Stream Aggregator\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"39\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TRIE\" value=\"Trie + Top-K Store (Redis…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"117\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Z1\" value=\"ZSet Shard (0..1000)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"195\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Z2\" value=\"ZSet Shard (1001..5000)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"273\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"LOG\" target=\"AGG\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Build Top-K Snaps…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"AGG\" target=\"TRIE\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Debounce + Prefix\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U1\" target=\"TRIE\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"ZINCRBY\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U2\" target=\"Z1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Score &gt; 1000\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U2\" target=\"Z2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"Top 100 / ZCARD +…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U3\" target=\"Z2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Search Logs (K…",
        "caption": "Search Logs (Kafka) · Typing User · Game/Activity Event · Rank Query",
        "activeNodeIds": [
          "LOG",
          "U1",
          "U2",
          "U3"
        ],
        "activeEdgeIds": [
          "e1",
          "e3",
          "e4",
          "e5",
          "e6"
        ],
        "stateChips": [
          "Search Logs (Kafk…",
          "Typing User",
          "Game/Activity Eve…"
        ]
      },
      {
        "label": "Batch / Stream…",
        "caption": "Batch / Stream Aggr… · Trie + Top-K Store … · ZSet Shard (0..1000) · ZSet Shard (1001..5…",
        "activeNodeIds": [
          "AGG",
          "TRIE",
          "Z1",
          "Z2"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Batch / Stream Ag…",
          "Trie + Top-K Stor…",
          "ZSet Shard (0..10…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Redis ZSet의 `score`에 아주 큰 점수와 13자리 밀리초 타임스탬프를 단순 소수점 덧셈으로 이어 붙인다 — 에포크 차감으로 타임스탬프 자릿수를 줄이거나, `score` 정밀도 53비트 안에서 점수 비트와 역순 시간 비트를 명확히 할당해 검증합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "U3"
        ],
        "stateChips": [
          "Redis ZSet의 `score`에 아주…"
        ]
      }
    ]
  },
  "sd-case-distributed-file-video-streaming": {
    "title": "대용량 파일 업로드와 동영상 스트리밍(HLS · CDN) 설계",
    "subtitle": "Control Plane(API)과 Data Plane(Presigned S3 · DAG 인코딩 · HLS CDN Edge)을 완전히 분리한 대용량 미디어 아키텍처",
    "downloadHref": "/diagrams/drawio/sd-case-distributed-file-video-streaming.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"sd-case-distributed-file-video-streaming\" name=\"대용량 파일 업로드와 동영상 스트리밍(HLS · CDN) 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"746\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"U\" value=\"Uploader\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"Media API (Control Plane)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S3R\" value=\"S3 Raw Bucket (Data Plane)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"K\" value=\"Kafka\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DAG\" value=\"DAG Workers (Split -&gt; Encod…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S3HLS\" value=\"S3 HLS (.m3u8 + .ts/.m4s)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CDN\" value=\"CDN Edge (Signed Cookie + A…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"V\" value=\"Viewer Player\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"632\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. Request URLs\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"2. Presigned URLs\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"U\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"3. Multipart Chun…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"U\" target=\"S3R\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"4. Upload Event\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S3R\" target=\"K\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"K\" target=\"DAG\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"DAG\" target=\"S3HLS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"S3HLS\" target=\"CDN\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CDN\" target=\"V\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Uploader",
        "caption": "Uploader",
        "activeNodeIds": [
          "U"
        ],
        "activeEdgeIds": [
          "e1",
          "e3"
        ],
        "stateChips": [
          "Uploader"
        ]
      },
      {
        "label": "Media API (Con…",
        "caption": "Media API (Control … · S3 Raw Bucket (Data…",
        "activeNodeIds": [
          "API",
          "S3R"
        ],
        "activeEdgeIds": [
          "e2",
          "e4"
        ],
        "stateChips": [
          "Media API (Contro…",
          "S3 Raw Bucket (Da…"
        ]
      },
      {
        "label": "Kafka",
        "caption": "Kafka",
        "activeNodeIds": [
          "K"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Kafka"
        ]
      },
      {
        "label": "DAG Workers (S…",
        "caption": "DAG Workers (Split …",
        "activeNodeIds": [
          "DAG"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "DAG Workers (Spli…"
        ]
      },
      {
        "label": "S3 HLS (.m3u8 …",
        "caption": "S3 HLS (.m3u8 + .ts…",
        "activeNodeIds": [
          "S3HLS"
        ],
        "activeEdgeIds": [
          "e7"
        ],
        "stateChips": [
          "S3 HLS (.m3u8 + .…"
        ]
      },
      {
        "label": "CDN Edge (Sign…",
        "caption": "CDN Edge (Signed Co…",
        "activeNodeIds": [
          "CDN"
        ],
        "activeEdgeIds": [
          "e8"
        ],
        "stateChips": [
          "CDN Edge (Signed …"
        ]
      },
      {
        "label": "Viewer Player",
        "caption": "Viewer Player",
        "activeNodeIds": [
          "V"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Viewer Player"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Signed URL의 `Signature` 쿼리 파라미터를 포함한 전체 URL을 CDN 캐시 키로 사용한다 — CDN 설정에서 캐시 키 계산 시 인증용 서명 쿼리/쿠키 파라미터를 제외하고 리소스 경로만으로 캐싱합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "V"
        ],
        "stateChips": [
          "Signed URL의 `Signature`…"
        ]
      }
    ]
  }
};
