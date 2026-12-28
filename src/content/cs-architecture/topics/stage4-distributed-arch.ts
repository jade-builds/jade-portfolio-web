import type { CsTopicDetail } from "@/content/cs-architecture/types";

export const STAGE4_CS_TOPICS: CsTopicDetail[] = [
  {
    slug: "arch-caching-cdn-consistency",
    stageId: "stage4-distributed-arch",
    code: "CS-12",
    title: "다계층 캐싱 전략과 정합성 · 스탬피드 대응",
    subtitle:
      "회복 탄력성 4대 기둥을 여는 4단계 캐싱 퍼널(CDN → Local → Redis → RDB), 쓰기 패턴 비교와 Stampede·Penetration·Avalanche 방어",
    updatedAt: "2026-12-28",
    estimatedMinutes: 20,
    keyTerms: [
      {
        term: "4-Tier Caching Funnel",
        shortDef:
          "요청을 `CDN → L1 Local(Caffeine) → L2 Redis → RDB` 4단계로 걸러 DB 도달 트래픽을 1% 미만으로 줄이는 읽기 파이프라인",
      },
      {
        term: "Look-Aside + Delete",
        shortDef:
          "읽기 미스 시 DB 값을 적재하고 쓰기 시에는 캐시 갱신 대신 삭제(`DEL`)해 동시성 역전에 의한 Stale 고착을 차단하는 표준 전략",
      },
      {
        term: "Cache Stampede (Thundering Herd)",
        shortDef:
          "초고빈도 핫 키의 TTL이 만료되는 순간 수천 요청이 동시에 DB를 타격하는 장애로, `Singleflight`·분산 락·PER로 방어",
      },
      {
        term: "Cache Penetration",
        shortDef:
          "DB에도 존재하지 않는 키를 반복 조회해 매번 캐시 미스가 발생하는 현상으로, `Bloom Filter`와 단기 Null 캐싱으로 조기 차단",
      },
    ],
    storyBridge: {
      fromPrev:
        "앞선 `CS-11`에서 복제와 샤딩으로 DB 저장소를 수평 확장했지만, 모든 읽기 요청을 디스크 기반 DB까지 보내면 네트워크 홉과 IOPS 포화가 반복됩니다. 분산 아키텍처의 첫 번째 회복 탄력성 기둥은 요청이 원본 DB에 닿기 전에 앞단에서 흡수하는 **다계층 캐싱 퍼널**입니다.",
      toNext:
        "다계층 캐시로 읽기 병목은 99% 걸러냈지만, 주문·결제처럼 **쓰기와 상태 전파**가 필요한 구간을 동기 HTTP/REST로 묶으면 한 서비스의 지연이 전체 시스템으로 번집니다. 다음 `CS-13`에서는 동기 호출 사슬을 끊는 비동기 EDA와 `Transactional Outbox`를 다룹니다.",
    },
    coreAxiom:
      "캐시의 본질은 빠른 메모리가 아니라 원본 DB로 향하는 요청 수를 줄이는 필터이며, 정합성은 덮어쓰기가 아니라 무효화(Delete) 순서로 지킨다.",
    metaphor:
      "4단계 캐싱 퍼널은 **편의점(CDN) → 책상 위 메모지(L1) → 공용 캐비닛(Redis) → 본사 금고(RDB)**로 이어지는 물류 계층입니다. 금고까지 걸어가는 횟수를 최소화하되, 금고 값이 바뀌면 캐비닛 서류를 고쳐 쓰기보다 찢어버리고(`DEL`) 다음 사람이 새 사본을 가져오게 둡니다.",
    sections: [
      {
        id: "resilience-and-4tier-funnel",
        title: "회복 탄력성 4대 기둥과 4단계 캐싱 퍼널",
        takeaway:
          "트래픽 폭증을 견디는 회복 탄력성은 캐싱·비동기화·격리·관측성 4기둥으로 서며, 캐싱은 `CDN → L1 → L2 → RDB` 퍼널로 DB 도달률을 줄입니다.",
        steps: [
          "분산 시스템 회복 탄력성(Resilience)의 4대 기둥은 **① 다계층 캐싱(부하 흡수, CS-12) ② 비동기 메시징(결합도 제거, CS-13) ③ 장애 격리·제어(연쇄 차단, CS-14) ④ 관측성·SLO(병목 계측, CS-15)**입니다.",
          "**1단계 CDN Edge**: `Cache-Control: s-maxage`, `stale-while-revalidate`, `ETag`를 통해 정적 자산과 비개인화 API 응답을 오리진 서버 진입 전 엣지에서 1차 종결합니다.",
          "**2단계 L1 Local Cache (Caffeine)**: 핫 상품 메타나 공통 설정처럼 초고빈도 키는 WAS 힙 메모리(`W-TinyLFU`)에 3~10초 짧은 TTL로 두어 Redis 네트워크 RTT(0.5~1ms)조차 생략합니다.",
          "**3단계 L2 Distributed Cache (Redis) → 4단계 RDB**: 인스턴스 간 공유가 필요한 세션·상태·집계 결과는 Redis 클러스터가 처리하고, 최종 미스된 소수 요청만 RDB(Primary/Replica)로 내려보냅니다.",
        ],
        contrast: {
          problemTitle: "단일 Redis 캐시 의존의 함정",
          problemDetail:
            "CDN과 L1 없이 모든 읽기를 단일 Redis로 보내면 인기 키 하나에 네트워크 대역폭과 싱글 스레드 CPU가 포화되어 캐시 자체가 SPOF가 됩니다.",
          solutionTitle: "4단계 퍼널 + 비동기 L1 무효화",
          solutionDetail:
            "CDN이 정적·준정적 트래픽을 80% 이상 걷어내고 L1이 핫 키를 흡수하면 Redis 부하가 급감합니다. DB 쓰기 후에는 Redis Pub/Sub이나 CDC로 각 WAS의 L1을 즉시 evict합니다.",
        },
        realWorldBridge:
          "대규모 커머스 상품 상세 API는 CDN(`s-maxage=30`) + WAS L1 Caffeine(`TTL=5s`) + L2 Redis(`TTL=10m`) 조합으로 RDB QPS를 1/100 이하로 낮춥니다.",
      },
      {
        id: "write-strategies-and-consistency",
        title: "캐시 읽기·쓰기 전략과 정합성 경합 제어",
        takeaway:
          "실무 주력은 `Look-Aside + 쓰기 시 삭제(Delete)`이며, 트랜잭션 커밋 이후 삭제(`afterCommit`)나 CDC로 역전 경합을 막습니다.",
        steps: [
          "**Look-Aside (Cache-Aside)**: 앱이 캐시를 먼저 조회하고 미스 시 DB에서 읽어 적재합니다. 쓰기 시에는 DB 커밋 후 캐시를 `Update`하지 않고 `Delete`해 다음 읽기가 최신 값을 채우게 합니다.",
          "**Write-Through vs Write-Back**: `Write-Through`는 쓰기마다 캐시와 DB를 함께 갱신해 정합성이 높지만 미사용 데이터 적재와 쓰기 지연이 커집니다. `Write-Back`은 캐시에만 쓰고 비동기 배치로 DB에 Flush해 쓰기 버스트를 흡수하지만 장애 시 유실 위험이 따릅니다.",
          "**Update 대신 Delete를 쓰는 이유**: 스레드 A(`v1`), B(`v2`)가 DB에 A→B 순으로 커밋했더라도 네트워크 지연으로 캐시 `SET`이 B→A로 역전되면 구버전 `v1`이 TTL 만료까지 고착됩니다.",
          "**Read-Miss vs Write 교차 방어**: 읽기 스레드 R이 `v1`을 읽은 뒤 멈춘 사이 쓰기 스레드 W가 `DB=v2 커밋 → 캐시 DEL`을 끝내고 R이 뒤늦게 `v1`을 `SET`하는 경합은 `afterCommit` 훅과 단조 버전 검사(Lua) 또는 `Debezium CDC` 무효화로 차단합니다.",
        ],
        comparison: {
          title: "캐시 쓰기·적재 전략 비교",
          headers: ["전략", "강점", "주의할 트레이드오프"],
          rows: [
            [
              "`Look-Aside` + Delete",
              "캐시 장애 시 DB 폴백 용이, 실제 읽히는 키만 적재",
              "Cold Start 미스 집중 및 Read-Write 역전 시 일시적 Stale 가능",
            ],
            [
              "`Write-Through`",
              "캐시-DB 상태 일치, 읽기 미스 최소화",
              "읽지 않을 데이터까지 메모리 점유, 모든 쓰기 지연 증가",
            ],
            [
              "`Write-Back` (Behind)",
              "좋아요·조회수 등 쓰기 폭주 흡수, DB 배치 최적화",
              "캐시 노드 장애·Eviction 시 미반영 데이터 유실 위험",
            ],
          ],
        },
        realWorldBridge:
          "주문·상품 수정은 `@Transactional` 커밋 완료 후 `afterCommit`이나 Binlog CDC에서 `Redis DEL`을 호출하고, 조회수·좋아요 집계만 Redis `INCR` + `Write-Back`으로 분리합니다.",
      },
      {
        id: "cache-three-failure-modes",
        title: "캐시 3대 장애 패턴: Stampede · Penetration · Avalanche",
        takeaway:
          "캐시 적중률이 0%로 떨어지는 몇 초가 DB 장애의 시작점이며, 장애 유형별로 `Singleflight/PER`, `Bloom Filter`, `TTL Jitter`를 정확히 매칭해야 합니다.",
        steps: [
          "**Cache Stampede (Thundering Herd) 방어**: 인기 키 1개가 만료되는 찰나 수천 요청이 DB로 쏠릴 때, 단일 인스턴스 내부는 `Singleflight`로 DB 호출을 1회로 병합하고 분산 환경에서는 `SET NX` 뮤텍스 또는 만료 전 확률적 선제 갱신(**PER**)으로 만료 절벽을 없앱니다.",
          "**Cache Penetration 방어**: 존재하지 않는 ID를 반복 조회해 캐시·DB 모두 계속 미스가 나는 공격/버그는 짧은 TTL(30초)의 **Null Object 캐싱**과 앞단 **Bloom Filter**(`O(k)` 비트 연산)로 DB 도달 전 차단합니다.",
          "**Cache Avalanche 방어**: 배치 적재 등으로 수만 개 키가 같은 시각에 만료되거나 Redis 샤드가 죽는 사태는 **TTL Jitter**(`base + rand(0, 60s)`), L1 로컬 캐시 폴백, DB 앞단 서킷 브레이커로 완화합니다.",
        ],
        comparison: {
          title: "캐시 3대 장애 원인과 1순위 방어선",
          headers: ["장애 유형", "발생 메커니즘", "1순위 방어 기법"],
          rows: [
            [
              "`Stampede`",
              "초고빈도 핫 키 1개 만료 순간 다수 요청이 동시 DB 조회",
              "`Singleflight`, `PER`(확률적 조기 갱신), 분산 뮤텍스",
            ],
            [
              "`Penetration`",
              "DB에도 없는 미존재 키 반복 요청으로 캐시 무력화",
              "`Bloom Filter` 사전 차단 + 단기 `Null` 캐싱",
            ],
            [
              "`Avalanche`",
              "대량 키 동시 만료 또는 캐시 노드 다운으로 DB 쇄도",
              "`TTL Jitter` 분산 + L1 로컬 캐시 + 서킷 브레이커",
            ],
          ],
        },
        realWorldBridge:
          "Redis 메모리가 꽉 차는 상황에 대비해 순수 캐시 클러스터(`allkeys-lru`)와 세션·락 클러스터(`noeviction`)를 물리적으로 분리해 캐시 축출이 인증 장애로 번지지 않게 막습니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  C["Client"] --> CDN["1. CDN Edge Cache"]
  CDN -->|Miss| APP["App Server"]
  APP --> L1["2. L1 Local Cache (Caffeine)"]
  L1 -->|Miss + Singleflight| L2["3. L2 Redis Cluster"]
  L2 -->|Miss + Bloom Filter Pass| DB["4. RDB Primary / Replica"]
  DB -->|Binlog CDC| KAFKA["Kafka"]
  KAFKA -->|Invalidate L1 & L2| APP`,
    diagramCaption:
      "CDN → L1 로컬 캐시 → L2 Redis → RDB로 이어지는 4단계 읽기 퍼널과 CDC 기반 비동기 캐시 무효화 루프",
    decisionMatrix: [
      {
        scenario: "읽기 비중 99%인 인기 상품 상세·카테고리 메타",
        choice: "CDN + L1 Caffeine(5s) + L2 Redis(`Look-Aside` + `TTL Jitter`)",
        why: "핫 키로 인한 Redis 단일 샤드 네트워크 포화를 L1 캐시가 흡수해 p99 지연을 1ms대로 묶습니다.",
        pitfall: "L1 무효화 Pub/Sub 누락 시 서버마다 최대 L1 TTL 동안 구버전 응답이 섞여 나올 수 있습니다.",
      },
      {
        scenario: "초당 수만 건 발생하는 게시물 조회수·좋아요 카운트",
        choice: "Redis `INCR` + 주기적 `Write-Back` 배치",
        why: "DB Row Lock 경합을 제거하고 인메모리 원자 연산 뒤 묶음 UPDATE로 IOPS를 아낍니다.",
        pitfall: "Redis 장애나 Eviction 시 마지막 배치 이후 수 초간의 카운트가 유실될 수 있습니다.",
      },
      {
        scenario: "존재하지 않는 회원·상품 ID 대량 크롤링 및 스캔 공격",
        choice: "`Bloom Filter` + 단기 `Null` 캐싱(TTL 30s)",
        why: "존재하지 않는 키의 99% 이상을 DB 인덱스 스캔 전에 메모리 비트 연산으로 걸러냅니다.",
        pitfall: "신규 데이터 생성 시 Bloom Filter에 즉시 등록하지 않으면 정상 ID도 미존재로 오판합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cache-update-vs-delete",
        question:
          "데이터를 수정할 때 캐시에 새 값을 덮어쓰지(`Update`) 않고 삭제(`Delete`)하는 이유는 무엇인가요?",
        intent:
          "동시 쓰기 스레드 간 실행 순서 교차로 발생하는 Stale Data 고착 문제를 이해하는지 검증합니다.",
        modelAnswer:
          "스레드 A(구버전)와 B(신버전)가 DB에 A→B 순서로 커밋했더라도 네트워크 지연 때문에 캐시 갱신은 B→A 순서로 도착할 수 있습니다. 이 경우 TTL이 끝날 때까지 캐시에 구버전 A가 남습니다. 반면 쓰기 경로에서 캐시를 삭제(`DEL`)하면 다음 읽기 미스 시점에 DB에서 최신 값을 읽어 적재하므로 구버전 고착 위험이 줄고, 읽히지 않을 데이터까지 직렬화해 메모리에 올리는 비용도 아낄 수 있습니다.",
        followUp:
          "쓰기 시 삭제를 쓰더라도 읽기 미스 스레드가 구버전 v1을 읽고 지연된 사이 쓰기 스레드가 v2 커밋과 캐시 삭제를 끝내면 역전될 수 있는데 어떻게 막나요?",
      },
      {
        id: "qa-l1-l2-invalidation",
        question:
          "L1 로컬 캐시와 L2 Redis를 함께 쓸 때 여러 서버 인스턴스 간 L1 정합성은 어떻게 맞추나요?",
        intent:
          "로컬 힙 캐시의 프로세스 격리 특성과 분산 무효화(Pub/Sub·CDC + 짧은 TTL) 조합을 설계할 수 있는지 봅니다.",
        modelAnswer:
          "L1은 각 WAS 힙에 격리되어 있어 한 서버가 DB와 Redis를 갱신해도 다른 서버의 L1에는 구버전이 남습니다. 이를 통제하려면 첫째로 L1 TTL을 3~10초 내외로 짧게 제한해 최악의 불일치 창을 닫아야 합니다. 둘째로 데이터 변경 서버가 커밋 직후 Redis Pub/Sub이나 Kafka 브로드캐스트 토픽에 무효화 이벤트를 발행해 모든 WAS가 수신 즉시 자기 L1 키를 제거하도록 구성합니다.",
        followUp:
          "Redis Pub/Sub 메시지가 일시적 네트워크 단절로 유실되면 L1에 남은 구버전은 어떻게 정리되나요?",
      },
      {
        id: "qa-stampede-per",
        question:
          "초고빈도 핫 키 만료 시 발생하는 `Cache Stampede`를 락 대기 없이 완화하는 방법은 무엇인가요?",
        intent:
          "Singleflight·분산 락의 한계와 PER(Probabilistic Early Expiration) 알고리즘 원리를 설명할 수 있는지 평가합니다.",
        modelAnswer:
          "단일 WAS 내 동시 요청은 `Singleflight`로 DB 호출을 1건으로 합칩니다. 여러 인스턴스에 걸친 동시 미스는 `SET NX` 분산 락으로 1대만 갱신하게 둘 수 있지만, 락 획득 서버가 죽으면 대기 요청이 함께 지연됩니다. 이를 피하려면 만료 전 남은 TTL과 재계산 소요 시간(`delta`)을 이용해 일부 요청이 확률적으로 만료 직전 먼저 캐시를 갱신하는 **PER(Probabilistic Early Expiration)**을 적용해 만료 절벽 자체를 없앱니다.",
        followUp:
          "만약 분산 락 방식을 택했을 때 락을 잡은 서버가 DB 조회 도중 GC Pause로 락 TTL을 넘기면 어떤 일이 벌어지나요?",
      },
    ],
    examTraps: [
      {
        trap: "`@Transactional` 메서드 내부에서 DB UPDATE 직후 `redis.del()`을 호출한다",
        reason:
          "트랜잭션이 아직 커밋되기 전에 캐시가 지워지면 다른 스레드가 커밋 전 구버전을 DB에서 읽어 다시 캐시에 박제하고, 롤백 시 불필요한 미스만 유발합니다.",
        fix: "반드시 DB 커밋 완료 후(`afterCommit` 훅 또는 `Debezium CDC`) 캐시 무효화를 실행합니다.",
      },
      {
        trap: "Redis를 세션·분산 락 용도로 쓰면서 `maxmemory-policy`를 `allkeys-lru`로 둔다",
        reason:
          "메모리 상한에 도달하면 TTL이 남은 활성 세션이나 분산 락 키까지 임의로 축출되어 인증 장애나 중복 처리가 터집니다.",
        fix: "캐시 전용 클러스터(`allkeys-lru`/`lfu`)와 세션·락 전용 클러스터(`noeviction`)를 물리적으로 분리합니다.",
      },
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
    code: "CS-13",
    title: "비동기 메시징, EDA와 Transactional Outbox · Saga 패턴",
    subtitle:
      "동기 호출 연쇄 장애를 끊는 이벤트 기반 아키텍처(EDA), Dual Write를 해결하는 Outbox + Debezium CDC, Saga Choreography 보상 트랜잭션",
    updatedAt: "2026-12-28",
    estimatedMinutes: 22,
    keyTerms: [
      {
        term: "Dual-Write Problem",
        shortDef:
          "RDB 커밋과 Kafka 발행을 2PC 없이 각각 호출할 때 한쪽만 성공해 이벤트 유실 또는 유령 이벤트가 생기는 상태 불일치 문제",
      },
      {
        term: "Transactional Outbox + CDC",
        shortDef:
          "비즈니스 테이블과 `outbox` 테이블을 단일 로컬 DB 트랜잭션에 함께 쓰고 `Debezium`이 WAL/Binlog를 읽어 발행하는 원자적 패턴",
      },
      {
        term: "Saga Choreography",
        shortDef:
          "중앙 지휘자 없이 각 서비스가 이벤트를 구독·발행하며 로컬 트랜잭션을 잇고, 실패 시 역방향 보상 이벤트로 상태를 되돌리는 방식",
      },
      {
        term: "Inbox / Idempotent Consumer",
        shortDef:
          "`At-least-once` 재전달 환경에서 `event_id` Unique 제약으로 중복 소비를 걸러내는 컨슈머 측 중복 방지 테이블",
      },
    ],
    storyBridge: {
      fromPrev:
        "`CS-12`의 다계층 캐싱으로 읽기 트래픽은 앞단에서 흡수했지만, 주문 생성 뒤 재고·결제·알림·포인트 서비스를 동기 HTTP로 줄줄이 호출하면 하위 서비스 하나가 느려질 때 전체 주문 스레드가 묶입니다. 서비스 간 시간적 결합을 끊으려면 **비동기 이벤트 아키텍처(EDA)**가 필요합니다.",
      toNext:
        "EDA로 비동기 경계를 세웠더라도 외부 PG 연동이나 게이트웨이 진입점처럼 여전히 동기 호출이 불가피한 구간은 남습니다. 다음 `CS-14`에서는 느려진 의존성이 전체 장애로 번지는 것을 막는 `Circuit Breaker`, `Rate Limiter`, `Backoff + Jitter`, `Idempotency-Key`를 다룹니다.",
    },
    coreAxiom:
      "분산 트랜잭션의 해법은 2PC 락이 아니라 로컬 트랜잭션과 Outbox의 원자적 결합, 그리고 실패를 되돌리는 보상과 멱등성이다.",
    metaphor:
      "Dual-Write는 **은행 장부에 적고 길 건너 우체통에 편지를 따로 넣다 한쪽을 빠뜨리는 실수**입니다. Transactional Outbox는 **은행 장부 바로 옆칸에 발송 대기열을 같이 기록해 한 번에 도장을 찍고, 전담 집배원(Debezium CDC)이 장부 사본을 보고 우편을 발송하는 구조**입니다.",
    sections: [
      {
        id: "sync-cascade-vs-eda",
        title: "동기 호출 연쇄 장애 vs 비동기 EDA와 브로커 버퍼링",
        takeaway:
          "동기 호출 사슬은 각 서비스의 장애 확률을 곱해 전체 가용성을 깎아내리며, EDA는 메시지 브로커로 시간적·공간적 결합을 끊습니다.",
        steps: [
          "주문 서비스가 재고·결제·포인트·알림 4개 서비스를 동기 HTTP로 순차 호출하면 전체 지연시간은 4개 구간의 합이 되고, 어느 하나가 타임아웃에 빠져도 전체 주문 트랜잭션이 실패합니다.",
          "각 서비스 가용성이 `99.9%`라도 4개가 직렬 연결되면 결합 가용성은 `0.999^4 ≈ 99.6%`로 떨어집니다. 비핵심 후속 작업(알림톡, 포인트 적립, 통계 집계)을 Kafka 토픽 발행으로 분리하면 주문 응답 속도와 가용성이 독립적으로 유지됩니다.",
          "갑작스러운 프로모션 스파이크가 몰려도 Kafka 파티션이 디스크 로그에 이벤트를 버퍼링하고, 컨슈머는 자신이 감당 가능한 속도(Pull 기반)로 꺼내 처리해 하위 DB를 보호합니다.",
        ],
        contrast: {
          problemTitle: "동기 호출 체인의 연쇄 장애",
          problemDetail:
            "알림톡 외부 발송 API가 10초씩 지연되면 이를 동기 호출한 주문 서비스의 Tomcat 스레드와 DB 커넥션이 고갈되어 정상 결제까지 마비됩니다.",
          solutionTitle: "EDA 기반 비동기 디커플링",
          solutionDetail:
            "주문 서비스는 핵심 상태 변경과 이벤트 기록만 끝내고 즉시 200을 반환합니다. 알림·적립 컨슈머는 독립 스레드·파티션에서 소비하며 장애 시 Lag만 쌓일 뿐 주문을 멈추지 않습니다.",
        },
        realWorldBridge:
          "주문 완료 후 즉시 확인해야 하는 재고·결제는 동기 또는 짧은 Saga로 묶고, 알림·정산·검색 색인 갱신은 모두 Kafka 토픽으로 떼어냅니다.",
      },
      {
        id: "dual-write-outbox-cdc",
        title: "Dual-Write 붕괴와 Transactional Outbox + Debezium CDC",
        takeaway:
          "DB와 Kafka는 단일 2PC로 묶이지 않으므로 같은 로컬 DB 트랜잭션에 `outbox`를 함께 커밋하고 `Debezium CDC`로 발행해야 유실과 유령 이벤트를 모두 막습니다.",
        steps: [
          "**Dual-Write의 두 가지 실패 모드**: `DB 커밋 → Kafka 발행` 순서에서는 발행 실패 시 이벤트가 영구 유실됩니다. 반대로 `트랜잭션 내 Kafka 발행 → DB 커밋` 순서에서는 DB 롤백 시 실체 없는 유령 이벤트가 전파됩니다.",
          "**Transactional Outbox**: 주문 서비스가 `orders` 테이블 INSERT와 `outbox_events` 테이블 INSERT를 **단일 RDB 로컬 트랜잭션**으로 묶어 두 기록의 원자성을 100% 보장합니다.",
          "**Polling Publisher vs Debezium CDC**: 주기적 `SELECT` 폴링은 구현이 단순하지만 DB 폴링 부하와 지연이 남습니다. **Debezium** 같은 Log-Tailing CDC는 MySQL Binlog / PostgreSQL WAL을 비침습적으로 읽어 밀리초 단위로 Kafka에 발행합니다.",
          "**At-least-once와 Inbox 멱등 처리**: CDC나 Relay가 재시작하면 같은 이벤트가 두 번 발행될 수 있으므로 컨슈머는 `inbox_events(event_id PK)`를 비즈니스 변경과 함께 커밋해 **Effective Exactly-once**를 달성합니다.",
        ],
        comparison: {
          title: "Outbox Relay 방식 비교: Polling vs Debezium CDC",
          headers: ["비교 항목", "Polling Publisher", "Debezium CDC (Log-Tailing)"],
          rows: [
            [
              "DB 부하 및 지연",
              "주기적 폴링 쿼리로 DB 부하 및 폴링 간격만큼 지연 발생",
              "트랜잭션 로그(Binlog/WAL)를 직접 읽어 추가 쿼리 없이 밀리초 지연",
            ],
            [
              "인프라 복잡도",
              "별도 미들웨어 없이 스케줄러/배치만으로 구현 가능",
              "Kafka Connect + Debezium 커넥터 운영 및 스키마 관리 필요",
            ],
            [
              "테이블 유지보수",
              "`published` 플래그 업데이트와 인덱스 팽창 관리 필요",
              "발행 직후 Outbox 행 삭제 또는 일별 파티션 Drop으로 경량 유지",
            ],
          ],
        },
        realWorldBridge:
          "결제·정산 도메인처럼 단 1건의 이벤트 유실도 허용되지 않는 서비스는 Outbox 테이블에 일별 파티셔닝을 걸고 Debezium Outbox Event Router로 토픽 라우팅을 자동화합니다.",
      },
      {
        id: "saga-choreography-compensation",
        title: "Saga 패턴: Choreography 보상 트랜잭션과 DLQ 격리",
        takeaway:
          "MSA 분산 트랜잭션은 2PC 락 대신 각 서비스의 로컬 커밋과 역방향 보상 트랜잭션(Saga)으로 최종 일관성을 맞추며, 독약 메시지는 Retry 토픽과 DLQ로 격리합니다.",
        steps: [
          "**Saga Choreography**: 중앙 지휘자 없이 주문(`OrderCreated`) → 재고(`StockReserved`) → 결제(`PaymentCompleted`) 순으로 이벤트를 주고받습니다. 결제 실패 시 `PaymentFailed` 이벤트를 발행하면 재고·주문 서비스가 각각 재고 복구·주문 취소 **보상 트랜잭션**을 실행합니다.",
          "**Choreography vs Orchestration**: 단계가 2~4개로 단순하면 SPOF 없는 Choreography가 가볍습니다. 분기·타임아웃·보상 순서가 복잡하면 중앙 상태 머신(Orchestrator)이 흐름 추적과 예외 제어에 유리합니다.",
          "**격리성(Isolation) 보완**: Saga 진행 중에는 중간 상태가 외부에 노출되므로(Dirty Read), 첫 단계에서 엔티티를 `PENDING`/`RESERVED`로 잠그는 **Semantic Lock**과 재시도에도 결과가 같은 **교환 법칙적 연산**을 설계합니다.",
          "**Retry Topic + DLQ**: 일시 오류는 `5s → 1m → 10m` Retry 토픽으로 재시도하고, 역직렬화 오류 같은 영구 실패(Poison Pill)는 파티션 Head-of-Line Blocking을 막기 위해 DLQ로 격리합니다.",
        ],
        realWorldBridge:
          "보상 트랜잭션(`재고 복구`, `승인 취소`) 역시 네트워크 타임아웃으로 실패해 재시도될 수 있으므로, 모든 보상 컨슈머는 반드시 멱등성과 재시도 큐를 갖춰야 합니다.",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant O as Order Service
  participant DB as Order DB (Outbox)
  participant CDC as Debezium CDC
  participant K as Kafka Broker
  participant S as Stock Service
  participant P as Payment Service
  O->>DB: BEGIN TX: INSERT orders + INSERT outbox
  DB-->>O: COMMIT
  CDC->>DB: Tail Binlog / WAL
  CDC->>K: Publish OrderCreated (key=orderId)
  K->>S: Reserve Stock (Check Inbox event_id)
  S->>K: Publish StockReserved
  K->>P: Charge Payment
  alt Payment Failed
    P->>K: Publish PaymentFailed
    K->>S: Compensate (Restore Stock)
    K->>O: Compensate (Cancel Order)
  end`,
    diagramCaption:
      "Transactional Outbox + Debezium CDC 기반 이벤트 발행과 결제 실패 시 Saga Choreography 보상 트랜잭션 흐름",
    decisionMatrix: [
      {
        scenario: "결제 완료 후 알림·포인트 적립·검색 색인 등 다수 후속 작업 트리거",
        choice: "Transactional Outbox + Choreography EDA",
        why: "결제 응답 경로에서 외부 의존성을 분리하고 신규 구독자 추가 시 기존 결제 코드 수정이 필요 없습니다.",
        pitfall: "DB 커밋 직전 이벤트를 직접 쏘면 DB 롤백 시 취소된 결제의 포인트가 적립되는 유령 이벤트가 발생합니다.",
      },
      {
        scenario: "주문-재고-쿠폰-결제-배송까지 5단계 이상 분기와 역순 보상이 얽힌 흐름",
        choice: "Orchestration Saga + 상태 머신(또는 Temporal)",
        why: "전체 흐름과 보상 순서가 한곳에 명시되어 순환 의존성과 디버깅 난이도를 크게 낮춥니다.",
        pitfall: "오케스트레이터 자체에 비즈니스 로직이 과도하게 쏠리면 거대한 결합 덩어리가 되므로 지휘만 담당하게 제한합니다.",
      },
      {
        scenario: "형식이 깨진 Poison Pill 메시지 1건으로 파티션 전체 Lag이 급증",
        choice: "횟수 제한 Retry Topic + DLQ 격리 및 알람",
        why: "단일 불량 메시지 때문에 뒤따르는 수만 건의 정상 이벤트 처리가 멈추는 Head-of-Line Blocking을 끊습니다.",
        pitfall: "동일 `orderId`의 후속 이벤트 순서가 중요하다면 DLQ 이관 시 해당 키의 후속 이벤트 보류 정책이 필요합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-dual-write-outbox",
        question:
          "DB 커밋과 Kafka 이벤트 발행을 같은 API 안에서 순서대로 호출하면 왜 문제가 되며 Outbox는 이를 어떻게 해결하나요?",
        intent:
          "Dual-Write의 두 가지 실패 모드(유실 vs 유령 이벤트)와 로컬 트랜잭션 + CDC 결합 원리를 설명하는지 확인합니다.",
        modelAnswer:
          "DB 커밋 후 Kafka에 발행하면 DB는 반영됐는데 브로커 장애로 발행이 실패할 때 이벤트가 영구 유실됩니다. 반대로 트랜잭션 내부에서 먼저 Kafka에 발행하고 DB 커밋이 실패하면 실제로 존재하지 않는 주문의 이벤트가 전파됩니다. Transactional Outbox는 같은 RDB 트랜잭션 안에서 비즈니스 테이블과 `outbox_events` 테이블에 함께 INSERT해 두 작업의 원자성을 보장합니다. 이후 Debezium CDC가 WAL/Binlog를 읽어 Kafka로 발행하므로 상태와 이벤트의 최종 정합성이 유지됩니다.",
        followUp:
          "Outbox 테이블에 데이터가 계속 쌓여 인덱스가 비대해지는 문제는 실무에서 어떻게 관리하나요?",
      },
      {
        id: "qa-saga-choreography-vs-orchestration",
        question:
          "Saga Choreography에서 단계가 늘어날 때 겪는 대표적인 어려움과 Semantic Lock이 필요한 이유는 무엇인가요?",
        intent:
          "분산 트랜잭션의 격리성(Isolation) 부재 문제와 Choreography의 추적 한계를 이해하는지 봅니다.",
        modelAnswer:
          "Choreography는 단계가 5~6개 이상 늘어나면 어떤 이벤트가 어떤 보상을 촉발하는지 전체 흐름을 코드 한곳에서 파악하기 어렵고 서비스 간 순환 이벤트 위험이 생깁니다. 또한 Saga는 단계마다 로컬 트랜잭션을 커밋하므로 완료 전 중간 상태가 다른 요청에 노출되는 Dirty Read가 발생합니다. 이를 막기 위해 첫 단계에서 상태를 `PENDING`이나 `RESERVED`로 잠그는 **Semantic Lock**을 걸어 완료·보상 전까지 다른 트랜잭션의 수정을 막습니다.",
        followUp:
          "보상 트랜잭션을 실행하는 도중 대상 서비스가 죽어 타임아웃이 나면 시스템 불일치는 어떻게 복구하나요?",
      },
    ],
    examTraps: [
      {
        trap: "Kafka가 `Exactly-once Semantics(EOS)`를 지원하므로 컨슈머 RDB 저장은 멱등 처리가 필요 없다",
        reason:
          "Kafka EOS는 Kafka에서 읽어 Kafka로 쓰는 내부 스트림 처리에만 엄격히 적용되며, 외부 DB 커밋과 오프셋 커밋 사이 크래시가 나면 중복 실행이 발생합니다.",
        fix: "외부 저장소를 갱신하는 모든 컨슈머는 `inbox_events(event_id PK)` 또는 조건부 상태 전이(`WHERE status = 'PENDING'`)로 멱등성을 강제합니다.",
      },
      {
        trap: "이벤트 스키마를 바꿀 때 기존 필드 타입을 바꾸거나 필수 필드를 바로 삭제한다",
        reason:
          "브로커 토픽에는 과거 버전 이벤트가 남아 있고 프로듀서·컨슈머 배포 시점이 어긋나 역직렬화 실패로 컨슈머 전체가 멈춥니다.",
        fix: "Schema Registry로 Backward/Forward 호환성을 강제하고, 필드 추가는 Optional로 두며 변경은 새 필드 병행 후 점진 이관합니다.",
      },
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
    code: "CS-14",
    title: "장애 격리 전략: Rate Limiter, Circuit Breaker, Retry와 멱등성",
    subtitle:
      "Circuit Breaker 3상태 머신(CLOSED·OPEN·HALF-OPEN), Rate Limiting & Exponential Backoff with Jitter, 멱등성 `f(f(x)) = f(x)` Fast-Track",
    updatedAt: "2026-12-28",
    estimatedMinutes: 22,
    keyTerms: [
      {
        term: "Circuit Breaker (3-State Machine)",
        shortDef:
          "`CLOSED → OPEN → HALF-OPEN` 전이를 통해 장애가 난 하위 의존성 호출을 조기 차단(Fail-Fast)하고 스레드 고갈을 막는 아웃바운드 보호기",
      },
      {
        term: "Bulkhead & Timeout",
        shortDef:
          "의존성별로 스레드/세마포어 풀을 격리해 한 외부 API 지연이 다른 정상 기능의 자원을 잠식하지 못하게 막는 방수 격벽",
      },
      {
        term: "Backoff with Full Jitter",
        shortDef:
          "재시도 간격을 지수적으로 늘리되 무작위 지터(`random(0, cap)`)를 섞어 복구 시점의 `Retry Storm` 공명을 흩어놓는 기법",
      },
      {
        term: "Idempotency `f(f(x)) = f(x)`",
        shortDef:
          "동일 `Idempotency-Key` 재요청 시 비즈니스 로직을 재실행하지 않고 저장된 결과를 즉시 돌려주는 Fast-Track 계약",
      },
    ],
    storyBridge: {
      fromPrev:
        "`CS-13`에서 비동기 큐로 많은 워크로드를 분리했지만, 실시간 결제 승인이나 로그인 인증처럼 동기로 외부 API와 DB를 호출해야 하는 경로는 여전히 남습니다. 하위 의존성 하나가 느려질 때 내 서버 스레드가 함께 말라 죽는 **연쇄 장애**를 끊어야 합니다.",
      toNext:
        "캐시(`CS-12`), 비동기(`CS-13`), 격리(`CS-14`)로 튼튼한 방어선을 세웠더라도 실제 운영에서 병목이 어디서 터지는지 숫자로 보지 못하면 눈을 감고 운전하는 셈입니다. Stage 4의 마지막 `CS-15`에서는 **Observability MELT 파이프라인과 SRE SLO/Error Budget**을 정리합니다.",
    },
    coreAxiom:
      "장애 전파를 막는 첫 번째 규칙은 기다리지 않는 것(Timeout & Fail-Fast)이며, 안전한 재시도의 전제 조건은 멱등성 f(f(x)) = f(x)이다.",
    metaphor:
      "Circuit Breaker는 **합선 시 집 전체 화재를 막으려 내려가는 두꺼비집**, Bulkhead는 **배 한 칸에 물이 새도 전체 침몰을 막는 방수 격벽**, Idempotency-Key는 **같은 송장 번호를 세 번 접수해도 최초 1건의 영수증만 바로 복사해 주는 창구(Fast-Track)**입니다.",
    sections: [
      {
        id: "circuit-breaker-state-machine",
        title: "Circuit Breaker 3상태 머신(CLOSED · OPEN · HALF-OPEN)과 Bulkhead",
        takeaway:
          "짧은 Timeout과 Bulkhead로 자원을 격리하고, 실패율이나 느린 호출 비율이 임계치를 넘으면 `OPEN` 상태로 즉시 Fail-Fast해 연쇄 장애를 끊습니다.",
        steps: [
          "**CLOSED (정상 감시)**: 모든 호출을 통과시키면서 최근 N건(또는 N초) 슬라이딩 윈도우에서 에러율(`failureRateThreshold`)과 느린 호출 비율(`slowCallRateThreshold`)을 집계합니다.",
          "**OPEN (즉시 차단 · Fail-Fast)**: 임계치를 초과하면 회로를 열어 하위 API를 호출하지 않고 즉시 예외나 **Fallback(캐시 응답, 기본값)**을 반환합니다. 이때 하위 서버는 밀린 부하를 식힐 회복 시간을 얻습니다.",
          "**HALF-OPEN (조심스러운 탐색)**: `waitDurationInOpenState` 경과 후 정해진 소수 프로브 요청(예: 5건)만 통과시킵니다. 프로브가 성공하면 `CLOSED`로 복귀하고, 실패하면 다시 `OPEN`으로 돌아갑니다.",
          "**Timeout + Bulkhead**: 모든 외부 I/O에는 Connect(1s)·Read(2~3s) Timeout을 반드시 분리 설정하고, 외부 연동별 스레드 풀이나 세마포어를 분리(**Bulkhead**)해 결제사 지연이 상품 조회 스레드까지 고갈시키지 않게 막습니다.",
        ],
        contrast: {
          problemTitle: "타임아웃 무제한 + 공유 스레드 풀",
          problemDetail:
            "외부 PG 응답이 30초씩 지연되면 상위 서버의 모든 워커 스레드가 대기 상태에 묶여 헬스체크까지 실패하고 전체 파드가 재시작 루프에 빠집니다.",
          solutionTitle: "Bulkhead + Circuit Breaker Fail-Fast",
          solutionDetail:
            "결제 풀 20개가 차면 즉시 503으로 넘기고, 느린 호출 비율이 50%를 넘기면 회로를 `OPEN`해 0ms 만에 Fallback 응답을 돌려 나머지 정상 API를 살립니다.",
        },
        realWorldBridge:
          "추천·리뷰·포인트 조회 같은 비핵심 위젯 호출에 Circuit Breaker를 걸어 장애 시 빈 리스트나 기본 캐시만 내려주고 핵심 상세·주문 페이지 가용성을 지킵니다.",
      },
      {
        id: "rate-limit-and-backoff-jitter",
        title: "Rate Limiting과 Exponential Backoff + Full Jitter",
        takeaway:
          "인바운드 폭주는 Rate Limiter로 조기 탈락시키고, 아웃바운드 재시도는 `Exponential Backoff + Full Jitter`와 `Retry Budget`으로 재시도 폭풍을 억제합니다.",
        steps: [
          "**인바운드(Rate Limiter) vs 아웃바운드(Circuit Breaker)**: Rate Limiter는 외부 클라이언트가 허용 한도를 넘어 내 서버로 밀려오는 트래픽을 `429`로 막는 입구 수문장이고, Circuit Breaker는 내가 부르는 하위 서버가 아플 때 스스로 끊는 출구 보호기입니다.",
          "**Retry Amplification 위험**: 게이트웨이→주문→결제→DB 4개 계층이 각각 3회씩 재시도하면 하위 DB에는 `3^4 = 81배` 트래픽이 쏟아집니다. 재시도는 최상위 호출 경계에서만 수행하고, 요청에 남은 **Deadline**을 전파해 만료된 요청은 재시도를 중단합니다.",
          "**Exponential Backoff + Full Jitter**: 고정 간격 재시도는 장애 복구 순간 모든 클라이언트가 동시에 몰리는 공명(Retry Storm)을 만듭니다. `sleep = random(0, min(cap, base * 2^attempt))`로 시간축을 무작위 분산하고 전체 요청의 10~20% **Retry Budget** 상한을 둡니다.",
        ],
        comparison: {
          title: "재시도 전략 비교",
          headers: ["재시도 방식", "동작 수식/특성", "장애 복구 시 영향"],
          rows: [
            [
              "고정 지연 Retry",
              "매번 `1000ms` 대기 후 재시도",
              "수천 클라이언트가 같은 초에 동시 타격해 2차 다운 유발",
            ],
            [
              "`Exponential Backoff`",
              "`base * 2^attempt` 지수 대기",
              "간격은 넓어지나 동시 시작 클라이언트의 박자가 여전히 겹침",
            ],
            [
              "`Full Jitter` + `Retry Budget`",
              "`random(0, min(cap, base * 2^n))` + 재시도 비율 상한",
              "트래픽 파도를 고르게 흩어놓고 다계층 증폭까지 차단",
            ],
          ],
        },
        realWorldBridge:
          "AWS SDK, Envoy, gRPC 클라이언트 모두 기본 재시도 정책으로 Full Jitter와 `retry-budget`을 내장하고 있으며, 비멱등 `POST`는 명시적 키가 없으면 자동 재시도에서 제외합니다.",
      },
      {
        id: "idempotency-fast-track",
        title: "멱등성 `f(f(x)) = f(x)` Fast-Track과 상태 머신 설계",
        takeaway:
          "네트워크 타임아웃은 실패가 아니라 결과 미확인 상태이므로, `Idempotency-Key` 상태 머신으로 중복 실행을 막고 완료된 요청은 Fast-Track으로 저장된 응답을 즉시 반환합니다.",
        steps: [
          "클라이언트가 결제·송금 요청 시 헤더에 고유 UUID인 `Idempotency-Key`를 생성해 보냅니다. 클라이언트가 재시도할 때는 반드시 **동일한 키**를 유지합니다.",
          "서버는 진입 시 Redis(`SET NX EX`) 또는 DB Unique 제약(`UNIQUE(user_id, key)`)으로 키를 선점합니다. 같은 키에 다른 Payload(금액·수취인 불일치)가 오면 Payload SHA-256 해시 검증으로 `422` 오류를 반환합니다.",
          "키 상태가 `IN_PROGRESS`일 때 동시 재시도가 들어오면 `409 Conflict`를 반환해 레이스 컨디션을 막습니다.",
          "키 상태가 `COMPLETED`라면 비즈니스 로직과 DB 트랜잭션을 건너뛰고(**Fast-Track**) 미리 저장해 둔 HTTP 상태 코드와 응답 본문을 그대로 돌려줍니다. 따라서 `f(f(x)) = f(x)`가 성립합니다.",
        ],
        realWorldBridge:
          "결제 API는 멱등성 키 레코드를 최소 24시간~7일 보존해야 모바일 앱 재실행이나 백그라운드 재전송으로 인한 이중 결제를 안전하게 흡수합니다.",
      },
    ],
    architectureMermaid: `stateDiagram-v2
  [*] --> CLOSED
  CLOSED --> OPEN: "실패율 또는 Slow Call 임계 초과"
  OPEN --> HALF_OPEN: "Wait Duration 경과"
  HALF_OPEN --> CLOSED: "프로브 호출 성공"
  HALF_OPEN --> OPEN: "프로브 호출 실패"`,
    diagramCaption:
      "Circuit Breaker 3상태 머신(CLOSED → OPEN → HALF-OPEN) 전이 조건",
    decisionMatrix: [
      {
        scenario: "외부 PG/배송 API가 에러 없이 응답만 15초씩 지연됨",
        choice: "Read Timeout(2~3s) + `Bulkhead` + `Slow Call` 기반 Circuit Breaker",
        why: "5xx 에러가 뜨지 않아도 느린 응답이 스레드 풀을 잠식하므로 지연 비율로 회로를 열어야 합니다.",
        pitfall: "타임아웃을 30초로 두고 Circuit Breaker 임계치를 에러율에만 걸면 스레드가 다 죽을 때까지 회로가 닫혀 있습니다.",
      },
      {
        scenario: "일시적 503/타임아웃에 대한 안전한 자동 재시도",
        choice: "`Full Jitter` (최대 2~3회) + `Retry Budget`(15%) + `Deadline` 전파",
        why: "회복 순간의 재시도 폭풍을 분산시키고 이미 클라이언트가 끊긴 작업의 불필요한 재시도를 중단합니다.",
        pitfall: "400 Bad Request, 401/403 인증 실패 같은 영구 오류까지 재시도하면 무의미한 부하만 늘어납니다.",
      },
      {
        scenario: "모바일 환경 중복 탭 및 타임아웃 재전송 이중 결제 방지",
        choice: "`Idempotency-Key` + DB Unique 트랜잭션 기반 Fast-Track 응답 저장",
        why: "DB 커밋과 키 상태(`COMPLETED`) 기록을 같은 트랜잭션에 묶어야 장애 복구 뒤에도 이중 결제가 0건이 됩니다.",
        pitfall: "멱등성 키를 Redis에만 두고 DB와 분리하면 Redis 장애/재시작 시 중복 결제가 통과할 수 있습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cb-vs-ratelimit",
        question:
          "`Rate Limiter`와 `Circuit Breaker`는 모두 호출을 차단하는데 적용 위치와 목적이 어떻게 다른가요?",
        intent:
          "Inbound 보호와 Outbound 보호의 관점 차이를 명확히 구분하는지 확인합니다.",
        modelAnswer:
          "Rate Limiter는 **인바운드(Inbound)** 보호 장치로, 외부 클라이언트 트래픽이 내 서비스 허용 용량을 넘지 못하게 입구에서 `429`로 제어합니다. 반면 Circuit Breaker는 **아웃바운드(Outbound)** 보호 장치로, 내가 호출하는 하위 서비스나 DB가 이미 병들었을 때 계속 대기하다 내 스레드가 고갈되는 것을 막기 위해 스스로 호출을 끊고 Fallback을 돌려줍니다.",
        followUp:
          "단일 클라이언트가 아니라 수백 대의 클라이언트가 각자 로컬 Circuit Breaker를 쓸 때 서버 복구 직후 동시 프로브가 몰리는 문제는 어떻게 완화하나요?",
      },
      {
        id: "qa-retry-and-cb-order",
        question:
          "한 서비스에서 `Retry`와 `Circuit Breaker`를 함께 적용할 때 실행 순서에 따라 어떤 차이가 생기나요?",
        intent:
          "데코레이터 순서(`Retry -> CB` vs `CB -> Retry`)에 따른 통계 집계와 Fail-Fast 동작 차이를 아는지 봅니다.",
        modelAnswer:
          "`Retry` 바깥에 `Circuit Breaker`를 두면(`CircuitBreaker -> Retry`) 일시적 오류를 재시도로 복구한 최종 결과만 회로 통계에 반영되므로 불필요한 `OPEN` 전이를 줄입니다. 반대로 `Retry` 안쪽에 `Circuit Breaker`를 두면(`Retry -> CircuitBreaker`) 매 시도 실패가 즉시 집계되어 회로를 빨리 열고, `OPEN` 이후 남은 재시도까지 바로 Fail-Fast됩니다. 어느 쪽이든 `OPEN` 예외(`CallNotPermittedException`)는 재시도 대상에서 제외해야 무한 루프를 막습니다.",
        followUp:
          "마이크로서비스가 A → B → C로 3단계 연결되어 있을 때 각 구간에 모두 Retry 3회를 걸면 어떤 사고가 나나요?",
      },
    ],
    examTraps: [
      {
        trap: "HTTP 클라이언트의 Socket/Read Timeout을 기본값(무제한 또는 60초)으로 방치한다",
        reason:
          "하위 서버가 TCP 연결만 열어둔 채 응답을 안 주면 호출 서버의 워커 스레드와 커넥션 풀이 모두 꽉 차 서비스 전체가 멈춥니다.",
        fix: "모든 HTTP/DB/RPC 클라이언트에 Connect Timeout, Read Timeout, Pool Acquire Timeout을 명시적으로 짧게 지정합니다.",
      },
      {
        trap: "`5초 내 동일 유저+금액 차단` 같은 휴리스틱으로 중복 결제를 막는다",
        reason:
          "사용자가 실제로 같은 금액 상품을 연속 2회 구매하면 정상 결제가 거절되고, 네트워크 지연으로 6초 뒤 재시도가 오면 이중 결제가 통과합니다.",
        fix: "클라이언트가 요청 의도마다 고유 UUID `Idempotency-Key`를 발급하고 서버가 상태 머신과 Payload 해시로 검증합니다.",
      },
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
    code: "CS-15",
    title: "Observability(MELT)와 SRE SLI · SLO · Error Budget",
    subtitle:
      "OpenTelemetry MELT 파이프라인과 TraceID 전파, SLI·SLO·Error Budget(잔여 20% 시 배포 중단), 아키텍처 3대 공리 총정리",
    updatedAt: "2026-12-28",
    estimatedMinutes: 20,
    keyTerms: [
      {
        term: "MELT & TraceID Propagation",
        shortDef:
          "`Metrics·Events·Logs·Traces`를 W3C `traceparent`(`trace_id`)로 엮어 분산 요청의 지연 구간과 예외 문맥을 한 번에 추적하는 관측 체계",
      },
      {
        term: "SLI / SLO / Error Budget",
        shortDef:
          "사용자 체감 품질 지표(`SLI`)와 목표치(`SLO`)의 여분인 허용 오류 예산(`Error Budget`)으로 신뢰성과 배포 속도를 조율하는 SRE 기준",
      },
      {
        term: "Tail-based Sampling",
        shortDef:
          "요청 완료 후 정상 트레이스는 1%만 남기고 5xx 에러와 P99 초과 슬로우 트레이스만 100% 보존하는 OTel Collector 샘플링 전략",
      },
      {
        term: "아키텍처 3대 공리",
        shortDef:
          "① 모든 것은 결국 실패한다 ② 네트워크는 비동기·불안정하다 ③ 은탄환(Silver Bullet) 없는 트레이드오프만 존재한다",
      },
    ],
    storyBridge: {
      fromPrev:
        "`CS-12~14`에서 캐싱, 비동기 메시징, 장애 격리 장치를 모두 배치했지만, 실전 트래픽에서 캐시 히트율 하락이나 P99 지연 스파이크를 즉시 찾아내지 못하면 장애 대응이 늦어집니다. 분산 시스템의 모든 신호를 엮는 **Observability와 SRE 기준**으로 Stage 4를 마무리합니다.",
      toNext:
        "Stage 1~4에서 하드웨어·네트워크·DB·분산 아키텍처의 모든 부품을 익혔습니다. 이제 Stage 5(`CS-16`)로 넘어가 이 부품들을 **실전 시스템 디자인 4단계 프레임워크와 용량 산정 공식**으로 조립하고 C4·ADR 문서화까지 연결합니다.",
    },
    coreAxiom:
      "보이지 않는 시스템은 고칠 수 없으며, 100% 가용성 대신 Error Budget을 정량화해야 신뢰성과 배포 속도의 균형을 잡는다.",
    metaphor:
      "Error Budget은 **매달 주어지는 신뢰성 신용카드 한도**이고, Burn Rate 알림은 **한 달 한도를 오늘 1시간 만에 다 쓸 기세로 결제될 때 울리는 긴급 경고**입니다. 한도가 바닥나거나 안전선(예: 잔여 20%) 아래로 떨어지면 쇼핑(신규 기능 배포)을 멈추고 상환(안정화 작업)에 들어갑니다.",
    sections: [
      {
        id: "otel-melt-and-traceid",
        title: "OpenTelemetry MELT 파이프라인과 TraceID 전파",
        takeaway:
          "분산 환경에서는 Metrics(이상 포착) → Traces(병목 Span 특정) → Logs(상세 예외 판독)를 `trace_id`와 `Exemplar`로 연결해야 원인을 5분 안에 좁힙니다.",
        steps: [
          "**MELT와 RED/USE**: Metrics(요청률·에러율·P99 지연 `RED` / 자원 사용·포화 `USE`), Events(배포·스케일링 이벤트), Logs(구조화 JSON), Traces(서비스 간 호출 워터폴)를 하나의 파이프라인으로 수집합니다.",
          "**TraceID 전파**: API Gateway가 진입 시 `W3C traceparent` 헤더를 생성하면 모든 마이크로서비스와 Kafka 메시지 헤더가 동일한 `trace_id`를 전파합니다. JSON 로그에도 `trace_id`·`span_id`가 자동 주입되어 특정 실패 요청의 전 서비스 로그를 한 번에 필터링합니다.",
          "**OTel Collector + Tail-based Sampling**: 모든 트레이스를 100% 저장하면 스토리지 비용이 폭증합니다. Collector 버퍼에서 트레이스 종료를 기다린 뒤 정상 200 OK는 1%만 남기고 **에러·P99 초과 트레이스는 100% 보존**합니다.",
          "**Exemplar 연동**: Prometheus 히스토그램의 P99 스파이크 점에 대표 `trace_id`(Exemplar)를 붙여 두면 대시보드 그래프 클릭 한 번으로 해당 느린 요청의 Trace 워터폴로 이동합니다.",
        ],
        comparison: {
          title: "Observability 3대 신호와 실무 제약",
          headers: ["신호", "핵심 질문", "실무 주의점"],
          rows: [
            [
              "`Metrics` (RED/USE)",
              "지금 전체 P99 지연과 에러율이 튀고 있는가?",
              "`user_id` 같은 고카디널리티 레이블 추가 시 TSDB OOM 발생",
            ],
            [
              "`Traces` (Span Waterfall)",
              "10개 서비스 중 어느 RPC·DB 쿼리가 800ms를 썼는가?",
              "Tail Sampling 사용 시 동일 `trace_id`를 같은 Collector로 라우팅 필수",
            ],
            [
              "`Logs` (Structured JSON)",
              "그 실패 요청의 입력값·예외 스택은 무엇인가?",
              "동기 파일 I/O 병목 방지 및 PII(카드번호·토큰) 마스킹 필수",
            ],
          ],
        },
        realWorldBridge:
          "결제 API P99가 200ms에서 2초로 튀었을 때, Metrics 그래프의 Exemplar를 눌러 Trace를 열면 PG사 TLS 재협상 지연인지 특정 DB 쿼리 락 대기인지 1분 내에 판별할 수 있습니다.",
      },
      {
        id: "sli-slo-error-budget",
        title: "SLI · SLO · Error Budget과 잔여 20% 배포 동결 규칙",
        takeaway:
          "원인(CPU 80%)이 아닌 사용자 체감 지표(SLI)와 SLO 소진율(Error Budget)로 알림을 울리고, 잔여 예산이 20% 이하로 떨어지면 기능 배포를 중단합니다.",
        steps: [
          "**SLI (Service Level Indicator)**: `(유효 성공 요청 수 / 전체 유효 요청 수)` 또는 `(300ms 이내 응답 수 / 전체 요청 수)`처럼 사용자 체감 비율로 정의합니다. 4xx 클라이언트 오류나 헬스체크는 모수에서 제외합니다.",
          "**SLO (Objective)와 Error Budget**: 30일 기준 가용성 SLO가 `99.9%`라면 `0.1%`(약 43.2분 상당의 장애 또는 총 요청의 0.1% 에러)가 해당 기간의 **Error Budget**입니다.",
          "**Error Budget 20% 잔여 시 배포 중단 정책**: 월간 Error Budget의 80%를 소진해 **잔여량이 20% 미만**으로 내려가면(또는 전액 소진 시) 신규 기능 배포(Feature Freeze)를 즉시 중단하고, 장애 원인 제거·테스트 보강·카나리 롤백 자동화 등 신뢰성 작업만 배포합니다.",
          "**Multi-Window Burn Rate 알림**: 트래픽이 적은 새벽 오탐을 막기 위해 `1시간`과 `5분` 두 윈도우 모두에서 예산 소진 속도(Burn Rate, 예: `14.4x`)가 임계치를 넘을 때만 온콜 엔지니어를 호출합니다.",
        ],
        contrast: {
          problemTitle: "원인 기반(CPU/Memory) 정적 알림",
          problemDetail:
            "새벽 배치 작업 중 CPU가 85%를 찍을 때마다 온콜을 깨우면 실제 API 지연은 정상인데도 알람 피로도(Alert Fatigue)가 쌓여 진짜 장애를 놓칩니다.",
          solutionTitle: "SLO Multi-Window Burn Rate 알림",
          solutionDetail:
            "실제 사용자 에러율과 P99 지연이 월간 Error Budget을 위협할 속도(`1h & 5m` 동시 초과)로 탈 때만 Page를 울려 대응 정확도를 높입니다.",
        },
        realWorldBridge:
          "코어 결제 서비스는 `99.99%`(30일 예산 4.32분)로 엄격히 묶고, 비핵심 추천·리뷰 배치는 `99.5%`로 느슨하게 두어 인프라 이중화 비용과 개발 속도를 차등 운영합니다.",
      },
      {
        id: "three-axioms-of-architecture",
        title: "분산 시스템 아키텍처 3대 공리 총정리",
        takeaway:
          "Stage 1~4를 관통하는 결론은 실패의 상시화, 네트워크의 불확실성, 그리고 트레이드오프 기반 설계입니다.",
        steps: [
          "**제1공리 — 모든 것은 결국 실패한다 (Everything Fails All the Time)**: 디스크, 노드, 캐시, 브로커, 리전 모두 언젠가 죽습니다. 무장애를 가정하지 말고 복제·Outbox·Circuit Breaker·DLQ로 실패 복구 경로를 먼저 설계합니다.",
          "**제2공리 — 네트워크는 비동기적이며 신뢰할 수 없다 (Network is Unreliable)**: 패킷 유실, 지연, 중복, 순서 역전이 일상입니다. 타임아웃, Backoff + Jitter, `Idempotency-Key`, Fence Token이 선택이 아닌 필수입니다.",
          "**제3공리 — 은탄환 없는 트레이드오프만 존재한다 (No Silver Bullet)**: 일관성 vs 지연(PACELC), 쓰기 팬아웃 vs 읽기 팬아웃, Polling vs CDC 모두 공짜 점심이 없습니다. 용량 산정 숫자와 SLO 목표에 근거해 트레이드오프를 선택합니다.",
        ],
        realWorldBridge:
          "Stage 5의 실전 시스템 디자인 면접에서도 어떤 기술을 골랐는가보다 **왜 그 트레이드오프를 택했고 실패 시 무엇으로 보완하는가**를 설명할 때 이 3대 공리가 근거가 됩니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  APP["Services (W3C traceparent)"] -->|Metrics / Logs / Traces| COL["OTel Collector (Tail Sampling)"]
  COL --> PROM["Metrics (RED / USE)"]
  COL --> LOG["Logs (JSON + trace_id)"]
  COL --> TRC["Traces (Spans)"]
  PROM -->|Exemplar trace_id| TRC
  PROM -->|5m & 1h Burn Rate| SLO["SLO Policy (Budget <= 20% -> Freeze)"]`,
    diagramCaption:
      "OpenTelemetry MELT 수집·Tail Sampling 파이프라인과 Exemplar·SLO Burn Rate 기반 배포 동결 거버넌스",
    decisionMatrix: [
      {
        scenario: "Prometheus 메트릭 레이블에 `user_id`나 `order_id`를 넣으려는 상황",
        choice: "메트릭에서 제거하고 Logs/Traces의 Attribute로 이동",
        why: "고유 ID 조합마다 새 시계열이 생겨 Cardinality Explosion으로 TSDB가 OOM 다운됩니다.",
        pitfall: "HTTP URL 경로를 `/orders/98231`처럼 정규화 없이 그대로 `path` 레이블에 넣어도 똑같이 장애가 납니다.",
      },
      {
        scenario: "초당 5만 건 트래픽 환경에서 분산 트레이싱 비용 최적화",
        choice: "Head Sampling(1%) + OTel Collector `Tail-based Sampling` 병행",
        why: "정상 요청은 1%만 저장해 비용을 줄이고 5xx 에러와 P99 초과 트레이스는 100% 확보해 디버깅력을 지킵니다.",
        pitfall: "앞단 로드밸런서가 `trace_id` 해시 라우팅을 안 하면 동일 트레이스의 Span이 여러 Collector로 흩어집니다.",
      },
      {
        scenario: "빈번한 배포로 에러율이 올라가며 월간 Error Budget 잔여량이 18%로 하락",
        choice: "즉시 Feature Freeze(배포 중단) 선언 및 신뢰성 개선 스프린트 전환",
        why: "남은 20% 예산을 지켜야 월말 대형 장애 시 SLA 위반과 고객 신뢰 붕괴를 막을 수 있습니다.",
        pitfall: "긴급 핫픽스·롤백 배포까지 막으면 회복이 늦어지므로 신뢰성 수정 배포는 예외 허용 규칙을 둡니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-avg-vs-percentile",
        question:
          "API 응답 시간을 측정할 때 평균(Average) 대신 `P95`, `P99` 백분위수를 써야 하는 이유는 무엇인가요?",
        intent:
          "롱테일 지연(Tail Latency) 착시와 마이크로서비스 Fan-out 시 지연 증폭 확률을 설명할 수 있는지 검증합니다.",
        modelAnswer:
          "응답 시간은 왼쪽에 몰리고 오른쪽 꼬리가 긴 비대칭 분포입니다. 99명이 10ms를 받고 1명이 GC Pause나 Lock 경합으로 10초를 기다려도 평균은 110ms로 정상처럼 보입니다. 더구나 요청 하나가 20개 하위 서비스를 병렬 Fan-out 호출하면, 개별 서비스 P99 지연 확률이 1%여도 전체 응답이 느려질 확률은 `1 - 0.99^20 ≈ 18.2%`로 급증합니다. 따라서 Histogram 버킷으로 P95/P99를 집계해야 실제 사용자 체감 지연을 통제할 수 있습니다.",
        followUp:
          "각 파드(Pod)에서 계산한 P99 값을 PromQL `avg()`로 평균 내면 왜 잘못된 수치가 나오나요?",
      },
      {
        id: "qa-slo-burn-rate",
        question:
          "`SLO 99.9%` 환경에서 단순히 `에러율 > 0.1%`로 알림을 걸지 않고 Burn Rate와 Error Budget 정책을 쓰는 이유는 무엇인가요?",
        intent:
          "새벽 저트래픽 오탐 방지, 장기 저속 소진 탐지, 그리고 Error Budget 기반 배포 통제 원리를 이해하는지 봅니다.",
        modelAnswer:
          "정적 임계치 `에러율 > 0.1%`는 트래픽이 적은 새벽에 단 몇 건의 에러만 나도 오탐 경보를 울려 온콜 피로를 키웁니다. **Burn Rate**는 30일 예산을 현재 속도로 몇 배 빠르게 태우고 있는지 나타내며, `5분`과 `1시간` 두 윈도우가 동시에 임계치를 넘을 때만 알림을 울려 일시적 스파이크 오탐을 걸러냅니다. 아울러 잔여 Error Budget이 20% 이하로 떨어지면 기능 배포를 중단하는 합의가 있어야 개발팀과 운영팀이 숫자에 기반해 안정성에 투자할 수 있습니다.",
        followUp:
          "Error Budget 20% 미만으로 배포가 중단되었을 때 예외적으로 허용해야 하는 배포와 우선순위는 무엇인가요?",
      },
    ],
    examTraps: [
      {
        trap: "각 서버에서 뽑은 P99 게이지를 Prometheus에서 `avg()` 합산해 전체 P99로 표시한다",
        reason:
          "백분위수(Quantile)는 평균에 대해 수학적으로 결합 법칙이 성립하지 않으므로 인스턴스별 P99를 평균 내면 실제 P99와 전혀 다른 값이 됩니다.",
        fix: "각 서버는 누적 히스토그램(`_bucket`)만 노출하고, 쿼리 시점에 버킷을 먼저 `sum by (le)`로 합산한 뒤 `histogram_quantile(0.99, ...)`을 계산합니다.",
      },
      {
        trap: "모든 마이크로서비스의 SLO를 무조건 `99.999%(Five Nines)`로 설정한다",
        reason:
          "가용성이 한 자리(9) 올라갈 때마다 멀티 리전·이중화 비용이 급증하고 Error Budget이 30일에 26초뿐이라 정상적인 배포와 실험이 마비됩니다.",
        fix: "결제 코어와 비핵심 부가 기능의 비즈니스 임팩트에 따라 SLO 등급을 차등 설계합니다.",
      },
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
