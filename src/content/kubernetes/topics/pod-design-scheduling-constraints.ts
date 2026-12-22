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
    "원하는 노드에 Pod를 배치하는 메커니즘은 방향성이 정반대인 두 축으로 나뉩니다. **Taint & Toleration**은 노드가 조건 없는 Pod들을 '밀어내는(Repel)' 방어막이며, **NodeSelector & Node/Pod Affinity**는 Pod가 조건에 맞는 노드나 다른 Pod 쪽으로 '끌어당기는(Attract)' 자석입니다. 시험과 실무에서 가장 흔한 함정은 '노드에 Taint를 걸고 Pod에 Toleration만 주면 그 Pod가 반드시 그 노드로 갈 것'이라 착각하는 것입니다. Toleration은 거절당하지 않을 자격일 뿐이므로, 특정 노드 전담 배치를 원하면 반드시 `nodeSelector` 또는 `nodeAffinity`를 함께 걸어야 합니다.",
  deepDiveConcepts: [
    {
      id: "nodeselector-and-nodename",
      term: "`nodeSelector` vs `nodeName` (단순 노드 배치 및 스케줄러 우회)",
      englishTerm: "nodeSelector & Static nodeName Assignment",
      oneLineDef:
        "`spec.nodeSelector`는 노드 라벨과 일치하는 후보 중 스케줄러가 선택하도록 제약하는 가장 단순한 방식이고, `spec.nodeName`은 스케줄러를 완전히 우회해 지정 노드의 kubelet에 직접 할당합니다.",
      whyItExists:
        "GPU 노드나 SSD 노드처럼 명확한 하드웨어 라벨만 맞추면 되는 간단한 요구사항에 복잡한 Affinity XML/YAML 트리를 쓸 필요가 없도록 `nodeSelector`가 존재합니다.",
      howItWorks: [
        "노드 라벨 부여: 먼저 `kubectl label nodes worker-01 disktype=ssd`로 노드에 라벨을 붙입니다.",
        "`spec.nodeSelector` 동작: Pod 스펙에 `nodeSelector: { disktype: ssd }`를 넣으면 `kube-scheduler`의 Filtering 단계에서 해당 라벨이 없는 모든 노드를 제외합니다. 일치하는 노드가 없으면 Pod는 `Pending`에 머뭅니다.",
        "`spec.nodeName` 직접 고정: `nodeName: worker-01`을 지정하면 `kube-scheduler`가 개입하지 않고 즉시 해당 노드로 바인딩됩니다(따라서 Taint나 자원 부족 체크까지 무시될 수 있으므로 일반 워크로드에서는 지양합니다).",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.nodeSelector",
          role: "노드 라벨과의 단순 정확한 키-값 일치 필터링 (Hard 제약)",
          example: "nodeSelector:\n  disktype: ssd",
        },
        {
          name: "spec.nodeName",
          role: "스케줄러를 거치지 않고 특정 노드 이름에 직접 고정",
          example: "nodeName: worker-01",
        },
        {
          name: "kubectl label nodes",
          role: "Node 객체에 스케줄링 기준 라벨 추가·조회",
          example: "kubectl label nodes worker-01 gpu=true",
        },
      ],
      mentalModel:
        "`nodeSelector`는 'SSD 방 있는 호텔로 배정해 달라고 예약 데스크(스케줄러)에 요청하는 것'이고, `nodeName`은 '예약 데스크를 무시하고 그냥 301호 열쇠를 직접 들고 들어가는 것'입니다.",
    },
    {
      id: "taints-and-tolerations-repulsion",
      term: "Taints & Tolerations: 노드의 거부권과 3가지 Effect",
      englishTerm: "Taints (Node Repulsion) & Tolerations (Pod Exemption)",
      oneLineDef:
        "노드에 Taint를 설정하면 대응하는 `Toleration`이 없는 Pod는 해당 노드에 스케줄되지 못하며(`NoSchedule`/`PreferNoSchedule`) 또는 기존 실행 중인 Pod까지 축출됩니다(`NoExecute`).",
      whyItExists:
        "Control Plane 노드 보호(`node-role.kubernetes.io/control-plane:NoSchedule`), GPU/유료 전용 노드 격리, 장애가 예상되는 노드에서 실행 중인 Pod를 안전하게 비워내기 위해 노드 주도의 배척 메커니즘이 필요합니다.",
      howItWorks: [
        "Taint 3대 Effect: ① `NoSchedule`(신규 Pod 스케줄링 불가, 기존 실행 Pod 유지), ② `PreferNoSchedule`(가능하면 피하되 다른 빈 노드가 없으면 배치 허용하는 Soft 규칙), ③ `NoExecute`(신규 배치 불가 + 이미 돌고 있던 Pod도 Toleration이 없으면 즉시 Evict 축출).",
        "Toleration 연산자 (`Equal` vs `Exists`): `operator: Equal`(기본값)은 `key`, `value`, `effect`가 모두 일치해야 하며, `operator: Exists`는 `value`를 생략하고 해당 `key`(또는 `key`까지 비워 모든 Taint)의 존재 자체를 허용합니다.",
        "`tolerationSeconds` (NoExecute 전용): `effect: NoExecute`인 Taint에 `tolerationSeconds: 300`을 걸면, 노드에 Taint가 추가되더라도 즉시 쫓겨나지 않고 300초 유예 후 Evict됩니다(노드 장애 시 `not-ready` / `unreachable` 기본 300초 유예가 이 원리입니다).",
        "핵심 주의 — 허용 ≠ 전담: Pod에 `Toleration`을 달아도 일반 노드들에도 여전히 스케줄될 수 있습니다. 특정 노드로 '끌어당기려면' 반드시 `nodeSelector`나 `nodeAffinity`를 병행해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl taint nodes <node> k=v:Effect",
          role: "노드에 Taint 추가 (삭제 시 끝에 `-` 붙임: `k=v:Effect-`)",
          example: "kubectl taint nodes worker-01 dedicated=gpu:NoSchedule",
        },
        {
          name: "spec.tolerations[*].operator",
          role: "`Equal`(key+value+effect 일치) 또는 `Exists`(value 불필요)",
          example: 'operator: "Equal", value: "gpu", effect: "NoSchedule"',
        },
        {
          name: "tolerations[*].tolerationSeconds",
          role: "`NoExecute` Taint 발생 시 Pod가 Evict되기 전까지 버티는 유예 시간(초)",
          example: "tolerationSeconds: 60",
        },
      ],
      comparison: {
        title: "Taint Effect 3종 비교",
        headers: ["Effect", "신규 Pod 스케줄링", "기존 실행 중인 Pod"],
        rows: [
          [
            "`NoSchedule`",
            "Toleration 없으면 배치 금지 (Hard)",
            "계속 실행 유지 (축출 안 함)",
          ],
          [
            "`PreferNoSchedule`",
            "가능하면 회피, 대안 없으면 허용 (Soft)",
            "계속 실행 유지",
          ],
          [
            "`NoExecute`",
            "Toleration 없으면 배치 금지 (Hard)",
            "Toleration 없으면 즉시 축출 (있어도 `tolerationSeconds` 후 축출 가능)",
          ],
        ],
      },
      mentalModel:
        "Taint는 노드 문 앞에 붙은 '방독면(`Toleration`) 없으면 출입 금지' 경고판입니다. 방독면을 썼다고 해서 꼭 유독가스실로만 들어가야 하는 것은 아니며(다른 일반 방에도 들어갈 수 있음), 거기에 꼭 들어가려면 지도(`nodeAffinity`/`nodeSelector`)를 같이 쥐어줘야 합니다.",
    },
    {
      id: "node-affinity-required-vs-preferred",
      term: "Node Affinity: `requiredDuringScheduling` vs `preferredDuringScheduling`",
      englishTerm: "Node Affinity (Hard Constraints & Weighted Soft Preferences)",
      oneLineDef:
        "Node Affinity는 `nodeSelector`의 확장판으로, `In`/`NotIn`/`Exists`/`Gt`/`Lt` 같은 표현식 연산자를 지원하며 필수 조건(`required...`)과 가중치 선호 조건(`preferred...`)을 조합할 수 있습니다.",
      whyItExists:
        "`nodeSelector`는 정확한 일치(`=`)와 필수 조건만 표현 가능해 'region이 us-east 또는 us-west 중 하나', '가능하면 spot 노드보다 on-demand 노드 선호' 같은 유연한 클라우드 배치 정책을 표현할 수 없습니다.",
      howItWorks: [
        "`requiredDuringSchedulingIgnoredDuringExecution` (Hard): 조건이 만족되지 않으면 스케줄되지 않고 `Pending`에 남습니다. `nodeSelectorTerms` 배열 항목끼리는 **OR**, 각 항목 내부의 `matchExpressions`끼리는 **AND**로 평가됩니다.",
        "`preferredDuringSchedulingIgnoredDuringExecution` (Soft): `weight`(1~100)를 부여해 조건에 맞는 노드에 가산점을 줍니다. 일치하는 노드가 없어도 다른 노드에 정상 스케줄됩니다.",
        "`IgnoredDuringExecution`의 의미: Pod가 이미 노드에 배치된 뒤 노드 라벨이 바뀌어 조건을 어기게 되더라도 기존 Pod를 죽이지는 않고 **스케줄링 시점에만** 검사한다는 뜻입니다.",
        "연산자 주의: `In`, `NotIn`, `Exists`, `DoesNotExist`, `Gt`, `Lt` 총 6개 연산자가 있으며, `Exists`/`DoesNotExist`는 `values` 필드를 쓰면 안 됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "requiredDuringSchedulingIgnoredDuringExecution",
          role: "반드시 충족해야 스케줄되는 Hard Node Affinity",
          example: "nodeSelectorTerms: [{ matchExpressions: [...] }]",
        },
        {
          name: "preferredDuringSchedulingIgnoredDuringExecution",
          role: "우선 순위 점수를 주는 Soft Node Affinity (`weight`: 1~100)",
          example: "weight: 80, preference: { matchExpressions: [...] }",
        },
      ],
      mentalModel:
        "`required`는 '역세권 아니면 집 계약 절대 안 함'이고, `preferred`는 '역세권이면 80점, 공원 앞이면 20점 가산점을 주되 둘 다 없으면 그냥 빈집이라도 계약함'입니다.",
    },
    {
      id: "pod-affinity-and-anti-affinity",
      term: "Pod Affinity & Pod Anti-Affinity와 `topologyKey`",
      englishTerm: "Inter-Pod Affinity / Anti-Affinity & Topology Domains",
      oneLineDef:
        "노드 라벨이 아니라 **이미 실행 중인 다른 Pod의 라벨**을 기준으로, 같은 토폴로지 도메인(`topologyKey`, 예: 같은 노드 또는 같은 가용영역)에 모아 배치(`podAffinity`)하거나 분산 배치(`podAntiAffinity`)합니다.",
      whyItExists:
        "캐시와 웹 서버 Pod를 같은 노드/존에 붙여 네트워크 지연을 줄이거나(`podAffinity`), 반대로 동일 Deployment의 레플리카 3개가 한 노드에 몰려 노드 장애 시 서비스가 통째로 죽는 것을 막기 위해(`podAntiAffinity`) 필수입니다.",
      howItWorks: [
        "`topologyKey`의 역할: '어디까지를 같은 그룹(도메인)으로 볼 것인가'를 결정하는 노드 라벨 키입니다. 예: `kubernetes.io/hostname`이면 '같은 물리/가상 노드 단위', `topology.kubernetes.io/zone`이면 '같은 가용영역(AZ) 단위'입니다.",
        "`podAffinity` (모아 배치): 지정한 `labelSelector`를 가진 Pod가 현재 돌고 있는 `topologyKey` 도메인에 새 Pod를 함께 배치합니다.",
        "`podAntiAffinity` (분산 배치): 지정한 `labelSelector`를 가진 Pod가 이미 돌고 있는 `topologyKey` 도메인을 피해서 새 Pod를 배치합니다(HA 고가용성 표준 패턴).",
        "성능 주의: `podAffinity`/`podAntiAffinity`는 모든 노드의 Pod 라벨을 교차 계산하므로 수백 개 노드 이상의 대규모 클러스터에서는 스케줄링 지연이 커질 수 있으며, `required` anti-affinity를 노드 수보다 큰 replicas에 걸면 초과분은 `Pending`이 됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.affinity.podAntiAffinity",
          role: "특정 라벨 Pod와 다른 노드/존에 분산 배치하도록 제약",
          example: 'topologyKey: "kubernetes.io/hostname"',
        },
        {
          name: "topologyKey",
          role: "동일 배치·분산 판정의 경계가 되는 Node 라벨 키",
          example: "kubernetes.io/hostname | topology.kubernetes.io/zone",
        },
        {
          name: "namespaces",
          role: "다른 네임스페이스의 Pod까지 고려할지 지정(생략 시 현재 Pod의 네임스페이스만 검사)",
          example: 'namespaces: ["cache"]',
        },
      ],
      comparison: {
        title: "스케줄링 제약 4대 메커니즘 요약",
        headers: ["메커니즘", "방향 / 기준", "주요 용도"],
        rows: [
          [
            "`nodeSelector`",
            "Pod → Node 라벨 (단순 Hard)",
            "특정 라벨(`disk=ssd`) 노드에 빠른 고정",
          ],
          [
            "`Taint / Toleration`",
            "Node → Pod 배척 (방어막)",
            "전용 노드 보호, 컨트롤 플레인 격리, 장애 축출",
          ],
          [
            "`nodeAffinity`",
            "Pod → Node 라벨 (Hard/Soft + 연산자)",
            "`In`/`NotIn`/`weight` 기반 정교한 노드 선택",
          ],
          [
            "`podAffinity / AntiAffinity`",
            "Pod ↔ 실행 중 Pod + `topologyKey`",
            "공동 배치(저지연) 또는 노드/AZ 분산(고가용성)",
          ],
        ],
      },
      mentalModel:
        "`podAntiAffinity(topologyKey: kubernetes.io/hostname)`는 '핵심 임원진(웹 서버 레플리카)은 절대 같은 비행기(노드)에 태우지 않고 서로 다른 비행기에 분산 탑승시킨다'는 고가용성 원칙과 같습니다.",
    },
  ],
  architectureDiagram: `  [Pod 생성 (spec.nodeName 없음)]
          |
          v
  [kube-scheduler: Filtering 단계]
   1. Taint 체크: 노드의 Taint에 대한 Pod의 Toleration 있는가? (없으면 제외)
   2. nodeSelector / required nodeAffinity 체크: 노드 라벨 조건 만족?
   3. required podAffinity / podAntiAffinity 체크: topologyKey 기준 충족?
   4. 리소스 requests 충족 여부 확인
          |
          v (통과한 후보 노드 목록)
  [kube-scheduler: Scoring 단계]
   - preferred nodeAffinity / podAffinity (weight 1~100 가산점)
   - PreferNoSchedule Taint 회피 감점
   - 리소스 균형 점수 합산
          |
          v
  [최고점 노드 선택 -> Binding 기록 -> kubelet 실행]`,
  coreConcepts: [
    {
      title: "1. 전용 노드(Dedicated Node) 완벽 격리 패턴",
      summary:
        "'특정 팀(또는 GPU) Pod만 그 노드를 쓰고, 일반 Pod는 못 들어가게 하며, 그 팀 Pod도 다른 일반 노드에는 안 가게' 하려면 두 가지를 동시에 걸어야 합니다.",
      bullets: [
        "1단계(일반 Pod 차단): 노드에 Taint 부여 (`kubectl taint nodes gpu-01 team=ai:NoSchedule`) → 해당 Toleration 없는 일반 Pod 진입 차단.",
        "2단계(AI Pod가 다른 노드로 새는 것 차단): AI Pod에 `tolerations`뿐 아니라 `nodeSelector` 또는 `nodeAffinity`(`team=ai`)를 함께 설정 → 반드시 `gpu-01` 계열 노드로만 스케줄링.",
      ],
    },
    {
      title: "2. Node Affinity `nodeSelectorTerms` AND vs OR 규칙",
      summary:
        "YAML 배열 대시(`-`) 위치에 따라 OR/AND가 완전히 달라집니다.",
      bullets: [
        "`nodeSelectorTerms:` 아래 여러 `- matchExpressions:` 항목을 나열하면 항목끼리는 **OR** (하나라도 만족하면 통과).",
        "한 `matchExpressions:` 블록 안에 여러 `- key: ...` 조건을 나열하면 **AND** (모두 만족해야 통과).",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "taint-toleration-and-affinity",
      title: "Taint + Toleration + Node Affinity 조합 전용 노드 배치",
      description:
        "노드에 라벨과 Taint를 함께 건 뒤, `tolerations`와 `nodeAffinity`를 모두 갖춘 Pod가 해당 노드로 정확히 스케줄링되도록 구성한 예시입니다.",
      language: "yaml",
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
        "CLI로 노드에 Taint를 설정·제거하는 명령과, 동일 Deployment의 Pod들이 서로 다른 노드에 분산되도록 강제하는 `podAntiAffinity` 예시입니다.",
      language: "bash",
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
      trap: "Pod에 `tolerations`만 넣으면 해당 Taint 노드로 무조건 배치될 거라 가정",
      reason:
        "`Toleration`은 노드가 Pod를 거부하지 않게 해 줄 뿐, 다른 Taint 없는 일반 노드에도 스케줄되는 것을 막지 못합니다.",
      fix: "특정 노드 집합에만 전담 배치하려면 반드시 `tolerations` + `nodeSelector`(또는 `nodeAffinity`)를 함께 설정하세요.",
    },
    {
      trap: "`operator: Exists`를 쓰면서 `value` 필드를 함께 적어 API 서버 검증 에러 발생",
      reason:
        "Toleration이나 Affinity에서 `operator: Exists` / `DoesNotExist`는 키의 존재 유무만 판정하므로 `value`/`values`를 명시하면 문법 오류가 납니다.",
      fix: "`Exists`를 사용할 때는 `value`를 제거하고, 값까지 비교해야 하면 `operator: Equal`(Toleration) 또는 `In`(Affinity)을 사용하세요.",
    },
    {
      trap: "노드 수가 2개인 클러스터에서 `required` `podAntiAffinity(hostname)`를 걸고 `replicas: 3`을 요청해 3번째 Pod가 영원히 `Pending`",
      reason:
        "노드당 최대 1개만 허용하는 Hard Anti-Affinity 규칙상 2노드 클러스터에는 2개까지만 배치 가능하므로 3번째 Pod는 `Unschedulable`이 됩니다.",
      fix: "클러스터 노드 수 이상으로 확장될 수 있는 서비스는 `required` 대신 `preferredDuringSchedulingIgnoredDuringExecution`과 `weight: 100`을 사용하세요.",
    },
  ],
  watchChecklist: [
    "`nodeSelector` vs `nodeName`(스케줄러 우회)의 차이를 설명할 수 있다.",
    "`NoSchedule`, `PreferNoSchedule`, `NoExecute` 세 가지 Taint Effect와 `tolerationSeconds` 동작을 구분할 수 있다.",
    "`Toleration`만으로는 전용 노드 배치가 보장되지 않으며 `nodeAffinity`/`nodeSelector`와 병행해야 함을 안다.",
    "`podAffinity`/`podAntiAffinity`에서 `topologyKey`(`kubernetes.io/hostname` vs `zone`)의 역할을 이해하고 YAML을 작성할 수 있다.",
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
