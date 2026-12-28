import type { StudyTopicDetail } from "../../study-hub/types";

export const STAGE4_KAFKA_TOPICS: StudyTopicDetail[] = [
  {
    slug: "kafka-retention-and-log-compaction",
    stageId: "stage4-operations-patterns",
    title: "Retention 정책과 Key 기반 Log Compaction 동작 원리",
    subtitle:
      "`delete` 정책(시간/용량 기반 세그먼트 삭제) vs `compact` 정책(최신 Key 스냅샷 유지, Tombstone, `Cleaner` 스레드)",
    updatedAt: "2026-12-28",
    estimatedMinutes: 13,
    summaryPoints: [
      {
        label: "`delete` 정책의 단위",
        text: "`cleanup.policy=delete`는 레코드 개별 삭제가 아니라 **닫힌(Closed) 세그먼트 파일 단위**로 `retention.ms`(기본 7일) 또는 `retention.bytes` 초과 시 OS `unlink`로 삭제합니다.",
      },
      {
        label: "`Log Compaction` 원리",
        text: "`cleanup.policy=compact`는 시간과 무관하게 **동일 `Key`의 가장 최신 레코드만 남기고 이전 값을 제거**해, 토픽을 영구적인 Key-Value 상태 스냅샷 저장소(`__consumer_offsets` 등)로 만듭니다.",
      },
      {
        label: "Tombstone과 삭제 유예",
        text: "Compacted 토픽에서 특정 Key를 영구 삭제하려면 Value가 `null`인 **Tombstone** 레코드를 발행하며, 컨슈머가 삭제 사실을 읽을 수 있도록 **`delete.retention.ms`**(기본 24시간) 동안 유지된 뒤 제거됩니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "time-and-size-retention",
        term: "시간·용량 기반 `Retention` (`cleanup.policy=delete`)",
        englishTerm: "Time & Size-Based Log Retention",
        oneLineDef:
          "닫힌 세그먼트의 최대 타임스탬프가 `retention.ms`를 넘거나 파티션 총 용량이 `retention.bytes`를 넘으면 가장 오래된 세그먼트부터 통째로 삭제합니다.",
        whyItExists:
          "디스크는 유한하므로 무한히 쌓이는 이벤트 스트림의 용량을 예측 가능하게 제한해야 하며, 세그먼트 단위 삭제여야 디스크 단편화와 쓰기 I/O 간섭이 없습니다.",
        howItWorks: [
          "가장 큰 타임스탬프 기준: 세그먼트 삭제 여부는 세그먼트 내 **가장 최신(마지막) 레코드 타임스탬프**와 `retention.ms`를 비교해 결정하므로, 1초 전까지 쓰인 세그먼트가 조기 삭제되지 않습니다.",
          "Active Segment 보호: 현재 쓰기가 진행 중인 `Active Segment`는 보존 기간이 지났더라도 절대 삭제되지 않습니다(먼저 롤링된 뒤에야 삭제 후보가 됨).",
          "복합 조건 (OR 조건): `retention.ms`와 `retention.bytes`를 둘 다 설정하면 어느 한 조건이라도 먼저 초과될 때 오래된 세그먼트가 삭제됩니다. 단, `retention.bytes`는 **토픽 전체가 아니라 파티션당(Per-Partition)** 상한입니다.",
          "Tiered Storage (KIP-405): Kafka 3.6+에서는 로컬 디스크 보존(`local.retention.ms`)은 짧게 두고 오래된 세그먼트를 S3/GCS 객체 스토리지로 오프로딩해(`remote.log.storage`) 장기 보관 비용을 획기적으로 줄입니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "retention.ms / retention.bytes",
            role: "세그먼트 보존 시간(기본 7일 = 604800000ms)과 파티션당 최대 바이트(`-1` 무제한).",
            example: "retention.ms=259200000 (3일), retention.bytes=10737418240 (파티션당 10GB)",
          },
          {
            name: "log.retention.check.interval.ms",
            role: "브로커가 만료된 세그먼트를 스캔해 삭제 마킹하는 주기(기본 5분)입니다.",
            example: "log.retention.check.interval.ms=300000",
          },
        ],
        mentalModel:
          "`delete` 정책은 **일일 매출 전표 바인더(`Segment`)**를 7일 치만 보관함에 두고, 8일째가 되면 바인더의 첫 장이 아니라 **7일이 지난 바인더 통째로** 파쇄하는 방식입니다.",
      },
      {
        id: "log-compaction-internals",
        term: "`Log Compaction` (`Clean/Tail` vs `Dirty/Head`)과 `Tombstone`",
        englishTerm: "Key-Based Log Compaction & Tombstones",
        oneLineDef:
          "백그라운드 `LogCleaner` 스레드가 세그먼트의 `Dirty` 영역을 스캔해 각 Key의 마지막 오프셋만 남긴 새 세그먼트로 재작성(Compaction)하는 원리입니다.",
        whyItExists:
          "회원 프로필 변경, 상품 가격, `__consumer_offsets`처럼 전체 변경 이력보다 **엔티티별 최신 상태**를 신규 컨슈머가 처음부터 복원(Bootstrap)해야 하는 경우 시간 기반 삭제를 쓰면 오래된 활성 키가 사라져 상태가 유실됩니다.",
        howItWorks: [
          "Tail(Clean) vs Head(Dirty) 분할: 파티션 로그는 이미 압축 완료된 `Clean` 영역과 새로 추가된 `Dirty` 영역(그리고 Compaction 제외 대상인 `Active Segment`)으로 나뉩니다.",
          "`min.cleanable.dirty.ratio` 트리거: 전체 로그 대비 Dirty 비율이 기본 `0.5`(50%)를 넘으면 `LogCleaner`가 깨어나 Dirty 영역의 Key 해시→최신 Offset 맵을 메모리에 구축한 뒤, 구버전 Key를 걸러내 새 세그먼트로 교체합니다.",
          "오프셋 불변성: 중복 Key 레코드가 제거되더라도 살아남은 레코드의 **기존 `Offset` 번호는 재번호 매기기 없이 그대로 유지**됩니다(오프셋 번호에 빈칸이 생김).",
          "Tombstone (`Value = null`): Key를 삭제하려면 `value=null` 레코드를 보냅니다. Compaction이 일어난 후에도 다운스트림 컨슈머가 삭제 이벤트를 놓치지 않도록 **`delete.retention.ms`**(기본 24시간) 동안 Tombstone을 유지했다가 다음 Compaction에서 최종 제거합니다.",
        ],
        comparison: {
          title: "`cleanup.policy` 옵션별 특성 비교",
          headers: ["정책 (`cleanup.policy`)", "보존 기준 & 삭제 방식", "대표 유스케이스"],
          rows: [
            [
              "`delete` (기본값)",
              "시간(`retention.ms`) / 용량(`retention.bytes`) 초과 시 세그먼트 통째 삭제",
              "클릭 로그, 주문 이벤트 스트림, 감사 로그",
            ],
            [
              "`compact`",
              "Key별 **최신 1건** 영구 유지 (Active Segment 제외, Null Key 불가)",
              "`__consumer_offsets`, CDC 테이블 스냅샷, Kafka Streams State Changelog",
            ],
            [
              "`compact,delete`",
              "이전 버전은 Key 압축하되, 전체 보존 기한 지난 오래된 Key도 결국 삭제",
              "일정 기간(예: 90일) 이내 활성 유저 최신 상태만 유지하고 싶을 때",
            ],
          ],
        },
        mentalModel:
          "`Log Compaction`은 **수백 번 수정된 주소록 노트를 정리해 사람(`Key`)별로 가장 최근 전화번호(`Latest Value`) 1줄씩만 깔끔히 다시 옮겨 적는 작업**입니다. 이사 간 사람(`Tombstone`)은 '연락처 삭제됨' 스티커를 하루(`delete.retention.ms`) 붙여뒀다가 떼어냅니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "Dirty 영역 누적",
        detail: "프로듀서가 동일 Key(`user:101`)에 대해 v1, v2, v3 이벤트를 순차 기록하면 Dirty 영역이 자랍니다.",
        tag: "Dirty Head",
      },
      {
        step: "Step 2",
        title: "Dirty Ratio & Lag 조건 충족",
        detail: "`min.cleanable.dirty.ratio`(기본 0.5)와 `min.compaction.lag.ms` 조건이 맞으면 `LogCleaner` 스레드가 실행됩니다.",
        tag: "Cleaner Trigger",
      },
      {
        step: "Step 3",
        title: "최신 Key 필터링 & 세그먼트 교체",
        detail: "Active Segment를 제외한 닫힌 세그먼트들에서 `user:101`의 v1·v2를 버리고 v3만 남긴 새 세그먼트로 원자적 교체합니다.",
        tag: "Compaction",
      },
      {
        step: "Step 4",
        title: "Tombstone 유예 후 완전 삭제",
        detail: "`value=null` Tombstone이 기록되면 `delete.retention.ms` 경과 후 후속 Compaction 시 완전히 소멸됩니다.",
        tag: "Tombstone",
      },
    ],
    architectureMermaid: `flowchart LR
  subgraph BEFORE["Compaction 전 (Closed Segments)"]
    B1["Offset 0: K1=v1<br/>Offset 1: K2=v1<br/>Offset 2: K1=v2<br/>Offset 3: K3=null(Tombstone)<br/>Offset 4: K1=v3"]
  end
  BEFORE -->|"LogCleaner 스레드<br/>(Key별 최신 오프셋 유지)"| AFTER
  subgraph AFTER["Compaction 후 (Clean Segment)"]
    A1["Offset 1: K2=v1<br/>Offset 3: K3=null (유예 기간 유지)<br/>Offset 4: K1=v3<br/>(기존 Offset 번호 유지!)"]
  end`,
    diagramCaption:
      "Log Compaction은 각 Key의 가장 최신 오프셋만 새 세그먼트에 남기고 구버전은 제거하며, 남은 레코드의 기존 Offset 번호는 그대로 보존합니다.",
    decisionMatrix: [
      {
        scenario: "마이크로서비스 B가 시작될 때 서비스 A의 전체 상품 메타데이터(100만 건) 최신 상태를 Kafka에서 재구축(Bootstrap)해야 한다.",
        choice: "상품 토픽을 `cleanup.policy=compact`로 생성하고 `productId`를 `Key`로 발행",
        why: "시간이 1년 지나도 각 상품의 최신 상태가 토픽에 영구히 남아 있어 신규 컨슈머가 `earliest`로 읽으면 전체 최신 상태를 복원합니다.",
        pitfall: "`delete` 정책(7일)을 쓰면 지난 7일간 수정되지 않은 90만 개 상품 정보가 영구 증발해 상태 복원이 불완전해집니다.",
      },
      {
        scenario: "파티션 10개인 토픽의 전체 보관 용량을 100GB로 제한하려고 `retention.bytes=107374182400`(100GB)을 설정했다.",
        choice: "파티션당 크기이므로 **전체 목표 용량 / 파티션 수** = `10GB`로 설정해야 함",
        why: "`retention.bytes`는 토픽 전체가 아니라 **파티션 1개당 상한**이기 때문에 100GB를 주면 최대 `100GB × 10 = 1TB`까지 디스크를 씁니다.",
        pitfall: "파티션당 적용된다는 점을 놓쳐 브로커 디스크 100% 장애(Disk Full)를 겪는 실수가 매우 흔합니다.",
      },
      {
        scenario: "Compaction 토픽을 사용 중인데 `Key=null`인 레코드가 실수로 유입되었다.",
        choice: "프로듀서/브로커 검증으로 `Key` 필수 강제 (Compaction 토픽은 null Key 시 브로커가 예외 반환)",
        why: "브로커의 `LogValidator`는 `compact` 정책 토픽에 `Key=null` 레코드가 들어오면 `InvalidRecordException`으로 거부합니다.",
        pitfall: "초기에는 `delete` 토픽이었다가 운영 중 `compact`로 변경할 경우 기존 세그먼트 내 `Key=null` 레코드 때문에 `LogCleaner`가 멈출 수 있습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf10-qa1",
        question: "`retention.ms`가 1시간으로 아주 짧게 설정된 토픽인데도 1시간 지난 메시지가 계속 남아있다면 어떤 원인들을 의심해야 하나요?",
        intent: "Active Segment 보호 규칙, 세그먼트 롤링 조건, `log.retention.check.interval.ms` 3가지를 정확히 짚는지 확인합니다.",
        modelAnswer:
          "크게 세 가지 원인입니다. 첫째, 가장 흔한 이유로 해당 메시지가 아직 닫히지 않은 **`Active Segment`**에 들어있기 때문입니다. `segment.bytes`(1GB)나 `segment.ms`에 도달해 세그먼트가 롤링(Close)되지 않으면 절대 삭제되지 않습니다. 둘째, 같은 세그먼트 안에 1시간 이내의 최신 레코드가 하나라도 섞여 있으면 세그먼트의 최대 타임스탬프 기준으로 판단하므로 삭제되지 않습니다. 셋째, 브로커의 삭제 검사 주기인 `log.retention.check.interval.ms`(기본 5분)가 아직 도래하지 않았을 수 있습니다.",
        followUp: "만약 `cleanup.policy=compact` 토픽에서 최근 10분 이내의 변경 이력도 컨슈머가 꼭 다 읽게 하려면 어떤 설정을 줘야 하나요?",
      },
      {
        id: "kf10-qa2",
        question: "Log Compaction에서 삭제(Tombstone) 레코드를 왜 즉시 지우지 않고 `delete.retention.ms` 동안 유지하나요?",
        intent: "분산 컨슈머의 비동기 소비 지연 시 삭제 이벤트 누락 방지(Eventual Consistency) 원리를 묻습니다.",
        modelAnswer:
          "컨슈머가 오프라인이거나 Lag 때문에 뒤처져 있는 상태에서 프로듀서가 `Key=K, Value=null` Tombstone을 발행하자마자 Compaction으로 Tombstone까지 지워버리면, 뒤늦게 복구된 컨슈머는 `K`가 삭제되었다는 사실 자체를 영영 알 수 없게 됩니다(컨슈머 로컬 DB에 유령 데이터 잔존). 따라서 `delete.retention.ms`(기본 24시간) 동안 Tombstone 마커를 로그에 남겨 컨슈머가 삭제 이벤트를 충분히 소비할 시간적 여유를 보장한 뒤 제거합니다.",
        followUp: "`Log Compaction`이 수행된 뒤 살아남은 레코드들의 `Offset` 번호는 0부터 다시 매겨지나요?",
      },
    ],
    examTraps: [
      {
        trap: "`retention.bytes`가 토픽 전체의 최대 용량 상한이라고 착각함",
        reason: "`retention.bytes`와 `segment.bytes`는 모두 **파티션 1개 기준**입니다.",
        fix: "클러스터 디스크 용량 산정 시 반드시 `retention.bytes × 파티션 수 × Replication Factor`로 계산하세요.",
      },
      {
        trap: "Compaction 토픽에서는 모든 레코드가 항상 Key당 1건만 존재한다고 믿음",
        reason: "Compaction은 `Active Segment`를 건드리지 않으며 `min.cleanable.dirty.ratio`와 `min.compaction.lag.ms` 조건이 충족될 때 비동기 실행됩니다.",
        fix: "실시간으로 읽는 컨슈머는 동일 Key의 구버전+신버전을 순차로 받을 수 있으므로 최신 값으로 덮어쓰는 멱등적 처리가 필요합니다.",
      },
    ],
    studyChecklist: [
      "`retention.ms`/`retention.bytes`가 파티션당 Closed Segment의 최대 타임스탬프 기준으로 동작함을 안다.",
      "Log Compaction의 Clean/Dirty 영역, `min.cleanable.dirty.ratio`, 오프셋 번호 보존 규칙을 설명할 수 있다.",
      "Tombstone(`value=null`)과 `delete.retention.ms`가 존재하는 이유를 말할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Design — Log Compaction",
        url: "https://kafka.apache.org/documentation/#compaction",
      },
      {
        label: "Apache Kafka Documentation — Topic-Level Configs",
        url: "https://kafka.apache.org/documentation/#topicconfigs",
      },
    ],
  },
  {
    slug: "kafka-lag-monitoring-retry-dlq",
    stageId: "stage4-operations-patterns",
    title: "실무 운영: Consumer Lag 모니터링, Retry Topic과 DLQ(Poison Pill 격리)",
    subtitle:
      "`LEO - Committed Offset` Lag 진단, Blocking Retry의 파티션 마비 위험과 Non-blocking Retry Topic + DLQ 아키텍처",
    updatedAt: "2026-12-28",
    estimatedMinutes: 14,
    summaryPoints: [
      {
        label: "Consumer Lag 정의 & 진단",
        text: "**`Consumer Lag = Partition LEO - Consumer Group Committed Offset`**이며, 단순 총합보다 **파티션별 편차(Hot Key Skew)**와 **Lag 증가 기울기(Velocity)**를 함께 봐야 장애 원인을 정확히 짚습니다.",
      },
      {
        label: "Poison Pill과 Blocking 한계",
        text: "파싱 불가나 영구 비즈니스 오류 레코드(**Poison Pill**)를 파티션 제자리에서 무한 재시도(`Blocking Retry`)하면 **해당 파티션 전체 소비가 멈춰** Lag가 폭증합니다.",
      },
      {
        label: "Non-blocking Retry & DLQ",
        text: "일시 장애는 지수 백오프 전용 토픽(`retry-5s` → `retry-1m`)으로 우회하고, 최종 실패 건은 **`DLQ`(Dead Letter Queue)**로 격리해 메인 파티션 오프셋을 전진시켜야 합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "consumer-lag-diagnostics",
        term: "`Consumer Lag` 지표 해석과 4대 병목 진단",
        englishTerm: "Consumer Lag Monitoring & Bottleneck Triage",
        oneLineDef:
          "브로커에 가장 최근 적재된 오프셋(`LEO` 또는 `read_committed` 시 `LSO`)과 컨슈머 그룹이 커밋한 오프셋의 차이로 소비 지연 정도를 나타냅니다.",
        whyItExists:
          "Kafka는 데이터를 보관하므로 컨슈머가 느려져도 즉시 에러가 나지 않습니다. Lag 모니터링 없이는 데이터 신선도 저하와 디스크 보존 만료(`retention.ms`)로 인한 조용한 데이터 유실을 감지할 수 없습니다.",
        howItWorks: [
          "Offset Lag vs Time Lag: 건수(`Offset Lag`)만 보면 초당 10만 건 토픽의 Lag 1만은 0.1초 지연이지만, 초당 1건 토픽의 Lag 1만은 3시간 지연입니다. 따라서 **Time Lag(지연 시간)**을 함께 모니터링해야 합니다.",
          "파티션 스큐 (Partition Skew): 전체 10개 파티션 중 1개만 Lag가 치솟는다면 핫키(`Hot Key`) 편중, 특정 컨슈머 인스턴스의 GC/스레드 블로킹, 또는 Poison Pill에 의한 루프 정지를 의심합니다.",
          "전 파티션 동반 상승: 모든 파티션 Lag가 함께 오르면 다운스트림 DB 락·커넥션 풀 고갈, 컨슈머 CPU 부족, 또는 반복되는 리밸런스 스톰이 원인입니다.",
          "주의할 지표: `records-lag-max` 같은 클라이언트 메트릭은 컨슈머 자체가 죽거나 `poll()`이 멈추면 보고가 끊기므로, 브로커/외부 Exporter(`kafka-exporter`, `Burrow`) 기준으로 **커밋 오프셋 정체 여부**를 함께 알람해야 합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "records-lag-max (Consumer MBean)",
            role: "컨슈머가 인지하는 할당 파티션 중 최대 Lag. 컨슈머 프로세스 다운 시 메트릭 자체가 사라집니다.",
            example: "kafka.consumer:type=consumer-fetch-manager-metrics,name=records-lag-max",
          },
          {
            name: "UnderReplicatedPartitions (Broker MBean)",
            role: "브로커 복제 지연/장애의 핵심 지표. 0이 아니면 ISR 이탈이나 디스크/네트워크 병목이 진행 중입니다.",
            example: "0 유지가 정상 — >0 지속 시 즉시 장애 알람",
          },
        ],
        mentalModel:
          "Consumer Lag는 **공장 컨베이어 벨트(`LEO`)와 포장 작업자(`Committed Offset`) 사이에 쌓인 상자 수**입니다. 상자 수(`Offset Lag`)만 보지 말고 벨트 속도를 반영한 **대기 시간(`Time Lag`)**과 **특정 라인만 막혔는지(`Partition Skew`)**를 봐야 원인을 맞힙니다.",
      },
      {
        id: "poison-pill-retry-dlq",
        term: "`Poison Pill` 격리: Blocking Retry vs Non-blocking Retry Topic + `DLQ`",
        englishTerm: "Poison Pill Handling · Non-Blocking Retry & Dead Letter Queue",
        oneLineDef:
          "영구 오류 메시지(Poison Pill)가 동일 파티션의 정상 후속 메시지를 가로막지 않도록 재시도 전용 토픽과 `DLQ`로 우회·격리하는 에러 핸들링 패턴입니다.",
        whyItExists:
          "파티션 내 오프셋은 순차 커밋되므로, Offset 100이 역직렬화 오류나 NullPointerException으로 영원히 실패하면 Offset 101..10000도 커밋되지 못한 채 무한 재소비됩니다.",
        howItWorks: [
          "역직렬화 Poison Pill 방어 (`ErrorHandlingDeserializer`): JSON/Avro 포맷이 깨진 메시지는 비즈니스 핸들러에 도달하기 전 `Deserializer` 단계에서 무한 크래시를 일으키므로, 예외를 래핑해 곧바로 DLQ로 보낼 수 있어야 합니다.",
          "Blocking (In-Place) Retry: 같은 파티션 스레드에서 짧은 2~3회 재시도(예: 100ms, 500ms)만 수행합니다. **엄격한 Key 순서 보장이 필수인 경우**에만 제한적으로 씁니다.",
          "Non-blocking Retry Topic 체인: 일시적 외부 API 5xx나 DB 타임아웃이면 원본 오프셋은 커밋하고 `orders.retry-10s` → `orders.retry-1m` 토픽으로 전달해 지연 소비(Consumer `pause()`/`Thread.sleep` 기반 스케줄링) 후 재처리합니다.",
          "DLQ 격리와 재처리: 최대 재시도 횟수를 넘긴 영구 실패 건은 `orders.dlq` 토픽에 **원본 Key/Value + 실패 원인 StackTrace/Exception Header + 원본 Topic/Partition/Offset 메타데이터**를 담아 적재하고, 운영자가 원인 수정 후 DLQ를 Replay합니다.",
        ],
        comparison: {
          title: "에러 재시도 아키텍처 트레이드오프",
          headers: ["방식", "파티션 순서 보장", "장점 및 주의점"],
          rows: [
            [
              "Blocking Retry (제자리 재시도)",
              "**엄격히 보장**",
              "구현 단순, 순서 유지. 단, 재시도 중 해당 파티션 **전체 소비 중단(Head-of-Line Blocking)**",
            ],
            [
              "Non-blocking Retry Topic + DLQ",
              "키 순서 **깨질 수 있음** (우회 중 후속 건 선처리)",
              "**메인 스트림 무중단 고가용성**. 순서 무관하거나 버전/타임스탬프 비교 가능 시 표준",
            ],
            [
              "Stateful Pause (키 단위 우회/보류)",
              "키 단위 순서 + 타 키 무중단",
              "구현 복잡도 높음(외부 상태 DB에 보류 이벤트 저장 후 선행 건 복구 시 재개)",
            ],
          ],
        },
        mentalModel:
          "고속도로 1차선에 타이어 터진 고장 차(**Poison Pill**)가 섰을 때, 견인할 때까지 뒤 차를 전부 세워두는 게 `Blocking Retry`이고, 고장 차를 **갓길(`Retry Topic`)로 빼서 점검한 뒤 정비소(`DLQ`)로 보내고 본선 차로를 열어두는 것**이 `Non-blocking Retry + DLQ`입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "메인 소비 & 인메모리 숏 리트라이",
        detail: "메인 컨슈머가 메시지를 처리하고 일시 네트워크 튐은 짧은 로컬 재시도(1~2회)로 즉시 흡수합니다.",
        tag: "Main Consumer",
      },
      {
        step: "Step 2",
        title: "Non-blocking Retry 토픽 우회",
        detail: "일시 장애가 지속되면 메인 오프셋을 커밋해 막힘을 풀고 `retry-5s` → `retry-1m` 토픽으로 지수 백오프 발행합니다.",
        tag: "Retry Topic",
      },
      {
        step: "Step 3",
        title: "DLQ 격리 (원인 헤더 첨부)",
        detail: "역직렬화 오류(Poison Pill)나 최대 재시도 초과는 실패 사유·오프셋 헤더와 함께 `*.dlq` 토픽에 격리합니다.",
        tag: "DLQ Isolation",
      },
      {
        step: "Step 4",
        title: "모니터링 & DLQ Replay",
        detail: "Lag 임계치 및 DLQ 인입 알람을 받고 버그 패치/데이터 보정 후 DLQ 메시지를 원본 토픽이나 전담 컨슈머로 재처리합니다.",
        tag: "Observability",
      },
    ],
    architectureMermaid: `flowchart LR
  M["Main Topic<br/>(orders)"] --> C1["Main Consumer"]
  C1 -->|"성공"| OK["DB / API 반영 + Commit"]
  C1 -->|"일시 실패<br/>(원본 Offset 커밋)"| R1["Retry Topic 1<br/>(orders.retry-10s)"]
  R1 -->|"재시도 실패"| R2["Retry Topic 2<br/>(orders.retry-1m)"]
  R2 -->|"최종 실패"| DLQ["DLQ Topic<br/>(orders.dlq + 에러 헤더)"]
  C1 -->|"역직렬화 불가<br/>(Poison Pill 즉시 우회)"| DLQ`,
    diagramCaption:
      "메인 컨슈머가 일시 실패는 지연 Retry 토픽으로, 영구 오류(Poison Pill)는 즉시 DLQ로 격리함으로써 메인 파티션의 Head-of-Line Blocking을 제거합니다.",
    decisionMatrix: [
      {
        scenario: "결제 승인 후 상태 전이(`CREATED → PAID → REFUNDED`)처럼 동일 Key의 엄격한 순서 역전이 절대 안 되는 토픽이다.",
        choice: "단순 Non-blocking Retry 대신 **짧은 Blocking Retry + DLQ 격리(또는 키별 보류 상태 체크/버전 비교)** 채택",
        why: "`CREATED`가 Retry 토픽으로 빠진 사이 `PAID`가 메인 토픽에서 먼저 처리되면 상태가 역전되기 때문입니다.",
        pitfall: "순서 민감 도메인에 무조건 Non-blocking Retry를 붙였다가 취소 이벤트가 결제 이벤트보다 먼저 반영되는 장애를 냅니다.",
      },
      {
        scenario: "프로듀서가 잘못된 JSON 스키마 메시지를 1건 보냈더니 컨슈머가 매 1초마다 예외를 내며 재시작/재소비 루프에 빠졌다.",
        choice: "`ErrorHandlingDeserializer` 적용 + 역직렬화 예외는 재시도 없이 즉시 `DLQ`로 라우팅",
        why: "포맷이 깨진 메시지는 100만 번 재시도해도 성공할 수 없는 영구 오류(Poison Pill)이기 때문입니다.",
        pitfall: "기본 `StringDeserializer`/`JsonDeserializer` 예외를 처리하지 않고 던지면 컨슈머가 무한 크래시 루프를 돕니다.",
      },
      {
        scenario: "운영 알람 설계 시 컨슈머 MBean의 `records-lag-max`만 모니터링하고 있다.",
        choice: "브로커/Exporter(`kafka-exporter` 등) 기반 외부 Lag 메트릭 + `Time Lag` + `DLQ 메시지 유입량` 알람 추가",
        why: "컨슈머 프로세스 자체가 다운되면 클라이언트 MBean 지표도 끊겨 장애 중 오히려 알람이 안 울릴 수 있습니다.",
        pitfall: "단순 Offset 개수 기준 정적 임계치만 쓰면 트래픽이 10배 큰 피크 타임에 오탐 알람이 쏟아집니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf11-qa1",
        question: "Kafka에서 'Poison Pill'이 무엇이며, 이를 방치했을 때 왜 파티션 전체가 마비되나요? 어떻게 해결하나요?",
        intent: "파티션의 순차 오프셋 커밋 구조와 Head-of-Line Blocking 현상, 그리고 Non-blocking Retry/DLQ 해법을 이해하는지 묻습니다.",
        modelAnswer:
          "Poison Pill은 역직렬화 오류나 비즈니스 검증 실패 등으로 컨슈머가 절대 정상 처리할 수 없는 불량 메시지를 말합니다. Kafka 컨슈머는 파티션 오프셋을 순차적으로 커밋하기 때문에, 이 메시지에서 예외가 발생해 오프셋 커밋을 못 하고 계속 제자리 재시도(`Blocking Retry`)나 크래시-재기동을 반복하면 뒤따르는 정상 메시지들까지 모두 소비가 막히는 Head-of-Line Blocking이 발생합니다. 이를 막으려면 `ErrorHandlingDeserializer`로 파싱 오류를 잡아내고, 일시 오류는 지수 백오프 전용 Retry 토픽으로, 영구 오류는 에러 헤더와 함께 DLQ 토픽으로 격리한 뒤 메인 오프셋을 커밋해 흐름을 이어가야 합니다.",
        followUp: "Non-blocking Retry Topic 패턴을 도입할 때 반드시 주의해야 하는 비즈니스적 부작용은 무엇인가요?",
      },
      {
        id: "kf11-qa2",
        question: "운영 중 특정 토픽의 Consumer Lag가 갑자기 급증하고 있습니다. 어떤 순서로 원인을 좁혀 나가겠습니까?",
        intent: "실무 트러블슈팅 체계(파티션 분포 확인 → 리밸런싱/컨슈머 헬스 → 다운스트림/Poison Pill 분리)를 평가합니다.",
        modelAnswer:
          "먼저 전체 파티션의 Lag 분포를 확인합니다. ① 특정 1~2개 파티션만 치솟는다면 핫키(Hot Key) 편중, 특정 컨슈머 파드의 스레드/GC 장애, 또는 Poison Pill 반복 실패를 의심하고 컨슈머 로그와 에러율을 봅니다. ② 모든 파티션이 동시에 오른다면 컨슈머 그룹이 리밸런스 스톰에 빠졌는지(`max.poll.interval.ms` 초과 로그 확인), 아니면 다운스트림 DB/외부 API 지연으로 처리량(`consume rate`) 자체가 떨어졌는지 비교합니다. ③ 반대로 컨슈머 처리 속도는 정상인데 Lag가 늘어난다면 프로듀서 인입량(`produce rate`) 급증이므로 파티션 여유 범위 내에서 컨슈머 스케일아웃이나 배치 처리 최적화를 진행합니다.",
        followUp: "컨슈머가 죽어서 리밸런싱 중이거나 `read_committed` 모드일 때 Lag 지표 해석 시 주의할 점은 무엇인가요?",
      },
    ],
    examTraps: [
      {
        trap: "순서 보장이 엄격한 토픽에 무조건 Non-blocking Retry Topic을 적용함",
        reason: "선행 이벤트가 Retry 토픽으로 1분 우회하는 동안 동일 Key의 후속 이벤트가 메인 토픽에서 먼저 처리되어 상태가 역전됩니다.",
        fix: "순서가 중요하면 엔티티 버전(`version` / `updatedAt`) 비교로 구버전을 무시하거나, 키 단위 보류 전략을 함께 설계해야 합니다.",
      },
      {
        trap: "DLQ 토픽에 원본 Payload만 덤프해 넣고 에러 원인이나 원본 메타데이터를 남기지 않음",
        reason: "며칠 뒤 DLQ를 재처리하려 할 때 왜 실패했는지, 어느 토픽·파티션에서 왔는지 추적이 불가능합니다.",
        fix: "DLQ 헤더에 `exception-message`, `stacktrace`, `original-topic`, `original-offset`, `timestamp`를 반드시 함께 기록하세요.",
      },
    ],
    studyChecklist: [
      "`Consumer Lag = LEO - Committed Offset` 계산식과 파티션 스큐 vs 전체 지연 진단법을 안다.",
      "Poison Pill에 의한 Head-of-Line Blocking 현상과 `ErrorHandlingDeserializer` + DLQ 격리 구조를 설명할 수 있다.",
      "Blocking Retry와 Non-blocking Retry Topic 패턴의 순서 보장 vs 가용성 트레이드오프를 구분할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Documentation — Monitoring Consumer & Broker Metrics",
        url: "https://kafka.apache.org/documentation/#monitoring",
      },
      {
        label: "Confluent / Spring Kafka Pattern — Dead Letter Queue & Non-Blocking Retries",
        url: "https://docs.spring.io/spring-kafka/reference/kafka/annotation-error-handling.html#retry-topic",
      },
    ],
  },
  {
    slug: "kafka-outbox-cdc-interview-playbook",
    stageId: "stage4-operations-patterns",
    title: "Dual Write 문제 해결(Outbox 패턴 + CDC Debezium) & Kafka 면접 총정리",
    subtitle:
      "DB 커밋과 Kafka 발행 간 원자성 붕괴(`Dual Write`)를 해결하는 `Transactional Outbox` + `CDC`, 그리고 시니어 면접 End-to-End 플레이북",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    summaryPoints: [
      {
        label: "Dual Write 문제",
        text: "하나의 비즈니스 요청 안에서 RDB `COMMIT`과 `kafkaProducer.send()`를 동시에 호출하면, **한쪽만 성공하고 다른 한쪽이 실패(부분 실패)**할 때 분산 데이터 정합성이 영구히 깨집니다.",
      },
      {
        label: "Transactional Outbox + CDC",
        text: "비즈니스 테이블과 **`outbox` 테이블을 동일 로컬 DB 트랜잭션으로 원자적 커밋**한 뒤, **CDC(`Debezium`)**가 DB 트랜잭션 로그(WAL/Binlog)를 읽어 Kafka로 발행하면 분산 2PC 없이 `At-least-once` 정합성을 달성합니다.",
      },
      {
        label: "End-to-End 정합성 완성",
        text: "`Outbox + CDC`가 발행 측 유실을 막고, `Idempotent/RF=3/min.isr=2` 브로커가 전송·저장을 지키며, **컨슈머 측 멱등성 테이블(`processed_events`)**이 중복 소비를 걸러내 비로소 실무적 Exactly-Once 효과가 완성됩니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "dual-write-and-outbox",
        term: "`Dual Write` 문제와 `Transactional Outbox` 패턴",
        englishTerm: "Dual Write Problem & Transactional Outbox Pattern",
        oneLineDef:
          "서로 다른 두 시스템(DB와 Kafka)에 직접 이중 쓰기하지 않고, 이벤트를 DB 내 `outbox` 테이블에 같은 로컬 ACID 트랜잭션으로 함께 저장하는 패턴입니다.",
        whyItExists:
          "DB 커밋 후 Kafka 전송이 실패하면 이벤트가 영구 유실되고, 반대로 Kafka 전송 후 DB 커밋이 롤백되면 존재하지 않는 주문의 유령 이벤트가 전파됩니다. 분산 XA 2PC는 성능 저하와 가용성 결합 때문에 MSA에 부적합합니다.",
        howItWorks: [
          "실패 시나리오 A (DB 커밋 후 Kafka 전송): 네트워크 타임아웃/파드 OOM 시 DB에는 주문이 있는데 Kafka 이벤트가 사라집니다.",
          "실패 시나리오 B (트랜잭션 내부에서 Kafka 전송 후 DB 커밋): Kafka 브로커로 이벤트가 날아간 뒤 DB 커밋 시 데드락·제약조건 위반으로 롤백되면 유령 이벤트가 발행됩니다.",
          "Transactional Outbox 해결: 주문 생성 로직에서 `INSERT INTO orders ...`와 `INSERT INTO outbox(event_id, aggregate_id, payload, ...)`를 **단일 DB 로컬 트랜잭션**으로 묶어 함께 커밋되거나 함께 롤백되게 만듭니다.",
          "Outbox 테이블 정리: 이미 발행 완료된 `outbox` 행은 테이블 비대화(Bloat)를 막기 위해 CDC 발행 직후 삭제(Tombstone 주의)하거나 파티션 테이블/배치로 주기적 청소합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "outbox_events (id, aggregate_type, aggregate_id, event_type, payload)",
            role: "로컬 DB 트랜잭션에 함께 기록하는 Outbox 테이블 핵심 스키마. `aggregate_id`는 Kafka 파티션 키로 활용됩니다.",
            example: "INSERT INTO outbox_events(id, aggregate_id, event_type, payload) VALUES (...)",
          },
          {
            name: "aggregate_id (Partition Key)",
            role: "동일 엔티티의 이벤트 순서를 보장하기 위해 Outbox 테이블에서 Kafka 메시지 Key로 매핑하는 컬럼입니다.",
            example: "aggregate_id = orderId",
          },
        ],
        mentalModel:
          "`Dual Write`는 오른손으로 장부(DB)에 적고 동시에 왼손으로 우체통(Kafka)에 편지를 넣다 한 손이 미끄러지는 위험이고, `Outbox`는 **장부(`orders`) 옆 칸(`outbox`)에 발송할 쪽지를 한꺼번에 써서 도장(로컬 DB 커밋)을 찍어두면 전담 배달부(`CDC`)가 안전하게 우체통으로 옮겨주는 구조**입니다.",
      },
      {
        id: "cdc-debezium-vs-polling",
        term: "Outbox Relay 방식 비교: `Polling Publisher` vs `Log-based CDC (Debezium)`",
        englishTerm: "Polling Publisher vs Log-Based CDC (WAL / Binlog)",
        oneLineDef:
          "`outbox` 테이블을 주기적으로 `SELECT` 폴링하는 대신, `Debezium`이 DB의 트랜잭션 로그(MySQL Binlog / PostgreSQL WAL)를 실시간 테일링해 Kafka로 발행하는 아키텍처입니다.",
        whyItExists:
          "Polling 방식은 폴링 주기에 따른 지연, 빈번한 `SELECT` 쿼리 부하, 다중 릴레이 인스턴스 시 동시성 락 경합 문제가 발생하기 때문입니다.",
        howItWorks: [
          "Polling Publisher: 별도 스케줄러가 `WHERE published = false ORDER BY id LIMIT 100`을 주기적으로 읽어 Kafka에 보낸 뒤 `published = true`로 업데이트합니다. 구현은 단순하지만 DB I/O 부하와 순서·락 관리 부담이 있습니다.",
          "Log-based CDC (`Debezium`): DB의 `WAL`(PostgreSQL) 또는 `Binlog`(MySQL)에 기록된 변경 스트림을 Kafka Connect가 비침투적으로 읽어 Kafka 토픽에 발행합니다. DB 커밋 순서 그대로 초저지연(수십 ms) 전파가 가능합니다.",
          "Outbox Event Router SMT: Debezium의 `ExtractNewRecordState` / `Outbox Event Router` 변환기를 쓰면 DB Row 전체 스키마 대신 깔끔한 도메인 이벤트 Payload와 `aggregate_id`를 Key로 지정한 목표 토픽(`orders.events`)으로 바로 라우팅합니다.",
          "컨슈머 측 멱등성 마무리: CDC는 최소 한 번(`At-least-once`) 전송을 보장하므로, Debezium 재시작 시 동일 WAL 위치를 다시 읽어 중복 발행할 수 있습니다. 따라서 컨슈머는 반드시 `event_id` Unique 제약 조건으로 중복을 걸러내야 합니다.",
        ],
        comparison: {
          title: "Outbox 이벤트 발행 전략 비교",
          headers: ["비교 항목", "Polling Publisher (배치 폴링)", "Log-based CDC (`Debezium`)"],
          rows: [
            [
              "전파 지연 (Latency)",
              "폴링 주기(예: 0.5~5초)만큼 지연",
              "**수십 ms 내외 준실시간** (WAL/Binlog 스트리밍)",
            ],
            [
              "DB 부하 & 침투성",
              "주기적 `SELECT` + `UPDATE` 쿼리로 DB 부하 유발",
              "트랜잭션 로그 순차 읽기만 수행 (**DB 쿼리 부하 최소**)",
            ],
            [
              "인프라 복잡도",
              "별도 Connect 클러스터 없이 앱/배치로 구현 가능",
              "Kafka Connect + Debezium + Connector 모니터링 필요",
            ],
          ],
        },
        mentalModel:
          "`Polling`이 1분마다 창고 문(`outbox` 테이블)을 열어 새 상자가 있는지 확인하는 방식이라면, `Debezium CDC`는 **창고 입구 CCTV(`WAL`/`Binlog`)를 보다가 상자가 기록되는 즉시 컨베이어에 실어 보내는 방식**입니다.",
      },
      {
        id: "interview-e2e-synthesis",
        term: "시니어 면접 총정리: End-to-End Kafka 데이터 정합성 체크리스트",
        englishTerm: "End-to-End Reliability Architecture Playbook",
        oneLineDef:
          "면접에서 '결제/주문 이벤트 파이프라인을 유실과 중복 없이 설계해 보라'는 질문에 답할 때 4개 구간을 관통하는 표준 아키텍처 프레임워크입니다.",
        whyItExists:
          "면접관은 특정 옵션 하나(`acks=all` 등)만 외웠는지보다 **DB → Producer → Broker → Consumer → Downstream DB** 전 구간에서 어디가 깨질 수 있고 어떻게 막는지 전체 그림을 요구합니다.",
        howItWorks: [
          "1. 발행 경계 (App DB → Kafka): `Dual Write` 차단을 위해 `Transactional Outbox` + `Debezium CDC`(또는 소규모 시 Polling)로 발행 유실을 제거합니다.",
          "2. 전송 & 브로커 내구성 (Producer → Broker): `enable.idempotence=true`, `acks=all`, `RF=3`, `min.insync.replicas=2`, `unclean.leader.election.enable=false`로 재시도 중복과 브로커 1대 장애 유실을 막습니다.",
          "3. 소비 & 리밸런싱 (Broker → Consumer): `CooperativeStickyAssignor` + `enable.auto.commit=false` + 처리 후 수동 커밋 + `Non-blocking Retry / DLQ`로 무중단·무유실 소비를 구현합니다.",
          "4. 최종 반영 멱등성 (Consumer → Target DB): CDC 재시작이나 리밸런싱 중복 소비에 대비해 타겟 DB에 `event_id` PK/Unique Index 기반 **Idempotent Consumer**를 적용해 E2E 정합성을 완성합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Debezium `Outbox Event Router` SMT",
            role: "Outbox 테이블 변경분을 도메인 토픽명·파티션 키(`aggregateid`)·Payload 구조로 자동 변환합니다.",
            example: "transforms.outbox.type=io.debezium.transforms.outbox.EventRouter",
          },
          {
            name: "processed_events (Unique Key)",
            role: "컨슈머가 타겟 DB 트랜잭션 안에서 `event_id`를 함께 INSERT해 중복 이벤트 재실행을 DB 제약조건으로 차단합니다.",
            example: "INSERT INTO processed_events(event_id) VALUES (?) ON CONFLICT DO NOTHING",
          },
        ],
        mentalModel:
          "신뢰성 파이프라인은 **4단 방수 릴레이**입니다: ① Outbox+CDC(출발 방수) → ② `acks=all`+`min.isr=2`(운송 방수) → ③ 수동 커밋+DLQ(하역 방수) → ④ 컨슈머 멱등키(중복 차단).",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "로컬 DB 트랜잭션 (`Outbox` 동시 저장)",
        detail: "서비스가 비즈니스 테이블(`orders`)과 `outbox_events` 테이블에 같은 ACID 트랜잭션으로 커밋합니다.",
        tag: "ACID Outbox",
      },
      {
        step: "Step 2",
        title: "`Debezium CDC` WAL/Binlog 캡처",
        detail: "Kafka Connect의 Debezium 커넥터가 DB 트랜잭션 로그를 읽어 Outbox 이벤트를 추출해 Kafka로 발행합니다.",
        tag: "CDC Relay",
      },
      {
        step: "Step 3",
        title: "브로커 복제 내구성 (`acks=all` + `min.isr=2`)",
        detail: "브로커가 ISR 복제 정족수를 확인해 이벤트를 안전히 커밋하고 컨슈머에게 노출합니다.",
        tag: "Broker Durability",
      },
      {
        step: "Step 4",
        title: "멱등 컨슈머 최종 반영",
        detail: "컨슈머가 `event_id` 중복 검사(`processed_events`)와 비즈니스 처리를 동일 DB 트랜잭션으로 묶은 뒤 오프셋을 커밋합니다.",
        tag: "Idempotent Sink",
      },
    ],
    architectureMermaid: `flowchart LR
  SVC["Order Service"] -->|"1. 단일 DB 트랜잭션<br/>(orders + outbox)"| DB[("Primary DB<br/>(WAL / Binlog)")]
  DB -->|"2. 트랜잭션 로그 스트리밍"| CDC["Debezium CDC<br/>(Kafka Connect)"]
  CDC -->|"3. Produce (acks=all)"| KF["Kafka Cluster<br/>(RF=3, min.isr=2)"]
  KF -->|"4. Manual Commit"| CON["Billing Consumer"]
  CON -->|"5. Idempotent TX<br/>(processed_events + 반영)"| BDB[("Billing DB")]`,
    diagramCaption:
      "Transactional Outbox + Debezium CDC로 Dual Write 문제를 제거하고, Kafka 브로커 내구성과 컨슈머 멱등 DB 처리를 결합한 End-to-End 무손실·중복방지 파이프라인입니다.",
    decisionMatrix: [
      {
        scenario: "결제 완료 시 DB 주문 상태를 `PAID`로 바꾸고 즉시 Kafka `payment.completed` 이벤트를 발행해야 한다.",
        choice: "`Transactional Outbox` 테이블 저장 + `Debezium CDC`(또는 트래픽이 적다면 `Polling Publisher`)",
        why: "DB 커밋과 Kafka 발행 사이 부분 실패(유실 또는 유령 이벤트)를 단일 로컬 트랜잭션으로 원천 제거합니다.",
        pitfall: "`@Transactional` 메서드 끝에서 `kafkaTemplate.send()`를 직접 호출하면 커밋 직전 예외·롤백 시 유령 이벤트가 발행됩니다.",
      },
      {
        scenario: "Outbox 패턴 초기 도입 시 Kafka Connect + Debezium 인프라 운영 부담이 너무 크고 초당 트래픽이 수십 건 수준이다.",
        choice: "1단계로 `Spring TransactionalEventListener(AFTER_COMMIT)` + `Polling Outbox` 배치(실패 시 재시도) 적용 후 트래픽 성장 시 CDC로 전환",
        why: "비동기 이벤트 발행 실패분을 `outbox` 테이블의 미발행 상태로 잡아 폴링 복구할 수 있으며, 추후 폴링기만 Debezium으로 교체하면 도메인 코드는 불변입니다.",
        pitfall: "`AFTER_COMMIT` 리스너만 믿고 `outbox` 테이블 저장 없이 발행하면 프로세스 크래시 시 이벤트가 영구 유실됩니다.",
      },
      {
        scenario: "CDC 커넥터가 재기동되면서 직전 수백 건의 Outbox 이벤트를 Kafka에 중복 발행했다.",
        choice: "CDC는 `At-least-once` 전제이므로 **모든 컨슈머가 `event_id` 기반 멱등 처리(`Unique Constraint`)를 구현**",
        why: "분산 환경에서 네트워크/커넥터 재시작 중복을 0으로 만드는 것보다 컨슈머를 멱등하게 만드는 것이 훨씬 견고하고 비용이 저렴합니다.",
        pitfall: "CDC가 중복 발행하지 않을 것이라 가정하고 컨슈머에 잔액 차감 같은 비멱등 연산을 그대로 구현하면 이중 출금 사고가 납니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf12-qa1",
        question: "DB에 데이터를 저장하고 Kafka로 이벤트를 발행할 때 발생하는 'Dual Write 문제'가 무엇이며, `@TransactionalEventListener(AFTER_COMMIT)`만으로 왜 해결되지 않나요?",
        intent: "부분 실패(Partial Failure)의 두 가지 방향과 Outbox + CDC가 필요한 결정적 이유를 설명하는지 평가합니다.",
        modelAnswer:
          "Dual Write 문제는 서로 다른 두 저장소(RDB와 Kafka)가 분산 트랜잭션을 공유하지 않아, 한쪽만 성공하고 다른 쪽이 실패할 때 정합성이 깨지는 현상입니다. DB 트랜잭션 안에서 Kafka로 먼저 보내면 DB 롤백 시 '유령 이벤트'가 발생하고, 반대로 `@TransactionalEventListener(AFTER_COMMIT)`으로 DB 커밋 후 Kafka에 보내더라도 전송 시점에 네트워크 장애나 브로커 다운, 파드 OOM이 발생하면 DB에는 반영됐는데 이벤트는 영구 유실됩니다. 따라서 이벤트 자체를 같은 DB 트랜잭션 내 `outbox` 테이블에 영속화해 원자성을 확보한 뒤, CDC(`Debezium`)나 폴링으로 안전하게 비동기 발행해야 합니다.",
        followUp: "Outbox 테이블에 데이터가 계속 쌓이지 않도록 삭제할 때 `Debezium` 환경에서는 어떤 방식을 쓰나요?",
      },
      {
        id: "kf12-qa2",
        question: "대규모 트래픽 환경에서 주문 → 결제 → 정산으로 이어지는 Kafka 파이프라인을 유실·중복 없이 운영하기 위해 전 구간에 어떤 설정과 패턴을 적용하시겠습니까?",
        intent: "Stage 1~4 전체 내용을 아우르는 시니어 아키텍처 설계 역량을 종합 검증합니다.",
        modelAnswer:
          "4단계로 방어선을 구축합니다. 첫째, 발행 구간은 `Transactional Outbox` + `Debezium CDC`로 Dual Write 유실을 막고, `orderId` 키 해싱으로 엔티티 순서를 지킵니다. 둘째, 프로듀서·브로커 구간은 `enable.idempotence=true`, `acks=all`, `RF=3`, `min.insync.replicas=2`, `unclean.leader.election.enable=false`를 적용해 재시도 중복과 브로커 1대 장애 유실을 차단합니다. 셋째, 컨슈머 구간은 `CooperativeStickyAssignor`로 리밸런싱 중단을 줄이고 `enable.auto.commit=false` 수동 커밋과 `Non-blocking Retry + DLQ`로 Poison Pill을 격리합니다. 넷째, Kafka 바깥의 결제·정산 DB 반영 시에는 `event_id` 유니크 제약 조건 기반의 멱등 컨슈머를 구현해 End-to-End 정합성을 완성합니다.",
        followUp: "만약 `outbox` 테이블에 데이터를 INSERT한 직후 같은 트랜잭션 안에서 바로 DELETE하면 Debezium이 이를 잡아낼 수 있을까요?",
      },
    ],
    examTraps: [
      {
        trap: "Spring `@Transactional` 안에서 `db.save()` 후 `kafkaTemplate.send().get()`을 호출하면 원자성이 보장된다고 생각함",
        reason: "`send().get()`이 성공해도 그 직후 메서드 종료 시 DB 커밋이 실패(데드락·타임아웃·제약위반)하면 Kafka 이벤트는 롤백할 수 없습니다.",
        fix: "서로 다른 두 자원은 `Transactional Outbox`로 단일 로컬 트랜잭션으로 합쳐야만 원자성이 성립합니다.",
      },
      {
        trap: "Outbox + Debezium CDC를 쓰면 End-to-End Exactly-Once가 자동으로 달성된다고 오해함",
        reason: "Debezium CDC와 컨슈머 모두 장애 재기동 시 동일 구간을 다시 읽을 수 있는 **`At-least-once`** 동작이 기본입니다.",
        fix: "반드시 다운스트림 컨슈머에서 `event_id` 중복 제거(Idempotency Key)를 구현해야 비로소 중복 없는 결과가 보장됩니다.",
      },
    ],
    studyChecklist: [
      "Dual Write의 두 가지 실패 방향(유실 vs 유령 이벤트)과 `AFTER_COMMIT`의 한계를 설명할 수 있다.",
      "`Transactional Outbox` + `Debezium CDC` vs `Polling Publisher`의 동작과 장단점을 비교할 수 있다.",
      "Outbox → Producer/Broker → Consumer → Idempotent DB Sink까지 End-to-End 4단계 설계를 막힘없이 그릴 수 있다.",
    ],
    officialDocs: [
      {
        label: "Debezium Documentation — Outbox Event Router SMT",
        url: "https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html",
      },
      {
        label: "Microservices.io — Pattern: Transactional Outbox",
        url: "https://microservices.io/patterns/data/transactional-outbox.html",
      },
      {
        label: "Apache Kafka Documentation — End-to-End Semantics & Operations",
        url: "https://kafka.apache.org/documentation/#semantics",
      },
    ],
  },
];
