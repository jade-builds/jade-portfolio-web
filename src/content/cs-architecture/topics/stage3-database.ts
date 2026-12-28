import type { CsTopicDetail } from "@/content/cs-architecture/types";

export const STAGE3_CS_TOPICS: CsTopicDetail[] = [
  {
    slug: "db-btree-index-execution-plan",
    stageId: "stage3-database",
    code: "CS-08",
    title: "B+Tree 인덱스의 물리 구조, 커버링 인덱스와 실행 계획(EXPLAIN)",
    subtitle:
      "16KB 페이지 기반 B+Tree와 클러스터드·세컨더리 인덱스, Covering Index 패스트트랙, EXPLAIN type과 복합 인덱스 카디널리티 설계",
    updatedAt: "2026-12-28",
    estimatedMinutes: 20,
    keyTerms: [
      {
        term: "B+Tree & Clustered Index",
        shortDef:
          "내부 노드에는 키와 페이지 포인터만 두어 높이를 3~4단계로 낮추고, 리프 페이지(16KB)에 PK 순 실제 행 데이터를 정렬 저장(InnoDB Clustered)하는 구조입니다.",
      },
      {
        term: "Double Lookup (Book Lookup)",
        shortDef:
          "세컨더리 인덱스 리프에는 물리 주소 대신 PK가 들어있어, 인덱스에 없는 컬럼을 `SELECT`할 때 PK B+Tree를 한 번 더 탐색하는 랜덤 I/O입니다.",
      },
      {
        term: "Covering Index (`Using index`)",
        shortDef:
          "쿼리의 `SELECT`·`WHERE`·`ORDER BY` 컬럼을 모두 인덱스에 포함시켜 클러스터드 테이블 페이지 접근을 생략하는 패스트트랙 기법입니다.",
      },
      {
        term: "EXPLAIN `type` & Cardinality",
        shortDef:
          "옵티마이저 접근 효율(`const`·`ref`·`range` vs `index`·`ALL`)과 인덱스 값의 고유도(**카디널리티**)를 뜻하며 복합 인덱스 순서 설계의 기준입니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-07까지 논블로킹 I/O로 수만 개 요청을 애플리케이션에 실어 나르는 구조를 살펴봤습니다. 이제 요청이 DB에 닿아 수천만 건 테이블에서 원하는 행을 찾아야 합니다. CS-01에서 다룬 RAM과 디스크(SSD) 사이의 수만 배 격차를 DB가 B+Tree 페이지 구조와 커버링 인덱스로 어떻게 극복하는지 봅니다.",
      toNext:
        "B+Tree와 커버링 인덱스로 디스크 읽기 경로를 최적화했습니다. 하지만 운영 DB에는 수많은 트랜잭션이 동시에 읽기와 쓰기를 섞어 실행하므로, 빠른 조회만큼이나 데이터 정합성과 스냅샷 격리가 중요합니다. 다음 편(CS-09)에서는 ACID 격리 수준과 Undo Log 기반 MVCC 비잠금 읽기를 살펴봅니다.",
    },
    coreAxiom:
      "DB 인덱싱의 본질은 트리 높이를 3~4단계(Buffer Pool 상주)로 눌러 디스크 랜덤 I/O를 줄이고, 가능한 한 세컨더리 인덱스 리프 안에서 쿼리를 완결(Covering)짓는 것입니다.",
    metaphor:
      "클러스터드 인덱스는 가나다순으로 책 자체를 꽂아둔 서가이고, 세컨더리 인덱스는 저자명 색인 카드(책 위치 대신 'ISBN=PK'만 적힘)입니다. 카드에 적힌 제목·출판사만 보고 바로 돌아오는 것이 **Covering Index**이고, 매번 본문 내용을 보려고 서가로 걸어가는 것이 **Double Lookup**입니다.",
    sections: [
      {
        id: "btree-clustered-covering",
        title: "B+Tree 물리 구조와 Covering Index 패스트트랙",
        takeaway:
          "세컨더리 인덱스는 리프에 PK를 저장하므로 크기가 작은 순차 PK(`AUTO_INCREMENT`·UUIDv7)를 쓰고, 핫 쿼리는 커버링 인덱스로 Double Lookup을 생략합니다.",
        steps: [
          "InnoDB는 **16KB 페이지** 단위로 B+Tree를 구성합니다. 내부 노드에는 키와 자식 페이지 포인터만 담아 분기 수(Fan-out)가 수백~천 개에 달하므로 수천만 건도 트리 높이 3~4번(루트·브랜치는 Buffer Pool 상주) 만에 리프에 닿습니다.",
          "리프 페이지들은 양방향 연결 리스트(`Prev/Next`)로 이어져 있어 범위 조건(`BETWEEN`, `>`, `ORDER BY`) 시 상위 노드를 다시 타지 않고 리프만 순차 스캔합니다.",
          "InnoDB 테이블 자체는 PK 순으로 정렬된 **클러스터드 인덱스**이며, 세컨더리 인덱스 리프에는 물리 주소 대신 **PK 값**이 들어갑니다. 무작위 UUIDv4를 PK로 쓰면 리프 중간 삽입으로 **Page Split**과 단편화가 생기고, 모든 세컨더리 인덱스 크기도 커집니다.",
          "반대로 쿼리에 필요한 모든 컬럼이 세컨더리 인덱스에 들어 있으면 PK B+Tree 탐색(Double Lookup)을 아예 건너뛰는 **Covering Index(`Using index`)** 패스트트랙을 탑니다. 대용량 `OFFSET` 페이징도 커버링 인덱스로 PK만 먼저 뽑은 뒤 `JOIN`하는 Deferred Join으로 수십 배 빨라집니다.",
        ],
        contrast: {
          problemTitle: "Double Lookup + 무작위 UUIDv4 PK + Deep Offset",
          problemDetail:
            "`SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 20 OFFSET 100000`은 10만 건 이상 세컨더리 인덱스를 읽고 매번 PK 룩업 랜덤 I/O를 일으킵니다.",
          solutionTitle: "Deferred Join + Covering Index + 순차 PK(UUIDv7/TSID)",
          solutionDetail:
            "서브쿼리에서 `(user_id, created_at, id)` 커버링 인덱스로 대상 PK 20개만 `Using index`로 추린 뒤 본 테이블과 `JOIN`해 랜덤 I/O를 10만 회에서 20회로 줄입니다.",
        },
        realWorldBridge:
          "실무에서 `SELECT *`를 지양하고 목록 API에 필요한 3~4개 컬럼만 조회하거나, `(tenant_id, status, created_at)` 복합 인덱스에 커버링이 되도록 설계하면 Buffer Pool 오염과 디스크 IOPS가 급감합니다.",
      },
      {
        id: "explain-composite-cardinality",
        title: "`EXPLAIN` 실행 계획 진단과 복합 인덱스 카디널리티 순서",
        takeaway:
          "복합 인덱스는 선두(Leftmost Prefix) 규칙과 동등(`=`) 선행·범위(`>`, `BETWEEN`) 후행 원칙을 따르며, `EXPLAIN`에서 `const/ref`와 `index/ALL`을 구분해 튜닝합니다.",
        steps: [
          "복합 인덱스 `(A, B, C)`는 `A`로 먼저 정렬되고, 같은 `A` 안에서 `B`로, 그 안에서 `C`로 정렬됩니다. 따라서 선두 컬럼 `A` 조건이 빠지거나 `LIKE '%keyword'`, 컬럼 가공(`DATE(created_at) = ...`)이 들어가면 B+Tree 탐색을 타지 못합니다.",
          "일반적으로 **동등(`=`) 비교 컬럼이 범위(`>`, `<`, `BETWEEN`) 컬럼보다 앞에** 와야 뒤 컬럼의 정렬까지 필터링에 활용할 수 있습니다. 같은 동등 조건끼리는 보통 선택도(카디널리티)가 높은 컬럼을 앞에 두지만, 비즈니스 쿼리 패턴(`WHERE status = 'PENDING' AND user_id = ?` 중 `user_id` 단독 조회 빈도 등)을 우선 고려합니다.",
          "`EXPLAIN` 출력에서 **`type`**은 스캔 방식을 보여줍니다. PK/Unique 단건(`const`), 비고유 동등(`ref`), 범위(`range`)는 정상 인덱스 탐색이지만, **`index`**(인덱스 전체 풀스캔)와 **`ALL`**(테이블 풀스캔)은 데이터 증가 시 장애 직결 신호입니다.",
          "`Extra`에 `Using index condition`(ICP: 스토리지 엔진 단 인덱스 선필터링)이 뜨면 양호하지만, `Using filesort`나 `Using temporary`가 대용량 결과에 붙으면 인덱스 정렬 순서가 쿼리의 `ORDER BY`·`GROUP BY`와 어긋났다는 뜻입니다.",
        ],
        comparison: {
          title: "`EXPLAIN type` 주요 접근 방식과 튜닝 판단",
          headers: ["`EXPLAIN type`", "내부 동작 의미", "운영 허용 여부 및 조치"],
          rows: [
            ["`const` / `eq_ref`", "PK 또는 Unique 키로 1건 즉시 도달 (조인 시 `eq_ref`)", "최상 성능; 변경 불필요"],
            ["`ref` / `range`", "보조 인덱스 동등 매칭(`ref`) 또는 리프 범위 순회(`range`)", "양호; `rows` 예측치가 전체의 20% 이상이면 커버링·파티셔닝 검토"],
            ["`index` / `ALL`", "인덱스 트리 전체 스캔(`index`) 또는 테이블 풀스캔(`ALL`)", "소규모 코드 테이블 외 운영 장애 원인; 복합 인덱스 재설계 필수"],
          ],
        },
        realWorldBridge:
          "MySQL 옵티마이저가 통계 정보 왜곡으로 잘못된 인덱스를 타거나 인덱스 스캔 대상이 20~25%를 넘어 스스로 `ALL`을 선택할 때는, `ANALYZE TABLE` 통계 갱신이나 `EXPLAIN ANALYZE`로 실제 실행 시간과 예측 `rows` 차이를 대조합니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  Query["SQL Query"] --> Explain{"EXPLAIN Plan"}
  Explain -->|"const / ref / range"| Sec["Secondary B+Tree (16KB Pages)"]
  Explain -->|"index / ALL (Slow)"| Full["Full Scan Bottleneck"]
  Sec --> Cover{"All Columns in Index?"}
  Cover -->|"Yes (Using index)"| Fast["Covering Index Fast Path"]
  Cover -->|"No"| Clus["Clustered PK B+Tree (Double Lookup)"]`,
    diagramCaption:
      "실행 계획이 const/ref/range를 타더라도 커버링 인덱스가 아니면 세컨더리 리프의 PK를 꺼내 클러스터드 B+Tree를 한 번 더 탐색합니다.",
    decisionMatrix: [
      {
        scenario: "복합 인덱스 컬럼 순서 결정 (`WHERE a = ? AND b > ? AND c = ?`)",
        choice: "`(a, c, b)` — 동등(`=`) 컬럼 선행, 범위(`>`) 컬럼 후행",
        why: "범위 조건 `b > ?` 뒤에 놓인 컬럼은 정렬이 연속되지 않아 인덱스 필터 범위 축소에 쓰이지 못합니다.",
        pitfall: "단독으로 `b`만 조회하는 쿼리가 압도적으로 많다면 별도 인덱스를 두거나 쿼리 패턴 비중을 먼저 따져야 합니다.",
      },
      {
        scenario: "PK 타입 선택 (분산 환경 다중 서버 INSERT)",
        choice: "시간 순 정렬 가능한 64비트 TSID/Snowflake 또는 UUIDv7",
        why: "무작위 UUIDv4 대비 B+Tree 마지막 리프에 순차 추가되어 Page Split과 Buffer Pool 단편화를 막습니다.",
        pitfall: "`CHAR(36)` 문자열 UUID는 36바이트로 커서 모든 세컨더리 인덱스 크기와 메모리 점유율을 부풀립니다(`BINARY(16)` 권장).",
      },
      {
        scenario: "대용량 목록 조회 (`OFFSET` 페이지네이션 지연)",
        choice: "No-Offset(커서 기반 `WHERE id < ? LIMIT 20`) 또는 Deferred Join",
        why: "건너뛸 수만 건의 행을 읽고 버리는 비용을 없애 1페이지와 10,000페이지 응답 속도를 동일하게 유지합니다.",
        pitfall: "임의의 N페이지 점프가 꼭 필요한 관리자 UI라면 커버링 인덱스 Deferred Join을 씁니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs08-covering-double",
        question:
          "InnoDB 세컨더리 인덱스가 리프에 물리 주소 대신 PK를 저장하는 이유와 그로 인한 트레이드오프는 무엇인가요?",
        intent: "클러스터드 인덱스 구조, Page Split 시 갱신 비용, Double Lookup 이해 검증",
        modelAnswer:
          "InnoDB는 테이블 행 자체가 PK 순 클러스터드 B+Tree에 저장되므로, 행 삽입·갱신으로 **Page Split**이 일어나면 행의 물리적 위치가 바뀝니다. 만약 세컨더리 인덱스가 물리 오프셋을 가리켰다면 페이지 분할 때마다 테이블의 모든 세컨더리 인덱스를 함께 고쳐야 합니다. 대신 논리적 불변 값인 **PK**를 저장해 쓰기 유지보수 비용을 줄인 것입니다. 트레이드오프로, 세컨더리 인덱스에 없는 컬럼을 조회할 때는 PK 트리를 한 번 더 타는 **Double Lookup**이 발생하므로 커버링 인덱스로 우회하거나 PK 크기를 작게 유지해야 합니다.",
        followUp:
          "그럼 무조건 모든 조회 컬럼을 인덱스에 넣어 커버링 인덱스로 만들면 좋은가요? (아니요. 인덱스 크기가 커져 Buffer Pool 적재 효율이 떨어지고 `INSERT`/`UPDATE`/`DELETE` 때마다 모든 인덱스 B+Tree를 수정해야 하는 쓰기 증폭(Write Amplification)이 커집니다.)",
      },
      {
        id: "qa-cs08-cardinality-range",
        question:
          "`WHERE status = 'DONE' AND created_at >= '2026-01-01' AND user_id = 42` 쿼리에 `(status, created_at, user_id)`와 `(user_id, status, created_at)` 중 어느 인덱스가 유리한가요?",
        intent: "동등/범위 조건 배치 원칙과 카디널리티 판단력 확인",
        modelAnswer:
          "`(user_id, status, created_at)` 또는 `(status, user_id, created_at)`이 훨씬 유리합니다. 동등(`=`) 조건인 `user_id`와 `status`가 먼저 오면 두 컬럼을 모두 인덱스 레인지 스캔 시작점 좁히기에 쓴 뒤 `created_at` 범위까지 연속 스캔할 수 있습니다. 반면 `created_at` 범위 조건이 가운데 들어가면 뒤의 `user_id = 42`는 스캔 범위를 좁히는 데 쓰이지 못하고(ICP 필터링만 가능) 지정된 날짜 구간의 모든 유저 레코드를 훑게 됩니다. 또한 `user_id`가 선두면 `WHERE user_id = 42` 단독 조회에서도 재사용할 수 있습니다.",
        followUp:
          "만약 `status`의 종류가 `PENDING`, `DONE` 2개뿐인데도 `status`에 단독 인덱스를 걸면 어떻게 되나요? (카디널리티가 너무 낮아 절반 가까이 읽어야 하므로 옵티마이저가 인덱스를 무시하고 Full Table Scan(`ALL`)을 선택할 가능성이 큽니다.)",
      },
    ],
    examTraps: [
      {
        trap: "인덱스를 걸었는데도 `WHERE YEAR(created_at) = 2026` 또는 암묵적 형변환(`varchar_col = 123`)을 쓰는 경우",
        reason: "인덱스 컬럼을 함수나 연산으로 감싸면 정렬된 B+Tree 원본 키와 달라져 인덱스를 아예 못 타고 `ALL`·`index` 풀스캔이 납니다.",
        fix: "`created_at >= '2026-01-01' AND created_at < '2027-01-01'`처럼 우변 상수 쪽을 가공하고 컬럼 타입을 정확히 맞춥니다.",
      },
      {
        trap: "`EXPLAIN`에서 `type: index`가 나왔으니 인덱스를 잘 탔다고 안심하는 경우",
        reason: "`type: index`는 레인지 스캔(`range`)이 아니라 **인덱스 B+Tree 리프 전체를 처음부터 끝까지 다 읽는 Index Full Scan**입니다.",
        fix: "커버링 인덱스로 테이블 풀스캔(`ALL`)보다는 낫지만 대용량 테이블에서는 여전히 느리므로 `ref`/`range`가 되도록 선두 조건을 맞춰야 합니다.",
      },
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
    code: "CS-09",
    title: "ACID 트랜잭션, 격리 수준 4단계와 MVCC(Undo Log) 내부 동작",
    subtitle:
      "WAL 기반 Redo/Undo Log, Dirty·Non-Repeatable·Phantom Read 이상 현상, 그리고 Undo Log 버전 체인으로 잠금 없이 읽는 MVCC",
    updatedAt: "2026-12-28",
    estimatedMinutes: 20,
    keyTerms: [
      {
        term: "Redo Log (WAL) vs Undo Log",
        shortDef:
          "장애 복구 시 커밋된 변경을 재실행해 영속성(D)을 보장하는 **Redo Log**와, 롤백 및 MVCC 과거 스냅샷 복원을 위한 **Undo Log**입니다.",
      },
      {
        term: "Isolation Anomalies",
        shortDef:
          "미커밋 읽기(**Dirty Read**), 같은 트랜잭션 내 재조회 불일치(**Non-Repeatable Read**), 조건 내 새 행 출현(**Phantom Read**) 3가지 이상 현상입니다.",
      },
      {
        term: "MVCC (Multi-Version Concurrency Control)",
        shortDef:
          "행의 변경 이력을 Undo Log(또는 PostgreSQL 튜플 버전)로 유지해, 읽기 트랜잭션이 락을 걸거나 기다리지 않고 일관된 과거 시점 스냅샷을 읽게 하는 기법입니다.",
      },
      {
        term: "Read View (Snapshot)",
        shortDef:
          "트랜잭션이 시작되거나 쿼리가 실행될 때 활성 트랜잭션 ID 목록을 찍어두어 각 행 버전의 가시성(보여줄지 여부)을 판별하는 기준표입니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-08에서 인덱스 탐색으로 원하는 데이터 페이지에 빠르게 접근하는 원리를 확인했습니다. 이제 여러 트랜잭션이 같은 행을 동시에 읽고 고칠 때, 서로의 락 대기 없이 일관된 스냅샷을 보여주는 MVCC와 격리 수준 4단계를 해부합니다.",
      toNext:
        "MVCC 덕분에 일반 `SELECT`는 잠금 없이 과거 스냅샷을 읽습니다. 하지만 재고 차감이나 좌석 예약처럼 '지금 최신 값을 읽고 바로 수정'해야 하는 쓰기 경합 구간에서는 결국 락을 잡아야 합니다. 다음 편(CS-10)에서는 InnoDB의 Record/Gap/Next-Key Lock과 낙관적·비관적 락, 데드락 대응을 다룹니다.",
    },
    coreAxiom:
      "MVCC는 쓰기 작업이 만든 변경 이력을 Undo Log에 남겨둠으로써 '읽기는 쓰기를 막지 않고, 쓰기도 단순 읽기를 막지 않는' 비잠금 일관성 읽기를 구현합니다.",
    metaphor:
      "MVCC는 Git 브랜치 체크아웃과 같습니다. 내가 작업을 시작할 때 커밋 시점 태그(Read View)를 찍어두면, 다른 동료가 문서를 계속 수정해 새 커밋을 올려도 내 창에서는 내가 시작한 시점의 깨끗한 스냅샷을 락 없이 그대로 읽을 수 있습니다.",
    sections: [
      {
        id: "isolation-levels-anomalies",
        title: "ANSI 격리 수준 4단계와 3대 읽기 이상 현상",
        takeaway:
          "격리 수준이 높아질수록 이상 현상은 줄지만 스냅샷·잠금 유지 비용이 커지며, InnoDB 기본값 `REPEATABLE READ`는 MVCC와 Next-Key Lock으로 Phantom Read까지 사실상 차단합니다.",
        steps: [
          "트랜잭션 **ACID** 중 원자성(A)은 **Undo Log** 롤백이, 지속성(D)은 커밋 시 순차 I/O로 먼저 기록하는 **WAL(Redo Log)**이, 일관성(C)은 제약조건과 애플리케이션 로직이, 격리성(I)은 격리 수준과 락·MVCC가 책임집니다.",
          "**READ UNCOMMITTED**는 커밋되지 않은 변경까지 읽어(Dirty Read) 장애 롤백 시 유령 데이터를 쓰는 치명적 문제가 있어 실무에서 쓰지 않습니다.",
          "**READ COMMITTED**(Oracle·PostgreSQL 기본값)는 **매 `SELECT` 문장마다** 새 Read View를 만들어 커밋된 최신 값만 보므로 Dirty Read는 막지만, 한 트랜잭션 안에서 같은 행을 두 번 읽을 때 값이 바뀌는 **Non-Repeatable Read**가 발생합니다.",
          "**REPEATABLE READ**(MySQL InnoDB 기본값)는 **트랜잭션 첫 `SELECT` 시점**의 Read View를 트랜잭션 끝까지 유지해 동일 트랜잭션 내 반복 조회 결과를 항상 일치시킵니다. 단, 일반 `SELECT`가 아닌 `SELECT ... FOR UPDATE` 같은 잠금 읽기에서는 최신 커밋을 읽게 되므로 주의해야 합니다.",
          "**SERIALIZABLE**은 모든 일반 `SELECT`에도 공유 락(`FOR SHARE`)을 걸어 완전 직렬화하지만 동시성이 급락합니다.",
        ],
        comparison: {
          title: "ANSI/ISO 4단계 격리 수준과 이상 현상 발생 매트릭스",
          headers: ["격리 수준", "Dirty / Non-Repeatable / Phantom", "InnoDB 구현 방식 및 특징"],
          rows: [
            ["`READ UNCOMMITTED`", "O / O / O", "스냅샷 미사용, 미커밋 버퍼 풀 페이지 직접 노출 (사용 금지)"],
            ["`READ COMMITTED`", "X / O / O", "문장별 Read View 갱신; Gap Lock 미사용(복제·유니크 제외)"],
            ["`REPEATABLE READ`", "X / X / X*(InnoDB)", "트랜잭션별 Read View 유지 + 잠금 읽기 시 Next-Key Lock으로 Phantom 차단"],
            ["`SERIALIZABLE`", "X / X / X", "모든 일반 `SELECT`를 공유 잠금(`LOCK IN SHARE MODE`)으로 전환"],
          ],
        },
        realWorldBridge:
          "PostgreSQL은 `REPEATABLE READ`에서 Snapshot Isolation을 쓰기 때문에 두 트랜잭션이 서로 다른 행을 수정해 교차 불일치를 만드는 **Write Skew**가 일어날 수 있고(이를 막으려면 `SERIALIZABLE` SSI 필요), MySQL InnoDB는 트랜잭션을 너무 오래 열어두면 Undo Log가 정리되지 않아 **History List Length**가 폭증합니다.",
      },
      {
        id: "mvcc-undo-log-internals",
        title: "Undo Log 버전 체인 기반 MVCC 비잠금 읽기",
        takeaway:
          "InnoDB는 수정 전 값을 Undo Log에 체인으로 연결해 두고 `DB_TRX_ID`와 Read View를 비교해 잠금 없이 자기 시점의 버전을 복원합니다.",
        steps: [
          "InnoDB의 모든 행에는 숨겨진 시스템 컬럼인 마지막 수정 트랜잭션 ID(**`DB_TRX_ID`**)와 이전 Undo 레코드 포인터(**`DB_ROLL_PTR`**)가 붙어 있습니다.",
          "트랜잭션 T2(ID=105)가 `balance`를 1000에서 500으로 `UPDATE`하고 커밋해도, 이전 값 `1000`은 사라지지 않고 **Undo Log**에 기록되며 행의 `DB_ROLL_PTR`이 이 Undo 레코드를 가리킵니다.",
          "그사이 먼저 시작했던 트랜잭션 T1(ID=100)이 `SELECT`를 실행하면, InnoDB는 현재 행의 `DB_TRX_ID=105`를 T1의 **Read View**와 비교합니다. `105`는 T1이 스냅샷을 찍을 당시 아직 커밋되지 않았거나 이후에 시작된 트랜잭션이므로 T1에게 보이면 안 됩니다.",
          "따라서 T1은 `DB_ROLL_PTR`을 따라 **Undo Log 체인을 거슬러 올라가** 자기 Read View에서 가시적인(ID < 100이며 활성 목록에 없는) 이전 버전 `1000`을 락 대기 없이 읽습니다(Consistent Nonlocking Read).",
          "반대로 PostgreSQL은 Undo Log 대신 기존 튜플을 `dead tuple`로 남기고 새 튜플을 테이블 힙에 추가하는 방식이라, 장기 트랜잭션이 있거나 업데이트가 잦으면 `VACUUM` 지연 시 테이블 자체가 비대해지는(Bloat) 특징이 있습니다.",
        ],
        contrast: {
          problemTitle: "MVCC 시대에 장기 미커밋 트랜잭션(Long Transaction) 방치",
          problemDetail:
            "개발자가 디버깅 중 `BEGIN` 후 커밋을 안 하거나 트랜잭션 안에서 외부 HTTP 호출이 30초씩 걸리면, 그 트랜잭션의 Read View보다 최신인 Undo Log를 Purge 스레드가 지우지 못해 디스크·버퍼 풀이 급팽창하고 전 테이블 조회가 느려집니다.",
          solutionTitle: "트랜잭션 경계 최소화 + 외부 I/O 분리",
          solutionDetail:
            "`@Transactional` 안에서 외부 API 호출·파일 업로드를 빼고 DB 쓰기 직전에만 짧게 트랜잭션을 열어 Undo History List Length를 낮게 유지합니다.",
        },
        realWorldBridge:
          "결제·알림 로직을 하나의 `@Transactional`에 묶어 PG사 API 응답(2~5초)을 기다리면 DB 커넥션 점유와 Undo Log 누적, 락 유지 시간이 동시에 늘어 장애의 방아쇠가 됩니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  Row["Current Row (val=500, TRX_ID=105)"] -->|"DB_ROLL_PTR"| Undo1["Undo Log v2 (val=800, TRX_ID=102)"]
  Undo1 -->|"prev ptr"| Undo2["Undo Log v1 (val=1000, TRX_ID=95)"]
  T1["T1 Read View (max_id=100)"] -->|"105 >= 100 (Invisible)"| Row
  T1 -->|"Traverse Undo Chain"| Undo2
  Undo2 -->|"95 < 100 (Visible!)"| Out["Return 1000 (Lock-Free)"]`,
    diagramCaption:
      "T1은 현재 행의 TRX_ID가 자신의 Read View에서 보이지 않으면 DB_ROLL_PTR을 타고 Undo Log 버전 체인을 거슬러 올라가 과거 스냅샷을 잠금 없이 읽습니다.",
    decisionMatrix: [
      {
        scenario: "일반 웹 서비스의 MySQL InnoDB 기본 격리 수준",
        choice: "`REPEATABLE READ` 유지 (또는 락 경합 극심한 통계성 배치만 `READ COMMITTED` 검토)",
        why: "트랜잭션 내 스냅샷 일관성을 보장하고 MySQL 기본 레플리케이션(Mixed/Row)과 가장 안정적으로 맞물립니다.",
        pitfall: "단, 같은 트랜잭션 안에서 일반 `SELECT` 후 `UPDATE`를 할 때는 최신 커밋과 충돌할 수 있음을 인지해야 합니다.",
      },
      {
        scenario: "장시간 리포트 추출 / 대용량 덤프 조회",
        choice: "Read Replica 분리 실행 또는 `READ COMMITTED` 단건 쿼리 분할",
        why: "Primary에서 10분짜리 `REPEATABLE READ` 트랜잭션을 열어두면 그동안의 모든 Undo Log가 Purge되지 못해 장애가 납니다.",
        pitfall: "Replica라도 `max_standby_archive_delay`나 복제 지연과 충돌할 수 있으므로 조회 전용 노드에서 수행합니다.",
      },
      {
        scenario: "외부 PG 결제·이메일 발송이 포함된 비즈니스 흐름",
        choice: "외부 HTTP 호출을 `@Transactional` 밖으로 분리 + 상태 머신/Outbox 패턴",
        why: "네트워크 지연 동안 DB 커넥션·트랜잭션·Undo 체인이 붙잡히는 것을 막습니다.",
        pitfall: "분리 후 외부 호출 실패 시 보상 트랜잭션이나 상태 재조정 배치가 반드시 짝을 이뤄야 합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs09-mvcc-snapshot",
        question:
          "MySQL InnoDB의 `REPEATABLE READ`에서 한 트랜잭션 안에 `SELECT`를 하고, 중간에 다른 트랜잭션이 그 행을 `UPDATE`+`COMMIT`한 뒤, 다시 `SELECT`하면 어떤 값이 보이나요? 그리고 `UPDATE`를 실행하면 어떻게 되나요?",
        intent: "Snapshot Read(MVCC)와 Current Read(잠금 읽기/쓰기)의 결정적 차이 확인",
        modelAnswer:
          "두 번째 일반 `SELECT`는 여전히 **이전 스냅샷 값(Snapshot Read)**이 보입니다. 첫 번째 `SELECT` 시점에 만든 Read View를 유지하며 Undo Log에서 자기 시점 버전을 읽기 때문입니다. 하지만 그 직후 `UPDATE`나 `SELECT ... FOR UPDATE`를 실행하면 **현재 커밋된 최신 값(Current Read)**을 기준으로 동작하고 변경을 적용합니다. 이로 인해 아까 `SELECT`로 본 값과 `UPDATE`가 건드린 값이 달라지는 **Lost Update / Phantom 현상**이 생길 수 있으므로, 읽고 수정해야 한다면 처음부터 `FOR UPDATE`나 원자적 조건(`WHERE balance >= ?`)을 써야 합니다.",
        followUp:
          "MySQL `REPEATABLE READ`에서도 Phantom Read가 예외적으로 나타나는 사례가 있나요? (네. 일반 `SELECT`하다가 중간에 다른 트랜잭션이 새 행을 `INSERT`한 뒤, 내 트랜잭션에서 그 범위를 `UPDATE`하거나 `FOR UPDATE`로 잠그면 Current Read가 발동해 새 행이 내 트랜잭션 몫으로 바뀌어 이후 일반 `SELECT`에 보이는 현상이 생깁니다.)",
      },
      {
        id: "qa-cs09-wal-redo-undo",
        question:
          "DB가 데이터를 수정할 때 데이터 페이지에 바로 쓰지 않고 WAL(Redo Log)과 Undo Log를 굳이 나눠 기록하는 이유는 무엇인가요?",
        intent: "순차 I/O 성능(WAL)과 원자성(Undo)·지속성(Redo) 역할 분리 이해",
        modelAnswer:
          "데이터 페이지는 16KB 단위로 디스크 곳곳에 흩어져 있어 커밋마다 데이터 파일에 직접 `fsync`하면 엄청난 랜덤 디스크 I/O가 발생합니다. 대신 변경 내역만 **WAL(Redo Log)** 끝에 **순차 쓰기(Append-only)**로 빠르게 기록해 **지속성(Durability)**을 확보하고, 실제 데이터 페이지(Buffer Pool Dirty Page)는 백그라운드에서 모아 디스크에 내립니다. 반면 **Undo Log**는 트랜잭션 실패 시 이전 상태로 되돌리는 **원자성(Atomicity)**과, 다른 트랜잭션에게 수정 전 스냅샷을 보여주는 **MVCC**를 위해 존재합니다.",
        followUp:
          "그럼 장애 복구(Crash Recovery) 시 Redo와 Undo는 어떤 순서로 도나요? (먼저 Redo Log를 재실행(Redo)해 크래시 직전 상태로 버퍼 풀을 복원한 뒤, 미커밋 상태로 남은 트랜잭션들의 변경을 Undo Log로 롤백(Undo)합니다.)",
      },
    ],
    examTraps: [
      {
        trap: "MVCC는 읽기뿐만 아니라 쓰기(UPDATE) 간의 충돌까지 락 없이 해결해 준다고 믿는 경우",
        reason: "MVCC는 **읽기-쓰기** 간 비잠금 읽기를 제공할 뿐, 두 트랜잭션이 **같은 행을 동시에 수정(쓰기-쓰기)**할 때는 반드시 Row Lock으로 직렬화합니다.",
        fix: "동시 쓰기 경합 제어는 다음 편(CS-10)의 비관적 락이나 낙관적 락 버전 비교로 풀어야 합니다.",
      },
      {
        trap: "`READ COMMITTED`와 `REPEATABLE READ`의 성능 차이가 항상 같다고 생각하는 경우",
        reason: "`REPEATABLE READ`에서는 오래된 트랜잭션 하나가 Undo Purge를 막고, 잠금 읽기 시 Gap Lock/Next-Key Lock까지 잡혀 동시 `INSERT` 경합이 커질 수 있습니다.",
        fix: "락 경합이나 데드락이 심한 환경에서는 `READ COMMITTED` 전환 시 Gap Lock 제거 효과를 비교 검토합니다.",
      },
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
    code: "CS-10",
    title: "DB 락(Record/Gap/Next-Key), 낙관적 vs 비관적 락과 데드락 대응",
    subtitle:
      "InnoDB 인덱스 기반 Record·Gap·Next-Key Lock의 작동 범위, 경합도별 낙관적·비관적 락 선택과 DB 데드락 회피 전략",
    updatedAt: "2026-12-28",
    estimatedMinutes: 18,
    keyTerms: [
      {
        term: "Record Lock vs Gap Lock",
        shortDef:
          "실제 존재하는 **인덱스 레코드** 자체를 잠그는 **Record Lock**과, 레코드와 레코드 사이의 빈 간격을 잠가 신규 `INSERT`를 막는 **Gap Lock**입니다.",
      },
      {
        term: "Next-Key Lock",
        shortDef:
          "Record Lock과 그 앞의 Gap Lock을 결합(`(prev, target]`)한 잠금으로, InnoDB `REPEATABLE READ`에서 Phantom Read를 차단하는 기본 잠금 단위입니다.",
      },
      {
        term: "Pessimistic vs Optimistic Lock",
        shortDef:
          "충돌을 가정해 `SELECT ... FOR UPDATE`로 미리 DB 락을 거는 **비관적 락**과, `version` 컬럼 비교로 커밋 시점에만 충돌을 검사하는 **낙관적 락**입니다.",
      },
      {
        term: "Insert Intention Lock",
        shortDef:
          "같은 Gap 안이라도 서로 다른 위치에 `INSERT`하는 트랜잭션끼리는 막지 않지만, 이미 잡힌 Gap Lock과는 충돌해 대기하게 만드는 특수 락입니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-09에서 Undo Log 기반 MVCC가 단순 읽기-쓰기 경합을 없애준다는 점을 확인했습니다. 그러나 두 트랜잭션이 같은 행이나 인덱스 범위를 동시에 수정하려 들면 MVCC만으로는 부족하며, CS-04에서 본 데드락 문제가 DB 엔진 안에서 Record/Gap Lock 형태로 재현됩니다.",
      toNext:
        "인덱스·MVCC·락 튜닝으로 단일 DB 노드 안에서 낼 수 있는 처리량과 정합성의 한계선까지 왔습니다. 트래픽과 데이터가 단일 머신의 CPU·디스크 용량을 넘어서면 결국 여러 노드로 복제하고 쪼개야 합니다. 다음 편(CS-11)에서는 Replication, Sharding, CAP/PACELC 정리로 DB 확장의 정석을 정리합니다.",
    },
    coreAxiom:
      "InnoDB의 잠금은 테이블의 '행(Row)'이 아니라 '인덱스 레코드와 그 사이의 간격(Gap)'에 걸리므로, 인덱스가 없거나 범위 조건이 넓으면 의도치 않은 전체 잠금과 Gap Lock 데드락이 발생합니다.",
    metaphor:
      "Record Lock이 도서관 특정 좌석에 가방을 올려놓는 것이라면, Gap Lock은 '10번~20번 좌석 사이 통로에 새 의자를 들여놓지 못하게' 테이프를 쳐두는 것입니다. 그런데 테이프를 친 두 사람이 서로 옆 구역에 의자를 놓으려 하면 Gap Lock끼리 얽혀 데드락이 됩니다.",
    sections: [
      {
        id: "innodb-record-gap-nextkey",
        title: "InnoDB Record / Gap / Next-Key Lock의 실제 잠금 범위",
        takeaway:
          "InnoDB는 `WHERE` 조건이 타는 인덱스를 기준으로 잠금을 거므로, 인덱스 미적용 시 테이블 전체가 잠기고 `REPEATABLE READ`에서는 Gap Lock이 동시 `INSERT`를 막습니다.",
        steps: [
          "InnoDB의 잠금 단위 3가지는 **Record Lock**(인덱스 레코드 단건), **Gap Lock**(레코드 사이 빈 공간), **Next-Key Lock**(Record + 앞 Gap)입니다.",
          "Unique 인덱스(또는 PK)에서 **존재하는 단건**을 `=` 조건으로 `FOR UPDATE`하면 Gap 없이 **Record Lock**만 걸립니다. 하지만 **존재하지 않는 ID**를 `FOR UPDATE`하면 다른 트랜잭션이 그 ID를 끼워 넣지 못하게 해당 위치의 **Gap Lock**이 걸립니다.",
          "비고유(Non-unique) 인덱스나 범위 조건(`id > 10`)으로 잠금 읽기를 하면 조건에 걸린 범위와 양쪽 경계의 **Next-Key Lock**이 잡혀, 무관해 보이는 인접 ID의 `INSERT`까지 대기합니다.",
          "치명적인 실수는 **인덱스가 없는 컬럼**으로 `UPDATE`나 `FOR UPDATE`를 거는 경우입니다. InnoDB가 클러스터드 인덱스 전체를 스캔하면서 **테이블의 모든 레코드와 Gap에 잠금을 건 뒤** 조건에 안 맞는 행만 풀거나(혹은 락을 쥔 채 유지해) 서비스 전체 쓰기가 마비됩니다.",
        ],
        comparison: {
          title: "InnoDB `REPEATABLE READ` 조건별 잠금 범위 요약",
          headers: ["조건 유형", "획득 잠금 종류", "동시 `INSERT` / `UPDATE` 영향"],
          rows: [
            ["PK/Unique `=` (행 존재)", "Record Lock 1건", "해당 행 수정만 차단, 인접 `INSERT` 허용"],
            ["PK/Unique `=` (행 미존재)", "Gap Lock", "해당 빈 구간(`(prev, next)`) 신규 `INSERT` 차단"],
            ["Non-Unique / 범위 조건", "Next-Key Lock + 끝 Gap", "매칭 행 수정 + 범위 내/경계 신규 `INSERT` 모두 차단"],
            ["인덱스 없는 컬럼 조건", "전체 클러스터드 스캔 잠금", "테이블 전체 쓰기·삽입 사실상 마비 (장애 유발)"],
          ],
        },
        realWorldBridge:
          "실무에서 흔한 '중복 체크 후 INSERT' 패턴에서 `SELECT ... FOR UPDATE`로 없는 레코드를 조회한 뒤 두 트랜잭션이 동시에 `INSERT`를 시도하면, 둘 다 서로의 Gap Lock(S-Gap)을 쥔 채 상대방의 Insert Intention Lock을 기다리다 즉시 **Gap Lock Deadlock**이 터집니다. 이는 `INSERT ... ON DUPLICATE KEY UPDATE`나 Unique 제약 예외 처리로 푸는 편이 안전합니다.",
      },
      {
        id: "optimistic-pessimistic-deadlock",
        title: "낙관적 락 vs 비관적 락 선택과 데드락 회피",
        takeaway:
          "충돌이 드물면 DB 락을 점유하지 않는 낙관적 락(`version`)이 유리하고, 선착순 재고처럼 충돌이 잦으면 비관적 락(또는 원자적 `UPDATE`)과 PK 오름차순·Jitter 재시도가 필수입니다.",
        steps: [
          "**비관적 락(`SELECT ... FOR UPDATE`)**은 읽는 순간부터 DB 락을 잡아 커밋까지 다른 트랜잭션을 줄 세우므로 정합성이 확실하고 재시도 로직이 단순하지만, 동시 경합이 높으면 DB 커넥션 풀이 락 대기로 고갈됩니다(타임아웃 `NOWAIT`·`SKIP LOCKED` 활용 가능).",
          "**낙관적 락(`WHERE id = ? AND version = ?`)**은 조회 시 락을 잡지 않고 수정 시 `version`이 바뀐 경우(updated rows = 0)에만 예외를 내고 재시도합니다. 충돌률이 낮은 게시글 수정·프로필 갱신에 최적이지만, 선착순 100명 이벤트처럼 충돌률 99% 환경에서는 재시도 폭주로 DB 부하가 배로 뜁니다.",
          "단일 카운터·재고 차감은 아예 조회 없이 **`UPDATE stock SET qty = qty - 1 WHERE id = ? AND qty >= 1`** 같은 **조건부 원자적 UPDATE**로 쓰기 락 유지 시간을 최소 1문장으로 줄일 수 있습니다.",
          "CS-04에서 본 데드락 4조건은 DB에서도 그대로 적용됩니다. 여러 행을 한꺼번에 잠가야 할 때는 **PK 오름차순으로 정렬(`ORDER BY id ASC`)**해 순환 대기를 끊고, 낙관적 락·데드락 재시도에는 **Exponential Backoff + Jitter**를 둬 재충돌 회오리를 분산합니다.",
        ],
        contrast: {
          problemTitle: "고경합 재고 차감에 낙관적 락 + 무작위 순서 다건 잠금",
          problemDetail:
            "수천 명이 동시에 1개 상품을 사는데 낙관적 락을 쓰면 대부분 `version` 불일치로 실패해 DB에 재조회·재시도 폭탄을 날리고, 장바구니 여러 상품을 장바구니 담긴 순서대로 잠그면 엇갈린 순서 때문에 Deadlock(`Error 1213`)이 속출합니다.",
          solutionTitle: "원자적 UPDATE / 비관적 락 + PK 오름차순 + Jitter",
          solutionDetail:
            "고경합 단건 차감은 조건부 원자적 `UPDATE`나 비관적 락(`NOWAIT`/짧은 `lock_wait_timeout`)을 쓰고, 다건 주문 상품은 반드시 **상품 PK 오름차순으로 정렬해 잠금**을 잡으며, 실패 재시도 시 Jitter를 적용합니다.",
        },
        realWorldBridge:
          "대기열·배치 워커가 DB 테이블에서 중복 없이 작업을 집어 갈 때는 일반 `FOR UPDATE` 대신 **`SELECT ... FOR UPDATE SKIP LOCKED`**를 쓰면 이미 다른 워커가 잡은 행은 건너뛰어 락 대기 없이 병렬 처리량을 끌어올릴 수 있습니다.",
      },
    ],
    architectureMermaid: `flowchart TB
  Req["Concurrent Write Request"] --> Cont{"Conflict Rate?"}
  Cont -->|"Low (Profile / CMS)"| Opt["Optimistic Lock (version Check)"]
  Opt -->|"0 Rows Updated"| Jitter["Retry with Backoff + Jitter"]
  Cont -->|"High (Inventory / Payment)"| Order["Sort Target PKs Ascending"]
  Order --> Pess{"Single Counter or Multi-Step?"}
  Pess -->|"Single Row Decrement"| Atom["Atomic Conditional UPDATE (qty >= N)"]
  Pess -->|"Multi-Step Logic"| ForUpd["SELECT ... FOR UPDATE (Indexed Only)"]`,
    diagramCaption:
      "경합도에 따라 낙관적 락(저경합)과 조건부 원자적 UPDATE·비관적 락(고경합)을 나누고, 다건 잠금은 PK 오름차순으로 데드락을 차단합니다.",
    decisionMatrix: [
      {
        scenario: "사용자 프로필, 어드민 설정 수정 (동시 충돌 극히 드묾)",
        choice: "낙관적 락 (`@Version` / `version = version + 1`)",
        why: "평소 DB 락 대기가 전혀 없고 드문 동시 수정만 정확히 감지해 덮어쓰기를 막습니다.",
        pitfall: "재시도 횟수 상한이 없거나 Jitter 없이 즉시 재시도하면 충돌 시 스레드 풀을 점유할 수 있습니다.",
      },
      {
        scenario: "선착순 쿠폰/재고 차감 (수천 건이 동일 행 경쟁)",
        choice: "조건부 원자적 `UPDATE` 또는 Redis 선차감(Lua) / 대기열",
        why: "트랜잭션 내 `SELECT → 로직 → UPDATE` 왕복 동안 Row Lock을 쥐는 시간을 없애거나 DB 앞단에서 흡수합니다.",
        pitfall: "JPA 영속성 컨텍스트 캐시와 벌크 `UPDATE`가 섞일 때는 1차 캐시 정합성(Clear)에 유의해야 합니다.",
      },
      {
        scenario: "계좌 이체, 다중 상품 주문 재고 차감 (복수 행 일괄 잠금)",
        choice: "비관적 락(`FOR UPDATE`) + 대상 **PK 오름차순 정렬**",
        why: "원인 행들의 잠금 순서를 전역적으로 고정해 순환 대기 데드락을 원천 차단합니다.",
        pitfall: "인덱스가 없는 컬럼으로 `FOR UPDATE`를 걸면 테이블 전체가 잠기므로 반드시 인덱스 적중 여부를 확인합니다.",
      },
      {
        scenario: "DB 기반 잡 큐 워커 여러 대의 작업 선점",
        choice: "`SELECT ... FOR UPDATE SKIP LOCKED LIMIT 10`",
        why: "다른 워커가 잠근 행을 기다리지 않고 건너뛰어 잠금 경합을 제거합니다.",
        pitfall: "대규모 테이블에서 `WHERE status = 'READY'` 인덱스가 없으면 스캔 비용이 커지므로 복합 인덱스를 짝지어야 합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs10-gap-deadlock",
        question:
          "실무에서 `SELECT ... FOR UPDATE`로 없는 데이터를 확인한 뒤 `INSERT`하는 코드가 왜 동시 요청 시 데드락을 잘 일으키나요?",
        intent: "Gap Lock + Insert Intention Lock 충돌 메커니즘 이해 검증",
        modelAnswer:
          "InnoDB `REPEATABLE READ`에서 존재하지 않는 키를 `FOR UPDATE`로 조회하면 해당 키가 들어갈 빈 구간에 **Gap Lock**이 걸립니다. 이때 Gap Lock끼리는 호환되므로 트랜잭션 A와 B가 동시에 없는 키를 조회해 둘 다 Gap Lock을 획득할 수 있습니다. 이어서 A와 B가 각각 `INSERT`를 시도하면 **Insert Intention Lock**을 얻어야 하는데, 이 락은 상대방이 쥐고 있는 Gap Lock과 충돌하므로 A는 B를, B는 A를 기다리는 순환 대기가 성립해 즉시 **Deadlock**이 발생합니다.",
        followUp:
          "어떻게 고쳐야 하나요? (조회 후 삽입 패턴 대신 Unique 제약 조건을 걸고 바로 `INSERT`한 뒤 `DuplicateKeyException`을 잡거나, `INSERT ... ON DUPLICATE KEY UPDATE` / `INSERT IGNORE`를 쓰고, 필요하다면 부모 엔티티 행에 먼저 락을 겁니다.)",
      },
      {
        id: "qa-cs10-opt-vs-pess",
        question:
          "초당 1,000건의 선착순 재고 차감 API에 JPA 낙관적 락(`@Version`)을 쓰면 안 되는 이유를 DB 부하 관점에서 설명하세요.",
        intent: "낙관적 락 실패 재시도 증폭과 비관적 락/원자적 연산의 비용 비교",
        modelAnswer:
          "재고가 100개인 상품에 1,000명이 몰리면, 낙관적 락에서는 수백 개의 트랜잭션이 동시에 같은 `version=1`을 읽어 비즈니스 로직을 탄 뒤 `UPDATE ... WHERE version=1`에서 단 1건만 성공하고 나머지는 모두 실패합니다. 이 실패 요청들이 3~5번씩 재시도를 돌면 실제 DB에 날아가는 쿼리와 커넥션 점유가 3,000~5,000배로 불어나 DB가 뻗습니다. 반면 비관적 락이나 `WHERE qty >= 1` 원자적 UPDATE는 순차 직렬화로 실패 재시도 없이 100건만 깔끔히 처리하고 나머지는 즉시 품절 응답을 낼 수 있으며, 더 큰 트래픽은 앞단 Redis Lua/대기열로 넘겨야 합니다.",
        followUp:
          "비관적 락을 쓸 때도 DB 커넥션 풀 고갈을 막으려면 어떤 옵션을 함께 써야 하나요? (`FOR UPDATE NOWAIT`이나 짧은 `innodb_lock_wait_timeout` / JPA `jakarta.persistence.lock.timeout`을 설정해 무한 대기를 막고, 앞단 대기열이나 Rate Limiter로 동시 진입 수를 제한합니다.)",
      },
    ],
    examTraps: [
      {
        trap: "낙관적 락은 DB 커넥션이나 트랜잭션이 전혀 필요 없다고 생각하는 경우",
        reason: "최종 `UPDATE ... WHERE version = ?` 시점에 DB 트랜잭션 안에서 해당 행의 Row Lock을 잠깐 잡고 원자적으로 버전을 올려야 합니다.",
        fix: "낙관적 락의 이점은 '조회~수정 사이 사용자 생각 시간이나 로직 수행 중'에 DB 락을 쥐고 있지 않는다는 점입니다.",
      },
      {
        trap: "InnoDB 데드락이 나면 수동으로 락을 풀 때까지 서버가 영원히 멈춰 있을 것이라 여기는 경우",
        reason: "InnoDB는 Wait-for Graph를 감시하다 데드락이 감지되면 Undo 로그 크기가 작은(롤백 비용이 적은) 트랜잭션을 즉시 피해자(Victim)로 정해 강제 롤백(`Error 1213`)합니다.",
        fix: "롤백된 피해자 트랜잭션을 애플리케이션이 어떻게 처리할지(오류 반환 vs Jitter 기반 멱등 재시도)를 설계해야 합니다.",
      },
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
    code: "CS-11",
    title: "대용량 DB 확장: Replication, Partitioning, Sharding과 CAP/PACELC",
    subtitle:
      "Master-Replica 비동기 복제 지연과 Outbox, Partitioning vs Sharding·Consistent Hashing, CAP·PACELC와 Polyglot Persistence 5단계 스케일링",
    updatedAt: "2026-12-28",
    estimatedMinutes: 20,
    keyTerms: [
      {
        term: "Replication Lag",
        shortDef:
          "Primary(Master)의 Binlog/WAL 변경 사항이 네트워크를 타고 Replica(Read)에 비동기로 적용되는 시차 동안 구버전 데이터가 조회되는 현상입니다.",
      },
      {
        term: "Partitioning vs Sharding",
        shortDef:
          "단일 DB 인스턴스 안에서 테이블을 논리/물리 분할하는 **Partitioning**과, 데이터를 여러 독립 DB 서버로 분산 저장하는 **Sharding**입니다.",
      },
      {
        term: "Consistent Hashing",
        shortDef:
          "해시 링 위에 노드와 키를 배치해 샤드 노드가 추가·제거돼도 전체 데이터의 `1/N`만 이동시켜 리밸런싱 충격을 줄이는 라우팅 기법입니다.",
      },
      {
        term: "CAP vs PACELC",
        shortDef:
          "네트워크 단절(**P**) 시 일관성(**C**)·가용성(**A**) 중 택일하는 **CAP**에 더해, 정상 상태(**E**)에서도 지연(**L**)과 일관성(**C**)의 거래를 명시한 **PACELC**입니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-10까지 단일 DB 인스턴스의 인덱스, MVCC, 잠금 제어를 완성했습니다. 이제 단일 노드의 IOPS·저장 용량·쓰기 처리량 한계에 부딪혔을 때, 복제와 샤딩으로 수평 확장하면서 발생하는 복제 지연과 분산 일관성 트레이드오프를 다룹니다.",
      toNext:
        "DB를 복제·샤딩해도 DB 앞단의 읽기 트래픽을 흡수하지 못하면 디스크와 커넥션 풀이 먼저 고갈됩니다. Stage 4의 첫 편인 CS-12(`arch-caching-cdn-consistency`)로 넘어가 CDN·로컬·Redis 다계층 캐싱과 DB-캐시 정합성·스탬피드 방어 전략을 설계합니다.",
    },
    coreAxiom:
      "데이터베이스 확장은 단일 튜닝에서 시작해 복제·샤딩으로 나아가며, 분산 노드가 늘어나는 순간 모든 설계는 '복제 지연과 네트워크 단절 속에서 일관성(C)과 지연/가용성(L/A) 중 무엇을 우선할 것인가'라는 PACELC 선택으로 귀결됩니다.",
    metaphor:
      "단일 식당 주방(Single DB)이 붐비면 먼저 메뉴판을 정리하고(인덱스), 서빙만 맡는 분점(Read Replica)을 냅니다. 주문(쓰기) 자체가 주방 한 곳에서 감당 안 되면 강남점·강북점(Sharding)으로 손님을 쪼개야 하지만, 손님이 두 지점의 장부를 합쳐서 보려 하면(Cross-Shard Join) 계산이 느려지고 어렵습니다.",
    sections: [
      {
        id: "replication-lag-outbox",
        title: "Master-Replica 복제 지연(Lag)과 Read-Your-Own-Writes",
        takeaway:
          "비동기 복제는 쓰기 지연을 낮추는 대신 복제 시차 동안 구버전을 읽는 문제를 낳으므로, 쓰기 직후 읽기는 Primary로 붙이고 외부 전파는 Transactional Outbox로 안전하게 이어갑니다.",
        steps: [
          "읽기 트래픽이 80~90% 이상인 서비스는 **Primary(Write) + Read Replica(Read)** 구조로 읽기 부하를 수평 분산합니다.",
          "대부분의 운영 DB는 쓰기 성능 저하와 Replica 장애 전파를 피하기 위해 **비동기 복제**(또는 1대만 확인하는 Semi-Sync)를 씁니다. 이때 Primary가 커밋한 뒤 Replica가 Binlog/WAL을 재생하기 전 수십 ms~수 초 동안 **Replication Lag**이 발생합니다.",
          "사용자가 게시글을 작성(`POST`)하고 곧바로 리다이렉트(`GET`)됐는데 Replica에서 아직 반영 전이라 자기 글이 안 보이는 **Read-Your-Own-Writes** 깨짐 현상이 실무 단골 버그입니다.",
          "이를 막으려면 ① 방금 쓴 사용자 세션에 한해 일정 시간 동안 Primary로 라우팅(Sticky Primary)하거나 ② 결제·권한 변경 등 중요 읽기는 Primary 지정(`@Transactional(readOnly = false)` 또는 라우팅 어노테이션)을 씁니다. 또한 복제/메시지 브로커로의 상태 전파 유실은 **Transactional Outbox**(같은 DB 트랜잭션 내 Outbox 테이블 기록 후 CDC/릴레이 발행)로 보장합니다.",
        ],
        contrast: {
          problemTitle: "무조건적 Read/Write 분리 + 대량 배치로 인한 Lag 폭증",
          problemDetail:
            "Primary에서 100만 건 `UPDATE` 배치를 돌리면 Replica의 단일/소수 복제 스레드가 밀려 Lag가 수십 초로 벌어지고, 방금 회원가입·주문한 유저가 Replica에서 '존재하지 않는 주문' 404 에러를 겪습니다.",
          solutionTitle: "Critical Read Primary 고정 + LSN 기반 대기 / Outbox",
          solutionDetail:
            "쓰기 직후 본인 조회나 정산 검증 읽기는 Primary(또는 유저별 `lastWriteTimestamp` 창 안의 Primary Sticky)로 보내고, 대량 배치는 청크 분할(Chunking)로 복제 지연을 통제하며, 타 시스템 연동은 **Outbox + CDC**로 분리합니다.",
        },
        realWorldBridge:
          "MySQL InnoDB Cluster(Group Replication)나 Aurora처럼 스토리지·쿼럼 복제를 쓰더라도 지연과 비용의 트레이드오프는 남아 있으므로, Spring `AbstractRoutingDataSource` 설계 시 '읽기 전용 = 무조건 Replica'가 아니라 '지연 허용 가능한 읽기 = Replica'로 기준을 세워야 합니다.",
      },
      {
        id: "partitioning-sharding-hashing",
        title: "Partitioning vs Sharding, 샤드 키 설계와 Consistent Hashing",
        takeaway:
          "Partitioning은 단일 DB의 관리·인덱스 효율을 높여주지만 쓰기 용량 한계는 못 넘으며, Sharding 시에는 Cross-Shard 조인을 피하는 샤드 키와 리밸런싱 충격이 적은 Consistent Hashing이 핵심입니다.",
        steps: [
          "**Partitioning**은 단일 DB 인스턴스 내부에서 거대 테이블을 날짜(Range)나 해시 기준으로 물리 파일만 쪼개 **Partition Pruning**으로 스캔 범위를 줄이고 오래된 파티션을 `DROP`하기 쉽게 만듭니다. 단, 단일 장비의 CPU·IOPS 한계는 공유합니다.",
          "**Sharding**은 데이터를 여러 독립 DB 노드에 쪼개 **쓰기 처리량과 저장 용량까지 수평 확장**합니다. 하지만 샤드가 나뉘면 샤드 간 `JOIN`, 전역 `ORDER BY`, 분산 트랜잭션(2PC) 비용이 급증하므로 모든 핵심 쿼리가 단일 샤드(`user_id` 또는 `tenant_id` 기준) 안에서 끝나도록 **Shard Key**를 잡아야 합니다.",
          "단순 모듈러 해시(`hash(key) % N`)로 샤드를 나누면 서버가 `N`대에서 `N+1`대로 늘어날 때 거의 모든 키의 위치가 바뀌어 대규모 데이터 이동이 발생합니다.",
          "**Consistent Hashing**은 0~2^32 해시 링 위에 가상 노드(Virtual Nodes, 부하 균등화)와 함께 DB 샤드를 배치해 노드 추가·제거 시 인접 구간의 **`1/N` 데이터만 이동**시킵니다. 실무 RDBMS 샤딩에서는 링에 더해 논리 샤드(예: 1,024개 버킷)를 미리 쪼개 물리 노드에 매핑하는 Lookup/Directory 방식도 널리 씁니다.",
        ],
        comparison: {
          title: "Table Partitioning vs Horizontal Sharding",
          headers: ["구분", "인프라 범위 및 확장 대상", "장점 및 제약"],
          rows: [
            ["`Partitioning`", "단일 DB 노드 내부 분할", "SQL 변경 불필요, Partition Pruning 및 빠른 데이터 아카이빙(`DROP`); 단일 노드 IOPS 한계"],
            ["`Sharding`", "복수 독립 DB 노드로 분산", "쓰기·용량 무한 수평 확장; Cross-Shard 조인·집계·분산 트랜잭션 불가/고비용"],
          ],
        },
        realWorldBridge:
          "대용량 멀티테넌트 B2B SaaS나 메신저 서비스는 `tenant_id`나 `channel_id`를 샤드 키로 잡아 대부분 API가 1개 샤드 안에서 완결되게 설계합니다.",
      },
      {
        id: "cap-pacelc-polyglot-scaling",
        title: "CAP vs PACELC, Polyglot Persistence와 5단계 데이터 스케일링",
        takeaway:
          "실무 분산 시스템은 장애 시(P)뿐 아니라 평상시(E)에도 지연(L)과 일관성(C) 사이를 조율하며, 워크로드 성격에 따라 B+Tree RDB와 LSM-Tree NoSQL을 조합합니다.",
        steps: [
          "**CAP 정리**는 네트워크 단절(**P**) 상황에서 **일관성(C)**과 **가용성(A)**을 동시에 만족할 수 없다는 원칙입니다. 그러나 네트워크 분단(P)이 없는 평상시에도 모든 노드가 동기 합의를 기다리면 응답 지연이 커지므로, 이를 보완한 **PACELC**(`If P -> A or C; Else -> L or C`)로 시스템을 분류합니다.",
          "금융 원장이나 분산 코디네이터(ZooKeeper/etcd)는 `PC/EC`(장애 시에도, 평시에도 일관성 우선), 실시간 피드·장바구니(Cassandra/DynamoDB)는 보통 `PA/EL`(가용성과 저지연 우선, 최종 일관성) 성격을 띱니다.",
          "저장 엔진 구조에서도 트랜잭션·범위 조회에 강한 **B+Tree RDBMS**와, 모든 쓰기를 메모리(MemTable)·WAL에 순차 추가한 뒤 SSTable로 병합(Compaction)해 초고속 쓰기를 내는 **LSM-Tree NoSQL(Cassandra, RocksDB)**을 용도별로 섞어 쓰는 **Polyglot Persistence**가 표준입니다.",
          "실무 DB 스케일링은 무턱대고 샤딩부터 하지 않고 **① 인덱스·쿼리 튜닝 → ② 수직 확장(Scale-Up) → ③ Read Replica + 캐시(Redis) → ④ 파티셔닝·아카이빙(Hot/Cold 분리) → ⑤ 수평 샤딩 · CQRS/NoSQL 분리**의 5단계를 밟는 것이 운영 복잡도를 최소화합니다.",
        ],
        realWorldBridge:
          "주문·결제 코어는 ACID가 보장되는 PostgreSQL/MySQL(CP 성향)에 두고, 초당 수십만 건 쌓이는 클릭 로그·IoT 시계열은 LSM-Tree 기반 Cassandra/ClickHouse(PA/EL 성향)로 분리하는 구조가 대표적입니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  App["App Service"] -->|"1. Critical Write / Sticky Read"| Primary["Primary DB (B+Tree + Outbox)"]
  Primary -->|"Async Binlog / WAL"| Rep["Read Replicas (Eventual Read)"]
  Primary -->|"CDC / Outbox Relay"| MQ["Event Bus (Kafka)"]
  App -->|"2. High-Throughput Logs"| LSM["NoSQL (LSM-Tree, PA/EL)"]
  App -->|"3. Scale Out Beyond 1 Node"| Router["Shard Router (Consistent Hash)"]
  Router --> S1["Shard 1 (User 0..N)"]
  Router --> S2["Shard 2 (User N+1..M)"]`,
    diagramCaption:
      "단일 노드 한계를 넘을 때 Primary-Replica 복제와 Outbox 비동기 전파, Consistent Hashing 기반 샤딩, 워크로드별 NoSQL 분리를 조합합니다.",
    decisionMatrix: [
      {
        scenario: "로그·이력 테이블이 수억 건으로 커져 인덱스 성능과 삭제가 느림",
        choice: "월/일 단위 Range **Partitioning** + 오래된 파티션 `DROP` & 콜드 스토리지(S3) 이관",
        why: "아직 쓰기 QPS는 단일 노드에서 감당 가능하므로 샤딩 복잡도 없이 조회 범위와 삭제 비용(`DELETE` 대신 `DROP`)만 즉시 줄입니다.",
        pitfall: "파티션 키(`created_at`)가 `WHERE` 조건에 빠지면 모든 파티션을 다 뒤져 오히려 느려집니다.",
      },
      {
        scenario: "단일 Primary의 쓰기 IOPS·디스크 용량 자체가 포화",
        choice: "**Sharding** 도입 (조회 패턴 기준 단일 샤드 키 선정 + Consistent Hashing/버킷 매핑)",
        why: "쓰기 부하와 버퍼 풀 작업셋을 여러 물리 노드로 분산해야만 확장할 수 있습니다.",
        pitfall: "샤딩 전에 인덱스 튜닝·캐싱·읽기 복제·불필요한 쓰기 제거가 선행되지 않으면 운영 난이도만 폭증합니다.",
      },
      {
        scenario: "결제 원장 vs 소셜 좋아요·실시간 조회수 저장소 선택",
        choice: "결제 원장은 RDBMS(`PC/EC`), 대규모 쓰기 로그는 LSM-Tree NoSQL(`PA/EL`)",
        why: "PACELC 트레이드오프에 맞춰 금전 정합성은 동기 일관성을, 대량 쓰기·가용성은 최종 일관성과 순차 쓰기 엔진을 택합니다.",
        pitfall: "NoSQL에 임의 다중 조건 `JOIN`과 강한 트랜잭션을 기대하면 애플리케이션 코드가 괴물이 됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs11-repl-lag",
        question:
          "Read/Write 분리 아키텍처에서 사용자가 게시글을 수정한 직후 새로고침했을 때 옛날 내용이 보이는 현상(Replication Lag)을 실무적으로 어떻게 해결하나요?",
        intent: "Read-Your-Own-Writes 보장과 복제 지연 대응 패턴 3가지 이상 제시 여부",
        modelAnswer:
          "크게 3가지 전략을 상황에 맞게 조합합니다. 첫째, 쓰기 작업 직후 1~3초(예상 최대 Lag) 동안 해당 사용자의 세션/토큰에 플래그를 두어 모든 읽기를 Primary로 보내는 **Sticky Primary 라우팅**입니다. 둘째, 결제 내역이나 마이페이지 수정 직후처럼 즉시 일관성이 필수인 API는 명시적으로 Primary DataSource를 타도록 지정합니다. 셋째, 클라이언트가 쓰기 응답 시 받은 DB의 **LSN/GTID 위치**를 다음 읽기 요청에 실어 보내면 Replica가 해당 위치까지 복제를 따라잡은 뒤 응답하게 하거나, 쓰기 응답 자체에 최신 데이터(또는 캐시 갱신)를 실어 내려주는 방식을 씁니다.",
        followUp:
          "복제 방식을 아예 Synchronous Replication으로 바꾸면 해결되지 않나요? (모든 Replica의 응답을 기다리면 Replica 1대만 느려지거나 죽어도 전체 서비스의 쓰기가 멈추고(가용성 저하) 지연이 급증하므로, 보통 핵심 금융 원장이 아닌 이상 비동기·Semi-Sync를 쓰고 읽기 라우팅으로 보완합니다.)",
      },
      {
        id: "qa-cs11-sharding-key",
        question:
          "대규모 커머스 주문 테이블을 샤딩할 때 `order_id`, `user_id`, `created_at` 중 무엇을 샤드 키로 잡는 게 좋으며, 왜 단순 `hash % N` 대신 Consistent Hashing을 쓰나요?",
        intent: "Hotspot 방지, Cross-Shard 쿼리 최소화, 리밸런싱 비용(Consistent Hashing) 이해 검증",
        modelAnswer:
          "`created_at`은 모든 신규 주문이 최신 날짜 샤드 한 대에만 몰리는 **Write Hotspot**을 만듭니다. `order_id`는 쓰기는 고르게 퍼지지만 '내 주문 목록 조회' 때마다 모든 샤드를 다 찔러야 하는 **Scatter-Gather** 문제가 생깁니다. 따라서 사용자별 주문 목록 조회가 핵심이라면 `user_id`를 샤드 키로 잡고(단, `order_id` 내부에 샤드 번호 비트를 인코딩해 단건 주문 조회도 라우팅 가능하게 설계) 셀러 정산 등 반대 축 조회는 비동기 CDC 기반 별도 검색/분석 저장소(Elasticsearch 등)로 분리합니다. 또한 단순 `hash % N`은 노드 추가 시 거의 모든 키(`(N-1)/N`)가 재배치되지만, **Consistent Hashing**(가상 노드 포함)은 인접 구간 **`1/N`만 이관**하면 되므로 증설 충격이 훨씬 작습니다.",
        followUp:
          "만약 `user_id` 기준 샤딩인데 특정 대형 법인 계정(B2B) 한 곳에 주문이 50% 몰리는 Celebrity Hotspot이 생기면 어떻게 하나요? (`user_id` 뒤에 버킷 접미사를 붙이는 Salting이나 해당 대형 테넌트만 전용 샤드로 격리하는 매핑 테이블(Directory Sharding)을 결합합니다.)",
      },
    ],
    examTraps: [
      {
        trap: "CAP 정리에서 네트워크 장애가 없는 평상시에도 C와 A 중 하나를 포기해야 한다고 설명하는 경우",
        reason: "CAP은 **Partition(P) 장애 상황**에서의 선택을 말하며, 정상 상태의 지연(L)과 일관성(C) 트레이드오프를 다루는 개념은 **PACELC**입니다.",
        fix: "면접에서는 CAP과 함께 PACELC를 언급해 '평상시 동기 복제로 인한 지연(L) vs 강한 일관성(C)'까지 짚어주면 훨씬 정확합니다.",
      },
      {
        trap: "데이터가 조금 느려졌다고 바로 샤딩부터 도입하려는 경우",
        reason: "샤딩을 도입하는 순간 외래키, 다중 테이블 조인, 전역 유니크 제약, 분산 트랜잭션, 스키마 마이그레이션 난이도가 기하급수적으로 올라갑니다.",
        fix: "인덱스·쿼리 튜닝 → 캐시(Redis) → Read Replica → 파티셔닝·아카이빙 순서로 충분히 뽑아낸 뒤 마지막 수단으로 샤딩을 택합니다.",
      },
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
