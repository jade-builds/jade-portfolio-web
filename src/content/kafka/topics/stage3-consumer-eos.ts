import type { StudyTopicDetail } from "../../study-hub/types";

export const STAGE3_KAFKA_TOPICS: StudyTopicDetail[] = [
  {
    slug: "kafka-consumer-group-offset-commit",
    stageId: "stage3-consumer-eos",
    title: "Consumer Group 병렬성 원리와 Offset Commit 전략(Auto vs Manual)",
    subtitle:
      "파티션-컨슈머 `1:N` 배타 할당 규칙, `__consumer_offsets` 저장 구조와 `commitSync`/`commitAsync` 조합",
    updatedAt: "2026-12-28",
    estimatedMinutes: 13,
    summaryPoints: [
      {
        label: "병렬성의 상한 = 파티션 수",
        text: "동일 `Consumer Group` 내에서 하나의 파티션은 **최대 1개의 컨슈머 스레드**에만 배타 할당되므로, 컨슈머 수가 파티션 수를 초과하면 초과 컨슈머는 **유휴(Idle)** 상태가 됩니다.",
      },
      {
        label: "`__consumer_offsets` 관리",
        text: "그룹별 커밋 오프셋은 `GroupCoordinator` 브로커가 관리하는 내부 토픽 **`__consumer_offsets`**(Log Compaction 적용)에 Key `(group, topic, partition)` 단위로 영속 저장됩니다.",
      },
      {
        label: "Auto vs Manual Commit",
        text: "`enable.auto.commit=true`는 주기적 `poll()` 시점에 자동 커밋해 **처리 중 장애 시 유실/중복** 위험이 크므로, 정합성이 중요하면 **`Manual Commit`(`commitAsync` + 종료/리밸런스 시 `commitSync`)**을 사용합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "consumer-group-parallelism",
        term: "`Consumer Group` 병렬 할당 규칙과 `GroupCoordinator`",
        englishTerm: "Consumer Group Exclusive Partition Assignment",
        oneLineDef:
          "같은 `group.id`에 속한 컨슈머들은 토픽 파티션을 중복 없이 나눠 맡아 수평 확장(Scale-out)하고, 다른 `group.id`와는 전체 이벤트를 독립 복제 소비합니다.",
        whyItExists:
          "파티션 내 메시지 순서를 지키면서도 소비 처리량을 컨슈머 인스턴스 수에 비례해 선형 확장하려면, 파티션 단위로 소유권을 배타적으로 나눠야 합니다.",
        howItWorks: [
          "1 파티션 = 1 컨슈머 규칙: 같은 그룹 내 두 컨슈머가 동시에 같은 파티션을 읽으면 순서가 깨지고 오프셋 커밋이 충돌하므로, 1개 파티션은 오직 1개 컨슈머만 소유합니다.",
          "스케일 아웃 한계: 파티션이 6개일 때 컨슈머를 8대로 늘려도 6대만 일하고 2대는 놀게 되므로, 소비 병렬성을 더 높이려면 토픽 파티션 수를 먼저 확보해야 합니다.",
          "`GroupCoordinator` 결정: `hash(group.id) % __consumer_offsets_partitions` 연산으로 해당 그룹을 총괄할 브로커(`GroupCoordinator`)를 결정합니다.",
          "초기 오프셋 폴백 (`auto.offset.reset`): 커밋된 오프셋이 없거나 보존 만료로 사라졌을 때 `earliest`(처음부터), `latest`(이후 신규분부터), `none`(예외 발생) 중 하나로 시작점을 잡습니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "group.id",
            role: "컨슈머 그룹 식별자. 같은 ID는 파티션을 분배해 경쟁 소비하고, 다른 ID는 독립 파이프라인으로 팬아웃합니다.",
            example: "group.id=billing-service-prod",
          },
          {
            name: "auto.offset.reset",
            role: "초기 오프셋이 없거나 범위를 벗어났을 때 동작(`latest` 기본값, 백필·재처리가 필요하면 `earliest`).",
            example: "auto.offset.reset=earliest",
          },
        ],
        mentalModel:
          "파티션이 **계산대 4개**라면 같은 `Consumer Group`은 **계산대당 1명씩 배치되는 계산원 팀**입니다. 계산원이 6명 와도 계산대가 4개뿐이면 2명은 대기해야 하고, 다른 팀(다른 `group.id`)은 별도 감사 장부로 같은 영수증을 각자 검사합니다.",
      },
      {
        id: "offset-commit-strategies",
        term: "Offset Commit 전략 (`Auto` vs `commitSync` vs `commitAsync`)",
        englishTerm: "Offset Commit Strategies & Failure Modes",
        oneLineDef:
          "메시지를 DB·외부 API에 반영한 시점과 Kafka `__consumer_offsets`에 커밋한 시점의 어긋남을 최소화하는 커밋 제어 기법입니다.",
        whyItExists:
          "처리가 끝나기 전에 오프셋이 커밋되면 장애 시 **데이터 유실(At-most-once)**이 발생하고, 처리는 끝났는데 커밋 전 죽으면 재기동 후 **중복 소비(At-least-once)**가 발생합니다.",
        howItWorks: [
          "Auto Commit (`enable.auto.commit=true`): `auto.commit.interval.ms`(기본 5초) 경과 후 다음 `poll()` 호출 시 직전 배치 오프셋을 자동 커밋합니다. 비동기 스레드 풀로 넘기고 `poll()`을 계속 돌리면 처리 완료 전에 커밋되어 **유실**이 발생합니다.",
          "Manual `commitSync()`: 브로커의 커밋 응답이 올 때까지 스레드가 블로킹되며 일시 오류 시 자동 재시도합니다. 안전하지만 매 배치마다 호출하면 처리량(Throughput)이 급락합니다.",
          "Manual `commitAsync()`: 브로커 응답을 기다리지 않고 다음 배치를 즉시 처리하되, 재시도를 하지 않습니다(나중 오프셋이 이미 커밋됐을 때 이전 커밋이 뒤늦게 재시도 성공하면 오프셋이 역행하기 때문).",
          "실전 표준 하이브리드 패턴: 평소 루프에서는 처리 속도 유지를 위해 `commitAsync()`를 쓰고, `finally` 종료 블록이나 `ConsumerRebalanceListener.onPartitionsRevoked()` 콜백에서는 마지막 커밋이 확실히 안착되도록 **`commitSync()`**를 호출합니다.",
        ],
        comparison: {
          title: "Offset Commit 전략별 정합성 · 성능 비교",
          headers: ["커밋 방식", "장애 시 리스크", "적용 권장 시나리오"],
          rows: [
            [
              "Auto Commit (`enable.auto.commit=true`)",
              "비동기 처리 시 **유실** 위험 · 주기 내 크래시 시 중복",
              "단순 메트릭·로그 수집 등 소수 유실/중복이 무방한 환경",
            ],
            [
              "Manual `commitSync()`",
              "유실 없음 (At-least-once). 단, 매 건/배치 RTT 대기로 지연 증가",
              "트래픽이 적고 처리 시간이 긴 금융·결제 배치 단건 정합성 우선 구간",
            ],
            [
              "Hybrid (`commitAsync` + 종료/리밸런스 `commitSync`)",
              "평상시 고처리량 + 종료 시 마지막 오프셋 확실히 보존",
              "**대부분의 프로덕션 Kafka Consumer 표준 패턴**",
            ],
          ],
        },
        mentalModel:
          "등산에서 `commitSync`는 매 걸음마다 밧줄 고리를 박고 확인한 뒤 다음 발을 내딛는 것이고, `commitAsync`는 **평소엔 리드미컬하게 걸으며 비동기로 체크포인트를 찍되 하산하거나 교대(`Revoke`)할 때만 마지막 고리를 단단히 잠그는(`commitSync`)** 방식입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "그룹 조인 & 파티션 할당",
        detail: "컨슈머가 `GroupCoordinator`에 `JoinGroup`/`SyncGroup`을 요청해 담당 파티션을 1:1 배타 할당받습니다.",
        tag: "Coordinator",
      },
      {
        step: "Step 2",
        title: "배치 `poll()` & 비즈니스 처리",
        detail: "`enable.auto.commit=false` 상태에서 레코드 배치를 가져와 DB 저장 등 비즈니스 로직을 먼저 완료합니다.",
        tag: "Process First",
      },
      {
        step: "Step 3",
        title: "`commitAsync()` 비동기 기록",
        detail: "처리 완료된 파티션별 마지막 오프셋 + 1(`next offset`)을 `__consumer_offsets` 토픽에 비동기 커밋합니다.",
        tag: "Commit Async",
      },
      {
        step: "Step 4",
        title: "리밸런스/종료 시 `commitSync()`",
        detail: "`onPartitionsRevoked` 및 `WakeupException` 종료 구간에서 `commitSync()`로 최종 오프셋을 확정합니다.",
        tag: "Graceful Sync",
      },
    ],
    architectureMermaid: `flowchart LR
  subgraph CG["Consumer Group: order-worker"]
    C1["Consumer 1"]
    C2["Consumer 2"]
    C3["Consumer 3 (Idle!)"]
  end
  T["Topic: orders<br/>(Partition 0, 1)"] -->|"P0 전용"| C1
  T -->|"P1 전용"| C2
  C1 -->|"OffsetCommit"| CO["GroupCoordinator<br/>(__consumer_offsets)"]
  C2 -->|"OffsetCommit"| CO`,
    diagramCaption:
      "파티션이 2개일 때 같은 그룹에 컨슈머가 3대 붙으면 2대만 파티션을 할당받고 1대는 Idle 상태가 되며, 커밋 오프셋은 GroupCoordinator의 __consumer_offsets에 저장됩니다.",
    decisionMatrix: [
      {
        scenario: "컨슈머 처리 속도가 느려 인스턴스만 10대에서 20대로 오토스케일링했는데 토픽 파티션은 8개뿐이다.",
        choice: "파티션 수 증설 검토 + 컨슈머 내부 병렬성/배치 DB 업서트 최적화 우선",
        why: "파티션이 8개면 동일 그룹에서 최대 8대까지만 소비할 수 있어 12대는 영원히 Idle 상태가 됩니다.",
        pitfall: "파티션 수보다 많은 Pod를 띄워놓고 왜 Lag가 안 줄어드냐고 리소스만 낭비합니다.",
      },
      {
        scenario: "`poll()`로 받은 레코드를 별도 스레드 풀(`ExecutorService`)에 던지고 곧바로 다음 `poll()`을 호출한다.",
        choice: "`enable.auto.commit=false` + 워커 스레드 완료 추적 후 수동 커밋 (또는 `pause()`/`resume()` 병행)",
        why: "Auto Commit은 워커 스레드 완료 여부와 무관하게 다음 `poll()` 시 오프셋을 커밋해 워커가 실패해도 메시지가 영구 유실됩니다.",
        pitfall: "비동기 워커 패턴에 `auto.commit=true`를 쓰면 장애 시 조용히 데이터가 증발합니다.",
      },
      {
        scenario: "신규 컨슈머 그룹이 배포되었는데 기존 토픽에 쌓인 3일 치 데이터를 모두 읽지 않고 지금 이후 이벤트만 받고 싶다.",
        choice: "`auto.offset.reset=latest` 설정 (반대로 과거 전량 적재가 목표면 `earliest`)",
        why: "신규 `group.id`는 `__consumer_offsets`에 커밋 기록이 없으므로 `auto.offset.reset` 정책으로 초기 위치를 결정합니다.",
        pitfall: "이미 커밋 오프셋이 존재하는 기존 그룹의 `auto.offset.reset`을 바꿔도 기존 오프셋이 유효하면 무시됩니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf07-qa1",
        question: "Consumer의 `enable.auto.commit=true`가 왜 데이터 유실과 중복 처리를 모두 유발할 수 있는지 구체적인 시나리오로 설명해 주세요.",
        intent: "자동 커밋 타이밍(`poll()` 호출 + `auto.commit.interval.ms`)과 실제 비즈니스 처리 완료 시점의 불일치를 설명하는지 봅니다.",
        modelAnswer:
          "첫째, **중복 처리**는 배치 내 레코드 일부(예: 100건 중 80건)를 처리한 상태에서 `auto.commit.interval.ms`(5초)가 지나기 전에 컨슈머가 크래시될 때 발생합니다. 커밋이 아직 안 되었으므로 재기동 후 1번부터 다시 소비합니다. 둘째, **데이터 유실**은 `poll()`로 가져온 배치를 별도 비동기 스레드에 넘겨 처리 중인데, `poll()` 루프가 계속 돌면서 5초가 지나 아직 완료되지 않은 오프셋을 자동 커밋해 버린 뒤 워커가 실패할 때 발생합니다. 따라서 정합성이 중요하면 수동 커밋으로 '처리 완료 후 커밋' 순서를 강제해야 합니다.",
        followUp: "그렇다면 수동 커밋에서도 `commitAsync()`가 실패했을 때 왜 자동으로 재시도(Retry)하면 안 되나요?",
      },
      {
        id: "kf07-qa2",
        question: "`commitAsync()`는 왜 재시도를 지원하지 않으며, 실무에서는 `commitSync()`와 어떻게 조합하나요?",
        intent: "비동기 커밋 재시도 시 발생할 수 있는 오프셋 역행(Offset Regression) 문제를 아는지 평가합니다.",
        modelAnswer:
          "예를 들어 오프셋 100 커밋(`commitAsync`)이 네트워크 일시 지연으로 실패했는데, 그 사이 다음 배치 오프셋 200 커밋이 먼저 성공했다고 가정해 봅시다. 만약 100 커밋이 뒤늦게 재시도되어 성공하면 커밋된 오프셋이 200에서 100으로 되돌아가 리밸런스 시 100건이 재처리됩니다. 그래서 `commitAsync`는 재시도하지 않으며, 대신 평상시 루프에서는 `commitAsync`로 처리량을 유지하다가 리밸런싱 직전(`onPartitionsRevoked`)이나 애플리케이션 종료 시(`finally`)에는 `commitSync()`를 호출해 마지막 커밋을 확실히 보장하는 하이브리드 패턴을 씁니다.",
        followUp: "만약 컨슈머가 너무 오래 커밋하지 않아서 `__consumer_offsets`의 보존 기간(`offsets.retention.minutes`)이 지나면 어떤 일이 벌어지나요?",
      },
    ],
    examTraps: [
      {
        trap: "`auto.offset.reset=earliest`로 설정하면 컨슈머 재시작 시마다 무조건 처음(Offset 0)부터 다시 읽는다고 착각함",
        reason: "`auto.offset.reset`은 오직 **커밋된 오프셋이 없거나 유효하지 않을 때만** 작동합니다.",
        fix: "이미 커밋 기록이 있는 컨슈머 그룹을 과거로 돌리려면 `kafka-consumer-groups.sh --reset-offsets`나 `seek()`를 사용해야 합니다.",
      },
      {
        trap: "컨슈머가 커밋하는 오프셋이 '마지막으로 처리 완료한 오프셋'이라고 생각함",
        reason: "Kafka에 커밋하는 값은 `마지막 처리 오프셋 + 1`, 즉 **다음에 읽어야 할 오프셋(Next Expected Offset)**입니다.",
        fix: "Offset 99까지 처리했다면 커밋되는 값은 `100`임을 기억해야 Consumer Lag 계산(`LEO - Committed`)이 헷갈리지 않습니다.",
      },
    ],
    studyChecklist: [
      "파티션 수보다 컨슈머를 많이 늘려도 Idle 상태가 되는 이유(1:1 배타 할당)를 설명할 수 있다.",
      "`Auto Commit`의 유실/중복 시나리오와 `commitAsync + commitSync` 하이브리드 패턴을 코드 흐름으로 설명할 수 있다.",
      "`__consumer_offsets` 토픽과 `auto.offset.reset`(`earliest`/`latest`/`none`) 동작 조건을 안다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Documentation — Consumer Configs",
        url: "https://kafka.apache.org/documentation/#consumerconfigs",
      },
      {
        label: "KafkaConsumer Javadoc — Offset Management & Manual Control",
        url: "https://kafka.apache.org/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html",
      },
    ],
  },
  {
    slug: "kafka-rebalancing-cooperative-sticky",
    stageId: "stage3-consumer-eos",
    title: "Rebalancing 메커니즘과 `CooperativeStickyAssignor` 무중단 점진적 할당",
    subtitle:
      "Stop-The-World `Eager` 리밸런스의 문제, 2단계 점진적 협력 리밸런싱, `max.poll.interval.ms` 튜닝 및 Static Membership",
    updatedAt: "2026-12-28",
    estimatedMinutes: 14,
    summaryPoints: [
      {
        label: "Eager의 Stop-The-World",
        text: "구형 `Eager` 프로토콜(`Range`, `RoundRobin`, `Sticky`)은 리밸런싱 시 **모든 컨슈머가 모든 파티션을 일괄 반납**한 뒤 재할당받아 전체 소비가 일시 정지(Stop-The-World)됩니다.",
      },
      {
        label: "점진적 협력 리밸런싱",
        text: "**`CooperativeStickyAssignor`**(KIP-429)는 이동이 필요한 파티션만 선별해 **2단계(Revoke → Re-join)**로 넘기므로, 나머지 파티션은 중단 없이 계속 소비합니다.",
      },
      {
        label: "유령 리밸런스 & Static Membership",
        text: "`poll()` 처리 시간이 **`max.poll.interval.ms`**를 넘기면 정상 컨슈머도 추방되어 리밸런스 폭풍이 발생하며, 재시작 시 불필요한 이동은 **`group.instance.id`**(Static Membership)로 방지합니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "eager-vs-cooperative-rebalance",
        term: "`Eager` Rebalance vs `CooperativeStickyAssignor` (Incremental)",
        englishTerm: "Eager vs Incremental Cooperative Rebalancing (KIP-429)",
        oneLineDef:
          "전체 파티션을 회수했다가 다시 배분하는 `Eager` 방식과 달리, 기존 소유권을 최대한 유지하면서 이동 대상 파티션만 점진적으로 이관하는 무중단 프로토콜입니다.",
        whyItExists:
          "대규모 클러스터나 Stateful 스트림(Kafka Streams)에서는 롤링 배포할 때마다 모든 컨슈머가 멈추고 로컬 상태 캐시가 무효화되는 Eager 리밸런스가 치명적인 Lag 급증을 유발했습니다.",
        howItWorks: [
          "Eager 프로토콜 (`Range`, `RoundRobin`, `StickyAssignor`): 리밸런스 트리거 시 모든 컨슈머가 보유 파티션을 전부 반납(`onPartitionsRevoked`) → Group Leader가 새 배치 계산 → `SyncGroup`으로 재할당. 그동안 **그룹 전체 처리량 = 0**.",
          "Cooperative 1차 라운드: 컨슈머들이 기존 할당을 쥐고 `JoinGroup`에 참여하고, Group Leader가 **재배치가 필요한 소수 파티션만** 식별해 해당 컨슈머에게 반납을 지시합니다. 나머지 파티션은 계속 정상 소비됩니다.",
          "Cooperative 2차 라운드: 반납된 파티션만 풀린 상태에서 즉시 2차 `JoinGroup`/`SyncGroup`을 수행해 새 컨슈머(예: 신규 투입된 인스턴스)에게 할당합니다.",
          "차세대 프로토콜 (`KIP-848`, Kafka 3.7+/4.0): 클라이언트 Group Leader 계산 대신 **브로커 GroupCoordinator가 직접 서버 측에서 점진적 할당을 계산**해(`group.protocol=consumer`) 대규모 그룹의 리밸런싱 수렴 속도를 더 높입니다.",
        ],
        comparison: {
          title: "파티션 할당 전략(Assignor) 비교",
          headers: ["전략 (`partition.assignment.strategy`)", "소유권 유지 & 중단 여부", "적합성"],
          rows: [
            [
              "`RangeAssignor` / `RoundRobinAssignor`",
              "Eager — **전체 반납 Stop-The-World**",
              "토픽 조인(Co-partitioning)이 필요한 특수 경우 외에는 비권장",
            ],
            [
              "`StickyAssignor`",
              "Eager 기반이나 결과는 최대한 기존 할당 유지",
              "여전히 리밸런스 중 전체 일시 정지 발생",
            ],
            [
              "`CooperativeStickyAssignor`",
              "**Cooperative — 이동 대상만 2단계 점진 이관**",
              "**프로덕션 기본 권장** (롤링 배포 시 Lag 스파이크 최소화)",
            ],
          ],
        },
        mentalModel:
          "Eager 리밸런스는 신입 사원이 1명 들어올 때마다 **전 직원이 자리에서 일어나 물건을 다 뺀 뒤 자리를 새로 뽑는 것**이고, `CooperativeStickyAssignor`는 **기존 직원은 계속 일하고 자리 비켜줄 몇 명만 의자를 옮겨 신입에게 내어주는 것**입니다.",
      },
      {
        id: "heartbeat-poll-and-static-membership",
        term: "리밸런싱 트리거(`Heartbeat` vs `max.poll.interval`)와 Static Membership",
        englishTerm: "Heartbeat Thread · Poll Timeout & Static Group Membership",
        oneLineDef:
          "컨슈머 생존 감지는 백그라운드 `Heartbeat` 스레드가, 비즈니스 처리 정체 감지는 메인 `poll()` 루프 타이머(`max.poll.interval.ms`)가 별도로 담당합니다.",
        whyItExists:
          "단일 스레드 하트비트 시절에는 DB 처리가 잠깐만 길어져도 하트비트를 못 보내 컨슈머가 죽은 것으로 오인되었고, 반대로 별도 스레드가 도입된 뒤에는 메인 루프가 데드락에 걸려도 살아있는 척하는 문제를 `max.poll.interval.ms`로 분리 감시해야 했습니다.",
        howItWorks: [
          "Heartbeat 백그라운드 스레드: `heartbeat.interval.ms`(기본 3초)마다 코디네이터에 생존 신호를 보내며 `session.timeout.ms`(기본 45초) 내 미응답 시 프로세스 크래시로 판단해 추방합니다.",
          "Poll 루프 타임아웃: 메인 스레드가 배치를 처리하느라 `max.poll.interval.ms`(기본 5분) 내에 다음 `poll()`을 호출하지 못하면, 스스로 `LeaveGroup`을 보내고 탈퇴해 리밸런싱을 유발합니다.",
          "리밸런스 폭풍 (Rebalance Storm): `max.poll.records`가 너무 크거나 외부 API 지연으로 5분을 넘기면 해당 컨슈머 탈퇴 → 다른 컨슈머에 부하 전가 → 연쇄 타임아웃으로 그룹 전체가 마비됩니다.",
          "Static Membership (`group.instance.id`): 컨슈머에 고정 ID를 부여하면 K8s Pod 롤링 재시작이나 짧은 GC 멈춤 시 `session.timeout.ms` 이내에 돌아오는 한 **리밸런스를 아예 생략**하고 기존 파티션을 그대로 돌려줍니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "max.poll.records / max.poll.interval.ms",
            role: "한 번에 가져오는 최대 레코드 수(기본 500)와 다음 `poll()`까지 허용되는 최대 처리 시간(기본 300,000ms)입니다.",
            example: "처리 시간이 긴 작업은 max.poll.records=50 또는 max.poll.interval.ms 상향",
          },
          {
            name: "session.timeout.ms / heartbeat.interval.ms",
            role: "크래시 감지 타임아웃(기본 45초)과 하트비트 주기(보통 session.timeout의 1/3 이하).",
            example: "session.timeout.ms=45000, heartbeat.interval.ms=3000",
          },
          {
            name: "group.instance.id",
            role: "Static Membership 활성화 ID. 설정 시 `close()`에서 `LeaveGroup`을 보내지 않아 짧은 재시작 동안 리밸런스를 억제합니다.",
            example: "group.instance.id=worker-pod-0 (StatefulSet Pod명 활용)",
          },
        ],
        mentalModel:
          "Heartbeat는 **심장 박동(프로세스 생존)**이고 `max.poll.interval.ms`는 **업무 보고 마감 시간**입니다. 심장이 뛰어도 5분간 업무 보고(`poll()`)를 안 하면 '태업(데드락)'으로 보고 팀에서 제외하며, `group.instance.id`는 **잠깐 화장실 간 지정석 명패**입니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "신규 컨슈머 합류 (`JoinGroup`)",
        detail: "신규 컨슈머 C3가 그룹에 합류하면 `GroupCoordinator`가 리밸런싱을 시작하며 기존 C1·C2는 여전히 할당 파티션을 소비합니다.",
        tag: "Phase 1",
      },
      {
        step: "Step 2",
        title: "이동 대상만 선별 반납 (`Revoke`)",
        detail: "`CooperativeStickyAssignor`가 C1의 P2만 C3로 옮기기로 결정하면 C1만 P2를 커밋·반납하고 P0·P1은 무중단 유지합니다.",
        tag: "Selective Revoke",
      },
      {
        step: "Step 3",
        title: "2차 동기화 & 재할당",
        detail: "반납된 P2가 해제된 상태에서 2차 `Join/SyncGroup`을 수행해 C3에게 P2를 최종 배정합니다.",
        tag: "Phase 2",
      },
      {
        step: "Step 4",
        title: "Static Membership 보호",
        detail: "`group.instance.id`를 사용하는 파드가 재기동할 때는 `session.timeout.ms` 내 복귀 시 위 1~3단계 자체를 건너뜁니다.",
        tag: "Zero Rebalance",
      },
    ],
    architectureMermaid: `sequenceDiagram
  participant C1 as Consumer 1 (P0, P1, P2)
  participant C2 as Consumer 2 (P3, P4, P5)
  participant C3 as Consumer 3 (신규 합류)
  participant GC as GroupCoordinator
  Note over C1,C2: CooperativeStickyAssignor 1차: P0,P1,P3,P4,P5는 계속 소비!
  C3->>GC: JoinGroup
  GC-->>C1: P2만 Revoke 지시 (P0, P1 유지)
  Note over C1: P2 오프셋 commitSync() 후 반납
  C1->>GC: 2차 JoinGroup (P2 해제됨)
  GC-->>C3: SyncGroup -> P2 할당 완료`,
    diagramCaption:
      "CooperativeStickyAssignor는 이동이 필요한 P2만 반납받고 나머지 파티션(P0, P1, P3~P5)의 소비를 중단하지 않는 2단계 점진적 리밸런싱을 수행합니다.",
    decisionMatrix: [
      {
        scenario: "오토스케일링이나 롤링 배포 때마다 전체 컨슈머 그룹이 수십 초간 멈추면서 Consumer Lag가 급등한다.",
        choice: "`partition.assignment.strategy=org.apache.kafka.clients.consumer.CooperativeStickyAssignor` 적용",
        why: "전체 파티션 일괄 반납(Stop-The-World)을 없애고 이동 대상 파티션만 2단계로 이관합니다.",
        pitfall: "기존 Eager 그룹과 혼용 업그레이드할 때는 두 전략을 순차 롤링(`Range, CooperativeSticky` → `CooperativeSticky`)해야 안전합니다.",
      },
      {
        scenario: "외부 결제 API나 LLM 호출 때문에 건당 처리 시간이 1~2초 걸려 `poll()` 배치(500건) 처리 시 5분을 넘겨 자꾸 리밸런스가 발생한다.",
        choice: "`max.poll.records`를 `10~50`으로 낮추거나, 비동기 파이프라인 + `pause()`/`resume()` 패턴 적용",
        why: "한 번에 가져오는 레코드 수를 줄여 `max.poll.interval.ms`(5분) 내에 반드시 다음 `poll()`에 도달하도록 만듭니다.",
        pitfall: "`max.poll.interval.ms`만 무작정 1시간으로 늘리면 진짜 데드락이 걸린 컨슈머도 1시간 동안 방치되어 파티션 전체가 멈춥니다.",
      },
      {
        scenario: "Kubernetes `StatefulSet` 기반 Kafka Streams / Stateful 컨슈머를 재시작할 때 로컬 RocksDB 상태 재구축과 리밸런스 비용이 너무 크다.",
        choice: "`group.instance.id` 설정(Static Membership) + `session.timeout.ms`를 파드 재기동 시간(예: 60~120초)보다 여유 있게 설정",
        why: "재기동 동안 리밸런스를 유예해 동일 파드가 복귀하면 기존 파티션과 로컬 상태를 그대로 유지합니다.",
        pitfall: "동일한 `group.instance.id`를 가진 두 프로세스를 실수로 동시에 띄우면 기존 인스턴스가 즉시 Fencing되어 충돌합니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf08-qa1",
        question: "컨슈머가 죽지도 않았고 Heartbeat 스레드도 정상 동작 중인데 왜 리밸런싱이 발생할 수 있나요?",
        intent: "`heartbeat.interval.ms`/`session.timeout.ms`와 별개로 작동하는 `max.poll.interval.ms` 메커니즘을 설명하는지 봅니다.",
        modelAnswer:
          "Kafka 컨슈머는 백그라운드 Heartbeat 스레드와 메인 `poll()` 루프가 분리되어 있습니다. 따라서 Heartbeat가 정상이더라도 메인 스레드가 `poll()`로 가져온 배치를 처리하는 데 `max.poll.interval.ms`(기본 5분) 이상 소요되어 다음 `poll()`을 호출하지 못하면, 컨슈머 클라이언트가 자체적으로 메인 루프 장애로 판단하고 `LeaveGroup`을 전송해 리밸런싱이 발생합니다. 이를 막으려면 `max.poll.records`를 줄여 배치 처리 시간을 단축하거나 처리 구조를 최적화해야 합니다.",
        followUp: "리밸런싱이 반복되는 'Rebalance Storm'이 발생하면 실무에서 어떤 징후가 나타나고 어떻게 진단하나요?",
      },
      {
        id: "kf08-qa2",
        question: "`CooperativeStickyAssignor`가 기존 `StickyAssignor`와 무엇이 다르며, 어떻게 Stop-The-World를 없애나요?",
        intent: "Eager 프로토콜과 2단계 Incremental Cooperative 프로토콜(KIP-429)의 차이를 정확히 아는지 확인합니다.",
        modelAnswer:
          "`StickyAssignor`는 재할당 결과를 최대한 기존 할당과 비슷하게 계산할 뿐, 프로토콜 자체가 `Eager` 방식이라 리밸런싱 시작 시 모든 컨슈머가 모든 파티션을 일단 반납하는 Stop-The-World 구간이 존재합니다. 반면 `CooperativeStickyAssignor`는 1차 라운드에서 현재 할당을 유지한 채 이동이 꼭 필요한 파티션만 선별해 반납(`Revoke`)시키고, 나머지 파티션은 계속 소비하도록 둡니다. 이어지는 2차 라운드에서 그 해제된 파티션만 새 컨슈머에 배정함으로써 전체 소비 중단을 방지합니다.",
        followUp: "롤링 재시작 시 리밸런싱 자체를 아예 발생시키지 않으려면 어떤 설정을 추가로 사용할 수 있나요?",
      },
    ],
    examTraps: [
      {
        trap: "`StickyAssignor`를 쓰면 무중단 점진적 리밸런싱이 된다고 오해함",
        reason: "`StickyAssignor`는 **Eager** 전략이라 모든 파티션을 한 번에 회수하고 다시 나누는 Stop-The-World가 발생합니다.",
        fix: "무중단 점진적 리밸런싱은 반드시 **`CooperativeStickyAssignor`**(또는 Kafka 3.7+/4.0의 `group.protocol=consumer`)여야 합니다.",
      },
      {
        trap: "처리 지연을 해결하려고 `max.poll.interval.ms`만 수십 분으로 대폭 늘림",
        reason: "실제 OOM 직전 무한 루프나 데드락에 빠진 좀비 컨슈머를 제때 추방하지 못해 해당 파티션 Lag가 장시간 방치됩니다.",
        fix: "`max.poll.records`를 낮춰 루프 1회 시간을 줄이는 것이 우선이며, 타임아웃 상향은 보수적으로만 사용하세요.",
      },
    ],
    studyChecklist: [
      "Eager(`Range`/`RoundRobin`/`Sticky`)와 `CooperativeStickyAssignor`의 2단계 리밸런스 차이를 설명할 수 있다.",
      "`session.timeout.ms`(Heartbeat)와 `max.poll.interval.ms`(Poll 루프)의 분리 감시 구조를 이해한다.",
      "`group.instance.id` 기반 Static Membership의 장점과 중복 인스턴스 충돌 주의점을 안다.",
    ],
    officialDocs: [
      {
        label: "KIP-429: Kafka Consumer Incremental Rebalance Protocol",
        url: "https://cwiki.apache.org/confluence/display/KAFKA/KIP-429%3A+Kafka+Consumer+Incremental+Rebalance+Protocol",
      },
      {
        label: "KIP-345: Introduce Static Membership Protocol to Reduce Consumer Rebalances",
        url: "https://cwiki.apache.org/confluence/display/KAFKA/KIP-345%3A+Introduce+static+membership+protocol+to+reduce+consumer+rebalances",
      },
    ],
  },
  {
    slug: "kafka-delivery-semantics-idempotence-eos",
    stageId: "stage3-consumer-eos",
    title: "전송 보장(At-most/At-least/EOS): Idempotent Producer와 Kafka Transactions",
    subtitle:
      "`PID` + `Sequence Number` 멱등성 원리, `TransactionCoordinator` 2PC와 `read_committed`, 그리고 외부 DB와의 경계",
    updatedAt: "2026-12-28",
    estimatedMinutes: 15,
    summaryPoints: [
      {
        label: "멱등성 프로듀서 (Idempotence)",
        text: "`enable.idempotence=true`는 프로듀서에 부여된 **`PID`**와 파티션별 **`Sequence Number`**를 브로커가 검사해, 네트워크 재시도로 인한 **동일 세션·동일 파티션 내 중복 저장을 제거**합니다.",
      },
      {
        label: "트랜잭션 & EOS",
        text: "여러 파티션에 걸친 원자적 쓰기와 컨슈머 오프셋 커밋(`Consume → Transform → Produce`)을 하나로 묶으려면 **`transactional.id`** 기반 Kafka Transactions와 컨슈머 **`isolation.level=read_committed`**가 필요합니다.",
      },
      {
        label: "Kafka 내부 EOS의 한계",
        text: "Kafka의 EOS(Exactly-Once Semantics)는 엄밀히 **Kafka-to-Kafka(Streams 등) 경계 내부**에 한정되며, 외부 RDB·결제 API가 끼어들면 **컨슈머 측 멱등성(Idempotency Key)**이나 Outbox 패턴이 필수입니다.",
      },
    ],
    deepDiveConcepts: [
      {
        id: "idempotent-producer-pid-seq",
        term: "`Idempotent Producer` (`PID` + `Sequence Number`)",
        englishTerm: "Idempotent Producer (Single-Partition Deduplication)",
        oneLineDef:
          "브로커가 프로듀서 인스턴스 ID(`PID`)와 파티션별 단조 증가 시퀀스 번호를 캐싱·검증해 네트워크 ACK 유실로 인한 재시도 중복을 무시하는 메커니즘입니다.",
        whyItExists:
          "`At-least-once` 환경에서 브로커가 레코드를 디스크에 쓴 직후 ACK 패킷만 유실되면, 프로듀서는 실패로 간주하고 재전송해 브로커 로그에 같은 메시지가 2번 기록됩니다.",
        howItWorks: [
          "`PID` 발급 (`InitProducerId`): 프로듀서가 시작할 때 브로커로부터 고유한 64비트 `Producer ID (PID)`를 할당받습니다.",
          "파티션별 시퀀스 관리: 프로듀서는 `(PID, Partition)`마다 0부터 1씩 증가하는 `Sequence Number`를 배치 헤더에 붙여 보냅니다.",
          "브로커 중복 판별: 브로커는 파티션별로 각 PID의 마지막 5개 배치 시퀀스를 메모리에 유지합니다. `expectedSeq + 1`과 같으면 정상 기록하고, 이미 받은 번호(`<= lastSeq`)면 디스크에 다시 쓰지 않고 `ACK`만 돌려줍니다.",
          "적용 한계: `enable.idempotence=true`를 켜면 자동으로 `acks=all`, `retries=Integer.MAX_VALUE`, `max.in.flight.requests.per.connection <= 5`가 강제됩니다. 단, **프로듀서 프로세스가 재시작되면 새 `PID`를 받으므로 세션 간 중복이나 다중 파티션 원자성은 보장하지 못합니다**.",
        ],
        comparison: {
          title: "3대 전송 보장(Delivery Semantics) 비교",
          headers: ["보장 수준", "구현 조합", "장점 및 한계"],
          rows: [
            [
              "`At-most-once` (최대 한 번)",
              "`acks=0` 또는 `retries=0`, 컨슈머 처리 **전** 오프셋 커밋",
              "유실 가능, 중복 없음. 실시간 센서/로그 샘플링용",
            ],
            [
              "`At-least-once` (최소 한 번)",
              "`acks=all` + `min.isr=2`, 컨슈머 처리 **후** 수동 커밋",
              "유실 없음, 장애 시 중복 가능 (**실무 기본 + 멱등 컨슈머 결합**)",
            ],
            [
              "`Exactly-once` (EOS, 정확히 한 번)",
              "`enable.idempotence=true` + `transactional.id` + `read_committed`",
              "Kafka 내부 파이프라인 원자성 보장. 외부 시스템과는 별도 멱등키 필요",
            ],
          ],
        },
        mentalModel:
          "`PID`는 **택배 발송자 고유 번호**이고 `Sequence Number`는 **송장 일련번호(1번, 2번, 3번)**입니다. 경비실(브로커)이 방금 받은 3번 택배를 또 가져오면 '이미 받았으니 도장(ACK)만 다시 찍어줄게' 하고 창고에는 한 번만 넣는 원리입니다.",
      },
      {
        id: "kafka-transactions-and-eos",
        term: "`Kafka Transactions`와 `read_committed` (`LSO`)",
        englishTerm: "TransactionCoordinator · 2PC Markers · Last Stable Offset",
        oneLineDef:
          "여러 토픽/파티션의 쓰기와 컨슈머 오프셋 커밋을 2단계 커밋(2PC)으로 묶어 전부 반영(COMMIT)하거나 전부 무효화(ABORT)하는 메커니즘입니다.",
        whyItExists:
          "Consume-Transform-Produce 파이프라인에서 결과 토픽 쓰기는 성공했는데 오프셋 커밋 직전 죽으면 중복 처리가, 반대면 유실이 발생합니다.",
        howItWorks: [
          "`transactional.id` & Zombie Fencing: 프로듀서에 고정 `transactional.id`를 주면 `TransactionCoordinator`(`__transaction_state` 관리)가 `ProducerEpoch`를 1씩 증가시켜 같은 ID를 가진 죽은 이전 프로듀서(Zombie)의 뒤늦은 쓰기를 차단합니다.",
          "원자적 오프셋 포함 (`sendOffsetsToTransaction`): 컨슈머가 읽은 오프셋 커밋을 `__consumer_offsets`에 직접 쓰지 않고 트랜잭션의 일부로 코디네이터에 포함시킵니다.",
          "2PC `COMMIT` / `ABORT` 마커: `commitTransaction()` 호출 시 코디네이터가 `__transaction_state`에 상태를 기록한 뒤 참여한 모든 데이터 파티션과 `__consumer_offsets` 파티션에 특수 `Transaction Marker`를 기록합니다.",
          "`isolation.level=read_committed` & `LSO`: `read_committed` 컨슈머는 `HW`가 아니라 진행 중인(미확정) 트랜잭션 직전 오프셋인 **`LSO`(Last Stable Offset)**까지만 읽고, `ABORT` 마커가 붙은 레코드는 필터링해 버립니다.",
        ],
        keyFieldsOrFlags: [
          {
            name: "transactional.id",
            role: "트랜잭션 프로듀서의 영구 식별자. 프로세스 재시작 시에도 동일 `PID` 매핑 복구 및 Zombie Fencing에 쓰입니다.",
            example: "transactional.id=order-enricher-partition-0",
          },
          {
            name: "isolation.level",
            role: "컨슈머가 커밋되지 않았거나 중단(Abort)된 트랜잭션 레코드를 볼지 여부(`read_uncommitted` 기본값 vs `read_committed`).",
            example: "isolation.level=read_committed",
          },
        ],
        mentalModel:
          "트랜잭션 프로듀서는 **장바구니에 여러 물건(다중 파티션 쓰기 + 오프셋 커밋)을 담고 마지막에 결제 버튼(`COMMIT` 마커)을 누르는 것**입니다. `read_committed` 손님은 결제 완료 영수증(`LSO` 이전 + Commit 마커)이 찍힌 물건만 가져갑니다.",
      },
    ],
    architectureSteps: [
      {
        step: "Step 1",
        title: "트랜잭션 초기화 (`Fence Zombie`)",
        detail: "`initTransactions()`가 `TransactionCoordinator`에 `transactional.id`를 등록하고 `Epoch`를 올려 이전 좀비 인스턴스를 차단합니다.",
        tag: "Init & Fence",
      },
      {
        step: "Step 2",
        title: "다중 파티션 쓰기 + 오프셋 등록",
        detail: "`beginTransaction()` 이후 출력 토픽들에 `send()`하고 소비한 입력 오프셋을 `sendOffsetsToTransaction()`으로 묶습니다.",
        tag: "Produce & Offset",
      },
      {
        step: "Step 3",
        title: "2PC 마커 기록 (`COMMIT`)",
        detail: "`commitTransaction()`이 `__transaction_state` 갱신 후 각 파티션 끝에 `COMMIT` 마커를 기록합니다.",
        tag: "2PC Marker",
      },
      {
        step: "Step 4",
        title: "`read_committed` LSO 소비",
        detail: "다운스트림 컨슈머는 `LSO`까지만 읽고 `COMMIT`된 레코드만 반환하며 `ABORT` 레코드는 건너뜁니다.",
        tag: "Read Committed",
      },
    ],
    architectureMermaid: `flowchart TB
  P["Transactional Producer<br/>(transactional.id, PID, Epoch)"] -->|"1. begin & send"| TP["Output Partitions<br/>(Msg + COMMIT/ABORT Marker)"]
  P -->|"2. sendOffsetsToTransaction"| OFF["__consumer_offsets<br/>(Offset + COMMIT Marker)"]
  P <-->|"3. 2PC Prepare / Commit"| TC["TransactionCoordinator<br/>(__transaction_state)"]
  TP -->|"4. offset < LSO & COMMIT만 반환"| C["Consumer<br/>(isolation.level=read_committed)"]`,
    diagramCaption:
      "TransactionCoordinator가 __transaction_state와 각 파티션의 Commit/Abort 마커를 조율하며, read_committed 컨슈머는 LSO(Last Stable Offset)까지만 안전하게 읽습니다.",
    decisionMatrix: [
      {
        scenario: "마이크로서비스 컨슈머가 Kafka에서 주문 이벤트를 읽어 **MySQL DB에 UPDATE**하고 **외부 결제 API**를 호출한다.",
        choice: "Kafka 트랜잭션 대신 **`At-least-once` + 컨슈머 측 멱등성 테이블/Unique Key(`eventId` 중복 체크)** 적용",
        why: "Kafka Transactions는 외부 MySQL이나 HTTP API와 분산 2PC를 묶을 수 없으므로, 네트워크 타임아웃 재시도는 결국 컨슈머 멱등성으로 풀어야 합니다.",
        pitfall: "Kafka `read_committed`만 켜면 DB 반영까지 '정확히 한 번' 된다고 오해해 중복 결제 버그를 냅니다.",
      },
      {
        scenario: "Kafka Streams 또는 Kafka-to-Kafka 파이프라인에서 입력 이벤트를 집계해 다른 Kafka 토픽으로 정확히 한 번만 내보내야 한다.",
        choice: "`processing.guarantee=exactly_once_v2` (내부적으로 `transactional.id` + `read_committed` 자동 구성)",
        why: "읽기 오프셋 커밋과 출력 토픽 쓰기가 모두 Kafka 내부에 있으므로 진정한 end-to-end EOS가 성립합니다.",
        pitfall: "다운스트림 컨슈머가 기본값인 `read_uncommitted`로 남아 있으면 Aborted 메시지까지 읽어 EOS가 깨집니다.",
      },
      {
        scenario: "일반 이벤트 발행(Producer → Kafka)에서 재시도로 인한 중복 적재만 막으면 되고 다중 토픽 원자성까지는 필요 없다.",
        choice: "`enable.idempotence=true` (Kafka 3.0+ 기본값)만 유지하고 `transactional.id`는 생략",
        why: "트랜잭션은 코디네이터 왕복과 LSO 지연 비용이 크므로, 단일 파티션 재시도 중복 방지에는 Idempotence만으로 충분합니다.",
        pitfall: "불필요하게 모든 일반 프로듀서에 트랜잭션을 걸면 처리량이 떨어지고 오래 열린 트랜잭션 1개가 LSO를 막아 컨슈머 Lag가 멈춥니다.",
      },
    ],
    interviewQAs: [
      {
        id: "kf09-qa1",
        question: "Kafka Producer의 `enable.idempotence=true`만으로 완벽한 Exactly-Once가 보장되나요? 한계는 무엇인가요?",
        intent: "Idempotent Producer(단일 세션·단일 파티션 재시도 중복 제거)와 Kafka Transactions의 명확한 경계를 묻습니다.",
        modelAnswer:
          "아닙니다. Idempotent Producer는 **동일 프로듀서 세션 내에서 단일 파티션에 대한 네트워크 재시도 중복만** 막아줍니다. 만약 ① 프로듀서 애플리케이션이 재시작되어 새 `PID`를 발급받았거나, ② 여러 파티션/토픽에 걸쳐 '모두 성공하거나 모두 실패'하는 원자성이 필요하거나, ③ 컨슈머의 오프셋 커밋과 프로듀서 쓰기를 하나로 묶어야 한다면 Idempotence만으로는 부족하고 **`transactional.id` 기반 Kafka Transactions**와 컨슈머 **`isolation.level=read_committed`**가 필요합니다.",
        followUp: "그렇다면 Kafka Transactions까지 다 켜더라도 Kafka에서 읽어서 RDB에 저장하는 서비스가 Exactly-Once가 되지 않는 이유는 무엇인가요?",
      },
      {
        id: "kf09-qa2",
        question: "`isolation.level=read_committed`를 쓰는 컨슈머에서 열린 트랜잭션(아직 Commit/Abort 안 됨)이 오래 끌면 어떤 문제가 생기나요?",
        intent: "`LSO`(Last Stable Offset) 블로킹 현상과 `transaction.timeout.ms` 운영 리스크를 아는지 평가합니다.",
        modelAnswer:
          "`read_committed` 컨슈머는 `High Watermark`가 아니라 아직 완료되지 않은 가장 앞선 트랜잭션의 시작 오프셋인 **`LSO`(Last Stable Offset)** 이전까지만 읽을 수 있습니다. 따라서 어떤 트랜잭션 프로듀서가 `commitTransaction()`을 호출하지 않고 오래 멈춰 있으면, 그 뒤에 다른 정상 프로듀서가 커밋한 메시지들까지 LSO에 가로막혀 컨슈머 Lag가 증가하고 소비가 멈추게 됩니다. 이를 방어하기 위해 브로커는 `transaction.max.timeout.ms`를 두고 시간 초과 시 코디네이터가 강제로 `ABORT` 처리합니다.",
        followUp: "트랜잭션 프로듀서가 좀비(Zombie) 상태로 뒤늦게 메시지를 보낼 때 Kafka는 어떻게 차단하나요?",
      },
    ],
    examTraps: [
      {
        trap: "Kafka에서 `enable.idempotence=true` + Transactions를 켜면 외부 DB 저장까지 Exactly-Once가 보장된다고 말함",
        reason: "Kafka 트랜잭션의 원자성 범위는 Kafka 토픽 쓰기와 `__consumer_offsets` 커밋 내부로 제한됩니다.",
        fix: "외부 DB/API 연동 시에는 **Kafka `At-least-once` + 컨슈머 멱등성(Unique Key / Processed Event Table)**이 표준 해법임을 명확히 답하세요.",
      },
      {
        trap: "트랜잭션 프로듀서만 `transactional.id`로 커밋하면 컨슈머는 별도 설정 없이 커밋된 것만 읽는다고 생각함",
        reason: "컨슈머의 `isolation.level` 기본값은 **`read_uncommitted`**입니다.",
        fix: "트랜잭션 격리가 필요하면 컨슈머 설정에 반드시 `isolation.level=read_committed`를 명시해야 합니다.",
      },
    ],
    studyChecklist: [
      "`PID` + `Sequence Number`로 Idempotent Producer가 중복을 걸러내는 원리를 설명할 수 있다.",
      "`TransactionCoordinator`, `__transaction_state`, `Epoch`(Zombie Fencing), `LSO`의 역할을 연결해 설명할 수 있다.",
      "Kafka 내부 EOS와 외부 DB 포함 End-to-End 멱등성 설계의 차이를 명확히 구분할 수 있다.",
    ],
    officialDocs: [
      {
        label: "Apache Kafka Design — Message Delivery Semantics",
        url: "https://kafka.apache.org/documentation/#semantics",
      },
      {
        label: "KIP-98: Exactly Once Delivery and Transactional Messaging",
        url: "https://cwiki.apache.org/confluence/display/KAFKA/KIP-98+-+Exactly+Once+Delivery+and+Transactional+Messaging",
      },
    ],
  },
];
