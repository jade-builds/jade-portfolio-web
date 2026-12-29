import type { CsSlideDeepDive } from "../cs-study/types";

export const K8S_SLIDE_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  {
    slug: "slide-02-control-plane-worker-node",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 2,
    imagePath: "/images/k8s-slides/tvr-slide-02.jpg",
    title: "클러스터 마스터 청사진: Control Plane & Worker Node",
    subtitle:
      "두뇌(Control Plane)와 수족(Worker Node)은 어떻게 서로를 직접 호출하지 않고도 `kube-apiserver`와 `etcd`의 Watch 스트림만으로 수천 대 노드를 조율할까?",
    readingMinutes: 10,
    coreQuestion:
      "왜 Kubernetes는 컨트롤러가 kubelet에 직접 HTTP/RPC 명령을 쏘는 방식 대신, 모든 상태 변경을 API Server → etcd에 먼저 기록하고 나머지가 Watch로 반응하는 구조를 택했을까?",
    conceptCards: [
      {
        label: "CONTROL PLANE · HUB",
        title: "kube-apiserver & etcd",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "클러스터의 유일한 상태 저장 관문으로, AuthN/AuthZ·Admission 검증을 통과한 선언만 Raft 합의 기반 etcd에 저장합니다.",
        backendImpact:
          "etcd 디스크 fsync 지연이 10ms를 넘기면 API Server 응답과 모든 컨트롤러의 Watch/Heartbeat가 연쇄적으로 지연되어 노드가 NotReady로 빠질 수 있습니다.",
      },
      {
        label: "CONTROL PLANE · PLACEMENT",
        title: "kube-scheduler",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`spec.nodeName`이 비어 있는 Pending Pod를 감지해 Filtering(자원·Taint·Affinity)과 Scoring을 거쳐 최적 노드를 바인딩합니다.",
        backendImpact:
          "스케줄러는 Pod를 직접 띄우지 않고 단지 `nodeName` 필드만 채워 API Server에 되돌려 보냅니다. 실제 컨테이너 기동은 워커의 kubelet 몫입니다.",
      },
      {
        label: "CONTROL PLANE · LOOP",
        title: "kube-controller-manager",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "ReplicaSet, Deployment, Node, EndpointSlice 등 수십 개의 내장 컨트롤러가 Informer 캐시를 보며 Desired와 Current 상태를 맞춥니다.",
        backendImpact:
          "단일 바이너리 프로세스 안에 여러 컨트롤러 고루틴이 돌며 Leader Election(`Lease`)으로 HA 환경에서도 Active 1대만 쓰기를 수행합니다.",
      },
      {
        label: "WORKER NODE · AGENT",
        title: "kubelet & kube-proxy & CRI",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "kubelet은 자기 노드에 배정된 Pod를 CRI(containerd)로 구동·Probe 감시하고, kube-proxy는 Service VIP를 iptables/IPVS 규칙으로 번역합니다.",
        backendImpact:
          "Control Plane이 일시 단절되어도 워커 노드 로컬에 내려받은 Pod 스펙과 네트워크 규칙은 그대로 유지되어 기존 트래픽은 멈추지 않습니다.",
      },
    ],
    comparisonTable: {
      title: "Control Plane vs Worker Node 책임 및 장애 영향도",
      headers: ["컴포넌트", "위치", "핵심 역할", "다운 시 클러스터 영향"],
      rows: [
        [
          "kube-apiserver",
          "Control Plane",
          "유일한 API 진입점, 인증·인가, Watch 스트림 중계",
          "`kubectl` 및 모든 신규 스케줄링/오토힐링 중단",
        ],
        [
          "etcd",
          "Control Plane",
          "클러스터 전체 상태의 Raft 분산 K/V 저장소",
          "Quorum(과반) 상실 시 클러스터 상태 변경 전면 불가",
        ],
        [
          "kube-scheduler",
          "Control Plane",
          "Pending Pod를 조건에 맞는 Worker 노드에 바인딩",
          "신규 Pod가 계속 Pending에 머무름(기존 Pod 무영향)",
        ],
        [
          "kubelet",
          "Worker Node",
          "CRI 호출로 컨테이너 생성/헬스체크, 노드 상태 보고",
          "해당 노드가 Unknown 전환 후 다른 노드로 Pod 퇴거(Evict)",
        ],
        [
          "kube-proxy",
          "Worker Node",
          "Service ClusterIP/NodePort를 iptables/IPVS로 라우팅",
          "해당 노드로 들어오는 신규/변경 Service 라우팅 갱신 중단",
        ],
      ],
    },
    kernelDeepDive: {
      title: "내부 동작 해부: List-Watch, Informer, 그리고 Raft Quorum",
      lead: "수천 개 워커 노드가 매초 API Server에 폴링하면 Control Plane이 자멸합니다. Kubernetes는 이를 `resourceVersion` 기반 Long-lived Watch와 로컬 캐시(Informer)로 해결합니다.",
      points: [
        {
          title: "1. List-Watch와 Informer 캐시 (Thundering Herd 방지)",
          detail:
            "컨트롤러와 kubelet은 시작 시 한 번 `LIST`로 전체 스냅샷과 최신 `resourceVersion`을 받은 뒤, 그 이후부터는 HTTP/2 chunked stream으로 `WATCH` 연결을 열어 델타 이벤트만 수신합니다. 조회 요청 대부분을 API Server와 로컬 인메모리 캐시에서 흡수해 etcd 부하를 극소화합니다.",
        },
        {
          title: "2. etcd Raft 합의와 홀수 노드(3/5대) 원칙",
          detail:
            "etcd는 리더 선출과 쓰기 확정에 과반수(Quorum = ⌊N/2⌋ + 1) 응답이 필요합니다. 3노드는 1대 장애 허용, 4노드도 과반이 3이므로 여전히 1대만 허용되어 4노드로 늘릴 실익이 없습니다. SSD NVMe 디스크 IOPS가 떨어져 리더 하트비트가 밀리면 재선출 폭풍(Leader Election Storm)이 일어납니다.",
        },
        {
          title: "3. Static Pod 부트스트랩 순환 의존성 해소",
          detail:
            "Control Plane 컴포넌트 자신도 Pod로 돌고 싶지만, 처음 뜰 때는 아직 `kube-apiserver`가 없습니다. 그래서 마스터 노드의 kubelet은 `/etc/kubernetes/manifests/*.yaml` 디렉토리를 직접 감시해 API Server·etcd·Scheduler를 Static Pod로 먼저 띄운 뒤, API Server에 Mirror Pod로 등록합니다.",
        },
      ],
    },
    codeExample: {
      title: "API Server Watch & etcd 레이턴시·Leader Lease 상태 점검",
      language: "bash",
      code: `# 1) kube-controller-manager / kube-scheduler 리더 선출 Lease 확인
kubectl get leases -n kube-system

# 2) Static Pod 매니페스트(Control Plane 노드) 및 API Server livez 확인
kubectl get --raw='/livez?verbose'

# 3) etcd 멤버 상태 및 디스크/네트워크 health 확인 (etcdctl)
ETCDCTL_API=3 etcdctl \\
  --endpoints=https://127.0.0.1:2379 \\
  --cacert=/etc/kubernetes/pki/etcd/ca.crt \\
  --cert=/etc/kubernetes/pki/etcd/server.crt \\
  --key=/etc/kubernetes/pki/etcd/server.key \\
  endpoint status --write-out=table`,
      explanation:
        "클러스터가 간헐적으로 느려질 때 `endpoint status`에서 `RAFT TERM`이 자주 올라가거나 `DB SIZE`가 한도(기본 2GB, 최대 권장 8GB)에 근접했는지 보는 것이 Control Plane 장애 진단의 첫 단계입니다.",
    },
    realWorldSystems: {
      title: "관리형 쿠버네티스 및 대안 Control Plane 아키텍처",
      headers: ["플랫폼 / 구현", "Control Plane 배치 방식", "설계 포인트"],
      rows: [
        [
          "AWS EKS / GCP GKE",
          "멀티 AZ 관리형 Control Plane (사용자 비노출)",
          "etcd·API Server HA와 백업을 클라우드 사업자가 전담하고 워커만 VPC에 배치",
        ],
        [
          "kubeadm (Self-managed)",
          "Static Pod 기반 마스터 3대 스택",
          "VIP 또는 앞단 L4 LB로 `6443` API Server 트래픽을 분산",
        ],
        [
          "k3s (경량 엣지 K8s)",
          "단일 바이너리 + Kine(SQLite/MySQL/Postgres)",
          "etcd 대신 경량 DB 어댑터로 메모리 점유를 512MB 이하로 축소",
        ],
        [
          "Cilium (kube-proxy replacement)",
          "커널 eBPF 소켓/TC 후크 직결",
          "수만 개 Service 환경에서 `iptables` O(N) 순차 탐색 병목을 O(1) 해시맵으로 대체",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "클러스터 노드 수를 100대에서 2,000대로 늘렸더니 새 Pod 스케줄링과 Service 반영이 갑자기 수십 초씩 밀렸습니다. etcd와 kube-proxy 중 어디에서 병목이 터졌을 가능성이 높을까요?",
        hint: "etcd의 디스크 fsync, 그리고 Service가 5,000개일 때 `iptables` 모드 kube-proxy가 규칙을 다시 쓰는 방식(전체 교체)을 떠올려 보세요.",
        answer:
          "둘 다 주요 병목 지점입니다. 특히 `kube-proxy` 기본 **iptables 모드**는 Service/Endpoint 하나만 바뀌어도 노드 전체의 수만 줄 iptables 체인을 통째로 `iptables-restore`로 재적용해 CPU와 락 경합을 일으킵니다(대규모에서는 **IPVS** 또는 **Cilium eBPF** 전환 필수). 또한 etcd가 느린 EBS/디스크 위에 있으면 Watch 팬아웃과 compaction이 밀립니다.",
        backendTakeaway:
          "대규모 클러스터(Service 수천 개 이상)에서는 초기 설계 단계부터 `kube-proxy` IPVS 모드 또는 eBPF CNI를 선택해야 합니다.",
      },
      {
        question:
          "컨트롤러를 직접 Go(client-go)로 작성할 때 API Server에 매 5초마다 `List()`를 호출하는 방식 대신 `SharedInformer`를 써야 하는 이유는 무엇인가요?",
        hint: "API Server 메모리/직렬화 비용과 etcd 부하, 그리고 네트워크 단절 복구를 기준으로 답해 보세요.",
        answer:
          "`List()`는 etcd에서 전체 리소스를 읽어 JSON/Protobuf로 직렬화해 매번 전송하므로 O(N) 부하가 API Server와 etcd에 그대로 꽂힙니다. `SharedInformer`는 초기 1회 List 후 `Watch`로 변경분만 로컬 캐시에 반영하고, 여러 컨트롤러가 같은 리소스 캐시를 공유하며 `Reconcile` 키 큐(WorkQueue)로 중복 작업을 합쳐 처리합니다.",
        backendTakeaway:
          "Kubernetes 확장(Operator) 개발의 기본 규칙은 'API Server를 직접 폴링하지 말고 Informer 로컬 캐시에서 읽어라'입니다.",
      },
    ],
    backToChapterId: "ch1-cluster-architecture",
  },
  {
    slug: "slide-03-pod-lifecycle-structure",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 3,
    imagePath: "/images/k8s-slides/tvr-slide-03.jpg",
    title: "쿠버네티스의 원자적 단위: Pod 라이프사이클과 내부 구조",
    subtitle:
      "왜 컨테이너 하나를 직접 스케줄링하지 않고 `pause` 기반의 Pod 껍데기를 씌웠을까? Init/Main/Ephemeral 컨테이너와 리눅스 네임스페이스 공유 원리를 파헤친다.",
    readingMinutes: 9,
    coreQuestion:
      "Pod 내부의 여러 컨테이너는 어떤 커널 자원을 '공유'하고 어떤 자원을 '격리'하며, Pod Phase(`Pending` → `Running`)만 믿으면 왜 트래픽 장애를 놓치게 될까?",
    conceptCards: [
      {
        label: "INFRA · PAUSE",
        title: "Pause (Infra) 컨테이너",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Pod가 뜰 때 가장 먼저 실행되어 Network(IP·포트)와 IPC 네임스페이스를 붙잡아 두는 초경량(PID 1) 컨테이너입니다.",
        backendImpact:
          "앱 컨테이너가 OOM이나 크래시로 재시작되어도 Pause가 살아 있으므로 Pod IP가 바뀌지 않고 동일 Pod 내 사이드카와 `localhost` 통신이 유지됩니다.",
      },
      {
        label: "BOOTSTRAP · INIT",
        title: "Init Container",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Main Container 시작 전 정의된 순서대로 하나씩 실행되어 성공(`Exit 0`)해야만 다음 단계로 넘어갑니다.",
        backendImpact:
          "DB 스키마 마이그레이션, 선행 서비스 DNS 대기, 보안 시크릿 복호화 등을 앱 코드와 분리해 부트스트랩 실패 시 앱 기동 자체를 막습니다.",
      },
      {
        label: "RUNTIME · MAIN",
        title: "Main / Sidecar Container",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "실제 비즈니스 로직과 로그 수집·프록시(Envoy) 등이 각자의 파일시스템(rootfs)과 PID 네임스페이스를 유지하며 병렬 실행됩니다.",
        backendImpact:
          "같은 Pod 안이라도 기본 설정에서는 프로세스 목록(`ps`)과 파일시스템이 격리되므로, 로그나 설정 파일을 나누려면 `emptyDir` 볼륨을 마운트해야 합니다.",
      },
      {
        label: "DEBUG · EPHEMERAL",
        title: "Ephemeral Container",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "실행 중인 Pod에 `kubectl debug`로 동적 주입되는 일회성 디버깅 컨테이너(별도 리소스 제한 없음, 재시작 불가)입니다.",
        backendImpact:
          "운영 보안상 `bash/curl`을 제거한 Distroless 이미지 파드에서 패킷 캡처(`tcpdump`)나 프로세스 점검이 필요할 때 무중단으로 투입합니다.",
      },
    ],
    comparisonTable: {
      title: "Pod Phase(큰 단계) vs Container State & Condition(세부 상태)",
      headers: ["상태 항목", "의미", "흔한 오해와 실무 체크포인트"],
      rows: [
        [
          "Pending",
          "API Server에 등록됐으나 아직 1개 이상 컨테이너가 뜨지 못함",
          "스케줄링 대기(자원/Taint)뿐 아니라 이미지 풀링(`ContainerCreating`) 시간도 포함",
        ],
        [
          "Running",
          "노드에 바인딩되었고 최소 1개 컨테이너가 생성·실행 중",
          "`Running`이라고 요청을 받을 수 있는 게 아님! `Ready` Condition을 함께 봐야 함",
        ],
        [
          "Succeeded / Failed",
          "모든 컨테이너가 종료됨 (Exit 0 vs 비정상 종료)",
          "Deployment Pod는 재시작 정책(`Always`) 때문에 Failed에 머물지 않고 `CrashLoopBackOff` 반복",
        ],
        [
          "PodCondition `Ready`",
          "readinessProbe를 통과해 Service 트래픽을 받을 준비 완료",
          "이 값이 `True`일 때만 `EndpointSlices`에 `ready: true`로 등록됨",
        ],
      ],
    },
    kernelDeepDive: {
      title: "커널 레벨에서 본 Pod: Linux Namespace 공유와 cgroup 격리",
      lead: "컨테이너는 VM이 아니라 리눅스 커널의 Namespace(시야 격리)와 cgroups(자원 상한)의 조합입니다. Pod는 그중 일부 네임스페이스를 의도적으로 합쳐 놓은 구조입니다.",
      points: [
        {
          title: "1. Network & UTS 네임스페이스 공유의 실제 구현",
          detail:
            "CRI(containerd)는 먼저 `pause` 컨테이너를 위해 새 Network Namespace(`netns`)를 만들고 CNI 플러그인을 호출해 `eth0`와 Pod IP를 붙입니다. 이후 같은 Pod의 Init/Main 컨테이너는 `--net=container:<pause_id>`처럼 Pause의 `netns` 파일 디스크립터에 합류(`setns`)해 동일한 IP와 루프백(`127.0.0.1`)을 씁니다.",
        },
        {
          title: "2. Mount(Filesystem) 및 PID 네임스페이스의 기본 격리",
          detail:
            "네트워크는 공유하지만 OverlayFS 루트 파일시스템은 컨테이너마다 격리되므로, 메인 앱과 사이드카(Fluent Bit 등)가 파일을 주고받으려면 Pod 레벨 `emptyDir`(메모리 기반 `tmpfs` 또는 노드 디스크) 볼륨을 각 컨테이너 경로에 마운트해야 합니다.",
        },
        {
          title: "3. Native Sidecar (K8s 1.28+ `restartPolicy: Always` InitContainer)",
          detail:
            "기존 사이드카는 Job처럼 메인 컨테이너가 종료되어도 끝까지 살아남아 Job이 Succeeded로 끝나지 않는 고질병이 있었습니다. Init Container에 `restartPolicy: Always`를 주면 메인 앱보다 먼저 Ready가 되고, 메인 앱 종료 시 함께 정리되는 정식 Sidecar로 동작합니다.",
        },
      ],
    },
    codeExample: {
      title: "Init Container 사전 검증 + Ephemeral Container 라이브 디버깅",
      language: "yaml",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: payment-worker
spec:
  initContainers:
    - name: wait-for-db
      image: busybox:1.36
      command: ["sh", "-c", "until nc -z postgres-svc 5432; do echo waiting; sleep 2; done"]
  containers:
    - name: worker
      image: gcr.io/distroless/java21-debian12
      volumeMounts:
        - name: shared-tmp
          mountPath: /app/tmp
  volumes:
    - name: shared-tmp
      emptyDir:
        sizeLimit: 500Mi
# 실행 중인 distroless 파드에 디버깅 툴 동적 주입:
# kubectl debug -it payment-worker --image=nicolaka/netshoot --target=worker`,
      explanation:
        "`wait-for-db` Init Container가 통과하기 전까지 `worker` 컨테이너는 시작조차 하지 않습니다. 운영 중 네트워크 디버깅이 필요하면 `--target=worker` 옵션으로 같은 프로세스/네트워크 네임스페이스를 공유하는 `netshoot` Ephemeral Container를 꽂아 씁니다.",
    },
    realWorldSystems: {
      title: "Multi-Container Pod 디자인 패턴의 실무 적용",
      headers: ["패턴", "컨테이너 구성", "실제 서비스 사례"],
      rows: [
        [
          "Sidecar (프록시/메시)",
          "App + Envoy Proxy",
          "Istio Service Mesh에서 mTLS·트래픽 분할·재시도를 앱 코드 수정 없이 처리",
        ],
        [
          "Sidecar (로그/메트릭)",
          "App + Fluent Bit / Promtail",
          "`emptyDir` 공유 볼륨에 기록된 앱 로그를 파싱해 Kafka/Loki로 비동기 전송",
        ],
        [
          "Init (시크릿/마이그레이션)",
          "Vault Agent Init + App",
          "HashiCorp Vault에서 동적 DB 자격 증명을 받아 메모리 `tmpfs`에 둔 뒤 앱 시작",
        ],
        [
          "Adapter (인터페이스 변환)",
          "Legacy App + Prometheus Exporter",
          "레거시 프로세스의 JMX/커스텀 통계를 `/metrics` 표준 엔드포인트로 변환 노출",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "같은 Pod 안의 메인 컨테이너(8080)가 Nginx 사이드카(80)를 통해 외부 요청을 받도록 구성했습니다. 사이드카가 메인 컨테이너를 부를 때 Service 이름 대신 `127.0.0.1:8080`으로 직접 부를 수 있는 이유는 무엇이며, 반대로 두 컨테이너가 둘 다 `8080` 포트를 열려고 하면 어떻게 될까요?",
        hint: "두 컨테이너가 어떤 Linux 네임스페이스를 Pause 컨테이너로부터 공유받는지 떠올려 보세요.",
        answer:
          "같은 Pod 내 모든 컨테이너는 **동일한 Network Namespace**를 공유하므로 `127.0.0.1`(loopback) 인터페이스가 완전히 같습니다. 따라서 별도 DNS나 네트워크 홉 없이 `localhost:8080`으로 통신할 수 있지만, 반대로 포트 공간도 공유하므로 두 컨테이너가 동시에 같은 포트(`8080`)에 바인딩하면 `Address already in use` 충돌이 납니다.",
        backendTakeaway:
          "Pod 내부 통신은 `localhost`로 초고속 처리할 수 있는 대신, 사이드카와 메인 컨테이너 간 포트 번호가 겹치지 않게 설계해야 합니다.",
      },
      {
        question:
          "운영 중인 Distroless 기반 파드에서 스레드 덤프나 DNS 패킷을 확인해야 하는데 `kubectl exec -it <pod> -- sh`가 실패했습니다. 이미지를 고쳐 재배포하지 않고 확인하는 표준 방법은 무엇인가요?",
        hint: "Slide 03 우측 하단에 그려진 세 번째 컨테이너 유형을 떠올려 보세요.",
        answer:
          "`kubectl debug -it <pod> --image=nicolaka/netshoot --target=<container>`로 **Ephemeral Container(임시 디버깅 컨테이너)**를 실행 중인 Pod에 동적으로 주입합니다. 기존 컨테이너를 재시작하거나 보안에 취약한 셸을 운영 이미지에 포함하지 않고도 네트워크/프로세스 네임스페이스에 접근할 수 있습니다.",
        backendTakeaway:
          "운영 이미지는 최소 공격 표면(Distroless)을 유지하고, 장애 순간에만 Ephemeral Container로 디버깅하는 것이 클라우드 네이티브 보안 모범 사례입니다.",
      },
    ],
    backToChapterId: "ch2-workload-deployment",
  },
  {
    slug: "slide-04-deployment-rolling-update",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 4,
    imagePath: "/images/k8s-slides/tvr-slide-04.jpg",
    title: "워크로드 자동화: Deployment와 무중단 롤링 업데이트",
    subtitle:
      "Deployment는 Pod를 직접 만들지 않는다. 버전별 ReplicaSet을 2개 겹쳐 돌리는 방식과 `maxSurge`/`maxUnavailable`·`readinessProbe`·`preStop`이 맞물려야 진짜 무중단이 되는 이유.",
    readingMinutes: 10,
    coreQuestion:
      "`RollingUpdate` 기본값을 그대로 썼을 뿐인데 왜 배포 순간마다 HTTP 502/503 에러가 튀거나, 반대로 새 버전 이미지에 버그가 있는데도 잘못된 Pod들이 클러스터 전체를 덮어버릴까?",
    conceptCards: [
      {
        label: "HIERARCHY · RS",
        title: "ReplicaSet V1 / V2 분리 관리",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "Deployment는 `pod-template-hash` 라벨을 바꿔 버전마다 새 ReplicaSet을 만들고, 구 RS의 replicas를 줄이며 신 RS의 replicas를 늘립니다.",
        backendImpact:
          "구 ReplicaSet을 바로 지우지 않고 `replicas: 0` 상태로 보관(`revisionHistoryLimit`, 기본 10)하므로 `kubectl rollout undo`가 즉각 동작합니다.",
      },
      {
        label: "BUDGET · SURGE",
        title: "maxSurge & maxUnavailable",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "업데이트 중 허용할 최대 초과 Pod 수(`maxSurge`)와 허용할 최소 가용 손실 수(`maxUnavailable`)를 정해 교체 속도와 안전 마진을 조절합니다.",
        backendImpact:
          "모두 `25%`가 기본값입니다. 트래픽 여유가 적다면 `maxUnavailable: 0, maxSurge: 1`로 두어 기존 처리 용량 100%를 유지한 채 교체합니다.",
      },
      {
        label: "GATE · PROBES",
        title: "Startup · Readiness · Liveness Probe",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Startup은 초기 부팅 완료까지 Liveness를 유예하고, Readiness는 EndpointSlice 편입 여부를 결정하며, Liveness는 교착된 컨테이너를 재시작합니다.",
        backendImpact:
          "Readiness가 없으면 앱이 아직 Spring 컨텍스트를 올리는 중인데도 트래픽이 꽂혀 대규모 502가 나고, Liveness에 외부 DB 체크를 넣으면 DB 잠깐 흔들릴 때 전체 Pod가 연쇄 재시작(Death Spiral)됩니다.",
      },
      {
        label: "SHUTDOWN · PRESTOP",
        title: "Graceful Shutdown & preStop Hook",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Pod 종료 시 `SIGTERM`과 동시에 `preStop` 훅을 실행해, kube-proxy가 Endpoint를 지울 시간을 확보한 뒤 앱이 인플라이트 요청을 마무리합니다.",
        backendImpact:
          "`terminationGracePeriodSeconds`(기본 30초)는 `preStop` 시간 + 앱 Graceful Shutdown 시간을 합친 총 마감 기한이므로 그 안에 끝나지 않으면 `SIGKILL`을 맞습니다.",
      },
    ],
    comparisonTable: {
      title: "3대 Probe 역할 및 장애 시 오용 위험 비교",
      headers: ["Probe 종류", "실패 시 Kubelet 동작", "적합한 검사 대상", "실무 최악의 안티패턴"],
      rows: [
        [
          "readinessProbe",
          "EndpointSlices에서 Pod 제거 (재시작 안 함)",
          "앱 초기화 완료, 필수 로컬 워밍업",
          "생략 시 부팅 중인 Pod에 트래픽 유입 → 배포 중 502 폭증",
        ],
        [
          "livenessProbe",
          "컨테이너 kill 후 재시작 (CrashLoopBackOff)",
          "프로세스 데드락, 이벤트 루프 멈춤(자체 생존 여부)",
          "DB/Redis 연결 체크 포함 시 DB 순단에 전 Pod 동시 자폭",
        ],
        [
          "startupProbe",
          "성공할 때까지 Liveness/Readiness 보류",
          "JVM/ML 모델 로딩처럼 기동이 30초 이상 걸리는 앱",
          "미설정 시 느린 기동 중 Liveness 실패로 무한 재부팅 루프",
        ],
      ],
    },
    kernelDeepDive: {
      title: "배포 중 패킷 유실이 발생하는 정확한 비동기 레이스 컨디션",
      lead: "Pod 종료(`kubectl delete pod` 또는 RollingUpdate 축소)는 단일 동기 트랜잭션이 아니라 Kubelet 경로와 EndpointController 경로가 별도로 달리는 비동기 경주입니다.",
      points: [
        {
          title: "1. Kubelet vs kube-proxy 비동기 레이스",
          detail:
            "Pod가 `Terminating`이 되는 순간 ① 해당 노드의 Kubelet은 즉시 `preStop` → `SIGTERM` 절차를 밟고, ② 동시에 Control Plane의 EndpointSlice Controller가 Endpoint를 제거해 모든 워커 노드의 `kube-proxy`에 통지합니다. ②번 네트워크 규칙 전파에는 보통 수백 ms~수 초가 걸리므로, ①번 앱이 `SIGTERM` 받자마자 소켓을 닫으면 전파가 늦은 노드의 Ingress가 이미 닫힌 Pod로 요청을 쏴 Connection Refused(502)가 납니다.",
        },
        {
          title: "2. `minReadySeconds`로 조기 크래시(Flapping) 방어",
          detail:
            "새 Pod가 Readiness를 통과하자마자 3초 뒤 OOM이나 초기화 예외로 죽어버리면, Deployment는 V2가 성공한 줄 알고 V1을 계속 줄여나갑니다. `minReadySeconds: 15`를 주면 Ready 후 15초 이상 안정적으로 버틴 뒤에야 다음 배치를 진행하므로 불량 빌드의 확산 속도를 늦춥니다.",
        },
        {
          title: "3. `progressDeadlineSeconds`로 멈춘 배포 자동 감지",
          detail:
            "새 이미지 오타(`ImagePullBackOff`)로 새 Pod가 못 뜨면 `maxUnavailable` 보호 덕분에 구 V1 Pod는 살아있지만 배포는 무한 대기합니다. `progressDeadlineSeconds`(기본 600초)가 지나면 Deployment Condition에 `ProgressDeadlineExceeded`를 찍어 CI/CD 파이프라인이 실패를 감지하고 롤백할 수 있게 합니다.",
        },
      ],
    },
    codeExample: {
      title: "RollingUpdate 제어, 상태 점검 및 즉시 롤백 CLI 흐름",
      language: "bash",
      code: `# 1) 배포 진행 상황 실시간 감시 (progressDeadlineSeconds 내 완료 확인)
kubectl rollout status deployment/order-api -n prod --timeout=180s

# 2) Deployment 리비전 히스토리 및 변경 원인 확인
kubectl rollout history deployment/order-api -n prod

# 3) 직전 안정 버전 또는 특정 리비전(예: 3번)으로 즉시 롤백
kubectl rollout undo deployment/order-api -n prod --to-revision=3

# 4) 일시 중단 / 재개 (카나리처럼 일부만 먼저 띄워 관찰할 때)
kubectl rollout pause deployment/order-api -n prod
kubectl rollout resume deployment/order-api -n prod`,
      explanation:
        "긴급 장애 시 코드를 다시 빌드해 CI를 돌리면 10분 이상 걸리지만, `kubectl rollout undo`는 이미 클러스터에 보존된 이전 ReplicaSet의 `replicas`를 다시 올리는 작업이라 수 초~수십 초 만에 트래픽을 복구합니다.",
    },
    realWorldSystems: {
      title: "배포 전략 진화: 기본 RollingUpdate에서 Progressive Delivery로",
      headers: ["전략 / 도구", "동작 방식", "트레이드오프 및 선택 기준"],
      rows: [
        [
          "K8s 기본 RollingUpdate",
          "Pod 수 비율(`maxSurge`/`maxUnavailable`) 기반 점진 교체",
          "추가 도구 없이 간단하지만 V1·V2가 잠시 공존하므로 DB 스키마 하위 호환 필수",
        ],
        [
          "Recreate 전략",
          "구버전 전부 종료 후 신버전 기동",
          "다운타임 허용되는 단일 파일 락/독점 GPU 워커처럼 동시 2버전 공존 불가 시 사용",
        ],
        [
          "Argo Rollouts (Canary)",
          "5% → 25% → 100% 트래픽 가중치 + 메트릭 분석 자동 롤백",
          "Ingress/Service Mesh와 결합해 에러율 급등 시 사람 개입 전 자동 롤백",
        ],
        [
          "Blue / Green (Service Selector 스위치)",
          "Green 전체 검증 후 Service 라벨을 일괄 전환",
          "즉각 전환·롤백이 가능하나 배포 순간 2배의 컴퓨팅 자원 필요",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "무중단 배포를 위해 `readinessProbe`를 정확히 설정했는데도, 배포 때마다 5~10건씩 `502 Bad Gateway (Connection Reset)` 로그가 남습니다. 원인과 해결책 2가지를 설명해 보세요.",
        hint: "새 Pod가 뜰 때(Readiness)가 아니라 기존 Pod가 '꺼질 때' Kubelet과 kube-proxy 사이에 어떤 일이 벌어지는지 떠올려 보세요.",
        answer:
          "기존 Pod가 종료될 때 `SIGTERM` 처리와 `EndpointSlices` → `kube-proxy iptables` 전파가 비동기로 일어나기 때문에, 규칙이 지워지기 직전 들어온 요청이 닫힌 소켓에 부딪혀 502가 납니다. 해결책은 ① Pod에 `lifecycle.preStop: sleep 5~10`을 넣어 트래픽 차단 전파를 기다린 뒤 `SIGTERM`이 앱에 도달하게 하고, ② 앱 서버(Spring/Go/Node)의 Graceful Shutdown을 켜 `SIGTERM` 이후 신규 연결은 거절하되 진행 중 요청은 끝낸 뒤 종료하게 하는 것입니다.",
        backendTakeaway:
          "Readiness가 '들어오는 문'을 지킨다면, `preStop + Graceful Shutdown`은 '나가는 문'을 지킵니다. 둘이 세트여야 진짜 0% 에러 배포가 됩니다.",
      },
      {
        question:
          "어떤 팀이 `livenessProbe` 엔드포인트(`/healthz`) 안에 `SELECT 1` DB 연결 체크와 외부 Redis Ping을 넣어두었습니다. 어느 날 Redis가 30초간 순단되자 Redis 장애가 풀린 뒤에도 API 클러스터 전체가 10분간 복구되지 못했습니다. 왜일까요?",
        hint: "Liveness 실패 시 Kubelet이 내리는 처분과 JVM/애플리케이션 재기동 비용을 연결해 보세요.",
        answer:
          "Redis가 30초 멈추는 동안 모든 API Pod의 `livenessProbe`가 일제히 실패해 Kubelet이 **전체 API Pod를 동시에 kill하고 재시작(`CrashLoopBackOff`)**시켰기 때문입니다. Redis가 복구되어도 수백 개 Pod가 한꺼번에 부팅·커넥션 풀 초기화·지연 백오프에 갇혀 클러스터 전체가 2차 장애로 마비되었습니다. 외부 의존성 체크는 `readinessProbe`에만(혹은 서킷 브레이커로) 두고 `livenessProbe`는 프로세스 자체 생존만 검사해야 합니다.",
        backendTakeaway:
          "`livenessProbe`에 외부 DB/캐시 상태를 넣는 것은 작은 외부 장애를 클러스터 전체 자폭으로 증폭시키는 대표적 안티패턴입니다.",
      },
    ],
    backToChapterId: "ch2-workload-deployment",
  },
  {
    slug: "slide-05-workload-controllers",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 5,
    imagePath: "/images/k8s-slides/tvr-slide-05.jpg",
    title: "고급 워크로드 진단 매트릭스: 목적에 맞는 컨트롤러 선택",
    subtitle:
      "무작정 모든 워크로드를 Deployment로 띄우면 안 되는 이유 — StatefulSet의 고정 정체성, DaemonSet의 노드 점유, Job/CronJob의 완료 보장을 정밀 비교한다.",
    readingMinutes: 9,
    coreQuestion:
      "MySQL/Kafka/Elasticsearch 같은 분산 시스템을 Deployment 대신 StatefulSet으로 띄워야 하는 3가지 물리적 근거(네트워크·스토리지·순서)는 무엇인가?",
    conceptCards: [
      {
        label: "STATELESS · WEB",
        title: "Deployment",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "무작위 해시 이름의 대체 가능한(Cattle) Pod를 클러스터 전체에 자유롭게 배치하고 빠르게 병렬 확장합니다.",
        backendImpact:
          "요청 상태를 메모리에 남기지 않는 REST API, gRPC 서버, 웹 프론트엔드에 사용합니다. PVC를 붙이면 모든 Pod가 같은 볼륨을 다투는 문제가 생깁니다.",
      },
      {
        label: "STATEFUL · DB",
        title: "StatefulSet",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`web-0, web-1, web-2`의 서수(Ordinal) 이름과 Headless Service DNS, 개별 `volumeClaimTemplates` PVC를 영구 바인딩합니다.",
        backendImpact:
          "Pod가 죽었다 다른 노드에 살아나도 동일한 DNS(`mysql-0.mysql-headless`)와 자기 전용 디스크(PVC-0)를 그대로 다시 마운트해 클러스터 리더/팔로워 정체성을 지킵니다.",
      },
      {
        label: "NODE AGENT · 1:1",
        title: "DaemonSet",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "클러스터의 모든(또는 특정 라벨) 워커 노드에 정확히 1개씩의 Pod가 돌도록 보장하며, 노드 추가 시 자동 배치됩니다.",
        backendImpact:
          "CNI 네트워킹(Calico/Cilium), 노드 로그 수집(Fluentd), 모니터링(Prometheus Node Exporter) 등 노드 OS 자원을 직접 다루는 인프라 에이전트 전용입니다.",
      },
      {
        label: "BATCH · COMPLETION",
        title: "Job & CronJob",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "지정된 횟수(`completions`)만큼 성공(`Exit 0`)할 때까지 실행하고 종료되며, CronJob은 Cron 스케줄로 Job을 주기 생성합니다.",
        backendImpact:
          "Deployment에 배치 스크립트를 넣으면 작업이 끝나고 Exit 0으로 종료될 때마다 `Completed`를 오류로 오인해 무한 재시작합니다. 일회성·주기적 배치는 반드시 Job/CronJob을 씁니다.",
      },
    ],
    comparisonTable: {
      title: "4대 워크로드 컨트롤러 핵심 보장 매트릭스",
      headers: ["컨트롤러", "Pod 식별자", "스토리지(PVC) 모델", "생성·종료 순서", "적합 워크로드"],
      rows: [
        [
          "Deployment",
          "무작위 해시 (`app-7f8b-x9k`)",
          "보통 불필요 (또는 ReadWriteMany 공유)",
          "병렬 동시 생성·종료",
          "Stateless API, BFF, Consumer",
        ],
        [
          "StatefulSet",
          "순번 고정 (`db-0`, `db-1`)",
          "Pod별 독립 PVC 자동 생성(`volumeClaimTemplates`)",
          "순차 생성(0→1→2), 역순 종료(2→1→0)",
          "MySQL, PostgreSQL, Kafka, Zookeeper, Redis Cluster",
        ],
        [
          "DaemonSet",
          "노드당 1개 고정 배치",
          "주로 호스트 경로(`hostPath` / `/var/log`)",
          "노드 추가/삭제에 연동",
          "Node Exporter, Fluent Bit, CSI Node Driver, CNI",
        ],
        [
          "Job / CronJob",
          "완료 후 유지 또는 TTL 정리",
          "임시 또는 결과 저장 PVC",
          "성공(`Exit 0`)까지 `backoffLimit` 재시도",
          "DB 마이그레이션, 정산 배치, 백업 스크립트",
        ],
      ],
    },
    kernelDeepDive: {
      title: "StatefulSet의 숨은 함정: At-Most-One 보장과 `Terminating` 교착",
      lead: "StatefulSet은 데이터 정합성(Split-Brain 방지)을 위해 Deployment보다 훨씬 보수적인 규칙을 따르며, 운영자가 이를 모르면 노드 장애 시 파드가 영원히 복구되지 않는 현상을 겪습니다.",
      points: [
        {
          title: "1. Headless Service (`clusterIP: None`)와 개별 DNS",
          detail:
            "일반 ClusterIP Service는 랜덤 Pod 하나로 로드밸런싱하므로 `kafka-2` 특정 브로커를 콕 집어 연결할 수 없습니다. StatefulSet은 `clusterIP: None`인 Headless Service와 짝지어 `pod-0.svc.ns.svc.cluster.local` 형태의 개별 A 레코드를 CoreDNS에 등록합니다.",
        },
        {
          title: "2. At-Most-One Semantic과 노드 장애 시 수동 개입",
          detail:
            "동일한 볼륨을 쓰는 `mysql-0`이 두 노드에서 동시에 뜨면 디스크가 박살납니다. 따라서 워커 노드가 네트워크 단절로 응답이 없어도 Kubernetes는 이전 `mysql-0`이 진짜 죽었는지 확신할 수 없어 새 `mysql-0`을 띄우지 않고 `Terminating`에 멈춰 둡니다(노드 복구 또는 `kubectl delete pod --force` 전까지).",
        },
        {
          title: "3. CronJob의 `concurrencyPolicy`와 중복 실행 방지",
          detail:
            "1분마다 도는 정산 CronJob이 이전 실행에서 90초가 걸리면 두 Job이 겹쳐 이중 출금이 날 수 있습니다. `concurrencyPolicy: Forbid`(이전 Job 미완료 시 스킵) 또는 `Replace`를 명시하고, 완료된 Job 객체가 etcd에 무한 쌓이지 않도록 `successfulJobsHistoryLimit: 3`을 관리해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "Headless Service + StatefulSet + CronJob Concurrency 제어 예시",
      language: "yaml",
      code: `apiVersion: v1
kind: Service
metadata:
  name: redis-headless
spec:
  clusterIP: None # Headless: 개별 Pod DNS(redis-0.redis-headless...) 제공
  selector:
    app: redis-cluster
  ports:
    - port: 6379
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: redis
spec:
  serviceName: redis-headless
  replicas: 3
  podManagementPolicy: OrderedReady
  selector:
    matchLabels:
      app: redis-cluster
  template:
    metadata:
      labels:
        app: redis-cluster
    spec:
      containers:
        - name: redis
          image: redis:7.2-alpine
          volumeMounts:
            - name: data
              mountPath: /data
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 20Gi`,
      explanation:
        "`volumeClaimTemplates` 덕분에 `redis-0`은 `data-redis-0` PVC를, `redis-1`은 `data-redis-1` PVC를 각각 독점 소유합니다. `StatefulSet`을 축소(`replicas: 3 → 2`)해도 데이터 손실 방지를 위해 `data-redis-2` PVC는 자동 삭제되지 않고 남습니다.",
    },
    realWorldSystems: {
      title: "실무에서의 StatefulSet vs Managed DB 의사결정",
      headers: ["워크로드", "권장 운영 형태", "판단 근거"],
      rows: [
        [
          "단순 Stateless 마이크로서비스",
          "K8s Deployment + HPA",
          "수평 확장과 롤링 배포 자동화의 장점이 극대화되는 영역",
        ],
        [
          "핵심 OLTP RDBMS (MySQL/Postgres)",
          "관리형 DB (RDS/CloudSQL) 우선, 자체 구축 시 Operator",
          "백업·PITR·페일오버·디스크 IOPS 운영 리스크가 K8s 자체 이점보다 큼",
        ],
        [
          "Kafka / OpenSearch / Redis Cluster",
          "StatefulSet + 전용 Operator (Strimzi 등)",
          "로컬 NVMe/EBS에 분산 복제가 내장되어 있고 Operator가 브로커 리밸런싱 자동화",
        ],
        [
          "클러스터 보안/로깅 에이전트",
          "DaemonSet + Tolerations",
          "Taint가 걸린 전용/마스터 노드까지 빠짐없이 에이전트를 배치하기 위해 필수",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "초보 엔지니어가 매일 밤 2시에 도는 데이터 정산 배치 컨테이너를 `Deployment (replicas: 1)`로 배포했습니다. 작업은 5분 만에 정상(`Exit 0`) 종료되었는데, 다음 날 보니 밤새 100번 이상 재실행되어 중복 데이터가 쌓였습니다. 왜 이런 일이 벌어졌을까요?",
        hint: "Deployment의 기본 `restartPolicy`와 컨트롤러의 목표('항상 N개 실행 유지')를 생각해 보세요.",
        answer:
          "Deployment는 '지정된 수의 Pod가 계속 살아 실행(`Running`) 중일 것'을 목표로 하며 `restartPolicy: Always`만 허용합니다. 따라서 배치 프로세스가 할 일을 마치고 정상(`Exit 0`) 종료되더라도 Kubelet이 '파드가 죽었다'고 판단해 계속 재시작시킵니다. 완료 후 멈춰야 하는 배치 작업은 반드시 `Job` 또는 `CronJob`(`restartPolicy: OnFailure` / `Never`)으로 배포해야 합니다.",
        backendTakeaway:
          "장기 상주 서버(Long-running)는 Deployment/StatefulSet, 완료 후 종료(Run-to-completion)는 Job/CronJob으로 명확히 구분하세요.",
      },
      {
        question:
          "StatefulSet(`replicas: 3`)으로 운영하던 Redis 중 `redis-2`가 올라가 있던 워커 노드 1대가 물리적 네트워크 단절로 `NotReady`가 되었습니다. 10분이 지나도 다른 건강한 노드에 `redis-2`가 새로 뜨지 않고 `Terminating` 상태로 멈춰 있는 이유는 무엇일까요?",
        hint: "동일한 이름과 동일 PVC를 쓰는 Pod 2개가 클러스터에 동시에 존재하면 어떤 재앙이 벌어질지 생각해 보세요.",
        answer:
          "StatefulSet은 데이터 손상(Split-Brain)을 막기 위해 **At-Most-One(동일 서수 Pod는 최대 1개)** 보장을 지킵니다. 단절된 노드의 `redis-2`가 진짜 종료되었는지 Control Plane이 확인할 수 없기 때문에 강제로 새 노드에 띄우지 않고 기다립니다. 관리자가 해당 노드가 확실히 죽었음을 확인한 뒤 `kubectl delete pod redis-2 --grace-period=0 --force`로 퇴거시켜야 새 노드에 생성됩니다.",
        backendTakeaway:
          "StatefulSet 장애 복구 시에는 자동 강제 스케줄링이 보류될 수 있으므로 노드 상태 확인 후 강제 Pod 삭제 절차를 런북에 포함해야 합니다.",
      },
    ],
    backToChapterId: "ch2-workload-deployment",
  },
  {
    slug: "slide-06-service-endpoints",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 6,
    imagePath: "/images/k8s-slides/tvr-slide-06.jpg",
    title: "트래픽의 안정적 관문: Service 타입과 Endpoint 라우팅",
    subtitle:
      "실체 프로세스도 없는 가상의 `ClusterIP`가 어떻게 워커 노드에서 실제 Pod IP로 패킷을 꺾어줄까? kube-proxy, EndpointSlices, CoreDNS, 그리고 `externalTrafficPolicy`의 비밀.",
    readingMinutes: 10,
    coreQuestion:
      "Service ClusterIP로 패킷을 쏘았는데 `ping`은 응답조차 안 오지만 HTTP `curl`은 정상 응답이 오는 이유는 무엇이며, Service가 Pod와 연결되는 실제 메커니즘은 무엇일까?",
    conceptCards: [
      {
        label: "L4 VIP · INTERNAL",
        title: "ClusterIP & CoreDNS",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "클러스터 내부에서만 유효한 가상 IP를 할당하고, CoreDNS가 `<svc>.<ns>.svc.cluster.local` 도메인을 이 VIP로 응답합니다.",
        backendImpact:
          "ClusterIP는 실제 NIC에 바인딩된 IP가 아니라 커널 Netfilter(DNAT) 규칙 집합이므로 ICMP ping이 응답하지 않으며, TCP/UDP 포트 매칭만 동작합니다.",
      },
      {
        label: "EXPOSURE · NODE",
        title: "NodePort (30000~32767)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "클러스터의 모든 워커 노드 IP에 동일한 정적 포트를 열어 외부에서 `<NodeIP>:<NodePort>`로 들어온 트래픽을 Service로 넘깁니다.",
        backendImpact:
          "기본값(`externalTrafficPolicy: Cluster`)에서는 트래픽을 받은 노드에 대상 Pod가 없어도 다른 노드 Pod로 한 번 더 홉(SNAT)하므로 클라이언트 원본 IP가 가려집니다.",
      },
      {
        label: "EXPOSURE · CLOUD",
        title: "LoadBalancer",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "클라우드 프로바이더(CCM)와 연동해 AWS NLB/ALB, GCP LB 같은 외부 로드밸런서를 프로비저닝하고 NodePort/Pod로 연결합니다.",
        backendImpact:
          "마이크로서비스 30개마다 LoadBalancer 타입을 붙이면 클라우드 LB 비용이 30배로 치솟으므로, 보통 Ingress Controller 1개에만 LoadBalancer를 씁니다.",
      },
      {
        label: "MAPPING · DYNAMIC",
        title: "EndpointSlices",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "Service의 `selector`와 일치하고 `readinessProbe`를 통과한 Pod IP:Port 목록을 최대 100개 단위 조각으로 관리하는 오브젝트입니다.",
        backendImpact:
          "구형 `Endpoints`는 Pod가 5,000개일 때 Pod 1개만 바뀌어도 5,000개 전체 목록을 etcd와 모든 노드에 재전송했지만, `EndpointSlices`는 바뀐 슬라이스 1개만 갱신합니다.",
      },
    ],
    comparisonTable: {
      title: "externalTrafficPolicy: Cluster vs Local 비교 (NodePort / LoadBalancer)",
      headers: ["비교 항목", "Cluster (기본값)", "Local"],
      rows: [
        [
          "라우팅 범위",
          "클러스터 내 모든 노드의 Ready Pod로 균등 분산",
          "트래픽이 도착한 **해당 노드에 있는 Pod**로만 전달",
        ],
        [
          "추가 네트워크 홉",
          "다른 노드 Pod로 갈 때 Node-to-Node 1홉 추가",
          "로컬 전달만 하므로 추가 홉 없음 (저지연)",
        ],
        [
          "클라이언트 원본 IP 보존",
          "SNAT 발생으로 Pod에서 보는 출발지 IP가 노드 IP로 변조",
          "SNAT 없이 실제 클라이언트 IP 그대로 보존",
        ],
        [
          "트래픽 편중 위험",
          "없음 (고르게 분산)",
          "노드별 Pod 수가 다르면 트래픽 쏠림 가능 (HealthCheckNodePort 필수)",
        ],
      ],
    },
    kernelDeepDive: {
      title: "패킷이 Service VIP에서 Pod IP로 바뀌는 순간: Netfilter DNAT와 kube-proxy",
      lead: "`kube-proxy`는 패킷을 받아서 대신 전달해 주는 유저 공간 프록시 서버가 아닙니다(과거 userspace 모드는 폐기). 현대 쿠버네티스에서 `kube-proxy`는 커널 규칙을 작성하는 설정 관리자에 가깝습니다.",
      points: [
        {
          title: "1. iptables 모드: PREROUTING/OUTPUT → KUBE-SERVICES 체인",
          detail:
            "Pod가 `10.96.0.10:80`으로 SYN 패킷을 보내면 리눅스 커널 Netfilter의 `nat` 테이블이 가로채 `KUBE-SVC-XXX` 체인을 탑니다. `statistic mode random --probability` 규칙으로 엔드포인트 수(예: 3개면 0.33, 0.50, 1.0)에 따라 DNAT(목적지 IP를 Pod IP로 변조)를 수행하고 conntrack 테이블에 연결을 기억시킵니다.",
        },
        {
          title: "2. Session Affinity와 Long-lived gRPC 커넥션 함정",
          detail:
            "L4 기반 `kube-proxy`는 **TCP 연결이 맺어지는 첫 SYN 패킷 시점**에만 Pod를 고릅니다. 따라서 HTTP/2나 gRPC처럼 하나의 TCP 연결을 오래 물고 재사용하는 클라이언트는, 뒤에 Pod를 10대로 Scale-out 해도 기존 연결이 계속 같은 Pod 1대에만 꽂혀 부하가 분산되지 않는 현상이 발생합니다(L7 Envoy/Linkerd 프록시 또는 클라이언트 측 DNS 라운드로빈 필요).",
        },
        {
          title: "3. CoreDNS `ndots:5`와 DNS 지연 이슈",
          detail:
            "쿠버네티스 Pod의 `/etc/resolv.conf`에는 기본 `options ndots:5`가 들어갑니다. 점이 5개 미만인 외부 도메인(`api.github.com` → 점 2개)을 호출하면, 앱이 DNS를 찾을 때 `api.github.com.prod.svc.cluster.local`, `...svc.cluster.local`, `...cluster.local`을 차례로 먼저 다 찔러본 뒤에야 외부 DNS를 물어봐 불필요한 DNS 쿼리가 4~5배 늘어납니다(도메인 끝에 마침표 `.`을 붙이거나 `dnsConfig`로 `ndots:2` 최적화).",
        },
      ],
    },
    codeExample: {
      title: "Service · EndpointSlices · CoreDNS 실전 검증 명령",
      language: "bash",
      code: `# 1) Service가 실제로 잡은 Pod IP 목록(EndpointSlices) 확인
kubectl get endpointslices -l kubernetes.io/service-name=order-api -n prod -o wide

# 2) Pod 내부에서 Service DNS 및 resolv.conf(ndots) 확인
kubectl exec -n prod deploy/api-gateway -- cat /etc/resolv.conf
kubectl exec -n prod deploy/api-gateway -- nslookup order-api.prod.svc.cluster.local

# 3) 워커 노드에서 kube-proxy가 만든 NAT 규칙 직접 추적 (iptables 모드)
# sudo iptables -t nat -L KUBE-SERVICES -n | grep order-api`,
      explanation:
        "Service 트러블슈팅의 80%는 `get endpointslices` 한 줄로 끝납니다. 여기에 Pod IP가 안 보인다면 Service Selector 오타거나 Pod가 `readinessProbe`를 통과하지 못한 상태입니다.",
    },
    realWorldSystems: {
      title: "kube-proxy 데이터플레인 구현체 진화",
      headers: ["데이터플레인 모드", "패킷 라우팅 메커니즘", "성능 및 확장성 특징"],
      rows: [
        [
          "iptables (기본)",
          "Netfilter 순차 규칙 체인(O(N))",
          "중소형 클러스터에 무난하나 Service 5,000개 이상에서 규칙 갱신 지연 급증",
        ],
        [
          "IPVS",
          "커널 해시 테이블 기반 L4 로드밸런서(O(1))",
          "Least Connection 등 다양한 알고리즘 지원, 대규모 클러스터에서 훨씬 빠름",
        ],
        [
          "Cilium eBPF",
          "소켓 레벨(`connect()`) eBPF 후크로 즉시 DNAT",
          "iptables 자체를 우회해 패킷 경로를 단축하고 kube-proxy 컨테이너 없이도 동작",
        ],
        [
          "Gateway / Service Mesh (Envoy)",
          "유저 공간 L7 프록시로 요청 단위 분산",
          "gRPC/HTTP2 멀티플렉싱 부하 분산, 재시도, 서킷 브레이킹 지원",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "gRPC 백엔드 서비스의 CPU가 80%를 넘어 HPA가 Pod를 2개에서 8개로 늘렸습니다. 그런데 `kubectl top pods`를 보니 기존 Pod 2개만 CPU 90%로 여전히 불타고 새로 뜬 6개 Pod는 CPU 1%로 놀고 있습니다. 왜 그럴까요?",
        hint: "kube-proxy는 L4(TCP 커넥션 단위) 라우터이고, gRPC(HTTP/2)는 하나의 TCP 연결을 어떻게 쓰는지 연결해 보세요.",
        answer:
          "gRPC는 HTTP/2 기반이라 클라이언트가 **단일 장기 TCP 커넥션을 계속 유지(Multiplexing)**하며 요청을 보냅니다. L4 로드밸런서인 `kube-proxy`는 최초 TCP 연결 수립 시점에만 Pod 1대를 골라 DNAT하므로, 기존 클라이언트가 연결을 끊지 않는 한 새로 뜬 6개 Pod로 트래픽이 전혀 넘어가지 않습니다. 해결하려면 L7 프록시(Envoy/Ingress/Istio)를 두거나 클라이언트 측 gRPC Round-Robin 로드밸런싱 + Headless Service를 사용해야 합니다.",
        backendTakeaway:
          "HPA로 gRPC/WebSocket 서버를 늘려도 L4 Service 뒤에서는 기존 연결이 분산되지 않습니다. L7 프록시 또는 연결 수명 제한(`MAX_CONNECTION_AGE`)이 필수입니다.",
      },
      {
        question:
          "외부 클라이언트의 실제 IP를 기반으로 API Rate Limiting을 걸어야 해서 `LoadBalancer` Service에 `externalTrafficPolicy: Local`을 적용했습니다. 이후 한 노드에 파드가 없는 상태일 때 어떤 동작이 일어나야 트래픽이 유실되지 않을까요?",
        hint: "외부 클라우드 로드밸런서가 어떤 노드 IP로 헬스체크(`healthCheckNodePort`)를 때리는지 생각해 보세요.",
        answer:
          "`externalTrafficPolicy: Local`이 켜지면 Kubernetes는 자동으로 `healthCheckNodePort`를 열어두고, 해당 노드에 로컬 Ready Pod가 1개 이상 있는 노드에만 헬스체크 200 OK를 돌려줍니다. 외부 LB가 이 헬스체크를 보고 Pod가 있는 노드로만 트래픽을 보내므로 유실 없이 원본 클라이언트 IP가 보존됩니다.",
        backendTakeaway:
          "`externalTrafficPolicy: Local`을 쓸 때는 클라우드 LB가 `healthCheckNodePort`를 사용하도록 어노테이션/설정이 맞춰져 있는지 반드시 확인해야 합니다.",
      },
    ],
    backToChapterId: "ch3-networking-security",
  },
  {
    slug: "slide-07-ingress-networkpolicy",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 7,
    imagePath: "/images/k8s-slides/tvr-slide-07.jpg",
    title: "L7 라우팅과 마이크로세그멘테이션: Ingress & Network Policy",
    subtitle:
      "외부 HTTP 트래픽을 도메인·경로별로 쪼개는 외곽 성문(Ingress)과, 클러스터 내부 동서(East-West) 트래픽을 제로 트러스트 화이트리스트로 잠그는 내곽 방벽(NetworkPolicy).",
    readingMinutes: 10,
    coreQuestion:
      "기본 상태의 쿠버네티스 클러스터는 모든 Pod끼리 서로 통신이 다 열려 있다(Flat Network). 결제 DB Pod로 가는 트래픽을 백엔드 API Pod에만 허용하려면 왜 Ingress가 아니라 NetworkPolicy가 필요한가?",
    conceptCards: [
      {
        label: "OUTER · L7 GATE",
        title: "Ingress & Ingress Controller",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Ingress 리소스는 HTTP Host/Path 라우팅 규칙과 TLS 인증서 명세일 뿐이며, 실제 트래픽 처리는 Nginx/ALB/Envoy 같은 Ingress Controller가 수행합니다.",
        backendImpact:
          "하나의 외부 LoadBalancer IP 뒤에 `/api`, `/admin`, `auth.example.com` 등 수십 개 서비스를 호스팅해 인프라 비용과 인증서 관리를 통합합니다.",
      },
      {
        label: "NEXT-GEN · L4/L7",
        title: "Gateway API (Ingress의 진화)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "Ingress의 어노테이션 난립 한계를 해결하기 위해 `GatewayClass` → `Gateway` → `HTTPRoute`로 인프라와 앱 팀의 역할을 분리한 차세대 표준입니다.",
        backendImpact:
          "가중치 기반 트래픽 분할(Canary), HTTP 헤더 기반 라우팅, gRPC/TCP 라우팅을 벤더 비종속 표준 스펙으로 표현합니다.",
      },
      {
        label: "INNER · ISOLATION",
        title: "NetworkPolicy (화이트리스트)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`podSelector`로 대상을 지정해 `Ingress`(들어오는 트래픽)와 `Egress`(나가는 트래픽)를 라벨·네임스페이스·IP 대역 기준으로 허용합니다.",
        backendImpact:
          "특정 Pod를 선택한 NetworkPolicy가 단 하나라도 생기면, 그 순간 해당 Pod는 정책에 적힌 허용 경로 외의 모든 통신이 차단(Default Deny)됩니다.",
      },
      {
        label: "PREREQUISITE · CNI",
        title: "CNI 플러그인 강제 의존성",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "NetworkPolicy 규칙을 실제 커널 iptables/eBPF 드롭 규칙으로 내리는 주체는 K8s 코어가 아니라 CNI(Calico, Cilium, VPC CNI)입니다.",
        backendImpact:
          "NetworkPolicy를 지원하지 않는 단순 CNI(예: 기본 Flannel) 환경에서는 YAML을 apply해도 오류 없이 무시되어 보안이 뚫린 채 방치됩니다.",
      },
    ],
    comparisonTable: {
      title: "외곽 관문(Ingress) vs 내부 방벽(NetworkPolicy) 비교",
      headers: ["비교 축", "Ingress", "NetworkPolicy"],
      rows: [
        ["동작 계층", "L7 (HTTP / HTTPS / gRPC Host·Path)", "L3 / L4 (IP·Port·Protocol 기반, Cilium은 L7 확장)"],
        ["트래픽 방향", "외부(North-South) → 내부 Service", "Pod 간 양방향(East-West Ingress/Egress)"],
        ["기본 동작 상태", "Ingress 규칙이 없으면 외부 노출 안 됨", "정책이 없으면 모든 Pod 간 통신 **전면 허용**"],
        ["실행 주체", "Ingress Controller 파드 (Nginx/ALB/Envoy)", "워커 노드의 CNI 에이전트 (Calico/Cilium)"],
        ["연결 차단 시 증상", "HTTP 404 Not Found 또는 502/503", "TCP SYN 패킷 드롭으로 연결 타임아웃 (Connection timed out)"],
      ],
    },
    kernelDeepDive: {
      title: "실무에서 자주 헷갈리는 Ingress와 NetworkPolicy의 내부 동작 3가지",
      lead: "Ingress 설정과 NetworkPolicy 조합은 겉으로 보기엔 단순하지만, 실전 트래픽 경로에서는 Controller 동작 방식과 Stateful 방화벽 특성 때문에 예상치 못한 차단이 일어납니다.",
      points: [
        {
          title: "1. Ingress Controller는 Service VIP를 건너뛰고 Pod IP로 직접 쏘기도 한다",
          detail:
            "`ingress-nginx`는 매 요청마다 `ClusterIP`를 거쳐 `kube-proxy` iptables를 타는 대신, 스스로 `EndpointSlices`를 Watch해 upstream 목록을 메모리에 들고 있다가 **Pod IP로 직접 프록시**합니다. 그래서 Service VIP가 아니라 Pod 자체가 통신 가능한지 NetworkPolicy를 점검해야 합니다.",
        },
        {
          title: "2. NetworkPolicy는 Stateful(연결 추적)이고 Additive(합집합)다",
          detail:
            "A Pod에서 B Pod로의 Ingress를 허용하면, B에서 A로 돌아가는 응답 패킷(Established/Related)은 별도 Egress 규칙 없이도 conntrack 덕분에 자동 허용됩니다. 또한 여러 NetworkPolicy가 같은 Pod에 걸리면 규칙들은 충돌하지 않고 합집합(OR)으로 더해집니다.",
        },
        {
          title: "3. `namespaceSelector`와 `podSelector`의 AND vs OR 문법 함정",
          detail:
            "YAML 배열에서 `- ` 하이픈 하나 아래에 `namespaceSelector`와 `podSelector`를 나란히 쓰면 AND 조건('그 네임스페이스의 그 파드')이고, 각각 앞에 `- `를 붙여 두 개 원소로 쓰면 OR 조건('그 네임스페이스 전체 OR 모든 네임스페이스의 그 파드')이 되어 보안이 의도치 않게 활짝 열립니다.",
        },
      ],
    },
    codeExample: {
      title: "Ingress (TLS + Path 라우팅) & Egress DNS 예외 포함 Default-Deny",
      language: "yaml",
      code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: commerce-ingress
  namespace: prod
  annotations:
    nginx.ingress.kubernetes.io/proxy-read-timeout: "60"
spec:
  ingressClassName: nginx
  tls:
    - hosts: ["api.example.com"]
      secretName: api-tls-cert
  rules:
    - host: api.example.com
      http:
        paths:
          - path: /orders
            pathType: Prefix
            backend:
              service:
                name: order-api
                port:
                  number: 8080
---
# Egress 화이트리스트 적용 시 CoreDNS(UDP/TCP 53) 허용 필수!
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-dns-egress
  namespace: prod
spec:
  podSelector: {} # prod 네임스페이스 모든 파드에 적용
  policyTypes: ["Egress"]
  egress:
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
      explanation:
        "네임스페이스 전체 Default-Deny를 걸 때는 반드시 `allow-dns-egress`를 같이 배치해야 애플리케이션 파드가 내부 서비스 이름(`order-api`)을 DNS로 해석할 수 있습니다.",
    },
    realWorldSystems: {
      title: "엔터프라이즈 환경의 Ingress Controller 및 CNI 선택 기준",
      headers: ["솔루션", "계층 / 역할", "선택 시 강점"],
      rows: [
        [
          "NGINX Ingress Controller",
          "L7 Ingress",
          "가장 범용적, 풍부한 어노테이션과 커스텀 설정, 온프레미스/클라우드 겸용",
        ],
        [
          "AWS Load Balancer Controller",
          "L7 Ingress (ALB 직접 제어)",
          "Pod IP 타겟 모드로 중간 노드 홉 제거, AWS WAF/ACM 네이티브 통합",
        ],
        [
          "Calico",
          "CNI + NetworkPolicy",
          "성숙한 L3/L4 정책 엔진, GlobalNetworkPolicy 지원, BGP 라우팅 강점",
        ],
        [
          "Cilium",
          "eBPF CNI + NetworkPolicy + Gateway",
          "커널 eBPF로 L7 HTTP/gRPC 단위 정책(`CiliumNetworkPolicy`) 및 Hubble 패킷 관측 제공",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "보안 감사 대응을 위해 `prod` 네임스페이스에 아래처럼 NetworkPolicy를 작성했습니다. 그런데 의도와 달리 `dev` 네임스페이스에 있는 아무 파드나 `prod`의 DB 파드에 접속이 뚫려 있었습니다. YAML 문법에서 무엇이 잘못되었을까요?\n```yaml\nfrom:\n- namespaceSelector:\n    matchLabels: { env: prod }\n- podSelector:\n    matchLabels: { role: api }\n```",
        hint: "YAML 리스트 아이템(`- `)이 1개일 때와 2개일 때의 논리 연산(AND vs OR)을 비교해 보세요.",
        answer:
          "`namespaceSelector`와 `podSelector` 앞에 각각 하이픈(`- `)이 붙어 **OR 조건**으로 해석되었기 때문입니다. 첫 번째 규칙은 `env: prod` 네임스페이스 전체를, 두 번째 규칙은 '**동일 네임스페이스(`prod`) 내부의 `role: api` 파드**'(네임스페이스 셀렉터가 없을 때는 정책과 같은 네임스페이스 기준)를 뜻하지만, 만약 `namespaceSelector: {}`와 잘못 조합되거나 의도치 않은 OR 분리가 일어나면 허용 범위가 크게 넓어집니다. 정확히 특정 네임스페이스의 특정 파드만 허용하려면 두 번째 `-`를 빼고 하나의 리스트 항목 안에 `namespaceSelector`와 `podSelector`를 나란히 써야 AND가 됩니다.",
        backendTakeaway:
          "NetworkPolicy의 `from`/`to` 배열에서 `-` 하나 차이가 전체 네임스페이스 개방(OR) vs 정밀 격리(AND)를 가릅니다. 적용 후 반드시 차단 테스트를 수행해야 합니다.",
      },
      {
        question:
          "클러스터에 Flannel 기본 CNI만 설치된 테스트 환경에서 Default-Deny `NetworkPolicy`를 `kubectl apply` 했는데 정상 생성되었다고 나왔습니다. 그런데도 파드 간 `curl` 통신이 여전히 다 성공하는 이유는 무엇일까요?",
        hint: "NetworkPolicy 오브젝트를 실제 네트워크 드롭 규칙으로 강제하는 주체가 누구인지 떠올려 보세요.",
        answer:
          "Kubernetes API Server는 `NetworkPolicy` 리소스 스키마를 저장만 할 뿐 실제 패킷 필터링은 **CNI 플러그인**이 담당합니다. 기본 Flannel처럼 NetworkPolicy 컨트롤러가 없는 CNI에서는 리소스가 저장은 되지만 커널 규칙으로 변환되지 않아 모든 트래픽이 그대로 통과합니다.",
        backendTakeaway:
          "NetworkPolicy 도입 시에는 CNI(Calico, Cilium, AWS VPC CNI Network Policy 등) 지원 여부를 먼저 검증해야 '정책만 있고 차단은 안 되는' 거짓 보안 상태를 피할 수 있습니다.",
      },
    ],
    backToChapterId: "ch3-networking-security",
  },
  {
    slug: "slide-08-pv-pvc-storageclass",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 8,
    imagePath: "/images/k8s-slides/tvr-slide-08.jpg",
    title: "상태의 영속성: PersistentVolume(PV)과 동적 프로비저닝",
    subtitle:
      "컨테이너의 휘발성 루트 디스크를 넘어, 개발자의 PVC(요구서)와 StorageClass(공장)가 CSI 드라이버를 통해 물리 디스크(PV)를 자동 생성·바인딩하는 전 과정.",
    readingMinutes: 9,
    coreQuestion:
      "Deployment `replicas: 3`에 `ReadWriteOnce` EBS PVC 하나를 공유 마운트하면 왜 새 파드가 뜨지 못하고 `Multi-Attach error`가 터지며, `WaitForFirstConsumer` 옵션은 왜 필수일까?",
    conceptCards: [
      {
        label: "DEVELOPER · CLAIM",
        title: "PersistentVolumeClaim (PVC)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Pod가 필요로 하는 스토리지 용량(30Gi), 접근 모드(`RWO`/`RWX`), StorageClass 이름을 명시하는 네임스페이스 스코프 요청서입니다.",
        backendImpact:
          "Pod 매니페스트에 AWS EBS 볼륨 ID를 직접 박지 않고 PVC 이름만 참조하므로, 개발·스테이징·운영 클러스터 간 YAML 이식성이 유지됩니다.",
      },
      {
        label: "FACTORY · PROVISIONER",
        title: "StorageClass (동적 프로비저너)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "스토리지 등급(gp3 SSD, io2 고성능, EFS 공유 등)과 CSI 프로비저너, 회수 정책(`reclaimPolicy`), 바인딩 시점을 정의하는 템플릿입니다.",
        backendImpact:
          "관리자가 미리 PV 100개를 수동으로 파놓지 않아도, PVC가 생성되는 순간 StorageClass가 인프라 API를 호출해 디스크를 즉석 생성합니다.",
      },
      {
        label: "INFRA · RESOURCE",
        title: "PersistentVolume (PV)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "실제 생성된 물리적/클라우드 블록 스토리지를 나타내는 클러스터 스코프 객체이며, 한 번 바인딩된 PVC와 1:1 수명 주기를 맺습니다.",
        backendImpact:
          "`reclaimPolicy`가 `Delete`면 PVC 삭제 시 실제 클라우드 디스크도 함께 날아가고, `Retain`이면 데이터가 남아 수동 복구가 가능합니다.",
      },
      {
        label: "STANDARD · CSI",
        title: "CSI (Container Storage Interface)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "K8s 코어 코드 밖에서 벤더별 스토리지 Attach/Mount/Snapshot을 처리하는 표준 플러그인(Controller + Node DaemonSet)입니다.",
        backendImpact:
          "과거 K8s 트리에 내장되었던 볼륨 드라이버가 전부 CSI로 이관되어 클라우드 볼륨 확장(`allowVolumeExpansion`)과 스냅샷을 안정적으로 처리합니다.",
      },
    ],
    comparisonTable: {
      title: "AccessModes와 VolumeBindingMode 실무 핵심 비교",
      headers: ["옵션 구분", "값", "동작 의미", "주의점 및 적합 사례"],
      rows: [
        [
          "AccessMode",
          "ReadWriteOnce (RWO)",
          "단일 노드에서만 읽기/쓰기 마운트 가능",
          "AWS EBS, GCP PD 등 블록 스토리지 기본값. 여러 노드 Pod 공유 불가",
        ],
        [
          "AccessMode",
          "ReadWriteMany (RWX)",
          "여러 노드 Pod에서 동시에 읽기/쓰기 가능",
          "AWS EFS, NFS, CephFS 등 파일 스토리지 필요 (블록 대비 지연 높음)",
        ],
        [
          "BindingMode",
          "Immediate",
          "PVC 생성 즉시(Pod 스케줄링 전) PV 생성",
          "멀티 AZ 클러스터에서 Pod가 다른 AZ에 뜨면 볼륨 AZ 불일치로 기동 실패",
        ],
        [
          "BindingMode",
          "WaitForFirstConsumer",
          "실제 Pod가 특정 노드에 스케줄링될 때까지 PV 생성 지연",
          "Pod가 배치된 AZ에 맞춰 EBS 볼륨을 생성하므로 멀티 AZ 환경 필수 설정",
        ],
      ],
    },
    kernelDeepDive: {
      title: "볼륨이 Pod 컨테이너 안으로 들어오기까지: Provision → Attach → Mount",
      lead: "PVC를 만들고 Pod를 띄우면 CSI 드라이버는 백그라운드에서 세 단계의 커널·인프라 작업을 거쳐 호스트의 블록 장치를 컨테이너 내부 경로에 바인딩합니다.",
      points: [
        {
          title: "1. Provision → Attach (Control Plane CSI Controller)",
          detail:
            "CSI Controller가 클라우드 API로 디스크를 생성(Provision)한 뒤, Pod가 스케줄링된 EC2/VM 워커 노드에 해당 블록 장치를 연결(Attach, 예: `/dev/nvme1n1`)합니다.",
        },
        {
          title: "2. NodeStage → NodePublish (Worker Node CSI Node DaemonSet)",
          detail:
            "워커 노드의 `kubelet`과 CSI Node 드라이버가 장치를 포맷(ext4/xfs)해 전역 경로에 마운트(NodeStage)한 뒤, 최종적으로 Pod 디렉토리로 Bind Mount(NodePublish)합니다. `fsGroup`이 지정되어 있으면 마운트 직전 파일 소유 그룹을 재귀 변경합니다(대용량 볼륨에서는 `fsGroupChangePolicy: OnRootMismatch` 필수!).",
        },
        {
          title: "3. 무중단 배포 시 `Multi-Attach error`가 나는 이유",
          detail:
            "`Deployment`에 `RWO` PVC를 붙이고 `RollingUpdate`를 하면, 새 Pod가 다른 노드에 뜰 때 기존 Pod가 아직 옛 노드에서 볼륨 Detach를 안 끝냈으므로 `Multi-Attach error for volume`이 걸려 무한 대기합니다. RWO PVC를 쓰는 워크로드는 `StatefulSet`을 쓰거나 Deployment라면 `strategy: Recreate`로 먼저 내린 뒤 올려야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "멀티 AZ 안전 StorageClass(WaitForFirstConsumer) + Retainer PVC",
      language: "yaml",
      code: `apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: gp3-retain
provisioner: ebs.csi.aws.com
volumeBindingMode: WaitForFirstConsumer # Pod 스케줄링된 AZ에 맞춰 볼륨 생성
reclaimPolicy: Retain                   # 실수로 PVC 삭제해도 실제 EBS 데이터 보호
allowVolumeExpansion: true              # 무중단 온라인 볼륨 크기 증설 허용
parameters:
  type: gp3
  iops: "3000"
  throughput: "125"
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: postgres-data
spec:
  accessModes: ["ReadWriteOnce"]
  storageClassName: gp3-retain
  resources:
    requests:
      storage: 100Gi`,
      explanation:
        "운영 DB용 StorageClass에는 실수로 `kubectl delete pvc`를 치더라도 물리 디스크를 지우지 않는 `reclaimPolicy: Retain`과, 멀티 AZ 스케줄링 충돌을 막는 `WaitForFirstConsumer`, 그리고 용량 증설용 `allowVolumeExpansion: true` 세 가지를 세트로 넣는 것이 정석입니다.",
    },
    realWorldSystems: {
      title: "스토리지 워크로드별 스토리지 백엔드 매핑",
      headers: ["사용 목적", "추천 스토리지 / 모드", "이유"],
      rows: [
        [
          "관계형 DB / Kafka / Redis",
          "로컬 NVMe 또는 EBS gp3/io2 (`RWO`)",
          "낮은 I/O 레이턴시와 높은 IOPS 필수. NFS/EFS 위 DB 운영은 성능·락 문제로 금물",
        ],
        [
          "여러 Pod가 공유하는 업로드/정적 파일",
          "AWS EFS / NFS (`RWX`) 또는 S3 오브젝트 스토리지",
          "가능하면 POSIX RWX보다 S3 Presigned URL 같은 오브젝트 스토리지로 빼는 것이 확장성에 유리",
        ],
        [
          "고성능 임시 스크래치 (정렬/캐시)",
          "`emptyDir` (`medium: Memory` 또는 노드 Ephemeral)",
          "Pod 종료와 함께 날아가도 되는 데이터는 네트워크 블록 스토리지 IOPS를 아낄 수 있음",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "3개의 가용 영역(AZ-a, AZ-b, AZ-c)으로 구성된 클러스터에서 기본 `Immediate` 모드의 EBS StorageClass로 PVC를 먼저 만든 뒤 DB 파드를 띄웠습니다. 파드가 계속 `Pending (volume node affinity conflict)`에 걸려 뜨지 않는 이유는 무엇일까요?",
        hint: "PVC가 먼저 생성되면서 PV가 어느 AZ에 박혔는지, 그리고 Pod가 다른 조건(CPU 여유 등)으로 어느 AZ 노드에 배정되었는지 연결해 보세요.",
        answer:
          "`Immediate` 모드에서는 Pod가 어느 노드에 뜰지 결정되기도 전에 EBS 볼륨을 임의의 AZ(예: AZ-a)에 먼저 만들어 버립니다. 그런데 스케줄러가 자원이나 Affinity 때문에 Pod를 AZ-b 노드로 배정하려고 하거나, 반대로 AZ-a 노드에 자원이 꽉 차 있으면 EBS는 AZ를 넘나들어 Attach될 수 없으므로 스케줄링이 영구 실패합니다. `volumeBindingMode: WaitForFirstConsumer`를 써야 Pod가 뜰 수 있는 노드의 AZ에 맞춰 PV가 생성됩니다.",
        backendTakeaway:
          "멀티 AZ 클러스터에서 모든 블록 스토리지 StorageClass는 `WaitForFirstConsumer`가 기본이어야 합니다.",
      },
      {
        question:
          "수백만 개의 작은 파일이 들어 있는 1TB PVC를 파드에 붙일 때마다 파드 기동이 5분 이상 `ContainerCreating`에서 멈춥니다. 무엇이 병목이며 YAML 한 줄로 어떻게 해결할까요?",
        hint: "리눅스 커널이 볼륨 마운트 시 `securityContext.fsGroup` 소유권 변경을 어떻게 수행하는지 떠올려 보세요.",
        answer:
          "`spec.securityContext.fsGroup`이 설정되어 있으면 Kubelet은 마운트할 때마다 볼륨 내 **모든 파일과 디렉토리를 재귀적으로 순회(`chown/chmod`)**합니다. 파일이 수백만 개면 매번 몇 분이 걸립니다. `fsGroupChangePolicy: OnRootMismatch`를 설정하면 루트 디렉토리 권한만 다를 때(최초 1회) 재귀 변경하고 이후 재마운트 시에는 즉시 통과합니다.",
        backendTakeaway:
          "대량 파일이 쌓이는 stateful 파드(Elasticsearch, Git 저장소 등)에는 `fsGroupChangePolicy: OnRootMismatch`가 기동 지연 해결의 핵심입니다.",
      },
    ],
    backToChapterId: "ch4-storage-resources-observability",
  },
  {
    slug: "slide-09-configmap-secret",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 9,
    imagePath: "/images/k8s-slides/tvr-slide-09.jpg",
    title: "설정의 디커플링: ConfigMap과 Secret 주입 구조",
    subtitle:
      "환경마다 이미지를 새로 굽지 않는 Twelve-Factor App의 실현 — 환경 변수 vs 볼륨 마운트 실시간 동기화 메커니즘과 Base64 Secret의 보안 함정.",
    readingMinutes: 8,
    coreQuestion:
      "왜 Secret은 YAML에 넣을 때 Base64로 인코딩할 뿐 암호화가 아니며, 운영 중인 Pod에서 ConfigMap 값을 바꿀 때 `envFrom`과 `volumeMounts`는 어떻게 다르게 반응할까?",
    conceptCards: [
      {
        label: "CONFIG · PLAIN",
        title: "ConfigMap (비민감 설정)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "애플리케이션 설정 파일(`application.yml`), Feature Flag, 로그 레벨 등 공개 가능한 키-값 또는 전체 텍스트 파일을 담습니다(최대 1MiB).",
        backendImpact:
          "하나의 컨테이너 이미지 태그를 개발·스테이징·운영 환경에 그대로 승격(Build Once, Deploy Anywhere)할 수 있게 합니다.",
      },
      {
        label: "CONFIG · SENSITIVE",
        title: "Secret (민감 정보)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "DB 패스워드, TLS 개인키, Registry 인증(`imagePullSecrets`) 등을 저장하며 Kubelet은 이를 디스크가 아닌 `tmpfs`(RAM)에 마운트합니다.",
        backendImpact:
          "기본값이 Base64 인코딩일 뿐 암호화가 아니므로, 누구나 etcd나 Secret 조회 권한이 있으면 `base64 -d`로 원문을 바로 볼 수 있습니다.",
      },
      {
        label: "INJECTION · ENV",
        title: "환경 변수 주입 (`env` / `envFrom`)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "컨테이너 프로세스 시작 시 `environ` 메모리에 키-값으로 넘겨줍니다.",
        backendImpact:
          "프로세스 시작 시점에 값이 고정되므로, ConfigMap/Secret을 수정해도 **Pod가 재시작되기 전에는 절대 값이 갱신되지 않습니다.**",
      },
      {
        label: "INJECTION · VOLUME",
        title: "볼륨 마운트 (`volumeMounts`)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "지정한 디렉토리에 키 이름을 파일명으로 마운트하며, Kubelet이 약 1분(`syncFrequency`) 주기로 변경을 감지해 원자적으로 교체합니다.",
        backendImpact:
          "원자적 심볼릭 링크(`..data`) 스왑 덕분에 앱 재시작 없이 동적 Reload가 가능하지만, **`subPath` 사용 시 이 실시간 동기화가 꺼집니다.**",
      },
    ],
    comparisonTable: {
      title: "ConfigMap/Secret 주입 방식별 실무 특성 비교",
      headers: ["주입 방식", "실시간 자동 갱신", "프로세스 노출 위험", "적합한 용도"],
      rows: [
        [
          "`env` / `envFrom`",
          "불가 (Pod 재시작 필수)",
          "`/proc/<pid>/environ` 또는 크래시 덤프/에러 로그 유출 주의",
          "기동 시 1회 읽고 마는 포트, 호스트 URL, JVM 옵션",
        ],
        [
          "`volumeMounts` (디렉토리 전체)",
          "지원 (Kubelet 원자적 symlink 교체)",
          "파일 권한(`defaultMode: 0400`)으로 제한 가능, `tmpfs` 저장",
          "TLS 인증서 갱신(cert-manager), 동적 설정 리로드(`nginx.conf`, Spring Config)",
        ],
        [
          "`volumeMounts` + `subPath`",
          "**불가** (원자적 교체 미작동)",
          "파일 권한 제어 가능",
          "기존 파일이 있는 디렉토리에 파일 1개만 덮어쓸 때 (비권장, 별도 디렉토리 마운트 권장)",
        ],
      ],
    },
    kernelDeepDive: {
      title: "Kubelet의 원자적 심볼릭 링크 교체와 Secret 보안 강화 계층",
      lead: "볼륨 마운트된 ConfigMap의 여러 파일을 한꺼번에 바꿀 때 절반만 새 파일이고 절반만 옛 파일인 반쪽 상태(Torn Read)를 막기 위해 Kubelet은 영리한 디렉토리 트릭을 씁니다.",
      points: [
        {
          title: "1. `..data` 심볼릭 링크의 원자적 `rename()` 스왑",
          detail:
            "마운트된 폴더 안을 `ls -la`로 열어보면 실제 파일이 아니라 `application.yml -> ..data/application.yml` 구조로 되어 있고, `..data`는 `..2026_12_29_...` 타임스탬프 폴더를 가리킵니다. ConfigMap이 수정되면 Kubelet은 새 타임스탬프 폴더에 파일을 다 쓴 뒤 `rename()` 시스템 콜로 `..data` 링크만 단번에 갈아 끼워 모든 파일이 동시에 바뀌도록 보장합니다.",
        },
        {
          title: "2. `immutable: true`로 대규모 클러스터 API Server 부하 절감",
          detail:
            "수천 개 Pod가 같은 ConfigMap/Secret을 마운트하면 각 노드의 kubelet이 계속 변경 감시 Watch를 유지합니다. 더 이상 바꿀 일 없는 배포 스냅샷 ConfigMap에 `immutable: true`를 주면 kubelet Watch가 종료되어 API Server 부하가 크게 줄고 실수로 인한 운영 중 설정 변경도 차단됩니다.",
        },
        {
          title: "3. GitOps에서 Secret을 안전하게 다루는 법",
          detail:
            "평문 Secret YAML(Base64)을 Git에 올리면 유출 사고입니다. 실무에서는 **External Secrets Operator (ESO)**로 AWS Secrets Manager/Vault에서 런타임에 K8s Secret을 동기화하거나, **Sealed Secrets**로 클러스터 공개키로 암호화한 뒤 Git에 커밋합니다. 또한 API Server에 `EncryptionConfiguration`을 설정해 etcd 저장 시 AES-CBC/KMS 암호화를 적용해야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "immutable ConfigMap + tmpfs Secret 마운트 및 Rollout 트리거 패턴",
      language: "yaml",
      code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: order-api-config-v12
data:
  application.yml: |
    server:
      shutdown: graceful
    logging:
      level:
        com.example.order: INFO
immutable: true # 배포 단위 불변 처리로 안정성과 API Server 성능 확보
---
# Pod spec 내부에서 subPath 없이 디렉토리 마운트 + 0400 보안 권한
volumeMounts:
  - name: app-config
    mountPath: /app/config
    readOnly: true
  - name: db-creds
    mountPath: /app/secrets
    readOnly: true
volumes:
  - name: app-config
    configMap:
      name: order-api-config-v12
  - name: db-creds
    secret:
      secretName: order-db-secret
      defaultMode: 0400`,
      explanation:
        "설정 파일은 `/app/config` 전용 디렉토리로 통째 마운트해 `subPath` 제약을 피하고, Secret 파일 권한을 `0400`으로 제한해 최소 권한 원칙을 지킵니다.",
    },
    realWorldSystems: {
      title: "실무 Secret 및 설정 관리 스택 조합",
      headers: ["패턴 / 도구", "역할", "사용 이유"],
      rows: [
        [
          "External Secrets Operator (ESO)",
          "AWS Secrets Manager / GCP SM / Vault → K8s Secret 동기화",
          "시크릿의 단일 진실 공급원(SSOT)을 외부 KMS에 두고 K8s에는 동기화만 수행",
        ],
        [
          "Bitnami Sealed Secrets",
          "클러스터 공개키로 암호화된 `SealedSecret` CRD 생성",
          "GitOps(ArgoCD) 저장소에 시크릿을 안전하게 커밋 가능",
        ],
        [
          "Reloader (Stakater) / Helm Checksum",
          "ConfigMap/Secret 해시 변경 시 Deployment 자동 롤아웃",
          "`envFrom` 방식을 쓰면서도 설정 변경 누락 없이 Pod 재기동 보장",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Nginx 설정 파일(`nginx.conf`)을 ConfigMap으로 관리하면서, 컨테이너 내부의 기존 `/etc/nginx/` 폴더에 있는 다른 파일들을 지우지 않으려고 `subPath: nginx.conf`를 써서 마운트했습니다. ConfigMap을 수정한 뒤 5분을 기다려도 컨테이너 안의 `/etc/nginx/nginx.conf` 내용이 바뀌지 않는 이유는 무엇일까요?",
        hint: "Kubelet이 파일 내용을 실시간으로 갱신할 때 사용하는 `..data` 심볼릭 링크 메커니즘과 `subPath`의 동작을 비교해 보세요.",
        answer:
          "`subPath` 마운트는 특정 파일 하나만 Linux Bind Mount로 직접 꽂아 넣는 방식이라, Kubelet이 실시간 갱신에 사용하는 **`..data` 디렉토리 심볼릭 링크 교체 메커니즘이 작동하지 않습니다.** 공식 문서에서도 `subPath`로 마운트된 ConfigMap/Secret은 자동 업데이트를 받지 못한다고 명시되어 있습니다. 실시간 갱신이 필요하면 `subPath`를 쓰지 말고 별도 하위 디렉토리(예: `/etc/nginx/conf.d`)에 전체 볼륨을 마운트해야 합니다.",
        backendTakeaway:
          "동적 설정 리로드가 필요한 컨테이너에서는 `subPath`를 피하고 전용 디렉토리에 볼륨 전체를 마운트해야 Kubelet 자동 동기화가 동작합니다.",
      },
      {
        question:
          "보안 담당자가 'Kubernetes Secret은 Base64로 인코딩만 되어 있어서 안전하지 않다'고 지적했습니다. 운영 클러스터에서 Secret을 진짜 안전하게 보호하기 위해 API Server(etcd) · RBAC · GitOps 3단계에서 각각 적용해야 할 대책은 무엇인가요?",
        hint: "저장 시 암호화(At-Rest), 접근 통제(RBAC), 코드 저장소 유출 방지를 나눠서 답해 보세요.",
        answer:
          "1) **etcd 암호화(Encryption at Rest)**: API Server에 `EncryptionConfiguration`(AES-GCM 또는 KMS 프로바이더)을 켜 etcd 디스크에 평문으로 저장되지 않게 합니다.\n2) **RBAC 최소 권한**: 일반 개발자나 불필요한 Pod ServiceAccount가 `secrets` 리소스를 `get/list/watch` 하지 못하도록 차단합니다.\n3) **GitOps 암호화/외부화**: Git에는 평문 Base64 Secret을 절대 올리지 않고 External Secrets Operator나 Sealed Secrets를 사용합니다.",
        backendTakeaway:
          "K8s 기본 Secret은 '일반 파일 대신 RAM(`tmpfs`)에 마운트해 준다'는 전송·노드 편의 기능일 뿐, 암호화 저장과 접근 통제는 반드시 별도 설정으로 채워야 합니다.",
      },
    ],
    backToChapterId: "ch2-workload-deployment",
  },
  {
    slug: "slide-10-rbac-security",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 10,
    imagePath: "/images/k8s-slides/tvr-slide-10.jpg",
    title: "제로 트러스트 보안 뼈대: RBAC (인증과 인가)",
    subtitle:
      "API Server 문 앞에서 '너는 누구인가(AuthN)'와 '이 리소스를 건드릴 자격이 있는가(AuthZ)'를 판별하는 Subject → Binding → Role(API Groups · Resources · Verbs) 구조.",
    readingMinutes: 9,
    coreQuestion:
      "애플리케이션 Pod 내부에 아무 설정도 안 하면 `default` ServiceAccount 토큰이 자동 마운트되는데, 이 Pod가 침해되었을 때 공격자의 횡적 이동(Lateral Movement)을 막기 위해 반드시 손봐야 할 RBAC 및 Pod 보안 설정은 무엇일까?",
    conceptCards: [
      {
        label: "WHO · SUBJECT",
        title: "Subject (User / Group / ServiceAccount)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "API를 호출하는 주체로, 클러스터 외부 사람(OIDC/X.509 인증서 User)과 클러스터 내부 Pod 프로세스(ServiceAccount)로 나뉩니다.",
        backendImpact:
          "Kubernetes는 일반 User 오브젝트를 DB에 따로 저장하지 않고, 인증서 CN이나 OIDC 클레임을 검증해 식별합니다. 반면 ServiceAccount는 네임스페이스 안에 정식 리소스로 존재합니다.",
      },
      {
        label: "WHAT · ROLE",
        title: "Role vs ClusterRole",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "특정 네임스페이스 내 권한을 정의하는 `Role`과, 노드·PV·전역 리소스 및 여러 네임스페이스 공통 템플릿으로 쓰는 `ClusterRole`로 구분됩니다.",
        backendImpact:
          "`Role`에는 거부(Deny) 문법이 없고 오직 허용할 API Group, Resource, Verb(`get/list/watch/create/delete`)만 나열하는 화이트리스트 방식입니다.",
      },
      {
        label: "LINK · BINDING",
        title: "RoleBinding vs ClusterRoleBinding",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "Subject와 Role을 연결합니다. `ClusterRole`을 `RoleBinding`으로 묶으면 **해당 네임스페이스 안에서만** 그 ClusterRole 권한이 유효해집니다.",
        backendImpact:
          "팀별 네임스페이스 관리자에게 매번 Role을 새로 짜주지 않고 공용 `ClusterRole/edit`을 각 팀 네임스페이스에 `RoleBinding`으로 꽂아 재사용할 수 있습니다.",
      },
      {
        label: "TOKEN · MODERN",
        title: "Projected ServiceAccount Token",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "K8s 1.24+부터는 만료 없는 영구 Secret 토큰 생성이 중단되고, `TokenRequest` API가 시간 제한·대상(Audience) 제한된 단기 JWT를 마운트합니다.",
        backendImpact:
          "K8s API를 전혀 호출할 필요 없는 일반 웹 API Pod는 `automountServiceAccountToken: false`를 주어 아예 토큰 파일 자체를 없애야 공격 표면을 줄입니다.",
      },
    ],
    comparisonTable: {
      title: "Role/ClusterRole + Binding 4가지 조합의 실제 권한 범위",
      headers: ["Role 유형", "Binding 유형", "적용 범위", "실무 대표 예시"],
      rows: [
        [
          "Role",
          "RoleBinding",
          "단일 네임스페이스 내 특정 권한",
          "`prod` 네임스페이스 배포용 CI ServiceAccount",
        ],
        [
          "ClusterRole",
          "RoleBinding",
          "단일 네임스페이스 내로 **범위 축소** 적용",
          "공용 `view`/`edit` ClusterRole을 `team-a` 네임스페이스에만 부여",
        ],
        [
          "ClusterRole",
          "ClusterRoleBinding",
          "클러스터 전체 네임스페이스 + 비네임스페이스 리소스(Node/PV)",
          "Prometheus 스크래퍼, Ingress Controller, Cluster Autoscaler",
        ],
        [
          "Role",
          "ClusterRoleBinding",
          "**불가능** (API 스키마상 허용되지 않음)",
          "네임스페이스 Role은 전역 바인딩에 연결할 수 없음",
        ],
      ],
    },
    kernelDeepDive: {
      title: "API Server 인가 파이프라인과 치명적 RBAC 권한 상승 경로",
      lead: "RBAC은 단순해 보이지만 `verbs`와 `resources` 하나를 잘못 주면 네임스페이스 관리자 권한으로 클러스터 루트(cluster-admin)를 탈취할 수 있는 우회로가 열립니다.",
      points: [
        {
          title: "1. AuthN → AuthZ → Admission Control 3단계 관문",
          detail:
            "요청이 들어오면 ① 인증(AuthN: 클라이언트 인증서/JWT 검증) → ② 인가(AuthZ: RBAC 규칙 중 일치하는 허용 규칙이 1개라도 있으면 통과, 없으면 즉시 403 Forbidden) → ③ Admission Control(Mutating → Schema 검증 → Validating, 예: Pod Security Standards 검사) 순으로 통과합니다.",
        },
        {
          title: "2. Privilege Escalation(권한 상승) 내장 방어선",
          detail:
            "Kubernetes RBAC은 사용자가 자신이 가지지 않은 권한을 남에게 `Role`이나 `RoleBinding`으로 부여할 수 없도록 막습니다. 단, 누군가에게 `pods/exec` 또는 `deployments` 생성 권한을 주면서 강력한 `ServiceAccount`를 Pod에 붙일 수 있다면 그 Pod 안에서 토큰을 훔쳐 우회할 수 있습니다.",
        },
        {
          title: "3. 가장 위험한 권한 2가지: `secrets` list/watch와 `nodes/proxy`",
          detail:
            "`secrets`에 `get/list` 권한을 주면 해당 네임스페이스의 다른 서비스 DB 비밀번호·토큰을 다 긁어갈 수 있습니다. 특정 Secret 하나만 읽어야 한다면 `resourceNames: [\"my-cert\"]` 필드로 정확히 1개 리소스 이름까지 좁혀야 안전합니다.",
        },
      ],
    },
    codeExample: {
      title: "최소 권한 ServiceAccount + `resourceNames` 제한 + 권한 사전 검증(`auth can-i`)",
      language: "yaml",
      code: `apiVersion: v1
kind: ServiceAccount
metadata:
  name: order-api-sa
  namespace: prod
automountServiceAccountToken: false # K8s API 호출 불필요 시 토큰 마운트 자체 차단
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: read-specific-config
  namespace: prod
rules:
  - apiGroups: [""] # Core API group
    resources: ["configmaps"]
    resourceNames: ["feature-flags"] # 특정 ConfigMap 1개만 읽기 허용
    verbs: ["get"]
---
# 권한 검증 CLI (운영 반영 전 반드시 확인):
# kubectl auth can-i get configmaps/feature-flags --as=system:serviceaccount:prod:order-api-sa -n prod
# kubectl auth can-i list secrets --as=system:serviceaccount:prod:order-api-sa -n prod  # -> no`,
      explanation:
        "`kubectl auth can-i --as=...` 명령은 실제로 Pod를 띄우거나 위험한 API를 호출해 보지 않고도 특정 유저나 ServiceAccount가 정확히 어떤 동작을 허용/거부당하는지 즉시 시뮬레이션해 줍니다.",
    },
    realWorldSystems: {
      title: "클라우드 IAM과 K8s RBAC 연동 (Workload Identity)",
      headers: ["환경 / 메커니즘", "동작 방식", "보안 이점"],
      rows: [
        [
          "AWS EKS IRSA / Pod Identity",
          "K8s ServiceAccount를 AWS IAM Role에 OIDC/에이전트로 매핑",
          "노드 전체에 과도한 IAM 권한을 주지 않고 Pod 단위로 S3/SQS 권한 격리",
        ],
        [
          "GCP GKE Workload Identity",
          "K8s SA ↔ Google Cloud SA 바인딩",
          "정적 JSON 키 파일 없이 단기 토큰으로 GCP 리소스 안전 접근",
        ],
        [
          "OIDC (Okta/Keycloak/Dex)",
          "API Server에 `--oidc-issuer-url` 연동",
          "개발자별 X.509 인증서를 수동 발급·폐기하지 않고 사내 SSO 그룹과 RBAC 연동",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "사내 모니터링 팀이 클러스터 내 모든 네임스페이스의 Pod 상태만 읽기 전용(`get`, `list`, `watch`)으로 볼 수 있어야 하고, `Secret`이나 `ConfigMap`은 절대 읽지 못하게 하려 합니다. 어떤 Role과 Binding 조합을 만들어야 할까요?",
        hint: "'모든 네임스페이스'라는 범위와 `RoleBinding` vs `ClusterRoleBinding`의 차이를 생각해 보세요.",
        answer:
          "전역 범위가 필요하므로 **`ClusterRole` + `ClusterRoleBinding`** 조합을 만들고, `ClusterRole`의 `rules`에는 `apiGroups: [\"\"]`, `resources: [\"pods\"]`, `verbs: [\"get\", \"list\", \"watch\"]`만 명시합니다. 만약 특정 1개 네임스페이스만 봐야 한다면 같은 `ClusterRole`을 쓰되 `ClusterRoleBinding` 대신 해당 네임스페이스의 `RoleBinding`으로 묶으면 됩니다.",
        backendTakeaway:
          "권한 정의 재사용은 `ClusterRole`로, 실제 적용 범위 결정은 `RoleBinding`(단일 NS) vs `ClusterRoleBinding`(전체)으로 분리하는 것이 RBAC 설계의 핵심입니다.",
      },
      {
        question:
          "K8s API를 전혀 호출하지 않는 일반 웹 백엔드 Pod가 RCE(원격 코드 실행) 취약점에 뚫렸을 때, 공격자가 Pod 내부에서 가장 먼저 뒤지는 파일 중 하나가 `/var/run/secrets/kubernetes.io/serviceaccount/token`입니다. 이 공격 표면을 사전에 없애는 가장 간단한 설정은 무엇인가요?",
        hint: "Pod 스펙 또는 ServiceAccount 스펙의 토큰 자동 마운트 옵션을 떠올려 보세요.",
        answer:
          "ServiceAccount 또는 Pod의 `spec`에 **`automountServiceAccountToken: false`**를 설정합니다. 이렇게 하면 Pod 내부에 ServiceAccount JWT 토큰 파일이 마운트되지 않아, 애플리케이션 컨테이너가 해킹당하더라도 공격자가 그 토큰으로 K8s API Server에 내부 정찰 요청을 날릴 수 없습니다.",
        backendTakeaway:
          "일반 비즈니스 앱 파드는 `default` SA 대신 전용 SA를 만들고 `automountServiceAccountToken: false`를 기본값으로 두는 것이 Zero Trust 보안의 출발점입니다.",
      },
    ],
    backToChapterId: "ch3-networking-security",
  },
  {
    slug: "slide-11-resources-scheduling",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 11,
    imagePath: "/images/k8s-slides/tvr-slide-11.jpg",
    title: "자원 보호와 정밀한 스케줄링 제어 메커니즘",
    subtitle:
      "Requests/Limits가 커널 cgroups와 QoS 등급, OOMKilled·CPU Throttling으로 번역되는 원리, 그리고 Affinity와 Taints/Tolerations를 활용한 고가용성 배치 전략.",
    readingMinutes: 10,
    coreQuestion:
      "왜 메모리는 `requests == limits`로 바짝 조여야 안전하고, 반대로 CPU는 `limits`를 무턱대고 작게 걸면 평균 사용률이 낮은데도 p99 지연 장애가 터질까?",
    conceptCards: [
      {
        label: "SCHEDULER · GUARANTEE",
        title: "Requests (최소 보장 요구선)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`kube-scheduler`가 노드에 남은 가용 자원을 계산할 때 기준이 되는 최소 보장량(CPU `cpu.shares`/`cpu.weight` 가중치 결정)입니다.",
        backendImpact:
          "실제 트래픽보다 Requests를 너무 크게 잡으면 노드가 텅텅 비어 보이는데도 자원 부족(`Pending`)이 나고, 너무 작게 잡으면 한 노드에 Pod가 과밀 배치됩니다.",
      },
      {
        label: "CGROUPS · CEILING",
        title: "Limits (커널 강제 상한선)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "리눅스 커널 cgroups가 물리적으로 강제하는 상한으로, CPU 초과 시 CFS Throttling(일시 정지), Memory 초과 시 OOMKilled(`Exit 137`)를 발동합니다.",
        backendImpact:
          "노드 내 다른 노이즈 네이버(Noisy Neighbor) 파드가 메모리를 끝없이 먹어 노드 커널 전체가 패닉에 빠지는 것을 막는 최후 방어선입니다.",
      },
      {
        label: "PLACEMENT · MAGNET",
        title: "Node / Pod Affinity & Anti-Affinity",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "Pod가 특정 하드웨어 노드나 다른 Pod를 끌어당기거나(`Affinity`), 같은 장애 도메인(노드/AZ)에 겹치지 않도록 밀어내는(`Anti-Affinity`) 규칙입니다.",
        backendImpact:
          "결제 API 3중화 시 `podAntiAffinity`로 서로 다른 워커 노드·다른 가용 영역(AZ)에 분산시켜 단일 노드 다운 시 전체 장애를 막습니다.",
      },
      {
        label: "PLACEMENT · SHIELD",
        title: "Taints & Tolerations",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "노드에 Taint(가시/거부 표식)를 박아 일반 Pod 접근을 막고, 특수 면역(`Toleration`)을 가진 Pod만 그 노드에 들어올 수 있게 합니다.",
        backendImpact:
          "비싼 GPU 노드나 DB 전용 노드에 일반 웹 서버 Pod가 실수로 올라와 자원을 뺏는 사고를 원천 차단합니다.",
      },
    ],
    comparisonTable: {
      title: "Pod QoS(Quality of Service) 3등급과 OOM 퇴거 우선순위",
      headers: ["QoS 등급", "설정 조건", "OOM 시 커널/Kubelet 처리", "권장 대상"],
      rows: [
        [
          "Guaranteed (최상)",
          "모든 컨테이너의 CPU/Mem `requests == limits` 설정",
          "노드 메모리 고갈 시 **가장 마지막**까지 보호(낮은 `oom_score_adj`)",
          "핵심 결제 API, DB/StatefulSet",
        ],
        [
          "Burstable (중간)",
          "Guaranteed가 아니면서 최소 1개 컨테이너에 `requests` 또는 `limits` 존재",
          "여유 자원은 버스트 사용, 압박 시 `requests` 초과분 비율 따라 중간 퇴거",
          "일반 웹 API(CPU limit 미지정 포함)",
        ],
        [
          "BestEffort (최하)",
          "모든 컨테이너에 `requests`와 `limits` 모두 미설정",
          "노드 자원 부족 시 **가장 먼저(1순위)** Evict / OOMKilled",
          "비중요 테스트 파드 외 운영 사용 금지",
        ],
      ],
    },
    kernelDeepDive: {
      title: "커널 cgroups에서 벌어지는 CPU Throttling과 OOM Score 계산",
      lead: "Kubernetes의 `resources` 필드는 스케줄러 참고용 숫자가 아니라, Kubelet이 컨테이너 생성 시 리눅스 커널 `/sys/fs/cgroup` 파일에 직접 기록하는 하드웨어 제어 파라미터입니다.",
      points: [
        {
          title: "1. CFS Quota (`cpu.cfs_quota_us` / `cpu.max`)와 100ms 주기 함정",
          detail:
            "`limits.cpu: 500m`을 주면 커널 CFS는 100ms(`cfs_period_us=100000`)마다 50ms(`cfs_quota_us=50000`)의 CPU 시간 예산을 줍니다. 만약 JVM 앱의 8개 스레드가 동시에 깨어나 각자 6.25ms씩 일하면, 벽시계 시간으로는 **겨우 6.25ms 만에 50ms 예산을 다 써버려** 남은 93.75ms 동안 커널이 컨테이너 전체를 강제 동결시킵니다. 이것이 평균 CPU가 낮아도 p99가 100ms 단위로 튀는 이유입니다.",
        },
        {
          title: "2. `oom_score_adj`와 컨테이너 Exit Code 137",
          detail:
            "컨테이너가 자기 `limits.memory`를 넘기면 커널 cgroup OOM Killer가 즉시 `SIGKILL`(신호 9 → 종료 코드 `128 + 9 = 137`)로 프로세스를 죽입니다. 반면 노드의 물리 RAM 자체가 바닥나면 노드 전체 OOM Killer가 `oom_score_adj`가 높은(BestEffort → Burstable → Guaranteed 순) 파드부터 골라 사살합니다.",
        },
        {
          title: "3. Taint + NodeAffinity의 완벽한 전용 노드 격리 조합",
          detail:
            "`Toleration`은 '그 노드에 들어갈 **자격**'만 줄 뿐 '반드시 그 노드로 **간다**'는 뜻이 아닙니다. GPU 파드가 일반 CPU 노드로 새지 않고 GPU 노드에만 가게 하려면, GPU 노드에 Taint를 거는 동시에 GPU 파드에 **Toleration(입장권) + NodeAffinity(자석)**를 둘 다 걸어야 합니다.",
        },
      ],
    },
    codeExample: {
      title: "고전용성 Pod 배치(Anti-Affinity + Toleration)와 안전한 Resource 명세",
      language: "yaml",
      code: `spec:
  affinity:
    podAntiAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        - labelSelector:
            matchLabels:
              app: payment-api
          topologyKey: topology.kubernetes.io/zone # 가용 영역(AZ) 단위로 분산 배치
  tolerations:
    - key: "workload"
      operator: "Equal"
      value: "payment"
      effect: "NoSchedule"
  containers:
    - name: payment-api
      image: registry.example.com/payment-api:v1.8.0
      resources:
        requests:
          cpu: "500m"
          memory: "1Gi"
        limits:
          memory: "1Gi" # Memory는 requests==limits로 상한 고정, CPU limit은 Throttling 방지로 생략`,
      explanation:
        "메모리는 `requests == limits`로 고정해 예상치 못한 노드 OOM을 막고, `podAntiAffinity`의 `topologyKey`를 `zone`으로 두어 특정 가용 영역 장애 시에도 다른 AZ의 파드가 살아남게 합니다.",
    },
    realWorldSystems: {
      title: "엔터프라이즈 리소스 거버넌스 및 노드 오토스케일링",
      headers: ["컴포넌트 / 정책", "제어 대상", "실무 적용 효과"],
      rows: [
        [
          "LimitRange",
          "네임스페이스 내 Pod/Container 기본·최소·최대 자원",
          "개발자가 `requests`를 누락해 BestEffort 파드를 올리는 실수 방지",
        ],
        [
          "ResourceQuota",
          "네임스페이스 총 CPU/Memory/PVC/Pod 개수 상한",
          "한 팀의 무한 오토스케일링이 클러스터 전체 노드를 고갈시키는 사고 차단",
        ],
        [
          "Karpenter / Cluster Autoscaler",
          "`Pending` Pod의 `requests`·Affinity·Taint를 보고 노드 자동 증설",
          "실제 스케줄러 제약 조건을 시뮬레이션해 가장 비용 효율적인 인스턴스 타입 선택",
        ],
        [
          "TopologySpreadConstraints",
          "`maxSkew: 1`로 노드/AZ 간 파드 수 균등 분포 강제",
          "단순 `Anti-Affinity`보다 세밀하게 다수 레플리카의 쏠림 현상 방지",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "GPU가 달린 고가 노드에 `dedicated=gpu:NoSchedule` Taint를 걸었습니다. 그런데 GPU가 필요한 AI 추론 Pod에 `tolerations`만 추가하고 `nodeAffinity`를 빼먹었더니, 그 파드가 여전히 일반 CPU 노드에도 스케줄링되었습니다. 왜일까요?",
        hint: "Toleration이 '허용(면역)'인지 '강제 유인(자석)'인지 구분해 보세요.",
        answer:
          "Taint와 Toleration은 노드 쪽의 **거부(Repulsion) 필터**입니다. `tolerations`를 주면 GPU 노드의 Taint를 통과할 수 있는 자격이 생길 뿐, 스케줄러 입장에서는 아무 Taint도 없는 일반 CPU 노드 역시 유효한 후보로 남습니다. GPU 파드가 오직 GPU 노드에만 가도록 묶으려면 **Taint + Toleration(타 파드 진입 차단)과 `nodeAffinity`(GPU 파드를 해당 노드로 유인)**를 반드시 함께 설정해야 합니다.",
        backendTakeaway:
          "전용 노드 풀(GPU, DB, High-Mem) 격리는 항상 `노드 Taint` + `Pod Toleration` + `Pod NodeAffinity` 3종 세트로 구성합니다.",
      },
      {
        question:
          "클러스터에 노드 메모리가 부족해지자 Kubelet이 파드들을 강제 퇴거(Eviction)하기 시작했습니다. A 파드는 `requests/limits`가 모두 없고, B 파드는 `requests: 512Mi, limits: 1Gi`, C 파드는 `requests: 1Gi, limits: 1Gi (CPU도 동일)`입니다. 어떤 순서로 살아남을까요?",
        hint: "Pod QoS 등급(Guaranteed, Burstable, BestEffort)을 각각 매겨보세요.",
        answer:
          "C 파드가 **Guaranteed**, B 파드가 **Burstable**, A 파드가 **BestEffort** 등급입니다. 메모리 압박 시 퇴거는 반대로 **A(BestEffort) → B(Burstable) → C(Guaranteed)** 순서로 일어나므로 C 파드가 가장 끝까지 살아남습니다.",
        backendTakeaway:
          "중요한 서비스일수록 `requests == limits`로 Guaranteed 등급(최소 Memory라도 동일 설정)을 확보해 노드 자원 경합에서 밀리지 않게 보호하세요.",
      },
    ],
    backToChapterId: "ch4-storage-resources-observability",
  },
  {
    slug: "slide-12-metrics-observability-hpa",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 12,
    imagePath: "/images/k8s-slides/tvr-slide-12.jpg",
    title: "운영의 눈과 귀: 메트릭 관측성과 로깅 파이프라인",
    subtitle:
      "Kubelet 내장 cAdvisor에서 Metrics Server를 거쳐 `kubectl top`과 HPA로 이어지는 경량 제어 메트릭 경로와, 장기 관측성(Prometheus/Logs)의 역할 분담.",
    readingMinutes: 9,
    coreQuestion:
      "왜 Metrics Server만 설치되어 있으면 어제 새벽 3시의 CPU 스파이크를 조회할 수 없으며, HPA는 왜 트래픽이 빠졌을 때도 곧바로 Pod 수를 줄이지 않을까?",
    conceptCards: [
      {
        label: "STAGE 1 · SOURCE",
        title: "cAdvisor (Kubelet 내장)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "각 워커 노드의 Kubelet 안에 내장되어 커널 cgroups로부터 컨테이너별 CPU/Memory/Filesystem/Network 사용량을 주기적으로 추출합니다.",
        backendImpact:
          "별도 에이전트를 띄우지 않아도 모든 노드의 `/metrics/cadvisor` 엔드포인트에서 표준 Prometheus 포맷으로 리소스 지표를 제공합니다.",
      },
      {
        label: "STAGE 2 · AGGREGATOR",
        title: "Metrics Server",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "각 노드 Kubelet(Summary API)에서 최근 15~60초 윈도우의 CPU/Memory만 긁어 인메모리에 보관하고 `metrics.k8s.io` API를 통해 제공합니다.",
        backendImpact:
          "디스크에 과거 데이터를 저장하지 않는 경량 파이프라인이므로, 시계열 그래프나 알림(Alerting)은 반드시 Prometheus를 별도로 두어야 합니다.",
      },
      {
        label: "STAGE 3 · AUTOSCALER",
        title: "HPA (Horizontal Pod Autoscaler)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "15초 주기로 Metrics Server를 조회해 `desiredReplicas = ceil[currentReplicas * (currentMetric / desiredMetric)]` 공식으로 Pod 수를 조절합니다.",
        backendImpact:
          "Scaling 결정 기준이 `limits`가 아니라 `requests` 대비 비율이므로, `requests`가 빠지거나 잘못 산정되면 HPA가 오작동합니다.",
      },
      {
        label: "DIAGNOSTICS · STREAM",
        title: "`kubectl logs` & `kubectl describe`",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "앱이 `stdout`/`stderr`로 뱉은 표준 출력 로그(`/var/log/pods`)는 `logs`로, 클러스터 스케줄링·이미지·Probe 이벤트 이력은 `describe`로 봅니다.",
        backendImpact:
          "앱 로그를 컨테이너 내부 파일(`/app/logs/app.log`)에만 쓰고 `stdout`으로 빼지 않으면 `kubectl logs`에 아무것도 안 찍히고 노드 로그 수집기도 놓칩니다.",
      },
    ],
    comparisonTable: {
      title: "Metrics Server vs Prometheus + Grafana 역할 비교",
      headers: ["비교 항목", "Metrics Server", "Prometheus + Alertmanager"],
      rows: [
        ["수집 대상", "Pod / Node의 CPU·Memory 2종만 수집", "커스텀 비즈니스 메트릭(TPS, 큐 길이, JVM GC, p99 지연 등)"],
        ["저장 방식", "인메모리 최신 스냅샷만 보관 (이력 없음)", "TSDB 디스크 저장 (수일~수개월 시계열 조회)"],
        ["주요 소비자", "`kubectl top`, HPA, VPA", "Grafana 대시보드, 장애 알림, KEDA/Prometheus Adapter HPA"],
        ["클러스터 필수 여부", "HPA 사용 시 사실상 필수 애드온", "프로덕션 관측성/온콜 운영 필수 스택"],
      ],
    },
    kernelDeepDive: {
      title: "HPA의 Flapping 방지 공식과 커스텀 메트릭(KEDA) 확장 원리",
      lead: "CPU 사용률만 보는 기본 HPA는 I/O 대기나 메시지 큐 적체에 즉각 반응하지 못하며, 잘못 튜닝하면 Pod 수가 늘었다 줄었다를 반복하는 요동(Thrashing)을 겪습니다.",
      points: [
        {
          title: "1. Tolerance(10% 불감대)와 Scale-down Stabilization Window(5분)",
          detail:
            "HPA는 계산된 비율이 `1.0 ± 0.1`(기본 `horizontal-pod-autoscaler-tolerance=0.1`) 안쪽이면 미세 변동으로 무시합니다. 또한 트래픽이 잠깐 빠졌다고 바로 Pod를 죽이면 1분 뒤 다시 트래픽이 올 때 부팅 지연을 겪으므로, 기본 300초(`stabilizationWindowSeconds`) 동안의 최댓값을 기준으로 천천히 축소합니다.",
        },
        {
          title: "2. VPA(Vertical) vs HPA(Horizontal) 충돌 주의",
          detail:
            "HPA는 Pod 개수(`replicas`)를 늘리고, VPA는 Pod 1개의 `requests/limits` 크기를 키웁니다. 같은 Pod의 CPU 지표에 HPA와 VPA를 동시에 걸면 서로 자원을 건드리며 무한 충돌하므로, 보통 VPA는 추천치 산정(`updateMode: Off`)이나 단일 배치/DB용으로만 분리 사용합니다.",
        },
        {
          title: "3. Event-driven 오토스케일링 (KEDA)",
          detail:
            "Kafka Consumer나 RabbitMQ 워커는 메시지가 10만 개 밀려도 I/O 대기 중엔 CPU가 낮아 CPU 기반 HPA가 반응하지 않습니다. 실무에서는 **KEDA**를 도입해 Kafka Consumer Lag이나 SQS 큐 깊이, HTTP RPS(`custom.metrics.k8s.io`) 기준으로 0→N 스케일링합니다.",
        },
      ],
    },
    codeExample: {
      title: "리소스 관측 명령 및 컨테이너 로그 스트리밍 진단",
      language: "bash",
      code: `# 1) 노드/파드 실시간 CPU·Memory 사용량 조회 (Metrics Server 필요)
kubectl top nodes
kubectl top pods -n prod --sort-by=memory

# 2) HPA 현재 메트릭 계산 상태 및 스케일 이벤트 추적
kubectl get hpa -n prod
kubectl describe hpa order-api-hpa -n prod

# 3) 멀티 컨테이너 파드 로그 조회 + 직전 크래시 로그 + 최근 10분 필터
kubectl logs -n prod <pod-name> -c app --since=10m -f
kubectl logs -n prod <pod-name> -c app --previous --tail=200`,
      explanation:
        "`kubectl top pods --sort-by=memory`는 메모리 누수가 의심되는 파드를 즉시 색출할 때 유용하며, `describe hpa`의 Events 섹션을 보면 왜 스케일아웃이 차단되었는지(예: `missing request for cpu` 또는 `maxReplicas` 도달) 바로 드러납니다.",
    },
    realWorldSystems: {
      title: "프로덕션 Kubernetes 관측성(Observability) 3대 축 구성",
      headers: ["영역", "표준 스택", "데이터 수집 경로"],
      rows: [
        [
          "Metrics (수치 지표)",
          "cAdvisor + kube-state-metrics + Prometheus",
          "노드/파드 자원 사용량과 K8s 오브젝트 상태(Pending/Restart 수)를 시계열 수집",
        ],
        [
          "Logs (로그 중앙화)",
          "Fluent Bit / Promtail (DaemonSet) → Loki / OpenSearch",
          "노드 `/var/log/containers/*.log`를 자동 태깅(ns, pod, container)해 중앙 수집",
        ],
        [
          "Traces (분산 추적)",
          "OpenTelemetry Collector → Tempo / Jaeger",
          "Ingress → API → DB/Kafka로 이어지는 분산 요청 구간별 병목 Span 추적",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "HPA를 적용한 Deployment에서 트래픽이 몰려 `kubectl top pods` 상 CPU가 90%를 찍었는데도, `kubectl get hpa`를 보면 `TARGETS: <unknown>/70%`라고 뜨며 스케일아웃이 전혀 되지 않습니다. 가장 먼저 확인해야 할 2가지는 무엇일까요?",
        hint: "HPA 공식의 분모(`requests.cpu`)와 메트릭 API 공급자(`Metrics Server`)를 점검해 보세요.",
        answer:
          "1) Deployment의 컨테이너 스펙에 **`resources.requests.cpu`가 빠져 있는지** 확인합니다(분모가 없으면 사용률 %를 계산 못 해 `<unknown>`이 뜹니다).\n2) 클러스터에 **Metrics Server**가 정상 동작 중인지(`kubectl get apiservices v1beta1.metrics.k8s.io` 및 `kubectl top pods` 작동 여부) 확인합니다. 또한 방금 뜬 Pod가 아직 Readiness를 통과하지 못한 초기 상태에서도 일시적으로 `<unknown>`이 뜰 수 있습니다.",
        backendTakeaway:
          "HPA 대상 Deployment에는 반드시 모든 컨테이너에 `resources.requests`를 명시해야 하며, Metrics Server 가용성이 곧 오토스케일링 가용성입니다.",
      },
      {
        question:
          "Java Spring Boot 애플리케이션을 배포한 뒤 에러 로그를 확인하려고 `kubectl logs <pod>`를 쳤는데 아무것도 나오지 않았습니다. 컨테이너 안에 들어가 보니 `/app/logs/service.log` 파일에는 로그가 수백 MB 쌓여 있었습니다. 클라우드 네이티브 아키텍처 관점에서 무엇이 잘못되었고 어떤 위험이 있을까요?",
        hint: "Kubelet의 로그 로테이션 대상과 워커 노드 디스크 풀(`DiskPressure`) 위험을 연결해 보세요.",
        answer:
          "컨테이너는 **표준 출력(`stdout`/`stderr`)**으로 로그를 내보내야 Kubelet/CRI가 이를 `/var/log/pods`에 저장하고 자동 로그 로테이션(용량 제한) 및 중앙 로그 수집기(DaemonSet) 연동을 해줍니다. 컨테이너 내부 파일 시스템(OverlayFS 쓰기 레이어)에 직접 로그를 쌓으면 `kubectl logs`로 볼 수 없을 뿐 아니라, 로테이션이 안 되어 노드 루트 디스크가 꽉 차면서 **`DiskPressure`로 노드 전체 파드가 퇴거(Evict)**당하는 장애로 번집니다.",
        backendTakeaway:
          "Twelve-Factor App 원칙대로 컨테이너 로그는 파일에 쓰지 말고 반드시 JSON 포맷의 `stdout`/`stderr`로 출력하세요.",
      },
    ],
    backToChapterId: "ch4-storage-resources-observability",
  },
  {
    slug: "slide-13-crd-helm",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 13,
    imagePath: "/images/k8s-slides/tvr-slide-13.jpg",
    title: "생태계 확장과 패키징: CRD와 Helm Chart",
    subtitle:
      "쿠버네티스가 단순 컨테이너 오케스트레이터를 넘어 클라우드 표준 제어 평면이 된 비결 — API를 무한 확장하는 CRD/Operator와 배포 복잡도를 패키징하는 Helm.",
    readingMinutes: 8,
    coreQuestion:
      "왜 Prometheus나 Kafka를 운영할 때 단순 Deployment YAML 뭉치 대신 `CRD + Operator`를 쓰고, 수십 개 YAML 파일을 관리할 때 `Helm Chart`의 템플릿·릴리즈 버전 관리가 필요할까?",
    conceptCards: [
      {
        label: "API EXTENSION · CRD",
        title: "CRD (CustomResourceDefinition)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "기본 K8s API(Pod, Service) 외에 `KafkaTopic`, `Certificate`, `Application` 같은 도메인 전용 리소스 타입과 OpenAPI 검증 스키마를 추가합니다.",
        backendImpact:
          "등록 즉시 `kubectl apply/get/describe`와 RBAC 권한 관리, Watch 스트림을 네이티브 리소스와 똑같이 사용할 수 있습니다.",
      },
      {
        label: "AUTOMATION · OPERATOR",
        title: "Operator 패턴 (CRD + Custom Controller)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "단순 스펙 저장소인 CRD를 감시하면서 실제 클러스터 작업(DB 백업, 페일오버, TLS 갱신)을 수행하는 도메인 전용 Reconcile 루프입니다.",
        backendImpact:
          "인간 운영자의 Runbook(예: Kafka 브로커 업그레이드 순서, Redis 마스터 승격)을 코드로 내재화해 무인 자동 운영을 구현합니다.",
      },
      {
        label: "PACKAGING · HELM",
        title: "Helm Chart & Release",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Deployment·Service·ConfigMap·RBAC 템플릿(`templates/`)과 환경별 변수(`values.yaml`)를 하나의 패키지로 묶어 `install/upgrade/rollback`을 제공합니다.",
        backendImpact:
          "환경마다 수십 개 YAML을 복사-붙여넣기하며 생기는 설정 드리프트를 막고, 릴리즈 리비전 단위로 원클릭 롤백이 가능합니다.",
      },
      {
        label: "ALTERNATIVE · KUSTOMIZE",
        title: "Kustomize (Overlay 방식)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`kubectl apply -k`에 기본 내장되어 템플릿 문법(`{{ }}`) 없이 순수 YAML 패치(base + dev/prod overlay)로 환경을 분기합니다.",
        backendImpact:
          "외부 서드파티 솔루션 설치는 Helm Chart를 쓰고, 사내 마이크로서비스 배포는 직관적인 Kustomize나 사내 공용 Helm Chart로 나누는 경우가 많습니다.",
      },
    ],
    comparisonTable: {
      title: "사내 배포 패키징 도구 비교: Helm vs Kustomize vs Operator",
      headers: ["도구 / 패턴", "핵심 메커니즘", "강점", "주의할 점"],
      rows: [
        [
          "Helm",
          "Go 템플릿 렌더링 + 클러스터 내 Release Secret 이력 저장",
          "방대한 오픈소스 차트 생태계, `helm rollback` 지원",
          "템플릿이 복잡해지면 가독성 저하 (`helm template` 사전 렌더링 필수)",
        ],
        [
          "Kustomize",
          "원본 YAML(base) 위에 전략적 병합/JSON 패치 덧씌우기",
          "템플릿 문법 없음, `kubectl` 기본 내장, Git diff 가독성 우수",
          "조건문/반복문 로직이나 패키지 단위 릴리즈 롤백 기능 부재",
        ],
        [
          "Operator (CRD)",
          "API 확장 + 상태 수렴 제어 루프(Go/Kubebuilder)",
          "복잡한 Stateful 생명주기(백업·리밸런싱·업그레이드) 자동화",
          "CRD 버전 업그레이드 및 Operator 자체 장애 영향도 관리 필요",
        ],
      ],
    },
    kernelDeepDive: {
      title: "CRD와 Helm이 클러스터 내부에서 실제로 동작하는 방식",
      lead: "Helm은 클러스터 위에서 도는 데몬이 아니라 클라이언트 CLI(또는 ArgoCD 내부 엔진)이고, CRD는 API Server의 동적 라우팅 테이블에 새 경로를 뚫는 작업입니다.",
      points: [
        {
          title: "1. CRD 등록 시 API Server의 동적 OpenAPI & etcd 저장",
          detail:
            "CRD를 생성하면 `kube-apiserver`는 즉시 `/apis/<group>/<version>/<plural>` REST 엔드포인트를 동적으로 열고 OpenAPI v3 스키마 유효성 검사를 활성화합니다. Custom Resource 인스턴스 또한 일반 Pod와 동일하게 etcd에 JSON/Protobuf로 저장되지만, **Controller가 없으면 etcd에 글자만 저장될 뿐 아무 일도 일어나지 않습니다.**",
        },
        {
          title: "2. Helm v3의 릴리즈 저장소와 3-Way Strategic Merge Patch",
          detail:
            "과거 Helm v2는 클러스터 안에 `Tiller`라는 강력한 권한의 서버 컴포넌트를 두어 보안 취약점이 많았지만, Helm v3에서는 Tiller가 완전히 사라지고 릴리즈 히스토리를 해당 네임스페이스의 `Secret`(`sh.helm.release.v1.<name>.v<rev>`)에 압축 보관합니다.",
        },
        {
          title: "3. GitOps(ArgoCD) + Helm 렌더링 조합",
          detail:
            "실무에서는 로컬 PC에서 직접 `helm upgrade`를 치지 않고, ArgoCD가 Git에 있는 Helm Chart와 `values-prod.yaml`을 렌더링해 클러스터 실제 상태와 비교(Diff)하고 자동 동기화(Sync)합니다.",
        },
      ],
    },
    codeExample: {
      title: "Helm 렌더링 사전 검증 · Diff 확인 · CRD 리소스 조회",
      language: "bash",
      code: `# 1) 운영 반영 전 실제 생성될 YAML 결과와 문법 검증(Dry-run)
helm template order-api ./charts/app -f values-prod.yaml | kubectl apply --dry-run=server -f -

# 2) 업그레이드 및 실패 시 이전 릴리즈로 원자적 롤백
helm upgrade --install order-api ./charts/app -n prod -f values-prod.yaml --atomic --timeout 3m
helm history order-api -n prod
helm rollback order-api 4 -n prod

# 3) 클러스터에 설치된 CRD 목록 및 커스텀 리소스 조회
kubectl get crds | grep -E 'cert-manager|argoproj|monitoring'
kubectl get certificates,applications -A`,
      explanation:
        "`helm upgrade --atomic`을 쓰면 업그레이드 도중 새 Pod가 `timeout` 내에 `Ready`가 되지 못할 때 Helm이 자동으로 직전 릴리즈로 롤백해 반쪽짜리 배포 상태가 남는 것을 막아줍니다.",
    },
    realWorldSystems: {
      title: "생태계를 대표하는 CRD + Operator 실무 사례",
      headers: ["프로젝트", "핵심 CRD", "자동화해 주는 운영 작업"],
      rows: [
        [
          "cert-manager",
          "`Certificate`, `ClusterIssuer`",
          "Let's Encrypt TLS 인증서 자동 발급, 만료 30일 전 자동 갱신 및 Secret 교체",
        ],
        [
          "ArgoCD",
          "`Application`, `ApplicationSet`",
          "Git 저장소 변경 감지 및 클러스터 리소스 선언적 Sync/Self-Heal",
        ],
        [
          "Prometheus Operator",
          "`ServiceMonitor`, `PrometheusRule`",
          "새 서비스 라벨만 붙이면 Prometheus scrape 설정을 수동 편집 없이 자동 반영",
        ],
        [
          "Strimzi / CloudNativePG",
          "`Kafka`, `Cluster` (Postgres)",
          "브로커/DB 패치, 볼륨 확장, 자동 페일오버, S3 WAL 아카이빙 자동화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "어떤 개발자가 `Certificate` CRD YAML만 클러스터에 `kubectl apply`하고 '이제 인증서가 자동으로 발급되겠지'라며 기다렸지만 아무 일도 일어나지 않았습니다. API Server는 에러 없이 `created`를 반환했는데 왜 인증서가 안 생겼을까요?",
        hint: "CRD(명세/API 스키마)와 Custom Controller/Operator(실행 엔진)의 역할을 분리해서 답해 보세요.",
        answer:
          "**CRD는 API Server에 새로운 리소스 타입과 스키마만 등록할 뿐**이며, 실제 그 명세를 읽어 동작을 수행하려면 **Controller(Operator) 파드**가 떠서 해당 CRD를 Watch하고 있어야 합니다. `cert-manager` 컨트롤러 파드가 설치되어 있지 않거나 죽어 있다면 etcd에 데이터만 저장된 채 아무 작업도 진행되지 않습니다.",
        backendTakeaway:
          "CRD 기반 도구가 작동하지 않을 때는 리소스 자체(`kubectl get <crd>`)보다 그 CRD를 감시하는 **Operator/Controller 파드의 로그**를 먼저 봐야 합니다.",
      },
      {
        question:
          "Helm으로 배포된 서비스의 설정만 바꾸기 위해 급한 마음에 `kubectl edit deployment`로 값을 직접 수정했습니다. 며칠 뒤 동료가 `helm upgrade`를 실행하자 방금 수정했던 내용이 흔적도 없이 덮어씌워지거나 3-way merge 충돌이 났습니다. 왜일까요?",
        hint: "Helm v3가 릴리즈 비교 시 기준(Base)으로 삼는 스냅샷이 어디에 저장되어 있는지 생각해 보세요.",
        answer:
          "Helm은 클러스터의 마지막 배포 상태를 `sh.helm.release.v1.*` Secret에 저장해 두고, 다음 `helm upgrade` 시 이전 릴리즈 스냅샷과 새 차트 렌더링 결과를 대조해 패치를 만듭니다. 차트(`values.yaml`) 밖에서 `kubectl edit`로 몰래 고친 변경분은 Helm 릴리즈 상태나 Git과 괴리(Drift)를 만들어 다음 배포 때 덮어씌워집니다.",
        backendTakeaway:
          "Helm이나 GitOps(ArgoCD)로 관리되는 리소스는 절대 `kubectl edit`로 수동 수정하지 말고 항상 `values.yaml`/Git을 통해 변경해야 합니다.",
      },
    ],
    backToChapterId: "ch5-ecosystem-troubleshooting",
  },
  {
    slug: "slide-14-troubleshooting-flowchart",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 14,
    imagePath: "/images/k8s-slides/tvr-slide-14.jpg",
    title: "실전 트러블슈팅 알고리즘 (CKAD 필수 진단 흐름도)",
    subtitle:
      "장애의 절반은 첫 명령을 잘못 쳐서 시간을 낭비한다. `Pod가 Running 상태인가?` 단 하나의 분기에서 시작해 Pending · ImagePullBackOff · CrashLoopBackOff · 네트워크 단절을 1분 안에 판별하는 표준 알고리즘.",
    readingMinutes: 10,
    coreQuestion:
      "왜 `CrashLoopBackOff`에서는 `describe`보다 `logs --previous`가 먼저이고, `Pending`에서는 `logs`를 아무리 쳐도 빈 화면만 나오며, `Running`인데 접속이 안 될 때는 `EndpointSlices`부터 봐야 할까?",
    conceptCards: [
      {
        label: "BRANCH NO · SCHEDULER",
        title: "Pending (`describe pod`)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "Pod가 아예 어떤 워커 노드에도 배정되지 못한 상태이므로 컨테이너 프로세스 자체가 존재하지 않아 `kubectl logs`는 무조건 비어 있습니다.",
        backendImpact:
          "`kubectl describe pod` 하단 `Events`에서 `Insufficient cpu/memory`, `node(s) had untolerated taint`, `unbound immediate PersistentVolumeClaims`를 즉시 확인합니다.",
      },
      {
        label: "BRANCH NO · REGISTRY",
        title: "ImagePullBackOff / ErrImagePull",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "노드 배정은 끝났으나 containerd가 레지스트리에서 이미지를 내려받지 못해 컨테이너 시작 전에 막힌 상태입니다.",
        backendImpact:
          "이미지 이름/태그 오타, 사설 레지스트리 `imagePullSecrets` 누락·만료, 또는 워커 노드 아웃바운드 네트워크/방화벽 차단을 `describe pod`로 판별합니다.",
      },
      {
        label: "BRANCH NO · RUNTIME",
        title: "CrashLoopBackOff (`logs --previous`)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "컨테이너가 시작은 했으나 애플리케이션 오류, 필수 환경 변수/ConfigMap 누락, OOMKilled(`137`), Liveness 실패 등으로 죽고 지수 백오프(10s→20s→40s... 최대 5분) 재시작 중입니다.",
        backendImpact:
          "방금 죽은 직전 인스턴스의 로그(`--previous`)와 `lastState.terminated.reason` / `exitCode` 확인이 핵심입니다.",
      },
      {
        label: "BRANCH YES · NETWORK",
        title: "Running이나 서비스 접속 불가",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "컨테이너는 살아 있으나 트래픽 경로(Ingress → Service → EndpointSlices → Port → NetworkPolicy → DNS) 중 한 군데가 끊어진 상태입니다.",
        backendImpact:
          "`get endpointslices`로 Service Selector와 Pod Label 일치 여부를 먼저 대조하고, 임시 파드에서 `kubectl exec` / `curl` / `nslookup`으로 경계를 좁힙니다.",
      },
    ],
    comparisonTable: {
      title: "주요 Exit Code 및 컨테이너 종료 Reason 즉각 해독표",
      headers: ["Exit Code / Reason", "커널 / 런타임 의미", "가장 흔한 실제 원인", "즉시 조치"],
      rows: [
        [
          "Exit 0 (`Completed`)",
          "프로세스 정상 종료",
          "Deployment에 배치 스크립트를 넣었거나 `CMD/args`가 즉시 끝나버림",
          "배치는 Job 전환, 데몬은 foreground 유지",
        ],
        [
          "Exit 1 (`Error`)",
          "애플리케이션 예외/실패 종료",
          "DB 연결 실패, 설정 파일 파싱 에러, 필수 Env 누락",
          "`kubectl logs --previous`로 스택 트레이스 확인",
        ],
        [
          "Exit 137 (`OOMKilled`)",
          "`SIGKILL` (128 + 9) 강제 사살",
          "컨테이너 메모리 Limit 초과 또는 LivenessProbe 타임아웃 후 강제 kill",
          "`describe pod` Reason 확인 후 Limits/Heap 조정",
        ],
        [
          "Exit 143 (`SIGTERM`)",
          "정상 종료 시그널 (128 + 15) 수신 후 종료",
          "롤링 업데이트·Eviction·PreStop 후 종료 과정",
          "배포 외 시점이라면 노드 Eviction 이벤트 확인",
        ],
        [
          "CreateContainerConfigError",
          "컨테이너 생성 직전 스펙 조립 실패",
          "참조한 `ConfigMap`이나 `Secret` 키 이름이 실제로 존재하지 않음",
          "`describe pod`로 누락된 ConfigMap/Secret 확인",
        ],
      ],
    },
    kernelDeepDive: {
      title: "CKAD & 온콜 현장: 1분 안에 원인을 격리하는 이분 탐색(Binary Search) 진단법",
      lead: "고수와 초보의 차이는 `kubectl` 명령어 암기량이 아니라 '어느 계층까지는 확실히 정상인지'를 빠르게 소거해 나가는 순서에 있습니다.",
      points: [
        {
          title: "1. `kubectl get pod -o wide`와 `describe`의 역할 분리",
          detail:
            "`NODE` 컬럼이 `<none>`이면 스케줄러 문제(Pending), 노드가 적혀 있는데 `STATUS`가 `ContainerCreating`/`ImagePullBackOff`면 Kubelet/CRI/볼륨/레지스트리 문제, `RESTARTS`가 늘어나고 있으면 컨테이너 내부 앱/Probe 문제입니다. 단 한 줄 출력만으로도 범인이 Control Plane인지, Kubelet인지, App인지 갈립니다.",
        },
        {
          title: "2. 네트워크 단절 시 `Pod IP 직접 curl` → `ClusterIP curl` → `Service DNS curl` 순차 격리",
          detail:
            "임시 디버그 파드(`netshoot`) 안에서 ① `curl <Pod-IP>:<containerPort>`가 실패하면 앱 자체 바인딩(`127.0.0.1` vs `0.0.0.0`) 또는 NetworkPolicy 문제이고, ② Pod IP는 되는데 `curl <ClusterIP>:<port>`가 실패하면 `EndpointSlices` / `targetPort` / `kube-proxy` 문제이며, ③ ClusterIP는 되는데 `curl http://<svc-name>`이 실패하면 **CoreDNS** 문제입니다.",
        },
        {
          title: "3. `CrashLoopBackOff`에서 앱이 0.5초 만에 죽어 `kubectl exec`를 못 치는 경우",
          detail:
            "컨테이너가 계속 죽어 안에 들어가 볼 수 없을 때는 Deployment의 `command: [\"sleep\", \"3600\"]`으로 임시 덮어쓰거나 `kubectl debug <pod> --copy-to=debug-pod --container=app -- sh`로 복사본을 띄워 파일시스템·환경 변수·마운트 경로를 정밀 검사합니다.",
        },
      ],
    },
    codeExample: {
      title: "4대 장애 유형별 원샷 진단 스크립트",
      language: "bash",
      code: `# [Case A] Pending / ImagePullBackOff / CreateContainerConfigError
kubectl describe pod <pod> -n <ns> | sed -n '/Events:/,$p'

# [Case B] CrashLoopBackOff (직전 사망 로그 + ExitCode 추출)
kubectl get pod <pod> -n <ns> -o jsonpath='{range .status.containerStatuses[*]}{.name}{" -> "}{.lastState.terminated.reason}{" (exit="}{.lastState.terminated.exitCode}{")\n"}{end}'
kubectl logs <pod> -n <ns> --previous --tail=80

# [Case C] Running(1/1)인데 접속 불가 (3단계 이분 탐색)
kubectl get endpointslices -l kubernetes.io/service-name=<svc> -n <ns>
kubectl run tmp-diag --rm -it --restart=Never --image=curlimages/curl -- \\
  sh -c "nslookup <svc>.<ns>.svc.cluster.local && curl -v --max-time 3 http://<svc>.<ns>:<port>/health"`,
      explanation:
        "네트워크 점검 시 `--restart=Never --rm -it`로 일회성 진단 파드를 띄우면 확인 직후 깔끔하게 자동 삭제되어 클러스터에 쓰레기 파드가 남지 않습니다.",
    },
    realWorldSystems: {
      title: "실제 프로덕션 장애 시 가장 빈번한 Top 4 원인 통계",
      headers: ["증상", "1순위 실제 원인", "재발 방지 자동화 수단"],
      rows: [
        [
          "CrashLoopBackOff (Exit 137)",
          "JVM/Python 메모리 피크 대비 너무 타이트한 `limits.memory`",
          "Prometheus 메모리 워킹셋 p99 기반 VPA 추천 및 `-XX:MaxRAMPercentage=75.0`",
        ],
        [
          "Running인데 503 Service Unavailable",
          "Service `selector` / `targetPort` 오타 또는 `readinessProbe` 경로 오류",
          "CI 단계 `kubeconform` + Helm 테스트 훅 + 배포 게이트 검증",
        ],
        [
          "ImagePullBackOff",
          "사설 레지스트리 토큰 만료 또는 새 네임스페이스 `imagePullSecrets` 누락",
          "클러스터 노드 IAM Role(ECR/GAR) 통합 또는 네임스페이스 자동 복사 컨트롤러",
        ],
        [
          "Pending 장기화",
          "노드 그룹 최대치 도달 또는 `PodAntiAffinity` + PVC AZ 불일치",
          "Karpenter 오토스케일러 + `WaitForFirstConsumer` StorageClass 표준화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "파드 상태가 `CrashLoopBackOff`인 것을 보고 `kubectl logs my-pod`를 실행했는데, 로그가 아예 안 뜨거나 부팅 배너 두 줄만 찍히고 끝났습니다. 실제 에러 스택 트레이스를 보려면 옵션을 어떻게 바꿔야 하며, 컨테이너가 죽은 커널 사유(OOM인지 앱 에러인지)는 어디서 확인하나요?",
        hint: "현재 재시작 대기 중인 빈 컨테이너가 아니라 '직전 실행'을 가리키는 플래그와 `describe`의 Last State를 떠올려 보세요.",
        answer:
          "`kubectl logs my-pod --previous` (`-p`)를 붙여야 방금 크래시로 종료된 직전 컨테이너의 로그를 조회할 수 있습니다. 또한 커널이 죽인 것(OOMKilled Exit 137)인지 앱이 스스로 에러로 죽은 것(Error Exit 1)인지는 `kubectl describe pod my-pod`의 `Last State: Terminated / Reason / Exit Code` 항목에서 확인합니다.",
        backendTakeaway:
          "CrashLoopBackOff 대응은 항상 **1) `describe pod`로 Last State/ExitCode 확인 → 2) `logs --previous`로 앱 로그 확인** 두 단계가 짝입니다.",
      },
      {
        question:
          "애플리케이션 파드가 `Running (1/1 Ready)` 상태인데, 다른 파드에서 `curl http://order-svc:8080`을 치면 즉시 `Connection refused`가 떨어집니다. 진단 파드에서 `curl http://<Pod-IP>:8080`으로 직접 찔렀을 때는 정상 응답(200 OK)이 나왔습니다. 어디가 잘못되었을까요?",
        hint: "Pod 자체(8080)는 잘 듣고 있는데 Service 이름(`order-svc`)을 거쳤을 때만 실패하는 이유를 Service 매니페스트 필드에서 찾아보세요.",
        answer:
          "Pod IP 직접 호출은 성공했으므로 앱과 NetworkPolicy는 정상입니다. 문제는 **Service 정의**에 있습니다. ① Service의 `spec.selector`와 Pod 라벨이 어긋났거나(이 경우 EndpointSlices가 비어 있음), ② Service의 `port: 8080`에 매핑된 **`targetPort`가 Pod의 실제 리스닝 포트(`8080`)가 아닌 다른 번호**(예: `80` 또는 잘못된 포트 이름)를 가리키고 있는 경우입니다.",
        backendTakeaway:
          "`Pod IP 직접 호출 성공 + Service 호출 실패`는 100% **Service Selector · EndpointSlices · targetPort** 세 곳 중 하나의 불일치입니다.",
      },
    ],
    backToChapterId: "ch5-ecosystem-troubleshooting",
  },
  {
    slug: "slide-15-unified-architecture",
    stageSlug: "kubernetes",
    stageTitle: "Kubernetes · Core Architecture & Troubleshooting",
    slideNumber: 15,
    imagePath: "/images/k8s-slides/tvr-slide-15.jpg",
    title: "Synthesis: 유기적으로 결합된 쿠버네티스 랜드스케이프",
    subtitle:
      "개별 리소스를 넘어 Ingress → Service → Deployment → Pod(ConfigMap/Secret · PV/PVC)와 RBAC · NetworkPolicy가 하나의 선언적 자가 치유(Self-Healing) 시스템으로 맞물리는 전체 지도.",
    readingMinutes: 9,
    coreQuestion:
      "사용자가 브라우저에서 `https://api.example.com/orders`를 호출해 주문 데이터를 DB(StatefulSet/PVC)에 저장하고 응답을 받기까지, 지금까지 배운 14장의 개념은 정확히 어떤 순서와 경계로 협업할까?",
    conceptCards: [
      {
        label: "PATH · TRAFFIC",
        title: "Ingress → Service → EndpointSlices → Pod",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "외부 HTTPS 요청이 Ingress(TLS 종료·L7 라우팅)와 Service(가상 VIP·EndpointSlices)를 거쳐 Readiness를 통과한 Pod로 흘러갑니다.",
        backendImpact:
          "어느 한 파드가 죽거나 롤링 업데이트로 교체되어도 EndpointSlices와 L7 프록시가 즉시 우회해 사용자는 장애를 체감하지 않습니다.",
      },
      {
        label: "PATH · WORKLOAD",
        title: "Deployment · HPA · Probes · Config/Secret",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Deployment가 Pod 복제본을 유지하고, cAdvisor→Metrics Server→HPA가 부하에 맞춰 수를 늘리며, ConfigMap/Secret이 설정을 주입합니다.",
        backendImpact:
          "코드 변경(이미지), 설정 변경(ConfigMap), 용량 확장(HPA)이 각자 독립적으로 선언되고 무중단 수렴합니다.",
      },
      {
        label: "PATH · STATE",
        title: "StatefulSet · PVC · StorageClass · PV",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "상태가 필요한 데이터베이스와 브로커는 StatefulSet의 고정 DNS와 StorageClass가 동적 생성한 개별 PV를 통해 영속성을 보장합니다.",
        backendImpact:
          "Stateless 계층과 Stateful 계층의 수명 주기 및 백업/스케일 전략을 명확히 분리해 데이터 손실 없는 탄력적 아키텍처를 완성합니다.",
      },
      {
        label: "PATH · GUARDRAIL",
        title: "RBAC · NetworkPolicy · Resources(cgroups)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "RBAC이 API 접근을, NetworkPolicy가 Pod 간 패킷을, Requests/Limits가 노드 CPU·메모리 자원을 삼중으로 격리해 제로 트러스트를 완성합니다.",
        backendImpact:
          "단일 파드 해킹이나 메모리 폭주(OOM)가 클러스터 전체 붕괴로 번지는 Blast Radius를 최소화합니다.",
      },
    ],
    comparisonTable: {
      title: "Kubernetes 전체 계층 End-to-End 설계 체크리스트",
      headers: ["아키텍처 계층", "핵심 리소스 조합", "프로덕션 필수 점검 항목"],
      rows: [
        [
          "1. 인입 및 라우팅",
          "LoadBalancer + Ingress + Service",
          "TLS 자동 갱신, `preStop` + Graceful Shutdown, `externalTrafficPolicy` 검토",
        ],
        [
          "2. 컴퓨트 및 배포",
          "Deployment + Probes + HPA + PDB",
          "`PodDisruptionBudget(PDB)` 설정으로 노드 유지보수 시 동시 다운 방지",
        ],
        [
          "3. 설정 및 상태",
          "ConfigMap/Secret + PVC/StorageClass",
          "etcd 암호화/ESO 연동, StorageClass `WaitForFirstConsumer` & `Retain`",
        ],
        [
          "4. 보안 및 격리",
          "RBAC + NetworkPolicy + Resources",
          "SA 토큰 마운트 비활성화, Default-Deny(+DNS 예외), Memory `requests==limits`",
        ],
        [
          "5. 관측 및 복구",
          "Metrics Server + Prometheus + Logs",
          "`stdout` JSON 로깅, 대시보드·알림 구축, CKAD 1분 진단 런북 숙지",
        ],
      ],
    },
    kernelDeepDive: {
      title: "프로덕션 마지막 퍼즐: `PodDisruptionBudget(PDB)`과 자발적 중단 방어",
      lead: "클러스터 업그레이드나 스팟 인스턴스 회수처럼 '예고된 노드 비우기(`kubectl drain`)'가 일어날 때 서비스 전체가 한꺼번에 내려가지 않게 막는 마지막 안전장치가 PDB입니다.",
      points: [
        {
          title: "1. 비자발적 장애(Node Crash) vs 자발적 중단(Drain/Upgrade)",
          detail:
            "하드웨어 고장은 막을 수 없지만, EKS 노드 그룹 업그레이드나 Cluster Autoscaler 축소 같은 **자발적 퇴거(Voluntary Eviction)**는 제어할 수 있습니다. `PodDisruptionBudget`에 `minAvailable: 2` 또는 `maxUnavailable: 1`을 걸어두면, kube-controller/eviction API가 가용 Pod 수가 그 아래로 떨어지는 Drain 요청을 거부하고 다른 노드에서 새 Pod가 뜰 때까지 기다려 줍니다.",
        },
        {
          title: "2. 선언적 상태 수렴(Control Loop)의 총합",
          detail:
            "단일 장애가 발생해도 ① Kubelet이 컨테이너를 살리고, ② EndpointSlices가 죽은 파드를 빼고, ③ ReplicaSet이 다른 노드에 새 파드를 요청하고, ④ Scheduler가 Anti-Affinity를 피해 노드를 고르고, ⑤ CNI가 네트워크를 붙입니다. 이 5개 루프가 서로를 알지 못한 채 각자의 규칙만 지켜 전체 시스템을 복구하는 것이 쿠버네티스입니다.",
        },
        {
          title: "3. 과유불급 경고: K8s는 공짜가 아니다",
          detail:
            "Control Plane 운영, CNI 네트워크 오버헤드, 멀티 레이어 YAML 복잡도는 작은 팀에게 큰 인지 부하가 됩니다. 트래픽 규모와 팀 역량에 맞춰 관리형 제어 평면(EKS/GKE)과 표준 Helm/GitOps 템플릿 위에 핵심 애플리케이션만 정교하게 올리는 균형이 중요합니다.",
        },
      ],
    },
    codeExample: {
      title: "프로덕션 무중단 노드 업그레이드를 지키는 PodDisruptionBudget (PDB)",
      language: "yaml",
      code: `apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: order-api-pdb
  namespace: prod
spec:
  minAvailable: 2 # 노드 Drain/업그레이드 중에도 최소 2개 Ready Pod 보장 (또는 maxUnavailable: 1)
  selector:
    matchLabels:
      app: order-api
# 주의: replicas=1인데 minAvailable: 1로 걸면 노드 Drain이 영원히 막히므로
# 핵심 서비스는 최소 replicas >= 2 이상과 PDB를 함께 조합해야 합니다.`,
      explanation:
        "PDB와 `podAntiAffinity`가 함께 걸려 있어야 클러스터 노드 업그레이드 도중에도 서비스 중단 없이 순차적으로 파드가 다른 노드로 이사(Evict & Reschedule)갈 수 있습니다.",
    },
    realWorldSystems: {
      title: "규모별 프로덕션 Kubernetes 성숙도 모델",
      headers: ["단계", "주요 구성 요소", "초점"],
      rows: [
        [
          "Level 1 · Foundation",
          "Deployment + Service + Ingress + Readiness/Liveness + Requests/Limits",
          "무중단 배포와 기본 가용성 확보",
        ],
        [
          "Level 2 · Production Ready",
          "HPA + PDB + Anti-Affinity + Prom/Loki 관측성 + Helm/ArgoCD GitOps",
          "트래픽 스파이크 탄력 대응과 선언적 배포 재현성",
        ],
        [
          "Level 3 · Zero Trust & Scale",
          "RBAC 최소 권한 + NetworkPolicy + ESO 시크릿 + Cilium eBPF + KEDA + Karpenter",
          "보안 격리, 수천 Pod 규모 저지연 네트워킹 및 비용 최적화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "클러스터 노드 OS 보안 패치를 위해 `kubectl drain node-1`을 실행했는데, `order-api`는 3중화(`replicas: 3`) 되어 있어 정상적으로 비워졌지만, `replicas: 1`에 `minAvailable: 1` PDB가 걸린 레거시 파드 때문에 Drain이 몇 시간째 멈춰 있습니다. 왜 멈췄으며 어떻게 설계해야 이런 교착을 막을 수 있을까요?",
        hint: "Eviction API가 `minAvailable: 1`인 파드를 퇴거시킬 때 남은 가용 파드 수가 몇 개가 되는지 계산해 보세요.",
        answer:
          "`replicas: 1`인데 `minAvailable: 1`을 걸면, 파드를 내리는 순간 가용 파드가 0개가 되어 PDB 조건(`>= 1`)을 위반하므로 Kubernetes가 자발적 퇴거(Eviction) 자체를 영구 거부합니다. 무중단 노드 교체가 필요한 서비스는 최소 **`replicas >= 2`**로 띄우고 `minAvailable: 1`(또는 `maxUnavailable: 1`)을 걸어야 1대를 먼저 다른 노드에 띄운 뒤 기존 노드를 비울 수 있습니다.",
        backendTakeaway:
          "PDB는 반드시 `replicas > minAvailable` 조건을 만족하도록 CI 린트 단계에서 검증해야 클러스터 업그레이드 마비를 막습니다.",
      },
      {
        question:
          "신규 결제 마이크로서비스를 프로덕션 Kubernetes에 올릴 때, 트래픽 진입부터 보안·관측·장애 복구까지 최소한으로 반드시 들어가야 할 리소스 6가지를 한 흐름으로 엮어 설명해 보세요.",
        hint: "외부 요청 → L4 라우팅 → 워크로드/스케일 → 설정/보안 → 가용성 순서로 떠올려 보세요.",
        answer:
          "1) **Ingress**로 도메인·TLS L7 라우팅을 받고, 2) **Service(ClusterIP)**가 EndpointSlices를 통해 3) **Deployment(Readiness/Liveness/PreStop + Requests/Limits + PodAntiAffinity)**의 건강한 Pod들로 트래픽을 넘깁니다. 이때 4) **ConfigMap/Secret(ESO)**으로 설정을 분리하고, 5) **RBAC(`automountServiceAccountToken: false`) + NetworkPolicy**로 침해 확산을 막으며, 6) **HPA + PDB**로 트래픽 급증과 노드 유지보수에도 무중단을 유지합니다.",
        backendTakeaway:
          "쿠버네티스 숙달이란 각 리소스 YAML 문법을 외우는 것이 아니라, 트래픽·상태·보안·탄력성 4개의 축이 서로 빈틈없이 맞물리도록 조합하는 능력입니다.",
      },
    ],
    backToChapterId: "ch5-ecosystem-troubleshooting",
  },
];
