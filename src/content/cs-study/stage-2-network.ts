import type { CsStudyArticle } from "./types";

export const stage2NetworkStudy: CsStudyArticle = {
  slug: "stage-2-network",
  episodeNumber: "02 / 06",
  stageLabel: "Stage 2 · Network & High-Performance I/O",
  title: "네트워크와 I/O: 프로토콜 진화와 고성능 소켓 아키텍처",
  subtitle:
    "패킷 캡슐화와 TCP/TLS/HTTP3 진화부터, C10K 문제를 깨뜨린 epoll 기반 Reactor 패턴과 Zero-Copy까지 — 네트워크 지연을 통제하는 백엔드 I/O의 모든 것.",
  readingMinutes: 16,
  hook: "CPU와 메모리가 아무리 빨라도 클라이언트와 서버 사이에는 수십 ms의 네트워크 왕복이 놓여 있습니다. 연결 하나를 맺는 핸드셰이크 비용, HTTP/1.1의 줄 서기 병목(HOL Blocking), 그리고 소켓 1만 개를 버티지 못해 서버가 뻗는 이유까지 커널 소켓 계층부터 뜯어봅니다.",
  learningGoals: [
    "TCP 3-Way/4-Way Handshake에서 SYN Backlog와 TIME_WAIT 고갈이 왜 장애로 이어지는지 설명할 수 있다.",
    "HTTP/1.1 → HTTP/2 → HTTP/3(QUIC)가 각각 어떤 Head-of-Line Blocking을 해결했는지 구분할 수 있다.",
    "Blocking I/O가 C10K에서 무너지는 이유와 epoll(ET/LT), Zero-Copy(sendfile), Netty Reactor 패턴의 원리를 설명할 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/cs-slides/stage-2/slide-01.jpg",
    alt: "네트워크 프로토콜 스택과 커널 epoll 기반 고성능 소켓 I/O 아키텍처",
    caption:
      "SLIDE 01 · 패킷 전송(L2~L7), 프로토콜 진화(HTTP/1.1→3), 커널 I/O 멀티플렉싱(epoll/Reactor)",
  },
  chapters: [
    {
      id: "ch1-tcp-tls",
      number: "01",
      title: "패킷의 여정과 TCP · TLS 연결 수립의 숨은 비용",
      lead: "요청이 애플리케이션 코드에 닿기 전, NIC와 커널 네트워크 스택에서는 핸드셰이크와 버퍼 제어가 먼저 일어납니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 2,
          imagePath: "/images/cs-slides/stage-2/slide-02.jpg",
          title: "패킷의 여정: L2~L7 캡슐화와 NIC → 커널 → 유저 공간",
          caption:
            "랜카드로 들어온 전기 신호는 인터럽트와 DMA를 거쳐 커널 소켓 수신 버퍼로 올라온 뒤, 시스템 콜을 통해 유저 애플리케이션 메모리로 복사됩니다.",
          keyInsight:
            "네트워크 I/O 비용의 절반은 회선 속도이고, 나머지 절반은 커널↔유저 공간 데이터 복사와 인터럽트 처리입니다.",
          detailSlug: "slide-02-packet-journey",
        },
        {
          type: "slide",
          slideNumber: 3,
          imagePath: "/images/cs-slides/stage-2/slide-03.jpg",
          title: "TCP 연결 수립(3-Way)과 종료(4-Way & TIME_WAIT)",
          caption:
            "SYN → SYN-ACK → ACK 3단계로 연결을 열고, 종료 시 먼저 FIN을 보낸 쪽은 마지막 ACK 유실 대비와 지연 패킷 처리를 위해 TIME_WAIT(2MSL)에 머뭅니다.",
          keyInsight:
            "외부 API를 매번 새 연결로 호출하면 TIME_WAIT 소켓이 쌓여 로컬 에페메랄 포트가 고갈됩니다. Keep-Alive와 커넥션 풀이 필수입니다.",
          detailSlug: "slide-03-tcp-handshake-time-wait",
        },
        {
          type: "slide",
          slideNumber: 4,
          imagePath: "/images/cs-slides/stage-2/slide-04.jpg",
          title: "TCP 흐름 제어(Sliding Window)와 혼잡 제어(Slow Start)",
          caption:
            "수신 측 버퍼를 넘치지 않게 막는 Flow Control과, 네트워크 망 폭주를 피하기 위해 CWND를 서서히 키우는 Congestion Control이 대역폭을 결정합니다.",
          keyInsight:
            "새 TCP 연결은 초기 CWND(보통 10 MSS)에서 출발하므로, 연결을 재사용하지 않으면 대역폭을 다 쓰기 전에 연결이 끝나버립니다.",
          detailSlug: "slide-04-tcp-flow-congestion",
        },
        {
          type: "slide",
          slideNumber: 5,
          imagePath: "/images/cs-slides/stage-2/slide-05.jpg",
          title: "HTTPS와 TLS 1.3: 1-RTT 핸드셰이크와 세션 재개",
          caption:
            "TLS 1.2는 2-RTT가 필요했지만 TLS 1.3은 키 교환 파라미터를 첫 패킷에 실어 1-RTT로 줄였고, 재접속 시에는 0-RTT까지 지원합니다.",
          keyInsight:
            "매 요청마다 TCP+TLS를 새로 맺으면 본 데이터 전송 전에 2~3 RTT를 허비합니다.",
          detailSlug: "slide-05-tls-13-handshake",
        },
      ],
      thinkFirst: {
        question:
          "결제 대행사(PG)로 나가는 트래픽이 갑자기 몰리자, 서버 CPU와 메모리는 여유로운데 `Cannot assign requested address` 에러가 쏟아지며 외부 API 호출이 실패했습니다. 원인은 무엇일까요?",
        hint: "HTTP 클라이언트가 매 요청마다 새 TCP 소켓을 열고 닫을 때 남는 상태를 떠올려 보세요.",
        answer:
          "HTTP Keep-Alive나 커넥션 풀 없이 매 요청마다 새 연결을 맺고 먼저 닫으면서 **TIME_WAIT 상태 소켓이 수만 개 누적**되어 로컬 에페메랄 포트(보통 32768~60999)가 고갈된 것입니다.",
        backendTakeaway:
          "외부 HTTP/gRPC 클라이언트는 반드시 Connection Pool + Keep-Alive를 켜고, `tcp_tw_reuse` 같은 커널 튜닝보다 커넥션 재사용을 우선합니다.",
      },
    },
    {
      id: "ch2-http-lb",
      number: "02",
      title: "HTTP 프로토콜의 진화와 L4/L7 로드밸런싱",
      lead: "텍스트 기반 요청 한 줄씩 기다리던 HTTP/1.1의 병목을 멀티플렉싱과 QUIC이 어떻게 깨뜨렸는지 봅니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 6,
          imagePath: "/images/cs-slides/stage-2/slide-06.jpg",
          title: "HTTP/1.1 → HTTP/2 → HTTP/3 (QUIC) 진화",
          caption:
            "HTTP/1.1은 응답 순서 보장 때문에 앞 요청이 느리면 뒤가 멈추는(HTTP HOL) 한계가 있었고, HTTP/2는 단일 TCP 위 멀티플렉싱을 도입했으나 TCP 패킷 유실 시 전체 스트림이 멈추는(TCP HOL) 문제가 남아 HTTP/3(UDP 기반 QUIC)로 넘어왔습니다.",
          keyInsight:
            "HTTP/3는 스트림별 독립 전송과 Connection ID 기반 연결 유지로 모바일 네트워크 전환(Wi-Fi ↔ 5G)에도 끊기지 않습니다.",
          detailSlug: "slide-06-http-evolution-quic",
        },
        {
          type: "slide",
          slideNumber: 7,
          imagePath: "/images/cs-slides/stage-2/slide-07.jpg",
          title: "로드밸런싱: L4 (IP/Port) vs L7 (HTTP/URL)",
          caption:
            "L4 LB는 패킷을 열어보지 않고 커널/DSR 수준에서 초고속 전달하고, L7 LB는 TLS 종료와 URL/헤더 기반 라우팅, Rate Limiting을 수행합니다.",
          keyInsight:
            "대규모 서비스는 앞단에 L4(NLB)를 두어 대량 패킷을 분산하고, 뒷단에 L7(ALB/Envoy/Nginx)을 두어 지능형 라우팅을 처리하는 2단 구성을 씁니다.",
          detailSlug: "slide-07-l4-vs-l7-load-balancing",
        },
        {
          type: "table",
          title: "HTTP/1.1 vs HTTP/2 vs HTTP/3 핵심 비교",
          headers: ["항목", "HTTP/1.1", "HTTP/2", "HTTP/3 (QUIC)"],
          rows: [
            ["전송 계층", "TCP", "TCP", "UDP + QUIC"],
            ["연결 당 동시 요청", "1개씩 순차 처리 (파이프라이닝 한계)", "단일 연결 다중 스트림 멀티플렉싱", "독립 스트림 멀티플렉싱"],
            ["HOL Blocking", "애플리케이션 계층 HOL 발생", "TCP 계층 패킷 유실 시 전체 스트림 정지", "스트림별 독립 복구로 HOL 제거"],
            ["연결 수립(TLS 포함)", "TCP + TLS (2~3 RTT)", "TCP + TLS (2~3 RTT)", "QUIC 내장 TLS 1.3 (1-RTT / 0-RTT)"],
          ],
        },
      ],
      thinkFirst: {
        question:
          "내부 마이크로서비스 간 통신에 HTTP/1.1 REST 대신 gRPC(HTTP/2)를 도입했을 때, K8s ClusterIP(L4 로드밸런싱)만 쓰면 요청이 특정 파드 1대로만 쏠리는 현상이 발생합니다. 왜일까요?",
        hint: "HTTP/2는 '하나의 긴 TCP 커넥션'을 계속 재사용합니다.",
        answer:
          "L4 로드밸런서는 **TCP 커넥션 생성 시점**에만 백엔드 파드를 고릅니다. HTTP/2(gRPC)는 커넥션 하나를 열어두고 그 위로 수만 개의 요청을 멀티플렉싱하기 때문에, 한번 연결된 파드로 모든 트래픽이 쏠립니다. 따라서 gRPC에는 요청 단위 분배를 하는 **L7 프록시(Envoy/Istio)나 클라이언트 사이드 로드밸런싱**이 필요합니다.",
        backendTakeaway:
          "HTTP/2·gRPC를 K8s에 올릴 때는 L4 Service 대신 Headless Service + 클라이언트 LB 또는 Service Mesh(L7)를 짝지어 줍니다.",
      },
    },
    {
      id: "ch3-c10k-io-models",
      number: "03",
      title: "C10K 문제와 커널 I/O 모델의 5단계 진화",
      lead: "동시 접속자 1만 명을 버티지 못했던 Thread-per-Request 모델이 어떻게 이벤트 기반 Non-blocking으로 바뀌었는지 추적합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 8,
          imagePath: "/images/cs-slides/stage-2/slide-08.jpg",
          title: "커널 소켓 버퍼와 C10K 문제의 본질",
          caption:
            "Blocking I/O에서 스레드 1개당 연결 1개를 붙이면 1만 연결 시 스레드 1만 개가 생성되어 Stack 메모리 고갈과 OS 스케줄러 컨텍스트 스위칭 폭주로 서버가 마비됩니다.",
          keyInsight:
            "대부분의 소켓은 데이터가 오길 기다리며 놀고 있습니다. 기다리는 연결마다 스레드를 묶어두는 것이 낭비의 근원입니다.",
          detailSlug: "slide-08-c10k-socket-buffer",
        },
        {
          type: "slide",
          slideNumber: 9,
          imagePath: "/images/cs-slides/stage-2/slide-09.jpg",
          title: "I/O 모델 5단계 진화: Blocking → Multiplexing → Async",
          caption:
            "select/poll은 매번 전체 FD를 커널로 복사해 O(N) 스캔했지만, epoll(Linux)과 kqueue(BSD/macOS)는 준비된 FD만 O(1)로 돌려줍니다.",
          keyInsight:
            "핵심 전환은 '스레드가 소켓을 기다리는 구조'에서 '커널이 준비된 소켓 이벤트를 스레드에게 알려주는 구조'로의 역전입니다.",
          detailSlug: "slide-09-io-models-evolution",
        },
        {
          type: "lab",
          kind: "io-model",
        },
      ],
      thinkFirst: {
        question:
          "`select()`에서 `epoll()`로 넘어가면서 동시 접속 10만 개에서도 CPU 사용률이 급감한 가장 결정적인 자료구조 변화는 무엇일까요?",
        hint: "전체 소켓 목록(N개)을 매번 검사하는지, 실제 이벤트가 발생한 소켓(K개)만 꺼내오는지 비교해 보세요.",
        answer:
          "`select`/`poll`은 호출할 때마다 10만 개의 FD 배열을 유저→커널로 복사하고 커널이 전수 스캔(O(N))했습니다. 반면 `epoll`은 커널 내부에 **Red-Black Tree**로 관심 FD를 등록해 두고, NIC 인터럽트 시 준비된 FD만 **Ready List**에 담아 O(1)로 꺼내주므로 접속자가 많아져도 활성 연결에만 비례해 비용이 듭니다.",
        backendTakeaway:
          "Nginx, Redis, Netty, Node.js(libuv)가 적은 스레드로 수만 동시 연결을 버티는 공통 엔진이 바로 `epoll`/`kqueue`입니다.",
      },
    },
    {
      id: "ch4-epoll-zerocopy-reactor",
      number: "04",
      title: "epoll(ET vs LT), Zero-Copy, 그리고 Reactor 패턴",
      lead: "고성능 네트워크 서버(Netty, Kafka, Nginx)가 커널을 극한으로 쥐어짜는 3가지 실전 기법입니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 10,
          imagePath: "/images/cs-slides/stage-2/slide-10.jpg",
          title: "epoll 동작 모드: Level-Triggered vs Edge-Triggered",
          caption:
            "LT는 버퍼에 데이터가 남아 있는 한 계속 알림을 주지만, ET는 상태가 변하는 순간 딱 한 번만 알려주므로 EAGAIN이 나올 때까지 한 번에 다 읽어야 합니다.",
          keyInsight:
            "Nginx와 Netty는 불필요한 중복 이벤트 깨우기를 줄이기 위해 Edge-Triggered(ET) 모드를 선호합니다.",
          detailSlug: "slide-10-epoll-lt-vs-et",
        },
        {
          type: "slide",
          slideNumber: 11,
          imagePath: "/images/cs-slides/stage-2/slide-11.jpg",
          title: "Zero-Copy 최적화: sendfile과 mmap",
          caption:
            "일반 파일 전송은 디스크 → 커널 버퍼 → 유저 버퍼 → 소켓 버퍼 4번 복사(4회 컨텍스트 스위칭)를 거치지만, sendfile은 유저 공간을 건너뛰어 커널 내부에서 바로 NIC로 보냅니다.",
          keyInsight:
            "Kafka 브로커가 디스크에 쌓인 메시지를 컨슈머에게 초고속으로 내보낼 수 있는 핵심 비결이 `sendfile` Zero-Copy입니다.",
          detailSlug: "slide-11-zero-copy-sendfile-mmap",
        },
        {
          type: "slide",
          slideNumber: 12,
          imagePath: "/images/cs-slides/stage-2/slide-12.jpg",
          title: "리액터(Reactor) 패턴: Netty EventLoop 아키텍처",
          caption:
            "Boss EventLoop가 연결(Accept)만 전담하고, Worker EventLoop 스레드들이 I/O 이벤트를 논블로킹으로 분담 처리합니다.",
          keyInsight:
            "EventLoop 스레드 위에서 DB 블로킹 호출이나 무거운 CPU 연산을 돌리면 해당 루프에 물린 수천 개의 연결이 함께 멈춥니다.",
          detailSlug: "slide-12-reactor-netty-eventloop",
        },
        {
          type: "code",
          title: "Netty EventLoop를 멈추지 않는 비동기 오프로딩 원칙",
          language: "java",
          code: `// 잘못된 예: EventLoop 스레드에서 직접 블로킹 DB 쿼리/외부 HTTP 호출
// -> 이 EventLoop에 배정된 다른 모든 소켓의 읽기와 쓰기가 멈춘다!
void channelRead(ChannelHandlerContext ctx, Object msg) {
    // Result r = blockingJdbcTemplate.queryForObject(...); // 절대 금지!
    // 해결: 별도 Business Executor / Virtual Thread 풀로 작업을 넘기고 즉시 반환
    businessExecutor.execute(() -> {
        Result r = blockingService.process(msg);
        ctx.writeAndFlush(r); // 응답 전송은 다시 EventLoop가 안전하게 처리
    });
}`,
          explanation:
            "WebFlux나 Netty를 쓰는데도 응답이 간헐적으로 멈춘다면, 10명 중 9명은 EventLoop 스레드 안에서 `Thread.sleep()`, 동기 JDBC, 또는 블로킹 `RestTemplate`을 호출하고 있습니다.",
        },
      ],
      thinkFirst: {
        question:
          "Kafka 브로커가 메시지를 소비자에게 전송할 때 `sendfile()` Zero-Copy가 빛을 발하는 조건은 무엇이며, 반대로 TLS 암호화가 켜지면 왜 Zero-Copy 효과가 떨어질까요?",
        hint: "암호화를 하려면 누가 평문 데이터를 읽고 암호문으로 바꿔야 할까요?",
        answer:
          "`sendfile()`은 디스크→페이지 캐시→NIC로 데이터를 가공 없이 그대로 흘려보낼 때 유저 공간 복사를 없애줍니다. 하지만 TLS 암호화는 유저 공간의 OpenSSL(또는 JDK)이 평문을 읽어 암호화한 뒤 다시 소켓 버퍼에 써야 하므로 유저 공간 복사가 다시 생깁니다(최신 리눅스의 kTLS는 커널 내 암호화로 이를 일부 우회합니다).",
        backendTakeaway:
          "Zero-Copy는 '데이터를 변형하지 않고 중계/전송만 하는 경로'(정적 파일 서빙, Kafka 브로커 전송)에서 압도적인 CPU·메모리 절감 효과를 냅니다.",
      },
    },
    {
      id: "ch5-timeouts-stage3-bridge",
      number: "05",
      title: "타임아웃과 커넥션 풀 설계 — 그리고 다음 병목(DB)으로",
      lead: "네트워크는 언제든 패킷을 삼킬 수 있습니다. 타임아웃 없는 호출은 스레드 풀을 통째로 고갈시킵니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 13,
          imagePath: "/images/cs-slides/stage-2/slide-13.jpg",
          title: "타임아웃과 커넥션 풀: Connect / Read / Pool Wait 분리",
          caption:
            "Connect Timeout(연결 수립 한계), Read/Socket Timeout(응답 대기 한계), Pool Acquisition Timeout을 모두 짧고 명확하게 잡아야 Half-Open 연결로 스레드가 말라죽지 않습니다.",
          keyInsight:
            "타임아웃 설정이 없는 외부 API 호출은 장애가 전염되는 가장 흔한 통로입니다.",
          detailSlug: "slide-13-timeouts-connection-pool",
        },
        {
          type: "slide",
          slideNumber: 14,
          imagePath: "/images/cs-slides/stage-2/slide-14.jpg",
          title: "Stage 2 → Stage 3 연결: 네트워크를 뚫고 나면 DB가 기다린다",
          caption:
            "Non-blocking I/O와 로드밸런싱으로 웹 서버가 수만 요청을 받아내면, 모든 요청은 결국 영속 데이터 저장소(Database)의 디스크 I/O와 락 앞에 모입니다.",
          keyInsight:
            "다음 Stage 3에서는 디스크 페이지, B+Tree 인덱스, MVCC와 샤딩의 내부 원리를 해부합니다.",
          detailSlug: "slide-14-stage2-to-stage3-bridge",
        },
      ],
      thinkFirst: {
        question:
          "외부 API 타임아웃을 `connectTimeout = 5초, readTimeout = 60초`로 넉넉하게 잡아뒀더니, 외부 서버가 느려졌을 때 우리 서비스 전체가 1분 만에 응답 불능에 빠졌습니다. 왜일까요?",
        hint: "초당 100개의 요청이 들어오고, 각 스레드가 응답을 60초씩 붙들고 있다면 몇 초 만에 스레드 200개가 꽉 찰까요?",
        answer:
          "초당 100요청 × 60초 대기가 겹치면 단 **2초 만에 워커 스레드 200개가 전부 외부 응답 대기**에 묶입니다. 정상적인 다른 API 요청까지 스레드를 못 얻어 서비스 전체가 마비됩니다.",
        backendTakeaway:
          "Read Timeout은 서비스 SLA에 맞춰 보통 1~3초 이내로 타이트하게 잡고, 실패가 임계치를 넘으면 Circuit Breaker로 즉시 차단(Fail-Fast)해야 합니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "s2-1",
      prompt: "TIME_WAIT 상태가 왜 필요하며, 아웃바운드 호출 시 포트 고갈을 막으려면 어떻게 해야 하는지 설명할 수 있는가?",
      checkHint: "지연 패킷/마지막 ACK 재전송 대비(2MSL) → Keep-Alive와 Connection Pool로 연결 재사용",
    },
    {
      id: "s2-2",
      prompt: "HTTP/2가 HTTP/1.1의 HOL Blocking을 해결하고도 왜 HTTP/3(QUIC)로 넘어가야 했는지 구분해 말할 수 있는가?",
      checkHint: "HTTP/2는 단일 TCP 위라 패킷 1개 유실 시 모든 스트림 정지(TCP HOL) → HTTP/3는 UDP+QUIC 독립 스트림",
    },
    {
      id: "s2-3",
      prompt: "epoll이 select/poll보다 C10K 환경에서 압도적으로 빠른 이유를 자료구조로 설명할 수 있는가?",
      checkHint: "매번 전체 FD 복사 및 O(N) 스캔 제거, RB-Tree 등록 + Ready List O(1) 반환",
    },
    {
      id: "s2-4",
      prompt: "Netty EventLoop 스레드 안에서 블로킹 DB 쿼리를 호출하면 왜 안 되는지 설명할 수 있는가?",
      checkHint: "소수의 EventLoop가 수천 개 소켓을 담당하므로 하나가 블로킹되면 연결 전체가 멈춤",
    },
    {
      id: "s2-5",
      prompt: "sendfile() Zero-Copy가 유저 공간 복사를 어떻게 없애는지 4단계→2단계로 비교해 설명할 수 있는가?",
      checkHint: "커널 페이지 캐시에서 유저 버퍼를 거치지 않고 소켓/NIC로 직접 DMA 전송",
    },
  ],
};
