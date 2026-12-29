import type { CsSlideDeepDive } from "../types";

export const STAGE_3_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  // ============================================================================
  // SLIDE 02 · 디스크 페이지(16KB), 버퍼 풀, 그리고 WAL(Write-Ahead Log)
  // ============================================================================
  {
    slug: "slide-02-disk-page-buffer-pool-wal",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 2,
    imagePath: "/images/cs-slides/stage-3/slide-02.jpg",
    title: "디스크 페이지(16KB), 버퍼 풀, 그리고 WAL(Write-Ahead Log)",
    subtitle:
      "DB는 왜 row 하나가 아니라 16KB 페이지 통째로 읽을까? InnoDB Buffer Pool의 LRU 변형, Dirty Page 플러시, 그리고 WAL 순차 쓰기까지 스토리지 I/O의 기본 단위를 해부한다.",
    readingMinutes: 9,
    coreQuestion:
      "랜덤 디스크 I/O는 메모리 접근보다 수만 배 느린데, 관계형 DB는 어떻게 커밋 때마다 데이터를 잃지 않으면서도 초당 수만 건의 트랜잭션을 처리할 수 있을까?",
    conceptCards: [
      {
        label: "UNIT 01 · PAGE",
        title: "디스크 페이지 (16KB / 8KB 블록)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "InnoDB는 16KB, PostgreSQL은 8KB 고정 크기 페이지 단위로 디스크에서 데이터를 읽고 씁니다.",
        backendImpact:
          "행(Row) 1개(수백 바이트)만 조회해도 인접 행이 담긴 16KB 페이지 전체가 올라오므로, 공간 지역성(Spatial Locality) 덕분에 연속 조회가 빨라집니다.",
      },
      {
        label: "MEMORY 02 · BUFFER POOL",
        title: "Buffer Pool (인메모리 페이지 캐시)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "모든 커넥션이 공유하는 대형 RAM 영역으로, 디스크에서 읽은 클린 페이지와 수정된 Dirty Page를 보관합니다.",
        backendImpact:
          "전용 DB 서버에서는 보통 전체 RAM의 70~80%를 Buffer Pool에 할당하며, Hit Ratio가 99% 아래로 떨어지면 디스크 I/O 급증으로 쿼리 지연이 튑니다.",
      },
      {
        label: "LOG 03 · WAL / REDO",
        title: "WAL (Write-Ahead Log)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "데이터 파일의 랜덤 위치를 곧바로 수정하지 않고, 변경 내역(델타)을 순차 Append-Only 로그에 먼저 기록합니다.",
        backendImpact:
          "랜덤 쓰기를 순차 쓰기(Sequential I/O)로 전환해 커밋 지연을 밀리초 단위로 낮추면서, 정전·크래시 시에도 커밋된 데이터를 100% 복구합니다.",
      },
      {
        label: "KERNEL 04 · CHECKPOINT & FSYNC",
        title: "Checkpoint & O_DIRECT / fsync()",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "메모리의 Dirty Page를 백그라운드에서 디스크로 내리는 Checkpoint와 OS 페이지 캐시 우회(`O_DIRECT`) 제어입니다.",
        backendImpact:
          "OS 페이지 캐시와 DB Buffer Pool의 이중 캐싱(Double Buffering)을 막기 위해 InnoDB는 주로 `O_DIRECT`를 쓰며, `fsync()` 주기가 내구성과 TPS를 가릅니다.",
      },
    ],
    comparisonTable: {
      title: "데이터 페이지 직접 덮어쓰기 vs WAL + 지연 플러시(Checkpoint)",
      headers: ["비교 기준", "즉시 데이터 페이지 덮어쓰기", "WAL 선기록 + 백그라운드 Checkpoint"],
      rows: [
        ["디스크 I/O 패턴", "무작위 위치 탐색 (Random Write)", "로그 끝단 추가 (Sequential Append)"],
        ["커밋 1회당 쓰기량", "수정된 16KB 페이지 전체 기록", "수십~수백 바이트 로그 레코드만 `fsync()`"],
        ["크래시 복구 안전성", "쓰기 도중 전원 차단 시 Torn Page(페이지 깨짐) 위험", "Doublewrite Buffer + WAL Replay로 완벽 복구"],
        ["백그라운드 부하", "요청 스레드가 직접 I/O 대기", "Page Cleaner 스레드가 유휴 시간에 모아서 플러시"],
      ],
    },
    kernelDeepDive: {
      title: "스토리지 엔진과 OS 커널의 경계에서 벌어지는 일",
      lead: "DB 엔진은 단순히 파일을 열고 쓰는 수준을 넘어 OS 페이지 캐시, 디스크 컨트롤러 캐시, 스캔 오염까지 통제해야 안정적인 지연을 유지할 수 있습니다.",
      points: [
        {
          title: "1. Midpoint Insertion 전략: 풀 스캔으로부터 Buffer Pool 보호하기",
          detail:
            "단순 LRU를 쓰면 배치 작업이 큰 테이블을 Full Scan할 때 자주 쓰이던 핫 페이지가 전부 밀려납니다(Cache Pollution). InnoDB는 LRU 리스트를 New(5/8)와 Old(3/8) 구간으로 나누고, 새로 읽은 페이지는 중간(Old 헤드)에 끼워 넣은 뒤 일정 시간(`innodb_old_blocks_time`, 기본 1000ms) 이후에도 다시 참조될 때만 New 구간으로 승격시킵니다.",
        },
        {
          title: "2. Doublewrite Buffer와 16KB Torn Page 방어",
          detail:
            "OS 파일시스템 블록(4KB)과 InnoDB 페이지(16KB) 크기가 달라, 16KB Dirty Page를 쓰다가 8KB 지점에서 정전이 나면 앞 절반은 새 데이터, 뒤 절반은 옛 데이터인 Torn Page가 됩니다. 이를 막기 위해 InnoDB는 본 데이터 파일에 쓰기 전 순차 영역인 Doublewrite Buffer에 16KB를 통째로 먼저 써둡니다.",
        },
        {
          title: "3. `innodb_flush_log_at_trx_commit`과 `fsync()`의 트레이드오프",
          detail:
            "기본값 `1`은 매 커밋마다 Redo Log 버퍼를 디스크까지 `fsync()`해 ACID 내구성을 완벽히 지킵니다. `2`는 OS 페이지 캐시까지만 밀어 넣어 OS가 살아있는 한 DB 프로세스 크래시는 버티고, `0`은 1초마다 플러시해 최대 1초 유실 위험을 감수하는 대신 쓰기 TPS를 끌어올립니다.",
        },
      ],
    },
    codeExample: {
      title: "MySQL InnoDB Buffer Pool · WAL · I/O 핵심 튜닝 설정",
      language: "yaml",
      code: `# /etc/mysql/mysql.conf.d/mysqld.cnf (전용 DB 서버 64GB RAM 기준 예시)
mysqld:
  # 1. 물리 메모리의 약 70~75%를 Buffer Pool로 할당
  innodb_buffer_pool_size: 48G
  innodb_buffer_pool_instances: 8

  # 2. 커밋 시마다 Redo Log fsync (금융/주문 데이터는 반드시 1 유지)
  innodb_flush_log_at_trx_commit: 1
  innodb_log_file_size: 2G

  # 3. OS 페이지 캐시 이중 캐싱 제거 (Linux 환경)
  innodb_flush_method: O_DIRECT

  # 4. Full Scan 시 핫 페이지 보호 (1초 이상 재사용 시에만 Young 리스트 승격)
  innodb_old_blocks_time: 1000`,
      explanation:
        "메모리 할당과 `innodb_flush_method=O_DIRECT`는 OS와의 불필요한 캐시 중복을 없애고, `innodb_flush_log_at_trx_commit=1`은 데이터 무결성의 최후 보루 역할을 합니다.",
    },
    realWorldSystems: {
      title: "주요 데이터베이스의 페이지·WAL 구현 비교",
      headers: ["데이터베이스", "페이지 / 블록 크기", "WAL 및 플러시 특징"],
      rows: [
        [
          "MySQL (InnoDB)",
          "16KB (`innodb_page_size`)",
          "Redo Log(고정 크기 순환 버퍼) + Doublewrite Buffer + `O_DIRECT` 기본 권장",
        ],
        [
          "PostgreSQL",
          "8KB (컴파일 타임 기본값)",
          "`pg_wal` 세그먼트(16MB 단위) + `full_page_writes`로 Torn Page 방어 + OS Page Cache 적극 활용",
        ],
        [
          "SQLite",
          "4KB (기본값)",
          "Rollback Journal 또는 WAL 모드(`PRAGMA journal_mode=WAL`)로 읽기/쓰기 동시성 개선",
        ],
        [
          "RocksDB (LSM)",
          "4KB~16KB SSTable 블록",
          "MemTable 변경 전 WAL 순차 기록 후, Flush 시 불변 SSTable 파일 생성 (덮어쓰기 없음)",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "전용 MySQL 서버(64GB RAM)에서 `innodb_flush_method`를 기본값 대신 `O_DIRECT`로 설정하는 이유와, 반대로 PostgreSQL은 왜 OS Page Cache를 함께 신뢰하는 설계를 택했을까요?",
        hint: "InnoDB의 Buffer Pool과 OS 페이지 캐시 사이에 같은 16KB 데이터가 두 번 올라가는 현상을 떠올려 보세요.",
        answer:
          "InnoDB는 자체 Buffer Pool이 페이지 캐싱과 LRU 관리를 완벽히 수행하므로, OS Page Cache에도 같은 데이터가 올라가면 **이중 캐싱(Double Buffering)** 으로 메모리가 낭비되고 LRU 관리 비용이 중복됩니다. 반면 PostgreSQL은 `shared_buffers`를 전체 RAM의 25% 수준으로 작게 두고 나머지 읽기 캐싱을 OS Page Cache에 위임하는 철학을 따릅니다.",
        backendTakeaway:
          "DB 메모리 사이징은 엔진 철학에 맞춰야 합니다. MySQL은 Buffer Pool에 70%+, PostgreSQL은 `shared_buffers` 25% + `effective_cache_size` 75% 기준으로 설계합니다.",
      },
      {
        question:
          "대량 데이터 정산 배치가 테이블 1억 건을 Full Scan하자마자, 평상시 0.5ms이던 로그인 API의 인덱스 조회가 갑자기 느려졌습니다. Buffer Pool 내부에서 어떤 일이 벌어졌을까요?",
        hint: "새로 디스크에서 읽혀 올라온 페이지들이 Buffer Pool의 기존 페이지를 어떻게 밀어내는지 생각해 보세요.",
        answer:
          "배치 쿼리가 수백만 개의 차가운(Cold) 페이지를 Buffer Pool로 끌어올리면서 자주 쓰이던 로그인 인덱스 페이지들이 밀려나는 **Buffer Pool Pollution(캐시 오염)** 이 발생했을 가능성이 큽니다. 이로 인해 로그인 요청마다 디스크 I/O가 다시 발생합니다.",
        backendTakeaway:
          "대량 Full Scan 배치는 Read Replica나 별도 분석 DB로 격리하고, 운영 DB에서는 `innodb_old_blocks_time`과 `innodb_old_blocks_pct`를 확인해야 합니다.",
      },
      {
        question:
          "`innodb_flush_log_at_trx_commit = 2`로 바꾸자 쓰기 TPS가 3배 뛰었습니다. 이 설정으로 운영할 때 어떤 장애 시나리오에서는 데이터가 유실되고, 어떤 장애에서는 안전할까요?",
        hint: "데이터가 DB 프로세스 메모리, OS 커널 페이지 캐시, 물리 디스크 중 어디까지 내려갔는지 구분해 보세요.",
        answer:
          "설정 `2`는 커밋 시 OS Page Cache(`write()`)까지만 기록하고 `fsync()`는 1초 주기로 실행합니다. 따라서 **MySQL 프로세스(`mysqld`)만 크래시** 난 경우에는 OS가 캐시 데이터를 디스크에 내려주므로 안전하지만, **서버 전원 차단이나 OS 커널 패닉** 시에는 최대 1초치 커밋 데이터가 유실됩니다.",
        backendTakeaway:
          "결제·포인트 원장은 반드시 `1`을 쓰고, 유실이 허용되는 접속 로그나 통계 버퍼 테이블에만 `2` 또는 `0`을 검토합니다.",
      },
    ],
    backToChapterId: "ch1-storage-index",
  },

  // ============================================================================
  // SLIDE 03 · 인덱스 자료구조 대결: B+Tree vs LSM-Tree
  // ============================================================================
  {
    slug: "slide-03-btree-vs-lsm-tree",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 3,
    imagePath: "/images/cs-slides/stage-3/slide-03.jpg",
    title: "인덱스 자료구조 대결: B+Tree vs LSM-Tree",
    subtitle:
      "왜 MySQL InnoDB는 B+Tree를, Cassandra와 RocksDB는 LSM-Tree를 선택했을까? 트리 깊이(Height), 페이지 분할(Split), MemTable과 Compaction, 그리고 WA/RA/SA 증폭 현상을 비교한다.",
    readingMinutes: 10,
    coreQuestion:
      "모두 디스크 I/O를 줄이기 위한 자료구조인데, 왜 범용 OLTP RDBMS는 B+Tree를 고집하고 시계열·로그·분산 KV 저장소는 LSM-Tree로 갈라졌을까?",
    conceptCards: [
      {
        label: "READ OPT 01 · B+TREE",
        title: "B+Tree (Balanced Multi-way Tree)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Branch 노드는 라우팅 키만 담고 실제 데이터(또는 PK)는 모두 Leaf 노드에 모으며, Leaf끼리 이중 연결 리스트로 잇습니다.",
        backendImpact:
          "높은 팬아웃(수백~수천 분기) 덕분에 1억 건도 트리 높이 3~4로 도달하며, `BETWEEN`·`ORDER BY` 같은 범위 검색에 최강입니다.",
      },
      {
        label: "WRITE OPT 02 · LSM-TREE",
        title: "LSM-Tree (Log-Structured Merge-Tree)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "쓰기는 메모리 `MemTable`(SkipList/Red-Black)에 모았다가 가득 차면 불변 `SSTable` 파일로 순차 Flush합니다.",
        backendImpact:
          "디스크 랜덤 쓰기 대신 순차 쓰기만 발생하므로, 초당 수십만 건의 시계열·로그·IoT 적재에서 압도적인 쓰기 처리량을 냅니다.",
      },
      {
        label: "MERGE 03 · COMPACTION",
        title: "SSTable Compaction & Bloom Filter",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "여러 레벨에 흩어진 SSTable을 백그라운드에서 병합·삭제 정리하고, Bloom Filter로 없는 키 조회를 사전에 걸러냅니다.",
        backendImpact:
          "Compaction이 밀리면 읽기 시 여러 SSTable을 뒤져야 해 Tail Latency(p99)가 급등하는 Read Amplification이 발생합니다.",
      },
      {
        label: "TRAP 04 · RANDOM PK",
        title: "UUIDv4 랜덤 키와 Page Split",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "B+Tree에 무작위 키(UUIDv4)를 삽입하면 꽉 찬 중간 리프 페이지가 쪼개지는 Page Split과 단편화가 연쇄 발생합니다.",
        backendImpact:
          "Auto-Increment나 시간순 UUIDv7을 쓰면 리프 끝단에 순차 삽입되어 B+Tree 쓰기 성능과 공간 효율이 극적으로 개선됩니다.",
      },
    ],
    comparisonTable: {
      title: "B+Tree vs LSM-Tree 구조 및 증폭(Amplification) 비교",
      headers: ["비교 항목", "B+Tree (InnoDB, PostgreSQL)", "LSM-Tree (RocksDB, Cassandra)"],
      rows: [
        ["쓰기 방식", "기존 16KB 페이지 제자리 수정 (In-place Update)", "MemTable 기록 후 불변 SSTable 순차 추가 (Append-only)"],
        ["읽기 성능 (Point/Range)", "예측 가능 (항상 트리 높이 3~4회 탐색)", "여러 SSTable 계층 확인 필요 (Bloom Filter로 완화)"],
        ["Write Amplification (WA)", "높음 (행 하나 수정해도 16KB 페이지 + WAL 기록)", "비교적 낮음 (단, Compaction 전략에 따라 변동)"],
        ["Space Amplification (SA)", "중간 (Page Split으로 30~50% 내부 단편화 가능)", "낮음 (SSTable 압축 효율 우수, Tombstone 정리 후 회수)"],
        ["백그라운드 스파이크", "Dirty Page Checkpoint 시 간헐적 I/O", "대규모 Compaction 시 CPU/디스크 대역폭 경합 발생"],
        ["대표 워크로드", "결제·주문·유저 프로필 등 읽기/범위조회 혼합 OLTP", "메트릭·로그·채팅 메시지·시계열 대량 수집"],
      ],
    },
    kernelDeepDive: {
      title: "자료구조 차이가 만드는 디스크 레벨의 물리적 현상",
      lead: "스토리지 엔진 연구에서는 자료구조의 우열을 RUM 추측(Read / Update / Memory Overhead)과 세 가지 증폭(Read / Write / Space Amplification)으로 평가합니다.",
      points: [
        {
          title: "1. 왜 B-Tree가 아니라 B+Tree인가: Fan-out의 마법",
          detail:
            "B-Tree는 내부(Branch) 노드에도 실제 행 데이터를 저장하기 때문에 한 16KB 페이지에 들어가는 키 개수가 적습니다. 반면 B+Tree는 내부 노드에 8바이트 PK와 6바이트 페이지 포인터만 채우므로 한 페이지에 약 1,000개 이상의 자식을 달 수 있습니다. 높이 3만 되어도 `1000^3 = 10억` 개에 근접하는 키를 인덱싱하며, 루트와 상위 레벨은 Buffer Pool에 상주하므로 실제 디스크 I/O는 리프 1회로 끝납니다.",
        },
        {
          title: "2. LSM-Tree의 삭제(Tombstone)와 읽기 성능 저하 함정",
          detail:
            "SSTable은 불변(Immutable) 파일이라 `DELETE`를 날려도 기존 파일에서 지우지 못하고, '이 키는 삭제됨'을 뜻하는 **Tombstone** 레코드를 새로 씁니다. 만약 대기열 큐 패턴을 LSM 기반 DB(예: Cassandra)에 구현해 `INSERT`와 `DELETE`를 반복하면, 조회 시 수만 개의 Tombstone을 건너뛰느라 CPU 100%와 타임아웃 장애가 터집니다.",
        },
        {
          title: "3. Levelled vs Size-Tiered Compaction 선택",
          detail:
            "RocksDB의 Levelled Compaction은 각 레벨의 키 범위가 겹치지 않게 유지해 읽기 증폭(RA)과 공간 효율이 좋지만 Compaction 쓰기량(WA)이 큽니다. 반면 Size-Tiered Compaction은 크기가 비슷한 SSTable끼리만 합쳐 쓰기(WA)는 최소지만 일시적으로 디스크 여유 공간이 2배 가까이 필요합니다.",
        },
      ],
    },
    codeExample: {
      title: "B+Tree 친화적 PK 설계: 무작위 UUIDv4 대신 시간순 UUIDv7 생성 (Java)",
      language: "java",
      code: `import java.nio.ByteBuffer;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.UUID;

public final class UuidV7Generator {
    private static final SecureRandom RANDOM = new SecureRandom();

    // 앞 48비트에 Unix Epoch(ms)를 배치해 B+Tree 리프 끝단에 순차 삽입되도록 유도
    public static UUID next() {
        long timestampMs = Instant.now().toEpochMilli();
        byte[] randomBytes = new byte[10];
        RANDOM.nextBytes(randomBytes);

        ByteBuffer buf = ByteBuffer.allocate(16);
        // 48-bit timestamp + 4-bit version(7) + 12-bit rand_a
        long msb = (timestampMs << 16)
                 | (0x7000L) // version 7
                 | ((randomBytes[0] & 0x0F) << 8)
                 | (randomBytes[1] & 0xFF);

        // 2-bit variant(10) + 62-bit rand_b
        long lsb = (0x8000_0000_0000_0000L)
                 | (ByteBuffer.wrap(randomBytes, 2, 8).getLong() & 0x3FFF_FFFF_FFFF_FFFFL);

        buf.putLong(msb);
        buf.putLong(lsb);
        buf.flip();
        return new UUID(buf.getLong(), buf.getLong());
    }
}`,
      explanation:
        "분산 환경에서 전역 유일한 키가 필요하면서도 MySQL InnoDB B+Tree의 Page Split과 Buffer Pool 캐시 적중률 저하를 피하려면 UUIDv4 대신 시간 정렬이 보장되는 UUIDv7이나 ULID를 사용해야 합니다.",
    },
    realWorldSystems: {
      title: "실무 스토리지 엔진별 인덱스 채택 현황",
      headers: ["엔진 / 제품", "기반 자료구조", "적합한 백엔드 유스케이스"],
      rows: [
        [
          "MySQL InnoDB / PostgreSQL",
          "B+Tree",
          "복잡한 조건·정렬·조인·범위 검색이 섞인 핵심 비즈니스 도메인",
        ],
        [
          "RocksDB / Pebble (CockroachDB)",
          "LSM-Tree (Levelled)",
          "고성능 로컬 KV 스토리지, 분산 트랜잭션 엔진의 하부 스토리지",
        ],
        [
          "Apache Cassandra / ScyllaDB",
          "LSM-Tree",
          "초당 수십만 건 시계열·센서·활동 로그의 수평 확장 쓰기",
        ],
        [
          "MyRocks (MySQL + RocksDB)",
          "LSM-Tree 기반 MySQL 엔진",
          "Meta 등에서 InnoDB 대비 스토리지 압축률(약 2배)과 SSD 수명 연장을 위해 도입",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "MySQL InnoDB 테이블(5,000만 행)의 PK를 `BIGINT AUTO_INCREMENT`에서 `CHAR(36)` 랜덤 UUIDv4로 바꾸자 대량 INSERT 속도가 급격히 떨어지고 디스크 용량이 1.8배 불어났습니다. B+Tree 내부에서 어떤 현상이 일어났을까요?",
        hint: "새 PK 값이 리프 노드의 맨 끝이 아니라 한가운데 무작위 위치에 꽂힐 때를 상상해 보세요.",
        answer:
          "랜덤 UUIDv4는 리프 노드 중간 페이지에 무작위로 삽입됩니다. 해당 16KB 페이지가 이미 Buffer Pool에 없으면 디스크에서 읽어와야 하고(Random Read 증가), 페이지가 꽉 차 있으면 반으로 쪼개는 **Page Split**이 반복되어 페이지 채움률(Fill Factor)이 50~60% 수준으로 떨어집니다.",
        backendTakeaway:
          "외부 노출용 식별자가 필요하면 내부 PK는 `BIGINT`(또는 `BINARY(16)` UUIDv7)로 두고, 외부 API용 UUIDv4는 별도 `UNIQUE` 컬럼으로 분리하는 전략도 유효합니다.",
      },
      {
        question:
          "LSM-Tree 기반 DB에 존재하지 않는 키(`user:99999999`)를 매초 1만 번 조회하는 트래픽이 들어와도 디스크 I/O가 거의 늘지 않고 방어됩니다. 어떤 보조 자료구조 덕분일까요?",
        hint: "SSTable 파일마다 앞에 붙어 '절대 없음'을 O(1)에 판별하는 확률적 자료구조입니다.",
        answer:
          "**Bloom Filter** 덕분입니다. 각 SSTable과 연결된 메모리 상의 Bloom Filter가 '이 키는 해당 SSTable에 100% 존재하지 않는다'고 판별하면 디스크의 SSTable을 아예 읽지 않고 즉시 건너뜁니다(단, False Positive 확률만큼은 실제 확인이 필요합니다).",
        backendTakeaway:
          "캐시 관통(Cache Penetration) 방어에도 동일한 원리로 API 앞단이나 Redis에 Bloom Filter를 둘 수 있습니다.",
      },
      {
        question:
          "1억 건의 로그가 쌓인 LSM-Tree 테이블에서 '처리 완료된 행을 즉시 `DELETE`'하는 큐 워크로드를 돌렸더니 조회 쿼리가 타임아웃이 났습니다. 원인과 해결책은?",
        hint: "불변 SSTable에서 DELETE는 물리 삭제가 아니라 어떤 마커를 추가하는 작업인지 떠올려 보세요.",
        answer:
          "LSM-Tree의 `DELETE`는 **Tombstone** 레코드를 추가 쓰기합니다. `SELECT` 범위 스캔 시 Compaction으로 정리되기 전의 수많은 Tombstone을 일일이 읽어 필터링해야 하므로 심각한 지연이 발생합니다. 시계열·큐성 데이터는 `DELETE` 대신 시간 기반 TTL이나 파티션 Drop(또는 Kafka 같은 전용 메시지 브로커)으로 대체해야 합니다.",
        backendTakeaway:
          "스토리지 엔진의 특성에 맞지 않는 'DB 기반 작업 큐(특히 LSM 위에서 잦은 DELETE)'는 대표적인 안티패턴입니다.",
      },
    ],
    backToChapterId: "ch1-storage-index",
  },

  // ============================================================================
  // SLIDE 04 · 클러스터드 인덱스 vs 세컨더리 인덱스 (Covering Index)
  // ============================================================================
  {
    slug: "slide-04-clustered-vs-secondary-covering-index",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 4,
    imagePath: "/images/cs-slides/stage-3/slide-04.jpg",
    title: "클러스터드 인덱스 vs 세컨더리 인덱스 (Covering Index)",
    subtitle:
      "InnoDB의 모든 세컨더리 인덱스는 왜 PK를 품고 있을까? Look-up(북마크 룩업) 랜덤 I/O의 비용과 이를 0으로 지우는 커버링 인덱스, 그리고 오프셋 페이징의 함정을 다룬다.",
    readingMinutes: 9,
    coreQuestion:
      "인덱스를 탔는데도 `LIMIT 20` 조회가 몇 초씩 걸리는 이유는 무엇이며, 컬럼 하나를 인덱스에 더 넣었을 뿐인데 어떻게 쿼리가 100배 빨라질 수 있을까?",
    conceptCards: [
      {
        label: "PRIMARY 01 · CLUSTERED",
        title: "Clustered Index (클러스터드 인덱스)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "테이블의 실제 행 데이터 자체가 PK 정렬 순서대로 B+Tree 리프 노드에 저장되는 구조(InnoDB 기준)입니다.",
        backendImpact:
          "PK 범위 조회(`WHERE id BETWEEN ...`) 시 인접 행이 같은 물리 페이지에 모여 있어 순차 스캔처럼 매우 빠릅니다.",
      },
      {
        label: "SECONDARY 02 · NON-CLUSTERED",
        title: "Secondary Index (세컨더리 인덱스)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "인덱스 키 값과 함께 해당 행의 물리 주소(PostgreSQL `ctid`) 또는 PK 값(InnoDB)을 리프에 저장합니다.",
        backendImpact:
          "InnoDB에서는 세컨더리 인덱스 리프마다 PK가 붙으므로, PK 크기가 크면(예: 36바이트 문자열) 모든 보조 인덱스 크기까지 비대해집니다.",
      },
      {
        label: "COST 03 · BOOKMARK LOOKUP",
        title: "Double Lookup (테이블 랜덤 액세스)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "세컨더리 인덱스에서 찾은 PK로 다시 클러스터드 B+Tree를 처음부터 타고 내려가 본문 컬럼을 가져오는 비용입니다.",
        backendImpact:
          "조건에 맞는 행이 테이블 전체의 20%를 넘어가면 랜덤 I/O 비용이 너무 커져 옵티마이저가 인덱스를 포기하고 Full Scan을 택합니다.",
      },
      {
        label: "TUNING 04 · COVERING INDEX",
        title: "Covering Index (커버링 인덱스)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`SELECT`·`WHERE`·`ORDER BY`에 필요한 모든 컬럼이 인덱스 리프 노드에 이미 포함되어 본문 조회를 생략하는 기법입니다.",
        backendImpact:
          "`EXPLAIN`의 `Extra`에 `Using index`가 뜨며, 대용량 페이징(`OFFSET 100000`) 튜닝 시 핵심적인 지연 감소 수단이 됩니다.",
      },
    ],
    comparisonTable: {
      title: "InnoDB(Clustered) vs PostgreSQL(Heap + Index) 구조 비교",
      headers: ["비교 항목", "MySQL InnoDB (Index-Organized)", "PostgreSQL (Heap-Organized)"],
      rows: [
        ["본문 데이터 저장 위치", "PK B+Tree 리프 노드에 직접 저장", "정렬 없는 Heap 파일에 저장 후 `ctid`(페이지+오프셋)로 참조"],
        ["세컨더리 인덱스 리프 값", "행의 **PK 값** (PK 변경 시 보조 인덱스도 영향)", "행의 물리 위치 **`ctid`** (Heap 위치 바뀔 때 갱신 필요)"],
        ["PK 조회 속도", "B+Tree 1회 탐색으로 즉시 데이터 획득", "PK 인덱스 탐색 후 Heap 페이지 추가 1회 접근"],
        ["행 UPDATE 시 영향", "PK 그대로면 보조 인덱스 리프 수정 불필요 (컬럼 변경 제외)", "MVCC 새 버전 생성 시 `ctid`가 바뀌어 인덱스 갱신(HOT 제외)"],
        ["Covering Index 지원", "세컨더리 인덱스에 컬럼 포함 시 `Using index`", "커버링 인덱스 + `INCLUDE` 절 지원 (`Index Only Scan` + Visibility Map)"],
      ],
    },
    kernelDeepDive: {
      title: "세컨더리 인덱스 내부 비용과 옵티마이저의 손익분기점",
      lead: "인덱스를 걸었는데도 안 타거나 느린 현상은 대부분 옵티마이저가 '세컨더리 → 클러스터드 랜덤 룩업' 비용을 계산한 결과입니다.",
      points: [
        {
          title: "1. 왜 `OFFSET 1000000 LIMIT 20`이 느릴까? (Deferred Join / 커버링 인덱스)",
          detail:
            "일반 `SELECT * FROM orders WHERE status = 'PAID' ORDER BY id DESC LIMIT 20 OFFSET 1000000`은 1,000,020건의 PK를 세컨더리 인덱스에서 찾은 뒤 **앞의 100만 건까지도 전부 클러스터드 인덱스 랜덤 룩업**을 수행해 본문을 읽었다가 버립니다. 반면 서브쿼리에서 커버링 인덱스로 `id` 20개만 먼저 뽑고 `JOIN`하면 랜덤 룩업이 100만 번에서 20번으로 줄어듭니다.",
        },
        {
          title: "2. 인덱스 손익분기점(약 15~25%)과 손실 회피",
          detail:
            "세컨더리 인덱스 조회는 건당 1회의 랜덤 페이지 접근이 들 수 있지만, Full Table Scan은 16KB 페이지 내 수십~수백 건을 한 번의 순차 읽기로 쓸어 담습니다. 따라서 검색 결과가 전체 행의 약 20%를 넘으면(낮은 선택도) 옵티마이저가 의도적으로 인덱스를 무시하고 Full Scan으로 전환합니다.",
        },
        {
          title: "3. PostgreSQL의 Index Only Scan과 Visibility Map",
          detail:
            "PostgreSQL은 MVCC 가시성(이 트랜잭션이 해당 행을 볼 수 있는지) 정보가 인덱스가 아닌 Heap 튜플 헤더에만 들어 있습니다. 그래서 모든 컬럼이 인덱스에 있어도 원래는 Heap을 확인해야 하는데, 모든 트랜잭션에 가시적임이 보장된 페이지를 표시하는 **Visibility Map** 비트맵이 `1`일 때만 Heap 접근을 생략하는 `Index Only Scan`이 동작합니다.",
        },
      ],
    },
    codeExample: {
      title: "커버링 인덱스를 활용한 대용량 오프셋 페이징 최적화 (Deferred Join)",
      language: "sql",
      code: `-- 전제 인덱스: CREATE INDEX idx_orders_status_created ON orders (status, created_at DESC);
-- (InnoDB 세컨더리 인덱스 리프에는 (status, created_at, id[PK])가 자동 포함됨)

-- [Before] 100만 건 모두 클러스터드 인덱스 랜덤 룩업 발생 (수 초 소요)
SELECT id, user_id, total_amount, created_at
  FROM orders
 WHERE status = 'PAID'
 ORDER BY created_at DESC
 LIMIT 20 OFFSET 1000000;

-- [After 1] Deferred Join: 커버링 인덱스로 PK 20건만 먼저 확보 후 본문 조인
SELECT o.id, o.user_id, o.total_amount, o.created_at
  FROM orders o
  JOIN (
        SELECT id
          FROM orders
         WHERE status = 'PAID'
         ORDER BY created_at DESC
         LIMIT 20 OFFSET 1000000
       ) AS page ON o.id = page.id
 ORDER BY o.created_at DESC;

-- [After 2] 가장 이상적인 No-Offset (Cursor / Keyset) 페이징 (단, 임의 페이지 점프 불가)
SELECT id, user_id, total_amount, created_at
  FROM orders
 WHERE status = 'PAID'
   AND (created_at, id) < ('2026-12-01 12:00:00', 842100)
 ORDER BY created_at DESC, id DESC
 LIMIT 20;`,
      explanation:
        "Deferred Join은 기존 페이지 번호 UX를 유지하면서도 버려질 100만 건의 본문 랜덤 액세스를 제거합니다. 무한 스크롤 피드라면 Cursor(Keyset) 페이징을 써서 앞선 행을 세는 비용 자체를 0으로 만들 수 있습니다.",
    },
    realWorldSystems: {
      title: "실무 대규모 트래픽 서비스의 인덱스 & 페이징 전략",
      headers: ["서비스 / 패턴", "적용 기법", "기대 효과 및 주의사항"],
      rows: [
        [
          "커머스 주문 목록 (관리자 백오피스)",
          "Deferred Join + 복합 커버링 인덱스",
          "페이지 번호 이동 유지하면서 깊은 페이지 조회 10배 이상 단축",
        ],
        [
          "모바일 SNS / 커뮤니티 피드",
          "Keyset(Cursor) 페이징 `(created_at, id) < (...)`",
          "몇 번째 페이지를 보든 항상 O(log N) 일정 응답 속도 + 신규 글 삽입 시 중복 노출 방지",
        ],
        [
          "고빈도 조회 캐시 워밍 / 집계",
          "PostgreSQL `CREATE INDEX ... INCLUDE (col)`",
          "키 정렬에는 안 쓰지만 `SELECT`에 필요한 컬럼만 리프에 실어 Index Only Scan 유도",
        ],
        [
          "InnoDB 보조 인덱스 다이어트",
          "PK를 `BIGINT`(8B)로 유지",
          "보조 인덱스 5개 운영 시 PK가 36B 문자열이면 인덱스 메모리 점유율이 4배 이상 급증하는 것 방지",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "InnoDB 테이블에 `PRIMARY KEY (id)`가 있고 `CREATE INDEX idx_email ON users (email);`를 생성했습니다. `SELECT id FROM users WHERE email = 'a@b.com'`을 실행하면 테이블 본문(클러스터드 인덱스)을 읽을까요?",
        hint: "InnoDB의 세컨더리 인덱스 리프 노드에 어떤 값이 함께 저장되는지 떠올려 보세요.",
        answer:
          "읽지 않습니다. InnoDB의 모든 세컨더리 인덱스 리프 노드에는 **해당 행의 PK(`id`)가 자동으로 포함**되어 있습니다. 따라서 `email`과 `id`만 조회하는 쿼리는 세컨더리 인덱스만 읽고 끝나는 커버링 인덱스(`Using index`)로 동작합니다.",
        backendTakeaway:
          "조인 전 PK만 뽑거나 존재 여부(`SELECT 1` / `EXISTS`)를 확인할 때 InnoDB는 PK를 인덱스에 일부러 적지 않아도 이미 커버링 효과를 얻습니다.",
      },
      {
        question:
          "주문 테이블에서 `SELECT * FROM orders WHERE status = 'COMPLETED'`를 날렸는데, `status`에 인덱스가 있음에도 `EXPLAIN` type이 `ALL`(Full Table Scan)로 나왔습니다. 왜일까요?",
        hint: "전체 주문 중 `'COMPLETED'` 상태가 차지하는 비율이 몇 %일지 생각해 보세요.",
        answer:
          "과거 완료된 주문(`'COMPLETED'`)이 전체 테이블의 90% 이상을 차지하고 있기 때문입니다. 90%의 행을 세컨더리 인덱스 → PK 랜덤 룩업으로 하나씩 가져오는 것보다, 테이블 전체를 순차 스캔하는 편이 훨씬 저렴하다고 옵티마이저가 판단한 것입니다.",
        backendTakeaway:
          "카디널리티가 낮은 상태 컬럼은 전체 데이터 분포가 아니라 `'PENDING'`처럼 **소수(예: 1~2%)만 조회할 때** 인덱스가 빛을 발합니다(또는 PostgreSQL Partial Index `WHERE status = 'PENDING'` 활용).",
      },
      {
        question:
          "무한 스크롤 API를 `OFFSET` 대신 Cursor 페이징 `WHERE id < :lastId ORDER BY id DESC LIMIT 20`으로 바꿨는데, 정렬 기준이 `created_at DESC`이고 같은 초에 여러 글이 생성될 수 있다면 어떤 버그가 날까요?",
        hint: "`WHERE created_at < :lastCreatedAt`만 조건으로 걸었을 때 경계값 처리 누락 문제를 생각해 보세요.",
        answer:
          "같은 `created_at`을 가진 글이 여러 개일 때 `created_at < :lastCreatedAt`만 쓰면 동일 시각의 나머지 글들이 영영 누락되고, `<=`를 쓰면 이미 본 글이 중복 노출됩니다. 반드시 유니크한 `id`를 묶어 **튜플 비교 `(created_at, id) < (:lastTime, :lastId)`** 와 복합 인덱스 `(created_at DESC, id DESC)`를 사용해야 합니다.",
        backendTakeaway:
          "Cursor 페이징의 커서는 항상 결정론적(Deterministic) 순서가 보장되도록 Tie-breaker(PK)를 포함해야 합니다.",
      },
    ],
    backToChapterId: "ch1-storage-index",
  },

  // ============================================================================
  // SLIDE 05 · 실행 계획(EXPLAIN)과 쿼리 병목 패턴
  // ============================================================================
  {
    slug: "slide-05-explain-query-bottleneck",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 5,
    imagePath: "/images/cs-slides/stage-3/slide-05.jpg",
    title: "실행 계획(EXPLAIN)과 쿼리 병목 패턴",
    subtitle:
      "`EXPLAIN ANALYZE`를 읽는 법부터 인덱스 무력화 4대 패턴(컬럼 가공·암묵적 형변환·선두 컬럼 누락·`%LIKE`), 그리고 ORM N+1 문제와 커넥션 풀 고갈까지 실전 튜닝을 정리한다.",
    readingMinutes: 9,
    coreQuestion:
      "로컬 테스트에서는 5ms만에 돌던 쿼리가 왜 프로덕션 배포 1주일 뒤 DB CPU를 100%로 태우며 전체 장애를 유발할까?",
    conceptCards: [
      {
        label: "DIAGNOSIS 01 · EXPLAIN",
        title: "EXPLAIN & EXPLAIN ANALYZE",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "옵티마이저의 예측 계획(`EXPLAIN`)과 실제 실행 시간·루프 횟수·읽은 행 수(`EXPLAIN ANALYZE`)를 보여줍니다.",
        backendImpact:
          "`type: ALL`/`index`(풀 스캔), `Extra: Using filesort`/`Using temporary`가 보이면 데이터 증가 시 CPU 폭발 후보 1순위입니다.",
      },
      {
        label: "TRAP 02 · INDEX SUPPRESSION",
        title: "인덱스 컬럼 가공 & 암묵적 형변환",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`DATE(created_at) = ...`처럼 좌변 컬럼에 함수를 씌우거나 `VARCHAR` 컬럼에 숫자 리터럴(`WHERE phone = 0101234...`)을 비교하는 실수입니다.",
        backendImpact:
          "모든 행의 컬럼을 일일이 변환해야 비교할 수 있어 B+Tree 정렬을 전혀 쓰지 못하고 Full Table Scan으로 추락합니다.",
      },
      {
        label: "TRAP 03 · COMPOSITE RULE",
        title: "복합 인덱스 선두 컬럼 & 범위 조건 뒤 무력화",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "복합 인덱스 `(a, b, c)`에서 `a` 없이 `b`만 조회하거나, `a > 10 AND b = 5`처럼 앞선 범위 조건 뒤의 컬럼 `b`는 정렬 범위를 좁히지 못합니다.",
        backendImpact:
          "등치(`=`, `IN`) 조건 컬럼을 앞에 두고 범위(`>`, `<`, `BETWEEN`)나 `ORDER BY` 컬럼을 뒤에 두는 것이 정석입니다.",
      },
      {
        label: "ORM 04 · N+1 & POOL",
        title: "N+1 쿼리 폭발과 커넥션 풀 고갈",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "목록 100건을 가져온 뒤 연관 엔티티를 Lazy Loading으로 100번 추가 조회해 네트워크 왕복(RTT)과 커넥션 점유를 폭증시킵니다.",
        backendImpact:
          "HikariCP 풀(보통 10~30개)이 자잘한 쿼리 대기로 마비되면, 정상적인 단건 API까지 `Connection is not available`로 연쇄 실패합니다.",
      },
    ],
    comparisonTable: {
      title: "MySQL EXPLAIN `type` 접근 방식 등급표 (빠름 → 느림)",
      headers: ["type 등급", "의미", "실무 판정 기준"],
      rows: [
        ["system / const", "PK나 Unique 키로 최대 1건 즉시 조회", "최상 — 튜닝 불필요"],
        ["eq_ref", "조인 시 드라이빙 테이블 행당 PK/Unique 1건 매칭", "최상 — 가장 이상적인 조인"],
        ["ref", "Non-unique 인덱스 동등(`=`) 조회", "양호 — 카디널리티만 적정하면 안전"],
        ["range", "인덱스를 이용한 범위(`BETWEEN`, `>`, `IN`) 스캔", "양호 — 스캔 행(`rows`) 수가 좁다면 OK"],
        ["index", "인덱스 리프 전체를 처음부터 끝까지 스캔 (Full Index Scan)", "주의 — 테이블 풀 스캔보단 낫지만 대용량 시 느림"],
        ["ALL", "테이블 본문 전체 순차 스캔 (Full Table Scan)", "위험 — 소형 코드 테이블이 아니면 즉시 인덱스/쿼리 개선"],
      ],
    },
    kernelDeepDive: {
      title: "옵티마이저의 비용 계산과 실행 계획 왜곡 원인",
      lead: "옵티마이저는 실제 데이터를 모두 세어보는 대신 통계 정보(Histogram, Cardinality)를 기반으로 가장 싼 실행 계획을 추측합니다.",
      points: [
        {
          title: "1. SARGable (Search ARGument-able) 조건 작성 원칙",
          detail:
            "B+Tree 인덱스를 타려면 비교 대상 **컬럼 원본이 연산 없이 그대로** 있어야 합니다. `WHERE YEAR(created_at) = 2026` 대신 `WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'`로 쓰면 인덱스 범위 스캔이 가능합니다. 마찬가지로 문자열 컬럼 `user_code`(VARCHAR)에 숫자 `WHERE user_code = 1004`를 넘기면 MySQL은 컬럼 값을 `DOUBLE`로 형변환하므로 인덱스가 깨집니다.",
        },
        {
          title: "2. Index Condition Pushdown (ICP)과 filesort 제거",
          detail:
            "복합 인덱스 `(age, name)`에서 `WHERE age >= 20 AND name LIKE '%kim'`을 실행할 때, 예전엔 `age >= 20`인 모든 행을 테이블에서 꺼낸 뒤 `name`을 걸렀습니다. 최신 InnoDB는 스토리지 엔진 레벨에서 인덱스 내 `name`까지 먼저 필터링해(ICP, `Using index condition`) 불필요한 테이블 랜덤 액세스를 크게 줄입니다. 단, `ORDER BY`가 인덱스 순서와 다르면 여전히 `Using filesort`가 발생해 정렬 버퍼를 소모합니다.",
        },
        {
          title: "3. 통계 정보 노후화와 Parameter Sniffing / Plan Flip",
          detail:
            "데이터가 급변한 직후 `ANALYZE TABLE` 통계가 어긋나거나, 특정 바인드 파라미터(전체 행의 0.1% vs 80%)에 맞춰 캐시된 실행 계획이 재사용되면 어제까지 10ms이던 쿼리가 갑자기 Full Scan(`ALL`)으로 뒤집히는(Plan Flip) 장애가 발생할 수 있습니다.",
        },
      ],
    },
    codeExample: {
      title: "인덱스 무력화 안티패턴 vs SARGable 개선 쿼리 (SQL)",
      language: "sql",
      code: `-- 1) 날짜 컬럼 함수 가공 (BAD -> GOOD)
-- BAD: 모든 행에 DATE() 실행 -> Full Table Scan
SELECT * FROM payments WHERE DATE(paid_at) = '2026-12-25';
-- GOOD: 범위 조건으로 인덱스 Range Scan 유도
SELECT * FROM payments
 WHERE paid_at >= '2026-12-25 00:00:00'
   AND paid_at <  '2026-12-26 00:00:00';

-- 2) 암묵적 형변환 (phone 컬럼이 VARCHAR일 때)
-- BAD: 문자열 컬럼을 숫자로 변환해 비교 -> 인덱스 무력화
SELECT id FROM users WHERE phone = 01012345678;
-- GOOD: 컬럼 타입에 맞춰 문자열 리터럴 전달
SELECT id FROM users WHERE phone = '01012345678';

-- 3) 복합 인덱스 (status, created_at, amount) 설계 및 조회
-- 등치(=) 조건을 선두에, 범위/정렬 조건을 뒤에 배치
SELECT id, amount FROM orders
 WHERE status = 'PAID'
   AND created_at >= '2026-12-01'
 ORDER BY created_at DESC;`,
      explanation:
        "인덱스 튜닝의 80%는 '좌변을 가공하지 않는 것', '타입을 일치시키는 것', 그리고 '복합 인덱스의 등치-범위/정렬 순서 맞추기'에서 해결됩니다.",
    },
    realWorldSystems: {
      title: "실무 쿼리 병목 진단 도구와 방어 장치",
      headers: ["도구 / 레이어", "감지 대상", "운영 환경 적용 팁"],
      rows: [
        [
          "MySQL Slow Query Log + pt-query-digest",
          "실행 시간·Lock 대기·`Rows_examined` 과다 쿼리",
          "`long_query_time = 0.5`~`1.0`초로 두고 매일 집계해 `Rows_examined / Rows_sent` 비율이 높은 쿼리부터 제거",
        ],
        [
          "PostgreSQL `pg_stat_statements`",
          "누적 실행 시간·공유 버퍼 히트율·임시 파일 생성",
          "단건은 빠르지만 초당 수천 번 불려 전체 CPU를 갉아먹는 N+1 쿼리 색출에 최적",
        ],
        [
          "JPA `default_batch_fetch_size` / Fetch Join",
          "ORM 연관 관계 Lazy Loading N+1",
          "ToOne은 Fetch Join, ToMany 컬렉션 페이징에는 `batch_fetch_size = 100~500`으로 `IN` 절 묶음 조회",
        ],
        [
          "Query Timeout & Statement Interceptor",
          "무한 루프성 풀 스캔 쿼리",
          "API용 DB 커넥션에는 `MAX_EXECUTION_TIME` 또는 `statement_timeout` 3~5초 상한 걸어 연쇄 장애 차단",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "`EXPLAIN` 결과에서 `rows`가 50으로 작게 나왔는데도 실제 `EXPLAIN ANALYZE`를 돌려보니 `actual rows=500,000`이고 3초가 걸렸습니다. 왜 이런 차이가 나고 어떻게 해결할까요?",
        hint: "옵티마이저가 실행 전 참고하는 테이블 통계가 실제 데이터 분포와 일치하는지 확인해 보세요.",
        answer:
          "InnoDB/PostgreSQL의 테이블 통계 정보가 오래되었거나(대량 적재·삭제 직후) 특정 값에 데이터가 극단적으로 쏠린(Data Skew) 경우 옵티마이저가 행 수를 잘못 예측합니다. `ANALYZE TABLE`로 통계를 갱신하거나, 최신 MySQL/PostgreSQL의 히스토그램(Histogram) 통계 또는 쿼리 리팩토링이 필요합니다.",
        backendTakeaway:
          "실행 계획만(`EXPLAIN`) 보고 안심하지 말고, 스테이징/리플리카에서 실제 실행 측정(`EXPLAIN ANALYZE`)으로 예측치와 실측치 괴리를 반드시 검증하세요.",
      },
      {
        question:
          "인덱스 `(a, b, c)`가 걸린 테이블에서 `WHERE a = 1 AND b IN (2, 3) ORDER BY c`를 실행하면 `c`의 정렬에 인덱스를 탈 수 있을까요? 또 `WHERE a = 1 AND b > 2 ORDER BY c`는 어떨까요?",
        hint: "MySQL에서 `IN`은 내부적으로 여러 개의 동등(`=`) 조회처럼 동작하지만 `>`는 연속된 범위입니다.",
        answer:
          "`b > 2`는 여러 `b` 값에 걸쳐 `c`가 뒤섞이므로 `ORDER BY c`는 인덱스로 정렬할 수 없어 `Using filesort`가 발생합니다. `b IN (2, 3)` 역시 `b=2` 그룹의 `c`들과 `b=3` 그룹의 `c`들이 각각 따로 정렬되어 있어 합치려면 `Using filesort`가 필요합니다(MySQL 옵티마이저가 `b`가 1개인 경우 외에는 보통 정렬 인덱스를 못 씁니다).",
        backendTakeaway:
          "정렬(`ORDER BY`)까지 인덱스로 태워 `filesort`를 없애려면, 앞선 컬럼들이 모두 단일 값 동등(`=`) 조건이어야 합니다.",
      },
      {
        question:
          "Spring JPA에서 주문 목록 20건을 조회하는 API가 응답은 150ms로 나쁘지 않은데, 부하 테스트 시 동시 사용자 100명만 붙어도 `HikariPool - Connection is not available` 에러가 쏟아집니다. 무엇을 먼저 의심해야 할까요?",
        hint: "요청 1건이 DB에 날리는 SQL 횟수와 커넥션을 쥐고 있는 시간을 떠올려 보세요.",
        answer:
          "**N+1 쿼리**가 숨어 있을 가능성이 높습니다. 요청당 1+20+20 = 41번의 쿼리가 날아가면 네트워크 왕복 시간 동안 커넥션 풀(예: 10개)을 오래 붙잡고 있어 동시 요청이 조금만 몰려도 커넥션 대기가 폭증합니다. 쿼리 로깅/카운터로 요청당 SQL 횟수를 확인하고 Fetch Join이나 `batch_fetch_size`로 줄여야 합니다.",
        backendTakeaway:
          "API 개발 시 '요청 1건당 실행되는 SQL 개수 상한'을 테스트 코드에서 검증(예: `DataSourceProxy` 쿼리 카운트 단언)하면 N+1 회귀를 막을 수 있습니다.",
      },
    ],
    backToChapterId: "ch1-storage-index",
  },

  // ============================================================================
  // SLIDE 06 · 트랜잭션 ACID와 Undo/Redo Log 복구
  // ============================================================================
  {
    slug: "slide-06-acid-undo-redo-log",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 6,
    imagePath: "/images/cs-slides/stage-3/slide-06.jpg",
    title: "트랜잭션 ACID와 Undo/Redo Log 복구",
    subtitle:
      "Steal / No-Force 버퍼 관리 정책과 ARIES 복구 알고리즘의 핵심. 왜 Redo Log가 Durability를, Undo Log가 Atomicity와 MVCC를 동시에 떠받치는지 해부한다.",
    readingMinutes: 9,
    coreQuestion:
      "커밋되지 않은 데이터가 디스크로 내려갈 수도 있고(Steal), 커밋된 데이터가 아직 데이터 파일에 안 써졌을 수도 있는데(No-Force), DB는 어떻게 전원이 꺼져도 정확히 커밋된 것만 남기고 나머지는 되돌릴까?",
    conceptCards: [
      {
        label: "STEAL 01 · UNDO LOG",
        title: "Undo Log (롤백 & 과거 버전 보관)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "변경 전 이미지(Before Image)를 기록해 트랜잭션 롤백(Atomicity)과 MVCC 과거 스냅샷 읽기를 제공합니다.",
        backendImpact:
          "긴 트랜잭션을 열어두면 Undo Log가 Purge(청소)되지 못하고 계속 쌓여 디스크 폭발과 조회 성능 저하를 부릅니다.",
      },
      {
        label: "NO-FORCE 02 · REDO LOG",
        title: "Redo Log (WAL · 재실행 로그)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "변경 후 이미지(After Image)와 LSN(Log Sequence Number)을 순차 기록해 커밋된 트랜잭션의 Durability를 보장합니다.",
        backendImpact:
          "데이터 페이지가 아직 디스크에 안 내려간 상태에서 서버가 죽어도, 재부팅 시 LSN을 비교해 누락된 변경을 재실행합니다.",
      },
      {
        label: "POLICY 03 · STEAL / NO-FORCE",
        title: "Steal & No-Force 버퍼 정책",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "메모리 부족 시 미커밋 Dirty Page도 디스크에 내리고(Steal), 커밋 시 데이터 파일 강제 플러시는 미룹니다(No-Force).",
        backendImpact:
          "최대 성능(No-Force)과 대용량 트랜잭션 수용(Steal)을 모두 얻는 대신, 복구 시 Undo와 Redo 두 로그가 반드시 짝을 이뤄야 합니다.",
      },
      {
        label: "PROTOCOL 04 · 2PC / BINLOG",
        title: "Redo Log + Binlog 내부 2단계 커밋",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "MySQL은 스토리지 엔진의 Redo Log(Prepare → Commit)와 서버 계층의 Binlog 기록 순서를 맞춰 복제 불일치를 막습니다.",
        backendImpact:
          "`sync_binlog = 1`을 함께 켜야 Master 크래시 후에도 Replica와 데이터가 어긋나지 않는 완벽한 Crash-Safe가 됩니다.",
      },
    ],
    comparisonTable: {
      title: "Redo Log vs Undo Log vs Binlog 역할 비교 (MySQL 기준)",
      headers: ["로그 종류", "기록 내용 및 방향", "주 목적", "보존 기간"],
      rows: [
        ["Redo Log (InnoDB)", "물리적 페이지 변경 델타 (Forward)", "크래시 시 커밋 데이터 재실행 (Durability)", "순환 버퍼 (Checkpoint 완료 시 덮어씀)"],
        ["Undo Log (InnoDB)", "논리적 변경 전 이미지 (Backward)", "롤백 (Atomicity) + MVCC 스냅샷 (Isolation)", "활성 Read View가 사라지면 Purge 스레드가 삭제"],
        ["Binary Log (MySQL 서버)", "논리적 SQL 문장 또는 Row 이벤트", "Replica 복제 + 시점 복구(PITR) + CDC", "`binlog_expire_logs_seconds` 기간 동안 보관"],
      ],
    },
    kernelDeepDive: {
      title: "ARIES 크래시 복구 3단계와 Undo Purge 지연 장애",
      lead: "DB 서버가 비정상 종료 후 재시작될 때, 스토리지 엔진은 ARIES 알고리즘(Analysis → Redo → Undo)을 통해 완벽한 일관성 상태로 돌아갑니다.",
      points: [
        {
          title: "1. 크래시 복구 3단계: Analysis → Redo → Undo",
          detail:
            "① **Analysis**: 마지막 Checkpoint 이후 로그를 훑어 크래시 시점에 활성 상태였던 미커밋 트랜잭션 목록과 Dirty Page 목록을 복원합니다. ② **Redo**: 커밋 여부와 상관없이 Checkpoint 이후의 모든 변경(커밋됨 + 미커밋됨)을 데이터 페이지에 다시 적용해 크래시 직전 상태를 재현합니다(Repeating History). ③ **Undo**: 미커밋 트랜잭션들의 Undo Log를 역순으로 실행해 깔끔히 되돌립니다.",
        },
        {
          title: "2. 롱 트랜잭션이 서비스 전체를 느리게 만드는 이유: History List Length",
          detail:
            "트랜잭션 T1이 `BEGIN` 후 `SELECT` 한 번 하고 2시간 동안 커밋하지 않고 방치되면, T1의 Read View보다 최신인 Undo Log들을 Purge 스레드가 절대 지울 수 없습니다. 그 사이 다른 세션들이 `UPDATE`를 수백만 번 수행하면 Undo 테이블스페이스가 수십 GB로 부풀고, 일반 `SELECT`마저 오래된 버전을 찾느라 수많은 Undo 체인을 거슬러 올라가며 느려집니다.",
        },
        {
          title: "3. Consistency(일관성)의 진짜 의미",
          detail:
            "ACID에서 A(원자성)·I(격리성)·D(지속성)는 DB 엔진이 기술적으로 보장하는 메커니즘이고, **C(일관성)**는 그 메커니즘과 제약 조건(FK, Unique, Check)을 바탕으로 애플리케이션의 비즈니스 규칙(예: 총 잔액 불변)이 깨지지 않은 최종 상태를 뜻합니다.",
        },
      ],
    },
    codeExample: {
      title: "MySQL Crash-Safe 보장 설정 & Undo History List 모니터링 (SQL)",
      language: "sql",
      code: `-- 1. 운영 DB에서 Crash-Safe(Master-Replica 정합성 포함)를 위한 필수 파라미터 확인
SHOW VARIABLES WHERE Variable_name IN (
  'innodb_flush_log_at_trx_commit', -- 1 권장 (Redo Log 매 커밋 fsync)
  'sync_binlog',                    -- 1 권장 (Binlog 매 커밋 fsync)
  'innodb_undo_log_truncate'        -- ON 권장 (비대해진 Undo Tablespace 자동 축소)
);

-- 2. 방치된 롱 트랜잭션과 Undo History List Length 적체 확인
SELECT trx_id,
       trx_state,
       trx_started,
       TIMESTAMPDIFF(SECOND, trx_started, NOW()) AS age_sec,
       trx_rows_modified,
       trx_mysql_thread_id
  FROM information_schema.INNODB_TRX
 ORDER BY trx_started ASC;

-- History list length가 수십만~수백만 이상이면 장기 미커밋 트랜잭션(예: IDE Auto-Commit Off) 의심!
SHOW ENGINE INNODB STATUS;`,
      explanation:
        "실무 장애 중 의외로 흔한 원인이 개발자가 DB 툴에서 `BEGIN`만 쳐두고 점심을 먹거나, 배치 코드가 트랜잭션을 연 채 외부 파일을 읽다가 Undo History List가 수백만 건 쌓여 전체 조회가 마비되는 사례입니다.",
    },
    realWorldSystems: {
      title: "엔진별 Undo / MVCC 버전 정리 방식의 차이",
      headers: ["엔진", "과거 버전 저장 방식", "청소(GC) 메커니즘과 운영 포인트"],
      rows: [
        [
          "MySQL InnoDB",
          "데이터 페이지엔 최신값만 두고, 과거 버전은 별도 Undo Log에 연결",
          "Purge 스레드가 비동기 정리. 최신 데이터 조회가 빠르나 대량 롤백 시 Undo 역적용 비용이 큼",
        ],
        [
          "PostgreSQL",
          "데이터 페이지(Heap) 안에 구버전과 신버전 튜플을 함께 보관 (Append-style)",
          "`AUTOVACUUM`이 죽은 튜플(Dead Tuple) 정리. 롤백은 즉시 끝나지만 `VACUUM`이 밀리면 Table Bloat 발생",
        ],
        [
          "Oracle",
          "Undo Tablespace에 변경 전 이미지 보관 (InnoDB와 유사)",
          "`ORA-01555: snapshot too old` 방지 위해 `UNDO_RETENTION` 관리 필요",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "서버 정전 직전, 아직 커밋되지 않은 트랜잭션 T1의 Dirty Page가 메모리 압박으로 인해 이미 디스크 데이터 파일에 내려가 버렸습니다(Steal). 재부팅 후 DB는 T1의 흔적을 어떻게 깨끗이 지울까요?",
        hint: "Dirty Page를 디스크로 내리기 전에 반드시 먼저 디스크에 쓰여 있어야 하는 로그를 생각해 보세요.",
        answer:
          "Steal 정책에서는 미커밋 Dirty Page를 디스크로 내리기 전, 해당 변경의 **Undo Log 레코드와 Redo Log 레코드를 먼저 WAL 규칙에 따라 디스크에 `fsync()`** 해둡니다. 재부팅 시 ARIES Undo 단계에서 미커밋 트랜잭션 목록에 있는 T1의 Undo Log를 적용해 데이터 페이지를 원래대로 되돌립니다.",
        backendTakeaway:
          "WAL(Write-Ahead Log)은 Redo뿐만 아니라 Undo 변경 기록까지 데이터 페이지보다 먼저 로그로 남기는 원칙을 포함합니다.",
      },
      {
        question:
          "PostgreSQL에서는 트랜잭션 롤백이 데이터 크기에 상관없이 순식간에 끝나는데, MySQL InnoDB에서는 1,000만 건을 `UPDATE`하다가 롤백하면 왜 수십 분 동안 DB가 버벅일까요?",
        hint: "InnoDB는 본문 테이블에 이미 새 값을 덮어썼고, PostgreSQL은 구버전을 본문에 그대로 두었다는 차이에 집중해 보세요.",
        answer:
          "InnoDB는 테이블 본문을 제자리 수정하고 과거 값을 Undo Log에 쌓아두었으므로, 롤백 시 1,000만 건의 Undo Log를 하나씩 되돌려 본문에 다시 덮어써야 합니다. 반면 PostgreSQL은 본문에 구버전과 신버전이 공존하므로 트랜잭션 상태 비트(`clog`)만 `ABORTED`로 바꾸면 즉시 롤백이 끝납니다.",
        backendTakeaway:
          "MySQL에서 수백만 건의 일괄 `UPDATE`/`DELETE`를 한 트랜잭션으로 묶었다가 실패하면 긴 롤백 복구(Rolling Back)로 서비스가 장시간 잠길 수 있으므로 반드시 청크(예: 1,000~5,000건 단위)로 쪼개 처리하세요.",
      },
      {
        question:
          "한 주니어 개발자가 성능 최적화를 위해 `sync_binlog = 0`으로 두고 운영하다가 Master DB OS가 갑자기 패닉으로 재부팅되었습니다. Master와 Read Replica 사이에 어떤 문제가 발생할 수 있을까요?",
        hint: "InnoDB Redo Log(`=1`)는 디스크에 살아남았지만 Binlog는 OS 캐시에만 남아 있었을 때의 결과입니다.",
        answer:
          "Master에서는 Redo Log 덕분에 해당 트랜잭션이 살아남아 커밋된 상태지만, OS 캐시에 있던 Binlog가 디스크에 기록되지 못해 사라집니다. 그 결과 Replica에는 해당 데이터가 영영 복제되지 않아 **Master와 Replica 간 데이터 불일치(Drift)**가 발생합니다.",
        backendTakeaway:
          "Master-Replica 복제 구조에서는 `innodb_flush_log_at_trx_commit = 1`과 `sync_binlog = 1`을 세트로 맞추는 것이 정합성의 기본입니다.",
      },
    ],
    backToChapterId: "ch2-mvcc-locks",
  },

  // ============================================================================
  // SLIDE 07 · 격리 수준 4단계와 이상 현상(Dirty / Non-Repeatable / Phantom)
  // ============================================================================
  {
    slug: "slide-07-isolation-levels-anomalies",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 7,
    imagePath: "/images/cs-slides/stage-3/slide-07.jpg",
    title: "격리 수준 4단계와 이상 현상(Dirty / Non-Repeatable / Phantom)",
    subtitle:
      "Read Uncommitted부터 Serializable까지 ANSI SQL 4단계 격리 수준을 해부하고, Read Committed(PostgreSQL·Oracle 기본)와 Repeatable Read(MySQL InnoDB 기본)가 Read View를 다루는 결정적 차이를 비교한다.",
    readingMinutes: 9,
    coreQuestion:
      "왜 PostgreSQL과 Oracle은 `Read Committed`를 기본값으로 택했고, MySQL InnoDB는 `Repeatable Read`를 기본값으로 택했을까? 그리고 `Repeatable Read`에서도 발생할 수 있는 이상 현상은 무엇일까?",
    conceptCards: [
      {
        label: "ANOMALY 01 · DIRTY READ",
        title: "Dirty Read (커밋 전 데이터 읽기)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "다른 트랜잭션이 아직 커밋하지 않고 수정만 해둔 값을 읽었다가, 상대가 롤백하면 유령 데이터를 보게 됩니다.",
        backendImpact:
          "Read Uncommitted에서만 발생하며, 정합성이 깨지는 치명적 결함 때문에 실무에서는 사실상 쓰지 않습니다.",
      },
      {
        label: "ANOMALY 02 · NON-REPEATABLE",
        title: "Non-Repeatable Read (반복 읽기 불일치)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "같은 트랜잭션 안에서 동일 행을 두 번 `SELECT`했는데, 그 사이 다른 트랜잭션이 수정·커밋해 값이 달라지는 현상입니다.",
        backendImpact:
          "Read Committed에서 발생합니다. 잔액 확인 후 정산하는 다단계 조회 트랜잭션에서는 계산 불일치를 일으킬 수 있습니다.",
      },
      {
        label: "ANOMALY 03 · PHANTOM READ",
        title: "Phantom Read (유령 행 출현)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "같은 범위 조건(`WHERE age >= 20`)으로 두 번 조회할 때, 중간에 다른 트랜잭션이 새 행을 `INSERT` 커밋해 결과 집합이 늘어납니다.",
        backendImpact:
          "InnoDB는 일반 `SELECT`에 MVCC 스냅샷을, 잠금 읽기(`FOR UPDATE`)에 Gap Lock을 걸어 Phantom Read까지 대부분 차단합니다.",
      },
      {
        label: "ANOMALY 04 · WRITE SKEW",
        title: "Lost Update & Write Skew (갱신 손실·쓰기 편향)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "각자 읽은 스냅샷을 근거로 서로 다른 행(또는 같은 행)을 업데이트하면서 전체 불변 조건이 깨지는 현상입니다.",
        backendImpact:
          "스냅샷 격리(Repeatable Read)만으로는 막지 못하므로, `SELECT ... FOR UPDATE`나 `version` 체크, `Serializable`이 필요합니다.",
      },
    ],
    comparisonTable: {
      title: "ANSI SQL 4단계 격리 수준별 이상 현상 허용 여부 (InnoDB 기준 비교)",
      headers: ["격리 수준", "Dirty Read", "Non-Repeatable Read", "Phantom Read", "동시성 / 락 비용"],
      rows: [
        ["Read Uncommitted", "발생 가능", "발생 가능", "발생 가능", "최고 동시성 (실무 사용 금지)"],
        ["Read Committed (PG/Oracle 기본)", "방지", "발생 가능", "발생 가능", "높음 (Gap Lock 미사용, 문장 단위 스냅샷)"],
        ["Repeatable Read (MySQL InnoDB 기본)", "방지", "방지", "InnoDB MVCC+Gap Lock으로 대부분 방지", "중상 (트랜잭션 단위 스냅샷 + Gap Lock 주의)"],
        ["Serializable", "방지", "방지", "방지", "낮음 (InnoDB: 모든 일반 SELECT가 공유 락 / PG: SSI 검증)"],
      ],
    },
    kernelDeepDive: {
      title: "Read Committed vs Repeatable Read: Read View 생성 시점의 차이",
      lead: "MVCC 기반 RDBMS에서 두 격리 수준의 차이는 '락을 얼마나 오래 잡느냐'가 아니라 '스냅샷(Read View)을 언제 새로 만드느냐'에 있습니다.",
      points: [
        {
          title: "1. Read View의 4가지 핵심 필드와 생성 시점",
          detail:
            "MVCC 엔진은 트랜잭션이 일관된 읽기를 할 때 `Read View`를 만듭니다. 여기엔 현재 활성 트랜잭션 ID 목록(`m_ids`), 최소 ID(`min_trx_id`), 다음 할당될 ID(`max_trx_id`)가 들어 있습니다. **Read Committed**는 매 `SELECT` 문장마다 새 Read View를 찍어 남이 방금 커밋한 값을 즉시 보고, **Repeatable Read**는 트랜잭션 내 **첫 번째 `SELECT` 시점**에만 Read View를 만들어 끝날 때까지 재사용합니다.",
        },
        {
          title: "2. Snapshot Read와 Current Read의 함정 (MySQL Repeatable Read)",
          detail:
            "InnoDB Repeatable Read에서 일반 `SELECT`는 트랜잭션 시작 시점의 스냅샷(Undo Log)을 읽지만, `UPDATE`, `DELETE`, `SELECT ... FOR UPDATE`는 **현재 커밋된 최신 값(Current Read)**을 읽습니다. 만약 트랜잭션 A가 스냅샷으로 `balance=1000`을 읽은 뒤 다른 트랜잭션 B가 `balance=2000`으로 커밋하면, A가 `UPDATE account SET balance = balance - 500`을 날릴 때 1500이 됩니다. 하지만 A가 `SELECT`한 값(`1000`)을 애플리케이션 변수로 빼서 `SET balance = 500`으로 덮어쓰면 B의 변경이 증발(Lost Update)합니다.",
        },
        {
          title: "3. Write Skew(쓰기 편향)는 왜 Repeatable Read에서도 못 막을까?",
          detail:
            "당직 의사 최소 1명 유지 규칙에서 의사 A와 B가 동시에 '현재 당직자 2명'을 스냅샷으로 확인한 뒤, A는 자기 행(`id=1`)을 휴무로 바꾸고 B는 자기 행(`id=2`)을 휴무로 바꿉니다. 서로 **다른 행**을 수정하므로 Row Lock 충돌도 나지 않고 둘 다 커밋되어 당직자 0명이 됩니다. 이를 막으려면 상위 부서 행을 잠그거나 `Serializable`을 써야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Spring `@Transactional` 격리 수준 지정과 Lost Update 방어 (Java / SQL)",
      language: "java",
      code: `@Service
public class SettlementService {
    private final AccountRepository accountRepository;

    // 1. 읽기 일관성이 중요한 정산 리포트: MySQL 기본(REPEATABLE_READ) 또는 READ_ONLY
    @Transactional(isolation = Isolation.REPEATABLE_READ, readOnly = true)
    public MonthlyReport generateReport(Long merchantId) {
        // 트랜잭션 내 여러 SELECT가 모두 동일한 시점의 스냅샷을 바라봄
        long gross = accountRepository.sumPayments(merchantId);
        long refund = accountRepository.sumRefunds(merchantId);
        return new MonthlyReport(gross, refund);
    }

    // 2. 잔액 차감은 스냅샷 읽기를 믿지 말고 Current Read(FOR UPDATE) 또는 원자적 UPDATE 사용
    @Transactional(isolation = Isolation.READ_COMMITTED)
    public void withdraw(Long accountId, long amount) {
        // SELECT ... FOR UPDATE로 최신 커밋 행을 읽고 배타 락 획득
        Account account = accountRepository.findByIdForUpdate(accountId);
        account.deduct(amount); // 잔액 부족 검증 후 차감
    }
}`,
      explanation:
        "조회/리포트처럼 일관된 시점이 중요할 때는 Repeatable Read가 유리하고, 단순 동시 수정 트래픽이 많은 서비스에서는 Gap Lock 범위를 줄이기 위해 Read Committed + 명시적 비관적/낙관적 락 조합을 많이 선택합니다.",
    },
    realWorldSystems: {
      title: "실무 서비스별 격리 수준 선택 기준",
      headers: ["시스템 / 도메인", "권장 격리 수준", "선택 근거"],
      rows: [
        [
          "대규모 트래픽 일반 CRUD (배민/토스 일부 서비스)",
          "`READ_COMMITTED` + 명시적 Lock/Version",
          "InnoDB Gap Lock에 의한 불필요한 데드락을 줄여 쓰기 동시성 극대화",
        ],
        [
          "MySQL 기반 다중 조회 정산/배치 스냅샷",
          "`REPEATABLE_READ` (InnoDB 기본)",
          "여러 테이블을 순차 조회해도 단일 시점 스냅샷이 유지되어 집계 합계 일치",
        ],
        [
          "PostgreSQL SSI(Serializable Snapshot Isolation)",
          "`SERIALIZABLE` (특정 중요 로직 한정)",
          "2PL 락 대신 Read/Write 의존성 그래프 충돌만 감지해 실패시키므로 읽기 동시성이 높음 (재시도 필수)",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "MySQL InnoDB(Repeatable Read)에서 트랜잭션 A가 시작되어 `SELECT * FROM orders`를 한 번 실행했습니다. 이후 트랜잭션 B가 새 주문을 `INSERT`하고 커밋했을 때, A가 같은 `SELECT`를 한 번 더 실행하면 새 주문이 보일까요? 만약 A가 그 직후 `UPDATE orders SET tag = 'X'`를 실행하면 어떻게 될까요?",
        hint: "일반 `SELECT`(Snapshot Read)와 `UPDATE`(Current Read)가 읽는 버전이 다릅니다.",
        answer:
          "두 번째 일반 `SELECT`에는 A의 초기 Read View 스냅샷 때문에 B의 새 주문이 **보이지 않습니다.** 하지만 `UPDATE`는 **Current Read**이므로 B가 커밋한 새 주문까지 포함해 수정하고, 그 결과 해당 행의 `trx_id`가 A로 바뀌면서 이후 A의 `SELECT`에서도 갑자기 그 행이 나타나는(유령 현상) 특이 케이스가 생깁니다.",
        backendTakeaway:
          "같은 트랜잭션 안에서 스냅샷 기반 `SELECT`를 한 뒤 그 조건으로 `UPDATE`/`DELETE`할 때는 `SELECT ... FOR UPDATE`로 처음부터 Current Read와 락을 함께 잡아야 합니다.",
      },
      {
        question:
          "왜 많은 대규모 MySQL 운영 팀에서 기본값 `REPEATABLE_READ` 대신 `READ_COMMITTED`로 내려서 운영하기도 할까요?",
        hint: "다음 슬라이드 주제인 Gap Lock과 Statement-based vs Row-based Binlog 역사를 함께 생각해 보세요.",
        answer:
          "`REPEATABLE_READ`에서는 범위 잠금 시 **Gap Lock과 Next-Key Lock**이 활성화되어 데드락과 락 대기 범위가 넓어집니다. 과거 MySQL 5.x의 Statement 기반 복제 정합성을 위해 기본값이 `REPEATABLE_READ`였으나, 현재는 Row 기반 복제(`binlog_format=ROW`)가 표준이므로 동시성 향상을 위해 `READ_COMMITTED`로 전환하는 경우가 많습니다.",
        backendTakeaway:
          "단, `READ_COMMITTED`로 내리면 같은 트랜잭션 내 반복 조회 시 값이 바뀔 수 있음을 인지하고, 필요 시 명시적 락을 사용해야 합니다.",
      },
    ],
    backToChapterId: "ch2-mvcc-locks",
  },

  // ============================================================================
  // SLIDE 08 · MVCC와 InnoDB Gap Lock / Next-Key Lock
  // ============================================================================
  {
    slug: "slide-08-mvcc-gap-next-key-lock",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 8,
    imagePath: "/images/cs-slides/stage-3/slide-08.jpg",
    title: "MVCC와 InnoDB Gap Lock / Next-Key Lock",
    subtitle:
      "존재하지 않는 데이터까지 잠그는 InnoDB의 독특한 잠금 메커니즘. Record Lock, Gap Lock, Next-Key Lock, 그리고 Insert Intention Lock이 왜 데드락의 단골 주범인지 파헤친다.",
    readingMinutes: 10,
    coreQuestion:
      "테이블에 아직 존재하지도 않는 `id = 15` 행을 `FOR UPDATE`로 조회했는데, 왜 다른 트랜잭션이 `id = 12`를 `INSERT`하지 못하고 대기하거나 데드락에 빠질까?",
    conceptCards: [
      {
        label: "LOCK 01 · RECORD LOCK",
        title: "Record Lock (인덱스 레코드 락)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "테이블의 행 자체가 아니라 실제로는 **인덱스 레코드**에 거는 배타(X)/공유(S) 락입니다.",
        backendImpact:
          "인덱스가 없는 컬럼으로 `UPDATE`나 `FOR UPDATE`를 치면 클러스터드 인덱스의 모든 레코드를 스캔하며 전부 잠가버립니다.",
      },
      {
        label: "LOCK 02 · GAP LOCK",
        title: "Gap Lock (인덱스 사이 빈 공간 락)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "인덱스 키 10과 20 사이의 열린 구간 `(10, 20)` 자체를 잠가, 다른 트랜잭션이 그 사이에 새 키를 `INSERT`하지 못하게 막습니다.",
        backendImpact:
          "Gap Lock끼리는 서로 호환(충돌 안 함)되어 여러 트랜잭션이 동시에 같은 Gap을 잠글 수 있는데, 이게 Insert Intention Lock과 만나 데드락을 만듭니다.",
      },
      {
        label: "LOCK 03 · NEXT-KEY LOCK",
        title: "Next-Key Lock (Record + Gap)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Repeatable Read에서 인덱스 레코드와 그 앞의 Gap `(prev, curr]`을 묶어 함께 잠그는 InnoDB 기본 잠금 단위입니다.",
        backendImpact:
          "Unique 인덱스 동등(`=`) 조회로 정확히 1건을 찾을 때는 Gap Lock이 생략되고 Record Lock만 걸립니다.",
      },
      {
        label: "LOCK 04 · INSERT INTENTION",
        title: "Insert Intention Lock (삽입 의도 락)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`INSERT` 실행 전 해당 Gap에 끼워 넣기 위해 획득하는 특수 Gap Lock으로, 서로 다른 키를 넣을 땐 호환되지만 기존 Gap Lock과는 충돌합니다.",
        backendImpact:
          "'없으면 INSERT, 있으면 UPDATE' 패턴을 `FOR UPDATE` 후 `INSERT`로 짜면 2개 스레드만 붙어도 데드락이 터집니다.",
      },
    ],
    comparisonTable: {
      title: "InnoDB 잠금 읽기(`FOR UPDATE` / `UPDATE`) 시 조건별 락 범위",
      headers: ["조회 조건 (Repeatable Read)", "인덱스 유무 / 종류", "실제 걸리는 락 범위"],
      rows: [
        ["`WHERE id = 10` (행 존재)", "PK / Unique 인덱스", "Record Lock (`10`만 잠금, Gap 없음)"],
        ["`WHERE id = 15` (행 없음)", "PK / Unique 인덱스", "Gap Lock (`(10, 20)` 구간 잠금)"],
        ["`WHERE age = 20`", "일반 Secondary 인덱스", "매칭된 레코드 + 양쪽 Gap 모두 Next-Key Lock"],
        ["`WHERE age >= 20`", "일반 Secondary 인덱스", "`20` 이후 레코드 + `Supremum`(무한대)까지 Gap Lock"],
        ["`WHERE memo = 'abc'`", "인덱스 없음", "테이블 전체 레코드 + 모든 Gap Lock (사실상 테이블 락)"],
      ],
    },
    kernelDeepDive: {
      title: "Gap Lock + Insert Intention Lock 데드락 해부",
      lead: "실무 Spring/MySQL 서비스에서 가장 자주 마주치는 데드락 패턴은 서로 다른 두 행을 건드렸는데도 Gap Lock 때문에 발생하는 경우입니다.",
      points: [
        {
          title: "1. '조회 후 없으면 INSERT' 패턴의 전형적 데드락 시나리오",
          detail:
            "유저 A와 B가 동시에 아직 없는 쿠폰 발급 이력(`user_id=15`)을 `SELECT ... FOR UPDATE`로 조회합니다. 행이 없으므로 둘 다 `(10, 20)` 구간에 **Gap Lock**을 획득합니다(Gap Lock끼리는 호환되므로 둘 다 통과!). 이어서 A가 `INSERT(15)`를 시도하며 Insert Intention Lock을 요청하면 B의 Gap Lock 때문에 대기하고, 곧바로 B도 `INSERT(15)`를 시도하며 A의 Gap Lock 때문에 대기하면서 **즉시 데드락(`Deadlock found`)**이 터집니다.",
        },
        {
          title: "2. 인덱스가 없는 `UPDATE`가 왜 전체 서비스를 멈추게 할까?",
          detail:
            "InnoDB의 락은 인덱스 엔트리를 따라가며 걸립니다. 조건절 컬럼에 인덱스가 없으면 InnoDB는 클러스터드 인덱스를 처음부터 끝까지 Full Scan하면서 지나가는 **모든 레코드와 Gap에 락을 걸고**, 조건에 안 맞는 행은 이후에 풀어줍니다(Repeatable Read에서는 안 풀고 끝까지 쥐는 경우도 있음). 스캔하는 수십 초 동안 다른 모든 `INSERT`/`UPDATE`가 줄줄이 블로킹됩니다.",
        },
        {
          title: "3. Gap Lock과 `ON DUPLICATE KEY UPDATE`",
          detail:
            "MySQL `INSERT ... ON DUPLICATE KEY UPDATE`는 중복 키를 만났을 때 단순 `INSERT`보다 넓은 Next-Key Lock을 잡는 특성이 있어 고동시성 환경에서 데드락 확률이 높습니다. PK 충돌이 잦다면 `INSERT IGNORE` 후 `UPDATE`하거나 Redis 분산 락/유니크 제약 예외 처리가 더 안전할 때가 많습니다.",
        },
      ],
    },
    codeExample: {
      title: "Gap Lock 데드락 유발 코드 vs Unique Key 기반 안전 업서트 패턴 (SQL)",
      language: "sql",
      code: `-- [위험] 두 트랜잭션이 동시에 아직 없는 키(user_id=15)를 잠그고 INSERT 시도 -> 데드락!
-- TX1 & TX2 동시 실행:
BEGIN;
SELECT id FROM coupon_claims WHERE coupon_id = 100 AND user_id = 15 FOR UPDATE; -- 둘 다 Gap Lock 획득
-- 행이 없으므로 둘 다 INSERT 시도 -> Insert Intention Lock이 상대 Gap Lock과 충돌 -> DEADLOCK!
INSERT INTO coupon_claims (coupon_id, user_id) VALUES (100, 15);
COMMIT;

-- [해결 1] 선 조회 FOR UPDATE를 없애고 UNIQUE KEY (coupon_id, user_id) 제약에 맡긴 뒤
-- 애플리케이션에서 DuplicateKeyException을 잡아 멱등 처리하거나 UPDATE 수행
INSERT INTO coupon_claims (coupon_id, user_id, status)
VALUES (100, 15, 'CLAIMED');

-- [해결 2] 수정이 주 목적이라면 처음부터 조건부 UPDATE를 먼저 시도해 영향 행 수(affected rows) 확인
UPDATE coupon_claims
   SET status = 'USED'
 WHERE coupon_id = 100 AND user_id = 15 AND status = 'CLAIMED';`,
      explanation:
        "존재하지 않는 행에 `FOR UPDATE`를 거는 것은 의도와 달리 거대한 Gap을 잠급니다. 신규 생성 멱등성은 DB Unique 제약 + 예외 처리(또는 `READ COMMITTED`)로 푸는 것이 훨씬 깔끔합니다.",
    },
    realWorldSystems: {
      title: "엔진별 Phantom Read 차단 전략 비교",
      headers: ["데이터베이스", "Phantom Read 방지 방식", "특징 및 주의점"],
      rows: [
        [
          "MySQL InnoDB (Repeatable Read)",
          "MVCC + Gap / Next-Key Lock",
          "존재하지 않는 구간까지 잠그므로 동시 `INSERT`와 데드락 잦음",
        ],
        [
          "MySQL InnoDB (Read Committed)",
          "Record Lock만 사용 (Gap Lock 비활성화)",
          "Phantom Read는 허용하되 Gap Lock 데드락 대폭 감소 (단, Foreign Key·Unique 중복 검사 시에는 여전히 Gap Lock 동작)",
        ],
        [
          "PostgreSQL (Repeatable Read)",
          "순수 Snapshot Isolation (Gap Lock 없음)",
          "Gap Lock 없이 Phantom Read를 막지만, 동시 수정 간 Write Skew는 막지 못함(`SERIALIZABLE` SSI 필요)",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 테이블에서 `DELETE FROM payment_logs WHERE status = 'TMP' AND created_at < '2026-01-01'` 배치를 돌렸는데, 방금 들어오는 신규 결제(`status = 'PAID'`) `INSERT`까지 전부 락 타임아웃으로 실패했습니다. 원인이 무엇일까요?",
        hint: "`status`와 `created_at`에 적절한 인덱스가 없을 때 InnoDB가 어떤 인덱스를 훑으며 락을 거는지 생각해 보세요.",
        answer:
          "`status`나 `created_at`에 적절한 인덱스가 없어 InnoDB가 **클러스터드 인덱스(PK) 전체를 스캔**하면서 테이블의 모든 레코드와 마지막 `Supremum`(최댓값 뒤 Gap)까지 Next-Key Lock을 걸었기 때문입니다. `Supremum` Gap이 잠기면 맨 끝에 새 행을 `INSERT`하려는 모든 신규 결제까지 막힙니다.",
        backendTakeaway:
          "배치성 `DELETE`/`UPDATE`를 돌리기 전에는 반드시 `EXPLAIN`으로 인덱스를 타는지 확인하고, 소량 PK를 먼저 `SELECT`한 뒤 `WHERE id IN (...)`으로 지워 락 범위를 최소화해야 합니다.",
      },
      {
        question:
          "Gap Lock끼리는 서로 충돌하지 않고 공유할 수 있다는 사실이 왜 오히려 데드락의 원인이 될까요?",
        hint: "트랜잭션 A와 B가 같은 Gap을 동시에 잡은 다음, 각각 어떤 락을 추가로 요구하는지 떠올려 보세요.",
        answer:
          "A와 B가 모두 같은 구간의 Gap Lock을 얻어 첫 단계를 통과하기 때문입니다. 이후 둘 중 하나가 그 구간에 `INSERT`를 하려면 **Insert Intention Lock**을 얻어야 하는데, 이 락은 상대방이 쥔 Gap Lock이 풀릴 때까지 대기해야 합니다. A는 B의 Gap Lock을, B는 A의 Gap Lock을 서로 기다리는 순환 대기가 성립합니다.",
        backendTakeaway:
          "'존재하지 않을 수도 있는 키'를 `SELECT ... FOR UPDATE`로 선점하려는 로직은 항상 Gap Lock 데드락 위험이 있으니 Unique 제약이나 분산 락으로 대체하세요.",
      },
    ],
    backToChapterId: "ch2-mvcc-locks",
  },

  // ============================================================================
  // SLIDE 09 · 데드락 디버깅과 낙관적 락 vs 비관적 락
  // ============================================================================
  {
    slug: "slide-09-deadlock-optimistic-vs-pessimistic",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 9,
    imagePath: "/images/cs-slides/stage-3/slide-09.jpg",
    title: "데드락 디버깅과 낙관적 락 vs 비관적 락",
    subtitle:
      "Wait-for Graph 데드락 탐지 원리와 InnoDB 데드락 로그 해독법, 트랜잭션 경계 축소(외부 API 분리), 그리고 경합 강도에 따른 낙관적 락 vs 비관적 락 선택 기준을 정리한다.",
    readingMinutes: 9,
    coreQuestion:
      "재고 차감 API에서 낙관적 락(`@Version`)이 더 빠를 때도 있고 오히려 DB를 죽일 때도 있다. 경합의 성격에 따라 어떤 동시성 제어 전략을 골라야 할까?",
    conceptCards: [
      {
        label: "DETECT 01 · WAIT-FOR GRAPH",
        title: "Wait-for Graph 데드락 탐지 & 희생자 선택",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "락 대기 그래프에 사이클이 생기면 DB가 즉시 감지해 변경량(Undo Log)이 적은 트랜잭션을 강제 롤백(`Deadlock found`)시킵니다.",
        backendImpact:
          "고동시성 환경에서는 Wait-for Graph 탐색 자체도 Lock Manager 병목이 될 수 있으며, 앱은 데드락 예외 시 안전한 재시도를 고려해야 합니다.",
      },
      {
        label: "ORDER 02 · LOCK ORDERING",
        title: "잠금 획득 순서 고정 (Lock Ordering)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "계좌 이체나 장바구니 여러 상품 재고 차감 시 항상 PK 오름차순으로 정렬한 뒤 잠금을 겁니다.",
        backendImpact:
          "트랜잭션 A(상품 1→2)와 B(상품 2→1)가 엇갈려 생기는 교착 상태의 순환 대기(Circular Wait) 조건을 원천 차단합니다.",
      },
      {
        label: "OPTIMISTIC 03 · VERSION CAS",
        title: "낙관적 락 (`@Version` / 조건부 UPDATE)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "DB 락을 잡지 않고 `version` 컬럼이 일치할 때만 업데이트(`WHERE id = ? AND version = ?`)하며 충돌 시 앱이 재시도합니다.",
        backendImpact:
          "충돌이 드문 일반 수정(게시글·회원정보)에서는 락 비용이 0이지만, 선착순 타임 세일처럼 경합이 몰리면 재시도 폭풍으로 DB가 마비됩니다.",
      },
      {
        label: "PESSIMISTIC 04 · SELECT FOR UPDATE",
        title: "비관적 락 (`FOR UPDATE` / 원자적 SQL)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "트랜잭션 시작 시점에 행 락을 잡아 순차 실행하거나, `SET stock = stock - 1 WHERE stock >= 1` 단일 원자 쿼리로 처리합니다.",
        backendImpact:
          "충돌이 잦은 재고·포인트 차감에 적합하며, 특히 **단일 조건부 UPDATE**는 조회-잠금 왕복 없이 1-RTT로 끝나 가장 효율적입니다.",
      },
    ],
    comparisonTable: {
      title: "동시성 제어 3가지 전략 비교 (낙관적 vs 비관적 vs 원자적 SQL)",
      headers: ["비교 기준", "낙관적 락 (`@Version`)", "비관적 락 (`FOR UPDATE`)", "원자적 조건부 UPDATE"],
      rows: [
        ["락 점유 시점", "없음 (커밋 시점 버전 검증)", "조회 시점부터 커밋까지 행 락 점유", "단일 UPDATE 문장 실행 순간만 점유"],
        ["고경합(타임 세일) 성능", "매우 나쁨 (대규모 실패 및 재시도 루프)", "보통 (DB 락 큐에서 순차 대기, 타임아웃 주의)", "좋음 (단, 핫 로우 1건엔 여전히 행 락 경합)"],
        ["저경합(일반 프로필 수정)", "최상 (불필요한 락 대기 없음)", "과도함 (읽기 시 잠금 오버헤드)", "가능 (단, 상태 검증이 복잡하면 부적합)"],
        ["복잡한 도메인 로직 처리", "용이 (엔티티 로드 후 자바 로직 검증)", "용이 (락 잡은 상태로 여러 테이블 검증)", "제한적 (SQL `WHERE` 절로 표현 가능한 조건만)"],
        ["장애 포인트", "재시도 스톰(Retry Storm)으로 CPU 급증", "트랜잭션 내 외부 API 호출 시 커넥션 고갈", "같은 행에 초당 수천 건 몰리면 락 대기 큐 적체"],
      ],
    },
    kernelDeepDive: {
      title: "InnoDB 데드락 디버깅과 트랜잭션 경계 설계 원칙",
      lead: "데드락이 발생했을 때 막연히 '재시도'만 붙이는 것은 임시방편입니다. 원인을 분해하면 대부분 잠금 순서, 인덱스 부재, 긴 트랜잭션 셋 중 하나로 귀결됩니다.",
      points: [
        {
          title: "1. `SHOW ENGINE INNODB STATUS`의 `LATEST DETECTED DEADLOCK` 읽기",
          detail:
            "로그는 크게 `TRANSACTION (1)`과 `TRANSACTION (2)` 두 블록으로 나뉩니다. 각 트랜잭션이 **`HOLDS THE LOCK(S)`(현재 쥐고 있는 락)**과 **`WAITING FOR THIS LOCK TO BE GRANTED`(기다리는 락)**를 대조하면 정확히 어느 인덱스의 어떤 레코드/Gap에서 꼬였는지 100% 역추적할 수 있습니다. 마지막 줄 `WE ROLL BACK TRANSACTION (N)`이 희생자입니다.",
        },
        {
          title: "2. 외부 네트워크 I/O를 트랜잭션 밖으로 몰아내는 이유",
          detail:
            "결제 승인(PG), 푸시 알림, S3 업로드 같은 외부 API를 `@Transactional` 안에 넣으면, PG 서버가 3초 지연되는 순간 우리 DB의 행 락과 HikariCP 커넥션이 3초간 묶입니다. 반드시 **트랜잭션 전/후로 외부 API를 분리**하거나 Outbox 패턴으로 비동기화해야 락 점유 시간을 10ms 이내로 가둘 수 있습니다.",
        },
        {
          title: "3. 초고경합 핫스팟(선착순 100명)의 DB 한계 돌파",
          detail:
            "1만 명이 동시에 단 1개의 상품(`product_id = 777`) 행에 `UPDATE`를 날리면 비관적 락이든 원자적 UPDATE든 결국 DB의 단일 행 락 큐에 1만 개 요청이 줄을 서면서 커넥션 풀이 터집니다. 이런 극단적 핫스팟은 DB 앞단 **Redis `DECR` / Lua 스크립트**로 먼저 컷하거나, Kafka/대기열 큐로 유입 속도를 조절한 뒤 DB에 반영해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "데드락 방지 Lock Ordering & 단일 원자적 재고 차감 (Java / SQL)",
      language: "java",
      code: `@Service
public class InventoryService {
    private final StockRepository stockRepository;

    // 1. 장바구니 다건 차감: 반드시 productId 오름차순 정렬 후 락 획득 (Circular Wait 원천 차단)
    @Transactional
    public void deductBulk(List<OrderItem> items) {
        List<OrderItem> sorted = items.stream()
            .sorted(Comparator.comparing(OrderItem::productId))
            .toList();

        for (OrderItem item : sorted) {
            // 2. SELECT ... FOR UPDATE 대신 단일 원자적 조건부 UPDATE 사용 (왕복 1회 + 락 시간 최소화)
            int updated = stockRepository.decreaseIfEnough(item.productId(), item.quantity());
            if (updated == 0) {
                throw new InsufficientStockException(item.productId());
            }
        }
    }
}

/* 대응되는 SQL (StockRepository):
   UPDATE product_stocks
      SET quantity = quantity - :qty
    WHERE product_id = :productId
      AND quantity >= :qty;
*/`,
      explanation:
        "다건 차감 시 ID를 오름차순 정렬하면 스레드 간 잠금 방향이 항상 동일해져 데드락이 사라지며, 조건부 `UPDATE`는 `SELECT`와 `UPDATE` 사이의 왕복 지연 동안 락을 쥐고 있는 낭비까지 없애줍니다.",
    },
    realWorldSystems: {
      title: "도메인별 동시성 제어 아키텍처 사례",
      headers: ["도메인", "채택 전략", "구현 핵심"],
      rows: [
        [
          "이커머스 일반 장바구니 결제",
          "ID 오름차순 정렬 + 조건부 `UPDATE`",
          "재고 음수 방지 + 락 점유 최소화 + PG 호출은 트랜잭션 밖 분리",
        ],
        [
          "선착순 쿠폰 / 티켓팅 오픈",
          "Redis `SADD` / `DECR` 선필터링 + 비동기 DB 저장",
          "수만 TPS가 단일 DB Row Lock에 몰리는 것을 메모리 단에서 O(1) 차단",
        ],
        [
          "어드민 상품 정보 / CMS 동시 편집",
          "낙관적 락 (`@Version` + ETag)",
          "편집 충돌이 드물어 락 없이 처리하고, 동시 수정 시 '최신 내용을 새로고침하세요' 안내",
        ],
        [
          "금융 계좌 이체",
          "계좌 ID 정렬 + `SELECT ... FOR UPDATE`",
          "출금·입금 두 계좌의 잔액 일관성을 엄격히 보장하고 교착 상태 예방",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "트랜잭션 1이 `(A 잠금 → B 대기)`이고 트랜잭션 2가 `(B 잠금 → A 대기)`일 때, DB는 어떻게 교착 상태를 인지하고 두 트랜잭션 중 누구를 롤백할까요?",
        hint: "Lock Wait Timeout(예: 50초)을 무작정 기다리지 않고 그래프의 사이클을 체크합니다.",
        answer:
          "InnoDB는 **Wait-for Graph**를 검사해 잠금 대기에 사이클이 생기는 순간 즉시 데드락을 탐지합니다. 그리고 보통 **수정한 행 수(Undo Log 크기)가 더 적은 트랜잭션**을 희생자(Victim)로 골라 롤백시켜 비용을 최소화합니다.",
        backendTakeaway:
          "데드락은 50초 타임아웃이 아니라 밀리초 단위로 즉시 감지되어 에러를 뱉습니다. 반면 단순 락 경합(사이클 없음)은 `innodb_lock_wait_timeout`까지 계속 대기합니다.",
      },
      {
        question:
          "재고 차감 API에 `@Version` 낙관적 락 + `@Retryable(maxAttempts = 5)`를 적용해 두었는데, 이벤트 시작과 동시에 DB CPU가 100%를 치며 전체 서비스가 뻗었습니다. 왜일까요?",
        hint: "100명이 동시에 `version=1`을 읽었을 때 몇 명이나 성공하고, 나머지 몇 명이 몇 번의 쿼리를 다시 날리는지 계산해 보세요.",
        answer:
          "100명이 동시에 `version=1`을 읽으면 단 1명만 업데이트에 성공하고 99명은 실패합니다. 그런데 99명이 재시도하면서 또 99번씩 `SELECT` + `UPDATE`를 반복하므로 요청 수보다 수배 많은 쿼리가 DB를 폭격하는 **재시도 폭풍(Retry Storm)**이 발생합니다.",
        backendTakeaway:
          "낙관적 락 재시도는 충돌 확률이 낮은 환경에서만 쓰고, 고경합 구간에서는 비관적 락이나 Redis/큐 직렬화로 전환해야 합니다.",
      },
      {
        question:
          "주문 서비스에서 `@Transactional` 메서드 안에 `pgClient.approvePayment()`(외부 HTTP 호출)를 넣고 `try-catch`로 감싸 실패 시 보상 로직을 짰습니다. 이 설계가 치명적인 이유는?",
        hint: "PG 서버 응답이 5초 걸릴 때 우리 DB 커넥션 풀(크기 20)에 무슨 일이 일어날지 생각해 보세요.",
        answer:
          "PG 응답을 기다리는 5초 동안 DB 커넥션과 주문/재고 Row 락을 쥔 채 놓지 않습니다. 초당 10건만 결제 요청이 와도 커넥션 풀 20개가 순식간에 바닥나, 단순 상품 조회나 로그인 API까지 DB 커넥션을 얻지 못해 **서비스 전체가 연쇄 장애(Cascading Failure)**에 빠집니다.",
        backendTakeaway:
          "DB 트랜잭션 경계는 순수 로컬 DB 작업만 감싸도록 짧게 유지하고, 외부 연동 상태는 `PENDING → PAID/FAILED` 상태 머신으로 관리하세요.",
      },
    ],
    backToChapterId: "ch2-mvcc-locks",
  },

  // ============================================================================
  // SLIDE 10 · 읽기 확장: Master-Replica 구조와 Replication Lag
  // ============================================================================
  {
    slug: "slide-10-master-replica-replication-lag",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 10,
    imagePath: "/images/cs-slides/stage-3/slide-10.jpg",
    title: "읽기 확장: Master-Replica 구조와 Replication Lag",
    subtitle:
      "Binlog/WAL 기반 비동기·반동기 복제 메커니즘, Read-Your-Own-Writes 정합성 깨짐 현상, 그리고 Spring `AbstractRoutingDataSource` 연동 시 주의할 점까지 다룬다.",
    readingMinutes: 9,
    coreQuestion:
      "게시글을 작성하고 '등록 완료' 응답을 받은 직후 목록 페이지로 리다이렉트했는데, 방금 내가 쓴 글이 안 보인다. DB 장애도 아닌데 왜 이런 일이 벌어질까?",
    conceptCards: [
      {
        label: "TOPOLOGY 01 · MASTER-REPLICA",
        title: "Single-Leader (Master-Replica) 복제",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "모든 쓰기는 단일 Master로 집중하고, 변경 로그(Binlog/WAL)를 여러 Read Replica로 흘려 읽기 트래픽을 분산합니다.",
        backendImpact:
          "읽기 비중이 80~90% 이상인 일반 웹 서비스에서 가장 가성비 있게 처리량을 늘리고 장애 시 Failover 대비까지 하는 표준 구조입니다.",
      },
      {
        label: "SYNC 02 · ASYNC vs SEMI-SYNC",
        title: "비동기(Async) vs 반동기(Semi-Sync) 복제",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "비동기는 Replica 확인 없이 즉시 커밋하고, 반동기는 최소 1대 Replica가 Relay Log에 받았음을 확인한 뒤 커밋을 마칩니다.",
        backendImpact:
          "비동기는 Master 폭사 시 최근 수십 ms~수 초 데이터가 유실될 수 있고, 반동기는 유실은 막지만 네트워크 RTT만큼 쓰기 지연이 증가합니다.",
      },
      {
        label: "ISSUE 03 · REPLICATION LAG",
        title: "Replication Lag (복제 지연)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Master에서 쓰기가 커밋된 시점과 Replica가 이를 적용 완료한 시점 사이의 시간 차(주로 수 ms ~ 심각 시 수십 초)입니다.",
        backendImpact:
          "대량 배치 INSERT나 Replica에서의 긴 조회 쿼리가 재생(Apply)을 막으면 Lag이 커져 '방금 쓴 글이 안 보이는' 버그가 터집니다.",
      },
      {
        label: "ROUTING 04 · READ-YOUR-WRITES",
        title: "Read-Your-Own-Writes 라우팅 전략",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "쓰기 직후의 필수 조회(예: 결제 완료 직후 주문서 확인)는 Master로 보내고, 일반 탐색·통계 조회만 Replica로 보냅니다.",
        backendImpact:
          "Spring `@Transactional(readOnly = true)` 분기 시, 트랜잭션 시작 전 커넥션을 미리 잡는 `LazyConnectionDataSourceProxy`가 필수입니다.",
      },
    ],
    comparisonTable: {
      title: "복제 방식 3가지 (비동기 · 반동기 · 동기) 트레이드오프",
      headers: ["복제 모드", "커밋 완료 조건", "쓰기 지연(Latency)", "Master 장애 시 데이터 유실", "실무 적합성"],
      rows: [
        ["비동기 (Async)", "Master 로컬 커밋 즉시 응답", "최소 (Master 디스크 시간만)", "발생 가능 (복제 전 데이터)", "일반 커뮤니티·조회 중심 서비스 기본값"],
        ["반동기 (Semi-Sync)", "최소 1대 Replica가 로그 수신(ACK) 후 응답", "중간 (+1 네트워크 RTT)", "사실상 없음 (최소 2곳 보관)", "금융·결제·주문 등 유실 불허 서비스"],
        ["완전 동기 (Sync)", "모든 Replica가 적용 완료 후 응답", "매우 높음 (가장 느린 노드 기준)", "없음", "Replica 1대만 느려져도 전체 쓰기 중단 (비권장)"],
      ],
    },
    kernelDeepDive: {
      title: "Replication Lag은 왜 발생하고 어떻게 증폭되는가",
      lead: "Replica는 보통 Master의 변경을 뒤따라 재실행하는데, 과거 단일 스레드 재생 구조나 대량 쓰기 배치 앞에서는 손쉽게 수십 초 이상 밀릴 수 있습니다.",
      points: [
        {
          title: "1. MySQL Multi-Threaded Replication(MTR)과 병목",
          detail:
            "Master에서는 수십 개 커넥션이 병렬로 쓰기를 실행하지만, Replica가 SQL 스레드를 1개만 쓰면(과거 기본값) 쓰기가 몰릴 때 Replica가 절대 따라잡지 못합니다. MySQL 8.0에서는 `binlog_transaction_dependency_tracking=WRITESET` 기반으로 서로 다른 행을 수정하는 트랜잭션들을 Replica에서도 병렬 적용해 Lag을 크게 줄입니다.",
        },
        {
          title: "2. Replication Lag 대응 4대 실무 패턴",
          detail:
            "① **중요 조회 Master 라우팅**: 글 작성 직후 상세 조회나 인증 토큰 확인은 Master로 보냅니다. ② **세션/LSN 기반 고정**: 사용자가 쓰기를 한 뒤 3~5초간 해당 유저의 읽기를 Master로 붙이거나(Sticky), LSN/GTID가 따라잡힌 Replica만 고릅니다. ③ **Replica Lag 모니터링 서킷**: Replica의 `Seconds_Behind_Master`가 임계치(예: 3초)를 넘으면 로드밸런서 풀에서 일시 제외합니다.",
        },
        {
          title: "3. `LazyConnectionDataSourceProxy`가 없으면 벌어지는 일",
          detail:
            "Spring은 기본적으로 `@Transactional`에 진입하는 순간(메서드 첫 줄 전) DB 커넥션을 먼저 얻어둡니다. 이때 `readOnly` 여부가 아직 라우팅 결정에 반영되지 않거나 불필요하게 Master 커넥션을 물고 있게 됩니다. 반드시 `LazyConnectionDataSourceProxy`로 실제 쿼리가 나가는 순간까지 커넥션 획득을 지연시켜야 Read/Write 분리가 정상 작동합니다.",
        },
      ],
    },
    codeExample: {
      title: "Spring Boot Read/Write 분리 라우팅과 LazyConnectionDataSourceProxy (Java)",
      language: "java",
      code: `@Configuration
public class DataSourceRoutingConfig {

    @Bean
    public DataSource routingDataSource(
            @Qualifier("masterDataSource") DataSource master,
            @Qualifier("replicaDataSource") DataSource replica) {

        AbstractRoutingDataSource router = new AbstractRoutingDataSource() {
            @Override
            protected Object determineCurrentLookupKey() {
                // 트랜잭션이 readOnly이면 Replica, 쓰기/기본 트랜잭션이면 Master 선택
                boolean isReadOnly = TransactionSynchronizationManager.isCurrentTransactionReadOnly();
                return isReadOnly ? "REPLICA" : "MASTER";
            }
        };
        router.setTargetDataSources(Map.of("MASTER", master, "REPLICA", replica));
        router.setDefaultTargetDataSource(master);
        return router;
    }

    // 핵심: 실제 첫 SQL 실행 직전까지 커넥션 획득을 늦춰 @Transactional(readOnly) 판별을 보장
    @Primary
    @Bean
    public DataSource dataSource(@Qualifier("routingDataSource") DataSource routingDataSource) {
        return new LazyConnectionDataSourceProxy(routingDataSource);
    }
}`,
      explanation:
        "주의할 점으로, 상위 `@Transactional`(readOnly=false) 메서드 안에서 하위 `@Transactional(readOnly=true)`를 호출하면 기존 Master 트랜잭션에 합류하므로 처음부터 끝까지 Master를 탑니다. 읽기 전용 API에는 컨트롤러/서비스 진입점부터 `readOnly=true`를 선언해야 합니다.",
    },
    realWorldSystems: {
      title: "프로덕션 환경의 복제 아키텍처 예시",
      headers: ["플랫폼 / 엔진", "복제 구조", "Lag 및 Failover 대응"],
      rows: [
        [
          "AWS Aurora (MySQL / PostgreSQL)",
          "컴퓨팅 노드와 공유 스토리지 분리 (6-way 쿼럼 스토리지)",
          "Binlog 재생 대신 공유 스토리지 페이지 메타데이터만 동기화해 Replication Lag을 보통 10~20ms 이내로 유지",
        ],
        [
          "MySQL Group Replication / InnoDB Cluster",
          "Paxos 기반 다중 노드 합의 복제",
          "자동 Failover 및 Split-Brain 방지 내장",
        ],
        [
          "PostgreSQL Streaming Replication",
          "WAL 바이트 스트림 직접 전송 + `hot_standby`",
          "`hot_standby_feedback = on`으로 Replica의 긴 조회 쿼리와 Master VACUUM 충돌 완화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Master-Replica 구조에서 모든 API의 쓰기 비중이 75%, 읽기 비중이 25%인 로그 수집 시스템이 느려지자 인프라 팀이 Read Replica를 2대에서 8대로 늘렸습니다. 성능이 개선될까요?",
        hint: "8대의 Replica가 받아서 처리해야 하는 복제 쓰기 트래픽의 총량을 생각해 보세요.",
        answer:
          "거의 개선되지 않거나 오히려 악화될 수 있습니다. 모든 쓰기는 결국 단일 Master가 100% 감당해야 하며, Replica를 8대로 늘리면 Master가 Binlog/WAL을 전송해야 할 대상만 4배 늘어 Master 네트워크·CPU 부담이 커집니다. 쓰기 병목은 Replica가 아니라 **샤딩, 비동기 버퍼링, 쓰기 최적화**로 풀어야 합니다.",
        backendTakeaway:
          "Read Replica는 오직 읽기 비중이 압도적으로 높은 워크로드에서만 수평 확장 수단이 됩니다.",
      },
      {
        question:
          "사용자가 프로필 닉네임을 수정(`POST /profile`)하자마자 바로 리다이렉트된 마이페이지 조회(`GET /profile`)에서 여전히 예전 닉네임이 2초간 노출됩니다. 가장 실용적인 해결 방법 2가지를 제시해 보세요.",
        hint: "백엔드 라우팅 방식과 프론트엔드/캐시/응답 데이터 활용 관점에서 접근해 보세요.",
        answer:
          "① **중요 직후 조회의 Master 라우팅**: `GET /profile`이나 수정 직후 일정 시간(예: 3초간 유저 세션 쿠키/Redis 플래그) 동안만 해당 유저의 읽기를 Master로 보냅니다. ② **응답 페이로드 재사용**: `POST /profile` 응답으로 최신 프로필 JSON을 내려주어 프론트엔드가 곧바로 `GET`을 다시 쏘지 않고 화면 상태를 갱신하도록 합니다.",
        backendTakeaway:
          "모든 `GET`을 무작정 Replica로 보내기보다, 비즈니스 중요도에 따라 'Replication Lag 몇 초를 허용할 수 없는 조회'를 구분해야 합니다.",
      },
    ],
    backToChapterId: "ch3-scale-out-sharding",
  },

  // ============================================================================
  // SLIDE 11 · 쓰기 한계 돌파: 파티셔닝과 수평 샤딩(Sharding)
  // ============================================================================
  {
    slug: "slide-11-partitioning-and-sharding",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 11,
    imagePath: "/images/cs-slides/stage-3/slide-11.jpg",
    title: "쓰기 한계 돌파: 파티셔닝과 수평 샤딩(Sharding)",
    subtitle:
      "단일 서버 내 논리 분할(Partitioning)과 여러 물리 노드로 쪼개는 수평 샤딩(Sharding)을 명확히 구분하고, 샤드 키 설계 기준과 분산 조인·글로벌 ID 생성 문제를 해결한다.",
    readingMinutes: 10,
    coreQuestion:
      "수직 확장(Scale-up)이 한계에 부딪혀 테이블을 여러 물리 DB 서버로 나누면(Sharding) 쓰기 성능은 올라가지만, 대신 개발자가 감당해야 할 고통(조인 불가, 분산 트랜잭션, 리밸런싱)은 무엇일까?",
    conceptCards: [
      {
        label: "LOCAL 01 · PARTITIONING",
        title: "테이블 파티셔닝 (단일 DB 내 분할)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "하나의 DB 인스턴스 안에서 거대한 테이블을 날짜(Range)나 해시 기준으로 여러 작은 물리 파일로 나눕니다.",
        backendImpact:
          "인덱스 깊이를 낮추고 오래된 로그를 `DELETE` 대신 `DROP PARTITION`으로 0.1초 만에 날릴 수 있지만, 단일 DB 서버 CPU/IOPS 한계는 그대로입니다.",
      },
      {
        label: "DISTRIBUTED 02 · SHARDING",
        title: "수평 샤딩 (Multi-Node Sharding)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "데이터를 샤드 키 기준으로 서로 다른 독립 DB 서버(Shard 0..N)에 분산 저장해 CPU·메모리·디스크·네트워크를 수평 확장합니다.",
        backendImpact:
          "단일 DB의 쓰기 한계를 돌파할 수 있지만, 크로스 샤드 JOIN과 분산 ACID 트랜잭션(2PC)이 사실상 불가능하거나 극도로 느려집니다.",
      },
      {
        label: "KEY 03 · SHARD KEY",
        title: "샤드 키 선정 & Hot Shard 방지",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "트래픽이 한 노드로 쏠리지 않도록 높은 카디널리티를 가지면서도, 주요 조회가 단일 샤드 안에서 끝나도록 키를 정합니다.",
        backendImpact:
          "샤드 키 없이 조회하면 모든 샤드에 쿼리를 뿌려 모으는 Scatter-Gather가 발생해 전체 시스템 처리량이 가장 느린 샤드에 묶입니다.",
      },
      {
        label: "ID GEN 04 · SNOWFLAKE",
        title: "전역 고유 ID 생성 (Snowflake / UUIDv7)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "샤드마다 `AUTO_INCREMENT`를 쓰면 ID가 충돌하므로 64비트 시간+노드ID+시퀀스(Snowflake) 등으로 전역 ID를 만듭니다.",
        backendImpact:
          "시간순 정렬이 가능해 각 샤드의 B+Tree 리프 끝단에 순차 삽입되면서도 샤드 간 ID 충돌이 발생하지 않습니다.",
      },
    ],
    comparisonTable: {
      title: "수직 분할 vs 파티셔닝 vs 수평 샤딩 비교",
      headers: ["구분", "수직 분할 (기능/도메인 분리)", "파티셔닝 (Range/Hash)", "수평 샤딩 (Sharding)"],
      rows: [
        ["물리 노드 수", "서비스/도메인별 DB 분리 (예: 유저 DB, 주문 DB)", "단일 DB 서버 내부 분할", "동일 스키마를 여러 물리 DB 노드에 복제 배치"],
        ["해결하는 병목", "도메인 간 부하 격리 · 장애 전파 차단", "인덱스 비대화 완화 · 과거 데이터 일괄 삭제", "단일 노드의 절대적 쓰기 TPS · 디스크 용량 한계"],
        ["JOIN / 트랜잭션", "서비스 간 API/이벤트로 대체", "단일 서버라 SQL JOIN·ACID 그대로 가능", "같은 샤드 키 내부만 가능 (크로스 샤드 불가)"],
        ["운영 복잡도", "낮음~중간", "낮음 (SQL 투명성 유지)", "매우 높음 (라우팅, 리밸런싱, 글로벌 인덱스)"],
      ],
    },
    kernelDeepDive: {
      title: "샤딩 도입 전 반드시 검토할 순서와 도입 후 마주치는 기술적 난제",
      lead: "엔지니어링 업계에서 '샤딩은 최후의 수단'이라고 부르는 이유는 한 번 샤딩하면 애플리케이션 복잡도가 수배로 뛰기 때문입니다.",
      points: [
        {
          title: "1. 샤딩 전 5단계 방어선 (Premature Sharding 금지)",
          detail:
            "① 쿼리/인덱스 튜닝 → ② Read Replica 분리 → ③ Redis/CDN 캐시 계층 도입 → ④ 무거운 비정형/로그 데이터를 NoSQL·S3로 이관 + 파티셔닝 아카이빙 → ⑤ 기능별 수직 DB 분리(유저/주문/정산). 이 5단계를 다 쓰고도 단일 마스터 쓰기 CPU나 디스크가 포화일 때 비로소 샤딩에 진입합니다.",
        },
        {
          title: "2. 크로스 샤드 조회와 글로벌 보조 인덱스(GSI) 문제",
          detail:
            "`user_id`로 샤딩된 주문 테이블에서 고객이 자기 주문을 볼 땐 단일 샤드만 치면 됩니다. 하지만 '이메일이나 전화번호로 주문 검색' 또는 '관리자 전체 최근 주문 목록'처럼 샤드 키가 없는 조회는 모든 샤드를 찌르는 Scatter-Gather가 필요합니다. 이를 피하려면 별도 검색 엔진(Elasticsearch)으로 비동기 색인하거나 매핑 테이블(`email → user_id`)을 따로 둡니다.",
        },
        {
          title: "3. Range 샤딩 vs Hash 샤딩의 결정적 트레이드오프",
          detail:
            "날짜나 `user_id` 범위(Range) 샤딩은 범위 스캔엔 좋지만 '오늘 날짜 샤드' 하나에만 모든 쓰기가 쏠리는 핫스팟을 만듭니다. 반대로 Hash 샤딩은 모든 샤드에 쓰기를 고르게 펴주지만 범위 조회가 여러 샤드로 흩어지고, 샤드 증설 시 데이터 재배치(Resharding) 전략이 정교해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "64비트 Snowflake 전역 ID 생성기 구조 (Go)",
      language: "go",
      code: `package idgen

import (
	"errors"
	"sync"
	"time"
)

// [1bit 부호(0)] [41bit 타임스탬프(ms)] [10bit 노드ID(0~1023)] [12bit 시퀀스(0~4095)]
const (
	epochMs     int64 = 1704067200000 // 2024-01-01 00:00:00 UTC
	nodeBits    uint8 = 10
	seqBits     uint8 = 12
	maxSeq      int64 = (1 << seqBits) - 1
	nodeShift   uint8 = seqBits
	timeShift   uint8 = nodeBits + seqBits
)

type Snowflake struct {
	mu       sync.Mutex
	lastTime int64
	nodeID   int64
	seq      int64
}

func (s *Snowflake) NextID() (int64, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	now := time.Now().UnixMilli()
	if now < s.lastTime {
		return 0, errors.New("clock moved backwards")
	}
	if now == s.lastTime {
		s.seq = (s.seq + 1) & maxSeq
		if s.seq == 0 {
			for now <= s.lastTime {
				now = time.Now().UnixMilli()
			}
		}
	} else {
		s.seq = 0
	}
	s.lastTime = now
	return ((now - epochMs) << timeShift) | (s.nodeID << nodeShift) | s.seq, nil
}`,
      explanation:
        "Snowflake ID는 8바이트 `BIGINT` 안에 시간 순서를 담아 B+Tree 쓰기 효율을 해치지 않으면서도, 중앙 DB 채번 병목 없이 초당 최대 409만 개의 고유 ID를 노드마다 독립 생성합니다.",
    },
    realWorldSystems: {
      title: "실무 대규모 샤딩 미들웨어 및 분산 SQL 솔루션",
      headers: ["솔루션", "아키텍처 방식", "특징"],
      rows: [
        [
          "Vitess (MySQL · YouTube/Slack)",
          "프록시(VTGate) + MySQL 샤드 클러스터",
          "애플리케이션엔 단일 MySQL처럼 보이게 하면서 무중단 Resharding과 커넥션 풀링 제공",
        ],
        [
          "Citus (PostgreSQL 확장)",
          "Coordinator + Worker 노드 분산 테이블",
          "PostgreSQL 네이티브 확장으로 참조 테이블 복제와 샤드 간 분산 조인 일부 지원",
        ],
        [
          "TiDB / CockroachDB (NewSQL)",
          "자동 Range 분할 + Raft 합의 기반 분산 스토리지",
          "개발자가 직접 샤드 키 라우팅을 짜지 않아도 스토리지 레벨에서 자동 분할·리밸런싱 수행",
        ],
        [
          "앱 레벨 샤딩 (Spring + Routing)",
          "서비스 코드 내 `shardKey % N` 또는 매핑 테이블",
          "중간 프록시 홉이 없어 지연은 최소지만, 리밸런싱·스키마 마이그레이션 부담이 큼",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "배달 서비스에서 주문 테이블을 샤딩할 때, 샤드 키를 `store_id`(가게 ID)로 잡은 경우와 `user_id`(고객 ID)로 잡은 경우 각각 어느 쪽에서 Hot Shard나 Scatter-Gather 문제가 터질까요?",
        hint: "대형 프랜차이즈 지점의 주문 집중도와 '고객의 내 주문 내역 조회' vs '사장님의 매장 주문 접수 조회'를 비교해 보세요.",
        answer:
          "`user_id`로 샤딩하면 고객의 주문 내역 조회는 빠르지만, 사장님 앱에서 매장 주문을 보려면 모든 샤드를 뒤져야(Scatter-Gather) 합니다. 반대로 `store_id`로 샤딩하면 매장 조회는 빠르지만, 초대형 인기 매장이나 대형 브랜드 이벤트 때 특정 `store_id`가 속한 샤드 하나에만 쓰기가 쏠리는 **Hot Shard**가 발생합니다.",
        backendTakeaway:
          "완벽한 샤드 키가 없다면 주 트랜잭션(예: `user_id` 기준)으로 샤딩하고, 반대 축 조회(사장님 주문 현황)는 CDC/Kafka로 별도 매장 전용 Read Model(CQRS)로 복제하는 패턴을 씁니다.",
      },
      {
        question:
          "100억 건이 쌓인 결제 로그 테이블에서 매달 10억 건씩 1년 지난 데이터를 삭제해야 합니다. 일반 `DELETE WHERE created_at < ...` 대신 월별 Range 파티셔닝을 도입해야 하는 이유는?",
        hint: "`DELETE`가 발생시키는 WAL/Undo Log 양과 인덱스 단편화, 그리고 `DROP PARTITION`의 동작 방식을 비교해 보세요.",
        answer:
          "10억 건을 `DELETE`하면 10억 건분의 Undo/Redo Log 기록, 락 경합, 인덱스 구멍(Fragmentation)으로 운영 DB가 마비됩니다. 반면 월별 Range 파티셔닝을 적용해 두면 `ALTER TABLE ... DROP PARTITION p202501` 한 줄로 해당 물리 파일만 OS에서 `unlink()`하므로 **밀리초~초 단위로 락 부하 없이 삭제**됩니다.",
        backendTakeaway:
          "보관 주기(Retention)가 정해진 모든 로그·이력성 테이블은 설계 단계부터 날짜 기반 파티셔닝을 기본으로 가져가는 것이 안전합니다.",
      },
    ],
    backToChapterId: "ch3-scale-out-sharding",
  },

  // ============================================================================
  // SLIDE 12 · Consistent Hashing과 가상 노드(Virtual Nodes)
  // ============================================================================
  {
    slug: "slide-12-consistent-hashing-virtual-nodes",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 12,
    imagePath: "/images/cs-slides/stage-3/slide-12.jpg",
    title: "Consistent Hashing과 가상 노드(Virtual Nodes)",
    subtitle:
      "`hash(key) % N` 모듈로 샤딩이 노드 증감 시 왜 대규모 캐시 미스·데이터 대이동을 부르는지 확인하고, Hash Ring과 가상 노드(VNodes)가 어떻게 1/N 수준 재배치와 균등 분산을 달성하는지 구현으로 이해한다.",
    readingMinutes: 9,
    coreQuestion:
      "캐시 서버나 DB 샤드가 4대에서 5대로 단 1대 늘어났을 뿐인데, 왜 기존 키의 80%가 엉뚱한 노드로 매핑되면서 캐시 히트율이 바닥을 치고 DB가 녹아내릴까?",
    conceptCards: [
      {
        label: "NAIVE 01 · MODULO",
        title: "단순 모듈로 해싱 (`hash(key) % N`)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "키의 해시값을 전체 노드 수 `N`으로 나눈 나머지로 노드를 결정하는 가장 단순한 분배 방식입니다.",
        backendImpact:
          "`N`이 4에서 5로 바뀌면 거의 모든 키(`(N-1)/N ≈ 80%`)의 목적지가 바뀌어 캐시 스탬피드나 대규모 데이터 마이그레이션을 유발합니다.",
      },
      {
        label: "RING 02 · CONSISTENT HASH",
        title: "Consistent Hash Ring (`0 ~ 2^32 - 1`)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "노드와 데이터 키를 동일한 원형 해시 공간에 배치하고, 키의 위치에서 **시계 방향으로 가장 먼저 만나는 노드**에 저장합니다.",
        backendImpact:
          "노드 1대가 추가/삭제되어도 그 노드 바로 앞 구간 키들만 인접 노드로 이동하므로, 전체 데이터의 평균 **`1/N`** 만 재배치됩니다.",
      },
      {
        label: "BALANCE 03 · VIRTUAL NODES",
        title: "가상 노드 (Virtual Nodes / VNodes)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "물리 노드 1개를 해시 링 위의 1점이 아니라 수십~수백 개의 가상 지점(`nodeA#0..nodeA#149`)으로 쪼개 골고루 뿌립니다.",
        backendImpact:
          "노드 수가 적을 때 생기는 심각한 데이터 쏠림(Skew)을 방지하고, 사양이 2배 좋은 서버엔 가상 노드를 2배 할당할 수 있습니다.",
      },
      {
        label: "ALT 04 · JUMP / RENDEZVOUS",
        title: "Jump Consistent Hash / Rendezvous Hashing",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "링 자료구조(`TreeMap`) 메모리 없이 수 줄의 계산만으로 `O(ln N)`에 균등 분산 + `1/N` 최소 이동을 구현합니다.",
        backendImpact:
          "임의 노드(중간 번호) 제거는 불편하지만, 클러스터 크기가 순차 증감하는 샤딩·파티션 환경에서는 압도적으로 가볍고 균일합니다.",
      },
    ],
    comparisonTable: {
      title: "해시 분배 알고리즘 3종 비교",
      headers: ["알고리즘", "노드 1대 증감 시 데이터 이동량", "분산 균등성(Skew)", "자료구조 / 시간 복잡도", "특징"],
      rows: [
        ["Modulo (`hash % N`)", "약 `(N-1)/N` (거의 전부 이동)", "높음", "O(1), 상태 없음", "노드 수가 절대 안 바뀔 때만 적합"],
        ["Consistent Hash + VNodes", "약 `1/N` (최소 이동)", "VNode 100~200개 이상 시 우수", "`TreeMap` 이진 탐색 O(log(N·V))", "임의 노드 추가·장애 제거에 유연, 가중치 부여 가능"],
        ["Jump Consistent Hash", "약 `1/N` (이론적 최적)", "매우 우수 (표준편차 최소)", "O(ln N), 메모리 사용 0", "임의 중간 노드 ID 삭제 불가 (뒤에서부터 축소 시 적합)"],
      ],
    },
    kernelDeepDive: {
      title: "Consistent Hashing이 분산 DB와 캐시에서 작동하는 디테일",
      lead: "단순히 원형 링에 노드를 올리는 것만으로는 실무에서 문제가 생깁니다. VNodes 개수, 복제본(Replication) 배치, 장애 전파 방지까지 고려해야 합니다.",
      points: [
        {
          title: "1. 가상 노드가 없으면 벌어지는 비대칭 쏠림과 연쇄 장애",
          detail:
            "물리 노드 3대만 링에 올리면 확률적으로 한 노드가 링의 60%를 차지하고 다른 노드는 10%만 맡는 극단적 Skew가 쉽게 나타납니다. 더욱 위험한 것은 장애 상황입니다. 노드 A가 죽으면 A의 모든 트래픽이 시계 방향 다음 노드 B 하나에만 통째로 쏠려 B까지 과부하로 도미노 사망합니다. VNode를 노드당 150~200개 뿌려두면 A의 부하가 나머지 여러 노드에 고르게 분산됩니다.",
        },
        {
          title: "2. Dynamo / Cassandra 스타일의 링 기반 복제(Replication)",
          detail:
            "분산 KV 스토어는 키의 기본 담당 노드(Coordinator)에서 시계 방향으로 링을 따라가며 서로 다른 **물리 노드(가능하면 다른 Rack/AZ)** N개를 골라 복제본을 저장합니다. VNode를 쓰기 때문에 링 위에서 같은 물리 노드의 다른 VNode를 중복 선택하지 않도록 물리 노드 ID를 건너뛰며 N개를 모읍니다.",
        },
        {
          title: "3. 캐시 vs 영구 DB에서의 리밸런싱 차이",
          detail:
            "Memcached 같은 순수 캐시 클러스터에서는 노드 추가 시 `1/N` 키가 미스 나고 새 노드에 새로 채워지면 끝입니다. 반면 **영구 DB 샤드**는 기존 노드에서 새 노드로 해당 링 구간(Range) 데이터를 백그라운드로 스트리밍 복사한 뒤 atomic하게 라우팅 테이블을 전환해야 데이터 유실이 없습니다.",
        },
      ],
    },
    codeExample: {
      title: "가상 노드(Virtual Nodes)를 적용한 Consistent Hash Ring 구현 (TypeScript)",
      language: "typescript",
      code: `import { createHash } from "node:crypto";

export class ConsistentHashRing {
  private readonly ring = new Map<number, string>();
  private sortedHashes: number[] = [];

  constructor(private readonly virtualNodes = 150) {}

  private hash(key: string): number {
    const digest = createHash("sha256").update(key).digest();
    return digest.readUInt32BE(0); // 0 ~ 2^32 - 1 공간
  }

  addNode(nodeId: string): void {
    for (let i = 0; i < this.virtualNodes; i++) {
      const h = this.hash(\`\${nodeId}#vnode-\${i}\`);
      this.ring.set(h, nodeId);
    }
    this.sortedHashes = Array.from(this.ring.keys()).sort((a, b) => a - b);
  }

  removeNode(nodeId: string): void {
    for (let i = 0; i < this.virtualNodes; i++) {
      this.ring.delete(this.hash(\`\${nodeId}#vnode-\${i}\`));
    }
    this.sortedHashes = Array.from(this.ring.keys()).sort((a, b) => a - b);
  }

  getNode(key: string): string {
    if (this.sortedHashes.length === 0) throw new Error("Empty hash ring");
    const target = this.hash(key);

    // 이진 탐색으로 target 이상인 첫 번째 시계 방향 노드 찾기
    let lo = 0;
    let hi = this.sortedHashes.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      if (this.sortedHashes[mid] >= target) hi = mid - 1;
      else lo = mid + 1;
    }
    const idx = lo < this.sortedHashes.length ? lo : 0; // 링 끝이면 0번으로 Wrap-around
    return this.ring.get(this.sortedHashes[idx])!;
  }
}`,
      explanation:
        "노드당 150개 이상의 가상 노드를 두고 이진 탐색(`O(log(N·V))`)으로 시계 방향 첫 노드를 찾으면, 노드 1대가 빠지거나 추가되어도 `1/N` 수준의 키만 이동하면서 부하 편차(표준편차)도 5~10% 이내로 줄어듭니다.",
    },
    realWorldSystems: {
      title: "실무 분산 시스템의 해시 링 활용 사례",
      headers: ["시스템", "분배 방식", "특징"],
      rows: [
        [
          "Amazon Dynamo / Apache Cassandra",
          "Consistent Hash Ring + VNodes (기본 16~256 토큰)",
          "단일 마스터 없이 모든 노드가 동등한 P2P 링 참여자 역할 수행",
        ],
        [
          "Redis Cluster",
          "고정 16,384 Hash Slot (`CRC16(key) % 16384`)",
          "무한 링 대신 16,384개 슬롯을 노드에 할당·이동시키는 방식으로 메타데이터(Gossip 비트맵 2KB) 단순화",
        ],
        [
          "Discord / Envoy Load Balancer",
          "Maglev / Ring Hash 로드 밸런싱",
          "같은 채팅방·세션 ID를 항상 같은 상태 보유(Stateful) 워커 서버로 라우팅해 인메모리 캐시 적중률 극대화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Consistent Hashing으로 구성된 10대의 Memcached 클러스터에서 1대가 장애로 빠졌습니다. 가상 노드 없이 물리 노드 10개만 링에 올렸을 때보다 노드당 가상 노드를 200개씩 올렸을 때 장애 내성(Fault Tolerance)이 훨씬 좋은 이유는 무엇일까요?",
        hint: "죽은 노드가 처리하던 트래픽을 누가 대신 떠안게 되는지 시계 방향 인접 노드 수를 비교해 보세요.",
        answer:
          "가상 노드가 없으면 죽은 노드 바로 다음 시계 방향의 **단 1개 노드**가 죽은 노드의 100% 트래픽을 혼자 떠안아 연쇄 장애(Cascading Failure)가 날 수 있습니다. 반면 가상 노드 200개를 골고루 뿌려두면, 죽은 노드의 200개 구간이 나머지 9개 노드에 약 1/9씩 골고루 흡수되어 과부하를 버틸 수 있습니다.",
        backendTakeaway:
          "가상 노드는 평상시 데이터 균등 분산(Skew 방지)뿐만 아니라 장애 시 부하 재분배(Blast Radius 분산)에서도 결정적인 역할을 합니다.",
      },
      {
        question:
          "Redis Cluster는 왜 Consistent Hash Ring처럼 2^32 공간에 키를 자유롭게 매핑하지 않고 굳이 `16,384`개의 고정 Hash Slot 방식을 택했을까요?",
        hint: "Redis Cluster 노드들이 서로의 상태를 Gossip 프로토콜로 주고받을 때 패킷 크기와 슬롯 마이그레이션 관리를 생각해 보세요.",
        answer:
          "16,384개 슬롯은 노드당 단 `2KB`(16,384 bits)짜리 비트맵 하나로 표현할 수 있어, 클러스터 노드들이 수초마다 주고받는 Gossip 하트비트 패킷에 전체 슬롯 소유권 정보를 실어도 네트워크 부담이 적습니다. 또한 키를 하나씩 옮기는 대신 슬롯 단위로 상태를 추적해 마이그레이션 구현이 단순해집니다.",
        backendTakeaway:
          "분산 시스템 설계에서는 이론적 무한 링보다 '고정 버킷(Slot/VBucket) + 동적 노드 매핑 테이블' 방식이 운영·이관 자동화에 더 유리할 때가 많습니다.",
      },
    ],
    backToChapterId: "ch3-scale-out-sharding",
  },

  // ============================================================================
  // SLIDE 13 · CAP 정리, PACELC, 그리고 Quorum (W + R > N)
  // ============================================================================
  {
    slug: "slide-13-cap-pacelc-quorum",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 13,
    imagePath: "/images/cs-slides/stage-3/slide-13.jpg",
    title: "CAP 정리, PACELC, 그리고 Quorum (W + R > N)",
    subtitle:
      "네트워크 분할(P) 상황에서 CP vs AP 선택의 본질, 평상시(Else) 지연과 일관성 트레이드오프를 짚어주는 PACELC 모델, 그리고 정족수(W+R>N)와 Sloppy Quorum의 실무 함정을 해부한다.",
    readingMinutes: 10,
    coreQuestion:
      "네트워크는 언제든 끊길 수 있으므로 분산 DB는 'CA'가 될 수 없다. 그렇다면 CP와 AP 중 무엇을 택해야 하며, 정족수 `W + R > N`을 맞추면 정말 어떤 상황에서도 최신 값을 읽을 수 있을까?",
    conceptCards: [
      {
        label: "THEOREM 01 · CAP",
        title: "CAP 정리 (Consistency · Availability · Partition Tolerance)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "네트워크 단절(P) 발생 시, 모든 노드가 동일한 최신 값을 주거나(CP: 일부 에러 반환) 오래된 값이라도 응답을 주거나(AP) 둘 중 하나를 택해야 합니다.",
        backendImpact:
          "실제 분산 환경에서 네트워크 분할(P)은 피할 수 없으므로, 장애 시 에러(503)를 낼지(CP) 잠정 불일치를 감수할지(AP)를 도메인별로 정해야 합니다.",
      },
      {
        label: "REALITY 02 · PACELC",
        title: "PACELC (장애 시 P + 평상시 E)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "분할(P) 시엔 A vs C를 고르고, **평상시(Else, 네트워크 정상일 때)**에는 지연 시간(Latency) vs 일관성(Consistency)을 고른다는 현실적 모델입니다.",
        backendImpact:
          "멀티 리전 서비스에서 서울과 버지니아 간 동시 일관성(PC/EC)을 고집하면 평상시에도 매 쓰기마다 150ms+ RTT를 치러야 합니다.",
      },
      {
        label: "MATH 03 · QUORUM",
        title: "Quorum 합의 (`W + R > N`)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "복제본 N개 중 W개에 쓰기 성공, R개에서 읽기 성공을 요구해 두 집합이 최소 1개 이상 겹치도록 보장하는 공식입니다.",
        backendImpact:
          "`N=3, W=2, R=2` 설정 시 노드 1대가 죽어도 읽기·쓰기가 모두 가능하면서 최신 버전을 판별할 수 있습니다.",
      },
      {
        label: "CONFLICT 04 · READ REPAIR",
        title: "Read Repair & Sloppy Quorum 주의점",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "읽기 참여 노드들끼리 버전이 다르면 최신 버전을 클라이언트에 주면서 뒤처진 노드를 백그라운드 복구(Read Repair)합니다.",
        backendImpact:
          "원래 담당 노드가 죽어 임시 노드에 쓰는 Sloppy Quorum(Hinted Handoff)이 켜지면 `W+R>N`이어도 일시적으로 옛 값을 읽을 수 있습니다.",
      },
    ],
    comparisonTable: {
      title: "PACELC 분류로 보는 대표 데이터베이스 성격 비교",
      headers: ["데이터베이스", "PACELC 분류", "분할(P) 시 선택", "평상시(E) 선택", "적합 도메인"],
      rows: [
        ["Google Spanner / CockroachDB / ZooKeeper", "PC / EC", "Consistency (소수 파티션 쓰기 차단)", "Consistency (합의 지연 감수)", "계좌 원장, 분산 락, 메타데이터"],
        ["Cassandra / DynamoDB (기본) / Riak", "PA / EL", "Availability (어느 노드든 응답)", "Latency (최소 지연 우선)", "장바구니, 조회수, 세션, IoT"],
        ["MongoDB (기본 Replica Set)", "PA / EC (설정 따라 PC/EC)", "투표 과반으로 새 Primary 선출", "Primary 단일 쓰기·읽기 일관성", "범용 문서형 서비스"],
        ["DynamoDB (Strongly Consistent Read 옵션)", "튜닝 가능 (PA / EC)", "가용성 우선 가능", "요청별로 `R` 비용 내고 일관성 선택", "혼합 워크로드"],
      ],
    },
    kernelDeepDive: {
      title: "정족수(Quorum)가 만능이 아닌 이유와 벡터 시계/타임스탬프 충돌",
      lead: "단순히 `W + R > N` 공식을 맞췄다고 해서 RDBMS처럼 완벽한 직렬화 일관성이 자동으로 따라오는 것은 아닙니다.",
      points: [
        {
          title: "1. `W + R > N`에서도 낡은 값을 읽거나 쓰기가 꼬이는 경우",
          detail:
            "동시에 두 클라이언트가 같은 키를 쓸 때 네트워크 지연 순서가 어긋나면, 노드마다 서로 다른 값을 '최신'으로 착각할 수 있습니다(Last-Write-Wins, LWW는 서버 간 NTP 시계 오차에 취약). 또한 노드 2대가 죽어 `W=2`를 못 채울 때 가용성을 살리려고 링 밖의 임시 노드에 대신 저장하는 **Sloppy Quorum**을 켜면, 기존 `R=2` 조회 집합과 겹치지 않아 구버전을 읽게 됩니다.",
        },
        {
          title: "2. 리전 간 물리적 빛의 속도 한계 (PACELC의 E)",
          detail:
            "서울에서 미국 동부(버지니아)까지 광케이블 왕복 지연(RTT)은 물리적으로 약 140~180ms입니다. 만약 글로벌 서비스가 모든 사용자 쓰기에 대해 한국·미국·유럽 리전 간 강한 일관성(EC) 합의를 요구하면 모든 API가 최소 200ms 이상 걸립니다. 그래서 실무에서는 보통 유저의 홈 리전을 정해 리전 내부에서만 강한 일관성을 쓰고 리전 간에는 비동기(EL) 복제하는 방식을 택합니다.",
        },
        {
          title: "3. Cassandra의 Tunable Consistency 예시 (`LOCAL_QUORUM`)",
          detail:
            "멀티 데이터센터 Cassandra 운영 시 `ALL`이나 글로벌 `QUORUM`을 쓰면 타 대륙 네트워크가 흔들릴 때 전체 서비스가 멈춥니다. 따라서 **`LOCAL_QUORUM`**으로 현재 데이터센터(DC) 내부 노드 과반만 확인하고 응답한 뒤, 다른 DC로는 백그라운드 비동기 복제를 보내 지연과 가용성을 동시에 챙깁니다.",
        },
      ],
    },
    codeExample: {
      title: "Quorum(W=2, R=2, N=3) 최신 버전 병합 및 Read Repair 시뮬레이션 (Go)",
      language: "go",
      code: `package quorum

import (
	"context"
	"errors"
)

type VersionedValue struct {
	Value   string
	Version int64 // Lamport Timestamp 또는 Monotonic Version
}

type NodeClient interface {
	Get(ctx context.Context, key string) (VersionedValue, error)
	Put(ctx context.Context, key string, val VersionedValue) error
}

// QuorumRead: N개 복제본 중 최소 R개 응답을 모아 가장 높은 Version 선택 + 뒤처진 노드 Read Repair
func QuorumRead(ctx context.Context, nodes []NodeClient, R int, key string) (VersionedValue, error) {
	type res struct {
		idx int
		val VersionedValue
		err error
	}
	ch := make(chan res, len(nodes))
	for i, n := range nodes {
		go func(idx int, client NodeClient) {
			v, err := client.Get(ctx, key)
			ch <- res{idx: idx, val: v, err: err}
		}(i, n)
	}

	var successes []res
	for range nodes {
		r := <-ch
		if r.err == nil {
			successes = append(successes, r)
		}
		if len(successes) >= R {
			break // R개 확보되면 즉시 다음 단계로 (Tail Latency 방어)
		}
	}
	if len(successes) < R {
		return VersionedValue{}, errors.New("quorum not reached")
	}

	latest := successes[0].val
	for _, s := range successes[1:] {
		if s.val.Version > latest.Version {
			latest = s.val
		}
	}
	// 비동기로 뒤처진 노드에 최신 값 덮어쓰기 (Read Repair)
	for _, s := range successes {
		if s.val.Version < latest.Version {
			go nodes[s.idx].Put(context.Background(), key, latest)
		}
	}
	return latest, nil
}`,
      explanation:
        "읽기 정족수 `R`을 채웠을 때 먼저 도착한 `R`개 응답만 기다리고 느린 나머지 노드는 기다리지 않는 전략(Tail-at-Scale 완화)과, 버전이 뒤처진 노드를 비동기로 고치는 Read Repair의 핵심 로직을 보여줍니다.",
    },
    realWorldSystems: {
      title: "실무 분산 저장소들의 일관성 튜닝 옵션",
      headers: ["시스템", "일관성 제어 옵션", "실무 선택 가이드"],
      rows: [
        [
          "Amazon DynamoDB",
          "Eventual Read(기본) vs `ConsistentRead=true`",
          "일반 조회는 2배 저렴하고 빠른 Eventual Read, 결제 상태 검증 등 직후 확인만 `ConsistentRead=true`",
        ],
        [
          "Apache Cassandra",
          "`ONE`, `QUORUM`, `LOCAL_QUORUM`, `ALL`",
          "대부분 `W=LOCAL_QUORUM, R=LOCAL_QUORUM`으로 DC 장애 격리 + 정합성 균형 유지",
        ],
        [
          "etcd / Consul (K8s 컨트롤 플레인)",
          "Raft 합의 (`Linearizable` 기본)",
          "분산 락·리더 선출·클러스터 설정은 절대 가용성보다 일관성(CP)을 우선",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "복제본이 5개(`N = 5`)인 분산 KV 저장소에서 쓰기가 극도로 빈번하고 읽기는 가끔 발생하며, 어떤 상황에서도 최신 데이터를 읽어야 합니다. `W`와 `R`을 어떻게 설정하는 것이 가장 합리적일까요?",
        hint: "`W + R > 5`를 만족하면서 `W`를 작게, `R`을 크게 가져가는 조합과 노드 장애 허용 개수를 계산해 보세요.",
        answer:
          "`W = 2, R = 4` (또는 `W = 1, R = 5`)로 설정합니다. `W = 2, R = 4`면 `2 + 4 = 6 > 5`로 최신 값 보장이 되고, 쓰기는 5대 중 2대 응답만 받으면 끝나 매우 빠르며 최대 3대 장애 시에도 쓰기가 살아납니다(단, 2대 이상 죽으면 `R=4` 읽기는 불가합니다).",
        backendTakeaway:
          "정족수 `W`와 `R`의 비율을 조절하면 하드웨어 증설 없이도 서비스 성격(Write-heavy vs Read-heavy)에 맞춰 지연과 내구성을 튜닝할 수 있습니다.",
      },
      {
        question:
          "장바구니 서비스가 CAP의 AP(또는 PACELC의 PA/EL) 모델을 택해 네트워크 단절 중에도 양쪽 파티션에서 모두 상품 담기를 허용했습니다. 이후 네트워크가 복구되었을 때, 두 파티션에 서로 다른 장바구니 상태가 생겼다면 어떻게 합쳐야 할까요?",
        hint: "LWW(마지막 타임스탬프 승리)로 덮어쓰면 사용자가 담은 물건 하나가 증발할 수 있습니다.",
        answer:
          "LWW(Last-Write-Wins)로 덮어쓰면 한쪽에서 담은 상품이 사라지므로 사용자 불만이 큽니다. 대신 Amazon Dynamo 논문처럼 두 충돌 버전(Sibling)을 모두 보존해 클라이언트가 합집합으로 병합(Merge)하거나, **CRDT(Conflict-free Replicated Data Type, 예: OR-Set)** 자료구조로 자동 병합하는 것이 정석입니다.",
        backendTakeaway:
          "AP 시스템을 쓰기로 결정했다면 '충돌이 난 뒤 어떻게 병합할 것인가(Merge Policy)'까지 반드시 도메인 규칙으로 설계해야 합니다.",
      },
    ],
    backToChapterId: "ch4-cap-quorum-bridge",
  },

  // ============================================================================
  // SLIDE 14 · Stage 3 → Stage 4 연결: 단일 DB를 넘어 분산 캐시와 이벤트로
  // ============================================================================
  {
    slug: "slide-14-stage3-to-stage4-bridge",
    stageSlug: "stage-3-database",
    stageTitle: "Stage 3 · Database Internals",
    slideNumber: 14,
    imagePath: "/images/cs-slides/stage-3/slide-14.jpg",
    title: "Stage 3 → Stage 4 연결: 단일 DB를 넘어 분산 캐시와 이벤트로",
    subtitle:
      "디스크 영속성 기반 DB 튜닝의 물리적 한계를 짚고, 앞단의 다계층 캐시(Redis)와 서비스 간 비동기 결합(Transactional Outbox · CDC · Saga)으로 확장되는 Stage 4 아키텍처를 조망한다.",
    readingMinutes: 8,
    coreQuestion:
      "B+Tree 인덱스와 MVCC, 샤딩까지 DB 내부를 극한으로 튜닝해도 왜 아키텍처는 결국 앞단에 Redis를 세우고 뒤편에 Kafka(Outbox + CDC)를 붙이는 방향으로 진화할까?",
    conceptCards: [
      {
        label: "CACHE 01 · REDIS FRONT",
        title: "인메모리 다계층 캐시 (Look-aside / Write-through)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "디스크·MVCC·락 비용이 드는 DB 앞단에 로컬 캐시(Caffeine)와 분산 캐시(Redis)를 두어 반복 읽기 트래픽을 흡수합니다.",
        backendImpact:
          "DB 부하를 90% 이상 덜어주지만, Cache Stampede(만료 순간 DB 폭주)와 DB-캐시 간 정합성 불일치 관리가 새 과제로 등장합니다.",
      },
      {
        label: "EVENT 02 · OUTBOX + CDC",
        title: "Transactional Outbox & CDC (Debezium)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "비즈니스 테이블과 `outbox` 이벤트 테이블을 **단일 DB 트랜잭션**으로 묶어 저장한 뒤, Binlog/WAL CDC로 Kafka에 발행합니다.",
        backendImpact:
          "'DB는 커밋됐는데 Kafka 발행이 실패하는' 이중 쓰기(Dual Write) 유실 문제를 원천 제거해 마이크로서비스 간 정합성을 지킵니다.",
      },
      {
        label: "WORKFLOW 03 · SAGA",
        title: "분산 트랜잭션과 Saga 보상 패턴",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "2PC(Two-Phase Commit)의 긴 락 블로킹 대신, 각 서비스의 로컬 트랜잭션을 이벤트로 이어가고 실패 시 보상 트랜잭션을 실행합니다.",
        backendImpact:
          "최종 일관성(Eventual Consistency)을 수용하는 대신 서비스 간 가용성과 처리량을 확보하는 대규모 MSA의 표준 패턴입니다.",
      },
      {
        label: "RESILIENCE 04 · OBSERVABILITY",
        title: "회복탄력성(Circuit Breaker)과 OpenTelemetry",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "DB나 외부 서비스가 느려질 때 빠르게 차단(Fail-Fast)하고, 분산 추적(`trace_id`)으로 어느 홉에서 지연이 생겼는지 가시화합니다.",
        backendImpact:
          "병목 지점을 감이 아니라 트레이스 스팬(Span)과 메트릭으로 정확히 특정해 장애 복구 시간(MTTR)을 단축합니다.",
      },
    ],
    comparisonTable: {
      title: "DB 중심 모놀리스(Stage 3) vs 캐시·이벤트 분산 아키텍처(Stage 4)",
      headers: ["아키텍처 관점", "Stage 3 (단일/샤딩 DB 최적화)", "Stage 4 (분산 캐시 + 이벤트 + 회복탄력성)"],
      rows: [
        ["읽기 병목 해법", "커버링 인덱스, Buffer Pool, Read Replica", "로컬 캐시(L1) + Redis(L2) + CDN으로 DB 도달률 최소화"],
        ["일관성 모델", "단일 DB 내 강한 ACID · MVCC · 락", "Outbox + CDC + Saga 기반 최종 일관성(Eventual Consistency)"],
        ["서비스 간 결합", "외래키(FK) · 조인 · 2PC 동기 결합", "Kafka 비동기 이벤트로 결합도 해제 및 스파이크 버퍼링"],
        ["장애 전파 방지", "커넥션 풀 · Lock Timeout 관리", "Circuit Breaker · Bulkhead · Rate Limiter · Dead Letter Queue"],
      ],
    },
    kernelDeepDive: {
      title: "이중 쓰기(Dual Write) 문제: Stage 3의 WAL이 Stage 4의 Outbox로 이어지는 원리",
      lead: "DB 내부에서 WAL(Binlog)로 데이터와 로그의 일관성을 지켰듯, 분산 시스템에서도 DB와 메시지 브로커 사이의 일관성을 지키는 원리는 놀랍도록 닮아 있습니다.",
      points: [
        {
          title: "1. 절대 하면 안 되는 이중 쓰기(Dual Write) 실수",
          detail:
            "주문 서비스가 `@Transactional` 안에서 `orderRepository.save()`를 한 뒤 `kafkaTemplate.send()`를 호출하면 두 가지 버그가 납니다. ① Kafka는 성공했는데 마지막 DB 커밋이 데드락으로 롤백되면 존재하지 않는 주문의 결제 이벤트가 날아갑니다. ② 반대로 DB는 커밋됐는데 그 찰나에 Kafka 브로커가 잠깐 흔들리면 주문은 생성됐는데 배송 이벤트가 영원히 사라집니다.",
        },
        {
          title: "2. Transactional Outbox + WAL 기반 CDC의 우아한 해결",
          detail:
            "같은 로컬 DB 트랜잭션 안에 `orders` 테이블 INSERT와 `outbox_events` 테이블 INSERT를 함께 커밋합니다. 그러면 **Stage 3에서 배운 로컬 ACID**가 둘의 원자성을 100% 보장합니다. 이후 Debezium 같은 CDC(Change Data Capture) 커넥터가 Stage 3의 **Binlog / WAL 스트림**을 꼬박꼬박 읽어 Kafka로 밀어주며, 컨슈머는 `event_id` 멱등성(Idempotency) 체크로 중복만 걸러내면 At-least-once 전달이 완성됩니다.",
        },
        {
          title: "3. Stage 4 학습 로드맵 미리보기",
          detail:
            "이제 우리는 단일 서버 DB 내부(Page, B+Tree, MVCC, Lock, Replication, Sharding)를 마스터했습니다. Stage 4에서는 이 견고한 DB를 지키기 위해 ① Redis 캐시 전략과 스탬피드 방어, ② Kafka & Outbox 기반 비동기 아키텍처, ③ Circuit Breaker·Timeout·Retry 격리 설계, ④ OpenTelemetry 분산 추적까지 분산 시스템의 실전 무기를 완성합니다.",
        },
      ],
    },
    codeExample: {
      title: "이중 쓰기 유실 없는 Transactional Outbox 패턴 (Java / Spring)",
      language: "java",
      code: `@Service
public class OrderPlacementService {
    private final OrderRepository orderRepository;
    private final OutboxEventRepository outboxRepository;
    private final ObjectMapper objectMapper;

    // 핵심: Kafka를 직접 호출하지 않고, 같은 DB 트랜잭션 안에 Outbox 레코드만 함께 커밋!
    @Transactional
    public Long placeOrder(PlaceOrderCommand cmd) {
        Order order = orderRepository.save(Order.create(cmd.userId(), cmd.amount()));

        OutboxEvent event = OutboxEvent.builder()
            .eventId(UUID.randomUUID().toString())
            .aggregateType("ORDER")
            .aggregateId(order.getId().toString())
            .eventType("ORDER_CREATED")
            .payload(toJson(new OrderCreatedPayload(order.getId(), cmd.userId(), cmd.amount())))
            .build();

        // 이 INSERT 기록은 DB Binlog/WAL에 남아 Debezium CDC가 안전하게 Kafka로 중계함
        outboxRepository.save(event);
        return order.getId();
    }

    private String toJson(Object obj) {
        try { return objectMapper.writeValueAsString(obj); }
        catch (JsonProcessingException e) { throw new UncheckedIOException(e); }
    }
}`,
      explanation:
        "애플리케이션 코드에서 DB와 Kafka를 동시에 맞추려는 2PC를 포기하고, 로컬 DB의 ACID 트랜잭션 + Binlog(WAL) 스트리밍(CDC)을 연결 다리로 삼는 것이 현대 분산 백엔드의 정석입니다.",
    },
    realWorldSystems: {
      title: "Stage 4로 이어지는 실무 대규모 아키텍처 조합",
      headers: ["아키텍처 패턴", "핵심 컴포넌트", "해결하는 문제"],
      rows: [
        [
          "Multi-Tier Caching",
          "Caffeine (L1) + Redis Cluster (L2)",
          "DB 읽기 부하 절감 및 인기 키 Hot-Key 트래픽 흡수",
        ],
        [
          "Event-Driven / CQRS",
          "MySQL Binlog + Debezium + Kafka + Elasticsearch",
          "원본 쓰기 DB(OLTP)와 검색·통계 조회 DB의 물리적 분리 및 이중 쓰기 방지",
        ],
        [
          "Resilience Mesh",
          "Resilience4j Circuit Breaker + OpenTelemetry",
          "하위 DB/API 장애가 상위 API 스레드 풀 고갈로 번지는 연쇄 장애 차단",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 완료 후 주문 DB를 `PAID`로 업데이트하고 Kafka에 `PaymentCompleted` 이벤트를 발행해야 합니다. 왜 `@Transactional` 메서드 맨 마지막 줄에 `kafkaTemplate.send().get()`을 넣는 방식으로는 완벽한 정합성을 보장할 수 없을까요?",
        hint: "Kafka 전송이 성공한 직후 DB 커밋 시점에 네트워크가 끊기거나, 반대로 DB 커밋 직후 앱 서버가 OOM으로 죽는 두 가지 찰나를 따져 보세요.",
        answer:
          "두 시스템은 하나의 원자적 트랜잭션으로 묶여 있지 않습니다. `kafkaTemplate.send()`가 성공한 직후 DB `COMMIT`에서 데드락·네트워크 오류로 롤백되면 '가짜 결제 완료 이벤트'가 발행됩니다. 반대로 순서를 바꿔 커밋 후 발행을 해도, 커밋 직후 서버가 죽거나 Kafka가 일시 다운되면 이벤트가 영구 유실됩니다.",
        backendTakeaway:
          "이중 쓰기(Dual Write)는 Outbox 테이블을 같은 DB 트랜잭션에 묶고 Polling 또는 CDC로 발행한 뒤, 컨슈머에서 멱등성을 보장해야만 안전하게 풀립니다.",
      },
      {
        question:
          "DB 앞단에 Redis 캐시를 붙여 응답 속도를 50ms에서 2ms로 줄였는데, 인기 상품 캐시의 TTL 10분이 만료되는 정각마다 DB CPU가 순간 100%로 치솟는 장애가 반복됩니다. Stage 4에서 어떤 방식으로 이를 막을까요?",
        hint: "캐시 키 하나가 비는 순간 수천 개의 요청이 동시에 DB로 몰리는 Cache Stampede(Thundering Herd) 현상입니다.",
        answer:
          "만료 순간 수천 개 요청이 동시에 캐시 미스를 겪고 DB로 돌진하는 **Cache Stampede**입니다. 이를 막기 위해 ① TTL에 무작위 **Jitter**를 섞어 동시 만료를 흩뿌리거나, ② 확률적 조기 갱신(PER) 또는 단일 스레드만 DB를 조회하게 하는 **Mutex/Singleflight 락**을 적용합니다.",
        backendTakeaway:
          "캐시는 평상시 DB를 숨겨주지만, 만료·장애 시 한 번에 DB를 덮치는 양날의 검이므로 Stampede 방어 설계가 필수입니다.",
      },
    ],
    backToChapterId: "ch4-cap-quorum-bridge",
  },
];
