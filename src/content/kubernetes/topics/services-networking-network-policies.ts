import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "services-networking-network-policies",
  sectionId: "services-networking",
  title: "NetworkPolicy Ingress/Egress 격리와 AND/OR 셀렉터 규칙",
  subtitle:
    "Default Allow에서 화이트리스트 격리로 전환되는 시점, YAML 대시(-) 유무에 따른 AND/OR 평가 차이, 그리고 Egress DNS 53 허용 패턴",
  updatedAt: "2026-12-22",
  estimatedMinutes: 13,
  preWatchSummary:
    "기본 상태의 Kubernetes 클러스터는 '모든 Pod가 다른 모든 네임스페이스의 모든 Pod와 자유롭게 통신(All-Allow)'합니다. `NetworkPolicy`는 특정 Pod 그룹에 대한 L3/L4 방화벽 규칙입니다. 여기서 CKAD 수험생이 가장 많이 감점을 당하는 두 가지 함정이 있습니다. 첫째, `from`이나 `to` 목록에서 **`-` 대시 기호 하나를 더 붙이느냐 빼느냐에 따라 `AND` 조건이 `OR` 조건으로 완전히 뒤바뀐다**는 점입니다. 둘째, `policyTypes`에 `Egress`를 거는 순간 **CoreDNS(UDP/TCP 53번 포트)로 나가는 DNS 질의까지 함께 차단**되므로 Egress 정책에는 거의 항상 DNS 53 허용 규칙을 넣어야 한다는 점입니다. 이 두 가지를 먼저 머리에 못 박고 시청하세요.",
  deepDiveConcepts: [
    {
      id: "non-isolated-vs-isolated-default-deny",
      term: "비격리(Non-isolated) → 격리(Isolated) 전환과 Default Deny 정책",
      englishTerm: "Whitelist Model · Additive Policy Union",
      oneLineDef:
        "Pod에 어떤 `NetworkPolicy`도 매칭되지 않으면 모든 트래픽이 허용되지만, 특정 방향(`Ingress` 또는 `Egress`)의 정책이 하나라도 매칭되면 그 방향은 즉시 **화이트리스트(Default Deny)** 모드로 전환되며 복수 정책은 합집합(OR)으로 병합됩니다.",
      whyItExists:
        "Kubernetes는 기존 앱 배포가 네트워크 정책 때문에 갑자기 멈추지 않도록 기본 허용 모델을 취하되, 보안을 강화해야 하는 워크로드만 선택적으로 격리할 수 있게 설계되었습니다. '거부(Deny) 규칙'을 따로 쓰지 않고 '허용할 대상만 적는다'는 화이트리스트 방식이라 규칙 충돌 없이 여러 정책을 안전하게 조합할 수 있습니다.",
      howItWorks: [
        "대상 지정 (`spec.podSelector`): `NetworkPolicy`는 **자신이 속한 Namespace** 안에서 `spec.podSelector`와 일치하는 Pod 집합에 적용됩니다. `podSelector: {}`는 해당 네임스페이스의 모든 Pod를 의미합니다.",
        "방향별 독립 격리 (`spec.policyTypes`): `policyTypes`에 `Ingress`만 있으면 그 Pod의 들어오는 트래픽만 격리되고 나가는(`Egress`) 트래픽은 여전히 모두 허용됩니다. 양쪽 다 격리하려면 `[\"Ingress\", \"Egress\"]`를 모두 넣어야 합니다.",
        "Default Deny All 패턴: `podSelector: {}`와 `policyTypes: [\"Ingress\", \"Egress\"]`만 적고 `ingress:`/`egress:` 허용 배열을 비워 두면(생략하면) 네임스페이스 내 모든 인바운드·아웃바운드 트래픽이 전면 차단됩니다.",
        "다중 정책 합집합(Additive): 한 Pod에 NetworkPolicy A와 B가 동시에 매칭되면 A가 허용한 트래픽 ∪ B가 허용한 트래픽이 모두 통과합니다. 명시적 `Deny` 우선 규칙은 존재하지 않습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.podSelector",
          role: "이 정책의 보호 대상이 되는 동일 네임스페이스 내 Pod 선택 (`{}` = 전체 Pod)",
          example: "podSelector: { matchLabels: { role: db } }",
        },
        {
          name: "spec.policyTypes",
          role: "격리를 활성화할 방향 지정 (`Ingress`, `Egress`)",
          example: "policyTypes: [\"Ingress\", \"Egress\"]",
        },
      ],
      mentalModel:
        "`NetworkPolicy`가 없는 Pod는 '문이 활짝 열린 사무실'입니다. `policyTypes: [Ingress]` 정책을 거는 순간 '출입문 잠금장치'가 설치되며, `ingress` 규칙에 적힌 사람만 출입증으로 들어올 수 있습니다.",
    },
    {
      id: "yaml-dash-and-vs-or-logic",
      term: "YAML 대시(`-`) 유무에 따른 `AND` vs `OR` 셀렉터 평가 (최고 빈출)",
      englishTerm: "NetworkPolicyPeer Selector Combination Semantics",
      oneLineDef:
        "`from`/`to` 배열의 **하나의 리스트 항목(`-` 하나)** 안에 `namespaceSelector`와 `podSelector`를 같이 적으면 둘 다 만족해야 하는 **`AND`** 조건이고, 각각 별도의 **`-` 항목**으로 나누면 둘 중 하나만 만족하면 되는 **`OR`** 조건입니다.",
      whyItExists:
        "실무에서는 'A 네임스페이스에 있는 Pod 중에서 `app=web` 라벨을 가진 Pod만 허용'(`AND`)해야 할 때도 있고, 'monitoring 네임스페이스의 모든 Pod 또는 같은 네임스페이스의 `app=admin` Pod 허용'(`OR`)해야 할 때도 있습니다. YAML 배열 아이템 경계(`-`)로 이 두 논리를 엄격히 구분합니다.",
      howItWorks: [
        "AND 조건 (`-` 1개 안에 두 셀렉터 동시 배치): 아래처럼 `namespaceSelector` 앞에만 `-`가 있고 `podSelector` 앞에는 `-`가 없이 같은 들여쓰기로 나열되면, **지정된 네임스페이스 내부의 해당 Pod**만 허용합니다.\n  `from:`\n  `  - namespaceSelector: { matchLabels: { project: myproject } }`\n  `    podSelector: { matchLabels: { role: frontend } }`",
        "OR 조건 (`-` 2개로 별도 peer 항목 분리): 아래처럼 `podSelector` 앞에도 `-`를 붙여 별도 배열 원소로 만들면, **myproject 네임스페이스의 모든 Pod** **또는** **현재 NetworkPolicy 네임스페이스의 `role=frontend` Pod**가 모두 허용됩니다.\n  `from:`\n  `  - namespaceSelector: { matchLabels: { project: myproject } }`\n  `  - podSelector: { matchLabels: { role: frontend } }`",
        "단독 `podSelector`의 스코프: `namespaceSelector` 없이 `podSelector`만 쓰면 항상 **NetworkPolicy가 속한 같은 네임스페이스** 내의 Pod만 찾습니다.",
        "단독 `namespaceSelector`의 스코프: `podSelector` 없이 `namespaceSelector`만 쓰면 일치하는 네임스페이스 안의 **모든 Pod**를 허용합니다. 모든 네임스페이스의 특정 Pod를 허용하려면 `namespaceSelector: {}`와 `podSelector: ...`를 AND(`-` 1개)로 묶습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "- namespaceSelector + podSelector (대시 1개)",
          role: "특정 네임스페이스 안의 특정 Pod만 허용 (AND 논리)",
          example: "같은 들여쓰기, podSelector 앞에 `-` 없음",
        },
        {
          name: "- namespaceSelector / - podSelector (대시 2개)",
          role: "해당 네임스페이스 전체 또는 현재 네임스페이스의 해당 Pod 허용 (OR 논리)",
          example: "각 셀렉터마다 `-`로 시작",
        },
        {
          name: "kubernetes.io/metadata.name",
          role: "Kubernetes 1.21+에서 모든 Namespace에 자동 부착되는 네임스페이스 이름 라벨",
          example: "namespaceSelector: { matchLabels: { kubernetes.io/metadata.name: prod } }",
        },
      ],
      comparison: {
        title: "`from` / `to` YAML 대시(`-`) 배치별 논리 결과",
        headers: ["YAML 구조", "논리 연산", "실제 허용 대상"],
        rows: [
          [
            "`- namespaceSelector: X` + `podSelector: Y` (대시 1개)",
            "**AND** (`X ∩ Y`)",
            "네임스페이스 `X` 안에 있는 `Y` 라벨 Pod만",
          ],
          [
            "`- namespaceSelector: X` / `- podSelector: Y` (대시 2개)",
            "**OR** (`X ∪ Y`)",
            "네임스페이스 `X`의 모든 Pod + 현재 NS의 `Y` 라벨 Pod",
          ],
          [
            "`- namespaceSelector: {}` + `podSelector: Y` (대시 1개)",
            "**AND** (`ALL_NS ∩ Y`)",
            "클러스터 내 **모든 네임스페이스**의 `Y` 라벨 Pod",
          ],
        ],
      },
      mentalModel:
        "`from` 아래의 대시(`-`) 하나하나는 '허용 명단 줄 번호'입니다. 같은 줄(`-` 1개)에 두 조건을 함께 적으면 '두 조건을 모두 충족하는 사람만 통과(AND)'이고, 줄을 바꿔(`-` 2개) 적으면 '1번 줄 해당자도 통과, 2번 줄 해당자도 통과(OR)'입니다.",
    },
    {
      id: "egress-dns-udp-tcp-53-pattern",
      term: "`Egress` 격리 시 CoreDNS(`UDP/TCP 53`) 허용 필수 패턴",
      englishTerm: "Egress Whitelist & DNS Resolution Continuity",
      oneLineDef:
        "`policyTypes`에 `Egress`가 포함되면 Pod에서 나가는 DNS 질의 패킷까지 모두 차단되므로, 서비스 이름(`http://db-svc`)을 쓰려면 `Egress` 규칙에 `UDP` 및 `TCP` 53번 포트를 반드시 함께 허용해야 합니다.",
      whyItExists:
        "애플리케이션이 DB에 연결할 때 IP가 아닌 서비스 이름(`db-svc`)을 호출하면 먼저 CoreDNS(`kube-system` 네임스페이스, UDP/TCP 53)에 IP를 물어봐야 합니다. DB 포트(5432)만 열고 53번 포트를 안 열면 DNS 조회 단계에서 5~30초 타임아웃이 발생해 DB 연결 자체가 실패합니다.",
      howItWorks: [
        "가장 범용적인 DNS 허용 규칙: `egress` 배열에 `to`를 생략하고 `ports`로 `UDP 53`과 `TCP 53`만 열어 두면 클러스터 CoreDNS와 외부 DNS 질의 모두 막히지 않습니다.",
        "더 엄격한 DNS 허용 규칙: `to`에 `namespaceSelector: { matchLabels: { kubernetes.io/metadata.name: kube-system } }`와 `podSelector: { matchLabels: { k8s-app: kube-dns } }`를 AND로 묶어 오직 `kube-system`의 CoreDNS Pod로 가는 53번 포트만 허용할 수 있습니다.",
        "Stateful 연결 추적(Conntrack): Ingress로 들어온 요청에 대한 **응답 패킷**은 `Egress` 규칙이 없어도 커널 Conntrack이 자동으로 허용합니다. 반대로 내가 먼저 외부로 내보내는 요청의 응답도 `Ingress` 규칙 없이 돌아옵니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "egress[*].ports (UDP/TCP 53)",
          role: "Egress 격리 시 CoreDNS 이름 해석을 유지하기 위한 필수 허용 포트",
          example: "{ protocol: UDP, port: 53 }, { protocol: TCP, port: 53 }",
        },
        {
          name: "k8s-app: kube-dns",
          role: "`kube-system` 네임스페이스 내 CoreDNS Pod에 기본적으로 붙어 있는 표준 라벨",
          example: "podSelector: { matchLabels: { k8s-app: kube-dns } }",
        },
      ],
      mentalModel:
        "`Egress`를 잠근 뒤 DB 포트만 열어 주는 것은 '전화기 수화기(`DNS 53`)는 끊어 놓고 거래처 내선 번호(DB 이름)로 전화를 걸라고 하는 것'과 같습니다. 먼저 교환원(`CoreDNS:53`)에게 가는 선을 열어 줘야 합니다.",
    },
    {
      id: "cni-enforcement-and-named-ports",
      term: "CNI 강제 주체 · `ipBlock`(`except`) · `endPort` 범위",
      englishTerm: "CNI Enforcement · CIDR Exceptions & Port Ranges",
      oneLineDef:
        "`NetworkPolicy`는 API 서버가 저장만 할 뿐 실제 패킷 차단은 클러스터의 CNI 플러그인(Calico, Cilium 등)이 수행하며, 클러스터 외부 IP 대역 제어에는 `ipBlock`과 `except`를 사용합니다.",
      whyItExists:
        "클라우드 외부 결제 API 서버나 사내 온프레미스 DB처럼 Pod 라벨이 없는 외부 IP 대역에 접근해야 할 때는 `podSelector`를 쓸 수 없으므로 CIDR 기반 `ipBlock`이 필요합니다.",
      howItWorks: [
        "CNI 지원 여부: `Flannel` 단독 구성처럼 NetworkPolicy를 지원하지 않는 CNI 환경에서는 NetworkPolicy를 `apply`해도 에러 없이 저장만 되고 실제 트래픽 차단은 일어나지 않습니다. 클러스터 CNI(Calico, Cilium, Weave Net 등)가 지원해야 동작합니다.",
        "`ipBlock.cidr` & `except`: `172.17.0.0/16` 전체를 허용하되 특정 서브넷 `172.17.1.0/24`만 빼고 싶을 때 `except`에 예외 CIDR을 지정합니다.",
        "주의 — `ipBlock`은 다른 셀렉터와 같은 `-` 안에 둘 수 없음: `ipBlock`은 `podSelector`/`namespaceSelector`와 별개의 `-` 항목으로만 쓸 수 있습니다.",
        "Named Port & `endPort`: `ports`에 숫자(`8080`) 대신 컨테이너에 정의된 포트 이름(`http`)을 쓸 수 있고, `port: 32000` + `endPort: 32768`로 연속 포트 범위를 한 번에 허용할 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "ipBlock.cidr / except",
          role: "클러스터 외부 IP 대역 허용 및 내부 제외 CIDR 지정",
          example: "cidr: 0.0.0.0/0, except: [10.0.0.0/8]",
        },
        {
          name: "ports[*].port / endPort",
          role: "허용할 단일 포트, Named Port, 또는 `port`~`endPort` 범위",
          example: "protocol: TCP, port: 8080",
        },
      ],
      mentalModel:
        "`NetworkPolicy` 문서는 '보안 지침서'이고 실제 문 앞에서 신분증을 검사하는 경비원은 `CNI 플러그인`입니다. 경비원이 없는 건물(미지원 CNI)에서는 지침서를 붙여 놔도 문이 열려 있습니다.",
    },
  ],
  architectureDiagram: `  [Namespace: web]                  [Namespace: prod] (label: env=prod)
  +-------------------+             +---------------------------------------+
  | Pod: rogue-client |---- X ----->| Pod: api (label: app=api)             |
  +-------------------+  Blocked!   |  <Protected by NetworkPolicy>         |
                                    |  policyTypes: [Ingress, Egress]       |
  [Namespace: prod]                 |                                       |
  +-------------------+             |  Ingress Allow:                       |
  | Pod: frontend     |--- TCP 8080>|   - namespaceSelector: env=prod       |
  | (label: app=fe)   |   Allowed!  |     podSelector: app=fe   (AND!)      |
  +-------------------+             |                                       |
                                    |  Egress Allow:                        |
  [Namespace: kube-system]          |   1) podSelector: app=db (TCP 5432)   |
  +-------------------+             |   2) UDP/TCP 53 (CoreDNS)             |
  | Pod: coredns      |<-- UDP 53 --|                                       |
  +-------------------+   Allowed!  +-------------------+-------------------+
                                                        | TCP 5432
                                                        v
                                            [Pod: db (app=db, prod)]`,
  coreConcepts: [
    {
      title: "1. 정책 설계 4단계 체크리스트",
      summary:
        "NetworkPolicy YAML을 쓰기 전에 아래 4가지 질문을 순서대로 확정하면 실수를 90% 줄일 수 있습니다.",
      bullets: [
        "① **어느 네임스페이스, 어떤 Pod를 보호하는가?** (`metadata.namespace` + `spec.podSelector`)",
        "② **들어오는 것(`Ingress`), 나가는 것(`Egress`), 둘 다 중 무엇을 잠그는가?** (`spec.policyTypes`)",
        "③ **AND인가 OR인가?** (`-` 하나에 같이 넣으면 AND, `-`를 나누면 OR)",
        "④ **Egress를 잠갔다면 DNS(UDP/TCP 53)를 열었는가?**",
      ],
    },
    {
      title: "2. 네임스페이스 이름 라벨 `kubernetes.io/metadata.name` 활용",
      summary:
        "다른 네임스페이스를 지정할 때 수동으로 커스텀 라벨을 붙이지 않아도 기본 라벨을 바로 쓸 수 있습니다.",
      bullets: [
        "Kubernetes 1.21 이후 모든 네임스페이스에는 `kubernetes.io/metadata.name: <ns-name>` 라벨이 자동 존재합니다.",
        "단, 문제에서 특정 라벨(`kubectl label ns team-a role=frontend`)을 쓰도록 요구하면 해당 라벨을 확인해(`kubectl get ns --show-labels`) 정확히 맞춰야 합니다.",
      ],
    },
    {
      title: "3. 방향성 혼동 금지 (`Ingress` vs `Egress`)",
      summary:
        "항상 **`spec.podSelector`에 잡힌 대상 Pod 입장에서** 들어오면 `Ingress`, 나가면 `Egress`입니다.",
      bullets: [
        "'DB Pod가 Web Pod로부터 3306 접속을 받게 하라' → 보호 대상이 `DB`라면 DB로 들어오므로 `Ingress` (`from: web`)입니다.",
        "반대로 'Web Pod가 DB Pod의 3306으로만 나가게 하라' → 보호 대상이 `Web`이라면 Web에서 나가므로 `Egress` (`to: db` + DNS 53)입니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "netpol-default-deny-all",
      title: "네임스페이스 전체 Ingress + Egress 기본 차단 (Default Deny)",
      description:
        "특정 네임스페이스(`prod`)의 모든 Pod에 대해 모든 인바운드/아웃바운드 통신을 일괄 차단하는 기반 정책입니다.",
      language: "yaml",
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
        "`prod` 네임스페이스의 `app=api` Pod에 대해 ① `web` 네임스페이스의 `app=frontend` Pod에서 오는 TCP 8080만 허용(AND)하고, ② 나가는 트래픽은 같은 NS의 `app=db` TCP 5432와 CoreDNS 53번만 허용합니다.",
      language: "yaml",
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
        "허용된 Pod와 차단되어야 할 Pod 각각에서 `nc -zv` 또는 `wget` 타임아웃 테스트로 정책이 실제 작동하는지 검증합니다.",
      language: "bash",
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
      trap: "`from` 아래 `namespaceSelector`와 `podSelector` 앞에 둘 다 `-`를 붙여 AND가 아닌 OR 조건으로 잘못 개방함",
      reason:
        "`-`가 2개이면 '해당 네임스페이스의 모든 Pod' OR '현재 네임스페이스의 해당 Pod'가 모두 허용되는 심각한 보안 구멍이 생깁니다.",
      fix: "특정 네임스페이스의 특정 Pod만 허용(AND)할 때는 `namespaceSelector` 앞에만 `-`를 쓰고, `podSelector` 앞에는 `-`를 빼고 같은 열에 들여쓰기 하세요.",
    },
    {
      trap: "`Egress` 정책에 목적지 서비스 포트만 넣고 `UDP/TCP 53` DNS를 빼먹어 앱이 서비스 도메인 호출 시 무한 대기함",
      reason:
        "`Egress` 격리가 켜지면 Pod에서 CoreDNS로 나가는 53번 포트 패킷도 막혀 도메인 해석 자체가 실패합니다.",
      fix: "`policyTypes`에 `Egress`를 넣었다면(또는 `egress:` 규칙을 썼다면) 반드시 `UDP 53`과 `TCP 53` 허용 규칙을 추가하세요.",
    },
    {
      trap: "`namespaceSelector`에 `matchLabels: { name: web }`를 넣었는데 실제로 그 네임스페이스에 `name=web` 라벨이 없어 전부 차단됨",
      reason:
        "네임스페이스 이름(`metadata.name`)과 네임스페이스 레이블(`metadata.labels`)은 별개입니다.",
      fix: "`kubectl get ns --show-labels`로 실제 라벨을 먼저 확인하거나, 자동 부여 라벨인 `kubernetes.io/metadata.name: web`을 사용하세요.",
    },
    {
      trap: "`NetworkPolicy`에서 허용할 `ports`에 Service `port`(`80`)를 적었는데 실제 Pod는 `containerPort: 8080`이라 트래픽이 막힘",
      reason:
        "NetworkPolicy는 Service VIP가 아니라 **Pod 네트워크 인터페이스 레벨**에서 검사하므로 `targetPort`(`containerPort`, 즉 `8080`) 기준으로 평가합니다.",
      fix: "`NetworkPolicy`의 `ports[*].port`는 Service 포트가 아니라 **대상 Pod가 실제로 리슨하는 `containerPort`/`targetPort`**를 적으세요.",
    },
  ],
  watchChecklist: [
    "Pod에 `NetworkPolicy`가 없을 때(All-Allow)와 `policyTypes`에 등록된 뒤(Default Deny)의 동작 차이를 설명할 수 있다.",
    "`from`/`to` 배열에서 `-` 1개(AND)와 `-` 2개(OR)의 차이를 보고 정확하게 구별해 작성할 수 있다.",
    "`Egress` 정책 적용 시 왜 CoreDNS(`UDP/TCP 53`) 허용 규칙이 함께 필요한지 안다.",
    "NetworkPolicy의 `ports`가 Service `port`가 아니라 대상 Pod의 `containerPort` 기준임을 기억한다.",
    "`kubectl get ns --show-labels`와 `kubernetes.io/metadata.name`으로 네임스페이스 셀렉터를 검증할 수 있다.",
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
