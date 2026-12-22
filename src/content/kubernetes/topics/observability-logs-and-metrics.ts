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
    "Kubernetes 기본 아키텍처는 컨테이너가 표준 출력(`stdout`)과 표준 에러(`stderr`)로 내보낸 스트림을 노드 파일시스템에 저장하고, `kube-apiserver`를 경유해 `kubectl logs`로 읽는 구조를 따릅니다. 멀티 컨테이너 Pod에서는 `-c`로 대상을 콕 집어야 하고, 이미 죽어서 재시작 중인 컨테이너의 마지막 비명은 `-p(--previous)` 없이는 볼 수 없습니다. 여기에 클러스터 전체의 상태 변화 타임라인(`kubectl get events`)과 실시간 CPU/메모리 점유율(`kubectl top`, `metrics-server` 필요)을 조합하면 1분 안에 장애 지점을 좁힐 수 있습니다.",
  deepDiveConcepts: [
    {
      id: "container-logging-stream-and-kubectl-logs",
      term: "표준 출력 로그 경로와 `kubectl logs` 고급 필터링",
      englishTerm: "Container Logging Architecture & Log Retrieval",
      oneLineDef:
        "컨테이너 런타임은 컨테이너의 `stdout`/`stderr`를 노드 로컬(`/var/log/containers/`)에 기록하며, `kubectl logs`는 API 서버와 kubelet 프록시를 통해 현재·이전·멀티 컨테이너 로그를 스트리밍합니다.",
      whyItExists:
        "Pod는 언제든 다른 노드로 교체·삭제되므로 컨테이너 내부 파일(`/var/log/app.log`)에 로그를 쌓으면 장애 직후 유실됩니다. 표준 출력으로 일원화해야 `kubectl logs`와 노드 레벨 로그 수집 에이전트(DaemonSet)가 애플리케이션 수정 없이 일관되게 로그를 수집할 수 있습니다.",
      howItWorks: [
        "노드 파일 적재: 컨테이너가 `stdout`/`stderr`로 출력하면 CRI 런타임(containerd)이 JSON/CRI 포맷으로 노드의 `/var/log/pods/<ns>_<pod>_<uid>/<container>/`에 저장하고 로그 로테이션을 수행합니다.",
        "단일 vs 멀티 컨테이너 지정: 컨테이너가 1개뿐인 Pod는 `kubectl logs <pod>`만으로 조회되지만, 2개 이상(Init/Sidecar 포함)이면 `-c <container>`를 명시하거나 `--all-containers=true`를 붙이지 않으면 오류가 발생합니다.",
        "직전 크래시 로그 조회 (`-p` / `--previous`): 컨테이너가 재시작되면 새 인스턴스의 로그는 비어 있거나 초기화 로그만 찍힙니다. `--previous`는 직전에 종료된 컨테이너 인스턴스의 로그 파일을 읽어와 크래시 원인을 바로 보여줍니다.",
        "라벨·시간·줄 수 필터: `-l app=web`으로 Deployment의 여러 Pod 로그를 한 번에 조회하고(`--prefix`로 Pod/컨테이너명 병기 가능), `--since=10m`, `--tail=50`, `-f`(follow)로 필요한 구간만 추출합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "-c <container>",
          role: "멀티 컨테이너 Pod에서 특정 컨테이너(또는 Init Container) 로그 지정",
          example: "kubectl logs api-pod -c sidecar",
        },
        {
          name: "-p / --previous",
          role: "재시작 직전에 종료된 이전 컨테이너 인스턴스의 로그 출력",
          example: "kubectl logs crash-pod -c app --previous",
        },
        {
          name: "-f / --tail / --since",
          role: "실시간 스트리밍(`-f`), 마지막 N줄(`--tail`), 최근 기간(`--since=5m`) 제한",
          example: "kubectl logs web --since=10m --tail=100",
        },
        {
          name: "-l <selector> --all-containers",
          role: "라벨 셀렉터로 매칭된 여러 Pod의 모든 컨테이너 로그 일괄 조회",
          example: "kubectl logs -l app=web --all-containers --prefix",
        },
      ],
      comparison: {
        title: "`kubectl logs` 상황별 플래그 선택 가이드",
        headers: ["상황", "필수 플래그", "주의할 점"],
        rows: [
          [
            "컨테이너 2개 이상인 Pod",
            "`-c <name>` 또는 `--all-containers`",
            "미지정 시 `a container name must be specified` 에러",
          ],
          [
            "`CrashLoopBackOff` 원인 추적",
            "`-p` (`--previous`)",
            "한 번도 실행되지 않은 `ImagePullBackOff`에는 이전 로그 없음",
          ],
          [
            "Deployment 소속 다수 Pod 동시 확인",
            "`-l key=val --prefix`",
            "기본 최대 5개 Pod 동시 스트림 (`--max-log-requests`로 확장 가능)",
          ],
        ],
      },
      mentalModel:
        "`kubectl logs`는 비행기의 블랙박스 열람기입니다. 현재 기체(`logs`)만 열면 방금 재시동된 깨끗한 기록만 보일 수 있으므로, 추락 직전 기록을 보려면 반드시 직전 블랙박스(`--previous`)를 열어야 합니다.",
    },
    {
      id: "kubernetes-events-timeline",
      term: "클러스터 이벤트(`Event` 리소스)와 시간순 장애 타임라인",
      englishTerm: "Kubernetes Events & Timeline Sorting",
      oneLineDef:
        "`Event`는 스케줄링, 이미지 Pull, 볼륨 마운트, Probe 실패 등 클러스터 상태 변화를 기록하는 단기(기본 TTL 1시간) API 객체로, 시간순 정렬 시 장애 인과관계를 복원할 수 있습니다.",
      whyItExists:
        "컨테이너가 아예 뜨기 전 단계(스케줄링 실패, 이미지 풀 에러, ConfigMap 누락)에는 애플리케이션 로그가 존재하지 않습니다. 이때 `kube-scheduler`·`kubelet`·컨트롤러가 남긴 `Event`가 유일한 단서입니다.",
      howItWorks: [
        "이벤트 생성과 TTL: 각 컨트롤러와 `kubelet`이 상태 전이나 오류를 겪을 때 `events.k8s.io/v1`(또는 core `v1`) Event 객체를 생성합니다. `etcd` 비대화를 막기 위해 `kube-apiserver`의 `--event-ttl`(기본 `1h`)이 지나면 자동 만료됩니다.",
        "`describe` vs `get events`: `kubectl describe pod <name>` 하단 Events는 해당 Pod와 관련된 최근 이벤트만 필터링해 보여주며, `kubectl get events`는 네임스페이스 전체 리소스의 상호작용(예: HPA 스케일링, PVC 바인딩, Deployment 롤아웃)을 한눈에 보여줍니다.",
        "시간순 정렬과 필드 셀렉터: `kubectl get events` 기본 출력은 시간순이 아닐 수 있으므로 `--sort-by='.lastTimestamp'`(또는 `.metadata.creationTimestamp`)로 정렬하고, `--field-selector type=Warning`으로 경고 이벤트만 추립니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "--sort-by='.lastTimestamp'",
          role: "이벤트를 마지막 발생 시각 오름차순으로 정렬 (가장 최근 이벤트가 맨 아래)",
          example: "kubectl get events --sort-by='.lastTimestamp'",
        },
        {
          name: "--field-selector type=Warning",
          role: "Normal 이벤트를 제외하고 경고(Warning) 이벤트만 필터링",
          example: "kubectl get events -A --field-selector type=Warning",
        },
        {
          name: "--watch (-w)",
          role: "실시간으로 발생하는 클러스터 이벤트를 스트리밍으로 감시",
          example: "kubectl get events -w",
        },
        {
          name: "--involvedObject.name",
          role: "특정 리소스 이름과 연관된 이벤트만 서버 측에서 필터링",
          example: "kubectl get events --field-selector involvedObject.name=web",
        },
      ],
      mentalModel:
        "`kubectl logs`가 '앱 내부 일기장'이라면 `kubectl get events`는 '건물 복도 CCTV 기록'입니다. 직원이 출근해 방에 들어갔는지(`Scheduled`), 열쇠(Secret)가 없어 문 앞에서 쫓겨났는지(`FailedMount`)는 복도 CCTV에만 찍힙니다.",
    },
    {
      id: "metrics-server-and-kubectl-top",
      term: "`metrics-server` 파이프라인과 `kubectl top` 리소스 측정",
      englishTerm: "Resource Metrics Pipeline & kubectl top",
      oneLineDef:
        "`metrics-server`는 각 노드 `kubelet`의 Summary API(cAdvisor)에서 CPU·메모리 사용량을 주기적으로 수집해 `metrics.k8s.io` API로 노출하며, `kubectl top`은 이를 읽어 사용량 순위를 출력합니다.",
      whyItExists:
        "Kubernetes 기본 제어 루프는 성능/용량 시계열 DB를 내장하지 않습니다. 대신 경량 인메모리 수집기인 `metrics-server`를 통해 HPA(HorizontalPodAutoscaler)와 `kubectl top`이 즉각 참조할 수 있는 단기 메트릭 API를 제공합니다.",
      howItWorks: [
        "수집 경로: 각 노드의 `kubelet`은 내장된 cAdvisor로 컨테이너 cgroup의 실제 CPU(millicores)와 메모리(working set bytes)를 측정합니다.",
        "집계 및 API 노출: 클러스터 애드온으로 실행되는 `metrics-server`가 모든 노드의 `kubelet`에서 약 15~60초 주기로 메트릭을 스크랩하여 메모리에 보관하고, Aggregated API(`metrics.k8s.io/v1beta1`)로 `kube-apiserver`에 등록합니다.",
        "`kubectl top node / pod` 조회: `kubectl top`은 이 `metrics.k8s.io` 엔드포인트를 조회해 결과를 반환합니다. `--sort-by=cpu` 또는 `--sort-by=memory`로 과부하 대상을 즉시 찾고, `--containers`로 Pod 내 컨테이너별 사용량을 분해합니다.",
        "표시 단위와 한계: CPU는 `m`(millicore, `1000m = 1 vCPU`), 메모리는 `Mi`/`Gi`로 출력됩니다. `metrics-server`는 장기 이력을 저장하지 않으므로 과거 시계열 분석에는 Prometheus 등 별도 스택이 필요합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl top nodes",
          role: "클러스터 내 모든 노드의 CPU/메모리 사용량과 할당 대비 비율(%) 조회",
          example: "kubectl top nodes --sort-by=cpu",
        },
        {
          name: "kubectl top pods",
          role: "네임스페이스(또는 `-A`) 내 Pod별 실시간 CPU/메모리 사용량 조회",
          example: "kubectl top pods -n prod --sort-by=memory",
        },
        {
          name: "--containers",
          role: "Pod 합계가 아닌 개별 컨테이너 단위로 리소스 점유율 분해 출력",
          example: "kubectl top pod api-pod --containers",
        },
        {
          name: "-l <label-selector>",
          role: "특정 라벨을 가진 Pod들의 사용량만 필터링해 합산/비교",
          example: "kubectl top pods -l app=backend --sort-by=cpu",
        },
      ],
      comparison: {
        title: "관측 도구별 목적 및 데이터 소스 비교",
        headers: ["명령어", "데이터 출처", "핵심 활용 시나리오"],
        rows: [
          [
            "`kubectl logs`",
            "노드 `/var/log/pods` (`stdout`/`stderr`)",
            "애플리케이션 에러 스택트레이스, 요청 처리 로그 확인",
          ],
          [
            "`kubectl get events`",
            "`kube-apiserver` Event API (TTL 1시간)",
            "스케줄링·이미지 풀·볼륨 마운트·Probe 실패 인과 추적",
          ],
          [
            "`kubectl top`",
            "`metrics-server` (`metrics.k8s.io` API)",
            "CPU/메모리 최다 점유 Pod·노드 식별 (CKAD 단골 문제)",
          ],
        ],
      },
      mentalModel:
        "`metrics-server`는 각 층(노드 `kubelet`)의 계량기를 1분마다 읽어 중앙 전광판(`metrics.k8s.io`)에 띄우는 검침원입니다. 과거 1년 치 전기요금 추이(Prometheus)는 없지만, '지금 이 순간 전기를 가장 많이 먹는 방(`kubectl top pods --sort-by=cpu`)'은 1초 만에 알려줍니다.",
    },
  ],
  architectureDiagram: `  [Worker Node]
   +-------------------------------------------------------+
   | Container (PID 1)                                     |
   |   |-- stdout/stderr --> /var/log/pods/... (CRI)       |
   |   '-- cgroup usage  --> kubelet (cAdvisor Summary API)|
   +-------------+-----------------------------+-----------+
                 |                             |
        kubelet log proxy              scrape (15~60s)
                 |                             v
                 |                    +-----------------+
                 |                    | metrics-server  |
                 |                    | (in-memory API) |
                 |                    +--------+--------+
                 v                             |
  +--------------------------------------------+-----------+
  | kube-apiserver (logs / events.k8s.io / metrics.k8s.io) |
  +---+-----------------------+--------------------+-------+
      |                       |                    |
      v                       v                    v
  [kubectl logs]      [kubectl get events]    [kubectl top]
  (-c, -p, -l)        (--sort-by, Warning)    (--sort-by, --containers)`,
  coreConcepts: [
    {
      title: "1. 로그 기반 신속 진단: -c, -p, --tail 조합",
      summary:
        "실전 장애나 CKAD 문제에서 로그를 찾는 속도는 적절한 플래그 조합에 달려 있습니다.",
      bullets: [
        "멀티 컨테이너 Pod에서 특정 컨테이너만 볼 때는 `kubectl logs <pod> -c <container>`를 사용하고, 어떤 컨테이너가 에러를 냈는지 모를 때는 `--all-containers=true --prefix`로 한꺼번에 훑습니다.",
        "재시작 횟수(`RESTARTS`)가 1 이상이라면 현재 로그보다 `kubectl logs <pod> -c <container> --previous`가 결정적 단서를 담고 있을 확률이 높습니다.",
        "출력량이 너무 많을 때는 `--tail=50`이나 `--since=15m`을 붙여 터미널 버퍼가 넘치는 것을 방지합니다.",
      ],
    },
    {
      title: "2. 리소스 병목 탐지: kubectl top 실전 정렬과 파일 저장",
      summary:
        "CKAD에서는 '특정 라벨을 가진 Pod 중 CPU 사용량이 가장 높은 Pod 이름을 파일에 기록하라'는 유형이 자주 출제됩니다.",
      bullets: [
        "`kubectl top pods -l <key>=<val> --sort-by=cpu` 또는 `--sort-by=memory`로 내림차순 정렬된 결과를 확인합니다.",
        "방금 생성한 Pod는 `metrics-server` 스크랩 주기(약 15~60초)가 지나기 전까지 `error: metrics not available yet`을 반환할 수 있습니다. 잠시 기다린 뒤 재조회해야 합니다.",
        "헤더를 제외하고 상위 1개 이름만 깔끔하게 뽑으려면 `--no-headers | head -n 1 | awk '{print $1}'` 파이프라인을 활용할 수 있습니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "logs-and-events-triage",
      title: "멀티 컨테이너 로그 · 이전 크래시 · 이벤트 타임라인 조회",
      description:
        "실제 장애 상황에서 Pod 로그와 네임스페이스 이벤트를 동시에 좁혀 나가는 표준 명령 모음입니다.",
      language: "bash",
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
        "`metrics-server`가 설치된 클러스터에서 리소스 병목을 찾고 결과를 파일로 추출하는 명령입니다.",
      language: "bash",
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
      trap: "`kubectl top` 실행 시 `Metrics API not available` 오류가 뜨는데 명령 문법 오류로 착각",
      reason:
        "`kubectl top`은 클러스터에 `metrics-server`가 실행 중이어야 동작합니다. 또한 방금 띄운 Pod는 첫 스크랩 전까지 수십 초간 `metrics not available yet`이 발생할 수 있습니다.",
      fix: "`kubectl get apiservices v1beta1.metrics.k8s.io`와 `kube-system` 네임스페이스의 `metrics-server` Pod 상태를 확인하고, 새 Pod는 30~60초 대기 후 다시 조회하세요.",
    },
    {
      trap: "멀티 컨테이너 Pod에서 `-c` 없이 `kubectl logs <pod>`를 실행해 실패",
      reason:
        "Pod에 일반 컨테이너가 2개 이상이거나 Init 컨테이너가 함께 있을 때 기본 지정 없이 `logs`를 호출하면 대상을 결정할 수 없습니다.",
      fix: "`kubectl get pod <name> -o jsonpath='{.spec.containers[*].name}'` 또는 `describe`로 컨테이너 이름을 확인한 뒤 `-c <name>`을 명시하세요.",
    },
    {
      trap: "이벤트가 1시간 이상 지난 장애에서 `kubectl get events`가 비어 있음",
      reason:
        "Kubernetes의 `Event` 객체는 `etcd` 용량 보호를 위해 기본 TTL(1시간)이 지나면 자동 삭제됩니다.",
      fix: "장기 보관이 필요한 환경에서는 이벤트 익스포터/로그 수집기를 연동해야 하며, 테스트 중 재현이 필요하면 Pod를 재생성하거나 `describe` 상태를 함께 점검하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl logs`에서 `-c`(컨테이너 지정), `-p`(직전 크래시 로그), `--prefix`, `--since` 옵션을 상황에 맞게 쓸 수 있다.",
    "`kubectl get events --sort-by='.lastTimestamp'`와 `--field-selector type=Warning`으로 장애 순서를 재구성할 수 있다.",
    "`metrics-server`가 `kubelet`(cAdvisor)에서 메트릭을 수집해 `metrics.k8s.io` API로 제공하는 흐름을 이해한다.",
    "`kubectl top pods --sort-by=cpu` 및 `--containers`로 리소스 최다 점유 대상을 10초 안에 찾을 수 있다.",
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
