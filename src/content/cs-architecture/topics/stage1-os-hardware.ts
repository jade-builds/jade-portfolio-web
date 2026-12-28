import type { CsTopicDetail } from "@/content/cs-architecture/types";

export const STAGE1_CS_TOPICS: CsTopicDetail[] = [
  {
    slug: "cs-cpu-memory-cache-hierarchy",
    stageId: "stage1-os-hardware",
    code: "CS-01",
    title: "CPU 실행 사이클, 메모리 계층(L1/L2/L3·RAM)과 캐시 지역성",
    subtitle:
      "L1/L2/L3·RAM·SSD 사이의 수천만 배 지연 격차를 64B 캐시 라인과 지역성으로 메우고 False Sharing을 차단하는 원리",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    keyTerms: [
      {
        term: "64B Cache Line",
        shortDef:
          "CPU가 RAM에서 데이터를 가져올 때 1바이트씩 읽지 않고 인접한 64바이트를 한 묶음으로 L1/L2 캐시에 적재하는 최소 전송 단위입니다.",
      },
      {
        term: "Spatial / Temporal Locality",
        shortDef:
          "방금 쓴 데이터를 곧 다시 쓰는 **시간 지역성**과 인접 주소를 연달아 읽는 **공간 지역성**을 말하며 캐시 적중률을 결정합니다.",
      },
      {
        term: "MESI Protocol",
        shortDef:
          "멀티코어의 개별 L1/L2 캐시가 서로 다른 값을 보지 않도록 각 캐시 라인 상태를 `Modified`·`Exclusive`·`Shared`·`Invalid`로 동기화하는 하드웨어 규칙입니다.",
      },
      {
        term: "False Sharing",
        shortDef:
          "서로 다른 스레드가 독립된 변수를 고치는데도 두 변수가 같은 64B 캐시 라인에 놓여 코어 간 캐시 무효화가 반복되는 병목입니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "첫 편입니다. 서버 성능을 갉아먹는 병목의 출발점은 코드 로직 이전에 CPU 코어와 메인 메모리, 디스크 사이의 수천만 배 물리 지연 격차에 있습니다.",
      toNext:
        "단일 코어가 캐시 라인과 지역성으로 메모리 병목을 숨기는 원리를 봤습니다. 하지만 서버에는 수백 개의 요청이 동시에 들어오며, 이 캐시와 레지스터를 여러 실행 흐름이 나눠 써야 합니다. 다음 편(CS-02)에서는 프로세스와 스레드가 실행 흐름을 전환할 때 L1/L2 캐시와 TLB에 어떤 비용이 청구되는지 살펴봅니다.",
    },
    coreAxiom:
      "연산 횟수(Big-O)가 같아도 데이터가 64바이트 캐시 라인을 얼마나 연속적으로 타느냐에 따라 실제 처리 속도는 수십 배 차이 납니다.",
    metaphor:
      "L1 캐시(1ns)가 책상 위 메모지라면 RAM(100ns)은 같은 층 창고, NVMe SSD(100μs)는 옆 도시 물류센터, HDD(10ms)는 해외 선박 배송입니다. 1나노초를 1초로 치환하면 RAM은 1분 40초, HDD는 약 1년(3천만 배 격차)이 걸리므로 책상 위에 64페이지짜리 묶음을 미리 뽑아둬야 손이 놀지 않습니다.",
    sections: [
      {
        id: "memory-wall-hierarchy",
        title: "폰 노이만 병목과 64바이트 캐시 라인의 동작",
        takeaway:
          "CPU는 RAM 지연을 기다리지 않기 위해 64B 단위로 선로딩하고 파이프라인을 겹쳐 돌립니다.",
        steps: [
          "CPU 코어는 **Fetch → Decode → Execute → Memory Access → Write-Back** 파이프라인을 클록마다 겹쳐 실행해 IPC(클록당 명령어 수)를 끌어올립니다.",
          "L1 캐시(32~64KB, 약 1ns)와 RAM(수십 GB, 약 80~100ns) 사이에는 약 100배, L1과 NVMe·HDD 사이에는 수십만~수천만 배의 속도 격차(Memory Wall)가 존재합니다.",
          "이 격차를 숨기려고 CPU는 4바이트 정수 하나를 요청해도 인접한 **64바이트 캐시 라인**을 통째로 L1/L2에 올립니다.",
          "배열(`Array`)처럼 메모리가 연속 배치된 자료구조는 첫 원소 접근 때 이미 다음 원소들이 같은 캐시 라인에 올라와 **공간 지역성** 적중률이 높습니다. 반면 포인터를 따라 점프하는 `LinkedList`는 매 노드마다 Cache Miss를 유발합니다.",
          "`if/else` 분기가 불규칙해 분기 예측기(BPU)가 틀리면 파이프라인에 먼저 투입한 투기 실행 명령어를 전부 비우는 **Pipeline Flush** 비용(10~20사이클)이 발생합니다.",
        ],
        comparison: {
          title: "저장 계층별 물리 지연과 실무 체감 스케일",
          headers: ["계층", "접근 지연 (1ns=1초 환산)", "용량 및 특징"],
          rows: [
            ["`L1 / L2 Cache`", "1ns (1초) / 4ns (4초)", "코어 전용 SRAM, 64B 라인 단위 적재"],
            ["`L3 Cache (LLC)`", "12~25ns (15초)", "소켓 내 모든 코어 공유, 수~수십 MB"],
            ["`DRAM (RAM)`", "80~100ns (약 1분 40초)", "메인 메모리, 포인터 추격 시 병목 직격"],
            ["`NVMe SSD / HDD`", "50~150μs (1일) / 10ms (약 1년)", "블록 단위 영속 저장, 페이지 단위 버퍼링 필수"],
          ],
        },
        realWorldBridge:
          "이 계층 격차 때문에 Redis는 모든 핫 데이터를 RAM에 상주시켜 100μs 이하 네트워크·메모리 응답을 유지하고, MySQL InnoDB는 16KB 디스크 페이지를 RAM의 **Buffer Pool**에 올려 랜덤 디스크 I/O를 회피합니다.",
      },
      {
        id: "mesi-false-sharing",
        title: "멀티코어 MESI 동기화와 False Sharing 해소",
        takeaway:
          "서로 다른 변수를 수정해도 같은 64바이트 캐시 라인에 묶여 있으면 코어 간 캐시 무효화 핑퐁이 벌어집니다.",
        steps: [
          "코어 0과 코어 1은 각자 독립된 L1/L2 캐시를 가지므로, 한 코어가 값을 고치면 다른 코어가 옛날 값을 읽지 않도록 **MESI 프로토콜**이 개입합니다.",
          "코어 0이 `Shared` 상태의 캐시 라인에 쓰기를 시도하면 인터커넥트 버스로 **RFO(Read For Ownership)** 신호를 보내 다른 코어의 동일 캐시 라인을 `Invalid`로 만듭니다.",
          "이때 두 스레드가 각자의 카운터(`counterA`, `counterB`)만 수정하더라도 두 필드가 메모리상 인접해 같은 **64B 캐시 라인**에 들어가면 문제가 생깁니다. 쓰기가 일어날 때마다 서로의 캐시 라인을 무효화해 코어 수를 늘려도 성능이 오히려 떨어집니다.",
          "Java의 `@Contended`(내부 패딩 추가)나 C++의 `alignas(64)`로 핫 필드를 64바이트 경계로 띄우거나, `LongAdder`처럼 스레드별 셀에 누적한 뒤 조회 시 합산하면 캐시 라인 경합을 없앨 수 있습니다.",
        ],
        contrast: {
          problemTitle: "False Sharing 발생 구조",
          problemDetail:
            "스레드 1의 `countA`와 스레드 2의 `countB`가 같은 64B 캐시 라인에 인접해 있어, 서로 다른 변수를 수정하는데도 매 쓰기마다 L1 캐시가 `Invalid` 되어 L3/RAM 왕복이 반복됩니다.",
          solutionTitle: "Padding / Thread-Local 분산 구조",
          solutionDetail:
            "`@Contended`·`alignas(64)` 패딩으로 캐시 라인을 분리하거나 `LongAdder`처럼 스레드 전용 슬롯에 먼저 기록해 코어 간 RFO 브로드캐스트를 차단합니다.",
        },
        realWorldBridge:
          "고성능 이벤트 링 버퍼인 LMAX Disruptor는 시퀀스 커서 양쪽에 56바이트 더미 필드를 채워 Producer와 Consumer 코어 사이의 False Sharing을 원천 차단합니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  Core0["Core 0 ALU & Registers"] -->|"1ns"| L1_0["L1/L2 Cache (64B Line)"]
  Core1["Core 1 ALU & Registers"] -->|"1ns"| L1_1["L1/L2 Cache (64B Line)"]
  L1_0 <-->|"MESI / RFO Sync"| L1_1
  L1_0 -->|"15ns"| L3["Shared L3 Cache"]
  L1_1 -->|"15ns"| L3
  L3 -->|"80~100ns"| RAM["DRAM / DB Buffer Pool"]
  RAM -->|"100μs~10ms"| Disk["NVMe SSD / Disk"]`,
    diagramCaption:
      "코어별 L1/L2 캐시는 MESI 프로토콜로 일관성을 맞추고, 미스 시 공유 L3·DRAM·디스크 순으로 수천만 배 느린 계층을 내려갑니다.",
    decisionMatrix: [
      {
        scenario: "대량 객체 순회 및 집계 연산",
        choice: "연속 배열(`Array`, `ArrayList`, AoS 대신 SoA)",
        why: "64B 캐시 라인 프리페칭이 자연스럽게 작동해 L1/L2 적중률이 극대화됩니다.",
        pitfall: "중간 삽입·삭제가 빈번한 대용량 컬렉션에서는 배열 복사 비용을 함께 비교해야 합니다.",
      },
      {
        scenario: "멀티스레드 핫 카운터·메트릭 누적",
        choice: "`LongAdder` 또는 `@Contended` 64B 패딩 분리",
        why: "단일 `AtomicLong` CAS 경합과 인접 필드 False Sharing을 동시에 피합니다.",
        pitfall: "메모리 사용량이 늘어나므로 초당 수십만 건 이상 갱신되는 핫 경로에만 적용합니다.",
      },
      {
        scenario: "조건 분기가 많은 대용량 필터링 루프",
        choice: "사전 정렬 또는 Branchless 비트 연산",
        why: "무작위 패턴에서 BPU 분기 예측 실패로 인한 파이프라인 플러시를 줄입니다.",
        pitfall: "정렬 비용(`O(N log N)`)이 반복 필터링 이득보다 크면 손해입니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs01-locality",
        question:
          "같은 O(N) 순회인데 `ArrayList`가 `LinkedList`보다 실측 성능이 훨씬 빠른 이유를 하드웨어 관점에서 설명하세요.",
        intent: "메모리 계층 구조와 공간 지역성(64B 캐시 라인) 이해 여부 확인",
        modelAnswer:
          "CPU는 RAM 접근 시 1요소만 읽지 않고 64바이트 캐시 라인을 한 번에 L1/L2로 가져옵니다. `ArrayList`는 원소가 연속 메모리에 배치돼 있어 한 번의 Cache Miss로 인접한 여러 원소를 동시에 적재하고 하드웨어 프리페처의 도움도 받습니다. 반면 `LinkedList`는 노드가 힙 곳곳에 흩어져 있어 매번 포인터를 역참조할 때마다 약 100ns의 RAM 접근(Cache Miss)이 반복됩니다.",
        followUp:
          "그렇다면 객체 배열(`Object[]`)을 순회할 때도 캐시 친화성이 100% 보장될까요? (참조 포인터 배열은 연속적이지만 실제 객체 본문은 힙에 흩어져 있어 Pointer Chasing이 남습니다.)",
      },
      {
        id: "qa-cs01-false-sharing",
        question:
          "멀티스레드가 각자 다른 변수를 수정하는데 왜 코어를 늘릴수록 속도가 느려질 수 있나요?",
        intent: "MESI 캐시 일관성과 False Sharing 진단 능력 검증",
        modelAnswer:
          "두 변수가 서로 다른 논리 변수라도 메모리 주소상 같은 64B 캐시 라인에 놓여 있으면 **False Sharing**이 발생합니다. 한 코어가 자기 변수를 수정할 때 MESI 프로토콜이 해당 64B 라인 전체에 대해 다른 코어의 캐시를 `Invalid`로 무효화합니다. 결과적으로 코어들이 서로의 L1/L2 캐시를 계속 무효화시키며 L3나 RAM을 오가는 핑퐁 현상이 벌어져 단일 스레드보다 느려집니다.",
        followUp:
          "Java나 Go·C++에서 이 문제를 실무적으로 어떻게 진단하고 해결하나요? (`perf c2c`로 캐시 라인 경합을 측정하고, `@Contended`·`alignas(64)` 패딩이나 Thread-Local 누적 후 병합 패턴을 씁니다.)",
      },
    ],
    examTraps: [
      {
        trap: "CPU 캐시 크기 단위와 캐시 일관성 단위를 바이트(1B)나 워드(8B)로 착각하는 경우",
        reason: "x86-64/ARM 대부분 아키텍처에서 MESI 무효화와 메모리 전송은 **64바이트 캐시 라인** 단위로 일어납니다.",
        fix: "서로 독립된 `volatile`·`atomic` 카운터라도 64B 경계로 띄워야 False Sharing이 사라집니다.",
      },
      {
        trap: "빅오 표기법(시간 복잡도)만 같으면 실무 속도도 같다고 판단하는 경우",
        reason: "L1 Hit(1ns)와 DRAM Miss(100ns)는 100배, 디스크 랜덤 I/O는 수십만 배 차이가 납니다.",
        fix: "데이터 접근 패턴의 메모리 연속성과 Working Set이 LLC(L3) 안에 들어가는지 함께 봅니다.",
      },
    ],
    officialDocs: [
      {
        label: "Intel® 64 and IA-32 Architectures Optimization Reference Manual",
        url: "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
      },
      {
        label: "What Every Programmer Should Know About Memory (Ulrich Drepper)",
        url: "https://people.freebsd.org/~lstewart/articles/cpumemory.pdf",
      },
    ],
  },
  {
    slug: "cs-process-thread-context-switch",
    stageId: "stage1-os-hardware",
    code: "CS-02",
    title: "프로세스 vs 스레드, PCB/TCB와 컨텍스트 스위칭 비용",
    subtitle:
      "프로세스 격리와 스레드 자원 공유, 유저↔커널 모드 전환과 CR3 TLB Flush, 워크로드별 스레드 풀 적정 크기",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    keyTerms: [
      {
        term: "PCB vs TCB",
        shortDef:
          "커널이 프로세스(주소 공간·파일 디스크립터)를 관리하는 제어 블록이 **PCB**, 스레드(PC·레지스터·스택)를 관리하는 블록이 **TCB**입니다.",
      },
      {
        term: "Mode Switch vs Context Switch",
        shortDef:
          "시스템 콜로 유저 모드에서 커널 모드로 권한만 바꾸는 **Mode Switch**와 달리, **Context Switch**는 실행 중인 스레드·프로세스를 다른 작업으로 교체합니다.",
      },
      {
        term: "CR3 Register & TLB Flush",
        shortDef:
          "다른 프로세스로 전환할 때 페이지 테이블 기준 레지스터(`CR3`)가 바뀌면서 가상-물리 주소 캐시(TLB)가 대거 무효화되는 직간접 비용입니다.",
      },
      {
        term: "Thread Pool Sizing",
        shortDef:
          "CPU 바운드(`코어 수 + 1`)와 I/O 바운드(`코어 수 × (1 + 대기/연산 비율)`)를 구분해 과도한 문맥 전환과 메모리 낭비를 막는 기준입니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-01에서 CPU 코어가 L1/L2 캐시에 작업 데이터를 채워두고 일해야 빠르다는 점을 확인했습니다. 그렇다면 수백 개의 요청을 처리하려고 스레드를 무작정 늘리면, OS가 코어를 번갈아 할당할 때 애써 채워둔 캐시와 주소 변환 정보가 어떻게 될까요?",
      toNext:
        "스레드 전환 비용을 아끼려고 적정 스레드 풀을 유지해도, 프로세스가 사용하는 힙 메모리가 커지면 OS의 가상 메모리 관리와 런타임 GC가 개입합니다. 다음 편(CS-03)에서는 페이지 테이블·TLB·OOM Killer, 그리고 GC Stop-the-World가 분산 시스템의 Lease 만료 장애로 번지는 과정을 추적합니다.",
    },
    coreAxiom:
      "컨텍스트 스위칭의 진짜 비용은 레지스터를 저장하고 복원하는 수 마이크로초가 아니라, 교체 직후 식어버린 L1/L2 캐시와 TLB를 다시 채우는 간접 비용(Cache Pollution)에 있습니다.",
    metaphor:
      "프로세스 교체는 아예 다른 회사의 작업실로 이삿짐을 싸서 옮기는 것(주소 공간·CR3·TLB 전면 교체)이고, 같은 프로세스 내 스레드 교체는 한 사무실 안에서 공용 화이트보드(Heap)는 그대로 두고 개인 노트북과 메모장(Stack/Register)만 바꿔 앉는 것과 같습니다.",
    sections: [
      {
        id: "process-vs-thread-isolation",
        title: "프로세스 격리(PCB) vs 스레드 공유(TCB)",
        takeaway:
          "스레드는 Code·Data·Heap·FD를 공유해 생성과 전환이 가볍지만, 한 스레드의 장애가 프로세스 전체로 전파됩니다.",
        steps: [
          "OS는 프로세스마다 독립된 **가상 주소 공간(Code·Data·Heap·Stack)**과 파일 디스크립터 테이블을 부여하고 이를 **PCB(Task Struct)**에 기록합니다.",
          "같은 프로세스 안의 스레드들은 Code·Data·Heap·열린 소켓(FD)을 공유하고, 실행 흐름에 필수적인 **PC·레지스터 집합·호출 스택(보통 1~8MB)**만 **TCB** 단위로 분리합니다.",
          "덕분에 프로세스 간 통신에는 파이프·소켓·공유 메모리 같은 **IPC**와 직렬화 비용이 들지만, 스레드는 힙 객체 참조만으로 즉시 데이터를 주고받습니다.",
          "대신 스레드 하나가 처리되지 않은 `Segmentation Fault`나 OOM을 일으키면 같은 주소 공간을 쓰는 프로세스 전체가 즉시 종료됩니다.",
        ],
        comparison: {
          title: "프로세스 vs 커널 스레드 vs 유저 레벨 경량 스레드",
          headers: ["구분", "관리 주체 및 자원 격리", "전환 비용 및 동시성 규모"],
          rows: [
            ["`Process`", "OS 커널, 독립 가상 주소 공간·FD 보유", "수십~수백 μs, `CR3` 교체·TLB Flush 발생, 수백~수천 개"],
            ["`OS Thread`", "OS 커널(1:1 모델), Heap 공유·Stack 분리", "수 μs, 커널 모드 전환 필요, 코어 수에 민감(수천 개 한계)"],
            ["`Virtual Thread / Goroutine`", "언어 런타임(M:N 모델), 수 KB 가변 스택", "수십~수백 ns(유저 공간 전환), 수십만 동시 I/O 수용"],
          ],
        },
        realWorldBridge:
          "Nginx가 워커 프로세스 모델로 장애 격리와 멀티코어 활용을 취하는 반면, Tomcat·Netty 같은 JVM 서버는 요청당 스레드나 이벤트 루프 스레드 모델을 써서 힙 객체 공유 비용을 줄입니다.",
      },
      {
        id: "context-switch-pool-sizing",
        title: "커널 문맥 전환의 숨은 비용과 스레드 풀 산정",
        takeaway:
          "스레드를 CPU 코어 수보다 과도하게 늘리면 실제 연산보다 스케줄링과 캐시 워밍업에 CPU를 낭비합니다.",
        steps: [
          "타임 슬라이스가 만료되거나 I/O 블로킹이 걸리면 커널 스케줄러(Linux EEVDF/CFS)가 실행 중인 스레드의 레지스터와 PC를 커널 스택/TCB에 저장하고 다음 스레드를 복원합니다.",
          "이때 **프로세스 간 전환**이면 가상 주소 공간 기준 레지스터(`CR3`)가 바뀌어 **TLB(주소 변환 캐시)**가 무효화됩니다(PCID/ASID로 일부 완화). 스레드 간 전환에서도 **L1/L2 캐시 라인이 새 스레드 데이터로 덮어써지는 캐시 오염**이 발생합니다.",
          "그래서 CPU 연산 위주 작업(암호화·이미지 인코딩)에 스레드를 100개 띄우면 문맥 전환 오버헤드만 늘어 처리량이 떨어지며, 보통 **`CPU 코어 수 + 1`**로 제한합니다.",
          "반대로 DB 조회·외부 API 호출처럼 대기(Wait)가 긴 **I/O 바운드 작업**은 대기 시간 동안 다른 요청을 처리할 수 있도록 **`코어 수 × (1 + Wait Time / Compute Time)`** 공식을 출발점으로 잡되, 뒤단 DB 커넥션 풀 크기와 락 경합을 보고 상한을 제한합니다.",
        ],
        contrast: {
          problemTitle: "스레드 수 과다 설정 (Thread Explosion)",
          problemDetail:
            "요청당 스레드 2,000개를 띄우면 스택 메모리만 수 GB를 점유하고, EEVDF 스케줄러 전환과 L1 캐시 미스 폭증으로 Tail Latency(P99)가 치솟습니다.",
          solutionTitle: "워크로드 분리 풀 + Virtual Thread / Non-blocking",
          solutionDetail:
            "CPU 연산 풀은 코어 수에 맞추고, 외부 API·DB 대기 비중이 높은 구간은 Java 21 `Virtual Thread`나 Go `Goroutine`·Netty 이벤트 루프로 커널 스레드 점유를 분리합니다.",
        },
        realWorldBridge:
          "HikariCP가 권장하는 DB 커넥션 풀 공식(`(코어 수 × 2) + 유효 디스크 수`) 역시 컨텍스트 스위칭과 디스크/락 경합을 줄여 스레드당 처리 효율을 높이는 같은 원리에서 출발합니다.",
      },
    ],
    architectureMermaid: `flowchart TB
  Req["Thread A Running (User Mode)"] -->|"System Call / Timer Interrupt"| Kernel["Kernel Mode Trap"]
  Kernel --> Save["Save Registers & PC to TCB A"]
  Save --> Check{"Same Process?"}
  Check -->|"No (Process Switch)"| Flush["Switch CR3 -> TLB Flush"]
  Check -->|"Yes (Thread Switch)"| Pick["Pick Next Runnable TCB B"]
  Flush --> Pick
  Pick --> Restore["Restore TCB B -> L1/L2 Cache Warm-up"]`,
    diagramCaption:
      "프로세스 전환은 CR3 교체로 TLB 무효화를 동반하고, 스레드 전환도 새 작업 데이터로 L1/L2 캐시를 다시 채우는 간접 비용을 냅니다.",
    decisionMatrix: [
      {
        scenario: "CPU 집약 작업 (영상 인코딩, 해싱, JSON 대량 파싱)",
        choice: "스레드 풀 크기 = `코어 수` 또는 `코어 수 + 1`",
        why: "이미 코어가 100% 연산 중이므로 스레드를 더 늘려도 컨텍스트 스위칭 비용만 추가됩니다.",
        pitfall: "단일 풀에 I/O 작업이 섞이면 CPU 풀 전체가 블로킹될 수 있으므로 풀을 분리해야 합니다.",
      },
      {
        scenario: "외부 API·DB 대기 비중이 큰 블로킹 I/O 서버",
        choice: "`코어 × (1 + W/C)` 산정 또는 `Virtual Thread` 도입",
        why: "OS 스레드가 네트워크 응답을 기다리는 동안 다른 요청을 스케줄링해 처리량을 높입니다.",
        pitfall: "Tomcat 스레드를 무작정 늘리면 뒤단 DB 커넥션 풀 고갈이나 메모리 부족으로 이어집니다.",
      },
      {
        scenario: "프로세스 격리(멀티프로세스) vs 스레드 모델 선택",
        choice: "안정성·보안 격리 우선이면 프로세스, 초저지연 공유 상태면 스레드",
        why: "프로세스는 크래시 전파를 차단하지만 IPC·CR3 비용이 크고, 스레드는 공유가 빠르지만 동기화가 필요합니다.",
        pitfall: "Java Virtual Thread 내부에서 `synchronized` 블록이나 JNI 블로킹을 오래 잡으면 캐리어 플랫폼 스레드가 고정(Pinning)됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs02-ctx-cost",
        question:
          "프로세스 컨텍스트 스위칭이 스레드 컨텍스트 스위칭보다 훨씬 비싼 핵심 이유는 무엇인가요?",
        intent: "가상 주소 공간(`CR3`), TLB Flush, 캐시 오염에 대한 하드웨어 이해 검증",
        modelAnswer:
          "같은 프로세스 내 스레드 전환은 주소 공간이 같아 레지스터·스택 포인터만 바꾸면 되지만, 프로세스 전환은 페이지 테이블 기준 레지스터(`CR3`)를 교체해야 합니다. 이때 CPU가 보관하던 가상-물리 주소 변환 캐시(TLB)가 무효화되어 이후 메모리 접근마다 페이지 테이블을 다시 탐색하는 패널티가 발생합니다. 여기에 새 프로세스의 코드와 데이터로 L1/L2 캐시가 교체되는 캐시 오염 비용까지 더해집니다.",
        followUp:
          "Linux 커널은 같은 코어에서 프로세스가 바뀔 때 TLB 전체를 매번 비우나요? (최신 x86의 PCID나 ARM의 ASID 기능을 쓰면 프로세스별 태그를 붙여 TLB Flush 비용을 줄일 수 있습니다.)",
      },
      {
        id: "qa-cs02-virtual-thread",
        question:
          "Java 21 Virtual Thread나 Go Goroutine이 기존 OS 스레드 모델보다 수만 개 동시 요청을 더 잘 버티는 원리는 무엇인가요?",
        intent: "1:1 커널 스레드와 M:N 유저 레벨 스케줄링의 차이 파악",
        modelAnswer:
          "기존 OS 스레드는 커널이 직접 관리하며 스레드당 약 1MB 이상의 고정 스택과 커널 모드 진입 비용을 냅니다. 반면 Virtual Thread나 Goroutine은 수 KB 단위의 가변 스택으로 유저 공간에서 생성되며, I/O 블로킹이 발생하면 OS 캐리어 스레드를 놓아주고 런타임 스케줄러가 수십 나노초 만에 다른 작업으로 갈아탑니다. 덕분에 소수의 커널 스레드만으로도 수십만 개의 동시 I/O 대기를 처리할 수 있습니다.",
        followUp:
          "그럼 CPU를 100% 쓰는 계산 작업에도 Virtual Thread를 쓰면 빨라지나요? (아니요. 연산 자원은 결국 물리 CPU 코어 수로 제한되므로 CPU 바운드 작업에서는 성능 이점이 없고 스케줄링 오버헤드만 생깁니다.)",
      },
    ],
    examTraps: [
      {
        trap: "스레드는 무조건 독립 메모리를 전혀 갖지 않는다고 설명하는 경우",
        reason: "Code·Data·Heap은 공유하지만, 각 스레드는 함수 호출 지역 변수를 담는 **고유 Stack과 레지스터 상태**를 반드시 가집니다.",
        fix: "Thread-Safe하지 않은 코드는 공유 Heap을 만질 때 터지며, 지역 변수는 각 스레드 Stack에 격리됩니다.",
      },
      {
        trap: "I/O 대기 스레드가 200개면 Virtual Thread 풀도 무한대로 키우면 된다고 보는 경우",
        reason: "애플리케이션 스레드가 버텨도 뒤단의 DB 커넥션 풀·파일 디스크립터(`ulimit -n`)·메모리가 병목이 됩니다.",
        fix: "동시성 제한(Semaphore)과 커넥션 풀 상한을 함께 제어해야 합니다.",
      },
    ],
    officialDocs: [
      {
        label: "Linux Kernel Documentation: Scheduler (CFS / EEVDF)",
        url: "https://docs.kernel.org/scheduler/index.html",
      },
      {
        label: "OpenJDK JEP 444: Virtual Threads",
        url: "https://openjdk.org/jeps/444",
      },
    ],
  },
  {
    slug: "cs-virtual-memory-paging-gc",
    stageId: "stage1-os-hardware",
    code: "CS-03",
    title: "가상 메모리·페이징·TLB와 OOM 및 GC Stop-the-world",
    subtitle:
      "다단계 페이지 테이블·TLB 주소 변환, Swapping/OOM Killer 개입, 그리고 JVM/Go GC 멈춤이 분산 Lease 만료 장애로 이어지는 구조",
    updatedAt: "2026-12-28",
    estimatedMinutes: 18,
    keyTerms: [
      {
        term: "MMU & TLB",
        shortDef:
          "가상 주소를 물리 주소로 변환하는 하드웨어 장치(**MMU**)와 최근 변환 결과를 1사이클 내에 돌려주는 전용 캐시(**TLB**)입니다.",
      },
      {
        term: "Page Fault (Minor vs Major)",
        shortDef:
          "할당된 가상 주소가 물리 프레임에 연결되지 않았을 때 발생하며, 디스크 스왑에서 읽어와야 하는 **Major Fault**는 ms 단위 지연을 유발합니다.",
      },
      {
        term: "OOM Killer",
        shortDef:
          "커널이 메모리와 스왑을 모두 소진해 패닉 직전에 몰리면 `oom_score`가 가장 높은 프로세스에 `SIGKILL`을 보내 강제 종료하는 최후 안전장치입니다.",
      },
      {
        term: "GC Stop-the-World (STW)",
        shortDef:
          "가비지 컬렉터가 객체 그래프를 안전하게 스캔하거나 압축하기 위해 모든 애플리케이션 스레드를 일시 정지시키는 구간입니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-02에서 프로세스 전환 시 CR3 레지스터 교체로 TLB가 플러시되고 스레드 풀도 메모리를 소비한다는 점을 다뤘습니다. 이제 그 메모리 주소 자체가 물리 RAM에 어떻게 사상되는지, 그리고 RAM이 부족하거나 GC가 힙을 정리할 때 애플리케이션 스레드가 왜 통째로 멈추는지 살펴봅니다.",
      toNext:
        "가상 메모리로 프로세스 간 메모리를 격리했지만, 한 프로세스 안의 여러 스레드는 여전히 같은 힙 공간을 공유합니다. 스레드들이 공유 변수에 동시에 값을 쓰고, 앞서 본 캐시 라인과 메모리 배리어가 얽히면 데이터 정합성이 깨집니다. 다음 편(CS-04)에서는 Race Condition을 막는 락·CAS와 데드락 회피 전략을 다룹니다.",
    },
    coreAxiom:
      "가상 메모리는 프로세스에게 무한하고 연속된 메모리의 환상을 주지만, 물리 RAM 한계에 부딪혀 Major Page Fault나 GC STW가 터지면 분산 시스템에서 노드 사망(Lease 만료)과 동일한 타임아웃 장애를 일으킵니다.",
    metaphor:
      "가상 메모리는 모든 손님에게 1번부터 1조 번까지 적힌 개인 카탈로그(가상 주소)를 주고 실제 창고 선반(물리 페이지 프레임)에는 주문이 들어온 물건만 그때그때 꽂아두는 시스템입니다. 자주 찾는 선반 번호는 접수원 수첩(TLB)에 적어두지만, 창고가 꽉 차 물건을 외부 창고(Swap)로 빼기 시작하면 가게 전체가 마비됩니다.",
    sections: [
      {
        id: "paging-tlb-demand-paging",
        title: "다단계 페이지 테이블, TLB와 Demand Paging",
        takeaway:
          "4KB 페이징과 다단계 페이지 테이블로 메모리 낭비를 줄이고, TLB 적중률과 HugePage로 주소 변환 오버헤드를 낮춥니다.",
        steps: [
          "x86-64 리눅스는 48비트 가상 주소를 **4단계 페이지 테이블(PGD→P4D→PMD→PTE)**로 쪼개 실제 쓰이는 영역의 테이블만 메모리에 할당합니다(Demand Paging).",
          "매 메모리 접근마다 4단계 테이블을 뒤지면 RAM을 5번 읽어야 하므로, MMU 내부에 최근 가상-물리 페이지 매핑을 캐시하는 **TLB**를 둡니다.",
          "메모리를 `malloc`·`mmap`으로 예약해도 즉시 물리 RAM을 차지하지 않으며, 실제 첫 쓰기 시 **Minor Page Fault**가 발생해 0으로 채워진 물리 페이지 프레임을 연결합니다(Copy-on-Write `fork()`도 같은 원리).",
          "Redis나 대규모 JVM 힙처럼 수십 GB를 다룰 때 4KB 페이지가 너무 많아 TLB 미스가 잦으면 **2MB HugePages**를 설정해 페이지 테이블 깊이와 TLB 엔트리 압력을 크게 줄일 수 있습니다(단, Redis는 지연 스파이크 때문에 Transparent Huge Pages는 비활성화 권장).",
        ],
        comparison: {
          title: "메모리 지표와 Page Fault 유형 비교",
          headers: ["구분", "동작 의미", "성능 및 운영 영향"],
          rows: [
            ["`VSZ` vs `RSS`", "가상 예약 총량(`VSZ`) vs 실제 RAM 점유(`RSS`)", "용량·OOM 판단은 반드시 `RSS`(및 컨테이너 cgroup working set) 기준"],
            ["`Minor Page Fault`", "물리 RAM에는 있으나 프로세스 페이지 테이블만 미연결", "디스크 I/O 없음, μs 미만 처리 (정상 초기화·CoW 과정)"],
            ["`Major Page Fault`", "물리 RAM에 없어 디스크/Swap에서 페이지 로드 필요", "ms 단위 멈춤 발생, 반복되면 스래싱(Thrashing)으로 서버 마비"],
          ],
        },
        realWorldBridge:
          "Kubernetes 환경에서 컨테이너 메모리 `limits`와 JVM `-Xmx` 간 여유를 두지 않으면 Direct ByteBuffer·Metaspace·스레드 스택 등 Off-Heap 영역이 합산되어 컨테이너 cgroup `OOMKilled (Exit Code 137)`를 맞습니다.",
      },
      {
        id: "swapping-oom-gc-stw",
        title: "Swapping·OOM Killer와 GC STW의 분산 Lease 장애",
        takeaway:
          "메모리 부족에 따른 스래싱과 긴 GC STW는 분산 락·클러스터 하트비트를 끊어 Split-Brain이나 연쇄 재시도를 부릅니다.",
        steps: [
          "RAM이 부족해 커널이 비활성 페이지를 디스크 스왑으로 내보내기 시작하면, 당장 필요한 페이지까지 쫓겨났다 다시 들어오는 **Thrashing**이 일어나 CPU 사용률은 낮은데 응답이 수십 초씩 멈춥니다.",
          "메모리 회수가 불가능해지면 리눅스 **OOM Killer**가 메모리 사용 비율이 높은 프로세스(`oom_score` 상위)를 즉시 강제 종료(`SIGKILL`)합니다.",
          "메모리가 충분해도 JVM이나 Go 런타임이 **Mark & Sweep / Compaction** 과정에서 객체 참조 변경을 막기 위해 모든 워커 스레드를 세우는 **Stop-the-World(STW)**가 길어지면 문제가 커집니다.",
          "특히 STW 중에는 애플리케이션이 자신이 멈췄다는 사실을 모르기 때문에, 5초간 멈춘 뒤 깨어나 자신이 여전히 분산 락(Redis/ZooKeeper Lease)을 쥐고 있다고 착각해 다른 노드와 동시에 데이터를 덮어쓰는 **Zombie Leader** 장애가 발생할 수 있습니다.",
        ],
        contrast: {
          problemTitle: "긴 STW + Swap 허용 서버의 연쇄 타임아웃",
          problemDetail:
            "Old Gen Full GC가 8초간 STW를 일으키거나 Swap I/O로 스레드가 멈추면 헬스체크가 실패해 LB에서 빠지고, 만료된 분산 락을 다른 노드가 획득한 뒤 깨어난 구 노드가 중복 처리를 강행합니다.",
          solutionTitle: "Swap 제한 + 저지연 GC(ZGC/G1GC) + Fencing Token",
          solutionDetail:
            "운영 서버에서 `vm.swappiness=1`(또는 스왑 비활성화)과 컨테이너 메모리 여유를 확보하고, ZGC/Shenandoah 등 동시성 GC로 STW를 1ms 이하로 줄이며 분산 락에는 단조 증가 **Fencing Token**을 둡니다.",
        },
        realWorldBridge:
          "ZGC(Generational ZGC)와 Go GC는 Read/Write Barrier를 활용해 마킹과 객체 이동(Relocation)을 애플리케이션 스레드와 동시에 수행함으로써 힙이 수십 GB여도 STW를 1ms 내외로 억제합니다.",
      },
    ],
    architectureMermaid: `flowchart LR
  VA["Virtual Address (48-bit)"] --> TLB{"TLB Hit?"}
  TLB -->|"Yes (1 cycle)"| PA["Physical Address (RAM)"]
  TLB -->|"No"| PT["4-Level Page Table Walk"]
  PT -->|"Present"| PA
  PT -->|"Not Mapped"| PF["Page Fault Handler"]
  PF -->|"In RAM / CoW"| PA
  PF -->|"Swapped Out"| Disk["Disk Swap I/O (ms Lag)"]
  Disk -->|"Memory Exhausted"| OOM["OOM Killer (SIGKILL 137)"]`,
    diagramCaption:
      "TLB 미스는 4단계 페이지 테이블 탐색으로, 물리 프레임 부재는 Page Fault와 Swap I/O·OOM Killer로 이어집니다.",
    decisionMatrix: [
      {
        scenario: "Kubernetes / Docker 내 JVM 서비스 메모리 설정",
        choice: "`-Xmx`를 컨테이너 `memory.limit`의 65~75% 수준으로 제한",
        why: "Metaspace, Thread Stack, Direct Memory, Code Cache 같은 Native/Off-Heap 메모리가 25~35%를 차지합니다.",
        pitfall: "`-Xmx`를 90% 이상 주면 JVM GC가 돌기 전에 cgroup OOM Killer가 프로세스를 죽입니다.",
      },
      {
        scenario: "P99 지연 민감 API / 분산 락 보유 워커",
        choice: "Generational ZGC 또는 G1GC 목표 지연(`MaxGCPauseMillis`) 튜닝 + Swap Off",
        why: "수 초 단위 STW로 인한 헬스체크 실패와 분산 락 Lease 만료 오작동을 막습니다.",
        pitfall: "ZGC는 동시 처리 오버헤드로 Throughput 최고치가 Parallel GC보다 소폭 낮고 메모리 여유가 더 필요합니다.",
      },
      {
        scenario: "Redis 운영 서버의 Transparent Huge Pages(THP) 설정",
        choice: "THP 비활성화(`never`) + 명시적 Swap 모니터링",
        why: "`fork()` 기반 RDB/AOF 스냅샷 때 Copy-on-Write가 4KB 대신 2MB 단위로 복사돼 메모리 폭발과 지연을 부릅니다.",
        pitfall: "일반 대용량 DB(Oracle/PostgreSQL)용 명시적 HugePages와 커널 자동 THP를 혼동하면 안 됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs03-oom-cgroup",
        question:
          "JVM 힙(`-Xmx`) 여유가 아직 남았는데 Kubernetes 파드가 `OOMKilled(Exit 137)`로 죽는 이유는 무엇인가요?",
        intent: "가상/물리 메모리(RSS), JVM Off-Heap, 컨테이너 cgroup 한계의 통합 이해 검증",
        modelAnswer:
          "리눅스 커널 cgroup OOM Killer는 JVM 힙만 보지 않고 프로세스 전체의 **RSS(및 page cache 일부)**를 기준으로 판단합니다. JVM 프로세스는 힙 외에도 Metaspace, Thread Stack(스레드당 약 1MB), Netty 등의 Direct ByteBuffer, JNI 네이티브 할당을 함께 씁니다. 따라서 힙이 여유 있더라도 Off-Heap 누수나 스레드 급증으로 전체 RSS가 파드 `memory.limit`을 넘기면 커널이 `SIGKILL`로 종료합니다.",
        followUp:
          "원인을 파악하려면 어떤 지표를 봐야 하나요? (`-XX:NativeMemoryTracking=summary`와 `jcmd VM.native_memory`로 힙 외 어느 영역이 커졌는지 분리 추적합니다.)",
      },
      {
        id: "qa-cs03-stw-lease",
        question:
          "왜 긴 GC Stop-the-World가 단순 응답 지연을 넘어 분산 데이터 정합성 장애까지 일으키나요?",
        intent: "단일 노드 OS/런타임 멈춤이 분산 시스템 타임아웃·Lease로 전이되는 원리 확인",
        modelAnswer:
          "분산 락이나 리더 선출은 TTL(Lease) 기반으로 동작합니다. 노드 A가 락을 획득한 직후 10초짜리 Full GC STW에 빠지면, 코디네이터(Redis/ZooKeeper)는 하트비트가 끊긴 것으로 보고 락을 회수해 노드 B에 부여합니다. 이후 STW에서 깨어난 노드 A는 자신이 멈췄던 줄 모르고 여전히 유효한 락을 가졌다고 가정해 쓰기를 실행하면서 노드 B와 동시 쓰기 충돌을 일으킵니다.",
        followUp:
          "이를 애플리케이션 락 만료만으로 막을 수 있나요? (아니요. 스토리지 측이 단조 증가하는 **Fencing Token**을 검증해 구버전 토큰의 쓰기를 거부해야 완전 방어가 됩니다.)",
      },
    ],
    examTraps: [
      {
        trap: "가상 메모리 = 디스크 스왑 공간이라고 동일시하는 경우",
        reason: "가상 메모리는 주소 공간을 물리 프레임에 매핑하고 격리·보호하는 체계 전체이며, 스왑은 RAM 부족 시 보조 저장소로 쓰는 확장 기능 중 하나입니다.",
        fix: "스왑을 완전히 꺼도(`swapoff -a`) OS의 가상 메모리·페이징·TLB는 그대로 작동합니다.",
      },
      {
        trap: "메모리가 꽉 찼는데도 JVM이 `OutOfMemoryError`를 던지지 않을 것이라 믿는 경우",
        reason: "컨테이너 한계에 먼저 걸리면 JVM이 예외를 던지기 전에 커널 OOM Killer가 즉시 프로세스를 죽여 힙 덤프(`HeapDumpOnOutOfMemoryError`)조차 남지 않습니다.",
        fix: "컨테이너 한계 대비 `-Xmx` 여유를 확보하고 `RSS` 알람을 별도로 둡니다.",
      },
    ],
    officialDocs: [
      {
        label: "Linux Kernel Documentation: Memory Management & OOM Killer",
        url: "https://docs.kernel.org/admin-guide/mm/concepts.html",
      },
      {
        label: "Oracle Java HotSpot VM Garbage Collection Tuning Guide",
        url: "https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html",
      },
    ],
  },
  {
    slug: "cs-concurrency-lock-deadlock",
    stageId: "stage1-os-hardware",
    code: "CS-04",
    title: "동시성 제어: Race Condition, Mutex/Semaphore/CAS와 데드락",
    subtitle:
      "원자적 Read-Modify-Write, Mutex·Semaphore·Lock-Free CAS 비교, 데드락 4조건과 PK 오름차순·Jitter 회피 전략",
    updatedAt: "2026-12-28",
    estimatedMinutes: 18,
    keyTerms: [
      {
        term: "Race Condition",
        shortDef:
          "둘 이상의 스레드가 공유 상태에 접근해 **Read → Modify → Write** 순서가 엇갈리면서 실행 타이밍에 따라 결과가 달라지는 결함입니다.",
      },
      {
        term: "Mutex vs Semaphore",
        shortDef:
          "**Mutex**는 락을 건 소유자만 풀 수 있는 1:1 상호 배제 장치이고, **Semaphore**는 허용 개수(Permits)만큼 동시 진입을 제한하는 카운팅 신호기입니다.",
      },
      {
        term: "CAS (Compare-And-Swap)",
        shortDef:
          "OS 락으로 스레드를 재우지 않고 CPU 원자 명령(`LOCK CMPXCHG`)으로 기대값과 같을 때만 새 값으로 교체하는 낙관적 Lock-Free 기법입니다.",
      },
      {
        term: "Deadlock 4대 조건",
        shortDef:
          "**상호 배제**, **점유와 대기**, **비선점**, **순환 대기** 네 가지가 동시에 성립할 때 스레드들이 서로의 락 해제를 영원히 기다리며 멈춥니다.",
      },
    ],
    storyBridge: {
      fromPrev:
        "CS-03까지 하드웨어 캐시, 스레드 컨텍스트 스위칭, 가상 메모리와 GC 멈춤 현상을 살펴봤습니다. 이제 같은 메모리 공간을 공유하는 다수의 스레드가 동시에 데이터를 읽고 수정할 때 발생하는 동시성 충돌과 데드락 문제를 해결할 차례입니다.",
      toNext:
        "Stage 1에서 단일 머신 내부의 CPU·메모리·스레드·동시성 한계를 모두 점검했습니다. 하지만 아무리 단일 서버를 잘 튜닝해도 요청은 네트워크를 타고 들어오며, 여기서부터는 수십 나노초가 아니라 수십 밀리초(ms) 단위의 지연이 지배합니다. 다음 편(CS-05)부터 Stage 2로 넘어가 TCP 연결 수립과 혼잡 제어를 해부합니다.",
    },
    coreAxiom:
      "락은 동시성을 직렬화해 정합성을 지키지만 경합 시 스레드 대기 비용을 부르고, 락의 순서가 어긋나면 시스템 전체를 멈추는 데드락으로 변질됩니다.",
    metaphor:
      "Mutex는 열쇠가 하나뿐인 1인실 화장실(열쇠를 쥔 사람만 나올 때 반납 가능), Semaphore는 정원이 N명인 주차장 진입 차단기(들어간 차가 아니라 다른 출구 관리자도 카운트를 올릴 수 있음), CAS는 빈자리에 재빨리 가방을 올려놓고 이미 남의 가방이 있으면 다시 시도하는 선착순 방식입니다.",
    sections: [
      {
        id: "mutex-semaphore-cas",
        title: "Race Condition 차단: Mutex vs Semaphore vs CAS",
        takeaway:
          "임계 구역이 짧으면 유저 공간 CAS와 `futex` 빠른 경로가 유리하고, 길거나 I/O를 포함하면 슬립 기반 락이나 동시성 제한기가 안전합니다.",
        steps: [
          "`count++` 같은 연산도 기계어 수준에서는 `Load → Add → Store` 3단계로 쪼개지므로, 두 스레드가 동시에 같은 값을 읽으면 갱신이 유실(Lost Update)됩니다.",
          "**Mutex(Blocking Lock)**는 락 획득 실패 시 커널(`futex`)에 스레드를 재워(Sleep) CPU 낭비를 막지만, 깨우고 전환하는 컨텍스트 스위칭 비용이 듭니다.",
          "**Spinlock / CAS(Lock-Free)**는 스레드를 재우지 않고 CPU의 `LOCK CMPXCHG` 원자 명령으로 값을 교체하거나 성공할 때까지 루프를 돕니다. 경합이 낮고 임계 구역이 수 나노초로 짧으면 압도적으로 빠르지만, 경합이 폭증하면 CPU 100%를 태우며 실패를 반복합니다.",
          "주의할 점으로 CAS는 값이 `A → B → A`로 바뀐 것을 눈치채지 못하는 **ABA 문제**가 있어 버전 스탬프(`AtomicStampedReference`)가 필요하며, 멀티코어 재정렬을 막기 위해 `volatile`/Memory Barrier로 **가시성(Visibility)**을 함께 보장해야 합니다.",
        ],
        comparison: {
          title: "동기화 메커니즘별 작동 원리와 선택 기준",
          headers: ["방식", "대기 방식 및 소유권", "강점 및 주의사항"],
          rows: [
            ["`Mutex` (`synchronized` / `ReentrantLock`)", "경합 시 Sleep 전환, 소유 스레드만 Unlock 가능", "긴 임계 구역에 안전; 전환 비용·데드락 주의"],
            ["`Semaphore`", "Permit 카운터 차감, 소유권 개념 없음(타 스레드 Release 가능)", "DB 커넥션 풀·외부 API 동시 호출 수(Rate/Concurrency) 제한에 적합"],
            ["`CAS` (`Atomic*` / Lock-Free)", "커널 슬립 없이 CPU 원자 명령 + 재시도 루프", "낮은 경합에서 최고 성능; 고경합 시 CPU 스핀 폭주 및 ABA 문제"],
          ],
        },
        realWorldBridge:
          "리눅스 `futex`와 Java `ReentrantLock`·`synchronized`는 경합이 없을 때는 유저 공간에서 CAS로 즉시 통과(Fast Path)하고, 경합이 발생할 때만 커널 대기 큐로 내려가 두 방식의 장점을 섞습니다.",
      },
      {
        id: "deadlock-prevention",
        title: "데드락 4대 조건과 실무 회피 (PK 오름차순 · Jitter)",
        takeaway:
          "데드락 4조건 중 '순환 대기'를 자원 ID 오름차순 잠금으로 깨거나, 타임아웃 + Jitter 백오프로 충돌 회오리를 분산시킵니다.",
        steps: [
          "데드락은 **① 상호 배제(Mutual Exclusion) ② 점유와 대기(Hold & Wait) ③ 비선점(No Preemption) ④ 순환 대기(Circular Wait)** 4가지 조건이 모두 충족될 때만 성립합니다.",
          "실무에서 앞의 3조건(상호 배제·점유 대기·비선점)을 깨기는 어렵기 때문에, 가장 확실하고 저렴한 해법은 **④ 순환 대기를 깨는 자원 정렬(Lock Ordering)**입니다.",
          "예를 들어 계좌 A→B 이체와 B→A 이체가 동시에 실행될 때 무조건 **계좌 PK(또는 락 키) 오름차순**으로 락을 잡도록 강제하면, 두 스레드 모두 작은 ID부터 획득하려 하므로 순환 그래프가 아예 만들어지지 않습니다.",
          "동적 락 순서 강제가 어렵다면 `tryLock(timeout)`으로 **점유와 대기**를 끊고, 실패 후 재시도할 때 고정 간격 대신 **무작위 지연(Exponential Backoff + Jitter)**을 넣어 두 스레드가 매번 똑같이 부딪히며 진전 못 하는 **Livelock**까지 차단합니다.",
        ],
        contrast: {
          problemTitle: "역순 잠금에 의한 데드락 및 고정 재시도 Livelock",
          problemDetail:
            "스레드 1은 `Lock(A) → Lock(B)`, 스레드 2는 `Lock(B) → Lock(A)`를 시도해 서로 대기하다 멈추거나, 동시에 타임아웃 후 10ms 뒤에 나란히 재시도해 계속 충돌합니다.",
          solutionTitle: "PK 오름차순 Lock Ordering + `tryLock` Jitter",
          solutionDetail:
            "`min(id), max(id)` 순으로 항상 정렬해 잠금을 획득하면 순환 대기가 원천 봉쇄되며, `tryLock` 실패 시 무작위 Jitter를 둬 경합 타이밍을 비켜갑니다.",
        },
        realWorldBridge:
          "이 PK 오름차순 잠금 패턴은 OS 스레드 락뿐만 아니라 **DB 다건 업데이트(`WHERE id IN (...)` 사전 정렬)**와 **Redis 다중 분산 락**에서도 데드락을 막는 동일한 설계 원칙으로 쓰입니다(CS-10에서 DB 락으로 다시 다룹니다).",
      },
    ],
    architectureMermaid: `flowchart TB
  Start["Need Shared State Update"] --> Contention{"High Contention / I/O Inside?"}
  Contention -->|"Short & Low Contention"| CAS["User-space CAS (Atomic)"]
  CAS -->|"ABA / Retry Loop"| CAS
  Contention -->|"Long / Blocking"| Order["Sort Resource Keys (PK Asc)"]
  Order --> Lock["Acquire Mutex / tryLock(timeout)"]
  Lock -->|"Timeout"| Jitter["Release & Backoff + Jitter"]
  Jitter --> Order`,
    diagramCaption:
      "짧은 경합은 유저 공간 CAS로 처리하고, 복수 락이 필요하면 키 오름차순 정렬과 타임아웃·Jitter로 데드락·라이브락을 차단합니다.",
    decisionMatrix: [
      {
        scenario: "단일 카운터 증가·상태 플래그 전환 (초저지연)",
        choice: "CAS 기반 `Atomic*` 또는 `LongAdder`",
        why: "커널 모드 진입 없이 CPU 원자 명령으로 즉시 처리합니다.",
        pitfall: "스레드 간 경합이 극심한 단일 `Atomic` 변수는 스핀 실패로 CPU를 과소비합니다.",
      },
      {
        scenario: "복합 비즈니스 상태 변경 및 다중 자원 동시 잠금",
        choice: "`ReentrantLock` + 자원 키(PK) 오름차순 획득 + `tryLock` 타임아웃",
        why: "순환 대기 조건을 제거해 데드락을 예방하고, 예외 상황에서도 무한 대기를 막습니다.",
        pitfall: "`finally` 블록에서 `unlock()` 누락 시 락이 영구 미반납됩니다.",
      },
      {
        scenario: "외부 결제 API나 DB 연결 동시 실행 수 제한",
        choice: "Counting `Semaphore`",
        why: "상호 배제가 아니라 최대 동시 진입 허용치(Permits)를 통제하는 Bulkhead 역할에 맞습니다.",
        pitfall: "소유권 검사가 없으므로 잘못된 경로에서 `release()`를 호출하면 허용 개수가 부풀어 오릅니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-cs04-mutex-sem",
        question:
          "Binary Semaphore(Permits=1)와 Mutex는 둘 다 1개 스레드만 들여보내는데 어떤 실질적 차이가 있나요?",
        intent: "소유권(Ownership)과 Priority Inversion 등 OS 동기화 개념 구별 확인",
        modelAnswer:
          "가장 큰 차이는 **소유권(Ownership)**입니다. Mutex는 락을 획득한 소유자 스레드만 해제할 수 있으며, 커널이 소유자를 알기 때문에 우선순위 역전(Priority Inversion)을 막기 위한 Priority Inheritance 같은 보정을 할 수 있습니다. 반면 Semaphore는 소유권 개념이 없는 시그널 카운터여서 스레드 A가 `acquire()`하고 스레드 B가 `release()`해 주는 생산자-소비자 신호 전달에도 쓰입니다.",
        followUp:
          "Mutex에서 **재진입 가능(Reentrant)** 락은 왜 필요한가요? (같은 스레드가 이미 락을 쥔 상태에서 내부 재귀 함수나 다른 메서드를 통해 동일 락을 다시 요청할 때 자기 자신과 데드락에 빠지는 것을 막아줍니다.)",
      },
      {
        id: "qa-cs04-cas-aba",
        question:
          "Lock-Free CAS가 항상 Mutex보다 빠르지 않은 이유와 ABA 문제를 어떻게 해결하는지 설명하세요.",
        intent: "고경합 시 CAS 스핀 비용과 ABA 해결 기법(버전 스탬프) 검증",
        modelAnswer:
          "CAS는 성공할 때까지 재시도 루프를 도는 낙관적 방식입니다. 경합이 아주 높으면 여러 코어가 동시에 값을 읽고 쓰다 대부분 실패해 `LOCK CMPXCHG` 캐시 라인 무효화와 CPU 스핀만 반복하므로, 차라리 스레드를 재우는 Mutex보다 처리량이 떨어집니다. 또한 값이 `A → B → A`로 바뀌었어도 CAS는 현재 값만 보고 변경이 없던 것으로 오판하는 **ABA 문제**가 있어, 값과 함께 단조 증가 버전 번호를 묶어 비교(`AtomicStampedReference` 등)해 해결합니다.",
        followUp:
          "자바의 `volatile` 키워드만으로 `count++`의 동시성 문제가 해결되나요? (아니요. `volatile`은 메인 메모리 가시성과 명령어 재정렬 방지만 보장하며 `Load-Add-Store`의 원자성은 보장하지 못합니다.)",
      },
    ],
    examTraps: [
      {
        trap: "Lock-Free / CAS는 기다림(Wait)이 없으니 CPU를 전혀 쓰지 않는다고 여기는 경우",
        reason: "CAS는 스레드를 재우지 않고 재시도 루프를 도므로 경합이 높으면 CPU 코어를 100% 태웁니다.",
        fix: "고경합 구간은 백오프(Backoff)를 주거나 Blocking Mutex, 또는 아예 경합 없는 파티셔닝/큐 직렬화로 바꿉니다.",
      },
      {
        trap: "데드락 회피를 위해 타임아웃만 걸고 고정 간격으로 재시도하는 경우",
        reason: "두 스레드가 동시에 포기하고 같은 시간 뒤에 재시도하면 계속 부딪혀 아무 작업도 못 끝내는 **Livelock**에 빠집니다.",
        fix: "재시도 대기 시간에 무작위 **Jitter**를 섞거나 자원 키 오름차순으로 순환 대기 자체를 없앱니다.",
      },
    ],
    officialDocs: [
      {
        label: "Linux Man Pages: futex(2) — Fast User-space Locking",
        url: "https://man7.org/linux/man-pages/man2/futex.2.html",
      },
      {
        label: "cppreference: std::atomic::compare_exchange & Memory Order",
        url: "https://en.cppreference.com/w/cpp/atomic/atomic/compare_exchange",
      },
    ],
  },
];
