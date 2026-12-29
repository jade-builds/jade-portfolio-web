import type { CsSlideDeepDive } from "../types";

export const STAGE_2_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  {
    slug: "slide-02-packet-journey",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 2,
    imagePath: "/images/cs-slides/stage-2/slide-02.jpg",
    title: "패킷의 여정: L2~L7 캡슐화와 NIC → 커널 → 유저 공간",
    subtitle:
      "랜카드에 도착한 전기 신호가 DMA, Ring Buffer, SoftIRQ, 소켓 수신 버퍼를 거쳐 애플리케이션의 read() 버퍼까지 올라오는 전 과정을 해부한다.",
    readingMinutes: 9,
    coreQuestion:
      "네트워크 회선 속도는 10Gbps인데 왜 우리 백엔드 서버는 작은 패킷이 몰릴 때 CPU가 100%로 치솟으며 패킷을 드롭할까? 랜카드에서 애플리케이션 메모리까지 데이터가 몇 번의 복사와 문맥 전환을 거치는지 추적해 본다.",
    conceptCards: [
      {
        label: "L2–L7 · ENCAPSULATION",
        title: "계층별 헤더 캡슐화와 MTU 1500B",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "애플리케이션 페이로드 앞에 L7(HTTP) → L4(TCP 20B) → L3(IP 20B) → L2(Ethernet 14B + FCS 4B) 헤더가 차례로 붙어 프레임이 됩니다.",
        backendImpact:
          "이더넷 MTU(1500B)에서 IP·TCP 헤더(40B)를 뺀 MSS(1460B)를 넘기면 패킷 단편화나 세그먼트 분할이 일어나 지연과 재전송 리스크가 커집니다.",
      },
      {
        label: "HARDWARE · DMA & RING BUFFER",
        title: "NIC Ring Buffer와 DMA 직통 기록",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "NIC는 CPU를 거치지 않고 DMA(Direct Memory Access)를 이용해 커널이 미리 할당해 둔 메모리 고리 버퍼(rx_ring)에 패킷을 직접 써넣습니다.",
        backendImpact:
          "트래픽 폭주 시 커널이 `rx_ring`에서 패킷을 비우는 속도보다 NIC가 채우는 속도가 빠르면 NIC 단에서 Ring Buffer Drop이 발생합니다.",
      },
      {
        label: "KERNEL · SK_BUFF & SOFTIRQ",
        title: "NAPI 폴링과 `sk_buff` 프로토콜 스택 처리",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "NIC의 하드웨어 인터럽트(HardIRQ)는 최소화하고, 커널의 `ksoftirqd`가 `NET_RX_SOFTIRQ`로 패킷을 묶어(NAPI) 꺼낸 뒤 `sk_buff` 구조체로 L2→L3→L4를 파싱합니다.",
        backendImpact:
          "초당 패킷 수(PPS)가 급증하면 특정 CPU 코어의 SoftIRQ 점유율(`%si`)이 100%에 달해 애플리케이션 스레드가 실행될 시간을 빼앗깁니다.",
      },
      {
        label: "SYSCALL · USER COPY",
        title: "커널 소켓 버퍼 → 유저 공간 복사",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`read()` 또는 `recv()` 시스템 콜이 호출되면 커널 `sk_receive_queue`에 대기 중이던 페이로드가 각 프로세스의 유저 공간 버퍼로 CPU에 의해 복사됩니다.",
        backendImpact:
          "작은 JSON 응답을 수만 번 주고받으면 시스템 콜 진입·복귀(컨텍스트 전환)와 메모리 복사 비용이 실제 비즈니스 로직보다 커질 수 있습니다.",
      },
    ],
    comparisonTable: {
      title: "수신 경로 단계별 처리 주체와 병목 지점",
      headers: ["수신 단계", "실행 주체", "주요 메모리/버퍼", "포화 시 증상 및 지표"],
      rows: [
        [
          "1. 물리 수신 및 DMA",
          "NIC 하드웨어",
          "NIC FIFO → 커널 `rx_ring`",
          "`rx_dropped` / `ethtool -S`의 `rx_missed_errors` 증가",
        ],
        [
          "2. 프로토콜 스택 파싱",
          "커널 SoftIRQ (`NET_RX`)",
          "`sk_buff` (소켓 버퍼 메타데이터)",
          "`top`에서 `%si` 코어 편중 및 `softnet_stat` time_squeeze 증가",
        ],
        [
          "3. 소켓 수신 큐 적재",
          "커널 TCP/IP 스택",
          "`sk->sk_receive_queue` (`rmem`)",
          "애플리케이션 소비 지연 시 TCP Zero Window 광고",
        ],
        [
          "4. 유저 공간 전달",
          "애플리케이션 + 커널 Syscall",
          "유저 힙/버퍼(`byte[]`)",
          "시스템 콜 빈번 시 `%sys` 상승 및 CPU 캐시 오염",
        ],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: 인터럽트 폭풍을 막는 NAPI와 RSS",
      lead: "패킷이 올 때마다 CPU에 인터럽트를 걸면 10Gbps 환경에서는 CPU가 인터럽트 핸들러만 돌다 죽습니다. 리눅스 커널은 이를 하드웨어와 소프트웨어가 나눠 막습니다.",
      points: [
        {
          title: "1. HardIRQ → NAPI(New API) 폴링 전환",
          detail:
            "패킷이 도착하면 NIC가 단 한 번 HardIRQ를 발생시켜 인터럽트를 끄고, 커널을 `NET_RX_SOFTIRQ` 폴링 모드로 전환합니다. 커널은 한 번의 스케줄링 주기(`net.core.netdev_budget`, 기본 300패킷) 동안 묶음으로 패킷을 꺼내 처리한 뒤 큐가 비면 다시 인터럽트를 켭니다.",
        },
        {
          title: "2. RSS(Receive Side Scaling)로 멀티코어 분산",
          detail:
            "NIC 큐가 하나뿐이면 코어 0번만 `%si` 100%에 걸립니다. 최신 NIC는 패킷의 4-Tuple(Src/Dst IP·Port) 해시를 계산해 여러 RX 큐로 분산하고, 각 큐의 인터럽트를 서로 다른 CPU 코어에 바인딩(IRQ Affinity)해 패킷 파싱을 병렬화합니다.",
        },
        {
          title: "3. `sk_buff` 구조체의 포인터 이동 트릭",
          detail:
            "커널이 L2→L3→L4 헤더를 벗겨낼 때 매번 메모리를 새로 복사하지 않습니다. `sk_buff` 내부의 `data` 포인터만 헤더 길이만큼 뒤로 밀어 다음 계층으로 넘기므로 커널 내부 계층 이동은 포인터 연산만으로 끝납니다.",
        },
      ],
    },
    codeExample: {
      title: "리눅스 커널 NIC Ring Buffer 및 SoftIRQ 병목 점검 명령",
      language: "bash",
      code: `# 1. NIC RX Ring Buffer 크기 확인 및 상향 (패킷 드롭 완화)
ethtool -g eth0
sudo ethtool -G eth0 rx 4096 tx 4096

# 2. CPU 코어별 SoftIRQ 드롭 / time_squeeze 확인
# 컬럼 순서: total_processed | dropped | time_squeeze
awk '{print NR-1, $1, $2, $3}' /proc/net/softnet_stat

# 3. 소켓 수신 버퍼 한도 및 시스템 전체 백로그 확인
sysctl net.core.rmem_max net.core.netdev_max_backlog`,
      explanation:
        "대규모 트래픽 서버에서 애플리케이션 로그에는 에러가 없는데 간헐적 타임아웃이 발생한다면, `softnet_stat`의 `dropped`나 `time_squeeze` 카운터가 올라가고 있는지 먼저 확인해야 합니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 커널 패킷 경로 병목을 어떻게 줄이는가",
      headers: ["기술 / 아키텍처", "병목 해결 방식", "적용 영역과 트레이드오프"],
      rows: [
        [
          "Nginx / Envoy (Keep-Alive + Batching)",
          "시스템 콜당 처리 데이터량을 키우고 TCP 연결을 재사용해 PPS 자체를 절감",
          "일반 L7 API 게이트웨이 표준; 커널 튜닝 없이 큰 효과",
        ],
        [
          "GRO / TSO (Offloading)",
          "NIC/커널이 작은 패킷 여러 개를 큰 가상 패킷 1개로 합쳐 프로토콜 스택 통과 횟수 감소",
          "높은 처리량 확보, 단 패킷 캡처(`tcpdump`) 시 MTU보다 큰 프레임이 보임",
        ],
        [
          "DPDK / XDP (Kernel Bypass)",
          "커널 TCP/IP 스택과 `sk_buff`를 건너뛰고 유저 공간이나 드라이버 직후에서 패킷 직접 처리",
          "초저지연 방화벽·DDoS 방어·고빈도 트레이딩에 사용; 일반 앱 개발 복잡도는 매우 높음",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "초당 요청 수(RPS)는 평상시와 비슷한데 작은 헬스체크 패킷이 초당 수백만 개(High PPS) 들어오자 서버 CPU의 `%si`(SoftIRQ)가 100%에 도달했습니다. 원인은 무엇일까요?",
        hint: "대역폭(bps)이 아니라 패킷 개수(pps)가 커널의 어떤 작업 횟수에 비례하는지 생각해 보세요.",
        answer:
          "NIC DMA와 커널의 `sk_buff` 할당, L2~L4 헤더 파싱, 라우팅 테이블 조회는 패킷 크기가 아니라 **패킷 개수(PPS)**에 비례해 비용이 발생합니다. 작은 패킷이 폭주하면 대역폭은 남아도 SoftIRQ가 코어 시간을 모두 소진해 유저 공간 애플리케이션이 멈춥니다.",
        backendTakeaway:
          "DDoS 방어나 L4/L7 헬스체크 간격 설계 시 대역폭(Mbps)뿐 아니라 반드시 PPS 상한과 코어별 RSS 분산을 고려해야 합니다.",
      },
      {
        question:
          "NIC가 패킷을 메모리에 쓸 때 CPU를 거치지 않기 위해 사용하는 메커니즘과, 이 버퍼가 꽉 차기 전에 커널이 묶음으로 꺼내 가는 메커니즘의 이름을 연결해 보세요.",
        hint: "Direct Memory Access와 인터럽트 폭풍을 막는 폴링 방식입니다.",
        answer:
          "NIC는 **DMA**를 통해 커널 메모리 영역인 **Ring Buffer(`rx_ring`)**에 직접 패킷을 기록하고, 커널은 패킷마다 인터럽트를 받는 대신 **NAPI 폴링**으로 `NET_RX_SOFTIRQ` 주기마다 패킷을 배치 처리합니다.",
        backendTakeaway:
          "`ethtool -S`에서 `rx_missed_errors`가 보이면 애플리케이션보다 먼저 NIC Ring Buffer 크기와 SoftIRQ 예산을 점검해야 합니다.",
      },
    ],
    backToChapterId: "ch1-tcp-tls",
  },
  {
    slug: "slide-03-tcp-handshake-time-wait",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 3,
    imagePath: "/images/cs-slides/stage-2/slide-03.jpg",
    title: "TCP 연결 수립(3-Way)과 종료(4-Way & TIME_WAIT)",
    subtitle:
      "SYN Queue와 Accept Queue에서 연결이 버려지는 이유부터, 먼저 연결을 끊은 쪽에 남는 TIME_WAIT 소켓이 포트를 고갈시키는 메커니즘까지 정리한다.",
    readingMinutes: 10,
    coreQuestion:
      "서버 애플리케이션 코드는 1ms 만에 응답하는데 클라이언트 입장에서는 연결이 지연되거나 간헐적으로 Connection Reset이 뜬다. 커널의 연결 대기 큐 두 개와 TIME_WAIT 상태가 서비스 가용성을 어떻게 좌우할까?",
    conceptCards: [
      {
        label: "KERNEL QUEUE · SYN BACKLOG",
        title: "Half-Open 연결을 담는 SYN Queue",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "클라이언트의 `SYN`을 받고 `SYN-ACK`를 보낸 뒤, 마지막 `ACK`를 기다리는 `SYN_RECV` 상태 연결들이 머무는 커널 큐입니다.",
        backendImpact:
          "SYN Flood 공격이나 `tcp_max_syn_backlog` 부족 시 정상 사용자의 `SYN`까지 드롭되거나 `syncookies` 발동으로 TCP 옵션 협상이 손실됩니다.",
      },
      {
        label: "KERNEL QUEUE · ACCEPT QUEUE",
        title: "완성된 연결을 대기시키는 Accept Queue",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "3-Way Handshake가 완료(`ESTABLISHED`)되어 애플리케이션이 `accept()`로 꺼내 가길 기다리는 큐(`somaxconn` 상한)입니다.",
        backendImpact:
          "워커 스레드 고갈로 `accept()`가 밀리면 Accept Queue가 가득 차 새 연결이 무시되거나 RST가 반환되며, 장애가 외부에선 '서버 다운'처럼 보입니다.",
      },
      {
        label: "TCP STATE · TIME_WAIT",
        title: "Active Closer에 남는 TIME_WAIT (2MSL)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "4-Way Handshake에서 먼저 `FIN`을 보낸 쪽(Active Closer)이 마지막 `ACK` 유실 대비와 네트워크 지연 패킷 소멸을 위해 약 60초(2MSL) 동안 소켓을 유지합니다.",
        backendImpact:
          "API 서버가 외부 PG사나 Redis에 매번 새 연결을 열고 먼저 닫으면 아웃바운드 서버에 `TIME_WAIT`가 수만 개 쌓여 에페메랄 포트가 고갈됩니다.",
      },
      {
        label: "PORT EXHAUSTION · EPHEMERAL",
        title: "4-Tuple 식별과 로컬 포트 한계",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "TCP 연결은 `(Src IP, Src Port, Dst IP, Dst Port)` 4쌍으로 유일성을 보장하며, 클라이언트의 로컬 포트 범위는 기본 약 28,232개(32768~60999)입니다.",
        backendImpact:
          "같은 목적지 `(Dst IP, Dst Port)`로 초당 500건 이상 단기 연결을 새로 맺고 닫으면 60초 안에 로컬 포트가 바닥나 `EADDRNOTAVAIL`이 발생합니다.",
      },
    ],
    comparisonTable: {
      title: "TCP 연결 수립 대기 큐(SYN vs Accept) 비교",
      headers: ["비교 항목", "SYN Queue (Incomplete)", "Accept Queue (Complete)"],
      rows: [
        ["저장되는 연결 상태", "`SYN_RECV` (3-Way 진행 중)", "`ESTABLISHED` (3-Way 완료)"],
        ["크기 결정 파라미터", "`net.ipv4.tcp_max_syn_backlog`", "`min(listen(backlog), net.core.somaxconn)`"],
        ["비워지는 시점", "클라이언트의 마지막 `ACK` 수신 시", "서버 앱이 `accept()` 시스템 콜 호출 시"],
        ["포화 시 증상", "새 `SYN` 드롭 또는 SYN Cookie 동작", "`TcpExtListenOverflows` 증가, 지연/타임아웃"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: Accept Queue Overflow와 `TIME_WAIT`의 진짜 목적",
      lead: "리눅스 커널은 애플리케이션이 느려져 `accept()`를 못 불러도 무작정 연결을 끊지 않고, `tcp_abort_on_overflow` 설정에 따라 조용히 재전송을 유도하거나 RST를 보냅니다.",
      points: [
        {
          title: "1. Accept Queue가 꽉 찼을 때 커널의 기본 동작",
          detail:
            "`tcp_abort_on_overflow = 0`(기본값)이면 커널은 클라이언트의 마지막 `ACK`를 무시합니다. 클라이언트는 연결이 됐다고 착각할 수 있고 서버는 `SYN-ACK`를 재전송하다 백오프 지연(1s, 3s, 7s...)이 발생합니다. 반대로 `1`로 켜면 즉시 `RST`를 보내 클라이언트가 빠르게 실패를 인지하게 만듭니다.",
        },
        {
          title: "2. `TIME_WAIT`가 2MSL(리눅스 고정 60초)을 버티는 이유",
          detail:
            "첫째, 마지막으로 보낸 `ACK`가 유실되면 상대방이 `FIN`을 재전송하는데, 소켓을 바로 지워버렸다면 `RST`로 응답해 상대방의 정상 종료를 망가뜨립니다. 둘째, 이전 연결의 낡은 지연 패킷이 뒤늦게 도착해 같은 4-Tuple로 새로 연 연결의 데이터를 오염시키는 것을 막습니다.",
        },
        {
          title: "3. `tcp_tw_reuse` vs Connection Pool",
          detail:
            "리눅스의 `net.ipv4.tcp_tw_reuse = 1`(또는 `2`: loopback only)은 TCP Timestamp 옵션을 조건으로 아웃바운드 `TIME_WAIT` 소켓을 재사용할 수 있게 합니다. 하지만 근본 해법은 연결을 계속 닫지 않고 HTTP Keep-Alive나 커넥션 풀로 재사용하는 것입니다.",
        },
      ],
    },
    codeExample: {
      title: "Accept Queue 오버플로우 및 TIME_WAIT 상태 실시간 진단",
      language: "bash",
      code: `# 1. 리슨 소켓의 Recv-Q(현재 Accept 대기 수)와 Send-Q(backlog 상한) 확인
ss -lnt '( sport = :8080 )'

# 2. 커널 Listen Queue 오버플로우 누적 카운터 확인
nstat -az TcpExtListenOverflows TcpExtListenDrops

# 3. TCP 상태별 소켓 개수 집계 (TIME_WAIT 폭증 탐지)
ss -tan | awk 'NR>1 {state[$1]++} END {for (s in state) print s, state[s]}' | sort -k2 -nr`,
      explanation:
        "`ss -lnt`에서 `Recv-Q`가 `Send-Q`와 같다면 애플리케이션의 `accept()` 속도보다 유입 연결이 빠르거나 `somaxconn`·`backlog` 설정이 너무 작다는 직접적인 신호입니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 연결 수립과 TIME_WAIT 병목을 어떻게 회피하는가",
      headers: ["기술 / 아키텍처", "운영 전략", "실무 효과와 주의점"],
      rows: [
        [
          "Nginx / Tomcat (`somaxconn` & `acceptCount`)",
          "OS `net.core.somaxconn`을 4096 이상으로 올리고 앱 `backlog`도 함께 상향",
          "트래픽 스파이크 시 순간적인 연결 폭주를 버퍼링(단, 앱 설정만 올리면 OS 상한에 잘림)",
        ],
        [
          "WebClient / OkHttp / gRPC Channel",
          "Keep-Alive + Connection Pool로 단일 TCP 연결 장기 유지",
          "3-Way/TLS 핸드셰이크 비용 제거 및 아웃바운드 `TIME_WAIT` 포트 고갈 원천 차단",
        ],
        [
          "NAT Gateway / Load Balancer",
          "여러 백엔드 IP·Port로 트래픽을 분산해 4-Tuple 공간 확장",
          "초당 수만 아웃바운드 연결이 불가피한 프록시 계층에서 포트 상한 돌파",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Spring Boot 설정에서 `server.tomcat.accept-count=2000`으로 넉넉히 늘렸는데도 `ss -lnt`로 확인해 보니 `Send-Q`(실제 backlog)가 여전히 `128`로 고정되어 있습니다. 왜일까요?",
        hint: "애플리케이션이 `listen(fd, backlog)`에 넘긴 값을 커널이 그대로 쓰는지 확인해 보세요.",
        answer:
          "리눅스 커널은 `listen()`의 `backlog` 인자를 **`net.core.somaxconn` 값으로 상한 제한(clamping)**합니다. 구버전 커널이나 기본 컨테이너 환경에서 `somaxconn`이 128(또는 4096)로 제한되어 있으면 앱 설정만 높여도 커널 Accept Queue 크기는 늘어나지 않습니다.",
        backendTakeaway:
          "트래픽 스파이크 대응 시 애플리케이션 `backlog` 설정과 커널 `net.core.somaxconn`을 반드시 쌍으로 맞춰야 합니다.",
      },
      {
        question:
          "외부 API를 호출하는 A 서버에 `TIME_WAIT` 소켓이 28,000개 쌓여 장애가 났습니다. 왜 상대방(외부 서버)이 아니라 A 서버에 `TIME_WAIT`가 쌓였으며, 이를 없애는 가장 올바른 방법은 무엇일까요?",
        hint: "`Connection: close` 헤더를 누가 보냈고, 4-Way Handshake에서 누가 먼저 `FIN`을 보냈는지 추적해 보세요.",
        answer:
          "`TIME_WAIT`는 항상 **먼저 `FIN`을 보내 연결을 닫는 쪽(Active Closer)**에 남습니다. A 서버가 요청마다 HTTP 커넥션을 끊도록 설정되어 있었기 때문에 A 서버에 `TIME_WAIT`가 누적되어 로컬 에페메랄 포트가 고갈된 것입니다. 해결책은 `tcp_tw_reuse` 같은 임시방편보다 **HTTP Keep-Alive와 Connection Pool**을 활성화해 연결을 재사용하는 것입니다.",
        backendTakeaway:
          "아웃바운드 HTTP 클라이언트(RestTemplate, WebClient, Go http.Client 등)는 기본 커넥션 풀 크기와 idle timeout을 명시적으로 점검해야 합니다.",
      },
    ],
    backToChapterId: "ch1-tcp-tls",
  },
  {
    slug: "slide-04-tcp-flow-congestion",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 4,
    imagePath: "/images/cs-slides/stage-2/slide-04.jpg",
    title: "TCP 흐름 제어(Sliding Window)와 혼잡 제어(Slow Start)",
    subtitle:
      "수신 측 버퍼를 보호하는 rwnd와 망의 폭주를 감지해 전송량을 조절하는 cwnd가 어떻게 맞물려 실제 TCP 처리량(Throughput)을 결정하는지 살펴본다.",
    readingMinutes: 9,
    coreQuestion:
      "서버와 클라이언트 간 대역폭은 1Gbps인데 왜 큰 파일 하나를 내려받을 때 처음 몇 번의 RTT 동안은 속도가 느리다가 점차 빨라질까? 그리고 수신 앱이 느려지면 네트워크는 어떻게 스스로 브레이크를 밟을까?",
    conceptCards: [
      {
        label: "FLOW CONTROL · RWND",
        title: "Sliding Window와 Receive Window (rwnd)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "수신 측이 TCP 헤더의 Window Size 필드로 '내 수신 버퍼에 남은 여유 공간(`rwnd`)'을 송신 측에 매번 알려 과부하를 막습니다.",
        backendImpact:
          "애플리케이션이 소켓에서 `read()`를 제때 호출하지 않으면 `rwnd`가 0(Zero Window)으로 떨어져 송신 서버가 대기 상태에 빠집니다.",
      },
      {
        label: "CONGESTION · CWND & SLOW START",
        title: "Congestion Window (cwnd)와 Slow Start",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "송신 측이 네트워크 망의 수용력을 가늠하기 위해 초기 `cwnd`(보통 10 MSS ≒ 14.6KB)부터 시작해 ACK마다 지수적으로(Slow Start) 키워 나갑니다.",
        backendImpact:
          "초기 10 MSS 때문에 매 요청마다 새 TCP 연결을 열면 100KB짜리 JSON을 보낼 때도 불필요한 추가 RTT 왕복이 강제됩니다.",
      },
      {
        label: "ALGORITHM · CUBIC vs BBR",
        title: "손실 기반(CUBIC) vs 병목 대역폭 기반(BBR)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "전통적 CUBIC은 패킷 유실이 발생해야 `cwnd`를 줄이는 반면, Google BBR은 RTT와 전달 속도를 측정해 버퍼가 차기 직전 지점을 유지합니다.",
        backendImpact:
          "모바일/장거리 WAN 환경에서 패킷 손실이 조금만 나도 CUBIC은 속도가 반 토막 나지만, BBR은 높은 처리량과 낮은 지연을 동시에 유지합니다.",
      },
      {
        label: "BANDWIDTH-DELAY · BDP",
        title: "BDP(Bandwidth-Delay Product)와 소켓 버퍼 상한",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "왕복 시간 동안 회선 위에 떠 있을 수 있는 최대 데이터량(`대역폭 × RTT`)만큼 `rwnd`/`cwnd`와 커널 버퍼(`rmem`/`wmem`)가 확보되어야 풀 스피드가 나옵니다.",
        backendImpact:
          "리전 간(예: 서울↔버지니아, RTT 180ms) 대용량 복제 시 기본 소켓 버퍼가 작으면 회선이 놀아도 속도가 몇 MB/s로 제한됩니다.",
      },
    ],
    comparisonTable: {
      title: "흐름 제어(Flow Control) vs 혼잡 제어(Congestion Control)",
      headers: ["비교 항목", "흐름 제어 (Flow Control)", "혼잡 제어 (Congestion Control)"],
      rows: [
        ["보호 대상", "수신 측 호스트(소켓 버퍼 + 앱)", "중간 네트워크 망(라우터·스위치 큐)"],
        ["핵심 제어 변수", "`rwnd` (Receiver Window, 패킷 헤더에 명시)", "`cwnd` (Congestion Window, 송신 측 내부 추정)"],
        ["실제 전송 가능량", "`min(rwnd, cwnd)` 만큼 ACK 없이 연속 전송", "`min(rwnd, cwnd)` 만큼 ACK 없이 연속 전송"],
        ["감속 트리거", "수신 앱의 `read()` 지연으로 버퍼 고갈", "패킷 유실(3 Dup ACK / RTO) 또는 RTT 급증"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: InitCWND 10, Bufferbloat, 그리고 BBR",
      lead: "리눅스 커널의 TCP 송신 엔진은 단순히 데이터를 밀어 넣는 것이 아니라 매 RTT마다 `min(cwnd, rwnd)`를 계산해 Pacing(균등 간격 송신)까지 수행합니다.",
      points: [
        {
          title: "1. 왜 초기 `cwnd`가 10 MSS(약 14.6KB)인가?",
          detail:
            "과거 RFC 3390에서는 `initcwnd`가 2~4 MSS였으나, 웹 페이지와 API 응답 크기가 커지면서 Google 연구를 거쳐 RFC 6928(`initcwnd = 10`)이 리눅스 기본값이 되었습니다. 연결 직후 첫 RTT에 14.6KB까지 한 번에 보낼 수 있어 작은 API 응답은 1 RTT 안에 끝납니다.",
        },
        {
          title: "2. Nagle 알고리즘과 Delayed ACK의 40~200ms 함정",
          detail:
            "송신 측의 Nagle 알고리즘('이전 ACK가 올 때까지 작은 패킷을 모아서 보냄')과 수신 측의 Delayed ACK('ACK를 바로 안 보내고 최대 40ms 기다렸다 합쳐 보냄')가 만나면, 작은 쓰기를 두 번 연속 할 때 무조건 40ms 지연이 걸립니다. 백엔드 소켓에서는 `TCP_NODELAY`를 켜서 Nagle을 끄는 것이 표준입니다.",
        },
        {
          title: "3. Bufferbloat와 BBR의 패러다임 전환",
          detail:
            "라우터 버퍼가 과도하게 크면 패킷이 버려지기 전까지 CUBIC이 계속 `cwnd`를 키워 수백 ms의 큐잉 지연(Bufferbloat)을 만듭니다. BBR은 패킷 유실을 기다리지 않고 최소 RTT와 최대 대역폭(BtlBw)을 추적해 큐가 쌓이지 않는 최적 전송률로 페이싱합니다.",
        },
      ],
    },
    codeExample: {
      title: "Go 소켓에서 `TCP_NODELAY` 확인 및 리눅스 BBR 활성화 설정",
      language: "bash",
      code: `# 1. 현재 사용 중인 TCP 혼잡 제어 알고리즘 및 가용 모듈 확인
sysctl net.ipv4.tcp_congestion_control
sysctl net.ipv4.tcp_available_congestion_control

# 2. Google BBR + Fair Queue(fq) 페이싱 활성화 (원거리/모바일 트래픽 지연 개선)
sudo sysctl -w net.core.default_qdisc=fq
sudo sysctl -w net.ipv4.tcp_congestion_control=bbr

# 3. 특정 연결의 현재 cwnd, rtt, send/recv 버퍼 상태 실시간 조회
ss -tin '( dport = :443 or sport = :443 )'`,
      explanation:
        "`ss -tin`을 실행하면 각 연결의 `cwnd`, `rtt`, `retrans` 수치를 직접 볼 수 있습니다. 장거리 API 호출이나 CDN 오리진 서버라면 `fq + bbr` 조합만으로도 꼬리 지연(P99)이 크게 줄어드는 경우가 많습니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 TCP 윈도우와 혼잡 제어를 어떻게 다루는가",
      headers: ["기술 / 아키텍처", "TCP 제어 최적화", "효과와 트레이드오프"],
      rows: [
        [
          "Kafka / Redis / MySQL 드라이버",
          "`TCP_NODELAY = true` 기본 활성화",
          "Nagle + Delayed ACK 충돌로 인한 40ms 단위 마이크로 지연 원천 제거",
        ],
        [
          "CDN / 동영상 스트리밍 (Cloudflare, YouTube)",
          "리눅스 커널 `tcp_congestion_control = bbr` 채택",
          "모바일 무선 망의 일시적 패킷 로스에서도 처리량 급락 방지 및 버퍼 지연 최소화",
        ],
        [
          "리전 간 DB 복제 (Cross-Region Replication)",
          "`net.ipv4.tcp_rmem` / `tcp_wmem` 상한을 BDP 이상으로 확장",
          "RTT가 150ms 이상인 대륙 간 링크에서도 단일 TCP 스트림 대역폭 포화 방지",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "가상 서버 간 작은 RPC 메시지를 두 번 나눠 `write()` 했더니 100마이크로초면 끝날 작업이 정확히 40ms씩 규칙적으로 지연되었습니다. 어떤 두 가지 TCP 기능의 충돌 때문일까요?",
        hint: "작은 패킷을 아끼려는 송신 측 규칙과, ACK를 아끼려는 수신 측 규칙을 떠올려 보세요.",
        answer:
          "송신 측의 **Nagle 알고리즘**과 수신 측의 **Delayed ACK**가 맞물린 전형적인 데드락성 지연입니다. 첫 패킷의 ACK를 기다리느라 두 번째 작은 패킷을 못 보내고, 수신 측은 두 번째 데이터를 기다리느라 40ms 동안 ACK를 미루기 때문입니다. 소켓 옵션 **`TCP_NODELAY`**를 활성화하면 해결됩니다.",
        backendTakeaway:
          "저지연 RPC나 메시지 브로커 클라이언트를 직접 구현할 때는 반드시 `setTcpNoDelay(true)`를 기본값으로 확인하세요.",
      },
      {
        question:
          "유휴 상태였던 HTTP/2 커넥션을 10분 만에 다시 썼더니 첫 응답이 유독 느리게 돌아왔습니다. `tcp_slow_start_after_idle` 옵션과 연관 지어 설명해 보세요.",
        hint: "커널이 오랫동안 패킷을 안 보낸 연결의 `cwnd`를 어떻게 초기화하는지 생각해 보세요.",
        answer:
          "리눅스 기본 설정(`net.ipv4.tcp_slow_start_after_idle = 1`)에서는 일정 시간(1 RTO 이상) 데이터가 흐르지 않은 유휴 연결의 **`cwnd`를 초기값(10 MSS)으로 다시 줄여버립니다**. 따라서 커넥션 풀에서 오래 쉬던 연결로 큰 응답을 보내면 다시 Slow Start를 밟아 초기 RTT가 늘어납니다.",
        backendTakeaway:
          "대용량 전송이 잦은 내부 백엔드 풀이나 CDN 구간에서는 `tcp_slow_start_after_idle = 0` 설정을 검토할 가치가 있습니다.",
      },
    ],
    backToChapterId: "ch1-tcp-tls",
  },
  {
    slug: "slide-05-tls-13-handshake",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 5,
    imagePath: "/images/cs-slides/stage-2/slide-05.jpg",
    title: "HTTPS와 TLS 1.3: 1-RTT 핸드셰이크와 세션 재개",
    subtitle:
      "TCP 연결 위에 암호화 채널을 올릴 때 왜 TLS 1.2는 2-RTT가 들었고, TLS 1.3은 어떻게 1-RTT와 0-RTT까지 단축했는지 그리고 0-RTT의 재전송 위험까지 짚어본다.",
    readingMinutes: 9,
    coreQuestion:
      "HTTPS를 적용하면 왜 첫 요청 지연(TTFB)이 급격히 늘어날까? TLS 1.3이 키 교환과 인증서 검증을 단 한 번의 왕복(1-RTT)으로 압축한 구조와, 세션 재개(0-RTT)를 API 서버에 함부로 켜면 안 되는 이유는 무엇일까?",
    conceptCards: [
      {
        label: "TLS 1.2 vs 1.3 · RTT",
        title: "추측 기반 Key Share로 1-RTT 달성",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "TLS 1.2는 암호군 협상(1 RTT) 후 키 교환(1 RTT)으로 2 RTT가 필요했지만, TLS 1.3은 `ClientHello`에 가장 유력한 ECDHE 공개키를 미리 담아 1 RTT로 끝냅니다.",
        backendImpact:
          "서울↔도쿄(RTT 35ms)만 되어도 TCP(1 RTT) + TLS 1.3(1 RTT)을 매번 새로 맺으면 데이터 전송 전에 70ms가 날아갑니다.",
      },
      {
        label: "SECURITY · FORWARD SECRECY",
        title: "완전 순방향 비밀성(PFS) 강제와 약한 암호 제거",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "TLS 1.3은 정적 RSA 키 교환과 취약한 CBC/SHA-1 암호군을 완전히 폐기하고 매 세션마다 임시 ECDHE 키(Ephemeral Key)를 생성합니다.",
        backendImpact:
          "훗날 서버의 개인키(Private Key)가 탈취되더라도 과거에 도청해 저장해 둔 트래픽은 복호화할 수 없으며, CPU 연산도 AEAD(AES-GCM/ChaCha20)로 단순화됩니다.",
      },
      {
        label: "RESUMPTION · PSK & 0-RTT",
        title: "Session Ticket (PSK)과 0-RTT Early Data",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "이전 연결에서 발급받은 Pre-Shared Key(Session Ticket)를 보유한 클라이언트는 재접속 시 핸드셰이크 대기 없이 첫 패킷에 암호화된 HTTP 요청을 실어 보냅니다.",
        backendImpact:
          "0-RTT Early Data는 네트워크 공격자가 패킷을 가로채 그대로 다시 보내는 **Replay Attack(재전송 공격)**에 취약해 결제·POST 요청에는 금지해야 합니다.",
      },
      {
        label: "TERMINATION · OFFLOADING",
        title: "TLS Termination 위치와 인증서 검증 비용",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "암호화/복호화와 비대칭키 서명 연산을 각 애플리케이션(Tomcat/Go)이 할지, 앞단의 ALB/Envoy/Nginx에서 종료(Termination)할지 결정합니다.",
        backendImpact:
          "L7 프록시에서 TLS를 종료하면 앱 CPU 부담을 덜고 HTTP/2·라우팅을 한곳에서 처리할 수 있으며, 내부망까지 암호화가 필요하면 mTLS로 연결합니다.",
      },
    ],
    comparisonTable: {
      title: "TLS 1.2 vs TLS 1.3 핸드셰이크 및 보안 비교",
      headers: ["비교 항목", "TLS 1.2", "TLS 1.3 (RFC 8446)"],
      rows: [
        ["기본 핸드셰이크 왕복", "2-RTT (TCP 포함 총 3-RTT)", "1-RTT (TCP 포함 총 2-RTT)"],
        ["키 교환 방식", "RSA 정적 교환 허용 + DHE/ECDHE", "임시 (EC)DHE만 허용 (PFS 100% 강제)"],
        ["세션 재개 성능", "1-RTT (Session ID / Ticket)", "0-RTT Early Data 지원 (단, Replay 취약점 존재)"],
        ["지원 암호화 스위트", "수십 종 (RC4/CBC 등 레거시 포함)", "5종 AEAD 스위트만 허용 (AES-GCM, ChaCha20-Poly1305)"],
      ],
    },
    kernelDeepDive: {
      title: "커널·라이브러리 내부로 한 걸음 더: TLS 레코드 오버헤드와 kTLS",
      lead: "TLS는 애플리케이션과 소켓 사이 유저 공간(OpenSSL, BoringSSL, JSSE)에서 동작하기 때문에 대용량 전송 시 의외의 CPU와 메모리 복사 비용이 숨어 있습니다.",
      points: [
        {
          title: "1. 유저 공간 암복호화로 인한 Zero-Copy 단절",
          detail:
            "평문 파일을 그대로 보내는 `sendfile()`과 달리, 일반 OpenSSL 기반 TLS는 커널 페이지 캐시에서 파일을 유저 공간으로 읽어 암호화한 뒤 다시 커널 소켓 버퍼로 써야 합니다. 이 과정에서 유저-커널 복사가 추가됩니다.",
        },
        {
          title: "2. 리눅스 커널 TLS (kTLS)와 NIC 오프로딩",
          detail:
            "최신 리눅스(4.13+, Nginx 1.21.4+)는 핸드셰이크만 유저 공간(OpenSSL)에서 끝낸 뒤 세션 키를 커널에 내려보내는 **kTLS**를 지원합니다. 대칭키 AES-GCM 암호화를 커널이나 NIC 하드웨어가 직접 처리하므로 `sendfile()` Zero-Copy가 TLS 위에서도 다시 살아납니다.",
        },
        {
          title: "3. TLS Record Size와 첫 바이트 지연",
          detail:
            "TLS는 최대 16KB 단위의 레코드로 묶어 암호화·인증 태그를 붙입니다. 수신 측은 레코드 전체가 도착해야 복호화할 수 있으므로, 작은 API 응답보다 큰 페이로드에서 레코드 크기가 튜닝 포인트가 됩니다(Nginx `ssl_buffer_size` 기본 16KB → 저지연 API는 4KB로 줄이기도 함).",
        },
      ],
    },
    codeExample: {
      title: "Nginx에서 TLS 1.3 + OCSP Stapling + 안전한 세션 티켓 설정",
      language: "nginx",
      code: `server {
    listen 443 ssl http2;
    server_name api.example.com;

    # TLS 1.2/1.3만 허용하고 강력한 AEAD 암호군 우선
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers off;

    # 세션 캐시로 재접속 CPU 서명 연산 절감 (0-RTT는 멱등한 GET 외엔 주의)
    ssl_session_cache shared:SSL:20m;
    ssl_session_timeout 1d;
    ssl_early_data off;

    # OCSP Stapling으로 클라이언트의 인증서 폐기 조회 왕복 제거
    ssl_stapling on;
    ssl_stapling_verify on;
}`,
      explanation:
        "전자상거래나 인증 API 서버에서는 `ssl_early_data off`로 0-RTT를 꺼 Replay Attack 위험을 막는 것이 안전하며, `ssl_stapling on`으로 클라이언트가 CA 서버에 인증서 유효성을 따로 물어보는 지연을 없앨 수 있습니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 TLS 핸드셰이크와 암복호화 비용을 어떻게 관리하는가",
      headers: ["기술 / 아키텍처", "TLS 운영 패턴", "실무 효과와 트레이드오프"],
      rows: [
        [
          "AWS ALB / Cloudflare Edge",
          "엣지/LB에서 TLS 1.3 종료 + 세션 티켓 키 자동 로테이션",
          "사용자 가장 가까운 POP에서 1-RTT 핸드셰이크를 끝내 백엔드 서버 CPU 보호",
        ],
        [
          "Istio / Envoy Service Mesh (mTLS)",
          "파드 간 장기 HTTP/2 커넥션 위에서 1회 mTLS 수립 후 지속 재사용",
          "제로 트러스트 보안 확보, 대신 사이드카 프록시 암복호화 메모리/CPU 비용 발생",
        ],
        [
          "Netflix / CDN 정적 미디어 서빙",
          "FreeBSD/Linux kTLS + `sendfile()` 결합",
          "TLS가 켜진 상태에서도 유저 공간 메모리 복사 없이 100Gbps+ 영상 스트리밍 처리",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 API 게이트웨이에서 지연을 줄이겠다고 TLS 1.3 `0-RTT Early Data`를 켰을 때 발생할 수 있는 치명적인 보안 사고 시나리오는 무엇일까요?",
        hint: "0-RTT 패킷은 서버가 클라이언트에게 일회성 난수(Nonce)를 새로 확인하기 전에 애플리케이션으로 전달됩니다.",
        answer:
          "`0-RTT`로 전송된 `POST /payments/charge` 요청은 서버의 최신 챌린지 검증 없이 바로 실행됩니다. 공격자가 네트워크에서 이 0-RTT 암호문 패킷을 복사해 그대로 여러 번 재전송(**Replay Attack**)하면 결제가 중복 실행될 수 있습니다. 따라서 0-RTT는 멱등성이 보장된 `GET` 조회나 정적 리소스에만 제한적으로 허용해야 합니다.",
        backendTakeaway:
          "성능 옵션이라도 상태 변경(Non-idempotent) API에는 0-RTT를 비활성화하거나 애플리케이션 레벨의 멱등성 키 검증이 필수입니다.",
      },
      {
        question:
          "TLS 1.3은 왜 과거의 정적 RSA 키 교환 방식을 없애고 모든 연결에 임시 ECDHE 키 교환을 강제했을까요?",
        hint: "수년 뒤 서버의 SSL 인증서 개인키가 유출되었을 때 과거 패킷 도청본이 안전한지 생각해 보세요.",
        answer:
          "**완전 순방향 비밀성(Perfect Forward Secrecy, PFS)**을 보장하기 위해서입니다. 정적 RSA 방식은 서버 개인키 하나만 유출되면 수년 전에 수집해 둔 암호화 트래픽까지 전부 복호화됩니다. 반면 ECDHE는 세션마다 일회용 대칭키를 협상하고 폐기하므로 서버 개인키가 뚫려도 과거 세션은 안전합니다.",
        backendTakeaway:
          "레거시 클라이언트 호환 때문에 TLS 1.2를 유지하더라도 암호군에서 정적 RSA 키 교환은 반드시 제외해야 합니다.",
      },
    ],
    backToChapterId: "ch1-tcp-tls",
  },
  {
    slug: "slide-06-http-evolution-quic",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 6,
    imagePath: "/images/cs-slides/stage-2/slide-06.jpg",
    title: "HTTP/1.1 → HTTP/2 → HTTP/3 (QUIC) 진화",
    subtitle:
      "텍스트 기반 순차 처리의 HTTP/1.1 HOL Blocking부터, 단일 TCP 멀티플렉싱의 한계(TCP HOL)를 넘어 UDP 기반 QUIC 독립 스트림으로 진화한 배경을 파헤친다.",
    readingMinutes: 10,
    coreQuestion:
      "HTTP/2가 하나의 커넥션으로 수십 개 요청을 동시에 보내는 멀티플렉싱을 도입했는데도, 왜 지하철이나 엘리베이터 같은 불안정한 모바일 환경에서는 오히려 HTTP/1.1보다 느려지는 현상이 발생했을까?",
    conceptCards: [
      {
        label: "HTTP/1.1 · APP HOL BLOCKING",
        title: "파이프라이닝 실패와 6개 커넥션 편법",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "HTTP/1.1은 응답이 요청 순서대로 와야 해서 앞 요청이 DB에서 막히면 뒤 요청도 대기(Application HOL)합니다. 브라우저는 도메인당 TCP 6개를 여는 편법을 썼습니다.",
        backendImpact:
          "서버 입장에서는 동시 접속자 수 × 6배의 TCP 소켓과 TLS 핸드셰이크를 감당해야 하는 연결 폭증 문제가 생겼습니다.",
      },
      {
        label: "HTTP/2 · MULTIPLEXING & HPACK",
        title: "바이너리 프레임과 단일 연결 멀티플렉싱",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "요청·응답을 Stream ID가 붙은 작은 Frame으로 쪼개 하나의 TCP 커넥션 위에 섞어 보내고, HPACK으로 반복 HTTP 헤더를 압축합니다.",
        backendImpact:
          "커넥션 수가 크게 줄고 gRPC의 양방향 스트리밍 기반이 되었지만, 모든 스트림이 하나의 TCP 순서 보장에 묶이는 약점이 남았습니다.",
      },
      {
        label: "HTTP/2 LIMIT · TCP HOL BLOCKING",
        title: "패킷 1개 유실 시 전체 스트림 정지",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "커널 TCP 스택은 HTTP/2 스트림을 모릅니다. TCP 세그먼트 1개만 유실되어도 뒤에 도착한 다른 스트림의 프레임까지 커널 버퍼에서 대기합니다.",
        backendImpact:
          "패킷 손실률이 2%를 넘는 무선 환경에서는 다중 TCP를 쓰는 HTTP/1.1보다 단일 TCP인 HTTP/2의 체감 속도가 떨어질 수 있습니다.",
      },
      {
        label: "HTTP/3 · QUIC OVER UDP",
        title: "UDP 위 독립 스트림과 Connection ID 로밍",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "QUIC은 UDP 위에서 유저 공간 전송 계층을 새로 구현해 스트림별 독립 재전송을 지원하고, IP가 바뀌어도 `Connection ID`로 연결을 유지합니다.",
        backendImpact:
          "스마트폰이 Wi-Fi에서 5G로 전환될 때 TCP+TLS를 다시 맺지 않고 즉시 통신을 이어가며 1-RTT 연결 수립을 기본 제공합니다.",
      },
    ],
    comparisonTable: {
      title: "HTTP 세대별 전송 계층 및 HOL Blocking 해결 비교",
      headers: ["비교 항목", "HTTP/1.1", "HTTP/2", "HTTP/3 (QUIC)"],
      rows: [
        ["전송 프로토콜", "TCP (텍스트 기반)", "TCP (바이너리 프레임)", "UDP + QUIC (암호화 기본 내장)"],
        ["HTTP 계층 HOL", "발생 (응답 순서 강제)", "해결 (스트림 멀티플렉싱)", "해결 (독립 스트림)"],
        ["TCP 계층 HOL", "연결당 1요청이라 영향 분산", "발생 (단일 TCP 패킷 유실 시 전체 멈춤)", "해결 (스트림별 독립 패킷 복구)"],
        ["헤더 압축", "없음 (매번 평문 반복)", "HPACK (정적/동적 테이블)", "QPACK (비순서 도착 대응)"],
        ["모바일 IP 변경 대응", "연결 끊김 (재핸드셰이크)", "연결 끊김 (재핸드셰이크)", "Connection ID로 무중단 유지"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: 왜 QUIC은 TCP를 고치지 않고 UDP를 택했을까?",
      lead: "TCP는 수십 년간 OS 커널과 전 세계 방화벽·미들박스(NAT, 라우터)에 굳어져 있어, 프로토콜 구조를 바꾸면 중간 장비들이 패킷을 버리는 'Protocol Ossification' 문제가 발생합니다.",
      points: [
        {
          title: "1. OS 커널 업데이트 없이 진화하는 유저 공간 전송 계층",
          detail:
            "새 TCP 확장을 배포하려면 리눅스·윈도우·iOS 커널 업데이트가 전 세계에 퍼질 때까지 10년이 걸립니다. QUIC은 UDP 페이로드 안에 전송 제어·암호화(TLS 1.3)·혼잡 제어를 유저 공간 라이브러리로 올려 앱 업데이트만으로 즉시 프로토콜을 개선할 수 있습니다.",
        },
        {
          title: "2. 미들박스의 간섭을 막는 헤더 암호화",
          detail:
            "QUIC은 Connection ID 같은 최소 정보만 남기고 시퀀스 번호, ACK 프레임, 스트림 헤더까지 TLS 1.3으로 암호화합니다. 덕분에 중간 NAT나 ISP 장비가 패킷 흐름을 임의로 조작하거나 드롭하지 못합니다.",
        },
        {
          title: "3. UDP 성능 한계를 돌파하는 GSO/GRO와 CPU 비용",
          detail:
            "초기 QUIC은 UDP 패킷마다 `sendmsg()` 시스템 콜을 호출해 TCP보다 CPU를 많이 먹었습니다. 최신 리눅스에서는 `UDP_SEGMENT`(GSO)와 `recvmmsg()` 배치 처리로 시스템 콜 횟수를 줄여 TCP에 근접한 처리량을 내고 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "Nginx에서 HTTP/2 + HTTP/3(QUIC) 동시 서빙 및 Alt-Svc 광고",
      language: "nginx",
      code: `server {
    # TCP 443(HTTP/2)과 UDP 443(HTTP/3 QUIC)을 함께 리슨
    listen 443 ssl;
    listen 443 quic reuseport;
    http2 on;

    ssl_protocols TLSv1.3;
    ssl_certificate     /etc/ssl/certs/site.crt;
    ssl_certificate_key /etc/ssl/private/site.key;

    # 브라우저에게 HTTP/3 지원 여부를 응답 헤더로 알림 (86400초 동안 캐시)
    add_header Alt-Svc 'h3=":443"; ma=86400' always;
}`,
      explanation:
        "HTTP/3는 첫 접속 시 TCP(HTTP/2)로 `Alt-Svc: h3=\":443\"` 헤더를 받아 다음 요청부터 UDP 443으로 업그레이드하거나 브라우저가 경쟁 연결(Happy Eyeballs)로 전환합니다. 방화벽에서 UDP 443을 함께 열어야 실제로 동작합니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 HTTP/2와 HTTP/3를 어디에 배치하는가",
      headers: ["기술 / 아키텍처", "프로토콜 선택", "선택 이유와 트레이드오프"],
      rows: [
        [
          "CDN / Edge (Cloudflare, CloudFront)",
          "클라이언트 ↔ 엣지 구간 HTTP/3(QUIC)",
          "모바일 무선 망 패킷 손실과 Wi-Fi↔5G 전환이 잦은 마지막 구간(Last Mile) 지연 크게 개선",
        ],
        [
          "내부 마이크로서비스 (gRPC)",
          "서비스 간 HTTP/2 over TCP (신뢰성 있는 데이터센터 내부망)",
          "데이터센터 내부는 패킷 유실률이 극히 낮아 TCP 하드웨어 오프로딩과 낮은 CPU 사용률이 유리",
        ],
        [
          "기업용 사내망 / 일부 클라우드 프록시",
          "HTTP/2 폴백 유지",
          "일부 기업 방화벽이 UDP 443 트래픽을 차단하므로 HTTP/3 단독 사용 불가, 병행 필수",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "내부 데이터센터 내 마이크로서비스 간 gRPC 통신에는 HTTP/3 대신 여전히 HTTP/2(TCP)가 널리 쓰입니다. 그 반대로 모바일 사용자와 맞닿은 CDN 엣지에서는 HTTP/3가 압도적으로 유리한 이유는 무엇일까요?",
        hint: "패킷 유실률, 네트워크 전환(로밍), 그리고 CPU 암복호화/오프로딩 비용을 구간별로 비교해 보세요.",
        answer:
          "데이터센터 내부망은 패킷 유실률이 거의 0에 가까워 TCP HOL Blocking이 거의 안 일어나며, NIC의 TCP 하드웨어 오프로딩(TSO/GRO)으로 CPU 효율이 높습니다. 반면 모바일 Last Mile 구간은 패킷 손실과 IP 변경(Wi-Fi↔5G)이 잦아 스트림 독립 복구와 Connection ID 기반 로밍을 제공하는 HTTP/3가 체감 지연을 극적으로 줄여줍니다.",
        backendTakeaway:
          "엣지(ALB/CloudFront/CDN)에서 HTTP/3를 받아주고, 백엔드 내부 구간은 HTTP/2 또는 HTTP/1.1 Keep-Alive로 연결하는 하이브리드 구성이 실무 표준입니다.",
      },
      {
        question:
          "HTTP/2에서 `HPACK` 헤더 압축 테이블이 요청 간에 상태를 공유함에도 불구하고, HTTP/3에서는 왜 `QPACK`이라는 새 압축 스펙으로 교체해야 했을까요?",
        hint: "UDP 기반 QUIC에서는 서로 다른 스트림의 패킷이 순서대로 도착한다는 보장이 없습니다.",
        answer:
          "HTTP/2의 HPACK은 단일 TCP 연결의 엄격한 순서 보장에 의존해 동적 헤더 테이블을 순차 업데이트합니다. 하지만 HTTP/3에서는 스트림 A와 스트림 B의 패킷이 뒤바뀌어 도착할 수 있어 HPACK을 그대로 쓰면 디코딩 테이블이 깨집니다. QPACK은 비순서 도착 환경에서도 테이블 동기화 지연을 막도록 설계되었습니다.",
        backendTakeaway:
          "프로토콜 계층의 순서 보장 모델이 바뀌면 그 위의 압축·상태 머신 설계도 함께 달라져야 합니다.",
      },
    ],
    backToChapterId: "ch2-http-lb",
  },
  {
    slug: "slide-07-l4-vs-l7-load-balancing",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 7,
    imagePath: "/images/cs-slides/stage-2/slide-07.jpg",
    title: "로드밸런싱: L4 (IP/Port) vs L7 (HTTP/URL)",
    subtitle:
      "패킷을 열어보지 않고 포워딩하는 L4와, TLS를 종료하고 HTTP 요청 단위로 라우팅하는 L7의 차이와 gRPC(HTTP/2) 트래픽 쏠림 원인을 분석한다.",
    readingMinutes: 9,
    coreQuestion:
      "왜 대규모 서비스는 L7 로드밸런서(ALB/Envoy/Nginx) 하나만 쓰지 않고 맨 앞에 L4(NLB/LVS)를 세우는 2단 구조를 쓸까? 그리고 L4 환경에서 gRPC를 돌리면 왜 특정 파드만 CPU가 터질까?",
    conceptCards: [
      {
        label: "TRANSPORT LAYER · L4 LB",
        title: "4-Tuple 기반 초고속 패킷 분산 (NLB/IPVS)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "IP와 Port만 보고 백엔드 서버를 선택하며, NAT 또는 DSR(Direct Server Return)로 커널/하드웨어 수준에서 패킷을 넘깁니다.",
        backendImpact:
          "TLS 복호화나 HTTP 파싱이 없어 수백만 PPS를 지연 없이 버티지만, URL 경로나 헤더를 보고 분기할 수는 없습니다.",
      },
      {
        label: "APPLICATION LAYER · L7 LB",
        title: "TLS 종료 및 HTTP 요청 단위 라우팅 (ALB/Envoy)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "클라이언트와 TCP+TLS 연결을 직접 종료하고, HTTP 요청을 파싱한 뒤 백엔드 서버와 별도의 업스트림 커넥션 풀로 통신합니다.",
        backendImpact:
          "Path 라우팅(`/api/v1` vs `/admin`), 카나리 가중치 분배, Rate Limiting, WAF 검사가 가능하지만 프록시 CPU·메모리 비용이 듭니다.",
      },
      {
        label: "TOPOLOGY · DSR",
        title: "DSR (Direct Server Return) 응답 우회",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "요청 패킷은 L4 LB가 받되 백엔드 서버가 MAC 주소 변조를 통해 응답 패킷은 LB를 거치지 않고 클라이언트로 직접 돌려보냅니다.",
        backendImpact:
          "요청은 작고 응답(동영상·이미지)이 수십 배 큰 서비스에서 L4 LB의 아웃바운드 대역폭 병목을 없애주는 핵심 기법입니다.",
      },
      {
        label: "HTTP/2 PINNING · L4 TRAP",
        title: "gRPC(HTTP/2)와 L4 로드밸런서의 커넥션 쏠림",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "L4는 '새 TCP 연결'이 맺어질 때만 백엔드를 고릅니다. HTTP/2는 연결 하나를 오래 유지한 채 수만 개 RPC를 태워 보냅니다.",
        backendImpact:
          "Kubernetes `ClusterIP`(iptables/IPVS 기반 L4)로 gRPC 파드를 호출하면 오토스케일링으로 파드가 늘어도 기존 연결이 유지돼 트래픽이 분산되지 않습니다.",
      },
    ],
    comparisonTable: {
      title: "L4 로드밸런서 vs L7 로드밸런서 아키텍처 비교",
      headers: ["비교 항목", "L4 로드밸런서 (NLB, LVS/IPVS)", "L7 로드밸런서 (ALB, Nginx, Envoy)"],
      rows: [
        ["분산 단위", "TCP/UDP 연결(Connection) 단위", "HTTP/gRPC 요청(Request) 단위"],
        ["TLS 처리", "Pass-through (백엔드 서버가 직접 복호화)", "TLS Termination 가능 (LB에서 복호화)"],
        ["라우팅 기준", "VIP, Port, 4-Tuple 해시", "Host, URI Path, Header, Cookie, JWT"],
        ["클라이언트 IP 보존", "DSR 또는 Proxy Protocol / XDP 보존", "`X-Forwarded-For` 헤더 삽입 필요"],
        ["HTTP/2 · gRPC 분산", "불균형 발생 (장기 연결 고정)", "요청 단위 균등 분산 가능"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: L4의 ConnTrack 테이블과 kube-proxy의 한계",
      lead: "L4 로드밸런서라고 해서 아무 상태도 안 가지는 것은 아닙니다. 같은 TCP 연결의 후속 패킷들을 항상 동일한 백엔드로 보내려면 커널 연결 추적 테이블을 유지해야 합니다.",
      points: [
        {
          title: "1. L4 NAT 모드와 ConnTrack 테이블 포화",
          detail:
            "리눅스 `iptables`나 `IPVS` NAT 모드는 `nf_conntrack` 테이블에 모든 활성 연결의 NAT 매핑을 기록합니다. 단기 연결 폭주나 DDoS 시 `nf_conntrack_max`가 가득 차면 정상 패킷까지 드롭됩니다(`nf_conntrack: table full, dropping packet`).",
        },
        {
          title: "2. `iptables` O(N) 체인 vs `IPVS` O(1) 해시",
          detail:
            "Kubernetes 기본 `kube-proxy`의 `iptables` 모드는 서비스와 파드가 수천 개로 늘면 패킷마다 선형 룰을 순회해 지연이 커집니다. `IPVS` 또는 `eBPF(Cilium)` 모드로 전환하면 해시 테이블 기반 O(1) 룩업으로 커널 포워딩 성능을 크게 높일 수 있습니다.",
        },
        {
          title: "3. L7 LB의 Connection Pool Multiplexing 효과",
          detail:
            "L7 프록시(Envoy 등)는 외부 클라이언트 1만 개의 연결을 받아 TLS를 종료한 뒤, 내부 백엔드 서버와는 미리 열어둔 소수의 Keep-Alive 커넥션 풀로 요청을 흘려보냅니다. 백엔드 서버는 잦은 핸드셰이크와 연결 수 폭발에서 해방됩니다.",
        },
      ],
    },
    codeExample: {
      title: "Envoy(L7) 또는 Nginx에서 gRPC(HTTP/2) 요청 단위 로드밸런싱 구성",
      language: "yaml",
      code: `# Kubernetes에서 gRPC 부하 분산을 위해 ClusterIP(L4) 대신 Headless Service 사용
apiVersion: v1
kind: Service
metadata:
  name: order-grpc-headless
spec:
  clusterIP: None # 클라이언트/Envoy가 모든 Pod IP를 직접 DNS로 조회해 L7 분산
  selector:
    app: order-grpc
  ports:
    - name: grpc
      port: 9090
      targetPort: 9090`,
      explanation:
        "K8s에서 `clusterIP: None`으로 Headless Service를 만들고 gRPC 클라이언트의 `round_robin` 로드밸런싱 정책이나 Envoy/Istio L7 프록시를 붙이면, 단일 연결 고착 없이 모든 파드에 RPC 요청이 고르게 분산됩니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 L4와 L7을 어떻게 조합하는가",
      headers: ["기술 / 아키텍처", "계층 배치 전략", "선택 이유와 트레이드오프"],
      rows: [
        [
          "대규모 웹 서비스 (L4 → L7 2단 구성)",
          "앞단 BGP/ECMP + L4(NLB/LVS) → 뒷단 L7(Envoy/Nginx) 클러스터",
          "L7 프록시 자체도 수평 확장 가능하게 만들고, L4가 초당 수백만 패킷과 DDoS 1차 방어 담당",
        ],
        [
          "K8s + Istio / Cilium Service Mesh",
          "eBPF(L4 가속) + Envoy 사이드카(L7 gRPC/HTTP 라우팅)",
          "gRPC 요청 단위 분산, 카나리 배포, 서킷 브레이킹을 코드 수정 없이 일관 적용",
        ],
        [
          "게임 서버 / 실시간 스트리밍",
          "L4 로드밸런서 (UDP/커스텀 TCP 유지)",
          "HTTP가 아닌 바이너리 프로토콜을 사용하므로 L7 파싱이 불가능하거나 불필요함",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 서비스가 커져서 파드를 2개에서 10개로 스케일 아웃했는데, gRPC 클라이언트 트래픽은 여전히 기존 파드 2개로만 100% 쏠려 있습니다. 원인과 두 가지 해결 방향을 말해 보세요.",
        hint: "기존 TCP 연결이 언제 맺어졌고, 새 파드 8개가 떴을 때 클라이언트가 새 연결을 맺을 이유가 있었는지 생각해 보세요.",
        answer:
          "K8s `ClusterIP`(L4 LB) 뒤에서 gRPC(HTTP/2)가 기존에 맺어둔 장기 TCP 커넥션을 계속 재사용하기 때문입니다. L4는 새 연결이 생길 때만 새 파드를 고릅니다. 해결책은 ① Envoy/Istio 같은 **L7 프록시**를 두어 요청 단위로 분배하거나, ② **Headless Service(`clusterIP: None`) + 클라이언트 사이드 LB(`round_robin`)**와 주기적 커넥션 재생성(`maxConnectionAge`)을 적용하는 것입니다.",
        backendTakeaway:
          "HTTP/2·gRPC나 WebSocket처럼 수명이 긴 프로토콜은 L4 LB만으로는 스케일 아웃 효과가 즉시 나타나지 않습니다.",
      },
      {
        question:
          "트래픽이 10배 폭주할 때 L7 로드밸런서 인스턴스 자체를 무중단으로 늘리려면 왜 앞단에 L4 로드밸런서를 한 겹 더 두어야 할까요?",
        hint: "단일 DNS A 레코드나 단일 VIP가 감당할 수 있는 서버 대수와 패킷 처리 한계를 떠올려 보세요.",
        answer:
          "L7 로드밸런서는 TLS 암복호화와 HTTP 파싱 때문에 CPU 소모가 커서 결국 여러 대의 L7 노드로 수평 확장해야 합니다. 이때 앞단에 DNS 라운드로빈 대신 상태 감지와 초고속 패킷 분산이 가능한 **L4 LB(또는 BGP Anycast)**를 두면, L7 노드를 자유롭게 추가·제거하면서도 단일 진입점 IP를 유지할 수 있습니다.",
        backendTakeaway:
          "L4와 L7은 경쟁 관계가 아니라 '고속 패킷 분배(L4) → 지능형 요청 라우팅(L7)'으로 역할이 분담되는 상호 보완 계층입니다.",
      },
    ],
    backToChapterId: "ch2-http-lb",
  },
  {
    slug: "slide-08-c10k-socket-buffer",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 8,
    imagePath: "/images/cs-slides/stage-2/slide-08.jpg",
    title: "커널 소켓 버퍼와 C10K 문제의 본질",
    subtitle:
      "동시 접속자 1만 명 시대에 '연결 1개 = 스레드 1개' 모델이 왜 Stack 메모리 고갈과 스케줄러 붕괴로 이어지는지, 그리고 커널 소켓 버퍼가 실제로 어떻게 작동하는지 해부한다.",
    readingMinutes: 8,
    coreQuestion:
      "CPU 코어 성능과 RAM 용량이 엄청나게 커졌는데도, 왜 전통적인 Thread-per-Connection 서버(예: 고전 Apache/Tomcat BIO)는 동시 접속 1만 개 앞에서 요청 처리량보다 OS 관리 비용으로 먼저 뻗어버릴까?",
    conceptCards: [
      {
        label: "BOTTLENECK 01 · STACK RAM",
        title: "스레드 1만 개의 Stack 메모리 폭증",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "OS 스레드 1개마다 기본 Stack(리눅스 glibc 8MB, JVM `-Xss` 1MB)이 할당되므로, 스레드 1만 개만 만들어도 순수 스택으로만 10GB 이상 필요합니다.",
        backendImpact:
          "실제 트래픽 데이터를 담을 Heap이나 페이지 캐시 메모리가 줄어들어 OOM Killer 또는 잦은 GC Stop-the-World를 유발합니다.",
      },
      {
        label: "BOTTLENECK 02 · CONTEXT SWITCH",
        title: "수천 개 스레드 스케줄링과 캐시 오염",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "대기 상태였다가 패킷이 와서 깨어나는 스레드가 수천 개면 OS 스케줄러의 CFS 트리 관리 비용과 CPU L1/L2 캐시 미스가 폭증합니다.",
        backendImpact:
          "코어가 8개뿐인데 1만 개 스레드가 번갈아 깨어나면 실제 비즈니스 코드 실행보다 문맥 전환에 CPU의 절반 이상을 쓰게 됩니다.",
      },
      {
        label: "KERNEL BUFFER · SO_RCVBUF / SNDBUF",
        title: "소켓당 커널 송수신 버퍼 비용",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "각 TCP 소켓은 커널 내부에 수신 버퍼(`sk_rmem_alloc`)와 송신 버퍼(`sk_wmem_alloc`)를 가집니다(필요 시 동적 확장).",
        backendImpact:
          "WebSocket이나 SSE처럼 유휴 연결을 10만 개 이상 유지할 때는 소켓 버퍼 기본 크기가 작아야 커널 슬랩 메모리 고갈을 막을 수 있습니다.",
      },
      {
        label: "RESOURCE LIMIT · FD & ULIMIT",
        title: "파일 디스크립터(FD) 상한과 커널 메모리",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "리눅스에서는 모든 소켓이 파일 디스크립터(FD)로 관리되며, 프로세스당 기본 `ulimit -n`은 종종 1024로 낮게 잡혀 있습니다.",
        backendImpact:
          "C10K 이상을 받는 서버가 `Too many open files`(`EMFILE`)로 뻗지 않으려면 `nofile` 한도와 `fs.file-max`를 사전에 상향해야 합니다.",
      },
    ],
    comparisonTable: {
      title: "Thread-per-Connection vs Event-Driven 동시 10,000 연결 비교",
      headers: ["자원 항목", "Thread-per-Connection (BIO)", "Event-Driven (epoll / Reactor)"],
      rows: [
        ["필요 OS 스레드 수", "10,000개 (연결 수와 1:1 비례)", "코어 수 (예: 8~16개 고정)"],
        ["스레드 스택 메모리", "약 10GB (`-Xss1m` 기준)", "약 8~16MB"],
        ["컨텍스트 스위칭 빈도", "극심함 (패킷 도착마다 스레드 Wakeup)", "거의 없음 (코어당 1스레드가 루프 처리)"],
        ["유휴(Idle) 연결 9,000개 비용", "스레드가 블로킹된 채 메모리 점유", "커널 RB-Tree 엔트리(~100B)만 차지"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: '대부분의 소켓은 놀고 있다'는 사실",
      lead: "동시 접속자 1만 명이라는 말은 1만 명이 0.001초도 쉬지 않고 패킷을 보낸다는 뜻이 아닙니다. 실제 웹·채팅·알림 서버에서 특정 밀리초에 활성(Active) 상태인 소켓은 1~5% 미만입니다.",
      points: [
        {
          title: "1. 커널 Auto-tuning (`tcp_rmem` / `tcp_wmem`)의 동적 할당",
          detail:
            "리눅스는 소켓을 열자마자 무조건 4MB씩 버퍼를 할당하지 않습니다. `tcp_rmem = min default max` 설정 아래 유휴 연결은 최소 메모리를 쓰다가 실제 데이터가 쏟아질 때만 버퍼를 키웁니다. 반대로 `setsockopt(SO_RCVBUF)`를 수동 지정하면 오토튜닝이 꺼져 메모리를 낭비할 수 있습니다.",
        },
        {
          title: "2. `Too many open files`가 발생하면 accept() 루프가 멈추는 버그",
          detail:
            "프로세스 FD 한도(`EMFILE`)에 도달하면 `accept()`가 실패합니다. 이때 제대로 예외 처리를 하지 않은 `epoll` 서버는 리슨 소켓의 읽을 거리가 여전히 남아 있다고 판단해 무한 `accept()` 루프를 돌며 CPU 100% 장애로 이어집니다(Nginx는 예비 Dummy FD를 닫아 한 숨 돌리는 기법을 씁니다).",
        },
        {
          title: "3. 유휴 연결이 많을수록 `epoll`의 가성비가 폭발하는 이유",
          detail:
            "1만 개 연결 중 9,900개가 잠잠하고 100개만 데이터를 보낼 때, Blocking 모델은 1만 개 스레드를 쥐고 있지만 `epoll`은 커널 대기 큐에 FD를 걸어만 두고 실제 이벤트가 온 100개만 8개 코어로 순회 처리합니다.",
        },
      ],
    },
    codeExample: {
      title: "고동시성 서버를 위한 리눅스 FD 및 소켓 메모리 한도 점검",
      language: "bash",
      code: `# 1. 현재 프로세스 및 시스템 전체 FD 한도 확인
ulimit -n
cat /proc/sys/fs/file-max

# 2. 시스템 전체 TCP 메모리 한도 (단위: 4KB 페이지) 확인
# low | pressure | max
sysctl net.ipv4.tcp_mem
sysctl net.ipv4.tcp_rmem net.ipv4.tcp_wmem

# 3. 특정 PID가 현재 열고 있는 소켓(FD) 수 확인
ls -1 /proc/$(pgrep -f nginx | head -n1)/fd | wc -l`,
      explanation:
        "컨테이너(Docker/K8s) 환경에서는 호스트의 `/etc/security/limits.conf`가 아니라 컨테이너 런타임(`ulimit` / `sysctl`) 설정을 따르므로 파드 기동 스크립트나 Pod Security 설정을 통해 FD 한도를 반드시 확인해야 합니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 C10K와 C10M(천만 연결)을 어떻게 돌파하는가",
      headers: ["기술 / 아키텍처", "동시성 처리 전략", "특징과 적용 사례"],
      rows: [
        [
          "Nginx / Redis",
          "코어당 싱글 스레드 + Non-blocking `epoll` 루프",
          "락 경합과 컨텍스트 스위칭을 0에 수렴시켜 수만~수십만 동시 접속 처리",
        ],
        [
          "Tomcat NIO (Spring MVC) vs Netty (WebFlux)",
          "연결 수락·대기는 `epoll` Selector가 맡고, 실제 처리는 워커/이벤트루프 분리",
          "Tomcat도 BIO를 폐기하고 NIO 커넥터로 전환해 유휴 Keep-Alive 연결이 스레드를 묶지 않음",
        ],
        [
          "Java 21 Virtual Threads / Go Goroutines",
          "유저 공간 경량 스레드 + 내부 `epoll`/`netpoller` 자동 일시정지(Park)",
          "코드는 직관적인 동기식처럼 짜되 I/O 대기 시 OS 스레드를 즉시 반납해 C10K+ 달성",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "최신 Tomcat(Spring MVC)은 전통적인 BIO 대신 NIO 커넥터를 기본 사용합니다. 그런데도 요청 1,000개가 동시에 들어와서 전부 외부 DB 쿼리를 2초씩 기다리면 여전히 스레드 고갈이 발생합니다. 왜일까요?",
        hint: "유휴 Keep-Alive 연결 대기 단계와, 실제 HTTP 요청이 파싱된 후 컨트롤러 실행 단계를 구분해 보세요.",
        answer:
          "Tomcat NIO는 데이터를 기다리는 유휴 Keep-Alive 소켓만 `Poller(epoll)`가 감시해 스레드를 아껴줄 뿐, 일단 HTTP 요청이 도착해 스프링 컨트롤러로 넘어가면 **`worker thread(기본 200개)` 하나가 응답 완료까지 점유**됩니다. 따라서 DB나 외부 API가 느려지면 200개 워커 스레드가 모두 블로킹되어 결국 응답 불능에 빠집니다.",
        backendTakeaway:
          "NIO 커넥터를 쓴다고 해서 애플리케이션 내부의 블로킹 I/O까지 논블로킹으로 바뀌는 것은 아닙니다(이는 WebFlux나 Virtual Thread의 영역입니다).",
      },
      {
        question:
          "동시 접속 10만 개의 채팅/푸시 서버를 운영할 때, 소켓 옵션 `SO_RCVBUF`를 모든 소켓에 일괄 `4MB`로 하드코딩하면 어떤 장애가 발생할까요?",
        hint: "10만 개 × 4MB가 얼마인지 계산해 보고, 커널 오토튜닝과 비교해 보세요.",
        answer:
          "`100,000 × 4MB = 400GB`의 커널 버퍼 메모리가 필요해져 서버가 순식간에 OOM으로 뻗거나 `tcp_mem` 압박 상태로 빠집니다. `SO_RCVBUF`를 수동 고정하면 리눅스 커널의 동적 버퍼 오토튜닝이 비활성화되므로, 대량 유휴 연결 서버에서는 커널 오토튜닝에 맡기고 초기 버퍼를 작게 유지해야 합니다.",
        backendTakeaway:
          "C10K~C100K 서버에서는 소켓 1개당 고정 메모리 소비를 킬로바이트 단위로 통제하는 것이 핵심입니다.",
      },
    ],
    backToChapterId: "ch3-c10k-io-models",
  },
  {
    slug: "slide-09-io-models-evolution",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 9,
    imagePath: "/images/cs-slides/stage-2/slide-09.jpg",
    title: "I/O 모델 5단계 진화: Blocking → Multiplexing → Async",
    subtitle:
      "UNIX 네트워크 프로그래밍의 5가지 I/O 모델과, 왜 POSIX AIO가 아닌 Linux epoll이 주류가 되었는지, 그리고 최신 io_uring이 무엇을 바꾸는지 비교한다.",
    readingMinutes: 10,
    coreQuestion:
      "Blocking I/O에서 `select`/`poll`을 거쳐 `epoll`과 `io_uring`까지 — 커널이 데이터를 준비하는 시간(Wait)과 커널에서 유저 공간으로 복사하는 시간(Copy) 두 단계를 각 모델은 어떻게 쪼개어 다룰까?",
    conceptCards: [
      {
        label: "STAGE 1–2 · BLOCKING & NON-BLOCKING",
        title: "대기 중 스레드 멈춤 vs `EWOULDBLOCK` 폴링",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Blocking은 데이터 준비+복사가 끝날 때까지 멈추고, 단순 Non-blocking은 준비 안 됐을 때 즉시 `EAGAIN`을 리턴하지만 바쁜 대기(Busy Wait)가 낭비입니다.",
        backendImpact:
          "단순 Non-blocking 루프를 단독으로 돌리면 소켓을 확인하느라 CPU 100%를 태우므로 반드시 멀티플렉서와 결합해야 합니다.",
      },
      {
        label: "STAGE 3 · SELECT / POLL",
        title: "O(N) 전수 스캔 멀티플렉싱의 한계",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "한 스레드가 여러 FD를 감시하지만, 호출할 때마다 전체 FD 집합을 유저→커널로 복사하고 커널이 모든 FD를 처음부터 끝까지 순회합니다.",
        backendImpact:
          "`select`는 FD 최대 1024개(`FD_SETSIZE`) 제한이 있고, `poll`은 제한이 없어도 연결 1만 개 중 1개만 활성일 때 매번 1만 개를 스캔해 느립니다.",
      },
      {
        label: "STAGE 4 · EPOLL / KQUEUE",
        title: "커널 상태 유지와 Ready List O(1) 반환",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`epoll_ctl()`로 커널 RB-Tree에 FD를 한 번 등록해 두고, NIC/소켓 콜백이 준비된 FD만 `rdllist`에 넣어 `epoll_wait()`로 꺼냅니다.",
        backendImpact:
          "현재 리눅스 기반 고성능 네트워크 서버(Nginx, Netty, Redis, Envoy) 거의 전부를 지탱하는 사실상의 표준 엔진입니다.",
      },
      {
        label: "STAGE 5 · ASYNC & IO_URING",
        title: "완전 비동기(준비+복사까지 커널 위임)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "멀티플렉싱은 `recv()` 복사 순간엔 동기식이지만, `io_uring`과 Windows IOCP는 커널이 유저 버퍼 복사까지 끝낸 뒤 완료 알림을 줍니다.",
        backendImpact:
          "리눅스 `io_uring`은 제출 큐(SQ)와 완료 큐(CQ) 링 버퍼를 유저-커널이 공유해 시스템 콜 호출 자체를 극소화합니다.",
      },
    ],
    comparisonTable: {
      title: "커널 I/O 모델 5단계 핵심 비교 (준비 대기 vs 데이터 복사)",
      headers: ["I/O 모델", "1단계: 데이터 준비 대기", "2단계: 커널→유저 복사", "핵심 특징 및 한계"],
      rows: [
        ["1. Blocking I/O", "스레드 Blocking", "스레드 Blocking", "구현은 가장 단순하나 스레드 폭발"],
        ["2. Non-blocking I/O", "즉시 반환 (`EAGAIN` 반복 폴링)", "스레드 Blocking", "Busy-Wait으로 CPU 낭비 심함"],
        ["3. I/O Multiplexing (`select`/`poll`)", "멀티플렉서에서 대기", "스레드 Blocking", "매번 전체 FD 복사 및 O(N) 스캔"],
        ["3-2. I/O Multiplexing (`epoll`)", "`epoll_wait` 대기 (O(1) 통지)", "스레드 Blocking", "유휴 연결이 많아도 활성 FD만 처리"],
        ["4. Signal-driven (`SIGIO`)", "커널 시그널 비동기 통지", "스레드 Blocking", "TCP 소켓 시그널 구분 모호해 미사용"],
        ["5. Asynchronous (`IOCP` / `io_uring`)", "Non-blocking (커널 완료 통지)", "Non-blocking (커널이 복사까지 완료)", "디스크+네트워크 통합 완전 비동기"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: `epoll`이 디스크 파일에는 못 쓰이는 이유와 `io_uring`",
      lead: "많은 개발자가 'epoll이 비동기 I/O의 끝판왕'이라고 오해하지만, 엄밀히 말해 `epoll`은 동기 Non-blocking I/O 멀티플렉싱이며 일반 디스크 파일에는 항상 Ready를 반환합니다.",
      points: [
        {
          title: "1. 왜 `epoll`은 일반 파일(`open()`)에 쓰면 안 될까?",
          detail:
            "네트워크 소켓은 패킷이 올 때까지 '준비 안 됨(EAGAIN)' 상태가 명확하지만, 리눅스 VFS의 일반 디스크 파일은 항상 읽기/쓰기 준비가 된 것으로 간주됩니다. 그래서 파일 FD를 `epoll`에 넣어도 기다려주지 않고 `read()` 시 커널 페이지 캐시 디스크 I/O로 스레드가 멈춰 버립니다(Nginx `aio`나 별도 스레드 풀을 쓰는 이유).",
        },
        {
          title: "2. `epoll`의 3가지 핵심 시스템 콜과 자료구조",
          detail:
            "`epoll_create()`가 커널에 `eventpoll` 인스턴스(RB-Tree + Ready List)를 만들고, `epoll_ctl()`이 소켓을 RB-Tree에 `O(log N)`으로 등록하며 콜백(`ep_poll_callback`)을 걸어둡니다. 패킷이 도착하면 콜백이 해당 소켓을 Ready List에 추가해 `epoll_wait()`가 `O(1)`로 반환합니다.",
        },
        {
          title: "3. `io_uring`: 시스템 콜 0번(Zero-Syscall)에 도전하는 차세대 API",
          detail:
            "Spectre/Meltdown 보안 패치 이후 시스템 콜 진입 비용이 크게 올랐습니다. `io_uring`은 유저와 커널이 Submission Queue(SQ)와 Completion Queue(CQ) 메모리를 `mmap`으로 공유하여, 네트워크와 디스크 I/O 모두를 시스템 콜 한 번(혹은 커널 폴링 스레드 사용 시 0번)으로 일괄 비동기 처리합니다.",
        },
      ],
    },
    codeExample: {
      title: "C 언어로 본 `epoll` 이벤트 루프의 핵심 3단계",
      language: "c",
      code: `int epfd = epoll_create1(0);
struct epoll_event ev = { .events = EPOLLIN, .data.fd = listen_fd };
epoll_ctl(epfd, EPOLL_CTL_ADD, listen_fd, &ev); // RB-Tree에 관심 FD 등록

struct epoll_event events[1024];
while (1) {
    // 준비된(Ready) 소켓만 반환받음 -> 전체 연결 수 N과 무관하게 활성 수 K만 순회
    int nready = epoll_wait(epfd, events, 1024, -1);
    for (int i = 0; i < nready; i++) {
        handle_io(events[i].data.fd, events[i].events);
    }
}`,
      explanation:
        "Netty, Redis, Nginx 내부의 C/Java 이벤트 루프도 결국 이 `epoll_create1 → epoll_ctl → epoll_wait` 패턴 위에서 돌아갑니다. 루프 안의 `handle_io`가 절대 블로킹되지 않는 것이 생명입니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 OS별 I/O 멀티플렉서와 비동기 엔진을 어떻게 고르는가",
      headers: ["시스템 / 런타임", "채택 I/O 엔진", "선택 이유와 특징"],
      rows: [
        [
          "Nginx / Redis / Node.js(libuv)",
          "Linux `epoll` / macOS `kqueue` 추상화",
          "OS별 최적 멀티플렉서를 자동 선택해 단일 이벤트 루프 성능 극대화",
        ],
        [
          "Netty (Java)",
          "JDK NIO (`epoll`) + Native `EpollEventLoopGroup` / `IoUring`",
          "리눅스 배포 시 JNI 네이티브 Epoll을 쓰면 Edge-Triggered와 GC 없는 버퍼 제어 가능",
        ],
        [
          "ScyllaDB / RocksDB / 최신 PostgreSQL",
          "Linux `io_uring` / `libaio` (Direct I/O 결합)",
          "디스크 파일 I/O까지 진짜 커널 비동기로 처리해 스레드 풀 오버헤드 제거",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "`select()`나 `poll()`이 아니라 `epoll()`을 썼을 때, 전체 동시 접속자가 1,000명에서 100,000명으로 100배 늘어나도 초당 활성 요청 수가 같다면 CPU 부하가 거의 늘어나지 않는 이유는 무엇일까요?",
        hint: "`epoll_wait()`가 리턴하는 배열에 무엇이 담겨 나오는지와 커널 내부 콜백 구조를 떠올려 보세요.",
        answer:
          "`select`/`poll`은 매 호출마다 10만 개 전체 FD 목록을 유저→커널로 복사하고 커널이 O(N) 스캔을 해야 합니다. 반면 `epoll`은 커널의 RB-Tree에 FD를 한 번만 등록해 두고, 실제 패킷이 도착해 콜백이 실행된 FD만 **Ready List(`rdllist`)**에 담아 돌려줍니다. 따라서 `epoll_wait()`는 전체 연결 수 N이 아니라 **활성 이벤트 수 K**에만 비례하는 O(K) 비용만 듭니다.",
        backendTakeaway:
          "대량의 유휴 연결(모바일 푸시, WebSocket, Keep-Alive)을 거느리는 서버에서는 반드시 `epoll`/`kqueue` 기반 서버를 써야 합니다.",
      },
      {
        question:
          "비동기 논블로킹 서버(Netty/Node.js)가 네트워크 소켓은 `epoll`로 완벽히 처리하면서, 왜 로컬 디스크의 큰 파일을 읽을 때는 내부에 별도 스레드 풀(예: libuv thread pool)을 둘까요?",
        hint: "리눅스 `epoll`이 일반 디스크 파일 FD의 준비 여부를 어떻게 취급하는지 생각해 보세요.",
        answer:
          "리눅스에서 `epoll`은 소켓·파이프 등에는 논블로킹 대기 알림을 주지만, 일반 디스크 파일 FD에 대해서는 항상 Ready로 응답하며 실제 디스크 읽기는 `read()` 순간 스레드를 블로킹시킵니다. 따라서 이벤트 루프가 멈추지 않도록 파일 I/O는 별도 워커 스레드 풀이나 `io_uring`/`aio`로 오프로딩합니다.",
        backendTakeaway:
          "WebFlux나 Node.js 서버에서 동기식 파일 로깅/파일 읽기 API를 호출하면 이벤트 루프 전체가 스톨(Stall)될 수 있습니다.",
      },
    ],
    backToChapterId: "ch3-c10k-io-models",
  },
  {
    slug: "slide-10-epoll-lt-vs-et",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 10,
    imagePath: "/images/cs-slides/stage-2/slide-10.jpg",
    title: "epoll 동작 모드: Level-Triggered vs Edge-Triggered",
    subtitle:
      "버퍼에 데이터가 남아 있으면 계속 깨우는 LT와, 상태 변화 순간 단 한 번만 알려주는 ET의 동작 원리와 ET에서 EAGAIN까지 읽지 않았을 때 발생하는 영구 대기 버그를 짚어본다.",
    readingMinutes: 8,
    coreQuestion:
      "왜 Nginx와 Netty Native Epoll은 구현하기 까다로운 Edge-Triggered(ET) 모드를 기본으로 고집할까? 그리고 ET 모드에서 데이터를 일부만 읽고 멈추면 왜 그 소켓이 영원히 응답하지 않는 데드락에 빠질까?",
    conceptCards: [
      {
        label: "DEFAULT MODE · LEVEL-TRIGGERED",
        title: "Level-Triggered (LT): 상태 유지 동안 반복 알림",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "소켓 수신 버퍼에 읽을 데이터가 1바이트라도 남아 있으면 다음 `epoll_wait()` 호출 시에도 계속 이벤트를 돌려줍니다.",
        backendImpact:
          "구현이 안전해 일부만 읽어도 다음 루프에서 마저 읽을 수 있지만, 쓰기 버퍼 여유 시(`EPOLLOUT`) 불필요한 깨어남이 반복될 수 있습니다.",
      },
      {
        label: "HIGH PERF · EDGE-TRIGGERED",
        title: "Edge-Triggered (ET): 상태 변화 순간 1회만 알림",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "버퍼가 비어 있다가 새 데이터가 도착한 '변화(Edge)' 순간에만 딱 1번 이벤트를 주고, 데이터를 덜 읽었더라도 다음 알림을 주지 않습니다.",
        backendImpact:
          "불필요한 `epoll_wait()` 중복 리턴을 없애고 `EPOLLOUT` 등록/해제 비용을 줄여 초고성능 서버에서 선호됩니다.",
      },
      {
        label: "CRITICAL RULE · DRAIN UNTIL EAGAIN",
        title: "ET의 절대 규칙: `O_NONBLOCK` + `EAGAIN` 루프",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "ET 모드에서는 이벤트를 받았을 때 `read()`가 `EAGAIN`/`EWOULDBLOCK`을 반환할 때까지 반복문으로 버퍼를 완전히 비워야 합니다.",
        backendImpact:
          "버퍼에 2KB가 왔는데 1KB만 읽고 루프를 끝내면, 상대방이 다음 요청을 보내기 전까지 남은 1KB 때문에 영원히 대기하는 행(Hang)이 걸립니다.",
      },
      {
        label: "CONCURRENCY · EPOLLONESHOT",
        title: "멀티스레드와 `EPOLLONESHOT` / Thundering Herd",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "여러 스레드가 하나의 `epfd`를 공유할 때 ET라도 새 패킷이 연달아 오면 두 스레드가 같은 소켓을 동시에 처리할 위험이 있습니다.",
        backendImpact:
          "`EPOLLONESHOT`(처리 후 재등록)이나 `EPOLLEXCLUSIVE`(리슨 소켓 깨움 분산) 플래그로 중복 처리와 Thundering Herd를 방지합니다.",
      },
    ],
    comparisonTable: {
      title: "epoll Level-Triggered vs Edge-Triggered 실전 비교",
      headers: ["비교 항목", "Level-Triggered (LT, 기본값)", "Edge-Triggered (ET, EPOLLET)"],
      rows: [
        ["알림 조건", "버퍼에 데이터/공간이 '있는 동안' 계속", "버퍼 상태가 '변한 순간' 딱 1회"],
        ["소켓 모드 필수 여부", "Blocking / Non-blocking 모두 가능", "반드시 Non-blocking (`O_NONBLOCK`) 필수"],
        ["일부만 읽고 종료 시", "다음 `epoll_wait()`에서 다시 알림", "더 이상 알림 없음 → 데이터 고립 버그"],
        ["시스템 콜 횟수", "상대적으로 많음 (재알림·`EPOLLOUT` 제어)", "적음 (이벤트 1회당 한 번에 끝까지 처리)"],
        ["대표 채택 사례", "Java NIO 기본 Selector, Redis `ae`", "Nginx, Netty Native `Epoll`, Go netpoller"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: 커널 Ready List에서 소켓을 꺼낼 때 벌어지는 일",
      lead: "LT와 ET의 구현 차이는 리눅스 커널 `ep_send_events_proc()` 내부 단 몇 줄의 조건문에서 갈립니다.",
      points: [
        {
          title: "1. LT가 소켓을 Ready List에 다시 집어넣는 메커니즘",
          detail:
            "`epoll_wait()`가 Ready List에서 소켓을 꺼내 이벤트를 확인한 뒤, 만약 LT 모드이고 해당 소켓에 여전히 읽을 데이터(`POLLIN`)가 남아 있으면 커널은 그 소켓을 **Ready List에 다시 삽입**합니다. 반면 ET 모드에서는 다시 넣지 않고 새 패킷 인터럽트 콜백이 올 때까지 기다립니다.",
        },
        {
          title: "2. ET 모드에서 Blocking 소켓을 쓰면 안 되는 결정적 이유",
          detail:
            "ET 모드에서는 버퍼를 바닥까지 비우기 위해 `while(read(...) > 0)` 루프를 돌아야 합니다. 만약 소켓이 Blocking 모드라면 버퍼를 다 비운 마지막 `read()` 호출에서 `EAGAIN`을 리턴하는 대신 스레드가 영원히 잠들어 버려 이벤트 루프 전체가 멈춥니다.",
        },
        {
          title: "3. 기아(Starvation) 방지와 Fair Scheduling",
          detail:
            "ET 루프에서 특정 소켓 하나에 100MB 데이터가 계속 쏟아지면 그 소켓만 `EAGAIN`이 안 나와 다른 소켓들이 굶을(Starve) 수 있습니다. 그래서 Nginx나 Netty는 한 번의 이벤트당 최대 읽기 횟수(예: Netty `maxMessagesPerRead = 16`)를 제한한 뒤 다음 소켓으로 양보합니다.",
        },
      ],
    },
    codeExample: {
      title: "C 언어로 본 Edge-Triggered(ET) 안전한 논블로킹 읽기 루프",
      language: "c",
      code: `// ET 모드는 반드시 Non-blocking 소켓 + EAGAIN까지 반복 읽기 필수
ev.events = EPOLLIN | EPOLLET;

void drain_socket(int fd) {
    char buf[4096];
    while (1) {
        ssize_t n = read(fd, buf, sizeof(buf));
        if (n > 0) {
            process_bytes(buf, n);
        } else if (n == -1 && errno == EAGAIN) {
            // 커널 수신 버퍼를 끝까지 비웠으므로 안전하게 루프 탈출
            break;
        } else if (n == 0) {
            close(fd); // 클라이언트가 FIN으로 연결 종료
            break;
        } else if (errno != EINTR) {
            close(fd); // 치명적 에러
            break;
        }
    }
}`,
      explanation:
        "ET 모드에서 `while` 루프 없이 `read()`를 한 번만 부르면, `4096`바이트보다 큰 HTTP 요청이 왔을 때 나머지 바이트를 다음 패킷이 올 때까지 영원히 읽지 못하는 버그가 생깁니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 LT와 ET를 어떻게 선택하고 튜닝하는가",
      headers: ["기술 / 런타임", "기본 동작 모드", "실무 선택 이유"],
      rows: [
        [
          "Nginx",
          "Linux에서 `EPOLLET` (Edge-Triggered)",
          "불필요한 `epoll_wait` 깨움과 쓰기 이벤트 제어 오버헤드를 극한까지 절감",
        ],
        [
          "Redis (`ae_epoll.c`)",
          "Level-Triggered (LT)",
          "메모리 연산이 수 마이크로초로 끝나고 단일 스레드 코드 단순성·안정성을 중시해 LT 선택",
        ],
        [
          "Netty (`EpollEventLoopGroup`)",
          "Edge-Triggered (기본값, LT 전환 가능)",
          "대량 패킷 처리 시 JNI 경계 왕복과 `epoll_wait` 호출 빈도를 줄여 처리량 극대화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "고성능 소켓 서버를 `EPOLLET`(Edge-Triggered) 모드로 구현했는데, 10KB짜리 요청을 보내면 앞의 4KB만 읽히고 서버가 응답하지 않은 채 멈춰 있습니다. 무슨 실수를 했을까요?",
        hint: "ET 모드가 언제 이벤트를 다시 발생시키는지, 그리고 `read()` 루프 조건을 떠올려 보세요.",
        answer:
          "ET 모드에서 4KB 버퍼로 `read()`를 **단 한 번만 호출**하고 루프를 끝냈기 때문입니다. 커널 수신 버퍼에 남은 6KB가 있어도 ET 모드는 새로운 상태 변화가 오기 전까지 `epoll_wait()`에서 다시 알려주지 않습니다. 반드시 Non-blocking 소켓 위에서 `EAGAIN`이 나올 때까지 반복해서 읽어야 합니다.",
        backendTakeaway:
          "ET 모드를 쓸 때는 ① `O_NONBLOCK` 설정, ② `EAGAIN`까지 드레인, ③ 대용량 연결의 독점을 막기 위한 루프 상한 제한 3가지를 세트로 구현해야 합니다.",
      },
      {
        question:
          "그렇다면 왜 Redis는 Nginx와 달리 Edge-Triggered 대신 Level-Triggered(LT) 모드를 기본으로 사용할까요?",
        hint: "성능 극대화 vs 코드 단순성·안전성, 그리고 LT의 실제 오버헤드 크기를 생각해 보세요.",
        answer:
          "Redis는 커맨드당 처리 시간이 매우 짧고 단일 스레드 이벤트 루프의 안정성과 예측 가능성을 최우선으로 둡니다. LT 모드라도 소켓 버퍼를 한 번에 잘 읽어 비워두면 불필요한 재알림이 거의 발생하지 않으며, ET에서 발생할 수 있는 누락 버그나 재등록 복잡도를 피할 수 있습니다.",
        backendTakeaway:
          "무조건 ET가 정답이 아니라, 프레임워크 추상화 없이 직접 `epoll`을 다룰 때는 LT의 안전성이 실무 장애를 줄여주기도 합니다.",
      },
    ],
    backToChapterId: "ch4-epoll-zerocopy-reactor",
  },
  {
    slug: "slide-11-zero-copy-sendfile-mmap",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 11,
    imagePath: "/images/cs-slides/stage-2/slide-11.jpg",
    title: "Zero-Copy 최적화: sendfile과 mmap",
    subtitle:
      "일반 파일 전송이 왜 4번의 데이터 복사와 4번의 컨텍스트 스위칭을 유발하는지, 그리고 Kafka와 Nginx가 sendfile()과 mmap으로 CPU·메모리 병목을 어떻게 지웠는지 분석한다.",
    readingMinutes: 9,
    coreQuestion:
      "Kafka 브로커가 초당 수 GB의 로그 데이터를 디스크에서 꺼내 수천 명의 컨슈머에게 보내는데도 왜 브로커의 JVM Heap과 CPU 사용률은 놀라울 정도로 낮을까?",
    conceptCards: [
      {
        label: "TRADITIONAL I/O · 4 COPIES",
        title: "전통적 `read()` + `write()`의 4단계 복사",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "디스크 → 커널 페이지 캐시(DMA) → 유저 버퍼(CPU 복사) → 커널 소켓 버퍼(CPU 복사) → NIC(DMA) 순으로 4번 복사, 4번 문맥 전환이 발생합니다.",
        backendImpact:
          "애플리케이션이 파일 내용을 가공하지도 않고 그대로 전송할 때 유저 공간을 왕복하는 CPU 복사와 L1/L2 캐시 오염이 엄청난 낭비입니다.",
      },
      {
        label: "ZERO-COPY · SENDFILE",
        title: "`sendfile()` 시스템 콜 (유저 공간 건너뛰기)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "커널 페이지 캐시에서 데이터를 유저 공간으로 끌어올리지 않고 커널 내부에서 소켓 버퍼(또는 Scatter-Gather로 직접 NIC)로 넘깁니다.",
        backendImpact:
          "컨텍스트 스위칭이 4회→2회로 줄고 CPU 복사가 사라져(DMA Scatter-Gather 지원 시 0회) 대용량 파일·메시지 전송 처리량이 수 배로 뜁니다.",
      },
      {
        label: "ZERO-COPY · MMAP",
        title: "`mmap()` (커널 페이지 캐시 직접 매핑)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "디스크 파일의 커널 페이지 캐시 주소를 프로세스의 가상 주소 공간에 직접 매핑해, `read()` 복사 없이 포인터처럼 읽고 씁니다.",
        backendImpact:
          "데이터를 살짝 파싱하거나 인덱스를 조회해야 할 때 복사 비용을 줄여주며, Kafka 인덱스 파일과 RocksDB/LMDB가 적극 활용합니다.",
      },
      {
        label: "LIMITATION · TLS & TRANSFORM",
        title: "Zero-Copy가 깨지는 조건 (암호화·압축)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "애플리케이션이 데이터를 JSON으로 직렬화하거나 Gzip 압축, 유저 공간 TLS 암호화를 수행하면 결국 유저 공간으로 데이터를 읽어야 합니다.",
        backendImpact:
          "TLS 환경에서 `sendfile` 효과를 유지하려면 앞단 프록시에서 TLS를 종료하거나 커널 TLS(`kTLS`)를 활성화해야 합니다.",
      },
    ],
    comparisonTable: {
      title: "파일 전송 방식별 데이터 복사 및 컨텍스트 스위칭 비교",
      headers: ["전송 방식", "컨텍스트 스위칭", "CPU 메모리 복사", "DMA 복사", "적합한 용도"],
      rows: [
        ["전통 `read()` + `write()`", "4회", "2회 (커널↔유저)", "2회", "내용 수정·파싱·유저 공간 TLS 필요 시"],
        ["`mmap()` + `write()`", "4회", "1회 (커널→소켓)", "2회", "부분 조회·인덱싱·브로커 인덱스 파일"],
        ["`sendfile()` (일반)", "2회", "1회 (커널 내부 복사)", "2회", "구형 NIC 환경 정적 파일 전송"],
        ["`sendfile()` + SG-DMA", "2회", "**0회 (Zero CPU Copy)**", "2회", "Kafka 평문 브로커, Nginx 정적 서빙"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: Scatter-Gather DMA와 페이지 캐시 시너지",
      lead: "'Zero-Copy'는 물리적 복사가 0번이라는 뜻이 아니라, **CPU가 개입해 메모리 간 바이트를 복사하는 횟수가 0번**이라는 의미입니다(OS 관점).",
      points: [
        {
          title: "1. Scatter-Gather DMA(`NETIF_F_SG`)의 진짜 마법",
          detail:
            "과거 `sendfile()`은 커널 페이지 캐시에서 커널 소켓 버퍼로 한 번 CPU 복사를 했습니다. 하지만 NIC가 Scatter-Gather DMA를 지원하면 커널 소켓 버퍼(`sk_buff`)에 데이터 대신 **페이지 캐시의 물리 메모리 주소와 길이 디스크립터**만 적어 넣고, NIC가 페이지 캐시에서 직접 DMA로 읽어 내보냅니다.",
        },
        {
          title: "2. Kafka가 `Page Cache` + `sendfile`에 올인한 이유",
          detail:
            "Kafka는 메시지를 JVM Heap 객체로 역직렬화해 캐싱하지 않습니다. OS 페이지 캐시에 바이트 배열 그대로 쌓아두고, 컨슈머가 `fetch`하면 `FileChannel.transferTo()`(리눅스 `sendfile`)를 호출합니다. 덕분에 JVM GC Pause 없이 디스크 I/O조차 거의 안 타는 메모리 속도 전송이 가능합니다.",
        },
        {
          title: "3. `mmap()`의 치명적 함정: Page Fault와 `SIGBUS`",
          detail:
            "`mmap()`은 시스템 콜 오버헤드는 줄여주지만, 매핑된 페이지를 처음 읽을 때 Minor/Major Page Fault가 발생해 스레드가 멈출 수 있습니다. 특히 매핑된 파일이 외부에서 갑자기 `truncate`되어 크기가 줄어든 영역을 건드리면 `SIGBUS` 시그널로 프로세스가 즉사할 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "Java `FileChannel.transferTo()`(sendfile) & Nginx `sendfile` 활성화",
      language: "java",
      code: `// Java NIO에서 OS의 sendfile() 시스템 콜을 직접 호출하는 표준 패턴
try (FileChannel fileChannel = FileChannel.open(Path.of("/data/segment.log"), StandardOpenOption.READ);
     SocketChannel socketChannel = SocketChannel.open(new InetSocketAddress("consumer", 9092))) {

    long position = 0;
    long count = fileChannel.size();
    while (position < count) {
        // 유저 공간 byte[] 할당 없이 커널 페이지 캐시 -> 소켓으로 직접 전송
        long transferred = fileChannel.transferTo(position, count - position, socketChannel);
        if (transferred == 0) break; // 논블로킹 소켓이라면 버퍼 여유 대기 필요
        position += transferred;
    }
}`,
      explanation:
        "Kafka 브로커의 `FileRecords.writeTo()`가 내부적으로 사용하는 것이 바로 이 `FileChannel.transferTo()`입니다. JVM 힙 메모리를 단 1바이트도 거치지 않아 대량 소비 시에도 GC 부하가 생기지 않습니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 Zero-Copy를 어떻게 극대화하는가",
      headers: ["기술 / 아키텍처", "Zero-Copy 적용 기법", "주의점 및 운영 팁"],
      rows: [
        [
          "Apache Kafka",
          "`FileChannel.transferTo()` (`sendfile`) + `.index`/`.timeindex` `mmap`",
          "브로커에 SSL/TLS를 켜면 JVM 내 암호화 때문에 Zero-Copy가 깨져 CPU가 급증함",
        ],
        [
          "Nginx (`sendfile on; tcp_nopush on;`)",
          "정적 파일 서빙 시 `sendfile` + `kTLS` 결합",
          "`tcp_nopush`를 함께 켜야 HTTP 응답 헤더와 파일 본문이 별도 패킷으로 쪼개지지 않고 합쳐져 나감",
        ],
        [
          "Netty (`DefaultFileRegion`)",
          "파일 전송 시 내부적으로 `transferTo` 호출",
          "SSL 핸들러가 파이프라인에 끼어 있으면 자동으로 `ChunkedFile` 유저 공간 복사로 폴백",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "사내 보안 규정 때문에 Kafka 브로커와 컨슈머 사이에 SSL/TLS 암호화를 적용했더니, 트래픽은 같은데 브로커 서버의 CPU 사용률과 네트워크 처리량 병목이 갑자기 악화되었습니다. Zero-Copy 관점에서 왜 이런 일이 일어났을까요?",
        hint: "평문을 보낼 때 쓰이던 `FileChannel.transferTo()`가 암호화 앞에서는 어떻게 동작하는지 생각해 보세요.",
        answer:
          "TLS 암호화를 수행하려면 브로커의 Java(SSL Engine)가 디스크 페이지 캐시의 평문 데이터를 **유저 공간(JVM 메모리)**으로 읽어와 암호화한 뒤 다시 커널 소켓 버퍼에 써야 합니다. 즉 `sendfile()` Zero-Copy 경로가 비활성화되고 기존의 4단계 복사 + 암호화 CPU 연산이 부활했기 때문입니다.",
        backendTakeaway:
          "메시지 브로커나 정적 파일 서버에 TLS를 켤 때는 CPU 코어 증설 여유분을 반드시 산정하고, 가능하면 사설망 격리나 kTLS 오프로딩을 고려해야 합니다.",
      },
      {
        question:
          "Nginx 설정에서 `sendfile on;`을 켤 때 보통 `tcp_nopush on;`을 같이 켜고 `tcp_nodelay on;`과 함께 씁니다. `sendfile`과 `tcp_nopush`를 함께 두는 이유는 무엇일까요?",
        hint: "HTTP 응답 헤더를 먼저 `write()`하고 파일 본문을 `sendfile()`할 때 패킷이 몇 개로 쪼개지는지 생각해 보세요.",
        answer:
          "`tcp_nopush`(리눅스 `TCP_CORK`)를 켜면 커널이 HTTP 응답 헤더만 덜렁 먼저 보내지 않고, 뒤따라오는 `sendfile()` 본문 데이터와 함께 최대 패킷 크기(MSS)까지 꽉 채워 한 번에 전송합니다. 이를 통해 패킷 수와 헤더 오버헤드를 줄이고 회선 효율을 높일 수 있습니다.",
        backendTakeaway:
          "커널 최적화 플래그는 단독으로 쓰기보다 프로토콜 프레이밍(`TCP_CORK` vs `TCP_NODELAY`)과 조합해야 제 성능이 나옵니다.",
      },
    ],
    backToChapterId: "ch4-epoll-zerocopy-reactor",
  },
  {
    slug: "slide-12-reactor-netty-eventloop",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 12,
    imagePath: "/images/cs-slides/stage-2/slide-12.jpg",
    title: "리액터(Reactor) 패턴: Netty EventLoop 아키텍처",
    subtitle:
      "Boss EventLoop와 Worker EventLoop의 역할 분리, 단일 채널-단일 스레드 바인딩으로 Lock을 없앤 설계, 그리고 EventLoop를 블로킹했을 때 터지는 전체 마비 장애를 해부한다.",
    readingMinutes: 10,
    coreQuestion:
      "왜 Netty나 Spring WebFlux 서버는 스레드가 CPU 코어 수(예: 8개)밖에 없는데도 수만 개 요청을 처리할까? 반대로 단 1줄의 블로킹 코드가 왜 이 8개 스레드 서버를 1초 만에 먹통으로 만들어 버릴까?",
    conceptCards: [
      {
        label: "COMPONENT 01 · BOSS GROUP",
        title: "Boss EventLoop (Acceptor 전담)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "서버 리슨 포트의 `OP_ACCEPT` 이벤트만 감시하여 새 클라이언트 TCP 연결을 수락하고, 이를 Worker EventLoop 중 하나에 배정(Register)합니다.",
        backendImpact:
          "포트당 1~소수 스레드만 필요하며, 연결 수락이 비즈니스 처리 지연에 휘말리지 않아 Accept Queue 오버플로우를 막아줍니다.",
      },
      {
        label: "COMPONENT 02 · WORKER GROUP",
        title: "Worker EventLoop (코어 수 × 1~2 고정)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "각 Worker EventLoop는 자기만의 `Selector(epoll)`와 `TaskQueue`를 돌며, 배정된 수천 개 소켓의 `READ`/`WRITE`와 핸들러 파이프라인을 처리합니다.",
        backendImpact:
          "CPU 코어 수와 스레드 수를 맞춰 컨텍스트 스위칭을 없애고, CPU L1/L2 캐시 적중률을 극대화합니다.",
      },
      {
        label: "CONCURRENCY · PINNED THREAD",
        title: "Channel ↔ EventLoop 1:1 고정 바인딩",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "하나의 소켓(Channel)은 생애 주기 동안 오직 하나의 EventLoop 스레드에서만 처리되므로, 채널 내부 상태에 락(`synchronized`)이 필요 없습니다.",
        backendImpact:
          "파이프라인의 디코더·상태 머신을 락 경합 없이(Lock-free) 작성할 수 있어 스레드 안전성과 성능을 동시에 얻습니다.",
      },
      {
        label: "GOLDEN RULE · NEVER BLOCK",
        title: "EventLoop 블로킹 금지와 Worker 오프로딩",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "EventLoop 스레드 1개가 `Thread.sleep()`이나 동기 JDBC/HTTP 호출로 1초 멈추면, 그 루프에 물린 다른 5,000개 소켓도 함께 1초간 멈춥니다.",
        backendImpact:
          "블로킹 작업(JDBC, 동기 SDK, 무거운 암복호화/PDF 변환)은 반드시 별도 `Executor`로 넘긴 뒤 완료 시 EventLoop로 `writeAndFlush`를 위임해야 합니다.",
      },
    ],
    comparisonTable: {
      title: "싱글 리액터 vs 멀티 리액터(Netty Boss/Worker) 아키텍처 비교",
      headers: ["패턴 구분", "스레드 구조", "장점", "단점 및 주의점"],
      rows: [
        [
          "싱글 스레드 리액터 (Redis)",
          "Acceptor + I/O + Handler 모두 1스레드",
          "락/경합 0, 극도로 단순하고 빠름",
          "멀티코어 활용 불가, 1개 느린 연산(`KEYS *`)에 전체 중단",
        ],
        [
          "멀티 리액터 (Netty / Nginx)",
          "Boss(Accept) + N개 Worker EventLoop",
          "모든 CPU 코어 활용 + 채널별 락 프리",
          "EventLoop 내 블로킹 I/O 호출 시 해당 루프 마비",
        ],
        [
          "리액터 + 워커 풀 (Netty + Business Pool)",
          "EventLoop(I/O) + 별도 Executor(블로킹/CPU)",
          "레거시 JDBC/무거운 연산과 고동시성 I/O 양립",
          "스레드 간 핸드오프 비용과 큐 백프레셔 관리 필요",
        ],
      ],
    },
    kernelDeepDive: {
      title: "커널·JVM 내부로 한 걸음 더: EventLoop의 Wakeup 최적화와 Off-Heap Direct Buffer",
      lead: "Netty가 단순히 자바 NIO를 감싼 수준을 넘어 고성능을 내는 이유는 `epoll` 루프 깨우기 최적화와 메모리 할당자(`PooledByteBufAllocator`) 덕분입니다.",
      points: [
        {
          title: "1. `eventfd` Wakeup 횟수를 줄이는 TaskQueue 전략",
          detail:
            "외부 워커 스레드가 응답을 보내기 위해 `channel.writeAndFlush()`를 부르면, Netty는 소켓 소유 EventLoop의 `TaskQueue`에 작업을 넣고 잠들어 있는 `epoll_wait`를 `eventfd`로 깨웁니다. 이미 EventLoop가 깨어 실행 중이라면 불필요한 `wakeup()` 시스템 콜을 생략해 오버헤드를 줄입니다.",
        },
        {
          title: "2. DirectByteBuf (Off-Heap)와 GC 회피",
          detail:
            "일반 Java `byte[]`(Heap)로 소켓 쓰기를 하면, JVM GC가 객체 주소를 옮기지 못하게 막기 위해 네이티브 레이어가 임시 Direct Buffer로 한 번 더 복사합니다. Netty는 처음부터 OS 네이티브 메모리에 `PooledByteBuf`를 풀링해 둠으로써 이 추가 복사(`jvm_heap → direct`)와 GC 부담을 없앱니다.",
        },
        {
          title: "3. BlockHound로 EventLoop 블로킹 사고 사전 차단",
          detail:
            "WebFlux/Netty 프로젝트에서는 개발자가 무심코 동기 라이브러리(`Thread.sleep`, `JdbcTemplate`, `InetAddress.getByName` 등)를 섞어 쓰기 쉽습니다. 테스트·스테이징 환경에 `BlockHound` Java Agent를 붙이면 논블로킹 스레드에서 블로킹 호출이 일어나는 순간 예외를 던져 장애를 예방할 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "Netty 서버 부트스트랩: Boss/Worker 분리 및 Blocking Handler 오프로딩",
      language: "java",
      code: `EventLoopGroup bossGroup = new NioEventLoopGroup(1);
EventLoopGroup workerGroup = new NioEventLoopGroup(); // 기본값: CPU 코어 수 × 2
// 동기 JDBC나 무거운 CPU 작업을 격리할 별도 스레드 풀
EventExecutorGroup dbExecutorGroup = new DefaultEventExecutorGroup(64);

ServerBootstrap b = new ServerBootstrap()
    .group(bossGroup, workerGroup)
    .channel(NioServerSocketChannel.class)
    .childHandler(new ChannelInitializer<SocketChannel>() {
        @Override
        protected void initChannel(SocketChannel ch) {
            ChannelPipeline p = ch.pipeline();
            p.addLast(new HttpServerCodec()); // EventLoop에서 초고속 논블로킹 파싱
            // 블로킹 핸들러만 전용 풀로 격리 -> 다른 수천 개 소켓의 I/O는 절대 멈추지 않음
            p.addLast(dbExecutorGroup, new BlockingDbQueryHandler());
        }
    });`,
      explanation:
        "Netty 파이프라인에서 HTTP 파싱과 압축은 가벼운 `workerGroup` EventLoop에서 처리하고, 블로킹 DB 조회가 포함된 핸들러만 `dbExecutorGroup`을 지정하면 이벤트 루프 정지를 막을 수 있습니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 Reactor 패턴을 어떻게 변주해 쓰는가",
      headers: ["기술 / 프레임워크", "Reactor 구현 형태", "특징과 운영 포인트"],
      rows: [
        [
          "Spring WebFlux / Reactor Netty",
          "Boss + Worker EventLoop (R2DBC/WebClient 논블로킹 연동)",
          "전체 콜 체인이 논블로킹(Reactive)일 때만 적은 스레드로 최대 효율 발휘",
        ],
        [
          "Nginx",
          "멀티 프로세스 기반 독립 Reactor (워커 프로세스당 1 `epoll` 루프)",
          "JVM GC 자체가 없고 프로세스 격리까지 얻는 정통 고성능 Reactor 구현",
        ],
        [
          "gRPC-Java (Netty 기반)",
          "Netty EventLoop(I/O) + Application Executor(RPC 서비스 로직)",
          "기본 앱 Executor는 별도 풀로 분리되어 있으나, `directExecutor()` 설정 시 EventLoop 점유 주의",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "8코어 서버에서 Spring WebFlux(EventLoop 8개)로 API를 구축했는데, 동시 요청 16개가 들어오자 8개만 실행되고 나머지 수천 개의 요청이 전부 타임아웃이 났습니다. 가장 먼저 의심해야 할 코드 패턴은 무엇일까요?",
        hint: "EventLoop 스레드 개수가 8개뿐인데 왜 8개 요청에서 막혀 다음 요청으로 넘어가지 못할까요?",
        answer:
          "EventLoop 스레드 내부에서 **동기 블로킹 호출**(예: `RestTemplate`, 동기 `JDBC/JPA`, `Thread.sleep()`, 또는 `Mono.block()`)을 실행했기 때문입니다. EventLoop 스레드 8개가 모두 블로킹 응답을 기다리며 멈추면, 해당 루프들은 다른 수천 개 소켓의 `read`/`write` 이벤트조차 꺼내지 못해 서버 전체가 먹통이 됩니다.",
        backendTakeaway:
          "EventLoop 기반 서버를 쓸 때는 DB 드라이버(R2DBC), HTTP 클라이언트(WebClient), Redis 클라이언트(Lettuce)까지 끝단 전체를 논블로킹으로 맞추거나 별도 스케줄러(`Schedulers.boundedElastic()`)로 격리해야 합니다.",
      },
      {
        question:
          "Netty가 하나의 소켓(`Channel`)을 항상 동일한 하나의 `EventLoop` 스레드에 고정(Pinning)해 두었을 때 얻는 두 가지 핵심 성능 이점은 무엇일까요?",
        hint: "멀티스레드 동기화 비용과 CPU 하드웨어 캐시 관점에서 생각해 보세요.",
        answer:
          "첫째, 같은 소켓에 속한 인코더·디코더·상태 객체를 항상 같은 스레드가 건드리므로 **Mutex/Lock 경합이 완전히 사라집니다(Lock-free)**. 둘째, 동일 연결의 데이터와 핸들러 코드가 같은 CPU 코어의 L1/L2 캐시에 머물 확률이 높아져 **캐시 지역성**이 좋아집니다.",
        backendTakeaway:
          "고성능 서버 설계에서는 '모든 스레드가 아무 작업이나 락을 걸고 집어 가는 구조'보다 '파티션/채널 단위로 단일 워커에 전담시키는 구조(Share-nothing)'가 훨씬 빠릅니다.",
      },
    ],
    backToChapterId: "ch4-epoll-zerocopy-reactor",
  },
  {
    slug: "slide-13-timeouts-connection-pool",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 13,
    imagePath: "/images/cs-slides/stage-2/slide-13.jpg",
    title: "타임아웃과 커넥션 풀: Connect / Read / Pool Wait 분리",
    subtitle:
      "장애 전염(Cascading Failure)을 막는 최전선 방어선 — Connect, Read, Pool Acquisition, Eviction 타임아웃의 정확한 역할과 커넥션 풀 사이징 공식을 정리한다.",
    readingMinutes: 10,
    coreQuestion:
      "외부 파트너사 API 서버 한 곳이 느려졌을 뿐인데, 왜 30초 만에 우리 회사 전체 서비스의 로그인·메인 페이지까지 함께 마비될까? 타임아웃 설정 한 줄과 커넥션 풀 대기가 어떻게 장애를 연쇄 전파시킬까?",
    conceptCards: [
      {
        label: "TIMEOUT 01 · CONNECT",
        title: "Connect Timeout (TCP/TLS 수립 한계)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "상대방 서버가 죽었거나 패킷이 방화벽에서 조용히 드롭될 때 SYN 재전송 대기를 끊어내는 한계 시간입니다.",
        backendImpact:
          "보통 **1~3초**로 짧게 잡아야 합니다. 리눅스 기본 SYN 재전송을 그대로 두면 연결 실패를 깨닫는 데 127초가 걸립니다.",
      },
      {
        label: "TIMEOUT 02 · READ / SOCKET",
        title: "Read Timeout (패킷 간 최대 침묵 시간)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "연결은 맺어졌지만 상대방이 응답 데이터를 주지 않거나, 스트리밍 도중 다음 패킷이 오지 않고 끊긴 Half-Open 상태를 감지합니다.",
        backendImpact:
          "Read Timeout이 무한(`0`)이거나 60초면 상대 서버가 hang에 걸릴 때 우리 워커 스레드와 커넥션이 전부 말라죽습니다.",
      },
      {
        label: "TIMEOUT 03 · POOL WAIT",
        title: "Connection Request / Pool Acquisition Timeout",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "커넥션 풀이 모두 사용 중일 때, 새 요청 스레드가 빈 커넥션을 받기 위해 풀 앞에서 기다리는 최대 시간(예: HikariCP `connectionTimeout`)입니다.",
        backendImpact:
          "이 타임아웃을 안 잡거나 너무 길게 잡으면 풀 앞 대기열에 스레드가 무한정 쌓여 헬스체크 응답까지 실패하게 됩니다.",
      },
      {
        label: "POOL LIFECYCLE · MAX LIFETIME",
        title: "MaxLifetime & Idle Timeout (NAT/LB 선제 회피)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "중간 방화벽, AWS NAT Gateway, DB의 `wait_timeout`이 유휴 연결을 몰래 자르기 전에 클라이언트가 먼저 안전하게 연결을 교체합니다.",
        backendImpact:
          "보통 중간 장비/DB 타임아웃보다 30초~1분 짧게 `maxLifetime`을 잡아야 '이미 끊긴 소켓으로 요청 보냈다가 실패하는 에러'를 막습니다.",
      },
    ],
    comparisonTable: {
      title: "HTTP / DB 클라이언트 4대 타임아웃 기준표",
      headers: ["타임아웃 종류", "감지 대상 구간", "실무 권장 범위", "미설정/과다 설정 시 장애"],
      rows: [
        ["Connect Timeout", "TCP 3-Way (+TLS) 완료까지", "500ms ~ 2,000ms", "죽은 IP/방화벽 드롭 시 127초간 스레드 묶임"],
        ["Read / Socket Timeout", "요청 송신 후 응답 패킷 수신 간격", "1,000ms ~ 5,000ms (API별)", "느린 하위 서비스 때문에 스레드 풀 전체 고갈"],
        ["Response / Call Timeout", "재시도·리다이렉트 포함 전체 호출 시간", "SLA 이내 (예: 3,000ms)", "느린 청크 응답(Slowloris류)으로 무한 대기"],
        ["Pool Wait Timeout", "커넥션 풀에서 빈 연결 획득 대기", "500ms ~ 3,000ms", "톰캣 워커 스레드 큐 포화 및 연쇄 장애"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: Half-Open 커넥션, TCP Keepalive, 그리고 Read Timeout 함정",
      lead: "상대방 서버의 전원 케이블이 뽑히거나 중간 방화벽이 세션 테이블을 조용히 지워버리면, 우리 서버 커널은 `FIN`이나 `RST`를 받지 못해 연결이 살아있다고 착각합니다.",
      points: [
        {
          title: "1. 리눅스 기본 `tcp_syn_retries = 6`의 127초 공포",
          detail:
            "애플리케이션에서 Connect Timeout을 지정하지 않으면 OS 기본값에 의존합니다. 리눅스 기본 `tcp_syn_retries=6`은 `1+2+4+8+16+32+64 = 127초` 동안 SYN을 재전송한 뒤에야 `ETIMEDOUT`을 냅니다. 반드시 앱 코드에서 짧은 Connect Timeout을 명시해야 합니다.",
        },
        {
          title: "2. Read Timeout이 '전체 응답 시간'이 아닌 이유 (Chunked 함정)",
          detail:
            "대부분의 소켓 라이브러리에서 `SO_TIMEOUT`(Read Timeout)은 '전체 HTTP 응답 완료 시간'이 아니라 **`read()` 시스템 콜 한 번당 패킷 대기 시간**입니다. 상대 서버가 1초마다 1바이트씩만 흘려보내면 Read Timeout이 2초여도 10분 동안 연결이 안 끊깁니다. 반드시 **전체 Call Timeout**을 별도로 두어야 합니다.",
        },
        {
          title: "3. 커넥션 풀은 왜 무조건 크게 잡으면 독이 될까?",
          detail:
            "Little's Law(`필요 커넥션 수 ≒ 처리율 × 평균 응답시간`)와 리틀의 법칙 너머 컨텍스트 스위칭 비용 때문에, DB 커넥션 풀을 무작정 500개로 늘리면 DB CPU가 락 경합과 문맥 전환에 녹아 처리량이 오히려 떨어집니다. HikariCP 공식 가이드(`코어 수 × 2 + 유효 디스크 수`)처럼 적정 크기로 제한하고 빠르게 실패(Fail-Fast)해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Java HttpClient / Reactor Netty에서 4가지 타임아웃과 풀 수명 명시적 분리",
      language: "java",
      code: `ConnectionProvider pool = ConnectionProvider.builder("pg-api-pool")
    .maxConnections(100)
    .pendingAcquireMaxCount(200)
    .pendingAcquireTimeout(Duration.ofMillis(1000)) // 풀 대기 1초 초과 시 즉시 실패
    .maxIdleTime(Duration.ofSeconds(20))            // 방화벽/NAT 유휴 절단(60s) 전에 선제 정리
    .maxLifeTime(Duration.ofMinutes(4))             // DNS/LB 스케일링 반영을 위한 연결 순환
    .build();

HttpClient httpClient = HttpClient.create(pool)
    .option(ChannelOption.CONNECT_TIMEOUT_MILLIS, 1500) // TCP/TLS 연결 수립 1.5초
    .responseTimeout(Duration.ofSeconds(3))             // 전체 응답 대기 3초
    .doOnConnected(conn -> conn
        .addHandlerLast(new ReadTimeoutHandler(3, TimeUnit.SECONDS))
        .addHandlerLast(new WriteTimeoutHandler(2, TimeUnit.SECONDS)));`,
      explanation:
        "실무에서 가장 많이 빠지는 함정은 `maxIdleTime`과 `maxLifeTime`을 설정하지 않는 것입니다. AWS NLB/NAT Gateway가 350초 만에 끊은 유휴 소켓을 풀이 그대로 들고 있다가 다음 요청을 보내면 간헐적 `Connection reset by peer`가 터집니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 타임아웃과 연쇄 장애 차단을 어떻게 조합하는가",
      headers: ["시스템 / 패턴", "방어 조합", "운영 목적"],
      rows: [
        [
          "HikariCP (DB Connection Pool)",
          "적정 Pool Size(10~30) + `connectionTimeout(3s)` + `maxLifetime(DB wait_timeout - 30s)`",
          "DB 과부하 시 애플리케이션 대기열이 DB를 찌르지 않게 Fail-Fast 유도",
        ],
        [
          "Resilience4j / Istio (Circuit Breaker + Timeout)",
          "짧은 Read/Call Timeout + 실패율 50% 초과 시 Circuit Open + Bulkhead",
          "느린 외부 API 1개 때문에 서버 전체 스레드 풀이 고갈되는 장애 전염 차단",
        ],
        [
          "Retry + Exponential Backoff + Jitter",
          "Connect Timeout이나 503에 한해 지수 백오프 + 랜덤 지터 재시도",
          "재시도 폭풍(Retry Storm)으로 죽어가는 하위 서비스를 확인 사살하는 현상 방지",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 API 호출에 Connect Timeout 1초, Read Timeout 3초를 걸어두었는데도, 트래픽이 적은 새벽 시간대 첫 요청마다 간헐적으로 `Connection reset by peer` 또는 `PrematureCloseException`이 발생합니다. 원인이 무엇일까요?",
        hint: "유휴 상태로 커넥션 풀에 오랫동안 꽂혀 있던 연결을 중간 장비(NAT/LB/상대 서버)가 어떻게 처리했을지 생각해 보세요.",
        answer:
          "클라이언트 커넥션 풀의 **Idle Timeout / MaxLifetime**이 중간의 LB·방화벽·상대 서버 Keep-Alive 타임아웃보다 길거나 아예 꺼져 있기 때문입니다. 상대방이나 NAT 장비가 유휴 연결을 이미 끊었는데(또는 FIN을 보냈는데) 풀이 죽은 소켓을 재사용해 요청을 보내면서 에러가 발생합니다.",
        backendTakeaway:
          "커넥션 풀의 `maxIdleTime`은 반드시 상대 서버 및 중간 LB/NAT 장비의 Idle Timeout보다 최소 10~30초 이상 짧게 설정해야 합니다.",
      },
      {
        question:
          "외부 서비스 장애로 응답이 30초씩 걸릴 때, 타임아웃만 짧게(2초) 설정하는 것 외에 **재시도(Retry)**를 무심코 3번 붙였다가 오히려 전체 시스템이 더 빨리 뻗어버렸습니다. 왜일까요?",
        hint: "요청량이 평소보다 줄지 않은 상태에서 실패한 요청마다 3배의 트래픽이 발생하고 타임아웃 시간도 3배로 늘어납니다.",
        answer:
          "장애로 이미 허덕이는 하위 서비스에 타임아웃 2초 × 3회 재시도가 겹치면 **전체 요청 대기 시간은 6초로 늘어나고 하위 서버 부하는 3배로 폭증(Retry Storm)**합니다. 따라서 Read Timeout 이후(이미 처리 중일 수 있는) 비멱등 요청은 재시도하지 말고, 재시도 시에도 총합 Call Timeout과 Circuit Breaker, Jitter를 반드시 결합해야 합니다.",
        backendTakeaway:
          "타임아웃은 단독으로 쓰지 않고 `Bulkhead(격리) + Circuit Breaker(차단) + Retry Budget(재시도 상한)`과 세트로 설계해야 합니다.",
      },
    ],
    backToChapterId: "ch5-timeouts-stage3-bridge",
  },
  {
    slug: "slide-14-stage2-to-stage3-bridge",
    stageSlug: "stage-2-network",
    stageTitle: "Stage 2 · Network & High-Performance I/O",
    slideNumber: 14,
    imagePath: "/images/cs-slides/stage-2/slide-14.jpg",
    title: "Stage 2 → Stage 3 연결: 네트워크를 뚫고 나면 DB가 기다린다",
    subtitle:
      "epoll, Zero-Copy, HTTP/3, 로드밸런싱으로 웹 티어가 수만 요청을 받아내는 데 성공하면, 모든 병목은 이제 영속 데이터 계층(Database)의 디스크 페이지, 인덱스, 락 경합으로 모인다.",
    readingMinutes: 8,
    coreQuestion:
      "API 서버는 오토스케일링과 Non-blocking I/O로 손쉽게 초당 5만 요청을 받아내도록 확장했다. 그런데 왜 최종 응답 시간은 5초로 느려지고 DB CPU는 100%를 치며 전체 장애가 날까?",
    conceptCards: [
      {
        label: "BOTTLENECK SHIFT · STATELESS → STATEFUL",
        title: "무상태 웹 티어의 확장과 상태 저장소의 병목 집중",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "웹/API 서버는 상태를 갖지 않아 10대에서 100대로 쉽게 늘릴 수 있지만, 그 100대의 요청은 결국 하나의 Primary DB로 모입니다.",
        backendImpact:
          "네트워크와 애플리케이션 I/O를 최적화할수록 단위 시간당 DB로 밀어 넣는 쿼리 압력이 커져 DB 한계가 더 빨리 드러납니다.",
      },
      {
        label: "NEXT FRONTIER 01 · DISK & B+TREE",
        title: "메모리/네트워크 속도 vs 디스크 페이지 I/O",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "네트워크 패킷은 수십 ms 안에 도착하지만, DB가 인덱스 없이 1억 건 테이블을 풀 스캔하면 수 GB의 디스크 페이지를 읽어야 합니다.",
        backendImpact:
          "Stage 3에서 다룰 Buffer Pool 적중률과 B+Tree 인덱스 깊이가 쿼리 1ms vs 5,000ms를 가릅니다.",
      },
      {
        label: "NEXT FRONTIER 02 · LOCK & MVCC",
        title: "동시성 제어: 행 락(Row Lock)과 트랜잭션 격리",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "수천 개 동시 요청이 인기 상품 재고 Row 1건을 동시에 `UPDATE`하려 하면, 아무리 네트워크가 빨라도 DB 락 큐 앞에서 줄을 서야 합니다.",
        backendImpact:
          "DB 커넥션 풀의 스레드가 락 대기 상태에서 풀리지 않으면 결국 앞단의 Non-blocking 웹 서버까지 역압(Backpressure)으로 무너집니다.",
      },
      {
        label: "ARCHITECTURE BRIDGE · CACHE & QUEUE",
        title: "DB 앞을 지키는 읽기 캐시(Redis)와 쓰기 완충(Kafka)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "모든 네트워크 요청을 DB에 직결하지 않고 Read-Through 캐시, Read Replica, 비동기 메시지 큐로 트래픽 파형을 평탄화합니다.",
        backendImpact:
          "네트워크 계층(Stage 2)과 스토리지 계층(Stage 3) 사이의 임피던스 매칭이 백엔드 아키텍처 설계의 핵심입니다.",
      },
    ],
    comparisonTable: {
      title: "Stage 2 (네트워크 I/O) vs Stage 3 (데이터베이스 내부) 병목 특성 비교",
      headers: ["비교 차원", "Stage 2: 네트워크 & 앱 서버", "Stage 3: 데이터베이스 & 스토리지"],
      rows: [
        ["수평 확장 난이도", "쉬움 (Stateless, L4/L7 LB 뒤 파드 증설)", "어려움 (Stateful, 복제 지연·샤딩·분산 트랜잭션)"],
        ["주요 병목 자원", "NIC Ring, `epoll` 루프, TLS CPU, 스레드/포트", "디스크 IOPS, Buffer Pool, Row/Gap Lock, WAL Flush"],
        ["지연 시간 단위", "수십 마이크로초 ~ 수십 ms (RTT)", "수 ms(캐시 히트) ~ 수초(디스크 스캔/락 대기)"],
        ["대표 장애 양상", "TIME_WAIT 포트 고갈, Accept Queue 오버플로우", "커넥션 풀 고갈, 데드락, Replication Lag 폭증"],
      ],
    },
    kernelDeepDive: {
      title: "Stage 3 예고편: 네트워크 I/O 모델과 DB 스토리지 엔진이 만나는 지점",
      lead: "데이터베이스 역시 OS 위에서 돌아가는 거대한 네트워크 + 디스크 I/O 서버입니다. Stage 2에서 배운 커널 지식이 Stage 3에서 그대로 이어집니다.",
      points: [
        {
          title: "1. DB의 Page Cache 회피: `O_DIRECT`와 자체 Buffer Pool",
          detail:
            "Kafka와 달리 MySQL(InnoDB)은 OS 페이지 캐시에 데이터를 맡기지 않고 `O_DIRECT`로 우회해 자체 `innodb_buffer_pool`에서 16KB 단위로 페이지를 관리합니다. OS와 DB의 이중 캐싱(Double Buffering)을 막고 LRU 정책을 직접 통제하기 위함입니다.",
        },
        {
          title: "2. 네트워크 `fsync`가 아닌 디스크 `fsync()` (WAL의 물리적 한계)",
          detail:
            "네트워크 소켓 `write()`는 커널 버퍼에 복사되면 일단 끝나지만, DB 트랜잭션의 `COMMIT`은 WAL(Redo Log)을 비휘발성 디스크 플래터/NVMe에 `fsync()`로 확실히 내릴 때까지 기다려야(Durability) 합니다.",
        },
        {
          title: "3. 역압(Backpressure) 설계: 끝단이 느려질 때 입구를 막는 법",
          detail:
            "DB 응답이 10ms에서 1초로 느려졌을 때 API 서버가 무제한으로 요청을 받아들이면 DB 커넥션 풀과 톰캣 스레드가 순식간에 터집니다. 앞단 L7 로드밸런서와 API 게이트웨이에서 Rate Limit과 동시성 제한(Concurrency Limit)으로 DB가 소화할 만큼만 흘려보내야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "아키텍처 관점의 요청 흐름: 입구(LB) → 앱(Pool/CB) → DB(Read/Write 분리)",
      language: "yaml",
      code: `# Stage 2(네트워크/인입 제어) + Stage 3(DB 보호) 연결 설정 예시 (개념 아키텍처)
traffic_pipeline:
  edge_l7:
    protocol: "HTTP/3 & HTTP/2"
    rate_limit: "1000 req/s per tenant" # DB로 유입될 비정상 스파이크 선제 차단
  app_server:
    io_model: "epoll Reactor + Bounded Worker Pool"
    circuit_breaker:
      sliding_window: 100
      failure_rate_threshold: 50%     # DB/외부 지연 시 3초 안에 Fail-Fast
  data_tier:
    cache_aside: "Redis Cluster (Hot Key 보호)"
    primary_db: "HikariCP maxPoolSize=20 (Write & Strong Read)"
    read_replica: "조회 트래픽 80% 오프로딩"`,
      explanation:
        "단순히 웹 서버 성능만 높이는 것이 아니라, L7 Rate Limit → 앱 타임아웃/서킷브레이커 → 캐시 → 적정 크기 DB 커넥션 풀로 이어지는 다층 방어선을 세워야 전체 시스템이 안정적으로 동작합니다.",
    },
    realWorldSystems: {
      title: "실무 아키텍처는 네트워크 확장성과 DB 병목의 간극을 어떻게 메우는가",
      headers: ["기술 / 패턴", "간극 해결 방식", "Stage 3 학습 연결 포인트"],
      rows: [
        [
          "HikariCP + PgBouncer / ProxySQL",
          "수백 대의 파드 연결을 DB 앞단 풀러가 소수의 실제 DB 세션으로 멀티플렉싱",
          "DB 프로세스/스레드 폭발 방지 및 커넥션 유지 비용 절감",
        ],
        [
          "Redis Cache-Aside + Single-Flight",
          "동일한 핫 키 조회 요청 1만 건이 와도 DB에는 단 1건만 통과",
          "DB Buffer Pool과 읽기 IOPS 보호 (Stage 4 Cache & Distributed 연계)",
        ],
        [
          "Kafka Write-Behind / Outbox 패턴",
          "주문/로그 쓰기 폭주를 Kafka에 먼저 담고 DB가 감당 가능한 속도로 컨슘",
          "트랜잭션 내구성(WAL)과 락 경합을 제어하는 비동기 버퍼링",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "트래픽이 5배 증가해 쿠버네티스 HPA로 API 서버 파드를 10개에서 50개로 자동으로 늘렸더니, 오히려 전체 서비스 응답 속도가 더 느려지고 DB가 다운되었습니다. 왜 이런 역설적인 현상이 벌어졌을까요?",
        hint: "각 파드가 가지고 있는 DB 커넥션 풀(예: `maximum-pool-size = 20`) 개수를 곱해보고, DB 서버의 한계와 연결해 보세요.",
        answer:
          "API 파드 10개일 때는 DB 커넥션이 200개였지만, 파드가 50개로 늘어나면서 **`50 × 20 = 1,000개`의 동시 DB 커넥션**이 열려 DB 서버의 `max_connections`를 초과하거나, 동시에 유입된 수백 개 쿼리가 DB CPU와 행 락(Row Lock) 경합을 폭주시켜 DB가 마비되었기 때문입니다.",
        backendTakeaway:
          "Stateless 서버를 오토스케일링할 때는 항상 `(최대 파드 수 × 파드당 풀 크기)`가 DB가 감당할 수 있는 상한 안에 있는지 검증하고, 필요 시 ProxySQL/PgBouncer 같은 DB 프록시를 두어야 합니다.",
      },
      {
        question:
          "이제 Stage 3으로 넘어가기 전 자가 점검: 웹 서버가 `epoll`로 10만 연결을 버티고 `sendfile`로 정적 파일을 보낼 수 있게 되었는데도, 동적 API 서비스가 결국 DB의 디스크 I/O와 락 앞에서 느려지는 근본적인 이유는 무엇일까요?",
        hint: "네트워크 요청은 서로 독립적일 수 있지만, 데이터베이스의 데이터는 어떤 성질을 가지는지 생각해 보세요.",
        answer:
          "네트워크 요청 파싱과 전송은 요청 간에 상태를 공유하지 않아 코어 수만큼 병렬 확장이 쉽지만, 데이터베이스는 **모든 사용자가 공유하는 단일 진실 공급원(Single Source of Truth)의 일관성(ACID)과 영속성(디스크 `fsync`)**을 보장해야 하기 때문입니다. 이 공유 상태를 지키는 락과 디스크 페이지 접근이 다음 병목의 본질입니다.",
        backendTakeaway:
          "Stage 3에서는 바로 이 공유 상태의 병목을 다루는 디스크 페이지, B+Tree 인덱스, 트랜잭션 격리 수준(MVCC), 그리고 복제와 샤딩을 깊이 있게 해부합니다.",
      },
    ],
    backToChapterId: "ch5-timeouts-stage3-bridge",
  },
];
