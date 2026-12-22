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
    "Kubernetes에서 컨테이너 프로세스가 살아 있다고(Running) 해서 곧바로 HTTP 요청을 처리할 준비가 되었다는 뜻은 아닙니다. 반대로 프로세스가 메모리 릭이나 데드락으로 멈췄는데 PID 1만 살아 있다면 kubelet은 재시작하지 않습니다. 그래서 kubelet은 세 가지 Probe를 분리해 관리합니다. `startupProbe`는 느리게 뜨는 앱이 초기화 도중 죽지 않도록 Liveness/Readiness를 잠깐 유예하고, `readinessProbe`는 실패 시 컨테이너를 재시작하지 않고 Service의 EndpointSlice에서 IP만 빼서 트래픽을 차단하며, `livenessProbe`는 실패 시 컨테이너를 실제로 재시작합니다. '재시작(Liveness) vs 트래픽 제거(Readiness)'의 경계를 구분하는 것이 이 토픽의 전부입니다.",
  deepDiveConcepts: [
    {
      id: "probe-triad-lifecycle",
      term: "Startup · Readiness · Liveness Probe의 책임 분리와 실행 순서",
      englishTerm: "Container Probes & Kubelet Lifecycle",
      oneLineDef:
        "`startupProbe`는 기동 완료 전까지 다른 Probe를 비활성화하고, `readinessProbe`는 Service 엔드포인트 편입 여부를, `livenessProbe`는 컨테이너 재시작 여부를 각각 독립적으로 결정합니다.",
      whyItExists:
        "초기화 시간이 긴 애플리케이션(예: JVM 워밍업, 대용량 캐시 로드)에 짧은 `livenessProbe`만 두면 앱이 뜨기도 전에 재시작 루프에 빠집니다. 반대로 일시적인 다운스트림 DB 지연이나 백프레셔로 트래픽만 잠시 막아야 할 때 Liveness로 재시작해 버리면 장애가 증폭됩니다. 세 Probe를 분리하면 기동 보호, 트래픽 차단, 교착 복구를 서로 충돌 없이 조합할 수 있습니다.",
      howItWorks: [
        "기동 직후 (`startupProbe` 우선 단계): 컨테이너에 `startupProbe`가 정의되어 있으면 `kubelet`은 이 Probe가 1회 성공(`successThreshold: 1` 고정)할 때까지 `livenessProbe`와 `readinessProbe`를 전혀 실행하지 않습니다.",
        "`startupProbe` 실패 한계 초과: `initialDelaySeconds + periodSeconds * failureThreshold` 시간 내에 성공하지 못하면 `kubelet`이 `restartPolicy`에 따라 컨테이너를 종료·재시작합니다.",
        "정상 전환 후 (`readinessProbe` 주기 실행): `startupProbe` 통과(또는 미정의) 후 `readinessProbe`가 실패하면 Pod의 `Ready` Condition이 `False`가 되고, EndpointSlice 컨트롤러가 해당 Pod IP를 Service의 `ready` 엔드포인트에서 제거해 신규 트래픽 유입을 멈춥니다. 컨테이너는 재시작되지 않습니다.",
        "교착 감지 (`livenessProbe` 주기 실행): `livenessProbe`가 `failureThreshold`회 연속 실패하면 `kubelet`은 컨테이너에 SIGTERM(이후 `terminationGracePeriodSeconds` 경과 시 SIGKILL)을 보내 종료하고 재시작합니다.",
        "독립 실행 원칙: `startupProbe`가 성공한 이후에는 `readinessProbe`와 `livenessProbe`가 서로를 차단하지 않고 각자의 `periodSeconds` 주기로 독립 실행됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "startupProbe",
          role: "느리게 시작되는 컨테이너의 초기화를 보호 (성공 전까지 Liveness/Readiness 비활성)",
          example: "failureThreshold: 30, periodSeconds: 10 (최대 300초 대기)",
        },
        {
          name: "readinessProbe",
          role: "요청 수신 가능 여부 판정 — 실패 시 Pod Ready=False 및 Service 트래픽 차단",
          example: "httpGet: { path: /readyz, port: 8080 }",
        },
        {
          name: "livenessProbe",
          role: "프로세스 정상 동작 여부 판정 — 실패 시 컨테이너 강제 재시작",
          example: "httpGet: { path: /healthz, port: 8080 }",
        },
        {
          name: "terminationGracePeriodSeconds",
          role: "Liveness 실패 또는 Pod 삭제 시 SIGTERM 후 SIGKILL까지 기다리는 유예 시간(기본 30초)",
          example: "spec.terminationGracePeriodSeconds: 30",
        },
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
            "재시작 안 함 · Pod `Ready=False` · Service 엔드포인트 제외",
            "워밍업 미완료, 연결 풀 고갈, 일시적 과부하 차단",
          ],
          [
            "`livenessProbe`",
            "컨테이너 종료 후 재시작 (재시작 횟수 `RESTARTS` 증가)",
            "무한 루프, 데드락, 복구 불가능한 내부 스레드 정지",
          ],
        ],
      },
      mentalModel:
        "식당 영업으로 비유하면 `startupProbe`는 '주방 불 켜고 재료 손질 끝날 때까지 손님·위생점검을 잠시 미루는 개점 준비 시간', `readinessProbe`는 '홀 만석 시 문 앞에 잠깐 거는 준비중 팻말(가게를 부수진 않음)', `livenessProbe`는 '주방이 완전히 마비됐을 때 전원을 내렸다가 다시 켜는 비상 리셋 버튼'입니다.",
    },
    {
      id: "probe-handler-mechanisms",
      term: "Probe 4대 핸들러 (`httpGet` · `tcpSocket` · `exec` · `grpc`)",
      englishTerm: "Probe Handlers & Health Check Mechanics",
      oneLineDef:
        "kubelet은 컨테이너 내부 또는 네트워크 소켓을 대상으로 HTTP 응답 코드(`httpGet`), TCP 3-way 핸드셰이크(`tcpSocket`), 명령 종료 코드(`exec`), gRPC Health Checking(`grpc`) 중 하나를 호출해 성공 여부를 판정합니다.",
      whyItExists:
        "웹 서버, 데이터베이스/메시지 브로커, CLI 워커, gRPC 마이크로서비스는 각자 노출하는 헬스 인터페이스가 다릅니다. 앱에 불필요한 HTTP 서버를 억지로 넣지 않고도 워크로드 특성에 맞는 최소 비용 프로토콜로 상태를 검사할 수 있어야 합니다.",
      howItWorks: [
        "`httpGet`: `kubelet`이 Pod IP의 지정 `port`와 `path`로 HTTP GET 요청을 보냅니다. 응답 상태 코드가 `200` 이상 `400` 미만(`2xx`/`3xx`)이면 성공, 그 외(`4xx`/`5xx`)나 타임아웃이면 실패로 간주합니다.",
        "`tcpSocket`: `kubelet`이 지정 `port`로 TCP 연결(SYN/SYN-ACK/ACK)을 시도합니다. 소켓이 열려 연결되면 성공이며 즉시 닫습니다. HTTP 엔드포인트가 없는 Redis·PostgreSQL·MQ 등에 주로 씁니다.",
        "`exec`: `kubelet`이 컨테이너 네임스페이스 내부에서 지정 커맨드(`command: [...]`)를 실행합니다. exit code가 `0`이면 성공, `0`이 아니면 실패입니다. 매 주기마다 새 프로세스를 fork하므로 비용이 가장 큽니다.",
        "`grpc`: Kubernetes 1.24 베타 / 1.27 정식(GA) 기능으로, 컨테이너가 표준 gRPC Health Checking Protocol(`grpc.health.v1.Health`)을 구현했을 때 `port`와 선택적 `service` 이름으로 헬스 상태를 조회합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "httpGet.httpHeaders",
          role: "HTTP Probe 요청 시 Host 헤더나 인증/커스텀 헤더를 함께 전송",
          example: "httpHeaders: [{ name: Custom-Header, value: Awesome }]",
        },
        {
          name: "httpGet.scheme",
          role: "HTTP 또는 HTTPS 지정 (기본값 HTTP, HTTPS 시 인증서 검증은 생략됨)",
          example: "scheme: HTTP | HTTPS",
        },
        {
          name: "tcpSocket.port",
          role: "TCP 연결을 확인할 컨테이너 포트 번호 또는 이름",
          example: "port: 6379",
        },
        {
          name: "exec.command",
          role: "컨테이너 내부에서 실행할 명령 배열 (셸 기능 필요 시 `/bin/sh -c` 명시)",
          example: 'command: ["cat", "/tmp/healthy"]',
        },
        {
          name: "grpc.port / service",
          role: "gRPC Health Checking 서비스 포트 및 선택적 서비스명",
          example: "port: 50051, service: liveness",
        },
      ],
      comparison: {
        title: "Probe 핸들러별 판정 기준 및 오버헤드 비교",
        headers: ["핸들러", "성공 판정 조건", "주의점 / 적합한 워크로드"],
        rows: [
          [
            "`httpGet`",
            "HTTP Status `200 <= code < 400`",
            "리다이렉트(3xx)도 성공 처리됨 · REST API/웹 앱 표준",
          ],
          [
            "`tcpSocket`",
            "지정 포트로 TCP 핸드셰이크 성공",
            "포트만 열려도 성공하므로 앱 내부 교착은 못 잡음 · DB/캐시",
          ],
          [
            "`exec`",
            "커맨드 종료 코드 `0`",
            "매 주기 프로세스 생성 비용 · 파일 존재 확인, 로컬 CLI 점검",
          ],
          [
            "`grpc`",
            "gRPC HealthCheckResponse `SERVING`",
            "표준 `grpc.health.v1.Health` 구현 필요 · gRPC 서버",
          ],
        ],
      },
      mentalModel:
        "`httpGet`은 '로비 안내데스크에 안부 전화 걸어 정상 응답 코드(200~399) 확인하기', `tcpSocket`은 '건물 현관문이 잠겨 있지 않은지만 두드려 보기', `exec`는 '건물 안에 직원을 직접 보내서 특정 서류(`/tmp/healthy`)가 있는지 보고 오게 하기'와 같습니다.",
    },
    {
      id: "probe-timing-and-threshold-tuning",
      term: "Probe 타이밍 파라미터와 Cascade 장애 방지 튜닝",
      englishTerm: "Probe Timing Parameters & Threshold Calculation",
      oneLineDef:
        "5개 타이밍 필드(`initialDelaySeconds`, `periodSeconds`, `timeoutSeconds`, `successThreshold`, `failureThreshold`)의 기본값과 제약 규칙을 이해해야 오탐 재시작과 연쇄 장애를 막을 수 있습니다.",
      whyItExists:
        "기본 `timeoutSeconds: 1`과 `failureThreshold: 3`을 그대로 둔 채 무거운 `/healthz` 엔드포인트에서 외부 DB까지 조회하면, 트래픽 급증 시 응답이 1초를 넘겨 모든 Pod가 동시에 `livenessProbe` 실패로 재시작하는 연쇄 장애(Cascading Failure)가 발생합니다.",
      howItWorks: [
        "기본값 숙지: 모든 Probe는 미지정 시 `initialDelaySeconds: 0`, `periodSeconds: 10`, `timeoutSeconds: 1`, `successThreshold: 1`, `failureThreshold: 3`이 적용됩니다.",
        "Liveness/Startup `successThreshold` 제약: `livenessProbe`와 `startupProbe`에서는 `successThreshold`가 반드시 `1`이어야 합니다. `2` 이상을 설정하면 API 서버 스키마 검증에서 거부됩니다(`readinessProbe`만 `1` 이상 설정 가능).",
        "최대 기동 허용 시간 계산: `startupProbe` 사용 시 `initialDelaySeconds + (periodSeconds * failureThreshold)` 안에 최소 1번 성공해야 재시작을 피합니다. 예를 들어 `periodSeconds: 10, failureThreshold: 30`이면 최대 300초를 보장합니다.",
        "연쇄 장애 방지 설계: `livenessProbe` 엔드포인트는 외부 DB·외부 API 의존성을 제외하고 프로세스 자체의 생존성(self-contained check)만 확인해야 합니다. 외부 의존성 체크가 필요하면 `readinessProbe`에 분리해 일시 차단만 일어나도록 설계합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "initialDelaySeconds",
          role: "컨테이너 시작 후 첫 Probe를 보내기 전 대기 시간(초, 기본 `0`)",
          example: "initialDelaySeconds: 15",
        },
        {
          name: "periodSeconds",
          role: "Probe 실행 간격(초, 기본 `10`, 최솟값 `1`)",
          example: "periodSeconds: 5",
        },
        {
          name: "timeoutSeconds",
          role: "단일 Probe 응답 대기 제한 시간(초, 기본 `1`, 최솟값 `1`)",
          example: "timeoutSeconds: 3",
        },
        {
          name: "failureThreshold",
          role: "실패 확정까지 연속 실패 횟수(기본 `3`, 최솟값 `1`)",
          example: "failureThreshold: 3",
        },
        {
          name: "successThreshold",
          role: "실패 상태에서 정상 복귀로 인정할 연속 성공 횟수(기본 `1`, Liveness/Startup은 `1` 고정)",
          example: "successThreshold: 2 (readinessProbe 전용)",
        },
      ],
      mentalModel:
        "`initialDelaySeconds`는 '알람 켜기 전 유예 시간', `periodSeconds`는 '초인종 누르는 간격', `timeoutSeconds`는 '문 열릴 때까지 기다리는 인내심', `failureThreshold`는 '몇 번 연속 대답 없으면 부재중 처리할지'입니다. Liveness는 한 번만 정상 대답해도 살아난 것이므로 `successThreshold`가 1로 고정됩니다.",
    },
  ],
  architectureDiagram: `  [Container Start]
          |
          v
  +---------------------------+    실패 >= failureThreshold
  |      startupProbe?        |-----------------------------> [Kill & Restart]
  | (성공 전까지 타 Probe 정지) |
  +-------------+-------------+
                | 1회 성공 (또는 미설정)
                v
     +----------+----------+
     |   병렬 독립 실행     |
     v                     v
  +--------------------+  +--------------------+
  |  readinessProbe    |  |   livenessProbe    |
  +---------+----------+  +---------+----------+
     |           |              |           |
   성공         실패          성공         실패 (>= failureThreshold)
     |           |              |           |
     v           v              v           v
  Ready=True  Ready=False   상태 유지   SIGTERM -> gracePeriod -> SIGKILL
  (트래픽 ON) (트래픽 OFF)              (restartPolicy 따라 컨테이너 재시작)
     |           |
     +-----+-----+
           v
  [EndpointSlice / Service] -> Ready=True Pod IP로만 트래픽 라우팅`,
  coreConcepts: [
    {
      title: "1. Readiness vs Liveness 분리 설계 원칙",
      summary:
        "두 Probe에 똑같은 무거운 헬스체크를 넣으면 일시 장애가 전체 Pod 재시작 루프로 번집니다.",
      bullets: [
        "`readinessProbe`는 트래픽을 받아도 되는지(DB 연결 풀, 캐시 워밍업, 과부하 여부)를 판단합니다. 실패해도 컨테이너는 살려 두고 Service 엔드포인트 목록에서만 제외합니다.",
        "`livenessProbe`는 프로세스가 복구 불가능한 교착 상태인지 판단합니다. 외부 서비스 장애 때문에 Liveness까지 실패하면 클러스터 내 모든 Pod가 동시에 재시작되어 복구를 더 늦춥니다.",
        "롤링 업데이트 중 무중단 배포를 보장하려면 `readinessProbe`가 필수입니다. 새 Pod가 실제로 요청을 처리할 수 있을 때만 `Ready=True`가 되어야 구버전 Pod 종료(`maxUnavailable`)가 안전하게 진행됩니다.",
      ],
    },
    {
      title: "2. Startup Probe로 긴 초기화 시간 안전하게 확보하기",
      summary:
        "`initialDelaySeconds`를 무작정 크게 잡는 대신 `startupProbe`를 쓰면 빠른 기동 시 즉시 서비스를 시작하고 느린 기동도 보호할 수 있습니다.",
      bullets: [
        "`initialDelaySeconds: 120`을 Liveness에 걸면 앱이 10초 만에 장애가 나도 2분 동안 재시작하지 못합니다.",
        "대신 `startupProbe`에 `periodSeconds: 5`, `failureThreshold: 24`(최대 120초)를 두고, `livenessProbe`는 `periodSeconds: 10`, `failureThreshold: 3`으로 짧게 유지하면 평소엔 5초 안에 Readiness/Liveness가 켜지고, 느릴 때도 최대 120초까지 안전하게 기다립니다.",
      ],
    },
    {
      title: "3. CKAD 실전 Probe YAML 작성 및 검증 흐름",
      summary:
        "시험에서는 Pod 또는 Deployment의 `spec.containers[*]` 아래에 Probe 블록을 정확히 배치하는 속도가 중요합니다.",
      bullets: [
        "필드 계층은 항상 `spec.containers[0].readinessProbe` / `livenessProbe` / `startupProbe`입니다. Pod 레벨(`spec`)이 아니라 **컨테이너 레벨**입니다.",
        "적용 후에는 `kubectl describe pod <name>` 하단 `Events`에서 `Unhealthy: Liveness probe failed...` 또는 `Readiness probe failed...` 메시지를 확인하고, `kubectl get endpointslices -l kubernetes.io/service-name=<svc>`로 엔드포인트 제외 여부를 검증합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "probes-combined-pod",
      title: "Startup · Readiness · Liveness 3종 조합 실전 Pod 매니페스트",
      description:
        "초기 기동은 `/startup`으로 최대 60초 보호하고, 이후 트래픽 차단(`/readyz`)과 프로세스 복구(`/healthz`)를 독립적으로 운영하는 표준 YAML입니다.",
      language: "yaml",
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
        "파일 유무로 Readiness를 토글하는 `exec` Probe를 배포한 뒤, `describe`와 `get endpoints`로 트래픽 차단 동작을 즉시 검증하는 명령입니다.",
      language: "bash",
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
      trap: "`livenessProbe`나 `startupProbe`에 `successThreshold: 2`를 넣어 매니페스트 적용 에러 발생",
      reason:
        "Kubernetes API 스펙상 `livenessProbe`와 `startupProbe`의 `successThreshold`는 오직 `1`만 허용됩니다. `2` 이상은 `readinessProbe`에서만 유효합니다.",
      fix: "Liveness와 Startup Probe에서는 `successThreshold`를 생략하거나 `1`로 유지하세요.",
    },
    {
      trap: "`exec` Probe의 `command`에 셸 파이프(`|`)나 `&&`를 그대로 적어 동작하지 않음",
      reason:
        "`command: [\"cat\", \"/tmp/a && echo ok\"]`처럼 exec 배열은 셸 없이 직접 바이너리를 실행하므로 셸 연산자가 해석되지 않습니다.",
      fix: "셸 문법이 필요하면 반드시 `command: [\"/bin/sh\", \"-c\", \"test -f /tmp/ready && pgrep app\"]` 형태로 작성하세요.",
    },
    {
      trap: "Probe를 `spec` 바로 아래에 들여써 `unknown field` 스키마 오류 발생",
      reason:
        "Probe는 Pod 단위 속성이 아니라 각 컨테이너별 건강 상태를 측정하므로 `spec.containers[*]` 내부 필드여야 합니다.",
      fix: "헷갈릴 때는 `kubectl explain pod.spec.containers.readinessProbe`로 정확한 들여쓰기 위치를 확인하세요.",
    },
    {
      trap: "`readinessProbe` 실패 시 `STATUS`가 `Running`인데도 `READY 0/1`인 상태를 놓쳐 트래픽 미연결 원인을 못 찾음",
      reason:
        "`STATUS` 열은 Pod Phase/상태를 보여주므로 컨테이너가 죽지 않는 Readiness 실패 시에도 `Running`으로 표시됩니다.",
      fix: "서비스 연결이 안 될 때는 항상 `READY` 열(`0/1`)과 `kubectl describe pod` Events의 `Readiness probe failed` 여부를 함께 확인하세요.",
    },
  ],
  watchChecklist: [
    "`readinessProbe` 실패(트래픽 제거, 재시작 없음)와 `livenessProbe` 실패(컨테이너 재시작)의 차이를 설명할 수 있다.",
    "`startupProbe`가 성공하기 전까지 `readinessProbe`와 `livenessProbe`가 실행되지 않음을 이해한다.",
    "`httpGet`(200~399), `tcpSocket`, `exec`(exit 0), `grpc` 4가지 핸들러의 성공 조건을 구분할 수 있다.",
    "`periodSeconds`, `timeoutSeconds`, `failureThreshold`, `successThreshold`의 기본값과 Liveness에서의 제약을 안다.",
    "`kubectl describe pod`와 `kubectl get endpointslices`로 Probe 실패 및 트래픽 제외를 검증할 수 있다.",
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
