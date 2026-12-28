import type { StudyTopicDetail } from "@/content/study-hub/types";

export const STAGE4_CS_TOPICS: StudyTopicDetail[] = [
  {
    slug: "arch-caching-cdn-consistency",
    stageId: "stage4-distributed-arch",
    title: "다계층 캐싱 전략(Look-Aside/Write-Back)과 정합성·스탬피드 대응",
    subtitle:
      "Browser·CDN·Local·Distributed 다계층 캐시 배치와 Cache-Aside/Write-Through/Write-Back 쓰기 전략, 캐시 정합성 붕괴·Thundering Herd·Penetration 방어",
    updatedAt: "2026-12-28",
    estimatedMinutes: 25,
    summaryPoints: [
      {
        label: "계층별 캐시 역할 분리",
        text: "정적·준정적 콘텐츠는 **CDN 엣지**에서 흡수하고, 핫 키 초저지연 읽기는 **L1 로컬 인메모리(Caffeine)**, 인스턴스 간 공유 상태는 **L2 분산 캐시(Redis)**로 분리해 네트워크 홉과 DB 부하를 동시에 줄입니다.",
      },
      {
        label: "쓰기 전략과 정합성",
        text: "실무 주력은 **Look-Aside + 쓰기 시 캐시 삭제(Cache Invalidation)**이며, Update 대신 Delete를 택해야 동시성 역전에 의한 영구 스테일 데이터(Stale Data)를 피할 수 있습니다.",
      },
      {
        label: "캐시 장애 연쇄 차단",
        text: "대규모 만료 시 DB가 마비되는 **Cache Stampede(Thundering Herd)**는 TTL 지터·Singleflight·PER로 방어하고, **Cache Penetration**은 Null 캐싱·Bloom Filter로 차단합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "cache-read-write-patterns",
        term: "캐시 읽기·쓰기 전략 (Look-Aside vs Write-Through vs Write-Back)",
        englishTerm: "Cache Read/Write Patterns",
        oneLineDef:
          "애플리케이션, 캐시, 원본 DB 사이에서 읽기 히트·미스 경로와 쓰기 동기화 시점을 어디에 두느냐에 따라 지연시간·정합성·유실 위험을 교환하는 패턴입니다.",
        whyItExists:
          "모든 쓰기를 DB에 즉시 반영하면 핫 데이터 쓰기 병목이 생기고, 반대로 캐시만 갱신하면 장애 시 데이터 유실과 정합성 불일치가 발생하기 때문에 워크로드 특성에 맞는 패턴 선택이 필요합니다.",
        howItWorks: [
          "**Look-Aside (Cache-Aside)**: 애플리케이션이 캐시를 먼저 조회하고 미스 시 DB에서 읽어 캐시에 적재(Lazy Loading)하며, 쓰기 시에는 DB 갱신 후 캐시를 무효화합니다.",
          "**Read-Through / Write-Through**: 캐시 계층 자체가 DB와 통신하며 읽기 미스 적재와 동기 쓰기를 대행해 캐시-DB 정합성을 높이지만, 쓰기 지연시간이 증가합니다.",
          "**Write-Back (Write-Behind)**: 쓰기를 캐시에만 기록해 즉시 응답한 뒤 비동기 배치로 DB에 반영하므로 쓰기 처리량이 극대화되지만 캐시 노드 장애 시 데이터 유실 위험이 존재합니다.",
          "**Refresh-Ahead**: TTL 만료 직전에 백그라운드 스레드가 선제 갱신해 사용자 요청 경로에서 캐시 미스 지연을 제거합니다.",
        ],
        comparison: {
          title: "주요 캐시 쓰기·적재 패턴 비교",
          headers: ["전략", "핵심 장점", "치명적 주의점 / 트레이드오프"],
          rows: [
            [
              "`Look-Aside` + Delete",
              "캐시 장애 시 DB 폴백 용이, 필요한 키만 적재",
              "초기 Cold Start 미스 및 동시 갱신 시 정합성 경합 발생",
            ],
            [
              "`Write-Through`",
              "캐시와 DB의 최신 상태 일치, 읽기 미스 최소화",
              "읽지 않을 데이터도 캐시에 적재되어 메모리 낭비·쓰기 지연 증가",
            ],
            [
              "`Write-Back`",
              "쓰기 버스트 흡수, DB IOPS·배치 쓰기 최적화",
              "캐시 장애·Eviction 시 미반영 데이터 유실 위험(영속 큐·WAL 보완 필요)",
            ],
          ],
        },
        mentalModel:
          "Look-Aside는 **도서관 사서 없이 내가 책상을 먼저 뒤지고 없으면 서고에서 꺼내오는 방식**, Write-Through는 **책상과 서고 장부를 동시에 적는 방식**, Write-Back은 **메모지에 먼저 적고 마감 때 서고에 몰아 옮기는 방식**입니다.",
      },
      {
        id: "cache-consistency-race",
        term: "캐시-DB 정합성 붕괴와 캐시 무효화 순서",
        englishTerm: "Cache-DB Consistency & Race Condition",
        oneLineDef:
          "DB 트랜잭션 커밋 시점과 캐시 갱신/삭제 시점이 엇갈릴 때 오래된 값이 캐시에 남아 이후 모든 조회가 오염되는 현상을 제어하는 원리입니다.",
        whyItExists:
          "분산 환경에서 DB와 Redis는 단일 원자적 2PC 트랜잭션으로 묶이지 않으므로, 동시 읽기/쓰기 스레드의 실행 순서 교차(Interleaving)가 정합성 버그를 유발합니다.",
        howItWorks: [
          "두 쓰기 요청이 동시에 `DB 갱신 → 캐시 Set`을 수행하면, 먼저 DB를 쓴 스레드 A가 느리게 캐시를 덮어써 최신 값 대신 구버전(Stale)을 영구 박제할 수 있으므로 **Update 대신 Delete**를 원칙으로 합니다.",
          "읽기 미스 스레드 R이 구버전 `v1`을 DB에서 읽은 직후, 쓰기 스레드 W가 `DB=v2 갱신 → 캐시 Delete`를 끝내고, 뒤이어 R이 `v1`을 캐시에 Set하면 정합성이 깨집니다.",
          "이를 완화하려면 쓰기 경로에서 **DB 커밋 완료 후 캐시 Delete**(트랜잭션 훅 `afterCommit`)를 실행하고, 극단적 경합 구간에서는 짧은 **Delayed Double Delete** 또는 **CDC(Debezium) 기반 비동기 무효화**를 결합합니다.",
          "최종 일관성(Eventual Consistency)조차 허용되지 않는 재고·잔액 데이터는 캐시 대신 DB Row Lock이나 Redis 단일 원자 연산(Lua)으로 직접 처리합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Update vs Delete",
            role: "쓰기 시 캐시에 새 값을 덮어쓰지 않고 키를 삭제해 다음 읽기에서 최신 DB 값을 적재",
            example: "DEL product:1042 (afterCommit)",
          },
          {
            name: "CDC 기반 Invalidation",
            role: "DB Binlog/WAL 변경 이벤트를 소비해 캐시를 삭제함으로써 비즈니스 로직과 무효화 결합도 제거",
            example: "MySQL Binlog -> Debezium -> Kafka -> Redis DEL",
          },
          {
            name: "Version / Fencing Token",
            role: "캐시 값에 단조 증가 버전 번호를 함께 저장하고 Lua 스크립트로 더 작은 버전의 Set을 거부",
            example: "if new_ver > cur_ver then SET",
          },
        ],
        mentalModel:
          "캐시 정합성의 제1원칙은 **캐시를 수정하려 들지 말고 지워버리는 것(Invalidate)**이며, 지연된 읽기 스레드의 역전까지 막으려면 **버전 비교나 CDC**로 마감해야 합니다.",
      },
      {
        id: "stampede-penetration-avalanche",
        term: "캐시 장애 3대 패턴: Stampede · Penetration · Avalanche",
        englishTerm: "Cache Stampede, Penetration & Avalanche",
        oneLineDef:
          "핫 키 만료 동시 미스(Stampede), 미존재 키 반복 조회(Penetration), 대량 키 동시 만료(Avalanche)로 원본 DB가 연쇄 마비되는 현상과 방어 기법입니다.",
        whyItExists:
          "캐시 적중률이 99%에서 0%로 떨어지는 단 몇 초 동안 DB에 평소의 100배 트래픽이 쏠리면 커넥션 풀이 고갈되어 전체 서비스 장애로 전이됩니다.",
        howItWorks: [
          "**Cache Stampede (Thundering Herd)**: 인기 키 만료 순간 수천 요청이 동시에 DB를 조회하는 현상으로, 프로세스 내 `Singleflight`(동일 키 1회만 DB 호출), 분산 뮤텍스(`SET NX`), 또는 **PER(Probabilistic Early Expiration)**로 만료 전 확률적 선제 갱신을 수행합니다.",
          "**Cache Penetration**: DB에도 없는 잘못된/악의적 ID를 계속 조회해 매번 캐시 미스가 발생하는 현상으로, **Null Object 캐싱**(짧은 TTL)과 **Bloom Filter**로 미존재 키를 캐시 앞에서 차단합니다.",
          "**Cache Avalanche**: 배치 적재 등으로 동일 TTL을 가진 키가 한꺼번에 만료되거나 Redis 노드가 다운되는 현상으로, **TTL Jitter**(랜덤 오프셋 추가)와 L1 로컬 캐시 폴백, 서킷 브레이커로 완화합니다.",
        ],
        comparison: {
          title: "캐시 3대 장애 유형별 원인과 핵심 방어선",
          headers: ["장애 유형", "발생 메커니즘", "1순위 방어 기법"],
          rows: [
            [
              "`Stampede`",
              "초고빈도 핫 키 1개의 TTL 만료 순간 다수 스레드가 동시 DB 조회",
              "`Singleflight` 요청 병합, `PER`(조기 확률 갱신), 분산 락",
            ],
            [
              "`Penetration`",
              "DB에 존재하지 않는 키 반복 요청으로 캐시·DB 모두 계속 미스",
              "`Bloom Filter` 사전 필터링 + `Null 값` 단기 캐싱",
            ],
            [
              "`Avalanche`",
              "대량 키 동시 만료 또는 캐시 클러스터 장애로 전체 요청이 DB로 쇄도",
              "`TTL Jitter`(예: `300s + rand(0,60s)`) + L1 캐시 + `Circuit Breaker`",
            ],
          ],
        },
        mentalModel:
          "**Stampede**는 문 하나에 수천 명이 몰려드는 병목, **Penetration**은 존재하지 않는 방을 계속 노크하는 도둑, **Avalanche**는 건물 전체 경비 시스템이 동시에 꺼지는 정전입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Edge / CDN & HTTP Cache",
        detail:
          "`Cache-Control: s-maxage`, `stale-while-revalidate`, `ETag`를 통해 정적 자산과 공용 API 응답을 오리진 진입 전 엣지에서 1차 종결합니다.",
        tag: "Edge Layer",
      },
      {
        step: "02",
        title: "L1 Local Cache (Near Cache)",
        detail:
          "초고빈도 읽기(설정·메타·핫 상품)는 애플리케이션 힙 내 `Caffeine`(W-TinyLFU)에 수 초 TTL로 두어 Redis 네트워크 RTT조차 제거합니다.",
        tag: "L1 In-Memory",
      },
      {
        step: "03",
        title: "L2 Distributed Cache & Coalescing",
        detail:
          "L1 미스 시 Redis 클러스터를 조회하고, 핫 키 만료 시 `Singleflight`와 `TTL Jitter`로 DB 동시 쿼리를 단일 요청으로 병합합니다.",
        tag: "L2 Redis",
      },
      {
        step: "04",
        title: "DB Commit & Async Invalidation",
        detail:
          "쓰기 트랜잭션 커밋 후 L2 키를 삭제하고, Redis Pub/Sub 또는 CDC 이벤트를 전파해 모든 인스턴스의 L1 캐시를 비동기로 무효화합니다.",
        tag: "Consistency",
      },
    ],
    architectureMermaid: `flowchart LR
  C["Client"] --> CDN["CDN Edge Cache"]
  CDN -->|Cache Miss| APP["App Server"]
  APP --> L1["L1 Local Cache (Caffeine)"]
  L1 -->|Miss + Singleflight| L2["L2 Redis Cluster"]
  L2 -->|Miss| DB["Primary / Replica DB"]
  DB -->|Binlog CDC| KAFKA["Kafka"]
  KAFKA -->|Invalidate L1 & L2| APP`,
    diagramCaption:
      "CDN → L1 로컬 캐시 → L2 Redis → DB로 이어지는 다계층 읽기 경로와 CDC 기반 비동기 캐시 무효화 루프",
    decisionMatrix: [
      {
        scenario: "읽기 비중 99%의 상품 상세·메타 정보",
        choice: "L1 Caffeine + L2 Redis (`Look-Aside` + `TTL Jitter`)",
        why: "핫 키에 의한 Redis 단일 샤드 네트워크/CPU 대역폭 포화를 L1 캐시가 흡수합니다.",
        pitfall: "L1 무효화 전파(Pub/Sub) 누락 시 인스턴스 간 최대 L1 TTL만큼 응답이 달라질 수 있습니다.",
      },
      {
        scenario: "초당 수만 건 발생하는 조회수·좋아요 카운트",
        choice: "Redis `INCR` + `Write-Back` 배치 동기화",
        why: "DB Row Lock 경합을 피하면서 인메모리 원자 카운팅 후 주기적으로 RDB에 Flush 합니다.",
        pitfall: "Redis 메모리 Eviction이나 장애 시 최근 몇 초의 카운트가 유실될 수 있으므로 AOF/복제를 고려해야 합니다.",
      },
      {
        scenario: "존재하지 않는 회원/상품 ID 대량 크롤링·공격",
        choice: "`Bloom Filter` + `Null Caching`(짧은 TTL 30초)",
        why: "DB 인덱스 스캔 전에 99% 이상의 미존재 키를 O(k) 비트 연산으로 조기 차단합니다.",
        pitfall: "신규 데이터 생성 시 Bloom Filter에 즉시 추가하지 않으면 정상 데이터도 차단될 수 있습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cache-update-vs-delete",
        question: "데이터 수정 시 캐시를 새 값으로 갱신(Update)하지 않고 삭제(Invalidate)하는 이유는 무엇인가요?",
        intent:
          "동시성 환경에서 DB와 캐시 간 Race Condition에 의한 Stale Data 고착 현상을 이해하고 있는지 확인합니다.",
        modelAnswer:
          "두 쓰기 요청 A(구버전)와 B(신버전)가 동시에 실행될 때 DB에서는 A→B 순으로 커밋되었더라도 네트워크 지연으로 캐시 Update는 B→A 순으로 역전될 수 있습니다. 이 경우 캐시에는 영구히 A의 구버전 데이터가 남게 됩니다. 반면 쓰기 시 캐시를 삭제(Delete)하면 역전 확률이 크게 줄고, 읽기 미스 시점에 DB에서 최신 값을 다시 적재하므로 정합성 회복이 훨씬 안전합니다. 또한 실제로 읽히지 않을 데이터까지 캐시 메모리에 미리 적재해 직렬화 비용을 치르는 낭비도 방지합니다.",
        followUp:
          "그렇다면 읽기 스레드가 DB에서 구버전 v1을 읽은 뒤 지연되었다가, 쓰기 스레드의 DB=v2 커밋 및 캐시 Delete 이후에 v1을 캐시에 Set하는 역전은 어떻게 막을 수 있나요?",
      },
      {
        id: "qa-l1-l2-invalidation",
        question: "L1 로컬 캐시와 L2 분산 캐시를 함께 쓸 때 인스턴스 간 L1 정합성은 어떻게 유지하나요?",
        intent:
          "다계층 캐시 도입 시 발생하는 서버별 데이터 불일치 문제와 실무 해결 패턴을 아는지 평가합니다.",
        modelAnswer:
          "L1 로컬 캐시는 각 서버 JVM/프로세스 메모리에 격리되어 있으므로 한 서버가 DB와 L2 Redis를 갱신해도 다른 서버의 L1에는 구버전이 남습니다. 이를 해결하려면 첫째, L1 TTL을 매우 짧게(예: 3~10초) 제한해 불일치 창(Staleness Window)을 통제하고, 둘째, 갱신 서버가 Redis Pub/Sub이나 Kafka 브로드캐스트 토픽에 무효화 키 이벤트를 발행해 모든 WAS 인스턴스가 수신 즉시 자신의 L1 키를 evict하도록 구성합니다. 네트워크 유실 가능성을 대비해 짧은 L1 TTL을 최후의 안전장치로 반드시 병행합니다.",
        followUp:
          "만약 Redis Pub/Sub 메시지가 일시적 네트워크 단절로 유실되면 어떤 보완책을 둘 수 있나요?",
      },
      {
        id: "qa-stampede-per",
        question: "인기 이벤트 페이지의 단일 핫 키가 만료될 때 발생하는 Cache Stampede를 어떻게 해결할 건가요?",
        intent:
          "Singleflight, 분산 락, PER(Probabilistic Early Expiration) 등 실무 스탬피드 방어 전략 비교 능력을 검증합니다.",
        modelAnswer:
          "먼저 동일 JVM/인스턴스 내부로 몰리는 동시 요청은 `Singleflight` 패턴으로 묶어 대표 스레드 1개만 DB를 조회하고 나머지는 해당 Future/Promise 결과를 공유하게 합니다. 여러 서버 인스턴스에 걸쳐 발생하는 동시 미스는 Redis 분산 뮤텍스(`SET key NX PX`)로 1대만 갱신하게 하거나, 더 우아하게는 **PER(Probabilistic Early Expiration)** 알고리즘을 적용합니다. PER은 TTL이 완전히 0이 되기 전 남은 시간과 재계산 소요 시간(`delta`)을 기반으로 일부 요청이 확률적으로 먼저 백그라운드/단일 갱신을 수행하므로, 락 대기 없이 만료 절벽 자체를 없앱니다.",
        followUp:
          "분산 락으로 DB 갱신을 직렬화할 때 락을 획득한 서버가 갱신 도중 죽거나 타임아웃이 나면 대기 중인 수천 개 요청은 어떻게 처리해야 하나요?",
      },
    ],
    examTraps: [
      {
        trap: "Look-Aside 패턴에서 @Transactional 내부에서 캐시 삭제(DEL)를 호출한다",
        reason:
          "트랜잭션이 아직 커밋되기 전에 캐시가 삭제되면 다른 읽기 요청이 커밋 전 구버전 데이터를 DB에서 읽어 다시 캐시에 박제하거나, 트랜잭션 롤백 시 불필요한 캐시 미스만 유발합니다.",
        fix: "반드시 DB 트랜잭션 커밋 완료 후(`TransactionSynchronizationManager.afterCommit` 또는 Transactional Outbox/CDC) 캐시를 무효화합니다.",
      },
      {
        trap: "Redis를 주 저장소처럼 쓰면서 Eviction 정책을 `allkeys-lru`로 둔다",
        reason:
          "메모리 상한에 도달하면 TTL이 남아 있는 중요 세션/락 키까지 임의로 제거되어 인증 실패나 분산 락 붕괴 사고가 발생합니다.",
        fix: "캐시 전용 클러스터(`allkeys-lru` / `allkeys-lfu`)와 영속·락·세션용 클러스터(`noeviction`)를 물리적으로 분리합니다.",
      },
    ],
    studyChecklist: [
      "Look-Aside, Read/Write-Through, Write-Back 각각의 지연·정합성·장애 복구 특성을 설명할 수 있다.",
      "캐시 Update 대신 Delete를 쓰는 이유와 `Read-Miss` vs `Write` 교차 역전 시나리오를 그릴 수 있다.",
      "Cache Stampede, Penetration, Avalanche를 구분하고 Singleflight·PER·Bloom Filter·TTL Jitter를 연결할 수 있다.",
      "L1 로컬 캐시 + L2 Redis 구조에서 Pub/Sub/CDC 무효화와 짧은 TTL 방어를 설계할 수 있다.",
    ],
    officialDocs: [
      {
        label: "AWS Caching Best Practices (Whitepaper)",
        url: "https://docs.aws.amazon.com/whitepapers/latest/database-caching-strategies-using-redis/caching-patterns.html",
      },
      {
        label: "Redis Client-Side Caching & Invalidation",
        url: "https://redis.io/docs/latest/develop/clients/client-side-caching/",
      },
      {
        label: "MDN HTTP Caching (CDN & Stale-While-Revalidate)",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
      },
    ],
  },
  {
    slug: "arch-async-messaging-eda-outbox",
    stageId: "stage4-distributed-arch",
    title: "비동기 메시징, EDA와 Transactional Outbox / Saga 패턴",
    subtitle:
      "모놀리스/MSA 간 결합도를 낮추는 Event-Driven Architecture, Dual-Write 문제를 해결하는 Transactional Outbox & CDC, 분산 트랜잭션 Choreography/Orchestration Saga",
    updatedAt: "2026-12-28",
    estimatedMinutes: 25,
    summaryPoints: [
      {
        label: "EDA의 핵심 가치",
        text: "동기 REST 호출 사슬을 이벤트 발행-구독으로 전환해 서비스 간 **시간적·공간적 결합도**를 낮추고 트래픽 스파이크를 메시지 버퍼로 흡수합니다.",
      },
      {
        label: "Dual-Write 해결",
        text: "DB 저장과 Kafka 발행을 2PC 없이 묶으면 부분 실패(유실·유령 이벤트)가 발생하므로, 같은 DB 트랜잭션에 이벤트를 적재하는 **Transactional Outbox + CDC/Polling**으로 원자성을 보장합니다.",
      },
      {
        label: "Saga와 멱등성",
        text: "MSA 분산 트랜잭션은 2PC 대신 로컬 트랜잭션과 **보상 트랜잭션(Compensating Transaction)** 연쇄인 Saga로 구현하며, 모든 컨슈머는 At-least-once 전달을 전제로 **멱등성**을 갖춰야 합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "dual-write-and-outbox",
        term: "Dual-Write 문제와 Transactional Outbox 패턴",
        englishTerm: "Dual-Write Problem & Transactional Outbox",
        oneLineDef:
          "비즈니스 DB 상태 변경과 메시지 브로커(Kafka/RabbitMQ) 발행을 단일 로컬 DB 트랜잭션으로 묶어 상태-이벤트 불일치를 원천 차단하는 패턴입니다.",
        whyItExists:
          "RDB와 Kafka는 서로 다른 분산 시스템이므로 DB 커밋 후 Kafka 발행이 실패하거나(이벤트 유실), Kafka 발행 후 DB가 롤백되면(유령 이벤트) 두 시스템 상태가 영구히 어긋납니다.",
        howItWorks: [
          "비즈니스 테이블(`orders`)을 INSERT/UPDATE할 때 **동일한 DB 로컬 트랜잭션** 안에서 `outbox_events` 테이블에 이벤트 페이로드를 함께 INSERT합니다.",
          "트랜잭션이 커밋되면 두 작업이 모두 반영되고, 롤백되면 둘 다 사라지므로 원자성이 보장됩니다.",
          "별도의 **Message Relay** 프로세스가 `outbox` 테이블을 주기적으로 폴링(Polling Publisher)하거나, **Debezium 같은 CDC(Change Data Capture)**가 DB Transaction Log(Binlog/WAL)를 tailing해 Kafka 토픽으로 발행합니다.",
          "발행 보장 모델은 **At-least-once**이므로 Relay 장애 재시작 시 동일 이벤트가 중복 발행될 수 있어, 컨슈머 측에서 `event_id` 기반 중복 제거(Inbox/Idempotency)가 필수입니다.",
        ],
        comparison: {
          title: "Outbox Relay 방식 비교: Polling Publisher vs Log-Tailing CDC",
          headers: ["구분", "Polling Publisher", "Transaction Log Tailing (CDC)"],
          rows: [
            [
              "구현 복잡도",
              "애플리케이션/배치 쿼리만으로 단순 구현",
              "Debezium·Kafka Connect 등 별도 CDC 인프라 운영 필요",
            ],
            [
              "DB 부하 및 지연",
              "주기적 `SELECT` 폴링으로 DB 부하 및 폴링 주기만큼 지연 발생",
              "DB 로그(Binlog/WAL)를 비침습적으로 읽어 밀리초 단위 저지연",
            ],
            [
              "장애 복구·정리",
              "`published` 상태 업데이트 및 인덱스/파티션 Purge 관리 필요",
              "오프셋 기반으로 재처리 가능, Outbox 테이블 즉시 정리/파티셔닝 용이",
            ],
          ],
        },
        mentalModel:
          "Dual-Write는 **은행 장부에 적고 우체통에 편지를 따로 넣다 한쪽을 빠뜨리는 실수**이고, Outbox는 **은행 장부 옆칸에 우편물 대기열을 같이 적어두고 전담 집배원(CDC)이 꺼내 부치는 구조**입니다.",
      },
      {
        id: "saga-pattern-choreography-orchestration",
        term: "분산 트랜잭션 Saga: Choreography vs Orchestration",
        englishTerm: "Saga Pattern (Choreography & Orchestration)",
        oneLineDef:
          "여러 마이크로서비스에 걸친 비즈니스 플로우를 각 서비스의 로컬 트랜잭션과 실패 시 역순 보상 트랜잭션의 시퀀스로 관리하는 패턴입니다.",
        whyItExists:
          "MSA에서 2단계 커밋(2PC/XA)을 사용하면 모든 참여 DB가 락을 쥔 채 네트워크 왕복을 기다려야 하므로 가용성과 처리량이 급락합니다.",
        howItWorks: [
          "**Choreography (코레오그래피)**: 중앙 제어자 없이 각 서비스가 이벤트를 발행하고 다음 서비스가 구독해 반응합니다(예: `OrderCreated` → 재고 차감 → `StockReserved` → 결제 → `PaymentFailed` → 재고 복구 보상).",
          "**Orchestration (오케스트레이션)**: 중앙 Saga Orchestrator(예: Temporal, 상태 머신)가 각 서비스에 커맨드를 보내고 응답/타임아웃에 따라 다음 단계나 보상 트랜잭션을 지시합니다.",
          "Saga는 ACID의 **격리성(Isolation)**을 포기하고 최종 일관성(Eventual Consistency)을 취하므로, 진행 중 상태(`PENDING`, `CANCELLING`)가 외부에 노출되는 **Dirty Read**를 막기 위해 시맨틱 락(Semantic Lock)이나 상태 플래그를 설계해야 합니다.",
        ],
        comparison: {
          title: "Choreography vs Orchestration 트레이드오프",
          headers: ["비교 항목", "Choreography", "Orchestration"],
          rows: [
            [
              "적합한 워크플로우",
              "2~4단계의 단순한 이벤트 반응 흐름",
              "분기·재시도·타임아웃·보상이 복잡한 다단계 결제/주문 흐름",
            ],
            [
              "결합도 및 가시성",
              "단일 장애점(SPOF)은 없으나 전체 흐름 추적과 순환 의존성 파악이 어려움",
              "전체 상태 머신이 한곳에 모여 가시성과 디버깅이 뛰어나나 오케스트레이터 복잡도 집중",
            ],
            [
              "변경·확장성",
              "신규 구독자 추가가 쉬우나 이벤트 스키마/순서 변경 시 연쇄 영향",
              "새 단계 추가 시 오케스트레이터만 수정하면 되어 순서 통제가 명확함",
            ],
          ],
        },
        mentalModel:
          "Choreography는 **신호 없이 서로 눈치껏 바통을 넘기는 재즈 밴드**, Orchestration은 **악보를 보고 각 악기 연주와 실수 시 수습까지 지휘하는 오케스트라 지휘자**입니다.",
      },
      {
        id: "delivery-semantics-dlq-inbox",
        term: "메시지 전달 보장과 DLQ · Inbox 멱등 처리",
        englishTerm: "Delivery Semantics, DLQ & Inbox Pattern",
        oneLineDef:
          "네트워크 분할과 컨슈머 재시도가 일상인 비동기 파이프라인에서 유실·중복·독약 메시지(Poison Pill)를 격리하고 최종 상태를 정확히 맞추는 안전장치입니다.",
        whyItExists:
          "브로커가 아무리 안정적이어도 컨슈머가 DB 커밋 후 오프셋 커밋 직전에 죽으면 메시지가 재전달되므로, 비즈니스 계층의 멱등성이 없으면 중복 결제·중복 적립이 발생합니다.",
        howItWorks: [
          "실전 분산 메시징은 대개 **At-least-once**를 채택하고, 컨슈머에 **Inbox(Processed Event) 테이블**을 두어 비즈니스 변경과 `event_id` 기록을 동일 트랜잭션으로 커밋해 **Effective Exactly-once**를 달성합니다.",
          "일시적 장애(네트워크 타임아웃)는 지수 백오프 재시도(Retry Topic)로 복구하고, 역직렬화 오류나 비즈니스 검증 실패 같은 영구 오류는 무한 재시도(Head-of-Line Blocking)를 막기 위해 **DLQ(Dead Letter Queue)**로 격리합니다.",
          "이벤트 페이로드 설계 시 **Thin Event(ID만 전달)**와 **Fat Event(스냅샷 전체 전달)** 중 API 역호출 부하·최신성 요구에 따라 선택하고, Schema Registry로 하위 호환성(Backward/Forward)을 강제합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Idempotency Key / Inbox",
            role: "메시지 UUID를 PK/Unique 제약으로 저장해 중복 소비를 트랜잭션 레벨에서 차단",
            example: "INSERT INTO inbox_events(event_id) ON CONFLICT DO NOTHING",
          },
          {
            name: "Retry Topic + DLQ",
            role: "5s -> 1m -> 10m 지연 재시도 후 한계 초과 시 DLQ로 격리해 정상 파티션 소비 지연 방지",
            example: "order.retry.1m -> order.dlq",
          },
          {
            name: "Pivot / Retriable / Compensatable",
            role: "Saga 단계의 3가지 성격 분류(취소 가능 / 결정 지점 / 무조건 성공해야 하는 재시도 가능 단계)",
            example: "결제 승인(Pivot) 이후 포인트 적립은 반드시 Retriable 설계",
          },
        ],
        mentalModel:
          "Inbox는 **이미 도장을 찍은 공문은 두 번 결재하지 않는 접수대**, DLQ는 **불량 택배 때문에 컨베이어 벨트 전체가 멈추지 않게 옆으로 빼두는 검수 바구니**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Local TX + Outbox Insert",
        detail:
          "주문 서비스가 `orders` 테이블 상태 변경과 `outbox_events` 행 삽입을 단일 DB 트랜잭션으로 커밋해 Dual-Write 불일치를 차단합니다.",
        tag: "Atomicity",
      },
      {
        step: "02",
        title: "CDC / Relay Publish",
        detail:
          "Debezium CDC가 DB Binlog/WAL에서 Outbox INSERT를 읽어 Kafka 토픽(`order.events`)으로 파티션 키(`order_id`)와 함께 발행합니다.",
        tag: "Message Relay",
      },
      {
        step: "03",
        title: "Saga Step & Inbox Check",
        detail:
          "재고/결제 서비스가 이벤트를 소비할 때 `inbox_events` 테이블에 `event_id`를 기록해 중복 소비를 멱등하게 걸러낸 뒤 로컬 상태를 갱신합니다.",
        tag: "Idempotent Consumer",
      },
      {
        step: "04",
        title: "Compensation or DLQ Triage",
        detail:
          "후속 단계 실패 시 역순 보상 커맨드/이벤트를 발행해 상태를 원복하고, 역직렬화·영구 오류 메시지는 Retry 토픽을 거쳐 DLQ로 격리합니다.",
        tag: "Recovery",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant O as Order Service
  participant DB as Order DB (Outbox)
  participant CDC as Debezium CDC
  participant K as Kafka Broker
  participant P as Payment Service
  O->>DB: BEGIN TX: INSERT orders + INSERT outbox
  DB-->>O: COMMIT
  CDC->>DB: Tail WAL / Binlog
  CDC->>K: Publish OrderCreated (key=orderId)
  K->>P: Deliver OrderCreated
  P->>P: Check Inbox (event_id) & Process Payment
  alt Payment Failed
    P->>K: Publish PaymentFailed
    K->>O: Trigger Compensating TX (Cancel Order)
  end`,
    diagramCaption:
      "Transactional Outbox + Debezium CDC 기반 이벤트 발행과 결제 실패 시 보상 트랜잭션(Saga) 실행 흐름",
    decisionMatrix: [
      {
        scenario: "결제 완료 후 알림톡/이메일/적립 등 3개 부가 작업 트리거",
        choice: "Transactional Outbox + Choreography EDA",
        why: "결제 트랜잭션 응답 속도를 유지하면서 후속 서비스 간 느슨한 결합과 독립 확장을 보장합니다.",
        pitfall: "DB 커밋 직전 외부 API를 호출하면 롤백 시 알림이 잘못 발송되는 Dual-Write 버그가 납니다.",
      },
      {
        scenario: "주문-재고-결제-쿠폰-배송까지 실패 시 엄격한 역순 보상이 필요한 워크플로우",
        choice: "Orchestration Saga + 상태 머신(또는 Temporal)",
        why: "분기와 타임아웃, 보상 순서가 복잡할 때 중앙 오케스트레이터가 전체 상태 추적과 장애 복구를 단순화합니다.",
        pitfall: "보상 트랜잭션 자체가 실패할 수 있으므로 보상 API도 반드시 멱등성과 재시도를 지원해야 합니다.",
      },
      {
        scenario: "일부 손상된 메시지(Poison Pill) 때문에 컨슈머 Lag가 무한 증가",
        choice: "횟수 제한 Retry Topic + DLQ 격리 및 알람",
        why: "파티션 내 단일 불량 메시지로 인해 뒤따르는 정상 주문 수만 건이 지연되는 Head-of-Line Blocking을 끊습니다.",
        pitfall: "동일 Aggregate ID의 순서 보장이 중요하다면 DLQ 이관 시 후속 이벤트 처리 정책을 명시해야 합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-dual-write-outbox",
        question: "DB 트랜잭션 커밋 직후 Kafka 이벤트를 발행하면 왜 문제가 되며, Outbox 패턴은 이를 어떻게 해결하나요?",
        intent:
          "이종 저장소 간 Dual-Write의 실패 케이스(유실 vs 유령 메시지)와 Outbox + CDC의 원자성 원리를 정확히 설명하는지 봅니다.",
        modelAnswer:
          "DB 커밋 후 Kafka에 발행하는 방식은 DB는 성공했는데 브로커 네트워크 장애나 프로세스 크래시로 발행이 실패하면 이벤트가 영구 유실됩니다. 반대로 트랜잭션 내부에서 먼저 Kafka에 발행한 뒤 DB 커밋이 실패하면 실제로는 없는 주문의 이벤트가 전파되는 유령 이벤트가 발생합니다. 이를 2PC 없이 해결하기 위해 같은 RDB 트랜잭션 내에 비즈니스 테이블과 `outbox_events` 테이블을 함께 기록합니다. 그러면 두 작업이 단일 ACID 커밋에 묶이며, 이후 Debezium 같은 CDC가 WAL/Binlog를 읽어 Kafka로 안전하게 전달하므로 상태와 이벤트의 최종 정합성이 보장됩니다.",
        followUp:
          "Outbox 테이블이 계속 쌓이면 DB 용량과 인덱스가 비대해지는데 실무에서는 어떻게 정리하나요?",
      },
      {
        id: "qa-saga-isolation",
        question: "Saga 패턴은 ACID의 격리성(Isolation)을 보장하지 못하는데, 이로 인한 동시성 이상 현상은 어떻게 완화하나요?",
        intent:
          "Saga의 약점인 Dirty Read / Lost Update와 Semantic Lock, Pivot Transaction 같은 실무 완화 기법을 아는지 검증합니다.",
        modelAnswer:
          "Saga는 각 단계마다 로컬 트랜잭션을 커밋하므로 Saga가 완전히 끝나기 전 중간 상태가 다른 트랜잭션에 노출될 수 있습니다. 이를 완화하기 위해 첫째, **Semantic Lock**을 사용해 첫 단계에서 엔티티 상태를 `PENDING`이나 `RESERVED`로 마킹하고 완료/보상 시점까지 타 트랜잭션의 수정을 막습니다. 둘째, **Commutative Updates(교환 법칙적 연산)**를 적용해 잔액 덮어쓰기 대신 `balance = balance - amount` 형태로 순서에 무관한 증감을 수행합니다. 셋째, **Pivot Transaction** 이전에는 취소 가능한 단계만 배치하고 이후에는 반드시 재시도로 성공시킬 수 있는 단계만 두어 보상 불능 상태를 예방합니다.",
        followUp:
          "보상 트랜잭션 수행 도중 네트워크 타임아웃으로 실패하면 시스템은 어떤 상태가 되며 어떻게 복구하나요?",
      },
    ],
    examTraps: [
      {
        trap: "Kafka가 Exactly-once Semantics(EOS)를 지원하므로 컨슈머 DB 저장도 별도 멱등성 처리가 필요 없다",
        reason:
          "Kafka EOS는 브로커 내부(Read-Process-Write: Kafka→Kafka)에만 엄격히 적용되며, 컨슈머가 외부 RDB나 API를 호출한 뒤 오프셋을 커밋하는 경계에서는 중복 실행이 발생할 수 있습니다.",
        fix: "외부 DB를 갱신하는 모든 컨슈머는 반드시 `event_id` Unique Key(Inbox 패턴)나 상태 전이 조건(`WHERE status = 'PENDING'`)으로 멱등성을 구현합니다.",
      },
      {
        trap: "이벤트 스키마를 바꿀 때 기존 필드 타입을 변경하거나 필수 필드를 삭제한다",
        reason:
          "비동기 브로커에는 아직 과거 버전 이벤트가 남아 있고 프로듀서/컨슈머 배포 시점이 어긋나 역직렬화 장애와 전체 파이프라인 중단을 일으킵니다.",
        fix: "Schema Registry를 도입해 Backward/Forward Compatibility 규칙(Optional 필드 추가만 허용, 기존 필드 의미·타입 불변)을 강제합니다.",
      },
    ],
    studyChecklist: [
      "Dual-Write 문제의 두 가지 실패 모드(유실·유령 이벤트)와 Transactional Outbox의 해결 원리를 설명할 수 있다.",
      "Polling Publisher와 Log-Tailing CDC(Debezium)의 지연·DB 부하·운영 복잡도 차이를 비교할 수 있다.",
      "Saga의 Choreography와 Orchestration 선택 기준 및 Semantic Lock 같은 격리성 보완책을 제시할 수 있다.",
      "At-least-once 환경에서 Inbox 멱등 처리와 Retry Topic + DLQ 설계를 연결해 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Microservices.io - Pattern: Transactional Outbox",
        url: "https://microservices.io/patterns/data/transactional-outbox.html",
      },
      {
        label: "Microservices.io - Pattern: Saga",
        url: "https://microservices.io/patterns/data/saga.html",
      },
      {
        label: "Debezium Documentation - Outbox Event Router",
        url: "https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html",
      },
    ],
  },
  {
    slug: "arch-resilience-rate-limit-circuit-breaker",
    stageId: "stage4-distributed-arch",
    title: "장애 격리 전술: Rate Limiter, Circuit Breaker, Retry/Backoff와 멱등성",
    subtitle:
      "연쇄 장애(Cascading Failure)를 끊어내는 Bulkhead·Timeout·Circuit Breaker 상태 머신, Retry Storm을 막는 Exponential Backoff + Jitter, Idempotency-Key 구현",
    updatedAt: "2026-12-28",
    estimatedMinutes: 25,
    summaryPoints: [
      {
        label: "장애 전파 차단 3종 세트",
        text: "모든 외부 I/O에는 **Timeout**이 기본이며, 스레드·커넥션 풀을 의존성별로 격리하는 **Bulkhead**와 실패율 임계치 초과 시 즉시 실패(Fail-Fast)하는 **Circuit Breaker**로 연쇄 장애를 차단합니다.",
      },
      {
        label: "재시도 폭풍 억제",
        text: "무작정 즉시 재시도하면 장애 서버에 N배의 트래픽이 쏠리는 Retry Storm이 발생하므로 **Exponential Backoff + Full Jitter**와 서버별 **Retry Budget**을 함께 적용해야 합니다.",
      },
      {
        label: "안전한 재시도의 전제",
        text: "네트워크 타임아웃은 '실패'가 아니라 '결과 미확인'이므로, 결제·주문 같은 비멱등 쓰기 API는 클라이언트가 발행한 **Idempotency-Key**를 서버가 원자적으로 검증해야 중복 실행을 막습니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "circuit-breaker-and-bulkhead",
        term: "Circuit Breaker 상태 머신과 Bulkhead 격리",
        englishTerm: "Circuit Breaker & Bulkhead Pattern",
        oneLineDef:
          "응답이 느려지거나 에러율이 치솟은 하위 의존성으로의 호출을 조기에 차단해(Circuit Breaker), 상위 서비스의 스레드와 커넥션 자원이 고갈되는 연쇄 장애를 막는 패턴입니다.",
        whyItExists:
          "하위 결제사 API가 30초 타임아웃에 빠지면 요청을 보낸 상위 서버의 톰캣 스레드/커넥션 풀이 모두 대기 상태로 묶여 무관한 정상 API까지 함께 다운됩니다.",
        howItWorks: [
          "**Closed 상태**: 정상 호출을 통과시키며 슬라이딩 윈도우(Count 또는 Time 기반)로 실패율과 느린 호출 비율(`slowCallRateThreshold`)을 감시합니다.",
          "**Open 상태**: 임계치를 넘기면 회로를 열어 하위 호출 없이 즉시 예외나 **Fallback(캐시 응답, 기본값)**을 반환해 하위 시스템이 회복할 시간을 줍니다.",
          "**Half-Open 상태**: 대기 시간(`waitDurationInOpenState`) 경과 후 소수의 프로브 요청(`permittedNumberOfCallsInHalfOpenState`)만 통과시켜 성공 시 Closed, 실패 시 다시 Open으로 전이합니다.",
          "**Bulkhead**: 선박의 격벽처럼 외부 API별로 스레드 풀이나 세마포어 동시성 상한을 분리해 한 외부 연동이 지연되어도 다른 기능의 자원을 침범하지 못하게 격리합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "slidingWindowSize & failureRateThreshold",
            role: "최근 N건(또는 N초) 호출 중 실패율(%)이 임계치를 넘으면 Open 전이",
            example: "window=100, failureRate=50%, slowCallDuration=2s",
          },
          {
            name: "Semaphore vs ThreadPool Bulkhead",
            role: "동시 호출 수만 카운트해 가벼운 Semaphore vs 타임아웃 강제 중단·별도 큐 격리가 가능한 ThreadPool",
            example: "ThreadPool(core=10, max=20, queue=50)",
          },
          {
            name: "Connect vs Read Timeout",
            role: "TCP 핸드셰이크 대기 상한(짧게 1~2s)과 응답 수신 대기 상한을 분리해 좀비 커넥션 방지",
            example: "connectTimeout=1000ms, readTimeout=3000ms",
          },
        ],
        mentalModel:
          "Circuit Breaker는 **과전류 시 집 전체 화재를 막으려 내려가는 두꺼비집(누전 차단기)**이고, Bulkhead는 **선체 한 칸에 물이 새도 배 전체가 가라앉지 않게 막는 방수 격벽**입니다.",
      },
      {
        id: "retry-backoff-jitter-and-load-shedding",
        term: "Retry Storm 방지: Exponential Backoff + Jitter & Load Shedding",
        englishTerm: "Exponential Backoff, Jitter & Load Shedding",
        oneLineDef:
          "일시적 장애 복구 시 모든 클라이언트가 같은 박자에 재시도해 서버를 다시 쓰러뜨리는 공명 현상을 무작위 지연(Jitter)과 부하 탈락(Load Shedding)으로 제어하는 기법입니다.",
        whyItExists:
          "게이트웨이→주문→결제→DB처럼 4계층에서 각각 3회씩 재시도하면 하위 DB에는 최대 3^4 = 81배의 트래픽 증폭(Retry Amplification)이 발생합니다.",
        howItWorks: [
          "**Exponential Backoff**: 재시도 대기 시간을 `base * 2^attempt`로 지수 증가시켜 하위 시스템의 회복 여유를 확보합니다.",
          "**Full Jitter**: `sleep = random(0, min(cap, base * 2^attempt))`로 클라이언트별 재시도 시점을 분산해 특정 초에 트래픽이 몰리는 Thundering Herd를 제거합니다.",
          "**Retry Budget & Deadline Propagation**: 전체 요청 중 재시도 비율 상한(예: 10~20%)을 두고, 최초 요청의 남은 데드라인(`grpc-timeout` 등)을 전파해 이미 클라이언트가 끊긴 작업의 재시도를 중단합니다.",
          "**Load Shedding**: 서버 큐 적체 시 우선순위가 낮은 요청부터 조기 503/429 반환(LIFO 큐 또는 CoDel 방식)해 핵심 요청의 지연시간을 보호합니다.",
        ],
        comparison: {
          title: "재시도 및 과부하 제어 기법 비교",
          headers: ["기법", "해결하는 문제", "주의할 함정"],
          rows: [
            [
              "고정 지연 Retry",
              "단발성 패킷 유실 복구",
              "다수 클라이언트가 동시 재시도해 2차 장애(Retry Storm) 유발",
            ],
            [
              "`Exponential Backoff + Full Jitter`",
              "재시도 트래픽 시간축 분산 및 폭주 완화",
              "데드라인 없이 상한이 크면 호출자 스레드가 장시간 점유됨",
            ],
            [
              "`Retry Budget` + `Deadline`",
              "다계층 마이크로서비스 간 기하급수적 재시도 증폭 차단",
              "실제 재시도가 유효한 멱등·일시 오류(503/429/Timeout)만 선별해야 함",
            ],
          ],
        },
        mentalModel:
          "Backoff + Jitter는 **동시에 문 밖으로 몰려나온 사람들이 1초 뒤 한꺼번에 다시 밀고 들어오지 않고 각자 무작위 간격으로 줄을 서는 질서 규칙**입니다.",
      },
      {
        id: "idempotency-key-design",
        term: "분산 API 멱등성(Idempotency-Key) 아키텍처",
        englishTerm: "Idempotency-Key Design",
        oneLineDef:
          "동일한 요청을 1번 실행하든 N번 재시도하든 서버의 최종 리소스 상태와 응답 결과를 동일하게 보장하는 계약 및 저장소 패턴입니다.",
        whyItExists:
          "결제 승인 요청 후 응답 패킷만 유실되어 타임아웃이 나면 클라이언트는 성공 여부를 알 수 없으며, 재시도 시 이중 결제를 막을 방법이 필요합니다.",
        howItWorks: [
          "클라이언트는 쓰기 요청 헤더에 고유 UUID인 `Idempotency-Key`를 첨부해 전송합니다.",
          "서버는 처리 전 Redis(`SET key IN_PROGRESS NX EX`) 또는 DB Unique 제약으로 키를 선점하며, 동일 키로 다른 Payload가 들어오면 `422/409` 오류를 반환합니다.",
          "요청이 아직 처리 중(`IN_PROGRESS`)일 때 재시도가 들어오면 `409 Conflict` 또는 `Retry-After`로 동시 중복 처리를 막습니다.",
          "처리가 완료(`COMPLETED`)되면 HTTP 상태 코드와 응답 본문을 저장해 두고, TTL 내 재요청 시 비즈니스 로직을 재실행하지 않고 저장된 응답을 그대로 반환합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Request Hash Verification",
            role: "동일 Idempotency-Key에 다른 금액·수취인이 담겨 온 클라이언트 버그를 422로 차단",
            example: "sha256(method + path + body)",
          },
          {
            name: "Atomic Lock / State Machine",
            role: "IN_PROGRESS -> COMPLETED / FAILED 상태 전이를 DB 트랜잭션 또는 Redis Lua로 원자화",
            example: "UNIQUE(user_id, idempotency_key)",
          },
          {
            name: "Retention TTL",
            role: "결제/송금 특성상 최소 24시간~7일 보존 후 만료 정리해 스토리지 비대화 방지",
            example: "expires_at = now + 24h",
          },
        ],
        mentalModel:
          "Idempotency-Key는 **택배 송장 번호와 같아서, 같은 송장 번호로 접수 버튼을 세 번 눌러도 시스템은 최초 접수된 1건의 영수증만 복사해 돌려줍니다**.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Ingress Rate Limiting",
        detail:
          "API Gateway에서 Token Bucket / Sliding Window로 테넌트·IP별 초과 트래픽을 429로 조기 차단해 내부 풀을 보호합니다.",
        tag: "Admission Control",
      },
      {
        step: "02",
        title: "Idempotency & Deadline Check",
        detail:
          "쓰기 API 진입 시 `Idempotency-Key` 상태를 원자적으로 확인하고, 요청 데드라인이 이미 만료되었다면 즉시 중단합니다.",
        tag: "Idempotency",
      },
      {
        step: "03",
        title: "Bulkhead & Circuit Breaker",
        detail:
          "외부 의존성별 격리된 풀(Bulkhead)과 짧은 Timeout을 거친 뒤 Circuit Breaker가 Closed/Half-Open일 때만 실제 호출을 실행합니다.",
        tag: "Fault Isolation",
      },
      {
        step: "04",
        title: "Selective Retry + Fallback",
        detail:
          "일시적 오류(503/Timeout)에 한해 Full Jitter와 Retry Budget 범위 내에서만 재시도하며, Open 상태에서는 캐시 Fallback 응답을 반환합니다.",
        tag: "Graceful Degradation",
      },
    ],
    architectureMermaid: `flowchart LR
  C["Client + Idempotency-Key"] --> GW["API Gateway (Rate Limiter)"]
  GW -->|429 Rejected| C
  GW -->|Allowed| SVC["Order Service"]
  SVC --> IDEM["Idempotency Store (DB/Redis)"]
  SVC --> BH["Bulkhead Pool"]
  BH --> CB["Circuit Breaker"]
  CB -->|Closed / Half-Open| EXT["External Payment API"]
  CB -->|Open -> Fail-Fast| FB["Fallback Response"]`,
    diagramCaption:
      "Rate Limiter → Idempotency 검증 → Bulkhead 격리 → Circuit Breaker 및 Fallback으로 이어지는 다층 장애 격리 파이프라인",
    decisionMatrix: [
      {
        scenario: "외부 PG사 API 응답이 간헐적으로 15초 이상 지연",
        choice: "Read Timeout(2~3s) + `Bulkhead` + `Circuit Breaker` (Slow Call 감지)",
        why: "에러가 아니더라도 느린 응답(Slow Call)이 스레드 풀을 잠식하므로 지연 비율 기반으로 회로를 열어야 합니다.",
        pitfall: "Circuit Breaker가 Retry 바깥이 아니라 안쪽에 있으면, 실패한 재시도 3번이 각각 실패 카운트로 집계되거나 Open 상태에서도 재시도 루프를 돌 수 있습니다.",
      },
      {
        scenario: "단기 네트워크 순단으로 인한 멱등 GET / Idempotent POST 실패",
        choice: "`Exponential Backoff + Full Jitter` (최대 2~3회) + `Retry Budget`",
        why: "지연 시간을 무작위 분산해 서버 회복 시 트래픽 재집중을 막고, 전체 재시도 비율 상한으로 증폭을 통제합니다.",
        pitfall: "400 Bad Request나 401/403 인증 실패 같은 영구 오류까지 재시도하면 무의미한 부하만 가중됩니다.",
      },
      {
        scenario: "모바일 앱 결제 버튼 더블 탭 및 지하철 구간 재전송",
        choice: "클라이언트 생성 `Idempotency-Key` + DB Unique 제약 기반 응답 캐싱",
        why: "DB 트랜잭션 커밋과 멱등성 키 상태 기록을 원자적으로 묶어야 레이스 컨디션 이중 결제를 100% 막을 수 있습니다.",
        pitfall: "멱등성 키를 Redis에만 저장하고 DB와 별도 커밋하면 Redis 장애·재시작 시 중복 결제가 통과될 수 있습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cb-vs-ratelimit",
        question: "Rate Limiter와 Circuit Breaker는 모두 트래픽을 차단하는데 어떤 방향과 목적의 차이가 있나요?",
        intent:
          "Inbound 보호(Rate Limiter)와 Outbound 보호(Circuit Breaker)의 관점 차이 및 상호 보완 관계를 명확히 구분하는지 확인합니다.",
        modelAnswer:
          "**Rate Limiter**는 **인바운드(Inbound)** 보호 장치로, 외부 클라이언트나 악성 트래픽이 내가 허용한 용량 이상으로 들어오는 것을 차단(429 Too Many Requests)해 내 서버 자원을 지킵니다. 반면 **Circuit Breaker**는 **아웃바운드(Outbound)** 보호 장치로, 내가 호출하는 하위 서비스나 DB가 이미 병들었을 때 계속 대기하며 내 스레드가 고갈되는 것을 막기 위해 스스로 호출을 끊고(Fail-Fast) Fallback으로 전환합니다. 실무에서는 게이트웨이 앞단에 Rate Limiter를, 내부 서비스 간 호출 지점에 Circuit Breaker를 함께 배치합니다.",
        followUp:
          "만약 다수의 클라이언트 호스트가 공유하는 단일 다운스트림 장애 시, 각 호스트의 로컬 Circuit Breaker 외에 서버 측 Load Shedding은 왜 여전히 필요한가요?",
      },
      {
        id: "qa-retry-and-cb-order",
        question: "Retry와 Circuit Breaker를 함께 적용할 때 데코레이터(실행) 순서는 어떻게 배치해야 하나요?",
        intent:
          "Resilience4j 등 실무 라이브러리에서 Retry와 Circuit Breaker 순서 착오로 발생하는 장애 증폭 문제를 아는지 검증합니다.",
        modelAnswer:
          "일반적으로 **Retry가 바깥쪽, Circuit Breaker가 안쪽**(호출 흐름상 `Retry -> CircuitBreaker -> Downstream`)에 위치하거나, 혹은 반대로 `CircuitBreaker -> Retry`로 둘 때의 동작 차이를 정확히 의도해 설계해야 합니다. `Retry -> CircuitBreaker` 구조에서는 매 시도가 Circuit Breaker의 통계를 갱신하므로 장애 감지 시 즉시 Open되어 남은 Retry 시도가 바로 Fail-Fast되거나 Open 예외를 Retry가 삼키지 않도록 `CallNotPermittedException`을 비재시도 예외로 지정해야 합니다. 반대로 `CircuitBreaker -> Retry`는 일시적 1회 오류를 Retry가 복구한 최종 결과만 Circuit Breaker에 반영하므로 불필요한 Open 전이를 줄여줍니다. 핵심은 **Open된 회로에 무의미한 재시도 루프를 돌리지 않는 것**과 **각 계층마다 Retry를 중첩하지 않는 것(계층 최상단에서만 Retry)**입니다.",
        followUp:
          "멀티 홉 MSA 호출(A -> B -> C)에서 A, B, C 모두 각각 3회씩 재시도할 때 발생하는 문제를 어떻게 통제하나요?",
      },
    ],
    examTraps: [
      {
        trap: "HTTP Client에 Timeout을 무제한(0) 또는 60초 이상 기본값 그대로 둔다",
        reason:
          "하위 서버가 TCP 연결만 유지한 채 응답을 주지 않으면(Blackhole / Slowloris) 호출 서버의 워커 스레드와 커넥션 풀이 영구 고갈되어 전체 장애로 번집니다.",
        fix: "모든 HTTP/DB/RPC 클라이언트에 Connect Timeout, Read/Socket Timeout, Pool Acquire Timeout을 명시적으로 짧게 설정합니다.",
      },
      {
        trap: "Idempotency-Key 없이 '5초 내 동일 유저+금액 요청 차단' 같은 휴리스틱으로 중복 결제를 막는다",
        reason:
          "유저가 실제로 같은 금액 상품을 연속 2회 구매하려 할 때 정상 요청이 차단되거나, 6초 뒤 재시도가 들어오면 중복 결제가 통과합니다.",
        fix: "클라이언트가 주문/결제 의도 단위로 고유 `Idempotency-Key`를 생성하고 서버가 상태 머신으로 엄격히 검증합니다.",
      },
    ],
    studyChecklist: [
      "Timeout, Bulkhead, Circuit Breaker(Closed/Open/Half-Open)의 동작과 Slow Call 감지 이유를 설명할 수 있다.",
      "Exponential Backoff + Full Jitter, Retry Budget, Deadline Propagation이 필요한 이유를 수식으로 설명할 수 있다.",
      "Idempotency-Key의 상태 전이(`IN_PROGRESS`, `COMPLETED`)와 Payload 해시 검증 설계를 구현할 수 있다.",
      "다계층 MSA에서 Retry Amplification과 Retry + Circuit Breaker 결합 순서를 제어할 수 있다.",
    ],
    officialDocs: [
      {
        label: "AWS Builders' Library - Timeouts, Retries, and Backoff with Jitter",
        url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
      },
      {
        label: "Resilience4j Documentation - CircuitBreaker & Bulkhead",
        url: "https://resilience4j.readme.io/docs/circuitbreaker",
      },
      {
        label: "Stripe Engineering - Designing Robust and Predictable APIs with Idempotency",
        url: "https://stripe.com/blog/idempotency",
      },
    ],
  },
  {
    slug: "arch-observability-sre-slo",
    stageId: "stage4-distributed-arch",
    title: "Observability(Metrics/Logs/Traces)와 SRE SLI/SLO/Error Budget",
    subtitle:
      "단순 모니터링을 넘어 미지의 장애 원인을 역추적하는 Three Pillars(MELT), OpenTelemetry 기반 분산 추적, SLI·SLO·Error Budget과 Multi-Window Burn Rate 알림 설계",
    updatedAt: "2026-12-28",
    estimatedMinutes: 20,
    summaryPoints: [
      {
        label: "Monitoring vs Observability",
        text: "Monitoring은 알려진 임계치 이상을 감시하고, **Observability**는 Metrics·Logs·Traces의 상관관계(TraceID)로 **예상치 못한 신규 장애 원인을 코드 수정 없이 질의·추론**하는 역량입니다.",
      },
      {
        label: "지표 체계: RED & USE",
        text: "요청 중심 서비스는 **RED**(Rate, Errors, Duration), 인프라 자원은 **USE**(Utilization, Saturation, Errors) 방법론으로 측정하며, 지연시간은 평균이 아닌 **P95/P99 백분위**로 봅니다.",
      },
      {
        label: "SRE Error Budget과 알림",
        text: "100% 가용성은 비현실적이므로 **SLO(목표)**와 **Error Budget(허용 오류 예산)**을 설정해 신뢰성과 배포 속도를 조율하며, 알림은 단순 CPU가 아니라 **Error Budget 소진 속도(Burn Rate)** 기준으로 울립니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "three-pillars-and-otel",
        term: "Observability 3대 축(Metrics · Logs · Traces)과 OpenTelemetry",
        englishTerm: "Three Pillars of Observability & OpenTelemetry",
        oneLineDef:
          "수치 집계(Metrics), 상세 문맥 기록(Logs), 요청 경로 추적(Traces)을 공통 컨텍스트(`trace_id`)로 엮어 분산 시스템의 병목과 원인을 규명하는 관측 체계입니다.",
        whyItExists:
          "수십 개 마이크로서비스와 비동기 큐를 거치는 요청에서 특정 API의 P99 지연이 튀었을 때, 개별 서버 로그만으로는 어느 서비스·쿼리·락이 범인인지 찾을 수 없습니다.",
        howItWorks: [
          "**Metrics**: 시계열 수치(Counter, Gauge, Histogram)로 저비용 장기 추세 감시 및 알림 트리거에 사용하되, 고카디널리티 레이블(userId 등)을 피해야 시계열 폭발(Cardinality Explosion)을 막습니다.",
          "**Logs**: 구조화된 JSON 로그에 `trace_id`, `span_id`, `request_id`를 자동 주입해 특정 실패 요청의 전후 파라미터와 예외 스택을 정밀 추적합니다.",
          "**Traces**: W3C `traceparent` 헤더로 서비스·Kafka 메시지 경계를 넘어 컨텍스트를 전파하고, 각 구간을 Span으로 기록해 워터폴(Waterfall) 타임라인을 그립니다.",
          "**Tail-based Sampling**: 모든 정상 트레이스를 저장하면 비용이 폭증하므로, 게이트웨이/컬렉터 버퍼에서 응답 완료를 기다렸다가 **에러나 지연(P99 초과)이 발생한 트레이스만 100% 보존**하는 테일 샘플링을 적용합니다.",
        ],
        comparison: {
          title: "Observability 3대 축과 지표 설계 프레임워크 비교",
          headers: ["축 / 방법론", "핵심 질문", "실무 적용 포인트"],
          rows: [
            [
              "`Metrics` (RED / USE)",
              "지금 시스템이 얼마나 느리고, 얼마나 실패하며, 자원이 얼마나 포화되었는가?",
              "Histogram 버킷 설계로 서비스 간 P99 합산 착시 방지, 고카디널리티 라벨 금지",
            ],
            [
              "`Logs` (Structured JSON)",
              "그 실패한 단일 요청에서 정확히 어떤 예외와 분기가 실행되었는가?",
              "비동기 I/O 로깅, PII 마스킹, `trace_id` 상관관계 연동",
            ],
            [
              "`Traces` (OpenTelemetry)",
              "요청이 거친 10개 서비스 중 어느 Span과 DB 쿼리가 800ms를 점유했는가?",
              "Head Sampling(1~5%) + Tail Sampling(에러·슬로우 100%) 하이브리드",
            ],
          ],
        },
        mentalModel:
          "**Metrics**는 건강검진 혈압 수치(이상 징후 포착), **Traces**는 혈관 조영술(어느 혈관이 막혔는지 위치 특정), **Logs**는 해당 부위 조직 검사 결과(정확한 병명 판독)입니다.",
      },
      {
        id: "sli-slo-sla-error-budget",
        term: "SLI · SLO · SLA와 Error Budget 기반 Burn Rate 알림",
        englishTerm: "SLI, SLO, Error Budget & Burn Rate Alerting",
        oneLineDef:
          "사용자 체감 품질 지표(SLI)와 내부 목표치(SLO)의 여분인 Error Budget을 정량화해, 안정성 투자와 신규 기능 배포 속도를 객관적으로 결정하는 SRE 거버넌스입니다.",
        whyItExists:
          "목표를 100%로 잡으면 어떤 배포나 실험도 할 수 없게 되며, 반대로 CPU 80% 같은 원인 지표에 알림을 걸면 사용자 영향 없는 가짜 경보(Alert Fatigue)가 쏟아집니다.",
        howItWorks: [
          "**SLI (Indicator)**: `(성공한 유효 요청 수 / 전체 유효 요청 수)` 또는 `(300ms 이내 응답 수 / 전체 요청 수)`처럼 사용자 관점의 비율 지표로 정의합니다.",
          "**SLO (Objective) & Error Budget**: 30일 기준 가용성 SLO가 `99.9%`라면 `0.1%`(약 43.2분 상당의 장애 또는 총 요청의 0.1% 에러)가 해당 기간의 **Error Budget**이 됩니다.",
          "**Burn Rate 알림**: 30일 예산을 1시간 만에 소진할 속도로 에러가 터지는지(예: Burn Rate 14.4x → 1시간 내 2% 소진)를 **장기(1h)+단기(5m) 멀티 윈도우**로 검사해 Page(즉시 호출)와 Ticket(업무시간 대응)을 분리합니다.",
          "Error Budget이 바닥나면 기능 배포를 동결(Feature Freeze)하고 신뢰성 개선 스프린트로 전환합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "99.9% vs 99.99% (30일)",
            role: "허용 장애 시간이 43.2분에서 4.32분으로 10배 줄어들어 멀티 리전·무중단 비용이 기하급수 증가",
            example: "비핵심 백오피스 99.5% / 결제 코어 99.99%",
          },
          {
            name: "Multi-Window Burn Rate",
            role: "긴 윈도우(1h)와 짧은 윈도우(5m)가 모두 임계치를 넘을 때만 울려 짧은 스파이크 오탐과 복구 후 잔여 알림을 방지",
            example: "5m & 1h burn_rate > 14.4 -> PagerDuty",
          },
          {
            name: "Zero-Count / Client Error 제외",
            role: "사용자의 잘못된 입력(4xx)이나 헬스체크는 SLI 분자/분모에서 제외해 서버 신뢰도를 왜곡하지 않음",
            example: "valid = status !~ 4xx",
          },
        ],
        mentalModel:
          "Error Budget은 **매달 주어지는 신뢰성 신용카드 한도**이고, Burn Rate 알림은 **한 달 한도를 오늘 1시간 만에 다 써버릴 기세로 긁히고 있을 때 울리는 카드사 긴급 문자**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "OTel SDK Instrumentation",
        detail:
          "애플리케이션과 프록시에서 OpenTelemetry SDK로 RED 메트릭, JSON 로그, W3C `traceparent` 기반 Span을 생성합니다.",
        tag: "Telemetry",
      },
      {
        step: "02",
        title: "OTel Collector & Tail Sampling",
        detail:
          "Collector가 PII 마스킹·메타데이터 보강 후 정상 트레이스는 샘플링하고 에러·고지연 트레이스는 100% 보존해 백엔드로 라우팅합니다.",
        tag: "Pipeline",
      },
      {
        step: "03",
        title: "Storage & Exemplars Link",
        detail:
          "Metrics(Prometheus/Mimir), Logs(Loki), Traces(Tempo)를 저장하고, Histogram 메트릭의 **Exemplar**로 P99 스파이크 그래프에서 문제 Trace로 즉시 점프합니다.",
        tag: "Correlation",
      },
      {
        step: "04",
        title: "SLO Burn Rate & Incident Loop",
        detail:
          "Multi-Window Burn Rate 규칙으로 온콜 엔지니어를 호출하고, 장애 해결 후에는 비난 없는(Blameless) 포스트모템과 액션 아이템으로 재발을 막습니다.",
        tag: "SRE Loop",
      },
    ],
    architectureMermaid: `flowchart LR
  APP["Services (OTel SDK)"] -->|Metrics / Logs / Traces| COL["OTel Collector (Tail Sampling)"]
  COL --> PROM["Metrics Store (RED / USE)"]
  COL --> LOG["Log Store (JSON + trace_id)"]
  COL --> TRC["Trace Store (Spans)"]
  PROM -->|Multi-Window Burn Rate| ALERT["SLO Alerting / On-Call"]
  PROM -.->|Exemplar trace_id| TRC`,
    diagramCaption:
      "OpenTelemetry Collector 기반 MELT(Metrics·Events·Logs·Traces) 파이프라인과 Exemplar·SLO Burn Rate 연동 구조",
    decisionMatrix: [
      {
        scenario: "Prometheus 메트릭에 `user_id`나 `request_uuid`를 레이블로 추가하려는 상황",
        choice: "메트릭 레이블에서 즉시 제거하고 Logs/Traces의 속성으로 이동",
        why: "시계열 DB는 레이블 조합마다 새 시계열을 생성하므로 수백만 개 시계열 폭발(High Cardinality)로 TSDB가 OOM 다운됩니다.",
        pitfall: "HTTP Path를 정규화하지 않고 `/users/12345` 원본 그대로 `path` 레이블에 넣어도 같은 장애가 납니다.",
      },
      {
        scenario: "트래픽이 초당 5만 건인 서비스에서 전체 분산 트레이싱 저장 비용이 과도함",
        choice: "OTel Collector 기반 **Tail-based Sampling** + Head Sampling(1%) 병행",
        why: "정상 200 OK 트레이스는 1%만 남기고, 5xx 에러와 P99 초과 슬로우 트레이스는 100% 보존해 디버깅 가치와 비용을 동시에 잡습니다.",
        pitfall: "Tail Sampling은 동일 `trace_id`의 모든 Span이 같은 Collector 인스턴스에 모여야 하므로 앞단에 `trace_id` 기반 로드밸런싱이 필요합니다.",
      },
      {
        scenario: "새벽마다 CPU 85% 알림이 울리지만 실제 API 응답과 에러율은 정상임",
        choice: "원인 기반(CPU) 페이지 알림을 제거하고 **SLO Burn Rate** 기반 알림으로 전환",
        why: "사용자가 체감하는 증상(에러율·지연시간 SLO 소진 속도)에만 온콜을 깨워 Alert Fatigue를 없애고 진짜 장애 대응력을 높입니다.",
        pitfall: "배치성 트래픽으로 SLO 소진이 느리지만 디스크 풀·메모리 누수처럼 시한폭탄인 자원 고갈은 저우선순위 티켓 알림으로 유지해야 합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-avg-vs-percentile",
        question: "API 응답 시간을 모니터링할 때 평균(Average) 대신 P95, P99 백분위수(Percentile)를 봐야 하는 이유는 무엇인가요?",
        intent:
          "롱테일 지연(Tail Latency)의 통계적 왜곡과 마이크로서비스 fan-out 시 P99 증폭 효과를 이해하는지 확인합니다.",
        modelAnswer:
          "응답 시간 분포는 정규분포가 아니라 오른쪽 꼬리가 긴 형태(Long-tail)입니다. 99명이 10ms를 받고 1명이 GC Pause나 Lock 경합으로 10초를 기다려도 평균은 110ms로 멀쩡해 보이지만 실제 UX는 심각하게 훼손됩니다. 더욱이 마이크로서비스에서 하나의 사용자 요청이 병렬로 20개 하위 서비스를 호출(Fan-out)하면, 각 서비스의 P99 지연 확률이 1%더라도 전체 요청 중 최소 1개 이상이 느릴 확률은 `1 - 0.99^20 ≈ 18.2%`로 급증합니다. 따라서 Tail Latency(P95/P99)를 Histogram/HdrHistogram 기반으로 추적해야 실제 사용자 체감 성능을 관리할 수 있습니다.",
        followUp:
          "Prometheus 같은 시계열 DB에서 각 인스턴스의 P99 값을 단순 평균(`avg`)내면 왜 잘못된 값이 나오며 어떻게 집계해야 하나요?",
      },
      {
        id: "qa-slo-burn-rate",
        question: "SLO가 99.9%일 때 단순히 '에러율 > 0.1%'로 알림을 걸면 안 되는 이유와 Burn Rate 알림의 장점은 무엇인가요?",
        intent:
          "단기 오탐(False Positive)과 저속 소진(Slow Burn) 탐지 실패 문제를 이해하고 Multi-Window Burn Rate를 설명하는지 봅니다.",
        modelAnswer:
          "단순 '에러율 > 0.1%' 규칙은 트래픽이 적은 새벽 시간에 단 몇 건의 일시적 에러만 발생해도 오탐 알림이 울리는 반면, 0.2%의 에러율이 며칠간 지속되어 Error Budget을 다 까먹는 상황에는 둔감하거나 피로도를 유발합니다. **Burn Rate**는 Error Budget을 얼마나 빠른 속도로 소진하고 있는지를 배수로 나타냅니다. 예를 들어 30일(720시간) 예산에서 Burn Rate 14.4는 현재 속도가 계속되면 50시간(또는 1시간에 전체 예산의 2%)이 소진됨을 의미합니다. 여기에 `5분`과 `1시간` 두 윈도우가 동시에 임계치를 넘을 때만 Page 알림을 발송하면, 순간 스파이크 오탐은 거르고 장애 복구 시 알림도 빠르게 해제되어 온콜 효율을 극대화할 수 있습니다.",
        followUp:
          "Error Budget이 모두 소진되었을 때 조직이 실제로 취해야 하는 구체적인 엔지니어링 액션은 무엇인가요?",
      },
    ],
    examTraps: [
      {
        trap: "각 파드(Pod)에서 계산한 P99 지연시간 게이지를 PromQL로 `avg()` 합산해 대시보드에 표시한다",
        reason:
          "백분위수(Quantile)는 덧셈·평균에 대해 수학적으로 결합 법칙이 성립하지 않으므로 인스턴스별 P99를 평균 내면 완전히 틀린 수치가 나옵니다.",
        fix: "각 인스턴스는 누적 히스토그램 버킷(`_bucket`)을 노출하고, 쿼리 시점에 `histogram_quantile(0.99, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))`로 합산 후 분위수를 계산합니다.",
      },
      {
        trap: "SLO를 무조건 99.999%(Five Nines)로 높게 잡으면 시스템 품질이 좋아진다고 생각한다",
        reason:
          "가용성이 한 자리(9) 올라갈 때마다 이중화·자동 장애 조치·테스트 비용이 수배 이상 폭증하며, Error Budget이 거의 없어 사소한 실험과 배포조차 마비됩니다.",
        fix: "비즈니스 임팩트와 사용자 체감 한계에 맞춰 핵심 결제와 비핵심 기능의 SLO 등급을 차등 설계합니다.",
      },
    ],
    studyChecklist: [
      "Metrics, Logs, Traces 각각의 역할과 `trace_id` / Exemplar를 통한 상관관계 연결을 설명할 수 있다.",
      "RED와 USE 방법론, 그리고 평균 대신 Histogram 기반 P95/P99를 집계해야 하는 수학적 이유를 안다.",
      "High Cardinality 라벨이 TSDB에 미치는 위험과 Tail-based Sampling 동작 조건을 설명할 수 있다.",
      "SLI·SLO·Error Budget 계산과 Multi-Window Burn Rate 알림 설계 원칙을 말할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Google SRE Workbook - Alerting on SLOs (Multi-Window Burn Rate)",
        url: "https://sre.google/workbook/alerting-on-slos/",
      },
      {
        label: "OpenTelemetry Documentation - Concepts & Sampling",
        url: "https://opentelemetry.io/docs/concepts/",
      },
      {
        label: "Prometheus Best Practices - Histograms and Summaries",
        url: "https://prometheus.io/docs/practices/histograms/",
      },
    ],
  },
];
