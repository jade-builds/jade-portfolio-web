"use client";

import {
  Activity,
  Box,
  Database,
  Layers,
  Network,
  Server,
  ShieldAlert,
  Split,
  Zap,
} from "lucide-react";
import { useState } from "react";
export {
  CacheLatencyLab,
  ConcurrencyDeadlockLab,
} from "@/components/public/cs-study/Stage1InteractiveLabs";

export function ArchitectureScaleLab() {
  const tiers = [
    {
      id: "1k",
      qps: "~1,000 QPS",
      bottleneck: "애플리케이션 스레드 & CPU 캐시 (Stage 1)",
      stack: "단일 WAS + 단일 RDBMS",
      action: "불필요한 N+1 제거, 커넥션 풀 적정화, 인덱스 튜닝으로 충분합니다.",
    },
    {
      id: "50k",
      qps: "~50,000 QPS",
      bottleneck: "소켓 연결(C10K) & DB 디스크 읽기 (Stage 2~3)",
      stack: "L4/L7 LB + Multi-WAS + Redis 캐시 + Read Replica",
      action: "Keep-Alive·Non-blocking I/O와 Look-Aside 캐시로 DB 읽기 부하를 90% 이상 걷어냅니다.",
    },
    {
      id: "500k",
      qps: "500,000+ QPS",
      bottleneck: "쓰기 핫스팟 & 연쇄 장애 전파 (Stage 4~5)",
      stack: "DB 샤딩(Consistent Hashing) + Kafka(Outbox/CDC) + Circuit Breaker",
      action: "비동기 이벤트 분리, 대기열 유량 제어, OpenTelemetry 분산 추적이 필수입니다.",
    },
  ];
  const [selected, setSelected] = useState(tiers[1].id);
  const current = tiers.find((t) => t.id === selected) ?? tiers[0];

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex items-center gap-2 border-b border-rule pb-3">
        <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
          Interactive Lab · Scale-Out Bottleneck Explorer
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {tiers.map((tier) => (
          <button
            key={tier.id}
            type="button"
            onClick={() => setSelected(tier.id)}
            className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] transition-colors ${
              tier.id === current.id
                ? "border-accent bg-accent-soft font-semibold text-ink"
                : "border-rule bg-paper text-body hover:border-accent/50"
            }`}
          >
            {tier.qps}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 rounded-[2px] border border-rule bg-paper p-4 sm:grid-cols-3">
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">주 병목 지점</span>
          <p className="mt-1 text-[13.5px] font-semibold text-ink">{current.bottleneck}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">권장 아키텍처</span>
          <p className="mt-1 text-[13.5px] text-body">{current.stack}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">핵심 해법</span>
          <p className="mt-1 text-[13.5px] text-body">{current.action}</p>
        </div>
      </div>
    </section>
  );
}

export function IoModelLab() {
  const models = [
    {
      id: "blocking",
      name: "Blocking I/O (1 Thread / Conn)",
      scanComplexity: "스레드 1만 개 생성 (메모리 ~10GB)",
      contextSwitch: "매우 높음 — C10K에서 스케줄러 마비",
      fit: "단순 내부 툴, 저동시성 동기 RPC",
    },
    {
      id: "select",
      name: "I/O Multiplexing (select / poll)",
      scanComplexity: "O(N) — 매 호출마다 전체 FD 배열 복사·스캔",
      contextSwitch: "중간 — 커널↔유저 FD 복사 병목",
      fit: "연결 수가 수백 개 이하인 레거시 호환",
    },
    {
      id: "epoll",
      name: "epoll / kqueue (Event-driven Reactor)",
      scanComplexity: "O(1) — RB-Tree + Ready List로 활성 FD만 반환",
      contextSwitch: "최소 — 코어 수만큼의 EventLoop 스레드",
      fit: "Nginx, Redis, Netty, 고성능 게이트웨이",
    },
  ];
  const [selected, setSelected] = useState("epoll");
  const current = models.find((m) => m.id === selected) ?? models[2];

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex items-center gap-2 border-b border-rule pb-3">
        <Network className="h-4 w-4 text-accent" aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
          Interactive Lab · Kernel Socket I/O Comparison
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {models.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelected(m.id)}
            className={`rounded-[2px] border px-3 py-1.5 text-[12.5px] transition-colors ${
              m.id === current.id
                ? "border-accent bg-accent-soft font-semibold text-ink"
                : "border-rule bg-paper text-body hover:border-accent/50"
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 rounded-[2px] border border-rule bg-paper p-4 sm:grid-cols-3">
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">스캔 / 메모리 비용</span>
          <p className="mt-1 text-[13.5px] font-semibold text-ink">{current.scanComplexity}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">컨텍스트 스위칭</span>
          <p className="mt-1 text-[13.5px] text-body">{current.contextSwitch}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">대표 사용처</span>
          <p className="mt-1 text-[13.5px] text-body">{current.fit}</p>
        </div>
      </div>
    </section>
  );
}

export function DbInternalsLab() {
  const engines = [
    {
      id: "btree",
      name: "B+Tree (MySQL InnoDB / PostgreSQL)",
      readPath: "루트 → 브랜치 → 리프(3~4 홉) · 리프 연결 리스트로 범위 검색 최강",
      writePath: "랜덤 페이지 갱신(Buffer Pool + WAL 순차 기록)",
      bestFor: "OLTP 트랜잭션, 범위 조회(`BETWEEN`, `ORDER BY`), 조인",
    },
    {
      id: "lsm",
      name: "LSM-Tree (Cassandra / RocksDB / Kafka Log)",
      readPath: "MemTable → Bloom Filter → 다수 SSTable 확인(읽기 증폭 발생)",
      writePath: "메모리 MemTable + 순차 Append Only(랜덤 I/O 0, 백그라운드 Compaction)",
      bestFor: "초당 수십만 건 시계열·로그·채팅 메시지 적재",
    },
  ];
  const [selected, setSelected] = useState("btree");
  const current = engines.find((e) => e.id === selected) ?? engines[0];

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex items-center gap-2 border-b border-rule pb-3">
        <Database className="h-4 w-4 text-accent" aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
          Interactive Lab · B+Tree vs LSM-Tree Trade-off
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {engines.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => setSelected(e.id)}
            className={`rounded-[2px] border px-3 py-1.5 text-[12.5px] transition-colors ${
              e.id === current.id
                ? "border-accent bg-accent-soft font-semibold text-ink"
                : "border-rule bg-paper text-body hover:border-accent/50"
            }`}
          >
            {e.name}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 rounded-[2px] border border-rule bg-paper p-4 sm:grid-cols-3">
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">읽기 경로</span>
          <p className="mt-1 text-[13.5px] text-body">{current.readPath}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">쓰기 경로</span>
          <p className="mt-1 text-[13.5px] text-body">{current.writePath}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">최적 워크로드</span>
          <p className="mt-1 text-[13.5px] font-semibold text-ink">{current.bestFor}</p>
        </div>
      </div>
    </section>
  );
}

export function ResilienceCircuitLab() {
  const states = [
    {
      id: "closed",
      label: "CLOSED (정상)",
      behavior: "모든 요청을 하류 서비스로 통과시키며 슬라이딩 윈도우 에러율을 감시합니다.",
      transition: "에러율 ≥ 50% (또는 슬로우 콜 임계치 초과) 시 OPEN으로 즉시 전환",
    },
    {
      id: "open",
      label: "OPEN (차단 · Fail Fast)",
      behavior: "하류 네트워크 호출 자체를 생략하고 0ms 만에 Fallback 응답을 반환해 스레드 풀을 지킵니다.",
      transition: "대기 시간(예: 30초) 경과 후 HALF-OPEN으로 전이",
    },
    {
      id: "half-open",
      label: "HALF-OPEN (복구 탐색)",
      behavior: "제한된 수(예: 5건)의 시험 요청만 통과시켜 하류 서버가 살아났는지 확인합니다.",
      transition: "성공률 기준 통과 시 CLOSED 복귀 / 실패 시 다시 OPEN",
    },
  ];
  const [selected, setSelected] = useState("open");
  const current = states.find((s) => s.id === selected) ?? states[0];

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex items-center gap-2 border-b border-rule pb-3">
        <ShieldAlert className="h-4 w-4 text-accent" aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
          Interactive Lab · Circuit Breaker State Simulator
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {states.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setSelected(st.id)}
            className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] transition-colors ${
              st.id === current.id
                ? "border-accent bg-accent-soft font-semibold text-ink"
                : "border-rule bg-paper text-body hover:border-accent/50"
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 rounded-[2px] border border-rule bg-paper p-4 sm:grid-cols-2">
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">현재 상태 동작</span>
          <p className="mt-1 text-[13.5px] text-ink">{current.behavior}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">다음 상태 전이 조건</span>
          <p className="mt-1 text-[13.5px] text-body">{current.transition}</p>
        </div>
      </div>
    </section>
  );
}

export function SystemDesignTradeoffLab() {
  const blueprints = [
    { id: "ticket", name: "티켓팅/결제", cap: "CP (일관성)", bottleneck: "DB Lock", pattern: "대기열 큐 + Outbox + CDC" },
    { id: "feed", name: "뉴스 피드", cap: "AP (가용성)", bottleneck: "DB Write (유명인)", pattern: "Fan-out Push/Pull 하이브리드" },
    { id: "url", name: "URL 단축기", cap: "CP (충돌 금지)", bottleneck: "ID 생성 & 조회", pattern: "Snowflake 64bit + Base62 + 302" },
    { id: "rate", name: "Rate Limiter", cap: "AP (Fail-Open)", bottleneck: "원자적 카운트", pattern: "Token Bucket + Redis Lua Script" },
    { id: "search", name: "자동완성/랭킹", cap: "AP (초저지연)", bottleneck: "CPU·정렬 연산", pattern: "Trie Top-K 배치 스왑 / Redis ZSet" },
    { id: "media", name: "미디어 스트리밍", cap: "AP (대역폭)", bottleneck: "Network I/O", pattern: "Presigned URL + Kafka DAG + HLS" },
  ];
  const [selected, setSelected] = useState("ticket");
  const current = blueprints.find((b) => b.id === selected) ?? blueprints[0];

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex items-center gap-2 border-b border-rule pb-3">
        <Activity className="h-4 w-4 text-accent" aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
          Interactive Lab · 6 Blueprints Trade-off Picker
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {blueprints.map((bp) => (
          <button
            key={bp.id}
            type="button"
            onClick={() => setSelected(bp.id)}
            className={`rounded-[2px] border px-3 py-1.5 text-[12.5px] transition-colors ${
              bp.id === current.id
                ? "border-accent bg-accent-soft font-semibold text-ink"
                : "border-rule bg-paper text-body hover:border-accent/50"
            }`}
          >
            {bp.name}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 rounded-[2px] border border-rule bg-paper p-4 sm:grid-cols-3">
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">CAP 포커스</span>
          <p className="mt-1 text-[13.5px] font-semibold text-ink">{current.cap}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">주요 병목</span>
          <p className="mt-1 text-[13.5px] text-body">{current.bottleneck}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">핵심 극복 패턴</span>
          <p className="mt-1 text-[13.5px] font-medium text-accent">{current.pattern}</p>
        </div>
      </div>
    </section>
  );
}

export function ProcessVsThreadLab() {
  const [mode, setMode] = useState<"process" | "thread">("process");
  const [scenario, setScenario] = useState<"crash" | "share" | "switch">("crash");

  const outcome = {
    process: {
      crash:
        "Worker Process #2가 세그폴트/OOM으로 죽어도 Master가 새 프로세스를 띄우면 되고, Worker #1과 #3은 전혀 영향받지 않습니다. (장애 격리 우수)",
      share:
        "각자 가상 주소 공간(Heap/Data)이 분리되어 있어 캐시를 공유하려면 소켓·파이프·Shared Memory 같은 IPC 직렬화 비용이 듭니다.",
      switch:
        "페이지 테이블 포인터(CR3)가 바뀌면서 CPU의 TLB 주소 번역 캐시가 Flush 되어 초기 메모리 접근 페널티가 큽니다.",
    },
    thread: {
      crash:
        "Worker Thread #2에서 처리되지 않은 OOM이나 네이티브 크래시가 나면 같은 주소 공간을 쓰는 프로세스 전체(모든 스레드)가 함께 죽습니다.",
      share:
        "Heap과 Data 영역을 공유하므로 별도 IPC 없이 객체 참조만으로 초고속 데이터 공유가 가능합니다. 단, Mutex/CAS 동기화가 필수입니다.",
      switch:
        "같은 프로세스 내 전환은 CR3(주소 공간)를 유지하므로 TLB Flush가 일어나지 않아 레지스터와 SP만 가볍게 교체합니다.",
    },
  }[mode][scenario];

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
        <div className="flex items-center gap-2">
          <Split className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
            Interactive Lab · Process vs Thread Memory &amp; Fault Simulator
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode("process")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] ${
              mode === "process"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted"
            }`}
          >
            Multi-Process (격리)
          </button>
          <button
            type="button"
            onClick={() => setMode("thread")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] ${
              mode === "thread"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted"
            }`}
          >
            Multi-Thread (공유)
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {[
          { id: "crash" as const, label: "시나리오 1: 워커 1개 크래시" },
          { id: "share" as const, label: "시나리오 2: 인메모리 캐시 공유" },
          { id: "switch" as const, label: "시나리오 3: 컨텍스트 스위칭" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setScenario(item.id)}
            className={`rounded-[2px] border px-3 py-1.5 text-[12.5px] ${
              scenario === item.id
                ? "border-accent bg-accent-soft font-semibold text-ink"
                : "border-rule bg-paper text-body"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-[2px] border border-rule bg-paper p-4">
        <div className="flex items-center gap-2 font-mono text-[11.5px] font-semibold text-accent">
          <Server className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{mode === "process" ? "PCB × 3 (독립 주소 공간)" : "PCB × 1 + TCB × 3 (Heap 공유 · Stack 격리)"}</span>
        </div>
        <p className="mt-2 text-[14px] leading-relaxed text-ink">{outcome}</p>
      </div>
    </section>
  );
}

export function K8sPodTroubleshootLab() {
  const cases = [
    {
      id: "crashloop",
      status: "CrashLoopBackOff",
      symptom: "컨테이너가 떴다가 Exit Code 1/137 등으로 즉시 죽고 재시작 대기가 지수적으로 늘어남",
      cmd: "kubectl logs <pod> --previous && kubectl describe pod <pod>",
      fix: "애플리케이션 설정/DB 접속 오류(Exit 1) 또는 Liveness Probe 초기 지연 부족 확인. 이전 컨테이너 로그(`--previous`)가 핵심입니다.",
    },
    {
      id: "oom",
      status: "OOMKilled (Exit 137)",
      symptom: "메모리 Limits 초과로 커널 cgroup OOM Killer가 컨테이너에 SIGKILL 전송",
      cmd: "kubectl describe pod <pod> | grep -A5 Last\\ State",
      fix: "JVM `-Xmx`를 파드 `resources.limits.memory`의 70~75%로 제한해 Native/Metaspace 여유를 확보하세요.",
    },
    {
      id: "pending",
      status: "Pending",
      symptom: "스케줄러가 파드를 배치할 워커 노드를 찾지 못해 대기 중",
      cmd: "kubectl describe pod <pod> | grep -A8 Events",
      fix: "노드의 가용 `Requests` 자원 부족, `Taint/Toleration` 불일치, 또는 `PVC` 바인딩 실패 여부를 Events에서 확인합니다.",
    },
    {
      id: "imagepull",
      status: "ImagePullBackOff",
      symptom: "컨테이너 레지스트리에서 이미지를 내려받지 못함",
      cmd: "kubectl describe pod <pod> | grep -i image",
      fix: "이미지 태그 오타, 프라이빗 레지스트리 `imagePullSecrets` 누락 또는 네트워크 정책 차단 여부를 점검합니다.",
    },
    {
      id: "service503",
      status: "Running인데 503 접속 불가",
      symptom: "파드는 Running/Ready인데 Service IP로 트래픽이 전달되지 않음",
      cmd: "kubectl get endpoints <svc> && kubectl get svc <svc> -o yaml",
      fix: "Service `selector`와 Pod `labels` 불일치, `targetPort` 오기재, 또는 Readiness Probe 실패로 Endpoints가 비어 있는지 확인합니다.",
    },
  ];
  const [selected, setSelected] = useState("crashloop");
  const current = cases.find((c) => c.id === selected) ?? cases[0];

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex items-center gap-2 border-b border-rule pb-3">
        <Box className="h-4 w-4 text-accent" aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
          Interactive Lab · Kubernetes Pod Troubleshooting Navigator
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {cases.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item.id)}
            className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] transition-colors ${
              item.id === current.id
                ? "border-accent bg-accent-soft font-semibold text-ink"
                : "border-rule bg-paper text-body hover:border-accent/50"
            }`}
          >
            {item.status}
          </button>
        ))}
      </div>
      <div className="mt-3 space-y-3 rounded-[2px] border border-rule bg-paper p-4">
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">발생 원인 / 증상</span>
          <p className="mt-1 text-[13.5px] font-semibold text-ink">{current.symptom}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">1순위 진단 명령어</span>
          <pre className="mt-1 overflow-x-auto rounded-[2px] bg-[#0d1420] px-3 py-2 font-mono text-[12px] text-[#e6edf6]">
            <code>{current.cmd}</code>
          </pre>
        </div>
        <div>
          <span className="font-mono text-[11px] text-muted uppercase">실무 조치</span>
          <p className="mt-1 text-[13.5px] text-body">{current.fix}</p>
        </div>
      </div>
    </section>
  );
}

export function RedisInternalsLab() {
  const [tab, setTab] = useState<"eventloop" | "lock">("eventloop");
  const [cmdType, setCmdType] = useState<"safe" | "keys">("safe");
  const [lockStep, setLockStep] = useState<"acquire" | "watchdog" | "release">("acquire");

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
            Interactive Lab · Redis Single-Thread &amp; Distributed Lock
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab("eventloop")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] ${
              tab === "eventloop"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted"
            }`}
          >
            Event Loop 블로킹 체감
          </button>
          <button
            type="button"
            onClick={() => setTab("lock")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] ${
              tab === "lock"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted"
            }`}
          >
            분산 락 &amp; Lua 원자 해제
          </button>
        </div>
      </div>

      {tab === "eventloop" ? (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCmdType("safe")}
              className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] ${
                cmdType === "safe"
                  ? "border-emerald-500/60 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-400"
                  : "border-rule bg-paper text-body"
              }`}
            >
              SCAN + O(1) GET/ZADD
            </button>
            <button
              type="button"
              onClick={() => setCmdType("keys")}
              className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] ${
                cmdType === "keys"
                  ? "border-red-500/60 bg-red-500/10 font-semibold text-red-600 dark:text-red-400"
                  : "border-rule bg-paper text-body"
              }`}
            >
              KEYS * / FLUSHALL / 대용량 HGETALL
            </button>
          </div>
          <div className="rounded-[2px] border border-rule bg-paper p-4 text-[13.5px] leading-relaxed text-ink">
            {cmdType === "safe" ? (
              <p>
                <strong>정상 처리:</strong> I/O 멀티플렉서(`epoll`)가 수만 연결을 동시에 받고, 단일 명령 실행 스레드는 O(1)~O(log N) 명령을 0.1ms 미만으로 순차 실행해 락 경합 없이 초당 수십만 OPS를 유지합니다.
              </p>
            ) : (
              <p>
                <strong>장애 발생:</strong> 명령 실행 엔진이 싱글 스레드이기 때문에 `KEYS *`가 2초 걸리면, 그 2초 동안 뒤따르는 모든 클라이언트의 단순 `GET`/`SET` 요청까지 타임아웃이 연쇄 발생합니다. 운영에서는 반드시 `SCAN`과 `UNLINK`(비동기 삭제)를 써야 합니다.
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "acquire" as const, label: "1. 획득 (SET NX PX)" },
              { id: "watchdog" as const, label: "2. TTL 연장 (Watchdog)" },
              { id: "release" as const, label: "3. 안전 해제 (Lua Script)" },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setLockStep(st.id)}
                className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] ${
                  lockStep === st.id
                    ? "border-accent bg-accent-soft font-semibold text-ink"
                    : "border-rule bg-paper text-body"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
          <div className="rounded-[2px] border border-rule bg-paper p-4 text-[13.5px] leading-relaxed text-ink">
            {lockStep === "acquire" ? (
              <p>
                <code>SET lock_key uuid NX PX 10000</code> — 키가 없을 때만(<code>NX</code>) 내 고유 토큰(<code>uuid</code>)과 만료 시간(<code>PX</code>)을 단일 명령으로 원자적 기록합니다. 락 획득자가 크래시 나도 TTL 후 자동 해제됩니다.
              </p>
            ) : lockStep === "watchdog" ? (
              <p>
                비즈니스 로직이나 GC Stop-the-world로 TTL 10초를 넘길 위험이 있다면, Redisson Watchdog 같은 백그라운드 타이머가 작업 완료 전까지 TTL을 주기적으로 연장해 조기 만료로 인한 이중 진입을 막습니다.
              </p>
            ) : (
              <p>
                단순 <code>DEL lock_key</code>는 내 락이 만료된 뒤 남이 잡은 락을 지울 수 있어 위험합니다. Lua Script로 <code>GET == uuid</code> 검증과 <code>DEL</code>을 단일 원자 연산으로 실행해야 안전합니다.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export function KafkaInternalsLab() {
  const [tab, setTab] = useState<"partition" | "dualwrite">("partition");
  const [rebalanceMode, setRebalanceMode] = useState<"eager" | "coop">("coop");
  const [writeMode, setWriteMode] = useState<"dual" | "outbox">("outbox");

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
            Interactive Lab · Kafka Partitioning &amp; Outbox CDC
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab("partition")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] ${
              tab === "partition"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted"
            }`}
          >
            파티션 &amp; 리밸런싱
          </button>
          <button
            type="button"
            onClick={() => setTab("dualwrite")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] ${
              tab === "dualwrite"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted"
            }`}
          >
            Dual-Write vs Outbox+CDC
          </button>
        </div>
      </div>

      {tab === "partition" ? (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRebalanceMode("eager")}
              className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] ${
                rebalanceMode === "eager"
                  ? "border-red-500/60 bg-red-500/10 font-semibold text-red-600 dark:text-red-400"
                  : "border-rule bg-paper text-body"
              }`}
            >
              Eager Rebalancing (Stop-the-World)
            </button>
            <button
              type="button"
              onClick={() => setRebalanceMode("coop")}
              className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] ${
                rebalanceMode === "coop"
                  ? "border-emerald-500/60 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-400"
                  : "border-rule bg-paper text-body"
              }`}
            >
              Cooperative Sticky + Static Membership
            </button>
          </div>
          <div className="rounded-[2px] border border-rule bg-paper p-4 text-[13.5px] leading-relaxed text-ink">
            {rebalanceMode === "eager" ? (
              <p>
                <strong>전체 정지(Stop-the-World):</strong> 컨슈머 1대가 롤링 배포로 재시작되면 그룹 내 모든 컨슈머가 기존 파티션 소유권을 전부 반납한 뒤 재할당할 때까지 소비가 멈추며 Consumer Lag가 급증합니다.
              </p>
            ) : (
              <p>
                <strong>점진적 재배치:</strong> <code>CooperativeStickyAssignor</code>는 이동이 필요한 일부 파티션만 떼어내 넘기고 나머지는 중단 없이 계속 소비합니다. 여기에 <code>group.instance.id</code>를 두면 짧은 재시작 동안 리밸런싱 자체를 건너뜁니다.
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setWriteMode("dual")}
              className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] ${
                writeMode === "dual"
                  ? "border-red-500/60 bg-red-500/10 font-semibold text-red-600 dark:text-red-400"
                  : "border-rule bg-paper text-body"
              }`}
            >
              애플리케이션 Dual-Write
            </button>
            <button
              type="button"
              onClick={() => setWriteMode("outbox")}
              className={`rounded-[2px] border px-3 py-1.5 font-mono text-[12px] ${
                writeMode === "outbox"
                  ? "border-emerald-500/60 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-400"
                  : "border-rule bg-paper text-body"
              }`}
            >
              Transactional Outbox + Debezium CDC
            </button>
          </div>
          <div className="rounded-[2px] border border-rule bg-paper p-4 text-[13.5px] leading-relaxed text-ink">
            {writeMode === "dual" ? (
              <p>
                <strong>데이터 유실/불일치 위험:</strong> DB 커밋 성공 후 Kafka 발행 직전 서버가 죽으면 이벤트가 영구 유실됩니다. 반대로 Kafka 먼저 발행 후 DB 롤백되면 존재하지 않는 주문의 유령 이벤트가 전파됩니다.
              </p>
            ) : (
              <p>
                <strong>로컬 ACID로 100% 정합성:</strong> 비즈니스 테이블과 <code>outbox</code> 테이블을 단일 DB 트랜잭션으로 커밋하고, Debezium CDC가 WAL/Binlog를 읽어 Kafka로 발행합니다. 컨슈머는 <code>event_id</code> 멱등 처리로 At-least-once를 완성합니다.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
