import type { CsStudyArticle } from "../cs-study/types";

export const k8sMasterStudy: CsStudyArticle = {
  slug: "kubernetes",
  episodeNumber: "K8S · 15 Slides",
  stageLabel: "Kubernetes · Core Architecture & Troubleshooting",
  title: "쿠버네티스 마스터리: 핵심 아키텍처부터 실전 트러블슈팅까지",
  subtitle:
    "Control Plane과 Worker Node의 선언적 제어 루프부터 무중단 배포, Service/Ingress/NetworkPolicy, 스토리지·리소스 격리, CKAD 진단 흐름도까지 한 번에 관통한다.",
  readingMinutes: 18,
  hook: "Deployment의 replicas를 3으로 고쳤을 뿐인데 왜 새 파드가 뜨고 로드밸런서 라우팅 테이블까지 자동으로 바뀔까요? 반대로 파드는 Running인데 왜 외부 트래픽이 안 들어오거나 Exit Code 137로 조용히 죽을까요? 쿠버네티스는 명령을 한 번 실행하고 끝내는 스크립트가 아니라, etcd에 기록된 '원하는 상태(Desired State)'를 향해 수많은 컨트롤러가 끊임없이 수렴(Reconciliation)하는 분산 제어 시스템입니다.",
  learningGoals: [
    "Control Plane(API Server·etcd·Scheduler·Controller Manager)과 Worker Node(Kubelet·kube-proxy·CRI)가 Watch/Reconcile 루프로 협업하는 구조를 설명할 수 있다.",
    "Deployment 롤링 업데이트, Readiness/Liveness Probe, PreStop 훅, ConfigMap/Secret 주입을 조합해 무중단 배포 파이프라인을 설계할 수 있다.",
    "Service(ClusterIP/NodePort/LoadBalancer) · CoreDNS · Ingress · NetworkPolicy · RBAC으로 네트워크 라우팅과 제로 트러스트 보안을 구성할 수 있다.",
    "PV/PVC 동적 프로비저닝, Requests/Limits(OOMKilled·CPU Throttling), cAdvisor → Metrics Server → HPA 메트릭 파이프라인과 장애 진단 흐름을 실무에 적용할 수 있다.",
  ],
  heroSlide: {
    imagePath: "/images/k8s-slides/slide-01.jpg",
    alt: "조타륜을 중심으로 각 워커 노드와 클러스터 컴포넌트를 제어하는 쿠버네티스 핵심 아키텍처 청사진",
    caption:
      "SLIDE 01 · 쿠버네티스 마스터리: 선언적 상태 수렴(Reconciliation)과 인프라 오케스트레이션 전체 조감도",
  },
  chapters: [
    {
      id: "ch1-cluster-architecture",
      number: "01",
      title: "두뇌와 수족의 분업 — Control Plane & Worker Node",
      lead: "쿠버네티스의 모든 동작은 '오직 API Server만이 etcd와 대화한다'는 단일 관문 원칙과 비동기 Watch 루프에서 출발합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 2,
          imagePath: "/images/k8s-slides/slide-02.jpg",
          title: "클러스터 마스터 청사진: Control Plane과 Worker Node",
          detailSlug: "slide-02-control-plane-worker-node",
          caption:
            "kubectl 명령은 kube-apiserver로 들어가 etcd에 영속화되고, Scheduler와 Controller Manager가 Watch 이벤트로 반응한 뒤, Worker Node의 Kubelet과 kube-proxy가 실제 컨테이너와 네트워크 규칙을 맞춥니다.",
          keyInsight:
            "모든 컴포넌트는 서로 직접 RPC를 쏘지 않고 API Server의 Watch 스트림을 구독해 Desired State와 Current State의 차이를 메웁니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "쿠버네티스를 처음 볼 때 가장 많이 오해하는 지점은 `kubectl apply`를 치면 마스터가 워커 노드에 SSH처럼 직접 명령을 꽂아 넣는다고 생각하는 것입니다. 실제로는 **모든 컴포넌트가 `kube-apiserver`만 바라보는 허브-스포크(Hub-and-Spoke) 구조**입니다. `etcd`에 직접 접근할 수 있는 컴포넌트도 오직 `kube-apiserver`뿐이며, 인증(AuthN)·인가(AuthZ)·Admission Control을 통과한 상태 변경만 Raft 합의 기반의 `etcd`에 기록됩니다.",
            "상태가 기록되면 `kube-scheduler`는 `nodeName`이 비어 있는 새 Pod를 Watch로 감지해 필터링(Predicates)과 점수 산정(Priorities)을 거쳐 최적 노드를 배정합니다. 이어서 해당 노드의 `kubelet`이 자기 노드에 할당된 Pod 스펙을 보고 Container Runtime(containerd/CRI-O)에 컨테이너 생성을 지시하고, `kube-proxy`는 Service와 EndpointSlice 변화를 감지해 노드의 `iptables` 또는 `IPVS` 규칙을 갱신합니다.",
          ],
        },
        {
          type: "callout",
          variant: "insight",
          title: "왜 직접 명령(Imperative) 대신 Level-triggered Reconcile인가?",
          body: "분산 시스템에서는 네트워크 단절이나 컨트롤러 재시작으로 이벤트 알림(Edge)을 놓칠 수 있습니다. 쿠버네티스 컨트롤러는 '방금 Pod가 하나 죽었다'는 단발 이벤트만 믿지 않고, 주기적으로 `etcd`의 Desired State와 클러스터의 Current State 전체를 대조(Level-triggered)해 어긋난 만큼 다시 맞춥니다. 덕분에 어떤 컴포넌트가 잠깐 죽었다 살아나도 상태가 유실되지 않습니다.",
        },
        {
          type: "code",
          title: "Control Plane 컴포넌트 상태 점검 및 API Server 리소스 버전 확인",
          language: "bash",
          code: `# 1) Control Plane 핵심 파드 및 노드 상태 확인
kubectl get nodes -o wide
kubectl get pods -n kube-system -l tier=control-plane

# 2) kube-apiserver 헬스체크 및 etcd 연동 엔드포인트 확인
kubectl get --raw='/readyz?verbose' | grep -E 'etcd|informer|poststarthook'

# 3) 리소스 Watch 메커니즘 확인 (resourceVersion 기반 스트리밍)
kubectl get pods -A --watch --output-watch-events`,
          explanation:
            "`/readyz?verbose`를 보면 API Server가 etcd 연결, Informer 캐시 동기화, 각종 훅이 준비되었는지 검증한 뒤에야 트래픽을 받는다는 점을 확인할 수 있습니다. 모든 컨트롤러와 kubelet은 `resourceVersion`을 기준점으로 Watch 스트림을 유지합니다.",
        },
      ],
      thinkFirst: {
        question:
          "운영 중인 클러스터에서 Control Plane의 `kube-scheduler`와 `kube-controller-manager`가 동시에 잠깐 다운되었다면, 이미 워커 노드에서 트래픽을 받고 있던 웹 서비스 Pod들도 즉시 중단될까요?",
        hint: "실제 컨테이너를 살려 두고 네트워크 패킷을 포워딩하는 주체가 어느 노드에 있는지 구분해 보세요.",
        answer:
          "아닙니다. 이미 워커 노드에 배치되어 실행 중인 컨테이너(`containerd` + `kubelet`)와 로컬 `iptables/IPVS` 규칙(`kube-proxy`)은 Control Plane이 잠시 멈춰도 기존 상태를 유지한 채 정상적으로 트래픽을 처리합니다. 다만 그 시간 동안 **새 Pod 스케줄링, 죽은 Pod 재시작/대체(ReplicaSet 보정), HPA 스케일링** 같은 제어 루프가 멈출 뿐입니다.",
        backendTakeaway:
          "Control Plane 장애는 '현재 트래픽 즉시 전멸'보다 '오토힐링·오토스케일링 마비'로 나타납니다. 그래서 Control Plane과 `etcd`는 반드시 홀수 노드(3대 이상) HA로 격리 운영해야 합니다.",
      },
    },
    {
      id: "ch2-workload-deployment",
      number: "02",
      title: "워크로드와 무중단 배포 — Pod, Deployment, Probes, ConfigMap/Secret",
      lead: "단일 Pod를 직접 띄우지 않고 Controller에 위임하는 이유와, 롤링 업데이트 도중 502 에러 한 건도 내지 않기 위한 수명 주기 제어 장치를 다룹니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 3,
          imagePath: "/images/k8s-slides/slide-03.jpg",
          title: "쿠버네티스의 원자적 단위: Pod 라이프사이클과 내부 구조",
          detailSlug: "slide-03-pod-lifecycle-structure",
          caption:
            "Pod는 Pending → Running → Succeeded/Failed 상태 전이를 거치며, Main Container 외에 사전 초기화용 Init Container와 라이브 디버깅용 Ephemeral Container를 품을 수 있습니다.",
          keyInsight:
            "Pod는 단순 컨테이너 묶음이 아니라, Pause 컨테이너가 만든 Network/IPC 네임스페이스와 볼륨을 공유하는 최소 스케줄링 단위입니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "컨테이너 하나만 띄워도 되는데 굳이 **Pod**라는 껍데기를 한 겹 더 둔 이유는 **공유 문맥(Shared Context)** 때문입니다. Pod가 생성되면 Kubelet은 먼저 `pause`라는 작은 인프라 컨테이너를 띄워 네트워크 네임스페이스(Pod IP, 포트 공간)와 IPC 네임스페이스를 확보합니다. 그 뒤 같은 Pod 안에 들어온 `Init Container`, `Main Container`, 사이드카 컨테이너들은 모두 `localhost`로 통신하고 같은 볼륨을 마운트할 수 있습니다.",
            "**Init Container**는 메인 앱이 뜨기 전에 DB 마이그레이션이나 선행 서비스 Readiness 확인을 끝까지 실행하고 종료(Run to completion)되는 단계를 보장합니다. 반면 **Ephemeral Container**(`kubectl debug`)는 Distroless/Scratch처럼 셸조차 없는 운영 컨테이너가 장애 났을 때, 이미지를 재배포하지 않고 실행 중인 Pod의 네임스페이스에 디버깅 툴을 동적으로 꽂아 넣는 용도입니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 4,
          imagePath: "/images/k8s-slides/slide-04.jpg",
          title: "워크로드 자동화: Deployment와 무중단 롤링 업데이트",
          detailSlug: "slide-04-deployment-rolling-update",
          caption:
            "Deployment는 버전별 ReplicaSet을 분리 관리하며 `maxSurge`와 `maxUnavailable`(기본 25%) 정책에 따라 V1 Pod를 줄이고 V2 Pod를 늘리며, 롤백을 위해 이전 ReplicaSet 기록을 보존합니다.",
          keyInsight:
            "무중단 배포의 핵심은 새 Pod가 `Running`이 아니라 `Ready` 상태가 된 뒤에야 기존 Pod를 종료하고 트래픽을 끊는 순서 제어에 있습니다.",
        },
        {
          type: "slide",
          slideNumber: 5,
          imagePath: "/images/k8s-slides/slide-05.jpg",
          title: "목적에 맞는 컨트롤러 선택: Deployment · StatefulSet · DaemonSet · Job",
          detailSlug: "slide-05-workload-controllers",
          caption:
            "Stateless 웹 API는 Deployment, 고정 네트워크 ID와 개별 PVC가 필요한 DB/브로커는 StatefulSet, 노드당 에이전트 1개 보장은 DaemonSet, 완료 후 종료되는 배치는 Job/CronJob을 선택합니다.",
          keyInsight:
            "워크로드의 상태 유지 여부(Statefulness)와 노드 배치 토폴로지(Topology)가 컨트롤러 선택을 결정합니다.",
        },
        {
          type: "slide",
          slideNumber: 9,
          imagePath: "/images/k8s-slides/slide-09.jpg",
          title: "설정의 디커플링: ConfigMap과 Secret 주입 구조",
          detailSlug: "slide-09-configmap-secret",
          caption:
            "컨테이너 이미지를 다시 빌드하지 않고도 환경 변수(`env`/`envFrom`)나 볼륨 마운트(`volumeMounts`)로 설정과 민감 정보를 주입하며, 볼륨 마운트 방식은 파일 시스템 실시간 동기화를 지원합니다.",
          keyInsight:
            "Secret은 기본 Base64 인코딩일 뿐 암호화가 아니므로 etcd 암호화(EncryptionConfiguration)와 RBAC 최소 권한이 반드시 동반되어야 합니다.",
        },
        {
          type: "callout",
          variant: "backend-tip",
          title: "무중단 배포(Zero-Downtime)가 실제로 깨지는 지점: Endpoints 전파와 Grace Period",
          body: "Pod가 Terminating 상태에 들어가면 Kubelet이 `SIGTERM`을 보내는 일과 Control Plane이 Service의 EndpointSlice에서 해당 Pod IP를 지우고 각 노드의 `kube-proxy` iptables를 갱신하는 일이 **비동기로 동시에** 벌어집니다. 앱이 `SIGTERM`을 받자마자 10ms 만에 소켓을 닫아버리면, 아직 iptables 규칙이 갱신되지 않은 다른 노드의 Ingress가 죽은 Pod로 요청을 보내 **502 Bad Gateway**가 터집니다. 이를 막으려면 `preStop: sleep 5~10`으로 Endpoint 제거가 전파될 시간을 벌고, 앱 내부에서 Graceful Shutdown으로 처리 중인 요청을 마무리해야 합니다.",
        },
        {
          type: "code",
          title: "무중단 Spring/Go API를 위한 Deployment (Probes + PreStop + ConfigMap/Secret)",
          language: "yaml",
          code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: order-api
spec:
  replicas: 4
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1        # 업데이트 중 최대 5개까지 확장 허용
      maxUnavailable: 0  # 기존 Pod가 최소 4개 Ready 유지
  selector:
    matchLabels:
      app: order-api
  template:
    metadata:
      labels:
        app: order-api
    spec:
      terminationGracePeriodSeconds: 40
      containers:
        - name: app
          image: registry.example.com/order-api:v2.4.1
          ports:
            - containerPort: 8080
          envFrom:
            - configMapRef:
                name: order-api-config
          env:
            - name: DB_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: order-db-secret
                  key: password
          startupProbe:
            httpGet: { path: /actuator/health/liveness, port: 8080 }
            failureThreshold: 30
            periodSeconds: 2
          readinessProbe:
            httpGet: { path: /actuator/health/readiness, port: 8080 }
            periodSeconds: 5
          livenessProbe:
            httpGet: { path: /actuator/health/liveness, port: 8080 }
            periodSeconds: 10
          lifecycle:
            preStop:
              exec:
                command: ["sh", "-c", "sleep 5"]`,
          explanation:
            "`startupProbe`가 기동이 느린 JVM 앱을 보호하고, `readinessProbe`가 준비된 Pod에만 트래픽을 붙이며, `maxUnavailable: 0`과 `preStop` 5초 대기가 결합되어 배포 순간에도 패킷 유실이 발생하지 않습니다.",
        },
      ],
      thinkFirst: {
        question:
          "Deployment에 `ConfigMap`을 환경 변수(`envFrom`)로 주입한 상태에서 `kubectl edit configmap`으로 로그 레벨을 `DEBUG`로 바꿨습니다. 그런데 실행 중인 Pod 안의 앱은 왜 새 로그 레벨을 반영하지 못할까요? 반대로 볼륨 마운트(`volumeMounts`)를 쓰면 어떻게 다를까요?",
        hint: "리눅스 프로세스의 환경 변수(`environ`)가 어느 시점에 고정되는지, 그리고 ConfigMap 볼륨의 심볼릭 링크 갱신 메커니즘을 떠올려 보세요.",
        answer:
          "리눅스 프로세스의 환경 변수는 컨테이너가 시작(`exec`)될 때 메모리에 복사되어 고정되므로, 실행 중에 `ConfigMap`을 고쳐도 이미 뜬 Pod의 환경 변수는 바뀌지 않습니다(Deployment Rollout 재시작 필요). 반면 **볼륨 마운트**는 Kubelet이 주기적으로 ConfigMap 변경을 감지해 파일 시스템의 원자적 심볼릭 링크(`..data`)를 교체하므로, 앱이 파일 변경을 감시(Watch/Reload)한다면 재시작 없이 반영됩니다. 단, `subPath` 마운트 시에는 심볼릭 링크 갱신이 비활성화되어 자동 반영되지 않습니다.",
        backendTakeaway:
          "운영에서 ConfigMap 변경 시 안전하게 모든 파드를 재시작하려면 `helm`의 `checksum/config` 어노테이션을 Pod 템플릿에 넣어 롤링 업데이트가 자동 트리거되도록 구성합니다.",
      },
    },
    {
      id: "ch3-networking-security",
      number: "03",
      title: "네트워킹, 인그레스 & 보안 — Service · Ingress · NetworkPolicy · RBAC",
      lead: "수시로 생기고 사라지는 Pod IP 위에서 안정적인 서비스 디스커버리를 구축하고, L7 진입 관문부터 Pod 간 마이크로세그멘테이션과 API 권한까지 잠그는 계층입니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 6,
          imagePath: "/images/k8s-slides/slide-06.jpg",
          title: "트래픽의 안정적 관문: Service 타입과 EndpointSlices 라우팅",
          detailSlug: "slide-06-service-endpoints",
          caption:
            "ClusterIP(클러스터 내부 가상 IP), NodePort(모든 워커 노드의 30000~32767 포트 개방), LoadBalancer(클라우드 LB 연동)로 노출 방식을 결정하며, 뒤쪽 Pod 목록은 EndpointSlices가 Label 매칭으로 실시간 유지합니다.",
          keyInsight:
            "Service는 가상 VIP일 뿐 실제 패킷 전달은 각 노드의 kube-proxy(iptables/IPVS) 또는 eBPF가 EndpointSlices 목록을 보고 수행합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "Pod는 재시작되거나 다른 노드로 옮겨질 때마다 IP가 바뀝니다. **Service**는 바뀌지 않는 가상 IP(`ClusterIP`)와 클러스터 내부 DNS 이름(`order-api.prod.svc.cluster.local`, **CoreDNS** 관리)을 부여해 호출자가 개별 Pod IP를 몰라도 되게 만듭니다. 실제로 백엔드 Pod 목록을 추적하는 객체는 **EndpointSlices**(구 `Endpoints`의 확장판으로 대규모 클러스터에서 갱신 트래픽을 줄이기 위해 100개 단위로 슬라이스 분할)입니다.",
            "주의할 점은 `readinessProbe`에 실패한 Pod는 여전히 살아 있더라도 `EndpointSlices`의 `ready: false` 상태가 되어 Service 로드밸런싱 대상에서 즉시 빠진다는 점입니다. 반대로 Service의 `selector` 라벨과 Pod의 `labels`가 한 글자라도 어긋나면 Pod가 `Running`이어도 EndpointSlices가 비어 트래픽이 전혀 들어오지 않습니다.",
          ],
        },
        {
          type: "slide",
          slideNumber: 7,
          imagePath: "/images/k8s-slides/slide-07.jpg",
          title: "L7 라우팅과 마이크로세그멘테이션: Ingress & NetworkPolicy",
          detailSlug: "slide-07-ingress-networkpolicy",
          caption:
            "Layer 1(Ingress)이 도메인/경로 기반 HTTP/HTTPS L7 라우팅을 맡고, Layer 2(NetworkPolicy)는 기본적으로 모두 열려 있던 Pod 간 통신을 화이트리스트 기반 격리로 바꿉니다.",
          keyInsight:
            "NetworkPolicy가 1개라도 적용되는 순간 해당 Pod는 명시된 Ingress/Egress 규칙 외 모든 트래픽이 차단(Default Deny)됩니다.",
        },
        {
          type: "slide",
          slideNumber: 10,
          imagePath: "/images/k8s-slides/slide-10.jpg",
          title: "제로 트러스트 보안 뼈대: RBAC (인증과 인가)",
          detailSlug: "slide-10-rbac-security",
          caption:
            "Subject(User 또는 Pod용 ServiceAccount)에게 RoleBinding/ClusterRoleBinding을 통해 Role/ClusterRole의 API Groups·Resources·Verbs 권한을 최소한으로 부여합니다.",
          keyInsight:
            "RBAC은 기본적으로 모든 권한을 거부(Deny-by-Default)하며 허용 규칙만 합산(Additive)하는 구조이므로, 애플리케이션 Pod에는 기본 `default` ServiceAccount 대신 전용 SA를 부여해야 합니다.",
        },
        {
          type: "table",
          title: "Service 노출 타입 비교와 L4 vs L7 경계",
          headers: ["타입", "노출 범위", "동작 계층", "실무 사용처"],
          rows: [
            [
              "ClusterIP (기본값)",
              "클러스터 내부 전용 VIP",
              "L4 (TCP/UDP)",
              "마이크로서비스 간 내부 API 호출, Redis/DB 접근",
            ],
            [
              "NodePort",
              "모든 워커 노드 IP + 30000~32767 포트",
              "L4 (TCP/UDP)",
              "온프레미스 외부 LB 백엔드 타겟, 테스트 환경 직접 노출",
            ],
            [
              "LoadBalancer",
              "클라우드 외부 LB IP (AWS NLB/ALB 등)",
              "L4 (또는 Ingress Controller 연결)",
              "Ingress Controller 진입점 1개에만 연결해 비용 절감",
            ],
            [
              "Ingress (L7 리소스)",
              "도메인/Path 기반 HTTP·HTTPS 라우팅",
              "L7 (TLS 종료, Host/Path 분기)",
              "단일 외부 LB 뒤에 수십 개 서비스 라우팅 통합",
            ],
          ],
        },
        {
          type: "code",
          title: "Default-Deny NetworkPolicy + Ingress Controller로부터의 8080 포트만 허용",
          language: "yaml",
          code: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-only-ingress-to-order-api
  namespace: prod
spec:
  podSelector:
    matchLabels:
      app: order-api
  policyTypes:
    - Ingress
  ingress:
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: ingress-nginx
          podSelector:
            matchLabels:
              app.kubernetes.io/name: ingress-nginx
      ports:
        - protocol: TCP
          port: 8080`,
          explanation:
            "이 NetworkPolicy가 적용되면 `prod` 네임스페이스의 `order-api` 파드는 `ingress-nginx` 네임스페이스의 인그레스 컨트롤러에서 오는 TCP 8080 트래픽만 허용하고, 같은 네임스페이스 안의 다른 침해된 파드에서 오는 직접 접근은 모두 차단합니다. (단, CNI 플러그인이 Calico/Cilium처럼 NetworkPolicy를 구현해야 동작합니다.)",
        },
      ],
      thinkFirst: {
        question:
          "보안 강화를 위해 특정 네임스페이스에 `NetworkPolicy`로 모든 Ingress/Egress를 차단하는 Default-Deny 정책을 먼저 걸었습니다. 그 직후 다른 서비스 호출을 위해 `app: order-api`로의 트래픽만 열어주었는데도 `order-api`가 `http://payment-svc:8080`을 호출할 때 계속 타임아웃(Name resolution failure)이 납니다. 무엇을 빠뜨렸을까요?",
        hint: "`payment-svc`라는 도메인 이름을 IP로 바꾸는 요청이 어디(어떤 포트)로 나가는지 생각해 보세요.",
        answer:
          "Egress Default-Deny가 걸린 상태에서 **CoreDNS(UDP/TCP 53번 포트, 보통 `kube-system` 네임스페이스)**로 나가는 DNS 질의 Egress 규칙까지 막혔기 때문입니다. Egress 정책을 화이트리스트로 잠글 때는 애플리케이션 목적지 서비스뿐 아니라 `kube-system`의 `k8s-app: kube-dns` 파드 53번 포트로의 Egress를 반드시 열어주어야 합니다.",
        backendTakeaway:
          "실무에서 Egress NetworkPolicy를 도입할 때 가장 빈번한 장애 원인이 DNS(UDP 53) 차단입니다. 테스트 환경에서 `kubectl exec ... -- nslookup`부터 확인하는 습관이 중요합니다.",
      },
    },
    {
      id: "ch4-storage-resources-observability",
      number: "04",
      title: "스토리지, 자원 격리 & 관측성 — PV/PVC · Resources · Metrics",
      lead: "컨테이너가 사라져도 데이터는 남아야 하고, 한 파드의 메모리 폭주가 노드 전체를 끌어내리지 못하도록 커널 cgroups와 스케줄링 제약을 정밀하게 걸어야 합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 8,
          imagePath: "/images/k8s-slides/slide-08.jpg",
          title: "상태의 영속성: PersistentVolume(PV)과 동적 프로비저닝",
          detailSlug: "slide-08-pv-pvc-storageclass",
          caption:
            "개발자는 PVC로 필요한 용량과 접근 모드를 요청하고, StorageClass(CSI 프로비저너)가 인프라 스토리지(AWS EBS, Ceph 등)를 즉석 생성해 PV와 PVC를 1:1 바인딩합니다.",
          keyInsight:
            "PVC와 StorageClass는 스토리지 인프라 구현 세부사항을 애플리케이션 워크로드로부터 추상화합니다.",
        },
        {
          type: "slide",
          slideNumber: 11,
          imagePath: "/images/k8s-slides/slide-11.jpg",
          title: "자원 보호와 정밀한 스케줄링: Requests/Limits · Affinity · Taints",
          detailSlug: "slide-11-resources-scheduling",
          caption:
            "Requests는 스케줄링 보장 최소선이고 Limits는 cgroups 강제 상한선입니다. 메모리 Limit 초과 시 OOMKilled(137), CPU Limit 초과 시 Throttling이 걸리며, Affinity와 Taints/Tolerations로 노드 배치를 제어합니다.",
          keyInsight:
            "CPU는 압축 가능 자원이라 Throttling으로 느려질 뿐이지만, 메모리는 비압축 자원이라 Limits를 넘기면 커널 OOM Killer가 즉시 컨테이너를 종료합니다.",
        },
        {
          type: "prose",
          paragraphs: [
            "성능 장애 상담에서 가장 흔한 원흉 중 하나가 **무분별한 CPU `limits` 설정**입니다. `requests.cpu: 500m`, `limits.cpu: 500m`으로 걸어두면 노드의 다른 코어가 놀고 있어도 리눅스 커널 CFS(Completely Fair Scheduler)가 100ms 주기마다 50ms만 쓰고 나머지 50ms를 강제로 재워버립니다(CPU Throttling). JVM 스레드 여러 개가 동시에 GC나 초기화 작업을 할 때 이 50ms 할당량을 순식간에 태워버리면 요청 응답 p99가 수백 ms씩 튑니다.",
            "반대로 **Memory `requests`와 `limits`**는 일관성 있게 관리해야 합니다. `requests`와 `limits`가 같고 CPU도 같다면 **Guaranteed QoS** 등급을 받아 노드 메모리 압박 시 가장 마지막까지 살아남지만, `requests` 없이 `limits`만 있거나 둘 다 없으면 **BestEffort**가 되어 노드 메모리 부족 시 1순위로 쫓겨납니다(Evicted).",
          ],
        },
        {
          type: "slide",
          slideNumber: 12,
          imagePath: "/images/k8s-slides/slide-12.jpg",
          title: "운영의 눈과 귀: cAdvisor · Metrics Server · HPA 파이프라인",
          detailSlug: "slide-12-metrics-observability-hpa",
          caption:
            "Kubelet 내장 cAdvisor가 컨테이너 CPU/Memory를 추출하고 Metrics Server가 이를 집계해 API Server에 공급하면, `kubectl top`과 HPA(Horizontal Pod Autoscaler)가 이를 소비해 자동 스케일아웃을 수행합니다.",
          keyInsight:
            "Metrics Server는 장기 시계열 저장소(Prometheus)가 아니라 HPA와 `kubectl top`을 위한 경량 인메모리 최신 메트릭 파이프라인입니다.",
        },
        {
          type: "code",
          title: "HPA + Requests/Limits + PodAntiAffinity 조합 실전 매니페스트",
          language: "yaml",
          code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: order-api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: order-api
  minReplicas: 3
  maxReplicas: 20
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300 # 5분간 지표가 안정된 뒤 축소 (Flapping 방지)
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70 # Pod의 requests.cpu 대비 평균 70% 기준`,
          explanation:
            "HPA의 `averageUtilization: 70`은 `limits`가 아니라 **`requests.cpu` 대비 70%**로 계산됩니다. 만약 Deployment에 `resources.requests.cpu`가 빠지면 HPA는 분모를 몰라 스케일링 자체를 수행하지 못하고 `<unknown>` 상태를 띄웁니다.",
        },
      ],
      thinkFirst: {
        question:
          "4vCPU 노드에서 실행 중인 Go/Java API 파드에 `requests.memory: 1Gi`, `limits.memory: 1Gi`를 주었는데 간헐적으로 `Exit Code 137 (OOMKilled)`이 발생합니다. 동시에 다른 팀은 `requests.cpu: 200m`, `limits.cpu: 200m`을 걸었더니 CPU 평균 사용률은 30%인데 p99 지연이 2초로 튀었습니다. 두 현상의 커널 원인을 각각 짚어보세요.",
        hint: "메모리는 비압축 자원(cgroup `memory.max`), CPU는 시간 할당량 기반 압축 자원(CFS `cpu.cfs_quota_us`)입니다.",
        answer:
          "1) 메모리 OOMKilled(137): JVM `-Xmx`나 Go GC 임계치를 컨테이너 `limits.memory(1Gi)`와 넉넉히 띄우지 않았거나 순간적인 Direct Buffer/메모리 스파이크가 cgroup `memory.max(1Gi)`를 넘겨 커널 OOM Killer가 `SIGKILL(137)`을 보낸 것입니다.\n2) CPU Throttling: `limits.cpu: 200m`은 100ms 주기당 20ms만 CPU를 쓰도록 제한합니다. 평균 사용률이 30%라도 순간 병렬 요청이 4코어에서 동시에 5ms씩만 돌아도 20ms 쿼터를 즉시 소진해, 남은 80ms 동안 강제로 스레드가 멈추면서 p99 레이턴시가 급등합니다.",
        backendTakeaway:
          "실무에서는 Memory는 `requests == limits`로 고정해 Guaranteed 메모리 안전선을 확보하고, CPU는 `requests`만 정확히 산정해 스케줄링에 쓰되 `limits`는 넉넉히 열거나(또는 Latency-critical 워크로드에서는 제거해) CFS Throttling을 피하는 전략을 많이 씁니다.",
      },
    },
    {
      id: "ch5-ecosystem-troubleshooting",
      number: "05",
      title: "생태계 확장과 실전 트러블슈팅 — CRD · Helm · CKAD 진단 흐름",
      lead: "기본 리소스(Pod·Service)를 넘어 도메인 맞춤형 API(CRD)와 패키징(Helm)으로 생태계를 확장하고, 장애 상황에서 1분 안에 원인을 좁히는 진단 알고리즘을 체화합니다.",
      blocks: [
        {
          type: "slide",
          slideNumber: 13,
          imagePath: "/images/k8s-slides/slide-13.jpg",
          title: "생태계 확장과 패키징: CRD와 Helm Chart",
          detailSlug: "slide-13-crd-helm",
          caption:
            "CRD(CustomResourceDefinition)로 쿠버네티스 API 자체를 확장해 Operator 패턴을 구현하고, Helm Chart로 복잡한 Deployment·Service·ConfigMap 묶음을 템플릿화해 원클릭 배포와 Rollback을 수행합니다.",
          keyInsight:
            "CRD는 '새로운 선언적 명세(API)'를 추가하고, Custom Controller(Operator)가 그 명세를 실제 동작으로 번역하며, Helm은 배포 단위를 버전 관리합니다.",
        },
        {
          type: "slide",
          slideNumber: 14,
          imagePath: "/images/k8s-slides/slide-14.jpg",
          title: "실전 트러블슈팅 알고리즘 (CKAD 필수 진단 흐름도)",
          detailSlug: "slide-14-troubleshooting-flowchart",
          caption:
            "`Pod가 Running인가?`라는 첫 분기에서 출발해, NO라면 Pending(`describe pod`) · ImagePullBackOff(이미지/Secret) · CrashLoopBackOff(`kubectl logs --previous`), YES라면 Service Selector·Endpoint·CoreDNS(`kubectl exec`)로 좁혀 들어갑니다.",
          keyInsight:
            "장애 대응은 감으로 찍는 것이 아니라 Pod 상태 → Events(`describe`) → Container Logs(`logs`) → Network Path(`get endpoints` / `exec`) 순서의 결정 트리입니다.",
        },
        {
          type: "lab",
          kind: "k8s-pod-troubleshoot",
        },
        {
          type: "slide",
          slideNumber: 15,
          imagePath: "/images/k8s-slides/slide-15.jpg",
          title: "Synthesis: 유기적으로 결합된 쿠버네티스 랜드스케이프",
          detailSlug: "slide-15-unified-architecture",
          caption:
            "Ingress → Service → Deployment → Pod(ConfigMap/Secret, PV/PVC)로 흐르는 트래픽·데이터 경로를 RBAC과 NetworkPolicy가 감싸며 전체 시스템이 선언적 상태를 향해 자가 치유합니다.",
          keyInsight:
            "개별 리소스를 따로 외우는 것을 넘어 트래픽(Ingress→Service→Pod), 설정(ConfigMap/Secret), 상태(PVC/PV), 보안(RBAC/NetworkPolicy)이 맞물리는 전체 지도를 그려야 운영이 보입니다.",
        },
        {
          type: "code",
          title: "실전 1분 장애 진단 치트시트 (CKAD & 프로덕션 온콜 표준 명령)",
          language: "bash",
          code: `# 1) 전체 상태 및 이상 이벤트 1차 스캔
kubectl get pods -A --field-selector=status.phase!=Running
kubectl get events -A --sort-by='.lastTimestamp' | tail -n 20

# 2) Pending / ImagePullBackOff 원인 파악 (스케줄링 실패, Taint, 이미지 인증)
kubectl describe pod <pod-name> -n <ns>

# 3) CrashLoopBackOff 직전 죽은 컨테이너 로그 및 Exit Code 확인
kubectl logs <pod-name> -n <ns> --previous --tail=100
kubectl get pod <pod-name> -n <ns> -o jsonpath='{.status.containerStatuses[0].lastState.terminated}'

# 4) Running인데 접속 불가: Service Selector <-> Pod Label <-> Endpoints 대조
kubectl get endpointslices -l kubernetes.io/service-name=<svc-name> -n <ns>
kubectl run netshoot --rm -it --image=nicolaka/netshoot -- nslookup <svc-name>.<ns>.svc.cluster.local`,
          explanation:
            "`CrashLoopBackOff`에서 그냥 `kubectl logs`를 치면 방금 재시작되다 만 빈 로그만 보일 수 있습니다. 직전 크래시 원인을 보려면 반드시 **`--previous` (`-p`)** 플래그를 붙여야 합니다.",
        },
      ],
      thinkFirst: {
        question:
          "배포 직후 `kubectl get pods`를 보니 파드는 `Running (1/1 Ready)` 상태인데, 외부에서 Ingress 도메인으로 호출하면 `503 Service Temporarily Unavailable`이 뜹니다. 어떤 순서로 3가지를 점검하면 1분 안에 원인을 찾을 수 있을까요?",
        hint: "Ingress → Service → EndpointSlices → Pod 포트로 이어지는 연결 고리가 어디서 끊어졌는지 추적해 보세요.",
        answer:
          "1) **`kubectl get endpointslices -l kubernetes.io/service-name=<svc>`**: 엔드포인트 IP 목록이 비어 있다면 Service의 `spec.selector`와 Pod의 `metadata.labels`가 불일치하는 것입니다.\n2) 엔드포인트 IP가 들어 있다면 **`kubectl get ingress <name> -o yaml`**: Ingress가 가리키는 `service.name`과 `port.number`가 실제 Service 정의와 맞는지 확인합니다.\n3) 둘 다 맞는데 503/502가 나면 **포트 매칭(`service.port` → `targetPort` → `containerPort`)** 또는 **NetworkPolicy**가 `ingress-nginx` 네임스페이스에서 오는 트래픽을 막고 있는지 확인합니다.",
        backendTakeaway:
          "트래픽 경로 장애는 항상 **Ingress → Service → EndpointSlices → Pod(Port/NetworkPolicy)** 4단계로 잘라 각 경계의 연결표를 확인하면 90% 이상 즉시 원인 특정이 됩니다.",
      },
    },
  ],
  selfAudit: [
    {
      id: "k8s-audit-1",
      prompt:
        "API Server를 중심으로 etcd, Scheduler, Controller Manager, Kubelet, kube-proxy가 Watch/Reconcile 루프로 어떻게 협업하는지 그릴 수 있는가?",
      checkHint:
        "오직 API Server만 etcd에 직접 접근하며, 나머지는 Watch로 상태 차이를 감지해 수렴",
    },
    {
      id: "k8s-audit-2",
      prompt:
        "Deployment 롤링 업데이트 시 Readiness Probe와 `preStop` 훅이 왜 모두 필요한지 502 에러 경로와 연결해 설명할 수 있는가?",
      checkHint:
        "Readiness는 새 Pod 유입 제어, preStop은 종료 시 EndpointSlice/iptables 전파 대기용",
    },
    {
      id: "k8s-audit-3",
      prompt:
        "ClusterIP · NodePort · LoadBalancer · Ingress의 차이와, NetworkPolicy 적용 시 Default-Deny 및 DNS(53) 예외 처리 포인트를 짚을 수 있는가?",
      checkHint:
        "Service는 L4 EndpointSlices 라우팅, Ingress는 L7, NetworkPolicy는 화이트리스트 격리",
    },
    {
      id: "k8s-audit-4",
      prompt:
        "CPU Limits(CFS Throttling)와 Memory Limits(OOMKilled Exit 137)의 동작 차이, 그리고 HPA가 `requests` 기준으로 스케일링되는 이유를 설명할 수 있는가?",
      checkHint:
        "CPU는 압축 자원(지연 증가), Memory는 비압축 자원(즉시 SIGKILL), HPA는 requests 대비 사용률 기준",
    },
    {
      id: "k8s-audit-5",
      prompt:
        "Pending · ImagePullBackOff · CrashLoopBackOff · Running 접속 불가 4가지 장애 유형별 첫 번째 `kubectl` 명령을 바로 꺼낼 수 있는가?",
      checkHint:
        "Pending/ImagePull → describe pod, CrashLoop → logs --previous, 접속 불가 → endpointslices + exec",
    },
  ],
};
