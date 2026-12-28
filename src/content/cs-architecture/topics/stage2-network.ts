import type { CsTopicDetail } from "@/content/cs-architecture/types";

export const STAGE2_CS_TOPICS: CsTopicDetail[] = [
  {
    slug: "net-osi-tcp-ip-handshake",
    stageId: "stage2-network",
    code: "CS-05",
    title: "OSI 7계층과 TCP 3-Way Handshake, 흐름 제어·혼잡 제어",
    subtitle:
      "TCP 3-Way Handshake와 커널 SYN/Accept Queue, TIME_WAIT(2MSL), 그리고 CUBIC/BBR 혼잡 제어가 지연을 결정하는 원리",
    updatedAt: "2026-12-28",
    estimatedMinutes: 18,
    keyTerms: [
      {
        term: "SYN Queue vs Accept Queue",
        shortDef:
          "`SYN`만 받은 미완성 연결을 두는 커널 큐(**SYN Backlog**)와 3-Way 완료 후 애플리케이션 `accept()`를 기다리는 완성 큐(**Accept Backlog**)입니다.",
      },
      {
        term: "TIME_WAIT (2MSL)",
        shortDef:
          "먼저 `FIN`을 보낸 능동 종료 측이 마지막 `ACK` 유실 대응과 망 내 지연 패킷 소멸을 위해 약 60초(2MSL) 동안 소켓 상태를 유지하는 구간입니다.",
      },
      {
        term: "rwnd vs cwnd",
        shortDef:
          "수신측 소켓 버퍼 여유치(**`rwnd`**, 흐름 제어)와 네트워크 병목 추정치(**`cwnd`**, 혼잡 제어) 중 작은 값(`min`)이 실제 전송 윈도우가 됩니다.",
      },
      {
        term: "CUBIC vs BBR",
        shortDef:
          "패킷 유실이 발생할 때까지 창을 키우는 손실 기반 **CUBIC**과 달리, **BBR**은 RTT와 병목 대역폭을 실측해 라우터 큐잉 지연(Bufferbloat)을 억제합니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-04에서 단일 서버 내부의 스레드와 락 경합을 정리했습니다. 이제 클라이언트가 그 서버의 80·443 포트로 요청을 보낼 때, OS 커널이 TCP 3-Way Handshake로 연결을 맺고 `SYN Queue`·`Accept Queue`·`TIME_WAIT`와 혼잡 제어(`cwnd`)를 어떻게 처리하는지 쫓아갑니다.",
      toNext:
        "TCP 3-Way Handshake와 혼잡 제어 덕분에 신뢰성 있는 바이트 스트림을 얻었지만, 매번 연결마다 RTT를 소모하고 패킷 하나가 유실되면 뒤 패킷까지 멈추는 TCP Head-of-Line Blocking 한계가 남습니다. 다음 편(CS-06)에서는 이 위에 얹힌 HTTP와 TLS가 1.1 → 2 → 3(QUIC)으로 어떻게 진화했는지 살펴봅니다.",
    },
    coreAxiom:
      "TCP는 신뢰성과 순서 보장을 위해 핸드셰이크 RTT, 커널 백로그 큐, `2MSL` 소켓 점유, 그리고 보수적 전송률 제어라는 물리적 비용을 교환 조건으로 요구합니다.",
    metaphor:
      "TCP 연결은 등기우편과 같습니다. 발송 전 수신처 확인 왕복(3-Way Handshake)을 거치고, 수취인 우편함 크기(`rwnd`)와 도로 정체(`cwnd`) 중 더 좁은 기준에 맞춰 트럭을 출발시키며, 계약 종료 후에도 뒤늦게 도착할 오배송 우편물 때문에 60초간 우편함 번호(`TIME_WAIT`)를 비워둡니다.",
    sections: [
      {
        id: "tcp-handshake-queues-timewait",
        title: "3-Way Handshake, 커널 큐 병목과 TIME_WAIT 고갈",
        takeaway:
          "연결 수립은 커널 SYN/Accept 두 큐를 통과해야 끝나며, 연결 종료 시 짧은 수명의 아웃바운드 요청이 많으면 `TIME_WAIT`가 임시 포트를 고갈시킵니다.",
        steps: [
          "클라이언트가 `SYN(seq=x)`를 보내면 서버 커널은 `SYN_RCVD` 상태로 **SYN Queue**에 넣고 `SYN+ACK(seq=y, ack=x+1)`를 응답합니다.",
          "클라이언트의 마지막 `ACK`가 도착하면 커널은 연결을 **Accept Queue(`min(listen backlog, net.core.somaxconn)`)**로 옮기며, 서버 애플리케이션이 `accept()`를 호출할 때까지 여기서 대기합니다.",
          "SYN Flood 공격으로 SYN Queue가 차면 커널은 상태 저장을 건너뛰는 **SYN Cookies**를 켜고, 애플리케이션 스레드가 바빠 `accept()`가 밀리면 Accept Queue가 넘쳐 클라이언트 `SYN`이 조용히 드롭되거나 `RST`가 날아갑니다.",
          "연결 종료 시 4-Way Handshake를 먼저 시작한 능동 종료 측은 마지막 `ACK` 재전송과 이전 연결의 지연 패킷 충돌 방지를 위해 **2MSL(Linux 기본 60초)** 동안 `TIME_WAIT` 상태를 유지합니다.",
        ],
        contrast: {
          problemTitle: "매 요청 새 TCP 연결 생성 시 Port Exhaustion",
          problemDetail:
            "API 게이트웨이가 백엔드나 DB로 Keep-Alive 없이 매번 새 소켓을 열고 먼저 닫으면, 로컬 임시 포트(약 28,000개)가 60초간 `TIME_WAIT`로 묶여 신규 아웃바운드 연결이 `EADDRNOTAVAIL`로 실패합니다.",
          solutionTitle: "Connection Pooling + Keep-Alive + `tcp_tw_reuse`",
          solutionDetail:
            "HTTP/DB 커넥션 풀로 연결을 재사용해 핸드셰이크와 `TIME_WAIT` 생성을 원천 감소시키고, 부득이한 단기 연결 구간에서는 `net.ipv4.tcp_tw_reuse=1`과 `ip_local_port_range` 확장을 적용합니다.",
        },
        realWorldBridge:
          "대규모 트래픽 앞단의 Nginx/Envoy가 백엔드 업스트림과 `keepalive` 커넥션 풀을 유지하는 이유는 3-Way Handshake RTT 절약과 `TIME_WAIT` 포트 고갈 차단에 있습니다.",
      },
      {
        id: "flow-congestion-cubic-bbr",
        title: "흐름 제어(`rwnd`) vs 혼잡 제어(`cwnd` · CUBIC/BBR)",
        takeaway:
          "데이터 전송 속도는 수신자 버퍼(`rwnd`)와 네트워크 병목(`cwnd`) 중 작은 쪽에 묶이며, BBR은 손실 이전의 지연 증가 시점을 포착해 CUBIC보다 안정적인 Tail Latency를 냅니다.",
        steps: [
          "**흐름 제어(End-to-End)**는 수신자가 TCP 헤더의 `Window Size(rwnd)`로 자기 수신 버퍼의 빈 공간을 알려줘 송신자가 버퍼를 넘치게 하지 못하게 막습니다.",
          "**혼잡 제어**는 중간 라우터 큐 폭주를 막기 위해 송신자가 자체 유지하는 **`cwnd`**를 Slow Start(지수 증가) → Congestion Avoidance(선형 증가)로 조절합니다.",
          "기존 리눅스 기본 알고리즘인 **CUBIC**은 패킷 유실이 실제로 일어날 때까지 `cwnd`를 키우기 때문에, 중간 라우터 버퍼가 과도하게 쌓인 뒤에야 속도를 줄여 지연 스파이크(Bufferbloat)를 키우는 약점이 있습니다.",
          "Google이 설계한 **BBR**은 패킷 손실이 아니라 **최소 RTT(`RTprop`)와 병목 대역폭(`BtlBw`)**을 주기적으로 추정해 라우터 큐가 차기 직전 지점으로 전송 페이스를 맞춥니다.",
          "한편 작은 요청 패킷을 모아서 보내는 **Nagle 알고리즘**과 수신측 **Delayed ACK**가 맞물리면 40~200ms 멈춤이 발생하므로, API·RPC 소켓에서는 `TCP_NODELAY`를 켜서 즉시 전송합니다.",
        ],
        comparison: {
          title: "TCP 흐름 제어 vs 혼잡 제어 및 CUBIC vs BBR",
          headers: ["항목", "제어 대상 및 신호", "동작 특징 및 실무 포인트"],
          rows: [
            ["`Flow Control (rwnd)`", "수신측 소켓 버퍼 여유 공간", "TCP 헤더 Window 필드로 통지; 앱 `recv()` 지연 시 Zero Window 발생"],
            ["`CUBIC (Loss-based)`", "중간 망 패킷 손실(3-Dup ACK / RTO)", "패킷 유실 전까지 `cwnd` 확장 → 대용량 버퍼 망에서 지연 증가 가능"],
            ["`BBR (Model-based)`", "측정된 병목 대역폭(`BtlBw`)과 `minRTT`", "패킷 손실률 1~2% 모바일·원거리 망에서 CUBIC 대비 높은 처리량과 낮은 지연"],
          ],
        },
        realWorldBridge:
          "YouTube·CDN 엣지 서버와 글로벌 클라우드 간 전송 구간에서 Linux 커널 `net.ipv4.tcp_congestion_control=bbr` 전환만으로 원거리 P99 지연과 재전송률이 크게 개선됩니다.",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant C as Client
  participant S as Server Kernel
  participant App as Server App
  C->>S: 1. SYN (Enter SYN Queue)
  S-->>C: 2. SYN + ACK
  C->>S: 3. ACK (Move to Accept Queue)
  S->>App: 4. accept() returns Socket
  Note over C,S: Data Flow <= min(rwnd, cwnd)
  C->>S: 5. FIN (Active Close)
  S-->>C: 6. ACK -> FIN
  C-->>S: 7. Final ACK (Client enters TIME_WAIT 2MSL)`,
    diagramCaption:
      "3-Way Handshake는 커널 SYN Queue와 Accept Queue를 거쳐 소켓을 완성하며, 능동 종료 측은 마지막 ACK 보장을 위해 TIME_WAIT(2MSL)에 머뭅니다.",
    decisionMatrix: [
      {
        scenario: "마이크로서비스 간 짧은 HTTP/gRPC 다량 호출",
        choice: "커넥션 풀 + HTTP Keep-Alive + `TCP_NODELAY` 활성화",
        why: "매 호출마다 3-Way Handshake RTT와 Nagle+Delayed ACK 40ms 지연을 제거하고 `TIME_WAIT` 포트 고갈을 막습니다.",
        pitfall: "풀 유휴 타임아웃이 앞단 LB/방화벽 Idle Timeout보다 길면 반쪽 닫힌(Half-Open) 소켓에서 에러가 납니다.",
      },
      {
        scenario: "버스트 트래픽 시 간헐적 `connection timed out` 발생",
        choice: "`somaxconn`·`tcp_max_syn_backlog` 상향 및 앱 `accept()` 워커 점검",
        why: "Accept Queue가 넘치면 서버가 바쁘지 않아도 OS 레벨에서 신규 연결이 누락됩니다.",
        pitfall: "OS의 `somaxconn`만 늘리고 웹서버/JVM의 `backlog` 설정을 기본값(예: Tomcat 100)으로 두면 효과가 없습니다.",
      },
      {
        scenario: "모바일·원거리 크로스 리전 대용량 전송",
        choice: "혼잡 제어를 `CUBIC`에서 `BBR`(`fq` qdisc 포함)로 변경",
        why: "약한 패킷 유실 환경에서 `cwnd` 급락을 피하고 라우터 버퍼블로트를 억제합니다.",
        pitfall: "내부 초저지연 LAN에서 일부 구형 장비와 섞일 때는 트래픽 공정성(Fairness)을 사전 벤치마크해야 합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs05-queues",
        question:
          "트래픽 스파이크 때 애플리케이션 CPU는 여유 있는데 클라이언트가 `Connection Timeout`을 겪는다면 커널에서 무엇을 확인해야 하나요?",
        intent: "SYN Queue, Accept Queue(`somaxconn`), `netstat -s` 드롭 지표 진단 능력 검증",
        modelAnswer:
          "커널의 **SYN Queue**와 **Accept Queue** 오버플로우를 의심해야 합니다. 3-Way Handshake를 끝낸 연결이 Accept Queue로 들어갔는데 앱 워커가 I/O 블로킹 등으로 `accept()`를 제때 못 호출하거나 `net.core.somaxconn`·앱 `backlog` 값이 너무 작으면 큐가 꽉 찹니다. 이때 리눅스는 기본(`tcp_abort_on_overflow=0`)으로 클라이언트의 마지막 `ACK`를 무시해 클라이언트가 타임아웃에 빠집니다. `ss -lnt`의 `Recv-Q/Send-Q`와 `netstat -s | grep -i listen`의 overflow 카운터로 즉시 확인할 수 있습니다.",
        followUp:
          "SYN Queue만 공격적으로 채우는 SYN Flood에는 커널이 어떻게 대응하나요? (`tcp_syncookies=1`이 활성화되면 SYN Queue가 찼을 때 서버 메모리에 상태를 저장하지 않고 ISN에 연결 정보를 암호학적 해시로 인코딩해 `SYN+ACK`를 돌려보냅니다.)",
      },
      {
        id: "qa-cs05-timewait",
        question:
          "TCP 종료 시 `TIME_WAIT` 상태가 존재하는 2가지 이유와, 서버가 `TIME_WAIT`을 많이 갖는 게 왜 위험한지 설명하세요.",
        intent: "`2MSL` 설계 의도와 아웃바운드 임시 포트 고갈(`EADDRNOTAVAIL`) 구분",
        modelAnswer:
          "첫째, 능동 종료 측이 보낸 마지막 `ACK`가 유실되면 수동 종료 측이 `FIN`을 재전송하므로, 이를 받아 `ACK`를 다시 보내주기 위해 기다려야 합니다. 둘째, 이전 연결의 지연된 패킷이 망을 떠돌다 같은 IP·Port 조합의 새 연결에 섞이는 현상을 막기 위해 패킷 최대 생존 시간의 2배(`2MSL`) 동안 포트를 잠급니다. 참고로 수동 종료 측(클라이언트가 먼저 끊은 경우의 서버)은 `TIME_WAIT`에 빠지지 않으며, 반대로 서버가 DB/외부 API로 **아웃바운드 연결을 먼저 닫는** 구조면 로컬 임시 포트가 `TIME_WAIT`로 소진되어 신규 외부 호출이 실패합니다.",
        followUp:
          "`TIME_WAIT`를 없애려고 `tcp_tw_recycle`을 켜면 왜 문제가 되나요? (NAT 환경에서 여러 클라이언트가 같은 공인 IP를 쓰면 Timestamp가 어긋나 정상 패킷까지 드롭되므로 최신 리눅스 4.12+에서는 완전히 제거되었습니다.)",
      },
    ],
    examTraps: [
      {
        trap: "TCP 4-Way Handshake에서 서버(클라이언트 요청을 받은 쪽)에 `TIME_WAIT`가 쌓인다고 착각하는 경우",
        reason: "`TIME_WAIT`는 항상 **먼저 `FIN`을 보낸 Active Close 측**에만 남습니다. 클라이언트가 연결을 끊으면 클라이언트 측에 생깁니다.",
        fix: "서버에 `TIME_WAIT`가 수만 개 보인다면 서버가 외부 API/Redis/DB 쪽 연결을 직접 열고 먼저 끊고 있는지 확인합니다.",
      },
      {
        trap: "트래픽 지연 원인을 `rwnd`와 `cwnd` 구분 없이 뭉뚱그려 설명하는 경우",
        reason: "`rwnd`는 수신자 버퍼 보호(End-to-End 흐름 제어), `cwnd`는 중간 네트워크 망 보호(혼잡 제어)입니다.",
        fix: "패킷 캡처 시 `ZeroWindow`가 뜨면 수신 앱 지연(`rwnd`), `Dup ACK`·재전송과 창 축소가 보이면 망 혼잡(`cwnd`)입니다.",
      },
    ],
    officialDocs: [
      {
        label: "RFC 9293: Transmission Control Protocol (TCP)",
        url: "https://datatracker.ietf.org/doc/html/rfc9293",
      },
      {
        label: "Linux Kernel Networking: TCP & Sysctl Parameters",
        url: "https://docs.kernel.org/networking/ip-sysctl.html",
      },
    ],
  },
  {
    slug: "net-http-https-tls-evolution",
    stageId: "stage2-network",
    code: "CS-06",
    title: "HTTP/1.1 → HTTP/2 → HTTP/3(QUIC) 진화와 TLS 핸드셰이크",
    subtitle:
      "HTTP/1.1 파이프라이닝 한계와 HTTP/2 스트림 멀티플렉싱, TCP HOL Blocking을 깨는 HTTP/3 QUIC(0-RTT)과 TLS 1.3(1-RTT)",
    updatedAt: "2026-12-28",
    estimatedMinutes: 16,
    keyTerms: [
      {
        term: "HTTP vs TCP HOL Blocking",
        shortDef:
          "응답 순서 대기로 막히는 **HTTP/1.1 HOL Blocking**은 HTTP/2가 풀었지만, 단일 TCP 패킷 유실 시 전 스트림이 멈추는 **TCP HOL Blocking**은 HTTP/3(QUIC)가 해결합니다.",
      },
      {
        term: "Stream Multiplexing & HPACK",
        shortDef:
          "HTTP/2가 하나의 TCP 연결 위에 여러 논리 스트림을 바이너리 프레임으로 섞어 보내고 중복 헤더를 **HPACK**으로 압축하는 구조입니다.",
      },
      {
        term: "TLS 1.3 (1-RTT / 0-RTT)",
        shortDef:
          "암호 스위트 목록을 대폭 축소하고 첫 `ClientHello`에 키 교환 파라미터(`key_share`)를 실어 보내 핸드셰이크를 2-RTT에서 **1-RTT**로 단축한 보안 규격입니다.",
      },
      {
        term: "QUIC (UDP + TLS 1.3)",
        shortDef:
          "전송 계층과 암호화를 UDP 위에 통합해 연결 수립을 **1-RTT(재연결 0-RTT)**로 줄이고, 스트림별 독립 재전송과 **Connection ID** 기반 망 전환 유지를 지원합니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-05에서 TCP가 신뢰성을 보장하는 대가로 핸드셰이크 RTT와 순차 전송 제약을 만든다는 점을 확인했습니다. 웹 서비스는 이 위에 암호화(TLS)와 요청/응답 규격(HTTP)을 올려야 하므로 지연이 배로 늘어납니다. HTTP와 TLS가 이 병목을 어떻게 단계적으로 걷어냈는지 짚어봅니다.",
      toNext:
        "HTTP/3와 TLS 1.3으로 단일 클라이언트-서버 구간의 왕복 비용을 크게 줄였습니다. 하지만 실제 운영 환경에서는 수많은 클라이언트가 도메인 이름으로 진입해 여러 백엔드 서버로 분산되어야 하며, 서버 한 대도 수만 개의 동시 소켓을 버텨야 합니다. 다음 편(CS-07)에서는 DNS, L4/L7 로드밸런서, 그리고 커널 `epoll`/`kqueue`를 다룹니다.",
    },
    coreAxiom:
      "HTTP의 진화 역사는 애플리케이션과 암호화 계층의 왕복(RTT)과 줄 세우기(Head-of-Line Blocking)를 한 겹씩 벗겨낸 과정이며, HTTP/3에서는 결국 TCP 커널 제약 자체를 벗어나 UDP 위 QUIC으로 재구축했습니다.",
    metaphor:
      "HTTP/1.1은 1차선 톨게이트(앞 차가 계산 끝날 때까지 뒷 차 정지), HTTP/2는 1차선 도로를 여러 물류 트럭이 택배 상자(프레임)를 쪼개 번갈아 달리는 방식(단, 도로에 돌이 하나 떨어지면 전 차선 정지), HTTP/3(QUIC)는 각 트럭이 독립 차선(UDP 스트림)을 타고 번호표(Connection ID)를 달아 와이파이에서 LTE로 도로를 바꿔도 멈추지 않는 체계입니다.",
    sections: [
      {
        id: "http-evolution-hol",
        title: "HTTP/1.1 → HTTP/2 → HTTP/3(QUIC)의 병목 해소",
        takeaway:
          "HTTP/2는 단일 TCP 연결 위 멀티플렉싱으로 동시 연결 수를 줄였지만, 패킷 손실률이 높은 모바일 망에서는 TCP HOL Blocking 때문에 HTTP/3(QUIC)이 유리해집니다.",
        steps: [
          "**HTTP/1.1**은 하나의 TCP 연결에서 요청과 응답이 1:1 순차(FIFO)로 묶여 있어, 앞 요청 처리가 느리면 뒤 요청이 대기하는 **HTTP HOL Blocking**이 발생합니다. 브라우저가 도메인당 TCP 연결을 6개씩 여는 우회책을 썼지만 TLS·소켓 비용이 급증했습니다.",
          "**HTTP/2**는 텍스트 대신 **바이너리 프레임과 스트림 ID**를 도입해 하나의 TCP 연결 위에 수백 개 요청·응답을 동시에 인터리빙하고, 반복 헤더를 **HPACK**으로 압축해 대역폭을 아꼈습니다(gRPC의 기반).",
          "그러나 HTTP/2도 하부가 **단일 TCP 바이트 스트림**이므로 패킷 1개가 유실되면 무관한 다른 스트림의 프레임까지 커널 소켓 버퍼에서 순번을 기다리며 멈추는 **TCP HOL Blocking**을 피하지 못합니다.",
          "**HTTP/3(QUIC)**는 UDP 위에서 전송·신뢰성·암호화(TLS 1.3 내장)를 직접 구현해, 스트림 A의 패킷이 유실돼도 스트림 B·C는 즉시 애플리케이션에 전달합니다. 또한 IP가 바뀌는 모바일 환경에서도 4-tuple(IP/Port) 대신 **Connection ID**로 연결을 유지합니다.",
        ],
        comparison: {
          title: "HTTP 버전별 전송 구조와 병목 특성 비교",
          headers: ["프로토콜", "전송 기반 및 다중화", "남은 제약 / 실무 활용"],
          rows: [
            ["`HTTP/1.1`", "TCP, Keep-Alive 순차 요청 (연결당 1요청)", "HTTP HOL Blocking → 6개 병렬 소켓·도메인 샤딩 필요"],
            ["`HTTP/2`", "단일 TCP 위 스트림 멀티플렉싱 + HPACK", "패킷 유실 시 전 스트림 멈춤(TCP HOL); 내부 gRPC·CDN 백엔드 표준"],
            ["`HTTP/3 (QUIC)`", "UDP + QUIC 독립 스트림 + QPACK + TLS 1.3", "UDP 방화벽 차단 시 HTTP/2 폴백 필수; 유저 공간 암호화로 CPU 비용 소폭 증가"],
          ],
        },
        realWorldBridge:
          "gRPC는 HTTP/2 멀티플렉싱과 Protobuf 바이너리 직렬화를 활용하지만, 데이터센터 내부망이 아닌 외부 모바일 클라이언트 연동에서는 패킷 손실 시 TCP HOL Blocking이 튀지 않도록 커넥션 풀 관리나 엣지 HTTP/3 종료(Termination)를 검토합니다.",
      },
      {
        id: "tls-handshake-0rtt",
        title: "TLS 1.2 vs TLS 1.3 핸드셰이크와 0-RTT 재개",
        takeaway:
          "TLS 1.3은 구식 암호를 버리고 첫 비행(Flight)에 키 합의 값을 실어 보내 1-RTT로 암호화 채널을 열며, QUIC과 결합 시 첫 패킷부터 요청을 실을 수 있습니다.",
        steps: [
          "HTTPS 통신에서는 먼저 TCP 연결을 맺은 뒤 **TLS Handshake**로 서버 신원(X.509 인증서 체인 + CA 서명)을 검증하고 대칭키(AES-GCM/ChaCha20)를 합의해야 합니다.",
          "**TLS 1.2**는 암호 스위트 협상(1-RTT) 후 키 교환(1-RTT)까지 총 **2-RTT**(TCP 포함 3-RTT)가 필요했고, 전방 비밀성(PFS) 없는 정적 RSA 키 교환 같은 취약 옵션이 남아 있었습니다.",
          "**TLS 1.3(RFC 8446)**은 PFS가 보장되는 ECDHE 키 교환만 남기고 클라이언트가 `ClientHello`에 예상 키 공유 값(`key_share`)을 바로 담아 보내 **1-RTT** 만에 핸드셰이크를 끝냅니다.",
          "이전에 방문해 세션 티켓(PSK)을 받은 클라이언트는 **0-RTT Early Data**로 핸드셰이크 완료 전 첫 패킷에 HTTP 요청을 실어 보낼 수 있습니다. 단, 0-RTT 패킷은 공격자가 가로채 다시 보내는 **Replay Attack**에 노출되므로 `GET`처럼 **멱등성(Idempotent)**이 보장된 조회 요청에만 허용해야 합니다.",
        ],
        contrast: {
          problemTitle: "TLS 1.2 + TCP의 무거운 초기 연결 (3-RTT)",
          problemDetail:
            "TCP(1-RTT) + TLS 1.2(2-RTT) + HTTP(1-RTT)로 첫 응답까지 최소 4-RTT가 걸려, RTT 100ms 모바일 환경에서는 400ms 이상 백지 상태가 이어집니다.",
          solutionTitle: "HTTP/3 + TLS 1.3 통합 핸드셰이크 (1-RTT / 0-RTT)",
          solutionDetail:
            "QUIC이 전송 연결과 TLS 1.3 키 교환을 한 번의 1-RTT 왕복으로 합치고, 재연결 시에는 PSK 기반 0-RTT로 즉시 첫 요청을 처리합니다.",
        },
        realWorldBridge:
          "실무에서는 클라이언트-CDN/ALB 구간에 HTTP/3 + TLS 1.3을 적용해 모바일 첫 바이트 시간(TTFB)을 단축하고, TLS 종료 이후의 내부 프라이빗 백엔드 구간은 안정적인 HTTP/2·gRPC 커넥션 풀로 넘기는 이중 구성을 많이 씁니다.",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant C as Client
  participant S as Server (Edge/LB)
  Note over C,S: HTTP/2 + TLS 1.3 = TCP(1-RTT) + TLS(1-RTT)
  C->>S: TCP SYN
  S-->>C: TCP SYN+ACK
  C->>S: TCP ACK + TLS ClientHello (key_share)
  S-->>C: ServerHello (key_share) + Cert + Finished
  Note over C,S: HTTP/3 (QUIC) = Combined 1-RTT (or 0-RTT with PSK)
  C->>S: QUIC Initial + ClientHello (+ Early Data if 0-RTT)
  S-->>C: Handshake + Encrypted Response`,
    diagramCaption:
      "TLS 1.3은 키 교환을 1-RTT로 줄였고, QUIC은 TCP와 TLS 1.3 핸드셰이크를 하나로 합쳐 초기 연결 지연을 최소화합니다.",
    decisionMatrix: [
      {
        scenario: "모바일 앱·글로벌 B2C 엣지 구간(손실률 존재)",
        choice: "CDN/ALB 앞단 HTTP/3(QUIC) + `Alt-Svc` 헤더로 HTTP/2 폴백",
        why: "핸드셰이크 RTT 단축, TCP HOL 제거, 와이파이↔셀룰러 전환 시 Connection ID 유지 효과가 큽니다.",
        pitfall: "기업 방화벽이 UDP 443을 막는 경우가 있으므로 반드시 TCP 기반 HTTP/2 폴백을 유지해야 합니다.",
      },
      {
        scenario: "TLS 1.3 0-RTT Early Data 활성화 여부",
        choice: "`GET`/`HEAD` 등 안전한 멱등 조회에만 허용, 결제·주문 `POST` 차단",
        why: "0-RTT 데이터는 핸드셰이크 완전 검증 전에 도착해 네트워크 레벨 재전송(Replay) 공격이 가능합니다.",
        pitfall: "애플리케이션에서 멱등성 키 검증 없이 상태 변경 API에 0-RTT를 열어두면 중복 결제가 터집니다.",
      },
      {
        scenario: "내부 마이크로서비스 간 저지연 RPC 통신",
        choice: "gRPC (HTTP/2 + Protobuf + mTLS 커넥션 풀)",
        why: "데이터센터 내부망은 패킷 손실률이 극히 낮아 TCP HOL 영향이 적고 커널 TCP 오프로드(TSO/GRO) 효율이 좋습니다.",
        pitfall: "L4 로드밸런서만 두면 단일 장기 HTTP/2 TCP 연결이 한 Pod에만 고정되므로 L7 gRPC LB나 클라이언트 사이드 LB가 필요합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs06-h2-vs-h3",
        question:
          "HTTP/2가 멀티플렉싱을 지원하는데도 왜 HTTP/3가 UDP 기반 QUIC으로 갈아탔나요?",
        intent: "HTTP HOL Blocking과 전송 계층 TCP HOL Blocking의 명확한 구분 검증",
        modelAnswer:
          "HTTP/2는 하나의 TCP 연결 위에서 여러 스트림을 섞어 보내 **애플리케이션 계층의 HOL Blocking**은 풀었습니다. 하지만 커널의 TCP는 모든 바이트를 단일 순서 스트림으로 취급하기 때문에, 1번 스트림에 속한 패킷 하나만 유실돼도 커널 수신 버퍼가 뒤따라온 2·3번 스트림의 데이터까지 애플리케이션에 올려주지 않고 멈추는 **TCP HOL Blocking**이 생깁니다. HTTP/3는 UDP 위에 QUIC을 올려 스트림별로 독립된 순서·재전송 상태를 관리함으로써 패킷 유실 영향이 해당 스트림에만 머물게 했습니다.",
        followUp:
          "그렇다면 왜 TCP 자체를 고치지 않고 UDP 위에 새로 만들었나요? (수억 대의 기존 OS 커널과 중간 라우터·방화벽·NAT 장비(Middlebox)가 기존 TCP 헤더 규칙 외의 변경을 드롭하기 때문에, 사실상 인터넷 전체 장비를 통과할 수 있는 UDP 위에 유저 공간 프로토콜로 구현했습니다.)",
      },
      {
        id: "qa-cs06-h2-l4lb",
        question:
          "내부 gRPC(HTTP/2) 서비스 앞단에 L4 로드밸런서만 두면 트래픽 분산이 한쪽으로 쏠리는 이유는 무엇인가요?",
        intent: "HTTP/2 연결 다중화와 L4 커넥션 단위 라우팅의 충돌 이해 확인",
        modelAnswer:
          "L4 로드밸런서는 TCP 연결이 처음 맺어질 때(SYN) 한 번만 백엔드 서버를 고르고, 이후 그 TCP 연결 위의 모든 패킷을 같은 서버로 보냅니다. HTTP/1.1은 요청마다 새 연결을 자주 맺지만, HTTP/2와 gRPC는 클라이언트 하나가 단일 장기 TCP 커넥션을 유지한 채 수천 건의 RPC 요청을 멀티플렉싱합니다. 따라서 오토스케일링으로 서버가 2대에서 10대로 늘어나도 기존 연결들은 초기 2대에 계속 꽂혀 부하 불균형이 발생합니다.",
        followUp:
          "어떻게 해결하나요? (Envoy·ALB 같은 L7 gRPC 프록시를 두어 요청(Stream) 단위로 재분배하거나, 클라이언트 측 DNS/xDS 기반 라운드로빈 및 `MaxConnectionAge` 설정을 씁니다.)",
      },
    ],
    examTraps: [
      {
        trap: "QUIC은 UDP 기반이므로 신뢰성과 순서 보장이 없다고 오해하는 경우",
        reason: "UDP는 최소 전달 틀만 제공할 뿐, 신뢰성·재전송·혼잡 제어(CUBIC/BBR)·암호화(TLS 1.3)를 **QUIC 프로토콜 내부에서 스트림별로 완벽히 수행**합니다.",
        fix: "HTTP/3는 비신뢰성 통신이 아니라 TCP의 커널 제약을 우회한 신뢰성 있는 암호화 전송 규격입니다.",
      },
      {
        trap: "HTTPS 인증서 검증 시 서버가 CA에 매번 실시간 네트워크 요청을 날려 검증한다고 생각하는 경우",
        reason: "검증은 클라이언트가 내장한 루트 CA 공개키로 인증서 전자서명을 로컬 연산해 확인하며, 폐기 여부 확인(OCSP)도 성능을 위해 서버가 응답을 붙여 보내는 **OCSP Stapling**을 씁니다.",
        fix: "TLS 핸드셰이크 병목에서 외부 CA 조회 지연을 걱정하기보다 인증서 체인 크기와 `key_share` 1-RTT 여부를 점검합니다.",
      },
    ],
    officialDocs: [
      {
        label: "RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3",
        url: "https://datatracker.ietf.org/doc/html/rfc8446",
      },
      {
        label: "RFC 9114: HTTP/3 (QUIC)",
        url: "https://datatracker.ietf.org/doc/html/rfc9114",
      },
    ],
  },
  {
    slug: "net-dns-loadbalancer-io-multiplexing",
    stageId: "stage2-network",
    code: "CS-07",
    title: "DNS, L4/L7 로드밸런서와 커널 I/O 멀티플렉싱(epoll/kqueue)",
    subtitle:
      "DNS TTL·Anycast 라우팅, L4 DSR vs L7 프록시 분산, 그리고 Thread-per-Request 한계를 깨는 epoll/kqueue 논블로킹 이벤트 루프",
    updatedAt: "2026-12-28",
    estimatedMinutes: 20,
    keyTerms: [
      {
        term: "DNS TTL & Anycast",
        shortDef:
          "도메인 IP 응답의 캐시 수명(**TTL**)과 여러 리전의 POP가 동일 공인 IP를 광고해 BGP로 가장 가까운 노드가 응답하는 **Anycast** 라우팅입니다.",
      },
      {
        term: "L4 DSR vs L7 Proxy",
        shortDef:
          "패킷 IP/MAC만 바꿔 보내고 응답은 백엔드가 클라이언트에 직접 쏘는 **L4 DSR**과, TCP/TLS를 종단해 URL·헤더 기반으로 라우팅하는 **L7 프록시**입니다.",
      },
      {
        term: "C10K & Blocking I/O 한계",
        shortDef:
          "동시 연결 1만 개를 요청당 OS 스레드로 받으면 스택 메모리(수십 GB)와 스케줄링 컨텍스트 스위칭 비용으로 서버가 무너지는 문제입니다.",
      },
      {
        term: "`epoll` / `kqueue` (O(1) Ready List)",
        shortDef:
          "모든 소켓을 매번 전수 스캔(`select/poll`, O(N))하지 않고, 커널이 I/O 준비가 완료된 소켓 FD만 이벤트 큐(`rdllist`)에 담아 O(1)로 꺼내 쓰는 기법입니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-06에서 프로토콜 레벨의 왕복 지연과 HOL Blocking 개선을 봤습니다. 이제 트래픽이 데이터센터 앞단에 도달해 DNS와 L4/L7 로드밸런서를 거쳐 서버 커널에 닿을 때, 단일 서버가 수만 개 소켓을 스레드 폭발 없이 처리하는 I/O 멀티플렉싱 구조를 연결해 봅니다.",
      toNext:
        "Stage 2에서 패킷이 네트워크를 건너 애플리케이션 소켓까지 효율적으로 도달하는 경로를 완성했습니다. 이제 애플리케이션이 처리한 상태를 영속화해야 하며, 다시 디스크 I/O와 수백만 행 탐색이라는 병목이 기다립니다. 다음 편(CS-08)부터 Stage 3로 들어가 DB의 B+Tree 인덱스와 실행 계획을 파헤칩니다.",
    },
    coreAxiom:
      "대규모 동시 접속 서버의 확장성은 앞단(DNS·L4 DSR·L7)에서의 무상태 분산과, 서버 커널 내부(`epoll`·`kqueue`)에서 유휴 소켓을 스레드 없이 감시하는 이벤트 기반 I/O 분리에 달려 있습니다.",
    metaphor:
      "과거 `select/poll`이 손님 1만 명 테이블을 웨이터가 매번 처음부터 끝까지 돌아다니며 '주문하시겠어요?'라고 묻는 방식이라면, `epoll`은 손님이 테이블 벨을 누를 때만 카운터 전광판(`Ready List`)에 번호가 뜨고 웨이터(Event Loop)가 불 켜진 테이블만 찾아가는 방식입니다.",
    sections: [
      {
        id: "dns-l4-dsr-l7-proxy",
        title: "DNS 계층 라우팅과 L4 DSR vs L7 프록시 분산",
        takeaway:
          "대역폭 병목이 크고 패킷만 빠르게 넘겨야 하면 L4 DSR을, TLS 종료·경로 분기·레이트 리미트가 필요하면 L7 리버스 프록시를 앞단에 배치합니다.",
        steps: [
          "사용자가 도메인을 입력하면 로컬 OS 캐시 → ISP Recursive Resolver → Root → TLD(`.com`) → Authoritative NS 순으로 IP를 찾으며, 응답은 **TTL** 동안 캐시됩니다.",
          "DNS의 TTL을 무작정 짧게 잡으면 장애 시 페일오버는 빨라지지만 DNS 질의 폭주와 캐시 미스 지연이 늘고, 길게 잡으면 구 서버 IP가 클라이언트·JVM 캐시(`networkaddress.cache.ttl`)에 오래 남습니다. 글로벌 CDN·DNS는 **Anycast**로 가장 가까운 엣지 POP로 트래픽을 유도합니다.",
          "**L4 로드밸런서(NAT / DSR)**는 TCP/UDP 포트 수준에서만 동작합니다. 특히 **DSR(Direct Server Return)**은 인바운드 요청만 LB를 통과해 목적지 MAC만 바꿔 백엔드에 넘기고, 용량이 큰 아웃바운드 응답은 백엔드가 loopback VIP를 달아 클라이언트로 직접 쏘므로 LB가 대역폭 병목이 되지 않습니다.",
          "**L7 로드밸런서(Nginx, Envoy, ALB)**는 클라이언트와 TCP/TLS를 한 번 끊고 HTTP 헤더·URL·쿠키를 해석해 백엔드 풀로 새 요청을 보냅니다. 세밀한 카나리 배포, Rate Limiting, gRPC 요청 분산이 가능하지만 CPU와 메모리 비용이 큽니다.",
        ],
        comparison: {
          title: "L4 Load Balancer (NAT/DSR) vs L7 Reverse Proxy",
          headers: ["비교 축", "L4 Load Balancer (DSR 중심)", "L7 Reverse Proxy (ALB/Nginx/Envoy)"],
          rows: [
            ["검사 계층 및 단위", "L3/L4 IP·Port, 패킷·커넥션 단위 포워딩", "L7 HTTP/gRPC 메시지 단위 종료 및 재전송"],
            ["응답 트래픽 경로", "DSR 시 백엔드 → 클라이언트 직행 (LB 부하 최소)", "항상 프록시 경유 (TLS 복호화·WAF·압축 가능)"],
            ["적합한 위치", "초고대역폭 앞단 진입점, L7 프록시 클러스터 앞단", "API Gateway, 경로 기반 라우팅, HTTP/2 요청 분산"],
          ],
        },
        realWorldBridge:
          "대규모 프로덕션에서는 흔히 **Anycast DNS → L4 DSR 클러스터 → L7 Envoy/ALB 계층 → 애플리케이션 서버**의 2단 로드밸런싱으로 대역폭 확장성과 세밀한 L7 제어를 동시에 챙깁니다.",
      },
      {
        id: "io-multiplexing-epoll-kqueue",
        title: "C10K 문제와 논블로킹 `epoll`/`kqueue` 이벤트 루프",
        takeaway:
          "커널이 FD 상태를 레드-블랙 트리와 준비 리스트로 관리해 주면, 단 몇 개의 이벤트 루프 스레드만으로 수십만 개의 유휴·활성 소켓을 다룰 수 있습니다.",
        steps: [
          "전통적 **Blocking I/O + Thread-per-Request** 모델은 소켓 `read()`가 데이터를 기다리는 동안 커널 스레드가 잠들어(Sleep), 동시 접속 1만 개만 넘어도 스택 메모리(1MB×10,000=10GB)와 스케줄링 전환으로 서버가 버티지 못합니다.",
          "초기 다중화 API인 `select`·`poll`은 단일 스레드로 여러 소켓을 보긴 했지만, 호출할 때마다 전체 FD 배열을 유저→커널로 복사하고 커널이 O(N) 전수 검사를 해야 했습니다.",
          "리눅스 **`epoll`**(macOS/BSD **`kqueue`**)은 커널 메모리에 관심 FD를 **Red-Black Tree**로 한 번만 등록(`epoll_ctl`)해 두고, NIC 인터럽트로 데이터가 도착하면 콜백으로 해당 FD만 **Ready List(`rdllist`)**에 추가합니다.",
          "`epoll_wait()`는 준비된 `M`개의 FD만 O(1)에 가깝게 꺼내 주므로 전체 연결 수가 10만 개여도 활성 소켓만 처리합니다. 단, Edge-Triggered(`EPOLLET`) 모드에서는 한 번 알림이 온 뒤 버퍼에 남은 데이터를 `EAGAIN`이 나올 때까지 끝까지 읽어야 이벤트를 놓치지 않습니다.",
        ],
        contrast: {
          problemTitle: "Blocking Thread-per-Request & `select/poll` O(N) 스캔",
          problemDetail:
            "WebSocket·SSE처럼 연결은 5만 개지만 실제 말 거는 소켓은 100개뿐일 때, 스레드 5만 개를 띄우거나 매 틱마다 5만 개 FD를 순회해 CPU와 RAM이 소진됩니다.",
          solutionTitle: "`epoll` / `kqueue` + Non-blocking Event Loop",
          solutionDetail:
            "소켓 감시는 커널 `epoll` Ready List에 맡기고 코어 수만큼의 이벤트 루프 스레드(Netty, Node.js, Nginx)만 돌려 활성 이벤트만 논블로킹으로 처리합니다.",
        },
        realWorldBridge:
          "Netty·Nginx·Redis가 코어 수 이하의 소수 스레드로 수십만 연결을 처리하는 핵심이 `epoll`이며, 이벤트 루프 스레드 안에서 블로킹 DB 드라이버(JDBC)나 긴 동기 연산을 호출하면 전체 소켓 처리가 멈추므로 별도 워커 풀이나 비동기 R2DBC로 격리해야 합니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  User["Client"] -->|"DNS Anycast"| L4["L4 Load Balancer (DSR)"]
  L4 -->|"TCP Packet"| L7["L7 Proxy (Envoy/Nginx)"]
  L7 -->|"Thousands of Sockets"| Kernel["Linux Kernel epoll"]
  subgraph AppServer["App Server (Event Loop)"]
    Kernel -->|"epoll_ctl (RB-Tree)"| Wait["NIC Interrupt -> Ready List"]
    Wait -->|"epoll_wait O(1)"| Loop["Non-blocking Worker (Cores)"]
  end`,
    diagramCaption:
      "DNS와 L4 DSR·L7 프록시를 거쳐 서버 커널에 도달한 수만 개 소켓은 epoll Ready List를 통해 소수의 논블로킹 이벤트 루프로 전달됩니다.",
    decisionMatrix: [
      {
        scenario: "동영상·파일 다운로드 등 대용량 아웃바운드 트래픽 분산",
        choice: "L4 DSR (Direct Server Return)",
        why: "응답 패킷이 LB를 되돌아 나가지 않아 LB 대역폭·NAT 테이블 병목이 사라집니다.",
        pitfall: "백엔드 서버마다 loopback 인터페이스에 VIP를 설정하고 ARP 응답을 막는 커널 튜닝(`arp_ignore/arp_announce`)이 필요합니다.",
      },
      {
        scenario: "API 경로 라우팅, JWT 인증, 카나리 트래픽 분할",
        choice: "L7 Reverse Proxy (ALB / Envoy / Nginx)",
        why: "HTTP 헤더·경로를 읽어 백엔드별로 정교하게 라우팅하고 TLS를 중앙 종료할 수 있습니다.",
        pitfall: "L7 프록시 장애나 CPU 포화가 전체 서비스 입구를 막으므로 오토스케일링과 Keep-Alive 튜닝이 필수입니다.",
      },
      {
        scenario: "WebSocket 채팅·API 게이트웨이 등 고동시성 I/O 서버",
        choice: "`epoll`/`kqueue` 기반 논블로킹(Netty/WebFlux/Go) + 블로킹 격리",
        why: "수만 개의 유휴 커넥션을 최소 메모리와 문맥 전환으로 유지합니다.",
        pitfall: "이벤트 루프 스레드에서 `Thread.sleep`이나 동기 JDBC 호출을 하면 해당 코어의 모든 연결이 프리징됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs07-select-epoll",
        question:
          "`select`/`poll`과 비교해 `epoll`이 C10K(수만 동시 접속) 문제를 해결할 수 있었던 커널 내부 구조 차이는 무엇인가요?",
        intent: "유저-커널 FD 복사 비용, O(N) 순회 vs 콜백 기반 Ready List(O(1)) 이해 확인",
        modelAnswer:
          "`select`와 `poll`은 `wait`를 호출할 때마다 감시할 전체 FD 목록을 유저 공간에서 커널로 매번 복사하고, 커널도 모든 FD를 처음부터 끝까지 O(N)으로 순회하며 이벤트 여부를 검사해야 합니다. 반면 `epoll`은 `epoll_ctl`로 커널 내 Red-Black Tree에 소켓을 한 번만 등록해 두고, 각 소켓에 커널 콜백을 붙여 데이터가 도착한 소켓만 **Ready List(`rdllist`)**에 밀어 넣습니다. 덕분에 `epoll_wait`는 전체 연결 수(N)와 무관하게 실제 이벤트가 발생한 M개만 O(1)로 반환합니다.",
        followUp:
          "`epoll`의 Level-Triggered(LT)와 Edge-Triggered(ET) 모드의 차이는 무엇인가요? (LT는 읽을 데이터가 남아 있으면 계속 알림을 주지만, ET는 상태 변화 시 한 번만 알리므로 `EAGAIN`이 나올 때까지 버퍼를 끝까지 비워야 합니다.)",
      },
      {
        id: "qa-cs07-dns-jvm-dsr",
        question:
          "백엔드 서버 IP가 오토스케일링이나 Blue-Green으로 바뀌었는데도 클라이언트가 계속 죽은 구 서버로 접속하는 원인과 해결책은?",
        intent: "DNS TTL, OS/JVM DNS 캐시, 클라이언트 커넥션 풀 수명 관리 이해 검증",
        modelAnswer:
          "크게 두 가지 캐시 계층 때문입니다. 첫째, DNS 레코드의 **TTL**이 길거나 JVM처럼 과거 버전에서 `networkaddress.cache.ttl`을 영구/장기 캐시해 IP 갱신을 늦게 반영하는 경우입니다. 둘째, DNS IP가 바뀌었더라도 이미 HTTP/2·gRPC 커넥션 풀에 열려 있는 기존 TCP 소켓이 서버 종료 전까지 계속 구 IP로 붙어 있는 경우입니다. 실무에서는 DNS TTL을 30~60초로 적절히 낮추고, LB 고정 DNS 뒤에 서버를 두며, 클라이언트 커넥션 풀에 최대 수명(`maxLifetime`)과 Graceful Shutdown(LB Health Check Fail 후 Drain 대기)을 함께 둡니다.",
        followUp:
          "L4 DSR 구조에서 백엔드 서버를 내릴 때 클라이언트와 서버가 직접 통신 중이었다면 Graceful Drain을 어떻게 처리하나요? (LB에서 헬스체크를 내려 신규 SYN 유입만 끊고, 기존에 맺어진 연결의 응답은 백엔드가 계속 직접 내보낸 뒤 일정 Drain 시간 후 프로세스를 종료합니다.)",
      },
    ],
    examTraps: [
      {
        trap: "논블로킹(`epoll`)을 쓰면 CPU 바운드 연산 속도까지 빨라진다고 생각하는 경우",
        reason: "`epoll`은 I/O 대기 시간을 스레드 점유 없이 겹쳐서(Multiplexing) 처리할 뿐, 단일 요청의 CPU 연산 자체를 가속하지는 않습니다.",
        fix: "무거운 CPU 연산이 이벤트 루프에 들어오면 워커 스레드 풀로 넘겨 다른 소켓의 I/O 응답성이 죽지 않게 보호합니다.",
      },
      {
        trap: "L4 DSR 환경에서 LB가 HTTP 헤더를 읽고 라우팅할 수 있다고 가정하는 경우",
        reason: "DSR은 LB가 TCP 연결을 종단(Terminate)하지 않고 IP/MAC만 바꿔 패킷을 토스하며 응답도 받지 않으므로 L7 페이로드를 해석할 수 없습니다.",
        fix: "URL 경로 기반 라우팅이나 TLS 오프로딩이 필요하면 L7 프록시 계층을 반드시 거쳐야 합니다.",
      },
    ],
    officialDocs: [
      {
        label: "Linux Man Pages: epoll(7) — I/O Event Notification Facility",
        url: "https://man7.org/linux/man-pages/man7/epoll.7.html",
      },
      {
        label: "Envoy Proxy Architecture & Load Balancing Overview",
        url: "https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/upstream/load_balancing/overview",
      },
    ],
  },
];
