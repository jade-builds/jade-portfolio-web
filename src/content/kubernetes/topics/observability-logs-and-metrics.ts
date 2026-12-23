import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "observability-logs-and-metrics",
  sectionId: "observability",
  title: "kubectl logs · events · top 기반 모니터링",
  subtitle:
    "멀티 컨테이너 로그(-c) · 크래시 직전 로그(-p) · 시간순 이벤트 정렬 · metrics-server 리소스 사용량 조회",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "컨테이너가 표준 출력(`stdout`)과 표준 에러(`stderr`)로 내보낸 로그는 워커 노드 디스크에 쌓입니다. 사용자는 `kube-apiserver`를 거쳐 `kubectl logs`로 이 로그를 읽습니다. 멀티 컨테이너 `Pod`에서는 `-c`로 컨테이너를 고르고, 이미 죽어 재시작한 컨테이너의 마지막 기록은 `-p`(`--previous`)로 확인합니다. 여기에 `kubectl get events`와 `kubectl top`을 함께 쓰면 1분 안에 장애 원인을 좁힐 수 있습니다.",
  summaryPoints: [
    {
      label: "로그 경로",
      text: "컨테이너의 `stdout`/`stderr`는 노드(`/var/log/pods/`)에 쌓이며, `kubectl logs`는 `-c`와 `--previous`로 멀티·직전 로그를 조회합니다.",
    },
    {
      label: "이벤트·메트릭",
      text: "`Event`는 기본 TTL 1시간의 단기 타임라인이고, `metrics-server`는 cAdvisor 지표를 `metrics.k8s.io` API로 노출합니다.",
    },
    {
      label: "실전 포인트",
      text: "기동 전 막힘은 `get events --sort-by='.lastTimestamp'`, 크래시는 `logs -p`, 병목은 `top pods --sort-by=cpu`부터 확인합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "container-logging-stream-and-kubectl-logs",
      term: "표준 출력 로그 경로와 `kubectl logs` 고급 필터링",
      englishTerm: "Container Logging Architecture & Log Retrieval",
      oneLineDef:
        "컨테이너 런타임은 `stdout`/`stderr`를 노드 로컬(`/var/log/pods/`)에 저장하며, `kubectl logs`로 현재·직전·멀티 컨테이너 로그를 조회합니다.",
      whyItExists:
        "`Pod`가 노드를 옮기거나 재시작되면 컨테이너 내부 파일 로그는 즉시 사라집니다. 표준 출력으로 내보내지 않으면 `kubectl logs`와 노드 수집기가 앱 수정 없이 로그를 읽을 수 없습니다.",
      howItWorks: [
        "노드 디스크 적재 (CRI): 앱이 `stdout`/`stderr`로 출력하면 CRI 런타임이 노드 `/var/log/pods/`에 기록합니다.",
        "API 스트림 조회 (kube-apiserver · kubelet): `kubectl logs` 요청 시 `kube-apiserver`가 해당 노드 `kubelet`에서 로그를 스트리밍합니다.",
        "컨테이너 분기 (kubectl): 컨테이너가 2개 이상이면 `-c`로 대상을 고르거나 `--all-containers`로 모두 합쳐 봅니다.",
        "이전 인스턴스 조회 (kubectl): 재시작 후 새 로그가 비어 있으면 `--previous`(`-p`)로 직전 종료 컨테이너 로그를 읽습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "-c <container>",
          role: "멀티 컨테이너 `Pod`에서 특정 컨테이너나 Init 컨테이너를 지정합니다.",
          example: "kubectl logs api-pod -c sidecar",
        },
        {
          name: "-p / --previous",
          role: "재시작 직전에 종료된 이전 컨테이너 인스턴스의 로그를 출력합니다.",
          example: "kubectl logs crash-pod -c app --previous",
        },
        {
          name: "-f / --tail / --since",
          role: "실시간 추적(`-f`), 마지막 N줄(`--tail`), 최근 시간(`--since=5m`)을 제한합니다.",
          example: "kubectl logs web --since=10m --tail=100",
        },
        {
          name: "-l <selector> --all-containers --prefix",
          role: "라벨이 맞는 여러 `Pod`의 모든 컨테이너 로그를 출처 접두사와 함께 출력합니다.",
          example: "kubectl logs -l app=web --all-containers --prefix",
        },
      ],
      mentalModel:
        "`kubectl logs`는 비행기 블랙박스 열람기입니다. 재시동 후 깨끗한 현재 기체(`logs`) 대신 추락 직전 원인을 보려면 직전 블랙박스(`--previous`)를 열어야 합니다.",
    },
    {
      id: "kubernetes-events-timeline",
      term: "클러스터 이벤트(`Event` 리소스)와 시간순 장애 타임라인",
      englishTerm: "Kubernetes Events & Timeline Sorting",
      oneLineDef:
        "`Event`는 스케줄링, 이미지 Pull, 볼륨 마운트, Probe 실패 등을 기록하는 단기(기본 TTL 1시간) API 객체입니다.",
      whyItExists:
        "노드 자원 부족, 이미지 Pull 실패, `ConfigMap` 누락은 컨테이너가 뜨기 전에 막히므로 앱 로그가 전혀 남지 않습니다. `Event`를 시간순으로 조회하지 못하면 스케줄링·마운트 단계 장애의 단서를 놓칩니다.",
      howItWorks: [
        "이벤트 기록 (Scheduler · kubelet): `kube-scheduler`나 `kubelet`이 상태 변화·실패를 겪을 때 `Event` API 객체를 생성합니다.",
        "시간순·경고 필터 (kubectl): 조회 시 `--sort-by='.lastTimestamp'`로 흐름을 맞추고 `type=Warning`으로 오류만 추립니다.",
        "TTL 자동 만료 (kube-apiserver): `etcd` 보호를 위해 `kube-apiserver`의 `--event-ttl`(기본 1시간)이 지나면 삭제됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "--sort-by='.lastTimestamp'",
          role: "이벤트를 마지막 발생 시각 오름차순으로 정렬해 최신 기록을 맨 아래에 둡니다.",
          example: "kubectl get events --sort-by='.lastTimestamp'",
        },
        {
          name: "--field-selector type=Warning",
          role: "일반(`Normal`) 이벤트를 빼고 경고(`Warning`) 이벤트만 걸러냅니다.",
          example: "kubectl get events -A --field-selector type=Warning",
        },
        {
          name: "--watch (-w)",
          role: "새로 생기는 클러스터 이벤트를 실시간으로 지켜봅니다.",
          example: "kubectl get events -w",
        },
        {
          name: "--field-selector involvedObject.name=...",
          role: "특정 리소스 이름과 관련된 이벤트만 서버에서 걸러 가져옵니다.",
          example: "kubectl get events --field-selector involvedObject.name=web",
        },
      ],
      mentalModel:
        "`kubectl logs`가 앱 내부 일기장이라면 `kubectl get events`는 건물 복도 CCTV입니다. 출근 성공(`Scheduled`)이나 열쇠 누락(`FailedMount`)처럼 문 앞에서 막힌 일은 복도 CCTV에만 찍힙니다.",
    },
    {
      id: "metrics-server-and-kubectl-top",
      term: "`metrics-server` 파이프라인과 `kubectl top` 리소스 측정",
      englishTerm: "Resource Metrics Pipeline & kubectl top",
      oneLineDef:
        "`metrics-server`는 각 노드 `kubelet`에서 CPU와 메모리 사용량을 수집해 `metrics.k8s.io` API로 노출하고, `kubectl top`은 이를 읽어 출력합니다.",
      whyItExists:
        "Kubernetes 기본 코어는 장기 시계열 DB를 두지 않아 즉시 현재 CPU·메모리 점유율을 볼 수 없습니다. `metrics-server`가 없으면 HPA 자동 확장과 `kubectl top` 병목 식별이 모두 불가능합니다.",
      howItWorks: [
        "노드 지표 수집 (kubelet · cAdvisor): 각 `kubelet` 내장 cAdvisor가 컨테이너 cgroup의 실제 CPU·메모리 사용량을 측정합니다.",
        "메모리 집계·노출 (metrics-server): `metrics-server`가 15~60초 주기로 이를 수집해 `metrics.k8s.io` API로 제공합니다.",
        "CLI 정렬 조회 (kubectl top): `kubectl top`이 해당 API를 읽어 `--sort-by=cpu|memory` 순으로 병목을 출력합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl top nodes",
          role: "클러스터 내 모든 `Node`의 CPU·메모리 사용량과 비율(%)을 보여줍니다.",
          example: "kubectl top nodes --sort-by=cpu",
        },
        {
          name: "kubectl top pods",
          role: "`Namespace`(또는 `-A`) 안의 `Pod`별 실시간 CPU·메모리 사용량을 보여줍니다.",
          example: "kubectl top pods -n prod --sort-by=memory",
        },
        {
          name: "--sort-by=cpu | memory",
          role: "사용량이 가장 높은 `Node`나 `Pod`를 내림차순으로 맨 위에 정렬합니다.",
          example: "kubectl top pods --sort-by=cpu --no-headers",
        },
        {
          name: "--containers",
          role: "`Pod` 합계가 아니라 개별 컨테이너 단위로 리소스 사용량을 나누어 출력합니다.",
          example: "kubectl top pod api-pod --containers",
        },
      ],
      mentalModel:
        "`metrics-server`는 각 층(`Node`) 계량기를 1분마다 읽어 전광판에 띄우는 검침원입니다. 장기 그래프는 없지만 지금 전기를 가장 많이 쓰는 방은 바로 짚어 줍니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  subgraph Node["Worker Node"]
    direction LR
    App["컨테이너<br/>stdout · stderr · cgroup"] -->|"로그 · 지표 전달"| Kubelet["kubelet<br/>로그 프록시 · cAdvisor"]
  end
  subgraph Control["API 및 CLI 조회"]
    direction TB
    Metrics["metrics-server<br/>15~60초 주기 수집"] -->|"metrics.k8s.io"| API["kube-apiserver<br/>관측 API 허브"]
    API --> CmdLogs["kubectl logs<br/>-c · -p 조회"]
    API --> CmdEvents["kubectl get events<br/>--sort-by 정렬"]
    API --> CmdTop["kubectl top<br/>실시간 사용량"]
    CmdEvents -.-> WarnNote["주의: Event TTL 1시간<br/>재시작 로그는 -p 필수"]
    CmdLogs -.-> WarnNote
  end
  Kubelet -->|"스크랩"| Metrics
  Kubelet -->|"로그 스트림"| API
  class API,Metrics accent
  class WarnNote warn`,
  diagramCaption:
    "워커 노드의 kubelet과 metrics-server가 로그와 리소스 지표를 모아 kube-apiserver를 통해 kubectl 명령으로 전달하는 구조입니다.",
  triageTable: [
    {
      symptom: "`kubectl logs` 비어 있음",
      stage: "재시작 후 / 기동 전",
      command: "kubectl logs <pod> -c <c> --previous",
      cause: "직전 종료 로그는 `-p` 필요, 기동 전 실패(`ImagePull`)는 `events` 확인",
    },
    {
      symptom: "`a container name must be specified`",
      stage: "멀티 컨테이너 조회",
      command: "kubectl logs <pod> --all-containers --prefix",
      cause: "컨테이너·Init이 2개 이상인데 `-c <name>`을 생략함",
    },
    {
      symptom: "`Metrics API not available`",
      stage: "`kubectl top` 실행 시",
      command: "kubectl get apiservices v1beta1.metrics.k8s.io",
      cause: "`metrics-server` 미설치/장애 또는 신규 `Pod` 첫 수집 주기(30~60초) 미도달",
    },
    {
      symptom: "`get events` 결과 없음",
      stage: "장애 1시간 경과 후",
      command: "kubectl describe pod <pod>",
      cause: "`Event` 기본 TTL(1시간) 만료로 자동 삭제됨 — 현재 상태 필드 점검",
    },
  ],
  coreConcepts: [
    {
      title: "1. 로그 · 이벤트 장애 트리아지 우선순위",
      summary:
        "컨테이너가 떴는지에 따라 `logs`와 `events` 진입 순서를 나누면 낭비 시간이 줄어듭니다.",
      bullets: [
        "`RESTARTS >= 1`이면 현재 로그가 비어 있을 수 있으므로 `kubectl logs <pod> -c <c> --previous`부터 확인합니다.",
        "컨테이너가 아예 시작 전이면 `kubectl get events --sort-by='.lastTimestamp'`로 스케줄링·마운트 경고를 봅니다.",
        "`Event` 기본 TTL은 1시간이므로 오래된 장애는 `describe`의 현재 상태와 함께 판단하세요.",
      ],
    },
    {
      title: "2. 리소스 병목 탐지 및 최다 점유 Pod 추출",
      summary:
        "`kubectl top` 정렬 옵션과 `--no-headers`를 묶어 1위 대상을 즉시 뽑습니다.",
      bullets: [
        "`kubectl top pods -l <k>=<v> --sort-by=cpu --no-headers | head -n 1`로 최고 부하 `Pod`를 추출합니다.",
        "새로 뜬 `Pod`는 `metrics-server` 수집 주기(15~60초)가 지나야 지표가 조회됩니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "logs-and-events-triage",
      title: "멀티 컨테이너 로그 · 이전 크래시 · 이벤트 타임라인 조회",
      description:
        "실제 장애 상황에서 `Pod` 로그와 `Namespace` 이벤트를 시간순으로 좁혀 나가는 표준 명령 모음입니다.",
      language: "bash",
      highlights: [
        {
          token: "--all-containers=true --prefix",
          note: "멀티 컨테이너 로그를 `[pod/container]` 접두사로 합쳐 출력",
        },
        {
          token: "-c worker --previous",
          note: "재시작 직전에 죽은 특정 컨테이너 인스턴스의 마지막 로그 조회",
        },
        {
          token: "--sort-by='.lastTimestamp'",
          note: "이벤트를 마지막 발생 시각 오름차순으로 정렬",
        },
        {
          token: "--field-selector type=Warning",
          note: "`Normal` 이벤트를 제외하고 경고 이벤트만 실시간 필터링",
        },
      ],
      code: `# 1. 멀티 컨테이너 Pod의 모든 컨테이너 로그를 Pod/컨테이너명 접두사와 함께 확인
kubectl logs app-pod --all-containers=true --prefix

# 2. 재시작된 특정 컨테이너의 직전 종료 로그(--previous) 최근 50줄 확인
kubectl logs app-pod -c worker --previous --tail=50

# 3. 특정 라벨을 가진 여러 Pod의 최근 10분 로그에서 ERROR 줄만 필터링
kubectl logs -l app=payment --since=10m --prefix | grep -i error

# 4. 네임스페이스 이벤트를 마지막 발생 시간순으로 정렬 (최근 20건)
kubectl get events --sort-by='.lastTimestamp' | tail -n 20

# 5. 전체 네임스페이스에서 Warning 이벤트만 실시간 감시
kubectl get events -A --field-selector type=Warning -w`,
    },
    {
      id: "top-metrics-commands",
      title: "kubectl top으로 CPU/메모리 최다 점유 Pod · 컨테이너 식별",
      description:
        "`metrics-server`가 설치된 클러스터에서 리소스 병목을 찾고 1위 `Pod` 이름을 파일로 저장하는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl top nodes --sort-by=cpu",
          note: "CPU 사용률이 가장 높은 노드부터 내림차순 정렬",
        },
        {
          token: "--containers",
          note: "`Pod` 합계가 아닌 개별 컨테이너 단위 CPU/메모리 분해 출력",
        },
        {
          token: "--no-headers | head -n 1",
          note: "헤더를 빼고 1위 `Pod` 이름만 파일로 추출하는 CKAD 패턴",
        },
      ],
      code: `# 1. 노드별 CPU 사용량 내림차순 조회
kubectl top nodes --sort-by=cpu

# 2. 특정 라벨의 Pod 중 메모리 사용량이 가장 높은 순으로 조회
kubectl top pods -n prod -l tier=backend --sort-by=memory

# 3. Pod 내부 개별 컨테이너별 CPU/메모리 사용량 분해 확인
kubectl top pod multi-app -n prod --containers

# 4. 헤더 없이 CPU 1위 Pod 이름만 추출해 파일에 기록 (CKAD 빈출 패턴)
kubectl top pods -n prod -l env=dev --sort-by=cpu --no-headers | head -n 1 | awk '{print $1}' > /opt/high-cpu-pod.txt`,
    },
  ],
  examTraps: [
    {
      trap: "`kubectl top` 실행 시 `Metrics API not available` 오류가 뜨는데 문법 오류로 착각",
      reason:
        "`kubectl top`은 클러스터에 `metrics-server`가 떠 있어야 동작합니다. 새 `Pod`는 첫 수집 전 수십 초 동안 `metrics not available yet`이 뜰 수 있습니다.",
      fix: "`kubectl get apiservices v1beta1.metrics.k8s.io`와 `kube-system`의 `metrics-server` 상태를 확인하고, 새 `Pod`는 30~60초 뒤 다시 조회하세요.",
    },
    {
      trap: "멀티 컨테이너 `Pod`에서 `-c` 없이 `kubectl logs <pod>`를 실행해 실패",
      reason:
        "컨테이너나 Init 컨테이너가 2개 이상이면 `-c` 없이 어떤 컨테이너 로그를 보여줄지 결정할 수 없습니다.",
      fix: "`kubectl get pod <name> -o jsonpath='{.spec.containers[*].name}'`로 이름을 확인한 뒤 `-c <name>`을 명시하세요.",
    },
    {
      trap: "발생한 지 1시간이 넘은 장애에서 `kubectl get events` 결과가 비어 있음",
      reason:
        "`Event` 객체는 `etcd` 용량을 보호하려고 기본 TTL(1시간)이 지나면 자동 삭제됩니다.",
      fix: "테스트 중이라면 `Pod`를 다시 만들거나 `kubectl describe pod`의 현재 상태를 함께 확인하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl logs`에서 `-c`, `-p`(`--previous`), `--prefix`, `--since` 옵션을 상황에 맞게 쓸 수 있다.",
    "`kubectl get events --sort-by='.lastTimestamp'`와 `--field-selector type=Warning`으로 장애 순서를 맞출 수 있다.",
    "`metrics-server`가 `kubelet`(cAdvisor)에서 지표를 모아 `metrics.k8s.io`로 제공하는 흐름을 이해한다.",
    "`kubectl top pods --sort-by=cpu`와 `--containers`로 자원을 가장 많이 쓰는 대상을 10초 안에 찾을 수 있다.",
  ],
  officialDocs: [
    {
      label: "Logging Architecture",
      url: "https://kubernetes.io/docs/concepts/cluster-administration/logging/",
    },
    {
      label: "Resource Metrics Pipeline (metrics-server)",
      url: "https://kubernetes.io/docs/tasks/debug/debug-cluster/resource-metrics-pipeline/",
    },
    {
      label: "kubectl Reference — logs",
      url: "https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/",
    },
    {
      label: "kubectl Reference — top",
      url: "https://kubernetes.io/docs/reference/kubectl/generated/kubectl_top/",
    },
  ],
};
