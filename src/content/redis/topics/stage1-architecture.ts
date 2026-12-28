import type { StudyTopicDetail } from "../../study-hub/types";

export const STAGE1_REDIS_TOPICS: readonly StudyTopicDetail[] = [
  {
    slug: "redis-single-thread-event-loop-io",
    stageId: "stage1-architecture",
    title: "Redis는 왜 싱글 스레드인데 빠른가? 이벤트 루프와 I/O 멀티플렉싱",
    subtitle:
      "`aeEventLoop` 기반 Non-blocking 소켓 처리, `epoll`/`kqueue` 멀티플렉싱, 그리고 Redis 6.0+ `io-threads`와 `BIO` 스레드의 역할 분리",
    updatedAt: "2026-12-28",
    estimatedMinutes: 14,
    summaryPoints: [
      {
        label: "성능 핵심",
        text: "Redis의 병목은 CPU 연산이 아니라 **메모리 접근과 네트워크 I/O**입니다. 인메모리 처리와 Lock-free 싱글 스레드 실행으로 스레드 경합과 컨텍스트 스위칭 비용을 제거했습니다.",
      },
      {
        label: "I/O 멀티플렉싱",
        text: "`aeEventLoop`가 커널의 `epoll`(Linux) / `kqueue`(macOS·BSD)를 통해 수만 개 소켓의 읽기·쓰기 준비 이벤트를 한 번에 감지하고 Non-blocking으로 순차 처리합니다.",
      },
      {
        label: "멀티스레드 보조",
        text: "명령 실행(Command Execution)은 여전히 싱글 스레드지만, `UNLINK`/`fsync`를 담당하는 `BIO` 스레드와 Redis 6.0+의 소켓 파싱용 `io-threads`가 병렬로 보조합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "ae-event-loop-io-multiplexing",
        term: "`aeEventLoop`와 I/O 멀티플렉싱",
        englishTerm: "Reactor Pattern · epoll / kqueue · Non-blocking Socket",
        oneLineDef:
          "단일 메인 스레드가 커널 이벤트 통지(`epoll_wait`)를 받아 준비된 소켓만 비동기적으로 읽어 명령을 즉시 실행하는 Reactor 패턴 구조입니다.",
        whyItExists:
          "클라이언트마다 스레드나 블로킹 소켓을 할당하면 1만 개 동시 접속 시 스레드 스택 메모리 고갈과 컨텍스트 스위칭으로 CPU가 낭비됩니다.",
        howItWorks: [
          "**소켓 등록 (`aeCreateFileEvent`)**: 클라이언트가 TCP 연결을 맺으면 소켓 FD를 Non-blocking으로 설정하고 커널 이벤트 감시 목록(`epoll` 인스턴스)에 `AE_READABLE`로 등록합니다.",
          "**이벤트 대기 (`aeApiPoll`)**: 메인 루프가 `epoll_wait`를 호출해 데이터가 도착했거나 쓰기 가능한 소켓 목록만 커널로부터 한 번에 전달받습니다.",
          "**파싱 및 순차 실행 (`readQueryFromClient`)**: 준비된 소켓 버퍼에서 RESP 프로토콜 명령을 파싱해 인메모리 딕셔너리/자료구조에 즉시 적용하고 응답 버퍼에 적재합니다.",
          "**응답 플러시 (`beforeSleep` / `AE_WRITABLE`)**: 루프가 다시 대기하기 전 응답 버퍼를 소켓에 기록하며, 한 번에 다 못 쓰면 `AE_WRITABLE` 이벤트를 등록해 다음 틱에 이어서 전송합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "aeMain / aeProcessEvents",
            role: "파일 이벤트(네트워크 I/O)와 시간 이벤트(`serverCron`, 만료 키 정리)를 번갈아 처리하는 핵심 루프입니다.",
            example: "hz 10 (기본 serverCron 초당 10회)",
          },
          {
            name: "epoll / kqueue",
            role: "`select`/`poll`의 $O(N)$ 전체 FD 스캔 대신, 준비된 FD만 $O(1)$에 가깝게 반환하는 OS 커널 멀티플렉서입니다.",
            example: "Linux: ae_epoll.c / macOS: ae_kqueue.c",
          },
          {
            name: "tcp-backlog",
            role: "3-Way Handshake 완료 대기 큐 크기입니다. 커넥션 폭주 시 OS `somaxconn`과 함께 튜닝해야 SYN/Accept 드롭을 막습니다.",
            example: "tcp-backlog 511",
          },
        ],
        mentalModel:
          "100명 손님 테이블마다 전담 웨이터(멀티스레드)를 붙이면 주방 앞에서 서로 부딪히지만, **벨을 누른 테이블(준비된 FD)만 순서대로 빠르게 서빙하는 숙련된 바텐더 1명**이 훨씬 빠릅니다.",
      },
      {
        id: "command-single-thread-vs-io-bio",
        term: "싱글 스레드 실행 모델 vs `BIO` · `io-threads`",
        englishTerm: "Single-Threaded Execution · Background I/O · Threaded I/O",
        oneLineDef:
          "Redis는 \"완전한 단일 스레드 프로세스\"가 아니라, **명령 실행 엔진만 싱글 스레드**로 유지하고 디스크·소켓 직렬화는 백그라운드/I/O 스레드로 분리한 하이브리드 구조입니다.",
        whyItExists:
          "네트워크 대역폭이 10GbE 이상으로 커지고 대용량 키 삭제나 `AOF fsync`가 잦아지면서, 순수 1개 스레드가 소켓 I/O와 느린 디스크 해제까지 떠안으면 메인 루프가 멈추기 때문입니다.",
        howItWorks: [
          "**`BIO` (Background I/O) 스레드**: `close_file`, `aof_fsync`, `lazy_free`(`UNLINK`, `FLUSHALL ASYNC`) 작업을 별도 워커 큐에 위임해 메인 루프 블로킹을 방지합니다.",
          "**`io-threads` (Redis 6.0+)**: 메인 스레드가 읽기/쓰기 대기 소켓을 모아 I/O 스레드 풀에 분배해 소켓 `read()`와 RESP 파싱, 응답 `write()`를 병렬 처리합니다.",
          "**명령 실행의 원자적 직렬화**: 모든 I/O 스레드가 파싱을 마칠 때까지 배리어로 동기화한 뒤, **실제 자료구조 읽기/쓰기 명령은 메인 스레드 1개가 순서대로 실행**합니다.",
        ],
        comparison: {
          title: "Redis 내부 스레드 역할 비교",
          headers: ["구성 요소", "실행 주체", "주요 역할 및 주의점"],
          rows: [
            [
              "명령 실행 엔진",
              "메인 스레드 (단일)",
              "자료구조 접근·연산 실행, Lock 불필요, $O(N)$ 명령 시 전체 지연",
            ],
            [
              "`BIO` 스레드 풀",
              "백그라운드 워커 (3종)",
              "`UNLINK` 메모리 해제, `AOF everysec fsync`, 파일 close 비동기화",
            ],
            [
              "`io-threads` (6.0+)",
              "설정 가능 I/O 풀",
              "소켓 읽기·파싱·쓰기 병렬화, 기본값 비활성(`io-threads 1`), 코어 수 이하 권장",
            ],
          ],
        },
        mentalModel:
          "주방에서 **요리를 볶는 셰프(명령 실행)는 1명**이라 주문 순서가 절대 꼬이지 않지만, **재료 다듬기와 설거지(소켓 파싱·메모리 해제)는 보조 스레드들이 병렬로** 해주는 주방입니다.",
      },
      {
        id: "in-memory-lock-free-characteristics",
        term: "인메모리 연산과 Lock-free 특성",
        englishTerm: "In-Memory Latency · Zero Context Switch · CPU Bottleneck",
        oneLineDef:
          "디스크 랜덤 I/O(~ms) 대신 DRAM(~100ns)에서 직접 동작하고, 스레드 간 락 경합과 컨텍스트 스위칭 오버헤드가 없어 단일 코어에서도 수십만 RPS를 처리합니다.",
        whyItExists:
          "전통 RDBMS는 B-Tree 페이지 디스크 탐색, 버퍼 풀 래치, 트랜잭션 락 경합 때문에 동시 요청이 늘수록 스케줄링 비용이 급증합니다.",
        howItWorks: [
          "**DRAM 직접 접근**: 모든 키-값 자료구조가 메모리 상주 포인터로 연결되어 평균 명령 처리 시간이 수십 마이크로초 이하입니다.",
          "**Mutex 경합 제로**: 공유 Hash Table과 SkipList에 접근하는 스레드가 1개뿐이므로 CAS 루프나 Read/Write Lock이 필요 없습니다.",
          "**성능 상한의 이동**: CPU 코어 병목보다 파이프라인 미사용 시 네트워크 RTT, 대용량 응답 직렬화, VM/NIC 인터럽트가 먼저 병목이 됩니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "slowlog-log-slower-than",
            role: "지정 시간(마이크로초)을 초과한 명령을 Slow Log에 기록합니다. 순수 명령 실행 시간만 측정(네트워크 I/O 제외)합니다.",
            example: "slowlog-log-slower-than 10000 (10ms)",
          },
          {
            name: "io-threads-do-reads",
            role: "`io-threads` 활성화 시 쓰기뿐 아니라 소켓 읽기와 명령 파싱까지 멀티스레드로 분산할지 결정합니다.",
            example: "io-threads 4 / io-threads-do-reads yes",
          },
        ],
        mentalModel:
          "창고(디스크)를 오가는 대신 **책상 위(DRAM)에 펼쳐둔 노트**를 혼자 정리하므로, 서랍 열쇠(Lock)를 기다리거나 교대 인수인계(Context Switch)할 시간이 0입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "커널 이벤트 수집",
        detail: "`aeApiPoll`이 `epoll_wait`를 호출해 데이터가 도착한 클라이언트 소켓 FD 목록을 한 번에 수거합니다.",
        tag: "Kernel",
      },
      {
        step: "STEP 02",
        title: "소켓 읽기 · RESP 파싱",
        detail: "Non-blocking `read()`로 요청을 읽고 RESP 프로토콜을 명령 배열로 파싱합니다(`io-threads` 분담 가능).",
        tag: "I/O",
      },
      {
        step: "STEP 03",
        title: "단일 스레드 원자 실행",
        detail: "메인 스레드가 인메모리 자료구조에 대해 명령을 Lock 없이 순차 실행하고 응답 버퍼에 씁니다.",
        tag: "Core Engine",
      },
      {
        step: "STEP 04",
        title: "응답 플러시 · BIO 위임",
        detail: "루프 끝에서 클라이언트 소켓으로 응답을 flush하고, 대용량 해제·`fsync`는 `BIO` 스레드로 넘깁니다.",
        tag: "Flush & Async",
      },
    ],
    architectureMermaid: `flowchart TD
  C1["클라이언트 소켓 N개"] --> EP["커널 epoll / kqueue<br/>준비된 FD 통지"]:::accent
  EP --> IO["소켓 Read & RESP 파싱<br/>(선택: io-threads 병렬)"]
  IO --> MAIN["메인 이벤트 루프<br/>단일 스레드 순차 명령 실행"]:::accent
  MAIN --> MEM[("인메모리 자료구조<br/>Lock-Free DRAM 접근")]
  MAIN -->|"무거운 해제 / fsync"| BIO["BIO 백그라운드 스레드<br/>UNLINK · AOF fsync"]:::warn
  MAIN --> RESP["응답 버퍼 Flush<br/>(선택: io-threads 쓰기)"] --> C1`,
    diagramCaption:
      "Redis는 epoll/kqueue로 I/O 대기를 제거하고, 선택적으로 io-threads로 소켓 직렬화만 병렬화한 뒤 실제 자료구조 연산은 단일 메인 스레드에서 원자적으로 처리합니다.",
    decisionMatrix: [
      {
        scenario: "트래픽 증가로 Redis CPU 사용률이 90%에 육박하며 네트워크 대역폭/패킷 파싱이 병목이다(Slow Log는 비어 있음).",
        choice: "`io-threads` 2~4 활성화 (`io-threads-do-reads yes`)",
        why: "단순 `GET`/`SET` 위주 워크로드는 명령 실행보다 소켓 읽기·쓰기·RESP 파싱이 CPU의 70% 이상을 차지합니다.",
        pitfall: "코어 수보다 많은 `io-threads`를 주거나 CPU 바운드 Lua/`ZRANGE` 병목에 적용하면 오히려 동기화 오버헤드로 느려집니다.",
      },
      {
        scenario: "수백만 개 필드를 가진 Hash/Set 키를 `DEL` 했더니 수백 ms 동안 전체 Redis가 멈춘다.",
        choice: "`DEL` 대신 `UNLINK` 및 `lazyfree-lazy-eviction yes` 적용",
        why: "`DEL`은 메인 스레드에서 메모리를 즉시 반환하지만, `UNLINK`는 키 참조만 떼고 실제 메모리 해제를 `BIO` 스레드로 위임합니다.",
        pitfall: "`io-threads`를 늘려도 `DEL` 자체는 메인 스레드에서 동기 실행되므로 멈춤 현상이 해결되지 않습니다.",
      },
      {
        scenario: "단일 인스턴스가 10만 RPS 이상에 도달해 복잡한 연산(`ZUNIONSTORE`, Lua) 때문에 메인 스레드가 포화 상태다.",
        choice: "Read Replica 분산 또는 Redis Cluster 샤딩 도입",
        why: "명령 실행 자체는 단일 코어에 바인딩되므로, 연산량이 병목이면 프로세스/샤드를 수평 확장해야 코어를 더 쓸 수 있습니다.",
        pitfall: "서버의 CPU 코어를 32개로 Scale-up해도 단일 Redis 프로세스의 명령 실행 성능은 거의 늘지 않습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd01-q1",
        question: "Redis는 싱글 스레드라고 하는데, 정말 프로세스 내에 스레드가 하나뿐인가요?",
        intent: "명령 실행 엔진과 백그라운드 I/O·네트워크 I/O 스레드를 구분해 이해하고 있는지 평가합니다.",
        modelAnswer:
          "아닙니다. 정확히는 **사용자의 명령을 파싱해 자료구조를 조작하는 핵심 실행 루프(Event Loop)가 싱글 스레드**로 동작합니다. 디스크에 `AOF`를 `fsync`하거나 `UNLINK`로 대용량 키 메모리를 비동기 해제하는 `BIO` 백그라운드 스레드 3종이 기본으로 존재하며, `RDB`/`AOF Rewrite` 시에는 `fork()`로 자식 프로세스를 띄웁니다. 또한 Redis 6.0부터는 소켓 `read`/`write`와 RESP 파싱 부하를 분산하기 위해 `io-threads` 옵션을 통해 멀티스레드 I/O를 지원합니다.",
        followUp: "`io-threads`를 켜면 동시성 문제(Race Condition)가 생기지 않나요? 왜 안전한가요?",
      },
      {
        id: "rd01-q2",
        question: "싱글 스레드인데도 수만 명의 동시 접속자 요청을 어떻게 막힘없이 처리할 수 있나요?",
        intent: "I/O 멀티플렉싱(`epoll`/`kqueue`)과 Non-blocking 소켓의 결합 원리를 설명할 수 있는지 봅니다.",
        modelAnswer:
          "커널 수준의 **I/O 멀티플렉싱(`epoll`, `kqueue`)**과 **Non-blocking 소켓** 덕분입니다. 블로킹 I/O처럼 특정 클라이언트의 패킷이 도착할 때까지 스레드가 기다리지 않고, 커널에 수만 개 소켓을 등록한 뒤 `epoll_wait`로 **읽거나 쓸 준비가 완료된 소켓 FD만** 통지받습니다. 메인 스레드는 준비된 소켓의 버퍼만 즉시 메모리로 읽어 `O(1)`/`O(log N)` 인메모리 연산을 마치고 다음 이벤트로 넘어가기 때문에 연결 수가 많아도 대기 지연이 전파되지 않습니다.",
        followUp: "그럼에도 불구하고 Redis 싱글 스레드가 갑자기 수 초간 멈추는(Latency Spike) 대표적인 원인은 무엇인가요?",
      },
      {
        id: "rd01-q3",
        question: "면접에서 '멀티스레드 Memcached 대비 싱글 스레드 Redis의 장단점'을 묻는다면 어떻게 답하시겠습니까?",
        intent: "Lock 경합 회피와 코어 확장성 사이의 아키텍처 트레이드오프를 파악하는지 확인합니다.",
        modelAnswer:
          "Redis는 명령 실행이 싱글 스레드이므로 Hash, Sorted Set, List 같은 **복잡한 자료구조를 구현할 때 세밀한 Mutex/Spinlock을 걸 필요가 없어** 코드가 단순하고 Lock 경합·컨텍스트 스위칭 비용이 0입니다. 반면 단일 코어 연산 한계에 부딪히면 단일 인스턴스 Scale-up 효과가 적고, `KEYS *`나 거대 키 `DEL` 같은 $O(N)$ 명령 하나가 전체 클라이언트를 블로킹합니다. Memcached는 단순 K-V 캐시에 멀티스레드 슬랩 락으로 멀티코어를 곧바로 활용하기 유리하고, Redis는 풍부한 자료구조와 원자적 연산을 얻는 대신 샤딩(Cluster)이나 다중 인스턴스로 멀티코어를 활용합니다.",
        followUp: "한 대의 16코어 장비에서 Redis를 최대한 활용하려면 어떤 구성을 택하나요?",
      },
    ],
    examTraps: [
      {
        trap: "\"Redis 6.0부터 완전한 멀티스레드가 되어 이제 `KEYS *`를 써도 다른 요청이 안 막힌다\"고 오해함",
        reason: "`io-threads` 도입 소식을 명령 실행까지 병렬화된 것으로 잘못 기억하기 쉽습니다.",
        fix: "`io-threads`는 소켓 읽기/쓰기·파싱만 병렬화하며, **실제 명령 실행은 여전히 싱글 스레드**입니다. `O(N)` 명령 블로킹 위험은 동일합니다.",
      },
      {
        trap: "Redis `SLOWLOG`에 네트워크 지연 시간까지 포함된다고 착각함",
        reason: "클라이언트 타임아웃 500ms가 떴는데 Slow Log가 비어 있으면 원인을 못 찾습니다.",
        fix: "`SLOWLOG`는 메인 스레드가 **순수하게 명령을 실행한 CPU 시간**만 측정합니다. 클라이언트 지연이 크고 Slow Log가 비었다면 네트워크, 파이프라이닝, 커넥션 풀, 혹은 `fork()`/Swap 지연을 의심해야 합니다.",
      },
    ],
    studyChecklist: [
      "`aeEventLoop`가 `epoll`/`kqueue`를 통해 준비된 소켓 이벤트를 처리하는 4단계를 설명할 수 있다.",
      "싱글 스레드 명령 실행의 장점(Lock-free, 컨텍스트 스위칭 제거)과 약점($O(N)$ 블로킹, 단일 코어 한계)을 대비해 설명할 수 있다.",
      "`BIO` 스레드(`UNLINK`, `AOF fsync`)와 `io-threads`의 역할 차이를 구분할 수 있다.",
      "`SLOWLOG` 측정 범위와 실제 클라이언트 지연의 괴리를 진단할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Latency Problems — Single-threaded Nature & Forking",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/",
      },
      {
        label: "Redis FAQ — Why is Redis single-threaded and how does it scale?",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/benchmarks/",
      },
      {
        label: "Redis Configuration — Threaded I/O (io-threads)",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/config/",
      },
    ],
  },
  {
    slug: "redis-object-internal-encoding-memory",
    stageId: "stage1-architecture",
    title: "`redisObject`, 내부 인코딩(`int`/`embstr`/`listpack`/`skiplist`)과 메모리 단편화",
    subtitle:
      "16바이트 `redisObject` 헤더, 문자열 `SDS`·`embstr` 최적화, `ziplist`를 대체한 `listpack`, 그리고 `jemalloc` 단편화 진단",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    summaryPoints: [
      {
        label: "`redisObject` 계층",
        text: "Redis의 모든 값은 논리적 타입(`string`, `hash` 등) 외에 **실제 메모리 표현 방식(`encoding`)**을 갖는 `redisObject`(16B)로 추상화되어 데이터 크기에 따라 최적 구조로 전환됩니다.",
      },
      {
        label: "소형 데이터 압축",
        text: "44바이트 이하 문자열은 `redisObject`와 `SDS`를 한 번에 할당하는 `embstr`을 쓰고, 소형 Hash/List/ZSet은 포인터 오버헤드 없는 연속 메모리 `listpack`으로 저장합니다.",
      },
      {
        label: "`jemalloc` 단편화",
        text: "키 생성·삭제·크기 변경이 반복되면 OS 실제 점유(`used_memory_rss`)가 Redis 사용량(`used_memory`)을 크게 웃돌 수 있으며, `mem_fragmentation_ratio`와 `activedefrag`로 관리합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "redis-object-and-sds",
        term: "`redisObject`와 `SDS` (`int` · `embstr` · `raw`)",
        englishTerm: "redisObject Header · Simple Dynamic String (SDS)",
        oneLineDef:
          "Redis는 C 문자열 대신 길이·여유 공간을 헤더에 저장하는 `SDS`를 쓰고, 16바이트 `redisObject`의 `encoding` 필드로 정수(`int`), 연속 할당(`embstr`), 분리 할당(`raw`)을 전환합니다.",
        whyItExists:
          "C의 null-terminated 문자열은 길이 조회가 $O(N)$이고 바이너리 안전(Binary-safe)하지 않으며, 작은 문자열마다 `malloc`을 두 번 호출하면 메타데이터와 캐시 미스가 급증합니다.",
        howItWorks: [
          "**`redisObject` 16바이트 구성**: `type`(4bit) + `encoding`(4bit) + `lru`(24bit, LRU/LFU 정보) + `refcount`(4B) + `*ptr`(8B)로 이루어집니다.",
          "**`int` 인코딩**: 64비트 부호 있는 정수 범위의 숫자 문자열은 별도 `SDS`를 할당하지 않고 `*ptr` 포인터 자리(8B)에 정수 값을 직접 박아 넣습니다(0~9999는 `shared.integers` 객체 재사용).",
          "**`embstr` (Embedded String, ≤ 44B)**: `redisObject`(16B) + `sdshdr8`(3B) + 문자열(≤44B) + `\\0`(1B) = **64바이트 이하**로 `jemalloc` 단일 블록(캐시 라인 1개)에 연속 할당합니다. 단, 읽기 전용이라 `APPEND` 수정 시 `raw`로 승격됩니다.",
          "**`raw` 인코딩 (> 44B)**: `redisObject`와 `SDS` 버퍼를 각각 `malloc`으로 분리 할당하며, `SDS`는 `len`과 `alloc`을 저장해 $O(1)$ 길이 조회와 공간 사전 할당(Preallocation)을 수행합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "OBJECT ENCODING <key>",
            role: "특정 키가 현재 내부적으로 어떤 인코딩(`int`, `embstr`, `raw`, `listpack`, `hashtable`, `skiplist`)을 쓰는지 확인합니다.",
            example: "OBJECT ENCODING user:1001",
          },
          {
            name: "embstr 임계치 (44 Bytes)",
            role: "16B(`redisObject`) + 3B(`sdshdr8`) + 44B + 1B(`\\0`) = 64B(jemalloc 크기 클래스 및 CPU 캐시 라인)에 맞추기 위한 경계입니다.",
            example: "44B 이하 -> embstr / 45B 이상 -> raw",
          },
          {
            name: "SDS (Simple Dynamic String)",
            role: "`len` 필드로 $O(1)$ `STRLEN`, 바이너리(`\\0` 포함) 저장, 여유 버퍼(`alloc - len`)를 통한 재할당 감소를 제공합니다.",
            example: "sdshdr5 / sdshdr8 / sdshdr16 / sdshdr32 / sdshdr64",
          },
        ],
        mentalModel:
          "`int`는 **명함 뒷면에 숫자를 바로 적는 것**, `embstr`은 **봉투와 편지지를 한 장으로 붙여 인쇄하는 것**, `raw`는 **큰 소포라 봉투(포인터)와 상자(SDS)를 따로 보내는 것**입니다.",
      },
      {
        id: "listpack-and-encoding-promotion",
        term: "`listpack`과 컬렉션 인코딩 자동 승격",
        englishTerm: "listpack (Replacing ziplist) · Compact Encoding Promotion",
        oneLineDef:
          "작은 Hash·List·ZSet은 포인터가 없는 연속 바이트 배열 `listpack`에 압축 저장해 메모리를 5~10배 아끼고, 요소 개수나 크기 임계치를 넘기면 `hashtable`·`skiplist`로 단방향 승격합니다.",
        whyItExists:
          "`hashtable`이나 `skiplist`는 각 엔트리마다 `dictEntry`(24B+)나 다중 레벨 포인터를 할당하므로, 원소가 적은 키가 수백만 개일 때 실제 데이터보다 포인터가 메모리를 더 많이 차지합니다.",
        howItWorks: [
          "**`ziplist`의 한계와 `listpack` 대체**: 기존 `ziplist`는 이전 엔트리 길이를 저장해 앞 원소 크기가 커지면 뒤 원소들이 연쇄 재할당되는 **Cascade Update** 문제가 있었습니다. Redis 7.0에서 이를 완전히 제거한 `listpack`으로 대체되었습니다.",
          "**`listpack` 구조**: 각 엔트리가 자신의 길이만 앞뒤에 인코딩하므로 앞 원소를 수정해도 뒤 원소의 메타데이터가 변하지 않으며 CPU 캐시 적중률이 높습니다.",
          "**단방향 승격 (Promotion)**: `hash-max-listpack-entries`(기본 512) 또는 `hash-max-listpack-value`(기본 64B)를 하나라도 초과하면 즉시 `hashtable`로 변환됩니다. 이후 원소를 삭제해도 다시 `listpack`으로 돌아가지 않습니다.",
        ],
        comparison: {
          title: "자료구조별 내부 인코딩 및 승격 조건 (Redis 7.x 기준)",
          headers: ["논리 타입", "소형 압축 인코딩", "대형/일반 인코딩 (승격 임계 설정)"],
          rows: [
            [
              "`Hash`",
              "`listpack` (연속 배열, $O(N)$ 순회)",
              "`hashtable` (`hash-max-listpack-entries 512`, `value 64`)",
            ],
            [
              "`List`",
              "`listpack` (단일 노드 `quicklist`)",
              "`quicklist` (`listpack` 노드들의 이중 연결 리스트, `list-max-listpack-size -2`)",
            ],
            [
              "`Set`",
              "`intset` (정렬된 정수 배열) / `listpack` (7.2+)",
              "`hashtable` (`set-max-intset-entries 512`, `set-max-listpack-entries 128`)",
            ],
            [
              "`Sorted Set`",
              "`listpack` (member/score 교차 저장)",
              "`skiplist` + `hashtable` (`zset-max-listpack-entries 128`, `value 64`)",
            ],
          ],
        },
        mentalModel:
          "작은 가게(`listpack`)에서는 물건을 선반 하나에 다닥다닥 붙여두어 임대료(메모리)를 아끼고, 손님과 품목이 일정 수를 넘으면 색인 카드와 복도(포인터)를 갖춘 **대형 물류창고(`hashtable`/`skiplist`)**로 확장 이사합니다.",
      },
      {
        id: "jemalloc-memory-fragmentation",
        term: "`jemalloc` 할당자와 메모리 단편화 진단",
        englishTerm: "jemalloc · mem_fragmentation_ratio · activedefrag",
        oneLineDef:
          "Redis는 고정 크기 버킷(Slab) 단위로 메모리를 할당하는 `jemalloc`을 사용하며, 키 삭제/수정 패턴에 의해 OS 점유 메모리(`rss`)와 실제 데이터(`used_memory`) 간 괴리가 발생합니다.",
        whyItExists:
          "메모리를 많이 지웠는데도 OS 모니터링상 Redis RSS가 줄지 않거나, 반대로 Swap이 발생해 레이턴시가 치솟는 장애를 진단하려면 할당자 동작을 알아야 합니다.",
        howItWorks: [
          "**`mem_fragmentation_ratio = used_memory_rss / used_memory`**: 이상적 범위는 `1.0 ~ 1.5`입니다. `used_memory`는 Redis가 논리적으로 쓰는 메모리, `rss`는 OS가 프로세스에 매핑한 물리 페이지(4KB/2MB)입니다.",
          "**1.5 초과 (외부 단편화)**: 큰 키들을 대량 삭제하거나 크기가 자주 바뀌면 페이지 내 일부 조각만 남아 OS에 페이지를 반납하지 못해 RSS가 높게 유지됩니다.",
          "**1.0 미만 (Swap 위험)**: 물리 RAM 부족으로 Redis 메모리가 디스크 **Swap 영역으로 밀려났음**을 뜻합니다. 즉시 레이턴시가 수십~수백 ms로 급락하는 치명적 신호입니다.",
          "**`activedefrag yes`**: `jemalloc`의 힌트를 받아 백그라운드 사이클에서 단편화된 페이지의 데이터를 새 페이지로 복사·병합해 빈 페이지를 OS에 반환합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "MEMORY USAGE <key>",
            role: "해당 키가 `redisObject`와 내부 인코딩·할당 오버헤드를 포함해 실제 소비하는 바이트 수를 반환합니다.",
            example: "MEMORY USAGE session:123 SAMPLES 5",
          },
          {
            name: "mem_fragmentation_ratio",
            role: "`1.0 ~ 1.3` 정상 / `> 1.5` 단편화 심각(재시작 또는 `activedefrag` 검토) / `< 1.0` OS Swap 발생 즉시 점검.",
            example: "INFO memory -> mem_fragmentation_ratio:1.82",
          },
          {
            name: "activedefrag",
            role: "메인 루프 CPU 임계치를 지키며 점진적으로 메모리 조각 모음을 수행합니다(`jemalloc` 사용 시 동작).",
            example: "CONFIG SET activedefrag yes",
          },
        ],
        mentalModel:
          "주차장(`rss`)에 차량(`used_memory`)을 대다가 중간중간 차가 빠지면 빈칸은 많은데 대형 버스(큰 객체)가 못 들어가고 구획을 반납 못 하는 상태가 **단편화(>1.5)**이고, 주차장이 꽉 차서 옆 공터(디스크 Swap)로 차를 뺀 상태가 **<1.0**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "타입 · 인코딩 결정",
        detail: "명령 수신 시 값의 크기·형식(정수 여부, 44B 이하, 원소 수)을 검사해 최소 메모리 인코딩(`int`/`embstr`/`listpack`)을 배정합니다.",
        tag: "Allocation",
      },
      {
        step: "STEP 02",
        title: "jemalloc 슬랩 할당",
        detail: "`jemalloc`이 요청 크기에 맞는 고정 클래스 블록(예: 64B, 128B)을 페이지에서 잘라 포인터를 반환합니다.",
        tag: "Allocator",
      },
      {
        step: "STEP 03",
        title: "임계치 초과 시 승격",
        detail: "`APPEND` 또는 원소 추가가 설정된 `max-listpack-*` 임계치를 넘기면 `raw`/`hashtable`/`skiplist`로 일회성 변환합니다.",
        tag: "Promotion",
      },
      {
        step: "STEP 04",
        title: "단편화 감시 · 회수",
        detail: "TTL 만료·삭제 후 `mem_fragmentation_ratio`를 모니터링하며 필요 시 `activedefrag`로 빈 페이지를 OS에 반환합니다.",
        tag: "Defrag",
      },
    ],
    architectureMermaid: `flowchart TD
  CMD["SET / HSET 명령"] --> CHK{"크기 · 타입 검사"}
  CHK -->|"64-bit 정수"| INT["int 인코딩<br/>ptr에 값 직접 저장"]
  CHK -->|"문자열 <= 44B"| EMB["embstr 인코딩<br/>64B 단일 연속 할당"]:::accent
  CHK -->|"문자열 > 44B"| RAW["raw 인코딩<br/>redisObject + SDS 분리"]
  CHK -->|"소형 Hash/ZSet"| LP["listpack 인코딩<br/>포인터 없는 연속 배열"]:::accent
  LP -->|"entries/value 임계 초과"| HT["hashtable / skiplist<br/>단방향 승격"]:::warn
  EMB & RAW & HT --> JM["jemalloc 할당 · 해제<br/>mem_fragmentation_ratio 감시"]`,
    diagramCaption:
      "Redis는 데이터 크기에 따라 int·embstr·listpack 같은 압축 인코딩을 우선 선택하고, 임계치를 초과하면 hashtable·skiplist로 단방향 승격하며 모든 블록은 jemalloc이 관리합니다.",
    decisionMatrix: [
      {
        scenario: "수천만 개의 짧은 JSON/메타데이터(필드 5개 이내, 값 30B 내외)를 String 키 여러 개로 저장했더니 메모리가 과다하다.",
        choice: "소형 `Hash` 묶음(예: 100개 ID 버킷)으로 `listpack` 인코딩 유도",
        why: "키마다 16B `redisObject` + `dictEntry`(24B+) + 키 문자열 오버헤드가 발생하지만, `Hash` 1개에 `listpack`으로 묶으면 메타데이터가 수십 배 줄어듭니다.",
        pitfall: "한 Hash에 수만 개 필드를 몰아넣으면 `hash-max-listpack-entries`(512)를 넘어 `hashtable`로 승격되어 절감 효과가 사라집니다.",
      },
      {
        scenario: "`INFO memory`에서 `used_memory`는 4GB인데 `used_memory_rss`가 9GB(`ratio: 2.25`)로 OOM 위험이 있다.",
        choice: "`activedefrag yes` 활성화 또는 Replica Failover 후 순차 재시작",
        why: "가변 크기 키의 빈번한 덮어쓰기·삭제로 `jemalloc` 페이지 내부가 구멍 뚫려 OS에 반납되지 못한 상태입니다.",
        pitfall: "`FLUSHDB`를 제외한 일반 키 `DEL`/`EXPIRE`만 반복해서는 이미 흩어진 페이지의 외부 단편화가 즉시 해소되지 않을 수 있습니다.",
      },
      {
        scenario: "모니터링에서 `mem_fragmentation_ratio`가 `0.78`로 떨어졌고 P99 지연이 200ms를 넘는다.",
        choice: "즉시 OS Swap 비활성화(`vm.swappiness=0` / `swapoff`) 및 메모리 증설·Eviction 점검",
        why: "비율이 1.0 미만이라는 것은 OS가 Redis 메모리를 디스크 Swap으로 내렸다는 뜻이며 인메모리 DB에 치명적입니다.",
        pitfall: "\"단편화가 1.0 미만이라 메모리를 아주 효율적으로 쓰고 있다\"고 해석하면 대형 장애로 이어집니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd02-q1",
        question: "Redis String의 `embstr` 인코딩 기준이 왜 하필 44바이트인가요? `raw`와 어떤 차이가 있나요?",
        intent: "`redisObject`·`SDS` 헤더 크기와 CPU 캐시 라인 / `jemalloc` 할당 단위를 이해하는지 확인합니다.",
        modelAnswer:
          "`redisObject` 헤더가 **16바이트**, 44바이트 이하 문자열에 쓰이는 `sdshdr8` 헤더(`len`, `alloc`, `flags`)가 **3바이트**, 끝의 널 문자(`\\0`)가 **1바이트**입니다. 이를 합치면 `16 + 3 + 44 + 1 = 64바이트`가 됩니다. `jemalloc`의 핵심 크기 클래스이자 현대 CPU의 L1 캐시 라인 크기인 **64바이트 한 번의 `malloc`에 객체와 문자열을 나란히 넣기 위해** 44바이트를 경계로 둡니다. 반면 `raw`는 `redisObject`와 `SDS`를 두 번 따로 할당해 포인터 역참조와 캐시 미스가 늘어납니다.",
        followUp: "`embstr`로 저장된 키에 `APPEND` 명령을 실행하면 내부적으로 어떤 일이 일어나나요?",
      },
      {
        id: "rd02-q2",
        question: "`ziplist`가 Redis 7.0에서 `listpack`으로 완전히 대체된 기술적 이유는 무엇인가요?",
        intent: "연쇄 갱신(Cascade Update) 문제와 최신 Redis 내부 자료구조 변화를 아는지 평가합니다.",
        modelAnswer:
          "`ziplist`는 역방향 순회를 지원하려고 각 엔트리 헤더에 **바로 앞 엔트리의 길이(`prevlen`)**를 저장했습니다. `prevlen`은 254B 미만이면 1바이트, 이상이면 5바이트를 쓰는데, 앞 원소가 커져 254B를 넘으면 다음 원소의 `prevlen`이 1B→5B로 늘어나고, 그로 인해 그 다음 원소까지 연쇄적으로 재할당되는 최악 $O(N^2)$ **Cascade Update** 위험이 있었습니다. `listpack`은 각 엔트리가 **자기 자신의 길이만** 앞뒤에 기록해 역방향 순회는 유지하면서도 연쇄 갱신 문제를 원천 제거했습니다.",
        followUp: "`listpack`에서 `hashtable`로 한 번 승격된 Hash 키의 필드를 지워 512개 미만으로 줄이면 다시 `listpack`으로 돌아가나요?",
      },
      {
        id: "rd02-q3",
        question: "`INFO memory`에서 `mem_fragmentation_ratio`가 `2.1`일 때와 `0.8`일 때 각각 어떻게 해석하고 대응해야 하나요?",
        intent: "운영 환경에서 메모리 지표 기반 트러블슈팅 역량을 검증합니다.",
        modelAnswer:
          "`2.1`(1.5 초과)은 Redis가 실제로 쓰는 메모리보다 OS로부터 점유한 물리 페이지(`rss`)가 두 배 이상 큰 **심각한 메모리 단편화** 상태입니다. 크기가 제각각인 키의 대량 생성·삭제가 원인이며, `activedefrag yes`를 켜거나 무중단 Failover 후 기존 마스터를 재시작해 메모리를 정리합니다. 반대로 `0.8`(1.0 미만)은 실제 데이터 일부가 RAM에 없고 **OS 디스크 Swap으로 밀려난 위기 상황**이므로 즉시 가용 RAM을 확보하고 Redis 서버의 Swap 사용을 차단해야 합니다.",
        followUp: "`MEMORY PURGE` 명령과 `activedefrag`는 어떤 점이 다른가요?",
      },
    ],
    examTraps: [
      {
        trap: "짧은 String 키에 `APPEND`를 호출해도 44B 이하라면 계속 `embstr`을 유지할 거라 생각함",
        reason: "길이 조건(44B)만 보고 수정 불변성을 놓칩니다.",
        fix: "`embstr`은 읽기 전용으로 설계되어, 길이가 44B 이하라도 `APPEND` 등 수정 명령이 들어오면 즉시 `raw` 인코딩으로 변환된 뒤 수정됩니다.",
      },
      {
        trap: "`hash-max-listpack-entries`를 무조건 10,000으로 올리면 메모리를 크게 아낄 수 있다고 믿음",
        reason: "압축 인코딩의 메모리 절감 효과만 보고 시간 복잡도를 간과합니다.",
        fix: "`listpack`은 연속 배열이라 조회·수정이 $O(N)$입니다. 원소가 수천 개 이상이면 CPU 스파이크가 발생하므로 기본값(512) 부근에서 트레이드오프를 맞춰야 합니다.",
      },
    ],
    studyChecklist: [
      "`redisObject`의 16B 구성과 `int`/`embstr`(64B 경계)/`raw` 인코딩 전환 조건을 설명할 수 있다.",
      "`SDS`가 C 문자열 대비 갖는 장점($O(1)$ 길이, Binary-safe, 사전 할당)을 말할 수 있다.",
      "`ziplist`의 Cascade Update 문제와 `listpack`의 해결 원리, 단방향 승격 특성을 이해한다.",
      "`mem_fragmentation_ratio`의 정상 범위(`1.0~1.5`), 단편화(`>1.5`), Swap(`<1.0`) 진단 및 `activedefrag`를 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Memory Optimization — Special Encodings & Hash Bucketing",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/memory-optimization/",
      },
      {
        label: "Redis Internals — OBJECT ENCODING & MEMORY Commands",
        url: "https://redis.io/docs/latest/commands/object-encoding/",
      },
      {
        label: "Redis INFO memory — Fragmentation Metrics",
        url: "https://redis.io/docs/latest/commands/info/",
      },
    ],
  },
  {
    slug: "redis-pipelining-lua-transactions",
    stageId: "stage1-architecture",
    title: "Pipelining, `MULTI/EXEC` 트랜잭션과 Lua Script 원자성 보장",
    subtitle:
      "RTT를 줄이는 Pipelining, RDBMS와 달리 Rollback이 없는 `MULTI/EXEC` + `WATCH`, 그리고 Read-Modify-Write를 원자화하는 Lua Script & Functions",
    updatedAt: "2026-12-28",
    estimatedMinutes: 14,
    summaryPoints: [
      {
        label: "Pipelining (성능)",
        text: "응답을 기다리지 않고 여러 명령을 한 번에 전송해 **네트워크 RTT를 $N$회에서 1회로 압축**합니다. 단, 중간에 다른 클라이언트 명령이 끼어들 수 있어 원자성은 없습니다.",
      },
      {
        label: "`MULTI/EXEC` (격리)",
        text: "명령을 서버 큐에 모았다가 한 번에 순차 실행하지만, **실행 중 런타임 에러가 나도 이전 명령을 Rollback하지 않습니다**. 조건부 갱신에는 `WATCH` 낙관적 락을 조합합니다.",
      },
      {
        label: "Lua Script (원자성)",
        text: "스크립트 전체가 싱글 스레드에서 단일 명령처럼 실행되므로 중간 끼어들기가 원천 불가능하며, 서버 내 **조회 결과에 따라 분기·수정(Read-Modify-Write)**할 수 있습니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "pipelining-rtt-optimization",
        term: "Pipelining과 RTT 병목 제거",
        englishTerm: "Request/Response Batching · Round-Trip Time (RTT)",
        oneLineDef:
          "클라이언트가 개별 명령의 응답을 기다리지 않고 소켓 출력 버퍼에 N개의 명령을 연속 전송한 뒤 응답을 한꺼번에 읽는 네트워크 최적화 기법입니다.",
        whyItExists:
          "Redis 명령 실행 시간은 10µs인데 애플리케이션과 Redis 간 네트워크 왕복(RTT)이 0.5ms라면, 1,000개 명령을 순차 호출할 때 500ms가 네트워크 대기 시간으로 버려집니다.",
        howItWorks: [
          "**클라이언트 버퍼링**: 클라이언트 라이브러리(Lettuce, Jedis, ioredis 등)가 여러 명령을 하나의 TCP 패킷/스트림으로 묶어 write합니다.",
          "**서버 순차 처리 & 응답 큐잉**: Redis 서버는 TCP 스트림에서 명령을 순서대로 꺼내 실행하고, 결과를 서버 측 클라이언트 출력 버퍼(`client-output-buffer`)에 모아둡니다.",
          "**비원자적 인터리빙 허용**: 서버가 배치 사이사이 다른 클라이언트의 요청을 처리할 수 있으므로, 상호 의존성이 없는 대량 읽기/쓰기에 적합합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "배치 크기 권장 (1,000 ~ 10,000)",
            role: "한 파이프라인에 수십만 개를 담으면 서버의 응답 출력 버퍼 메모리가 폭증해 OOM이나 연결 강제 종료(`client-output-buffer-limit`)가 발생합니다.",
            example: "1,000~5,000 commands per pipeline batch",
          },
          {
            name: "MGET / MSET vs Pipeline",
            role: "단순 String 다건 조회/저장은 `MGET`/`MSET`이 프로토콜 오버헤드도 없고 원자적이지만, 서로 다른 자료구조(`HSET`+`EXPIRE`+`ZADD`) 혼합은 Pipeline이 필요합니다.",
            example: "Pipeline: HSET + EXPIRE + ZADD 묶음 전송",
          },
        ],
        mentalModel:
          "편지를 한 통 보내고 답장 온 뒤에 다음 편지를 부치는 대신, **질문지 100장을 한 봉투에 담아 보내고 답장 묶음을 한 번에 받는 것**입니다(단, 우체국에서 남의 편지가 중간에 처리될 수는 있음).",
      },
      {
        id: "multi-exec-watch-no-rollback",
        term: "`MULTI`/`EXEC` 트랜잭션과 `WATCH` 낙관적 락",
        englishTerm: "Queued Execution · No Rollback · Optimistic Locking (CAS)",
        oneLineDef:
          "`MULTI` 이후 명령들을 서버 트랜잭션 큐에 적재(`QUEUED`)했다가 `EXEC` 시 다른 클라이언트 간섭 없이 연속 실행하며, `WATCH`로 감시 키 변경 시 트랜잭션을 중단합니다.",
        whyItExists:
          "여러 명령을 묶어 중간 상태를 다른 클라이언트가 보지 못하게(Isolation) 실행해야 할 때 사용합니다. RDBMS의 Undo 로그 기반 롤백 대신 성능을 택했습니다.",
        howItWorks: [
          "**컴파일(큐잉) 에러 vs 런타임 에러**: `MULTI` 상태에서 문법 오류·존재하지 않는 명령이 들어오면 `EXEC` 시 전체 트랜잭션이 거절됩니다. 반면 String 키에 `LPUSH`를 하는 **런타임 타입 오류는 해당 명령만 실패하고 나머지 명령은 정상 커밋**됩니다(Rollback 없음).",
          "**`WATCH` 낙관적 락 (CAS)**: `MULTI` 전에 `WATCH key`를 걸고 값을 읽은 뒤, `EXEC` 호출 전까지 다른 클라이언트가 `key`를 수정/만료시키면 `EXEC`가 `nil`을 반환하며 트랜잭션을 취소합니다.",
          "**Read 결과 분기 불가**: `MULTI` 안의 `GET`은 실행 시점이 아니라 `EXEC` 때 한꺼번에 반환되므로, 이전 명령 결과를 보고 다음 명령을 조건 분기할 수 없습니다.",
        ],
        comparison: {
          title: "Pipelining · MULTI/EXEC · Lua Script 핵심 비교",
          headers: ["메커니즘", "원자성 · 조건 분기 · RTT", "Cluster 제약 및 권장 용도"],
          rows: [
            [
              "**Pipelining**",
              "원자성 없음(끼어들기 가능), 조건 분기 불가, 1 RTT",
              "클라이언트 슬롯별 분산 가능 · **독립 다건 읽기/쓰기 최적화**",
            ],
            [
              "**`MULTI`/`EXEC` (+`WATCH`)**",
              "격리 실행(Rollback 없음), 서버 분기 불가, 1~2+ RTT",
              "모든 키 동일 슬롯 필요 · **경합 낮은 CAS 갱신**",
            ],
            [
              "**Lua Script / Functions**",
              "완전한 단일 원자 실행, 서버 내 Read-Modify-Write, 1 RTT",
              "모든 키 동일 슬롯(`KEYS[]`) 필요 · **재고 차감/락 해제 정석**",
            ],
          ],
        },
        mentalModel:
          "`MULTI/EXEC`는 **주문서를 메모장에 다 적은 뒤 주방에 넘겨 한 번에 요리하게 하는 것**입니다. 중간에 재료 하나가 상했어도(런타임 에러) 이미 만든 요리를 물리지(Rollback) 않습니다.",
      },
      {
        id: "lua-script-and-functions",
        term: "Lua Script(`EVAL`/`EVALSHA`)와 Redis Functions",
        englishTerm: "Atomic Scripting · Script Cache · Redis 7.0 Functions",
        oneLineDef:
          "Embedded Lua VM이 Redis 메인 스레드 안에서 스크립트를 실행하므로, 조회·조건 비교·수정을 **경합 없는 단일 원자 연산**으로 완결합니다.",
        whyItExists:
          "분산 락 해제(`GET` 후 내 토큰일 때만 `DEL`)나 재고 차감처럼 **값을 읽어 조건을 확인한 뒤 써야 하는 로직**은 `WATCH`로는 충돌 재시도가 잦아지고, 일반 명령으로는 Race Condition이 발생합니다.",
        howItWorks: [
          "**`KEYS[]`와 `ARGV[]` 분리**: Redis Cluster 라우팅과 복제 호환을 위해 스크립트 내 접근하는 모든 키는 반드시 `KEYS` 배열로 전달하고 인자는 `ARGV`로 넘겨야 합니다.",
          "**`EVALSHA` 캐싱**: 최초 `SCRIPT LOAD` 또는 `EVAL` 이후 SHA1 해시로 스크립트가 캐시되므로, 이후에는 짧은 해시값만 보내 네트워크 대역폭을 절약합니다.",
          "**Redis Functions (7.0+)**: 기존 `EVAL`의 스크립트 휘발성(재시작/Flush 시 사라짐)과 버전 관리 한계를 보완해, 함수 라이브러리 단위로 RDB/AOF·Replica에 영구 복제되는 `FUNCTION LOAD`/`FCALL`을 제공합니다.",
          "**블로킹 경고 (`lua-time-limit`)**: 스크립트가 기본 5초(`5000ms`)를 넘기면 다른 요청이 전부 멈추므로 루프나 무거운 연산을 피해야 합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "EVALSHA <sha1> <numkeys> ...",
            role: "이미 서버에 로드된 스크립트를 SHA1 해시로 호출합니다. `NOSCRIPT` 에러 시 `EVAL`로 폴백하는 패턴이 표준입니다.",
            example: "EVALSHA a42059b3... 1 lock:order my-uuid",
          },
          {
            name: "lua-time-limit",
            role: "스크립트 최대 실행 경고 임계값(기본 5000ms). 초과 시 쓰기 없는 스크립트는 `SCRIPT KILL`, 쓰기가 발생했다면 `SHUTDOWN NOSAVE`만 가능합니다.",
            example: "lua-time-limit 5000",
          },
          {
            name: "FCALL / FUNCTION LOAD",
            role: "Redis 7.0+ Functions 호출 명령입니다. 네임스페이스 기반 영속 스크립트로 배포·복제 일관성을 보장합니다.",
            example: "FCALL deduct_stock 1 item:100 2",
          },
        ],
        mentalModel:
          "Lua Script는 **원격 서버에 '조회→판단→수정' 매뉴얼을 통째로 심어두고 1인 셰프에게 실행시키는 것**이라, 외부 손님이 중간에 값을 바꿔칠 틈이 전혀 없습니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "패턴 선택 · 직렬화",
        detail: "독립 다건 I/O는 Pipelining, 조건부 원자 로직은 `EVALSHA`(Lua) 또는 `WATCH`+`MULTI/EXEC`로 요청을 구성합니다.",
        tag: "Client",
      },
      {
        step: "STEP 02",
        title: "단일 왕복 전송",
        detail: "명령 배치나 스크립트 SHA1+인자(`KEYS`, `ARGV`)를 최소 TCP RTT로 Redis 메인 루프에 전달합니다.",
        tag: "Network",
      },
      {
        step: "STEP 03",
        title: "메인 스레드 연속/원자 실행",
        detail: "`MULTI/EXEC`는 큐를 연속 실행하고, Lua는 `redis.call()`을 통해 중간 끼어들기 없이 분기·갱신을 완료합니다.",
        tag: "Atomicity",
      },
      {
        step: "STEP 04",
        title: "결과 반환 · 복제 전파",
        detail: "실행 결과를 클라이언트에 반환하고, 쓰기 명령은 `AOF` 및 Replica로 일관성 있게 전파합니다(Redis 7+ effect replication).",
        tag: "Replication",
      },
    ],
    architectureMermaid: `flowchart LR
  subgraph PIPE["Pipelining (비원자 배치)"]
    P1["CMD 1, 2, 3 일괄 전송"] --> P2["서버 순차 실행<br/>(타 요청 끼어들기 가능)"]
  end
  subgraph TX["MULTI / EXEC + WATCH"]
    T1["WATCH key & GET"] --> T2["MULTI 큐잉 -> EXEC"]
    T2 -->|"key 변경됨"| T3["nil 반환 (낙관적 실패)"]:::warn
    T2 -->|"미변경"| T4["일괄 실행 (Rollback 없음)"]
  end
  subgraph LUA["Lua Script (EVALSHA)"]
    L1["KEYS / ARGV 전달"] --> L2["단일 스레드 원자 실행<br/>Read + 조건 분기 + Write"]:::accent
  end`,
    diagramCaption:
      "Pipelining은 RTT 절감, MULTI/EXEC는 명령 묶음 격리 실행(Rollback 미지원), Lua Script는 서버 내 조건부 분기를 포함한 완전한 원자적 실행을 제공합니다.",
    decisionMatrix: [
      {
        scenario: "회원 1,000명의 프로필 Hash를 한꺼번에 갱신하거나 서로 다른 키 수백 개를 빠르게 읽고 싶다.",
        choice: "Pipelining (1,000건 내외 청크 분할)",
        why: "상호 의존성이나 원자적 롤백이 필요 없는 대량 작업에서는 RTT를 1회로 줄이는 Pipelining이 가장 높은 처리량을 냅니다.",
        pitfall: "Lua Script 안에 1,000번 루프를 돌리면 동일 효과를 내더라도 스크립트 작성·유지보수 복잡도와 Cluster 슬롯 제약이 생깁니다.",
      },
      {
        scenario: "선착순 쿠폰 잔여 수량을 확인하고 1개 이상일 때만 차감하며 중복 발급 Set에도 추가해야 한다.",
        choice: "Lua Script (`EVALSHA`) 또는 Redis Functions",
        why: "재고 조회→조건 검사→차감→Set 기록까지 서버 내부에서 단일 원자 단위로 실행되어 오버셀링과 `WATCH` 재시도 폭주를 막습니다.",
        pitfall: "`MULTI/EXEC`만 쓰면 잔여 수량을 읽고 `if` 분기하는 로직을 서버 트랜잭션 안에 넣을 수 없어 Race Condition이 납니다.",
      },
      {
        scenario: "드물게 충돌하는 계좌/포인트 값을 읽어 애플리케이션 계산 후 조건부로 덮어쓰고 싶다.",
        choice: "`WATCH` + `MULTI/EXEC` 낙관적 락 (+ 재시도 상한)",
        why: "경합이 적은 환경에서는 별도 스크립트 배포 없이 표준 명령만으로 CAS(Compare-And-Set) 안전성을 확보할 수 있습니다.",
        pitfall: "핫 키(경합 극심)에 `WATCH`를 쓰면 대다수 요청이 `EXEC nil`로 실패해 무한 재시도 폭주가 발생합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd03-q1",
        question: "Redis의 `MULTI/EXEC` 트랜잭션은 왜 RDBMS처럼 롤백(Rollback)을 지원하지 않나요?",
        intent: "Redis의 설계 철학(단순성·성능)과 트랜잭션 실패 유형 구분을 이해하고 있는지 봅니다.",
        modelAnswer:
          "Redis는 런타임 에러(예: 문자열 키에 `INCR` 실행)가 **프로그래머의 버그**에서 비롯되므로, 성능과 내부 구현을 복잡하게 만드는 Undo 로그 기반 롤백을 넣지 않는다고 공식 문서에서 명시합니다. 실제로 `MULTI` 큐잉 시점의 문법 오류나 인자 개수 오류는 `EXEC` 때 전체가 취소되지만, `EXEC` 실행 중 발생한 타입 불일치 에러는 해당 명령만 에러를 반환하고 **이전·이후의 정상 명령은 모두 적용**됩니다. 따라서 원자적 조건 검증이 필요하면 `WATCH`나 Lua Script를 써야 합니다.",
        followUp: "그렇다면 `MULTI/EXEC`는 언제 쓰고, 왜 Pipelining과 함께 조합하나요?",
      },
      {
        id: "rd03-q2",
        question: "Pipelining, `MULTI/EXEC`, Lua Script의 차이를 원자성과 RTT 관점에서 설명해 주세요.",
        intent: "세 메커니즘의 네트워크 비용과 동시성 보장 수준을 정확히 구별하는지 확인합니다.",
        modelAnswer:
          "**Pipelining**은 여러 명령을 한 번에 보내 **RTT만 1회로 줄이는 최적화**일 뿐, 서버가 다른 클라이언트 명령을 중간에 실행할 수 있어 원자성이 없습니다. **`MULTI/EXEC`**는 `EXEC` 시점에 큐의 명령을 다른 요청 개입 없이 연속 실행(격리성)하지만, 명령 실행 중 읽은 값으로 조건 분기를 할 수 없고 롤백도 없습니다. **Lua Script**는 1 RTT로 동작하면서 서버 내에서 `redis.call`로 값을 읽고 조건 분기 후 수정까지 **하나의 거대한 원자적 명령**처럼 실행되므로 Read-Modify-Write에 가장 강력합니다.",
        followUp: "Lua Script를 쓸 때 Redis Cluster 환경에서 반드시 지켜야 하는 규칙은 무엇인가요?",
      },
      {
        id: "rd03-q3",
        question: "Lua Script가 무한 루프에 빠지거나 너무 오래 돌면 Redis는 어떻게 되며 어떻게 복구하나요?",
        intent: "운영 중 Lua Script 블로킹 장애 대응 능력을 평가합니다.",
        modelAnswer:
          "Lua Script 역시 메인 스레드에서 실행되므로 스크립트가 끝나기 전까지 다른 모든 클라이언트 요청이 대기합니다. `lua-time-limit`(기본 5초)을 초과하면 Redis는 다른 요청에 `BUSY` 에러를 반환하기 시작합니다. 이때 스크립트가 아직 쓰기(`SET`, `DEL` 등)를 수행하지 않았다면 `SCRIPT KILL`로 안전하게 중단할 수 있지만, **이미 데이터 변경 명령을 실행한 뒤라면 데이터 일관성 훼손을 막기 위해 `SCRIPT KILL`이 거부**되며 `SHUTDOWN NOSAVE`로 프로세스를 강제 종료해야 합니다.",
        followUp: "Redis 7.0에서 추가된 Redis Functions는 기존 `EVAL`/`EVALSHA`의 어떤 문제를 해결하나요?",
      },
    ],
    examTraps: [
      {
        trap: "`MULTI/EXEC` 블록 안에 넣으면 중간에 하나가 실패해도 전부 원복될 거라 가정함",
        reason: "SQL의 `BEGIN ... COMMIT`과 동일한 ACID 트랜잭션으로 착각하기 쉽습니다.",
        fix: "Redis `MULTI/EXEC`는 런타임 실패 시 부분 커밋됩니다. 조건부 취소나 일관된 검증이 필요하면 반드시 Lua Script나 사전 검증 + `WATCH`를 사용하세요.",
      },
      {
        trap: "Lua Script 내부에 키 이름을 하드코딩(`redis.call('GET', 'mykey')`)해서 배포함",
        reason: "단일 노드에서는 정상 동작하므로 잘못된 패턴인지 모르고 넘어갑니다.",
        fix: "Redis Cluster는 `KEYS[]` 인자를 검사해 모든 키가 동일 슬롯인지 확인하고, 복제/ACL 검증도 `KEYS` 배열을 기준으로 동작합니다. 모든 키는 반드시 `KEYS[1]`, `KEYS[2]`로 전달해야 합니다.",
      },
    ],
    studyChecklist: [
      "Pipelining이 RTT를 줄이는 원리와 적정 배치 크기를 설명할 수 있다.",
      "`MULTI/EXEC`에서 큐잉 에러 vs 실행 시점 에러의 처리 차이(Rollback 없음)를 안다.",
      "`WATCH` 기반 낙관적 락의 동작 흐름과 핫 키 경합 시 한계를 설명할 수 있다.",
      "Lua Script(`KEYS[]`/`ARGV[]`, `EVALSHA`, `SCRIPT KILL` 제약)와 Redis 7.0 Functions의 장점을 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Pipelining — Minimizing Network Round Trips",
        url: "https://redis.io/docs/latest/develop/use/pipelining/",
      },
      {
        label: "Redis Transactions — MULTI, EXEC, DISCARD, WATCH",
        url: "https://redis.io/docs/latest/develop/interact/transactions/",
      },
      {
        label: "Redis Programmability — Lua Scripts & Redis Functions",
        url: "https://redis.io/docs/latest/develop/interact/programmability/",
      },
    ],
  },
];
