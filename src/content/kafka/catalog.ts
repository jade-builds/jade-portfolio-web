import type { StudyStageMeta, StudyTopicCatalogItem } from "../study-hub/types";

export const KAFKA_STAGES: readonly StudyStageMeta[] = [
  {
    id: "stage1-fundamentals",
    order: 1,
    code: "Stage 1",
    title: "Fundamentals & Commit Log",
    koreanTitle: "기초와 분산 커밋 로그",
    focus: "데이터 모델 · 저장 원리",
    description:
      "전통적 메시지 큐와 분산 Append-only 커밋 로그의 차이, Topic·Partition·Offset과 디스크 Segment 물리 구조, 순차 I/O·OS Page Cache·Zero-copy 고성능 원리를 정리합니다.",
  },
  {
    id: "stage2-broker-kraft",
    order: 2,
    code: "Stage 2",
    title: "Producer, Replication & KRaft",
    koreanTitle: "프로듀서 · 복제 · 컨트롤 플레인",
    focus: "내구성 · 고가용성",
    description:
      "Producer 내부 배치 파이프라인(`RecordAccumulator`·`Sender`), Leader/Follower 복제와 `ISR` + `acks=all` + `min.insync.replicas` 내구성 조합, ZooKeeper에서 `KRaft`로의 Control Plane 진화를 다룹니다.",
  },
  {
    id: "stage3-consumer-eos",
    order: 3,
    code: "Stage 3",
    title: "Consumer, Rebalancing & EOS",
    koreanTitle: "컨슈머 · 리밸런싱 · 전송 보장",
    focus: "병렬성 · 정합성",
    description:
      "Consumer Group 병렬성 상한과 Offset Commit 전략, `CooperativeStickyAssignor` 무중단 리밸런싱, Idempotent Producer와 Kafka Transactions 기반 EOS 경계를 깊이 파고듭니다.",
  },
  {
    id: "stage4-operations-patterns",
    order: 4,
    code: "Stage 4",
    title: "Retention, Operations & Patterns",
    koreanTitle: "보존 · 실무 운영 · 면접 패턴",
    focus: "운영 · 아키텍처",
    description:
      "Retention과 Key 기반 Log Compaction, Consumer Lag 진단과 Retry Topic/DLQ 기반 Poison Pill 격리, Dual Write를 해결하는 Outbox + CDC Debezium 패턴까지 실무·면접 총정리로 마무리합니다.",
  },
];

export const KAFKA_CATALOG: readonly StudyTopicCatalogItem[] = [
  // Stage 1: Fundamentals & Commit Log (3 topics)
  {
    slug: "kafka-why-event-streaming-commit-log",
    stageId: "stage1-fundamentals",
    orderInStage: 1,
    code: "KF-01",
    title: "왜 Kafka인가? 전통적 메시지 큐 vs 분산 커밋 로그(Append-only Log)",
    summary:
      "Push 기반 일반 MQ와 Pull 기반 불변 커밋 로그의 아키텍처 차이, 다중 컨슈머 독립 소비와 오프셋 리셋 Replay 원리를 정리합니다.",
    status: "published",
    interviewLevel: "Core",
    estimatedMinutes: 12,
    keywords: ["Append-only Log", "Pull Model", "Replay", "Decoupling", "Smart Consumer"],
  },
  {
    slug: "kafka-topic-partition-offset-segment",
    stageId: "stage1-fundamentals",
    orderInStage: 2,
    code: "KF-02",
    title: "Topic, Partition, Offset과 디스크 Segment의 물리 구조",
    summary:
      "파티션 단위 순서 보장과 키 해싱, `.log`·`.index`·`.timeindex` 세그먼트 롤링 구조 및 `Sparse Index` 이진 탐색 메커니즘을 다룹니다.",
    status: "published",
    interviewLevel: "Core",
    estimatedMinutes: 13,
    keywords: ["Partition", "Offset", "Log Segment", "Sparse Index", "mmap"],
  },
  {
    slug: "kafka-high-throughput-pagecache-zerocopy",
    stageId: "stage1-fundamentals",
    orderInStage: 3,
    code: "KF-03",
    title: "Kafka 고성능의 비밀: 순차 디스크 I/O, OS Page Cache, Zero-copy(`sendfile`)",
    summary:
      "디스크 기반 스토리지가 인메모리 브로커급 처리량을 내는 순차 I/O, JVM 힙 최소화 + OS Page Cache 위임, `sendfile` DMA 전송과 TLS 제약을 분석합니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 13,
    keywords: ["Sequential I/O", "OS Page Cache", "Zero-copy", "sendfile", "TLS Caveat"],
  },

  // Stage 2: Producer, Replication & KRaft (3 topics)
  {
    slug: "kafka-producer-batching-partitioner-acks",
    stageId: "stage2-broker-kraft",
    orderInStage: 1,
    code: "KF-04",
    title: "Producer 내부 파이프라인: Serializer, Partitioner, RecordAccumulator와 Batch",
    summary:
      "호출 스레드와 `Sender` 스레드 비동기 분리, Sticky Partitioner, `batch.size`/`linger.ms`/`buffer.memory` 백프레셔, `max.in.flight` 순서 제어를 정리합니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 13,
    keywords: ["RecordAccumulator", "Sender Thread", "Sticky Partitioner", "linger.ms", "buffer.memory"],
  },
  {
    slug: "kafka-replication-isr-durability",
    stageId: "stage2-broker-kraft",
    orderInStage: 2,
    code: "KF-05",
    title: "Leader/Follower 복제, ISR과 유실 방지 핵심 조합(`acks=all` + `min.insync.replicas`)",
    summary:
      "`ISR` 동적 관리와 `High Watermark`, `Leader Epoch` 복구 원리, 그리고 무손실 내구성을 위한 `RF=3`·`acks=all`·`min.insync.replicas=2` 조합을 해부합니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 14,
    keywords: ["ISR", "High Watermark", "acks=all", "min.insync.replicas", "Leader Epoch"],
  },
  {
    slug: "kafka-control-plane-zookeeper-to-kraft",
    stageId: "stage2-broker-kraft",
    orderInStage: 3,
    code: "KF-06",
    title: "ZooKeeper에서 KRaft(Kafka Raft)로: Control Plane 메타데이터 아키텍처 진화",
    summary:
      "ZooKeeper 기반 컨트롤러의 Cold Failover·파티션 상한 병목을 해결한 `KRaft` Raft Quorum, `__cluster_metadata` 로그 및 스냅샷 구조를 정리합니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 12,
    keywords: ["KRaft", "KIP-500", "Controller Quorum", "__cluster_metadata", "Fast Failover"],
  },

  // Stage 3: Consumer, Rebalancing & EOS (3 topics)
  {
    slug: "kafka-consumer-group-offset-commit",
    stageId: "stage3-consumer-eos",
    orderInStage: 1,
    code: "KF-07",
    title: "Consumer Group 병렬성 원리와 Offset Commit 전략(Auto vs Manual)",
    summary:
      "파티션-컨슈머 1:1 배타 할당과 `__consumer_offsets` 관리, Auto Commit의 유실·중복 함정, `commitAsync` + 종료 시 `commitSync` 하이브리드 패턴을 정리합니다.",
    status: "published",
    interviewLevel: "Core",
    estimatedMinutes: 13,
    keywords: ["Consumer Group", "GroupCoordinator", "__consumer_offsets", "commitSync", "commitAsync"],
  },
  {
    slug: "kafka-rebalancing-cooperative-sticky",
    stageId: "stage3-consumer-eos",
    orderInStage: 2,
    code: "KF-08",
    title: "Rebalancing 메커니즘과 `CooperativeStickyAssignor` 무중단 점진적 할당",
    summary:
      "Eager Stop-The-World 한계를 극복한 2단계 `CooperativeStickyAssignor`, `Heartbeat` vs `max.poll.interval.ms` 분리 감시, Static Membership을 다룹니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 14,
    keywords: ["CooperativeStickyAssignor", "Rebalancing", "max.poll.interval.ms", "Static Membership", "KIP-429"],
  },
  {
    slug: "kafka-delivery-semantics-idempotence-eos",
    stageId: "stage3-consumer-eos",
    orderInStage: 3,
    code: "KF-09",
    title: "전송 보장(At-most/At-least/EOS): Idempotent Producer와 Kafka Transactions",
    summary:
      "`PID` + `Sequence Number` 멱등성 원리, `TransactionCoordinator` 2PC와 Zombie Fencing, `read_committed`와 `LSO`, 외부 DB와의 EOS 경계를 명확히 구분합니다.",
    status: "published",
    interviewLevel: "Staff",
    estimatedMinutes: 15,
    keywords: ["Idempotent Producer", "Kafka Transactions", "EOS", "read_committed", "LSO"],
  },

  // Stage 4: Retention, Operations & Patterns (3 topics)
  {
    slug: "kafka-retention-and-log-compaction",
    stageId: "stage4-operations-patterns",
    orderInStage: 1,
    code: "KF-10",
    title: "Retention 정책과 Key 기반 Log Compaction 동작 원리",
    summary:
      "Closed Segment 단위 `delete` 보존 규칙과 Key별 최신 스냅샷을 유지하는 `Log Compaction`, `LogCleaner` 동작 및 `Tombstone` 유예 원리를 정리합니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 13,
    keywords: ["Retention", "Log Compaction", "LogCleaner", "Tombstone", "delete.retention.ms"],
  },
  {
    slug: "kafka-lag-monitoring-retry-dlq",
    stageId: "stage4-operations-patterns",
    orderInStage: 2,
    code: "KF-11",
    title: "실무 운영: Consumer Lag 모니터링, Retry Topic과 DLQ(Poison Pill 격리)",
    summary:
      "Offset/Time Lag 및 파티션 스큐 진단법, Head-of-Line Blocking을 유발하는 Poison Pill 방어, Non-blocking Retry Topic 체인과 DLQ 재처리 아키텍처를 다룹니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 14,
    keywords: ["Consumer Lag", "Poison Pill", "Non-blocking Retry", "DLQ", "Head-of-Line Blocking"],
  },
  {
    slug: "kafka-outbox-cdc-interview-playbook",
    stageId: "stage4-operations-patterns",
    orderInStage: 3,
    code: "KF-12",
    title: "Dual Write 문제 해결(Outbox 패턴 + CDC Debezium) & Kafka 면접 총정리",
    summary:
      "DB 커밋과 Kafka 발행 간 부분 실패(`Dual Write`)를 해결하는 `Transactional Outbox` + `Debezium CDC`, 그리고 컨슈머 멱등성을 결합한 End-to-End 면접 총정리입니다.",
    status: "published",
    interviewLevel: "Staff",
    estimatedMinutes: 15,
    keywords: ["Dual Write", "Transactional Outbox", "CDC", "Debezium", "Idempotent Consumer"],
  },
];
