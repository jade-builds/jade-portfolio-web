import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "services-networking-service-types",
  sectionId: "services-networking",
  title: "ClusterIP · NodePort · LoadBalancer와 Endpoints 연결 구조",
  subtitle:
    "바뀌는 Pod IP를 고정 가상 IP로 감싸는 Service 4종과 Selector → EndpointSlice 자동 연결 및 포트 방향성",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "`Pod`는 늘어나거나 재시작될 때마다 IP가 바뀝니다. 회사 내선 번호가 매일 바뀌면 전화를 걸 수 없습니다. 그래서 고정 대표 번호(`ClusterIP`)와 사내 이름을 붙여 주는 리소스가 `Service`입니다. 여기서 가장 먼저 확인해야 할 연결 구조는 `Service.spec.selector` → `EndpointSlice` → `Pod`입니다. `Service`는 `Pod` 이름이 아니라 **라벨(Label)**로 대상을 찾습니다. 또한 `ReadinessProbe`를 통과해 `Ready`가 된 `Pod`만 주소록(`EndpointSlice`)에 등록됩니다. 마지막으로 `port`, `targetPort`, `nodePort`의 방향을 구분해야 연결 오류를 막을 수 있습니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`Service`는 라벨(`spec.selector`)로 `Ready` 상태 `Pod`만 `EndpointSlice`에 모아 고정 가상 IP(`ClusterIP`)를 제공합니다.",
    },
    {
      label: "트래픽 흐름",
      text: "요청은 `port`(또는 `nodePort`: `30000-32767`)로 들어와 `kube-proxy`를 거쳐 실제 컨테이너의 `targetPort`로 전달됩니다.",
    },
    {
      label: "실전 포인트",
      text: "기존 워크로드는 `kubectl expose`로 생성하고, 접속 실패 시 `kubectl get endpoints`로 주소록 공백부터 확인합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "service-selector-endpoints-endpointslice",
      term: "Label Selector → `Endpoints` / `EndpointSlice` 자동 연결",
      englishTerm: "Dynamic Service Discovery · Readiness Gating",
      oneLineDef:
        "`Service`는 `spec.selector`와 라벨이 맞고 `Ready` 상태인 `Pod`의 IP만 `EndpointSlice`에 자동으로 모읍니다. `kube-proxy`는 이 목록을 보고 트래픽을 분산합니다.",
      whyItExists:
        "준비되지 않은 `Pod`에 요청이 들어가면 502 에러가 나고, `Pod` IP가 바뀔 때마다 클라이언트가 직접 주소를 추적해야 합니다.",
      howItWorks: [
        "1단계 — 라벨 대조 (EndpointSlice Controller): `Service`의 `spec.selector`와 같은 네임스페이스의 `Pod` 라벨을 대조합니다.",
        "2단계 — Ready 필터링 (Readiness Gate): `ReadinessProbe`를 통과해 `Ready`가 된 `Pod` IP만 `EndpointSlice`에 등록합니다.",
        "3단계 — 라우팅 갱신 (kube-proxy): `EndpointSlice`(100개 단위 분할)를 읽어 노드 트래픽 규칙을 갱신합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.selector",
          role: "같은 네임스페이스 안에서 트래픽을 받을 `Pod`를 고르는 라벨 조건입니다.",
          example: "selector: { app: web, tier: backend }",
        },
        {
          name: "kubectl get endpoints / endpointslices",
          role: "`Service`에 연결된 `Ready` `Pod` IP가 비어 있지 않은지 확인하는 첫 번째 명령입니다.",
          example: "kubectl get endpoints web-svc",
        },
      ],
      mentalModel:
        "`Service`는 회사 대표 전화번호, `spec.selector`는 '상담원 명찰 기준'입니다. `EndpointSlice`는 '지금 자리에서 바로 전화를 받을 수 있는(`Ready`) 상담원 내선 명부'입니다.",
    },
    {
      id: "port-targetport-nodeport-flow",
      term: "`port` · `targetPort` · `nodePort` 패킷 방향과 포트 이름 지정",
      englishTerm: "Service Port Mapping · ContainerPort Target",
      oneLineDef:
        "클라이언트가 부르는 가상 포트가 `port`, 실제 `Pod` 컨테이너가 여는 포트가 `targetPort`, 노드 바깥으로 여는 포트가 `nodePort`입니다.",
      whyItExists:
        "컨테이너는 보안상 `8080` 포트를 쓰는데 호출부가 `80` 표준 포트를 기대하면 포트 변경마다 클라이언트 코드를 고쳐야 합니다.",
      howItWorks: [
        "1단계 — 포트 진입 (Service · NodePort): 내부 요청은 `port`, 외부 요청은 `nodePort`(30000-32767)로 진입해 `kube-proxy`에 전달됩니다.",
        "2단계 — 목적지 선택 (kube-proxy): `EndpointSlice`에서 `Ready` 상태의 목적지 `Pod` IP를 골라 DNAT 규칙으로 연결합니다.",
        "3단계 — 컨테이너 전달 (Pod): 패킷이 최종 `Pod`의 `targetPort`(번호 또는 포트 `name`)에 도달해 컨테이너가 처리합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.ports[*].port",
          role: "`Service` `ClusterIP`가 외부·내부 호출을 받는 대표 포트입니다.",
          example: "port: 80",
        },
        {
          name: "spec.ports[*].targetPort",
          role: "`Pod` 컨테이너가 실제로 열어 둔 포트 번호 또는 포트 이름입니다.",
          example: "targetPort: 8080 (또는 targetPort: http)",
        },
        {
          name: "spec.ports[*].nodePort",
          role: "클러스터 외부에서 `<NodeIP>:<nodePort>`로 들어올 때 쓰는 노드 포트(`30000-32767`)입니다.",
          example: "nodePort: 30080",
        },
      ],
      mentalModel:
        "외부에서 들어오는 문(`nodePort: 30080`)과 내부 대표 번호(`port: 80`)는 다르지만, 두 경로 모두 결국 실제 방 번호(`targetPort: 8080`)로 연결됩니다.",
    },
    {
      id: "service-types-clusterip-nodeport-lb",
      term: "Service 4대 타입 (`ClusterIP` · `NodePort` · `LoadBalancer` · `ExternalName`)",
      englishTerm: "Service Types · Network Exposure Hierarchy",
      oneLineDef:
        "`ClusterIP`(내부 전용)를 기본으로 `NodePort`(노드 포트 개방), `LoadBalancer`(클라우드 외부 LB 연동) 순으로 기능이 한 단계씩 확장됩니다. `ExternalName`은 IP 없이 DNS 별칭(`CNAME`)만 돌려줍니다.",
      whyItExists:
        "내부 DB까지 공인 IP로 열면 보안 위험과 비용이 커지고, 반대로 내부 전용만 두면 외부 사용자가 접속할 수 없습니다.",
      howItWorks: [
        "1단계 — 내부 가상 IP 할당 (ClusterIP): 생성 시 내부 전용 가상 IP(또는 `clusterIP: None`일 때 Headless)가 할당됩니다.",
        "2단계 — 노드 포트 개방 (NodePort): `ClusterIP`를 먼저 만든 뒤 모든 워커 노드에 동일 `nodePort`를 개방합니다.",
        "3단계 — 외부 LB 연동 (LoadBalancer): `NodePort` 위에 클라우드 외부 로드밸런서를 요청해 공인 IP를 연결합니다.",
        "4단계 — DNS 별칭 반환 (ExternalName): IP 할당 없이 `CoreDNS`가 외부 도메인 `CNAME` 레코드를 반환하게 합니다.",
      ],
      comparison: {
        title: "Service 4가지 타입 비교",
        headers: ["Service 타입", "접근 가능 범위", "함께 만들어지는 네트워크 자원"],
        rows: [
          [
            "`ClusterIP` (기본 / `None`은 Headless)",
            "클러스터 내부 `Pod`와 노드만 접근",
            "내부 가상 IP (`ClusterIP`) + DNS 이름",
          ],
          [
            "`NodePort`",
            "외부에서 `<NodeIP>:<nodePort>`로 접근",
            "`ClusterIP` + 모든 노드의 `30000-32767` 포트",
          ],
          [
            "`LoadBalancer`",
            "외부 공인 IP 또는 클라우드 LB 주소로 접근",
            "`ClusterIP` + `NodePort` + 클라우드 외부 로드밸런서",
          ],
          [
            "`ExternalName`",
            "내부 `Pod`가 외부 도메인을 짧은 이름으로 조회",
            "가상 IP 없음 (`CoreDNS`가 `CNAME` 반환)",
          ],
        ],
      },
      mentalModel:
        "`ClusterIP`는 사내 내선 번호, `NodePort`는 모든 출입구 경비실 직통 번호, `LoadBalancer`는 건물 앞 대표 안내 데스크입니다.",
    },
    {
      id: "kube-proxy-and-session-affinity",
      term: "`kube-proxy` 분산 방식과 `sessionAffinity` · `externalTrafficPolicy`",
      englishTerm: "iptables/IPVS DNAT · ClientIP Affinity & Local Policy",
      oneLineDef:
        "`kube-proxy`는 기본적으로 요청을 무작위로 골고루 나눕니다. `sessionAffinity: ClientIP`로 같은 손님을 한 `Pod`에 묶고, `externalTrafficPolicy: Local`로 불필요한 노드 간 이동을 막아 원본 IP를 지킵니다.",
      whyItExists:
        "기본 설정에서는 `NodePort` 요청이 다른 노드로 건너갈 때 SNAT로 원본 사용자 IP가 사라지고 로그인 세션도 끊길 수 있습니다.",
      howItWorks: [
        "1단계 — 백엔드 선택 (kube-proxy): 트래픽이 워커 노드에 도착하면 `iptables`·`IPVS` 규칙으로 목적지 `Pod`를 선택합니다.",
        "2단계 — 세션 고정 (sessionAffinity): `ClientIP` 설정 시 같은 출발지 IP를 기본 10800초 동안 동일 `Pod`로 고정합니다.",
        "3단계 — 로컬 전달 (externalTrafficPolicy): `Local` 설정 시 타 노드 이동 없이 로컬 `Pod`로만 보내 원본 IP를 보존합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.sessionAffinity",
          role: "같은 클라이언트 IP를 동일 `Pod`에 고정할지 정합니다(`None` 또는 `ClientIP`).",
          example: "sessionAffinity: ClientIP",
        },
        {
          name: "spec.externalTrafficPolicy",
          role: "외부 트래픽을 다른 노드로 넘길지(`Cluster`) 로컬만 쓸지(`Local`) 정합니다.",
          example: "externalTrafficPolicy: Local",
        },
      ],
      mentalModel:
        "`Cluster` 정책은 '어느 지점으로 들어가도 직원이 있는 본점으로 손님을 보내 주는 방식(단 손님 명함이 지점 주소로 바뀜)'입니다. `Local` 정책은 '그 지점에 직원이 있을 때만 손님을 직접 맞이해 원래 명함을 받는 방식'입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Client["외부 클라이언트<br/>NodeIP:30080 또는 LB VIP"] -->|"port: 80"| Proxy["kube-proxy<br/>iptables 또는 IPVS DNAT"]
  subgraph Node["Service 추상화 계층"]
    direction LR
    Svc["Service: web-svc<br/>ClusterIP 10.96.45.12<br/>selector app=web"] -->|"라벨 감시"| EP["EndpointSlice<br/>Ready 상태 Pod IP만 등록"]
  end
  Proxy -->|"규칙 참조"| EP
  subgraph Pods["백엔드 Pod 목록"]
    direction LR
    Pod1["Pod web-1 (Ready)<br/>targetPort: 8080"]
    Pod2["Pod web-2 (NotReady)<br/>ReadinessProbe 실패"]
  end
  EP -->|"트래픽 전달"| Pod1
  EP -.->|"주소록 제외"| Pod2

  class Svc accent
  class Pod2 warn`,
  diagramCaption:
    "외부 요청은 kube-proxy를 거쳐 Service가 EndpointSlice에 등록한 Ready 상태의 Pod로만 전달됩니다.",
  triageTable: [
    {
      symptom: "`Endpoints` 비어 있음 (`<none>`)",
      stage: "주소록 등록 단계",
      command: "kubectl get ep <svc> -n <ns>",
      cause: "`spec.selector` 라벨 오타, 네임스페이스 불일치, 또는 `Pod` `ReadinessProbe` 실패",
    },
    {
      symptom: "`Connection refused`",
      stage: "DNAT → 컨테이너 연결",
      command: "kubectl describe svc <svc>",
      cause: "`targetPort`가 컨테이너 포트와 불일치하거나 앱이 `127.0.0.1`에만 바인딩됨",
    },
    {
      symptom: "`NodePort` 생성 거부",
      stage: "API 서버 유효성 검증",
      command: "kubectl apply -f svc.yaml",
      cause: "`nodePort` 번호가 허용 범위(`30000-32767`)를 벗어남",
    },
    {
      symptom: "외부 요청 타임아웃",
      stage: "노드 트래픽 전달",
      command: "kubectl get svc <svc> -o yaml",
      cause: "`externalTrafficPolicy: Local` 상태에서 요청을 받은 노드에 `Ready` `Pod`가 없음",
    },
  ],
  coreConcepts: [
    {
      title: "1. `kubectl expose`로 5초 만에 `Service` 만들기",
      summary:
        "기존 워크로드의 라벨을 그대로 복사해 `Service`를 생성할 때 가장 안전합니다.",
      bullets: [
        "`kubectl expose deployment web --port=80 --target-port=8080 --type=NodePort --name=web-svc`로 `selector`를 자동 복사하세요.",
        "특정 `nodePort` 번호가 필요하면 `--dry-run=client -o yaml > svc.yaml`로 추출해 `nodePort`만 추가하세요.",
      ],
    },
    {
      title: "2. 연결 실패 시 1순위 확인: `kubectl get endpoints`",
      summary:
        "`Service` 접속 거부나 타임아웃의 대부분은 주소록(`Endpoints`)과 포트 매핑에서 갈립니다.",
      bullets: [
        "`kubectl get endpoints <svc>`가 `<none>`이면 `selector` 오타, 네임스페이스 불일치, `ReadinessProbe` 실패를 점검하세요.",
        "`Endpoints`에 IP가 있는데도 실패하면 `targetPort`가 실제 컨테이너 포트와 맞는지 확인하세요.",
      ],
    },
    {
      title: "3. 다중 포트 및 외부 IP 연결 규칙",
      summary:
        "`Service` 포트를 2개 이상 열거나 `selector` 없이 외부 IP를 묶을 때 필수 문법을 지켜야 합니다.",
      bullets: [
        "`spec.ports` 항목이 2개 이상이면 모든 포트에 `name`(예: `http`, `metrics`)을 적어야 API 서버가 수락합니다.",
        "외부 IP를 연결할 때는 `spec.selector`를 비우고 같은 이름의 `Endpoints`나 `EndpointSlice`를 직접 만드세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "service-expose-bash",
      title: "kubectl expose 및 create service 명령형 생성 워크플로",
      description:
        "`Deployment`나 `Pod`에 연결되는 `ClusterIP`·`NodePort` `Service`를 빠르게 만들고 `Endpoints`를 바로 확인하는 흐름입니다.",
      language: "bash",
      highlights: [
        {
          token: "--target-port=8080",
          note: "`Service` `port`(80)와 다른 실제 컨테이너 포트 지정",
        },
        {
          token: "--dry-run=client -o yaml",
          note: "`nodePort` 지정이 필요할 때 생성 전 YAML 초안만 추출",
        },
        {
          token: "kubectl get svc,endpoints",
          note: "`Service` 주소록에 `Ready` `Pod` IP 등록 여부 즉시 검증",
        },
      ],
      code: `# 1. Deployment를 노출하는 ClusterIP Service 생성 (port 80 -> targetPort 8080)
kubectl expose deployment api-server \\
  --name=api-svc --port=80 --target-port=8080

# 2. 특정 nodePort 지정이 필요하면 dry-run으로 YAML 추출 후 편집
kubectl expose deployment web --name=web-np \\
  --type=NodePort --port=80 --target-port=80 \\
  --dry-run=client -o yaml > web-np.yaml

# 3. Endpoints에 Ready Pod IP들이 실제로 들어갔는지 검증
kubectl get svc,endpoints web-np`,
    },
    {
      id: "service-nodeport-multiport-yaml",
      title: "고정 nodePort 및 Named Port를 활용한 NodePort Service YAML",
      description:
        "`Pod`의 `ports[*].name`과 `Service`의 `targetPort: http`를 연결하고 `nodePort: 30080`을 지정한 표준 구성입니다.",
      language: "yaml",
      highlights: [
        {
          token: "type: NodePort",
          note: "모든 워커 노드 포트를 개방하는 외부 노출 타입",
        },
        {
          token: "targetPort: http",
          note: "번호 대신 `Pod` 컨테이너에 지정한 포트 이름 참조",
        },
        {
          token: "nodePort: 30080",
          note: "허용 범위(`30000-32767`) 내 고정 노드 포트 지정",
        },
      ],
      code: `apiVersion: v1
kind: Service
metadata:
  name: web-nodeport
spec:
  type: NodePort
  selector:
    app: web
  ports:
    - name: http
      protocol: TCP
      port: 80
      targetPort: http
      nodePort: 30080
    - name: metrics
      protocol: TCP
      port: 9100
      targetPort: 9100
      nodePort: 30910`,
    },
    {
      id: "service-connectivity-test-bash",
      title: "ClusterIP · NodePort 연결 테스트 및 port-forward 검증",
      description:
        "임시 `Pod`로 내부 `ClusterIP`를 부르거나 노드 IP로 `NodePort`를 확인하고 `kubectl port-forward`로 빠르게 점검합니다.",
      language: "bash",
      highlights: [
        {
          token: "--rm -it --restart=Never",
          note: "내부 DNS와 `ClusterIP` 호출 후 자동 삭제되는 임시 진단 `Pod`",
        },
        {
          token: "status.addresses",
          note: "`jsonpath`로 노드의 `InternalIP`를 추출해 `NodePort` 호출",
        },
        {
          token: "kubectl port-forward",
          note: "로컬 포트와 `Service` 포트를 즉시 연결해 동작 확인",
        },
      ],
      code: `# 임시 Pod에서 Service 이름 및 포트 호출
kubectl run curl-check --image=curlimages/curl:8.10.1 --rm -it --restart=Never \\
  -- curl -sS http://web-nodeport:80

# NodePort로 직접 접근 확인 (노드 InternalIP 조회 후)
NODE_IP=$(kubectl get nodes -o jsonpath='{.items[0].status.addresses[?(@.type=="InternalIP")].address}')
curl -sS "http://\${NODE_IP}:30080"

# 로컬 개발 환경에서 Service로 빠른 터널링 검증
kubectl port-forward svc/web-nodeport 8080:80`,
    },
  ],
  examTraps: [
    {
      trap: "`targetPort`에 컨테이너 포트(`8080`) 대신 `Service`의 `port`(`80`)를 적어 `Connection refused` 발생",
      reason:
        "`targetPort`를 비우면 `port`와 같은 값으로 설정됩니다. 컨테이너가 `8080`에서 대기 중인데 `80`으로 보내면 연결이 거부됩니다.",
      fix: "`kubectl get pod <name> -o jsonpath='{.spec.containers[*].ports}'`로 컨테이너 포트를 확인해 `targetPort`에 적으세요.",
    },
    {
      trap: "`kubectl create service clusterip`로 `Service`를 만들어 `Pod` 라벨과 `selector`가 어긋남",
      reason:
        "`kubectl create service`는 무조건 `app=<svc-name>`을 `selector`로 넣습니다. 기존 `Pod` 라벨이 `tier=web`처럼 다르면 `Endpoints`가 텅 비게 됩니다.",
      fix: "기존 `Deployment`나 `Pod`를 노출할 때는 항상 `kubectl expose`를 쓰세요. 또는 `kubectl get pods --show-labels`로 라벨을 맞춰 주세요.",
    },
    {
      trap: "`nodePort`에 `8080`이나 `33000`처럼 허용 범위(`30000`~`32767`) 밖의 숫자를 적어 생성 실패",
      reason:
        "Kubernetes API 서버는 `nodePort` 번호를 기본 `30000-32767` 범위 안에서만 허용합니다.",
      fix: "문제에서 준 `nodePort`가 `30000`~`32767` 사이인지 확인하세요. 지정 값이 없으면 필드를 비워 자동 할당받으세요.",
    },
    {
      trap: "`Pod`와 다른 네임스페이스(`default`)에 `Service`를 만들어 `Endpoints`가 `<none>`으로 나옴",
      reason:
        "`Service`의 `spec.selector`는 오직 **자신과 같은 네임스페이스** 안의 `Pod`만 고를 수 있습니다.",
      fix: "`kubectl get svc,pods -n <target-ns>` 명령으로 `Service`와 `Pod`가 같은 네임스페이스에 있는지 확인하세요.",
    },
  ],
  watchChecklist: [
    "`Service`가 `spec.selector`로 `Ready` 상태 `Pod`만 `EndpointSlice`에 담는 과정을 설명할 수 있습니다.",
    "`port`, `targetPort`, `nodePort`의 방향과 `nodePort` 기본 범위(`30000-32767`)를 구분할 수 있습니다.",
    "`ClusterIP`, `NodePort`, `LoadBalancer`, `ExternalName`과 Headless(`clusterIP: None`)의 차이를 압니다.",
    "`kubectl expose`로 `Service`를 빠르게 만들고 `kubectl get endpoints`로 연결 실패를 바로 진단할 수 있습니다.",
  ],
  officialDocs: [
    {
      label: "Services, Load Balancing, and Networking — Service",
      url: "https://kubernetes.io/docs/concepts/services-networking/service/",
    },
    {
      label: "Services, Load Balancing, and Networking — EndpointSlices",
      url: "https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/",
    },
    {
      label: "Tutorials — Connecting Applications with Services",
      url: "https://kubernetes.io/docs/tutorials/services/connect-applications-service/",
    },
  ],
};
