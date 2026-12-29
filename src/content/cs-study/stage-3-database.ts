import type { CsStudyArticle } from "./types";

export const stage3DatabaseStudy: CsStudyArticle = {
  slug: "stage-3-database",
  episodeNumber: "03 / 06",
  stageLabel: "Stage 3 · Database Internals",
  title: "데이터베이스 내부 원리: B+Tree, MVCC, 분산 샤딩까지",
  subtitle:
    "디스크 페이지와 버퍼 풀, B+Tree vs LSM-Tree, MVCC와 Gap Lock 데드락, 그리고 Read Replica 지연과 Consistent Hashing 샤딩까지 데이터 계층의 심장을 해부한다.",
  readingMinutes: 17,
  hook: "애플리케이션 서버는 10대, 100대로 쉽게 늘릴 수 있지만 데이터베이스는 상태를 쥐고 있기 때문에 가장 먼저 병목이 터집니다. 인덱스 하나를 왜 그렇게 타는지, 같은 쿼리인데 왜 어떤 날은 데드락이 나고 어떤 날은 복제 지연이 생기는지 스토리지 엔진 내부부터 짚어봅니다.",
  learningGoals: [
    "B+Tree(읽기 최적화)와 LSM-Tree(쓰기 최적화)의 디스크 I/O 특성 차이를 설명할 수 있다.",
    "MVCC 스냅샷 읽기와 Gap Lock / Next-Key Lock이 어떻게 Phantom Read와 데드락을 만들어내는지 설명할 수 있다.",
    "Replication Lag 대응 전략과 Consistent Hashing 기반 샤딩·Quorum(W+R>N)의 트레이드오프를 설계할 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/cs-slides/stage-3/slide-01.jpg",
    alt: "B+Tree 인덱스, MVCC 트랜잭션, 복제와 Consistent Hashing 샤딩을 아우르는 데이터베이스 내부 구조",
    caption:
      "SLIDE 01 · Storage Engine(Page/B+Tree/LSM) → Transaction(MVCC/Lock) → Scale-out(Replication/Sharding)",
  },
  chapters: [
    {
      id: "ch1-storage-index",
      number: "01",
      title: "스토리지 엔진과 인덱스 — B+Tree vs LSM-Tree",
      lead: "DB 성능의 본질은 느린 디스크 랜덤 I/O를 메모리의 버퍼 풀과 인덱스 자료구조로 얼마나 줄이느냐입니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 2,
          imagePath: "/images/cs-slides/stage-3/slide-02.jpg",
          title: "디스크 페이지(16KB), 버퍼 풀, 그리고 WAL(Write-Ahead Log)",
          caption:
            "DB는 데이터를 16KB 페이지 단위로 버퍼 풀(RAM)에 올려 읽고 수정하며, 데이터 페이지보다 먼저 순차 쓰기 로그(WAL/Redo Log)에 기록해 내구성을 보장합니다.",
          keyInsight:
            "커밋할 때마다 데이터 페이지를 랜덤 위치에 덮어쓰지 않고 WAL에 순차 기록(Append)하기 때문에 RDBMS가 빠른 쓰기를 낼 수 있습니다.",
          detailSlug: "slide-02-disk-page-buffer-pool-wal",
        },
        {
          type: "slide",
          slideNumber: 3,
          imagePath: "/images/cs-slides/stage-3/slide-03.jpg",
          title: "인덱스 자료구조 대결: B+Tree vs LSM-Tree",
          caption:
            "MySQL InnoDB의 B+Tree는 리프 노드들이 연결 리스트로 이어져 범위 스캔이 빠르고, Cassandra/RocksDB의 LSM-Tree는 메모리(MemTable)와 순차 SSTable 기록으로 대량 쓰기에 압도적입니다.",
          keyInsight:
            "읽기·범위 검색 중심이면 B+Tree, 초당 수십만 건의 시계열·로그 쓰기 중심이면 LSM-Tree를 고릅니다.",
          detailSlug: "slide-03-btree-vs-lsm-tree",
        },
        {
          type: "slide",
          slideNumber: 4,
          imagePath: "/images/cs-slides/stage-3/slide-04.jpg",
          title: "클러스터드 인덱스 vs 세컨더리 인덱스 (Covering Index)",
          caption:
            "세컨더리 인덱스만 타면 PK를 얻은 뒤 클러스터드 인덱스를 한 번 더 뒤지는 랜덤 I/O가 발생하지만, 필요한 컬럼이 인덱스에 다 있으면(Covering Index) 테이블 접근 자체를 건너뜁니다.",
          keyInsight:
            "슬로우 쿼리 튜닝에서 가장 극적인 효과를 내는 기법 중 하나가 불필요한 테이블 랜덤 조회를 없애는 커버링 인덱스입니다.",
          detailSlug: "slide-04-clustered-vs-secondary-covering-index",
        },
        {
          type: "slide",
          slideNumber: 5,
          imagePath: "/images/cs-slides/stage-3/slide-05.jpg",
          title: "실행 계획(EXPLAIN)과 쿼리 병목 패턴",
          caption:
            "인덱스 컬럼 가공, 암묵적 형변환, 선두 컬럼 누락, 그리고 N+1 쿼리 폭발은 모두 인덱스 효율을 무력화해 Full Table Scan이나 커넥션 풀 고갈을 부릅니다.",
          keyInsight:
            "`WHERE DATE(created_at) = ...` 처럼 인덱스 컬럼에 함수를 씌우면 B+Tree 정렬을 쓸 수 없어 풀 스캔으로 추락합니다.",
          detailSlug: "slide-05-explain-query-bottleneck",
        },
        {
          type: "lab",
          kind: "db-internals",
        },
      ],
      thinkFirst: {
        question:
          "카디널리티(중복도 낮음)가 높은 `user_id`와 카디널리티가 낮은 `status`(3종류)로 복합 인덱스 `(status, user_id)`를 만든 것과 `(user_id, status)`를 만든 것은 어떤 차이가 날까요?",
        hint: "B+Tree는 첫 번째 컬럼 기준으로 먼저 정렬된 뒤, 같은 값 안에서 두 번째 컬럼으로 정렬됩니다.",
        answer:
          "단건 조회 `WHERE user_id = 100 AND status = 'ACTIVE'`는 둘 다 타지만, `WHERE user_id = 100`만 조회할 때 `(status, user_id)` 인덱스는 선두 컬럼 `status` 조건이 없어 인덱스를 타지 못합니다. 보통 **선택도(카디널리티)가 높고 단독 조회 빈도가 높은 컬럼을 앞쪽**에 배치하되, `status = 'PENDING'` 같은 등치 조건 + 범위 조건 조합 여부에 따라 순서를 결정합니다.",
        backendTakeaway:
          "복합 인덱스는 반드시 실제 `WHERE` / `ORDER BY` 패턴과 선두 컬럼 사용 빈도를 보고 순서를 정해야 합니다.",
      },
    },
    {
      id: "ch2-mvcc-locks",
      number: "02",
      title: "트랜잭션, 격리 수준, 그리고 MVCC와 락 메커니즘",
      lead: "읽기와 쓰기가 서로를 막지 않으면서도 일관된 데이터를 보여주기 위해 DB는 Undo Log 스냅샷과 락을 정교하게 섞습니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 6,
          imagePath: "/images/cs-slides/stage-3/slide-06.jpg",
          title: "트랜잭션 ACID와 Undo/Redo Log 복구",
          caption:
            "Redo Log는 커밋된 변경을 재실행해 Durability(지속성)를, Undo Log는 이전 버전을 보관해 Rollback(원자성)과 MVCC 스냅샷을 책임집니다.",
          keyInsight:
            "Undo Log는 단순 롤백용이 아니라, 다른 트랜잭션이 과거 시점의 일관된 값을 읽도록 돕는 MVCC의 핵심 재료입니다.",
          detailSlug: "slide-06-acid-undo-redo-log",
        },
        {
          type: "slide",
          slideNumber: 7,
          imagePath: "/images/cs-slides/stage-3/slide-07.jpg",
          title: "격리 수준 4단계와 이상 현상(Dirty / Non-Repeatable / Phantom)",
          caption:
            "Read Uncommitted → Read Committed → Repeatable Read → Serializable로 갈수록 일관성은 높아지지만 동시 처리량과 락 경합 비용이 커집니다.",
          keyInsight:
            "MySQL InnoDB의 기본값은 Repeatable Read이며, MVCC 덕분에 일반 SELECT는 락 없이도 일관된 스냅샷을 읽습니다.",
          detailSlug: "slide-07-isolation-levels-anomalies",
        },
        {
          type: "slide",
          slideNumber: 8,
          imagePath: "/images/cs-slides/stage-3/slide-08.jpg",
          title: "MVCC와 InnoDB Gap Lock / Next-Key Lock",
          caption:
            "Repeatable Read에서 `SELECT ... FOR UPDATE` 같은 잠금 읽기를 하면, 존재하는 레코드뿐 아니라 레코드 사이 빈 공간(Gap)까지 잠가 Phantom Read를 막습니다.",
          keyInsight:
            "인덱스 없는 조건으로 `FOR UPDATE`를 날리면 테이블 전체 레코드와 모든 Gap이 잠겨 서비스 전체가 멈출 수 있습니다.",
          detailSlug: "slide-08-mvcc-gap-next-key-lock",
        },
        {
          type: "slide",
          slideNumber: 9,
          imagePath: "/images/cs-slides/stage-3/slide-09.jpg",
          title: "데드락 디버깅과 낙관적 락 vs 비관적 락",
          caption:
            "두 트랜잭션이 Gap Lock을 잡은 상태에서 Insert Intention Lock을 서로 기다리다 데드락이 터지는 사례가 매우 흔합니다.",
          keyInsight:
            "트랜잭션 범위는 최소로 줄이고, 외부 API 호출은 절대 DB 트랜잭션 안에서 실행하지 마세요.",
          detailSlug: "slide-09-deadlock-optimistic-vs-pessimistic",
        },
        {
          type: "code",
          title: "DB 트랜잭션 안에서 외부 API를 빼야 하는 이유",
          language: "sql",
          code: `-- 위험한 패턴: 트랜잭션 시작 -> 재고 Row 락 -> 외부 PG 결제 API(2초) -> 커밋
-- PG API가 지연되는 2초 동안 해당 재고 Row 락과 DB 커넥션이 묶여 연쇄 타임아웃 발생!

-- 권장 패턴:
-- 1) 짧은 로컬 트랜잭션으로 주문 상태 PENDING 기록 + 커넥션 반납
-- 2) 트랜잭션 밖에서 PG 결제 API 호출
-- 3) 결과에 따라 낙관적 락(version) 또는 조건부 UPDATE로 상태 확정
UPDATE orders
   SET status = 'PAID', version = version + 1
 WHERE id = 1042 AND status = 'PENDING' AND version = 1;`,
          explanation:
            "DB 커넥션은 수십 개뿐인 귀한 자원입니다. 네트워크 I/O(외부 API)를 트랜잭션 밖으로 빼는 것만으로도 커넥션 고갈 장애의 절반을 막을 수 있습니다.",
        },
      ],
      thinkFirst: {
        question:
          "재고 차감 로직에서 `SELECT ... FOR UPDATE`(비관적 락) 대신 `@Version` 기반 낙관적 락을 썼을 때, 인기 상품 타임 세일 순간 DB CPU와 에러율이 급증했다면 왜일까요?",
        hint: "Stage 1에서 본 CAS의 고경합 상황과 정확히 같은 메커니즘입니다.",
        answer:
          "낙관적 락은 충돌이 날 때 재시도하거나 실패를 반환합니다. 수천 명이 동시에 상품 1개에 몰리면 1명만 커밋에 성공하고 나머지 수천 명은 전부 `UPDATE ... WHERE version = N`에서 0건을 반환하며 실패·재시도 폭풍을 일으킵니다. 이런 고경합 핫스팟은 비관적 락으로 줄을 세우거나 Redis/대기열 큐로 직렬화하는 편이 낫습니다.",
        backendTakeaway:
          "낙관적 락은 충돌이 드문 일반 수정 작업에, 비관적 락이나 Redis 큐는 충돌이 잦은 선착순·재고 차감에 적합합니다.",
      },
    },
    {
      id: "ch3-scale-out-sharding",
      number: "03",
      title: "복제(Replication)와 샤딩(Sharding) — Scale-out의 기술",
      lead: "단일 DB 서버의 CPU와 디스크 용량이 한계에 닿으면, 읽기는 복제본으로 흩뿌리고 쓰기는 샤드로 쪼개야 합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 10,
          imagePath: "/images/cs-slides/stage-3/slide-10.jpg",
          title: "읽기 확장: Master-Replica 구조와 Replication Lag",
          caption:
            "모든 쓰기는 Master로 보내고 읽기는 여러 Replica로 분산합니다. 단, 비동기 복제 시 Replica 반영 지연(Lag)으로 방금 쓴 데이터가 안 보일 수 있습니다.",
          keyInsight:
            "쓰기 비율이 80%를 넘는 서비스에서는 Read Replica를 아무리 늘려도 Master의 쓰기 병목이 풀리지 않습니다.",
          detailSlug: "slide-10-master-replica-replication-lag",
        },
        {
          type: "slide",
          slideNumber: 11,
          imagePath: "/images/cs-slides/stage-3/slide-11.jpg",
          title: "쓰기 한계 돌파: 파티셔닝과 수평 샤딩(Sharding)",
          caption:
            "테이블을 여러 물리 DB 노드로 쪼개면 쓰기 부하가 분산되지만, 샤드 키 선정이 잘못되면 특정 노드로 트래픽이 몰리는 Hot Shard가 터집니다.",
          keyInsight:
            "샤딩은 최후의 수단입니다. 캐시, 쿼리 튜닝, 비동기 큐, 아카이빙으로 수직 확장을 끝까지 쓴 뒤에 도입하세요.",
          detailSlug: "slide-11-partitioning-and-sharding",
        },
        {
          type: "slide",
          slideNumber: 12,
          imagePath: "/images/cs-slides/stage-3/slide-12.jpg",
          title: "Consistent Hashing과 가상 노드(Virtual Nodes)",
          caption:
            "단순 `hash(key) % N` 방식은 노드 수 N이 바뀔 때 거의 모든 데이터가 이동하지만, Hash Ring과 가상 노드를 쓰면 1/N 수준만 재배치됩니다.",
          keyInsight:
            "가상 노드는 노드 추가/제거 시 데이터 이동을 최소화할 뿐 아니라 노드 간 데이터 편차(Skew)도 고르게 펴줍니다.",
          detailSlug: "slide-12-consistent-hashing-virtual-nodes",
        },
      ],
      thinkFirst: {
        question:
          "SNS 서비스에서 샤드 키를 `country_code`(국가 코드)로 잡았더니 한국·미국 샤드만 CPU 100%로 뻗고 나머지 샤드는 5%만 씁니다. 더 나은 샤드 키 선택 기준은 무엇일까요?",
        hint: "트래픽 분산(고카디널리티)과 주요 조회 패턴(Scatter-Gather 회피) 두 가지를 동시에 만족해야 합니다.",
        answer:
          "분포가 고르고 카디널리티가 높은 `user_id`를 샤드 키로 잡아야 트래픽이 고르게 퍼집니다. 또한 `user_id` 기준으로 한 사용자의 게시글·프로필을 같은 샤드에 모으면 여러 샤드를 동시에 뒤져 합치는(Scatter-Gather) 비용을 피할 수 있습니다.",
        backendTakeaway:
          "샤드 키는 ① 고른 분포(Hotspot 방지) ② 주 조회 쿼리의 단일 샤드 완결성 두 가지로 결정합니다.",
      },
    },
    {
      id: "ch4-cap-quorum-bridge",
      number: "04",
      title: "분산 데이터의 일관성(CAP · Quorum)과 다음 단계로의 도약",
      lead: "데이터가 여러 노드에 복제·분산되는 순간, 네트워크 단절 앞에서 정합성과 가용성 중 무엇을 지킬지 선택해야 합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 13,
          imagePath: "/images/cs-slides/stage-3/slide-13.jpg",
          title: "CAP 정리, PACELC, 그리고 Quorum (W + R > N)",
          caption:
            "네트워크 분할(P)이 발생하면 일관성(C)과 가용성(A) 중 하나를 택해야 하며, 정족수(W + R > N)를 맞추면 쓰기 노드와 읽기 노드가 최소 1개 이상 겹쳐 최신 값을 보장합니다.",
          keyInsight:
            "평상시(Else)에도 지연 시간(Latency)과 일관성(Consistency) 사이의 트레이드오프를 설명하는 PACELC 관점이 실무에 더 가깝습니다.",
          detailSlug: "slide-13-cap-pacelc-quorum",
        },
        {
          type: "slide",
          slideNumber: 14,
          imagePath: "/images/cs-slides/stage-3/slide-14.jpg",
          title: "Stage 3 → Stage 4 연결: 단일 DB를 넘어 분산 캐시와 이벤트로",
          caption:
            "DB 내부를 최적화해도 디스크 영속성 자체의 한계는 남습니다. 이제 앞단에 다계층 캐시를 세우고 서비스 간 결합을 비동기 메시지로 풀어내는 Stage 4로 넘어갑니다.",
          keyInsight:
            "Stage 4에서는 Redis 캐싱, Outbox + CDC, Saga, Circuit Breaker, OpenTelemetry 관측성을 다룹니다.",
          detailSlug: "slide-14-stage3-to-stage4-bridge",
        },
      ],
      thinkFirst: {
        question:
          "복제본이 3개(`N = 3`)인 분산 저장소에서 쓰기 정족수 `W = 2`, 읽기 정족수 `R = 2`로 설정하면 왜 항상 최신 데이터를 읽을 수 있고, 노드 1대가 죽어도 버틸 수 있을까요?",
        hint: "비둘기집의 원리(3개 중 2개를 고르는 두 집합의 교집합)를 떠올려 보세요.",
        answer:
          "`W + R = 4 > 3`이므로 쓰기에 성공한 2개 노드 집합과 읽기에 참여하는 2개 노드 집합은 **최소 1개 노드가 반드시 겹칩니다.** 그 겹치는 노드가 최신 버전 데이터를 갖고 있으므로 버전 비교로 최신 값을 확정할 수 있고, 3대 중 1대가 죽어도 남은 2대로 읽기와 쓰기가 모두 계속됩니다.",
        backendTakeaway:
          "높은 읽기 성능이 필요하면 `W=3, R=1`, 높은 쓰기 가용성이 필요하면 `W=1, R=3`, 균형은 `W=2, R=2`처럼 서비스 성격에 맞게 정족수를 조절합니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "s3-1",
      prompt: "B+Tree가 범위 검색에 강하고, LSM-Tree가 대량 순차 쓰기에 강한 이유를 구조적으로 설명할 수 있는가?",
      checkHint: "B+Tree는 정렬된 리프 연결 리스트 / LSM-Tree는 MemTable + 순차 SSTable Append 후 백그라운드 Compaction",
    },
    {
      id: "s3-2",
      prompt: "커버링 인덱스(Covering Index)가 왜 랜덤 I/O를 극적으로 줄이는지 설명할 수 있는가?",
      checkHint: "세컨더리 인덱스만으로 필요한 컬럼을 다 채워 클러스터드 인덱스(테이블 본문) 재조회를 생략",
    },
    {
      id: "s3-3",
      prompt: "DB 트랜잭션 안에서 외부 HTTP API를 호출하면 왜 커넥션 풀 고갈로 이어지는지 설명할 수 있는가?",
      checkHint: "외부 지연 시간 동안 락과 한정된 DB 커넥션을 쥔 채 반환하지 못하기 때문",
    },
    {
      id: "s3-4",
      prompt: "Consistent Hashing에서 가상 노드(Virtual Nodes)를 여러 개 두는 이유 2가지를 댈 수 있는가?",
      checkHint: "노드 증감 시 데이터 재배치 최소화(1/N) + 소수 노드의 데이터 편중(Skew) 완화",
    },
    {
      id: "s3-5",
      prompt: "Quorum 공식 W + R > N의 의미와, N=3일 때 W=2, R=2가 갖는 장점을 설명할 수 있는가?",
      checkHint: "읽기/쓰기 노드 집합이 최소 1개 겹쳐 최신 값 보장 + 1대 장애 허용",
    },
  ],
};
