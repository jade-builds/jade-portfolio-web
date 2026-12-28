import type { StudyTopicDetail } from "@/content/study-hub/types";

export const STAGE3_CS_TOPICS: StudyTopicDetail[] = [
  {
    slug: "db-btree-index-execution-plan",
    stageId: "stage3-database",
    title: "B+Tree 인덱스의 물리 구조, 커버링 인덱스와 실행 계획(`EXPLAIN`)",
    subtitle:
      "디스크 페이지(16KB)·클러스터드 vs 세컨더리 인덱스·인덱스 컨디션 푸시다운(ICP)과 쿼리 옵티마이저 해석까지",
    updatedAt: "2026-12-28",
    estimatedMinutes: 45,
    summaryPoints: [
      {
        label: "B+Tree의 높은 팬아웃과 범위 스캔",
        text: "InnoDB의 B+Tree는 루트/브랜치 노드에 키와 포인터만 저장해 **높이를 3~4단계로 낮게(수천만 건 수용)** 유지하고, 실제 데이터(또는 PK)를 **이중 연결 리스트로 이어진 리프 페이지(16KB)**에 정렬 보관해 동등·범위 조회를 모두 가속합니다.",
      },
      {
        label: "클러스터드 인덱스 vs 세컨더리 인덱스",
        text: "InnoDB 테이블 자체가 PK 순 정렬 B+Tree인 **클러스터드 인덱스**이며, 세컨더리 인덱스는 리프에 물리 주소 대신 **PK 값**을 저장하므로 커버링 인덱스가 아니면 추가 PK B+Tree 탐색(**Double Lookup**)이 발생합니다.",
      },
      {
        label: "커버링 인덱스와 `EXPLAIN` 최적화",
        text: "쿼리에 필요한 컬럼을 모두 인덱스에 포함해 데이터 페이지 접근을 생략하는 **커버링 인덱스(`Using index`)**와, `EXPLAIN`의 `type`(`const`→`ref`→`range`→`ALL`)·`rows`·`Extra` 해석이 튜닝의 핵심입니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "bplustree-clustered-secondary",
        term: "B+Tree 물리 구조와 Clustered vs Secondary Index",
        englishTerm: "B+Tree Page Layout & Clustered Index",
        oneLineDef:
          "디스크 블록(Page) 단위 I/O를 최소화하기 위해 분기 계수를 극대화하고 리프 노드에만 데이터(또는 PK)를 순차 연결한 균형 탐색 트리입니다.",
        whyItExists:
          "이진 탐색 트리(BST)나 AVL/Red-Black 트리는 노드당 분기가 2개뿐이라 수천만 건 시 트리 높이가 25를 넘어 수십 번의 랜덤 디스크 I/O를 일으키는 문제를 해결하기 위함입니다.",
        howItWorks: [
          "**B-Tree vs B+Tree**: B-Tree는 내부 노드에도 데이터를 담아 한 페이지에 들어가는 키 수가 줄어들어 트리가 깊어집니다. B+Tree는 내부 노드에 `(Key, Child Page Pointer)`만 두고 리프 노드끼리 `Prev/Next` 포인터로 연결해 **범위(`BETWEEN`, `>`, `ORDER BY`) 스캔** 시 상단 노드를 다시 탈 필요가 없습니다.",
          "**InnoDB 16KB 페이지 & 높이와 수용량**: 16KB 페이지에 `BIGINT` 키(8B)+포인터(6B) 기준 약 1,000개 이상 분기가 가능하므로 높이 3~4레벨만으로 수억 건을 3~4번 페이지 접근(루트/브랜치는 Buffer Pool 상주)으로 찾습니다.",
          "**클러스터드 인덱스(PK)**: 실제 행 데이터 전체가 PK 순서대로 리프 페이지에 저장됩니다. 따라서 순차 PK(`AUTO_INCREMENT`) INSERT는 마지막 페이지에 추가되지만, 무작위 UUIDv4 PK는 임의 리프 페이지 중간 삽입과 **Page Split**·버퍼 풀 단편화를 일으킵니다.",
          "**세컨더리 인덱스의 Double Lookup**: 보조 인덱스 리프에는 행의 물리 오프셋이 아니라 PK가 저장됩니다(PK 변경·페이지 분할 시 모든 보조 인덱스를 고치지 않기 위함). 따라서 `SELECT *` 시 보조 인덱스 탐색 후 PK 트리를 한 번 더 타는 랜덤 I/O가 발생합니다.",
        ],
        comparison: {
          title: "클러스터드 인덱스 vs 세컨더리 인덱스 vs 해시 인덱스",
          headers: ["인덱스 유형", "리프 저장 내용 및 구조", "강점 및 주의사항"],
          rows: [
            ["클러스터드 (InnoDB PK)", "PK 정렬 B+Tree 리프에 전체 Row 데이터 저장", "PK 범위/단건 조회 최강; 무작위 PK 시 Page Split 발생"],
            ["세컨더리 (보조 인덱스)", "인덱스 컬럼 + PK 값 저장 (테이블당 복수 가능)", "Double Lookup 발생; PK 크기가 작을수록 유리"],
            ["해시 인덱스 (Adaptive/Hash)", "해시 버킷 매핑 O(1)", "동등(`=`) 비교만 가능; 범위/정렬(`ORDER BY`) 불가"],
          ],
        },
        mentalModel:
          "클러스터드 인덱스는 가나다순으로 책 자체를 꽂아둔 서가이고, 세컨더리 인덱스는 저자명 색인표(책 위치 대신 'ISBN=PK'만 적혀 있어 다시 서가를 찾아야 함)입니다.",
      },
      {
        id: "covering-icp-explain",
        term: "커버링 인덱스, ICP와 `EXPLAIN` 실행 계획",
        englishTerm: "Covering Index, Index Condition Pushdown & Execution Plan",
        oneLineDef:
          "인덱스만으로 쿼리를 완결하거나 스토리지 엔진 단에서 선필터링해 랜덤 I/O를 줄이고, 옵티마이저가 고른 접근 경로(`EXPLAIN`)를 검증하는 기법입니다.",
        whyItExists:
          "인덱스를 탔더라도 결과 건수가 테이블 전체의 20~25%를 넘거나 불필요한 랜덤 테이블 룩업(Double Lookup)이 많으면 차라리 순차 디스크 스캔(Full Table Scan)보다 느려지기 때문입니다.",
        howItWorks: [
          "**복합 인덱스 선두 컬럼 원칙(Leftmost Prefix)**: `(a, b, c)` 인덱스는 `a`, `(a, b)`, `(a, b, c)` 조건은 탈 수 있지만 선두 `a` 없이 `b=?`만 주면 정렬이 깨져 인덱스 레인지 스캔이 불가합니다(선두가 범위 조건 `a > 10`이면 뒤의 `b = 5`는 스캔 범위 축소에 못 쓰임).",
          "**Index Condition Pushdown (ICP)**: `(a, b)` 인덱스에서 `WHERE a = 1 AND b LIKE '%foo%'`일 때, 예전엔 `a=1`인 모든 행을 테이블에서 꺼내 서버 엔진이 `b`를 걸렀지만, ICP는 스토리지 엔진이 인덱스 리프에 있는 `b` 값으로 먼저 필터링한 뒤 통과한 행만 PK 룩업합니다.",
          "**커버링 인덱스 (`Using index`)**: `SELECT`·`WHERE`·`ORDER BY`에 쓰인 모든 컬럼이 인덱스에 포함되면 클러스터드 인덱스(테이블)를 아예 읽지 않아 대용량 페이징(`OFFSET` 우회) 성능이 수십 배 빨라집니다.",
          "**`EXPLAIN` 핵심 해석**: `type`(접근 방식), `key`(실제 선택 인덱스), `rows`(예상 검사 행 수), `filtered`, `Extra`(`Using filesort`, `Using temporary`, `Using index`)를 통해 옵티마이저 오판을 잡습니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "type: const / ref / range / index / ALL",
            role: "PK 단건(`const`) → 비고유 동등(`ref`) → 범위(`range`) → 인덱스 풀스캔(`index`) → 테이블 풀스캔(`ALL`)",
          },
          {
            name: "Extra: Using index",
            role: "커버링 인덱스가 작동해 데이터 페이지(클러스터드) 접근을 생략했음을 의미",
          },
          {
            name: "Extra: Using filesort / Using temporary",
            role: "인덱스 정렬을 못 타 메모리/디스크에서 추가 정렬하거나 임시 테이블을 생성함 (튜닝 신호)",
          },
        ],
        mentalModel:
          "도서관 색인 카드(인덱스)만 보고 책 제목·출판연도(커버링 인덱스)를 다 적어서 나오는 것과, 매번 서가까지 걸어가 두꺼운 책 본문을 펼치는 것(Double Lookup)의 차이입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "SQL 파싱 및 옵티마이저 비용 산정",
        detail:
          "쿼리 트리를 정규화한 뒤 테이블 통계 정보와 히스토그램을 기반으로 인덱스 스캔 vs Full Table Scan 비용을 계산해 실행 계획을 수립합니다.",
        tag: "Optimizer",
      },
      {
        step: "02",
        title: "세컨더리 B+Tree 루트→리프 탐색",
        detail:
          "버퍼 풀에 적재된 루트/브랜치 페이지를 이진 탐색으로 내려가 조건 시작점이 있는 리프 페이지에 도달합니다.",
        tag: "B+Tree Seek",
      },
      {
        step: "03",
        title: "리프 링크 순회 및 ICP / 커버링 판별",
        detail:
          "리프 페이지의 `Next` 포인터를 따라 범위 스캔을 수행하며, ICP로 인덱스 내 조건을 거르고 커버링 인덱스가 아니면 PK를 추출합니다.",
        tag: "Scan / ICP",
      },
      {
        step: "04",
        title: "클러스터드 인덱스 PK 룩업 및 정렬",
        detail:
          "추출된 PK로 클러스터드 B+Tree를 탐색해 나머지 컬럼을 읽으며, 인덱스 순서와 다르면 `filesort` 후 결과를 반환합니다.",
        tag: "Double Lookup",
      },
    ],
    architectureMermaid: `flowchart LR
  SQL["SQL Query"] --> Opt["Optimizer (Stats & Cost)"]
  Opt -->|"Secondary Index"| Sec["B+Tree Root -> Branch -> Leaf"]
  Sec -->|"Covering Index (Using index)"| Result["Return Rows Directly"]
  Sec -->|"Need Extra Columns"| ICP["ICP Filter on Index Leaf"]
  ICP -->|"Extract PK"| Clus["Clustered Index (PK B+Tree)"]
  Clus --> Result`,
    diagramCaption:
      "옵티마이저 계획 선택 후 세컨더리 B+Tree에서 커버링 인덱스 직행 vs ICP 및 클러스터드 PK 2차 탐색 경로",
    decisionMatrix: [
      {
        scenario: "복합 인덱스 `(status, created_at)` vs `(created_at, status)` 컬럼 순서 결정",
        choice: "동등(`=`) 조건 컬럼(`status`)을 앞에, 범위(`>`/`BETWEEN`)·정렬 컬럼(`created_at`)을 뒤에 배치",
        why: "동등 조건이 앞설 때 `status='PAID'` 구간 내에서 `created_at`이 완벽히 정렬되어 범위 스캔과 `ORDER BY` 정렬 생략이 가능하기 때문입니다.",
        pitfall: "카디널리티만 보고 `created_at`을 앞에 두면 `created_at` 범위 조건 뒤의 `status` 조건은 스캔 범위를 좁히는 데 쓰이지 못합니다.",
      },
      {
        scenario: "게시판/피드 깊은 페이지 조회 (`OFFSET 500000 LIMIT 20`) 극심한 지연",
        choice: "No-Offset(커서 기반 Keyset Pagination) 또는 커버링 인덱스로 PK 20건 먼저 추출 후 조인",
        why: "일반 `OFFSET`은 50만 건의 클러스터드 랜덤 룩업을 모두 수행하고 버리기 때문입니다.",
        pitfall: "실시간 정렬 키가 중복(예: 동일 `created_at`)될 수 있다면 `(created_at, id)` 복합 커서를 써야 페이지 경계 누락이 없습니다.",
      },
      {
        scenario: "분산 환경에서 PK 타입 선택 (`AUTO_INCREMENT` vs `UUIDv4` vs `UUIDv7`/ULID)",
        choice: "클라이언트/분산 채번 필요 시 시간 순 정렬이 보장되는 `UUIDv7` 또는 ULID",
        why: "무작위 `UUIDv4`는 B+Tree 랜덤 위치 삽입으로 Page Split·버퍼 풀 스래싱을 유발하고 보조 인덱스 크기(16B vs 8B)도 키우기 때문입니다.",
        pitfall: "쓰기 부하가 높은 마스터 DB에서 `UUIDv4`를 그대로 PK로 쓰면 데이터 증가에 따라 INSERT TPS가 계단식으로 추락합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-index-not-used",
        question:
          "인덱스를 걸어두었는데도 옵티마이저가 인덱스를 타지 않고 `Full Table Scan`을 선택하는 대표적인 경우는 무엇이며 왜 그런 선택을 하나요?",
        intent:
          "인덱스 무효화 패턴(좌변 가공, 부정형, 선두 와일드카드, 암묵적 형변환)과 비용 기반 옵티마이저(CBO)의 랜덤 vs 순차 I/O 손익분기점을 아는지 평가합니다.",
        modelAnswer:
          "크게 두 가지 이유입니다. 첫째, 인덱스 키 정렬을 활용할 수 없는 조건입니다. `WHERE YEAR(created_at) = 2026`처럼 인덱스 컬럼을 함수/연산으로 가공하거나, `LIKE '%keyword'`, 암묵적 형변환(문자열 컬럼에 숫자 비교), 복합 인덱스 선두 컬럼 누락이 해당합니다. 둘째, 조건에 부합하는 예상 행 수가 테이블 전체의 약 20~25% 이상으로 많다고 통계가 판단할 때입니다. 세컨더리 인덱스를 경유한 대량의 랜덤 I/O(Double Lookup) 비용보다 디스크를 한 번에 순차적으로 읽는 Full Table Scan 비용이 더 저렴하다고 CBO가 계산하기 때문입니다.",
        followUp:
          "MySQL 8.0에서 함수 기반 인덱스(Functional Index)나 Generated Column을 쓰면 좌변 가공 문제를 어떻게 해결할 수 있나요?",
      },
      {
        id: "qa-clustered-pk-uuid",
        question:
          "InnoDB에서 PK 크기가 작고 순차 증가해야 하는 이유를 세컨더리 인덱스 구조 및 B+Tree 동작과 연관 지어 설명해 주세요.",
        intent:
          "세컨더리 인덱스가 PK를 포인터로 저장하는 구조와 Page Split/버퍼 풀 효율을 입체적으로 이해하고 있는지 검증합니다.",
        modelAnswer:
          "InnoDB에서는 모든 세컨더리 인덱스의 리프 노드가 실제 행 위치 대신 **PK 값**을 저장합니다. 따라서 PK 크기가 크면(예: 36바이트 문자열 UUID) 테이블에 보조 인덱스가 5개 있을 때 모든 보조 인덱스의 리프 페이지가 비대해져 16KB 페이지당 저장 건수가 줄고 트리가 깊어지며 버퍼 풀 적중률이 떨어집니다. 또한 B+Tree는 PK 순으로 물리 정렬되므로 순차 증가하지 않는 무작위 PK를 삽입하면 꽉 찬 중간 리프 페이지를 쪼개는 **Page Split**과 디스크 단편화가 빈번해져 쓰기 성능이 크게 저하됩니다.",
        followUp:
          "그럼에도 글로벌 분산 환경에서 애플리케이션 단의 고유 ID 채번이 필요하다면 어떤 대안을 쓰시겠습니까?",
      },
    ],
    examTraps: [
      {
        trap: "카디널리티(선택도)가 낮아도 무조건 인덱스를 많이 걸수록 조회 성능이 좋아진다고 생각함",
        reason:
          "성별 같은 저카디널리티 컬럼 인덱스는 필터링 효과가 거의 없고, `INSERT/UPDATE/DELETE` 시 모든 인덱스의 B+Tree를 동기 갱신해야 하므로 쓰기 부하와 Redo/Undo 로그, Change Buffer 부담이 급증합니다.",
        fix:
          "인덱스는 카디널리티와 쿼리 패턴을 보고 최소한으로 유지하되, 저카디널리티 컬럼은 단독이 아니라 복합 인덱스의 후위나 조건부 인덱스 활용을 검토하세요.",
      },
      {
        trap: "`EXPLAIN`에서 `type: index`가 나오면 인덱스 스캔으로 매우 빠른 쿼리라고 안심함",
        reason:
          "`type: index`는 `Index Range Scan`이 아니라 **인덱스 전체를 처음부터 끝까지 훑는 Index Full Scan**입니다(테이블 전체보다는 크기가 작아 빠를 수 있으나 여전히 O(N)).",
        fix:
          "`const`, `eq_ref`, `ref`, `range` 수준인지 반드시 확인하고, `Extra`에 `Using index` 없이 `index` 타입이 뜨면 인덱스 순서나 조건을 재설계해야 합니다.",
      },
    ],
    studyChecklist: [
      "B-Tree와 B+Tree의 구조적 차이와 리프 연결 리스트가 범위 검색에 유리한 이유를 설명할 수 있다.",
      "클러스터드 인덱스와 세컨더리 인덱스의 Double Lookup, 커버링 인덱스, ICP 동작을 말할 수 있다.",
      "복합 인덱스 선두 컬럼 규칙과 `EXPLAIN`의 주요 필드(`type`, `rows`, `Extra`)를 해석할 수 있다.",
    ],
    officialDocs: [
      {
        label: "MySQL 8.4 Reference Manual: Clustered and Secondary Indexes",
        url: "https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html",
      },
      {
        label: "MySQL 8.4 Reference Manual: EXPLAIN Output Format",
        url: "https://dev.mysql.com/doc/refman/8.4/en/explain-output.html",
      },
    ],
  },
  {
    slug: "db-acid-transaction-isolation-mvcc",
    stageId: "stage3-database",
    title: "ACID 트랜잭션, 격리 수준 4단계와 MVCC(Undo Log) 내부 동작",
    subtitle:
      "WAL(Redo/Undo)·fsync 영속성부터 Dirty/Non-Repeatable/Phantom Read와 Snapshot Isolation(Read View)까지",
    updatedAt: "2026-12-28",
    estimatedMinutes: 45,
    summaryPoints: [
      {
        label: "WAL 기반 원자성(Undo)과 영속성(Redo)",
        text: "수정된 데이터 페이지를 매 커밋마다 디스크 랜덤 위치에 쓰지 않고, 순차 쓰기인 **Redo Log**로 Durability(Crash Recovery)를, 이전 버전 기록인 **Undo Log**로 Atomicity(롤백)와 MVCC를 보장합니다.",
      },
      {
        label: "격리 수준 4단계와 이상 현상",
        text: "**Read Uncommitted → Read Committed → Repeatable Read → Serializable**로 갈수록 Dirty Read, Non-Repeatable Read, Phantom Read를 차례로 막지만 동시성은 낮아집니다(InnoDB RR은 Next-Key Lock·MVCC로 Phantom도 대부분 차단).",
      },
      {
        label: "MVCC: 락 없는 일관된 읽기(Consistent Read)",
        text: "트랜잭션이 시작/질의 시점에 생성한 **Read View**(`m_ids`, `min_trx_id`, `max_trx_id`)를 각 행의 `DB_TRX_ID`·`DB_ROLL_PTR`과 대조해 Undo Log 체인을 거슬러 올라가므로 **읽기가 쓰기를 막지 않고 쓰기가 읽기를 막지 않습니다.**",
      },
    ],
    deepDiveConcepts: [
      {
        id: "acid-wal-redo-undo",
        term: "ACID 구현 원리: WAL, Redo Log & Undo Log",
        englishTerm: "Write-Ahead Logging, Redo & Undo",
        oneLineDef:
          "버퍼 풀의 인메모리 데이터 페이지를 디스크에 반영하기 전에 로그를 먼저 순차 기록(WAL)해 장애 복구와 트랜잭션 롤백을 달성하는 스토리지 엔진 핵심입니다.",
        whyItExists:
          "랜덤 위치의 데이터 페이지(16KB)를 커밋마다 디스크에 플러시하면 성능이 붕괴하므로, 빠른 순차 I/O 로그에 먼저 영속화하고 실제 페이지는 백그라운드로 비동기 반영하기 위함입니다.",
        howItWorks: [
          "**WAL (Write-Ahead Logging)**: 데이터 페이지가 디스크에 내려가기 전 반드시 해당 변경의 **Redo Log**가 디스크(`fsync`)에 먼저 기록되어야 합니다.",
          "**Redo Log (Durability)**: 물리 페이지의 변경 사항('페이지 X 오프셋 Y를 Z로 변경')을 기록해 전원 장애로 버퍼 풀의 Dirty Page가 날아가도 재기동 시 마지막 체크포인트부터 재실행(Roll-Forward)합니다.",
          "**Undo Log (Atomicity & MVCC)**: 변경 전의 논리적 이전 값을 기록해 트랜잭션 `ROLLBACK` 시 원상 복구하고, 동시에 다른 트랜잭션의 과거 스냅샷 읽기에 제공됩니다.",
          "**Doublewrite Buffer (InnoDB)**: OS(4KB)와 InnoDB(16KB) 페이지 크기 차이로 전원 차단 시 페이지 절반만 쓰이는 Torn Page를 막기 위해 실제 테이블스페이스 기록 전 순차 버퍼에 한 번 더 복사합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "innodb_flush_log_at_trx_commit = 1",
            role: "매 `COMMIT`마다 Redo Log를 OS 버퍼 경유 디스크 `fsync`해 완전한 Durability 보장 (`2`는 OS 캐시만, `0`은 1초 주기)",
          },
          {
            name: "sync_binlog = 1",
            role: "복제와 시점 복구(PITR)를 위해 Binary Log도 커밋 시점에 디스크 동기화 (Two-Phase Commit과 연계)",
          },
          {
            name: "Purge Thread",
            role: "어떤 활성 트랜잭션의 Read View도 더 이상 참조하지 않는 오래된 Undo Log를 백그라운드에서 회수",
          },
        ],
        mentalModel:
          "노트(데이터 페이지)를 매번 찾아 고쳐 쓰지 않고, 작업 일지(Redo Log)에 순서대로 적어 금고(`fsync`)에 넣은 뒤 퇴근 전(Checkpoint)에 노트를 일괄 정리하고, 지우개 찌꺼기(Undo Log)는 되돌릴 때를 위해 모아두는 방식입니다.",
      },
      {
        id: "isolation-levels-mvcc",
        term: "격리 수준 4단계와 MVCC (Read View & Undo Chain)",
        englishTerm: "Transaction Isolation Levels & MVCC",
        oneLineDef:
          "동시 실행되는 트랜잭션 간 간섭 허용 수준을 정의한 4단계 규격과, 행의 다중 버전을 Undo Log로 관리해 락 없이 일관된 스냅샷을 읽는 MVCC 내부 구조입니다.",
        whyItExists:
          "모든 트랜잭션을 `Serializable`로 직렬화하면 정합성은 완벽하지만 읽기/쓰기 경합으로 시스템이 멈추므로, 동시성과 일관성 사이의 정교한 균형점이 필요하기 때문입니다.",
        howItWorks: [
          "**3가지 읽기 이상 현상**: **Dirty Read**(커밋 안 된 데이터 읽음), **Non-Repeatable Read**(같은 행을 두 번 읽을 때 값이 바뀜), **Phantom Read**(같은 범위 조건으로 두 번 조회 시 새 행이 생김/사라짐).",
          "**행 숨김 컬럼과 Undo 체인**: InnoDB의 모든 행에는 마지막 수정 트랜잭션 ID인 **`DB_TRX_ID`**와 직전 Undo 레코드를 가리키는 **`DB_ROLL_PTR`**이 숨겨져 있습니다.",
          "**Read View 가시성 판정**: 조회 시점에 활성(미커밋) 트랜잭션 목록 `m_ids`와 최소 ID `up_limit_id`, 다음 할당 ID `low_limit_id`를 가진 Read View를 봅니다. 행의 `DB_TRX_ID`가 내 ID이거나 `up_limit_id` 미만이면 즉시 보이고, `m_ids`에 포함되거나 `low_limit_id` 이상이면 `DB_ROLL_PTR`을 타고 이전 버전을 찾아 내려갑니다.",
          "**RC vs RR의 Read View 생성 시점**: **Read Committed**는 매 `SELECT` 문장마다 새 Read View를 만들어 방금 커밋된 타인의 변경을 보고, **Repeatable Read**는 트랜잭션 내 첫 `SELECT` 시점의 Read View를 끝까지 재사용해 스냅샷 일관성을 유지합니다.",
        ],
        comparison: {
          title: "ANSI/ISO 4단계 격리 수준 및 InnoDB/PostgreSQL 동작 비교",
          headers: ["격리 수준", "방지되는 이상 현상", "구현 및 실무 특징"],
          rows: [
            ["Read Uncommitted", "없음 (Dirty Read 발생)", "커밋 전 버퍼 읽음; 실무에서 거의 사용 안 함"],
            ["Read Committed", "Dirty Read 방지", "매 쿼리마다 Read View 생성; Oracle/PostgreSQL 기본값"],
            ["Repeatable Read", "Dirty + Non-Repeatable 방지 (InnoDB는 MVCC로 Phantom도 방지)", "트랜잭션 첫 조회 Read View 유지; MySQL(InnoDB) 기본값; Write Skew 주의"],
            ["Serializable", "모든 이상 현상 방지 (Write Skew 포함)", "InnoDB는 일반 SELECT도 Shared Lock, PostgreSQL은 SSI(충돌 시 직렬화 에러 재시도)"],
          ],
        },
        mentalModel:
          "MVCC의 Read View는 도서관에 입장할 때 찍어둔 '기준 시각 스탬프'입니다. 내가 입장한 뒤 사서가 책 내용을 고쳐도(새 `DB_TRX_ID`), 내 스탬프 시각 이전의 사본(Undo Log)을 꺼내 일관된 책을 읽습니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "트랜잭션 시작 및 데이터 변경(Undo/Buffer Pool)",
        detail:
          "XID를 발급받은 트랜잭션이 변경 전 원본을 Undo Log에 기록하고 버퍼 풀 내 페이지의 `DB_TRX_ID`·`DB_ROLL_PTR`을 갱신합니다.",
        tag: "Modify",
      },
      {
        step: "02",
        title: "타 트랜잭션의 Snapshot Read (Read View)",
        detail:
          "다른 읽기 트랜잭션이 `SELECT` 시 자신의 Read View와 행의 `DB_TRX_ID`를 비교해 미커밋·미래 변경이면 `DB_ROLL_PTR`로 Undo 버전을 복원해 읽습니다.",
        tag: "MVCC Read",
      },
      {
        step: "03",
        title: "COMMIT 및 WAL Redo Log 영속화",
        detail:
          "트랜잭션이 `COMMIT`하면 Redo Log를 디스크에 `fsync`해 장애 시에도 복구 가능하도록 확정한 뒤 락을 해제합니다.",
        tag: "WAL Commit",
      },
      {
        step: "04",
        title: "Checkpointing 및 Undo Purge",
        detail:
          "백그라운드 스레드가 버퍼 풀 Dirty Page를 디스크에 플러시하고, 더 이상 어떤 Read View에도 필요 없는 Undo Log를 정리(Purge)합니다.",
        tag: "Purge",
      },
    ],
    architectureMermaid: `flowchart LR
  T1["Tx B (UPDATE Row)"] -->|"Write Old Version"| Undo["Undo Log Chain (DB_ROLL_PTR)"]
  T1 -->|"Update Page + DB_TRX_ID"| BP["Buffer Pool (Dirty Page)"]
  T1 -->|"COMMIT (fsync)"| Redo["Redo Log (WAL Disk)"]
  T2["Tx A (Consistent SELECT)"] -->|"Check Read View"| BP
  BP -->|"DB_TRX_ID Not Visible"| Undo
  Undo -->|"Return Snapshot Row"| T2`,
    diagramCaption:
      "쓰기 트랜잭션의 Undo/Buffer Pool/Redo 갱신과 읽기 트랜잭션의 Read View·Undo 체인 스냅샷 조회 흐름",
    decisionMatrix: [
      {
        scenario: "MySQL InnoDB 기본값(Repeatable Read)에서 장기 미종료 읽기 트랜잭션 다수 발생",
        choice: "트랜잭션 범위 최소화 (외부 API 호출 분리) 및 장기 배치 쿼리 타임아웃 설정",
        why: "트랜잭션이 열어둔 가장 오래된 Read View 때문에 Undo Log를 Purge하지 못해 **History List Length**가 수백만 건으로 불어나고 모든 `SELECT`가 느려지기 때문입니다.",
        pitfall: "Spring `@Transactional` 안에 외부 결제/HTTP API 호출이나 슬립을 넣으면 DB 커넥션 점유와 Undo 팽창 장애가 동시에 터집니다.",
      },
      {
        scenario: "정산/재고 검증에서 서로 다른 두 행을 읽고 각자 조건을 만족해 동시에 INSERT/UPDATE하는 Write Skew 위험",
        choice: "Snapshot Read 대신 `SELECT ... FOR UPDATE`(현재 읽기) 또는 `Serializable` 사용",
        why: "MVCC 스냅샷 격리(RR)는 서로 다른 행을 수정할 때 충돌을 감지하지 못해 Write Skew 이상 현상을 허용하기 때문입니다.",
        pitfall: "PostgreSQL `Serializable`(SSI)을 도입했다면 애플리케이션 단에 직렬화 실패(`40001`) 재시도 루프를 반드시 구현해야 합니다.",
      },
      {
        scenario: "단기 대량 마이그레이션이나 복제본 지연 허용 로그 적재 시 쓰기 성능 극대화 필요",
        choice: "일반 서비스는 `flush_log=1` 유지, 일시적 벌크 적재 시만 리플리카·배치 분리 (또는 그룹 커밋 활용)",
        why: "실서비스 원장/결제 DB에서 `flush_log_at_trx_commit`을 `0`이나 `2`로 낮추면 OS/전원 장애 시 커밋 성공 응답을 받은 최근 1초 치 데이터가 유실될 수 있기 때문입니다.",
        pitfall: "테스트 벤치마크 숫자를 높이려고 프로덕션 설정에서 `fsync`를 끄면 ACID의 D가 무너집니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-mvcc-how",
        question:
          "InnoDB의 MVCC에서 어떻게 일반 `SELECT`가 `UPDATE` 중인 행에 의해 블로킹되지 않고 일관된 값을 읽을 수 있는지 내부 구조를 설명해 주세요.",
        intent:
          "`DB_TRX_ID`, `DB_ROLL_PTR`, Undo Log 체인, Read View의 판별 메커니즘을 구체적으로 설명할 수 있는지 평가합니다.",
        modelAnswer:
          "InnoDB의 각 레코드에는 마지막으로 수정한 트랜잭션 ID(`DB_TRX_ID`)와 이전 버전을 담은 Undo Log 주소를 가리키는 롤백 포인터(`DB_ROLL_PTR`)가 숨겨져 있습니다. 읽기 트랜잭션이 실행되면 해당 시점의 활성(미커밋) 트랜잭션 목록을 담은 **Read View**를 생성하고, 버퍼 풀의 레코드를 읽을 때 레코드의 `DB_TRX_ID`가 내 Read View 기준으로 아직 커밋되지 않았거나 내 시작 이후에 시작된 트랜잭션이면 현재 값을 쓰지 않습니다. 대신 `DB_ROLL_PTR`을 따라 **Undo Log 체인**을 거슬러 올라가 내 Read View에서 볼 수 있는 가장 최신 버전의 데이터를 재구성해 반환하므로 락 대기 없이 일관된 읽기(Consistent Nonlocking Read)가 가능합니다.",
        followUp:
          "만약 같은 트랜잭션 안에서 `SELECT`한 뒤 곧바로 `UPDATE`나 `SELECT ... FOR UPDATE`를 실행하면 Undo Log 값을 기준으로 수정하나요, 아니면 최신 커밋 값을 기준으로 수정하나요?",
      },
      {
        id: "qa-rr-phantom",
        question:
          "ANSI SQL 표준에서는 `Repeatable Read`에서도 Phantom Read가 발생할 수 있다고 하는데, MySQL InnoDB의 `Repeatable Read`에서는 왜 보통 발생하지 않으며 예외 케이스는 무엇인가요?",
        intent:
          "Snapshot Read(MVCC)와 Locking Read(Next-Key Lock)의 동작 및 두 방식이 섞일 때 생기는 유명한 InnoDB 예외(Phantom 현상)를 알고 있는지 확인합니다.",
        modelAnswer:
          "InnoDB의 `Repeatable Read`에서는 일반 `SELECT`(Snapshot Read)가 트랜잭션 첫 조회 시 만든 Read View를 끝까지 유지하므로, 중간에 다른 트랜잭션이 새 행을 `INSERT`하고 커밋하더라도 여전히 안 보여 Phantom Read가 발생하지 않습니다. 또한 `SELECT ... FOR UPDATE` 같은 잠금 읽기(Current Read)는 **Next-Key Lock(Record Lock + Gap Lock)**을 걸어 범위 내 새 행 삽입 자체를 차단합니다. 단, 트랜잭션 내에서 처음에 일반 `SELECT`를 한 뒤 중간에 다른 트랜잭션이 `INSERT`·커밋하고, 내 트랜잭션이 해당 범위 행을 `UPDATE`하거나 `FOR UPDATE`로 읽으면 그 행의 `DB_TRX_ID`가 내 트랜잭션 ID로 덮어씌워져 이후 일반 `SELECT`에서도 유령 행이 갑자기 보이는 예외 현상이 발생할 수 있습니다.",
        followUp:
          "트랜잭션을 지나치게 길게 유지할 때 DB에 발생하는 `History List Length` 증가 문제가 무엇인가요?",
      },
    ],
    examTraps: [
      {
        trap: "Repeatable Read에서 `SELECT`한 값과 같은 트랜잭션 내 `UPDATE`가 보는 값이 항상 같다고 가정함",
        reason:
          "일반 `SELECT`는 과거 스냅샷(Snapshot Read)을 보고, `UPDATE`/`DELETE`/`SELECT FOR UPDATE`는 **가장 최신 커밋된 현재 데이터(Current Read)**를 읽고 락을 겁니다.",
        fix:
          "조회한 값을 기반으로 수정·차감하려면 반드시 처음부터 `SELECT ... FOR UPDATE`로 현재 읽기를 하거나, `UPDATE ... WHERE stock >= ?`처럼 조건부 원자 업데이트를 해야 Lost Update를 막습니다.",
      },
      {
        trap: "PostgreSQL과 MySQL의 MVCC 구현이 똑같이 Undo Log를 쓴다고 설명함",
        reason:
          "MySQL(InnoDB)은 제자리 덮어쓰기(In-place Update) 후 과거 버전을 **Undo Log**에 두는 반면, PostgreSQL은 행을 수정할 때 테이블(Heap) 페이지 안에 새 튜플 버전을 추가(Append-only tuple)하고 구버전을 남기므로 **VACUUM**으로 Dead Tuple을 청소해야 합니다.",
        fix:
          "InnoDB는 Undo Log + Purge, PostgreSQL은 Heap Multi-version Tuple + VACUUM으로 명확히 구분하세요.",
      },
    ],
    studyChecklist: [
      "WAL 원칙과 Redo Log(Durability) vs Undo Log(Atomicity/MVCC)의 역할을 설명할 수 있다.",
      "4단계 격리 수준별 허용/차단 이상 현상과 Snapshot Read vs Current Read의 차이를 말할 수 있다.",
      "Read View와 `DB_TRX_ID`/`DB_ROLL_PTR` 기반 MVCC 동작 및 장기 트랜잭션의 폐해를 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "MySQL 8.4 Reference Manual: InnoDB Multi-Versioning (MVCC)",
        url: "https://dev.mysql.com/doc/refman/8.4/en/innodb-multi-versioning.html",
      },
      {
        label: "PostgreSQL Documentation: Concurrency Control (MVCC & Isolation)",
        url: "https://www.postgresql.org/docs/current/mvcc.html",
      },
    ],
  },
  {
    slug: "db-locking-deadlock-optimistic-pessimistic",
    stageId: "stage3-database",
    title: "DB 락(Record/Gap/Next-Key), 낙관적 vs 비관적 락과 데드락 대응",
    subtitle:
      "인덱스 기반 락 범위 결정·Insert Intention Lock·Optimistic vs Pessimistic vs 분산 락 선택 기준까지",
    updatedAt: "2026-12-28",
    estimatedMinutes: 40,
    summaryPoints: [
      {
        label: "InnoDB 락은 행이 아니라 인덱스를 잠근다",
        text: "InnoDB의 행 수준 락은 물리 레코드가 아닌 **인덱스 레코드**에 걸리며, 적절한 인덱스가 없으면 조건에 맞지 않는 테이블의 **모든 인덱스 레코드와 갭이 잠겨** 테이블 락처럼 동작합니다.",
      },
      {
        label: "Record · Gap · Next-Key Lock의 조합",
        text: "인덱스 레코드 자체를 잠그는 **Record Lock**, 레코드 사이 빈 공간을 잠가 신규 삽입을 막는 **Gap Lock**, 둘을 합친 **Next-Key Lock**을 조합해 Repeatable Read의 Phantom Read를 방지합니다.",
      },
      {
        label: "낙관적 락 vs 비관적 락 vs 분산 락",
        text: "충돌 빈도와 롤백 비용에 따라 `version` 컬럼 기반 **낙관적 락**, `SELECT FOR UPDATE` 기반 **비관적 락**, 그리고 다중 DB/외부 자원까지 아우르는 **분산 락(Redis/ZooKeeper)** 중 트레이드오프를 선택합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "innodb-record-gap-nextkey",
        term: "Record Lock, Gap Lock, Next-Key Lock과 인덱스 스캔 범위",
        englishTerm: "InnoDB Locking Granularity",
        oneLineDef:
          "InnoDB가 인덱스를 탐색하며 기존 행(Record)과 행 사이의 간격(Gap)을 잠가 동시 수정 및 유령 행 삽입을 막는 행 수준 잠금 체계입니다.",
        whyItExists:
          "기존 행만 잠가서는 범위 조건(`WHERE id > 10`) 사이에 다른 트랜잭션이 새 행(`id = 11`)을 `INSERT`하는 Phantom Read를 막을 수 없기 때문입니다.",
        howItWorks: [
          "**Record Lock**: 인덱스 레코드 자체에 거는 S(Shared) 또는 X(Exclusive) 락입니다. PK나 Unique 인덱스로 `=` 동등 검색해 행이 존재하면 Record Lock만 걸립니다.",
          "**Gap Lock**: 인덱스 레코드와 레코드 사이의 **열린 구간 `(A, B)`**만 잠급니다(행이 존재하지 않는 `=` 검색이나 범위 조건). Gap Lock끼리는 서로 충돌하지 않지만(S-Gap과 X-Gap 공존 가능), **Insert Intention Lock**을 막아 `INSERT`를 대기시킵니다.",
          "**Next-Key Lock (`(A, B]`)**: 직전 레코드와의 앞쪽 Gap과 해당 Record를 함께 잠그며, InnoDB `REPEATABLE READ`의 기본 잠금 단위입니다(`READ COMMITTED`에서는 외래키/유니크 중복 체크 외엔 Gap Lock을 대부분 비활성화).",
          "**인덱스 부재 시 락 폭발**: `WHERE name = 'kim'`인데 `name`에 인덱스가 없으면 클러스터드 인덱스 전체를 스캔하면서 통과하는 모든 레코드와 갭에 락을 걸고 조건에 맞지 않는 행만 릴리즈(RR에서는 조건 불일치 행도 락을 유지할 수 있음)해 동시성이 마비됩니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Intention Lock (IS / IX)",
            role: "행 락을 걸기 전 테이블 레벨에 '내부 행 잠금 의도'를 표기해 테이블 락(`LOCK TABLES`)과 O(1) 충돌 판정",
          },
          {
            name: "Insert Intention Lock",
            role: "`INSERT` 전 대상 갭에 획득하는 특수 갭 락; 서로 다른 키 위치라면 동시 삽입 가능하나 기존 Gap Lock에 의해 블록됨",
          },
          {
            name: "innodb_lock_wait_timeout",
            role: "락 대기 최대 시간(기본 50초); 데드락이 아닌 일반 락 대기가 길어질 때 예외 발생 기준",
          },
        ],
        mentalModel:
          "Record Lock은 주차된 차(기존 행)의 바퀴를 잠그는 것, Gap Lock은 빈 주차 칸(사이 공간)에 콘을 세워 새 차가 끼어들지 못하게 막는 것, Next-Key Lock은 두 개를 세트로 거는 것입니다.",
      },
      {
        id: "optimistic-vs-pessimistic-locking",
        term: "낙관적 락 vs 비관적 락 vs 조건부 원자 업데이트",
        englishTerm: "Optimistic, Pessimistic & Atomic Conditional Update",
        oneLineDef:
          "데이터 수정 충돌이 드물다고 보고 커밋 시점 버전 비교로 검증할지(낙관적), 읽기 시점부터 DB 락으로 독점할지(비관적)를 결정하는 동시성 제어 전략입니다.",
        whyItExists:
          "트랜잭션 경합률, 사용자 대기(예: 화면 편집 후 저장) 포함 여부, 재시도 비용에 따라 DB 커넥션·락 대기 병목과 실패/재시도 오버헤드 중 유리한 쪽을 택하기 위함입니다.",
        howItWorks: [
          "**비관적 락 (`SELECT ... FOR UPDATE`)**: 읽는 순간 X-Lock을 획득해 다른 트랜잭션의 수정/잠금 읽기를 대기시킵니다. `NOWAIT`나 `SKIP LOCKED`(대기열 큐 패턴)로 블로킹을 제어할 수 있습니다.",
          "**낙관적 락 (`version` 컬럼)**: DB 락을 잡지 않고 `version` 값을 함께 읽은 뒤, 수정 시 `UPDATE tbl SET val = ?, version = version + 1 WHERE id = ? AND version = ?`를 실행합니다. 영향받은 행(`affected_rows`)이 0이면 충돌 예외를 던지고 애플리케이션이 재시도합니다.",
          "**조건부 원자 업데이트**: 재고 차감처럼 단순 연산은 별도 조회 없이 `UPDATE stock SET qty = qty - 1 WHERE id = ? AND qty >= 1` 한 방으로 X-Lock과 정합성 검증을 동시에 끝내는 것이 가장 가볍습니다.",
          "**데드락 자동 탐지와 Gap Lock 데드락**: InnoDB는 Wait-for Graph로 사이클을 즉시 감지해 변경량(Undo 레코드 수)이 적은 트랜잭션을 롤백합니다. 특히 두 트랜잭션이 동시에 같은 빈 공간에 Gap Lock(또는 S-Lock)을 잡은 뒤 서로 `INSERT`를 시도할 때(Insert Intention Lock 대기) 빈번히 발생합니다.",
        ],
        comparison: {
          title: "동시성 제어 전략별 트레이드오프 비교",
          headers: ["방식", "충돌 처리 메커니즘", "최적 시나리오 및 단점"],
          rows: [
            ["비관적 락 (FOR UPDATE)", "선점 X-Lock으로 타 트랜잭션 대기", "충돌 빈번한 선착순/결제; 커넥션 점유 증가 및 데드락 위험"],
            ["낙관적 락 (Version)", "DB 무잠금, 수정 시 Version 비교 후 재시도", "충돌 드문 수정/장시간 화면 편집(Lost Update 방지); 고경합 시 재시도 폭풍"],
            ["원자적 조건부 UPDATE", "단일 SQL 내 X-Lock + 조건 검증", "재고/포인트 증감 등 단일 행 수치 변경; 복잡한 다중 테이블 검증엔 부적합"],
          ],
        },
        mentalModel:
          "비관적 락은 회의실 문에 '사용 중' 팻말을 걸고 들어가는 것, 낙관적 락은 문 안 잠그고 각자 문서를 고친 뒤 저장할 때 '누가 먼저 저장했으면 내가 다시 고칠게' 하는 Git Push 방식입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "인덱스 탐색 및 Intention Lock 획득",
        detail:
          "쓰기/잠금 읽기 SQL이 들어오면 테이블에 `IX` 락을 표시한 뒤 실행 계획이 선택한 인덱스를 타고 대상 범위로 이동합니다.",
        tag: "Table IX",
      },
      {
        step: "02",
        title: "Record / Gap / Next-Key Lock 부여",
        detail:
          "스캔한 인덱스 엔트리와 빈 구간에 락을 걸며, 이미 타 트랜잭션 X-Lock이 있으면 Wait Queue에 진입합니다.",
        tag: "Index Lock",
      },
      {
        step: "03",
        title: "Wait-for Graph 데드락 탐지",
        detail:
          "백그라운드·대기 진입 시 Lock Manager가 순환 대기(Cycle)를 검사하며, 발견 즉시 Undo 크기가 작은 희생양(Victim) 트랜잭션을 롤백합니다.",
        tag: "Deadlock Check",
      },
      {
        step: "04",
        title: "COMMIT/ROLLBACK 일괄 해제",
        detail:
          "Strict 2PL 규칙에 따라 트랜잭션이 끝나는 시점에 획득했던 모든 행/갭 락을 한꺼번에 풀어 대기 트랜잭션을 깨웁니다.",
        tag: "2PL Release",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant Tx1 as Tx 1
  participant LockMgr as InnoDB Lock Manager
  participant Tx2 as Tx 2
  Tx1->>LockMgr: SELECT ... WHERE id=10 FOR UPDATE (Gap Lock on Gap)
  Tx2->>LockMgr: SELECT ... WHERE id=12 FOR UPDATE (Gap Lock on Same Gap)
  Note over LockMgr: Gap Locks Coexist (No Conflict)
  Tx1->>LockMgr: INSERT id=11 (Wait Insert Intention vs Tx2 Gap)
  Tx2->>LockMgr: INSERT id=11 (Wait Insert Intention vs Tx1 Gap)
  Note over LockMgr: Wait-for Graph Cycle Detected -> Rollback Victim`,
    diagramCaption:
      "서로 공존 가능한 Gap Lock을 두 트랜잭션이 동시에 잡은 뒤 INSERT를 시도할 때 발생하는 전형적인 Gap Lock 데드락 시퀀스",
    decisionMatrix: [
      {
        scenario: "재고 100개를 두고 초당 수천 명이 동시에 1개씩 주문하는 선착순 핫스팟",
        choice: "비관적 락(`FOR UPDATE`) 또는 조건부 `UPDATE` + Redis 분산 락/대기열 1차 필터링",
        why: "고경합에서 낙관적 락을 쓰면 99%가 버전 충돌 예외 후 재시도를 반복해 DB CPU와 커넥션이 고갈되기 때문입니다.",
        pitfall: "Redis 분산 락을 걸었을 때 락 만료(TTL) 이후 DB 트랜잭션이 커밋되는 펜싱 토큰(Fencing Token) 이슈가 없도록 DB 조건문 검증을 함께 둬야 합니다.",
      },
      {
        scenario: "관리자 백오피스에서 여러 담당자가 상품 상세 정보를 조회한 뒤 수십 초 후 수정 저장",
        choice: "낙관적 락(`@Version`)",
        why: "사용자의 화면 편집 시간 동안 DB 커넥션과 락을 물고 있을 수 없으며, 먼저 저장한 사람의 변경을 덮어쓰는 Second Lost Update를 막아야 하기 때문입니다.",
        pitfall: "단순 재시도 루프를 걸어두면 A가 의도적으로 바꾼 내용을 B의 구 화면 데이터가 조용히 덮어쓰므로, UI 충돌 안내를 반환해야 합니다.",
      },
      {
        scenario: "여러 워커 서버가 DB 테이블을 작업 큐로 사용해 중복 없이 10건씩 가져가 처리",
        choice: "`SELECT ... FOR UPDATE SKIP LOCKED LIMIT 10`",
        why: "이미 다른 워커가 잠근 행을 기다리지 않고 건너뛰어 잠금 경합 없는 병렬 소비가 가능하기 때문입니다.",
        pitfall: "워커가 처리 중 죽어도 커밋 전이면 롤백되어 재처리되지만, 외부 API 호출 포함 시 멱등성 키가 필수입니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-gap-lock-deadlock",
        question:
          "실무 MySQL(InnoDB)에서 단일 행을 다루는 것처럼 보이는 `SELECT ... FOR UPDATE` 후 `INSERT` 패턴에서 왜 데드락이 자주 발생하며 어떻게 막나요?",
        intent:
          "Gap Lock끼리는 충돌하지 않지만 Insert Intention Lock은 Gap Lock에 의해 블록된다는 InnoDB 고유 잠금 매트릭스를 이해하는지 확인합니다.",
        modelAnswer:
          "없는 키(예: `id = 100`)를 `Repeatable Read`에서 `SELECT ... FOR UPDATE`로 조회하면 레코드가 없으므로 해당 위치가 속한 구간에 **Gap Lock**이 걸립니다. 문제는 Gap Lock끼리는 호환되어 Tx1과 Tx2가 동시에 같은 구간의 Gap Lock을 획득할 수 있다는 점입니다. 이어서 Tx1이 `INSERT`를 시도하면 Insert Intention Lock이 Tx2의 Gap Lock에 막혀 대기하고, 반대로 Tx2도 Tx1의 Gap Lock에 막혀 순환 대기 데드락이 즉시 발생합니다. 해결책은 `INSERT ... ON DUPLICATE KEY UPDATE` 또는 Unique 제약 조건 기반 단일 `INSERT` 후 중복 예외 처리로 2단계 조회-삽입을 없애거나, 격리 수준을 `Read Committed`로 낮춰 Gap Lock을 끄는 것입니다.",
        followUp:
          "만약 두 개의 다른 테이블 또는 두 행(A→B vs B→A)을 수정해 데드락이 난다면 가장 깔끔한 예방책은 무엇인가요?",
      },
      {
        id: "qa-opt-vs-pess",
        question:
          "낙관적 락과 비관적 락 중 어떤 상황에서 무엇을 선택해야 하며, 둘 다 성능 문제를 일으킬 수 있는 극단적 케이스를 설명해 주세요.",
        intent:
          "충돌 빈도에 따른 비용 모델과 재시도 폭풍 vs 커넥션 풀 고갈 트레이드오프를 명확히 비교하는지 평가합니다.",
        modelAnswer:
          "충돌이 드문 일반 도메인 수정이나 사용자 편집 시간 동안 상태가 유지되어야 하는 경우(긴 트랜잭션)에는 **낙관적 락**이 유리하며, 충돌이 빈번하고 실패 시 재시도 비용이 크거나 반드시 순차 처리가 필요한 재고·포인트·결제에는 **비관적 락**이 적합합니다. 하지만 경합이 극심한 핫스팟에 낙관적 락을 쓰면 대다수 요청이 실패-재시도 루프를 돌며 DB 읽기/쓰기 부하를 몇 배로 증폭시키는 '재시도 폭풍'이 발생하고, 반대로 비관적 락을 긴 트랜잭션에 남용하면 락 대기 스레드들이 DB 커넥션 풀을 모두 점유해 서비스 전체가 먹통이 됩니다.",
        followUp:
          "Spring JPA 환경에서 `@Lock(LockModeType.PESSIMISTIC_WRITE)` 사용 시 타임아웃과 데드락 예외 처리는 어떻게 구성하나요?",
      },
    ],
    examTraps: [
      {
        trap: "PK 인덱스가 없는 조건으로 `UPDATE`를 실행해도 `WHERE` 절에 맞는 1개 행만 잠긴다고 생각함",
        reason:
          "InnoDB 락은 **인덱스 엔트리**에 걸리므로, 사용할 인덱스가 없으면 클러스터드 인덱스 전체를 풀 스캔하며 통과하는 모든 레코드와 갭에 잠금을 겁니다.",
        fix:
          "`UPDATE`/`DELETE`/`SELECT FOR UPDATE`의 `WHERE` 조건에는 반드시 적절한 인덱스가 걸려 있는지 실행 계획으로 검증하세요.",
      },
      {
        trap: "낙관적 락 충돌 시 DB가 자동으로 대기했다가 재실행해 준다고 오해함",
        reason:
          "낙관적 락은 DB 락을 쓰지 않고 `version` 조건 불일치(`0 rows updated`)로 실패만 반환하므로, **재시도 로직(`@Retryable` 등) 또는 에러 응답**은 반드시 애플리케이션이 구현해야 합니다.",
        fix:
          "낙관적 락 설계 시 재시도 횟수, 백오프, 멱등성을 함께 설계하세요.",
      },
    ],
    studyChecklist: [
      "Record Lock, Gap Lock, Next-Key Lock, Insert Intention Lock의 호환성과 동작 조건을 설명할 수 있다.",
      "Gap Lock으로 인해 데드락이 발생하는 대표 시나리오와 예방 패턴을 말할 수 있다.",
      "낙관적 락, 비관적 락, 조건부 원자 업데이트, `SKIP LOCKED`의 선택 기준을 제시할 수 있다.",
    ],
    officialDocs: [
      {
        label: "MySQL 8.4 Reference Manual: InnoDB Locking",
        url: "https://dev.mysql.com/doc/refman/8.4/en/innodb-locking.html",
      },
      {
        label: "MySQL 8.4 Reference Manual: Locks Set by Different SQL Statements",
        url: "https://dev.mysql.com/doc/refman/8.4/en/innodb-locks-set.html",
      },
    ],
  },
  {
    slug: "db-replication-sharding-nosql-cap",
    stageId: "stage3-database",
    title: "대용량 DB 확장: Replication, Partitioning, Sharding과 CAP/PACELC",
    subtitle:
      "Replication Lag·Read-Your-Own-Writes, Range/Consistent Hash 샤딩, LSM-Tree(NoSQL)와 분산 트레이드오프",
    updatedAt: "2026-12-28",
    estimatedMinutes: 45,
    summaryPoints: [
      {
        label: "Replication과 비동기 복제 지연 대응",
        text: "Primary-Replica 구조는 읽기 부하를 수평 분산하지만 **비동기 복제 지연(Replication Lag)**으로 인해 방금 쓴 데이터를 못 읽는 문제가 생기며, **Read-Your-Own-Writes**나 Semi-Sync 복제로 보완합니다.",
      },
      {
        label: "Partitioning(단일 DB) vs Sharding(다중 DB)",
        text: "단일 인스턴스 내 테이블 물리 분할(**Partitioning**)로 인덱스/정리 비용을 줄이고, 쓰기 한계 돌파 시 데이터를 여러 노드에 나누는 **Sharding**을 적용하되 **Consistent Hashing**과 샤드 키 설계로 핫스팟·재분배를 제어합니다.",
      },
      {
        label: "CAP에서 PACELC, 그리고 B+Tree vs LSM-Tree",
        text: "분산 시스템은 네트워크 단절(P) 시 일관성(C)·가용성(A) 선택을 넘어 평상시 지연(L)과 일관성(C)을 저울질하는 **PACELC**로 이해해야 하며, 대용량 쓰기 지향 NoSQL은 순차 Append 중심의 **LSM-Tree**를 채택합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "replication-lag-consistency",
        term: "DB Replication 방식과 Replication Lag 해결",
        englishTerm: "Primary-Replica Replication & Lag Mitigation",
        oneLineDef:
          "Primary의 변경 로그(Binlog/WAL)를 Replica로 전파해 고가용성(Failover)과 읽기 확장을 달성하는 복제 아키텍처와 지연 대응 패턴입니다.",
        whyItExists:
          "단일 DB 서버 장애 시 서비스 중단을 막고, 보통 전체 트래픽의 80~90%를 차지하는 읽기 쿼리를 다수의 Replica로 분산하기 위해서입니다.",
        howItWorks: [
          "**Async vs Semi-Sync vs Sync**: Async는 Primary 커밋 후 즉시 응답해 빠르지만 장애 시 미전파 트랜잭션이 유실될 수 있고, Semi-Sync는 최소 1대 Replica의 Relay Log 수신 ACK를 받아 무손실성을 높입니다.",
          "**Statement vs Row-based Replication**: Statement 복제는 비결정적 함수(`NOW()`, `UUID()`)나 부하 유발 쿼리 재실행 문제가 있어 실무에서는 변경된 행 데이터를 그대로 기록하는 **Row-based(RBR)**가 표준입니다.",
          "**Replication Lag 원인**: 대량 배치 쓰기, Replica의 단일/제한적 Apply 스레드 병목, Replica에서 돌고 있는 장기 분석 쿼리와의 락 경합으로 수백 ms~수십 초 지연이 발생합니다.",
          "**정합성 보장 패턴**: 사용자가 방금 수정한 프로필을 바로 다시 조회할 때 어긋나지 않도록 **사용자 본인 쓰기 직후 일정 시간은 Primary로 라우팅(Read-Your-Own-Writes)**하거나, 복제 오프셋(GTID/LSN) 도달까지 대기합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "GTID (Global Transaction ID)",
            role: "복제 토폴로지 변경 및 Failover 시 Replica가 이어받을 정확한 지점을 식별하는 전역 트랜잭션 번호",
          },
          {
            name: "Split-Brain",
            role: "네트워크 단절로 구 Primary와 승격된 새 Primary가 동시에 쓰기를 받아 데이터가 갈라지는 치명적 장애(Fencing/Quorum 필수)",
          },
          {
            name: "Read-Your-Own-Writes",
            role: "쓰기 후 세션/토큰 타임스탬프나 키 기준으로 일정 TTL 동안 Primary 읽기를 강제하는 일관성 기법",
          },
        ],
        mentalModel:
          "본점(Primary)이 장부를 적자마자 바로 손님에게 영수증을 주면서(Async) 뒤편에서 지점(Replica)들에 팩스를 보내는 구조라, 손님이 길 건너 지점에 너무 빨리 가면 방금 기록이 아직 안 도착했을 수 있습니다.",
      },
      {
        id: "sharding-consistent-hashing",
        term: "Partitioning vs Sharding과 Consistent Hashing",
        englishTerm: "Horizontal Sharding & Consistent Hashing",
        oneLineDef:
          "쓰기 처리량과 단일 노드 저장 한계를 넘기 위해 데이터를 샤드 키 기준으로 다수 독립 DB 노드에 분산 배치하는 수평 분할 아키텍처입니다.",
        whyItExists:
          "Replication은 읽기만 확장할 뿐 모든 쓰기는 결국 단일 Primary로 집중되므로, 초당 수만 건 이상의 쓰기와 수십 TB 이상 데이터를 감당하려면 쓰기 자체를 쪼개야 하기 때문입니다.",
        howItWorks: [
          "**Partitioning vs Sharding**: Partitioning은 단일 DB 인스턴스 안에서 월별(`created_at`) 등으로 물리 테이블만 쪼개 인덱스 크기 축소와 `DROP PARTITION` 고속 삭제에 쓰며, Sharding은 물리적으로 다른 DB 서버들로 데이터를 분산합니다.",
          "**Modulo(`hash(k) % N`)의 재앙**: 노드 수 `N`이 4에서 5로 늘면 거의 모든 키의 나머지 값이 바뀌어 전체 데이터의 80% 이상을 네트워크로 이관(Resharding)해야 합니다.",
          "**Consistent Hashing & Virtual Nodes**: 해시 공간을 원형 링(`0 ~ 2^32-1`)으로 구성하고 노드마다 수백 개의 **가상 노드(VNode)**를 흩뿌려 두면, 노드 추가/제거 시 인접한 `1/N` 비율의 데이터만 이동하고 편향도 사라집니다.",
          "**샤딩의 대가**: 크로스 샤드 `JOIN`·집계 불가, 단일 RDB ACID를 넘는 **분산 트랜잭션(2PC/Saga)** 필요, 특정 셀럽/테넌트로 몰리는 **Hot Shard** 재분할 난이도가 급증합니다.",
        ],
        comparison: {
          title: "샤딩 전략별 데이터 분포 및 재분할 특성",
          headers: ["샤딩 전략", "분산 방식", "장점 vs 치명적 한계"],
          rows: [
            ["Range Sharding", "ID/날짜 범위별 노드 매핑", "범위 조회 우수; 최신 구간에 쓰기 집중(Hotspot)"],
            ["Hash / Consistent Hash", "샤드 키 해시 기반 링/슬롯 매핑", "쓰기 균등 분산 및 재분할 최소화; 범위/크로스 조인 불가"],
            ["Directory(Lookup) Sharding", "별도 매핑 테이블로 키-샤드 관리", "유연한 데이터 이동 가능; Lookup DB가 SPOF·병목 위험"],
          ],
        },
        mentalModel:
          "매장 1곳(단일 Primary)에 계산대(Replica)만 늘려도 주방(쓰기)이 하나면 결국 막히므로, 메뉴나 지역별로 매장을 여러 개로 쪼개 독립 운영하는(Sharding) 대신 통합 영수증(크로스 조인)은 포기해야 합니다.",
      },
      {
        id: "cap-pacelc-lsm",
        term: "CAP / PACELC 정리와 RDB(B+Tree) vs NoSQL(LSM-Tree)",
        englishTerm: "CAP/PACELC Theorem & LSM-Tree Storage",
        oneLineDef:
          "분산 데이터 저장소가 네트워크 분단(P)과 평상시(E)에 일관성·가용성·지연 시간 중 무엇을 희생하는지 설명하는 이론과 쓰기 특화 스토리지 구조입니다.",
        whyItExists:
          "분산 DB·NoSQL을 도입할 때 'NoSQL이 무조건 빠르다'는 막연한 접근이 아니라, 일관성 모델과 디스크 쓰기 엔진(B+Tree vs LSM-Tree) 차이에 근거해 선택하기 위함입니다.",
        howItWorks: [
          "**CAP 정리의 현실**: 분산 환경에서 네트워크 분단(`P`)은 피할 수 없으므로 실제 선택지는 **CP**(분단 시 오류를 반환하더라도 구데이터 차단: ZooKeeper, HBase) vs **AP**(분단 시에도 각 노드가 응답하되 나중에 충돌 해소: Cassandra, DynamoDB 기본)입니다.",
          "**PACELC 확장**: 네트워크가 정상인 평상시(`Else`)에도 복제 동기화 대기 때문에 **지연(`L`)**을 줄일지(비동기/Quorum 약화) **일관성(`C`)**을 지킬지(동기/Paxos·Raft) 선택해야 합니다(예: DynamoDB는 PA/EL, Spanner는 PC/EC).",
          "**LSM-Tree (Log-Structured Merge-Tree)**: Cassandra, RocksDB, ScyllaDB 등이 사용하며, 쓰기 요청을 디스크 랜덤 갱신 없이 메모리 **MemTable** + 순차 **WAL**에 Append한 뒤 가득 차면 불변 **SSTable**로 디스크에 순차 플러시합니다.",
          "**Compaction 비용**: LSM-Tree는 쓰기가 압도적으로 빠르지만 읽기는 MemTable과 여러 SSTable(Bloom Filter로 불필요 파일 건너뜀)을 뒤져야 하며, 백그라운드 **Compaction** 시 I/O 스파이크가 발생할 수 있습니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Quorum (`R + W > N`)",
            role: "복제본 N개 중 읽기(R)와 쓰기(W) 노드 합이 N을 넘겨 최소 1개 겹치는 노드에서 최신 값을 보장하는 기법",
          },
          {
            name: "Bloom Filter",
            role: "LSM-Tree 읽기 시 특정 키가 SSTable 파일에 '절대 없음'을 메모리 비트 배열로 O(1) 판별해 디스크 I/O 차단",
          },
          {
            name: "Tombstone",
            role: "LSM-Tree는 수정/삭제도 Append로 처리하므로 삭제 마커를 추가했다가 Compaction 시 물리 제거",
          },
        ],
        mentalModel:
          "B+Tree는 서류철을 열어 해당 페이지를 직접 지우개로 고쳐 쓰는 방식(읽기 빠름, 랜덤 쓰기 비용), LSM-Tree는 무조건 메모장에 줄줄이 새로 적어둔 뒤 밤에 합본·정리(Compaction)하는 방식(쓰기 초고속)입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "읽기/쓰기 라우팅 및 샤드 키 해싱",
        detail:
          "애플리케이션/프록시가 쓰기와 Read-Your-Own-Writes 대상 읽기는 Primary로, 일반 읽기는 Replica로 보내며 샤딩 환경에서는 샤드 키로 대상 샤드를 결정합니다.",
        tag: "Routing",
      },
      {
        step: "02",
        title: "스토리지 엔진 쓰기 (B+Tree WAL vs LSM MemTable)",
        detail:
          "RDB는 WAL+버퍼 풀 갱신을, LSM 기반 NoSQL은 순차 WAL+MemTable Append 및 Quorum(`W`) 복제 응답을 수행합니다.",
        tag: "Write Path",
      },
      {
        step: "03",
        title: "복제 로그 스트리밍 및 Replica 반영",
        detail:
          "Primary의 변경 로그가 비동기/반동기 채널을 통해 Replica로 전달되어 읽기 전용 노드의 상태를 따라잡습니다.",
        tag: "Replication",
      },
      {
        step: "04",
        title: "Compaction / Failover 및 재균형",
        detail:
          "LSM 엔진은 SSTable 병합(Compaction)으로 읽기 성능을 회복하며, 노드 장애 시 Raft/Quorum 기반 선출 또는 Consistent Hash 링 재분배가 동작합니다.",
        tag: "Maintain",
      },
    ],
    architectureMermaid: `flowchart LR
  App["App / Router (Shard Key)"] -->|"Write / Strong Read"| P1["Shard 1 Primary"]
  App -->|"Eventual Read"| R1["Shard 1 Replica"]
  App -->|"Hash Range 2"| P2["Shard 2 Primary"]
  P1 -->|"Async / Semi-Sync Log"| R1
  P1 -->|"Storage"| Engine["B+Tree (In-Place) or LSM-Tree (MemTable -> SSTable)"]`,
    diagramCaption:
      "샤드 키 라우팅, Primary-Replica 복제 경로 및 내부 스토리지 엔진(B+Tree/LSM)의 확장 아키텍처",
    decisionMatrix: [
      {
        scenario: "사용자 프로필/게시글 등록 직후 상세 페이지로 리다이렉트했는데 방금 쓴 글이 안 보임",
        choice: "Read-Your-Own-Writes (쓰기 직후 1~5초간 사용자 세션/캐시 플래그로 Primary 읽기 강제)",
        why: "전체 시스템을 동기 복제(`Sync`)로 바꾸면 쓰기 지연이 치명적이지만, 자기 자신의 최근 쓰기만 Primary로 돌리면 비용 없이 체감 정합성을 지키기 때문입니다.",
        pitfall: "Spring `@Transactional(readOnly = true)` 분기에서 쓰기 서비스가 끝난 뒤 곧바로 별도 읽기 트랜잭션이 Replica로 라우팅되는 구조를 놓치기 쉽습니다.",
      },
      {
        scenario: "단일 RDB가 디스크 용량 10TB, 쓰기 TPS 3만 건에 근접해 스케일업 한계 도달",
        choice: "1단계: 아카이빙·Partitioning·CQRS 분리 → 2단계: 최후의 수단으로 Application Sharding 또는 NewSQL(Vitess/TiDB) 검토",
        why: "샤딩을 도입하는 순간 크로스 조인, 외래키, 분산 트랜잭션(2PC/Saga), 리샤딩 운영 복잡도가 폭발하기 때문입니다.",
        pitfall: "단순히 읽기 부하만 높은데 성급히 샤딩부터 도입하면 Replica 증설·Redis 캐시로 풀 수 있는 문제에 과도한 엔지니어링 비용을 치르게 됩니다.",
      },
      {
        scenario: "IoT 센서 시계열 로그, 채팅 메시지, 클릭스트림 등 초고속 대량 쓰기·수평 확장 필요",
        choice: "LSM-Tree 기반 분산 NoSQL (Cassandra / DynamoDB / ScyllaDB, AP/EL 성향)",
        why: "순차 Append 기반 MemTable 쓰기로 랜덤 디스크 I/O 없이 쓰기 처리량이 선형 확장되며 Quorum 튜닝이 가능하기 때문입니다.",
        pitfall: "고빈도 `UPDATE`/`DELETE` 워크로드에 LSM-Tree를 쓰면 Tombstone 누적으로 읽기 지연이 폭증할 수 있습니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-replication-lag",
        question:
          "Primary-Replica 구조에서 읽기 분산을 적용했는데, 유저가 게시글을 작성하고 리다이렉트되자마자 '존재하지 않는 게시글'이 뜹니다. 원인과 해결 전략을 설명해 주세요.",
        intent:
          "비동기 복제 지연(Replication Lag)의 실무 증상과 다양한 일관성 완화 전략(Read-Your-Own-Writes, 응답 직결 데이터 반환 등)을 제시하는지 평가합니다.",
        modelAnswer:
          "원인은 비동기(Asynchronous) 복제 방식에서 Primary 커밋 응답이 클라이언트에 먼저 돌아온 뒤, 백그라운드로 Binlog/WAL이 Replica에 반영되기 전에 후속 `GET` 요청이 Replica로 라우팅되었기 때문입니다(Replication Lag). 해결책으로는 첫째, 쓰기 작업 직후 일정 시간(예: 3초) 동안 해당 유저의 요청을 Redis/쿠키 마커로 감지해 Primary로 라우팅하는 **Read-Your-Own-Writes** 패턴을 적용합니다. 둘째, 작성 API 응답 본문에 생성된 리소스를 포함해 프론트엔드가 추가 조회 없이 렌더링하게 하거나, 셋째, 정합성이 핵심인 조회 로직만 명시적으로 Primary 데이터소스로 바인딩합니다.",
        followUp:
          "Replica 장애 시 새 Primary를 자동 승격(Failover)할 때 발생할 수 있는 Split-Brain을 어떻게 예방하나요?",
      },
      {
        id: "qa-cap-pacelc-lsm",
        question:
          "CAP 정리의 한계를 보완한 PACELC 정리가 무엇인지 설명하고, 쓰기 위주 NoSQL(Cassandra 등)이 B+Tree 대신 LSM-Tree를 채택한 이유를 말씀해 주세요.",
        intent:
          "단순 'C·A·P 중 2개 선택' 암기를 넘어 평상시 Latency vs Consistency 선택과 스토리지 엔진의 I/O 패턴 차이를 연결해 설명하는지 확인합니다.",
        modelAnswer:
          "CAP 정리는 네트워크 분단(P)이라는 예외 상황에만 초점을 맞추는 반면, **PACELC**는 분단 시(P) A와 C 중 무엇을 택할지뿐 아니라 **정상 상태(E)에서도 복제 대기에 따른 지연(L)과 일관성(C) 사이의 트레이드오프**가 존재함을 설명합니다. 한편 Cassandra나 DynamoDB 스토리지가 B+Tree 대신 **LSM-Tree**를 쓰는 이유는, B+Tree는 데이터 갱신마다 디스크 내 임의 페이지를 덮어쓰는 랜덤 I/O와 Page Split이 발생하지만, LSM-Tree는 메모리(MemTable)와 디스크 WAL에 순차 Append만 수행한 뒤 비동기 순차 쓰기로 SSTable을 내리므로 쓰기 처리량을 극대화할 수 있기 때문입니다.",
        followUp:
          "LSM-Tree에서 데이터가 여러 SSTable 파일에 흩어져 있을 때 읽기 성능 저하를 막기 위해 사용하는 두 가지 핵심 장치는 무엇인가요? (Bloom Filter, Compaction)",
      },
    ],
    examTraps: [
      {
        trap: "CAP 정리에 따라 네트워크 분단이 일어나지 않는 시스템(CA)을 선택하면 일관성과 가용성을 둘 다 100% 얻는다고 답함",
        reason:
          "여러 노드가 네트워크로 통신하는 분산 시스템에서 네트워크 단절(Partition)은 선택 사항이 아니라 물리적으로 반드시 발생하는 사건이므로 `CA` 시스템은 실존할 수 없습니다(단일 노드 RDB만 CA로 간주).",
        fix:
          "분산 DB는 반드시 `P`를 전제로 `CP` vs `AP`를 고르며, 정상 시점까지 고려한 **PACELC** 프레임워크로 설명하세요.",
      },
      {
        trap: "Partitioning만 적용하면 여러 서버로 분산되어 쓰기 성능이 N배로 선형 확장된다고 오해함",
        reason:
          "단일 DB 내부의 테이블 Partitioning은 인덱스 트리 깊이와 오래된 데이터 삭제 비용을 줄여줄 뿐, 여전히 같은 CPU·디스크·메모리 자원을 공유하므로 다중 서버 확장인 **Sharding**과 다릅니다.",
        fix:
          "단일 인스턴스 내 물리 분할(Partitioning)과 다중 인스턴스 수평 분산(Sharding)을 명확히 구분해 사용하세요.",
      },
    ],
    studyChecklist: [
      "Primary-Replica 비동기 복제 지연 원인과 Read-Your-Own-Writes·Failover Split-Brain 대응을 설명할 수 있다.",
      "Partitioning vs Sharding의 차이와 Consistent Hashing(가상 노드)이 리샤딩 비용을 줄이는 원리를 말할 수 있다.",
      "CAP/PACELC 정리와 B+Tree(읽기/트랜잭션 중심) vs LSM-Tree(순차 쓰기/Bloom Filter/Compaction)의 트레이드오프를 설명할 수 있다.",
    ],
    officialDocs: [
      {
        label: "MySQL 8.4 Reference Manual: Replication",
        url: "https://dev.mysql.com/doc/refman/8.4/en/replication.html",
      },
      {
        label: "Apache Cassandra Documentation: Storage Engine (LSM-Tree)",
        url: "https://cassandra.apache.org/doc/latest/cassandra/architecture/storage-engine.html",
      },
    ],
  },
];
