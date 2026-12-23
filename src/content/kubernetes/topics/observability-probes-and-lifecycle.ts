import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "observability-probes-and-lifecycle",
  sectionId: "observability",
  title: "Readiness · Liveness · Startup Probe 설계와 장애 복구",
  subtitle:
    "트래픽 유입 제어(Readiness), 교착 복구(Liveness), 느린 기동 보호(Startup)의 실행 수명주기와 임계치 튜닝 기준",
  updatedAt: "2026-12-22",
  estimatedMinutes: 11,
  preWatchSummary:
    "컨테이너가 `Running` 상태라고 해서 곧바로 요청을 처리할 수 있는 것은 아닙니다. 반대로 앱이 데드락으로 멈춰도 프로세스(PID 1)만 살아 있으면 `kubelet`은 재시작하지 않습니다. 그래서 `kubelet`은 세 가지 Probe를 나누어 씁니다. `startupProbe`는 앱이 뜨는 동안 다른 검사를 잠시 미루고, `readinessProbe`는 실패 시 `Service` 엔드포인트에서 빼서 트래픽만 막으며, `livenessProbe`는 실패 시 컨테이너를 직접 재시작합니다.",
  summaryPoints: [
    {
      label: "역할 분리",
      text: "`startupProbe`는 긴 부팅 보호, `readinessProbe`는 `Service` 트래픽 차단, `livenessProbe`는 교착 컨테이너 재시작을 맡습니다.",
    },
    {
      label: "판정 핸들러",
      text: "`httpGet`(`200~399`), `tcpSocket`(소켓), `exec`(종료 코드 `0`), `grpc`(`SERVING`) 중 앱 성격에 맞게 선택합니다.",
    },
    {
      label: "실전 포인트",
      text: "`Readiness` 실패는 `Running` 상태에서 `READY 0/1`로 보이므로 `describe` `Events`와 `endpointslices`로 확인합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "probe-triad-lifecycle",
      term: "Startup · Readiness · Liveness Probe의 책임 분리와 실행 순서",
      englishTerm: "Container Probes & Kubelet Lifecycle",
      oneLineDef:
        "`startupProbe`는 초기화를 보호하고, `readinessProbe`는 `Service` 트래픽 연결을 제어하며, `livenessProbe`는 컨테이너 재시작을 결정합니다.",
      whyItExists:
        "초기화가 긴 앱에 짧은 `livenessProbe`만 걸면 뜨기도 전에 계속 재시작됩니다. 반대로 일시 과부하에 재시작까지 걸면 장애가 커지므로 기동·트래픽·복구 책임을 분리해야 합니다.",
      howItWorks: [
        "Startup 선행 보호 (kubelet): `startupProbe`가 1회 성공할 때까지 `readinessProbe`와 `livenessProbe`는 대기합니다.",
        "기동 실패 처리 (kubelet): 제한 시간 안에 `startupProbe`가 통과하지 못하면 `kubelet`이 컨테이너를 재시작합니다.",
        "Readiness 트래픽 차단 (EndpointSlice): 기동 후 `readinessProbe`가 실패하면 재시작 없이 `Service` 엔드포인트에서만 제외됩니다.",
        "Liveness 강제 복구 (kubelet): `livenessProbe`가 연속 실패하면 `SIGTERM` 후 유예 시간이 지나 `SIGKILL`로 재시작합니다.",
      ],
      comparison: {
        title: "3대 Probe 실패 시 동작 및 용도 비교",
        headers: ["Probe 종류", "실패 한계 도달 시 kubelet 동작", "적합한 점검 대상"],
        rows: [
          [
            "`startupProbe`",
            "컨테이너 종료 후 재시작 (`restartPolicy` 준수)",
            "초기 데이터 로드, 레거시/JVM 긴 부팅 구간 보호",
          ],
          [
            "`readinessProbe`",
            "재시작 안 함 · `Pod` `Ready=False` · `Service` 제외",
            "워밍업 미완료, 연결 풀 고갈, 일시적 과부하 차단",
          ],
          [
            "`livenessProbe`",
            "컨테이너 종료 후 재시작 (`RESTARTS` 증가)",
            "무한 루프, 데드락, 복구 불가능한 스레드 정지",
          ],
        ],
      },
      mentalModel:
        "`startupProbe`는 주방 재료 손질이 끝날 때까지 손님과 점검을 미루는 개점 준비 시간입니다. `readinessProbe`는 만석 시 거는 준비중 팻말, `livenessProbe`는 주방 마비 시 내리는 비상 전원 리셋입니다.",
    },
    {
      id: "probe-handler-mechanisms",
      term: "Probe 4대 핸들러 (`httpGet` · `tcpSocket` · `exec` · `grpc`)",
      englishTerm: "Probe Handlers & Health Check Mechanics",
      oneLineDef:
        "`kubelet`은 `httpGet`(응답 코드), `tcpSocket`(소켓 연결), `exec`(종료 코드), `grpc`(Health 프로토콜) 중 하나로 컨테이너 상태를 확인합니다.",
      whyItExists:
        "웹 서버, DB, CLI 워커, gRPC 서버는 상태를 확인하는 수단이 다릅니다. 워크로드에 맞는 프로토콜을 고르지 못하면 앱에 불필요한 HTTP 서버를 넣거나 과도한 프로세스 생성 부하를 유발합니다.",
      howItWorks: [
        "httpGet 확인 (kubelet): `kubelet`이 `Pod` IP의 지정 경로로 GET을 보내 `200~399` 응답이면 성공으로 판정합니다.",
        "tcpSocket 확인 (kubelet): 지정 포트로 TCP 핸드셰이크를 시도해 소켓이 열리면 바로 연결을 닫고 성공 처리합니다.",
        "exec 확인 (CRI): 매 주기 컨테이너 안에서 새 프로세스로 명령을 띄워 종료 코드 `0` 여부를 검사합니다.",
        "grpc 확인 (kubelet): 앱이 표준 `grpc.health.v1.Health`를 구현한 경우 `SERVING` 상태를 조회합니다.",
      ],
      comparison: {
        title: "Probe 핸들러별 판정 기준 및 핵심 필드 비교",
        headers: ["핸들러 (핵심 필드)", "성공 판정 조건", "주의점 / 적합한 워크로드"],
        rows: [
          [
            "`httpGet` (`path`, `port`, `scheme`)",
            "HTTP 상태 코드 `200 <= code < 400`",
            "리다이렉트(3xx)도 성공 처리 · REST API/웹 앱 표준",
          ],
          [
            "`tcpSocket` (`port`)",
            "지정 포트로 TCP 핸드셰이크 성공",
            "포트만 열려도 성공해 앱 교착은 못 잡음 · DB/캐시",
          ],
          [
            "`exec` (`command`)",
            "커맨드 종료 코드 `0`",
            "매 주기 프로세스 생성 비용 · 파일 유무/CLI 점검",
          ],
          [
            "`grpc` (`port`, `service`)",
            "gRPC `HealthCheckResponse` `SERVING`",
            "표준 `grpc.health.v1.Health` 구현 필요 · gRPC 서버",
          ],
        ],
      },
      mentalModel:
        "`httpGet`은 안내데스크 전화 확인, `tcpSocket`은 현관문이 열려 있는지만 두드려 보기, `exec`는 직원을 보내 서류 유무를 직접 확인하게 하는 방식입니다.",
    },
    {
      id: "probe-timing-and-threshold-tuning",
      term: "Probe 타이밍 파라미터와 연쇄 장애 방지 튜닝",
      englishTerm: "Probe Timing Parameters & Threshold Calculation",
      oneLineDef:
        "5개 타이밍 필드의 기본값과 제약 규칙을 이해해야 오탐 재시작과 클러스터 전체 연쇄 장애를 막을 수 있습니다.",
      whyItExists:
        "기본 `timeoutSeconds: 1` 상태에서 `/healthz`가 외부 DB까지 조회하면 부하 시 전체 `Pod`가 동시에 재시작하는 연쇄 장애가 터집니다. 임계치와 제약 규칙을 모르면 오탐 재시작이나 스키마 거부를 겪습니다.",
      howItWorks: [
        "초기 대기·주기 실행 (kubelet): `initialDelaySeconds`가 지난 뒤 `periodSeconds` 간격으로 Probe를 실행합니다.",
        "실패 누적 확정 (Probe Timer): 응답 지연 `timeoutSeconds` 초과나 오류가 `failureThreshold`회 연속 쌓이면 실패로 확정합니다.",
        "정상 복귀 전환 (kubelet): 실패 후 `successThreshold`회 연속 통과하면 정상 상태로 돌아옵니다(Liveness는 `1` 고정).",
      ],
      keyFieldsOrFlags: [
        {
          name: "readinessProbe.initialDelaySeconds",
          role: "컨테이너 시작 후 첫 Probe를 보내기 전 기다리는 시간(초, 기본 `0`)입니다.",
          example: "initialDelaySeconds: 15",
        },
        {
          name: "readinessProbe.periodSeconds",
          role: "Probe를 반복 실행하는 간격(초, 기본 `10`, 최솟값 `1`)입니다.",
          example: "periodSeconds: 5",
        },
        {
          name: "readinessProbe.timeoutSeconds",
          role: "단일 Probe 응답을 기다리는 제한 시간(초, 기본 `1`, 최솟값 `1`)입니다.",
          example: "timeoutSeconds: 3",
        },
        {
          name: "livenessProbe.failureThreshold",
          role: "실패로 확정하기 전까지 허용하는 연속 실패 횟수(기본 `3`, 최솟값 `1`)입니다.",
          example: "failureThreshold: 3",
        },
        {
          name: "readinessProbe.successThreshold",
          role: "정상 복귀로 인정할 연속 성공 횟수입니다(`liveness`/`startup`은 `1` 고정).",
          example: "successThreshold: 2",
        },
      ],
      mentalModel:
        "`initialDelaySeconds`는 알람 전 유예 시간, `periodSeconds`는 초인종 간격, `timeoutSeconds`는 기다리는 인내심, `failureThreshold`는 부재중 확정 횟수입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Start["컨테이너 시작"] --> Startup{"startupProbe<br/>성공 여부"}
  Startup -->|"실패 횟수 초과"| Kill1["컨테이너 재시작<br/>기동 실패"]
  Startup -->|"1회 성공 또는 미설정"| Readiness["readinessProbe<br/>주기적 점검"]
  Startup -->|"1회 성공 또는 미설정"| Liveness["livenessProbe<br/>주기적 점검"]
  Readiness -->|"성공"| ReadyOn["Ready: True<br/>Service 트래픽 유입"]
  Readiness -->|"실패"| ReadyOff["Ready: False<br/>엔드포인트 제외 · 재시작 안 함"]
  Liveness -->|"실패 횟수 초과"| Kill2["컨테이너 강제 재시작<br/>SIGTERM 후 SIGKILL"]
  class ReadyOn,Readiness accent
  class Kill1,ReadyOff,Kill2 warn`,
  diagramCaption:
    "startupProbe가 통과한 뒤에야 readinessProbe(트래픽 제어)와 livenessProbe(재시작 제어)가 각각 독립적으로 실행되는 흐름입니다.",
  triageTable: [
    {
      symptom: "`Running` · `READY 0/1`",
      stage: "Readiness 실패",
      command: "kubectl describe pod <name>",
      cause: "`Readiness probe failed` 이벤트 — 워밍업·연결 풀 미준비로 `Service` 제외",
    },
    {
      symptom: "`RESTARTS` 지속 증가",
      stage: "Liveness 실패",
      command: "kubectl describe pod <name>",
      cause: "`Liveness probe failed` 후 `Killing` — 데드락 또는 외부 DB 조회를 Liveness에 결합",
    },
    {
      symptom: "기동 완료 전 재시작 반복",
      stage: "Startup 보호 부족",
      command: "kubectl get pod <name> -o yaml",
      cause: "`startupProbe` 없이 짧은 `livenessProbe` 설정 — 초기 로딩 시간 초과",
    },
    {
      symptom: "`exec` Probe 무조건 실패",
      stage: "Probe 명령 실행",
      command: "kubectl explain pod.spec.containers.readinessProbe",
      cause: "셸 연산자(`&&`, `|`)를 `/bin/sh -c` 없이 `command` 배열에 직접 기재",
    },
  ],
  coreConcepts: [
    {
      title: "1. Readiness vs Liveness 분리 설계 3원칙",
      summary:
        "두 Probe에 외부 DB 조회까지 동일하게 넣으면 일시 장애가 전체 `Pod` 재시작 루프로 번집니다.",
      bullets: [
        "`livenessProbe`는 프로세스 자체 생존만 확인하고, DB·캐시 연결 상태는 `readinessProbe`로 분리하세요.",
        "무중단 롤링 업데이트를 보장하려면 새 `Pod` 준비 여부를 알리는 `readinessProbe`가 필수입니다.",
        "긴 부팅 보호는 `initialDelaySeconds`를 키우기보다 `startupProbe`로 떼어 내야 빠른 실패 복구가 가능합니다.",
      ],
    },
    {
      title: "2. Probe YAML 작성·검증 실전 포인트",
      summary:
        "컨테이너 스펙 위치와 실패 시 `READY` 상태 변화 확인법을 바로 짚어야 합니다.",
      bullets: [
        "Probe는 `Pod` `spec`이 아니라 `spec.containers[*]` 아래에 선언하며, `exec` 셸 연산자는 `/bin/sh -c`로 감쌉니다.",
        "`readinessProbe` 실패 시 `STATUS`는 `Running`으로 유지되고 `READY`만 `0/1`이 되므로 `describe`와 `endpointslices`를 함께 봅니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "probes-combined-pod",
      title: "Startup · Readiness · Liveness 3종 조합 실전 Pod 매니페스트",
      description:
        "초기 기동은 `startupProbe`로 최대 60초 보호하고, 이후 트래픽 차단(`readinessProbe`)과 프로세스 복구(`livenessProbe`)를 따로 운영하는 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "startupProbe:",
          note: "성공 전까지 `readiness`/`liveness` 검사를 대기시키는 부팅 보호막",
        },
        {
          token: "periodSeconds: 5 / failureThreshold: 12",
          note: "최대 60초(`5 * 12`) 동안 초기 기동 완료를 유예",
        },
        {
          token: "readinessProbe:",
          note: "실패 시 컨테이너를 죽이지 않고 `Service` 엔드포인트에서만 제거",
        },
        {
          token: "livenessProbe:",
          note: "연속 실패 시 컨테이너를 종료·재시작해 교착 상태 복구",
        },
      ],
      code: `apiVersion: v1
kind: Pod
metadata:
  name: api-server
  labels:
    app: api-server
spec:
  terminationGracePeriodSeconds: 30
  containers:
    - name: api
      image: nginx:1.27
      ports:
        - containerPort: 80
      startupProbe:
        httpGet:
          path: /
          port: 80
        periodSeconds: 5
        failureThreshold: 12   # 최대 5 * 12 = 60초 대기
      readinessProbe:
        httpGet:
          path: /
          port: 80
        initialDelaySeconds: 2
        periodSeconds: 5
        timeoutSeconds: 2
        successThreshold: 1
        failureThreshold: 3
      livenessProbe:
        tcpSocket:
          port: 80
        periodSeconds: 10
        timeoutSeconds: 2
        failureThreshold: 3`,
    },
    {
      id: "probe-exec-and-verify",
      title: "exec 기반 Readiness Probe 및 엔드포인트 격리 확인",
      description:
        "파일 유무로 Readiness를 전환하는 `exec` Probe를 배포한 뒤, `kubectl describe`로 트래픽 차단 이벤트를 확인하는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "exec: command:",
          note: "컨테이너 내부 명령의 종료 코드 `0` 여부로 Readiness 판정",
        },
        {
          token: "kubectl get pod ... -w",
          note: "30초 뒤 `STATUS=Running` 유지 및 `READY 0/1` 전환 실시간 관찰",
        },
        {
          token: "kubectl describe pod ... Events:",
          note: "`Readiness probe failed` 이벤트 원인 메시지 직접 확인",
        },
      ],
      code: `# 1. /tmp/healthy 파일 존재 여부로 Readiness를 판정하는 Pod 생성
cat <<'EOF' | kubectl apply -f -
apiVersion: v1
kind: Pod
metadata:
  name: worker-probe
  labels:
    app: worker-probe
spec:
  containers:
    - name: worker
      image: busybox:1.36
      args: ["/bin/sh", "-c", "touch /tmp/healthy; sleep 30; rm -f /tmp/healthy; sleep 600"]
      readinessProbe:
        exec:
          command: ["test", "-f", "/tmp/healthy"]
        initialDelaySeconds: 3
        periodSeconds: 5
        failureThreshold: 2
EOF

# 2. Pod가 Running이어도 30초 후 READY가 0/1로 바뀌는지 관찰
kubectl get pod worker-probe -w

# 3. Probe 실패 이벤트 및 원인 확인
kubectl describe pod worker-probe | grep -A 10 "Events:"`,
    },
  ],
  examTraps: [
    {
      trap: "`livenessProbe`나 `startupProbe`에 `successThreshold: 2`를 넣어 매니페스트 적용 오류 발생",
      reason:
        "Kubernetes API 스펙상 `livenessProbe`와 `startupProbe`의 `successThreshold`는 `1`만 허용합니다. `2` 이상은 `readinessProbe`에서만 쓸 수 있습니다.",
      fix: "Liveness와 Startup Probe에서는 `successThreshold`를 빼거나 `1`로 유지하세요.",
    },
    {
      trap: "`exec` Probe의 `command`에 셸 파이프(`|`)나 `&&`를 그대로 적어 동작하지 않음",
      reason:
        "`exec` 배열은 셸을 거치지 않고 바이너리를 직접 실행하므로 셸 연산자가 해석되지 않습니다.",
      fix: "셸 문법이 필요하면 `command: [\"/bin/sh\", \"-c\", \"test -f /tmp/ready && pgrep app\"]` 형태로 적으세요.",
    },
    {
      trap: "Probe를 `spec` 바로 아래에 들여써 `unknown field` 스키마 오류 발생",
      reason:
        "Probe는 `Pod` 단위 속성이 아니라 각 컨테이너별 상태를 재므로 `spec.containers[*]` 안에 들어가야 합니다.",
      fix: "위치가 헷갈리면 `kubectl explain pod.spec.containers.readinessProbe`로 확인하세요.",
    },
    {
      trap: "`readinessProbe` 실패 시 `STATUS`가 `Running`인데도 `READY 0/1`인 상태를 놓쳐 원인을 못 찾음",
      reason:
        "Readiness 실패 때는 컨테이너가 죽지 않으므로 `STATUS` 열은 여전히 `Running`으로 보입니다.",
      fix: "연결이 안 될 때는 `READY` 열(`0/1`)과 `kubectl describe pod`의 `Readiness probe failed` 이벤트를 함께 보세요.",
    },
  ],
  watchChecklist: [
    "`readinessProbe` 실패(트래픽 제거, 재시작 없음)와 `livenessProbe` 실패(컨테이너 재시작)의 차이를 설명할 수 있다.",
    "`startupProbe`가 성공하기 전까지 `readinessProbe`와 `livenessProbe`가 실행되지 않음을 이해한다.",
    "`httpGet`(`200~399`), `tcpSocket`, `exec`(`exit 0`), `grpc` 4가지 핸들러의 성공 조건을 구분할 수 있다.",
    "`periodSeconds`, `timeoutSeconds`, `failureThreshold`, `successThreshold`의 기본값과 제약을 안다.",
    "`kubectl describe pod`와 `kubectl get endpointslices`로 Probe 실패와 트래픽 제외를 검증할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Configure Liveness, Readiness and Startup Probes",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/",
    },
    {
      label: "Pod Lifecycle — Container Probes",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#container-probes",
    },
    {
      label: "API Reference — Probe v1 core",
      url: "https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#probe-v1-core",
    },
  ],
};
