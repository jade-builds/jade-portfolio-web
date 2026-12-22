import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "services-networking-service-types",
  sectionId: "services-networking",
  title: "ClusterIP · NodePort · LoadBalancer와 Endpoints 연결 구조",
  subtitle:
    "휘발성 Pod IP를 단일 가상 IP로 추상화하는 Service 타입 4종과 Selector → EndpointSlice 자동 동기화 및 포트 매핑 방향성",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "Pod는 스케일링이나 장애 재시작이 일어날 때마다 IP가 계속 바뀝니다. 클라이언트가 변하는 Pod IP를 일일이 추적하지 않도록 고정 가상 IP(VIP)와 안정적 DNS 이름을 제공하는 것이 `Service`입니다. 여기서 반드시 눈으로 확인해야 할 핵심 연결 고리는 `Service.spec.selector` → `EndpointSlice`(및 레거시 `Endpoints`) → `Pod`입니다. Service는 Pod와 이름으로 연결되지 않고 오직 **Label Selector**로만 연결되며, Readiness Probe를 통과(`Ready: True`)한 Pod IP만 `EndpointSlice`에 올라가 트래픽을 받습니다. 또한 `port`(Service가 받는 포트), `targetPort`(Pod 컨테이너가 실제 리슨 중인 포트), `nodePort`(외부에서 노드로 들어오는 30000~32767 포트)의 방향성을 헷갈리지 않는 것이 핵심입니다.",
  deepDiveConcepts: [
    {
      id: "service-selector-endpoints-endpointslice",
      term: "Label Selector → `Endpoints` / `EndpointSlice` 자동 동기화",
      englishTerm: "Dynamic Service Discovery · Readiness Gating",
      oneLineDef:
        "Service는 `spec.selector`와 라벨이 일치하고 `Ready` 조건을 만족하는 Pod들의 IP·포트 목록을 `EndpointSlice`(및 `Endpoints`)로 자동 유지하며, `kube-proxy`는 이 목록을 보고 트래픽을 분산합니다.",
      whyItExists:
        "트래픽이 올라오는 중인 Pod나 라벨이 다른 구버전 Pod에 요청이 들어가면 502 에러가 발생합니다. Service와 Pod 사이에 `EndpointSlice`라는 동적 주소록을 두고 컨트롤러가 `Ready` 상태만 실시간 반영하게 하면, 무중단 롤링 업데이트와 수평 확장이 자동으로 동작합니다.",
      howItWorks: [
        "Label 매칭: EndpointSlice 컨트롤러가 Service의 `spec.selector`를 Watch하면서 해당 네임스페이스 안에서 모든 키-값이 일치하는 Pod를 찾습니다.",
        "Readiness 필터링: 매칭된 Pod라도 `ReadinessProbe`를 통과해 `Ready: True`가 아니면 `EndpointSlice`의 ready 엔드포인트에서 즉시 제외됩니다(트래픽 유입 차단).",
        "`EndpointSlice` 확장성: 기존 단일 `Endpoints` 객체 하나에 수천 개 Pod IP를 담으면 변경 시마다 전체 객체가 전파되는 병목이 있어, Kubernetes는 기본 100개 단위로 쪼개 관리하는 `EndpointSlice`를 표준으로 사용합니다.",
        "Selector 없는 수동 Service: 외부 DB나 클러스터 밖 IP를 Service 이름으로 묶고 싶을 때는 `spec.selector`를 생략하고 동일한 이름의 `Endpoints`/`EndpointSlice` 객체를 수동으로 작성해 연결할 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.selector",
          role: "Service가 트래픽을 보낼 대상 Pod를 선택하는 Label 일치 조건 (동일 Namespace 내)",
          example: "selector: { app: web, tier: backend }",
        },
        {
          name: "kubectl get endpoints / endpointslices",
          role: "Service에 실제로 연결된 Ready Pod IP 목록이 비어 있지 않은지 확인하는 1순위 진단 명령",
          example: "kubectl get endpoints web-svc",
        },
      ],
      mentalModel:
        "`Service`는 회사의 대표 전화번호, `spec.selector`는 '상담원 명찰 필터', `EndpointSlice`는 '지금 자리에서 통화 가능한(`Ready`) 상담원 내선 번호 실시간 명부'입니다.",
    },
    {
      id: "port-targetport-nodeport-flow",
      term: "`port` · `targetPort` · `nodePort` 패킷 방향성과 Named Port",
      englishTerm: "Service Port Mapping · ContainerPort Target",
      oneLineDef:
        "클라이언트가 호출하는 Service 가상 포트가 `port`, 그 트래픽이 실제 Pod 컨테이너로 전달되는 목적지 포트가 `targetPort`, Worker Node 외부로 개방되는 포트가 `nodePort`입니다.",
      whyItExists:
        "컨테이너 앱은 비루트 실행 등을 위해 `8080`이나 `3000`번 포트를 열더라도, 호출하는 쪽에서는 표준 포트(`80`)로 통일해 부르고 싶을 때가 많습니다. `port`와 `targetPort`를 분리하면 내부 컨테이너 포트를 바꿔도 호출자 코드를 수정할 필요가 없습니다.",
      howItWorks: [
        "`port` (필수): Service의 ClusterIP에서 수신 대기하는 포트입니다. 다른 Pod가 `http://web-svc:80`으로 부르면 이 `port: 80`으로 들어옵니다.",
        "`targetPort` (생략 시 `port`와 동일): 패킷이 최종적으로 도착하는 Pod 컨테이너의 포트 번호(또는 Pod에 정의된 `ports[*].name` 문자열, 예: `http-web`)입니다.",
        "`nodePort` (NodePort/LoadBalancer 전용): 각 Worker Node의 IP에 열리는 포트(`30000`~`32767` 기본 범위)입니다. 생략하면 API 서버가 범위 내에서 무작위 포트를 자동 할당합니다.",
        "다중 포트(Multi-port) 규칙: Service `spec.ports` 배열에 포트를 2개 이상 정의할 때는 **모든 포트 항목에 `name`을 반드시 명시**해야 합니다(예: `name: http`, `name: metrics`).",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.ports[*].port",
          role: "Service ClusterIP가 노출하는 포트 (Ingress/클라이언트가 호출하는 번호)",
          example: "port: 80",
        },
        {
          name: "spec.ports[*].targetPort",
          role: "Pod 컨테이너가 실제로 리슨 중인 포트 번호 또는 Named Port 이름",
          example: "targetPort: 8080 (또는 targetPort: http)",
        },
        {
          name: "spec.ports[*].nodePort",
          role: "클러스터 외부에서 `<NodeIP>:<nodePort>`로 접근할 때 쓰는 노드 포트 (`30000-32767`)",
          example: "nodePort: 30080",
        },
      ],
      mentalModel:
        "패킷 여정은 항상 `외부(nodePort: 30080)` → `Service VIP(port: 80)` → `Pod 컨테이너(targetPort: 8080)` 순서로 좁혀 들어갑니다.",
    },
    {
      id: "service-types-clusterip-nodeport-lb",
      term: "Service 4대 타입 (`ClusterIP` · `NodePort` · `LoadBalancer` · `ExternalName`)",
      englishTerm: "Service Types · Network Exposure Hierarchy",
      oneLineDef:
        "`ClusterIP`(클러스터 내부) ⊂ `NodePort`(모든 노드 포트 추가 개방) ⊂ `LoadBalancer`(클라우드 L4 로드밸런서 연동) 순으로 상위 타입이 하위 타입을 포함하며, `ExternalName`은 IP 없이 DNS CNAME 별칭만 반환합니다.",
      whyItExists:
        "내부 DB는 외부 인터넷에 절대 노출되면 안 되고(`ClusterIP`), 온프레미스 테스트나 Ingress Controller 앞단은 노드 포트가 필요하며(`NodePort`), 클라우드 프로덕션 진입점은 자동 프로비저닝된 공인 IP(`LoadBalancer`)가 필요합니다. 노출 범위에 따라 계층적 타입을 선택합니다.",
      howItWorks: [
        "`ClusterIP` (기본값): 클러스터 내부에서만 접근 가능한 가상 IP를 할당합니다. 또한 `clusterIP: None`을 지정하면 VIP를 만들지 않고 DNS가 Pod IP들을 직접 반환하는 **Headless Service**가 됩니다.",
        "`NodePort`: 내부적으로 `ClusterIP`를 먼저 생성한 뒤, 클러스터의 **모든 노드**(Pod가 안 떠 있는 노드 포함)에 동일한 `nodePort`를 열어 들어온 트래픽을 `kube-proxy`로 라우팅합니다.",
        "`LoadBalancer`: `ClusterIP`와 `NodePort`를 모두 만든 뒤 `cloud-controller-manager`가 클라우드 공급자(AWS NLB/ALB, GCP LB 등)에게 외부 로드밸런서를 요청해 `status.loadBalancer.ingress`에 공인 IP/호스트명을 채웁니다.",
        "`ExternalName`: `selector`나 ClusterIP 없이 `spec.externalName: db.example.com`을 지정하면 CoreDNS가 해당 서비스 조회 시 `CNAME` 레코드를 반환합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.type",
          role: "Service 노출 방식 지정 (기본 `ClusterIP`)",
          example: "type: NodePort",
        },
        {
          name: "spec.clusterIP: None",
          role: "가상 IP를 할당하지 않는 Headless Service 선언 (StatefulSet 필수)",
          example: "clusterIP: None",
        },
        {
          name: "spec.externalName",
          role: "클러스터 외부 도메인으로 CNAME 리다이렉트 (`type: ExternalName`)",
          example: "externalName: my.database.example.com",
        },
      ],
      comparison: {
        title: "Service 4가지 타입 비교",
        headers: ["Service Type", "접근 가능 범위", "할당되는 네트워크 자원"],
        rows: [
          [
            "`ClusterIP` (기본)",
            "클러스터 내부 Pod·노드만",
            "내부 가상 IP (`ClusterIP`) + DNS",
          ],
          [
            "`NodePort`",
            "외부에서 `<NodeIP>:<nodePort>` 접근",
            "`ClusterIP` + 모든 노드의 `30000-32767` 포트",
          ],
          [
            "`LoadBalancer`",
            "외부 공인 IP / 클라우드 LB DNS",
            "`ClusterIP` + `NodePort` + 클라우드 외부 LB",
          ],
          [
            "`ExternalName`",
            "내부 Pod가 외부 도메인을 짧은 이름으로 조회",
            "VIP 없음 (CoreDNS `CNAME` 레코드 반환)",
          ],
        ],
      },
      mentalModel:
        "`ClusterIP`는 사내 내선 번호, `NodePort`는 건물 모든 출입구 경비실 직통 번호, `LoadBalancer`는 건물 앞 대표 공용 안내데스크입니다. 안내데스크(`LoadBalancer`)를 세우면 뒤에서 경비실(`NodePort`)과 내선(`ClusterIP`)도 함께 쓰입니다.",
    },
    {
      id: "kube-proxy-and-session-affinity",
      term: "`kube-proxy` 분산 메커니즘과 `sessionAffinity` · `externalTrafficPolicy`",
      englishTerm: "iptables/IPVS DNAT · ClientIP Affinity & Local Policy",
      oneLineDef:
        "`kube-proxy`는 기본 랜덤 라운드로빈 방식으로 패킷을 분산하며, `sessionAffinity: ClientIP`로 동일 클라이언트 고정, `externalTrafficPolicy: Local`로 불필요한 노드 간 홉(hop) 제거 및 원본 클라이언트 IP 보존을 제어합니다.",
      whyItExists:
        "기본 설정에서 `NodePort`로 들어온 패킷은 다른 노드에 있는 Pod로 SNAT 되어 전달되므로 백엔드 앱이 진짜 클라이언트 IP를 잃어버립니다. 또한 상태가 잠시 유지돼야 하는 세션은 같은 Pod로 붙어야 할 때가 있어 두 옵션으로 트래픽 흐름을 제어합니다.",
      howItWorks: [
        "`kube-proxy` 무작위 분산: `iptables` 모드에서는 엔드포인트 개수만큼 확률 규칙을 걸어 패킷을 분산하고, `IPVS` 모드에서는 해시 테이블(라운드로빈 등)로 대규모 Service에서도 O(1) 성능을 유지합니다.",
        "`sessionAffinity: ClientIP`: 기본 `None` 대신 `ClientIP`를 지정하면 같은 출발지 IP의 연결을 일정 시간(`sessionAffinityConfig.clientIP.timeoutSeconds`, 기본 `10800`초) 동안 동일한 백엔드 Pod로 고정합니다.",
        "`externalTrafficPolicy: Cluster` (기본): 외부 트래픽이 Pod가 없는 노드 B로 들어와도 노드 A의 Pod로 2차 포워딩합니다(트래픽 균등 분산, 단 SNAT로 클라이언트 IP 손실).",
        "`externalTrafficPolicy: Local`: 트래픽을 받은 노드 로컬에 떠 있는 Pod로만 전달해 추가 네트워크 홉을 없애고 원본 클라이언트 IP를 보존합니다(단, 해당 노드에 Pod가 없으면 드롭됨).",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.sessionAffinity",
          role: "동일 클라이언트 IP를 같은 Pod로 고정할지 여부 (`None` | `ClientIP`)",
          example: "sessionAffinity: ClientIP",
        },
        {
          name: "spec.externalTrafficPolicy",
          role: "`NodePort`/`LoadBalancer` 외부 트래픽의 노드 간 포워딩 및 소스 IP 보존 제어",
          example: "externalTrafficPolicy: Local",
        },
      ],
      mentalModel:
        "`externalTrafficPolicy: Cluster`는 '아무 매장 입구로 들어가도 본사가 빈 지점으로 택배를 다시 보내 주는 방식(단 보낸 사람 주소가 매장 주소로 바뀜)', `Local`은 '그 매장에 실제 직원이 있을 때만 손님을 직접 맞이해 손님 명함을 그대로 받는 방식'입니다.",
    },
  ],
  architectureDiagram: `  [External Client]
          |
          v  (<NodeIP>:30080  /  or LoadBalancer VIP:80)
  +------- Worker Node ---------------------------------------------+
  |  kube-proxy (iptables / IPVS DNAT rules)                        |
  |       ^                                                         |
  |       | watches                                                 |
  |  Service: web-svc (type: NodePort)                              |
  |   clusterIP: 10.96.45.12 | port: 80 -> targetPort: 8080         |
  |   selector: { app: web }                                        |
  +-------+---------------------------------------------------------+
          |  selects Ready Pods via EndpointSlice (10.244.1.5:8080, 10.244.2.9:8080)
          v
  +-----------------------+       +-----------------------+
  | Pod: web-1 (Ready)    |       | Pod: web-2 (Ready)    |
  | containerPort: 8080   |       | containerPort: 8080   |
  +-----------------------+       +-----------------------+`,
  coreConcepts: [
    {
      title: "1. `kubectl expose`로 5초 만에 Service 만들기",
      summary:
        "기존 Pod나 Deployment의 라벨을 그대로 승계해 Service를 만들 때는 `kubectl expose`가 가장 빠르고 안전합니다.",
      bullets: [
        "`kubectl expose deployment web --port=80 --target-port=8080 --type=NodePort --name=web-svc`는 Deployment의 `selector` 라벨을 자동으로 복사합니다.",
        "특정 `nodePort` 번호(예: `30080`)를 지정해야 할 때는 `--dry-run=client -o yaml > svc.yaml`로 뽑은 뒤 `nodePort: 30080` 한 줄만 추가해 `apply`하세요.",
      ],
    },
    {
      title: "2. 연결 안 될 때 1순위 확인: `kubectl get endpoints`",
      summary:
        "Service는 만들어졌는데 curl이 Connection refused 또는 Timeout이 나면 90%는 `Endpoints` 문제입니다.",
      bullets: [
        "`kubectl get endpoints <svc>` 결과가 `<none>`이면 Service `selector` 오타 또는 Pod의 `Ready` 실패(ReadinessProbe 실패)가 원인입니다.",
        "Endpoints에 IP:포트가 보이는데도 연결이 실패하면 `targetPort`가 실제 Pod 컨테이너가 리슨하는 포트와 다른지 확인하세요.",
      ],
    },
    {
      title: "3. Multi-Port Service의 `name` 필수 규칙",
      summary:
        "단일 포트 Service는 `ports[*].name`을 생략할 수 있지만 포트가 2개 이상이면 필수입니다.",
      bullets: [
        "예: HTTP(`80`)와 Metrics(`9090`)를 한 Service에 묶을 때 각 항목에 `name: http`, `name: metrics`를 적지 않으면 API 서버가 거부합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "service-expose-bash",
      title: "kubectl expose 및 create service 명령형 생성 워크플로",
      description:
        "Deployment/Pod에 연결되는 `ClusterIP`·`NodePort` Service를 빠르게 생성하고 `Endpoints`를 즉시 확인하는 루틴입니다.",
      language: "bash",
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
        "Pod의 `ports[*].name`과 Service의 `targetPort: http`를 연결하고, `nodePort: 30080`을 명시한 표준 구성입니다.",
      language: "yaml",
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
        "임시 Pod에서 내부 ClusterIP 호출, 노드 IP로 NodePort 호출, 로컬 포트 포워딩으로 빠르게 동작을 검증합니다.",
      language: "bash",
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
      trap: "Service `targetPort`를 Pod의 실제 리슨 포트(`8080`)가 아니라 Service의 `port`(`80`)로 맞춰 적어 `Connection refused` 발생",
      reason:
        "`targetPort`를 생략하면 `port`와 같은 값으로 기본 설정되므로, 컨테이너가 `8080`을 열고 있을 때 `targetPort: 8080`을 명시하지 않으면 `80`으로 패킷을 보내 연결이 거부됩니다.",
      fix: "`kubectl get pod <name> -o jsonpath='{.spec.containers[*].ports}'` 또는 앱 설정을 확인해 컨테이너의 실제 리슨 포트를 `targetPort`에 넣으세요.",
    },
    {
      trap: "`kubectl create service clusterip`로 Service를 생성해 Pod 라벨과 `selector`가 어긋남",
      reason:
        "`kubectl create service`는 기본적으로 `app=<svc-name>`을 selector로 자동 생성하기 때문에 기존 Pod의 라벨(`tier=web` 등)과 달라 `Endpoints`가 비어 있게 됩니다.",
      fix: "기존 Deployment/Pod를 노출할 때는 항상 `kubectl expose`를 사용하거나 생성 전 `selector` 라벨을 `kubectl get pods --show-labels`로 대조하세요.",
    },
    {
      trap: "`nodePort`에 `8080`이나 `33000`처럼 허용 범위(`30000`~`32767`) 밖의 번호를 입력해 생성 거부됨",
      reason:
        "Kubernetes API 서버는 NodePort 포트를 기본 `30000-32767` 범위로 제한 검증합니다.",
      fix: "문제에서 지정한 `nodePort`가 30000~32767 사이인지 확인하고, 별도 지정이 없으면 생략해 자동 할당을 받으세요.",
    },
    {
      trap: "Pod가 다른 네임스페이스에 있는데 Service를 `default`에 만들어 `Endpoints`가 `<none>`으로 표시됨",
      reason:
        "Service의 `selector`는 오직 **자신과 같은 네임스페이스** 안의 Pod만 선택할 수 있습니다.",
      fix: "`kubectl get svc,pods -n <target-ns>`로 Service와 대상 Pod가 같은 네임스페이스에 있는지 확인하세요.",
    },
  ],
  watchChecklist: [
    "`Service`가 `spec.selector`를 통해 `Ready` 상태 Pod만 `EndpointSlice`/`Endpoints`에 등록하는 과정을 설명할 수 있다.",
    "`port`, `targetPort`, `nodePort` 각각의 방향과 `nodePort` 기본 범위(`30000-32767`)를 정확히 구분할 수 있다.",
    "`ClusterIP`, `NodePort`, `LoadBalancer`, `ExternalName` 및 `clusterIP: None`(Headless)의 차이를 안다.",
    "`kubectl expose`로 YAML을 빠르게 생성하고 `kubectl get endpoints`로 연결 실패 원인을 5초 내 진단할 수 있다.",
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
