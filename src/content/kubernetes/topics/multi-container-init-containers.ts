import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "multi-container-init-containers",
  sectionId: "multi-container-pods",
  title: "Init Container 실행 순서와 의존성 대기 패턴",
  subtitle:
    "메인 앱 기동 전 순차 완료 조건, 실패 시 재시도 동작, Effective 리소스(max vs sum) 계산 규칙",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "애플리케이션 컨테이너를 띄우기 전에 선행 조건(예: 의존 Service/DB의 DNS 및 포트 대기, 설정 파일 동적 생성, Git/S3에서 초기 정적 에셋 다운로드)이 충족되어야 할 때 `spec.initContainers`를 사용합니다. 일반 `containers`는 동시에 병렬로 시작되지만, 일반 Init Container(`restartPolicy` 미지정)는 YAML에 나열된 순서대로 **하나씩 직렬로 실행되어 exit 0으로 종료되어야만** 다음 단계로 넘어갑니다. 또한 스케줄링 시 Pod의 전체 리소스 계산 공식(`max(sum(app), max(init))`)이 시험과 설계에서 자주 등장하므로 반드시 원리를 짚고 넘어가야 합니다.",
  deepDiveConcepts: [
    {
      id: "init-sequential-execution-lifecycle",
      term: "Init Container 순차 직렬 실행과 실패 시 재시작 동작",
      englishTerm: "Sequential Execution & Startup Gating",
      oneLineDef:
        "일반 `initContainers`는 정의된 순서대로 한 번에 하나씩 실행되어 exit code `0`으로 종료되어야 다음 Init Container 또는 메인 `containers`가 시작됩니다.",
      whyItExists:
        "메인 애플리케이션 이미지에 `nc`, `curl`, `git`, `aws-cli` 같은 초기화 도구를 모두 구겨 넣으면 이미지 크기와 보안 취약점이 늘어납니다. 초기화 전담 컨테이너를 분리하면 메인 앱은 최소 런타임 이미지만 유지한 채 의존성이 준비될 때까지 안전하게 기동을 보류할 수 있습니다.",
      howItWorks: [
        "볼륨 선행 준비 후 순차 실행: Pod 네트워크와 볼륨이 준비되면 `kubelet`은 `initContainers[0]`을 시작합니다. `initContainers[0]`이 exit `0`으로 완료된 뒤에야 `initContainers[1]`이 시작됩니다.",
        "일반 `containers` 전환 조건: 모든 일반 Init Container가 성공적으로 종료되면 Pod Condition `Initialized`가 `True`가 되고, 그제야 `spec.containers`의 모든 앱 컨테이너가 **병렬로** 동시에 시작됩니다.",
        "실패 시 재시도 (`Init:CrashLoopBackOff`): Init Container가 0이 아닌 코드로 실패하면 `kubelet`은 `spec.restartPolicy`에 따라 해당 Init Container를 반복 재시도합니다. 만약 `restartPolicy: Never`인 Job/Pod라면 재시도 없이 Pod 전체가 즉시 `Failed` 상태가 됩니다.",
        "멱등성(Idempotency) 보장: Init Container는 Pod 재시작이나 실패 재시도 시 다시 실행될 수 있으므로, 공유 `emptyDir`에 파일을 쓸 때 이미 파일이 존재해도 오류가 나지 않도록 멱등하게 작성해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.initContainers",
          role: "메인 컨테이너 실행 전 순차 실행할 초기화 컨테이너 배열 (`containers`와 스키마 거의 동일)",
          example: "initContainers: [{ name: wait-db, image: busybox:1.36, ... }]",
        },
        {
          name: "STATUS: Init:0/2",
          role: "`kubectl get pods`에서 총 2개의 Init Container 중 0개가 완료되고 1번째가 실행 중임을 표시",
          example: "Init:1/2 -> PodInitializing -> Running",
        },
        {
          name: "spec.restartPolicy",
          role: "Init Container 실패 시 재시작 여부 (`Always`/`OnFailure`면 재시도, `Never`면 Pod 실패)",
          example: "restartPolicy: Always (Pod 기본값)",
        },
      ],
      mentalModel:
        "항공기 이륙 전 체크리스트와 같습니다. '1번 연료 급유(Init 1)'가 완전히 끝나서 철수해야 '2번 기체 점검(Init 2)'이 들어가고, 모든 사전 작업이 끝난 뒤에야 '승객 탑승과 엔진 점화(App Containers 병렬 기동)'가 시작됩니다.",
    },
    {
      id: "init-resource-calculation-rules",
      term: "Pod Effective Requests/Limits 계산 규칙 (max vs sum)",
      englishTerm: "Effective Init Resource Calculation for Scheduling",
      oneLineDef:
        "Init Container는 동시에 1개씩만 돌고 메인 컨테이너 전에 종료되므로, 스케줄러는 `max(모든 일반 컨테이너 합계, 가장 큰 단일 Init 컨테이너)`를 Pod의 유효 리소스 요구량으로 계산합니다.",
      whyItExists:
        "초기화 작업은 순차 실행되므로 모든 Init Container와 메인 컨테이너의 CPU/메모리를 단순히 전부 더해 버리면 노드 자원이 불필요하게 과대 예약됩니다. 반대로 초기화 단계에서 일시적으로 메모리를 크게 쓰는 Init Container가 있으면 스케줄러가 이를 반영해야 OOM 없이 노드를 고를 수 있습니다.",
      howItWorks: [
        "1단계 (Init 최댓값 산출): 일반 Init Container(`restartPolicy` 미지정)들은 동시에 실행되지 않으므로 각각의 `requests`/`limits` 중 **최댓값(max)** 하나만 취합니다.",
        "2단계 (App 합계 산출): 일반 `containers`는 동시에 실행되므로 모든 앱 컨테이너의 `requests`/`limits`를 **합산(sum)** 합니다.",
        "3단계 (최종 Effective 값 결정): `kube-scheduler`와 ResourceQuota는 1단계의 max 값과 2단계의 sum 값 중 **더 큰 값**을 Pod 전체의 Effective Request/Limit으로 삼습니다.",
        "네이티브 Sidecar 예외 주의: `initContainers` 안에 `restartPolicy: Always`를 지정한 네이티브 Sidecar는 앱과 함께 계속 살아 있으므로 일반 `containers`의 합산(sum) 규칙에 포함됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Effective Init Request",
          role: "일반 Init Container들 중 단일 최대 `requests` 값 (`max(init_i)`)",
          example: "Init1(100m), Init2(300m) -> Effective Init = 300m",
        },
        {
          name: "Effective Pod Request",
          role: "`max(sum(app containers), max(init containers))` 공식으로 계산",
          example: "App 합계 250m vs Init 최대 300m -> Pod Request = 300m",
        },
      ],
      comparison: {
        title: "Init Container vs 일반 Container 동작 및 리소스 차이",
        headers: ["항목", "일반 Init Container", "일반 App Container"],
        rows: [
          [
            "실행 방식",
            "선언 순서대로 1개씩 순차 실행 (exit 0 종료 필수)",
            "모든 Init 완료 후 동시 병렬 기동 및 상시 실행",
          ],
          [
            "Probe 지원",
            "`liveness`/`readiness`/`startupProbe` 미지원",
            "모든 Probe 지원 (네이티브 Sidecar는 예외적으로 지원)",
          ],
          [
            "리소스 합산",
            "Init 중 **최댓값(max)** 1개만 비교 대상",
            "모든 App 컨테이너의 **합계(sum)** 계산",
          ],
          [
            "Active 수정 시",
            "Init 이미지 변경 시 Pod 전체 재시작(Deployment 롤아웃)",
            "일부 이미지 필드 변경 시 해당 컨테이너만 재시작",
          ],
        ],
      },
      mentalModel:
        "인테리어 공사(Init)는 목공팀(2명)이 빠진 뒤 도배팀(3명)이 들어오고, 공사가 다 끝나야 입주자(App 4명)가 들어와 삽니다. 따라서 집 전체의 최대 동시 수용 인원은 `2+3+4=9`가 아니라, 공사 중 최대(3명)와 입주 후(4명) 중 큰 값인 `4명`입니다.",
    },
    {
      id: "init-vs-app-constraints",
      term: "Init Container 제약사항과 의존성 대기 실전 패턴",
      englishTerm: "Init Container Constraints & Dependency Polling",
      oneLineDef:
        "일반 Init Container에는 Probe를 설정할 수 없으며, 의존 서비스 대기 시 무한 대기 대신 타임아웃·로그 출력을 남기고, 공유 `emptyDir`로 설정·에셋을 앱에 전달합니다.",
      whyItExists:
        "Pod가 `Init:0/1` 상태에서 멈춰 있을 때 적절한 로그가 없으면 원인이 DB 미기동인지 DNS 오류인지 알기 어렵습니다. 또한 Readiness/Liveness Probe가 작동하지 않으므로 Init 스크립트 자체가 종료 조건을 명확히 제어해야 합니다.",
      howItWorks: [
        "Probe 비허용: 일반 Init Container(`restartPolicy` 없음)는 완료 후 종료가 목적이므로 `readinessProbe`, `livenessProbe`, `startupProbe`, `lifecycle` 훅을 넣을 수 없습니다(API 서버가 거부함).",
        "의존성 대기 루프: `until nslookup mydb-svc || nc -z mydb-svc 5432; do echo waiting...; sleep 2; done` 같은 경량 루프를 사용하여 백엔드 Service가 준비될 때까지 메인 앱 기동을 지연시킵니다.",
        "공유 볼륨 초기화: Init Container가 `emptyDir`에 설정 파일이나 웹 정적 파일(`index.html`)을 생성해 두고 종료하면, 뒤이어 뜨는 메인 컨테이너가 같은 `emptyDir`을 마운트해 즉시 읽습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl logs <pod> -c <init-name>",
          role: "`Init:0/1` 상태에서 정지한 특정 Init Container의 로그 조회",
          example: "kubectl logs web-app -c init-wait-db",
        },
        {
          name: "initContainerStatuses",
          role: "`kubectl describe pod` 또는 `-o jsonpath`로 Init 단계별 Exit Code 확인",
          example: "kubectl get pod web -o jsonpath='{.status.initContainerStatuses}'",
        },
      ],
      mentalModel:
        "Init Container는 '문지기'입니다. 문지기가 열쇠(DB 연결, 초기 파일)를 확인하고 문을 열어주고 퇴근해야 본사 직원(App)이 출근하므로, 문지기 자체에게 매 10초마다 건강검진(Liveness Probe)을 붙일 필요는 없습니다.",
    },
  ],
  architectureDiagram: `  [Pod Scheduled -> Volume Mount Ready]
           |
           v
  +------------------+  exit 0   +------------------+  exit 0
  | initContainers[0]| --------> | initContainers[1]| --------+
  | (ex: wait-svc)   |           | (ex: fetch-cfg)  |         |
  +--------+---------+           +--------+---------+         |
           | non-zero                     | non-zero          |
           v                              v                   |
     [Retry per restartPolicy: Init:CrashLoopBackOff]         |
                                                              v
  ======================================= (Initialized: True) =
           |                              |
           v (병렬 동시 기동)              v
  +------------------+           +------------------+
  | containers[0]    |           | containers[1]    |
  | (main app)       |           | (helper)         |
  +------------------+           +------------------+`,
  coreConcepts: [
    {
      title: "1. Service 대기 및 파일 준비 대표 2가지 유스케이스",
      summary:
        "CKAD에서 Init Container 문제는 '파일 생성 후 앱 전달'과 '선행 서비스 대기' 두 패턴으로 압축됩니다.",
      bullets: [
        "파일/에셋 준비: Init Container가 `emptyDir`에 특정 파일(예: `/work-dir/config.json`)을 생성하고 종료 → 메인 컨테이너가 같은 `emptyDir`을 마운트해 해당 파일을 읽어 동작.",
        "의존성 대기: `until nc -z myservice 80; do sleep 2; done`으로 선행 Service가 Endpoint를 가질 때까지 대기 → Service가 생성되면 Init이 exit `0`으로 끝나고 메인 컨테이너 기동.",
      ],
    },
    {
      title: "2. 리소스 계산 문제 10초 풀이 공식",
      summary:
        "Pod에 Init1(cpu 200m), Init2(cpu 500m), App1(cpu 100m), App2(cpu 300m)가 있다면 유효 CPU Request는 얼마일까요?",
      bullets: [
        "App 합계: `100m + 300m = 400m`",
        "Init 최댓값: `max(200m, 500m) = 500m` (Init1과 Init2는 동시에 안 돔)",
        "최종 Pod Effective CPU Request: `max(400m, 500m) = 500m`",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "init-wait-and-setup",
      title: "의존 Service 대기 + 공유 볼륨 초기 파일 생성 Init Container Pod",
      description:
        "2개의 Init Container가 순차적으로 실행된 뒤(`init-file` → `wait-svc`), 메인 `nginx`가 준비된 파일을 서빙하는 매니페스트입니다.",
      language: "yaml",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: web-with-init
spec:
  volumes:
    - name: workdir
      emptyDir: {}
  initContainers:
    - name: init-file
      image: busybox:1.36
      command: ["/bin/sh", "-c", "echo '<h1>Initialized by Init</h1>' > /work/index.html"]
      volumeMounts:
        - name: workdir
          mountPath: /work
    - name: wait-svc
      image: busybox:1.36
      command:
        - /bin/sh
        - -c
        - until nslookup backend-svc; do echo "waiting for backend-svc"; sleep 2; done
  containers:
    - name: nginx
      image: nginx:1.27
      ports:
        - containerPort: 80
      volumeMounts:
        - name: workdir
          mountPath: /usr/share/nginx/html`,
    },
    {
      id: "init-debug-commands",
      title: "Init 단계 정체(`Init:0/2`) 상태 확인 및 로그 조회",
      description:
        "Pod가 `Running`으로 넘어가지 않고 `Init:*` 상태에 머무를 때 어느 Init Container에서 막혔는지 바로 확인하는 명령입니다.",
      language: "bash",
      code: `# 1. Pod 상태 및 Init 진행률 확인 (예: Init:1/2)
kubectl get pod web-with-init

# 2. 어떤 Init Container가 대기 중인지 Events 및 initContainerStatuses 확인
kubectl describe pod web-with-init

# 3. 특정 Init Container의 표준 출력 로그 확인 (-c 필수)
kubectl logs web-with-init -c wait-svc

# 4. 의존 대상 Service를 생성하면 wait-svc가 exit 0 종료 후 nginx 기동
kubectl create service clusterip backend-svc --tcp=80:80
kubectl get pod web-with-init -w`,
    },
  ],
  examTraps: [
    {
      trap: "Init Container가 끝나지 않고 계속 떠 있게(`sleep 3600`) 만들어 앱 컨테이너가 영원히 `PodInitializing`에 갇힘",
      reason:
        "일반 Init Container는 반드시 작업을 마치고 exit code `0`으로 **종료**되어야 다음 Init이나 메인 `containers`가 시작됩니다.",
      fix: "상시 실행되어야 하는 보조 프로세스라면 `containers`에 두거나, 네이티브 Sidecar(`initContainers` + `restartPolicy: Always`)로 선언해야 합니다.",
    },
    {
      trap: "일반 `initContainers` 항목에 `livenessProbe`나 `readinessProbe`를 추가해 스키마 검증 실패",
      reason:
        "종료가 목적인 일반 Init Container에서는 Probe 필드가 허용되지 않습니다(`restartPolicy: Always`인 네이티브 Sidecar에서만 허용).",
      fix: "초기화 완료 전까지 기다려야 하는 로직은 Probe 대신 Init Container의 `command`/`args` 스크립트 종료 조건으로 구현하세요.",
    },
    {
      trap: "Pod가 `Init:0/1`인데 `kubectl logs <pod>`를 쳐서 에러(`container ... is waiting to start`)만 봄",
      reason:
        "`-c` 없이 `kubectl logs`를 실행하면 아직 시작조차 안 한 첫 번째 앱 컨테이너(`containers[0]`)를 조회하려 시도합니다.",
      fix: "Init 단계 로그를 보려면 반드시 `kubectl logs <pod> -c <init-container-name>`으로 Init Container 이름을 직접 지정하세요.",
    },
  ],
  watchChecklist: [
    "일반 `initContainers`는 순차 실행·exit `0` 종료 후 메인 `containers`가 병렬 기동됨을 안다.",
    "Init Container 실패 시 Pod의 `restartPolicy`에 따라 재시도(`Always`/`OnFailure`) 또는 Pod 실패(`Never`)가 결정됨을 이해한다.",
    "Pod Effective 리소스 계산 공식 `max(sum(app), max(init))`를 직접 암산할 수 있다.",
    "`Init:0/2` 상태에서 `-c <init-name>`으로 로그를 확인하고 `emptyDir` 공유 볼륨을 연결할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Init Containers",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/init-containers/",
    },
    {
      label: "Configure Pod Initialization",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-pod-initialization/",
    },
  ],
};
