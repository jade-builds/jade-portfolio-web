import type { CsSlideDeepDive } from "../types";

export const stage1Slide05DeepDive: CsSlideDeepDive = {
  slug: "slide-05-process-vs-thread",
  stageSlug: "stage-1-os",
  stageTitle: "Stage 1 · Hardware & OS",
  slideNumber: 5,
  imagePath: "/images/cs-slides/stage-1/slide-05.jpg",
  title: "프로세스 vs 스레드: 메모리 격리와 자원 공유",
  subtitle:
    "왜 프로세스는 무겁지만 안전하고, 스레드는 빠르지만 위험한가? 가상 주소 공간(Code/Data/Heap/Stack)과 리눅스 커널의 clone()·Copy-on-Write까지 깊게 해부한다.",
  readingMinutes: 10,
  coreQuestion:
    "운영체제는 실행 흐름을 늘릴 때 왜 '프로세스를 하나 더 띄우는 길(격리)'과 '스레드를 하나 더 만드는 길(공유)' 두 갈래를 나누어 놓았을까? 그리고 우리 서비스(Nginx, Tomcat, Python, Redis)는 왜 각기 다른 선택을 했을까?",
  conceptCards: [
    {
      label: "SEGMENT 01 · CODE",
      title: "Code (Text) 영역",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "컴파일된 실행 기계어 명령어가 올라가는 읽기 전용(Read-Only) 메모리 공간입니다.",
      backendImpact:
        "같은 프로세스 안의 모든 스레드가 동일한 기계어 코드를 공유하며, 심지어 같은 바이너리를 실행하는 여러 프로세스도 OS 페이지 테이블을 통해 물리 메모리의 Code 페이지를 공유합니다.",
    },
    {
      label: "SEGMENT 02 · DATA / BSS",
      title: "Data (전역·정적 변수) 영역",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "전역 변수, 정적(static) 변수, 싱글톤 레지스트리 등 프로그램 수명 동안 유지되는 데이터가 놓입니다.",
      backendImpact:
        "멀티스레드 서버에서 static 가변 컬렉션을 락 없이 수정하면 즉시 Race Condition이 터지는 지점입니다. 반대로 멀티프로세스에서는 각 프로세스가 자기만의 사본을 가집니다.",
    },
    {
      label: "SEGMENT 03 · HEAP",
      title: "Heap (동적 할당 객체) 영역",
      sharedOrIsolated: "공유 (Shared)",
      summary:
        "`new`나 `malloc`으로 런타임에 크기가 결정되는 객체들이 저장되며, JVM GC가 관리하는 주 무대이기도 합니다.",
      backendImpact:
        "스레드끼리 별도 직렬화(IPC) 없이 객체 참조만 넘기면 바로 데이터를 공유할 수 있어 빠르지만, 동시에 여러 스레드가 같은 객체를 수정할 때 Mutex/CAS 보호가 필요합니다.",
    },
    {
      label: "SEGMENT 04 · STACK",
      title: "Stack (함수 호출 & 지역 변수) 영역",
      sharedOrIsolated: "격리 (Isolated)",
      summary:
        "각 스레드가 독립적으로 갖는 LIFO 메모리로, 함수 매개변수·지역 변수·리턴 주소가 쌓입니다.",
      backendImpact:
        "스레드마다 Stack(JVM 기본 `-Xss` 1MB)을 따로 떼어주므로 지역 변수는 스레드 안전(Thread-safe)하지만, 스레드 1만 개를 만들면 Stack만으로도 약 10GB가 소모됩니다.",
    },
    {
      label: "KERNEL STRUCT · PCB",
      title: "PCB (Process Control Block)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "PID, 프로세스 상태, 가상 메모리 페이지 테이블 포인터(`CR3` 레지스터), 열린 파일 디스크립터(FD) 테이블을 담습니다.",
      backendImpact:
        "프로세스 간 컨텍스트 스위칭 때는 `CR3`가 바뀌면서 CPU의 주소 번역 캐시(TLB)가 통째로 비워져(Flush) 초기 메모리 접근이 크게 느려집니다.",
    },
    {
      label: "KERNEL STRUCT · TCB",
      title: "TCB (Thread Control Block)",
      sharedOrIsolated: "커널 메타데이터",
      summary:
        "TID, 프로그램 카운터(PC), 스택 포인터(SP), 범용 레지스터 스냅샷만 가볍게 보관합니다.",
      backendImpact:
        "같은 프로세스 내 스레드 전환은 `CR3`(주소 공간)가 그대로 유지되어 TLB Flush가 일어나지 않으므로 프로세스 전환보다 훨씬 가볍습니다.",
    },
  ],
  comparisonTable: {
    title: "PCB(프로세스) vs TCB(스레드) 구조 및 비용 비교",
    headers: ["비교 항목", "프로세스 (Multi-Process)", "스레드 (Multi-Thread)"],
    rows: [
      ["가상 주소 공간", "완전 독립 (각자 페이지 테이블 보유)", "Code · Data · Heap · FD 공유"],
      ["독립 보유 영역", "전 영역 독립 + PCB", "Stack + PC/SP/레지스터 + TCB"],
      ["데이터 통신 방식", "IPC 필요 (Pipe, Socket, Shared Memory)", "Heap 메모리 참조로 즉시 공유 (초고속)"],
      ["컨텍스트 스위칭 비용", "높음 (레지스터 + TLB Flush 발생)", "상대적으로 낮음 (TLB 유지)"],
      ["장애 격리(Blast Radius)", "높음 — 워커 1개가 죽어도 다른 프로세스 생존", "낮음 — OutOfMemory·세그폴트 시 프로세스 전체 종료"],
      ["동기화 필요성", "공유 메모리/파일 접근 시에만 필요", "공유 Heap/Data 접근 시 항상 Race Condition 주의"],
    ],
  },
  kernelDeepDive: {
    title: "커널 내부로 한 걸음 더: Linux에서 둘은 사실 같은 `clone()`에서 태어난다",
    lead: "교과서에서는 프로세스와 스레드를 완전히 다른 존재처럼 가르치지만, 리눅스 커널은 둘 다 `task_struct`로 표현하고 `clone()` 시스템 콜에 어떤 공유 플래그를 넘기느냐로 구분합니다.",
    points: [
      {
        title: "1. `fork()` vs `pthread_create()`의 결정적 플래그 차이",
        detail:
          "`fork()`는 새 `task_struct`를 만들면서 주소 공간·파일 테이블을 복제하는 반면, 스레드를 만드는 `pthread_create()`는 내부적으로 `clone(CLONE_VM | CLONE_FS | CLONE_FILES | CLONE_SIGHAND | CLONE_THREAD)`를 호출합니다. 핵심은 **`CLONE_VM`(가상 메모리 페이지 테이블 공유)** 플래그입니다.",
      },
      {
        title: "2. Copy-on-Write (CoW)와 Redis `BGSAVE` 장애 원리",
        detail:
          "`fork()`를 호출해도 리눅스는 곧바로 10GB 메모리를 복사하지 않습니다. 부모와 자식이 같은 물리 메모리 페이지를 읽기 전용으로 가리키다가, 한쪽이 쓰기(Write)를 시도하는 순간 Page Fault를 일으켜 그 4KB 페이지만 새로 복사합니다. 그래서 Redis가 10GB 메모리를 쥔 채 `BGSAVE`로 `fork()`를 뜰 때 평상시엔 빠르지만, 쓰기 트래픽이 몰려 대부분의 페이지가 수정되면 물리 메모리 사용량이 순식간에 2배로 뛰어 OOM이 터질 수 있습니다.",
      },
      {
        title: "3. 프로세스 전환이 비싼 진짜 이유: TLB Flush와 캐시 냉각",
        detail:
          "다른 프로세스로 컨텍스트 스위칭을 하면 CPU의 `CR3` 레지스터가 새 프로세스의 페이지 테이블 주소로 교체됩니다. 이때 가상→물리 주소 번역 캐시(TLB)가 무효화되어, 전환 직후 메모리 접근마다 RAM의 페이지 테이블을 다시 뒤져야 하는 페널티를 치릅니다(최신 x86 PCID 기능이 이를 일부 완화합니다).",
      },
    ],
  },
  interactiveLabKind: "process-vs-thread",
  codeExample: {
    title: "Heap 공유(Race Condition) vs Stack 격리(Thread-Safe) 실증",
    language: "java",
    code: `public class MemoryIsolationDemo {
    // [Data/Heap 공유] 모든 스레드가 같은 객체를 바라본다 -> 동시 수정 시 값 유실!
    private int sharedCounter = 0;

    public void handleRequest(int delta) {
        // [Stack 격리] 각 스레드의 Stack 프레임에 독립 생성 -> 락이 없어도 절대 섞이지 않음
        int localSnapshot = delta * 2;

        // 위험: sharedCounter++ 는 Load -> Add -> Store 3단계라 스레드 간 충돌
        sharedCounter += localSnapshot;
    }

    // 안전한 대안:
    // 1) 공유 상태를 없애고 Stack/불변 객체 중심으로 설계하거나
    // 2) AtomicInteger(CAS) / synchronized(Mutex)로 임계 구역을 보호한다.
}`,
    explanation:
      "실무에서 '싱글톤 스프링 빈(`@Service`) 안에 멤버 변수(필드)로 상태를 두지 마라'는 규칙의 뿌리가 바로 이것입니다. 빈 인스턴스(Heap)는 모든 요청 스레드가 공유하지만, 메서드 안의 지역 변수(Stack)는 스레드마다 격리되기 때문입니다.",
  },
  realWorldSystems: {
    title: "실무 아키텍처는 프로세스와 스레드를 어떻게 조합하는가",
    headers: ["기술 / 런타임", "실행 모델 선택", "선택 이유와 트레이드오프"],
    rows: [
      [
        "Nginx",
        "Master + 다수 Worker 프로세스 (코어 수)",
        "워커가 C 기반 포인터 버그로 죽어도 다른 워커에 영향이 없고(격리), 각 워커 안에서는 `epoll` 싱글 루프로 수만 연결 처리",
      ],
      [
        "JVM / Tomcat",
        "단일 프로세스 + Worker 스레드 풀",
        "거대한 JVM 힙 캐시와 커넥션 풀을 스레드끼리 즉시 공유. 대신 OOM 시 프로세스 전체가 함께 사망",
      ],
      [
        "Python (Gunicorn/FastAPI)",
        "멀티 프로세스 워커 (GIL 우회)",
        "CPython의 GIL(Global Interpreter Lock) 때문에 멀티스레드로는 CPU 코어를 1개 이상 동시에 못 써 프로세스로 분리",
      ],
      [
        "Go Goroutine / Java 21 Virtual Thread",
        "M:N 유저 레벨 경량 스레드",
        "OS 스레드(1MB Stack) 대신 2KB~수KB 힙 스택을 써서 수십만 동시 실행 흐름을 만들면서도 컨텍스트 스위칭을 유저 공간에서 처리",
      ],
    ],
  },
  deepRecalls: [
    {
      question:
        "같은 프로세스 내 스레드 A→B 전환과 서로 다른 프로세스 P1→P2 전환 중 어느 쪽이 더 느리며, 하드웨어 캐시(TLB) 관점에서 정확한 이유는 무엇일까요?",
      hint: "페이지 테이블 포인터(`CR3`)가 바뀌는지 유지되는지를 비교해 보세요.",
      answer:
        "프로세스 P1→P2 전환이 훨씬 느립니다. 프로세스 전환 시 가상 주소 공간이 바뀌면서 `CR3` 레지스터가 교체되고 **TLB(주소 번역 캐시)가 비워져(Flush)** 초기 메모리 접근마다 RAM 페이지 테이블 조회가 발생합니다. 스레드 전환은 같은 가상 주소 공간을 쓰므로 TLB를 유지한 채 레지스터와 스택 포인터만 바꿉니다.",
      backendTakeaway:
        "마이크로서비스를 과도하게 프로세스로 쪼개면 네트워크 IPC 비용뿐 아니라 OS 스케줄링·캐시 지역성 손실도 함께 커집니다.",
    },
    {
      question:
        "Spring Boot `@Controller`나 `@Service` 클래스 필드에 `private List<String> tempItems = new ArrayList<>();` 같은 가변 상태를 선언하면 장애가 납니다. 이 글에서 배운 메모리 영역 용어로 설명해 보세요.",
      hint: "싱글톤 빈 객체가 어디에 있고, 요청을 처리하는 톰캣 워커 스레드들이 그 영역을 어떻게 쓰는지 떠올려 보세요.",
      answer:
        "싱글톤 빈과 그 필드는 **Heap 영역**에 단 하나만 올라가 모든 요청 스레드가 **공유**합니다. 따라서 A 사용자의 요청 스레드와 B 사용자의 요청 스레드가 동시에 `tempItems`를 읽고 쓰면서 데이터가 뒤섞이거나 `ConcurrentModificationException`이 터집니다. 요청별 임시 데이터는 메서드 안의 지역 변수(**Stack 영역**)에 두어야 각 스레드에 격리됩니다.",
      backendTakeaway:
        "무상태(Stateless) 애플리케이션 설계의 본질은 공유 Heap에 가변 상태를 남기지 않고 Stack과 외부 저장소(Redis/DB)를 쓰는 것입니다.",
    },
    {
      question:
        "Redis 서버(사용 메모리 8GB)가 백그라운드 RDB 스냅샷(`BGSAVE`)을 위해 `fork()`를 실행한 직후에는 메모리를 거의 추가로 안 쓰다가, 10초 뒤 쓰기 요청이 몰리자 서버가 OOMKilled로 죽었습니다. 커널의 어떤 메커니즘 때문일까요?",
      hint: "부모(Redis 메인)와 자식(BGSAVE)이 8GB 페이지를 처음에는 공유하다가 쓰기가 일어날 때 무슨 일이 벌어질까요?",
      answer:
        "리눅스의 **Copy-on-Write(CoW)** 때문입니다. `fork()` 직후에는 부모와 자식이 같은 물리 메모리 페이지를 공유하지만, 10초 동안 Redis 메인이 키를 계속 수정하면 수정된 페이지마다 새 물리 메모리가 복제 할당됩니다. 최악의 경우 8GB + 8GB = 16GB가 필요해져 메모리 Limit을 넘기고 OOM Killer가 작동합니다.",
      backendTakeaway:
        "Redis를 운영하는 서버/파드는 최대 사용 메모리가 전체 RAM의 **50~60%를 넘지 않도록** 여유분을 남겨두어야 `BGSAVE`나 AOF Rewrite 시 안전합니다.",
    },
  ],
  backToChapterId: "ch2-process-thread",
};
