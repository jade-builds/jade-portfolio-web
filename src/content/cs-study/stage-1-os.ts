import type { CsStudyArticle } from "./types";

export const stage1OsStudy: CsStudyArticle = {
  slug: "stage-1-os",
  episodeNumber: "01 / 06",
  stageLabel: "Stage 1 · Hardware & OS",
  title: "백엔드 성능의 뼈대: OS와 컴퓨터 구조",
  subtitle:
    "CPU 캐시와 컨텍스트 스위칭부터 가상 메모리, 동시성 제어, 데드락까지 — 고성능 시스템 설계의 하부 원리를 시각적으로 해부한다.",
  readingMinutes: 14,
  hook: "Redis를 왜 붙이는지, 스레드 풀 크기를 왜 무작정 키우면 안 되는지, 컨테이너가 왜 갑자기 OOMKilled로 죽는지. 이 질문들의 답은 애플리케이션 코드가 아니라 그 아래에서 돌아가는 CPU 캐시와 운영체제 커널에 있습니다.",
  learningGoals: [
    "L1 캐시(0.5ns)와 디스크 I/O(10~150ms) 사이의 3,000만 배 격차를 물리적 거리 감각으로 설명할 수 있다.",
    "False Sharing, 컨텍스트 스위칭, TLB 미스, OOM Killer가 실제 백엔드 지연과 장애로 이어지는 경로를 짚어낼 수 있다.",
    "Mutex · Semaphore · CAS의 차이와 데드락 4조건 중 실무에서 가장 먼저 끊어야 할 고리를 선택할 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/cs-slides/stage-1/slide-01.jpg",
    alt: "하드웨어(CPU·캐시·DRAM), 커널/OS(페이지 테이블·MMU·시스템 콜), 런타임/동시성(스레드 풀·소켓), 분산 시스템(노드·분산 캐시)으로 이어지는 4계층 백엔드 아키텍처 청사진",
    caption:
      "SLIDE 01 · Base Hardware → Kernel/OS → Runtime & Concurrency → Distributed System 계층 구조",
  },
  chapters: [
    {
      id: "ch1-latency-cache",
      number: "01",
      title: "속도의 물리학 — 지연 시간 격차와 캐시 계층",
      lead: "백엔드 성능 최적화의 출발점은 ‘어디에서 시간이 새고 있는가’를 숫자와 물리적 거리로 체감하는 것입니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 2,
          imagePath: "/images/cs-slides/stage-1/slide-02.jpg",
          title: "지연 시간의 물리적 거리 비유 (Latency Matrix)",
          detailSlug: "slide-02-latency-matrix",
          caption:
            "L1 캐시(0.5ns)를 책상 위 1m라고 두면, RAM(100ns)은 200m 밖이고 네트워크·디스크 I/O(10~150ms)는 다른 도시나 다른 나라까지 다녀오는 거리입니다.",
          keyInsight:
            "디스크 I/O는 L1 캐시보다 최대 30,000,000배 느립니다. 캐시를 이해하는 것이 백엔드 성능의 시작입니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "나노초(ns)와 밀리초(ms)는 글자로 보면 한 글자 차이지만, CPU 입장에서는 아예 다른 시간 축입니다. L1 캐시에서 데이터를 꺼내는 데 **0.5ns**가 걸린다면, 메인 메모리(RAM)는 **100ns**, 디스크나 네트워크 I/O는 **10ms~150ms**가 걸립니다.",
            "비율로 환산하면 디스크 I/O 한 번은 L1 캐시 접근보다 **약 3,000만 배** 느립니다. 우리가 아무리 Java나 Go 코드에서 `if` 문 몇 줄을 줄여봐야, 불필요한 DB 쿼리 한 번이나 네트워크 왕복 한 번을 막지 못하면 전체 응답 시간은 전혀 줄지 않는 이유가 여기에 있습니다.",
          ],
        },
        {
          type: "lab",
          kind: "cache-latency",
        },
        {
          type: "slide",
          slideNumber: 3,
          imagePath: "/images/cs-slides/stage-1/slide-03.jpg",
          title: "메모리 계층 구조와 시간적·공간적 지역성",
          detailSlug: "slide-03-memory-hierarchy-locality",
          caption:
            "속도가 빠를수록 비싸고 용량이 작습니다. CPU는 RAM과의 속도 차이(Memory Wall)를 메우기 위해 시간적·공간적 지역성으로 캐시 히트율을 끌어올립니다.",
          keyInsight:
            "Memory Wall 돌파: CPU 속도와 RAM 속도의 격차는 L1/L2/L3 캐시 히트율로 상쇄합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "CPU 연산 속도는 수십 년간 폭발적으로 빨라졌지만 RAM 접근 속도는 그만큼 따라오지 못했습니다. 이 간극을 **메모리 벽(Memory Wall)**이라고 부릅니다. 하드웨어는 이를 두 가지 경험 법칙으로 돌파합니다.",
            "**시간적 지역성(Temporal Locality)**은 방금 읽은 변수를 루프 안에서 곧 다시 읽는다는 성질이고, **공간적 지역성(Spatial Locality)**은 `A[0]`을 읽으면 바로 옆에 있는 `A[1]`, `A[2]`도 곧 읽을 가능성이 높다는 성질입니다. 그래서 CPU는 메모리를 1바이트씩 가져오지 않고, 인접 데이터를 **64바이트 캐시 라인(Cache Line)** 단위로 한꺼번에 퍼 올립니다.",
          ],
        },
        {
          type: "callout",
          variant: "friction",
          title: "여기서 생기는 뜻밖의 병목: 거짓 공유(False Sharing)",
          body: "공간적 지역성 덕분에 64바이트씩 묶어 오는 건 보통 이득입니다. 그런데 멀티코어 환경에서 서로 다른 두 스레드가 각자 독립적인 변수를 수정하더라도, 두 변수가 메모리상 나란히 붙어 같은 64바이트 캐시 라인에 들어가면 문제가 터집니다.",
        },
        {
          type: "slide",
          slideNumber: 4,
          imagePath: "/images/cs-slides/stage-1/slide-04.jpg",
          title: "거짓 공유(False Sharing) 현상과 Padding 최적화",
          detailSlug: "slide-04-false-sharing-padding",
          caption:
            "Core 1이 변수 X를 고치면 같은 64바이트 캐시 라인에 묶인 변수 Y까지 무효화(Invalidation)됩니다. 두 변수 사이에 Padding을 넣어 캐시 라인을 떼어내면 코어별 Lock-free 쓰기가 가능해집니다.",
          keyInsight:
            "캐시 라인(64바이트)에 서로 다른 스레드의 쓰기 변수가 묶이면 캐시 무효화 폭풍으로 동시성 병목이 발생합니다.",
        },
        {
          type: "code",
          title: "공간적 지역성(Row-major vs Column-major)과 캐시 라인 패딩",
          language: "java",
          code: `// 1) 공간적 지역성: 연속 메모리 순회 vs 도약 순회
// row-major 순회는 64B 캐시 라인에 담긴 인접 원소를 그대로 재사용한다.
long sumRowMajor(int[][] grid) {
    long sum = 0;
    for (int r = 0; r < grid.length; r++) {
        for (int c = 0; c < grid[r].length; c++) {
            sum += grid[r][c]; // 캐시 히트율 높음
        }
    }
    return sum;
}

// 2) False Sharing 회피: 서로 다른 스레드가 갱신하는 카운터 분리
// @jdk.internal.vm.annotation.Contended (JVM 옵션: -XX:-RestrictContended)
// 또는 수동 56바이트 패딩으로 64바이트 캐시 라인을 물리적으로 분리한다.
final class PaddedCounter {
    volatile long value = 0L; // 8 bytes
    long p1, p2, p3, p4, p5, p6, p7; // 56 bytes padding -> 총 64 bytes
}`,
          explanation:
            "배열을 세로(Column-major)로 점프하며 읽으면 매 접근마다 새 캐시 라인을 퍼 와야 해서 수 배 이상 느려집니다. 고성능 링 버퍼(LMAX Disruptor)나 동시성 카운터(`LongAdder`)가 내부적으로 패딩을 두는 이유도 같은 원리입니다.",
        },
      ],
      thinkFirst: {
        question:
          "초당 수십만 건의 메트릭을 집계하는 서버에서 8개 워커 스레드가 각자 자기 전용 `long[] counters = new long[8]` 슬롯에만 `++` 연산을 합니다. 락(Lock)을 전혀 안 걸었는데도 코어 수가 늘어날수록 오히려 속도가 떨어지는 이유는 무엇일까요?",
        hint: "`long` 1개는 8바이트입니다. 배열 원소 8개가 차지하는 총 크기를 계산해 보세요.",
        answer:
          "`long` 8개(64바이트)가 정확히 하나의 64바이트 캐시 라인에 나란히 들어갑니다. 서로 다른 인덱스를 건드려도 하드웨어 입장에서는 같은 캐시 라인을 수정하는 셈이라, 한 코어가 쓸 때마다 다른 코어의 캐시 라인이 전부 무효화(Cache Invalidation)되는 False Sharing이 발생합니다.",
        backendTakeaway:
          "고빈도 카운터는 Java의 `LongAdder`처럼 내부 셀을 패딩해 분산시키거나, 스레드 로컬(ThreadLocal) 버퍼에 모았다가 주기적으로 합산해야 합니다.",
      },
    },
    {
      id: "ch2-process-thread",
      number: "02",
      title: "실행의 단위 — 프로세스, 스레드, 컨텍스트 스위칭",
      lead: "메모리를 어떻게 격리하고 실행 흐름을 어떻게 나눌지에 따라 서버의 동시 처리량과 오버헤드가 갈립니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 5,
          imagePath: "/images/cs-slides/stage-1/slide-05.jpg",
          title: "프로세스 vs 스레드: 메모리 격리와 자원 공유",
          detailSlug: "slide-05-process-vs-thread",
          caption:
            "프로세스는 Code·Data·Heap을 완전히 격리해 PCB로 관리하고, 스레드는 프로세스 내부에서 이 영역을 공유하면서 각자 Stack과 TCB만 따로 가집니다.",
          keyInsight:
            "프로세스는 완전한 메모리 격리(Isolation)로 자원 할당의 단위가 되고, 스레드는 메모리 공유로 경량화된 실행 흐름을 만듭니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "프로세스는 운영체제로부터 독립된 가상 주소 공간을 할당받는 **자원 격리의 단위**입니다. 한 프로세스가 죽어도 다른 프로세스의 메모리를 망가뜨리지 않습니다. 대신 프로세스끼리 데이터를 주고받으려면 파이프, 소켓, 공유 메모리 같은 IPC(Inter-Process Communication) 비용을 치러야 합니다.",
            "반면 스레드는 한 프로세스 안에서 **Code, Data, Heap을 공유**하고, 함수 호출 흐름을 유지할 최소한의 공간인 **Stack과 레지스터 상태(TCB)**만 따로 가집니다. 별도 IPC 없이 힙 객체를 바로 공유할 수 있어 빠르지만, 반대로 여러 스레드가 같은 힙 변수를 동시에 건드릴 때 데이터 오염 위험을 떠안게 됩니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 6,
          imagePath: "/images/cs-slides/stage-1/slide-06.jpg",
          title: "스레드 컨텍스트 스위칭(Context Switching)의 숨은 비용",
          detailSlug: "slide-06-context-switching",
          caption:
            "User Mode에서 Kernel Mode로 전환해 기존 스레드의 레지스터/TCB를 저장하고 새 스레드 상태를 복원합니다. 이때 더 아픈 비용은 CPU 캐시 오염과 TLB Flush입니다.",
          keyInsight:
            "컨텍스트 스위칭은 단순 레지스터 저장/복원뿐 아니라 CPU 캐시 초기화로 인한 성능 저하를 동반합니다.",
        },
        {
          type: "table",
          title: "워크로드 성격에 따른 스레드 풀(Thread Pool) 산정 기준",
          headers: ["구분", "CPU Bound 작업", "I/O Bound 작업"],
          rows: [
            [
              "특징",
              "암호화, 이미지 인코딩, 대량 수치 연산처럼 CPU가 쉴 새 없이 계산",
              "DB 쿼리, 외부 API 호출처럼 응답을 기다리며 스레드가 대기(Wait)",
            ],
            [
              "병목 지점",
              "CPU 코어 수 자체. 대기 시간이 거의 없음",
              "네트워크·디스크 대기 시간. CPU는 노는 시간이 많음",
            ],
            [
              "스레드 풀 권장 크기",
              "CPU 코어 수 또는 코어 수 + 1 (컨텍스트 스위칭 최소화)",
              "코어 수 × (1 + 대기 시간 / 서비스 시간) 형태로 넉넉하게 산정",
            ],
            [
              "대안 아키텍처",
              "병렬 스트림, 코어 단위 샤딩",
              "Non-blocking I/O, Event Loop(Netty/Node), Virtual Thread",
            ],
          ],
        },
        {
          type: "callout",
          variant: "backend-tip",
          title: "실무 팁: CPU Bound 작업에 스레드 200개를 주면 더 느려진다",
          body: "4코어 서버에서 CPU를 100% 쓰는 연산을 스레드 200개로 돌리면, 4개만 일하고 196개는 OS 스케줄러의 타임 슬라이스를 기다리며 계속 컨텍스트 스위칭을 일으킵니다. 레지스터 저장/복원 비용에 더해 따뜻하게 데워둔 L1/L2 캐시가 계속 식어버리기 때문에 처리량이 오히려 급락합니다.",
        },
      ],
      thinkFirst: {
        question:
          "결제 API 서버(4 vCPU)가 외부 PG사 API 응답을 평균 180ms 기다리고, 자체 CPU 연산은 20ms만 씁니다. 스레드 풀을 코어 수와 똑같이 4개로 두면 어떤 일이 벌어질까요?",
        hint: "180ms 동안 CPU가 무엇을 하고 있을지 생각해 보세요.",
        answer:
          "요청이 4개만 동시에 들어와도 스레드 4개가 모두 PG사 응답을 기다리며 블로킹됩니다. 그 180ms 동안 CPU 사용률은 약 10%(20 / 200) 수준으로 노는데도 5번째 요청부터는 큐에서 대기해야 합니다. 이런 I/O Bound 환경에서는 스레드 풀을 늘리거나(예: 4 × (1 + 180/20) = 40) 논블로킹/가상 스레드로 전환해야 CPU를 놀리지 않습니다.",
        backendTakeaway:
          "Tomcat 기본 `max-threads`가 200인 이유는 웹 백엔드가 전형적인 I/O Bound 워크로드이기 때문입니다. 반대로 배치·인코딩 워커는 코어 수에 바짝 맞춰야 합니다.",
      },
    },
    {
      id: "ch3-virtual-memory-oom",
      number: "03",
      title: "메모리의 환상과 한계 — 가상 메모리, TLB, OOM & GC",
      lead: "OS는 모든 프로세스에 거대한 전용 메모리가 있는 것처럼 속이지만, 물리 RAM이 한계에 닿는 순간 가혹한 대가를 치릅니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 7,
          imagePath: "/images/cs-slides/stage-1/slide-07.jpg",
          title: "가상 메모리 주소 변환: TLB Fast Path vs Page Table Walk",
          detailSlug: "slide-07-virtual-memory-tlb",
          caption:
            "가상 주소를 물리 주소로 바꿀 때 CPU 내장 캐시인 TLB에 적중하면 즉시 매핑되지만, 미스가 나면 RAM의 페이지 테이블을 한 번 더 거치며 속도가 떨어집니다.",
          keyInsight:
            "TLB 히트율이 대용량 트래픽 백엔드 애플리케이션의 실제 메모리 접근 속도를 좌우합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "애플리케이션이 다루는 주소는 모두 **가상 주소(Virtual Address)**입니다. CPU 내부의 MMU(Memory Management Unit)가 페이지 테이블을 참조해 실제 RAM의 **물리 주소(Physical Address)**로 번역해 줍니다. 덕분에 프로세스마다 서로 주소가 겹치지 않고 안전하게 격리됩니다.",
            "문제는 페이지 테이블 자체도 RAM에 있다는 점입니다. 매번 RAM에 있는 페이지 테이블을 먼저 읽고(1차 RAM 접근) 그다음 실제 데이터를 읽으면(2차 RAM 접근) 메모리 지연이 두 배로 뜁니다. 그래서 CPU는 최근 번역 결과를 **TLB(Translation Lookaside Buffer)**라는 초고속 하드웨어 캐시에 담아 둡니다. 대용량 메모리를 랜덤하게 훑는 워크로드에서 **TLB 히트율**이 떨어지면 애플리케이션이 이유 없이 느려지는 현상이 나타납니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 8,
          imagePath: "/images/cs-slides/stage-1/slide-08.jpg",
          title: "메모리 한계 도달과 시스템 임팩트: OOM Killer & GC Stop-the-world",
          detailSlug: "slide-08-oom-killer-gc-stw",
          caption:
            "메모리 사용량이 한계선에 닿으면 OS 레벨에서는 커널의 OOM Killer가 프로세스를 강제 종료하고, 런타임 레벨에서는 GC Stop-the-world가 모든 워커 스레드를 멈춥니다.",
          keyInsight:
            "메모리 압박은 스와핑(Swapping) I/O 지연 → GC Freeze → OOM 강제 종료(Exit Code 137)로 이어집니다.",
        },
        {
          type: "callout",
          variant: "backend-tip",
          title: "컨테이너 환경에서 자주 터지는 실수: `-Xmx`를 컨테이너 Limit과 같게 잡지 마라",
          body: "Kubernetes 파드 메모리 Limit이 2GiB인데 JVM `-Xmx`를 2GiB로 설정하면, Heap 외에 Metaspace·Thread Stack·Direct Buffer·Native 메모리가 합쳐져 총 RSS가 2GiB를 넘습니다. 그러면 애플리케이션이 GC를 돌리기도 전에 리눅스 커널(cgroup OOM Killer)이 파드를 `SIGKILL(Exit 137)`로 즉시 사살합니다. 보통 컨테이너 Limit의 70~75% 선에서 `-Xmx`를 잡는 이유입니다.",
        },
      ],
      thinkFirst: {
        question:
          "같은 8GB 서버에서 어떤 서비스는 메모리가 95%에 달했을 때 요청 응답 시간(p99)이 수 초씩 튀며 버벅거리고, 다른 서비스는 갑자기 프로세스가 흔적도 없이 종료되었습니다. 두 현상의 메커니즘 차이는 무엇일까요?",
        hint: "OS의 Swap 활성화 여부와 JVM/커널의 개입 시점을 나눠서 떠올려 보세요.",
        answer:
          "응답이 수 초씩 튄 서비스는 **GC Stop-the-world**(Heap이 꽉 차 Full GC가 빈번해지며 워커 스레드가 일시 정지)나 **OS 스와핑**(부족한 RAM 대신 느린 디스크를 메모리처럼 쓰면서 페이지 폴트 I/O 급증)이 발생한 것입니다. 반면 흔적 없이 죽은 서비스는 Swap이 꺼진 컨테이너 환경 등에서 메모리 한계선을 넘어 커널의 **OOM Killer**가 강제 종료(`SIGKILL`)한 결과입니다.",
        backendTakeaway:
          "운영 서버에서는 예측 불가능한 지연(스와핑)을 막기 위해 Swap을 끄고, 대신 JVM Heap 여유분과 OOM 알림·오토스케일링 임계치를 보수적으로 잡습니다.",
      },
    },
    {
      id: "ch4-concurrency-deadlock",
      number: "04",
      title: "동시성의 함정과 방어 — Race Condition, 락 전략, 데드락",
      lead: "스레드가 메모리를 공유하면 빨라지지만, 통제 없이 동시에 쓰기 시작하면 데이터가 조용히 깨지거나 시스템 전체가 멈춥니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 9,
          imagePath: "/images/cs-slides/stage-1/slide-09.jpg",
          title: "동시성 제어의 본질: Race Condition과 임계 구역 오염",
          detailSlug: "slide-09-race-condition-critical-section",
          caption:
            "여러 스레드가 임계 구역(Critical Section)에 동시에 진입해 값을 읽고-수정하고-쓰는 순서가 뒤섞이면 예상값 100 대신 91 같은 엉뚱한 값이 남습니다.",
          keyInsight:
            "통제 장치 없이 여러 실행 흐름이 공유 자원에 접근하면 데이터 무결성이 훼손됩니다. 임계 구역 보호가 필수입니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "코드에서 `count++`는 한 줄이지만 CPU 명령어로는 **① 메모리에서 값 읽기(Load) → ② 1 더하기(Add) → ③ 메모리에 다시 쓰기(Store)** 세 단계로 쪼개집니다. Thread 1과 Thread 2가 동시에 `100`을 읽고 각각 `101`을 덮어쓰면, 두 번 더했는데 결과는 `101`이 됩니다. 이것이 **경쟁 상태(Race Condition)**입니다.",
            "이 임계 구역(Critical Section)을 지키는 방식은 크게 **블로킹(Mutex, Semaphore)**과 **논블로킹 원자 연산(CAS)**으로 나뉩니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 10,
          imagePath: "/images/cs-slides/stage-1/slide-10.jpg",
          title: "동시성 제어 기법 비교: Mutex vs Semaphore vs CAS",
          detailSlug: "slide-10-mutex-semaphore-cas",
          caption:
            "Mutex는 1개 스레드만 허용하고, Semaphore는 N개까지 신호량으로 제어하며, CAS는 락 없이 하드웨어 원자적 연산으로 충돌 시 재시도합니다.",
          keyInsight:
            "상황에 맞는 동시성 제어 도구를 골라야 불필요한 블로킹 병목을 줄이고 처리량을 높일 수 있습니다.",
        },
        {
          type: "lab",
          kind: "concurrency-deadlock",
        },
        {
          type: "slide",
          slideNumber: 11,
          imagePath: "/images/cs-slides/stage-1/slide-11.jpg",
          title: "데드락(Deadlock) 예방 전략: 4가지 필요 조건의 타파",
          detailSlug: "slide-11-deadlock-prevention",
          caption:
            "상호배제, 점유대기, 비선점, 순환대기 4가지가 모두 겹칠 때 교착 상태가 발생합니다. 백엔드 실무에서는 락 타임아웃과 자원 접근 순서 강제화로 순환대기를 끊는 것이 가장 현실적입니다.",
          keyInsight:
            "데드락 4조건 중 순환대기(Circular Wait)를 끊는 것이 백엔드 엔지니어링에서 가장 실용적인 해법입니다.",
        },
        {
          type: "code",
          title: "순환대기(Circular Wait)를 원천 차단하는 계좌 이체 락 순서 강제화",
          language: "java",
          code: `// 잘못된 예: A->B 이체와 B->A 이체가 동시에 들어오면 서로 상대 락을 기다리며 데드락
// 해결책: 항상 계좌 ID 오름차순으로 락을 획득해 순환대기 고리를 끊는다.
void transfer(Account from, Account to, long amount) {
    Account first  = from.id() < to.id() ? from : to;
    Account second = from.id() < to.id() ? to   : from;

    synchronized (first) {
        synchronized (second) {
            from.withdraw(amount);
            to.deposit(amount);
        }
    }
}`,
          explanation:
            "DB 트랜잭션에서도 마찬가지입니다. 여러 테이블이나 여러 Row를 `SELECT ... FOR UPDATE`로 잠글 때 서비스마다 잠그는 순서를 통일하지 않으면 데드락이 간헐적으로 터집니다. 여기에 락 획득 타임아웃(`tryLock(timeout)` / `innodb_lock_wait_timeout`)을 함께 걸어 방어선을 이중화합니다.",
        },
      ],
      thinkFirst: {
        question:
          "초당 5,000건의 좋아요 카운트를 올리는 기능에 Mutex(비관적 락) 대신 CAS(낙관적 락)를 썼는데, 인기 게시물 하나에 트래픽이 몰리자 오히려 CPU 사용률이 100%로 치솟았습니다. 왜 이런 일이 생겼을까요?",
        hint: "Slide 04와 Slide 10에서 설명한 CAS의 동작 방식(충돌 시 행동)을 떠올려 보세요.",
        answer:
          "CAS는 락을 잡지 않는 대신 값이 바뀌어 실패하면 **루프를 돌며 성공할 때까지 재시도(Spin/Retry)**합니다. 경합(Contention)이 낮은 평소에는 컨텍스트 스위칭이 없어 압도적으로 빠르지만, 하나의 키에 수천 개 스레드가 동시에 몰리면 1개만 성공하고 나머지가 전부 재시도 루프를 돌며 CPU를 태우게 됩니다.",
        backendTakeaway:
          "CAS/낙관적 락은 **충돌이 드문 환경**에 최적입니다. 한 자원에 쓰기 경합이 극심할 때는 Mutex로 줄을 세우거나, Redis/Kafka 버퍼링·샤딩(카운터 분산)으로 경합 자체를 흩어야 합니다.",
      },
    },
    {
      id: "ch5-synthesis-mapping",
      number: "05",
      title: "하부 원리 → 백엔드 아키텍처 실무 매핑",
      lead: "결국 OS와 하드웨어의 제약은 고수준 백엔드 아키텍처의 설계 패턴으로 그대로 번역됩니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 12,
          imagePath: "/images/cs-slides/stage-1/slide-12.jpg",
          title: "하드웨어/OS 로우레벨 원리와 백엔드 아키텍처 1:1 매핑",
          detailSlug: "slide-12-hardware-os-backend-mapping",
          caption:
            "CPU 캐시 지역성 → Redis 인메모리 캐싱, 컨텍스트 스위칭 → 커넥션 풀·Event-driven I/O, 가상 메모리·OOM → JVM 힙·컨테이너 Limit, CAS·Mutex → DB 낙관적 락·Redis 분산 락으로 연결됩니다.",
          keyInsight:
            "하부 구조(OS)의 한계를 정확히 이해할 때, 비로소 견고하고 확장 가능한 상단 아키텍처를 설계할 수 있습니다.",
        },
        {
          type: "table",
          title: "Stage 1 핵심 매핑 매트릭스",
          headers: ["로우레벨 원리 (OS/하드웨어)", "병목 및 제약 조건", "백엔드 아키텍처 해법"],
          rows: [
            [
              "CPU 캐시 지역성 (L1/L2/L3)",
              "디스크 I/O는 L1 캐시보다 3,000만 배 느림",
              "Redis 인메모리 캐싱, Look-Aside / Write-Back으로 DB 디스크 I/O 회피",
            ],
            [
              "스레드 & 컨텍스트 스위칭",
              "스레드 과다 생성 시 캐시 오염·TLB Flush 급증",
              "DB 커넥션 풀 크기 최적화, Netty/Nginx 같은 Event-driven 논블로킹 I/O",
            ],
            [
              "가상 메모리 & OOM Killer",
              "메모리 고갈 시 스와핑·GC STW·커널 강제 종료",
              "JVM `-Xmx`와 K8s 컨테이너 Memory Limit 분리 산정, Heap 덤프/GC 튜닝",
            ],
            [
              "CAS & Mutex / 데드락 예방",
              "동시 쓰기 시 Race Condition 또는 순환대기 교착",
              "DB 낙관적 락(Version) vs 비관적 락 선택, Redis `SET NX` + TTL 분산 락",
            ],
          ],
        },
      ],
      thinkFirst: {
        question:
          "Stage 1에서 배운 관점으로 볼 때, 다음 단계(Stage 2: 네트워크와 I/O)에서는 왜 Blocking I/O 모델에서 `epoll/kqueue` 기반 Event-driven(Non-blocking) 모델로 넘어가야만 했을까요?",
        hint: "스레드 1만 개를 만들었을 때 발생하는 메모리(Stack)와 컨텍스트 스위칭 비용을 연결해 보세요.",
        answer:
          "클라이언트 연결 1만 개(C10K)마다 스레드를 1개씩 붙이면 스레드 스택 메모리만 수 GB가 소모되고, OS 스케줄러가 수만 개 스레드를 번갈아 깨우는 데 CPU를 다 써버립니다. 커널의 `epoll/kqueue`로 소수의 스레드만 돌리면서 준비된 소켓 이벤트만 처리하면 컨텍스트 스위칭 없이 수만 연결을 버틸 수 있습니다.",
        backendTakeaway:
          "Stage 2에서는 바로 이 연결 지연(HTTP/1.1 → HTTP/2 → HTTP/3)과 커널 I/O 멀티플렉싱(`epoll/kqueue`)을 파고듭니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "audit-1",
      prompt:
        "L1 캐시(0.5ns), RAM(100ns), 디스크/네트워크 I/O(10~150ms)의 격차와 물리적 거리 비유를 막힘없이 말할 수 있는가?",
      checkHint: "1m(책상) → 200m → 타 도시/국가, 최대 약 3,000만 배 차이",
    },
    {
      id: "audit-2",
      prompt:
        "False Sharing이 왜 락 없이도 멀티스레드 성능을 망가뜨리는지 64바이트 캐시 라인 단위로 설명할 수 있는가?",
      checkHint: "독립 변수라도 같은 64B 캐시 라인에 있으면 캐시 무효화 폭풍 발생 → Padding으로 분리",
    },
    {
      id: "audit-3",
      prompt:
        "CPU Bound와 I/O Bound 작업의 스레드 풀 산정 기준이 왜 정반대인지 컨텍스트 스위칭 비용과 연결해 설명할 수 있는가?",
      checkHint: "CPU Bound는 코어 수(+1), I/O Bound는 대기 비율만큼 늘리거나 Non-blocking 사용",
    },
    {
      id: "audit-4",
      prompt:
        "컨테이너 환경에서 JVM `-Xmx`를 Limit과 100% 같게 잡으면 왜 Exit Code 137(OOMKilled)이 터지는지 설명할 수 있는가?",
      checkHint: "Heap 외 Native/Metaspace/Stack 메모리가 합산되어 cgroup Limit 초과",
    },
    {
      id: "audit-5",
      prompt:
        "Mutex · Semaphore · CAS의 트레이드오프와, 데드락 4조건 중 실무에서 가장 먼저 끊는 고리를 댈 수 있는가?",
      checkHint: "CAS는 고경합 시 재시도 루프로 CPU 급등 / 데드락은 락 순서 통일 + 타임아웃으로 순환대기 차단",
    },
  ],
};
