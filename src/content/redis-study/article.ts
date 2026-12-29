import type { CsStudyArticle } from "../cs-study/types";

export const redisMasterStudy: CsStudyArticle = {
  slug: "redis",
  episodeNumber: "REDIS · 13 Slides",
  stageLabel: "Redis · Engine Internals to Distributed Locks",
  title: "Redis 마스터 가이드: 코어 엔진부터 분산 락까지",
  subtitle:
    "싱글 스레드 이벤트 루프와 16바이트 redisObject 메모리 구조에서 시작해, ZSet·Streams·Lua 원자성, RDB/AOF·Sentinel·Cluster, 그리고 스탬피드 방어와 분산 락까지 한 흐름으로 관통한다.",
  readingMinutes: 18,
  hook: "Redis를 단순히 '빠른 Key-Value 캐시'로만 취급하면 실무에서 장애를 피할 수 없습니다. 왜 싱글 스레드인데 초당 수십만 요청을 버티는지, `KEYS *`나 `fork()`가 왜 서비스 전체를 멈추게 하는지, 분산 락에서 왜 단순 `DEL`을 쓰면 안 되는지 — 모든 해답은 Redis 엔진 내부 구조와 메모리·네트워크 제약에 있습니다.",
  learningGoals: [
    "I/O 멀티플렉싱(epoll/kqueue)과 싱글 스레드 코어 실행 분리가 어떻게 Lock-Free 원자성과 초저지연을 동시에 달성하는지 설명할 수 있다.",
    "`redisObject`(16B) · `SDS` · `embstr` vs `raw` · `listpack`과 `jemalloc` 단편화율(`mem_fragmentation_ratio`)을 기반으로 메모리 최적화 포인트를 짚어낼 수 있다.",
    "ZSet(Hash+SkipList), Streams(Consumer Group + PEL/XACK), Pipelining vs Lua Script의 적용 경계를 정확히 구분할 수 있다.",
    "RDB(CoW) + AOF(`everysec`) 하이브리드 영속성, Sentinel Quorum(`SDOWN`/`ODOWN`), Cluster 16,384 해시 슬롯과 Hash Tag를 설계에 반영할 수 있다.",
    "`maxmemory` 근사치 방출(`maxmemory-samples`), 캐시 스탬피드 방어(Mutex vs PER), 분산 락(`SET NX PX` + Watchdog + Lua 해제)을 워크로드에 맞게 조합할 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/redis-slides/slide-01.jpg",
    alt: "Master, Replica, Shard, Event Loop, Client가 연결된 Redis 분산 아키텍처와 인메모리 아키텍처·핵심 자료구조·영속성&HA·실무 장애 대응 패턴을 아우르는 마스터 가이드 표지",
    caption:
      "SLIDE 01 · 인메모리 아키텍처 → 핵심 자료구조 → 영속성 & HA → 실무 장애 대응 패턴",
  },
  chapters: [
    {
      id: "ch1-engine-memory",
      number: "01",
      title: "싱글 스레드 이벤트 루프와 메모리 레이아웃",
      lead: "Redis가 빠른 이유는 단순한 '인메모리' 때문만이 아닙니다. 커널의 I/O 멀티플렉싱으로 네트워크 대기를 걷어내고, 16바이트 `redisObject`와 `listpack`으로 CPU 캐시와 RAM을 쥐어짜는 구조 덕분입니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 2,
          imagePath: "/images/redis-slides/slide-02.jpg",
          title: "Redis는 왜 빠른가? 싱글 스레드와 I/O 멀티플렉싱",
          detailSlug: "slide-02-event-loop-io-multiplexing",
          caption:
            "네트워크 소켓 대기는 OS의 I/O 멀티플렉서(epoll/kqueue)가 비동기로 받아 이벤트 큐에 적재하고, 코어 엔진의 단일 스레드 디스패처가 명령어를 Lock-Free로 순차 실행합니다.",
          keyInsight:
            "I/O와 실행의 분리: 수만 개의 연결 대기는 멀티플렉싱으로 처리하고, 실제 메모리 조작은 단일 스레드에서 락 경합과 컨텍스트 스위칭 없이 처리합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "많은 개발자가 '싱글 스레드인데 어떻게 초당 10만 건 이상의 요청을 처리하나요?'라고 묻습니다. 핵심은 **병목이 발생하는 지점(네트워크 소켓 읽기/쓰기 대기)**과 **실제로 CPU와 RAM을 쓰는 지점(명령어 실행)**을 분리했다는 데 있습니다. 커널의 `epoll`(Linux) 또는 `kqueue`(macOS/BSD)가 수만 개 클라이언트 소켓 중 데이터가 도착한 소켓만 골라 이벤트 큐에 넣어주면, 메인 이벤트 루프(`aeMain`)가 이를 하나씩 꺼내 인메모리 자료구조를 순차 실행합니다.",
            "싱글 스레드 실행 모델의 진짜 위력은 **Lock-Free 원자성**입니다. 멀티스레드 DB처럼 해시 테이블 버킷이나 트리 노드에 Mutex/Latch를 걸고 풀 필요가 없고, 스레드 간 컨텍스트 스위칭으로 L1/L2 캐시가 식을 일도 없습니다. 반대로 이 구조 때문에 시간 복잡도가 `O(N)`인 명령(`KEYS *`, 수백만 원소의 `HGETALL`, `FLUSHALL` 동기 삭제)이 하나라도 끼어들면 이벤트 루프 전체가 멈춰 뒤에 줄 선 모든 요청이 타임아웃을 맞게 됩니다.",
          ],
        },
        {
          type: "callout",
          variant: "friction",
          title: "Redis 6+ 멀티스레드 I/O의 정확한 의미",
          body: "Redis 6.0부터 도입된 `io-threads`는 네트워크 소켓에서 요청을 읽고 RESP 프로토콜을 파싱하며 응답 버퍼를 소켓에 쓰는 **I/O 단계**만 워커 스레드로 분산합니다. 실제 딕셔너리/SkipList를 읽고 쓰는 **명령어 실행(Command Execution)은 여전히 싱글 스레드**이므로 원자성 모델은 그대로 유지됩니다.",
        },
        {
          type: "slide",
          slideNumber: 3,
          imagePath: "/images/redis-slides/slide-03.jpg",
          title: "메모리 구조와 내부 인코딩 (`redisObject` & `listpack`)",
          detailSlug: "slide-03-memory-layout-redis-object",
          caption:
            "모든 Redis 값은 16바이트 `redisObject` 헤더로 감싸지며, 문자열 길이에 따라 `int` → `embstr`(44바이트 이하) → `raw`로 전환되고, 컬렉션은 `ziplist`의 Cascade Update 문제를 해결한 `listpack`을 사용합니다.",
          keyInsight:
            "`embstr` 임계치(44바이트)와 `listpack` 전환, 그리고 `jemalloc` 단편화율(`mem_fragmentation_ratio` 1.0~1.5) 관리가 Redis 메모리 효율을 좌우합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "Redis의 모든 값(Value)은 16바이트 크기의 `redisObject` 구조체로 표현됩니다. 여기에는 자료형(`type`, 4bit), 내부 인코딩(`encoding`, 4bit), 방출용 LRU/LFU 타임스탬프(`lru`, 24bit), 참조 카운트(`refcount`, 32bit), 그리고 실제 데이터를 가리키는 포인터(`ptr`, 8B)가 들어갑니다. 문자열이 **44바이트 이하**일 때는 `redisObject`(16B) + `sdshdr8`(3B) + 널 문자(1B) + 문자열(44B)을 합쳐 정확히 **64바이트(`jemalloc`의 대표 슬랩/캐시 라인 크기)** 안에 한 번의 `malloc`으로 붙여서 할당하는 **`embstr`** 인코딩을 씁니다. 44바이트를 넘기는 순간 두 번 할당하는 `raw`로 바뀌며 메모리 접근 지역성이 떨어집니다.",
            "소규모 Hash/List/ZSet은 포인터 오버헤드를 줄이기 위해 연속된 메모리 버퍼에 데이터를 촘촘히 구겨 넣습니다. 과거 `ziplist`는 직전 원소의 길이를 `prevlen`에 기록했기 때문에 앞 원소가 커져 `prevlen`이 1바이트에서 5바이트로 늘어나면 뒤따르는 모든 원소가 연쇄적으로 재할당되는 **Cascade Update** 위험이 있었습니다. Redis 7+에서 전면 대체된 **`listpack`**은 각 원소가 **자기 자신의 길이**만 앞뒤로 인코딩해 연쇄 수정 문제를 완전히 제거했습니다.",
          ],
        },
        {
          type: "lab",
          kind: "redis-internals",
        },
        {
          type: "code",
          title: "인코딩 전환 확인 및 메모리 단편화율 점검 (`redis-cli`)",
          language: "bash",
          code: `# 1. 문자열 길이(44B 경계)에 따른 인코딩 변화 확인
redis-cli SET k:int "123456"
redis-cli OBJECT ENCODING k:int          # "int"
redis-cli SET k:embstr "$(python3 -c 'print("a"*44)')"
redis-cli OBJECT ENCODING k:embstr       # "embstr" (redisObject + SDS 연속 64B 할당)
redis-cli SET k:raw "$(python3 -c 'print("a"*45)')"
redis-cli OBJECT ENCODING k:raw          # "raw" (별도 SDS 힙 할당)

# 2. 컬렉션 인코딩(listpack) 및 jemalloc 단편화 점검
redis-cli HSET user:1001 name "kim" tier "pro"
redis-cli OBJECT ENCODING user:1001      # "listpack"
redis-cli INFO memory | grep -E "used_memory_human|used_memory_rss_human|mem_fragmentation_ratio"`,
          explanation:
            "`mem_fragmentation_ratio`(RSS / used_memory)가 **1.0~1.5** 사이면 정상, **1.5 이상**이면 잦은 키 생성·삭제로 메모리 파편화가 심해진 상태(`MEMORY PURGE` 또는 `activedefrag yes` 검토), **1.0 미만**이면 OS가 Swap을 쓰고 있다는 위험 신호입니다.",
        },
      ],
      thinkFirst: {
        question:
          "세션 데이터나 토큰을 캐싱할 때 JSON 문자열 44바이트짜리와 46바이트짜리의 메모리·성능 차이는 단지 2바이트에 그칠까요?",
        hint: "`redisObject`(16B) + `sdshdr8`(3B) + `\\0`(1B)와 `jemalloc`의 64바이트 할당 단위를 더해 보세요.",
        answer:
          "아닙니다. 44바이트까지는 `embstr` 인코딩으로 `redisObject`와 문자열 버퍼가 하나의 연속된 64바이트 블록에 한 번의 `malloc`으로 할당됩니다. 반면 45바이트를 넘기면 `raw` 인코딩으로 전환되어 `redisObject`(16B)와 `SDS` 버퍼를 따로 할당하고 포인터를 한 번 더 역참조해야 하며, `jemalloc` 할당 횟수와 CPU 캐시 미스가 늘어납니다.",
        backendTakeaway:
          "짧은 캐시 키·토큰·상태 값을 설계할 때는 44바이트 경계와 `listpack` 임계치(`hash-max-listpack-entries` 등)를 의식하면 별도 증설 없이도 메모리를 20~40% 이상 아낄 수 있습니다.",
      },
    },
    {
      id: "ch2-structures-latency",
      number: "02",
      title: "핵심 자료구조와 네트워크 지연 압축",
      lead: "단순 캐시를 넘어 실시간 랭킹, 경량 메시지 브로커, 원자적 재고 차감을 구현하려면 Redis 자료구조의 내부 알고리즘과 네트워크 왕복(RTT) 압축 기법을 꿰고 있어야 합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 4,
          imagePath: "/images/redis-slides/slide-04.jpg",
          title: "핵심 자료구조 1: ZSet과 확률적 탐색 (SkipList)",
          detailSlug: "slide-04-zset-skiplist",
          caption:
            "ZSet은 Hash(`dict`)로 멤버의 Score를 O(1)에 찾고, 다층 확률적 포인터인 SkipList로 정렬된 범위 탐색을 O(log N)에 수행합니다.",
          keyInsight:
            "ZSet이 Red-Black Tree 대신 SkipList를 택한 이유는 범위 조회(Range Scan)의 단순성과 동적 리밸런싱 생략에 있습니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "Sorted Set(ZSet)은 내부적으로 두 개의 자료구조를 동시에 유지합니다. **Hash(`dict`)**는 `member → score` 매핑을 보관해 `ZSCORE`처럼 특정 멤버의 점수를 조회할 때 `O(1)`로 응답하고, **SkipList**는 `score` 순으로 정렬된 연결 리스트 위에 동전 던지기 확률(`p = 0.25`, 최대 32레벨)로 고속 점프 포인터를 얹어 `ZRANGE`/`ZRANK`를 평균 **`O(log N)`**에 처리합니다.",
            "왜 B-Tree나 Red-Black Tree 대신 SkipList일까요? 균형 이진 트리는 삽입·삭제마다 회전(Rotation)으로 트리를 재균형화해야 하지만, SkipList는 인접 포인터 몇 개만 바꾸면 끝납니다. 특히 `ZRANGEBYSCORE`처럼 특정 점수 구간의 시작점을 `O(log N)`에 찾은 뒤 **Level 1 연결 리스트를 따라 쭉 훑는 범위 스캔** 구현이 훨씬 직관적이고 캐시 친화적입니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 5,
          imagePath: "/images/redis-slides/slide-05.jpg",
          title: "핵심 자료구조 2: Streams와 비동기 메시지 브로커",
          detailSlug: "slide-05-streams-consumer-group",
          caption:
            "`XADD`로 `Timestamp-Sequence` ID가 부여된 Append-only 로그에 이벤트를 쌓고, Consumer Group(`XREADGROUP`)이 분산 소비한 뒤 `XACK`로 PEL(Pending Entries List)에서 확정 제거합니다.",
          keyInsight:
            "Pub/Sub의 메시지 유실 한계를 극복하고, Kafka 클러스터 운영 부담 없이 초저지연 인메모리 Consumer Group 아키텍처를 구현할 수 있습니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "기존 Redis `Pub/Sub`은 구독자가 연결을 끊고 재접속하는 순간 그사이 발행된 메시지를 영영 잃어버리는 구조(Fire-and-Forget)입니다. 반면 **Redis Streams**는 Kafka 파티션 로그처럼 `Timestamp-Sequence` 단조 증가 ID로 메시지를 Append-only로 저장하므로, 소비자가 재시작해도 마지막 처리 위치부터 다시 읽을 수 있습니다.",
            "`XREADGROUP`으로 Consumer Group을 묶으면 여러 워커 인스턴스가 메시지를 겹치지 않고 나눠 처리합니다. 각 워커가 가져간 뒤 아직 완료 신호(`XACK`)를 보내지 않은 메시지는 그룹 내부의 **PEL(Pending Entries List)**에 남아 추적되므로, 워커가 중간에 죽더라도 `XAUTOCLAIM`으로 다른 워커가 미처리 메시지를 인계받아 재처리할 수 있습니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 6,
          imagePath: "/images/redis-slides/slide-06.jpg",
          title: "네트워크 지연 압축(Pipelining)과 원자성 보장(Lua Script)",
          detailSlug: "slide-06-pipelining-lua-atomicity",
          caption:
            "Pipelining은 여러 명령을 한 번에 쏟아부어 RTT를 1회로 압축하고, Lua Script는 Redis 단일 스레드 안에서 조건 검사부터 쓰기까지 외부 개입 없는 단일 원자 블록으로 실행합니다.",
          keyInsight:
            "`MULTI/EXEC`는 조건 분기와 롤백이 불가능합니다. 읽고-판단하고-쓰는(Read-Modify-Write) 로직의 원자성은 Lua Script로 보장해야 합니다.",
        },
        {
          type: "table",
          title: "일괄 처리·원자성 메커니즘 3종 비교",
          headers: ["기법", "RTT 절감", "타 클라이언트 개입 차단", "조건부 분기(Read→Check→Write)", "주 용도"],
          rows: [
            [
              "Pipelining",
              "우수 (N개 명령 → 1 RTT)",
              "차단 안 함 (중간에 다른 명령 끼어듦)",
              "불가",
              "서로 독립적인 대량 조회/적재(배치 캐시 워밍)",
            ],
            [
              "MULTI / EXEC (+ WATCH)",
              "1 RTT (큐잉 응답 제외 시)",
              "EXEC 시점 일괄 실행 (중간 개입 없음)",
              "제한적 (`WATCH` 충돌 시 Abort 후 재시도)",
              "단순 다중 쓰기 묶음 (주의: 런타임 에러 시 롤백 안 됨)",
            ],
            [
              "Lua Script (`EVAL` / `EVALSHA`)",
              "1 RTT (스크립트 내부 다중 명령)",
              "스크립트 전체가 거대한 단일 명령으로 실행",
              "완벽 지원 (`redis.call` 결과로 즉시 분기)",
              "선착순 재고 차감, 분산 락 해제, Rate Limiter",
            ],
          ],
        },
        {
          type: "code",
          title: "조건부 재고 차감을 단일 원자 연산으로 묶는 Lua Script",
          language: "lua",
          code: `-- KEYS[1]: stock:{sku_id}
-- ARGV[1]: 차감 수량 (quantity)
local current = tonumber(redis.call('GET', KEYS[1]))
if not current then
    return -1 -- 키 없음 (재고 미초기화)
end

local qty = tonumber(ARGV[1])
if current < qty then
    return 0  -- 재고 부족
end

return redis.call('DECRBY', KEYS[1], qty) -- 차감 후 남은 재고 반환`,
          explanation:
            "애플리케이션에서 `GET`으로 재고를 읽고 Java/Go 코드에서 비교한 뒤 `DECRBY`를 호출하면 그 틈(2 RTT 사이)에 다른 요청이 끼어들어 마이너스 재고가 발생합니다. Lua 스크립트는 스크립트 전체가 끝날 때까지 다른 명령을 실행하지 않으므로 별도 락 없이도 동시성 정합성이 보장됩니다.",
        },
      ],
      thinkFirst: {
        question:
          "선착순 쿠폰 100장 발급 로직을 Redis `MULTI/EXEC`로 감싸서 `GET coupon:count` 후 애플리케이션에서 0보다 크면 `DECR`을 호출하게 구현했습니다. 왜 이 코드는 여전히 101명 이상에게 쿠폰을 발급할까요?",
        hint: "`MULTI` 블록 안에서 `GET`을 실행하면 결과가 언제 돌아오는지 생각해 보세요.",
        answer:
          "`MULTI` 블록에 들어간 명령은 즉시 실행되지 않고 큐에 쌓이기만 해서 `GET` 결과를 받아 조건 분기(`if count > 0`)를 할 수 없습니다. 어쩔 수 없이 `MULTI` 밖에서 `GET`을 먼저 치면 `GET`과 `MULTI/DECR` 사이에 다른 클라이언트가 끼어드는 Race Condition이 발생합니다. `WATCH`로 낙관적 락을 걸어도 고경합 환경에서는 재시도가 폭주합니다.",
        backendTakeaway:
          "조건부 읽기-판단-수정 로직은 `MULTI/EXEC`가 아니라 **Lua Script**(`EVALSHA`)로 서버 측에서 단일 원자 블록으로 처리해야 합니다.",
      },
    },
    {
      id: "ch3-persistence-ha-cluster",
      number: "03",
      title: "영속성, 고가용성(HA)과 수평 확장",
      lead: "메모리는 휘발성입니다. 장애 시 데이터를 얼마나 살릴지(RDB vs AOF), 마스터가 죽었을 때 누가 승격할지(Sentinel), 메모리가 단일 서버 한계를 넘을 때 어떻게 쪼갤지(Cluster)를 설계해야 운영 단계로 넘어갈 수 있습니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 7,
          imagePath: "/images/redis-slides/slide-07.jpg",
          title: "영속성 아키텍처: RDB 스냅샷 vs AOF 로그",
          detailSlug: "slide-07-persistence-rdb-aof",
          caption:
            "RDB는 `fork()` 기반 Copy-on-Write로 시점 스냅샷을 떠 복구가 빠르고, AOF는 모든 쓰기 명령을 기록해 데이터 유실을 최소화(`everysec` 기준 최대 1초)합니다.",
          keyInsight:
            "실무 정석은 RDB(빠른 복구) + AOF(최소 유실)를 결합한 Hybrid(`aof-use-rdb-preamble yes`) 전략이며, `fork()` CoW 메모리 스파이크에 대비해 가용 RAM의 50~60% 상한을 지켜야 합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "**RDB(Redis Database)**는 특정 시점의 메모리 전체를 바이너리 파일(`dump.rdb`)로 덤프합니다. 메인 프로세스가 `fork()`로 자식 프로세스를 띄워 디스크에 쓰게 하므로 메인 이벤트 루프는 멈추지 않습니다. 다만 리눅스 커널의 **Copy-on-Write(CoW)** 특성상 스냅샷 뜨는 도중 쓰기 트래픽이 몰리면 수정되는 4KB 페이지마다 물리 메모리가 복제되어 메모리 사용량이 최대 2배까지 튈 수 있습니다. 특히 리눅스의 **THP(Transparent Huge Pages)**가 켜져 있으면 4KB가 아니라 2MB 단위로 페이지가 복사되어 지연과 메모리 폭증이 수백 배 심해집니다.",
            "**AOF(Append-Only File)**는 실행된 모든 쓰기 명령을 순차 로그로 남깁니다. `appendfsync everysec` 설정을 쓰면 1초마다 백그라운드 스레드가 `fsync()`를 호출해 성능 저하를 막으면서도 최대 1초치 유실로 방어합니다. 실무에서는 RDB의 빠른 로딩 속도와 AOF의 높은 내구성을 결합한 **Hybrid 영속성(`aof-use-rdb-preamble yes`)**을 켜서 AOF Rewrite 시 앞부분을 RDB 바이너리로 압축하고 그 뒤 변경분만 RESP 명령으로 이어 붙입니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 8,
          imagePath: "/images/redis-slides/slide-08.jpg",
          title: "고가용성 1: Sentinel Quorum과 Failover 프로세스",
          detailSlug: "slide-08-sentinel-quorum-failover",
          caption:
            "홀수 대의 Sentinel이 Gossip으로 마스터를 감시하다가 1대가 SDOWN을 감지하고, Quorum(과반) 합의로 ODOWN이 확정되면 리더 Sentinel이 Replica를 새 마스터로 승격시킵니다.",
          keyInsight:
            "Redis 복제는 기본이 비동기(Asynchronous)이므로 Failover 직후 마스터에만 쓰이고 복제되지 못한 최근 쓰기가 유실될 수 있습니다. 정합성이 중요하면 `WAIT`를 고려해야 합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "Sentinel 아키텍처는 장애 판정을 두 단계로 나눕니다. 한 Sentinel 노드가 마스터의 Ping 응답을 받지 못하면 우선 자기 기준의 **`SDOWN`(Subjective Down, 주관적 다운)**으로 표시합니다. 네트워크 일시 단절로 자기만 못 본 것일 수 있기 때문입니다. 이어서 다른 Sentinel들에게 질의해 설정된 **`quorum`(보통 N/2 + 1) 이상**이 마스터 불능에 동의하면 비로소 **`ODOWN`(Objective Down, 객관적 다운)**을 선포하고 Failover에 들어갑니다.",
            "이때 주의할 점은 Redis의 기본 Master→Replica 복제가 **비동기**라는 사실입니다. 클라이언트가 마스터에 `SET` 성공 응답을 받은 직후 마스터가 전원이 꺼지면, 아직 Replica로 넘어가지 못한 마지막 몇 밀리초 분량의 데이터는 새 마스터 승격 후 증발합니다. 쓰기 유실을 더 좁혀야 할 때는 `min-replicas-to-write` 설정으로 고립된 옛 마스터(Split-Brain)로의 쓰기를 막거나 `WAIT` 명령으로 최소 복제본 동기화를 확인합니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 9,
          imagePath: "/images/redis-slides/slide-09.jpg",
          title: "고가용성 2: 수평 확장을 위한 Redis Cluster 샤딩",
          detailSlug: "slide-09-cluster-hash-slots",
          caption:
            "데이터를 `CRC16(key) % 16384` 연산으로 16,384개 해시 슬롯에 분산하고, 클라이언트가 잘못된 노드에 요청하면 `MOVED` 리다이렉션으로 정확한 노드를 안내합니다.",
          keyInsight:
            "프록시 없이 스마트 클라이언트가 슬롯 맵을 캐싱해 직접 통신하며, 다중 키 연산(MGET/Lua/Transaction)은 `{hash_tag}`로 동일 슬롯에 묶어야 `CROSSSLOT` 에러를 피합니다.",
        },
        {
          type: "callout",
          variant: "backend-tip",
          title: "Cluster 환경에서 `MGET`과 Lua Script가 실패하는 단골 원인: `CROSSSLOT`",
          body: "Cluster에서는 키들이 서로 다른 마스터 노드에 흩어져 있으므로, `MGET user:100:profile user:100:cart`처럼 슬롯이 다른 키를 한 명령/Lua 스크립트에 넣으면 `CROSSSLOT Keys in request don't hash to the same slot` 에러가 발생합니다. 반드시 중괄호 Hash Tag(`{user:100}:profile`, `{user:100}:cart`)를 사용해 중괄호 내부 문자열만으로 `CRC16`을 계산하게 강제해야 합니다.",
        },
        {
          type: "code",
          title: "운영 Redis 영속성·THP·Cluster Hash Tag 핵심 설정",
          language: "yaml",
          code: `# redis.conf (Hybrid 영속성 + Split-Brain 방어)
appendonly: "yes"
appendfsync: "everysec"
aof-use-rdb-preamble: "yes"      # RDB 프리앰블 + AOF 증분 결합
no-appendfsync-on-rewrite: "yes" # BGREWRITEAOF 중 fsync 경합 지연 완화
min-replicas-to-write: 1         # 연결된 Replica가 1대 미만이면 쓰기 거부
min-replicas-max-lag: 10         # 복제 지연 10초 초과 Replica는 카운트 제외

# Cluster 다중 키 원자성 예시 (Hash Tag 적용)
# CRC16("order:42") % 16384 -> 두 키가 항상 같은 마스터 노드의 동일 슬롯에 배치됨
# SET {order:42}:status "PAID"
# SET {order:42}:amount "59000"`,
          explanation:
            "운영 OS에서는 `echo never > /sys/kernel/mm/transparent_hugepage/enabled`로 THP를 반드시 비활성화해야 `BGSAVE`나 `BGREWRITEAOF` 도중의 CoW 메모리 스파이크를 막을 수 있습니다.",
        },
      ],
      thinkFirst: {
        question:
          "3대의 Redis Sentinel 중 1대가 네트워크 단절로 마스터와 끊어졌습니다. `quorum = 2`로 설정되어 있다면 자동 Failover가 일어날까요? 반대로 마스터는 살아있는데 Sentinel 3대가 모두 다른 가용 영역(AZ)에 있어 마스터와만 통신이 끊겼다면 어떤 일이 벌어질까요?",
        hint: "SDOWN과 ODOWN의 조건, 그리고 클라이언트가 옛 마스터와 새 마스터 양쪽에 쓰는 Split-Brain 상황을 떠올려 보세요.",
        answer:
          "첫 번째 경우 Sentinel 1대만 `SDOWN`을 감지하고 나머지 2대는 마스터와 정상이므로 `quorum(2)`을 채우지 못해 Failover가 일어나지 않습니다. 두 번째 경우 Sentinel 3대가 `ODOWN`을 합의해 Replica를 새 마스터로 승격시키지만, 옛 마스터는 자신이 죽은 줄 모르고 기존 클라이언트 요청을 계속 받을 수 있습니다(Split-Brain).",
        backendTakeaway:
          "옛 마스터의 고립 쓰기를 막으려면 `min-replicas-to-write 1`과 `min-replicas-max-lag 10`을 설정해 복제본 연결이 끊긴 마스터가 스스로 쓰기를 차단하게 해야 합니다.",
      },
    },
    {
      id: "ch4-eviction-production",
      number: "04",
      title: "메모리 방출과 실무 장애 방어 패턴",
      lead: "트래픽이 폭주할 때 캐시는 메모리가 차거나, 인기 키의 TTL이 동시에 만료되거나, 분산 락이 조기 해제되면서 DB까지 연쇄 장애를 일으킵니다. 실무에서 가장 자주 마주치는 세 가지 방어 패턴을 다룹니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 10,
          imagePath: "/images/redis-slides/slide-10.jpg",
          title: "메모리 관리: Maxmemory와 방출(Eviction) 정책",
          detailSlug: "slide-10-maxmemory-eviction-approx",
          caption:
            "`maxmemory`에 도달하면 `allkeys`/`volatile` 범위와 `LRU`/`LFU`/`Random` 정책으로 키를 방출하며, 엄격한 정렬 대신 `maxmemory-samples=5` 랜덤 샘플링 근사치로 CPU/메모리 오버헤드를 극적으로 낮춥니다.",
          keyInsight:
            "엄격한 LRU 연결 리스트를 유지하면 포인터 메모리와 CPU 비용이 폭증합니다. Redis는 5개 무작위 샘플링 근사치로 95% 이상의 정확도와 극강의 속도를 동시에 얻습니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "Redis는 `maxmemory` 한계에 닿았을 때 **대상 범위(`allkeys` vs `volatile`)**와 **선정 기준(`lru`, `lfu`, `random`)**, 또는 쓰기를 거부하는 **`noeviction`** 중 하나를 선택합니다. 순수 캐시 서버라면 TTL을 깜빡한 키까지 비워 메모리 고갈을 막는 `allkeys-lru`나 빈도 기반 `allkeys-lfu`가 안전하고, 영속 데이터와 캐시가 섞여 있다면 TTL이 붙은 키만 지우는 `volatile-lru`가 적합합니다.",
            "주목할 점은 Redis가 전체 키를 이중 연결 리스트로 줄 세우는 엄격한(Exact) LRU를 쓰지 않는다는 것입니다. 대신 `redisObject` 내부의 24비트 `lru` 필드만 기록해 두고, 메모리가 부족할 때마다 **무작위로 `maxmemory-samples`(기본 5)개 키만 뽑아** 그중 가장 오래되었거나(LRU) 덜 쓰인(LFU) 키를 날립니다. 샘플 수를 `10`으로 올리면 정확도가 거의 완벽한 LRU에 근접하지만 그만큼 CPU 사이클을 더 씁니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 11,
          imagePath: "/images/redis-slides/slide-11.jpg",
          title: "실무 운영 패턴 1: 캐시 스탬피드(Thundering Herd) 방어",
          detailSlug: "slide-11-cache-stampede-defense",
          caption:
            "인기 키의 TTL이 만료되는 찰나 수천 건의 요청이 동시에 DB로 쏟아지는 현상을 Mutex Lock(단일 갱신)이나 확률적 조기 만료(PER + Jitter)로 차단합니다.",
          keyInsight:
            "Mutex Lock은 구현이 간단하지만 대기(Wait) 지연이 발생하므로, 초고트래픽 핵심 키에는 만료 전 미리 갱신하는 PER(확률적 조기 만료) 전략이 효과적입니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "초당 5,000건씩 조회되는 메인 배너 캐시의 TTL이 `00:00:00`에 만료되면, 그 0.1초 사이에 들어온 수백 개 워커가 전부 Cache Miss를 겪고 일제히 DB에 무거운 조인 쿼리를 날립니다. DB 커넥션 풀이 고갈되고 응답이 느려지면 다시 더 많은 캐시 미스가 쌓이는 **캐시 스탬피드(Cache Stampede / Thundering Herd)** 장애가 터집니다.",
            "1차 방어선인 **Mutex Lock**은 `SET lock:banner 1 NX PX 3000`에 성공한 단 1개 요청만 DB를 조회해 캐시를 채우고 나머지는 짧게 대기 후 재조회하게 만듭니다. 더 진보된 **PER(Probabilistic Early Expiration)**은 TTL이 완전히 끝나기 전 지터(Jitter) 구간에 들어선 요청 중 하나가 확률적 수식(`-delta * beta * ln(rand()) >= ttlRemaining`)으로 조기 당첨되어 백그라운드에서 캐시를 미리 갱신하므로, 사용자 요청이 락 대기로 멈추는 일조차 없앱니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 12,
          imagePath: "/images/redis-slides/slide-12.jpg",
          title: "실무 운영 패턴 2: 안전한 동시성 제어 (분산 락)",
          detailSlug: "slide-12-distributed-lock-watchdog",
          caption:
            "`SET lock_key unique_value NX PX 10000`으로 원자적 획득 + TTL 데드락 방어를 걸고, 작업이 길어지면 Watchdog으로 연장하며, 해제 시에는 반드시 Lua Script로 소유자 검증 후 삭제합니다.",
          keyInsight:
            "단순 `DEL lock_key`는 A의 락이 만료된 뒤 B가 잡은 락을 A가 지워버리는 치명적 동시성 사고를 유발합니다. Lua 소유권 검증은 선택이 아니라 필수입니다.",
        },
        {
          type: "code",
          title: "분산 락 안전 획득 + Watchdog 개념 + Lua 소유권 검증 해제",
          language: "lua",
          code: `-- [획득] 반드시 원자적 단일 명령으로 소유자 UUID와 만료 시간(PX)을 함께 설정
-- SET lock:inventory:1001 "client-uuid-9f2a" NX PX 10000

-- [연장] Redisson Watchdog 등 백그라운드 스레드가 주기적(leaseTime/3)으로 실행
if redis.call("GET", KEYS[1]) == ARGV[1] then
    return redis.call("PEXPIRE", KEYS[1], ARGV[2])
else
    return 0
end

-- [해제] GET으로 내 unique_value인지 확인하고 일치할 때만 DEL (원자적 실행)
if redis.call("GET", KEYS[1]) == ARGV[1] then
    return redis.call("DEL", KEYS[1])
else
    return 0
end`,
          explanation:
            "클라이언트 A가 GC Stop-the-World로 12초간 멈춘 사이 10초짜리 락이 만료되어 클라이언트 B가 락을 획득했다고 가정해 봅시다. 뒤늦게 깨어난 A가 검증 없이 `DEL`을 날리면 B의 락이 날아가 락이 완전히 깨집니다. `unique_value` 비교 + `DEL`을 Lua로 묶어야만 이 사고를 막을 수 있습니다.",
        },
      ],
      thinkFirst: {
        question:
          "재고 차감 분산 락을 구현할 때 `SET lock:sku1 1 NX PX 5000`으로 락을 잡았는데, 가끔 결제 외부 API 응답이 6초 걸려 락이 조기 만료되고 다른 요청이 동시에 진입합니다. 반대로 TTL을 60초로 넉넉히 늘렸더니 서버가 죽었을 때 60초 동안 아무도 그 상품을 못 삽니다. 어떻게 이 딜레마를 해결할까요?",
        hint: "고정된 긴 TTL 대신 '살아있음을 알리는 주기적 연장' 메커니즘을 떠올려 보세요.",
        answer:
          "초기 TTL은 짧게(예: 10~30초) 잡되, 락을 쥔 워커 프로세스가 살아있는 동안에만 백그라운드 스레드(**Watchdog**, 예: Redisson의 10초마다 30초로 연장)가 TTL을 갱신해 줍니다. 프로세스가 정상 로직을 오래 돌릴 때는 락이 유지되고, 프로세스가 `SIGKILL`/크래시로 죽으면 Watchdog도 함께 멈추므로 짧은 TTL 뒤 자동으로 락이 풀립니다.",
        backendTakeaway:
          "분산 락의 네 가지 기둥은 **① 원자적 획득(`SET NX PX`) ② 고유 토큰(`unique_value`) ③ Lua 소유권 검증 해제 ④ Watchdog 기반 TTL 자동 연장**입니다.",
      },
    },
    {
      id: "ch5-decision-matrix",
      number: "05",
      title: "상황별 Redis 아키텍처 설계 결단",
      lead: "Redis는 만능 은탄환이 아닙니다. 비즈니스 요구사항(지연 시간, 유실 허용 여부, 트래픽 규모, 원자성)에 따라 자료구조·HA 토폴로지·영속성/메모리 정책을 정밀하게 조립해야 합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 13,
          imagePath: "/images/redis-slides/slide-13.jpg",
          title: "종합: 상황별 Redis 아키텍처 설계 결단 (Decision Matrix)",
          detailSlug: "slide-13-architecture-decision-matrix",
          caption:
            "실시간 리더보드, 이벤트 큐, 글로벌 세션 스토어, 재고 차감 분산 락 등 4가지 대표 시나리오에 맞춰 자료구조·HA/확장성·영속성/메모리 정책을 조합하는 최종 아키텍처 매트릭스입니다.",
          keyInsight:
            "Redis는 단순 캐시가 아니라 비즈니스 요구사항에 따라 자료구조·HA·영속성을 조립하는 고성능 인메모리 데이터 엔진입니다.",
        },
        {
          type: "table",
          title: "대표 백엔드 시나리오별 Redis 조합 매트릭스",
          headers: ["요구사항 (Use Case)", "자료구조 & 메커니즘", "HA & 확장성", "영속성 & 방출 정책"],
          rows: [
            [
              "실시간 초고속 랭킹 보드",
              "`ZSet` (Hash + SkipList `O(log N)`)",
              "`Sentinel` (자동 Failover + Replica 읽기 분산)",
              "`RDB` 스냅샷 (백업용, 쓰기 지연 최소화)",
            ],
            [
              "대규모 마이크로서비스 이벤트 큐",
              "`Streams` (`XREADGROUP` + `XACK` + PEL)",
              "`Cluster` (16,384 슬롯 파티셔닝, 수평 확장)",
              "`AOF everysec` (1초 단위 동기화, 내구성 확보)",
            ],
            [
              "임시 글로벌 세션 / 단순 캐시",
              "`String` / `Hash` (`TTL`, `embstr`/`listpack`)",
              "`Master-Replica` (단순 복제 및 빠른 대체)",
              "영속성 끄기 + `allkeys-lru` 또는 `volatile-lru`",
            ],
            [
              "재고 차감 / 결제 분산 락",
              "`SET NX PX` + `Lua` 소유권 검증 해제",
              "Watchdog + (다중 독립 마스터 시 Redlock 검토) + DB 낙관적/비관적 락 이중화",
              "`AOF always` 권장 (락 상태 유실 방어) + `noeviction`",
            ],
          ],
        },
        {
          type: "callout",
          variant: "insight",
          title: "분산 락 전용 Redis에 `allkeys-lru`를 켜면 생기는 대참사",
          body: "세션 캐시와 분산 락을 같은 Redis 인스턴스에 섞어 쓰고 `allkeys-lru`를 켜두면, 메모리 한계에 닿았을 때 락 키가 Eviction으로 강제 삭제되면서 **동시에 두 요청이 락을 쥐는 정합성 사고**가 발생합니다. 분산 락이나 큐 용도의 Redis는 반드시 캐시용 Redis와 인스턴스를 물리적으로 분리하고 **`noeviction`** 정책을 적용해야 합니다.",
        },
      ],
      thinkFirst: {
        question:
          "신규 커머스 프로젝트에서 '상품 상세 조회 캐시'와 '선착순 100명 한정 재고 차감 분산 락'을 비용 절감을 위해 Redis 클러스터 1대에 같이 올리려고 합니다. 아키텍트 입장에서 반드시 분리하거나 경고해야 할 설정 충돌 2가지는 무엇일까요?",
        hint: "Eviction 정책(`allkeys-lru` vs `noeviction`)과 영속성(`off/RDB` vs `AOF`) 또는 Failover 시 데이터 유실 관점에서 생각해 보세요.",
        answer:
          "첫째, **Eviction 정책 충돌**입니다. 상품 캐시는 메모리가 차면 오래된 키를 비워야(`allkeys-lru`) 서비스가 안 죽지만, 분산 락 키가 방출되면 동시성 제어가 무너집니다(`noeviction` 필수). 둘째, **영속성 및 Failover 정책 충돌**입니다. 캐시는 Disk I/O를 끄고 성능을 극대화하지만, 락/재고 상태는 마스터 재시작이나 Failover 시 유실되면 초과 판매가 터지므로 `AOF` 및 복제 안전장치(`min-replicas-to-write`)가 필요합니다.",
        backendTakeaway:
          "운영 환경에서는 목적에 따라 **Cache용 Redis(휘발·LRU 허용)**와 **Lock/State/Stream용 Redis(영속·`noeviction`)**를 논리적·물리적으로 격리해 설계합니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "redis-audit-1",
      prompt:
        "Redis가 싱글 스레드 명령어 실행 구조를 가지면서도 초당 수십만 요청을 처리하는 이유와, 반대로 `O(N)` 명령어가 왜 전체 장애로 번지는지 설명할 수 있는가?",
      checkHint: "epoll/kqueue I/O 멀티플렉싱 + 이벤트 큐 + Lock-Free 순차 실행 vs 단일 루프 블로킹",
    },
    {
      id: "redis-audit-2",
      prompt:
        "`redisObject`(16B)에서 `embstr`(44B 이하)와 `raw`의 차이, `ziplist`에서 `listpack`으로 바뀐 이유(Cascade Update), `mem_fragmentation_ratio` 정상 범위(1.0~1.5)를 말할 수 있는가?",
      checkHint: "64B 단일 malloc 캐시 친화성, prevlen 연쇄 수정 제거, jemalloc 단편화 및 Swap 징후(< 1.0)",
    },
    {
      id: "redis-audit-3",
      prompt:
        "ZSet(Hash+SkipList)의 시간 복잡도, Streams의 PEL/`XACK`, 그리고 `MULTI/EXEC` 대신 Lua Script를 써야 하는 조건부 원자성 사례를 구분할 수 있는가?",
      checkHint: "ZSCORE O(1) & ZRANGE O(log N) / XREADGROUP + XACK / Read-Check-Write 단일 원자 블록",
    },
    {
      id: "redis-audit-4",
      prompt:
        "RDB(`fork` CoW + THP 주의)와 AOF(`everysec`) 하이브리드 방식, Sentinel `SDOWN`/`ODOWN` Quorum, Cluster 16,384 슬롯 및 `{hash_tag}`의 역할을 설명할 수 있는가?",
      checkHint: "CoW 메모리 2배 위험(RAM 50~60% 제한), aof-use-rdb-preamble, CRC16(tag) % 16384",
    },
    {
      id: "redis-audit-5",
      prompt:
        "`maxmemory-samples=5` 근사 Eviction 원리, 캐시 스탬피드 방어(Mutex vs PER), 분산 락 4요소(`SET NX PX`, 고유값, Watchdog, Lua 검증 해제)를 실무 사례로 설명할 수 있는가?",
      checkHint: "샘플링 기반 근사치, 조기 갱신 Jitter로 대기 제거, 단순 DEL 금지 및 noeviction 분리",
    },
  ],
};
