import type { CsStudyArticle } from "../cs-study/types";

export const kafkaMasterStudy: CsStudyArticle = {
  slug: "kafka",
  episodeNumber: "KAFKA · 14 Slides",
  stageLabel: "Kafka · Dual-Write to Event-Driven Architecture",
  title: "Apache Kafka 딥다이브: 분산 커밋 로그부터 Outbox/CDC 아키텍처까지",
  subtitle:
    "Pull 모델과 Append-only 디스크 세그먼트, OS Page Cache·Zero-copy DMA에서 시작해, Producer 배칭·ISR·KRaft, Cooperative Sticky 리밸런싱·EOS·DLQ, 그리고 Transactional Outbox + CDC까지 실무와 시스템 디자인 면접의 모든 맥락을 한 흐름으로 관통한다.",
  readingMinutes: 20,
  hook: "Kafka를 단순히 '메시지를 비동기로 던지는 큐'로 취급하면 운영에서 반드시 대가를 치릅니다. 왜 디스크를 쓰는데도 메모리 큐보다 빠른지, `acks=all`만 켜서는 왜 유실을 못 막는지, Consumer를 늘려도 왜 처리량이 안 오르는지, 그리고 DB와 Kafka에 동시에 쓰는 순간 왜 데이터 정합성이 깨지는지 — 모든 답은 커밋 로그와 분산 합의 메커니즘 안에 있습니다.",
  learningGoals: [
    "전통적 Push 기반 MQ와 달리 Pull·Stateless·Append-only 로그 구조가 어떻게 높은 처리량과 Offset 기반 완벽한 Replay를 동시에 달성하는지 설명할 수 있다.",
    "Topic·Partition 논리 뷰와 `.log`/`.index`/`.timeindex` 세그먼트 물리 뷰, OS Page Cache + `sendfile()` Zero-copy DMA 경로를 커널 관점에서 짚어낼 수 있다.",
    "Producer 배칭(`batch.size`, `linger.ms`, `RecordAccumulator`)과 `replication.factor=3`·`min.insync.replicas=2`·`acks=all` 골든 조합, 그리고 KRaft(`__cluster_metadata`)의 진화 배경을 설계에 적용할 수 있다.",
    "파티션 수 >= 컨슈머 수 병렬성 상한선, 수동 오프셋 커밋, Eager vs Cooperative Sticky 무중단 리밸런싱, EOS 3단계(멱등성·2PC·`read_committed`)를 구분해 장애를 예방할 수 있다.",
    "Log Compaction과 Tombstone, Non-blocking Retry/DLQ 파이프라인, Transactional Outbox + Debezium CDC 패턴으로 Dual Write 문제를 해결하고 4사분면 트레이드오프 매트릭스로 튜닝할 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/kafka-slides/slide-01.jpg",
    alt: "Broker Node, Commit Log, Partition Matrix, Producer Bus, Ingress Data Pipeline이 육각형 클러스터 토폴로지로 연결된 Apache Kafka 3.x KRaft 아키텍처 표지",
    caption:
      "SLIDE 01 · 분산 커밋 로그 & Zero-copy → Producer · ISR · KRaft → 리밸런싱 & EOS → Outbox/CDC & 아키텍처 매트릭스",
  },
  chapters: [
    {
      id: "ch1-log-storage-io",
      number: "01",
      title: "커밋 로그의 탄생과 OS 레벨 I/O 혁신",
      lead: "Kafka는 '메모리 위에서 메시지를 지워가는 큐'가 아니라 '디스크 끝에 불변 로그를 이어 붙이는 분산 저장소'입니다. 이 역발상이 어떻게 디스크 I/O 한계를 부수고 압도적 처리량을 만들어 내는지 해부합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 2,
          imagePath: "/images/kafka-slides/slide-02.jpg",
          title: "전통적 Message Queue vs Apache Kafka",
          detailSlug: "slide-02-mq-vs-kafka",
          caption:
            "전통적 MQ가 브로커 주도의 Push 모델과 소비 후 즉시 삭제(Stateful)를 택한 반면, Kafka는 컨슈머 주도의 Pull 모델과 불변 Append-only 로그 유지(Stateless Broker)로 오프셋 기반 Replay를 가능하게 합니다.",
          keyInsight:
            "브로커가 '누가 어디까지 읽었는가'와 '소비 후 삭제' 책임을 내려놓자, 다수 컨슈머 그룹의 독립 소비와 시점 되감기(Replay)가 공짜로 열렸습니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "RabbitMQ나 ActiveMQ 같은 전통적 메시지 브로커는 **Push 모델**로 동작합니다. 브로커가 컨슈머의 현재 처리 여력을 세밀히 알기 어려운 상태에서 메시지를 밀어내므로, 트래픽 스파이크 시 컨슈머가 OOM이나 스레드 고갈로 무너지기 쉽습니다. 또한 브로커가 개별 메시지의 ACK 상태를 추적하다가 처리 완료 시 큐에서 지워버리기 때문에(Stateful Broker), 다른 서비스가 과거 이벤트를 다시 읽거나 장애 복구용으로 재처리(Replay)하는 것이 구조적으로 불가능에 가깝습니다.",
            "Kafka는 이 책임을 완전히 뒤집었습니다. 컨슈머가 자신의 처리 속도에 맞춰 배치 단위로 가져가는 **Pull 모델**을 채택해 자연스러운 백프레셔를 구현했고, 메시지는 소비 여부와 무관하게 설정된 보관 주기(`retention.ms` / `retention.bytes`) 동안 디스크의 불변 로그에 그대로 남습니다. 브로커는 오직 각 파티션의 끝에만 데이터를 추가하고, 컨슈머가 스스로 Offset 포인터만 뒤로 돌리면 어제 발생한 이벤트도 완벽히 재실행할 수 있습니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 3,
          imagePath: "/images/kafka-slides/slide-03.jpg",
          title: "논리적 뷰(Topic & Partitions)와 물리적 뷰(Disk Segments)",
          detailSlug: "slide-03-partitions-segments-index",
          caption:
            "논리적으로 Topic은 여러 Append-only Partition으로 나뉘고, 물리적으로 각 파티션은 `.log`(실제 이벤트), `.index`(Offset 매핑), `.timeindex`(Timestamp 매핑) 세그먼트 파일 묶음으로 저장되며 Sparse Index 이진 탐색으로 즉시 Seek합니다.",
          keyInsight:
            "모든 오프셋을 인덱싱하지 않고 일정 바이트 간격마다 기록하는 Sparse Index 덕분에, 수십 GB 파티션에서도 메모리 부담 없이 O(log N)으로 원하는 오프셋 위치를 찾습니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "Kafka의 기본 확장 단위인 **Partition**은 물리 서버 디스크에서 거대한 단일 파일로 존재하지 않습니다. 단일 파일이 무한정 커지면 오래된 데이터를 삭제(`retention` 만료)할 때 파일 앞부분을 잘라내는 비싼 작업이 필요해지기 때문입니다. 대신 Kafka는 파티션을 일정 크기(기본 `1GB`, `log.segment.bytes`)의 **Segment** 단위로 쪼개어 관리하며, 만료된 과거 세그먼트 파일만 OS 레벨에서 통째로 `unlink`하여 삭제 오버헤드를 `O(1)`로 만듭니다.",
            "각 세그먼트는 실제 레코드 바이트가 담긴 `.log`, 상대 오프셋과 물리 바이트 위치를 매핑한 `.index`, 타임스탬프 기반 탐색용 `.timeindex` 3종 세트로 구성됩니다. 이때 `.index` 파일은 모든 메시지를 다 기록하지 않고 약 `4KB`(`log.index.interval.bytes`)마다 한 건씩만 기록하는 **희소 인덱스(Sparse Index)** 구조를 취합니다. 특정 오프셋 `1042`를 찾을 때는 메모리에 올라온 `.index`를 **이진 탐색(Binary Search)**해 가장 가까운 하위 위치(예: Position `8492`)로 점프한 뒤 `.log` 파일을 몇 KB만 순차 스캔하면 즉시 도달합니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 4,
          imagePath: "/images/kafka-slides/slide-04.jpg",
          title: "전통적 I/O vs Kafka Zero-copy DMA (`sendfile()`)",
          detailSlug: "slide-04-zero-copy-page-cache",
          caption:
            "전통적 파일 전송이 커널 Page Cache → 유저 공간(JVM) → 소켓 버퍼를 거치며 4회 복사와 4회 Context Switch를 유발하는 반면, Kafka는 `sendfile()` 시스템 콜로 유저 공간을 완전히 우회해 DMA 2회와 Context Switch 2회만으로 네트워크 NIC에 직송합니다.",
          keyInsight:
            "Kafka 브로커가 JVM 힙을 크게 잡지 않고 OS Page Cache에 캐싱을 위임하는 이유와, 순차 디스크 I/O가 랜덤 메모리 접근보다 빠를 수 있는 커널 원리가 여기 있습니다.",
        },
        {
          type: "callout",
          variant: "backend-tip",
          title: "Kafka 브로커의 JVM Heap은 4~6GB로 작게 잡고 나머지는 OS에 넘겨라",
          body: "일반 Java 애플리케이션처럼 64GB 서버에 `-Xmx32g`를 주면 오히려 독이 됩니다. Kafka는 메시지 데이터를 JVM 힙에 객체로 캐싱하지 않고 **OS 커널의 Page Cache**에 그대로 둡니다. JVM 힙이 커지면 Stop-the-World GC만 길어지고 Page Cache가 좁아져 디스크 읽기 적중률이 떨어집니다. 실무에서는 브로커 힙을 `4~6GB`(G1GC)로 제한하고 나머지 수십 GB RAM을 통째로 Page Cache로 쓰는 것이 정석입니다.",
        },
        {
          type: "code",
          title: "토픽 세그먼트·보관 주기 및 브로커 Page Cache 친화 설정 (`server.properties`)",
          language: "yaml",
          code: `# Kafka 브로커 세그먼트 및 보관 정책 (server.properties 핵심 항목)
log.segment.bytes: 1073741824        # 세그먼트 1개 최대 크기: 1GB
log.index.interval.bytes: 4096       # Sparse Index 기록 간격: 4KB마다 1개 엔트리
log.retention.hours: 168             # 세그먼트 보관 주기: 7일 (만료 세그먼트 O(1) 삭제)
log.flush.interval.messages: 9223372036854775807 # 매 쓰기마다 강제 fsync 하지 않고 OS Page Cache + 복제에 위임

# JVM 힙 크기 권장 (64GB RAM 머신 기준 나머지 ~58GB를 OS Page Cache로 활용)
# export KAFKA_HEAP_OPTS="-Xms6g -Xmx6g"`,
          explanation:
            "Kafka는 단일 브로커의 디스크 `fsync`에 성능을 묶는 대신, OS Page Cache의 비동기 Flush와 다수 브로커 간의 **ISR 복제(Replication)**로 내구성을 확보합니다.",
        },
      ],
      thinkFirst: {
        question:
          "Kafka 컨슈머 그룹에 SSL/TLS 암호화를 적용하자 브로커 CPU 사용률이 급증하고 네트워크 처리량이 눈에 띄게 떨어졌습니다. Slide 04의 Zero-copy 메커니즘과 연결해 그 원인을 설명해 보세요.",
        hint: "암호화 연산은 커널 공간(Page Cache → NIC)에서 그대로 수행할 수 있는지, 아니면 JVM 유저 공간으로 데이터를 끌어올려야 하는지 생각해 보세요.",
        answer:
          "브로커가 일반 평문 TCP 전송을 할 때는 `sendfile()`을 통해 디스크(Page Cache)에서 소켓 NIC까지 유저 공간(JVM)을 거치지 않는 **Zero-copy**가 동작합니다. 하지만 브로커-컨슈머 간 TLS 암호화를 켜면 자바 유저 공간의 TLS 엔진이 바이트를 읽어 암호화해야 하므로 **`sendfile()` Zero-copy를 사용할 수 없고**, 다시 4단계 복사 및 유저 공간 Context Switch 경로로 되돌아가 CPU와 메모리 대역폭을 소모합니다.",
        backendTakeaway:
          "내부 VPC 등 신뢰 네트워크에서는 TLS 종단을 리버스 프록시/인프라 계층으로 넘기거나 성능 영향을 측정해 Zero-copy 이점을 지키는 설계가 중요합니다.",
      },
    },
    {
      id: "ch2-producer-isr-kraft",
      number: "02",
      title: "Producer 배칭 파이프라인과 ISR · KRaft 고가용성",
      lead: "메시지가 애플리케이션을 떠나 브로커 클러스터에 안전하게 복제·커밋되기까지, Producer의 메모리 버퍼링부터 Leader-Follower ISR 합의, 그리고 ZooKeeper를 대체한 KRaft 컨트롤러의 동작 원리를 추적합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 5,
          imagePath: "/images/kafka-slides/slide-05.jpg",
          title: "Producer 내부 아키텍처: 데이터 배칭 파이프라인",
          detailSlug: "slide-05-producer-batching-pipeline",
          caption:
            "요청 스레드가 보낸 레코드는 Serializer와 Sticky Partitioner를 거쳐 `RecordAccumulator`의 파티션별 배치 큐에 쌓이고, `batch.size`(16KB)가 차거나 `linger.ms`가 만료되면 백그라운드 Sender 스레드가 압축해 비동기 전송합니다.",
          keyInsight:
            "네트워크 왕복(RTT)을 줄이는 핵심은 `linger.ms`로 소량의 대기 시간을 허용해 배치를 키우고, 압축(LZ4/zstd) 효율을 극대화하는 것입니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "`producer.send()`를 호출한다고 해서 곧바로 TCP 패킷이 날아가는 것이 아닙니다. 호출 스레드는 직렬화와 파티션 결정(키가 없을 때는 배치 효율을 위해 한 파티션 배치가 찰 때까지 몰아주는 **Sticky Partitioner** 사용)만 수행한 뒤 `RecordAccumulator`라는 인메모리 `BufferPool`에 레코드를 적재하고 즉시 리턴합니다. 실제 네트워크 전송은 별도의 **Sender Thread**가 비동기로 도맡습니다.",
            "배칭 효율을 결정짓는 두 개의 다이얼이 **`batch.size`**(기본 `16KB`)와 **`linger.ms`**(기본 `0ms`)입니다. `linger.ms = 0`이면 Sender가 한가할 때 단 1건의 레코드만 있어도 즉시 쏘기 때문에 압축 효율과 배치 이점을 거의 못 봅니다. 반대로 `linger.ms`를 `5~20ms`로 주면 그 짧은 시간 동안 들어온 레코드가 하나의 배치로 뭉쳐 압축률(`lz4`/`snappy`/`zstd`)이 급상승하고 브로커 부하가 크게 줄어듭니다. 만약 전송 속도보다 유입이 빨라 `RecordAccumulator`(`buffer.memory`, 기본 32MB)가 꽉 차면 `send()` 호출 스레드가 **`max.block.ms`**(기본 60초) 동안 블로킹되어 자연스러운 백프레셔가 걸립니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 6,
          imagePath: "/images/kafka-slides/slide-06.jpg",
          title: "Kafka 고가용성: ISR 동기화 및 장애 격리 메커니즘",
          detailSlug: "slide-06-isr-replication-durability",
          caption:
            "리더와 동기화 상태를 유지하는 복제본 집합 ISR(In-Sync Replicas)에서 Follower가 `replica.lag.time.max.ms`를 초과해 뒤처지면 ISR에서 강제 제외(Ejected)되며, 무손실 보장을 위해 `replication.factor=3`, `min.insync.replicas=2`, `acks=all` 조합을 사용합니다.",
          keyInsight:
            "`acks=all`을 켜더라도 `min.insync.replicas=1`이면 혼자 남은 Leader 응답만으로 성공해 장애 시 데이터가 유실됩니다. 세 설정이 함께 맞물려야 비로소 무손실이 성립합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "Kafka는 모든 쓰기와 읽기를 파티션의 **Leader**가 전담하고, **Follower**들은 주기적으로 Leader를 폴링해 데이터를 복제합니다. 이때 Leader와 일정 시간(`replica.lag.time.max.ms`, 기본 30초) 이내로 따라오고 있는 복제본들의 모임을 **ISR(In-Sync Replicas)**이라 부릅니다. Follower 2번에 네트워크 지연이나 디스크 병목이 생겨 복제가 밀리면 Leader는 즉시 Follower 2번을 ISR에서 퇴출시켜(Ejected) 정상 노드들의 커밋 속도를 보호합니다.",
            "무손실(Zero Data Loss)을 원한다면 반드시 세 가지 설정을 짝지어야 합니다. 복제 계수 **`replication.factor = 3`**, 최소 동기화 복제본 **`min.insync.replicas = 2`**, 프로듀서 **`acks = all (-1)`**입니다. 이 조합에서는 노드 1대가 장애로 빠져도 남은 2대(Leader + Follower 1)가 ISR 조건을 만족해 무중단 무손실 서비스가 이어지고, 만약 2대가 동시에 죽어 ISR이 1대뿐이라면 브로커가 `NotEnoughReplicasException`으로 쓰기를 거부해 '성공 응답 후 데이터 유실'이라는 최악의 시나리오를 원천 봉쇄합니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 7,
          imagePath: "/images/kafka-slides/slide-07.jpg",
          title: "Kafka 아키텍처 진화: ZooKeeper 의존성 제거 (KIP-500)",
          detailSlug: "slide-07-kraft-metadata-quorum",
          caption:
            "외부 ZooKeeper 앙상블에 메타데이터를 위임하던 과거 구조는 컨트롤러 전환 시 전체 메타데이터 재로딩 지연과 수만 파티션 한계가 있었으나, KIP-500 KRaft는 내부 `__cluster_metadata` 토픽과 Raft 쿼럼 합의 모델로 단일 프로세스 아키텍처를 완성했습니다.",
          keyInsight:
            "메타데이터 자체를 하나의 이벤트 소싱 커밋 로그(`__cluster_metadata`)로 통합하면서, 수백만 파티션 스케일아웃과 초 단위 Controller Failover를 달성했습니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "과거 Kafka 2.x 이하에서는 브로커 클러스터와 별개로 ZooKeeper 앙상블을 함께 띄워야 했습니다. Active Controller가 장애로 죽으면 새 Controller가 ZooKeeper로부터 클러스터의 모든 토픽·파티션·ISR 메타데이터를 처음부터 다시 긁어와 메모리에 적재해야 했고(Cold Failover), 이 과정에서 메타데이터 이중화 불일치와 파티션 수만 개 상한선이라는 병목이 뒤따랐습니다.",
            "Kafka 3.3+에서 정식 도입(4.0부터 완전 기본화)된 **KRaft(Kafka Raft Metadata Mode)**는 외부 ZooKeeper를 완전히 제거합니다. 대신 Controller Quorum 노드가 Raft 합의를 통해 내부 단일 파티션 토픽 **`__cluster_metadata`**에 변경 이벤트를 기록하고, 모든 브로커가 이 로그를 비동기로 복제해 최신 스냅샷을 메모리에 상시 유지합니다. 덕분에 Active Controller가 죽더라도 대기 중이던 Standby Controller가 이미 메모리 상태를 동기화한 채 1~2초 만에 즉시 승계합니다.",
          ],
        },
        {
          type: "code",
          title: "무손실 + 고처리량 Producer/Topic 설정 예시 (Spring Kafka / Java)",
          language: "yaml",
          code: `spring:
  kafka:
    producer:
      acks: all                     # ISR 전체 복제 완료 후 ACK 수신
      compression-type: lz4         # CPU 대비 압축률/속도 균형이 가장 뛰어난 코덱
      batch-size: 65536             # 64KB (대용량 트래픽 시 기본 16KB보다 상향)
      properties:
        linger.ms: 10               # 10ms 배칭 대기로 네트워크 RPC 횟수 압축
        max.block.ms: 5000          # RecordAccumulator 포화 시 5초 대기 후 TimeoutException
        enable.idempotence: true    # Kafka 3.x 기본값 true (중복 전송 방지)

# 브로커/토픽 레벨 필수 짝꿍 설정 (AdminClient 또는 CLI)
# replication.factor: 3
# min.insync.replicas: 2`,
          explanation:
            "`acks=all`과 `enable.idempotence=true`를 함께 켜면 네트워크 재시도 중 발생하는 중복 메시지와 순서 역전까지 브로커가 자동으로 걸러냅니다.",
        },
      ],
      thinkFirst: {
        question:
          "결제 완료 이벤트를 보내는 프로듀서에 `acks=all`을 설정했는데도, 장애 리허설 중 브로커 1대를 끄자 방금 성공 응답을 받았던 메시지 몇 건이 유실되었습니다. 토픽의 어떤 설정이 잘못되었을 가능성이 가장 높을까요?",
        hint: "리더 혼자 ISR에 남아 있을 때도 `acks=all`이 성공 응답을 돌려줄 수 있는 조건을 떠올려 보세요.",
        answer:
          "토픽(또는 브로커 기본값)의 **`min.insync.replicas`가 `1`**로 되어 있었거나 **`replication.factor`가 `1`**이었을 가능성이 높습니다. `acks=all`은 '현재 ISR에 속한 모든 복제본'에게만 확인을 받기 때문에, ISR에 Leader 혼자 남아 있어도 `min.insync.replicas=1`이면 즉시 성공을 반환하고, 그 직후 해당 Leader 디스크가 날아가면 데이터가 유실됩니다.",
        backendTakeaway:
          "무손실 파이프라인에서는 `replication.factor=3`, `min.insync.replicas=2`, `acks=all` 세 가지를 반드시 한 세트로 검증해야 합니다.",
      },
    },
    {
      id: "ch3-consumer-rebalancing",
      number: "03",
      title: "컨슈머 병렬성, 오프셋 전략과 무중단 리밸런싱",
      lead: "Producer가 10만 건을 밀어 넣어도 Consumer가 1만 건밖에 못 뽑아내면 Lag이 끝없이 쌓입니다. 파티션 수와 컨슈머 수의 관계, 안전한 오프셋 커밋 타이밍, 그리고 Stop-the-World를 없앤 리밸런싱 진화를 살펴봅니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 8,
          imagePath: "/images/kafka-slides/slide-08.jpg",
          title: "병렬성의 상한선(파티션 수 >= 컨슈머 수)과 오프셋 관리",
          detailSlug: "slide-08-consumer-parallelism-offset",
          caption:
            "하나의 파티션은 같은 컨슈머 그룹 내 단 1개의 컨슈머에만 할당되므로 컨슈머를 파티션 수보다 많이 늘려도 초과 컨슈머는 Idle 상태가 되며, 오프셋은 `__consumer_offsets` 토픽에 수동 커밋 전략으로 안전하게 기록해야 합니다.",
          keyInsight:
            "메시지 순서 보장과 병렬 처리의 타협으로 파티션당 컨슈머 1개 원칙이 성립하며, `enable.auto.commit=true`는 유실과 중복 양쪽을 모두 유발할 수 있습니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "Kafka는 파티션 내부의 **순서 보장(Ordering)**을 지키기 위해 같은 Consumer Group 안에서 하나의 파티션을 동시에 두 컨슈머에게 주지 않습니다. 따라서 파티션이 3개인 토픽에 컨슈머 인스턴스를 4개 띄우면, 3개는 1:1로 바쁘게 일하지만 4번째 컨슈머는 할당받을 파티션이 없어 완전히 놀게 됩니다(Idle). 즉 **단일 컨슈머 그룹의 최대 수평 병렬성은 파티션 수**로 고정됩니다.",
            "컨슈머가 어디까지 읽었는지는 브로커의 내부 토픽 **`__consumer_offsets`**에 저장됩니다. `enable.auto.commit=true`(기본 5초 주기)를 켜두면 문제가 터집니다. `poll()`로 500건을 가져와 아직 DB에 저장하기 전인데 5초가 지나 자동 커밋이 돌아간 뒤 서버가 죽으면, 재시작 시 다음 오프셋부터 읽어 **데이터 유실**이 발생합니다. 반대로 500건을 DB에 다 넣었는데 커밋 전 서버가 죽으면 **중복 처리**가 일어납니다. 실무에서는 `enable.auto.commit=false`로 두고 비즈니스 처리 완료 후 평소엔 가벼운 `commitAsync()`, 종료/리밸런스 콜백에서는 확실한 `commitSync()`를 조합합니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 9,
          imagePath: "/images/kafka-slides/slide-09.jpg",
          title: "카프카 리밸런싱 비교: Eager vs Cooperative Sticky",
          detailSlug: "slide-09-rebalancing-eager-vs-cooperative",
          caption:
            "전통적인 Eager 방식은 모든 컨슈머가 기존 파티션을 일괄 반납하고 작업을 멈추는 Stop-the-World가 발생하지만, Cooperative Sticky Assignor는 이동이 필요한 파티션만 2단계로 점진 이관해 무중단 처리를 달성합니다.",
          keyInsight:
            "또한 하트비트 스레드(네트워크 단절 감시)와 `max.poll.interval.ms`(메시지 처리 지연 감시)가 분리되어 있으므로, 무거운 작업 중 불필요한 리밸런싱 폭풍을 막으려면 `max.poll.records`와 타임아웃을 함께 조율해야 합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "컨슈머 파드가 배포되거나 오토스케일링으로 인스턴스가 합류·이탈하면 파티션 소유권을 재분배하는 **리밸런싱(Rebalancing)**이 일어납니다. 전통적인 `RangeAssignor`나 `RoundRobinAssignor` 같은 **Eager(적극적) 프로토콜**은 리밸런싱이 시작되는 순간 그룹 내 모든 컨슈머가 자신이 쥐고 있던 파티션을 전부 내려놓고(Stop-the-World) 새 할당표를 받을 때까지 멈춥니다. 컨슈머가 100대라면 단 1대만 재시작해도 나머지 99대까지 동시에 수 초~수십 초간 소비를 중단하는 대형 지연이 발생합니다.",
            "이를 해결한 **`CooperativeStickyAssignor`**는 2단계 점진적(Incremental) 협상 프로토콜을 씁니다. 1차 리밸런스에서는 기존 파티션을 유지한 채 '다른 컨슈머에게 넘겨줄 일부 파티션'만 선별해 반납하고, 나머지 컨슈머는 멈춤 없이 계속 메시지를 처리합니다. 이어지는 2차 리밸런스에서 반납된 파티션만 새 컨슈머에게 붙입니다. 더불어 실무에서는 백그라운드 Heartbeat 스레드가 살아있더라도 `poll()` 간격이 **`max.poll.interval.ms`**(기본 5분)를 넘기면 브로커가 컨슈머를 죽은 것으로 간주해 리밸런싱을 유발하므로, 1회 `poll()` 양(`max.poll.records`)을 처리 시간에 맞게 줄이는 튜닝이 필수입니다.",
          ],
        },
        {
          type: "lab",
          kind: "kafka-internals",
        },
        {
          type: "code",
          title: "Cooperative Sticky + 수동 동기/비동기 혼합 오프셋 커밋 패턴",
          language: "java",
          code: `Properties props = new Properties();
props.put(ConsumerConfig.ENABLE_AUTO_COMMIT_CONFIG, "false");
props.put(ConsumerConfig.PARTITION_ASSIGNMENT_STRATEGY_CONFIG,
        CooperativeStickyAssignor.class.getName()); // 무중단 점진 리밸런싱
props.put(ConsumerConfig.MAX_POLL_RECORDS_CONFIG, "100");      // 처리 지연 방어
props.put(ConsumerConfig.MAX_POLL_INTERVAL_MS_CONFIG, "300000");

try {
    while (running) {
        ConsumerRecords<String, String> records = consumer.poll(Duration.ofMillis(500));
        processBatchToDatabase(records);
        consumer.commitAsync(); // 평상시에는 비동기 커밋으로 처리량 유지
    }
} finally {
    try {
        consumer.commitSync();  // 정상 종료 및 리밸런스 직전 마지막 오프셋 확정
    } finally {
        consumer.close();
    }
}`,
          explanation:
            "실제 장애에서 가장 흔한 패턴은 `max.poll.records=500` 상태에서 외부 API 타임아웃으로 1건당 1초씩 걸려 500초가 지나면서 `max.poll.interval.ms`(300초)를 초과해 무한 리밸런싱(Rebalance Storm)에 빠지는 경우입니다.",
        },
      ],
      thinkFirst: {
        question:
          "결제 알림 컨슈머의 트래픽이 밀려 Lag을 해소하려고 Kubernetes HPA로 파드를 파티션 수(6개)보다 많은 12개로 늘렸더니, 오히려 처리량이 순간적으로 떨어졌다가 회복되는 현상이 반복되었습니다. 왜 이런 일이 벌어졌을까요?",
        hint: "파티션 6개일 때 컨슈머 12개의 활용 상태와, 파드 수가 바뀔 때마다 발생하는 리밸런싱 비용을 떠올려 보세요.",
        answer:
          "파티션이 6개뿐이므로 컨슈머를 12개로 늘려도 6개 파드만 일하고 나머지 6개 파드는 **Idle(유휴) 상태**로 놀게 됩니다. 게다가 파드가 스케일 인·아웃될 때마다 컨슈머 그룹에 **리밸런싱**이 반복 촉발되어 오프셋 커밋·할당 오버헤드만 가중시키고 실제 소비 시간은 줄어듭니다.",
        backendTakeaway:
          "컨슈머 수평 확장의 천장은 항상 **토픽 파티션 수**이며, 그 이상 확장하려면 먼저 파티션 증설(순서 키 재해싱 영향 고려)이나 컨슈머 내부 비동기 워커 풀 분리를 검토해야 합니다.",
      },
    },
    {
      id: "ch4-eos-compaction-resilience",
      number: "04",
      title: "정확히 한 번 처리(EOS), 컴팩션과 장애 격리 파이프라인",
      lead: "분산 환경에서 네트워크 재시도와 독성 메시지(Poison Pill)는 피할 수 없는 상수입니다. Kafka가 어떻게 EOS 3단계로 중복과 부분 실패를 없애고, Compaction과 Retry/DLQ로 상태와 회복력을 지키는 살펴봅니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 10,
          imagePath: "/images/kafka-slides/slide-10.jpg",
          title: "정확히 한 번 처리 (Exactly-Once Semantics, EOS)",
          detailSlug: "slide-10-exactly-once-semantics",
          caption:
            "EOS는 ① Producer 멱등성(`PID + Sequence` 중복 제거) ② Transaction Coordinator + 2PC 기반 원자적 Consume-Transform-Produce ③ Consumer `isolation.level=read_committed` 3단계가 맞물려 완성됩니다.",
          keyInsight:
            "Kafka EOS는 'Kafka에 쓰고-읽고-다시 Kafka로 쓰는' 파이프라인 내부의 정확히 한 번 처리를 보장하며, 외부 RDB/HTTP 호출까지 마법처럼 커버하지는 않습니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "분산 메시징에서 '정확히 한 번(EOS)'은 세 가지 톱니바퀴로 구현됩니다. 첫째, **`enable.idempotence=true`**를 켜면 브로커는 각 Producer에 고유 `PID`를 부여하고 메시지마다 단조 증가하는 `Sequence Number`를 검사해, 프로듀서가 타임아웃으로 같은 메시지를 재전송하더라도 파티션 로그에 중복 기록하지 않고 조용히 폐기합니다.",
            "둘째, 여러 파티션에 결과를 쓰면서 동시에 입력 오프셋까지 한 번에 커밋해야 하는 스트림 처리(Consume-Transform-Produce)에서는 **`transactional.id`**를 지정해 Transaction Coordinator와 2단계 커밋(2PC)을 수행합니다. 셋째, 소비자 측에서 **`isolation.level=read_committed`**를 설정하면 브로커가 아직 커밋되지 않았거나 중단(Aborted)된 트랜잭션 마커의 레코드를 걸러내어 커밋 완료 데이터만 읽게 됩니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 11,
          imagePath: "/images/kafka-slides/slide-11.jpg",
          title: "로그 컴팩션 메커니즘 (Log Compaction)",
          detailSlug: "slide-11-log-compaction-tombstone",
          caption:
            "시간 기반 삭제(`delete`)와 달리 `compact` 정책은 Log Cleaner 스레드가 동일한 Key의 과거 버전을 지우고 최신 값만 남기며, `value=null`인 Tombstone 레코드는 `delete.retention.ms` 유예 후 영구 삭제합니다.",
          keyInsight:
            "DB CDC 동기화나 Kafka Streams KTable처럼 '전체 이력'이 아니라 '모든 키의 가장 최신 스냅샷'을 영구 보관해야 하는 토픽에 필수입니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "일반 토픽은 7일이 지나면 오래된 메시지를 통째로 지우지만, 상품 마스터 정보나 유저 프로필 변경 로그 토픽이 7일 뒤 사라지면 새로 투입된 마이크로서비스가 과거 상태를 복원할 수 없습니다. 이때 **`cleanup.policy=compact`**를 쓰면 브로커의 Log Cleaner 스레드가 비활성 세그먼트를 순회하며 **동일 Key에 대해 가장 마지막 Offset의 레코드만 남기고 이전 버전을 압축 제거**합니다.",
            "그렇다면 키를 영구 삭제하고 싶을 때는 어떻게 할까요? Producer가 해당 Key에 `value = null`을 담아 발행하면 Kafka는 이를 **Tombstone(묘비) 레코드**로 인식합니다. 컴팩션이 돌더라도 Tombstone은 즉시 사라지지 않고 `delete.retention.ms`(기본 24시간) 동안 살아남아 모든 컨슈머에게 '이 키가 삭제되었음'을 전파한 뒤 비로소 가비지 컬렉션됩니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 12,
          imagePath: "/images/kafka-slides/slide-12.jpg",
          title: "에러 처리 회복력 아키텍처 (Non-blocking Retry & DLQ)",
          detailSlug: "slide-12-retry-dlq-resilience",
          caption:
            "잘못된 포맷이나 일시 장애를 유발하는 Poison Pill 메시지가 메인 토픽을 막는 Head-of-Line Blocking을 피하려면, 즉시 우회해 Backoff 간격(`10s`, `30s`)의 Retry Topic에서 비동기 재시도하고 최종 실패 시 DLQ로 격리해야 합니다.",
          keyInsight:
            "같은 컨슈머 스레드 안에서 `Thread.sleep()`으로 무한 재시도하면 파티션 전체 소비가 정지합니다. 실패 이벤트는 별도 토픽으로 빼서 메인 파이프라인을 흐르게 해야 합니다.",
        },
        {
          type: "callout",
          variant: "friction",
          title: "Non-blocking Retry를 도입할 때 반드시 점검할 트레이드오프: 순서 역전",
          body: "주문 A(생성) 이벤트가 일시적 DB 타임아웃으로 Retry Topic(10초 지연)으로 빠진 사이, 이어 들어온 주문 A(취소) 이벤트가 Main Topic에서 먼저 처리되어 버리면 상태가 꼬일 수 있습니다. **키 단위 엄격한 순서가 필수인 도메인**은 Non-blocking Retry 대신 인메모리 짧은 재시도 후 격리하거나, 컨슈머 측에서 버전/타임스탬프 비교(`updated_at` 검증)로 역전된 구버전 이벤트를 무시하는 방어 로직을 함께 두어야 합니다.",
        },
        {
          type: "code",
          title: "Spring Kafka `@RetryableTopic` 기반 Non-blocking Retry + DLT 구성",
          language: "java",
          code: `@RetryableTopic(
    attempts = "4", // 원본 1회 + 재시도 3회 (retry-0, retry-1, retry-2)
    backoff = @Backoff(delay = 10_000, multiplier = 3.0), // 10s -> 30s -> 90s
    dltStrategy = DltStrategy.FAIL_ON_ERROR,
    exclude = { DeserializationException.class, IllegalArgumentException.class } // 재시도 무의미한 에러는 즉시 DLQ
)
@KafkaListener(topics = "order-events", groupId = "billing-service")
public void handleOrderEvent(OrderEvent event) {
    billingService.charge(event); // 일시 장애 시 Retry Topic으로 우회 -> Main Topic 무중단
}

@DltHandler
public void handleDlt(OrderEvent failedEvent,
                      @Header(KafkaHeaders.EXCEPTION_MESSAGE) String errorMessage) {
    alertService.notifySlack("DLQ 격리 발생: " + failedEvent.orderId(), errorMessage);
    dlqRepository.saveForManualReplay(failedEvent, errorMessage);
}`,
          explanation:
            "역직렬화 실패(`DeserializationException`)나 비즈니스 유효성 오류(`IllegalArgumentException`)는 10초 뒤에 다시 돌려도 무조건 실패하므로 `exclude`로 지정해 Retry 토픽을 거치지 않고 곧바로 DLQ(DLT)로 보내는 것이 리소스 효율적입니다.",
        },
      ],
      thinkFirst: {
        question:
          "결제 서비스가 Kafka에서 주문 이벤트를 읽어 외부 PG사 API를 호출하고 결과를 RDB에 저장합니다. Producer/Consumer에 `enable.idempotence=true`와 `isolation.level=read_committed`를 모두 켰으니 외부 PG 결제까지 '정확히 한 번'만 호출된다고 안심해도 될까요?",
        hint: "Kafka Transaction Coordinator가 외부 PG사 HTTP API나 별도 RDB의 커밋을 2PC로 함께 묶을 수 있는지 생각해 보세요.",
        answer:
          "절대 안심할 수 없습니다. Kafka의 **EOS(Transactions)**는 오직 Kafka 토픽과 컨슈머 오프셋 커밋 내부에서만 원자성을 보장합니다. 외부 PG사 API 호출 후 오프셋을 커밋하기 직전에 컨슈머가 죽으면 **At-least-once**로 재실행되어 PG 결제가 2번 호출될 수 있습니다. 따라서 외부 부수 효과가 있는 컨슈머는 반드시 **비즈니스 멱등키(Idempotency Key)**를 DB 유니크 제약이나 PG사 멱등 헤더로 함께 방어해야 합니다.",
        backendTakeaway:
          "Kafka 밖(DB/외부 API)과 맞닿는 경계에서는 EOS가 아니라 **At-least-once 전달 + Idempotent Consumer(멱등성 컨슈머)**가 진리입니다.",
      },
    },
    {
      id: "ch5-outbox-cdc-matrix",
      number: "05",
      title: "이중 쓰기(Dual Write) 종결자 Outbox + CDC와 아키텍처 매트릭스",
      lead: "마이크로서비스에서 DB 저장과 Kafka 발행을 한꺼번에 처리하려다 데이터가 어긋나는 Dual Write 문제를 Transactional Outbox + Log-based CDC로 완결 짓고, 14장 전체를 아우르는 4사분면 진단 매트릭스로 마무리합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 13,
          imagePath: "/images/kafka-slides/slide-13.jpg",
          title: "마이크로서비스 이중 쓰기(Dual Write) 해결: Outbox + CDC",
          detailSlug: "slide-13-outbox-cdc-dual-write",
          caption:
            "애플리케이션이 단일 ACID DB 트랜잭션 안에서 비즈니스 테이블과 Outbox 테이블을 함께 커밋하고, Debezium(Kafka Connect)이 DB Binlog/WAL을 비동기로 스트리밍해 Kafka로 발행한 뒤 멱등성 컨슈머가 중복을 방어합니다.",
          keyInsight:
            "서로 다른 두 분산 시스템(DB와 Kafka)을 애플리케이션 코드로 동시 커밋하려는 욕심을 버리고, DB 트랜잭션 로그(Binlog/WAL)를 단일 진실 원천으로 삼는 구조입니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "주문 생성 API에서 `orderRepository.save()`를 호출한 뒤 `kafkaTemplate.send()`를 호출하면 어떤 일이 벌어질까요? DB 커밋은 성공했는데 네트워크 끊김으로 Kafka 발행만 실패하면 결제·알림 서비스는 주문이 생성된 줄 영영 모르게 됩니다. 반대로 Kafka를 먼저 쏘고 DB 커밋이 롤백되면 존재하지 않는 유령 주문에 대해 결제가 진행됩니다. 이것이 분산 시스템의 고질병인 **이중 쓰기(Dual Write) 딜레마**입니다.",
            "**Transactional Outbox + CDC 패턴**은 이 문제를 깔끔하게 종결합니다. 애플리케이션은 Kafka에 직접 쏘지 않고, 오직 같은 DB 안의 **비즈니스 테이블(`orders`)**과 **이벤트 테이블(`outbox`)**에 단일 로컬 트랜잭션으로 동시 `INSERT`합니다(ACID 100% 보장). 이어 **Debezium** 같은 Log-based CDC 엔진이 DB의 트랜잭션 로그(MySQL Binlog / PostgreSQL WAL)를 실시간으로 읽어 변경분을 Kafka 브로커로 밀어 올립니다. 이 경로는 최소 한 번(At-least-once) 전달을 보장하므로, 마지막 단의 컨슈머는 이벤트 `event_id`를 `processed_events` 테이블의 UNIQUE 제약으로 검증해 **중복 처리까지 차단**합니다.",
          ],
        },
        {
          type: "code",
          title: "Transactional Outbox 테이블 스키마 & 멱등성 컨슈머 방어 SQL",
          language: "sql",
          code: `-- 1. 비즈니스 트랜잭션과 함께 단일 ACID 커밋되는 Outbox 테이블 (PostgreSQL/MySQL)
CREATE TABLE outbox_events (
    event_id       CHAR(36)     PRIMARY KEY,     -- Debezium이 Kafka 헤더/키로 추출할 멱등키
    aggregate_type VARCHAR(64)  NOT NULL,        -- 토픽 라우팅 기준 (예: "Order")
    aggregate_id   VARCHAR(64)  NOT NULL,        -- Kafka Partition Key (순서 보장: order_id)
    event_type     VARCHAR(100) NOT NULL,        -- 예: "OrderCreated"
    payload        JSONB        NOT NULL,
    created_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 2. Consumer 측 At-least-once 중복 방어용 이력 테이블
CREATE TABLE processed_events (
    event_id     CHAR(36)    PRIMARY KEY,        -- 중복 수신 시 PK 충돌로 멱등하게 스킵
    processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);`,
          explanation:
            "Outbox 테이블을 주기적으로 `SELECT`하는 폴링 방식보다 **Binlog/WAL 기반 CDC(Debezium)**를 쓰면 DB 읽기 부하를 거의 주지 않고 밀리초 단위 지연으로 이벤트를 발행할 수 있으며, `aggregate_id`를 Kafka 메시지 키로 지정해 동일 주문의 이벤트 순서를 지킵니다.",
        },
        {
          type: "slide",
          slideNumber: 14,
          imagePath: "/images/kafka-slides/slide-14.jpg",
          title: "백엔드 면접 총정리: Kafka 핵심 진단 매트릭스",
          detailSlug: "slide-14-architecture-tradeoff-matrix",
          caption:
            "가용성(Availability) vs 정합성(Consistency) 축과 처리량(Throughput) vs 지연시간(Latency) 축이 교차하는 4사분면 위에서 비즈니스 요구사항에 맞게 Kafka 다이얼을 정밀하게 튜닝하는 종합 판단 프레임워크입니다.",
          keyInsight:
            "Kafka 설정에는 고정된 정답이 없습니다. 로그 수집(Q1), 결제/주문 원장(Q2), 실시간 채팅/IoT(Q3), 초저지연 금융 호가(Q4)에 따라 다이얼을 의도적으로 이동해야 합니다.",
        },
        {
          type: "table",
          title: "비즈니스 워크로드별 Kafka 4사분면 튜닝 매트릭스",
          headers: ["사분면 (목표)", "대표 워크로드", "핵심 Producer / Broker / Consumer 조합", "감수할 트레이드오프"],
          rows: [
            [
              "Q1. 고처리량 & 고가용성",
              "클릭스트림, 액세스 로그, 텔레메트리",
              "`linger.ms > 0`, `batch.size` 상향, `acks=1`, Cooperative Sticky",
              "Leader 장애 시 극소수 최근 메시지 유실 가능성",
            ],
            [
              "Q2. 고처리량 & 강한 정합성",
              "결제 정산, 주문 상태 동기화, 대용량 CDC",
              "LZ4/Zstd 압축, `acks=all`, `min.insync.replicas=2`, Outbox + CDC",
              "복제 대기 및 아키텍처 복잡도(CDC/멱등 테이블) 상승",
            ],
            [
              "Q3. 초저지연 & 고가용성",
              "실시간 게임 상태, IoT 텔레메트리 알람",
              "`linger.ms=0`, Zero-copy 평문/경량 전송, `min.insync.replicas=1`",
              "배치 효율 감소로 브로커 CPU/네트워크 패킷 증가",
            ],
            [
              "Q4. 초저지연 & 강한 정합성",
              "실시간 부정탐지(FDS), 금융 시세·주문 파이프라인",
              "NVMe/고대역 네트워크, KRaft 컨트롤러, `min.insync.replicas=2`, `enable.idempotence=true`",
              "인프라 비용 극대화 및 배치 크기 축소로 최대 TPS 제한",
            ],
          ],
        },
      ],
      thinkFirst: {
        question:
          "주문 서비스에 Outbox + Debezium CDC를 도입했는데, 운영 중 DBA가 'Outbox 테이블 데이터가 매달 5천만 건씩 쌓여 디스크를 다 잡아먹는다'고 경고했습니다. CDC 파이프라인의 정합성을 깨지 않으면서 Outbox 테이블 크기를 작게 유지하는 두 가지 실전 기법은 무엇일까요?",
        hint: "Debezium은 이미 커밋된 트랜잭션 로그(Binlog/WAL)에서 `INSERT` 이벤트를 읽어간 뒤에는 테이블 행이 계속 남아있을 필요가 있는지 생각해 보세요.",
        answer:
          "첫째, 애플리케이션이 같은 트랜잭션 안에서 `INSERT` 직후 즉시 `DELETE`를 실행하거나(`Debezium`은 Binlog의 `INSERT`만 캡처하고 `DELETE`는 무시하도록 설정 가능), 둘째, Outbox 테이블을 **일별/주별 파티셔닝**해 두고 보관 기간(예: 3일)이 지난 파티션을 **`DROP TABLE`/`TRUNCATE PARTITION`**으로 `DELETE` 부하 없이 날려버리는 것입니다.",
        backendTakeaway:
          "Outbox 테이블은 영구 이력 저장소가 아니라 **Binlog/WAL 트리거용 임시 정거장**이므로, 구축 첫날부터 반드시 파티션 드롭이나 즉시 삭제 정리 전략을 포함해야 합니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "kafka-audit-1",
      prompt:
        "Kafka가 Push 모델 대신 Pull 모델과 Stateless Append-only 로그를 채택해 얻은 이점(백프레셔·Replay)과, `.log`/`.index`(Sparse Index) + OS Page Cache + `sendfile()` Zero-copy의 I/O 가속 원리를 설명할 수 있는가?",
      checkHint: "Sparse Index 이진 탐색, Page Cache 위임(작은 JVM 힙), 유저 공간 우회(DMA 2회 + Context Switch 2회)",
    },
    {
      id: "kafka-audit-2",
      prompt:
        "Producer `RecordAccumulator`(`batch.size`, `linger.ms`, `max.block.ms`)의 동작과, 무손실 보장을 위해 `replication.factor=3`·`min.insync.replicas=2`·`acks=all`이 왜 한 세트인지, 그리고 ZooKeeper를 대체한 KRaft(`__cluster_metadata`)의 장점을 설명할 수 있는가?",
      checkHint: "Sticky Partitioner + Sender Thread 비동기 전송, ISR 이탈(`replica.lag.time.max.ms`), Raft 기반 초 단위 Failover",
    },
    {
      id: "kafka-audit-3",
      prompt:
        "파티션 수 >= 컨슈머 수 병렬성 한계, `enable.auto.commit=true`의 유실/중복 위험, Eager Stop-the-World 대비 Cooperative Sticky의 2단계 점진 리밸런싱, `max.poll.interval.ms`와 Heartbeat 분리를 설명할 수 있는가?",
      checkHint: "`__consumer_offsets`, `commitAsync`+`commitSync`, Rebalance Storm 예방(`max.poll.records`)",
    },
    {
      id: "kafka-audit-4",
      prompt:
        "EOS 3단계(`PID+Sequence`, `transactional.id` 2PC, `read_committed`)의 적용 한계(외부 DB/API), Log Compaction의 Tombstone(`delete.retention.ms`) 동작, Non-blocking Retry + DLQ의 목적을 구분할 수 있는가?",
      checkHint: "Kafka 내부 원자성 vs 외부 경계 멱등키 필요, Poison Pill Head-of-Line Blocking 우회",
    },
    {
      id: "kafka-audit-5",
      prompt:
        "Dual Write 딜레마를 Transactional Outbox + Log-based CDC(Debezium) + Idempotent Consumer로 해결하는 전체 흐름과, 4사분면 진단 매트릭스에서 비즈니스별 설정 트레이드오프를 설명할 수 있는가?",
      checkHint: "단일 ACID 커밋 + Binlog/WAL 스트리밍 + PK 기반 중복 필터링 + Outbox 테이블 정리 전략",
    },
  ],
};
