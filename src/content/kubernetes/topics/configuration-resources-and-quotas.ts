import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "configuration-resources-and-quotas",
  sectionId: "configuration",
  title: "Requests · Limits · ResourceQuota · LimitRange",
  subtitle:
    "CPU 속도 제한과 메모리 `OOMKilled`, `Pod` QoS 등급별 퇴출 순서, `Namespace` 쿼터 설계",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "`requests`는 스케줄러가 노드를 고를 때 보장해야 하는 최소 좌석이고, `limits`는 컨테이너가 넘지 못하게 막는 천장입니다. CPU는 천장에 닿으면 속도만 느려지지만, 메모리는 천장을 넘는 순간 커널이 프로세스를 바로 죽입니다(`OOMKilled`, `Exit Code 137`). 네임스페이스 총량 제한(`ResourceQuota`)을 걸 때는 기본값을 채워 주는 `LimitRange`를 함께 두는 것이 안전합니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`requests`는 스케줄러의 노드 배치 보장량이고 `limits`는 실행 중 상한선입니다. `ResourceQuota`는 네임스페이스 총량을, `LimitRange`는 개별 컨테이너 기본값·상하한을 통제합니다.",
    },
    {
      label: "동작/적용 원리",
      text: "CPU 초과 시 속도 제한(`Throttling`)만 걸리지만 메모리 초과 시 `OOMKilled`(`Exit 137`)로 즉시 종료됩니다. 노드 메모리 부족 시 `BestEffort` → `Burstable` → `Guaranteed` 순으로 퇴출됩니다.",
    },
    {
      label: "실전 포인트",
      text: "메모리는 반드시 대문자 `Mi`/`Gi`를 쓰고, `ResourceQuota`만 있는 네임스페이스에는 `LimitRange`를 함께 두세요. `Deployment`의 `Pod`가 0개면 `describe rs`에서 쿼터 거부를 확인합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "cpu-vs-memory-requests-limits",
      term: "CPU vs Memory `requests`·`limits` 동작과 단위",
      englishTerm: "Compressible CPU Throttling vs Incompressible Memory OOMKilled",
      oneLineDef:
        "`requests`는 노드 배치 기준이고 `limits`는 실행 중 상한이며, CPU 초과 시 느려지기만 하지만 메모리 초과 시 컨테이너가 `OOMKilled`로 종료됩니다.",
      whyItExists:
        "노드 한 대를 여러 `Pod`가 공유할 때 한 앱의 메모리 누수나 CPU 폭주가 제한 없이 커지면 이웃 `Pod`와 노드 시스템(`kubelet`)까지 함께 마비됩니다.",
      howItWorks: [
        "1단계 — 스케줄링 합산 (kube-scheduler): 일반 컨테이너 `requests` 합계(와 `Init` 최댓값 중 큰 쪽)를 노드 여유 자원과 비교해 배치합니다.",
        "2단계 — CPU 상한 도달 (Linux Kernel): 실행 중 `limits.cpu`를 넘기면 프로세스를 죽이지 않고 CPU 할당 시간만 제한(Throttling)합니다.",
        "3단계 — 메모리 상한 도달 (Linux Kernel): `limits.memory`를 초과하면 `SIGKILL`로 즉시 종료해 `OOMKilled` (`Exit Code 137`)를 기록합니다.",
      ],
      comparison: {
        title: "CPU vs Memory 자원 성격과 한도 초과 시 결과",
        headers: ["비교 항목", "CPU", "Memory"],
        rows: [
          [
            "자원 성격",
            "나눠서 조절 가능 (압축 가능)",
            "한 번 잡으면 뺏을 수 없음 (압축 불가)",
          ],
          [
            "표준 단위 주의",
            "`1`, `0.5`, `500m` (`1000m = 1 Core`)",
            "`Ki`, `Mi`, `Gi` (1024) / `M`, `G` (1000) — 소문자 `m` 사용 금지",
          ],
          [
            "`requests` 역할",
            "노드 배치 보장 + 경합 시 CPU 시간 분배 비율",
            "노드 배치 보장 + 메모리 부족 시 보호 기준",
          ],
          [
            "`limits` 초과 시",
            "속도 제한(`Throttling`)으로 응답만 지연",
            "`OOMKilled` (`Exit Code 137`)로 즉시 강제 종료",
          ],
        ],
      },
      mentalModel:
        "CPU는 **고속도로 속도 제한**(더 못 밟아도 차는 계속 달림)이고, 메모리는 **화물차 적재 중량 제한**(1kg만 넘겨도 바퀴가 터져 멈추는 `OOMKilled`)입니다.",
    },
    {
      id: "pod-qos-classes-and-eviction",
      term: "`Pod` QoS 3단계 (`Guaranteed` · `Burstable` · `BestEffort`)와 퇴출 순서",
      englishTerm: "Quality of Service Classes · Node-Pressure Eviction",
      oneLineDef:
        "`requests`와 `limits` 조합에 따라 QoS 등급이 자동으로 정해지며, 노드 메모리가 부족하면 `BestEffort` → `Burstable` → `Guaranteed` 순으로 퇴출됩니다.",
      whyItExists:
        "노드 메모리가 바닥났을 때 보호 우선순위가 없으면 핵심 DB나 API `Pod`가 테스트용 `Pod`와 함께 무작위로 축출되어 대형 장애로 이어집니다.",
      howItWorks: [
        "1단계 — 자동 등급 부여 (kube-apiserver): `Pod` 생성 시 모든 컨테이너의 `requests`/`limits` 조합을 계산해 `status.qosClass`를 기록합니다.",
        "2단계 — 단독 limits 보정 (kube-apiserver): CPU·메모리 `limits`만 모두 적으면 Kubernetes가 자동으로 `requests = limits`로 채워 `Guaranteed`로 승격시킵니다.",
        "3단계 — 압박 시 퇴출 (kubelet): 노드 메모리가 부족해지면 `BestEffort` → 초과 사용 중인 `Burstable` → `Guaranteed` 순으로 `Evicted` 시킵니다.",
      ],
      comparison: {
        title: "`Pod` QoS 3단계 판정 조건과 퇴출 순서",
        headers: ["`QoS Class`", "설정 조건 (모든 컨테이너 기준)", "노드 자원 부족 시 퇴출 순서"],
        rows: [
          [
            "`Guaranteed`",
            "모든 컨테이너에 CPU·메모리 `requests == limits` (`limits`만 둘 다 지정 포함)",
            "**3순위 (최후까지 보호됨)**",
          ],
          [
            "`Burstable`",
            "`Guaranteed` 아니면서 최소 1개 컨테이너에 자원 설정 존재",
            "**2순위** (`requests` 초과 사용량이 큰 순으로 퇴출)",
          ],
          [
            "`BestEffort`",
            "모든 컨테이너에 CPU·메모리 설정이 전혀 없음",
            "**1순위 (가장 먼저 즉시 퇴출)**",
          ],
        ],
      },
      mentalModel:
        "비행기 좌석 등급과 같습니다. **`Guaranteed`**는 끝까지 지키는 1등석, **`Burstable`**은 기본석(짐이 초과되면 먼저 내림), **`BestEffort`**는 빈자리 대기 승객(부족하면 1번으로 내림)입니다.",
    },
    {
      id: "resource-quota-namespace-governance",
      term: "`ResourceQuota` 네임스페이스 총량 제한과 생성 거부 규칙",
      englishTerm: "Namespace Aggregate Quota · Admission Enforcement",
      oneLineDef:
        "`ResourceQuota`는 네임스페이스 전체의 자원 합계와 객체 수를 제한하며, CPU·메모리 쿼터가 있으면 자원 미기재 `Pod` 생성을 거부합니다.",
      whyItExists:
        "공용 클러스터에서 네임스페이스 총량을 묶지 않으면 한 팀의 무한 스케일링이나 수백 개 `Pod` 생성이 클러스터 전체 자원을 고갈시킵니다.",
      howItWorks: [
        "1단계 — 사용량 합산 (ResourceQuota Controller): 살아 있거나 대기 중인 `Pod`와 `PVC`·객체 수만 집계합니다(`Succeeded`/`Failed` 종료 `Pod`는 제외).",
        "2단계 — Admission 거부 (kube-apiserver): 총량 여유가 부족하거나 CPU·메모리 쿼터 대상 항목을 컨테이너에 빼먹으면 `403 Forbidden`으로 즉시 생성을 거부합니다.",
        "3단계 — 컨트롤러 정체 (ReplicaSet): `Deployment` 자체는 생성되지만 하위 `ReplicaSet`이 `Pod`를 못 띄워 `0`개에 머물므로 `describe rs` 확인이 필요합니다.",
      ],
      comparison: {
        title: "`ResourceQuota` vs `LimitRange` 책임 비교",
        headers: ["비교 기준", "`ResourceQuota`", "`LimitRange`"],
        rows: [
          [
            "적용 범위",
            "**네임스페이스 전체 합산** 총량과 객체 개수 (`pods`, `services` 등)",
            "**개별 `Pod` · 컨테이너 · `PVC`** 1개 크기와 비율",
          ],
          [
            "기본값 자동 채움",
            "불가 (자원 미기재 `Pod` 생성 거부)",
            "가능 (`default`, `defaultRequest` 자동 주입)",
          ],
          [
            "위반 시 동작",
            "HTTP `403 Forbidden` 생성 거부",
            "최소/최대 위반 시 거부, 생략 시 기본값 보정",
          ],
        ],
      },
      mentalModel:
        "`ResourceQuota`는 아파트 단지의 **총 전기 계약 용량**입니다. 총량을 다 쓰면 새 입주를 막고, 계약된 가전(`requests`/`limits` 누락 `Pod`)만 반입을 허용합니다.",
    },
    {
      id: "limit-range-defaults-and-bounds",
      term: "`LimitRange` 기본값 자동 주입과 최소·최대 범위 제한",
      englishTerm: "Per-Container Bounds · Default Injection",
      oneLineDef:
        "`LimitRange`는 개별 컨테이너·`Pod`·`PVC`의 최소/최대 크기를 제한하고, 자원을 생략한 `Pod`에 기본값을 자동으로 넣어 `ResourceQuota`를 통과시킵니다.",
      whyItExists:
        "`ResourceQuota`만 걸어 두면 매번 테스트 `Pod`를 띄울 때마다 `requests`/`limits`를 안 적었다고 거부당하고, 반대로 단일 `Pod`가 네임스페이스 총량을 혼자 다 써 버릴 위험도 남습니다.",
      howItWorks: [
        "1단계 — 기본값 주입 (LimitRange): `Pod` 요청이 들어오면 빠진 `limits`(`default`)와 `requests`(`defaultRequest`)를 먼저 채워 넣습니다.",
        "2단계 — 상하한 검사 (LimitRange): 채워진 값이 `min`/`max` 범위와 `maxLimitRequestRatio` 배수 한도를 넘지 않는지 검증합니다.",
        "3단계 — 총량 검사 인계 (ResourceQuota): 범위 검증을 통과한 스펙을 마지막으로 넘겨 네임스페이스 총량 여유를 확인합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.limits[*].type",
          role: "제한 적용 대상 단위 지정 (`Container` · `Pod` · `PersistentVolumeClaim`)",
          example: "type: Container",
        },
        {
          name: "spec.limits[*].default / defaultRequest",
          role: "컨테이너에서 생략한 `limits`(`default`)와 `requests`(`defaultRequest`) 기본값 주입",
          example: "default: { memory: 512Mi }, defaultRequest: { memory: 128Mi }",
        },
        {
          name: "spec.limits[*].min / max",
          role: "단일 컨테이너·`Pod`·`PVC`가 설정할 수 있는 최소·최대 자원 한계",
          example: "min: { cpu: 50m }, max: { memory: 1Gi }",
        },
        {
          name: "spec.limits[*].maxLimitRequestRatio",
          role: "`limits`가 `requests`의 몇 배를 넘지 못하게 막는 오버커밋 방지 비율",
          example: "maxLimitRequestRatio: { cpu: \"4\" }",
        },
      ],
      mentalModel:
        "`LimitRange`는 부서 경비 정산의 **1인당 식대 기본 정액제와 상하한**입니다. 금액을 안 적으면 기본 정액(`default`/`defaultRequest`)을 채워 총액 장부(`ResourceQuota`)에 올리고, 상한 초과는 즉시 반려합니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Req["Pod 생성 요청"] --> LR["LimitRange 기본값 보정<br/>default · min · max 검사"]
  subgraph Adm["Admission 검증"]
    direction TB
    LR --> RQ{"ResourceQuota<br/>총량 한도 여유 있나"}
    RQ -->|"초과 또는 미기재"| Deny["403 Forbidden<br/>Pod 생성 거부"]
  end
  RQ -->|"통과"| Sched["kube-scheduler<br/>requests 기준 노드 배정"]
  subgraph Run["Worker Node 실행 한도"]
    direction TB
    Sched --> CPU["CPU limits 초과<br/>속도 제한 Throttling"]
    Sched --> Mem["Memory limits 초과<br/>OOMKilled Exit 137"]
    Sched --> Evict["노드 메모리 부족<br/>BestEffort 먼저 퇴출"]
  end
  class LR,Sched accent
  class Deny,Mem,Evict warn`,
  diagramCaption:
    "LimitRange가 기본값을 채운 뒤 ResourceQuota를 통과하면 노드에 배치되며, 실행 중 메모리 한도를 넘기면 OOMKilled로 종료됩니다.",
  triageTable: [
    {
      symptom: "`OOMKilled` (`Exit Code 137`)",
      stage: "Terminated · 실행 중 초과",
      command: "kubectl describe pod <name>",
      cause: "컨테이너가 `limits.memory` 상한을 넘어 커널이 강제 종료(`Last State` 확인)",
    },
    {
      symptom: "`403 Forbidden` / `RS` `Pod` 0개",
      stage: "Admission · 생성 시",
      command: "kubectl describe rs,quota -n <ns>",
      cause: "`ResourceQuota` 총량 초과 또는 자원 미기재 `Pod` 거부(`LimitRange` 누락)",
    },
    {
      symptom: "`Pending` (`Insufficient cpu/mem`)",
      stage: "노드 배정 전",
      command: "kubectl describe pod <name>",
      cause: "노드 가용 자원보다 큰 `requests` 요청으로 `kube-scheduler`가 배치 보류",
    },
    {
      symptom: "`Evicted` (노드 압박 퇴출)",
      stage: "실행 중 노드 메모리 부족",
      command: "kubectl get events -n <ns> --sort-by='.lastTimestamp'",
      cause: "자원 미설정 `BestEffort` 또는 `requests` 초과 사용 중인 `Burstable` `Pod` 우선 축출",
    },
  ],
  coreConcepts: [
    {
      title: "1. 자원 단위·초과 증상 체크포인트",
      summary: "단위 오타와 장애 원인 구분을 즉시 점검합니다.",
      bullets: [
        "메모리는 반드시 대문자 `Mi`/`Gi`(`m`은 밀리바이트 오타)",
        "`Insufficient cpu/memory` → 노드 여유 자원 대비 `requests` 초과",
        "`Exit Code 137`(`OOMKilled`) → `limits.memory` 증설 또는 누수 확인",
      ],
    },
    {
      title: "2. QoS 등급 확인 체크포인트",
      summary: "모든 컨테이너 조건 기준으로 실제 등급을 검증합니다.",
      bullets: [
        "CPU·메모리 모두 `requests == limits`여야 `Guaranteed` 달성",
        "`kubectl get pod <name> -o jsonpath='{.status.qosClass}'`로 검증",
        "노드 메모리 부족 시 `BestEffort`가 1순위로 퇴출",
      ],
    },
    {
      title: "3. `ResourceQuota` · `LimitRange` 조합 체크포인트",
      summary: "네임스페이스 보호와 기본값 보정을 함께 구성합니다.",
      bullets: [
        "`kubectl create quota ... --hard=...`로 빠른 CLI 총량 제한 생성",
        "`ResourceQuota`만 있으면 미기재 `Pod` 거부 → `LimitRange` 선행 배치",
        "`Deployment`가 `Pod` 0개일 때는 `kubectl describe rs`·`describe quota` 조회",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "quota-and-limitrange-manifest",
      title: "Namespace 보호용 ResourceQuota + LimitRange 표준 조합 YAML",
      description:
        "총량 쿼터(`ResourceQuota`)와 개별 컨테이너 기본값·상하한(`LimitRange`)을 한 네임스페이스에 함께 두는 예시입니다.",
      language: "yaml",
      highlights: [
        {
          token: "kind: ResourceQuota",
          note: "네임스페이스 전체 `requests`·`limits`·`pods` 총량 상한 정의",
        },
        {
          token: "default / defaultRequest",
          note: "자원 미기재 컨테이너에 기본 `limits`·`requests`를 자동 주입",
        },
        {
          token: "min / max",
          note: "단일 컨테이너가 가질 수 있는 최소·최대 CPU 및 메모리 범위 제한",
        },
      ],
      code: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: team-a-quota
  namespace: team-a
spec:
  hard:
    requests.cpu: "2"
    requests.memory: 2Gi
    limits.cpu: "4"
    limits.memory: 4Gi
    pods: "10"
---
apiVersion: v1
kind: LimitRange
metadata:
  name: team-a-limits
  namespace: team-a
spec:
  limits:
    - type: Container
      default:
        cpu: "500m"
        memory: 512Mi
      defaultRequest:
        cpu: "100m"
        memory: 128Mi
      max:
        cpu: "1"
        memory: 1Gi
      min:
        cpu: "50m"
        memory: 64Mi`,
    },
    {
      id: "pod-qos-guaranteed-vs-burstable",
      title: "Guaranteed QoS Pod YAML 및 CLI 리소스 확인",
      description:
        "`requests == limits`로 `Guaranteed` QoS 등급을 확보하는 표준 `Pod` 매니페스트입니다.",
      language: "yaml",
      highlights: [
        {
          token: "requests == limits",
          note: "모든 컨테이너의 CPU·메모리를 동일하게 맞춰 `Guaranteed` QoS 달성",
        },
        {
          token: 'cpu: "250m"',
          note: "`1000m = 1 Core` 기준 0.25 코어 할당",
        },
        {
          token: 'memory: "256Mi"',
          note: "소문자 `m` 대신 대문자 `Mi`/`Gi` 단위 사용 필수",
        },
      ],
      code: `apiVersion: v1
kind: Pod
metadata:
  name: critical-api
  namespace: team-a
spec:
  containers:
    - name: api
      image: nginx:1.27
      resources:
        requests:
          cpu: "250m"
          memory: "256Mi"
        limits:
          cpu: "250m"
          memory: "256Mi"`,
    },
    {
      id: "resources-cli-commands",
      title: "Quota CLI 생성 · Deployment 자원 수정 · QoS/사용량 점검",
      description:
        "CLI로 쿼터를 만들고, `kubectl set resources`로 자원을 바꾸고, QoS 등급과 사용량을 확인하는 명령 모음입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl create quota",
          note: "`--hard` 플래그로 네임스페이스 총량 쿼터를 CLI에서 즉시 생성",
        },
        {
          token: "kubectl set resources",
          note: "실행 중 `Deployment` 컨테이너의 `requests`/`limits` 일괄 변경",
        },
        {
          token: "{.status.qosClass}",
          note: "API가 부여한 실제 QoS 등급(`Guaranteed` 등) 검증",
        },
      ],
      code: `# 1. 명령형으로 ResourceQuota 생성
kubectl create quota dev-quota -n team-a \\
  --hard=requests.cpu=2,requests.memory=2Gi,limits.cpu=4,limits.memory=4Gi,pods=10

# 2. Deployment 컨테이너의 requests/limits 즉시 수정
kubectl set resources deployment/web-api -n team-a -c=nginx \\
  --requests=cpu=100m,memory=128Mi --limits=cpu=200m,memory=256Mi

# 3. 할당된 QoS 클래스 확인 (Guaranteed / Burstable / BestEffort)
kubectl get pod critical-api -n team-a -o jsonpath='{.status.qosClass}{"\\n"}'

# 4. Namespace Quota 사용률 및 LimitRange 요약 확인
kubectl describe resourcequota,limitrange -n team-a`,
    },
  ],
  examTraps: [
    {
      trap: "메모리 단위에 소문자 `m`(`memory: 256m`)을 적어 밀리바이트로 해석되거나 오류 발생",
      reason:
        "소문자 `m`은 `1000분의 1`을 뜻합니다. CPU(`100m`)에는 맞지만 메모리에 쓰면 `0.256 바이트`가 됩니다.",
      fix: "메모리 단위에는 반드시 대문자 `Mi`, `Gi` (또는 `M`, `G`)를 쓰세요.",
    },
    {
      trap: "`ResourceQuota`만 있는 네임스페이스에서 `kubectl run test --image=nginx`가 거부되거나 `Deployment`의 `Pod`가 0개에 멈춤",
      reason:
        "CPU·메모리 쿼터가 걸린 곳에서는 모든 컨테이너가 `requests`/`limits`를 적어야 합니다. `Deployment`는 만들어지지만 `ReplicaSet`이 `Pod`를 못 띄웁니다.",
      fix: "컨테이너에 `resources`를 적거나 `LimitRange`로 기본값을 넣어 주세요. `Pod`가 안 뜨면 `kubectl describe rs`를 바로 확인하세요.",
    },
    {
      trap: "CPU만 `requests == limits`로 맞추고 메모리는 다르게 적어 둔 채 `Guaranteed` 등급이라고 착각함",
      reason:
        "`Guaranteed` 등급은 **모든** 컨테이너에서 **CPU와 메모리 둘 다** `requests == limits`여야 합니다. 하나라도 다르면 `Burstable`이 됩니다.",
      fix: "적용 후 `kubectl get pod <name> -o jsonpath='{.status.qosClass}'`로 실제 등급을 꼭 확인하세요.",
    },
  ],
  watchChecklist: [
    "CPU `limits` 초과(속도 제한)와 Memory `limits` 초과(`OOMKilled`, `Exit 137`) 차이를 설명할 수 있다.",
    "자원 설정만 보고 `Guaranteed` · `Burstable` · `BestEffort` 등급과 퇴출 순서를 맞힐 수 있다.",
    "`ResourceQuota`가 걸린 네임스페이스에 왜 `LimitRange` 기본값이 필요한지 설명할 수 있다.",
    "메모리(`Mi`/`Gi`)와 CPU(`m`) 단위를 헷갈리지 않고 YAML과 `set resources`에 적을 수 있다.",
    "`Deployment`가 `Pod`를 못 만들 때 `describe rs`와 `describe quota`로 원인을 찾을 수 있다.",
  ],
  officialDocs: [
    {
      label: "Concepts — Resource Management for Pods and Containers",
      url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
    },
    {
      label: "Concepts — Pod Quality of Service Classes",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/",
    },
    {
      label: "Policies — Resource Quotas",
      url: "https://kubernetes.io/docs/concepts/policy/resource-quotas/",
    },
    {
      label: "Policies — Limit Ranges",
      url: "https://kubernetes.io/docs/concepts/policy/limit-range/",
    },
  ],
};
