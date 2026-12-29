import type { CsSlideDeepDive } from "../cs-study/types";

export const REDIS_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  {
    slug: "slide-02-event-loop-io-multiplexing",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 2,
    imagePath: "/images/redis-slides/slide-02.jpg",
    title: "Redis는 왜 빠른가? 싱글 스레드와 I/O 멀티플렉싱",
    subtitle:
      "다중 클라이언트 소켓을 epoll/kqueue로 비동기 감시하고, 코어 명령어 실행만 단일 스레드 Lock-Free로 직렬화하는 이벤트 루프 아키텍처 해부",
    readingMinutes: 9,
    coreQuestion:
      "멀티코어 시대에 왜 Redis는 코어 명령 실행 엔진을 싱글 스레드로 유지하면서도 초당 수십만 RPS를 낼 수 있을까? 반대로 언제 이 싱글 스레드가 치명적인 병목(Head-of-Line Blocking)으로 뒤집힐까?",
    conceptCards: [
      {
        label: "NETWORK · SOCKET",
        title: "다중 클라이언트 연결 (Non-Blocking Socket)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "수만 개의 클라이언트 TCP 소켓을 `O_NONBLOCK` 모드로 열어 두고 스레드 1:1 할당 없이 FD 테이블로만 관리합니다.",
        backendImpact:
          "스레드 풀 기반 서버처럼 연결마다 1MB 스택을 떼어주지 않아도 되어 메모리 낭비와 C10K 컨텍스트 스위칭 병목을 원천 회피합니다.",
      },
      {
        label: "KERNEL · MULTIPLEXER",
        title: "I/O 멀티플렉서 (epoll / kqueue)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "커널이 읽기/쓰기 준비가 완료된 소켓 FD만 추려 이벤트 큐로 통지해 주는 OS 비동기 이벤트 감시 계층입니다.",
        backendImpact:
          "유휴 연결이 5만 개 열려 있어도 실제로 패킷이 도착한 소켓만 루프에 올라오므로 `select/poll`의 `O(N)` 전체 스캔 비용이 사라집니다.",
      },
      {
        label: "ENGINE · AE LOOP",
        title: "이벤트 큐 & 단일 스레드 디스패처",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "준비된 이벤트를 순서대로 꺼내 파싱·실행·응답 버퍼 기록까지 한 스레드에서 막힘없이 돌리는 Redis `aeMain` 루프입니다.",
        backendImpact:
          "모든 자료구조 연산이 순차 실행되므로 단일 명령 내 Race Condition이 전혀 발생하지 않으며 CPU L1/L2 캐시 적중률이 극대화됩니다.",
      },
      {
        label: "EXECUTION · LOCK-FREE",
        title: "Lock-Free 인메모리 실행",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "스레드 간 락(Mutex/Spinlock) 획득·해제나 스케줄러 선점 없이 RAM의 해시 테이블과 SkipList를 직접 수정합니다.",
        backendImpact:
          "단일 명령은 나노초~마이크로초 단위로 끝나지만, `KEYS *` 같은 `O(N)` 명령 하나가 2초 걸리면 모든 클라이언트가 2초간 멈춥니다.",
      },
    ],
    comparisonTable: {
      title: "전통적 Thread-per-Request 모델 vs Redis Event Loop 모델",
      headers: ["비교 항목", "멀티스레드 블로킹 (예: 전통 Tomcat)", "Redis 싱글 스레드 + I/O 멀티플렉싱"],
      rows: [
        ["연결 1만 개 시 스레드 수", "최대 수천~1만 개 (스택 메모리 수 GB 소모)", "단일 메인 스레드 (+ 선택적 `io-threads`)"],
        ["공유 자료구조 보호", "Mutex / RWLock / CAS 경합 필수", "Lock-Free (순차 실행 자체가 원자성)"],
        ["컨텍스트 스위칭 비용", "트래픽 증가 시 급증 (L1/L2 캐시 오염)", "사실상 0 (코어 1개에 캐시 고정)"],
        ["긴 작업 1건의 파급력", "해당 워커 스레드만 지연 (타 스레드 생존)", "전체 이벤트 루프 정지 (Head-of-Line Blocking)"],
        ["CPU 코어 확장 방식", "단일 프로세스 내 코어 수만큼 병렬화", "포트별 다중 인스턴스 또는 Redis Cluster 샤딩"],
      ],
    },
    kernelDeepDive: {
      title: "커널 내부로 한 걸음 더: `epoll_wait`에서 `aeProcessEvents`까지의 여정",
      lead: "Redis의 `ae.c` 이벤트 루프는 OS마다 가장 빠른 멀티플렉서를 추상화해 커널-유저 공간 전환 횟수를 최소화합니다.",
      points: [
        {
          title: "1. `epoll_ctl` 등록과 `epoll_wait` 일괄 수거",
          detail:
            "새 클라이언트가 `accept()`되면 Redis는 해당 소켓을 논블로킹으로 바꾼 뒤 커널의 `epoll` 인스턴스(`rb_tree` + `rdllist`)에 등록합니다. 매 루프마다 `epoll_wait()` 한 번으로 준비된 FD 이벤트 배열을 통째로 받아오므로, 연결 수가 10만 개로 늘어나도 준비된 소켓이 10개뿐이면 탐색 비용은 `O(10)`입니다.",
        },
        {
          title: "2. 시간 이벤트(`serverCron`)와 파일 이벤트의 공존",
          detail:
            "Redis 이벤트 루프는 네트워크 I/O(File Event)만 처리하지 않습니다. 만료 키 능동 삭제(Active Expire), AOF 버퍼 `fsync`, 복제 하트비트, 통계 수집을 담당하는 `serverCron` 시간 이벤트도 같은 루프의 타임아웃 계산에 얹어 실행합니다. 이 때문에 `hz` 설정을 너무 크게 올리면 유휴 상태에서도 CPU 사용량이 올라갑니다.",
        },
        {
          title: "3. Redis 6+ `io-threads`의 경계선과 한계",
          detail:
            "`io-threads 4`와 `io-threads-do-reads yes`를 켜면 소켓 `read()`·RESP 파싱과 `write()` 병목만 4개 스레드로 병렬화할 수 있습니다. 하지만 명령어 실행 단계에서는 모든 I/O 스레드가 멈춘 채 메인 스레드 1개만 도는 장벽(Barrier) 구조이므로, 느린 Lua 스크립트나 거대한 `SUNION` 연산 자체를 빠르게 해 주지는 못합니다.",
        },
      ],
    },
    codeExample: {
      title: "운영 장애 예방: 블로킹 `O(N)` 명령 대체와 `SLOWLOG` 진단",
      language: "bash",
      code: `# [위험] 전체 키 스캔으로 이벤트 루프를 수 초간 마비시키는 명령
# KEYS user:session:*
# DEL huge_list_10m_items        # 동기 메모리 해제로 메인 스레드 블로킹

# [안전] 커서 기반 점진적 스캔 및 백그라운드 비동기 해제
redis-cli --scan --pattern "user:session:*" --count 500
redis-cli UNLINK huge_list_10m_items   # 포인터만 끊고 실제 해제는 bio 스레드에 위임

# [진단] 이벤트 루프를 10ms(10,000us) 이상 점유한 슬로우 쿼리 TOP 10 확인
redis-cli CONFIG SET slowlog-log-slower-than 10000
redis-cli SLOWLOG GET 10`,
      explanation:
        "수백만 원소를 가진 Hash나 List를 `DEL`로 지우면 `free()` 호출이 메인 스레드에서 수백 ms~수 초 동안 이어져 타임아웃이 터집니다. `DEL` 대신 논블로킹 해제 명령인 **`UNLINK`**를 습관화하고, `KEYS` 대신 **`SCAN`**을 써야 이벤트 루프가 숨을 쉽니다.",
    },
    realWorldSystems: {
      title: "실무 이벤트 루프 기반 서버들의 아키텍처 비교",
      headers: ["시스템", "실행 모델", "CPU 코어 활용 방식"],
      rows: [
        ["Redis", "싱글 스레드 코어 (+ 선택적 I/O 스레드)", "단일 인스턴스 = 1코어 집중, 다중 코어는 샤딩/클러스터"],
        ["Nginx", "Master + N Worker 프로세스 (각각 epoll)", "코어 수만큼 독립 워커 프로세스 띄워 완전 격리"],
        ["Netty (WebFlux)", "Boss EventLoop + Worker EventLoopGroup", "채널을 고정 스레드에 바인딩, 무거운 작업은 별도 풀 오프로드"],
        ["Node.js", "단일 JS 스레드 + libuv 스레드 풀(파일/DNS)", "CPU 연산은 Worker Threads, 네트워크는 OS epoll/kqueue"],
      ],
    },
    deepRecalls: [
      {
        question:
          "Redis 6.0에서 `io-threads 4`를 활성화했는데도 여전히 특정 시점에 모든 API 요청이 2초씩 타임아웃됩니다. `SLOWLOG`를 보니 `HGETALL big_hash`가 찍혀 있었다면, 왜 멀티스레드 I/O가 이 장애를 막지 못했을까요?",
        hint: "`io-threads`가 담당하는 단계(소켓 읽기/쓰기)와 메인 스레드가 담당하는 단계(명령어 실행)를 구분해 보세요.",
        answer:
          "`io-threads`는 소켓에서 바이트를 읽고 RESP로 파싱한 뒤 응답을 소켓에 내보내는 네트워크 I/O만 분산합니다. 실제 `HGETALL`을 실행해 수십만 개 필드를 순회하고 직렬화 버퍼를 채우는 명령어 실행은 여전히 **단일 메인 스레드**에서 수행되므로 전체 이벤트 루프가 2초간 정지합니다.",
        backendTakeaway:
          "단일 키에 과도한 원소를 쌓는 Big Key를 쪼개거나(`HSCAN`), 커맨드 실행 시간 자체를 마이크로초 단위로 유지해야 합니다.",
      },
      {
        question:
          "유휴 연결 30,000개가 붙어 있는 Redis에서 `epoll` 기반 이벤트 루프가 CPU를 거의 쓰지 않고 버틸 수 있는 원리는 무엇인가요?",
        hint: "애플리케이션이 30,000개 소켓을 매번 `for`문으로 순회하는지, 커널이 알림을 주는지 떠올려 보세요.",
        answer:
          "커널의 `epoll`이 등록된 FD 중 실제 네트워크 패킷이 도착해 읽기 가능해진 소켓만 내부 준비 리스트(`rdllist`)에 담아 `epoll_wait`로 넘겨줍니다. 유휴 연결이 3만 개라도 깨어있는 소켓이 50개면 50개만 순회하므로 연결 수에 비례한 폴링 부하가 발생하지 않습니다.",
        backendTakeaway:
          "커넥션 수가 많아져도 유휴 상태 자체의 CPU 부하는 작지만, TCP 소켓 커널 버퍼와 `maxclients` 한도는 메모리 용량과 함께 관리해야 합니다.",
      },
    ],
    backToChapterId: "ch1-engine-memory",
  },
  {
    slug: "slide-03-memory-layout-redis-object",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 3,
    imagePath: "/images/redis-slides/slide-03.jpg",
    title: "메모리 구조와 내부 인코딩 (`redisObject` & `listpack`)",
    subtitle:
      "16바이트 redisObject 비트 필드 배치, embstr 44바이트 마지노선, ziplist에서 listpack으로의 진화, 그리고 jemalloc 단편화 관리",
    readingMinutes: 10,
    coreQuestion:
      "Redis는 같은 String이나 Hash라도 데이터 크기와 원소 수에 따라 내부 메모리 인코딩을 자동으로 바꿉니다. 왜 굳이 복잡한 다중 인코딩(`int`/`embstr`/`raw`, `listpack`)을 유지하며, `ziplist`는 왜 버려졌을까요?",
    conceptCards: [
      {
        label: "STRUCT · 16 BYTES",
        title: "redisObject 헤더 (128 bits)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`type(4b)` + `encoding(4b)` + `lru(24b)` + `refcount(32b)` + `ptr(8B)`로 구성된 모든 Redis 값의 공통 래퍼입니다.",
        backendImpact:
          "키 1개를 저장할 때마다 최소 16B의 `redisObject`와 딕셔너리 엔트리(`dictEntry`, 24B) 오버헤드가 기본으로 붙습니다.",
      },
      {
        label: "STRING · <= 44B",
        title: "embstr vs raw 인코딩",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "44바이트 이하 문자열은 `redisObject`와 `SDS`를 연속된 64B 블록에 한 번에 할당하고, 초과 시 별도 힙 할당(`raw`)으로 분리합니다.",
        backendImpact:
          "`embstr`은 1번의 `malloc`과 64B 캐시 라인 1개로 끝나 읽기 성능과 메모리 단편화 억제에 압도적으로 유리합니다.",
      },
      {
        label: "COLLECTION · COMPACT",
        title: "ziplist 폐기와 listpack 전환",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "연속 메모리에 원소를 압축 저장하되, 직전 원소 길이를 저장하던 `prevlen`을 없애고 각 원소 자체 길이만 기록해 Cascade Update를 제거했습니다.",
        backendImpact:
          "소규모 Hash/List/ZSet에서 포인터(8B) 수백만 개를 아끼면서도 중간 원소 수정 시 최악 `O(N^2)` 연쇄 재할당 폭탄을 피합니다.",
      },
      {
        label: "ALLOCATOR · JEMALLOC",
        title: "jemalloc과 mem_fragmentation_ratio",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "글로벌 락 경합이 적고 크기 클래스(Size Class)별 슬랩 할당이 정교한 `jemalloc`을 기본 메모리 할당자로 사용합니다.",
        backendImpact:
          "`used_memory_rss / used_memory` 비율을 1.0~1.5로 유지해야 OS OOM이나 외부 단편화 낭비를 막을 수 있습니다.",
      },
    ],
    comparisonTable: {
      title: "Redis 문자열 및 컬렉션 내부 인코딩 전환 조건",
      headers: ["자료형", "인코딩", "발동 조건 (기본값)", "메모리/성능 특징"],
      rows: [
        ["String", "`int`", "64비트 부호 있는 정수 범위 내 숫자", "별도 SDS 할당 없이 `ptr` 필드에 정수 값 자체를 저장 (0B 추가)"],
        ["String", "`embstr`", "문자열 길이 `<= 44 bytes`", "`redisObject`(16B)+`sdshdr8`(3B)+문자열+`\\0` <= 64B 단일 할당, 읽기 전용"],
        ["String", "`raw`", "문자열 길이 `> 44 bytes` 또는 `APPEND` 수정", "2회 별도 할당, `SDS` 여유 공간 사전 할당으로 수정 효율 확보"],
        ["Hash / ZSet", "`listpack`", "원소 수·크기가 임계치 이하 (예: Hash 512개, 64B 이하)", "포인터 없는 연속 바이트 배열, Cascade Update 완전 제거"],
        ["Hash / ZSet", "`hashtable` / `skiplist`", "임계치 초과 시 단방향 승격(다운그레이드 없음)", "`O(1)`/`O(log N)` 속도 보장 대신 포인터 메모리 오버헤드 증가"],
      ],
    },
    kernelDeepDive: {
      title: "메모리 내부로 한 걸음 더: 왜 하필 44바이트이고, 왜 `ziplist`는 위험했는가",
      lead: "Redis 인코딩 임계치는 감으로 정한 숫자가 아니라 CPU 캐시 라인(64B)과 `jemalloc` 슬랩 크기, 메모리 재할당 복잡도 계산의 산물입니다.",
      points: [
        {
          title: "1. 44바이트 마지노선의 산수: `16 + 3 + 44 + 1 = 64`",
          detail:
            "`jemalloc`은 메모리 할당 시 `8, 16, 32, 48, 64...` 바이트 단위로 슬랩을 내어줍니다. `redisObject`(16B) 바로 뒤에 붙는 `sdshdr8` 헤더는 `len(1B) + alloc(1B) + flags(1B) = 3B`이고 문자열 끝 널 종료 문자 `\\0`이 1B입니다. 즉 `64 - 16 - 3 - 1 = 44 bytes`까지가 CPU 캐시 라인 1개이자 `jemalloc` 64B 슬랩에 빈틈없이 들어가는 최대 길이입니다.",
        },
        {
          title: "2. `ziplist`의 Cascade Update(연쇄 업데이트) 폭탄",
          detail:
            "`ziplist`는 역방향 순회를 위해 각 엔트리 앞에 `prevlen`(직전 엔트리 길이)을 넣었습니다. 직전 엔트리가 253바이트 이하이면 1바이트, 254바이트 이상이면 5바이트를 썼는데, 우연히 250~253바이트짜리 엔트리들이 연속으로 있을 때 맨 앞 엔트리가 254바이트로 커지면 뒤따르는 엔트리들의 `prevlen`이 1B→5B로 연쇄 팽창하며 `O(N^2)` 메모리 재복사가 발생했습니다. `listpack`은 엔트리 끝에 **자기 자신의 길이(backlen)**만 가변 바이트로 적고 1바이트씩 거꾸로 읽는 방식으로 이 고리를 끊었습니다.",
        },
        {
          title: "3. `mem_fragmentation_ratio` 1.5 초과 vs 1.0 미만의 해석",
          detail:
            "키를 대량 삭제해도 `jemalloc`이 할당받아 둔 4KB 페이지 안에 살아남은 작은 키가 하나라도 섞여 있으면 OS에 메모리를 돌려주지 못해 `RSS`가 줄지 않고 `mem_fragmentation_ratio`가 1.5 이상으로 치솟습니다(`activedefrag yes`로 재배치 가능). 반대로 비율이 **1.0 미만**이라면 Redis가 쓰는 논리 메모리(`used_memory`)보다 실제 물리 RAM 점유(`RSS`)가 적다는 뜻이므로 **OS가 디스크 Swap을 쓰고 있다는 치명적 경고**입니다.",
        },
      ],
    },
    codeExample: {
      title: "String 키 100만 개 대신 Hash `listpack` 버킷팅으로 메모리 절감",
      language: "bash",
      code: `# [비효율] 개별 String 키 100만 개 저장 시 키마다 dictEntry + redisObject 오버헤드 발생
# SET user:1000001:name "kim"

# [최적화] ID를 100단위 버킷으로 묶어 Hash listpack(512개 이하) 유지
# hash-max-listpack-entries 512 / hash-max-listpack-value 64 (기본값)
redis-cli HSET user:bucket:10000 01 "kim" 02 "lee"
redis-cli OBJECT ENCODING user:bucket:10000   # "listpack"
redis-cli MEMORY USAGE user:bucket:10000      # 개별 키 대비 메모리 50~70% 절약`,
      explanation:
        "수천만 건의 단순 매핑(예: 유저ID→디바이스 토큰)을 개별 `String` 키로 넣으면 데이터 자체보다 `dictEntry`와 `redisObject` 메타데이터가 더 많은 RAM을 잡아먹습니다. 키를 상위 버킷으로 그룹화해 `listpack` 인코딩 안에 가두면 동일 데이터 기준 메모리를 절반 이하로 줄일 수 있습니다.",
    },
    realWorldSystems: {
      title: "실무 대규모 메모리 튜닝 사례",
      headers: ["적용 대상", "문제 상황", "해결 전략"],
      rows: [
        ["Instagram (초기 이미지 ID 매핑)", "3억 개 개별 String 키로 수십 GB RAM 소모", "1,000개 단위 Hash 버킷(`listpack`/`ziplist`)으로 묶어 메모리 70%+ 절감"],
        ["세션/토큰 캐시 클러스터", "50B JSON 페이로드로 전부 `raw` 인코딩 할당", "불필요한 필드 축약·압축으로 44B 이하 `embstr` 유지"],
        ["대량 TTL 만료 후 OOM", "키 삭제 후에도 RSS가 안 내려감 (`frag > 1.8`)", "`activedefrag yes` 활성화 및 주기적 인스턴스 롤링 재시작"],
      ],
    },
    deepRecalls: [
      {
        question:
          "`embstr` 인코딩으로 저장된 30바이트 문자열 키에 `APPEND key \"!\"`를 실행하면, 길이가 31바이트로 여전히 44바이트 이하인데도 `OBJECT ENCODING`이 `raw`로 바뀝니다. 왜 그럴까요?",
        hint: "`embstr`의 두 구조체(`redisObject`와 `SDS`)가 메모리상 어떻게 붙어 있는지 생각해 보세요.",
        answer:
          "`embstr`은 읽기 전용(Read-Only) 단일 연속 블록으로 할당되기 때문입니다. 길이를 늘려 `realloc`이 필요해지면 Redis는 `embstr`을 제자리 수정하지 않고 즉시 `raw` 인코딩의 가변 `SDS`로 복사·전환한 뒤 `APPEND`를 수행합니다.",
        backendTakeaway:
          "`APPEND`나 `SETRANGE`로 값을 이어 붙일 키는 애초에 `raw`로 관리되거나 List/Stream 같은 컬렉션을 쓰는 편이 낫습니다.",
      },
      {
        question:
          "모니터링 대시보드에서 `used_memory`는 8GB인데 `used_memory_rss`가 6.5GB로 `mem_fragmentation_ratio = 0.81`이 찍혔습니다. 당장 무엇을 확인해야 할까요?",
        hint: "논리적으로 할당된 메모리보다 물리 RAM(RSS)에 올라온 양이 더 적다는 것은 나머지 1.5GB가 어디에 있다는 뜻일까요?",
        answer:
          "운영체제가 물리 RAM 부족으로 Redis 메모리 페이지를 **디스크 Swap 영역으로 밀어냈음**을 뜻합니다. Redis가 Swap 페이지에 접근할 때마다 수 밀리초의 디스크 I/O 블로킹이 발생해 전체 서버 지연이 급등하므로 즉시 `vm.swappiness=0`/Swap 비활성화 및 메모리 증설·방출 정책을 점검해야 합니다.",
        backendTakeaway:
          "Redis 호스트에서는 `mem_fragmentation_ratio < 1.0` 알람을 최우선 장애 경보로 걸어야 합니다.",
      },
    ],
    backToChapterId: "ch1-engine-memory",
  },
  {
    slug: "slide-04-zset-skiplist",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 4,
    imagePath: "/images/redis-slides/slide-04.jpg",
    title: "핵심 자료구조 1: ZSet과 확률적 탐색 (SkipList)",
    subtitle:
      "Hash(O(1))와 다층 SkipList(O(log N))의 하이브리드 결합 구조와 실시간 리더보드 · 지연 큐 · Rate Limiter 구현 원리",
    readingMinutes: 8,
    coreQuestion:
      "정렬된 자료구조라면 B-Tree나 Red-Black Tree를 쓸 수도 있었을 텐데, 왜 Redis 창시자는 ZSet의 핵심 엔진으로 '동전 던지기 기반의 확률적 자료구조' SkipList를 선택했을까?",
    conceptCards: [
      {
        label: "HYBRID · DICT",
        title: "내부 Hash Table (dict)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`member → score` 매핑을 해시 테이블에 동시에 유지해 특정 멤버의 점수 조회(`ZSCORE`)를 `O(1)`에 처리합니다.",
        backendImpact:
          "유저 ID로 내 점수를 바로 꺼내거나 중복 멤버 삽입을 차단할 때 정렬 트리를 타지 않고 단번에 조회합니다.",
      },
      {
        label: "HYBRID · SKIPLIST",
        title: "다층 확률적 연결 리스트 (SkipList)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Level 1 기본 정렬 연결 리스트 위에 확률(`p=0.25`)로 선정된 노드에 고속 점프 포인터(최대 32레벨)를 얹어 `O(log N)` 탐색을 제공합니다.",
        backendImpact:
          "`ZRANGE`·`ZREVRANGE`로 상위 100명이나 특정 점수 구간을 훑을 때 시작점만 찾으면 포인터를 따라 선형 스캔하면 됩니다.",
      },
      {
        label: "COMPLEXITY · SPAN",
        title: "Span 기반 순위 계산 (ZRANK)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "각 레벨의 forward 포인터마다 다음 노드까지 몇 개의 Level 1 노드를 건너뛰는지 `span` 값을 함께 저장합니다.",
        backendImpact:
          "전체 원소를 세지 않고도 지나온 `span`을 더하기만 하면 현재 유저의 정확한 등수(`ZRANK`)가 `O(log N)`에 나옵니다.",
      },
      {
        label: "USE CASE · PATTERNS",
        title: "리더보드 · 지연 큐 · Sliding Window",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`score`에 게임 점수 대신 Unix Timestamp를 넣으면 우선순위/지연 큐와 정밀 Rate Limiter로 그대로 변신합니다.",
        backendImpact:
          "별도의 스케줄러나 배치 DB 폴링 없이 초저지연 순위 산정 및 시간 범위 필터링을 단일 Redis 명령으로 처리합니다.",
      },
    ],
    comparisonTable: {
      title: "Redis ZSet SkipList vs 균형 이진 트리 (Red-Black / AVL)",
      headers: ["비교 기준", "SkipList (Redis ZSet)", "균형 이진 트리 (RB-Tree / AVL)"],
      rows: [
        ["평균 탐색/삽입/삭제", "`O(log N)`", "`O(log N)` (최악도 보장)"],
        ["범위 쿼리 (`ZRANGEBYSCORE`)", "시작점 찾은 뒤 Level 1 포인터 따라 직진 (매우 단순)", "중위 순회(In-order) 또는 부모 백트래킹 필요"],
        ["구조 재균형화 비용", "없음 (삽입 시 확률적 레벨만 결정)", "회전(Rotation) 및 색상 재조정으로 구현 복잡"],
        ["노드당 포인터 메모리", "평균 `1 / (1 - 0.25) = 1.33`개 forward 포인터 (가벼움)", "left, right, parent 등 고정 3개 포인터 필요"],
        ["동일 Score 정렬 기준", "Score 같으면 `member` 사전순(Lexicographical) 정렬", "별도 비교기 로직 필요"],
      ],
    },
    kernelDeepDive: {
      title: "자료구조 내부로 한 걸음 더: `zskiplistNode`의 메모리 효율과 범위 탐색",
      lead: "Redis의 `server.h`에 정의된 SkipList는 일반 교과서 구현과 달리 `span`, `backward` 포인터, 그리고 `dict`와의 포인터 공유로 메모리를 절약합니다.",
      points: [
        {
          title: "1. `p = 0.25`가 만들어 내는 포인터 절감 효과",
          detail:
            "동전을 던져 앞면이 나올 확률 `p = 0.5` 대신 `p = 0.25`를 쓰면, 한 노드가 가질 수 있는 평균 레벨 수는 `1 / (1 - 0.25) = 1.33`개에 불과합니다. 이진 트리가 노드마다 최소 2~3개의 자식/부모 포인터를 고정으로 갖는 것보다 메모리 오버헤드가 작으면서도 최대 `2^64`개 원소까지 `O(log N)` 탐색 성능을 유지합니다.",
        },
        {
          title: "2. `dict`와 `zskiplist`의 멤버 문자열(`sds`) 포인터 공유",
          detail:
            "ZSet이 내부적으로 Hash와 SkipList 두 곳 모두에 데이터를 두지만, 실제 멤버 문자열(`ele`)과 점수(`score`) 값을 두 벌 복사하지 않습니다. 두 구조체가 동일한 `sds` 문자열 주소를 가리키므로(Pointer Sharing) 추가 메모리 부담은 포인터 크기만큼으로 제한됩니다.",
        },
        {
          title: "3. 소규모 ZSet의 `listpack` 최적화",
          detail:
            "원소가 적고(`zset-max-listpack-entries 128` 이하) 멤버 길이가 짧은(`64B` 이하) ZSet은 아예 `dict`도 SkipList도 만들지 않고 `listpack` 연속 바이트 배열에 `[member, score, member, score...]` 순으로 저장합니다. 작은 랭킹 키 수십만 개를 생성하는 서비스에서 메모리를 크게 아껴줍니다.",
        },
      ],
    },
    codeExample: {
      title: "ZSet Score에 Timestamp를 활용한 Sliding Window Rate Limiter (Lua)",
      language: "lua",
      code: `-- KEYS[1]: ratelimit:user:{id}
-- ARGV[1]: 현재 시각(ms), ARGV[2]: 윈도우 크기(ms, 예: 60000), ARGV[3]: 최대 허용 횟수, ARGV[4]: 고유 요청 ID
local now = tonumber(ARGV[1])
local windowStart = now - tonumber(ARGV[2])

-- 1. 윈도우를 벗어난 과거 요청 기록 제거 (O(log N + M))
redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, windowStart)

-- 2. 현재 윈도우 내 요청 수 확인 (O(1))
local count = redis.call('ZCARD', KEYS[1])
if count >= tonumber(ARGV[3]) then
    return 0 -- 429 Too Many Requests
end

-- 3. 현재 요청 타임스탬프를 Score로 기록하고 TTL 갱신
redis.call('ZADD', KEYS[1], now, ARGV[4])
redis.call('PEXPIRE', KEYS[1], tonumber(ARGV[2]))
return 1`,
      explanation:
        "고정 윈도우(`INCR` + `EXPIRE`) 방식은 59초와 01초 경계에 트래픽이 2배 몰리는 버스트 취약점이 있습니다. ZSet의 `score`에 밀리초 타임스탬프를 넣고 `ZREMRANGEBYSCORE`로 지난 60초 이전 기록을 도려내면, 완벽한 슬라이딩 윈도우 기반 정밀 속도 제한을 원자적으로 구현할 수 있습니다.",
    },
    realWorldSystems: {
      title: "실무 서비스에서의 ZSet 활용 패턴",
      headers: ["서비스/기능", "Member / Score 설계", "핵심 Redis 명령어"],
      rows: [
        ["실시간 게임/커머스 랭킹", "Member: `userId` / Score: `점수` (동점 시 복합 소수점)", "`ZINCRBY`, `ZREVRANGE ... WITHSCORES`, `ZREVRANK`"],
        ["예약 발송 / 지연 큐", "Member: `jobId` / Score: `실행 예정 Unix Timestamp`", "`ZRANGEBYSCORE key -inf <now> LIMIT 0 100` + `ZREM`"],
        ["Sliding Window API 제한", "Member: `reqUuid` / Score: `요청 시각(ms)`", "`ZREMRANGEBYSCORE`, `ZCARD`, `ZADD` (Lua 원자화)"],
      ],
    },
    deepRecalls: [
      {
        question:
          "실시간 랭킹 보드에서 동점자가 발생했을 때 먼저 점수를 달성한 유저가 더 높은 순위를 받게 하려면 `score`를 어떻게 설계해야 할까요? (기본 ZSet은 동점 시 `member` 문자열 사전순으로 정렬합니다)",
        hint: "IEEE 754 배정밀도 부동소수점(`double`)의 유효숫자와 소수점 아래 타임스탬프를 결합하는 트릭을 생각해 보세요.",
        answer:
          "`score`의 정수부에는 실제 점수를 넣고, 소수부에는 `(기준 미래 시각 - 달성 시각)`의 역수 형태를 더해 `실제점수 + 0.(MAX_TS - timestamp)` 형태로 저장합니다. 그러면 먼저 달성할수록 소수부가 커져 `ZREVRANGE`에서 자연스럽게 상위 순위를 차지합니다(단, `double`의 53비트 정수 정밀도 한계 주의).",
        backendTakeaway:
          "정밀도가 53비트를 넘어가는 대규모 점수+나노초 조합은 단일 `double`에서 오차가 생길 수 있으므로, 별도 보조 키나 문자열 패딩(`ZRANGEBYLEX`) 전략을 검토해야 합니다.",
      },
      {
        question:
          "유저가 1,000만 명인 게임에서 매 초마다 `ZREVRANGE leaderboard 0 9`로 Top 10을 조회하고, 동시에 유저들이 `ZINCRBY`로 점수를 올립니다. 이 작업이 Redis 싱글 스레드에 부담이 될까요?",
        hint: "`N = 10,000,000`일 때 `log2(N)`과 `SkipList` 탐색 단계 수를 계산해 보세요.",
        answer:
          "`log2(10,000,000)`은 약 `23`에 불과합니다. `ZREVRANGE 0 9`는 꼬리 포인터에서 10개만 읽고 `ZINCRBY`도 약 20~30번 포인터 이동으로 끝나므로 단일 연산은 수 마이크로초 만에 끝납니다. 주의할 점은 `ZRANGE 0 -1`처럼 전체를 긁는 명령만 피하는 것입니다.",
        backendTakeaway:
          "ZSet은 1,000만 건 규모에서도 Top-K 조회와 개별 점수 갱신이 매우 빠르지만, 항상 `LIMIT`이나 좁은 인덱스 범위를 지정해야 합니다.",
      },
    ],
    backToChapterId: "ch2-structures-latency",
  },
  {
    slug: "slide-05-streams-consumer-group",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 5,
    imagePath: "/images/redis-slides/slide-05.jpg",
    title: "핵심 자료구조 2: Streams와 비동기 메시지 브로커",
    subtitle:
      "XADD Append-only 로그, Consumer Group(XREADGROUP) 로드 밸런싱, 그리고 PEL과 XACK 기반 메시지 유실 방지 구조",
    readingMinutes: 9,
    coreQuestion:
      "Redis에는 이미 `Pub/Sub`과 `List(LPUSH/BRPOP)`가 있는데, 왜 Redis 5.0에서 Kafka를 닮은 `Streams` 자료구조를 새로 만들었을까? 그리고 언제 Kafka 대신 Redis Streams를 선택해야 할까?",
    conceptCards: [
      {
        label: "LOG · APPEND-ONLY",
        title: "Streams Log (`Timestamp-Sequence` ID)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "생산자가 `XADD`로 발행한 이벤트에 `1712345678-0` 형태의 단조 증가 ID를 부여해 Radix Tree + listpack에 영속 저장합니다.",
        backendImpact:
          "구독자가 오프라인이어도 메시지가 증발하지 않으며, 과거 특정 시간/ID 시점부터 재탐색(Replay)할 수 있습니다.",
      },
      {
        label: "GROUP · LOAD BALANCE",
        title: "Consumer Group (`XREADGROUP`)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "여러 컨슈머가 동일 그룹에 속해 `>` 오프셋으로 읽으면 Redis가 메시지를 중복 없이 워커들에게 분배합니다.",
        backendImpact:
          "서비스 인스턴스를 여러 대 띄워 수평 확장하더라도 하나의 주문 이벤트가 두 번 처리되는 일을 막아줍니다.",
      },
      {
        label: "RELIABILITY · PEL",
        title: "PEL (Pending Entries List) & `XACK`",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "워커에게 전달됐지만 아직 `XACK`가 오지 않은 메시지 ID와 소유자·전달 횟수를 그룹별 보류 목록(PEL)에 기록합니다.",
        backendImpact:
          "워커가 처리 중 OOM으로 죽어도 메시지가 사라지지 않으며, `XPENDING` + `XAUTOCLAIM`으로 생존 워커가 복구할 수 있습니다.",
      },
      {
        label: "TRADEOFF · POSITIONING",
        title: "초저지연 인메모리 브로커 vs Kafka",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "수 MB~수 GB 수준의 실시간 핫 이벤트를 sub-millisecond 지연으로 중계할 때 Kafka 클러스터 구축 비용 없이 즉시 도입 가능합니다.",
        backendImpact:
          "반면 수 TB 장기 보관이나 초당 수백만 건 디스크 순차 쓰기가 필요한 데이터 파이프라인은 Kafka가 여전히 우위입니다.",
      },
    ],
    comparisonTable: {
      title: "Redis Pub/Sub vs Redis Streams vs Apache Kafka",
      headers: ["비교 항목", "Redis Pub/Sub", "Redis Streams", "Apache Kafka"],
      rows: [
        ["메시지 영속성", "없음 (Fire-and-Forget, 끊기면 유실)", "있음 (메모리 + RDB/AOF)", "있음 (디스크 순차 로그, 장기 보관)"],
        ["과거 메시지 재조회", "불가", "가능 (`XRANGE`, ID 지정 읽기)", "가능 (Offset 리셋)"],
        ["Consumer Group 분산", "불가 (모든 구독자가 중복 수신)", "지원 (`XREADGROUP`, PEL 추적)", "지원 (Partition 단위 리밸런싱)"],
        ["At-least-once 보장", "불가", "가능 (`XACK` + `XAUTOCLAIM`)", "가능 (Commit Offset)"],
        ["운영 복잡도 & 용량", "매우 단순 / 메모리 제한", "단순 / Redis RAM 한계 (`MAXLEN` 트림 필수)", "높음(KRaft/ZooKeeper) / TB급 디스크 확장"],
      ],
    },
    kernelDeepDive: {
      title: "자료구조 내부로 한 걸음 더: Radix Tree(`rax`) + `listpack`과 PEL 복구",
      lead: "Redis Streams는 수백만 개 이벤트 ID를 메모리에 올리면서도 탐색 속도와 메모리 효율을 동시에 잡기 위해 이중 구조를 씁니다.",
      points: [
        {
          title: "1. Prefix 압축 Radix Tree(`rax`) + `listpack` 마크로노드",
          detail:
            "Stream의 메시지 ID(`1712345678901-0`)는 앞자리 밀리초 타임스탬프가 거의 비슷합니다. Redis는 공통 접두사를 압축해 저장하는 Radix Tree의 리프 노드에 개별 메시지 대신 여러 메시지를 묶은 `listpack` 덩어리를 매달아 포인터 오버헤드를 줄이고 `XRANGE` 범위 조회를 빠르게 처리합니다.",
        },
        {
          title: "2. `MAXLEN ~` (근사 트리밍)을 써야 하는 이유",
          detail:
            "`XADD mystream MAXLEN 100000 * ...`처럼 정확한 트리밍을 걸면 매 삽입마다 `listpack` 경계를 쪼개며 삭제해야 해 비쌉니다. 물결표(`~`)를 붙인 `MAXLEN ~ 100000`을 쓰면 하나의 `listpack` 마크로노드가 통째로 기준을 넘길 때만 한꺼번에 메모리에서 날리므로 훨씬 빠르고 안전합니다(미설정 시 Stream이 RAM을 끝없이 채워 OOM 유발).",
        },
        {
          title: "3. 죽은 워커의 PEL을 회수하는 `XAUTOCLAIM` (Redis 6.2+)",
          detail:
            "Consumer A가 메시지를 받아간 뒤 처리 도중 Pod가 죽으면, 그 메시지는 Consumer A의 PEL에 영원히 `idle` 상태로 남습니다. 따라서 스케줄러나 워커가 주기적으로 `XAUTOCLAIM mystream mygroup consumerB 60000 0-0 COUNT 50`을 호출해 60초 이상 `XACK`가 안 온 미처리 메시지를 Consumer B로 소유권 이전시켜 재처리해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Streams 생산 · Consumer Group 소비 · XACK 및 좀비 메시지 회수",
      language: "bash",
      code: `# 1. Consumer Group 생성 (스트림 없으면 MKSTREAM으로 자동 생성, '$' 이후 새 메시지부터)
redis-cli XGROUP CREATE orders:stream order-workers $ MKSTREAM

# 2. Producer: 근사 10만 건 상한(MAXLEN ~)을 두고 이벤트 발행
redis-cli XADD orders:stream MAXLEN ~ 100000 * orderId "ORD-9012" amount "45000"

# 3. Consumer A: 최대 10건 읽기 (미수신 신규 메시지는 '>' 지정)
redis-cli XREADGROUP GROUP order-workers worker-a COUNT 10 BLOCK 2000 STREAMS orders:stream ">"

# 4. 비즈니스 로직 성공 후 반드시 XACK 호출하여 PEL에서 제거
redis-cli XACK orders:stream order-workers 1712345678901-0

# 5. 30초(30000ms) 이상 XACK 되지 않은 좀비 메시지를 worker-b가 인계받아 재처리
redis-cli XAUTOCLAIM orders:stream order-workers worker-b 30000 0-0 COUNT 10`,
      explanation:
        "Streams를 실무에 도입할 때 가장 흔한 실수 두 가지는 **① `MAXLEN ~` 없이 무한 적재해 Redis OOM을 내는 것**과 **② `XREADGROUP`만 호출하고 죽은 워커의 PEL(`XAUTOCLAIM`)을 복구하는 루틴을 안 짜는 것**입니다.",
    },
    realWorldSystems: {
      title: "실무 메시지 브로커 선택 기준",
      headers: ["아키텍처 상황", "권장 기술", "선정 근거"],
      rows: [
        ["채팅방 온라인 알림, 실시간 주가 브로드캐스트", "Redis Pub/Sub", "과거 데이터 복구 불필요, 모든 접속 클라이언트에 즉시 Fan-out"],
        ["웹훅 재시도 큐, 알림톡 발송 워커, 경량 EDA", "Redis Streams", "이미 Redis가 운영 중이며 초저지연 Consumer Group + ACK 필요"],
        ["결제/정산 원장, 대용량 로그 파이프라인, 다중 컨슈머 장기 리플레이", "Apache Kafka", "수 일~수 주 디스크 보관, 테라바이트 규모 처리량 및 파티션 순서 보장"],
      ],
    },
    deepRecalls: [
      {
        question:
          "워커가 `XREADGROUP`으로 메시지를 가져와 DB 업데이트까지 성공했는데, `XACK`를 날리기 직전에 프로세스가 죽었습니다. 이후 `XAUTOCLAIM`이 동작하면 어떤 문제가 생기며 어떻게 방어해야 할까요?",
        hint: "At-least-once 전달 보장 환경에서 중복 전달이 일어났을 때 소비자가 갖춰야 할 성질을 떠올려 보세요.",
        answer:
          "`XACK`가 누락되었으므로 메시지 브로커는 전달 실패로 간주하고 다른 워커에게 같은 메시지를 재전달(**At-least-once**)합니다. 결과적으로 DB 업데이트가 두 번 실행될 수 있으므로, 소비자 로직은 **멱등성 키(Idempotency Key)**(예: Stream Message ID나 `orderId` 유니크 제약/상태 머신 검사)로 중복 처리를 안전하게 무시할 수 있어야 합니다.",
        backendTakeaway:
          "Redis Streams든 Kafka든 분산 메시지 처리는 본질적으로 At-least-once이며, Exactly-once 효과는 소비자의 멱등성 구현으로 완성됩니다.",
      },
      {
        question:
          "Redis Streams에서 소비자(Consumer)를 오토스케일링 파드 이름(`pod-xyz123`)으로 동적 생성해 쓰다가 파드가 수백 번 재배포되었더니 메모리가 조금씩 계속 늘어납니다. 원인이 무엇일까요?",
        hint: "Consumer Group 메타데이터가 한 번 등록된 Consumer 이름을 자동으로 지워주는지 생각해 보세요.",
        answer:
          "Redis는 Consumer가 연결을 끊더라도 PEL 정합성 추적을 위해 Consumer 엔트리를 자동 삭제하지 않습니다. 파드 이름처럼 매번 새 Consumer Name이 생기면 메타데이터가 계속 누적되므로, 파드 종료 훅이나 배치로 `XGROUP DELCONSUMER`를 호출해 비활성 컨슈머를 정리하거나 고정된 워커 ID 풀을 써야 합니다.",
        backendTakeaway:
          "임시 파드 호스트명을 Consumer Name으로 쓸 때는 유휴 컨슈머 정리(`XGROUP DELCONSUMER`) 루틴이 필수입니다.",
      },
    ],
    backToChapterId: "ch2-structures-latency",
  },
  {
    slug: "slide-06-pipelining-lua-atomicity",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 6,
    imagePath: "/images/redis-slides/slide-06.jpg",
    title: "네트워크 지연 압축(Pipelining)과 원자성 보장(Lua Script)",
    subtitle:
      "N번의 RTT를 1번으로 압축하는 Pipelining, 낙관적 락 기반 MULTI/EXEC의 한계, 그리고 단일 원자 블록 Lua Script(EVAL/EVALSHA)",
    readingMinutes: 9,
    coreQuestion:
      "Redis 서버 자체 처리 속도는 1마이크로초(µs)인데 애플리케이션에서 1,000개 키를 조회하면 왜 수백 밀리초(ms)가 걸릴까? 그리고 여러 명령을 한 번에 보낼 때 Pipelining과 `MULTI/EXEC`, `Lua Script`는 어떻게 다른가?",
    conceptCards: [
      {
        label: "NETWORK · RTT",
        title: "Pipelining (일괄 송수신 압축)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "응답을 기다리지 않고 N개 명령을 TCP 소켓 버퍼에 연달아 써서 보낸 뒤, 응답 N개를 한 번에 수거해 RTT를 1회로 줄입니다.",
        backendImpact:
          "단건 0.5ms RTT 환경에서 1,000개 명령을 순차 실행하면 500ms 걸리지만, Pipelining은 약 1~2ms로 처리량을 수십 배 끌어올립니다.",
      },
      {
        label: "TRANSACTION · OPTIMISTIC",
        title: "MULTI / EXEC + WATCH",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`MULTI`~`EXEC` 사이 명령들을 큐에 모았다가 일괄 실행하며, `WATCH`로 감시한 키가 중간에 바뀌면 `EXEC`를 Abort(nil 반환)합니다.",
        backendImpact:
          "RDBMS처럼 실행 중간 에러 시 Rollback되지 않으며, 큐잉 중 이전 명령 결과를 읽어 분기하는 로직을 짤 수 없습니다.",
      },
      {
        label: "ATOMIC · SERVER-SIDE",
        title: "Lua Script (`EVAL` / `EVALSHA`)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Redis 내장 Lua VM이 스크립트 전체를 거대한 단일 원자적 명령처럼 실행해 다른 클라이언트의 개입을 100% 차단합니다.",
        backendImpact:
          "`GET` 결과에 따라 `DECR` 또는 `SET`을 결정하는 Read-Modify-Write 로직을 1 RTT + 완전한 원자성으로 수행합니다.",
      },
      {
        label: "CACHE · EVALSHA",
        title: "스크립트 캐싱 (`SCRIPT LOAD` + `EVALSHA`)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "매번 긴 Lua 소스를 네트워크로 보내지 않고 SHA1 해시만 전송해 서버 스크립트 캐시에서 컴파일된 바이트코드를 즉시 실행합니다.",
        backendImpact:
          "네트워크 대역폭과 파싱 오버헤드를 줄이되, 서버 재시작 시 `NOSCRIPT` 에러에 대비해 `EVAL` 폴백 처리가 필요합니다.",
      },
    ],
    comparisonTable: {
      title: "Pipelining vs MULTI/EXEC vs Lua Script 정밀 비교",
      headers: ["항목", "Pipelining", "MULTI / EXEC", "Lua Script (EVALSHA)"],
      rows: [
        ["주요 목적", "네트워크 RTT 지연 제거", "다중 쓰기 일괄 커밋", "조건부 원자 로직 서버 내 실행"],
        ["원자성 (타 요청 격리)", "보장 안 됨 (명령 사이 타 요청 실행)", "EXEC 시점 일괄 실행 (중간 개입 없음)", "스크립트 전체 완벽한 단일 원자성"],
        ["이전 결과 기반 조건 분기", "불가 (클라이언트에서 처리)", "불가 (모두 큐잉 후 일괄 실행)", "완벽 가능 (`local v = redis.call(...)`)"],
        ["실행 중 에러 시 롤백", "없음", "없음 (성공한 명령은 반영됨)", "없음 (단, 첫 쓰기 전 조건 검증으로 차단)"],
        ["이벤트 루프 블로킹 위험", "낮음 (배치 크기 조절 필요)", "낮음", "높음 (`while` 무한루프/대량 연산 금지)"],
      ],
    },
    kernelDeepDive: {
      title: "엔진 내부로 한 걸음 더: TCP Nagle·버퍼링과 Lua `lua-time-limit`",
      lead: "Pipelining과 Lua Script는 성능을 비약적으로 끌어올리지만, 배치 크기와 스크립트 실행 시간을 통제하지 않으면 역으로 시스템 장애를 유발합니다.",
      points: [
        {
          title: "1. Pipelining이 `read()/write()` 시스템 콜과 TCP 왕복을 줄이는 방식",
          detail:
            "일반 요청 1,000번은 유저 공간→커널 소켓 송신→네트워크 왕복→커널 수신을 1,000번 반복합니다. Pipelining은 클라이언트 라이브러리 버퍼에 1,000개 RESP 명령을 직렬화해 소수의 `write()` 시스템 콜로 내보내고, Redis 역시 응답을 출력 버퍼에 모았다가 일괄 `write()`하므로 커널 컨텍스트 전환 비용까지 함께 줄어듭니다. 단, 한 번에 10만 개씩 묶으면 Redis 출력 버퍼(`client-output-buffer-limit`)가 터질 수 있어 500~2,000개 단위로 청킹하는 것이 정석입니다.",
        },
        {
          title: "2. Redis `MULTI/EXEC`가 Rollback을 지원하지 않는 철학적 이유",
          detail:
            "Redis 공식 문서는 '명령 문법 오류(`QUEUED` 실패)는 `EXEC` 전 거부하지만, 런타임 타입 오류(예: String 키에 `INCR` 실행)는 롤백하지 않는다'고 명시합니다. 롤백 로그(Undo Log)를 유지하려면 메모리와 실행 경로가 복잡해져 Redis의 단순성과 속도를 해치기 때문입니다. 대신 조건 검증은 Lua Script 안에서 쓰기 연산 직전에 모두 끝내는 방식을 권장합니다.",
        },
        {
          title: "3. Lua Script와 Redis Functions의 주의점: `lua-time-limit`",
          detail:
            "Lua 스크립트가 실행되는 동안 Redis 서버 전체가 멈추므로 기본 `lua-time-limit`은 5,000ms입니다. 5초를 넘기면 Redis는 다른 클라이언트 요청에 `BUSY` 에러를 반환합니다. 또한 Redis Cluster에서 Lua Script를 실행하려면 스크립트가 접근하는 모든 키가 같은 해시 슬롯에 있어야 하며, 동적 키 생성 대신 반드시 `KEYS[]` 배열로 키를 인자로 넘겨야 슬롯 검증과 복제가 정상 작동합니다.",
        },
      ],
    },
    codeExample: {
      title: "Spring StringRedisTemplate Pipeline vs Lua Script (`DefaultRedisScript`) 예시",
      language: "java",
      code: `// 1. Pipelining: 독립적인 500개 캐시 적재를 1 RTT로 처리
redisTemplate.executePipelined((RedisCallback<Object>) connection -> {
    for (ProductDto item : items) {
        byte[] key = ("product:" + item.id()).getBytes(StandardCharsets.UTF_8);
        byte[] val = item.toJsonBytes();
        connection.stringCommands().setEx(key, 300, val);
    }
    return null; // Pipeline 콜백 반환값은 반드시 null
});

// 2. Lua Script: 토큰 버킷 / 조건부 상태 전이를 단일 원자 블록으로 실행
DefaultRedisScript<Long> acquireScript = new DefaultRedisScript<>(
    "local v = redis.call('GET', KEYS[1]); " +
    "if v and tonumber(v) >= tonumber(ARGV[1]) then " +
    "  return redis.call('DECRBY', KEYS[1], ARGV[1]); " +
    "end; " +
    "return -1;",
    Long.class
);
Long remain = redisTemplate.execute(acquireScript, List.of("stock:{sku101}"), "1");`,
      explanation:
        "단순 대량 적재/조회처럼 명령 간 의존성이 없을 때는 **Pipelining**을 쓰고, '현재 값 확인 후 차감/상태 변경'처럼 이전 결과에 따라 다음 동작이 갈릴 때는 **Lua Script**(`DefaultRedisScript`는 내부적으로 `EVALSHA` 캐싱 자동 지원)를 선택합니다.",
    },
    realWorldSystems: {
      title: "실무에서의 Pipelining & Lua Script 활용처",
      headers: ["패턴", "선택 기법", "기대 효과"],
      rows: [
        ["피드/타임라인 수백 개 게시글 상세 Hydrate", "Pipelining (`MGET` + `HGETALL` 파이프라인)", "API 응답 시간 120ms → 8ms 단축"],
        ["선착순 이벤트 재고 차감 / 쿠폰 1인 1매 제한", "Lua Script (`SISMEMBER` + `SCARD` + `SADD`)", "별도 분산 락 없이 단일 RTT로 동시성 완벽 방어"],
        ["분산 락 소유권 확인 후 해제", "Lua Script (`GET == token` → `DEL`)", "타인의 락을 지우는 레이스 컨디션 원천 차단"],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 API에서 Redis Pipeline으로 `GET balance`와 `DECRBY balance 1000`을 한꺼번에 묶어 보냈습니다. 파이프라인으로 1 RTT에 같이 날아갔으니 두 명령 사이에 다른 클라이언트가 끼어들 수 없을까요?",
        hint: "Redis 서버가 파이프라인으로 들어온 소켓 버퍼를 읽은 뒤 명령 큐에 넣을 때 다른 소켓의 명령과 섞일 수 있는지 생각해 보세요.",
        answer:
          "끼어들 수 있습니다. Pipelining은 단지 네트워크 송수신만 일괄 처리할 뿐, 서버 이벤트 루프에서는 **독립된 두 개의 명령**으로 취급되어 그 사이에 다른 클라이언트의 명령이 실행될 수 있습니다. 게다가 클라이언트 입장에서는 첫 번째 `GET`의 응답을 받기도 전에 이미 `DECRBY`를 소켓에 실어 보낸 상태라 조건 분기 자체가 불가능합니다.",
        backendTakeaway:
          "Pipelining은 원자성 보장 도구가 아니라 순수한 네트워크 RTT 최적화 도구입니다.",
      },
      {
        question:
          "Lua Script 안에서 `KEYS[1]`을 안 쓰고 문자열 조합으로 `redis.call('GET', 'user:' .. ARGV[1])`처럼 키에 접근했습니다. 단일 노드에서는 잘 돌았는데 Redis Cluster로 이전하자마자 에러가 난 이유는 무엇일까요?",
        hint: "Redis Cluster 라우팅 계층이 Lua Script를 실행하기 전에 어떤 배열을 보고 해시 슬롯을 검증하는지 떠올려 보세요.",
        answer:
          "Redis Cluster의 스마트 클라이언트와 노드 라우터는 스크립트 본문을 파싱하지 않고 오직 **`KEYS[]` 배열**에 명시된 키들의 해시 슬롯만 검사해 올바른 마스터 노드로 라우팅하고 `CROSSSLOT` 여부를 판정합니다. `ARGV`로 동적 키를 조합하면 잘못된 슬롯의 노드에 접근해 에러나 데이터 정합성 깨짐이 발생합니다.",
        backendTakeaway:
          "모든 Lua Script는 접근할 키를 예외 없이 `KEYS[]` 인자로 전달해야 Cluster 호환성을 지킬 수 있습니다.",
      },
    ],
    backToChapterId: "ch2-structures-latency",
  },
  {
    slug: "slide-07-persistence-rdb-aof",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 7,
    imagePath: "/images/redis-slides/slide-07.jpg",
    title: "영속성 아키텍처: RDB 스냅샷 vs AOF 로그",
    subtitle:
      "fork() Copy-on-Write와 THP 장애 원리, AOF appendfsync 3가지 정책, 그리고 실무 표준 Hybrid 영속성(RDB + AOF)",
    readingMinutes: 10,
    coreQuestion:
      "인메모리 DB인 Redis가 디스크에 데이터를 남기려 할 때, 왜 RDB 스냅샷과 AOF 로그라는 두 가지 상반된 방식을 모두 제공하고 실무에서는 결국 둘을 합친 Hybrid를 쓸까?",
    conceptCards: [
      {
        label: "SNAPSHOT · RDB",
        title: "RDB (시점 바이너리 덤프)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`BGSAVE` 시 `fork()`로 자식 프로세스를 복제해 그 시점의 메모리를 압축된 단일 바이너리(`dump.rdb`)로 저장합니다.",
        backendImpact:
          "재시작 시 복구 속도가 매우 빠르지만, 마지막 스냅샷 이후 장애 시 수 분치 데이터가 통째로 유실될 수 있습니다.",
      },
      {
        label: "LOG · AOF",
        title: "AOF (Append-Only File)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "모든 쓰기 명령을 RESP 프로토콜 텍스트 그대로 순차 기록하며, `everysec` 정책 기준 최대 1초치 유실만 허용합니다.",
        backendImpact:
          "데이터 내구성은 뛰어나지만 파일이 계속 커져 주기적 `BGREWRITEAOF` 압축이 필요하고 재시작 로딩이 느립니다.",
      },
      {
        label: "KERNEL · COW & THP",
        title: "Copy-on-Write와 THP 스파이크",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`fork()` 직후 부모·자식이 물리 페이지를 공유하다 쓰기가 일어나는 4KB 페이지만 복제하며, THP가 켜지면 2MB 단위로 복제됩니다.",
        backendImpact:
          "쓰기 부하가 큰 상태에서 `BGSAVE`를 돌리면 RAM 사용량이 2배로 튀어 OOMKilled(Exit 137)가 발생할 수 있습니다.",
      },
      {
        label: "BEST PRACTICE · HYBRID",
        title: "Hybrid 영속성 (`aof-use-rdb-preamble yes`)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "AOF Rewrite 시 현재까지 상태를 RDB 바이너리로 앞단에 압축 기록하고, 그 이후 변경 명령만 AOF 로그로 이어 붙입니다.",
        backendImpact:
          "RDB의 빠른 재시작 복구 속도와 AOF의 최대 1초 이내 데이터 안정성을 동시에 확보하는 Redis 4+ 실무 표준입니다.",
      },
    ],
    comparisonTable: {
      title: "RDB vs AOF vs Hybrid 영속성 전략 비교",
      headers: ["비교 항목", "RDB (`BGSAVE`)", "AOF (`appendonly yes`)", "Hybrid (RDB Preamble + AOF)"],
      rows: [
        ["저장 형태", "특정 시점 메모리 바이너리 스냅샷", "모든 쓰기 명령 RESP 로그", "앞부분 RDB 바이너리 + 뒷부분 AOF 증분"],
        ["데이터 유실 위험", "높음 (스냅샷 주기 5~15분 분량)", "매우 낮음 (`everysec`: 1초 / `always`: 0)", "매우 낮음 (`everysec` 기준 최대 1초)"],
        ["서버 재시작 복구 속도", "매우 빠름 (바이너리 직접 로드)", "느림 (수억 개 명령어 재실행)", "빠름 (RDB 베이스 로드 + 짧은 증분 재생)"],
        ["평상시 I/O 부하", "주기적 `fork()` 시점에 몰림", "`everysec` 백그라운드 `fsync` 분산", "안정적 (Rewrite 시 CoW만 주의)"],
        ["주요 장애 포인트", "`fork()` 지연 및 CoW 메모리 2배 증가", "파일 비대화 및 Rewrite 중 `fsync` 경합", "메모리 50~60% 상한 및 THP 해제 필수"],
      ],
    },
    kernelDeepDive: {
      title: "OS 커널 내부로 한 걸음 더: `fork()` 페이지 테이블 복제와 `fsync()` 블로킹",
      lead: "Redis 영속성 장애의 90%는 Redis 코드 자체가 아니라 OS 커널의 `fork()`와 디스크 `fsync()` 상호작용에서 터집니다.",
      points: [
        {
          title: "1. `fork()` 순간의 페이지 테이블 복제 지연과 THP(Transparent Huge Pages) 함정",
          detail:
            "`BGSAVE`나 `BGREWRITEAOF`는 실제 데이터를 복사하진 않지만, 32GB 메모리를 가리키는 **페이지 테이블 자체를 복사**하는 동안 메인 스레드가 수십~수백 ms 멈출 수 있습니다(VM 환경에서 특히 큼). 게다가 리눅스 커널의 THP가 켜져 있으면 기본 페이지 크기가 4KB에서 **2MB(512배)**로 커져, 1바이트 키 하나만 고쳐도 CoW로 2MB 통째가 복사되어 레이턴시 스파이크와 메모리 폭발이 동시에 터집니다.",
        },
        {
          title: "2. `appendfsync everysec`도 메인 스레드를 멈출 수 있다",
          detail:
            "`everysec`는 백그라운드 BIO 스레드가 1초마다 `fsync()`를 호출하므로 평상시엔 논블로킹입니다. 하지만 `BGSAVE`나 `BGREWRITEAOF`가 디스크 대역폭을 점유해 백그라운드 `fsync()`가 **2초 이상 완료되지 못하면**, Redis 메인 스레드는 데이터 안전을 위해 다음 `write()`를 막아 버립니다. 이를 막으려면 `no-appendfsync-on-rewrite yes`를 켜 Rewrite 중 `fsync()` 경합을 피합니다(최대 30초 유실 감수 트레이드오프).",
        },
        {
          title: "3. Replica에서만 백업(Diskless Replication & RDB Offload)",
          detail:
            "쓰기 트래픽이 극심한 Master에서는 아예 RDB 저장을 끄고 Replica 노드에서만 영속화/백업을 돌리거나, `repl-diskless-sync yes`로 Master가 디스크에 RDB를 쓰지 않고 소켓 스트림으로 곧장 Replica에 쏘아 디스크 I/O 병목을 우회할 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "운영 Linux 커널 튜닝(THP 비활성화, Overcommit) 및 영속성 상태 점검",
      language: "bash",
      code: `# 1. Linux 호스트 커널 필수 설정 (CoW fork 실패 및 지연 스파이크 방지)
# fork() 시 커널이 가상 메모리 2배 확보 가능 여부 체크로 거절하는 현상 방지
sysctl -w vm.overcommit_memory=1
# Transparent Huge Pages 비활성화 (CoW 2MB 페이지 복사 폭증 차단)
echo never > /sys/kernel/mm/transparent_hugepage/enabled

# 2. Redis Hybrid 영속성 활성화 및 상태 확인
redis-cli CONFIG SET appendonly yes
redis-cli CONFIG SET aof-use-rdb-preamble yes
redis-cli INFO persistence | grep -E "rdb_last_bgsave_status|aof_enabled|aof_last_rewrite_time_sec|rdb_last_cow_size"`,
      explanation:
        "`vm.overcommit_memory=1`이 빠져 있으면 물리 RAM이 16GB이고 Redis가 9GB를 쓰는 상황에서 `BGSAVE`를 시도할 때 리눅스가 `Cannot allocate memory`로 `fork()`를 거부해 백업이 계속 실패합니다. `rdb_last_cow_size` 지표로 실제 `fork` 중 복사된 CoW 메모리 크기를 상시 추적하세요.",
    },
    realWorldSystems: {
      title: "서비스 특성별 영속성 아키텍처 선택",
      headers: ["워크로드 유형", "권장 영속성 설정", "이유"],
      rows: [
        ["순수 조회 캐시 (DB가 원본 보유)", "RDB/AOF 모두 비활성화 (`save \"\"`)", "디스크 I/O, `fork()` CoW 지연 및 2배 메모리 예비분 불필요"],
        ["세션/장바구니/리더보드", "Hybrid (`appendonly yes`, `everysec`, `preamble yes`)", "최대 1초 내구성 + 재시작 시 빠른 RDB 로딩"],
        ["분산 락 / 정산 직전 버퍼", "AOF `always` (또는 RDB+AOF + `WAIT`)", "단 1건의 락 상태나 트랜잭션 로그 유실도 허용 불가"],
      ],
    },
    deepRecalls: [
      {
        question:
          "16GB RAM을 가진 서버에서 Redis `maxmemory`를 14GB로 꽉 채워 운영 중인데, 새벽 3시 자동 RDB 백업(`BGSAVE`)이 돌 때마다 파드가 OOMKilled로 죽거나 `fork()` 에러가 납니다. 왜 14GB < 16GB인데도 메모리 부족이 발생할까요?",
        hint: "부모 프로세스와 자식 프로세스가 메모리를 공유하다가 쓰기 트래픽이 들어올 때 발생하는 커널 동작을 계산해 보세요.",
        answer:
          "`BGSAVE`는 `fork()`로 자식 프로세스를 띄워 RDB를 씁니다. 백업이 진행되는 수 분 동안 메인 프로세스에 키 수정/추가/삭제가 발생하면 **Copy-on-Write(CoW)**로 수정된 페이지가 새로 복제되어 최대 14GB + α의 물리 메모리가 필요합니다. 16GB 한도를 넘기면 커널 OOM Killer가 프로세스를 사살합니다.",
        backendTakeaway:
          "영속성(`BGSAVE` / AOF Rewrite)을 쓰는 Redis는 쓰기 비율을 고려해 `maxmemory`를 호스트 물리 RAM의 **50~65%** 선으로 제한해야 안전합니다.",
      },
      {
        question:
          "실무에서 AOF만 단독으로 쓰지 않고 `aof-use-rdb-preamble yes`(Hybrid)를 기본으로 켜는 이유는 장애 복구 시나리오에서 어떤 차이를 만드나요?",
        hint: "운영 6개월 동안 하루 1,000만 건씩 쓰기가 일어난 Redis가 재시작될 때 AOF 파일만 읽는 상황을 상상해 보세요.",
        answer:
          "순수 AOF 파일은 10GB짜리 데이터를 복구할 때 수천만 줄의 RESP 명령어를 처음부터 끝까지 재파싱·재실행해야 해서 서버 기동에 수 분~수십 분이 걸립니다. Hybrid 모드는 Rewrite 시점까지의 스냅샷을 RDB 바이너리 프리앰블로 압축해 두므로 메모리 적재가 수 초~수십 초로 단축되면서도 마지막 Rewrite 이후 변경분은 AOF로 보존합니다.",
        backendTakeaway:
          "대용량 상태 저장용 Redis에서는 빠른 MTTR(평균 복구 시간)을 위해 Hybrid 영속성이 사실상 표준입니다.",
      },
    ],
    backToChapterId: "ch3-persistence-ha-cluster",
  },
  {
    slug: "slide-08-sentinel-quorum-failover",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 8,
    imagePath: "/images/redis-slides/slide-08.jpg",
    title: "고가용성 1: Sentinel Quorum과 Failover 프로세스",
    subtitle:
      "Gossip 모니터링 → SDOWN(주관적 다운) → ODOWN(Quorum 합의) → 리더 선출 및 Replica 승격 → 클라이언트 트래픽 전환까지",
    readingMinutes: 9,
    coreQuestion:
      "마스터 노드가 죽었을 때 단 한 대의 감시자가 섣불리 장애 조치를 하면 네트워크 순단만으로도 마스터가 둘로 갈라집니다(Split-Brain). Sentinel은 어떤 다단계 합의로 오탐을 걸러내고, 그래도 남는 비동기 복제 유실은 어떻게 다룰까?",
    conceptCards: [
      {
        label: "MONITOR · GOSSIP",
        title: "지속적 모니터링 & Pub/Sub 디스커버리",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "홀수 대(3대 이상)의 Sentinel이 1초마다 Master/Replica에 `PING`을 보내고, `__sentinel__:hello` 채널로 서로의 존재를 자동 탐색합니다.",
        backendImpact:
          "별도 중앙 레지스트리 없이도 Sentinel 노드들끼리 실시간 클러스터 토폴로지 뷰를 공유합니다.",
      },
      {
        label: "STAGE 1 · SDOWN",
        title: "주관적 다운 판정 (SDOWN)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "개별 Sentinel 1대가 `down-after-milliseconds` 동안 마스터로부터 유효한 응답을 받지 못했을 때 로컬에서 내리는 잠정 판정입니다.",
        backendImpact:
          "Sentinel 1대의 일시적 네트워크 단절만으로는 절대 Failover를 발동하지 않아 오탐(False Positive)을 막습니다.",
      },
      {
        label: "STAGE 2 · ODOWN",
        title: "객관적 다운 합의 (ODOWN & Quorum)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Sentinel들이 `SENTINEL is-master-down-by-addr`로 의견을 물어 설정된 `quorum`(예: 3대 중 2대) 이상 동의하면 장애를 확정합니다.",
        backendImpact:
          "`quorum`은 ODOWN 판정 정족수이고, 실제 Failover 리더 Sentinel 선출에는 전체 Sentinel의 과반수(Majority) 투표가 필요합니다.",
      },
      {
        label: "STAGE 3 · PROMOTION",
        title: "Replica 승격 & `WAIT` 정합성 보완",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "리더 Sentinel이 우선순위·복제 오프셋(`PSYNC`)이 가장 최신인 Replica를 골라 `REPLICAOF NO ONE`으로 마스터 승격 후 클라이언트에 통지합니다.",
        backendImpact:
          "비동기 복제 특성상 Failover 순간 최근 쓰기 유실 가능성이 있어, 중요 트랜잭션은 `WAIT`나 `min-replicas-to-write`로 보완합니다.",
      },
    ],
    comparisonTable: {
      title: "Redis Sentinel 토폴로지 파라미터 구분: Quorum vs Majority",
      headers: ["항목", "Quorum (`sentinel monitor ... <quorum>`)", "Majority (과반수 투표)"],
      rows: [
        ["역할", "마스터가 정말 죽었는지(`ODOWN`) 합의하는 정족수", "실제 Failover를 실행할 리더 Sentinel을 뽑는 정족수"],
        ["값 결정 방식", "운영자가 설정 (보통 `N/2 + 1` 권장)", "알려진 전체 Sentinel 수 기준 자동 계산 (`floor(N/2) + 1`)"],
        ["3대 구성 시 예시", "`quorum = 2` 설정 시 2대가 동의하면 ODOWN", "2대 이상 투표해야 리더 선출 및 승격 진행"],
        ["1대 장애 시 동작", "남은 2대로 ODOWN 및 Failover 모두 정상 가능", "2대 살아있으므로 정상 작동 (2대만 띄우면 1대 다운 시 불가!)"],
      ],
    },
    kernelDeepDive: {
      title: "고가용성 내부로 한 걸음 더: Replica 선정 기준과 Split-Brain 유실 경로",
      lead: "Failover가 성공했더라도 클라이언트가 옛 마스터에 계속 쓰거나, 복제가 덜 된 Replica가 승격되면 조용한 데이터 유실이 발생합니다.",
      points: [
        {
          title: "1. 리더 Sentinel이 새 마스터(Replica)를 고르는 4단계 우선순위",
          detail:
            "① 최근 5초 이내 응답이 끊겼거나 마스터와 오래 단절된 Replica 제외 → ② `replica-priority` 값이 낮은(0은 승격 제외) 노드 우선 → ③ **가장 큰 복제 오프셋(`master_repl_offset`)**을 가진(데이터를 가장 많이 받아온) 노드 선택 → ④ 오프셋까지 같다면 `runid` 사전순으로 결정합니다.",
        },
        {
          title: "2. 네트워크 파티션(Split-Brain) 시 데이터 증발 시나리오",
          detail:
            "클라이언트와 옛 Master가 같은 AZ에 고립되고, Replica와 Sentinel 과반수가 다른 AZ에 있을 때 Sentinel은 ODOWN을 선포하고 Replica를 새 Master로 승격시킵니다. 이때 클라이언트는 옛 Master로 10초간 쓰기를 계속할 수 있고, 파티션이 복구되어 옛 Master가 새 Master의 Replica로 강등(`PSYNC`)되는 순간 그 10초 동안 옛 Master에 기록된 데이터는 **전부 덮어씌워져 증발**합니다.",
        },
        {
          title: "3. `min-replicas-to-write`와 `WAIT`의 한계 이해",
          detail:
            "`min-replicas-to-write 1`과 `min-replicas-max-lag 10`을 켜면, 10초 이상 복제 연결이 끊긴 고립 마스터가 스스로 쓰기 요청을 거부해 Split-Brain 유실을 최대 10초 이내로 제한합니다. 또한 `WAIT 1 500` 명령은 최소 1개 Replica가 쓰기를 ACK할 때까지 최대 500ms 대기하게 하지만, 승격 타이밍에 따라 여전히 완전한 동기식 강합의(Raft/Paxos)는 아님을 인지해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Sentinel Quorum 구성 및 Split-Brain 방어 설정",
      language: "yaml",
      code: `# sentinel.conf (3대 Sentinel 호스트에 동일 구성, 각 다른 AZ 배치 권장)
# 마스터 이름: mymaster, IP: 10.0.1.10, 포트: 6379, Quorum: 2
sentinel monitor mymaster 10.0.1.10 6379 2
sentinel down-after-milliseconds mymaster 5000   # 5초 무응답 시 SDOWN
sentinel failover-timeout mymaster 60000         # Failover 제한 시간 60초
sentinel parallel-syncs mymaster 1               # 승격 후 한 번에 1대씩만 재동기화

# redis.conf (Master 노드 측 Split-Brain 유실 방어)
min-replicas-to-write: 1
min-replicas-max-lag: 5`,
      explanation:
        "애플리케이션 클라이언트(Spring Lettuce, Jedis 등)는 Redis 노드 IP를 직접 박지 않고 **Sentinel 주소 목록(3대)**을 넘겨야 합니다. Failover 시 클라이언트가 Sentinel에 새 마스터 주소를 질의(`SENTINEL get-master-addr-by-name mymaster`)하고 기존 커넥션을 끊고 재연결합니다.",
    },
    realWorldSystems: {
      title: "고가용성 구성 방식별 트레이드오프",
      headers: ["구성 모델", "자동 Failover", "쓰기 수평 확장", "적합한 규모"],
      rows: [
        ["단일 Master + Replica (Sentinel 없음)", "불가 (수동 승격)", "불가 (단일 마스터)", "개발/테스트 환경 또는 유실 무관 보조 캐시"],
        ["Master + Replica + Sentinel (3대+)", "가능 (수 초~수십 초)", "불가 (Replica 읽기 분산만 가능)", "단일 노드 RAM(수십 GB) 내로 들어오는 대부분 서비스"],
        ["Redis Cluster (3+ 샤드, 각 Replica)", "자체 내장 (Gossip 기반)", "가능 (16,384 슬롯 샤딩)", "메모리 100GB+ 이상 또는 초당 수십만 쓰기 확장 필요 시"],
      ],
    },
    deepRecalls: [
      {
        question:
          "비용을 아끼려고 Sentinel을 2대만 띄우고 `quorum = 1`로 설정했습니다. 마스터가 죽었을 때 자동 Failover가 정상 작동할까요?",
        hint: "ODOWN 판정(`quorum`)과 리더 선출(Majority) 두 단계 중 어디에서 걸리는지 계산해 보세요.",
        answer:
          "Sentinel 2대 중 1대가 살아있을 때, 만약 마스터와 함께 같은 서버실의 Sentinel 1대도 같이 죽었다면 남은 Sentinel은 1대뿐입니다. `quorum = 1`이라 ODOWN 판정은 내리지만, **리더 Sentinel 선출은 전체 Sentinel(2대)의 과반수(Majority = 2표)**가 필요하므로 투표가 통과되지 않아 Failover가 영영 실행되지 않습니다.",
        backendTakeaway:
          "Sentinel은 반드시 **최소 3대 이상 홀수**로, 그리고 Redis Master와 **물리적으로 분리된 가용 영역(AZ)/노드**에 분산 배치해야 합니다.",
      },
      {
        question:
          "Sentinel 환경에서 Read-Only 부하를 줄이려고 Replica로 읽기 트래픽을 분산(`ReadFrom.REPLICA_PREFERRED`)했습니다. 이때 주의해야 할 정합성 현상 2가지는 무엇일까요?",
        hint: "복제 방식(비동기)과 만료 키 처리 또는 쓰기 직후 읽기를 떠올려 보세요.",
        answer:
          "첫째, 비동기 복제 지연(Replication Lag) 때문에 **방금 마스터에 쓴 값을 Replica에서 읽었을 때 이전 값이나 `nil`이 보이는(Read-Your-Writes 깨짐)** 현상이 생깁니다. 둘째, Failover 중 Replica가 새 마스터로 승격되거나 재동기화(`full resync`)될 때 읽기 요청이 일시 실패할 수 있습니다.",
        backendTakeaway:
          "사용자 방금 쓴 세션·결제 상태 조회는 Master에서 읽고, 랭킹·상품 목록 같은 최종 일관성(Eventual Consistency) 허용 데이터만 Replica로 분산합니다.",
      },
    ],
    backToChapterId: "ch3-persistence-ha-cluster",
  },
  {
    slug: "slide-09-cluster-hash-slots",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 9,
    imagePath: "/images/redis-slides/slide-09.jpg",
    title: "고가용성 2: 수평 확장을 위한 Redis Cluster 샤딩",
    subtitle:
      "16,384개 해시 슬롯(CRC16 % 16384) 분산 토폴로지, 프록시 없는 MOVED/ASK 리다이렉션, 그리고 다중 키 원자성을 위한 Hash Tag",
    readingMinutes: 10,
    coreQuestion:
      "단일 Redis 마스터의 메모리와 CPU(싱글 스레드) 한계에 부딪혔을 때, Redis Cluster는 왜 Consistent Hashing 대신 고정된 '16,384개 해시 슬롯' 방식을 택했고, 여러 키를 한 번에 다루는 연산에는 어떤 제약이 따를까?",
    conceptCards: [
      {
        label: "SHARDING · 16384 SLOTS",
        title: "CRC16(key) % 16384 해시 슬롯",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "전체 키 공간을 16,384개 논리 슬롯으로 쪼개 여러 마스터 노드(예: A 0~5460, B 5461~10922, C 10923~16383)에 나눠 할당합니다.",
        backendImpact:
          "마스터 노드를 추가하거나 뺄 때 키 전체를 재해싱하지 않고 슬롯 단위(`MIGRATING`/`IMPORTING`)로만 데이터를 옮기면 됩니다.",
      },
      {
        label: "ROUTING · SMART CLIENT",
        title: "프록시 없는 `MOVED` / `ASK` 리다이렉션",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "중앙 라우터 프록시 없이 클라이언트가 슬롯 맵을 캐싱해 직접 노드에 쏘고, 틀리면 `MOVED <slot> <ip:port>` 응답을 받아 맵을 갱신합니다.",
        backendImpact:
          "프록시 홉(Hop) 지연이 없어 초저지연을 유지하지만, 클라이언트 측에 주기적 토폴로지 리프레시 설정이 필수입니다.",
      },
      {
        label: "MULTI-KEY · HASH TAG",
        title: "Hash Tag (`{tag}`) 동일 슬롯 강제 배치",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "키 이름에 중괄호 `{...}`가 있으면 전체 키가 아니라 첫 번째 중괄호 안의 문자열만 `CRC16` 계산에 사용합니다.",
        backendImpact:
          "`{user123}.profile`과 `{user123}.cart`를 같은 샤드에 묶어 `MGET`·`MULTI`·Lua Script의 `CROSSSLOT` 에러를 피할 수 있습니다.",
      },
      {
        label: "HA · GOSSIP",
        title: "내장 고가용성 (Master-Replica + Cluster Bus)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Sentinel을 따로 띄우지 않아도 각 마스터가 10000+포트 Cluster Bus Gossip으로 서로를 감시하고 마스터 장애 시 Replica를 자동 승격합니다.",
        backendImpact:
          "최소 3마스터 + 3레플리카(6노드) 구성이 권장되며, 과반수 마스터가 죽으면 전체 클러스터가 `CLUSTERDOWN` 상태가 됩니다.",
      },
    ],
    comparisonTable: {
      title: "Cluster 리다이렉션 응답: MOVED vs ASK",
      headers: ["구분", "`MOVED` 에러", "`ASK` 에러"],
      rows: [
        ["발생 시점", "해당 슬롯 소유권이 **이미 영구적으로** 다른 노드로 넘어간 상태", "리샤딩(`MIGRATING`/`IMPORTING`)으로 슬롯이 **이동 중인 과도기**"],
        ["클라이언트 행동", "로컬 슬롯 맵 캐시를 새 노드로 **영구 업데이트** 후 재요청", "로컬 슬롯 맵은 바꾸지 않고, 이번 1회만 `ASKING` 명령과 함께 새 노드로 전송"],
        ["실무 영향", "토폴로지 변경 직후 1회 발생 후 정상화", "슬롯 마이그레이션 중 일부 키에만 일시 발생"],
      ],
    },
    kernelDeepDive: {
      title: "클러스터 설계 내부로 한 걸음 더: 왜 슬롯이 하필 16,384(`2^14`)개일까?",
      lead: "Redis 창시자 Salvatore Sanfilippo(antirez)가 직접 밝힌 16,384라는 숫자의 비밀과, Hash Tag 남용 시 터지는 핫 샤드 문제를 짚어봅니다.",
      points: [
        {
          title: "1. 65,536 대신 16,384를 고른 이유: Gossip 하트비트 패킷 크기",
          detail:
            "Cluster의 모든 노드는 매초 다른 노드들과 Gossip 하트비트 패킷을 주고받는데, 이 패킷 헤더 안에 각 노드가 자기가 맡은 슬롯을 표시하는 **비트맵(Bitmap)**을 실어 보냅니다. 슬롯이 `65,536`개면 비트맵만 `8KB`가 되어 노드 수가 늘수록 네트워크 대역폭이 낭비되지만, `16,384`개면 **`2KB`**로 줄어듭니다. 또한 실무 Redis Cluster는 보통 최대 1,000개 마스터 노드 이하로 운영하므로 16,384 슬롯으로도 충분히 균등 분산됩니다.",
        },
        {
          title: "2. Hash Tag 남용이 부르는 데이터 스큐(Hot Shard) 장애",
          detail:
            "`CROSSSLOT`을 피하려고 `{common}:item:1`, `{common}:item:2`처럼 모든 키에 같은 Hash Tag를 붙이면 수백만 개 키가 단 1개의 해시 슬롯(그리고 단 1대의 마스터 노드)에 몰립니다. 샤딩을 했는데도 1번 마스터만 CPU 100%와 OOM으로 죽고 나머지 5개 노드는 놀게 되므로, Hash Tag는 반드시 카디널리티가 높은 엔티티 ID(예: `{userId}`, `{orderId}`)에만 좁게 써야 합니다.",
        },
        {
          title: "3. Lettuce 클러스터 토폴로지 리프레시 누락 장애",
          detail:
            "Java Spring Boot의 기본 클라이언트 Lettuce는 Cluster Failover나 리샤딩이 일어났을 때 **주기적/적응형 토폴로지 리프레시(`ClusterTopologyRefreshOptions`)**를 켜 두지 않으면 옛 마스터로 계속 요청을 보내 `MOVED` 폭탄이나 타임아웃을 냅니다. 운영 환경에서는 `enableAllAdaptiveRefreshTriggers()`와 주기적 리프레시를 반드시 활성화해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Hash Tag 슬롯 확인 및 Spring Lettuce Cluster 토폴로지 리프레시 설정",
      language: "java",
      code: `// 1. CLI로 두 키의 해시 슬롯 일치 여부 검증
// redis-cli CLUSTER KEYSLOT "{user:777}:profile"  -> 예: 9182
// redis-cli CLUSTER KEYSLOT "{user:777}:session"  -> 동일하게 9182 (MGET/Lua 가능)

// 2. Spring Boot Lettuce: Failover/리샤딩 시 자동 토폴로지 갱신 필수 설정
ClusterTopologyRefreshOptions topologyRefreshOptions = ClusterTopologyRefreshOptions.builder()
    .enablePeriodicRefresh(Duration.ofSeconds(30))
    .enableAllAdaptiveRefreshTriggers() // MOVED, ASK, PERSISTENT_RECONNECTS 감지 시 즉시 갱신
    .build();

ClusterClientOptions clientOptions = ClusterClientOptions.builder()
    .topologyRefreshOptions(topologyRefreshOptions)
    .validateClusterNodeMembership(false)
    .build();`,
      explanation:
        "클러스터 환경에서 `MGET`이나 Lua Script가 꼭 필요하다면 키 설계 단계부터 `{엔티티ID}` Hash Tag를 규칙화해야 하며, 클라이언트 드라이버에는 `MOVED`·연결 끊김 이벤트를 감지해 즉시 슬롯 맵을 다시 받아오는 Adaptive Refresh 설정을 켜야 무중단 Failover가 완성됩니다.",
    },
    realWorldSystems: {
      title: "샤딩 아키텍처 대안 비교",
      headers: ["아키텍처", "라우팅 주체", "장점 / 단점"],
      rows: [
        ["Redis Cluster", "스마트 클라이언트 (Lettuce, go-redis)", "프록시 병목 없음 / 다중 키 연산 시 Hash Tag 제약"],
        ["Twemproxy / Envoy Proxy", "중간 L7 프록시", "클라이언트는 단일 노드처럼 사용 / 프록시 홉 추가 및 일부 명령 제한"],
        ["AWS ElastiCache (Cluster Mode Enabled)", "Redis Cluster 호환", "관리형 슬롯 리밸런싱·AZ 분산 / 노드 타입 스케일업 비용"],
      ],
    },
    deepRecalls: [
      {
        question:
          "단일 Redis에서 잘 쓰던 `MGET key1 key2 key3`과 `FLUSHDB` 파이프라인 배치를 Redis Cluster로 옮겼더니 `CROSSSLOT` 에러가 터지거나 일부 노드만 비워집니다. 왜 이런 현상이 일어나며 어떻게 고쳐야 할까요?",
        hint: "키들이 서로 다른 마스터 노드에 분산되어 있다는 전제에서 다중 키 명령이 어떻게 처리되는지 생각해 보세요.",
        answer:
          "Redis Cluster는 샤드 간 분산 트랜잭션(2PC)을 지원하지 않으므로 하나의 명령·Lua 스크립트에 포함된 모든 키가 반드시 **동일한 해시 슬롯**에 있어야 합니다. 서로 다른 슬롯의 키를 `MGET`으로 넘기면 `CROSSSLOT` 에러가 발생합니다. 함께 묶어야 하는 키는 `{공통태그}` Hash Tag로 묶거나, 독립 키들의 대량 조회는 슬롯별로 그룹핑해 각 샤드에 비동기 병렬 요청(`CompletableFuture` 등)으로 쪼개 날려야 합니다.",
        backendTakeaway:
          "Cluster 도입 전 코드베이스에서 `MGET`, `DEL k1 k2`, `MULTI`, Lua Script가 여러 키를 동시에 만지는지 전수 점검해야 합니다.",
      },
      {
        question:
          "3개의 마스터 + 3개의 레플리카로 구성된 Redis Cluster에서, 마스터 1대와 그 마스터의 레플리카 1대가 동시에 전원 장애로 꺼졌습니다(총 1/3 슬롯 소실). 나머지 2개 마스터 노드는 정상인데 클러스터가 모든 쓰기 요청에 `CLUSTERDOWN` 에러를 뱉는 이유는 무엇일까요?",
        hint: "`cluster-require-full-coverage` 기본 설정을 떠올려 보세요.",
        answer:
          "기본 설정인 `cluster-require-full-coverage yes` 때문에 전체 **16,384개 슬롯 중 단 1개라도 담당 노드가 없으면** 클러스터 전체가 안전을 위해 서비스(`CLUSTERDOWN`)를 중단하기 때문입니다. 만약 순수 캐시 용도라 일부 슬롯이 죽더라도 나머지 살아있는 샤드만이라도 정상 응답하게 하려면 `cluster-require-full-coverage no`로 설정해야 합니다.",
        backendTakeaway:
          "캐시 전용 Redis Cluster에서는 부분 가용성 확보를 위해 `cluster-require-full-coverage no` 설정 여부를 반드시 검토합니다.",
      },
    ],
    backToChapterId: "ch3-persistence-ha-cluster",
  },
  {
    slug: "slide-10-maxmemory-eviction-approx",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 10,
    imagePath: "/images/redis-slides/slide-10.jpg",
    title: "메모리 관리: Maxmemory와 방출(Eviction) 정책",
    subtitle:
      "allkeys vs volatile 방출 결정 트리, 엄격한 LRU/LFU 대신 maxmemory-samples=5 근사치 알고리즘을 쓰는 이유",
    readingMinutes: 8,
    coreQuestion:
      "메모리가 가득 찼을 때 교과서적인 완벽한 LRU(Doubly Linked List)를 구현할 수도 있었을 텐데, Redis는 왜 5개 키만 무작위로 뽑아 비교하는 '근사치(Approximation) 알고리즘'을 택했을까?",
    conceptCards: [
      {
        label: "TRIGGER · LIMIT",
        title: "`maxmemory` 임계치 & `noeviction`",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "데이터 메모리가 `maxmemory`에 도달하면 정책에 따라 기존 키를 지워 공간을 확보하거나(`allkeys`/`volatile`), 쓰기 에러를 반환(`noeviction`)합니다.",
        backendImpact:
          "데이터 유실이 절대 안 되는 큐·분산 락 Redis에는 `noeviction`을, 캐시 Redis에는 `allkeys-lru`/`allkeys-lfu`를 둡니다.",
      },
      {
        label: "SCOPE · ALLKEYS VS VOLATILE",
        title: "방출 대상 범위 (`allkeys` vs `volatile`)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`allkeys`는 모든 키를 후보로 삼고, `volatile`은 TTL(만료 시간)이 설정된 키만 골라 방출합니다.",
        backendImpact:
          "`volatile-lru`를 쓰는데 실수로 TTL을 안 건 키가 쌓이면 방출할 키가 없어 결국 `noeviction`처럼 OOM 에러가 터집니다.",
      },
      {
        label: "POLICY · LRU VS LFU",
        title: "최근 사용(LRU) vs 사용 빈도(LFU)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`redisObject`의 동일한 24비트 `lru` 필드를 재활용해 LRU(최종 접근 시각) 또는 LFU(Morris Counter 기반 감쇠 빈도)를 기록합니다.",
        backendImpact:
          "한 번씩만 스쳐 가는 배치 스캔 트래픽이 인기 캐시를 밀어내는(Cache Pollution) 워크로드에서는 LFU가 훨씬 높은 히트율을 지킵니다.",
      },
      {
        label: "ALGORITHM · SAMPLING",
        title: "랜덤 샘플링 근사 (`maxmemory-samples 5`)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "전체 키를 정렬해 두지 않고, 방출이 필요할 때마다 무작위 5개 키를 뽑아 그중 가장 오래된/적게 쓰인 키를 제거합니다.",
        backendImpact:
          "키마다 이전/다음 포인터(16바이트 × 수천만 개)를 유지할 메모리를 통째로 아끼면서도 실제 LRU와 거의 같은 방출 품질을 얻습니다.",
      },
    ],
    comparisonTable: {
      title: "Redis 8가지 maxmemory-policy 실무 선택 기준",
      headers: ["정책명", "대상 키", "선정 기준", "실무 권장 상황"],
      rows: [
        ["`noeviction` (기본값)", "방출 안 함", "쓰기 거부(OOM Error 반환)", "분산 락, Streams 큐, 절대 지워지면 안 되는 원본 데이터"],
        ["`allkeys-lru`", "모든 키", "가장 오래 참조되지 않은 키", "일반적인 순수 캐시 서버 (가장 무난한 기본 캐시 전략)"],
        ["`allkeys-lfu`", "모든 키", "접근 빈도가 가장 낮은 키", "파레토 법칙이 뚜렷한 핫 키워드/인기 상품 캐시 (스캔 오염 방어)"],
        ["`volatile-lru` / `volatile-lfu`", "TTL 있는 키만", "LRU / LFU", "영구 키와 임시 캐시가 같은 인스턴스에 공존할 때(비권장, 분리 추천)"],
        ["`volatile-ttl`", "TTL 있는 키만", "남은 TTL이 가장 짧은 키", "곧 어차피 만료될 세션/임시 데이터를 우선 정리할 때"],
        ["`allkeys-random` / `volatile-random`", "전체 / TTL 키", "무작위", "접근 분포가 완전 균일하거나 비교 오버헤드조차 극단적으로 줄일 때"],
      ],
    },
    kernelDeepDive: {
      title: "알고리즘 내부로 한 걸음 더: 24비트 LFU의 Morris Counter와 Eviction Pool",
      lead: "Redis는 단지 5개를 뽑아 버리고 끝내지 않고, 이전 샘플링에서 살아남은 후보군을 재활용해 적은 샘플 수로도 정확도를 끌어올립니다.",
      points: [
        {
          title: "1. Eviction Pool(16개 후보 풀)로 5개 샘플링의 정확도 보완",
          detail:
            "Redis 3.0 이후 도입된 Eviction Pool은 크기 16짜리 후보 배열을 유지합니다. 매번 무작위 5개를 뽑았을 때 이전 풀에 남아 있던 더 오래된 키와 함께 정렬해 가장 idle 시간이 긴 키 1개를 방출하고 나머지는 풀에 남겨 둡니다. 덕분에 `maxmemory-samples=5`만 써도 이론적 100% 엄격한 LRU에 매우 근접한 결과를 냅니다.",
        },
        {
          title: "2. 24비트에 시간과 빈도를 다 우겨 넣은 LFU 인코딩",
          detail:
            "LFU 모드에서는 24비트 `lru` 필드를 **`16비트 ldt(마지막 감쇠 시각, 분 단위) + 8비트 logc(접근 빈도 카운터)`**로 쪼개 씁니다. 8비트(0~255)로 수백만 번의 접근을 표현하기 위해 확률적 로그 카운터(Morris Counter)를 쓰며, 일정 시간(`lfu-decay-time`) 동안 안 쓰이면 카운터를 서서히 깎아 옛날에 인기 있던 키가 영원히 눌러앉는 현상도 막습니다.",
        },
        {
          title: "3. Active Expire(능동 만료)와 Lazy Expire(수동 만료)의 역할",
          detail:
            "TTL이 지난 키가 곧바로 메모리에서 사라지는 것은 아닙니다. 누군가 그 키를 조회할 때 만료를 확인하고 지우는 **Lazy Expire**와, `serverCron`이 주기적으로 TTL 키 중 20개를 샘플링해 만료 비율이 25%를 넘으면 반복 삭제하는 **Active Expire**가 함께 돌며 만료된 키가 메모리를 점유하지 않도록 청소합니다.",
        },
      ],
    },
    codeExample: {
      title: "캐시 전용 Redis maxmemory 및 LFU 샘플링 튜닝 예시",
      language: "yaml",
      code: `# redis.conf (고트래픽 상품/피드 캐시 노드)
maxmemory: "12gb"                 # 물리 RAM 20~24GB 기준 여유분 확보
maxmemory-policy: "allkeys-lfu"   # 스캔성 저빈도 키가 핫 키를 밀어내지 않도록 LFU 채택
maxmemory-samples: 10             # 기본값 5 -> 10으로 높여 방출 정밀도 향상 (CPU 약간 증가)
lfu-log-factor: 10                # 접근 빈도 카운터 포화 속도 조절
lfu-decay-time: 1                 # 1분 미접근 시 빈도 카운터 점진적 감소`,
      explanation:
        "배치 잡이 전체 상품을 한 번 훑으며 캐시를 채우는 환경에서 `allkeys-lru`를 쓰면 방금 들어온 비인기 상품들이 정작 초당 수천 번 조회되는 메인 인기 키를 밀어내 버립니다. 이때 `allkeys-lfu`로 바꾸면 히트율 하락을 크게 줄일 수 있습니다.",
    },
    realWorldSystems: {
      title: "실무 워크로드별 Eviction 정책 오용 사례와 개선",
      headers: ["장애 사례", "잘못된 설정", "해결 방안"],
      rows: [
        ["배치 조회 직후 메인 페이지 캐시 히트율 90%→40% 급락", "`allkeys-lru` 사용", "`allkeys-lfu`로 전환해 고빈도 핫 키 보호"],
        ["세션 Redis가 갑자기 `OOM command not allowed` 에러", "`volatile-lru`인데 일부 키에 `TTL` 누락", "모든 캐시 키에 TTL 강제 또는 `allkeys-lru` 적용"],
        ["분산 락 키가 트래픽 폭주 시 사라져 중복 결제 발생", "캐시와 같은 인스턴스에 `allkeys-lru` 적용", "락 전용 인스턴스 분리 후 `noeviction` 고정"],
      ],
    },
    deepRecalls: [
      {
        question:
          "`maxmemory`가 4GB로 설정된 캐시 서버에서 `allkeys-lru` 대신 `volatile-lru`를 선택했습니다. 어느 날 애플리케이션 버그로 신규 저장되는 키의 60%에 `EXPIRE`가 빠진 채 들어가기 시작하면 결국 어떤 장애가 터질까요?",
        hint: "`volatile-lru`가 지울 수 있는 키의 조건과 TTL 없는 키가 4GB를 다 채운 순간을 생각해 보세요.",
        answer:
          "`volatile-lru`는 만료 시간(TTL)이 있는 키만 방출할 수 있습니다. TTL 없는 키가 누적되어 4GB를 모두 채워 버리면 더 이상 방출할 대상이 하나도 남지 않게 되어, 사실상 `noeviction`처럼 모든 신규 쓰기 명령(`SET`, `HSET` 등)이 `OOM command not allowed` 에러를 뱉으며 장애로 이어집니다.",
        backendTakeaway:
          "순수 캐시 서버는 개발자 실수로 TTL이 누락되더라도 서버가 멈추지 않도록 **`allkeys-lru` 또는 `allkeys-lfu`**를 기본값으로 두는 것이 안전합니다.",
      },
      {
        question:
          "Redis가 모든 키를 정확히 순서대로 연결 리스트에 줄 세우는 엄격한(Exact) LRU를 포기하고 `maxmemory-samples=5` 근사 방식을 고집하는 가장 큰 두 가지 자원은 무엇일까요?",
        hint: "이중 연결 리스트 노드가 추가로 요구하는 바이트 수와, 모든 `GET` 요청마다 리스트 노드를 떼어 맨 앞으로 옮길 때의 비용을 떠올려 보세요.",
        answer:
          "첫째는 **메모리**입니다. 키가 1억 개일 때 이중 연결 리스트의 `prev`/`next` 포인터(16B)만으로도 **1.6GB**의 순수 오버헤드가 생깁니다. 둘째는 **CPU/캐시 효율**입니다. 모든 읽기(`GET`)마다 포인터를 뜯어 헤드로 옮기는 쓰기 작업을 하면 싱글 스레드 처리량이 떨어집니다.",
        backendTakeaway:
          "`redisObject` 헤더의 24비트만 써서 5개 샘플링으로 근사하는 설계는 메모리와 속도를 최우선으로 둔 엔지니어링 트레이드오프입니다.",
      },
    ],
    backToChapterId: "ch4-eviction-production",
  },
  {
    slug: "slide-11-cache-stampede-defense",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 11,
    imagePath: "/images/redis-slides/slide-11.jpg",
    title: "실무 운영 패턴 1: 캐시 스탬피드(Thundering Herd) 방어",
    subtitle:
      "TTL 만료 순간 DB 커넥션 풀이 고갈되는 Cache Stampede 메커니즘과 Mutex Lock vs 확률적 조기 만료(PER + Jitter) 비교",
    readingMinutes: 9,
    coreQuestion:
      "평소에는 캐시 히트율 99.9%로 평온하던 서비스가, 왜 인기 키의 TTL이 만료되는 딱 0.5초 사이에 DB CPU 100%와 커넥션 고갈로 연쇄 다운될까? 그리고 Mutex 락과 확률적 조기 만료(PER) 중 무엇을 골라야 할까?",
    conceptCards: [
      {
        label: "FAILURE · STAMPEDE",
        title: "캐시 스탬피드 (Thundering Herd)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "초당 수천 번 조회되는 핫 키의 TTL이 끝나는 순간 동시에 수많은 스레드가 Cache Miss를 겪고 똑같은 DB 쿼리를 중복 실행하는 현상입니다.",
        backendImpact:
          "DB 응답이 느려지면 대기 중인 스레드와 미스 요청이 눈덩이처럼 불어나 DB와 WAS가 함께 뻗는 연쇄 장애를 일으킵니다.",
      },
      {
        label: "STRATEGY 1 · MUTEX",
        title: "Mutex Lock (단일 갱신 패턴)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`SET lock:key 1 NX PX 3000`으로 락을 쥔 단 1개 요청만 DB를 조회해 캐시를 채우고, 나머지 요청은 잠시 대기(Sleep/Poll) 후 캐시를 다시 읽습니다.",
        backendImpact:
          "구현이 직관적이고 DB 쿼리를 1회로 묶지만, 갱신 시간 동안 나머지 사용자 요청의 p99 지연(Wait)이 튑니다.",
      },
      {
        label: "STRATEGY 2 · PER",
        title: "확률적 조기 만료 (PER + Jitter)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "TTL 만료 전 지터 구간에 들어오면 남은 TTL과 이전 DB 연산 시간을 기반으로 확률 계산을 해, 당첨된 1개 요청이 만료 전에 미리 캐시를 갱신합니다.",
        backendImpact:
          "다른 요청들은 기존 유효 캐시를 계속 히트하므로 **대기 지연(Wait)도, 스탬피드도 0**에 가깝게 차단합니다.",
      },
      {
        label: "HYBRID · SOFT/HARD TTL",
        title: "Logical(Soft) TTL + 백그라운드 리프레시",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Redis 키 자체의 Hard TTL은 10분으로 길게 두고 페이로드 안에 Soft TTL(5분)을 기록해, 5분이 지나면 기존 값을 바로 응답하면서 비동기 갱신만 트리거합니다.",
        backendImpact:
          "사용자는 1ms 만에 캐시 응답을 받고, DB 부하는 비동기 단일 갱신으로 완벽히 통제됩니다.",
      },
    ],
    comparisonTable: {
      title: "캐시 스탬피드 방어 3대 전략 비교",
      headers: ["비교 항목", "Mutex Lock (`SET NX`)", "확률적 조기 만료 (PER)", "Logical(Soft) TTL + 비동기 갱신"],
      rows: [
        ["DB 부하 억제", "우수 (동시 갱신 1건으로 제한)", "우수 (만료 전 1건만 미리 갱신)", "우수 (단일 비동기 태스크로 제한)"],
        ["만료 시점 p99 지연", "높음 (갱신 완료까지 타 요청 대기)", "매우 낮음 (기존 캐시 즉시 Hit)", "거의 0 (만료 직후에도 Stale 값 즉시 반환)"],
        ["구현 복잡도", "단순 (락 + 재시도 루프)", "중간 (이전 재계산 시간 `delta` 저장 필요)", "중간 (래퍼 DTO에 `expireAt` 포함)"],
        ["데이터 최신성 보장", "항상 최신 값 보장", "조기 갱신 전까지 기존 값 제공", "갱신 완료 전 몇 백 ms 동안 Stale 허용"],
      ],
    },
    kernelDeepDive: {
      title: "알고리즘 내부로 한 걸음 더: PER 수식과 Look-Aside + Write-Through 조합",
      lead: "단순히 TTL에 랜덤 숫자를 더하는 Jitter만으로는 '동일한 단일 인기 키'의 만료 스탬피드를 막을 수 없습니다.",
      points: [
        {
          title: "1. 키별 Jitter vs 단일 핫 키 스탬피드",
          detail:
            "상품 1만 개를 00:00시에 한꺼번에 캐시 워밍하면서 모두 똑같이 `TTL = 3600s`를 주면 1시간 뒤 1만 개가 동시에 만료됩니다. 이럴 때는 키마다 `3600 + random(0, 300)` 같은 **TTL Jitter**가 특효약입니다. 하지만 '메인 이벤트 배너'처럼 **단 하나의 키**에 초당 5,000건이 몰리는 경우에는 랜덤 TTL을 줘도 그 키 하나가 만료되는 찰나에 5,000건이 쏟아지므로 반드시 **Mutex, PER, Soft TTL** 중 하나가 필요합니다.",
        },
        {
          title: "2. PER(Probabilistic Early Expiration) XFetch 알고리즘의 원리",
          detail:
            "Vattani 등의 논문에서 제안된 XFetch 공식은 `now - delta * beta * ln(rand()) >= expiry`입니다. 여기서 `delta`는 DB 조회에 걸린 시간(예: 150ms), `expiry`는 키 만료 시각, `rand()`는 `(0, 1]` 난수이므로 `-ln(rand())`는 평균 1인 지수 분포를 따릅니다. 즉 만료까지 남은 시간이 `delta`에 가까워질수록 조기 갱신에 당첨될 확률이 지수적으로 커져, 트래픽이 많은 핫 키일수록 만료 직전에 자연스럽게 누군가 1명이 미리 갱신하게 됩니다.",
        },
        {
          title: "3. Mutex Lock 구현 시 '무한 대기'와 'Cache Penetration' 방어",
          detail:
            "Mutex 방식으로 락 획득에 실패한 요청은 `Thread.sleep(50)` 후 재조회하되 최대 재시도 횟수(예: 5회)를 넘기면 Fail-open으로 DB를 치거나 Fallback을 내려 응답 지연을 제한해야 합니다. 또한 존재하지 않는 상품 ID로 계속 미스를 유발하는 공격(Cache Penetration)에 대해서는 빈 결과(`NULL` 마커)를 짧은 TTL로 캐싱하거나 Bloom Filter를 앞단에 둡니다.",
        },
      ],
    },
    codeExample: {
      title: "PER(XFetch) 기반 캐시 스탬피드 원천 차단 조회 로직 (Java)",
      language: "java",
      code: `public BannerDto getHotBannerWithPER(String key) {
    // 1. 값과 함께 직전 DB 재계산 소요시간(deltaMs) 및 논리적 만료시각(expiryMs) 조회
    CachedEntry<BannerDto> entry = cacheClient.getWithMeta(key);
    long now = System.currentTimeMillis();

    // 2. XFetch 확률적 조기 만료 판정 (beta = 1.0)
    // 남은 TTL이 deltaMs에 가까워질수록 true 확률 급상승
    boolean shouldRefresh = (entry == null) ||
        (now - entry.deltaMs() * 1.0 * Math.log(ThreadLocalRandom.current().nextDouble()) >= entry.expiryMs());

    if (!shouldRefresh) {
        return entry.value(); // 대기 시간 0으로 즉시 반환
    }

    // 3. 단 하나의 요청만 조기 갱신 수행 (SET NX 짧은 락으로 중복 갱신까지 이중 차단)
    if (cacheClient.tryLock("lock:" + key, 2000)) {
        try {
            long start = System.currentTimeMillis();
            BannerDto fresh = bannerRepository.findActiveBanner();
            long delta = Math.max(1L, System.currentTimeMillis() - start);
            cacheClient.setWithMeta(key, fresh, delta, Duration.ofSeconds(60));
            return fresh;
        } finally {
            cacheClient.unlock("lock:" + key);
        }
    }
    // 다른 요청이 이미 조기 갱신 중이라면 기존 Stale 값을 즉시 돌려주어 대기 지연 제거
    return entry != null ? entry.value() : bannerRepository.findActiveBanner();
}`,
      explanation:
        "PER 판정에 `SET NX` 락을 살짝 얹어 주면, 아직 만료 전이므로 락을 못 잡은 요청들은 잠깐이라도 멈춰 기다릴 필요 없이 `entry.value()`를 즉시 반환할 수 있어 **p99 레이턴시 스파이크와 DB 스탬피드를 동시에 제로화**합니다.",
    },
    realWorldSystems: {
      title: "고트래픽 플랫폼의 캐시 스탬피드 방어 조합",
      headers: ["시나리오", "적용 패턴", "효과"],
      rows: [
        ["대규모 커머스 타임세일 메인 페이지", "Soft TTL + 백그라운드 비동기 갱신 + Jitter", "만료 시점에도 1~2ms 응답 유지"],
        ["금융/재고 등 약간의 Stale도 금지된 조회", "Mutex Lock (`SET NX`) + 짧은 폴링", "동시 DB 쿼리 1회 제한 + 최신 일관성 보장"],
        ["없는 키 무작위 요청 공격 (Cache Penetration)", "Null-Object 단기 캐싱(TTL 30s) / Bloom Filter", "DB 불필요 조회 99% 차단"],
      ],
    },
    deepRecalls: [
      {
        question:
          "10만 개 상품 상세 정보를 자정에 일괄 캐싱하며 모두 `TTL = 3600`초를 부여했습니다. 단일 상품당 초당 조회수는 5건 정도로 높지 않은데도 새벽 1시 정각마다 DB가 뻗는 이유와 가장 간단한 해결책은 무엇일까요?",
        hint: "1개 키에 트래픽이 몰리는 게 아니라 10만 개 키가 언제 만료되는지 계산해 보세요.",
        answer:
          "10만 개 키의 TTL이 전부 새벽 1시 00분 00초에 동시에 끝나면서(Synchronized Expiration), 평소 분산되던 캐시 미스 DB 쿼리가 그 1초에 수만 건 한꺼번에 집중되기 때문입니다. 가장 간단한 해결책은 캐싱 시 **`TTL = 3600 + random(0, 600)`처럼 Jitter를 섞어** 만료 시점을 10분 구간으로 흩뿌리는 것입니다.",
        backendTakeaway:
          "대량 캐시 워밍이나 일괄 적재 로직에는 예외 없이 만료 시간 Jitter를 포함해야 합니다.",
      },
      {
        question:
          "Mutex Lock 방식으로 캐시 스탬피드를 막았는데, 어느 날 DB 장애로 첫 번째 락 획득 요청이 3초 타임아웃으로 실패했습니다. 이 경우 대기하던 수천 개 요청이 연쇄적으로 타임아웃을 겪지 않으려면 어떤 보완이 필요할까요?",
        hint: "락 타임아웃 시간과 Stale 캐시 Fallback 가능성을 생각해 보세요.",
        answer:
          "락 TTL을 DB 타임아웃보다 약간 길게만 두고 반드시 `finally`에서 해제해야 하며, 더 안전하게는 **만료된 이전 캐시(`stale`)를 Redis에 별도 보관하거나 Hard TTL을 길게 두어 DB 조회 실패 시 Stale-While-Error로 임시 응답**하고 서킷 브레이커로 DB 부하를 차단해야 합니다.",
        backendTakeaway:
          "고트래픽 시스템에서 캐시 갱신 실패 시 Stale Fallback과 서킷 브레이커는 DB 붕괴를 막는 최후의 방어선입니다.",
      },
    ],
    backToChapterId: "ch4-eviction-production",
  },
  {
    slug: "slide-12-distributed-lock-watchdog",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 12,
    imagePath: "/images/redis-slides/slide-12.jpg",
    title: "실무 운영 패턴 2: 안전한 동시성 제어 (분산 락)",
    subtitle:
      "원자적 획득(SET NX PX) → 크래시 방어(TTL) → Watchdog TTL 자동 연장 → Lua Script 소유권 검증 해제까지 4단계 라이프사이클",
    readingMinutes: 10,
    coreQuestion:
      "단순히 `SETNX`로 키를 만들고 끝나면 `DEL`로 지우는 분산 락 코드는 왜 실제 트래픽과 GC Pause, 프로세스 크래시가 섞인 운영 환경에서 어김없이 동시성 사고를 일으킬까?",
    conceptCards: [
      {
        label: "STEP 1 · ACQUIRE",
        title: "원자적 획득 (`SET key val NX PX 10000`)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "락 존재 여부 확인(`NX`), 만료 시간(`PX`), 그리고 누가 잡았는지 식별할 고유 토큰(`unique_value`)을 단일 명령으로 기록합니다.",
        backendImpact:
          "과거 `SETNX` 후 `EXPIRE`를 두 번 날리다 중간에 서버가 죽으면 영원한 데드락이 남던 버그를 원천 차단합니다.",
      },
      {
        label: "STEP 2 · SAFETY",
        title: "크래시 방어 (TTL 자동 해제)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "락을 잡은 애플리케이션 파드가 `SIGKILL`이나 OOM으로 `unlock()` 없이 죽어도 지정된 `PX` 시간이 지나면 Redis가 락을 회수합니다.",
        backendImpact:
          "장애 난 1개의 서버 때문에 전체 서비스의 특정 상품/유저 락이 영구 교착 상태에 빠지는 것을 방지합니다.",
      },
      {
        label: "STEP 3 · WATCHDOG",
        title: "백그라운드 TTL 연장 (Redisson Watchdog)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "비즈니스 로직이 예상보다 오래 걸릴 때, 워커가 살아 있는 동안 백그라운드 타이머가 주기적으로 TTL을 갱신해 락 조기 만료를 막습니다.",
        backendImpact:
          "짧은 크래시 복구 시간과 긴 작업 안전성을 동시에 얻되, 프로세스가 죽으면 연장도 멈춰 TTL 후 자연 해제됩니다.",
      },
      {
        label: "STEP 4 · RELEASE",
        title: "Lua Script 소유권 검증 후 삭제",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`GET`으로 저장된 값이 내 `unique_value`와 일치할 때만 `DEL`을 실행하는 Lua 스크립트로 원자적 해제를 보장합니다.",
        backendImpact:
          "GC Stop-the-World 등으로 내 락이 이미 만료된 뒤 다른 스레드가 잡은 새 락을 내가 실수로 지워버리는 사고를 막습니다.",
      },
    ],
    comparisonTable: {
      title: "Redis 분산 락 구현 패턴별 안전성 비교",
      headers: ["패턴", "원자적 획득", "크래시 데드락 방어", "장기 작업 조기 만료 방어", "타인 락 오삭제 방어"],
      rows: [
        ["`SETNX` + 별도 `EXPIRE` + `DEL`", "불가 (중간 크래시 시 데드락)", "불완전", "불가", "불가"],
        ["`SET ... NX PX` + 단순 `DEL`", "안전", "안전", "불가", "불가 (오삭제 치명적)"],
        ["`SET ... NX PX` + Lua 검증 해제", "안전", "안전", "불가 (고정 TTL 초과 시 위험)", "안전"],
        ["`SET NX PX` + Watchdog + Lua 해제 (Redisson)", "안전", "안전", "안전 (생존 시 자동 연장)", "안전"],
      ],
    },
    kernelDeepDive: {
      title: "분산 시스템 내부로 한 걸음 더: Redisson Pub/Sub 대기와 Martin Kleppmann의 Redlock 비판",
      lead: "분산 락은 'Redis 1대에 잘 거는 법'과 '비동기 복제·GC 멈춤까지 견디는 법' 두 층위로 나누어 봐야 실무 설계가 흔들리지 않습니다.",
      points: [
        {
          title: "1. Spin-Lock(`while` 루프 폴링) 대신 Pub/Sub 알림 대기",
          detail:
            "단순 Lettuce `SET NX`로 락 대기를 구현하면 100개 스레드가 50ms마다 Redis에 `SET NX`를 두드리는 스핀 락이 되어 Redis CPU를 낭비합니다. 반면 **Redisson**은 락 해제 시 Lua 스크립트 안에서 `PUBLISH` 채널로 대기 스레드들을 깨우므로 락 대기 중 불필요한 Redis 폴링 트래픽을 거의 없앱니다.",
        },
        {
          title: "2. Watchdog의 정확한 작동 조건 (`leaseTime == -1`)",
          detail:
            "Redisson의 `lock.tryLock(waitTime, leaseTime, unit)`에서 `leaseTime`을 `10초`처럼 명시적으로 지정하면 **Watchdog이 작동하지 않고 10초 뒤 무조건 만료**됩니다. Watchdog(기본 30초 TTL, 10초마다 연장)을 쓰려면 `leaseTime`을 생략하거나 `-1`을 넘겨야 하며, 반대로 작업이 끝나지 않고 무한 대기하는 버그가 있다면 Watchdog이 무한 연장할 수 있어 비즈니스 타임아웃과 함께 다뤄야 합니다.",
        },
        {
          title: "3. 단일 마스터 비동기 복제 한계와 Fencing Token",
          detail:
            "단일 Master-Replica Redis에서는 Client A가 마스터에서 락을 잡자마자 마스터가 죽고, 그 락 정보가 Replica로 복제되기 전에 Replica가 새 마스터로 승격되면 Client B도 똑같은 락을 잡아버립니다(안전성 붕괴). 다중 독립 마스터에 과반수 합의를 거치는 Redlock도 GC Pause나 시계 역전(Clock Drift)에 취약하다는 Martin Kleppmann의 지적처럼, 금전·재고 정합성은 최종 저장소(DB)의 **Fencing Token(단조 증가 버전 번호) 또는 DB 낙관적/비관적 락**으로 한 번 더 막아주는 것이 아키텍처의 정석입니다.",
        },
      ],
    },
    codeExample: {
      title: "Redisson 분산 락 + DB 트랜잭션 경계 주의점 (Java/Spring)",
      language: "java",
      code: `// [핵심 원칙] 분산 락은 반드시 DB @Transactional 바깥에서 획득하고, 커밋 완료 후 해제한다!
public void decreaseStockSafely(Long skuId, int qty) {
    RLock lock = redissonClient.getLock("lock:stock:" + skuId);
    try {
        // leaseTime 미지정 -> Watchdog 활성화 (기본 30초 TTL, 10초마다 자동 연장)
        boolean acquired = lock.tryLock(3, TimeUnit.SECONDS);
        if (!acquired) {
            throw new BusyLockException("재고 락 획득 타임아웃");
        }
        // 락 내부에서 트랜잭션 시작 -> 커밋까지 끝난 뒤 finally에서 unlock() 실행
        stockTxService.decreaseInNewTransaction(skuId, qty);
    } catch (InterruptedException e) {
        Thread.currentThread().interrupt();
        throw new IllegalStateException(e);
    } finally {
        if (lock.isHeldByCurrentThread()) {
            lock.unlock(); // 내부적으로 Lua 스크립트로 threadId/UUID 검증 후 삭제
        }
    }
}`,
      explanation:
        "가장 흔한 실무 버그는 `@Transactional` 메서드 **안쪽**에서 `lock.lock()` → `lock.unlock()`을 호출하는 것입니다. 그러면 아직 DB 트랜잭션이 커밋되기 전에 Redis 락이 먼저 풀려, 다음 요청이 커밋 전 옛 재고 값을 읽어가는 동시성 버그가 발생합니다. 반드시 **락 획득 → 트랜잭션 시작 → 트랜잭션 커밋 → 락 해제** 순서를 지켜야 합니다.",
    },
    realWorldSystems: {
      title: "동시성 제어 수단별 실무 적합성",
      headers: ["수단", "정합성 강도", "성능 / 확장성", "적합한 유스케이스"],
      rows: [
        ["Redis `SET NX PX` + Watchdog + Lua", "높음 (Failover 순간 예외 주의)", "매우 빠름 (DB 락 경합 제거)", "중복 요청 방지, 다중 DB/외부 API 걸친 작업 직렬화"],
        ["Redis Lua Script 직접 차감 (`DECRBY`)", "단일 Redis 내 완벽", "최고 속도 (락 대기 없음)", "선착순 쿠폰/재고 차감을 Redis 자체가 원장으로 처리할 때"],
        ["DB 비관적 락 / 낙관적 락(Version)", "최고 (ACID + Fencing)", "고경합 시 DB 커넥션 고갈", "금전·원장 데이터의 최종 무결성 보루 (Redis 락과 이중화 권장)"],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 서비스에서 `@Transactional` 메서드 안에 Redisson `lock.tryLock()`과 `finally { lock.unlock(); }`을 함께 넣어 배포했더니, 가끔 두 사용자가 동시에 잔액 검사를 통과해 마이너스 잔액이 찍힙니다. 원인은 무엇일까요?",
        hint: "Spring AOP 프록시에서 `@Transactional`의 커밋 시점과 메서드 내부 `finally` 블록의 실행 순서를 나열해 보세요.",
        answer:
          "메서드 내부 `finally`의 `lock.unlock()`이 먼저 실행된 뒤에야 Spring 트랜잭션 AOP가 DB에 `COMMIT`을 날리기 때문입니다. `unlock()`과 `COMMIT` 사이의 짧은 틈에 다음 스레드가 락을 잡고 들어가 아직 커밋되지 않은 이전 잔액(REPEATABLE READ / READ COMMITTED)을 읽으면서 초과 출금이 발생합니다.",
        backendTakeaway:
          "분산 락 AOP의 우선순위(`@Order`)는 항상 `@Transactional` 바깥에 위치해야 하며, 락 해제 전 DB 커밋이 완료되어야 합니다.",
      },
      {
        question:
          "Client A가 TTL 10초짜리 Redis 분산 락을 잡은 뒤 JVM Full GC(Stop-the-World)로 15초간 멈췄습니다. 10초 뒤 락이 만료되어 Client B가 락을 새로 잡고 DB를 수정하던 중 Client A가 깨어나 곧바로 DB에 쓰기를 시도한다면, Redis 분산 락만으로 이 충돌을 막을 수 있을까요?",
        hint: "Client A가 깨어났을 때 자신이 10초 이상 멈췄었다는 사실을 모른 채 이미 임계 구역 안에 있다면 어떤 방어막이 필요할까요?",
        answer:
          "Redis 분산 락만으로는 이미 임계 구역에 들어가 깨어난 Client A의 DB 쓰기를 막을 수 없습니다. 이를 원천 차단하려면 Redis에서 `INCR` 등으로 단조 증가하는 **Fencing Token(예: 33, 34)**을 발급받고, DB 저장 시 `WHERE version < 34` 조건으로 더 작은 토큰(33)을 들고 뒤늦게 온 Client A의 쓰기를 거절해야 합니다.",
        backendTakeaway:
          "Redis 분산 락은 효율적인 줄세우기 도구이고, 절대 깨지면 안 되는 금전/재고 무결성은 DB의 버전 체크·유니크 제약과 결합해야 완성됩니다.",
      },
    ],
    backToChapterId: "ch4-eviction-production",
  },
  {
    slug: "slide-13-architecture-decision-matrix",
    stageSlug: "redis",
    stageTitle: "Redis · Engine Internals to Distributed Locks",
    slideNumber: 13,
    imagePath: "/images/redis-slides/slide-13.jpg",
    title: "종합: 상황별 Redis 아키텍처 설계 결단 (Decision Matrix)",
    subtitle:
      "실시간 리더보드, 이벤트 큐, 글로벌 세션 스토어, 재고 차감 분산 락 등 비즈니스 요구사항별 자료구조·HA·영속성 조합 매뉴얼",
    readingMinutes: 8,
    coreQuestion:
      "똑같은 Redis라도 '어떻게 조합하느냐'에 따라 초고속 휘발성 캐시가 되기도 하고, 유실 없는 이벤트 브로커나 분산 락 엔진이 되기도 합니다. 요구사항이 주어졌을 때 어떤 기준축으로 아키텍처를 결정해야 할까?",
    conceptCards: [
      {
        label: "CASE 1 · LEADERBOARD",
        title: "실시간 초고속 랭킹 보드",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`ZSet(SkipList)`으로 `O(log N)` 정렬을 유지하고, `Sentinel` 기반 Replica 읽기 분산과 `RDB` 스냅샷으로 성능 부하를 최소화합니다.",
        backendImpact:
          "초당 수만 건의 점수 갱신과 Top-K 조회를 1~2ms 내로 처리하면서도 장애 시 자동 Failover를 보장합니다.",
      },
      {
        label: "CASE 2 · EVENT QUEUE",
        title: "대규모 마이크로서비스 이벤트 큐",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`Streams(XREADGROUP + XACK)`로 보장된 소비를 구현하고, `Cluster` 16,384 슬롯 샤딩과 `AOF everysec`으로 확장성과 내구성을 확보합니다.",
        backendImpact:
          "단일 노드 메모리·처리량 한계를 넘어 수평 확장하면서도 워커 장애 시 PEL 기반 재처리가 가능합니다.",
      },
      {
        label: "CASE 3 · SESSION STORE",
        title: "임시 글로벌 세션 / 단순 캐시",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`String`/`Hash(TTL)`를 `Master-Replica` 구조에 올리고 영속성을 끄며 `volatile-lru` 또는 `allkeys-lru`로 메모리를 자동 순환시킵니다.",
        backendImpact:
          "Disk I/O와 `fork()` CoW 스파이크를 완전히 제거해 최저 지연과 안정적인 메모리 상한을 유지합니다.",
      },
      {
        label: "CASE 4 · DISTRIBUTED LOCK",
        title: "재고 차감 / 결제 분산 락",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "`SET NX PX` + `Lua` 소유권 해제에 `Watchdog` 연장을 결합하고, `AOF always`와 `noeviction`으로 락 유실·방출을 원천 금지합니다.",
        backendImpact:
          "캐시 인스턴스와 물리적으로 격리된 전용 Redis 위에서 DB 최종 무결성 검증과 함께 이중 방어선을 구축합니다.",
      },
    ],
    comparisonTable: {
      title: "Redis 아키텍처 설계 4대 축 체크리스트",
      headers: ["설계 축", "질문해야 할 요구사항", "설계 분기 기준"],
      rows: [
        ["1. 자료구조 & 명령", "정렬/범위? 메시지 ACK? 조건부 원자성?", "단순 KV(`String/Hash`), 랭킹(`ZSet`), 큐(`Streams`), 원자 로직(`Lua`)"],
        ["2. 메모리 & 인코딩", "키 수천만 개? 값 44B 이하? 방출 허용?", "`embstr`·`listpack` 버킷팅, 캐시(`allkeys-lfu`) vs 상태(`noeviction`)"],
        ["3. HA & 확장성", "단일 노드 RAM(예: 64GB) 초과? 쓰기 병목?", "단일 마스터 한계 내면 `Sentinel`, 초과 시 `Cluster` (+ `{hash_tag}`)"],
        ["4. 영속성 & 내구성", "재시작 시 데이터 사라져도 되나? 몇 초 유실 허용?", "무관(`Off`), 1분~수분(`RDB`), 1초(`Hybrid/AOF everysec`), 0초 지향(`AOF always`)"],
      ],
    },
    kernelDeepDive: {
      title: "아키텍트 시선으로 한 걸음 더: 인스턴스 분리 원칙과 용량 산정 공식",
      lead: "면접이나 실무 설계 리뷰에서 가장 높은 평가를 받는 포인트는 '하나의 Redis에 모든 역할을 몰아넣지 않고 실패 도메인(Blast Radius)을 쪼개는 판단'입니다.",
      points: [
        {
          title: "1. Purpose-Driven Isolation: Cache vs State/Lock/Queue 분리",
          detail:
            "Cache용 Redis는 `allkeys-lru` + 영속성 Off가 이상적이고, Session/Stream/Lock용 Redis는 `noeviction` + `Hybrid/AOF`가 필수입니다. 성격이 정반대인 워크로드를 한 인스턴스에 섞으면 캐시 폭주 시 락 키가 밀려나거나, 거대한 `BGSAVE` 지연 때문에 실시간 락 획득 응답이 튀는 상호 간섭이 발생합니다.",
        },
        {
          title: "2. 실전 Redis 메모리 용량 산정 공식",
          detail:
            "예상 데이터 순수 크기만 계산하면 반드시 OOM이 납니다. `필요 물리 RAM ≈ (순수 데이터 + 키/메타데이터 오버헤드) × (1 + 단편화 여유분 0.3) × (영속성/복제 CoW 여유분 1.5~2.0)` 형태로 잡아야 `BGSAVE`·`PSYNC`·네트워크 출력 버퍼 급증 시에도 안전합니다.",
        },
        {
          title: "3. 장애 복구(DR)와 모니터링 4대 핵심 지표",
          detail:
            "실무 대시보드에는 반드시 **① `instantaneous_ops_per_sec` & `latency_percentiles`** ② **`used_memory` vs `maxmemory` & `evicted_keys`** ③ **`mem_fragmentation_ratio` (1.0 미만 Swap / 1.5 초과 단편화)** ④ **`connected_clients` & `rejected_connections` & `rdb_last_bgsave_status`** 네 가지를 상시 알람으로 걸어야 장애를 조기에 포착할 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "운영 환경 Redis 헬스체크 및 4대 핵심 지표 일괄 점검 스크립트",
      language: "bash",
      code: `#!/usr/bin/env bash
# 운영 Redis 인스턴스 핵심 지표 1초 점검
HOST=\${1:-127.0.0.1}
PORT=\${2:-6379}

redis-cli -h "$HOST" -p "$PORT" INFO | grep -E \
  "^(role|connected_clients|blocked_clients|used_memory_human|maxmemory_human|mem_fragmentation_ratio|evicted_keys|keyspace_hits|keyspace_misses|instantaneous_ops_per_sec|rdb_last_bgsave_status|aof_enabled|master_link_status):"

echo "--- Slowlog (Top 5) ---"
redis-cli -h "$HOST" -p "$PORT" SLOWLOG GET 5`,
      explanation:
        "장애 징후는 대개 `mem_fragmentation_ratio`의 비정상 변동, `evicted_keys` 급증, `blocked_clients` 누적, 또는 `rdb_last_bgsave_status:err` 형태로 먼저 나타납니다. 단일 `INFO` 출력에서 핵심 필드만 추려 대시보드와 알람에 연결해 두면 초기 대응 속도가 크게 빨라집니다.",
    },
    realWorldSystems: {
      title: "대규모 서비스의 멀티-클러스터 Redis 토폴로지 예시",
      headers: ["클러스터 역할", "인스턴스 구성", "핵심 정책"],
      rows: [
        ["`redis-cache-cluster`", "Redis Cluster (6노드, Cluster Mode Enabled)", "`allkeys-lfu`, 영속성 Off, `full-coverage no`"],
        ["`redis-session-sentinel`", "1 Master + 2 Replica + 3 Sentinel", "`volatile-lru`, Hybrid 영속성(`everysec`)"],
        ["`redis-lock-sentinel`", "1 Master + 2 Replica + 3 Sentinel (고립)", "`noeviction`, `AOF always`, `min-replicas-to-write 1`"],
        ["`redis-stream-cluster`", "Redis Cluster (6노드)", "`noeviction`, `Hybrid everysec`, 스트림별 `MAXLEN ~` 강제"],
      ],
    },
    deepRecalls: [
      {
        question:
          "실시간 게임 리더보드 서비스에서 현재는 100만 유저 데이터를 단일 Master-Replica + Sentinel(32GB RAM)로 잘 운영 중입니다. 유저가 5,000만 명으로 늘어 단일 노드의 메모리와 쓰기 CPU가 한계에 도달해 Redis Cluster로 전환할 때, 기존 ZSet 기반 전체 랭킹(`ZREVRANGE leaderboard 0 99`)은 어떤 도전에 직면하고 어떻게 풀어야 할까요?",
        hint: "Redis Cluster에서 하나의 키(`leaderboard`)는 오직 1개의 해시 슬롯과 1개의 마스터 노드에만 저장됩니다.",
        answer:
          "Redis Cluster로 샤딩해도 ZSet 키를 `leaderboard` 하나로만 두면 그 키 전체가 **단 1대의 마스터 노드에만 쏠려** 샤딩 효과가 전혀 발생하지 않습니다. 이를 풀려면 국가/티어/그룹별로 키를 여러 개로 쪼개 샤딩하거나(예: `leaderboard:{kr}`, `leaderboard:{us}`), 상위 랭킹만 주기적으로 취합하는 계층형(Scatter-Gather) 리더보드 구조를 설계해야 합니다.",
        backendTakeaway:
          "Redis Cluster의 확장 단위는 '키(Key) 개수'입니다. 단일 거대 컬렉션 키(Big Key)는 클러스터 환경에서도 여전히 단일 코어·단일 노드 병목으로 남습니다.",
      },
      {
        question:
          "지금까지 배운 13장 내용을 바탕으로, '초당 5만 건의 조회 트래픽과 초당 500건의 재고 차감이 동시에 일어나는 한정판 커머스'의 Redis 아키텍처를 3줄로 요약해 설계해 보세요.",
        hint: "조회 캐시, 스탬피드 방어, 재고 차감 동시성 제어를 목적별로 분리해 보세요.",
        answer:
          "① 상품 조회 캐시는 Cache 전용 Redis Cluster(`allkeys-lfu`, 영속성 Off)에 올리고 PER/Soft TTL로 캐시 스탬피드를 방어합니다. ② 선착순 재고 차감은 격리된 State/Lock 전용 Sentinel Redis(`noeviction`, `AOF`)에서 Lua Script(`DECRBY` 조건 검사)로 원자 처리하거나 Redisson 분산 락 + DB 낙관적/비관적 락으로 이중화합니다. ③ 이후 주문 확정 이벤트는 Streams(`XADD` + `XREADGROUP` + `XACK`)로 비동기 정산 워커에 넘깁니다.",
        backendTakeaway:
          "Redis 마스터의 핵심은 '모든 문제를 하나의 Redis 설정으로 풀지 않고, 워크로드의 일관성·유실 허용도·확장성 요구에 맞춰 엔진 기능을 정밀하게 분배하는 것'입니다.",
      },
    ],
    backToChapterId: "ch5-decision-matrix",
  },
];
