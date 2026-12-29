import type { CsSlideDeepDive } from "../cs-study/types";

export const KAFKA_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  {
    slug: "slide-02-mq-vs-kafka",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 2,
    imagePath: "/images/kafka-slides/tvr-slide-02.jpg",
    title: "전통적 Message Queue vs Apache Kafka",
    subtitle:
      "Push 기반 Stateful 큐와 Pull 기반 불변 Commit Log(Stateless 브로커)의 구조적 차이를 비교한다.",
    readingMinutes: 6,
    coreQuestion:
      "왜 Kafka는 소비한 메시지를 즉시 지우지 않고, 브로커가 아닌 컨슈머가 Offset을 쥐고 Pull 방식으로 읽는 구조를 택했을까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · PULL MODEL",
        title: "컨슈머 주도 Pull & 자연스러운 Backpressure",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "브로커가 밀어내는 Push 대신 컨슈머가 자신의 처리 여력만큼 `poll()`로 배치 단위를 당겨옵니다.",
        backendImpact:
          "트래픽 폭주 시에도 컨슈머가 OOM으로 뻗지 않고 처리 속도를 스스로 조절하며 소비할 수 있습니다.",
      },
      {
        label: "CONCEPT 02 · STATELESS BROKER",
        title: "브로커의 상태 추적 책임 제거",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "전통적 MQ는 메시지별 ACK/삭제 상태를 브로커가 추적하지만, Kafka 브로커는 누가 어디까지 읽었는지 추적하지 않습니다.",
        backendImpact:
          "브로커 부하 없이 수십 개 컨슈머 그룹이 동일한 토픽을 각자 다른 오프셋 위치에서 독립적으로 읽습니다.",
      },
      {
        label: "CONCEPT 03 · IMMUTABLE LOG",
        title: "Append-only 불변 로그와 Replay",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "메시지는 소비 후 삭제되지 않고 `retention.ms` / `retention.bytes` 동안 디스크 끝에 순차 추가됩니다.",
        backendImpact:
          "장애 복구나 신규 서비스 온보딩 시 Offset만 과거 시점으로 되돌려 이벤트를 완벽히 재처리(Replay)합니다.",
      },
      {
        label: "CONCEPT 04 · QUEUE VS STREAM",
        title: "라우팅 복잡도 vs 고처리량 스트리밍",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "RabbitMQ는 세밀한 Exchange 라우팅과 메시지 단위 TTL/우선순위에 강하고, Kafka는 대용량 순차 로그에 최적화되어 있습니다.",
        backendImpact:
          "단발성 작업 큐(이메일/이미지 변환)는 MQ도 훌륭하지만, 이벤트 소싱·CDC·다중 구독은 Kafka가 압도적입니다.",
      },
    ],
    comparisonTable: {
      title: "전통적 MQ(RabbitMQ 등) vs Apache Kafka 구조 비교",
      headers: ["비교 항목", "전통적 Message Queue", "Apache Kafka"],
      rows: [
        ["전송 방식", "브로커 주도 Push", "컨슈머 주도 Pull (`poll()`)"],
        ["메시지 수명", "ACK 확인 후 즉시 삭제", "불변 로그로 보관 주기(`retention`) 동안 유지"],
        ["다중 구독 & Replay", "소비 후 소멸되어 과거 재처리 불가", "컨슈머 그룹별 독립 Offset으로 자유로운 Replay"],
        ["브로커 상태", "Stateful (개별 메시지 상태 관리)", "Stateless (Append-only & Offset 조회)"],
      ],
    },
    kernelDeepDive: {
      title: "설계 철학의 전환: 큐가 아니라 분산 커밋 로그",
      lead: "Kafka가 디스크를 쓰고도 초당 수백만 건을 처리할 수 있는 이유는 랜덤 삭제와 상태 추적을 포기했기 때문입니다.",
      points: [
        {
          title: "1. 랜덤 삭제 비용 제거",
          detail:
            "큐 중간에서 메시지를 지우고 인덱스를 재정렬하는 대신, 항상 파일 끝에만 순차 쓰기(Append)를 수행해 디스크 헤드 이동을 없앱니다.",
        },
        {
          title: "2. Consumer Group 격리",
          detail:
            "결제·정산·분석 서비스가 서로 다른 속도로 같은 주문 토픽을 읽어도 서로의 Offset이나 소비량에 영향을 주지 않습니다.",
        },
        {
          title: "3. 장애 복구 시점 되감기",
          detail:
            "컨슈머 버그로 잘못된 집계가 나갔더라도 코드를 고친 뒤 `--reset-offsets --to-datetime`으로 특정 시점부터 다시 계산할 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "컨슈머 그룹 오프셋을 과거 시점으로 되돌려 Replay 실행",
      language: "bash",
      code: `# 1) 장애가 시작된 시각으로 오프셋 재설정 (Dry-run 확인 후 --execute)
kafka-consumer-groups.sh --bootstrap-server localhost:9092 \\
  --group settlement-worker \\
  --topic order.events \\
  --reset-offsets --to-datetime 2026-12-29T01:00:00.000 \\
  --execute`,
      explanation:
        "메시지가 삭제되지 않고 디스크 세그먼트에 보존되어 있으므로, 컨슈머 오프셋만 되감아도 장애 구간의 이벤트를 안전하게 재처리할 수 있습니다.",
    },
    realWorldSystems: {
      title: "도메인별 브로커 선택 기준",
      headers: ["요구사항", "적합한 선택", "선택 근거"],
      rows: [
        ["다중 마이크로서비스 이벤트 팬아웃", "Apache Kafka", "그룹별 독립 Offset과 재처리(Replay)"],
        ["복잡한 라우팅 · 단발성 태스크 큐", "RabbitMQ / SQS", "메시지 단위 ACK, 지연 큐, 우선순위 지원"],
        ["초당 수십만 건 로그 · CDC 파이프라인", "Apache Kafka", "순차 디스크 I/O + Zero-copy 압도적 처리량"],
      ],
    },
    deepRecalls: [
      {
        question: "트래픽이 10배 폭주했을 때 Push 모델 브로커와 Pull 모델 Kafka 중 어느 쪽이 컨슈머 보호에 유리하며 그 이유는 무엇인가요?",
        hint: "누가 전송 속도의 주도권을 쥐고 있는지 비교하세요.",
        answer: "Pull 모델인 Kafka가 유리합니다. 컨슈머가 자기 스레드·메모리 여력에 맞게 `poll(timeout)`으로 가져올 양(`max.poll.records`)을 스스로 조절하므로 브로커에 Lag가 쌓일 뿐 컨슈머가 폭주로 죽지 않습니다.",
        backendTakeaway: "Consumer Lag는 장애의 원인이 아니라 백프레셔가 정상 동작하고 있다는 완충 신호입니다.",
      },
      {
        question: "신규 통계 서비스가 추가되어 지난 3일간의 주문 이벤트를 처음부터 모두 읽어야 한다면, 전통적 MQ와 Kafka는 어떻게 다를까요?",
        answer: "전통적 MQ는 이미 기존 서비스가 소비하며 메시지가 삭제되어 재처리가 불가능하지만, Kafka는 새 `group.id`로 `auto.offset.reset=earliest`를 주면 보관 주기(예: 7일) 내 데이터를 처음부터 끝까지 읽을 수 있습니다.",
        backendTakeaway: "토픽 보관 주기(`retention.ms`)는 장애 복구 골든타임과 신규 구독 요구사항을 기준으로 산정합니다.",
      },
    ],
    backToChapterId: "ch1-log-storage-io",
  },
  {
    slug: "slide-03-partitions-segments-index",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 3,
    imagePath: "/images/kafka-slides/tvr-slide-03.jpg",
    title: "논리적 뷰(Topic & Partitions)와 물리적 뷰(Disk Segments)",
    subtitle:
      "Topic은 Partition으로 쪼개져 수평 확장되고, 각 Partition은 `.log`/`.index`/`.timeindex` 세그먼트와 Sparse Index 이진 탐색으로 동작한다.",
    readingMinutes: 6,
    coreQuestion:
      "수십 GB가 쌓인 파티션에서 특정 Offset이나 특정 시각의 메시지를 어떻게 O(1)/O(log N) 수준으로 즉시 찾아내고 오래된 데이터를 지울까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · PARTITION",
        title: "순서 보장과 병렬 확장의 단위",
        sharedOrIsolated: "공유 (Shared)",
        summary: "단일 파티션 내부에서는 Offset 순서가 엄격히 보장되며, 토픽은 여러 파티션으로 나뉘어 브로커에 분산됩니다.",
        backendImpact: "같은 주문 ID(`orderId`)를 파티션 키로 넣으면 해당 주문의 상태 전이 이벤트는 항상 순서를 지킵니다.",
      },
      {
        label: "CONCEPT 02 · SEGMENT SPLIT",
        title: "1GB Segment 분할과 O(1) 삭제",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "파티션은 `log.segment.bytes`(기본 1GB)마다 새 파일로 굴려(Roll) 저장되며 만료 시 파일 단위로 통째 삭제합니다.",
        backendImpact: "거대한 파일 앞부분을 잘라내는 I/O 스파이크 없이 보존 기한 지난 세그먼트를 즉시 `unlink`합니다.",
      },
      {
        label: "CONCEPT 03 · SPARSE INDEX",
        title: "4KB 간격 희소 인덱스(`.index`)",
        sharedOrIsolated: "커널 메타데이터",
        summary: "모든 메시지가 아닌 `log.index.interval.bytes`(4KB)마다 상대 Offset과 물리 바이트 Position을 매핑합니다.",
        backendImpact: "인덱스 파일 크기를 극도로 작게 유지해 OS Page Cache에 통째로 올려두고 이진 탐색합니다.",
      },
      {
        label: "CONCEPT 04 · TIMEINDEX",
        title: "타임스탬프 인덱스(`.timeindex`)",
        sharedOrIsolated: "커널 메타데이터",
        summary: "`(timestamp → relative offset)` 매핑을 보관해 특정 시각 기준 오프셋 탐색을 지원합니다.",
        backendImpact: "장애 발생 시각 기준으로 `offsetsForTimes()`나 `--to-datetime` Replay 시 즉시 시작 오프셋을 찾습니다.",
      },
    ],
    comparisonTable: {
      title: "파티션 세그먼트 3종 파일 역할 비교",
      headers: ["파일 확장자", "저장 내용", "탐색/삭제 특성"],
      rows: [
        [".log", "실제 레코드 배치(키·값·헤더·타임스탬프)", "끝에만 순차 Append, Seek 후 짧은 순차 스캔"],
        [".index", "상대 Offset → `.log` 물리 바이트 위치", "4KB 간격 Sparse Index, 메모리 이진 탐색 O(log N)"],
        [".timeindex", "레코드 Timestamp → 상대 Offset", "시간 기반 Replay 및 세그먼트 Retention 만료 판단"],
      ],
    },
    kernelDeepDive: {
      title: "세그먼트 Seek 경로와 Active Segment 규칙",
      lead: "오직 현재 쓰기가 일어나는 최신 세그먼트 1개만 Active Segment이며, 과거 세그먼트는 읽기 전용(Immutable)으로만 쓰입니다.",
      points: [
        {
          title: "1. Active Segment 보호",
          detail: "현재 활성 세그먼트는 compaction이나 retention 삭제 대상에서 제외되며, 크기/시간 임계치 도달 시 새 세그먼트로 롤링됩니다.",
        },
        {
          title: "2. 2단계 Seek 절차",
          detail: "Offset `1042` 조회 시 ① 세그먼트 목록에서 시작 Offset 이진 탐색 → ② 해당 `.index` 이진 탐색으로 근접 물리 위치 획득 → ③ `.log` 순차 스캔.",
        },
        {
          title: "3. 파티션 수 산정의 주의점",
          detail: "파티션마다 파일 디스크립터(3종 × 세그먼트 수)가 열리므로 무작정 수천 개 파티션을 만들면 브로커 FD 고갈과 장애 복구 지연이 발생합니다.",
        },
      ],
    },
    codeExample: {
      title: "디스크 세그먼트 파일 및 `.index` 덤프 확인 명령",
      language: "bash",
      code: `# 특정 파티션 디렉토리 내 세그먼트 3종 파일 확인
ls -lh /var/lib/kafka/data/order.events-0/
# 00000000000000000000.index
# 00000000000000000000.log
# 00000000000000000000.timeindex

# DumpLogSegments로 Sparse Index 엔트리 확인
kafka-run-class.sh kafka.tools.DumpLogSegments \\
  --files /var/lib/kafka/data/order.events-0/00000000000000000000.index`,
      explanation:
        "파일명의 20자리 숫자는 해당 세그먼트의 시작 Base Offset을 뜻합니다. 이 이름만 보고도 어떤 세그먼트 파일을 열어야 하는지 즉시 알 수 있습니다.",
    },
    realWorldSystems: {
      title: "토픽 파티션 키 설계 패턴",
      headers: ["도메인", "파티션 키", "보장되는 불변식"],
      rows: [
        ["주문·결제 상태 전이", "`orderId`", "생성 → 결제 → 취소 순서 역전 방지"],
        ["IoT 센서 텔레메트리", "`deviceId`", "디바이스별 시계열 순서 유지"],
        ["대규모 로그 적재", "`null` (Sticky Partitioner)", "순서 무관, 배치 효율과 브로커 균등 분산 극대화"],
      ],
    },
    deepRecalls: [
      {
        question: "Kafka가 `.index` 파일에 모든 메시지를 다 기록하지 않고 4KB마다 1건씩(Sparse Index)만 기록하는 이유는 무엇인가요?",
        answer: "인덱스 크기를 수 MB 이내로 줄여 RAM(Page Cache)에 상주시킬 수 있고, 이진 탐색으로 4KB 이내 근접 위치까지 바로 뛴 뒤 `.log`를 순차 스캔하는 비용이 디스크 탐색에서 사실상 0에 가깝기 때문입니다.",
        backendTakeaway: "작은 인덱스로 메모리에 올리고 디스크는 순차 읽기만 태우는 전형적인 스토리지 엔진 최적화입니다.",
      },
      {
        question: "보관 기간이 지난 데이터를 지울 때 왜 세그먼트 분할이 필수적인가요?",
        answer: "단일 파일에서 앞부분 레코드만 지우려면 파일 전체를 다시 쓰거나 복사해야 하지만, 1GB 세그먼트로 쪼개 두면 만료된 세그먼트 파일만 OS에서 통째로 삭제(`unlink`)해 O(1)로 공간이 회수됩니다.",
        backendTakeaway: "Active Segment가 아직 1GB가 안 찼는데 retention이 지나도 삭제되지 않는다면 `segment.ms`를 점검해야 합니다.",
      },
    ],
    backToChapterId: "ch1-log-storage-io",
  },
  {
    slug: "slide-04-zero-copy-page-cache",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 4,
    imagePath: "/images/kafka-slides/tvr-slide-04.jpg",
    title: "전통적 I/O vs Kafka Zero-copy DMA (`sendfile()`)",
    subtitle:
      "유저 공간(JVM) 복사를 생략하고 커널 Page Cache에서 네트워크 NIC로 직접 전송해 Context Switch와 CPU 낭비를 절반으로 줄인다.",
    readingMinutes: 6,
    coreQuestion:
      "Kafka 브로커는 왜 JVM 힙 메모리를 작게(4~6GB) 두고 남는 RAM을 전부 OS Page Cache에 맡길까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · TRADITIONAL I/O",
        title: "전통적 4회 복사 · 4회 Context Switch",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "디스크 → 커널 버퍼 → 유저(JVM) 버퍼 → 소켓 버퍼 → NIC로 4번 복사되며 유저↔커널 모드 전환이 4번 일어납니다.",
        backendImpact: "초당 수백 MB를 전송하면 실제 비즈니스 로직이 없어도 메모리 대역폭과 CPU가 복사 작업에 소진됩니다.",
      },
      {
        label: "CONCEPT 02 · SENDFILE ZERO-COPY",
        title: "`sendfile()` 2회 DMA · 2회 Context Switch",
        sharedOrIsolated: "공유 (Shared)",
        summary: "데이터를 가공할 필요가 없는 브로커는 JVM 유저 공간을 건너뛰어 커널 Page Cache에서 NIC로 직접 DMA 전송합니다.",
        backendImpact: "컨슈머가 최신 데이터를 따라갈 때는 Page Cache Hit가 발생해 디스크 I/O조차 없이 메모리 속도로 직송됩니다.",
      },
      {
        label: "CONCEPT 03 · PAGE CACHE",
        title: "JVM Heap 대신 OS Page Cache 위임",
        sharedOrIsolated: "공유 (Shared)",
        summary: "JVM 힙에 객체를 쌓으면 GC Pause가 터지지만, OS Page Cache는 바이트 그대로 캐싱해 GC 부담이 0입니다.",
        backendImpact: "브로커 재시작 후에도 JVM 힙은 초기화되지만 OS Page Cache는 살아남아 캐시 워밍이 유지됩니다.",
      },
      {
        label: "CONCEPT 04 · TLS TRADE-OFF",
        title: "TLS 암호화 시 Zero-copy 우회 제약",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "브로커가 TLS 암호화를 직접 수행하면 유저 공간에서 평문을 읽어 암호화해야 하므로 `sendfile()`이 꺼집니다.",
        backendImpact: "보안 요구사항에 따라 내부망 평문 유지 또는 kTLS·프록시 TLS 종단 여부를 성능 테스트로 결정합니다.",
      },
    ],
    comparisonTable: {
      title: "전통적 `read()/write()` vs Kafka `sendfile()` 커널 비용 비교",
      headers: ["항목", "전통적 I/O (`read` + `write`)", "Kafka Zero-copy (`sendfile`)"],
      rows: [
        ["데이터 복사 횟수", "4회 (DMA 2회 + CPU 복사 2회)", "2회 (DMA 2회 · CPU 복사 0회)"],
        ["Context Switch", "4회 (User ↔ Kernel 왕복)", "2회 (호출 & 반환)"],
        ["JVM Heap / GC 영향", "유저 버퍼 할당으로 GC 부담 증가", "JVM 우회로 GC 영향 없음"],
      ],
    },
    kernelDeepDive: {
      title: "커널 Page Cache와 Write-Back의 조화",
      lead: "Producer가 쓴 데이터는 먼저 OS Page Cache에 올라가고, 실시간 Consumer가 바로 그 Page Cache를 `sendfile()`로 읽어가므로 디스크를 한 번도 안 읽을 수 있습니다.",
      points: [
        {
          title: "1. Read-ahead & Sequential I/O",
          detail: "OS 커널은 순차 읽기 패턴을 감지하면 다음 블록을 미리 Page Cache에 올려두며(Read-ahead), 현대 NVMe/HDD 모두 순차 I/O는 랜덤 I/O보다 수십~수백 배 빠릅니다.",
        },
        {
          title: "2. `log.flush`를 기본값에 두는 이유",
          detail: "매 메시지마다 `fsync()`를 강제하면 처리량이 급락합니다. Kafka는 OS의 비동기 Dirty Page Flush + 다수 브로커 ISR 복제로 내구성과 속도를 동시에 잡습니다.",
        },
        {
          title: "3. Consumer Lag와 Page Cache Miss",
          detail: "Consumer Lag가 수 시간씩 밀려 Page Cache에서 밀려난 오래된 세그먼트를 읽기 시작하면 갑자기 디스크 Read I/O가 급증하며 클러스터 전체가 느려질 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "브로커 JVM Heap 최소화 및 OS Page Cache 확보 설정",
      language: "bash",
      code: `# 64GB RAM 브로커 기준: JVM Heap은 6GB로 제한하고 ~58GB를 OS Page Cache로 양보
export KAFKA_HEAP_OPTS="-Xms6g -Xmx6g"
export KAFKA_JVM_PERFORMANCE_OPTS="-XX:+UseG1GC -XX:MaxGCPauseMillis=20 -XX:InitiatingHeapOccupancyPercent=35"`,
      explanation:
        "Kafka 브로커의 성능 튜닝 제1원칙은 힙을 키우는 것이 아니라 GC 멈춤을 줄이고 OS Page Cache 공간을 최대로 남기는 것입니다.",
    },
    realWorldSystems: {
      title: "Zero-copy가 깨지는 실무 상황",
      headers: ["상황", "Zero-copy 동작 여부", "대응 전략"],
      rows: [
        ["평문 TCP + 동일 메시지 포맷", "100% 동작", "최대 처리량 유지"],
        ["Broker ↔ Consumer TLS 활성화", "비활성화 (유저 공간 암호화)", "신뢰 VPC 내부 평문 또는 kTLS 검토"],
        ["Producer/Consumer 압축 코덱 불일치", "재압축으로 CPU 소모", "엔드투엔드 코덱(`zstd`/`lz4`) 통일"],
      ],
    },
    deepRecalls: [
      {
        question: "Consumer Lag가 평소에 0일 때는 문제없다가, 5시간 밀린 컨슈머가 갑자기 따라잡기 시작하자 브로커 디스크 Read IOPS가 치솟는 이유는 무엇일까요?",
        answer: "Lag가 없을 때는 방금 Producer가 쓴 데이터가 OS Page Cache에 살아 있어 디스크 접근 없이 `sendfile()`로 바로 나갔지만, 5시간 전 데이터는 Page Cache에서 이미 밀려나(Evict) 디스크에서 직접 퍼 올려야 하기 때문입니다.",
        backendTakeaway: "오래 밀린 컨슈머 복구 시에는 `fetch.max.bytes`나 읽기 스로틀링으로 브로커 디스크 포화를 막아야 합니다.",
      },
      {
        question: "64GB 서버에서 Kafka 브로커 `-Xmx`를 48GB로 잡으면 왜 오히려 성능이 떨어질까요?",
        answer: "Kafka는 메시지를 JVM 힙에 캐싱하지 않고 OS Page Cache를 쓰기 때문입니다. 힙을 48GB로 잡으면 Page Cache가 16GB로 줄어 디스크 캐시 적중률이 떨어지고, 큰 힙의 GC Pause만 길어집니다.",
        backendTakeaway: "브로커 힙은 4~6GB가 정석입니다.",
      },
    ],
    backToChapterId: "ch1-log-storage-io",
  },
  {
    slug: "slide-05-producer-batching-pipeline",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 5,
    imagePath: "/images/kafka-slides/tvr-slide-05.jpg",
    title: "Producer 내부 파이프라인 & Batching 최적화",
    subtitle:
      "`send()` 호출 후 Serializer, Partitioner, RecordAccumulator 배치 버퍼, Sender I/O 스레드로 이어지는 비동기 전송 구조를 해부한다.",
    readingMinutes: 6,
    coreQuestion:
      "Producer에서 `send()`를 호출하면 즉시 네트워크 패킷이 날아갈까, 아니면 메모리 배치 버퍼에서 어떻게 모였다가 전송될까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · RECORD ACCUMULATOR",
        title: "파티션별 Deque 버퍼와 배칭",
        sharedOrIsolated: "공유 (Shared)",
        summary: "호출 스레드는 직렬화·파티션 결정 후 `RecordAccumulator`의 파티션별 배치 큐에 레코드를 넣고 즉시 반환합니다.",
        backendImpact: "네트워크 왕복을 건마다 하지 않고 수백 건을 한 덩어리로 묶어 압축 효율과 처리량을 극대화합니다.",
      },
      {
        label: "CONCEPT 02 · BATCH.SIZE & LINGER.MS",
        title: "크기(`batch.size`) vs 대기(`linger.ms`)",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "`batch.size`가 차거나 `linger.ms` 대기 시간이 만료되면 Sender 스레드가 배치를 꺼내 브로커로 보냅니다.",
        backendImpact: "`linger.ms=5~20`만 줘도 극소량 지연 추가만으로 네트워크 RPC 수와 브로커 CPU를 수 배 절감합니다.",
      },
      {
        label: "CONCEPT 03 · SENDER & IN-FLIGHT",
        title: "Sender 백그라운드 스레드 & 파이프라이닝",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "단일 Sender 스레드가 브로커별 연결로 배치를 비동기 전송하고 `max.in.flight.requests.per.connection`만큼 병렬 유지합니다.",
        backendImpact: "`enable.idempotence=true`일 때는 `max.in.flight <= 5`까지 순서를 유지하며 높은 처리량을 냅니다.",
      },
      {
        label: "CONCEPT 04 · BUFFER EXHAUSTION",
        title: "`buffer.memory` 고갈과 `max.block.ms`",
        sharedOrIsolated: "커널 메타데이터",
        summary: "브로커 장애로 전송이 막혀 `buffer.memory`(기본 32MB)가 꽉 차면 호출 스레드가 `max.block.ms` 동안 블로킹됩니다.",
        backendImpact: "웹 API 스레드에서 `send()`를 호출할 때는 `max.block.ms`를 짧게 잡아야 전체 WAS가 멈추지 않습니다.",
      },
    ],
    comparisonTable: {
      title: "Producer 핵심 튜닝 파라미터 트레이드오프",
      headers: ["파라미터", "기본값", "튜닝 방향과 효과"],
      rows: [
        ["`batch.size`", "16KB", "64KB~128KB로 상향 시 고트래픽 압축률·처리량 상승"],
        ["`linger.ms`", "0ms", "5~20ms 설정 시 배치 채움률 극대화 (미세한 지연 증가)"],
        ["`compression.type`", "none", "`lz4` 또는 `zstd`로 네트워크/디스크 대역폭 50~70% 절감"],
        ["`enable.idempotence`", "true (3.x)", "PID+Seq로 재시도 중복 제거 및 파티션 내 순서 보장"],
      ],
    },
    kernelDeepDive: {
      title: "Sticky Partitioner와 압축의 시너지",
      lead: "키가 `null`인 메시지를 Round-Robin으로 1건씩 흩뿌리면 배치가 안 차지만, Sticky Partitioner는 한 배치(16KB)가 찰 때까지 같은 파티션에 몰아넣은 뒤 전환합니다.",
      points: [
        {
          title: "1. Sticky Partitioner 동작",
          detail: "배치 하나가 가득 차거나 전송될 때까지 동일 파티션으로 레코드를 모아 배치 효율과 압축률을 함께 끌어올립니다.",
        },
        {
          title: "2. 배치 단위 압축",
          detail: "레코드 1건이 아니라 수십~수백 건이 묶인 `RecordBatch` 전체를 한꺼번에 `zstd`/`lz4` 압축하므로 중복 키·필드명이 크게 줄어듭니다.",
        },
        {
          title: "3. 절대 `send().get()` 남용 금지",
          detail: "요청마다 `.get()`으로 동기 대기하면 `RecordAccumulator` 배칭이 무력화되어 처리량이 1/100로 떨어집니다. 비동기 콜백이나 배치 전송을 쓰세요.",
        },
      ],
    },
    codeExample: {
      title: "고처리량·무손실 Kafka Producer 설정 (Spring / Java)",
      language: "java",
      code: `Properties props = new Properties();
props.put(ProducerConfig.ACKS_CONFIG, "all");
props.put(ProducerConfig.ENABLE_IDEMPOTENCE_CONFIG, true);
props.put(ProducerConfig.BATCH_SIZE_CONFIG, 65536);       // 64KB 배치
props.put(ProducerConfig.LINGER_MS_CONFIG, 10);           // 10ms 배칭 대기
props.put(ProducerConfig.COMPRESSION_TYPE_CONFIG, "lz4"); // 빠른 배치 압축
props.put(ProducerConfig.MAX_BLOCK_MS_CONFIG, 3000);      // 버퍼 고갈 시 3초 Fail-Fast`,
      explanation:
        "`acks=all`과 `enable.idempotence=true`로 안정성을 챙기면서도 `batch.size=64KB`, `linger.ms=10`, `lz4` 압축으로 높은 처리량을 동시에 확보하는 표준 설정입니다.",
    },
    realWorldSystems: {
      title: "워크로드별 Producer 프리셋",
      headers: ["시나리오", "linger.ms / batch", "acks / 압축"],
      rows: [
        ["결제·주문 원장 이벤트", "`linger.ms=5`, `batch=32KB`", "`acks=all`, `idempotence=true`, `lz4`"],
        ["클릭스트림·로그 대량 수집", "`linger.ms=50`, `batch=256KB`", "`acks=1`, `zstd`"],
        ["초저지연 실시간 알림", "`linger.ms=0`, `batch=16KB`", "`acks=1` 또는 `all`, `none`/`lz4`"],
      ],
    },
    deepRecalls: [
      {
        question: "비즈니스 로직에서 `producer.send(record).get()`을 루프 안에서 건마다 호출하면 왜 처리량이 급락할까요?",
        answer: "매 건마다 브로커 ACK가 올 때까지 호출 스레드가 멈추므로 다음 레코드가 `RecordAccumulator`에 쌓이지 못해 배칭(`batch.size`, `linger.ms`) 효과가 완전히 사라지기 때문입니다.",
        backendTakeaway: "콜백으로 비동기 오류를 처리하거나 Outbox 배치를 활용해 파이프라인을 막지 않아야 합니다.",
      },
      {
        question: "Kafka 브로커 장애로 연결이 끊겼을 때 웹 API 서버 전체가 함께 멈추지 않으려면 어떤 Producer 설정을 줄여야 할까요?",
        answer: "`max.block.ms`(기본 60,000ms)입니다. `buffer.memory`가 찼을 때 60초씩 톰캣 스레드를 붙잡아 두지 않도록 2~3초 수준으로 낮춰 빠르게 예외를 내고 Fallback/Outbox로 넘겨야 합니다.",
        backendTakeaway: "외부 연동의 모든 대기 시간은 상한(`max.block.ms`, `delivery.timeout.ms`)을 짧고 명확히 지정합니다.",
      },
    ],
    backToChapterId: "ch2-producer-isr-kraft",
  },
  {
    slug: "slide-06-isr-replication-durability",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 6,
    imagePath: "/images/kafka-slides/tvr-slide-06.jpg",
    title: "Replication, ISR & 내구성 골든 조합",
    subtitle:
      "Leader-Follower 복제 구조와 ISR(In-Sync Replicas), High Watermark(HW), 그리고 `RF=3 · min.isr=2 · acks=all`의 의미를 해부한다.",
    readingMinutes: 6,
    coreQuestion:
      "Producer에 `acks=all`만 켜두면 브로커 장애 시에도 절대 메시지 유실이 없을까? 왜 `min.insync.replicas=2`가 반드시 짝을 이뤄야 할까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · LEADER & ISR",
        title: "Leader 전담 & ISR(동기화 완료 집합)",
        sharedOrIsolated: "공유 (Shared)",
        summary: "모든 읽기와 쓰기는 Leader 파티션이 담당하고, 지연 없이 따라오는 Follower들만 ISR 집합에 남습니다.",
        backendImpact: "느리거나 멈춘 Follower는 `replica.lag.time.max.ms` 초과 시 ISR에서 빠져 전체 쓰기 지연을 막습니다.",
      },
      {
        label: "CONCEPT 02 · HIGH WATERMARK",
        title: "High Watermark(HW)와 소비 가시성",
        sharedOrIsolated: "커널 메타데이터",
        summary: "ISR에 속한 모든 Follower가 복제를 끝낸 최대 Offset을 HW라 부르며, 컨슈머는 HW 이전 메시지만 읽을 수 있습니다.",
        backendImpact: "Leader가 갑자기 죽어 새 Leader가 선출되어도 이미 컨슈머가 읽은 메시지가 사라지는 현상을 막습니다.",
      },
      {
        label: "CONCEPT 03 · GOLDEN RULE",
        title: "골든 조합: `RF=3 · min.isr=2 · acks=all`",
        sharedOrIsolated: "공유 (Shared)",
        summary: "브로커 1대가 죽어도 남은 2대로 쓰기(가용성)를 이어가고, 최소 2곳에 기록되므로 1대 영구 손실에도 데이터(내구성)를 지킵니다.",
        backendImpact: "브로커 2대가 동시에 죽으면 `NotEnoughReplicasException`을 내어 유실 위험이 있는 쓰기를 차단합니다(CP 선택).",
      },
      {
        label: "CONCEPT 04 · UNCLEAN ELECTION",
        title: "`unclean.leader.election.enable=false`",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "ISR이 모두 죽었을 때 뒤처진 Follower를 강제로 Leader로 올리지 않도록 막아 데이터 유실·역전을 차단합니다.",
        backendImpact: "최신 Kafka 기본값은 `false`이며, 금융·결제 토픽에서는 절대 `true`로 켜지 않습니다.",
      },
    ],
    comparisonTable: {
      title: "`acks` 옵션별 내구성·지연 시간 비교",
      headers: ["acks 값", "ACK 시점", "유실 위험 및 용도"],
      rows: [
        ["`acks=0`", "전송 즉시 성공 간주 (응답 미대기)", "유실 가능성 높음 · 단순 메트릭/로그"],
        ["`acks=1`", "Leader 로컬 쓰기 직후 응답", "Leader 복제 전 사망 시 유실 가능 · 일반 이벤트"],
        ["`acks=all` (-1)", "ISR 모든 레플리카 기록 후 응답", "`min.insync.replicas=2` 이상과 조합 시 무손실 보장"],
      ],
    },
    kernelDeepDive: {
      title: "왜 `acks=all` 단독으로는 무손실이 깨지는가",
      lead: "`acks=all`의 'all'은 클러스터 전체 브로커가 아니라 '현재 ISR에 남아있는 레플리카 전부'를 뜻합니다.",
      points: [
        {
          title: "1. ISR이 1개(Leader 혼자)로 줄어든 상태",
          detail: "Follower 2대가 네트워크 단절로 ISR에서 빠졌는데 `min.insync.replicas=1`(기본값)이라면, `acks=all`도 Leader 혼자 쓰고 즉시 성공을 반환해 사실상 `acks=1`과 똑같이 유실 위험에 노출됩니다.",
        },
        {
          title: "2. `min.insync.replicas=2`의 방어선",
          detail: "최소 2개 레플리카가 살아있어야 쓰기를 허용하므로, `acks=all`이 항상 최소 2대(Leader + Follower 1대 이상)에 복제됨을 수학적으로 보장합니다.",
        },
        {
          title: "3. `RF=3, min.isr=3`을 쓰지 않는 이유",
          detail: "`min.isr`을 3으로 잡으면 브로커 1대만 롤링 재시작해도 모든 쓰기가 멈춥니다. 따라서 `RF=3, min.isr=2`가 1대 장애 허용과 무손실의 황금 균형입니다.",
        },
      ],
    },
    codeExample: {
      title: "무손실 핵심 토픽 생성 시 내구성 골든 옵션 지정",
      language: "bash",
      code: `kafka-topics.sh --bootstrap-server localhost:9092 \\
  --create --topic payment.ledger.events \\
  --partitions 6 \\
  --replication-factor 3 \\
  --config min.insync.replicas=2 \\
  --config unclean.leader.election.enable=false`,
      explanation:
        "토픽 레벨에서 `min.insync.replicas=2`를 명시하고 Producer에서 `acks=all`을 쓰면 브로커 1대 장애 시 무중단·무손실을 동시에 달성합니다.",
    },
    realWorldSystems: {
      title: "장애 시나리오별 클러스터 동작 (`RF=3, min.isr=2, acks=all`)",
      headers: ["장애 상황", "현재 ISR 수", "쓰기/읽기 동작"],
      rows: [
        ["정상 상태", "3", "정상 쓰기·읽기"],
        ["브로커 1대 다운", "2 (>= min.isr)", "정상 쓰기·읽기 계속 (고가용성 유지)"],
        ["브로커 2대 다운", "1 (< min.isr)", "쓰기 거부(`NotEnoughReplicas`), 유실 원천 차단"],
      ],
    },
    deepRecalls: [
      {
        question: "브로커 3대(`RF=3`) 환경에서 `min.insync.replicas`를 3으로 올리면 운영 중 어떤 사고가 터질까요?",
        answer: "브로커 패치나 롤링 재시작으로 1대만 내려가도 `ISR(2) < min.isr(3)`이 되어 해당 토픽의 모든 Producer 쓰기가 `NotEnoughReplicasException`으로 전면 중단됩니다.",
        backendTakeaway: "항상 `replication.factor - 1` 이하(3대 기준 `2`)로 `min.insync.replicas`를 설정합니다.",
      },
      {
        question: "컨슈머가 아직 Follower에 복제되지 않은 Leader의 최신 메시지를 읽지 못하도록 막는 커서는 무엇인가요?",
        answer: "**High Watermark(HW)**입니다. 모든 ISR 레플리카가 복제를 마친 Offset까지만 HW가 전진하며, 컨슈머는 HW 이전 레코드만 조회할 수 있습니다.",
        backendTakeaway: "HW 덕분에 Leader 장애 교체 시에도 컨슈머 관점의 데이터 롤백(Dirty Read)이 발생하지 않습니다.",
      },
    ],
    backToChapterId: "ch2-producer-isr-kraft",
  },
  {
    slug: "slide-07-kraft-metadata-quorum",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 7,
    imagePath: "/images/kafka-slides/tvr-slide-07.jpg",
    title: "ZooKeeper에서 KRaft(`__cluster_metadata`)로의 아키텍처 진화",
    subtitle:
      "외부 ZooKeeper 의존성을 제거하고 Raft 합의 기반 내부 메타데이터 토픽으로 단일화해 파티션 확장성과 장애 복구 속도를 끌어올렸다.",
    readingMinutes: 5,
    coreQuestion:
      "Kafka 3.x / 4.x가 오랫동안 함께 써온 ZooKeeper를 왜 과감히 버리고 KRaft를 도입했을까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · SPLIT-BRAIN & SYNC",
        title: "기존 ZooKeeper + Controller 이원화 한계",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "메타데이터가 ZooKeeper와 Active Controller 메모리에 나뉘어 있어 동기화 지연·Split-Brain 위험과 2중 운영 부담이 있었습니다.",
        backendImpact: "Active Controller 장애 시 새 컨트롤러가 수만 개 파티션 상태를 ZK에서 다시 읽어오는 데 수십 초~수 분이 걸렸습니다.",
      },
      {
        label: "CONCEPT 02 · KRAFT QUORUM",
        title: "Raft 기반 내장 메타데이터 쿼럼",
        sharedOrIsolated: "공유 (Shared)",
        summary: "Controller 노드들이 Raft 프로토콜로 합의를 이루고 모든 클러스터 상태를 `__cluster_metadata` 토픽에 로그로 저장합니다.",
        backendImpact: "외부 ZooKeeper 클러스터 구축·모니터링이 사라져 배포·운영 복잡도가 절반으로 줄었습니다.",
      },
      {
        label: "CONCEPT 03 · FAST FAILOVER",
        title: "스냅샷 + 이벤트 기반 밀리초 장애 복구",
        sharedOrIsolated: "공유 (Shared)",
        summary: "Standby Controller들이 `__cluster_metadata` 로그를 실시간으로 복제해 메모리에 최신 상태를 warm 상태로 유지합니다.",
        backendImpact: "Active Controller가 죽어도 Standby가 밀리초~수 초 내에 즉시 역할을 인계받습니다.",
      },
      {
        label: "CONCEPT 04 · SCALE LIMIT",
        title: "파티션 수백만 개 확장 가능",
        sharedOrIsolated: "공유 (Shared)",
        summary: "ZK 워치(Watch) 병목이 사라지면서 단일 클러스터에서 수십만~수백만 개 파티션을 안정적으로 관리할 수 있게 되었습니다.",
        backendImpact: "대규모 멀티테넌트 SaaS 플랫폼에서 테넌트별 토픽/파티션 확장이 한결 자유로워졌습니다.",
      },
    ],
    comparisonTable: {
      title: "ZooKeeper 모드 vs KRaft 모드 아키텍처 비교",
      headers: ["항목", "기존 ZooKeeper 기반", "KRaft (Kafka Raft)"],
      rows: [
        ["메타데이터 저장소", "외부 Apache ZooKeeper 앙상블", "내부 `__cluster_metadata` 토픽 (이벤트 로그)"],
        ["컨트롤러 페일오버", "ZK에서 전체 메타데이터 재로딩 (느림)", "Standby가 실시간 메모리 동기화 (즉시 전환)"],
        ["클러스터 파티션 한계", "약 20만 개 수준에서 ZK 병목", "수백만 개 이상으로 대폭 확장"],
        ["배포/운영 복잡도", "Kafka + ZooKeeper 별도 운영", "단일 Kafka 바이너리·단일 설정 체계"],
      ],
    },
    kernelDeepDive: {
      title: "Controller와 Broker 역할 분리 (Dedicated vs Combined)",
      lead: "KRaft에서는 노드의 `process.roles` 설정으로 `controller`, `broker`, 또는 둘 다(`broker,controller`)를 지정합니다.",
      points: [
        {
          title: "1. 운영 환경은 역할 분리 권장",
          detail: "트래픽 I/O가 몰리는 Broker 노드와 합의·메타데이터를 맡는 Controller 노드(홀수 3대/5대)를 분리해야 I/O 스파이크가 메타데이터 합의를 흔들지 않습니다.",
        },
        {
          title: "2. `__cluster_metadata` 스냅샷",
          detail: "메타데이터 로그가 무한히 커지지 않도록 주기적으로 메모리 상태 스냅샷(`.checkpoint`)을 생성해 재시작 시 복구 시간을 짧게 유지합니다.",
        },
        {
          title: "3. Kafka 4.0의 완전 제거",
          detail: "Kafka 3.3부터 프로덕션 준비(GA)가 되었고 Kafka 4.0부터는 ZooKeeper 지원이 완전히 제거되어 KRaft가 유일한 표준입니다.",
        },
      ],
    },
    codeExample: {
      title: "KRaft 전용 컨트롤러/브로커 핵심 설정 (`controller.properties`)",
      language: "yaml",
      code: `# KRaft Controller 전용 노드 설정 예시 (외부 ZooKeeper 불필요)
process.roles: controller
node.id: 1
controller.quorum.voters: 1@ctrl-1:9093,2@ctrl-2:9093,3@ctrl-3:9093
controller.listener.names: CONTROLLER
metadata.log.dir: /var/lib/kafka/kraft-metadata`,
      explanation:
        "`controller.quorum.voters`에 홀수(3대 또는 5대)의 Raft 투표 노드를 지정하면 과반수(`N/2 + 1`) 합의로 장애 허용 메타데이터 관리가 동작합니다.",
    },
    realWorldSystems: {
      title: "KRaft 노드 배치 전략",
      headers: ["환경", "process.roles 구성", "이유"],
      rows: [
        ["로컬/개발/소규모", "`broker,controller` (Combined 3대)", "최소 리소스로 클러스터 구성"],
        ["프로덕션 대용량", "Controller 3대 + Broker N대 분리", "디스크/네트워크 포화 시에도 Raft 쿼럼 안정성 보호"],
      ],
    },
    deepRecalls: [
      {
        question: "KRaft 환경에서 Controller 노드를 짝수(예: 2대, 4대)가 아니라 홀수(3대, 5대)로 두는 이유는 무엇인가요?",
        answer: "Raft 합의는 과반수(`N/2 + 1`) 정족수가 필요합니다. 3대는 1대 장애를 버티고(2/3), 4대도 똑같이 1대 장애만 버티므로(3/4 필요) 짝수 대수는 장애 허용 이득 없이 합의 비용만 늘립니다.",
        backendTakeaway: "분산 합의 쿼럼(KRaft, etcd, ZooKeeper)은 항상 `3` 또는 `5` 같은 홀수로 구성합니다.",
      },
      {
        question: "기존 ZooKeeper 방식에서 Active Controller가 죽었을 때 복구 시간이 길었던 근본 원인은 무엇인가요?",
        answer: "새로 선출된 Controller가 처음부터 ZooKeeper의 모든 브로커·토픽·파티션 상태를 다시 긁어와 로컬 메모리를 재구축해야 했기 때문입니다. KRaft에서는 Standby들이 이미 로그를 따라가며 메모리를 데워 두고 있어 즉시 인계됩니다.",
        backendTakeaway: "메타데이터 역시 이벤트 소싱(로그 기반 복제)으로 통합한 것이 KRaft의 핵심입니다.",
      },
    ],
    backToChapterId: "ch2-producer-isr-kraft",
  },
  {
    slug: "slide-08-consumer-parallelism-offset",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 8,
    imagePath: "/images/kafka-slides/tvr-slide-08.jpg",
    title: "Consumer Group 병렬성 & Offset Commit 함정",
    subtitle:
      "파티션 수 이상으로 컨슈머를 늘려도 유휴 상태가 되는 이유와, `enable.auto.commit=true`가 부르는 데이터 유실·중복 함정을 분석한다.",
    readingMinutes: 6,
    coreQuestion:
      "컨슈머 스레드를 10대로 늘렸는데 왜 4대만 일하고 6대는 놀고 있을까? 그리고 자동 오프셋 커밋은 언제 데이터를 잃어버릴까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · 1:1 OWNERSHIP",
        title: "파티션 수 = 컨슈머 그룹 최대 병렬성",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "같은 Consumer Group 안에서 하나의 파티션은 단 하나의 컨슈머 인스턴스에만 할당됩니다.",
        backendImpact: "토픽 파티션이 4개라면 컨슈머를 10대로 늘려도 6대는 유휴(Idle) 상태로 남습니다.",
      },
      {
        label: "CONCEPT 02 · AUTO COMMIT LOSS",
        title: "비동기 Auto Commit의 유실 함정",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "`enable.auto.commit=true`는 `poll()` 이후 처리 완료 여부와 무관하게 5초마다 백그라운드로 오프셋을 커밋합니다.",
        backendImpact: "메시지 100건 중 30건만 DB에 저장했는데 5초 타이머로 100번 오프셋이 커밋된 뒤 죽으면 나머지 70건이 영구 유실됩니다.",
      },
      {
        label: "CONCEPT 03 · MANUAL COMMIT",
        title: "수동 커밋 (`commitSync` / `commitAsync`)",
        sharedOrIsolated: "공유 (Shared)",
        summary: "`enable.auto.commit=false`로 두고 비즈니스 DB 처리가 성공적으로 끝난 직후에만 오프셋을 커밋합니다.",
        backendImpact: "중복 가능성은 남지만(At-least-once) 멱등 Consumer와 결합해 유실 제로 파이프라인을 구축합니다.",
      },
      {
        label: "CONCEPT 04 · POLL TIMEOUT",
        title: "`max.poll.interval.ms` 초과와 좀비 리밸런싱",
        sharedOrIsolated: "커널 메타데이터",
        summary: "배치 1건 처리가 너무 오래 걸려 다음 `poll()` 호출이 `max.poll.interval.ms`(기본 5분)를 넘기면 그룹에서 강제 추방됩니다.",
        backendImpact: "배치 크기를 줄이거나(`max.poll.records`) 무거운 외부 호출은 별도 워커/비동기로 처리 시간을 제한해야 합니다.",
      },
    ],
    comparisonTable: {
      title: "오프셋 커밋 전략 비교",
      headers: ["전략", "동작 방식", "장단점 및 권장 환경"],
      rows: [
        ["Auto Commit (`true`)", "주기적(`5초`) 백그라운드 커밋", "구현 간편하지만 장애 시 미처리 데이터 유실 위험"],
        ["Manual `commitSync()`", "처리 완료 후 브로커 응답까지 블로킹", "정확성 높으나 배치마다 RTT 대기 비용 발생"],
        ["Manual `commitAsync()` + 종료 시 `Sync`", "평소 비동기 커밋 + 리밸런스/종료 훅에 동기 커밋", "고성능과 안정성을 모두 잡는 실무 표준 패턴"],
      ],
    },
    kernelDeepDive: {
      title: "`__consumer_offsets` 내부 토픽과 커밋 레이스",
      lead: "컨슈머가 커밋한 오프셋 정보 역시 Kafka 클러스터 내부의 `__consumer_offsets` 토픽에 저장됩니다.",
      points: [
        {
          title: "1. 파티션 수는 줄일 수 없다",
          detail: "Kafka 토픽의 파티션은 늘릴 수는 있어도 줄일 수 없습니다. 또한 파티션을 늘리면 기존 키 해시(`hash(key) % N`) 매핑이 바뀌어 키별 순서가 일시 깨질 수 있습니다.",
        },
        {
          title: "2. Heartbeat 스레드 vs Poll 루프",
          detail: "생존 신고(`heartbeat.interval.ms`)는 백그라운드 스레드가 보내지만, 실제 처리 진행 여부는 메인 스레드의 `poll()` 간격(`max.poll.interval.ms`)으로 판단합니다.",
        },
        {
          title: "3. 중복과 유실의 비대칭",
          detail: "분산 시스템에서는 유실된 데이터는 복구가 불가능하므로, 처리 후 수동 커밋으로 At-least-once를 보장하고 멱등성(Idempotency)으로 중복을 거르는 것이 정석입니다.",
        },
      ],
    },
    codeExample: {
      title: "비동기 + 종료 시 동기 커밋 조합 (`commitAsync` + `commitSync`)",
      language: "java",
      code: `try {
    while (running) {
        ConsumerRecords<String, String> records = consumer.poll(Duration.ofMillis(500));
        for (ConsumerRecord<String, String> record : records) {
            processIdempotently(record); // DB 저장 등 비즈니스 로직 완료
        }
        consumer.commitAsync((offsets, ex) -> {
            if (ex != null) log.warn("Async commit failed, next poll will catch up: {}", offsets, ex);
        });
    }
} finally {
    try {
        consumer.commitSync(); // 정상 종료/리밸런싱 직전에는 반드시 동기 커밋
    } finally {
        consumer.close();
    }
}`,
      explanation:
        "평소에는 `commitAsync()`로 처리량을 끌어올리고, 리밸런스 리스너(`onPartitionsRevoked`)나 `finally` 종료 블록에서만 `commitSync()`를 호출해 마지막 오프셋을 안전하게 확정합니다.",
    },
    realWorldSystems: {
      title: "Consumer Lag 급증 시 점검 순서",
      headers: ["증상", "원인 후보", "해결 액션"],
      rows: [
        ["컨슈머 늘려도 Lag 안 줄어듦", "컨슈머 수 > 파티션 수", "파티션 증설 또는 컨슈머 배치 처리 속도 개선"],
        ["주기적 리밸런싱 + 중복 소비", "`max.poll.interval.ms` 초과", "`max.poll.records` 축소 또는 병목 외부 API 분리"],
        ["재시작마다 동일 메시지 재처리", "오프셋 커밋 누락/실패", "수동 커밋 위치 및 `onPartitionsRevoked` 점검"],
      ],
    },
    deepRecalls: [
      {
        question: "파티션이 6개인 토픽에서 Consumer Group A가 컨슈머 6대로 소비 중입니다. 여기에 컨슈머 2대를 더 붙이면 처리량이 오를까요?",
        answer: "오르지 않습니다. 한 파티션은 그룹 내 단 하나의 컨슈머만 읽을 수 있으므로 새로 붙은 2대는 아무 파티션도 받지 못한 채 유휴 상태가 됩니다.",
        backendTakeaway: "파티션 수보다 더 많은 병렬성이 필요하면 파티션을 늘리거나, 컨슈머 내부에서 키 순서를 해치지 않는 범위로 비동기 워커 스레드를 둡니다.",
      },
      {
        question: "`enable.auto.commit=true` 상태에서 메시지 10건을 처리하던 중 4번째 건에서 예외가 나고 프로세스가 죽었습니다. 어떤 조건에서 나머지 6건이 유실될까요?",
        answer: "직전 `poll()`로부터 `auto.commit.interval.ms`(5초)가 이미 지나 다음 `poll()`이나 타이머 시점에 10건 전체의 마지막 오프셋이 먼저 커밋되었다면, 재시작 후 11번째부터 읽어 4~10번이 유실됩니다.",
        backendTakeaway: "정합성이 필요한 서비스는 반드시 `enable.auto.commit=false`와 수동 커밋을 사용합니다.",
      },
    ],
    backToChapterId: "ch3-consumer-rebalancing",
  },
  {
    slug: "slide-09-rebalancing-eager-vs-cooperative",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 9,
    imagePath: "/images/kafka-slides/tvr-slide-09.jpg",
    title: "Rebalancing: Eager(Stop-the-World) vs Cooperative Sticky",
    subtitle:
      "배포나 스케일아웃 때 그룹 전체 소비가 멈추는 Eager 리밸런싱의 공포를 Cooperative Sticky와 Static Membership으로 해결하는 전략.",
    readingMinutes: 6,
    coreQuestion:
      "파드 1대만 롤링 배포로 재시작했는데 왜 전체 마이크로서비스의 Kafka 소비가 수십 초씩 얼어붙고 Lag 알람이 울릴까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · EAGER REBALANCE",
        title: "Eager (전부 반납 후 재할당)",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "기존 `Range`/`RoundRobin` 방식은 리밸런싱이 시작되면 그룹 내 모든 컨슈머가 가진 파티션을 전부 반납하고 멈춥니다.",
        backendImpact: "컨슈머 100대 중 1대만 재시작해도 나머지 99대까지 모두 소비를 멈추는 Stop-the-World가 발생합니다.",
      },
      {
        label: "CONCEPT 02 · COOPERATIVE STICKY",
        title: "Cooperative Sticky (점진적 무중단 이동)",
        sharedOrIsolated: "공유 (Shared)",
        summary: "전체 반납 없이 기존 파티션 소유권을 최대한 유지한 채, 재분배가 꼭 필요한 일부 파티션만 떼어내 다음 라운드에 넘깁니다.",
        backendImpact: "대부분의 파티션은 리밸런싱 도중에도 중단 없이 계속 메시지를 소비해 Lag 스파이크가 사라집니다.",
      },
      {
        label: "CONCEPT 03 · STATIC MEMBERSHIP",
        title: "`group.instance.id` 정적 멤버십",
        sharedOrIsolated: "커널 메타데이터",
        summary: "컨슈머에 고정 ID(`group.instance.id`)를 부여하면 `session.timeout.ms` 이내의 짧은 재시작 동안 리밸런싱 자체를 생략합니다.",
        backendImpact: "K8s 롤링 배포나 짧은 GC Pause 때 불필요한 파티션 이동을 원천 차단합니다.",
      },
      {
        label: "CONCEPT 04 · REVOKE LISTENER",
        title: "`ConsumerRebalanceListener`로 상태 정리",
        sharedOrIsolated: "공유 (Shared)",
        summary: "파티션을 뺏기기 직전(`onPartitionsRevoked`) 처리 완료한 오프셋을 동기 커밋해 중복 소비를 최소화합니다.",
        backendImpact: "메모리 버퍼링이나 로컬 상태 캐시를 쓰는 컨슈머라면 리스너 구현이 필수입니다.",
      },
    ],
    comparisonTable: {
      title: "Eager vs Cooperative Sticky vs Static Membership 비교",
      headers: ["전략", "중단 범위", "배포/장애 시 효과"],
      rows: [
        ["Eager (`RangeAssignor`)", "그룹 전체 모든 파티션 일시 정지", "롤링 배포마다 전체 Lag 급증"],
        ["`CooperativeStickyAssignor`", "이동 대상 파티션만 부분 정지", "나머지 파티션 무중단 소비 지속"],
        ["+ Static Membership", "`session.timeout.ms` 내 재시작 시 무중단", "리밸런싱 자체를 건너뜀"],
      ],
    },
    kernelDeepDive: {
      title: "Cooperative Protocol의 2단계 라운드",
      lead: "두 컨슈머가 같은 파티션을 동시에 읽는 Split-Brain을 막기 위해 Cooperative Sticky는 최소 2번의 Join/Sync 라운드를 돕니다.",
      points: [
        {
          title: "1. 1차 라운드: 이동할 파티션 회수",
          detail: "기존 컨슈머에게 '당신이 가진 P3만 다음 라운드에서 떼어낼 테니 P3만 반납하라'고 알립니다. P0, P1, P2는 계속 읽습니다.",
        },
        {
          title: "2. 2차 라운드: 새 컨슈머에 배정",
          detail: "반납된 P3를 새로 합류한 컨슈머에 안전하게 할당해 2중 소비를 막습니다.",
        },
        {
          title: "3. K8s StatefulSet과 `group.instance.id`",
          detail: "Pod 이름이 고정되는 StatefulSet이나 파드별 고유 ID를 매핑하면 롤링 업데이트 동안 리밸런싱 폭풍을 거의 없앨 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "무중단 Cooperative Sticky + Static Membership 설정",
      language: "yaml",
      code: `spring:
  kafka:
    consumer:
      properties:
        partition.assignment.strategy: org.apache.kafka.clients.consumer.CooperativeStickyAssignor
        session.timeout.ms: 45000
        heartbeat.interval.ms: 3000
        # pod-0, pod-1 등 고정 인스턴스 ID 부여 시 짧은 재시작에 리밸런싱 생략
        # group.instance.id: \${HOSTNAME}`,
      explanation:
        "Kafka 3.x/4.x에서도 기본 Assignor 설정이나 커스터마이징 시 `CooperativeStickyAssignor`를 명시해 Stop-the-World 리밸런싱을 피하는 것이 운영 표준입니다.",
    },
    realWorldSystems: {
      title: "리밸런싱 폭풍(Rebalance Storm) 예방 체크",
      headers: ["항목", "권장 설정", "이유"],
      rows: [
        ["Assignor", "`CooperativeStickyAssignor`", "부분 이동으로 전체 정지 방지"],
        ["Heartbeat 비율", "`session.timeout`의 1/3 이하", "일시적 네트워크 지연 오탐 방지"],
        ["Static Membership", "`group.instance.id` + `session.timeout=45s`", "배포 재시작 시 리밸런싱 스킵"],
      ],
    },
    deepRecalls: [
      {
        question: "Static Membership(`group.instance.id`)을 켠 상태에서 컨슈머가 영구적으로 죽었을 때 `session.timeout.ms`를 너무 길게(예: 10분) 잡으면 어떤 부작용이 생길까요?",
        answer: "그 컨슈머가 맡고 있던 파티션이 10분 동안 다른 정상 컨슈머로 넘어가질 않아 해당 파티션 소비가 10분간 멈춥니다. 롤링 재시작 소요 시간보다 약간 긴 `30~45초` 선으로 잡아야 합니다.",
        backendTakeaway: "Static Membership의 `session.timeout`은 배포 재시작 시간과 장애 감지 허용치 사이의 균형점입니다.",
      },
      {
        question: "`CooperativeStickyAssignor`가 Eager 방식보다 대규모 컨슈머 그룹에서 유리한 핵심 이유는 무엇인가요?",
        answer: "리밸런싱 시 전체 컨슈머가 모든 파티션을 반납(Revoke All)하지 않고, 이동이 필요한 일부 파티션만 점진적으로 옮겨 나머지 파티션이 중단 없이 계속 소비되기 때문입니다.",
        backendTakeaway: "컨슈머 그룹 규모가 클수록 Cooperative Sticky 적용 효과가 기하급수적으로 커집니다.",
      },
    ],
    backToChapterId: "ch3-consumer-rebalancing",
  },
  {
    slug: "slide-10-exactly-once-semantics",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 10,
    imagePath: "/images/kafka-slides/tvr-slide-10.jpg",
    title: "전달 보장과 Exactly-Once Semantics (EOS)",
    subtitle:
      "Idempotent Producer(PID+Seq), Transactional API(2PC), 그리고 Consumer `read_committed` 3박자로 Kafka 내부 종단 간 정확히 한 번 처리를 구현한다.",
    readingMinutes: 6,
    coreQuestion:
      "Kafka가 공식적으로 지원하는 EOS(Exactly-Once Semantics)는 어디까지 보장하며, 왜 외부 MySQL DB와의 동시 쓰기까지는 자동으로 못 묶어줄까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · IDEMPOTENT PRODUCER",
        title: "멱등성 프로듀서 (PID + Sequence Number)",
        sharedOrIsolated: "공유 (Shared)",
        summary: "Producer마다 부여된 PID와 파티션별 단조 증가 Sequence로 브로커가 중복 재전송을 자동 폐기합니다.",
        backendImpact: "네트워크 타임아웃으로 Producer가 재시도해도 브로커 로그에는 메시지가 단 1번만 기록됩니다.",
      },
      {
        label: "CONCEPT 02 · TRANSACTIONAL API",
        title: "Transaction Coordinator & 2PC",
        sharedOrIsolated: "커널 메타데이터",
        summary: "여러 파티션 쓰기와 컨슈머 오프셋 커밋(`sendOffsetsToTransaction`)을 단일 원자적 트랜잭션으로 묶습니다.",
        backendImpact: "Consume → Transform → Produce(Kafka-to-Kafka) 파이프라인에서 중간 실패 시 전체 롤백(Abort)됩니다.",
      },
      {
        label: "CONCEPT 03 · READ COMMITTED",
        title: "컨슈머 `isolation.level=read_committed`",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "Abort 마커가 찍힌 미완료/롤백 트랜잭션 메시지는 컨슈머가 건너뛰고 Commit 마커가 확정된 데이터만 읽습니다.",
        backendImpact: "기본값인 `read_uncommitted`로 두면 Producer가 롤백한 메시지까지 소비하므로 EOS 시 반드시 변경해야 합니다.",
      },
      {
        label: "CONCEPT 04 · EOS BOUNDARY",
        title: "EOS의 경계 (Kafka 내부 vs 외부 DB)",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "Kafka EOS는 Kafka 토픽·오프셋 경계 안에서만 성립하며, 외부 RDBMS/HTTP API와는 분산 트랜잭션을 묶지 못합니다.",
        backendImpact: "DB + Kafka 연동 정합성은 EOS가 아니라 Transactional Outbox + 멱등 Consumer로 풉니다.",
      },
    ],
    comparisonTable: {
      title: "메시지 전달 보장 수준 3단계",
      headers: ["수준", "특징", "실무 적용"],
      rows: [
        ["At-most-once", "재시도 안 함 · 유실 허용", "실시간 메트릭/단순 모니터링"],
        ["At-least-once", "유실 없음 · 중복 가능", "가장 보편적 표준 (+ 멱등 Consumer)"],
        ["Exactly-once (EOS)", "Kafka 내부 중복·부분 커밋 제거", "Kafka Streams, 금융 이벤트 리파이프라인"],
      ],
    },
    kernelDeepDive: {
      title: "Last Stable Offset(LSO)과 `read_committed` 대기",
      lead: "`read_committed` 컨슈머는 아직 Commit/Abort가 결정되지 않은 열린 트랜잭션이 앞단에 있으면 그 지점(LSO)을 넘어 미리 읽지 못합니다.",
      points: [
        {
          title: "1. Control Record (COMMIT / ABORT)",
          detail: "트랜잭션 종료 시 Transaction Coordinator가 대상 파티션에 보이지 않는 제어 레코드를 써서 컨슈머가 커밋 여부를 판별하게 합니다.",
        },
        {
          title: "2. LSO 블로킹 주의",
          detail: "트랜잭션을 오래 열어두는 Producer가 있으면 LSO가 멈춰 뒤따르는 정상 커밋 메시지까지 `read_committed` 컨슈머에게 지연될 수 있습니다.",
        },
        {
          title: "3. Zombie Fencing (`transactional.id`)",
          detail: "동일한 `transactional.id`로 새 인스턴스가 뜨면 Epoch 번호를 올려 구 인스턴스(좀비)의 뒤늦은 커밋을 브로커가 거부합니다.",
        },
      ],
    },
    codeExample: {
      title: "Consume-Transform-Produce EOS 트랜잭션 루프 예시",
      language: "java",
      code: `producer.initTransactions();
try {
    producer.beginTransaction();
    producer.send(new ProducerRecord<>("output.topic", key, transformedValue));
    // 입력 토픽 오프셋 커밋을 출력 토픽 쓰기와 같은 Kafka 트랜잭션으로 묶는다
    producer.sendOffsetsToTransaction(currentOffsets, consumer.groupMetadata());
    producer.commitTransaction();
} catch (Exception e) {
    producer.abortTransaction(); // Abort 마커 기록 -> read_committed 컨슈머가 무시
}`,
      explanation:
        "Kafka Streams를 쓰면 `processing.guarantee=exactly_once_v2` 옵션 한 줄로 위 트랜잭션·펜싱·상태 저장소 커밋이 자동 처리됩니다.",
    },
    realWorldSystems: {
      title: "EOS vs At-least-once + 멱등성 선택 기준",
      headers: ["아키텍처", "권장 방식", "이유"],
      rows: [
        ["Kafka → Kafka 스트림 가공", "Kafka EOS (`exactly_once_v2`)", "오프셋과 출력 토픽이 모두 Kafka 경계 안"],
        ["Kafka → MySQL/Redis 저장", "At-least-once + 멱등 Consumer", "외부 DB는 Kafka 트랜잭션에 못 묶임"],
      ],
    },
    deepRecalls: [
      {
        question: "Producer에서 트랜잭션을 시작해 쓰고 `abortTransaction()`을 불렀는데도, `read_uncommitted` 컨슈머에게 그 메시지가 보이는 이유는 무엇인가요?",
        answer: "Kafka의 Abort는 이미 디스크에 기록된 로그 바이트를 지우는 것이 아니라 뒤에 `ABORT` 제어 마커만 덧붙이기 때문입니다. `isolation.level=read_committed`를 켠 컨슈머만 이 마커를 해석해 롤백 메시지를 걸러냅니다.",
        backendTakeaway: "EOS는 Producer 설정만으로 끝나지 않으며 반드시 Consumer의 `read_committed`가 짝을 이뤄야 합니다.",
      },
      {
        question: "외부 RDBMS에 저장하면서 Kafka 오프셋을 커밋하는 컨슈머에서 왜 Kafka EOS를 그대로 쓸 수 없을까요?",
        answer: "RDBMS 트랜잭션과 Kafka 트랜잭션은 서로 다른 두 시스템의 2PC가 필요해 원자적으로 묶을 수 없기 때문입니다. 따라서 DB 트랜잭션 안에 `processed_events` 멱등 키를 함께 커밋하는 방식이 훨씬 안전합니다.",
        backendTakeaway: "외부 저장소 연동의 핵심은 EOS 환상이 아니라 멱등성(Idempotency)입니다.",
      },
    ],
    backToChapterId: "ch4-eos-compaction-resilience",
  },
  {
    slug: "slide-11-log-compaction-tombstone",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 11,
    imagePath: "/images/kafka-slides/tvr-slide-11.jpg",
    title: "Log Compaction & Tombstone(Null Payload) 패턴",
    subtitle:
      "시간 기반 삭제(`delete`) 대신 동일 Key의 최신 상태만 영구 보존하는 `compact` 정책과 삭제 전파용 Tombstone을 이해한다.",
    readingMinutes: 5,
    coreQuestion:
      "사용자 프로필이나 CDC 최신 스냅샷 토픽에서, 과거 변경 이력은 줄이되 모든 Key의 '가장 마지막 값'은 영원히 잃지 않으려면 어떻게 해야 할까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · CLEANUP POLICY",
        title: "`cleanup.policy=compact` (최신 Key 스냅샷)",
        sharedOrIsolated: "공유 (Shared)",
        summary: "시간(`retention.ms`)이 지나도 지우지 않고, 백그라운드 Cleaner 스레드가 동일 Key의 과거 값을 정리해 최신 값만 남깁니다.",
        backendImpact: "신규 서비스가 처음부터 끝까지 토픽을 읽으면 DB 전체 덤프 없이도 현재 상태 스냅샷을 그대로 복원합니다.",
      },
      {
        label: "CONCEPT 02 · TOMBSTONE",
        title: "Tombstone (`key=K, value=null`) 삭제 전파",
        sharedOrIsolated: "공유 (Shared)",
        summary: "Compaction 토픽에서 특정 Key를 영구 삭제하려면 Value가 `null`인 Tombstone 레코드를 발행해야 합니다.",
        backendImpact: "컨슈머와 Read View 캐시는 `value == null`을 보고 해당 Key 데이터를 로컬에서 삭제(Evict)합니다.",
      },
      {
        label: "CONCEPT 03 · DELETE RETENTION",
        title: "`delete.retention.ms` (기본 24시간)",
        sharedOrIsolated: "커널 메타데이터",
        summary: "Tombstone 레코드가 즉시 지워지면 오프라인이던 컨슈머가 삭제 사실을 못 읽으므로, 일정 기간 유지한 뒤 최종 제거합니다.",
        backendImpact: "지연된 컨슈머도 삭제 이벤트를 놓치지 않고 안전하게 동기화할 수 있습니다.",
      },
      {
        label: "CONCEPT 04 · DIRTY RATIO",
        title: "Active Segment 제외 & Dirty Ratio",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "Compaction은 현재 쓰기 중인 Active Segment가 아닌 닫힌 과거 세그먼트를 대상으로 `min.cleanable.dirty.ratio` 초과 시 돕니다.",
        backendImpact: "Key가 항상 `null`인 토픽에 `compact`를 켜면 예외가 나므로 반드시 Non-null Key가 필수입니다.",
      },
    ],
    comparisonTable: {
      title: "토픽 정리 정책 비교 (`delete` vs `compact`)",
      headers: ["정책", "정리 기준", "적합한 토픽"],
      rows: [
        ["`delete` (기본값)", "`retention.ms` / `retention.bytes` 초과", "주문 이벤트, 로그, 시계열 스트림"],
        ["`compact`", "동일 Key 중 최신 Offset만 유지", "CDC 변경 상태, 설정 동기화, `__consumer_offsets`"],
        ["`compact,delete`", "최신 값 압축 + 오래된 데이터 만료", "최근 N일 스냅샷만 유지하고 싶을 때"],
      ],
    },
    kernelDeepDive: {
      title: "Kafka Cleaner의 Skimpy Offset Map",
      lead: "Log Compaction은 백그라운드 Cleaner 스레드가 닫힌 세그먼트들을 읽어 Key 해시별 마지막 Offset 맵을 만든 뒤, 구버전 레코드만 걸러낸 새 세그먼트로 교체합니다.",
      points: [
        {
          title: "1. Offset 순서는 유지",
          detail: "중간에 중복 Key 레코드가 빠져 구멍이 생겨도 살아남은 레코드들의 Offset 번호와 순서는 바뀌지 않습니다.",
        },
        {
          title: "2. CDC `op=d` 처리",
          detail: "Debezium 같은 CDC 도구는 DB `DELETE`를 감지하면 일반 삭제 이벤트에 이어 Tombstone(`value=null`)을 함께 발행해 Compaction 환경에서도 삭제가 영구 반영되게 합니다.",
        },
        {
          title: "3. 메모리 부족 주의",
          detail: "고유 Key 수가 수억 개일 때 `log.cleaner.dedupe.buffer.size`가 작으면 한 번에 스캔하는 세그먼트 범위가 줄어 Compaction 효율이 떨어집니다.",
        },
      ],
    },
    codeExample: {
      title: "Compaction 토픽 생성 및 Tombstone 삭제 이벤트 발행",
      language: "java",
      code: `// 1) 토픽 생성: kafka-topics.sh --create --topic user.profile.state \\
//    --config cleanup.policy=compact --config delete.retention.ms=86400000

// 2) 사용자 탈퇴 시 Tombstone(value = null) 발행으로 모든 구독 뷰에서 삭제 전파
producer.send(new ProducerRecord<>("user.profile.state", "user:1042", null));`,
      explanation:
        "Key가 반드시 존재해야 하며(`user:1042`), `value=null` 레코드를 보내면 `delete.retention.ms` 동안 구독자들에게 삭제를 알린 뒤 Compaction으로 완전히 청소됩니다.",
    },
    realWorldSystems: {
      title: "Log Compaction 실무 활용 사례",
      headers: ["사례", "Key", "Value / 효과"],
      rows: [
        ["Kafka 내부 오프셋 토픽", "`group + topic + partition`", "최신 커밋 Offset만 유지 (`__consumer_offsets`)"],
        ["상품 마스터 CDC 캐시", "`productId`", "신규 파드가 전체 상품 상태를 토픽만으로 즉시 워밍"],
        ["분산 설정/피처 플래그", "`flagKey`", "변경 이력 무제한 증가 없이 최신 설정값 영구 보존"],
      ],
    },
    deepRecalls: [
      {
        question: "Log Compaction 토픽에서 `value=null`인 Tombstone 메시지를 왜 즉시 지우지 않고 `delete.retention.ms`(24시간) 동안 남겨둘까요?",
        answer: "잠시 내려가 있었거나 지연된 컨슈머가 재시작해 오프셋을 따라갈 때, Tombstone이 이미 사라져 있으면 그 컨슈머의 로컬 DB/캐시에서 해당 Key가 영원히 삭제되지 않는 유령 데이터 버그가 생기기 때문입니다.",
        backendTakeaway: "`delete.retention.ms`는 컨슈머 최대 다운타임보다 길게 잡아야 안전합니다.",
      },
      {
        question: "Key 없이(`key=null`) 발행하는 토픽에 `cleanup.policy=compact`를 설정하면 어떤 일이 벌어질까요?",
        answer: "Compaction은 동일 Key를 기준으로 중복을 제거하므로 Key가 없는 메시지는 컴팩션할 수 없으며, 브로커가 `InvalidRecordException`으로 쓰기를 거부합니다.",
        backendTakeaway: "Compaction 토픽의 모든 메시지는 반드시 식별 가능한 Key를 가져야 합니다.",
      },
    ],
    backToChapterId: "ch4-eos-compaction-resilience",
  },
  {
    slug: "slide-12-retry-dlq-resilience",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 12,
    imagePath: "/images/kafka-slides/tvr-slide-12.jpg",
    title: "Non-blocking Retry & Dead Letter Queue (DLQ)",
    subtitle:
      "단일 독약 메시지(Poison Pill)가 전체 파티션을 막지 않도록 Blocking 재시도를 피하고 Non-blocking Retry 토픽과 DLQ로 우회시킨다.",
    readingMinutes: 6,
    coreQuestion:
      "컨슈머가 처리 실패 시 그 자리에서 `Thread.sleep()`으로 3번 재시도하는 Blocking 방식은 왜 수만 건의 정상 메시지까지 멈춰 세울까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · HEAD-OF-LINE BLOCKING",
        title: "파티션 내 Poison Pill 정체",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "단일 파티션은 순차 소비되므로 실패한 1건에 묶여 재시도·백오프를 돌면 뒤따르는 정상 메시지 수만 건이 모두 지연됩니다.",
        backendImpact: "심지어 `max.poll.interval.ms`를 넘기면 리밸런싱까지 유발해 장애가 증폭됩니다.",
      },
      {
        label: "CONCEPT 02 · NON-BLOCKING RETRY",
        title: "Retry 토픽 분리 (`retry-1m`, `retry-5m`)",
        sharedOrIsolated: "공유 (Shared)",
        summary: "일시적 실패 메시지는 전용 Retry 토픽으로 발행하고 Main 컨슈머는 즉시 다음 정상 메시지를 계속 소비합니다.",
        backendImpact: "일시적 외부 장애가 나도 전체 파이프라인의 정상 트래픽 처리율은 유지됩니다.",
      },
      {
        label: "CONCEPT 03 · PERMANENT VS TRANSIENT",
        title: "일시적 vs 영구적 오류 분류",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "JSON 역직렬화 오류나 도메인 규칙 위반처럼 재시도해도 절대 성공 못 하는 오류는 Retry를 건너뛰고 즉시 DLQ로 보냅니다.",
        backendImpact: "Retry 토픽 자원 낭비를 막고 운영자가 즉각 원인을 파악해 수정할 수 있습니다.",
      },
      {
        label: "CONCEPT 04 · DLQ REPLAY",
        title: "DLQ 헤더 보존과 안전한 Replay",
        sharedOrIsolated: "공유 (Shared)",
        summary: "DLQ 메시지에는 원본 Payload와 함께 실패 예외 스택·원본 토픽·시도 횟수를 헤더에 담아 알람·재발행을 지원합니다.",
        backendImpact: "버그 수정 배포 후 DLQ 메시지를 Main 토픽으로 재주입(Replay)해 데이터 누락을 0으로 복구합니다.",
      },
    ],
    comparisonTable: {
      title: "재시도 패턴 비교 (Blocking vs Non-blocking Retry Topic + DLQ)",
      headers: ["항목", "In-Consumer Blocking Retry", "Non-blocking Retry Topic + DLQ"],
      rows: [
        ["후속 정상 메시지", "재시도 끝날 때까지 전체 정지", "영향 없이 즉시 계속 소비"],
        ["리밸런싱 위험", "장시간 대기 시 강제 추방 위험", "즉시 반환으로 리밸런싱 없음"],
        ["순서 보장", "파티션 내 엄격한 순서 유지", "실패 건만 뒤로 빠져 순서 일부 완화"],
      ],
    },
    kernelDeepDive: {
      title: "순서 보장이 필요한 도메인에서의 Retry 주의점",
      lead: "Retry 토픽으로 메시지를 빼내면 실패했던 주문 `O1`의 생성 이벤트보다 뒤따른 `O1`의 취소 이벤트가 먼저 처리될 수 있습니다.",
      points: [
        {
          title: "1. 키 단위 순서 vs 전체 처리량 선택",
          detail: "동일 Key 순서가 절대적인 도메인(계좌 원장)은 짧은 인메모리 재시도 후 DLT+일시 차단 또는 버전 체크로 역전을 막고, 독립 이벤트(알림/포인트)는 Non-blocking Retry를 적극 씁니다.",
        },
        {
          title: "2. Deserialization Poison Pill",
          detail: "`JsonDeserializer` 자체가 깨지는 독약 메시지는 컨슈머 코드에 닿기도 전에 무한 루프에 빠지므로 `ErrorHandlingDeserializer`로 감싸 즉시 DLQ로 빼야 합니다.",
        },
        {
          title: "3. Spring Kafka `@RetryableTopic`",
          detail: "Spring Kafka는 `@RetryableTopic(attempts = \"4\", backoff = @Backoff(delay = 60000, multiplier = 5))` 선언만으로 Retry/DLT 토픽과 지연을 자동 구성합니다.",
        },
      ],
    },
    codeExample: {
      title: "Spring Kafka `@RetryableTopic` 선언적 Non-blocking Retry & DLQ",
      language: "java",
      code: `@RetryableTopic(
    attempts = "4", // 최초 1회 + Retry 3회 (1분 -> 5분 -> 25분)
    backoff = @Backoff(delay = 60_000, multiplier = 5.0),
    exclude = { JsonParseException.class, IllegalArgumentException.class } // 영구 오류는 즉시 DLQ 직행
)
@KafkaListener(topics = "order.events", groupId = "notification-group")
public void onOrderEvent(OrderEvent event) {
    pushClient.send(event); // 일시적 타임아웃 시 Retry 토픽으로 이동
}

@DltHandler
public void handleDlt(OrderEvent event, @Header(KafkaHeaders.EXCEPTION_MESSAGE) String err) {
    alertService.notifySlack("DLQ 적재: " + event.orderId() + " / " + err);
}`,
      explanation:
        "`exclude`에 영구 오류 예외 클래스를 지정하면 불필요한 Retry 토픽 순회를 건너뛰고 곧바로 `@DltHandler`(DLQ)로 격리합니다.",
    },
    realWorldSystems: {
      title: "예외 성격별 분기 기준",
      headers: ["예외 유형", "분류", "처리 경로"],
      rows: [
        ["`SocketTimeoutException`, `503`", "일시적 오류 (Transient)", "Retry-1m → Retry-5m → Retry-30m"],
        ["`JsonParseException`, 스키마 오류", "영구적 오류 (Poison Pill)", "즉시 DLQ 적재 + Slack 경보"],
        ["외부 PG 잔액 부족 등 비즈니스 거절", "정상 실패 이벤트", "DLQ가 아닌 실패 도메인 이벤트 발행"],
      ],
    },
    deepRecalls: [
      {
        question: "Non-blocking Retry 토픽(`retry-1m`, `retry-5m`)을 도입할 때 반드시 트레이드오프로 함께 고려해야 하는 점은 무엇인가요?",
        answer: "실패한 메시지 1건이 Retry 토픽으로 빠지는 동안 같은 파티션(같은 Key)의 후속 메시지가 먼저 처리될 수 있어 **Key별 엄격한 처리 순서가 깨질 수 있다**는 점입니다. 따라서 컨슈머 측에서 버전/타임스탬프 비교로 역전 처리를 방어해야 합니다.",
        backendTakeaway: "Non-blocking Retry는 처리량과 장애 격리를 얻는 대신, 상태 역전 가드(버전/상태 체크)가 짝을 이뤄야 합니다.",
      },
      {
        question: "역직렬화(`ErrorHandlingDeserializer` 미적용) 단계에서 깨진 JSON 메시지가 1건 들어오면 왜 컨슈머가 무한 재시작에 빠질까요?",
        answer: "비즈니스 `@KafkaListener` 메서드에 진입하기도 전에 `poll()` 역직렬화에서 예외가 터지고 오프셋 커밋도 안 되므로, 다음 `poll()`마다 같은 오프셋을 다시 꺼내며 영원히 실패하기 때문입니다.",
        backendTakeaway: "컨슈머 설정에는 반드시 `ErrorHandlingDeserializer`를 기본으로 감싸 독약 메시지를 격리합니다.",
      },
    ],
    backToChapterId: "ch4-eos-compaction-resilience",
  },
  {
    slug: "slide-13-outbox-cdc-dual-write",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 13,
    imagePath: "/images/kafka-slides/tvr-slide-13.jpg",
    title: "Dual Write 해법: Transactional Outbox + Debezium CDC",
    subtitle:
      "로컬 DB 트랜잭션에 비즈니스 테이블과 Outbox 테이블을 함께 커밋하고, Debezium CDC로 Binlog/WAL을 읽어 Dual Write 문제를 근본적으로 해결한다.",
    readingMinutes: 7,
    coreQuestion:
      "2PC(분산 트랜잭션) 없이도 'DB 주문 저장'과 'Kafka 이벤트 발행'이 절대 어긋나지 않게 만드는 Transactional Outbox + CDC의 원리는 무엇일까?",
    conceptCards: [
      {
        label: "CONCEPT 01 · DUAL-WRITE ANOMALY",
        title: "애플리케이션 이중 쓰기의 2가지 비극",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "DB 커밋 후 Kafka 발행 전 죽으면 이벤트가 유실되고, 반대로 Kafka 발행 후 DB 롤백되면 유령 이벤트가 전파됩니다.",
        backendImpact: "네트워크가 끼어든 두 이기종 시스템(DB + Kafka)은 `try-catch`만으로는 절대 원자성을 보장할 수 없습니다.",
      },
      {
        label: "CONCEPT 02 · TRANSACTIONAL OUTBOX",
        title: "단일 로컬 ACID 트랜잭션 결합",
        sharedOrIsolated: "공유 (Shared)",
        summary: "비즈니스 테이블(`orders`)과 이벤트 발송함(`outbox`)을 **같은 RDBMS 로컬 트랜잭션** 안에서 함께 `INSERT/UPDATE` 커밋합니다.",
        backendImpact: "DB 커밋이 성공하면 이벤트도 100% 존재하고, 롤백되면 이벤트도 함께 사라져 불일치가 불가능합니다.",
      },
      {
        label: "CONCEPT 03 · DEBEZIUM CDC",
        title: "Polling Relay vs Debezium Log-Tailing",
        sharedOrIsolated: "공유 (Shared)",
        summary: "주기적 `SELECT` 폴링 대신 Debezium이 MySQL Binlog / Postgres WAL을 실시간 구독해 커밋 순서대로 Kafka에 발행합니다.",
        backendImpact: "DB 폴링 쿼리 부하 없이 밀리초 지연으로 이벤트를 전파하며, 발행된 Outbox 행은 정리합니다.",
      },
      {
        label: "CONCEPT 04 · IDEMPOTENT CONSUMER",
        title: "At-least-once + `processed_events` 멱등 소비",
        sharedOrIsolated: "공유 (Shared)",
        summary: "CDC 재시작으로 동일 이벤트가 2번 발행될 수 있으므로, 컨슈머가 DB에 `event_id` 유니크 키를 함께 커밋해 중복을 막습니다.",
        backendImpact: "생산자(Outbox+CDC)와 소비자(Idempotent Consumer)가 만나 종단 간 정합성을 완성합니다.",
      },
    ],
    comparisonTable: {
      title: "Outbox Relay 방식 비교 (Polling Publisher vs Debezium CDC)",
      headers: ["항목", "Polling Publisher (스케줄러 SELECT)", "Transaction Log Tailing (Debezium CDC)"],
      rows: [
        ["DB 추가 부하", "주기적 SELECT/UPDATE 폴링 부하 발생", "Binlog/WAL 순차 읽기로 OLTP 부하 극소"],
        ["전파 지연", "폴링 주기(1~5초)만큼 지연", "커밋 직후 수십 ms 내 실시간 전파"],
        ["순서 보장", "정렬 쿼리(`ORDER BY id`) 필요", "트랜잭션 커밋(LSN) 순서 자연 보장"],
        ["인프라 복잡도", "단순 (애플리케이션 배치)", "Kafka Connect + Debezium 운영 필요"],
      ],
    },
    kernelDeepDive: {
      title: "Outbox 테이블 비대화 방지와 Debezium `DELETE` 기법",
      lead: "Outbox 테이블은 이벤트를 발행한 뒤 계속 쌓아두면 디스크와 인덱스가 비대해지므로 깔끔한 정리 전략이 필요합니다.",
      points: [
        {
          title: "1. Append-Only 후 즉시/주기 삭제",
          detail: "트랜잭션 안에서 `INSERT INTO outbox` 직후 애플리케이션이나 배치가 오래된 행을 지우거나, PostgreSQL/MySQL 파티셔닝으로 일 단위로 `DROP PARTITION` 합니다.",
        },
        {
          title: "2. Outbox Event Router SMT",
          detail: "Debezium의 `EventRouter` SMT를 쓰면 Outbox 행의 `aggregatetype` 컬럼을 토픽명으로, `aggregateid`를 Kafka 파티션 키로 자동 매핑해 줍니다.",
        },
        {
          title: "3. 절대 DB 트랜잭션 안에서 `kafka.send().get()` 하지 마라",
          detail: "Kafka가 느려지면 DB 커넥션 풀이 함께 고갈됩니다. Outbox 패턴을 쓰면 DB 커밋만 하고 즉시 커넥션을 반납하므로 장애가 전염되지 않습니다.",
        },
      ],
    },
    codeExample: {
      title: "단일 로컬 트랜잭션 Outbox 저장 + 멱등 Consumer 가드 (SQL/Java)",
      language: "sql",
      code: `-- 1) 주문 서비스 (단일 로컬 트랜잭션으로 Domain + Outbox 동시 커밋)
BEGIN;
  INSERT INTO orders (id, user_id, amount, status) VALUES (1042, 77, 45000, 'PAID');
  INSERT INTO outbox_events (event_id, aggregate_type, aggregate_id, event_type, payload)
  VALUES ('evt-9981', 'Order', '1042', 'OrderPaid', '{"orderId":1042,"amount":45000}');
COMMIT;

-- 2) 결제/배송 컨슈머 (event_id 유니크 제약으로 중복 소비 원천 차단)
BEGIN;
  INSERT INTO processed_events (event_id) VALUES ('evt-9981'); -- 중복 시 PK 충돌로 즉시 롤백/무시
  UPDATE inventory SET stock = stock - 1 WHERE item_id = 501;
COMMIT;`,
      explanation:
        "생산 측에서는 로컬 ACID 트랜잭션(Outbox)으로 유실 0을, 소비 측에서는 `processed_events` 유니크 키로 중복 실행 0을 보장합니다.",
    },
    realWorldSystems: {
      title: "EDA 정합성 패턴 도입 단계",
      headers: ["규모", "권장 구성", "특징"],
      rows: [
        ["초기 MSA (저/중트래픽)", "Outbox 테이블 + Spring `@Scheduled` Polling", "Kafka Connect 없이 빠른 도입"],
        ["대규모 프로덕션 EDA", "Outbox 테이블 + Debezium CDC + SMT", "실시간성(ms)과 DB 부하 최소화"],
      ],
    },
    deepRecalls: [
      {
        question: "DB 트랜잭션 안에서 `orders` 테이블을 저장한 직후 `kafkaTemplate.send().get()`까지 호출해 두면 Outbox 없이도 정합성이 맞지 않을까요?",
        answer: "두 가지 이유로 무너집니다. 첫째, `kafka.send().get()`이 성공한 뒤 DB `COMMIT` 시점에 데드락/제약 위반으로 롤백되면 Kafka엔 유령 이벤트가 남습니다. 둘째, Kafka 브로커 지연 시 DB 커넥션을 쥔 채 기다려 DB 커넥션 풀 전체가 고갈됩니다.",
        backendTakeaway: "DB 커밋과 Kafka 발행은 절대 같은 동기 요청에 묶지 말고 Outbox로 분리합니다.",
      },
      {
        question: "Debezium CDC가 At-least-once로 중복 이벤트를 보낼 수 있는데도 왜 Outbox + CDC가 실무 표준으로 쓰일까요?",
        answer: "분산 환경에서 네트워크 중복은 컨슈머 측의 `event_id` 멱등성 체크로 손쉽게 막을 수 있지만, 이벤트 유실은 복구할 방법이 없기 때문입니다. Outbox+CDC는 유실을 0으로 만들고 중복은 멱등 Consumer로 닫는 가장 현실적인 조합입니다.",
        backendTakeaway: "At-least-once 발행 + Idempotent Consumer = 실무적 Exactly-once 효과입니다.",
      },
    ],
    backToChapterId: "ch5-outbox-cdc-matrix",
  },
  {
    slug: "slide-14-architecture-tradeoff-matrix",
    stageSlug: "kafka",
    stageTitle: "Kafka · Dual-Write to Event-Driven Architecture",
    slideNumber: 14,
    imagePath: "/images/kafka-slides/tvr-slide-14.jpg",
    title: "종합: Kafka 아키텍처 트레이드오프 매트릭스",
    subtitle:
      "금융 원장(무손실·정합성), 대용량 로그(초고처리량), 실시간 알림(초저지연), 마이크로서비스 EDA(유연한 확장) 4가지 워크로드별 최적 설정을 총정리한다.",
    readingMinutes: 6,
    coreQuestion:
      "모든 토픽에 `acks=all`, `RF=3`, `EOS`, `Outbox`를 다 켜면 왜 비효율적일까? 워크로드 성격에 따라 어떻게 튜닝 축을 옮겨야 할까?",
    conceptCards: [
      {
        label: "QUADRANT 01 · ZERO LOSS",
        title: "금융 · 결제 · 주문 원장 (무손실 최우선)",
        sharedOrIsolated: "공유 (Shared)",
        summary: "`acks=all`, `RF=3`, `min.isr=2`, `enable.idempotence=true`, `Outbox+CDC`, 수동 커밋 + 멱등 Consumer를 조합합니다.",
        backendImpact: "네트워크 왕복 지연을 일부 감수하더라도 단 1건의 데이터 유실이나 불일치도 허용하지 않습니다.",
      },
      {
        label: "QUADRANT 02 · MAX THROUGHPUT",
        title: "로그 · 클릭스트림 · IoT (초고처리량)",
        sharedOrIsolated: "공유 (Shared)",
        summary: "`acks=1`, `linger.ms=20~50`, `batch.size=128KB+`, `zstd` 압축, 다수 파티션으로 대역폭과 CPU 효율을 극대화합니다.",
        backendImpact: "극히 드문 Leader 급사 시 소량 유실을 수용하는 대신 인프라 비용을 절반 이하로 절감합니다.",
      },
      {
        label: "QUADRANT 03 · LOW LATENCY",
        title: "실시간 알림 · 채팅 · 게임 상태 (초저지연)",
        sharedOrIsolated: "격리 (Isolated)",
        summary: "`linger.ms=0`, `acks=1`, `CooperativeStickyAssignor`, Non-blocking Retry/DLQ로 p99 지연을 10ms 이내로 방어합니다.",
        backendImpact: "배칭 대기와 동기 복제 지연을 없애 실시간 체감 속도를 최우선으로 맞춥니다.",
      },
      {
        label: "QUADRANT 04 · EVENT DRIVEN",
        title: "마이크로서비스 EDA · CDC 파이프라인",
        sharedOrIsolated: "공유 (Shared)",
        summary: "KRaft 클러스터 + Debezium Outbox/CDC + Non-blocking Retry/DLQ + Log Compaction(상태 토픽)을 결합합니다.",
        backendImpact: "서비스 간 장애 전파를 끊고 독립 배포와 신규 구독자 Replay 확장을 열어둡니다.",
      },
    ],
    comparisonTable: {
      title: "4대 워크로드별 Kafka 아키텍처 Decision Matrix",
      headers: ["워크로드", "Producer (`acks`/`linger`)", "브로커/복제", "Consumer/정합성"],
      rows: [
        ["금융·결제 원장", "`acks=all`, `idempotence=true`, `linger=5`", "`RF=3, min.isr=2, unclean=false`", "Outbox+CDC + 수동 커밋 + 멱등 DB"],
        ["대규모 로그·메트릭", "`acks=1`, `linger=50`, `batch=256KB`, `zstd`", "`RF=2~3`, 긴 Retention/S3 Tiered", "대용량 배치 `poll` + 빠른 병렬 적재"],
        ["실시간 알림·채팅", "`acks=1`, `linger=0`, `lz4`", "`RF=3, min.isr=2`", "`CooperativeSticky` + Non-blocking DLQ"],
        ["Kafka→Kafka 집계", "`acks=all`, `transactional.id`", "`RF=3, min.isr=2`", "`read_committed` + Kafka Streams EOS"],
      ],
    },
    kernelDeepDive: {
      title: "성능·내구성·운영 복잡도의 3각 균형",
      lead: "Kafka 튜닝에는 만능 설정이 없습니다. 항상 어떤 축을 얻고 어떤 축을 내어주는지 명확히 설명할 수 있어야 합니다.",
      points: [
        {
          title: "1. 내구성 ↔ 지연 시간",
          detail: "`acks=all`과 `min.insync.replicas=2`는 복제 RTT만큼 지연을 더하지만 무손실을 보장합니다.",
        },
        {
          title: "2. 처리량 ↔ 지연 시간",
          detail: "`linger.ms`와 `batch.size`를 키우면 총 처리량(TPS)과 압축률은 뛰지만 단건 지연은 늘어나며, 반대로 `linger.ms=0`은 그 반대입니다.",
        },
        {
          title: "3. 순서 엄격성 ↔ 장애 격리",
          detail: "파티션 내 엄격한 순서를 지키려면 실패 건 앞에서 멈춰야 하지만, Non-blocking Retry/DLQ로 빼내면 처리량을 지키는 대신 역전 가드가 필요합니다.",
        },
      ],
    },
    codeExample: {
      title: "서비스 성격별 토픽/프로듀서 설정 프로파일 분리 예시",
      language: "yaml",
      code: `# 동일 클러스터 안에서도 토픽·프로듀서 목적에 따라 설정 프로파일을 이원화한다
profiles:
  ledger-critical:
    acks: all
    enable.idempotence: true
    linger.ms: 5
    min.insync.replicas: 2
  telemetry-high-throughput:
    acks: "1"
    compression.type: zstd
    batch.size: 131072
    linger.ms: 30`,
      explanation:
        "하나의 서비스 안에서도 결제 원장 이벤트와 단순 사용자 행동 로그는 프로듀서 빈과 토픽 정책을 분리해 불필요한 비용과 지연을 줄입니다.",
    },
    realWorldSystems: {
      title: "면접·실무 설계 체크리스트",
      headers: ["질문", "핵심 키워드"],
      rows: [
        ["왜 Kafka가 디스크를 쓰고도 빠른가?", "Append-only 순차 쓰기 · OS Page Cache · `sendfile()` Zero-copy"],
        ["무손실은 어떻게 보장하는가?", "`RF=3` · `min.isr=2` · `acks=all` · `unclean.leader.election=false`"],
        ["DB와 Kafka 정합성은?", "Transactional Outbox + Debezium CDC + 멱등 Consumer (`event_id`)"],
      ],
    },
    deepRecalls: [
      {
        question: "사용자 클릭 로그를 모으는 토픽에 금융 원장용 설정(`acks=all, linger=0, Outbox+CDC`)을 그대로 적용하면 어떤 문제가 생길까요?",
        answer: "건마다 네트워크 배치 압축 없이 동기 복제 ACK를 기다리고 DB Outbox 테이블까지 쓰기 때문에, DB와 브로커가 클릭 트래픽에 압도되어 비용만 수 배 폭증합니다. 클릭 로그는 `acks=1`, `linger.ms=30~50`, `zstd` 배칭이 적합합니다.",
        backendTakeaway: "도메인의 데이터 중요도와 트래픽 규모에 맞춰 프로파일을 나누는 것이 아키텍트의 핵심 역량입니다.",
      },
      {
        question: "이 커리큘럼(02~14강)에서 다룬 Kafka의 5가지 축을 한 문장으로 요약해 보세요.",
        answer: "**Pull·Append-only·Zero-copy**로 저장/전송 성능을 극대화하고, **Producer 배칭·ISR·KRaft**로 안정적으로 기록하며, **Cooperative Sticky·EOS·DLQ**로 무중단 소비를 지키고, **Outbox+CDC**로 DB와의 이중 쓰기 정합성을 완성한다.",
        backendTakeaway: "각 축이 어떤 물리적·분산 병목을 해결하는지 인과로 연결해 설명할 수 있으면 충분합니다.",
      },
    ],
    backToChapterId: "ch5-outbox-cdc-matrix",
  },
];
