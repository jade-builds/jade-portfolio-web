import type { StudyTopicDetail } from "../../study-hub/types";

export const STAGE3_REDIS_TOPICS: readonly StudyTopicDetail[] = [
  {
    slug: "redis-persistence-rdb-aof-hybrid",
    stageId: "stage3-persistence-ha",
    title: "영속성(Persistence): RDB(CoW `fork`) vs AOF(`appendfsync`) vs Hybrid 전략",
    subtitle:
      "`BGSAVE`의 Copy-on-Write 메모리 스파이크 원리, `AOF`의 `appendfsync` 3단계와 Rewrite, 그리고 Redis 4.0+ Hybrid(`aof-use-rdb-preamble`) 복구 최적화",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    summaryPoints: [
      {
        label: "RDB (스냅샷)",
        text: "특정 시점 메모리 이미지를 바이너리(`dump.rdb`)로 압축 저장해 **재시작 복구가 매우 빠르지만**, 스냅샷 주기 사이의 최신 변경분은 유실될 수 있습니다.",
      },
      {
        label: "AOF (명령 로그)",
        text: "모든 쓰기 명령을 순차 기록해 유실 폭을 최대 1초(`everysec`) 이내로 줄이지만 파일이 커지고 복구 속도가 느립니다. `BGREWRITEAOF`로 중복 명령을 압축합니다.",
      },
      {
        label: "CoW `fork` & Hybrid",
        text: "`BGSAVE`/`BGREWRITEAOF`의 `fork()` 순간 페이지 테이블 복사와 쓰기 시 **Copy-on-Write(최대 2배 RAM)**에 주의해야 하며, 실무에서는 RDB 헤더 + 증분 AOF를 합친 **Hybrid 모드**가 표준입니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "rdb-bgsave-cow-fork",
        term: "RDB 스냅샷과 `fork()` Copy-on-Write(CoW) 메커니즘",
        englishTerm: "Point-in-Time Snapshot · fork() · Copy-on-Write",
        oneLineDef:
          "`BGSAVE` 실행 시 `fork()`로 자식 프로세스를 생성해 동일한 물리 메모리 페이지를 공유하다가, 부모가 페이지를 수정할 때만 해당 4KB 페이지를 복제(CoW)하며 디스크에 RDB를 기록합니다.",
        whyItExists:
          "메인 스레드가 직접 수 GB 메모리를 디스크에 직렬화하면 수십 초간 Redis가 멈추므로(`SAVE`), OS 프로세스 복제(`fork`)와 CoW를 이용해 논블로킹 스냅샷을 떠야 합니다.",
        howItWorks: [
          "**`fork()` 페이지 테이블 복사 지연**: `fork()` 호출 자체는 실제 데이터를 복사하지 않고 가상→물리 메모리 **페이지 테이블**만 복사하지만, 메모리가 32GB 이상이면 페이지 테이블 복사만으로도 메인 스레드가 수십~수백 ms 멈출 수 있습니다(특히 `Transparent Huge Pages` 활성 시 악화).",
          "**Copy-on-Write (CoW)**: 자식이 RDB를 쓰는 동안 부모(메인 스레드)가 기존 키를 수정하면, 커널이 해당 메모리 페이지(기본 4KB, THP 켜지면 2MB!)를 복사해 분리합니다. 쓰기 폭주 시 메모리 사용량이 순간적으로 **최대 2배**까지 치솟아 OOM 위험이 생깁니다.",
          "**복구 속도와 유실 구간**: `dump.rdb`는 압축 바이너리라 재시작 시 메모리에 그대로 로드되어 매우 빠르지만, `save 60 10000` 같은 조건 직전 장애 시 수분 치 데이터가 날아갑니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "SAVE vs BGSAVE",
            role: "`SAVE`는 메인 스레드에서 동기 실행되어 모든 요청을 블로킹합니다. 운영에서는 반드시 `BGSAVE`만 사용합니다.",
            example: "save 300 100 (300초 내 100건 변경 시 BGSAVE)",
          },
          {
            name: "Transparent Huge Pages (THP)",
            role: "OS에서 THP가 켜져 있으면 CoW 복사 단위가 4KB에서 **2MB**로 커져 `BGSAVE` 중 지연과 메모리 폭증이 512배 악화됩니다. 반드시 `never`로 끕니다.",
            example: "echo never > /sys/kernel/mm/transparent_hugepage/enabled",
          },
          {
            name: "stop-writes-on-bgsave-error",
            role: "디스크 풀 등으로 `BGSAVE`가 실패했을 때 Redis가 모든 쓰기 명령을 거부할지(`yes`, 기본값) 여부입니다. 장애 전파 막으려면 모니터링 연동 후 조율합니다.",
            example: "stop-writes-on-bgsave-error yes",
          },
        ],
        mentalModel:
          "`fork()` + CoW는 **사진사가 앨범(페이지)을 촬영하는 동안 셰프가 요리하다가, 방금 수정할 레시피 페이지만 복사본을 하나 더 떼어 고치는 것**입니다. 모든 레시피를 동시에 고치면 종이(RAM)가 2배 듭니다.",
      },
      {
        id: "aof-appendfsync-and-rewrite",
        term: "AOF(`appendfsync`)와 Multi-Part AOF Rewrite",
        englishTerm: "Append-Only File · fsync Policies · BGREWRITEAOF",
        oneLineDef:
          "모든 쓰기 명령을 RESP 형식으로 AOF 버퍼에 추가한 뒤 `appendfsync` 주기에 맞춰 디스크에 플러시하며, 누적된 중복 명령을 `BGREWRITEAOF`로 압축합니다.",
        whyItExists:
          "RDB의 수 분 단위 데이터 유실을 허용할 수 없는 워크로드에서 유실 한계를 1초 이하로 제한하기 위함입니다.",
        howItWorks: [
          "**`always`**: 모든 명령마다 `fsync()`를 동기 호출합니다. 유실은 거의 없지만 디스크 IOPS 병목으로 Redis 처리량이 수백 배 떨어집니다.",
          "**`everysec` (실무 표준)**: 명령 실행 시 OS Page Cache(`write`)까지만 기록하고, `BIO` 백그라운드 스레드가 매 1초마다 `fsync()`를 호출합니다. 장애 시 최대 1~2초 유실로 성능과 안전성을 절충합니다.",
          "**`no`**: `fsync` 타이밍을 OS 커널(보통 ~30초)에 맡깁니다. 가장 빠르지만 커널 크래시 시 수십 초 유실이 납니다.",
          "**AOF Rewrite (`BGREWRITEAOF`, Redis 7.0+ Multi-Part AOF)**: 같은 키를 100만 번 `INCR`해도 현재 값 `SET k 1000000` 한 줄로 압축합니다. Redis 7.0부터는 `base`(스냅샷) + `incr`(증분) + `manifest` 파일로 분리해 기존 Rewrite 중 이중 버퍼(`aof-rewrite-buffer`) 메모리 낭비를 없앴습니다.",
        ],
        comparison: {
          title: "RDB vs AOF vs Hybrid(RDB Preamble) 비교",
          headers: ["영속성 방식", "데이터 유실 폭 · 재시작 속도", "주요 리스크 및 특징"],
          rows: [
            [
              "**RDB 단독**",
              "마지막 스냅샷 이후 수분~수십 분 유실 · 복구 매우 빠름",
              "`fork()` 페이지 테이블 지연 및 CoW RAM 최대 2배 위험",
            ],
            [
              "**AOF (`everysec`)**",
              "최대 1~2초 유실 · 명령 재실행으로 복구 느림",
              "파일 비대화, Rewrite 시 `fork()` CoW 및 `fsync` 디스크 경합",
            ],
            [
              "**Hybrid (`aof-use-rdb-preamble yes`)**",
              "최대 1~2초 유실 · **RDB 베이스 + 증분 AOF로 빠른 복구**",
              "Redis 5.0+ 기본 권장 방식, Rewrite 시 `fork()` CoW 대비 필요",
            ],
          ],
        },
        mentalModel:
          "RDB가 **하루 한 번 찍는 CCTV 전체 사진**이라면, AOF는 **매초 적는 거래 장부**이고, Hybrid는 **작년 치는 요약 사진(RDB)으로 묶고 오늘 치만 장부(AOF)로 이어 붙이는 방식**입니다.",
      },
      {
        id: "hybrid-persistence-and-recovery",
        term: "Hybrid Persistence (`aof-use-rdb-preamble yes`)와 복구 우선순위",
        englishTerm: "RDB Preamble + Incremental AOF · Startup Load Priority",
        oneLineDef:
          "Redis 5.0부터 기본 활성화된 Hybrid 모드는 `BGREWRITEAOF` 시 Base 데이터를 RDB 포맷으로 쓰고 이후 변경만 AOF로 덧붙여 유실 최소화와 빠른 재시작을 동시에 달성합니다.",
        whyItExists:
          "순수 AOF 파일이 수십 GB가 되면 Redis 재시작 시 수백만 명령을 다시 파싱·실행하느라 기동 시간이 수십 분 걸려 장애 복구(MTTR)가 길어지는 문제를 해결합니다.",
        howItWorks: [
          "**기동 시 로드 우선순위**: `appendonly yes`가 켜져 있으면 Redis는 항상 **AOF 파일을 RDB보다 우선**해 복구합니다(데이터 유실이 적기 때문).",
          "**Hybrid 동작**: Rewrite 시점에 자식 프로세스가 현재 메모리를 **RDB 바이너리 포맷**으로 파일 앞부분(Base)에 쓰고, Rewrite 이후 들어온 신규 명령만 뒤에 **AOF 텍스트**로 추가합니다.",
          "**운영 분리 전략 (Replica 전용 영속화)**: 극한의 저지연이 필요한 경우 Master는 RDB/AOF를 끄고 Replica에만 영속성을 켜는 방법도 있으나, Master가 자동 재시작(`systemd`)되면 빈 메모리가 Replica로 복제되어 **전체 데이터가 증발**할 수 있으므로 자동 재시작 금지 또는 Master 최소 스냅샷을 유지해야 합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "aof-use-rdb-preamble yes",
            role: "AOF Rewrite 시 앞부분을 RDB 바이너리로 기록해 복구 속도를 극대화합니다(Redis 5.0+ 기본값).",
            example: "appendonly yes / aof-use-rdb-preamble yes",
          },
          {
            name: "no-appendfsync-on-rewrite",
            role: "`BGSAVE`/`BGREWRITEAOF`의 대량 디스크 쓰기 중 `BIO fsync()`가 디스크 경합으로 멈추지 않도록 일시 유예할지 결정합니다(유예 시 최대 30초 유실 가능).",
            example: "no-appendfsync-on-rewrite no (안전 우선) vs yes (지연 우선)",
          },
        ],
        mentalModel:
          "Hybrid 파일은 **앞부분은 압축 사진(RDB), 뒷부분은 속기 메모(AOF)로 구성된 2단 복구 파일**이라 빠르게 부팅하면서도 최근 1초 데이터까지 살립니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "명령 실행 · AOF 기록",
        detail: "메인 스레드가 쓰기 명령을 메모리에 반영하고 `AOF` 버퍼에 RESP 명령을 추가한 뒤 `BIO`가 1초마다 `fsync()` 합니다.",
        tag: "Write Path",
      },
      {
        step: "STEP 02",
        title: "`fork()` 자식 생성",
        detail: "`BGSAVE` 또는 `BGREWRITEAOF` 트리거 시 `fork()`로 페이지 테이블을 공유하는 자식 프로세스를 생성합니다.",
        tag: "Fork & CoW",
      },
      {
        step: "STEP 03",
        title: "RDB Preamble + 증분 AOF",
        detail: "자식 프로세스가 RDB 포맷 Base를 기록하는 동안 부모의 신규 변경분은 새 증분 AOF 파일(7.0+ Multi-Part)에 쌓입니다.",
        tag: "Hybrid Rewrite",
      },
      {
        step: "STEP 04",
        title: "재시작 우선 복구",
        detail: "프로세스 기동 시 `appendonly yes`면 AOF(`RDB Preamble + 증분`)를 로드해 짧은 MTTR로 최신 상태를 복원합니다.",
        tag: "Recovery",
      },
    ],
    architectureMermaid: `flowchart TD
  W["쓰기 명령"] --> MEM["메인 스레드 메모리 반영"]
  MEM -->|"appendfsync everysec"| AOF["증분 AOF 파일 (BIO fsync)"]
  MEM -->|"BGSAVE / BGREWRITEAOF"| FORK["fork() 자식 프로세스<br/>Copy-on-Write (4KB/THP주의)"]:::warn
  FORK -->|"aof-use-rdb-preamble yes"| HYB["Hybrid Base(RDB) + 증분 AOF"]:::accent
  HYB -->|"재기동 시 우선 로드"| REC["고속 + 최소 유실 복구"]`,
    diagramCaption:
      "실무 표준인 Hybrid 영속성 전략은 평소 BIO 스레드로 1초 단위 AOF fsync를 유지하고, Rewrite 시 fork() CoW를 통해 RDB 베이스와 증분 AOF를 결합해 복구 속도와 내구성을 동시에 챙깁니다.",
    decisionMatrix: [
      {
        scenario: "순수 DB 앞단 Cache-Aside 용도로만 Redis를 쓰며, 재기동 시 캐시가 비어도 원본 DB에서 채우면 되지만 지연 스파이크는 절대 안 된다.",
        choice: "RDB & AOF 모두 비활성 (`save \"\"`, `appendonly no`)",
        why: "`fork()` 순간의 CoW 메모리 2배 위험과 디스크 `fsync` I/O 간섭을 완전히 제거해 최대 처리량과 예측 가능한 지연을 얻습니다.",
        pitfall: "단순 캐시 서버인데도 기본 RDB 설정을 켜두어 `BGSAVE` 때마다 2배 메모리 부족으로 OOM Killer가 뜨는 사례가 잦습니다.",
      },
      {
        scenario: "세션·장바구니·유저 상태 저장소로 1초 이상 데이터 유실을 피해야 하고, 재기동도 1분 내로 끝나야 한다.",
        choice: "Hybrid AOF (`appendonly yes`, `appendfsync everysec`, `aof-use-rdb-preamble yes`) + RAM 여유 50% 이상",
        why: "최대 1초 내외 유실 보장과 RDB 수준의 빠른 재시작 속도를 동시에 충족합니다.",
        pitfall: "`appendfsync always`를 선택하면 디스크 IOPS 한계로 초당 수만 TPS가 수천 TPS 이하로 급락합니다.",
      },
      {
        scenario: "32GB 메모리 Redis에서 `BGSAVE`가 돌 때마다 P99 지연이 800ms까지 튀고 RSS가 55GB로 폭증한다.",
        choice: "OS `Transparent Huge Pages(THP)` 비활성화 + 쓰기 피크 시간대 외 스케줄링 또는 Replica 오프로딩",
        why: "THP가 켜져 있으면 4KB가 아닌 2MB 단위로 CoW가 일어나 메모리와 지연이 기하급수적으로 커집니다.",
        pitfall: "`BGSAVE` 대신 `SAVE`를 돌리면 디스크 쓰기 전체 시간 동안 서버가 완전히 멈춥니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd07-q1",
        question: "Redis `BGSAVE` 실행 시 `fork()`와 Copy-on-Write 때문에 장애가 나는 원리와 예방책을 설명해 주세요.",
        intent: "OS 가상 메모리 페이지 복사, THP(2MB 페이지) 함정, 메모리 여유분 산정 능력을 평가합니다.",
        modelAnswer:
          "`BGSAVE`는 `fork()`로 자식 프로세스를 만드는데, 이때 두 가지 병목이 생깁니다. 첫째, `fork()` 직후 **페이지 테이블 복사** 동안 메인 스레드가 블록됩니다(보통 GB당 10~20ms, VM 환경에서는 더 큼). 둘째, 자식이 디스크에 쓰는 동안 부모가 메모리를 수정하면 커널의 **Copy-on-Write(CoW)**로 수정된 페이지가 새로 복제됩니다. 특히 리눅스 **THP(Transparent Huge Pages)**가 켜져 있으면 4KB가 아닌 **2MB 단위**로 복사되어 쓰기가 조금만 발생해도 RAM 사용량이 순식간에 **2배**로 치솟아 OOM이 납니다. 따라서 THP를 반드시 `never`로 끄고, 인스턴스 메모리는 최대 데이터 크기의 2배(또는 최소 30~50% 여유)를 확보해야 합니다.",
        followUp: "Master에서 영속성(RDB/AOF)을 끄고 Replica에서만 백업할 때 반드시 주의해야 할 치명적 시나리오는 무엇인가요?",
      },
      {
        id: "rd07-q2",
        question: "RDB와 AOF를 모두 켰을 때 Redis는 재시작 시 어느 파일로 복구하나요? 그리고 Hybrid 방식은 왜 쓰나요?",
        intent: "복구 우선순위와 `aof-use-rdb-preamble` 동작 원리를 정확히 아는지 확인합니다.",
        modelAnswer:
          "RDB와 AOF가 모두 활성화되어 있으면 Redis는 **무조건 AOF 파일을 우선 로드**합니다. AOF(`everysec`)가 RDB 스냅샷보다 최신 데이터를 보존할 가능성이 훨씬 높기 때문입니다. 다만 순수 AOF는 파일 크기가 크고 재시작 시 모든 명령을 재실행해야 해서 복구가 느립니다. 이를 해결한 **Hybrid(`aof-use-rdb-preamble yes`)**는 `BGREWRITEAOF` 시점의 데이터를 빠른 **RDB 바이너리 포맷으로 파일 앞부분에 기록**하고 그 이후 변경분만 AOF 로그로 덧붙이므로, 재시작 속도와 최소 유실(1초 이내)을 모두 얻습니다.",
        followUp: "`appendfsync everysec` 환경에서 Rewrite가 도는 중에 디스크 I/O 경합으로 1초 스레드마저 블록될 수 있는데, 이때 어떤 일이 벌어지나요?",
      },
    ],
    examTraps: [
      {
        trap: "\"Master의 부담을 줄이려고 Master 영속성을 끄고 `systemd` 자동 재시작을 켜둔 채 Replica에만 RDB를 둔다\"",
        reason: "Replica에 데이터가 있으니 안전할 거라 착각합니다.",
        fix: "Master가 크래시 후 **빈 상태로 자동 재시작**되면 Replica가 새 빈 Master와 동기화하면서 **Replica의 데이터까지 싹 삭제**해 버립니다. 영속성을 끈 Master는 절대 자동 재시작을 켜지 말고 수동 Failover를 먼저 수행해야 합니다.",
      },
      {
        trap: "`appendfsync everysec`이면 1초마다 메인 스레드가 절대 안 멈춘다고 생각함",
        reason: "`BIO` 백그라운드 스레드가 `fsync`를 대신하므로 안전해 보입니다.",
        fix: "디스크 I/O가 `BGSAVE`/Rewrite로 포화되어 이전 `BIO fsync()`가 2초 이상 끝나지 않으면, Redis 메인 스레드는 데이터 무결성을 위해 **`write()` 호출 전 2초까지 대기**하며 일시 정지합니다(`no-appendfsync-on-rewrite` 참고).",
      },
    ],
    studyChecklist: [
      "RDB(`BGSAVE`)와 AOF(`always`/`everysec`/`no`)의 유실 범위·성능·복구 속도 차이를 비교할 수 있다.",
      "`fork()` 시 페이지 테이블 복사 지연과 CoW 메모리 2배 증가, THP 비활성화 필요성을 설명할 수 있다.",
      "Hybrid Persistence(`aof-use-rdb-preamble yes`) 구조와 재기동 시 AOF 우선 로드 규칙을 안다.",
      "Master 영속성 OFF + 자동 재시작 조합이 초래하는 전체 데이터 증발 시나리오를 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Persistence — RDB, AOF, Hybrid & Trade-offs",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/",
      },
      {
        label: "Redis Latency Problems — Forking & Transparent Huge Pages",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/",
      },
    ],
  },
  {
    slug: "redis-replication-and-sentinel-ha",
    stageId: "stage3-persistence-ha",
    title: "Master-Replica 복제(`PSYNC`, `WAIT`)와 Sentinel 자동 Failover",
    subtitle:
      "비동기 복제와 `Replication Backlog` 기반 부분 재동기화(`PSYNC`), `WAIT` · `min-replicas-to-write` 유실 완화, 그리고 Sentinel Quorum·Split-Brain 방어",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    summaryPoints: [
      {
        label: "비동기 복제 & `PSYNC`",
        text: "Redis 복제는 기본 **비동기(Async)**로 동작해 쓰기 지연을 낮추며, 일시 단절 시 `replid`와 `offset`이 `repl-backlog-size` 범위 안에 있으면 Full Resync 대신 **부분 재동기화(`PSYNC`)**로 복구합니다.",
      },
      {
        label: "유실 완화 장치",
        text: "Master가 쓰기를 응답한 뒤 복제 전 죽으면 유실이 발생합니다. 이를 줄이려면 `min-replicas-to-write`로 고립된 Master의 쓰기를 막고, 필요 시 `WAIT`로 최소 N대 복제를 동기 대기합니다.",
      },
      {
        label: "Sentinel HA & Split-Brain",
        text: "Sentinel은 과반(Quorum) 투표로 `SDOWN`→`ODOWN`을 판정해 최적 Replica를 승격(`Failover`)시키며, 네트워크 파티션 시 구 Master에 쓰기가 계속 들어가는 **Split-Brain**을 차단해야 합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "master-replica-psync-flow",
        term: "Master-Replica 복제: Full Resync vs Partial Resync(`PSYNC`)",
        englishTerm: "Replication ID · Offset · Replication Backlog Buffer",
        oneLineDef:
          "초기 연결에는 `BGSAVE` RDB 전송(Full Resync)이 발생하지만, 재연결 시에는 Master의 순환 버퍼(`repl-backlog-size`)에 밀린 오프셋이 남아 있으면 변경분만 전송(`PSYNC`)합니다.",
        whyItExists:
          "네트워크가 2초 끊겼다가 복구될 때마다 수십 GB 메모리를 다시 `BGSAVE`해 전송하면 Master와 네트워크가 마비되기 때문입니다.",
        howItWorks: [
          "**Full Resync (초기 또는 Backlog 초과)**: Replica가 `PSYNC ? -1`을 보내면 Master가 `BGSAVE`를 실행(또는 Diskless 복제 시 소켓으로 RDB 직송)하면서 그사이 신규 쓰기를 복제 버퍼에 모았다가 이어서 전송합니다.",
          "**Partial Resync (`PSYNC <replid> <offset>`)**: Master는 모든 쓰기 명령을 크기가 고정된 순환 버퍼(`repl-backlog-size`, 기본 1MB)에 복사하고 `offset`을 증가시킵니다. 단절 후 재접속한 Replica의 `replid`가 일치하고 `offset`이 백로그 내에 있으면 밀린 명령만 보내 즉시 복구합니다.",
          "**`repl-backlog-size` 튜닝 필수**: 기본값 1MB는 쓰기가 초당 수십 MB인 운영 환경에서 1초도 버티지 못해 잦은 Full Resync를 유발합니다. 트래픽에 맞춰 수백 MB~수 GB로 넉넉히 잡아야 합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "repl-diskless-sync yes",
            role: "느린 디스크에 RDB를 쓰지 않고 `fork()` 자식이 네트워크 소켓으로 Replica에 RDB를 직접 스트리밍해 Full Resync 시간을 줄입니다.",
            example: "repl-diskless-sync yes / repl-diskless-sync-delay 5",
          },
          {
            name: "repl-backlog-size",
            role: "Replica 단절 시 부분 재동기화를 버틸 수 있는 Master 측 순환 버퍼 크기입니다.",
            example: "repl-backlog-size 512mb",
          },
        ],
        mentalModel:
          "`PSYNC`의 Backlog는 **생방송 중 잠깐 화장실 다녀온 친구를 위해 최근 5분 구간을 임시 저장해 둔 타임머신 버퍼**입니다. 5분(백로그 크기) 안에 돌아오면 놓친 부분만 이어 보고, 넘기면 처음부터 재방송(Full Resync)을 받아야 합니다.",
      },
      {
        id: "async-replication-wait-min-replicas",
        term: "비동기 복제의 데이터 유실과 `WAIT` · `min-replicas-to-write`",
        englishTerm: "Asynchronous Replication Loss · WAIT · Split-Brain Guard",
        oneLineDef:
          "Master가 클라이언트에 `OK`를 돌려준 직후 Replica로 복제하기 전에 다운되면 데이터가 유실되므로, `min-replicas-to-write`와 `WAIT` 명령으로 내구성을 보강합니다.",
        whyItExists:
          "네트워크 파티션으로 구 Master가 소수 쪽에 고립되었는데 클라이언트가 계속 구 Master에 쓰기를 보내면, 새 Master가 선출된 뒤 복구 시 구 Master의 쓰기가 전부 버려지는(Split-Brain 유실) 사고가 발생합니다.",
        howItWorks: [
          "**`min-replicas-to-write` & `min-replicas-max-lag`**: 연결되고 지연이 `max-lag`(초) 이하인 건강한 Replica가 지정 개수 미만이면 **Master가 쓰기 요청을 거부**합니다. 고립된 구 Master가 쓸데없는 쓰기를 받지 못하게 막는 핵심 Split-Brain 방어선입니다.",
          "**`WAIT <numreplicas> <timeout>`**: 직전 쓰기 명령이 지정된 수의 Replica에 도달(ACK)할 때까지 현재 클라이언트 연결을 블로킹 대기합니다. 단, Replica 메모리에 도달했음을 확인할 뿐 디스크 `fsync`까지 보장하는 `WAITAOF`(7.2+)와는 다릅니다.",
          "**`WAIT`의 한계**: 타임아웃이 지나거나 Replica 장애가 나도 이미 Master에 적용된 쓰기를 **롤백하지는 않으며** false-sense를 피하려면 `WAIT` 반환값이 기대 Replica 수인지 애플리케이션이 확인해야 합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "min-replicas-to-write / max-lag",
            role: "예: 1마스터+2레플리카 구성에서 `to-write 1`, `max-lag 10`을 주면 최소 1개 레플리카와 최근 10초 내 통신 중일 때만 쓰기를 허용합니다.",
            example: "min-replicas-to-write 1 / min-replicas-max-lag 10",
          },
          {
            name: "WAIT / WAITAOF (7.2+)",
            role: "`WAIT`는 N개 Replica 메모리 복제 완료 대기, `WAITAOF`는 로컬/Replica AOF `fsync`까지 대기해 유실 확률을 더 낮춥니다.",
            example: "WAIT 1 1000",
          },
        ],
        mentalModel:
          "`min-replicas-to-write`는 **본부와 연락이 끊긴 지점장은 단독으로 계약을 체결하지 못하게 막는 안전장치**이고, `WAIT`는 **부본사 서류를 팩스로 받아 확인 도장이 찍힐 때까지 손님에게 영수증을 잠깐 늦춰 주는 것**입니다.",
      },
      {
        id: "sentinel-quorum-failover",
        term: "Redis Sentinel: `SDOWN` · `ODOWN` · Quorum과 Failover",
        englishTerm: "Subjective Down · Objective Down · Leader Election",
        oneLineDef:
          "독립 프로세스인 Sentinel 노드(보통 홀수 3/5대)가 Master를 감시해 Quorum 합의로 `ODOWN`을 판정한 뒤, Leader Sentinel이 가장 최신 오프셋의 Replica를 새 Master로 승격합니다.",
        whyItExists:
          "단일 감시자만 두면 감시자 자신의 네트워크 장애 때문에 정상 Master를 오판해 Failover를 일으킵니다. 분산 합의로 오탐을 막고 클라이언트에게 새 Master 주소를 알려줘야 합니다.",
        howItWorks: [
          "**`SDOWN` (Subjective Down)**: Sentinel 1대가 `down-after-milliseconds` 동안 Master `PING` 응답을 받지 못하면 주관적 다운으로 표시합니다. 아직 Failover를 시작하지 않습니다.",
          "**`ODOWN` (Objective Down)**: 다른 Sentinel들에게 `SENTINEL is-master-down-by-addr`로 물어 **설정된 `quorum` 수 이상**이 동의하면 객관적 다운(`ODOWN`)으로 확정합니다.",
          "**Leader Election (과반수 투표 필요!)**: Failover를 실제 집행할 Leader Sentinel 1대를 선출할 때는 `quorum`이 아니라 **전체 Sentinel의 과반수(Majority: `N/2 + 1`)**가 필요합니다. (예: 3대 중 2대 생존 필요)",
          "**Replica 승격 우선순위**: (1) 연결 상태 정상 → (2) `replica-priority`(0이면 승격 제외, 낮을수록 우선) → (3) **가장 큰 `repl_offset`(유실 최소)** → (4) `runid` 사전순으로 새 Master를 뽑아 `SLAVEOF NO ONE`을 실행하고 나머지 Replica와 클라이언트에 전파합니다.",
        ],
        comparison: {
          title: "Sentinel Quorum vs Majority & 승격 기준",
          headers: ["개념 / 단계", "기준 값", "역할 및 주의점"],
          rows: [
            [
              "`SDOWN` → `ODOWN`",
              "설정된 `quorum` (예: 3대 중 2)",
              "Master 장애 감지 합의 (단독 오탐 방지)",
            ],
            [
              "Sentinel Leader 선출",
              "전체 Sentinel **과반수(Majority)**",
              "3대 구성에서 `quorum 1`로 해도 2대가 살아야 실제 Failover 가능",
            ],
            [
              "새 Master 후보 선정",
              "`replica-priority` → `repl_offset`",
              "가장 최신 복제 오프셋을 가진 Replica를 승격해 유실 최소화",
            ],
          ],
        },
        mentalModel:
          "Sentinel 3명은 **주방장(Master)의 건강을 감시하는 3명의 매니저**입니다. 1명이 쓰러진 것 같다(`SDOWN`)고 보고하면 2명(`quorum`)이 확인해 사망 확정(`ODOWN`)을 내리고, 과반 투표를 받은 대표 매니저가 **가장 레시피를 최신으로 베낀 수셰프(최고 offset Replica)**를 주방장으로 임명합니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "비동기 스트림 복제",
        detail: "Master가 쓰기를 처리하고 Replication Backlog에 기록하며 연결된 Replica들에게 비동기적으로 명령 스트림을 전송합니다.",
        tag: "Replication",
      },
      {
        step: "STEP 02",
        title: "`SDOWN` / `ODOWN` 합의",
        detail: "Sentinel이 `PING` 타임아웃으로 `SDOWN`을 감지하고 동료 Sentinel에 질의해 `quorum` 달성 시 `ODOWN`을 선언합니다.",
        tag: "Detection",
      },
      {
        step: "STEP 03",
        title: "Leader 선출 · Replica 승격",
        detail: "과반수 투표를 얻은 Sentinel Leader가 `repl_offset`이 가장 큰 Replica를 `REPLICAOF NO ONE`으로 승격시킵니다.",
        tag: "Failover",
      },
      {
        step: "STEP 04",
        title: "재구성 · 클라이언트 전환",
        detail: "타 Replica들을 새 Master로 재지정하고, 클라이언트는 Sentinel Pub/Sub(`+switch-master`) 또는 재질의로 새 엔드포인트에 연결합니다.",
        tag: "Reconfigure",
      },
    ],
    architectureMermaid: `flowchart TD
  CLI["클라이언트 (Lettuce / Jedis)"] -->|"쓰기 요청"| M["Master (고립 시 min-replicas로 거부)"]:::accent
  M -->|"비동기 복제 (offset / PSYNC)"| R1["Replica 1 (최신 offset)"]
  M -->|"비동기 복제"| R2["Replica 2"]
  S1["Sentinel 1"] & S2["Sentinel 2"] & S3["Sentinel 3"] -.->|"PING 감시 · Quorum ODOWN"| M
  S1 & S2 -->|"과반 Leader 선출 -> Failover"| R1:::warn`,
    diagramCaption:
      "Sentinel은 홀수 노드로 구성되어 Quorum으로 ODOWN을 합의하고 과반수로 Leader를 뽑아 최신 offset Replica를 승격하며, Master는 min-replicas-to-write로 Split-Brain 쓰기를 방어합니다.",
    decisionMatrix: [
      {
        scenario: "네트워크 파티션으로 구 Master가 혼자 소수 파티션에 고립되었고, 클라이언트가 아직 구 Master로 쓰기 요청을 보내고 있다.",
        choice: "`min-replicas-to-write 1` + `min-replicas-max-lag 10` 설정",
        why: "Replica와 단절된 구 Master가 쓰기를 즉시 에러로 거부하므로, Failover 이후 복구 시 구 Master의 쓰기 내역이 날아가는 Split-Brain 유실을 최소화합니다.",
        pitfall: "`min-replicas-to-write`를 켜면 모든 Replica가 동시에 죽었을 때 Master 쓰기도 중단되므로 가용성 vs 일관성 트레이드오프를 인지해야 합니다.",
      },
      {
        scenario: "결제 승인 멱등성 키처럼 Failover 순간에도 유실되면 안 되는 소수의 중요 쓰기가 있다.",
        choice: "해당 중요 쓰기 직후 `WAIT 1 500` (또는 `WAITAOF`) 호출",
        why: "최소 1대의 Replica에 복제 스트림이 전달된 것을 확인한 뒤에 사용자에게 성공 응답을 내보낼 수 있습니다.",
        pitfall: "모든 일반 캐시 쓰기에 `WAIT`를 걸면 비동기 복제의 초저지연 장점이 사라지고 네트워크 RTT만큼 처리량이 떨어집니다.",
      },
      {
        scenario: "Replica가 잠깐 재시작하거나 10초간 네트워크가 끊겼다 돌아올 때마다 매번 Master가 `BGSAVE` Full Resync를 수행해 서비스가 출렁인다.",
        choice: "`repl-backlog-size` 증설 (예: 1MB → 512MB~1GB) 및 `repl-diskless-sync yes` 검토",
        why: "기본 1MB 백로그는 수초 내 덮어써지므로 부분 재동기화(`PSYNC`)가 실패하고 매번 무거운 Full Resync로 빠집니다.",
        pitfall: "`client-output-buffer-limit replica`가 너무 작아도 Full Resync 도중 버퍼 초과로 연결이 끊기고 무한 재동기화 루프에 빠집니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd08-q1",
        question: "Redis Master-Replica 구조에서 Split-Brain이 발생하는 시나리오와 이를 막기 위한 설정을 설명해 주세요.",
        intent: "네트워크 단절 시 구 Master 잔존 쓰기 유실 문제와 `min-replicas-to-write`의 역할을 아는지 확인합니다.",
        modelAnswer:
          "3대 Sentinel과 Master(M), Replica(R1, R2)가 있을 때, 네트워크 파티션으로 **M과 클라이언트 일부가 한쪽 네트워크에 고립**되고 Sentinel 과반수와 R1, R2가 반대쪽에 있는 상황을 생각해 봅시다. Sentinel들은 M을 `ODOWN` 판정해 R1을 새 Master로 승격합니다. 하지만 고립된 클라이언트는 계속 구 M에 쓰기를 보낼 수 있고, 파티션이 복구되어 구 M이 R1의 Replica로 편입되면 **구 M에 쌓였던 쓰기가 전부 덮어써져 유실**됩니다. 이를 막으려면 Master에 `min-replicas-to-write 1`과 `min-replicas-max-lag 10`을 설정해, 건강한 Replica와 10초 이상 단절되면 구 M 스스로 쓰기 요청을 거부하도록 해야 합니다.",
        followUp: "Sentinel에서 `quorum`을 2로 설정한 3대 구성과 `quorum`을 1로 설정한 3대 구성은 2대 장애 시 어떻게 다르게 동작하나요?",
      },
      {
        id: "rd08-q2",
        question: "Sentinel이 `SDOWN`과 `ODOWN`을 구분하는 이유와, Failover 시 새 Master를 고르는 기준은 무엇인가요?",
        intent: "오탐 방지 합의 메커니즘과 데이터 유실 최소화 승격 로직을 이해하는지 평가합니다.",
        modelAnswer:
          "`SDOWN`은 Sentinel 단일 노드가 `PING` 무응답을 감지한 주관적 상태이고, `ODOWN`은 `quorum` 개수 이상의 Sentinel이 동의한 객관적 다운 상태입니다. 감시자 1대의 일시적 네트워크 문제로 불필요한 Failover가 일어나는 것을 막기 위해 `ODOWN` 합의를 거칩니다. 이후 전체 Sentinel의 **과반수** 동의로 Leader를 뽑아 Failover를 진행하며, 새 Master는 (1) 응답 불가/오래 단절된 노드 제외 → (2) `replica-priority`가 낮고(`0` 제외) → (3) **`repl_offset`이 가장 큰(Master 데이터를 가장 최신까지 받은)** Replica를 우선 승격시켜 유실을 최소화합니다.",
        followUp: "클라이언트 애플리케이션(예: Spring Boot Lettuce)은 Sentinel Failover가 발생했을 때 어떻게 새 Master를 즉시 찾아가나요?",
      },
      {
        id: "rd08-q3",
        question: "Replica가 재연결될 때 Full Resync와 Partial Resync(`PSYNC`)는 어떤 조건에서 갈리나요?",
        intent: "Replication ID, Offset, `repl-backlog-size`의 상호작용을 정확히 설명할 수 있는지 봅니다.",
        modelAnswer:
          "Replica는 연결 시 자신이 마지막으로 알던 `replid`와 `offset`을 `PSYNC`로 보냅니다. Master는 (1) `replid`가 현재 Master의 ID(또는 직전 Master의 `replid2`)와 일치하고, (2) 요청한 `offset`이 Master의 순환 버퍼(`repl-backlog-size`) 안에 아직 남아 있을 때만 밀린 명령만 보내는 **Partial Resync**를 수행합니다. 둘 중 하나라도 어긋나면 RDB 전체를 새로 뜨는 **Full Resync**가 발생하므로, 단절 버퍼 시간을 계산해 `repl-backlog-size`를 충분히 키워야 합니다.",
        followUp: "Full Resync 시 Replica 전송 버퍼(`client-output-buffer-limit replica`)가 부족하면 어떤 장애 루프가 발생할 수 있나요?",
      },
    ],
    examTraps: [
      {
        trap: "Sentinel 2대를 띄우고 `quorum 1`로 설정해 고가용성(HA)을 구성했다고 안심함",
        reason: "`quorum 1`이면 1대만 살아도 Failover가 될 거라 오해합니다.",
        fix: "`ODOWN` 판정은 `quorum`을 따르지만 **Leader Sentinel 선출은 항상 전체의 과반수(`N/2 + 1`)**가 필요합니다. 2대 중 1대가 죽으면 과반(2표)을 얻을 수 없어 Failover가 절대 실행되지 않습니다. Sentinel은 반드시 **3대 이상 홀수**로 구성해야 합니다.",
      },
      {
        trap: "Master에서 `Read/Write`를 모두 처리하고 Replica는 단순 백업용인데도 `Read-Only` Replica에서 읽기 부하를 분산할 때 Stale Read를 간과함",
        reason: "복제가 실시간 동기화처럼 보이지만 비동기 전파 지연이 있습니다.",
        fix: "Replica 읽기는 수 ms의 복제 지연(Replication Lag) 및 Failover 직전 데이터 누락 가능성이 있으므로, 엄격한 Read-your-writes가 필요한 인증/결제 조회는 Master에서 읽어야 합니다.",
      },
    ],
    studyChecklist: [
      "Full Resync vs Partial Resync(`PSYNC`, `replid`, `offset`, `repl-backlog-size`) 조건을 설명할 수 있다.",
      "비동기 복제의 유실 시나리오와 `min-replicas-to-write`, `WAIT`/`WAITAOF`의 역할을 안다.",
      "Sentinel의 `SDOWN`, `ODOWN`(`quorum`), Leader 선출(과반수), Replica 승격 우선순위를 설명할 수 있다.",
      "Split-Brain 발생 원인과 방어 설정, Sentinel 3대 이상 홀수 배치 이유를 말할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Replication — PSYNC, Backlog & Diskless Sync",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/replication/",
      },
      {
        label: "High Availability with Redis Sentinel",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/",
      },
      {
        label: "Redis Commands — WAIT & WAITAOF",
        url: "https://redis.io/docs/latest/commands/wait/",
      },
    ],
  },
  {
    slug: "redis-cluster-hash-slots-resarding",
    stageId: "stage3-persistence-ha",
    title: "Redis Cluster: 16,384 Hash Slot 샤딩, Gossip 프로토콜과 Hash Tag(`{key}`)",
    subtitle:
      "Consistent Hashing 대신 16,384 고정 슬롯을 쓰는 이유, `MOVED`/`ASK` 리다이렉션, Hash Tag(`{...}`)의 멀티 키 지원과 핫 슬롯 함정",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    summaryPoints: [
      {
        label: "16,384 Hash Slots",
        text: "`CRC16(key) % 16384`로 키를 슬롯에 매핑하고 각 마스터 노드에 슬롯 구간을 배분합니다. 노드 증설·제거 시 키 전체가 아니라 **슬롯 단위로 무중단 리샤딩**합니다.",
      },
      {
        label: "Gossip & 리다이렉션",
        text: "프록시 없이 모든 노드가 Gossip 프로토콜(클러스터 버스 포트 `+10000`)로 토폴로지를 공유하며, 클라이언트가 잘못된 노드로 가면 `MOVED`(영구) 또는 `ASK`(마이그레이션 중 임시) 응답을 받습니다.",
      },
      {
        label: "Hash Tag (`{key}`)",
        text: "중괄호 `{...}` 내부 문자열만 해싱해 `MGET`·`MULTI`·Lua Script 대상 키를 같은 슬롯에 묶을 수 있지만, 남용 시 특정 노드에 트래픽이 몰리는 **핫 슬롯(Hot Slot)** 편향이 생깁니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "hash-slots-vs-consistent-hashing",
        term: "16,384 Hash Slot 샤딩과 Gossip 프로토콜",
        englishTerm: "CRC16(key) mod 16384 · Cluster Bus · Bitmap Topology",
        oneLineDef:
          "전체 키 공간을 16,384개 논리 슬롯으로 고정 분할해 각 마스터에 나누어 할당하고, 노드 간 Gossip 메시지에 2KB 비트맵을 실어 클러스터 상태를 동기화합니다.",
        whyItExists:
          "단순 모듈러 해싱(`hash % N`)은 노드 추가 시 거의 모든 키가 재배치되어 캐시 스톰이 나며, 단일 마스터는 RAM과 단일 코어 CPU 한계를 넘을 수 없습니다.",
        howItWorks: [
          "**왜 하필 16,384(`2^14`)개인가?**: Gossip 프로토콜의 Ping/Pong 패킷 헤더에는 송신 노드가 소유한 슬롯 목록을 **비트맵(`16384 bit = 2KB`)**으로 담아 매초 주고받습니다. 65,536개였다면 패킷이 8KB로 커져 Gossip 네트워크 대역폭을 과도하게 쓰고, Redis Cluster 권장 최대 마스터 규모(~1,000대)에서도 16,384면 노드당 평균 16개 이상의 슬롯을 분배하기에 충분합니다.",
          "**메시 네트워크 & 클러스터 버스**: 모든 노드는 클라이언트 포트 외에 **`+10000` 포트**(예: 6379 → 16379)로 풀 메시(Full-mesh) 연결해 슬롯 소유권과 장애 상태(`PFAIL`→`FAIL`)를 전파합니다.",
          "**내부 Failover 내장**: Sentinel을 따로 둘 필요 없이 Cluster 마스터 노드들이 서로의 마스터 장애를 과반 투표로 판정해 해당 마스터의 Replica를 자동 승격합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Cluster Port (+10000)",
            role: "클라이언트 포트 6379 외에 클러스터 버스 포트 16379가 방화벽/보안그룹에서 노드 간 양방향 오픈되어야 합니다.",
            example: "6379 (Client) + 16379 (Cluster Bus)",
          },
          {
            name: "cluster-node-timeout",
            role: "노드 응답 없음 시 `PFAIL`→`FAIL` 확정까지 걸리는 밀리초 기준입니다(너무 짧으면 오탐 Failover, 너무 길면 복구 지연).",
            example: "cluster-node-timeout 15000 (15s)",
          },
          {
            name: "cluster-require-full-coverage",
            role: "`yes`(기본)면 슬롯 1개라도 유실(마스터+레플리카 모두 다운) 시 클러스터 전체 쓰기/읽기를 중단합니다. 부분 가용성이 필요하면 `no`로 둡니다.",
            example: "cluster-require-full-coverage no",
          },
        ],
        mentalModel:
          "16,384 Hash Slot은 **16,384개의 우체국 사서함**을 3명의 우체부(마스터)에게 5,461개씩 맡긴 구조입니다. 4번째 우체부가 오면 편지 전체를 재분류하는 게 아니라 사서함 번호 4,000개만 통째로 새 우체부에게 이관합니다.",
      },
      {
        id: "moved-vs-ask-redirection",
        term: "`MOVED` vs `ASK` 리다이렉션과 무중단 리샤딩",
        englishTerm: "Smart Client Topology Refresh · Resharding Migration",
        oneLineDef:
          "클라이언트가 잘못된 슬롯 노드에 요청하면 영구 이전을 뜻하는 `MOVED`를 받고 로컬 슬롯 테이블을 갱신하며, 리샤딩 진행 중 키 이동 과도기에는 단발성 `ASK` 응답을 처리합니다.",
        whyItExists:
          "별도 중앙 라우팅 프록시 없이도(Zero-hop Smart Client) 노드를 증설하거나 슬롯을 옮기는 동안 서비스 중단 없이 요청을 올바른 노드로 안내하기 위함입니다.",
        howItWorks: [
          "**`MOVED <slot> <ip:port>` (영구 라우팅 갱신)**: 요청한 키의 슬롯이 다른 노드에 완전히 속해 있을 때 반환됩니다. Smart Client(Lettuce 등)는 이를 받으면 로컬 슬롯 캐시를 갱신(`CLUSTER SLOTS`/`SHARDS`)하고 해당 노드로 재요청합니다.",
          "**리샤딩 과도기 (`MIGRATING` & `IMPORTING`)**: 슬롯 100번을 A→B로 옮기는 도중에는 키 일부는 아직 A에, 일부는 이미 B에 존재합니다.",
          "**`ASK <slot> <ip:port>` (1회성 리다이렉션)**: 클라이언트가 기존 소유자 A에게 요청했을 때 키가 이미 B로 넘어갔다면 A가 `ASK`를 반환합니다. 클라이언트는 슬롯 테이블을 바꾸지 않고, B에게 **`ASKING` 명령을 먼저 보낸 뒤** 실제 명령을 1회만 재실행합니다.",
        ],
        comparison: {
          title: "`MOVED` vs `ASK` 리다이렉션 비교",
          headers: ["비교 항목", "`MOVED` 응답", "`ASK` 응답"],
          rows: [
            [
              "발생 시점",
              "슬롯 소유권 이전 완료 후 (또는 클라이언트 캐시 노후)",
              "리샤딩(`MIGRATING`→`IMPORTING`) 진행 중 키가 이미 넘어간 경우",
            ],
            [
              "클라이언트 슬롯 캐시",
              "**갱신함** (앞으로 해당 슬롯은 새 노드로 직행)",
              "**갱신 안 함** (아직 남은 키들은 기존 노드에 있을 수 있음)",
            ],
            [
              "재요청 프로토콜",
              "새 노드에 원래 명령 바로 재전송",
              "새 노드에 **`ASKING` 선행 전송 후** 원래 명령 실행",
            ],
          ],
        },
        mentalModel:
          "`MOVED`는 **\"우리 지점은 완전히 강남점으로 이전했으니 앞으로 주소록을 고쳐서 그쪽으로 오세요\"**이고, `ASK`는 **\"지금 이사 중이라 그 서류 박스만 먼저 강남점에 가 있으니 이번 한 건만 임시 출입증(`ASKING`) 들고 가서 찾아오세요\"**입니다.",
      },
      {
        id: "hash-tag-and-multi-key-constraints",
        term: "Hash Tag(`{key}`)와 멀티 키 연산 · 핫 슬롯 주의점",
        englishTerm: "Cross-Slot Error · Hash Tagging · Hot Slot Skew",
        oneLineDef:
          "키 이름 중 첫 번째 `{...}` 안의 문자열만 CRC16 해싱에 사용해 연관 키들을 같은 슬롯에 강제 배치함으로써 `MGET`·`MULTI`·Lua Script의 `CROSSSLOT` 에러를 해결합니다.",
        whyItExists:
          "Redis Cluster는 여러 노드 간 분산 트랜잭션(2PC)을 지원하지 않아, 한 명령에 포함된 모든 키가 동일한 단일 슬롯에 있어야만 원자성을 보장할 수 있기 때문입니다.",
        howItWorks: [
          "**`CROSSSLOT Keys in request don't hash to the same slot`**: `MGET user:100:name user:100:age`를 호출하면 두 키의 슬롯이 달라 Cluster가 에러를 반환합니다.",
          "**Hash Tag 적용**: `user:{100}:name`과 `user:{100}:age`로 명명하면 Redis는 `{100}` 부분만 해싱하므로 두 키가 항상 같은 슬롯(같은 마스터 노드)에 배치되어 `MGET`, `MULTI/EXEC`, Lua Script가 정상 동작합니다.",
          "**빈 중괄호 함정**: `foo{}bar`처럼 `{}` 내부가 비어 있으면 태그로 취급하지 않고 전체 키 문자열을 해싱합니다.",
          "**데이터 편향(Data Skew / Hot Slot)**: 모든 유저의 장바구니에 `{cart}`처럼 고정된 상수 태그를 붙이면 **16,384개 중 단 1개의 슬롯에 전체 트래픽과 메모리가 몰려** 샤딩이 무력화됩니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "CLUSTER SHARDS (7.0+, 구 SLOTS)",
            role: "클라이언트가 슬롯 범위와 각 샤드의 마스터/레플리카 메타데이터를 가져오는 명령입니다.",
            example: "CLUSTER SHARDS",
          },
          {
            name: "Hash Tag 명명 규칙",
            role: "`{entity_id}`처럼 카디널리티가 충분히 높은 식별자(유저 ID, 테넌트 ID)를 태그로 써야 특정 슬롯 편향을 피합니다.",
            example: "session:{u_94821}:cart / session:{u_94821}:meta",
          },
        ],
        mentalModel:
          "Hash Tag `{100}`은 **같은 고객(100번)의 서류들은 반드시 같은 사서함에 묶어 넣으라는 태그**입니다. 단, 모든 손님 서류에 `{VIP}`라는 똑같은 태그를 붙이면 사서함 1개만 터져나갑니다.",
      },
    ],
    architectureSteps: [
      {
        step: "STEP 01",
        title: "슬롯 계산 · 라우팅",
        detail: "Smart Client가 키(또는 `{tag}`)에 `CRC16 % 16384`를 계산해 로컬 토폴로지 캐시의 담당 마스터로 직행합니다.",
        tag: "Smart Client",
      },
      {
        step: "STEP 02",
        title: "마스터 처리 · 리다이렉션",
        detail: "담당 마스터면 즉시 실행하고, 아니면 `MOVED`(캐시 갱신) 또는 리샤딩 중 `ASK`(`ASKING`+1회 재전송)로 안내합니다.",
        tag: "Routing",
      },
      {
        step: "STEP 03",
        title: "Gossip 상태 전파",
        detail: "노드들이 `+10000` 클러스터 버스로 2KB 슬롯 비트맵과 `PFAIL`/`FAIL` 상태를 교환하며 토폴로지를 수렴합니다.",
        tag: "Gossip",
      },
      {
        step: "STEP 04",
        title: "분산 Failover · 리샤딩",
        detail: "마스터 장애 시 과반 마스터가 `FAIL`을 확정하고 해당 샤드 Replica를 승격하며, 증설 시 슬롯 단위로 온라인 이관합니다.",
        tag: "HA & Scale",
      },
    ],
    architectureMermaid: `flowchart TD
  CLI["Smart Client<br/>CRC16(key or {tag}) % 16384"] -->|"슬롯 0~5460"| M1["Master 1<br/>(+ Replica 1)"]:::accent
  CLI -->|"슬롯 5461~10922"| M2["Master 2<br/>(+ Replica 2)"]
  CLI -->|"슬롯 10923~16383"| M3["Master 3<br/>(+ Replica 3)"]
  M1 <-->|"Gossip (+10000 포트<br/>2KB 슬롯 비트맵)"| M2
  M2 <-->|"Gossip"| M3
  M1 -.->|"잘못된 노드 요청 시<br/>MOVED / ASK"| CLI:::warn`,
    diagramCaption:
      "Redis Cluster는 16,384개 해시 슬롯을 마스터 노드들에 분산 배치하고, +10000 Gossip 버스로 장애 감지와 토폴로지를 유지하며 MOVED/ASK 응답으로 Smart Client를 라우팅합니다.",
    decisionMatrix: [
      {
        scenario: "Cluster 환경에서 `MGET`으로 한 번에 50개 유저 키를 조회하거나 여러 키를 수정하는 Lua Script가 `CROSSSLOT` 에러로 실패한다.",
        choice: "키 패턴에 `{userId}` 등 고카디널리티 Hash Tag 적용 또는 파이프라인으로 슬롯별 분산 호출",
        why: "서로 다른 유저 키를 묶는 `MGET`은 클라이언트(Lettuce 등)가 자동으로 노드별 병렬 파이프라인 분산 후 병합하므로 Hash Tag 없이도 처리 가능하며, 동일 엔티티 하위 키 묶음만 `{id}` 태그를 씁니다.",
        pitfall: "모든 키에 `{global}` 같은 단일 태그를 붙여 에러를 피해버리면 모든 데이터가 노드 1대로 쏠려 클러스터링 의미가 사라집니다.",
      },
      {
        scenario: "3마스터+3레플리카 Cluster에서 1개 샤드의 마스터와 레플리카가 동시에 죽었지만, 나머지 2개 샤드 서비스라도 계속 살려야 한다.",
        choice: "`cluster-require-full-coverage no` 설정",
        why: "기본값 `yes`에서는 16,384개 슬롯 중 단 1개 슬롯만 비어도 클러스터 전체가 모든 명령을 거부합니다. 캐시 용도 등 부분 장애 격리가 필요하면 `no`로 둡니다.",
        pitfall: "금융/권한 데이터처럼 일부 슬롯 누락이 곧 정합성 장애라면 `yes`로 두고 즉시 알람 후 복구하는 편이 안전합니다.",
      },
      {
        scenario: "트래픽이 10만 RPS 수준이고 데이터 전체 크기가 16GB 이내인데, 운영팀이 Cluster 도입을 고민 중이다.",
        choice: "단일 Master-Replica + Sentinel 유지 (단순성·멀티키 자유도 우선)",
        why: "메모리가 단일 노드에 수용되고 단일 코어 CPU가 포화되지 않았다면, Sentinel 구성이 `MGET`/Lua/운영 복잡도 면에서 훨씬 단순하고 안정적입니다.",
        pitfall: "단순 고가용성(HA)만 필요한데 과도하게 Cluster를 도입하면 `CROSSSLOT` 제약과 리샤딩/네트워크 메시 관리 부담만 떠안게 됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "rd09-q1",
        question: "Redis Cluster가 Consistent Hashing 대신 16,384개의 고정 Hash Slot을 선택한 이유는 무엇이며, 왜 숫자가 16,384인가요?",
        intent: "슬롯 추상화의 리샤딩 편의성과 Gossip 패킷 비트맵 크기 계산을 설명할 수 있는지 평가합니다.",
        modelAnswer:
          "Consistent Hashing은 노드 추가·삭제 시 인접 노드의 키 해시 범위를 동적으로 재계산해야 하지만, Redis Cluster는 키→슬롯 매핑(`CRC16 % 16384`)을 고정하고 **슬롯→노드 매핑만 변경**합니다. 덕분에 리샤딩이 슬롯 단위로 단순해지고 핫 키나 노드 성능 차이에 맞춰 수동으로 슬롯 개수를 세밀하게 배분할 수 있습니다. 16,384(`2^14`)인 이유는 모든 노드가 Gossip Ping/Pong 패킷 헤더에 자신의 슬롯 소유 여부를 **비트맵**으로 실어 보내기 때문입니다. `16384 bits = 2KB`로 패킷 부하가 작고, 권장 최대 마스터 1,000대 환경에서도 충분히 고르게 분배할 수 있는 균형점입니다.",
        followUp: "리샤딩 진행 도중에 클라이언트가 이전 노드로 요청을 보내면 `MOVED`와 `ASK` 중 무엇을 받으며 클라이언트는 어떻게 다르게 행동하나요?",
      },
      {
        id: "rd09-q2",
        question: "Redis Cluster 환경에서 `MGET`, `MULTI/EXEC`, Lua Script가 실패하는 원인과 해결 전략을 설명해 주세요.",
        intent: "`CROSSSLOT` 제약과 Hash Tag(`{key}`) 설계 및 Hot Slot 부작용을 이해하는지 봅니다.",
        modelAnswer:
          "Redis Cluster는 분산 락이나 2PC를 쓰지 않으므로, 단일 명령·트랜잭션·Lua Script에 포함된 **모든 키가 반드시 같은 Hash Slot**에 있어야 하며 아니면 `CROSSSLOT` 에러가 발생합니다. 이를 해결하려면 (1) `order:{123}:info`와 `order:{123}:items`처럼 중괄호 **Hash Tag**를 써서 같은 슬롯에 모으거나, (2) 서로 무관한 다건 `MGET`은 클라이언트(Lettuce 등)의 **슬롯별 병렬 파이프라이닝 분할 조회**를 사용합니다. 단, Hash Tag로 `{all}`처럼 카디널리티가 낮은 값을 쓰면 특정 샤드에 트래픽과 메모리가 몰리는 **Hot Slot** 장애가 발생하므로 반드시 세분화된 엔티티 ID를 태그로 써야 합니다.",
        followUp: "클러스터 내 마스터 노드 1대만 장애가 났을 때 Sentinel 없이 어떻게 자동 Failover가 일어나나요?",
      },
    ],
    examTraps: [
      {
        trap: "클러스터 방화벽에서 Redis 기본 포트(6379)만 열고 `+10000` 클러스터 버스 포트(16379)를 막아둠",
        reason: "클라이언트 접속 테스트(`redis-cli -p 6379`)만 통과하면 정상이라고 생각하기 쉽습니다.",
        fix: "노드 간 Gossip 통신과 Failover 투표는 모두 `client_port + 10000`(16379)으로 이루어집니다. 이 포트가 막히면 클러스터가 합쳐지지 않거나 Split 상태에 빠집니다.",
      },
      {
        trap: "리샤딩 중 `ASK` 응답을 받았을 때 `MOVED`처럼 클라이언트의 슬롯 테이블을 즉시 영구 업데이트함",
        reason: "둘 다 다른 노드로 가라는 리다이렉션 응답이라 동일하게 처리하려 합니다.",
        fix: "`ASK`는 마이그레이션 중 해당 키 1개만 넘어갔다는 임시 안내입니다. 슬롯 테이블을 바꿔버리면 아직 기존 노드에 남아 있는 같은 슬롯의 다른 키 요청이 전부 틀린 노드로 가게 됩니다.",
      },
    ],
    studyChecklist: [
      "`CRC16(key) % 16384` 기반 Hash Slot 샤딩의 장점과 16,384(2KB Gossip 비트맵) 설계 이유를 설명할 수 있다.",
      "`MOVED`(영구 캐시 갱신)와 `ASK`(`ASKING` 선행 1회성) 리다이렉션의 차이를 구분할 수 있다.",
      "Hash Tag(`{...}`)의 멀티 키 지원 원리와 Hot Slot 데이터 편향 위험을 설명할 수 있다.",
      "Sentinel vs Redis Cluster 도입 기준(메모리 한계, CPU 한계, 멀티키 연산 빈도)을 비교할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Redis Cluster Specification — Hash Slots, Gossip & Redirection",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/",
      },
      {
        label: "Redis Cluster Tutorial — Resharding & Failover",
        url: "https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/#redis-cluster-101",
      },
    ],
  },
];
