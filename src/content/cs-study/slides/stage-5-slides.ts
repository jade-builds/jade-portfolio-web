import type { CsSlideDeepDive } from "../types";

export const STAGE_5_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  {
    slug: "slide-02-framework-capacity-planning",
    stageSlug: "stage-5-system-design",
    stageTitle: "Stage 5 · Real-World System Design",
    slideNumber: 2,
    imagePath: "/images/cs-slides/stage-5/slide-02.jpg",
    title: "4단계 프레임워크와 QPS · 대역폭 · 스토리지 계산 공식",
    subtitle:
      "설계 면접과 아키텍처 리뷰에서 그림부터 그리면 백전백패다. 요구사항 경계 설정, QPS/대역폭/5년 스토리지 백오브디엔벨롭 산정, HLD→LLD→병목 제거까지 4단계 사고 순서를 구조화한다.",
    readingMinutes: 10,
    coreQuestion:
      "왜 시니어 엔지니어는 Kafka나 Redis 같은 기술 스택을 꺼내기 전에 먼저 DAU, 읽기/쓰기 비율, 피크 QPS와 5년 치 디스크 용량을 종이에 적어 내려갈까?",
    conceptCards: [
      {
        label: "STEP 01 · SCOPE & MATH",
        title: "기능/비기능 요구사항 & 용량 산정",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "Read:Write 비율, 목표 지연(p99), 가용성(99.99%), DAU 기반 평균·피크 QPS와 5년 스토리지를 수치로 못 박는 단계입니다.",
        backendImpact:
          "피크 QPS가 1,500인지 150,000인지에 따라 단일 RDBMS + Read Replica로 끝낼지, 앞단 Redis/샤딩/비동기 큐를 도입할지가 즉시 결정됩니다.",
      },
      {
        label: "STEP 02 · HLD",
        title: "개략적 설계 (High-Level Design)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "클라이언트 → CDN/API Gateway → Stateless App → Cache/Queue/DB로 이어지는 핵심 데이터 흐름과 API 계약을 먼저 그립니다.",
        backendImpact:
          "공유 인프라(Gateway, LB, Pub/Sub)의 경계와 동기(Sync) vs 비동기(Async) 경로를 이 단계에서 분리해야 이후 과설계(Over-engineering)를 막습니다.",
      },
      {
        label: "STEP 03 · LLD",
        title: "상세 설계 (Low-Level Design)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "도메인의 병목 지점에 맞춰 샤딩 키, 인덱스 전략, Trie/ZSet/Snowflake 같은 핵심 자료구조와 동시성 제어 메커니즘을 구체화합니다.",
        backendImpact:
          "테넌트나 유저별 데이터 격리(Partition Key)를 잘못 고르면 특정 샤드에만 트래픽이 몰리는 Hot Partition이 발생해 수평 확장 효과가 사라집니다.",
      },
      {
        label: "STEP 04 · SCALE & SPOF",
        title: "병목 지점 해소 & SPOF 제거",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "단일 장애점(SPOF) 이중화, 핫 키 캐싱, Read Replica 증설, Circuit Breaker와 Load Shedding을 붙여 장애 전파를 차단합니다.",
        backendImpact:
          "모든 계층이 동일한 임계치로 버티지 못하므로, 가장 비싼 자원(DB 커넥션/디스크 IOPS) 앞단에 방파제를 세워 우아한 성능 저하를 설계합니다.",
      },
    ],
    comparisonTable: {
      title: "규모(QPS·스토리지) 구간별 아키텍처 전환 임계점",
      headers: ["규모 지표", "소·중규모 (~2,000 QPS)", "대규모 (1만~10만 QPS)", "초대규모 (10만+ QPS / PB급)"],
      rows: [
        [
          "애플리케이션 계층",
          "L4/L7 LB + Stateless 서버 2~4대",
          "오토스케일링 그룹 + API Gateway 캐싱",
          "멀티 리전 Active-Active + Edge(CDN) 오프로딩",
        ],
        [
          "데이터베이스 전략",
          "단일 RDBMS(Primary + Read Replica)",
          "읽기 전용 캐시(Redis) + 수직 파티셔닝",
          "Consistent Hashing 기반 수평 샤딩 + NoSQL 혼용",
        ],
        [
          "쓰기 부하 처리",
          "동기 트랜잭션 직결 처리",
          "메시지 큐(Kafka/SQS) 버퍼링 + 배치 Insert",
          "파티션별 로그 적재 + LSM-Tree 기반 스토리지(Cassandra 등)",
        ],
        [
          "용량 산정 핵심 병목",
          "개발 속도 및 운영 단순성",
          "DB 커넥션 풀·IOPS·네트워크 대역폭",
          "Hot Key 편향·Cross-AZ 트래픽 비용·GC/Compaction 지연",
        ],
      ],
    },
    kernelDeepDive: {
      title: "단순 산술 뒤의 시스템 물리학: 86,400초와 테일 트래픽이 무서운 이유",
      lead: "용량 산정은 단순 곱셈처럼 보이지만, 실제로는 OS 소켓 한계·네트워크 NIC 대역폭·디스크 IOPS가 언제 포화되는지 가늠하는 물리 계산입니다.",
      points: [
        {
          title: "1. 평균 QPS 함정과 파레토 피크 계수 (×2 ~ ×10)",
          detail:
            "하루는 `86,400초(≈ 10^5)`이지만 트래픽은 24시간 균등하게 들어오지 않습니다. 일반 B2C 서비스는 피크 계수 `×2~3`을 곱하면 되지만, 출퇴근·점심·티켓팅·푸시 발송 직후처럼 사건이 집중되는 도메인은 순간 피크가 평균의 `×10~50`까지 뜁니다. 평균 QPS로 서버 대수를 잡으면 피크 5분 동안 큐잉 지연(Little's Law: `L = λW`)이 폭발합니다.",
        },
        {
          title: "2. 대역폭(Bandwidth)과 NIC/NAT Gateway 포화",
          detail:
            "QPS가 낮아도 페이로드가 크면 네트워크가 먼저 막힙니다. 예를 들어 피크 5,000 QPS × 응답 200KB = `1GB/s (8Gbps)`입니다. 10Gbps NIC 1장짜리 인스턴스나 NAT Gateway는 TCP 헤더·TLS 오버헤드를 감안하면 이미 포화 직전이므로, 정적/미디어 응답은 반드시 Edge CDN이나 Presigned URL로 우회시켜야 합니다.",
        },
        {
          title: "3. 5년 스토리지 산정 시 복제 계수(×3)와 인덱스 오버헤드",
          detail:
            "일일 순수 데이터 증가량이 1TB라면 5년 치는 `1TB × 365 × 5 ≈ 1.8PB`입니다. 여기에 Primary + Standby + Backup/WAL 복제 계수 `×3`과 B+Tree 인덱스·페이지 단편화 여유분 `×1.3~1.5`를 곱해야 실제 필요한 블록 스토리지와 비용이 나옵니다.",
        },
      ],
    },
    codeExample: {
      title: "Back-of-the-Envelope 용량 산정 및 병목 판별 유틸리티",
      language: "typescript",
      code: `interface CapacityInput {
  dau: number;
  avgRequestsPerUser: number;
  writeRatio: number; // 0.0 ~ 1.0
  peakMultiplier: number; // 일반 3, 이벤트성 10+
  avgPayloadBytes: number;
  recordBytes: number;
  retentionYears: number;
}

export function estimateCapacity(input: CapacityInput) {
  const dailyRequests = input.dau * input.avgRequestsPerUser;
  const avgQps = dailyRequests / 86_400;
  const peakQps = avgQps * input.peakMultiplier;
  const peakWriteQps = peakQps * input.writeRatio;
  const peakReadQps = peakQps * (1 - input.writeRatio);

  // Gbps = (bytes/sec * 8) / 1e9
  const peakEgressGbps = (peakQps * input.avgPayloadBytes * 8) / 1e9;

  // 순수 적재량 * 3(복제/백업) * 1.3(인덱스/오버헤드)
  const dailyWriteRecords = dailyRequests * input.writeRatio;
  const rawStorageTB =
    (dailyWriteRecords * input.recordBytes * 365 * input.retentionYears) / 1e12;
  const provisionedStorageTB = rawStorageTB * 3 * 1.3;

  return {
    avgQps: Math.round(avgQps),
    peakReadQps: Math.round(peakReadQps),
    peakWriteQps: Math.round(peakWriteQps),
    peakEgressGbps: Number(peakEgressGbps.toFixed(2)),
    provisionedStorageTB: Number(provisionedStorageTB.toFixed(1)),
  };
}`,
      explanation:
        "단순 평균 QPS가 아니라 `peakWriteQps`, `peakEgressGbps`, 복제 계수를 포함한 `provisionedStorageTB`를 분리해 계산해야 RDBMS 단일 인스턴스로 버틸지, 샤딩·CDN·메시지 큐가 필요한지 객관적으로 판단할 수 있습니다.",
    },
    realWorldSystems: {
      title: "실무 서비스들의 용량 산정 기준과 병목 대응 사례",
      headers: ["서비스 / 도메인", "핵심 산정 지표", "실제 병목 지점 및 해법"],
      rows: [
        [
          "Twitter / X 타임라인",
          "Read:Write ≈ 100:1, 피크 수십만 QPS",
          "읽기 지연을 줄이기 위해 쓰기 시점에 Redis 타임라인 캐시로 팬아웃",
        ],
        [
          "URL 단축기 (Bitly)",
          "단축 레코드 ~500B, 5년 스토리지 수십 TB",
          "디스크 용량은 작지만 읽기 QPS가 압도적이라 Redis + CDN 301/302 최적화에 집중",
        ],
        [
          "YouTube / Netflix",
          "수 Gbps~Tbps Egress 대역폭",
          "원본 서버 대역폭 보호를 위해 ISP 내부 Open Connect / Edge POP CDN 배치",
        ],
        [
          "배달앱 피크 주문",
          "점심/저녁 피크 계수 ×5~10",
          "순간 주문 폭주를 Kafka 주문 토픽으로 완충해 결제/배차 DB 커넥션 고갈 차단",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "DAU 2,000만 명, 1인당 일일 평균 API 호출 43.2회, 피크 계수 3배인 서비스의 평균 QPS와 피크 QPS는 얼마일까요? (암산 팁 적용)",
        hint: "하루 86,400초를 10^5가 아니라 정확히 43.2 × 2 = 86.4로 나누어 떨어지게 계산해 보세요.",
        answer:
          "일일 총 요청은 `2,000만 × 43.2 = 8억 6,400만 건`입니다. `86,400초`로 나누면 평균 QPS는 정확히 **10,000 QPS**, 피크 계수 3배를 곱하면 **피크 30,000 QPS**입니다.",
        backendTakeaway:
          "면접이나 설계 리뷰에서는 `86,400 ≈ 10^5`로 어림잡아 빠르게 자릿수(Order of Magnitude)를 확정하는 습관이 중요합니다.",
      },
      {
        question:
          "피크 Write QPS가 500 수준인데도 응답 페이로드가 평균 5MB인 문서 업로드 API라면, 설계 4단계 중 어디에서 가장 먼저 병목이 터질까요?",
        hint: "500 req/s × 5MB/req를 초당 네트워크 전송량(Gbps)으로 환산해 보세요.",
        answer:
          "`500 × 5MB = 2.5GB/s = 20Gbps`의 Ingress 대역폭이 필요합니다. DB 쓰기(500 QPS)보다 **API 서버의 NIC 대역폭과 JVM/Node 힙 메모리 버퍼**가 훨씬 먼저 고갈되므로 S3 Presigned URL 직접 업로드로 Data Plane을 분리해야 합니다.",
        backendTakeaway:
          "QPS 숫자만 보지 말고 반드시 `QPS × Payload Size`로 대역폭과 메모리 점유율까지 함께 계산해야 숨은 병목을 잡습니다.",
      },
    ],
    backToChapterId: "ch1-framework-capacity",
  },
  {
    slug: "slide-03-ticketing-payment-settlement",
    stageSlug: "stage-5-system-design",
    stageTitle: "Stage 5 · Real-World System Design",
    slideNumber: 3,
    imagePath: "/images/cs-slides/stage-5/slide-03.jpg",
    title: "Blueprint 1: 선착순 티켓팅 & 대규모 결제 정산",
    subtitle:
      "1초에 수십만 명이 몰리는 티켓팅과 단 1원도 어긋나면 안 되는 결제 원장은 극단적 CP 성격을 띤다. 대기열 유량 제어, Idempotency Key, 그리고 Transactional Outbox + CDC로 정합성을 지킨다.",
    readingMinutes: 11,
    coreQuestion:
      "수십만 명의 동시 접속을 RDBMS 락(`SELECT ... FOR UPDATE`)으로 직접 받으면 왜 커넥션 풀이 수 초 만에 말라죽고, 분산 결제 시스템은 왜 무거운 2PC 대신 Outbox + CDC를 택할까?",
    conceptCards: [
      {
        label: "GATEKEEPER · QUEUE",
        title: "Redis ZSet / Kafka 기반 가상 대기열",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "진입 타임스탬프와 시퀀스를 Score로 삼아 Redis ZSet에 줄을 세우고, 워커가 뒷단 DB 처리율(예: 초당 2,000명)만큼만 입장 토큰을 발급합니다.",
        backendImpact:
          "DB 앞단에서 폭발적인 스파이크 트래픽을 균일한 유량으로 평탄화(Traffic Shaping)해 DB CPU와 커넥션 고갈을 원천 차단합니다.",
      },
      {
        label: "CONCURRENCY · SEAT LOCK",
        title: "좌석 선점(Lua/Redisson) + TTL 회수",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "유저가 좌석을 선택하면 Redis에 짧은 TTL(예: 5분)로 임시 배정 키를 걸고, 결제 완료 시 RDBMS 재고 차감과 상태를 확정합니다.",
        backendImpact:
          "좌석 단위로 락 경합을 격리하고 TTL로 결제 이탈자의 점유를 자동 해제하므로, 무한 대기 데드락이나 영구 재고 잠김을 방지합니다.",
      },
      {
        label: "IDEMPOTENCY · PAYMENT",
        title: "Idempotency Key (멱등성 키)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "클라이언트가 생성한 고유 키(`order_id` 또는 UUID)를 DB Unique 제약조건과 묶어, 타임아웃 재시도가 여러 번 와도 결제는 단 1회만 승인합니다.",
        backendImpact:
          "모바일 네트워크 단절이나 PG사 웹훅 중복 전송 상황에서도 이중 결제·이중 적립 사고를 물리적으로 불가능하게 만듭니다.",
      },
      {
        label: "CONSISTENCY · OUTBOX",
        title: "Transactional Outbox + Debezium CDC",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "결제 원장 테이블과 `outbox_events` 테이블을 단일 로컬 ACID 트랜잭션에 함께 기록하고, Debezium이 DB Binlog/WAL을 읽어 Kafka로 발행합니다.",
        backendImpact:
          "DB 커밋 성공 후 Kafka 발행 실패(Dual Write 불일치)를 없애며, 분산 락을 오래 잡는 2PC보다 처리량과 회복력이 압도적으로 높습니다.",
      },
    ],
    comparisonTable: {
      title: "선착순 재고·결제 동시성 및 분산 정합성 전략 비교",
      headers: ["패턴", "동작 방식", "장점", "실무 치명적 한계"],
      rows: [
        [
          "DB 비관적 락 (`FOR UPDATE`)",
          "트랜잭션이 행(Row) 락을 잡고 대기",
          "구현이 단순하고 강한 정합성 보장",
          "인기 좌석 1개에 수만 스레드가 몰리면 DB 커넥션 풀 즉시 고갈",
        ],
        [
          "Redis 대기열 + 분산 락",
          "ZSet 대기열 통과 후 좌석 키 `SET NX PX`",
          "인메모리 처리로 초당 수만 건 컷오프 가능",
          "Redis 장애·Failover 시 락 유실 가능성 → 최종 진실(SoT)은 RDBMS에 두어야 함",
        ],
        [
          "2PC (Two-Phase Commit)",
          "코디네이터가 Prepare → Commit 전 노드 동기 조율",
          "논리적 즉시 일관성(Strong Consistency)",
          "네트워크 지연 시 참여자 락 장기 점유, 코디네이터 SPOF, PG사 외부 API에 적용 불가",
        ],
        [
          "Transactional Outbox + CDC",
          "동일 DB 트랜잭션 커밋 후 Binlog 테일링",
          "Dual Write 문제 완전 제거, 높은 처리량",
          "최소 1회(At-least-once) 전달이므로 컨슈머 측 멱등 처리 필수",
        ],
      ],
    },
    kernelDeepDive: {
      title: "왜 DB 커넥션 풀과 WAL 기반 CDC가 결제 아키텍처의 성패를 가르는가",
      lead: "티켓팅 장애의 90%는 CPU가 부족해서가 아니라 커넥션 풀 점유 시간 증가와 Dual Write 불일치에서 시작됩니다.",
      points: [
        {
          title: "1. HikariCP 커넥션 고갈과 스레드 연쇄 붕괴",
          detail:
            "DB 커넥션 풀 크기가 30인데 외부 PG 승인 API(응답 2초)를 `@Transactional` 안에서 호출하면, 동시 요청 30개만 들어와도 모든 커넥션이 2초간 묶입니다. 나머지 수만 요청이 커넥션을 기다리다 타임아웃으로 터지고 헬스체크마저 실패해 서버가 재시작되는 연쇄 장애가 일어납니다. 외부 PG 호출은 트랜잭션 밖에서 수행하고, 선점→PG 승인→확정 단계를 상태 머신으로 쪼개야 합니다.",
        },
        {
          title: "2. Dual Write 문제와 DB WAL(Write-Ahead Log) 기반 CDC",
          detail:
            "애플리케이션 코드에서 `db.commit()` 직후 `kafka.send()`를 호출하면, DB는 성공했는데 네트워크 순단이나 프로세스 OOM으로 Kafka 메시지가 증발할 수 있습니다. 반면 Outbox 테이블에 같은 트랜잭션으로 INSERT하면 DB의 WAL(PostgreSQL)이나 Binlog(MySQL)에 원자적으로 기록됩니다. Debezium이 이 로그를 순차적으로 읽어 Kafka로 보내므로 애플리케이션 크래시가 나도 이벤트는 유실되지 않습니다.",
        },
        {
          title: "3. 정산 원장의 불변 Append-Only 설계",
          detail:
            "결제 금액 컬럼을 `UPDATE balance = balance - 1000`으로 덮어쓰면 동시 갱신 시 감사(Audit) 추적이 불가능합니다. 금융 원장은 `DEBIT`/`CREDIT` 분개(Double-entry Ledger) 레코드를 `INSERT`만 하는 불변 로그로 쌓고, 잔액은 스냅샷 + 델타 합산으로 검증해야 대사(Reconciliation) 배치가 어긋나지 않습니다.",
        },
      ],
    },
    codeExample: {
      title: "Idempotency Key + Transactional Outbox 단일 트랜잭션 결제 확정",
      language: "java",
      code: `@Service
public class PaymentSettlementService {
    private final PaymentRepository paymentRepo;
    private final OutboxRepository outboxRepo;

    @Transactional
    public PaymentResult confirmPayment(ConfirmCommand cmd) {
        // 1. 멱등성 키 조회: 이미 처리된 요청이면 중복 결제 없이 기존 결과 반환
        Optional<Payment> existing = paymentRepo.findByIdempotencyKey(cmd.idempotencyKey());
        if (existing.isPresent()) {
            return PaymentResult.from(existing.get());
        }

        // 2. 원장 INSERT (DB Unique 제약조건 on idempotency_key가 최후의 동시성 방어선)
        Payment payment = paymentRepo.save(
            Payment.approved(cmd.orderId(), cmd.amount(), cmd.idempotencyKey())
        );

        // 3. 동일 로컬 트랜잭션에 Outbox 이벤트 적재 -> Debezium CDC가 Kafka로 발행
        outboxRepo.save(OutboxEvent.of(
            "PAYMENT",
            payment.getId().toString(),
            "PAYMENT_APPROVED",
            toJsonPayload(payment)
        ));

        return PaymentResult.from(payment);
    }
}`,
      explanation:
        "애플리케이션에서 직접 Kafka로 발행하지 않고 동일 DB 트랜잭션 안에 `outboxRepo.save()`를 묶어 Dual Write 불일치를 원천 차단합니다. 또한 `idempotency_key`에 DB Unique 인덱스를 걸어 동시 중복 요청까지 안전하게 방어합니다.",
    },
    realWorldSystems: {
      title: "실전 티켓팅·핀테크 시스템의 아키텍처 선택",
      headers: ["서비스 / 기업", "핵심 기술 스택", "적용 목적 및 트레이드오프"],
      rows: [
        [
          "인터파크 / 멜론티켓 대기열",
          "Redis ZSet + 순번 토큰 + 폴링/SSE",
          "예매 오픈 직후 초당 수십만 요청을 웹 서버 앞단에서 흡수해 좌석 DB 보호",
        ],
        [
          "Stripe 결제 API",
          "Idempotency-Key 헤더 + 원자적 상태 저장",
          "네트워크 타임아웃으로 재시도해도 고객 카드가 두 번 청구되지 않도록 보장",
        ],
        [
          "토스 / 카카오페이 정산 파이프라인",
          "Transactional Outbox + Kafka + 복식부기 원장",
          "2PC 없이 서비스 간 최종 일관성(Eventual Consistency)과 100% 대사 정합성 달성",
        ],
        [
          "Airbnb 숙소 예약",
          "분산 락 + DB 낙관적/비관적 하이브리드 제어",
          "캘린더 가용성 조회는 캐시로 빠르게, 최종 예약 커밋만 RDBMS 직렬화로 처리",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 승인 로직에서 `findByIdempotencyKey()`로 먼저 조회해 없을 때만 `INSERT`하도록 짰습니다. 이 코드만으로 동시 0.001초 차 중복 요청을 완벽히 막을 수 있을까요?",
        hint: "두 요청이 동시에 `findByIdempotencyKey()`를 실행해 둘 다 `empty`를 받으면 어떤 일이 벌어질까요?",
        answer:
          "막을 수 없습니다(Check-Then-Act 경쟁 상태). 두 스레드가 동시에 `empty`를 읽고 둘 다 `INSERT`를 시도할 수 있으므로, 반드시 테이블의 `idempotency_key` 컬럼에 **DB `UNIQUE` 제약조건**을 걸고 `DataIntegrityViolationException` 발생 시 기존 레코드를 조회해 반환하도록 방어해야 합니다.",
        backendTakeaway:
          "동시성 방어의 최종 보루는 애플리케이션 `if` 문이 아니라 스토리지 엔진의 **Unique 인덱스 / 원자적 CAS 연산**입니다.",
      },
      {
        question:
          "Debezium CDC로 Outbox 이벤트를 Kafka에 발행할 때, Debezium 커넥터가 재시작되면서 직전 오프셋의 이벤트를 한 번 더 발행했습니다. 시스템 전체가 깨지지 않으려면 컨슈머(정산/알림 서비스)는 무엇을 구현해야 할까요?",
        hint: "CDC는 정확히 한 번(Exactly-once)이 아니라 최소 한 번(At-least-once) 전달을 보장합니다.",
        answer:
          "컨슈머가 **메시지 ID(`event_id`) 기반 중복 제거(Idempotent Consumer)**를 구현해야 합니다. 예를 들어 처리 완료된 `event_id`를 `processed_events` 테이블에 비즈니스 로직과 같은 트랜잭션으로 기록해 이미 처리된 이벤트면 즉시 skip합니다.",
        backendTakeaway:
          "분산 메시징에서는 프로듀서(Outbox)의 유실 방지와 컨슈머의 **멱등성 보장**이 한 쌍으로 움직여야 실질적 Exactly-once 효과를 얻습니다.",
      },
    ],
    backToChapterId: "ch2-ticketing-feed",
  },
  {
    slug: "slide-04-news-feed-fanout",
    stageSlug: "stage-5-system-design",
    stageTitle: "Stage 5 · Real-World System Design",
    slideNumber: 4,
    imagePath: "/images/cs-slides/stage-5/slide-04.jpg",
    title: "Blueprint 2: 대용량 뉴스 피드 & 실시간 알림·채팅",
    subtitle:
      "팔로잉한 수백 명의 글을 매번 DB `JOIN`으로 긁어오면 읽기 지연이 폭증하고, 반대로 수천만 팔로워를 가진 유명인의 글까지 모두 미리 복제(Push)하면 쓰기 폭풍이 터진다. Push와 Pull의 하이브리드 균형점을 해부한다.",
    readingMinutes: 10,
    coreQuestion:
      "뉴스 피드 시스템은 왜 '쓰기 시점 복제(Fan-out on Write)'와 '읽기 시점 병합(Fan-out on Read)' 중 하나만 고집하지 않고 두 방식을 혼합할까?",
    conceptCards: [
      {
        label: "PATTERN 01 · PUSH",
        title: "Fan-out on Write (Push 모델)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "일반 유저가 글을 올리면 비동기 워커가 팔로워들의 Redis 피드 캐시(`feed:user:{id}`)에 `post_id`를 미리 밀어 넣습니다.",
        backendImpact:
          "팔로워별 독립 피드 타임라인이 미리 완성되어 있어, 피드 조회 시 복잡한 `JOIN` 없이 Redis `LRANGE/ZREVRANGE` 한 번으로 5ms 이내 응답이 가능합니다.",
      },
      {
        label: "PATTERN 02 · PULL",
        title: "Fan-out on Read (Pull 모델)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "팔로워가 수백만 명 이상인 유명인(Celebrity)은 글 작성 시 팔로워 캐시에 복제하지 않고, 유저가 피드를 열 때 실시간 병합합니다.",
        backendImpact:
          "유명인 1명의 포스팅이 수천만 건의 Redis 쓰기 I/O를 유발하는 Hot Key 쓰기 폭풍과 큐 적체를 막아줍니다.",
      },
      {
        label: "STORAGE · SLIM TIMELINE",
        title: "포스트 ID만 저장하는 경량 타임라인",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "피드 캐시(Redis List/ZSet)에는 게시글 본문이나 이미지 URL 전체가 아니라 `(post_id, author_id, timestamp)` 16~24바이트만 보관합니다.",
        backendImpact:
          "메모리 사용량을 수십 분의 1로 줄이고, 게시글 수정/삭제 시 수만 명의 피드 캐시를 일일이 고치지 않고 원본 캐시(Post Cache) 1곳만 갱신하면 됩니다.",
      },
      {
        label: "REALTIME · EDGE GATEWAY",
        title: "Stateful WebSocket / SSE 게이트웨이",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "실시간 채팅·알림을 위해 유저와 장기 커넥션을 맺는 Edge 서버와, 어느 서버에 어떤 유저가 붙어 있는지 매핑하는 Redis Pub/Sub 라우팅 레이어를 둡니다.",
        backendImpact:
          "수백만 동시 TCP 커넥션을 유지하려면 Linux `ulimit -n`(FD 한도) 확장과 `epoll` 기반 비동기 이벤트 루프 서버가 필수입니다.",
      },
    ],
    comparisonTable: {
      title: "피드 생성 모델(Push vs Pull vs Hybrid) 트레이드오프",
      headers: ["비교 항목", "Push (Fan-out on Write)", "Pull (Fan-out on Read)", "Hybrid (일반 Push + 유명인 Pull)"],
      rows: [
        [
          "읽기(Read) 지연",
          "매우 빠름 — O(1) 캐시 슬라이스 조회",
          "느림 — 팔로잉 수만큼 N-way 병합 필요",
          "빠름 — 대부분 캐시 직독 + 소수 유명인만 병합",
        ],
        [
          "쓰기(Write) 부하",
          "유명인 글 작성 시 수천만 회 쓰기 폭증",
          "가벼움 — 본인 타임라인 1건만 기록",
          "유명인 임계치(예: 팔로워 1만+)로 폭주 차단",
        ],
        [
          "비활성 유저 낭비",
          "접속 안 하는 휴면 유저 피드도 계속 갱신",
          "접속한 유저에 대해서만 계산 수행",
          "장기 미접속 유저는 Push 대상에서 제외(Pruning)",
        ],
        [
          "구현 복잡도",
          "낮음~중간 (비동기 큐 + Redis)",
          "낮음 (읽기 쿼리 최적화 필요)",
          "높음 — 랭킹/중복 제거/커서 페이징 병합 로직 필요",
        ],
      ],
    },
    kernelDeepDive: {
      title: "대규모 팬아웃 워커와 WebSocket 커넥션이 마주하는 인프라 한계",
      lead: "논리적으로는 단순한 `for follower in followers` 루프도 수백만 규모에서는 메모리, 네트워크, 그리고 커널 소켓 한계에 정면으로 부딪힙니다.",
      points: [
        {
          title: "1. 유명인 팬아웃 스파이크와 컨슈머 랙(Lag) 전염",
          detail:
            "팔로워 5,000만 명인 계정의 글을 Push 워커로 처리하면 Kafka 파티션 1개가 수십 분 동안 그 작업에 묶여, 방금 글을 올린 일반 유저의 피드 반영까지 함께 지연됩니다(Head-of-Line Blocking). 따라서 팔로워 수 임계치를 기준으로 유명인 계정을 Pull 전용 플래그로 격리하고, Push 워커도 청크 단위(예: 팔로워 1,000명씩 배치)로 메시지를 분할해야 합니다.",
        },
        {
          title: "2. Redis Pipeline과 메모리 상한(Max Timeline Length)",
          detail:
            "1,000명의 팔로워 Redis 키에 `LPUSH`를 1건씩 RTT로 보내면 `1,000 × 0.5ms = 500ms`가 걸리지만, Pipeline으로 묶으면 단일 네트워크 왕복으로 끝납니다. 동시에 모든 피드 캐시를 무한정 늘리지 않고 `LTRIM 0 999` 등으로 최근 1,000건만 유지해야 RAM OOM을 막을 수 있습니다(과거 글 스크롤 시에만 DB Fallback).",
        },
        {
          title: "3. 실시간 알림·채팅을 위한 100만 WebSocket 커넥션 메모리 계산",
          detail:
            "TCP 소켓 1개당 커널 송수신 버퍼(`rmem`/`wmem`)와 애플리케이션 유저 공간 버퍼를 합치면 대략 `16KB~64KB`가 소모됩니다. 서버 1대에 50만 커넥션을 유지하면 버퍼만으로 8~32GB RAM이 필요합니다. 따라서 채팅/알림 게이트웨이는 상태 비저장 API 서버와 분리해 수평 확장하고, 메시지 라우팅만 Redis Pub/Sub이나 NATS로 중계해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Hybrid Fan-out 피드 조회 및 쓰기 분기 로직",
      language: "go",
      code: `package feed

import "context"

const CelebrityThreshold = 10_000

func (s *FeedService) OnPostCreated(ctx context.Context, post Post) error {
	followerCount, err := s.graph.CountFollowers(ctx, post.AuthorID)
	if err != nil {
		return err
	}

	// 유명인은 Fan-out Write 생략 -> Author 전용 캐시에만 기록 (Pull 대상)
	if followerCount >= CelebrityThreshold {
		return s.cache.PushCelebrityPost(ctx, post.AuthorID, post.ID, post.CreatedAt)
	}

	// 일반 유저는 비동기 큐에 청크 단위로 팬아웃 작업 발행
	return s.queue.PublishFanoutChunks(ctx, post.AuthorID, post.ID, 1000)
}

func (s *FeedService) GetHomeFeed(ctx context.Context, userID string, limit int) ([]Post, error) {
	// 1. 내 Redis 타임라인(Push로 미리 적재된 일반 팔로잉 글) O(1) 조회
	pushedIDs, err := s.cache.GetUserTimeline(ctx, userID, limit)
	if err != nil {
		return nil, err
	}

	// 2. 내가 팔로우 중인 소수의 유명인 목록만 조회해 최신 글 실시간 병합(Pull)
	celebs, _ := s.graph.GetFollowedCelebrities(ctx, userID)
	celebIDs, _ := s.cache.FetchRecentPostsForAuthors(ctx, celebs, limit)

	// 3. K-way Merge (시간순/랭킹순 정렬) 후 Post 원본 일괄 Hydration (MGET)
	mergedIDs := mergeTopK(pushedIDs, celebIDs, limit)
	return s.postRepo.HydratePostsBatch(ctx, mergedIDs)
}`,
      explanation:
        "쓰기 시점에 팔로워 임계치(`CelebrityThreshold`)로 Push와 Pull을 가르고, 읽기 시점에는 미리 쌓인 Redis 타임라인과 소수 유명인의 최신 글만 K-way 병합한 뒤 마지막에 `MGET`으로 본문을 Hydration합니다.",
    },
    realWorldSystems: {
      title: "실제 소셜·메신저 플랫폼의 피드 및 실시간 전송 아키텍처",
      headers: ["플랫폼", "선택한 패턴", "핵심 엔지니어링 포인트"],
      rows: [
        [
          "X (구 Twitter) Home Timeline",
          "Hybrid Fan-out (Push + Celebrity Pull)",
          "일반 유저 트윗은 Redis 클러스터로 5초 내 팬아웃, 유명인 트윗은 읽기 시 병합",
        ],
        [
          "Instagram 피드",
          "Pre-computed 피드 + ML 랭킹 스코어링",
          "단순 시간순 대신 후보군(Push+Pull)을 모은 뒤 랭킹 서비스가 재정렬해 반환",
        ],
        [
          "Discord 실시간 채팅",
          "Elixir/Rust 기반 WebSocket 게이트웨이 + ScyllaDB",
          "메시지 브로드캐스트를 Guild(서버) 액터 단위로 격리하고 대용량 히스토리는 ScyllaDB 저장",
        ],
        [
          "Slack 알림 파이프라인",
          "일관성 해싱 기반 채널 샤드 + WebSocket Edge",
          "특정 워크스페이스/채널 트래픽을 전담 Edge 샤드로 매핑해 팬아웃 홉 수 최소화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Push 모델로 팔로워의 Redis 타임라인에 게시글 본문 JSON 전체(2KB)를 복사해 넣는 대신 `post_id`(8바이트)만 저장한 뒤 조회 시 본문을 합치는(Hydration) 이유는 무엇일까요?",
        hint: "1) 메모리 비용, 2) 작성자가 오타를 수정하거나 글을 삭제했을 때 무슨 일이 벌어질지 생각해 보세요.",
        answer:
          "첫째, 수백만 팔로워 캐시에 2KB 본문을 복제하면 RAM 비용이 수백 배로 치솟습니다. 둘째, 작성자가 글을 수정·삭제할 때 수백만 명의 피드 캐시를 전부 찾아 고치는 작업은 사실상 불가능합니다. `post_id`만 저장하면 원본 Post 캐시 1건만 삭제·수정해도 피드 조회 시 자동으로 반영됩니다.",
        backendTakeaway:
          "분산 캐시 설계의 원칙은 **인덱스(ID 목록)는 복제해 읽기를 빠르게 하고, 가변 본문(Entity)은 단일 키로 정규화해 일관성을 유지**하는 것입니다.",
      },
      {
        question:
          "유명인 A의 팔로워 수가 9,999명에서 10,001명으로 늘어 Push에서 Pull 대상으로 막 전환되었을 때, 전환 직후 팔로워들의 피드에 기존 글과 새 글이 누락되거나 중복되지 않으려면 어떤 처리가 필요할까요?",
        hint: "Pull 목록에 유명인 A를 등록하는 시점과 Push 타임라인에 이미 들어있는 옛날 글의 ID/타임스탬프 중복을 떠올려 보세요.",
        answer:
          "유명인 그래프 플래그(`is_celebrity = true`)가 켜진 시점 이후 글부터 Pull로 합치되, 전환 과도기에 Push 캐시와 Pull 결과에 동일한 `post_id`가 동시에 잡힐 수 있으므로 K-way 병합 단계에서 **`post_id` 기준 Set 중복 제거(Deduplication)**를 반드시 수행해야 합니다.",
        backendTakeaway:
          "하이브리드 전환 경계에서는 항상 중복과 경계 누락이 발생하므로, 병합 계층의 멱등적 중복 제거가 필수입니다.",
      },
    ],
    backToChapterId: "ch2-ticketing-feed",
  },
  {
    slug: "slide-05-url-shortener-snowflake",
    stageSlug: "stage-5-system-design",
    stageTitle: "Stage 5 · Real-World System Design",
    slideNumber: 5,
    imagePath: "/images/cs-slides/stage-5/slide-05.jpg",
    title: "Blueprint 3: URL 단축기 & 분산 고유 ID 생성기 (Snowflake)",
    subtitle:
      "중앙 DB `AUTO_INCREMENT`에 의존하면 샤딩 순간 ID가 충돌하거나 단일 병목이 된다. 64비트 Snowflake ID로 분산 환경에서 시간순 정렬 가능한 고유 ID를 찍어내고, Base62 인코딩과 301/302 리다이렉트를 설계한다.",
    readingMinutes: 10,
    coreQuestion:
      "왜 대규모 분산 시스템은 UUID v4(랜덤 128비트) 대신 굳이 비트 단위로 쪼갠 64비트 Snowflake ID를 만들고, URL 단축기에서는 `301`과 `302` 중 상황에 따라 다른 상태 코드를 돌려줄까?",
    conceptCards: [
      {
        label: "BIT LAYOUT · 64-BIT",
        title: "Snowflake 비트 구조 (1 + 41 + 10 + 12)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "1bit 부호(0) + 41bit 밀리초 타임스탬프(약 69년) + 10bit 데이터센터/머신 ID(1,024대) + 12bit 밀리초당 시퀀스(4,096개)로 구성됩니다.",
        backendImpact:
          "중앙 조율 DB 없이도 1,024개 노드가 각각 1ms마다 최대 4,096개, 즉 노드당 초당 약 409만 개의 충돌 없는 ID를 생성할 수 있습니다.",
      },
      {
        label: "ENCODING · BASE62",
        title: "Base62 (`0-9`, `a-z`, `A-Z`) 인코딩",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "64비트 정수를 62진법 문자열로 변환하면 최대 11자리, 7자리만 써도 `62^7 ≈ 3.5조` 개의 고유 단축 키를 표현할 수 있습니다.",
        backendImpact:
          "MD5/SHA256 앞 7자리를 잘라 쓰는 해시 방식과 달리, Snowflake 정수를 1:1 매핑하므로 해시 충돌 확인용 `SELECT` 쿼리 왕복이 전혀 필요 없습니다.",
      },
      {
        label: "HTTP · REDIRECT",
        title: "301 Permanent vs 302 Found",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "301은 브라우저/프록시가 원본 URL을 강하게 캐싱해 서버 재요청을 줄이고, 302는 매 클릭마다 단축기 서버를 경유하게 만듭니다.",
        backendImpact:
          "클릭 통계(Analytics), A/B 테스트, 악성 URL 실시간 차단이 필요하면 반드시 `302`를 써야 하며, 단순 정적 전달·서버 부하 최소화가 목적이면 `301`이 유리합니다.",
      },
      {
        label: "CACHE · READ-HEAVY",
        title: "Cache-Aside + Bloom Filter / Negative Cache",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "URL 단축기는 보통 읽기:쓰기가 100:1 이상이므로 인기 단축 키를 Redis에 캐싱하고, 존재하지 않는 키 공격은 빈 값 캐싱이나 Bloom Filter로 막습니다.",
        backendImpact:
          "랜덤 단축 키를 무작위로 찔러대는 Cache Penetration 공격이 들어와도 DB까지 쿼리가 뚫고 내려가는 것을 차단합니다.",
      },
    ],
    comparisonTable: {
      title: "분산 고유 ID 생성 전략 비교",
      headers: ["전략", "비트 크기 & 정렬성", "처리량 / 확장성", "단점 및 주의점"],
      rows: [
        [
          "DB `AUTO_INCREMENT` (단일/티켓 서버)",
          "64비트, 단조 증가(정렬 가능)",
          "낮음 — 단일 DB 락 경합 및 SPOF 위험",
          "멀티 마스터 확장 시 오프셋 관리가 번거롭고 네트워크 RTT 발생",
        ],
        [
          "UUID v4 (완전 랜덤)",
          "128비트, 무작위(정렬 불가)",
          "매우 높음 — 로컬 생성",
          "길이가 길고, B+Tree PK 삽입 시 랜덤 페이지 분할(Page Split)로 DB 성능 급락",
        ],
        [
          "Snowflake (Twitter 방식)",
          "64비트, 시간순 대략 정렬(K-ordered)",
          "매우 높음 — 노드 독립 로컬 생성",
          "NTP 시계 역행(Clock Skew) 방어와 Machine ID 할당 관리(ZooKeeper/etcd) 필요",
        ],
        [
          "UUID v7 (RFC 9562)",
          "128비트, 앞 48비트 타임스탬프 정렬",
          "매우 높음 — 로컬 생성",
          "64비트 BIGINT 대비 2배 공간(16B)을 쓰며 Base62 단축 URL은 길어짐",
        ],
      ],
    },
    kernelDeepDive: {
      title: "B+Tree 인덱스 물리학과 NTP 시계 역행(Clock Skew)의 함정",
      lead: "64비트 ID의 비트 배치는 단순 취향이 아니라 디스크 B+Tree 페이지 지역성과 분산 노드 시계 오차를 견디기 위한 정교한 타협입니다.",
      points: [
        {
          title: "1. 왜 UUID v4를 MySQL InnoDB PK로 쓰면 디스크 I/O가 터질까?",
          detail:
            "InnoDB의 Clustered Index(PK)는 데이터 행 자체를 PK 순서로 16KB B+Tree 페이지에 물리적으로 정렬해 저장합니다. Snowflake처럼 시간순으로 증가하는 ID는 항상 트리의 맨 오른쪽 리프 페이지(Buffer Pool에 상주하는 핫 페이지)에 순차 추가(Append)됩니다. 반면 UUID v4는 매 INSERT마다 트리 전체의 무작위 페이지를 찔러 Buffer Pool 캐시 미스와 잦은 Page Split, Write Amplification을 유발합니다.",
        },
        {
          title: "2. NTP 동기화로 인한 Clock Skew(시계 역행)와 ID 충돌",
          detail:
            "리눅스 서버의 `ntpd`나 `chronyd`가 드리프트된 시스템 시계를 뒤로 몇 밀리초 당겨 맞추면, Snowflake 노드가 방금 생성한 타임스탬프보다 과거 시간을 다시 밟으면서 같은 시퀀스 번호를 재발급할 수 있습니다. 따라서 생성기 내부에 `lastTimestamp`를 기억해 두고, `now < lastTimestamp`가 감지되면 역행 폭이 작을 때(예: 5ms 이하)는 해당 시간까지 spin-wait하거나, 클 때는 에러를 던져 노드 헬스를 격리해야 합니다.",
        },
        {
          title: "3. 12비트 시퀀스 고갈과 타임스탬프 스레드 경합",
          detail:
            "같은 1ms 안에 4,096개(`0~4095`)를 초과해 발급 요청이 오면 `sequence = (sequence + 1) & 4095`가 `0`으로 래핑(Overflow)됩니다. 이때 즉시 다음 밀리초(`now > lastTimestamp`)가 될 때까지 루프로 대기해야 같은 밀리초 내 중복 ID를 막을 수 있습니다. 또한 10비트 Machine ID는 컨테이너 오토스케일링 환경에서 중복되지 않도록 Redis/etcd 임대(Lease)로 동적 할당하는 것이 안전합니다.",
        },
      ],
    },
    codeExample: {
      title: "Clock Skew 방어가 포함된 64비트 Snowflake + Base62 생성기",
      language: "go",
      code: `package idgen

import (
	"errors"
	"sync"
	"time"
)

const (
	customEpoch   int64 = 1704067200000 // 2024-01-01T00:00:00Z
	nodeBits      uint8 = 10
	seqBits       uint8 = 12
	maxSeq        int64 = (1 << seqBits) - 1
	base62Chars         = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
)

type Snowflake struct {
	mu      sync.Mutex
	nodeID  int64
	lastTs  int64
	seq     int64
}

func (s *Snowflake) NextID() (int64, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	now := time.Now().UnixMilli()
	if now < s.lastTs {
		// NTP 시계 역행 감지: 치명적 중복 방지를 위해 즉시 차단
		return 0, errors.New("clock moved backwards, refusing to generate id")
	}

	if now == s.lastTs {
		s.seq = (s.seq + 1) & maxSeq
		if s.seq == 0 { // 1ms 내 4096개 소진 시 다음 ms까지 대기
			for now <= s.lastTs {
				now = time.Now().UnixMilli()
			}
		}
	} else {
		s.seq = 0
	}

	s.lastTs = now
	return ((now - customEpoch) << (nodeBits + seqBits)) | (s.nodeID << seqBits) | s.seq, nil
}

func EncodeBase62(id int64) string {
	if id == 0 {
		return "0"
	}
	var buf [11]byte
	i := len(buf)
	for id > 0 {
		i--
		buf[i] = base62Chars[id%62]
		id /= 62
	}
	return string(buf[i:])
}`,
      explanation:
        "비트 시프트로 64비트 정수를 조합하되, `now < s.lastTs` 시계 역행 체크와 `s.seq == 0` 밀리초 대기 두 가지 안전장치를 반드시 넣어야 분산 환경에서 유일성이 깨지지 않습니다.",
    },
    realWorldSystems: {
      title: "실무 분산 ID와 URL 단축기의 적용 사례",
      headers: ["시스템", "ID / 인코딩 전략", "설계 포인트"],
      rows: [
        [
          "Twitter Snowflake / Discord",
          "64비트 타임스탬프 기반 Snowflake",
          "메시지 ID 자체에 생성 시각이 들어 있어 별도 `created_at` 인덱스 없이 범위 조회 가능",
        ],
        [
          "Instagram Sharded ID",
          "PostgreSQL PL/pgSQL 기반 64비트 ID",
          "41bit 시간 + 13bit 논리 샤드 ID + 10bit 시퀀스로 샤드 라우팅 정보까지 ID에 내장",
        ],
        [
          "Bitly 단축 URL",
          "Base62 인코딩 + 301/302 선택적 라우팅",
          "링크 클릭 분석 대시보드 제공을 위해 302 경유 및 비동기 Kafka 클릭 로그 적재",
        ],
        [
          "Sonyflake",
          "10ms 단위 타임스탬프(39bit) + 16bit 머신 ID",
          "수명 174년, 최대 65,536대 노드 지원(컨테이너 대규모 플릿에 유리)",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "단축 URL을 추측해 순차 크롤링하는 것을 막으려고 `Snowflake ID`의 하위 비트를 예측하기 어렵게 바꾸고 싶습니다. 그렇다고 완전 랜덤 UUID로 바꾸지 않고 64비트 정렬성도 어느 정도 유지하려면 어떤 기법을 쓸 수 있을까요?",
        hint: "Snowflake ID를 만든 뒤 Feistel 치환이나 Secret Salt 기반 가역 치환(Bijection)을 단축 문자열 쪽에만 적용하는 방법을 생각해 보세요.",
        answer:
          "DB 내부 PK는 순수 Snowflake ID로 유지해 B+Tree 순차 삽입 성능을 지키고, 외부에 노출하는 Base62 문자열만 **가역 정수 치환(Format-Preserving Encryption / Feistel Cipher)**으로 섞어 인코딩한 뒤 조회 시 역치환해 PK로 찾으면 보안성과 DB 성능을 둘 다 챙길 수 있습니다.",
        backendTakeaway:
          "내부 스토리지 정렬 키(DB PK)와 외부 노출 식별자(Public Slug)의 역할을 분리하면 B+Tree 성능과 예측 불가능성을 동시에 얻습니다.",
      },
      {
        question:
          "URL 단축기에서 마케팅 캠페인용 링크에 `301 Moved Permanently`를 잘못 적용했다가, 1시간 뒤 도착 URL 오타를 발견해 DB를 수정했습니다. 왜 기존 클릭 유저들이 계속 옛날 오타 페이지로 이동할까요?",
        hint: "301 상태 코드를 받은 브라우저와 중간 CDN이 다음 요청 때 단축기 서버에 다시 물어볼지 생각해 보세요.",
        answer:
          "`301`은 영구 이동을 의미하므로 브라우저와 중간 프록시가 리다이렉트 결과를 로컬에 장기간 캐싱합니다. 따라서 서버 DB를 고쳐도 이미 301을 받은 유저는 단축기 서버에 재요청조차 하지 않고 예전 URL로 직행합니다. 목적지 변경이나 클릭 트래킹이 필요하면 반드시 `302`와 `Cache-Control: private, no-store`를 조합해야 합니다.",
        backendTakeaway:
          "HTTP 상태 코드 하나(`301` vs `302`)가 캐시 무효화 가능 여부와 비즈니스 통계 수집 가능성을 결정합니다.",
      },
    ],
    backToChapterId: "ch3-url-ratelimiter",
  },
  {
    slug: "slide-06-distributed-rate-limiter",
    stageSlug: "stage-5-system-design",
    stageTitle: "Stage 5 · Real-World System Design",
    slideNumber: 6,
    imagePath: "/images/cs-slides/stage-5/slide-06.jpg",
    title: "Blueprint 4: 분산 API Rate Limiter & API Gateway",
    subtitle:
      "API Gateway가 10대로 늘어나면 인메모리 카운터는 10배로 뚫린다. Redis + Lua Script로 분산 원자성을 보장하고, Redis가 죽어도 API 전체가 죽지 않도록 Fail-Open + Circuit Breaker를 설계한다.",
    readingMinutes: 10,
    coreQuestion:
      "여러 대의 API Gateway 인스턴스가 Redis를 공유해 처리율을 제한할 때, 단순 `GET` 후 `SET` 코드가 왜 경쟁 상태에 빠지며 Redis 장애 시 왜 `Fail-Close`가 아닌 `Fail-Open`을 택할까?",
    conceptCards: [
      {
        label: "ALGORITHM · TOKEN BUCKET",
        title: "Token Bucket vs Sliding Window",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Token Bucket은 일정 속도로 토큰을 채우며 버스트 트래픽을 허용하고, Sliding Window Log/Counter는 경계 스파이크(Boundary Burst)를 정밀하게 막습니다.",
        backendImpact:
          "고객/API 키별로 독립된 버킷 상태(토큰 수 + 마지막 리필 시각) 2개 필드만 저장하면 되므로 메모리 효율이 뛰어나 실무 게이트웨이 표준으로 쓰입니다.",
      },
      {
        label: "ATOMICITY · LUA SCRIPT",
        title: "Redis Lua Script 싱글 스레드 원자 실행",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Redis는 Lua Script 하나를 실행하는 동안 다른 명령이 끼어들지 못하므로 `현재 토큰 조회 → 경과 시간 리필 → 차감 → TTL 갱신`을 1번의 RTT로 원자 처리합니다.",
        backendImpact:
          "`GET`/`SET` 2번의 네트워크 왕복과 Race Condition을 동시에 제거해 초당 수십만 건의 게이트웨이 체크를 1ms 이내로 처리합니다.",
      },
      {
        label: "RESILIENCE · FAIL-OPEN",
        title: "Fail-Open + Circuit Breaker 폴백",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Rate Limiter용 Redis 클러스터가 타임아웃이나 장애에 빠지면 Circuit Breaker가 열리고 요청을 차단하지 않고 통과(Fail-Open)시킵니다.",
        backendImpact:
          "트래픽 보호 보조 장치(Rate Limiter)의 장애가 전체 프로덕션 API의 500 장애(SPOF)로 번지는 주객전도를 막습니다.",
      },
      {
        label: "HEADERS · BACKPRESSURE",
        title: "HTTP 429 & `Retry-After` 표준 헤더",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "한도를 넘긴 요청에는 `429 Too Many Requests`와 함께 `X-RateLimit-Remaining`, `Retry-After` 헤더를 내려 클라이언트가 백오프하도록 유도합니다.",
        backendImpact:
          "잘 동작하는 SDK/클라이언트가 무작정 즉시 재시도해 서버 부하를 2배로 키우는 Retry Storm을 예방합니다.",
      },
    ],
    comparisonTable: {
      title: "Rate Limiting 알고리즘 4종 비교",
      headers: ["알고리즘", "메모리 사용량", "경계 스파이크(Boundary Burst)", "실무 적합도"],
      rows: [
        [
          "Token Bucket",
          "매우 낮음 (키당 토큰 수 + 타임스탬프)",
          "일정 크기(Bucket Capacity) 버스트 의도적 허용",
          "API Gateway 표준 (AWS API GW, Stripe, Envoy)",
        ],
        [
          "Leaky Bucket (Queue)",
          "큐 크기에 비례",
          "일정 출력 속도로 완전히 평탄화(Shaping)",
          "백엔드 보호가 최우선인 다운스트림 연동/결제",
        ],
        [
          "Fixed Window Counter",
          "매우 낮음 (분 단위 키 + 카운터)",
          "분 경계(59초~01초)에 허용치 2배 폭주 허용",
          "단순 로그인 시도 횟수 제한 등 비정밀 용도",
        ],
        [
          "Sliding Window Counter",
          "낮음 (직전 윈도우 + 현재 윈도우 가중치)",
          "경계 폭주 근사치로 효과적 완화",
          "엄격한 분당 과금·쿼터(Quota) 정책",
        ],
      ],
    },
    kernelDeepDive: {
      title: "분산 게이트웨이의 시간 동기화, Lua 블로킹, 그리고 L1 로컬 캐시",
      lead: "Redis Lua Script가 만능처럼 보이지만, Redis 클러스터 환경의 타임스탬프와 싱글 스레드 점유 특성을 이해하지 못하면 예상치 못한 버그를 만납니다.",
      points: [
        {
          title: "1. Redis 클러스터 시간 vs 게이트웨이 시간 (`redis.call('TIME')` vs `ARGV`)",
          detail:
            "게이트웨이 서버 A와 B의 시스템 시계가 몇 백 ms 어긋나 있으면 Token Bucket 리필 계산이 흔들립니다. 가능하면 Lua 내부에서 Redis 서버의 단일 시계(`redis.call('TIME')`)를 쓰거나, 게이트웨이에서 넘기는 타임스탬프가 `last_refill`보다 작을 때 `math.max(0, now - last_refill)`로 음수 리필을 방어해야 합니다.",
        },
        {
          title: "2. Redis Cluster 키 슬롯 규칙(Hash Tag `{user_id}`)",
          detail:
            "Lua Script 안에서 여러 키를 동시에 다룰 때는 모든 키가 같은 Redis 샤드(Hash Slot)에 있어야 `CROSSSLOT` 에러가 나지 않습니다. Rate Limiter 키를 `rl:{user_123}:tokens`처럼 중괄호 Hash Tag로 묶거나, 아예 Hash 1개(`HSET rl:user_123 tokens ... ts ...`)에 두 필드를 같이 담아 단일 키 연산으로 끝내는 편이 훨씬 깔끔합니다.",
        },
        {
          title: "3. 초고트래픽 구간에서의 2-Tier (Local L1 + Redis Sync) 하이브리드",
          detail:
            "초당 50만 요청이 들어오는 Edge Gateway가 매 요청마다 중앙 Redis를 동기 호출하면 네트워크 비용과 Redis CPU가 부담됩니다. 이때는 각 게이트웨이 메모리에 100ms 단위 로컬 배치 토큰을 미리 할당받거나(Batch Token Lease), 평소엔 Redis를 쓰되 Circuit Breaker Open 시 로컬 메모리 Token Bucket으로 한시 폴백하는 2단 구성을 씁니다.",
        },
      ],
    },
    codeExample: {
      title: "Redis Hash + Lua Script 기반 원자적 Token Bucket 처리율 제한기",
      language: "lua",
      code: `-- KEYS[1]: "rl:{user_id}"
-- ARGV[1]: capacity (최대 버스트 용량)
-- ARGV[2]: refill_rate_per_sec (초당 충전 토큰 수)
-- ARGV[3]: now_ms (현재 타임스탬프 ms)
-- ARGV[4]: requested (차감 요청 토큰 수, 보통 1)

local key = KEYS[1]
local capacity = tonumber(ARGV[1])
local rate = tonumber(ARGV[2])
local now_ms = tonumber(ARGV[3])
local requested = tonumber(ARGV[4])

local data = redis.call("HMGET", key, "tokens", "last_ms")
local tokens = tonumber(data[1])
local last_ms = tonumber(data[2])

if tokens == nil then
  tokens = capacity
  last_ms = now_ms
else
  local elapsed_sec = math.max(0, now_ms - last_ms) / 1000.0
  tokens = math.min(capacity, tokens + elapsed_sec * rate)
  last_ms = now_ms
end

local allowed = 0
if tokens >= requested then
  tokens = tokens - requested
  allowed = 1
end

redis.call("HSET", key, "tokens", tokens, "last_ms", last_ms)
-- 버킷이 가득 찰 때까지의 시간 * 2 만큼 TTL을 두어 비활성 키 자동 정리
local ttl_sec = math.ceil((capacity / rate) * 2)
redis.call("EXPIRE", key, math.max(ttl_sec, 60))

return { allowed, math.floor(tokens) }`,
      explanation:
        "`HMGET`과 `HSET`으로 단일 Redis Hash 키 안에 토큰 수와 마지막 갱신 시각을 함께 관리합니다. Lua Script 전체가 Redis 싱글 스레드에서 인터럽트 없이 실행되므로 분산 환경에서도 초과 허용(Over-admission)이 발생하지 않습니다.",
    },
    realWorldSystems: {
      title: "프로덕션 API Gateway 및 대규모 서비스의 Rate Limiter 구현",
      headers: ["제품 / 기업", "구현 방식", "핵심 특징"],
      rows: [
        [
          "Envoy / Istio Rate Limit",
          "로컬 L1 + gRPC 글로벌 Redis 서비스",
          "실시간 설정 리로드, Fail-Open 옵션(`failure_mode_deny: false`) 기본 제공",
        ],
        [
          "Stripe API Rate Limiter",
          "Redis 기반 Token Bucket + Concurrency Limiter",
          "초당 요청 제한뿐 아니라 동시 처리 중 요청 수(In-flight)도 별도 제한",
        ],
        [
          "Cloudflare WAF / Edge",
          "Anycast Edge 노드 로컬 메모리 + 비동기 상태 전파",
          "중앙 Redis RTT 없이 Edge 단에서 수백만 PPS DDoS/봇 트래픽 즉시 드롭",
        ],
        [
          "Kong Gateway Rate Limiting",
          "Local / Redis / Cluster 동기화 정책 선택",
          "정책 중요도에 따라 로컬 근사 제한과 Redis 정밀 제한을 라우트별로 선택",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Rate Limiter를 구현할 때 Redis `INCR` 명령으로 카운터를 올린 뒤 별도 네트워크 요청으로 `EXPIRE`를 호출하는 패턴이 위험한 이유는 무엇일까요?",
        hint: "`INCR`은 성공했는데 바로 다음 `EXPIRE` 호출 직전에 애플리케이션 프로세스가 죽으면 그 키는 어떻게 될까요?",
        answer:
          "`INCR`과 `EXPIRE` 사이에 장애가 나면 만료 시간(TTL)이 없는 영구 키가 생겨, 해당 유저는 서버 재시작 전까지 영원히 차단되는 버그가 발생합니다. 반드시 Lua Script 내부에서 원자적으로 실행하거나 `SET key val EX ttl NX` 같은 단일 원자 명령을 써야 합니다.",
        backendTakeaway:
          "두 개 이상의 Redis 상태 변경 명령이 하나의 불변식(Invariant)을 이룬다면 무조건 Lua Script로 묶어야 부분 실패를 막습니다.",
      },
      {
        question:
          "로그인 브루트포스 방어용 Rate Limiter와 일반 상품 목록 조회 API용 Rate Limiter는 Redis 장애 시 장애 대응 정책(Fail-Open vs Fail-Close)이 달라야 할까요?",
        hint: "보안 인증 API가 무제한 열렸을 때의 피해 vs 일반 서비스 전체가 멈췄을 때의 피해를 비교해 보세요.",
        answer:
          "네, 달라야 합니다. 일반 조회/주문 API는 가용성이 최우선이므로 **Fail-Open**(통과 + 로컬 서킷 브레이커)이 맞지만, OTP 검증·비밀번호 재설정·송금 한도처럼 보안/금전 사고로 직결되는 엔드포인트는 **로컬 인메모리 보수적 제한으로 전환하거나 Fail-Close**로 방어하는 것이 안전합니다.",
        backendTakeaway:
          "Fail-Open은 기본값이지만 절대 교리가 아니며, 엔드포인트의 보안 위험도에 따라 정책을 분리해야 합니다.",
      },
    ],
    backToChapterId: "ch3-url-ratelimiter",
  },
  {
    slug: "slide-07-autocomplete-trie-leaderboard",
    stageSlug: "stage-5-system-design",
    stageTitle: "Stage 5 · Real-World System Design",
    slideNumber: 7,
    imagePath: "/images/cs-slides/stage-5/slide-07.jpg",
    title: "Blueprint 5: 실시간 검색 자동완성(Trie) & 대규모 리더보드(Redis ZSet)",
    subtitle:
      "사용자가 키보드를 한 글자 누를 때마다 50ms 이내에 상위 10개 추천어를 뽑고, 수천만 플레이어 중 내 순위를 `O(log N)`으로 계산한다. Trie 노드 캐싱(Read 최적화)과 SkipList 기반 Redis ZSet의 내부 메커니즘을 파헤친다.",
    readingMinutes: 10,
    coreQuestion:
      "검색 자동완성에서 왜 매 검색어 입력마다 Trie 가중치를 실시간 수정하지 않고 배치 스왑을 쓰며, Redis Sorted Set은 어떻게 `O(1)` 점수 조회와 `O(log N)` 순위 계산을 동시에 해낼까?",
    conceptCards: [
      {
        label: "DATA STRUCTURE · TRIE",
        title: "Top-K 캐싱 Trie (Prefix Tree)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "각 문자 노드에 해당 접두사(Prefix)의 인기 검색어 Top-K 리스트를 미리 캐싱해, 탐색 시 하위 트리를 DFS로 순회하지 않고 O(L)에 끝냅니다(L=입력 길이).",
        backendImpact:
          "글자 수 L(보통 1~20자)만큼 포인터만 따라가면 즉시 Top-K가 나오므로, 전체 검색어 수가 1억 개여도 조회 지연은 상수 시간(O(1)에 수렴)을 유지합니다.",
      },
      {
        label: "WRITE PATH · BATCH SWAP",
        title: "검색 로그 집계 + 비동기 스냅샷 스왑",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "실시간 검색 로그는 Kafka/ClickHouse로 비동기 적재하고, 주기적(예: 15분/1시간) 배치 워커가 새 Trie 스냅샷을 빌드해 읽기 전용 Trie를 무중단 교체합니다.",
        backendImpact:
          "읽기 경로에서 쓰기 락(Lock Contention)을 완전히 제거해 초당 수십만 건의 타이핑 자동완성 요청을 락 없이 처리할 수 있습니다.",
      },
      {
        label: "DATA STRUCTURE · ZSET",
        title: "Redis ZSet (Hash Table + SkipList)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Redis Sorted Set은 내부적으로 멤버→점수 조회용 Hash Table(`O(1)`)과 점수순 정렬·순위 계산용 Multi-level SkipList(`O(log N)`) 두 자료구조를 함께 유지합니다.",
        backendImpact:
          "게이밍 리더보드에서 `ZINCRBY`(점수 갱신), `ZREVRANK`(내 순위), `ZREVRANGE`(Top 100)를 모두 수 밀리초 이내로 처리합니다.",
      },
      {
        label: "SHARDING · LEADERBOARD",
        title: "대규모 리더보드 점수 범위 샤딩",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "유저가 수천만 명을 넘어 단일 Redis 메모리/CPU가 한계에 달하면, 점수 구간별 버킷(Bucket)이나 해시 샤딩 + Top-K 병합으로 랭킹을 분산합니다.",
        backendImpact:
          "예컨대 전체 100만~1억 명 중 상위 1%만 고정밀 ZSet에 두고 하위 구간은 점수대별 히스토그램으로 근사 순위를 계산해 비용을 대폭 줄입니다.",
      },
    ],
    comparisonTable: {
      title: "자동완성 및 리더보드 자료구조 선택 비교",
      headers: ["용도", "대안 기술", "시간 복잡도 / 지연", "한계 및 선택 기준"],
      rows: [
        [
          "자동완성",
          "RDBMS `LIKE 'app%'`",
          "O(log N + K), 디스크/락 부담",
          "타이핑마다 DB 쿼리가 날아가고 인기순 정렬(Filesort)이 겹치면 즉시 장애",
        ],
        [
          "자동완성",
          "Elasticsearch Completion Suggester (FST)",
          "O(L), 인메모리 FST 그래프",
          "오타 교정(Fuzzy)과 형태소 분석까지 한 번에 필요할 때 적합",
        ],
        [
          "자동완성",
          "전용 Top-K Trie 서버 + CDN Edge 캐싱",
          "O(L) (~1ms 메모리 직독)",
          "극단적 저지연과 높은 QPS에 최적 (인기 1~3글자 접두사는 CDN 캐싱)",
        ],
        [
          "리더보드",
          "RDBMS `ORDER BY score DESC`",
          "O(N log N) 또는 인덱스 스캔",
          "`OFFSET 500000` 같은 내 순위(`RANK()`) 계산 시 매번 수십만 행 카운트 필요",
        ],
        [
          "리더보드",
          "Redis Sorted Set (`ZSET`)",
          "`ZREVRANK`: O(log N) (span 카운트)",
          "SkipList 노드에 `span` 길이를 저장해 중간 순위를 건너뛰며 O(log N) 계산",
        ],
      ],
    },
    kernelDeepDive: {
      title: "Trie 메모리 압축, SkipList `span` 포인터, 그리고 동점자 타이브레이커",
      lead: "교과서 속 Trie와 Redis ZSet을 그대로 프로덕션에 올리면 메모리 파편화와 동점자 정렬 오류를 겪게 됩니다.",
      points: [
        {
          title: "1. Redis ZSet이 B-Tree 대신 SkipList를 쓰고 O(log N) 순위를 내는 원리",
          detail:
            "Red-Black Tree나 AVL Tree 같은 균형 이진 트리는 동시/범위 스캔(`ZRANGE`)과 구현 복잡도에서 불리한 면이 있습니다. Redis SkipList는 연결 리스트 위에 확률적(p=0.25) 고속도로 레벨을 쌓고, 각 포인터마다 **건너뛴 노드 개수(`span`)**를 함께 기록합니다. 덕분에 특정 점수의 노드를 찾아 내려오면서 지나친 `span`을 더하기만 하면 `ZREVRANK`가 정확히 `O(log N)`에 계산됩니다.",
        },
        {
          title: "2. 64비트 IEEE-754 부동소수점 정밀도와 동점자(Tie-breaker) 함정",
          detail:
            "Redis ZSet의 score는 `double`(64비트 부동소수점)이므로 가수부 53비트(`≈ 9 × 10^15`)까지만 정수를 손실 없이 표현합니다. 게임 랭킹에서 동점자일 때 '먼저 달성한 유저가 높은 순위'를 주려면, `score`를 53비트 한도 내에서 `실제점수 * 10^7 + (MAX_TS - 달성시각_초)` 형태로 비트/자릿수 패킹해 단일 `double` 값으로 넣어야 합니다.",
        },
        {
          title: "3. Trie 메모리 폭발 방지: Radix Tree(Path Compression) & Prefix 상한",
          detail:
            "유니코드/한글 자모 단위로 일반 Trie를 만들면 노드 포인터 오버헤드 때문에 실제 문자열 크기의 10~20배 메모리를 먹습니다. 실무에서는 자식이 1개뿐인 경로를 하나로 합치는 **Radix Tree(Patricia Trie)**로 압축하고, 자동완성 최대 접두사 길이를 30~50자로 제한하며, 클라이언트에 `Debounce(150ms)` + `1~2글자 CDN 캐싱`을 조합해 트래픽을 70% 이상 줄입니다.",
        },
      ],
    },
    codeExample: {
      title: "동점자 우선순위를 반영한 Redis ZSet 리더보드 및 Top-K Trie 조회",
      language: "typescript",
      code: `import type Redis from "ioredis";

// IEEE-754 double 안전 정수 범위(2^53 - 1 ≈ 9e15) 내에서 점수 + 시간 패킹
// 정수 점수 최대 1e8, 타임스탬프 오프셋 1e7 (약 115일, 혹은 epoch 기준 조정)
const TIME_SCALE = 10_000_000;
const MAX_EPOCH_WINDOW = 9_999_999;

export function packLeaderboardScore(points: number, achievedAtSec: number): number {
  const tieBreaker = MAX_EPOCH_WINDOW - (achievedAtSec % TIME_SCALE);
  return points * TIME_SCALE + tieBreaker;
}

export async function updateAndFetchRank(
  redis: Redis,
  seasonKey: string,
  userId: string,
  points: number,
  nowSec: number
) {
  const packedScore = packLeaderboardScore(points, nowSec);
  // Hash Table + SkipList 동시 갱신 O(log N)
  await redis.zadd(seasonKey, packedScore, userId);

  const [rankZeroBased, topPlayers] = await Promise.all([
    redis.zrevrank(seasonKey, userId),
    redis.zrevrange(seasonKey, 0, 9, "WITHSCORES"),
  ]);

  return {
    rank: rankZeroBased !== null ? rankZeroBased + 1 : null,
    topPlayers,
  };
}`,
      explanation:
        "Redis ZSet은 동점자일 때 사전순(Lexicographical)으로 정렬하므로, 먼저 달성한 유저를 상위로 올리려면 `(점수 * SCALE) + (역순 타임스탬프)`를 53비트 정밀도 한계 안에서 패킹해야 합니다.",
    },
    realWorldSystems: {
      title: "실무 검색 자동완성 및 대규모 랭킹 시스템 사례",
      headers: ["서비스 / 시스템", "핵심 기술 선택", "성능·확장 포인트"],
      rows: [
        [
          "Google Search 자동완성",
          "샤딩된 인메모리 Trie + Edge 지역 캐시",
          "1~2글자 인기 접두사는 Edge에서 바로 응답하고, 긴 쿼리만 샤드 Trie로 라우팅",
        ],
        [
          "한국어/자모 검색기",
          "초성/자모 분해 + Radix Tree / ES FST",
          "`ㅅㅌㅂㅅ` 같은 초성 입력과 오타 허용(Levenshtein)을 인덱스 전처리로 해결",
        ],
        [
          "리그 오브 레전드 / 배틀그라운드 랭킹",
          "Redis ZSet + 티어별 점수 버킷 샤딩",
          "최상위 챌린저 구간만 실시간 ZSet으로 관리하고 하위 티어는 버킷 배치 집계",
        ],
        [
          "커머스 실시간 인기 검색어",
          "Kafka 로그 집계 + 5분 슬라이딩 윈도우 배치",
          "어뷰징(단일 IP 반복 검색) 필터링 후 Trie/ZSet 스냅샷 원자 교체",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "검색창 자동완성에서 '이재용'이나 '대통령' 같은 특정 민감 키워드·금칙어를 즉시 차단해야 할 때, 배치 스왑 주기(1시간)를 기다리지 않고 즉각 반영하려면 어떻게 설계할까요?",
        hint: "Trie 스냅샷 자체를 실시간으로 고치는 대신, 응답 직전/직후 레이어에 무엇을 둘 수 있을까요?",
        answer:
          "Trie는 읽기 전용 불변 스냅샷으로 두고, **고속 인메모리 Blocklist(Filter 레이어)**를 Trie 앞뒤에 둡니다. 운영자가 금칙어를 등록하면 Pub/Sub으로 모든 자동완성 노드의 작은 Set/Aho-Corasick 필터만 즉시 갱신해 Top-K 결과에서 걸러내고, 다음 배치 빌드시 Trie에서 영구 제거합니다.",
        backendTakeaway:
          "불변 스냅샷 구조(높은 처리량)와 동적 필터 레이어(즉시 반영)를 분리하면 성능과 운영 민첩성을 동시에 얻습니다.",
      },
      {
        question:
          "1억 명의 유저가 참여하는 글로벌 이벤트 리더보드에서 단일 Redis ZSet에 1억 개의 멤버를 다 넣으면 어떤 문제가 생기며, 유저가 '내 순위(예: 45,210,300위)'만 알면 될 때 어떻게 해결할 수 있을까요?",
        hint: "단일 Redis 인스턴스 메모리(약 1억 멤버 × ~100B ≈ 10GB+)와 `ZREVRANK` 트래픽 집중, 그리고 '정확한 등수' 대신 '점수 버킷별 인원수 합산'을 떠올려 보세요.",
        answer:
          "단일 ZSet은 메모리와 싱글 스레드 CPU 병목이 됩니다. 해법은 **Top-K(예: 상위 1만 명)만 고정밀 Redis ZSet**에 유지하고, 나머지 9,999만 명은 점수 구간(예: 0~100점, 101~200점…)별 카운터 히스토그램(또는 샤딩된 10개 ZSet의 구간 합산)을 이용해 자기보다 높은 점수 버킷의 인원수를 더해 순위를 계산하는 것입니다.",
        backendTakeaway:
          "모든 유저에게 동일한 정밀도의 전역 정렬 자료구조를 강제하기보다, 도메인 요구(상위 랭커 vs 일반 참가자)에 맞춰 자료구조를 계층화해야 합니다.",
      },
    ],
    backToChapterId: "ch4-search-media-matrix",
  },
  {
    slug: "slide-08-media-streaming-presigned-hls",
    stageSlug: "stage-5-system-design",
    stageTitle: "Stage 5 · Real-World System Design",
    slideNumber: 8,
    imagePath: "/images/cs-slides/stage-5/slide-08.jpg",
    title: "Blueprint 6: 대용량 미디어 스트리밍 & 파일 업로드 파이프라인",
    subtitle:
      "2GB 동영상이 API 서버를 통과하면 워커 스레드와 NIC가 순식간에 마비된다. S3 Presigned URL로 Data Plane을 우회하고, Kafka + DAG 비동기 트랜스코딩 파이프라인과 HLS 적응형 스트리밍(`.m3u8`/`.ts`)으로 CDN 전송을 완성한다.",
    readingMinutes: 10,
    coreQuestion:
      "왜 대용량 파일 업로드와 동영상 스트리밍에서는 백엔드 API 서버가 절대 바이너리 데이터를 직접 중계(Proxy)하지 않고, 굳이 여러 해상도의 작은 조각(`.ts`/`.m4s`)으로 쪼개서 배포할까?",
    conceptCards: [
      {
        label: "DATA PLANE · DIRECT UPLOAD",
        title: "S3 Presigned URL + Multipart Upload",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "API 서버는 서명된 업로드 URL(권한·크기·MIME·만료시간 제한)만 발급하고, 클라이언트는 5~10MB 청크 단위로 S3에 직접 병렬 업로드합니다.",
        backendImpact:
          "API 서버의 메모리·대역폭·스레드 고갈을 없애고, 모바일 네트워크가 끊겨도 실패한 청크(Part)만 재전송(Resume)할 수 있습니다.",
      },
      {
        label: "TRANSCODING · DAG PIPELINE",
        title: "Kafka + DAG 병렬 인코딩 워커",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "S3 업로드 완료 이벤트가 Kafka로 들어오면 DAG 오케스트레이터가 영상을 쪼개(GOP 단위 Split) 1080p/720p/480p/Audio 워커로 병렬 분산 인코딩합니다.",
        backendImpact:
          "1시간짜리 4K 영상을 단일 서버에서 통째로 인코딩하면 수 시간이 걸리지만, 10초 세그먼트 단위로 쪼개 병렬 처리하면 수 분 내 스트리밍 준비가 끝납니다.",
      },
      {
        label: "STREAMING · ABR HLS/DASH",
        title: "HLS (`.m3u8` + `.ts`) 적응형 비트레이트(ABR)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "재생목록 매니페스트(`.m3u8`)와 2~6초짜리 미디어 세그먼트(`.ts` 또는 fMP4)로 쪼개어, 플레이어가 현재 네트워크 속도에 맞춰 해상도를 실시간 전환합니다.",
        backendImpact:
          "단일 2GB MP4 파일 대신 수 MB 세그먼트를 쓰므로 CDN Edge 캐시 적중률이 극대화되고, 탐색(Seek) 시 해당 세그먼트만 즉시 받아옵니다.",
      },
      {
        label: "SECURITY · CONTROL PLANE",
        title: "업로드 완료 검증 & Signed Cookie 재생 제어",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "클라이언트의 '업로드 완료' 거짓 요청을 막기 위해 S3 Event Notification(또는 `HeadObject` 검증)으로 실제 파일 존재와 용량/해더를 검증한 뒤 DB를 확정합니다.",
        backendImpact:
          "유료 VOD나 비공개 영상은 매니페스트와 세그먼트 URL마다 서명하는 대신 CloudFront Signed Cookie로 전체 세그먼트 접근을 한 번에 인가합니다.",
      },
    ],
    comparisonTable: {
      title: "미디어 업로드 및 스트리밍 방식 비교",
      headers: ["단계 / 항목", "안티패턴 (API 중계 / 단일 MP4)", "프로덕션 표준 (Presigned + HLS/DASH)", "성능·비용 효과"],
      rows: [
        [
          "업로드 경로",
          "Client → API Server → S3 (이중 전송)",
          "Client → S3 Presigned URL 직결",
          "API 서버 네트워크 Ingress/Egress 비용 및 OOM 위험 제거",
        ],
        [
          "대용량 재전송",
          "99%에서 끊기면 처음부터 재업로드",
          "S3 Multipart Upload (Part별 재개)",
          "불안정한 모바일 환경에서 업로드 성공률 대폭 상승",
        ],
        [
          "트랜스코딩",
          "요청 스레드/단일 워커에서 순차 인코딩",
          "GOP 단위 분할 후 DAG 병렬 워커 인코딩",
          "인코딩 완료 시간(Time-to-Publish) 단축 및 스팟 인스턴스 활용 가능",
        ],
        [
          "스트리밍 전송",
          "단일 MP4 HTTP Range 요청",
          "HLS(`.m3u8`) / MPEG-DASH 세그먼트 + ABR",
          "네트워크 변동에 따른 버퍼링 방지 및 CDN 세그먼트 캐싱 극대화",
        ],
      ],
    },
    kernelDeepDive: {
      title: "Control Plane / Data Plane 분리와 동영상 GOP 분할의 기술적 이유",
      lead: "미디어 파이프라인은 단순 파일 저장이 아니라, 네트워크 대역폭과 CPU 인코딩 비용을 물리적으로 쪼개어 스케줄링하는 시스템입니다.",
      points: [
        {
          title: "1. 백엔드 API를 통과할 때 벌어지는 커널 소켓·메모리 낭비",
          detail:
            "API 서버가 1GB 업로드를 프록시하면 OS 커널 소켓 버퍼에서 유저 공간 힙 버퍼로 복사(`read`)했다가 다시 S3 소켓으로 내보내는(`write`) 불필요한 Context Switch와 메모리 대역폭 소모가 발생합니다. 게다가 Nginx/ALB 기본 타임아웃(60초)에 걸려 연결이 끊어지기 일쑤입니다. Control Plane(인증·Presigned 발급·메타데이터 DB)과 Data Plane(S3/CDN 바이너리 송수신)을 완전히 분리하는 것이 원칙입니다.",
        },
        {
          title: "2. 아무 지점에서나 자르면 화면이 깨진다: Keyframe(I-Frame)과 GOP 정렬",
          detail:
            "동영상 압축(H.264/HEVC)은 완전한 정지 화상인 I-Frame(Keyframe)과 이전 프레임과의 차이만 기록하는 P/B-Frame으로 구성된 GOP(Group of Pictures) 단위로 압축됩니다. 병렬 인코딩이나 HLS ABR 전환(720p→1080p)을 매끄럽게 하려면, 모든 해상도 인코딩 세그먼트의 시작점이 정확히 동일한 **Keyframe(예: 매 2초마다 강제 IDR 프레임)**에 정렬(Aligned)되어야 전환 시 화면 깜빡임이나 오디오 싱크 어긋남이 발생하지 않습니다.",
        },
        {
          title: "3. 매직 바이트(Magic Bytes) 검증과 악성 파일 방어",
          detail:
            "Presigned URL은 클라이언트에서 직접 S3로 올리므로 `Content-Type: video/mp4` 헤더를 위조해 악성 스크립트나 실행 파일을 올릴 위험이 있습니다. 따라서 업로드 후 비동기 검사 워커(또는 인코딩 전 Validation 단계)가 파일 앞부분의 실제 바이너리 시그니처(Magic Bytes)를 `ffprobe` 등으로 확인하고, 불량 파일이면 즉시 격리·삭제해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "S3 Presigned PUT URL 발급 및 업로드 완료 검증/인코딩 트리거",
      language: "typescript",
      code: `import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({ region: "ap-northeast-2" });
const MAX_VIDEO_BYTES = 2 * 1024 * 1024 * 1024; // 2GB (단일/멀티파트 분기 기준)

export async function issueUploadTicket(userId: string, videoId: string, contentType: string) {
  if (!["video/mp4", "video/quicktime"].includes(contentType)) {
    throw new Error("지원하지 않는 미디어 형식입니다.");
  }

  const objectKey = \`raw/\${userId}/\${videoId}/source\`;
  const command = new PutObjectCommand({
    Bucket: process.env.MEDIA_RAW_BUCKET!,
    Key: objectKey,
    ContentType: contentType,
  });

  // 5분 제한 Presigned URL 발급 (실제 100MB 이상은 CreateMultipartUpload 사용 권장)
  const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 300 });
  return { videoId, objectKey, uploadUrl };
}

export async function finalizeUploadAndDispatch(
  objectKey: string,
  publishKafkaJob: (job: { objectKey: string; sizeBytes: number }) => Promise<void>
) {
  // 클라이언트의 완료 보고만 믿지 않고 S3 HeadObject로 실제 존재 및 크기 검증
  const meta = await s3.send(
    new HeadObjectCommand({ Bucket: process.env.MEDIA_RAW_BUCKET!, Key: objectKey })
  );

  if (!meta.ContentLength || meta.ContentLength > MAX_VIDEO_BYTES) {
    throw new Error("업로드된 파일 크기가 유효하지 않습니다.");
  }

  // Kafka 토픽으로 비동기 DAG 트랜스코딩 작업 발행
  await publishKafkaJob({ objectKey, sizeBytes: meta.ContentLength });
}`,
      explanation:
        "URL 발급 시 `expiresIn`과 허용 MIME을 제한하고, 완료 시점에는 클라이언트가 보낸 크기 값을 믿지 않고 `HeadObjectCommand`로 S3 실제 메타데이터를 검증한 뒤 비동기 인코딩 파이프라인을 트리거합니다.",
    },
    realWorldSystems: {
      title: "대규모 미디어·스트리밍 서비스의 실제 아키텍처",
      headers: ["서비스", "업로드 / 인코딩 전략", "스트리밍 최적화 포인트"],
      rows: [
        [
          "Netflix Open Connect",
          "청크 단위 병렬 인코딩 + VMAF 화질 최적화",
          "통신사(ISP) 데이터센터 내부에 전용 캐시 어플라이언스를 심어 백본 트래픽 절감",
        ],
        [
          "YouTube",
          "Resumable Multipart Upload + 다단계 DAG",
          "초기 저해상도(360p)를 최우선 인코딩해 업로드 직후 즉시 재생 가능하게 공개",
        ],
        [
          "Twitch 라이브",
          "RTMP/WHIP 인제스트 → 저지연 LL-HLS",
          "라이브 청크를 1초 미만 Partial Segment로 쪼개 2~3초대 초저지연 스트리밍 구현",
        ],
        [
          "Figma / Slack 파일 첨부",
          "Presigned URL + 비동기 썸네일/바이러스 스캔",
          "원본 업로드 직후 S3 이벤트로 Lambda/워커가 리사이징 및 보안 스캔 수행",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Presigned URL로 2GB 파일 업로드를 허용할 때, 악의적 사용자가 발급받은 URL에 `Content-Length`를 20GB로 부풀려 업로드해 스토리지 과금 폭탄을 유발할 수 있을까요? 어떻게 막을까요?",
        hint: "HTTP `PUT` Presigned URL과 `POST` Presigned Policy(`content-length-range`), 그리고 S3 Multipart Part 제한의 차이를 떠올려 보세요.",
        answer:
          "단순 `PUT` Presigned URL에서 서명에 `Content-Length`를 고정하지 않으면 더 큰 파일을 올릴 수 있습니다. 이를 막으려면 `Presigned POST` 정책의 `content-length-range` 조건으로 최소·최대 바이트를 강제하거나, 서버가 Multipart Upload 시 발급하는 Part 개수와 최대 Part 크기를 제한하고, S3 이벤트 직후 한도 초과 시 즉시 삭제해야 합니다.",
        backendTakeaway:
          "Presigned URL은 우리 서버를 우회해 스토리지 권한을 위임하는 열쇠이므로 **만료 시간·경로 격리·용량 상한 정책**을 반드시 함께 서명해야 합니다.",
      },
      {
        question:
          "유튜브에 4K 1시간짜리 영상을 올렸을 때 전체 4K 인코딩이 끝나려면 20분이 걸리는데도, 업로드 1분 만에 링크를 공유하면 다른 사람들이 바로 시청할 수 있는 비결은 무엇일까요?",
        hint: "DAG 파이프라인의 해상도별 우선순위 스케줄링을 생각해 보세요.",
        answer:
          "DAG 파이프라인이 모든 해상도를 똑같이 기다리지 않고 **저해상도(360p/480p) 및 초반 재생 세그먼트를 최우선 큐로 먼저 인코딩해 `.m3u8`을 부분 공개**한 뒤, 1080p·4K 고화질 트랙을 백그라운드에서 점진적으로 매니페스트에 추가하기 때문입니다.",
        backendTakeaway:
          "비동기 파이프라인은 완료 시간(Total Latency)뿐 아니라 **첫 바이트/첫 재생 가능 시간(Time-to-First-Byte)**을 기준으로 단계를 쪼개면 체감 성능이 극적으로 좋아집니다.",
      },
    ],
    backToChapterId: "ch4-search-media-matrix",
  },
  {
    slug: "slide-09-architecture-tradeoff-matrix",
    stageSlug: "stage-5-system-design",
    stageTitle: "Stage 5 · Real-World System Design",
    slideNumber: 9,
    imagePath: "/images/cs-slides/stage-5/slide-09.jpg",
    title: "6대 아키텍처 트레이드오프 비교 매트릭스",
    subtitle:
      "티켓팅, 뉴스 피드, URL 단축기, Rate Limiter, 검색 자동완성/리더보드, 미디어 스트리밍까지 6대 청사진을 CAP 우선순위·주 병목·핵심 자료구조/패턴 3축으로 횡단 비교해 설계 직관을 굳힌다.",
    readingMinutes: 9,
    coreQuestion:
      "같은 '분산 시스템'인데 왜 티켓팅은 CP 성격을 택해 대기열로 직렬화하고, 뉴스 피드와 Rate Limiter는 AP 성격을 택해 약간의 불일치나 오차를 감수할까?",
    conceptCards: [
      {
        label: "AXIS 01 · CAP FOCUS",
        title: "CP(일관성 우선) vs AP(가용성 우선)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "결제·재고·고유 ID는 중복·초과 판매가 치명적이므로 CP를 택하고, 피드·검색·스트리밍·처리율 제한은 약간의 지연 일관성을 허용해 AP를 택합니다.",
        backendImpact:
          "도메인의 실패 비용(금전 손실 vs 2초 늦은 피드 노출)을 먼저 판별해야 불필요한 분산 락으로 전체 가용성을 깎아먹지 않습니다.",
      },
      {
        label: "AXIS 02 · BOTTLENECK",
        title: "Write 스파이크 vs Read QPS vs 대역폭",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "티켓팅/피드는 쓰기 폭주, 단축기/자동완성은 읽기 극대화, 미디어는 Egress 대역폭과 CPU 인코딩이 1차 병목입니다.",
        backendImpact:
          "병목의 물리적 자원(Lock/Memory/NIC/CPU)이 다르면 앞단에 세우는 방파제(대기열/캐시/CDN/DAG)도 완전히 달라져야 합니다.",
      },
      {
        label: "AXIS 03 · DATA STRUCTURE",
        title: "문제에 맞는 자료구조가 성능을 결정",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "ZSet(대기열·리더보드), Snowflake+Base62(단축기), Lua Token Bucket(제한기), Top-K Trie(자동완성), HLS 세그먼트(미디어)가 각 병목을 O(1)~O(log N)으로 풉니다.",
        backendImpact:
          "아무리 서버를 수평 확장해도 잘못된 자료구조(`LIKE '%q%'`, `OFFSET` 페이징) 위에서는 비용만 선형 증가할 뿐 병목이 풀리지 않습니다.",
      },
      {
        label: "AXIS 04 · DEGRADATION",
        title: "장애 시 우아한 성능 저하(Graceful Degradation)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Redis가 죽었을 때 Rate Limiter는 Fail-Open으로 통과시키고, 피드는 최신 글만 DB Fallback 하며, 티켓팅은 대기열을 잠시 닫아 원장을 보호합니다.",
        backendImpact:
          "시스템의 성숙도는 '평소에 얼마나 빠른가'보다 **핵심 부품 하나가 죽었을 때 어떤 기능을 포기하고 무엇을 살릴지** 미리 정해두었는가로 갈립니다.",
      },
    ],
    comparisonTable: {
      title: "6대 시스템 청사진 횡단 비교 매트릭스",
      headers: ["청사진", "CAP 성향", "주 병목 지점", "핵심 자료구조 / 패턴", "장애 시 기본 전략"],
      rows: [
        [
          "1. 선착순 티켓팅·결제",
          "CP (정합성 우선)",
          "단일 재고/원장 락 경합",
          "Redis 대기열 + Idempotency + Outbox/CDC",
          "대기열 유량 축소(Throttling) 및 원장 보호",
        ],
        [
          "2. 대용량 뉴스 피드",
          "AP (가용성 우선)",
          "1:N 팬아웃 쓰기 폭주",
          "Push(일반) + Pull(유명인) Hybrid + ID 타임라인",
          "유명인 실시간 병합 생략 또는 캐시 만료 완화",
        ],
        [
          "3. URL 단축기",
          "CP(생성) / AP(조회)",
          "극단적 Read QPS(100:1)",
          "64비트 Snowflake + Base62 + 301/302",
          "CDN/Edge 캐시 서빙 및 부정 캐시 방어",
        ],
        [
          "4. 분산 Rate Limiter",
          "AP (가용성 우선)",
          "분산 카운터 원자성·RTT",
          "Token Bucket + Redis Hash + Lua Script",
          "Circuit Breaker Open 시 Fail-Open 통과",
        ],
        [
          "5. 자동완성·리더보드",
          "AP (저지연 우선)",
          "Prefix 탐색 / 실시간 순위",
          "Top-K Trie 스냅샷 + Redis ZSet(SkipList)",
          "직전 스냅샷 서빙 유지 및 실시간 갱신 지연 허용",
        ],
        [
          "6. 미디어 스트리밍",
          "AP (대역폭 우선)",
          "서버 NIC 대역폭·CPU 인코딩",
          "Presigned URL + Kafka DAG + HLS(`.m3u8`)",
          "저해상도(360p/480p) 우선 ABR 다운그레이드",
        ],
      ],
    },
    kernelDeepDive: {
      title: "부품 조합의 문법: 왜 같은 Redis와 Kafka라도 쓰임새가 전혀 다를까",
      lead: "6대 청사진을 가로지르는 공통 도구는 Redis, Kafka, RDBMS, CDN 4가지뿐이지만, 도메인 제약에 따라 역할과 설정이 정반대로 바뀝니다.",
      points: [
        {
          title: "1. Redis의 세 가지 얼굴: 휘발성 캐시 vs 원자적 게이트웨이 vs 랭킹 엔진",
          detail:
            "URL 단축기에서 Redis는 날아가도 DB에서 다시 채우면 되는 순수 Look-aside 캐시(`allkeys-lru`)입니다. 반면 Rate Limiter에서는 원자적 상태 머신이고, 리더보드나 티켓팅 대기열에서는 `noeviction` + AOF/복제가 필요한 1차 실행 저장소 역할을 합니다. 같은 Redis라도 용도에 따라 `maxmemory-policy`와 영속성 옵션이 달라져야 합니다.",
        },
        {
          title: "2. Kafka의 두 가지 얼굴: 유량 평탄화 쇼크 업소버 vs CDC 이벤트 버스",
          detail:
            "미디어 트랜스코딩이나 팬아웃에서 Kafka는 거대한 쓰기 스파이크를 워커 처리 속도에 맞춰 흡수하는 버퍼입니다. 반면 결제 정산 Outbox 패턴에서는 원장 DB의 변경 순서를 파티션 키(`order_id`) 단위로 엄격히 보장해 다운스트림에 전달하는 불변 이벤트 로그 역할을 합니다.",
        },
        {
          title: "3. '약한 일관성(AP)'이 허용되는 한계선 설계하기",
          detail:
            "피드나 리더보드가 AP라고 해서 아무런 정합성 기준이 없는 것은 아닙니다. 본인이 쓴 글이 자기 피드에는 바로 보여야(Read-your-writes) 유저가 고장 났다고 느끼지 않습니다. 따라서 전체 팔로워에게는 3초 늦게 보이더라도 작성자 본인 요청은 Primary/로컬 캐시를 직독하게 만드는 세션 일관성 보완이 실무 디테일입니다.",
        },
      ],
    },
    codeExample: {
      title: "도메인별 CAP·폴백·샤딩 정책을 선언적으로 정의한 아키텍처 매니페스트",
      language: "yaml",
      code: `blueprints:
  ticketing-payment:
    cap_priority: CP
    primary_bottleneck: lock_contention
    concurrency_control: redis_queue_then_db_acid
    consistency_pattern: transactional_outbox_cdc
    degradation_policy: shed_excess_to_waiting_room

  news-feed:
    cap_priority: AP
    primary_bottleneck: write_fanout_hot_key
    fanout_strategy:
      normal_user: push_on_write_async
      celebrity_threshold: 10000
      celebrity_user: pull_on_read_kway_merge
    degradation_policy: serve_stale_timeline_skip_ranking

  rate-limiter:
    cap_priority: AP
    primary_bottleneck: distributed_atomic_rtt
    algorithm: token_bucket_lua_script
    redis_failure_mode: fail_open_with_circuit_breaker

  media-pipeline:
    cap_priority: AP
    primary_bottleneck: egress_bandwidth_and_transcode_cpu
    data_plane: s3_presigned_multipart_and_cdn_hls
    degradation_policy: abr_downgrade_to_480p`,
      explanation:
        "아키텍처를 감으로 설명하는 대신 `cap_priority`, `primary_bottleneck`, `degradation_policy`를 명시적으로 정의해 두면 팀 내 장애 대응 훈련(Chaos/GameDay)과 코드 리뷰 기준이 명확해집니다.",
    },
    realWorldSystems: {
      title: "하나의 프로덕션 서비스 안에 공존하는 다중 청사진 사례",
      headers: ["실제 플랫폼", "내부에서 결합된 청사진", "경계 분리 방식"],
      rows: [
        [
          "라이브 커머스 (쇼핑 라이브)",
          "티켓팅(재고) + 미디어(LL-HLS) + 채팅(피드/WS)",
          "동영상/채팅은 AP로 확장하고, 주문/재고 차감 API만 별도 클러스터 CP로 격리",
        ],
        [
          "배달의민족 / 쿠팡이츠",
          "주문/결제(Outbox) + Rate Limiter + 위치 랭킹",
          "피크 시간대 주문 경로를 보호하기 위해 리뷰/추천(AP)은 서킷 브레이커로 즉시 차단 가능하게 분리",
        ],
        [
          "유튜브 (YouTube)",
          "미디어(Presigned/HLS) + 피드(구독) + 자동완성(Trie)",
          "업로드/스트리밍 Data Plane과 구독·검색·댓글 Control Plane을 독립 서비스로 운영",
        ],
        [
          "무신사 / KREAM 한정판 드롭",
          "선착순 대기열 + 분산 Rate Limiter + 단축 공유 URL",
          "봇 매크로 차단을 Rate Limiter에서 1차 걸러내고 정상 유저만 ZSet 대기열로 진입",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "라이브 커머스 방송 중 '시청자 실시간 채팅' 모듈에 장애가 나거나 트래픽이 폭증했을 때, 옆에 있는 '상품 구매/결제' 기능까지 함께 느려지지 않게 하려면 어떤 아키텍처 원칙을 적용해야 할까요?",
        hint: "AP 성향의 부가 기능과 CP 성향의 핵심 매출 경로 사이의 자원(스레드·DB·큐) 공유 여부를 살펴보세요.",
        answer:
          "**격벽(Bulkhead) 패턴과 서비스/스토리지 격리**를 적용해야 합니다. 채팅 WebSocket 서버·Redis Pub/Sub·메시지 저장소를 결제 원장 DB 및 주문 스레드 풀과 물리적으로 분리하고, 채팅 장애 시 프론트엔드와 게이트웨이가 서킷 브레이커를 열어 채팅창만 비활성화(Graceful Degradation)하고 결제는 정상 유지하도록 설계합니다.",
        backendTakeaway:
          "하나의 서비스 안에서도 CP 핵심 경로(돈/재고)와 AP 보조 경로(채팅/추천/조회수)는 반드시 스레드 풀과 DB를 분리해야 합니다.",
      },
      {
        question:
          "한 도메인에서 '유저가 방금 결제한 내역이 내 마이페이지에는 0.1초 뒤 바로 보여야(Read-your-writes) 하지만, 전체 판매량 랭킹 리더보드는 5초 늦게 반영되어도 된다'면 두 화면의 읽기 경로를 어떻게 다르게 설계할 수 있을까요?",
        hint: "Primary DB 직독(또는 동기 캐시 무효화) vs 비동기 CDC/배치 집계 경로를 구분해 보세요.",
        answer:
          "마이페이지 결제 내역은 결제 완료 직후 Primary DB(또는 결제 트랜잭션과 함께 갱신된 Redis 세션 키)를 읽어 강한 일관성을 보장하고, 전체 판매량 리더보드는 Outbox + Kafka 컨슈머가 비동기로 Redis ZSet에 점수를 누적하게 두어 부하를 분산합니다.",
        backendTakeaway:
          "일관성 수준은 시스템 전체에 획일적으로 적용하는 것이 아니라 **유저 여정(Read-your-writes vs Global View)**에 따라 경로별로 다르게 설계합니다.",
      },
    ],
    backToChapterId: "ch4-search-media-matrix",
  },
  {
    slug: "slide-10-modern-architecture-blueprint",
    stageSlug: "stage-5-system-design",
    stageTitle: "Stage 5 · Real-World System Design",
    slideNumber: 10,
    imagePath: "/images/cs-slides/stage-5/slide-10.jpg",
    title: "The Modern Architecture Blueprint: 은탄환은 없다",
    subtitle:
      "완벽한 아키텍처란 존재하지 않으며 모든 설계는 비용·팀 역량·트래픽 제약 아래에서 트레이드오프를 고르는 일이다. Stage 0의 성능 수치에서 OS, 네트워크, DB, 회복성, 그리고 실전 시스템 설계까지 한 줄기로 통합한다.",
    readingMinutes: 9,
    coreQuestion:
      "좋은 아키텍처와 과도하게 복잡한 엔지니어링(Over-engineering)을 가르는 기준은 무엇이며, Stage 1~5에서 배운 CS 원리는 실제 장애 순간 어떻게 하나로 연결될까?",
    conceptCards: [
      {
        label: "PRINCIPLE 01 · TRADE-OFF",
        title: "무료 점심은 없다 (No Silver Bullet)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "마이크로서비스는 배포 독립성을 주지만 네트워크 지연과 분산 트랜잭션 복잡도를 가져오고, 캐시는 빠르지만 무효화 정합성 비용을 요구합니다.",
        backendImpact:
          "기술을 도입할 때 '장점'만 나열하지 않고 '대신 떠안게 되는 운영 비용과 장애 모드'를 함께 문서화(ADR)해야 팀이 올바른 결정을 내립니다.",
      },
      {
        label: "PRINCIPLE 02 · FULL-STACK CS",
        title: "OS · 네트워크 · DB · 분산의 수직 통합",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "실무 장애는 추상화 계층을 뚫고 나타납니다. Redis `BGSAVE` OOM은 OS CoW에서 오고, API 먹통은 커넥션 풀·epoll·TLS 핸드셰이크에서 옵니다.",
        backendImpact:
          "코드 한 줄을 짤 때도 커널의 시스템 콜, B+Tree 페이지 I/O, 네트워크 타임아웃 전파까지 수직으로 투시할 수 있어야 근본 원인을 고칩니다.",
      },
      {
        label: "PRINCIPLE 03 · EVOLUTION",
        title: "모듈러 모놀리스에서 점진적 진화",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "초기부터 20개 마이크로서비스와 Kafka를 깔지 말고, 경계가 명확한 모듈러 모놀리스로 시작해 병목이 확인된 도메인만 수직/수평 분리합니다.",
        backendImpact:
          "현재 QPS 100인 서비스에 100만 QPS용 샤딩을 넣으면 개발 속도만 5배 느려집니다. **'확장 가능한 경계'만 미리 뚫어두는 것**이 시니어의 설계입니다.",
      },
      {
        label: "PRINCIPLE 04 · OBSERVABILITY",
        title: "측정할 수 없으면 확장할 수 없다",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "p95/p99 Tail Latency, 커넥션 풀 대기 시간, Kafka 컨슈머 랙, 분산 트레이싱(OpenTelemetry)이 갖춰져야 다음 병목이 보입니다.",
        backendImpact:
          "감으로 Redis를 붙이거나 서버를 늘리는 대신, 메트릭과 프로파일링으로 실제 병목이 CPU인지 I/O인지 락인지 증명한 뒤 최소 변경으로 해결합니다.",
      },
    ],
    comparisonTable: {
      title: "Stage 1~5 CS 원리와 실전 시스템 설계의 연결 지도",
      headers: ["Stage / 계층", "핵심 CS 원리", "실전 시스템 설계에서의 발현"],
      rows: [
        [
          "Stage 1 · OS & 동시성",
          "Process/Thread, Copy-on-Write, epoll, M:N 경량 스레드",
          "WebSocket 게이트웨이의 100만 커넥션 유지, Redis fork OOM 방어",
        ],
        [
          "Stage 2 · 네트워크",
          "TCP Backpressure, TLS, L4/L7 LB, CDN Edge, HTTP 301/302",
          "URL 단축기 302 트래킹, 미디어 HLS Edge 오프로딩, Retry Storm 제어",
        ],
        [
          "Stage 3 · DB & 스토리지",
          "B+Tree 순차 삽입, WAL, MVCC, 샤딩, Cache-Aside",
          "Snowflake 시간순 PK, Outbox Binlog CDC, 경량 피드 타임라인 캐시",
        ],
        [
          "Stage 4 · 분산 회복성",
          "CAP, Idempotency, Circuit Breaker, Bulkhead, Backpressure",
          "결제 멱등성 키, Rate Limiter Fail-Open, 선착순 대기열 유량 제어",
        ],
      ],
    },
    kernelDeepDive: {
      title: "실전 프로덕션에서 시스템이 무너지는 3가지 공통 패턴과 방어선",
      lead: "수많은 대규모 서비스 장애 회고(Postmortem)를 분석해 보면, 도메인은 달라도 시스템이 붕괴하는 메커니즘은 놀라울 만큼 닮아 있습니다.",
      points: [
        {
          title: "1. 무제한 큐와 타임아웃 부재가 만드는 연쇄 장애 (Cascading Failure)",
          detail:
            "하류 DB가 10배 느려졌을 때 상류 서버에 타임아웃과 큐 상한(Bounded Queue)이 없으면, 모든 워커 스레드와 커넥션 풀이 응답을 기다리며 멈춰 서고 결국 헬스체크까지 실패합니다. **모든 외부 호출에 타임아웃을 걸고, 대기 큐 크기를 제한해 초과분은 즉시 503 Load Shedding**으로 버려야 생존 가능한 요청이라도 처리합니다.",
        },
        {
          title: "2. 재시도 폭풍 (Retry Storm)과 지수 백오프 + 지터(Jitter)",
          detail:
            "일시적 장애로 5xx 에러가 뜰 때 모든 클라이언트와 내부 서비스가 즉시 3회씩 재시도하면 서버로 들어오는 부하는 3배, 다단계 호출이면 `3^N`배로 폭증해 회복 중이던 DB를 다시 눕힙니다. 재시도에는 반드시 **Exponential Backoff + Full Jitter**와 서버 측 Retry Budget 제한을 두어야 합니다.",
        },
        {
          title: "3. 확장성 대비의 핵심은 '분산'이 아니라 '상태 격리와 비동기 경계'",
          detail:
            "코드를 처음부터 10개 서버로 쪼개지 않더라도, 도메인 모듈 간에 **상대방 DB 테이블을 직접 JOIN하지 않고 인터페이스/이벤트 경계로만 통신**하게 만들어 두면, 트래픽이 100배 늘어난 날 단 며칠 만에 해당 모듈만 별도 DB와 Kafka 워커로 떼어내 스케일아웃할 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "Load Shedding + Deadline 전파 + Circuit Breaker 통합 회복성 미들웨어",
      language: "go",
      code: `package resilience

import (
	"context"
	"net/http"
	"sync/atomic"
	"time"
)

// Stage 1(동시성 제어) + Stage 2(HTTP 503/타임아웃) + Stage 4(Load Shedding) 통합 예시
type LoadSheddingMiddleware struct {
	inFlight    atomic.Int64
	maxInFlight int64
	reqTimeout  time.Duration
}

func (m *LoadSheddingMiddleware) Handle(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// 1. Bounded Concurrency: 처리 한계 초과 시 대기열 적체 대신 즉시 503 거절 (Fail-Fast)
		cur := m.inFlight.Add(1)
		defer m.inFlight.Add(-1)

		if cur > m.maxInFlight {
			w.Header().Set("Retry-After", "2")
			http.Error(w, "service busy, please retry with backoff", http.StatusServiceUnavailable)
			return
		}

		// 2. Context Deadline 전파: 요청 전체 수명을 못 박아 하위 DB/RPC까지 타임아웃 전달
		ctx, cancel := context.WithTimeout(r.Context(), m.reqTimeout)
		defer cancel()

		next.ServeHTTP(w, r.WithContext(ctx))
	})
}`,
      explanation:
        "좋은 아키텍처의 마무리는 무제한으로 요청을 받아 서버가 같이 죽는 대신, 임계치(`maxInFlight`)를 넘긴 순간 즉시 503으로 부하를 덜어내고(Load Shedding) 살아남은 요청에는 Context Deadline을 전파해 자원을 회수하는 것입니다.",
    },
    realWorldSystems: {
      title: "성숙한 엔지니어링 조직의 아키텍처 진화 패턴",
      headers: ["조직 / 서비스", "초기~성장기 선택", "임계점 이후 진화"],
      rows: [
        [
          "Shopify",
          "거대한 Ruby on Rails 모듈러 모놀리스",
          "마이크로서비스 난립 대신 코드 경계(Packwerk) + Pod 기반 멀티 테넌트 샤딩으로 진화",
        ],
        [
          "Stack Overflow",
          "극도로 튜닝된 모놀리식 .NET + SQL Server",
          "불필요한 분산 홉을 피하고 L1/Redis 캐시와 프로파일링으로 소수 서버에서 초고트래픽 처리",
        ],
        [
          "Netflix",
          "단일 데이터센터 모놀리스 장애 경험",
          "클라우드 네이티브 MSA + Chaos Monkey + Hystrix/Adaptive Concurrency Limits 구축",
        ],
        [
          "당근 / 토스",
          "빠른 제품 검증용 모놀리스 + 핵심 원장 분리",
          "트래픽·조직 규모 증가에 맞춰 결제·알림·검색 등 병목 도메인만 순차 독립",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "지금 막 DAU 5,000명인 초기 서비스를 시작하는 팀이 '나중을 대비한다'며 처음부터 12개 마이크로서비스, Kafka, Istio Service Mesh, DB 샤딩 8개를 도입하려 합니다. 아키텍트 관점에서 무엇을 근거로 말려야 할까요?",
        hint: "Stage 1~5에서 본 네트워크 홉, 분산 트랜잭션 비용, 용량 산정(QPS), 그리고 '위대한 설계는 확장을 대비한다'의 진짜 뜻을 연결해 보세요.",
        answer:
          "DAU 5,000명의 피크 QPS는 한 자릿수에 불과해 단일 RDBMS와 모듈러 모놀리스로도 수년간 여유롭게 동작합니다. 초기부터 분산 시스템을 깔면 **네트워크 지연, Outbox/CDC 운영, 분산 디버깅, 배포 복잡도**라는 막대한 비용을 선불로 내느라 제품 개발 속도가 멈춥니다. 올바른 대비는 **모듈 간 DB 테이블 직접 JOIN을 막고 도메인 경계만 깔끔하게 분리**해 두어 필요할 때 분리할 수 있게 만드는 것입니다.",
        backendTakeaway:
          "확장 대비(Design for Scale)는 '미리 분산 인프라를 다 까는 것'이 아니라 **나중에 병목 지점만 떼어낼 수 있도록 경계를 깔끔하게 긋는 것**입니다.",
      },
      {
        question:
          "프로덕션 API의 평균 응답 시간은 25ms로 아주 쾌적한데, 고객 불만이 쏟아져 p99 지표를 보니 4.8초가 나오고 있습니다. Stage 1~5의 지식을 총동원해 의심해 볼 수 있는 원인 3가지를 짚어 보세요.",
        hint: "JVM/런타임 Pause, DB 커넥션/락, 캐시 스탬피드나 재시도 폭풍을 떠올려 보세요.",
        answer:
          "1) **런타임/커널 지연**: JVM Stop-the-World GC 또는 Redis `BGSAVE` CoW 스파이크, 2) **스토리지/커넥션 대기**: 특정 Hot Key 락 경합, 커넥션 풀 대기자 적체, 또는 Cache Miss Stampede(동시 DB 쿼리 쏠림), 3) **네트워크/하류 타임아웃**: 외부 API 타임아웃 미설정으로 인한 재시도와 스레드 고갈입니다. 평균이 아니라 **p99 히스토그램과 분산 트레이싱 Span**을 봐야 원인이 보입니다.",
        backendTakeaway:
          "평균 레이턴시는 꼬리 장애(Tail Latency)를 가립니다. 시스템 설계와 운영은 항상 **p95·p99를 기준으로 병목과 타임아웃을 설계**해야 합니다.",
      },
    ],
    backToChapterId: "ch4-search-media-matrix",
  },
];
