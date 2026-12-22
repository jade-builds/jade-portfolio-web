import type { K8sTopicDetail } from "../types";

export const CORE_CONCEPTS_CLUSTER_AND_PODS: K8sTopicDetail = {
  slug: "core-concepts-cluster-and-pods",
  sectionId: "core-concepts",
  title: "클러스터 아키텍처와 Pod 핵심 원리",
  subtitle:
    "`Control Plane`과 `Worker Node` 사이에서 `Pod`가 생성·배치·실행되는 흐름과 장애 진단법",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "Kubernetes 컴포넌트들은 서로 직접 대화하지 않습니다. 오직 `kube-apiserver` 창구만 거쳐 `etcd`의 상태를 읽고 바꿉니다. 사용자가 `Pod`를 요청하면 스케줄러가 노드를 고르고 `kubelet`이 실제 컨테이너를 띄웁니다. `Pod`는 네트워크 IP와 볼륨을 공유하며 언제든 교체되는 최소 실행 단위입니다.",
  deepDiveConcepts: [
    {
      id: "control-plane-list-watch",
      term: "`Control Plane` 4대 컴포넌트와 `List-Watch` 동작 원리",
      englishTerm: "Control Plane · Reconciliation Loop & List-Watch",
      oneLineDef:
        "모든 컴포넌트는 `kube-apiserver`의 `List-Watch` 알림만 보고 각자 할 일을 처리해 `etcd`에 기록된 목표 상태를 맞춥니다.",
      whyItExists:
        "컴포넌트끼리 직접 통신하면 한 노드의 장애나 네트워크 단절이 전체로 번지고 클러스터 상태가 쉽게 어긋납니다. 단일 API 창구와 분산 저장소를 거치지 않으면 재시작 후 작업을 안전하게 이어갈 수 없습니다.",
      howItWorks: [
        "1단계 — 요청 검증 및 저장: `kubectl` 요청이 `kube-apiserver`의 인증·검증을 통과하면 `resourceVersion` 번호와 함께 `etcd`에 기록됩니다.",
        "2단계 — 초기 목록 적재 (`LIST`): 스케줄러·컨트롤러·`kubelet`은 기동 시 필요한 리소스 전체를 한 번 조회하고 마지막 `resourceVersion`을 저장합니다.",
        "3단계 — 변경 스트림 구독 (`WATCH`): 이후 HTTP 연결을 유지한 채 추가·수정·삭제 이벤트만 실시간으로 전달받아 전체 재조회 부하를 없앱니다.",
        "4단계 — 상태 보정 및 배치: 어긋난 개수는 컨트롤러가 복구하고, 미배정 `Pod`는 스케줄러가 노드를 골라 `spec.nodeName`을 채웁니다.",
      ],
      comparison: {
        title: "`Control Plane` 4대 컴포넌트 책임과 연동 기준",
        headers: ["컴포넌트", "핵심 책임", "`etcd` 접근 및 장애 시 영향"],
        rows: [
          [
            "`kube-apiserver`",
            "인증·인가·유효성 검증을 맡는 유일한 REST API 관문",
            "`etcd`에 직접 읽고 쓰는 유일한 주체 — 중단 시 모든 `kubectl`·스케줄링 정지",
          ],
          [
            "`etcd`",
            "클러스터의 목표 상태와 현재 상태를 영구 보관하는 Key-Value 저장소",
            "`kube-apiserver`만 접근 가능 — 손상 시 백업 스냅샷 없이는 클러스터 복구 불가",
          ],
          [
            "`kube-scheduler`",
            "자원 여유와 제약 조건을 계산해 최적 `Worker Node` 배정",
            "`spec.nodeName`이 빈 `Pod`만 처리 — 중단 시 신규 `Pod`가 `Pending`에 정체",
          ],
          [
            "`kube-controller-manager`",
            "`Node`, `ReplicaSet`, `Job` 등의 제어 루프를 돌며 목표 상태 유지",
            "직접 실행 대신 API 복구 요청 — 중단 시 `Pod` 삭제 후 자동 복구 멈춤",
          ],
        ],
      },
      mentalModel:
        "식당 주방의 **주문 화이트보드(`etcd`)**와 **단일 홀 매니저(`kube-apiserver`)**입니다. 자리 담당(`kube-scheduler`)과 요리사(`kube-controller-manager`)는 서로 소리치지 않고 매니저의 변경 메모(`Watch`)만 보고 움직입니다.",
    },
    {
      id: "worker-node-execution-flow",
      term: "`Worker Node` 실행 흐름 (`kubelet` · `CRI` · `kube-proxy`)",
      englishTerm: "Data Plane Execution · Static Pod · iptables/IPVS",
      oneLineDef:
        "배정된 `Pod`를 받아 실제 컨테이너를 띄우는 일은 `kubelet`과 `CRI`가 맡고, `Service` 트래픽을 살아 있는 `Pod` IP로 연결하는 일은 `kube-proxy`가 맡습니다.",
      whyItExists:
        "실행 계층이 특정 컨테이너 엔진이나 네트워크 장비에 묶이면 런타임 교체나 트래픽 분산 시 노드 전체가 병목에 빠집니다. 표준 실행 인터페이스와 분산 라우팅 규칙이 없으면 클러스터 확장이 어렵습니다.",
      howItWorks: [
        "1단계 — `PodSpec` 수신: 각 노드의 `kubelet`이 자기 노드 이름과 일치하는 `Pod`나 `/etc/kubernetes/manifests/`의 `Static Pod`를 읽습니다.",
        "2단계 — 컨테이너·네트워크 기동: `kubelet`이 `CRI` 런타임에 이미지 다운로드와 실행을 지시하고 `CNI`가 `Pod` IP를 할당합니다.",
        "3단계 — 헬스체크 및 보고: `kubelet`이 `Probe` 상태와 자원을 주기적으로 보고하고 프로세스 종료 시 `restartPolicy`에 따라 복구합니다.",
        "4단계 — 라우팅 규칙 갱신: `kube-proxy`가 `EndpointSlice` 변화를 감지해 노드 커널의 `iptables` 또는 `IPVS` 규칙을 업데이트합니다.",
      ],
      comparison: {
        title: "`Worker Node` 실행 계층 3요소 비교",
        headers: ["구성요소", "핵심 역할", "장애 시 증상 및 점검 방법"],
        rows: [
          [
            "`kubelet`",
            "`Pod` 실행 지시, `Probe` 검사, `Static Pod` 관리, 노드 생존 보고",
            "노드 `NotReady` 및 새 `Pod` 기동 정지 — 노드에서 `systemctl status kubelet` 확인",
          ],
          [
            "`CRI` (`containerd` / `CRI-O`)",
            "이미지 다운로드, 격리 환경 생성, 컨테이너 프로세스 실행",
            "`ContainerCreating` 정체 — API 다운 시 노드에서 `crictl ps`/`logs` 직접 조회",
          ],
          [
            "`kube-proxy`",
            "`Service`와 `EndpointSlice`를 감시해 커널 라우팅 규칙 유지",
            "`Pod` IP 직접 호출은 되는데 `Service` `ClusterIP` 접속만 실패",
          ],
        ],
      },
      mentalModel:
        "`kubelet`은 층별 **현장 소장**, `CRI`는 설비를 설치하는 **시공사**, `kube-proxy`는 대표 번호(`Service` IP)로 온 전화를 열린 방(`Pod` IP)으로 돌려주는 **교환원**입니다.",
    },
    {
      id: "pod-shared-namespaces-multicontainer",
      term: "`Pod` 공유 환경과 Multi-Container 기초",
      englishTerm: "Pause (Sandbox) Container · Linux Namespaces & Volumes",
      oneLineDef:
        "`Pod`는 숨겨진 `pause` 컨테이너가 확보한 네트워크와 볼륨을 여러 앱 컨테이너가 함께 나눠 쓰는 최소 논리 호스트입니다.",
      whyItExists:
        "로그 수집기나 설정 동기화 도구를 앱 이미지 하나에 우겨 넣으면 빌드와 장애 복구가 뒤엉킵니다. 별도 컨테이너를 같은 `Pod`에 묶지 못하면 `localhost` 통신과 파일 공유 없이 무거운 네트워크 호출을 감수해야 합니다.",
      howItWorks: [
        "1단계 — `pause` 선행 기동: 런타임이 앱보다 먼저 `pause` 컨테이너를 띄워 네트워크·IPC 공간을 잡으므로 앱이 재시작해도 `Pod` IP가 유지됩니다.",
        "2단계 — 단일 IP 및 `localhost` 공유: `CNI`가 `pause`에 IP를 붙이면 같은 `Pod` 컨테이너들이 공유하며, 동일 포트를 둘 이상 열면 충돌합니다.",
        "3단계 — 볼륨 연결: 기본 격리된 컨테이너 파일시스템에 공용 `Volume`을 마운트해 로그나 설정 파일을 주고받습니다.",
        "4단계 — `Init`·`Sidecar` 기동: `initContainers`가 순차 완료(`exit 0`)되면 메인 앱이 뜨며, 상주 옵션 시 함께 돕니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.volumes",
          role: "`Pod` 내부 컨테이너들이 함께 마운트해 파일을 공유할 볼륨(`emptyDir` 등) 정의",
          example: "volumes: [{ name: logs, emptyDir: {} }]",
        },
        {
          name: "spec.containers[*].volumeMounts",
          role: "선언한 볼륨을 개별 컨테이너 내부의 원하는 경로에 연결",
          example: "volumeMounts: [{ name: logs, mountPath: /var/log }]",
        },
        {
          name: "spec.initContainers",
          role: "메인 컨테이너보다 먼저 순서대로 실행되는 초기화(또는 `restartPolicy: Always` 시 Sidecar) 목록",
          example: "initContainers: [{ name: init-db, image: busybox }]",
        },
        {
          name: "spec.containers[*].ports",
          role: "컨테이너가 수신하는 포트 명시 (같은 `Pod` 안에서 동일 포트 중복 불가)",
          example: "ports: [{ containerPort: 8080 }]",
        },
        {
          name: "spec.shareProcessNamespace",
          role: "같은 `Pod` 내 컨테이너끼리 PID 목록 조회 및 프로세스 시그널 전달 허용 여부",
          example: "shareProcessNamespace: true",
        },
      ],
      mentalModel:
        "`Pod`는 **쉐어하우스 한 채**입니다. `pause` 컨테이너가 공용 현관문(`Pod` IP)을 지키고 룸메이트들이 인터폰(`localhost`)과 거실 탁자(`Volume`)를 같이 쓰되 같은 방문 번호(포트)는 겹칠 수 없습니다.",
    },
    {
      id: "pod-lifecycle-and-container-states",
      term: "`Pod` 생애주기 5단계와 컨테이너 상태별 장애 진단",
      englishTerm: "Pod Phase · Container States & Crash Triage",
      oneLineDef:
        "`Pod` 전체 상태(`status.phase`)와 개별 컨테이너 상태(`Waiting`·`Running`·`Terminated`)를 구분해야 `describe`를 볼지 `logs --previous`를 볼지 바로 정할 수 있습니다.",
      whyItExists:
        "`kubectl get pod`의 `STATUS` 열은 여러 실패 원인을 한 단어로 줄여 보여줍니다. 컨테이너 생성 전 실패인지 실행 직후 종료인지 구분하지 못하면 비어 있는 `logs`만 뒤지다 대응 골든타임을 놓칩니다.",
      howItWorks: [
        "1단계 — `Pending` 대기: API 서버에 등록된 뒤 노드 배정 전이나 이미지 다운로드가 끝날 때까지 머무는 초기 상태입니다.",
        "2단계 — `Waiting` → `Running`: 노드에 배치된 컨테이너가 이미지 풀·재시작 대기를 거쳐 프로세스 실행(`Running`) 상태로 진입합니다.",
        "3단계 — `Terminated` 코드 기록: 프로세스가 종료되면 `0`(정상), `1`(앱 오류), `127`(명령 없음), `137`(OOM), `143`(SIGTERM)이 남습니다.",
        "4단계 — 최종 `Phase` 수렴: 일회성 작업이 모두 성공하면 `Succeeded`, 하나라도 실패하면 `Failed`, 노드 통신 두절 시 `Unknown`이 됩니다.",
      ],
      comparison: {
        title: "대표 `Pod` 장애 상태별 발생 시점과 1순위 진단 명령",
        headers: ["`STATUS` / `Reason`", "발생 시점", "1순위 확인 명령과 주요 원인"],
        rows: [
          [
            "`Pending` (`Unschedulable`)",
            "노드 배정 전",
            "`kubectl describe pod` `Events` → CPU/메모리 부족, `Taint`, 미연결 `PVC`",
          ],
          [
            "`ImagePullBackOff` / `ErrImagePull`",
            "`Waiting` · 이미지 다운로드 실패",
            "`kubectl describe pod` `Events` (`logs` 비어 있음) → 태그 오타, `imagePullSecrets` 누락",
          ],
          [
            "`CrashLoopBackOff`",
            "`Waiting`·`Terminated` 반복",
            "`kubectl logs --previous` + `Last State` → 앱 오류, 잘못된 `command`/`args`",
          ],
          [
            "`OOMKilled` (`Exit Code 137`)",
            "`Terminated` · 메모리 상한 초과",
            "`kubectl describe pod` `Last State` → `resources.limits.memory` 부족 또는 누수",
          ],
        ],
      },
      mentalModel:
        "자동차 시동과 같습니다. 주차 자리가 없으면 **`Pending`**, 기름(이미지)이 없어 시동도 못 걸면 **`ImagePullBackOff`**(`describe`), 시동 직후 꺼져 재시도 중이면 **`CrashLoopBackOff`**(`logs --previous`)입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  User["사용자<br/>kubectl 요청"] --> API["kube-apiserver<br/>유일한 API 관문"]
  subgraph CP["Control Plane"]
    direction LR
    API <--> ETCD[("etcd<br/>상태 저장소")]
    API --> Sched["kube-scheduler<br/>노드 배치 결정"]
    API --> CM["Controller Manager<br/>목표 상태 유지"]
  end
  subgraph WN["Worker Node"]
    direction LR
    Kubelet["kubelet + CRI<br/>컨테이너 실행·감시"] --> Pod["Pod<br/>공유 IP · 볼륨"]
    Proxy["kube-proxy<br/>서비스 라우팅"] --> Pod
    Fail["Pending / CrashLoop<br/>describe · logs 점검"]
  end
  Sched -.->|"Watch 및 배정"| Kubelet
  API -.->|"규칙 Watch"| Proxy
  class User,API accent
  class Fail warn`,
  diagramCaption:
    "모든 요청은 kube-apiserver를 거쳐 etcd에 기록되며, 각 컴포넌트는 Watch 알림을 받아 Pod를 배치하고 실행합니다.",
  coreConcepts: [
    {
      title: "1. 컨트롤 플레인 단일 창구 체크포인트",
      summary: "모든 제어 흐름이 `kube-apiserver`와 `etcd`를 거치는지 점검합니다.",
      bullets: [
        "직접 통신 없이 `kube-apiserver`의 `List-Watch` 이벤트만 구독",
        "`etcd`는 `kube-apiserver`만 접근하며 정기 스냅샷 백업 필수",
        "신규 `Pod` 배정은 `kube-scheduler`, 개수 유지는 컨트롤러가 담당",
      ],
    },
    {
      title: "2. `Worker Node` 실행 계층 체크포인트",
      summary: "노드 내부에서 `Pod`와 `Service` 트래픽이 동작하는 핵심 기준입니다.",
      bullets: [
        "`kubelet`이 `CRI`로 컨테이너를 띄우고 `Static Pod` 경로도 직접 감시",
        "`Pod` 내 컨테이너는 `Pod` IP·`Volume`을 공유하나 동일 포트 중복 불가",
        "`kube-proxy`가 `EndpointSlice`를 감시해 `ClusterIP` 라우팅 규칙 갱신",
      ],
    },
    {
      title: "3. 명령형 초안 생성 고속 루틴",
      summary: "빈 파일에 YAML을 처음부터 쓰지 않고 CLI 뼈대로 속도를 높입니다.",
      bullets: [
        "모든 매니페스트는 `apiVersion`·`kind`·`metadata`·`spec` 4대 키로 시작",
        "`kubectl run --dry-run=client -o yaml > pod.yaml`로 초안 생성 후 `apply`",
        "스펙이 헷갈리면 `kubectl explain pod.spec.containers --recursive` 조회",
      ],
    },
    {
      title: "4. `Pod` 장애 10초 트리아지 체크포인트",
      summary: "컨테이너 생성 전인지 실행 후 종료인지에 따라 명령을 바로 고릅니다.",
      bullets: [
        "`Pending`·`ImagePullBackOff`·`CreateContainerConfigError`: `describe` `Events`",
        "`CrashLoopBackOff`·`OOMKilled`: `logs --previous` 및 `Exit Code`(`137`/`127`)",
        "불변 필드 수정은 `get -o yaml` 편집 후 `kubectl replace --force -f` 실행",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "cluster-inspect-commands",
      title: "클러스터 구성요소 및 스펙 즉시 파악",
      description:
        "새 클러스터에 접속했을 때 노드 상태, `kube-system` 파드, 리소스 필드 구조를 5초 만에 확인하는 명령입니다.",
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
        "이미지, 포트, 환경변수, 실행 커맨드를 CLI 옵션으로 넘겨 YAML 뼈대를 만든 뒤 `kubectl apply` 하는 흐름입니다.",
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
        "`apiVersion: v1` 기반 단일 컨테이너 `Pod` 표준 골격입니다. `resources`와 `restartPolicy` 위치를 확인해 두세요.",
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
        "증상에 따라 `describe` → `events` → `logs --previous` 순으로 확인하고, 필요 시 임시 `Pod`로 통신을 점검합니다.",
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
        "`--` 앞에 적은 `-c` 등은 컨테이너 인자가 아니라 `kubectl run` 옵션으로 해석되어 에러가 납니다.",
      fix: "모든 `kubectl` 옵션(`--image`, `--restart`, `--dry-run`, `-o yaml`)을 먼저 쓰고 맨 끝에 `--`와 실행 커맨드를 붙이세요.",
    },
    {
      trap: "실행 중인 `Pod`의 `ports`·`env`·`command` 같은 불변 필드를 `kubectl edit`으로 고치려다 실패함",
      reason:
        "`Pod`는 `spec.containers[*].image` 등 극히 일부만 수정할 수 있고, 나머지 스펙은 생성 후 변경이 막혀 있습니다.",
      fix: "`kubectl get pod <name> -o yaml > pod.yaml`로 뽑아 고친 뒤 `kubectl replace --force -f pod.yaml`로 삭제 후 재생성하세요.",
    },
    {
      trap: "`ImagePullBackOff`가 뜬 `Pod`에서 `kubectl logs <pod>`만 반복 실행하며 원인을 못 찾음",
      reason:
        "이미지를 받기 전이라 컨테이너가 한 번도 실행되지 않았습니다. 출력 로그 자체가 비어 있습니다.",
      fix: "`Pending`, `ImagePullBackOff`, `CreateContainerConfigError` 상태에서는 무조건 `kubectl describe pod <name>`의 `Events`부터 읽으세요.",
    },
    {
      trap: "`-n <namespace>` 없이 `kubectl run`을 실행해 `default` 네임스페이스에 `Pod`를 만듦",
      reason:
        "기본 네임스페이스를 따로 바꾸지 않았다면 모든 명령이 `default`로 들어갑니다. 채점은 지정된 네임스페이스만 확인합니다.",
      fix: "생성 시 `-n <ns>`를 꼭 붙이거나 `metadata.namespace`를 확인한 뒤 `kubectl get pod -n <ns>`로 재검증하세요.",
    },
  ],
  watchChecklist: [
    "모든 컴포넌트가 `kube-apiserver`만 거쳐 `etcd` 상태를 읽고 바꾸는 이유를 말할 수 있다.",
    "`kubelet`(컨테이너 실행·감시)과 `kube-proxy`(서비스 라우팅 규칙)의 역할을 구분할 수 있다.",
    "`kubectl run --dry-run=client -o yaml`로 환경변수·포트·커맨드가 들어간 `Pod` YAML을 15초 안에 만들 수 있다.",
    "`ImagePullBackOff`와 `CrashLoopBackOff`에서 `describe`와 `logs --previous` 중 무엇을 먼저 볼지 안다.",
    "`Pod`의 불변 필드를 바꿀 때 `kubectl replace --force -f`로 안전하게 재생성할 수 있다.",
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
