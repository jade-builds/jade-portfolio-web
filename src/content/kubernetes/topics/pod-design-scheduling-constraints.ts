import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "pod-design-scheduling-constraints",
  sectionId: "pod-design",
  title: "NodeSelector · Taints/Tolerations · Node/Pod Affinity",
  subtitle:
    "노드의 밀어내기(Taint/Toleration)와 Pod의 끌어당기기(NodeSelector/Affinity) 결합 판정 규칙",
  updatedAt: "2026-12-22",
  estimatedMinutes: 12,
  preWatchSummary:
    "`Pod`를 원하는 노드에 배치하는 기능은 방향이 정반대인 두 가지 축으로 나뉩니다. **Taint와 Toleration**은 노드가 조건 없는 `Pod`를 밀어내는 방어막입니다. 반대로 **NodeSelector와 Affinity**는 `Pod`가 원하는 노드나 다른 `Pod` 쪽으로 끌어당기는 자석입니다. 가장 흔한 오해는 `Toleration`만 달면 그 `Pod`가 무조건 그 Taint 노드로 갈 것이라 여기는 점입니다. `Toleration`은 거절당하지 않을 자격일 뿐이므로, 특정 노드 전담 배치를 원하면 `nodeSelector`나 `nodeAffinity`를 꼭 함께 걸어야 합니다.",
  summaryPoints: [
    {
      label: "방향 구분",
      text: "`Taint/Toleration`은 노드가 자격 없는 `Pod`를 밀어내는 방어막이고, `nodeSelector`/`Affinity`는 `Pod`가 원하는 노드·`Pod`로 끌어당기는 자석입니다.",
    },
    {
      label: "조합 원칙",
      text: "`Toleration`은 거절당하지 않을 자격일 뿐이므로 전용 노드 전담 배치는 `nodeSelector`나 `nodeAffinity`를 반드시 함께 걸어야 합니다.",
    },
    {
      label: "실전 포인트",
      text: "`nodeSelectorTerms`는 OR·내부 `matchExpressions`는 AND이며, `Exists`에는 `value` 생략, 분산 `podAntiAffinity`는 노드 수를 넘기면 `Pending`됩니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "nodeselector-and-nodename",
      term: "`nodeSelector` vs `nodeName` (단순 노드 배치 및 스케줄러 우회)",
      englishTerm: "nodeSelector & Static nodeName Assignment",
      oneLineDef:
        "`spec.nodeSelector`는 노드 라벨이 맞는 후보 중 스케줄러가 고르게 하고, `spec.nodeName`은 스케줄러를 건너뛰어 특정 노드에 바로 꽂습니다.",
      whyItExists:
        "GPU·SSD 노드처럼 라벨 하나만 보고 배치할 때마다 복잡한 `Affinity` 트리를 쓰면 작성 속도와 가독성이 떨어집니다. 반대로 스케줄러를 무시하고 직접 노드를 지정하면 자원·Taint 검사가 빠질 위험이 있습니다.",
      howItWorks: [
        "노드 라벨 부여 (kubectl): `kubectl label nodes`로 대상 워커 노드에 기준 라벨(`disktype=ssd`)을 붙입니다.",
        "nodeSelector 필터링 (kube-scheduler): `kube-scheduler`가 라벨이 일치하는 노드만 후보로 남기며, 없으면 `Pending`에 대기합니다.",
        "nodeName 우회 바인딩 (kubelet): `nodeName`을 적으면 스케줄러를 건너뛰고 지정 노드의 `kubelet`에 직접 할당합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.nodeSelector",
          role: "노드 라벨과 정확히 일치하는 노드만 고르는 단순 필수 제약입니다.",
          example: "nodeSelector:\n  disktype: ssd",
        },
        {
          name: "spec.nodeName",
          role: "스케줄러를 거치지 않고 특정 노드 이름에 직접 고정합니다.",
          example: "nodeName: worker-01",
        },
        {
          name: "kubectl label nodes",
          role: "`Node` 객체에 스케줄링 기준 라벨을 추가하거나 조회합니다.",
          example: "kubectl label nodes worker-01 gpu=true",
        },
      ],
      mentalModel:
        "`nodeSelector`는 예약 데스크(스케줄러)에 SSD 방을 요청해 배정받는 방식이고, `nodeName`은 데스크를 무시하고 301호 열쇠를 직접 들고 들어가는 방식입니다.",
    },
    {
      id: "taints-and-tolerations-repulsion",
      term: "Taints & Tolerations: 노드의 거부권과 3가지 Effect",
      englishTerm: "Taints (Node Repulsion) & Tolerations (Pod Exemption)",
      oneLineDef:
        "노드에 Taint를 걸면 짝이 맞는 `Toleration`이 없는 `Pod`는 배치가 거부(`NoSchedule`/`PreferNoSchedule`)되거나 기존 `Pod`까지 쫓겨납니다(`NoExecute`).",
      whyItExists:
        "Control Plane 노드나 고가 GPU 노드에 일반 워크로드가 무작위로 들어오면 자원이 고갈되고 핵심 서비스가 불안정해집니다. 노드가 조건 없는 `Pod`를 밀어내거나 장애 시 축출할 방어막이 필요합니다.",
      howItWorks: [
        "노드 Taint 설정 (kubectl): `kubectl taint nodes`로 노드에 `key=value:Effect` 방어막을 씌웁니다.",
        "신규 배치 필터 (kube-scheduler): `Toleration`이 안 맞으면 `NoSchedule`은 거부하고 `PreferNoSchedule`은 가급적 회피합니다.",
        "실행 중 축출 (Node Controller): `NoExecute`는 기존 `Pod`도 쫓아내며 `tolerationSeconds`가 지나면 제거합니다.",
        "전용 배치 결합 (Pod Spec): `Toleration`은 허용일 뿐이므로 전담 노드로만 보내려면 `nodeSelector`/`nodeAffinity`를 병행합니다.",
      ],
      comparison: {
        title: "Taint Effect 3종 비교",
        headers: ["Effect", "신규 Pod 스케줄링", "기존 실행 중인 Pod"],
        rows: [
          [
            "`NoSchedule`",
            "`Toleration` 없으면 배치 금지 (Hard)",
            "계속 실행 유지 (축출 안 함)",
          ],
          [
            "`PreferNoSchedule`",
            "가능하면 회피, 대안 없으면 허용 (Soft)",
            "계속 실행 유지",
          ],
          [
            "`NoExecute`",
            "`Toleration` 없으면 배치 금지 (Hard)",
            "`Toleration` 없으면 즉시 축출 (`tolerationSeconds` 설정 가능)",
          ],
        ],
      },
      mentalModel:
        "Taint는 '방독면(`Toleration`) 없으면 출입 금지' 팻말입니다. 방독면을 썼다고 유독가스실로만 가는 것은 아니므로 그 방으로 보내려면 지도(`nodeAffinity`)를 함께 줘야 합니다.",
    },
    {
      id: "node-affinity-required-vs-preferred",
      term: "Node Affinity: `requiredDuringScheduling` vs `preferredDuringScheduling`",
      englishTerm: "Node Affinity (Hard Constraints & Weighted Soft Preferences)",
      oneLineDef:
        "Node Affinity는 `In`/`NotIn`/`Exists`/`Gt`/`Lt` 연산자로 필수 조건(`required...`)과 점수 선호 조건(`preferred...`)을 조합해 노드를 고릅니다.",
      whyItExists:
        "`nodeSelector`는 단순 일치(`=`)와 필수 조건만 지원해 '여러 리전 중 하나 허용'이나 '가급적 온디맨드 노드 선호' 같은 유연한 클라우드 배치 정책을 표현할 수 없습니다.",
      howItWorks: [
        "필수 필터 (kube-scheduler): `nodeSelectorTerms`(항목 간 OR, 내부 `matchExpressions` 간 AND)를 못 맞추면 `Pending`됩니다.",
        "선호 가점 (kube-scheduler): `weight`(1~100)가 맞는 후보 노드에 점수를 더해 우선 선택하되 없어도 배치합니다.",
        "실행 후 유지 (IgnoredDuringExecution): `IgnoredDuringExecution`이므로 이미 뜬 뒤 노드 라벨이 바뀌어도 기존 `Pod`는 유지됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.affinity.nodeAffinity.requiredDuringSchedulingIgnoredDuringExecution",
          role: "반드시 만족해야 스케줄되는 필수(Hard) Node Affinity 블록입니다.",
          example: "nodeSelectorTerms: [{ matchExpressions: [...] }]",
        },
        {
          name: "spec.affinity.nodeAffinity.preferredDuringSchedulingIgnoredDuringExecution",
          role: "점수를 매겨 선호 노드를 우선 고르는 선택(Soft) Affinity입니다(`weight`: `1~100`).",
          example: "weight: 80, preference: { matchExpressions: [...] }",
        },
        {
          name: "matchExpressions[*].operator",
          role: "`In`, `NotIn`, `Exists`, `DoesNotExist`, `Gt`, `Lt` 연산자를 지정합니다(`Exists`/`DoesNotExist`는 `values` 생략).",
          example: 'operator: In, values: ["gpu", "tpu"]',
        },
      ],
      mentalModel:
        "`required`는 역세권이 아니면 절대 계약하지 않는 조건이고, `preferred`는 역세권이면 80점 가산점을 주되 둘 다 없으면 빈집이라도 계약하는 조건입니다.",
    },
    {
      id: "pod-affinity-and-anti-affinity",
      term: "Pod Affinity & Pod Anti-Affinity와 `topologyKey`",
      englishTerm: "Inter-Pod Affinity / Anti-Affinity & Topology Domains",
      oneLineDef:
        "노드 라벨 대신 **이미 떠 있는 다른 `Pod`의 라벨**을 기준으로 같은 `topologyKey` 구역에 모으거나(`podAffinity`) 서로 떨어뜨려 배치(`podAntiAffinity`)합니다.",
      whyItExists:
        "웹 앱과 캐시를 같은 노드에 붙여 지연을 줄이거나, 같은 `Deployment` 레플리카가 한 노드에 몰려 장애 시 동시에 죽는 일을 막으려면 노드가 아니라 실행 중인 `Pod` 기준의 배치가 필요합니다.",
      howItWorks: [
        "토폴로지 경계 지정 (Pod Spec): `topologyKey`(`hostname` 노드 또는 `zone` 가용영역)로 같은 구역 범위를 정합니다.",
        "인접·분산 판정 (kube-scheduler): `podAffinity`는 대상 `Pod`가 있는 구역에 모으고, `podAntiAffinity`는 해당 구역을 피합니다.",
        "교차 계산·정체 주의 (kube-scheduler): 대규모 클러스터에서는 계산 비용이 크고, 노드 수보다 많은 `required` 분산은 `Pending`을 유발합니다.",
      ],
      comparison: {
        title: "스케줄링 제약 4대 메커니즘 요약",
        headers: ["메커니즘", "방향 / 기준", "주요 용도"],
        rows: [
          [
            "`nodeSelector`",
            "`Pod` → `Node` 라벨 (단순 Hard)",
            "특정 라벨(`disk=ssd`) 노드에 빠른 고정",
          ],
          [
            "`Taint` / `Toleration`",
            "`Node` → `Pod` 배척 (방어막)",
            "전용 노드 보호, 컨트롤 플레인 격리, 장애 축출",
          ],
          [
            "`nodeAffinity`",
            "`Pod` → `Node` 라벨 (Hard/Soft + 연산자)",
            "`In`/`NotIn`/`weight` 기반 정교한 노드 선택",
          ],
          [
            "`podAffinity` / `AntiAffinity`",
            "`Pod` ↔ 실행 중 `Pod` + `topologyKey`",
            "공동 배치(저지연) 또는 노드/AZ 분산(고가용성)",
          ],
        ],
      },
      mentalModel:
        "`podAntiAffinity`에 `topologyKey: kubernetes.io/hostname`을 거는 것은 핵심 임원진(웹 레플리카)을 절대 같은 비행기(노드)에 태우지 않는 고가용성 원칙입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Pod["Pod 생성<br/>스케줄링 대기"]
  subgraph Filter["1단계 Filtering 후보 추리기"]
    Taint["Taint · Toleration 검사<br/>허용 없으면 노드 제외"]
    Hard["nodeSelector · required Affinity<br/>필수 조건 일치 확인"]
    Res["리소스 requests ·<br/>topologyKey 분산 확인"]
  end
  subgraph Score["2단계 Scoring 점수 매기기"]
    Pref["preferred Affinity 가산점<br/>PreferNoSchedule 감점"]
  end
  Bind["최고점 노드 선택<br/>바인딩 및 kubelet 실행"]
  Pending["조건 불일치 시<br/>Pod Pending 정체"]
  Pod --> Taint
  Taint --> Hard
  Hard --> Res
  Res -->|"통과"| Pref
  Res -.->|"후보 노드 없음"| Pending
  Pref --> Bind
  class Pref,Bind accent
  class Taint,Pending warn`,
  diagramCaption:
    "kube-scheduler가 Filtering(Taint, nodeSelector, required Affinity)으로 후보 노드를 거른 뒤 Scoring 점수로 최종 노드를 고르는 과정입니다.",
  triageTable: [
    {
      symptom: "`Pending` (`had untolerated taint`)",
      stage: "Filtering · Taint",
      command: "kubectl describe pod <name> && kubectl describe nodes | grep -A3 Taints",
      cause: "노드 Taint에 맞는 `tolerations`(key·value·effect) 누락",
    },
    {
      symptom: "`Pending` (`didn't match Pod's node affinity`)",
      stage: "Filtering · Affinity",
      command: "kubectl get nodes --show-labels",
      cause: "`nodeSelector` 또는 `required` `nodeAffinity` 라벨을 만족하는 노드 부재",
    },
    {
      symptom: "`Pending` (`didn't match pod anti-affinity`)",
      stage: "Filtering · 분산 초과",
      command: "kubectl get pods -o wide && kubectl get nodes",
      cause: "`required` `podAntiAffinity(hostname)` 상태에서 레플리카 수가 노드 수를 초과",
    },
    {
      symptom: "API 적용 오류 (`Exists` + `value`)",
      stage: "매니페스트 검증",
      command: "kubectl explain pod.spec.tolerations",
      cause: "`operator: Exists`/`DoesNotExist`에 불필요한 `value` 또는 `values` 기재",
    },
  ],
  coreConcepts: [
    {
      title: "1. 전용 노드(Dedicated Node) 완벽 격리 공식",
      summary:
        "특정 팀만 노드를 쓰게 하려면 노드의 밀어내기(Taint)와 `Pod`의 끌어당기기(Affinity)를 동시에 걸어야 합니다.",
      bullets: [
        "일반 `Pod` 유입 차단은 노드에 `kubectl taint nodes gpu-01 team=ai:NoSchedule`을 걸어 막습니다.",
        "AI `Pod`가 다른 일반 노드로 새는 것은 `tolerations`와 함께 `nodeSelector`/`nodeAffinity`를 걸어 막습니다.",
      ],
    },
    {
      title: "2. Affinity YAML 작성 시 실전 체크 2가지",
      summary:
        "배열 대시(`-`) 위치에 따른 AND/OR 분기와 `Exists` 문법 오류만 조심하면 됩니다.",
      bullets: [
        "`nodeSelectorTerms:` 아래 여러 `- matchExpressions:`는 **OR**, 한 `matchExpressions:` 안 여러 조건은 **AND**입니다.",
        "`Exists`·`DoesNotExist` 연산자에는 `values` 필드를 넣지 않아야 API 서버 검증을 통과합니다.",
        "노드 수보다 레플리카가 많을 수 있으면 `podAntiAffinity`는 `required` 대신 `preferred`를 쓰세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "taint-toleration-and-affinity",
      title: "Taint + Toleration + Node Affinity 조합 전용 노드 배치",
      description:
        "노드에 라벨과 Taint를 걸고, `tolerations`와 `nodeAffinity`를 모두 갖춘 `Pod`가 해당 노드로 배치되게 만든 YAML입니다.",
      language: "yaml",
      highlights: [
        {
          token: 'tolerations: (effect: "NoSchedule")',
          note: "Taint가 걸린 전용 노드의 배척을 통과하는 자격",
        },
        {
          token: "requiredDuringSchedulingIgnoredDuringExecution",
          note: "반드시 만족해야 스케줄되는 필수 `nodeAffinity` 필터",
        },
        {
          token: "preferredDuringSchedulingIgnoredDuringExecution",
          note: "필수는 아니지만 가산점(`weight: 80`)으로 우선 배치하는 선호 조건",
        },
        {
          token: "operator: In",
          note: "여러 후보 라벨 값(`gpu`, `tpu`) 중 하나라도 일치하면 허용",
        },
      ],
      code: `apiVersion: v1
kind: Pod
metadata:
  name: gpu-worker
spec:
  tolerations:
    - key: "dedicated"
      operator: "Equal"
      value: "gpu"
      effect: "NoSchedule"
  affinity:
    nodeAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        nodeSelectorTerms:
          - matchExpressions:
              - key: hardware
                operator: In
                values: ["gpu", "tpu"]
      preferredDuringSchedulingIgnoredDuringExecution:
        - weight: 80
          preference:
            matchExpressions:
              - key: zone
                operator: In
                values: ["az-a"]
  containers:
    - name: trainer
      image: nginx:1.27`,
    },
    {
      id: "pod-antiaffinity-and-taint-cli",
      title: "노드 Taint/라벨 부여 및 Pod Anti-Affinity 고가용성 Deployment",
      description:
        "CLI로 노드에 라벨과 Taint를 넣고, 같은 `Deployment`의 `Pod`들이 서로 다른 노드에 흩어지도록 설정한 예제입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl taint nodes ... dedicated=gpu:NoSchedule",
          note: "노드에 Taint 추가(제거 시 끝 `-` 부착)",
        },
        {
          token: "podAntiAffinity:",
          note: "같은 앱 `Pod`를 동일 호스트에 중복 배치 금지",
        },
        {
          token: "topologyKey: kubernetes.io/hostname",
          note: "분산·인접 판정의 구역 경계를 개별 워커 노드 단위로 지정",
        },
      ],
      code: `# 1. 노드에 라벨 및 Taint 부여 (제거 시 맨 뒤에 '-' 추가)
kubectl label nodes worker-01 hardware=gpu
kubectl taint nodes worker-01 dedicated=gpu:NoSchedule
# Taint 제거 예시: kubectl taint nodes worker-01 dedicated=gpu:NoSchedule-

# 2. Control Plane 노드에 걸려 있는 기본 Taint 확인
kubectl describe nodes | grep -i -A 3 taints

# 3. 노드당 최대 1개씩만 분산 배치되는 podAntiAffinity Deployment 적용
cat <<'EOF' | kubectl apply -f -
apiVersion: apps/v1
kind: Deployment
metadata:
  name: ha-web
spec:
  replicas: 2
  selector:
    matchLabels:
      app: ha-web
  template:
    metadata:
      labels:
        app: ha-web
    spec:
      affinity:
        podAntiAffinity:
          requiredDuringSchedulingIgnoredDuringExecution:
            - labelSelector:
                matchLabels:
                  app: ha-web
              topologyKey: kubernetes.io/hostname
      containers:
        - name: nginx
          image: nginx:1.27
EOF`,
    },
  ],
  examTraps: [
    {
      trap: "`Pod`에 `tolerations`만 넣으면 해당 Taint 노드로 무조건 배치될 거라 가정",
      reason:
        "`Toleration`은 그 노드에 거부당하지 않을 뿐, Taint가 없는 다른 일반 노드에도 자유롭게 스케줄될 수 있습니다.",
      fix: "특정 노드 집합에만 전담 배치하려면 `tolerations`와 `nodeSelector`(또는 `nodeAffinity`)를 꼭 같이 쓰세요.",
    },
    {
      trap: "`operator: Exists`를 쓰면서 `value` 필드를 함께 적어 API 서버 검증 오류 발생",
      reason:
        "`operator: Exists`나 `DoesNotExist`는 키가 있는지 없는지만 검사하므로 `value`/`values`를 적으면 문법 오류가 납니다.",
      fix: "`Exists`를 쓸 때는 `value`를 지우고, 값까지 비교하려면 `operator: Equal`(Toleration) 또는 `In`(Affinity)을 쓰세요.",
    },
    {
      trap: "노드 2개짜리 클러스터에서 `required` `podAntiAffinity(hostname)`를 걸고 `replicas: 3`을 주어 3번째 `Pod`가 영원히 `Pending`",
      reason:
        "노드당 최대 1개만 허용하는 Hard Anti-Affinity 규칙이라 2노드 클러스터에는 2개까지만 들어갑니다.",
      fix: "노드 수보다 많이 늘어날 수 있는 서비스는 `required` 대신 `preferredDuringSchedulingIgnoredDuringExecution`을 쓰세요.",
    },
  ],
  watchChecklist: [
    "`nodeSelector`와 `nodeName`(스케줄러 우회)의 차이를 설명할 수 있다.",
    "`NoSchedule`, `PreferNoSchedule`, `NoExecute` 세 가지 Taint Effect와 `tolerationSeconds`를 구분할 수 있다.",
    "`Toleration`만으로는 전용 노드 배치가 보장되지 않으며 `nodeAffinity`/`nodeSelector`를 같이 써야 함을 안다.",
    "`podAffinity`/`podAntiAffinity`에서 `topologyKey`(`hostname` vs `zone`)의 역할을 이해하고 YAML을 작성할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Assigning Pods to Nodes (nodeSelector & Affinity)",
      url: "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/",
    },
    {
      label: "Taints and Tolerations",
      url: "https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/",
    },
    {
      label: "Assign Pods to Nodes using Node Affinity",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/assign-pods-nodes-using-node-affinity/",
    },
  ],
};
