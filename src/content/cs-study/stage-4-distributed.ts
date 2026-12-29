import type { CsStudyArticle } from "./types";

export const stage4DistributedStudy: CsStudyArticle = {
  slug: "stage-4-distributed",
  episodeNumber: "04 / 06",
  stageLabel: "Stage 4 · Distributed Resilience & EDA",
  title: "실전 분산 시스템 아키텍처: 캐싱, EDA, 장애 격리, 관측성",
  subtitle:
    "다계층 캐싱과 캐시 장애 방어, Outbox+CDC와 Saga 패턴, Circuit Breaker · Jitter Backoff · Idempotency, 그리고 OpenTelemetry MELT & SLO까지 4대 기둥을 구축한다.",
  readingMinutes: 18,
  hook: "여러 마이크로서비스가 네트워크로 얽히기 시작하면 한 서버의 작은 지연이 연쇄 장애(Cascading Failure)로 번집니다. 분산 환경에서는 '고장이 안 나게 막는 것'이 아니라 '고장이 나도 정합성을 지키고 1초 안에 격리하는 구조'가 실력입니다.",
  learningGoals: [
    "다계층 캐싱(CDN → Local → Redis → DB)에서 Stampede, Penetration, Avalanche 장애 패턴을 방어할 수 있다.",
    "이중 쓰기(Dual-Write) 문제를 Transactional Outbox + Debezium CDC와 Saga 보상 트랜잭션으로 해결할 수 있다.",
    "Circuit Breaker, Jitter Backoff, Idempotency-Key와 OpenTelemetry TraceID·Error Budget을 하나의 시스템으로 엮을 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/cs-slides/stage-4/slide-01.jpg",
    alt: "성능, 정합성, 격리, 관측성 4대 축으로 구성된 실전 분산 시스템 아키텍처",
    caption:
      "SLIDE 01 · Performance(Multi-tier Cache) · Consistency(Outbox/Saga) · Isolation(Circuit Breaker) · Observability(MELT)",
  },
  chapters: [
    {
      id: "ch1-multi-tier-cache",
      number: "01",
      title: "성능 기둥 — 다계층 캐싱과 3대 캐시 장애 방어",
      lead: "엣지부터 DB 앞단까지 단계별로 트래픽을 걸러내되, 캐시가 뚫리는 순간 DB가 같이 죽지 않도록 방어막을 세웁니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 2,
          imagePath: "/images/cs-slides/stage-4/slide-02.jpg",
          title: "회복 탄력성을 갖춘 시스템의 4대 기둥",
          caption:
            "Pillar 1 다계층 캐싱(Redis/CDN), Pillar 2 비동기 메시징(Kafka), Pillar 3 장애 격리(Circuit Breaker/Rate Limiter), Pillar 4 관측성 및 SRE(OpenTelemetry/SLO).",
          keyInsight:
            "분산 아키텍처는 이 4가지 기둥이 서로 맞물릴 때 비로소 트래픽 폭증과 부분 장애를 버텨냅니다.",
          detailSlug: "slide-02-four-pillars-resilience",
        },
        {
          type: "slide",
          slideNumber: 3,
          imagePath: "/images/cs-slides/stage-4/slide-03.jpg",
          title: "다계층 캐싱 아키텍처: CDN → Local → Redis → RDBMS",
          caption:
            "100% 인바운드 트래픽을 CDN(<5ms) → 애플리케이션 로컬 캐시(~0.1ms) → Redis 분산 캐시(<1ms) 순으로 필터링해 RDBMS에는 1% 미만 쿼리만 도달하게 만듭니다.",
          keyInsight:
            "로컬 캐시는 네트워크 홉조차 없어 가장 빠르지만, 서버 인스턴스 간 정합성 불일치를 감수할 수 있는 짧은 TTL 데이터에만 써야 합니다.",
          detailSlug: "slide-03-multi-tier-caching",
        },
        {
          type: "slide",
          slideNumber: 4,
          imagePath: "/images/cs-slides/stage-4/slide-04.jpg",
          title: "캐싱 전략 비교: Look-Aside vs Write-Through vs Write-Back",
          caption:
            "읽기 중심 범용 서비스는 Look-Aside, 정합성이 극도로 중요하면 Write-Through, 쓰기 폭주를 배치로 흡수해야 하면 Write-Back(Write-Behind)을 선택합니다.",
          keyInsight:
            "Write-Back은 쓰기 성능이 가장 좋지만 캐시 장애 시 아직 DB에 내리지 않은 데이터가 유실될 위험이 있습니다.",
          detailSlug: "slide-04-caching-strategies",
        },
        {
          type: "slide",
          slideNumber: 5,
          imagePath: "/images/cs-slides/stage-4/slide-05.jpg",
          title: "캐시 보호 전술: Stampede, Penetration, Avalanche 방어",
          caption:
            "Hot Key 만료 시 동시 DB 타격(Stampede)은 PER·Singleflight로, 없는 키 악의적 조회(Penetration)는 Bloom Filter·Null Caching으로, 동시 TTL 만료(Avalanche)는 TTL Jitter로 막습니다.",
          keyInsight:
            "캐시 도입보다 어려운 것은 '캐시가 동시에 비거나 뚫렸을 때 DB를 지키는 일'입니다.",
          detailSlug: "slide-05-cache-protection-tactics",
        },
      ],
      thinkFirst: {
        question:
          "매일 새벽 0시에 전날 랭킹 캐시 10만 개를 `TTL = 86400초`로 일괄 적재했더니, 다음 날 밤 0시 0분마다 DB CPU가 100%를 찍으며 서비스가 10초씩 멈춥니다. 가장 간단한 해결책은?",
        hint: "10만 개의 키가 정확히 같은 초에 만료되는 현상(Cache Avalanche)을 떠올려 보세요.",
        answer:
          "**TTL Jitter(난수 분산 만료)**를 적용해 `86400 + random(-600, +600)`초처럼 만료 시각을 앞뒤로 흩뿌리면 DB 조회 부하가 시간축으로 분산됩니다. 여기에 핵심 핫 키는 만료 전에 백그라운드로 미리 갱신(PER)하면 스파이크가 완전히 사라집니다.",
        backendTakeaway:
          "대량 캐시를 한꺼번에 적재할 때 고정 TTL을 주는 것은 미래의 DDoS를 예약하는 것과 같습니다.",
      },
    },
    {
      id: "ch2-eda-outbox-saga",
      number: "02",
      title: "정합성 기둥 — 비동기 EDA, Outbox + CDC, Saga 패턴",
      lead: "동기 HTTP 체인을 Kafka 이벤트로 끊어내되, DB 커밋과 메시지 발행 사이의 이중 쓰기(Dual-Write) 유실을 막습니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 6,
          imagePath: "/images/cs-slides/stage-4/slide-06.jpg",
          title: "동기 호출의 연쇄 장애 vs 비동기 Pub/Sub 장애 격리",
          caption:
            "Order → Payment → Inventory 동기 HTTP 체인은 Inventory 장애 시 앞단 전체가 멈추지만, Kafka 브로커로 연결하면 소비자가 죽어도 주문 이벤트는 유실 없이 큐에 안전하게 쌓입니다.",
          keyInsight:
            "비동기 이벤트 기반 아키텍처(EDA)는 서비스 간 시간적·공간적 결합을 끊어 장애 전파를 막습니다.",
          detailSlug: "slide-06-sync-cascade-vs-async-eda",
        },
        {
          type: "slide",
          slideNumber: 7,
          imagePath: "/images/cs-slides/stage-4/slide-07.jpg",
          title: "이중 쓰기(Dual-Write) 해법: Transactional Outbox + Debezium CDC",
          caption:
            "DB 저장은 성공했는데 Kafka 발행이 실패하는 불일치를 막기 위해, 같은 로컬 DB 트랜잭션에 Domain Table과 Outbox Table을 함께 커밋하고 Debezium이 Binlog를 읽어 Kafka로 발행합니다.",
          keyInsight:
            "2PC(분산 락) 없이도 로컬 ACID 트랜잭션과 로그 테일링만으로 At-least-once 이벤트 발행을 보장합니다.",
          detailSlug: "slide-07-transactional-outbox-cdc",
        },
        {
          type: "slide",
          slideNumber: 8,
          imagePath: "/images/cs-slides/stage-4/slide-08.jpg",
          title: "분산 트랜잭션 관리: Saga 패턴 (Choreography)",
          caption:
            "재고 차감 단계에서 실패하면 이미 승인된 결제와 주문을 되돌리는 보상 트랜잭션(Compensating Transaction) 이벤트를 역방향으로 발행해 최종 일관성을 맞춥니다.",
          keyInsight:
            "Saga는 중간 상태가 외부에 잠깐 노출될 수 있으므로(예: 결제 완료 후 즉시 취소), 상태 전이 설계와 멱등한 보상 처리가 필수입니다.",
          detailSlug: "slide-08-saga-choreography",
        },
      ],
      thinkFirst: {
        question:
          "Outbox + Debezium CDC 파이프라인은 네트워크 일시 장애 후 재전송할 때 같은 이벤트를 Kafka에 2번 이상 발행할 수 있습니다(At-least-once). 그렇다면 이벤트를 받는 컨슈머(결제/재고)는 어떤 성질을 반드시 가져야 할까요?",
        hint: "같은 `order_id` 이벤트가 두 번 도착해도 재고가 두 번 깎이지 않아야 합니다.",
        answer:
          "컨슈머가 **멱등성(Idempotency)**을 보장해야 합니다. 처리한 `event_id`를 `processed_events` 테이블에 유니크 키로 함께 기록하거나, 상태 전이 조건(`WHERE status = 'PENDING'`)을 걸어 중복 메시지가 와도 안전하게 무시하도록 구현합니다.",
        backendTakeaway:
          "분산 메시징에서 '정확히 한 번(Exactly-once)'을 네트워크에 기대하기보다, **At-least-once 전달 + Idempotent Consumer** 조합이 훨씬 견고합니다.",
      },
    },
    {
      id: "ch3-resilience-idempotency",
      number: "03",
      title: "격리 기둥 — Circuit Breaker, Jitter Backoff, 멱등성",
      lead: "하류 서비스가 이미 뻗었을 때 재시도를 퍼부으면 회복조차 못 하고 함께 죽습니다. 빠르게 끊고 안전하게 다시 붙입니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 9,
          imagePath: "/images/cs-slides/stage-4/slide-09.jpg",
          title: "장애 격리: 서킷 브레이커 상태 머신 (Closed · Open · Half-Open)",
          caption:
            "에러율이 임계치(예: 50%)를 넘으면 OPEN 상태로 전환해 하류 호출 없이 즉시 실패(Fail Fast)를 반환하고, 일정 시간 뒤 HALF-OPEN에서 소수 요청만 흘려 복구 여부를 확인합니다.",
          keyInsight:
            "서킷 브레이커는 우리 서버의 스레드를 보호함과 동시에, 아픈 하류 서버가 숨을 돌리고 복구될 시간을 벌어줍니다.",
          detailSlug: "slide-09-circuit-breaker-fsm",
        },
        {
          type: "slide",
          slideNumber: 10,
          imagePath: "/images/cs-slides/stage-4/slide-10.jpg",
          title: "회복 탄력성: Sliding Window Rate Limiting과 Jitter Backoff",
          caption:
            "고정된 Exponential Backoff만 쓰면 실패했던 수만 클라이언트가 정확히 같은 초(2초, 4초, 8초)에 동시에 재시도해 2차 스파이크(Thundering Herd)를 만듭니다. 여기에 무작위 Jitter를 섞어야 파도가 흩어집니다.",
          keyInsight:
            "Rate Limiter(입구 방어) + Exponential Backoff with Jitter(재시도 분산)는 트래픽 파도를 깎아내는 한 쌍의 장치입니다.",
          detailSlug: "slide-10-rate-limiting-jitter-backoff",
        },
        {
          type: "lab",
          kind: "resilience-circuit",
        },
        {
          type: "slide",
          slideNumber: 11,
          imagePath: "/images/cs-slides/stage-4/slide-11.jpg",
          title: "분산 시스템의 멱등성(Idempotency-Key) 보장 흐름",
          caption:
            "요청 헤더의 `Idempotency-Key`가 캐시/DB에 이미 있으면 로직을 실행하지 않고 저장된 응답을 즉시 반환(Fast Path)하고, 최초 요청일 때만 처리 후 키와 결과를 커밋합니다.",
          keyInsight:
            "결제·송금·주문 API에서 클라이언트의 안전한 재시도를 허용하려면 멱등키가 필수 계약입니다.",
          detailSlug: "slide-11-idempotency-key-flow",
        },
      ],
      thinkFirst: {
        question:
          "주문 서비스가 결제 서비스 호출에 `3회 재시도`를 걸어두었는데, 결제 서비스가 또 내부에서 PG사를 `3회 재시도`한다면 최악의 경우 초기 요청 1건당 PG사에 몇 번의 요청이 날아갈까요?",
        hint: "계층별 재시도 횟수는 덧셈이 아니라 곱셈으로 증폭됩니다(Retry Amplification).",
        answer:
          "`3 × 3 = 9번`의 요청이 날아갑니다(최초 포함 최대 4 × 4 = 16배 증폭). 서비스 홉이 3단계만 되어도 10% 장애가 1,000% 트래픽 폭탄으로 변해 전체 시스템을 무너뜨립니다.",
        backendTakeaway:
          "재시도는 보통 **가장 바깥쪽 엣지/클라이언트 계층 한 곳**에서만 제한적으로 수행하고, 내부 서비스 간에는 짧은 타임아웃과 서킷 브레이커로 즉시 실패를 전파하는 편이 안전합니다.",
      },
    },
    {
      id: "ch4-observability-blueprint",
      number: "04",
      title: "관측성 기둥 — OpenTelemetry MELT, Error Budget, 통합 청사진",
      lead: "추측이 아니라 데이터로 장애 지점을 1분 안에 짚어내고, 에러 예산으로 배포와 안정성의 균형을 숫자로 맞춥니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 12,
          imagePath: "/images/cs-slides/stage-4/slide-12.jpg",
          title: "관측성(Observability): OpenTelemetry와 MELT 통합 파이프라인",
          caption:
            "마이크로서비스 경계를 넘나들 때마다 HTTP/gRPC 헤더로 `TraceID`를 전파(Context Propagation)하고, OpenTelemetry Collector가 Metrics(Prometheus), Logs(ELK/Loki), Traces(Jaeger)를 한곳으로 묶어 내보냅니다.",
          keyInsight:
            "로그에 `TraceID`가 박혀 있어야 수백만 줄의 로그 속에서 특정 실패 요청의 전체 여정만 1초 만에 뽑아낼 수 있습니다.",
          detailSlug: "slide-12-opentelemetry-melt",
        },
        {
          type: "slide",
          slideNumber: 13,
          imagePath: "/images/cs-slides/stage-4/slide-13.jpg",
          title: "SRE 펀더멘털: SLI, SLO, 그리고 Error Budget",
          caption:
            "현재 측정치(SLI 99.9%)와 목표(SLO 99.5%)의 차이에서 허용된 실패 여유분(Error Budget 0.5%)을 계산합니다. 예산이 바닥난 Red Zone에서는 신규 기능 배포를 멈추고 안정화에만 집중합니다.",
          keyInsight:
            "Error Budget은 개발팀(빠른 배포)과 운영팀(안정성)이 싸우지 않고 객관적 숫자로 합의하게 만드는 기준선입니다.",
          detailSlug: "slide-13-sli-slo-error-budget",
        },
        {
          type: "slide",
          slideNumber: 14,
          imagePath: "/images/cs-slides/stage-4/slide-14.jpg",
          title: "통합 아키텍처 청사진: End-to-End 요청 생명주기",
          caption:
            "API Gateway(Rate Limiter) → Redis Look-Aside → Order Service(Outbox DB 커밋) → Debezium CDC → Kafka → Payment Service(Circuit Breaker) 전 구간이 OpenTelemetry Collector로 관측됩니다.",
          keyInsight:
            "개별 패턴을 따로 외우지 말고, 요청 하나가 입구에서 DB·Kafka를 거쳐 관측 파이프라인까지 흐르는 하나의 지도로 묶어 기억하세요.",
          detailSlug: "slide-14-end-to-end-blueprint",
        },
        {
          type: "slide",
          slideNumber: 15,
          imagePath: "/images/cs-slides/stage-4/slide-15.jpg",
          title: "아키텍처 공리 3가지: 실패 전제 · 이벤트 분리 · 전 구간 측정",
          caption:
            "1) Design for Failure(타임아웃·재시도·서킷 브레이커 기본 탑재), 2) Decouple via Events(Outbox+CDC+Kafka), 3) Measure Everything(TraceID·SLO·Error Budget).",
          keyInsight:
            "이 3대 공리를 손에 쥐고 이제 Stage 5(실전 시스템 설계 6대 청사진)로 넘어갑니다.",
          detailSlug: "slide-15-three-axioms",
        },
      ],
      thinkFirst: {
        question:
          "결제 성공률 SLO를 `99.99%`에서 `99.999%`(파이브 나인)로 올리자고 하면, 시스템 비용과 배포 속도는 어떻게 변할까요?",
        hint: "허용 가능한 월간 다운타임이 약 4.3분에서 26초로 줄어든다는 뜻을 생각해 보세요.",
        answer:
          "`99.999%`는 한 달에 26초 이상 장애가 나면 안 된다는 뜻입니다. 이를 맞추려면 멀티 리전 Active-Active 이중화, 자동 페일오버, 엄격한 카나리 검증이 필수라 인프라 비용과 개발·배포 리드타임이 기하급수적으로 뜁니다. 대부분의 비즈니스는 `99.9% ~ 99.95%`로 Error Budget을 확보해 빠른 실험 속도를 유지하는 편이 유리합니다.",
        backendTakeaway:
          "100% 가용성은 존재하지도 않고 비용 효율적이지도 않습니다. 도메인 중요도에 맞는 적정 SLO를 정하는 것이 아키텍트의 역할입니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "s4-1",
      prompt: "Cache Stampede, Cache Penetration, Cache Avalanche의 원인 차이와 각각의 방어 기법을 1:1로 댈 수 있는가?",
      checkHint: "Stampede(핫키 동시 만료→Singleflight/PER), Penetration(없는 키→Bloom Filter/Null Cache), Avalanche(대량 동시 만료→TTL Jitter)",
    },
    {
      id: "s4-2",
      prompt: "Transactional Outbox + Debezium CDC가 왜 2PC 없이도 DB와 Kafka 간 이중 쓰기 문제를 푸는지 설명할 수 있는가?",
      checkHint: "단일 로컬 DB 트랜잭션으로 Domain+Outbox 동시 커밋 후 Binlog 테일링으로 비동기 발행",
    },
    {
      id: "s4-3",
      prompt: "서킷 브레이커의 Closed → Open → Half-Open 전이 조건과, Exponential Backoff에 Jitter를 넣는 이유를 설명할 수 있는가?",
      checkHint: "Open 시 Fail Fast로 하류 보호, Half-Open으로 복구 탐색 / Jitter는 동시 재시도 파동(Thundering Herd) 분산",
    },
    {
      id: "s4-4",
      prompt: "Idempotency-Key가 중복 결제를 어떻게 막는지 Fast Path와 Standard Path로 나눠 설명할 수 있는가?",
      checkHint: "키 존재 시 로직 생략 후 저장 응답 반환, 미존재 시 처리 후 결과와 키를 함께 커밋",
    },
    {
      id: "s4-5",
      prompt: "OpenTelemetry에서 TraceID가 마이크로서비스 간에 어떻게 이어지며 Error Budget이 배포 의사결정에 어떻게 쓰이는지 말할 수 있는가?",
      checkHint: "헤더 Context Propagation으로 MELT 상관 분석 / Error Budget 소진 시 기능 배포 동결 및 안정화 전환",
    },
  ],
};
