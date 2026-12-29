import { stage1Slide05DeepDive } from "./stage-1-slide-05";
import type { CsSlideDeepDive } from "../types";

const stage1Slide02DeepDive: CsSlideDeepDive = {
  slug: "slide-02-latency-matrix",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 2,
  imagePath: "/images/cs-slides/stage-1/slide-02.jpg",
  title: "지연 시간의 물리적 거리 비유 (Latency Matrix)",
  subtitle:
    "L1 캐시(0.5ns)와 디스크·네트워크 I/O(10~150ms) 사이의 3,000만 배 격차를 물리적 거리 감각으로 환산하고, 병목 지점을 잘못 짚는 흔한 실수를 교정한다.",
  readingMinutes: 8,
  coreQuestion:
    "CPU 연산 몇 줄을 미세 최적화하는 것보다 불필요한 네트워크 왕복이나 디스크 I/O 한 번을 줄이는 게 왜 압도적으로 큰 성능 이득을 만들까? 나노초(ns)와 밀리초(ms)의 실제 체감 격차는 얼마나 클까?",
  conceptCards: [
    {
      label: "TIER 01 · CPU REGISTER / L1",
      title: "L1 캐시 (0.5ns ~ 1ns)",
      sharedOrIsolated: "격리 (Isolated)",
      summary:
        "코어 바로 옆에 붙은 SRAM 기반 초고속 캐시로, 물리적 거리로 치면 책상 위 1m 거리에서 집어 오는 속도입니다.",
      backendImpact:
        "핫 루프(Hot Loop)의 핵심 데이터와 분기 예측이 L1 캐시에 안착하면 초당 수십억 건의 연산을 지연 없이 소화합니다.",
    },
    {
      label: "TIER 02 · L2 / L3 CACHE",
      title: "L2(7ns) · L3 캐시(20~40ns)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "코어 전용 L2를 지나 소켓 내 모든 코어가 공유하는 L3 캐시로 넘어가면 지연이 10~40배 늘어납니다.",
      backendImpact:
        "스레드가 다른 코어로 밀려나면(Migration) 기존 L1/L2를 못 쓰고 L3나 RAM을 뒤져야 해 꼬리 지연(p99)이 튑니다.",
    },
    {
      label: "TIER 03 · MAIN MEMORY",
      title: "DRAM / 메인 메모리 (100ns)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "L1(1m) 기준으로 약 200m 밖 편의점에 다녀오는 시간입니다. 용량은 크지만 캐시 미스 시 매번 치러야 하는 기본 비용입니다.",
      backendImpact:
        "Redis가 '빠르다'고 할 때도 내부 데이터 접근은 DRAM(100ns) + 루프백/네트워크(수십~수백 µs) 비용이 합산됩니다.",
    },
    {
      label: "TIER 04 · STORAGE & NETWORK",
      title: "NVMe SSD(100µs) · HDD/원격 네트워크(10~150ms)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "NVMe 랜덤 읽기는 수십~100µs, HDD 시크나 대륙 간 패킷 왕복은 10~150ms로 책상(1m) 대비 부산~유럽을 다녀오는 격차입니다.",
      backendImpact:
        "API 핸들러 안에서 N+1 쿼리나 직렬 외부 HTTP 호출이 10번만 발생해도 CPU 최적화 전부를 무력화시킵니다.",
    },
  ],
  comparisonTable: {
    title: "계층별 실제 지연 시간과 1m 물리 거리 환산표",
    headers: ["저장/전송 계층", "실제 지연 시간", "1ns = 1m 환산 거리", "백엔드 실무 대응"],
    rows: [
      ["L1 캐시 참조", "0.5 ~ 1 ns", "책상 위 (0.5 ~ 1m)", "캐시 친화적 자료구조(배열, 연속 메모리)"],
      ["L2 / L3 캐시 참조", "7 ~ 40 ns", "옆 건물 (7 ~ 40m)", "코어 고정(Affinity), False Sharing 제거"],
      ["메인 메모리(DRAM) 참조", "100 ns", "동네 편의점 (100m)", "인메모리 캐시(Caffeine/Redis) 히트율 확보"],
      ["NVMe SSD 4KB 랜덤 읽기", "50 ~ 150 µs", "서울 ~ 천안 (50 ~ 150km)", "인덱스 커버링, 순차 I/O(WAL/Append-only)"],
      ["동일 리전 네트워크 왕복", "0.5 ~ 2 ms", "서울 ~ 지구 반 바퀴", "파이프라이닝, 배치 요청, 커넥션 풀 재사용"],
      ["디스크 Seek / 대륙 간 RTT", "10 ~ 150 ms", "지구 ~ 달 왕복 수준", "비동기 큐 분리, CDN 엣지 캐싱, 타임아웃 격리"],
    ],
  },
  kernelDeepDive: {
    title: "커널 내부로 한 걸음 더: I/O가 유독 느린 세 가지 하드웨어·커널 이유",
    lead: "디스크와 네트워크가 RAM보다 수만 배 느린 이유는 물리적 매체 차이뿐 아니라, 커널 경계와 인터럽트·DMA 경로를 반드시 거쳐야 하기 때문입니다.",
    points: [
      {
        title: "1. 유저→커널 모드 전환과 VFS/네트워크 스택 통과",
        detail:
          "`read()`나 `recv()` 시스템 콜을 호출하면 CPU는 특권 수준(Ring 3 → Ring 0)을 바꾸고, VFS·페이지 캐시·파일시스템(ext4/XFS)·블록 계층 또는 TCP/IP 소켓 버퍼를 차례로 통과합니다. 단순 메모리 포인터 역참조와는 차원이 다른 명령어 수천~수만 개가 소모됩니다.",
      },
      {
        title: "2. NVMe 인터럽트 대기와 컨텍스트 스위칭 연쇄",
        detail:
          "페이지 캐시에 없는 데이터를 디스크에서 읽어야 할 때 커널은 현재 스레드를 Sleep 큐로 옮기고 다른 스레드로 전환합니다. 이후 NVMe 컨트롤러가 DMA로 RAM에 데이터를 채우고 하드웨어 인터럽트를 쏘면 그제야 스레드가 깨어나므로, 순수 미디어 지연 외에 스케줄링 지연까지 얹힙니다.",
      },
      {
        title: "3. PCIe 버스 직렬화와 네트워크 꼬리 지연(Tail Latency)",
        detail:
          "같은 랙(Rack) 안의 Redis/DB 호출도 TCP 패킷 캡슐화, NIC 링 버퍼, 스위치 큐잉, 상대 서버 커널의 `epoll` 웨이크업을 거칩니다. 단 1%의 패킷 재전송이나 스위치 혼잡만 걸려도 수십 ms의 꼬리 지연이 즉시 튀어나옵니다.",
      },
    ],
  },
  codeExample: {
    title: "N+1 직렬 DB 왕복(수십 ms) vs IN 절 일괄 조회(1ms 미만) 지연 차이",
    language: "java",
    code: `// [안티 패턴] 주문 50건마다 DB 네트워크 왕복 50회 -> 50 * 1.5ms = 75ms 낭비
public List<OrderSummary> loadSummariesSlow(List<Long> orderIds) {
    List<OrderSummary> result = new ArrayList<>();
    for (Long id : orderIds) {
        // 매 반복마다 커널 소켓 write -> 네트워크 RTT -> DB 인덱스 조회 반복
        Order order = orderRepository.findById(id).orElseThrow();
        result.add(OrderSummary.from(order));
    }
    return result;
}

// [권장 패턴] 1회 네트워크 왕복으로 배치 조회 -> RTT 비용을 1/50로 축소
public List<OrderSummary> loadSummariesFast(List<Long> orderIds) {
    Map<Long, Order> orderMap = orderRepository.findAllByIdIn(orderIds).stream()
            .collect(Collectors.toMap(Order::getId, Function.identity()));
    return orderIds.stream()
            .map(id -> OrderSummary.from(orderMap.get(id)))
            .toList();
}`,
    explanation:
      "자바 스트림이나 루프 문법을 아무리 최적화해도 100ns 단위를 아끼는 데 그칩니다. 반면 네트워크 왕복(ms 단위)을 50번에서 1번으로 줄이면 즉시 수십 ms가 사라집니다. 백엔드 성능 개선은 항상 가장 느린 계층(I/O)을 먼저 제거하는 순서로 접근해야 합니다.",
  },
  realWorldSystems: {
    title: "실무 아키텍처는 지연 시간 격차를 어떻게 설계로 흡수하는가",
    headers: ["시스템 / 패턴", "공략하는 지연 계층", "설계 메커니즘"],
    rows: [
      [
        "L1 로컬 캐시 + Redis 2단 캐시",
        "네트워크 RTT(1ms) → DRAM(100ns)",
        "변경 빈도가 낮은 핫 키는 JVM Caffeine(로컬 RAM)에 두고, 공유 상태는 Redis에 두어 DB 디스크 I/O 차단",
      ],
      [
        "Kafka / WAL (Write-Ahead Log)",
        "랜덤 디스크 I/O → 순차 I/O + 페이지 캐시",
        "B-Tree 랜덤 쓰기 대신 파일 끝에 순차 Append만 수행하고 OS 페이지 캐시 + `fsync` 배치로 처리량 극대화",
      ],
      [
        "HTTP Keep-Alive & gRPC 멀티플렉싱",
        "TCP 3-Way Handshake(1 RTT) + TLS(1~2 RTT)",
        "매 요청마다 연결을 새로 맺지 않고 커넥션 풀을 유지해 초기 왕복 지연 제거",
      ],
      [
        "DataLoader / GraphQL Batch",
        "N+1 원격 호출 직렬화 지연",
        "동일 이벤트 루프 틱 안의 단건 키들을 모아 단일 `IN` 쿼리나 배치 RPC로 병합 실행",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "사내 API 응답 시간이 평균 120ms인데, 프로파일러를 보니 비즈니스 로직(JSON 파싱·계산)은 3ms이고 나머지 117ms가 외부 서비스 3곳을 차례로 호출하는 데 쓰이고 있습니다. 어떤 계층을 어떻게 손봐야 가장 효과가 클까요?",
      hint: "직렬 I/O 왕복 횟수와 병렬화(`CompletableFuture` 등), 로컬 캐싱 가능 여부를 구분해 보세요.",
      answer:
        "3ms의 CPU 로직을 1ms로 줄여봤자 전체 응답은 118ms입니다. 서로 의존성이 없는 외부 호출이라면 병렬(`CompletableFuture.allOf` 또는 가상 스레드)로 묶어 가장 느린 1곳의 RTT로 합치고, 자주 바뀌지 않는 응답은 Redis나 로컬 캐시로 내려 ms 단위 네트워크 왕복 자체를 없애야 합니다.",
      backendTakeaway:
        "성능 튜닝 전에는 반드시 분산 트레이싱(OpenTelemetry)으로 CPU 시간과 I/O 대기 시간의 비중부터 분리 측정하세요.",
    },
    {
      question:
        "HDD나 랜덤 디스크 I/O를 피하기 위해 Kafka와 MySQL InnoDB Redo Log는 어떤 공통된 저장 전략을 사용할까요?",
      hint: "디스크 헤드 이동(Seek) 없이 파일의 어디에 데이터를 기록하는지 떠올려 보세요.",
      answer:
        "둘 다 **순차 쓰기(Append-only Sequential Write)**와 **OS 페이지 캐시(Page Cache)**를 적극 활용합니다. 랜덤 위치에 덮어쓰지 않고 로그 파일 끝에만 이어 붙이면 디스크 Seek 지연이 사라지고, 커널 페이지 캐시가 여러 쓰기를 모아서(Write Coalescing) 블록 장치로 내려보냅니다.",
      backendTakeaway:
        "DB 인덱스가 많아질수록 INSERT 시 B-Tree 랜덤 I/O가 증가해 쓰기 성능이 급락하므로, 불필요한 세컨더리 인덱스를 줄이는 것도 지연 격차 관리의 핵심입니다.",
    },
  ],
  backToChapterId: "ch1-latency-cache",
};

const stage1Slide03DeepDive: CsSlideDeepDive = {
  slug: "slide-03-memory-hierarchy-locality",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 3,
  imagePath: "/images/cs-slides/stage-1/slide-03.jpg",
  title: "메모리 계층 구조와 시간적·공간적 지역성",
  subtitle:
    "CPU와 DRAM의 속도 격차인 Memory Wall을 하드웨어는 어떻게 시간적·공간적 지역성과 64바이트 캐시 라인, 프리페처(Prefetcher)로 돌파하는지 해부한다.",
  readingMinutes: 8,
  coreQuestion:
    "RAM보다 수백 배 빠른 CPU가 매번 RAM을 기다리다 멈추지 않고 제 속도를 내려면, 하드웨어는 어떤 가정(지역성) 아래 데이터를 미리 캐시에 퍼 올려야 할까?",
  conceptCards: [
    {
      label: "PRINCIPLE 01 · TEMPORAL",
      title: "시간적 지역성 (Temporal Locality)",
      sharedOrIsolated: "격리 (Isolated)",
      summary:
        "방금 참조한 메모리 주소는 가까운 미래(루프 카운터, 핫 메서드, 자주 쓰는 설정값)에 다시 참조될 확률이 높다는 원리입니다.",
      backendImpact:
        "최근 사용 데이터를 L1/L2 캐시에 남겨두면 DRAM 접근 없이 처리됩니다. 애플리케이션의 LRU 캐시 설계도 같은 철학입니다.",
    },
    {
      label: "PRINCIPLE 02 · SPATIAL",
      title: "공간적 지역성 (Spatial Locality)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "주소 `A`를 읽으면 그 바로 옆 주소 `A+1`, `A+2`도 곧 읽을 가능성이 높다는 원리로, CPU는 64바이트 캐시 라인 단위로 퍼 옵니다.",
      backendImpact:
        "연속 배열(`ArrayList`) 순회가 포인터를 타고 흩어진 연결 리스트(`LinkedList`) 순회보다 수 배~수십 배 빠른 결정적 이유입니다.",
    },
    {
      label: "HARDWARE UNIT · CACHE LINE",
      title: "64바이트 캐시 라인 (Cache Line)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "x86-64/ARM 대부분 CPU에서 RAM과 L1/L2/L3 사이를 오가는 최소 전송 단위입니다. 1바이트를 읽어도 64바이트가 함께 올라옵니다.",
      backendImpact:
        "객체 크기를 줄여 한 캐시 라인 안에 자주 쓰는 필드를 모으면(Cache Packing) 캐시 히트율이 크게 올라갑니다.",
    },
    {
      label: "HARDWARE UNIT · PREFETCHER",
      title: "하드웨어 프리페처 (Hardware Prefetcher)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "일정한 간격(Stride)으로 메모리를 순회하는 패턴을 감지하면 CPU가 다음 캐시 라인을 미리 L1/L2로 당겨 놓습니다.",
      backendImpact:
        "B+Tree 페이지 스캔이나 배열 순차 탐색에서는 프리페처가 완벽히 작동하지만, 해시맵/랜덤 포인터 추적(Pointer Chasing)은 프리페처를 무력화합니다.",
    },
  ],
  comparisonTable: {
    title: "자료구조 및 접근 패턴별 캐시 지역성 비교",
    headers: ["접근 패턴 / 자료구조", "메모리 배치 특성", "공간적 지역성 & 프리페처", "성능 특성"],
    rows: [
      [
        "기본형 배열 (`int[]`, `long[]`)",
        "물리/가상 주소가 연속 배치",
        "최상 — 64B 캐시 라인당 8~16개 원소 동시 적재",
        "하드웨어 프리페처가 완벽히 예측, 최고 속도",
      ],
      [
        "객체 배열 (`List<Order>`)",
        "참조 포인터는 연속, 실제 객체는 힙에 분산",
        "중간 — 포인터 역참조 시 힙 곳곳으로 점프",
        "GC 압축(Compaction) 이후에야 지역성 회복",
      ],
      [
        "연결 리스트 (`LinkedList`)",
        "노드마다 `malloc`/힙 할당으로 주소 분산",
        "최악 — 매 노드마다 캐시 미스(Pointer Chasing)",
        "이론상 O(1) 삽입보다 캐시 미스 비용이 훨씬 큼",
      ],
      [
        "DB B+Tree 리프 페이지 스캔",
        "16KB 페이지 내 정렬된 레코드 연속 저장",
        "우수 — 페이지 한 번 올리면 인접 키 연속 판독",
        "InnoDB 범위 검색(`BETWEEN`)이 빠른 핵심 이유",
      ],
    ],
  },
  kernelDeepDive: {
    title: "커널 내부로 한 걸음 더: Memory Wall을 넘는 하드웨어·커널 협동 전략",
    lead: "CPU 코어 내부의 아웃오브오더(OoO) 실행 엔진과 캐시 계층, 그리고 OS의 페이지 캐시 모두 '다음에 무엇을 쓸지 예측해 미리 가져온다'는 동일한 원리로 움직입니다.",
    points: [
      {
        title: "1. VIPT (Virtually Indexed, Physically Tagged) L1 캐시 구조",
        detail:
          "CPU가 L1 캐시를 찾을 때 매번 TLB 주소 변환이 끝날 때까지 기다리면 너무 느립니다. 그래서 현대 CPU는 가상 주소의 하위 비트로 캐시 셋을 먼저 찾고(Index), 동시에 TLB에서 나온 물리 주소로 태그를 비교(Tag)해 1~4사이클 안에 L1 히트를 판정합니다.",
      },
      {
        title: "2. 커널의 Read-Ahead (파일시스템 공간적 지역성)",
        detail:
          "리눅스 커널의 페이지 캐시도 CPU 캐시와 똑같은 공간적 지역성을 활용합니다. 애플리케이션이 파일에서 4KB만 순차로 읽어도 커널은 곧 다음 블록을 읽을 것이라 판단해 `readahead`로 최대 128KB 이상을 미리 디스크에서 퍼 올려 둡니다.",
      },
      {
        title: "3. 포인터 체이싱(Pointer Chasing)이 CPU 파이프라인을 세우는 이유",
        detail:
          "현재 노드의 `next` 포인터를 RAM에서 읽어와야 다음 주소를 알 수 있는 구조에서는 CPU가 다음 명령어를 투기적으로 미리 실행할 수 없습니다. 결국 메모리 지연(100ns = 약 300~400 클럭 사이클) 동안 실행 유닛이 놀게 됩니다.",
      },
    ],
  },
  codeExample: {
    title: "배열 순차 접근(Row-major) vs 도약 접근(Column-major) 캐시 미스 비교",
    language: "c",
    code: `#include <stdint.h>
#define N 4096

static int32_t matrix[N][N];

// [Fast] Row-major: 주소가 4바이트씩 연속 증가 -> 64B 캐시 라인당 16개 원소 히트!
int64_t sum_row_major(void) {
    int64_t total = 0;
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            total += matrix[r][c];
        }
    }
    return total;
}

// [Slow] Column-major: 매 접근마다 16KB(4096 * 4B)씩 점프 -> 매번 L1/L2 캐시 미스
int64_t sum_col_major(void) {
    int64_t total = 0;
    for (int c = 0; c < N; c++) {
        for (int r = 0; r < N; r++) {
            total += matrix[r][c];
        }
    }
    return total;
}`,
    explanation:
      "두 함수는 정확히 같은 횟수(1,677만 번)의 덧셈을 수행하지만, `sum_col_major`는 매 반복마다 다른 캐시 라인과 다른 메모리 페이지를 건드려 L1/L2/TLB 미스를 연쇄로 일으킵니다. 빅오(Big-O) 시간복잡도가 같아도 메모리 배치에 따라 실행 시간은 5~15배 이상 벌어집니다.",
  },
  realWorldSystems: {
    title: "실무 시스템은 캐시 지역성을 어떻게 극대화하는가",
    headers: ["시스템 / 기술", "지역성 적용 기법", "실무 효과"],
    rows: [
      [
        "MySQL InnoDB 클러스터드 인덱스",
        "PK 순서대로 리프 페이지(16KB)에 행 데이터 물리적 인접 배치",
        "최근 주문 범위 조회(`WHERE id BETWEEN ...`) 시 최소 디스크/버퍼 풀 페이지 읽기로 처리",
      ],
      [
        "ClickHouse / Parquet (컬럼나 저장소)",
        "같은 컬럼 값만 연속 블록에 압축 배치",
        "집계(`SUM`, `AVG`) 시 불필요한 컬럼을 캐시 라인에 올리지 않아 분석 쿼리 수십 배 가속",
      ],
      [
        "Go Slice / Rust Vec",
        "값(Value) 타입을 힙 포인터 없이 연속 메모리에 인라인 저장",
        "자바의 박싱된 `List<Integer>` 대비 포인터 역참조 제거 및 CPU 캐시 효율 극대화",
      ],
      [
        "LMAX Disruptor Ring Buffer",
        "사전 할당된 연속 배열 슬롯 재사용",
        "이벤트 소비 시 공간적 지역성과 하드웨어 프리페처 혜택을 100% 누림",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "시간복잡도가 똑같이 O(N)인데도 자바에서 `ArrayList` 순회보다 `LinkedList` 순회가 실측에서 훨씬 느리고, `LinkedList` 중간 삭제가 이론상 O(1)인데도 실무에서 거의 안 쓰이는 이유는 무엇일까요?",
      hint: "삭제 지점까지 찾아가는 비용과, 각 노드가 힙 메모리 어디에 놓이는지(캐시 라인)를 연결해 보세요.",
      answer:
        "`LinkedList`는 노드마다 별도 객체로 할당되어 힙 메모리 곳곳에 흩어집니다. 순회할 때마다 포인터를 따라 점프(Pointer Chasing)해야 해서 공간적 지역성이 0에 가깝고, 매 노드마다 L1/L2 캐시 미스가 발생합니다. 반면 `ArrayList`는 내부 배열이 연속되어 있어 캐시 라인 한 번에 여러 원소 참조를 올리고 하드웨어 프리페처까지 돕습니다.",
      backendTakeaway:
        "대부분의 백엔드 데이터 구조는 Big-O 차수보다 캐시 친화성(연속 메모리)이 실제 처리량을 결정합니다.",
    },
    {
      question:
        "InnoDB에서 `AUTO_INCREMENT` PK 대신 랜덤 UUIDv4를 PK(클러스터드 인덱스)로 쓰면 시간이 지날수록 INSERT 성능이 급락하는 이유를 지역성 관점에서 설명해 보세요.",
      hint: "리프 페이지가 정렬된 상태를 유지할 때 랜덤 키가 어느 페이지로 꽂히는지 떠올려 보세요.",
      answer:
        "`AUTO_INCREMENT`는 항상 맨 마지막 리프 페이지에만 추가되어 버퍼 풀의 특정 페이지만 뜨겁게 유지(시간적·공간적 지역성)합니다. 반면 랜덤 UUIDv4는 인덱스 트리 전체의 무작위 페이지에 삽입을 요구하므로, 버퍼 풀 캐시 미스가 급증하고 페이지 분할(Page Split)과 랜덤 디스크 I/O를 유발합니다.",
      backendTakeaway:
        "분산 PK가 필요하다면 완전 랜덤 UUIDv4 대신 시간 순 정렬이 보장되는 **UUIDv7**이나 **ULID / Snowflake ID**를 선택해야 합니다.",
    },
  ],
  backToChapterId: "ch1-latency-cache",
};

const stage1Slide04DeepDive: CsSlideDeepDive = {
  slug: "slide-04-false-sharing-padding",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 4,
  imagePath: "/images/cs-slides/stage-1/slide-04.jpg",
  title: "거짓 공유(False Sharing) 현상과 Padding 최적화",
  subtitle:
    "멀티코어 CPU의 MESI 캐시 일관성 프로토콜이 어떻게 락 없는 코드에서조차 캐시 무효화 폭풍을 일으키는지, 그리고 64바이트 패딩으로 어떻게 격리하는지 분석한다.",
  readingMinutes: 9,
  coreQuestion:
    "스레드 1은 변수 X만 고치고 스레드 2는 변수 Y만 고쳐서 논리적으로 공유 자원이 전혀 없는데도, 왜 멀티코어 확장성이 오히려 떨어지고 CPU 속도가 뚝 떨어질까?",
  conceptCards: [
    {
      label: "COHERENCY · CACHE LINE",
      title: "일관성 단위 = 64바이트 캐시 라인",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "하드웨어는 변수 단위(8바이트)가 아니라 64바이트 캐시 라인 단위로 코어 간 메모리 일관성을 맞춥니다.",
      backendImpact:
        "서로 다른 스레드가 쓰는 두 필드가 인접 선언되어 한 64B 라인에 들어가면 물리적으로는 같은 자원을 다투는 꼴이 됩니다.",
    },
    {
      label: "PROTOCOL · MESI",
      title: "MESI 캐시 일관성 프로토콜",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "각 코어의 L1/L2 캐시 라인을 Modified, Exclusive, Shared, Invalid 상태로 추적해 모든 코어가 최신 값을 보도록 강제합니다.",
      backendImpact:
        "한 코어가 라인 내 1바이트만 수정해도 다른 코어들이 들고 있던 해당 라인 전체가 `Invalid`로 떨어집니다.",
    },
    {
      label: "BOTTLENECK · PING-PONG",
      title: "캐시 라인 바운싱 (Cache Line Ping-Pong)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "Core 1과 Core 2가 번갈아 같은 캐시 라인을 쓰면 소유권(RFO)을 뺏고 뺏기는 무효화 메시지가 코어 인터커넥트를 포화시킵니다.",
      backendImpact:
        "프로파일러 상으로는 Lock 대기가 0인데도 실제 처리량이 코어 수 증가에 반비례해 떨어지는 유령 병목을 만듭니다.",
    },
    {
      label: "MITIGATION · PADDING",
      title: "캐시 라인 패딩 (`@Contended` / Align)",
      sharedOrIsolated: "격리 (Isolated)",
      summary:
        "독립 변수의 앞뒤에 더미 바이트(56B 등)를 채우거나 정렬 지시자를 붙여 각 변수가 서로 다른 64B 캐시 라인에 놓이게 합니다.",
      backendImpact:
        "메모리를 수십 바이트 더 쓰는 대신 코어 간 쓰기 간섭을 완전히 없애 Lock-free 처리량을 수 배 끌어올립니다.",
    },
  ],
  comparisonTable: {
    title: "True Sharing vs False Sharing vs Cache-Line Padding",
    headers: ["구분", "True Sharing (진짜 공유)", "False Sharing (거짓 공유)", "Padding / Striping 적용 후"],
    rows: [
      ["수정 대상", "여러 스레드가 같은 변수 X 수정", "스레드별 독립 변수 X, Y가 같은 64B 라인에 동거", "X와 Y를 서로 다른 64B 라인으로 격리"],
      ["정합성 문제", "Race Condition 발생 (Lock/CAS 필수)", "값 자체는 덮어쓰지 않음 (논리적 안전)", "값 안전 + 하드웨어 간섭 제거"],
      ["MESI 상태 전이", "계속 `Modified ↔ Invalid` 반복", "계속 `Modified ↔ Invalid` 반복", "각 코어가 자기 라인을 `Modified`로 독점 유지"],
      ["코어 확장성", "경합 증가 시 급격히 하락", "락이 없는데도 급격히 하락", "코어 수에 거의 선형 비례해 확장"],
    ],
  },
  kernelDeepDive: {
    title: "커널 내부로 한 걸음 더: RFO(Read For Ownership)와 RCU/Per-CPU 변수",
    lead: "리눅스 커널 자체도 수백만 패킷과 시스템 콜을 처리해야 하므로 False Sharing에 가장 민감한 소프트웨어이며, 설계 단계부터 이를 원천 차단합니다.",
    points: [
      {
        title: "1. 쓰기 직전의 하드웨어 비용: RFO (Read For Ownership)",
        detail:
          "코어가 `Shared` 상태의 캐시 라인에 값을 쓰려면 먼저 버스/인터커넥트로 RFO 브로드캐스트를 보내 다른 모든 코어의 사본을 `Invalid`로 만들고 독점권(`Modified`)을 회수해야 합니다. False Sharing은 이 비싼 RFO가 매 루프마다 터지는 현상입니다.",
      },
      {
        title: "2. 리눅스 커널의 해법: `DEFINE_PER_CPU`와 `____cacheline_aligned`",
        detail:
          "리눅스 커널은 네트워크 패킷 카운터나 스케줄러 통계를 전역 구조체에 모으지 않고, 코어별로 캐시 라인 정렬된 `per_cpu` 영역을 떼어줍니다. 커널 구조체 정의를 보면 읽기 전용 필드와 쓰기 빈번 필드 사이에 `____cacheline_aligned_in_smp` 매크로가 촘촘히 박혀 있습니다.",
      },
      {
        title: "3. Intel 인접 라인 프리페치(Spatial Prefetcher) 함정",
        detail:
          "일부 CPU는 64B 캐시 라인을 가져올 때 짝이 되는 인접 64B 라인까지 128B 쌍으로 미리 당겨 옵니다. 그래서 초고성능 C/Rust 엔진에서는 안전하게 **128바이트 정렬(`alignas(128)`)**을 걸기도 합니다.",
      },
    ],
  },
  codeExample: {
    title: "Java `AtomicLong` 배열 False Sharing vs `LongAdder` / 수동 패딩 비교",
    language: "java",
    code: `import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.LongAdder;

public class FalseSharingExample {
    // [Bad] 배열 안의 AtomicLong 참조들이 인접하거나, 연속 long[] 슬롯이 한 64B 라인에 동거
    private final long[] rawCounters = new long[8]; // 8 * 8B = 64B -> 전부 같은 캐시 라인!

    // [Good 1] 수동 패딩으로 슬롯당 64B 이상 간격 확보
    static final class PaddedSlot {
        public volatile long value = 0L;
        public long p1, p2, p3, p4, p5, p6, p7; // 56B 패딩 (객체 헤더 12~16B 포함 시 라인 분리)
    }

    // [Good 2] 실무 표준: JDK LongAdder (@Contended 기반 Cell 배열로 코어별 분산 집계)
    private final LongAdder metricsCounter = new LongAdder();

    public void recordRequest() {
        metricsCounter.increment(); // 경합 시 스레드별 Cell로 분산 후 sum() 시 합산
    }
}`,
    explanation:
      "실무에서 고빈도 메트릭이나 요청 수 카운터에 `AtomicLong` 하나를 쓰면 모든 스레드가 하나의 캐시 라인을 두고 CAS + RFO 경쟁을 벌입니다. JDK의 `LongAdder`는 내부 `Cell` 클래스에 `@Contended` 애너테이션으로 캐시 라인 패딩을 걸어 두어, 각 스레드가 자기 슬롯만 조용히 올린 뒤 읽을 때만 합산합니다.",
  },
  realWorldSystems: {
    title: "실무 고성능 엔진들의 False Sharing 방어 사례",
    headers: ["엔진 / 라이브러리", "적용 위치", "구현 전략"],
    rows: [
      [
        "Java `LongAdder` / `ConcurrentHashMap`",
        "내부 카운터 셀(`CounterCell`)",
        "`@jdk.internal.vm.annotation.Contended`로 128B 패딩을 삽입해 셀 간 캐시 라인 분리",
      ],
      [
        "LMAX Disruptor",
        "`Sequence` 커서 (Producer / Consumer 포인터)",
        "좌우로 `long` 패딩 변수 7개씩 배치해 생산자와 소비자 커서가 같은 캐시 라인에 못 들어가게 차단",
      ],
      [
        "Go 런타임 & 프로메테우스 클라이언트",
        "고루틴 스케줄러 `P` 로컬 큐 및 샤드 카운터",
        "각 논리 프로세서 `P`에 로컬 런큐와 `pad [cpu.CacheLinePadSize]byte` 패딩 배치",
      ],
      [
        "Linux 커널 네트워크 스택",
        "`net_device` RX/TX 통계 및 softirq 카운터",
        "CPU 코어별 `per_cpu` 구조체에 캐시 라인 정렬을 강제해 100Gbps 패킷 처리 시 병목 제거",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "락을 전혀 쓰지 않고 스레드마다 `counters[threadId]++`만 수행하게 짰는데, 1스레드보다 4스레드일 때 전체 처리 시간이 더 오래 걸렸습니다. 원인과 해결책을 설명해 보세요.",
      hint: "`counters` 배열의 메모리 배치와 CPU 캐시 일관성 단위(64바이트)를 연결해 보세요.",
      answer:
        "`counters[0]`, `counters[1]`, `counters[2]`, `counters[3]`이 모두 32바이트(또는 16바이트) 안에 나란히 놓여 **단일 64바이트 캐시 라인**을 공유하기 때문입니다. 코어가 각자 다른 인덱스에 써도 MESI 프로토콜이 매번 캐시 라인 전체를 무효화(False Sharing)합니다. 해결책은 슬롯 사이에 64바이트 이상 패딩을 넣거나, 각 스레드의 지역 변수(Stack)에 모았다가 루프 종료 후 한 번만 합산하는 것입니다.",
      backendTakeaway:
        "멀티스레드 집계 루프에서는 스레드 로컬 변수에 먼저 누적하고 마지막에 한 번 합산(Map-Reduce 패턴)하는 것이 가장 단순하고 완벽한 패딩 회피책입니다.",
    },
    {
      question:
        "`AtomicLong`과 `LongAdder` 중 트래픽이 몰리는 API 요청 수 카운터에는 왜 `LongAdder`를 써야 하며, 반대로 어떤 경우에는 `AtomicLong`이 더 적합할까요?",
      hint: "`sum()` 호출 시 정확한 순간 스냅샷이 필요한지, 아니면 쓰기 처리량이 우선인지 비교해 보세요.",
      answer:
        "`LongAdder`는 내부 `Cell` 배열을 캐시 라인 패딩으로 쪼개 놓아 쓰기 경합과 False Sharing을 극적으로 줄이므로 고빈도 카운터에 압도적입니다. 반면 `LongAdder.sum()`은 여러 셀을 순회하며 합산하므로 순회 도중 바뀐 값이 섞여 완벽한 원자적 스냅샷이 아닐 수 있습니다. 따라서 시퀀스 ID 발급이나 잔액 차감처럼 **정확한 단일 원자 값 반환(`incrementAndGet`)**이 필요하면 `AtomicLong`을 써야 합니다.",
      backendTakeaway:
        "통계/메트릭(쓰기 많고 읽기는 주기적)은 `LongAdder`, 유일 ID·상태 머신(정확한 즉시 값 필요)은 `AtomicLong`으로 구분합니다.",
    },
  ],
  backToChapterId: "ch1-latency-cache",
};

const stage1Slide06DeepDive: CsSlideDeepDive = {
  slug: "slide-06-context-switching",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 6,
  imagePath: "/images/cs-slides/stage-1/slide-06.jpg",
  title: "스레드 컨텍스트 스위칭(Context Switching)의 숨은 비용",
  subtitle:
    "스케줄러가 실행 중인 스레드를 내리고 다른 스레드를 올릴 때 벌어지는 User→Kernel 전환, 레지스터 저장/복원, 그리고 진짜 아픈 L1/L2 캐시 오염까지 파헤친다.",
  readingMinutes: 9,
  coreQuestion:
    "레지스터 몇 개 저장하고 불러오는 건 수 마이크로초밖에 안 걸린다는데, 왜 실무에서는 스레드가 수천 개로 늘어나면 CPU 사용률이 치솟고 전체 처리량이 급락할까?",
  conceptCards: [
    {
      label: "PHASE 01 · MODE SWITCH",
      title: "User Mode → Kernel Mode 전환",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "타이머 인터럽트나 블로킹 I/O 시스템 콜이 발생하면 CPU가 유저 스택에서 커널 스택으로 전환하며 스케줄러(`schedule()`)를 호출합니다.",
      backendImpact:
        "직접 비용만 수 µs 수준이지만 초당 수십만 번 반복되면 CPU 시간의 상당 부분이 커널(`%sys`)로 증발합니다.",
    },
    {
      label: "PHASE 02 · STATE SAVE",
      title: "레지스터 & TCB 상태 저장/복원",
      sharedOrIsolated: "격리 (Isolated)",
      summary:
        "기존 스레드의 프로그램 카운터(PC), 스택 포인터(SP), 범용/SIMD 레지스터를 커널의 `task_struct`에 저장하고 다음 스레드의 값을 복원합니다.",
      backendImpact:
        "요청당 작업이 매우 짧은 마이크로서비스에서는 일하는 시간보다 스레드 갈아끼우는 비중이 커집니다.",
    },
    {
      label: "HIDDEN COST · CACHE COLD",
      title: "간접 비용: L1/L2 캐시 오염 (Cache Pollution)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "새로 올라온 스레드가 기존 스레드가 L1/L2 캐시에 올려둔 작업 데이터를 밀어내고(Evict) 자기 데이터를 다시 RAM에서 채워야 합니다.",
      backendImpact:
        "레지스터 교체(1~3µs)보다 캐시가 식어서 발생하는 RAM 재적재 지연(수십~수백 µs)이 실제 성능 저하의 주범입니다.",
    },
    {
      label: "SCHEDULING · VOLUNTARY VS NON",
      title: "자발적 vs 비자발적 컨텍스트 스위칭",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "I/O 대기나 락 대기로 스스로 내려오는 것이 Voluntary, 타임 슬라이스를 다 써서 강제로 뺏기는 것이 Involuntary입니다.",
      backendImpact:
        "`vmstat`/`pidstat`에서 비자발적 스위칭(`nvcswch` 대비 `nivcswch`)이 폭증한다면 코어 수 대비 실행 가능한 스레드가 너무 많다는 신호입니다.",
    },
  ],
  comparisonTable: {
    title: "스레드 풀 과다 설정 vs 적정 설정 비교 (4 vCPU 서버 기준)",
    headers: ["지표", "스레드 1,000개 (과다 할당)", "적정 풀 / Event Loop (4~32개)"],
    rows: [
      ["메모리 소모 (Stack 1MB 기준)", "스택만 약 1GB 점유 (+ 커널 스택)", "4MB ~ 32MB 내외"],
      ["런큐(Run Queue) 경합", "코어 1개당 수백 개 대기 → 타임 슬라이스 쟁탈", "코어당 실행 스레드 극소화"],
      ["CPU `%sys` 비율", "스케줄링·락 대기로 20~40% 이상 낭비", "대부분 실제 비즈니스 로직(`%usr`)에 투입"],
      ["L1/L2 캐시 워킹 셋", "매 전환마다 덮어써져 캐시 히트율 급감", "스레드별 워킹 셋이 캐시에 오래 머무름"],
    ],
  },
  kernelDeepDive: {
    title: "커널 내부로 한 걸음 더: Linux CFS/EEVDF 스케줄러와 Meltdown 이후의 비용",
    lead: "현대 리눅스 커널은 공정한 CPU 분배를 위해 가상 실행 시간(`vruntime`)을 추적하지만, 실행 가능한 스레드가 코어 수를 크게 넘어서면 공정성을 맞추려다 스레싱이 발생합니다.",
    points: [
      {
        title: "1. 타이머 틱과 `vruntime` 기반 선점 (Preemption)",
        detail:
          "리눅스 스케줄러(CFS, 6.6부터 EEVDF)는 각 스레드가 쓴 CPU 시간을 `vruntime`으로 기록합니다. 코어 수보다 많은 CPU Bound 스레드가 Runnable 상태에 있으면 몇 밀리초마다 틱 인터럽트에 의해 강제 교체되며, 스레드 수가 많을수록 한 번 잡은 캐시를 유지하는 시간이 짧아집니다.",
      },
      {
        title: "2. Meltdown/Spectre 완화 패치(KPTI) 이후 커진 모드 전환 비용",
        detail:
          "하드웨어 취약점 완화(KPTI 등)가 켜진 환경에서는 유저 공간과 커널 공간의 페이지 테이블 분리 및 분기 예측기 버퍼(BTB/IBPB) 초기화가 동반되어, 시스템 콜과 컨텍스트 스위칭 비용이 과거 교과서 수치보다 훨씬 커졌습니다.",
      },
      {
        title: "3. NUMA 노드 간 스레드 이주(Cross-NUMA Migration)",
        detail:
          "멀티 소켓 서버에서 스레드가 0번 소켓 코어에서 1번 소켓 코어로 옮겨가면, L1/L2/L3 캐시뿐 아니라 원격 소켓의 DRAM을 QPI/UPI 버스로 건너가 읽어야 해서 메모리 접근 지연이 1.5~2배 뛰어오릅니다.",
      },
    ],
  },
  codeExample: {
    title: "리눅스 운영 서버에서 컨텍스트 스위칭 병목 진단하기 (`pidstat` / `perf`)",
    language: "bash",
    code: `# 1. 프로세스별 자발적(cswch/s) vs 비자발적(nvcswch/s) 컨텍스트 스위칭 실시간 확인
# nvcswch/s가 수만 단위로 치솟는다면 CPU 경합(스레드 과다) 상태다.
pidstat -w -p $(pgrep -f java) 1

# 2. 시스템 전체 Run Queue 길이(r 컬럼)와 컨텍스트 스위칭(cs 컬럼) 확인
# r 값이 논리 코어 수(nproc)의 2배를 넘게 지속되면 CPU 포화 상태
vmstat 1

# 3. CPU 캐시 미스율과 컨텍스트 스위칭 횟수 정밀 프로파일링
perf stat -e context-switches,cpu-migrations,cache-misses,cycles -p $(pgrep -f java) -- sleep 5`,
    explanation:
      "장애 상황에서 스레드 수를 늘렸는데도 RPS가 안 오르고 지연만 길어질 때 `pidstat -w`를 찍어 보면 `nvcswch/s`(비자발적 스위칭)와 `vmstat`의 `r`(실행 대기 큐)이 급등해 있는 경우가 많습니다. 이럴 때는 스레드 풀을 늘릴 게 아니라 반대로 줄여서 코어가 실제 일에 집중하게 해야 합니다.",
  },
  realWorldSystems: {
    title: "실무 아키텍처의 컨텍스트 스위칭 최소화 전략",
    headers: ["기술 / 아키텍처", "전환 비용 억제 방식", "적용 효과"],
    rows: [
      [
        "Nginx / Redis",
        "코어당 1개 워커(or 싱글 스레드) + `worker_cpu_affinity`",
        "스레드 경합 자체가 없어 컨텍스트 스위칭과 캐시 오염을 사실상 0으로 유지",
      ],
      [
        "Netty (EventLoopGroup)",
        "보통 `CPU 코어 수 × 2` 고정 스레드 + 채널-스레드 바인딩",
        "하나의 소켓 연결은 항상 같은 EventLoop 스레드가 처리해 캐시 지역성과 무잠금 유지",
      ],
      [
        "Java 21 Virtual Thread / Go",
        "소수 Carrier OS 스레드 위에서 유저 레벨 경량 스케줄링",
        "I/O 대기 시 커널 컨텍스트 스위칭 없이 유저 힙의 실행 컨텍스트만 교체(수십 ns)",
      ],
      [
        "HikariCP (DB 커넥션 풀)",
        "의도적으로 작은 풀 크기 권장 (`core_count * 2 + spindle`)",
        "DB 서버 코어 수 이상으로 동시 쿼리 스레드를 열지 않아 DB 측 컨텍스트 스위칭 폭주 방지",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "HikariCP 공식 문서가 DB 커넥션 풀 크기를 무작정 100개, 200개로 잡지 말고 `(코어 수 × 2) + 유효 디스크 수` 수준(보통 10~20개)으로 작게 잡으라고 권고하는 이유를 컨텍스트 스위칭으로 설명해 보세요.",
      hint: "100개 커넥션이 동시에 DB에 쿼리를 날리면 DB 서버의 8코어가 어떻게 반응할지 떠올려 보세요.",
      answer:
        "DB 서버의 물리 CPU 코어가 8개뿐인데 애플리케이션들이 커넥션 200개를 열어 동시에 쿼리를 쏘면, DB 커널은 200개 워커 스레드(또는 프로세스) 사이를 미친 듯이 컨텍스트 스위칭하고 락을 다투며 L1/L2 캐시를 전부 날려 먹습니다. 반대로 풀 크기를 작게 묶어 애플리케이션 큐에서 잠시 대기시키면 DB 코어가 최소 전환 비용으로 훨씬 빠르게 쿼리를 비워 전체 처리량이 올라갑니다.",
      backendTakeaway:
        "병목 자원(DB CPU) 앞단에서 동시 실행 수를 제한하는 작은 커넥션 풀이 역설적으로 전체 시스템 p99 지연을 낮춥니다.",
    },
    {
      question:
        "Go의 Goroutine이나 Java 21의 Virtual Thread가 기존 OS Thread-per-request 모델보다 대량의 동시 I/O 처리에서 유리한 핵심 이유는 무엇인가요?",
      hint: "I/O 대기 시 OS 커널 스케줄러(`schedule()`)가 개입하는지, 아니면 유저 공간에서 멈추는지 비교해 보세요.",
      answer:
        "OS 스레드 모델에서는 1만 개 요청이 I/O 대기를 하면 1만 개 OS 스레드가 커널로 진입해 슬립/웨이크업 컨텍스트 스위칭을 일으키고 스택만 10GB를 씁니다. 반면 Virtual Thread/Goroutine은 소수의 OS 캐리어 스레드 위에서 I/O 대기 시 유저 공간 힙에 작은 스택 프레임만 파킹(Park)하고 즉시 다른 작업을 태우므로 커널 전환과 스택 메모리 폭증을 피합니다.",
      backendTakeaway:
        "유저 레벨 스케줄링은 블로킹 스타일의 가독성을 유지하면서도 논블로킹에 가까운 컨텍스트 스위칭 비용을 달성합니다.",
    },
  ],
  backToChapterId: "ch2-process-thread",
};

const stage1Slide07DeepDive: CsSlideDeepDive = {
  slug: "slide-07-virtual-memory-tlb",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 7,
  imagePath: "/images/cs-slides/stage-1/slide-07.jpg",
  title: "가상 메모리 주소 변환: TLB Fast Path vs Page Table Walk",
  subtitle:
    "프로세스 격리를 지탱하는 가상 메모리와 MMU, 4단계 페이지 테이블 탐색(Page Table Walk)의 비용, 그리고 TLB 히트율과 HugePage가 대용량 메모리 서버에 미치는 영향을 파고든다.",
  readingMinutes: 9,
  coreQuestion:
    "모든 메모리 접근마다 가상 주소를 물리 주소로 바꿔야 한다면 RAM을 한 번 읽을 때마다 페이지 테이블을 먼저 읽느라 속도가 절반 이하로 떨어질 텐데, 하드웨어는 이를 어떻게 숨길까?",
  conceptCards: [
    {
      label: "HARDWARE · MMU",
      title: "MMU (Memory Management Unit)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "CPU 코어 안에 내장되어 애플리케이션이 뱉는 가상 주소(Virtual Address)를 실제 DRAM의 물리 주소로 실시간 변환합니다.",
      backendImpact:
        "프로세스끼리 같은 `0x7fff...` 주소를 써도 서로의 메모리를 절대 침범할 수 없는 하드웨어 격리의 근간입니다.",
    },
    {
      label: "FAST PATH · TLB",
      title: "TLB (Translation Lookaside Buffer)",
      sharedOrIsolated: "격리 (Isolated)",
      summary:
        "최근 변환한 가상 페이지 번호(VPN)→물리 프레임 번호(PFN) 매핑을 저장하는 MMU 내부의 초고속 캐시입니다.",
      backendImpact:
        "TLB에 적중하면 추가 RAM 접근 없이 0~1사이클 만에 변환이 끝나지만, 수천 개 엔트리밖에 못 담아 대용량 랜덤 접근 시 쉽게 넘칩니다.",
    },
    {
      label: "SLOW PATH · PTW",
      title: "Page Table Walk (다단계 페이지 테이블 탐색)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "TLB 미스가 나면 x86-64 기준 4단계(PGD→P4D/PUD→PMD→PTE) 페이지 테이블을 RAM에서 최대 4번 연속 조회해야 합니다.",
      backendImpact:
        "데이터 1번 읽으려고 RAM을 최대 5번(테이블 4번 + 실제 데이터 1번) 오가야 하므로 대용량 워킹 셋의 지연이 크게 뜁니다.",
    },
    {
      label: "FAULT · PAGE FAULT",
      title: "Page Fault (Minor vs Major)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "요청한 가상 페이지가 아직 물리 프레임에 매핑되지 않았을 때 커널 트랩이 발생해 메모리를 할당(Minor)하거나 디스크에서 읽어옵니다(Major).",
      backendImpact:
        "자바 앱 기동 직후 힙을 처음 만질 때 Minor Page Fault가 쏟아져 초기 레이턴시가 튀는 현상(Warm-up 필요)이 발생합니다.",
    },
  ],
  comparisonTable: {
    title: "4KB 기본 페이지 vs 2MB HugePage 비교",
    headers: ["비교 항목", "기본 페이지 (4KB)", "HugePage (2MB / 1GB)"],
    rows: [
      ["64GB 힙 커버에 필요한 페이지 수", "16,777,216개 (페이지 테이블만 수백 MB)", "32,768개 (테이블 크기 1/512 축소)"],
      ["TLB 1,536 엔트리 커버 범위", "약 6MB (대형 캐시 서버는 매번 TLB 미스)", "약 3GB (TLB 히트율 대폭 상승)"],
      ["메모리 낭비 (Internal Fragmentation)", "작음 (최대 4KB)", "큼 — 작은 프로세스에 쓰면 낭비 + CoW 복사 비용 증가"],
      ["대표적 실무 적합/부적합 사례", "일반 마이크로서비스, Redis(`BGSAVE` 시 CoW)", "JVM 대형 힙, PostgreSQL Shared Buffers, Oracle"],
    ],
  },
  kernelDeepDive: {
    title: "커널 내부로 한 걸음 더: Demand Paging과 Transparent HugePages(THP)의 역설",
    lead: "리눅스는 메모리를 `malloc()`/`mmap()` 할 때 곧바로 물리 RAM을 주지 않으며, 반대로 커널이 자동으로 큰 페이지를 합쳐주는 기능(THP)은 DB/Redis에서 유명한 장애 원인이 됩니다.",
    points: [
      {
        title: "1. Demand Paging (지연 할당)과 VSS vs RSS 차이",
        detail:
          "`malloc(1GB)`을 호출해도 커널은 가상 주소 공간(VSS)만 예약해 줄 뿐 실제 물리 RAM(RSS)을 주지 않습니다. 실제로 그 주소에 처음 쓰기를 할 때 Minor Page Fault가 터지며 비로소 4KB 물리 페이지를 0으로 채워 매핑합니다. 그래서 `-Xms`와 `-Xmx`를 같게 맞추거나 `-XX:+AlwaysPreTouch`를 켜서 기동 시 미리 물리 메모리를 확보하기도 합니다.",
      },
      {
        title: "2. Redis/MongoDB/MySQL이 THP(Transparent HugePages)를 끄라고 하는 이유",
        detail:
          "리눅스 THP는 백그라운드 데몬(`khugepaged`)이 4KB 페이지 512개를 모아 2MB 페이지로 합치는데, 이 과정에서 메모리 압축(Compaction) 락이 걸려 지연 스파이크를 일으킵니다. 특히 Redis가 `BGSAVE`로 `fork()`를 뜬 뒤 4KB만 수정해도 CoW가 2MB 통째로 복사를 일으켜 메모리 폭발과 지연 급증을 초래합니다.",
      },
      {
        title: "3. ASID / PCID를 통한 컨텍스트 스위칭 TLB 보존",
        detail:
          "예전 CPU는 프로세스가 바뀔 때마다 TLB를 싹 비워야 했지만, 최신 x86의 PCID(Process-Context Identifier)와 ARM의 ASID는 TLB 엔트리에 프로세스 태그를 달아 두어, 돌아온 프로세스의 기존 TLB 항목을 재사용합니다.",
      },
    ],
  },
  codeExample: {
    title: "운영 서버에서 TLB 미스, Page Fault, THP 상태 점검하기",
    language: "bash",
    code: `# 1. 프로세스의 Minor/Major Page Fault 확인
# majflt/s 가 0보다 크다면 디스크(Swap 또는 mmap 파일)에서 읽느라 크게 느려진 상태
ps -o pid,min_flt,maj_flt,vsz,rss,comm -p $(pgrep -f redis-server)

# 2. 하드웨어 dTLB 로드 미스율 확인 (대용량 랜덤 접근 병목 진단)
perf stat -e dTLB-loads,dTLB-load-misses,iTLB-loads,iTLB-load-misses -p $(pgrep -f java) -- sleep 5

# 3. Redis / DB 서버 권장: Transparent HugePages(THP) 비활성화 확인
cat /sys/kernel/mm/transparent_hugepage/enabled
# 권장 출력: always [madvise] never  또는  always madvise [never]`,
    explanation:
      "`ps` 명령에서 `VSS(VSZ)`가 10GB인데 `RSS`가 2GB라면 8GB는 아직 Demand Paging으로 예약만 된 상태입니다. 또한 메모리 32GB 이상을 쓰는 Redis/MySQL 노드에서 이유 없이 수백 ms 지연 스파이크가 주기적으로 튄다면 `transparent_hugepage`가 `[always]`로 켜져 있는지 가장 먼저 확인해야 합니다.",
  },
  realWorldSystems: {
    title: "실무 대규모 메모리 시스템의 가상 메모리·TLB 튜닝 사례",
    headers: ["시스템", "가상 메모리 이슈", "실무 튜닝 방법"],
    rows: [
      [
        "Redis",
        "THP 활성화 시 `BGSAVE` CoW가 2MB 단위로 복사되어 메모리·지연 폭증",
        "`echo never > /sys/kernel/mm/transparent_hugepage/enabled` 적용",
      ],
      [
        "대형 JVM (32GB+ Heap)",
        "기동 직후 트래픽 유입 시 Minor Page Fault 연쇄로 초기 레이턴시 스파이크",
        "`-Xms` = `-Xmx` 고정 + `-XX:+AlwaysPreTouch` 옵션으로 부팅 시 물리 페이지 선할당",
      ],
      [
        "PostgreSQL / Oracle",
        "거대한 Shared Buffers 접근 시 4KB 페이지 테이블로 인한 TLB 스레싱",
        "명시적 Static HugePages(`vm.nr_hugepages`) 할당으로 TLB 히트율 확보",
      ],
      [
        "Kafka Broker",
        "세그먼트 파일을 OS Page Cache에 `mmap` 대신 `sendfile` Zero-copy로 전송",
        "JVM 힙을 작게(6~8GB) 두고 나머지 RAM 전체를 커널 페이지 캐시로 위임해 디스크 I/O 회피",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "Kubernetes에서 JVM 파드를 배포한 직후 헬스체크는 통과했는데, 첫 1~2분 동안 API 응답 시간이 평소(10ms)보다 수십 배 느렸다가 이후 안정화됩니다. JIT 컴파일 외에 OS 가상 메모리 관점의 원인 1가지를 대보세요.",
      hint: "JVM이 `-Xmx 4G`를 잡았더라도 리눅스 커널이 실제로 물리 RAM을 언제 주는지 떠올려 보세요.",
      answer:
        "리눅스의 **Demand Paging** 때문입니다. JVM이 초기 힙 공간을 예약만 해두고 실제 객체를 채워 넣을 때마다 커널에 **Minor Page Fault**가 발생해 4KB 물리 프레임을 하나씩 0으로 초기화(Zero-fill)해 매핑하는 비용을 요청 스레드가 치릅니다. `-Xms`와 `-Xmx`를 같게 두고 `-XX:+AlwaysPreTouch`를 켜면 기동 시점에 매핑을 끝내 트래픽 유입 직후 지연을 막을 수 있습니다.",
      backendTakeaway:
        "미션 크리티컬 JVM 서비스는 `-XX:+AlwaysPreTouch`와 워밍업(Warm-up) 스크립트를 함께 써야 배포 직후 p99 스파이크를 막습니다.",
    },
    {
      question:
        "데이터베이스나 인메모리 서버에서 TLB 미스가 급증하면 왜 CPU 사용률은 100%에 가까운데 실제 처리량(QPS)은 나오지 않을까요?",
      hint: "CPU가 명령어를 실행하지 못하고 무엇을 기다리며 멈춰(Stall) 있는지 생각해 보세요.",
      answer:
        "TLB 미스가 발생할 때마다 MMU가 4단계 페이지 테이블을 따라 RAM을 최대 4번 더 조회(Page Table Walk)해야 하므로, CPU 실행 파이프라인이 메모리 데이터를 기다리며 Stall 상태에 빠집니다. CPU 입장에선 클럭 사이클을 소비하고 있어 사용률이 높게 찍히지만 실제 유용한 명령어 처리량(IPC)은 급락합니다.",
      backendTakeaway:
        "대용량 메모리 워크로드에서는 `perf stat`으로 `dTLB-load-misses`와 `IPC(Instructions Per Cycle)`를 함께 봐야 진짜 병목이 보입니다.",
    },
  ],
  backToChapterId: "ch3-virtual-memory-oom",
};

const stage1Slide08DeepDive: CsSlideDeepDive = {
  slug: "slide-08-oom-killer-gc-stw",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 8,
  imagePath: "/images/cs-slides/stage-1/slide-08.jpg",
  title: "메모리 한계 도달과 시스템 임팩트: OOM Killer & GC Stop-the-world",
  subtitle:
    "물리 메모리 한계에 닿았을 때 OS 스와핑·커널 OOM Killer(Exit Code 137)·런타임 GC STW가 어떤 연쇄 장애(재시도 폭풍, 헬스체크 실패)를 일으키는지 해부한다.",
  readingMinutes: 9,
  coreQuestion:
    "JVM 프로세스가 OutOfMemoryError 로그 한 줄 남기지 못하고 갑자기 사라지거나(Exit 137), 메모리가 꽉 차기 전에 수 초간 완전히 얼어붙어 헬스체크에 탈락하는 이유는 무엇일까?",
  conceptCards: [
    {
      label: "OS MECHANISM · SWAP",
      title: "스와핑 (Swapping / Thrashing)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "RAM이 부족할 때 덜 쓰는 메모리 페이지를 디스크 스왑 영역으로 내보냈다가, 다시 필요해지면 디스크에서 퍼 올립니다.",
      backendImpact:
        "100ns 메모리가 갑자기 수 ms 디스크 I/O로 변하며, GC가 스왑된 힙 객체를 뒤지는 순간 서버가 몇 분씩 얼어붙습니다.",
    },
    {
      label: "KERNEL · OOM KILLER",
      title: "리눅스 OOM Killer (Exit Code 137)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "시스템 또는 cgroup 메모리 한계(`memory.max`)를 넘으면 커널이 `oom_score`가 가장 높은 프로세스에 `SIGKILL(9)`을 쏩니다.",
      backendImpact:
        "`128 + 9 = 137` 종료 코드로 즉시 사살되므로 JVM Shutdown Hook이나 Heap Dump가 실행될 틈조차 없습니다.",
    },
    {
      label: "RUNTIME · GC STW",
      title: "GC Stop-the-World (STW)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "가비지 컬렉터가 객체 참조 그래프를 안전하게 추적·압축하기 위해 애플리케이션 워커 스레드 전부를 일시 정지시키는 구간입니다.",
      backendImpact:
        "STW가 5초만 걸려도 K8s Liveness Probe 타임아웃, DB 커넥션 반납 지연, 로드밸런서 502 에러가 연쇄로 터집니다.",
    },
    {
      label: "MEMORY BUDGET · RSS",
      title: "JVM 전체 RSS = Heap + Off-Heap",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "프로세스가 실제로 쓰는 물리 메모리(RSS)는 `-Xmx` 외에도 Metaspace, Thread Stack, Direct Buffer, Code Cache, JNI를 포함합니다.",
      backendImpact:
        "컨테이너 메모리 Limit의 100%를 `-Xmx`로 주면 Off-Heap 공간이 넘치는 순간 곧바로 cgroup OOMKilled 당합니다.",
    },
  ],
  comparisonTable: {
    title: "메모리 압박 시나리오별 증상 및 로그 판별표",
    headers: ["장애 유형", "주요 증상", "남는 흔적 / 진단 단서", "근본 예방책"],
    rows: [
      [
        "cgroup / 커널 OOM Killer",
        "예고 없이 프로세스 즉시 종료, 파드 재시작",
        "Exit Code `137`, `dmesg -T | grep -i oom`, K8s `OOMKilled`",
        "`-Xmx`를 컨테이너 Limit의 70~75%로 제한 + Direct Memory 상한 설정",
      ],
      [
        "JVM `OutOfMemoryError`",
        "요청 실패 급증 (프로세스는 살아 있을 수도 있음)",
        "`java.lang.OutOfMemoryError: Java heap space` + `.hprof` 덤프",
        "`-XX:+HeapDumpOnOutOfMemoryError` + `-XX:+ExitOnOutOfMemoryError`",
      ],
      [
        "GC Stop-the-world 폭주",
        "CPU 100% + 헬스체크 실패 + 클러스터 노드 이탈",
        "GC 로그 `Pause Full` 수 초 이상, 요청 타임아웃 폭주",
        "G1GC/ZGC 튜닝, 대용량 일회성 객체(`byte[]`, 대량 엑셀/리스트) 스트리밍 전환",
      ],
      [
        "OS Swap 스레싱",
        "메모리는 남는 듯 보이나 전체 I/O Wait 급등 및 응답 마비",
        "`vmstat`의 `si/so` 값 급증, `iowait` 상승",
        "운영 노드에서 `swapoff -a` 또는 `vm.swappiness=1` 설정",
      ],
    ],
  },
  kernelDeepDive: {
    title: "커널 내부로 한 걸음 더: cgroup v2 메모리 회수와 OOM Score 계산",
    lead: "컨테이너 환경에서의 OOM은 호스트 전체 RAM이 남았는데도 파드 단위의 `cgroup` 경계에서 독립적으로 발생합니다.",
    points: [
      {
        title: "1. 호스트 RAM이 넉넉해도 죽는 이유: `cgroup memory.max`",
        detail:
          "Kubernetes에서 파드 `resources.limits.memory: 2Gi`를 걸면 리눅스 커널은 해당 컨테이너 cgroup의 `memory.max`를 2GiB로 묶습니다. 호스트 노드에 빈 RAM이 50GB 남아 있어도 이 cgroup의 Anonymous 메모리 + Page Cache + 커널 슬랩 합이 2GiB를 넘어 회수 불가능하면 즉시 cgroup OOM Killer가 작동합니다.",
      },
      {
        title: "2. 커널은 누구를 먼저 죽이는가 (`oom_score`)",
        detail:
          "커널은 전체 메모리 대비 점유율에 `oom_score_adj`(-1000 ~ +1000)를 더해 점수가 가장 높은 프로세스를 희생양으로 고릅니다. K8s는 `Guaranteed` QoS 파드에는 낮은 점수를, `BestEffort` 파드에는 높은 점수를 주어 중요 워크로드를 보호합니다.",
      },
      {
        title: "3. Direct ByteBuffer & Netty Off-Heap 누수",
        detail:
          "Netty나 gRPC가 네트워크 I/O 성능(Zero-copy)을 위해 쓰는 Direct Buffer는 JVM Heap 바깥(Native 메모리)에 잡힙니다. Heap 사용량은 40%인데 파드가 계속 Exit 137로 죽는다면 `-XX:MaxDirectMemorySize` 제한이 빠졌거나 Direct Buffer 해제가 밀리고 있는 것입니다.",
      },
    ],
  },
  codeExample: {
    title: "Kubernetes 파드 2GiB Limit 기준 안전한 JVM 메모리 예산 설정 예시",
    language: "yaml",
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: order-api
spec:
  template:
    spec:
      containers:
        - name: order-api
          image: order-api:1.4.2
          resources:
            requests:
              memory: "2Gi"
            limits:
              memory: "2Gi" # requests == limits (Guaranteed QoS -> 낮은 oom_score)
          env:
            - name: JAVA_TOOL_OPTIONS
              value: >-
                -XX:InitialRAMPercentage=70.0
                -XX:MaxRAMPercentage=70.0
                -XX:MaxMetaspaceSize=256m
                -XX:MaxDirectMemorySize=256m
                -XX:+ExitOnOutOfMemoryError
                -XX:+HeapDumpOnOutOfMemoryError
                -XX:HeapDumpPath=/var/log/heapdump.hprof`,
    explanation:
      "2GiB 컨테이너에서 `MaxRAMPercentage=70.0`(Heap 약 1.4GiB)으로 제한하면 Metaspace(256MB), Direct Memory(256MB), 스레드 스택(100~200MB), OS/JNI 오버헤드가 모두 들어갈 안전 마진(약 600MB)이 남습니다. 또한 `-XX:+ExitOnOutOfMemoryError`를 넣어 두어야 좀비 상태로 남은 파드가 트래픽을 계속 받는 2차 장애를 막습니다.",
  },
  realWorldSystems: {
    title: "실무 대규모 서비스의 메모리 한계 방어 패턴",
    headers: ["시스템 / 런타임", "메모리 위기 시 위험", "방어 설정 및 아키텍처"],
    rows: [
      [
        "Kubernetes + Spring Boot",
        "Heap 외 Native 메모리 합산으로 Exit 137 반복 재시작",
        "`MaxRAMPercentage=70~75%` + NMT(`-XX:NativeMemoryTracking=summary`)로 오프힙 추적",
      ],
      [
        "ZGC / Shenandoah (Java 21)",
        "G1GC 대용량 힙에서 Full GC STW가 수 초씩 발생",
        "동시성(Concurrent) 압축 기반 ZGC 전환으로 힙 크기와 무관하게 STW를 1ms 미만으로 억제",
      ],
      [
        "Elasticsearch / Kafka",
        "JVM 힙을 32GB 이상으로 키우면 압축 포인터(Compressed OOPs) 해제 + 긴 GC",
        "힙을 31GB 이하로 고정하고 나머지 물리 메모리는 커널 파일시스템 캐시에 양보",
      ],
      [
        "Redis (`maxmemory`)",
        "무제한 메모리 증가로 리눅스 OOM Killer가 Redis 자체를 사살",
        "`maxmemory`를 물리 RAM의 50~60%로 묶고 `maxmemory-policy allkeys-lru` 등 제거 정책 명시",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "2GiB 메모리 제한을 둔 Kubernetes 컨테이너에 `-Xms2g -Xmx2g`를 설정해 배포했더니, 모니터링상 자바 힙 사용률은 65%밖에 안 되는데 계속 `OOMKilled (Exit Code 137)`가 발생합니다. 이유와 수정 방법을 설명해 보세요.",
      hint: "JVM 프로세스의 전체 물리 메모리(RSS)에 Heap 말고 또 무엇이 포함되는지 떠올려 보세요.",
      answer:
        "`-Xmx2g`는 오직 **Heap** 상한선일 뿐입니다. 여기에 Metaspace, 수백 개 워커 스레드의 Stack(스레드당 1MB), Netty/NIO가 쓰는 Direct ByteBuffer, JIT Code Cache 등 **Off-Heap(Native) 메모리**가 더해지면 프로세스 전체 RSS가 2GiB를 초과해 cgroup OOM Killer가 즉시 종료시킵니다. `-XX:MaxRAMPercentage=70.0` 정도로 Heap 비중을 낮춰 Off-Heap 여유 공간을 확보해야 합니다.",
      backendTakeaway:
        "컨테이너 메모리 예산은 항상 `Heap + Metaspace + DirectMemory + (Threads × Stack) + OS 여유분 <= Container Limit`으로 계산합니다.",
    },
    {
      question:
        "운영 서버에서 보통 Swap을 끄는(`swapoff -a`) 이유와, 반대로 Swap이 켜져 있을 때 GC가 도는 JVM 서버에서 벌어지는 최악의 시나리오는 무엇인가요?",
      hint: "GC Mark/Sweep 단계가 힙 전체 주소를 훑을 때 스왑된 페이지가 있으면 무슨 일이 일어날까요?",
      answer:
        "Swap이 켜져 있으면 메모리 압박 시 힙의 일부 페이지가 디스크로 밀려납니다. 이후 GC가 실행되어 힙 전체 참조 그래프를 스캔할 때 스왑 아웃된 객체들을 디스크에서 다시 읽어오는(Major Page Fault) I/O 폭풍이 터져, 원래 100ms면 끝날 GC STW가 수십 초~수 분으로 늘어납니다. 예측 불가능한 지연보다는 차라리 빠르게 실패하고 다른 파드로 트래픽을 넘기도록 Swap을 끄는 것이 표준입니다.",
      backendTakeaway:
        "고성능 백엔드·DB 노드는 Predictable Latency를 위해 Swap을 비활성화하고 메모리 알람 임계치(80%)를 둡니다.",
    },
  ],
  backToChapterId: "ch3-virtual-memory-oom",
};

const stage1Slide09DeepDive: CsSlideDeepDive = {
  slug: "slide-09-race-condition-critical-section",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 9,
  imagePath: "/images/cs-slides/stage-1/slide-09.jpg",
  title: "동시성 제어의 본질: Race Condition과 임계 구역 오염",
  subtitle:
    "왜 한 줄짜리 `count++`나 `if (stock > 0) stock--` 코드가 멀티스레드 환경에서 조용히 데이터를 망가뜨리는지 CPU 명령어 분해와 Check-Then-Act 패턴으로 해부한다.",
  readingMinutes: 8,
  coreQuestion:
    "개발자가 짠 코드에는 분명히 `balance -= amount` 한 줄뿐이고 테스트 코드에서도 통과했는데, 실제 오픈 후 동시 요청이 몰리자 잔액이나 재고가 마이너스로 뚫리거나 갱신이 유실(Lost Update)되는 이유는 무엇일까?",
  conceptCards: [
    {
      label: "ANATOMY · ATOMICITY",
      title: "비원자적 Read-Modify-Write",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "고수준 언어의 `count++` 한 줄은 CPU에서 `Load(읽기) → Add(연산) → Store(쓰기)` 3개 이상의 기계어로 쪼개져 실행됩니다.",
      backendImpact:
        "두 스레드가 동시에 `Load`를 실행하면 서로의 수정을 덮어써 1번만 증가한 것처럼 사라집니다(Lost Update).",
    },
    {
      label: "PATTERN · CHECK-THEN-ACT",
      title: "Check-Then-Act 경합 (TOCTOU)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "`if (재고 >= 1)` 검사 시점(Time of Check)과 `재고 -= 1` 실행 시점(Time of Use) 사이에 다른 스레드가 끼어드는 취약점입니다.",
      backendImpact:
        "선착순 쿠폰·재고 차감 API에서 가장 빈번히 터지는 초과 발급(Overselling) 장애의 직접적 원인입니다.",
    },
    {
      label: "BOUNDARY · CRITICAL SECTION",
      title: "임계 구역 (Critical Section)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "둘 이상의 실행 흐름이 동시에 진입했을 때 데이터 일관성이 깨질 수 있는 공유 자원 접근 코드 블록을 뜻합니다.",
      backendImpact:
        "임계 구역은 최대한 짧게 잡아야 하며(네트워크 I/O 제외), 락·원자 연산·단일 스레드 직렬화로 보호해야 합니다.",
    },
    {
      label: "HARDWARE · MEMORY REORDERING",
      title: "가시성(Visibility)과 명령어 재배치",
      sharedOrIsolated: "격리 (Isolated)",
      summary:
        "CPU 스토어 버퍼(Store Buffer)와 컴파일러 최적화 때문에 한 코어가 쓴 값이 다른 코어 캐시에 즉시 안 보일 수 있습니다.",
      backendImpact:
        "단순 `boolean stop = true` 플래그도 `volatile`이나 동기화 경계(Memory Barrier)가 없으면 다른 스레드가 영원히 못 볼 수 있습니다.",
    },
  ],
  comparisonTable: {
    title: "실무에서 자주 발생하는 동시성 버그 유형과 정확한 원인",
    headers: ["버그 유형", "전형적 코드 패턴", "실제 런타임 문제", "올바른 해결책"],
    rows: [
      [
        "Lost Update (갱신 유실)",
        "`count = count + 1;` / DB `SET bal = :newVal`",
        "동시 2회 증가 시 +2 대신 +1만 반영",
        "`AtomicInteger`, SQL 원자적 연산(`SET bal = bal - 100`)",
      ],
      [
        "Check-Then-Act (초과 차감)",
        "`if (stock > 0) { stock--; }`",
        "재고 1개 남았을 때 10명이 동시 `true` 통과 → 재고 -9",
        "비관적 락(`FOR UPDATE`), 조건부 UPDATE(`WHERE stock >= :qty`), Redis Lua",
      ],
      [
        "비동기 가시성 누락",
        "일반 `boolean running = true;` 플래그 공유",
        "루프 스레드가 CPU 레지스터/캐시 값만 읽어 종료 안 됨",
        "`volatile` 또는 `AtomicBoolean`으로 메모리 가시성 보장",
      ],
      [
        "Thread-unsafe 자료구조 공유",
        "싱글톤 빈 내 `HashMap` / `SimpleDateFormat`",
        "`HashMap` 리사이징 중 무한 루프 또는 데이터 손상",
        "`ConcurrentHashMap`, 불변 객체(`DateTimeFormatter`), 지역 변수(Stack)",
      ],
    ],
  },
  kernelDeepDive: {
    title: "커널 내부로 한 걸음 더: 인터럽트·선점과 CPU Store Buffer의 가시성 문제",
    lead: "Race Condition은 멀티코어에서 두 코어가 동시에 실행될 때만 생기는 게 아니라, 싱글 코어에서도 OS 스케줄러의 선점(Preemption) 때문에 똑같이 발생합니다.",
    points: [
      {
        title: "1. 싱글 코어에서도 터지는 선점 인터리빙",
        detail:
          "Thread A가 `Load`로 100을 레지스터에 읽은 직후 타이머 인터럽트로 컨텍스트 스위칭이 일어나면, Thread B가 100을 읽고 101을 씁니다. 다시 Thread A가 복귀하면 아까 레지스터에 들고 있던 옛날 값 100에 1을 더해 101을 덮어씁니다.",
      },
      {
        title: "2. Store Buffer와 메모리 배리어(Memory Fence)",
        detail:
          "성능을 위해 CPU는 쓰기 값을 곧바로 L1 캐시에 반영하지 않고 코어 전용 Store Buffer에 임시 보관한 채 다음 명령을 실행합니다. 이 때문에 `synchronized`, `volatile`, `LOCK` 접두사 같은 메모리 배리어 없이 공유 변수를 읽으면 다른 코어에서는 과거 값을 보게 됩니다.",
      },
      {
        title: "3. 애플리케이션 락만으로는 부족한 다중 인스턴스 환경",
        detail:
          "단일 JVM 안에서 `synchronized`로 완벽히 임계 구역을 막아도, Kubernetes에서 파드가 3대 뜨는 순간 프로세스가 3개로 나뉩니다. 이때는 JVM Heap을 넘어서 DB 락(`FOR UPDATE`, 조건부 UPDATE)이나 Redis 분산 락으로 임계 구역을 옮겨야 합니다.",
      },
    ],
  },
  codeExample: {
    title: "선착순 재고 차감: TOCTOU 버그 vs DB 원자적 조건부 UPDATE",
    language: "sql",
    code: `-- [위험: 애플리케이션에서 조회 후 차감 (Check-Then-Act)]
-- SELECT stock FROM products WHERE id = 1;  --> 두 트랜잭션 모두 stock = 1 을 읽음!
-- UPDATE products SET stock = 0 WHERE id = 1; --> 둘 다 성공해 재고 정합성 붕괴

-- [안전 1: 조건부 원자적 UPDATE (단일 문장 내 검사 + 차감을 DB Row 락으로 원자화)]
UPDATE products
   SET stock = stock - 1
 WHERE id = 1
   AND stock >= 1;
-- 애플리케이션은 affected_rows == 1 인지 확인! 0이면 재고 소진 예외 처리.

-- [안전 2: 복합 로직이 뒤따른다면 비관적 배타 락으로 트랜잭션 직렬화]
BEGIN;
SELECT stock FROM products WHERE id = 1 FOR UPDATE;
-- 잔여 재고 검증 및 주문 이력 INSERT 수행
UPDATE products SET stock = stock - 1 WHERE id = 1;
COMMIT;`,
    explanation:
      "실무 백엔드에서 Race Condition을 가장 깔끔하게 잡는 법은 '조회해서 자바에서 계산한 뒤 덮어쓰기'를 버리고, SQL `WHERE stock >= 1` 조건부 업데이트나 Redis `DECR` / Lua 스크립트처럼 **검사와 변경을 하나의 원자적 연산으로 합치는 것**입니다.",
  },
  realWorldSystems: {
    title: "실무 아키텍처의 임계 구역 보호 전략",
    headers: ["도메인 / 시스템", "발생하기 쉬운 Race Condition", "실무 표준 해법"],
    rows: [
      [
        "이커머스 재고 / 선착순 쿠폰",
        "동시 요청 시 초과 발급(Minus Stock)",
        "DB 조건부 `UPDATE ... WHERE stock >= qty` 또는 Redis `DECR` + Lua 원자 스크립트",
      ],
      [
        "결제 / 포인트 잔액",
        "따닥(더블 클릭)으로 중복 차감 및 갱신 유실",
        "Idempotency-Key(멱등성 키) 유니크 제약 + Row 락(`FOR UPDATE`)",
      ],
      [
        "Spring 싱글톤 빈 캐시",
        "여러 HTTP 요청 스레드가 `HashMap` 동시 수정",
        "`ConcurrentHashMap.computeIfAbsent` 또는 지역 변수(Stack)로 상태 격리",
      ],
      [
        "분산 스케줄러 중복 실행",
        "다중 인스턴스가 같은 배치 작업을 동시 픽업",
        "ShedLock(DB 행 락) 또는 DB `SELECT ... FOR UPDATE SKIP LOCKED` 큐 패턴",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "JPA를 쓰는 서비스에서 재고 차감 로직에 `product.decreaseStock(1)`(더티 체킹: `UPDATE product SET stock = 9`)을 썼더니 동시 요청 100건 중 30건만 차감되는 Lost Update가 터졌습니다. 이유와 가장 간단한 해결책 2가지는 무엇일까요?",
      hint: "더티 체킹이 만드는 SQL(`SET stock = ?`)과 트랜잭션 격리 수준을 떠올려 보세요.",
      answer:
        "JPA 더티 체킹은 트랜잭션 시작 시 읽어온 값(`10`)을 기준으로 애플리케이션에서 `9`를 계산해 `SET stock = 9`를 날립니다. 동시에 읽은 10개 트랜잭션이 전부 `9`를 덮어쓰므로 9개가 유실됩니다. 해결책은 ① JPQL/Native로 `UPDATE Product SET stock = stock - :qty WHERE id = :id AND stock >= :qty` 원자적 쿼리를 쓰거나, ② `@Lock(LockModeType.PESSIMISTIC_WRITE)`(`FOR UPDATE`) / `@Version` 낙관적 락을 적용하는 것입니다.",
      backendTakeaway:
        "ORM의 엔티티 더티 체킹은 동시 수정이 잦은 카운터·재고·잔액 컬럼에 매우 취약하므로, 명시적 락이나 원자적 UPDATE 쿼리로 분리해야 합니다.",
    },
    {
      question:
        "단일 서버 테스트에서는 `synchronized`로 동시성 테스트(100스레드)를 완벽히 통과했는데, 운영 환경(파드 4대)에 나가자 똑같은 중복 발급 사고가 재발했습니다. 왜 그럴까요?",
      hint: "`synchronized` 모니터 락이 걸리는 메모리 객체가 몇 개의 JVM에 존재하는지 생각해 보세요.",
      answer:
        "`synchronized`나 `ReentrantLock`은 **단일 JVM 프로세스 안의 Heap 객체**를 기준으로만 스레드를 세웁니다. 파드가 4대면 각 파드가 별도의 JVM 프로세스이므로 파드 A의 스레드와 파드 B의 스레드는 서로의 락을 전혀 모른 채 동시에 DB에 접근합니다.",
      backendTakeaway:
        "수평 확장(Scale-out) 환경의 임계 구역은 반드시 프로세스 바깥의 공유 계층(DB 락, 유니크 인덱스, Redis 분산 락)에서 제어해야 합니다.",
    },
  ],
  backToChapterId: "ch4-concurrency-deadlock",
};

const stage1Slide10DeepDive: CsSlideDeepDive = {
  slug: "slide-10-mutex-semaphore-cas",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 10,
  imagePath: "/images/cs-slides/stage-1/slide-10.jpg",
  title: "동시성 제어 기법 비교: Mutex vs Semaphore vs CAS",
  subtitle:
    "배타적 소유권의 Mutex, 동시 허용 개수를 제어하는 Semaphore, 그리고 커널 블로킹 없이 CPU 원자 명령으로 승부하는 CAS(Compare-And-Swap)의 동작 원리와 선택 기준을 정리한다.",
  readingMinutes: 9,
  coreQuestion:
    "모두 동시성을 제어하는 도구인데, 언제 커널에 재우는 Mutex/Semaphore를 쓰고 언제 락 없이 재시도하는 CAS(Spin)를 써야 병목 없이 최대 처리량을 뽑을 수 있을까?",
  conceptCards: [
    {
      label: "LOCKING · MUTEX",
      title: "Mutex (Mutual Exclusion)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "오직 **1개**의 스레드만 임계 구역에 들어가며, 락을 획득한 소유자(Owner) 스레드만 그 락을 해제할 수 있습니다.",
      backendImpact:
        "임계 구역이 길거나 I/O가 섞일 때 대기 스레드를 재워(Sleep) CPU 낭비를 막지만, 깨울 때 컨텍스트 스위칭 비용이 듭니다.",
    },
    {
      label: "SIGNALING · SEMAPHORE",
      title: "Semaphore (Counting Signaling)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "허용 개수(Permit `N`)만큼 동시 진입을 허용하는 정수 카운터로, 소유권 개념이 없어 다른 스레드가 `release()` 할 수 있습니다.",
      backendImpact:
        "DB 커넥션 풀 제한, 외부 API 동시 호출 수(Rate/Concurrency Limit) 제한 같은 자원 총량 스로틀링에 쓰입니다.",
    },
    {
      label: "LOCK-FREE · CAS",
      title: "CAS (Compare-And-Swap)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "하드웨어 원자 명령(`LOCK CMPXCHG`)으로 '현재 값이 예상값과 같으면 새 값으로 교체'를 단번에 처리하고 실패 시 루프로 재시도합니다.",
      backendImpact:
        "경합이 낮을 땐 커널 전환 없이 초고속이지만, 한 키에 수천 스레드가 몰리면 재시도 폭주로 CPU 100%를 태웁니다.",
    },
    {
      label: "HYBRID · FUTEX",
      title: "Adaptive Spin + Futex (Fast Userspace Mutex)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "리눅스 `pthread_mutex`와 JVM `synchronized`는 처음엔 유저 공간에서 CAS(Spin)로 짧게 시도하다 실패할 때만 커널 대기로 내립니다.",
      backendImpact:
        "경합 없는 락은 나노초 수준으로 통과하고, 진짜 길게 대기할 때만 컨텍스트 스위칭 비용을 지불합니다.",
    },
  ],
  comparisonTable: {
    title: "Mutex vs Semaphore vs CAS 핵심 특성 및 적재적소",
    headers: ["비교 항목", "Mutex", "Semaphore", "CAS (Optimistic / Lock-free)"],
    rows: [
      ["동시 진입 허용 수", "1개 (배타적)", "N개 (카운트 기반)", "제한 없음 (충돌 시 재시도)"],
      ["소유권(Ownership)", "있음 (획득한 스레드만 해제)", "없음 (다른 스레드가 시그널 가능)", "해당 없음 (상태 없는 원자 연산)"],
      ["충돌 시 스레드 상태", "커널 Sleep 큐 대기 (블로킹)", "Permit=0이면 대기 (블로킹)", "Running 유지하며 Spin 재시도"],
      ["대표적 부작용", "컨텍스트 스위칭, 데드락, 우선순위 역전", "잘못된 `release()`로 Permit 초과 누수", "고경합 시 CPU 스핀 폭주 + ABA 문제"],
      ["실무 최적 시나리오", "임계 구역이 길거나 I/O 포함 시", "동시 커넥션/호출 수 상한(Bulkhead)", "카운터, 상태 전이, 충돌 드문 수정"],
    ],
  },
  kernelDeepDive: {
    title: "커널 내부로 한 걸음 더: `LOCK CMPXCHG`, Futex, 그리고 ABA 문제",
    lead: "현대 OS와 런타임은 무턱대고 커널 락을 걸지 않기 위해 하드웨어 원자 명령과 커널 `futex` 시스템 콜을 정교하게 조합합니다.",
    points: [
      {
        title: "1. 유저 공간 CAS를 가능케 하는 `LOCK CMPXCHG`와 캐시 락",
        detail:
          "x86의 `LOCK CMPXCHG` 명령어는 메모리 전체 버스를 잠그는 대신 해당 64바이트 캐시 라인의 일관성 독점권(MESI)을 붙잡은 상태에서 비교-교체를 원자적으로 끝냅니다. 커널 모드 진입 없이 CPU 하드웨어가 1개 스레드만 성공시킵니다.",
      },
      {
        title: "2. 리눅스 `futex` (Fast Userspace Mutex)의 2단계 동작",
        detail:
          "과거 락은 획득할 때마다 커널에 들어갔지만, `futex`는 유저 공간 메모리의 정수 하나를 CAS로 바꿔봅니다. 경쟁자가 없으면 커널 호출 0회로 즉시 락을 잡고, 누군가 이미 쥐고 있을 때만 `futex(FUTEX_WAIT)` 시스템 콜로 스레드를 커널 큐에 재웁니다.",
      },
      {
        title: "3. Lock-free의 함정: ABA 문제",
        detail:
          "스레드 1이 값 `A`를 읽고 잠시 멈춘 사이 스레드 2가 `A → B → A`로 바꿔 놓으면, 돌아온 스레드 1의 CAS는 '여전히 `A`네?' 하고 성공해 버립니다. 연결 리스트 노드 재사용 등에서 포인터가 오염될 수 있어, 실무에서는 값과 **버전 번호(Stamp)**를 함께 비교하는 `AtomicStampedReference`나 DB의 `version + 1`로 방어합니다.",
      },
    ],
  },
  codeExample: {
    title: "Java `Semaphore`(외부 API 동시 호출 제한) vs CAS(`AtomicInteger`) 구현",
    language: "java",
    code: `import java.util.concurrent.Semaphore;
import java.util.concurrent.atomic.AtomicInteger;

public class ConcurrencyPrimitivesDemo {
    // 1) Semaphore: 외부 PG사 API 동시 호출을 최대 20개로 제한 (Bulkhead 격리)
    private final Semaphore pgConcurrencyLimit = new Semaphore(20);

    public String callExternalPg() throws InterruptedException {
        pgConcurrencyLimit.acquire(); // Permit 20 소진 시 대기
        try {
            return invokePgHttpClient();
        } finally {
            pgConcurrencyLimit.release(); // 반드시 finally에서 반납!
        }
    }

    // 2) CAS: 락 없이 안전하게 최대 동시 접속자 수(Peak) 갱신
    private final AtomicInteger peakUsers = new AtomicInteger(0);

    public void updatePeak(int current) {
        while (true) {
            int prev = peakUsers.get();
            if (current <= prev) return;
            // 예상값(prev)이 그대로일 때만 current로 원자적 교체; 실패하면 새 prev로 재시도
            if (peakUsers.compareAndSet(prev, current)) {
                return;
            }
        }
    }

    private String invokePgHttpClient() { return "OK"; }
}`,
    explanation:
      "`Semaphore`는 외부 연동 장애 시 스레드 풀 전체가 고갈되는 것을 막는 벌크헤드(Bulkhead) 패턴의 핵심 도구입니다. 반대로 `updatePeak`처럼 아주 짧은 메모리 연산은 `synchronized`로 재우고 깨우는 것보다 CAS 루프가 훨씬 가볍습니다. 단, DB에도 똑같이 적용되는 원칙으로, 충돌이 매우 드문 수정은 낙관적 락(`@Version`), 충돌이 잦은 핫스팟은 비관적 락(Mutex)으로 나눕니다.",
  },
  realWorldSystems: {
    title: "실무 백엔드·데이터베이스에서의 3가지 도구 매핑",
    headers: ["도구 원형", "백엔드 실무 대응체", "선택 이유"],
    rows: [
      [
        "Mutex (배타 락)",
        "MySQL `SELECT ... FOR UPDATE`, Redis 분산 락",
        "재고 차감·결제처럼 경합이 잦고 실패 재시도 비용이 큰 작업은 처음부터 줄을 세움",
      ],
      [
        "Semaphore (허용치 제한)",
        "Resilience4j `SemaphoreBulkhead`, Nginx `limit_conn`",
        "느린 하위 서비스로 인해 전체 웹 워커 스레드가 매달리는 연쇄 장애 차단",
      ],
      [
        "CAS (원자적 비교-교환)",
        "JPA `@Version` 낙관적 락, HTTP `ETag`/`If-Match`, Redis `WATCH`",
        "락을 잡지 않고 version 컬럼 조건부 업데이트(`WHERE version = :old`)로 충돌 시 재시도",
      ],
      [
        "Java Virtual Thread 주의",
        "Java 21 `synchronized` 핀닝(Pinning) vs `ReentrantLock`",
        "Java 21~23에서는 `synchronized` 안에서 블로킹 I/O 시 캐리어 스레드가 고정되어 `ReentrantLock` 권장(Java 24에서 해결)",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "한정판 스니커즈 선착순 이벤트(재고 100개, 동시 접속 5만 명)에 DB 낙관적 락(CAS: `@Version`)을 적용했다가 DB CPU가 100%를 찍으며 장애가 났습니다. 왜 비관적 락이나 Redis 큐보다 낙관적 락이 이 상황에 최악이었을까요?",
      hint: "5만 건이 동시에 같은 상품 Row의 `version = 1`을 읽고 업데이트할 때 몇 건이 성공하고 몇 건이 재시도(Retry)할지 계산해 보세요.",
      answer:
        "낙관적 락(CAS)은 5만 명이 전부 `SELECT`로 `version = 1`을 읽어간 뒤 `UPDATE ... WHERE version = 1`을 쏩니다. 그중 딱 1명만 성공하고 나머지 49,999명은 전부 실패해 예외를 던지거나 재시도 루프를 돌며 다시 `SELECT → UPDATE`를 반복합니다. 이 과정에서 엄청난 DB 쿼리 폭주와 롤백 비용이 터집니다. 이런 고경합 핫스팟은 비관적 락이나 Redis `DECR`/대기열로 직렬화해야 합니다.",
      backendTakeaway:
        "낙관적 락(CAS)은 충돌 확률이 낮은 일반 주문·프로필 수정에 쓰고, 선착순·인기 상품 같은 고경합 자원은 비관적 락이나 인메모리 직렬화로 넘깁니다.",
    },
    {
      question:
        "Binary Semaphore(Permit = 1)와 Mutex는 둘 다 1개 스레드만 통과시키는데, 실무 설계에서 왜 둘을 구분해서 부를까요?",
      hint: "락을 건 스레드가 아닌 다른 스레드가 락을 풀 수 있는지(소유권)와 우선순위 역전 문제를 떠올려 보세요.",
      answer:
        "Mutex는 **소유권(Ownership)**이 있어 락을 획득한 스레드만 해제할 수 있고, 커널/런타임이 우선순위 상속(Priority Inheritance) 같은 보호를 해줄 수 있습니다. 반면 Semaphore는 **신호(Signaling)** 메커니즘이라 생산자 스레드가 `release()`하고 소비자 스레드가 `acquire()`하는 작업 조율에 적합하며, 잘못 `release()`를 호출하면 Permit이 2로 늘어나는 버그가 생길 수 있습니다.",
      backendTakeaway:
        "상호 배제 보호에는 Mutex/Lock을, 작업 완료 통지와 동시 개수 제한에는 Semaphore를 쓰는 것이 의도를 명확히 드러냅니다.",
    },
  ],
  backToChapterId: "ch4-concurrency-deadlock",
};

const stage1Slide11DeepDive: CsSlideDeepDive = {
  slug: "slide-11-deadlock-prevention",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 11,
  imagePath: "/images/cs-slides/stage-1/slide-11.jpg",
  title: "데드락(Deadlock) 예방 전략: 4가지 필요 조건의 타파",
  subtitle:
    "상호배제·점유대기·비선점·순환대기 4조건이 겹칠 때 스레드와 DB 트랜잭션이 어떻게 영구 정지하는지, 그리고 백엔드 실무에서 왜 순환대기 타파와 타임아웃을 표준으로 삼는지 해부한다.",
  readingMinutes: 9,
  coreQuestion:
    "데드락은 조건 4개 중 단 1개만 깨도 절대 발생하지 않는다는데, 왜 실무 백엔드에서는 앞의 3가지(상호배제·점유대기·비선점) 대신 4번째 '순환대기(Circular Wait)'와 락 타임아웃에 집중할까?",
  conceptCards: [
    {
      label: "CONDITION 01 · MUTUAL EXCLUSION",
      title: "상호배제 (Mutual Exclusion)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "한 번에 하나의 실행 흐름만 자원을 사용할 수 있어야 한다는 조건으로, 정합성이 필요한 DB Row나 계좌 잔액에서는 포기하기 어렵습니다.",
      backendImpact:
        "상호배제 자체를 없애려면 불변(Immutable) 객체나 Lock-free 설계가 필요하므로 모든 도메인에 적용하긴 어렵습니다.",
    },
    {
      label: "CONDITION 02 · HOLD & WAIT",
      title: "점유대기 (Hold and Wait)",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "자원 A를 쥔 채로 자원 B를 기다리는 상태입니다. 필요한 자원을 한꺼번에 모두 잡거나 아무것도 못 잡으면 놓아주는 방식은 자원 이용률이 떨어집니다.",
      backendImpact:
        "트랜잭션 안에서 외부 API 호출이나 긴 연산을 물고 다른 락을 기다리면 점유 시간이 길어져 데드락 확률이 폭증합니다.",
    },
    {
      label: "CONDITION 03 · NO PREEMPTION",
      title: "비선점 (No Preemption)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "남이 쥔 락을 강제로 뺏을 수 없다는 조건입니다. 중간에 강제로 뺏으면 데이터가 반쪽만 수정된 채 깨질 위험이 있습니다.",
      backendImpact:
        "`tryLock(timeout)`이나 DB `innodb_lock_wait_timeout`으로 일정 시간 후 자진 롤백시키는 방식이 사실상의 우회 선점입니다.",
    },
    {
      label: "CONDITION 04 · CIRCULAR WAIT",
      title: "순환대기 (Circular Wait) — 핵심 타파 대상",
      sharedOrIsolated: "격리 (Isolated)",
      summary:
        "T1이 A를 잡고 B를 기다릴 때 T2가 B를 잡고 A를 기다리며 원형 고리가 닫히는 조건입니다.",
      backendImpact:
        "모든 자원에 전역 정렬 순서(예: ID 오름차순)를 강제하면 원형 고리가 수학적으로 불가능해져 비용 없이 데드락을 원천 차단합니다.",
    },
  ],
  comparisonTable: {
    title: "데드락 4가지 조건별 실무 적용 현실성 평가",
    headers: ["필요 조건", "이론적 차단 방법", "백엔드 실무 한계 / 현실적 대안"],
    rows: [
      [
        "1. 상호배제",
        "공유 자원 없이 읽기 전용·Lock-free 구현",
        "결제·재고 수정에서는 상호배제 필수 → 대부분 유지",
      ],
      [
        "2. 점유대기",
        "트랜잭션 시작 전 필요한 모든 락을 일괄 선점",
        "동적으로 결정되는 다중 상품 주문에서는 미리 다 알기 어려움 → 락 범위 최소화",
      ],
      [
        "3. 비선점",
        "타 스레드의 자원을 강제로 회수",
        "데이터 파손 위험 → `tryLock(timeout)` + 트랜잭션 롤백으로 대체",
      ],
      [
        "4. 순환대기",
        "자원 획득 순서를 전역 규칙(ID 오름차순)으로 통일",
        "**가장 실용적** — 추가 비용 없이 원천 차단 + 타임아웃 이중 안전장치",
      ],
    ],
  },
  kernelDeepDive: {
    title: "커널·DB 내부로 한 걸음 더: InnoDB Wait-for Graph와 Connection Pool Deadlock",
    lead: "데드락은 자바 `synchronized` 사이에서만 일어나는 게 아니라, MySQL Row 락과 심지어 애플리케이션 커넥션 풀 고갈 사이에서도 발생합니다.",
    points: [
      {
        title: "1. MySQL InnoDB의 데드락 감지기 (Wait-for Graph)",
        detail:
          "InnoDB는 트랜잭션 간의 락 대기 그래프(Wait-for Graph)에 사이클이 생기는지 실시간으로 검사합니다. 사이클이 발견되면 Undo 로그가 더 적은(롤백 비용이 싼) 트랜잭션을 희생양으로 골라 즉시 `Deadlock found when trying to get lock (1213)` 에러를 뱉고 강제 롤백시킵니다.",
      },
      {
        title: "2. 커넥션 풀 데드락 (Pool Starvation Deadlock)",
        detail:
          "커넥션 풀이 10개인데, 스레드 10개가 모두 커넥션 1개씩을 쥔 트랜잭션 안에서 중첩 호출(`REQUIRES_NEW`)로 2번째 커넥션을 요청하면 10개 스레드가 전부 풀에서 빈 커넥션을 영원히 기다리며 서비스 전체가 멈춥니다. HikariCP에서 `REQUIRES_NEW` 남용이 위험한 대표적인 이유입니다.",
      },
      {
        title: "3. 락 범위가 커지는 갭 락(Gap Lock) 데드락",
        detail:
          "MySQL `REPEATABLE READ`에서 존재하지 않는 조건으로 `SELECT ... FOR UPDATE`나 `DELETE`를 날리면 레코드 사이 구간에 갭 락(Gap Lock)이 걸립니다. 이때 두 트랜잭션이 갭 락을 동시에 잡은 뒤 각자 `INSERT`를 시도하면 전형적인 순환대기 데드락이 발생합니다.",
      },
    ],
  },
  codeExample: {
    title: "다중 상품 주문 재고 차감: 락 순서 정렬 + `tryLock(timeout)` 이중 방어",
    language: "java",
    code: `import java.util.Comparator;
import java.util.List;
import java.util.concurrent.TimeUnit;

public class OrderLockService {
    // [해결 1] 순환대기 차단: 장바구니 상품 ID를 항상 오름차순으로 정렬한 뒤 순서대로 잠근다.
    // [해결 2] 비선점 우회: 무한 대기 대신 500ms 타임아웃을 걸고 실패 시 역순 해제 후 재시도/거절.
    public void reserveItems(List<ItemLock> items) throws InterruptedException {
        List<ItemLock> ordered = items.stream()
                .sorted(Comparator.comparingLong(ItemLock::itemId))
                .toList();

        int acquiredCount = 0;
        try {
            for (ItemLock item : ordered) {
                if (!item.lock().tryLock(500, TimeUnit.MILLISECONDS)) {
                    throw new IllegalStateException("락 획득 타임아웃: itemId=" + item.itemId());
                }
                acquiredCount++;
            }
            // 모든 자원의 락을 안전하게 잡은 임계 구역 실행
            deductStocks(ordered);
        } finally {
            // 획득에 성공한 락만 역순으로 해제
            for (int i = acquiredCount - 1; i >= 0; i--) {
                ordered.get(i).lock().unlock();
            }
        }
    }

    private void deductStocks(List<ItemLock> ordered) { /* 재고 차감 */ }
}`,
    explanation:
      "실무에서는 사용자 A가 `[상품 10, 상품 20]`을 주문하고 사용자 B가 `[상품 20, 상품 10]`을 동시에 주문하는 일이 흔합니다. 주문 처리나 DB `FOR UPDATE` 쿼리에 넘기기 전에 반드시 `itemId` 오름차순으로 정렬하는 단 한 줄만 추가해도 순환대기 데드락의 대부분을 없앨 수 있습니다.",
  },
  realWorldSystems: {
    title: "실무 시스템의 데드락 감지 및 회피 메커니즘",
    headers: ["시스템 / 프레임워크", "발생하는 데드락 유형", "방어 및 복구 전략"],
    rows: [
      [
        "MySQL InnoDB",
        "다중 Row/Gap Lock 순환대기",
        "Wait-for Graph로 즉시 감지 후 희생 트랜잭션 롤백 (`Error 1213`) → 앱에서 멱등 재시도",
      ],
      [
        "PostgreSQL",
        "교차 UPDATE / 외래키 락 경합",
        "`deadlock_timeout`(기본 1초) 후 탐지기 가동, `lock_timeout` 설정으로 무한 대기 차단",
      ],
      [
        "Spring + HikariCP",
        "`@Transactional(REQUIRES_NEW)`로 커넥션 2개 점유",
        "`connectionTimeout` 설정 + 중첩 트랜잭션 제거(이벤트/아웃박스 패턴으로 분리)",
      ],
      [
        "Redis 분산 락 (Redisson)",
        "락 획득 후 워커 죽음으로 영구 점유",
        "Lease Time(TTL) 자동 만료로 비선점 깨기 + Watchdog으로 정상 작업 중만 연장",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "결제 서비스에서 A→B 계좌 이체와 B→A 계좌 이체가 동시에 들어왔을 때 DB 데드락이 간헐적으로 발생합니다. 왜 발생하며, 코드와 DB 설정 두 측면에서 어떻게 막을 수 있을까요?",
      hint: "`SELECT ... FOR UPDATE` 순서와, 만약 그래도 데드락이나 락 대기가 걸렸을 때의 안전장치를 떠올려 보세요.",
      answer:
        "트랜잭션 1이 A를 먼저 잠그고 B를 기다리는 동안 트랜잭션 2가 B를 잠그고 A를 기다려 **순환대기(Circular Wait)**가 형성되기 때문입니다. 코드에서는 항상 `min(fromId, toId)` 계좌를 먼저 잠그고 `max(fromId, toId)`를 나중에 잠그도록 순서를 통일해 순환대기를 깨고, DB 설정에서는 `innodb_lock_wait_timeout`(또는 애플리케이션 `tryLock(timeout)`)을 짧게 두어 무한 대기를 차단합니다.",
      backendTakeaway:
        "복수 엔티티를 잠글 때는 언제나 **결정적 정렬(Deterministic Ordering)**을 먼저 적용하고, 타임아웃을 두 번째 방어선으로 깝니다.",
    },
    {
      question:
        "Spring에서 외부 알림을 DB 로그에 남기기 위해 기존 트랜잭션 내부에서 `Propagation.REQUIRES_NEW` 메서드를 호출했더니, 평소엔 잘 돌다가 트래픽이 몰리자 모든 스레드가 커넥션 풀에서 멈춰버렸습니다. 왜 커넥션 풀 데드락이 났을까요?",
      hint: "전체 커넥션 풀 크기가 10개일 때, 외부 트랜잭션 10개가 동시에 들어와 각자 두 번째 커넥션을 요구하면 어떻게 될까요?",
      answer:
        "`REQUIRES_NEW`는 부모 트랜잭션의 커넥션을 반납하지 않고 **보유(Hold)**한 상태에서 풀에서 **새 커넥션을 추가 대기(Wait)**합니다. 동시 요청 10개가 풀 10개를 모두 1개씩 쥔 채 각자 2번째 커넥션을 기다리면, 누구도 반납할 수 없는 전형적인 점유대기+순환대기 데드락에 빠져 전체 서비스가 먹통이 됩니다.",
      backendTakeaway:
        "트랜잭션 안에서 `REQUIRES_NEW`를 부르기보다, 커밋 후 실행(`@TransactionalEventListener(AFTER_COMMIT)`)으로 분리해 커넥션을 한 번에 하나씩만 쓰게 하세요.",
    },
  ],
  backToChapterId: "ch4-concurrency-deadlock",
};

const stage1Slide12DeepDive: CsSlideDeepDive = {
  slug: "slide-12-hardware-os-backend-mapping",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 12,
  imagePath: "/images/cs-slides/stage-1/slide-12.jpg",
  title: "하드웨어/OS 로우레벨 원리와 백엔드 아키텍처 1:1 매핑",
  subtitle:
    "CPU 캐시·컨텍스트 스위칭·가상 메모리·동시성 제어라는 OS 하부 제약 조건이 어떻게 Redis, 커넥션 풀, 컨테이너 리소스 산정, 분산 락이라는 상단 백엔드 아키텍처로 번역되는지 총정리한다.",
  readingMinutes: 8,
  coreQuestion:
    "결국 우리가 실무에서 도입하는 Redis, Kafka, HikariCP, Kubernetes Resource Limit, 분산 락은 OS와 하드웨어의 어떤 물리적 한계를 우회하거나 제어하기 위해 탄생한 장치들일까?",
  conceptCards: [
    {
      label: "MAPPING 01 · LATENCY → CACHE",
      title: "캐시 계층 → Redis & 로컬 캐시",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "L1(0.5ns)·RAM(100ns)과 디스크 I/O(10ms+) 사이의 3,000만 배 격차를 줄이기 위해 Look-Aside / Write-Back 인메모리 계층을 세웁니다.",
      backendImpact:
        "단순히 DB 부하를 줄이는 차원을 넘어, 디스크 Seek와 락 대기를 DRAM 속도로 치환하는 아키텍처적 번역입니다.",
    },
    {
      label: "MAPPING 02 · SWITCH → POOL / IO",
      title: "스위칭 비용 → 커넥션 풀 & Non-blocking",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "스레드 과다 생성 시 스택 메모리 고갈·캐시 오염·TLB Flush가 발생하므로 동시 스레드/커넥션 수를 코어 수에 맞춰 제한합니다.",
      backendImpact:
        "I/O 대기 스레드를 늘리는 대신 Netty `epoll` 이벤트 루프나 Virtual Thread로 전환 비용 자체를 낮춥니다.",
    },
    {
      label: "MAPPING 03 · VM / OOM → LIMIT / GC",
      title: "가상 메모리·OOM → 컨테이너 Limit & Heap 튜닝",
      sharedOrIsolated: "격리 (Isolated)",
      summary:
        "Demand Paging, Off-Heap RSS, cgroup OOM Killer 메커니즘을 이해해야 파드 Exit 137과 GC STW 장애를 피할 수 있습니다.",
      backendImpact:
        "`-Xmx` 70% 법칙, Swap 비활성화, ZGC 전환 등 실무 운영 표준 설정이 모두 이 원리에서 나옵니다.",
    },
    {
      label: "MAPPING 04 · RACE / DEADLOCK → LOCKS",
      title: "CAS/Mutex·데드락 → 낙관/비관 락 & 분산 락",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "단일 JVM의 Race Condition과 데드락 4조건 해법이 다중 서버 환경의 DB `@Version`, `FOR UPDATE`, Redis `SET NX`로 확장됩니다.",
      backendImpact:
        "경합도에 따라 CAS vs Mutex를 고르고, 락 정렬·TTL 타임아웃으로 분산 데드락을 막습니다.",
    },
  ],
  comparisonTable: {
    title: "OS/하드웨어 원리 vs 백엔드 아키텍처 종합 매핑표",
    headers: ["하부 원리 (Stage 1)", "발생하는 병목/장애", "상단 백엔드 설계 해법", "다음 Stage 연결"],
    rows: [
      [
        "L1/RAM vs 디스크 격차 & 지역성",
        "DB 랜덤 디스크 I/O로 p99 수백 ms",
        "Caffeine 로컬 캐시 + Redis + 순차 쓰기(WAL)",
        "Stage 3 DB 인덱스·버퍼 풀",
      ],
      [
        "컨텍스트 스위칭 & 스택 비용",
        "C10K 동시 연결 시 메모리/스케줄러 붕괴",
        "HikariCP 풀 산정 + Netty/Virtual Thread",
        "Stage 2 `epoll`·논블로킹 I/O",
      ],
      [
        "가상 메모리·TLB & cgroup OOM",
        "OOMKilled(137), Swap 스레싱, GC STW",
        "Heap/Off-Heap 예산 분리, THP 해제, ZGC",
        "Stage 5 고가용성·리소스 격리",
      ],
      [
        "Race Condition, CAS vs Mutex, 데드락",
        "재고 마이너스, CAS CPU 폭주, 교착 정지",
        "조건부 원자 UPDATE, 분산 락 TTL, 락 순서 정렬",
        "Stage 4 분산 락·트랜잭션·SAGA",
      ],
    ],
  },
  kernelDeepDive: {
    title: "아키텍처의 눈으로 읽기: 모든 추상화 뒤에는 물리적 비용 청구서가 있다",
    lead: "프레임워크와 클라우드 매니지드 서비스가 아무리 발전해도 CPU 캐시 일관성, 커널 모드 전환, 물리 메모리 한계라는 하부 법칙은 사라지지 않고 형태만 바꿔 나타납니다.",
    points: [
      {
        title: "1. 분산 시스템에서도 반복되는 '지역성 vs 일관성' 트레이드오프",
        detail:
          "CPU 코어마다 L1 캐시를 두면 빠르지만 MESI 일관성 비용이 들듯, 백엔드에서도 애플리케이션마다 로컬 캐시를 두면 빠르지만 Redis Pub/Sub 등으로 캐시 무효화 일관성 비용을 치러야 합니다. 하부 원리는 스케일만 커질 뿐 같은 패턴으로 반복됩니다.",
      },
      {
        title: "2. '무제한'이라는 설정은 항상 하부 리소스 고갈로 돌아온다",
        detail:
          "무제한 스레드 풀은 컨텍스트 스위칭과 스택 고갈을, 무제한 DB 커넥션은 DB 코어 스레싱을, 무제한 캐시는 OOM Killer를 부릅니다. 탄력적(Resilient) 백엔드의 제1원칙은 모든 풀·큐·메모리에 유한한 상한선(Bounded)을 긋는 것입니다.",
      },
      {
        title: "3. Stage 2(네트워크 & I/O)로 넘어가는 연결고리",
        detail:
          "OS 내부의 메모리와 CPU 스케줄링을 마스터했다면, 이제 프로세스 바깥의 NIC(네트워크 카드)와 소켓 버퍼에서 기다리는 대기 시간을 어떻게 다룰지가 남았습니다. 이것이 바로 Stage 2의 TCP/TLS/HTTP 진화와 `epoll` 논블로킹 I/O입니다.",
      },
    ],
  },
  codeExample: {
    title: "Stage 1 원리를 한 번에 녹여낸 고성능 API 서버 구성 체크리스트",
    language: "yaml",
    code: `# 실무 Spring Boot / Kubernetes 운영 프로파일 예시
server:
  tomcat:
    threads:
      max: 200          # I/O Bound 웹 요청 기준, CPU Bound 전용 워커는 코어 수 수준으로 분리
      min-spare: 20

spring:
  datasource:
    hikari:
      maximum-pool-size: 16   # DB 코어 수 기반 적정 풀 -> DB 컨텍스트 스위칭 폭주 방지
      connection-timeout: 2000 # 풀 대기 타임아웃으로 스레드 고갈/연쇄 정지 차단
  data:
    redis:
      timeout: 500ms          # 네트워크 계층 지연 전파 방지

# 컨테이너 & OS 레벨 필수 동반 설정:
# 1) JVM Heap: -XX:MaxRAMPercentage=70.0 (Off-Heap 및 cgroup OOMKilled 방어)
# 2) OS Swap: 비활성화 (GC STW 시 디스크 스왑 스레싱 차단)
# 3) DB/Redis 노드: Transparent HugePages = never (CoW 지연 스파이크 차단)`,
    explanation:
      "단순해 보이는 `application.yml` 숫자 몇 개(`threads.max`, `maximum-pool-size`, `MaxRAMPercentage`, `timeout`)의 근거가 전부 Stage 1에서 다룬 컨텍스트 스위칭, 가상 메모리/OOM, 캐시 지연 격차, 데드락 타임아웃 원리에 뿌리를 두고 있습니다.",
  },
  realWorldSystems: {
    title: "장애 회고에서 자주 마주치는 하부 원리 → 상단 증상 역추적표",
    headers: ["운영 장애 증상", "의심해야 할 OS/하드웨어 원인", "우선 확인 커맨드 / 지표"],
    rows: [
      [
        "CPU 100%인데 QPS 급락",
        "과다 스레드 컨텍스트 스위칭, CAS 스핀 폭주, False Sharing",
        "`pidstat -w`, `vmstat 1` (`r`, `cs`), `perf top`",
      ],
      [
        "파드가 에러 로그 없이 반복 재시작",
        "cgroup 메모리 한계 초과 (Off-Heap 합산) → OOMKilled(137)",
        "`kubectl describe pod` (`OOMKilled`), `dmesg -T`",
      ],
      [
        "주기적으로 수백 ms~수 초 프리징",
        "GC STW, Swap 스레싱, THP Compaction, Redis `BGSAVE` CoW",
        "GC 로그, `vmstat` (`si/so`), THP 설정 상태",
      ],
      [
        "간헐적 데이터 꼬임 / 타임아웃 마비",
        "Check-Then-Act Race Condition, 락 순환대기, 풀 데드락",
        "`SHOW ENGINE INNODB STATUS`, 스레드 덤프(`jstack`)",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "신규 서비스 오픈 전 부하 테스트를 하니 요청 처리량이 목표치의 30%밖에 안 나옵니다. 팀원이 'Tomcat 스레드를 200에서 1000으로, HikariCP 풀을 15에서 100으로 늘리자'고 제안했을 때, Stage 1 원리를 근거로 어떻게 반론하고 무엇을 먼저 점검하자고 하시겠습니까?",
      hint: "I/O 대기와 CPU 코어 수, 컨텍스트 스위칭, 그리고 DB 측 락·캐시 경합을 연결해 보세요.",
      answer:
        "먼저 CPU 사용률과 DB 상태를 확인해야 합니다. 만약 서버 CPU가 이미 80~100%이거나 DB 커넥션이 꽉 차서 느린 것이라면, 스레드와 커넥션 풀을 1,000/100으로 늘리는 순간 OS 컨텍스트 스위칭과 L1/L2 캐시 오염, DB 락 경합이 폭증해 처리량은 오히려 30%보다 더 떨어집니다. 먼저 프로파일링으로 병목이 CPU 연산인지, N+1 쿼리/느린 인덱스인지, 외부 I/O 대기인지를 분리한 뒤 풀 크기는 코어 수 기반으로 조절해야 합니다.",
      backendTakeaway:
        "스레드 풀과 커넥션 풀 증설은 병목 원인을 해결하는 게 아니라, 감당 가능한 I/O 대기 동시성만 늘리는 조절 노브입니다.",
    },
    {
      question:
        "지금까지 배운 Stage 1(하드웨어·OS)의 관점에서, 왜 현대 고성능 웹 프레임워크와 프록시(Nginx, Netty, Envoy)는 요청마다 스레드를 1개씩 배정하지 않고 Event-driven(Non-blocking) 모델을 채택했을까요?",
      hint: "1만 개 소켓 연결이 동시에 열려 있을 때 스레드 스택 메모리와 스케줄러 비용을 계산해 보세요.",
      answer:
        "요청 1만 개마다 OS 스레드를 붙이면 스택 메모리만 수 GB~10GB가 소모되고, 소켓 응답을 기다리며 잠들고 깨어나는 과정에서 수만 번의 커널 컨텍스트 스위칭과 L1/L2 캐시 오염이 발생합니다. 대신 코어 수만큼의 소수 스레드만 띄우고 커널에 준비된 소켓 이벤트만 물어 처리(`epoll`)하면 최소한의 메모리와 제로에 가까운 컨텍스트 스위칭으로 수만 동시 연결을 소화할 수 있습니다.",
      backendTakeaway:
        "이 질문에 대한 구체적인 커널 메커니즘(`epoll`/`kqueue`, TCP 상태 머신, Zero-copy)이 바로 다음 장 Stage 2의 핵심 주제입니다.",
    },
  ],
  backToChapterId: "ch5-synthesis-mapping",
};

export const STAGE_1_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  stage1Slide02DeepDive,
  stage1Slide03DeepDive,
  stage1Slide04DeepDive,
  stage1Slide05DeepDive,
  stage1Slide06DeepDive,
  stage1Slide07DeepDive,
  stage1Slide08DeepDive,
  stage1Slide09DeepDive,
  stage1Slide10DeepDive,
  stage1Slide11DeepDive,
  stage1Slide12DeepDive,
];
