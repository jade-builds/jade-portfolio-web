import type { StudyTopicDetail } from "../../study-hub/types";

export const STAGE2_REDIS_TOPICS: readonly StudyTopicDetail[] = [
  {
    slug: "redis-string-hash-list-patterns",
    stageId: "stage2-data-structures",
    title: "String, Hash, List 내부 구조와 캐싱·세션·경량 큐 활용",
    subtitle:
      "String의 원자적 카운터·비트맵, Hash의 부분 필드 수정(`HSET`/`HEXPIRE`), 그리고 `quicklist` 기반 List의 블로킹 큐(`BLPOP`/`LMOVE`) 패턴",
    updatedAt: "2026-12-28",
    estimatedMinutes: 14,
    summaryPoints: [
      {
        label: "String & 카운터",
        text: "단일 키 캐시·분산 락·원자적 카운터(`INCR`/`INCRBY`)와 초저용량 상태 표현(`SETBIT`/`BITCOUNT`)까지 커버하는 가장 범용적인 바이너리 안전 구조입니다.",
      },
      {
        label: "Hash (객체 모델링)",
        text: "JSON 통문자열 직렬화와 달리 `HGET`/`HINCRBY`로 **특정 필드만 $O(1)$ 부분 읽기·수정**이 가능하며, Redis 7.4+에서는 필드 단위 만료(`HEXPIRE`)도 지원합니다.",
      },
      {
        label: "List (`quicklist`)",
        text: "양방향 연결 리스트에 `listpack` 노드를 담은 `quicklist` 구조로 양 끝 삽입/삭제(`LPUSH`/`RPOP`)가 $O(1)$이며, `BLPOP`/`LMOVE`로 경량 작업 큐를 구현합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "string-cache-counter-bitmap",
        term: "String: 단순 캐시를 넘어 원자적 카운터와 Bitmap까지",
        englishTerm: "Binary-Safe String · Atomic Counter · Bitmap",
        oneLineDef:
          "최대 512MB의 바이너리 안전 바이트 시퀀스로, 단일 객체 캐시(`GET`/`SET EX`), `INCR` 원자적 카운터, 비트 연산(`SETBIT`/`BITOP`)을 $O(1)$로 제공합니다.",
        whyItExists:
          "애플리케이션에서 `GET → +1 → SET`을 하면 동시 요청 시 덮어쓰기 유실이 발생하고, 수천만 유저의 출석/온라인 여부를 개별로 저장하면 RAM이 고갈됩니다.",
        howItWorks: [
          "**원자적 증감 (`INCR` / `INCRBY`)**: `int` 인코딩 상태의 값을 싱글 스레드에서 즉시 증가시키므로 별도 락 없이 일일 API 호출량이나 좋아요 수를 정확히 집계합니다.",
          "**조건부 생성 (`SET key val NX EX sec`)**: 키가 없을 때만 만료 시간과 함께 원자적으로 기록해 분산 락·멱등성 키·초기 캐시 적재에 사용합니다.",
          "**Bitmap 활용 (`SETBIT` / `BITCOUNT`)**: 1바이트를 8비트로 쪼개 유저 ID 오프셋에 0/1을 기록하면, 1억 명 유저의 일일 활성 여부(DAU)를 약 **12MB** 메모리에 저장하고 `BITOP AND`로 연속 출석자도 즉시 계산합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "SET ... NX EX / GETDEL",
            role: "분산 락 획득(`NX`)과 TTL 안전장치(`EX`), 일회용 OTP 검증 후 즉시 삭제(`GETDEL`, 6.2+)에 활용합니다.",
            example: "SET otp:u101 849201 NX EX 180",
          },
          {
            name: "MGET / MSET",
            role: "여러 String 키를 1 RTT에 일괄 조회·저장해 캐시 다건 로딩 레이턴시를 줄입니다(Cluster에서는 Hash Tag 필요).",
            example: "MGET item:1 item:2 item:3",
          },
        ],
        mentalModel:
          "String은 단순한 텍스트 상자가 아니라 **원자적 숫자기(INCR)이자, 1비트로 8명씩 기록하는 초고밀도 체크표(Bitmap)**입니다.",
      },
      {
        id: "hash-vs-json-string",
        term: "Hash(`listpack`/`hashtable`) vs 직렬화된 JSON String",
        englishTerm: "Field-level Partial Update · Memory Overhead · HEXPIRE",
        oneLineDef:
          "세션·유저 프로필·장바구니 같은 구조화 객체는 String에 JSON 통째로 넣기보다 Hash 필드로 분리하면 부분 수정 네트워크 비용과 Race Condition을 줄일 수 있습니다.",
        whyItExists:
          "JSON 문자열로 저장하면 필드 하나(`last_login`)만 바꿀 때도 전체 JSON을 `GET`→역직렬화→수정→재직렬화→`SET`해야 하므로 다른 요청이 수정한 필드를 덮어쓸 위험이 큽니다.",
        howItWorks: [
          "**부분 읽기/쓰기 (`HGET`, `HMGET`, `HSET`, `HINCRBY`)**: 필요한 필드만 네트워크로 주고받으며 장바구니 수량 증감(`HINCRBY`)도 필드 단위로 원자 실행됩니다.",
          "**메모리 효율 (`listpack`)**: 필드 수 512개 이하·값 64B 이하에서는 포인터 오버헤드 없이 `listpack`으로 밀집 저장됩니다.",
          "**TTL 제약과 Redis 7.4 `HEXPIRE`**: 전통적으로 TTL은 최상위 키 단위(`EXPIRE`)로만 걸려 세션 전체 만료에는 적합하지만 개별 필드 만료가 어려웠습니다. Redis 7.4부터는 `HEXPIRE`/`HTTL`로 필드별 TTL을 네이티브 지원합니다.",
        ],
        comparison: {
          title: "객체 저장 전략 비교: Hash vs JSON String",
          headers: ["비교 기준", "`Hash` (필드 분리)", "`String` (직렬화된 JSON)"],
          rows: [
            [
              "부분 필드 수정",
              "`HSET`/`HINCRBY`로 해당 필드만 $O(1)$ 원자 수정",
              "전체 `GET` → 파싱 → `SET` 필요 (동시 수정 시 유실 위험)",
            ],
            [
              "네트워크 전송량",
              "`HGET`/`HMGET`로 필요한 필드만 조회",
              "필드 1개만 필요해도 전체 JSON 페이로드 수신",
            ],
            [
              "중첩 구조 & TTL",
              "1차원 Key-Value 적합, 키 TTL 또는 `HEXPIRE`(7.4+)",
              "깊은 중첩 배열/객체 표현 자유로움, 키 전체 TTL 관리 단순",
            ],
          ],
        },
        mentalModel:
          "JSON String이 **수정할 때마다 다시 봉합해 구워야 하는 밀봉 도시락**이라면, Hash는 **반찬 칸이 나뉘어 있어 김치 칸만 열어 교체할 수 있는 식판**입니다.",
      },
      {
        id: "list-quicklist-and-queues",
        term: "List(`quicklist`)와 경량 작업 큐(`BLPOP`/`LMOVE`)",
        englishTerm: "quicklist · Blocking Pop · Reliable Queue Pattern",
        oneLineDef:
          "List는 양 끝 삽입/삭제가 $O(1)$인 `quicklist`(이중 연결 리스트 + `listpack`)로 구현되며, 타임라인 피드와 블로킹 워커 큐에 활용됩니다.",
        whyItExists:
          "순수 이중 연결 리스트는 원소마다 앞뒤 포인터 16B가 낭비되고, 순수 연속 배열은 큰 리스트에서 중간/앞 삽입 복사 비용이 큽니다. `quicklist`는 두 장점을 결합했습니다.",
        howItWorks: [
          "**`quicklist` 구조**: 여러 개의 작은 `listpack` 청크(노드)들을 양방향 포인터로 연결해 메모리 절약과 양 끝 $O(1)$ 연산(`LPUSH`/`RPOP`)을 동시에 달성합니다.",
          "**인덱스 접근 주의 ($O(N)$)**: `LINDEX`나 중간 삽입은 리스트 전체 길이에 비례하므로, 최근 N개 피드 유지 시 `LTRIM key 0 99`로 상한(Capped List)을 반드시 걸어야 합니다.",
          "**블로킹 소비자 (`BLPOP` / `BRPOP`)**: 큐가 비었을 때 클라이언트가 10ms마다 `LPOP`으로 폴링하지 않고 커넥션을 대기 상태로 걸어두었다가 `LPUSH` 즉시 깨어나 수신합니다.",
          "**신뢰성 보완 (`BLMOVE` / `LMOVE`)**: `BLPOP`으로 꺼낸 직후 워커가 죽으면 메시지가 영구 유실됩니다. `BLMOVE src processing LEFT RIGHT`로 처리 중 리스트에 백업했다가 완료 후 `LREM`으로 지워야 유실을 막을 수 있습니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "LTRIM <key> 0 99",
            role: "최신 100개 항목만 남기고 나머지를 잘라내 메모리 무한 증가와 $O(N)$ 조회 저하를 막습니다.",
            example: "LPUSH feed:u1 post:99 && LTRIM feed:u1 0 99",
          },
          {
            name: "BLMOVE (6.2+, RPOPLPUSH 대체)",
            role: "원본 큐에서 꺼냄과 동시에 `processing` 백업 리스트로 원자 이동시켜 워커 크래시 시 재처리할 수 있게 합니다.",
            example: "BLMOVE jobs:todo jobs:doing RIGHT LEFT 5",
          },
        ],
        mentalModel:
          "`quicklist`는 **여러 칸으로 나뉜 기차 객실(이중 연결 리스트) 안에 승객들이 빽빽이(listpack) 앉은 구조**이며, `BLMOVE`는 **물건을 꺼내자마자 '작업 중 바구니'에 먼저 옮겨두는 안전 공정**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "자료구조 매핑",
        detail: "단일 값·카운터는 `String`, 다중 속성 세션은 `Hash`, FIFO 작업/최근 피드는 `List`로 모델을 분리합니다.",
        tag: "Modeling",
      },
      {
        step: "STEP 02",
        title: "인코딩 · 크기 제한",
        detail: "`Hash`는 소형 필드 규격(`listpack`)으로 유지하고, `List`는 `LTRIM`으로 최대 길이를 고정해 $O(N)$ 지연을 차단합니다.",
        tag: "Memory Guard",
      },
      {
        step: "STEP 03",
        title: "원자 연산 · 블로킹 소비",
        detail: "`HINCRBY`, `SET NX EX`, `BLMOVE`로 경쟁 상태 없이 카운터·세션·큐 워커 처리를 실행합니다.",
        tag: "Execution",
      },
      {
        step: "STEP 04",
        title: "TTL · ACK 후처리",
        detail: "키(`EXPIRE`)/필드(`HEXPIRE`) 만료를 설정하고, 큐 워커는 작업 완료 후 `processing` 리스트에서 `LREM`으로 제거합니다.",
        tag: "Lifecycle",
      },
    ],
    architectureMermaid: `flowchart LR
  APP["애플리케이션 / 워커"] -->|"카운터 · 락"| STR["String<br/>INCR · SET NX EX · Bitmap"]
  APP -->|"세션 · 장바구니"| HSH["Hash (listpack)<br/>HSET · HINCRBY · HEXPIRE"]:::accent
  APP -->|"작업 큐 Push"| LST["List (quicklist)<br/>LPUSH · LTRIM"]
  LST -->|"BLMOVE 원자 이동"| PROC["jobs:doing 백업 리스트"]:::warn
  PROC -->|"처리 성공 시 LREM"| DONE["완료 (유실 방지)"]`,
    diagramCaption:
      "단순 카운터/락은 String, 부분 수정이 잦은 객체는 Hash, 순차 큐는 List(BLMOVE 백업 패턴 포함)로 분리해 경합과 메모리 낭비를 최소화합니다.",
    decisionMatrix: [
      {
        scenario: "사용자 세션에 인증 토큰, 장바구니 수량, 최근 접속 시각 등 10개 필드가 있고 요청마다 1~2개 필드만 자주 바뀐다.",
        choice: "`Hash` (`HSET` / `HINCRBY` / `EXPIRE`)",
        why: "전체 객체를 직렬화해 주고받을 필요 없이 변경된 필드만 원자적으로 수정하며, `listpack` 인코딩으로 메모리도 절약됩니다.",
        pitfall: "JSON String으로 덮어쓰면 동시 API 호출(예: 장바구니 추가 + 프로필 수정) 시 한쪽 변경이 유실(Lost Update)됩니다.",
      },
      {
        scenario: "간단한 비동기 알림 발송 큐를 Redis List로 만들었는데, Consumer 장애 시 메시지 유실을 막아야 한다.",
        choice: "`BLMOVE`로 처리 중 리스트 이동 + 타임아웃 복구 또는 Redis Streams 전환",
        why: "`LPOP`/`BLPOP`은 꺼낸 순간 Redis에서 삭제되므로 워커 프로세스가 죽으면 영구 유실됩니다.",
        pitfall: "`BLPOP` 타임아웃을 늘린다고 유실이 방지되는 것은 아니며, 본격적 ACK/재처리가 필요하면 Streams가 더 적합합니다.",
      },
      {
        scenario: "전체 회원 5,000만 명의 일일 출석 여부를 기록하고 연속 7일 출석자를 빠르게 집계해야 한다.",
        choice: "날짜별 `String` Bitmap (`SETBIT` + `BITOP AND` + `BITCOUNT`)",
        why: "5,000만 비트는 약 6.25MB에 불과하며, 날짜별 비트맵 간 `BITOP AND` 연산을 메모리에서 밀리초 단위로 수행합니다.",
        pitfall: "5,000만 명의 `userId`를 날짜별 `Set`에 넣으면 수 GB 메모리를 소모하고 교집합(`SINTER`)이 메인 스레드를 수 초간 멈춥니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd04-q1",
        question: "사용자 세션이나 프로필 객체를 Redis에 저장할 때 String(JSON 직렬화)과 Hash 중 무엇을 선택하시겠습니까?",
        intent: "부분 업데이트 원자성, 네트워크 대역폭, TTL 관리 트레이드오프를 비교할 수 있는지 봅니다.",
        modelAnswer:
          "필드 일부만 자주 읽거나 수정된다면 **Hash**를 선택합니다. JSON String은 `last_seen` 하나만 갱신해도 전체 문자열을 `GET`해 역직렬화한 뒤 `SET`해야 하므로 네트워크 비용이 크고 동시 요청 시 덮어쓰기(Lost Update) 위험이 있습니다. Hash는 `HSET`/`HINCRBY`로 특정 필드만 $O(1)$ 원자 수정이 가능하고, 512개 이하 소형 객체는 `listpack`으로 메모리도 절약됩니다. 반면 중첩 JSON 트리를 통째로 읽고 1회성 캐시로만 쓰며 개별 수정이 없다면 String(JSON)이 구현상 단순하고 TTL 관리가 편합니다.",
        followUp: "Hash를 쓸 때 특정 필드 하나만 만료시키고 싶다면 어떻게 해야 하나요?",
      },
      {
        id: "rd04-q2",
        question: "Redis List로 메시지 큐를 구현할 때 `BLPOP`의 한계와 이를 보완하는 패턴은 무엇인가요?",
        intent: "단순 팝(Pop) 기반 큐의 At-most-once 유실 문제를 인지하고 있는지 평가합니다.",
        modelAnswer:
          "`BLPOP`은 폴링 없이 새 메시지를 즉시 꺼낼 수 있지만, 값을 반환하는 동시에 List에서 영구 제거되므로 **워커가 메시지를 꺼낸 뒤 처리 중 크래시하면 메시지가 유실(At-most-once)**됩니다. 이를 막으려면 `BLMOVE`(구 `BRPOPLPUSH`)를 사용해 원본 큐에서 꺼냄과 동시에 `processing` 리스트로 원자 이동시켜 두고, 워커가 처리를 마친 뒤 `LREM`으로 백업 리스트에서 제거해야 합니다. 또한 멈춘 워커의 백업 항목을 주기적으로 재큐잉하는 감시자 로직이 필요하며, 이런 부가 구현이 번거로우면 `XACK`와 PEL을 내장한 **Redis Streams**를 쓰는 것이 정석입니다.",
        followUp: "List의 `LINDEX`나 `LREM`을 대용량 리스트에 자주 호출하면 왜 위험한가요?",
      },
    ],
    examTraps: [
      {
        trap: "거대한 `List`에 `LINDEX`나 `LRANGE 0 -1`을 습관적으로 호출함",
        reason: "List의 양 끝 연산(`LPUSH`/`RPOP`)이 $O(1)$이라 모든 List 연산이 빠르다고 착각합니다.",
        fix: "`LRANGE 0 -1`이나 중간 인덱스 탐색은 $O(N)$입니다. 피드/로그용 List는 `LPUSH` 직후 `LTRIM`으로 길이를 제한하고 페이징 범위를 좁게 지정해야 합니다.",
      },
      {
        trap: "`SETBIT` 오프셋에 10억 단위 랜덤 UUID 정수나 해시값을 그대로 넣음",
        reason: "Bitmap이 실제 입력한 사용자 수만큼만 메모리를 쓸 거라고 오해합니다.",
        fix: "Bitmap은 `0`부터 **최대 오프셋 위치까지 연속 바이트를 모두 할당**합니다. `SETBIT k 4000000000 1` 한 번만 실행해도 즉시 **500MB**가 할당되므로, 희소(Sparse) ID는 `Hash`/`Set`이나 순번 매핑을 써야 합니다.",
      },
    ],
    studyChecklist: [
      "String의 `INCR`, `SET NX EX`, `Bitmap`(`SETBIT`/`BITOP`) 활용 사례와 최대 오프셋 주의점을 안다.",
      "객체 캐싱에서 Hash(`listpack`, `HINCRBY`, `HEXPIRE`)와 JSON String의 장단점을 비교할 수 있다.",
      "List 내부 `quicklist` 구조와 `LTRIM` 상한 관리, `BLPOP` vs `BLMOVE` 신뢰성 차이를 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Data Types — Strings, Hashes, Lists & Bitmaps",
        url: "https://redis.io/docs/latest/develop/data-types/",
      },
      {
        label: "Redis Commands — BLMOVE & Reliable Queue Pattern",
        url: "https://redis.io/docs/latest/commands/blmove/",
      },
      {
        label: "Redis Commands — HEXPIRE (Hash Field Expiration)",
        url: "https://redis.io/docs/latest/commands/hexpire/",
      },
    ],
  },
  {
    slug: "redis-set-zset-leaderboard-rate-limiter",
    stageId: "stage2-data-structures",
    title: "Set, Sorted Set(SkipList)과 실시간 랭킹·지연 큐·Rate Limiter 구현",
    subtitle:
      "중복 제거 `Set`(`intset`/대용량 집합 연산 주의), `Hash Table + SkipList` 이중 구조 `Sorted Set`과 슬라이딩 윈도우 Rate Limiter",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    summaryPoints: [
      {
        label: "Set (`intset`/`hashtable`)",
        text: "중복 없는 유니크 집합으로 `SISMEMBER`가 $O(1)$이며, 대용량 집합의 `SMEMBERS`·`SINTER`는 싱글 스레드를 멈추므로 `SSCAN`·`SINTERCARD` 또는 비동기 오프로딩을 씁니다.",
      },
      {
        label: "Sorted Set (`SkipList`)",
        text: "내부적으로 **Hash Table**(멤버→점수 $O(1)$)과 **SkipList**(점수 순 정렬 $O(\log N)$)를 동시에 유지해 랭킹 조회와 점수 갱신을 모두 빠르게 처리합니다.",
      },
      {
        label: "실무 3대 패턴",
        text: "`ZINCRBY`/`ZREVRANGE` 기반 **실시간 리더보드**, 타임스탬프 점수 기반 **지연 큐(Delayed Queue)**, 요청 시각 타임스탬프를 기록하는 **Sliding Window Log Rate Limiter**를 구현합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "set-internals-and-safety",
        term: "Set(`intset`/`hashtable`)과 대용량 집합 연산 주의점",
        englishTerm: "Unique Collection · intset · SINTERCARD · SSCAN",
        oneLineDef:
          "순서 없는 고유 값 집합으로 태그·팔로워·중복 방지 필터에 쓰이며, 원소가 모두 64비트 정수이고 512개 이하일 때는 정렬 배열 `intset`으로 메모리를 압축합니다.",
        whyItExists:
          "유저의 좋아요 여부 확인, 태그 기반 필터링, 랜덤 추첨(`SRANDMEMBER`/`SPOP`)을 애플리케이션 메모리 동기화 없이 $O(1)$로 처리하기 위함입니다.",
        howItWorks: [
          "**`intset` (이진 탐색 $O(\log N)$)**: 작은 정수 집합은 해시 포인터 대신 정렬된 정수 배열을 유지해 메모리를 극소화합니다.",
          "**랜덤 추출 (`SRANDMEMBER` vs `SPOP`)**: 이벤트 추첨 시 `SRANDMEMBER count`는 제거 없이 비복원/복원 추출, `SPOP`은 꺼내면서 Set에서 삭제해 중복 당첨을 원자적으로 방지합니다.",
          "**집합 연산 블로킹 위험**: `SINTER`, `SUNION`, `SDIFF` 및 전체를 덤프하는 `SMEMBERS`는 원소 수 $O(N)$ 또는 $O(N \times M)$으로 메인 루프를 멈춥니다. 교집합 개수만 필요하면 상한을 걸 수 있는 `SINTERCARD`(7.0+ `LIMIT`)를, 순회는 `SSCAN`을 써야 합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "SINTERCARD numkeys key ... [LIMIT limit]",
            role: "교집합 결과를 전부 메모리에 만들지 않고 카운트만 반환하며, `LIMIT` 도달 시 즉시 탐색을 중단해 CPU 스파이크를 막습니다.",
            example: "SINTERCARD 2 tags:java tags:redis LIMIT 100",
          },
          {
            name: "SSCAN key cursor [COUNT n]",
            role: "`SMEMBERS` 대신 커서 기반으로 안전하게 분할 순회합니다.",
            example: "SSCAN followers:100 0 COUNT 200",
          },
        ],
        mentalModel:
          "Set은 **주머니 속 고유 번호표**입니다. 한 번호가 들어있는지(`SISMEMBER`) 찾는 건 즉시 되지만, 100만 개 번호를 한 번에 쏟아붓는(`SMEMBERS`) 순간 작업대가 마비됩니다.",
      },
      {
        id: "zset-skiplist-hashtable",
        term: "Sorted Set(`ZSet`)의 `SkipList + Hash Table` 이중 구조",
        englishTerm: "Dual Data Structure · SkipList · O(log N) Ranking",
        oneLineDef:
          "`listpack` 임계치를 넘긴 `ZSet`은 멤버별 점수 조회를 $O(1)$로 만드는 **Hash Table**과 점수 순 범위 탐색을 $O(\log N)$으로 만드는 **SkipList**를 함께 유지합니다.",
        whyItExists:
          "Hash Table만 있으면 `ZRANGE`/`ZRANK` 범위 정렬이 $O(N \log N)$이 되고, SkipList만 있으면 특정 멤버의 현재 점수를 조회(`ZSCORE`)할 때 $O(\log N)$ 탐색이 필요합니다. 둘을 결합해 양쪽을 최적화했습니다.",
        howItWorks: [
          "**확률적 다층 연결 리스트 (SkipList)**: 연결 리스트 위에 확률(Redis `p = 0.25`, 최대 레벨 32)로 상위 익스프레스 레인을 쌓아 평균 $O(\log N)$ 탐색을 제공합니다.",
          "**왜 Red-Black Tree 대신 SkipList인가?**: (1) 범위 스캔(`ZRANGEBYSCORE`) 시 트리의 중위 순회보다 리프 연결 리스트를 따라가면 되므로 구현이 단순하고 캐시 친화적입니다. (2) 밸런싱 회전(Rotation)이 없어 메모리 수정 범위가 좁고 디버깅이 쉽습니다.",
          "**동점자(Same Score) 정렬 규칙**: 점수가 같으면 멤버 문자열의 **사전순(Lexicographical Order)**으로 정렬됩니다. 실시간 랭킹에서 동점자 우선권을 주려면 소수점 하위에 역산 타임스탬프를 인코딩하는 복합 스코어를 씁니다.",
        ],
        comparison: {
          title: "Sorted Set(SkipList) vs 균형 이진 트리(RB-Tree)",
          headers: ["비교 항목", "`SkipList` (Redis ZSet)", "균형 이진 트리 (Red-Black Tree)"],
          rows: [
            [
              "단건 탐색 / 삽입 / 삭제",
              "평균 $O(\log N)$ (확률적 레벨)",
              "최악 보장 $O(\log N)$",
            ],
            [
              "범위 스캔 (`ZRANGE`)",
              "시작 노드 찾은 뒤 Level 0 포인터 직진 (매우 단순·빠름)",
              "중위 순회(In-order traversal) 스택/부모 포인터 추적 필요",
            ],
            [
              "구현 · 메모리 변경",
              "회전(Rebalancing) 없이 로컬 포인터만 갱신, Rank Span 유지 용이",
              "삽입·삭제 시 트리 회전 및 색상 재조정으로 구현 복잡",
            ],
          ],
        },
        mentalModel:
          "SkipList는 **완행열차(Level 0) 위에 급행(Level 1)과 KTX(Level 2+) 정거장을 층층이 올린 철도망**입니다. KTX로 근처 역까지 $O(\log N)$ 만에 날아가서, 범위 조회 구간은 완행 선로를 따라 쭉 훑습니다.",
      },
      {
        id: "zset-patterns-leaderboard-delay-ratelimit",
        term: "`ZSet` 실전 패턴: 리더보드 · 지연 큐 · Sliding Window Rate Limiter",
        englishTerm: "Leaderboard · Delayed Queue · Sliding Window Log",
        oneLineDef:
          "`ZSet`의 점수 정렬과 범위 삭제/조회를 결합하면 별도 스케줄러나 RDBMS 정렬 쿼리 없이도 고성능 랭킹, 지연 작업, 정밀한 API 유량 제어를 구현할 수 있습니다.",
        whyItExists:
          "RDBMS에서 `ORDER BY score DESC LIMIT 100`이나 `WHERE execute_at <= NOW()` 폴링은 트래픽이 몰리면 인덱스 스캔과 락 경합으로 급격히 느려집니다.",
        howItWorks: [
          "**실시간 리더보드**: `ZINCRBY rank:daily 50 user:42`로 점수를 원자 갱신하고, `ZREVRANGE rank:daily 0 9 WITHSCORES`로 상위 10명을 $O(\log N + 10)$에 조회하며 `ZREVRANK`로 내 순위를 즉시 반환합니다.",
          "**지연 큐 (Delayed Queue)**: `score`에 **실행 예정 Unix Timestamp(ms)**를 넣어 `ZADD delay:jobs <execTs> <jobId>`로 적재합니다. 워커는 `ZRANGEBYSCORE delay:jobs 0 <nowTs> LIMIT 0 10`으로 만료된 작업을 조회한 뒤 **Lua Script로 조회+`ZREM`을 원자적으로 수행**해 중복 소비를 막습니다.",
          "**Sliding Window Log Rate Limiter**: Fixed Window의 경계 버스트(창 경계에서 2배 허용) 문제를 해결하기 위해 `score=nowMs`, `member=nowMs:uuid`로 저장합니다. Lua Script 한 번으로 (1) `ZREMRANGEBYSCORE key 0 (now-window)`로 오래된 로그 삭제 → (2) `ZCARD` 확인 → (3) 한도 미만이면 `ZADD` + `PEXPIRE`를 원자 실행합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "ZRANGE ... REV BYSCORE (6.2+)",
            role: "`ZREVRANGE`/`ZRANGEBYSCORE` 등을 통합한 현대적 명령으로, 역순·점수 범위·사전 범위(`BYLEX`) 조회를 일관되게 처리합니다.",
            example: "ZRANGE delay:jobs 0 1735344000000 BYSCORE LIMIT 0 10",
          },
          {
            name: "ZPOPMIN / BZPOPMIN",
            role: "가장 점수가 낮은 원소를 원자적으로 꺼내므로 우선순위 큐/단순 지연 큐 폴링에서 별도 `ZREM` 경쟁을 줄여줍니다.",
            example: "BZPOPMIN priority:queue 5",
          },
        ],
        mentalModel:
          "`ZSet` 지연 큐는 **미래 시간 순서대로 꽂아둔 알람 카드 거치대**이고, Sliding Window Rate Limiter는 **현재 시각 기준 1분 전보다 오래된 영수증을 찢어내고 남은 장수만 세는 검표소**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "점수 · 멤버 설계",
        detail: "리더보드는 `점수(.역산시간)`, 지연 큐는 `실행 타임스탬프`, Rate Limiter는 `요청 타임스탬프`를 `score`로 정의합니다.",
        tag: "Schema",
      },
      {
        step: "STEP 02",
        title: "Hash+SkipList 이중 색인",
        detail: "`ZADD`/`ZINCRBY` 호출 시 Hash Table로 기존 점수를 찾아 갱신하고 SkipList의 정렬 위치를 $O(\log N)$으로 재배치합니다.",
        tag: "Indexing",
      },
      {
        step: "STEP 03",
        title: "Lua 기반 원자적 판정",
        detail: "Rate Limiter(`ZREMRANGEBYSCORE`→`ZCARD`→`ZADD`)와 지연 큐 Pop(`ZRANGE`→`ZREM`)은 Lua Script로 경쟁 조건을 제거합니다.",
        tag: "Atomicity",
      },
      {
        step: "STEP 04",
        title: "키 만료 · 용량 관리",
        detail: "Rate Limiter 키는 `PEXPIRE`로 윈도우 크기만큼 TTL을 갱신하고, 리더보드는 주기적 스냅샷 후 만료시켜 메모리를 보호합니다.",
        tag: "Cleanup",
      },
    ],
    architectureMermaid: `flowchart TD
  REQ["요청 / 이벤트"] --> LUA["Lua Script (원자 실행)"]:::accent
  LUA -->|"1. 만료 로그 제거"| REM["ZREMRANGEBYSCORE<br/>0 ~ (now - window)"]
  REM -->|"2. 현재 윈도우 카운트"| CNT["ZCARD key"]
  CNT -->|"< limit"| ADD["ZADD now uuid + PEXPIRE"]:::accent
  CNT -->|">= limit"| REJ["429 Too Many Requests"]:::warn
  subgraph ZSET["Sorted Set 내부 구조"]
    HT["Hash Table: member -> score O(1)"]
    SL["SkipList: score 정렬 O(log N)"]
  end
  ADD -.-> ZSET`,
    diagramCaption:
      "Sorted Set은 Hash Table과 SkipList의 이중 구조로 O(1) 멤버 조회와 O(log N) 범위 탐색을 동시에 제공하며, Lua Script와 결합해 Sliding Window Rate Limiter를 원자적으로 구현합니다.",
    decisionMatrix: [
      {
        scenario: "API 게이트웨이에서 초당/분당 요청 제한을 걸 때 윈도우 경계(00:59~01:01)에서 트래픽이 2배 몰리는 버스트를 막아야 한다.",
        choice: "`ZSet` 기반 Sliding Window Log (또는 Token Bucket Lua)",
        why: "고정 윈도우(`INCR`+`EXPIRE`)는 경계 직전·직후에 2배 통과를 허용하지만, `ZSet` 로그는 항상 직전 N초 내 정확한 요청 수를 셉니다.",
        pitfall: "`ZSet` 로그는 모든 요청 타임스탬프를 멤버로 저장하므로, 한도가 초당 수만 건 이상으로 크면 Token Bucket(`Hash` 카운터 2개)보다 메모리를 많이 씁니다.",
      },
      {
        scenario: "수백만 유저가 참여하는 게임 리더보드에서 동점자일 때 먼저 점수에 도달한 유저를 더 높은 순위로 보여주고 싶다.",
        choice: "복합 스코어 `score + (MAX_TS - reachTs) / 1e13` (IEEE 754 정밀도 내 설계)",
        why: "기본 `ZSet` 동점자 정렬은 멤버 문자열 사전순이므로, 도달 시각 역수를 소수부에 인코딩해 시간 우선순위를 반영합니다.",
        pitfall: "IEEE 754 `double`은 유효숫자가 53비트(~15~16자리)이므로 정수부+소수부 자릿수가 15자리를 넘으면 정밀도 손실로 순위가 꼬입니다.",
      },
      {
        scenario: "여러 워커가 `ZSet` 지연 큐에서 만료된 작업을 폴링해 처리하려 한다.",
        choice: "Lua Script로 `ZRANGEBYSCORE LIMIT` + `ZREM` 원자 실행 (또는 `BZPOPMIN` 검사)",
        why: "애플리케이션에서 `ZRANGEBYSCORE` 후 `ZREM`을 따로 부르면 두 워커가 같은 작업을 동시에 집어 중복 실행합니다.",
        pitfall: "타임스탬프 비교 없이 무조건 `BZPOPMIN`을 쓰면 아직 실행 시각이 안 된 미래 작업까지 꺼내게 됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd05-q1",
        question: "Redis Sorted Set이 내부적으로 Red-Black Tree가 아니라 SkipList와 Hash Table을 함께 쓰는 이유는 무엇인가요?",
        intent: "자료구조의 시간 복잡도뿐 아니라 범위 스캔 성능, 메모리 수정 로컬리티, 구현 단순성을 설명할 수 있는지 봅니다.",
        modelAnswer:
          "Sorted Set은 `ZSCORE`처럼 멤버로 점수를 바로 찾는 연산과 `ZRANGE`/`ZRANK`처럼 점수 순 범위 탐색을 모두 빠르게 해야 합니다. 이를 위해 **멤버→점수를 $O(1)$로 매핑하는 Hash Table**과 **정렬 순서를 유지하는 SkipList**를 이중으로 둡니다. Red-Black Tree 대신 SkipList를 택한 이유는, 첫째 `ZRANGE` 범위 조회 시 시작 노드를 찾은 뒤 0레벨 포인터만 직진하면 되어 트리 중위 순회보다 단순하고 빠르며, 둘째 삽입·삭제 시 트리 회전(Rotation)이 없어 구현과 랭크(Span) 계산이 훨씬 간결하고 CPU 캐시 친화적이기 때문입니다.",
        followUp: "그렇다면 원소가 몇 개 이하일 때는 SkipList를 쓰지 않고 어떤 구조를 쓰나요?",
      },
      {
        id: "rd05-q2",
        question: "Redis로 Sliding Window Rate Limiter를 구현하는 방법과, 대규모 트래픽에서의 메모리 한계를 어떻게 보완할지 설명해 주세요.",
        intent: "Lua + `ZSet` 구현 능력과 프로덕션 규모 확장 시 트레이드오프 인지 여부를 평가합니다.",
        modelAnswer:
          "`ZSet`의 `score`에 현재 밀리초 타임스탬프, `member`에 고유 ID(`ts:uuid`)를 넣고 Lua Script 안에서 (1) `ZREMRANGEBYSCORE`로 `now - window` 이전 기록을 지운 뒤, (2) `ZCARD`가 임계치 미만일 때만 (3) `ZADD`와 `PEXPIRE`를 원자적으로 실행합니다. 이 방식은 정확하지만, 만약 유저당 분당 허용량이 10,000건이라면 유저마다 `ZSet` 원소 10,000개가 쌓여 메모리가 폭증합니다. 따라서 허용량이 큰 엔드포인트는 `Hash`에 `tokens`와 `last_refill_ts` 2개 필드만 저장하는 **Lua Token Bucket**이나 **Sliding Window Counter(근사치)**로 전환해 $O(1)$ 메모리로 제어합니다.",
        followUp: "Rate Limiter Lua Script에서 `member`를 단순히 `now` 타임스탬프만 쓰면 어떤 버그가 생기나요?",
      },
      {
        id: "rd05-q3",
        question: "실시간 랭킹에서 Redis `ZSet`의 원소가 1,000만 명일 때 `ZREVRANK`와 `ZREVRANGE`의 성능은 어떻고, 주의할 점은 무엇인가요?",
        intent: "SkipList의 Span 기반 Rank 조회 원리와 운영상 병목 포인트를 이해하는지 확인합니다.",
        modelAnswer:
          "Redis의 SkipList는 각 레벨 포인터에 **건너뛰는 노드 수(`span`)**를 함께 저장하므로, 특정 멤버의 순위를 구하는 `ZREVRANK`도 전체를 세지 않고 $O(\log N)$에 계산됩니다. 1,000만 건에서도 `log2(10^7) ≈ 23`단계 탐색이라 매우 빠릅니다. 다만 주의할 점은 (1) `ZREVRANGE 0 100000`처럼 한 번에 수십만 건을 조회하면 직렬화·네트워크 병목이 생기고, (2) 유저 1명이 1초에 수백 번 점수를 바꾸는 핫 키라면 단일 샤드 쓰기 경합이 발생하므로, 쓰기 버퍼링(배치 합산)이나 지역/그룹별 랭킹 키 분할을 검토해야 합니다.",
        followUp: "여러 날짜의 일간 랭킹을 합쳐 주간 랭킹을 만들 때 `ZUNIONSTORE`를 쓰면 어떤 위험이 있나요?",
      },
    ],
    examTraps: [
      {
        trap: "Rate Limiter `ZSet`의 `member`로 밀리초 타임스탬프 문자열만 넣음",
        reason: "1밀리초 안에 동일 유저의 요청이 2건 이상 들어올 가능성을 놓칩니다.",
        fix: "`ZSet`의 멤버는 고유해야 하므로 동일 밀리초 내 2번째 요청이 첫 번째를 덮어써 카운트가 누락됩니다. 반드시 `ts:uuid`나 요청 시퀀스 등 유니크 값을 멤버로 써야 합니다.",
      },
      {
        trap: "운영 중인 백만 단위 Set에 `SMEMBERS`나 `ZRANGE 0 -1`을 장애 디버깅용으로 실행함",
        reason: "테스트 환경에서는 순식간에 끝나서 위험성을 체감하지 못합니다.",
        fix: "단일 스레드 메인 루프가 대용량 직렬화에 묶여 헬스체크 실패 및 Sentinel Failover까지 유발할 수 있습니다. 조회는 반드시 `SSCAN`/`ZSCAN` 또는 `LIMIT` 범위를 지정하세요.",
      },
    ],
    studyChecklist: [
      "`Set`의 `intset` 인코딩 조건과 `SMEMBERS`/`SINTER` 대신 `SSCAN`/`SINTERCARD`를 쓰는 이유를 안다.",
      "`Sorted Set`이 `Hash Table + SkipList`를 함께 쓰는 이유와 SkipList의 `span` 기반 $O(\log N)$ 순위 계산을 설명할 수 있다.",
      "실시간 리더보드(복합 스코어 동점 처리), 지연 큐(Lua 원자 Pop), Sliding Window Rate Limiter 구현과 메모리 대안(Token Bucket)을 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Sorted Sets — Internals & Commands",
        url: "https://redis.io/docs/latest/develop/data-types/sorted-sets/",
      },
      {
        label: "Redis Sets — SINTERCARD & SSCAN",
        url: "https://redis.io/docs/latest/develop/data-types/sets/",
      },
      {
        label: "Redis Rate Limiting Pattern (Sliding Window & Token Bucket)",
        url: "https://redis.io/glossary/rate-limiting/",
      },
    ],
  },
  {
    slug: "redis-streams-pubsub-comparison",
    stageId: "stage2-data-structures",
    title: "Pub/Sub의 한계와 Redis Streams(`XREADGROUP`/`XACK`) vs Kafka 비교",
    subtitle:
      "Fire-and-Forget Pub/Sub의 메시지 유실 구조, 영속 로그·Consumer Group·PEL(`XPENDING`/`XCLAIM`)을 갖춘 Redis Streams, 그리고 Kafka와의 선택 기준",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    summaryPoints: [
      {
        label: "Pub/Sub의 한계",
        text: "전형적인 **Fire-and-Forget** 브로드캐스트로, 메시지를 저장하지 않아 구독자가 오프라인이거나 느리면 즉시 유실되며 Consumer Group 부하 분산도 지원하지 않습니다.",
      },
      {
        label: "Redis Streams",
        text: "Radix Tree + `listpack` 기반 Append-only 로그 자료구조(`XADD`)로 메시지를 영속 저장하고, `XREADGROUP`·`XACK`·PEL(`XPENDING`/`XCLAIM`)로 **At-least-once와 Consumer Group**을 제공합니다.",
      },
      {
        label: "Streams vs Kafka",
        text: "Redis Streams는 **메모리 기반 초저지연(µs~ms) 경량 이벤트 백본**에 강하고, Kafka는 **디스크 순차 I/O 기반 대용량 장기 보관·파티션 리밸런싱·높은 처리량**에 적합합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "pubsub-fire-and-forget-limits",
        term: "Redis Pub/Sub의 구조와 실무적 한계",
        englishTerm: "Fire-and-Forget · Sharded Pub/Sub · Slow Consumer Disconnect",
        oneLineDef:
          "구독 중인 모든 클라이언트에게 실시간으로 메시지를 푸시(Push)할 뿐, 브로커에 히스토리를 남기지 않아 재처리나 ACK 보장이 불가능합니다.",
        whyItExists:
          "실시간 채팅 타이핑 알림, 로컬 인메모리 캐시 무효화 브로드캐스트처럼 **유실되어도 무방하고 즉시 전파가 핵심인** 단순 팬아웃에 최적화되어 있습니다.",
        howItWorks: [
          "**무저장 푸시 (No Persistence)**: `PUBLISH` 순간 연결된 구독자 소켓 버퍼에 복사하고 끝납니다. 구독자가 잠시 재시작 중이었다면 그 사이 메시지는 영원히 사라집니다.",
          "**중복 소비 불가피**: 같은 워커 그룹 3대가 구독하면 3대 모두 같은 메시지를 받아 중복 처리하므로 작업 분산 큐로 쓸 수 없습니다.",
          "**Slow Consumer 강제 종료**: 느린 구독자의 출력 버퍼가 `client-output-buffer-limit pubsub`(기본 32MB/8MB 60초)을 넘기면 Redis가 메모리를 지키기 위해 구독자 연결을 끊어버립니다.",
          "**Sharded Pub/Sub (7.0+)**: 기존 `PUBLISH`는 Redis Cluster 모든 노드에 브로드캐스트되어 클러스터 확장성을 저해했으나, `SPUBLISH`/`SSUBSCRIBE`는 채널 해시 슬롯 노드 및 레플리카에만 전파합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "SPUBLISH / SSUBSCRIBE (7.0+)",
            role: "Redis Cluster에서 전체 노드 브로드캐스트 부하를 없앤 슬롯 기반 Sharded Pub/Sub 명령입니다.",
            example: "SPUBLISH chat:room:42 'hello'",
          },
          {
            name: "client-output-buffer-limit pubsub",
            role: "구독자가 메시지를 제때 못 읽을 때 서버 OOM을 막기 위해 연결을 강제 종료하는 버퍼 상한입니다.",
            example: "client-output-buffer-limit pubsub 32mb 8mb 60",
          },
        ],
        mentalModel:
          "Pub/Sub은 **라디오 생방송**입니다. 방송 순간 라디오를 켜둔 사람(온라인 구독자)만 들을 수 있고, 잠깐 터널에 들어가 놓친 방송은 다시 들을 수 없습니다.",
      },
      {
        id: "redis-streams-consumer-groups",
        term: "Redis Streams 내부와 Consumer Group (`XREADGROUP`/`XACK`/`XAUTOCLAIM`)",
        englishTerm: "Append-Only Log · Radix Tree · PEL (Pending Entries List)",
        oneLineDef:
          "`<ms>-<seq>` 단조 증가 ID로 메시지를 메모리 로그에 영속화하고, Consumer Group별 오프셋과 미확인 목록(PEL)을 추적해 장애 복구와 수평 분산을 지원합니다.",
        whyItExists:
          "Pub/Sub의 메시지 유실과 List `BLPOP`의 다중 그룹 팬아웃·ACK 부재 문제를 모두 해결하기 위해 Redis 5.0에서 Kafka의 로그 모델을 차용해 도입했습니다.",
        howItWorks: [
          "**메모리 압축 저장 (Radix Tree + `listpack`)**: `XADD`된 엔트리는 필드명이 유사한 인접 메시지끼리 `listpack` 매크로 노드에 압축되고 Radix Tree로 ID 범위 인덱싱됩니다. 무한 증식을 막으려면 `XADD ... MAXLEN ~ 10000`으로 근사 트리밍을 걸어야 합니다.",
          "**Consumer Group (`XGROUP CREATE` / `XREADGROUP`)**: 동일 스트림에 여러 독립 그룹(예: 결제 처리 그룹, 통계 그룹)을 붙일 수 있고, 같은 그룹 내 여러 Consumer(`c1`, `c2`)는 메시지를 서로 중복 없이 나눠 가져갑니다.",
          "**PEL (Pending Entries List) & `XACK`**: `XREADGROUP >`로 메시지를 전달하면 즉시 지워지지 않고 해당 Consumer의 PEL에 기록됩니다. 처리가 끝나 `XACK`를 보내야 PEL에서 제거됩니다.",
          "**Dead Consumer 복구 (`XAUTOCLAIM`)**: Consumer가 크래시해 PEL에 오래(`min-idle-time`) 방치된 메시지는 다른 생존 Consumer가 `XAUTOCLAIM`으로 소유권을 넘겨받아 재처리합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "XADD ... MAXLEN ~ <count>",
            role: "정확한 개수로 자르지 않고 `listpack` 매크로 노드 단위로 근사(`~`) 트리밍해 CPU 비용 없이 메모리를 제한합니다.",
            example: "XADD orders * MAXLEN ~ 100000 orderId 991",
          },
          {
            name: "XREADGROUP GROUP g c STREAMS s >",
            role: "`>`는 아직 어떤 Consumer에게도 전달되지 않은 신규 메시지를 읽고, `0`은 내 PEL에 남아 재처리가 필요한 미확인 메시지를 읽습니다.",
            example: "XREADGROUP GROUP workers c1 COUNT 10 BLOCK 5000 STREAMS orders >",
          },
          {
            name: "XPENDING / XAUTOCLAIM (6.2+)",
            role: "처리가 멈춰 PEL에 방치된 메시지 ID를 조회하고 일정 idle 시간 초과 시 다른 Consumer로 자동 이관합니다.",
            example: "XAUTOCLAIM orders workers c2 60000 0-0 COUNT 10",
          },
        ],
        mentalModel:
          "Redis Streams는 **번호표가 찍힌 우편함(Radix Tree)**이고, PEL은 **배달원이 수령해 간 뒤 서명(XACK)할 때까지 남겨두는 미결 장부**입니다. 배달원이 쓰러지면 다른 직원이 장부(`XAUTOCLAIM`)를 보고 대신 배달합니다.",
      },
      {
        id: "streams-vs-kafka-tradeoff",
        term: "Redis Streams vs Apache Kafka 아키텍처 비교",
        englishTerm: "In-Memory Stream vs Distributed Disk Commit Log",
        oneLineDef:
          "둘 다 Append-only 로그와 Consumer Group 모델을 공유하지만, **RAM 중심 경량 메시징(Redis)**과 **디스크 기반 대용량 이벤트 플랫폼(Kafka)**으로 지향점이 다릅니다.",
        whyItExists:
          "기존 Redis 인프라만으로 간단히 비동기 파이프라인을 붙일지, Kafka 클러스터를 별도 도입·운영해야 할지 아키텍처 면접에서 단골로 출제됩니다.",
        howItWorks: [
          "**저장소와 보존 한계**: Redis Streams는 모든 활성 메시지가 RAM에 상주해야 하므로 수 GB~수십 GB(수 시간~수일) 단기 버퍼에 적합합니다. Kafka는 OS Page Cache와 디스크 순차 쓰기를 이용해 수십 TB(수 주~영구) 보관이 저렴합니다.",
          "**확장성과 순서 보장**: Kafka는 토픽을 여러 파티션으로 쪼개 브로커 간 분산 처리량과 파티션 내 순서를 자연스럽게 확장합니다. Redis Streams는 단일 스트림 키가 단일 샤드에 위치하므로 초대용량 스트림은 키를 논리 분할(`stream:{0..N}`)해야 합니다.",
          "**리밸런싱과 유실 모델**: Kafka는 Consumer 증감 시 자동 리밸런싱을 수행하지만 Redis Streams는 Consumer가 동적 추가되고 장애 복구(`XAUTOCLAIM`)를 애플리케이션이 주기적으로 호출해야 합니다. 또한 Redis 비동기 복제 특성상 Master 장애 시 `WAIT` 없이는 최근 `XADD` 일부 유실 가능성이 있습니다.",
        ],
        comparison: {
          title: "Pub/Sub vs Redis Streams vs Kafka 핵심 비교",
          headers: ["기술", "전달 보장 · 저장 계층 · Consumer Group", "적합 워크로드"],
          rows: [
            [
              "**Redis Pub/Sub**",
              "At-most-once, 미저장(오프라인 유실), 그룹 분산 미지원",
              "로컬 캐시 무효화 브로드캐스트, 단순 실시간 알림",
            ],
            [
              "**Redis Streams**",
              "At-least-once(`XACK`/PEL), RAM 상주(`MAXLEN`), 수동 `XAUTOCLAIM`",
              "기존 Redis 기반 소·중규모 비동기 작업 큐 & 다중 그룹 소비",
            ],
            [
              "**Apache Kafka**",
              "At-least-once/EOS(`acks=all`), 디스크 장기 보관, 자동 리밸런싱",
              "대용량 이벤트 소싱, CDC, 로그 집계, 마이크로서비스 백본",
            ],
          ],
        },
        mentalModel:
          "Redis Streams는 **주방 패스 바(메모리)에 잠깐 올려두는 고속 주문표**, Kafka는 **모든 거래 내역을 수년간 보관하고 여러 지점으로 쪼개 처리하는 거대한 중앙 물류 허브**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "생산 & 근사 트리밍",
        detail: "Producer가 `XADD stream * MAXLEN ~ N ...`으로 타임스탬프 기반 ID와 페이로드를 추가하고 상한을 유지합니다.",
        tag: "Produce",
      },
      {
        step: "STEP 02",
        title: "그룹 분할 소비",
        detail: "Consumer들이 `XREADGROUP ... >`로 미전달 메시지를 읽으며, Redis는 각 항목을 소비자별 PEL에 등록합니다.",
        tag: "Consume",
      },
      {
        step: "STEP 03",
        title: "비즈니스 처리 · ACK",
        detail: "작업 완료 후 `XACK`를 호출해 PEL에서 항목을 지웁니다. 장애로 미완료된 항목은 `0`으로 재조회합니다.",
        tag: "Acknowledge",
      },
      {
        step: "STEP 04",
        title: "고아 메시지 인계",
        detail: "주기적 스케줄러가 `XAUTOCLAIM`으로 일정 시간 이상 idle 상태인 PEL 항목을 정상 워커로 이관해 재처리합니다.",
        tag: "Recovery",
      },
    ],
    architectureMermaid: `flowchart LR
  P["Producer"] -->|"XADD MAXLEN ~ N"| STR[("Redis Stream<br/>Radix Tree + listpack")]:::accent
  STR -->|"XREADGROUP >"| G1["Consumer Group A<br/>(c1, c2 부하 분산)"]
  STR -->|"XREADGROUP >"| G2["Consumer Group B<br/>(독립 팬아웃)"]
  G1 -->|"미확인 기록"| PEL["PEL (XPENDING)"]:::warn
  G1 -->|"처리 완료 XACK"| PEL
  PEL -->|"Idle 초과 시 XAUTOCLAIM"| G1`,
    diagramCaption:
      "Redis Streams는 단일 스트림을 여러 Consumer Group에 팬아웃하면서 그룹 내부에서는 메시지를 분산 소비하고, PEL과 XACK/XAUTOCLAIM으로 워커 장애 시 유실을 방지합니다.",
    decisionMatrix: [
      {
        scenario: "다중 앱 서버의 로컬 Caffeine/Guava 캐시를 무효화하는 이벤트만 뿌리면 되며, 서버가 꺼져 있던 동안의 메시지는 필요 없다.",
        choice: "Redis Pub/Sub (Cluster 환경이면 `SPUBLISH`/`SSUBSCRIBE`)",
        why: "히스토리 저장과 `XACK` 오버헤드 없이 연결된 인스턴스에만 즉시 브로드캐스트하는 목적에 가장 가볍고 적합합니다.",
        pitfall: "Cluster에서 일반 `PUBLISH`를 대량으로 쓰면 모든 마스터/레플리카 노드로 클러스터 버스를 타고 전파되어 병목이 됩니다.",
      },
      {
        scenario: "이미 Redis를 운영 중인 스타트업에서 일일 500만 건 주문 후처리(메일·포인트·알림)를 유실 없이 비동기화하고 싶다.",
        choice: "Redis Streams (`XADD MAXLEN ~` + `XREADGROUP` + `XAUTOCLAIM`)",
        why: "Kafka 클러스터 추가 운영 비용 없이 기존 Redis에서 Consumer Group 분산, `XACK` 기반 재처리, 다중 그룹 구독을 구현할 수 있습니다.",
        pitfall: "`MAXLEN` 없이 `XADD`만 계속 호출하면 처리가 끝난 메시지도 메모리에 계속 쌓여 수일 내 Redis OOM을 일으킵니다.",
      },
      {
        scenario: "결제 원장 CDC, 수십 TB 클릭스트림 저장, 30일 전 데이터 Replay 및 초당 수백만 건 처리가 필요하다.",
        choice: "Apache Kafka 도입",
        why: "디스크 기반 장기 보관과 파티션 단위 브로커 수평 확장, 강한 내구성(`acks=all`, ISR)은 RAM 기반 Redis의 영역을 넘어섭니다.",
        pitfall: "수십 TB 이벤트를 Redis Streams에 억지로 담으려 하면 인프라 비용이 폭증하고 메모리 상한에 가로막힙니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd06-q1",
        question: "Redis Pub/Sub 대신 Redis Streams를 써야 하는 상황은 언제이며, Streams는 어떻게 유실을 막나요?",
        intent: "Pub/Sub의 무저장 특성과 Streams의 PEL/`XACK` 메커니즘을 정확히 대비할 수 있는지 평가합니다.",
        modelAnswer:
          "구독자가 일시적으로 다운되거나 처리 중 에러가 났을 때 **메시지를 유실하지 않고 재처리해야 하거나, 여러 워커 인스턴스가 메시지를 나눠 처리(경쟁 소비자 패턴)**해야 한다면 Streams를 써야 합니다. Pub/Sub은 전송 즉시 잊어버리지만(Fire-and-Forget), Streams는 메시지를 Radix Tree 로그에 저장하고 `XREADGROUP` 시 Consumer별 **PEL(Pending Entries List)**에 미확인 목록으로 남깁니다. 워커가 정상 처리 후 `XACK`를 호출해야만 PEL에서 제거되며, 워커가 죽어 응답이 없으면 다른 워커가 `XAUTOCLAIM`으로 idle 메시지를 가져와 재실행합니다.",
        followUp: "워커가 재기동했을 때 자기 PEL에 남아있는 미처리 메시지부터 먼저 읽으려면 `XREADGROUP` ID 인자에 무엇을 넣어야 하나요?",
      },
      {
        id: "rd06-q2",
        question: "Redis Streams와 Kafka가 닮았는데, 실무에서 어떤 기준으로 둘 중 하나를 선택하나요?",
        intent: "메모리 vs 디스크 아키텍처 차이와 내구성·운영 복잡도 트레이드오프를 판단할 수 있는지 봅니다.",
        modelAnswer:
          "핵심 기준은 **데이터 보관량(메모리 한계), 내구성 강도, 운영 리소스**입니다. Redis Streams는 데이터가 메모리에 상주하므로 초저지연 처리에 유리하고 이미 Redis가 있다면 추가 인프라 없이 도입할 수 있지만, 보관 기간이 짧고(`MAXLEN` 필수) 비동기 복제 특성상 Master 장애 시 극소수 메시지 유실 여지가 있습니다. 반면 **Kafka**는 디스크 순차 I/O로 테라바이트 단위 이벤트를 수주~수개월 저렴하게 보관하고 Replaying하기 좋으며, 파티션 리밸런싱과 `acks=all` 기반 높은 내구성을 제공하므로 대규모 이벤트 중심 아키텍처나 데이터 파이프라인에 적합합니다.",
        followUp: "Redis Streams 사용 시 `MAXLEN`을 정확(`=`) 대신 근사(`~`)로 지정하는 이유는 무엇인가요?",
      },
      {
        id: "rd06-q3",
        question: "Redis Cluster에서 일반 Pub/Sub(`PUBLISH`)이 성능 문제를 일으키는 이유와 해결책은 무엇인가요?",
        intent: "Redis 7.0 Sharded Pub/Sub 도입 배경을 아는지 확인합니다.",
        modelAnswer:
          "기존 Redis Pub/Sub은 채널이 특정 해시 슬롯에 종속되지 않아, 한 노드에 `PUBLISH`가 호출되면 **클러스터 내 모든 노드에 클러스터 버스를 통해 메시지를 브로드캐스트**했습니다. 구독자가 없는 노드까지 패킷을 받아 처리해야 하므로 노드가 늘어날수록 확장성이 떨어졌습니다. Redis 7.0에 추가된 **Sharded Pub/Sub(`SPUBLISH`/`SSUBSCRIBE`)**은 채널 이름을 CRC16으로 해싱해 해당 슬롯을 담당하는 마스터(및 레플리카)로만 메시지를 라우팅해 선형 확장을 가능하게 합니다.",
        followUp: "Streams에서 `XACK`를 호출하면 해당 메시지가 Stream 메모리에서도 바로 삭제되나요?",
      },
    ],
    examTraps: [
      {
        trap: "`XACK`를 호출하면 메시지가 Redis Stream 메모리에서 즉시 삭제된다고 생각함",
        reason: "List의 `LPOP`이나 SQS의 DeleteMessage와 혼동하기 쉽습니다.",
        fix: "`XACK`는 Consumer Group의 **PEL(미확인 목록)에서만 제거**할 뿐, Stream 본체(`XADD`된 로그)의 메모리는 그대로 남습니다. 다른 그룹이 읽을 수 있도록 유지되므로 반드시 `XADD ... MAXLEN ~` 또는 주기적 `XTRIM`으로 메모리를 비워야 합니다.",
      },
      {
        trap: "Streams에서도 Kafka처럼 Consumer가 늘어나면 파티션/메시지 소유권이 자동으로 리밸런싱될 거라 가정함",
        reason: "Consumer Group이라는 용어 때문에 Kafka와 완전히 같은 동작을 기대합니다.",
        fix: "Redis Streams는 파티션 할당 개념이 아니라 선착순 Pull 모델(`XREADGROUP >`)로 분배하며, 죽은 Consumer의 PEL 메시지는 자동으로 넘어가지 않으므로 애플리케이션이나 스케줄러가 **`XAUTOCLAIM`을 명시적으로 호출**해 회수해야 합니다.",
      },
    ],
    studyChecklist: [
      "Pub/Sub의 Fire-and-Forget 특성과 Slow Consumer 버퍼 제한, Sharded Pub/Sub(`SPUBLISH`) 차이를 안다.",
      "Redis Streams의 `XADD MAXLEN ~`, `XREADGROUP` (`>` vs `0`), `XACK`, PEL, `XAUTOCLAIM` 흐름을 설명할 수 있다.",
      "`XACK` 호출 시 Stream 본체 데이터가 삭제되지 않는 이유를 안다.",
      "메모리 상주 한계·내구성·리밸런싱·보관 기간 관점에서 Redis Streams vs Kafka 선택 기준을 말할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Streams — Introduction & Consumer Groups",
        url: "https://redis.io/docs/latest/develop/data-types/streams/",
      },
      {
        label: "Redis Pub/Sub & Sharded Pub/Sub",
        url: "https://redis.io/docs/latest/develop/interact/pubsub/",
      },
      {
        label: "Redis Commands — XREADGROUP & XAUTOCLAIM",
        url: "https://redis.io/docs/latest/commands/xreadgroup/",
      },
    ],
  },
];
