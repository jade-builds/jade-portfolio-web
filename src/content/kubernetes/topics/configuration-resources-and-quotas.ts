import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "configuration-resources-and-quotas",
  sectionId: "configuration",
  title: "Requests · Limits · ResourceQuota · LimitRange",
  subtitle:
    "CPU 스로틀링과 Memory OOMKilled(Exit 137) 차이, QoS 클래스(Guaranteed/Burstable/BestEffort) 퇴출 우선순위, Namespace 쿼터 충돌 방지 설계",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "Kubernetes에서 `requests`는 '스케줄러가 노드를 고를 때 보장해야 하는 최소 좌석 크기'이고, `limits`는 '런타임(`kubelet`/cgroup)이 넘지 못하게 막는 천장'입니다. 이때 CPU는 상한을 넘겨도 속도를 깎는(Throttling) 압축 가능 자원이지만, 메모리는 상한을 넘는 순간 커널이 프로세스를 즉시 죽이는(`OOMKilled`, Exit Code `137`) 비압축 자원입니다. 또한 네임스페이스에 `ResourceQuota`로 CPU/메모리 총량을 제한하면 모든 컨테이너에 자원 명시가 필수가 되므로, 기본값을 자동 주입해 주는 `LimitRange`와 항상 짝지어 설계해야 합니다.",
  deepDiveConcepts: [
    {
      id: "cpu-vs-memory-requests-limits",
      term: "CPU(압축 가능) vs Memory(압축 불가) `requests`/`limits` 동작 & 단위",
      englishTerm: "Compressible CPU Throttling vs Incompressible Memory OOMKilled",
      oneLineDef:
        "`requests`는 `kube-scheduler`의 노드 배치 기준이고 `limits`는 노드 커널 cgroup의 런타임 상한이며, CPU 초과 시 스로틀링만 걸리지만 메모리 `limits` 초과 시 컨테이너가 `OOMKilled`(Exit Code `137`)로 강제 종료됩니다.",
      whyItExists:
        "한 노드에 여러 Pod가 함께 살 때 특정 앱의 메모리 누수나 CPU 폭주가 같은 노드의 시스템 컴포넌트(`kubelet`)와 이웃 Pod를 마비시키는 'Noisy Neighbor' 문제를 막아야 합니다. 반대로 `requests`를 통해 필요한 만큼의 최소 자원은 스케줄링 시점에 예약받습니다.",
      howItWorks: [
        "CPU 동작 (`m` millicore): `1` CPU = `1000m` (AWS vCPU / GCP Core / 물리 하이퍼스레드 1개 상당). 노드에 여유 CPU가 있으면 `requests` 이상 `limits`까지 빌려 쓸 수 있고, `limits`에 도달하면 CFS Quota 주기에 따라 CPU 시간 할당만 지연(Throttling)될 뿐 프로세스가 죽지는 않습니다.",
        "Memory 동작 (`Mi` vs `M`, `Gi` vs `G`): 메모리는 빼앗을 수 없으므로 `limits.memory`를 초과해 할당하려 들면 Linux 커널 OOM Killer가 `SIGKILL`로 프로세스를 종료하고 컨테이너 상태에 `OOMKilled` (`Exit Code 137`)가 기록됩니다.",
        "2진 단위 vs 10진 단위 주의: `Mi`(Mebibyte, `2^20 = 1,048,576` bytes)와 `Gi`(Gibibyte)는 1024 기반이고, `M`/`G`는 1000 기반입니다. 소문자 `m`을 메모리에 쓰면(`128m`) millibytes라는 엉뚱한 값이 되거나 거부되니 주의해야 합니다(`Mi` 또는 `M` 사용).",
        "합산 스케줄링 원칙: `kube-scheduler`는 Pod 내 모든 일반 컨테이너의 `requests` 합계와 Init Container 중 최댓값(`max`) 중 큰 값을 기준으로 노드의 잔여 `Allocatable` 자원과 비교합니다(실제 사용량이 아니라 `requests` 합산 기준!).",
      ],
      keyFieldsOrFlags: [
        {
          name: "resources.requests",
          role: "스케줄러가 노드를 선정할 때 보장해야 하는 최소 CPU·메모리 예약량",
          example: "requests: { cpu: \"100m\", memory: \"128Mi\" }",
        },
        {
          name: "resources.limits",
          role: "컨테이너가 런타임에 사용할 수 있는 최대 CPU(스로틀)·메모리(OOMKill) 상한",
          example: "limits: { cpu: \"500m\", memory: \"256Mi\" }",
        },
        {
          name: "100m (CPU) / 128Mi (Memory)",
          role: "`100m` = 0.1 코어, `128Mi` = 128 Mebibytes (대문자 `M`/`Mi` 필수)",
          example: "cpu: \"250m\", memory: \"512Mi\"",
        },
        {
          name: "Exit Code 137 (OOMKilled)",
          role: "메모리 상한 초과로 커널 OOM Killer(`SIGKILL`, `128 + 9`)에 의해 종료된 코드",
          example: "kubectl describe pod → Last State: Terminated / Reason: OOMKilled",
        },
      ],
      comparison: {
        title: "CPU vs Memory 자원 특성 및 한도 초과 결과 비교",
        headers: ["비교 항목", "CPU", "Memory"],
        rows: [
          [
            "자원 성격",
            "압축 가능 (Compressible)",
            "압축 불가 (Incompressible)",
          ],
          [
            "표준 단위",
            "`1`, `0.5`, `500m` (`1000m = 1 Core`)",
            "`Ki`, `Mi`, `Gi` (1024) 또는 `K`, `M`, `G` (1000)",
          ],
          [
            "`requests` 역할",
            "스케줄링 보장 + 경합 시 cgroup CPU shares 가중치",
            "스케줄링 보장 + 노드 압박 시 OOM 점수 산정 기준",
          ],
          [
            "`limits` 초과 시 결과",
            "CFS Throttling (응답 지연, 프로세스 생존)",
            "`OOMKilled` (`SIGKILL` / Exit Code `137`, 컨테이너 종료)",
          ],
        ],
      },
      mentalModel:
        "CPU는 '고속도로 속도 제한(`limits` 이상 못 밟게 잠시 느려질 뿐 차는 굴러감)', 메모리는 '화물차 적재 중량 제한(`limits`를 단 1kg만 넘겨도 바퀴가 터져 즉시 멈추는 `OOMKilled`)'입니다.",
    },
    {
      id: "pod-qos-classes-and-eviction",
      term: "Pod QoS 클래스 3단계 (`Guaranteed` · `Burstable` · `BestEffort`) & Eviction",
      englishTerm: "Quality of Service Classes · Node-Pressure Eviction",
      oneLineDef:
        "Kubernetes는 Pod 내 컨테이너들의 `requests`/`limits` 조합만으로 `Guaranteed`, `Burstable`, `BestEffort` 3가지 QoS 클래스를 자동 부여하며, 노드에 메모리 부족이 발생하면 `BestEffort` → `Burstable` → `Guaranteed` 순으로 퇴출(Evict)합니다.",
      whyItExists:
        "노드의 가용 메모리가 고갈될 때 어떤 Pod를 먼저 희생시켜 노드를 살릴지 결정하는 명확하고 예측 가능한 우선순위 체계가 필요하기 때문입니다. 핵심 DB나 결제 API는 `Guaranteed`로 보호하고, 중요도가 낮은 배치 작업은 `BestEffort`로 두어 위기 시 먼저 정리합니다.",
      howItWorks: [
        "1) `Guaranteed` (최후 보호): Pod 내 **모든** 컨테이너(Init 포함)가 CPU와 Memory 모두 `requests`와 `limits`를 가지며, 각 자원에서 `requests == limits`로 동일해야 합니다. (참고: 컨테이너에 `limits`만 적고 `requests`를 비우면 API 서버가 자동으로 `requests = limits`로 채우므로 `Guaranteed`가 됩니다.)",
        "2) `Burstable` (중간 우선순위): `Guaranteed` 조건은 못 맞췄지만, Pod 내 **최소 1개 이상**의 컨테이너에 CPU 또는 Memory의 `requests`나 `limits`가 하나라도 설정된 경우입니다.",
        "3) `BestEffort` (1순위 퇴출): Pod 내 **모든** 컨테이너가 CPU와 Memory의 `requests`, `limits`를 단 하나도 지정하지 않은 경우입니다.",
        "노드 메모리 압박 시 퇴출 순서: `kubelet`은 `BestEffort` Pod를 가장 먼저 종료(`Evicted`)하고, 부족하면 `requests` 대비 실제 사용 비율이 높은 `Burstable` Pod를 내보내며, `Guaranteed` Pod는 시스템 안정이 위협받는 최악의 상황이 아니면 건드리지 않습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "status.qosClass",
          role: "API 서버가 `requests`/`limits` 조합을 계산해 Pod 상태에 자동 기록하는 QoS 등급",
          example: "kubectl get pod web -o jsonpath='{.status.qosClass}'",
        },
        {
          name: "Guaranteed 조건",
          role: "모든 컨테이너의 CPU·Memory `requests`와 `limits`가 존재하고 각각 정확히 일치",
          example: "requests == limits (CPU, Memory 모두)",
        },
        {
          name: "limits 단독 지정 자동 보정",
          role: "`requests` 없이 `limits`만 쓰면 K8s가 `requests`를 `limits`와 같게 자동 채움",
          example: "limits만 CPU·Memory 모두 적으면 Guaranteed",
        },
      ],
      comparison: {
        title: "Pod QoS 클래스 3단계 판정 조건 및 Eviction 우선순위",
        headers: ["QoS Class", "설정 조건 (모든 컨테이너 기준)", "노드 자원 고갈 시 퇴출(Evict) 순서"],
        rows: [
          [
            "`Guaranteed`",
            "모든 컨테이너에 CPU·Mem `requests == limits`",
            "**3순위 (가장 마지막에 보호됨)**",
          ],
          [
            "`Burstable`",
            "`Guaranteed` 아니면서 1개 이상 `requests` 또는 `limits` 존재",
            "**2순위** (`requests` 초과 사용분 큰 순으로 퇴출)",
          ],
          [
            "`BestEffort`",
            "모든 컨테이너에 CPU·Mem `requests`·`limits` 전부 없음",
            "**1순위 (가장 먼저 즉시 퇴출)**",
          ],
        ],
      },
      mentalModel:
        "비행기 좌석 등급과 같습니다. `Guaranteed`는 정가 좌석+수하물 모두 확정한 1등석(마지막까지 보호), `Burstable`은 기본 좌석만 확보한 일반석(초과 수하물이 많으면 먼저 하차), `BestEffort`는 빈자리가 날 때만 타는 스탠바이 승객(자리가 모자라면 1번으로 내림)입니다.",
    },
    {
      id: "resource-quota-namespace-governance",
      term: "`ResourceQuota` 네임스페이스 총량/오브젝트 제한 & Admission 거부",
      englishTerm: "Namespace Aggregate Quota · Admission Enforcement",
      oneLineDef:
        "`ResourceQuota`는 특정 Namespace 안에서 생성 가능한 CPU·메모리·스토리지 총합과 API 객체 개수를 제한하며, CPU/메모리 쿼터가 걸린 네임스페이스에서는 자원을 명시하지 않은 Pod 생성을 API 서버가 즉시 거부합니다.",
      whyItExists:
        "멀티 테넌트 클러스터에서 한 팀이 `replicas: 100`이나 과도한 메모리를 요청해 클러스터 전체 노드를 독점하거나, 수천 개의 ConfigMap/Service를 만들어 Control Plane과 `etcd`를 고갈시키는 사고를 네임스페이스 단위로 막기 위함입니다.",
      howItWorks: [
        "제한 가능 영역 3가지: ① 컴퓨트(`requests.cpu`, `limits.cpu`, `requests.memory`, `limits.memory`, `cpu`, `memory`), ② 스토리지(`requests.storage`, `persistentvolumeclaims`, `<sc>.storageclass.storage.k8s.io/requests.storage`), ③ 오브젝트 개수(`pods`, `services`, `services.nodeports`, `secrets`, `configmaps`).",
        "비종료(Non-terminal) Pod 기준 계산: `ResourceQuota`는 실행·대기 중인 Pod의 합산만 계산하며 `Succeeded`나 `Failed`로 끝난 Pod는 카운트하지 않습니다.",
        "Admission 거부 규칙 (`403 Forbidden`): 네임스페이스에 예컨대 `limits.memory` 쿼터가 존재하면, 그 네임스페이스에 새로 들어오는 **모든 컨테이너**가 `limits.memory`를 명시해야 합니다. 명시하지 않으면 한도가 남았더라도 API 서버가 `must specify limits.memory` 에러로 생성을 거부합니다.",
        "`Deployment` 생성 시 묵시적 실패 주의: `ResourceQuota`에 걸린 네임스페이스에서 Deployment는 생성될 수 있지만, 하위 ReplicaSet이 Pod를 만들 때 Quota 검증에 걸려 `pods`가 0개 상태로 멈춥니다(`kubectl describe rs` 또는 `events`에서 확인).",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.hard",
          role: "네임스페이스에 허용되는 리소스 총량 및 오브젝트 수 상한 맵",
          example: "requests.cpu: \"2\", limits.memory: 4Gi, pods: \"10\"",
        },
        {
          name: "spec.scopes",
          role: "특정 조건의 Pod에만 쿼터를 적용 (예: `BestEffort`, `NotBestEffort`, `Terminating`)",
          example: "scopes: [\"NotBestEffort\"]",
        },
        {
          name: "kubectl describe quota",
          role: "현재 네임스페이스의 `Hard` 상한 대비 실제 `Used` 사용량 즉시 조회",
          example: "kubectl describe resourcequota -n team-a",
        },
      ],
      comparison: {
        title: "`ResourceQuota` vs `LimitRange` 책임 범위 비교",
        headers: ["비교 기준", "`ResourceQuota`", "`LimitRange`"],
        rows: [
          [
            "적용 단위",
            "**네임스페이스 전체 합산** 총량 및 개수",
            "**개별 Pod / 컨테이너 / PVC** 단일 객체 크기",
          ],
          [
            "기본값 자동 주입",
            "불가 (오히려 미기재 시 거부 유발)",
            "가능 (`default`, `defaultRequest` 자동 주입)",
          ],
          [
            "위반 시 동작",
            "HTTP `403 Forbidden` 생성 거부",
            "최소/최대 위반 시 거부, 미기재 시 기본값 보정",
          ],
        ],
      },
      mentalModel:
        "`ResourceQuota`는 아파트 단지별 '총 전기 계약 용량과 최대 주차 대수'입니다. 총량을 다 썼을 때 새 입주를 막는 것은 물론이고, 계약서(`ResourceQuota`)에 총 전력 제한이 걸려 있으면 소비 전력을 안 적은 가전제품(`requests`/`limits` 누락 Pod)은 아예 반입 자체를 불허합니다.",
    },
    {
      id: "limit-range-defaults-and-bounds",
      term: "`LimitRange` 기본값 자동 주입(`default`/`defaultRequest`) & 상하한 제약",
      englishTerm: "Per-Container Bounds · Default Injection",
      oneLineDef:
        "`LimitRange`는 개별 컨테이너·Pod·PVC의 `min`/`max` 범위와 `maxLimitRequestRatio`를 강제하고, 컨테이너가 `requests`/`limits`를 생략했을 때 Admission 단계에서 기본값을 자동 주입해 `ResourceQuota`와 충돌하지 않게 해 줍니다.",
      whyItExists:
        "네임스페이스에 `ResourceQuota`만 걸어두면 개발자가 간단한 테스트 Pod(`kubectl run tmp --image=nginx`)를 띄울 때마다 CPU/메모리를 적지 않았다고 거부당합니다. `LimitRange`를 함께 두면 기본값을 자동 보정해 개발 편의성을 살리면서도 단일 Pod가 네임스페이스 쿼터를 독식하는 것을 막습니다.",
      howItWorks: [
        "Admission 변형(Mutating) 순서: 새 Pod 요청이 들어오면 ① `LimitRange` Mutating Admission이 먼저 실행되어 누락된 `requests`/`limits`에 `defaultRequest`/`default`를 채워 넣고, ② Validating Admission이 `min`/`max` 범위를 검사한 뒤, ③ 마지막으로 `ResourceQuota`가 총합 여유를 확인합니다.",
        "`default` vs `defaultRequest` 주의: `default`는 `limits` 기본값이고, `defaultRequest`는 `requests` 기본값입니다. 컨테이너에 `limits`만 적고 `requests`를 안 적으면 `LimitRange`가 아니라 K8s 기본 규칙에 따라 `requests = limits`가 채워질 수 있으니 주의해야 합니다.",
        "`type` 대상 3종: `Container`(가장 빈출: 개별 컨테이너 기준), `Pod`(Pod 내 모든 컨테이너 합계 기준), `PersistentVolumeClaim`(PVC 최소/최대 스토리지 용량).",
        "`maxLimitRequestRatio`: `limits`가 `requests`의 몇 배를 넘지 못하게 제한해 과도한 오버커밋(Burst)을 방지합니다. (예: `cpu: 2` → limits가 requests의 2배 이하)",
      ],
      keyFieldsOrFlags: [
        {
          name: "type: Container",
          role: "개별 컨테이너 단위로 `default`, `defaultRequest`, `min`, `max` 적용",
          example: "limits: [{ type: Container, ... }]",
        },
        {
          name: "default / defaultRequest",
          role: "생략된 `limits`(`default`)와 `requests`(`defaultRequest`)에 자동 주입할 기본값",
          example: "default: { cpu: 500m, memory: 256Mi }",
        },
        {
          name: "min / max",
          role: "단일 컨테이너/Pod/PVC가 요청·제한할 수 있는 최소·최대 한계",
          example: "min: { memory: 64Mi }, max: { memory: 1Gi }",
        },
        {
          name: "maxLimitRequestRatio",
          role: "`limit / request` 비율의 최대 허용치 제한",
          example: "maxLimitRequestRatio: { cpu: \"4\" }",
        },
      ],
      comparison: {
        title: "`LimitRange` 설정 시 컨테이너 스펙별 Admission 처리 결과",
        headers: ["컨테이너 작성 상태", "`LimitRange` 적용 동작", "최종 결과"],
        rows: [
          [
            "`requests`·`limits` 모두 생략",
            "`defaultRequest`와 `default` 둘 다 자동 주입",
            "주입된 값으로 `ResourceQuota` 통과 가능",
          ],
          [
            "`requests`만 생략 (`limits` 명시)",
            "명시한 `limits` 값이 `requests`에도 복사될 수 있음",
            "`limits`가 `max` 이내이고 `defaultRequest`보다 크면 통과",
          ],
          [
            "`limits`가 `LimitRange.max` 초과",
            "Validating 단계에서 즉시 거부",
            "`Forbidden: maximum cpu/memory usage per Container...`",
          ],
        ],
      },
      mentalModel:
        "`LimitRange`는 부서 경비 정산의 '1인당 식대 상하한 및 기본 정액제'입니다. 직원(컨테이너)이 금액을 안 적어 내면 기본 금액(`default`/`defaultRequest`)을 자동으로 채워 총액 장부(`ResourceQuota`)에 올려 주고, 너무 크거나(`max`) 작은(`min`) 영수증은 그 자리에서 반려합니다.",
    },
  ],
  architectureDiagram: `  [Pod 생성 요청 (requests/limits 포함 또는 생략)]
         |
         v
  +----------------------- Admission Pipeline -----------------------+
  |  (1) LimitRange (Mutating): 누락된 requests/limits에             |
  |      defaultRequest / default 자동 주입                          |
  |  (2) LimitRange (Validating): min <= req <= lim <= max 검사      |
  |  (3) ResourceQuota: Namespace 누적 사용량 + 신규분 <= spec.hard  |
  +------------------------------------------------------------------+
         | (모두 통과 시 etcd 저장 & kube-scheduler 배치)
         v
  +----------------------- Worker Node Runtime ----------------------+
  |  kubelet / cgroup 적용:                                          |
  |   - CPU limits 초과    --> CFS Throttling (속도 저하, 생존)      |
  |   - Memory limits 초과 --> OOMKilled (Exit 137, 즉시 종료)       |
  |   - 노드 메모리 고갈   --> BestEffort -> Burstable -> Guaranteed |
  +------------------------------------------------------------------+`,
  coreConcepts: [
    {
      title: "1. `requests` vs `limits`와 CPU/Memory 장애 증상",
      summary:
        "스케줄러가 보는 값(`requests`)과 런타임이 통제하는 값(`limits`)을 분리해서 이해해야 합니다.",
      bullets: [
        "`Pending (Insufficient cpu/memory)`: 노드의 가용 `Allocatable` 자원이 Pod의 `requests` 합계보다 부족할 때 발생합니다(`limits`가 크더라도 `requests`만 여유 있으면 스케줄링됩니다).",
        "CPU `limits` 초과: 프로세스가 죽지 않고 스로틀링만 걸려 p99 지연 시간이 증가합니다.",
        "Memory `limits` 초과: `OOMKilled` 이벤트와 함께 Exit Code `137`로 강제 종료되며 `CrashLoopBackOff`로 이어집니다.",
      ],
    },
    {
      title: "2. QoS 클래스 3단계 판별 공식",
      summary:
        "Pod 스펙의 자원 선언만 보고 퇴출 우선순위를 즉시 판별할 수 있어야 합니다.",
      bullets: [
        "`Guaranteed`: 모든 컨테이너가 CPU·메모리 각각 `requests`와 `limits`를 갖고 값이 동일 (`limits`만 둘 다 지정해도 자동 동일 처리).",
        "`Burstable`: `Guaranteed`가 아니면서 적어도 한 컨테이너에 CPU 또는 메모리 `requests`/`limits`가 하나라도 존재.",
        "`BestEffort`: 모든 컨테이너에 자원 설정이 전혀 없음 → 노드 메모리 압박 시 가장 먼저 `Evicted` 됩니다.",
      ],
    },
    {
      title: "3. `ResourceQuota` + `LimitRange` 상호 보완 운영",
      summary:
        "네임스페이스 전체 보호(`ResourceQuota`)와 개별 컨테이너 기본값·범위 보호(`LimitRange`)는 세트로 배포하는 것이 표준입니다.",
      bullets: [
        "`kubectl create quota team-quota --hard=cpu=2,memory=2Gi,pods=10 -n team-a`처럼 CLI로 빠르게 쿼터를 생성할 수 있습니다.",
        "`ResourceQuota`가 있는 네임스페이스에서 `LimitRange`가 없으면 자원 미지정 Pod 생성이 전부 실패하므로 `LimitRange`를 먼저(또는 함께) 배치합니다.",
        "`kubectl describe quota -n <ns>`와 `kubectl describe limits -n <ns>`로 현재 한도와 사용량을 3초 만에 확인합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "quota-and-limitrange-manifest",
      title: "Namespace 보호용 ResourceQuota + LimitRange 표준 조합 YAML",
      description:
        "총량 쿼터(`ResourceQuota`)와 개별 컨테이너 기본값·상하한(`LimitRange`)을 한 네임스페이스에 함께 구성하는 예시입니다.",
      language: "yaml",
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
        "`requests == limits`로 `Guaranteed` QoS를 확보하는 Pod 매니페스트와 `set resources`·사용량 조회 명령입니다.",
      language: "yaml",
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
        "명령형으로 Quota 생성, `kubectl set resources` 업데이트, QoS 클래스 및 실제 사용량(`top`)을 확인하는 명령 모음입니다.",
      language: "bash",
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
      trap: "메모리 단위에 소문자 `m`(`memory: 256m`)을 입력해 밀리바이트(0.256 byte)로 해석되거나 OOM/거부 발생",
      reason:
        "Kubernetes에서 소문자 `m`은 milli(`10^-3`) 접두사이므로 CPU(`100m`)에는 맞지만 메모리에 쓰면 `0.256 bytes`를 의미하게 됩니다.",
      fix: "메모리 단위는 반드시 대문자 `Mi`, `Gi` (또는 `M`, `G`)로 작성하세요.",
    },
    {
      trap: "`ResourceQuota`만 있는 네임스페이스에서 `kubectl run test --image=nginx`를 실행했다가 거부되거나 Deployment Pod가 0개에서 멈춤",
      reason:
        "CPU/메모리 `ResourceQuota`가 활성화된 네임스페이스에서는 모든 컨테이너가 `requests`/`limits`를 명시해야 하며, Deployment는 자체 생성되지만 하위 ReplicaSet의 Pod 생성이 Admission에서 차단됩니다.",
      fix: "컨테이너에 `resources`를 명시하거나 네임스페이스에 `LimitRange`(`default`/`defaultRequest`)를 설정하세요. Deployment가 안 뜨면 `kubectl describe rs` Events를 바로 확인하세요.",
    },
    {
      trap: "CPU는 `requests == limits`인데 Memory는 `limits`만 다르게 적어 두고 `Guaranteed` QoS라고 착각",
      reason:
        "`Guaranteed` 조건은 Pod 내 **모든** 컨테이너에서 **CPU와 Memory 둘 다** `requests == limits`여야 합니다. 하나라도 다르면 `Burstable`로 떨어집니다.",
      fix: "적용 후 `kubectl get pod <name> -o jsonpath='{.status.qosClass}'`로 실제 할당된 등급을 반드시 검증하세요.",
    },
  ],
  watchChecklist: [
    "CPU `limits` 초과(스로틀링)와 Memory `limits` 초과(`OOMKilled`, Exit 137)의 차이를 설명할 수 있다.",
    "컨테이너 자원 설정만 보고 `Guaranteed` / `Burstable` / `BestEffort` QoS 등급과 퇴출 우선순위를 판별할 수 있다.",
    "`ResourceQuota`가 네임스페이스 총합을 제한할 때 왜 `LimitRange`의 `default`/`defaultRequest`가 필요한지 설명할 수 있다.",
    "메모리(`Mi`/`Gi`)와 CPU(`m`) 단위 표기를 헷갈리지 않고 YAML과 `kubectl set resources`에 작성할 수 있다.",
    "Deployment가 Pod를 못 만들 때 `kubectl describe rs`와 `kubectl describe quota`로 원인(쿼터 초과/자원 미기재)을 찾을 수 있다.",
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
