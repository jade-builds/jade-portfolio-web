import type { StudyTopicDetail } from "../../study-hub/types";

export const STAGE4_REDIS_TOPICS: readonly StudyTopicDetail[] = [
  {
    slug: "redis-eviction-policies-oom-prevention",
    stageId: "stage4-memory-locks",
    title: "`maxmemory`와 Eviction 정책(LRU/LFU) 선택 기준 및 OOM 방지",
    subtitle:
      "`noeviction` vs `allkeys`/`volatile` 8가지 정책, 24비트 `lru` 필드 기반 근사 LRU·Morris Counter LFU 알고리즘, 그리고 만료 키 Active/Passive 삭제와 OOM 방어",
    updatedAt: "2026-12-28",
    estimatedMinutes: 14,
    summaryPoints: [
      {
        label: "8가지 Eviction 정책",
        text: "캐시 전용이면 **`allkeys-lru` / `allkeys-lfu`**, 영구 데이터와 캐시가 섞여 있으면 TTL 있는 키만 비우는 **`volatile-*`**, 유실 불가 저장소면 **`noeviction`**(쓰기 에러 반환)을 선택합니다.",
      },
      {
        label: "근사 LRU · LFU",
        text: "Redis는 메모리 절약을 위해 전체 이중 연결 리스트 대신 `redisObject.lru`(24bit)와 **`maxmemory-samples`(기본 5개 랜덤 샘플)**로 근사 LRU 및 **Morris Counter 기반 LFU**(빈도+감쇠)를 계산합니다.",
      },
      {
        label: "OOM 방지 설계",
        text: "`maxmemory`를 물리 RAM의 70~80%(CoW·출력 버퍼 여유분 제외) 이하로 제한하고, `lazyfree-lazy-eviction yes`와 비동기 만료 정리(`hz`)·클라이언트 버퍼 상한을 함께 구성해야 합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "maxmemory-policy-matrix",
        term: "`maxmemory`와 8가지 Eviction 정책 선택 기준",
        englishTerm: "noeviction · allkeys vs volatile · LRU / LFU / TTL / Random",
        oneLineDef:
          "메모리 사용량이 `maxmemory`에 도달했을 때 쓰기 명령을 거부할지(`noeviction`), 어떤 범위(`allkeys` vs `volatile`)의 키를 어떤 우선순위로 내쫓을지 결정합니다.",
        whyItExists:
          "`maxmemory`를 미설정(0)하거나 잘못된 정책을 쓰면 OS OOM Killer가 Redis 프로세스를 강제 종료하거나, 반대로 세션·분산 락처럼 지워지면 안 되는 키가 캐시에 밀려 Eviction되는 참사가 벌어집니다.",
        howItWorks: [
          "**`noeviction` (기본값)**: 메모리 상한 도달 시 읽기(`GET`)는 허용하지만 메모리를 쓰는 모든 명령(`SET`, `LPUSH`, `XADD` 등)에 `OOM command not allowed` 에러를 반환합니다. 메시지 큐(Streams), 분산 락, 영속 저장소 용도에 필수입니다.",
          "**`allkeys-*` vs `volatile-*`**: `allkeys`는 TTL 유무와 무관하게 전체 키를 대상으로 제거하므로 순수 캐시에 안전합니다. `volatile`은 **TTL(`EXPIRE`)이 설정된 키만** 대상으로 삼아 영구 키를 보호하지만, 모든 키에 TTL이 없으면 `noeviction`처럼 쓰기 에러가 발생합니다.",
          "**`volatile-ttl`**: 남은 TTL이 가장 짧은 키부터 우선 제거합니다.",
          "**`allkeys-random` / `volatile-random`**: 균등 액세스 분포에서 샘플링 비용 없이 무작위 제거할 때 씁니다.",
        ],
        comparison: {
          title: "Redis Eviction 정책별 추천 워크로드",
          headers: ["정책명", "대상 · 기준", "적합 워크로드 및 주의점"],
          rows: [
            [
              "`allkeys-lfu` / `allkeys-lru`",
              "모든 키 중 사용 빈도 최저(LFU) / 미사용 최장(LRU)",
              "범용 캐시(파워 법칙 접근 편중이면 **LFU** 우위)",
            ],
            [
              "`volatile-lfu` / `volatile-lru`",
              "TTL 설정된 키 중 LFU / LRU 제거",
              "영구 데이터 + TTL 캐시 혼용 (TTL 없는 키가 꽉 차면 에러)",
            ],
            [
              "`noeviction` (기본값)",
              "제거 안 함, 쓰기 시 `OOM` 에러 반환",
              "분산 락, Streams, 세션 등 **임의 삭제가 치명적인 저장소**",
            ],
          ],
        },
        mentalModel:
          "`allkeys`는 **전부 반납 가능한 대여 도서**, `volatile`은 **반납 기한 딱지가 붙은 책만 골라 치우는 서가**, `noeviction`은 **한 권도 버릴 수 없어 자리가 차면 신규 입고를 거절하는 금고**입니다.",
      },
      {
        id: "approximated-lru-and-lfu",
        term: "근사 LRU와 Morris Counter 기반 LFU(`redisObject.lru` 24bit)",
        englishTerm: "Approximated LRU · Probabilistic LFU · Eviction Pool",
        oneLineDef:
          "모든 키를 포인터로 잇는 정석 LRU/LFU 대신 `redisObject`의 24비트 필드를 재활용해 **랜덤 샘플링 + 16칸 Eviction Pool**로 적은 메모리에서 정밀한 근사를 구현합니다.",
        whyItExists:
          "키가 1억 개일 때 정석 LRU 이중 연결 리스트를 유지하면 키당 앞뒤 포인터 16바이트(=1.6GB)가 추가 낭비되고, 모든 접근마다 리스트 노드를 옮겨야 하기 때문입니다.",
        howItWorks: [
          "**근사 LRU (`maxmemory-samples`, 기본 5)**: 무작위 5개 키를 뽑아 가장 오래 안 쓰인 키를 고르며, Redis 3.0+부터는 길이 16의 **Eviction Pool**을 유지해 직전 샘플보다 더 오래된 후보를 계속 누적·비교하므로 `samples 10`이면 정석 LRU와 거의 같은 적중률을 냅니다.",
          "**LRU의 한계 (Scan Pollution)**: 한 번도 안 쓰이던 과거 로그 10만 건을 배치로 1회 스캔하면, 방금 읽혔다는 이유로 그 10만 건이 최신(Hot) 취급을 받아 평소 자주 쓰이던 인기 키들이 쫓겨납니다.",
          "**Redis LFU (4.0+, `24bit = 16bit 시간 + 8bit 카운터`)**: 상위 16비트는 마지막 감소 시각(분 단위), 하위 8비트(0~255)는 **Morris Counter(확률적 로그 카운터)**로 빈도를 기록합니다. 카운터가 클수록 올라갈 확률이 낮아져 `lfu-log-factor`(기본 10)로 255 안에 수백만 회 히트를 표현하고, `lfu-decay-time`(기본 1분)마다 미접근 키의 카운터를 깎아 과거 인기 키가 영원히 남지 않게 합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "maxmemory-samples",
            role: "Eviction 후보 샘플링 개수(기본 5). `10`으로 올리면 정확도가 정석 LRU에 근접하지만 CPU를 약간 더 씁니다.",
            example: "maxmemory-samples 10",
          },
          {
            name: "lfu-log-factor / lfu-decay-time",
            role: "LFU 빈도 포화 속도(기본 10 -> ~100만 히트에 255 도달)와 미사용 시 카운터 감소 주기(기본 1분)를 제어합니다.",
            example: "lfu-log-factor 10 / lfu-decay-time 1",
          },
        ],
        mentalModel:
          "LRU가 **\"방금 손에 닿은 책이면 일단 책상 위에 남기는 방식\"**이라 청소부(배치 스캔)가 한번 훑고 가면 책상이 엉망이 된다면, LFU는 **\"자주 읽힌 책에 별점(확률 카운터)을 누적하되 시간이 지나면 별점을 조금씩 깎아주는(Decay) 방식\"**입니다.",
      },
      {
        id: "ttl-expiration-and-oom-prevention",
        term: "TTL 만료 키 삭제(Passive + Active)와 OOM 방어선",
        englishTerm: "Lazy Expiration · Active Cycle · Buffer Limits",
        oneLineDef:
          "Redis는 TTL이 지난 키를 즉시 지우지 않고 **조회 시 삭제(Passive)**와 **주기적 랜덤 샘플링 삭제(Active)**를 병행하며, 메모리 폭주를 막기 위해 `maxmemory` 외 버퍼 상한도 관리해야 합니다.",
        whyItExists:
          "수천만 개 키마다 타이머 힙(Timer Heap)을 돌리면 CPU가 과부하되므로 확률적 샘플링으로 정리하되, 만료 키가 대량 적체되어 가용 메모리를 잠식하는 것을 막아야 합니다.",
        howItWorks: [
          "**Passive (Lazy) Expiration**: 클라이언트가 `GET` 등으로 키에 접근할 때 만료 시각이 지났으면 그 자리에서 삭제하고 `nil`을 반환합니다.",
          "**Active Expiration (`serverCron`, `hz`)**: 백그라운드 루프가 초당 `hz`(기본 10)회씩 DB당 20개 만료 키를 랜덤 샘플링해 지우고, 그중 **25% 이상이 만료된 상태면 즉시 재샘플링**합니다(단, 루프 시간 제한 `active-expire-effort` 내에서 수행해 블로킹 방지).",
          "**`maxmemory` 밖의 숨은 메모리 소비**: `client-output-buffer-limit`(Replica/PubSub), `AOF` 버퍼, `fork()` CoW 복제본은 `maxmemory` 제한에 포함되지 않거나 초과를 유발하므로 물리 RAM의 **70~80% 이하**로 `maxmemory`를 설정해야 OS OOM을 피합니다.",
          "**`lazyfree-lazy-eviction yes`**: Eviction으로 대용량 키를 쫓아낼 때 메인 스레드가 멈추지 않도록 `BIO` 스레드로 메모리 해제를 위임합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "lazyfree-lazy-eviction / lazyfree-lazy-expire",
            role: "Eviction이나 TTL 만료로 큰 키가 삭제될 때 메인 루프 블로킹을 막기 위해 `BIO` 스레드 비동기 해제를 켭니다.",
            example: "lazyfree-lazy-eviction yes / lazyfree-lazy-expire yes",
          },
          {
            name: "maxmemory (물리 RAM 대비 70~80%)",
            role: "64GB 서버라면 `maxmemory 45gb` 내외로 잡아 OS, `fork()` CoW, 복제/클라이언트 버퍼 여유를 확보합니다.",
            example: "maxmemory 45gb",
          },
        ],
        mentalModel:
          "TTL 만료는 **유통기한 지난 우유를 손님이 집을 때 치우는 것(Passive)과 직원이 매대 20개씩 무작위로 꺼내 1/4 이상 상했으면 계속 점검하는 것(Active)**의 조합입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "쓰기 전 메모리 체크",
        detail: "명령 실행 전 `used_memory`가 `maxmemory`를 넘었는지 확인하고 초과 시 설정된 Eviction 정책을 발동합니다.",
        tag: "Guard",
      },
      {
        step: "STEP 02",
        title: "샘플링 · Pool 후보 선정",
        detail: "`allkeys` 또는 `volatile` 딕셔너리에서 `maxmemory-samples`개를 뽑아 Eviction Pool과 비교해 최적 희생 키를 고릅니다.",
        tag: "LRU / LFU",
      },
      {
        step: "STEP 03",
        title: "비동기 해제 · 복제 전파",
        detail: "`lazyfree-lazy-eviction yes`이면 `BIO` 스레드에서 메모리를 해제하고, 삭제 이벤트를 Replica/`AOF`에 동기화합니다.",
        tag: "Lazy Free",
      },
      {
        step: "STEP 04",
        title: "Active/Passive TTL 정리",
        detail: "평상시에는 조회 시 Passive 삭제와 `serverCron` 25% 임계 Active 샘플링으로 만료 키 점유를 일정 수준 이하로 유지합니다.",
        tag: "Expiration",
      },
    ],
    architectureMermaid: `flowchart TD
  CMD["쓰기 명령 수신"] --> CHK{"used_memory ><br/>maxmemory?"}
  CHK -->|"No"| EXEC["정상 실행 & Passive TTL 체크"]
  CHK -->|"Yes"| POL{"정책 확인"}
  POL -->|"noeviction"| ERR["OOM 에러 반환"]:::warn
  POL -->|"allkeys / volatile"| SMP["samples개 랜덤 추출<br/>Eviction Pool 비교 (LRU/LFU)"]:::accent
  SMP -->|"lazyfree yes"| BIO["BIO 스레드 비동기 해제 후 쓰기 진행"]`,
    diagramCaption:
      "Redis는 maxmemory 초과 시 정책에 따라 OOM을 반환하거나 랜덤 샘플링 기반 Eviction Pool(LRU/LFU)로 희생 키를 골라 BIO 스레드로 비동기 해제한 뒤 신규 쓰기를 수용합니다.",
    decisionMatrix: [
      {
        scenario: "인기 상품 1%에 조회의 80%가 쏠리는데, 밤마다 배치 작업이 전체 상품 키를 한 번씩 훑고 지나가면 캐시 적중률이 급락한다.",
        choice: "`allkeys-lfu` + `lfu-decay-time` 조정",
        why: "LRU는 배치 스캔이 한 번 읽은 비인기 키를 최신으로 올려 인기 키를 쫓아내지만(Scan Pollution), LFU는 누적 접근 빈도가 높은 인기 키를 안전하게 지켜줍니다.",
        pitfall: "`allkeys-lru`에서 `maxmemory-samples`를 높여도 LRU 구조상 1회성 전체 스캔 오염을 막을 수 없습니다.",
      },
      {
        scenario: "분산 락 키, Redis Streams 메시지, 그리고 일반 캐시 키를 어쩔 수 없이 같은 Redis 인스턴스에 섞어 쓰고 있다.",
        choice: "가장 안전하게는 인스턴스 분리(캐시 vs 상태), 부득이하면 `volatile-lfu` + 상태 키는 TTL 제외/주의",
        why: "단일 인스턴스에 `allkeys-*`를 쓰면 락 키나 Streams가 쫓겨나 정합성이 깨집니다. 단, `volatile-*`도 락 키에는 안전장치로 TTL을 거는 경우가 많아 **인스턴스 물리 분리**가 정답입니다.",
        pitfall: "분산 락 키에도 안전을 위해 TTL을 걸기 때문에 `volatile-*` 정책을 쓰면 락 키까지 Eviction 대상에 포함되어 동시 락 획득 장애가 납니다.",
      },
      {
        scenario: "32GB RAM 서버에서 `maxmemory 30gb`로 잡았는데 `BGSAVE` 도중 Linux OOM Killer가 Redis를 죽였다.",
        choice: "`maxmemory`를 18~22GB 수준으로 하향(여유 30~50% 확보) + THP 비활성화",
        why: "`maxmemory`는 Redis 데이터만 제한할 뿐 `fork()` CoW, Replication Output Buffer, OS 커널/버퍼는 별도 RAM을 소비합니다.",
        pitfall: "`noeviction`으로 바꾼다고 해서 이미 `maxmemory` 아래에서 `fork()` CoW가 소비하는 추가 메모리를 막아주지 못합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd10-q1",
        question: "Redis가 정석 LRU 대신 `maxmemory-samples` 기반 근사 LRU를 쓰는 이유와, LRU 대비 LFU가 유리한 상황은 언제인가요?",
        intent: "메모리 오버헤드 트레이드오프와 Scan Pollution 문제, Morris Counter 원리를 이해하는지 평가합니다.",
        modelAnswer:
          "정석 LRU는 모든 키를 이중 연결 리스트로 묶어야 해 키마다 앞뒤 포인터 16바이트 이상의 메모리 오버헤드가 듭니다. Redis는 이를 없애기 위해 `redisObject`의 24비트 `lru` 필드만 두고, 무작위 `maxmemory-samples`(기본 5개)를 뽑아 **Eviction Pool(16칸)**과 비교해 가장 오래된 키를 제거하는 근사 LRU를 씁니다. 하지만 LRU는 배치 작업 등이 비인기 키를 1회 훑을 때 해당 키들이 최신으로 올라가 기존 핫 키가 밀려나는 **Scan Pollution**에 약합니다. 반면 **LFU**는 8비트 확률 카운터(Morris Counter)로 접근 빈도를 기록하고 시간 감쇠(`lfu-decay-time`)를 적용하므로, 파레토 분포처럼 소수 핫 키에 트래픽이 몰리거나 주기적 스캔이 있는 워크로드에서 훨씬 높은 캐시 히트율을 유지합니다.",
        followUp: "LFU에서 단 8비트(0~255)만으로 어떻게 수백만 번의 조회 빈도를 표현하고 비교할 수 있나요?",
      },
      {
        id: "rd10-q2",
        question: "Redis에 TTL을 설정한 키가 만료 시각이 지났는데도 `INFO memory`의 메모리 사용량이 바로 줄지 않는 이유는 무엇인가요?",
        intent: "Passive/Active 만료 메커니즘과 `jemalloc` 단편화 영향을 함께 설명할 수 있는지 확인합니다.",
        modelAnswer:
          "두 가지 이유가 있습니다. 첫째, Redis는 만료 키마다 타이머를 두지 않고 **Passive(조회 시 삭제)**와 **Active(백그라운드가 주기적으로 20개씩 랜덤 샘플링해 25% 이상 만료 시 반복 삭제)** 방식을 씁니다. 따라서 조회되지 않고 샘플링 확률에서도 빗나간 만료 키는 한동안 메모리에 남아 있다가(최대 전체 키의 ~25%까지 잔존 가능) 점진적으로 정리됩니다. 둘째, Active 삭제가 완료되어 `used_memory`가 줄더라도, `jemalloc` 페이지 내부 단편화 때문에 OS 기준 `used_memory_rss`는 즉시 내려가지 않을 수 있습니다.",
        followUp: "만료 키 정리나 Eviction으로 인해 메인 스레드가 멈추는 것을 막으려면 어떤 설정을 켜야 하나요?",
      },
    ],
    examTraps: [
      {
        trap: "분산 락이나 세션 저장소와 캐시를 한 Redis에 두고 `volatile-lru`를 설정하면 안전할 거라 생각함",
        reason: "영구 키가 아니면 락 키에는 TTL을 설정하는 경우가 많다는 점을 잊습니다.",
        fix: "분산 락(`SET lock NX PX 30000`)과 세션 키에도 모두 TTL이 걸려 있으므로 `volatile-lru`의 제거 대상에 포함됩니다. 락·세션·큐와 캐시는 반드시 별도 Redis 인스턴스로 분리하고 락/큐는 `noeviction`으로 운영해야 합니다.",
      },
      {
        trap: "`maxmemory`를 서버 물리 RAM의 95%로 꽉 채워 설정함",
        reason: "Redis가 `maxmemory`만 지키면 OOM이 절대 안 날 거라 믿습니다.",
        fix: "`fork()` CoW 메모리, `client-output-buffer`(Replica/PubSub), `AOF` 버퍼, OS 페이지/프로세스 메모리를 감안해 `maxmemory`는 통상 물리 RAM의 **60~75%** 선으로 잡아야 안전합니다.",
      },
    ],
    studyChecklist: [
      "`noeviction`, `allkeys-*`, `volatile-*` 8가지 정책의 동작 차이와 인스턴스 분리 원칙을 설명할 수 있다.",
      "근사 LRU(`maxmemory-samples`, Eviction Pool)와 LFU(Morris Counter, `lfu-log-factor`, `lfu-decay-time`)의 차이를 안다.",
      "TTL 만료의 Passive/Active(20개 샘플, 25% 임계치) 메커니즘과 `lazyfree-lazy-eviction` 설정을 설명할 수 있다.",
      "`maxmemory`를 물리 RAM 대비 70% 내외로 잡아야 하는 이유(CoW, 버퍼)를 말할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Key Eviction — Policies, Approximated LRU & LFU",
        url: "https://redis.io/docs/latest/develop/reference/eviction/",
      },
      {
        label: "Redis Commands — EXPIRE & Active Expiration Internals",
        url: "https://redis.io/docs/latest/commands/expire/",
      },
    ],
  },
  {
    slug: "redis-cache-stampede-penetration-avalanche",
    stageId: "stage4-memory-locks",
    title: "캐시 3대 장애(Stampede/Penetration/Avalanche) & Blocking 명령(`KEYS`→`SCAN`) 회피",
    subtitle:
      "Thundering Herd 방어(PER·Singleflight), Bloom Filter & Null 캐싱, TTL Jitter, 그리고 `KEYS *`/Big Key가 유발하는 싱글 스레드 장애 예방",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    summaryPoints: [
      {
        label: "Stampede & Avalanche",
        text: "인기 키 만료 순간 DB에 동시 쿼리가 꽂히는 **Cache Stampede**는 **PER(확률적 조기 갱신)**이나 **Singleflight/분산 락**으로 막고, 동시 대량 만료인 **Avalanche**는 **TTL Jitter(랜덤 오프셋)**로 분산합니다.",
      },
      {
        label: "Cache Penetration",
        text: "DB에도 없는 ID를 악의적·반복적으로 조회해 캐시를 매번 통과하는 현상은 **Null/Empty 값 단기 캐싱**과 **Bloom Filter**(RedisBloom `BF.EXISTS`) 1차 차단으로 방어합니다.",
      },
      {
        label: "Blocking & Big Key",
        text: "`KEYS *` 대신 커서 기반 **`SCAN COUNT`**를 쓰고, 거대 키 삭제는 **`UNLINK`**로 비동기화하며, Hot Key는 **로컬 캐시(2-Tier)**나 키 복제 샤딩으로 부하를 흩어줍니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "cache-three-incidents",
        term: "캐시 3대 장애: Stampede · Penetration · Avalanche",
        englishTerm: "Thundering Herd · Null Caching & Bloom Filter · TTL Jitter",
        oneLineDef:
          "캐시 미스가 RDBMS 연쇄 과부하로 번지는 세 가지 전형적 장애 패턴이며, 각각의 원인이 달라 방어 기법도 분리해 적용해야 합니다.",
        whyItExists:
          "평소 캐시 적중률이 99%인 서비스는 트래픽 대비 DB 용량을 작게 산정하므로, 캐시 미스율이 잠깐만 10%로 올라도 DB 커넥션 풀이 고갈되어 전체 서비스가 다운됩니다.",
        howItWorks: [
          "**1) Cache Stampede (Thundering Herd)**: 초당 수천 번 조회되는 핫 키의 TTL이 만료되는 순간, 동시에 캐시 미스를 겪은 수천 스레드가 똑같은 DB 쿼리를 동시에 날립니다. → **Singleflight(인스턴스 내 요청 병합) / 분산 락(1명만 DB 조회, 나머지는 짧은 재시도) / PER(Probabilistic Early Recomputation, 만료 임박 시 확률적으로 미리 1명이 백그라운드 갱신)**으로 해결합니다.",
          "**2) Cache Penetration (관통)**: 존재하지 않는 상품 ID(`-1`, 무작위 UUID)를 대량 요청하면 Redis에도 없고 DB에도 없어 캐시가 채워지지 않고 매번 DB를 타격합니다. → **짧은 TTL(30~60초)의 빈 값(Null Marker) 캐싱** + 앞단 **Bloom Filter**로 존재 불가능한 키를 $O(1)$로 즉시 404 차단합니다.",
          "**3) Cache Avalanche (눈사태)**: 자정 배치나 동일 TTL(`EX 3600`)로 적재한 수십만 키가 같은 시각에 한꺼번에 만료되거나 Redis 노드 자체가 다운되어 전체 트래픽이 DB로 쏟아집니다. → **TTL Jitter(`baseTTL + random(0, 300s)`)**, **Circuit Breaker + Stale-while-revalidate(만료된 캐시라도 장애 중 임시 반환)**로 방어합니다.",
        ],
        comparison: {
          title: "캐시 3대 장애 원인 및 핵심 방어 기법 비교",
          headers: ["장애 유형", "발생 메커니즘", "핵심 방어 전략"],
          rows: [
            [
              "**Cache Stampede** (Hot Key 만료)",
              "인기 키 1개 만료 시 동시 다발 DB 재조회 폭주",
              "**PER(조기 갱신)**, Singleflight / 락 기반 1회 재계산, 논리적 TTL",
            ],
            [
              "**Cache Penetration** (미존재 키)",
              "DB에도 없는 키 반복 조회로 캐시 미적재 통과",
              "**Null/Empty 캐싱**(짧은 TTL), **Bloom Filter**(`BF.EXISTS`), 입력 검증",
            ],
            [
              "**Cache Avalanche** (대량 동시 만료)",
              "대량 키 동일 시점 만료 또는 Redis 노드 장애",
              "**TTL Jitter**(`+ random`), Multi-AZ HA, 로컬 캐시 + 서킷 브레이커",
            ],
          ],
        },
        mentalModel:
          "Stampede는 **인기 맛집 문이 닫히자마자 손님 1,000명이 동시에 주방장(DB)한테 뛰어가는 현상**, Penetration은 **없는 메뉴만 계속 주문해 주방을 마비시키는 장난전화**, Avalanche는 **도시 전체 가게가 똑같이 12시에 셔터를 내려 한 곳으로 인파가 몰리는 사태**입니다.",
      },
      {
        id: "blocking-commands-keys-scan-bigkey",
        term: "Blocking 명령(`KEYS`→`SCAN`)과 Big Key · Hot Key 대응",
        englishTerm: "Cursor-based SCAN · UNLINK · 2-Tier Local Cache",
        oneLineDef:
          "싱글 스레드 Redis에서 `KEYS *`·`FLUSHALL`·대용량 `DEL`은 수 초간 전체 요청을 멈추게 하므로 `SCAN`·`UNLINK`로 분할/비동기화하고, Hot Key는 로컬 캐시로 흡수해야 합니다.",
        whyItExists:
          "Redis는 명령 1개가 실행되는 동안 다른 어떤 클라이언트의 `PING`이나 `GET`도 처리할 수 없어, 단 1초짜리 Blocking 명령이 Sentinel Failover와 연쇄 타임아웃을 촉발합니다.",
        howItWorks: [
          "**`KEYS *` 금지 & `rename-command` 비활성화**: 키가 1,000만 개면 전체 해시 테이블을 한 번에 순회하느라 수 초간 Redis가 먹통이 됩니다. 운영 설정에서 `rename-command KEYS \"\"`로 차단하고 `SCAN cursor MATCH prefix:* COUNT 500`으로 쪼개 순회합니다.",
          "**`SCAN`의 특성과 주의점**: 1회 호출마다 버킷 몇 개만 훑어(약 1ms 이내) 커서를 반환하므로 메인 루프를 막지 않습니다. 단, 순회 중 딕셔너리 리해싱(확장/축소) 때문에 **같은 키가 중복 반환될 수 있어** 클라이언트에서 Set으로 중복 제거해야 하며, `COUNT`가 10,000 이상으로 너무 크면 여전히 스파이크가 납니다.",
          "**Big Key 탐지 & 삭제 (`redis-cli --bigkeys`, `UNLINK`)**: 수십 MB String이나 수십만 원소 컬렉션은 네트워크 직렬화와 동기 `DEL` 시 치명적입니다. 키를 버킷으로 쪼개거나 삭제 시 반드시 `UNLINK` / `FLUSHALL ASYNC`를 씁니다.",
          "**Hot Key 분산 (2-Tier Cache & Key Salting)**: 특정 키 하나에 초당 20만 RPS가 몰리면 Cluster에서도 노드 1대 CPU가 100%에 달합니다. 앱 서버 **로컬 메모리 캐시(Caffeine + 짧은 TTL/PubSub 무효화)**를 앞단에 두거나, 읽기 전용 데이터를 `hotkey:0`..`hotkey:9`로 복제(Salting)해 여러 슬롯에 분산합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "SCAN <cursor> MATCH <p> COUNT <n>",
            role: "`cursor`가 `0`이 될 때까지 반복 호출하며 점진적으로 키를 탐색합니다. 프로덕션에서는 `COUNT 100~1000`이 적절합니다.",
            example: "SCAN 0 MATCH session:* COUNT 500",
          },
          {
            name: "UNLINK <key> / FLUSHDB ASYNC",
            role: "딕셔너리 포인터만 즉시 떼고 실제 메모리 해제는 `BIO` 스레드로 넘겨 Big Key 삭제 지연을 0에 가깝게 줄입니다.",
            example: "UNLINK huge:list:2026",
          },
          {
            name: "redis-cli --bigkeys / --hotkeys",
            role: "`SCAN` 기반으로 타입별 최대 크기 키를 찾거나(`--bigkeys`), LFU 정책 시 핫 키를 샘플링 탐지(`--hotkeys`)합니다.",
            example: "redis-cli --bigkeys -i 0.1",
          },
        ],
        mentalModel:
          "`KEYS *`가 **도서관 문 걸어 잠그고 책 100만 권 목록을 다 쓸 때까지 손님을 못 들어오게 하는 것**이라면, `SCAN`은 **손님 받으면서 틈틈이 책꽂이 한 칸씩만 체크하고 책갈피(cursor)를 꽂아두는 것**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "전단 필터 · 로컬 캐시",
        detail: "존재 불가능한 키는 Bloom Filter로 즉시 차단하고, 초고빈도 Hot Key는 앱 로컬 캐시(2-Tier)에서 1차 흡수합니다.",
        tag: "Penetration / Hot",
      },
      {
        step: "STEP 02",
        title: "Jitter · 조기 갱신(PER)",
        detail: "적재 시 TTL Jitter를 더해 동시 만료를 흩뜨리고, 인기 키는 만료 전 확률적 조기 갱신(PER) 또는 락으로 단일 재계산합니다.",
        tag: "Avalanche / Stampede",
      },
      {
        step: "STEP 03",
        title: "Null Marker 단기 캐싱",
        detail: "DB 조회 결과도 없으면 짧은 TTL(30~60s)로 센티넬 값을 캐시해 동일 미존재 키 반복 관통을 막습니다.",
        tag: "Null Cache",
      },
      {
        step: "STEP 04",
        title: "논블로킹 운영 제어",
        detail: "탐색은 `SCAN COUNT` + sleep(`-i`), 대용량 삭제는 `UNLINK`, 장애 시 Circuit Breaker + Stale 폴백으로 전파를 차단합니다.",
        tag: "Operations",
      },
    ],
    architectureMermaid: `flowchart TD
  REQ["클라이언트 조회"] --> L1["1차: 로컬 캐시 / Bloom Filter"]:::accent
  L1 -->|"없는 ID 즉시 차단"| BLOCK["404 반환 (DB 보호)"]
  L1 -->|"L1 미스"| L2["2차: Redis 조회<br/>(TTL Jitter 적용)"]
  L2 -->|"히트 / PER 임박 시 백그라운드 1건 갱신"| OK["응답 반환"]
  L2 -->|"미스"| SF["Singleflight / 분산 락<br/>1개 요청만 DB 조회"]:::warn
  SF --> DB[("Origin DB")]
  DB -->|"Null이면 단기 Null 캐시"| L2`,
    diagramCaption:
      "다층 캐시 아키텍처는 Bloom Filter(Penetration), TTL Jitter(Avalanche), Singleflight/PER(Stampede), 그리고 로컬 2-Tier 캐시(Hot Key)를 결합해 DB 연쇄 장애를 차단합니다.",
    decisionMatrix: [
      {
        scenario: "인기 이벤트 페이지의 메인 배너 캐시가 5분마다 만료될 때마다 순간적으로 DB CPU가 100%까지 치솟는다.",
        choice: "PER(확률적 조기 갱신) 또는 논리적 만료 시각(Logical TTL) + 비동기 단일 갱신",
        why: "실제 Redis TTL을 길게 두고 값 안에 `refreshAt`을 넣어두면, 만료 직전 단 1개 요청만 락을 잡고 백그라운드에서 갱신하는 동안 나머지 요청은 기존 캐시를 지연 없이 받습니다.",
        pitfall: "단순 분산 락만 쓰고 나머지 스레드를 `sleep` 대기시키면 핫 키 갱신 100ms 동안 API 워커 스레드 풀이 고갈될 수 있습니다.",
      },
      {
        scenario: "크롤러/공격자가 존재하지 않는 상품 ID 수백만 건을 무작위로 호출해 DB 부하가 폭증한다.",
        choice: "Bloom Filter 1차 필터 + 미존재 ID 단기 Null 캐싱 (`EX 30`)",
        why: "무작위 1회성 ID가 너무 많으면 Null 캐시마저 메모리를 꽉 채워 정상 키를 Eviction시키므로, 공간 효율이 극대화된 Bloom Filter가 필수입니다.",
        pitfall: "Null 캐시에 24시간 긴 TTL을 주면 이후 해당 ID로 신규 상품이 등록되었을 때 24시간 동안 없는 상품으로 오작동합니다.",
      },
      {
        scenario: "특정 접두사 `temp:log:*` 키 수백만 개를 정리해야 하는데, 운영 Redis 지연에 영향을 주면 안 된다.",
        choice: "`SCAN 0 MATCH temp:log:* COUNT 500` 배치 순회 + `UNLINK` 파이프라이닝 (배치 간 5~10ms sleep)",
        why: "짧은 `SCAN`과 비동기 `UNLINK`를 간격을 두고 실행하면 메인 루프 점유율을 낮춰 운영 P99 지연을 유지한 채 안전하게 정리됩니다.",
        pitfall: "`redis-cli --eval` Lua 안에서 `KEYS`를 돌리거나 `DEL`을 수만 번 루프 돌리면 Lua 실행 시간 동안 전체 서버가 완전히 멈춥니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd11-q1",
        question: "Cache Stampede, Penetration, Avalanche의 차이점과 각각의 대표적인 해결책을 설명해 주세요.",
        intent: "캐시 아키텍처의 3대 장애 패턴을 혼동 없이 구분하고 실무 방어책을 매칭할 수 있는지 봅니다.",
        modelAnswer:
          "**Cache Stampede**는 자주 조회되는 핫 키 하나가 만료되는 순간 동시 다발 요청이 전부 DB로 몰리는 현상으로, Singleflight·분산 락이나 만료 전 미리 1개 요청이 갱신하는 **PER(확률적 조기 갱신)**로 막습니다. **Cache Penetration**은 DB에도 아예 없는 데이터(예: 잘못된 ID)를 계속 조회해 캐시가 채워지지 않고 매번 DB를 때리는 현상이며, 짧은 TTL의 **Null 캐싱**과 **Bloom Filter**로 방어합니다. **Cache Avalanche**는 수많은 키가 같은 시간에 한꺼번에 만료되거나 Redis 장애가 발생해 전체 부하가 DB로 쏟아지는 현상으로, **TTL Jitter(랜덤 오프셋 추가)**, 다중화 HA, 서킷 브레이커로 해결합니다.",
        followUp: "Null 캐싱만 쓰면 대량의 무작위 없는 키 공격(Penetration)에 취약한 이유는 무엇이며, Bloom Filter는 이를 어떻게 보완하나요?",
      },
      {
        id: "rd11-q2",
        question: "운영 중인 Redis에서 `KEYS *`를 절대 쓰면 안 되는 이유와, 대체 명령인 `SCAN` 사용 시 주의할 점은 무엇인가요?",
        intent: "싱글 스레드 블로킹 위험과 `SCAN` 커서의 중복/누락 특성을 정확히 아는지 확인합니다.",
        modelAnswer:
          "`KEYS *`는 Redis 해시 테이블의 모든 키를 단일 스레드에서 한 번에 순회하므로, 키가 수백만 개면 수 초 동안 다른 모든 클라이언트 요청이 차단되고 헬스체크 타임아웃으로 Sentinel Failover까지 유발할 수 있습니다. 대신 커서 기반으로 해시 버킷을 조금씩 훑는 **`SCAN`**을 사용해야 합니다. 다만 `SCAN`은 순회 도중 딕셔너리 리해싱(크기 확장/축소)이나 키 삽입/삭제가 일어나면 **동일 키가 중복 반환될 수 있고**, `MATCH` 필터는 버킷을 읽은 뒤 적용되므로 매칭률이 낮은 패턴을 찾으면 빈 배열을 여러 번 왕복할 수 있으며 `COUNT`를 너무 크게 잡으면 다시 블로킹을 일으킬 수 있다는 점을 유의해야 합니다.",
        followUp: "Big Key 하나에 수십만 원소가 들어있을 때 `DEL` 대신 무엇을 써야 하며, 아예 Big Key를 예방하는 설계법은 무엇인가요?",
      },
    ],
    examTraps: [
      {
        trap: "`SCAN 0 MATCH user:123:* COUNT 10`을 한 번만 호출했는데 빈 배열이 나왔다고 해당 키가 없다고 단정함",
        reason: "`COUNT`가 '반환할 매칭 결과 수'라고 착각합니다.",
        fix: "`COUNT`는 '스캔할 해시 테이블 슬롯 수 힌트'입니다. `MATCH` 조건에 맞는 키가 그 10개 버킷에 없으면 `cursor != 0`이면서 빈 리스트가 반환됩니다. 반드시 **`cursor`가 `0`으로 돌아올 때까지 반복**해야 합니다.",
      },
      {
        trap: "모든 캐시 키를 매일 새벽 00:00에 만료되도록 고정 만료 시각(Midnight TTL)으로 설정함",
        reason: "일일 데이터 갱신 주기를 맞추기 편해서 흔히 쓰는 안티패턴입니다.",
        fix: "00:00:00 정각에 모든 키가 일제히 사라지는 전형적인 **Cache Avalanche**를 자초하게 됩니다. 만료 시각에 `random(0, 600)`초의 Jitter를 섞거나 백그라운드 워밍업 배치를 둡니다.",
      },
    ],
    studyChecklist: [
      "Stampede(PER/Singleflight), Penetration(Bloom Filter/Null Cache), Avalanche(TTL Jitter/HA)의 차이와 해법을 설명할 수 있다.",
      "`KEYS *`의 위험성과 `SCAN`(커서 0 종료, `COUNT` 의미, 중복 반환 가능성) 동작을 정확히 안다.",
      "Big Key 삭제 시 `UNLINK` 사용 이유와 Hot Key 완화를 위한 2-Tier 로컬 캐시/키 Salting을 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Commands — SCAN & Cursor Guarantees",
        url: "https://redis.io/docs/latest/commands/scan/",
      },
      {
        label: "Redis Commands — UNLINK (Non-blocking Delete)",
        url: "https://redis.io/docs/latest/commands/unlink/",
      },
      {
        label: "Redis Bloom Filter — Cache Penetration Prevention",
        url: "https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/",
      },
    ],
  },
  {
    slug: "redis-distributed-lock-redlock-interview",
    stageId: "stage4-memory-locks",
    title: "분산 락(`SET NX PX`+Lua, Redisson Watchdog, Redlock 논쟁) & Redis 면접 총정리",
    subtitle:
      "원자적 락 획득·소유권 검증 해제, Redisson Pub/Sub + Watchdog 자동 연장, Fencing Token과 Redlock(Martin Kleppmann vs Antirez) 논쟁 총정리",
    updatedAt: "2026-12-28",
    estimatedMinutes: 16,
    summaryPoints: [
      {
        label: "단일 노드 락 정석",
        text: "획득은 **`SET key <uniqueToken> NX PX <ttl>`**로 원자 실행하고, 해제는 반드시 **Lua Script로 내 토큰인지 비교 후 `DEL`**해 GC Pause로 만료된 남의 락을 지우지 않도록 합니다.",
      },
      {
        label: "Redisson 패턴",
        text: "스핀락(`while + sleep`) 폴링 부하 대신 **Pub/Sub 알림 대기**를 쓰고, 작업이 TTL보다 길어지면 **Watchdog**이 주기적으로 만료 시간을 자동 연장합니다.",
      },
      {
        label: "Redlock & Fencing",
        text: "비동기 복제 Failover 시 락 유실 문제를 막기 위해 독립 N대 중 과반 획득을 제안한 **Redlock**은, 시계 점프·GC Pause와 **Fencing Token** 부재 문제로 Kleppmann과 논쟁이 있어 정합성 중요 시 DB 낙관적 락/ZooKeeper와 조합합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "set-nx-px-and-lua-unlock",
        term: "단일 Redis 분산 락: `SET NX PX` + 고유 토큰 + Lua 해제",
        englishTerm: "Atomic Lock Acquisition · Owner Token · Safe Release",
        oneLineDef:
          "`SETNX`와 `EXPIRE`를 분리하면 크래시 시 데드락이 나고, 단순 `DEL`로 해제하면 타임아웃 이후 다른 클라이언트의 락을 지워버리므로 획득·해제 모두 원자성과 소유권 검증이 필수입니다.",
        whyItExists:
          "초기 분산 락 구현에서 가장 흔히 발생하는 두 가지 버그(영구 데드락, 타인 락 오삭제)를 단일 노드 환경에서 원천 차단하기 위함입니다.",
        howItWorks: [
          "**원자적 획득 (`SET lock:order:1 <uuid> NX PX 30000`)**: `NX`(존재하지 않을 때만)와 `PX`(밀리초 TTL)를 단일 명령에 묶어야 락을 잡은 직후 프로세스가 죽어도 30초 뒤 자동 해제됩니다.",
          "**소유권 토큰 (`<uuid>`)**: 클라이언트 A가 30초 락을 잡고 GC Pause 등으로 35초 작업 후 깨어나 무조건 `DEL lock:order:1`을 치면, 30초 시점에 이미 락을 획득한 클라이언트 B의 락이 지워져 C까지 동시 진입합니다.",
          "**Lua Script 원자적 해제**: `if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) else return 0 end`로 조회와 삭제 사이에 만료가 끼어드는 틈을 없앱니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "SET ... NX PX <ms>",
            role: "키 미존재 시에만 고유 토큰과 만료(ms)를 함께 설정하는 표준 락 획득 명령입니다.",
            example: "SET lock:pay:99 7f3a-91c2 NX PX 10000",
          },
          {
            name: "Lua Compare-and-Delete",
            role: "토큰 일치 확인(`GET`)과 삭제(`DEL`)를 단일 원자 연산으로 묶어 타인의 락 삭제를 방지합니다.",
            example: "EVAL \"if redis.call('get',KEYS[1])==ARGV[1] then return redis.call('del',KEYS[1]) else return 0 end\" 1 lock:pay:99 7f3a-91c2",
          },
        ],
        mentalModel:
          "화장실 열쇠를 잡을 때 **자동 열림 타이머(`PX`)**를 켜고 들어가며, 나갈 때는 **내 이름표(`uuid`)가 맞는지 확인하고(`Lua`)** 반납해야 밖에서 이미 새 손님이 들어간 문을 따지 않습니다.",
      },
      {
        id: "redisson-pubsub-and-watchdog",
        term: "Spin Lock의 한계 vs Redisson Pub/Sub & Watchdog",
        englishTerm: "Lettuce Spin Lock vs Redisson Lock Lease Watchdog",
        oneLineDef:
          "무한 폴링(`Spin Lock`)은 Redis CPU와 네트워크를 낭비하므로, Redisson은 Pub/Sub으로 해제 통지를 구독해 대기하고 `Watchdog` 백그라운드 타이머로 작업 중 락 TTL을 자동 연장합니다.",
        whyItExists:
          "Lettuce 등으로 직접 `while` 루프를 돌며 `SET NX`를 10ms마다 재시도하면 락 경합 시 수백 대 서버가 Redis에 폭주 트래픽을 쏘게 되며, 반대로 TTL을 너무 짧게 잡으면 작업 도중 락이 풀려버립니다.",
        howItWorks: [
          "**Pub/Sub 기반 대기 (Wait-Notify)**: 락 획득 실패 시 `unlock` 시점에 발행되는 채널을 구독하고 세마포어에서 대기(`await`)하므로 불필요한 폴링 RTT가 거의 0입니다.",
          "**Watchdog 자동 연장 (`lockWatchdogTimeout`, 기본 30초)**: 락 획득 시 `leaseTime`을 명시하지 않으면(`tryLock(waitTime, TimeUnit)`), Redisson이 10초(`30s / 3`)마다 백그라운드 스레드에서 `PEXPIRE` Lua 스크립트를 실행해 작업이 살아있는 한 TTL을 30초로 계속 갱신합니다.",
          "**프로세스 크래시 시 안전**: 앱 서버가 OOM이나 `kill -9`로 죽으면 Watchdog 타이머도 함께 멈추므로 최대 30초 뒤 락이 자연 만료되어 데드락에 빠지지 않습니다.",
          "**재진입 락 (Reentrant Lock)**: Hash 자료구조(`field = uuid:threadId`, `value = count`)를 사용해 동일 스레드의 중첩 락 획득/해제 카운트를 안전하게 추적합니다.",
        ],
        comparison: {
          title: "Spin Lock(직접 구현) vs Redisson(Pub/Sub + Watchdog)",
          headers: ["비교 항목", "단순 Spin Lock (`SET NX` 루프)", "Redisson `RLock`"],
          rows: [
            [
              "대기 방식",
              "주기적 `SET NX` 폴링 (경합 시 Redis 부하 급증)",
              "Pub/Sub 채널 구독 후 해제 신호 시 깨어남 (저부하)",
            ],
            [
              "작업 시간 > TTL 문제",
              "고정 TTL 초과 시 작업 중 락 조기 만료 위험",
              "**Watchdog**이 살아있는 스레드의 TTL 자동 연장(기본 30s/3)",
            ],
            [
              "자료구조 · 재진입",
              "String 단일 값 (재진입 불가)",
              "`Hash`(`uuid:threadId` → count)로 재진입 지원",
            ],
          ],
        },
        mentalModel:
          "Spin Lock이 **1초마다 방문 두드려 \"나왔어요?\" 묻는 것**이라면, Redisson은 **대기실에 앉아 있다가 앞사람이 벨(Pub/Sub) 누르면 들어가고, 안에서 작업이 길어지면 10초마다 \"아직 쓰는 중!\"(Watchdog) 외치는 방식**입니다.",
      },
      {
        id: "redlock-and-fencing-token-debate",
        term: "Failover 시 락 유실, Redlock 알고리즘과 Fencing Token 논쟁",
        englishTerm: "Async Replication Race · Redlock · Martin Kleppmann vs Antirez",
        oneLineDef:
          "단일 Master-Replica는 비동기 복제 특성상 Failover 시 동일 락을 두 클라이언트가 동시에 쥘 수 있고, 이를 해결하려 제안된 다중 독립 마스터 Redlock 역시 시계 점프·Fencing 한계 논쟁이 존재합니다.",
        whyItExists:
          "분산 락이 단순 효율(중복 작업 감소) 목적인지, 절대 깨지면 안 되는 정확성(금융 정산·재고 음수 방지) 목적인지에 따라 아키텍처 수준을 다르게 설계해야 하기 때문입니다.",
        howItWorks: [
          "**Master-Replica 비동기 복제 락 유실**: (1) A가 Master에서 락 획득 → (2) Replica 복제 전 Master 다운 → (3) Sentinel이 Replica 승격 → (4) B가 새 Master에서 같은 락을 또 획득해 **상호 배제(Mutual Exclusion) 붕괴**.",
          "**Redlock 알고리즘 (Antirez 제안)**: 복제 없는 **독립된 Redis 마스터 N대(보통 5대)**에 같은 키/토큰으로 순차(또는 병렬) `SET NX PX`를 요청해, 총 소요 시간이 락 TTL보다 작고 **과반수(3대 이상)**에서 성공하면 락을 획득한 것으로 간주합니다(실패 시 전 노드 해제).",
          "**Martin Kleppmann의 비판과 Fencing Token**: (1) A가 Redlock 획득 후 **긴 GC Pause(Stop-the-world)**에 빠지면 그사이 TTL이 만료되어 B가 락을 획득합니다. 뒤늦게 깨어난 A와 B가 동시에 DB/스토리지에 쓰기를 보내면 락이 무력화됩니다. (2) Redlock이 **단조 증가하는 Fencing Token**을 발급하고, 최종 저장소(DB)가 `WHERE fencing_token < new_token`으로 과거 토큰을 거부해야 진정한 안전성이 보장됩니다. (3) Redlock은 NTP 시계 점프(Clock Drift)에 의존한다는 약점도 지적됩니다.",
          "**실무 결론**: Redis 분산 락으로 1차 경합을 줄이되, 최종 데이터 정합성은 **DB Unique 제약, 낙관적 락(`version`), 조건부 `UPDATE ... WHERE stock >= qty`**, 또는 강한 일관성 합의(Raft/Paxos 기반 ZooKeeper/etcd)로 이중 방어합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Fencing Token",
            role: "락 획득마다 단조 증가하는 번호(1, 2, 3...)를 발급해, 지연된 이전 락 보유자의 쓰기 요청을 대상 저장소가 거부하게 만드는 안전 장치입니다.",
            example: "UPDATE orders SET status='PAID', token=34 WHERE id=1 AND token < 34",
          },
          {
            name: "Efficiency vs Correctness Lock",
            role: "중복 계산 방지(효율)는 단일 Redis 락으로 충분하고, 금전·재고 정합성(정확성)은 DB 트랜잭션/낙관적 락과 반드시 결합합니다.",
            example: "Redis Lock (1차 직렬화) + DB Optimistic Lock (최종 방어)",
          },
        ],
        mentalModel:
          "분산 락은 **회의실 문에 거는 '사용 중' 팻말**입니다. 팻말만 믿고 금고 열쇠(DB)를 열면, 잠깐 졸다 나온 사람(GC Pause)이 뒤늦게 서류를 덮어쓸 수 있으므로 금고 자체에 **문서 버전 번호(Fencing Token / DB 낙관적 락)**를 확인하는 잠금장치를 두어야 완벽합니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "원자적 획득 · 구독 대기",
        detail: "`SET key uuid NX PX ttl` 또는 Redisson `RLock`으로 락을 시도하고, 실패 시 Pub/Sub 채널을 구독해 대기합니다.",
        tag: "Acquire",
      },
      {
        step: "STEP 02",
        title: "Watchdog TTL 연장",
        detail: "비즈니스 로직 실행 중 백그라운드 Watchdog이 `ttl/3` 주기마다 소유권을 확인해 `PEXPIRE`를 자동 연장합니다.",
        tag: "Lease",
      },
      {
        step: "STEP 03",
        title: "DB 최종 정합성 검증",
        detail: "중요 데이터 변경은 분산 락 안에서 DB 트랜잭션·낙관적 락(`version`) 또는 Fencing 조건으로 이중 방어합니다.",
        tag: "Correctness",
      },
      {
        step: "STEP 04",
        title: "Lua 소유권 검증 해제",
        detail: "`finally` 블록에서 Lua Script로 자신의 `uuid` 토큰을 확인한 뒤 삭제하고, 대기 중인 클라이언트에 Pub/Sub 신호를 보냅니다.",
        tag: "Release",
      },
    ],
    architectureMermaid: `flowchart TD
  A["클라이언트 A"] -->|"1. SET lock uuid NX PX 30s<br/>(또는 Redisson Watchdog)"| R["Redis 락 저장소"]:::accent
  B["클라이언트 B"] -->|"획득 실패 -> Pub/Sub 구독 대기"| R
  A -->|"2. 작업 수행 (필요 시 Watchdog 연장)"| DB[("Origin DB<br/>낙관적 락 / Fencing 방어")]
  A -->|"3. finally: Lua(GET==uuid -> DEL)<br/>+ Pub/Sub 해제 통지"| R
  R -.->|"해제 알림 -> B 재시도"| B
  R -.->|"Master 비동기 Failover 시<br/>락 유실 가능성"| WARN["Redlock 또는 DB 이중 방어 필수"]:::warn`,
    diagramCaption:
      "실무 분산 락은 SET NX PX/Redisson Watchdog으로 경합과 만료를 제어하고 Lua로 안전하게 해제하되, GC Pause나 비동기 복제 Failover 한계를 DB 정합성 검증으로 보완합니다.",
    decisionMatrix: [
      {
        scenario: "외부 결제 API 중복 호출 방지를 위해 단일 Master-Replica Redis로 분산 락을 구현하고 있다.",
        choice: "Redisson `RLock` + DB 주문 테이블 `UNIQUE`/`상태 전이` 조건부 업데이트 결합",
        why: "Redis 락이 99.99% 동시 요청을 걸러주고, 혹시 모를 비동기 복제 Failover나 GC Pause 상황에서도 DB 유니크/상태 조건이 중복 결제를 막아줍니다.",
        pitfall: "Redis 락만 믿고 DB 측에 멱등키(Unique Index)나 `WHERE status = 'READY'` 조건 없이 `UPDATE`하면 장애 시 중복 처리가 발생합니다.",
      },
      {
        scenario: "Spring 트랜잭션(`@Transactional`) 메서드 내부에서 Redis 분산 락을 획득하고 반납하도록 코드를 작성했다.",
        choice: "**락 획득 → 트랜잭션 시작 → 커밋 → 락 반납** 순서로 트랜잭션 바깥에서 락을 제어",
        why: "트랜잭션 안에서 락을 먼저 반납하면 DB 커밋이 완료되기 전에 다음 스레드가 락을 획득해 커밋 전 구 데이터를 읽는 정합성 버그가 생깁니다.",
        pitfall: "`@Transactional` 메서드 첫 줄에서 `lock.lock()`을 부르고 `finally`에서 `unlock()`하면 스프링 AOP 프록시가 메서드 종료 후 커밋하기 전에 락이 먼저 풀립니다.",
      },
      {
        scenario: "초당 수백 건 락 경합이 일어나는 상품 재고 차감 로직에서 Lettuce `while` Spin Lock을 쓰고 있다.",
        choice: "Redisson Pub/Sub 락으로 전환하거나 아예 **Redis `HINCRBY`/`DECR` Lua 스크립트(Lock-free 원자 차감)**로 대체",
        why: "단순 재고 수량 차감이라면 락을 걸고 앱에서 계산할 필요 없이 Redis Lua 스크립트 1회 호출로 원자적 차감(`stock >= qty`)을 끝내는 편이 훨씬 빠릅니다.",
        pitfall: "재고 숫자를 DB/Redis에서 꺼내 앱에서 뺄셈하려고 Spin Lock을 돌리면 불필요한 대기 시간과 CPU 부하만 증가합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd12-q1",
        question: "Redis 분산 락을 직접 구현할 때 `SETNX` 후 `EXPIRE`를 따로 호출하면 안 되는 이유와, 해제 시 Lua Script가 필요한 이유는 무엇인가요?",
        intent: "락 획득·해제의 비원자성으로 인한 데드락 및 타인 락 삭제 버그를 정확히 설명하는지 봅니다.",
        modelAnswer:
          "`SETNX` 성공 직후 `EXPIRE`를 실행하기 전에 애플리케이션이 죽거나 네트워크가 끊기면 **TTL 없는 락 키가 영구 남아 데드락**이 발생합니다. 따라서 `SET key uuid NX PX 30000` 단일 명령으로 원자 획득해야 합니다. 해제 시에는 클라이언트 A가 락 만료 시간을 넘겨 오래 작업한 뒤 무조건 `DEL`을 호출하면 이미 새 락을 획득한 B의 락을 지워버릴 수 있습니다. 또한 `GET`으로 내 `uuid`를 확인한 뒤 `DEL`을 따로 호출해도 두 명령 사이에 락이 만료되어 B가 들어갈 틈이 생기므로, **`GET` 비교와 `DEL`을 단일 원자 연산으로 묶는 Lua Script**로만 해제해야 합니다.",
        followUp: "그렇다면 Redisson은 작업이 락 TTL보다 길어질 때 락이 풀리는 문제를 어떻게 해결하나요?",
      },
      {
        id: "rd12-q2",
        question: "Martin Kleppmann이 Redis Redlock 알고리즘을 비판한 핵심 근거 두 가지는 무엇이며, 실무에서는 어떻게 대응하나요?",
        intent: "분산 시스템 관점의 GC Pause, 시계 의존성, Fencing Token 개념을 이해하는지 평가합니다.",
        modelAnswer:
          "첫째, **GC Pause나 네트워크 지연과 Fencing Token 부재**입니다. 클라이언트 A가 Redlock으로 락을 얻은 뒤 긴 Stop-the-world GC에 멈춰 있는 동안 TTL이 만료되면 B가 새 락을 얻습니다. 이후 A가 깨어나 저장소에 쓰기를 보내면 동시 쓰기가 발생하는데, Redlock은 저장소가 오래된 요청을 거절할 수 있는 **단조 증가 Fencing Token**을 안전하게 보장하지 못합니다. 둘째, Redlock은 여러 노드의 물리적 시간 경과(TTL) 비교에 의존하므로 **NTP 스텝이나 가상화 환경의 시계 점프(Clock Drift)**에 취약합니다. 실무에서는 Redis 분산 락을 주로 경합 완화용으로 쓰되, 최종 저장소인 RDBMS의 **낙관적 락(`version`), Unique 제약, 조건부 업데이트**로 정확성을 이중 보장합니다.",
        followUp: "`@Transactional`과 Redis 분산 락을 함께 쓸 때 반드시 지켜야 하는 실행 순서와 그 이유는 무엇인가요?",
      },
      {
        id: "rd12-q3",
        question: "[총정리] 백엔드 아키텍트 면접에서 'Redis를 캐시·세션·큐·분산 락으로 함께 쓸 때 가장 먼저 분리해야 할 아키텍처 기준'을 묻는다면?",
        intent: "Stage 1~4 전 범위를 관통해 영속성·Eviction·단일 스레드·HA 트레이드오프를 통합 설계할 수 있는지 봅니다.",
        modelAnswer:
          "**Eviction 정책과 영속성 요구사항이 충돌하는 워크로드부터 물리적으로 분리**해야 합니다. 예를 들어 순수 캐시는 `allkeys-lfu`에 RDB/AOF를 꺼서(`save \"\"`) `fork()` CoW 지연과 메모리 낭비를 없애고, 반대로 분산 락·Streams·중요 세션은 **`noeviction` + Hybrid AOF(`everysec`) + Sentinel/Cluster HA**로 구성해야 캐시에 밀려 락 키나 큐 메시지가 증발하지 않습니다. 또한 모든 인스턴스에서 `THP` 비활성화, `KEYS`/`SMEMBERS` 금지(`SCAN` 사용), `UNLINK` 비동기 해제, `maxmemory` 70% 상한, 그리고 `mem_fragmentation_ratio` 모니터링을 공통 운영 표준으로 가져가야 합니다.",
        followUp: "트래픽이 10배 늘었을 때 Sentinel 기반 단일 마스터를 Cluster로 전환하면서 가장 먼저 점검해야 할 코드 호환성 이슈는 무엇인가요?",
      },
    ],
    examTraps: [
      {
        trap: "`@Transactional` 메서드 안에서 Redis 분산 락을 획득하고 `finally`에서 해제함",
        reason: "비즈니스 메서드 코드만 보면 락으로 잘 감싸져 있는 것처럼 보입니다.",
        fix: "트랜잭션 커밋은 메서드가 끝난 뒤 스프링 AOP 프록시에서 실행됩니다. 커밋 전에 락이 먼저 풀리면 다른 스레드가 이전 잔액/재고를 읽어 동시성 버그가 재발하므로, **반드시 락 획득 → 별도 `@Transactional(REQUIRES_NEW)` 호출(커밋 완료) → 락 해제** 순서를 지켜야 합니다.",
      },
      {
        trap: "Redisson `tryLock(waitTime, leaseTime, unit)`에서 `leaseTime`을 5초로 직접 명시해 놓고 Watchdog이 연장해 줄 거라 믿음",
        reason: "Redisson을 쓰면 무조건 Watchdog이 돌 거라고 오해합니다.",
        fix: "Redisson은 **`leaseTime`을 명시하지 않거나 `-1`을 넘길 때만 Watchdog이 동작**합니다. `leaseTime`을 5초로 지정하면 Watchdog이 꺼지고 5초 뒤 무조건 락이 만료됩니다.",
      },
    ],
    studyChecklist: [
      "`SET NX PX` + 고유 토큰 + Lua Compare-and-Delete가 필수인 이유를 데드락·오삭제 시나리오로 설명할 수 있다.",
      "Redisson의 Pub/Sub 대기 방식, `Watchdog`(`leaseTime` 미지정 시 동작) 및 재진입 Hash 구조를 이해한다.",
      "비동기 복제 Failover 시 락 유실, Redlock 알고리즘과 Kleppmann의 비판(GC Pause, Clock Drift, Fencing Token)을 설명할 수 있다.",
      "`@Transactional`과 분산 락의 생명주기 순서(락 → 커밋 → 해제) 및 DB 이중 방어 전략을 설계할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Distributed Locks with Redis (SET NX PX & Redlock)",
        url: "https://redis.io/docs/latest/develop/use/patterns/distributed-locks/",
      },
      {
        label: "Martin Kleppmann — How to do distributed locking",
        url: "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html",
      },
      {
        label: "Redisson Docs — Distributed Locks & Watchdog Mechanism",
        url: "https://redisson.org/docs/data-and-services/locks-and-synchronizers/",
      },
    ],
  },
];
