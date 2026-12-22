import type { K8sTopicDetail } from "../types";

export const CORE_CONCEPTS_CLUSTER_AND_PODS: K8sTopicDetail = {
  slug: "core-concepts-cluster-and-pods",
  sectionId: "core-concepts",
  title: "클러스터 아키텍처와 Pod 핵심 원리",
  subtitle:
    "Control Plane과 Worker Node 사이에서 하나의 Pod가 생성·스케줄링·실행되기까지의 요청 흐름과 장애 즉시 진단법",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "강의를 보기 전에 단 한 가지만 먼저 고정하면 전체 구조가 선명해집니다. Kubernetes의 모든 컴포넌트는 서로 직접 대화하지 않고 오직 `kube-apiserver`라는 단일 창구를 통해서만 상태(`etcd`)를 읽고 갱신합니다. 사용자가 `kubectl run`으로 Pod 생성을 요청하면 `kube-apiserver`가 인증·인가·유효성 검사를 거쳐 `etcd`에 원하는 상태(Desired State)를 기록하고, `kube-scheduler`가 빈 노드를 배정한 뒤 해당 Worker Node의 `kubelet`이 컨테이너 런타임(containerd 등)을 호출해 Pod를 띄웁니다. Pod는 컨테이너 하나가 아니라 네트워크 IP와 볼륨을 공유하는 '최소 논리 호스트'이자 언제든 교체되는 일회성(ephemeral) 단위라는 점을 기억하고 시청하세요.",
  deepDiveConcepts: [
    {
      id: "control-plane-list-watch",
      term: "Control Plane 4대 컴포넌트와 Declarative Control Loop / List-Watch",
      englishTerm: "Control Plane · Reconciliation Loop & List-Watch",
      oneLineDef:
        "Control Plane의 모든 컴포넌트는 서로 직접 호출하지 않고, 오직 `kube-apiserver`의 HTTP List-Watch 스트림과 `etcd`를 매개로 실제 상태(Actual)를 원하는 상태(Desired)에 비동기 수렴시킵니다.",
      whyItExists:
        "분산 환경에서 스케줄러·컨트롤러·노드 에이전트가 서로 직접 RPC를 주고받으면 장애 전파와 상태 불일치가 걷잡을 수 없이 커집니다. 단일 API 창구(`kube-apiserver`)와 버전 기반 `List-Watch`를 두면 주기적 폴링 부하를 없애면서도 어떤 컴포넌트가 재시작해도 `etcd`의 진실 공급원(Single Source of Truth)을 기준으로 안전하게 이어서 수렴할 수 있습니다.",
      howItWorks: [
        "요청 접수 및 영속화 (`kube-apiserver` → `etcd`): 클라이언트가 YAML/요청을 보내면 `kube-apiserver`가 Authentication(인증) → Authorization(RBAC 인가) → Admission Control(Mutating/Validating)을 순서대로 통과시킨 뒤 `metadata.resourceVersion`을 부여해 `etcd`에 Raft 합의 기반으로 저장합니다.",
        "초기 스냅샷 동기화 (`LIST`): `kube-scheduler`, `kube-controller-manager`, `kubelet`은 기동 시 필요한 리소스 목록을 한 번 `LIST`하여 로컬 인메모리 캐시(Informer)에 적재하고 마지막 `resourceVersion`을 기록합니다.",
        "변경분 실시간 구독 (`WATCH`): 이후 각 컴포넌트는 기억한 `resourceVersion`을 기준으로 장연결 HTTP `WATCH` 스트림을 열어 `ADDED`·`MODIFIED`·`DELETED` 이벤트만 수 밀리초 단위로 수신합니다.",
        "비동기 조정 루프 (Reconcile Loop): `kube-controller-manager`는 레벨 트리거(Level-triggered) 방식으로 현재 상태와 목표 상태의 차이를 계산해 API 서버에 보정 요청을 보냅니다. 일시적 네트워크 오류가 발생해도 다음 루프에서 동일한 목표 상태로 재수렴합니다.",
        "노드 배정 기록 (`kube-scheduler`): `spec.nodeName`이 비어 있는 새 Pod를 Watch로 감지한 뒤 Filtering(조건 미달 노드 제외) → Scoring(적합도 점수화)을 수행하고, Binding API로 `kube-apiserver`를 통해 `spec.nodeName`을 기록합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kube-apiserver",
          role: "클러스터 내 모든 REST 요청·Watch 스트림의 유일한 진입점 (수평 확장 가능한 Stateless 프로세스)",
          example: "--etcd-servers=https://127.0.0.1:2379",
        },
        {
          name: "metadata.resourceVersion",
          role: "객체 변경 시 증가하는 낙관적 동시성 제어 버전이자 Watch 재개 기준점",
          example: "resourceVersion: \"14829\"",
        },
        {
          name: "spec.nodeName",
          role: "비어 있으면 `kube-scheduler`가 감시·배정하며, 기록 즉시 해당 노드 `kubelet`이 기동을 시작",
          example: "nodeName: worker-01",
        },
        {
          name: "etcd",
          role: "클러스터 전체 스펙·상태를 보관하는 분산 KV 저장소 (Raft 합의, 정기 백업 대상)",
          example: "ETCDCTL_API=3 etcdctl snapshot save",
        },
        {
          name: "cloud-controller-manager",
          role: "온프레미스 외 클라우드 환경에서 LoadBalancer·Route·Node 수명주기를 클라우드 API와 연결",
          example: "AWS / GCP / Azure 연동 시 별도 실행",
        },
      ],
      comparison: {
        title: "Control Plane 4대 컴포넌트 책임 및 Watch 패턴 비교",
        headers: ["컴포넌트", "핵심 책임", "etcd 접근 / Watch 흐름"],
        rows: [
          [
            "`kube-apiserver`",
            "AuthN·AuthZ·Admission 검증 및 REST API 허브",
            "`etcd`에 직접 읽고 쓰는 유일한 컴포넌트",
          ],
          [
            "`etcd`",
            "Desired/Actual 상태의 고가용성 KV 영속 저장",
            "`kube-apiserver`만 클라이언트이며 다른 모듈은 접근 불가",
          ],
          [
            "`kube-scheduler`",
            "Filtering·Scoring으로 최적 Worker Node 선택",
            "`spec.nodeName`이 비어 있는 Pod를 Watch 후 Binding 기록",
          ],
          [
            "`kube-controller-manager`",
            "Node·ReplicaSet·Job·EndpointSlice 제어 루프 실행",
            "각 리소스 변경을 Watch해 상태 차이를 보정 요청",
          ],
        ],
      },
      mentalModel:
        "주방 중앙의 화이트보드(`etcd`)와 유일한 주문 창구 매니저(`kube-apiserver`)를 떠올리세요. 자리 배정 담당(`kube-scheduler`)과 요리사 팀(`kube-controller-manager`)은 서로 직접 전화하지 않고, 창구 매니저가 보내 주는 변경 알림(Watch)만 보고 자신의 할 일을 처리한 뒤 결과를 다시 창구에만 보고합니다.",
    },
    {
      id: "worker-node-execution-flow",
      term: "Worker Node 실행 흐름 (`kubelet` · CRI · `kube-proxy`)",
      englishTerm: "Data Plane Execution · Static Pod · iptables/IPVS",
      oneLineDef:
        "노드에 배정된 PodSpec을 받아 실제 컨테이너 프로세스를 띄우고 건강 상태를 보고하는 것은 `kubelet` + CRI이고, Service VIP로 들어온 패킷을 살아 있는 Pod IP로 보내는 것은 `kube-proxy`입니다.",
      whyItExists:
        "Kubernetes가 특정 컨테이너 엔진이나 중앙 L4 로드밸런서에 묶이지 않도록 실행과 네트워킹을 표준 인터페이스로 분리합니다. `kubelet`은 CRI(Container Runtime Interface)로 런타임을 교체 가능하게 만들고, 각 노드의 `kube-proxy`가 분산 패킷 전달 규칙을 유지해 단일 장애점 없이 Service 트래픽을 분산합니다.",
      howItWorks: [
        "PodSpec 수신 (`kubelet` Watch): 각 노드의 `kubelet`은 `kube-apiserver`를 Watch하면서 `spec.nodeName`이 자신의 노드 이름과 일치하는 PodSpec만 받아 처리합니다.",
        "Static Pod / Mirror Pod 처리: API 서버 없이도 지정된 로컬 디렉터리(`/etc/kubernetes/manifests/`)의 YAML을 읽어 Control Plane 컴포넌트 자체를 띄웁니다. API 서버가 응답하면 클러스터 조회용 읽기 전용 Mirror Pod 객체를 자동 등록합니다.",
        "CRI(gRPC)를 통한 컨테이너 기동: `kubelet`은 gRPC 기반 CRI(`RuntimeService`/`ImageService`)로 `containerd`나 `CRI-O`에 이미지 Pull, Pod Sandbox 생성, 컨테이너 실행을 요청합니다. 동시에 CNI 플러그인이 Pod 네트워크 인터페이스와 IP를 붙입니다.",
        "Probe 점검 및 상태 보고: `kubelet`은 Startup/Readiness/Liveness Probe와 cgroup 자원 사용량을 주기적으로 검사해 `kube-apiserver`에 보고하며, 프로세스 종료 시 `spec.restartPolicy`에 따라 재시작합니다.",
        "Service 라우팅 규칙 유지 (`kube-proxy`): `kube-proxy`는 Service와 EndpointSlice 변화를 Watch하여 노드 커널의 `iptables`(기본: 순차 체인·확률 분배) 또는 `IPVS`(해시 테이블 기반, 대규모 Service에 유리) 규칙을 갱신해 ClusterIP 패킷을 대상 Pod IP로 DNAT합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "staticPodPath",
          role: "`kubelet`이 API 서버 없이 직접 읽는 Static Pod 매니페스트 디렉터리",
          example: "/etc/kubernetes/manifests",
        },
        {
          name: "CRI (containerd / CRI-O)",
          role: "`kubelet`과 컨테이너 런타임 간 표준 gRPC 인터페이스 (`dockershim` 제거 이후 필수)",
          example: "unix:///run/containerd/containerd.sock",
        },
        {
          name: "--proxy-mode",
          role: "`kube-proxy`가 커널에 구성하는 Service 패킷 전달 백엔드 모드",
          example: "iptables (기본) | ipvs | nftables",
        },
        {
          name: "EndpointSlice",
          role: "Service selector와 매칭되어 Ready 상태인 Pod IP·포트 묶음 (`kube-proxy` 감시 대상)",
          example: "kubectl get endpointslices",
        },
        {
          name: "crictl ps / logs",
          role: "`kube-apiserver` 장애 시 Worker Node에서 컨테이너 런타임을 직접 점검하는 CLI",
          example: "crictl --runtime-endpoint=... ps",
        },
      ],
      comparison: {
        title: "Worker Node 실행 계층 3요소 비교",
        headers: ["구성요소", "주요 역할 / 프로토콜", "장애 시 나타나는 대표 증상"],
        rows: [
          [
            "`kubelet`",
            "PodSpec 실행 조율, Probe 검사, Static Pod 관리, 노드 heartbeat",
            "노드 `NotReady`, Pod 상태 갱신 중단, 새 Pod 기동 멈춤",
          ],
          [
            "Container Runtime (CRI)",
            "이미지 Pull, Linux namespace/cgroup 격리, 컨테이너 프로세스 기동",
            "`ContainerCreating` 정체, 샌드박스/이미지 풀 에러",
          ],
          [
            "`kube-proxy`",
            "Service·EndpointSlice Watch 후 `iptables`/`IPVS` DNAT 규칙 갱신",
            "Pod IP 직접 호출은 성공하지만 Service ClusterIP/DNS 접속 실패",
          ],
        ],
      },
      mentalModel:
        "`kubelet`은 층별 현장 소장(지시서에 적힌 방을 실제 시공하고 안전 점검표를 보고), `CRI(containerd)`는 실제 설비를 설치하는 시공사, `kube-proxy`는 도로 표지판 관리자(대표 번호 Service VIP로 들어온 차량을 현재 열려 있는 방 Pod IP로 분산시키는 `iptables`/`IPVS` 표지판)입니다.",
    },
    {
      id: "pod-shared-namespaces-multicontainer",
      term: "Pod 공유 네임스페이스와 Multi-Container 기초",
      englishTerm: "Pause (Sandbox) Container · Linux Namespaces & Volumes",
      oneLineDef:
        "Pod는 Linux Network·IPC·UTS 네임스페이스를 먼저 점유한 숨겨진 `pause`(Sandbox) 컨테이너에 앱 컨테이너들을 합류시켜, 단일 `localhost`·Pod IP·공유 볼륨을 함께 쓰게 만드는 최소 논리 호스트입니다.",
      whyItExists:
        "애플리케이션 이미지에 로그 전송기·설정 동기화·초기화 스크립트를 모두 합쳐 넣으면 배포 주기와 책임이 뒤엉킵니다. Multi-Container Pod로 묶으면 컨테이너 이미지는 독립적으로 관리하면서도 같은 노드에 함께 배치되어 `localhost` 초저지연 통신과 로컬 파일 공유를 그대로 누릴 수 있습니다.",
      howItWorks: [
        "`pause`(Sandbox) 컨테이너 선행 생성: 컨테이너 런타임은 앱 컨테이너보다 먼저 초경량 `pause` 컨테이너를 기동해 Network, IPC, UTS 네임스페이스를 확보합니다. 앱 컨테이너 하나가 죽어 재시작해도 Pod IP와 네임스페이스는 유지됩니다.",
        "Pod 단위 IP 할당: CNI 플러그인이 `pause` 컨테이너의 Network 네임스페이스에 가상 인터페이스(`veth`)와 단일 Pod IP를 연결하고, 이후 기동되는 모든 컨테이너가 이 네임스페이스를 공유합니다.",
        "`localhost` 통신과 포트 충돌 제약: 같은 네트워크 스택을 공유하므로 컨테이너 A는 컨테이너 B를 `localhost:<port>`로 호출합니다. 대신 두 컨테이너가 같은 포트 번호(예: 둘 다 `80`)를 동시에 바인딩하면 충돌로 기동에 실패합니다.",
        "Volume 마운트로 파일 시스템 공유: 각 컨테이너의 루트 파일 시스템은 기본적으로 격리되어 있지만, `spec.volumes`에 `emptyDir` 등을 정의하고 각 컨테이너의 `volumeMounts`에 연결하면 서로 다른 마운트 경로에서 같은 파일을 읽고 쓸 수 있습니다.",
        "Init · Sidecar 실행 순서 기초: `spec.initContainers`는 일반 `containers`보다 먼저 순차 실행되어 exit `0`으로 끝나야 하며, Kubernetes 1.29+에서 기본 활성화된 네이티브 Sidecar(`initContainers` 내 `restartPolicy: Always`)는 메인 컨테이너보다 먼저 기동해 Pod 종료 시까지 함께 실행됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.volumes / volumeMounts",
          role: "Pod 레벨 임시·영구 볼륨을 선언하고 각 컨테이너 경로에 마운트해 파일 공유",
          example: "emptyDir: {} → mountPath: /var/log",
        },
        {
          name: "spec.initContainers",
          role: "메인 컨테이너 실행 전 DB 대기·설정 다운로드 등을 순차 수행하는 초기화 컨테이너",
          example: "restartPolicy: Always 지정 시 네이티브 Sidecar",
        },
        {
          name: "spec.containers[*].ports",
          role: "동일 Pod 내 컨테이너끼리 같은 포트 번호를 중복 리슨할 수 없음 (문서화 + 충돌 주의)",
          example: "app :8080 / proxy :80",
        },
        {
          name: "spec.shareProcessNamespace",
          role: "기본 격리된 PID 네임스페이스를 Pod 내 컨테이너 간에 공유할지 여부",
          example: "shareProcessNamespace: true",
        },
      ],
      comparison: {
        title: "Pod 내부 컨테이너 간 자원 공유 vs 격리 기준",
        headers: ["Linux 네임스페이스 / 자원", "공유 여부", "실무 및 CKAD 유의점"],
        rows: [
          [
            "Network (IP · Port 공간)",
            "공유 (`pause` 소유)",
            "`localhost`로 상호 통신, 동일 포트 중복 바인딩 불가",
          ],
          [
            "IPC · UTS (hostname)",
            "공유 (`pause` 소유)",
            "모든 컨테이너가 같은 호스트명과 IPC 공간 사용",
          ],
          [
            "Mount (파일 시스템)",
            "기본 격리 (Volume 공유 가능)",
            "`emptyDir` 등 `spec.volumes` 선언 시에만 디렉터리 공유",
          ],
          [
            "PID (프로세스 목록)",
            "기본 격리 (옵션 공유)",
            "`shareProcessNamespace: true` 설정 시 서로 시그널/조회 가능",
          ],
        ],
      },
      mentalModel:
        "Pod는 '쉐어하우스 한 채', `pause` 컨테이너는 '세대 현관문과 공용 우편함(Pod IP·거실)', 각 컨테이너는 '각방에 사는 룸메이트'입니다. 룸메이트끼리는 인터폰(`localhost`)으로 바로 말하고 거실 탁자(공유 Volume)에 파일을 놓지만, 같은 방문 번호(포트)를 두 명이 동시에 점유할 수는 없습니다.",
    },
    {
      id: "pod-lifecycle-and-container-states",
      term: "Pod Lifecycle 5 Phase & Container State (`Waiting` / `Running` / `Terminated`)",
      englishTerm: "Pod Phase · Container States & Crash Triage",
      oneLineDef:
        "Pod의 큰 생애주기인 `status.phase`(5종)와 개별 컨테이너 상태(`Waiting`·`Running`·`Terminated`)는 별도 계층이며, 장애가 이미지/설정 단계인지 기동 후 크래시인지에 따라 `describe`와 `logs --previous` 분기가 결정됩니다.",
      whyItExists:
        "`kubectl get pod`의 `STATUS` 열은 단순 Phase 값이 아니라 실패 사유(Reason)를 압축해 보여줍니다. Phase와 Container State의 관계를 이해해야 아직 컨테이너가 생기지도 않은 `ImagePullBackOff`에서 `logs`만 반복 실행하는 실수를 피하고 몇 초 만에 원인을 찾아낼 수 있습니다.",
      howItWorks: [
        "`Pending` (스케줄링·준비 대기): API 서버에 객체가 생성됐지만 모든 컨테이너(Init 포함)가 아직 실행되지 않은 상태입니다. 노드 배정 대기(자원 부족, taint)와 이미지 Pull 중 모두 `Pending` Phase입니다.",
        "`Running` (최소 1개 컨테이너 실행 중): 노드에 배정되어 모든 컨테이너가 생성됐으며, 최소 1개 이상이 실행·시작·재시작 중입니다. 일부 컨테이너가 `CrashLoopBackOff`에 빠져 재시작 간격을 기다려도 Pod Phase는 `Running`일 수 있습니다.",
        "개별 Container State 3종: `Waiting`(이미지 Pull, Secret/ConfigMap 마운트 대기, 크래시 백오프), `Running`(프로세스 실행 중, `startedAt` 기록), `Terminated`(종료 완료 또는 실패, `exitCode`와 `reason` 기록 — `0` 정상, `1` 앱 오류, `127` 명령어 없음, `137` SIGKILL/OOMKilled, `143` SIGTERM).",
        "종료 Phase (`Succeeded` / `Failed` / `Unknown`): 일회성 작업에서 모든 컨테이너가 `exitCode: 0`으로 끝나면 `Succeeded`, 하나라도 0이 아닌 코드로 종료되면 `Failed`, 노드 통신 두절로 상태를 알 수 없으면 `Unknown`이 됩니다.",
        "증상별 1순위 분기 판단: 컨테이너가 한 번도 실행되지 못한 `Waiting`(`Pending`, `ImagePullBackOff`, `ErrImagePull`, `CreateContainerConfigError`)은 `kubectl describe pod`의 `Events`를 먼저 봅니다. 실행 후 비정상 종료가 반복되는 `CrashLoopBackOff`는 `kubectl logs <pod> --previous`와 `Last State: Terminated / Exit Code`를 1순위로 확인합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "status.phase",
          role: "Pod 전체 생애주기 요약 값 (5종 고정)",
          example: "Pending | Running | Succeeded | Failed | Unknown",
        },
        {
          name: "status.conditions",
          role: "Pod가 Ready에 도달하기까지 통과한 단계별 boolean 상태 목록",
          example: "PodScheduled · Initialized · ContainersReady · Ready",
        },
        {
          name: "kubectl describe pod",
          role: "스케줄링 실패, 이미지 풀 에러, ConfigMap/Secret 키 누락, Exit Code 확인",
          example: "Events 및 Last State 섹션 확인",
        },
        {
          name: "kubectl logs --previous",
          role: "방금 비정상 종료되어 재시작 중인 직전 컨테이너의 stdout/stderr 출력 조회",
          example: "kubectl logs web -c app --previous",
        },
        {
          name: "lastState.terminated.exitCode",
          role: "직전 종료 원인을 식별하는 POSIX 종료 코드",
          example: "137 (OOMKilled/SIGKILL), 143 (SIGTERM), 127 (not found)",
        },
      ],
      comparison: {
        title: "대표 Pod 장애 상태별 발생 계층 & 1순위 진단 명령",
        headers: ["STATUS / Reason", "Container State · 발생 시점", "1순위 명령 및 핵심 원인"],
        rows: [
          [
            "`Pending` (`Unschedulable`)",
            "컨테이너 미생성 · 스케줄링 전",
            "`describe` Events → CPU/메모리 부족, Taint, 미바운드 PVC",
          ],
          [
            "`ImagePullBackOff` / `ErrImagePull`",
            "`Waiting` · 이미지 다운로드 실패",
            "`describe` Events (`logs` 비어 있음) → 태그 오타, `imagePullSecrets` 누락",
          ],
          [
            "`CrashLoopBackOff`",
            "`Waiting` ↔ `Terminated` · 기동 직후 반복 종료",
            "`logs --previous` + `describe` `Last State` → 설정/명령어/앱 예외",
          ],
          [
            "`OOMKilled` (`Exit Code 137`)",
            "`Terminated` · 메모리 `limits` 초과 강제 종료",
            "`describe` `Last State` → `resources.limits.memory` 증설 또는 누수 점검",
          ],
        ],
      },
      mentalModel:
        "자동차 시동과 같습니다. 주차 공간이 아예 없으면 `Pending(Unschedulable)`, 연료(이미지)를 못 구해 시동조차 못 건 상태는 `ImagePullBackOff`(외부 정비표=`describe`), 시동은 걸렸지만 몇 초 만에 꺼지며 재시도 대기 시간을 늘리는 상태는 `CrashLoopBackOff`(직전 블랙박스=`logs --previous`)입니다.",
    },
  ],
  architectureDiagram: `  [kubectl / Client]
          |
          |  HTTPS REST (AuthN / AuthZ / Admission)
          v
  +----------------------- Control Plane -----------------------+
  |                                                             |
  |   +------------------+          +-----------------------+   |
  |   |  kube-apiserver  |<-------->|         etcd          |   |
  |   +--------+---------+          |  (cluster state KV)   |   |
  |            ^                    +-----------------------+   |
  |      watch | update                                         |
  |   +--------+------------------------------------+           |
  |   |  kube-scheduler   | kube-controller-manager |           |
  |   |  (nodeName 배정)  | (control loop 유지)     |           |
  |   +-------------------+-------------------------+           |
  +-------------------------------------------------------------+
               |                         |
         watch | status            watch | rules
               v                         v
  +------------------------ Worker Node ------------------------+
  |   +--------------+          +---------------+               |
  |   |   kubelet    |          |  kube-proxy   |               |
  |   +------+-------+          +---------------+               |
  |          | CRI                  (iptables / IPVS 라우팅)     |
  |          v                                                  |
  |   +--------------+     +--------------------------------+   |
  |   | containerd   |---->| Pod (1 IP · 공유 netns/volume) |   |
  |   | (Runtime)    |     |  [ app container : port 80 ]   |   |
  |   +--------------+     +--------------------------------+   |
  +-------------------------------------------------------------+`,
  coreConcepts: [
    {
      title: "1. Control Plane 4대 컴포넌트와 단일 허브 원칙",
      summary:
        "클러스터 전체의 상태를 결정·기록·조정하는 영역입니다. 컴포넌트 간 직접 통신이 아닌 `kube-apiserver` 기반 Watch 패턴으로 느슨하게 결합됩니다.",
      bullets: [
        "`kube-apiserver`: REST API의 유일한 진입점. 인증(AuthN), 인가(AuthZ), Admission 검증을 통과한 요청만 처리합니다.",
        "`etcd`: 클러스터의 모든 리소스 스펙과 상태를 저장하는 일관성 높은 분산 Key-Value 저장소입니다. 오직 `kube-apiserver`만 직접 읽고 씁니다.",
        "`kube-scheduler`: `spec.nodeName`이 비어 있는 새 Pod를 감시하고, 리소스 요청량·Taint/Toleration·Affinity를 평가해 최적 노드를 지정합니다.",
        "`kube-controller-manager`: Node, ReplicaSet, Job, EndpointSlice 등 제어 루프를 한 프로세스로 묶어 실제 상태(Actual)를 원하는 상태(Desired)에 수렴시킵니다. (클라우드 연동 시 `cloud-controller-manager`가 별도로 존재합니다.)",
      ],
    },
    {
      title: "2. Worker Node 실행 계층과 Pod의 본질",
      summary:
        "실제 애플리케이션 컨테이너가 기동되는 데이터 플레인입니다. Pod는 프로세스를 묶는 최소 배포 단위이며 자체 IP는 재생성 시 바뀝니다.",
      bullets: [
        "`kubelet`: 각 노드에서 실행되는 에이전트로, 자신의 노드에 배정된 PodSpec을 받아 컨테이너 런타임으로 실행·헬스체크하고 상태를 API 서버에 보고합니다.",
        "`kube-proxy`: Service와 Pod 간 네트워크 통신을 가능하게 하도록 노드 커널의 패킷 전달 규칙(iptables/IPVS)을 유지합니다.",
        "Container Runtime(containerd, CRI-O 등): CRI 인터페이스를 통해 이미지를 pull하고 컨테이너 격리 환경을 생성·실행합니다.",
        "Pod Phase 5종: `Pending`(이미지 다운로드 또는 스케줄링 대기) → `Running`(컨테이너 1개 이상 실행) → `Succeeded` / `Failed` / `Unknown`(노드 통신 단절).",
      ],
    },
    {
      title: "3. 명령형 생성과 `--dry-run=client -o yaml` 워크플로",
      summary:
        "CKAD 실전에서는 빈 에디터에 YAML을 처음부터 타이핑하지 않습니다. 명령형으로 검증된 뼈대를 출력한 뒤 필요한 필드만 수정하는 습관이 핵심입니다.",
      bullets: [
        "모든 Kubernetes 매니페스트는 `apiVersion`, `kind`, `metadata`, `spec` 4개의 최상위 필드를 가집니다. Pod의 `apiVersion`은 `v1`입니다.",
        "`--dry-run=client -o yaml`은 API 서버로 실제 생성 요청을 보내지 않고 로컬에서 YAML을 출력합니다. 리다이렉션(`> pod.yaml`)으로 저장 후 편집·`apply`합니다.",
        "필드 이름이나 중첩 구조가 헷갈리면 공식 문서를 뒤지기 전에 `kubectl explain pod.spec.containers --recursive`로 현재 클러스터 버전 스펙을 바로 확인하세요.",
      ],
    },
    {
      title: "4. CrashLoopBackOff · ImagePullBackOff · Pending 10초 진단 루틴",
      summary:
        "장애 상태는 크게 '스케줄링 전(Pending)', '컨테이너 생성 전(ImagePull/Config)', '컨테이너 실행 후(CrashLoop/OOM)' 3단계로 분리해 진단합니다.",
      bullets: [
        "`Pending`: 노드에 배정되지 못함 → `kubectl describe pod` Events에서 Insufficient cpu/memory, taint, PVC unbound 여부를 확인합니다.",
        "`ImagePullBackOff` / `ErrImagePull`: 이미지명·태그 오타, 레지스트리 인증(`imagePullSecrets`) 누락, 네트워크 차단 → 컨테이너가 아직 뜬 적이 없으므로 `logs`가 아닌 `describe` Events를 봐야 합니다.",
        "`CrashLoopBackOff`: 컨테이너가 기동 직후 비정상 종료를 반복해 백오프 대기 중 → `kubectl logs <pod> --previous`로 직전 종료 출력과 `describe`의 `Last State: Terminated / Exit Code`(예: 137 OOM, 127 명령어 없음)를 확인합니다.",
        "`CreateContainerConfigError`: 참조한 ConfigMap/Secret 키 누락 등이 원인 → 역시 `describe` Events가 정확한 키 이름을 알려줍니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "cluster-inspect-commands",
      title: "클러스터 구성요소 및 스펙 즉시 파악",
      description:
        "새 클러스터 컨텍스트에 접속했을 때 노드 상태, Control Plane static Pod, 특정 필드 스펙을 5초 만에 확인하는 기본 명령입니다.",
      language: "bash",
      code: `# 클러스터 API 엔드포인트 및 CoreDNS 확인
kubectl cluster-info

# 노드 상태, IP, OS, 컨테이너 런타임 버전 확인
kubectl get nodes -o wide

# kube-system에 떠 있는 Control Plane / CoreDNS / kube-proxy Pod 점검
kubectl get pods -n kube-system

# 문서 대신 현재 클러스터 API 스키마에서 필드 구조 확인
kubectl explain pod.spec.containers --recursive | head -n 40`,
    },
    {
      id: "pod-dry-run-generate",
      title: "명령형 + --dry-run=client 로 Pod YAML 빠르게 생성",
      description:
        "이미지, 포트, 환경변수, 실행 커맨드를 CLI 옵션으로 넘겨 실수 없는 YAML 뼈대를 생성한 뒤 `apply` 합니다.",
      language: "bash",
      code: `# 기본 Pod YAML 뼈대 생성 (클러스터에 실제 생성되지 않음)
kubectl run web --image=nginx:1.27 --port=80 \\
  --env="ENV=dev" --labels="app=web,tier=frontend" \\
  --dry-run=client -o yaml > web-pod.yaml

# 단발성 커맨드를 실행하는 Pod 생성 (-- 뒤는 container args/command)
kubectl run busy-echo --image=busybox:1.36 --restart=Never \\
  --dry-run=client -o yaml -- /bin/sh -c "echo ready && sleep 3600" > busy-pod.yaml

# 생성한 매니페스트 적용 및 배치 노드/IP 확인
kubectl apply -f web-pod.yaml
kubectl get pod web -o wide`,
    },
    {
      id: "pod-minimal-manifest",
      title: "CKAD 실전 기준 최소 Pod 매니페스트",
      description:
        "`apiVersion: v1` 기반 단일 컨테이너 Pod의 표준 골격입니다. `resources`와 `restartPolicy` 위치를 눈에 익혀 두세요.",
      language: "yaml",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: web
  labels:
    app: web
    tier: frontend
spec:
  restartPolicy: Always
  containers:
    - name: nginx
      image: nginx:1.27
      imagePullPolicy: IfNotPresent
      ports:
        - containerPort: 80
      env:
        - name: ENV
          value: "dev"
      resources:
        requests:
          cpu: "100m"
          memory: "128Mi"
        limits:
          cpu: "250m"
          memory: "256Mi"`,
    },
    {
      id: "pod-debug-triage",
      title: "Pod 장애(CrashLoopBackOff / ImagePullBackOff) 10초 진단",
      description:
        "증상별로 `describe` → `events` → `logs --previous` 순으로 확인하고, 필요 시 임시 Pod로 내부 통신을 테스트합니다.",
      language: "bash",
      code: `# 1. 전체 상태·재시작 횟수·배치 노드 확인
kubectl get pods -A -o wide

# 2. ImagePullBackOff / Pending / Exit Code 원인 확인 (Events 섹션 집중)
kubectl describe pod web

# 3. CrashLoopBackOff 발생 시 방금 죽은 컨테이너의 이전 로그 조회
kubectl logs web --previous

# 4. 네임스페이스 최근 이벤트를 시간순 정렬
kubectl get events --sort-by='.lastTimestamp' | tail -n 15

# 5. 종료 즉시 삭제되는 임시 검증 Pod 실행
kubectl run tmp-check --image=busybox:1.36 --rm -it --restart=Never \\
  -- wget -qO- --timeout=3 http://10.244.0.10:80`,
    },
  ],
  examTraps: [
    {
      trap: "`kubectl run ... -- /bin/sh -c \"sleep 3600\"`에서 `--` 구분자를 빼먹거나 플래그 순서를 뒤집음",
      reason:
        "`--` 앞에 적은 `-c` 등은 컨테이너 인자가 아니라 `kubectl run` 자체 플래그로 파싱되어 에러가 발생하거나 `args`가 의도와 다르게 생성됩니다.",
      fix: "컨테이너 실행 커맨드는 항상 모든 `kubectl` 플래그(`--image`, `--restart`, `--dry-run`, `-o yaml`)가 끝난 뒤 `--` 뒤에 배치하세요.",
    },
    {
      trap: "실행 중인 Pod의 `image` 외 불변(immutable) 필드를 `kubectl edit`으로 수정하려다 실패",
      reason:
        "Pod는 `spec.containers[*].image`, `activeDeadlineSeconds`, `tolerations` 등 극히 일부 필드만 수정 가능하며 `ports`, `env`, `resources`, `command` 등은 직접 패치할 수 없습니다.",
      fix: "`kubectl get pod <name> -o yaml > pod.yaml`로 추출 → 수정 → `kubectl replace --force -f pod.yaml`(삭제 후 재생성)을 사용하거나, 운영 환경처럼 상위 `Deployment`로 관리하세요.",
    },
    {
      trap: "`ImagePullBackOff`가 뜬 Pod에서 `kubectl logs <pod>`만 반복 실행하며 원인을 못 찾음",
      reason:
        "이미지를 내려받기 전에는 컨테이너 자체가 생성·실행된 적이 없으므로 표준 출력 로그가 존재하지 않습니다.",
      fix: "Pending / ImagePullBackOff / CreateContainerConfigError 단계는 무조건 `kubectl describe pod <name>` 하단의 `Events` 메시지를 먼저 읽으세요.",
    },
    {
      trap: "`-n <namespace>` 없이 `kubectl run`을 실행해 `default` 네임스페이스에 Pod를 생성",
      reason:
        "컨텍스트에 기본 네임스페이스가 지정되어 있지 않으면 모든 명령이 `default`를 대상으로 실행됩니다. 채점기는 문제에 명시된 네임스페이스만 검사합니다.",
      fix: "생성 시 `-n <ns>`와 `--dry-run=client -o yaml` 출력의 `metadata.namespace`를 함께 확인하고, 완료 후 `kubectl get pod -n <ns>`로 재검증하세요.",
    },
  ],
  watchChecklist: [
    "Control Plane 4대 컴포넌트가 왜 `kube-apiserver`만 경유해 `etcd` 상태를 갱신하는지 한 문장으로 설명할 수 있다.",
    "`kubelet`(컨테이너 실행/보고)과 `kube-proxy`(서비스 네트워크 규칙)의 역할을 구분할 수 있다.",
    "`kubectl run --dry-run=client -o yaml`으로 환경변수·포트·커맨드가 포함된 Pod YAML을 15초 내 생성할 수 있다.",
    "`ImagePullBackOff` vs `CrashLoopBackOff` vs `Pending` 각각의 1순위 확인 명령(`describe` vs `logs --previous`)을 안다.",
    "Pod의 불변 필드를 바꿔야 할 때 `kubectl replace --force -f`로 안전하게 재생성할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Cluster Architecture — Kubernetes Components",
      url: "https://kubernetes.io/docs/concepts/overview/components/",
    },
    {
      label: "Workloads — Pods",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/",
    },
    {
      label: "Workloads — Pod Lifecycle",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/",
    },
    {
      label: "Tasks — Debug Pods",
      url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/",
    },
    {
      label: "kubectl Quick Reference",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
  ],
};
