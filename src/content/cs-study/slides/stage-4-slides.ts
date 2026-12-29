import type { CsSlideDeepDive } from "../types";

export const STAGE_4_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  {
    slug: "slide-02-four-pillars-resilience",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 2,
    imagePath: "/images/cs-slides/stage-4/slide-02.jpg",
    title: "회복 탄력성을 갖춘 시스템의 4대 기둥",
    subtitle:
      "단일 서버의 성능 최적화를 넘어, 네트워크 지연과 부분 장애가 상수인 분산 환경에서 시스템을 지탱하는 성능·정합성·격리·관측성 4축 설계 원리.",
    readingMinutes: 8,
    coreQuestion:
      "분산 시스템에서 한 노드나 외부 API가 느려졌을 때 왜 서버 전체가 도미노처럼 멈출까? 그리고 4대 기둥(다계층 캐시 · 비동기 메시징 · 장애 격리 · 관측성)이 어떻게 맞물려 연쇄 붕괴를 막을까?",
    conceptCards: [
      {
        label: "PILLAR 01 · PERFORMANCE",
        title: "다계층 캐싱 (CDN · Local · Redis)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "트래픽이 영속 저장소(RDBMS)까지 내려가지 않도록 엣지·메모리·분산 캐시 계층에서 읽기 부하를 흡수합니다.",
        backendImpact:
          "DB 커넥션 풀(보통 수십 개 수준)이 고갈되는 것을 막아 전체 응답 지연(Tail Latency)을 10배 이상 낮춥니다.",
      },
      {
        label: "PILLAR 02 · CONSISTENCY",
        title: "비동기 메시징 (Kafka · Outbox · Saga)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "서비스 간 강결합된 동기 RPC 체인을 이벤트 브로커로 분리하고, 로컬 트랜잭션과 로그 테일링으로 데이터 유실을 막습니다.",
        backendImpact:
          "하류 서비스가 일시 중단돼도 상류 주문 API는 정상 응답을 반환하고, 복구 후 밀린 이벤트를 순차적으로 소화합니다.",
      },
      {
        label: "PILLAR 03 · ISOLATION",
        title: "장애 격리 (Circuit Breaker · Bulkhead · Rate Limit)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "고장 난 의존성에 대한 호출을 즉시 차단(Fail Fast)하고, 스레드 풀과 요청량을 제한해 장애 반경(Blast Radius)을 가둡니다.",
        backendImpact:
          "결제 PG가 30초 타임아웃에 빠져도 상품 조회나 장바구니 워커 스레드가 함께 말라죽지 않도록 보호합니다.",
      },
      {
        label: "PILLAR 04 · OBSERVABILITY",
        title: "관측성 및 SRE (OpenTelemetry · MELT · SLO)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "TraceID 기반 분산 추적, 메트릭, 구조화 로그를 하나로 엮고 에러 예산(Error Budget)으로 안정성과 배포 속도를 조율합니다.",
        backendImpact:
          "수십 개 마이크로서비스 중 병목 구간을 감이 아닌 데이터로 1분 안에 특정하고, 객관적인 배포 동결 기준을 세웁니다.",
      },
    ],
    comparisonTable: {
      title: "4대 기둥별 방어 대상 장애 및 부재 시 증상",
      headers: ["아키텍처 기둥", "핵심 메커니즘", "부재 시 발생하는 전형적 장애"],
      rows: [
        [
          "1. 다계층 캐싱",
          "CDN · Local Heap · Redis Look-Aside",
          "핫키 트래픽 집중 시 DB CPU 100% 및 커넥션 풀 고갈",
        ],
        [
          "2. 비동기 EDA",
          "Kafka · Transactional Outbox · Saga",
          "이중 쓰기 유실, 하류 서비스 점검 시 상류 서비스 동반 중단",
        ],
        [
          "3. 장애 격리",
          "Circuit Breaker · Rate Limiter · Jitter Backoff",
          "타임아웃 대기 스레드 누적 → OOM 및 연쇄 붕괴(Cascading Failure)",
        ],
        [
          "4. 관측성 & SRE",
          "OTel TraceID · Prometheus · Error Budget",
          "장애 원인 파악 지연(MTTR 증가), 잦은 장애에도 무리한 배포 강행",
        ],
      ],
    },
    kernelDeepDive: {
      title: "시스템 런타임 관점: 왜 부분 장애가 전체 서버 다운으로 번지는가",
      lead: "분산 시스템의 연쇄 장애는 추상적 개념이 아니라 OS 소켓 버퍼, 커넥션 풀, 스레드 풀이라는 유한 자원이 고갈되는 물리적 현상입니다.",
      points: [
        {
          title: "1. 리틀의 법칙(Little's Law)과 스레드 풀 고갈",
          detail:
            "동시 점유 스레드 수 `L = λ(초당 요청 수) × W(평균 응답 시간)`입니다. 외부 API 응답 시간 `W`가 50ms에서 5초로 100배 느려지면, 같은 트래픽 `λ`에서도 필요한 스레드가 100배 늘어 톰캣 워커 풀(기본 200개)이 수백 ms 만에 꽉 찹니다.",
        },
        {
          title: "2. TCP 백로그와 커넥션 풀 데드락",
          detail:
            "워커 스레드가 외부 HTTP 응답을 기다리며 블로킹되면, 인바운드 커널 `accept` 큐(`somaxconn`)가 밀리고 헬스체크 요청조차 타임아웃이 납니다. 결국 로드밸런서(ALB/NLB)가 정상 프로세스를 비정상으로 오판해 인스턴스를 퇴출시키면서 남은 노드에 트래픽이 쏠립니다.",
        },
        {
          title: "3. 4대 기둥의 상호 보완적 방어선",
          detail:
            "캐시는 `λ`(DB 도달량)를 줄이고, EDA는 동기 대기 `W`를 제거하며, 서킷 브레이커는 비정상 `W`가 상한선을 넘기 전에 끊어내며, OTel은 어느 구간의 `W`가 튀었는지 즉시 지목합니다.",
        },
      ],
    },
    codeExample: {
      title: "Resilience4j + Spring WebClient로 구현한 방어 계층 통합 골격",
      language: "java",
      code: `@Service
public class OrderFacade {
    private final LocalCache<Long, ProductSnapshot> localCache;
    private final CircuitBreaker paymentCb;
    private final OutboxEventRepository outboxRepo;

    @Transactional
    public OrderResult placeOrder(OrderCommand cmd) {
        // 1. 성능 기둥: 로컬 캐시 -> Redis 순으로 DB 조회 차단
        ProductSnapshot product = localCache.get(cmd.productId());

        // 2. 격리 기둥: 서킷이 열려 있으면 5초 타임아웃을 기다리지 않고 즉시 폴백/거절
        PaymentStatus status = paymentCb.executeSupplier(
            () -> authorizeWithTimeout(cmd, Duration.ofMillis(800))
        );

        // 3. 정합성 기둥: 주문 저장과 이벤트 기록을 단일 로컬 트랜잭션으로 커밋
        Order order = orderRepo.save(Order.create(cmd, product, status));
        outboxRepo.save(OutboxEvent.of("ORDER_CREATED", order));
        return OrderResult.from(order);
    }
}`,
      explanation:
        "단일 요청 흐름 안에서도 캐시(DB 보호), 서킷 브레이커+짧은 타임아웃(스레드 보호), Outbox 저장(정합성 보호)이 각각 다른 장애 모드를 담당합니다.",
    },
    realWorldSystems: {
      title: "대규모 상용 플랫폼의 4대 기둥 조합 사례",
      headers: ["기업 / 플랫폼", "적용 조합", "실제 기대 효과"],
      rows: [
        [
          "Netflix",
          "EVCache(다계층 캐시) + Hystrix/Resilience(격리) + Kafka + Atlas(관측)",
          "추천 엔진 장애 시에도 정적 카탈로그 폴백으로 스트리밍 재생 유지",
        ],
        [
          "배달의민족 / 우아한형제들",
          "Redis 캐시 + Kafka/Outbox + 서킷 브레이커 + Pinpoint/OTel",
          "피크타임 주문 폭주 시 결제/배차 도메인 간 장애 전파 차단",
        ],
        [
          "Stripe",
          "Idempotency Key + Rate Limiter + 분산 트레이싱",
          "네트워크 재시도가 빈번한 결제 API에서 이중 과금 없이 높은 가용성 유지",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "초당 500건(RPS=500)을 처리하는 API 서버의 워커 스레드가 200개입니다. 평소 50ms 걸리던 하류 결제 API가 갑자기 2초로 느려지면 스레드 풀은 몇 초 안에 고갈될까요?",
        hint: "리틀의 법칙 `L = λ × W`를 대입해 동시 필요 스레드 수를 계산해 보세요.",
        answer:
          "정상 상태에서는 `500 × 0.05s = 25개` 스레드만 사용하지만, 응답이 2초로 느려지면 `500 × 2.0s = 1,000개` 스레드가 필요합니다. 워커 스레드가 200개뿐이므로 지연 발생 후 1초도 안 되어 모든 스레드가 하류 응답 대기 상태로 고갈됩니다.",
        backendTakeaway:
          "외부 호출에는 반드시 짧은 타임아웃과 서킷 브레이커를 걸어 `W`의 최댓값을 강제로 묶어두어야 합니다.",
      },
      {
        question:
          "캐시와 Kafka를 모두 도입했는데도, 특정 외부 API 장애 시 우리 서버의 헬스체크(`/actuator/health`)까지 실패하며 쿠버네티스 파드가 재시작되는 이유는 무엇일까요?",
        hint: "동기 호출 경로에 스레드 풀 격리(Bulkhead)나 서킷 브레이커가 빠져 있을 때 어떤 일이 벌어지는지 생각해 보세요.",
        answer:
          "장애 난 외부 API 호출이 공용 톰캣 워커 스레드 풀을 전부 점유해 버리면, 헬스체크나 무관한 API 요청도 큐에서 대기하다 타임아웃에 걸립니다. 의존성별 타임아웃·서킷 브레이커·벌크헤드 격리가 있어야 헬스체크와 핵심 경로가 살아남습니다.",
        backendTakeaway:
          "회복 탄력성은 비동기 메시징만으로 완성되지 않으며, 동기 호출 구간의 자원 격리가 반드시 병행되어야 합니다.",
      },
    ],
    backToChapterId: "ch1-multi-tier-cache",
  },
  {
    slug: "slide-03-multi-tier-caching",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 3,
    imagePath: "/images/cs-slides/stage-4/slide-03.jpg",
    title: "다계층 캐싱 아키텍처: CDN → Local → Redis → RDBMS",
    subtitle:
      "단일 Redis만 믿다가 네트워크 직렬화·대역폭 한계에 부딪히지 않도록, 엣지부터 JVM 힙 메모리까지 단계적으로 트래픽을 깎아내는 4단 필터 설계.",
    readingMinutes: 8,
    coreQuestion:
      "Redis가 이미 초당 수만 건을 처리할 수 있는데 왜 굳이 앞단에 CDN과 애플리케이션 로컬 캐시(Caffeine)를 한 겹씩 더 둘까? 그리고 로컬 캐시를 쓸 때 가장 조심해야 할 함정은 무엇일까?",
    conceptCards: [
      {
        label: "TIER 01 · EDGE",
        title: "CDN (CloudFront / Cloudflare)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "사용자 물리 위치와 가장 가까운 엣지 PoP에서 정적 리소스와 공개 API 응답(`Cache-Control`)을 5ms 이내로 반환합니다.",
        backendImpact:
          "오리진(Origin) 서버로 들어오는 정적·준정적 트래픽의 70~90%를 네트워크 입구에서 차단합니다.",
      },
      {
        label: "TIER 02 · IN-PROCESS",
        title: "Local Cache (Caffeine / Guava)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "애플리케이션 프로세스 내부 Heap 메모리에 저장되어 TCP 왕복과 JSON/Protobuf 역직렬화 비용 자체가 없습니다(~0.1ms).",
        backendImpact:
          "핫 키 요청이 초당 수십만 건 몰려도 Redis 네트워크 대역폭과 CPU(싱글 스레드) 병목을 피할 수 있습니다.",
      },
      {
        label: "TIER 03 · DISTRIBUTED",
        title: "Distributed Cache (Redis Cluster)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "모든 애플리케이션 인스턴스가 공유하는 중앙 인메모리 저장소로, 1ms 미만 지연으로 일관된 캐시 뷰를 제공합니다.",
        backendImpact:
          "세션, 재고 근사치, 사용자별 조회 결과처럼 인스턴스 간 즉시 공유돼야 하는 데이터를 RDBMS 대신 서빙합니다.",
      },
      {
        label: "TIER 04 · PERSISTENT",
        title: "RDBMS (Origin Source of Truth)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "앞의 세 계층에서 모두 미스(Miss)된 1% 미만의 요청과 트랜잭션 쓰기만 처리하는 최종 원본 저장소입니다.",
        backendImpact:
          "디스크 I/O와 B-Tree 락 경합을 최소화해 쓰기 트랜잭션의 안정성과 P99 레이턴시를 지킵니다.",
      },
    ],
    comparisonTable: {
      title: "캐시 계층별 지연 시간 · 정합성 · 비용 비교",
      headers: ["계층", "평균 응답(RTT)", "인스턴스 간 정합성", "적합한 데이터 유형"],
      rows: [
        ["CDN (Edge)", "1 ~ 5 ms", "무효화(Purge) 전파 지연 존재", "이미지, 정적 JS/CSS, 비개인화 메인 배너"],
        ["Local (Heap)", "0.05 ~ 0.1 ms", "인스턴스별 독립(불일치 가능)", "공통 코드, 메타데이터, 극단적 Hot Key(짧은 TTL)"],
        ["Redis (Cluster)", "0.5 ~ 2 ms", "전 서버 단일 공유 뷰 보장", "사용자 프로필, 장바구니, 랭킹, 분산 락"],
        ["RDBMS (Disk/Buffer)", "5 ~ 50+ ms", "ACID 강력한 일관성(SSOT)", "주문·결제 원장, 잔액, 감사 로그"],
      ],
    },
    kernelDeepDive: {
      title: "왜 Redis만으로도 병목이 생기는가: 네트워크 NIC와 직렬화 비용",
      lead: "Redis는 인메모리라 빠르지만, 애플리케이션 입장에서 Redis 조회는 엄연히 커널 소켓 I/O와 바이트 직렬화를 거치는 원격 RPC입니다.",
      points: [
        {
          title: "1. Hot Key에 의한 Redis 싱글 스레드·NIC 포화",
          detail:
            "특정 상품 ID 하나에 초당 20만 요청이 몰리면 Redis Cluster에서 해당 슬롯을 맡은 샤드 1대가 모든 트래픽을 받습니다. 명령은 빨라도 50KB JSON을 20만 번 쏘면 10Gbps NIC 대역폭(약 1.2GB/s)이 곧바로 포화됩니다.",
        },
        {
          title: "2. Local Cache가 CPU와 GC에 미치는 양면성",
          detail:
            "Caffeine 캐시는 네트워크 홉을 없애주지만 객체가 JVM Heap에 머무릅니다. 크기 상한(`maximumSize`)과 `expireAfterWrite`를 제한하지 않으면 Old Generation이 차올라 Full GC(Stop-the-World) 유발 요인이 됩니다.",
        },
        {
          title: "3. Local + Redis 2단 캐시의 무효화(Invalidation) 동기화",
          detail:
            "원본이 수정됐을 때 Redis 키만 지우면 다른 서버 인스턴스의 Local Cache에는 옛날 값이 TTL 동안 남습니다. 따라서 변경 빈도가 낮고 수초 지연을 허용하는 데이터에만 짧은 TTL을 두거나, Redis Pub/Sub으로 로컬 캐시 evict 메시지를 전파해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Caffeine(L1) + Redis(L2) 2계층 조회 및 짧은 TTL 적용 예시",
      language: "java",
      code: `@Service
public class ProductCacheService {
    // L1: 인스턴스 Heap 내 최대 10,000건, 5초 후 만료 (Redis 핫키 트래픽 흡수용)
    private final Cache<Long, ProductDto> l1Cache = Caffeine.newBuilder()
            .maximumSize(10_000)
            .expireAfterWrite(Duration.ofSeconds(5))
            .build();

    private final StringRedisTemplate redis;
    private final ProductRepository db;

    public ProductDto getProduct(Long id) {
        return l1Cache.get(id, key -> {
            String json = redis.opsForValue().get("product:" + key);
            if (json != null) return deserialize(json);

            // L2 미스 시에만 RDBMS 조회 후 L2 적재 (L1은 5초만 유지)
            ProductDto loaded = db.findById(key).map(ProductDto::from).orElseThrow();
            redis.opsForValue().set("product:" + key, serialize(loaded), Duration.ofMinutes(10));
            return loaded;
        });
    }
}`,
      explanation:
        "L1 TTL을 5초처럼 매우 짧게 잡으면 Redis로 향하는 초당 수만 건의 핫키 트래픽을 5초당 1회로 압축하면서도, 데이터 불일치 창을 5초 이내로 제한할 수 있습니다.",
    },
    realWorldSystems: {
      title: "실무 서비스의 다계층 캐시 운영 전략",
      headers: ["서비스 / 도구", "L1 / L2 구성", "운용 포인트"],
      rows: [
        [
          "Discord / 대규모 채팅",
          "로컬 인메모리 + Redis / Cassandra",
          "핫 채널 메타데이터를 서비스 노드 로컬 캐시에 짧게 두어 분산 저장소 부하 절감",
        ],
        [
          "Coupang / 이커머스 상품 상세",
          "CDN + Caffeine(L1) + Redis Cluster(L2)",
          "특가 이벤트 시 1~3초 L1 캐시만으로도 Redis 샤드 편중(Hot Shard) 방어",
        ],
        [
          "Cloudflare + Origin API",
          "Edge `stale-while-revalidate` + Redis",
          "만료 직후에도 백그라운드 재검증 동안 이전 캐시를 즉시 서빙해 오리진 보호",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "서버 20대에 Caffeine Local Cache(TTL 10분)를 적용했는데, 관리자가 상품 가격을 수정하자 어떤 유저에게는 새 가격이 보이고 다른 유저에게는 옛날 가격이 보입니다. 왜 이런 현상이 생기며 어떻게 설계해야 할까요?",
        hint: "Local Cache의 저장 위치(공유 vs 격리)와 무효화 전파 범위를 떠올려 보세요.",
        answer:
          "Local Cache는 각 서버 프로세스의 **격리된 Heap**에 존재하므로, 1번 서버가 가격을 수정하고 자기 로컬 캐시와 Redis를 지워도 2~20번 서버의 로컬 캐시는 TTL 10분이 끝날 때까지 옛 값을 반환합니다. 해결책은 ① 가격처럼 민감한 데이터는 L1에서 빼고 Redis(L2)만 쓰거나, ② L1 TTL을 3~5초로 줄이거나, ③ Redis Pub/Sub(또는 Kafka)으로 모든 노드에 `evict` 이벤트를 브로드캐스트하는 것입니다.",
        backendTakeaway:
          "로컬 캐시는 속도(0.1ms)를 얻는 대신 인스턴스 간 일관성을 포기하는 트레이드오프입니다.",
      },
      {
        question:
          "CDN에 `Cache-Control: public, max-age=60` 헤더가 실수로 로그인 사용자 전용 `/api/me/orders` 응답에 붙어버리면 어떤 보안 사고가 발생할까요?",
        hint: "CDN은 공유 캐시(Shared Cache)라는 점을 기억하세요.",
        answer:
          "CDN 엣지 노드가 첫 번째 요청자의 개인 주문 내역을 캐싱한 뒤, 60초 동안 같은 URL을 요청하는 **다른 모든 사용자에게 타인의 개인정보를 그대로 반환**하는 대형 보안 사고가 발생합니다.",
        backendTakeaway:
          "개인화된 인증 API에는 반드시 `Cache-Control: private, no-store`를 명시하고 CDN 캐시 키 정책을 분리해야 합니다.",
      },
    ],
    backToChapterId: "ch1-multi-tier-cache",
  },
  {
    slug: "slide-04-caching-strategies",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 4,
    imagePath: "/images/cs-slides/stage-4/slide-04.jpg",
    title: "캐싱 전략 비교: Look-Aside vs Write-Through vs Write-Back",
    subtitle:
      "읽기/쓰기 순서와 책임 주체를 누구에게 두느냐에 따라 응답 속도, 정합성, 유실 위험이 극명하게 갈리는 3대 캐시 패턴의 실전 선택 기준.",
    readingMinutes: 8,
    coreQuestion:
      "실무의 90%가 Look-Aside를 쓰는데도 왜 Write-Through와 Write-Back 패턴을 따로 알아야 할까? 쓰기 폭주가 몰리는 좋아요·조회수·게임 스탯에서 Look-Aside를 그대로 쓰면 무슨 문제가 터질까?",
    conceptCards: [
      {
        label: "PATTERN 01 · READ-HEAVY",
        title: "Look-Aside (Cache-Aside / Lazy Loading)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "애플리케이션이 먼저 Redis를 조회하고, Miss가 나면 직접 DB에서 읽어 캐시에 채워 넣는 가장 보편적인 패턴입니다.",
        backendImpact:
          "실제로 읽히는 데이터만 캐시에 올라가 메모리 효율이 높고, Redis가 죽어도 DB로 폴백(Fallback)할 수 있습니다.",
      },
      {
        label: "PATTERN 02 · STRONG SYNC",
        title: "Write-Through (동기 동시 쓰기)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "쓰기 요청이 오면 캐시에 먼저 쓰고 같은 흐름 안에서 DB에도 즉시 반영한 뒤 응답을 반환합니다.",
        backendImpact:
          "캐시와 DB의 정합성이 항상 일치하지만, 매 쓰기마다 두 저장소 RTT를 모두 지불해 쓰기 지연이 증가하고 안 읽힐 데이터도 캐시를 차지합니다.",
      },
      {
        label: "PATTERN 03 · WRITE-HEAVY",
        title: "Write-Back (Write-Behind)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "모든 쓰기를 캐시에만 빠르게 누적하고 즉시 응답한 뒤, 별도 워커가 주기적으로 묶어서(Batch) DB에 비동기 반영합니다.",
        backendImpact:
          "조회수·좋아요·센서 로그처럼 초당 수만 건 쓰기 스파이크를 흡수하지만, flush 전 캐시 노드가 죽으면 데이터가 유실됩니다.",
      },
      {
        label: "CONSISTENCY · PITFALL",
        title: "Look-Aside의 수정 경합 (Stale Data)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "쓰기 시 캐시를 `Update`하지 않고 `Delete(Invalidate)`를 기본으로 하는 이유는 동시 수정 시 순서 역전으로 옛 값이 캐시에 남기 때문입니다.",
        backendImpact:
          "DB 업데이트 후 캐시를 삭제하는 순서가 표준이지만, 읽기 Miss 스레드와 쓰기 스레드가 엇갈릴 때의 극미세 경합까지 고려해야 합니다.",
      },
    ],
    comparisonTable: {
      title: "3대 캐싱 전략 정량·정성 비교",
      headers: ["패턴", "읽기 성능", "쓰기 성능", "데이터 유실 위험", "대표 사용처"],
      rows: [
        [
          "Look-Aside",
          "Cache Hit 시 빠름 (Cold Start 느림)",
          "DB 직접 쓰기 + 캐시 삭제",
          "없음 (DB가 원본)",
          "상품 상세, 게시글, 유저 프로필 (범용 90%)",
        ],
        [
          "Write-Through",
          "항상 빠름 (Warm 상태 유지)",
          "느림 (캐시+DB 2회 동기 I/O)",
          "없음",
          "설정 메타데이터, 인증 토큰/세션 정책",
        ],
        [
          "Write-Back",
          "항상 빠름",
          "매우 빠름 (인메모리 누적 후 배치)",
          "있음 (Flush 전 장애 시 유실)",
          "조회수, 좋아요 카운트, 실시간 랭킹/로그",
        ],
      ],
    },
    kernelDeepDive: {
      title: "왜 수정 시 Cache Update 대신 Cache Delete(무효화)를 택하는가",
      lead: "Look-Aside에서 데이터를 수정할 때 'DB 바꾸고 캐시도 새 값으로 덮어쓰면 더 빠르지 않나?'라고 생각하기 쉽지만, 분산 동시성에서는 치명적 함정이 있습니다.",
      points: [
        {
          title: "1. Write-Write Race Condition으로 인한 영구 Stale 데이터",
          detail:
            "요청 A(값=10)가 DB를 10으로 쓰고 잠시 멈춘 사이, 요청 B(값=20)가 DB를 20으로 쓰고 캐시도 20으로 덮었습니다. 이후 깨어난 A가 캐시를 10으로 덮어쓰면 DB는 20인데 캐시는 TTL 만료 전까지 계속 10으로 남습니다. 반면 `DEL`을 쓰면 이런 역전 덮어쓰기가 줄어듭니다.",
        },
        {
          title: "2. Write-Back의 배치 병합(Write Coalescing) 원리",
          detail:
            "OS 페이지 캐시의 Dirty Page와 리눅스 `pdflush` 데몬이 바로 Write-Back입니다. 같은 게시글 조회수가 1초 동안 5,000번 증가해도 Redis `INCR` 5,000번은 메모리에만 찍고, 10초마다 `UPDATE post SET view_count = view_count + 5000` 단 1회 쿼리로 병합해 디스크 쓰기 증폭을 극적으로 줄입니다.",
        },
        {
          title: "3. Write-Back 유실 완화를 위한 AOF & 이중 버퍼",
          detail:
            "Write-Back을 쓸 때는 Redis AOF(`appendfsync everysec`)로 최대 유실 창을 1초로 줄이거나, `RENAME` 명령으로 키를 원자적으로 스왑해 배치 워커가 처리 중일 때도 새 쓰기가 섞이지 않게 격리합니다.",
        },
      ],
    },
    codeExample: {
      title: "Write-Back(조회수 배치 병합) vs Look-Aside(수정 시 삭제) 패턴",
      language: "java",
      code: `@Service
public class ViewCountWriteBackService {
    private final StringRedisTemplate redis;
    private final PostRepository postRepo;

    // 1. 쓰기 경로: DB 락 경합 없이 Redis Hash에만 O(1) 누적 후 즉시 응답
    public void increaseView(Long postId) {
        redis.opsForHash().increment("post:views:dirty", postId.toString(), 1L);
    }

    // 2. 배치 워커(10초 주기): RENAME으로 안전하게 스냅샷을 떼어내 DB 일괄 반영
    @Scheduled(fixedDelay = 10_000)
    public void flushToDatabase() {
        String processingKey = "post:views:flushing:" + System.currentTimeMillis();
        try {
            redis.rename("post:views:dirty", processingKey); // 원자적 스왑
        } catch (Exception noDirtyKeys) {
            return;
        }
        Map<Object, Object> counts = redis.opsForHash().entries(processingKey);
        postRepo.bulkAddViewCounts(counts); // 배치 UPDATE 1회로 병합
        redis.delete(processingKey);
    }
}`,
      explanation:
        "인기 게시글 1건에 동시에 수천 명이 접속해 `UPDATE posts SET views = views + 1`을 날리면 InnoDB 행 락(Row Lock) 대기로 DB가 멈춥니다. Redis에 누적 후 `RENAME`으로 원자적 스냅샷을 떠 배치 반영하면 쓰기 경합이 완전히 사라집니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처에서의 캐시 패턴 매핑",
      headers: ["시스템 / 도메인", "선택 패턴", "선택 이유"],
      rows: [
        [
          "Linux OS Page Cache",
          "Write-Back (Dirty Page Flush)",
          "디스크 랜덤 I/O를 메모리에 모아 순차 배치 쓰기로 변환",
        ],
        [
          "YouTube / 대형 커뮤니티 조회수",
          "Write-Back (Redis/Kafka 배치 집계)",
          "정확한 실시간 1원 단위 일치보다 쓰기 처리량(Throughput)이 훨씬 중요",
        ],
        [
          "AWS DAX (DynamoDB Accelerator)",
          "Write-Through 옵션 제공",
          "쓰기 시 DAX와 DynamoDB에 함께 반영해 읽기 일관성 창 최소화",
        ],
        [
          "일반 Spring Boot + Redis 서비스",
          "Look-Aside + 수정 시 `DEL`",
          "필요한 핫 데이터만 캐싱하고 장애 시 DB 폴백이 가장 단순·안전",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 금액이나 포인트 잔액처럼 1원도 틀리거나 유실되면 안 되는 도메인에 Write-Back 캐시를 쓰면 왜 안 될까요?",
        hint: "Write-Back이 빠른 이유(비동기 지연 반영)가 곧 어떤 위험을 만드는지 생각해 보세요.",
        answer:
          "Write-Back은 캐시에만 쓰고 DB에 아직 내려쓰지 않은 구간(Dirty Window)이 필연적으로 존재합니다. 그 사이 Redis 노드가 크래시되거나 네트워크 단절이 발생하면 영속화되지 않은 결제·잔액 변경분이 그대로 유실됩니다. 금전 원장은 반드시 DB ACID 트랜잭션을 SSOT로 두고 Look-Aside나 Read-only 캐시만 써야 합니다.",
        backendTakeaway:
          "Write-Back은 약간의 유실을 감수해도 되는 통계·카운터·로그 계열에만 제한적으로 사용합니다.",
      },
      {
        question:
          "Look-Aside 패턴에서 게시글 수정 API를 구현할 때 '캐시 삭제 → DB 업데이트' 순서와 'DB 업데이트 → 캐시 삭제' 순서 중 어느 쪽이 더 안전할까요?",
        hint: "두 요청(읽기 스레드와 쓰기 스레드)이 동시에 엇갈릴 때 캐시에 옛 값이 들어갈 확률을 비교해 보세요.",
        answer:
          "'DB 업데이트(커밋) → 캐시 삭제' 순서가 훨씬 안전합니다. '캐시 삭제 → DB 업데이트' 순으로 하면, 캐시가 지워진 직후 아직 DB 커밋 전에 들어온 읽기 요청이 **옛날 DB 값을 읽어 캐시에 다시 박아넣는** 현상이 높은 빈도로 발생합니다.",
        backendTakeaway:
          "DB 트랜잭션이 완전히 커밋된 이후(`@TransactionalEventListener(phase = AFTER_COMMIT)`)에 캐시를 삭제해야 Stale 캐시 재적재를 막을 수 있습니다.",
      },
    ],
    backToChapterId: "ch1-multi-tier-cache",
  },
  {
    slug: "slide-05-cache-protection-tactics",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 5,
    imagePath: "/images/cs-slides/stage-4/slide-05.jpg",
    title: "캐시 보호 전술: Stampede, Penetration, Avalanche 방어",
    subtitle:
      "캐시가 평상시에 빠른 건 당연하다. 진짜 실력은 핫키가 만료되는 0.1초, 존재하지 않는 키 폭격, 대량 TTL 동시 만료 순간에 DB가 죽지 않게 막는 데서 갈린다.",
    readingMinutes: 9,
    coreQuestion:
      "Redis 히트율이 평소 99%였던 서비스가 왜 이벤트 시작 정각이나 특정 캐시 만료 시점에 갑자기 DB CPU 100% 장애를 겪을까? 3대 캐시 장애 패턴의 정확한 차이와 대응 전술은 무엇일까?",
    conceptCards: [
      {
        label: "FAILURE 01 · HOT KEY",
        title: "Cache Stampede (Thundering Herd)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "초당 수만 번 조회되던 단일 핫키가 만료되는 순간, 수천 개 스레드가 동시에 Cache Miss를 내고 DB에 똑같은 무거운 쿼리를 동시에 날리는 현상입니다.",
        backendImpact:
          "Singleflight(또는 분산 락)로 대표 1개 스레드만 DB를 조회하게 하거나, PER(확률적 조기 갱신)로 만료 전에 미리 채웁니다.",
      },
      {
        label: "FAILURE 02 · NON-EXISTENT KEY",
        title: "Cache Penetration (캐시 관통)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "DB에도 없고 캐시에도 없는 키(예: 음수 ID `product/-999` 공격)가 반복 요청되면 매번 캐시를 통과해 DB를 직접 타격합니다.",
        backendImpact:
          "Null 값 자체를 짧은 TTL로 캐싱(Null Caching)하거나, 입구에서 Bloom Filter로 존재 불가능한 키를 O(1)에 걸러냅니다.",
      },
      {
        label: "FAILURE 03 · MASS EXPIRY",
        title: "Cache Avalanche (캐시 눈사태)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "대량의 캐시 키를 같은 시각에 동일한 고정 TTL로 적재해 한꺼번에 만료되거나, Redis 노드 자체가 다운돼 전체 트래픽이 DB로 쏟아집니다.",
        backendImpact:
          "TTL에 난수(Jitter)를 섞어 만료 시점을 분산하고, Redis 장애 시에는 Circuit Breaker와 로컬 백업 캐시로 DB를 보호합니다.",
      },
      {
        label: "DEFENSE · ALGORITHM",
        title: "PER (Probabilistic Early Expiration)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "키가 완전히 만료되기 직전 구간에서, 남은 TTL이 짧을수록 높은 확률로 요청 중 단 하나가 백그라운드 갱신을 트리거하는 수학적 기법입니다.",
        backendImpact:
          "분산 락 경합이나 대기 시간 없이도 핫키가 아예 만료되는 순간 자체를 없애 무중단 캐시 갱신을 달성합니다.",
      },
    ],
    comparisonTable: {
      title: "3대 캐시 장애 패턴 원인 vs 실전 방어 전술 매트릭스",
      headers: ["장애 유형", "발생 트리거", "DB 타격 양상", "핵심 방어 기법"],
      rows: [
        [
          "Cache Stampede",
          "초고트래픽 Hot Key 1개의 만료",
          "동일 쿼리 수천 개가 동시에 DB 돌진",
          "Singleflight / 분산 뮤텍스 / PER 조기 갱신",
        ],
        [
          "Cache Penetration",
          "존재하지 않는 키에 대한 대량 요청",
          "캐시 히트가 0%라 매 요청이 DB 직행",
          "Null Object Caching(짧은 TTL) / Bloom Filter",
        ],
        [
          "Cache Avalanche",
          "수만 개 키의 동시 TTL 만료 또는 Redis 다운",
          "전 도메인 쿼리가 DB로 쇄도",
          "TTL Jitter 분산 / 다중화(Sentinel·Cluster) / 서킷 브레이커",
        ],
      ],
    },
    kernelDeepDive: {
      title: "Singleflight · Bloom Filter · PER 내부 동작 원리",
      lead: "세 기법 모두 '불필요한 중복 DB I/O를 메모리 레벨의 경량 자료구조나 단일 실행 코디네이션으로 깎아낸다'는 공통 철학을 갖습니다.",
      points: [
        {
          title: "1. Singleflight (In-flight 요청 합치기)",
          detail:
            "동일한 키 `product:101`에 대해 500개 고루틴/스레드가 동시에 Cache Miss를 만나면, 첫 번째 스레드만 `Map<Key, CompletableFuture>`에 진행 중 표식을 넣고 DB를 조회합니다. 나머지 499개 스레드는 DB를 치지 않고 그 `Future` 결과를 공유해 받아 갑니다(프로세스 내 500→1 감소).",
        },
        {
          title: "2. Bloom Filter의 비트 배열과 False Positive 특성",
          detail:
            "해시 함수 `k`개를 써서 1억 개 상품 ID의 존재 여부를 수십 MB 비트 배열에 압축 저장합니다. '없다(0)'는 판정은 100% 확실하므로 가짜 ID 공격을 DB 앞에서 100% 차단합니다(드물게 있는 것처럼 통과하는 False Positive는 뒤의 Null Cache가 막습니다).",
        },
        {
          title: "3. PER(XFetch) 수식의 직관",
          detail:
            "`currentTime - delta * beta * ln(rand()) >= expiry` 조건으로 판단합니다. 여기서 `delta`는 DB 재계산에 걸린 시간입니다. 즉 DB 쿼리가 무거울수록(`delta` 큼), 그리고 만료가 임박할수록 일찍 갱신될 확률이 높아져 만료 시점 공백을 메웁니다.",
        },
      ],
    },
    codeExample: {
      title: "Go `singleflight` + TTL Jitter + Null Caching 조합 구현",
      language: "go",
      code: `func (s *ProductService) GetProduct(ctx context.Context, id string) (*Product, error) {
    key := "product:" + id
    if cached, err := s.redis.Get(ctx, key).Result(); err == nil {
        if cached == "__NULL__" {
            return nil, ErrNotFound // Penetration 방어: 없는 키도 30초간 캐시에서 즉시 차단
        }
        return decodeProduct(cached), nil
    }

    // Stampede 방어: 동일 프로세스 내 동시 Miss 요청을 단 1번의 DB 조회로 병합
    val, err, _ := s.sfGroup.Do(key, func() (any, error) {
        p, dbErr := s.repo.FindByID(ctx, id)
        if errors.Is(dbErr, ErrNotFound) {
            s.redis.Set(ctx, key, "__NULL__", 30*time.Second)
            return nil, ErrNotFound
        }
        if dbErr != nil {
            return nil, dbErr
        }
        // Avalanche 방어: 기본 10분 TTL에 0~120초 난수 Jitter 추가
        ttl := 10*time.Minute + time.Duration(rand.IntN(120))*time.Second
        s.redis.Set(ctx, key, encodeProduct(p), ttl)
        return p, nil
    })
    if err != nil {
        return nil, err
    }
    return val.(*Product), nil
}`,
      explanation:
        "한 함수 안에 Stampede(`singleflight`), Penetration(`__NULL__` 캐싱), Avalanche(`rand` TTL Jitter) 3대 방어선을 모두 깔끔하게 결합한 실전 패턴입니다.",
    },
    realWorldSystems: {
      title: "대용량 트래픽 서비스의 캐시 방어 적용 사례",
      headers: ["시스템 / 라이브러리", "적용 기법", "비고"],
      rows: [
        [
          "Go `golang.org/x/sync/singleflight`",
          "프로세스 내 동시 중복 키 조회 병합",
          "CDN 오리진 쉴드, API 게이트웨이 캐시 필러의 표준 라이브러리",
        ],
        [
          "Varnish / Cloudflare Origin Shield",
          "Request Coalescing (Collapsed Forwarding)",
          "동일 URL 캐시 미스 수천 건 중 1건만 오리진 서버로 통과시킴",
        ],
        [
          "Redis Stack (RedisBloom)",
          "`BF.EXISTS` 커맨드 기반 필터링",
          "수억 건 회원/상품 ID 존재 여부를 수 MB RAM으로 고속 사전 필터링",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "존재하지 않는 상품 ID를 계속 요청하는 Cache Penetration 공격을 막기 위해 Null Caching을 적용했습니다. 그런데 공격자가 매번 완전히 새로운 랜덤 ID(`-1`, `-2`, `-3`, ...)를 무한히 바꿔가며 보낸다면 어떤 문제가 생길까요?",
        hint: "Null 값들이 Redis 메모리에 계속 쌓이면 어떤 일이 벌어질지 생각해 보세요.",
        answer:
          "서로 다른 가짜 키가 수백만 개 생성되어 Redis 메모리가 가득 차고, 진짜 중요한 정상 핫키가 LRU/LFU 정책으로 쫓겨나는(Eviction) 2차 장애가 발생합니다. 이 때문에 랜덤 키 폭격에는 **짧은 Null TTL(30초)**과 함께 메모리를 고정 크기만 쓰는 **Bloom Filter**를 앞단에 두어야 합니다.",
        backendTakeaway:
          "Null Caching은 같은 없는 키 반복 조회에 강하고, Bloom Filter는 매번 바뀌는 랜덤 없는 키 공격에 강합니다.",
      },
      {
        question:
          "Singleflight를 적용했는데도 서버 인스턴스가 50대라면 핫키 만료 시 최대 50개의 요청은 여전히 DB로 들어갑니다. 50개조차 허용할 수 없는 초고비용 쿼리라면 어떻게 줄일 수 있을까요?",
        hint: "프로세스 단위가 아니라 클러스터 단위로 갱신 주체를 줄이거나, 만료 전에 미리 갱신하는 방법을 떠올려 보세요.",
        answer:
          "① Redis `SET NX` 분산 락으로 전체 50대 중 1대만 DB를 갱신하고 나머지는 잠깐 대기 후 캐시를 읽게 하거나, ② 백그라운드 워커/PER로 만료 전에 미리 갱신(Refresh-Ahead)하면 DB 쿼리를 정확히 1회로 묶을 수 있습니다.",
        backendTakeaway:
          "대부분은 인스턴스 수만큼(예: 10~50회) 허용하는 Singleflight로 충분하지만, 초무거운 집계 쿼리는 분산 락 또는 백그라운드 프리워밍을 씁니다.",
      },
    ],
    backToChapterId: "ch1-multi-tier-cache",
  },
  {
    slug: "slide-06-sync-cascade-vs-async-eda",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 6,
    imagePath: "/images/cs-slides/stage-4/slide-06.jpg",
    title: "동기 호출의 연쇄 장애 vs 비동기 Pub/Sub 장애 격리",
    subtitle:
      "주문 → 결제 → 재고 → 알림이 동기 HTTP로 직렬 연결된 순간 가용성은 곱셈으로 추락한다. Kafka 브로커가 시간적·공간적 결합을 어떻게 끊어내는지 비교한다.",
    readingMinutes: 8,
    coreQuestion:
      "각 마이크로서비스의 가용성이 99.9%로 꽤 높은데도 왜 동기 호출 체인이 4단계만 이어지면 전체 체감 장애가 급증할까? 그리고 비동기 Pub/Sub으로 바꾸면 개발자가 대신 감당해야 하는 복잡성은 무엇일까?",
    conceptCards: [
      {
        label: "COUPLING 01 · TEMPORAL",
        title: "시간적 결합 (Temporal Coupling)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "동기 HTTP 호출은 호출자와 피호출자가 같은 순간에 동시에 살아 있어야만 성공하며, 하류가 느려지면 상류 스레드도 함께 멈춥니다.",
        backendImpact:
          "재고 서비스가 배포 중 10초만 버벅거려도 주문 API 전체가 504 Gateway Timeout을 뱉습니다.",
      },
      {
        label: "COUPLING 02 · SPATIAL",
        title: "공간적·도메인 결합 (Spatial Coupling)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "주문 서비스가 결제·재고·알림·포인트 서비스의 엔드포인트와 스펙을 직접 알고 일일이 호출해야 하는 구조입니다.",
        backendImpact:
          "신규 후처리 기능(예: CRM 적립)이 추가될 때마다 핵심 주문 서비스 코드를 매번 수정·재배포해야 합니다.",
      },
      {
        label: "EDA · BROKER",
        title: "비동기 이벤트 브로커 (Kafka Pub/Sub)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "주문 서비스는 `OrderCreated` 사실만 Kafka 토픽에 디스크 영속화하고 즉시 반환하며, 구독자(Consumer)들은 각자 속도로 읽어갑니다.",
        backendImpact:
          "알림이나 포인트 서버가 30분 동안 죽어 있어도 주문은 계속 받아지고, 복구 후 Consumer Offset부터 밀린 이벤트를 이어 처리합니다.",
      },
      {
        label: "TRADE-OFF · BACKPRESSURE",
        title: "버퍼링과 역압(Backpressure) 흡수",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "프로모션 순간 주문이 초당 1만 건 폭증해도 Kafka 파티션이 디스크 큐 역할을 해 하류 DB가 감당할 수 있는 속도로 평탄화(Load Leveling)합니다.",
        backendImpact:
          "단, 즉시 결과를 알아야 하는 동기 검증(예: 결제 승인)까지 무리하게 비동기로 빼면 UX가 나빠지므로 경계 구분이 필수입니다.",
      },
    ],
    comparisonTable: {
      title: "동기 Orchestration 체인 vs 비동기 EDA 아키텍처 비교",
      headers: ["비교 기준", "동기 HTTP/gRPC 체인", "비동기 EDA (Kafka Pub/Sub)"],
      rows: [
        ["합성 가용성 (4서비스 각 99.9%)", "0.999⁴ = 99.6% (월 ~2.9시간 장애)", "핵심 주문 경로만 살아있으면 99.9% 유지"],
        ["응답 지연 (Latency)", "모든 하류 단계 지연의 합 + Tail Latency 증폭", "핵심 처리 + 브로커 적재 시간으로 단축"],
        ["트래픽 스파이크 대응", "하류 DB/API 용량 초과 시 즉시 전체 에러", "브로커 디스크에 버퍼링 후 일정 속도로 소비"],
        ["신규 기능 확장성", "상류 서비스 코드에 API 호출 추가 필요", "새 Consumer Group만 붙이면 상류 수정 불필요"],
        ["디버깅 / 일관성 난이도", "단일 콜스택이라 추적 쉬움", "최종 일관성(Eventual Consistency) · 분산 추적 필수"],
      ],
    },
    kernelDeepDive: {
      title: "Kafka가 10만 TPS 트래픽 파도를 버티는 커널 수준 비밀",
      lead: "일반 DB 큐나 인메모리 브로커와 달리 Kafka가 충격 흡수 버퍼로 신뢰받는 이유는 OS 페이지 캐시와 순차 디스크 I/O를 극한으로 쓰기 때문입니다.",
      points: [
        {
          title: "1. 순차 쓰기(Sequential Append-Only)와 페이지 캐시",
          detail:
            "Kafka는 메시지를 B-Tree 인덱스 없이 세그먼트 파일 끝에 순차 Append만 합니다. OS 커널의 Page Cache에 먼저 기록하고 비동기 디스크 플러시를 타기 때문에, 랜덤 I/O 위주 RDBMS보다 쓰기 처리량이 수십 배 높습니다.",
        },
        {
          title: "2. Zero-Copy (`sendfile` 시스템 콜)",
          detail:
            "컨슈머가 이벤트를 읽어갈 때 디스크 → 커널 페이지 캐시 → 유저 공간(JVM) → 소켓 버퍼로 4번 복사하지 않고, `sendfile()`을 통해 커널 페이지 캐시에서 NIC 소켓 버퍼로 직접 DMA 전송해 CPU와 메모리 대역폭을 아낍니다.",
        },
        {
          title: "3. Consumer Group Offset 기반 시간 여행",
          detail:
            "일반 큐(RabbitMQ 기본)는 소비(ACK)하면 메시지가 지워지지만, Kafka는 보존 기간(`retention.ms`) 동안 로그를 지우지 않고 Offset만 전진시킵니다. 덕분에 버그가 난 컨슈머를 고친 뒤 Offset을 되감아 재처리(Replay)할 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "동기 체인을 끊고 Kafka 이벤트로 후처리를 분리한 주문 컨트롤러",
      language: "typescript",
      code: `// [Before] 동기 체인: 4개 중 1개만 느려져도 주문 전체 실패
// await paymentApi.pay(); await inventoryApi.deduct(); await pointApi.earn(); await pushApi.send();

// [After] 핵심 경계(결제) 이후 비동기 후처리 분리
async function createOrder(req: OrderRequest) {
  const order = await orderRepo.savePending(req);
  await paymentClient.authorizeSync(order); // 즉각 피드백이 꼭 필요한 동기 경계만 유지

  // 재고 확정, 포인트 적립, 푸시 알림은 Kafka 토픽으로 분리 (각 Consumer Group이 독립 소비)
  await kafkaProducer.send({
    topic: "order.paid.v1",
    messages: [{
      key: order.id, // 동일 주문은 같은 파티션으로 보내 순서 보장
      value: JSON.stringify({ eventId: uuid(), orderId: order.id, items: order.items }),
    }],
  });

  return { orderId: order.id, status: "PAID" };
}`,
      explanation:
        "무조건 모든 것을 비동기로 바꾸는 것이 아니라, 사용자에게 즉시 성공/실패를 알려야 하는 동기 경계(결제 승인)와 지연 허용 가능한 후처리(알림·적립·정산)를 칼같이 나누는 것이 실전 설계입니다.",
    },
    realWorldSystems: {
      title: "EDA 전환으로 대규모 장애를 격리한 아키텍처 사례",
      headers: ["서비스 유형", "동기 유지 구간", "비동기 EDA 분리 구간"],
      rows: [
        [
          "이커머스 주문/결제",
          "재고 가점유 + PG 결제 승인",
          "포인트 적립, 알림톡 발송, 정산 원장, 검색 색인 갱신",
        ],
        [
          "모빌리티 배차/운행",
          "호출 접수 및 위치 핑 수신",
          "요금 정산, 영수증 발행, 운전 습관 분석 파이프라인",
        ],
        [
          "금융 송금/이체",
          "출금 계좌 잔액 검증 및 락",
          "타행 이체 후속 알림, FDS 이상 거래 학습 데이터 적재",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제, 재고, 포인트, 알림 4개 마이크로서비스가 모두 각각 99.9% 가용성(한 달 약 43분 다운)을 가집니다. 주문 API가 이 4개를 동기 HTTP로 순서대로 호출한다면 주문 API의 이론상 합성 가용성은 얼마로 떨어질까요?",
        hint: "직렬 연결된 시스템의 전체 가용성은 각 컴포넌트 가용성의 곱입니다.",
        answer:
          "`0.999 × 0.999 × 0.999 × 0.999 ≈ 0.996` (**99.6%**)으로 떨어집니다. 한 달 허용 다운타임이 43분에서 약 2.9시간으로 4배 늘어납니다. 반면 포인트와 알림을 Kafka 비동기로 분리하면 주문 API는 2개 서비스만 의존해 가용성이 훨씬 높아집니다.",
        backendTakeaway:
          "동기 호출 체인이 길어질수록 가용성은 지수적으로 하락하고 꼬리 지연(P99)은 급증합니다.",
      },
      {
        question:
          "비동기 EDA로 전환한 뒤, '주문 완료 페이지로 넘어갔는데 내 포인트 내역에 아직 적립금이 안 보인다'는 문의가 들어옵니다. 이 현상을 무엇이라 부르며 UX로 어떻게 풀어야 할까요?",
        hint: "분산 시스템에서 모든 노드가 즉시 같은 상태를 보지 않고 짧은 시차를 두고 수렴하는 특성입니다.",
        answer:
          "**최종 일관성(Eventual Consistency)** 지연 현상입니다. 이를 보완하려면 UI에 '적립 예정 포인트'로 낙관적 안내를 띄우거나, 중요 후처리 완료 시 SSE/WebSocket으로 화면을 갱신해 주어야 합니다.",
        backendTakeaway:
          "비동기를 택하면 기술적 결합도는 낮아지지만, 사용자에게는 '처리 중' 상태를 자연스럽게 노출하는 제품 설계가 함께 따라와야 합니다.",
      },
    ],
    backToChapterId: "ch2-eda-outbox-saga",
  },
  {
    slug: "slide-07-transactional-outbox-cdc",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 7,
    imagePath: "/images/cs-slides/stage-4/slide-07.jpg",
    title: "이중 쓰기(Dual-Write) 해법: Transactional Outbox + Debezium CDC",
    subtitle:
      "서로 다른 두 저장소(DB와 Kafka)를 2PC 없이 원자적으로 묶는 유일한 실전 해법. Outbox 테이블과 DB Binlog 테일링의 동작 메커니즘을 해부한다.",
    readingMinutes: 10,
    coreQuestion:
      "`db.save(order)` 직후 `kafka.send(event)`를 호출하는 코드는 왜 프로덕션에서 반드시 데이터 불일치를 일으킬까? 그리고 Outbox + CDC는 2PC(분산 트랜잭션) 없이도 어떻게 이 문제를 해결할까?",
    conceptCards: [
      {
        label: "PROBLEM · DUAL-WRITE",
        title: "이중 쓰기 (Dual-Write) 불일치",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "DB와 Kafka는 서로 다른 네트워크 너머의 독립 프로세스라 하나의 트랜잭션으로 묶을 수 없어 한쪽만 성공하고 다른 쪽이 실패하는 틈이 생깁니다.",
        backendImpact:
          "주문은 DB에 커밋됐는데 Kafka 발행 시 네트워크가 끊기면, 결제/배송 서비스가 영원히 주문을 모르는 유령 주문이 발생합니다.",
      },
      {
        label: "SOLUTION · LOCAL ACID",
        title: "Transactional Outbox 테이블",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "메시지를 Kafka로 바로 보내지 않고, 비즈니스 테이블(`orders`)과 같은 DB 내부의 `outbox_events` 테이블에 동일 로컬 트랜잭션으로 INSERT합니다.",
        backendImpact:
          "단일 RDBMS의 ACID 원자성 덕분에 주문과 이벤트는 반드시 함께 커밋되거나 함께 롤백(All-or-Nothing)됩니다.",
      },
      {
        label: "RELAY · CDC",
        title: "Debezium CDC (Log Tailing)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "주기적 `SELECT` 폴링 대신 MySQL Binlog 또는 PostgreSQL WAL을 실시간으로 읽어 `outbox_events` INSERT를 감지하고 Kafka로 발행합니다.",
        backendImpact:
          "DB에 불필요한 폴링 쿼리 부하를 주지 않으면서 밀리초(ms) 단위로 이벤트를 발행합니다.",
      },
      {
        label: "GUARANTEE · CONSUMER",
        title: "At-least-once + 멱등 컨슈머",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Debezium이 Kafka에 쏜 뒤 오프셋을 커밋하기 전에 재시작하면 같은 이벤트가 한 번 더 발행될 수 있으므로 컨슈머의 중복 제거가 필수입니다.",
        backendImpact:
          "컨슈머가 `processed_events(event_id PK)` 체크를 통해 중복 메시지를 안전하게 무시해야 완전체가 됩니다.",
      },
    ],
    comparisonTable: {
      title: "이중 쓰기 해결 접근법 3가지 비교",
      headers: ["방식", "원자성 보장", "DB 부하 / 성능", "실무 적합성"],
      rows: [
        [
          "단순 코드 (`AFTER_COMMIT` 발행)",
          "불완전 (커밋 후 브로커 장애/파드 종료 시 유실)",
          "가장 낮음",
          "유실돼도 무방한 통계·로그성 이벤트만 가능",
        ],
        [
          "2PC (XA 분산 트랜잭션)",
          "강력함",
          "최악 (분산 락 대기, 브로커-DB 가용성 동반 저하)",
          "현대 MSA/클라우드 환경에서는 사실상 미사용",
        ],
        [
          "Outbox + Polling Relay",
          "완벽함 (로컬 ACID)",
          "높음 (초당 수백 회 `SELECT ... FOR UPDATE SKIP LOCKED`)",
          "중소 규모 트래픽에서 인프라 추가 없이 빠르게 도입",
        ],
        [
          "Outbox + Debezium CDC",
          "완벽함 (로컬 ACID)",
          "매우 낮음 (순차 트랜잭션 로그만 테일링)",
          "대규모 고신뢰 EDA(주문·결제·정산)의 사실상 표준",
        ],
      ],
    },
    kernelDeepDive: {
      title: "Debezium은 왜 Polling보다 빠르고 DB에 부담을 안 줄까",
      lead: "RDBMS는 이미 모든 변경 사항을 복구와 복제(Replication)를 위해 트랜잭션 로그(WAL/Binlog)에 순차 기록하고 있습니다. CDC는 이 기존 부산물을 재활용합니다.",
      points: [
        {
          title: "1. MySQL Replication Protocol 위장 접속",
          detail:
            "Debezium MySQL 커넥터는 일반 JDBC `SELECT` 쿼리를 날리는 대신 MySQL의 Replica(Slave) 서버인 척 연결해 Binlog 스트림을 푸시받습니다. 따라서 DB 쿼리 파서, 옵티마이저, InnoDB 버퍼 풀 락을 전혀 건드리지 않습니다.",
        },
        {
          title: "2. Outbox Event Router SMT (Single Message Transform)",
          detail:
            "DB에 INSERT된 raw Binlog row 포맷을 그대로 내보내지 않고, Debezium의 `Outbox Event Router`가 `aggregate_type`을 Kafka 토픽명으로, `aggregate_id`를 파티션 키로, `payload`를 메시지 본문으로 깔끔하게 변환해 발행합니다.",
        },
        {
          title: "3. Outbox 테이블 비대화 방지 (Append & Delete / Partitioning)",
          detail:
            "Outbox 테이블에 레코드가 수억 건 쌓이면 INSERT 성능이 느려집니다. CDC가 로그를 읽고 난 뒤엔 더 이상 행이 필요 없으므로, 같은 트랜잭션 직후 삭제하거나(`DELETE`도 Binlog에 남지만 SMT로 무시) 일별 테이블 파티션 `DROP`으로 0초 만에 정리합니다.",
        },
      ],
    },
    codeExample: {
      title: "Outbox 테이블 DDL 및 동일 트랜잭션 INSERT SQL",
      language: "sql",
      code: `-- Outbox 테이블: 도메인 테이블과 같은 DB에 위치
CREATE TABLE outbox_events (
    id             BINARY(16) PRIMARY KEY,     -- UUIDv7 (Kafka 헤더 event_id로 전달)
    aggregate_type VARCHAR(64) NOT NULL,       -- 예: 'Order' -> 토픽 라우팅 기준
    aggregate_id   VARCHAR(64) NOT NULL,       -- 예: 'ord_9912' -> Kafka 파티션 키
    event_type     VARCHAR(64) NOT NULL,       -- 예: 'OrderPaid'
    payload        JSON        NOT NULL,
    created_at     DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
);

-- 주문 저장과 Outbox 이벤트 기록을 단일 로컬 ACID 트랜잭션으로 묶음
BEGIN;

UPDATE orders
   SET status = 'PAID', paid_at = NOW(6)
 WHERE id = 'ord_9912' AND status = 'PENDING';

INSERT INTO outbox_events (id, aggregate_type, aggregate_id, event_type, payload)
VALUES (
    UUID_TO_BIN(UUID()),
    'Order',
    'ord_9912',
    'OrderPaid',
    JSON_OBJECT('orderId', 'ord_9912', 'amount', 49000, 'userId', 1024)
);

COMMIT; -- 커밋되는 순간 MySQL Binlog에 두 작업이 원자적으로 기록됨`,
      explanation:
        "애플리케이션 코드에는 Kafka Producer 의존성조차 없습니다. DB가 커밋에 성공하면 Binlog에 `outbox_events` INSERT가 반드시 남고, Debezium이 이를 읽어 Kafka `outbox.event.Order` 토픽으로 발행합니다.",
    },
    realWorldSystems: {
      title: "Transactional Outbox + CDC 실전 도입 사례",
      headers: ["아키텍처 / 기업", "구현 스택", "핵심 이점"],
      rows: [
        [
          "Debezium Outbox Pattern",
          "PostgreSQL WAL + Kafka Connect + Outbox SMT",
          "비즈니스 테이블 스키마 변경이 외부 이벤트 계약을 깨지 않도록 격리",
        ],
        [
          "국내 핀테크 / 커머스 정산",
          "MySQL Binlog + Debezium + Kafka",
          "결제 원장 기록과 정산 이벤트 발행 간 0% 유실(Zero-Loss) 달성",
        ],
        [
          "Uber / Shopify 대규모 이벤트 파이프라인",
          "DB Log Tailing + 파티션 기반 Outbox",
          "트래픽 피크 시 Kafka 브로커 순단에도 DB 저장 후 지연 발행으로 복구",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Spring의 `@TransactionalEventListener(phase = AFTER_COMMIT)`를 써서 DB 커밋 직후에 Kafka로 이벤트를 보내면 Outbox 테이블 없이도 안전하지 않을까요?",
        hint: "DB `COMMIT`이 성공한 직후, Kafka `send()`가 실행되기 전 1밀리초 사이에 발생할 수 있는 장애를 떠올려 보세요.",
        answer:
          "완전하지 않습니다. DB `COMMIT`은 이미 끝났는데 ① 그 순간 컨테이너가 OOM/SIGKILL로 죽거나, ② Kafka 브로커가 일시 네트워크 단절 상태면 이벤트는 영원히 사라지고 DB 데이터만 남습니다. '함께 성공하거나 함께 롤백'하려면 반드시 같은 DB 트랜잭션 안에 Outbox 레코드를 써야 합니다.",
        backendTakeaway:
          "`AFTER_COMMIT`은 트랜잭션 롤백 시 발행 방지용일 뿐, 커밋 후 브로커 발행 성공을 보장하지는 못합니다.",
      },
      {
        question:
          "Outbox 테이블에 Kafka로 보낼 때 `aggregate_id`(예: `order_id`)를 Kafka 메시지 Key로 지정하는 이유는 무엇일까요?",
        hint: "동일 주문에서 `OrderCreated` → `OrderPaid` → `OrderCancelled` 이벤트가 연달아 발생할 때를 생각해 보세요.",
        answer:
          "Kafka는 **같은 파티션 안에서만 메시지 순서(Ordering)**를 보장합니다. `order_id`를 메시지 Key로 주면 동일 주문의 모든 이벤트가 항상 같은 파티션으로 들어가므로, 결제 완료보다 주문 취소가 먼저 소비되는 순서 역전 버그를 막을 수 있습니다.",
        backendTakeaway:
          "분산 메시징에서 순서 보장이 필요한 엔티티 ID를 항상 Kafka Partition Key로 매핑하세요.",
      },
    ],
    backToChapterId: "ch2-eda-outbox-saga",
  },
  {
    slug: "slide-08-saga-choreography",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 8,
    imagePath: "/images/cs-slides/stage-4/slide-08.jpg",
    title: "분산 트랜잭션 관리: Saga 패턴 (Choreography)",
    subtitle:
      "마이크로서비스마다 DB가 물리적으로 분리된 환경에서 2PC 없이도 최종 일관성을 맞추는 상태 전이와 보상 트랜잭션(Compensating Transaction) 설계.",
    readingMinutes: 9,
    coreQuestion:
      "결제는 성공했는데 재고 차감 단계에서 품절로 실패했다면, 이미 커밋된 타 서비스의 결제 DB를 어떻게 되돌려야 할까? 그리고 보상 트랜잭션마저 실패하거나 중복 실행되면 어떻게 될까?",
    conceptCards: [
      {
        label: "SAGA · CORE",
        title: "로컬 트랜잭션 체인과 최종 일관성",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "전역 분산 락(ACID의 I 격리성)을 포기하는 대신, 각 서비스가 자기 DB에서 로컬 트랜잭션을 커밋하고 다음 단계 이벤트를 발행합니다.",
        backendImpact:
          "긴 트랜잭션 락 대기가 없어 처리량이 높지만, 중간 상태(예: `PAYMENT_PENDING`)가 외부 조회에 잠시 보일 수 있습니다.",
      },
      {
        label: "STYLE 01 · CHOREOGRAPHY",
        title: "코레오그래피 (Choreography · 이벤트 연쇄)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "중앙 지휘자 없이 각 서비스가 이벤트를 구독하고 자기 할 일을 한 뒤 다음 결과 이벤트를 발행하는 탈중앙 방식입니다.",
        backendImpact:
          "참여 서비스가 2~4개일 때 결합도가 낮고 단순하지만, 단계가 늘어나면 전체 흐름 파악과 순환 의존성 관리가 어려워집니다.",
      },
      {
        label: "ROLLBACK · COMPENSATE",
        title: "보상 트랜잭션 (Compensating Transaction)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "이미 커밋된 작업을 DB ROLLBACK으로 없었던 일로 돌릴 수 없으므로, 의미적으로 반대되는 새 트랜잭션(예: 결제 취소/환불)을 실행합니다.",
        backendImpact:
          "보상 작업 역시 네트워크 실패·중복 수신에 대비해 반드시 **멱등성(Idempotency)과 재시도(Retry/DLQ)**를 갖춰야 합니다.",
      },
      {
        label: "SAFETY · SEMANTIC LOCK",
        title: "의미적 락(Semantic Lock)과 피벗 트랜잭션",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "Saga 진행 중인 레코드에 `PENDING` 상태를 표시해(Semantic Lock) 다른 트랜잭션이 함부로 수정하지 못하게 막고, 성공/실패 분기점(Pivot)을 명확히 둡니다.",
        backendImpact:
          "격리성(Isolation) 부재로 생기는 Dirty Read/Lost Update 이상 현상을 비즈니스 상태 머신으로 방어합니다.",
      },
    ],
    comparisonTable: {
      title: "Saga Choreography vs Saga Orchestration 비교",
      headers: ["비교 항목", "Choreography (이벤트 연쇄)", "Orchestration (중앙 오케스트레이터)"],
      rows: [
        ["흐름 제어 주체", "각 서비스가 이벤트를 보고 자율 반응", "중앙 Saga Orchestrator가 명령(Command) 지시"],
        ["서비스 간 결합도", "낮음 (상대 서비스 존재를 모름)", "오케스트레이터가 전체 단계와 참여자를 앎"],
        ["단일 장애점(SPOF)", "없음 (브로커만 공유)", "오케스트레이터가 복잡해질 위험(비즈니스 로직 비대화 주의)"],
        ["복잡한 워크플로우 가시성", "낮음 (로그/트레이스 합쳐야 파악)", "높음 (오케스트레이터 코드 한 곳에 흐름 집약)"],
        ["적합한 규모", "단순한 2~4단계 후속 처리", "조건 분기·병렬 보상·타임아웃이 많은 복잡한 주문/결제"],
      ],
    },
    kernelDeepDive: {
      title: "Saga의 치명적 함정: 격리성(ACID의 I) 부재와 역전 현상 대응",
      lead: "Saga는 ACD(원자성·일관성·지속성)는 최종적으로 맞추지만 I(격리성)는 보장하지 않으므로, 동시성 이상 현상을 설계로 막아야 합니다.",
      points: [
        {
          title: "1. Backward Recovery와 Forward Recovery",
          detail:
            "피벗 트랜잭션(예: 결제 확정) 이전 단계에서 실패하면 이전 작업을 역순으로 취소하는 Backward Recovery(보상)를 돌립니다. 반대로 피벗 이후 단계(예: 알림 발송 실패)는 되돌리지 않고 성공할 때까지 재시도하는 Forward Recovery로 처리합니다.",
        },
        {
          title: "2. 멱등한 보상 트랜잭션과 Out-of-Order 방어",
          detail:
            "재고가 먼저 실패해서 `PaymentRefunded` 보상이 날아갔는데 네트워크 지연으로 뒤늦게 도착한 `OrderCreated`가 결제를 다시 승인하면 안 됩니다. 따라서 상태 테이블에서 이미 `CANCELLED` 상태면 늦게 온 진행 이벤트를 무시하는 상태 머신 가드가 필수입니다.",
        },
        {
          title: "3. Semantic Lock을 통한 Dirty Write 방지",
          detail:
            "주문 생성 직후 `status = 'CREATING'`(Semantic Lock) 상태로 저장해 두고, 사용자가 그 0.5초 사이에 주문 취소 버튼을 누르면 '처리 중이니 잠시 후 시도하세요'로 막거나 취소 요청을 대기시킵니다. 재고와 결제 완료 이벤트가 모두 모여야 `CONFIRMED`로 락을 풉니다.",
        },
      ],
    },
    codeExample: {
      title: "Choreography 기반 결제 서비스의 정방향 처리 및 보상(환불) 핸들러",
      language: "java",
      code: `@Service
public class PaymentSagaHandler {
    private final PaymentRepository paymentRepo;
    private final OutboxEventRepository outboxRepo;

    @KafkaListener(topics = "order.created")
    @Transactional
    public void handleOrderCreated(OrderCreatedEvent ev) {
        if (paymentRepo.existsByOrderId(ev.orderId())) return; // 멱등성 가드
        Payment payment = pgClient.approve(ev.orderId(), ev.amount());
        paymentRepo.save(payment);
        outboxRepo.save(OutboxEvent.of("PaymentApproved", ev.orderId()));
    }

    // 재고 차감 실패 시 역방향으로 발행된 이벤트를 받아 보상 트랜잭션(환불) 수행
    @KafkaListener(topics = "inventory.failed")
    @Transactional
    public void handleInventoryFailed(InventoryFailedEvent ev) {
        Payment payment = paymentRepo.findByOrderIdForUpdate(ev.orderId());
        if (payment == null || payment.isRefunded()) return; // 이미 환불됐거나 미결제면 무시

        pgClient.cancel(payment.getPgTxId());
        payment.markRefunded("OUT_OF_STOCK");
        outboxRepo.save(OutboxEvent.of("PaymentRefunded", ev.orderId()));
    }
}`,
      explanation:
        "정방향(`OrderCreated` → `PaymentApproved`)과 역방향 보상(`InventoryFailed` → `PaymentRefunded`) 모두 중복 메시지 수신에 안전하도록 DB 상태 체크와 락을 먼저 겁니다.",
    },
    realWorldSystems: {
      title: "대규모 분산 환경의 Saga 적용 방식",
      headers: ["플랫폼 / 프레임워크", "구현 스타일", "특징"],
      rows: [
        [
          "Netflix Conductor / Temporal",
          "Orchestration 엔진",
          "장기 실행 워크플로우 상태 영속화, 타임아웃·재시도·보상 흐름 시각화",
        ],
        [
          "Axon / Eventuate Tram Saga",
          "Choreography & Orchestration 하이브리드",
          "Outbox 테이블과 결합해 이벤트 유실 없는 분산 상태 전이 지원",
        ],
        [
          "이커머스 주문-재고-포인트",
          "선 재고 점유(Orchestration) + 후 적립(Choreography)",
          "실패율 높은 핵심 단계는 중앙 제어, 부가 도메인은 이벤트 연쇄로 분리",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Saga 패턴에서는 보상 트랜잭션(예: 포인트 회수, 결제 취소)이 네트워크 오류로 실패했을 때 절대로 포기하고 롤백하면 안 됩니다. 그 이유는 무엇이며 실무에서는 어떻게 해결하나요?",
        hint: "보상 자체가 또 실패해 버리면 앞선 서비스들과 상태가 영원히 어긋난 채 남게 됩니다.",
        answer:
          "보상 트랜잭션을 포기하면 '재고는 복구됐는데 결제는 취소되지 않은' 불일치 상태가 영구 고착됩니다. 따라서 보상 트랜잭션은 **성공할 때까지 지수 백오프로 재시도**하고, 그래도 실패하면 **DLQ(Dead Letter Queue)**에 넣어 알림을 울리고 운영자가 수동·배치 재처리하도록 설계해야 합니다.",
        backendTakeaway:
          "Saga의 보상 트랜잭션은 반드시 멱등해야 하며, 실패 시 DLQ + 관제 알림으로 끝까지 완수(At-least-once)해야 합니다.",
      },
      {
        question:
          "단순 2단계(주문 → 알림)에서 출발한 Choreography Saga가 어느새 8개 서비스가 얽히며 'A 이벤트가 B를 부르고 B가 다시 A를 수정하는' 스파게티가 됐습니다. 어떤 구조로 리팩토링해야 할까요?",
        hint: "이벤트 흐름을 한곳에서 명시적으로 지휘하는 패턴을 떠올려 보세요.",
        answer:
          "복잡한 핵심 업무 흐름은 **Orchestration 패턴(중앙 Saga Orchestrator)**으로 전환해 상태 전이와 보상 순서를 한 클래스/엔진(Temporal 등)에 명시적으로 모으고, 알림·로그 같은 부수 효과만 Choreography로 남겨두는 것이 좋습니다.",
        backendTakeaway:
          "Choreography는 단순함에 강하고, Orchestration은 복잡도와 보상 순서 제어에 강합니다.",
      },
    ],
    backToChapterId: "ch2-eda-outbox-saga",
  },
  {
    slug: "slide-09-circuit-breaker-fsm",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 9,
    imagePath: "/images/cs-slides/stage-4/slide-09.jpg",
    title: "장애 격리: 서킷 브레이커 상태 머신 (Closed · Open · Half-Open)",
    subtitle:
      "이미 죽은 하류 서버에 타임아웃 5초를 매번 기다려주는 것은 친절이 아니라 동반 자살이다. 전기 차단기처럼 전류를 끊고, 숨을 돌리게 한 뒤 조심스럽게 재연결하는 상태 머신.",
    readingMinutes: 8,
    coreQuestion:
      "타임아웃(Timeout)을 이미 1초로 짧게 걸어두었는데 왜 굳이 서킷 브레이커까지 따로 두어야 할까? 그리고 OPEN 상태에서 HALF-OPEN으로 넘어갈 때 왜 모든 트래픽을 한꺼번에 열지 않고 소수만 흘려보낼까?",
    conceptCards: [
      {
        label: "STATE 01 · NORMAL",
        title: "CLOSED (닫힘 · 정상 통전)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "정상적으로 하류 서비스를 호출하며, 최근 N건(Count-based) 또는 최근 T초(Time-based) 슬라이딩 윈도우의 실패율과 느린 호출 비율을 감시합니다.",
        backendImpact:
          "실패율(예: >= 50%)이나 느린 호출 비율(예: > 2초 응답 80%)이 임계치를 넘으면 즉시 OPEN으로 전환합니다.",
      },
      {
        label: "STATE 02 · FAIL FAST",
        title: "OPEN (열림 · 즉시 차단)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "하류 서비스로 네트워크 요청을 아예 보내지 않고 1ms 만에 `CallNotPermittedException` 또는 Fallback(캐시/기본값)을 즉시 반환합니다.",
        backendImpact:
          "우리 서버 스레드가 1초 타임아웃조차 낭비하지 않게 보호하고, 과부하로 쓰러진 하류 서버가 재기할 시간을 벌어줍니다.",
      },
      {
        label: "STATE 03 · PROBE",
        title: "HALF-OPEN (반열림 · 복구 탐색)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "OPEN 대기 시간(`waitDurationInOpenState`, 예: 30초)이 지나면 전이되며, 허용된 소수 요청(예: 5건)만 시험 삼아 하류로 통과시킵니다.",
        backendImpact:
          "시험 요청들이 성공하면 완전히 CLOSED로 복구하고, 다시 실패하면 곧바로 OPEN으로 되돌려 2차 장애 충격을 막습니다.",
      },
      {
        label: "TRIGGER · SLOW CALL",
        title: "에러율뿐 아니라 Slow Call 비율 감시",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "하류 서버가 500 에러를 안 내고 10초씩 응답을 질질 끄는 '좀비 지연(Gray Failure)' 상태가 실제로는 가장 위험합니다.",
        backendImpact:
          "Resilience4j에서 `slowCallRateThreshold`와 `slowCallDurationThreshold`를 함께 설정해야 좀비 지연 시에도 서킷이 열립니다.",
      },
    ],
    comparisonTable: {
      title: "서킷 브레이커 상태 전이 및 동작 요약",
      headers: ["현재 상태", "요청 처리 방식", "전이 조건", "기대 효과"],
      rows: [
        [
          "CLOSED",
          "정상 통과 + 결과(성공/실패/지연) 윈도우 기록",
          "실패율 또는 느린 호출 비율 ≥ 임계치 → OPEN",
          "일시적 1~2건 튀는 에러에는 민감하게 반응 안 함",
        ],
        [
          "OPEN",
          "네트워크 호출 없이 0ms Fail Fast / Fallback",
          "대기 타이머(예: 30초) 만료 → HALF-OPEN",
          "스레드 풀 보호 + 하류 서버 부하 제로화(회복 시간 부여)",
        ],
        [
          "HALF-OPEN",
          "시험 요청 `N`건(예: 5건)만 통과, 나머지는 차단",
          "실패율 < 임계치 → CLOSED / 이상 시 → 다시 OPEN",
          "이제 막 살아난 하류 서버에 트래픽이 한꺼번에 쏠리는 것 방지",
        ],
      ],
    },
    kernelDeepDive: {
      title: "왜 Timeout만으로는 부족하고 Circuit Breaker가 필수인가",
      lead: "Timeout은 단일 요청의 대기 상한을 정하지만, 초당 1,000건이 들어오는 서버에서는 1초 타임아웃도 치명적 병목을 만듭니다.",
      points: [
        {
          title: "1. 1초 타임아웃 × 초당 1,000건 = 상시 1,000 스레드 점유",
          detail:
            "하류 서버가 완전히 죽어 매 요청이 1초 타임아웃에 걸린다면, 워커 스레드는 매초 1,000개씩 1초 동안 묶입니다. 서킷 브레이커가 OPEN되면 대기 시간이 `1,000ms → 0.1ms`로 줄어 같은 스레드 풀로도 다른 정상 API를 온전히 서빙할 수 있습니다.",
        },
        {
          title: "2. 최소 호출 수(`minimumNumberOfCalls`)의 역할",
          detail:
            "트래픽이 뜸한 새벽에 첫 번째 요청 딱 1건이 실패했다고 실패율 100%로 서킷이 열리면 과민 반응(False Trip)이 됩니다. 반드시 `minimumNumberOfCalls: 20`처럼 통계적으로 유의미한 표본 수가 찼을 때만 비율을 판정해야 합니다.",
        },
        {
          title: "3. 예외 화이트리스트(`ignoreExceptions`) 구분",
          detail:
            "`400 Bad Request`나 '잔액 부족' 같은 정상 비즈니스 예외를 서킷 실패로 집계하면, 악성 유저가 잘못된 입력만 100번 보내도 결제 서킷이 열려 전 고객 결제가 마비될 수 있습니다. 5xx, `IOException`, `TimeoutException` 같은 인프라 장애만 실패로 카운트해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Resilience4j 서킷 브레이커 프로덕션 권장 설정 (YAML)",
      language: "yaml",
      code: `resilience4j:
  circuitbreaker:
    instances:
      pgPaymentApi:
        slidingWindowType: COUNT_BASED
        slidingWindowSize: 50                 # 최근 50건 호출 기준으로 판정
        minimumNumberOfCalls: 20              # 최소 20건 이상 쌓여야 판단 (새벽 오탐 방지)
        failureRateThreshold: 50              # 50% 이상 실패 시 OPEN
        slowCallDurationThreshold: 2s         # 2초 넘게 걸리면 '느린 호출'로 간주
        slowCallRateThreshold: 70             # 느린 호출이 70% 넘어도 OPEN (좀비 지연 방어)
        waitDurationInOpenState: 30s          # 30초 동안 호출 차단하며 하류 회복 대기
        permittedNumberOfCallsInHalfOpenState: 5  # 복구 탐색 시 5건만 조심스레 통과
        ignoreExceptions:                     # 비즈니스 검증 실패(4xx)는 서킷 실패에서 제외!
          - com.example.payment.InvalidCardException
          - com.example.payment.InsufficientBalanceException`,
      explanation:
        "실패율(`failureRateThreshold`)만 설정하면 타임아웃 5초에 갇힌 좀비 지연을 못 잡는 경우가 많습니다. `slowCall` 기준과 `ignoreExceptions` 분리가 실무 핵심입니다.",
    },
    realWorldSystems: {
      title: "서킷 브레이커와 Fallback 실전 운용 사례",
      headers: ["컴포넌트 / 서비스", "OPEN 시 Fallback 전략", "효과"],
      rows: [
        [
          "이커머스 개인화 추천 영역",
          "L2 Redis 인기 상품 캐시 또는 정적 베스트셀러 반환",
          "추천 ML 서버가 죽어도 메인 홈 화면은 정상 렌더링",
        ],
        [
          "Envoy / Istio Service Mesh",
          "Outlier Detection(L7 프록시 레벨 서킷 브레이킹)",
          "애플리케이션 코드 수정 없이 연속 5xx를 내는 비정상 파드만 풀에서 자동 축출",
        ],
        [
          "PG 결제 게이트웨이 라우터",
          "주 PG사 서킷 OPEN 시 보조 PG사로 자동 우회(Failover)",
          "단일 PG사 장애 중에도 결제 성공률 방어",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 서킷 브레이커 설정에 `ignoreExceptions`를 안 넣고 모든 예외를 실패로 집계했습니다. 블랙프라이데이 날 '쿠폰 유효기간 만료(400)' 에러가 갑자기 많이 발생하면 무슨 사고가 날까요?",
        hint: "서킷 브레이커가 '하류 인프라 장애'와 '사용자 입력 오류'를 구분하지 못할 때 생기는 일을 생각해 보세요.",
        answer:
          "결제/PG 시스템 인프라는 멀쩡한데도 사용자 입력 오류(4xx)가 50%를 넘었다는 이유로 **서킷 브레이커가 OPEN 되어 모든 정상 고객의 결제까지 차단**되는 자가 장애가 발생합니다.",
        backendTakeaway:
          "서킷 브레이커는 인프라·네트워크·5xx 장애에만 반응하도록 예외 분류(`recordExceptions` / `ignoreExceptions`)를 반드시 명시하세요.",
      },
      {
        question:
          "서킷 브레이커가 OPEN에서 바로 CLOSED로 가지 않고 굳이 `HALF-OPEN` 상태를 거치는 이유는 무엇일까요?",
        hint: "방금 막 재시작되어 워밍업도 안 끝난 하류 서버에 초당 수천 건의 트래픽이 한꺼번에 쏟아질 때를 상상해 보세요.",
        answer:
          "30초 만에 막 복구된 하류 서버는 커넥션 풀과 JIT 컴파일·캐시가 아직 차갑습니다(Cold). 이때 모든 트래픽을 한 번에 열면 즉시 다시 쓰러지는 진동(Flapping) 현상이 발생합니다. `HALF-OPEN`에서 소수 요청(예: 5건)만 통과시켜 진짜 정상인지 검증한 뒤 문을 열어야 안전합니다.",
        backendTakeaway:
          "HALF-OPEN은 회복 중인 시스템이 충격 없이 연착륙(Soft Landing)하게 만드는 안전장치입니다.",
      },
    ],
    backToChapterId: "ch3-resilience-idempotency",
  },
  {
    slug: "slide-10-rate-limiting-jitter-backoff",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 10,
    imagePath: "/images/cs-slides/stage-4/slide-10.jpg",
    title: "회복 탄력성: Sliding Window Rate Limiting과 Jitter Backoff",
    subtitle:
      "입구에서는 슬라이딩 윈도우로 경계 스파이크 없이 과도한 요청을 걸러내고, 출구 재시도에서는 무작위 지터(Jitter)로 동시 다발 재시도 파도를 흩뿌린다.",
    readingMinutes: 9,
    coreQuestion:
      "Fixed Window 카운터로 분당 100회를 제한했는데 왜 59초와 01초 사이에 순간 200회가 통과될까? 그리고 실패 후 `2초 → 4초 → 8초` 지수 백오프를 걸었는데도 서버가 복구되자마자 왜 다시 뻗을까?",
    conceptCards: [
      {
        label: "INGRESS · RATE LIMIT",
        title: "Sliding Window Log / Counter",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "고정 윈도우(00~59초) 경계에서 두 배 트래픽이 통과되는 취약점을 막기 위해, 현재 시각 기준 직전 60초를 이동시키며 요청량을 계산합니다.",
        backendImpact:
          "Redis Sorted Set(`ZSET`)과 Lua 스크립트로 원자적 검증·기록을 수행해 어느 1분 구간을 잘라도 임계치를 넘지 않습니다.",
      },
      {
        label: "EGRESS · RETRY TRAP",
        title: "고정 Exponential Backoff의 함정",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "장애 시점(T=0)에 실패한 클라이언트 1만 대가 똑같이 `2s → 4s → 8s` 뒤에 재시도하면, T=2s, T=4s, T=8s마다 1만 대가 동시에 돌진하는 파동이 생깁니다.",
        backendImpact:
          "시간 간격은 늘었지만 클라이언트들이 여전히 동기화(Synchronized)되어 있어 Thundering Herd를 피하지 못합니다.",
      },
      {
        label: "DE-SYNCHRONIZE · JITTER",
        title: "Full Jitter (무작위 대기 분산)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`sleep = random(0, min(cap, base * 2^attempt))` 공식으로 각 클라이언트의 재시도 시점을 시간축에 균일하게 흩뿌립니다.",
        backendImpact:
          "AWS 아키텍처 벤치마크 기준 Full Jitter는 무작위 없는 Backoff 대비 완료 시간을 단축하고 서버 충돌(Contention)을 획기적으로 줄입니다.",
      },
      {
        label: "SAFETY · AMPLIFICATION",
        title: "재시도 증폭(Retry Amplification) 및 예산",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "3계층 마이크로서비스가 각자 3회씩 재시도하면 최초 요청 1건이 최하류 DB에 `4³ = 64번` 요청으로 증폭됩니다.",
        backendImpact:
          "재시도는 최상단 엣지/클라이언트에서만 제한적으로 수행하고, Retry Budget(전체 요청의 10% 이하)을 두어야 합니다.",
      },
    ],
    comparisonTable: {
      title: "Rate Limiting 알고리즘 4종 비교",
      headers: ["알고리즘", "버스트(Burst) 허용", "경계 스파이크 문제", "메모리 / 구현 특징"],
      rows: [
        ["Fixed Window", "높음 (경계 2배 허용)", "있음 (59초+01초 2배 통과)", "단순 `INCR + EXPIRE` (메모리 최소)"],
        ["Sliding Window Log", "없음 (정확한 제한)", "없음", "Redis `ZSET`에 요청 타임스탬프 전부 저장 (메모리 큼)"],
        ["Sliding Window Counter", "낮음 (근사치)", "거의 없음", "이전+현재 윈도우 가중 평균 (정확도와 메모리 균형)"],
        ["Token Bucket", "버킷 크기만큼 순간 허용", "없음", "일정 속도로 토큰 보충 (API Gateway 표준)"],
      ],
    },
    kernelDeepDive: {
      title: "Redis에서 Rate Limiter를 구현할 때 Lua Script가 필수인 이유",
      lead: "Redis에서 `ZREMRANGEBYSCORE` → `ZCARD` → `ZADD`를 클라이언트에서 3번 왕복 호출하면 동시 요청 사이에 Race Condition이 발생합니다.",
      points: [
        {
          title: "1. Redis 단일 스레드 + Lua 원자성(Atomicity)",
          detail:
            "Lua 스크립트 전체는 Redis 이벤트 루프 안에서 중단 없이 한 번에 실행됩니다. 따라서 만료된 로그 삭제, 현재 카운트 확인, 허용 시 새 타임스탬프 추가까지가 완벽한 임계 구역으로 묶여 100명 초과 통과를 원천 봉쇄합니다.",
        },
        {
          title: "2. 3회의 네트워크 RTT를 1회(`EVALSHA`)로 압축",
          detail:
            "스크립트 해시(`EVALSHA`)를 사용하면 수 KB 스크립트를 매번 보내지 않고 40바이트 SHA1 해시만 전송해, 단일 왕복으로 판정 결과와 남은 허용량(`X-RateLimit-Remaining`)까지 받아옵니다.",
        },
        {
          title: "3. `Retry-After` 헤더를 통한 서버 주도 Backoff",
          detail:
            "`429 Too Many Requests`를 응답할 때 서버가 현재 부하 상태에 맞춰 `Retry-After` 헤더(지터 포함)를 함께 내려주면, 클라이언트가 맹목적으로 재시도하며 대역폭을 낭비하는 것을 막을 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "Redis Lua Sliding Window Log + 클라이언트 Full Jitter Backoff",
      language: "lua",
      code: `-- Redis Sliding Window Rate Limiter (원자적 실행)
-- KEYS[1]: rate_limit:user:1024
-- ARGV[1]: 현재 ms, ARGV[2]: 윈도우 크기(60000ms), ARGV[3]: 최대 허용량(100), ARGV[4]: 고유 요청 ID
local key = KEYS[1]
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])

-- 1) 현재 시각 기준 윈도우 바깥의 오래된 기록 제거
redis.call('ZREMRANGEBYSCORE', key, 0, now - window)

-- 2) 직전 60초 내 누적 요청 수 확인
local count = redis.call('ZCARD', key)
if count >= limit then
    return {0, limit - count} -- 거절 (429 Too Many Requests)
end

-- 3) 허용 시 현재 타임스탬프로 기록 후 키 만료시간 갱신
redis.call('ZADD', key, now, ARGV[4])
redis.call('PEXPIRE', key, window)
return {1, limit - count - 1}`,
      explanation:
        "Redis Sorted Set의 Score에 밀리초 타임스탬프를 넣고 Lua로 `ZREMRANGEBYSCORE → ZCARD → ZADD`를 묶으면, 분 경계 트릭 없이 정확한 슬라이딩 윈도우 제한이 됩니다.",
    },
    realWorldSystems: {
      title: "글로벌 플랫폼의 Rate Limiting & Jitter Backoff 표준",
      headers: ["플랫폼 / SDK", "적용 전략", "세부 구현"],
      rows: [
        [
          "AWS SDK (v2/v3)",
          "Full Jitter Backoff + Adaptive Retry",
          "클라이언트 내부 토큰 버킷(Retry Budget)으로 503 시 재시도 폭주 방지",
        ],
        [
          "Stripe API Gateway",
          "Token Bucket + Concurrent Request Limiter",
          "초당 요청 제한 외에 오래 걸리는 요청 동시 점유 수까지 별도 제한",
        ],
        [
          "Kong / Envoy Rate Limit",
          "Sliding Window / Redis Token Bucket",
          "API Gateway 엣지에서 악성 봇·트래픽 급증을 애플리케이션 앞단에서 차단",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "초당 1,000건 제한인 API에 Fixed Window를 썼더니 어떤 2초 구간에 무려 2,000건이 통과돼 DB가 죽었습니다. 정확히 어떤 타이밍에 요청이 들어왔을 때 이런 현상이 생길까요?",
        hint: "00.9초와 01.1초의 윈도우 경계를 생각해 보세요.",
        answer:
          "0.9초(첫 번째 1초 윈도우 끝)에 1,000건이 들어오고, 바로 0.2초 뒤인 1.1초(두 번째 1초 윈도우 시작)에 또 1,000건이 들어오면 각 윈도우는 1,000건 규칙을 지켰지만 **실제 0.2초 동안 2,000건**이 몰립니다. Sliding Window나 Token Bucket을 써야 이 경계 스파이크를 막을 수 있습니다.",
        backendTakeaway:
          "Fixed Window는 구현은 가장 쉽지만 윈도우 경계에서 설정치의 최대 2배 트래픽을 허용합니다.",
      },
      {
        question:
          "재시도(Retry)는 네트워크 순단을 극복하는 좋은 도구지만, 하류 DB가 100% 과부하 상태일 때는 오히려 독이 됩니다. 왜 그럴까요?",
        hint: "클라이언트가 타임아웃 후 재시도할 때 원래 트래픽에 무엇이 더해지는지 생각해 보세요.",
        answer:
          "원래 트래픽 100%에 재시도 트래픽 200~300%가 얹히면서 과부하 상태인 서버를 영원히 회복 불가능한 상태(Metastable Failure)로 밀어 넣습니다. 따라서 과부하 때는 **재시도를 중단(Retry Budget / Circuit Breaker OPEN)**하는 장치가 반드시 함께 있어야 합니다.",
        backendTakeaway:
          "재시도는 '일시적 1% 흔들림'을 넘기는 용도지, '이미 쓰러진 서버'에 쏘는 용도가 아닙니다.",
      },
    ],
    backToChapterId: "ch3-resilience-idempotency",
  },
  {
    slug: "slide-11-idempotency-key-flow",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 11,
    imagePath: "/images/cs-slides/stage-4/slide-11.jpg",
    title: "분산 시스템의 멱등성(Idempotency-Key) 보장 흐름",
    subtitle:
      "클라이언트는 타임아웃으로 응답을 못 받으면 반드시 재시도한다. 10번을 다시 찔러도 결제는 딱 1번만 실행되고, 나머지 9번은 저장된 결과를 그대로 돌려주는 멱등성 아키텍처.",
    readingMinutes: 9,
    coreQuestion:
      "네트워크에서 '서버가 요청을 안 받은 것'과 '서버는 처리를 끝냈는데 응답 패킷만 유실된 것'을 클라이언트는 구분할 수 없다. 그렇다면 결제 API는 중복 과금 없이 안전한 재시도를 어떻게 보장할 수 있을까?",
    conceptCards: [
      {
        label: "PATH 01 · FAST PATH",
        title: "기처리 키 감지 및 캐시 응답 반환",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "요청 헤더 `Idempotency-Key`가 이미 `COMPLETED` 상태로 저장돼 있으면 비즈니스 로직을 건너뛰고 저장된 HTTP 상태코드·바디를 그대로 반환합니다.",
        backendImpact:
          "네트워크 재시도나 사용자의 '결제하기' 더블 클릭에도 PG 승인이나 포인트 차감이 중복 실행되지 않습니다.",
      },
      {
        label: "PATH 02 · IN-FLIGHT",
        title: "동시 도착 경합 (`409 Conflict` / 락)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "첫 번째 요청이 아직 처리 중(`IN_PROGRESS`)일 때 0.05초 만에 똑같은 키로 두 번째 요청이 동시에 들어오면 `UNIQUE KEY` 충돌로 막아냅니다.",
        backendImpact:
          "단순 `SELECT` 후 `INSERT`는 동시 요청 시 뚫리므로, 반드시 DB Unique Constraint나 Redis `SET NX`로 원자적 선점을 해야 합니다.",
      },
      {
        label: "PATH 03 · STANDARD PATH",
        title: "비즈니스 커밋과 멱등 응답 원자적 저장",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "최초 요청일 때만 주문/결제 변경과 `idempotency_keys` 결과 저장을 같은 DB 트랜잭션(또는 락 범위) 안에서 함께 커밋합니다.",
        backendImpact:
          "비즈니스 데이터는 저장됐는데 멱등키 결과 저장이 빠져 다음 재시도에 이중 결제되는 불일치를 차단합니다.",
      },
      {
        label: "GUARD · PAYLOAD HASH",
        title: "요청 파라미터 변조 검증 (Hash Check)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "같은 `Idempotency-Key`를 보내면서 결제 금액이나 상품 ID를 바꿔 보낸 경우 저장된 응답을 주지 않고 `422 Unprocessable Entity` 에러를 반환합니다.",
        backendImpact:
          "클라이언트 버그로 키를 재사용해 1만 원 키로 10만 원 결제가 통과되거나 오인 응답을 받는 사고를 방지합니다.",
      },
    ],
    comparisonTable: {
      title: "멱등성 저장소 구현 방식 비교 (Redis 단독 vs DB Unique + Redis)",
      headers: ["구현 방식", "동시 요청 방어", "원자성 / 영속성", "실무 권장도"],
      rows: [
        [
          "애플리케이션 `if (exists)` 체크",
          "불가 (TOCTOU 경합으로 뚫림)",
          "불안정",
          "금지 (더블 클릭 시 이중 결제 발생)",
        ],
        [
          "Redis `SET NX` 단독",
          "가능 (원자적 선점)",
          "DB 트랜잭션과 분리되어 Rollback 시 불일치 위험",
          "외부 PG 호출 전 중복 진입 차단용 보조 락으로 유용",
        ],
        [
          "DB `idempotency_keys` (Unique PK) + 상태 머신",
          "가능 (PK 충돌로 동시성 100% 차단)",
          "비즈니스 테이블과 동일 ACID 커밋 보장",
          "금융/결제/주문 핵심 API의 표준 권장안",
        ],
      ],
    },
    kernelDeepDive: {
      title: "멱등성 구현에서 시니어 개발자도 자주 놓치는 3가지 엣지 케이스",
      lead: "`Idempotency-Key` 헤더를 받는다고 끝이 아닙니다. 동시 진입, 중간 실패, TTL 만료 시나리오까지 닫혀 있어야 진짜 멱등합니다.",
      points: [
        {
          title: "1. 처리 중(In-Flight) 동시 요청 처리",
          detail:
            "A 요청이 PG사 응답을 1.5초 기다리는 동안 B 요청이 같은 키로 도착하면 아직 결과가 저장되지 않았습니다. 이때 `IN_PROGRESS` 행이 이미 PK로 선점돼 있으므로 B는 비즈니스 로직을 타지 않고 `409 Conflict (Retry later)`를 반환해야 합니다.",
        },
        {
          title: "2. 5xx 실패 시 키를 남길 것인가 지울 것인가",
          detail:
            "일시적 500/504 장애 응답까지 영구 캐싱해 버리면 클라이언트가 같은 키로 재시도해도 계속 에러만 받습니다. 4xx 클라이언트 오류나 2xx 확정 응답은 저장해 재반환하되, 일시적 5xx나 서버 크래시로 미완료된 키는 삭제(또는 만료)해 재시도가 다시 시도될 수 있게 열어야 합니다.",
        },
        {
          title: "3. HTTP 메서드별 기본 멱등성 vs 비멱등 POST",
          detail:
            "HTTP 스펙상 `GET`, `PUT`, `DELETE`는 원래 멱등해야 하지만 `POST /payments`는 리소스를 새로 생성하므로 본질적으로 비멱등합니다. 그래서 클라이언트가 요청 생성 시점(버튼 클릭 전)에 UUIDv4/v7 `Idempotency-Key`를 생성해 재시도 동안 유지하는 것이 핵심입니다.",
        },
      ],
    },
    codeExample: {
      title: "PostgreSQL Unique Constraint 기반 멱등성 처리 흐름",
      language: "sql",
      code: `-- 1. 멱등키 저장 테이블 (키 + 사용자ID 복합 PK로 타인 키 충돌 방지)
CREATE TABLE idempotency_keys (
    idempotency_key VARCHAR(128) NOT NULL,
    user_id         BIGINT       NOT NULL,
    request_hash    CHAR(64)     NOT NULL, -- SHA-256(method + path + body)
    status          VARCHAR(16)  NOT NULL, -- 'IN_PROGRESS' | 'COMPLETED'
    response_code   INT,
    response_body   JSONB,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, idempotency_key)
);

-- 2. 원자적 선점 시도: 이미 존재하면 아무것도 안 하고 기존 행 조회로 분기
INSERT INTO idempotency_keys (idempotency_key, user_id, request_hash, status)
VALUES ('idem-7f8a-9910', 1024, 'e3b0c442...', 'IN_PROGRESS')
ON CONFLICT (user_id, idempotency_key) DO NOTHING;

-- 삽입된 행이 0건이면 기존 행을 SELECT:
--   - request_hash 불일치 -> 422 Error
--   - status = 'IN_PROGRESS' -> 409 Conflict (현재 처리 중)
--   - status = 'COMPLETED' -> 저장된 response_code, response_body 즉시 반환`,
      explanation:
        "`INSERT ... ON CONFLICT DO NOTHING` 한 줄로 동시성 경합(Race Condition)을 DB 엔진 레벨에서 완벽히 직렬화하고, 이후 동일 트랜잭션에서 `COMPLETED`와 응답 JSON을 채워 넣습니다.",
    },
    realWorldSystems: {
      title: "결제 및 클라우드 API의 Idempotency-Key 규약",
      headers: ["서비스 / API", "헤더 및 보존 기간", "동작 특징"],
      rows: [
        [
          "Stripe API",
          "`Idempotency-Key` (24시간 보관)",
          "파라미터 불일치 검증, In-flight 시 409 반환, 첫 응답 그대로 Replay",
        ],
        [
          "토스페이먼츠 / 결제 API",
          "`Idempotency-Key` (최대 15일 등 정책)",
          "동일 키 재요청 시 중복 승인 없이 기존 승인 결과 반환",
        ],
        [
          "AWS EC2 `RunInstances`",
          "`ClientToken` 파라미터",
          "네트워크 재시도 시 VM이 2대 생성되는 과금 사고 방지",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "프론트엔드 개발자가 API를 호출할 때 `axios` 인터셉터 안에서 매 요청(재시도 포함)마다 `Idempotency-Key: uuid()`를 새로 생성해서 넣었습니다. 이 코드의 치명적 버그는 무엇일까요?",
        hint: "재시도(Retry) 요청의 키가 첫 번째 요청의 키와 같아야 할지 달라야 할지 생각해 보세요.",
        answer:
          "재시도할 때마다 새 UUID가 생성되면 서버 입장에서는 매번 완전히 새로운 결제 요청으로 인식하므로 **중복 결제가 그대로 발생**합니다. `Idempotency-Key`는 사용자 행위(예: 결제 화면 진입 또는 버튼 클릭 1회) 단위로 딱 1번 생성되어, 모든 재시도 동안 **동일한 값**으로 유지되어야 합니다.",
        backendTakeaway:
          "멱등키의 수명 주기는 '네트워크 요청 1회'가 아니라 '비즈니스 의도 1건'에 묶여야 합니다.",
      },
      {
        question:
          "단순히 `idempotency_key`만 PK로 잡지 않고 `(user_id, idempotency_key)` 복합 PK로 설계하는 보안상 이유는 무엇일까요?",
        hint: "악의적 사용자가 다른 사용자가 쓴 멱등키를 추측해 보냈을 때를 생각해 보세요.",
        answer:
          "사용자 A가 쓴 키(예: `order-123`)를 사용자 B가 예측해 요청 헤더에 넣었을 때, `user_id`로 스코프를 격리하지 않으면 A의 응답(개인정보·주문내역)이 B에게 유출되거나 B의 요청이 막힐 수 있습니다.",
        backendTakeaway:
          "멱등키 저장소는 항상 테넌트/사용자 ID로 네임스페이스를 격리하세요.",
      },
    ],
    backToChapterId: "ch3-resilience-idempotency",
  },
  {
    slug: "slide-12-opentelemetry-melt",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 12,
    imagePath: "/images/cs-slides/stage-4/slide-12.jpg",
    title: "관측성(Observability): OpenTelemetry와 MELT 통합 파이프라인",
    subtitle:
      "모니터링이 '알려진 고장'을 감시한다면 관측성은 '처음 보는 장애'의 원인을 추적한다. W3C TraceContext 전파와 OpenTelemetry Collector가 MELT를 하나로 엮는 방식.",
    readingMinutes: 8,
    coreQuestion:
      "주문 서버, 결제 서버, Kafka 컨슈머가 서로 다른 컨테이너에서 도는데, 한 유저의 결제 실패 로그만 수백만 줄 속에서 1초 만에 꿰어 보려면 무엇이 전 구간을 관통해야 할까?",
    conceptCards: [
      {
        label: "SIGNAL · M & E",
        title: "Metrics & Events (수치 지표와 사건)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "RPS, 에러율, P99 레이턴시 같은 시계열 수치(Metrics)와 서킷 오픈·배포 같은 상태 변화 사건(Events)으로 이상 징후를 감지합니다.",
        backendImpact:
          "Prometheus/Grafana에서 1차 알람('결제 API P99가 3초로 튀었다')을 즉시 띄우는 탐지기 역할을 합니다.",
      },
      {
        label: "SIGNAL · L & T",
        title: "Logs & Traces (맥락과 분산 경로)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "요청 1건이 거친 모든 서비스·DB·Kafka 구간의 시간축(Span)을 `TraceID`로 연결하고, 모든 JSON 로그에 `trace_id`를 자동 주입합니다.",
        backendImpact:
          "Grafana에서 튄 트레이스 하나를 클릭하면 어느 DB 쿼리나 외부 API에서 2.8초를 썼는지, 그때 남긴 에러 로그가 무엇인지 한 번에 봅니다.",
      },
      {
        label: "STANDARD · PROPAGATION",
        title: "W3C TraceContext (`traceparent` 전파)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "HTTP 헤더나 Kafka 메시지 헤더에 `traceparent: 00-{trace-id}-{span-id}-01`을 실어 서비스 경계를 넘어도 같은 추적 트리 아래로 묶습니다.",
        backendImpact:
          "비동기 Kafka를 건너뛴 뒤에도 상류 API와 하류 컨슈머의 Span이 끊어지지 않고 부모-자식 관계로 이어집니다.",
      },
      {
        label: "PIPELINE · COLLECTOR",
        title: "OpenTelemetry Collector (벤더 중립 허브)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "애플리케이션에서 OTLP 표준으로 보낸 텔레메트리 데이터를 수집·필터링·샘플링(Tail Sampling)한 뒤 Prometheus, Jaeger, Loki 등으로 라우팅합니다.",
        backendImpact:
          "백엔드 코드에 특정 상용 APM 벤더 SDK 종속성을 없애고, 수집 백엔드 교체나 비용 절감(샘플링)을 파이프라인에서 제어합니다.",
      },
    ],
    comparisonTable: {
      title: "MELT 4대 텔레메트리 신호의 역할과 저장 백엔드",
      headers: ["신호", "질문에 답하는 범위", "데이터 특성 / 비용", "대표 오픈소스 백엔드"],
      rows: [
        ["Metrics", "'무언가 지금 느려졌는가?' (What)", "집계된 숫자 시계열 (가장 가볍고 싼 저장)", "Prometheus, Mimir, VictoriaMetrics"],
        ["Events", "'방금 무슨 변화가 있었나?' (When)", "배포, 오토스케일링, 서킷 전이 사건", "Kubernetes Events, Alertmanager"],
        ["Logs", "'정확히 어떤 예외와 파라미터였나?' (Why)", "텍스트/JSON 대량 발생 (저장 비용 높음)", "Grafana Loki, OpenSearch / ELK"],
        ["Traces", "'어느 서비스·구간에서 시간이 깎였나?' (Where)", "요청별 Span 트리 (샘플링 필수)", "Grafana Tempo, Jaeger"],
      ],
    },
    kernelDeepDive: {
      title: "대규모 트래픽에서 Tracing 비용을 잡는 Tail-Based Sampling 원리",
      lead: "초당 5만 건 트래픽을 100% 전부 Trace로 저장하면 스토리지 비용이 애플리케이션 서버 비용보다 더 많이 나옵니다. 그래서 현명한 샘플링이 필수입니다.",
      points: [
        {
          title: "1. Head-Based Sampling의 맹점",
          detail:
            "요청 입구(Head)에서 주사위를 굴려 1%만 트레이싱하면 비용은 1/100로 줄지만, 정작 우리가 꼭 봐야 할 **가끔 터지는 500 에러나 P99 지연 요청의 99%가 버려지는** 치명적 단점이 있습니다.",
        },
        {
          title: "2. Tail-Based Sampling과 OTel Collector 버퍼링",
          detail:
            "OpenTelemetry Collector가 요청이 끝날 때까지(Tail) 잠시 메모리에 Span들을 모아뒀다가, ① 에러(5xx)가 포함됐거나 ② 전체 지연이 1초를 넘은 트레이스는 **100% 보존**하고, 정상·빠른 트레이스만 1% 샘플링해 저장합니다.",
        },
        {
          title: "3. MDC(Mapped Diagnostic Context)와 비동기 컨텍스트 유실 주의",
          detail:
            "스레드 로컬(ThreadLocal) 기반 MDC에 `traceId`를 넣으면 스레드가 바뀔 때(CompletableFuture, WebFlux, Kafka Consumer) 로그의 `traceId`가 빈칸으로 사라집니다. OTel Java Agent나 Micrometer Context Propagation을 써서 비동기 경계마다 컨텍스트를 복사해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "OpenTelemetry Collector Tail Sampling & 파이프라인 설정 (YAML)",
      language: "yaml",
      code: `receivers:
  otlp:
    protocols:
      grpc: { endpoint: "0.0.0.0:4317" }

processors:
  batch:
    timeout: 1s
  tail_sampling:
    decision_wait: 10s
    policies:
      - name: keep-all-errors
        type: status_code
        status_code: { status_codes: [ERROR] }      # 실패 요청 트레이스는 100% 저장
      - name: keep-slow-traces
        type: latency
        latency: { threshold_ms: 1000 }             # 1초 이상 지연 트레이스도 100% 저장
      - name: sample-healthy-traffic
        type: probabilistic
        probabilistic: { sampling_percentage: 2 }   # 정상 빠른 요청은 2%만 샘플링

exporters:
  otlp/tempo: { endpoint: "tempo.monitoring.svc:4317" }
  prometheusremotewrite: { endpoint: "http://prometheus:9090/api/v1/write" }

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [tail_sampling, batch]
      exporters: [otlp/tempo]`,
      explanation:
        "애플리케이션 코드를 전혀 고치지 않고도 Collector 설정만으로 에러와 지연 이상 트레이스는 100% 건지고, 정상 트래픽 저장 비용은 98% 절감하는 전형적인 프로덕션 파이프라인입니다.",
    },
    realWorldSystems: {
      title: "OpenTelemetry 기반 통합 관측성 스택 조합",
      headers: ["스택 조합", "역할 분담", "강점"],
      rows: [
        [
          "Grafana LGTM Stack (Loki · Grafana · Tempo · Mimir)",
          "OTel Collector → 각 백엔드 적재",
          "Grafana UI 한 화면에서 메트릭 스파이크 → Exemplar로 Trace → TraceID로 Log 원클릭 점프",
        ],
        [
          "Datadog / New Relic (OTLP Ingestion)",
          "벤더 중립 OTel Agent/Collector 연동",
          "코드 수정 없이 추후 사내 구축형 LGTM 스택으로 언제든 이관 가능",
        ],
        [
          "Spring Boot 3 + Micrometer Tracing",
          "OTel Bridge + Logback JSON `traceId` 자동 삽입",
          "개발자가 별도 로깅 인자를 안 넘겨도 모든 분산 로그에 `traceId`/`spanId` 부착",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "초당 1만 건을 처리하는 API에서 Head Sampling 1%를 켰더니 관측 비용은 99% 줄었지만, 정작 하루 5번 발생하는 간헐적 500 장애 트레이스를 단 한 건도 못 잡았습니다. 어떻게 해결해야 할까요?",
        hint: "트레이스를 버릴지 말지 결정하는 시점을 요청의 '시작(Head)'에서 '끝(Tail)'으로 옮기는 기법입니다.",
        answer:
          "**Tail-Based Sampling**을 도입해야 합니다. OTel Collector에서 요청 완료까지 Span을 잠시 모은 뒤, 에러 상태 코드나 1초 이상 지연이 발생한 트레이스는 100% 저장하고 정상 응답만 1% 샘플링하도록 정책을 세우면 비용과 장애 포착률을 동시에 만족시킬 수 있습니다.",
        backendTakeaway:
          "Head Sampling은 트래픽 추세 파악엔 충분하지만, 희귀 장애 디버깅에는 Tail Sampling이 필수입니다.",
      },
      {
        question:
          "HTTP API 서버 로그에는 `traceId`가 잘 찍히는데, 그 서버가 발행한 Kafka 메시지를 받는 컨슈머 로그에서는 `traceId`가 새로 생성돼 추적이 끊겼습니다. 원인은 무엇일까요?",
        hint: "HTTP 헤더(`traceparent`)처럼 Kafka 메시지에도 무엇이 실려야 하는지 떠올려 보세요.",
        answer:
          "Kafka Producer/Consumer 계층에서 **W3C TraceContext 전파(Context Propagation)**가 빠졌기 때문입니다. Kafka 레코드의 `Headers`에 `traceparent`를 주입(Inject)하고, Consumer 측에서 이를 추출(Extract)해 현재 Span의 부모로 이어주어야 비동기 경계를 넘어 하나의 Trace로 묶입니다.",
        backendTakeaway:
          "분산 추적은 HTTP뿐 아니라 Kafka, gRPC, 스케줄러/스레드 풀 경계마다 Context Propagation을 확인해야 끊기지 않습니다.",
      },
    ],
    backToChapterId: "ch4-observability-blueprint",
  },
  {
    slug: "slide-13-sli-slo-error-budget",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 13,
    imagePath: "/images/cs-slides/stage-4/slide-13.jpg",
    title: "SRE 펀더멘털: SLI, SLO, 그리고 Error Budget",
    subtitle:
      "단순히 '서버 안 죽게 하세요'라는 모호한 구호 대신, 정량적 지표(SLI)와 목표(SLO), 그리고 허용 실패 여유분(Error Budget)으로 기능 출시와 안정성을 조율하는 SRE 의사결정 프레임워크.",
    readingMinutes: 8,
    coreQuestion:
      "개발팀은 매주 새 기능을 배포하고 싶고 운영팀은 장애가 무서워 배포를 막고 싶어 한다. 두 팀이 감정싸움 없이 '언제 배포를 달리고 언제 배포를 멈춰야 하는지' 합의하는 수학적 기준은 무엇일까?",
    conceptCards: [
      {
        label: "METRIC · SLI",
        title: "SLI (Service Level Indicator · 측정 지표)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "서비스 품질을 나타내는 실제 측정값으로, 보통 `(정상 응답 수 / 전체 유효 요청 수)` 또는 `(300ms 이내 응답 비율)`로 정의합니다.",
        backendImpact:
          "CPU 사용률 같은 인프라 자원 지표가 아니라, 실제 사용자가 겪는 가용성과 레이턴시 기준으로 측정해야 의미가 있습니다.",
      },
      {
        label: "TARGET · SLO",
        title: "SLO (Service Level Objective · 내부 목표)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "특정 기간(예: 28일) 동안 SLI가 달성해야 하는 목표선(예: 가용성 99.9%, P95 < 300ms)입니다. 대외 계약서인 SLA보다 엄격하게 잡습니다.",
        backendImpact:
          "SLA(99.5% 배상 기준)가 깨지기 전에 내부 SLO(99.9%) 경보로 먼저 방어할 수 있는 완충 지대를 만듭니다.",
      },
      {
        label: "GOVERNANCE · BUDGET",
        title: "Error Budget (에러 예산 = 100% - SLO)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "SLO가 99.9%라면 0.1%(월 약 43분 또는 전체 요청 중 0.1% 실패)는 신규 배포·실험·카나리 테스트를 위해 '합법적으로 쓸 수 있는 실패 여유분'입니다.",
        backendImpact:
          "예산이 넉넉한 Green Zone에서는 빠르게 배포하고, 예산이 소진된 Red Zone에서는 자동으로 기능 배포를 동결해 안정화 작업에 투입합니다.",
      },
      {
        label: "ALERT · BURN RATE",
        title: "Burn Rate (소진율 기반 멀티윈도우 알람)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "단순 '에러 5건 발생' 알람은 피로도를 높입니다. 28일 치 에러 예산을 현재 속도로 며칠 만에 다 태울지(Burn Rate)로 알람의 긴급도를 결정합니다.",
        backendImpact:
          "예: 1시간 만에 월 예산을 2% 이상 태우는 급격한 장애(Burn Rate 14.4x)만 새벽 PagerDuty 호출을 울려 알람 피로도를 줄입니다.",
      },
    ],
    comparisonTable: {
      title: "SLI · SLO · SLA · Error Budget 한눈에 구분하기",
      headers: ["용어", "성격", "예시", "위반 시 조치"],
      rows: [
        ["SLI", "실측 비율 (사실)", "지난 28일 결제 성공률 99.92%", "측정 자체이므로 판단의 근거 데이터"],
        ["SLO", "내부 엔지니어링 목표", "결제 성공률 ≥ 99.9%, P99 ≤ 500ms", "달성 실패 시 신규 기능 배포 중단 및 리팩토링"],
        ["SLA", "고객과의 법적·금전적 계약", "월 가용성 ≥ 99.5% 미달 시 크레딧 환불", "법적 분쟁·금전 배상·기업 신뢰 하락"],
        ["Error Budget", "허용된 실패 한도 (1 - SLO)", "월 허용 실패율 0.1% (1,000만 건 중 1만 건)", "잔여 예산에 따라 배포 속도(Velocity) 동적 조절"],
      ],
    },
    kernelDeepDive: {
      title: "왜 100% 가용성을 목표로 삼으면 안 되며, Burn Rate 알람이 왜 우월한가",
      lead: "구글 SRE 북이 제시한 가장 유명한 통찰은 '100%는 거의 모든 서비스에 잘못된 목표'라는 점입니다.",
      points: [
        {
          title: "1. 9가 하나 추가될 때마다 비용은 10배 뛴다",
          detail:
            "99.9%(월 43분 허용)는 단일 리전 멀티 AZ로도 충분히 달성하지만, 99.999%(월 26초 허용)를 맞추려면 멀티 리전 Active-Active 데이터 동기화, 상시 이중화 예비 용량, 무중단 자동 페일오버가 필요해 인프라·개발 비용이 폭증합니다.",
        },
        {
          title: "2. Error Budget이 0%에 가까워지는 것도 비효율이다",
          detail:
            "장애가 한 번도 안 나서 Error Budget을 100% 남겼다면 안정성은 훌륭하지만, 반대로 지나치게 보수적으로 배포를 안 해 시장 경쟁력을 잃었을 수 있습니다. 에러 예산은 아껴 두는 금고가 아니라 혁신에 '투자해 쓰는 예산'입니다.",
        },
        {
          title: "3. Multi-Window Multi-Burn-Rate 알람 (Prometheus Alerting)",
          detail:
            "단일 5분 윈도우 에러율 알람은 순간 흔들림에 거짓 경보를 울립니다. 장기 윈도우(1시간)와 단기 확인 윈도우(5분)를 동시에 검사해 지금도 계속 예산을 빠르게 태우고 있을 때만 알람을 발송해 오탐을 제거합니다.",
        },
      ],
    },
    codeExample: {
      title: "Prometheus Burn Rate 기반 Error Budget 경보 규칙 (YAML)",
      language: "yaml",
      code: `# SLO 99.9% (허용 에러율 = 0.001) 기준 Prometheus Alerting Rule
groups:
  - name: payment-slo-burn-rate
    rules:
      # Page 알람: 1시간 내 월간 에러 예산의 2% 소진 (Burn Rate = 14.4x, 즉 2일이면 전액 소진 속도)
      # 동시에 5분 단기 창에서도 여전히 타오르고 있을 때만 즉시 호출!
      - alert: PaymentErrorBudgetFastBurn
        expr: |
          (
            sum(rate(http_requests_total{service="payment", status=~"5.."}[1h]))
            /
            sum(rate(http_requests_total{service="payment"}[1h]))
          ) > (14.4 * 0.001)
          and
          (
            sum(rate(http_requests_total{service="payment", status=~"5.."}[5m]))
            /
            sum(rate(http_requests_total{service="payment"}[5m]))
          ) > (14.4 * 0.001)
        labels:
          severity: page
        annotations:
          summary: "결제 SLO 99.9% 에러 예산 급격 소진 중 (Burn Rate > 14.4x)"`,
      explanation:
        "단기 창(5m)과 장기 창(1h)에 AND 조건을 걸어 일시적 1분 튀는 현상이나 이미 복구된 과거 장애로 새벽에 엔지니어를 깨우는 일을 원천 차단합니다.",
    },
    realWorldSystems: {
      title: "SLO 및 Error Budget 기반 조직 운영 사례",
      headers: ["기업 / 플랫폼", "적용 방식", "비즈니스 효과"],
      rows: [
        [
          "Google SRE",
          "분기/28일 롤링 SLO + 예산 소진 시 배포 동결 정책",
          "개발·운영 간 합의된 정책으로 장애 후 Postmortem 및 구조 개선 강제",
        ],
        [
          "Datadog / Grafana Cloud SLO",
          "대시보드 내 Error Budget 잔량 & Burn Rate 위젯 기본 제공",
          "경영진·PM·엔지니어가 동일한 안정성 숫자를 보고 릴리즈 일정 조율",
        ],
        [
          "금융/결제 코어 API",
          "도메인별 차등 SLO (송금 99.99% vs 프로모션 배너 99.5%)",
          "핵심 원장에 인프라 투자를 집중하고 부가 기능은 빠른 실험 허용",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "한 달(30일 = 43,200분) 기준 결제 API의 SLO를 `99.9%`로 잡았습니다. 이번 달 Error Budget은 총 몇 분이며, 만약 이번 주 대규모 배포 실수로 45분 장애가 났다면 팀은 어떤 조치를 취해야 할까요?",
        hint: "43,200분의 0.1%를 계산하고, 예산을 초과했을 때의 Error Budget 정책을 떠올려 보세요.",
        answer:
          "Error Budget은 `43,200 × 0.001 = 43.2분`입니다. 45분 장애가 났다면 이미 예산을 초과 소진(Red Zone)했으므로, **에러 예산이 회복될 때까지 신규 기능 배포를 일시 동결(Feature Freeze)**하고 장애 재발 방지(서킷 브레이커 보강, 테스트 자동화, 롤백 자동화) 작업에만 집중해야 합니다.",
        backendTakeaway:
          "Error Budget 정책은 사후 비난이 아니라 안정화 투자 시점을 알려주는 객관적 신호등입니다.",
      },
      {
        question:
          "대외 계약서인 SLA와 내부 목표인 SLO를 똑같이 `99.5%`로 맞추면 왜 위험할까요?",
        hint: "SLO가 깨졌을 때 대응할 시간과 SLA 위약금 사이의 완충 지대를 생각해 보세요.",
        answer:
          "내부 목표가 대외 계약과 같다면, 내부 경보가 울리는 순간 이미 고객 배상(SLA 위반)이 확정된 상태가 됩니다. 보통 내부 SLO를 `99.9%`처럼 더 높게 잡아 먼저 경보를 받고 개입할 수 있는 여유 공간을 확보합니다.",
        backendTakeaway:
          "항상 `내부 목표(SLO) > 대외 계약(SLA)` 관계를 유지해 안전 마진을 두세요.",
      },
    ],
    backToChapterId: "ch4-observability-blueprint",
  },
  {
    slug: "slide-14-end-to-end-blueprint",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 14,
    imagePath: "/images/cs-slides/stage-4/slide-14.jpg",
    title: "통합 아키텍처 청사진: End-to-End 요청 생명주기",
    subtitle:
      "개별 패턴이 따로 노는 것이 아니라, API Gateway 입구에서 다계층 캐시·Outbox·Debezium·Kafka·Circuit Breaker를 거쳐 OTel 관측성으로 모이는 하나의 완성된 요청 흐름도.",
    readingMinutes: 10,
    coreQuestion:
      "지금까지 배운 12개 패턴이 실제 주문 요청 1건이 들어와서 완료될 때까지 어떤 순서와 경계에서 맞물려 돌아가는가? 각 패턴이 맡은 책임을 한 장의 아키텍처 지도에서 짚어낼 수 있는가?",
    conceptCards: [
      {
        label: "HOP 01 · EDGE & CACHE",
        title: "API Gateway + Rate Limiter + 다계층 캐시",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "요청 진입 시 `traceparent` 발급 및 Sliding Window Rate Limiting을 통과하고, 읽기 트래픽은 CDN·Local·Redis에서 먼저 걸러냅니다.",
        backendImpact:
          "비정상 트래픽과 단순 반복 조회가 코어 주문 서버와 DB까지 내려오는 것 자체를 입구에서 차단합니다.",
      },
      {
        label: "HOP 02 · CORE WRITE",
        title: "Order Service + 멱등키 + Outbox DB 커밋",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`Idempotency-Key`로 중복 주문을 걸러낸 뒤, 단일 로컬 DB 트랜잭션 안에서 `orders`와 `outbox_events`를 함께 커밋합니다.",
        backendImpact:
          "네트워크 재시도에도 안전하며, 2PC 없이도 주문 저장과 후속 이벤트 발행의 원자성을 확보합니다.",
      },
      {
        label: "HOP 03 · ASYNC PIPELINE",
        title: "Debezium CDC → Kafka → 멱등 Consumer",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Debezium이 Binlog에서 Outbox 이벤트를 읽어 Kafka 토픽에 발행하고, Payment/Inventory 컨슈머가 각자 속도로 소비합니다.",
        backendImpact:
          "결제·재고·알림 서비스 간 시간적 결합이 끊어지고, 외부 PG 호출 구간은 서킷 브레이커와 Jitter Backoff가 보호합니다.",
      },
      {
        label: "HOP 04 · OBSERVABILITY",
        title: "OTel Collector → MELT + SLO Dashboard",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "입구에서 발급된 `TraceID`가 HTTP와 Kafka 헤더를 타고 전 구간을 관통하며, 메트릭·로그·트레이스가 한곳으로 모입니다.",
        backendImpact:
          "End-to-End 지연이 어디서 튀었는지 즉시 추적하고, 전체 주문 성공률을 SLO 및 Error Budget으로 감시합니다.",
      },
    ],
    comparisonTable: {
      title: "End-to-End 요청 생명주기 단계별 핵심 패턴 매핑",
      headers: ["요청 구간", "적용 패턴", "방어하는 장애 시나리오"],
      rows: [
        ["1. API Gateway 입구", "Sliding Window Rate Limit + OTel Trace 발급", "봇/DDoS 트래픽 폭주 및 추적 컨텍스트 누락"],
        ["2. 상품/메타 조회", "Local Cache + Redis Look-Aside + Singleflight + Jitter", "Stampede, Penetration, Avalanche로 인한 DB 마비"],
        ["3. 주문 생성 쓰기", "Idempotency-Key + Transactional Outbox", "더블 클릭 중복 주문, DB-Kafka 이중 쓰기 유실"],
        ["4. 이벤트 중계", "Debezium CDC + Kafka (Key 기반 파티셔닝)", "폴링 DB 부하, 메시지 순서 역전 및 브로커 유실"],
        ["5. 하류 외부 연동", "Circuit Breaker + Timeout + Full Jitter Backoff + Saga", "PG/외부 API 지연에 따른 스레드 고갈 및 부분 실패 불일치"],
      ],
    },
    kernelDeepDive: {
      title: "설계 면접·실무 리뷰에서 이 청사진을 검증하는 3가지 질문",
      lead: "아키텍처 다이어그램을 그려놓고도 실제로 장애가 나는 포인트는 늘 컴포넌트 사이의 '화살표(경계)'에 숨어 있습니다.",
      points: [
        {
          title: "1. 화살표마다 Timeout · Retry · Idempotency가 정의되어 있는가?",
          detail:
            "그림의 선 하나마다 '이 호출이 3초 응답이 없으면 어떻게 할 것인가?', '재시도 시 중복 실행되지 않는가?'를 물어야 합니다. 답이 없으면 그 화살표가 다음 장애의 진원지입니다.",
        },
        {
          title: "2. 단일 장애점(SPOF)이 숨어 있지 않은가?",
          detail:
            "API 서버는 10대로 늘렸는데 Debezium Connect가 1대뿐이거나, Redis가 단일 인스턴스거나, Kafka 토픽 Replication Factor가 1이면 그 지점이 전체 가용성을 끌어내립니다. 모든 상태 저장·중계 계층은 최소 3노드 쿼럼/클러스터와 페일오버 경로를 확인해야 합니다.",
        },
        {
          title: "3. 백프레셔(Backpressure)와 DLQ 출구가 열려 있는가?",
          detail:
            "Kafka 컨슈머가 역직렬화 버그로 특정 독성 메시지(Poison Pill)를 만났을 때 무한 재시도에 빠지면 파티션 전체가 멈춥니다. 재시도 횟수 초과 시 DLQ(Dead Letter Queue) 토픽으로 격리하고 다음 정상 메시지를 계속 처리하는 출구가 있어야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Kafka Poison Pill 격리(DLT) 및 멱등 소비 컨슈머 설정 (Spring Kafka)",
      language: "java",
      code: `@Configuration
public class KafkaResilienceConfig {

    @Bean
    public DefaultErrorHandler kafkaErrorHandler(KafkaTemplate<Object, Object> template) {
        // 3회 재시도(지수 백오프 + Jitter 적용 가능) 후에도 실패하면 .DLT 토픽으로 격리!
        DeadLetterPublishingRecoverer recoverer = new DeadLetterPublishingRecoverer(template);
        ExponentialBackOffWithMaxRetries backOff = new ExponentialBackOffWithMaxRetries(3);
        backOff.setInitialInterval(1_000L);
        backOff.setMultiplier(2.0);
        backOff.setMaxInterval(10_000L);

        DefaultErrorHandler handler = new DefaultErrorHandler(recoverer, backOff);
        // 역직렬화/유효성 오류는 재시도해봤자 실패하므로 즉시 DLQ로 직행
        handler.addNotRetryableExceptions(IllegalArgumentException.class, SerializationException.class);
        return handler;
    }
}`,
      explanation:
        "청사진의 Kafka Consumer 구간에서 독성 메시지(Poison Pill) 1건 때문에 전체 파티션 소비가 멈추는 것을 막는 DLQ(`DeadLetterPublishingRecoverer`) 안전장치입니다.",
    },
    realWorldSystems: {
      title: "통합 분산 청사진을 실제로 구현한 오픈소스/상용 레퍼런스",
      headers: ["레퍼런스 / 기업", "핵심 스택", "학습 포인트"],
      rows: [
        [
          "Shopify / Stripe 주문·결제 코어",
          "Idempotency + Outbox + State Machine + OTel",
          "트래픽 폭주(Flash Sale)에서도 정확성과 격리를 동시에 유지하는 설계",
        ],
        [
          "Microservices.io (Chris Richardson)",
          "Outbox + Debezium + Saga + API Composition",
          "분산 데이터 관리와 서비스 간 통신 패턴의 교과서적 결합",
        ],
        [
          "배달의민족 주문 시스템 진화기",
          "MSA 전환 + Kafka 이벤트 파이프라인 + 서킷 브레이커 + Pinpoint/OTel",
          "모놀리식 DB 병목을 이벤트 기반 도메인 격리로 풀어낸 실전 사례",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "통합 아키텍처에서 Kafka 컨슈머가 JSON 파싱 오류(Poison Pill)가 나는 메시지 1건을 만났습니다. DLQ 없이 무한 재시도를 걸어두면 그 파티션의 나머지 정상 주문 10만 건은 어떻게 될까요?",
        hint: "Kafka 파티션은 Offset 순서대로 오직 1건씩 커밋하며 전진합니다.",
        answer:
          "앞의 독성 메시지 1건을 넘기지 못하고 Offset이 멈춰 서므로, **뒤에 줄 서 있는 정상 주문 10만 건 전체가 영원히 처리되지 못하는 파티션 블로킹(Head-of-Line Blocking)** 장애가 발생합니다. 반드시 최대 재시도 후 DLT(Dead Letter Topic)로 빼내어 다음 Offset으로 진행시켜야 합니다.",
        backendTakeaway:
          "비동기 파이프라인에서 재시도 정책의 끝은 항상 DLQ 격리와 관제 알람이어야 합니다.",
      },
      {
        question:
          "이 청사진에서 API Gateway의 Rate Limiter와 Redis L2 캐시, Order DB, Kafka 중 하나를 선택해 장애 훈련(Chaos Engineering)을 한다면, Redis가 통째로 다운됐을 때 주문 API가 죽지 않고 버티려면 어떤 안전장치가 작동해야 할까요?",
        hint: "Redis 호출에 짧은 타임아웃, 서킷 브레이커, 그리고 DB 폴백(단, 스탬피드 제한 포함)이 어떻게 작동할지 생각해 보세요.",
        answer:
          "Redis 호출에 짧은 타임아웃(예: 100ms)과 서킷 브레이커를 걸어 Redis 응답 대기로 스레드가 마비되는 것을 막고, 서킷이 열리면 L1 로컬 캐시 또는 제한적 동시성(Semaphore/Bulkhead) 하에 DB로 폴백하도록 설계해야 서비스가 완전히 멈추지 않습니다.",
        backendTakeaway:
          "캐시는 가속기이지 단일 실패점이 되어서는 안 됩니다. 캐시 장애 시 DB로 쏟아지는 양까지 벌크헤드로 제어해야 안전합니다.",
      },
    ],
    backToChapterId: "ch4-observability-blueprint",
  },
  {
    slug: "slide-15-three-axioms",
    stageSlug: "stage-4-distributed",
    stageTitle: "Stage 4 · Distributed Resilience & EDA",
    slideNumber: 15,
    imagePath: "/images/cs-slides/stage-4/slide-15.jpg",
    title: "아키텍처 공리 3가지: 실패 전제 · 이벤트 분리 · 전 구간 측정",
    subtitle:
      "새로운 프레임워크와 도구는 매년 바뀌지만 변하지 않는 분산 시스템 설계의 3대 공리. Stage 4의 패턴들을 의사결정 원칙으로 압축하고 Stage 5 실전 설계로 건너간다.",
    readingMinutes: 7,
    coreQuestion:
      "수많은 패턴 이름(Outbox, Saga, PER, Circuit Breaker, Jitter, OTel)을 하나씩 외우는 대신, 어떤 새로운 분산 시스템을 설계할 때도 바로 적용할 수 있는 3가지 핵심 공리(Axiom)로 요약한다면 무엇일까?",
    conceptCards: [
      {
        label: "AXIOM 01 · FAILURE",
        title: "Design for Failure (실패를 전제로 설계하라)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "네트워크는 끊기고, 디스크는 느려지며, 하류 서비스는 반드시 죽습니다. 타임아웃·서킷 브레이커·Rate Limit·멱등키는 선택 옵션이 아니라 기본 내장 장치입니다.",
        backendImpact:
          "정상 시나리오(Happy Path)보다 '의존성 X가 5초 멈추면 내 스레드는 어떻게 되는가?'를 먼저 설계하게 됩니다.",
      },
      {
        label: "AXIOM 02 · DECOUPLE",
        title: "Decouple via Events (이벤트로 결합을 끊어라)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "동기 RPC 체인 대신 Transactional Outbox + CDC + Kafka와 Saga로 시간적·공간적 결합을 해체해 장애 전파를 막습니다.",
        backendImpact:
          "핵심 트랜잭션은 얇고 견고하게 유지하면서, 부수 효과와 도메인 확장은 유연하게 붙였다 뗄 수 있습니다.",
      },
      {
        label: "AXIOM 03 · MEASURE",
        title: "Measure Everything (전 구간을 숫자로 측정하라)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "W3C `TraceID` 기반 MELT 파이프라인과 SLI/SLO/Error Budget 없이 분산 시스템을 운영하는 것은 계기판 없이 비행기를 모는 것과 같습니다.",
        backendImpact:
          "감에 의존한 튜닝이나 소모적 갈등을 없애고, 데이터 기반으로 병목을 도려내며 안정성과 개발 속도의 균형을 맞춥니다.",
      },
      {
        label: "BRIDGE · STAGE 5",
        title: "실전 시스템 설계 6대 청사진으로의 연결",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "OS(Stage 1), 네트워크/DB(Stage 2), 동시성/분산 락(Stage 3), 회복 탄력성(Stage 4)이 이제 URL 단축기·채팅·선착순 쿠폰·결제 시스템 설계 문제에서 레고 블록처럼 조립됩니다.",
        backendImpact:
          "도메인 요구사항(읽기 폭주 vs 쓰기 폭주 vs 강한 정합성)에 맞춰 이 공리들을 어떻게 트레이드오프할지 결정하는 눈이 트입니다.",
      },
    ],
    comparisonTable: {
      title: "3대 공리와 Stage 4 핵심 패턴 최종 매핑",
      headers: ["아키텍처 공리", "핵심 질문", "대응 패턴 체크리스트"],
      rows: [
        [
          "1. Design for Failure",
          "하류가 죽거나 폭주할 때 나는 살아남는가?",
          "Timeout, Circuit Breaker, Rate Limiter, Jitter Backoff, Idempotency-Key, Cache Protection",
        ],
        [
          "2. Decouple via Events",
          "동기 체인과 이중 쓰기 없이 정합성을 지키는가?",
          "Kafka Pub/Sub, Transactional Outbox + Debezium CDC, Saga Choreography/Orchestration, DLQ",
        ],
        [
          "3. Measure Everything",
          "장애 지점을 1분 안에 찾고 숫자로 판단하는가?",
          "OpenTelemetry TraceContext, Tail Sampling, MELT 상관 분석, SLI/SLO, Error Budget & Burn Rate",
        ],
      ],
    },
    kernelDeepDive: {
      title: "시니어 아키텍트의 체크리스트: 과잉 설계(Over-Engineering) 피하기",
      lead: "3대 공리는 강력하지만, 일일 활성 사용자 1,000명인 초기 서비스에 첫날부터 Kafka + Debezium + Multi-Cluster를 다 깔면 오히려 개발 속도와 운영 비용이 무너집니다.",
      points: [
        {
          title: "1. 모듈러 모놀리스(Modular Monolith)에서 시작하기",
          detail:
            "단일 DB 안에서도 도메인별 스키마/패키지 경계와 `Outbox` 테이블 패턴은 미리 닦아둘 수 있습니다. 초기엔 단순 DB 트랜잭션과 Spring ApplicationEvent(또는 경량 워커)로 돌리다, 트래픽과 팀 규모가 커질 때 경계 그대로 Kafka와 MSA로 떼어내는 것이 가장 현명합니다.",
        },
        {
          title: "2. 실패 전제와 측정은 Day 1부터 공짜에 가깝다",
          detail:
            "HTTP 클라이언트에 Timeout 설정하기, 결제 API에 `Idempotency-Key` 넣기, 로그에 `traceId` 찍기와 핵심 SLO 2~3개 정하기는 인프라 비용이 거의 들지 않으면서도 장애 피해를 90% 줄여주는 고가성비 투자입니다.",
        },
        {
          title: "3. 모든 패턴은 트레이드오프다",
          detail:
            "로컬 캐시는 정합성을 내주고 속도를 얻으며, 비동기 EDA는 즉시성을 내주고 가용성과 확장성을 얻습니다. '정답 패턴'은 없으며, 도메인 요구사항에 비추어 무엇을 포기할지 의식적으로 선택하는 것이 아키텍처입니다.",
        },
      ],
    },
    codeExample: {
      title: "신규 서비스 런칭 전 프로덕션 준비(Production Readiness) 체크 코드",
      language: "yaml",
      code: `# 신규 마이크로서비스 배포 전 3대 공리 검증 체크리스트 (PR / Architecture Review)
axioms_review:
  design_for_failure:
    http_connect_timeout_ms: 500
    http_read_timeout_ms: 2000
    circuit_breaker_enabled: true
    idempotency_key_required_on: ["POST /v1/payments", "POST /v1/orders"]
  decouple_via_events:
    dual_write_audit: "Transactional Outbox + Debezium CDC 적용 확인"
    consumer_idempotency: "processed_events PK 중복 제거 + DLQ 설정 완료"
  measure_everything:
    otel_trace_propagation: ["HTTP traceparent", "Kafka Headers"]
    slo_targets:
      availability: "99.9% (28d rolling)"
      latency_p95_ms: 300
    burn_rate_alerts: ["1h/5m fast-burn page", "6h/30m slow-burn ticket"]`,
      explanation:
        "아키텍처 원칙을 구호로 끝내지 않고, 신규 서비스 런칭 리뷰(PRR, Production Readiness Review) 템플릿으로 코드화해 팀 표준으로 굳히는 방식입니다.",
    },
    realWorldSystems: {
      title: "아키텍처 성숙도 단계별 도입 로드맵",
      headers: ["성장 단계", "권장 적용 범위", "집중할 공리"],
      rows: [
        [
          "초기 (PMF 탐색 · 저트래픽)",
          "단일 DB + Redis Look-Aside + Timeout + OTel 기본 로그 + 멱등키",
          "Axiom 1(핵심 안전장치) + Axiom 3(기본 측정)",
        ],
        [
          "성장기 (도메인 분리 · 트래픽 급증)",
          "Multi-tier Cache + Outbox/Kafka + Circuit Breaker + Tail Sampling",
          "Axiom 2(이벤트 분리) + 캐시 3대 장애 방어",
        ],
        [
          "성숙기 (대규모 MSA · 다수 팀)",
          "Saga Orchestration + Multi-Region Failover + Error Budget 자동 게이트",
          "3대 공리 전 구간 자동화 및 거버넌스 내재화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "트래픽이 아직 초당 10건 수준인 사내 어드민/초기 스타트업 서비스에 3대 공리를 적용한다며 첫날부터 Kafka 3노드, Debezium, Saga Orchestrator, Multi-tier Redis를 모두 구축하려 합니다. 무엇이 문제일까요?",
        hint: "인프라 복잡도와 운영 비용, 그리고 '트레이드오프' 관점에서 생각해 보세요.",
        answer:
          "트래픽이 작은 초기 단계에서는 분산 인프라(Kafka·CDC·Saga)를 유지·디버깅하는 운영 비용과 개발 속도 저하가 얻는 이득보다 훨씬 큽니다. 초기에는 단일 RDBMS 트랜잭션과 모듈 경계, 짧은 타임아웃, 멱등키, 기본 관측성만으로 충분히 안전하며, 병목과 팀 분리가 현실화될 때 비동기 EDA로 점진 진화하는 것이 옳습니다.",
        backendTakeaway:
          "좋은 아키텍트는 패턴을 많이 붙이는 사람이 아니라, 현재 규모와 제약에 맞는 최소 복잡도로 3대 공리를 만족시키는 사람입니다.",
      },
      {
        question:
          "Stage 4를 한 문장으로 정리하고, 이어지는 Stage 5(실전 시스템 설계)에서 '초당 10만 건 선착순 쿠폰 발급 시스템'을 설계하라는 문제를 받으면 3대 공리를 어떻게 대입하겠습니까?",
        hint: "입구 차단(캐시/레이트리밋), 쓰기 흡수(비동기/Redis), 관측/알람 순으로 배치해 보세요.",
        answer:
          "① **실패 전제**: 입구에서 Rate Limiter와 Redis `DECR`/Lua 원자적 재고 차감으로 DB 직행을 막고(Bulkhead), ② **이벤트 분리**: 당첨 결과만 Kafka에 넣어 RDBMS에 일정 속도로 영속화하며(Load Leveling + 멱등 소비), ③ **전 구간 측정**: TraceID와 대기열 지연/에러율 SLO로 병목을 실시간 감시합니다.",
        backendTakeaway:
          "Stage 4의 모든 패턴은 Stage 5 대규모 시스템 설계 면접과 실전 아키텍처의 핵심 빌딩 블록입니다.",
      },
    ],
    backToChapterId: "ch4-observability-blueprint",
  },
];
