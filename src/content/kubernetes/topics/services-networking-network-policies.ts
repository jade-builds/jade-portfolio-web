import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "services-networking-network-policies",
  sectionId: "services-networking",
  title: "NetworkPolicy Ingress/Egress 격리와 AND/OR 셀렉터 규칙",
  subtitle:
    "전체 허용에서 화이트리스트 차단으로 바뀌는 시점, YAML 대시(-) 개수에 따른 AND/OR 차이, 그리고 Egress DNS 53번 허용 패턴",
  updatedAt: "2026-12-22",
  estimatedMinutes: 13,
  preWatchSummary:
    "기본 상태의 Kubernetes 클러스터는 열려 있습니다. 모든 `Pod`가 다른 네임스페이스의 모든 `Pod`와 자유롭게 통신합니다. `NetworkPolicy`는 특정 `Pod` 그룹을 지키는 네트워크 방화벽 규칙입니다. CKAD 시험에서 가장 많이 틀리는 두 가지 함정이 있습니다. 첫째, `from`이나 `to` 아래 **`-` 대시 기호의 개수에 따라 `AND` 조건과 `OR` 조건이 완전히 달라집니다.** 둘째, `policyTypes`에 `Egress`를 넣는 순간 **`CoreDNS`(UDP/TCP 53번)로 나가는 DNS 질의까지 막힙니다.** 그래서 `Egress` 정책에는 거의 항상 53번 포트 허용 규칙을 함께 적어야 합니다.",
  summaryPoints: [
    {
      label: "핵심 원리",
      text: "`NetworkPolicy`가 걸린 방향은 즉시 화이트리스트 차단(Default Deny)으로 바뀝니다. 여러 정책은 거부 없이 합산됩니다.",
    },
    {
      label: "작성 규칙",
      text: "`from`·`to`에서 대시(`-`) 1개 블록은 `AND`, 대시 2개 분리는 `OR`입니다. `Egress` 격리 시 DNS(`UDP/TCP 53`) 허용이 필수입니다.",
    },
    {
      label: "실전 포인트",
      text: "네임스페이스 라벨은 `kubernetes.io/metadata.name`을 쓰고, `ports`에는 `Service`가 아닌 `containerPort`를 적습니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "non-isolated-vs-isolated-default-deny",
      term: "비격리 → 격리 전환과 기본 전면 차단(Default Deny)",
      englishTerm: "Whitelist Model · Additive Policy Union",
      oneLineDef:
        "`Pod`에 걸린 `NetworkPolicy`가 없으면 모든 통신이 열려 있습니다. 반대로 특정 방향(`Ingress` 또는 `Egress`) 정책이 하나라도 걸리면 즉시 **허용 목록만 통과(Default Deny)** 모드로 바뀝니다.",
      whyItExists:
        "기본 상태에서는 모든 `Pod`가 자유롭게 통신하므로 한 컨테이너가 뚫리면 다른 네임스페이스 DB까지 그대로 노출됩니다.",
      howItWorks: [
        "1단계 — 비격리 상태 (기본값): `NetworkPolicy`가 없는 `Pod`는 모든 `Ingress`·`Egress`가 열린 상태로 동작합니다.",
        "2단계 — 격리 전환 (CNI): `podSelector`와 `policyTypes`가 걸리면 해당 방향만 즉시 허용 목록 외 전면 차단이 켜집니다.",
        "3단계 — 합산 평가 (Policy Union): 한 `Pod`에 여러 정책이 겹치면 거부 규칙 없이 허용 목록을 모두 합산해 통과시킵니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.podSelector",
          role: "같은 네임스페이스 안에서 이 정책으로 보호할 `Pod`를 고릅니다(`{}`는 전체).",
          example: "podSelector: { matchLabels: { role: db } }",
        },
        {
          name: "spec.policyTypes",
          role: "잠금(격리)을 켤 방향을 지정합니다(`Ingress`, `Egress`).",
          example: "policyTypes: [\"Ingress\", \"Egress\"]",
        },
      ],
      mentalModel:
        "`NetworkPolicy`가 없는 `Pod`는 '문이 활짝 열린 사무실'입니다. `policyTypes: [Ingress]`를 거는 순간 '잠금장치'가 설치되어, 출입 명단(`ingress`)에 적힌 손님만 들어올 수 있습니다.",
    },
    {
      id: "yaml-dash-and-vs-or-logic",
      term: "YAML 대시(`-`) 개수에 따른 `AND` vs `OR` 셀렉터 평가",
      englishTerm: "NetworkPolicyPeer Selector Combination Semantics",
      oneLineDef:
        "`from`이나 `to`의 **같은 대시(`-`) 1개 안에** `namespaceSelector`와 `podSelector`를 적으면 **둘 다 만족(`AND`)**입니다. 반대로 **대시(`-`)를 2개로 나누면 둘 중 하나만 만족(`OR`)**입니다.",
      whyItExists:
        "`from`이나 `to`의 대시(`-`)를 한 줄 잘못 쓰면 '특정 네임스페이스의 특정 `Pod`'만 열릴 방화벽이 네임스페이스 전체로 열립니다.",
      howItWorks: [
        "1단계 — 배열 파싱 (CNI): `ingress[*].from`이나 `egress[*].to` 배열의 각 `-` 항목을 독립 허용 규칙으로 읽습니다.",
        "2단계 — AND 결합 (단일 대시 `-`): 같은 `-` 블록 안에 `namespaceSelector`와 `podSelector`를 묶으면 둘 다 맞는 `AND`로 평가합니다.",
        "3단계 — OR 결합 (분리 대시 `-`): 각 셀렉터 앞에 `-`를 따로 붙이면 둘 중 하나만 맞아도 통과하는 `OR`로 평가합니다.",
      ],
      comparison: {
        title: "`from` / `to` YAML 대시(`-`) 배치별 허용 대상",
        headers: ["YAML 작성 형태", "논리 조건", "실제로 허용되는 대상"],
        rows: [
          [
            "`- namespaceSelector: X` + `podSelector: Y` (대시 1개)",
            "**AND** (둘 다 충족)",
            "네임스페이스 `X` 안에 있는 `Y` 라벨 `Pod`만 허용",
          ],
          [
            "`- namespaceSelector: X` / `- podSelector: Y` (대시 2개)",
            "**OR** (둘 중 하나 충족)",
            "네임스페이스 `X`의 모든 `Pod` + 현재 네임스페이스의 `Y` `Pod` 허용",
          ],
          [
            "`- namespaceSelector: {}` + `podSelector: Y` (대시 1개)",
            "**AND** (모든 네임스페이스의 `Y`)",
            "클러스터 **모든 네임스페이스**의 `Y` 라벨 `Pod` 허용",
          ],
        ],
      },
      mentalModel:
        "`from` 아래의 대시(`-`)는 '출입 명단의 줄 번호'입니다. 같은 줄(대시 1개)에 두 조건을 함께 적으면 '두 조건을 모두 갖춘 사람만 통과(`AND`)'입니다. 줄을 바꿔(대시 2개) 적으면 '1번 줄도 통과, 2번 줄도 통과(`OR`)'입니다.",
    },
    {
      id: "egress-dns-udp-tcp-53-pattern",
      term: "`Egress` 격리 시 `CoreDNS`(`UDP/TCP 53`) 허용 필수 패턴",
      englishTerm: "Egress Whitelist & DNS Resolution Continuity",
      oneLineDef:
        "`policyTypes`에 `Egress`를 넣으면 `Pod`에서 나가는 DNS 질의도 차단됩니다. 서비스 이름(`db-svc`)으로 접속하려면 `Egress` 규칙에 `UDP`와 `TCP` 53번 포트를 반드시 열어야 합니다.",
      whyItExists:
        "`Egress`를 잠그고 DB 포트만 열면 `CoreDNS`로 나가는 53번 질의까지 막혀 서비스 이름 해석 자체가 타임아웃으로 실패합니다.",
      howItWorks: [
        "1단계 — DNS 차단 발생 (Egress 격리): `policyTypes`에 `Egress`가 포함되면 `Pod`에서 나가는 DNS 질의까지 기본 차단됩니다.",
        "2단계 — 이름 해석 통과 (CoreDNS): `UDP/TCP 53` 허용 규칙을 두어야 앱이 서비스 이름을 IP로 변환해 통신합니다.",
        "3단계 — 응답 자동 허용 (Conntrack): 허용된 연결의 응답 패킷은 커널 상태 추적 덕분에 반대 방향 규칙 없이도 자동 통과합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "egress[*].ports (UDP/TCP 53)",
          role: "`Egress` 격리 중에도 서비스 이름 조회가 되도록 여는 필수 DNS 포트입니다.",
          example: "{ protocol: UDP, port: 53 }, { protocol: TCP, port: 53 }",
        },
        {
          name: "k8s-app: kube-dns",
          role: "`kube-system` 네임스페이스의 `CoreDNS` `Pod`에 기본적으로 붙어 있는 라벨입니다.",
          example: "podSelector: { matchLabels: { k8s-app: kube-dns } }",
        },
      ],
      mentalModel:
        "`Egress`를 잠그고 DB 포트만 여는 것은 '전화기 수화기(DNS 53) 선은 끊어 놓고 거래처 이름으로 전화를 걸라는 것'과 같습니다. 먼저 전화번호 안내(`CoreDNS:53`)로 가는 선부터 열어야 합니다.",
    },
    {
      id: "cni-enforcement-and-named-ports",
      term: "CNI 강제 주체 · `ipBlock`(`except`) · `endPort` 포트 범위",
      englishTerm: "CNI Enforcement · CIDR Exceptions & Port Ranges",
      oneLineDef:
        "`NetworkPolicy`는 API 서버에 규칙만 저장되며 실제 차단은 CNI 플러그인(Calico, Cilium 등)이 처리합니다. 외부 IP 대역 제어에는 `ipBlock`과 `except`를 씁니다.",
      whyItExists:
        "외부 IP 대역은 라벨 셀렉터로 막을 수 없고, 미지원 CNI에서는 정책이 적용된 것처럼 보여도 실제 차단이 동작하지 않습니다.",
      howItWorks: [
        "1단계 — 정책 저장 (kube-apiserver): `NetworkPolicy`가 저장되면 CNI 플러그인(Calico·Cilium 등)이 변경을 감지합니다.",
        "2단계 — 커널 강제 (CNI): CNI가 `ipBlock`(`except` 제외)과 `port`~`endPort` 범위를 노드 커널 방화벽 규칙으로 적용합니다.",
        "3단계 — 미지원 주의 (CNI 유무): Flannel 단독 같은 미지원 CNI에서는 객체만 저장될 뿐 실제 패킷 차단이 일어나지 않습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "ipBlock.cidr / except",
          role: "클러스터 외부 IP 대역을 허용하고 그중 제외할 대역을 지정합니다.",
          example: "cidr: 0.0.0.0/0, except: [10.0.0.0/8]",
        },
        {
          name: "ports[*].port / endPort",
          role: "허용할 단일 포트, 포트 이름, 또는 `port`부터 `endPort`까지의 범위입니다.",
          example: "protocol: TCP, port: 8080",
        },
      ],
      mentalModel:
        "`NetworkPolicy` YAML은 '출입 보안 지침서'입니다. 실제로 문 앞에서 신분증을 검사하는 경비원은 `CNI 플러그인`입니다. 경비원이 없는 건물(미지원 CNI)에서는 지침서만 붙여도 문이 열려 있습니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  subgraph Sources["외부 / 타 네임스페이스"]
    direction LR
    Rogue["rogue-client<br/>ns: default"]:::warn
    FE["frontend Pod<br/>ns: web, app=frontend"]
  end
  subgraph Protected["ns: prod (NetworkPolicy 보호)"]
    direction LR
    API["api Pod (app=api)<br/>Ingress + Egress 격리"]:::accent
    DB["db Pod (app=db)<br/>TCP 5432"]
  end
  DNS["CoreDNS<br/>kube-system<br/>k8s-app=kube-dns"]
  Rogue -.->|"차단됨"| API
  FE -->|"TCP 8080 허용 (AND)"| API
  API -->|"TCP 5432 허용"| DB
  API -->|"UDP/TCP 53 허용"| DNS

  class API accent
  class Rogue warn`,
  diagramCaption:
    "Ingress와 Egress가 모두 격리된 api Pod는 AND 조건에 맞는 frontend 트래픽만 받고, db와 CoreDNS 53번 포트로만 나갑니다.",
  triageTable: [
    {
      symptom: "`Egress` 적용 후 서비스 접속 타임아웃",
      stage: "DNS 이름 해석 단계",
      command: "kubectl describe netpol -n <ns>",
      cause: "`Egress` 규칙에 `CoreDNS`(`UDP/TCP 53`) 허용이 빠져 이름 조회부터 차단됨",
    },
    {
      symptom: "다른 네임스페이스 전체 통신이 열림",
      stage: "Selector 논리 평가",
      command: "kubectl get netpol <name> -o yaml",
      cause: "`namespaceSelector`와 `podSelector` 앞에 `-`를 2개 써서 `AND`가 아닌 `OR`로 동작",
    },
    {
      symptom: "허용 규칙 추가 후에도 연결 타임아웃",
      stage: "Pod 포트 필터링",
      command: "kubectl get pod,netpol -n <ns> --show-labels",
      cause: "`ports`에 `Service` 포트를 적었거나(`containerPort` 필요) `namespaceSelector` 라벨 불일치",
    },
    {
      symptom: "`NetworkPolicy` 적용 후에도 차단 안 됨",
      stage: "CNI 데이터 플레인",
      command: "kubectl get pods -n kube-system",
      cause: "클러스터 CNI(예: Flannel 단독)가 `NetworkPolicy` 강제를 지원하지 않음",
    },
  ],
  coreConcepts: [
    {
      title: "1. 정책 설계 3초 체크포인트",
      summary:
        "YAML을 작성하기 전에 보호 대상, 잠금 방향, 기본 차단 패턴부터 빠르게 확정합니다.",
      bullets: [
        "해당 네임스페이스 전체를 막는 기본 차단(Default Deny)은 `podSelector: {}`에 `policyTypes`만 넣고 허용 목록을 비우세요.",
        "`ipBlock`은 `podSelector`·`namespaceSelector`와 같은 `-` 블록에 섞지 말고 별도 `-` 항목으로 분리하세요.",
        "`Egress` 격리를 켤 때는 `UDP 53`과 `TCP 53` 포트를 함께 열어야 이름 조회가 끊기지 않습니다.",
      ],
    },
    {
      title: "2. 네임스페이스 이름 라벨 `kubernetes.io/metadata.name` 활용",
      summary:
        "다른 네임스페이스를 고를 때 직접 라벨을 붙이지 않아도 기본 이름 라벨을 바로 쓸 수 있습니다.",
      bullets: [
        "Kubernetes 1.21+에서는 모든 네임스페이스에 `kubernetes.io/metadata.name: <ns-name>` 라벨이 자동 부착됩니다.",
        "문제에서 커스텀 라벨을 지정하면 `kubectl get ns --show-labels`로 실제 라벨 키·값을 확인하세요.",
      ],
    },
    {
      title: "3. 방향성 혼동 금지 (`Ingress` vs `Egress`)",
      summary:
        "항상 **`spec.podSelector`로 잡은 보호 대상 `Pod` 기준**에서 들어오면 `Ingress`, 나가면 `Egress`입니다.",
      bullets: [
        "'DB `Pod`가 Web `Pod`의 3306 접속을 받게 하라' → 보호 대상이 DB라면 `Ingress`(`from: web`)입니다.",
        "'Web `Pod`가 DB `Pod`의 3306으로만 나가게 하라' → 보호 대상이 Web이라면 `Egress`(`to: db` + DNS 53)입니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "netpol-default-deny-all",
      title: "네임스페이스 전체 Ingress + Egress 기본 차단 (Default Deny)",
      description:
        "`prod` 네임스페이스의 모든 `Pod`에 대해 들어오고 나가는 통신을 전부 막는 기본 잠금 정책입니다.",
      language: "yaml",
      highlights: [
        {
          token: "podSelector: {}",
          note: "해당 네임스페이스 안의 모든 `Pod`를 보호 대상으로 지정",
        },
        {
          token: "- Ingress",
          note: "허용 규칙 없이 들어오는 트래픽 전면 차단 활성화",
        },
        {
          token: "- Egress",
          note: "허용 규칙 없이 나가는 트래픽(DNS 포함) 전면 차단 활성화",
        },
      ],
      code: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-all
  namespace: prod
spec:
  podSelector: {}
  policyTypes:
    - Ingress
    - Egress`,
    },
    {
      id: "netpol-and-or-dns-yaml",
      title: "AND 셀렉터 + Egress DNS(53) 허용을 포함한 실전 NetworkPolicy",
      description:
        "`prod` 네임스페이스의 `app=api` `Pod`에 `web` 네임스페이스의 `app=frontend`만 허용(`AND`)하고, 나가는 통신은 `app=db`(5432)와 `CoreDNS`(53)만 허용합니다.",
      language: "yaml",
      highlights: [
        {
          token: "kubernetes.io/metadata.name: web",
          note: "별도 라벨 없이 네임스페이스 기본 이름 라벨로 대상 선택",
        },
        {
          token: "podSelector:\n            matchLabels:",
          note: "같은 `-` 블록에 묶어 `web` NS의 `frontend`만 `AND` 허용",
        },
        {
          token: "port: 53",
          note: "`Egress` 격리 시 `CoreDNS` 이름 해석을 유지하는 필수 `UDP/TCP` 포트",
        },
      ],
      code: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-strict-policy
  namespace: prod
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes:
    - Ingress
    - Egress
  ingress:
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: web
          podSelector:
            matchLabels:
              app: frontend
      ports:
        - protocol: TCP
          port: 8080
  egress:
    - to:
        - podSelector:
            matchLabels:
              app: db
      ports:
        - protocol: TCP
          port: 5432
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: kube-system
          podSelector:
            matchLabels:
              k8s-app: kube-dns
      ports:
        - protocol: UDP
          port: 53
        - protocol: TCP
          port: 53`,
    },
    {
      id: "netpol-verify-connectivity-bash",
      title: "NetworkPolicy 적용 후 허용/차단 양방향 통신 검증",
      description:
        "허용된 `Pod`와 차단돼야 할 `Pod`에서 각각 `nc -zv` 타임아웃 테스트를 실행해 정책 동작을 확인합니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl get ns --show-labels",
          note: "`namespaceSelector`에 쓸 실제 네임스페이스 라벨 확인",
        },
        {
          token: "nc -zv -w 3",
          note: "3초 타임아웃으로 허용·차단 여부를 빠르게 판별",
        },
        {
          token: "--rm -it --restart=Never",
          note: "차단 대상 네임스페이스에서 일회성 검증 `Pod` 실행",
        },
      ],
      code: `# 1. 정책이 적용된 대상 Pod 라벨 및 네임스페이스 라벨 확인
kubectl get pods -n prod --show-labels
kubectl get ns --show-labels

# 2. 허용 대상(web 네임스페이스의 app=frontend Pod)에서 연결 성공 확인
kubectl exec -n web deploy/frontend -- nc -zv -w 3 api-svc.prod.svc.cluster.local 8080

# 3. 차단 대상(default 네임스페이스 임시 Pod)에서 타임아웃 차단 확인
kubectl run rogue --image=busybox:1.36 --rm -it --restart=Never \\
  -- nc -zv -w 3 api-svc.prod.svc.cluster.local 8080`,
    },
  ],
  examTraps: [
    {
      trap: "`from` 아래 `namespaceSelector`와 `podSelector` 앞에 모두 `-`를 붙여 `AND`가 아닌 `OR`로 잘못 열림",
      reason:
        "`-`가 2개면 '해당 네임스페이스 전체 `Pod`' 또는 '현재 네임스페이스의 해당 `Pod`'가 다 허용되는 보안 구멍이 생깁니다.",
      fix: "특정 네임스페이스의 특정 `Pod`만 고를(`AND`) 때는 `namespaceSelector` 앞에만 `-`를 적고, `podSelector` 앞 `-`는 빼세요.",
    },
    {
      trap: "`Egress` 정책에 DB 포트만 넣고 `UDP/TCP 53` DNS를 빼먹어 앱이 무한 대기함",
      reason:
        "`Egress` 격리가 켜지면 `CoreDNS`로 나가는 53번 포트도 함께 막혀 서비스 이름을 IP로 바꿀 수 없습니다.",
      fix: "`policyTypes`에 `Egress`를 넣거나 `egress:` 규칙을 쓸 때는 반드시 `UDP 53`과 `TCP 53` 허용 규칙을 추가하세요.",
    },
    {
      trap: "`namespaceSelector`에 `name: web`을 넣었는데 실제 네임스페이스에 그 라벨이 없어 전부 차단됨",
      reason:
        "네임스페이스 이름(`metadata.name`)과 라벨(`metadata.labels`)은 별개입니다.",
      fix: "`kubectl get ns --show-labels`로 실제 라벨을 먼저 확인하거나, 자동 라벨인 `kubernetes.io/metadata.name: web`을 쓰세요.",
    },
    {
      trap: "`NetworkPolicy`의 `ports`에 `Service` `port`(`80`)를 적었는데 실제 `Pod` 포트는 `8080`이라 통신이 막힘",
      reason:
        "`NetworkPolicy`는 `Service` 가상 IP가 아니라 **`Pod` 네트워크 단계**에서 검사하므로 `containerPort`(`8080`)를 기준으로 봅니다.",
      fix: "`NetworkPolicy`의 `ports[*].port`에는 `Service` 포트가 아니라 **대상 `Pod`가 실제로 여는 `containerPort`**를 적으세요.",
    },
  ],
  watchChecklist: [
    "`Pod`에 `NetworkPolicy`가 없을 때(전체 허용)와 정책이 걸린 뒤(허용 목록만 통과)의 차이를 설명할 수 있습니다.",
    "`from`/`to` 배열에서 대시(`-`) 1개(`AND`)와 대시 2개(`OR`)의 차이를 구분해 작성할 수 있습니다.",
    "`Egress` 정책을 쓸 때 왜 `CoreDNS`(`UDP/TCP 53`) 허용 규칙이 필요한지 압니다.",
    "`NetworkPolicy`의 `ports`가 `Service` 포트가 아니라 `Pod`의 `containerPort` 기준임을 기억합니다.",
    "`kubectl get ns --show-labels`와 `kubernetes.io/metadata.name`으로 네임스페이스 조건을 검증할 수 있습니다.",
  ],
  officialDocs: [
    {
      label: "Services, Load Balancing, and Networking — Network Policies",
      url: "https://kubernetes.io/docs/concepts/services-networking/network-policies/",
    },
    {
      label: "Tasks — Declare Network Policy",
      url: "https://kubernetes.io/docs/tasks/administer-cluster/declare-network-policy/",
    },
  ],
};
