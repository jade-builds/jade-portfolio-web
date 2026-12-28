import type { StudyTopicDetail } from "@/content/study-hub/types";

export const STAGE2_CS_TOPICS: StudyTopicDetail[] = [
  {
    slug: "net-osi-tcp-ip-handshake",
    stageId: "stage2-network",
    title: "OSI 7계층과 TCP 3-Way Handshake, 흐름 제어·혼잡 제어",
    subtitle:
      "계층별 캡슐화·TCP 상태 머신(SYN Backlog, TIME_WAIT)과 슬라이딩 윈도우·CUBIC/BBR 혼잡 제어까지",
    updatedAt: "2026-12-28",
    estimatedMinutes: 40,
    summaryPoints: [
      {
        label: "OSI 7계층과 TCP/IP 캡슐화",
        text: "데이터는 송신 시 **Application → TCP(Segment) → IP(Packet) → Ethernet(Frame)** 순으로 헤더를 덧붙여(캡슐화) 전송되며, 각 계층의 책임을 분리해 하위 매체 변경이 상위 프로토콜에 영향을 주지 않도록 설계되었습니다.",
      },
      {
        label: "3-Way / 4-Way Handshake와 커널 큐",
        text: "3-Way Handshake는 양방향 시퀀스 번호 동기화와 **SYN Queue / Accept Queue** 적재를 수행하며, 종료 시 4-Way Handshake의 **`TIME_WAIT`(`2MSL`)** 상태가 지연 패킷 오인식과 포트 재사용 충돌을 막습니다.",
      },
      {
        label: "흐름 제어(rwnd) vs 혼잡 제어(cwnd)",
        text: "수신자 버퍼 보호를 위한 **Sliding Window(`rwnd`)**와 네트워크 망 과부하 방지를 위한 **Congestion Window(`cwnd`)** 중 최솟값(`min(rwnd, cwnd)`)으로 실제 전송량을 결정합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "osi-tcp-ip-encapsulation",
        term: "계층별 캡슐화와 TCP vs UDP",
        englishTerm: "Network Layering & Transport Protocols",
        oneLineDef:
          "통신 과정을 독립된 프로토콜 계층으로 추상화한 OSI/TCP-IP 모델과, 전송 계층에서 신뢰성(TCP) vs 저지연(UDP)을 가르는 설계 선택입니다.",
        whyItExists:
          "물리 계층(광케이블, Wi-Fi)이나 라우팅 방식이 바뀌어도 애플리케이션 HTTP 코드는 수정 없이 동작할 수 있는 모듈성을 확보하기 위함입니다.",
        howItWorks: [
          "**L2 Data Link (MAC)**: 동일 서브넷 내 스위치 포워딩과 ARP 기반 MAC 주소 매핑을 담당하며 MTU(보통 1500B) 단위로 프레임을 전송합니다.",
          "**L3 Network (IP)**: 패킷에 출발지/목적지 IP를 붙여 라우터 간 최적 경로(BGP/OSPF)로 Best-Effort 전달을 수행하며 단편화(Fragmentation)를 피하기 위해 Path MTU Discovery를 씁니다.",
          "**L4 Transport (TCP/UDP)**: 포트 번호로 프로세스(소켓)를 식별하며, TCP는 시퀀스 번호·ACK·재전송으로 순차·무손실 스트림을, UDP는 최소 8바이트 헤더로 비연결 데이터그램을 제공합니다.",
          "**L7 Application**: HTTP, gRPC, DNS 등 도메인 프로토콜 페이로드를 직렬화해 TCP 바이트 스트림 위에 올립니다(TCP는 메시지 경계가 없으므로 길이 헤더나 구분자 프레이밍 필수).",
        ],
        comparison: {
          title: "전송 계층 TCP vs UDP 핵심 비교",
          headers: ["특성", "TCP", "UDP"],
          rows: [
            ["연결 및 상태", "연결 지향 (3-Way Handshake, 상태 유지)", "비연결성 (Stateless)"],
            ["신뢰성 및 순서", "Seq/ACK, 재전송, 순서 보장 (Head-of-Line Blocking)", "보장 안 함 (유실·역전 가능)"],
            ["헤더 크기 및 속도", "기본 20B(+옵션), 핸드셰이크·제어 오버헤드", "고정 8B, 즉시 전송 가능"],
            ["대표 활용처", "HTTP/1.1·2, DB 커넥션, 파일 전송", "DNS, 실시간 음성/영상(WebRTC), HTTP/3(QUIC)"],
          ],
        },
        mentalModel:
          "TCP는 등기우편(수취인 서명·번호순 개봉·분실 시 재발송), UDP는 엽서(봉투 얇고 빠르지만 중간에 사라지거나 순서가 뒤바뀔 수 있음)입니다.",
      },
      {
        id: "handshake-queues-timewait",
        term: "3-Way / 4-Way Handshake와 SYN/Accept Queue, TIME_WAIT",
        englishTerm: "TCP State Machine & Kernel Queues",
        oneLineDef:
          "양방향 연결 수립을 위한 3단계 시퀀스 교환(커널 SYN/Accept 큐 관리 포함)과 안전한 연결 종료를 위한 4단계 및 `TIME_WAIT` 상태입니다.",
        whyItExists:
          "과거 연결의 지연된 중복 패킷이 새 연결로 오인되는 것을 막고, 양측 모두 초기 시퀀스 번호(ISN)를 무작위로 합의해 연결 무결성과 보안을 확보하기 위함입니다.",
        howItWorks: [
          "**3-Way Handshake와 커널 큐**: 클라이언트가 `SYN`을 보내면 서버 커널은 `SYN_RCVD` 상태로 **SYN Queue**에 넣고 `SYN+ACK`를 응답합니다. 마지막 `ACK`가 도착하면 완전한 연결을 **Accept Queue**로 옮겨 `accept()` 호출을 기다립니다.",
          "**SYN Flood & 큐 오버플로우**: 악의적 SYN 폭주 시 SYN Queue가 차므로 **SYN Cookies**로 상태 저장을 우회하며, 애플리케이션이 `accept()`를 못 따라가 Accept Queue(`somaxconn`)가 넘치면 신규 패킷이 드롭되거나 RST가 반환됩니다.",
          "**4-Way Handshake**: TCP는 전이중(Full-Duplex)이므로 한쪽의 `FIN` 이후에도 상대방 잔여 데이터를 보낼 수 있어 `FIN→ACK` 쌍이 양방향으로 두 번 오갑니다.",
          "**TIME_WAIT (`2MSL`)**: 능동 종료(Active Close, 먼저 `FIN`을 보낸 쪽) 소켓은 마지막 `ACK` 유실 시 상대의 `FIN` 재전송에 응답하고 망에 떠도는 지연 패킷을 소멸시키기 위해 보통 60초(2MSL) 동안 포트를 점유합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "SYN / ACK / FIN / RST",
            role: "연결 동기화(SYN), 수신 확인(ACK), 정상 종료(FIN), 비정상 강제 리셋(RST)",
          },
          {
            name: "ISN (Initial Sequence Number)",
            role: "세션 하이재킹과 구 연결 패킷 충돌을 막기 위해 암호학적 해시로 생성하는 초기 순번",
          },
          {
            name: "net.ipv4.tcp_tw_reuse",
            role: "Timestamp 옵션 활성화 시 아웃바운드 `TIME_WAIT` 소켓을 안전하게 재활용하는 커널 파라미터",
          },
        ],
        mentalModel:
          "통화 시작 전 '여보세요(SYN) → 네 잘 들려요, 제 말 들리나요?(SYN+ACK) → 네 잘 들립니다(ACK)'로 양쪽 마이크·스피커를 모두 확인한 뒤 대화를 시작하는 절차입니다.",
      },
      {
        id: "flow-congestion-control",
        term: "흐름 제어(Flow Control)와 혼잡 제어(Congestion Control)",
        englishTerm: "Sliding Window, AIMD, CUBIC & BBR",
        oneLineDef:
          "수신자의 처리 버퍼 한계(`rwnd`)와 중간 네트워크 경로의 혼잡 한계(`cwnd`)를 동시에 준수해 패킷 드롭과 재전송 폭주를 막는 TCP 전송률 조절 메커니즘입니다.",
        whyItExists:
          "송신자가 무조건 최대 속도로 패킷을 쏘면 수신 애플리케이션 버퍼가 넘치거나 중간 라우터 큐가 포화되어 전체 인터넷 망의 처리량이 급락(Congestion Collapse)하기 때문입니다.",
        howItWorks: [
          "**흐름 제어 (Sliding Window)**: 수신자는 TCP 헤더의 `Window Size(rwnd)` 필드로 자신의 남은 수신 버퍼 크기를 알리고, 송신자는 ACK 없이 보낼 수 있는 양을 이 범위 내로 제한합니다.",
          "**혼잡 제어 4단계**: 초기 **Slow Start**로 `cwnd`를 지수적(`2^n`)으로 늘리다 `ssthresh`에 도달하면 **Congestion Avoidance**로 선형 증가시키며, 3 Duplicate ACK 감지 시 **Fast Retransmit / Fast Recovery**로 절반만 줄이고, RTO 타임아웃 시 1 MSS로 리셋합니다.",
          "**손실 기반(CUBIC) vs 병목 기반(BBR)**: 리눅스 기본 `CUBIC`은 패킷 유실이 일어날 때까지 창을 키워 대역폭-지연 곱(BDP)이 큰 망에서 버퍼블로트를 유발할 수 있는 반면, Google `BBR`은 RTT와 전송 대역폭(BtlBw)을 측정해 큐잉 지연을 최소화합니다.",
          "**Nagle vs Delayed ACK 충돌**: 작은 패킷을 모으는 Nagle 알고리즘과 ACK를 지연시키는 Delayed ACK가 동시에 켜지면 매 요청마다 40~200ms 스톨이 생기므로 실시간 API에는 `TCP_NODELAY`를 켭니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "rwnd (Receive Window)",
            role: "수신측 소켓 버퍼의 여유 공간을 송신측에 통지하는 값 (End-to-End 제어)",
          },
          {
            name: "cwnd (Congestion Window)",
            role: "네트워크 망 혼잡도를 추정해 송신측 내부적으로 유지하는 최대 미확인 전송량",
          },
          {
            name: "TCP_NODELAY",
            role: "Nagle 알고리즘을 비활성화해 작은 패킷도 버퍼링 없이 즉시 전송하는 소켓 옵션",
          },
        ],
        mentalModel:
          "고속도로를 달릴 때 목적지 창고의 적재 공간(`rwnd`)과 중간 톨게이트 정체 상황(`cwnd`) 중 더 좁은 병목에 맞춰 트럭 출발 간격을 조절하는 관제 시스템입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "SYN 송신 및 커널 SYN Queue 적재",
        detail:
          "클라이언트가 ISN과 MSS/Window Scale 옵션을 담은 `SYN`을 보내면 서버 커널은 `SYN_RCVD` 상태를 SYN Queue에 등록하고 `SYN+ACK`를 반환합니다.",
        tag: "Connect",
      },
      {
        step: "02",
        title: "ACK 수신 및 Accept Queue 승격",
        detail:
          "클라이언트의 `ACK`가 도착하면 소켓이 `ESTABLISHED` 상태로 Accept Queue에 올라가 애플리케이션의 `accept()` 호출로 인계됩니다.",
        tag: "Accept",
      },
      {
        step: "03",
        title: "Sliding Window 기반 데이터 스트림 전송",
        detail:
          "송신자는 `min(rwnd, cwnd)` 한도 내에서 세그먼트를 연속 전송하며, CUBIC/BBR이 RTT와 ACK/손실 신호에 따라 `cwnd`를 동적 조절합니다.",
        tag: "Transfer",
      },
      {
        step: "04",
        title: "4-Way 종료 및 TIME_WAIT 보호",
        detail:
          "양방향 `FIN`/`ACK` 교환 후 Active Close 측이 `2MSL` 동안 `TIME_WAIT`를 유지해 지연 패킷 혼입을 차단하고 소켓을 회수합니다.",
        tag: "Close",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant Client as Client Socket
  participant Server as Server Kernel (SYN/Accept Q)
  Client->>Server: SYN (seq=x, MSS, WScale)
  Note over Server: Store in SYN Queue (SYN_RCVD)
  Server->>Client: SYN + ACK (seq=y, ack=x+1)
  Client->>Server: ACK (ack=y+1)
  Note over Server: Move to Accept Queue (ESTABLISHED)
  Client->>Server: Data Segments <= min(rwnd, cwnd)
  Client->>Server: FIN (Active Close)
  Server->>Client: ACK
  Server->>Client: FIN
  Client->>Server: ACK
  Note over Client: Enter TIME_WAIT (2MSL)`,
    diagramCaption:
      "TCP 3-Way 연결 수립(SYN/Accept Queue), 윈도우 기반 전송, 4-Way 종료 및 TIME_WAIT 전체 생애주기",
    decisionMatrix: [
      {
        scenario: "마이크로서비스 간 짧은 JSON/RPC 요청에서 간헐적 40ms/200ms 지연 발생",
        choice: "`TCP_NODELAY` 활성화 (Nagle 알고리즘 비활성화)",
        why: "Write-Write-Read 패턴에서 송신측 Nagle과 수신측 Delayed ACK가 맞물려 불필요한 타임아웃 대기를 유발하기 때문입니다.",
        pitfall: "단일 바이트 단위로 수만 번 `write()`를 호출하는 코드에 `TCP_NODELAY`를 켜면 패킷 수와 헤더 오버헤드가 폭증하므로 유저 버퍼링(`BufferedOutputStream`)과 병행해야 합니다.",
      },
      {
        scenario: "외부 API로 초당 수천 건 단발성 HTTP 요청을 보내는 클라이언트에서 포트 고갈 발생",
        choice: "HTTP Keep-Alive / 커넥션 풀 도입 (보조로 `tcp_tw_reuse` 검토)",
        why: "매 요청마다 Active Close를 수행하면 클라이언트 측 임시 포트(Ephemeral Port)가 `TIME_WAIT`로 묶여 고갈되기 때문입니다.",
        pitfall: "`tcp_tw_recycle`은 NAT 환경에서 타임스탬프 역전 패킷을 드롭시키므로(Linux 4.12에서 제거됨) 절대 사용해서는 안 됩니다.",
      },
      {
        scenario: "고지연·약간의 패킷 손실이 있는 모바일/글로벌 WAN 구간 대용량 전송",
        choice: "혼잡 제어 알고리즘 `BBR` 적용 및 TCP Send/Recv 버퍼 상향",
        why: "CUBIC은 1% 미만 손실에도 `cwnd`를 꺾어 대역폭을 못 채우지만, BBR은 손실 대신 측정된 대역폭과 최소 RTT를 기준으로 전송률을 유지합니다.",
        pitfall: "로컬 IDC 내 초고속 망에서는 큐 경합 시 CUBIC과 BBR 간 공정성(Fairness) 편차가 생길 수 있어 사전 벤치마크가 필요합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-time-wait",
        question:
          "TCP 종료 시 `TIME_WAIT` 상태가 왜 존재하며, 서버에서 `TIME_WAIT` 소켓이 수만 개 쌓일 때 발생하는 문제와 해결책은 무엇인가요?",
        intent:
          "4-Way Handshake의 마지막 ACK 유실 복구 및 지연 패킷(Delayed Duplicate Segment) 소멸 목적과 실무 포트 고갈 대응을 검증합니다.",
        modelAnswer:
          "`TIME_WAIT`는 두 가지 이유로 필요합니다. 첫째, Active Close 측이 보낸 마지막 `ACK`가 네트워크에서 유실되면 상대방이 `FIN`을 재전송하는데, 소켓이 이미 닫혀 `RST`를 보내지 않고 정상 응답하기 위해서입니다. 둘째, 네트워크를 떠돌던 이전 연결의 지연 패킷이 동일한 4-튜플(IP/Port 쌍)로 새로 열린 연결에 섞여 데이터를 오염시키는 것을 막기 위해 `2MSL`(Linux 기준 약 60초) 동안 대기합니다. 서버가 외부 API나 DB에 매번 새 연결을 맺고 먼저 닫는 구조라면 클라이언트 측 임시 포트가 고갈될 수 있으므로, 근본적으로는 **커넥션 풀(Keep-Alive)**로 연결을 재사용해야 합니다.",
        followUp:
          "서버가 먼저 연결을 끊지 않고 클라이언트가 먼저 끊도록 설계하면 `TIME_WAIT`는 어느 쪽에 생기며, 서버의 리스닝 포트(80/443)도 고갈되나요?",
      },
      {
        id: "qa-flow-vs-congestion",
        question:
          "TCP의 흐름 제어(Flow Control)와 혼잡 제어(Congestion Control)의 차이점과 두 메커니즘이 실제 전송량을 어떻게 결정하는지 설명해 주세요.",
        intent:
          "수신측 보호(`rwnd`)와 네트워크 망 보호(`cwnd`)의 주체 차이 및 Slow Start/Fast Recovery 동작 이해도를 확인합니다.",
        modelAnswer:
          "흐름 제어는 **송신자와 수신자 간(End-to-End)**의 속도 차이로 수신측 소켓 버퍼가 넘치는 것을 방지하며, 수신자가 TCP 헤더의 `Window Size(rwnd)`로 허용량을 직접 알려줍니다. 반면 혼잡 제어는 **송신자와 중간 네트워크 망**의 라우터 큐 포화(패킷 유실·지연 증가)를 막기 위해 송신측이 자체적으로 `cwnd`를 추정·조절하는 메커니즘입니다. 실제 송신측이 ACK 없이 보낼 수 있는 최대 데이터량은 `min(rwnd, cwnd)`로 결정됩니다.",
        followUp:
          "3 Duplicate ACK가 발생했을 때와 Retransmission Timeout(RTO)이 발생했을 때 TCP `cwnd`가 다르게 줄어드는 이유는 무엇인가요?",
      },
    ],
    examTraps: [
      {
        trap: "서버에서 클라이언트가 연결을 먼저 끊어 서버에 `TIME_WAIT`가 남으면 80/443 포트가 고갈된다고 오해함",
        reason:
          "리스닝 소켓은 1개(예: `:443`)이며, 연결을 식별하는 단위는 `(srcIP, srcPort, dstIP, dstPort)` 4-튜플입니다. `TIME_WAIT` 포트는 주로 아웃바운드 연결 시 32768~60999 범위의 임시(Ephemeral) 포트를 소진할 때 문제 됩니다(파일 디스크립터/메모리는 차지함).",
        fix:
          "인바운드 443 포트는 여러 클라이언트 IP/포트 조합을 무제한 수용 가능하며, 아웃바운드 연결의 임시 포트 고갈과 구분해 설명하세요.",
      },
      {
        trap: "TCP는 패킷 단위로 데이터를 보존하므로 `send()` 2번 호출 시 `recv()`도 정확히 2번으로 나뉘어 온다고 가정함",
        reason:
          "TCP는 메시지 경계가 없는 **연속 바이트 스트림**이므로 커널 버퍼 상태에 따라 두 메시지가 한 번에 붙어오거나(Coalescing) 한 메시지가 반으로 쪼개져(Fragmentation) 도착할 수 있습니다.",
        fix:
          "애플리케이션 L7 계층에서 반드시 길이 프리픽스(Length-Prefixed)나 구분자 기반 프레이밍(Framing)을 구현해야 합니다.",
      },
    ],
    studyChecklist: [
      "OSI 7계층별 PDU(Frame/Packet/Segment)와 TCP 바이트 스트림 특성을 설명할 수 있다.",
      "3-Way Handshake 과정과 SYN Queue / Accept Queue, SYN Flood 대응 원리를 말할 수 있다.",
      "`rwnd`와 `cwnd`의 차이, Slow Start/Fast Recovery 및 `TIME_WAIT` 존재 이유를 설명할 수 있다.",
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
    title: "HTTP/1.1 → HTTP/2 → HTTP/3(QUIC) 진화와 TLS 핸드셰이크",
    subtitle:
      "HTTP/TCP Head-of-Line Blocking 해소, HPACK/QPACK, TLS 1.2 vs 1.3(1-RTT/0-RTT)과 인증서 검증까지",
    updatedAt: "2026-12-28",
    estimatedMinutes: 40,
    summaryPoints: [
      {
        label: "HTTP/1.1에서 HTTP/2로의 도약과 한계",
        text: "HTTP/1.1의 텍스트 기반 파이프라이닝·HOL 블로킹과 중복 헤더 문제를 해결하기 위해 HTTP/2는 단일 TCP 연결 위에서 **바이너리 프레임 멀티플렉싱**과 **HPACK 헤더 압축**을 도입했으나, 패킷 손실 시 TCP 계층의 **TCP HOL Blocking**은 남았습니다.",
      },
      {
        label: "HTTP/3(QUIC)의 UDP 기반 스트림 독립성",
        text: "HTTP/3는 전송 계층을 **UDP 위 QUIC**으로 옮겨 스트림별 독립 재전송으로 TCP HOL 블로킹을 제거하고, **TLS 1.3 내장(1-RTT)**과 **Connection ID** 기반 네트워크 전환(Wi-Fi↔5G) 무중단 유지를 달성했습니다.",
      },
      {
        label: "HTTPS TLS 1.3 핸드셰이크와 대칭키 전환",
        text: "핸드셰이크 단계에서 서버 인증서(PKI) 검증과 **ECDHE 키 교환(PFS 보장)**을 **1-RTT**로 마친 뒤, 실제 대량 본문 암호화는 빠른 **대칭키(AES-GCM / ChaCha20)**로 수행합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "http-evolution-hol",
        term: "HTTP/1.1 → HTTP/2 → HTTP/3(QUIC) 진화",
        englishTerm: "HTTP Protocol Evolution & HOL Blocking",
        oneLineDef:
          "웹 요청의 동시성(Multiplexing)을 높이고 계층별 Head-of-Line(HOL) 블로킹을 제거하기 위해 TCP에서 UDP 기반 QUIC으로 이동한 HTTP 아키텍처의 진화입니다.",
        whyItExists:
          "웹 페이지와 API 호출이 수십~수백 개 리소스를 동시에 요구하는 환경에서 TCP 연결 수 제한(브라우저 호스트당 6개)과 3-Way+TLS 핸드셰이크 지연, 패킷 손실 시 전체 스트림 정지 병목을 없애기 위함입니다.",
        howItWorks: [
          "**HTTP/1.1 (Keep-Alive & Pipelining 한계)**: 한 연결에서 순차 응답만 가능해 앞선 무거운 응답이 뒤 요청을 막는 **HTTP HOL Blocking**이 발생하며, 이를 우회하려 브라우저가 6개 TCP 연결을 열어 커넥션 오버헤드가 커졌습니다.",
          "**HTTP/2 (Binary Framing & Multiplexing)**: 메시지를 `HEADERS`, `DATA` 프레임으로 쪼개 `Stream ID`를 붙여 단일 TCP 연결에 섞어 보내므로 HTTP 계층 HOL은 해소되었지만, TCP는 순서 보장 바이트 스트림이라 패킷 1개만 유실되어도 해당 TCP 위 모든 스트림이 멈추는 **TCP HOL Blocking**이 발생합니다.",
          "**HTTP/3 (QUIC over UDP)**: QUIC이 자체적으로 스트림별 순서·재전송을 처리하므로 스트림 A의 패킷이 유실돼도 스트림 B는 즉시 애플리케이션에 전달됩니다.",
          "**Connection Migration & QPACK**: QUIC은 `(IP, Port)` 튜플 대신 **64비트 Connection ID**로 연결을 식별해 모바일에서 Wi-Fi→5G 전환 시에도 재연결 없이 세션을 이어가며, 비순차 스트림 환경에 맞춘 QPACK 헤더 압축을 씁니다.",
        ],
        comparison: {
          title: "HTTP 버전별 전송·멀티플렉싱·HOL 블로킹 비교",
          headers: ["버전", "전송·멀티플렉싱 및 RTT", "HOL Blocking 특성"],
          rows: [
            ["HTTP/1.1", "TCP 기반 순차 처리(도메인당 보통 6개 연결), TCP+TLS 2~3 RTT", "HTTP 계층 + TCP 계층 모두 발생"],
            ["HTTP/2", "단일 TCP 위 바이너리 프레임 다중화 + HPACK 헤더 압축", "HTTP HOL 해소, 패킷 손실 시 TCP HOL 잔존"],
            ["HTTP/3 (QUIC)", "UDP 위 독립 스트림 + TLS 1.3 내장(1-RTT / 0-RTT) + QPACK", "HTTP 및 TCP HOL 모두 해소, Connection ID 망 전환 유지"],
          ],
        },
        mentalModel:
          "HTTP/1.1은 1차선 도로에 차가 한 대씩 서는 것, HTTP/2는 여러 차(Stream)의 부품을 싣고 달리는 1대의 대형 화물열차(앞 칸 고장 시 전 칸 정지), HTTP/3는 각자 달리는 독립된 오토바이 편대입니다.",
      },
      {
        id: "tls-handshake-12-vs-13",
        term: "HTTPS, TLS 1.2 vs 1.3 핸드셰이크와 PFS",
        englishTerm: "TLS Handshake, PKI & Perfect Forward Secrecy",
        oneLineDef:
          "클라이언트와 서버가 서로를 신뢰(인증서)하고 도청 불가능한 임시 대칭키를 합의(키 교환)해 암호화 통신을 여는 보안 프로토콜입니다.",
        whyItExists:
          "평문 HTTP의 도청·변조·스푸핑 위험을 막되, 비대칭키(RSA/ECDSA) 암호화의 극심한 연산 비용을 피하기 위해 초기 키 합의에만 비대칭키·ECDHE를 사용하고 본문은 대칭키로 암복호화하기 위함입니다.",
        howItWorks: [
          "**TLS 1.2 (2-RTT)**: `ClientHello` → `ServerHello + Cert + ServerKeyExchange` → (검증 후) `ClientKeyExchange + ChangeCipherSpec` → `Finished`까지 2번의 네트워크 왕복(RTT)이 필요합니다. 구형 RSA 키 교환은 서버 개인키 유출 시 과거 녹화 트래픽까지 복호화되는 취약점이 있었습니다.",
          "**TLS 1.3 (1-RTT & PFS 필수)**: 취약한 암호 스위트(RSA 키 교환, SHA-1, CBC 등)를 제거하고 **ECDHE(임시 키 교환)**만 허용해 **완전 순방향 비밀성(PFS)**을 강제합니다.",
          "**1-RTT 단축 원리**: 클라이언트가 `ClientHello`를 보낼 때 서버가 지원할 법한 키 공유 파라미터(`key_share`)를 미리 실어 보내므로, 서버는 `ServerHello + EncryptedExtensions + Certificate + Finished`를 한 번에 내려보내 1-RTT 만에 암호화 데이터를 주고받습니다.",
          "**0-RTT Resumption 주의**: 이전에 세션 티켓(PSK)을 받은 클라이언트는 첫 패킷부터 HTTP 데이터를 보낼 수 있으나, 동일 패킷 재전송 공격(Replay Attack)에 노출되므로 멱등한 `GET` 요청 등에만 제한적으로 써야 합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "SNI (Server Name Indication)",
            role: "하나의 IP에서 여러 도메인 인증서를 구분하기 위해 `ClientHello` 평문에 포함되는 호스트명",
          },
          {
            name: "ALPN (Application-Layer Protocol Negotiation)",
            role: "TLS 핸드셰이크 중 HTTP/2(`h2`) vs HTTP/1.1 사용 여부를 추가 왕복 없이 협상하는 확장",
          },
          {
            name: "PFS (Perfect Forward Secrecy)",
            role: "세션마다 임시 키(ECDHE)를 생성·폐기해 서버 개인키가 탈취되어도 과거 트래픽 복호화를 방지하는 성질",
          },
        ],
        mentalModel:
          "TLS 1.2는 '신분증 확인 → 어떤 자물쇠 쓸지 합의 → 열쇠 재료 교환 → 대화 시작'(2왕복), TLS 1.3은 '내 신분증 확인용 자물쇠와 내 쪽 열쇠 재료를 첫 편지에 미리 다 동봉해 한 번에 키 합의'(1왕복)하는 방식입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "ClientHello (SNI · ALPN · KeyShare)",
        detail:
          "클라이언트가 지원 암호 스위트, 목적지 도메인(SNI), 희망 프로토콜(`h2`/`http/1.1`), ECDHE 공개키(`key_share`)를 첫 메시지에 실어 보냅니다.",
        tag: "1-RTT Start",
      },
      {
        step: "02",
        title: "ServerHello 및 인증서 체인 서명 전송",
        detail:
          "서버는 상대의 `key_share`와 자신의 임시 비밀키로 세션 대칭키를 즉시 도출하고, 인증서 체인·서명(`CertificateVerify`)·`Finished`를 암호화해 반환합니다.",
        tag: "Verify & Derive",
      },
      {
        step: "03",
        title: "클라이언트 CA 검증 및 암호화 요청 개시",
        detail:
          "클라이언트가 OS/브라우저 루트 CA 저장소로 서버 인증서와 서명을 검증한 뒤, `Finished`와 함께 첫 HTTP 요청을 대칭키(AES-GCM 등)로 암호화해 보냅니다.",
        tag: "Encrypted Data",
      },
      {
        step: "04",
        title: "HTTP/2·3 멀티플렉싱 프레임 교환",
        detail:
          "세션 수립 후 HTTP/2는 TCP 위 프레임 다중화(gRPC 포함), HTTP/3는 QUIC 독립 스트림과 Alt-Svc 업그레이드를 통해 병렬 응답을 수신합니다.",
        tag: "Multiplex",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant C as Client
  participant S as Server (TLS 1.3 + HTTP/2)
  C->>S: ClientHello (SNI, ALPN=h2, key_share)
  Note over S: Derive Handshake & Traffic Keys
  S->>C: ServerHello (key_share) + Encrypted(Cert, CertVerify, Finished)
  Note over C: Verify CA Chain & Signature
  C->>S: Finished + HTTP/2 Stream 1 & 3 (AES-GCM Encrypted)
  S->>C: HTTP/2 Interleaved Frames (Stream 1 & 3)`,
    diagramCaption:
      "TLS 1.3의 1-RTT 키 교환/인증서 검증 후 즉시 HTTP/2 멀티플렉싱 프레임이 교환되는 과정",
    decisionMatrix: [
      {
        scenario: "내부 마이크로서비스 간 고성능·강타입 RPC 통신 (gRPC)",
        choice: "HTTP/2 (gRPC) + mTLS",
        why: "HTTP/2의 바이너리 프레이밍, 양방향 스트리밍, HPACK 헤더 압축을 네이티브로 활용하며 사내망은 패킷 손실이 극히 적어 TCP HOL 영향이 작기 때문입니다.",
        pitfall: "단일 L4 로드밸런서 뒤에 HTTP/2 백엔드가 여러 대 있을 때, 커넥션이 1개만 유지되면 트래픽이 특정 파드 1대로만 쏠리므로 L7 LB나 클라이언트 사이드 LB가 필요합니다.",
      },
      {
        scenario: "모바일 앱·글로벌 리전 대상 대국민 B2C 웹/API 서비스",
        choice: "엣지/CDN 구간 HTTP/3(QUIC) + TLS 1.3 활성화",
        why: "패킷 유실이 잦은 무선망에서 TCP HOL을 피하고 1-RTT 및 Connection Migration으로 체감 지연을 크게 줄일 수 있습니다.",
        pitfall: "일부 기업 방화벽이 UDP 443 포트를 차단하거나 미들박스에서 UDP를 제한하므로, HTTP/2 폴백과 `Alt-Svc` 헤더 협상을 항상 유지해야 합니다.",
      },
      {
        scenario: "TLS 1.3 0-RTT 세션 재개(Early Data) 적용 여부 판단",
        choice: "조회성 멱등 요청(`GET`/`HEAD`)에만 제한 허용, 상태 변경 요청(`POST`/결제) 차단",
        why: "0-RTT 첫 패킷은 공격자가 가로채 동일하게 재전송(Replay Attack)할 수 있는 구조적 한계가 있기 때문입니다.",
        pitfall: "서버 리버스 프록시 앞단에서 0-RTT를 무조건 켜두고 결제/주문 API를 통과시키면 중복 결제가 발생할 수 있습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-http2-to-http3",
        question:
          "HTTP/2에서 이미 멀티플렉싱을 도입했는데도 왜 Google과 IETF가 굳이 UDP 기반의 HTTP/3(QUIC)를 새로 만들었나요?",
        intent:
          "HTTP 계층의 HOL Blocking과 TCP 계층의 HOL Blocking을 명확히 구분하고, OS 커널에 묶인 TCP 진화의 경직성을 이해하는지 평가합니다.",
        modelAnswer:
          "HTTP/2는 하나의 TCP 연결 위에서 여러 스트림의 프레임을 섞어 보내 HTTP 계층의 HOL Blocking은 해결했지만, 기반 프로토콜이 **TCP**이기 때문에 패킷이 단 하나만 유실되어도 TCP가 순서 보장을 위해 커널 버퍼에서 대기하며 전혀 무관한 다른 스트림 데이터까지 애플리케이션으로 올려보내지 못하는 **TCP HOL Blocking**이 남았습니다. 또한 TCP는 OS 커널에 구현되어 있어 업그레이드가 느리고 핸드셰이크(TCP+TLS) RTT를 더 줄이기 어려웠습니다. 이에 유저 공간에서 UDP 위에 **스트림별 독립 신뢰성·순서 보장**과 **TLS 1.3(1-RTT)**, **Connection ID 기반 망 전환 유지**를 통합한 QUIC/HTTP/3를 도입했습니다.",
        followUp:
          "UDP는 신뢰성을 보장하지 않는데 HTTP/3는 어떻게 데이터 손실 없는 전송을 보장하나요?",
      },
      {
        id: "qa-tls-symmetric-asymmetric",
        question:
          "HTTPS 통신에서 처음부터 끝까지 공개키(비대칭키) 암호화만 쓰지 않고 대칭키 암호화를 섞어 쓰는 이유와 TLS 1.3이 1-RTT로 줄어든 비결을 설명해 주세요.",
        intent:
          "비대칭키 vs 대칭키 연산 성능 차이, PKI 인증과 ECDHE 키 교환의 역할, TLS 1.3의 선제적 `key_share` 전송 원리를 묻는 질문입니다.",
        modelAnswer:
          "RSA·ECC 같은 비대칭키 암호화는 큰 수 모듈러 연산 등이 필요해 대칭키(AES-GCM, ChaCha20)보다 수백~수천 배 느리므로 대량 HTTP 본문 암호화에 적합하지 않습니다. 따라서 핸드셰이크 단계에서만 서버 인증서(비대칭 서명 검증)와 임시 키 교환(ECDHE)으로 안전한 세션 대칭키를 합의한 뒤, 실제 데이터 전송은 고속 대칭키 암호화를 사용합니다. TLS 1.3은 기존 1.2에서 협상 후 키를 교환하던 순서를 뒤집어 클라이언트가 `ClientHello`에 지원 가능한 **ECDHE `key_share`**를 미리 담아 보내고, 구형 RSA 키 교환을 폐지함으로써 **1-RTT** 만에 암호화 통신을 시작할 수 있습니다.",
        followUp:
          "TLS 핸드셰이크에서 중간자(MITM)가 서버 공개키를 자기 공개키로 바꿔치기하는 공격을 브라우저가 어떻게 탐지하나요?",
      },
    ],
    examTraps: [
      {
        trap: "HTTP/2를 쓰면 패킷 유실 상황에서도 모든 스트림이 막히지 않고 독립 처리된다고 답변함",
        reason:
          "그것은 **HTTP/3(QUIC)**의 특징입니다. HTTP/2는 단일 TCP 연결을 공유하므로 패킷 손실 시 커널 TCP 수신 버퍼에서 모든 스트림이 함께 블로킹됩니다.",
        fix:
          "HTTP/2는 'HTTP HOL 해소 + TCP HOL 잔존', HTTP/3는 '둘 다 해소'로 명확히 구분하세요.",
      },
      {
        trap: "HTTPS에서는 서버의 공개키로 데이터를 암호화해서 보내고 서버 개인키로 복호화한다고 설명함",
        reason:
          "현대 TLS 1.2(ECDHE)와 TLS 1.3에서는 서버 인증서의 공개키를 본문 암호화나 키 암호화에 쓰지 않고, 오직 **서버의 신원 서명 검증(`CertificateVerify`)**에만 사용하며 실제 세션키는 임시 **ECDHE 키 교환**으로 유도합니다.",
        fix:
          "정적 RSA 키 전송 방식은 PFS 미지원으로 TLS 1.3에서 완전히 제거되었음을 기억하세요.",
      },
    ],
    studyChecklist: [
      "HTTP/1.1, HTTP/2, HTTP/3의 멀티플렉싱 방식과 HTTP/TCP HOL 블로킹 차이를 설명할 수 있다.",
      "TLS 핸드셰이크에서 인증서 검증(CA 체인), ECDHE 키 교환(PFS), 대칭키 암복호화 역할을 구분할 수 있다.",
      "TLS 1.3이 1-RTT를 달성한 원리와 0-RTT의 Replay Attack 위험성을 설명할 수 있다.",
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
    title: "DNS, L4/L7 로드밸런서와 커널 I/O 멀티플렉싱(`epoll`/`kqueue`)",
    subtitle:
      "계층형 DNS 해석·TTL 캐싱, DSR L4 vs 리버스 프록시 L7, 그리고 Reactor 패턴·커널 `epoll` 내부 동작까지",
    updatedAt: "2026-12-28",
    estimatedMinutes: 45,
    summaryPoints: [
      {
        label: "DNS 해석 계층과 TTL 트레이드오프",
        text: "브라우저/OS 캐시 → Recursive Resolver → Root → TLD → Authoritative 서버를 거치는 계층형 조회로 도메인을 IP로 변환하며, **TTL**은 DNS 질의 지연·부하와 장애 시 Failover 전파 속도 사이의 핵심 트레이드오프입니다.",
      },
      {
        label: "L4 vs L7 로드밸런서 아키텍처",
        text: "**L4 LB**는 IP/Port 헤더만 보고 패킷을 포워딩(특히 **DSR** 모드 시 응답 패킷이 LB를 우회)해 초고성능을 내며, **L7 LB**는 TCP를 종단(Termination)한 뒤 HTTP 경로·헤더·TLS 기반 라우팅과 헬스체크를 수행합니다.",
      },
      {
        label: "C10K 문제와 커널 I/O 멀티플렉싱",
        text: "연결마다 스레드를 두는 Blocking I/O의 한계를 넘기 위해 Nginx·Netty·Redis는 커널이 준비된 소켓 이벤트만 O(1)로 통지하는 **`epoll`(Linux) / `kqueue`(macOS·BSD)** 기반 이벤트 루프를 사용합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "dns-resolution-ttl",
        term: "DNS 계층 해석과 레코드·TTL 전략",
        englishTerm: "Hierarchical DNS Resolution & TTL",
        oneLineDef:
          "도메인 이름을 IP 주소나 서비스 메타데이터로 변환하는 분산 계층형 데이터베이스와 캐시 만료(TTL) 제어 체계입니다.",
        whyItExists:
          "사람이 기억하기 쉬운 도메인을 물리 서버 IP 교체·리전 장애 복구·CDN 엣지 라우팅과 독립적으로 연결하고, 전 세계 질의를 단일 서버에 집중시키지 않기 위함입니다.",
        howItWorks: [
          "**재귀적 질의 vs 반복적 질의**: 클라이언트는 로컬 리졸버(ISP/8.8.8.8)에 재귀(최종 답 요청) 질의를 보내고, 리졸버는 Root(`.`) → TLD(`.com`) → Authoritative 네임서버에 반복(다음 서버 위임) 질의해 답을 얻습니다.",
          "**A / AAAA / CNAME / ALIAS**: `A`/`AAAA`는 IPv4/IPv6 직접 매핑, `CNAME`은 별칭 도메인(최상위 Apex 도메인에 사용 불가하므로 클라우드에서는 `ALIAS`/`ANAME` 사용)을 가리킵니다.",
          "**TTL(Time To Live)과 Negative Caching**: TTL이 길면 캐시 적중률이 높아 빠르지만 서버 IP 변경 시 구 IP로 트래픽이 남고, 너무 짧으면(예: 10~30초) 리졸버 부하와 초기 TLS 연결 전 DNS 지연이 늘어납니다.",
          "**Anycast & GeoDNS**: 동일 DNS 서버 IP를 전 세계 라우터에 광고(Anycast)해 가장 가까운 POP으로 유도하고, 클라이언트 서브넷(EDNS0) 기반 GeoDNS로 인접 리전 LB 주소를 응답합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "A / AAAA Record",
            role: "도메인을 IPv4(32bit) / IPv6(128bit) 주소로 직접 매핑",
          },
          {
            name: "CNAME vs ALIAS",
            role: "도메인 간 별칭 매핑; 루트 도메인(`example.com`)에는 표준상 CNAME 불가",
          },
          {
            name: "JVM `networkaddress.cache.ttl`",
            role: "JVM 내부 DNS 캐시가 OS TTL을 무시하고 영구 캐싱하지 않도록 반드시 확인해야 하는 보안/네트워크 속성",
          },
        ],
        mentalModel:
          "안내 데스크(Recursive Resolver)에 방 번호를 물으면 총괄 디렉토리(Root) → 부서 안내판(TLD) → 담당 비서(Authoritative) 순으로 물어봐 주고, 그 메모를 포스트잇 유효기간(TTL) 동안 붙여두는 구조입니다.",
      },
      {
        id: "l4-vs-l7-load-balancer",
        term: "L4 vs L7 로드밸런서와 DSR(Direct Server Return)",
        englishTerm: "L4 Packet Forwarding vs L7 Reverse Proxy",
        oneLineDef:
          "전송 계층 주소(IP/Port)만 검사해 고속 분산하는 L4와, 연결을 종료해 애플리케이션 프로토콜(HTTP/gRPC) 내용을 이해하고 라우팅하는 L7의 아키텍처 차이입니다.",
        whyItExists:
          "대규모 트래픽에서 초고속 패킷 처리가 필요한 앞단(L4)과 세밀한 경로 분기·TLS 종단·카나리 배포·WAF가 필요한 응용 계층(L7)의 요구사항이 다르기 때문입니다.",
        howItWorks: [
          "**L4 NAT 모드**: 클라이언트와 백엔드 서버가 하나의 TCP 연결을 공유하며 LB가 IP/Port 헤더(DNAT/SNAT)만 바꿔치기합니다. L7 페이로드를 파싱하지 않아 지연이 극히 낮습니다.",
          "**L4 DSR(Direct Server Return)**: 요청 패킷만 LB가 목적지 MAC 주소를 백엔드 서버로 바꿔 전달하고, 백엔드는 루프백에 LB VIP를 바인딩한 채 응답을 **LB를 거치지 않고 클라이언트로 직접** 보냅니다(대용량 응답 미디어/CDN 환경에서 LB 아웃바운드 병목 제거).",
          "**L7 리버스 프록시(Envoy/ALB/Nginx)**: 클라이언트와 TCP/TLS를 먼저 맺고(Termination) 요청을 파싱한 뒤 백엔드와 별도 TCP 연결(Keep-Alive 풀)을 맺어 전달하므로 URL 경로(`/api`, `/static`), 쿠키, 헤더 기반 라우팅과 gRPC HTTP/2 부하 분산이 가능합니다.",
          "**실무 2단 구성**: 대규모 인프라는 앞단에 고가용성 L4(BGP ECMP / NLB)를 두고 뒷단에 L7(Envoy / ALB / Ingress)을 배치해 두 계층의 장점을 결합합니다.",
        ],
        comparison: {
          title: "L4 로드밸런서 vs L7 로드밸런서 비교",
          headers: ["비교 항목", "L4 로드밸런서 (NLB / IPVS)", "L7 로드밸런서 (ALB / Envoy / Nginx)"],
          rows: [
            ["검사 계층 및 TCP 종단", "L3/L4 (IP·Port), 단일 TCP 패스스루", "L7 (HTTP/gRPC/TLS), 앞뒤 TCP 분리 종단"],
            ["라우팅 기준", "5-tuple 해시, Round Robin, Least Conn", "URI Path, Host, Header, Cookie, Method"],
            ["성능 및 확장성", "매우 빠름 (DSR 시 응답 대역폭 제약 없음)", "TLS 암복호화·버퍼링으로 상대적 CPU 소모"],
            ["HTTP/2·gRPC 분산", "연결 단위 분산만 가능(단일 연결 쏠림 발생)", "요청/스트림 단위(Per-Request) 균등 분산 가능"],
          ],
        },
        mentalModel:
          "L4는 소포 겉면 주소(IP/Port)만 보고 컨베이어 벨트로 넘기는 물류 분류기이고, L7은 상자를 직접 열어 내용물(URL/Header)을 확인한 뒤 새 상자에 담아 보내는 검수 센터입니다.",
      },
      {
        id: "io-multiplexing-epoll",
        term: "커널 I/O 멀티플렉싱(`epoll`/`kqueue`)과 5가지 I/O 모델",
        englishTerm: "I/O Multiplexing & Reactor Pattern",
        oneLineDef:
          "단일 또는 소수의 이벤트 루프 스레드가 수만 개의 논블로킹 소켓을 커널에 등록해 두고, 실제로 읽기/쓰기 준비가 완료된 소켓만 통지받아 처리하는 I/O 아키텍처입니다.",
        whyItExists:
          "연결마다 스레드 1개를 붙이는 Blocking I/O 모델에서 동시 접속 1만 명 이상일 때 메모리·컨텍스트 스위칭으로 서버가 무너지는 **C10K 문제**를 해결하기 위함입니다.",
        howItWorks: [
          "**`select`/`poll`의 O(N) 한계**: 매 호출마다 전체 FD 배열(select는 기본 1024개 제한)을 유저→커널로 복사하고 커널이 모든 FD를 순회 검사하므로 연결이 늘수록 급격히 느려집니다.",
          "**`epoll`의 Red-Black Tree + Ready List**: `epoll_ctl()`로 관심 FD를 커널 내 레드-블랙 트리에 한 번만 등록해 두면, NIC/TCP 스택 인터럽트로 데이터가 도착한 소켓만 콜백을 통해 **Ready List(이중 연결 리스트)**에 넣습니다. `epoll_wait()`는 준비된 M개만 O(1)에 반환합니다.",
          "**Level-Triggered(LT) vs Edge-Triggered(ET)**: LT(기본)는 수신 버퍼에 데이터가 남아 있으면 `epoll_wait` 호출 시 계속 알려주어 안전하고, ET(Nginx 등)는 상태가 변하는 순간 1번만 알려주므로 논블로킹 소켓에서 `EAGAIN`이 나올 때까지 끝까지 읽어야 합니다.",
          "**I/O 모델 구분**: `epoll`은 준비 통지 시점에 유저 스레드가 `read()` 시스템 콜을 호출(커널→유저 복사 동안 동기 블로킹)하므로 **Synchronous I/O Multiplexing**에 속하며, 진정한 커널 완료 통지 비동기(Asynchronous)는 Linux `io_uring`이나 Windows IOCP가 담당합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "epoll_create / epoll_ctl / epoll_wait",
            role: "epoll 인스턴스 생성 → 감시 FD 등록/수정/삭제(RB-Tree) → 준비된 이벤트 리스트 반환",
          },
          {
            name: "EPOLLET (Edge-Triggered)",
            role: "상태 변화 시 1회만 알림; 시스템 콜 횟수를 줄이지만 `EAGAIN`까지 루프 읽기 누락 시 영구 행(Hang) 위험",
          },
          {
            name: "io_uring",
            role: "커널-유저 공유 링 버퍼(SQ/CQ)로 시스템 콜과 데이터 복사 오버헤드까지 제거하는 차세대 비동기 I/O",
          },
        ],
        mentalModel:
          "`select`/`poll`은 손님 1만 명 테이블을 매번 처음부터 돌며 '주문할래요?' 묻는 웨이터이고, `epoll`은 각 테이블에 진동벨을 설치해 벨이 울린(Ready List) 테이블만 찾아가는 시스템입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "DNS 계층 해석 및 Anycast 진입",
        detail:
          "클라이언트가 Recursive Resolver를 통해 도메인 IP(L4 VIP)를 얻고, L4 로드밸런서가 ECMP/해시로 앞단 L7 프록시 또는 서버에 패킷을 전달합니다.",
        tag: "DNS & L4",
      },
      {
        step: "02",
        title: "L7 TLS 종단 및 백엔드 커넥션 풀 라우팅",
        detail:
          "L7 LB(Nginx/Envoy)가 TLS를 복호화하고 URI/헤더를 검사한 뒤, 미리 맺어둔 백엔드 Keep-Alive 풀을 통해 업스트림 소켓으로 요청을 보냅니다.",
        tag: "L7 Proxy",
      },
      {
        step: "03",
        title: "커널 소켓 수신 및 epoll Ready List 적재",
        detail:
          "네트워크 카드(NIC) DMA와 커널 TCP 스택을 거쳐 소켓 수신 버퍼에 데이터가 차면, 커널 콜백이 해당 FD를 `epoll`의 Ready List에 추가합니다.",
        tag: "Kernel Event",
      },
      {
        step: "04",
        title: "이벤트 루프 `epoll_wait` 디스패치",
        detail:
          "Netty/Nginx 워커 스레드의 이벤트 루프가 `epoll_wait()`로 준비된 FD만 꺼내 논블로킹 `read()` 후 핸들러/워커 스레드풀로 작업을 넘깁니다.",
        tag: "Reactor",
      },
    ],
    architectureMermaid: `flowchart LR
  Client["Client Browser / App"] -->|"1. DNS Lookup"| DNS["Recursive -> Auth DNS"]
  Client -->|"2. TCP/TLS"| L4["L4 LB (NLB / DSR)"]
  L4 -->|"Forward Packet"| L7["L7 LB / Proxy (Envoy / Nginx)"]
  L7 -->|"epoll_wait Ready List"| Loop["Event Loop (epoll / kqueue)"]
  Loop -->|"Non-blocking read()"| App["Upstream Backend Workers"]`,
    diagramCaption:
      "DNS 해석부터 L4/L7 로드밸런서, 그리고 백엔드 커널 `epoll` 이벤트 루프까지 이어지는 요청 처리 파이프라인",
    decisionMatrix: [
      {
        scenario: "대용량 정적 파일·미디어 스트리밍 서비스에서 LB 트래픽 대역폭 병목 발생",
        choice: "L4 DSR(Direct Server Return) 모드 적용",
        why: "보통 요청 크기보다 응답 크기가 수십~수백 배 크므로, 응답 트래픽이 LB를 우회하게 만들면 LB 용량을 늘리지 않고도 처리량을 극대화할 수 있습니다.",
        pitfall: "L4 DSR에서는 LB가 응답 패킷을 보지 못하므로 L7 헤더 삽입(`X-Forwarded-For`)이나 TLS 종단 기능을 LB에 둘 수 없습니다.",
      },
      {
        scenario: "gRPC(HTTP/2) 마이크로서비스 파드를 3개에서 10개로 오토스케일링했는데 트래픽이 기존 3개에만 몰림",
        choice: "L4 LB를 L7 LB(Envoy/ALB) 또는 클라이언트 사이드 로드밸런싱으로 교체",
        why: "HTTP/2는 하나의 TCP 연결을 장기 재사용(Multiplexing)하므로 TCP 연결 시점에만 분산하는 L4 LB는 새 파드로 요청을 나눌 수 없습니다.",
        pitfall: "기존 L4 LB를 유지한 채 `max_connection_age`로 TCP를 자주 끊으면 TLS 핸드셰이크 비용이 급증하는 부작용이 생깁니다.",
      },
      {
        scenario: "이벤트 루프 기반 서버(Netty/Node.js)에 복잡한 CPU 연산이나 동기 JDBC 쿼리 포함",
        choice: "I/O 이벤트 루프 스레드와 비즈니스 워커 스레드풀(또는 R2DBC/Non-blocking) 분리",
        why: "`epoll` 이벤트 루프 스레드 수가 보통 코어 수(N)로 적기 때문에 하나라도 블로킹되면 해당 루프에 물린 수천 개 연결이 모두 멈춥니다.",
        pitfall: "이벤트 루프에서 워커 풀로 무분별하게 모든 가벼운 작업까지 넘기면 큐잉과 스레드 전환 오버헤드가 오히려 증가합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-epoll-vs-select",
        question:
          "`epoll`이 기존 `select`/`poll`보다 C10K 환경에서 압도적으로 빠른 구체적인 커널 내부 자료구조 차이를 설명해 주세요.",
        intent:
          "단순히 '성능이 좋다'가 아니라 매 호출 O(N) 복사·전체 스캔 vs RB-Tree 등록·콜백 기반 Ready List O(1) 반환 원리를 정확히 아는지 확인합니다.",
        modelAnswer:
          "`select`와 `poll`은 `select()`/`poll()`을 호출할 때마다 감시할 전체 파일 디스크립터(FD) 목록을 유저 공간에서 커널 공간으로 매번 복사해야 하고, 커널도 모든 FD 상태를 처음부터 끝까지 O(N)으로 순회 검사해야 합니다(`select`는 `FD_SETSIZE=1024` 상한도 존재). 반면 **`epoll`**은 `epoll_ctl()`로 관심 FD를 커널 내부 **레드-블랙 트리(Red-Black Tree)**에 한 번만 등록해 두고, 소켓 버퍼에 데이터가 도착하거나 쓰기 가능해질 때 커널 콜백이 해당 FD만 **Ready List**에 즉시 적재합니다. 따라서 `epoll_wait()`는 전체 연결 수가 10만 개여도 실제로 준비된 M개의 FD만 복사 없이 O(1)로 가져올 수 있습니다.",
        followUp:
          "`epoll`의 Level-Triggered(LT)와 Edge-Triggered(ET) 모드의 차이와 ET 모드 사용 시 주의사항은 무엇인가요?",
      },
      {
        id: "qa-l4-vs-l7-grpc",
        question:
          "L4 로드밸런서와 L7 로드밸런서의 차이를 설명하고, 왜 gRPC(HTTP/2) 환경에서는 L4 LB만으로 부하 분산이 잘 안 되는지 설명해 주세요.",
        intent:
          "패킷 기반 L4와 커넥션 종단 기반 L7의 구조 차이, 그리고 HTTP/2 멀티플렉싱이 연결 단위 분산과 충돌하는 실무 장애 원인을 이해하는지 평가합니다.",
        modelAnswer:
          "L4 로드밸런서는 IP와 Port(TCP/UDP 계층) 정보만 보고 패킷을 포워딩하므로 속도가 빠르고 TLS를 복호화할 필요가 없지만, 하나의 TCP 연결 내부 요청들을 구분하지 못합니다. 반면 L7 로드밸런서는 클라이언트와 TCP/TLS 연결을 직접 종단(Termination)하고 HTTP/gRPC 프레임을 파싱해 요청 단위로 백엔드에 분배합니다. gRPC는 HTTP/2 위에서 단일 장기 TCP 연결로 수많은 RPC 요청을 멀티플렉싱하기 때문에, L4 LB를 두면 첫 TCP 연결이 맺어진 몇 개 서버로 모든 트래픽이 고정되어 오토스케일링 시 새 서버가 놀게 됩니다. 따라서 L7 프록시(Envoy 등)를 두어 스트림/요청 단위 분산(Per-Request LB)을 해야 합니다.",
        followUp:
          "L4 LB의 DSR(Direct Server Return) 모드는 어떻게 응답 패킷을 LB를 거치지 않고 클라이언트에 직접 보낼 수 있나요?",
      },
    ],
    examTraps: [
      {
        trap: "`epoll`은 커널이 읽기/쓰기까지 비동기로 다 끝내준 뒤 완료 알림만 주는 Asynchronous I/O라고 답함",
        reason:
          "`epoll`은 '지금 읽어도 블록되지 않는다'는 **준비 상태(Readiness)**만 알려주며, 실제 `read()`/`write()` 호출과 커널→유저 버퍼 복사는 유저 스레드가 동기적으로 수행합니다.",
        fix:
          "`epoll`/`kqueue`는 **Synchronous I/O Multiplexing**으로 분류하고, 진짜 완료 통지형 비동기(Completion-based Async I/O)는 `io_uring`이나 POSIX AIO/IOCP로 구분하세요.",
      },
      {
        trap: "DNS TTL을 0초로 설정하면 모든 클라이언트가 매 요청마다 즉시 최신 IP를 받아 장애 복구가 0초 만에 된다고 생각함",
        reason:
          "일부 ISP 리졸버, OS, 브라우저, 특히 기본 설정 JVM(`networkaddress.cache.ttl`) 등이 0이나 짧은 TTL을 무시하고 자체 최소 캐시 시간(예: 30초~무한)을 적용하며, 매번 DNS 질의가 발생해 레이턴시와 DNS 비용이 폭증합니다.",
        fix:
          "무중단 전환은 DNS TTL 단축(예: 60초)과 더불어 L4/Anycast VIP 헬스체크 기반 라우팅을 함께 설계해야 합니다.",
      },
    ],
    studyChecklist: [
      "DNS 계층 질의 흐름(Recursive vs Iterative)과 주요 레코드, TTL 트레이드오프를 설명할 수 있다.",
      "L4(NAT/DSR)와 L7(Reverse Proxy) LB의 동작 원리와 HTTP/2 분산 이슈를 구분할 수 있다.",
      "`select`/`poll` 대비 `epoll`의 커널 내부 구조(RB-Tree + Ready List)와 LT/ET 모드를 설명할 수 있다.",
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
