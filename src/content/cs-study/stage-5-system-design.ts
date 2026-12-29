import type { CsStudyArticle } from "./types";

export const stage5SystemDesignStudy: CsStudyArticle = {
  slug: "stage-5-system-design",
  episodeNumber: "05 / 06",
  stageLabel: "Stage 5 · Real-World System Design",
  title: "분산 시스템 설계 실전 바이블: 4단계 프레임워크 & 6대 청사진",
  subtitle:
    "요구사항·QPS 산정 4단계 프레임워크부터 선착순 티켓팅, 뉴스 피드, URL 단축기, 분산 Rate Limiter, 검색 자동완성/리더보드, 미디어 스트리밍까지 실전 트레이드오프를 총정리한다.",
  readingMinutes: 18,
  hook: "실전 시스템 설계 면접이나 아키텍처 리뷰에서 막막한 이유는 정답 그림을 통째로 외우려 하기 때문입니다. QPS와 스토리지를 먼저 숫자로 못 박고, Stage 1~4에서 익힌 부품을 도메인 제약에 맞게 조립하면 어떤 문제든 4단계 안에 구조화할 수 있습니다.",
  learningGoals: [
    "어떤 시스템 설계 문제든 '1) 요구사항·용량 산정 → 2) HLD → 3) LLD → 4) 병목·확장' 4단계로 전개할 수 있다.",
    "6대 대표 시스템(티켓팅·피드·URL 단축·Rate Limiter·자동완성/랭킹·미디어 스트리밍)의 핵심 자료구조와 병목 해법을 짚어낼 수 있다.",
    "CAP focus(CP vs AP), 쓰기/읽기 패턴에 따른 아키텍처 트레이드오프를 비교 매트릭스로 설명할 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/cs-slides/stage-5/slide-01.jpg",
    alt: "시스템 디자인 4단계 프레임워크와 6대 실전 아키텍처 청사진",
    caption:
      "SLIDE 01 · System Design 4-Step Framework & 6 Core Architecture Blueprints",
  },
  chapters: [
    {
      id: "ch1-framework-capacity",
      number: "01",
      title: "시스템 설계 4단계 프레임워크 & Back-of-the-Envelope 산정",
      lead: "화이트보드 앞에서 바로 DB와 Kafka를 그리지 마세요. 먼저 규모를 숫자로 고정해야 설계의 정당성이 생깁니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 2,
          imagePath: "/images/cs-slides/stage-5/slide-02.jpg",
          title: "4단계 프레임워크와 QPS · 대역폭 · 스토리지 계산 공식",
          caption:
            "Step 1 요구사항·Read/Write 비율 정의 → Step 2 개략적 설계(HLD) → Step 3 상세 설계(LLD: Trie/ZSet/Snowflake) → Step 4 병목·SPOF 제거. 용량은 QPS(MAU×일평균/86,400, 피크 ×2~3), Bandwidth, 5년 Storage로 산정합니다.",
          keyInsight:
            "피크 QPS가 1,000인지 100,000인지에 따라 단일 RDBMS로 충분한지, Redis/샤딩/대기열이 필수인지가 즉시 갈립니다.",
          detailSlug: "slide-02-framework-capacity-planning",
        },
        {
          type: "prose",
          paragraphs: [
            "예를 들어 DAU 1,000만 명이 하루 평균 20번 요청을 보낸다면 일일 요청은 2억 건, 평균 QPS는 `2억 / 86,400 ≈ 2,300 QPS`, 피크 타임(×3)에는 **약 7,000 QPS**가 됩니다.",
            "이 중 쓰기(Write)가 10%(700 QPS)라면 단일 잘 튜닝된 RDBMS로도 버틸 여지가 있지만, 특정 1초에 50만 명이 몰리는 선착순 티켓팅이라면 평균 QPS 계산이 무의미하고 **순간 피크 유량 제어(대기열)**가 핵심 과제로 바뀝니다.",
          ],
        },
      ],
      thinkFirst: {
        question:
          "DAU 500만 명인 URL 단축기에서 하루에 새 단축 URL이 100만 건 생성되고(쓰기), 리다이렉트 조회는 하루 1억 건(읽기) 발생합니다. 읽기/쓰기 비율과 우선 집중해야 할 최적화 방향은 무엇일까요?",
        hint: "1억 : 100만 = 100 : 1의 비율에 주목하세요.",
        answer:
          "읽기가 쓰기보다 **100배 많은 극단적 Read-Heavy 시스템**(평균 읽기 ~1,150 QPS, 피크 ~3,500 QPS)입니다. 따라서 쓰기 샤딩보다 **Redis/CDN 캐시 적중률 극대화**와 빠른 해시/Base62 조회가 설계의 중심이 됩니다.",
        backendTakeaway:
          "용량 산정의 목적은 정확한 소수점을 맞추는 것이 아니라, **Read-Heavy인지 Write-Heavy인지, CPU/Memory/Storage 중 어디가 먼저 터질지**를 판별하는 데 있습니다.",
      },
    },
    {
      id: "ch2-ticketing-feed",
      number: "02",
      title: "Blueprint 1 & 2 — 선착순 티켓팅/결제 & 대용량 뉴스 피드",
      lead: "정합성이 생명인 CP형 시스템과, 1:N 팬아웃 쓰기 과부하를 제어해야 하는 AP형 시스템의 극명한 대비를 봅니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 3,
          imagePath: "/images/cs-slides/stage-5/slide-03.jpg",
          title: "Blueprint 1: 선착순 티켓팅 & 대규모 결제 정산",
          caption:
            "수십만 동시 접속을 Redis/Kafka 대기열 큐로 받아 유량을 제어하고, Idempotency Key로 중복 결제를 막으며, 2PC 대신 Transactional Outbox + Debezium CDC로 원장 DB와 정산 정합성을 지킵니다.",
          keyInsight:
            "선착순 폭주는 DB 락으로 버티는 것이 아니라, DB 앞단 대기열에서 처리 가능한 속도로 직렬화해 흘려보내는 것이 핵심입니다.",
          detailSlug: "slide-03-ticketing-payment-settlement",
        },
        {
          type: "slide",
          slideNumber: 4,
          imagePath: "/images/cs-slides/stage-5/slide-04.jpg",
          title: "Blueprint 2: 대용량 뉴스 피드 & 실시간 알림·채팅",
          caption:
            "일반 유저 글은 팔로워 캐시에 미리 밀어 넣는 Push(Fan-out on Write)로 읽기 지연 0에 가깝게 만들고, 팔로워가 수백만 명인 유명인은 읽을 때 합치는 Pull(Fan-out on Read)을 섞는 하이브리드 전략을 씁니다.",
          keyInsight:
            "유명인 1명이 글 쓸 때 수백만 팔로워 캐시를 동시에 갱신하면 Hot Key 쓰기 폭풍이 터지므로 Push와 Pull을 혼합합니다.",
          detailSlug: "slide-04-news-feed-fanout",
        },
      ],
      thinkFirst: {
        question:
          "선착순 티켓팅에서 Redis `ZSET` 기반 대기열을 앞단에 세웠을 때, 대기열을 통과한 유저에게 발급하는 '입장 토큰'에는 왜 반드시 짧은 만료 시간(TTL)을 걸어야 할까요?",
        hint: "입장 허가를 받은 뒤 결제창만 열어두고 이탈하거나 창을 닫아버리는 유저를 생각해 보세요.",
        answer:
          "입장 토큰에 TTL이 없으면 입장권을 쥐고 이탈한 유저들이 동시 접속 슬롯을 영원히 점유해 뒷사람들이 들어오지 못합니다. 짧은 TTL과 주기적 하트비트로 이탈자를 회수해야 다음 대기자가 원활히 입장합니다.",
        backendTakeaway:
          "대기열 설계는 '줄 세우기'뿐 아니라 **유효 입장 슬롯 회수(TTL/Heartbeat)**까지 포함해야 완성됩니다.",
      },
    },
    {
      id: "ch3-url-ratelimiter",
      number: "03",
      title: "Blueprint 3 & 4 — URL 단축기(Snowflake) & 분산 Rate Limiter",
      lead: "충돌 없는 64비트 분산 ID 생성과, 분산 게이트웨이 환경에서 원자적 처리율 제한을 구현하는 방법입니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 5,
          imagePath: "/images/cs-slides/stage-5/slide-05.jpg",
          title: "Blueprint 3: URL 단축기 & 분산 고유 ID 생성기 (Snowflake)",
          caption:
            "1bit Sign + 41bit Timestamp + 10bit Datacenter/Machine ID + 12bit Sequence로 구성된 64비트 Snowflake ID를 Base62(`[0-9a-zA-Z]`)로 인코딩해 짧은 URL을 만듭니다. 301(영구, 캐시됨)과 302(임시, 통계 추적 가능) 선택도 중요합니다.",
          keyInsight:
            "클릭률(Analytics)과 악성 링크 실시간 차단이 필요하다면 브라우저 캐싱을 우회하는 `302 Redirect`를 선택해야 합니다.",
          detailSlug: "slide-05-url-shortener-snowflake",
        },
        {
          type: "slide",
          slideNumber: 6,
          imagePath: "/images/cs-slides/stage-5/slide-06.jpg",
          title: "Blueprint 4: 분산 API Rate Limiter & API Gateway",
          caption:
            "Token Bucket 알고리즘을 Redis + Lua Script로 구현해 분산 API Gateway 간 원자적 토큰 차감을 보장하고, Redis 장애 시 전체 API가 멈추지 않도록 Fail-Open + Circuit Breaker를 둡니다.",
          keyInsight:
            "Rate Limiter가 Redis 장애 때문에 모든 정상 요청까지 500 에러로 막아버리면 주객전도입니다. Fail-Open 정책이 필수입니다.",
          detailSlug: "slide-06-distributed-rate-limiter",
        },
      ],
      thinkFirst: {
        question:
          "Snowflake ID(64비트)가 중앙 DB의 `AUTO_INCREMENT`보다 대규모 분산 환경에서 훨씬 유리한 이유는 무엇이며, 반대로 Snowflake가 조심해야 할 운영상 약점은 무엇일까요?",
        hint: "41비트 타임스탬프가 서버의 시스템 시계(`Clock`)에 의존한다는 점을 떠올려 보세요.",
        answer:
          "장점은 중앙 DB 락 경합 없이 각 노드(10bit Machine ID)가 밀리초당 4,096개씩 독립적으로 시간순 정렬 가능한 ID를 생성한다는 점입니다. 약점은 NTP 동기화 등으로 **서버 시계가 역행(Clock Skew)**할 때 중복 ID가 나올 수 있으므로, 시계 역행 감지 시 대기를 걸거나 에러를 내는 방어 로직이 필요합니다.",
        backendTakeaway:
          "Snowflake는 B+Tree 인덱스 삽입 성능(시간순 증가)과 분산 독립성을 동시에 챙기는 표준 패턴입니다.",
      },
    },
    {
      id: "ch4-search-media-matrix",
      number: "04",
      title: "Blueprint 5 & 6 — 자동완성/리더보드, 미디어 스트리밍, 그리고 총정리",
      lead: "자료구조(Trie, SkipList ZSet)와 대용량 파일 오프로딩(Presigned URL + HLS)을 엮어 6대 청사진의 트레이드오프를 마감합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 7,
          imagePath: "/images/cs-slides/stage-5/slide-07.jpg",
          title: "Blueprint 5: 실시간 검색 자동완성(Trie) & 대규모 리더보드(Redis ZSet)",
          caption:
            "자동완성은 Trie 각 노드에 Top-K를 캐싱하고 주기적 배치로 트리를 교체해 쓰기 부하를 피하며, 리더보드는 Hash Table O(1) + Multi-level SkipList O(log N) 기반 Redis ZSet(필요 시 점수 범위 샤딩)으로 구현합니다.",
          keyInsight:
            "타이핑할 때마다 실시간으로 Trie 가중치를 수정하지 말고, 로그를 모았다가 배치로 새 Trie를 빌드해 스왑하세요.",
          detailSlug: "slide-07-autocomplete-trie-leaderboard",
        },
        {
          type: "slide",
          slideNumber: 8,
          imagePath: "/images/cs-slides/stage-5/slide-08.jpg",
          title: "Blueprint 6: 대용량 미디어 스트리밍 & 파일 업로드 파이프라인",
          caption:
            "API 서버를 우회해 S3 Presigned URL로 멀티파트 직접 업로드를 받고, Kafka 이벤트로 DAG 비동기 워커가 1080p/720p/오디오를 병렬 인코딩해 HLS(`.m3u8`/`.ts`)로 CDN에 배포합니다.",
          keyInsight:
            "수 GB 미디어 파일이 API 서버 메모리를 통과하면 워커 스레드와 네트워크 대역폭이 즉시 고갈됩니다. Presigned URL이 정답입니다.",
          detailSlug: "slide-08-media-streaming-presigned-hls",
        },
        {
          type: "slide",
          slideNumber: 9,
          imagePath: "/images/cs-slides/stage-5/slide-09.jpg",
          title: "6대 아키텍처 트레이드오프 비교 매트릭스",
          caption:
            "티켓팅(CP/Outbox+CDC), 뉴스피드(AP/Fan-out 하이브리드), 단축URL(CP/Snowflake+Base62), Rate Limiter(AP/Lua Script), 검색·랭킹(AP/Trie·ZSet), 미디어(AP/Presigned URL+DAG)의 핵심 패턴을 한눈에 비교합니다.",
          keyInsight:
            "도메인별 CAP 우선순위와 주 병목 지점이 어디냐에 따라 선택하는 자료구조와 패턴이 완전히 달라집니다.",
          detailSlug: "slide-09-architecture-tradeoff-matrix",
        },
        {
          type: "lab",
          kind: "system-design-tradeoff",
        },
        {
          type: "slide",
          slideNumber: 10,
          imagePath: "/images/cs-slides/stage-5/slide-10.jpg",
          title: "The Modern Architecture Blueprint: 은탄환은 없다",
          caption:
            "완벽한 아키텍처는 존재하지 않으며, 모든 설계는 비용·시간·트래픽 제약 아래 최적의 트레이드오프를 찾는 과정입니다. 좋은 설계는 문제를 해결하지만, 위대한 설계는 확장을 대비합니다.",
          keyInsight:
            "Stage 0에서 시작해 OS → 네트워크 → DB → 분산 회복성 → 실전 시스템 설계까지 한 줄기로 이어지는 아키텍처 사고 체계를 완성했습니다.",
          detailSlug: "slide-10-modern-architecture-blueprint",
        },
      ],
      thinkFirst: {
        question:
          "대용량 동영상 업로드 기능을 구현할 때 API 서버가 파일을 받아 S3로 중계(Proxy)하는 방식 대신 `Presigned URL` 방식을 쓰면 얻는 2가지 이점과, 반드시 챙겨야 할 보안/정합성 후속 처리는 무엇일까요?",
        hint: "API 서버의 네트워크·메모리 부하 절감, 그리고 클라이언트가 S3에 직접 올린 뒤 우리 DB가 그 사실을 어떻게 아는지 떠올려 보세요.",
        answer:
          "API 서버의 대역폭·메모리 병목이 사라지고 멀티파트 재개(Resume)가 쉬워집니다. 대신 URL 발급 시 **파일 크기·MIME 타입 제한과 짧은 만료 시간**을 걸고, 업로드 완료 후 S3 Event(또는 클라이언트 완료 콜백 + S3 HeadObject 검증)로 DB 상태를 확정해야 합니다.",
        backendTakeaway:
          "대용량 바이너리 데이터 경로(Data Plane)와 제어 메타데이터 경로(Control Plane)를 분리하는 것이 클라우드 아키텍처의 기본기입니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "s5-1",
      prompt: "시스템 설계 4단계 프레임워크 순서와, QPS·대역폭·스토리지 산정 공식을 말할 수 있는가?",
      checkHint: "요구사항/용량 → HLD → LLD → 병목·확장 / QPS = (MAU×일평균)/86400 (피크 ×2~3)",
    },
    {
      id: "s5-2",
      prompt: "뉴스 피드에서 Push(Fan-out on Write)와 Pull(Fan-out on Read)을 왜 유명인 기준으로 섞어 쓰는지 설명할 수 있는가?",
      checkHint: "일반 유저는 Push로 읽기 지연 최소화, 팔로워 수백만 유명인은 Pull로 쓰기 Hot Key 폭주 방지",
    },
    {
      id: "s5-3",
      prompt: "URL 단축기에서 301 Redirect와 302 Redirect의 차이를 클릭 통계와 서버 부하 관점에서 비교할 수 있는가?",
      checkHint: "301은 브라우저 캐싱으로 부하 감소(분석 불가), 302는 매번 서버 경유로 트래픽 분석·차단 가능",
    },
    {
      id: "s5-4",
      prompt: "분산 Rate Limiter에서 Redis Lua Script를 쓰는 이유와 Redis 장애 시 Fail-Open이 필요한 이유를 설명할 수 있는가?",
      checkHint: "Lua Script로 조회+차감 원자성 보장 / Fail-Open으로 Rate Limiter 장애가 전체 API 중단으로 번지는 것 차단",
    },
    {
      id: "s5-5",
      prompt: "6대 청사진 중 CP 성격이 강한 것과 AP 성격이 강한 것을 구분하고 각각의 핵심 자료구조/패턴을 댈 수 있는가?",
      checkHint: "CP: 티켓팅(대기열/Outbox+CDC), 단축URL(Snowflake) / AP: 피드(Fan-out), Rate Limiter(Token Bucket), 검색(Trie/ZSet), 미디어(Presigned/DAG)",
    },
  ],
};
