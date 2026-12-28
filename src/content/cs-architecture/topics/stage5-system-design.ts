import type { StudyTopicDetail } from "@/content/study-hub/types";

export const STAGE5_CS_TOPICS: StudyTopicDetail[] = [
  {
    slug: "sd-framework-capacity-estimation",
    stageId: "stage5-system-design",
    title: "시스템 디자인 면접 4단계 프레임워크와 트래픽·용량 산정 공식",
    subtitle:
      "모호한 설계 질문을 구조화하는 4-Step 인터뷰 프레임워크, DAU 기반 QPS/Peak QPS·스토리지·대역폭·캐시 메모리 Back-of-the-envelope 암산 공식과 병목 식별",
    updatedAt: "2026-12-28",
    estimatedMinutes: 25,
    summaryPoints: [
      {
        label: "4단계 구조화 진행",
        text: "시스템 디자인 면접은 **① 요구사항 명확화(5분) → ② 개략 설계 및 용량 산정(10분) → ③ 핵심 컴포넌트 심화(20분) → ④ 병목·장애·확장성 트레이드오프(10분)** 순서로 시간과 깊이를 통제합니다.",
      },
      {
        label: "암산 핵심 기준수",
        text: "하루는 약 `86,400초 ≈ 10^5초`로 근사해 `1억 요청/일 ≈ 1,000 QPS`로 즉시 환산하고, 피크는 평균의 **2~5배(플래시 세일은 10배+)**, 읽기는 `80/20` 법칙으로 캐시 메모리를 산정합니다.",
      },
      {
        label: "계산의 진짜 목적",
        text: "면접관이 원하는 것은 소수점 정밀 계산이 아니라 **'단일 DB로 버틸 수 있는가, 샤딩/캐시/CDN이 언제부터 필수인가'**를 숫자로 정당화하는 아키텍처 근거입니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "four-step-interview-framework",
        term: "시스템 디자인 4단계 면접 프레임워크",
        englishTerm: "4-Step System Design Framework",
        oneLineDef:
          "45~60분의 제한된 면접 시간 안에 기능·비기능 요구사항을 합의하고, 개략 설계에서 핵심 병목 심화까지 논리적으로 완주하는 표준 진행 프로토콜입니다.",
        whyItExists:
          "요구사항 확인 없이 바로 Redis/Kafka를 그리면 면접관이 의도한 핵심 문제(예: 일관성 vs 초저지연)와 어긋나며, 반대로 주변 기능에 매몰되면 핵심 아키텍처를 끝내지 못합니다.",
        howItWorks: [
          "**Step 1. 문제 이해 및 범위 확정 (5분)**: 핵심 유스케이스 2~3개(Functional)와 DAU·지연시간·일관성·가용성(Non-functional)을 질문으로 좁힙니다.",
          "**Step 2. 용량 산정 & High-Level Design (10분)**: QPS·스토리지·대역폭을 빠르게 암산하고, API 명세(REST/gRPC/WS)와 Client → LB → App → Cache/DB/Queue 뼈대를 그립니다.",
          "**Step 3. Deep Dive (20분)**: 면접관과 합의한 가장 까다로운 2~3개 지점(샤딩 키, 동시성 제어, Fan-out, 장애 복구)을 데이터 모델·알고리즘 수준까지 파고듭니다.",
          "**Step 4. 마무리 & 트레이드오프 (10분)**: SPOF 제거, 모니터링/알림, 멀티 리전 확장, 대안 아키텍처 대비 트레이드오프를 스스로 짚어 마무리합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Functional vs Non-Functional",
            role: "무엇을 만들 것인가(기능)와 얼마나 빠르고 안전하게 버틸 것인가(QPS, P99, CAP) 분리 합의",
            example: "읽기:쓰기 = 100:1, P99 < 200ms, Eventual Consistency 허용",
          },
          {
            name: "Driving the Conversation",
            role: "면접관의 힌트를 수동적으로 기다리지 않고 '여기서는 샤딩 키와 핫 파티션을 먼저 보겠습니다'처럼 주도권 확보",
            example: "트레이드오프 2가지 제시 후 비즈니스 기준 선택",
          },
          {
            name: "Data Model First",
            role: "엔티티와 접근 패턴(Access Pattern)을 먼저 정의해야 RDB vs NoSQL vs Redis 선택이 설득력을 가짐",
            example: "PK/Shard Key, Secondary Index, TTL 명시",
          },
        ],
        mentalModel:
          "4단계 프레임워크는 **건축 설계 회의**입니다. 대지 크기와 예산(Step 1~2)을 먼저 합의한 뒤 골조와 내진 설계(Step 3), 비상구와 유지보수(Step 4)를 확정해야 벽지 색깔만 고르다 끝나지 않습니다.",
      },
      {
        id: "back-of-the-envelope-formulas",
        term: "Back-of-the-Envelope 트래픽·스토리지·대역폭 산정 공식",
        englishTerm: "Back-of-the-Envelope Capacity Estimation",
        oneLineDef:
          "10의 거듭제곱 근사와 하드웨어 지연시간·처리량 상수를 조합해 QPS, 저장소 증분, 네트워크 대역폭, 캐시 램 크기를 2분 내로 산출하는 기법입니다.",
        whyItExists:
          "용량 추정치가 있어야 단일 PostgreSQL(수천 쓰기 TPS)로 충분한지, 아니면 Kafka 버퍼링 + 샤딩 + S3/CDN 오프로딩이 필요한지 정량적으로 증명할 수 있습니다.",
        howItWorks: [
          "**QPS & Peak QPS**: `Avg QPS = (DAU × 인당 일일 요청 수) / 86,400(≈ 10^5)`, `Peak QPS = Avg QPS × 2~5`로 계산합니다.",
          "**스토리지 산정**: `일일 저장량 = 일일 쓰기 수 × 레코드 크기(메타+인덱스 오버헤드 포함)`이며, `5년 저장량 ≈ 일일 저장량 × 365 × 5 ≈ 일일 × 1,825(≈ 2,000)`로 근사합니다.",
          "**대역폭 산정**: `Bandwidth(bps) = QPS × 평균 Payload(Bytes) × 8 bits`로 계산해 NIC(10Gbps)나 CDN 필요 여부를 판별합니다.",
          "**캐시 메모리 (80/20 법칙)**: 일일 읽기 트래픽의 80%를 차지하는 상위 20% 핫 데이터를 적재하는 데 필요한 RAM = `일일 고유 조회 데이터량 × 0.2`로 잡습니다.",
        ],
        comparison: {
          title: "면접 필수 암기 단위 및 근사 상수표",
          headers: ["항목 / 규모", "근사값 / 기준 수치", "아키텍처 판단 기준"],
          rows: [
            [
              "`1일(86,400s)` / `1년`",
              "`1일 ≈ 10^5 초` / `5년 ≈ 2,000일`",
              "`1억 req/day ≈ 1,000 QPS` (정확히는 1,157 QPS)",
            ],
            [
              "`1KB` / `1MB` / `1GB` / `1TB`",
              "`10^3` / `10^6` / `10^9` / `10^12 Bytes`",
              "100만 명 × 1KB = `1GB`, 1억 명 × 10KB = `1TB`",
            ],
            [
              "일반 서버 처리 한계",
              "RDB 쓰기 `~3~5k TPS`, 읽기 `~10~20k QPS`, Redis `~100k ops/s`",
              "단일 노드 한계를 넘으면 Read Replica·캐시·샤딩·큐 도입 근거 확보",
            ],
          ],
        },
        mentalModel:
          "Back-of-the-envelope 계산의 마법 상수는 **10^5(하루 초)**와 **8배(Byte→bit)**입니다. 정확도보다 **자릿수(Order of Magnitude: KB vs GB vs PB)**를 틀리지 않는 것이 핵심입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Clarify & Scope",
        detail:
          "핵심 기능 3개 이내, DAU·MAU, 읽기/쓰기 비율, 일관성 수준(강한 일관성 vs 최종 일관성), SLA를 질문으로 확정합니다.",
        tag: "0~5 min",
      },
      {
        step: "02",
        title: "Estimate & High-Level API",
        detail:
          "Avg/Peak QPS, 5년 스토리지, 대역폭, 캐시 RAM을 계산하고 핵심 API 엔드포인트와 기본 데이터 흐름도를 그립니다.",
        tag: "5~15 min",
      },
      {
        step: "03",
        title: "Deep Dive Bottlenecks",
        detail:
          "DB 스키마·샤딩 키, 핫 키 완화, 비동기 큐 처리, 동시성 제어 등 문제별 핵심 난제를 깊게 설계합니다.",
        tag: "15~35 min",
      },
      {
        step: "04",
        title: "Resilience & Tradeoffs",
        detail:
          "SPOF 제거(다중 AZ/리전), Rate Limit/Circuit Breaker, 관측 지표(SLI/SLO), 대안 기술 대비 트레이드오프를 정리합니다.",
        tag: "35~45 min",
      },
    ],
    architectureMermaid: `flowchart LR
  S1["1. Requirements (FR / NFR)"] --> S2["2. Capacity Math (QPS / Storage / BW)"]
  S2 --> S3["3. High-Level Architecture & APIs"]
  S3 --> S4["4. Deep Dive (Sharding / Cache / Concurrency)"]
  S4 --> S5["5. Bottlenecks, SPOF & Tradeoffs"]`,
    diagramCaption:
      "시스템 디자인 면접에서 요구사항 정의부터 용량 산정, 심화 설계, 트레이드오프 정리까지 이어지는 45분 표준 진행 로드맵",
    decisionMatrix: [
      {
        scenario: "용량 산정 결과 Peak 쓰기 QPS 500, 총 데이터 5년 200GB",
        choice: "단일 Primary RDB + Read Replica + 선택적 Redis 캐시",
        why: "수백 TPS와 수백 GB는 수직 확장과 인덱스 튜닝으로 충분하며, 성급한 샤딩은 조인·트랜잭션 복잡도만 폭증시킵니다.",
        pitfall: "트래픽 규모 근거 없이 습관적으로 Kafka + Cassandra + Kubernetes 멀티 클러스터를 그리면 오버엔지니어링으로 감점됩니다.",
      },
      {
        scenario: "Peak 읽기 QPS 200,000, 미디어 대역폭 50Gbps 초과",
        choice: "CDN 오프로딩 + L1/L2 캐시 계층 + Read Replica 수평 확장",
        why: "애플리케이션 서버와 DB 앞단에서 정적·핫 데이터를 90% 이상 흡수하지 않으면 오리진 네트워크와 DB CPU가 즉시 포화됩니다.",
        pitfall: "대역폭 계산에서 Byte와 bit(×8)를 혼동해 10Gbps NIC 1대로 충분하다고 잘못 판단하는 실수를 주의해야 합니다.",
      },
      {
        scenario: "면접 초반에 모든 기능을 동시에 설계하려다 시간이 20분 이상 경과",
        choice: "핵심 경로(Happy Path + 가장 어려운 1~2개 기능)로 범위 명시적 축소",
        why: "인증·어드민·결제 정산 배치까지 다 건드리면 정작 중요한 핵심 아키텍처 심화 점수를 받지 못합니다.",
        pitfall: "면접관과 합의 없이 임의로 중요 기능을 생략하지 말고 '이 부분은 표준 OAuth2로 가정하고 피드 팬아웃에 집중하겠습니다'라고 선언합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-why-capacity-estimation",
        question: "실제 시스템 디자인 면접에서 Back-of-the-envelope 계산이 아키텍처 결정을 바꾼 구체적인 사례를 들어 설명해보세요.",
        intent:
          "단순 숫자 놀음이 아니라 용량 계산 결과를 실제 DB/네트워크/캐시 설계에 연결할 줄 아는지 평가합니다.",
        modelAnswer:
          "예를 들어 URL 단축기를 설계할 때 월간 신규 URL이 1억 건이라면 일일 약 `3.3 × 10^6`건, 평균 쓰기는 `~38 QPS`, 읽기:쓰기 100:1 가정 시 읽기는 `~3,800 QPS`(Peak ~1만 QPS)입니다. 이 숫자가 나오면 '쓰기는 단일 RDB로도 충분하지만, 5년 저장 시 `1억 × 12 × 5 = 60억 행` × `500B` = `3TB`이므로 ID 생성 분산과 추후 샤딩 대비가 필요하다'는 결론이 나옵니다. 또한 1일 읽기 `3.3억 건` 중 20% 핫 URL 캐싱 시 `6,600만 × 500B ≈ 33GB`이므로 Redis 64GB 노드 1~2대로 80% 이상의 DB 조회를 막을 수 있다는 정량적 근거가 즉시 도출됩니다.",
        followUp:
          "만약 동영상 스트리밍 서비스처럼 QPS는 낮지만 레코드 크기가 수 GB라면 계산의 초점이 어떻게 달라지나요?",
      },
      {
        id: "qa-db-choice-framework",
        question: "면접에서 RDB(PostgreSQL/MySQL)와 NoSQL(DynamoDB/Cassandra) 중 무엇을 쓸지 어떤 기준으로 근거를 제시하나요?",
        intent:
          "유행이 아닌 트랜잭션·접근 패턴·쓰기 처리량·조인 요구사항 기준으로 DB를 선택하는 논리를 확인합니다.",
        modelAnswer:
          "첫째, **ACID 트랜잭션과 정합성**(결제·재고·계좌)이 필수이거나 다중 조건 쿼리·조인이 많고 규모가 수 TB 이내라면 검증된 **RDB(Primary + Replica)**를 1순위로 둡니다. 둘째, 쓰기 QPS가 수만~수십만을 넘어 단일 RDB 샤딩 운영 부담이 크거나, 키-값/시계열 기반 단순 조회 패턴(`partition_key + sort_key`), 스키마 유연성, 멀티 리전 고가용성(AP)이 핵심이라면 **DynamoDB/Cassandra** 같은 분산 NoSQL을 선택합니다. 항상 선택과 함께 '이 선택으로 포기하는 것(예: NoSQL 선택 시 Ad-hoc 조인과 멀티 파티션 ACID 불가)'을 반드시 병기합니다.",
        followUp:
          "단일 RDB가 쓰기 병목에 부딪혔을 때 바로 NoSQL로 이관하기 전에 먼저 취할 수 있는 단계적 확장 수단은 무엇인가요?",
      },
    ],
    examTraps: [
      {
        trap: "평균 QPS만으로 서버 대수와 DB 스펙을 산정한다",
        reason:
          "실제 트래픽은 출퇴근 시간, 푸시 알림 발송 직후, 선착순 오픈 시 평균의 3~10배 이상 집중되며 시스템은 평균이 아닌 피크에서 무너집니다.",
        fix: "항상 `Peak QPS = Avg QPS × (2~5배, 이벤트성은 10배+)`를 기준으로 용량과 Auto-scaling 버퍼를 산정합니다.",
      },
      {
        trap: "100MB 이미지/동영상 처리 설계에서 1초당 1,000건 = '100GB/s = 100Gbps'로 bit와 Byte를 혼동한다",
        reason:
          "네트워크 대역폭은 보통 bps(bit per second)이고 파일 크기는 Byte 단위이므로 8배 차이가 발생해 NIC/CDN 증설 규모를 8배 과소평가하게 됩니다.",
        fix: "스토리지는 `Bytes(GB/TB/PB)`, 네트워크 대역폭은 반드시 `× 8`을 곱해 `bps(Mbps/Gbps)`로 환산합니다.",
      },
    ],
    studyChecklist: [
      "45분 면접을 4단계(요구사항 5분 / 개략설계·용량 10분 / 심화 20분 / 마무리 10분)로 시간 배분해 연습했다.",
      "`1일 ≈ 10^5초`, `5년 ≈ 2,000일`, `Byte × 8 = bit`, `80/20 캐시 법칙`을 막힘없이 암산할 수 있다.",
      "단일 RDB/Redis/Kafka의 대략적 TPS 한계와 수평 확장 전환 임계점을 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Jeff Dean - Numbers Everyone Should Know (Latency Numbers)",
        url: "https://static.googleusercontent.com/media/research.google.com/en//people/jeff/stanford-295-talk.pdf",
      },
      {
        label: "AWS Well-Architected Framework - Performance Efficiency Pillar",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html",
      },
    ],
  },
  {
    slug: "sd-case-high-concurrency-payment-ticketing",
    stageId: "stage5-system-design",
    title: "[실전 설계 ①] 선착순 티켓팅 / 대규모 결제 정산 시스템",
    subtitle:
      "10만 동시 접속 좌석 선점(Waiting Queue · Redis 원자 차감 · DB 비관적/낙관적 락), 초과 판매(Overselling) 0건 보장과 PG 이중 결제 방지 · 대사(Reconciliation) 파이프라인",
    updatedAt: "2026-12-28",
    estimatedMinutes: 30,
    summaryPoints: [
      {
        label: "진입 제어와 부하 평탄화",
        text: "오픈 직후 수십만 트래픽을 DB에 그대로 보내지 않고 **가상 대기열(Redis Sorted Set)**과 **Token Bucket 유량 제어**로 처리 가능한 동시 접속자만 예매 서버로 입장시킵니다.",
      },
      {
        label: "좌석 선점과 초과 판매 방지",
        text: "수만 명이 몰리는 선착순 쿠폰/좌석은 **Redis Lua / DECR 원자 연산**으로 1차 컷오프하고, 최종 좌석 배정·주문 생성은 RDB `SELECT ... FOR UPDATE` 또는 **조건부 원자 UPDATE(`WHERE stock >= qty`)**와 **선점 TTL**로 이중 검증합니다.",
      },
      {
        label: "결제 무결성과 사후 정산",
        text: "결제 승인은 `Idempotency-Key`와 **상태 머신(`READY → IN_PROGRESS → PAID`)**으로 이중 출금을 막고, 원장(Ledger)은 **복식부기 불변 로그**로 기록한 뒤 매일 PG사와 **대사(Reconciliation)** 배치를 돌려 1원 오차도 검출합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "virtual-waiting-queue-and-seat-lock",
        term: "가상 대기열(Waiting Room)과 2단계 좌석 선점 모델",
        englishTerm: "Virtual Waiting Queue & Two-Phase Seat Reservation",
        oneLineDef:
          "초기 폭주 트래픽을 경량 대기열에 격리해 DB 커넥션 고갈을 막고, 입장한 사용자에게만 TTL이 부여된 임시 좌석 홀드(Hold)를 허가하는 아키텍처입니다.",
        whyItExists:
          "공연 1만 석에 50만 명이 동시 접속할 때 49만 명의 실패할 요청이 RDB 트랜잭션과 커넥션 풀을 점유하면, 정작 당첨자 1만 명조차 결제를 못 하고 시스템 전체가 뻗습니다.",
        howItWorks: [
          "**가상 대기열 (Redis ZSET)**: 입장 토큰 발급 시 `ZADD waiting_queue <timestamp_seq> <user_id>`로 순번을 부여하고, 워커가 처리 용량만큼 `ZPOPMIN`으로 활성 큐(`active_tokens`)로 이동시켜 폴링/SSE로 순번을 안내합니다.",
          "**1차 재고/좌석 선점 (Hold with TTL)**: 좌석 선택 시 Redis `SET seat:{showId}:{seatId} {userId} NX EX 300` 또는 Lua 스크립트로 5분간 임시 점유권을 부여해 타인의 중복 진입을 차단합니다.",
          "**2차 DB 확정 (Optimistic/Atomic Lock)**: 결제 승인 직전 RDB에서 `UPDATE seats SET status='SOLD', owner_id=? WHERE id=? AND status IN ('AVAILABLE','HELD') AND (hold_user_id=? OR hold_expires_at < NOW())`로 최종 소유권을 확정합니다.",
          "**만료 회수**: 5분 내 미결제 시 Redis TTL 만료 및 지연 큐/스위퍼가 좌석을 `AVAILABLE`로 복구합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Redis Sorted Set (ZSET)",
            role: "밀리초+시퀀스 스코어로 공정한 선착순 순번 부여 및 ZRANK O(log N) 실시간 대기 순위 조회",
            example: "ZADD queue:concert1 1735364400001 user:991",
          },
          {
            name: "Seat Hold TTL (5~10분)",
            role: "결제 입력 중 다른 사용자가 채가지 못하게 보호하되, 이탈 시 자동 회수해 유령 매진 방지",
            example: "SET seat:101:A12 user:991 NX EX 300",
          },
          {
            name: "Fencing Token",
            role: "TTL 만료 직후 지연 도착한 구 점유자의 결제 커밋을 단조 증가 토큰 비교로 거부",
            example: "WHERE hold_version = :token",
          },
        ],
        mentalModel:
          "가상 대기열은 **공연장 매표소 앞 바리케이드와 번호표**, Redis 좌석 Hold는 **결제창에 5분 타이머를 띄워주는 장바구니**, DB 조건부 UPDATE는 **최종 발권 도장**입니다.",
      },
      {
        id: "payment-ledger-and-reconciliation",
        term: "결제 상태 머신, 복식부기 원장과 정산 대사(Reconciliation)",
        englishTerm: "Payment State Machine, Double-Entry Ledger & Reconciliation",
        oneLineDef:
          "외부 PG 통신 불확실성 속에서도 이중 결제·유실 결제를 방지하고, 모든 금액 이동을 불변 장부와 일일 교차 검증으로 보증하는 금융 아키텍처입니다.",
        whyItExists:
          "PG 승인 API 호출 중 타임아웃이 나면 PG사는 결제를 완료했는데 우리 DB는 미완료로 남을 수 있으며, 단순 `balance` UPDATE는 오차 발생 시 자금 흐름 추적(Audit)이 불가능합니다.",
        howItWorks: [
          "**외부 API 트랜잭션 분리**: PG HTTP 호출을 DB `@Transactional` 안에 절대 넣지 않고, `READY → PG_REQUESTED`(커밋) → PG API 호출 → `PAID/FAILED`(커밋)로 쪼개 DB 커넥션 풀 점유를 최소화합니다.",
          "**상태 전이 & 멱등성**: `WHERE order_id = ? AND status = 'PG_REQUESTED'` 조건부 업데이트와 `Idempotency-Key`로 중복 승인 및 취소/승인 경합(Race)을 차단합니다.",
          "**복식부기 원장 (Append-Only Ledger)**: 잔액 컬럼만 덮어쓰지 않고 `ledger_entries`에 `DEBIT(출금 계좌)`와 `CREDIT(입금/수수료 계좌)` 쌍을 불변 행으로 적재해 합계가 항상 0이 되도록 합니다.",
          "**대사(Reconciliation) 배치**: 매시간/매일 PG 정산 파일(SFTP/API)과 내부 원장을 전수 대조해 불일치 건(PG 성공·내부 미반영 등)을 자동 보정 또는 운영 알람으로 검출합니다.",
        ],
        comparison: {
          title: "선착순 재고 차감 동시성 제어 전략 비교",
          headers: ["방식", "적합 규모 및 특성", "장점 / 한계"],
          rows: [
            [
              "DB 비관적 락 (`FOR UPDATE`)",
              "초당 수백~천 TPS, 엄격한 단건 정합성",
              "구현 단순·초과 판매 0% / 핫 로우 경합 시 커넥션 풀 고갈",
            ],
            [
              "DB 낙관적 락 (`version`)",
              "충돌 빈도가 낮은 일반 상품 수정",
              "락 대기 없음 / 선착순 경합 시 재시도 폭주로 실패율·부하 급증",
            ],
            [
              "Redis 원자 차감 + Kafka 비동기 DB 반영",
              "수만~수십만 TPS 선착순 쿠폰·티켓 오픈",
              "초고성능·DB 보호 / Redis-DB 장애 복구 및 최종 동기화 설계 필수",
            ],
          ],
        },
        mentalModel:
          "결제 시스템은 **비행기 블랙박스**와 같아서, 현재 잔액 숫자 하나만 적는 것이 아니라 **모든 돈의 출입 내역(복식부기 원장)**을 지우지 않고 기록한 뒤 외부 은행 명세서(PG 정산)와 매일 대조해야 신뢰할 수 있습니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Waiting Queue Admission",
        detail:
          "오픈 트래픽을 CDN 정적 대기 페이지와 Redis ZSET 대기열에 수렴시켜 시스템 가용 처리율만큼만 입장 토큰(JWT)을 발급합니다.",
        tag: "Load Leveling",
      },
      {
        step: "02",
        title: "Atomic Seat Hold (Redis)",
        detail:
          "입장한 사용자가 좌석을 고르면 Redis Lua 스크립트로 `NX EX 300` 임시 선점을 획득하고 다른 동시 선택을 즉시 탈락시킵니다.",
        tag: "Concurrency",
      },
      {
        step: "03",
        title: "Decoupled PG Payment",
        detail:
          "DB 트랜잭션 밖에서 `Idempotency-Key`와 함께 PG 승인을 요청하고, 결과 수신 시 짧은 DB 트랜잭션으로 주문 확정 및 복식부기 원장을 기록합니다.",
        tag: "Payment TX",
      },
      {
        step: "04",
        title: "Async Issuance & Reconciliation",
        detail:
          "Outbox + Kafka로 티켓 발권·알림을 비동기 처리하고, PG 정산 데이터와 원장을 대조하는 일일 대사 배치로 누락/이중 결제를 사후 검증합니다.",
        tag: "Settlement",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant U as User
  participant Q as Waiting Queue (Redis ZSET)
  participant T as Ticket API
  participant R as Redis Seat Lock
  participant DB as Order/Ledger DB
  participant PG as External PG
  U->>Q: Enter Queue & Poll Rank
  Q-->>U: Issue Admission Token
  U->>T: Hold Seat (Token)
  T->>R: SET seat:A12 userId NX EX 300
  R-->>T: OK (Hold 5m)
  U->>T: Request Pay (Idempotency-Key)
  T->>DB: TX1: Update Order PG_REQUESTED
  T->>PG: Charge (Timeout 3s, Idempotency-Key)
  PG-->>T: Approved (pg_tx_id)
  T->>DB: TX2: Confirm Seat + Append Ledger + Outbox`,
    diagramCaption:
      "가상 대기열 입장 제어 → Redis TTL 좌석 선점 → DB 트랜잭션 분리형 PG 승인 및 복식부기 원장 기록 흐름",
    decisionMatrix: [
      {
        scenario: "100개 한정 선착순 쿠폰에 10만 명이 동시 클릭",
        choice: "Redis `SISMEMBER` + `DECR` Lua 스크립트(1차 컷오프) + Kafka → DB 저장",
        why: "DB에 10만 개의 락 경합을 보내지 않고 Redis 단일 스레드 원자 연산으로 정확히 100명만 통과시킵니다.",
        pitfall: "Lua에서 `DECR` 전 잔여 수량 체크를 빼먹거나, Redis 장애 시 DB로 트래픽이 직행하면 즉시 다운됩니다.",
      },
      {
        scenario: "PG 승인 성공 응답이 네트워크 단절로 유실되어 타임아웃 발생",
        choice: "주문 상태를 `UNKNOWN`으로 마킹 후 PG 조회 API(Status Inquiry)로 상태 동기화 + 자동 망취소",
        why: "타임아웃을 무조건 실패로 간주하면 고객 카드는 긁히고 티켓은 미발권되는 최악의 CS 장애가 납니다.",
        pitfall: "망취소(Net-Cancel) API조차 타임아웃 날 수 있으므로 비동기 재시도 워커와 일일 대사 배치가 최후 보루여야 합니다.",
      },
      {
        scenario: "좌석 상태 조회(예매 가능 좌석 맵) 트래픽이 예매 시도보다 50배 높음",
        choice: "좌석 맵 조회는 CDN/Redis 1~2초 캐시로 서빙하고, 최종 선점만 원자 연산 수행",
        why: "좌석 선택 UI에서 1초의 스탈네스(Staleness)를 허용하면 DB 읽기 부하를 98% 이상 줄일 수 있습니다.",
        pitfall: "좌석 맵 캐시에서 이미 팔린 좌석을 눌렀을 때 서버의 2차 원자 검증에서 깔끔하게 `409 Conflict` + 새로고침을 안내해야 합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-pg-inside-transaction",
        question: "결제 승인 로직에서 외부 PG API 호출을 DB `@Transactional` 내부에 넣으면 왜 위험한가요?",
        intent:
          "DB 커넥션 풀 고갈(Pool Exhaustion)과 롤백/장기 락 전파 문제를 실무 관점에서 짚어내는지 확인합니다.",
        modelAnswer:
          "PG사 API는 외부 네트워크를 타므로 정상 응답도 300~800ms, 장애 시 5~30초까지 지연됩니다. 이 호출을 DB 트랜잭션 안에 두면 PG 응답을 기다리는 동안 DB 커넥션과 테이블 Row Lock을 계속 점유하게 됩니다. 동시 결제 요청이 몰려 커넥션 풀(예: HikariCP 20개)이 모두 PG 대기 스레드로 차면, 결코 결제와 무관한 로그인·조회 API까지 커넥션을 얻지 못해 서비스 전체가 장애에 빠집니다. 또한 PG 승인 성공 후 DB 커밋 단계에서 데드락이 발생하면 DB는 롤백되지만 PG 결제는 이미 승인되는 불일치가 생깁니다. 따라서 `선점/준비 커밋 → PG 외부 호출 → 결과 확정 커밋`으로 트랜잭션 경계를 반드시 분리해야 합니다.",
        followUp:
          "그럼 PG 승인은 성공했는데 직후 결과 확정 DB 커밋이 일시적 DB 장애로 실패하면 어떻게 복구하나요?",
      },
      {
        id: "qa-redis-oversell-recovery",
        question: "Redis 원자 연산으로 선착순 재고를 차감한 뒤 Kafka 컨슈머나 Redis 자체가 다운되면 초과 판매나 누락은 어떻게 막나요?",
        intent:
          "인메모리 캐시 기반 재고 차감의 장애 복구(Warm-up, Persistence, DB 최종 제약) 전략을 묻습니다.",
        modelAnswer:
          "Redis를 1차 게이트키퍼로 쓰더라도 **최종 진실의 원천(Source of Truth)은 RDB**에 둡니다. 첫째, DB `coupons` 또는 `seats` 테이블에 `CHECK (remaining >= 0)` 제약과 `UNIQUE(event_id, user_id)` 제약을 두어 어떤 버그가 와도 물리적 초과 판매와 중복 발급을 DB 레벨에서 원천 차단합니다. 둘째, Redis 재고 차감 성공 후 발급권을 바로 주지 않고 Kafka(Outbox 패턴 대용으로 Redis Streams 또는 RDB 대기 상태)에 적재해 컨슈머가 DB를 확정하면 발급 완료 처리합니다. 셋째, Redis 노드 장애로 장애 조치(Failover) 시 복제 지연으로 재고가 과다 계상될 위험을 줄이기 위해 `WAIT` 명령 또는 장애 복구 직후 RDB 기준 남은 재고를 계산해 Redis 키를 재워밍(Re-warm)하는 절차를 둡니다.",
        followUp:
          "Redis Sentinel이나 Cluster에서 마스터-레플리카 비동기 복제 중 마스터가 죽으면 이미 차감된 재고 카운트가 유실될 수 있는데 어떻게 대응할 건가요?",
      },
    ],
    examTraps: [
      {
        trap: "애플리케이션 코드에서 `if (stock > 0) { stock = stock - 1; save(stock); }` 형태의 Read-Modify-Write를 사용한다",
        reason:
          "동시 스레드 100개가 모두 `stock == 1`을 읽고 통과하는 Lost Update가 발생해 재고 1개 상품이 100명에게 팔립니다.",
        fix: "RDB `UPDATE items SET stock = stock - 1 WHERE id = ? AND stock > 0`, 비관적 락(`FOR UPDATE`), 또는 Redis Lua 원자 스크립트를 사용합니다.",
      },
      {
        trap: "결제 잔액을 단순히 `user.balance += amount` 한 컬럼만 업데이트하고 이력을 남기지 않는다",
        reason:
          "정산 시점에 금액이 틀려도 어느 시점, 어느 거래에서 10원이 비었는지 추적 및 감사가 불가능합니다.",
        fix: "모든 금전 변동은 `DEBIT`/`CREDIT` 쌍의 불변 원장(Append-only Ledger)으로 기록하고 대사 배치로 검증합니다.",
      },
    ],
    studyChecklist: [
      "가상 대기열(Redis ZSET)을 통해 폭주 트래픽을 시스템 처리 용량 이하로 평탄화하는 흐름을 그릴 수 있다.",
      "Redis TTL 좌석 선점 + Fencing Token + DB 조건부 UPDATE 2단계 검증 구조를 설명할 수 있다.",
      "외부 PG 호출을 DB 트랜잭션에서 분리해야 하는 이유와 망취소·대사(Reconciliation) 배치를 설계할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Documentation - Distributed Locks & Atomic Lua Scripts",
        url: "https://redis.io/docs/latest/develop/use/patterns/distributed-locks/",
      },
      {
        label: "Martin Fowler - Patterns of Enterprise Application Architecture (Optimistic/Pessimistic Lock)",
        url: "https://martinfowler.com/eaaCatalog/optimisticOfflineLock.html",
      },
      {
        label: "Stripe Engineering - Ledger & Idempotent Payment Processing",
        url: "https://stripe.com/blog/idempotency",
      },
    ],
  },
  {
    slug: "sd-case-feed-chat-notification",
    stageId: "stage5-system-design",
    title: "[실전 설계 ②] 대용량 뉴스 피드 / 실시간 알림·채팅 아키텍처",
    subtitle:
      "Fan-out on Write vs Read 하이브리드 피드 모델, WebSocket 게이트웨이의 수평 확장과 Presence(접속 상태) Heartbeat, 대규모 실시간 푸시 파이프라인",
    updatedAt: "2026-12-28",
    estimatedMinutes: 25,
    summaryPoints: [
      {
        label: "하이브리드 Fan-out",
        text: "일반 유저 게시물은 작성 시 팔로워 피드 캐시에 미리 꽂아주는 **Fan-out on Write(Push)**로 10ms 내 읽기를 보장하고, 팔로워 수백만 명인 셀럽은 **Fan-out on Read(Pull)**로 병합하는 하이브리드 전략을 씁니다.",
      },
      {
        label: "상태 유지형 WebSocket 확장",
        text: "채팅 게이트웨이는 Stateful 커넥션을 유지하므로 **Redis Pub/Sub(또는 Kafka) + 세션 매핑 테이블(`userId → gatewayNode`)**로 서로 다른 게이트웨이에 붙은 유저 간 메시지를 중계합니다.",
      },
      {
        label: "메시지 순서·오프라인 전달",
        text: "채팅방 메시지는 타임스탬프가 아닌 **Snowflake 단조 증가 ID**로 정렬하고, 오프라인 유저는 미수신 커서(`last_read_seq`) 동기화와 **APNs/FCM 푸시 워커**로 보완합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "fanout-write-vs-read-hybrid",
        term: "뉴스 피드 Fan-out 전략: Push vs Pull vs Hybrid",
        englishTerm: "Fan-out on Write / Read / Hybrid",
        oneLineDef:
          "게시물 작성 시점에 팔로워들의 타임라인에 미리 복제할지(Push), 조회 시점에 팔로우 목록을 동적으로 조인할지(Pull) 결정해 쓰기 증폭과 읽기 지연을 교환하는 모델입니다.",
        whyItExists:
          "팔로워가 1,000만 명인 인플루언서가 글 1개를 쓸 때 Push만 쓰면 1,000만 건의 쓰기 스파이크(Celebrity Problem)가 터지고, 반대로 Pull만 쓰면 피드 열 때마다 수백 명을 DB 조인해야 해 읽기가 느려집니다.",
        howItWorks: [
          "**Fan-out on Write (Push)**: 일반 유저(`팔로워 < 임계값 N`, 예: 1만 명)가 글을 올리면 Kafka 비동기 워커가 각 팔로워의 Redis 피드 리스트(`ZSET feed:{userId}`에 `postId`와 `timestamp`만 저장)에 삽입합니다.",
          "**Fan-out on Read (Pull)**: 팔로워가 수십만 명 이상인 셀럽/공식 계정은 Fan-out을 생략하고, 별도 캐시(`celebrity_posts:{authorId}`)에만 둡니다.",
          "**Hybrid Merge on Read**: 팔로워가 피드를 열면 자신의 사전 계산된 `ZSET` 상위 K개와 자신이 팔로우하는 소수의 셀럽 게시물 캐시를 메모리에서 K-way 병합(Merge)하고, `postId` 목록을 Batch Hydrate합니다.",
          "**휴면 유저 최적화**: 최근 30일 미접속 유저의 Redis 피드 캐시는 갱신하지 않거나 용량을 축소해 메모리를 절약합니다.",
        ],
        comparison: {
          title: "뉴스 피드 Fan-out 모델 비교",
          headers: ["전략", "읽기 지연 / 비용", "쓰기 증폭 / 주요 약점"],
          rows: [
            [
              "`Fan-out on Write` (Push)",
              "읽기 `O(1)` 초저지연 (사전 조립된 피드 조회)",
              "팔로워 수에 비례한 쓰기 폭발(**Hot Celebrity Problem**)",
            ],
            [
              "`Fan-out on Read` (Pull)",
              "읽기 시 다수 팔로잉 DB/캐시 조회 및 병합으로 느림",
              "쓰기 비용 `O(1)` 최소, 핫 유저 쓰기 스파이크 없음",
            ],
            [
              "`Hybrid` (일반 Push + 셀럽 Pull)",
              "일반 피드 즉시 반환 + 소수 셀럽만 병합해 P99 방어",
              "아키텍처 복잡도 증가(팔로워 수 임계치 동적 전환 관리)",
            ],
          ],
        },
        mentalModel:
          "Push는 **아침마다 구독자 집 현관에 신문을 미리 배달해두는 방식**이고, 셀럽까지 그렇게 배달하면 인쇄소 트럭이 마비되므로 **특집 호외는 구독자가 가판대(Pull)에서 직접 집어 가도록 섞는 것**이 하이브리드입니다.",
      },
      {
        id: "websocket-chat-and-presence",
        term: "분산 WebSocket 채팅 게이트웨이와 Presence Heartbeat",
        englishTerm: "Stateful WebSocket Gateway & Presence",
        oneLineDef:
          "수백만 동시 TCP/WebSocket 연결을 여러 게이트웨이에 분산 수용하고, 비동기 메시지 라우팅과 접속 상태(온라인/오프라인)를 정확히 추적하는 실시간 통신 구조입니다.",
        whyItExists:
          "HTTP와 달리 WebSocket은 특정 서버 인스턴스의 메모리 소켓을 장시간 점유하므로, 유저 A(Gateway 1)가 유저 B(Gateway 2)에게 보낸 메시지를 라우팅할 세션 디렉터리와 브로커가 필요합니다.",
        howItWorks: [
          "**세션 등록 & 라우팅**: 클라이언트가 L4/L7 LB를 통해 Gateway에 연결하면, Redis에 `user_conn:{userId} -> gateway_id`를 등록하고 Gateway는 자신의 토픽/채널(`gw:{gateway_id}`)을 구독합니다.",
          "**메시지 전달 경로**: A가 메시지를 보내면 Chat Service가 영속 DB(Cassandra/DynamoDB, `partition=channel_id, clustering=message_id`)에 저장한 뒤 B가 붙은 Gateway 채널로 Push해 실시간 전달합니다.",
          "**동기화 & 재연결**: 네트워크 단절 후 재접속 시 클라이언트가 마지막으로 받은 `last_message_id` 이후 델타만 서버에서 Pull해 유실 없이 갭을 채웁니다.",
          "**Presence (온라인 표시)**: 잦은 접속/해제 깜빡임(Flapping)을 막기 위해 5초마다 Heartbeat를 받고, 마지막 수신 시각이 30초(`TTL 30s`) 이상 지나야 오프라인으로 판정하며, 그룹 내 상태 전파는 1:1/소규모 방에서만 구독합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Cassandra / ScyllaDB (Chat History)",
            role: "채팅방 ID를 파티션 키, Snowflake 메시지 ID를 클러스터링 키로 두어 시간순 범위 조회(Pagination)를 O(1) 디스크 순차 읽기로 처리",
            example: "PRIMARY KEY ((channel_id), message_id) WITH CLUSTERING ORDER BY (message_id DESC)",
          },
          {
            name: "Cursor-based Sync",
            role: "오프라인 동안 쌓인 메시지를 읽지 않은 마지막 ID 기준으로 페이지네이션 재동기화",
            example: "GET /channels/{id}/messages?after={last_msg_id}&limit=50",
          },
          {
            name: "Notification Fan-out Worker",
            role: "오프라인이거나 앱 백그라운드인 유저를 선별해 알림 템플릿·디바이스 토큰을 조회하고 APNs/FCM으로 비동기 전송",
            example: "Kafka -> Push Worker -> APNs/FCM (Circuit Breaker + Retry)",
          },
        ],
        mentalModel:
          "WebSocket 게이트웨이는 **아파트 인터폰 교환기**입니다. 누가 몇 동 몇 호 교환기(Gateway)에 꽂혀 있는지 안내판(Redis)에 적어두고, 부재중(Offline)이면 문자 메시지(FCM/APNs)로 돌려줍니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Post Write & Async Fan-out",
        detail:
          "게시글 작성 시 원본 DB 저장 후 Kafka로 발행하면, Fan-out 워커가 일반 작성자 팔로워의 Redis 피드 `ZSET`에 `postId`를 비동기 적재합니다.",
        tag: "Feed Write",
      },
      {
        step: "02",
        title: "Hybrid Feed Read & Hydrate",
        detail:
          "피드 조회 시 개인 Redis `ZSET`과 팔로우 중인 셀럽 게시글 캐시를 K-way 병합하고, 작성자·좋아요 수를 배치로 채워 반환합니다.",
        tag: "Feed Read",
      },
      {
        step: "03",
        title: "Stateful Chat Gateway & Broker",
        detail:
          "유저가 WebSocket Gateway에 연결되면 Redis에 노드 위치를 등록하고, 메시지는 DB 영속화 후 수신자 노드의 Redis Pub/Sub 채널로 라우팅됩니다.",
        tag: "Realtime Chat",
      },
      {
        step: "04",
        title: "Offline Fallback & Push Queue",
        detail:
          "수신자가 오프라인이거나 ACK가 없으면 알림 파이프라인(Kafka + APNs/FCM 워커)이 사용자 알림 설정·방해금지 시간을 검증해 푸시를 발송합니다.",
        tag: "Notification",
      },
    ],
    architectureMermaid: `flowchart LR
  UA["User A (WebSocket)"] --> GW1["Gateway Node 1"]
  GW1 --> CHAT["Chat / Feed Service"]
  CHAT --> MSGDB["Message DB (Cassandra)"]
  CHAT --> REDIS["Redis (Session Map + Feed ZSET)"]
  CHAT --> PUB["Redis Pub/Sub / Kafka"]
  PUB --> GW2["Gateway Node 2"] --> UB["User B (Online)"]
  PUB --> PUSH["Push Worker (APNs / FCM)"] --> UOFF["User C (Offline)"]`,
    diagramCaption:
      "실시간 WebSocket 게이트웨이 세션 라우팅, 메시지 영속화, 피드 캐시 및 오프라인 APNs/FCM 푸시 분기 아키텍처",
    decisionMatrix: [
      {
        scenario: "팔로워 5,000만 명인 K-POP 스타가 새 포스트를 업로드",
        choice: "`Fan-out on Read` 경로로 자동 우회 (셀럽 전용 캐시 적재)",
        why: "5,000만 명 피드 리스트에 일일이 `ZADD`하면 Kafka 지연(Lag)과 Redis 쓰기 폭주로 일반 유저 피드까지 수십 분 지연됩니다.",
        pitfall: "유저 팔로워 수가 임계값을 넘나들 때 Push와 Pull 리스트 중복 노출을 ID 기준 중복 제거(Deduplication)로 막아야 합니다.",
      },
      {
        scenario: "대규모 오픈채팅방(1만 명 이상)에서 모든 멤버의 온라인/오프라인 상태를 실시간 브로드캐스트",
        choice: "대규모 방에서는 Presence 실시간 브로드캐스트 비활성화(On-demand 또는 접속자 수만 집계)",
        why: "1만 명이 출입할 때마다 `N^2` 수준의 상태 변경 이벤트가 발생해 채팅 메시지 자체보다 Presence 트래픽이 대역폭을 잠식합니다.",
        pitfall: "소규모 DM(1:1)과 대규모 오픈채팅방에 동일한 Presence 전파 규칙을 적용하면 게이트웨이 CPU가 포화됩니다.",
      },
      {
        scenario: "실시간 알림 발송 시 프로모션 전체 푸시(1,000만 명 대상)와 결제 보안 알림이 같은 큐를 공유",
        choice: "우선순위별 토픽/워커 풀 물리 분리 (Critical Transactional vs Marketing Bulk)",
        why: "마케팅 배치 푸시 1,000만 건이 큐를 채웠을 때 OTP나 결제 승인 알림이 수십 분 뒤에 도착하는 Head-of-Line Blocking을 막아야 합니다.",
        pitfall: "APNs/FCM 외부 벤더 Rate Limit에 걸렸을 때 전체 워커가 블로킹되지 않도록 벤더별 격리 큐와 백오프를 둡니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-feed-push-pull",
        question: "뉴스 피드 설계에서 Fan-out on Write와 Fan-out on Read의 장단점을 비교하고, 하이브리드 기준은 어떻게 잡나요?",
        intent:
          "트래픽 패턴에 따른 쓰기/읽기 비용 교환과 Hot Celebrity 문제 해결 능력을 검증합니다.",
        modelAnswer:
          "Fan-out on Write(Push)는 글 작성 시 팔로워들의 피드 캐시에 미리 `postId`를 밀어 넣기 때문에, 읽기 시 단일 Redis `ZREVRANGE` 호출로 10ms 내에 피드를 줄 수 있어 읽기 비중이 압도적인 SNS에 유리합니다. 하지만 팔로워가 수백만 명인 셀럽이 글을 쓰면 쓰기 증폭으로 큐 지연과 Redis 부하가 폭발합니다. 반면 Fan-out on Read(Pull)는 쓰기는 O(1)로 가볍지만 읽을 때마다 팔로잉 N명의 글을 긁어와 병합해야 해 지연시간이 깁니다. 따라서 실무에서는 팔로워 수 임계값(예: 1만~5만 명)을 기준으로 일반 계정은 Push, 셀럽 계정은 Pull로 처리하고 읽기 시점에서 두 리스트를 병합하는 하이브리드 구조를 사용합니다.",
        followUp:
          "피드 캐시에 게시글 전체 JSON을 저장하지 않고 `postId`와 `score`만 저장하는 이유는 무엇인가요?",
      },
      {
        id: "qa-chat-ordering-and-ws-deploy",
        question: "분산 WebSocket 채팅 서버를 무중단 배포(롤링 업데이트)하거나 채팅 메시지 순서를 보장하려면 어떻게 설계하나요?",
        intent:
          "Stateful 연결의 Graceful Shutdown(Connection Draining)과 분산 환경 메시지 순서 정렬 원리를 확인합니다.",
        modelAnswer:
          "첫째, 메시지 순서는 다중 서버 간 NTP 시계 오차(`Clock Skew`) 때문에 서버 벽시계 타임스탬프로 정렬하면 순서가 뒤집힐 수 있습니다. 따라서 채팅방(`channel_id`) 단위로 단조 증가 시퀀스나 Snowflake ID를 부여해 정렬 기준으로 삼습니다. 둘째, WebSocket 서버 배포 시 기존 파드를 즉시 강제 종료하면 수만 명의 클라이언트가 1초에 동시에 재연결하는 Thundering Herd가 발생합니다. 이를 막기 위해 파드 종료 전 신규 연결을 막은 뒤, 서버가 클라이언트에게 `RECONNECT` 제어 프레임을 **Jitter(0~30초 무작위 지연)**와 함께 분산 전송해 정상 연결을 순차적으로 다른 노드로 이동시키는 Graceful Connection Draining을 구현합니다.",
        followUp:
          "클라이언트가 네트워크를 끊고 오프라인인 동안 상대방이 보낸 메시지가 푸시 알림으로도 누락되지 않게 하려면 송신 ACK를 어떻게 설계하나요?",
      },
    ],
    examTraps: [
      {
        trap: "피드 캐시(Redis)에 게시글 본문, 작성자 프로필, 좋아요 수 전체 JSON을 복사해 저장한다",
        reason:
          "원본 게시글 수정·삭제·프로필 사진 변경 시 수백만 팔로워 피드 캐시를 전부 찾아 수정해야 하며 메모리 비용이 수십 배 증가합니다.",
        fix: "피드 리스트에는 `(post_id, timestamp)`만 저장하고, 조회 시점에 별도 Post/User 캐시(MGET)로 조합(Hydration)합니다.",
      },
      {
        trap: "WebSocket 서버에 L7 Stickiness(Sticky Session)만 믿고 Pub/Sub 브로커 없이 인메모리 세션으로만 통신한다",
        reason:
          "유저 A와 B가 서로 다른 게이트웨이 인스턴스에 연결되는 순간 메시지를 전달할 수 없으며 오토스케일링이 불가능합니다.",
        fix: "게이트웨이 간 크로스 노드 메시지 라우팅을 위해 반드시 Redis Pub/Sub 또는 Kafka 브로커와 중앙 세션 매핑을 둡니다.",
      },
    ],
    studyChecklist: [
      "Fan-out on Write, Read, Hybrid의 쓰기 증폭·읽기 지연·Hot Celebrity 대응을 비교 설명할 수 있다.",
      "WebSocket 게이트웨이의 다중 노드 간 메시지 라우팅과 Graceful Reconnect(Jitter) 배포 전략을 설명할 수 있다.",
      "Presence Heartbeat TTL 설정과 대규모 채팅방에서의 Flapping/브로드캐스트 폭주 회피 방법을 안다.",
      "알림 시스템의 Transactional vs Bulk 우선순위 큐 분리 및 멱등·재시도 설계를 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Pub/Sub & Streams for Real-time Messaging",
        url: "https://redis.io/docs/latest/develop/pubsub/",
      },
      {
        label: "Apache Cassandra Data Modeling (Time-Series / Messaging)",
        url: "https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html",
      },
    ],
  },
  {
    slug: "sd-case-url-shortener-id-generator",
    stageId: "stage5-system-design",
    title: "[실전 설계 ③] URL 단축기(TinyURL)와 분산 고유 ID 생성기(Snowflake)",
    subtitle:
      "62진법(Base62) 인코딩과 7자리 주소 공간 계산, Hash 충돌 회피 vs 분산 ID 생성(UUID·DB Ticket·Snowflake 64비트 구조·Clock Skew 대응), 301 vs 302 리다이렉트 선택",
    updatedAt: "2026-12-28",
    estimatedMinutes: 20,
    summaryPoints: [
      {
        label: "62^7 ≈ 3.5조 공간",
        text: "영문 대소문자+숫자 62개 문자로 7자리를 만들면 `62^7 ≈ 3.52조` 개의 단축 URL을 표현할 수 있어 초당 1,000건씩 100년간 생성해도 고갈되지 않습니다.",
      },
      {
        label: "해시 충돌 vs Snowflake ID",
        text: "MD5/SHA256 앞 7자리를 자르면 충돌 검사·재해싱 DB 조회가 필요하지만, **분산 고유 ID 생성기(Snowflake/Ticket)** 결과를 Base62 인코딩하면 충돌 없는 `O(1)` 생성이 가능합니다.",
      },
      {
        label: "Snowflake 64비트와 시간 역전",
        text: "Snowflake는 `1(부호) + 41(ms 타임스탬프) + 10(머신 ID) + 12(시퀀스)` 64비트로 **중앙 조정 없이 시간순 정렬 가능한 고유 ID**를 생성하며, NTP **Clock Skew(시간 역전)** 방어 로직이 핵심입니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "url-shortener-encoding-and-redirect",
        term: "URL 단축 인코딩 전략과 301 vs 302 리다이렉트",
        englishTerm: "Base62 Encoding & HTTP 301 vs 302",
        oneLineDef:
          "고유 숫자 ID를 Base62 문자열로 변환해 충돌 없이 단축 키를 만들고, 비즈니스 목적(SEO/캐시 vs 클릭 분석)에 따라 영구/임시 리다이렉트 헤더를 선택하는 설계입니다.",
        whyItExists:
          "임의 해시 문자열을 자르면 생일 역설(Birthday Paradox)로 인해 데이터가 쌓일수록 충돌 재시도 비용이 커지고, 잘못된 리다이렉트 코드는 서버 부하와 통계 집계를 왜곡합니다.",
        howItWorks: [
          "**해시 후 절단 방식**: `MD5(longUrl)` 앞 7자리를 취하면 동일 URL에 대해 멱등성이 생기지만 충돌 시 Salt를 붙여 재시도하고 DB 존재 여부를 확인해야 하며, 동일 ID가 예측 가능하지 않은 장점이 있습니다.",
          "**ID 생성 + Base62 인코딩 방식**: 분산 ID 생성기가 발급한 정수 ID를 `0-9a-zA-Z` 62진법으로 인코딩하면 충돌이 원천적으로 0이며 DB 사전 중복 조회가 필요 없습니다(예측 방지가 필요하면 비트 셔플/Feistel 치환이나 랜덤 Salt 결합).",
          "**301 (Moved Permanently)**: 브라우저와 CDN이 리다이렉트를 영구 캐싱하므로 오리진 서버 부하가 극소화되지만, 이후 클릭 수·유입 경로 통계를 서버에서 수집할 수 없습니다.",
          "**302 (Found) / 307**: 매 클릭마다 단축기 서버(또는 엣지 로거)를 경유하므로 실시간 클릭 분석·A/B 테스트·타겟 URL 수정이 가능하지만 서버 읽기 QPS가 높아지므로 Redis 캐싱이 필수입니다.",
        ],
        comparison: {
          title: "HTTP 301 vs 302 리다이렉트 및 단축 키 생성 비교",
          headers: ["설계 선택", "핵심 이점", "트레이드오프 / 주의점"],
          rows: [
            [
              "`301 Moved Permanently`",
              "브라우저/CDN 캐싱으로 오리진 부하 대폭 절감",
              "서버 측 클릭 트래픽·지역·리퍼러 통계 추적 불가, URL 수정 반영 지연",
            ],
            [
              "`302 Found`",
              "매 요청 추적 가능, 분석(Analytics) 및 동적 타겟 변경 용이",
              "모든 리다이렉트 트래픽을 서버/Redis가 받아야 함",
            ],
            [
              "`Snowflake/Range ID` + `Base62`",
              "충돌 0%, 사전 중복 조회 불필요, 단조 증가 인덱스 성능 우수",
              "순차 패턴 노출 시 경쟁사 크롤링·트래픽 규모 추정에 취약(비선형 치환으로 보완)",
            ],
          ],
        },
        mentalModel:
          "**301**은 우체국에 '아예 이사 갔으니 앞으로 내비게이션 주소를 바꿔서 가라'고 등록하는 것, **302**는 '매번 안내 데스크에 들러 오늘 어느 방으로 가야 하는지 묻고 이동하라'고 하는 것입니다.",
      },
      {
        id: "snowflake-64bit-id-generator",
        term: "분산 고유 ID 생성기: Snowflake 64비트 구조와 Clock Skew 대응",
        englishTerm: "Distributed Unique ID Generator (Twitter Snowflake)",
        oneLineDef:
          "중앙 DB 락 경합 없이 각 노드가 독립적으로 초당 수백만 개의 64비트 정수(k-sorted, B-Tree 친화적) 고유 ID를 생성하는 분산 알고리즘입니다.",
        whyItExists:
          "UUID v4(128비트)는 완전 무작위라서 MySQL InnoDB Clustered Index(B+Tree)에 INSERT할 때 페이지 분할(Page Split)과 랜덤 디스크 I/O가 급증해 쓰기 성능이 무너집니다.",
        howItWorks: [
          "**비트 레이아웃 (64-bit signed long)**: `1 bit(항상 0, 양수 보장) + 41 bits(커스텀 Epoch 기준 ms 타임스탬프 ≈ 69년) + 10 bits(Datacenter 5 + Worker 5 = 1,024대) + 12 bits(밀리초당 시퀀스 0~4,095)`로 구성됩니다.",
          "**초고속 로컬 생성**: 단일 노드는 네트워크 왕복 없이 `1ms`당 최대 `4,096`개, 즉 초당 `409.6만` 개의 충돌 없는 ID를 생성할 수 있습니다.",
          "**워커 ID 할당**: ZooKeeper/etcd/K8s StatefulSet 인덱스나 DB 레지스트리에서 부팅 시 고유한 10비트 Worker ID를 임대받습니다.",
          "**Clock Skew (시간 역전) 방어**: NTP 동기화로 OS 시계가 과거로 튀면 중복 ID 위험이 있으므로, `currentTs < lastTs` 감지 시 오차가 작으면(`≤ 5ms`) 대기 후 재시도하고, 크면 에러 반환/노드 격리/예비 Worker ID 비트로 우회합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "41-bit Timestamp",
            role: "2^41 ms ≈ 69.7년 수명 제공, 시간순 정렬(Time-sortable)로 DB 인덱스 지역성 극대화",
            example: "(nowMs - CUSTOM_EPOCH) << 22",
          },
          {
            name: "10-bit Machine ID",
            role: "데이터센터와 머신을 구분해 서로 다른 노드의 ID 공간 물리적 분리",
            example: "(datacenterId << 17) | (workerId << 12)",
          },
          {
            name: "12-bit Sequence",
            role: "동일 밀리초 내 순차 카운트(최대 4,095). 포화 시 다음 ms까지 Busy Wait",
            example: "seq = (seq + 1) & 0xFFF",
          },
        ],
        mentalModel:
          "Snowflake ID는 **'발행 연월일시분초밀리초 - 지점 번호 - 창구 일련번호'가 찍힌 번호표**입니다. 본사에 전화해 물어보지 않아도 각 창구가 동시에 중복 없이 순서대로 번호표를 뽑을 수 있습니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Snowflake / Range ID Issue",
        detail:
          "URL 생성 요청 시 분산 ID 생성기(Snowflake 또는 Redis/DB Segment Ticket 서버)가 충돌 없는 64비트 정수를 즉시 발급합니다.",
        tag: "ID Generation",
      },
      {
        step: "02",
        title: "Base62 + Obfuscation",
        detail:
          "발급된 정수 ID에 비트 셔플(추측 방지) 후 Base62 인코딩해 7자 내외 `short_code`를 만들고 DB와 Write-Through 캐시에 저장합니다.",
        tag: "Encoding",
      },
      {
        step: "03",
        title: "Fast Read Path (Bloom + Redis)",
        detail:
          "단축 URL 접속 시 Bloom Filter로 미존재 코드를 1차 차단하고, Redis 핫 캐시 히트 시 DB 조회 없이 즉시 리다이렉트 응답을 반환합니다.",
        tag: "Read Path",
      },
      {
        step: "04",
        title: "Redirect & Async Analytics",
        detail:
          "클릭 추적이 필요하면 `302 Found`와 함께 클릭 이벤트를 Kafka로 비동기 적재해 ClickHouse/배치에서 시간대·지역별 통계를 집계합니다.",
        tag: "Analytics",
      },
    ],
    architectureMermaid: `flowchart LR
  C["Client"] -->|POST /shorten| API["Shortener API"]
  API --> IDGEN["Snowflake / Ticket ID Gen"]
  API --> DB["Sharded DB / NoSQL"]
  API --> CACHE["Redis Cache"]
  C2["Visitor"] -->|GET /:shortCode| EDGE["Edge / API"]
  EDGE --> BF["Bloom Filter"]
  BF --> CACHE
  CACHE -->|Miss| DB
  EDGE -->|302 Redirect| TARGET["Original URL"]
  EDGE -.->|Async Click Event| KAFKA["Kafka -> Analytics"]`,
    diagramCaption:
      "Snowflake 기반 무충돌 단축 키 생성 경로와 Bloom Filter·Redis·비동기 클릭 집계를 결합한 리다이렉트 읽기 경로",
    decisionMatrix: [
      {
        scenario: "InnoDB MySQL Primary Key로 UUID v4 vs Snowflake / UUID v7 선택",
        choice: "`Snowflake` 또는 시간 정렬형 `UUID v7` / `ULID`",
        why: "랜덤 UUID v4는 B+Tree 인덱스 중간에 무작위 삽입되어 페이지 분할과 버퍼 풀 스래싱(Thrashing)을 유발하지만, 시간순 ID는 항상 리프 오른쪽 끝에 순차 추가됩니다.",
        pitfall: "단, 완전히 순차적인 Auto-Increment나 순수 Snowflake를 외부 API 경로(`/users/101`)에 그대로 노출하면 ID 열거 공격(IDOR/Scraping)에 노출됩니다.",
      },
      {
        scenario: "초당 수백만 클릭이 발생하는 단축 URL 서비스의 클릭 수 실시간 집계",
        choice: "리다이렉트 경로와 통계 적재 분리 (Kafka 비동기 배치 + Redis/ClickHouse)",
        why: "리다이렉트 요청마다 RDB `UPDATE urls SET clicks = clicks + 1`을 실행하면 핫 URL에서 Row Lock 경합으로 리다이렉트 자체가 마비됩니다.",
        pitfall: "동기 로깅으로 Kafka 프로듀서 타임아웃이 리다이렉트 응답을 막지 않도록 비동기 버퍼 및 유실 허용 정책을 둡니다.",
      },
      {
        scenario: "멀티 데이터센터에서 중앙 ID 서버 없이 64비트 정수 ID가 필요하나 시계 오차가 큼",
        choice: "DB Segment Ticket 서버(구간 선할당) 또는 Monotonic Clock 기반 HLC(Hybrid Logical Clock)",
        why: "각 애플리케이션 서버가 DB에서 `10,000개`씩 ID 구간(Batch Range)을 메모리로 받아와 쓰면 DB 부하는 1/10,000로 줄고 NTP 시간 역전 문제도 사라집니다.",
        pitfall: "서버 재시작 시 메모리에 남은 미사용 ID 구간이 건너뛰어지므로(Gap 발생) 연속 일련번호(회계 전표 등)가 필요한 도메인에는 부적합합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-shortener-hash-vs-counter",
        question: "URL 단축 키를 생성할 때 Hash(MD5/CRC32) 방식과 분산 카운터(Base62) 방식 중 어떤 것을 선호하며 각각의 약점은 어떻게 보완하나요?",
        intent:
          "충돌 처리 DB 오버헤드와 순차 ID 노출(보안/추측 가능성) 간의 트레이드오프 해결 능력을 평가합니다.",
        modelAnswer:
          "대규모 트래픽에서는 **분산 카운터(Snowflake 또는 DB Segment Ticket) + Base62 인코딩**을 선호합니다. 해시 절단 방식은 충돌 가능성 때문에 매 생성 시 DB 유니크 제약 위반 재시도나 Bloom Filter + DB 재조회 루프가 필요해 쓰기 지연이 불규칙해집니다. 반면 분산 ID + Base62는 충돌 확률이 0%로 `O(1)` 생성이 가능합니다. 다만 순차 증가 특성이 드러나 서비스 전체 URL 생성량이나 다음 URL을 추측할 수 있는 약점이 있으므로, Base62 인코딩 전에 64비트 ID를 비밀 키 기반 **Feistel Cipher / XOR 비트 치환**으로 가역적 섞기(Permutation)를 수행하면 무작위처럼 보이면서도 충돌 없는 1:1 매핑을 유지할 수 있습니다.",
        followUp:
          "만약 동일 사용자가 같은 긴 URL을 두 번 단축 요청했을 때 같은 단축 URL을 돌려줘야 하는 요구사항이 추가되면 어떻게 바뀌나요?",
      },
      {
        id: "qa-snowflake-clock-skew",
        question: "Snowflake 알고리즘은 물리적 서버 시계에 의존하는데, NTP 동기화로 서버 시계가 뒤로 갔을 때(Clock Skew) 어떻게 대처하나요?",
        intent:
          "분산 시스템에서 물리 시계의 불완전성을 인지하고 실무적 방어 메커니즘을 구현할 수 있는지 봅니다.",
        modelAnswer:
          "Snowflake에서 `currentTimestamp < lastTimestamp`가 발생하면 과거에 이미 발급한 ID와 중복될 위험이 있습니다. 실무에서는 역전 폭에 따라 3단계로 방어합니다. 첫째, `5ms` 이내의 미세한 역전이면 스레드가 `lastTimestamp`를 따라잡을 때까지 짧게 대기(Sleep)합니다. 둘째, 수십 ms~수 초 이상 크게 역전되면 해당 인스턴스가 중복 ID를 찍지 않도록 즉시 예외를 던지고 헬스체크를 실패시켜 트래픽에서 격리합니다. 셋째, 고가용성이 필수라면 `lastTimestamp` 이후의 **논리적 시계(Logical Clock)**를 유지해 시퀀스가 넘칠 때만 가상으로 타임스탬프를 1ms씩 전진시키거나, 예비 Worker ID 비트를 전환해 충돌 공간을 분리하는 전략을 씁니다.",
        followUp:
          "JavaScript/JSON 프론트엔드 클라이언트로 64비트 Snowflake 정수 ID를 그대로 내려주면 어떤 버그가 발생할 수 있나요?",
      },
    ],
    examTraps: [
      {
        trap: "64비트 Snowflake 정수 ID를 JSON Number 타입 그대로 브라우저(JavaScript)에 전달한다",
        reason:
          "JavaScript `Number`의 안전 정수 상한은 `2^53 - 1`(IEEE 754)이므로, 64비트 정수 하위 비트가 반올림(정밀도 손실)되어 `...4097`이 `...4096`으로 변질됩니다.",
        fix: "API 응답 JSON에서는 반드시 64비트 ID를 **String**으로 직렬화(`\"id\": \"1784920194829107201\"`)해 내려줍니다.",
      },
      {
        trap: "단축 URL이 `62^7`이므로 7자리는 항상 똑같이 7글자로 고정되어 나온다고 생각한다",
        reason:
          "ID `1`을 단순 Base62 변환하면 `1`이라는 1글자가 되며, 앞자리를 `0`으로 패딩하거나 시작 오프셋을 `62^6` 이상으로 잡아야 길이가 일관됩니다.",
        fix: "일관된 길이가 필요하면 오프셋을 더하거나 가역적 셔플/고정 길이 패딩 규칙을 명시합니다.",
      },
    ],
    studyChecklist: [
      "`62^7 ≈ 3.5조` 용량 산정과 301 vs 302 리다이렉트 선택 기준을 설명할 수 있다.",
      "Hash+Collision Check 방식과 Snowflake/Segment+Base62 방식의 장단점 및 Feistel 치환 보완을 설명할 수 있다.",
      "Snowflake 64비트 구성(`1 + 41 + 10 + 12`), UUID v4 대비 B+Tree 인덱스 이점, Clock Skew 대응을 말할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Twitter Engineering - Announcing Snowflake (GitHub Archive)",
        url: "https://github.com/twitter-archive/snowflake/tree/snowflake-2010",
      },
      {
        label: "IETF RFC 9562 - Universally Unique IDentifiers (UUIDv7 Time-Ordered)",
        url: "https://datatracker.ietf.org/doc/html/rfc9562",
      },
      {
        label: "MDN HTTP Redirections (301 vs 302 vs 307)",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections",
      },
    ],
  },
  {
    slug: "sd-case-rate-limiter-api-gateway",
    stageId: "stage5-system-design",
    title: "[실전 설계 ④] 분산 API Rate Limiter & API Gateway 설계",
    subtitle:
      "Token Bucket · Leaky Bucket · Sliding Window Counter 알고리즘 비교, Redis Lua 스크립트 원자 카운팅, Race Condition·Fail-Open/Closed 및 API Gateway 횡단 관심사",
    updatedAt: "2026-12-28",
    estimatedMinutes: 25,
    summaryPoints: [
      {
        label: "알고리즘 선택의 정석",
        text: "API 트래픽 버스트를 유연하게 허용하려면 **Token Bucket**, 일정한 유출 속도로 백엔드를 보호하려면 **Leaky Bucket**, 경계 2배 폭주를 저비용으로 막으려면 **Sliding Window Counter**를 선택합니다.",
      },
      {
        label: "Redis 원자성과 Race Condition",
        text: "분산 게이트웨이에서 `GET → 검사 → INCR`을 별도 왕복으로 처리하면 동시 요청이 한도를 돌파하므로, 반드시 **Redis Lua 스크립트**로 조회·계산·갱신을 단일 원자 연산으로 묶습니다.",
      },
      {
        label: "지연시간과 장애 폴백",
        text: "매 API 요청마다 Redis 왕복을 타는 부담을 줄이기 위해 로컬 버퍼 배치 동기화(Local Quota Batching)를 검토하고, Redis 장애 시 비즈니스 성격에 따라 **Fail-Open(가용성 우선)**과 **Fail-Closed(보안·결제 우선)**를 구분합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "rate-limiting-algorithms",
        term: "Rate Limiting 5대 알고리즘과 경계 버스트(Boundary Burst) 문제",
        englishTerm: "Rate Limiting Algorithms Comparison",
        oneLineDef:
          "허용 요청량을 시간 윈도우나 버킷 용량 모델로 정의해 순간 폭주(Burst) 허용 수준, 메모리 사용량, 계산 정확도를 교환하는 알고리즘군입니다.",
        whyItExists:
          "단순 Fixed Window(분당 100회)는 `00:59`에 100회, `01:00`에 100회가 들어오면 2초 사이에 2배인 200회가 통과하는 경계 스파이크(Boundary Burst) 허점이 있습니다.",
        howItWorks: [
          "**Token Bucket**: 일정 속도로 토큰이 채워지고 버킷 크기(`capacity`)만큼 순간 버스트를 허용합니다. 가장 범용적이며 AWS/Stripe 등에서 표준으로 사용됩니다.",
          "**Leaky Bucket**: 요청이 고정 크기 큐에 들어가고 일정한 속도(`outflow rate`)로만 빠져나가므로 하위 백엔드에 가해지는 부하를 완벽히 평탄화합니다.",
          "**Fixed Window Counter**: 타임스탬프 버킷 키(`rate:user:17353644`)를 `INCR`해 구현이 가장 가볍지만 윈도우 경계에서 2배 트래픽이 뚫립니다.",
          "**Sliding Window Log vs Counter**: Log는 Redis ZSET에 모든 타임스탬프를 저장해 100% 정확하지만 메모리를 많이 씁니다. **Sliding Window Counter**는 직전 윈도우와 현재 윈도우 카운터를 경과 시간 비율로 가중 합산해 `O(1)` 메모리로 99.9% 정확도를 냅니다.",
        ],
        comparison: {
          title: "Rate Limiting 핵심 알고리즘 비교",
          headers: ["알고리즘", "메모리 / 정확도", "특징 및 적합 워크로드"],
          rows: [
            [
              "`Token Bucket`",
              "`O(1)` (토큰수 + 마지막 갱신시각)",
              "일시적 Burst 허용, 일반 REST API·게이트웨이 표준",
            ],
            [
              "`Leaky Bucket`",
              "`O(Queue)` 또는 `O(1)`",
              "일정한 처리율(Traffic Shaping) 강제, 결제·외부 연동 보호",
            ],
            [
              "`Sliding Window Counter`",
              "`O(1)` (현재/직전 윈도우 2개 키)",
              "Fixed Window의 경계 2배 버스트를 저비용으로 완화(Cloudflare 채택)",
            ],
          ],
        },
        mentalModel:
          "**Token Bucket**은 쿠폰함(모아둔 쿠폰만큼 한꺼번에 입장 가능), **Leaky Bucket**은 바닥에 작은 구멍이 뚫린 물통(아무리 많이 부어도 똑같은 물줄기로만 배출)입니다.",
      },
      {
        id: "distributed-gateway-and-redis-lua",
        term: "분산 API Gateway & Redis Lua 원자적 Rate Limiting",
        englishTerm: "Distributed Rate Limiter with Redis Lua & API Gateway",
        oneLineDef:
          "수평 확장된 API Gateway 노드들이 중앙 Redis 상태를 공유할 때 발생하는 경쟁 상태(Race Condition)와 네트워크 지연을 원자 스크립트 및 표준 헤더로 통제하는 구조입니다.",
        whyItExists:
          "게이트웨이 20대가 동시에 Redis에서 현재 토큰 수를 `GET`해 `1`을 읽은 뒤 각각 통과시키면 1개 남은 쿼터에 20개 요청이 모두 통과하는 현상이 발생합니다.",
        howItWorks: [
          "**Lua Script 원자 실행**: Redis는 Lua 스크립트 실행 중 단일 스레드로 원자성을 보장하므로 `HMGET(tokens, last_ts) → 경과 시간만큼 리필 → 차감 가능 여부 판정 → HMSET + EXPIRE`를 1회 왕복(RTT)으로 끝냅니다.",
          "**표준 응답 헤더**: `429 Too Many Requests`와 함께 `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`, `Retry-After`를 반환해 클라이언트가 무의미한 즉시 재시도를 피하게 돕습니다.",
          "**Local Quota Batching (초고트래픽 최적화)**: 초당 수십만 요청에서는 게이트웨이가 Redis에서 토큰 1개가 아니라 50~100개 단위 배치(Batch)를 임대해 로컬 메모리에서 먼저 소진함으로써 Redis RTT와 병목을 95% 줄입니다.",
          "**API Gateway 횡단 관심사**: Rate Limiter 외에도 TLS 종단, JWT 인증/인가, 라우팅, 요청/응답 변환, Circuit Breaker, 분산 트레이싱(`traceparent`) 주입을 단일 진입점에서 처리합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Rate Limit Key Dimension",
            role: "규칙별 차원 조합(user_id, api_key, ip, route)에 따라 별도 카운터 유지",
            example: "rl:post_order:user:1029",
          },
          {
            name: "Fail-Open vs Fail-Closed",
            role: "Redis 장애 시 일반 트래픽은 통과시킬지(Open), 인증·OTP·결제는 차단할지(Closed) 정책 분리",
            example: "로그인/OTP -> Fail-Closed / 상품조회 -> Fail-Open + 로컬 비상 리미터",
          },
          {
            name: "Clock Synchronization",
            role: "여러 게이트웨이의 로컬 시계 대신 Redis `TIME` 명령이나 단일 기준 시각을 Lua 내부에서 사용해 시계 오차 제거",
            example: "local now = redis.call('TIME')",
          },
        ],
        mentalModel:
          "분산 Rate Limiter에서 Redis Lua는 **여러 매표소 창구가 동시에 전화하지 않고 공용 전광판 앞에서 한 번에 도장을 찍고 빠져나오는 원자적 검표기**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Rule Sync & Config Store",
        detail:
          "API 경로·플랜·IP별 제한 규칙을 동적 설정 저장소에서 로드해 API Gateway 인메모리에 캐싱하고 변경 시 즉시 푸시합니다.",
        tag: "Control Plane",
      },
      {
        step: "02",
        title: "Gateway Pre-Filter & Auth",
        detail:
          "L7 API Gateway가 TLS 종단 및 JWT 검증을 거쳐 식별자(`user_id` 또는 `client_ip`)와 라우트 규칙을 추출합니다.",
        tag: "Data Plane",
      },
      {
        step: "03",
        title: "Atomic Redis Lua Check",
        detail:
          "Redis 클러스터(키 해시태그 샤딩)에 Lua 스크립트를 실행해 토큰 리필·차감을 원자적으로 판정하고, Redis 장애 시 로컬 인메모리 비상 리미터로 폴백합니다.",
        tag: "Enforcement",
      },
      {
        step: "04",
        title: "429 Headers & Telemetry",
        detail:
          "허용 요청은 백엔드로 프록시하고, 초과 요청은 `429 + Retry-After` 헤더 반환과 함께 메트릭·어뷰징 로그를 비동기 적재합니다.",
        tag: "Observability",
      },
    ],
    architectureMermaid: `flowchart LR
  C["Client"] --> LB["L4/L7 Load Balancer"]
  LB --> GW["API Gateway Cluster"]
  CFG["Dynamic Rule Config"] -.->|Watch / Push| GW
  GW -->|1. Atomic Lua Check| REDIS["Redis Cluster (Token Bucket)"]
  GW -->|Redis Down -> Fallback| LOCAL["Local Emergency Limiter"]
  GW -->|Allowed| SVC["Backend Services"]
  GW -->|Exceeded -> 429 + Retry-After| C`,
    diagramCaption:
      "동적 규칙 동기화, Redis Lua 원자적 토큰 검증, 장애 시 로컬 비상 폴백을 갖춘 분산 API Gateway Rate Limiter 아키텍처",
    decisionMatrix: [
      {
        scenario: "외부 오픈 API에서 무료/유료 플랜별 순간 버스트는 허용하되 분당 쿼터 제한",
        choice: "`Token Bucket` + Redis Lua (멀티 티어 키: `plan + api_key`)",
        why: "정상 사용자의 연속 5~10회 배치 호출(Burst)은 UX를 해치지 않고 통과시키면서 장기 평균 유입률은 엄격히 제한합니다.",
        pitfall: "단순 IP 기반 제한만 두면 회사 공용 NAT나 모바일 통신사 게이트웨이 뒤의 수천 명 정상 유저가 한꺼번에 차단됩니다.",
      },
      {
        scenario: "분당 100만 건 이상 들어오는 초고트래픽 경로에서 Redis CPU/RTT가 병목됨",
        choice: "L1 로컬 메모리 Quota Batching + 비동기 Redis 동기화 (또는 Envoy Global Rate Limit)",
        why: "매 요청마다 Redis를 거치지 않고 100ms 단위 로컬 버퍼에서 카운트 후 일괄 동기화하면 Redis 부하를 1/100로 줄입니다.",
        pitfall: "엄격한 보안(예: 5회 비밀번호 실패 시 즉시 잠금)처럼 1건 오차도 안 되는 규칙은 배치 동기화를 쓰지 말아야 합니다.",
      },
      {
        scenario: "Redis 클러스터 일시 장애로 Rate Limiter 조회가 타임아웃",
        choice: "일반 API는 **Fail-Open + 로컬 노드 상한**, 인증/OTP/결제는 **Fail-Closed**",
        why: "Redis가 죽었다고 전체 서비스를 500/429로 멈추면 가용성 손실이 더 크지만, OTP 발송이나 무차별 대입 방어는 뚫리면 금전·보안 사고로 이어집니다.",
        pitfall: "Fail-Open 시 로컬 노드별 비상 상한(Emergency Local Limit)마저 없으면 Redis 장애 순간 백엔드 DB가 2차로 동시 붕괴할 수 있습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-rate-limit-race",
        question: "분산 환경에서 Redis를 이용해 Rate Limiter를 구현할 때 흔히 발생하는 Race Condition과 해결 방법은 무엇인가요?",
        intent:
          "비원자적 Read-Check-Write의 한계와 Redis Lua Script(또는 INCR+EXPIRE 패턴)의 원자성 보장을 이해하는지 확인합니다.",
        modelAnswer:
          "게이트웨이 서버 여러 대가 동시에 Redis에서 `GET key`로 현재 카운트를 읽고, 애플리케이션 코드에서 한도 미만임을 확인한 뒤 `INCR`이나 `SET`을 날리면, 두 명령 사이의 미세한 틈에 다수 요청이 모두 통과 판정을 받아 설정 한도를 초과하게 됩니다. 또한 `INCR`과 `EXPIRE`를 따로 호출하면 `INCR` 후 서버가 죽었을 때 TTL 없는 영구 차단 키가 남는 버그가 생깁니다. 이를 해결하기 위해 Token Bucket의 리필·차감 로직 전체나 카운터 증가+만료 설정을 **단일 Redis Lua 스크립트**로 작성해 실행하면, Redis의 싱글 스레드 이벤트 루프가 스크립트 실행 동안 다른 명령을 끼어들지 못하게 막아 완벽한 원자성을 보장합니다.",
        followUp:
          "Redis Cluster 환경에서 Lua 스크립트를 실행할 때 멀티 키 연산으로 인한 `CROSSSLOT` 에러를 피하려면 키를 어떻게 설계해야 하나요?",
      },
      {
        id: "qa-gateway-vs-ingress",
        question: "API Gateway에서 Rate Limiting을 처리하는 것과 앞단 CDN/WAF(Edge)에서 처리하는 것의 역할 차이는 무엇인가요?",
        intent:
          "네트워크 계층별 방어선(DDoS/IP vs 인증 기반 비즈니스 쿼터)의 책임 분리를 설명할 수 있는지 검증합니다.",
        modelAnswer:
          "Edge CDN/WAF 계층은 주로 L3/L4/L7 수준에서 **인증 전 악성 DDoS, 봇 크롤링, IP/국가별 대량 요청**을 오리진 인프라 진입 전에 저렴하게 떨궈내는(Drop) 역할을 합니다. 반면 내부 API Gateway는 JWT/API Key를 해석해 **테넌트, 요금제(Free vs Enterprise), 특정 비즈니스 API 엔드포인트(`POST /orders` vs `GET /items`)별 세밀한 쿼터**를 적용합니다. 따라서 앞단 Edge에서 거친 대량 공격을 막고, API Gateway에서 비즈니스 컨텍스트 기반의 정교한 Rate Limiting을 수행하는 다층 방어(Defense in Depth)가 이상적입니다.",
        followUp:
          "여러 API Gateway 인스턴스가 서로 다른 로컬 시계를 사용할 때 Token Bucket 리필 계산이 어긋나는 문제는 어떻게 막나요?",
      },
    ],
    examTraps: [
      {
        trap: "Rate Limiter 규칙의 식별자를 무조건 클라이언트 IP(`X-Forwarded-For`)로만 설정한다",
        reason:
          "기업 사내망, 대학, 모바일 통신사 CGNAT 환경에서는 수천 명의 선량한 사용자가 하나의 공인 IP를 공유하며, 공격자는 헤더를 스푸핑할 수 있습니다.",
        fix: "인증된 트래픽은 `user_id`/`api_key`를 우선 사용하고, 신뢰된 프록시가 주입한 실제 IP만 보조 식별자로 씁니다.",
      },
      {
        trap: "Fixed Window 구현 시 `INCR key`만 하고 최초 생성 시 `EXPIRE`를 원자적으로 묶지 않는다",
        reason:
          "`INCR` 성공 직후 클라이언트가 크래시하면 TTL이 `-1`(영구)인 키가 남아 해당 사용자가 영원히 차단됩니다.",
        fix: "Lua 스크립트 내부에서 `if current == 1 then redis.call('EXPIRE', key, ttl) end`를 원자적으로 실행합니다.",
      },
    ],
    studyChecklist: [
      "Token Bucket, Leaky Bucket, Fixed Window, Sliding Window Log/Counter의 메모리·버스트 특성을 비교할 수 있다.",
      "Redis Lua 스크립트를 이용한 원자적 Token Bucket/Sliding Window 구현과 Cluster Hash Tag(`{userId}`)를 설명할 수 있다.",
      "`429 Too Many Requests` 표준 응답 헤더와 Fail-Open vs Fail-Closed + 로컬 비상 리미터 폴백 기준을 제시할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Glossary - Rate Limiting & Lua Scripting",
        url: "https://redis.io/glossary/rate-limiting/",
      },
      {
        label: "Cloudflare Blog - How we built rate limiting capable of scaling to millions of domains",
        url: "https://blog.cloudflare.com/counting-things-a-lot-of-different-things/",
      },
      {
        label: "Envoy Proxy - Rate Limit Architecture",
        url: "https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/other_features/global_rate_limiting",
      },
    ],
  },
  {
    slug: "sd-case-search-autocomplete-ranking",
    stageId: "stage5-system-design",
    title: "[실전 설계 ⑤] 실시간 검색 자동완성(Trie) & 대규모 랭킹/리더보드",
    subtitle:
      "Prefix Trie 노드별 Top-K 캐싱과 오프라인 비동기 집계 파이프라인, Redis Sorted Set(Skip List) 기반 실시간 O(log N) 리더보드와 동점자 처리·샤딩 전략",
    updatedAt: "2026-12-28",
    estimatedMinutes: 25,
    summaryPoints: [
      {
        label: "자동완성의 핵심은 Top-K 사전 계산",
        text: "매 키 입력마다 Trie 전체 서브트리를 순회하면 지연이 커지므로, 각 접두사 노드에 **미리 계산된 Top-K(예: 5~10개) 리스트를 캐싱**해 `O(L)`(문자열 길이) 시간에 즉시 반환합니다.",
      },
      {
        label: "쓰기-읽기 분리 파이프라인",
        text: "초당 수십만 검색 로그를 실시간으로 Trie에 쓰지 않고 **로그 샘플링 → Kafka → 배치/스트림 집계 → 불변 Trie 스냅샷 교체(Atomic Swap)**로 읽기 무중단·초저지연을 유지합니다.",
      },
      {
        label: "Redis ZSET 리더보드",
        text: "게임/커머스 실시간 랭킹은 Hash Table + Skip List 결합 구조인 **Redis Sorted Set(`ZADD`, `ZREVRANK`, `ZREVRANGE`)**으로 `O(log N)` 업데이트·순위 조회를 구현하고, 동점자는 비트 패킹으로 결정론적 순서를 보장합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "prefix-trie-top-k-autocomplete",
        term: "검색 자동완성: Prefix Trie + Top-K 캐싱과 오프라인 빌드",
        englishTerm: "Prefix Trie with Precomputed Top-K Cache",
        oneLineDef:
          "문자열 접두사(Prefix) 트리 각 노드에 하위 인기 검색어 상위 K개만 미리 저장해, 사용자가 한 글자 입력할 때마다 10~20ms 내에 추천 목록을 돌려주는 자료구조·아키텍처입니다.",
        whyItExists:
          "수억 개 검색어 DB에 `LIKE 'app%'` 쿼리를 날리면 초당 수십만 키 입력을 버틸 수 없고, 순수 Trie에서도 `'a'` 같은 짧은 접두사 아래 수천만 자식을 매번 정렬하면 P99 지연이 폭증합니다.",
        howItWorks: [
          "**Node Top-K Caching**: Trie 각 노드가 빈도수 상위 5~10개 완성 검색어 배열을 직접 들고 있으므로, `'ap'` 노드까지 2단계 포인터 이동만으로 즉시 Top-K를 반환합니다(`O(p)`).",
          "**클라이언트 최적화**: 키 입력마다 요청을 쏘지 않도록 **Debounce(150~250ms)**, 최소 1~2글자 이후 호출, 브라우저 메모리 캐시(`Cache-Control` / 로컬 캐시)를 결합합니다.",
          "**비동기 집계 & 스냅샷 교체**: 검색 로그는 1/100 샘플링해 Kafka에 쌓고, 15분~1시간 주기 집계(Time Decay 가중치 적용)로 새 Trie를 빌드해 S3/CDN 및 서버 메모리를 **Blue-Green Atomic Swap**합니다.",
          "**필터링 계층**: 금칙어/성인/혐오 키워드는 Trie 빌드 단계와 서빙 필터 계층에서 이중 차단합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Compressed Trie (Radix Tree)",
            role: "단일 자식 체인을 하나의 문자열 간선으로 압축해 Trie 메모리 점유율을 대폭 절감",
            example: "a -> p -> p -> l -> e  ==>  'apple'",
          },
          {
            name: "Exponential Time Decay",
            role: "과거 누적 검색어만 상위권을 독점하지 않도록 최근 일주일/오늘 검색 빈도에 높은 가중치 부여",
            example: "score = today*0.5 + week*0.3 + month*0.2",
          },
          {
            name: "Prefix Sharding",
            role: "데이터가 단일 노드 RAM을 넘으면 첫 1~2글자(단, 's','a' 핫 샤드 방지 위해 빈도 기반 Range Map)로 Trie 파티셔닝",
            example: "Shard1: a~c, Shard2: d~g ...",
          },
        ],
        mentalModel:
          "Top-K가 캐싱된 Trie는 **사전 각 페이지 맨 위에 '이 글자로 시작하는 가장 많이 찾은 단어 10개' 포스트잇을 미리 붙여둔 백과사전**입니다.",
      },
      {
        id: "redis-zset-leaderboard-and-tiebreak",
        term: "실시간 리더보드: Redis Sorted Set 내부 구조와 동점자·대규모 샤딩",
        englishTerm: "Real-Time Leaderboard (Skip List, Tie-Breaking & Sharding)",
        oneLineDef:
          "점수 갱신, 전체 순위(`ZREVRANK`), 내 주변 순위 슬라이싱을 모두 `O(log N)`에 처리하면서 수천만 유저와 동점자 정렬까지 지원하는 실시간 랭킹 설계입니다.",
        whyItExists:
          "RDB에서 `ORDER BY score DESC`와 `COUNT(*) WHERE score > my_score`로 실시간 순위를 계산하면 수백만 명 규모에서 매 요청마다 Full/Index Scan 병목이 발생합니다.",
        howItWorks: [
          "**이중 자료구조 (Dict + Skip List)**: Redis ZSET은 `member -> score`를 Hash Table(`O(1)` 조회)에, `score -> member`를 다층 연결 리스트인 **Skip List**(`O(log N)` 삽입·순위·범위 조회)에 함께 유지합니다.",
          "**동점자 결정론적 정렬(Tie-Breaking)**: ZSET은 같은 점수일 때 사전순(Lexicographical) 정렬하므로, 먼저 달성한 사람이 높은 순위를 갖게 하려면 IEEE 754 `double` 53비트 유효숫자 내에 **점수 상위 비트 + (MaxTime - 달성시각) 하위 비트**를 인코딩합니다(단, 정밀도 53비트 한계 내 설계).",
          "**수천만 명 이상 샤딩**: 단일 ZSET에 수천만 명이 몰리면 메모리와 단일 스레드 CPU가 포화되므로, **점수 구간별 버킷 샤딩(Score Range Sharding)**이나 상위 Top 1,000만 정밀 ZSET에 두고 나머지는 점수 히스토그램 버킷으로 근사 순위를 제공합니다.",
        ],
        comparison: {
          title: "랭킹/리더보드 규모별 아키텍처 선택",
          headers: ["규모 / 요구사항", "권장 설계", "주의할 제약"],
          rows: [
            [
              "수만~수백만 유저, 단일 시즌 랭킹",
              "단일 `Redis ZSET` (`ZADD` + `ZREVRANGE` + `ZREVRANK`)",
              "`double`(53-bit) 정밀도 초과 시 Tie-break 비트 손실 주의",
            ],
            [
              "수천만~수억 유저, 글로벌 실시간 랭킹",
              "점수 구간별 버킷 샤딩 + 상위 Top K 전용 ZSET (또는 히스토그램 근사)",
              "점수 경계 이동 시 유저가 속한 버킷 샤드 이관 처리 필요",
            ],
            [
              "시간/상품별 복합 집계(최근 1시간 인기 검색어)",
              "슬라이딩 시간 버킷 ZSET (`1분 단위 키`) + `ZUNIONSTORE` 주기 합산",
              "`ZUNIONSTORE`는 블로킹 O(N) 비용이 크므로 백그라운드 워커에서 비동기 실행",
            ],
          ],
        },
        mentalModel:
          "Redis ZSET의 Skip List는 **지하철 급행·완행 노선표**와 같아서, 100만 명 중 내 등수를 찾을 때 처음부터 한 칸씩 세지 않고 급행 노선(상위 레벨 포인터)을 타고 몇 번만 점프해 바로 도착합니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Search Log Stream & Decay",
        detail:
          "검색 쿼리 로그를 샘플링(1~5%)해 Kafka로 적재하고, 스트림/배치 집계기가 Time Decay 가중치와 금칙어 필터를 적용해 빈도를 계산합니다.",
        tag: "Aggregation",
      },
      {
        step: "02",
        title: "Trie Snapshot & Atomic Swap",
        detail:
          "집계된 Top-K 키워드로 Compressed Trie 스냅샷을 빌드해 S3/CDN에 배포하고, Trie 서빙 서버가 무중단 메모리 포인터를 교체합니다.",
        tag: "Trie Serving",
      },
      {
        step: "03",
        title: "ZSET Realtime Score Update",
        detail:
          "게임/결제/클릭 점수 변동 이벤트가 발생하면 Redis ZSET(`ZINCRBY` / Lua Tie-break `ZADD`)을 `O(log N)`으로 즉시 갱신하고 RDB에 비동기 영속화합니다.",
        tag: "Leaderboard",
      },
      {
        step: "04",
        title: "Top-K & Neighbour Query",
        detail:
          "상위 N위 목록(`ZREVRANGE`), 내 순위(`ZREVRANK`), 내 위아래 5명 조회를 캐시와 조합해 10ms 내 응답합니다.",
        tag: "Read Path",
      },
    ],
    architectureMermaid: `flowchart LR
  U["User Typing / Action"] -->|Debounced Prefix| AUTO["Autocomplete Service (In-Memory Trie)"]
  U -->|Search / Score Event| KAFKA["Kafka Event Bus"]
  KAFKA -->|Batch / Stream Decay| BUILD["Trie Builder + Filter"]
  BUILD -->|Atomic Snapshot Swap| AUTO
  KAFKA -->|Realtime Score Update| REDIS["Redis ZSET Leaderboard"]
  U -->|GET /leaderboard| RANK["Ranking API"] --> REDIS`,
    diagramCaption:
      "비동기 스트림 집계 기반 Trie 스냅샷 교체형 검색 자동완성과 Redis ZSET 실시간 랭킹 파이프라인",
    decisionMatrix: [
      {
        scenario: "매 타이핑마다 실시간 트렌드(5분 전 급상승 키워드)를 반영해야 하는 자동완성",
        choice: "오프라인 기본 Trie + 최근 N분 스트리밍 핫 키워드 델타 머지(또는 Elasticsearch Completion Suggester)",
        why: "전체 Trie를 매분 재빌드하면 비용이 너무 크므로, 기본 뼈대는 1시간 주기로 빌드하고 실시간 급상승 버퍼만 서빙 시 병합합니다.",
        pitfall: "사용자 입력에 오타 교정(Fuzzy Matching)이나 복합 토큰 검색까지 원한다면 순수 Trie보다 Elasticsearch Edge N-gram이 적합합니다.",
      },
      {
        scenario: "전 세계 1억 유저 대상 실시간 정확한 등수 조회 요청 폭주",
        choice: "Top 1,000은 ZSET 정밀 순위, 그 외 구간은 점수대별 카운트 버킷으로 근사 순위(예: 상위 3.2%)",
        why: "1억 개 요소를 하나의 Redis ZSET에 넣으면 RAM 수십 GB와 단일 스레드 CPU 병목이 발생하며, 유저도 48,291,002등과 003등 차이에 민감하지 않습니다.",
        pitfall: "단일 ZSET에 유저 ID 대신 긴 JSON 문자열을 member로 넣으면 Skip List 메모리가 수배 폭증합니다.",
      },
      {
        scenario: "실시간 랭킹 Redis가 장애로 데이터를 유실했을 때 복구 전략",
        choice: "원본 점수 이벤트(DB/Kafka)에서 시즌 시작점 기준 `ZADD` 배치 재구축(Rebuild)",
        why: "Redis RDB/AOF 스냅샷 유실분이 있더라도 영속 DB에 저장된 유저별 최신 점수를 읽어 몇 분 내 ZSET을 100% 복원할 수 있습니다.",
        pitfall: "Tie-break에 쓰이는 달성 시각(`achieved_at`)을 DB에 함께 저장하지 않으면 재구축 시 동점자 순위가 뒤바뀝니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-trie-vs-es",
        question: "검색 자동완성을 직접 Trie로 서빙하는 것과 Redis ZSET 또는 Elasticsearch를 쓰는 것의 트레이드오프는 무엇인가요?",
        intent:
          "트래픽 규모, 메모리 효율, 오타/중간 일치 요구사항에 따른 기술 선택 근거를 비교하는지 봅니다.",
        modelAnswer:
          "인메모리 **Compressed Trie + Top-K 캐싱**은 접두사(Prefix) 기반 매칭에서 네트워크 홉 없이 서버 로컬 RAM에서 1~5ms 이내로 응답할 수 있어 초당 수십만 QPS의 초대규모 포털에 가장 효율적입니다. **Redis ZSET**은 구현이 매우 빠르고 실시간 점수 갱신이 쉽지만 모든 접두사 조합을 키로 풀면 메모리가 커져 중소규모에 알맞습니다. **Elasticsearch(Completion Suggester / Edge N-gram)**는 오타 허용(Fuzzy), 동의어, 다중 필드 필터링(카테고리 내 자동완성)이 필요할 때 강력하지만, 리소스 비용과 쿼리 지연(수십 ms)이 로컬 Trie보다 큽니다.",
        followUp:
          "다국어(특히 한글 자모 조합 'ㅎ', '하', '한', '한ㄱ') 자동완성에서는 Trie 키를 어떻게 색인해야 동작하나요?",
      },
      {
        id: "qa-zset-tiebreak-precision",
        question: "Redis Sorted Set에서 점수가 같은 유저가 여러 명일 때 '먼저 점수를 달성한 유저가 더 높은 순위'를 갖게 하려면 어떻게 구현하나요?",
        intent:
          "Redis ZSET의 기본 사전순 동점 처리 동작과 64비트 IEEE 754 float64(53비트 정밀도) 비트 패킹 제약을 아는지 검증합니다.",
        modelAnswer:
          "Redis ZSET은 점수가 동일할 때 `member` 문자열의 사전순(오름차순)으로 정렬하므로, `ZREVRANGE` 시 ID가 큰 유저가 위로 오는 의도치 않은 결과가 나옵니다. 이를 해결하려면 점수 `score`에 달성 시각을 인코딩합니다. 예를 들어 점수에 10^10을 곱하고 `(MAX_TIMESTAMP - achieved_epoch_sec)`를 더하거나 비트 시프트로 합치면, 같은 점수라도 먼저 달성한(`achieved`가 작은) 유저의 합성 점수가 더 커져 정확히 상위 랭크됩니다. 단, Redis의 score는 IEEE 754 64-bit `double`이므로 **정수 정밀도가 53비트(약 `9 × 10^15`)까지**만 보장된다는 점을 반드시 계산해 오버플로우를 막아야 합니다.",
        followUp:
          "만약 점수 자체가 최대 `10^12`까지 커지고 밀리초 단위 동점자 구분까지 필요해 53비트를 초과한다면 어떤 대안이 있나요?",
      },
    ],
    examTraps: [
      {
        trap: "Trie를 서빙 스레드가 실행 중인 동일 인스턴스 위에서 실시간으로 노드를 수정(Mutate)한다",
        reason:
          "읽기 스레드와 쓰기 스레드 간 락 경합이 발생하거나 불완전하게 갱신된 포인터를 읽어 P99 스파이크와 예외가 발생합니다.",
        fix: "Trie 빌드는 오프라인/백그라운드 워커가 전담하고, 서빙 서버는 불변 스냅샷을 통째로 Atomic Reference Swap 합니다.",
      },
      {
        trap: "Redis `ZREVRANGE`로 전체 순위를 반환할 때 offset 기반 대량 페이징(`100000 ~ 100020`)을 무제한 허용한다",
        reason:
          "Skip List에서 `rank`로 점프하는 것은 `O(log N)`이지만 비정상 봇이 극단적 깊이 페이지를 대량 요청하면 Redis 싱글 스레드 CPU와 네트워크 송출 부하가 커집니다.",
        fix: "리더보드 페이지 조회는 상위 Top 100~1,000으로 상한을 두고, 그 이하는 '내 주변 순위 조회(`ZREVRANK` 기반 ±5명)'만 허용합니다.",
      },
    ],
    studyChecklist: [
      "Trie 각 노드의 Top-K 사전 캐싱으로 `O(PrefixLength)` 조회와 비동기 스냅샷 교체 구조를 설명할 수 있다.",
      "한글 자모 분해, Debounce, Time Decay, 금칙어 필터링 같은 자동완성 실무 디테일을 설명할 수 있다.",
      "Redis Sorted Set의 내부 구조(Hash + Skip List)와 53비트 `double` 범위 내 Tie-break 인코딩·샤딩 전략을 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Documentation - Sorted Sets (Leaderboard Use Cases)",
        url: "https://redis.io/docs/latest/develop/data-types/sorted-sets/",
      },
      {
        label: "Elasticsearch Documentation - Completion Suggester",
        url: "https://www.elastic.co/guide/en/elasticsearch/reference/current/search-suggesters.html",
      },
    ],
  },
  {
    slug: "sd-case-distributed-file-video-streaming",
    stageId: "stage5-system-design",
    title: "[실전 설계 ⑥] 대용량 파일 업로드 & 이미지/동영상 스트리밍 파이프라인(S3·CDN·HLS)",
    subtitle:
      "Presigned URL 직결 업로드와 S3 Multipart 청크 재개, 비동기 DAG 트랜스코딩, HLS/DASH 적응형 비트레이트(ABR) 스트리밍과 CDN 엣지 캐싱",
    updatedAt: "2026-12-28",
    estimatedMinutes: 25,
    summaryPoints: [
      {
        label: "서버 우회 직결 업로드",
        text: "수 GB 파일 바이트를 API 서버(WAS)가 중계하면 스레드·메모리·대역폭이 고갈되므로, WAS는 인증 후 **S3 Presigned URL**만 발급하고 클라이언트가 **Object Storage로 직접 업로드**합니다.",
      },
      {
        label: "청크 분할과 재개 가능성",
        text: "대용량 동영상은 **Multipart Upload(5~100MB 청크)**로 병렬 전송하고, 클라이언트 측 SHA-256 체크섬과 ETag 매칭으로 네트워크 단절 시 실패한 청크만 **재개(Resumable)**합니다.",
      },
      {
        label: "DAG 트랜스코딩 & ABR 스트리밍",
        text: "업로드 완료 이벤트가 트리거되면 영상을 **GOP 단위 병렬 청크 분할 → 다중 해상도(1080p/720p/480p) 트랜스코딩 → HLS(`.m3u8` + `.ts`/`.m4s`) 패키징** 후 CDN 엣지에서 적응형 비트레이트(ABR)로 스트리밍합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "presigned-multipart-resumable-upload",
        term: "Presigned URL 직결 업로드와 Multipart Resumable 설계",
        englishTerm: "Direct-to-Storage Presigned Multipart Upload",
        oneLineDef:
          "애플리케이션 서버는 제어 평면(권한 검증·메타데이터·URL 서명)만 담당하고, 대용량 바이너리 데이터 평면은 클라이언트와 오브젝트 스토리지(S3)가 직접 통신하도록 분리하는 패턴입니다.",
        whyItExists:
          "1GB 영상 1,000개가 동시에 WAS를 통과하면 `1TB`의 인/아웃바운드 대역폭과 수천 개 워커 스레드가 묶여 일반 API까지 마비됩니다.",
        howItWorks: [
          "**1. 업로드 초기화**: 클라이언트가 파일명·크기·해시·Content-Type을 보내면 WAS가 권한 검증 후 S3 `CreateMultipartUpload`를 호출해 `upload_id`와 각 파트(Part 1..N)용 단기 Presigned URL 목록을 발급합니다.",
          "**2. 병렬 청크 업로드**: 클라이언트가 파일을 10MB 단위로 쪼개 S3로 직접 병렬 `PUT`하며, 응답 헤더의 `ETag`를 로컬에 저장합니다(네트워크 끊김 시 미완료 파트 번호만 다시 업로드).",
          "**3. 업로드 완료 커밋**: 모든 파트 전송 후 클라이언트가 `(partNumber, ETag)` 리스트를 WAS에 보내 `CompleteMultipartUpload`를 호출하고, S3 이벤트 알림(EventBridge/SQS/Kafka)으로 후처리를 시작합니다.",
          "**4. 보안 & 중복 제거**: Presigned URL에 `Content-Length-Range`, `Content-Type`, 5~15분 짧은 만료를 서명하고, 업로드 전 파일 해시(SHA-256) 대조로 동일 파일 중복 저장을 생략(Deduplication)할 수 있습니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Control Plane vs Data Plane",
            role: "WAS(메타데이터·인증·DB)와 스토리지/CDN(실제 대용량 바이트 전송) 경로를 물리적으로 분리",
            example: "WAS payload < 1KB / S3 PUT = 10MB chunks",
          },
          {
            name: "Multipart Lifecycle Rule",
            role: "중도 포기된 미완성 멀티파트 조각이 스토리지 비용을 갉아먹지 않도록 7일 후 자동 Abort 수명주기 설정",
            example: "AbortIncompleteMultipartUpload: DaysAfterInitiation=7",
          },
          {
            name: "Magic Byte Validation",
            role: "확장자 위조 악성 실행 파일 업로드를 막기 위해 후처리 워커가 파일 헤더 바이트와 비동기 백신 스캔 수행",
            example: "Quarantine Bucket -> Scan & Transcode -> Public Bucket",
          },
        ],
        mentalModel:
          "Presigned URL은 **대형 화물을 회사 본사 사무실(WAS)로 들고 오지 말고, 출입증(서명 URL)만 받아서 바로 물류창고(S3) 도크에 직접 하차하게 하는 방식**입니다.",
      },
      {
        id: "dag-transcoding-and-hls-abr",
        term: "분산 트랜스코딩 파이프라인과 HLS 적응형 비트레이트(ABR)",
        englishTerm: "DAG Video Transcoding & HLS/DASH ABR",
        oneLineDef:
          "원본 고화질 영상을 병렬 청크 인코딩 후 2~6초 단위 세그먼트와 다중 화질 매니페스트(`.m3u8`)로 변환해, 시청자 네트워크 대역폭에 맞춰 끊김 없이 화질을 자동 조절하는 스트리밍 아키텍처입니다.",
        whyItExists:
          "10GB 단일 MP4 파일을 그대로 스트리밍하면 모바일 저속 망에서 버퍼링이 멈추지 않으며, 단일 워커로 2시간짜리 4K 영상을 순차 인코딩하면 업로드 후 몇 시간 뒤에나 시청 가능해집니다.",
        howItWorks: [
          "**GOP 기반 병렬 분할**: 업로드된 원본을 키프레임(GOP, Group of Pictures) 경계에서 수 초 단위 청크로 쪼개면 수십 대의 GPU/CPU 워커가 동시에 인코딩해 처리 시간을 선형 단축할 수 있습니다.",
          "**다중 프로파일 생성 (ABR Ladder)**: 각 청크를 `1080p / 720p / 480p / 360p` 등 여러 비트레이트와 코덱(H.264/H.265/AV1)으로 변환합니다.",
          "**HLS / MPEG-DASH 패키징**: 마스터 플레이리스트(`master.m3u8`)가 화질별 미디어 플레이리스트를 가리키고, 각 세그먼트(`.ts` 또는 CMAF `.m4s`)는 2~6초 단위의 정적 파일로 S3에 저장됩니다.",
          "**CDN 엣지 캐싱 & ABR 재생**: 플레이어는 현재 다운로드 대역폭과 버퍼 상태를 측정해 매 4초 세그먼트마다 최적 화질을 선택 요청하고, 세그먼트는 불변(Immutable) 파일이므로 CDN에서 영구 캐싱(`max-age=31536000`)됩니다.",
        ],
        comparison: {
          title: "미디어 서빙 방식 비교: Progressive MP4 vs HLS/DASH ABR vs On-the-fly Image",
          headers: ["방식", "적합 미디어", "핵심 이점 및 주의점"],
          rows: [
            [
              "`HLS / MPEG-DASH (ABR)`",
              "중·장편 동영상, 라이브/VOD 스트리밍",
              "네트워크 변화에 따른 무중단 화질 전환, 세그먼트 단위 CDN 캐시 극대화",
            ],
            [
              "`Progressive Download (MP4)`",
              "초단편 클립(5초 이내), 다운로드 전용 파일",
              "구현 단순하나 HTTP `Range` 요청 처리 및 대역폭 낭비(중도 이탈 시에도 선다운로드)",
            ],
            [
              "`On-the-fly Image Resizer`",
              "다양한 디바이스 해상도의 썸네일·프로필 이미지",
              "원본 1개만 저장하고 CDN + 람다/리사이징 서버가 요청 시 변환·캐싱해 스토리지 절약",
            ],
          ],
        },
        mentalModel:
          "HLS ABR 스트리밍은 **긴 소설책을 4초짜리 낱장(세그먼트)으로 쪼개고 큰글씨·보통글씨·요약본(화질)을 동네 서점(CDN 엣지)마다 쌓아두어, 독자의 시력(네트워크 속도)에 맞춰 한 장씩 바꿔 건네주는 시스템**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "Presigned Multipart Init",
        detail:
          "클라이언트가 업로드를 요청하면 WAS가 메타데이터를 `UPLOADING`으로 기록하고 S3 Multipart Presigned URL을 발급합니다.",
        tag: "Control Plane",
      },
      {
        step: "02",
        title: "Direct Chunk PUT & Complete",
        detail:
          "클라이언트가 10MB 청크를 S3 Quarantine 버킷으로 병렬 전송하고 `ETag` 목록으로 완료를 확정하면 S3 이벤트가 큐에 발행됩니다.",
        tag: "Data Plane",
      },
      {
        step: "03",
        title: "DAG Split-Encode-Merge",
        detail:
          "트랜스코딩 DAG 워커가 보안/바이러스 스캔 후 영상을 GOP 단위로 분할·병렬 인코딩해 HLS `.m3u8`과 `.m4s` 세그먼트로 패키징합니다.",
        tag: "Processing",
      },
      {
        step: "04",
        title: "CDN Edge & Signed Playback",
        detail:
          "패키징된 세그먼트를 영구 캐시 헤더와 함께 CDN으로 서빙하며, 유료/비공개 콘텐츠는 CDN Signed Cookie/Token과 DRM으로 접근을 통제합니다.",
        tag: "Delivery",
      },
    ],
    architectureMermaid: `flowchart LR
  C["Client"] -->|1. Init & Get Presigned URLs| API["Media API + Metadata DB"]
  C -->|2. Direct Parallel Multipart PUT| S3IN["S3 Quarantine Bucket"]
  S3IN -->|3. ObjectCreated Event| Q["Kafka / SQS"]
  Q --> DAG["Transcoding DAG Workers (Split -> Encode -> HLS)"]
  DAG --> S3OUT["S3 Delivery Bucket (.m3u8 + .m4s)"]
  S3OUT --> CDN["CDN Edge Cache"]
  VIEWER["Viewer Player (ABR)"] -->|4. Fetch Manifest & Segments| CDN`,
    diagramCaption:
      "Presigned Multipart 직결 업로드, S3 이벤트 기반 병렬 DAG 트랜스코딩, HLS 세그먼트 CDN 엣지 스트리밍 파이프라인",
    decisionMatrix: [
      {
        scenario: "수백만 장의 상품 이미지를 모바일/태블릿/PC 등 10종 해상도로 제공해야 함",
        choice: "원본 1장만 S3 저장 + **CDN 뒤 On-the-fly 이미지 리사이징(WebP/AVIF 변환)**",
        why: "업로드 시 10종을 미리 생성하면 스토리지가 10배 늘어나고 안 쓰이는 규격이 낭비되므로, 최초 요청 시 변환 후 CDN에 장기 캐싱합니다.",
        pitfall: "임의의 `?w=12345&h=99999` 파라미터 공격으로 리사이징 CPU가 마비되지 않도록 허용된 해상도 화이트리스트와 서명(HMAC) 검증이 필수입니다.",
      },
      {
        scenario: "10GB 고화질 강의 영상을 업로드했는데 와이파이 끊김으로 85% 지점에서 중단",
        choice: "S3 Multipart Upload(또는 `tus` 프로토콜) + 클라이언트 로컬 ETag 상태 저장",
        why: "이미 성공한 1~85번 파트는 S3에 안전히 남아 있으므로 재접속 시 `ListParts`로 확인된 나머지 86~100번 파트만 전송해 재개합니다.",
        pitfall: "파트 크기를 너무 작게(예: 100KB) 잡으면 S3 1만 파트 상한(S3 Multipart Max = 10,000 parts)에 걸려 대용량 파일이 실패합니다.",
      },
      {
        scenario: "유료 구독자 전용 동영상을 CDN으로 서빙하면서 링크 무단 공유 차단 필요",
        choice: "CDN **Signed Cookie**(디렉터리 단위 유효) + 짧은 만료시간 + 암호화 HLS(AES-128 / Widevine DRM)",
        why: "HLS는 세그먼트 파일이 수백 개이므로 매 세그먼트마다 Signed URL을 붙이기보다 디렉터리 경로에 유효한 Signed Cookie를 발급하는 편이 매니페스트 캐싱에 유리합니다.",
        pitfall: "세그먼트 URL에 유저별 쿼리스트링 토큰을 붙이면 URL이 달라져 CDN 캐시 적중률이 0%로 추락합니다(반드시 캐시 키에서 토큰 제외 또는 Signed Cookie 사용).",
      },
    ],
    interviewQAs: [
      {
        id: "qa-direct-upload-security",
        question: "클라이언트가 WAS를 거치지 않고 S3 Presigned URL로 직접 업로드할 때 발생할 수 있는 보안·비용 악용과 방어책은 무엇인가요?",
        intent:
          "서버 우회 업로드의 아키텍처 이점뿐 아니라 악성 파일, 용량 폭탄, 고아 파일(Orphaned Object) 방어까지 고려하는지 평가합니다.",
        modelAnswer:
          "Presigned URL 방식은 서버 부하를 없애지만 클라이언트가 허용되지 않은 초대용량 파일이나 악성 스크립트를 올릴 위험이 있습니다. 이를 막기 위해 첫째, 서명 생성 시 `Content-Length` 상한, `Content-Type`, 그리고 5~15분 내외의 짧은 만료 시간을 정책(Policy)으로 강제합니다. 둘째, 사용자가 직접 업로드하는 버킷(Quarantine Bucket)은 외부 공개/CDN 연결을 차단하고, 비동기 워커가 **Magic Byte(실제 바이너리 시그니처)** 검사 및 악성코드 스캔·이미지 재인코딩(EXIF 메타데이터 제거)을 통과한 파일만 서빙 버킷으로 옮깁니다. 셋째, 업로드 시작 후 완료하지 않은 미완성 Multipart 조각은 S3 Lifecycle 정책(예: 7일 후 자동 삭제)으로 정리해 좀비 스토리지 비용을 차단합니다.",
        followUp:
          "만약 클라이언트가 업로드 완료 요청(`CompleteMultipartUpload`)만 보내고 우리 WAS의 완료 콜백 API를 호출하지 않은 채 앱을 종료하면 메타데이터 불일치는 어떻게 복구하나요?",
      },
      {
        id: "qa-hls-cdn-cache-hit",
        question: "HLS 스트리밍 환경에서 인증(로그인/유료 권한)을 유지하면서도 CDN 캐시 적중률(Hit Ratio)을 95% 이상으로 지키는 방법은 무엇인가요?",
        intent:
          "개인화된 인증 정보와 공용 CDN 캐시 키 설계가 충돌하는 지점을 정확히 해결하는지 검증합니다.",
        modelAnswer:
          "유저마다 다른 JWT나 `user_id` 파라미터를 세그먼트 URL에 붙이거나 `Vary: Authorization` 헤더를 켜면 CDN이 유저별로 캐시를 쪼개 캐시 적중률이 붕괴됩니다. 이를 피하려면 첫째, 세그먼트(`.m4s`) 파일 URL 자체는 모든 유저에게 동일하게 유지하고 CDN 엣지 함수(CloudFront Functions / Cloudflare Workers)가 **CDN Signed Cookie** 또는 JWT 서명만 엣지에서 검증한 뒤 캐시 키에는 순수 경로만 사용하도록 설정합니다. 둘째, 마스터 플레이리스트나 세그먼트의 `Cache-Control: public, max-age=31536000, immutable`을 지정하고, 초인기 영상의 오리진 동시 미스(Origin Shield)는 중간 캐시 계층을 두어 S3 호출을 1회로 병합합니다.",
        followUp:
          "동영상 탐색(Seek)이나 초기 재생 시작 속도(Time-to-First-Frame)를 빠르게 하려면 세그먼트 길이(Segment Duration)와 첫 세그먼트 비트레이트는 어떻게 조정하나요?",
      },
    ],
    examTraps: [
      {
        trap: "대용량 파일 업로드를 REST API `multipart/form-data`로 WAS가 직접 받아 S3 SDK로 중계한다",
        reason:
          "WAS 메모리/디스크 버퍼와 네트워크 대역폭을 두 번 소비(Client→WAS→S3)하며 동시 업로드 100건만 몰려도 WAS 스레드와 OOM 장애가 납니다.",
        fix: "WAS는 권한 검증과 Presigned URL 서명(Control Plane)만 수행하고 실제 바이트 전송(Data Plane)은 S3 직결로 분리합니다.",
      },
      {
        trap: "동영상 세그먼트 길이를 30초 이상으로 크게 잡거나 0.5초로 너무 작게 잡는다",
        reason:
          "30초로 잡으면 대역폭 변동 시 화질 전환 반응이 너무 느리고 초기 로딩 버퍼가 커지며, 0.5초로 잡으면 `.m3u8` 매니페스트 비대화·HTTP 요청 오버헤드·GOP 압축 효율 저하가 발생합니다.",
        fix: "일반 VOD는 `4~6초`, 저지연 라이브(LL-HLS)는 `1~2초` 세그먼트(및 Chunked CMAF)를 표준으로 설계합니다.",
      },
    ],
    studyChecklist: [
      "Presigned URL + Multipart Upload의 Control/Data Plane 분리와 보안·좀비 청크 정리 전략을 설명할 수 있다.",
      "GOP 기반 분할 병렬 트랜스코딩 DAG와 HLS(`.m3u8` + `.m4s`) 적응형 비트레이트(ABR) 동작을 설명할 수 있다.",
      "CDN 캐시 적중률을 깨뜨리지 않으면서 유료 콘텐츠 접근 제어를 하는 Signed Cookie / Edge 검증 구조를 설계할 수 있다.",
    ],
    officialDocs: [
      {
        label: "AWS S3 Documentation - Uploading and Copying Objects Using Multipart Upload",
        url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html",
      },
      {
        label: "Apple Developer - HTTP Live Streaming (HLS) Authoring Specification",
        url: "https://developer.apple.com/documentation/http-live-streaming",
      },
      {
        label: "AWS CloudFront - Serving Private Content with Signed Cookies",
        url: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-signed-cookies.html",
      },
    ],
  },
];
