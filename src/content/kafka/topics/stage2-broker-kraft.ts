import type { StudyTopicDetail } from "../../study-hub/types";

export const STAGE2_KAFKA_TOPICS: StudyTopicDetail[] = [
  {
    slug: "kafka-producer-batching-partitioner-acks",
    stageId: "stage2-broker-kraft",
    title: "Producer 내부 파이프라인: Serializer, Partitioner, RecordAccumulator와 Batch",
    subtitle:
      "호출 스레드(`send()`)와 백그라운드 `Sender` 스레드의 비동기 분리, 배치 누적 및 백프레셔 제어",
    updatedAt: "2026-12-28",
    estimatedMinutes: 13,
    summaryPoints: [
      {
        label: "2스레드 비동기 파이프라인",
        text: "애플리케이션 스레드가 `send()`를 호출하면 직렬화·파티셔닝 후 **`RecordAccumulator`** 버퍼에 적재하고 즉시 반환하며, 실제 네트워크 전송은 별도 **`Sender` 스레드**가 배치를 묶어 비동기 수행합니다.",
      },
      {
        label: "배치 효율의 양대 축",
        text: "**`batch.size`**(용량 상한)와 **`linger.ms`**(대기 시간 상한) 중 먼저 도달하는 조건으로 배치를 닫아 압축률과 네트워크 효율을 극대화합니다.",
      },
      {
        label: "메모리 고갈 백프레셔",
        text: "전송보다 적재가 빠르면 **`buffer.memory`**(`BufferPool`)가 가득 차 `send()` 호출이 최대 **`max.block.ms`** 동안 블로킹된 뒤 `TimeoutException`을 던집니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "producer-pipeline-and-accumulator",
        term: "`RecordAccumulator`와 `Sender` 스레드 비동기 아키텍처",
        englishTerm: "Producer Send Pipeline · RecordAccumulator & Sender Thread",
        oneLineDef:
          "`KafkaProducer.send()`는 파티션별 `Deque<ProducerBatch>`에 레코드를 모으고, 단일 백그라운드 `Sender` I/O 스레드가 브로커별 `InFlight` 요청으로 묶어 전송하는 구조입니다.",
        whyItExists:
          "레코드 1건마다 네트워크 왕복(RTT)과 압축을 수행하면 처리량이 급락하므로, 파티션 단위로 레코드를 모아 한 번의 요청(`ProduceRequest`)으로 쏘아야 합니다.",
        howItWorks: [
          "1단계 Interceptor & Serializer: `ProducerInterceptor` 후처리 후 Key/Value를 바이트 배열로 직렬화합니다.",
          "2단계 Partitioner 결정: 파티션 직접 지정 → Key 해싱(`murmur2`) → Key가 null이면 스티키 배치(`UniformStickyPartitioner` / Kafka 3.3+ `BuiltInPartitioner`) 순으로 대상 파티션을 고릅니다.",
          "3단계 RecordAccumulator 적재: 토픽-파티션별 큐(`ArrayDeque<ProducerBatch>`)의 마지막 배치에 레코드를 추가합니다. 공간이 부족하면 `BufferPool`(`buffer.memory`)에서 새 배치를 할당합니다.",
          "4단계 Sender 스레드 드레인: `Sender` 스레드가 `batch.size` 도달 또는 `linger.ms` 만료 배치를 꺼내 동일 Leader 브로커로 가는 배치들을 하나의 `ProduceRequest`로 묶어 전송합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "batch.size & linger.ms",
            role: "파티션별 배치 크기(기본 16KB)와 추가 대기 시간(기본 0ms→실무 5~20ms 권장)으로 처리량·지연 균형을 조절합니다.",
            example: "batch.size=65536 (64KB), linger.ms=10, compression.type=lz4",
          },
          {
            name: "buffer.memory & max.block.ms",
            role: "프로듀서 전체 버퍼 풀 크기(기본 32MB)와 버퍼 풀/메타데이터 대기 한도(기본 60초)입니다.",
            example: "buffer.memory=67108864, max.block.ms=5000",
          },
          {
            name: "delivery.timeout.ms",
            role: "`send()` 반환 후 `linger.ms` + 전송 + 재시도까지 포함한 전체 전달 제한 시간(기본 120초)입니다.",
            example: "delivery.timeout.ms >= linger.ms + request.timeout.ms",
          },
        ],
        mentalModel:
          "애플리케이션 스레드는 **물류 상차장(`RecordAccumulator`)의 파티션별 바구니**에 택배를 던져놓고 즉시 퇴근(`Future` 반환)하고, **전담 배송 트럭(`Sender` 스레드)**은 바구니가 차거나 출발 시각(`linger.ms`)이 되면 한 번에 묶어 브로커로 출발합니다.",
      },
      {
        id: "partitioner-and-in-flight",
        term: "Key 없는 메시지 파티셔닝 & `max.in.flight.requests`",
        englishTerm: "Sticky Partitioning & In-Flight Request Pipelining",
        oneLineDef:
          "Key가 null일 때 라운드로빈 대신 한 파티션에 배치를 채운 뒤 전환하는 Sticky 전략과, 응답 전 동시 전송 요청 수(`max.in.flight.requests.per.connection`) 제어가 핵심입니다.",
        whyItExists:
          "구형 `RoundRobinPartitioner`는 Key=null 레코드를 매번 다른 파티션에 흩뿌려 배치가 차지 않은 채 작은 요청이 쏟아지는 병목을 만들었습니다.",
        howItWorks: [
          "스티키 파티셔닝 (Sticky Partitioning): Key가 없을 때 현재 배치가 찰 때까지 같은 파티션에 몰아넣은 뒤 다음 파티션으로 전환해 배치 크기와 압축률을 크게 높입니다.",
          "브로커 부하 인지 전환 (KIP-794): Kafka 3.3+ 기본 파티셔너는 큐 적체량이 큰 느린 브로커의 파티션을 피해 더 여유 있는 파티션으로 가중치를 조절합니다.",
          "파이프라이닝과 순서 역전 위험: `max.in.flight.requests.per.connection > 1`(기본 5)일 때 1번 배치가 실패해 재시도하는 사이 2번 배치가 먼저 성공하면 파티션 내 순서가 뒤바뀔 수 있습니다.",
          "Idempotence와의 결합: `enable.idempotence=true`(Kafka 3.0+ 기본값)가 켜져 있으면 브로커가 시퀀스 번호를 검증하므로 `max.in.flight.requests.per.connection <= 5`까지 안전하게 순서와 파이프라이닝을 동시에 유지합니다.",
        ],
        comparison: {
          title: "파티셔너 및 전송 파이프라이닝 설정 비교",
          headers: ["전략 / 설정", "동작 방식", "장단점 및 주의점"],
          rows: [
            [
              "`Key` 지정 (`murmur2` 해시)",
              "동일 키를 항상 같은 파티션으로 매핑",
              "엔티티 순서 보장. 단, 특정 핫키(Hot Key) 집중 시 파티션 편향(Skew) 위험",
            ],
            [
              "`Key=null` + Sticky / Adaptive",
              "배치 단위로 한 파티션을 채운 뒤 파티션 교체",
              "배치 압축률·처리량 극대화. 대신 파티션 간 순서 무관한 로그·메트릭에 적합",
            ],
            [
              "`max.in.flight=5` + `idempotence=true`",
              "응답 전 최대 5개 배치 파이프라이닝 + 시퀀스 검증",
              "높은 처리량과 엄격한 순서·중복 방지를 동시에 달성 (`Kafka 3.x` 기본)",
            ],
          ],
        },
        mentalModel:
          "구형 라운드로빈이 트럭 10대에 상자를 1개씩 나눠 싣고 바로 출발하는 비효율이었다면, 스티키 파티셔닝은 **1번 트럭을 꽉 채워 보낸 뒤 2번 트럭을 채우는 방식**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "직렬화 & 파티션 선택",
        detail: "호출 스레드가 Key/Value를 직렬화하고 `Key` 유무에 따라 해시 또는 Sticky 방식으로 대상 파티션을 결정합니다.",
        tag: "Calling Thread",
      },
      {
        step: "Step 2",
        title: "`RecordAccumulator` 배치 적재",
        detail: "`BufferPool`에서 메모리를 할당받아 파티션별 `ProducerBatch`에 레코드를 채우고 압축합니다.",
        tag: "BufferPool",
      },
      {
        step: "Step 3",
        title: "`Sender` 스레드 배치 드레인",
        detail: "`batch.size` 또는 `linger.ms` 조건을 만족한 배치를 브로커별 `ProduceRequest`로 묶어 비동기 송신합니다.",
        tag: "Sender I/O",
      },
      {
        step: "Step 4",
        title: "ACK 처리 & 재시도",
        detail: "일시 오류(`NotLeaderOrFollower` 등)는 `delivery.timeout.ms` 내에서 재시도하고 성공 시 콜백/Future를 완료합니다.",
        tag: "Ack & Retry",
      },
    ],
    architectureMermaid: `flowchart LR
  APP["App Thread<br/>producer.send()"] --> SER["Serializer<br/>(Key/Value bytes)"]
  SER --> PART["Partitioner<br/>(Key Hash or Sticky)"]
  PART --> ACC["RecordAccumulator<br/>P0: [Batch][Batch]<br/>P1: [Batch]"]
  ACC -->|"batch.size or linger.ms"| SND["Sender Thread<br/>(NetworkClient)"]
  SND -->|"ProduceRequest"| BRK["Kafka Broker<br/>(Leader Partition)"]`,
    diagramCaption:
      "호출 스레드는 RecordAccumulator 적재까지만 담당하고, 백그라운드 Sender 스레드가 배치를 모아서 브로커와 비동기 I/O를 수행합니다.",
    decisionMatrix: [
      {
        scenario: "초당 수만 건의 로그/클릭스트림을 적재하는데 평균 배치 크기가 1KB 미만으로 작고 브로커 CPU가 높다.",
        choice: "`linger.ms=10~20`, `batch.size=65536`, `compression.type=lz4` 또는 `zstd` 적용",
        why: "약간의 대기 시간(`linger.ms`)을 허용해 배치를 크게 채우면 압축률과 요청당 레코드 수가 극적으로 올라갑니다.",
        pitfall: "`linger.ms=0` 기본값만 고집하면 트래픽이 분산될 때 건별 전송에 가까워져 압축 효과가 사라집니다.",
      },
      {
        scenario: "특정 이벤트(`VIP 고객` 또는 `공통 테넌트`) 키에 트래픽이 80% 몰려 1개 파티션만 Lag가 폭증한다.",
        choice: "핫키에 Salt/서브키를 붙여 분산하거나, 순서 경계가 허용되는 단위(예: `tenantId + sessionId`)로 키 세분화",
        why: "동일 키 해시는 단일 파티션에만 집중되므로 컨슈머를 늘려도 1개 스레드 이상 병렬 처리할 수 없습니다.",
        pitfall: "단순히 토픽 파티션 수만 늘려도 핫키 트래픽은 여전히 하나의 파티션으로만 쏠립니다.",
      },
      {
        scenario: "프로듀서 호출 API 서버의 `send()` 호출 자체가 수십 초씩 멈추다 `TimeoutException`으로 장애가 전파된다.",
        choice: "`max.block.ms`를 서비스 SLA에 맞게 단축(예: 2~5초)하고, `send().get()` 동기 블로킹 대신 비동기 콜백 + 로컬 폴백 적용",
        why: "`buffer.memory` 고갈이나 브로커 메타데이터 단절 시 `send()`가 `max.block.ms`(기본 60초) 동안 스레드를 붙잡기 때문입니다.",
        pitfall: "웹 요청 스레드에서 `producer.send(...).get()`을 무한 대기하면 카프카 장애가 WAS 스레드 풀 고갈로 직결됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf04-qa1",
        question: "Kafka Producer의 `send()`는 비동기라고 하는데, 트래픽이 몰릴 때 애플리케이션 스레드가 블로킹되는 경우가 있나요?",
        intent: "`RecordAccumulator`와 `buffer.memory` 고갈 시 `max.block.ms`에 의한 블로킹 메커니즘을 아는지 평가합니다.",
        modelAnswer:
          "네, 두 가지 경우에 블로킹될 수 있습니다. 첫째, 토픽 메타데이터를 최초 조회할 때 브로커 응답이 지연되는 경우입니다. 둘째, 브로커 전송 속도보다 애플리케이션의 `send()` 호출이 빨라 `RecordAccumulator`가 사용하는 `buffer.memory`가 가득 찼을 때입니다. 이때 `send()`는 버퍼 공간이 확보될 때까지 최대 `max.block.ms`(기본 60초) 동안 호출 스레드를 블로킹하며, 시간 초과 시 `TimeoutException`을 발생시킵니다.",
        followUp: "`batch.size`와 `linger.ms` 중 어떤 조건이 먼저 충족되면 Sender가 배치를 전송하나요?",
      },
      {
        id: "kf04-qa2",
        question: "Producer에서 `retries`를 켰을 때 메시지 순서가 뒤바뀔 수 있는 시나리오와 이를 막는 방법은 무엇인가요?",
        intent: "`max.in.flight.requests.per.connection`과 `enable.idempotence`의 관계를 정확히 이해하는지 확인합니다.",
        modelAnswer:
          "`max.in.flight.requests.per.connection`이 2 이상일 때 Batch 1과 Batch 2를 연속 전송했는데, Batch 1이 일시 오류로 실패하고 Batch 2가 먼저 브로커에 기록된 뒤 Batch 1이 재시도로 성공하면 파티션 내 순서가 역전됩니다. 과거에는 이 값을 `1`로 낮춰 성능을 희생해야 했으나, 현재는 `enable.idempotence=true`(Kafka 3.0+ 기본값)를 사용하면 브로커가 Producer ID와 Sequence Number를 추적해 순서가 어긋난 재시도 배치를 `OutOfOrderSequenceException`으로 제어하므로 최대 `5`개의 in-flight 요청을 유지한 채 순서를 보장할 수 있습니다.",
        followUp: "만약 `acks=0`이나 `acks=1`로 변경하면 `enable.idempotence=true` 설정은 어떻게 되나요?",
      },
    ],
    examTraps: [
      {
        trap: "`linger.ms=10`으로 설정하면 모든 메시지가 무조건 10ms를 기다린 후 전송된다고 오해함",
        reason: "`linger.ms`는 상한 시간일 뿐이며, 그 전에 `batch.size`가 가득 차면 기다리지 않고 즉시 전송됩니다.",
        fix: "`batch.size`(크기 조건) OR `linger.ms`(시간 조건) 중 먼저 도달하는 트리거로 동작함을 기억하세요.",
      },
      {
        trap: "전송 타임아웃 조정을 위해 `request.timeout.ms`만 늘리고 `delivery.timeout.ms`를 방치함",
        reason: "Kafka 2.1+부터 전체 전송·재시도 상한은 `delivery.timeout.ms`가 총괄하며, `linger.ms + request.timeout.ms`보다 작으면 예외가 발생합니다.",
        fix: "재시도 여유 시간을 늘릴 때는 반드시 `delivery.timeout.ms >= linger.ms + request.timeout.ms` 규칙을 맞추세요.",
      },
    ],
    studyChecklist: [
      "호출 스레드(`Serializer` → `Partitioner` → `RecordAccumulator`)와 `Sender` 스레드의 역할 분담을 설명할 수 있다.",
      "`batch.size`, `linger.ms`, `buffer.memory`, `max.block.ms`, `delivery.timeout.ms` 5개 파라미터의 관계를 안다.",
      "`Key=null`일 때 Sticky Partitioner가 왜 라운드로빈보다 배치 효율이 높은지 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Documentation — Producer Configs",
        url: "https://kafka.apache.org/documentation/#producerconfigs",
      },
      {
        label: "KIP-480: Sticky Partitioner for Kafka Producer",
        url: "https://cwiki.apache.org/confluence/display/KAFKA/KIP-480%3A+Sticky+Partitioner",
      },
    ],
  },
  {
    slug: "kafka-replication-isr-durability",
    stageId: "stage2-broker-kraft",
    title: "Leader/Follower 복제, ISR과 유실 방지 핵심 조합(`acks=all` + `min.insync.replicas`)",
    subtitle:
      "`High Watermark`, `ISR` 탈락·복귀 메커니즘, `Leader Epoch`와 무손실 내구성을 위한 4대 설정 조합",
    updatedAt: "2026-12-28",
    estimatedMinutes: 14,
    summaryPoints: [
      {
        label: "ISR과 High Watermark",
        text: "프로듀서·컨슈머 I/O는 오직 **Leader**가 담당하고, Follower들이 Leader를 Pull 복제하며 지연 없이 따라오는 복제본 집합이 **`ISR`(In-Sync Replicas)**입니다. 컨슈머는 모든 ISR에 복제 완료된 **`High Watermark(HW)`**까지만 읽을 수 있습니다.",
      },
      {
        label: "유실 방지의 황금 조합",
        text: "데이터 유실을 막으려면 **`Replication Factor >= 3`**, **`acks=all(-1)`**, **`min.insync.replicas=2`**, **`unclean.leader.election.enable=false`** 4가지가 반드시 함께 맞물려야 합니다.",
      },
      {
        label: "Leader Epoch 복구",
        text: "단순 `HW` 기반 복구 시 발생하던 로그 절단(Truncation) 유실·불일치 버그는 세대 번호를 기록하는 **`Leader Epoch`**(KIP-101) 도입으로 해결되었습니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "leader-follower-isr-hw",
        term: "`ISR` (In-Sync Replicas)과 `High Watermark` 동작 원리",
        englishTerm: "In-Sync Replicas & High Watermark (HW)",
        oneLineDef:
          "`ISR`은 Leader와 동기화 상태를 유지하는 복제본 그룹이며, `HW`는 모든 `ISR` 멤버가 복제를 마쳐 컨슈머에게 노출이 허용된 커밋 오프셋 경계입니다.",
        whyItExists:
          "느리거나 죽은 Follower까지 기다리면 전체 쓰기 지연이 무한정 길어지고, 반대로 복제 확인 없이 컨슈머에게 데이터를 노출하면 Leader 장애 시 유령 데이터(Phantom Read)가 발생합니다.",
        howItWorks: [
          "Follower Pull 복제: Follower는 컨슈머와 유사하게 Leader에게 `FetchRequest`를 보내 자신의 `LEO` 이후 레코드를 순차 복제합니다.",
          "ISR 유지 조건 (`replica.lag.time.max.ms`): Follower가 기본 30초(`replica.lag.time.max.ms`) 내에 Leader에게 Fetch 요청을 보내지 못하면 지연 복제본으로 간주해 `ISR`에서 추방(`Shrink`)합니다.",
          "HW 전진과 가시성: Leader는 모든 ISR의 `LEO` 중 최솟값으로 `HW`를 갱신하며, 컨슈머는 `offset < HW`인 커밋된 메시지만 읽을 수 있습니다.",
          "Leader Epoch 정합성 (KIP-101): 과거에는 Follower 재기동 시 낡은 `HW`만 보고 로그를 자르다(Truncation) 유실이나 Leader/Follower 불일치가 생겼으나, 현재는 `(Epoch, StartOffset)`을 교환해 정확한 분기점까지만 자릅니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "replica.lag.time.max.ms",
            role: "Follower가 Leader와 Fetch 통신 없이 버틸 수 있는 최대 시간(기본 30,000ms)으로 초과 시 ISR에서 제외됩니다.",
            example: "replica.lag.time.max.ms=30000",
          },
          {
            name: "unclean.leader.election.enable",
            role: "ISR이 모두 죽었을 때 비동기화된(Out-of-Sync) Follower를 Leader로 승격할지 여부입니다(기본 false).",
            example: "unclean.leader.election.enable=false (정합성 우선)",
          },
        ],
        mentalModel:
          "Leader는 **회의록을 쓰는 서기**, ISR은 **서기 말 속도를 놓치지 않고 받아 적는 부서기 팀**입니다. 모든 부서기가 받아 적은 줄 번호(`HW`)까지만 공식 회의록으로 배포하고, 너무 뒤처진 부서기(`replica.lag.time.max.ms` 초과)는 잠시 팀(`ISR`)에서 빼고 진행합니다.",
      },
      {
        id: "acks-and-min-isr",
        term: "`acks` 옵션과 `min.insync.replicas` 조합의 수학",
        englishTerm: "Producer `acks` & Broker `min.insync.replicas`",
        oneLineDef:
          "`acks`는 프로듀서가 성공으로 간주할 복제 확인 범위이고, `min.insync.replicas`는 `acks=all` 쓰기를 허용하기 위해 최소한 살아있어야 하는 ISR 개수입니다.",
        whyItExists:
          "프로듀서가 `acks=all`을 설정해도 브로커의 `ISR`이 1개(Leader 혼자)만 남은 상태라면 결국 Leader 단독 저장과 같아져 Leader 장애 시 데이터가 유실됩니다.",
        howItWorks: [
          "`acks=0`: 브로커 응답을 기다리지 않고 Fire-and-Forget. 최고 처리량이지만 네트워크/브로커 장애 시 무음 유실 발생.",
          "`acks=1`: Leader의 로컬 로그(Page Cache) 기록만 확인하고 ACK. Follower 복제 전 Leader가 죽으면 유실 발생.",
          "`acks=all` (`-1`): 현재 `ISR`에 속한 **모든** 복제본이 기록을 마칠 때까지 대기 후 ACK.",
          "`min.insync.replicas=2` 결합 (RF=3): ISR이 2개 이상이면 정상 쓰기(브로커 1대 장애까지 무중단 + 무손실). 만약 브로커 2대가 죽어 ISR이 1개만 남으면 `NotEnoughReplicasException`으로 쓰기를 거부해 **가용성 대신 무손실(Consistency)을 지킵니다**.",
        ],
        comparison: {
          title: "`RF=3` 환경에서 `acks` & `min.insync.replicas` 조합별 거동",
          headers: ["설정 조합", "정상 동작 & 장애 허용 범위", "리스크 / 트레이드오프"],
          rows: [
            [
              "`acks=1`",
              "Leader 1대만 기록하면 즉시 성공 응답",
              "Follower 복제 전 Leader 크래시 시 **커밋된 데이터 유실** 가능",
            ],
            [
              "`acks=all` + `min.isr=1`",
              "ISR이 1개여도 쓰기 계속 허용 (가용성 극대화)",
              "Follower 2대가 끊겨 Leader만 남았을 때 Leader 죽으면 유실 (`acks=1`과 동일 위험)",
            ],
            [
              "`acks=all` + `min.isr=2`",
              "**1대 장애까지 무중단 + 무손실** (최적 균형)",
              "2대 동시 장애 시(ISR=1) `NotEnoughReplicas`로 프로듀서 쓰기 거부",
            ],
            [
              "`acks=all` + `min.isr=3`",
              "3대 모두 동기화 필수",
              "브로커 **1대만 재시작/장애 나도 전체 쓰기 중단** (실무 비권장)",
            ],
          ],
        },
        mentalModel:
          "`acks=all`이 **참석자 전원 서명**이라면, `min.insync.replicas`는 **회의 성립 최소 정족수**입니다. 정족수(`min.isr=2`)를 안 걸면  혼자 남았을 때도 혼자 서명하고 통과시켜 버립니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "Leader 쓰기 (`acks=all` 요청)",
        detail: "프로듀서가 `acks=all`로 배치를 전송하면 Leader 브로커가 먼저 `min.insync.replicas` 충족 여부를 검사합니다.",
        tag: "Validation",
      },
      {
        step: "Step 2",
        title: "Follower 비동기 Pull 복제",
        detail: "ISR 내 Follower들이 Leader에게 `Fetch`를 요청해 동일 레코드를 자신의 `.log` 끝에 기록하고 다음 `Fetch` 때 새 `LEO`를 알립니다.",
        tag: "Replication",
      },
      {
        step: "Step 3",
        title: "HW 전진 & Producer ACK",
        detail: "모든 ISR의 `LEO`가 해당 오프셋을 넘기면 Leader가 `HW`를 전진시키고 프로듀서에게 최종 성공 응답을 보냅니다.",
        tag: "Commit (HW)",
      },
      {
        step: "Step 4",
        title: "컨슈머 읽기 허용",
        detail: "컨슈머는 갱신된 `HW` 이전까지의 레코드만 읽어 장애 전환 시에도 절대 롤백되지 않는 데이터만 소비합니다.",
        tag: "Visibility",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant P as Producer (acks=all)
  participant L as Leader Broker (ISR)
  participant F1 as Follower 1 (ISR)
  participant F2 as Follower 2 (ISR)
  participant C as Consumer
  P->>L: 1. Produce Batch (Offset 10)
  Note over L: min.insync.replicas(2) 확인 & LEO=11
  F1->>L: 2. Fetch (LEO=10) -> Write -> Next Fetch(LEO=11)
  F2->>L: 2. Fetch (LEO=10) -> Write -> Next Fetch(LEO=11)
  Note over L: 모든 ISR 복제 완료 -> HW=11 전진
  L-->>P: 3. ProduceResponse (ACK)
  C->>L: 4. Fetch -> Offset 10 반환 (offset < HW)`,
    diagramCaption:
      "acks=all 환경에서는 Follower들이 복제를 마쳐 High Watermark가 전진한 뒤에야 프로듀서 ACK와 컨슈머 읽기가 허용됩니다.",
    decisionMatrix: [
      {
        scenario: "결제·주문·정산 등 단 1건의 데이터 유실도 허용할 수 없는 핵심 비즈니스 토픽이다.",
        choice: "`RF=3`, `min.insync.replicas=2`, `acks=all`, `unclean.leader.election.enable=false` 고정",
        why: "브로커 1대 롤링 배포나 장애 시에도 무중단 서비스를 유지하면서 커밋된 데이터의 영구 손실을 원천 차단합니다.",
        pitfall: "클러스터에 브로커가 3대뿐인데 `min.insync.replicas=3`으로 두면 1대 패치마다 서비스 쓰기가 전부 멈춥니다.",
      },
      {
        scenario: "대규모 클릭 로그나 IoT 텔레메트리처럼 간헐적 소수 유실보다 초저지연·초고처리량이 더 중요하다.",
        choice: "`acks=1` (또는 극단적 경우 `acks=0`) + `RF=2` 검토",
        why: "Follower 복제 왕복 대기 없이 Leader 기록 즉시 ACK를 받아 레이턴시와 네트워크 비용을 줄입니다.",
        pitfall: "중요 상태 변경 이벤트까지 같은 토픽에 섞어 `acks=1`로 보내면 장애 시 데이터 정합성이 깨집니다.",
      },
      {
        scenario: "ISR이 모두 죽어 파티션이 Offline 상태가 되었고, 비즈니스상 데이터 유실보다 즉시 서비스 재개가 최우선이다.",
        choice: "원칙은 `unclean.leader.election.enable=false` 유지, 비상 시에만 수동 검증 후 일시 전환",
        why: "비동기 Follower를 Leader로 올리면 기존 커밋 데이터까지 덮어써지는 Split-brain형 손실이 발생합니다.",
        pitfall: "평상시 토픽 기본값으로 `unclean.leader.election.enable=true`를 켜두면 일시적 네트워크 단절에도 조용히 데이터가 사라집니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf05-qa1",
        question: "Producer에서 `acks=all`만 설정하면 데이터 유실이 절대 발생하지 않나요? 브로커 쪽에 반드시 같이 맞춰야 할 설정은 무엇인가요?",
        intent: "`acks=all`이 '전체 RF'가 아니라 '현재 살아있는 ISR'을 의미한다는 핵심 함정을 아는지 검증합니다.",
        modelAnswer:
          "아닙니다. `acks=all`은 토픽의 `Replication Factor` 전체가 아니라 **현재 `ISR`에 남아있는 모든 복제본**의 확인을 의미합니다. 만약 Follower 장애로 ISR이 Leader 1개만 남았다면 `acks=all`도 실질적으로 `acks=1`과 동일하게 동작해 Leader가 죽을 때 데이터가 유실됩니다. 따라서 브로커/토픽에 `min.insync.replicas=2`(RF=3 기준)와 `unclean.leader.election.enable=false`를 반드시 함께 설정해야 최소 2곳에 복제된 경우에만 쓰기를 허용하고 비동기 복제본의 리더 승격을 막을 수 있습니다.",
        followUp: "그렇다면 `RF=3, min.insync.replicas=2`인 상태에서 브로커 2대가 동시에 죽으면 Producer와 Consumer는 각각 어떻게 동작하나요?",
      },
      {
        id: "kf05-qa2",
        question: "Kafka에서 컨슈머가 Leader의 `LEO`(Log End Offset)까지 바로 읽지 않고 `HW`(High Watermark)까지만 읽게 제한하는 이유는 무엇인가요?",
        intent: "Dirty Read / Phantom Read 방지와 Leader 장애 전환 시 일관성 유지 원리를 설명하는지 봅니다.",
        modelAnswer:
          "Leader에만 쓰여 있고 아직 Follower에 복제되지 않은 레코드(`HW`와 `LEO` 사이)를 컨슈머가 먼저 읽어버린 상태에서 Leader가 장애로 교체되면, 새 Leader에는 해당 레코드가 존재하지 않습니다. 결국 존재하지 않는 이벤트를 컨슈머가 이미 처리해 버린 모순(유령 읽기)이 발생합니다. 따라서 모든 ISR에 복제되어 장애가 나도 보존이 확실한 `High Watermark`까지만 읽기를 허용해 일관성을 보장합니다.",
        followUp: "Follower가 잠시 느려졌다가 재기동할 때 `HW`만 가지고 로그를 자르면 어떤 버그가 발생할 수 있고 Kafka는 이를 어떻게 해결했나요?",
      },
    ],
    examTraps: [
      {
        trap: "`acks=all`이면 `Replication Factor`가 3일 때 항상 3개 브로커 모두의 응답을 기다린다고 생각함",
        reason: "`all`의 기준은 RF가 아니라 **현재 동적으로 변하는 ISR 목록**입니다.",
        fix: "ISR이 1개로 줄어드는 상황을 방어하려면 반드시 `min.insync.replicas >= 2`를 짝으로 설정하세요.",
      },
      {
        trap: "가용성과 무손실을 모두 얻으려고 `RF=3`, `min.insync.replicas=3`으로 설정함",
        reason: "브로커 1대만 롤링 재시작해도 ISR이 2개가 되어 모든 쓰기가 `NotEnoughReplicasException`으로 중단됩니다.",
        fix: "일반 프로덕션 표준은 `RF=3`, `min.insync.replicas=2`, `acks=all` (1대 장애 허용 + 무손실)입니다.",
      },
    ],
    studyChecklist: [
      "`Leader`, `Follower`, `ISR`, `LEO`, `HW`의 관계와 컨슈머 가시성 경계를 설명할 수 있다.",
      "`RF=3`, `acks=all`, `min.insync.replicas=2`, `unclean.leader.election.enable=false` 4대 조합의 이유를 말할 수 있다.",
      "Follower가 `ISR`에서 빠지는 조건(`replica.lag.time.max.ms`)과 `Leader Epoch`의 역할을 이해한다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Design — Replication",
        url: "https://kafka.apache.org/documentation/#replication",
      },
      {
        label: "KIP-101: Alter Replication Protocol to use Leader Epoch",
        url: "https://cwiki.apache.org/confluence/display/KAFKA/KIP-101+-+Alter+Replication+Protocol+to+use+Leader+Epoch+rather+than+High+Watermark+for+Truncation",
      },
    ],
  },
  {
    slug: "kafka-control-plane-zookeeper-to-kraft",
    stageId: "stage2-broker-kraft",
    title: "ZooKeeper에서 KRaft(Kafka Raft)로: Control Plane 메타데이터 아키텍처 진화",
    subtitle:
      "외부 `ZooKeeper` 의존성의 한계와 `KRaft` 내장 Raft 합의 · `__cluster_metadata` 이벤트 로그 전환",
    updatedAt: "2026-12-28",
    estimatedMinutes: 12,
    summaryPoints: [
      {
        label: "기존 ZooKeeper 한계",
        text: "브로커 메타데이터와 컨트롤러 선출을 외부 `ZooKeeper` 앙상블에 의존해 **이중 시스템 운영**, 컨트롤러 전환 시 **전체 메타데이터 재로딩(Cold Start)**, **파티션 확장 한계**가 발생했습니다.",
      },
      {
        label: "KRaft 내장 합의",
        text: "`KRaft`(KIP-500)는 Kafka 내부 Controller Quorum이 **Raft 합의**로 메타데이터를 **`__cluster_metadata`** 단일 토픽(Event Log)에 직접 복제해 외부 ZooKeeper를 완전히 제거했습니다(Kafka 4.0부터 완전 제거).",
      },
      {
        label: "밀리초 단위 Failover",
        text: "Standby Controller들이 메타데이터 로그를 메모리 캐시에 실시간 동기화하고 있어 Active Controller 장애 시 **수 초~수십 초가 걸리던 Failover가 밀리초 수준**으로 단축됩니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "zookeeper-era-bottlenecks",
        term: "ZooKeeper 기반 Control Plane의 3대 구조적 병목",
        englishTerm: "ZooKeeper-Based Controller Limitations",
        oneLineDef:
          "구형 아키텍처에서는 `ZooKeeper`가 클러스터 상태를 쥐고, 선출된 단일 Active Controller 브로커가 RPC(`LeaderAndIsr`, `UpdateMetadata`)로 전 브로커에 푸시했습니다.",
        whyItExists:
          "초기 Kafka는 분산 합의 엔진을 직접 구현하지 않고 성숙한 `ZooKeeper`에 리더 선출과 토픽·ACL·브로커 메타데이터 저장을 위임해 빠르게 발전할 수 있었습니다.",
        howItWorks: [
          "이중 운영 복잡도 (Dual Systems): Kafka와 별개로 ZooKeeper 앙상블(JVM, 보안, 모니터링, 업그레이드)을 별도 운영해야 했습니다.",
          "상태 불일치 (Split-State Risk): ZooKeeper Watch 알림 지연이나 네트워크 분할 시 ZooKeeper 상태, Active Controller 메모리, 각 브로커 상태가 서로 어긋나는 버그가 잦았습니다.",
          "컨트롤러 페일오버 지연: Active Controller 브로커가 죽으면 새 Controller가 ZooKeeper에서 전체 토픽·파티션 메타데이터를 처음부터 다시 읽어 들이느라(O(파티션 수)) 대규모 클러스터에서는 수십 초간 리더 선출이 마비되었습니다.",
          "파티션 수 상한: 파티션이 20만 개를 넘기 시작하면 ZooKeeper Watch와 컨트롤러 RPC 부하 때문에 클러스터 안정성이 급격히 떨어졌습니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "zookeeper.connect / zookeeper.session.timeout.ms",
            role: "구형 브로커가 외부 ZooKeeper 앙상블과 세션을 유지하는 설정. Kafka 4.0부터는 완전히 제거되었습니다.",
            example: "zookeeper.session.timeout.ms=18000 (레거시)",
          },
          {
            name: "process.roles / controller.quorum.voters (KRaft)",
            role: "KRaft 모드에서 노드의 역할(`broker`, `controller`)과 Raft 투표 참여자 목록을 지정합니다.",
            example: "process.roles=controller, controller.quorum.voters=1@c1:9093,2@c2:9093,3@c3:9093",
          },
        ],
        mentalModel:
          "ZooKeeper 시절은 **외부 시청 등기소(ZooKeeper)**에 모든 장부를 맡겨두고, 새로 뽑힌 시장(Active Controller)이 취임할 때마다 등기소 서류 수십만 장을 처음부터 다시 복사해 가느라 행정 마비가 오던 구조입니다.",
      },
      {
        id: "kraft-raft-quorum-architecture",
        term: "`KRaft` (Kafka Raft Metadata Mode) 내부 동작",
        englishTerm: "KRaft Quorum · __cluster_metadata & Snapshot",
        oneLineDef:
          "Kafka 노드 자체가 Raft 합의(`Controller Quorum`)를 수행해 클러스터 메타데이터 변경을 이벤트 로그(`__cluster_metadata`)로 브로커에 전파하는 아키텍처입니다.",
        whyItExists:
          "메타데이터도 결국 '순서 있는 변경 이벤트 스트림'이므로, Kafka가 가장 잘하는 **로그 복제 + 스냅샷** 모델로 통합해 수백만 파티션과 즉각적인 컨트롤러 페일오버를 달성합니다.",
        howItWorks: [
          "노드 역할 분리 (`process.roles`): 프로덕션에서는 **Controller 전용 노드(3/5대 홀수 쿼럼)**와 **Broker 전용 노드**를 분리(`controller`, `broker`)하며, 소규모/개발 환경에서만 `broker,controller` 겸용(Combined)을 씁니다.",
          "메타데이터 Pull 복제: ZooKeeper 시절의 Controller Push 대신, 모든 Broker와 Standby Controller가 Active Controller(Raft Leader)로부터 `__cluster_metadata` 토픽을 Pull(Fetch)해 인메모리 상태를 실시간 최신화합니다.",
          "초고속 Failover: Standby Controller들은 이미 메모리 메타데이터 캐시를 최신 상태로 웜업해 두고 있으므로 Leader 장애 시 재로딩 없이 즉시 Active로 승격합니다.",
          "메타데이터 스냅샷 (Snapshot): `__cluster_metadata` 로그가 무한정 커지지 않도록 주기적으로 현재 메타데이터 상태 스냅샷을 생성해 오래된 로그를 절단하고 기동 시간을 줄입니다.",
        ],
        comparison: {
          title: "ZooKeeper 모드 vs `KRaft` 모드 아키텍처 비교",
          headers: ["비교 항목", "ZooKeeper 모드 (레거시)", "KRaft 모드 (Kafka 3.3+ 프로덕션, 4.0+ 필수)"],
          rows: [
            [
              "메타데이터 저장소",
              "외부 ZooKeeper 앙상블 (ZNode 트리)",
              "Kafka 내부 `__cluster_metadata` Raft 로그 + 스냅샷",
            ],
            [
              "전파 방식",
              "Active Controller → Broker **Push RPC**",
              "Broker / Standby → Active Controller **Pull(Fetch)**",
            ],
            [
              "Controller Failover",
              "ZK 전체 재스캔 필요 (수 초~수십 초 소요)",
              "Standby 메모리 캐시 이미 동기화됨 (**밀리초 수준**)",
            ],
            [
              "확장성 & 배포",
              "수십만 파티션 한계 · 2개 분산 시스템 관리",
              "수백만 파티션 확장 가능 · **단일 Kafka 바이너리 배포**",
            ],
          ],
        },
        mentalModel:
          "`KRaft`는 **외부 등기소를 없애고 시장단(Controller Quorum)이 자체 원장(`__cluster_metadata`)을 실시간 공유**하는 구조입니다. 부시장(Standby Controller)이 이미 똑같은 최신 장부를 손에 쥐고 있어 시장이 바뀌어도 0.1초 만에 업무를 이어받습니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "Raft Quorum 선출",
        detail: "홀수(3 또는 5대) Controller 노드들이 Raft 투표로 단일 Active Controller(Quorum Leader)를 선출합니다.",
        tag: "Raft Vote",
      },
      {
        step: "Step 2",
        title: "메타데이터 이벤트 기록",
        detail: "토픽 생성·ISR 변경·브로커 등록이 발생하면 Active Controller가 `__cluster_metadata` 로그에 기록하고 쿼럼 과반수 복제를 받습니다.",
        tag: "__cluster_metadata",
      },
      {
        step: "Step 3",
        title: "Standby & Broker Pull 동기화",
        detail: "Standby Controller와 모든 데이터 Broker(Observer)가 메타데이터 변경 이벤트를 Pull해 로컬 인메모리 캐시에 반영합니다.",
        tag: "Pull Sync",
      },
      {
        step: "Step 4",
        title: "스냅샷 & 무중단 승격",
        detail: "주기적 스냅샷으로 로그를 컴팩션하며, Active 장애 시 Standby가 메모리 재구축 없이 즉시 리더를 인계받습니다.",
        tag: "Fast Failover",
      },
    ],
    architectureMermaid: `flowchart TB
  subgraph QUORUM["Controller Quorum (Raft, 홀수 3대)"]
    AC["Active Controller<br/>(Quorum Leader)<br/>__cluster_metadata"]
    SC1["Standby Controller 1<br/>(Voter · Warm Cache)"]
    SC2["Standby Controller 2<br/>(Voter · Warm Cache)"]
    AC <-->|"Raft AppendEntries / Quorum ACK"| SC1
    AC <-->|"Raft AppendEntries / Quorum ACK"| SC2
  end
  B1["Data Broker 1<br/>(Observer)"] -->|"Metadata Fetch (Pull)"| AC
  B2["Data Broker 2<br/>(Observer)"] -->|"Metadata Fetch (Pull)"| AC
  B3["Data Broker 3<br/>(Observer)"] -->|"Metadata Fetch (Pull)"| AC`,
    diagramCaption:
      "KRaft에서는 홀수 개의 Controller Quorum이 Raft로 __cluster_metadata를 합의하고, 데이터 브로커(Observer)들이 이를 Pull해 상태를 동기화합니다.",
    decisionMatrix: [
      {
        scenario: "신규 Kafka 3.x/4.x 프로덕션 클러스터를 구축한다.",
        choice: "`KRaft` 전용 모드 + `Controller` 노드(3/5대)와 `Broker` 노드 분리(`Isolated` 모드)",
        why: "Kafka 3.3+에서 KRaft가 프로덕션 정식(GA)이며 4.0에서는 ZooKeeper가 완전히 제거되었고, 역할 분리를 통해 데이터 I/O 부하가 Raft 하트비트를 방해하지 않습니다.",
        pitfall: "대규모 프로덕션에서 `Combined` 모드로 브로커 디스크/네트워크가 포화되면 Raft 리더 선출까지 흔들릴 수 있습니다.",
      },
      {
        scenario: "Controller Quorum 노드 수를 2대 또는 4대(짝수)로 구성하려 한다.",
        choice: "반드시 **3대 또는 5대(홀수)**로 구성 (`controller.quorum.voters`)",
        why: "Raft 과반수(`N/2 + 1`) 특성상 4대는 3대와 똑같이 1대 장애만 허용하므로 비용만 늘고 스플릿 투표 확률이 높아집니다.",
        pitfall: "2대 구성 시 1대만 죽어도 과반수(2/2)를 못 채워 클러스터 메타데이터 변경이 전면 정지됩니다.",
      },
      {
        scenario: "기존 ZooKeeper 기반 3.x 클러스터를 다운타임 없이 KRaft로 전환해야 한다.",
        choice: "KRaft 마이그레이션 브리지(`zookeeper.metadata.migration.enable=true`) 절차로 순차 롤링 전환",
        why: "KRaft 컨트롤러를 먼저 붙이고 메타데이터를 복사한 뒤 브로커를 롤링 재시작하면 서비스 중단 없이 전환할 수 있습니다.",
        pitfall: "4.0으로 바로 메이저 업그레이드를 시도하면 ZooKeeper 지원이 없어 마이그레이션 자체가 불가능합니다(3.7~3.9 경유 필수).",
      },
    ],
    interviewQAs: [
      {
        id: "kf06-qa1",
        question: "Kafka가 오랫동안 사용하던 ZooKeeper를 버리고 KRaft(KIP-500)로 아키텍처를 전환한 가장 큰 기술적 이유는 무엇인가요?",
        intent: "운영 단순화를 넘어 '메타데이터 재로딩 지연', 'Controller-ZK 상태 불일치', '파티션 확장성' 문제를 짚는지 평가합니다.",
        modelAnswer:
          "세 가지 핵심 이유가 있습니다. 첫째, ZooKeeper와 Kafka 두 분산 시스템을 함께 운영·보안·튜닝해야 하는 복잡도와 둘 사이의 메타데이터 상태 불일치 문제를 없애기 위함입니다. 둘째, 기존에는 Active Controller 장애 시 새 Controller가 ZooKeeper에서 모든 파티션 정보를 다시 읽어 들이느라 대규모 클러스터에서 수십 초의 마비가 발생했으나, KRaft는 Standby Controller가 `__cluster_metadata` 로그를 메모리에 실시간 복제해 두어 밀리초 단위로 Failover됩니다. 셋째, 파티션 수가 수십만 개를 넘길 때 ZooKeeper Watch와 RPC 병목을 극복해 수백만 파티션까지 확장하기 위함입니다.",
        followUp: "KRaft 프로덕션 환경에서 Broker와 Controller 노드를 분리(Isolated)하는 것과 한 프로세스에 합치는(Combined) 것의 차이는 무엇인가요?",
      },
      {
        id: "kf06-qa2",
        question: "KRaft의 메타데이터 토픽(`__cluster_metadata`)은 일반 토픽과 달리 어떻게 저장되고 무한 증가를 막나요?",
        intent: "Raft 합의 로그와 주기적 Snapshot 컴팩션 메커니즘 이해도를 확인합니다.",
        modelAnswer:
          "`__cluster_metadata`는 단일 파티션의 Raft 로그로 Controller Quorum에 복제되며, 일반 토픽과 달리 시간/용량으로 오래된 이벤트를 지우면 현재 토픽·ACL 정의 자체가 사라집니다. 따라서 KRaft는 주기적으로 현재 인메모리 메타데이터 전체 상태를 스냅샷(Snapshot) 파일로 저장한 뒤, 스냅샷에 포함된 시점 이전의 오래된 로그 세그먼트만 안전하게 삭제합니다. 덕분에 브로커 재기동 시에도 처음부터 로그를 다 재생하지 않고 최신 스냅샷 이후 델타만 읽어 빠르게 복구됩니다.",
        followUp: "Controller Quorum을 3대로 구성했을 때 몇 대의 Controller 장애까지 클러스터가 정상 동작할 수 있나요?",
      },
    ],
    examTraps: [
      {
        trap: "KRaft를 사용하면 데이터 파티션 복제(Leader/Follower) 자체도 모두 Raft 알고리즘으로 바뀐다고 착각함",
        reason: "KIP-500의 Raft는 **Control Plane 메타데이터(`__cluster_metadata`) 합의**에 적용됩니다.",
        fix: "데이터 Plane의 토픽 파티션 복제는 여전히 기존의 고성능 `ISR` + `HW`/`Leader Epoch` 모델을 그대로 사용합니다.",
      },
      {
        trap: "Controller Quorum을 짝수(예: 2대)로 구성해 고가용성을 얻으려 함",
        reason: "Raft 정족수(`Quorum = floor(N/2) + 1`)는 2대일 때 2대 모두 살아야 하므로 단일 노드보다 오히려 가용성이 낮아집니다.",
        fix: "Controller Quorum은 반드시 **3대(1대 장애 허용)** 또는 **5대(2대 장애 허용)** 홀수로 구성하세요.",
      },
    ],
    studyChecklist: [
      "ZooKeeper 기반 Controller 장애 복구가 느렸던 이유(Cold Load)와 KRaft가 이를 해결한 원리를 설명할 수 있다.",
      "`__cluster_metadata` 토픽과 스냅샷, Broker의 Pull 동기화 방식을 이해한다.",
      "KRaft의 Control Plane(Raft)과 Data Plane(ISR)의 역할 구분 및 홀수 Quorum 규칙을 안다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Documentation — KRaft Mode",
        url: "https://kafka.apache.org/documentation/#kraft",
      },
      {
        label: "KIP-500: Replace ZooKeeper with a Self-Managed Metadata Quorum",
        url: "https://cwiki.apache.org/confluence/display/KAFKA/KIP-500%3A+Replace+ZooKeeper+with+a+Self-Managed+Metadata+Quorum",
      },
    ],
  },
];
