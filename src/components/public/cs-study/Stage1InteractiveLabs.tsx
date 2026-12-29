"use client";

import { AlertTriangle, CheckCircle2, Cpu, Gauge, Lock, ShieldCheck } from "lucide-react";
import { useState } from "react";

interface LatencyTier {
  id: string;
  label: string;
  timeText: string;
  relativeScale: string;
  distanceAnalogy: string;
  barPercent: number;
  implication: string;
}

const LATENCY_TIERS: readonly LatencyTier[] = [
  {
    id: "l1",
    label: "L1 캐시",
    timeText: "0.5 ns",
    relativeScale: "1× (기준)",
    distanceAnalogy: "1m (내 책상 위)",
    barPercent: 8,
    implication:
      "CPU 코어 바로 옆 SRAM. 루프 내 지역 변수가 여기에 머물면 연산 병목이 거의 없습니다.",
  },
  {
    id: "l2",
    label: "L2 캐시",
    timeText: "7 ns",
    relativeScale: "14×",
    distanceAnalogy: "14m (방 안 반대편)",
    barPercent: 22,
    implication:
      "여전히 나노초 단위 초고속 영역. 작은 자료구조나 핫 루프 데이터가 주로 적중합니다.",
  },
  {
    id: "mutex",
    label: "Mutex 락 / 언락",
    timeText: "25 ns",
    relativeScale: "50×",
    distanceAnalogy: "50m (복도 끝)",
    barPercent: 34,
    implication:
      "경합이 없을 때도 락 획득 비용이 듭니다. 경합이 붙어 커널 슬립에 들어가면 마이크로초~밀리초로 뜁니다.",
  },
  {
    id: "ram",
    label: "메인 메모리 (RAM)",
    timeText: "100 ns",
    relativeScale: "200×",
    distanceAnalogy: "200m 밖 편의점",
    barPercent: 52,
    implication:
      "캐시 미스가 나면 200배 느려집니다. 포인터 추적이나 랜덤 메모리 접근이 잦으면 CPU가 기다리며 놉니다.",
  },
  {
    id: "io",
    label: "디스크 / 네트워크 I/O",
    timeText: "10 ms ~ 150 ms",
    relativeScale: "20,000,000× ~ 300,000,000×",
    distanceAnalogy: "타 도시 또는 다른 국가 왕복",
    barPercent: 100,
    implication:
      "L1 캐시 대비 3,000만 배 수준입니다. 불필요한 DB 쿼리 1회·외부 API 호출 1회를 줄이는 게 최적화의 본질입니다.",
  },
];

export function CacheLatencyLab() {
  const [tab, setTab] = useState<"latency" | "false-sharing">("latency");
  const [selectedTierId, setSelectedTierId] = useState<string>("io");
  const [padded, setPadded] = useState<boolean>(false);

  const selectedTier =
    LATENCY_TIERS.find((t) => t.id === selectedTierId) ?? LATENCY_TIERS[0];

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
            Interactive Lab · Latency &amp; Cache Line
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab("latency")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              tab === "latency"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted hover:text-ink"
            }`}
          >
            지연 시간 스케일
          </button>
          <button
            type="button"
            onClick={() => setTab("false-sharing")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              tab === "false-sharing"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted hover:text-ink"
            }`}
          >
            False Sharing 시뮬레이션
          </button>
        </div>
      </div>

      {tab === "latency" ? (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap gap-2">
            {LATENCY_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTierId(tier.id)}
                className={`rounded-[2px] border px-3 py-1.5 text-[12.5px] transition-colors ${
                  tier.id === selectedTier.id
                    ? "border-accent bg-accent-soft font-semibold text-ink"
                    : "border-rule bg-paper text-body hover:border-accent/50"
                }`}
              >
                {tier.label}{" "}
                <span className="font-mono text-[11px] text-muted">
                  ({tier.timeText})
                </span>
              </button>
            ))}
          </div>

          <div className="rounded-[2px] border border-rule bg-paper p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-[15px] font-bold text-ink">
                {selectedTier.label} — {selectedTier.timeText}
              </h4>
              <span className="font-mono text-[12px] font-semibold text-accent">
                L1 대비 {selectedTier.relativeScale}
              </span>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-[2px] bg-cover">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{ width: `${selectedTier.barPercent}%` }}
              />
            </div>

            <div className="mt-3 grid gap-2 text-[13px] sm:grid-cols-2">
              <div className="rounded-[2px] border border-rule bg-cover/50 px-3 py-2">
                <span className="font-mono text-[11px] text-muted uppercase">
                  물리적 거리 비유
                </span>
                <p className="mt-0.5 font-semibold text-ink">
                  {selectedTier.distanceAnalogy}
                </p>
              </div>
              <div className="rounded-[2px] border border-rule bg-cover/50 px-3 py-2">
                <span className="font-mono text-[11px] text-muted uppercase">
                  백엔드 설계 시사점
                </span>
                <p className="mt-0.5 text-body">{selectedTier.implication}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] text-body">
              Core 1은 변수 X만, Core 2는 변수 Y만 계속 수정할 때 64바이트 캐시
              라인 배치에 따른 차이를 확인하세요.
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setPadded(false)}
                className={`rounded-[2px] border px-3 py-1 font-mono text-[11px] ${
                  !padded
                    ? "border-red-500/60 bg-red-500/10 font-semibold text-red-600 dark:text-red-400"
                    : "border-rule bg-paper text-muted"
                }`}
              >
                False Sharing 발생
              </button>
              <button
                type="button"
                onClick={() => setPadded(true)}
                className={`rounded-[2px] border px-3 py-1 font-mono text-[11px] ${
                  padded
                    ? "border-emerald-500/60 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-400"
                    : "border-rule bg-paper text-muted"
                }`}
              >
                Padding 최적화
              </button>
            </div>
          </div>

          <div className="rounded-[2px] border border-rule bg-paper p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[2px] border border-rule bg-cover/50 p-3">
                <div className="flex items-center gap-2 font-mono text-[12px] font-semibold text-ink">
                  <Cpu className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Core 1 → 변수 X 쓰기</span>
                </div>
                <p className="mt-1.5 text-[12.5px] text-body">
                  {padded
                    ? "Cache Line #1(X + 56B Padding)만 단독 소유해 바로 기록합니다."
                    : "Cache Line #1을 수정하자 Core 2의 라인 전체가 Invalid 상태가 됩니다."}
                </p>
              </div>
              <div className="rounded-[2px] border border-rule bg-cover/50 p-3">
                <div className="flex items-center gap-2 font-mono text-[12px] font-semibold text-ink">
                  <Cpu className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Core 2 → 변수 Y 쓰기</span>
                </div>
                <p className="mt-1.5 text-[12.5px] text-body">
                  {padded
                    ? "Cache Line #2(Y + 56B Padding)에서 충돌 없이 병렬로 기록합니다."
                    : "방금 무효화된 Cache Line #1을 다시 퍼 와야 해서 버스 트래픽이 폭발합니다."}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-[2px] border border-rule px-3 py-2 text-[13px]">
              {padded ? (
                <>
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="text-ink">
                    <strong>결과:</strong> 코어별 캐시 라인이 분리되어 락 없는
                    독립 병렬 쓰기 성능을 100% 끌어냅니다.
                  </span>
                </>
              ) : (
                <>
                  <AlertTriangle
                    className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400"
                    aria-hidden="true"
                  />
                  <span className="text-ink">
                    <strong>결과:</strong> 코어를 늘릴수록 캐시 무효화 폭풍이
                    커져 오히려 단일 코어보다 느려질 수 있습니다.
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

interface ConcurrencyMechanism {
  id: string;
  name: string;
  blocking: string;
  overhead: string;
  whenToUse: string;
  caution: string;
}

const CONCURRENCY_MECHANISMS: readonly ConcurrencyMechanism[] = [
  {
    id: "mutex",
    name: "Mutex (상호 배제)",
    blocking: "Yes · 단 1개 스레드만 진입, 나머지는 Block/대기",
    overhead: "높음 (대기 시 커널 전환 및 컨텍스트 스위칭)",
    whenToUse: "단일 DB Row 락, 임계 구역 작업 시간이 길거나 충돌이 잦을 때",
    caution: "락을 쥔 스레드가 지연되면 뒤따르는 모든 요청이 함께 멈춥니다.",
  },
  {
    id: "semaphore",
    name: "Semaphore (카운팅 신호량)",
    blocking: "Yes · 지정된 N개 스레드까지 진입 허용",
    overhead: "중간 (토큰 발급/반납 관리)",
    whenToUse: "DB 커넥션 풀, 외부 API 동시 호출 수 제한(Rate Limiting)",
    caution: "허용치 N을 하류 DB 한계보다 크게 잡으면 커넥션 고갈이 납니다.",
  },
  {
    id: "cas",
    name: "CAS (Compare-And-Swap)",
    blocking: "No · Lock-Free 하드웨어 원자적 연산 + 실패 시 재시도",
    overhead: "낮음 (경합이 적을 때 컨텍스트 스위칭 없음)",
    whenToUse: "동시성 카운터(AtomicLong), DB 낙관적 락(Version 체크)",
    caution: "한 키에 쓰기 경합이 폭주하면 재시도 루프(Spin)로 CPU가 100% 찹니다.",
  },
];

interface DeadlockCondition {
  id: string;
  title: string;
  eng: string;
  practicalToBreak: string;
  solution: string;
}

const DEADLOCK_CONDITIONS: readonly DeadlockCondition[] = [
  {
    id: "mutual",
    title: "1. 상호배제",
    eng: "Mutual Exclusion",
    practicalToBreak: "어려움 — 공유 자원을 여러 스레드가 동시에 쓰면 정합성이 깨집니다.",
    solution: "읽기 전용 데이터는 불변 객체나 스냅샷(MVCC)으로 전환해 배제 자체를 없앱니다.",
  },
  {
    id: "hold-wait",
    title: "2. 점유대기",
    eng: "Hold and Wait",
    practicalToBreak: "중간 — 필요한 락을 한 번에 다 잡거나 못 잡으면 가진 것도 놓습니다.",
    solution: "`tryLock()` 실패 시 이미 잡은 락을 즉시 반납하고 짧은 지터(Jitter) 후 재시도합니다.",
  },
  {
    id: "no-preempt",
    title: "3. 비선점",
    eng: "No Preemption",
    practicalToBreak: "보통 — 강제로 락을 빼앗으면 중간 상태 데이터가 오염될 수 있습니다.",
    solution: "대신 모든 락 획득에 타임아웃(`lock_wait_timeout`, Redis TTL)을 걸어 무한 대기를 끊습니다.",
  },
  {
    id: "circular",
    title: "4. 순환대기 (실무 최우선 타깃)",
    eng: "Circular Wait",
    practicalToBreak: "가장 실용적 — 코드 규칙만으로 교착 고리를 100% 원천 차단할 수 있습니다.",
    solution: "모든 서비스·트랜잭션이 자원 ID 오름차순 등 동일한 순서로만 락을 획득하도록 강제합니다.",
  },
];

export function ConcurrencyDeadlockLab() {
  const [tab, setTab] = useState<"mechanism" | "deadlock">("mechanism");
  const [selectedMechId, setSelectedMechId] = useState<string>("cas");
  const [selectedDeadlockId, setSelectedDeadlockId] = useState<string>("circular");

  const mech =
    CONCURRENCY_MECHANISMS.find((m) => m.id === selectedMechId) ??
    CONCURRENCY_MECHANISMS[0];
  const dl =
    DEADLOCK_CONDITIONS.find((d) => d.id === selectedDeadlockId) ??
    DEADLOCK_CONDITIONS[3];

  return (
    <section className="rounded-[4px] border border-rule bg-cover/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
            Interactive Lab · Concurrency &amp; Deadlock
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab("mechanism")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              tab === "mechanism"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted hover:text-ink"
            }`}
          >
            Mutex vs Semaphore vs CAS
          </button>
          <button
            type="button"
            onClick={() => setTab("deadlock")}
            className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              tab === "deadlock"
                ? "border-accent bg-accent-soft font-semibold text-accent"
                : "border-rule bg-paper text-muted hover:text-ink"
            }`}
          >
            데드락 4조건 타파
          </button>
        </div>
      </div>

      {tab === "mechanism" ? (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap gap-2">
            {CONCURRENCY_MECHANISMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedMechId(item.id)}
                className={`rounded-[2px] border px-3 py-1.5 text-[12.5px] transition-colors ${
                  item.id === mech.id
                    ? "border-accent bg-accent-soft font-semibold text-ink"
                    : "border-rule bg-paper text-body hover:border-accent/50"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="grid gap-3 rounded-[2px] border border-rule bg-paper p-4 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[11px] text-muted uppercase">
                블로킹 여부 / 특성
              </span>
              <p className="mt-1 text-[13.5px] font-medium text-ink">
                {mech.blocking}
              </p>
            </div>
            <div>
              <span className="font-mono text-[11px] text-muted uppercase">
                오버헤드
              </span>
              <p className="mt-1 text-[13.5px] font-medium text-ink">
                {mech.overhead}
              </p>
            </div>
            <div>
              <span className="font-mono text-[11px] text-muted uppercase">
                실무 사용처
              </span>
              <p className="mt-1 text-[13.5px] text-body">{mech.whenToUse}</p>
            </div>
            <div>
              <span className="font-mono text-[11px] text-muted uppercase">
                주의할 함정
              </span>
              <p className="mt-1 text-[13.5px] text-body">{mech.caution}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {DEADLOCK_CONDITIONS.map((cond) => (
              <button
                key={cond.id}
                type="button"
                onClick={() => setSelectedDeadlockId(cond.id)}
                className={`rounded-[2px] border px-3 py-2 text-left transition-colors ${
                  cond.id === dl.id
                    ? "border-accent bg-accent-soft text-ink"
                    : "border-rule bg-paper text-body hover:border-accent/50"
                }`}
              >
                <div className="text-[12.5px] font-semibold">{cond.title}</div>
                <div className="font-mono text-[10.5px] text-muted">
                  {cond.eng}
                </div>
              </button>
            ))}
          </div>

          <div className="space-y-2 rounded-[2px] border border-rule bg-paper p-4">
            <div className="flex items-center gap-2 text-[14px] font-bold text-ink">
              <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>
                {dl.title} ({dl.eng})
              </span>
            </div>
            <p className="text-[13.5px] text-body">
              <strong className="text-ink">제거 난이도:</strong>{" "}
              {dl.practicalToBreak}
            </p>
            <p className="text-[13.5px] text-body">
              <strong className="text-ink">백엔드 해법:</strong> {dl.solution}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
