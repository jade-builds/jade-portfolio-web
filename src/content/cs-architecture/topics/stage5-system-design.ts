import type { CsTopicDetail } from "@/content/cs-architecture/types";

export const STAGE5_CS_TOPICS: CsTopicDetail[] = [
  {
    slug: "sd-framework-capacity-estimation",
    stageId: "stage5-system-design",
    code: "CS-16",
    title: "시스템 디자인 면접 4단계 프레임워크와 용량 산정 · 문서화",
    subtitle:
      "4-Step 설계 프로토콜, DAU 기반 QPS·대역폭·스토리지 Back-of-the-Envelope 암산, C4·ADR·arc42 아키텍처 문서화",
    updatedAt: "2026-12-28",
    estimatedMinutes: 22,
    keyTerms: [
      {
        term: "4-Step Design Framework",
        shortDef:
          "`① 요구사항 합의(5분) → ② 용량 산정 & 개략 설계(10분) → ③ 핵심 병목 심화(20분) → ④ 장애·트레이드오프(10분)` 시간 배분 프로토콜",
      },
      {
        term: "Back-of-the-Envelope Estimation",
        shortDef:
          "`1일 ≈ 10^5초`, `5년 ≈ 2,000일`, `8 bits = 1 Byte` 근사로 Avg/Peak QPS, 5년 스토리지, NIC 대역폭을 2분 안에 역산하는 기법",
      },
      {
        term: "C4 Model",
        shortDef:
          "`Context → Container → Component → Code` 4단계 계층으로 시스템 경계와 런타임 배포 단위를 일관된 추상화로 그리는 표기법",
      },
      {
        term: "ADR (Architecture Decision Record)",
        shortDef:
          "아키텍처 결정의 `Context · Decision · Consequences`를 짧은 마크다운으로 남겨 미래 팀이 왜 이 선택을 했는지 추적하는 기록",
      },
    ],
    storyBridge: {
      fromPrev:
        "Stage 4(`CS-12~15`)까지 캐싱, Outbox/Saga, 장애 격리, Observability라는 분산 시스템 부품을 모두 모았습니다. 이제 Stage 5에서는 이 부품들을 요구사항에 맞춰 조합하고 숫자로 증명하는 **시스템 디자인 4단계 프레임워크와 용량 산정·문서화 기준**을 세웁니다.",
      toNext:
        "설계 프레임워크와 용량 암산 도구를 손에 쥐었으니 첫 번째 실전 케이스로 들어갑니다. 다음 `CS-17`에서는 수십만 동시 접속이 단일 재고에 몰리는 **선착순 티켓팅과 원장 기반 결제 정산 시스템**을 설계합니다.",
    },
    coreAxiom:
      "아키텍처는 취향이 아니라 트래픽·스토리지·대역폭 자릿수 계산과 트레이드오프 근거 위에서 결정되며, 결정의 맥락은 문서로 남아야 유지된다.",
    metaphor:
      "4단계 프레임워크는 **건축 설계 미팅**입니다. 대지 면적과 예산(Step 1~2)을 먼저 합의한 뒤 내진 골조(Step 3)와 비상 대피로(Step 4)를 확정해야 벽지 색깔만 고르다 회의를 끝내지 않습니다. **C4·ADR·arc42**는 그 건물의 계층 도면과 변경 결재서입니다.",
    sections: [
      {
        id: "four-step-interview-framework",
        title: "시스템 디자인 4단계 프레임워크와 시간 배분",
        takeaway:
          "면접관과 문제 범위를 먼저 합의한 뒤 개략 설계에서 핵심 병목 2~3개 심화로 좁혀 들어가야 45분 안에 완주합니다.",
        steps: [
          "**Step 1. 문제 이해 및 범위 확정 (0~5분)**: 핵심 유스케이스 2~3개(Functional)와 DAU, 읽기/쓰기 비율, P99 지연시간, 일관성 수준(Non-functional)을 질문으로 좁힙니다.",
          "**Step 2. 용량 산정 & High-Level Design (5~15분)**: Avg/Peak QPS와 5년 스토리지·대역폭을 암산하고 API 명세와 `Client → LB → App → Cache/DB/Queue` 뼈대를 그립니다.",
          "**Step 3. 핵심 컴포넌트 Deep Dive (15~35분)**: 면접관과 합의한 가장 까다로운 병목 2~3곳(샤딩 키, 동시성 제어, Fan-out, 핫 키)을 데이터 모델과 알고리즘 수준까지 파고듭니다.",
          "**Step 4. 마무리 · 병목 및 트레이드오프 (35~45분)**: SPOF 제거, 모니터링/SLO 알림, 멀티 리전 확장, 대안 아키텍처 대비 포기한 점을 짚고 끝냅니다.",
        ],
        contrast: {
          problemTitle: "요구사항 생략 후 곧바로 Kafka/K8s 나열",
          problemDetail:
            "초당 쓰기가 100 TPS뿐인 서비스에 무작정 Kafka와 Sharding부터 그리면 과설계(Over-engineering)와 핵심 질문 이탈로 감점됩니다.",
          solutionTitle: "접근 패턴과 숫자 기반 점진적 확장",
          solutionDetail:
            "단일 RDB 한계(쓰기 3~5k TPS)를 숫자로 먼저 확인하고, 임계치를 넘는 구간에만 읽기 복제본·캐시·샤딩·큐를 단계적으로 도입합니다.",
        },
        realWorldBridge:
          "실무 기술 리뷰에서도 '우리가 풀려는 문제의 P99 목표와 예상 트래픽이 얼마인가'를 첫 페이지에 적고 시작해야 불필요한 인프라 복잡도를 피합니다.",
      },
      {
        id: "back-of-the-envelope-math",
        title: "QPS · Bandwidth · Storage Back-of-the-Envelope 암산 공식",
        takeaway:
          "소수점 정밀 계산보다 `1일 ≈ 10^5초`, `5년 ≈ 2,000일` 근사로 자릿수(`KB vs GB vs PB`)를 맞춰 단일 노드 한계를 판별합니다.",
        steps: [
          "**Avg & Peak QPS**: `Avg QPS = (DAU × 인당 일일 요청 수) / 86,400(≈ 10^5)`. 예를 들어 DAU 1,000만 명이 하루 10회 조회하면 `1억 / 10^5 = 1,000 QPS`이며, 피크는 평균의 `2~5배`(플래시 세일은 `10배+`)로 잡습니다.",
          "**Bandwidth (대역폭)**: `Bandwidth(bps) = QPS × 평균 Payload(Bytes) × 8 bits`. `1,000 QPS × 100KB × 8 = 800 Mbps`가 나오면 1Gbps NIC 포화 경계에 근접하므로 압축·CDN 오프로딩 근거가 됩니다.",
          "**Storage (5년 증분)**: `일일 저장량 = 일일 쓰기 건수 × 레코드 크기(인덱스 오버헤드 포함)`. `5년 저장량 ≈ 일일 저장량 × 365 × 5 ≈ 일일 × 2,000`으로 곱하면 RDB 단일 디스크(수 TB) 수용 여부를 즉시 판단합니다.",
          "**Cache RAM (80/20 법칙)**: 일일 읽기 트래픽의 80%를 차지하는 상위 20% 핫 데이터를 적재할 램 = `일일 고유 조회 데이터량 × 0.2`로 산정합니다.",
        ],
        comparison: {
          title: "면접 필수 암산 기준수 및 서버 처리 한계표",
          headers: ["항목", "근사 상수 / 처리 한계", "아키텍처 판단 기준"],
          rows: [
            [
              "시간 및 데이터 단위",
              "`1일 ≈ 10^5초`, `5년 ≈ 2,000일`, `1KB/MB/GB/TB = 10^3..10^12`",
              "`1억 req/day ≈ 1,000 QPS`, `100만 건 × 1KB = 1GB`",
            ],
            [
              "RDB 단일 노드 한계",
              "쓰기 `~3~5k TPS`, 읽기 `~10~20k QPS`, 디스크 `수 TB`",
              "임계 초과 시 Read Replica · 캐시 · 샤딩 도입 근거",
            ],
            [
              "Redis / Kafka 단일 노드",
              "Redis `~100k ops/s`, Kafka 파티션당 수십 MB/s",
              "단일 키 폭주 시 로컬 캐시/샤딩, 대량 쓰기 시 파티션 확장",
            ],
          ],
        },
        realWorldBridge:
          "예상 트래픽이 500 QPS인데 10Gbps 회선과 16개 샤드를 먼저 제안하기보다, 500 QPS면 단일 Primary + 1 Replica로 시작 가능함을 숫자로 보여주는 것이 시니어 설계입니다.",
      },
      {
        id: "architecture-documentation-c4-adr-arc42",
        title: "아키텍처 문서화 표준: C4 Model · ADR · arc42",
        takeaway:
          "화이트보드 그림이 휘발되지 않도록 구조는 `C4 Model`, 의사결정 이유는 `ADR`, 시스템 전체 명세는 `arc42` 템플릿으로 남깁니다.",
        steps: [
          "**C4 Model (4계층 뷰)**: Level 1(System Context: 사용자·외부 연동 경계) → Level 2(Container: 웹/API/DB/Kafka 배포 단위) → Level 3(Component: 서비스 내부 모듈) → Level 4(Code: 필요 시 클래스 다이어그램) 순으로 청중에 맞춰 줌인합니다.",
          "**ADR (Architecture Decision Record)**: `Status(Accepted/Superseded)`, `Context(제약과 문제)`, `Decision(선택안)`, `Consequences(얻은 것과 포기한 비용)` 4단락으로 핵심 기술 결정을 Git 저장소에 버전 관리합니다.",
          "**arc42 템플릿**: 품질 목표(Quality Goals), 제약사항, 컨텍스트 뷰, 빌딩 블록 뷰, 런타임 뷰, 아키텍처 결정, 위험/기술부채까지 12개 표준 섹션으로 운영 인수인계 문서를 완결합니다.",
        ],
        realWorldBridge:
          "6개월 뒤 합류한 팀원이 '왜 PostgreSQL 대신 Cassandra를 썼지?'라고 물을 때 ADR 문서 한 장이 불필요한 재논의와 잘못된 마이그레이션을 막아줍니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  S1["Step 1. Scope (5m)<br/>Functional & SLA/QPS"] --> S2["Step 2. Estimate & HLD (10m)<br/>10^5s QPS · 2000x Storage · C4"]
  S2 --> S3["Step 3. Deep Dive (20m)<br/>Shard Key · Cache · Concurrency"]
  S3 --> S4["Step 4. Trade-offs & Docs (10m)<br/>SPOF · SLO · ADR / arc42"]`,
    diagramCaption:
      "시스템 디자인 4단계 면접 진행 흐름과 용량 산정·C4/ADR/arc42 문서화 연결 구조",
    decisionMatrix: [
      {
        scenario: "계산 결과 Peak 쓰기가 1,500 TPS, 5년 저장량이 500GB인 신규 서비스",
        choice: "단일 RDB Primary + Read Replica 1대 + 일일 백업으로 단순 시작",
        why: "단일 RDB 한계(쓰기 3~5k TPS, 수 TB) 안에 여유롭게 들어가므로 샤딩 복잡도를 피합니다.",
        pitfall: "단, 향후 샤딩 전환 시 데이터 이관이 막히지 않도록 PK 전략과 도메인 경계만 깔끔히 유지합니다.",
      },
      {
        scenario: "읽기 50,000 QPS, Payload 50KB인 공개 카탈로그 API",
        choice: "CDN + Redis Look-Aside 필수 배치 (`50k × 50KB × 8 = 20 Gbps` 계산 근거)",
        why: "오리진 서버와 단일 DB로는 20 Gbps 대역폭과 50k QPS를 감당할 수 없음을 숫자로 증명합니다.",
        pitfall: "캐시 히트율이 90%여도 오리진으로 5,000 QPS(2 Gbps)가 내려가므로 오리진 오토스케일링 여력을 계산에 포함해야 합니다.",
      },
      {
        scenario: "팀 내 NoSQL 도입 및 이벤트 브로커 선정 합의 기록",
        choice: "C4 Container 다이어그램 + `ADR` 마크다운 PR 리뷰",
        why: "당시의 트래픽 가정, 비교 대안, 포기한 일관성/비용을 코드 옆에 남겨 추후 재평가 기준을 보존합니다.",
        pitfall: "다이어그램만 그리고 '왜 이걸 골랐는지' 컨텍스트를 빠뜨리면 몇 달 뒤 레거시 원망 문서가 됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-estimation-purpose",
        question:
          "면접 중 Back-of-the-Envelope 계산에서 정확한 소수점 숫자보다 자릿수 근사가 중요한 이유는 무엇인가요?",
        intent:
          "용량 산정을 단순 암산 테스트가 아니라 아키텍처 분기점(캐시·샤딩·CDN) 결정 도구로 쓰는지 평가합니다.",
        modelAnswer:
          "용량 산정의 목적은 `1,157 QPS`를 맞추는 것이 아니라 `10^2`, `10^4`, `10^6 QPS` 중 어느 자릿수인지 판별해 설계를 분기하는 데 있습니다. 예를 들어 쓰기가 500 TPS라면 단일 PostgreSQL로 충분하지만, 50,000 TPS라면 Kafka 버퍼링과 샤딩이 필수입니다. 대역폭도 수 Mbps인지 수십 Gbps인지 자릿수가 나와야 CDN 오프로딩 여부를 숫자로 설득할 수 있습니다.",
        followUp:
          "만약 계산해 보니 평균 QPS는 1,000인데 특정 시간대 피크가 30,000 QPS라면 어떤 지표 기준으로 인프라를 설계해야 하나요?",
      },
      {
        id: "qa-c4-vs-adr",
        question:
          "실무에서 시스템 아키텍처를 남길 때 C4 다이어그램 외에 `ADR`을 별도로 작성하는 이유는 무엇인가요?",
        intent:
          "정적 구조도(What)와 의사결정 근거(Why)의 문서 역할 차이를 이해하는지 확인합니다.",
        modelAnswer:
          "C4 다이어그램은 현재 시스템이 어떤 컨테이너와 컴포넌트로 연결되어 있는지(What)를 보여주지만, 왜 A 대신 B를 골랐는지(Why)와 어떤 대가를 감수했는지는 담지 못합니다. ADR은 결정 시점의 트래픽 제약, 검토한 대안, 선택한 이유와 부작용을 짧게 고정해 두므로 1년 뒤 트래픽 조건이 바뀌었을 때 기존 설계를 유지할지 교체할지 객관적으로 재판단할 수 있습니다.",
        followUp:
          "기존에 채택한 ADR 결정을 나중에 뒤집고 새 아키텍처로 바꿀 때는 문서를 어떻게 관리하나요?",
      },
    ],
    examTraps: [
      {
        trap: "평균 QPS만 계산하고 피크 배수(2~5x, 이벤트 시 10x+)와 Byte→bit(×8) 환산을 빠뜨린다",
        reason:
          "서비스는 평균이 아니라 피크 트래픽에서 죽으며, 스토리지(Bytes)와 네트워크 대역폭(bps)의 8배 차이를 놓치면 NIC 포화 계산이 8배 어긋납니다.",
        fix: "항상 `Peak QPS = Avg × 3~5`와 `Bandwidth = QPS × Bytes × 8` 공식을 세트로 적어 검증합니다.",
      },
      {
        trap: "요구사항 질문 없이 처음부터 마이크로서비스 10개와 Kafka·Redis·ES를 모두 그린다",
        reason:
          "문제의 핵심 제약(강한 일관성 vs 초저지연 등)을 놓치고 불필요한 분산 복잡도를 자초해 트레이드오프 설명이 무너집니다.",
        fix: "첫 5분 동안 반드시 DAU, 읽기/쓰기 비율, 일관성 수준, 지연 목표를 확인해 범위를 잠그고 시작합니다.",
      },
    ],
    officialDocs: [
      {
        label: "C4 Model for Visualising Software Architecture",
        url: "https://c4model.com/",
      },
      {
        label: "AWS Well-Architected - Performance Efficiency Pillar",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html",
      },
      {
        label: "arc42 Architecture Documentation Template",
        url: "https://arc42.org/overview",
      },
    ],
  },
  {
    slug: "sd-case-high-concurrency-payment-ticketing",
    stageId: "stage5-system-design",
    code: "CS-17",
    title: "선착순 티켓팅과 대규모 결제 정산 시스템 설계",
    subtitle:
      "Redis 대기열·유량 제어(Throttling)·Lua 원자 차감, 원장 DB(Double-Entry Ledger) + Outbox/CDC vs 2PC",
    updatedAt: "2026-12-28",
    estimatedMinutes: 28,
    keyTerms: [
      {
        term: "Redis Waiting Queue (ZSet)",
        shortDef:
          "`timestamp` 스코어로 순번을 부여하고 서버 처리 용량에 맞춰 일정 인원씩만 예매 서버로 통과(Throttling)시키는 가상 대기실",
      },
      {
        term: "Atomic Lua Stock Decrement",
        shortDef:
          "조회(`GET`)와 차감(`DECR`) 사이 Race Condition을 없애기 위해 Redis 싱글 스레드 위에서 재고 확인·차감을 단일 원자 명령으로 실행",
      },
      {
        term: "Double-Entry Ledger (복식부기 원장)",
        shortDef:
          "잔액을 직접 `UPDATE`하지 않고 차변(출금)·대변(입금) 불변 로그를 합이 0이 되게 추가(Append-Only)해 감사 추적과 정합성을 보장",
      },
      {
        term: "Token Bucket Admission",
        shortDef:
          "대기열 통과자에게 서명된 입장 토큰(JWT)을 발급해 예매·결제 API 진입 시 대기열 우회 공격을 막는 관문 제어",
      },
    ],
    storyBridge: {
      fromPrev:
        "`CS-16`에서 배운 4단계 프레임워크를 처음으로 적용하는 사례입니다. 10만 명이 동시에 1,000석 콘서트 좌석과 결제로 몰릴 때, 단순 RDB `FOR UPDATE` 락을 쓰면 커넥션 풀이 수초 만에 마비됩니다. 입구 유량 제어와 원자적 재고·원장 설계로 이 병목을 풉니다.",
      toNext:
        "선착순 티켓팅이 **단일 핫 데이터에 대한 극심한 쓰기 경합**을 풀었다면, 반대로 SNS 뉴스 피드와 실시간 채팅은 **1명의 쓰기가 수백만 명의 읽기와 연결로 증폭되는 Fan-out**이 핵심 난제입니다. 다음 `CS-18`에서 이 Fan-out 하이브리드와 WebSocket 클러스터를 설계합니다.",
    },
    coreAxiom:
      "초고동시성 티켓팅은 DB 앞에서 줄을 세우는 것(Waiting Queue + Throttling)으로 풀고, 결제는 불변 원장과 Outbox/CDC로 정합성을 지킨다.",
    metaphor:
      "가상 대기열은 **인기 팝업스토어 매장 안에 100명만 들여보내고 나머지는 매장 밖 번호표 줄에 세우는 입장 통제**입니다. 매장 안 계산대에서는 **Redis Lua**로 잔여 수량을 한 번에 깎고, 경리 장부는 수정테이프 없이 **복식부기 원장**에 한 줄씩만 추가합니다.",
    sections: [
      {
        id: "waiting-queue-throttling-lua",
        title: "1단계: Redis 대기열 · 스루틀링과 Lua 원자적 재고 차감",
        takeaway:
          "수십만 동시 접속을 RDB로 직접 받지 않고 `Redis ZSet 대기열 → 스케줄러 유량 제어 → Lua 원자 차감`으로 앞단에서 평탄화합니다.",
        steps: [
          "**가상 대기실(Waiting Queue)**: 오픈 직전 몰리는 수십만 요청은 `Redis ZSet`(`ZADD waiting_queue timestamp userId`)에 순번을 기록하고 즉시 대기 순번을 응답합니다. 클라이언트는 WebSocket/SSE 또는 지수 백오프 Polling으로 자기 순번(`ZRANK`)을 확인합니다.",
          "**유량 제어(Throttling)와 입장 토큰**: 별도 워커가 예매 서버와 DB의 수용 가능 TPS(예: 초당 2,000명)에 맞춰 `ZPOPMIN`으로 인원을 꺼내 활성 셋으로 옮기고, 짧은 TTL의 서명된 **입장 토큰(JWT)**을 발급합니다. 예매·결제 API는 이 토큰 없이 접근을 차단해 대기열 우회를 막습니다.",
          "**Redis Lua 원자적 재고 차감**: 선착순 쿠폰·비지정석 재고는 `GET` 후 `DECR`하면 레이스 컨디션으로 초과 발급이 발생합니다. Lua 스크립트로 `재고 >= 요청수량` 확인, `DECRBY`, `SADD 중복참여셋`을 **단일 원자 실행**으로 묶습니다.",
          "**지정석 좌석 선점**: 콘서트 좌석처럼 특정 좌석 ID 경합은 Redis `SET seat:{id} {userId} NX EX 300` 또는 DB 낙관적 락(`version`)으로 5분간 임시 점유(`HOLD`)한 뒤 결제 단계로 넘깁니다.",
        ],
        contrast: {
          problemTitle: "모든 요청에 DB 비관적 락(`SELECT ... FOR UPDATE`) 직결",
          problemDetail:
            "10만 요청이 동시에 같은 상품 Row Lock을 기다리며 DB 커넥션 풀(예: 100개)을 모두 점유해, 타 서비스의 무관한 쿼리까지 타임아웃 연쇄 장애로 번집니다.",
          solutionTitle: "Redis 대기열 유량 제한 + Lua 원자 차감",
          solutionDetail:
            "RDB에는 대기열을 통과한 정상 TPS만 들어가고 재고/중복 검사는 Redis Lua에서 0.1ms 내로 원자 종결한 뒤, 당첨 결과만 Kafka로 DB에 비동기 영속화합니다.",
        },
        realWorldBridge:
          "대기열 Redis 장애나 재고 유실에 대비해 Lua 차감 성공 직후 Kafka에 영속 기록하거나, 총 수량이 적은 지정석 최종 확정 시 DB 조건부 `UPDATE stock SET qty = qty - 1 WHERE id = ? AND qty >= 1`을 최후 안전망으로 둡니다.",
      },
      {
        id: "payment-ledger-outbox-vs-2pc",
        title: "2단계: 결제 정산 원장과 Outbox + CDC vs 2PC",
        takeaway:
          "외부 PG사와 내부 원장 DB 간 분산 합의에 `2PC`를 쓰지 않고, `Idempotency-Key` + `복식부기 원장` + `Transactional Outbox + CDC`로 정확성과 가용성을 동시에 확보합니다.",
        steps: [
          "**왜 2PC(XA)가 아니라 Outbox + CDC인가**: 외부 PG사는 2PC 프로토콜을 지원하지 않으며, 내부 DB들끼리 2PC로 묶어도 코디네이터 장애나 네트워크 지연 동안 모든 참여 DB Row Lock이 풀리지 않아 처리량이 급락합니다.",
          "**결제 상태 머신 + 멱등성**: `READY → IN_PROGRESS → AUTHORIZED → CAPTURED / FAILED / CANCELLED` 전이를 `UNIQUE(idempotency_key)`와 함께 관리해 중복 승인·더블 탭 결제를 차단합니다.",
          "**불변 복식부기 원장(Double-Entry Ledger)**: 계좌 잔액을 덮어쓰지 않고 모든 돈의 이동을 `Debit(출금 계좌)`과 `Credit(입금 계좌)` 한 쌍의 불변 레코드(`SUM = 0`)로 `INSERT`해 정산 불일치 원인을 1원 단위까지 역추적합니다.",
          "**Outbox + CDC 후속 정산**: 결제 승인 커밋 시 같은 트랜잭션에 `outbox_events`를 저장하고 `Debezium CDC`로 Kafka에 발행해 티켓 발권·알림·일일 PG 대사(Reconciliation) 배치를 안전하게 트리거합니다.",
        ],
        comparison: {
          title: "결제-티켓팅 정합성 전략 비교: 2PC vs Outbox + CDC",
          headers: ["비교 항목", "2PC (Two-Phase Commit)", "Transactional Outbox + CDC"],
          rows: [
            [
              "외부 PG 연동",
              "외부 PG사가 XA/2PC 미지원으로 적용 불가",
              "PG 승인 결과를 로컬 트랜잭션 상태+Outbox로 커밋해 자연스럽게 통합",
            ],
            [
              "락 점유 및 가용성",
              "Prepare~Commit 구간 동안 분산 락 유지, 코디네이터 장애 시 블로킹",
              "로컬 DB 커밋 즉시 락 해제, 브로커 장애 시 Outbox에 버퍼링",
            ],
            [
              "일관성 및 복구",
              "강한 즉시 일관성이나 대가(처리량 저하)가 큼",
              "최종 일관성 + 일일 PG 대사 배치(Reconciliation)로 100% 정합 보정",
            ],
          ],
        },
        realWorldBridge:
          "결제 API가 PG 응답 수신 직후 타임아웃이 나더라도 서버가 PG 거래 조회 API(`queryByOrderId`)와 1일 1회 정산 대사 배치를 돌려 유령 승인이나 누락 건을 자동 보정합니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  U["100k Users"] --> Q["Redis ZSet Waiting Queue"]
  Q -->|Throttle Token| API["Ticketing API"]
  API -->|Atomic Check & Decr| LUA["Redis Lua (Stock & Seat NX)"]
  API -->|Idempotency-Key| PG["External PG API"]
  API -->|Single Local TX| LEDGER["Ledger DB + Outbox"]
  LEDGER -->|Debezium CDC| K["Kafka"]
  K --> ISS["Ticket Issue & Reconciliation"]`,
    diagramCaption:
      "Redis ZSet 대기열 유량 제어, Lua 원자 차감, 복식부기 원장 DB 및 Outbox+CDC 정산 파이프라인",
    decisionMatrix: [
      {
        scenario: "10만 명이 1,000장의 선착순 쿠폰/자유석에 동시 요청",
        choice: "Redis ZSet 대기열 + `Lua` 원자 차감 + 당첨자 Kafka 비동기 DB 저장",
        why: "DB 락 경합을 0으로 만들고 Redis 싱글 스레드에서 10만 ops/s 속도로 정확히 1,000명만 통과시킵니다.",
        pitfall: "Redis 단독 장애 시 차감 상태가 날아갈 수 있으므로 RDB에 총 발급 상한 제약이나 Outbox 백업을 병행합니다.",
      },
      {
        scenario: "콘서트 지정석(좌석 번호 선택) 5분 임시 선점 후 결제",
        choice: "Redis `SET NX EX 300` 점유 + 결제 확정 시 DB `version` 낙관적 락 검증",
        why: "탐색·결제 중 타인의 중복 선택을 5분간 막고, TTL 만료 시 자동 해제되어 별도 청소 배치가 가벼워집니다.",
        pitfall: "클라이언트가 5분 경계에서 결제를 마쳤는데 이미 좌석 TTL이 만료되어 다른 사람에게 팔린 경우 자동 환불(보상) 처리가 필수입니다.",
      },
      {
        scenario: "결제 승인과 티켓 발권·포인트 적립 간 분산 트랜잭션",
        choice: "`Idempotency-Key` + `Double-Entry Ledger` + `Outbox + CDC` (2PC 배제)",
        why: "외부 PG와 내부 서비스를 2PC 락으로 묶지 않으면서도 발권 유실 0건과 원장 감사 추적을 보장합니다.",
        pitfall: "PG 타임아웃 후 원장 상태가 애매한 `UNKNOWN` 건은 대사 배치나 상태 조회 워커로 반드시 종결해야 합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-ticketing-db-lock-vs-redis",
        question:
          "선착순 1,000개 재고 차감을 DB 비관적 락(`FOR UPDATE`) 대신 Redis Lua로 처리하면 어떤 이점과 주의점이 있나요?",
        intent:
          "단일 핫 Row Lock으로 인한 커넥션 풀 고갈과 Redis 영속성·최종 정합성 보완책을 균형 있게 설명하는지 봅니다.",
        modelAnswer:
          "DB 비관적 락은 트랜잭션 시작부터 커밋까지 동일 Row에 줄을 서므로 동시 요청이 10만 건 몰리면 커넥션 풀이 수초 내 고갈되어 전체 서비스가 멈춥니다. Redis Lua는 인메모리 싱글 스레드에서 재고 확인·중복 체크·차감을 1회 왕복으로 원자 실행해 DB 락 대기 자체를 없앱니다. 다만 Redis는 장애·재시작 시 최근 쓰기가 유실될 수 있으므로 차감 성공 이벤트를 Kafka로 흘려 RDB에 최종 기록하고, 지정석 최종 확정 시에는 DB `WHERE qty > 0` 조건부 업데이트로 한 번 더 방어합니다.",
        followUp:
          "만약 Redis 클러스터의 마스터 노드가 AOF fsync 직전에 죽어 마지막 1초간 재고 차감 50건이 유실된 채 페일오버되면 초과 판매를 어떻게 막나요?",
      },
      {
        id: "qa-payment-pg-timeout",
        question:
          "PG사 결제 승인 API 호출 후 응답을 기다리다 Read Timeout이 발생했습니다. 결제와 주문 상태는 어떻게 처리해야 하나요?",
        intent:
          "네트워크 타임아웃의 불확실성(`실패`가 아닌 `미확인`)을 인지하고 보상·조회·대사 흐름을 설계하는지 검증합니다.",
        modelAnswer:
          "Read Timeout은 PG가 이미 승인을 끝냈는데 응답 패킷만 늦거나 유실된 경우일 수 있으므로 바로 `FAILED`로 확정하면 안 됩니다. 주문과 결제를 `UNKNOWN`(또는 `VERIFYING`) 상태로 두고, 백그라운드 워커가 PG 거래 조회 API로 실제 승인 여부를 확인해 승인됐으면 `CAPTURED`로, 미승인이면 명시적 망취소(Cancel) API를 호출한 뒤 `FAILED`로 닫습니다. 추가로 일일 PG 정산 대사 배치로 미일치 건을 2차 검증합니다.",
        followUp:
          "복식부기 원장(Double-Entry Ledger) 테이블을 쓸 때 유저의 '현재 잔액' 조회가 느려지는 문제는 어떻게 최적화하나요?",
      },
    ],
    examTraps: [
      {
        trap: "대기열을 통과하지 않은 클라이언트가 예매 `POST /reserve` 엔드포인트를 직접 호출하는 것을 막지 않는다",
        reason:
          "매크로 봇이 대기열 프론트엔드 UI를 건너뛰고 바로 예매 API를 찌르면 가상 대기열이 완전히 무력화되어 DB가 그대로 터집니다.",
        fix: "대기열 통과 시 짧은 TTL과 `userId`가 바인딩된 HMAC/JWT 입장 토큰을 발급하고 API Gateway에서 필수 검증합니다.",
      },
      {
        trap: "결제 잔액을 `UPDATE accounts SET balance = balance - 10000` 한 줄로만 관리한다",
        reason:
          "이력 행이 남지 않아 정산 오차가 발생했을 때 어느 결제·취소·수수료 트랜잭션에서 1원이 틀어졌는지 감사 추적이 불가능합니다.",
        fix: "잔액 변경마다 불변 복식부기 원장(`entries` 차변/대변, `SUM = 0`)을 Append하고 잔액 캐시 테이블은 원장 기준으로 갱신/검증합니다.",
      },
    ],
    officialDocs: [
      {
        label: "Redis Distributed Locks & Lua Atomicity",
        url: "https://redis.io/docs/latest/develop/use/patterns/distributed-locks/",
      },
      {
        label: "Martin Fowler - Optimistic Offline Lock",
        url: "https://martinfowler.com/eaaCatalog/optimisticOfflineLock.html",
      },
      {
        label: "Stripe Engineering - Idempotency & Payment Ledgers",
        url: "https://stripe.com/blog/idempotency",
      },
    ],
  },
  {
    slug: "sd-case-feed-chat-notification",
    stageId: "stage5-system-design",
    code: "CS-18",
    title: "대용량 뉴스 피드와 실시간 채팅 · 알림 시스템 설계",
    subtitle:
      "Fan-out on Write vs Read 하이브리드 피드 모델과 WebSocket Stateful 세션 클러스터(Redis Pub/Sub · Kafka 라우팅)",
    updatedAt: "2026-12-28",
    estimatedMinutes: 25,
    keyTerms: [
      {
        term: "Fan-out on Write (Push)",
        shortDef:
          "글 작성 시점에 팔로워들의 Redis 피드 목록에 미리 `postId`를 밀어 넣어(Push) 읽기 시간을 `O(1)`로 줄이는 전략",
      },
      {
        term: "Fan-out on Read (Pull)",
        shortDef:
          "읽기 시점에 내가 팔로우한 대상의 최신 글을 동적으로 병합(K-way Merge)해 셀럽 계정의 수천만 쓰기 증폭을 막는 전략",
      },
      {
        term: "Hybrid Fan-out",
        shortDef:
          "일반 유저 글은 `Push`로 미리 배달하고 팔로워 수백만 명 이상의 셀럽 글만 읽기 시점에 `Pull`로 합치는 하이브리드 모델",
      },
      {
        term: "Stateful WebSocket Gateway",
        shortDef:
          "유저의 TCP/WebSocket 연결을 유지하는 게이트웨이 계층으로, Redis 세션 레지스트리와 Pub/Sub으로 수신자 노드를 라우팅",
      },
    ],
    storyBridge: {
      fromPrev:
        "`CS-17`에서는 수십만 명이 1개 재고로 몰리는 Fan-in 경합을 다뤘습니다. 이번 `CS-18`에서는 정반대 방향인 **1개의 쓰기(게시글·메시지)가 수백만 명의 타임라인과 실시간 소켓으로 퍼져나가는 Fan-out 증폭**을 어떻게 제어하는지 풉니다.",
      toNext:
        "피드와 채팅 메시지에는 수십억 건이 쌓여도 절대 겹치지 않고 시간순 정렬이 가능한 **64비트 고유 ID**가 필요합니다. 다음 `CS-19`에서는 URL 단축기와 함께 분산 환경의 ID 발급기 **Snowflake 64-bit 구조와 Base62, 301 vs 302 리다이렉트**를 설계합니다.",
    },
    coreAxiom:
      "피드는 극단적 셀럽 때문에 단일 Push/Pull이 모두 깨지므로 하이브리드 Fan-out으로 쪼개고, 실시간 채팅은 Stateful 소켓 계층과 메시지 라우팅을 분리한다.",
    metaphor:
      "하이브리드 피드는 **구독자 200명 동네 신문은 새벽마다 집 앞 우편함에 직접 꽂아두고(Push), 5,000만 명 구독자 호외는 가판대에 쌓아두고 읽으러 온 사람만 집어가게(Pull) 하는 신문 배달**입니다.",
    sections: [
      {
        id: "hybrid-fanout-news-feed",
        title: "대용량 뉴스 피드: Fan-out on Write vs Read 하이브리드",
        takeaway:
          "일반 유저는 Redis 타임라인 캐시에 미리 Push해 초고속 읽기를 달성하고, 팔로워 임계치를 넘는 셀럽은 Pull로 분리해 쓰기 증폭(Write Amplification)을 막습니다.",
        steps: [
          "**Fan-out on Write (Push)**: 팔로워가 수백 명 수준인 일반 유저가 글을 쓰면 비동기 워커가 팔로워 각각의 Redis Sorted Set(`feed:{userId}`)에 `(timestamp/postId)`를 삽입합니다. 타임라인 조회 시 DB 조인 없이 `ZREVRANGE` 한 번으로 `O(1)` 응답합니다.",
          "**Push의 붕괴 (Celebrity Problem)**: 팔로워 3,000만 명인 셀럽이 글을 쓰면 한 번의 쓰기가 3,000만 번의 Redis 쓰기 작업으로 폭증해 전체 워커 큐가 마비되고 타임라인 지연(Lag)이 수십 분씩 밀립니다.",
          "**Fan-out on Read (Pull)**: 팔로우 대상들의 최신 글을 읽기 시점에 조회해 메모리에서 시간/랭킹 순으로 병합(K-way Merge)합니다. 쓰기 증폭은 0이지만 팔로우 수가 많을수록 읽기 지연과 DB 부하가 커집니다.",
          "**하이브리드 모델 + 2-Step Hydration**: 일반 유저 글은 `Push`로 `feed:{userId}`에 넣고, 팔로워 임계치(예: 1만 명 이상) 셀럽의 글만 읽기 시점에 `Pull`로 가져와 합칩니다. 피드 캐시에는 ID만 두고 본문·좋아요 수는 별도 캐시에서 `MGET`으로 채워(Hydration) 수정·삭제 반영과 메모리를 절약합니다.",
        ],
        comparison: {
          title: "뉴스 피드 Fan-out 전략 비교",
          headers: ["전략", "읽기 / 쓰기 특성", "실무 적용 조건"],
          rows: [
            [
              "`Fan-out on Write` (Push)",
              "읽기 `O(1)` 초고속, 쓰기는 팔로워 수 N에 비례해 증폭",
              "일반 유저(예: 팔로워 < 10,000명) 타임라인 구축",
            ],
            [
              "`Fan-out on Read` (Pull)",
              "쓰기 `O(1)`, 읽기는 팔로우 수 K만큼 조회·병합 비용",
              "팔로워 수백만 명의 셀럽·공식 계정 게시글 합산",
            ],
            [
              "`Hybrid Fan-out`",
              "쓰기 폭주 방지 + 대부분 유저의 읽기 지연 최소화",
              "대규모 SNS 표준 모델 (비활성 유저 피드 캐시 TTL 제외 병행)",
            ],
          ],
        },
        realWorldBridge:
          "30일 이상 미접속한 비활성 팔로워(Ghost User)에게는 아예 Push 캐시를 채우지 않고, 재접속 시점에 Pull로 한 번 복구(Re-hydrate)해 Redis 메모리를 절반 이하로 줄입니다.",
      },
      {
        id: "websocket-chat-cluster-and-notification",
        title: "실시간 채팅 WebSocket 세션 클러스터와 대량 알림 파이프라인",
        takeaway:
          "WebSocket 서버는 Stateful 연결을 쥐지만 비즈니스 로직과 분리하고, `Redis 세션 매핑 + Pub/Sub(또는 Kafka)`으로 수신자가 연결된 노드로 메시지를 라우팅합니다.",
        steps: [
          "**Stateful WebSocket Gateway**: 서버 1대가 수십만 개의 장기 TCP/WebSocket 연결을 유지하려면 커널 `epoll`/`kqueue` 기반 논블로킹 이벤트 루프와 파일 디스크립터(`ulimit`) 상향 튜닝이 필수입니다.",
          "**세션 라우팅과 Pub/Sub**: 유저 A가 `WS-Node-1`에, 유저 B가 `WS-Node-4`에 붙어 있을 때, A의 메시지는 Chat Service가 메시지 ID(Snowflake)를 발급해 DB/Cassandra에 저장한 뒤 Redis 세션 테이블(`user:B -> WS-Node-4`) 또는 채팅방 Pub/Sub 채널로 라우팅해 `WS-Node-4`가 B의 소켓으로 Push합니다.",
          "**읽음/오프라인 동기화**: 1:1 및 소규모 그룹 채팅은 클라이언트별 마지막 확인 시퀀스(`last_ack_seq_id`)를 비교해 오프라인 복귀 시 누락 메시지만 델타 동기화합니다.",
          "**대량 푸시 알림 격리**: APNs/FCM 같은 외부 푸시 게이트웨이는 지연과 실패율이 높으므로 `iOS`, `Android`, `Email` 워커 풀과 Kafka 토픽을 채널별로 격리하고 `Notification Log`로 중복 발송을 막습니다.",
        ],
        contrast: {
          problemTitle: "메시지 저장과 소켓 전송의 순서 뒤집힘",
          problemDetail:
            "DB 저장 전에 소켓으로 먼저 쏘면 DB 저장 실패 시 상대 화면에만 유령 메시지가 뜨고, 타임스탬프만으로 정렬하면 시계 오차로 말풍선 순서가 꼬입니다.",
          solutionTitle: "서버 발급 단조 ID + 영속화 후 Push",
          solutionDetail:
            "서버가 채팅방 단위 시퀀스/Snowflake ID를 부여해 메시지 저장소에 먼저 영속화한 뒤 온라인 소켓 Push와 오프라인 푸시 워커를 트리거합니다.",
        },
        realWorldBridge:
          "대형 오픈채팅방(수만 명 동시 접속)에서 Redis Pub/Sub 단일 채널 브로드캐스트가 병목이 나면 방 멤버를 샤드 단위로 쪼개거나 Kafka 파티션 기반 게이트웨이 팬아웃으로 전환합니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  P["Post / Msg Author"] --> SVC["Feed / Chat Service"]
  SVC -->|Normal User| FW["Fan-out Worker (Kafka)"]
  FW -->|Push postId| FDB["Redis Feed ZSet"]
  SVC -->|Persist Msg| MSGDB["Chat DB (Shard by channel_id)"]
  SVC -->|Lookup Online Node| REG["Redis Session Registry"]
  SVC -->|Route Message| PS["Redis Pub/Sub"]
  PS --> WS["WebSocket Gateway Cluster"]
  SVC -->|Offline User| PUSH["APNs / FCM Workers"]`,
    diagramCaption:
      "일반/셀럽 하이브리드 Fan-out 피드와 Redis 세션 레지스트리·Pub/Sub 기반 WebSocket 채팅 라우팅 구조",
    decisionMatrix: [
      {
        scenario: "일반 유저(팔로워 300명)와 메가 셀럽(팔로워 2,000만 명)이 공존하는 SNS 피드",
        choice: "Hybrid Fan-out (일반 Push + 셀럽 Pull) + 피드 ID만 캐싱",
        why: "셀럽 글 1건에 2,000만 번 Redis를 쓰는 재앙을 피하면서도 대다수 타임라인 조회를 수 밀리초 내에 응답합니다.",
        pitfall: "유저가 팔로워 임계치를 넘나들 때 기존 글의 노출 전환 정책(최근 7일치만 Pull 합산 등)을 빠뜨리면 피드가 비어 보일 수 있습니다.",
      },
      {
        scenario: "채팅방 메시지 영구 저장소 샤딩 키 선택",
        choice: "`channel_id` 기반 파티셔닝 + `message_id`(Snowflake/TimeUUID) 클러스터링 키",
        why: "채팅 화면 진입 시 '특정 방의 최신 메시지 50개'를 단일 파티션 순차 읽기로 즉시 가져올 수 있습니다.",
        pitfall: "메시지 ID를 무작위 UUIDv4로 잡으면 방 내 최신 메시지 범위 스캔 시 랜덤 디스크 I/O가 발생합니다.",
      },
      {
        scenario: "APNs/FCM 푸시 서버가 일시 지연될 때 온라인 실시간 채팅에 미치는 영향 차단",
        choice: "온라인 소켓 Push 경로와 오프라인 APNs/FCM Kafka 워커 완전 분리",
        why: "외부 푸시 장애가 온라인 WebSocket 전송 지연이나 채팅 저장 API 블로킹으로 전파되지 않습니다.",
        pitfall: "오프라인 유저가 1분 뒤 다시 온라인으로 들어왔을 때 이미 전송 큐에 들어간 지연 푸시가 뒤늦게 울리는 타이밍을 허용/차단할지 정책이 필요합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-feed-celebrity-hybrid",
        question:
          "뉴스 피드 설계에서 `Fan-out on Write` 방식만 쓰다가 유저 규모가 커지면 어떤 한계에 부딪히며 어떻게 보완하나요?",
        intent:
          "Celebrity Problem(쓰기 증폭)과 비활성 유저 메모리 낭비, 그리고 하이브리드 해결책을 설명하는지 검증합니다.",
        modelAnswer:
          "팔로워가 수천만 명인 셀럽이 글을 올리면 단 1건의 쓰기가 수천만 번의 피드 캐시 삽입으로 증폭되어 큐 적체와 쓰기 지연(Lag)을 일으킵니다. 또한 수개월째 접속하지 않는 비활성 유저의 피드까지 매번 갱신하면 Redis 메모리가 낭비됩니다. 실무에서는 팔로워 임계치(예: 1만 명) 이상 계정은 Push에서 제외해 읽기 시점에만 `Pull`로 병합하는 **하이브리드 Fan-out**을 쓰고, 장기 미접속 유저는 Push 대상에서 빼두었다가 로그인 시점에 재구성합니다.",
        followUp:
          "피드 캐시에 게시글 JSON 전체 대신 `postId`만 저장할 때, 타임라인을 20개 불러오면서 발생하는 `postId` 조회 부하는 어떻게 처리하나요?",
      },
      {
        id: "qa-ws-scaling-and-rebalance",
        question:
          "WebSocket 게이트웨이 서버 1대를 배포하거나 장애로 내려야 할 때 수십만 개의 동시 연결이 한꺼번에 재접속하는 `Thundering Herd`는 어떻게 막나요?",
        intent:
          "Stateful 연결 계층의 무중단 배포(Drain)와 클라이언트 재접속 Jitter 설계를 아는지 봅니다.",
        modelAnswer:
          "서버를 한 번에 종료하면 수십만 클라이언트가 같은 밀리초에 다른 노드로 동시 재연결(`TLS Handshake + 인증`)을 시도해 나머지 노드까지 연쇄 다운됩니다. 따라서 배포 시에는 신규 연결을 먼저 차단하고 기존 연결을 몇 분간 점진적으로 분산 종료(Connection Draining)하며, 클라이언트 SDK에는 반드시 **Exponential Backoff + Full Jitter** 재접속 로직을 넣습니다. 아울러 재연결 후 `last_ack_seq_id`를 보내 유실된 메시지만 가져오게 합니다.",
        followUp:
          "유저가 모바일 네트워크 전환(Wi-Fi → LTE)으로 연결이 끊겼을 때 서버가 오프라인 판정을 너무 늦게 또는 너무 빨리 내리면 어떤 문제가 생기나요?",
      },
    ],
    examTraps: [
      {
        trap: "WebSocket 게이트웨이 메모리에만 채팅방 참여자 목록과 세션을 보관하고 Redis 매핑을 두지 않는다",
        reason:
          "서버가 2대 이상으로 오토스케일링되는 순간 A 서버에 붙은 발신자가 B 서버에 붙은 수신자를 찾을 수 없습니다.",
        fix: "외부 Redis 세션 레지스트리 + Pub/Sub(또는 Kafka)으로 상태 라우팅을 게이트웨이 외부로 분리합니다.",
      },
      {
        trap: "채팅 메시지 순서를 클라이언트가 보낸 `client_timestamp`로 정렬한다",
        reason:
          "사용자 기기 시계가 몇 초씩 어긋나 있거나 네트워크 지연이 다르면 대화가 뒤섞여 보입니다.",
        fix: "메시지 수신 서버(또는 파티션 리더)가 단일 시계/Snowflake/단조 시퀀스로 서버 기준 ID를 부여해 정렬합니다.",
      },
    ],
    officialDocs: [
      {
        label: "Redis Pub/Sub Architecture",
        url: "https://redis.io/docs/latest/develop/pubsub/",
      },
      {
        label: "Apache Cassandra Data Modeling (Time-Series / Chat Partitioning)",
        url: "https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html",
      },
    ],
  },
  {
    slug: "sd-case-url-shortener-id-generator",
    stageId: "stage5-system-design",
    code: "CS-19",
    title: "URL 단축기와 분산 고유 ID 생성기(Snowflake) 설계",
    subtitle:
      "Snowflake 64-bit(1+41+10+12) 비트 구조와 시계 역행 방어, Base62 인코딩 충돌 제거, 301 vs 302 리다이렉트 트레이드오프",
    updatedAt: "2026-12-28",
    estimatedMinutes: 20,
    keyTerms: [
      {
        term: "Snowflake 64-bit ID",
        shortDef:
          "`1(부호) + 41(밀리초 타임스탬프) + 10(데이터센터·머신 ID) + 12(밀리초당 시퀀스)`로 조율 없이 초당 수백만 개 시간순 ID 발급",
      },
      {
        term: "Base62 Encoding",
        shortDef:
          "`[0-9a-zA-Z]` 62개 문자로 64비트 숫자를 표현해 `62^7 ≈ 3.5조` 개의 URL-safe 7자리 단축 코드를 충돌 없이 생성",
      },
      {
        term: "301 vs 302 Redirect",
        shortDef:
          "`301`(영구 캐시·오리진 부하 최소·클릭 분석 불가) vs `302/307`(매번 서버 경유·클릭 통계 수집·타겟 변경 가능)",
      },
      {
        term: "Clock Skew (시계 역행)",
        shortDef:
          "NTP 동기화로 서버 시간이 뒤로 뛸 때 중복 ID가 발급되는 현상으로, 5ms 미만 대기 또는 확장 비트·에러 차단으로 방어",
      },
    ],
    storyBridge: {
      fromPrev:
        "`CS-18`에서 피드 게시글과 채팅 메시지에 서버 발급 단조 ID가 필요하다고 짚었습니다. 이번 `CS-19`에서는 중앙 DB `AUTO_INCREMENT` 병목 없이 분산 환경에서 시간순 고유 64비트 ID를 찍어내는 **Snowflake**와, 이를 7글자 단축 주소로 바꾸는 **URL 단축기**를 설계합니다.",
      toNext:
        "단축 URL 생성·리다이렉트 API나 ID 발급 서버가 공개 인터넷에 열리면 봇의 무차별 대입(Brute-force)과 트래픽 폭주를 입구에서 제어해야 합니다. 다음 `CS-20`에서는 **분산 Rate Limiter와 API Gateway** 설계를 다룹니다.",
    },
    coreAxiom:
      "단축 URL 충돌을 해시 재시도로 풀지 말고 단사 함수(Snowflake ID → Base62)로 원천 제거하며, 리다이렉트 코드는 분석 요건으로 고른다.",
    metaphor:
      "Snowflake는 **전국 은행 지점마다 고유 지점 번호(10bit)를 새겨둔 번호표 기계**입니다. 본사에 매번 전화하지 않고도 각 지점이 `오늘 날짜·시각(41bit) + 지점번호(10bit) + 1밀리초 내 순번(12bit)`을 조합해 절대 겹치지 않는 번호표를 1초에 409만 장씩 찍어냅니다.",
    sections: [
      {
        id: "snowflake-64bit-and-clock-skew",
        title: "Snowflake 64-bit(1+41+10+12) ID 생성기와 시계 역행 방어",
        takeaway:
          "중앙 DB 시퀀스 락 없이 각 노드가 `1 + 41 + 10 + 12` 64비트 정수를 독립 발급하며, B+Tree 인덱스 순차 삽입과 시계 역행(Clock Skew) 방어가 핵심입니다.",
        steps: [
          "**비트 배치 (`1 + 41 + 10 + 12 = 64 bits`)**: 최상위 `1 bit`는 부호(`0` 고정)로 양수 유지, `41 bits`는 커스텀 Epoch 이후 경과 밀리초(`2^41 ms ≈ 69년`), `10 bits`는 데이터센터(5bit)+워커 노드 ID(5bit, 총 1,024대), 하위 `12 bits`는 동일 밀리초 내 시퀀스 번호(`0~4,095`, 노드당 초당 약 409만 개)입니다.",
          "**UUIDv4 대비 압도적 장점**: `128-bit` 무작위 UUIDv4는 저장 공간이 2배이고 InnoDB B+Tree 리프 페이지 중간에 무작위로 꽂혀 Page Split과 버퍼 풀 단편화를 유발합니다. 시간순 증가하는 Snowflake(또는 `UUIDv7`)는 리프 끝에 순차 적재됩니다.",
          "**Worker ID 할당과 Clock Skew 방어**: 컨테이너가 수시로 뜨는 환경에서는 ZooKeeper/etcd/DB 임대 테이블로 워커 ID(0~1023)를 동적 배정합니다. NTP 보정으로 시스템 시계가 과거로 역행하면 중복 ID 위험이 있으므로, `current_ts < last_ts` 감지 시 5ms 이내면 대기하고 초과 시 에러를 반환하거나 단조 시계(`monotonic clock`)·백업 워커 ID로 격리합니다.",
        ],
        comparison: {
          title: "분산 고유 ID 발급 전략 비교",
          headers: ["전략", "장점", "단점 및 주의점"],
          rows: [
            [
              "DB `AUTO_INCREMENT` / Ticket Server",
              "단순하고 엄격한 단조 증가",
              "단일 DB 쓰기 병목 및 SPOF (다중 마스터 오프셋 확장 한계)",
            ],
            [
              "`UUIDv4` (128-bit)",
              "조율 없이 무제한 로컬 생성",
              "16바이트 크기, B+Tree 무작위 삽입으로 Page Split·캐시 히트 저하",
            ],
            [
              "`Snowflake` / `UUIDv7`",
              "8바이트(64bit), 시간순 정렬, 초당 수백만 건 무락 생성",
              "Worker ID 중복 방지(10bit) 및 Clock Skew 방어 로직 필수",
            ],
          ],
        },
        realWorldBridge:
          "JavaScript/JSON 프론트엔드는 53비트(`Number.MAX_SAFE_INTEGER`)를 넘는 64비트 정수를 정밀도 손실 없이 표현하지 못하므로 API 응답에서는 반드시 문자열(`\"id\": \"1849203...\"`)로 직렬화합니다.",
      },
      {
        id: "base62-and-301-vs-302",
        title: "URL 단축기: Base62 무충돌 인코딩과 301 vs 302 리다이렉트",
        takeaway:
          "Snowflake/카운터 정수 ID를 `Base62`로 1:1 변환하면 충돌 검사 DB 조회가 필요 없으며, 리다이렉트 코드는 분석 필요 여부에 따라 `301`과 `302`를 가릅니다.",
        steps: [
          "**해시(MD5/CRC32) vs Base62**: URL을 해시해 앞 7자리만 자르면 생일 역설(Birthday Paradox)로 충돌이 발생해 매번 DB 존재 확인 + Salt 재해시 루프를 돌아야 합니다. 반면 고유 `64-bit` 정수 ID를 `Base62`(`0-9, a-z, A-Z`)로 인코딩하면 **수학적 1:1 단사 함수**이므로 DB 중복 체크 없이 7자리(`62^7 ≈ 3.52조` 개) 단축 키가 확정됩니다.",
          "**보안성(예측 가능성) 보완**: 순차 카운터를 바로 Base62로 바꾸면 다음 URL을 쉽게 추측해 크롤링할 수 있습니다. 이를 막으려면 ID에 비트 셔플(Feistel/XOR 마스킹)을 섞거나 Snowflake처럼 워커·타임스탬프 비트가 섞인 값을 Base62 변환합니다.",
          "**301 Moved Permanently vs 302 Found**: `301`은 브라우저와 중간 프록시가 리다이렉트를 영구 캐싱하므로 오리진 서버 부하를 극적으로 줄이지만, 이후 클릭 수·유입 경로 분석이나 대상 URL 수정이 불가능합니다. `302`(또는 메서드 보존 `307`)는 매번 단축 서버를 거치므로 클릭 트래킹·A/B 테스트가 가능하지만 서버/CDN 트래픽을 감당해야 합니다.",
          "**읽기 캐싱 (100:1 워크로드)**: URL 단축기는 전형적인 읽기 중심(예: 100:1) 시스템이므로 인기 단축 키는 Redis Look-Aside(`shortCode -> longUrl`)로 캐싱하고 미존재 코드는 Bloom Filter로 DB 스캔을 막습니다.",
        ],
        contrast: {
          problemTitle: "MD5 해시 절삭 + 301 고정 선택의 함정",
          problemDetail:
            "해시 앞 7자리 절삭은 데이터가 쌓일수록 충돌 재시도가 잦아 쓰기 지연을 키우고, 301을 잘못 내리면 마케팅 팀이 클릭 통계를 전혀 집계할 수 없습니다.",
          solutionTitle: "고유 ID Base62 + 요건별 301/302 분리",
          solutionDetail:
            "충돌 없는 고유 ID를 Base62로 인코딩하고, 클릭 분석이 필수인 마케팅 링크는 `302 + Redis 캐시`로, 영구 고정 리소스만 `301`로 분기합니다.",
        },
        realWorldBridge:
          "클릭 분석 이벤트를 `302` 리다이렉트 응답 경로에서 DB에 동기 `INSERT`하면 지연이 커지므로, 응답 반환 전후 비동기 메모리 배치 또는 Kafka 토픽으로 비동기 적재합니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  C["Client"] -->|POST /shorten| API["Shortener API"]
  API -->|Next 64-bit ID| SF["Snowflake ID Gen (1+41+10+12)"]
  API -->|Encode Base62| DB["URL DB (short_code PK)"]
  C2["Click User"] -->|GET /:code| EDGE["CDN / App Cache (Redis)"]
  EDGE -->|Miss + Bloom Filter| DB
  EDGE -->|302 Found + Async Kafka Event| TARGET["Original Long URL"]`,
    diagramCaption:
      "Snowflake 64-bit ID → Base62 단축 코드 생성 흐름과 Redis·Bloom Filter·302 클릭 로그 파이프라인",
    decisionMatrix: [
      {
        scenario: "마케팅 캠페인 링크처럼 클릭 수·디바이스·유입 경로 실시간 분석이 필수인 경우",
        choice: "HTTP `302 Found` (또는 `307`) + Redis Look-Aside + Kafka 비동기 로그",
        why: "브라우저가 캐시하지 않고 매번 단축 서버를 거치므로 정확한 클릭 측정과 목적지 동적 교체가 가능합니다.",
        pitfall: "클릭 로그를 DB에 동기 INSERT하면 리다이렉트 p99가 튀므로 반드시 비동기 큐로 분리합니다.",
      },
      {
        scenario: "블로그·문서의 영구 단축 링크로 분석이 필요 없고 서버 비용 최소화 목표",
        choice: "HTTP `301 Moved Permanently` + CDN 엣지 캐시",
        why: "클라이언트 브라우저와 ISP 캐시가 2회차 이후 요청을 흡수해 오리진 트래픽을 대폭 절감합니다.",
        pitfall: "한 번 301이 캐시되면 대상 URL을 수정하거나 악성 링크를 차단해도 기존 브라우저에 반영되지 않습니다.",
      },
      {
        scenario: "단축 URL 코드가 순차적으로 추측되어 타인의 비공개 링크를 스크래핑당할 우려",
        choice: "Snowflake 비트 마스킹(Feistel/XOR 치환) 후 Base62 인코딩 또는 8자 난수",
        why: "외부에서 보기엔 무작위 문자열처럼 보이면서도 내부적으로는 유일성(Bijection)을 그대로 유지합니다.",
        pitfall: "비공개 문서 링크는 단축 코드 난독화에만 기대지 말고 별도 인증/만료 토큰으로 접근 제어를 걸어야 합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-snowflake-clock-skew",
        question:
          "Snowflake ID 생성기에서 NTP 시간 동기화로 시스템 시계가 10ms 뒤로 역행(Clock Skew)하면 어떤 문제가 생기며 어떻게 대응하나요?",
        intent:
          "타임스탬프 비트가 역행할 때 발생하는 ID 충돌 위험과 실무 방어 전략(대기, 시퀀스/백업 ID, 차단)을 아는지 확인합니다.",
        modelAnswer:
          "시계가 과거로 돌아가면 이전에 이미 발급했던 `(timestamp, sequence)` 조합이 다시 만들어져 PK 중복 에러가 발생합니다. 이를 막기 위해 노드마다 마지막 발급 시각(`lastTimestamp`)을 기록해 두고 역행이 감지되면 분기합니다. 오차가 5ms 이하의 미세한 역행이면 시계가 `lastTimestamp`를 따라잡을 때까지 짧게 스핀 대기(Wait)하고, 그 이상 크게 뒤로 뛴 경우에는 중복 ID 발급을 막기 위해 예외를 던져 헬스체크에서 빼거나 예비 Worker ID 비트/논리적 시계 보정(Logical Clock)으로 전환합니다.",
        followUp:
          "1,024대(10-bit) 이상의 워커 노드가 오토스케일링으로 수시로 뜨고 사라지는 쿠버네티스 환경에서 Worker ID 충돌은 어떻게 막나요?",
      },
      {
        id: "qa-base62-vs-hash",
        question:
          "URL 단축 코드를 만들 때 `MD5` 같은 해시 함수의 앞 7자리만 잘라 쓰는 방식 대비 `ID + Base62` 방식의 장점은 무엇인가요?",
        intent:
          "해시 충돌로 인한 DB 쓰기 증폭(Read-before-Write) 제거와 단사 함수의 깔끔한 특성을 이해하는지 봅니다.",
        modelAnswer:
          "해시 절삭 방식은 서로 다른 긴 URL이 같은 7자리로 떨어지는 해시 충돌이 필연적으로 발생합니다. 따라서 매번 DB를 조회해 충돌인지 확인하고 충돌 시 Salt를 붙여 재해시하는 루프를 돌려야 합니다. 반면 분산 고유 ID(Snowflake 또는 세그먼트 카운터)를 `Base62`로 인코딩하면 정수와 문자열 간 1:1 매핑이므로 충돌 자체가 불가능해 DB 사전 조회 없이 단 한 번의 `INSERT`로 쓰기가 끝납니다.",
        followUp:
          "만약 동일한 긴 URL을 여러 번 단축 요청할 때 항상 같은 단축 URL을 돌려줘야 한다는 요구사항이 추가되면 어떻게 바뀌나요?",
      },
    ],
    examTraps: [
      {
        trap: "Snowflake 64비트 정수 ID를 JSON Number 타입 그대로 프론트엔드 브라우저에 내려준다",
        reason:
          "JavaScript의 `Number`는 IEEE 754 배정밀도 부동소수점이라 53비트(`9,007,199,254,740,991`)를 넘으면 하위 비트가 반올림되어 ID가 변조됩니다.",
        fix: "API JSON 직렬화 시 64비트 ID 필드는 문자열(`string`)로 변환해 전달합니다.",
      },
      {
        trap: "URL 단축기 DB 저장 시 부하를 줄이겠다고 `short_code` 없이 무작위 조회 후 `301`과 클릭 통계를 동시에 요구한다",
        reason:
          "301 응답을 받은 브라우저는 다음 방문부터 서버에 아예 요청을 보내지 않고 바로 목적지로 이동하므로 클릭 수 집계가 누락됩니다.",
        fix: "클릭 분석 요건이 있으면 반드시 `302` 또는 `307`을 사용하고 캐시 계층에서 리다이렉트 응답 속도만 보완합니다.",
      },
    ],
    officialDocs: [
      {
        label: "Twitter Snowflake Architecture Archive",
        url: "https://github.com/twitter-archive/snowflake/tree/snowflake-2010",
      },
      {
        label: "IETF RFC 9562 - UUIDv7 Time-Ordered Specification",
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
    code: "CS-20",
    title: "분산 API Rate Limiter와 API Gateway 설계",
    subtitle:
      "Token Bucket vs Sliding Window 알고리즘 비교, Redis Lua 스크립트 원자성, Fail-Open 생존 전략",
    updatedAt: "2026-12-28",
    estimatedMinutes: 22,
    keyTerms: [
      {
        term: "Token Bucket",
        shortDef:
          "일정 속도로 토큰이 채워지는 버킷에서 요청마다 토큰을 꺼내 쓰며, 버킷 크기만큼의 순간 트래픽 버스트를 허용하는 알고리즘",
      },
      {
        term: "Sliding Window Counter",
        shortDef:
          "이전 윈도우와 현재 윈도우 비율을 가중 합산해 고정 윈도우 경계 스파이크(2배 통과)를 `O(1)` 메모리로 완화하는 기법",
      },
      {
        term: "Redis Lua Atomicity",
        shortDef:
          "토큰 잔량 계산(`GET`)과 차감(`SET`) 사이 레이스 컨디션을 막기 위해 게이트웨이 여러 대가 호출하는 제한 로직을 단일 Lua 스크립트로 실행",
      },
      {
        term: "Fail-Open vs Fail-Closed",
        shortDef:
          "Rate Limiter용 Redis 장애 시 일반 트래픽 가용성을 지킬지(`Fail-Open + 로컬 폴백`), 보안·과금 보호를 위해 차단할지(`Fail-Closed`) 고르는 정책",
      },
    ],
    storyBridge: {
      fromPrev:
        "`CS-19`에서 단축 URL과 ID 발급기를 설계해 공개 API 표면을 열었습니다. 이제 수많은 게이트웨이 인스턴스 앞단에서 악성 봇과 과도한 API 호출을 정확하게 잘라내면서도, 정작 제한기(Redis)가 죽었을 때 전체 서비스까지 멈추지 않게 만드는 **분산 Rate Limiter와 API Gateway**를 설계합니다.",
      toNext:
        "게이트웨이에서 안전하게 통과한 정상 사용자 요청들은 이제 검색창 자동완성과 실시간 랭킹 집계를 두드립니다. 다음 `CS-21`에서는 100ms 안에 자동완성을 내주는 **Trie + Top-K 캐시**와 **Redis ZSet 샤딩 리더보드**를 설계합니다.",
    },
    coreAxiom:
      "분산 Rate Limiter는 알고리즘 정밀도보다 Redis 원자성(Lua)과 네트워크 왕복 최소화, 그리고 Limiter 장애 시 Fail-Open 생존 전략이 설계의 성패를 가른다.",
    metaphor:
      "Token Bucket은 **매초 물이 1컵씩 차오르는 물통(최대 10컵)**이어서 평소엔 아껴뒀다가 갑자기 손님 10명이 몰려도 한 번에 대접(Burst 허용)할 수 있습니다. 반면 Sliding Window는 **방금 지나간 1분 동안 몇 명이 들어왔는지 창문을 계속 밀며 세는 카운터**입니다.",
    sections: [
      {
        id: "token-bucket-vs-sliding-window",
        title: "Rate Limiting 알고리즘: Token Bucket vs Sliding Window",
        takeaway:
          "API 버스트 흡수는 `Token Bucket`, 엄격한 윈도우별 공정성과 낮은 메모리가 중요하면 `Sliding Window Counter`를 선택합니다.",
        steps: [
          "**Fixed Window Counter의 경계 허점**: 분당 100회 제한일 때 `00:59`에 100회, `01:00`에 100회를 쏘면 2초 동안 200회가 통과하는 경계 스파이크가 생깁니다.",
          "**Token Bucket**: 버킷 용량(`capacity`)과 충전 속도(`refill_rate`)를 둡니다. 요청 시 `(현재시각 - 마지막충전시각) * refill_rate`만큼 토큰을 보충(최대 capacity)한 뒤 1개 이상이면 차감하고 통과시킵니다. 구현이 O(1) 메모리(`tokens`, `last_ts` 2필드)로 가볍고 정상적인 순간 버스트를 자연스럽게 허용합니다.",
          "**Sliding Window Log vs Counter**: Log 방식은 요청마다 타임스탬프를 Redis ZSet에 저장해 100% 정확하지만 메모리가 큽니다. **Sliding Window Counter**는 `직전 윈도우 카운트 × 겹치는 비율 + 현재 윈도우 카운트`로 가중 평균해 단 2개 카운터(`O(1)`)만으로 경계 스파이크를 99.9% 이상 막습니다.",
          "**표준 응답 헤더**: 차단(`429 Too Many Requests`) 시에도 정상/거절 응답에 `X-RateLimit-Remaining`, `X-RateLimit-Reset`, `Retry-After`를 실어 클라이언트가 백오프하게 유도합니다.",
        ],
        comparison: {
          title: "Rate Limiting 핵심 알고리즘 비교",
          headers: ["알고리즘", "메모리 / 정확도", "트래픽 특성 및 추천 용도"],
          rows: [
            [
              "`Token Bucket`",
              "키당 2개 숫자(`O(1)`), 버스트 허용",
              "일반 REST API Gateway 표준 (Amazon API Gateway, Stripe 채택)",
            ],
            [
              "`Leaky Bucket`",
              "고정 큐 + 일정 속도 방출(`O(1)`)",
              "하위 DB/PG 보호를 위해 트래픽을 일정 간격으로 평탄화(Smoothing)할 때",
            ],
            [
              "`Sliding Window Counter`",
              "키당 2개 카운터(`O(1)`), 경계 오차 극소",
              "테넌트별 시간당/분당 정액 요금제 쿼터 엄격 통제 (Cloudflare 방식)",
            ],
          ],
        },
        realWorldBridge:
          "초당 수만 요청을 처리하는 API Gateway에서는 `Token Bucket`과 `Sliding Window Counter` 모두 Redis에 키당 정수 2개만 저장하므로 메모리 효율이 뛰어납니다.",
      },
      {
        id: "distributed-lua-and-fail-open",
        title: "분산 환경 Redis Lua 원자성과 Fail-Open 생존 전략",
        takeaway:
          "여러 게이트웨이 노드가 Redis를 공유할 때 발생하는 Race Condition은 `Lua` 스크립트로 묶고, Redis 장애 시에는 `Fail-Open + 로컬 폴백`으로 서비스 전체 중단을 막습니다.",
        steps: [
          "**Race Condition 차단 (Redis Lua)**: 게이트웨이 10대가 각자 `GET tokens` → 애플리케이션 계산 → `SET tokens`를 수행하면 동시 요청이 한도를 뚫고 나갑니다. Redis 싱글 스레드에서 실행되는 **Lua 스크립트**로 시간 보충·판정·차감을 단일 원자 명령(`EVALSHA`)으로 실행합니다.",
          "**네트워크 오버헤드 최소화**: 매 요청마다 Redis를 동기 왕복(0.5~1ms)하는 비용을 줄이려면 **Local Batch Sync**(게이트웨이 로컬 메모리에서 10~50 토큰씩 선할당받아 처리하고 주기적으로 Redis와 동기화)나 Redis Cluster 키 해싱(`{user_id}`)을 씁니다.",
          "**Fail-Open vs Fail-Closed**: Rate Limiter용 Redis 클러스터가 타임아웃되거나 다운됐을 때 모든 API 요청을 거부(`Fail-Closed`)하면 Rate Limiter 장애가 전체 서비스 장애로 번집니다. 일반 API 게이트웨이는 **Fail-Open**으로 요청을 통과시키되, 무방비 쇄도를 막기 위해 게이트웨이 프로세스 내부 **로컬 인메모리 Token Bucket**으로 안전 상한을 잠시 걸어 둡니다.",
        ],
        contrast: {
          problemTitle: "Limiter Redis 장애 시 무조건 차단(Fail-Closed)",
          problemDetail:
            "보조 보호 장치인 Rate Limiter Redis가 30초 재시작되는 동안 정상 결제·조회 트래픽 100%가 500/429로 막혀 전사 장애가 납니다.",
          solutionTitle: "Fail-Open + 인메모리 로컬 폴백",
          solutionDetail:
            "Redis 연결 Circuit Breaker가 열리면 즉시 `Fail-Open`으로 전환하되, 각 게이트웨이 노드의 로컬 힙 리미터가 노드당 비상 상한(예: 1,000 RPS)만 지켜 DB를 보호합니다.",
        },
        realWorldBridge:
          "로그인 브루트포스 방어나 무료 AI 추론 과금 차단처럼 보안·비용 직결 엔드포인트만 예외적으로 `Fail-Closed` 또는 엄격한 로컬 제한으로 분리합니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  C["Client Requests"] --> GW["API Gateway Cluster (Envoy / Kong)"]
  GW -->|1. EVALSHA Token Bucket| LUA["Redis Cluster (Lua Atomic)"]
  LUA -->|Allowed + X-RateLimit-*| SVC["Backend Services"]
  LUA -->|Exceeded| R429["429 Too Many Requests + Retry-After"]
  GW -.->|Redis Timeout -> Circuit Open| FALL["Fail-Open + Local In-Memory Limiter"]`,
    diagramCaption:
      "API Gateway 클러스터의 Redis Lua 원자적 처리량 제한과 Redis 장애 시 Fail-Open 로컬 폴백 구조",
    decisionMatrix: [
      {
        scenario: "일반 B2C API 게이트웨이(로그인·조회·주문) 앞단 트래픽 제어",
        choice: "`Token Bucket` (Redis Lua) + 장애 시 `Fail-Open` + 로컬 비상 제한",
        why: "정상 유저의 순간 연속 클릭(버스트)은 수용하면서 봇 폭주를 막고, Redis 장애가 전사 장애로 번지지 않게 합니다.",
        pitfall: "로컬 비상 제한 없이 완전 무방비 Fail-Open만 두면 Redis 장애와 DDoS가 겹칠 때 오리진 DB가 같이 죽을 수 있습니다.",
      },
      {
        scenario: "분당 1,000콜 제한 B2B API 요금제(경계 2초간 2,000콜 허용 불가)",
        choice: "`Sliding Window Counter` (가중 합산) + `X-RateLimit-*` 헤더",
        why: "키당 카운터 2개(`O(1)` 메모리)만으로 고정 윈도우 경계 스파이크를 억제하고 정밀한 과금 한도를 지킵니다.",
        pitfall: "분산 노드 간 시스템 시계 오차가 크면 윈도우 경계가 엇갈릴 수 있으므로 Redis `TIME` 명령을 기준으로 윈도우 키를 계산합니다.",
      },
      {
        scenario: "게이트웨이-Redis 간 매 요청 동기 RTT(1ms)조차 아껴야 하는 초저지연 환경",
        choice: "게이트웨이 로컬 배치 토큰 할당(주기적 비동기 Redis Sync)",
        why: "100개 요청 중 1번만 Redis와 통신하므로 레이턴시 오버헤드를 0.01ms 수준으로 낮춥니다.",
        pitfall: "동기화 주기 동안 게이트웨이 대수만큼 허용 오차가 생기므로 소량 한도(예: 분당 5회 로그인)에는 적합하지 않습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-ratelimit-lua-vs-multi",
        question:
          "분산 Rate Limiter에서 Redis의 `MULTI/EXEC` 트랜잭션 대신 **Lua 스크립트**를 주로 사용하는 이유는 무엇인가요?",
        intent:
          "조건부 읽기-계산-쓰기(Read-Modify-Write)에서 `MULTI/EXEC`의 한계와 Lua의 서버 측 원자 실행 이점을 아는지 검증합니다.",
        modelAnswer:
          "`Token Bucket`이나 `Sliding Window`는 현재 카운트나 타임스탬프를 읽어 조건을 계산한 뒤 그 결과에 따라 차감 여부를 결정해야 합니다. Redis `MULTI/EXEC`는 명령을 큐에 모아 일괄 실행할 뿐, 중간에 읽은 값으로 `if` 분기를 태우려면 `WATCH` 낙관적 락과 클라이언트 재시도 루프가 필요해 경합이 심할 때 네트워크 왕복이 폭증합니다. 반면 **Lua 스크립트**는 Redis 서버 내부에서 조건 판정과 갱신을 단 1번의 네트워크 왕복으로 끊김 없이 원자 실행합니다.",
        followUp:
          "Redis 클러스터 환경에서 하나의 Lua 스크립트가 여러 키(예: 현재 윈도우 키와 이전 윈도우 키)를 동시에 접근할 때 주의할 점은 무엇인가요?",
      },
      {
        id: "qa-ratelimit-fail-open",
        question:
          "Rate Limiter용 Redis 클러스터가 네트워크 장애로 응답하지 않을 때 `Fail-Open`과 `Fail-Closed` 중 무엇을 선택해야 하나요?",
        intent:
          "비즈니스 가용성과 보안/비용 리스크 간의 트레이드오프를 구분해 정책을 차등 적용할 수 있는지 봅니다.",
        modelAnswer:
          "대부분의 서비스 트래픽은 **Fail-Open**이 원칙입니다. 트래픽 초과를 막으려 둔 부가 보호 계층(Rate Limiter)의 장애 때문에 정상 결제·조회 요청 100%를 거부하면 더 큰 서비스 마비가 발생하기 때문입니다. 대신 Redis 타임아웃 시 각 API Gateway 인스턴스 내부의 가벼운 로컬 인메모리 리미터로 폴백해 최소한의 방어선을 유지합니다. 반대로 고비용 LLM API 과금 보호나 로그인 비밀번호 대입 방어처럼 무제한 통과 시 금전·보안 피해가 치명적인 경로만 `Fail-Closed`로 분리합니다.",
        followUp:
          "Redis 장애를 감지할 때 매 요청마다 1초씩 타임아웃을 기다리지 않고 즉시 Fail-Open으로 넘기려면 어떤 장치를 같이 붙여야 하나요?",
      },
    ],
    examTraps: [
      {
        trap: "Redis 클러스터에서 Sliding Window의 `prev_key`와 `curr_key`를 Hash Tag 없이 Lua 스크립트에 넘긴다",
        reason:
          "두 키가 서로 다른 해시 슬롯(다른 샤드 노드)에 배치되면 Redis Cluster가 `CROSSSLOT Keys in request don't hash to the same slot` 에러를 뱉으며 Lua 실행을 거부합니다.",
        fix: "키 이름에 `{user_id}` 같은 Hash Tag를 감싸(`rl:{user:42}:170000`) 동일 슬롯에 고정하거나 단일 Hash 키 안에 두 필드를 함께 저장합니다.",
      },
      {
        trap: "Rate Limiter 규칙 키를 클라이언트 IP로만 잡는다",
        reason:
          "모바일 통신사(CGNAT)나 회사 사내망에서는 수천 명의 정상 사용자가 하나의 공인 IP를 공유하므로 IP 기준 차단 시 무고한 사용자 전체가 같이 막힙니다.",
        fix: "인증된 트래픽은 `user_id` 또는 `api_key`를 우선 키로 쓰고, 비인증 엔드포인트에만 IP + User-Agent 조합과 완화된 한도를 적용합니다.",
      },
    ],
    officialDocs: [
      {
        label: "Redis Glossary - Rate Limiting Patterns",
        url: "https://redis.io/glossary/rate-limiting/",
      },
      {
        label: "Cloudflare Blog - Counting Things (Sliding Window)",
        url: "https://blog.cloudflare.com/counting-things-a-lot-of-different-things/",
      },
      {
        label: "Envoy Proxy - Global Rate Limiting Architecture",
        url: "https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/other_features/global_rate_limiting",
      },
    ],
  },
  {
    slug: "sd-case-search-autocomplete-ranking",
    stageId: "stage5-system-design",
    code: "CS-21",
    title: "검색 자동완성(Trie)과 실시간 랭킹 · 리더보드 설계",
    subtitle:
      "Trie + 노드별 Top-K 캐시(배치 갱신 vs 실시간 스트리밍), Redis ZSet SkipList 내부 구조와 점수 범위 샤딩",
    updatedAt: "2026-12-28",
    estimatedMinutes: 24,
    keyTerms: [
      {
        term: "Trie + Top-K Cache",
        shortDef:
          "접두어(Prefix) 트리 각 노드에 하위 인기 검색어 상위 K개를 미리 캐싱해 `O(L)` 시간만으로 자동완성 목록을 10ms 내에 반환",
      },
      {
        term: "Redis ZSet (SkipList + Hash)",
        shortDef:
          "해시 테이블(`O(1)` 유저 점수 조회)과 다층 연결 리스트 SkipList(`O(log N)` 순위 정렬·범위 조회)를 결합한 리더보드 자료구조",
      },
      {
        term: "Score-Range Sharding",
        shortDef:
          "유저 수백만 명 이상일 때 점수 구간(`0~1k`, `1k~5k`)별로 ZSet을 쪼개 단일 Redis 샤드 핫스팟과 `O(log N)` 지연을 분산",
      },
      {
        term: "Offline Batch vs Streaming Trie",
        shortDef:
          "전체 검색 로그를 주기적 배치로 재구축해 무중단 스왑(안정성) vs Kafka 윈도우로 실시간 급상승 반영(신선도) 간의 선택",
      },
    ],
    storyBridge: {
      fromPrev:
        "`CS-20`의 API Gateway를 통과한 사용자가 검색창에 한 글자씩 입력하거나 실시간 인기 순위(리더보드) 페이지를 엽니다. 매 키입력마다 `LIKE 'abc%'`로 DB를 치면 수만 QPS에 DB가 바로 녹아버립니다. 이번 `CS-21`에서는 **Trie + Top-K 캐싱**과 **Redis ZSet 샤딩 리더보드**로 50ms 이하 응답을 만듭니다.",
      toNext:
        "텍스트·랭킹 인덱스 설계까지 끝났습니다. 마지막 `CS-22`에서는 수 GB짜리 동영상·파일을 API 서버를 거치지 않고 올리고(**Presigned URL 멀티파트**), **Kafka+DAG 병렬 인코딩**과 **HLS + CDN Edge**로 스트리밍한 뒤 Stage 5 전체 6대 아키텍처 비교 매트릭스로 대미를 장식합니다.",
    },
    coreAxiom:
      "자동완성은 매번 트리 전체를 순회하지 말고 노드별 Top-K를 미리 계산해 두며, 리더보드는 단일 ZSet 한계를 넘으면 점수 범위로 샤딩한다.",
    metaphor:
      "Top-K Trie는 **백과사전 각 글자 탭마다 '이 글자로 시작하는 가장 인기 있는 5개 단어' 포스트잇을 미리 붙여둔 책**입니다. 책을 넘길 때마다 뒤 페이지를 다 세어보지 않아도 첫 장만 보고 바로 5개를 읽어줍니다.",
    sections: [
      {
        id: "autocomplete-trie-topk-batch-vs-realtime",
        title: "검색 자동완성: Trie + Top-K 캐시와 배치 vs 실시간 갱신",
        takeaway:
          "매 타이핑마다 서브트리를 DFS 순회하면 느리므로 각 접두어 노드에 `Top-K(10개)`를 미리 캐싱해 `O(L)` 조회로 끝내고, 갱신 주기는 Freshness 요건에 따라 배치와 스트리밍을 선택합니다.",
        steps: [
          "**왜 DB `LIKE 'prefix%'`는 안 되는가**: 사용자가 `i → ip → iph → ipho` 4글자를 칠 때마다 4번의 요청이 발생하므로 평균 검색 QPS보다 수배 높은 트래픽이 몰립니다. 여기에 인기순 정렬(`ORDER BY freq DESC`)까지 결합하면 DB 인덱스가 감당할 수 없습니다.",
          "**Trie + 노드별 Top-K 캐싱**: Trie의 각 접두어 노드(예: `ap`, `app`)에 해당 서브트리에서 가장 빈도가 높은 상위 K개(예: 10개) 검색어 리스트를 미리 저장합니다. 조회 시 입력 문자열 길이 `L`(보통 1~20자)만큼만 내려가면 즉시 Top-K를 꺼내므로 **조회 복잡도가 `O(L)`(수 ms)**로 고정됩니다.",
          "**메모리 압축과 스토리지**: `Prefix -> Top 10 List`를 평탄화된 Key-Value(Redis/In-Memory)로 두거나 Compressed Trie(Radix Tree)로 압축하면 메모리 사용량을 대폭 줄이고, 비속어·금칙어 필터도 오프라인 빌드 단계에서 사전 제거합니다.",
          "**배치 갱신 vs 실시간 스트리밍**: 검색어 인기도는 분·초 단위로 바뀔 필요가 없는 경우가 많아 **오프라인 배치(1시간/일 단위 MapReduce/Spark 집계 → 새 Trie 스냅샷 빌드 → 무중단 스왑)**가 안정적입니다. 반면 뉴스·이벤트 실시간 급상승어 반영이 필수면 Kafka + Flink 슬라이딩 윈도우로 핫 접두어만 증분 갱신합니다.",
        ],
        comparison: {
          title: "자동완성 인덱스 갱신 방식: 배치 빌드 vs 실시간 스트리밍",
          headers: ["비교 항목", "주기적 배치 갱신 (Snapshot Swap)", "실시간 스트리밍 갱신 (Kafka + Flink)"],
          rows: [
            [
              "Freshness (신선도)",
              "수십 분 ~ 하루 지연 (일반 상품/문서 검색에 충분)",
              "수 초 ~ 수 분 내 신규 트렌드·이슈 검색어 반영",
            ],
            [
              "읽기 경로 안정성",
              "읽기 전용 스냅샷 교체 방식이라 락 경합 0, 극강의 안정성",
              "읽기/쓰기 동시 경합 또는 캐시 무효화 비용 발생",
            ],
            [
              "금칙어·품질 검수",
              "배포 전 자동 필터링 및 스냅샷 롤백이 매우 쉬움",
              "어뷰징 검색어(봇 도배) 실시간 차단 방어 로직 필수",
            ],
          ],
        },
        realWorldBridge:
          "클라이언트 측에서도 입력마다 매번 API를 쏘지 않고 `Debounce(150~200ms)`와 브라우저 로컬 캐시(`Cache-Control` / SessionStorage)를 붙여 실제 서버 QPS를 50% 이상 줄입니다.",
      },
      {
        id: "leaderboard-zset-skiplist-sharding",
        title: "실시간 리더보드: Redis ZSet SkipList와 점수 범위 샤딩",
        takeaway:
          "수백만 유저 랭킹은 Hash + SkipList 기반의 Redis `ZSet`이 `O(log N)`으로 풀며, 수천만 명 규모를 넘으면 점수 구간별로 ZSet을 샤딩합니다.",
        steps: [
          "**ZSet 내부 구조 (Hash + SkipList)**: Redis Sorted Set은 유저별 점수를 찾는 **해시 테이블(`O(1)`)**과 점수순 정렬을 유지하는 **다층 연결 리스트 SkipList(`O(log N)`)**를 함께 유지합니다. 덕분에 `ZINCRBY`(점수 갱신), `ZREVRANK`(내 순위), `ZREVRANGE`(Top 100)가 모두 밀리초 이하로 동작합니다.",
          "**동점자(Tie-Breaking) 처리**: 점수가 같을 때 먼저 달성한 유저가 높은 순위를 가져야 한다면 `score + (MAX_TS - timestamp) * 10^-10`처럼 소수점 하위에 역산 타임스탬프를 인코딩하거나(단, IEEE 754 `53-bit` 정밀도 한계 주의) 고정밀 64비트 정수 비트 패킹을 씁니다.",
          "**고정 해시 샤딩의 한계**: `hash(userId) % N`으로 ZSet을 여러 샤드로 나누면 Top 100 조회 시 모든 샤드에서 100명씩 꺼내 애플리케이션에서 재병합(Scatter-Gather)해야 하고, 특정 유저의 전체 순위를 구하려면 모든 샤드에 자기보다 점수 높은 인원 수를 다 물어봐야 합니다.",
          "**점수 범위 샤딩(Score-Range Sharding)**: 점수 분포를 보고 구간별 ZSet(`lb:0_1000`, `lb:1001_5000`, `lb:5000_plus`)으로 나눕니다. Top 100은 최상위 구간 ZSet 하나만 읽고, 내 전체 순위는 내 구간 위쪽 ZSet들의 `ZCARD`(O(1) 크기)만 더한 뒤 내 구간 `ZREVRANK`를 합산해 계산합니다.",
        ],
        contrast: {
          problemTitle: "RDB `ORDER BY score DESC` + `hash(userId)` 샤딩",
          problemDetail:
            "수백만 건 RDB에서 매번 순위를 세면 Full Index Scan이 터지고, 유저 ID 해시로 ZSet을 쪼개면 내 순위 계산마다 전 샤드를 Scatter-Gather 해야 합니다.",
          solutionTitle: "Redis ZSet + 점수 범위 샤딩",
          solutionDetail:
            "수백만까지는 단일 ZSet으로 해결하고, 그 이상은 점수 구간으로 샤딩해 Top-K는 최상위 샤드만, 내 순위는 상위 샤드 `ZCARD` 합산만으로 풉니다.",
        },
        realWorldBridge:
          "유저가 하위 점수대에 몰리는 Skew(쏠림)가 심하면 점수 구간 경계를 고정하지 않고 백분위 히스토그램 기반으로 동적 분할하며, Redis 장애 복구를 위해 RDB 랭킹 이력 테이블에서 재구축(Rebuild)할 수 있게 원천 점수를 영속 저장합니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  subgraph Autocomplete
    LOG["Search Logs (Kafka)"] --> AGG["Batch / Stream Aggregator"]
    AGG -->|Build Top-K Snapshots| TRIE["Trie + Top-K Store (Redis/Memory)"]
    U1["Typing User"] -->|Debounce + Prefix| TRIE
  end
  subgraph Leaderboard
    U2["Game/Activity Event"] -->|ZINCRBY| Z1["ZSet Shard (0..1000)"]
    U2 -->|Score > 1000| Z2["ZSet Shard (1001..5000)"]
    U3["Rank Query"] -->|Top 100 / ZCARD + ZREVRANK| Z2
  end`,
    diagramCaption:
      "Trie + Top-K 스냅샷 기반 검색 자동완성 파이프라인과 점수 범위 샤딩 기반 Redis ZSet 리더보드 구조",
    decisionMatrix: [
      {
        scenario: "일반 쇼핑몰·문서 서비스의 100ms 이하 검색 자동완성",
        choice: "입력 Debounce + `Trie/Prefix -> Top-K` 스냅샷 (시간/일 단위 배치 빌드 스왑)",
        why: "조회 복잡도를 `O(L)`로 고정하고 읽기 전용 스냅샷 교체로 쓰기 경합과 어뷰징 노출을 최소화합니다.",
        pitfall: "클라이언트 Debounce와 CDN/로컬 캐시 없이 키다운마다 서버를 치면 정상 트래픽의 5~10배 QPS가 쏟아집니다.",
      },
      {
        scenario: "유저 200만 명 규모의 게임 시즌 실시간 랭킹",
        choice: "단일 Redis `ZSet` + 원천 점수 RDB 비동기 영속화",
        why: "200만 건 정도는 단일 ZSet RAM 약 100~200MB 내외에서 `ZINCRBY`/`ZREVRANK`가 0.5ms 안에 처리됩니다.",
        pitfall: "Redis 메모리에만 점수를 두면 장애 시 시즌 전체 랭킹이 증발하므로 점수 변경 이벤트를 RDB/Kafka에 영속 기록해야 합니다.",
      },
      {
        scenario: "유저 5,000만 명 이상이 동시에 점수를 올리는 글로벌 이벤트 리더보드",
        choice: "`점수 범위 샤딩(Score-Range Sharding)`된 ZSet 클러스터",
        why: "Top-K 조회는 최상위 샤드 1곳만 읽고, 유저 순위는 상위 구간 `ZCARD`(O(1)) 합산으로 분산합니다.",
        pitfall: "초기 유저 대부분이 0~100점 구간에 몰리면 최하위 샤드 하나가 핫스팟이 되므로 0점대 유저는 구간을 더 잘게 쪼개거나 진입 시점부터 분할합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-autocomplete-trie-topk",
        question:
          "자동완성 Trie에서 매 요청마다 접두어 아래의 모든 자식 노드를 탐색하지 않고도 빠르게 Top-K를 내려주는 핵심 설계는 무엇인가요?",
        intent:
          "노드별 Top-K 사전 캐싱(Pre-computation)과 데이터 수집·빌드 파이프라인 분리를 이해하는지 봅니다.",
        modelAnswer:
          "조회 시점에 `a → ap → app` 노드 아래의 수십만 개 단어를 DFS로 순회해 정렬하면 100ms SLA를 지킬 수 없습니다. 따라서 오프라인 배치(또는 스트리밍 워커)가 로그 빈도를 집계해 **Trie의 모든 중간 노드 자체에 이미 정렬된 상위 K개(예: 10개) 검색어를 미리 캐싱**해 둡니다. 그러면 실제 API 요청에서는 입력 길이 `L`만큼만 트리를 내려가 해당 노드의 Top-K 리스트를 그대로 반환하므로 `O(L)` 시간에 응답이 끝납니다.",
        followUp:
          "검색창 자동완성에서 특정 악성 유저나 봇이 특정 단어를 1시간에 10만 번 검색해 자동완성 상단을 도배하는 어뷰징은 어떻게 막나요?",
      },
      {
        id: "qa-leaderboard-tie-and-sharding",
        question:
          "Redis ZSet 리더보드에서 동점자가 발생했을 때 '먼저 점수를 달성한 사람'을 상위 순위로 매기려면 점수를 어떻게 설계해야 하나요?",
        intent:
          "ZSet score(IEEE 754 double 53비트 유효숫자) 정밀도 제약을 인지하고 타임스탬프 복합 스코어를 안전하게 설계하는지 확인합니다.",
        modelAnswer:
          "단순히 `score`만 저장하면 ZSet은 동점일 때 `member` 문자열 사전순으로 정렬합니다. 먼저 달성한 사람을 올리려면 `score`의 정수부에 실제 점수를 두고, 소수부에 `(기준 미래 시각 - 달성 시각)`처럼 시간이 빠를수록 큰 값을 더해 줍니다. 단, Redis ZSet의 score는 `64-bit float(double)`이라 정밀하게 표현 가능한 정수가 **53비트(약 9×10^15)**까지입니다. 따라서 밀리초 전체 타임스탬프를 붙이면 정밀도가 깨지므로 기준 에포크 이후 초/밀리초 차이를 비트 예산 안에 맞춰 압축 인코딩해야 합니다.",
        followUp:
          "유저 수가 5,000만 명을 넘어 단일 Redis ZSet으로 감당이 안 될 때 `user_id` 해시 샤딩 대신 **점수 범위 샤딩**을 쓰는 이유는 무엇인가요?",
      },
    ],
    examTraps: [
      {
        trap: "Redis ZSet의 `score`에 아주 큰 점수와 13자리 밀리초 타임스탬프를 단순 소수점 덧셈으로 이어 붙인다",
        reason:
          "IEEE 754 double의 유효숫자는 약 15~17자리(53-bit)뿐이라 자릿수가 넘치면 하위 타임스탬프 비트가 반올림으로 사라져 동점자 정렬이 깨집니다.",
        fix: "에포크 차감으로 타임스탬프 자릿수를 줄이거나, `score` 정밀도 53비트 안에서 점수 비트와 역순 시간 비트를 명확히 할당해 검증합니다.",
      },
      {
        trap: "자동완성 Trie를 매 검색 요청마다 실시간으로 동기 업데이트한다",
        reason:
          "인기 검색어 1건이 바뀔 때마다 상위 조상 노드 10여 개의 Top-K 리스트를 락을 걸고 재정렬해야 해 쓰기 경합이 폭증합니다.",
        fix: "검색 로그는 Kafka에 적재만 하고, Trie/Top-K 갱신은 주기적 배치 스왑이나 마이크로 배치(예: 1~5분) 워커로 읽기 경로와 완전히 분리합니다.",
      },
    ],
    officialDocs: [
      {
        label: "Redis Sorted Sets (ZSet) & SkipList Internals",
        url: "https://redis.io/docs/latest/develop/data-types/sorted-sets/",
      },
      {
        label: "Elasticsearch Completion Suggester (FST / Prefix)",
        url: "https://www.elastic.co/guide/en/elasticsearch/reference/current/search-suggesters.html",
      },
    ],
  },
  {
    slug: "sd-case-distributed-file-video-streaming",
    stageId: "stage5-system-design",
    code: "CS-22",
    title: "대용량 파일 업로드와 동영상 스트리밍(HLS · CDN) 설계",
    subtitle:
      "Presigned URL 멀티파트 직접 업로드, Kafka + DAG 병렬 트랜스코딩, HLS(.m3u8/.ts) + CDN Edge, 6대 아키텍처 비교 매트릭스",
    updatedAt: "2026-12-28",
    estimatedMinutes: 26,
    keyTerms: [
      {
        term: "Presigned URL Multipart Upload",
        shortDef:
          "API 서버를 데이터 경로에서 빼고 클라이언트가 짧은 서명 URL로 S3에 5~100MB 청크를 병렬 직접 업로드·부분 재시도하는 방식",
      },
      {
        term: "DAG Video Transcoding",
        shortDef:
          "원본 영상을 GOP 단위로 분할(Split)해 다수 워커가 1080p·720p·480p를 병렬 인코딩한 뒤 병합하는 비동기 Kafka 파이프라인",
      },
      {
        term: "HLS (.m3u8 + .ts/.m4s)",
        shortDef:
          "영상을 2~6초 세그먼트(`.ts`/`.m4s`)로 쪼개고 마스터·미디어 재생목록(`.m3u8`)을 제공해 네트워크 대역폭별 적응형 화질(ABR)을 구현",
      },
      {
        term: "Chunked Deduplication (Hash)",
        shortDef:
          "파일 블록 SHA-256 해시 비교로 변경된 청크만 델타 전송하고 동일 파일 중복 저장을 제거하는 스토리지 최적화",
      },
    ],
    storyBridge: {
      fromPrev:
        "`CS-21`까지 다룬 시스템들은 주로 수 KB 이내의 JSON과 텍스트를 주고받았습니다. 마지막 `CS-22`에서는 수 GB 동영상과 파일을 다룰 때 **API 서버 대역폭 병목을 없애는 Presigned URL 업로드, DAG 병렬 인코딩, HLS + CDN Edge 스트리밍**을 설계하고, Stage 5의 **6대 실전 아키텍처**를 한눈에 비교하며 전체 여정을 마무리합니다.",
      toNext:
        "축하합니다! `CS-01`(CPU 캐시·OS)부터 `CS-22`(대용량 미디어 스트리밍 & 6대 시스템 설계)까지 컴퓨터 구조·네트워크·DB·분산 패턴·실전 아키텍처를 모두 관통했습니다. 이제 각 주제의 `의사결정 매트릭스`와 `꼬리질문`을 반복 훈련하며 면접 화이트보드를 지배할 차례입니다.",
    },
    coreAxiom:
      "대용량 미디어 시스템의 제1원칙은 데이터 플레인(바이트 전송)에서 애플리케이션 서버를 완전히 치워 S3와 CDN이 직접 서빙하게 만드는 것이다.",
    metaphor:
      "Presigned URL은 **본사 창구 직원이 10톤 화물을 직접 나르지 않고, 고객에게 '물류창고 3번 도크 출입증(서명 URL)'만 발급해 창고로 직행하게 하는 방식**입니다. HLS 스트리밍은 **2시간 영화를 한 통으로 배달하지 않고 4초짜리 컵라면 1,800개로 나눠, 인터넷 속도에 맞춰 화질을 갈아 끼우는 배달 구조**입니다.",
    sections: [
      {
        id: "presigned-multipart-and-dag-encoding",
        title: "Presigned URL 멀티파트 업로드와 Kafka + DAG 병렬 트랜스코딩",
        takeaway:
          "바이트 스트림을 WAS가 중계하지 않고 Presigned URL로 S3에 청크 병렬 업로드한 뒤, 완료 이벤트로 Kafka + DAG 인코딩 파이프라인을 가동합니다.",
        steps: [
          "**왜 WAS 중계 업로드가 위험한가**: 2GB 영상 업로드 500건만 동시에 들어와도 WAS 네트워크 NIC(`10Gbps`)와 메모리 버퍼, 워커 스레드가 고갈되어 가벼운 로그인·조회 API까지 함께 죽습니다.",
          "**Presigned URL + Multipart Upload**: 클라이언트가 메타데이터 API에 업로드를 요청하면 서버는 DB에 `UPLOADING` 상태를 기록하고 5~100MB 단위 청크별 짧은 TTL(예: 15분)의 **S3 Presigned URL** 목록을 내려줍니다. 클라이언트는 병렬 업로드 후 실패한 청크만 재전송하고 마지막에 `CompleteMultipartUpload`를 호출합니다.",
          "**체크섬 검증과 델타 동기화**: 업로드 완료 후 청크 SHA-256 해시로 무결성과 중복 파일(Deduplication)을 검사하며, 클라우드 드라이브(Dropbox형)는 변경된 4MB 블록만 델타 업로드해 대역폭을 아낍니다.",
          "**Kafka + DAG 병렬 트랜스코딩**: S3 업로드 완료 이벤트가 Kafka로 발행되면 **DAG 파이프라인**이 원본 영상을 검사(Probe) → 썸네일 추출 & GOP 경계 기반 청크 분할(Split) → 다수 GPU/CPU 워커가 `1080p·720p·480p·360p` 병렬 인코딩(Encode) → 최종 병합(Merge) 순으로 처리해 수 시간 걸릴 인코딩을 수 분으로 단축합니다.",
        ],
        contrast: {
          problemTitle: "WAS 프록시 단일 업로드 + 단일 스레드 인코딩",
          problemDetail:
            "2GB 파일이 99%에서 끊기면 처음부터 재업로드해야 하고 WAS 스레드가 장시간 점유되며, 1시간짜리 영상을 워커 1대가 통째로 인코딩해 업로드 후 시청까지 한참 걸립니다.",
          solutionTitle: "Presigned Multipart + GOP 단위 DAG 병렬 인코딩",
          solutionDetail:
            "WAS는 1KB JSON 서명 URL만 발급하고, 실패한 10MB 청크만 재시도하며, Split-Encode-Merge DAG로 여러 해상도를 동시에 인코딩합니다.",
        },
        realWorldBridge:
          "초고속 업로드 직후 전체 1080p 인코딩이 끝나기 전에도 앞부분 `480p` 몇 개 세그먼트만 먼저 만들어 즉시 재생을 열어두면 체감 대기 시간을 크게 줄일 수 있습니다.",
      },
      {
        id: "hls-abr-cdn-and-six-architectures-matrix",
        title: "HLS (.m3u8/.ts) + CDN Edge와 Stage 5 6대 아키텍처 비교 매트릭스",
        takeaway:
          "영상을 `2~6초` 세그먼트로 쪼갠 HLS가 CDN 캐시와 적응형 화질(ABR)을 동시에 만족시키며, 실전 6대 시스템은 각각 핵심 병목의 위치가 다릅니다.",
        steps: [
          "**HLS (HTTP Live Streaming)와 ABR**: 트랜스코딩된 결과물은 `Master Playlist(.m3u8)` 아래 해상도별 `Media Playlist`와 2~6초 길이의 `.ts` / `.m4s`(CMAF) 세그먼트로 저장됩니다. 플레이어는 다음 세그먼트를 내려받을 때마다 현재 네트워크 속도를 측정해 화질을 자동으로 오르내립니다(ABR).",
          "**CDN Edge 캐싱과 보안(Signed Cookie)**: 모든 세그먼트가 정적 불변 파일이므로 CDN Edge가 95% 이상 캐시 히트시켜 오리진 S3 Egress 비용을 줄입니다. 유료 강의·DRM 영상은 **CDN Signed Cookie**로 재생목록과 수천 개 세그먼트 요청에 단일 서명 쿠키로 일괄 권한을 부여합니다.",
          "**Stage 5 6대 실전 아키텍처 핵심 관점 정리**: CS-17(단일 자원 쓰기 경합), CS-18(1:N 쓰기·소켓 팬아웃), CS-19(조율 없는 분산 ID·단사 변환), CS-20(원자적 게이트웨이 제어·생존성), CS-21(사전 계산 Top-K·점수 샤딩), CS-22(데이터 플레인 오프로딩·비동기 DAG)로 문제 유형별 해법이 뚜렷이 갈립니다.",
        ],
        comparison: {
          title: "Stage 5 6대 실전 아키텍처 핵심 비교 매트릭스",
          headers: ["시스템 케이스", "핵심 병목 (Bottleneck)", "필수 아키텍처 해법"],
          rows: [
            [
              "`CS-17` 선착순 티켓팅·결제",
              "단일 재고 Row Lock 폭주 및 이중 결제",
              "Redis 대기열 + Lua 원자 차감 + 원장 DB + Outbox/CDC",
            ],
            [
              "`CS-18` 뉴스 피드·실시간 채팅",
              "셀럽 1:N 쓰기 증폭 및 Stateful 소켓 라우팅",
              "Hybrid Fan-out(Push+Pull) + Redis 세션/Pub-Sub",
            ],
            [
              "`CS-19` URL 단축·ID 생성기",
              "중앙 시퀀스 락, 해시 충돌, 301 캐시 착시",
              "Snowflake(1+41+10+12) + Base62 + 요건별 301/302",
            ],
            [
              "`CS-20` Rate Limiter · Gateway",
              "분산 원자성 경합과 Limiter 장애 전파",
              "Token Bucket/Sliding Window + Redis Lua + Fail-Open",
            ],
            [
              "`CS-21` 자동완성·리더보드",
              "매 입력 서브트리 순회 및 대용량 순위 재정렬",
              "Trie + 노드 Top-K 스냅샷, ZSet SkipList + 점수 범위 샤딩",
            ],
            [
              "`CS-22` 대용량 업로드·HLS",
              "WAS 대역폭 포화 및 대용량 직렬 인코딩 지연",
              "Presigned Multipart + Kafka DAG 인코딩 + HLS/CDN Edge",
            ],
          ],
        },
        realWorldBridge:
          "실제 시스템 디자인 면접에서는 6대 패턴 중 어느 문제가 나오더라도 **'데이터 경로와 제어 경로 분리, 핫스팟 분산, 비동기 오프로딩, 장애 시 폴백'** 4가지 렌즈로 풀면 일관된 시니어 답안을 제시할 수 있습니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  U["Uploader"] -->|1. Request URLs| API["Media API (Control Plane)"]
  API -->|2. Presigned URLs| U
  U -->|3. Multipart Chunks Direct| S3R["S3 Raw Bucket (Data Plane)"]
  S3R -->|4. Upload Event| K["Kafka"]
  K --> DAG["DAG Workers (Split -> Encode -> Merge)"]
  DAG --> S3HLS["S3 HLS (.m3u8 + .ts/.m4s)"]
  S3HLS --> CDN["CDN Edge (Signed Cookie + ABR)"]
  CDN --> V["Viewer Player"]`,
    diagramCaption:
      "Control Plane(API)과 Data Plane(Presigned S3 · DAG 인코딩 · HLS CDN Edge)을 완전히 분리한 대용량 미디어 아키텍처",
    decisionMatrix: [
      {
        scenario: "1GB~10GB 동영상 및 문서 파일을 모바일 환경에서 안정적으로 업로드",
        choice: "S3 `Presigned URL` + `Multipart Upload` (5~20MB 청크 병렬/부분 재시도)",
        why: "WAS 대역폭 점유를 0으로 줄이고 불안정한 모바일 네트워크에서도 실패한 청크만 재전송할 수 있습니다.",
        pitfall: "클라이언트가 S3 업로드만 끝내고 API 서버에 '완료 콜백'을 못 보내고 앱을 종료하면 고아(Orphan) 멀티파트 조각이 S3 비용을 먹으므로 Lifecycle Abort 규칙(예: 1일 후 자동 삭제)을 겁니다.",
      },
      {
        scenario: "유료 VOD 강좌/영화 스트리밍 접근 제어(무단 URL 공유 차단)",
        choice: "CDN `Signed Cookie` + 짧은 만료 시간 + HLS AES-128 / DRM",
        why: "`.m3u8`과 수천 개의 `.ts` 세그먼트 요청마다 매번 URL에 서명 파라미터를 붙이지 않고 단일 쿠키로 인증하고 CDN 캐시 히트율을 유지합니다.",
        pitfall: "서명 URL(Signed URL)의 Query String까지 CDN 캐시 키에 포함시키면 유저마다 캐시 미스가 나므로 쿠키 인증과 캐시 키 정규화를 분리해야 합니다.",
      },
      {
        scenario: "대형 파일 1시간짜리 원본의 빠른 인코딩 완료 요구",
        choice: "Kafka + `DAG` 기반 GOP 분할 병렬 인코딩(Map-Reduce 스타일)",
        why: "워커 1대로 40분 걸릴 인코딩을 키프레임(GOP) 단위로 20조각 내어 20대 워커가 2~3분 만에 끝냅니다.",
        pitfall: "GOP 경계를 무시하고 임의 바이트 단위로 쪼개면 세그먼트 연결 부위에서 화면 깨짐과 오디오 싱크 밀림이 발생합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-presigned-security-and-orphan",
        question:
          "Presigned URL로 클라이언트가 S3에 직접 업로드하게 하면 서버가 파일 크기·타입 검증을 못 하고 고아(Orphan) 파일이 남지 않나요?",
        intent:
          "Presigned URL의 보안 제약(`Content-Length`, `Content-Type` 조건)과 완료 후 검증, Lifecycle 정리 정책을 아는지 확인합니다.",
        modelAnswer:
          "Presigned URL을 발급할 때 정책(Policy) 조건에 허용 MIME 타입과 최대 `content-length-range`를 명시해 S3 게이트웨이 자체가 조건 밖 업로드를 `403`으로 거절하게 만듭니다. 그래도 확장자 위조(Magic Byte 불일치)는 가능하므로 S3 업로드 완료 이벤트(`ObjectCreated`)를 받은 비동기 검증 워커가 파일 헤더와 악성코드 스캔을 통과한 뒤에만 `READY` 상태로 공개 전환합니다. 미완료 멀티파트 조각은 S3 Lifecycle Rule(`AbortIncompleteMultipartUpload: 1 day`)로 자동 정리합니다.",
        followUp:
          "만약 업로드한 파일이 악성 파일이거나 포맷 검증에 실패했을 때 사용자와 스토리지는 어떻게 처리하나요?",
      },
      {
        id: "qa-hls-abr-vs-mp4",
        question:
          "동영상을 단일 `.mp4` 파일로 CDN에 올리는 대신 `.m3u8`과 수많은 `.ts`/`.m4s` 세그먼트로 쪼개는 **HLS** 방식의 장점은 무엇인가요?",
        intent:
          "적응형 비트레이트(ABR), CDN 부분 캐시 효율, 탐색(Seek) 및 초기 재생 속도 개선 원리를 설명하는지 봅니다.",
        modelAnswer:
          "단일 2GB MP4 파일은 사용자가 지하철에서 네트워크가 느려졌을 때 중간에 화질을 낮출 수 없고, 1분만 보고 나가도 앞뒤 불필요한 대역폭을 낭비하며 CDN 엣지 캐시 효율도 떨어집니다. HLS는 영상을 2~6초 세그먼트로 잘라두므로 플레이어가 매 세그먼트마다 대역폭을 측정해 `1080p ↔ 480p`를 끊김 없이 전환(ABR)할 수 있습니다. 또한 시청 빈도가 높은 앞부분 세그먼트만 CDN 엣지에 따뜻하게 캐싱되고, 40분 지점으로 점프(Seek)해도 해당 세그먼트 URL만 즉시 받아 재생을 시작합니다.",
        followUp:
          "라이브 방송처럼 초저지연(2~3초 이내)이 필요할 때 기존 6초 세그먼트 HLS의 지연을 어떻게 줄이나요?",
      },
    ],
    examTraps: [
      {
        trap: "Signed URL의 `Signature` 쿼리 파라미터를 포함한 전체 URL을 CDN 캐시 키로 사용한다",
        reason:
          "사용자 A와 사용자 B가 같은 동영상 세그먼트를 요청해도 서명 파라미터 문자열이 달라 CDN 엣지 캐시 히트율이 0%가 되며 오리진 S3 Egress 비용이 폭증합니다.",
        fix: "CDN 설정에서 캐시 키 계산 시 인증용 서명 쿼리/쿠키 파라미터를 제외하고 리소스 경로만으로 캐싱합니다.",
      },
      {
        trap: "S3 Presigned Multipart Upload에서 미완료/중단된 업로드 청크의 정리 정책을 두지 않는다",
        reason:
          "사용자가 업로드 도중 브라우저를 닫으면 숨겨진 멀티파트 임시 조각들이 버킷에 영구 남아 매달 막대한 스토리지 요금을 발생시킵니다.",
        fix: "버킷에 `AbortIncompleteMultipartUpload` Lifecycle 규칙(예: 24시간)을 기본 활성화합니다.",
      },
    ],
    officialDocs: [
      {
        label: "AWS S3 Multipart Upload Overview & Presigned URLs",
        url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html",
      },
      {
        label: "Apple HTTP Live Streaming (HLS) Specification",
        url: "https://developer.apple.com/documentation/http-live-streaming",
      },
      {
        label: "AWS CloudFront Signed Cookies for Private Streaming",
        url: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-signed-cookies.html",
      },
    ],
  },
];
