import type { StudyStageMeta, StudyTopicCatalogItem } from "../study-hub/types";

export const REDIS_STAGES: readonly StudyStageMeta[] = [
  {
    id: "stage1-architecture",
    order: 1,
    code: "Stage 1",
    title: "Architecture & Memory",
    koreanTitle: "아키텍처와 메모리 원리",
    focus: "이벤트 루프 · 인코딩",
    description:
      "`aeEventLoop`와 `epoll`/`kqueue` I/O 멀티플렉싱, `redisObject`·`SDS`·`listpack` 내부 인코딩과 `jemalloc` 단편화, 그리고 Pipelining · `MULTI/EXEC` · Lua Script의 원자성 경계를 다룹니다.",
  },
  {
    id: "stage2-data-structures",
    order: 2,
    code: "Stage 2",
    title: "Data Structures & Patterns",
    koreanTitle: "자료구조와 실무 패턴",
    focus: "컬렉션 · Streams",
    description:
      "String·Hash·List의 실무 캐싱/큐 패턴, `Set`·`Sorted Set`(`SkipList`) 기반 실시간 리더보드·지연 큐·Rate Limiter, 그리고 Pub/Sub 한계를 보완하는 Redis Streams와 Kafka 비교를 정리합니다.",
  },
  {
    id: "stage3-persistence-ha",
    order: 3,
    code: "Stage 3",
    title: "Persistence, HA & Cluster",
    koreanTitle: "영속성 · HA · 클러스터링",
    focus: "복제 · 샤딩",
    description:
      "RDB(CoW `fork`)·AOF(`appendfsync`)·Hybrid 영속성 전략, Master-Replica 복제(`PSYNC`, `WAIT`)와 Sentinel Failover, 그리고 16,384 Hash Slot 기반 Redis Cluster와 Hash Tag 설계를 다룹니다.",
  },
  {
    id: "stage4-memory-locks",
    order: 4,
    code: "Stage 4",
    title: "Eviction, Incidents & Locks",
    koreanTitle: "메모리 · 장애 대응 · 분산 락",
    focus: "운영 · 동시성",
    description:
      "`maxmemory` Eviction(근사 LRU/Morris Counter LFU)과 OOM 방지, 캐시 3대 장애(Stampede/Penetration/Avalanche) & `SCAN` 회피, 분산 락(`SET NX PX`·Watchdog·Redlock 논쟁)으로 면접을 완성합니다.",
  },
];

export const REDIS_CATALOG: readonly StudyTopicCatalogItem[] = [
  // Stage 1: Architecture & Memory
  {
    slug: "redis-single-thread-event-loop-io",
    stageId: "stage1-architecture",
    orderInStage: 1,
    code: "RD-01",
    title: "Redis는 왜 싱글 스레드인데 빠른가? 이벤트 루프와 I/O 멀티플렉싱",
    summary:
      "`aeEventLoop` 기반 `epoll`/`kqueue` I/O 멀티플렉싱, Lock-free 인메모리 처리, 그리고 `BIO`·`io-threads`의 역할 분리를 정리합니다.",
    status: "published",
    interviewLevel: "Core",
    estimatedMinutes: 14,
    keywords: ["Event Loop", "epoll", "I/O Multiplexing", "io-threads", "BIO"],
  },
  {
    slug: "redis-object-internal-encoding-memory",
    stageId: "stage1-architecture",
    orderInStage: 2,
    code: "RD-02",
    title: "`redisObject`, 내부 인코딩(`int`/`embstr`/`listpack`/`skiplist`)과 메모리 단편화",
    summary:
      "`redisObject` 16B 헤더와 `SDS`, `ziplist` Cascade Update를 없앤 `listpack` 승격 규칙, `jemalloc` 단편화(`mem_fragmentation_ratio`) 진단을 다룹니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 15,
    keywords: ["redisObject", "SDS", "embstr", "listpack", "jemalloc"],
  },
  {
    slug: "redis-pipelining-lua-transactions",
    stageId: "stage1-architecture",
    orderInStage: 3,
    code: "RD-03",
    title: "Pipelining, `MULTI/EXEC` 트랜잭션과 Lua Script 원자성 보장",
    summary:
      "RTT를 압축하는 Pipelining, Rollback이 없는 `MULTI/EXEC` + `WATCH` 낙관적 락, 조건부 원자 연산을 위한 Lua Script와 Redis Functions를 비교합니다.",
    status: "published",
    interviewLevel: "Core",
    estimatedMinutes: 14,
    keywords: ["Pipelining", "MULTI/EXEC", "WATCH", "Lua Script", "Functions"],
  },

  // Stage 2: Data Structures & Patterns
  {
    slug: "redis-string-hash-list-patterns",
    stageId: "stage2-data-structures",
    orderInStage: 1,
    code: "RD-04",
    title: "String, Hash, List 내부 구조와 캐싱·세션·경량 큐 활용",
    summary:
      "String 카운터·Bitmap, Hash(`listpack`, `HEXPIRE`) vs JSON String 비교, `quicklist` 기반 List의 `LTRIM` 상한 및 `BLMOVE` 신뢰성 큐 패턴을 다룹니다.",
    status: "published",
    interviewLevel: "Core",
    estimatedMinutes: 14,
    keywords: ["String", "Bitmap", "Hash", "quicklist", "BLMOVE"],
  },
  {
    slug: "redis-set-zset-leaderboard-rate-limiter",
    stageId: "stage2-data-structures",
    orderInStage: 2,
    code: "RD-05",
    title: "Set, Sorted Set(SkipList)과 실시간 랭킹·지연 큐·Rate Limiter 구현",
    summary:
      "`Set`(`intset`, `SINTERCARD`)과 `Sorted Set`(`Hash Table + SkipList`) 이중 구조를 바탕으로 리더보드·지연 큐·Sliding Window Rate Limiter를 설계합니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 15,
    keywords: ["Sorted Set", "SkipList", "Leaderboard", "Delayed Queue", "Rate Limiter"],
  },
  {
    slug: "redis-streams-pubsub-comparison",
    stageId: "stage2-data-structures",
    orderInStage: 3,
    code: "RD-06",
    title: "Pub/Sub의 한계와 Redis Streams(`XREADGROUP`/`XACK`) vs Kafka 비교",
    summary:
      "Fire-and-Forget Pub/Sub(및 Sharded Pub/Sub)과 PEL·`XACK`·`XAUTOCLAIM`을 갖춘 Redis Streams를 분석하고 Kafka와의 아키텍처 선택 기준을 제시합니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 15,
    keywords: ["Pub/Sub", "Redis Streams", "XREADGROUP", "XACK", "Kafka"],
  },

  // Stage 3: Persistence, HA & Cluster
  {
    slug: "redis-persistence-rdb-aof-hybrid",
    stageId: "stage3-persistence-ha",
    orderInStage: 1,
    code: "RD-07",
    title: "영속성(Persistence): RDB(CoW `fork`) vs AOF(`appendfsync`) vs Hybrid 전략",
    summary:
      "`BGSAVE`의 `fork()` 페이지 테이블 지연과 Copy-on-Write(THP 위험), `AOF` `everysec` & Multi-Part Rewrite, Hybrid 복구 우선순위를 정리합니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 15,
    keywords: ["RDB", "AOF", "Copy-on-Write", "THP", "Hybrid Persistence"],
  },
  {
    slug: "redis-replication-and-sentinel-ha",
    stageId: "stage3-persistence-ha",
    orderInStage: 2,
    code: "RD-08",
    title: "Master-Replica 복제(`PSYNC`, `WAIT`)와 Sentinel 자동 Failover",
    summary:
      "`repl-backlog-size` 기반 부분 재동기화(`PSYNC`), `WAIT`·`min-replicas-to-write`의 Split-Brain 방어, Sentinel `SDOWN`/`ODOWN` Quorum 합의를 다룹니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 15,
    keywords: ["Replication", "PSYNC", "WAIT", "Sentinel", "Split-Brain"],
  },
  {
    slug: "redis-cluster-hash-slots-resarding",
    stageId: "stage3-persistence-ha",
    orderInStage: 3,
    code: "RD-09",
    title: "Redis Cluster: 16,384 Hash Slot 샤딩, Gossip 프로토콜과 Hash Tag(`{key}`)",
    summary:
      "16,384 슬롯과 `+10000` Gossip 버스, 리샤딩 중 `MOVED` vs `ASK` 리다이렉션, `CROSSSLOT` 해결을 위한 Hash Tag와 Hot Slot 편향 주의점을 정리합니다.",
    status: "published",
    interviewLevel: "Staff",
    estimatedMinutes: 15,
    keywords: ["Redis Cluster", "Hash Slot", "Gossip", "MOVED/ASK", "Hash Tag"],
  },

  // Stage 4: Eviction, Incidents & Locks
  {
    slug: "redis-eviction-policies-oom-prevention",
    stageId: "stage4-memory-locks",
    orderInStage: 1,
    code: "RD-10",
    title: "`maxmemory`와 Eviction 정책(LRU/LFU) 선택 기준 및 OOM 방지",
    summary:
      "`noeviction`·`allkeys`·`volatile` 8대 정책, `maxmemory-samples` 근사 LRU 및 Morris Counter LFU, Active/Passive TTL 만료와 OOM 방어선을 다룹니다.",
    status: "published",
    interviewLevel: "Core",
    estimatedMinutes: 14,
    keywords: ["maxmemory", "Eviction", "LRU", "LFU", "Active Expiration"],
  },
  {
    slug: "redis-cache-stampede-penetration-avalanche",
    stageId: "stage4-memory-locks",
    orderInStage: 2,
    code: "RD-11",
    title: "캐시 3대 장애(Stampede/Penetration/Avalanche) & Blocking 명령(`KEYS`→`SCAN`) 회피",
    summary:
      "PER·Singleflight·Bloom Filter·Null 캐싱·TTL Jitter를 통한 캐시 장애 방어와 `KEYS *`→`SCAN`, Big Key `UNLINK`, 2-Tier Hot Key 분산을 정리합니다.",
    status: "published",
    interviewLevel: "Senior",
    estimatedMinutes: 15,
    keywords: ["Cache Stampede", "Penetration", "Avalanche", "SCAN", "Big Key"],
  },
  {
    slug: "redis-distributed-lock-redlock-interview",
    stageId: "stage4-memory-locks",
    orderInStage: 3,
    code: "RD-12",
    title: "분산 락(`SET NX PX`+Lua, Redisson Watchdog, Redlock 논쟁) & Redis 면접 총정리",
    summary:
      "`SET NX PX`+Lua 소유권 해제, Redisson Pub/Sub·Watchdog, Fencing Token과 Redlock 논쟁, `@Transactional` 순서 제어까지 총정리합니다.",
    status: "published",
    interviewLevel: "Staff",
    estimatedMinutes: 16,
    keywords: ["Distributed Lock", "Redisson", "Watchdog", "Redlock", "Fencing Token"],
  },
];
