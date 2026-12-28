import type { StudyTopicDetail } from "@/content/study-hub/types";

export const STAGE1_CS_TOPICS: StudyTopicDetail[] = [
  {
    slug: "cs-cpu-memory-cache-hierarchy",
    stageId: "stage1-os-hardware",
    title: "CPU 실행 사이클, 메모리 계층(L1/L2/L3·RAM)과 캐시 지역성",
    subtitle:
      "폰 노이만 병목을 극복하는 파이프라이닝·캐시 일관성(MESI)·False Sharing까지 하드웨어 관점으로 이해하기",
    updatedAt: "2026-12-28",
    estimatedMinutes: 35,
    summaryPoints: [
      {
        label: "CPU 명령어 사이클과 파이프라이닝",
        text: "CPU는 **Fetch → Decode → Execute → Memory Access → Write-Back** 단계를 클록 단위로 겹쳐 실행(Pipelining)하며, 분기 예측 실패(Branch Misprediction) 시 파이프라인 전체가 플러시되어 수십 사이클의 패널티가 발생합니다.",
      },
      {
        label: "메모리 계층과 캐시 지역성",
        text: "레지스터·L1(약 1ns)·L2(약 4ns)·L3(약 12~20ns)·RAM(약 80~100ns) 간 100배 이상 속도 격차를 **시간 지역성(Temporal Locality)**과 **공간 지역성(Spatial Locality)** 기반의 64바이트 캐시 라인(Cache Line) 프리페치로 메웁니다.",
      },
      {
        label: "멀티코어 캐시 일관성과 False Sharing",
        text: "코어별 L1/L2 캐시 사본이 어긋나지 않도록 **MESI 프로토콜**이 캐시 라인 상태를 동기화하며, 서로 다른 스레드가 같은 64B 캐시 라인 내 별개 변수를 수정할 때 발생하는 **False Sharing**이 병목의 주원인이 됩니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "cpu-pipeline-branch",
        term: "명령어 파이프라이닝과 분기 예측",
        englishTerm: "Instruction Pipelining & Branch Prediction",
        oneLineDef:
          "단일 명령어 실행을 여러 스테이지로 분할해 동시 처리함으로써 클록당 명령어 처리량(IPC)을 극대화하는 CPU 마이크로아키텍처 기법입니다.",
        whyItExists:
          "명령어 하나가 Fetch부터 Write-Back까지 끝난 뒤 다음 명령어를 가져오면 ALU와 디코더 등 대부분의 회로가 유휴 상태에 머물러 처리량이 급감하기 때문입니다.",
        howItWorks: [
          "**5단계 파이프라인 중첩**: 각 클록마다 IF(인출) → ID(해독) → EX(실행) → MEM(메모리) → WB(기록) 단계가 서로 다른 명령어를 동시에 처리합니다.",
          "**투기적 실행(Speculative Execution)**: `if/else` 분기 조건이 계산되기 전에 Branch Target Buffer(BTB)와 분기 예측기(BPU)가 경로를 예측해 명령어를 미리 파이프라인에 투입합니다.",
          "**파이프라인 플러시(Pipeline Flush)**: 예측이 틀리면 투기적으로 실행하던 명령어를 모두 폐기하고 올바른 분기 주소부터 다시 인출해 10~20사이클 손실이 발생합니다.",
          "**비순차 실행(Out-of-Order Execution)**: 메모리 대기(Cache Miss)로 멈춘 명령어를 건너뛰고 데이터 의존성이 없는 후속 명령어를 Reorder Buffer(ROB)로 먼저 실행합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "PC (Program Counter)",
            role: "다음에 인출할 명령어의 메모리 주소를 보관하는 레지스터",
            example: "x86-64의 RIP 레지스터",
          },
          {
            name: "IR / Decoder",
            role: "가져온 기계어 바이트를 μop(Micro-operation)으로 해독",
            example: "ADD RAX, [RBX] → Load + Add μop",
          },
          {
            name: "Branch Predictor (BPU)",
            role: "과거 분기 이력 패턴을 학습해 조건문 점프 여부를 사전 예측",
            example: "정렬된 배열 순회 시 예측 적중률 상승",
          },
        ],
        mentalModel:
          "세차장 컨베이어 벨트처럼 1번 차가 헹굼 단계일 때 2번 차는 거품칠, 3번 차는 진입을 동시에 수행하지만, 갈림길 예측이 틀리면 레인 위의 차를 전부 빼고 다시 넣어야 합니다.",
      },
      {
        id: "cache-line-locality",
        term: "캐시 계층, 캐시 라인과 지역성",
        englishTerm: "Memory Hierarchy & Cache Locality",
        oneLineDef:
          "RAM 접근 지연을 숨기기 위해 자주 쓰거나 인접한 데이터를 64바이트 블록(Cache Line) 단위로 SRAM 기반 L1/L2/L3 캐시에 적재하는 구조입니다.",
        whyItExists:
          "CPU 연산 속도는 GHz 단위로 발전한 반면 DRAM 접근 지연은 여전히 ~100ns 수준에 머무르는 'Memory Wall' 현상을 완화하기 위해서입니다.",
        howItWorks: [
          "**64바이트 캐시 라인 전송**: CPU가 4바이트 `int` 하나만 읽어도 캐시 컨트롤러는 인접한 64바이트(1 Cache Line)를 통째로 L1/L2로 가져옵니다.",
          "**공간 지역성(Spatial Locality)**: 연속 메모리(`Array`, `std::vector`)를 순차 순회하면 다음 원소가 이미 캐시 라인에 올라와 있어 Cache Hit가 급증하며 하드웨어 프리페처가 다음 라인까지 선로딩합니다.",
          "**시간 지역성(Temporal Locality)**: 루프 카운터나 핫 설정 객체처럼 최근 접근한 주소는 곧 다시 참조될 확률이 높아 LRU 변형 정책으로 캐시에 잔류시킵니다.",
          "**Write-Back vs Write-Through**: 대부분의 현대 CPU 데이터 캐시는 쓰기 성능을 위해 캐시만 갱신하고 `Dirty` 비트를 표시한 뒤 축출(Eviction) 시 RAM에 반영하는 Write-Back 방식을 사용합니다.",
        ],
        comparison: {
          title: "메모리 계층별 물리 특성 및 접근 지연 비교",
          headers: ["계층", "일반적 지연 / 용량", "구현 및 공유 범위"],
          rows: [
            ["L1 Cache (L1i/L1d)", "약 1ns (3~4 cycles) / 32~64KB", "고속 SRAM, 코어 전용, 명령어·데이터 분리"],
            ["L2 Cache", "약 4ns (12~14 cycles) / 256KB~2MB", "SRAM, 코어 전용(일부 아키텍처 클러스터 공유)"],
            ["L3 Cache (LLC)", "약 12~25ns (40+ cycles) / 수~수십 MB", "SRAM, 소켓 내 모든 코어 공유(Inclusive/Non-inclusive)"],
            ["Main Memory (DRAM)", "약 80~100ns (250+ cycles) / 수십~수백 GB", "커패시터 기반, Refresh 필요, NUMA 노드 고려"],
          ],
        },
        mentalModel:
          "책상 위(L1)에 자주 보는 포스트잇을 두고, 옆 책꽂이(L2/L3)에서 낱장 대신 64페이지짜리 책 한 권(Cache Line)을 통째로 뽑아오는 작업 방식입니다.",
      },
      {
        id: "mesi-false-sharing",
        term: "MESI 캐시 일관성과 False Sharing",
        englishTerm: "MESI Protocol & False Sharing",
        oneLineDef:
          "멀티코어 환경에서 각 코어 캐시의 데이터 정합성을 유지하는 상태 머신(MESI)과, 그 부작용으로 캐시 라인이 코어 간 핑퐁되는 False Sharing 현상입니다.",
        whyItExists:
          "코어 0이 변수 X를 수정했을 때 코어 1의 L1 캐시에 남아있는 옛날 값을 읽으면 프로그램 정합성이 깨지므로 하드웨어 차원의 Cache Coherence 보장이 필수입니다.",
        howItWorks: [
          "**MESI 4가지 상태**: 각 캐시 라인은 `Modified`(나만 보유·수정됨), `Exclusive`(나만 보유·깨끗함), `Shared`(여러 코어 공유·읽기 전용), `Invalid`(무효화됨) 중 하나의 상태를 가집니다.",
          "**RFO(Read For Ownership) 브로드캐스트**: 코어 0이 `Shared` 상태의 캐시 라인에 쓰기를 시도하면 인터커넥트 버스로 Invalidate 신호를 보내 다른 코어의 해당 라인을 `Invalid`로 바꿉니다.",
          "**False Sharing 발생 메커니즘**: 코어 0은 `struct.a`만, 코어 1은 `struct.b`만 수정해도 두 필드가 같은 64B 캐시 라인에 배치되면 매 쓰기마다 서로의 캐시 라인을 무효화시켜 L3/RAM 왕복이 발생합니다.",
          "**해결 기법**: `@Contended`(Java), `alignas(64)`(C++), 패딩 바이트 삽입으로 핫 스레드별 카운터를 64B 경계로 분리하거나 Thread-Local 누적 후 합산합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "M (Modified)",
            role: "현재 코어 캐시에만 존재하며 RAM과 불일치(Dirty); 축출 전 메모리 반영 필요",
          },
          {
            name: "E (Exclusive)",
            role: "현재 코어 캐시에만 존재하고 RAM과 일치; 다른 코어 알림 없이 M으로 전이 가능",
          },
          {
            name: "S (Shared)",
            role: "복수 코어가 동일 캐시 라인 보유; 쓰기 시 RFO로 타 코어 무효화 필요",
          },
          {
            name: "I (Invalid)",
            role: "타 코어의 수정으로 폐기된 상태; 다음 접근 시 반드시 Cache Miss 처리",
          },
        ],
        mentalModel:
          "같은 페이지(64B 캐시 라인)의 왼쪽 줄과 오른쪽 줄을 두 사람이 동시에 지우개로 고치려고 서로 종이를 뺏으며 '내 사본만 최신이야'라고 외치는 핑퐁 게임입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "명령어 인출 및 캐시 조회",
        detail:
          "CPU 코어가 `PC` 주소의 명령어와 피연산자 데이터를 L1i/L1d 캐시에서 태그 매칭으로 조회합니다.",
        tag: "Frontend",
      },
      {
        step: "02",
        title: "캐시 미스 시 하위 계층 & 프리페치",
        detail:
          "L1 Miss 시 L2 → L3(LLC) → DRAM 순으로 64B 캐시 라인 단위로 인출하고, 순차 패턴 감지 시 하드웨어 프리페처가 다음 라인을 미리 가져옵니다.",
        tag: "Hierarchy",
      },
      {
        step: "03",
        title: "비순차 실행과 쓰기 버퍼 기록",
        detail:
          "ALU 연산 완료 후 데이터를 Store Buffer에 적재해 파이프라인 정체를 막고, RFO 완료 시점에 L1 캐시 라인을 `Modified`로 갱신합니다.",
        tag: "Execution",
      },
      {
        step: "04",
        title: "MESI 스누핑 및 메모리 플러시",
        detail:
          "인터커넥트(Ring/Mesh)가 타 코어의 동일 캐시 라인을 `Invalid` 처리하며, 캐시 교체 시 `Dirty` 라인만 DRAM에 Write-Back합니다.",
        tag: "Coherence",
      },
    ],
    architectureMermaid: `flowchart LR
  CPU["CPU Core (Registers / ALU)"] -->|"~1ns (32-64KB)"| L1["L1 Cache (64B Line)"]
  L1 -->|"Miss (~4ns)"| L2["L2 Cache (Core Private)"]
  L2 -->|"Miss (~15ns)"| L3["L3 Shared LLC (MESI Coherence)"]
  L3 -->|"Miss (~90ns)"| RAM["Main Memory (DRAM)"]
  L3 <-->|"Invalidate / RFO"| OtherCore["Other CPU Core L1/L2"]`,
    diagramCaption:
      "단일 코어의 L1/L2 캐시 미스가 공유 L3 및 타 코어 MESI 무효화, DRAM 접근으로 이어지는 계층 흐름",
    decisionMatrix: [
      {
        scenario: "대량 객체 순회/집계 로직에서 극단적 지연 최적화 필요",
        choice: "배열 기반 연속 메모리(SoA: Struct of Arrays) 및 순차 접근",
        why: "포인터 체이싱(`LinkedList`)과 달리 64B 캐시 라인 적중률과 하드웨어 프리페치 효율을 극대화할 수 있기 때문입니다.",
        pitfall: "초기 설계부터 무조건 SoA를 강제하면 도메인 모델 캡슐화와 유지보수성이 급격히 저하됩니다.",
      },
      {
        scenario: "멀티스레드 환경에서 공유 카운터/메트릭 고빈도 업데이트",
        choice: "Thread-Local 누적 또는 캐시 라인 패딩(`@Contended` / `alignas(64)`)",
        why: "64B 캐시 라인 경계를 분리해 코어 간 RFO·False Sharing을 원천 차단합니다.",
        pitfall: "패딩을 남용하면 L1/L2 캐시 공간이 희석되어 오히려 Cache Capacity Miss가 증가할 수 있습니다.",
      },
      {
        scenario: "실시간 필터링 루프 내 조건문 분기 예측 실패 다발",
        choice: "데이터 사전 정렬 또는 Branchless 비트 연산/조건부 이동(`CMOV`)",
        why: "정렬된 입력은 분기 예측기 적중률을 높이고, Branchless 코드는 파이프라인 플러시를 제거합니다.",
        pitfall: "단순 대입보다 연산량이 많은 분기까지 Branchless로 바꾸면 두 경로를 모두 평가해 오히려 느려집니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-array-vs-linkedlist",
        question:
          "이론상 순회 시간복잡도가 O(N)으로 동일한데, 왜 실제 서버 성능에서는 `LinkedList`보다 `ArrayList`/`Vector`가 압도적으로 빠른가요?",
        intent:
          "Big-O 표기법이 무시하는 메모리 계층(Cache Line)과 공간 지역성, 포인터 체이싱(Pointer Chasing)에 따른 CPU 파이프라인 정체를 설명할 수 있는지 평가합니다.",
        modelAnswer:
          "`ArrayList`는 원소가 힙의 연속된 메모리 공간에 배치되어 64바이트 캐시 라인을 한 번 가져올 때 여러 원소가 함께 적재(공간 지역성)되고, CPU 하드웨어 프리페처가 다음 메모리 블록을 선로딩해 Cache Hit율이 매우 높습니다. 반면 `LinkedList`는 각 노드가 힙의 임의 주소에 흩어져 있어 다음 노드의 `next` 포인터를 역참조할 때마다 Cache Miss와 약 80~100ns의 DRAM 지연이 반복되며, 데이터 의존성 때문에 CPU의 비순차 실행과 프리페칭도 무력화됩니다.",
        followUp:
          "만약 `ArrayList` 중간 삽입/삭제가 빈번하다면 어떤 자료구조를 대안으로 고려할 수 있나요? (예: Chunked Array / Ring Buffer / B-Tree 기반 시퀀스)",
      },
      {
        id: "qa-false-sharing",
        question:
          "멀티스레드로 각자 서로 다른 변수를 수정하는데도 코어를 늘릴수록 속도가 오히려 느려지는 현상과 해결법을 설명해 주세요.",
        intent:
          "멀티코어 캐시 일관성(MESI)과 64B 캐시 라인 단위 무효화로 인한 False Sharing 진단·해결 능력을 확인합니다.",
        modelAnswer:
          "서로 다른 스레드가 논리적으로는 독립된 변수(`counterA`, `counterB`)를 수정하더라도 두 변수가 물리적으로 동일한 64바이트 캐시 라인에 인접해 있으면 **False Sharing**이 발생합니다. 한 코어가 변수를 쓸 때마다 MESI 프로토콜에 의해 해당 캐시 라인 전체가 `Invalid` 처리되고 다른 코어는 L3 또는 메모리 계층을 통해 캐시 라인을 다시 받아와야 하므로 심각한 캐시 핑퐁이 발생합니다. 해결책으로는 변수 간 64바이트 패딩(`@Contended`, `alignas(64)`)을 주어 캐시 라인을 분리하거나, 각 스레드가 로컬 변수(Thread-Local)에 먼저 누적한 뒤 최종 합산하는 패턴(`LongAdder` 방식)을 사용합니다.",
        followUp:
          "Java의 `AtomicLong` 대신 `LongAdder`가 높은 경합에서 빠른 이유를 캐시 라인과 연관 지어 설명해 보세요.",
      },
    ],
    examTraps: [
      {
        trap: "volatile(Java)이나 메모리 배리어가 CPU 캐시를 아예 우회해서 RAM을 직접 읽는다고 오해함",
        reason:
          "실제로는 Store Buffer를 비우고 MESI 캐시 일관성 프로토콜을 통해 캐시 라인 가시성(Visibility)과 명령어 재배치 금지(Ordering)를 보장할 뿐, 여전히 L1/L2/L3 캐시를 통해 동작합니다.",
        fix:
          "`volatile`은 캐시 비활성화가 아니라 'Store Buffer 플러시 + Invalidate Queue 처리 + 컴파일러/CPU 재정렬 방지'로 설명해야 정확합니다.",
      },
      {
        trap: "CPU L1 캐시는 코어끼리 공유되고, 캐시 적재 단위는 자료형 크기(4B/8B)라고 착각함",
        reason:
          "L1/L2는 코어 전용(Private)이며 L3(LLC)만 코어 간 공유되는 것이 일반적이고, 캐시 전송의 최소 단위는 항상 64바이트(일부 ARM 128B) 캐시 라인입니다.",
        fix:
          "단일 `boolean` 1바이트를 읽어도 64바이트 캐시 라인이 적재된다는 점을 False Sharing과 연결해 기억하세요.",
      },
    ],
    studyChecklist: [
      "5단계 명령어 파이프라인과 Branch Misprediction 시 플러시 비용을 설명할 수 있다.",
      "L1/L2/L3/RAM의 지연 시간 차이와 64B 캐시 라인·공간/시간 지역성을 연결해 말할 수 있다.",
      "MESI 4가지 상태 전이와 False Sharing 발생 조건 및 패딩/Thread-Local 해결책을 제시할 수 있다.",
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
    title: "프로세스 vs 스레드, PCB/TCB와 컨텍스트 스위칭 비용",
    subtitle:
      "커널 스케줄러·주소 공간 격리·스레드 풀 사이징과 User-level Thread(코루틴/Virtual Thread)까지",
    updatedAt: "2026-12-28",
    estimatedMinutes: 35,
    summaryPoints: [
      {
        label: "프로세스와 스레드의 메모리 경계",
        text: "프로세스는 독립된 **가상 주소 공간(Code·Data·Heap·Stack)**과 파일 디스크립터 테이블을 가지는 자원 할당 단위이며, 스레드는 이를 공유하되 실행에 필요한 **PC·레지스터·Stack**만 독립 보유하는 스케줄링 단위입니다.",
      },
      {
        label: "컨텍스트 스위칭의 숨은 비용",
        text: "직접적인 PCB/TCB 레지스터 저장·복원(수 μs)보다, 프로세스 전환 시 **페이지 테이블(CR3) 교체로 인한 TLB Flush**와 전환 직후 발생하는 **L1/L2 캐시 Cold Miss**가 실제 성능 저하의 핵심입니다.",
      },
      {
        label: "커널 스레드 한계와 경량 동시성 모델",
        text: "Linux는 스레드도 `task_struct`로 관리(1:1 모델)하므로 수만 개 생성 시 스택 메모리와 스케줄링 오버헤드가 급증하며, 이를 해결하기 위해 **코루틴/Go Goroutine/Java Virtual Thread(M:N 모델)**가 등장했습니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "process-vs-thread-layout",
        term: "프로세스 메모리 구조와 PCB vs TCB",
        englishTerm: "Process Address Space, PCB & TCB",
        oneLineDef:
          "OS가 실행 중인 프로그램을 격리·관리하기 위해 유지하는 제어 블록(PCB/TCB)과 4영역(Code/Data/Heap/Stack) 메모리 배치입니다.",
        whyItExists:
          "여러 프로그램이 동시에 실행될 때 서로의 메모리를 침범하지 않도록 보호(Isolation)하면서도, 한 애플리케이션 내부에서는 메모리 복사 없이 빠르게 병렬 작업(Sharing)을 수행해야 하기 때문입니다.",
        howItWorks: [
          "**Code(Text) & Data/BSS**: 실행 기계어(읽기 전용)와 전역/정적 변수가 위치하며 프로세스 내 모든 스레드가 공유합니다.",
          "**Heap vs Stack**: Heap은 동적 할당(`malloc`/`new`)이 아래에서 위로 자라며 동기화 대상이 되고, Stack은 함수 호출 프레임과 지역 변수를 위해 스레드마다 독립 공간(기본 1~8MB)을 위에서 아래로 할당합니다.",
          "**PCB(Process Control Block)**: PID, 프로세스 상태, 페이지 테이블 베이스 주소(`CR3`), 열린 파일 디스크립터(FD) 목록, 시그널 마스크 등 자원 소유 정보를 담습니다.",
          "**TCB(Thread Control Block)**: TID, 프로그램 카운터(`PC`), 범용/스택 레지스터(`SP`, `BP`), 스레드 상태, 스케줄링 우선순위 등 실행 문맥만 가집니다.",
        ],
        comparison: {
          title: "프로세스 vs 커널 스레드 vs 유저 스레드(코루틴/Virtual Thread)",
          headers: ["실행 단위", "자원 격리 및 스택", "전환 비용 및 적합 워크로드"],
          rows: [
            ["프로세스 (Process)", "가상 메모리·FD 완전 격리, 장애 전파 차단", "CR3/TLB Flush 동반(수~수십 μs) / 브라우저 탭·워커 격리"],
            ["커널 스레드 (OS Thread)", "Code/Data/Heap/FD 공유, 1~8MB 고정 Stack 독립", "커널 스케줄러 레지스터 교체(1~3 μs) / CPU 바운드 병렬 연산"],
            ["경량 스레드 (Goroutine / VT)", "Heap 공유, 수 KB 동적 힙 스택(M:N 스케줄링)", "유저 공간 전환(수십~수백 ns) / 고동시성 네트워크 I/O 서버"],
          ],
        },
        mentalModel:
          "프로세스는 독립된 '공장 건물(전력·창고·주소지)'이고, 스레드는 그 공장의 창고(Heap)와 도구(FD)를 공유하면서 각자 자기 작업대(Stack)와 수첩(Register)을 들고 일하는 '작업자'입니다.",
      },
      {
        id: "context-switching-cost",
        term: "컨텍스트 스위칭과 간접 비용(Cache/TLB)",
        englishTerm: "Context Switch Overhead",
        oneLineDef:
          "CPU 코어를 현재 실행 단위에서 다른 실행 단위로 넘길 때 실행 상태를 저장·복원하는 과정과, 그로 인해 발생하는 하드웨어 캐시 오염 비용입니다.",
        whyItExists:
          "시분할(Time-Slicing) 멀티태스킹과 블로킹 I/O 대기 중 CPU 유휴 시간 활용을 통해 시스템 전체 응답성과 처리량을 높이기 위함입니다.",
        howItWorks: [
          "**트랩/인터럽트 진입**: 타이머 인터럽트나 블로킹 시스템 콜 발생 시 CPU가 유저 모드(Ring 3)에서 커널 모드(Ring 0)로 전환합니다.",
          "**상태 저장 및 스케줄러 선택**: 현재 스레드의 레지스터·FPU/SIMD 상태를 커널 스택/TCB에 저장하고, CFS(Completely Fair Scheduler) 또는 EEVDF가 다음 실행 스레드를 결정합니다.",
          "**직접 비용 vs 간접 비용**: 레지스터 저장·복원 자체는 수백~수천 사이클이지만, 전환 후 새로운 스레드가 L1/L2 캐시와 분기 예측기 이력을 미스(Cold Cache)하며 다시 워밍업하는 간접 비용이 수십~수백 μs에 달합니다.",
          "**프로세스 전환 시 TLB 무효화**: 주소 공간이 바뀌어 `CR3` 레지스터가 교체되면 가상-물리 주소 캐시인 TLB가 플러시(PCID/ASID 미사용 시)되어 메모리 접근 지연을 증폭시킵니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Voluntary Context Switch",
            role: "스레드가 I/O 대기, Lock 획득 실패, `sleep()` 등으로 스스로 CPU를 반납",
            example: "`vmstat` / `pidstat -w`의 `cswch/s`",
          },
          {
            name: "Involuntary Context Switch",
            role: "할당된 Time Slice 소진 또는 상위 우선순위 스레드 선점(Preemption)으로 강제 전환",
            example: "CPU 포화 시 급증하는 `nvcswch/s`",
          },
          {
            name: "PCID (Process-Context ID)",
            role: "TLB 엔트리에 프로세스 ID 태그를 붙여 프로세스 전환 시 전체 TLB Flush를 방지하는 x86 기능",
          },
        ],
        mentalModel:
          "요리사(CPU)가 파스타를 만들다 스테이크로 바꿀 때 앞치마와 칼만 바꾸는 시간(직접 비용)보다, 도마를 닦고 냉장고에서 새 재료를 다시 꺼내 감을 잡는 시간(간접 캐시 미스)이 훨씬 큽니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "인터럽트 또는 시스템 콜 트랩 발생",
        detail:
          "타이머 틱 만료(선점)나 `read()`·`futex()` 대기(자발적 양보) 시 CPU가 유저 스택에서 커널 스택으로 전환됩니다.",
        tag: "Trap",
      },
      {
        step: "02",
        title: "현재 문맥(PCB/TCB) 저장",
        detail:
          "기존 스레드의 `PC`, 스택 포인터(`SP`), 범용 레지스터 및 부동소수점 상태를 커널 메모리 내 스레드 구조체에 저장합니다.",
        tag: "Save",
      },
      {
        step: "03",
        title: "스케줄러 선택 및 주소 공간 전환",
        detail:
          "OS 스케줄러가 Run Queue에서 다음 태스크를 고르며, 서로 다른 프로세스라면 `CR3` 페이지 테이블 레지스터를 교체합니다.",
        tag: "Schedule",
      },
      {
        step: "04",
        title: "신규 문맥 복원 및 유저 모드 복귀",
        detail:
          "대상 스레드의 레지스터와 `PC`를 복원하고 `iret`/`sysret`으로 유저 모드로 돌아가 실행을 재개합니다(직후 캐시 워밍업 발생).",
        tag: "Restore",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant T1 as Thread A (User)
  participant Kernel as OS Kernel / Scheduler
  participant T2 as Thread B (User)
  T1->>Kernel: Timer Interrupt / Blocking Syscall
  Note over Kernel: Save Thread A Registers to TCB
  Note over Kernel: Run Scheduler (Select Thread B)
  alt Different Process
    Note over Kernel: Switch CR3 Page Table (TLB Flush / PCID)
  end
  Kernel->>T2: Restore Thread B Registers & PC
  Note over T2: Resume Execution (Cold L1/L2 Cache Warm-up)`,
    diagramCaption:
      "스레드 A에서 OS 커널 스케줄러를 거쳐 스레드 B로 문맥이 전환되는 시퀀스",
    decisionMatrix: [
      {
        scenario: "CPU 집약적 연산(영상 인코딩, 암호화, 수치 계산) 스레드 풀 크기 산정",
        choice: "CPU 코어 수 기준(`N` 또는 `N + 1`) 고정 풀",
        why: "코어 수 이상 스레드를 늘려도 병렬도는 늘지 않고 Involuntary Context Switch와 캐시 경합만 증가하기 때문입니다.",
        pitfall: "작업 중 디스크/외부 API 블로킹이 섞여 있는데 `N`으로만 두면 CPU가 유휴 상태에 빠집니다.",
      },
      {
        scenario: "블로킹 DB/HTTP 호출이 많은 전통적 서블릿 웹 서버(Spring MVC 등)",
        choice: "I/O 대기 비율을 반영한 스레드 풀 (`N * (1 + Wait/Compute)`) 또는 Virtual Thread 전환",
        why: "스레드가 I/O 응답을 기다리는 동안 다른 요청을 처리해야 코어 활용률이 높아집니다.",
        pitfall: "무작정 2,000개 이상 커널 스레드를 생성하면 스택 메모리(2GB+)와 스케줄링 지연, DB 커넥션 풀 고갈이 동시 발생합니다.",
      },
      {
        scenario: "수만 개 동시 연결을 유지하는 I/O 바운드 마이크로서비스/게이트웨이",
        choice: "논블로킹 이벤트 루프(Netty/Node) 또는 M:N 경량 스레드(Go/Java 21 VT)",
        why: "커널 스레드 전환과 1MB 고정 스택 없이 유저 공간에서 수십 ns 만에 작업을 전환할 수 있습니다.",
        pitfall:
          "Virtual Thread/코루틴 내부에서 `synchronized` 핀닝(Pinning)이나 CPU 바운드 무한 루프를 돌리면 캐리어 스레드가 기아 상태에 빠집니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-process-vs-thread-switch",
        question:
          "프로세스 컨텍스트 스위칭이 스레드 컨텍스트 스위칭보다 무거운 구체적인 하드웨어·OS 이유를 설명해 주세요.",
        intent:
          "단순히 '자원을 공유해서'라는 교과서적 답변을 넘어 가상 메모리 페이지 테이블(`CR3`), TLB Flush, IPC 비용을 짚는지 확인합니다.",
        modelAnswer:
          "스레드 간 전환(동일 프로세스 내)은 Code·Data·Heap·가상 주소 공간을 공유하므로 페이지 테이블을 바꿀 필요가 없습니다. 반면 서로 다른 프로세스 간 전환 시에는 커널이 페이지 테이블 베이스 레지스터(`CR3`)를 교체해야 하며, 이로 인해 기존 가상-물리 주소 매핑 캐시인 **TLB가 무효화(Flush)**됩니다(PCID가 없거나 부족할 경우). 전환 직후 새 프로세스는 코드와 데이터 접근마다 페이지 테이블 워크를 다시 겪고 L1/L2 캐시 적중률도 떨어지므로 스레드 전환 대비 훨씬 큰 지연이 발생합니다.",
        followUp:
          "Linux 커널에서는 프로세스와 스레드를 내부적으로 어떻게 구분하여 관리하나요? (`clone()` 시스템 콜과 `task_struct` 공유 플래그 관점)",
      },
      {
        id: "qa-thread-count-limit",
        question:
          "웹 서버에서 응답 지연을 줄이려고 스레드 풀 크기를 100에서 2,000으로 늘렸더니 오히려 TPS가 떨어지고 레이턴시가 급증했습니다. 원인이 무엇일까요?",
        intent:
          "과도한 스레드 생성이 초래하는 스케줄링 오버헤드, 캐시 스래싱(Thrashing), 그리고 다운스트림 병목을 종합 진단하는 능력을 평가합니다.",
        modelAnswer:
          "첫째, 실행 가능한 스레드가 CPU 코어 수를 크게 초과하면서 **Involuntary Context Switch**가 폭증해 실제 연산 시간보다 커널 스케줄링과 L1/L2 캐시 Cold Miss 복구 비용이 커집니다. 둘째, 스레드당 기본 스택 메모리(예: 1MB)로 수 GB의 가상/물리 메모리가 소모되어 OS 페이지 캐시가 밀려납니다. 셋째, DB 커넥션 풀(예: 30개) 같은 하류 자원은 고정되어 있는데 요청 스레드만 늘어나면 락/커넥션 대기 큐가 길어지고 GC 압력까지 가중되어 전체 처리량이 하락합니다.",
        followUp:
          "실제 장애 상황에서 커널 컨텍스트 스위칭 폭증을 어떤 리눅스 명령어나 지표로 확인할 수 있나요?",
      },
    ],
    examTraps: [
      {
        trap: "스레드는 프로세스 내의 모든 메모리 영역을 공유하므로 Stack도 공유한다고 답함",
        reason:
          "스레드는 Code·Data·Heap·파일 디스크립터는 공유하지만, 각 스레드의 함수 호출 흐름과 지역 변수를 독립 유지하기 위해 **Stack과 레지스터(`PC`, `SP`)는 반드시 스레드마다 별도로 가집니다**.",
        fix:
          "Heap은 공유·동기화 대상, Stack은 스레드 전용(단, 포인터로 타 스레드 스택 주소를 넘기면 물리적 접근은 가능하므로 주의)으로 구분하세요.",
      },
      {
        trap: "코루틴이나 Java Virtual Thread를 쓰면 CPU 코어 수 이상의 연산도 진짜 병렬로 빨라진다고 착각함",
        reason:
          "경량 스레드는 I/O 대기 중의 블로킹 비용과 컨텍스트 스위칭 오버헤드를 줄여 동시성(Concurrency)을 높여줄 뿐, CPU 바운드 작업의 물리적 병렬성(Parallelism)은 코어 수를 넘을 수 없습니다.",
        fix:
          "CPU 바운드 워크로드는 여전히 코어 수(`N`)에 비례하며, I/O 바운드 대기 숨김(Latency Hiding)에 경량 스레드가 유효함을 명확히 구분하세요.",
      },
    ],
    studyChecklist: [
      "PCB와 TCB에 각각 어떤 정보가 저장되며 메모리 4영역 중 무엇을 공유/분리하는지 말할 수 있다.",
      "직접 스위칭 비용(레지스터 저장/복원)과 간접 비용(TLB Flush, Cache Cold Miss)을 구분해 설명할 수 있다.",
      "CPU 바운드 vs I/O 바운드 워크로드별 적정 스레드 풀 전략과 M:N 경량 스레드의 한계를 설명할 수 있다.",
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
    title: "가상 메모리, 페이징·TLB와 OOM / GC Stop-the-world 이해",
    subtitle:
      "다단계 페이지 테이블·MMU·Page Fault·Swap 스래싱부터 JVM/Go 런타임 메모리 회수와 OOM Killer까지",
    updatedAt: "2026-12-28",
    estimatedMinutes: 40,
    summaryPoints: [
      {
        label: "가상 메모리와 MMU/TLB 주소 변환",
        text: "프로세스마다 0번지부터 시작하는 연속 가상 주소 공간을 제공하고, 하드웨어 **MMU**가 **4단계 페이지 테이블**과 고속 주소 캐시 **TLB**를 통해 물리 프레임(보통 4KB)으로 실시간 매핑합니다.",
      },
      {
        label: "Demand Paging과 Page Fault / Thrashing",
        text: "할당 즉시 물리 RAM을 차지하지 않고 실제 접근 시 **Page Fault**로 프레임을 매핑(Demand Paging)하며, 물리 메모리 부족으로 디스크 **Swap** 입출력이 반복되면 CPU 이용률이 급락하는 **Thrashing**이 발생합니다.",
      },
      {
        label: "OS OOM Killer vs 애플리케이션 GC STW",
        text: "가용 메모리가 바닥나면 리눅스 커널은 `oom_score` 기반으로 프로세스를 강제 종료(SIGKILL)하며, JVM 등 매니지드 런타임은 힙 회수 중 스레드 안전 지점(Safepoint)을 멈추는 **Stop-the-World**로 레이턴시 스파이크를 유발합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "paging-mmu-tlb",
        term: "다단계 페이징, MMU와 TLB",
        englishTerm: "Multi-level Paging, MMU & TLB",
        oneLineDef:
          "가상 주소를 고정 크기 페이지(4KB) 단위로 분할해 물리 RAM의 비연속 프레임에 매핑하고, 변환 결과를 TLB에 캐싱하는 가상 메모리 메커니즘입니다.",
        whyItExists:
          "물리 메모리의 외부 단편화를 없애고 프로세스 간 메모리 보호를 제공하면서도, 64비트 주소 공간 전체를 단일 테이블로 둘 경우 발생하는 테라바이트급 페이지 테이블 낭비를 막기 위함입니다.",
        howItWorks: [
          "**가상 주소 분할(x86-64 48비트 기준)**: 상위 비트들은 4단계 테이블 인덱스(PGD → P4D/PUD → PMD → PTE)로, 하위 12비트는 4KB 페이지 내부 오프셋으로 사용됩니다.",
          "**TLB(Translation Lookaside Buffer) 조회**: MMU는 먼저 CPU 코어 내부 TLB에서 가상 페이지 번호(VPN)를 조회해 Hit 시 1사이클 내에 물리 주소(PFN)를 얻습니다.",
          "**Page Table Walk**: TLB Miss 시 하드웨어 MMU가 `CR3`부터 4단계 테이블을 순회하며 RAM을 최대 4번 추가 참조하므로 HugePage(2MB/1GB)로 계층 깊이와 TLB Miss를 줄이기도 합니다.",
          "**보호 비트 검사**: PTE의 `Present`, `Read/Write`, `User/Supervisor`, `NX(No-Execute)` 비트를 검사해 권한 위반 시 즉시 Segmentation Fault를 일으킵니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Present (P) Bit",
            role: "해당 페이지가 현재 물리 RAM에 적재되어 있는지 여부(0이면 Page Fault 발생)",
          },
          {
            name: "Dirty (D) Bit",
            role: "페이지가 로드된 후 쓰기가 발생했는지 표시(Swap-out 시 디스크 기록 필요 판단)",
          },
          {
            name: "R/W & NX Bit",
            role: "쓰기 허용 여부와 코드 실행 금지(버퍼 오버플로우 방어) 플래그",
          },
          {
            name: "HugePage (2MB / 1GB)",
            role: "대용량 DB·JVM 힙에서 TLB 커버리지를 늘려 TLB Miss를 감소시키는 대용량 페이지",
          },
        ],
        mentalModel:
          "가상 주소는 아파트 동·호수(논리 주소)이고 물리 RAM은 실제 창고 칸입니다. 매번 전체 장부(4단계 페이지 테이블)를 뒤지면 느리므로 포스트잇(TLB)에 최근 찾아본 칸 번호를 적어두고 바로 꺼내 씁니다.",
      },
      {
        id: "page-fault-oom-vs-gc",
        term: "Page Fault, Swap 스래싱과 OOM / GC STW",
        englishTerm: "Page Fault, Thrashing, OOM Killer & GC Safepoint",
        oneLineDef:
          "물리 프레임 매핑 지연(Minor/Major Fault)과 메모리 고갈 시 커널(OOM Killer)·런타임(GC)이 반응하는 서로 다른 메커니즘입니다.",
        whyItExists:
          "한정된 물리 RAM 위에 더 큰 가상 메모리 공간을 안정적으로 운용하고, 동적 할당된 객체 수명 주기를 자동 관리(GC)하며 시스템 전체 마비를 막기 위함입니다.",
        howItWorks: [
          "**Minor vs Major Page Fault**: 물리 RAM에 이미 페이지가 있거나(OS Page Cache/Copy-on-Write) 빈 프레임을 새로 연결만 하면 Minor Fault(수 μs), 디스크/Swap에서 읽어와야 하면 Major Fault(수 ms)가 발생합니다.",
          "**Memory Overcommit & Copy-on-Write**: `fork()` 시 부모-자식 프로세스는 읽기 전용으로 페이지를 공유하다 쓰기가 일어나는 순간만 새 물리 프레임을 복제합니다.",
          "**OOM Killer (`oom_score`)**: 물리 메모리와 스왑이 모두 고갈되면 커널이 `oom_score`가 가장 높은 프로세스(컨테이너에서는 cgroup `memory.max` 초과 프로세스)에 `SIGKILL`을 전송합니다.",
          "**GC Stop-the-World & Page Fault 결합**: JVM/Go GC가 마킹·압축(Compaction)을 위해 모든 애플리케이션 스레드를 Safepoint에 세웠을 때, 힙이 디스크로 Swap-out되어 있으면 GC 스캔 자체가 Major Page Fault를 유발해 STW가 수십 초로 폭증합니다.",
        ],
        comparison: {
          title: "메모리 이슈 유형별 발생 주체, 증상 및 대응 전략",
          headers: ["현상", "발생 계층 및 원인", "진단 및 대응 전략"],
          rows: [
            ["Major Page Fault 급증 / Thrashing", "OS 커널: Working Set > 물리 RAM, Swap 과다", "`vmstat`/`sar`의 `si/so` 확인, 서버 워크로드 Swap 비활성화 또는 메모리 증설"],
            ["컨테이너 OOMKilled (Exit 137)", "OS cgroup: RSS + PageCache/Native 합이 Limit 초과", "JVM `-Xmx` 외 Metaspace/DirectMemory/스레드 스택 포함해 Limit 대비 70~75% 설정"],
            ["GC Stop-the-World 스파이크", "런타임(JVM/Go): 힙 단편화, Full GC, Safepoint 지연", "G1/ZGC 튜닝, 객체 할당률(Allocation Rate) 감축, Swap 끄기"],
          ],
        },
        mentalModel:
          "책상(RAM)이 좁아 서류 일부를 지하 창고(Swap)에 넣어두었는데, 청소부(GC)가 전체 서류를 검사하려고 매장 손님(애플리케이션 스레드)을 전부 세워둔 채 창고까지 왔다 갔다 하는 상황입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "가상 주소 접근 및 TLB 조회",
        detail:
          "CPU가 명령어나 데이터를 참조하면 MMU가 가상 페이지 번호(VPN)로 TLB를 먼저 조회합니다.",
        tag: "MMU",
      },
      {
        step: "02",
        title: "TLB 미스 시 4단계 페이지 테이블 워크",
        detail:
          "TLB에 없으면 `CR3`를 시작점으로 PGD→PUD→PMD→PTE를 순회해 물리 프레임 번호(PFN)와 `Present` 비트를 확인합니다.",
        tag: "Page Walk",
      },
      {
        step: "03",
        title: "Page Fault 트랩 및 프레임 할당",
        detail:
          "`Present=0`이면 커널 Page Fault 핸들러가 개입해 물리 프레임을 할당하거나 Swap/파일에서 데이터를 적재하고 PTE·TLB를 갱신합니다.",
        tag: "Kernel",
      },
      {
        step: "04",
        title: "메모리 압박 시 회수 또는 OOM 개입",
        detail:
          "가용 프레임이 부족하면 `kswapd`가 Page Cache·익명 페이지를 회수(Reclaim)하고, 한계 초과 시 OOM Killer가 대상 프로세스를 종료합니다.",
        tag: "Reclaim",
      },
    ],
    architectureMermaid: `flowchart LR
  VA["Virtual Address (VPN + Offset)"] --> MMU["MMU / TLB Lookup"]
  MMU -->|"TLB Hit"| PA["Physical Frame (RAM)"]
  MMU -->|"TLB Miss"| PTW["4-Level Page Table Walk"]
  PTW -->|"Present = 1"| PA
  PTW -->|"Present = 0 (Page Fault)"| Kernel["Kernel Fault Handler"]
  Kernel -->|"Alloc Frame / Disk Read"| PA
  Kernel -->|"RAM Exhausted"| OOM["Reclaim / Swap / OOM Killer"]`,
    diagramCaption:
      "가상 주소가 TLB, 다단계 페이지 테이블 워크, Page Fault 핸들러 및 OOM 회수 경로를 거치는 흐름",
    decisionMatrix: [
      {
        scenario: "Kubernetes 컨테이너 내 JVM/Go 애플리케이션 OOMKilled 빈발",
        choice: "Heap(`-Xmx`)을 컨테이너 메모리 Limit의 60~75%로 제한하고 Off-Heap 상한 명시",
        why: "커널 cgroup OOM은 Heap뿐 아니라 Direct ByteBuffer, Metaspace, 스레드 스택, JNI 메모리를 모두 합산해 판정하기 때문입니다.",
        pitfall: "`-Xmx`를 컨테이너 Limit과 동일하게 잡으면 JVM OOM 로그조차 남기지 못하고 커널이 `SIGKILL`(137)로 즉시 사살합니다.",
      },
      {
        scenario: "저지연 API 서버나 DB 노드에서 간헐적 수 초 단위 멈춤(Latency Spike) 발생",
        choice: "Swap 비활성화(`swapoff`) 또는 `vm.swappiness=1` 및 `mlock` 고려",
        why: "GC 마킹이나 DB 버퍼 풀 스캔 중 Swap-in(Major Page Fault)이 발생하면 STW 시간이 수십 배로 폭증합니다.",
        pitfall: "Swap을 완전히 끄면 메모리 스파이크 시 버퍼 없이 곧바로 OOM Killer가 발동하므로 메모리 여유분 모니터링이 필수입니다.",
      },
      {
        scenario: "대용량 메모리(수백 GB)를 사용하는 인메모리 DB/캐시 서버의 TLB 미스 최적화",
        choice: "Explicit HugePages(2MB) 적용 (단, Transparent HugePages는 워크로드별 검증)",
        why: "페이지 크기를 4KB에서 2MB로 키우면 동일 TLB 엔트리 수로 커버하는 메모리 범위가 512배 넓어집니다.",
        pitfall: "THP(Transparent HugePages)의 `defrag` 동기가 활성화되면 Redis/DB에서 예기치 않은 할당 지연과 Copy-on-Write 메모리 증폭(Fork 시)이 발생합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-vm-why-and-tlb",
        question:
          "가상 메모리를 사용하면 매 메모리 접근마다 주소 변환 오버헤드가 발생하는데, 왜 현대 OS는 이를 필수적으로 사용하며 변환 지연을 어떻게 극복하나요?",
        intent:
          "가상 메모리의 3대 이점(격리/보호, 연속 주소 추상화, 물리 RAM 이상 실행)과 MMU·TLB·HugePage를 통한 하드웨어 가속 원리를 묻는 질문입니다.",
        modelAnswer:
          "가상 메모리는 프로세스마다 독립된 주소 공간을 부여해 타 프로세스 메모리 침범을 막고, 물리 메모리가 단편화되어 있어도 연속된 공간처럼 쓸 수 있게 하며, Demand Paging과 Swap으로 물리 RAM보다 큰 작업 집합을 수용합니다. 주소 변환 시 4단계 페이지 테이블을 매번 RAM에서 읽으면 성능이 4~5배 떨어지므로, CPU 내부 초고속 연관 캐시인 **TLB**가 최근 변환 결과를 캐싱해 대부분 1사이클 내에 변환을 끝내며, 필요 시 PCID나 HugePage로 TLB 적중률을 극대화합니다.",
        followUp:
          "`malloc(1GB)`를 호출했는데 `free -m`이나 RSS 사용량이 바로 1GB 늘어나지 않는 이유는 무엇인가요?",
      },
      {
        id: "qa-oom-vs-jvm-oom",
        question:
          "애플리케이션 로그에 `OutOfMemoryError`는 전혀 없는데 Kubernetes 파드가 `Exit Code 137 (OOMKilled)`로 죽었습니다. 원인과 해결 방향은 무엇인가요?",
        intent:
          "JVM/런타임 내부 OOM과 Linux cgroup 기반 커널 OOM Killer의 차이를 실무적으로 구분할 수 있는지 확인합니다.",
        modelAnswer:
          "`Exit Code 137`은 JVM이 힙 부족으로 던지는 예외가 아니라, 리눅스 커널 cgroup 메모리 상한(`memory.max`)을 초과해 커널 OOM Killer가 `SIGKILL(9)`로 프로세스를 강제 종료한 것입니다. 원인은 대개 JVM Heap(`-Xmx`) 외에 **Native/Off-Heap 메모리**(Netty Direct Buffer, Metaspace, 수백 개 스레드의 스택, JNI/네이티브 라이브러리 누수, 혹은 OS Page Cache 계산 특성) 합계가 컨테이너 Limit을 넘었기 때문입니다. `-XX:MaxRAMPercentage`로 힙 비중을 낮추고 `-XX:MaxDirectMemorySize` 상한을 지정하며, `NativeMemoryTracking(NMT)`으로 Off-Heap 누수를 추적해 해결합니다.",
        followUp:
          "GC의 Stop-the-World가 OS의 Swap과 만나면 왜 치명적인 연쇄 장애로 이어질 수 있나요?",
      },
    ],
    examTraps: [
      {
        trap: "가상 메모리 크기(VSZ)와 실제 물리 메모리 점유량(RSS)을 동일시함",
        reason:
          "Demand Paging 때문에 프로세스가 가상 주소 공간을 예약(`mmap`/`malloc`)해도 실제 페이지에 접근해 Page Fault가 나기 전까지는 물리 프레임(RSS)을 차지하지 않습니다.",
        fix:
          "모니터링 시 VSZ가 아니라 실제 물리 점유인 **RSS(또는 컨테이너 `working_set_bytes`)**를 기준으로 메모리 포화를 판단해야 합니다.",
      },
      {
        trap: "Minor Page Fault도 디스크 I/O가 발생하므로 무조건 0으로 없애야 한다고 생각함",
        reason:
          "Minor Fault는 디스크 접근 없이 이미 메모리에 있는 공유 라이브러리 연결이나 최초 Zero-fill 프레임 할당 과정이므로 정상 실행에서도 흔히 발생합니다. 진짜 병목은 디스크/Swap I/O를 동반하는 **Major Page Fault**입니다.",
        fix:
          "Major Fault(`majflt/s`)와 `si/so` 지표를 중심으로 병목을 진단하세요.",
      },
    ],
    studyChecklist: [
      "4단계 페이지 테이블 구조와 TLB Hit/Miss 동작 흐름을 설명할 수 있다.",
      "Minor vs Major Page Fault, Copy-on-Write, Thrashing의 인과관계를 구분할 수 있다.",
      "OS OOM Killer(SIGKILL)와 런타임 GC Stop-the-World·Off-Heap 메모리 관리 포인트를 설명할 수 있다.",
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
    title: "동시성 제어: Race Condition, Mutex/Semaphore/CAS와 데드락",
    subtitle:
      "원자적 CPU 명령어(CAS)·Spinlock vs Sleep Lock·메모리 가시성부터 코프만 데드락 4조건과 예방까지",
    updatedAt: "2026-12-28",
    estimatedMinutes: 40,
    summaryPoints: [
      {
        label: "경쟁 상태와 임계 구역의 본질",
        text: "`count++` 같은 비원자적 연산(Read-Modify-Write)이 멀티코어에서 인터리빙되거나 컴파일러·CPU가 명령어를 재배치하면 **Race Condition**과 가시성 깨짐이 발생하며, 이를 보호하는 코드 구간을 **Critical Section**이라 합니다.",
      },
      {
        label: "Spinlock/Mutex/Semaphore/CAS 트레이드오프",
        text: "**Mutex**는 소유권 기반 상호 배제(대기 시 Sleep), **Semaphore**는 허용 개수(N) 카운팅 신호, **CAS(Compare-And-Swap)**는 커널 개입 없이 CPU 원자 명령어(`LOCK CMPXCHG`)로 Lock-Free 동기화를 구현합니다.",
      },
      {
        label: "데드락 4가지 필요충분조건과 대응",
        text: "**상호 배제·점유 대기·비선점·순환 대기** 4조건이 모두 성립할 때 교착 상태가 발생하며, 실무에서는 주로 **락 획득 순서 고정**으로 순환 대기를 깨고 타임아웃(`tryLock`)으로 복구합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "mutex-semaphore-spinlock",
        term: "Spinlock vs Mutex vs Semaphore",
        englishTerm: "Synchronization Primitives",
        oneLineDef:
          "임계 구역 진입을 제어할 때 대기 스레드를 CPU에서 돌릴지(Busy Waiting) 커널 큐에 재울지(Blocking), 그리고 동시 허용 개수를 몇 개로 둘지에 따른 동기화 기본 단위입니다.",
        whyItExists:
          "경합 시간의 길이(수 나노초 vs 수 밀리초)와 동시성 요구(단일 소유 배제 vs 리소스 풀 제한)에 따라 컨텍스트 스위칭 비용과 CPU 낭비 사이의 최적점을 선택해야 하기 때문입니다.",
        howItWorks: [
          "**Spinlock**: 락을 얻을 때까지 `while(!cas(...))` 루프를 돌며 CPU를 점유합니다. 컨텍스트 스위칭이 없어 극히 짧은 임계 구역(커널 내부 등)에 유리하지만, 단일 코어나 긴 대기에서는 CPU를 100% 낭비합니다.",
          "**Mutex (Futex 기반)**: 초기 몇 사이클은 유저 공간에서 원자 연산으로 획득을 시도하고, 경합이 발생하면 커널(`futex_wait`)에 의해 스레드를 Sleep 큐로 옮겨 CPU를 양보합니다. **락을 건 스레드만 해제할 수 있는 소유권(Ownership)**을 가집니다.",
          "**Semaphore**: 내부 카운터(`permits`)로 최대 N개 스레드의 동시 접근을 허용하며, 소유권이 없어 A 스레드가 `wait(P)`하고 B 스레드가 `signal(V)`하는 생산자-소비자 신호 전달에도 쓰입니다.",
          "**Priority Inversion 주의**: 낮은 우선순위 스레드가 Mutex를 쥔 상태에서 중간 우선순위 스레드에 선점당해 높은 우선순위 스레드가 무한 대기할 수 있으며, Priority Inheritance(우선순위 상속)로 완화합니다.",
        ],
        comparison: {
          title: "주요 동기화 기법 메커니즘 및 적용 시나리오 비교",
          headers: ["기법", "대기 방식 및 소유권", "적합한 사용처 / 주의점"],
          rows: [
            ["Spinlock", "Busy Waiting (유저/커널 루프), 소유권 있음", "수십~수백 ns 이내 짧은 임계 구역, 멀티코어 환경 필수"],
            ["Mutex (Futex)", "경합 시 커널 Sleep 전환, 소유권 있음", "일반 애플리케이션 임계 구역, 우선순위 역전 주의"],
            ["Semaphore (Counting)", "Sleep 전환, 소유권 없음(신호 전달 가능)", "커넥션 풀·동시 요청 수(N) 제한, 1이면 바이너리 세마포어"],
            ["Read-Write Lock", "다수 Reader 동시 허용, Writer 독점", "읽기 압도적(>90%) 워크로드, Writer Starvation 주의"],
          ],
        },
        mentalModel:
          "Spinlock은 화장실 문 앞에서 1초마다 손잡이를 흔들며 서 있는 것, Mutex는 의자에 앉아 자다가 앞사람이 깨워주는 것, Semaphore는 열쇠 N개가 걸린 게시판입니다.",
      },
      {
        id: "cas-aba-lockfree",
        term: "원자적 CAS 연산과 ABA 문제",
        englishTerm: "Compare-And-Swap & ABA Problem",
        oneLineDef:
          "커널 락 없이 하드웨어 CPU의 단일 원자 명령어(`CMPXCHG` 등)로 메모리 기대값과 현재값을 비교·교체하는 Lock-Free 동기화 기반입니다.",
        whyItExists:
          "Mutex의 커널 모드 전환·스레드 스케줄링·데드락 위험을 피하면서도 높은 동시성 카운터나 논블로킹 자료구조를 구현하기 위해서입니다.",
        howItWorks: [
          "**하드웨어 원자성 보장**: `CAS(addr, expected, newVal)`는 x86의 `LOCK CMPXCHG`처럼 캐시 라인 락 또는 MESI 독점 권한(`RFO`)을 통해 다른 코어의 개입 없이 읽기와 쓰기를 한 번에 완결합니다.",
          "**Optimistic Retry Loop**: 다른 스레드가 값을 먼저 바꿔 CAS가 실패하면 실패를 반환받고 루프를 돌며 최신 값을 다시 읽어 재시도합니다.",
          "**ABA 문제**: 스레드 1이 값 `A`를 읽고 잠깐 멈춘 사이 스레드 2가 `A → B → A`로 바꾼 뒤 되돌려놓으면, 스레드 1의 CAS는 값이 여전히 `A`이므로 변경이 없었던 것으로 오판하고 성공합니다(Lock-Free 연결 리스트에서 해제된 노드 참조 버그 유발).",
          "**해결책**: 값과 함께 단조 증가하는 버전 번호(Stamp)를 묶어 검사하는 `AtomicStampedReference`나 Double-Width CAS(`CMPXCHG16B`), Hazard Pointer를 사용합니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "LOCK Prefix (x86)",
            role: "캐시 일관성 프로토콜을 통해 해당 캐시 라인의 배타적 접근을 보장하는 명령어 접두사",
          },
          {
            name: "LL/SC (ARM)",
            role: "Load-Linked / Store-Conditional 쌍으로 타 코어 수정 여부를 하드웨어가 추적(ABA 일부 완화)",
          },
          {
            name: "Memory Fence / Ordering",
            role: "`Acquire/Release` 또는 `SeqCst`로 락 경계 밖으로의 명령어 재배치 차단",
          },
        ],
        mentalModel:
          "문서를 수정할 때 잠금장치 대신 '내가 본 초안 버전이 3번 그대로면 4번으로 저장해 줘'라고 요청하는 방식이지만, 누가 3→5→3으로 바꿔치기했는지까지 잡으려면 타임스탬프(Stamp)가 필요합니다.",
      },
      {
        id: "deadlock-coffman",
        term: "데드락(Deadlock) 4대 조건과 실무 대응",
        englishTerm: "Coffman Conditions & Deadlock Prevention",
        oneLineDef:
          "둘 이상의 스레드가 서로가 점유한 자원의 해제를 기다리며 영원히 진행하지 못하는 교착 상태와 이를 깨기 위한 구조적 조건입니다.",
        whyItExists:
          "복수의 락을 중첩 획득하는 복잡한 비즈니스 로직에서 락 순서가 엇갈리면 서비스 스레드 풀이 순식간에 전멸하는 장애를 예방하기 위해서입니다.",
        howItWorks: [
          "**상호 배제(Mutual Exclusion)**: 자원은 한 번에 한 스레드만 점유 가능해야 합니다.",
          "**점유 대기(Hold and Wait)**: 최소 하나의 자원을 쥔 채로 다른 스레드가 가진 자원을 추가로 기다립니다.",
          "**비선점(No Preemption)**: 다른 스레드가 가진 자원을 강제로 빼앗을 수 없고 자발적 반납만 기다립니다.",
          "**순환 대기(Circular Wait)**: T1→T2→...→T1 형태로 자원 대기 그래프에 사이클이 형성됩니다. 실무에서는 **전역 락 순서(Lock Ordering)** 강제나 `tryLock(timeout)`으로 이 조건을 깨뜨립니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "Deadlock (교착)",
            role: "모든 관련 스레드가 Blocked 상태로 대기하며 CPU를 쓰지 않고 멈춤",
          },
          {
            name: "Livelock (라이브락)",
            role: "양보를 반복하며 상태는 계속 변하지만 아무 작업도 진척되지 않고 CPU만 소모",
          },
          {
            name: "Starvation (기아)",
            role: "우선순위/정책 불균형으로 특정 스레드가 영구히 자원을 할당받지 못함(Fair Lock으로 완화)",
          },
        ],
        mentalModel:
          "좁은 외나무다리 양쪽에서 마주 온 두 사람이 비켜주지 않는 상태가 데드락, 서로 같은 방향으로 동시에 비켜주며 계속 막히는 상태가 라이브락입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "01",
        title: "유저 공간 Fast-Path 원자 시도",
        detail:
          "스레드가 임계 구역 진입 전 `CAS` 명령으로 락 플래그를 `0 → 1`로 변경 시도하며, 경합이 없으면 커널 호출 없이 즉시 진입합니다.",
        tag: "Fast-Path",
      },
      {
        step: "02",
        title: "짧은 스핀 또는 커널 Futex 대기",
        detail:
          "이미 락이 점유된 경우 Adaptive Spin 후에도 실패하면 `futex_wait` 시스템 콜로 스레드 상태를 Waiting으로 바꾸고 대기 큐에 등록합니다.",
        tag: "Contention",
      },
      {
        step: "03",
        title: "임계 구역 실행 및 Memory Barrier",
        detail:
          "락을 획득한 스레드만 공유 상태를 변경하며, Acquire/Release 메모리 배리어가 앞뒤 연산의 하드웨어 재정렬을 방지합니다.",
        tag: "Critical Section",
      },
      {
        step: "04",
        title: "락 해제 및 대기 스레드 기상",
        detail:
          "상태를 `0`으로 복구한 뒤 대기 큐가 비어 있지 않으면 `futex_wake`로 다음 스레드를 Runnable 상태로 깨웁니다.",
        tag: "Wakeup",
      },
    ],
    architectureMermaid: `flowchart LR
  Req["Thread Requests Lock"] --> CAS["User-space CAS (Fast-Path)"]
  CAS -->|"Success (No Contention)"| CS["Execute Critical Section"]
  CAS -->|"Fail (Contended)"| Spin["Adaptive Spin / Futex Wait"]
  Spin -->|"Kernel Sleep Queue"| Wake["Woken by Owner Unlock"]
  Wake --> CAS
  CS --> Unlock["Release Barrier + Unlock (futex_wake)"]`,
    diagramCaption:
      "현대 Futex 기반 Mutex의 유저 공간 Fast-Path CAS 시도와 경합 시 커널 대기/기상 흐름",
    decisionMatrix: [
      {
        scenario: "단순 카운터, 상태 플래그, 통계 집계 등 단일 변수 원자 업데이트",
        choice: "CAS 기반 Atomic 타입(고경합 시 `LongAdder` / Sharded Counter)",
        why: "커널 컨텍스트 스위칭 없이 하드웨어 원자 명령어로 처리되어 저·중경합에서 압도적으로 빠릅니다.",
        pitfall: "극단적인 쓰기 경합에서 무지성 CAS 루프는 캐시 라인 핑퐁과 CPU 100% 스핀을 유발합니다.",
      },
      {
        scenario: "복수 변수 일관성 유지나 외부 I/O가 포함되지 않은 복합 메모리 조작",
        choice: "Mutex / ReentrantLock (다수 락 필요 시 ID 오름차순 획득)",
        why: "여러 필드를 한 번에 일관되게 보호할 수 있고, 경합 시 스레드를 재워 CPU를 양보합니다.",
        pitfall: "락을 쥔 채로 네트워크 호출이나 중첩 락을 역순으로 잡으면 스레드 고갈 및 데드락이 발생합니다.",
      },
      {
        scenario: "동시 접속 가능한 외부 API 호출 또는 DB 커넥션 풀 동시 접근 수 제한",
        choice: "Counting Semaphore(허용량 N) 또는 Token Bucket",
        why: "상호 배제가 아니라 최대 동시성(Concurrency Limit)을 제어해 하류 시스템 과부하를 막아야 하기 때문입니다.",
        pitfall: "Semaphore를 획득한 뒤 `finally` 블록에서 `release()`를 누락하면 영구적 허가 누수(Permit Leak)가 생깁니다.",
      },
    ],
    interviewQAs: [
      {
        id: "qa-mutex-vs-semaphore",
        question:
          "Binary Semaphore(permits=1)와 Mutex는 둘 다 한 번에 하나의 스레드만 통과시키는데, 어떤 본질적인 차이가 있나요?",
        intent:
          "단순 동시 실행 수(1개)를 넘어 소유권(Ownership), 우선순위 상속(Priority Inheritance), 신호 전달 용도의 차이를 아는지 평가합니다.",
        modelAnswer:
          "가장 큰 차이는 **소유권(Ownership)**입니다. Mutex는 락을 획득한 스레드만이 해당 락을 해제할 수 있는 '상호 배제' 도구이며, 이를 바탕으로 OS가 우선순위 역전 방지를 위한 Priority Inheritance나 재귀 락(Reentrant) 등을 구현할 수 있습니다. 반면 Binary Semaphore는 소유권이 없는 신호 메커니즘이므로 스레드 A가 `wait()`로 잠근 것을 스레드 B가 `signal()`로 깨워줄 수 있어 생산자-소비자 간 실행 순서 동기화에 주로 사용됩니다.",
        followUp:
          "Spinlock을 단일 CPU 코어 환경에서 사용하면 왜 절대 안 되나요?",
      },
      {
        id: "qa-cas-pros-cons",
        question:
          "CAS 기반 Lock-Free 알고리즘은 Mutex보다 항상 빠른가요? 단점과 ABA 문제 해결 방법을 설명해 주세요.",
        intent:
          "Lock-Free의 경합 특성(Busy Retry, 캐시 핑퐁)과 메모리 모델상의 ABA 문제에 대한 깊은 이해를 확인합니다.",
        modelAnswer:
          "항상 빠르지는 않습니다. 경합이 낮거나 중간일 때는 커널 슬립/웨이크업 오버헤드가 없는 CAS가 훨씬 빠르지만, 수십 개 스레드가 동시에 한 변수를 수정하는 고경합 상황에서는 대부분 스레드가 CAS 실패 후 재시도 루프를 돌며 CPU와 캐시 인터커넥트(MESI RFO)를 포화시켜 오히려 Mutex보다 느려질 수 있습니다. 또한 값이 `A → B → A`로 바뀐 뒤 되돌아왔을 때 변경이 없던 것으로 착각하는 **ABA 문제**가 발생할 수 있어, 값과 단조 증가 버전(Stamp)을 함께 비교하는 `AtomicStampedReference`나 Hazard Pointer로 해결해야 합니다.",
        followUp:
          "실제 장애에서 애플리케이션 스레드들이 데드락에 빠졌는지 어떻게 탐지하고 복구하나요?",
      },
    ],
    examTraps: [
      {
        trap: "`volatile` 키워드만 붙이면 `count++` 연산도 스레드 안전(Thread-Safe)해진다고 착각함",
        reason:
          "`volatile`은 메모리 가시성(Visibility)과 재배치 방지만 보장할 뿐, `읽기 → +1 → 쓰기` 세 단계로 나뉘는 복합 연산의 원자성(Atomicity)은 보장하지 못합니다.",
        fix:
          "복합 연산에는 반드시 `Atomic*`(CAS) 또는 `Mutex/synchronized`를 사용해야 합니다.",
      },
      {
        trap: "데드락 4조건 중 하나만 깨면 되므로 상호 배제(Mutual Exclusion)를 제거하면 된다고 대답함",
        reason:
          "쓰기 락이나 프린터·계좌 잔액 같은 비공유 자원은 본질적으로 상호 배제가 필수이므로 상호 배제를 없애는 것은 비현실적입니다.",
        fix:
          "실무에서 가장 현실적으로 깨는 조건은 **순환 대기(락 획득 순서 고정)**와 **점유 대기(`tryLock`으로 실패 시 기존 락 반납)**입니다.",
      },
    ],
    studyChecklist: [
      "Mutex, Semaphore, Spinlock, Read-Write Lock의 대기 방식과 소유권 차이를 설명할 수 있다.",
      "CAS의 동작 원리, 고경합 시 한계, ABA 문제와 Stamp 기반 해결책을 말할 수 있다.",
      "코프만 데드락 4조건을 나열하고 실무 코드에서 순환 대기를 끊는 패턴을 적용할 수 있다.",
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
