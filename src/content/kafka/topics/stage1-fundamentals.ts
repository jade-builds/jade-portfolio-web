import type { StudyTopicDetail } from "../../study-hub/types";

export const STAGE1_KAFKA_TOPICS: StudyTopicDetail[] = [
  {
    slug: "kafka-why-event-streaming-commit-log",
    stageId: "stage1-fundamentals",
    title: "전통적 메시지 큐와 분산 커밋 로그(Append-only Log) 비교",
    subtitle:
      "브로커 중심 푸시 큐(`RabbitMQ`)와 디스크 기반 분산 커밋 로그(`Kafka`)의 저장·소비·확장 방식 차이",
    updatedAt: "2026-12-28",
    estimatedMinutes: 12,
    summaryPoints: [
      {
        label: "저장 모델의 전환",
        text: "전통적 MQ는 메시지를 소비 즉시 삭제하는 임시 버퍼로 동작합니다. 반면 `Kafka`는 이벤트를 디스크 끝에 순차 추가하는 **불변 커밋 로그(Append-only Log)**에 보존합니다.",
      },
      {
        label: "Pull & 상태 책임",
        text: "`Kafka` 브로커는 컨슈머별 읽기 위치(`Offset`)를 추적하거나 데이터를 푸시하지 않습니다. 컨슈머가 자신의 처리 속도에 맞춰 `Offset`을 기준으로 **Pull**합니다.",
      },
      {
        label: "다중 소비와 재처리",
        text: "로그가 보존(`Retention`)되는 동안 결제·정산·분석·알림 등 여러 컨슈머 그룹이 **동일 이벤트를 독립적으로 반복 소비(Replay)**할 수 있습니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "append-only-commit-log",
        term: "분산 커밋 로그 (`Append-only Commit Log`)",
        englishTerm: "Distributed Append-only Commit Log",
        oneLineDef:
          "모든 레코드를 수정·삭제 없이 파일 끝에만 순차 기록하고, 단조 증가하는 `Offset`으로 위치를 식별하는 불변 로그 자료구조입니다.",
        whyItExists:
          "전통적 브로커는 메시지 전달 여부(ACK)를 메모리와 인덱스로 개별 추적하고 소비 후 제거합니다. 이 구조에서는 다중 구독이나 과거 데이터 재처리가 늘어날수록 브로커 병목이 커집니다.",
        howItWorks: [
          "불변 기록 (Immutable Append): 프로듀서가 보낸 레코드는 파티션 로그 파일 끝에만 추가됩니다. 기존 오프셋의 내용은 수정되지 않습니다.",
          "브로커의 단순화 (Dumb Broker): 브로커는 개별 컨슈머 상태를 기억하는 대신 로그 보존 기간(`retention.ms` / `retention.bytes`)만 관리합니다.",
          "독립적 커서 (`Offset` Pointer): 각 `Consumer Group`은 자신만의 오프셋을 전진시킵니다. 한 그룹의 지연이나 재처리가 다른 그룹에 영향을 주지 않습니다.",
          "시간 여행 재처리 (Replay): 버그를 수정하거나 새 데이터 웨어하우스 파이프라인을 추가할 때 오프셋을 과거로 되돌려 이벤트를 다시 소비합니다.",
        ],
        comparison: {
          title: "전통적 메시지 큐(`RabbitMQ` 등) vs 분산 이벤트 스트리밍(`Kafka`)",
          headers: ["비교 항목", "전통적 메시지 큐 (Smart Broker)", "Apache Kafka (Smart Consumer)"],
          rows: [
            [
              "전송 방식 & 배압",
              "브로커가 컨슈머로 **Push** (Slow Consumer 시 브로커 메모리·큐 적체)",
              "컨슈머가 처리 가능량만큼 **Pull** (`max.poll.records`로 자율 배압 제어)",
            ],
            [
              "소비 후 데이터 생명주기",
              "ACK 수신 즉시 큐에서 **삭제** (단일 소비 지향)",
              "`Retention` 정책까지 디스크에 **보존** (다중 그룹 독립 소비·Replay 가능)",
            ],
            [
              "순서 보장 단위",
              "단일 큐 기반이나 다중 컨슈머 경쟁 소비 시 순서 깨짐",
              "파티션(`Partition`) 단위로 **엄격한 FIFO 순서** 보장",
            ],
            [
              "적합한 워크로드",
              "복잡한 라우팅, 작업 큐(Task Queue), 건별 우선순위·TTL 처리",
              "대용량 이벤트 스트림, 로그·CDC 파이프라인, 다중 마이크로서비스 팬아웃",
            ],
          ],
        },
        mentalModel:
          "전통적 MQ가 읽고 나면 바로 파쇄되는 **우편함**에 가깝다면, `Kafka`는 누구나 페이지 번호(`Offset`)만 기억하면 언제든 다시 펼쳐 볼 수 있는 **공유 회계 원장(Ledger)**입니다.",
      },
      {
        id: "pull-model-and-fanout",
        term: "컨슈머 Pull 모델과 결합도 분리 (`Decoupling`)",
        englishTerm: "Consumer-Driven Pull Model & Pub-Sub Decoupling",
        oneLineDef:
          "컨슈머가 브로커 데이터를 능동적으로 `fetch`해 감으로써 생산 급증과 소비 속도 편차를 로그 버퍼로 흡수하는 구조입니다.",
        whyItExists:
          "Push 모델에서는 프로듀서 트래픽 폭증 시 느린 컨슈머가 OOM으로 종료되기 쉽습니다. 반대로 브로커가 컨슈머별 유량 제어를 맡으면 브로커 처리량이 급락합니다.",
        howItWorks: [
          "배치 페치 최적화 (Batch Fetch): 컨슈머는 `fetch.min.bytes`와 `fetch.max.wait.ms` 기준으로 데이터를 묶어 요청함으로써 네트워크 왕복 횟수를 줄입니다.",
          "트래픽 스파이크 흡수 (Shock Absorber): 프로듀서가 초당 10만 건을 쏟아내도 컨슈머는 자기 DB 처리 능력에 맞춰 일정 속도로 소비합니다.",
          "제로 커플링 팬아웃 (Zero-Coupling Fan-out): 주문 이벤트를 결제·알림·검색 색인 서비스가 각자 구독해도 프로듀서 코드나 브로커 부하는 크게 늘지 않습니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "fetch.min.bytes / fetch.max.wait.ms",
            role: "브로커가 최소 데이터량이 모이거나 최대 대기 시간이 찰 때까지 응답을 보류해 배치 효율을 높입니다.",
            example: "fetch.min.bytes=1024, fetch.max.wait.ms=500",
          },
          {
            name: "max.poll.records",
            role: "한 번의 `poll()` 호출로 애플리케이션에 반환할 최대 레코드 수로 백프레셔(Backpressure)를 조절합니다.",
            example: "max.poll.records=500",
          },
        ],
        mentalModel:
          "Push는 주방장이 손님 입에 쉴 새 없이 음식을 밀어 넣는 방식입니다. Pull은 **회전초밥 레일(`Log`)** 위에서 손님(`Consumer`)이 자기 식사 속도에 맞춰 접시를 집어 가는 구조입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "이벤트 생산 (`Append`)",
        detail: "프로듀서가 주문·결제 이벤트를 토픽의 특정 파티션 로그 끝에 순차 추가합니다.",
        tag: "Producer",
      },
      {
        step: "Step 2",
        title: "불변 로그 영속화",
        detail: "브로커는 소비 여부와 무관하게 설정된 보존 기간 동안 디스크 세그먼트에 데이터를 유지합니다.",
        tag: "Commit Log",
      },
      {
        step: "Step 3",
        title: "독립적 Pull 소비",
        detail: "결제 서비스(Group A)는 최신 오프셋을, 분석 배치(Group B)는 과거 오프셋을 각자 속도로 `fetch`합니다.",
        tag: "Multi-Consumer",
      },
      {
        step: "Step 4",
        title: "오프셋 리셋 재처리",
        detail: "장애 복구나 로직 수정 시 컨슈머 그룹의 오프셋만 되감아 과거 이벤트를 무손실 재계산합니다.",
        tag: "Replay",
      },
    ],
    architectureMermaid: `flowchart LR
  P["Producer<br/>(주문 서비스)"] -->|"1. Append (Offset 0..N)"| LOG["Kafka Partition Log<br/>[0][1][2][3][4][5]"]
  LOG -->|"2. Pull (Offset 5)"| CG1["Consumer Group A<br/>(결제 처리 · 실시간)"]
  LOG -->|"2. Pull (Offset 2)"| CG2["Consumer Group B<br/>(검색 색인 · 준실시간)"]
  LOG -->|"3. Replay (Offset 0부터 재조회)"| CG3["Consumer Group C<br/>(데이터 웨어하우스 배치)"]`,
    diagramCaption:
      "동일한 불변 커밋 로그를 여러 컨슈머 그룹이 서로 다른 오프셋 위치에서 간섭 없이 Pull하며, 필요 시 과거 오프셋으로 되돌려 재처리합니다.",
    decisionMatrix: [
      {
        scenario: "하나의 도메인 이벤트를 여러 마이크로서비스가 각자 속도로 소비하고 향후 신규 소비자도 과거 이력을 적재해야 한다.",
        choice: "`Kafka` 기반 이벤트 스트리밍 채택",
        why: "커밋 로그 보존과 독립 오프셋 덕분에 프로듀서 변경 없이 다중 소비와 과거 Replay를 지원합니다.",
        pitfall: "단순 인메모리 큐나 소비 즉시 삭제형 브로커를 쓰면 신규 소비자 추가 시 과거 이력 백필이 불가능합니다.",
      },
      {
        scenario: "복잡한 토픽/헤더 라우팅 규칙, 건별 우선순위 큐, 단건 ACK/NACK 작업 분배가 핵심이다.",
        choice: "`RabbitMQ` 등 전통적 메시지 브로커 검토",
        why: "Exchange 라우팅, 메시지 단위 TTL·우선순위·DLX 제어가 훨씬 직관적입니다.",
        pitfall: "Kafka에서 건별 우선순위나 임의 중간 레코드 삭제를 구현하려 하면 파티션 설계가 과도하게 복잡해집니다.",
      },
      {
        scenario: "트래픽 급증 시 느린 다운스트림 DB 때문에 전체 API 스레드가 블로킹된다.",
        choice: "`Kafka`를 완충 버퍼로 두고 컨슈머가 `max.poll.records`를 낮춰 Pull 소비",
        why: "요청을 로그에 빠르게 적재해 응답 시간을 분리하고, 컨슈머가 DB 수용량만큼만 꺼내 처리합니다.",
        pitfall: "Push 기반 웹훅이나 동기 RPC로 연결하면 다운스트림 지연이 업스트림 장애로 즉시 전파됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf01-qa1",
        question: "Kafka가 전통적인 메시지 큐(RabbitMQ 등)와 가장 본질적으로 다른 점은 무엇이며, 왜 대용량 스트리밍에 유리한가요?",
        intent: "브로커의 상태 관리 책임 분리(Smart Consumer / Dumb Broker)와 불변 커밋 로그 구조를 이해하는지 평가합니다.",
        modelAnswer:
          "전통적 MQ는 브로커가 개별 메시지의 전달·ACK 상태를 추적하고 소비 후 삭제하는 Push 중심 구조입니다. 그래서 컨슈머가 늘거나 재처리가 필요할 때 브로커 부하가 커집니다. 반면 Kafka는 이벤트를 디스크의 Append-only 커밋 로그에 보존하고, 컨슈머가 자신의 Offset을 관리하며 배치 단위로 Pull합니다. 브로커는 순차 디스크 I/O와 페이지 캐시에 집중해 높은 처리량을 내며, 다중 컨슈머 그룹도 간섭 없이 동일 이벤트를 독립 소비·재처리할 수 있습니다.",
        followUp: "그렇다면 Kafka를 쓰지 않고 RabbitMQ나 Redis Streams를 선택하는 게 더 나은 경우는 언제인가요?",
      },
      {
        id: "kf01-qa2",
        question: "Kafka에서 컨슈머가 메시지를 Pull할 때, 브로커에 데이터가 없으면 폴링 요청이 불필요한 CPU/네트워크 부하를 유발하지 않나요?",
        intent: "Long Polling 기반의 `fetch.min.bytes` 및 `fetch.max.wait.ms` 동작 원리를 아는지 확인합니다.",
        modelAnswer:
          "Kafka 컨슈머는 빈 응답을 계속 주고받는 Busy-waiting 대신 Long Polling 방식으로 동작합니다. 브로커는 `fetch.min.bytes` 이상의 데이터가 쌓일 때까지 최대 `fetch.max.wait.ms` 동안 응답을 보류합니다. 조건이 채워지거나 타임아웃에 도달하면 모아둔 배치를 한 번에 반환하므로, 트래픽이 한산한 구간에서도 불필요한 네트워크 왕복을 줄일 수 있습니다.",
        followUp: "`fetch.max.wait.ms`를 너무 크게 설정하면 실시간성(Latency)에 어떤 영향이 생기나요?",
      },
    ],
    examTraps: [
      {
        trap: "Kafka를 '메시지를 한 번 전달하고 지우는 일반 큐'처럼 설계함",
        reason: "소비 즉시 메시지가 삭제된다고 오해해 재처리와 다중 구독 이점을 놓치기 쉽습니다.",
        fix: "메시지 삭제는 소비 여부와 무관하게 `Retention` 정책(시간/용량/Compaction)으로 결정된다는 점을 기준으로 설계하세요.",
      },
      {
        trap: "건별 우선순위 처리나 임의 레코드 중간 삭제를 Kafka 토픽 내부에서 기대함",
        reason: "Append-only 로그 구조에서는 중간 삽입, 삭제, 우선순위 재정렬이 지원되지 않습니다.",
        fix: "우선순위가 필요하면 High/Low 전용 토픽으로 분리해 소비 비율을 다르게 가져가야 합니다.",
      },
    ],
    studyChecklist: [
      "Push 모델과 Pull 모델의 배압(Backpressure) 제어 차이를 설명할 수 있다.",
      "Append-only 커밋 로그가 다중 컨슈머 그룹 및 Replay를 가능하게 하는 이유를 말할 수 있다.",
      "`fetch.min.bytes`와 `fetch.max.wait.ms`의 처리량·지연 트레이드오프를 이해한다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Documentation — Introduction",
        url: "https://kafka.apache.org/documentation/#intro",
      },
      {
        label: "Apache Kafka Design — Persistence & Efficiency",
        url: "https://kafka.apache.org/documentation/#design",
      },
    ],
  },
  {
    slug: "kafka-topic-partition-offset-segment",
    stageId: "stage1-fundamentals",
    title: "Topic, Partition, Offset과 디스크 Segment 물리 구조",
    subtitle:
      "논리 단위(`Topic`), 수평 확장 단위(`Partition`), 물리 파일(`.log`·`.index`·`.timeindex`)과 `Sparse Index` 탐색 원리",
    updatedAt: "2026-12-28",
    estimatedMinutes: 13,
    summaryPoints: [
      {
        label: "논리 vs 물리 단위",
        text: "`Topic`은 논리적 스트림 이름이고, 실제 저장·복제·순서 보장·병렬 처리 단위는 **`Partition`**입니다.",
      },
      {
        label: "물리 세그먼트 분할",
        text: "파티션 디렉터리 내부에는 일정 크기(`segment.bytes`, 기본 1GB)마다 롤링되는 `.log`, `.index`, `.timeindex` **Segment 파일 세트**가 저장됩니다.",
      },
      {
        label: "O(log N) + 순차 스캔",
        text: "Kafka는 모든 오프셋을 색인하는 대신 **`Sparse Index`(.index)**로 근사 위치를 이진 탐색(`O(log N)`)합니다. 그 뒤 `.log` 파일을 짧게 순차 스캔해 레코드를 찾습니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "topic-partition-offset",
        term: "`Topic`, `Partition`, `Offset`의 계층과 순서 보장 범위",
        englishTerm: "Topic · Partition · Monotonic Offset",
        oneLineDef:
          "`Topic`은 여러 `Partition`으로 샤딩되어 브로커에 분산 저장되며, 각 `Partition` 내부 레코드는 고유한 64비트 정수 `Offset`을 가집니다.",
        whyItExists:
          "단일 서버 디스크와 네트워크 대역폭 한계를 넘기 위해 하나의 토픽을 여러 파티션으로 나눠 클러스터 전체에 병렬 분산해야 합니다.",
        howItWorks: [
          "파티션 단위 순서 보장 (Per-Partition Ordering): 토픽 전체 순서는 보장되지 않습니다. 기록 순서는 **같은 파티션 내부에서만** 엄격히 유지됩니다.",
          "메시지 키 해싱 (Key-based Routing): 동일 `Key`(예: `orderId`)를 지정하면 같은 파티션으로 라우팅되므로 엔티티 단위 이벤트 순서를 지킬 수 있습니다.",
          "단조 증가 오프셋 (Immutable Offset): 각 파티션은 0부터 시작하는 독립 오프셋 시퀀스를 가집니다. `(topic, partition, offset)` 조합이 전역 고유 좌표가 됩니다.",
          "파티션 수 변경 주의: 파티션 수를 늘릴 수는 있지만 키 해시(`murmur2(key) % N`) 매핑이 바뀌어 기존 키와 신규 키의 순서 정합성이 깨질 수 있습니다. 또한 **파티션 축소는 지원되지 않습니다**.",
        ],
        keyFieldsOrFlags: [
          {
            name: "num.partitions",
            role: "토픽 생성 시 파티션 수를 명시하지 않았을 때 적용되는 브로커 기본값입니다.",
            example: "num.partitions=12 (초기 설계 시 확장 여유 고려)",
          },
          {
            name: "Log End Offset (LEO)",
            role: "파티션에 다음에 기록될 새 레코드의 오프셋 번호(마지막 오프셋 + 1)입니다.",
            example: "메시지 0..99 저장 시 LEO = 100",
          },
        ],
        mentalModel:
          "`Topic`은 **고속도로 노선명(경부선)**, `Partition`은 **차선(1차선·2차선·3차선)**, `Offset`은 각 차선 바닥의 **거리 표지(0m, 1m, 2m)**에 해당합니다. 같은 차선 안에서는 추월이 없지만 다른 차선끼리는 도착 순서가 엇갈릴 수 있습니다.",
      },
      {
        id: "segment-and-sparse-index",
        term: "디스크 `Segment`와 `Sparse Index` 탐색 원리",
        englishTerm: "Log Segment (.log / .index / .timeindex) & Sparse Index",
        oneLineDef:
          "파티션 데이터를 일정 크기·시간 단위로 나눈 파일 집합이 `Segment`이며, 메모리에 매핑(`mmap`)되는 희소 인덱스로 오프셋을 빠르게 탐색합니다.",
        whyItExists:
          "파티션 전체를 단일 거대 파일로 유지하면 만료된 데이터를 삭제(Retention)할 때 파일 앞부분을 잘라내는 비용이 커지고 인덱스 크기도 비대해집니다.",
        howItWorks: [
          "세그먼트 롤링 (Segment Rolling): 쓰기 중인 `Active Segment`가 `log.segment.bytes`(기본 1GB) 또는 `log.roll.ms`에 도달하면 닫히고 새 세그먼트가 열립니다.",
          "파일 명명 규칙: 각 세그먼트 파일 이름은 첫 번째 레코드의 오프셋(20자리 0패딩)으로 지정됩니다. 덕분에 파일명 목록만으로도 이진 탐색이 가능합니다.",
          "희소 인덱스 (`Sparse Index`): `.index` 파일은 `log.index.interval.bytes`(기본 4KB)마다 `(상대 오프셋 4B, 물리 포지션 4B)` 엔트리만 기록해 메모리 점유를 낮춥니다.",
          "2단계 탐색: 오프셋이 속한 세그먼트를 찾은 뒤 `.index`를 이진 탐색해 직전 물리 위치를 얻습니다. 이후 `.log`에서 해당 지점부터 몇 KB만 순차 스캔합니다.",
        ],
        comparison: {
          title: "파티션 디렉터리 내 물리 파일 3종",
          headers: ["확장자", "저장 내용", "핵심 역할"],
          rows: [
            [
              "`.log`",
              "실제 레코드 배치(Header, Key, Value, Timestamp, CRC)",
              "디스크 순차 쓰기 및 `sendfile` 전송의 원본 데이터 파일",
            ],
            [
              "`.index`",
              "`(Relative Offset, Physical Position)` 희소 매핑",
              "특정 오프셋의 `.log` 내 바이트 위치를 `O(log N)`으로 탐색",
            ],
            [
              "`.timeindex`",
              "`(Timestamp, Relative Offset)` 희소 매핑",
              "`offsetsForTimes()` 기반 시간대별 오프셋 조회 및 `Retention` 만료 판단",
            ],
          ],
        },
        mentalModel:
          "`.index` 파일은 모든 단어를 담은 색인 대신 **백과사전의 50페이지 단위 챕터 목차(Sparse Index)**처럼 동작합니다. 가장 가까운 앞 페이지를 찾은 뒤 몇 장만 넘기면 원하는 레코드에 도달합니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "파티션 라우팅",
        detail: "메시지 `Key` 해싱으로 대상 파티션(`my-topic-3`)을 결정해 파티션 내 순서를 보장합니다.",
        tag: "Partitioning",
      },
      {
        step: "Step 2",
        title: "Active Segment 쓰기",
        detail: "현재 활성화된 세그먼트 `.log` 끝에 배치 레코드를 append하고 간격마다 `.index`/`.timeindex`를 갱신합니다.",
        tag: "Active Segment",
      },
      {
        step: "Step 3",
        title: "세그먼트 롤링 & 삭제",
        detail: "1GB 도달 시 새 세그먼트를 생성하며, 보존 기한이 지난 과거 세그먼트는 파일 단위 `unlink`로 즉시 삭제합니다.",
        tag: "Rolling",
      },
      {
        step: "Step 4",
        title: "오프셋 2단계 탐색",
        detail: "컨슈머가 특정 오프셋 요청 시 파일명 이진 탐색 → `.index` 이진 탐색 → `.log` 짧은 순차 스캔으로 반환합니다.",
        tag: "Lookup",
      },
    ],
    architectureMermaid: `flowchart TB
  T["Topic: orders"] --> P0["Partition 0<br/>(Broker 1)"]
  T --> P1["Partition 1<br/>(Broker 2)"]
  subgraph DIR["/kafka-logs/orders-0/"]
    S1["00000000000000000000.log<br/>00000000000000000000.index<br/>00000000000000000000.timeindex<br/>(Closed Segment - 삭제 대상)"]
    S2["00000000000001048576.log<br/>00000000000001048576.index<br/>00000000000001048576.timeindex<br/>(Active Segment - 쓰기 중)"]
  end
  P0 --> DIR`,
    diagramCaption:
      "토픽은 파티션으로 나뉘어 브로커에 분산되며, 각 파티션 디렉터리는 고정 크기 단위로 롤링되는 세그먼트(.log/.index/.timeindex) 파일들로 구성됩니다.",
    decisionMatrix: [
      {
        scenario: "동일 사용자의 주문 생성 → 결제 완료 → 취소 이벤트 순서가 반드시 지켜져야 한다.",
        choice: "`userId` 또는 `orderId`를 메시지 `Key`로 지정해 단일 파티션으로 라우팅",
        why: "동일 키는 항상 같은 파티션에 매핑되므로 파티션 내부 FIFO 순서가 보장됩니다.",
        pitfall: "`Key=null`로 전송하면 스티키 파티셔너에 의해 여러 파티션에 흩어져 상태 전이 순서가 역전됩니다.",
      },
      {
        scenario: "파티션 수를 초기 4개에서 향후 트래픽 증가를 대비해 몇 개로 잡을지 고민 중이다.",
        choice: "목표 처리량과 최대 컨슈머 인스턴스 수를 고려해 넉넉히 산정(예: 12~24개), 단 과도한 수천 개 생성은 지양",
        why: "파티션은 나중에 늘리면 키 해시 순서가 깨지고 줄일 수도 없지만, 너무 많으면 파일 핸들과 리밸런싱·리더 선출 부하가 커집니다.",
        pitfall: "단일 브로커당 파티션 수를 무분별하게 수만 개씩 늘리면 FD 고갈 및 장애 복구 지연이 발생합니다.",
      },
      {
        scenario: "특정 시각(예: 어제 오후 3시 장애 시점)의 오프셋부터 데이터를 다시 읽고 싶다.",
        choice: "`.timeindex` 기반 `offsetsForTimes()` API 호출로 시작 오프셋 조회",
        why: "각 세그먼트가 `.timeindex`를 유지하므로 전체 `.log`를 스캔하지 않고도 타임스탬프에 근접한 오프셋을 빠르게 찾습니다.",
        pitfall: "프로듀서가 타임스탬프를 잘못 주입(`CreateTime` 왜곡)하면 `.timeindex` 탐색 위치가 어긋날 수 있습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf02-qa1",
        question: "Kafka에서 하나의 토픽 파티션을 단일 파일에 계속 쓰지 않고 Segment 파일로 쪼개어 관리하는 이유는 무엇인가요?",
        intent: "데이터 보존/삭제(`unlink`) 효율성과 인덱스 메모리·탐색 성능을 이해하는지 검증합니다.",
        modelAnswer:
          "파티션을 하나의 거대 파일로 두면 보존 기간이 지난 앞부분 레코드를 삭제할 때 파일 재작성(Rewrite)과 락이 필요해 디스크 I/O가 폭발합니다. 세그먼트로 분할하면 만료된 과거 세그먼트 파일(`.log`, `.index`)만 OS 레벨에서 `unlink`로 즉시 삭제할 수 있습니다. 또한 활성 세그먼트만 쓰기 락과 페이지 캐시에 집중시키고, 파일명 기준 이진 탐색으로 오프셋 조회 범위도 좁힐 수 있습니다.",
        followUp: "Active Segment가 아직 보존 기간이 지났는데도 삭제되지 않는 경우가 있다면 왜 그럴까요?",
      },
      {
        id: "kf02-qa2",
        question: "Kafka의 `.index` 파일은 왜 모든 오프셋을 저장하지 않고 Sparse Index(희소 인덱스) 구조를 채택했나요?",
        intent: "메모리 효율(Page Cache / mmap)과 순차 스캔 비용 간의 트레이드오프 이해도를 봅니다.",
        modelAnswer:
          "수십억 건의 레코드마다 오프셋-포지션 매핑을 기록하면 인덱스 파일 자체가 거대해져 메모리에 상주시키기 어렵습니다. Kafka는 `log.index.interval.bytes`(기본 4KB) 간격으로만 엔트리를 기록해 `.index` 크기를 극도로 작게 유지하고 `mmap`으로 메모리에 올려둡니다. 조회 시에는 `.index`에서 이진 탐색으로 직전 위치를 찾고, `.log`에서 최대 4KB 이내만 순차 스캔하면 되므로 메모리 효율과 O(1)에 가까운 조회 성능을 동시에 얻습니다.",
        followUp: "파티션 개수를 무조건 많이 늘리면 성능이 계속 좋아지나요? 어떤 부작용이 생기나요?",
      },
    ],
    examTraps: [
      {
        trap: "Kafka 토픽 전체에서 메시지 순서가 보장된다고 가정함",
        reason: "파티션이 2개 이상이면 컨슈머가 각 파티션을 병렬로 읽기 때문에 파티션 간 순서는 보장되지 않습니다.",
        fix: "순서가 중요한 도메인 키(`orderId`, `userId`)를 반드시 메시지 `Key`로 설정해 동일 파티션에 모아야 합니다.",
      },
      {
        trap: "운영 중인 토픽의 파티션을 늘려도 기존 키 기반 순서가 유지될 것이라 생각함",
        reason: "파티션 수 `N`이 변하면 `hash(key) % N` 결과가 달라져 같은 키의 신규 메시지가 다른 파티션으로 갈 수 있습니다.",
        fix: "키 기반 순서가 절대적인 토픽은 초기 파티션 수를 충분히 잡거나, 변경 시 신규 토픽 마이그레이션을 고려하세요.",
      },
    ],
    studyChecklist: [
      "`Topic`·`Partition`·`Offset`의 관계와 순서 보장 범위(파티션 내부)를 명확히 말할 수 있다.",
      "세그먼트 롤링(`segment.bytes`)과 삭제가 파일 단위 `unlink`로 이뤄지는 원리를 안다.",
      "`.log`, `.index`, `.timeindex` 3개 파일의 역할과 Sparse Index 탐색 절차를 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Documentation — Topics and Logs",
        url: "https://kafka.apache.org/documentation/#intro_topics",
      },
      {
        label: "Apache Kafka Design — Log Compaction & Segment Files",
        url: "https://kafka.apache.org/documentation/#design_filesystem",
      },
    ],
  },
  {
    slug: "kafka-high-throughput-pagecache-zerocopy",
    stageId: "stage1-fundamentals",
    title: "순차 디스크 I/O, OS Page Cache, Zero-copy(`sendfile`) 고처리량 원리",
    subtitle:
      "디스크 기반 스토리지로 고처리량을 내는 시스템 원리와 TLS 환경의 `sendfile` 제약",
    updatedAt: "2026-12-28",
    estimatedMinutes: 13,
    summaryPoints: [
      {
        label: "순차 디스크 I/O",
        text: "현대 OS와 디스크(HDD/SSD 모두)에서 **순차 쓰기/읽기**는 랜덤 I/O보다 수백 배 빠릅니다. 이 특성 덕분에 JVM 힙을 거치지 않고 OS 커널 영역에 직접 기록할 수 있습니다.",
      },
      {
        label: "OS Page Cache 활용",
        text: "Kafka는 자체 JVM 애플리케이션 캐시를 크게 두지 않고 **OS 커널의 Page Cache**에 읽기/쓰기를 위임합니다. 덕분에 GC Pause와 이중 캐싱을 회피합니다.",
      },
      {
        label: "Zero-copy (`sendfile`)",
        text: "컨슈머가 데이터를 읽을 때 커널 버퍼 → 유저 공간 → 소켓 버퍼 복사를 생략하고 NIC로 직행해 CPU 사용량과 컨텍스트 스위칭을 줄입니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "sequential-io-and-page-cache",
        term: "순차 디스크 I/O & OS Page Cache 위임",
        englishTerm: "Sequential Disk I/O & OS Page Cache",
        oneLineDef:
          "JVM 힙 메모리에 객체를 캐싱하는 대신 Append-only 순차 쓰기와 OS 커널의 `Page Cache`를 직접 활용해 GC 없는 고속 I/O를 달성합니다.",
        whyItExists:
          "JVM 힙에 대량 메시지를 캐싱하면 객체 직렬화 오버헤드(실제 바이트의 수 배)와 대규모 Stop-The-World GC 멈춤이 발생해 브로커 지연이 급등합니다.",
        howItWorks: [
          "순차 I/O의 위력 (Sequential Access): 디스크 헤드 탐색(Seek) 없는 순차 쓰기/읽기는 OS의 Read-ahead와 Write-coalescing 최적화를 끌어내 네트워크 대역폭에 근접한 속도를 냅니다.",
          "JVM 힙 최소화: Kafka 브로커 권장 JVM 힙은 **4~8GB** 정도로 작게 유지합니다. 서버의 나머지 수십~수백 GB RAM은 모두 OS `Page Cache`로 남겨둡니다.",
          "재시작 내성 (Warm Cache): JVM 프로세스를 재시작해도 OS Page Cache는 커널에 남습니다. 캐시 웜업 비용 없이 재기동 직후에도 고성능을 유지할 수 있습니다.",
          "실시간 소비 히트: 방금 프로듀서가 쓴 레코드는 Page Cache에 올라가 있으므로, 컨슈머가 실시간으로 읽을 때 물리 디스크 읽기 없이 메모리에서 바로 서빙됩니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "KAFKA_HEAP_OPTS",
            role: "브로커 JVM 힙 크기를 제한해 가용 RAM 대부분을 OS Page Cache에 할당합니다.",
            example: "-Xmx6g -Xms6g (전체 RAM 64GB 서버 기준)",
          },
          {
            name: "log.flush.interval.messages / ms",
            role: "매 쓰기마다 `fsync()`를 강제하지 않고 OS 백그라운드 플러시에 맡기는 기본 정책을 제어합니다.",
            example: "기본값(Long.MAX_VALUE) 유지 권장 — 내구성은 Replication으로 보장",
          },
        ],
        mentalModel:
          "일반 서버가 물건을 창고에서 **자체 진열대(JVM 힙)**로 옮겨놓고 대청소(`GC`)하느라 영업을 멈춘다면, Kafka는 **물류센터(OS 커널 Page Cache)** 직통 레일에 바이트 덩어리를 그대로 태워 보내는 구조입니다.",
      },
      {
        id: "zero-copy-sendfile",
        term: "Zero-copy (`sendfile` 시스템 콜)와 TLS 트레이드오프",
        englishTerm: "Zero-copy Data Transfer (`sendfile`) & TLS Caveat",
        oneLineDef:
          "디스크에서 읽은 데이터를 유저 공간(JVM)으로 복사하지 않고 커널 내부에서 Page Cache → NIC(네트워크 소켓 버퍼)로 직접 전달하는 기법입니다.",
        whyItExists:
          "전통적 파일 전송(`read()` + `write()`)은 커널↔유저 모드 전환 4회와 데이터 복사 4회를 유발합니다. 대량 팬아웃 환경에서는 이 비용 때문에 브로커 CPU가 포화됩니다.",
        howItWorks: [
          "전통적 경로 (4 Copy, 4 Context Switch): Disk → Kernel Buffer → User Buffer(JVM) → Socket Buffer → NIC Buffer 순으로 복사와 모드 전환이 반복됩니다.",
          "Zero-copy 경로 (DMA Scatter-Gather): `sendfile()`을 호출하면 Disk → Kernel Page Cache로 DMA 복사가 일어납니다. 이후 소켓 버퍼에는 위치·길이 디스크립터만 넘기고 NIC가 Page Cache에서 직접 DMA 전송합니다.",
          "배치 압축 보존: 프로듀서가 `lz4`·`zstd`로 압축한 레코드 배치를 브로커가 풀지 않고 그대로 디스크에 씁니다. 컨슈머 전송 때도 압축된 상태 그대로 `sendfile`로 보냅니다(End-to-End Compression).",
          "TLS/SSL 암호화 한계: 브로커 구간에 TLS를 켜면 커널이 암호화를 수행할 수 없어 유저 공간(JVM)으로 데이터를 올려 암호화해야 합니다. 따라서 TLS 활성화 시 **`sendfile` Zero-copy는 비활성화**됩니다.",
        ],
        comparison: {
          title: "전통적 `read/write` vs Kafka `sendfile` Zero-copy 비교",
          headers: ["항목", "전통적 전송 (`read` + `write`)", "Zero-copy (`sendfile` + DMA)"],
          rows: [
            [
              "데이터 복사 횟수",
              "4회 (DMA 2회 + CPU 복사 2회)",
              "2회 (DMA 2회, **CPU 복사 0회**)",
            ],
            [
              "컨텍스트 스위칭",
              "4회 (Kernel ↔ User 왕복)",
              "2회 (시스템 콜 진입/반환)",
            ],
            [
              "TLS(SSL) 적용 시",
              "유저 공간 암호화 수행 (동일 경로)",
              "Zero-copy 불가 → 유저 공간 버퍼 경로로 폴백",
            ],
          ],
        },
        mentalModel:
          "일반 전송은 택배를 창고(커널)에서 매장(유저 공간)으로 꺼내 재포장한 뒤 다시 트럭(소켓)에 싣는 과정입니다. Zero-copy는 **물류창고 컨베이어벨트에서 배송 트럭으로 바로 싣는 구조**이며, 선물 포장(`TLS 암호화`)이 필요할 때만 매장으로 꺼내옵니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "압축 배치 순차 Append",
        detail: "프로듀서가 압축한 레코드 배치를 브로커가 디코딩 없이 `.log` 파일 끝과 OS Page Cache에 순차 기록합니다.",
        tag: "Sequential Write",
      },
      {
        step: "Step 2",
        title: "OS Page Cache 유지",
        detail: "최신 데이터는 커널 RAM(Page Cache)에 상주하며 `fsync` 동기 블로킹 대신 복제본으로 내구성을 확보합니다.",
        tag: "Page Cache",
      },
      {
        step: "Step 3",
        title: "`sendfile` 호출",
        detail: "컨슈머의 Fetch 요청 시 Java NIO `FileChannel.transferTo()`가 커널 `sendfile` 시스템 콜을 실행합니다.",
        tag: "Zero-copy",
      },
      {
        step: "Step 4",
        title: "DMA 직접 전송",
        detail: "유저 공간(JVM) 복사 없이 Page Cache에서 NIC 버퍼로 직접 DMA 전송해 CPU 사용률을 최소화합니다.",
        tag: "DMA Transfer",
      },
    ],
    architectureMermaid: `flowchart LR
  D["Disk Segment (.log)"] -->|"1. DMA Read"| PC["OS Page Cache<br/>(Kernel Space)"]
  PC -->|"2. Descriptor만 전달"| SB["Socket Buffer<br/>(Kernel Space)"]
  PC -->|"3. DMA Scatter-Gather<br/>(CPU Copy 0회)"| NIC["NIC Buffer<br/>(Network)"]
  JVM["Kafka JVM Heap<br/>(4~8GB 유지, 데이터 미경유)"] -.->|"transferTo() 제어만 수행"| PC`,
    diagramCaption:
      "Kafka 브로커의 JVM은 sendfile 제어권만 호출하며, 실제 바이트 데이터는 커널 Page Cache에서 NIC 버퍼로 직접 DMA 전송됩니다.",
    decisionMatrix: [
      {
        scenario: "초고처리량 Kafka 브로커 노드의 서버 RAM(64GB) 중 JVM 힙을 얼마나 할당할지 결정해야 한다.",
        choice: "`-Xmx6g -Xms6g` 정도로 제한하고 나머지 ~55GB를 OS Page Cache로 남김",
        why: "Kafka 브로커는 메타데이터와 요청 버퍼 외에 대용량 힙을 쓰지 않으며, Page Cache가 클수록 실시간 컨슈머 히트율이 올라갑니다.",
        pitfall: "일반 WAS처럼 힙에 32GB 이상을 할당하면 Page Cache가 줄어들어 디스크 읽기가 폭증하고 GC Pause까지 길어집니다.",
      },
      {
        scenario: "브로커 디스크 내구성 때문에 매 메시지 쓰기마다 `fsync()`를 강제하는 설정(`flush.messages=1`)을 고민 중이다.",
        choice: "기본값 유지(OS 비동기 플러시 위임) + Replication(`acks=all`, `RF=3`)으로 내구성 확보",
        why: "건별 `fsync`는 순차 I/O 이점을 파괴해 처리량을 수십 배 떨어뜨립니다. Kafka는 단일 노드 디스크 플러시 대신 다중 브로커 복제로 장애 내구성을 얻습니다.",
        pitfall: "`flush.messages=1`을 켜면 레이턴시가 급증해 클러스터 전체 처리량이 무너집니다.",
      },
      {
        scenario: "보안 컴플라이언스로 브로커-클라이언트 간 TLS 암호화를 활성화했더니 브로커 CPU가 평소보다 높아졌다.",
        choice: "TLS 환경에서는 `sendfile` Zero-copy가 비활성화됨을 인지하고 CPU 코어 여유분 및 kTLS/압축(`zstd`/`lz4`) 최적화 검토",
        why: "JVM 유저 공간에서 TLS 암호화를 수행해야 하므로 Page Cache → JVM → Socket 복사가 발생하기 때문입니다.",
        pitfall: "TLS를 켠 뒤에도 Zero-copy가 동작한다고 착각해 CPU 사이징을 과소 산정하면 병목이 납니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf03-qa1",
        question: "Kafka는 데이터를 메모리가 아닌 디스크에 저장하는데도 어떻게 초당 수백만 건의 높은 처리량을 낼 수 있나요?",
        intent: "순차 I/O, OS Page Cache, Zero-copy, 배치/압축의 4가지 핵심 메커니즘을 체계적으로 설명하는지 봅니다.",
        modelAnswer:
          "Append-only 로그 구조 덕분에 디스크 랜덤 탐색 없이 순차 I/O만 수행할 수 있습니다. 자체 JVM 캐시 대신 OS Page Cache를 직접 활용해 GC 오버헤드 없이 최신 데이터를 RAM에서 서빙하는 점도 큽니다. 컨슈머 전송 단계에서는 `sendfile` Zero-copy로 커널에서 NIC로 직접 데이터를 넘겨 CPU 복사와 컨텍스트 스위칭을 줄입니다. 여기에 프로듀서가 압축 배치로 묶어 보낸 데이터를 브로커가 압축 해제 없이 그대로 저장·전송하는 최적화가 더해집니다.",
        followUp: "브로커에 TLS(SSL)를 적용하면 이 중 어떤 최적화 기법이 깨지며 어떻게 대응해야 할까요?",
      },
      {
        id: "kf03-qa2",
        question: "Kafka 브로커에서 `fsync()`를 매 쓰기마다 호출하지 않으면 브로커가 갑자기 전원 차단될 때 데이터가 유실되지 않나요?",
        intent: "Kafka의 내구성 철학(단일 노드 디스크 Flush vs 다중 노드 복제 ISR)을 이해하는지 확인합니다.",
        modelAnswer:
          "단일 브로커의 전원이 갑자기 차단되면 OS Page Cache에만 있던 미플러시 데이터는 사라질 수 있습니다. Kafka는 느린 동기 `fsync` 대신 `Replication Factor >= 3`, `acks=all`, `min.insync.replicas=2` 조합으로 내구성을 확보합니다. 서로 다른 물리 브로커와 가용영역의 Page Cache에 데이터를 동시 복제하므로, 모든 복제본이 한꺼번에 정전되지 않는 한 데이터는 유실되지 않습니다.",
        followUp: "만약 단일 브로커 클러스터이거나 모든 브로커가 동일 랙/전원에 묶여 있다면 어떤 설정을 고려해야 할까요?",
      },
    ],
    examTraps: [
      {
        trap: "Zero-copy가 프로듀서 쓰기 경로에서도 똑같이 적용된다고 답함",
        reason: "`sendfile`은 디스크/페이지캐시 → 네트워크 소켓 방향의 **컨슈머 읽기(Fetch) 경로** 최적화입니다.",
        fix: "쓰기 경로는 배치 + 순차 I/O + Page Cache 적재, 읽기 경로는 `sendfile` Zero-copy로 정확히 구분해 설명하세요.",
      },
      {
        trap: "Kafka 브로커의 JVM Heap을 크게 잡을수록 캐시 히트가 늘어난다고 생각함",
        reason: "Kafka는 데이터를 JVM 힙에 캐싱하지 않고 OS Page Cache에 맡깁니다.",
        fix: "JVM 힙은 4~8GB로 작게 유지해 GC 시간을 줄이고, 남은 RAM을 OS Page Cache에 양보하는 것이 정석입니다.",
      },
    ],
    studyChecklist: [
      "전통적 `read+write`(4 copy, 4 context switch)와 `sendfile` Zero-copy의 차이를 도식화해 설명할 수 있다.",
      "Kafka 브로커 JVM 힙을 작게 유지하고 OS Page Cache에 의존하는 이유 2가지를 말할 수 있다.",
      "TLS 활성화 시 `sendfile`이 동작하지 않는 이유와 `fsync` 기본 정책의 배경을 이해한다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Design — Efficiency (Page Cache & Zero-copy)",
        url: "https://kafka.apache.org/documentation/#efficiency",
      },
      {
        label: "Apache Kafka Operations — Hardware & OS Tuning",
        url: "https://kafka.apache.org/documentation/#hwandos",
      },
    ],
  },
];
