import type { CsSlideDeepDive } from "../types";

export const STAGE_0_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  {
    slug: "slide-02-evolution-chain",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 2,
    imagePath: "/images/cs-slides/stage-0/slide-02.jpg",
    title: "단일 서버에서 대규모 분산 시스템까지의 진화 사슬",
    subtitle:
      "왜 50 QPS에서는 단일 서버와 RDBMS가 정답이고, 10만 QPS에서는 캐시·샤딩·메시지 큐가 필수가 되는가? 트래픽 규모에 따른 병목 이동의 인과관계를 추적한다.",
    readingMinutes: 8,
    coreQuestion:
      "대규모 분산 시스템의 수많은 컴포넌트(LB, Redis, Read Replica, Kafka, Sharding)는 왜 처음부터 다 넣으면 독이 되고, 정확히 어떤 병목이 터지는 순간 하나씩 등장해야 하는가?",
    conceptCards: [
      {
        label: "PHASE 01 · SINGLE NODE",
        title: "단일 서버 + 단일 DB",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "애플리케이션과 DB가 한 호스트 또는 한 쌍으로 묶여 로컬 트랜잭션과 단순 배포로 동작하는 출발점입니다.",
        backendImpact:
          "네트워크 홉과 분산 정합성 비용이 0에 수렴해 개발 속도가 가장 빠릅니다. 반대로 단일 장애점(SPOF)과 수직 확장(Scale-up) 상한선에 가장 먼저 부딪힙니다.",
      },
      {
        label: "PHASE 02 · STATELESS WEB",
        title: "무상태 웹 계층 & L7 로드밸런서",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "세션과 로컬 파일 상태를 서버 메모리에서 떼어내고, 앞단에 로드밸런서를 두어 WAS를 수평 확장(Scale-out)합니다.",
        backendImpact:
          "웹 서버를 2대에서 20대로 늘리는 것은 쉬워지지만, 그 모든 요청이 결국 뒤쪽 단일 DB 커넥션 풀로 집중되는 역설이 시작됩니다.",
      },
      {
        label: "PHASE 03 · READ CACHE",
        title: "인메모리 캐시 & Read Replica",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "전체 트래픽의 80~90%를 차지하는 읽기 요청을 Redis와 읽기 전용 복제본으로 우회시켜 Master DB의 디스크 I/O를 보호합니다.",
        backendImpact:
          "응답 속도는 수십 ms에서 1~2ms로 떨어지지만, 캐시 무효화 타이밍과 복제 지연(Replication Lag)이라는 정합성 숙제가 새로 생깁니다.",
      },
      {
        label: "PHASE 04 · ASYNC & SHARD",
        title: "메시지 큐(EDA) & 수평 샤딩",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "쓰기 폭주와 단일 디스크 용량 한계를 넘기 위해 쓰기 작업을 비동기 큐로 평탄화하고, 데이터를 샤드 키 기준으로 여러 DB에 쪼갭니다.",
        backendImpact:
          "수십만 QPS를 받아낼 수 있지만 샤드 간 Join과 단일 ACID 트랜잭션을 잃게 되어 Outbox·Saga 같은 보상 트랜잭션 설계가 필수입니다.",
      },
    ],
    comparisonTable: {
      title: "트래픽 규모(QPS)별 병목 지점과 아키텍처 진화 단계",
      headers: ["규모 단계", "지배적 병목", "핵심 해법", "새로 떠안는 비용"],
      rows: [
        [
          "~100 QPS (초기)",
          "개발/배포 속도, 도메인 모델링",
          "모놀리스 + 단일 RDBMS + 자동 백업",
          "SPOF 및 수직 확장 한계",
        ],
        [
          "1,000 ~ 5,000 QPS",
          "WAS CPU, 단일 노드 장애",
          "Stateless WAS + LB + Session 외부화(Redis)",
          "DB 커넥션 수 폭증(Connection Pool 고갈)",
        ],
        [
          "1만 ~ 5만 QPS",
          "DB 디스크 랜덤 I/O, 읽기 부하",
          "Look-aside Redis + Read Replica + CDN",
          "캐시 불일치(Stale Read), 복제 지연",
        ],
        [
          "10만+ QPS",
          "Master 쓰기 락, 단일 DB 스토리지 한계",
          "Kafka 비동기 버퍼링 + DB 샤딩 + 서킷 브레이커",
          "분산 트랜잭션(Saga), 운영·관측 복잡도",
        ],
      ],
    },
    kernelDeepDive: {
      title: "왜 한 계층을 키우면 반드시 다음 계층이 터지는가: 시스템 물리학 3원칙",
      lead: "아키텍처 진화는 유행이 아니라, 암달의 법칙(Amdahl's Law)과 리틀의 법칙(Little's Law)이 만들어내는 필연적인 병목 이동 현상입니다.",
      points: [
        {
          title: "1. 리틀의 법칙(L = λ × W)과 동시성 폭발",
          detail:
            "시스템 내부의 동시 처리량 `L`은 유입률 `λ`와 평균 체류 시간 `W`의 곱입니다. 앞단 LB와 WAS를 늘려 `λ`를 10배 키웠는데 뒤쪽 DB의 응답 시간 `W`가 100ms로 고정되어 있으면, DB 커넥션 풀에 대기하는 요청 `L`도 10배로 불어나 연쇄 타임아웃을 일으킵니다.",
        },
        {
          title: "2. 암달의 법칙과 직렬화 구간(Serial Fraction)",
          detail:
            "서버를 100대로 늘려도 전체 요청 중 DB의 단일 행 락(Row Lock)이나 분산 락처럼 직렬로 처리되는 구간이 5%만 남아 있으면, 이론상 최대 속도 향상은 20배를 넘지 못합니다. 분산 시스템의 설계란 결국 이 직렬 구간을 큐잉과 파티셔닝으로 잘게 쪼개는 작업입니다.",
        },
        {
          title: "3. 로컬리티 상실과 네트워크 홉의 복리 비용",
          detail:
            "단일 프로세스 내 함수 호출은 수 ns지만, 프로세스를 분리해 네트워크를 타는 순간 직렬화 + 커널 TCP 스택 + L2/L3 스위치를 거치며 0.5~2ms로 수십만 배 느려집니다. 따라서 쪼개기 전에는 반드시 '네트워크 홉을 감수할 만큼의 독립 확장 이득'이 있는지 계산해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Stateful WAS에서 Stateless + Redis 세션 외부화로 전환하는 전형적 패턴",
      language: "yaml",
      code: `# Before: Tomcat 로컬 메모리 세션 (서버 증설 시 Sticky Session 강제 -> 부하 불균형)
# After: Spring Session + Redis 외부화로 어느 WAS 노드로 라우팅되어도 동일 상태 보장
spring:
  session:
    store-type: redis
    timeout: 30m
    redis:
      namespace: "app:session"
      flush-mode: on_save
  datasource:
    hikari:
      maximum-pool-size: 20   # WAS를 10대로 늘리면 DB 커넥션은 200개 -> PgBouncer/ProxySQL 검토 시점
      connection-timeout: 2000`,
      explanation:
        "WAS를 Stateless로 만들어 Scale-out을 열면 곧바로 `WAS 대수 × HikariCP 풀 크기`만큼 DB 커넥션이 곱해집니다. 한 단계의 확장이 다음 단계(커넥션 풀러/Replica)의 도입 근거가 되는 전형적인 사례입니다.",
    },
    realWorldSystems: {
      title: "실제 서비스들의 아키텍처 진화 사례",
      headers: ["서비스/기업", "초기 구조", "전환 계기(병목)", "선택한 진화"],
      rows: [
        [
          "Instagram",
          "Django 모놀리스 + 단일 PostgreSQL",
          "사진 피드 쓰기/ID 충돌 및 스토리지 한계",
          "PostgreSQL 논리적 샤딩 + 64비트 커스텀 ID(Snowflake 유사) 도입",
        ],
        [
          "Shopify",
          "Ruby on Rails 모놀리스 + MySQL",
          "블랙프라이데이 플래시 세일 락 경합",
          "모듈러 모놀리스 유지 + 테넌트 단위 Pod 샤딩(Pods Architecture)",
        ],
        [
          "Discord",
          "MongoDB 단일 클러스터",
          "수조 건 메시지 랜덤 읽기/압축 비대화",
          "Cassandra → ScyllaDB 마이그레이션 + Elixir 기반 게이트웨이 분리",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "트래픽이 5배 늘어 WAS 인스턴스를 2대에서 10대로 오토스케일링했는데, 오히려 전체 API 에러율(504 Gateway Timeout)이 급증했습니다. 가장 먼저 의심할 지점은 어디일까요?",
        hint: "WAS 각 노드가 DB와 맺고 있는 커넥션 수와 DB의 `max_connections`를 곱해보세요.",
        answer:
          "WAS 노드 증가로 DB 커넥션 풀 총합이 급증하면서 DB CPU 컨텍스트 스위칭과 락 경합이 폭주했기 때문입니다. 무상태 웹 계층을 수평 확장할 때는 DB 커넥션 상한, 커넥션 풀러(ProxySQL/PgBouncer), 그리고 캐시 히트율을 반드시 함께 봐야 합니다.",
        backendTakeaway:
          "오토스케일링 설정 시 WAS 최대 대수에 `maximum-pool-size`를 곱한 값이 DB 허용치를 넘지 않도록 상한을 맞춰야 합니다.",
      },
      {
        question:
          "분산 시스템 설계 면접에서 처음부터 'Kafka와 MSA 12개, 샤딩을 넣겠습니다'라고 답하면 감점되는 결정적 이유는 무엇인가요?",
        hint: "요구사항의 QPS와 일관성 제약 없이 도입한 분산 컴포넌트가 만드는 부작용을 떠올려 보세요.",
        answer:
          "명확한 병목 근거 없이 네트워크 홉, 이중 쓰기(Dual-write) 정합성 문제, 분산 추적, 운영 복잡도를 자초하는 과잉 설계(Over-engineering)이기 때문입니다. 단일 RDBMS로 충분한 규모에서는 로컬 ACID 트랜잭션을 유지하는 편이 성능과 안정성 모두 압도적으로 유리합니다.",
        backendTakeaway:
          "모든 기술 선택 앞에는 '현재 병목 수치 → 대안 비교 → 감수할 트레이드오프' 3단 논리가 붙어야 합니다.",
      },
    ],
    backToChapterId: "ch1-why-bottom-up",
  },

  {
    slug: "slide-03-latency-hierarchy-hardware",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 3,
    imagePath: "/images/cs-slides/stage-0/slide-03.jpg",
    title: "Stage 1 요약: 지연 시간 계층과 하드웨어/OS 뼈대",
    subtitle:
      "CPU L1 캐시(0.5ns)와 디스크 랜덤 I/O(10ms) 사이의 수천만 배 격차, 캐시 라인과 False Sharing, 가상 메모리와 OOM Killer가 왜 백엔드 아키텍처를 결정짓는가.",
    readingMinutes: 8,
    coreQuestion:
      "우리가 짜는 자바·고·파이썬 코드는 결국 CPU 캐시와 RAM, 페이지 테이블, SSD 위에서 돈다. 이 하드웨어 지연 시간 계층을 모르면 왜 캐싱·배칭·JVM 튜닝에서 치명적 오판을 내리게 되는가?",
    conceptCards: [
      {
        label: "HARDWARE · CACHE LINE",
        title: "L1/L2/L3 캐시 & 64B 캐시 라인",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "CPU는 RAM에서 1바이트만 읽지 않고 64바이트 단위의 캐시 라인(Cache Line)을 통째로 L1/L2로 퍼 올려 공간적 지역성을 활용합니다.",
        backendImpact:
          "서로 다른 스레드가 같은 64B 캐시 라인에 있는 인접 변수를 각자 수정하면 MESI 프로토콜 무효화가 반복되는 False Sharing이 발생해 멀티코어 성능이 1/10로 추락합니다.",
      },
      {
        label: "MEMORY · VIRTUALIZATION",
        title: "가상 메모리 & Page Fault",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "프로세스마다 가상 주소 공간을 부여하고 MMU와 TLB가 물리 프레임(4KB 페이지)으로 번역해 주며, 물리 RAM에 없으면 Page Fault를 일으킵니다.",
        backendImpact:
          "스왑(Swap)이 켜진 서버에서 Major Page Fault가 발생하면 메모리 읽기 1번이 디스크 I/O(수 ms)로 둔갑해 GC Stop-the-World가 수십 초로 늘어집니다.",
      },
      {
        label: "OS · MEMORY GUARD",
        title: "OOM Killer & cgroup 메모리 제한",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "커널은 물리 메모리나 컨테이너 cgroup 한계가 고갈되면 `oom_score`가 가장 높은 프로세스에 `SIGKILL`을 보내 시스템을 살립니다.",
        backendImpact:
          "JVM `-Xmx`만 믿고 컨테이너 메모리를 꽉 채우면 Metaspace·Direct Buffer·스레드 Stack이 합산되어 파드가 `Exit Code 137`로 예고 없이 죽습니다.",
      },
      {
        label: "STORAGE · I/O GAP",
        title: "메모리 vs NVMe SSD vs 네트워크 왕복",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "RAM 접근(~100ns)과 NVMe 랜덤 읽기(~100μs), HDD/네트워크 왕복(1~10ms+) 사이에는 자릿수 차원의 물리적 벽이 존재합니다.",
        backendImpact:
          "루프 안에서 DB 쿼리 100번(N+1)을 날리면 100ms가 순식간에 사라지지만, 인메모리 해시 조회나 배치 `IN` 쿼리 1번으로 바꾸면 1ms 안에 끝납니다.",
      },
    ],
    comparisonTable: {
      title: "백엔드 엔지니어가 체감해야 할 저장소별 지연 시간 스케일",
      headers: ["계층 / 연산", "실제 소요 시간", "사람 시간 환산(0.5ns=1초)", "백엔드 설계 시사점"],
      rows: [
        ["L1 캐시 참조", "~0.5 ns", "1초", "배열 순차 순회(지역성)가 LinkedList보다 압도적으로 빠름"],
        ["L2 캐시 참조 / Mutex 락", "~7 ~ 25 ns", "14 ~ 50초", "경합 없는 락은 저렴하지만 캐시 라인 핑퐁 시 급증"],
        ["메인 메모리(RAM) 참조", "~100 ns", "3분 20초", "Redis 단일 조회 연산 자체는 수십 μs 내외"],
        ["NVMe SSD 랜덤 읽기", "~50 ~ 150 μs", "1 ~ 3일", "DB 인덱스 탐색은 디스크 페이지 히트율이 좌우"],
        ["동일 AZ 네트워크 왕복", "~0.5 ~ 1 ms", "11 ~ 23일", "마이크로서비스 간 불필요한 동기 호출 제거 필수"],
        ["대륙 간 네트워크 / HDD 탐색", "~10 ~ 150 ms", "8개월 ~ 9년", "CDN 엣지 캐싱, 비동기 복제가 필수인 물리적 이유"],
      ],
    },
    kernelDeepDive: {
      title: "하드웨어/커널이 백엔드 지연(Tail Latency)을 흔드는 3가지 메커니즘",
      lead: "p99 응답 시간이 갑자기 튀는 장애를 파고들면 애플리케이션 로직보다 OS 페이지 캐시, CPU 캐시 일관성, 메모리 할당기 문제가 자주 드러납니다.",
      points: [
        {
          title: "1. MESI 캐시 일관성 프로토콜과 False Sharing",
          detail:
            "멀티코어 CPU에서 코어 0과 코어 1이 논리적으로 완전히 다른 두 변수(`counterA`, `counterB`)를 수정하더라도 두 변수가 같은 64바이트 캐시 라인에 붙어 있으면, 한 코어가 쓸 때마다 다른 코어의 캐시 라인이 `Invalid` 상태가 되어 RAM/L3를 다시 타야 합니다. LMAX Disruptor나 Java `@Contended`가 패딩(Padding)을 넣는 이유입니다.",
        },
        {
          title: "2. OS Page Cache와 Dirty Page Flush 폭주",
          detail:
            "파일 쓰기(`write()`)는 즉시 디스크로 가지 않고 커널의 Page Cache에 Dirty Page로 쌓였다가 비동기로 내려갑니다. 하지만 Dirty 비율이 `vm.dirty_ratio`를 넘으면 커널이 쓰기 스레드를 직접 멈추고 동기 Flush를 강제해 DB나 Kafka 브로커에 수초간 멈춤(Stall)을 유발합니다.",
        },
        {
          title: "3. 컨테이너 환경의 cgroup v2 메모리 회계와 OOMKilled",
          detail:
            "리눅스 컨테이너는 호스트 전체 RAM이 아니라 cgroup 메모리 한도 안에서 Anonymous RSS(힙/스택) + Page Cache + 커널 슬랩을 함께 계산합니다. JVM이 GC 여유분을 과하게 잡거나 Off-heap DirectByteBuffer를 해제하지 않으면 커널이 즉시 `SIGKILL(137)`을 날려 Graceful Shutdown 훅조차 실행되지 않습니다.",
        },
      ],
    },
    codeExample: {
      title: "False Sharing 방지를 위한 캐시 라인 패딩(Java) 및 컨테이너 JVM 메모리 산정",
      language: "java",
      code: `// 1) False Sharing 방지: 서로 다른 스레드가 자주 갱신하는 카운터는 64B 캐시 라인을 분리
public final class PaddedCounter {
    public volatile long value = 0L;
    // 64B 캐시 라인 내 인접 변수와 겹치지 않도록 56바이트 패딩(또는 @jdk.internal.vm.annotation.Contended)
    private long p1, p2, p3, p4, p5, p6, p7;
}

// 2) 컨테이너 RAM 4GiB 환경의 안전한 JVM 플래그 예시
//    Heap(-Xmx2400m) + Metaspace(256m) + Thread Stack(200 * 512k = 100m) + Direct(256m) + CodeCache < 4096m
//    java -Xms2400m -Xmx2400m -XX:MaxMetaspaceSize=256m -Xss512k -XX:MaxDirectMemorySize=256m -jar app.jar`,
      explanation:
        "애플리케이션 성능 최적화는 코드 한 줄의 시간 복잡도뿐 아니라 CPU 캐시 라인 배치와 OS 메모리 예산(Heap + Off-heap + Stack)을 함께 맞출 때 완성됩니다.",
    },
    realWorldSystems: {
      title: "하드웨어 지연 계층을 극한까지 활용한 실무 시스템",
      headers: ["시스템", "적용한 하드웨어 원리", "실제 성능 효과"],
      rows: [
        [
          "LMAX Disruptor",
          "링 버퍼 배열(공간 지역성) + 시퀀스 변수 캐시 라인 패딩(False Sharing 제거)",
          "단일 JVM 스레드 간 초당 수천만 건 이벤트 처리(Lock-free)",
        ],
        [
          "Apache Kafka",
          "OS Page Cache 활용 + `sendfile()` Zero-copy로 유저 공간 복사 생략",
          "브로커가 JVM 힙을 거의 쓰지 않고도 디스크→NIC 직송으로 기가바이트급 처리량 달성",
        ],
        [
          "Redis",
          "디스크 탐색을 배제한 순수 RAM 연산 + 싱글 스레드 루프로 캐시 라인/락 경합 제거",
          "대부분 명령을 sub-millisecond(100μs~1ms)로 균일하게 응답",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "4GB 메모리 제한이 걸린 Kubernetes 파드에서 JVM `-Xmx3500m`으로 설정했더니 힙 사용량이 60%밖에 안 됐는데 `OOMKilled (Exit 137)`가 발생했습니다. 왜일까요?",
        hint: "JVM 프로세스가 사용하는 메모리는 Heap 외에도 무엇이 있는지 cgroup 관점에서 세어 보세요.",
        answer:
          "컨테이너의 메모리 한도는 Heap뿐만 아니라 Metaspace, 스레드 Stack(`스레드 수 × -Xss`), Netty/NIO의 Direct Buffer, JNI 네이티브 메모리, Code Cache를 모두 합산합니다. `-Xmx`를 전체 RAM의 87%까지 잡으면 나머지 영역이 500MB를 넘는 순간 커널 OOM Killer가 파드를 즉시 사살합니다.",
        backendTakeaway:
          "컨테이너 환경에서는 보통 전체 메모리의 **60~70% 수준**으로 `-Xmx` 상한을 두고, Netty Direct Memory와 스레드 수 상한을 명시해야 안전합니다.",
      },
      {
        question:
          "동일한 1,000만 개 정수를 합산할 때 `ArrayList<Integer>` 또는 `int[]`가 `LinkedList<Integer>`보다 수십 배 빠른 이유를 CPU 캐시 관점에서 설명해 보세요.",
        hint: "포인터를 따라 힙 곳곳을 점프할 때 CPU 프리페처(Prefetcher)와 캐시 라인이 어떻게 동작할까요?",
        answer:
          "`int[]`는 메모리에 연속 배치되어 1번의 64B 캐시 라인 로드에 정수 16개가 한꺼번에 L1 캐시에 들어오고 하드웨어 프리페처도 다음 라인을 미리 가져옵니다. 반면 `LinkedList`는 노드가 힙 전역에 흩어져 매 노드 이동마다 L1/L2 Cache Miss(RAM 100ns 대기)가 연속 발생합니다.",
        backendTakeaway:
          "빅오 표기법상 둘 다 $O(N)$이라도 실제 서버 성능에서는 **메모리 연속성(Cache Locality)**이 수십 배 차이를 만듭니다.",
      },
    ],
    backToChapterId: "ch2-stage1-stage2",
  },

  {
    slug: "slide-04-context-switching-concurrency",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 4,
    imagePath: "/images/cs-slides/stage-0/slide-04.jpg",
    title: "Stage 1 핵심: 컨텍스트 스위칭과 동시성 제어",
    subtitle:
      "코어는 8개인데 스레드를 2,000개 띄우면 왜 처리량이 거꾸로 떨어지는가? 캐시 오염 비용과 Mutex·Semaphore·CAS·데드락 4조건을 정리한다.",
    readingMinutes: 8,
    coreQuestion:
      "멀티코어 CPU의 성능을 뽑아내려고 스레드를 늘렸는데 오히려 응답이 느려지고 데드락이 걸리는 이유는 무엇이며, 어떤 동기화 도구(Mutex, Semaphore, CAS)를 언제 골라야 하는가?",
    conceptCards: [
      {
        label: "SCHEDULING · COST",
        title: "컨텍스트 스위칭 & 캐시 워밍업 손실",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "OS 스케줄러가 타임 슬라이스 만료나 I/O 블로킹으로 실행 스레드를 바꿀 때 레지스터·스택 포인터를 TCB에 저장하고 복원합니다.",
        backendImpact:
          "직접 전환 비용(수 μs)보다 새 스레드가 L1/L2 캐시를 다시 채워야 하는 **간접 비용(캐시 오염)**이 훨씬 커서, CPU 바운드 스레드를 코어 수보다 과도하게 늘리면 처리량이 급락합니다.",
      },
      {
        label: "LOCKING · MUTEX",
        title: "Mutex (상호 배제 락)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "임계 구역에 오직 1개 스레드만 진입을 허용하며, 락 획득에 실패한 스레드는 커널 대기 큐에서 잠들었다가(Blocked) 해제 시 깨어납니다.",
        backendImpact:
          "임계 구역이 길거나 I/O를 포함할 때 CPU를 태우지 않고 양보할 수 있어 유리하지만, 경합이 심하면 슬립/웨이크업 컨텍스트 스위칭 비용이 커집니다.",
      },
      {
        label: "LOCK-FREE · CAS",
        title: "Compare-And-Swap (낙관적 원자 연산)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "CPU의 `LOCK CMPXCHG` 같은 하드웨어 명령어로 커널 개입 없이 '현재 값이 기대값과 같을 때만 새 값으로 교체'를 원자적으로 수행합니다.",
        backendImpact:
          "단순 카운터(`AtomicLong`)나 짧은 상태 전이에서는 락보다 훨씬 빠르지만, 경합이 극심하면 실패 스레드가 무한 루프로 CPU를 100% 태우는 단점이 있습니다.",
      },
      {
        label: "PERMIT · SEMAPHORE",
        title: "Semaphore & 동시 실행 상한 제어",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "허용 개수(N)만큼의 스레드만 특정 자원(외부 API, 커넥션, GPU 등)에 동시 접근하도록 허가증(Permit)을 발급/반납합니다.",
        backendImpact:
          "분산 환경에서 Bulkhead 패턴의 핵심 부품으로, 느린 외부 API 호출 스레드 수를 20개로 묶어 전체 스레드 풀 고갈을 막습니다.",
      },
    ],
    comparisonTable: {
      title: "동시성 제어 메커니즘별 동작 방식과 적재적소",
      headers: ["메커니즘", "대기 방식", "커널 전환", "적합한 백엔드 시나리오"],
      rows: [
        [
          "Mutex / synchronized",
          "스레드 Sleep & Wakeup",
          "경합 시 발생",
          "임계 구역이 수백 ns 이상이거나 조건 변수(`await/signal`) 대기가 필요할 때",
        ],
        [
          "Spinlock / CAS",
          "유저 공간 루프 재시도",
          "없음 (User-space)",
          "카운터 증가, 상태 플래그 전환 등 수 ns 내로 끝나는 극도로 짧은 연산",
        ],
        [
          "Semaphore (N)",
          "Permit 소진 시 Sleep",
          "소진/해제 시 발생",
          "동시 외부 API 호출 수 제한, DB/파일 핸들 동시 접근 제한(Bulkhead)",
        ],
        [
          "ReadWriteLock",
          "다중 읽기 허용 / 쓰기 독점",
          "쓰기 경합 시 발생",
          "읽기 95% + 가끔 설정 갱신되는 로컬 인메모리 룰/메타데이터 캐시",
        ],
      ],
    },
    kernelDeepDive: {
      title: "락 경합과 데드락이 서버를 멈추는 3가지 내부 메커니즘",
      lead: "동시성 장애는 재현이 어렵지만, 그 원인은 OS 스케줄러와 락 획득 순서라는 아주 명확한 규칙으로 환원됩니다.",
      points: [
        {
          title: "1. Futex(Fast Userspace Mutex)와 하이브리드 락",
          detail:
            "리눅스의 현대적 Mutex(`pthread_mutex`, JVM 모니터 락)는 경합이 없을 때는 커널 시스템 콜을 타지 않고 유저 공간의 원자적 CAS 한 번으로 락을 잡습니다. 경합이 실제로 벌어질 때만 `futex()` 시스템 콜로 커널 대기 큐에 들어갑니다. 즉 '락이 비싼 이유'는 락 자체보다 **실제 경합(Contention)**에 있습니다.",
        },
        {
          title: "2. 락 호송(Lock Convoy)과 우선순위 역전",
          detail:
            "락을 쥔 스레드가 OS 타임 슬라이스가 끝나거나 GC/Page Fault로 멈추면, 그 락을 기다리는 수십 개 워커 스레드가 줄줄이 대기열에 갇혀 CPU가 노는 현상이 발생합니다. 특히 DB 트랜잭션 안에서 외부 HTTP API를 호출하면 네트워크 지연 동안 DB Row Lock을 쥔 채 서 있어서 치명적입니다.",
        },
        {
          title: "3. 코프만(Coffman) 데드락 4조건과 실무 타파법",
          detail:
            "상호 배제(Mutual Exclusion), 점유 대기(Hold & Wait), 비선점(No Preemption), 순환 대기(Circular Wait) 4가지가 동시에 성립해야 데드락이 터집니다. 실무에서 가장 확실한 해법은 **순환 대기 제거(Lock Ordering)**입니다. 예를 들어 계좌 A→B 이체와 B→A 이체가 동시에 와도 항상 `min(id)` 계좌 락을 먼저 잡도록 정렬하면 데드락은 구조적으로 불가능해집니다.",
        },
      ],
    },
    codeExample: {
      title: "계좌 이체 데드락을 원천 차단하는 Lock Ordering + 타임아웃 방어(Java)",
      language: "java",
      code: `public void transfer(Account from, Account to, long amount) {
    // ID 오름차순으로 락 획득 순서를 전역 통일 -> 순환 대기(Circular Wait) 조건 제거
    Account first  = from.id() < to.id() ? from : to;
    Account second = from.id() < to.id() ? to   : from;

    if (!first.lock().tryLock(500, TimeUnit.MILLISECONDS)) {
        throw new LockTimeoutException("1차 계좌 락 획득 지연");
    }
    try {
        if (!second.lock().tryLock(500, TimeUnit.MILLISECONDS)) {
            throw new LockTimeoutException("2차 계좌 락 획득 지연");
        }
        try {
            from.withdraw(amount);
            to.deposit(amount);
        } finally {
            second.lock().unlock();
        }
    } finally {
        first.lock().unlock();
    }
}`,
      explanation:
        "락 순서 정렬(Lock Ordering)로 순환 대기를 끊고, `tryLock` 타임아웃으로 비선점 무한 대기를 막는 이중 안전장치입니다. 같은 원리가 RDBMS에서 다중 행 `UPDATE` 순서를 PK 오름차순으로 정렬할 때도 그대로 쓰입니다.",
    },
    realWorldSystems: {
      title: "실무 플랫폼이 동시성과 컨텍스트 스위칭을 다루는 방식",
      headers: ["플랫폼 / 프레임워크", "스레드 풀 / 락 전략", "설계 의도"],
      rows: [
        [
          "Java ForkJoinPool / Go Runtime",
          "코어 수만큼 OS 스레드 유지 + Work-stealing 큐",
          "컨텍스트 스위칭 최소화 & CPU 캐시 친화성 유지",
        ],
        [
          "Java `ConcurrentHashMap`",
          "버킷 단위 CAS + 노드 단위 세분화 락(Lock Striping)",
          "테이블 전체 락을 없애 멀티스레드 동시 쓰기 처리량 극대화",
        ],
        [
          "Spring Resilience4j Bulkhead",
          "Semaphore 기반 동시 실행 수 제한",
          "특정 외부 연동 장애 시 톰캣 전체 스레드 풀 고갈 방지",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "8코어 서버에서 CPU 집약적인 이미지 리사이징 워커 스레드를 8개에서 500개로 늘렸더니 전체 처리량(RPS)이 오히려 40% 감소했습니다. 왜 이런 일이 벌어질까요?",
        hint: "CPU 코어는 동시에 8개 일만 할 수 있는데, 500개 스레드가 번갈아 돌면 무엇이 낭비될까요?",
        answer:
          "CPU 바운드 작업은 I/O 대기가 없어 스레드를 코어 수보다 늘려도 병렬성이 커지지 않습니다. 오히려 500개 스레드가 짧은 타임 슬라이스마다 컨텍스트 스위칭을 일으키며 L1/L2 캐시 오염과 스케줄러 오버헤드만 키우기 때문에 처리량이 급락합니다.",
        backendTakeaway:
          "CPU 바운드 스레드 풀 크기는 **`코어 수` 또는 `코어 수 + 1`**, I/O 바운드 작업만 대기 비율에 맞춰 키우거나 논블로킹/가상 스레드를 씁니다.",
      },
      {
        question:
          "트랜잭션 안에서 `SELECT ... FOR UPDATE`로 재고 행 락을 잡은 상태에서 외부 PG사 결제 API(평균 800ms, 타임아웃 5초)를 호출하면 왜 DB 전체가 마비될까요?",
        hint: "락을 쥔 채 네트워크를 기다리는 동안 다른 수백 개의 주문 요청은 어디에 갇힐까요?",
        answer:
          "외부 PG 응답이 지연되는 최대 5초 동안 DB 행 락과 DB 커넥션을 동시에 점유하고 있어, 다른 주문 요청들이 모두 락 대기와 커넥션 풀 대기에 걸리는 Lock Convoy가 발생합니다. 외부 API 호출은 반드시 DB 트랜잭션 밖으로 빼고 상태 머신(`PENDING → PAID`)으로 전이해야 합니다.",
        backendTakeaway:
          "DB 트랜잭션 내부에는 **절대 외부 네트워크 I/O(HTTP, SMTP, gRPC)를 넣지 않는 것**이 백엔드 기본 철칙입니다.",
      },
    ],
    backToChapterId: "ch2-stage1-stage2",
  },

  {
    slug: "slide-05-network-protocol-evolution",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 5,
    imagePath: "/images/cs-slides/stage-0/slide-05.jpg",
    title: "Stage 2 요약: TCP, TLS, HTTP 진화와 로드밸런싱",
    subtitle:
      "TCP 3-Way Handshake와 TLS 핸드셰이크의 RTT 비용, HTTP/1.1 HOL Blocking에서 HTTP/2·HTTP/3(QUIC), 그리고 L4 vs L7 로드밸런서 선택 기준까지.",
    readingMinutes: 8,
    coreQuestion:
      "백엔드 로직은 5ms 만에 끝났는데 클라이언트는 왜 350ms를 기다릴까? 네트워크 계층의 RTT(왕복 지연)와 프로토콜 병목(HOL Blocking)을 어떻게 줄여야 하는가?",
    conceptCards: [
      {
        label: "TRANSPORT · TCP",
        title: "TCP 3-Way Handshake & Slow Start",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "신뢰성 있는 연결을 위해 SYN → SYN-ACK → ACK로 1 RTT를 쓰고, 초기 혼잡 윈도우(`cwnd`)를 작게 시작해 점진적으로 대역폭을 늘립니다.",
        backendImpact:
          "매 요청마다 TCP 연결을 새로 맺고 끊으면 Keep-Alive/Connection Pool을 쓸 때보다 RTT 지연과 `TIME_WAIT` 포트 고갈이 즉시 발생합니다.",
      },
      {
        label: "SECURITY · TLS 1.3",
        title: "TLS 암호화 핸드셰이크(2-RTT → 1-RTT)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "TLS 1.2는 키 교환에 2 RTT가 필요했지만 TLS 1.3은 ClientHello에 키 셰어를 함께 실어 1 RTT(세션 재개 시 0-RTT)로 줄였습니다.",
        backendImpact:
          "모바일/글로벌 유저 환경(RTT 100ms)에서는 TLS 1.3 + Keep-Alive만 적용해도 첫 페이지 체감 속도가 200ms 이상 단축됩니다.",
      },
      {
        label: "APPLICATION · HTTP/2 & 3",
        title: "HOL Blocking과 QUIC(UDP 기반)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "HTTP/2는 1개 TCP 커넥션 위에서 멀티플렉싱을 제공해 애플리케이션 레벨 HOL을 없앴지만 TCP 패킷 손실 HOL은 남았고, HTTP/3(QUIC)가 이를 UDP 기반 독립 스트림으로 해결했습니다.",
        backendImpact:
          "패킷 유실이 잦은 모바일 무선망에서는 HTTP/3가 유리하고, 데이터센터 내부 서비스 간 통신은 HTTP/2(gRPC) 커넥션 멀티플렉싱이 효율적입니다.",
      },
      {
        label: "EDGE · LOAD BALANCER",
        title: "L4(DSR) vs L7(Reverse Proxy) 로드밸런서",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "L4는 IP/Port만 보고 패킷을 빠르게 포워딩하고, L7은 TLS 종료와 HTTP 헤더·경로를 해석해 지능적 라우팅·캐싱·Rate Limit을 수행합니다.",
        backendImpact:
          "단순 대용량 TCP/스트리밍 처리량에는 L4(NLB/LVS)가 강하고, URL 기반 라우팅·JWT 검증·Canary 배포에는 L7(ALB/Envoy/Nginx)이 필요합니다.",
      },
    ],
    comparisonTable: {
      title: "HTTP/1.1 vs HTTP/2 vs HTTP/3(QUIC) 핵심 구조 비교",
      headers: ["비교 기준", "HTTP/1.1", "HTTP/2", "HTTP/3 (QUIC)"],
      rows: [
        ["전송 계층", "TCP", "TCP", "UDP (커스텀 신뢰성/혼잡 제어)"],
        ["멀티플렉싱", "미지원 (파이프라이닝 사실상 불가)", "단일 TCP 위 다중 스트림", "스트림별 완전 독립 전송"],
        ["HOL Blocking", "애플리케이션 + TCP 레벨 모두 발생", "TCP 패킷 손실 시 전체 스트림 멈춤", "손실된 스트림만 대기 (제거)"],
        ["헤더 압축", "평문 중복 전송", "HPACK", "QPACK (독립 스트림 대응)"],
        ["연결 수립(TLS 포함)", "TCP(1) + TLS(1~2) = 2~3 RTT", "TCP(1) + TLS(1~2) = 2~3 RTT", "QUIC+TLS 통합 1 RTT (0-RTT 재개)"],
      ],
    },
    kernelDeepDive: {
      title: "TCP/소켓 계층에서 자주 터지는 실무 장애 3가지",
      lead: "프로토콜 이론을 넘어 실제 운영 환경에서는 TIME_WAIT 고갈, Keep-Alive 미스매치, Nagle+Delayed ACK 결합 지연이 단골 장애 원인입니다.",
      points: [
        {
          title: "1. `TIME_WAIT` 소켓 누적과 Ephemeral Port 고갈",
          detail:
            "TCP 연결을 먼저 끊는 쪽(Active Close)은 지연 도착 패킷을 처리하기 위해 `2MSL`(리눅스 기본 60초) 동안 `TIME_WAIT` 상태로 포트를 점유합니다. 마이크로서비스가 HTTP Keep-Alive 없이 초당 1,000번 외부 API를 호출하면 로컬 임시 포트(약 28,000개)가 30초 만에 바닥나 `Cannot assign requested address` 에러가 터집니다.",
        },
        {
          title: "2. L7 프록시와 백엔드 간 Keep-Alive 타임아웃 레이스(502 Bad Gateway)",
          detail:
            "ALB(Keep-Alive 60초)가 재사용하려는 유휴 커넥션을 뒤쪽 Nginx/Tomcat(기본 60초 또는 20초)이 먼저 `FIN`으로 닫아버리면, 요청 패킷과 `FIN`이 엇갈리며 프록시가 `502 Bad Gateway`를 뱉습니다. 반드시 **백엔드(Upstream)의 `keepalive_timeout`을 앞단 LB보다 길게** 잡아야 합니다.",
        },
        {
          title: "3. Nagle 알고리즘과 Delayed ACK의 40ms 함정",
          detail:
            "작은 패킷을 모아서 보내려는 Nagle과 응답을 살짝 늦춰 묶어 보내려는 리눅스 Delayed ACK(40ms)가 만나면, 작은 RPC 요청마다 40ms씩 멈칫거리는 기이한 지연이 생깁니다. 지연 민감형 백엔드 서버와 Redis/DB 클라이언트는 소켓에 `TCP_NODELAY` 옵션을 켜는 것이 표준입니다.",
        },
      ],
    },
    codeExample: {
      title: "502 레이스 방지 및 Upstream Keep-Alive 튜닝(Nginx)",
      language: "nginx",
      code: `upstream backend_api {
    server 10.0.1.11:8080;
    server 10.0.1.12:8080;
    # 요청마다 3-way handshake를 반복하지 않도록 유휴 커넥션 풀 유지
    keepalive 64;
    keepalive_timeout 65s;   # 앞단 LB(예: 60s)보다 반드시 길게 설정해 502 레이스 차단
}

server {
    listen 443 ssl http2;
    # TLS 1.3 우선 + 세션 캐시로 핸드셰이크 RTT 절감
    ssl_protocols TLSv1.2 TLSv1.3;
    tcp_nodelay on;          # 작은 응답 패킷 즉시 전송

    location /api/ {
        proxy_pass http://backend_api;
        proxy_http_version 1.1;
        proxy_set_header Connection ""; # HTTP/1.1 Keep-Alive 유지를 위해 필수
    }
}`,
      explanation:
        "Nginx에서 `upstream keepalive`를 설정해 두고 `proxy_http_version 1.1`과 `Connection ''` 헤더를 빠뜨리면 매번 `Connection: close`로 나가 커넥션 풀링이 전혀 동작하지 않습니다.",
    },
    realWorldSystems: {
      title: "프로토콜과 로드밸런서 조합의 실무 표준",
      headers: ["구간", "권장 프로토콜 / LB", "이유"],
      rows: [
        [
          "클라이언트 ↔ CDN/Edge",
          "HTTP/3 (QUIC) + HTTP/2 폴백",
          "모바일 무선 환경의 패킷 유실 HOL Blocking 제거 및 1-RTT 연결",
        ],
        [
          "Edge ↔ 내부 Gateway",
          "L4 NLB → L7 Envoy/ALB (TLS Termination)",
          "L4로 대용량 분산 후 L7에서 인증·라우팅·관측 일원화",
        ],
        [
          "내부 마이크로서비스 간",
          "gRPC over HTTP/2 (Keep-Alive Pool)",
          "단일 장기 TCP 커넥션 위 스트림 멀티플렉싱 + Protobuf 바이너리 직렬화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "AWS ALB 뒤에 Spring Boot(Tomcat) 서버를 붙였는데, 간헐적으로 초당 몇 건씩 이유 없는 `502 Bad Gateway`가 찍힙니다. 애플리케이션 에러 로그는 전혀 없습니다. 어디를 점검해야 할까요?",
        hint: "ALB와 Tomcat 중 어느 쪽이 유휴 Keep-Alive 커넥션을 먼저 끊었는지 비교해 보세요.",
        answer:
          "앞단 ALB(Idle Timeout 60초)가 유휴 커넥션으로 요청을 보내려는 찰나에 뒤쪽 Tomcat(기본 `keepAliveTimeout` 60초 또는 더 짧은 값)이 커넥션을 먼저 닫아 RST/EOF가 발생한 케이스입니다. Tomcat의 `server.tomcat.keep-alive-timeout`을 ALB보다 여유 있게(예: 65~75초) 길게 설정하면 사라집니다.",
        backendTakeaway:
          "Keep-Alive 타임아웃 체인은 항상 **클라이언트 → LB → 프록시 → WAS 순으로 뒤로 갈수록 길게** 잡아야 합니다.",
      },
      {
        question:
          "HTTP/2가 이미 하나의 TCP 커넥션으로 여러 요청을 동시에 주고받는데(Multiplexing), 굳이 UDP 기반의 HTTP/3(QUIC)가 새로 나온 이유는 무엇일까요?",
        hint: "TCP는 여러 HTTP/2 스트림을 알지 못하고 모든 데이터를 하나의 바이트 스트림으로 순서 보장한다는 점을 떠올려 보세요.",
        answer:
          "HTTP/2는 애플리케이션 레벨의 HOL Blocking은 없앴지만, 바닥에 깔린 TCP는 스트림을 구분하지 못해 패킷 1개만 유실되어도 재전송이 올 때까지 해당 커넥션의 모든 HTTP/2 스트림이 함께 멈추는 **TCP-level HOL Blocking**이 남기 때문입니다. QUIC는 UDP 위에서 스트림별 독립 재전송을 구현해 이를 해결합니다.",
        backendTakeaway:
          "패킷 유실률이 1~2%만 되어도 HTTP/3가 HTTP/2보다 p95/p99 페이지 로딩 속도가 뚜렷하게 빠릅니다.",
      },
    ],
    backToChapterId: "ch2-stage1-stage2",
  },

  {
    slug: "slide-06-c10k-nonblocking-io",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 6,
    imagePath: "/images/cs-slides/stage-0/slide-06.jpg",
    title: "Stage 2 핵심: C10K 문제와 Non-blocking epoll/kqueue",
    subtitle:
      "요청당 스레드 1개 모델이 동시 접속 1만 개에서 무너지는 메모리·스케줄링 한계와, 커널 이벤트 멀티플렉싱(`epoll`) 기반 Reactor 패턴의 동작 원리.",
    readingMinutes: 9,
    coreQuestion:
      "Nginx나 Netty, Node.js는 왜 스레드 몇 개만 가지고도 수십만 동시 접속을 거뜬히 버티는가? 반대로 Non-blocking 서버에 블로킹 코드 1줄을 넣으면 왜 서버 전체가 얼어붙는가?",
    conceptCards: [
      {
        label: "BOTTLENECK · C10K",
        title: "Thread-per-Connection의 메모리·스위칭 한계",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "연결 1개마다 OS 스레드 1개를 할당하면 스레드 스택(기본 1MB)만으로 1만 연결에 10GB가 날아가고, 대부분이 I/O 대기로 놀면서 스케줄러만 바빠집니다.",
        backendImpact:
          "특히 모바일 푸시, 웹소켓, SSE처럼 커넥션을 오래 열어두는 서버에서는 전통적 Blocking 스레드 풀 모델이 금방 한계에 부딪힙니다.",
      },
      {
        label: "KERNEL · MULTIPLEXING",
        title: "I/O Multiplexing (`epoll` / `kqueue`)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`select()`처럼 매번 수만 개 FD를 전부 순회(O(N))하지 않고, 커널 내부 레드-블랙 트리와 준비 리스트(Ready List)로 실제 데이터가 온 소켓만 O(1)로 돌려줍니다.",
        backendImpact:
          "커넥션이 10만 개 열려 있어도 실제로 패킷이 도착한 50개 소켓만 이벤트 루프가 처리하므로 연결 수 증가에 따른 CPU 낭비가 거의 없습니다.",
      },
      {
        label: "PATTERN · REACTOR",
        title: "Event Loop & Reactor 패턴",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "소수의 이벤트 루프 스레드(보통 코어 수)가 `epoll_wait()`로 준비된 이벤트를 받아 논블로킹 핸들러로 즉시 디스패치합니다.",
        backendImpact:
          "I/O 대기 중에도 스레드가 멈추지 않고 다른 수만 명의 요청을 번갈아 처리할 수 있어 메모리 효율과 처리량이 극대화됩니다.",
      },
      {
        label: "COROUTINE · M:N",
        title: "Virtual Thread / Goroutine (M:N 모델)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "개발자는 읽기 쉬운 동기식 코드로 짜되, 런타임이 내부적으로 Non-blocking `epoll`과 유저 레벨 경량 스택(수 KB)을 매핑해 OS 스레드를 해방시킵니다.",
        backendImpact:
          "Java 21 Virtual Thread나 Go Goroutine 덕분에 리액티브 콜백 지옥 없이도 C10K~C100K 동시성을 확보할 수 있습니다.",
      },
    ],
    comparisonTable: {
      title: "서버 I/O 동시성 모델 4세대 비교",
      headers: ["모델", "대표 기술", "동시 10만 연결 메모리", "주의해야 할 함정"],
      rows: [
        [
          "Blocking (1 Thread/Conn)",
          "전통적 Tomcat BIO",
          "~100 GB (스택 1MB 가정)",
          "Slowloris 공격이나 장시간 SSE 연결 시 스레드 풀 즉시 고갈",
        ],
        [
          "select / poll",
          "레거시 Unix 서버",
          "낮음 (단, FD 1024 제한 등)",
          "유저↔커널 FD 배열 매번 복사 + O(N) 전체 스캔 병목",
        ],
        [
          "epoll / kqueue (Reactor)",
          "Nginx, Netty, Node.js, Redis",
          "수백 MB (소켓 버퍼 위주)",
          "이벤트 루프 스레드 안에서 Blocking I/O·무거운 CPU 연산 금지",
        ],
        [
          "M:N 경량 스레드",
          "Go Goroutine, Java 21 Virtual Thread",
          "~200~500 MB (수 KB 스택)",
          "Java `synchronized` 내부 I/O 시 Carrier Thread Pinning 주의(JDK 24 이전)",
        ],
      ],
    },
    kernelDeepDive: {
      title: "커널이 논블로킹 이벤트를 전달하는 3단계 메커니즘",
      lead: "`epoll`이 왜 `select`보다 수십 배 빠른지, 그리고 이벤트 루프를 막는 코드가 왜 치명적인지는 커널 내부 자료구조를 보면 명확합니다.",
      points: [
        {
          title: "1. `epoll_create` · `epoll_ctl` · `epoll_wait`의 역할 분담",
          detail:
            "`select`는 호출할 때마다 감시할 FD 목록 전체를 유저 공간에서 커널로 복사해야 했습니다. 반면 `epoll`은 `epoll_ctl()`로 관심 있는 소켓을 커널 내 레드-블랙 트리에 딱 한 번 등록해 두고, NIC 인터럽트로 데이터가 들어온 소켓만 커널이 `rdllist`(양방향 연결 리스트)에 밀어 넣습니다. `epoll_wait()`는 이 준비 리스트만 꺼내오므로 수만 연결 중 소수만 활성일 때 압도적으로 빠릅니다.",
        },
        {
          title: "2. Edge-Triggered(ET) vs Level-Triggered(LT)",
          detail:
            "Level-Triggered는 소켓 버퍼에 읽을 데이터가 남아 있으면 계속 알림을 주지만, Edge-Triggered(Nginx 기본값)는 상태가 변하는 순간 딱 한 번만 알립니다. 따라서 ET 모드에서는 `EAGAIN`이 반환될 때까지 `read()` 루프를 끝까지 비워주지 않으면 남은 데이터를 영원히 못 읽는 버그가 납니다.",
        },
        {
          title: "3. Event Loop Blocking 재앙과 Offloading",
          detail:
            "코어 4개 서버에서 Netty 이벤트 루프 스레드는 보통 4~8개뿐입니다. 이 루프 안에서 블로킹 JDBC 쿼리(50ms)나 무거운 BCrypt 해싱(100ms)을 직접 돌리면 그 스레드에 물린 다른 수천 개 소켓의 핑·응답까지 통째로 멈춥니다. 반드시 별도 워커 풀로 오프로딩하거나 논블로킹 드라이버(R2DBC)를 써야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Netty EventLoop 분리 vs Java 21 Virtual Thread 동시 I/O 처리",
      language: "java",
      code: `// Java 21+ Virtual Thread: 동기식 코드를 그대로 쓰면서 내부적으로는 epoll 기반 논블로킹 스케줄링
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    IntStream.range(0, 10_000).forEach(i ->
        executor.submit(() -> {
            // I/O 대기 중에는 Carrier OS 스레드에서 언마운트(Unmount)되어 다른 가상 스레드 실행
            String res = restClient.get().uri("https://internal-api/items/" + i).retrieve().body(String.class);
            return res;
        })
    );
}
// 주의: Virtual Thread라도 Thread-pool 대신 Semaphore로 하류 DB/API 동시 호출 상한을 제한해야 함`,
      explanation:
        "1만 개 동시 I/O 요청을 띄워도 실제 OS 스레드는 코어 수만큼만 쓰입니다. 단, 입구 동시성이 무한대로 열리면 하류 DB가 터질 수 있으므로 `Semaphore` 등으로 하류 보호막을 치는 것이 실무 핵심입니다.",
    },
    realWorldSystems: {
      title: "Non-blocking I/O 모델을 채택한 대표 인프라",
      headers: ["기술", "내부 이벤트 모델", "강점과 주의점"],
      rows: [
        [
          "Nginx",
          "멀티 프로세스 + 프로세스당 1 `epoll`(ET) 루프",
          "정적 파일 서빙과 리버스 프록시에서 최소 메모리로 수만 동시 접속 유지",
        ],
        [
          "Netty / Spring WebFlux",
          "Boss(Accept) + Worker EventLoop 스레드 그룹",
          "스트리밍·게이트웨이·고동시성 API에 최적. 단 Blocking JDBC 혼용 시 역효과",
        ],
        [
          "Redis",
          "단일 메인 이벤트 루프 (`aeEventLoop` + `epoll`)",
          "모든 명령이 순차 실행되어 락이 불필요하지만 `KEYS *` 같은 O(N) 명령 1번에 전체 멈춤",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Spring WebFlux(Netty)로 API 게이트웨이를 구축했는데, 인증 필터 안에서 레거시 Oracle DB를 `JdbcTemplate`으로 조회했더니 동시 접속 500명 만에 전체 API가 먹통이 됐습니다. 왜일까요?",
        hint: "Netty EventLoop 스레드 개수가 몇 개이며, `JdbcTemplate`이 호출되는 동안 그 스레드가 무엇을 하는지 떠올려 보세요.",
        answer:
          "Netty EventLoop 스레드는 보통 CPU 코어 수(예: 4~8개)만 존재합니다. 블로킹 `JdbcTemplate`을 이벤트 루프 스레드에서 직접 호출하면 DB 응답을 기다리는 동안 이벤트 루프 전체가 멈춰 다른 수백 명의 네트워크 이벤트 처리가 마비됩니다.",
        backendTakeaway:
          "Non-blocking 서버에서는 **End-to-End로 논블로킹(R2DBC/WebClient)을 맞추거나**, 불가피한 블로킹 호출은 전용 Bounded Worker Thread Pool로 격리해야 합니다.",
      },
      {
        question:
          "Java 21 Virtual Thread를 도입해 스레드 풀 제한이 없어졌다고 해서, 기존의 HikariCP 커넥션 풀(20개)이나 외부 API Semaphore까지 없애면 어떤 일이 벌어질까요?",
        hint: "가상 스레드는 10만 개까지 가볍게 생성되지만, 뒤쪽 RDBMS나 외부 서버도 10만 동시 쿼리를 버틸 수 있을까요?",
        answer:
          "스레드 풀 제한이라는 암묵적 백프레셔(Backpressure)가 사라지면서 수만 개의 가상 스레드가 한꺼번에 하류 DB나 외부 API로 몰려 커넥션 풀 고갈·타임아웃 연쇄 장애를 일으킵니다. Virtual Thread 환경에서는 스레드 풀 대신 **Semaphore로 동시성 상한(Concurrency Limit)**을 제어해야 합니다.",
        backendTakeaway:
          "동시 실행 흐름(가상 스레드)을 싸게 만들 수 있게 될수록 **자원 보호(Semaphore, Rate Limit)**의 중요성은 더 커집니다.",
      },
    ],
    backToChapterId: "ch2-stage1-stage2",
  },

  {
    slug: "slide-07-storage-engine-mvcc",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 7,
    imagePath: "/images/cs-slides/stage-0/slide-07.jpg",
    title: "Stage 3 요약: B+Tree vs LSM-Tree와 MVCC 격리 수준",
    subtitle:
      "디스크 랜덤 I/O를 줄이기 위한 두 가지 인덱스 철학(B+Tree vs LSM-Tree), 그리고 락 없이 일관된 읽기를 제공하는 Undo Log 기반 MVCC와 Phantom Read 방어를 해부한다.",
    readingMinutes: 9,
    coreQuestion:
      "MySQL(InnoDB)은 왜 B+Tree를 쓰고 Kafka·Cassandra·RocksDB는 왜 LSM-Tree를 쓸까? 그리고 동시에 수천 건의 쓰기가 쏟아지는데 `SELECT`는 어떻게 락에 걸리지 않고 일관된 스냅샷을 읽는가?",
    conceptCards: [
      {
        label: "ENGINE 01 · READ-OPTIMIZED",
        title: "B+Tree (In-place Update)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "고정 크기 페이지(16KB) 단위로 정렬된 키를 유지하며, 모든 실제 데이터(또는 PK 포인터)를 리프 노드에 모아 3~4홉 만에 찾습니다.",
        backendImpact:
          "읽기/범위 검색 성능이 일관적이고 예측 가능하지만, 무작위 키(`UUID v4`)로 `INSERT`하면 페이지 분할(Page Split)과 랜덤 디스크 쓰기가 폭증합니다.",
      },
      {
        label: "ENGINE 02 · WRITE-OPTIMIZED",
        title: "LSM-Tree (Append-only + Compaction)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "쓰기는 메모리(MemTable)와 순차 WAL에만 덧붙이고(O(1)), 가득 차면 불변 SSTable 파일로 내려쓴 뒤 백그라운드 Compaction으로 병합합니다.",
        backendImpact:
          "대량 쓰기 처리량이 압도적이지만, 읽기 시 여러 SSTable과 Bloom Filter를 뒤져야 해 Tail Latency가 튈 수 있고 Compaction I/O 스파이크가 생깁니다.",
      },
      {
        label: "CONCURRENCY · MVCC",
        title: "Undo Log 기반 MVCC (Multi-Version)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "데이터를 수정할 때 이전 버전을 Undo Log에 남겨두고, 각 트랜잭션은 자신의 Read View 시점에 맞는 버전을 재조립해 읽습니다.",
        backendImpact:
          "일반 `SELECT`가 `UPDATE`와 락 경합을 일으키지 않아(Non-locking Consistent Read) OLTP 동시성이 비약적으로 높아집니다.",
      },
      {
        label: "LOCKING · GAP LOCK",
        title: "Next-Key Lock (Record + Gap Lock)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "InnoDB `REPEATABLE READ`에서 현재 존재하는 행뿐 아니라 행 사이의 간격(Gap)까지 잠가 새로운 행이 끼어드는 Phantom Read를 막습니다.",
        backendImpact:
          "인덱스가 없는 컬럼으로 `UPDATE/FOR UPDATE`를 날리면 테이블 전체 레코드와 모든 Gap에 락이 걸려 서비스 전체가 멈추는 데드락의 주범이 됩니다.",
      },
    ],
    comparisonTable: {
      title: "스토리지 엔진 철학 비교: B+Tree vs LSM-Tree",
      headers: ["비교 항목", "B+Tree (MySQL, PostgreSQL)", "LSM-Tree (RocksDB, Cassandra)"],
      rows: [
        ["쓰기 방식", "기존 디스크 페이지 제자리 갱신(Random I/O)", "WAL + MemTable 순차 추가(Sequential I/O)"],
        ["읽기 지연(p99)", "균일하고 빠름 (트리 깊이 3~4 고정)", "SSTable 개수·Compaction 영향으로 편차 큼"],
        ["쓰기 증폭(Write Amp)", "페이지 단위(16KB) 전체 기록으로 높은 편", "Compaction 시 반복 재기록 발생"],
        ["공간 효율", "페이지 분할·삭제 단편화(Fragmentation)", "압축률이 높지만 구버전 겹침 공간 임시 필요"],
        ["최적 워크로드", "OLTP, 복잡한 범위/인덱스 조회, 강한 정합성", "시계열 로그, 대용량 쓰기 집중, Key-Value 스토어"],
      ],
    },
    kernelDeepDive: {
      title: "DB 내부 엔진이 성능과 정합성을 동시에 잡는 3가지 메커니즘",
      lead: "쿼리 튜닝의 80%는 결국 '디스크 페이지 I/O 횟수 줄이기'와 '불필요한 Gap Lock 범위 좁히기'로 귀결됩니다.",
      points: [
        {
          title: "1. Buffer Pool(메모리) + WAL(순차 로그)의 결합",
          detail:
            "RDBMS가 B+Tree 랜덤 쓰기를 매번 디스크에 바로 동기화하면 초당 수백 건도 못 버팁니다. 대신 메모리의 Buffer Pool 페이지에만 반영하고, 장애 복구용 Redo Log(WAL)만 디스크 끝에 순차 Append(`fsync`)한 뒤 커밋을 반환합니다. 더티 페이지는 나중에 백그라운드 체크포인트로 모아 내려씁니다.",
        },
        {
          title: "2. InnoDB 클러스터드 인덱스(PK)와 랜덤 UUID의 대가",
          detail:
            "InnoDB는 테이블 데이터 자체가 PK B+Tree 리프 노드에 저장됩니다. 따라서 `AUTO_INCREMENT`나 시간 정렬 ID(ULID, UUIDv7)를 쓰면 항상 맨 마지막 페이지에만 추가되어 Buffer Pool 히트율이 높지만, 완전 무작위 UUIDv4를 PK로 쓰면 매 `INSERT`마다 트리의 임의 페이지를 디스크에서 불러와 쪼개야 하므로 쓰기 성능이 수 배 이상 추락합니다.",
        },
        {
          title: "3. Long-running Transaction이 Undo Log를 폭증시키는 이유",
          detail:
            "오래 열린 `REPEATABLE READ` 읽기 트랜잭션(예: 1시간짜리 배치 조회)이 하나라도 남아 있으면, 그 시점 이전의 과거 버전을 필요로 할 수 있어 InnoDB 퍼지 스레드가 Undo Log를 지우지 못합니다. 그 결과 History List Length가 수백만 개로 쌓여 모든 `SELECT`가 긴 Undo 체인을 타고 느려지는 장애가 납니다.",
        },
      ],
    },
    codeExample: {
      title: "인덱스 유무에 따른 Gap Lock 범위 차이와 커버링 인덱스 설계(SQL)",
      language: "sql",
      code: `-- [위험] status 컬럼에 인덱스가 없을 때: 조건에 안 맞는 행까지 풀스캔하며 전체 Gap Lock 획득 -> 동시성 마비
BEGIN;
SELECT * FROM orders WHERE status = 'PENDING' AND user_id = 42 FOR UPDATE;

-- [안전] 복합 인덱스 (user_id, status) 생성 시: 해당 유저의 소수 행만 정밀 잠금
CREATE INDEX idx_orders_user_status ON orders (user_id, status);

-- [최적] 커버링 인덱스: 테이블 랜덤 I/O(Clustered PK Lookup) 없이 인덱스 리프만으로 응답
SELECT order_id, total_amount FROM orders WHERE user_id = 42 AND status = 'PAID';
-- -> CREATE INDEX idx_orders_cover ON orders (user_id, status, order_id, total_amount);`,
      explanation:
        "인덱스는 조회 속도만 빠르게 하는 것이 아니라, `FOR UPDATE`나 `UPDATE`가 잡는 **레코드·Gap 락의 범위를 최소화**해 데드락을 막는 방패 역할도 합니다.",
    },
    realWorldSystems: {
      title: "도메인 특성별 스토리지 엔진 선택 현황",
      headers: ["데이터베이스", "스토리지 엔진", "선택 이유"],
      rows: [
        [
          "MySQL (InnoDB) / PostgreSQL",
          "B+Tree + MVCC (Undo/Tuple)",
          "결제·주문·계좌 등 복합 조건 조회와 일관된 트랜잭션 응답",
        ],
        [
          "Apache Cassandra / ScyllaDB",
          "LSM-Tree (MemTable + SSTable)",
          "IoT 센서, 채팅 메시지 등 초당 수백만 건 순차 쓰기 수용",
        ],
        [
          "RocksDB (Kafka Streams / TiKV)",
          "임베디드 LSM-Tree",
          "SSD 위에서 빠른 Key-Value 상태 저장 및 높은 쓰기 처리량 확보",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "대용량 주문 테이블의 PK를 `AUTO_INCREMENT` 대신 무작위 `UUID v4`로 바꿨더니, 데이터 5,000만 건 이후부터 `INSERT` 속도가 5배 이상 느려지고 디스크 IOPS가 급증했습니다. 원인은 무엇인가요?",
        hint: "InnoDB의 Clustered Index 구조에서 PK 순서대로 리프 노드가 물리 정렬된다는 점을 생각해 보세요.",
        answer:
          "InnoDB는 데이터를 PK 순서로 B+Tree 리프에 저장합니다. 무작위 UUIDv4는 매 `INSERT`마다 트리의 임의 위치에 끼어들어야 하므로 Buffer Pool에 없는 디스크 페이지를 매번 읽어오는 랜덤 I/O와 잦은 Page Split(페이지 분할)을 유발합니다.",
        backendTakeaway:
          "분산 생성 PK가 필요하다면 완전 무작위 UUIDv4 대신 **시간 순 정렬이 보장되는 UUIDv7이나 ULID, Snowflake ID**를 써야 B+Tree 쓰기 국소성을 지킬 수 있습니다.",
      },
      {
        question:
          "트래픽이 적은 밤에 실행한 40분짜리 데이터 추출(`SELECT`) 배치 하나 때문에 서비스 전체 API의 `SELECT` 응답 시간이 10배 느려졌습니다. DB CPU는 여유가 있는데 왜 그럴까요?",
        hint: "MVCC가 과거 스냅샷을 유지하기 위해 무엇을 버리지 못하고 쌓아두는지 떠올려 보세요.",
        answer:
          "40분간 열린 트랜잭션이 초기 Read View를 붙잡고 있어 그 40분 동안 발생한 모든 `UPDATE/DELETE`의 **Undo Log(History List)**가 청소되지 못하고 거대하게 쌓였기 때문입니다. 다른 쿼리들이 최신 버전을 찾기 위해 긴 Undo 체인을 따라가며 지연이 발생합니다.",
        backendTakeaway:
          "OLTP 마스터/레플리카에서 긴 분석 쿼리를 돌리지 말고, 트랜잭션을 짧게 끊거나 별도 Read Replica/DW로 격리해야 합니다.",
      },
    ],
    backToChapterId: "ch3-stage3-db",
  },

  {
    slug: "slide-08-replication-lag-sharding",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 8,
    imagePath: "/images/cs-slides/stage-0/slide-08.jpg",
    title: "Stage 3 핵심: Replication Lag와 Consistent Hashing 샤딩",
    subtitle:
      "Read Replica를 늘릴 때 반드시 마주치는 복제 지연과 Read-your-writes 해법, 그리고 단일 DB 쓰기 한계를 넘기 위한 샤드 키 선택과 안정 해시(Consistent Hashing) 리밸런싱.",
    readingMinutes: 9,
    coreQuestion:
      "단일 DB의 읽기를 Replica로, 쓰기를 Sharding으로 확장하면 용량은 무한해 보이지만 왜 실무 팀들은 샤딩을 최후의 수단으로 미루는가? 복제와 분산이 요구하는 대가는 무엇인가?",
    conceptCards: [
      {
        label: "READ SCALE · REPLICA",
        title: "비동기 복제와 Replication Lag",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Master가 커밋 후 Binlog/WAL을 비동기로 Replica에 전달해 읽기 부하를 분산하지만, 트래픽 급증 시 수백 ms~수초의 지연이 발생합니다.",
        backendImpact:
          "결제 완료 직후 주문 내역 조회나 게시글 작성 직후 새로고침에서 방금 쓴 데이터가 사라져 보이는 버그를 유발합니다.",
      },
      {
        label: "CONSISTENCY · SESSION",
        title: "Read-your-writes & Monotonic Reads",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "쓰기 직후 일정 시간(예: 3초)이나 해당 유저가 수정한 엔티티 조회는 Master로 라우팅하고, 한 번 본 시점보다 과거 Replica로 튀지 않게 고정합니다.",
        backendImpact:
          "전체 읽기의 95%는 Replica의 속도를 누리면서도, 사용자 본인 경험에서는 일관성 깨짐이 없도록 절충하는 실무 표준 패턴입니다.",
      },
      {
        label: "WRITE SCALE · SHARDING",
        title: "수평 샤딩 & 샤드 키(Shard Key) 설계",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "테이블 데이터를 `user_id` 등 샤드 키 기준으로 여러 독립 DB 인스턴스에 분할 저장해 쓰기 IOPS와 스토리지 한계를 돌파합니다.",
        backendImpact:
          "샤드 키 선택을 잘못하면 특정 유명인/대형 테넌트 샤드만 터지는 **Hotspot**이 생기고, 샤드 간 Join·Cross-shard 트랜잭션이 불가능해집니다.",
      },
      {
        label: "REBALANCE · RING",
        title: "Consistent Hashing & 가상 노드(VNode)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`hash(key) % N`은 노드 추가/삭제 시 거의 모든 키가 이동하지만, 해시 링과 가상 노드를 쓰면 `1/N` 비율의 데이터만 최소 이동합니다.",
        backendImpact:
          "Redis Cluster(16,384 슬롯)나 분산 캐시 증설 시 캐시 미스 폭풍(Cache Avalanche)을 막고 균등한 부하 분산을 보장합니다.",
      },
    ],
    comparisonTable: {
      title: "DB 확장 전략별 적용 시점과 포기해야 하는 것",
      headers: ["전략", "해결하는 병목", "구현 난이도", "포기하는 것 / 부작용"],
      rows: [
        [
          "수직 확장 + 인덱스/쿼리 튜닝",
          "초중반 CPU·IOPS 부족",
          "낮음",
          "하드웨어 스펙 상한 및 고사양 장비 비용 급증",
        ],
        [
          "Read Replica (Master-Slave)",
          "읽기 QPS 집중 (80~95%)",
          "중간",
          "즉각적 일관성(Replication Lag 대응 로직 필요)",
        ],
        [
          "기능별 수직 분할(Vertical Split)",
          "도메인 간 커넥션·스토리지 경합",
          "중간",
          "서비스 간 Join 불가(API/이벤트 조합으로 전환)",
        ],
        [
          "수평 샤딩(Horizontal Sharding)",
          "단일 테이블 쓰기 락·테라바이트 한계",
          "매우 높음",
          "Cross-shard Join/ACID 불가, 리밸런싱·글로벌 유니크 제약 복잡",
        ],
      ],
    },
    kernelDeepDive: {
      title: "복제와 샤딩 현장에서 가장 아픈 3가지 함정",
      lead: "논리적으로는 단순해 보이지만, 실제 데이터 이동과 네트워크 지연이 얽히면 예측 밖의 장애가 터집니다.",
      points: [
        {
          title: "1. Replication Lag의 악순환(Single-threaded Applier & 대형 배치)",
          detail:
            "Master에서 무거운 `UPDATE ... WHERE` 1건이 100만 행을 바꾸면 Binlog에 엄청난 변경이 쏟아져 Replica의 적용 스레드가 수십 초간 밀립니다. 또한 애플리케이션이 Replica 지연을 피하려고 모두 Master로 폴백시키면 Master까지 과부하로 쓰러집니다.",
        },
        {
          title: "2. `hash(key) % N` 모듈러 샤딩의 재앙",
          detail:
            "노드 3대를 4대로 늘릴 때 `key % 3`을 `key % 4`로 바꾸면 전체 데이터의 75%가 다른 서버로 이사해야 합니다. 캐시 계층이라면 일시적으로 캐시 히트율이 25%로 곤두박질쳐 DB가 뻗고, 영속 DB라면 서비스 중단 없는 데이터 마이그레이션이 극도로 어려워집니다. 그래서 처음부터 논리 샤드(예: 1,024개 버킷)를 고정하거나 Consistent Hashing을 씁니다.",
        },
        {
          title: "3. Celebrity Problem(핫 샤드)과 복합 샤드 키",
          detail:
            "SNS에서 `author_id`로 샤딩했는데 팔로워 5,000만 명인 유명인이 글을 올리면 그 샤드 1대만 CPU 100%로 뻗고 나머지 9대는 한가합니다. 이런 편중(Skew)을 피하려면 샤드 키에 버킷 접미사(`user_id#0..9`)를 붙이거나, 해시와 범위(Range)를 결합해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "쓰기 직후 Master 고정 라우팅(Read-your-writes) 구현 패턴(TypeScript)",
      language: "typescript",
      code: `interface DbRouterContext {
  userId: string;
  forceMasterUntilMs?: number;
}

export async function selectOrderHistory(
  ctx: DbRouterContext,
  redis: { get: (k: string) => Promise<string | null> },
  pool: { master: any; replica: any }
) {
  // 쓰기 트랜잭션 커밋 시 Redis에 3초 TTL 마커 기록: write_fence:{userId}
  const recentWrite = await redis.get(\`write_fence:\${ctx.userId}\`);
  const useMaster = Boolean(recentWrite) || Date.now() < (ctx.forceMasterUntilMs ?? 0);

  const targetPool = useMaster ? pool.master : pool.replica;
  return targetPool.query("SELECT id, status, total FROM orders WHERE user_id = $1 ORDER BY id DESC LIMIT 20", [
    ctx.userId,
  ]);
}`,
      explanation:
        "무조건 모든 조회를 Master로 보내지 않고, **방금 쓰기를 수행한 사용자의 짧은 시간 창(예: 2~3초)** 동안만 Master로 유도해 Read Replica의 확장성과 사용자 체감 정합성을 동시에 지킵니다.",
    },
    realWorldSystems: {
      title: "대규모 시스템의 복제·샤딩 아키텍처 선택",
      headers: ["시스템", "분산/샤딩 전략", "특징"],
      rows: [
        [
          "Redis Cluster",
          "16,384 Hash Slots 기반 고정 슬롯 매핑",
          "Consistent Hashing과 유사하게 노드 증설 시 필요한 슬롯만 온라인 마이그레이션",
        ],
        [
          "Vitess (YouTube/Slack)",
          "MySQL 앞단 VReplication + VSchema 논리 샤딩",
          "애플리케이션 SQL 변경을 최소화하며 MySQL 수평 샤딩과 자동 리샤딩 제공",
        ],
        [
          "Amazon DynamoDB",
          "Partition Key 해싱 + Paxos 기반 3-AZ 복제",
          "단일 파티션 10GB/1000 WCU 한계 시 자동 분할 및 적응형 용량 제공",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 완료 직후 '주문 완료 페이지'로 리다이렉트됐는데 '주문을 찾을 수 없습니다'라는 화면이 간헐적으로 뜹니다. DB 장애는 없었는데 왜 이런 현상이 생길까요?",
        hint: "결제 상태 `UPDATE`가 실행된 DB와 주문 완료 페이지 `SELECT`가 실행된 DB가 서로 다를 수 있습니다.",
        answer:
          "결제 쓰기는 Master DB에 커밋됐지만, 직후 리다이렉트된 조회 요청이 아직 Binlog 복제가 완료되지 않은 Read Replica로 라우팅됐기 때문입니다(Replication Lag). 주문 직후 일정 시간(또는 결제 완료 조회 API 자체)은 Master에서 읽도록 **Read-your-writes** 라우팅을 적용해야 합니다.",
        backendTakeaway:
          "단순 리스트/검색은 Replica로 보내되, 상태 전이 직후 확인 화면이나 정산·권한 체크는 Master 읽기가 안전합니다.",
      },
      {
        question:
          "분산 캐시 노드 4대에 `hash(userId) % 4`로 키를 분산하던 중 트래픽 증가로 노드 1대를 추가해 `hash(userId) % 5`로 바꿨습니다. 배포 직후 DB 부하가 평소보다 4배 치솟은 이유는 무엇일까요?",
        hint: "모듈러 연산의 제수(`4 → 5`)가 바뀌면 기존 키들의 나머지 값이 얼마나 유지될지 계산해 보세요.",
        answer:
          "제수가 4에서 5로 바뀌면 기존 키의 약 80%가 다른 서버 번호로 매핑되어 일시에 **대규모 Cache Miss(Thundering Herd)**가 발생하기 때문입니다. Consistent Hashing(또는 고정 해시 슬롯)을 쓰면 신규 노드가 가져가는 약 `1/5`(20%)의 키만 미스가 발생해 DB 충격을 4배 이상 줄일 수 있습니다.",
        backendTakeaway:
          "캐시·샤드 노드 수가 변할 수 있는 구조에서는 절대 단순 `% N`을 쓰지 말고 **Consistent Hashing + 가상 노드** 또는 고정 슬롯을 사용해야 합니다.",
      },
    ],
    backToChapterId: "ch3-stage3-db",
  },

  {
    slug: "slide-09-multitier-cache-eda",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 9,
    imagePath: "/images/cs-slides/stage-0/slide-09.jpg",
    title: "Stage 4 요약: 다계층 캐싱과 이벤트 기반 아키텍처(EDA)",
    subtitle:
      "CDN·Local·Redis·DB 4단 방어막과 캐시 스탬피드/관통 방어, 그리고 DB 커밋과 Kafka 이벤트 발행의 원자성을 보장하는 Transactional Outbox + CDC + Saga 패턴.",
    readingMinutes: 9,
    coreQuestion:
      "읽기 폭주는 다계층 캐시로 막고 쓰기·연동 장애는 Kafka 비동기 이벤트로 격리한다. 그런데 '캐시가 동시에 만료되어 DB가 뻗는 사고'와 'DB는 커밋됐는데 Kafka 발행만 실패해 데이터가 쪼개지는 사고'는 어떻게 막는가?",
    conceptCards: [
      {
        label: "CACHE · MULTI-TIER",
        title: "CDN → Local(Caffeine) → Redis → DB",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "정적/공용 응답은 엣지(CDN)에서, 초고빈도 핫 키는 WAS 로컬 힙(0.1ms)에서, 분산 공유 상태는 Redis(1ms)에서 걸러 DB 도달률을 1% 미만으로 낮춥니다.",
        backendImpact:
          "핫 키(예: 메인 배너, 인기 상품) 1개 때문에 Redis 네트워크 대역폭이 터지는 상황도 L1 Local Cache(짧은 TTL 5~10초)를 앞에 두면 깔끔히 해소됩니다.",
      },
      {
        label: "FAILURE · STAMPEDE",
        title: "Cache Stampede & Penetration 방어",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "인기 키가 만료되는 순간 수천 스레드가 동시에 DB를 때리는 Stampede와, 존재하지 않는 ID를 계속 찔러 캐시를 통과시키는 Penetration을 막습니다.",
        backendImpact:
          "TTL Jitter(무작위 편차), 분산 락 기반 Single-flight 갱신, 그리고 Null 값 캐싱 / Bloom Filter가 필수 방어선입니다.",
      },
      {
        label: "CONSISTENCY · OUTBOX",
        title: "Transactional Outbox + CDC",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "비즈니스 테이블 갱신과 `outbox_events` 테이블 `INSERT`를 하나의 로컬 DB 트랜잭션으로 묶은 뒤, Debezium(CDC)이나 폴러가 Kafka로 안전하게 밀어냅니다.",
        backendImpact:
          "`DB 저장 후 kafka.send()`라는 치명적 Dual-write 유실·불일치 버그를 원천 차단하고 최소 1회 전달(At-least-once)을 보장합니다.",
      },
      {
        label: "DISTRIBUTED TX · SAGA",
        title: "Saga 패턴 (보상 트랜잭션)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "마이크로서비스 간 2PC(분산 락) 대신 각 서비스가 로컬 트랜잭션을 순서대로 실행하고, 중간 실패 시 이전 단계를 되돌리는 보상 이벤트를 발행합니다.",
        backendImpact:
          "서비스 간 결합도와 락 대기를 없애 고가용성을 얻는 대신, 최종적 일관성(Eventual Consistency)과 컨슈머 멱등성 처리가 필수입니다.",
      },
    ],
    comparisonTable: {
      title: "분산 데이터 정합성 패턴 비교: Dual-write vs Outbox+CDC vs Saga",
      headers: ["패턴", "원자성 보장", "장애 시 상태", "실무 권장 용도"],
      rows: [
        [
          "단순 Dual-Write (DB 후 Kafka)",
          "불가 (네트워크 단절 시 유실)",
          "DB만 반영되고 이벤트 소실(데이터 불일치)",
          "로그·통계 등 일부 유실 허용 데이터 외에는 금지",
        ],
        [
          "Transactional Outbox + Poller",
          "보장 (로컬 트랜잭션)",
          "폴러 재시작 시 미전송 행 자동 재발행",
          "중소규모 서비스에서 별도 CDC 인프라 없이 안전하게 발행",
        ],
        [
          "Outbox + Debezium CDC",
          "보장 (Binlog/WAL 추적)",
          "DB 폴링 부하 0, 낮은 발행 지연(수십 ms)",
          "대규모 고처리량 EDA(주문·결제·정산 이벤트 파이프라인)",
        ],
        [
          "Saga (Orchestration / Choreography)",
          "최종적 일관성 (보상 실행)",
          "실패 단계 이전 작업들을 보상 트랜잭션으로 롤백",
          "주문-재고-결제-포인트 등 여러 MSA에 걸친 비즈니스 흐름",
        ],
      ],
    },
    kernelDeepDive: {
      title: "캐시·이벤트 아키텍처의 3대 붕괴 시나리오와 방어 원리",
      lead: "평소엔 99.9% 히트율로 완벽해 보이던 캐시와 이벤트 파이프라인도 경계 조건(만료, 부재, 중복)이 겹치면 순식간에 DB를 붕괴시킵니다.",
      points: [
        {
          title: "1. Cache Avalanche vs Stampede (Hot-key Expiration)",
          detail:
            "새벽 0시에 배치로 넣은 10만 개 키의 TTL을 모두 `3600s`로 고정하면 1시 정각에 10만 개가 동시에 만료되어 DB가 뻗습니다(Avalanche). 이를 막으려면 `TTL + random(0, 300s)`처럼 **Jitter**를 섞어야 합니다. 단 1개의 초인기 키가 만료돼 동시 미스가 몰릴 때는 **Single-flight(Mutex/Redis `SET NX`)**로 오직 1개 스레드만 DB를 조회하게 제한해야 합니다.",
        },
        {
          title: "2. Dual-Write의 '보이지 않는 데이터 쪼개짐'",
          detail:
            "주문 서비스가 `db.commit()`을 성공한 뒤 `kafka.send()`를 호출하려는 순간 파드가 OOMKilled 되거나 Kafka 브로커가 잠깐 끊기면, 주문 DB에는 '결제 완료'인데 정산/알림/포인트 서비스는 영원히 그 사실을 모릅니다. 반대로 트랜잭션 안에서 `kafka.send()`를 먼저 하면 DB 롤백 시 유령 이벤트가 나갑니다. 유일한 해법은 **같은 DB 안의 Outbox 테이블에 함께 커밋**하는 것입니다.",
        },
        {
          title: "3. At-least-once 전달과 컨슈머 멱등성 테이블",
          detail:
            "Outbox 폴러나 Debezium CDC, Kafka 컨슈머는 네트워크 재전송으로 인해 같은 이벤트를 2번 발행/수신할 수 있습니다(At-least-once). 따라서 컨슈머 쪽에서는 메시지 `event_id`를 `processed_events` 테이블(PK/Unique 제약)에 비즈니스 갱신과 같은 트랜잭션으로 `INSERT`해 중복 처리를 무시해야 정확한 결과(Effectively-once)가 됩니다.",
        },
      ],
    },
    codeExample: {
      title: "Transactional Outbox 저장 및 컨슈머 멱등 처리 핵심 SQL/로직",
      language: "sql",
      code: `-- [Producer] 주문 상태 변경과 Outbox 기록을 단일 로컬 트랜잭션으로 원자적 커밋
BEGIN;
UPDATE orders SET status = 'CONFIRMED', updated_at = NOW() WHERE id = 9001;
INSERT INTO outbox_events (event_id, aggregate_type, aggregate_id, event_type, payload)
VALUES ('evt-9001-confirm', 'ORDER', '9001', 'OrderConfirmed', '{"orderId":9001,"amount":54000}');
COMMIT;

-- [Consumer] 중복 이벤트 수신 시 PK 충돌로 안전하게 무시 (Effectively-once)
BEGIN;
INSERT INTO processed_events (event_id) VALUES ('evt-9001-confirm') ON CONFLICT DO NOTHING;
-- 위 INSERT affected_rows == 1 인 경우에만 아래 비즈니스 로직(포인트 적립 등) 실행!
UPDATE user_points SET balance = balance + 540 WHERE user_id = 42;
COMMIT;`,
      explanation:
        "메시지 브로커의 Exactly-once 설정에만 의존하지 않고, DB의 ACID 트랜잭션과 Unique 제약을 결합해 애플리케이션 레벨에서 멱등성을 완성하는 실무 표준 방식입니다.",
    },
    realWorldSystems: {
      title: "다계층 캐시 & Outbox/Saga 실전 채택 사례",
      headers: ["기업/시스템", "적용 패턴", "해결한 핵심 문제"],
      rows: [
        [
          "우아한형제들(배민)",
          "주문-결제-배달 간 Kafka + Transactional Outbox",
          "트래픽 피크 시간대 마이크로서비스 간 장애 전파 차단 및 이벤트 유실 방지",
        ],
        [
          "Facebook (TAO)",
          "2-tier Read Cache + Lease(싱글플라이트) 토큰",
          "Thundering Herd(캐시 스탬피드) 및 Stale Set 역전 현상 차단",
        ],
        [
          "Netflix / Uber",
          "Orchestration 기반 Saga 엔진(Conductor / Cadence·Temporal)",
          "수십 단계 장시간 분산 워크플로우의 재시도·보상·상태 가시성 확보",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "존재하지 않는 상품 ID(`-1` 또는 랜덤 문자열)로 초당 1만 번 조회 공격이 들어오자 Redis 히트율이 99%인데도 DB CPU가 100%로 치솟았습니다. 원인과 2가지 해법을 제시해 보세요.",
        hint: "Look-aside 캐시에서 DB에 데이터가 없을 때 캐시에 무엇을 기록하는지(또는 기록하지 않는지) 생각해 보세요.",
        answer:
          "DB에도 없는 키라 캐시에 적재되지 않고 모든 요청이 Redis를 통과해 매번 DB를 찌르는 **Cache Penetration(캐시 관통)** 현상입니다. 1) 존재하지 않는 조회 결과도 짧은 TTL(예: 30~60초)로 **Null 마커를 캐싱**하거나, 2) Redis 앞단에 **Bloom Filter**를 두어 애초에 존재 가능성이 없는 ID를 메모리에서 즉시 걸러야 합니다.",
        backendTakeaway:
          "캐시는 '있는 데이터'뿐 아니라 **'없다는 사실(Negative Cache)'**도 캐싱해야 비정상 트래픽으로부터 DB를 지킬 수 있습니다.",
      },
      {
        question:
          "`@Transactional` 메서드 맨 마지막 줄에서 `kafkaTemplate.send()`를 호출하면 Outbox 테이블 없이도 안전한 것 아닌가요? 어떤 엣지 케이스에서 깨질까요?",
        hint: "`kafkaTemplate.send()`가 성공한 뒤 DB `COMMIT` 단계에서, 또는 DB `COMMIT` 직후 Kafka 전송 중 장애가 나면 어떻게 될까요?",
        answer:
          "커밋 전에 보내면 Kafka 발행은 성공했는데 DB 커밋이 락 타임아웃·Unique 충돌로 롤백되어 **유령 이벤트**가 발생합니다. 반대로 DB 커밋 후 `@TransactionalEventListener(AFTER_COMMIT)`로 보내면 커밋은 됐는데 브로커 일시 장애나 파드 강제 종료 시 **이벤트가 영구 유실**됩니다. Outbox 패턴만이 두 시스템 간 원자적 시도를 보장합니다.",
        backendTakeaway:
          "서로 다른 두 저장소(DB와 Kafka)에 대한 동시 쓰기는 반드시 **하나의 저장소(DB Outbox)를 단일 진실 원천(SSOT)**으로 삼아 릴레이해야 합니다.",
      },
    ],
    backToChapterId: "ch4-stage4-distributed",
  },

  {
    slug: "slide-10-resilience-ratelimit-idempotency",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 10,
    imagePath: "/images/cs-slides/stage-0/slide-10.jpg",
    title: "Stage 4 핵심: 서킷 브레이커, 처리율 제한, 멱등성",
    subtitle:
      "하류 장애가 상류 스레드 풀을 태워 전체 장애(Cascading Failure)로 번지는 것을 막는 Circuit Breaker, 유량 제어 알고리즘 4종, Jitter Backoff와 Idempotency-Key.",
    readingMinutes: 8,
    coreQuestion:
      "네트워크 타임아웃은 '실패'가 아니라 '결과를 알 수 없음'이다. 하류 서비스가 느려질 때 무작정 재시도(Retry)하면 왜 장애가 10배로 증폭되며, 어떤 안전장치 세트가 함께 들어가야 하는가?",
    conceptCards: [
      {
        label: "ISOLATION · CIRCUIT BREAKER",
        title: "Circuit Breaker (Closed → Open → Half-Open)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "실패율이나 느린 호출 비율이 임계치를 넘으면 회로를 열어(Open) 하류 호출 없이 즉시 폴백(Fail-fast)하고, 일정 시간 뒤 Half-Open으로 소수 요청만 시험합니다.",
        backendImpact:
          "이미 죽은 결제사나 추천 API를 향해 타임아웃 5초를 기다리느라 내 서버의 스레드 풀 전체가 묶이는 연쇄 붕괴를 막아줍니다.",
      },
      {
        label: "TRAFFIC · RATE LIMITER",
        title: "Token Bucket & Sliding Window Log/Counter",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "허용 QPS를 넘는 트래픽은 게이트웨이/Redis 단에서 `429 Too Many Requests`로 조기 차단해 내부 컴퓨팅과 DB를 보호합니다.",
        backendImpact:
          "Token Bucket은 일시적 버스트 트래픽을 유연하게 수용하고, Sliding Window Counter는 경계 시간대 2배 유입 문제를 메모리 효율적으로 완화합니다.",
      },
      {
        label: "RETRY · BACKOFF",
        title: "Exponential Backoff + Full Jitter",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "재시도 간격을 지수적으로 늘리되(`100ms → 200ms → 400ms`), 무작위 지터(Jitter)를 섞어 모든 클라이언트가 동시에 재접속하는 Retry Storm을 막습니다.",
        backendImpact:
          "장애에서 막 복구되려던 하류 서버를 수만 대 클라이언트의 동시 재시도가 다시 때려눕히는 현상을 피할 수 있습니다.",
      },
      {
        label: "SAFETY · IDEMPOTENCY",
        title: "Idempotency-Key & 원자적 결과 저장",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "클라이언트가 생성한 UUID 멱등성 키를 기준으로 첫 요청의 상태(`IN_PROGRESS` → `COMPLETED` + 응답 JSON)를 저장해 중복 실행을 차단합니다.",
        backendImpact:
          "타임아웃 후 클라이언트가 안전하게 재시도할 수 있는 토대이며, 결제 이중 승인이나 포인트 중복 차감을 원천 봉쇄합니다.",
      },
    ],
    comparisonTable: {
      title: "Rate Limiting 대표 알고리즘 4종 트레이드오프",
      headers: ["알고리즘", "메모리 사용량", "경계 버스트 허용", "특징 및 적재적소"],
      rows: [
        [
          "Token Bucket",
          "O(1) (카운터+타임스탬프)",
          "버킷 크기만큼 허용",
          "API 게이트웨이 표준(AWS API GW, Envoy). 순간 트래픽 유연 수용",
        ],
        [
          "Leaky Bucket",
          "O(큐 크기)",
          "불가 (일정 속도로만 배출)",
          "하류 DB/외부 벤더가 고정 TPS만 받을 수 있을 때 평탄화(Smoothing)",
        ],
        [
          "Fixed Window Counter",
          "O(1)",
          "창 경계에서 최대 2배 폭주 가능",
          "구현이 가장 단순하나 분 정각(`00:59`~`01:01`) 트래픽 급증 취약",
        ],
        [
          "Sliding Window Counter",
          "O(1) (직전/현재 창 2개)",
          "경계 폭주 완화(가중 평균)",
          "적은 Redis 메모리로 정밀한 QPS 제어 가능",
        ],
      ],
    },
    kernelDeepDive: {
      title: "회복 탄력성 장치를 잘못 붙였을 때 역으로 장애가 커지는 3가지 이유",
      lead: "타임아웃·재시도·서킷 브레이커는 각각 따로 쓰면 독이 되고, 계층 간 수치가 맞물려야 방어선으로 작동합니다.",
      points: [
        {
          title: "1. 계층별 Retry 폭증 (Retry Amplification)",
          detail:
            "API 게이트웨이(3회 재시도) → BFF 서비스(3회) → 주문 서비스(3회) → DB 클라이언트(3회)가 각자 재시도를 걸어두면, 최하단 장애 1건에 최하단으로 향하는 트래픽은 `3 × 3 × 3 = 27배`로 폭증합니다. 재시도는 원칙적으로 **가장 바깥쪽 호출자(또는 멱등성이 보장된 단일 홉)**에서만 수행하고, 내부 호출은 Retry Budget(전체 요청의 10% 이하만 재시도)을 둬야 합니다.",
        },
        {
          title: "2. Timeout Budget 역전 현상",
          detail:
            "게이트웨이 전체 타임아웃이 2초인데 내부 서비스 호출 타임아웃이 5초로 잡혀 있으면, 게이트웨이는 이미 클라이언트에게 `504`를 뱉어 연결을 끊었는데도 뒤쪽 서버는 죽은 요청을 3초간 더 붙들고 DB 자원을 태웁니다. 호출 체인은 안쪽으로 들어갈수록 타임아웃 데드라인(`Deadline Propagation`)이 짧아져야 합니다.",
        },
        {
          title: "3. 분산 Rate Limiter에서의 원자성(Redis Lua Script)",
          detail:
            "Redis에서 `GET`으로 토큰 수를 읽고 애플리케이션에서 뺀 뒤 `SET`으로 돌려놓으면 동시 요청 시 레이스 컨디션으로 제한이 뚫립니다. 반드시 **Redis Lua Script**로 '토큰 충전 계산 → 차감 → TTL 갱신'을 단일 원자적 연산으로 실행해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Redis Lua Script 기반 원자적 Token Bucket 처리율 제한기",
      language: "lua",
      code: `-- KEYS[1]: rate_limit:{user_id}
-- ARGV[1]: capacity (버킷 최대치), ARGV[2]: refill_per_sec, ARGV[3]: now_ms
local data = redis.call("HMGET", KEYS[1], "tokens", "last_ts")
local tokens = tonumber(data[1]) or tonumber(ARGV[1])
local last_ts = tonumber(data[2]) or tonumber(ARGV[3])

local elapsed_sec = math.max(0, (tonumber(ARGV[3]) - last_ts) / 1000.0)
tokens = math.min(tonumber(ARGV[1]), tokens + elapsed_sec * tonumber(ARGV[2]))

if tokens < 1 then
  redis.call("HMSET", KEYS[1], "tokens", tokens, "last_ts", ARGV[3])
  return 0 -- 429 Too Many Requests
end

redis.call("HMSET", KEYS[1], "tokens", tokens - 1, "last_ts", ARGV[3])
redis.call("EXPIRE", KEYS[1], 60)
return 1 -- 허용`,
      explanation:
        "Redis의 싱글 스레드 루프 안에서 Lua 스크립트 전체가 중단 없이 1회 원자적으로 실행되므로, 수십 대의 API 게이트웨이가 동시에 같은 키를 두드려도 정확한 QPS 상한을 지킵니다.",
    },
    realWorldSystems: {
      title: "대규모 트래픽 플랫폼의 회복 탄력성 조합",
      headers: ["서비스 / 도구", "핵심 방어 기법", "운영 효과"],
      rows: [
        [
          "Stripe Payment API",
          "`Idempotency-Key` 헤더 + 상태 머신 원자적 락",
          "모바일 망 단절로 결제 요청을 5번 재전송해도 단 1번만 승인 처리",
        ],
        [
          "AWS Architecture",
          "Full Jitter Backoff (`sleep = random(0, min(cap, base * 2^attempt))`)",
          "재시도 트래픽을 시간축에 고르게 분산시켜 복구 중인 서버 보호",
        ],
        [
          "Resilience4j / Envoy",
          "Sliding Window Circuit Breaker + Bulkhead + Fallback",
          "비핵심 추천 서비스 장애 시 메인 상품 상세 페이지는 기본 목록으로 정상 서비스",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 API에 `Idempotency-Key`를 도입했는데, 1번 요청이 PG사 호출로 1.5초 걸리는 동안 0.3초 만에 같은 키로 2번 요청이 들어왔습니다. 둘 다 Redis에서 '아직 완료 결과 없음'을 보고 PG사를 2번 호출해 버렸다면 무엇이 빠진 걸까요?",
        hint: "결과를 완료 후(`COMPLETED`)에만 저장하면 처리 중인(`IN_PROGRESS`) 구간이 무방비로 노출됩니다.",
        answer:
          "요청 시작 시점에 Redis/DB에 `SETNX key IN_PROGRESS` 같은 **선점 마커(Lock/State)**를 먼저 원자적으로 기록하는 절차가 빠졌습니다. 이미 `IN_PROGRESS` 상태인 동일 키가 들어오면 비즈니스 로직을 실행하지 않고 `409 Conflict`나 짧은 대기 후 재요청을 유도해야 합니다.",
        backendTakeaway:
          "멱등성 구현은 **`IN_PROGRESS` 선점(동시 실행 차단) → 실행 → `COMPLETED` 결과 영속화(재시도 응답 재사용)**의 2단계 상태 머신이어야 완벽합니다.",
      },
      {
        question:
          "외부 SMS 발송 서버가 느려졌을 때 Circuit Breaker가 열리면서(Open) `503` 에러를 뱉는 대신 회원가입 API 전체를 살려야 합니다. 어떤 아키텍처 조합이 적절할까요?",
        hint: "회원가입에서 'DB 저장'은 동기 필수지만 '환영 SMS 발송'은 꼭 즉시 끝나야 할까요?",
        answer:
          "서킷 브레이커가 Open 되거나 타임아웃이 나면 실패한 SMS 요청을 Kafka/SQS 지연 큐에 폴백(Fallback)으로 넘겨 비동기 재시도하고, 회원가입 자체는 `201 Created`로 정상 응답하는 Graceful Degradation 전략을 씁니다.",
        backendTakeaway:
          "서킷 브레이커의 진짜 힘은 회로를 여는 것 자체가 아니라, **핵심 기능과 비핵심 의존성을 분리하는 Fallback 설계**에서 나옵니다.",
      },
    ],
    backToChapterId: "ch4-stage4-distributed",
  },

  {
    slug: "slide-11-observability-slo",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 11,
    imagePath: "/images/cs-slides/stage-0/slide-11.jpg",
    title: "Stage 4 확장: OpenTelemetry MELT & SLI/SLO/Error Budget",
    subtitle:
      "분산 마이크로서비스 장애의 원인을 5분 안에 찾아내는 Metrics·Events·Logs·Traces(MELT)와 OpenTelemetry 전파, 그리고 Error Budget으로 배포 속도를 제어하는 SRE 거버넌스.",
    readingMinutes: 8,
    coreQuestion:
      "평균 응답 시간은 30ms로 멀쩡한데 일부 유저만 결제에 8초가 걸린다고 아우성이다. 15개 마이크로서비스 중 어디서 지연이 났는지 어떻게 1분 만에 찾아내고, 안정성과 배포 속도는 어떤 숫자로 합의할 것인가?",
    conceptCards: [
      {
        label: "SIGNAL 01 · METRICS",
        title: "Metrics & Tail Latency (p95 / p99)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "시계열 숫자(RPS, 에러율, CPU, 히스토그램 지연)를 저비용으로 집계하며, 평균(Mean)이 숨기는 상위 1% 이상 징후를 백분위수로 포착합니다.",
        backendImpact:
          "100명 중 1명이 10초를 겪어도 평균은 130ms처럼 보이지만, p99를 보면 즉시 이상이 드러나며 장애 알람의 1차 트리거가 됩니다.",
      },
      {
        label: "SIGNAL 02 · TRACES",
        title: "Distributed Tracing (`traceparent`)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "요청 1건에 고유 `TraceID`를 부여해 HTTP 헤더/Kafka 메시지로 전파하고, 각 서비스·DB·Redis 구간의 `Span` 소요 시간을 폭포수(Waterfall)로 그립니다.",
        backendImpact:
          "로그 수만 줄을 뒤지지 않아도 '게이트웨이(2ms) → 주문(15ms) → 재고 DB 락 대기(4,800ms)'처럼 병목 지점을 즉시 지목합니다.",
      },
      {
        label: "SIGNAL 03 · STRUCTURED LOGS",
        title: "JSON 구조화 로그 & TraceID 상관관계",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "평문 문자열 대신 JSON 필드로 `timestamp`, `level`, `trace_id`, `order_id`를 남겨 메트릭·트레이스 화면에서 해당 요청의 상세 에러 로그로 바로 점프합니다.",
        backendImpact:
          "장애 시 MTTR(평균 복구 시간)을 수 시간에서 수 분으로 줄이며, PII(주민번호·카드번호) 마스킹과 로그 레벨 비용 관리가 핵심입니다.",
      },
      {
        label: "GOVERNANCE · SRE",
        title: "SLI / SLO / Error Budget",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "사용자가 체감하는 지표(SLI)와 목표치(SLO, 예: 99.9%)를 정하고, 남은 허용 장애량(Error Budget = 43.2분/월)으로 신규 배포와 안정화 작업을 조율합니다.",
        backendImpact:
          "Error Budget이 넉넉하면 공격적으로 기능을 배포하고, 소진되면 신규 기능 배포를 동결하고 버그·인프라 개선에 집중하는 객관적 기준이 됩니다.",
      },
    ],
    comparisonTable: {
      title: "관측성 3대 기둥(Metrics, Logs, Traces)의 역할과 비용",
      headers: ["신호", "답하는 질문", "저장 비용 / 카디널리티 주의", "대표 오픈소스 스택"],
      rows: [
        [
          "Metrics (측정치)",
          "시스템에 문제가 생겼는가? (What)",
          "가장 저렴함. 단 `user_id` 같은 고카디널리티 라벨 금지",
          "Prometheus / VictoriaMetrics + Grafana",
        ],
        [
          "Traces (분산 추적)",
          "여러 서비스 중 정확히 어디가 느린가? (Where)",
          "전수 수집 시 비쌈 → Head/Tail Sampling(1~5% + 에러 100%) 필수",
          "OpenTelemetry + Jaeger / Tempo",
        ],
        [
          "Logs (구조화 이벤트)",
          "그 순간 정확히 무슨 값으로 실패했는가? (Why)",
          "텍스트 양 비대 → INFO 최소화, ERROR 스택 + TraceID 필수",
          "FluentBit + Loki / Elasticsearch",
        ],
      ],
    },
    kernelDeepDive: {
      title: "관측성 시스템 자체가 장애나 비용 폭탄이 되는 3가지 실수",
      lead: "모니터링을 붙이다가 오히려 프로덕션 앱이 느려지거나 시계열 DB가 터지는 사고는 아주 흔합니다.",
      points: [
        {
          title: "1. Prometheus 라벨 카디널리티 폭발(Cardinality Explosion)",
          detail:
            "메트릭 라벨에 `status_code`나 `method`처럼 가짓수가 적은 값(저카디널리티) 대신 `user_id`, `request_id`, 전체 URL 경로(`/orders/12345`)를 그대로 넣으면 조합 수가 수천만 개로 폭발해 Prometheus 메모리가 OOM으로 죽습니다. 경로는 반드시 라우트 템플릿(`/orders/{id}`)으로 정규화해야 합니다.",
        },
        {
          title: "2. W3C Trace Context(`traceparent`)와 비동기/스레드 경계 단절",
          detail:
            "동기 HTTP 호출은 OpenTelemetry 에이전트가 자동으로 `traceparent` 헤더를 붙여주지만, 비동기 스레드 풀(`@Async`, Executor)이나 Kafka 메시지를 거칠 때는 `ThreadLocal`(MDC) 컨텍스트가 사라져 트레이스가 뚝 끊깁니다. 스레드 전환 시 MDC/Context 전파 데코레이터와 Kafka 헤더 인젝션을 반드시 검증해야 합니다.",
        },
        {
          title: "3. Head-based vs Tail-based Sampling",
          detail:
            "트래픽이 10만 QPS일 때 모든 요청의 트레이스를 저장하면 비용이 감당 안 됩니다. 요청 시작 시 무작위 1%만 고르는 Head Sampling은 정작 중요한 희귀 에러(0.01%)를 놓치기 쉽습니다. 그래서 OTel Collector에서 응답이 끝날 때까지 잠시 버퍼링했다가 **에러(`5xx`)나 p99 이상 지연 Span만 100% 저장하는 Tail-based Sampling**을 조합합니다.",
        },
      ],
    },
    codeExample: {
      title: "OpenTelemetry Collector 기반 Tail Sampling & 지표 수집 파이프라인 설정",
      language: "yaml",
      code: `processors:
  batch:
    timeout: 1s
    send_batch_size: 1024
  tail_sampling:
    decision_wait: 10s
    policies:
      # 1) 5xx 에러가 포함된 트레이스는 100% 보존 -> 장애 원인 누락 방지
      - name: errors-policy
        type: status_code
        status_code: { status_codes: [ERROR] }
      # 2) 응답 시간이 1,000ms 이상인 느린 트레이스 100% 보존
      - name: slow-traces-policy
        type: latency
        latency: { threshold_ms: 1000 }
      # 3) 정상 빠른 요청은 2%만 샘플링해 스토리지 비용 절감
      - name: probabilistic-policy
        type: probabilistic
        probabilistic: { sampling_percentage: 2 }`,
      explanation:
        "무작위 샘플링만으로는 간헐적 장애 트레이스를 못 잡고, 100% 저장은 스토리지 비용이 감당 안 됩니다. 에러·지연 100% + 정상 2% Tail Sampling이 실무의 황금 비율입니다.",
    },
    realWorldSystems: {
      title: "실무 서비스들의 관측성과 SLO 운영 방식",
      headers: ["조직 / 플랫폼", "관측성 및 SLO 전략", "핵심 성과"],
      rows: [
        [
          "Google SRE",
          "SLI(가용성·지연) 기반 월간 Error Budget 정책",
          "개발팀(속도)과 운영팀(안정성)의 갈등을 정량적 수치 계약으로 통합",
        ],
        [
          "Uber (Jaeger)",
          "Adaptive Sampling + 서비스 간 TraceID 전파 표준화",
          "수천 개 마이크로서비스 환경에서 장애 구간 특정 시간을 대폭 단축",
        ],
        [
          "Honeycomb / Grafana Tempo",
          "Structured Wide Events + Trace-to-Logs 연동",
          "대시보드 알람에서 클릭 한 번으로 문제 요청의 정확한 Span·에러 로그 확인",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "결제 API의 월간 SLO를 99.95%로 잡았는데 이번 주 대규모 배포 장애로 가용성이 99.90%까지 떨어졌습니다. SRE 원칙에 따르면 팀은 다음 주 어떤 액션을 취해야 할까요?",
        hint: "30일 기준 99.95%의 허용 다운타임(Error Budget)이 약 21.6분이라는 점을 계산해 보세요.",
        answer:
          "월간 Error Budget(약 21.6분)을 이미 초과 소진(0.10% = 약 43분 장애)했으므로, 신규 기능 배포를 일시 동결(Freeze)하고 모든 엔지니어링 리소스를 롤백 자동화, 서킷 브레이커, 테스트 보강 등 **신뢰성 회복 작업**에 투입해야 합니다.",
        backendTakeaway:
          "SLO 100%는 목표가 아닙니다(비용 무한대). 적절한 **Error Budget을 설정하고 소진 시 배포 속도를 제어하는 피드백 루프**가 핵심입니다.",
      },
      {
        question:
          "Prometheus 메트릭으로 HTTP 지연 시간을 기록할 때 `http_request_duration_seconds{path=\"/users/98213/orders\"}`처럼 실제 ID가 들어간 경로를 라벨로 쓰면 왜 장애가 날까요?",
        hint: "유저가 100만 명이면 Prometheus가 메모리 안에 몇 개의 시계열(Time Series)을 생성해야 할지 계산해 보세요.",
        answer:
          "유저 100만 명 × 상태 코드 × 메서드만큼 수백만 개의 시계열이 생성되는 **High Cardinality(고카디널리티) 폭발**이 일어나 Prometheus가 OOM으로 죽고 대시보드 쿼리가 마비됩니다. 경로는 반드시 `/users/{userId}/orders`처럼 템플릿화해야 합니다.",
        backendTakeaway:
          "고유 ID(`user_id`, `trace_id`, `order_id`)는 **Logs나 Traces**에 넣고, **Metrics 라벨**에는 유한하고 작은 집합(10~50개 이하)만 넣습니다.",
      },
    ],
    backToChapterId: "ch4-stage4-distributed",
  },

  {
    slug: "slide-12-design-framework-capacity",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 12,
    imagePath: "/images/cs-slides/stage-0/slide-12.jpg",
    title: "시스템 설계 4단계 프레임워크 & 용량 산정(Back-of-the-envelope)",
    subtitle:
      "아키텍처 면접과 실무 RFC 작성 시 바로 꺼내 쓰는 4단계 사고 구조(요구사항·수치 산정 → HLD → LLD → 병목/확장)와 암산 치트시트.",
    readingMinutes: 8,
    coreQuestion:
      "백지 상태에서 '트위터/결제/티켓팅 시스템을 설계하라'는 거대한 문제를 만났을 때, 두서없이 기술 스택만 나열하지 않고 논리적으로 45분을 끌고 가는 표준 프레임워크는 무엇인가?",
    conceptCards: [
      {
        label: "STEP 01 · SCOPE & MATH",
        title: "기능/비기능 요구사항 & 용량 산정",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "DAU, 읽기:쓰기 비율, 일관성(CP/AP) 우선순위를 확정하고 평균/피크 QPS, 5년 스토리지, 네트워크 대역폭을 어림셈으로 고정합니다.",
        backendImpact:
          "예상 피크 QPS가 500인지 50만인지에 따라 단일 DB로 갈지 캐시·샤딩·큐가 필요한지가 첫 5분 만에 결정됩니다.",
      },
      {
        label: "STEP 02 · HLD",
        title: "개략적 설계 (High-Level Design)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "API 계약과 데이터 모델 초안을 잡고, Client → Edge/LB → 서비스 → Cache/DB/Queue가 이어지는 큰 박스 다이어그램과 핵심 플로우를 그립니다.",
        backendImpact:
          "먼저 끝단부터 끝단까지 동작하는 뼈대(MVP 아키텍처)를 합의해야 세부 논의가 산으로 가지 않습니다.",
      },
      {
        label: "STEP 03 · LLD",
        title: "상세 설계 (Low-Level Deep Dive)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "시스템의 핵심 가치를 결정짓는 1~2개 컴포넌트(예: Snowflake ID, Redis ZSet, 샤드 키, 인덱스, 동시성 제어 코드)를 깊게 파고듭니다.",
        backendImpact:
          "모든 박스를 얕게 훑는 대신 가장 까다로운 핵심 자료구조와 정합성 보장 로직을 구체적으로 증명하는 단계입니다.",
      },
      {
        label: "STEP 04 · SCALE & OPS",
        title: "병목 제거, 장애 대응 & 트레이드오프",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "SPOF 제거, Multi-AZ/Region 장애 복구, Hot Key/Shard 편중 완화, 모니터링 지표(SLI/SLO)와 향후 10배 확장 시나리오를 닫습니다.",
        backendImpact:
          "완벽한 해답이 아니라 '이 선택으로 얻은 것과 포기한 것(트레이드오프)'을 명확히 짚어 설계를 완결합니다.",
      },
    ],
    comparisonTable: {
      title: "Back-of-the-envelope 암산 치트시트 (1일 ≈ 86,400초 ≈ 10^5초)",
      headers: ["기준 수치", "빠른 근사치", "실전 용량 산정 예시"],
      rows: [
        ["1일 초(Seconds/day)", "86,400 ≈ 10^5 (10만 초)", "일 1억 요청 ÷ 10^5 ≈ 평균 1,000 QPS"],
        ["피크 계수(Peak Factor)", "평균의 2~5배 (이벤트 시 10배+)", "평균 1,000 QPS → 피크 3,000~5,000 QPS 기준 사이징"],
        ["100만 건 × 1KB", "1 GB / 10억 건 × 1KB = 1 TB", "일 1,000만 건 × 1KB = 10GB/일 → 5년 18TB"],
        ["단일 RDBMS 적정 한계", "읽기 ~수만, 쓰기 ~수천 QPS", "피크 쓰기가 1만 QPS를 넘으면 큐잉/샤딩 검토"],
        ["Redis 단일 노드 처리량", "초당 ~5만~10만 ops", "메모리 용량 + 네트워크 NIC 대역폭 함께 체크"],
      ],
    },
    kernelDeepDive: {
      title: "설계 리뷰에서 가장 많이 걸리는 용량 산정 3가지 맹점",
      lead: "숫자를 대충 계산하면 나중에 '디스크 용량은 충분한데 NIC 대역폭이 터지는' 현상을 놓치게 됩니다.",
      points: [
        {
          title: "1. 평균 QPS가 아니라 피크(Peak) QPS로 사이징하기",
          detail:
            "하루 1억 건 요청을 86,400초로 나누면 평균 ~1,150 QPS로 단일 DB도 버틸 것처럼 보입니다. 하지만 출근 시간이나 푸시 알림 직후 1시간에 트래픽의 40%가 몰리면 순간 피크는 1만 QPS를 넘깁니다. 반드시 **피크 배수(최소 3~5배, 티켓팅/푸시는 20배+)**와 복제본 여유분(N+1)을 반영해야 합니다.",
        },
        {
          title: "2. 스토리지 용량뿐 아니라 '대역폭(Bandwidth)' 계산하기",
          detail:
            "1분짜리 10MB 영상 메타데이터는 DB에 1KB만 차지해 100만 건이어도 1GB밖에 안 됩니다. 하지만 초당 1,000명이 그 10MB 영상을 스트리밍하면 `1,000 × 10MB × 8bit = 80 Gbps`의 대역폭이 터져 오리진 서버 NIC(보통 10~25Gbps)가 즉시 포화됩니다. CDN 오프로딩 근거는 스토리지가 아니라 **대역폭 계산**에서 나옵니다.",
        },
        {
          title: "3. 쓰기 증폭과 인덱스·복제 오버헤드(×3~5배)",
          detail:
            "원본 레코드 1행이 500바이트라고 1억 건을 50GB로만 잡으면 실측 시 200GB가 넘습니다. B+Tree 인덱스 3~4개, 페이지 여유율(Fill factor), WAL/Binlog 보관분, 그리고 Master+Replica 2대 복제까지 곱하면 실제 필요 디스크는 최소 **순수 데이터 크기의 3~5배**로 잡아야 안전합니다.",
        },
      ],
    },
    codeExample: {
      title: "시스템 설계 용량 산정 자동 검증 스크립트(TypeScript)",
      language: "typescript",
      code: `interface SizingInput {
  dau: number;
  actionsPerUserPerDay: number;
  readWriteRatio: number; // e.g., 10 means 10:1
  payloadBytes: number;
  peakMultiplier: number;
  retentionYears: number;
}

export function estimateCapacity(input: SizingInput) {
  const dailyTotal = input.dau * input.actionsPerUserPerDay;
  const avgQps = dailyTotal / 86_400;
  const peakQps = Math.ceil(avgQps * input.peakMultiplier);
  const peakWriteQps = Math.ceil(peakQps / (input.readWriteRatio + 1));
  const peakReadQps = peakQps - peakWriteQps;

  const dailyRawBytes = (dailyTotal / (input.readWriteRatio + 1)) * input.payloadBytes;
  // 인덱스/오버헤드/복제 계수 3.5배 반영
  const storageTb = (dailyRawBytes * 365 * input.retentionYears * 3.5) / 1e12;
  const peakEgressGbps = (peakReadQps * input.payloadBytes * 8) / 1e9;

  return { avgQps: Math.round(avgQps), peakWriteQps, peakReadQps, storageTb: +storageTb.toFixed(2), peakEgressGbps: +peakEgressGbps.toFixed(2) };
}`,
      explanation:
        "RFC나 아키텍처 제안서를 쓸 때 QPS, 쓰기/읽기 분리 수치, 인덱스·복제를 포함한 실제 스토리지(TB), 그리고 대역폭(Gbps) 4가지를 먼저 고정하면 이후 기술 선정 논쟁이 숫자 기반의 합의로 바뀝니다.",
    },
    realWorldSystems: {
      title: "요구사항 수치가 아키텍처를 바꾼 대표 사례",
      headers: ["설계 문제", "결정적 수치/제약", "아키텍처 귀결"],
      rows: [
        [
          "URL 단축기",
          "읽기:쓰기 = 100:1, 단축 URL 7자리(62^7 ≈ 3.5조)",
          "Snowflake/Counter + Base62 인코딩 + Redis 압도적 읽기 캐시",
        ],
        [
          "선착순 티켓팅",
          "1초 내 동시 50만 명 유입, 초과 예매 0건(CP)",
          "Redis 대기열 큐(ZSet)로 유입 평탄화 + 잔여 좌석 원자적 차감",
        ],
        [
          "실시간 채팅/알림",
          "동시 연결 1,000만 소켓, 메시지 순서 보장",
          "L4+L7 WebSocket 게이트웨이(Stateful) + Kafka/PubSub 메시지 라우팅",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "DAU 1,000만 명, 1인당 하루 평균 피드 조회 20회, 게시글 작성 1회(게시글 1건 평균 이미지 포함 2MB, 텍스트 메타 1KB)인 SNS를 설계할 때 피크 읽기 대역폭과 DB 쓰기 QPS를 어림계산해 보세요(피크 계수 3배).",
        hint: "메타데이터(DB)와 이미지 미디어(CDN/S3)를 분리해서 계산하는 것이 핵심입니다.",
        answer:
          "총 쓰기 1,000만 건/일 ÷ 86,400 ≈ 115 write QPS (피크 약 350 write QPS → 단일 RDBMS/작은 샤드로도 충분). 총 읽기 2억 건/일 ÷ 86,400 ≈ 2,315 read QPS (피크 약 7,000 read QPS). 만약 2MB 이미지를 오리진에서 직접 서빙하면 `7,000 × 2MB × 8bit = 112 Gbps`이므로 이미지는 반드시 S3 + CDN으로 분리하고, DB/캐시는 1KB 메타데이터만 처리하도록 설계해야 합니다.",
        backendTakeaway:
          "용량 산정 3분만 투자해도 **'쓰기는 DB로 버티지만 이미지 대역폭은 CDN이 필수'**라는 명확한 설계 근거가 나옵니다.",
      },
      {
        question:
          "시스템 설계 4단계 중 HLD(개략적 설계)를 그리자마자 세부 DB 샤딩 키나 Kafka 파티션 수부터 20분간 파고들면 왜 위험할까요?",
        hint: "전체 데이터 흐름에 대한 합의 없이 일부분만 최적화하면 어떤 일이 생길까요?",
        answer:
          "전체 요구사항을 만족하는 End-to-End 뼈대(API, 저장소, 흐름)가 완성되지 않은 상태에서 지엽적 세부 사항에 시간을 다 써버리면 정작 핵심 병목(예: 검색, 알림, 정합성)을 다루지 못한 채 설계가 미완성으로 끝납니다.",
        backendTakeaway:
          "항상 **넓고 얕은 전체 그림(HLD) → 합의된 1~2개 핵심 지점 깊게 파기(LLD) → 병목/확장 마무리** 순서로 시간을 배분하세요.",
      },
    ],
    backToChapterId: "ch5-stage5-design",
  },

  {
    slug: "slide-13-six-system-blueprints",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 13,
    imagePath: "/images/cs-slides/stage-0/slide-13.jpg",
    title: "Stage 5 핵심: 6대 실전 시스템 청사진 한눈에 보기",
    subtitle:
      "티켓팅·결제(CP), 뉴스 피드·채팅(AP/Fan-out), URL 단축기(Snowflake/Base62), 분산 Rate Limiter, 검색 자동완성·리더보드(Trie/ZSet), 미디어 스트리밍의 핵심 자료구조와 병목 비교.",
    readingMinutes: 10,
    coreQuestion:
      "대규모 시스템 설계의 대표 6대 주제는 왜 저마다 완전히 다른 자료구조와 일관성 모델(CP vs AP)을 선택하는가? 도메인 제약 조건이 아키텍처를 어떻게 지배하는지 비교해 보자.",
    conceptCards: [
      {
        label: "DOMAIN 01 · CP / CONSISTENCY",
        title: "선착순 티켓팅 · 결제 원장",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "중복 예매·이중 출금이 절대 허용되지 않으므로 대기열(ZSet/Kafka)로 트래픽을 직렬화하고, 원장(Double-entry)과 Outbox/Idempotency로 정합성을 지킵니다.",
        backendImpact:
          "순간 50만 QPS를 전부 DB `FOR UPDATE`로 밀어 넣지 않고, Redis 가상 대기열로 DB 수용량만큼만 입장시키는 유량 제어가 성패를 가릅니다.",
      },
      {
        label: "DOMAIN 02 · AP / FAN-OUT",
        title: "SNS 뉴스 피드 & 실시간 채팅",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "일반 유저 글은 팔로워 타임라인에 미리 밀어 넣고(Fan-out on Write), 팔로워 수백만 명인 유명인 글은 읽을 때 합치는(Fan-out on Read) 하이브리드 모델입니다.",
        backendImpact:
          "읽기 지연을 50ms 이내로 유지하면서도 유명인 포스팅 시 수천만 건의 캐시 쓰기 폭풍(Write Amplification)을 막아냅니다.",
      },
      {
        label: "DOMAIN 03 · ID & RANKING",
        title: "URL 단축기 & 자동완성 / 리더보드",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Snowflake(64비트 시간+노드+시퀀스)와 Base62로 충돌 없는 짧은 키를 만들고, 자동완성(Trie/Prefix 캐시)과 실시간 순위(Redis ZSet)를 특화 자료구조로 풉니다.",
        backendImpact:
          "RDBMS `ORDER BY score DESC` 대신 Skip List 기반 Redis ZSet을 쓰면 1,000만 유저 중 내 등수를 `O(log N)`(~0.1ms)에 뽑아냅니다.",
      },
      {
        label: "DOMAIN 04 · STREAMING & LIMIT",
        title: "분산 Rate Limiter & 미디어 스트리밍",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "비디오는 비동기 트랜스코딩 DAG로 HLS/DASH 세그먼트로 쪼개 CDN 엣지에 올리고, 전역 트래픽은 Redis Lua/로컬 버퍼 하이브리드로 제어합니다.",
        backendImpact:
          "거대한 바이너리와 대역폭 처리는 워커+CDN으로 오프로딩해 애플리케이션 서버가 I/O에 묶이지 않게 격리합니다.",
      },
    ],
    comparisonTable: {
      title: "6대 실전 시스템 청사진 핵심 축 비교",
      headers: ["시스템 유형", "CAP 우선순위", "핵심 자료구조 / 패턴", "가장 치명적인 병목"],
      rows: [
        [
          "1. 티켓팅 · 결제",
          "CP (정합성 최우선)",
          "가상 대기열(ZSet) + Lua 원자 차감 + Outbox + 멱등성",
          "동일 좌석/재고 행 락 경합 및 결제 타임아웃 중복",
        ],
        [
          "2. 뉴스 피드 · 채팅",
          "AP (가용성/저지연)",
          "Hybrid Fan-out + WebSocket Gateway + Partitioned Log",
          "셀럽 Fan-out 쓰기 폭주 및 핫 파티션 지연",
        ],
        [
          "3. URL 단축기",
          "AP (읽기 압도)",
          "Snowflake / Range Allocator + Base62 + 301/302 캐시",
          "분산 환경 고유 ID 충돌 및 핫 URL DB 관통",
        ],
        [
          "4. 분산 Rate Limiter",
          "AP (저지연 통과)",
          "Token Bucket + Redis Lua / Local Batch 동기화",
          "매 요청 Redis RTT 추가(2ms) 및 Redis 단일 장애",
        ],
        [
          "5. 자동완성 · 리더보드",
          "AP (수십 ms 이내)",
          "Trie(샤딩/스냅샷) + Redis Sorted Set(Skip List)",
          "키입력마다 DB 쿼리(`LIKE 'abc%'`) 시 DB 사망",
        ],
        [
          "6. 미디어 스트리밍",
          "AP (대역폭/지연)",
          "Presigned Upload + DAG 트랜스코딩 + HLS/CDN",
          "오리진 서버 대역폭 포화 및 대형 파일 서버 경유 업로드",
        ],
      ],
    },
    kernelDeepDive: {
      title: "6가지 청사진을 관통하는 3가지 설계 공통 패턴",
      lead: "도메인은 전혀 달라 보이지만, 대규모 트래픽을 길들이는 고급 아키텍처 해법은 결국 3가지 원리로 수렴합니다.",
      points: [
        {
          title: "1. 동기 경로(Hot Path)의 극단적 다이어트",
          detail:
            "사용자가 화면을 보고 기다리는 동기 경로에서는 절대 무거운 작업을 하지 않습니다. 티켓팅은 대기열 토큰 발급만, 미디어 업로드는 S3 Presigned URL 직송 후 비동기 Kafka 트랜스코딩만, 자동완성은 주기적으로 빌드된 Trie 스냅샷 메모리 조회만 수행합니다.",
        },
        {
          title: "2. 쏠림(Skew / Hot Key)에 대한 하이브리드 우회",
          detail:
            "일반 케이스에 완벽한 알고리즘도 상위 0.1%의 쏠림(유명인, 인기 URL, 인기 티켓, 대형 유저)에서 깨집니다. 뉴스 피드의 Push+Pull 하이브리드, URL 단축기의 L1 로컬 캐시, 티켓팅의 좌석 구간별 Redis 샤드 분산이 모두 같은 문제에 대한 해법입니다.",
        },
        {
          title: "3. 정합성 요구 수준에 따른 '쓰기 모델' 분리",
          detail:
            "결제·티켓팅처럼 1원/1좌석 오차가 용납 안 되는 도메인은 원장 + Outbox + 멱등성으로 무장하고, 조회수·좋아요·랭킹처럼 약간의 근사가 허용되는 도메인은 로컬 메모리에 1초 모았다가 `INCRBY`로 배치 반영해 DB 부하를 1/100로 줄입니다.",
        },
      ],
    },
    codeExample: {
      title: "분산 환경 충돌 없는 64비트 Snowflake ID & Base62 단축키 생성기(Go)",
      language: "go",
      code: `package idgen

import (
	"sync"
	"time"
)

const (
	epochMs     int64 = 1704067200000 // 2024-01-01 UTC
	workerBits        = 10            // 최대 1,024 워커 노드
	seqBits           = 12            // 밀리초당 노드별 최대 4,096개 생성
	base62Chars       = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
)

type Snowflake struct {
	mu       sync.Mutex
	lastMs   int64
	workerID int64
	seq      int64
}

func (s *Snowflake) NextID() int64 {
	s.mu.Lock()
	defer s.mu.Unlock()

	now := time.Now().UnixMilli()
	if now == s.lastMs {
		s.seq = (s.seq + 1) & ((1 << seqBits) - 1)
		if s.seq == 0 { // 1ms 내 4,096개 소진 시 다음 ms까지 대기
			for now <= s.lastMs {
				now = time.Now().UnixMilli()
			}
		}
	} else {
		s.seq = 0
	}
	s.lastMs = now
	return ((now - epochMs) << (workerBits + seqBits)) | (s.workerID << seqBits) | s.seq
}`,
      explanation:
        "중앙 DB `AUTO_INCREMENT` 경합 없이 각 서버가 1ms당 4,096개의 시간 정렬(B+Tree 친화적) 고유 ID를 생성하고, 이를 Base62로 인코딩하면 7~8자리 단축 URL이나 분산 샤드 PK로 즉시 쓸 수 있습니다.",
    },
    realWorldSystems: {
      title: "6대 청사진과 실제 프로덕션 아키텍처 매핑",
      headers: ["실제 서비스", "청사진 카테고리", "핵심 기술 선택"],
      rows: [
        [
          "인터파크 / 멜론티켓 / Ticketmaster",
          "선착순 티켓팅",
          "앞단 정적 대기열(CDN/Edge + Redis)로 유량 제어 후 좌석 선점 트랜잭션 격리",
        ],
        [
          "X(Twitter) / Instagram",
          "뉴스 피드",
          "일반 유저 Push + 셀럽 Pull 하이브리드 Fan-out 및 Redis 타임라인 캐시",
        ],
        [
          "Netflix / YouTube",
          "미디어 스트리밍",
          "Adaptive Bitrate(HLS/DASH) + Open Connect 엣지 캐시(ISP 내부 배치)",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "실시간 게임 리더보드(유저 500만 명)에서 '상위 100명 조회'와 '내 현재 순위 조회'를 RDBMS `SELECT ... ORDER BY score DESC`로 구현했다가 서버가 뻗었습니다. Redis Sorted Set(`ZSet`)으로 바꾸면 왜 순식간에 해결될까요?",
        hint: "RDBMS는 매 조회마다 정렬하거나 B+Tree 리프를 처음부터 세어야 하지만, Redis ZSet은 내부적으로 어떤 자료구조를 쓸까요?",
        answer:
          "RDBMS의 `OFFSET`이나 순위 계산(`RANK()`)은 앞선 수백만 행을 스캔해야 하므로 `O(N)` 비용이 듭니다. 반면 Redis `ZSet`은 내부적으로 **Hash Table + Skip List**를 유지하고 각 레벨 포인터에 span(건너뛴 노드 수)을 저장하므로 `ZREVRANK`와 `ZREVRANGE`를 **`O(log N)`**으로 즉시 계산합니다.",
        backendTakeaway:
          "실시간 순위, 슬라이딩 윈도우(타임스탬프 Score), 지연 큐처럼 정렬된 동적 집합에는 RDBMS 대신 **Redis ZSet**이 정답입니다.",
      },
      {
        question:
          "SNS 뉴스 피드에서 팔로워 5,000만 명을 가진 셀럽이 새 글을 올렸는데, 일반 유저와 똑같이 Fan-out on Write(Push)를 적용하면 어떤 문제가 발생할까요?",
        hint: "글 1건을 작성할 때 Redis 피드 캐시 5,000만 개를 동시에 `LPUSH`해야 합니다.",
        answer:
          "게시글 1건 때문에 5,000만 번의 쓰기가 발생하는 극심한 Write Amplification으로 큐가 수십 분간 밀리고, 팔로워들은 늦은 피드를 보게 됩니다(비활성 유령 유저 캐시까지 갱신하는 낭비 포함). 셀럽 글은 쓰기 시점에 밀어 넣지 않고, 팔로워가 피드를 열 때 셀럽의 포스트 캐시만 읽어 합치는 **Fan-out on Read(Pull) 하이브리드**가 필수입니다.",
        backendTakeaway:
          "모든 유저에게 단일 전략을 강제하지 말고, 분포의 롱테일(일반 99% vs 셀럽 1%)을 구분해 **Push + Pull 하이브리드**로 푸는 감각이 중요합니다.",
      },
    ],
    backToChapterId: "ch5-stage5-design",
  },

  {
    slug: "slide-14-mastery-tradeoffs",
    stageSlug: "stage-0-overview",
    stageTitle: "Stage 0 · Master Roadmap",
    slideNumber: 14,
    imagePath: "/images/cs-slides/stage-0/slide-14.jpg",
    title: "완주 전략: 원리 → 병목 인지 → 트레이드오프 선택",
    subtitle:
      "은탄환(Silver Bullet)은 없다. 비용, 지연 시간, 일관성, 운영 복잡도라는 4개의 다이얼 사이에서 현재 제약 조건에 맞는 최선의 결정을 내리는 아키텍처 사고법.",
    readingMinutes: 7,
    coreQuestion:
      "Stage 1부터 Stage 5까지 모든 지식을 배운 뒤, 시니어 백엔드 엔지니어와 주니어 엔지니어를 가르는 결정적 차이인 '트레이드오프 의사결정'은 실무에서 어떻게 기록되고 검증되는가?",
    conceptCards: [
      {
        label: "AXIS 01 · LATENCY VS CONSISTENCY",
        title: "지연 시간 vs 데이터 일관성",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "강한 일관성(동기 복제, 분산 락, Master 읽기)은 필연적으로 응답 지연을 높이고, 저지연(로컬 캐시, 비동기 복제)은 일시적 불일치를 감수합니다.",
        backendImpact:
          "같은 서비스 안에서도 '결제 잔액 차감'은 강한 일관성으로, '상품 조회수'는 최종적 일관성으로 구획을 나눠 다이얼을 조절합니다.",
      },
      {
        label: "AXIS 02 · COST VS AVAILABILITY",
        title: "인프라 비용 vs 고가용성",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Multi-AZ에서 Multi-Region Active-Active로 갈수록 장애 복구 시간(RTO)은 줄지만 클라우드·데이터 전송·운영 비용은 기하급수적으로 뜁니다.",
        backendImpact:
          "비즈니스의 1분 다운타임 손실액보다 리전 복제 유지비가 더 크다면 과도한 다중화를 피하고 백업 복구(RTO/RPO) 현실화에 투자해야 합니다.",
      },
      {
        label: "AXIS 03 · COMPLEXITY VS AGILITY",
        title: "아키텍처 복잡도 vs 배포 민첩성",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "MSA·Kafka·샤딩은 확장성을 주지만 디버깅, 로컬 테스트, 스키마 변경, 배포 조율 비용을 급격히 키웁니다.",
        backendImpact:
          "콘웨이의 법칙(Conway's Law)에 따라 5명짜리 팀이 15개 마이크로서비스를 운영하면 기능 개발보다 인프라 배관 수리에 시간을 다 씁니다.",
      },
      {
        label: "PRACTICE · ADR",
        title: "ADR(Architecture Decision Record) 문화",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "결정 배경(Context), 고려한 대안(Alternatives), 최종 선택과 감수한 단점(Consequences)을 1~2페이지 문서로 남겨 팀의 집단 기억을 쌓습니다.",
        backendImpact:
          "6개월 뒤 후임자가 '왜 여기엔 Redis를 안 쓰고 DB 락을 썼지?'라고 물을 때 맥락을 즉시 복원해 잘못된 리팩토링을 막습니다.",
      },
    ],
    comparisonTable: {
      title: "백엔드 아키텍처 핵심 트레이드오프 매트릭스",
      headers: ["설계 선택지", "얻는 이점(Pros)", "치르는 대가(Cons)", "재고해야 할 시점"],
      rows: [
        [
          "모놀리스 vs MSA",
          "로컬 트랜잭션, 단순 배포, 낮은 지연",
          "배포 단위 비대화, 장애 격리 약화",
          "팀 규모 30명 미만 + 명확한 도메인 경계 미성숙 시 모놀리스 유지",
        ],
        [
          "동기 RPC vs 비동기 큐(EDA)",
          "즉시 결과 반환, 단순한 제어 흐름",
          "하류 장애 시 상류 동시 마비(결합)",
          "후속 작업이 500ms 이상 걸리거나 결과 즉시 불필요 시 비동기 전환",
        ],
        [
          "RDBMS 정규화 vs NoSQL 비정규화",
          "데이터 중복 최소, 유연한 Ad-hoc 쿼리",
          "Join 비용 및 수평 쓰기 확장 한계",
          "단일 테이블 수십억 행 + 고정 패턴 조회 시 NoSQL/샤딩 검토",
        ],
        [
          "Push(캐시 선반영) vs Pull(요청 시 조회)",
          "조회 시 초저지연(O(1)) 응답",
          "쓰기 증폭 및 불필요한 미사용 캐시 적재",
          "Fan-out 대상이 수십만 이상인 핫 엔티티에는 Pull 혼합",
        ],
      ],
    },
    kernelDeepDive: {
      title: "CS 원리에서 실무 의사결정으로 이어지는 3단계 사고 습관",
      lead: "Stage 1~5의 지식을 머릿속에 박제하지 않고 실제 장애 예방과 설계 리뷰에 쓰려면 매 순간 아래 3가지를 자문해야 합니다.",
      points: [
        {
          title: "1. '그래서 아래 계층에서 무슨 일이 벌어지는가?' (Bottom-up 추적)",
          detail:
            "`@Transactional` 1줄을 붙일 때 커넥션 풀 대여 → Undo/Redo 생성 → 행/Gap 락 점유가 연상되고, HTTP 요청 1번을 날릴 때 DNS → TCP/TLS → epoll → 직렬화가 떠오르면 성능 병목의 원인을 추측이 아닌 물리적 사실로 좁힐 수 있습니다.",
        },
        {
          title: "2. '가정(Assumption)이 깨지는 경계값은 얼마인가?' (Breaking Point)",
          detail:
            "지금 설계가 초당 1,000건에서는 완벽하더라도 1만 건, 10만 건이 되면 가장 먼저 어디가 깨지는지(단일 DB 쓰기, Redis 싱글 스레드, NIC 대역폭, OOM) 미리 표시해 두면, 트래픽 성장에 맞춰 당황하지 않고 다음 카드를 꺼낼 수 있습니다.",
        },
        {
          title: "3. '가장 단순하게 시작하되, 퇴로(Evolution Path)를 막지 마라'",
          detail:
            "초기에 샤딩을 넣지 않더라도 샤드 키가 될 `tenant_id`나 `user_id`를 핵심 테이블과 API에 포함해 두고, 모놀리스로 시작하더라도 모듈 경계를 명확히 나눠두면 나중에 떼어내는 비용이 1/10로 줄어듭니다.",
        },
      ],
    },
    codeExample: {
      title: "실무 아키텍처 의사결정 기록(ADR) 표준 템플릿",
      language: "yaml",
      code: `# ADR-014: 주문 완료 후 알림·포인트 처리를 동기 REST에서 Outbox+Kafka로 전환
status: Accepted
context:
  - 블랙프라이데이 기준 주문 피크 3,500 TPS 도달 시 포인트/알림 서버 지연으로 주문 API 타임아웃 급증
  - DB 트랜잭션 내부에서 외부 HTTP 호출을 유지하면 DB 커넥션 풀(20개)이 0.5초 만에 고갈됨
decision:
  - 주문 DB 트랜잭션 내 outbox_events 테이블 적재 + Debezium CDC로 Kafka 발행
  - 포인트/알림 컨슈머는 processed_events 테이블 기반으로 멱등 처리
consequences:
  positive:
    - 주문 API p99 지연 시간 1,800ms -> 45ms 단축, 하류 장애 격리
  negative_tradeoffs:
    - 포인트 적립 반영까지 1~2초 최종적 일관성 지연 수용 필요
    - Debezium 커넥터 및 Dead Letter Queue(DLQ) 모니터링 운영 부담 추가`,
      explanation:
        "좋은 아키텍처 문서는 선택한 기술의 장점만 찬양하지 않고, **현재 어떤 병목 수치 때문에 바꿨으며 그 대가로 어떤 단점(지연 일관성, 운영 부담)을 기꺼이 수용했는지**를 투명하게 명시합니다.",
    },
    realWorldSystems: {
      title: "Stage 1~5 커리큘럼 완주 후 다음 단계로 이어지는 지도",
      headers: ["학습 단계", "핵심 질문", "확보하게 되는 엔지니어링 무기"],
      rows: [
        [
          "Stage 1 · Hardware & OS",
          "왜 메모리·스레드·락은 공짜가 아닌가?",
          "OOMKilled 진단, JVM/스레드 풀 사이징, Lock/CAS 동시성 버그 차단",
        ],
        [
          "Stage 2 · Network & I/O",
          "수만 동시 연결과 RTT 지연은 어떻게 줄이는가?",
          "TCP/TLS 튜닝, 502/TIME_WAIT 해결, epoll·Virtual Thread 적용",
        ],
        [
          "Stage 3 · Database Internals",
          "디스크·인덱스·복제·샤딩의 물리적 한계는?",
          "인덱스/Gap Lock 튜닝, Replication Lag 대응, 샤드 키 설계",
        ],
        [
          "Stage 4 & 5 · Distributed & Design",
          "부분 실패를 견디며 1,000만 유저 시스템을 어떻게 조립할까?",
          "Multi-tier 캐시, Outbox/Saga, 서킷 브레이커, 4단계 시스템 설계 역량",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "신규 이커머스 서비스를 4명의 백엔드 개발자가 3개월 안에 런칭해야 합니다. '나중에 트래픽이 커질 수 있으니 처음부터 8개 마이크로서비스 + Kafka + Redis Cluster로 구축하자'는 제안에 어떻게 합리적으로 반론하시겠습니까?",
        hint: "Stage 0에서 배운 병목 이동과 콘웨이의 법칙, 그리고 향후 확장 퇴로(Evolution Path)를 함께 제시해 보세요.",
        answer:
          "초기 런칭 단계의 핵심 병목은 CPU/DB I/O가 아니라 **제품 검증 속도와 팀의 운영 역량**입니다. 4명이 8개 MSA와 분산 인프라를 띄우면 분산 추적·로컬 실행·이중 쓰기 정합성 해결에 개발 시간의 절반 이상을 쓰게 됩니다. 대신 도메인 경계가 나뉜 **모듈러 모놀리스 + 단일 RDBMS(인덱스·트랜잭션 최적화) + 필요 시 단건 캐시**로 빠르게 출시하되, 도메인 간 직접 DB Join을 피하고 인터페이스/이벤트 경계를 깔끔히 유지해 훗날 분리 비용만 낮춰두는 것이 최선입니다.",
        backendTakeaway:
          "진정한 시니어 설계는 '가장 화려한 분산 스택을 까는 것'이 아니라 **'현재 팀과 트래픽에 맞는 가장 단순한 구조에서 점진적 진화 경로를 여는 것'**입니다.",
      },
      {
        question:
          "Stage 1(OS/캐시) → Stage 2(네트워크/I/O) → Stage 3(DB) → Stage 4(캐시/EDA/회복탄력성)가 하나의 인과 사슬로 이어진다는 말을 한 문장으로 요약한다면 어떻게 설명할 수 있을까요?",
        hint: "디스크/네트워크의 물리적 지연과 단일 노드의 한계가 각 계층의 해법을 어떻게 호출했는지 연결해 보세요.",
        answer:
          "디스크와 네트워크의 압도적 지연 격차(Stage 1)를 넘기 위해 논블로킹 I/O와 프로토콜 최적화(Stage 2)로 동시성을 열면 부하가 영속 계층(Stage 3)에 집중되고, 결국 그 DB의 물리적 한계와 부분 실패를 분산 캐시·비동기 이벤트·회복 탄력성(Stage 4)으로 감싸 대규모 실전 시스템(Stage 5)을 완성하는 인과 사슬입니다.",
        backendTakeaway:
          "이제 Stage 1 첫 번째 챕터부터 각 계층의 원리와 실전 장애 해법을 깊이 있게 정복할 차례입니다.",
      },
    ],
    backToChapterId: "ch5-stage5-design",
  },
];
