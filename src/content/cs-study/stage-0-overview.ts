import type { CsStudyArticle } from "./types";

export const stage0OverviewStudy: CsStudyArticle = {
  slug: "stage-0-overview",
  episodeNumber: "00 / 06",
  stageLabel: "Stage 0 · Master Roadmap",
  title: "전체 로드맵: CPU 캐시부터 대규모 분산 시스템 설계까지",
  subtitle:
    "하드웨어 0.5ns의 물리학에서 시작해 네트워크, 데이터베이스, 분산 아키텍처, 6대 실전 시스템 디자인까지 — 왜 다음 계층이 필요해지는가라는 인과 사슬로 연결한 전체 지도.",
  readingMinutes: 12,
  hook: "면접이나 실무 설계에서 Redis, Kafka, 샤딩, 서킷 브레이커 같은 키워드를 외워서 붙이면 금방 막힙니다. 모든 분산 시스템 기술은 바로 아래 계층의 물리적 한계를 우회하기 위해 태어난 해법입니다. 이 로드맵은 그 인과 사슬을 한눈에 잇는 뼈대입니다.",
  learningGoals: [
    "트래픽 규모(1천 → 10만 → 1,000만 QPS)에 따라 병목이 CPU/OS → 네트워크 → DB → 분산 정합성으로 이동하는 흐름을 설명할 수 있다.",
    "Stage 1~5가 각각 어떤 한계를 해결하고 다음 Stage로 바통을 넘기는지 인과 지도를 그릴 수 있다.",
    "시스템 디자인 문제를 만났을 때 '요구사항 → HLD → LLD → 병목/확장' 4단계로 사고를 전개할 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/cs-slides/stage-0/slide-01.jpg",
    alt: "CPU 캐시부터 대규모 분산 시스템 설계까지 이어지는 전체 백엔드 아키텍처 로드맵",
    caption:
      "SLIDE 01 · Micro(하드웨어·OS)에서 Macro(분산 시스템 설계)까지 이어지는 5단계 학습 지도",
  },
  chapters: [
    {
      id: "ch1-why-bottom-up",
      number: "01",
      title: "왜 바닥(OS)부터 꼭대기(분산 설계)까지 연결해야 하는가",
      lead: "고수준 아키텍처의 모든 트레이드오프는 결국 CPU, 메모리, 네트워크, 디스크의 물리 법칙에서 출발합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 2,
          imagePath: "/images/cs-slides/stage-0/slide-02.jpg",
          title: "단일 서버에서 대규모 분산 시스템까지의 진화 사슬",
          caption:
            "처음에는 단일 서버와 단일 DB로 충분하지만, 트래픽이 커질수록 OS 스케줄링, 소켓 한계, 디스크 I/O, 단일 장애점(SPOF)이 차례로 벽을 만듭니다.",
          keyInsight:
            "기술 스택을 외우는 것이 아니라 '어떤 병목이 이 기술을 불렀는가'를 이해하면 설계가 흔들리지 않습니다.",
          detailSlug: "slide-02-evolution-chain",
        },
        {
          type: "prose",
          paragraphs: [
            "많은 백엔드 개발자가 `Kafka`나 `Redis Cluster`를 먼저 배우지만, 정작 **왜 RDBMS만으로는 안 되는지**, **왜 스레드 1만 개를 만들면 서버가 죽는지** 설명하지 못해 트레이드오프 질문에서 무너집니다.",
            "이 6부작 커리큘럼은 **Micro(하드웨어·OS) → Network/I/O → Database → Distributed Resilience → Real-world System Design** 순서로, 각 단계의 물리적 한계가 다음 단계 아키텍처를 필연적으로 요구하는 흐름을 따라갑니다.",
          ],
        },
        {
          type: "lab",
          kind: "architecture-scale",
        },
      ],
      thinkFirst: {
        question:
          "초당 요청이 50 QPS인 초기 서비스에 처음부터 Kafka, Redis Cluster, MSA 10개를 도입하면 어떤 문제가 생길까요?",
        hint: "분산 시스템이 공짜로 주지 않는 비용(네트워크 홉, 운영 복잡도, 데이터 정합성)을 떠올려 보세요.",
        answer:
          "단일 DB 트랜잭션으로 1ms 안에 끝날 작업이 네트워크 직렬화·이중 쓰기·분산 추적·부분 실패 복구 비용을 떠안게 됩니다. 트래픽 병목이 오기도 전에 디버깅과 배포 속도가 무너지는 과잉 설계(Over-engineering)입니다.",
        backendTakeaway:
          "아키텍처 확장은 항상 **현재 병목의 증거(지표)**가 나타났을 때 한 단계씩 올리는 것이 원칙입니다.",
      },
    },
    {
      id: "ch2-stage1-stage2",
      number: "02",
      title: "Stage 1 & Stage 2 — 단일 서버의 물리적 한계와 소켓 I/O 돌파",
      lead: "CPU 캐시와 스레드 경합을 넘어서면, 이번에는 네트워크 왕복 지연과 C10K 동시 접속의 벽이 기다립니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 3,
          imagePath: "/images/cs-slides/stage-0/slide-03.jpg",
          title: "Stage 1 요약: 지연 시간 계층과 하드웨어/OS 뼈대",
          caption:
            "L1 캐시(0.5ns)와 디스크 I/O(10~150ms) 사이의 3,000만 배 격차, False Sharing, 가상 메모리와 OOM Killer를 다룹니다.",
          keyInsight:
            "Stage 1은 '왜 인메모리 캐시가 필요하고, 왜 스레드를 무한정 늘릴 수 없는가'에 대한 물리적 근거를 제공합니다.",
          detailSlug: "slide-03-latency-hierarchy-hardware",
        },
        {
          type: "slide",
          slideNumber: 4,
          imagePath: "/images/cs-slides/stage-0/slide-04.jpg",
          title: "Stage 1 핵심: 컨텍스트 스위칭과 동시성 제어",
          caption:
            "스레드 전환 시 캐시 오염 비용, 그리고 Mutex·Semaphore·CAS와 데드락 4조건 타파 전략을 다룹니다.",
          keyInsight:
            "동시성 버그와 락 경합을 해결하지 못하면 멀티코어 CPU를 줘도 처리량이 늘지 않습니다.",
          detailSlug: "slide-04-context-switching-concurrency",
        },
        {
          type: "slide",
          slideNumber: 5,
          imagePath: "/images/cs-slides/stage-0/slide-05.jpg",
          title: "Stage 2 요약: TCP, TLS, HTTP 진화와 로드밸런싱",
          caption:
            "패킷 캡슐화, TCP 3-Way Handshake, HTTP/1.1 HOL Blocking에서 HTTP/2·HTTP/3(QUIC)로의 진화를 살펴봅니다.",
          keyInsight:
            "네트워크 왕복(RTT)을 1번 줄이는 것이 코드 100줄 최적화보다 응답 시간(p99)을 크게 당깁니다.",
          detailSlug: "slide-05-network-protocol-evolution",
        },
        {
          type: "slide",
          slideNumber: 6,
          imagePath: "/images/cs-slides/stage-0/slide-06.jpg",
          title: "Stage 2 핵심: C10K 문제와 Non-blocking epoll/kqueue",
          caption:
            "요청당 스레드 1개 모델이 1만 연결에서 무너지는 이유와, 커널 이벤트 기반 Reactor 패턴(Netty/Nginx)을 해부합니다.",
          keyInsight:
            "Non-blocking I/O로 웹 서버가 10만 연결을 받아내면, 그 다음 병목은 어김없이 뒤쪽 데이터베이스로 몰립니다.",
          detailSlug: "slide-06-c10k-nonblocking-io",
        },
      ],
      thinkFirst: {
        question:
          "웹 서버를 Tomcat Blocking I/O에서 Netty Non-blocking I/O로 바꿨는데 전체 API 응답 속도가 오히려 느려지거나 DB가 먼저 죽는 현상이 생겼습니다. 왜일까요?",
        hint: "입구(웹 서버)가 더 많은 동시 요청을 통과시키면 하류(DB)는 어떻게 될까요?",
        answer:
          "웹 서버의 스레드 제한이 사실상 DB 앞단의 자연스러운 유량 제어 역할을 하고 있었기 때문입니다. 입구에서 수만 요청을 논블로킹으로 한꺼번에 받아 뒤쪽 블로킹 JDBC/DB로 넘기면 DB 커넥션 풀과 디스크 I/O가 즉시 포화됩니다.",
        backendTakeaway:
          "Stage 2에서 네트워크·웹 계층을 확장했다면, 반드시 Stage 3(DB 내부 원리)와 Stage 4(캐시·Rate Limiter)를 함께 설계해야 합니다.",
      },
    },
    {
      id: "ch3-stage3-db",
      number: "03",
      title: "Stage 3 — 데이터베이스 내부 원리와 Scale-out의 대가",
      lead: "모든 트래픽이 결국 모이는 영속성 계층에서 B+Tree, MVCC, 복제 지연과 샤딩의 트레이드오프를 풉니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 7,
          imagePath: "/images/cs-slides/stage-0/slide-07.jpg",
          title: "Stage 3 요약: B+Tree vs LSM-Tree와 MVCC 격리 수준",
          caption:
            "디스크 랜덤 I/O를 줄이는 페이지/인덱스 구조, Undo Log 기반 MVCC 스냅샷, Gap Lock과 데드락 분석을 다룹니다.",
          keyInsight:
            "인덱스 1개와 격리 수준 선택이 초당 쿼리 처리량과 락 경합을 100배 이상 바꿉니다.",
          detailSlug: "slide-07-storage-engine-mvcc",
        },
        {
          type: "slide",
          slideNumber: 8,
          imagePath: "/images/cs-slides/stage-0/slide-08.jpg",
          title: "Stage 3 핵심: Replication Lag와 Consistent Hashing 샤딩",
          caption:
            "Read Replica로 읽기를 분산할 때 생기는 복제 지연 문제와, 쓰기 확장을 위한 샤딩 및 리밸런싱 비용을 다룹니다.",
          keyInsight:
            "샤딩은 쓰기 한계를 넘게 해주지만, 그 순간부터 단일 DB의 Join과 ACID 트랜잭션을 포기해야 합니다.",
          detailSlug: "slide-08-replication-lag-sharding",
        },
      ],
      thinkFirst: {
        question:
          "Read Replica를 5대 늘렸는데도 '글을 작성하자마자 방금 쓴 글이 안 보인다'는 버그 제보가 들어왔습니다. 원인과 해법은 무엇일까요?",
        hint: "Master에서 쓰기 커밋 후 Replica로 Binlog가 전달되는 시간 차이를 생각해 보세요.",
        answer:
          "비동기 복제 환경의 **Replication Lag** 때문입니다. 쓰기는 Master에 기록됐지만, 직후 읽기 요청이 아직 복제가 끝나지 않은 Replica로 가면 데이터가 보이지 않습니다. 쓰기 직후 일정 시간(또는 해당 사용자 세션)은 Master에서 읽는 **Read-your-writes** 전략으로 해결합니다.",
        backendTakeaway:
          "Scale-out은 공짜가 아닙니다. 복제와 분산은 언제나 **일관성 지연(Eventual Consistency)**이라는 대가를 치릅니다.",
      },
    },
    {
      id: "ch4-stage4-distributed",
      number: "04",
      title: "Stage 4 — 분산 시스템의 회복 탄력성, 정합성, 관측성",
      lead: "네트워크는 언제든 끊기고 하류 서비스는 느려집니다. 실패를 전제로 시스템을 격리하고 추적하는 4대 기둥을 세웁니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 9,
          imagePath: "/images/cs-slides/stage-0/slide-09.jpg",
          title: "Stage 4 요약: 다계층 캐싱과 이벤트 기반 아키텍처(EDA)",
          caption:
            "CDN-Local-Redis-DB 다계층 필터링, Stampede/Penetration 방어, Transactional Outbox + CDC + Saga 패턴을 다룹니다.",
          keyInsight:
            "동기 호출 체인을 Kafka 비동기 이벤트로 끊어야 한 서비스의 장애가 전체 연쇄 장애로 번지지 않습니다.",
          detailSlug: "slide-09-multitier-cache-eda",
        },
        {
          type: "slide",
          slideNumber: 10,
          imagePath: "/images/cs-slides/stage-0/slide-10.jpg",
          title: "Stage 4 핵심: 서킷 브레이커, 처리율 제한, 멱등성",
          caption:
            "Circuit Breaker 상태 머신(Closed/Open/Half-Open), Jitter Backoff, Idempotency-Key 중복 방지를 다룹니다.",
          keyInsight:
            "재시도는 장애를 증폭시킬 수 있습니다. 타임아웃 + Jitter + 멱등성 키는 반드시 세트로 들어가야 합니다.",
          detailSlug: "slide-10-resilience-ratelimit-idempotency",
        },
        {
          type: "slide",
          slideNumber: 11,
          imagePath: "/images/cs-slides/stage-0/slide-11.jpg",
          title: "Stage 4 확장: OpenTelemetry MELT & SLI/SLO/Error Budget",
          caption:
            "TraceID 전파로 분산 요청을 관통해 추적하고, 에러 예산(Error Budget)으로 배포 속도와 안정성을 정량적으로 제어합니다.",
          keyInsight:
            "측정할 수 없으면 고칠 수 없습니다. 관측성은 장애 복구 시간(MTTR)을 줄이는 핵심 무기입니다.",
          detailSlug: "slide-11-observability-slo",
        },
      ],
      thinkFirst: {
        question:
          "결제 API에서 타임아웃이 나서 클라이언트가 3번 재시도했는데, 실제로는 첫 요청이 DB에 이미 커밋되어 결제가 3번 중복 승인되었습니다. 이를 막는 최소 장치는 무엇일까요?",
        hint: "서버가 '이 요청이 아까 처리한 그 요청인지' 식별할 수 있는 기준이 필요합니다.",
        answer:
          "클라이언트가 요청마다 고유한 `Idempotency-Key`를 헤더에 실어 보내고, 서버가 Redis/DB에 해당 키와 응답 결과를 원자적으로 저장해 두는 **멱등성 보장** 패턴입니다. 중복 요청이 오면 비즈니스 로직을 다시 태우지 않고 저장된 응답을 즉시 돌려줍니다.",
        backendTakeaway:
          "분산 환경에서 네트워크 타임아웃은 '실패'가 아니라 '결과를 알 수 없음'을 뜻합니다.",
      },
    },
    {
      id: "ch5-stage5-design",
      number: "05",
      title: "Stage 5 — 4단계 설계 프레임워크와 6대 실전 시스템 청사진",
      lead: "Stage 1~4에서 모은 부품을 조립해 실제 대규모 시스템 설계 문제를 구조적으로 풀어냅니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 12,
          imagePath: "/images/cs-slides/stage-0/slide-12.jpg",
          title: "시스템 설계 4단계 프레임워크 & 용량 산정(Back-of-the-envelope)",
          caption:
            "1) 요구사항·QPS 정의 → 2) 개략적 설계(HLD) → 3) 상세 설계(LLD) → 4) 병목 제거·확장 순서로 설계를 전개합니다.",
          keyInsight:
            "처음부터 완벽한 그림을 그리려 하지 말고, 수치(QPS·대역폭·스토리지)로 규모를 먼저 고정한 뒤 단계적으로 확장하세요.",
          detailSlug: "slide-12-design-framework-capacity",
        },
        {
          type: "slide",
          slideNumber: 13,
          imagePath: "/images/cs-slides/stage-0/slide-13.jpg",
          title: "6대 실전 시스템 청사진 한눈에 보기",
          caption:
            "선착순 티켓팅·결제, 뉴스 피드·채팅, URL 단축기(Snowflake), 분산 Rate Limiter, 검색 자동완성·리더보드, 미디어 스트리밍을 비교합니다.",
          keyInsight:
            "서비스마다 CAP 우선순위(CP vs AP), 핵심 자료구조(Trie, ZSet, Snowflake), 주 병목이 완전히 다릅니다.",
          detailSlug: "slide-13-six-system-blueprints",
        },
        {
          type: "slide",
          slideNumber: 14,
          imagePath: "/images/cs-slides/stage-0/slide-14.jpg",
          title: "완주 전략: 원리 → 병목 인지 → 트레이드오프 선택",
          caption:
            "완벽한 아키텍처는 없습니다. 비용, 지연 시간, 정합성, 운영 복잡도 사이에서 현재 제약 조건에 맞는 최선의 선택을 내리는 것이 목표입니다.",
          keyInsight:
            "이제 Stage 1(OS/하드웨어)부터 차근차근 바닥을 다지며 올라갈 준비가 끝났습니다.",
          detailSlug: "slide-14-mastery-tradeoffs",
        },
      ],
      thinkFirst: {
        question:
          "선착순 티켓팅 시스템(정합성 최우선)과 SNS 뉴스 피드(가용성·읽기 속도 최우선)는 둘 다 대규모 트래픽을 받지만 설계 방향이 정반대입니다. CAP 관점에서 핵심 차이를 짚어볼까요?",
        hint: "중복 좌석 예매가 절대 안 되는 도메인과, 피드 반영이 1~2초 늦어도 괜찮은 도메인을 비교해 보세요.",
        answer:
          "티켓팅·결제는 **CP 성향**으로 대기열 큐(Redis/Kafka)로 유량을 직렬화하고 원장 DB + Outbox/CDC로 정합성을 끝까지 지킵니다. 반면 뉴스 피드는 **AP 성향**으로 팔로워 피드 캐시에 미리 밀어 넣되(Push), 수백만 팔로워가 있는 유명인은 읽을 때 합치는(Pull) 하이브리드 전략으로 쓰기 과부하를 피합니다.",
        backendTakeaway:
          "Stage 5에서는 이 6가지 대표 시스템을 4단계 프레임워크로 직접 해부합니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "s0-1",
      prompt: "단일 서버에서 1천만 QPS 시스템으로 커질 때 병목이 이동하는 4단계 순서를 말할 수 있는가?",
      checkHint: "OS/CPU 캐시(Stage 1) → 소켓/네트워크(Stage 2) → DB I/O·샤딩(Stage 3) → 분산 격리·정합성(Stage 4)",
    },
    {
      id: "s0-2",
      prompt: "Stage 1의 '디스크 I/O 3,000만 배 격차'가 왜 Stage 4의 'Multi-tier 캐싱'으로 이어지는지 연결할 수 있는가?",
      checkHint: "L1(0.5ns) ↔ Disk(10ms+) 격차를 CDN → Local → Redis 순으로 단계적 필터링해 DB 부하 최소화",
    },
    {
      id: "s0-3",
      prompt: "웹 서버를 Non-blocking으로 바꿨을 때 DB가 먼저 터질 수 있는 이유를 설명할 수 있는가?",
      checkHint: "입구 동시성 수용량은 늘었지만 하류 DB 커넥션 풀/디스크 I/O가 블로킹 병목으로 남기 때문",
    },
    {
      id: "s0-4",
      prompt: "DB 샤딩을 도입하는 순간 잃어버리는 RDBMS의 핵심 기능 2가지를 댈 수 있는가?",
      checkHint: "샤드 간 Join과 단일 ACID 트랜잭션(분산 트랜잭션 Saga/Outbox로 대체 필요)",
    },
    {
      id: "s0-5",
      prompt: "시스템 설계 면접에서 바로 기술을 나열하지 않고 밟아야 하는 4단계 순서를 기억하는가?",
      checkHint: "요구사항·용량 산정 → HLD(개략 설계) → LLD(상세 자료구조) → 병목 제거·확장",
    },
  ],
};
