import type { DrawioFlowStep } from "@/components/public/diagrams/DrawioFlowViewer";

export interface GeneratedDrawioEntry {
  title: string;
  subtitle: string;
  downloadHref: string;
  xml: string;
  flowSteps: readonly DrawioFlowStep[];
}

export const KAFKA_DRAWIO_DIAGRAMS: Record<string, GeneratedDrawioEntry> = {
  "kafka-why-event-streaming-commit-log": {
    "title": "Kafka 분산 커밋 로그와 다중 Consumer Offset (Draw.io + TSX)",
    "subtitle": "Append-only Log와 독립 Consumer Group Pull/Replay 흐름을 확인합니다.",
    "downloadHref": "/diagrams/drawio/kafka-commit-log.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-commit-log\" name=\"Kafka Distributed Commit Log\">\n    <mxGraphModel dx=\"900\" dy=\"500\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"760\" pageHeight=\"260\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"prod\" value=\"Producer&lt;br/&gt;key=order-7\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"16\" y=\"92\" width=\"114\" height=\"58\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"part\" value=\"Topic: orders · Partition 0 (Append-only Log)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"168\" y=\"34\" width=\"332\" height=\"172\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"off0\" value=\"#0..#2&lt;br/&gt;Retained\" style=\"rounded=0;\" vertex=\"1\" parent=\"part\">\n          <mxGeometry x=\"16\" y=\"48\" width=\"90\" height=\"54\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"off3\" value=\"#3..#4&lt;br/&gt;Latest\" style=\"rounded=0;\" vertex=\"1\" parent=\"part\">\n          <mxGeometry x=\"120\" y=\"48\" width=\"90\" height=\"54\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"off5\" value=\"#5 (+) &lt;br/&gt;Next\" style=\"rounded=0;dashed=1;\" vertex=\"1\" parent=\"part\">\n          <mxGeometry x=\"224\" y=\"48\" width=\"90\" height=\"54\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"cga\" value=\"Consumer Group A&lt;br/&gt;주문 처리 (Offset=4)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"542\" y=\"34\" width=\"174\" height=\"62\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"cgb\" value=\"Consumer Group B&lt;br/&gt;실시간 분석 (Offset=1)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"542\" y=\"138\" width=\"174\" height=\"62\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e1\" value=\"Append\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"prod\" target=\"off3\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e2\" value=\"Pull\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"off3\" target=\"cga\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e3\" value=\"Pull / Replay\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"off0\" target=\"cgb\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Producer Append",
        "caption": "Producer가 보낸 이벤트가 Partition 0 끝(Offset #3..#4)에 순차 Append 됩니다.",
        "activeNodeIds": [
          "prod",
          "off3"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Log End Offset: #4",
          "Sequential I/O"
        ]
      },
      {
        "label": "Group A Pull (주문)",
        "caption": "Consumer Group A가 자신의 오프셋 기준으로 최신 레코드(#3..#4)를 Pull 소비합니다.",
        "activeNodeIds": [
          "off3",
          "cga"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Group A Offset: 4",
          "Data Retained"
        ]
      },
      {
        "label": "Group B 독립 Replay",
        "caption": "Group A와 무관하게 Group B는 과거 오프셋(#0..#2)부터 독립적으로 읽고 Replay할 수 있습니다.",
        "activeNodeIds": [
          "off0",
          "cgb"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Group B Offset: 0 (Replay)",
          "Zero Interference"
        ]
      }
    ]
  },
  "kafka-topic-partition-offset-segment": {
    "title": "Topic, Partition, Offset과 디스크 Segment 물리 구조",
    "subtitle": "토픽은 파티션으로 나뉘어 브로커에 분산되며, 각 파티션 디렉터리는 고정 크기 단위로 롤링되는 세그먼트(.log/.index/.timeindex) 파일들로 구성됩니다.",
    "downloadHref": "/diagrams/drawio/kafka-topic-partition-offset-segment.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-topic-partition-offset-segment\" name=\"Topic, Partition, Offset과 디스크 Segment 물리 구조\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"T\" value=\"Topic: orders\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S1\" value=\"00000000000000000000.log · …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"S2\" value=\"00000000000001048576.log · …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"P0\" value=\"Partition 0 · (Broker 1)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"P1\" value=\"Partition 1 · (Broker 2)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DIR\" value=\"DIR\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T\" target=\"P0\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T\" target=\"P1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P0\" target=\"DIR\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Topic: orders",
        "caption": "Topic: orders · 0000000000000000000… · 0000000000000104857…",
        "activeNodeIds": [
          "T",
          "S1",
          "S2"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "Topic: orders",
          "00000000000000000…",
          "00000000000001048…"
        ]
      },
      {
        "label": "Partition 0 · …",
        "caption": "Partition 0 · (Brok… · Partition 1 · (Brok…",
        "activeNodeIds": [
          "P0",
          "P1"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Partition 0 · (Br…",
          "Partition 1 · (Br…"
        ]
      },
      {
        "label": "DIR",
        "caption": "DIR",
        "activeNodeIds": [
          "DIR"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "DIR"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Kafka 토픽 전체에서 메시지 순서가 보장된다고 가정함 — 순서가 중요한 도메인 키(`orderId`, `userId`)를 반드시 메시지 `Key`로 설정해 동일 파티션에 모아야 합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "DIR"
        ],
        "stateChips": [
          "Kafka 토픽 전체에서 메시지 순서가 보…"
        ]
      }
    ]
  },
  "kafka-high-throughput-pagecache-zerocopy": {
    "title": "순차 디스크 I/O, OS Page Cache, Zero-copy(`sendfile`) 고처리량 원리",
    "subtitle": "Kafka 브로커의 JVM은 sendfile 제어권만 호출하며, 실제 바이트 데이터는 커널 Page Cache에서 NIC 버퍼로 직접 DMA 전송됩니다.",
    "downloadHref": "/diagrams/drawio/kafka-high-throughput-pagecache-zerocopy.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-high-throughput-pagecache-zerocopy\" name=\"순차 디스크 I/O, OS Page Cache, Zero-copy(`sendfile`) 고처리량 원리\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"D\" value=\"Disk Segment (.log)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"JVM\" value=\"Kafka JVM Heap · (4~8GB 유…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PC\" value=\"OS Page Cache · (Kernel S…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SB\" value=\"Socket Buffer · (Kernel S…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"NIC\" value=\"NIC Buffer · (Network)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. DMA Read\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"D\" target=\"PC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"2. Descriptor만 전달\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PC\" target=\"SB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"3. DMA Scatter-Ga…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PC\" target=\"NIC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"transferTo() 제어만 …\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"JVM\" target=\"PC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Disk Segment (…",
        "caption": "Disk Segment (.log) · Kafka JVM Heap · (4…",
        "activeNodeIds": [
          "D",
          "JVM"
        ],
        "activeEdgeIds": [
          "e1",
          "e4"
        ],
        "stateChips": [
          "Disk Segment (.lo…",
          "Kafka JVM Heap · …"
        ]
      },
      {
        "label": "OS Page Cache …",
        "caption": "OS Page Cache · (Ke…",
        "activeNodeIds": [
          "PC"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "OS Page Cache · (…"
        ]
      },
      {
        "label": "Socket Buffer …",
        "caption": "Socket Buffer · (Ke… · NIC Buffer · (Netwo…",
        "activeNodeIds": [
          "SB",
          "NIC"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Socket Buffer · (…",
          "NIC Buffer · (Net…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Zero-copy가 프로듀서 쓰기 경로에서도 똑같이 적용된다고 답함 — 쓰기 경로는 배치 + 순차 I/O + Page Cache 적재, 읽기 경로는 `sendfile` Zero-copy로 정확히 구분해 설명하세요.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "JVM"
        ],
        "stateChips": [
          "Zero-copy가 프로듀서 쓰기 경로에서…"
        ]
      }
    ]
  },
  "kafka-producer-batching-partitioner-acks": {
    "title": "Producer 전송 파이프라인: 직렬화, 파티셔닝, RecordAccumulator 배치",
    "subtitle": "호출 스레드는 RecordAccumulator 적재까지만 담당하고, 백그라운드 Sender 스레드가 배치를 모아서 브로커와 비동기 I/O를 수행합니다.",
    "downloadHref": "/diagrams/drawio/kafka-producer-batching-partitioner-acks.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-producer-batching-partitioner-acks\" name=\"Producer 전송 파이프라인: 직렬화, 파티셔닝, RecordAccumulator 배치\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"APP\" value=\"App Thread · producer.send()\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SER\" value=\"Serializer · (Key/Value byt…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PART\" value=\"Partitioner · (Key Hash or …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ACC\" value=\"RecordAccumulator · P0: [Ba…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SND\" value=\"Sender Thread · (NetworkCli…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"BRK\" value=\"Kafka Broker · (Leader Part…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"APP\" target=\"SER\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SER\" target=\"PART\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PART\" target=\"ACC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"batch.size or lin…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"ACC\" target=\"SND\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"ProduceRequest\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SND\" target=\"BRK\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "App Thread · p…",
        "caption": "App Thread · produc…",
        "activeNodeIds": [
          "APP"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "App Thread · prod…"
        ]
      },
      {
        "label": "Serializer · (…",
        "caption": "Serializer · (Key/V…",
        "activeNodeIds": [
          "SER"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Serializer · (Key…"
        ]
      },
      {
        "label": "Partitioner · …",
        "caption": "Partitioner · (Key …",
        "activeNodeIds": [
          "PART"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Partitioner · (Ke…"
        ]
      },
      {
        "label": "RecordAccumula…",
        "caption": "RecordAccumulator ·…",
        "activeNodeIds": [
          "ACC"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "RecordAccumulator…"
        ]
      },
      {
        "label": "Sender Thread …",
        "caption": "Sender Thread · (Ne…",
        "activeNodeIds": [
          "SND"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Sender Thread · (…"
        ]
      },
      {
        "label": "Kafka Broker ·…",
        "caption": "Kafka Broker · (Lea…",
        "activeNodeIds": [
          "BRK"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Kafka Broker · (L…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `linger.ms=10`으로 설정하면 모든 메시지가 무조건 10ms를 기다린 후 전송된다고 오해함 — `batch.size`(크기 조건) OR `linger.ms`(시간 조건) 중 먼저 도달하는 트리거로 동작함을 기억하세요.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "BRK"
        ],
        "stateChips": [
          "`linger.ms=10`으로 설정하면 모…"
        ]
      }
    ]
  },
  "kafka-replication-isr-durability": {
    "title": "Leader/Follower 복제, ISR과 무손실 내구성 조합(`acks=all` + `min.insync.replicas`)",
    "subtitle": "acks=all 환경에서는 Follower들이 복제를 마쳐 High Watermark가 전진한 뒤에야 프로듀서 ACK와 컨슈머 읽기가 허용됩니다.",
    "downloadHref": "/diagrams/drawio/kafka-replication-isr-durability.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-replication-isr-durability\" name=\"Leader/Follower 복제, ISR과 무손실 내구성 조합(`acks=all` + `min.insync.replicas`)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"1108\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"P\" value=\"Producer (acks=all)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L\" value=\"Leader Broker (ISR)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"F1\" value=\"Follower 1 (ISR)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"376\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"F2\" value=\"Follower 2 (ISR)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"554\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C\" value=\"Consumer\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"732\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"L-\" value=\"L-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"910\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. Produce Batch (O…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P\" target=\"L\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"2. Fetch (LEO=10) -…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"F1\" target=\"L\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"2. Fetch (LEO=10) -…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"F2\" target=\"L\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"3. ProduceResponse …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"L-\" target=\"P\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"4. Fetch -&gt; Offset …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C\" target=\"L\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "1. Produce Bat…",
        "caption": "Producer (acks=all) → Leader Broker (ISR): 1. Produce Batch (Offset 10)",
        "activeNodeIds": [
          "P",
          "L"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "1. Produce Batch (Offse…"
        ]
      },
      {
        "label": "2. Fetch (LEO=…",
        "caption": "Follower 1 (ISR) → Leader Broker (ISR): 2. Fetch (LEO=10) -> Write -> Next Fetch(LEO=11)",
        "activeNodeIds": [
          "F1",
          "L"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "2. Fetch (LEO=10) -> Wr…"
        ]
      },
      {
        "label": "2. Fetch (LEO=…",
        "caption": "Follower 2 (ISR) → Leader Broker (ISR): 2. Fetch (LEO=10) -> Write -> Next Fetch(LEO=11)",
        "activeNodeIds": [
          "F2",
          "L"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "2. Fetch (LEO=10) -> Wr…"
        ]
      },
      {
        "label": "3. ProduceResp…",
        "caption": "L- → Producer (acks=all): 3. ProduceResponse (ACK)",
        "activeNodeIds": [
          "L-",
          "P"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "3. ProduceResponse (ACK)"
        ]
      },
      {
        "label": "4. Fetch -> Of…",
        "caption": "Consumer → Leader Broker (ISR): 4. Fetch -> Offset 10 반환 (offset < HW)",
        "activeNodeIds": [
          "C",
          "L"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "4. Fetch -> Offset 10 반…"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "`acks=all`이면 `Replication Factor`가 3일 때 항상 3개 브로커 모두의 응답을 기다린다고 생각함 — ISR이 1개로 줄어드는 상황을 방어하려면 `min.insync.replicas >= 2`를 반드시 함께 설정하세요.",
        "activeNodeIds": [
          "L-"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "L-"
        ],
        "stateChips": [
          "`acks=all`이면 `Replicati…"
        ]
      }
    ]
  },
  "kafka-control-plane-zookeeper-to-kraft": {
    "title": "ZooKeeper에서 KRaft(Kafka Raft)로의 Control Plane 메타데이터 전환",
    "subtitle": "KRaft에서는 홀수 개의 Controller Quorum이 Raft로 __cluster_metadata를 합의하고, 데이터 브로커(Observer)들이 이를 Pull해 상태를 동기화합니다.",
    "downloadHref": "/diagrams/drawio/kafka-control-plane-zookeeper-to-kraft.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-control-plane-zookeeper-to-kraft\" name=\"ZooKeeper에서 KRaft(Kafka Raft)로의 Control Plane 메타데이터 전환\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"B1\" value=\"Data Broker 1 · (Observer)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"B2\" value=\"Data Broker 2 · (Observer)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"B3\" value=\"Data Broker 3 · (Observer)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"AC\" value=\"Active Controller · (Quorum…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SC1\" value=\"Standby Controller 1 · (Vot…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SC2\" value=\"Standby Controller 2 · (Vot…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"Raft AppendEntrie…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"AC\" target=\"SC1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"Raft AppendEntrie…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"AC\" target=\"SC2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Metadata Fetch (P…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"B1\" target=\"AC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Metadata Fetch (P…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"B2\" target=\"AC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Metadata Fetch (P…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"B3\" target=\"AC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Data Broker 1 …",
        "caption": "Data Broker 1 · (Ob… · Data Broker 2 · (Ob… · Data Broker 3 · (Ob…",
        "activeNodeIds": [
          "B1",
          "B2",
          "B3"
        ],
        "activeEdgeIds": [
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "Data Broker 1 · (…",
          "Data Broker 2 · (…",
          "Data Broker 3 · (…"
        ]
      },
      {
        "label": "Active Control…",
        "caption": "Active Controller ·…",
        "activeNodeIds": [
          "AC"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "Active Controller…"
        ]
      },
      {
        "label": "Standby Contro…",
        "caption": "Standby Controller … · Standby Controller …",
        "activeNodeIds": [
          "SC1",
          "SC2"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Standby Controlle…",
          "Standby Controlle…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: KRaft를 사용하면 데이터 파티션 복제(Leader/Follower) 자체도 모두 Raft 알고리즘으로 바뀐다고 착각함 — 데이터 Plane의 토픽 파티션 복제는 여전히 기존의 고성능 `ISR` + `HW`/`Leader Epoch` 모델을 그대로 사용합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "B3"
        ],
        "stateChips": [
          "KRaft를 사용하면 데이터 파티션 복제(…"
        ]
      }
    ]
  },
  "kafka-consumer-group-offset-commit": {
    "title": "Consumer Group 병렬성 원리와 Offset Commit 전략(Auto vs Manual)",
    "subtitle": "파티션이 2개일 때 같은 그룹에 컨슈머가 3대 붙으면 2대만 파티션을 할당받고 1대는 Idle 상태가 되며, 커밋 오프셋은 GroupCoordinator의 __consumer_offsets에 저장됩니다.",
    "downloadHref": "/diagrams/drawio/kafka-consumer-group-offset-commit.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-consumer-group-offset-commit\" name=\"Consumer Group 병렬성 원리와 Offset Commit 전략(Auto vs Manual)\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C3\" value=\"Consumer 3 (Idle!)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"T\" value=\"Topic: orders · (Partitio…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C1\" value=\"Consumer 1\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C2\" value=\"Consumer 2\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CO\" value=\"GroupCoordinator · (__con…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"P0 전용\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T\" target=\"C1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"P1 전용\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"T\" target=\"C2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"OffsetCommit\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C1\" target=\"CO\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"OffsetCommit\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C2\" target=\"CO\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Consumer 3 (Id…",
        "caption": "Consumer 3 (Idle!) · Topic: orders · (Pa…",
        "activeNodeIds": [
          "C3",
          "T"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "Consumer 3 (Idle!)",
          "Topic: orders · (…"
        ]
      },
      {
        "label": "Consumer 1",
        "caption": "Consumer 1 · Consumer 2",
        "activeNodeIds": [
          "C1",
          "C2"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "Consumer 1",
          "Consumer 2"
        ]
      },
      {
        "label": "GroupCoordinat…",
        "caption": "GroupCoordinator · …",
        "activeNodeIds": [
          "CO"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "GroupCoordinator …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `auto.offset.reset=earliest`로 설정하면 컨슈머 재시작 시마다 무조건 처음(Offset 0)부터 다시 읽는다고 착각함 — 이미 커밋 기록이 있는 컨슈머 그룹을 과거로 돌리려면 `kafka-consumer-groups.sh --reset-offsets`나 `seek()`를 사용해야 합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "CO"
        ],
        "stateChips": [
          "`auto.offset.reset=earl…"
        ]
      }
    ]
  },
  "kafka-rebalancing-cooperative-sticky": {
    "title": "Rebalancing 메커니즘과 `CooperativeStickyAssignor` 점진적 파티션 할당",
    "subtitle": "CooperativeStickyAssignor는 이동이 필요한 P2만 반납받고 나머지 파티션(P0, P1, P3~P5)의 소비를 중단하지 않는 2단계 점진적 리밸런싱을 수행합니다.",
    "downloadHref": "/diagrams/drawio/kafka-rebalancing-cooperative-sticky.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-rebalancing-cooperative-sticky\" name=\"Rebalancing 메커니즘과 `CooperativeStickyAssignor` 점진적 파티션 할당\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"930\" pageHeight=\"220\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"C1\" value=\"Consumer 1 (P0, P1, P2)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C2\" value=\"Consumer 2 (P3, P4, P5)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"198\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C3\" value=\"Consumer 3 (신규 합류)\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"376\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"GC\" value=\"GroupCoordinator\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"554\" y=\"118\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"GC-\" value=\"GC-\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"732\" y=\"34\" width=\"148\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"JoinGroup\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C3\" target=\"GC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"P2만 Revoke 지시 (P0, …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GC-\" target=\"C1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"2차 JoinGroup (P2 해제…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C1\" target=\"GC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"SyncGroup -&gt; P2 할당 …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"GC-\" target=\"C3\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "JoinGroup",
        "caption": "Consumer 3 (신규 합류) → GroupCoordinator: JoinGroup",
        "activeNodeIds": [
          "C3",
          "GC"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "JoinGroup"
        ]
      },
      {
        "label": "P2만 Revoke 지시 …",
        "caption": "GC- → Consumer 1 (P0, P1, P2): P2만 Revoke 지시 (P0, P1 유지)",
        "activeNodeIds": [
          "GC-",
          "C1"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "P2만 Revoke 지시 (P0, P1 유…"
        ]
      },
      {
        "label": "2차 JoinGroup (…",
        "caption": "Consumer 1 (P0, P1, P2) → GroupCoordinator: 2차 JoinGroup (P2 해제됨)",
        "activeNodeIds": [
          "C1",
          "GC"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "2차 JoinGroup (P2 해제됨)"
        ]
      },
      {
        "label": "SyncGroup -> P…",
        "caption": "GC- → Consumer 3 (신규 합류): SyncGroup -> P2 할당 완료",
        "activeNodeIds": [
          "GC-",
          "C3"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "SyncGroup -> P2 할당 완료"
        ]
      },
      {
        "label": "주의·함정",
        "caption": "`StickyAssignor`를 쓰면 무중단 점진적 리밸런싱이 된다고 오해함 — 무중단 점진적 리밸런싱은 반드시 **`CooperativeStickyAssignor`**(또는 Kafka 3.7+/4.0의 `group.protocol=consumer`)여야 합니다.",
        "activeNodeIds": [
          "GC-"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "GC-"
        ],
        "stateChips": [
          "`StickyAssignor`를 쓰면 무중…"
        ]
      }
    ]
  },
  "kafka-delivery-semantics-idempotence-eos": {
    "title": "전송 보장(At-most/At-least/EOS): Idempotent Producer와 Kafka Transactions",
    "subtitle": "TransactionCoordinator가 __transaction_state와 각 파티션의 Commit/Abort 마커를 조율하며, read_committed 컨슈머는 LSO(Last Stable Offset)까지만 안전하게 읽습니다.",
    "downloadHref": "/diagrams/drawio/kafka-delivery-semantics-idempotence-eos.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-delivery-semantics-idempotence-eos\" name=\"전송 보장(At-most/At-least/EOS): Idempotent Producer와 Kafka Transactions\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"P\" value=\"Transactional Producer · (t…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TP\" value=\"Output Partitions · (Msg + …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"OFF\" value=\"__consumer_offsets · (Offse…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TC\" value=\"TransactionCoordinator · (_…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C\" value=\"Consumer · (isolation.level…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. begin &amp; send\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P\" target=\"TP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"2. sendOffsetsToT…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P\" target=\"OFF\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"3. 2PC Prepare / …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"P\" target=\"TC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"4. offset &lt; LSO &amp;…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"TP\" target=\"C\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Transactional …",
        "caption": "Transactional Produ…",
        "activeNodeIds": [
          "P"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3"
        ],
        "stateChips": [
          "Transactional Pro…"
        ]
      },
      {
        "label": "Output Partiti…",
        "caption": "Output Partitions ·… · __consumer_offsets … · TransactionCoordina…",
        "activeNodeIds": [
          "TP",
          "OFF",
          "TC"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Output Partitions…",
          "__consumer_offset…",
          "TransactionCoordi…"
        ]
      },
      {
        "label": "Consumer · (is…",
        "caption": "Consumer · (isolati…",
        "activeNodeIds": [
          "C"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Consumer · (isola…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Kafka에서 `enable.idempotence=true` + Transactions를 켜면 외부 DB 저장까지 Exactly-Once가 보장된다고 말함 — 외부 DB/API 연동 시에는 **Kafka `At-least-once` + 컨슈머 멱등성(Unique Key / Processed Event Table)**이 표준 해법임을 명확히 답하세요.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "C"
        ],
        "stateChips": [
          "Kafka에서 `enable.idempot…"
        ]
      }
    ]
  },
  "kafka-retention-and-log-compaction": {
    "title": "Retention 정책과 Key 기반 Log Compaction 동작 원리",
    "subtitle": "Log Compaction은 각 Key의 가장 최신 오프셋만 새 세그먼트에 남기고 구버전은 제거하며, 남은 레코드의 기존 Offset 번호는 그대로 보존합니다.",
    "downloadHref": "/diagrams/drawio/kafka-retention-and-log-compaction.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-retention-and-log-compaction\" name=\"Retention 정책과 Key 기반 Log Compaction 동작 원리\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"B1\" value=\"Offset 0: K1=v1 · Offset …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"BEFORE\" value=\"BEFORE\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"A1\" value=\"Offset 1: K2=v1 · Offset …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"AFTER\" value=\"AFTER\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"LogCleaner 스레드 · …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"BEFORE\" target=\"AFTER\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Offset 0: K1=v…",
        "caption": "Offset 0: K1=v1 · O… · BEFORE · Offset 1: K2=v1 · O…",
        "activeNodeIds": [
          "B1",
          "BEFORE",
          "A1"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Offset 0: K1=v1 ·…",
          "BEFORE",
          "Offset 1: K2=v1 ·…"
        ]
      },
      {
        "label": "AFTER",
        "caption": "AFTER",
        "activeNodeIds": [
          "AFTER"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "AFTER"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `retention.bytes`가 토픽 전체의 최대 용량 상한이라고 착각함 — 클러스터 디스크 용량 산정 시 반드시 `retention.bytes × 파티션 수 × Replication Factor`로 계산하세요.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "A1"
        ],
        "stateChips": [
          "`retention.bytes`가 토픽 전…"
        ]
      }
    ]
  },
  "kafka-lag-monitoring-retry-dlq": {
    "title": "Consumer Lag 모니터링과 Retry Topic·DLQ 기반 Poison Pill 격리",
    "subtitle": "메인 컨슈머가 일시 실패는 지연 Retry 토픽으로, 영구 오류(Poison Pill)는 즉시 DLQ로 격리함으로써 메인 파티션의 Head-of-Line Blocking을 제거합니다.",
    "downloadHref": "/diagrams/drawio/kafka-lag-monitoring-retry-dlq.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-lag-monitoring-retry-dlq\" name=\"Consumer Lag 모니터링과 Retry Topic·DLQ 기반 Poison Pill 격리\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"800\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"M\" value=\"Main Topic · (orders)\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"C1\" value=\"Main Consumer\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"OK\" value=\"DB / API 반영 + Commit\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R1\" value=\"Retry Topic 1 · (orders.r…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DLQ\" value=\"DLQ Topic · (orders.dlq +…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R2\" value=\"Retry Topic 2 · (orders.r…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"590\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"M\" target=\"C1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"성공\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C1\" target=\"OK\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"일시 실패 · (원본 Offse…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C1\" target=\"R1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"재시도 실패\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"R1\" target=\"R2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"최종 실패\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"R2\" target=\"DLQ\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"역직렬화 불가 · (Poison…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"C1\" target=\"DLQ\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Main Topic · (…",
        "caption": "Main Topic · (order…",
        "activeNodeIds": [
          "M"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Main Topic · (ord…"
        ]
      },
      {
        "label": "Main Consumer",
        "caption": "Main Consumer",
        "activeNodeIds": [
          "C1"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e6"
        ],
        "stateChips": [
          "Main Consumer"
        ]
      },
      {
        "label": "DB / API 반영 + …",
        "caption": "DB / API 반영 + Commit · Retry Topic 1 · (or… · DLQ Topic · (orders…",
        "activeNodeIds": [
          "OK",
          "R1",
          "DLQ"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "DB / API 반영 + Com…",
          "Retry Topic 1 · (…",
          "DLQ Topic · (orde…"
        ]
      },
      {
        "label": "Retry Topic 2 …",
        "caption": "Retry Topic 2 · (or…",
        "activeNodeIds": [
          "R2"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Retry Topic 2 · (…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 순서 보장이 엄격한 토픽에 무조건 Non-blocking Retry Topic을 적용함 — 순서가 중요하면 엔티티 버전(`version` / `updatedAt`) 비교로 구버전을 무시하거나, 키 단위 보류 전략을 함께 설계해야 합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "DLQ"
        ],
        "stateChips": [
          "순서 보장이 엄격한 토픽에 무조건 Non-…"
        ]
      }
    ]
  },
  "kafka-outbox-cdc-interview-playbook": {
    "title": "Dual Write 해결(Transactional Outbox + CDC Debezium)과 End-to-End 정합성 설계",
    "subtitle": "Transactional Outbox + Debezium CDC로 Dual Write 문제를 제거하고, Kafka 브로커 내구성과 컨슈머 멱등 DB 처리를 결합한 End-to-End 무손실·중복방지 파이프라인입니다.",
    "downloadHref": "/diagrams/drawio/kafka-outbox-cdc-interview-playbook.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"kafka-outbox-cdc-interview-playbook\" name=\"Dual Write 해결(Transactional Outbox + CDC Debezium)과 End-to-End 정합성 설계\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"SVC\" value=\"Order Service\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"Primary DB · (WAL / Binlog)\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CDC\" value=\"Debezium CDC · (Kafka Conne…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"KF\" value=\"Kafka Cluster · (RF=3, min.…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CON\" value=\"Billing Consumer\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"BDB\" value=\"Billing DB\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"1. 단일 DB 트랜잭션 · (…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SVC\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"2. 트랜잭션 로그 스트리밍\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"DB\" target=\"CDC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"3. Produce (acks=…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CDC\" target=\"KF\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"4. Manual Commit\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"KF\" target=\"CON\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"5. Idempotent TX …\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CON\" target=\"BDB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Order Service",
        "caption": "Order Service",
        "activeNodeIds": [
          "SVC"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Order Service"
        ]
      },
      {
        "label": "Primary DB · (…",
        "caption": "Primary DB · (WAL /…",
        "activeNodeIds": [
          "DB"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Primary DB · (WAL…"
        ]
      },
      {
        "label": "Debezium CDC ·…",
        "caption": "Debezium CDC · (Kaf…",
        "activeNodeIds": [
          "CDC"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Debezium CDC · (K…"
        ]
      },
      {
        "label": "Kafka Cluster …",
        "caption": "Kafka Cluster · (RF…",
        "activeNodeIds": [
          "KF"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Kafka Cluster · (…"
        ]
      },
      {
        "label": "Billing Consum…",
        "caption": "Billing Consumer",
        "activeNodeIds": [
          "CON"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Billing Consumer"
        ]
      },
      {
        "label": "Billing DB",
        "caption": "Billing DB",
        "activeNodeIds": [
          "BDB"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Billing DB"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Spring `@Transactional` 안에서 `db.save()` 후 `kafkaTemplate.send().get()`을 호출하면 원자성이 보장된다고 생각함 — 서로 다른 두 자원은 `Transactional Outbox`로 단일 로컬 트랜잭션으로 합쳐야만 원자성이 성립합니다.",
        "activeNodeIds": [],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "BDB"
        ],
        "stateChips": [
          "Spring `@Transactional`…"
        ]
      }
    ]
  }
};
