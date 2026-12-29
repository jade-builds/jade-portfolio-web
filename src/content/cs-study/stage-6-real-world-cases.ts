import type { CsStudyArticle } from "./types";

export const stage6RealWorldCasesStudy: CsStudyArticle = {
  slug: "stage-6-real-world-cases",
  episodeNumber: "06 / 06",
  stageLabel: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
  title: "글로벌·실무 아키텍처 케이스 스터디: 12대 실전 설계와 표현법",
  subtitle:
    "AWS·Slack·Shopify·Netflix 글로벌 사례부터 선착순 예매, 실시간 게임 랭킹, API Gateway, 결제 상태 전이, Kafka DLQ, RAG 파이프라인까지 — 실전 설계를 어떻게 구조화하고 그림으로 전달하는가.",
  readingMinutes: 20,
  hook: "Stage 0~5에서 OS, 네트워크, DB, 분산 회복성, 시스템 설계 프레임을 익혔다면, 마지막 Stage 6에서는 실제 기업과 대규모 서비스가 그 원리를 어떻게 조합해 문제를 풀었는지, 그리고 그 설계를 팀과 면접관에게 한눈에 읽히는 다이어그램으로 어떻게 표현하는지 12개의 실전 케이스로 정리합니다.",
  learningGoals: [
    "AWS·Slack·Shopify·Netflix 사례에서 시퀀스 다이어그램, 변화 과정(Before→After), 논리/물리 뷰 분리 표현법을 적용할 수 있다.",
    "선착순 예매·실시간 랭킹·API Gateway·통합 운영 플랫폼처럼 복잡한 시스템을 계층·그룹·확대 뷰로 쪼개어 설계할 수 있다.",
    "결제 `UNKNOWN` 상태 전이, Kafka Retry/DLQ 분기, RAG 색인/검색 파이프라인의 정합성과 장애 복구 경로를 설명할 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/cs-slides/stage-6/hero.jpg",
    alt: "글로벌·실무 아키텍처 케이스 스터디 12선 마스터 블루프린트",
    caption:
      "STAGE 6 · 글로벌·실무 아키텍처 케이스 스터디 12선 블루프린트 (인프런 · 코딩하는기술사)",
  },
  heroDiagramSteps: [
    "글로벌 아키텍처 4선 (AWS·Slack·Shopify·Netflix)",
    "고동시성 실전 (기차표 예매·게임 랭킹)",
    "플랫폼 & 정합성 (API GW·운영 플랫폼·결제 상태 머신)",
    "장애 복구 & AI (Kafka Retry/DLQ·RAG 파이프라인)",
  ],
  sourceAttribution: {
    courseTitle: "나는 아키텍처 다이어그램을 이렇게 그린다!",
    instructorName: "코딩하는기술사",
    courseUrl:
      "https://www.inflearn.com/course/how-i-draw-architect/dashboard?cid=345960",
  },
  chapters: [
    {
      id: "ch1-global-enterprises",
      number: "01",
      title: "글로벌 기업의 실제 아키텍처 — AWS · Slack · Shopify · Netflix",
      lead: "단순 박스 나열을 넘어, 시간 순서(Sequence), 대규모 메시지 흐름, 진화 과정(Evolution), Before/After 개선 효과를 각각 다른 시각적 문법으로 풀어낸 4대 글로벌 사례입니다.",
      blocks: [
        {
          type: "case-blueprint",
          lectureNumber: 17,
          badge: "AWS · Sequence",
          title: "17강. [AWS] API 버전 관리 아키텍처 — 시퀀스 다이어그램으로 설계 구체화",
          imagePath: "/images/cs-slides/stage-6/lecture-17.jpg",
          summary:
            "하위 호환을 깨뜨리지 않고 API 버전을 진화시키기 위해 요청 헤더/경로 기반 버전 라우팅, 스키마 변환 어댑터, 하위 버전 Deprecation 경로를 시간 축 시퀀스 다이어그램으로 구체화합니다.",
          flowSteps: [
            "Client (v1 / v2)",
            "API Gateway Version Router",
            "Transformer / Adapter",
            "Core Domain Service",
            "Canonical Storage",
          ],
          keyInsight:
            "정적 컴포넌트 그림으로 안 보이는 '요청·변환·응답의 시간 순서와 분기'는 시퀀스 다이어그램으로 그려야 설계 허점이 드러납니다.",
          detailSlug: "lecture-17-aws-api-versioning",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=551218",
          instructorName: "코딩하는기술사",
        },
        {
          type: "case-blueprint",
          lectureNumber: 18,
          badge: "Slack · Realtime Messaging",
          title: "18강. [Slack] 대규모 실시간 메시징 아키텍처 — 복잡한 동작 흐름 표현",
          imagePath: "/images/cs-slides/stage-6/lecture-18.jpg",
          summary:
            "수백만 동시 접속 채널에서 메시지 전송, 영속 저장, 웹소켓 팬아웃, 오프라인 푸시까지 실시간 경로와 비동기 경로를 분리해 한눈에 읽히도록 표현하는 기법을 다룹니다.",
          flowSteps: [
            "WebSocket Edge",
            "Channel Router (Consistent Hash)",
            "Admin / Message Store",
            "Async Fan-out Queue",
            "Online Push / Mobile Notification",
          ],
          keyInsight:
            "초기 연결 수립(Bootstrap)과 실시간 메시지 브로드캐스트 흐름을 한 레이어에 섞지 않고 경로별로 분리해야 복잡도가 제어됩니다.",
          detailSlug: "lecture-18-slack-realtime-messaging",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=551282",
          instructorName: "코딩하는기술사",
        },
        {
          type: "case-blueprint",
          lectureNumber: 19,
          badge: "Shopify · CDC Pipeline",
          title: "19강. [Shopify] 대규모 CDC 데이터 파이프라인 — 변화와 확장 과정 표현",
          imagePath: "/images/cs-slides/stage-6/lecture-19.jpg",
          summary:
            "샤딩된 OLTP DB에서 발생하는 변경 이벤트를 Debezium/Binlog 기반 CDC로 추출해 Kafka와 분석·검색 저장소로 안전하게 복제하는 파이프라인의 진화 과정을 정리합니다.",
          flowSteps: [
            "Sharded MySQL (Binlog)",
            "Debezium CDC Connector",
            "Kafka Partitioned Topics",
            "Stream Processor (Flink/Consumer)",
            "Search / Warehouse Sink",
          ],
          keyInsight:
            "아키텍처가 왜 이렇게 복잡해졌는지 설득하려면 최종 그림만 던지지 말고 단계별 확장 과정(Stage-by-Stage Evolution)을 함께 보여줘야 합니다.",
          detailSlug: "lecture-19-shopify-cdc-pipeline",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=551674",
          instructorName: "코딩하는기술사",
        },
        {
          type: "case-blueprint",
          lectureNumber: 20,
          badge: "Netflix · CQRS",
          title: "20강. [Netflix] CQRS 아키텍처 개선 사례 — 설계 변경과 개선 효과 표현",
          imagePath: "/images/cs-slides/stage-6/lecture-20.jpg",
          summary:
            "복잡한 분산 조인·읽기 병목을 Command(쓰기)와 Query(비정규화 읽기 뷰) 모델로 분리해 응답 지연을 낮춘 사례와, Before/After 대비로 개선 효과를 전달하는 방법을 다룹니다.",
          flowSteps: [
            "Command API",
            "Write DB (Normalized)",
            "CDC / Event Stream",
            "Materializer Worker",
            "Read View (Elasticsearch / Cache)",
          ],
          keyInsight:
            "설계 변경을 제안할 때는 Before의 병목 지점과 After의 해소 경로를 같은 시선 축에 대조해야 의사결정자가 즉시 납득합니다.",
          detailSlug: "lecture-20-netflix-cqrs",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=552215",
          instructorName: "코딩하는기술사",
        },
      ],
      thinkFirst: {
        question:
          "아키텍처 리뷰 자리에서 팀원들에게 '기존 동기 조회 구조를 CQRS 비동기 읽기 뷰로 바꾸자'고 설득해야 합니다. 전체 시스템 박스도 한 장만 들고 가는 것과, Before/After 병목 대비 + 시퀀스 1장을 함께 가져가는 것 중 무엇이 다를까요?",
        hint: "기존 설계의 어떤 지점이 왜 아픈지, 그리고 새 설계가 어떤 지연을 없애는지 '대비'가 핵심입니다.",
        answer:
          "최종 그림만 보여주면 '굳이 복잡하게 Kafka와 Read DB를 왜 추가하나요?'라는 반문을 받습니다. Before 그림에 **병목(다중 서비스 조인·DB 락)**을 붉게 표시하고, After에서 **Command/Query 분리와 최종 일관성 수용 지점**을 나란히 대조해야 트레이드오프가 선명해집니다.",
        backendTakeaway:
          "코딩하는기술사 강사가 강조하듯, 아키텍처 다이어그램은 예쁜 그림이 아니라 **문제와 해결 의도를 전달하는 의사소통 도구**입니다.",
      },
    },
    {
      id: "ch2-high-concurrency",
      number: "02",
      title: "고동시성 실전 설계 — 선착순 기차표 예매 & 실시간 게임 랭킹",
      lead: "수십만 명이 1초에 몰리는 환경에서 대기열·좌석 선점·실시간 랭킹을 어떻게 구조화하고 동작 순서를 검증할지 봅니다.",
      blocks: [
        {
          type: "case-blueprint",
          lectureNumber: 21,
          badge: "Ticketing · Architecture",
          title: "21강. 명절 기차표 선착순 예매 — 구조와 동작 원리를 한 그림에 담기",
          imagePath: "/images/cs-slides/stage-6/lecture-21.jpg",
          summary:
            "정적 대기 페이지(CDN)와 Redis 대기열 토큰 발급, 입장 허용량 조절(Gatekeeper), 좌석 선점(분산 락)과 결제 원장을 하나의 구조도 안에 계층화해 표현합니다.",
          flowSteps: [
            "CDN 정적 대기실",
            "Redis 대기열 (ZSet)",
            "Gatekeeper 토큰 발급",
            "좌석 선점 (Redis Lock)",
            "예약 DB + 결제",
          ],
          keyInsight:
            "구조도에서 트래픽이 꺾이는 '유량 제어 관문(대기열)'과 '핵심 보호 자원(DB)'의 경계를 시각적으로 강조하는 것이 핵심입니다.",
          detailSlug: "lecture-21-train-ticketing-architecture",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=553296",
          instructorName: "코딩하는기술사",
        },
        {
          type: "case-blueprint",
          lectureNumber: 22,
          badge: "Ticketing · Sequence",
          title: "22강. 명절 기차표 선착순 예매 — 시퀀스 다이어그램으로 상세 동작 표현",
          imagePath: "/images/cs-slides/stage-6/lecture-22.jpg",
          summary:
            "21강의 구조도 위에서 실제 유저가 대기열에 진입해 폴링으로 순번을 받고, 입장 토큰으로 좌석을 선점·결제하거나 TTL 만료로 회수되는 상세 시퀀스를 추적합니다.",
          flowSteps: [
            "대기열 등록 (ZADD)",
            "순번 폴링 (ZRANK)",
            "입장 토큰 발급 (TTL)",
            "좌석 선점 시도",
            "결제 확정 / 만료 회수",
          ],
          keyInsight:
            "컴포넌트 구조도만으로는 '폴링 주기와 토큰 만료 타이밍에 따른 경쟁 상태'를 잡을 수 없습니다. 반드시 시퀀스로 검증해야 합니다.",
          detailSlug: "lecture-22-train-ticketing-sequence",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=553313",
          instructorName: "코딩하는기술사",
        },
        {
          type: "case-blueprint",
          lectureNumber: 23,
          badge: "Ranking · Before & After",
          title: "23강. 실시간 게임 랭킹 시스템 — Before & After로 표현하는 개선",
          imagePath: "/images/cs-slides/stage-6/lecture-23.jpg",
          summary:
            "매 요청마다 RDBMS `ORDER BY score DESC` 풀 정렬로 DB가 뻗던 Before 구조에서, Redis Sorted Set(`ZSet`)과 비동기 원장 적재로 전환한 After 구조를 대비해 보여줍니다.",
          flowSteps: [
            "점수 갱신 요청",
            "Redis ZINCRBY (O(log N))",
            "ZREVRANGE Top-K 조회",
            "비동기 Kafka 적재",
            "RDBMS 영속 백업",
          ],
          keyInsight:
            "실시간 랭킹에서 RDBMS 정렬을 Redis ZSet(SkipList)으로 옮기는 순간 읽기/쓰기 복잡도가 O(N log N)에서 O(log N)으로 떨어집니다.",
          detailSlug: "lecture-23-realtime-game-ranking",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=553380",
          instructorName: "코딩하는기술사",
        },
      ],
      thinkFirst: {
        question:
          "명절 기차표 예매에서 구조도(21강)와 시퀀스 다이어그램(22강)을 둘 다 그렸을 때, 시퀀스 다이어그램을 그려봐야만 비로소 발견할 수 있는 치명적 버그 1가지는 무엇일까요?",
        hint: "입장 토큰을 받은 뒤 결제까지 가는 시간 동안 토큰이나 좌석 락 TTL이 만료되는 경우를 떠올려 보세요.",
        answer:
          "대기열 입장 토큰은 살아있는데 좌석 선점 TTL이 먼저 만료되거나, 반대로 결제 승인 직전에 입장 토큰이 만료되어 이중 예매/결제 실패가 나는 **타이밍 레이스 조건**은 정적 박스도에서는 절대 보이지 않고 시간 축 시퀀스 다이어그램에서만 드러납니다.",
        backendTakeaway:
          "고동시성 기능은 반드시 **정적 구조도(1장) + 핵심 경합 시퀀스(1장)** 한 쌍으로 설계 리뷰를 해야 안전합니다.",
      },
    },
    {
      id: "ch3-platform-consistency",
      number: "03",
      title: "플랫폼 경계와 데이터 정합성 — API Gateway · 운영 플랫폼 · 결제 상태 전이",
      lead: "복잡한 내부 구조를 확대(Zoom-in)하거나 논리 그룹으로 묶고, 호출 관계 대신 상태 전이 중심으로 정합성을 설계하는 3가지 기법입니다.",
      blocks: [
        {
          type: "case-blueprint",
          lectureNumber: 24,
          badge: "API Gateway · Zoom-In",
          title: "24강. API Gateway — 복잡한 구성요소의 내부 구조를 확대하여 표현하기",
          imagePath: "/images/cs-slides/stage-6/lecture-24.jpg",
          summary:
            "단일 상자로 뭉개기 쉬운 API Gateway 내부의 라우팅, JWT 인증/인가, Rate Limiting, 서킷 브레이커, 요청 변환 필터 체인을 확대 뷰(Zoom-in)로 풀어냅니다.",
          flowSteps: [
            "TLS Termination",
            "AuthN / JWT Filter",
            "Rate Limiter (Redis)",
            "Circuit Breaker & Route",
            "Upstream Service",
          ],
          keyInsight:
            "전체 아키텍처에 Gateway 필터 체인까지 다 넣으면 그림이 터집니다. C4 모델처럼 상위 뷰에서는 1개 박스로 두고 별도 확대 뷰로 쪼개세요.",
          detailSlug: "lecture-24-api-gateway-internals",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554074",
          instructorName: "코딩하는기술사",
        },
        {
          type: "case-blueprint",
          lectureNumber: 25,
          badge: "Platform · Logical Grouping",
          title: "25강. 게임 서비스 통합 운영 플랫폼 — 기능의 그룹화와 논리적 아키텍처",
          imagePath: "/images/cs-slides/stage-6/lecture-25.jpg",
          summary:
            "공지·우편·제재·이벤트·지표가 뒤섞인 운영 플랫폼을 도메인 경계와 사용자 역할(운영자/GM/분석가) 기준으로 논리 그룹화해 가독성을 높이는 방법을 다룹니다.",
          flowSteps: [
            "Admin / GM Portal",
            "BFF & RBAC Auth",
            "도메인 그룹 (우편·제재·이벤트)",
            "Audit Log & Approval",
            "Game Server / BI Sync",
          ],
          keyInsight:
            "기능이 20개 넘을 때는 기술 스택(DB, Redis) 기준이 아니라 **업무 도메인·권한 경계(논리 그룹)**로 묶어야 비개발 직군과도 대화가 됩니다.",
          detailSlug: "lecture-25-game-ops-platform",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554115",
          instructorName: "코딩하는기술사",
        },
        {
          type: "case-blueprint",
          lectureNumber: 26,
          badge: "Payment · State Machine",
          title: "26강. 주문과 결제의 데이터 정합성 — 상태 전이 다이어그램으로 표현하기",
          imagePath: "/images/cs-slides/stage-6/lecture-26.jpg",
          summary:
            "PG 연동 타임아웃 시 실패로 단정하지 않고 `UNKNOWN` 미확정 상태로 분리한 뒤, Webhook과 결제 조회 API로 복구하며 중복/역전 반영을 막는 상태 전이 설계를 다룹니다.",
          flowSteps: [
            "PAYMENT_PENDING / READY",
            "PROCESSING (PG 호출)",
            "SUCCEEDED | FAILED | UNKNOWN",
            "Webhook / Polling 복구",
            "PAID 최종 확정 (단일 TX)",
          ],
          keyInsight:
            "코딩하는기술사 강사의 핵심 메시지처럼, 결제 결과를 알 수 없는 상태(`UNKNOWN`)와 실패(`FAILED`)를 구분해 두어야 돈이 깎이고 주문은 취소되는 대참사를 막습니다.",
          detailSlug: "lecture-26-order-payment-state-machine",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554411",
          instructorName: "코딩하는기술사",
        },
      ],
      thinkFirst: {
        question:
          "외부 PG 결제 API 호출이 `ReadTimeout`으로 끊겼을 때, 주문과 결제 시도 상태를 즉시 `FAILED`로 덮어쓰면 왜 치명적일까요?",
        hint: "PG 서버는 결제를 이미 승인해 돈을 빼갔는데, 응답 패킷만 네트워크에서 유실됐을 수 있습니다.",
        answer:
          "타임아웃은 '결제 실패'가 아니라 **'성공 여부를 알 수 없음(`UNKNOWN`)'**입니다. 즉시 `FAILED`로 처리하면 유저 돈은 빠져나갔는데 주문은 실패로 남아 고객 재결제·이중 출금 사고로 이어집니다. 반드시 `UNKNOWN` 상태로 두고 Webhook이나 PG 조회 API로 실제 결과를 확인한 뒤 확정해야 합니다.",
        backendTakeaway:
          "상태 변화와 정합성이 중요한 도메인(주문·결제·배송·예약)은 컴포넌트 배치도보다 **상태 전이 다이어그램**이 설계의 본체입니다.",
      },
    },
    {
      id: "ch4-resilience-ai",
      number: "04",
      title: "장애 격리와 AI 파이프라인 — Kafka Retry/DLQ & RAG AI 상담 서비스",
      lead: "메시지 처리 실패를 일시적/영구적 유형으로 갈라내고, 최신 AI 서비스의 색인·검색·생성 흐름을 하나의 파이프라인으로 엮습니다.",
      blocks: [
        {
          type: "case-blueprint",
          lectureNumber: 27,
          badge: "Kafka · Retry & DLQ",
          title: "27강. Kafka 메시지 재시도와 Dead Letter Queue — 실패 유형별 처리 경로",
          imagePath: "/images/cs-slides/stage-6/lecture-27.jpg",
          summary:
            "일시적 네트워크 오류(Retry Topic 백오프 재시도)와 포맷 오류·비즈니스 불능(즉시 DLQ 격리)을 구분해, 독약 메시지(Poison Pill)가 전체 파티션 소비를 막지 않게 설계합니다.",
          flowSteps: [
            "Main Topic Consumer",
            "실패 분류 (Transient vs Permanent)",
            "Retry Topic (1m / 5m / 30m)",
            "Dead Letter Queue (DLQ)",
            "Alert & Replay Console",
          ],
          keyInsight:
            "원래 컨슈머 안에서 `while` 루프로 무한 재시도하면 같은 파티션의 정상 메시지 수만 건이 함께 밀립니다. Retry 토픽과 DLQ로 비동기 우회로를 파야 합니다.",
          detailSlug: "lecture-27-kafka-retry-dlq",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554464",
          instructorName: "코딩하는기술사",
        },
        {
          type: "case-blueprint",
          lectureNumber: 28,
          badge: "AI · RAG Pipeline",
          title: "28강. RAG 기반 AI 상담 서비스 — 문서 색인과 검색·생성 파이프라인 표현",
          imagePath: "/images/cs-slides/stage-6/lecture-28.jpg",
          summary:
            "오프라인 문서 수집·청킹·임베딩 색인 파이프라인과, 실시간 유저 질의의 벡터 검색·리랭킹·LLM 프롬프트 증강 생성 파이프라인을 두 개의 독립 흐름으로 표현합니다.",
          flowSteps: [
            "문서 수집 & Chunking (Offline)",
            "Embedding & Vector DB 색인",
            "질의 임베딩 & Hybrid Search",
            "Reranker & Prompt Augmentation",
            "LLM 응답 생성 & 출처 반환",
          ],
          keyInsight:
            "RAG 아키텍처는 '문서를 미리 벡터 DB에 쌓는 오프라인 색인 파이프라인'과 '질문 시 검색해 답하는 온라인 추론 파이프라인'을 시각적으로 분리해야 명확합니다.",
          detailSlug: "lecture-28-rag-ai-consultation",
          sourceUrl:
            "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554465",
          instructorName: "코딩하는기술사",
        },
        {
          type: "code",
          title: "결제 상태 전이 & Kafka DLQ 분기를 하나로 묶는 실전 가드 패턴",
          language: "java",
          code: `// 1) 결제 복구: 이미 확정 상태(PAID/FAILED)면 늦게 도착한 Webhook도 무시 (단조 전이 보장)
public void reconcilePayment(String txId, PgResult result) {
    PaymentAttempt attempt = attemptRepo.findByTxIdForUpdate(txId);
    if (attempt.isTerminal()) { // SUCCEEDED or FAILED 이미 확정됨
        return; // 역전 덮어쓰기 방지
    }
    if (result == PgResult.APPROVED) {
        attempt.markSucceeded();
        orderRepo.markPaid(attempt.getOrderId());
    } else if (result == PgResult.DECLINED) {
        attempt.markFailed();
    }
    // result == PgResult.PENDING 이면 UNKNOWN 유지 후 다음 백오프 스케줄로 재확인
}`,
          explanation:
            "상태 전이 설계에서는 '허용되는 화살표(PROCESSING → UNKNOWN → SUCCEEDED)'뿐 아니라 '이미 종결 상태에서 온 늦은 이벤트를 무시하는 멱등 가드'가 코드로 반드시 이어져야 합니다.",
        },
      ],
      thinkFirst: {
        question:
          "Kafka 컨슈머가 JSON 파싱 에러(`JsonParseException`)를 내는 메시지를 `Retry Topic(5분 뒤 재시도)`으로 계속 보내면 어떤 일이 벌어질까요?",
        hint: "5분 뒤에 다시 꺼내도 그 JSON 문자열은 바뀌지 않습니다.",
        answer:
          "포맷 오류나 필수 필드 누락 같은 **영구 오류(Non-retryable)**는 몇 번을 다시 시도해도 무조건 실패합니다. Retry 토픽만 맴돌며 브로커·컨슈머 자원을 낭비하므로, 예외 타입을 분류해 재시도 불가능한 오류는 곧바로 **DLQ(Dead Letter Queue)**로 직행시키고 운영자 알림을 띄워야 합니다.",
        backendTakeaway:
          "Retry와 DLQ를 설계할 때는 반드시 **일시적 장애(타임아웃·일시적 503) vs 영구적 장애(역직렬화 실패·도메인 규칙 위반)** 분기 기준을 명시해야 합니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "s6-1",
      prompt: "API 버전 관리나 선착순 예매처럼 시간·분기 순서가 중요한 설계에 왜 시퀀스 다이어그램이 필수인지 설명할 수 있는가?",
      checkHint: "정적 구조도에서 안 보이는 요청·변환·TTL 만료 레이스 조건이 시간 축에서 드러남",
    },
    {
      id: "s6-2",
      prompt: "Shopify CDC나 Netflix CQRS처럼 변화·개선 사례를 발표할 때 설득력을 높이는 다이어그램 기법을 말할 수 있는가?",
      checkHint: "Before의 병목 지점과 After의 개선 경로를 같은 시선 축에 대비해 표현",
    },
    {
      id: "s6-3",
      prompt: "API Gateway처럼 내부가 복잡한 컴포넌트와 20개 이상 기능의 운영 플랫폼을 각각 어떻게 쪼개 그리는지 설명할 수 있는가?",
      checkHint: "Gateway는 Zoom-in 확대 뷰로 필터 체인 분리 / 운영 플랫폼은 도메인·역할 기준 논리 그룹화",
    },
    {
      id: "s6-4",
      prompt: "결제 연동에서 UNKNOWN 상태가 왜 필요하며, 복구 시 어떤 정합성 방어선이 있어야 하는지 설명할 수 있는가?",
      checkHint: "미확정≠실패 구분, Webhook/조회 API 복구, 이미 확정된 상태의 중복·역전 덮어쓰기 차단",
    },
    {
      id: "s6-5",
      prompt: "Kafka DLQ 설계에서 일시적 오류와 영구적 오류의 경로 분리, RAG에서 색인/추론 파이프라인 분리를 설명할 수 있는가?",
      checkHint: "일시적→Retry Topic 백오프, 영구적→즉시 DLQ / RAG는 오프라인 색인 vs 온라인 검색·생성 분리",
    },
  ],
};
