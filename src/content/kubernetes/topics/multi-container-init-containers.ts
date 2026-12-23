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
    "메인 앱을 띄우기 전에 DB 연결 대기, 설정 파일 생성, 초기 파일 다운로드 같은 사전 작업이 필요할 때 `spec.initContainers`를 씁니다. 일반 `spec.containers`는 동시에 병렬로 시작합니다. 반면 일반 Init 컨테이너는 적은 순서대로 **하나씩 실행되어 `exit 0`으로 끝나야** 다음 단계로 넘어갑니다. 또한 스케줄링 시 `Pod`의 전체 리소스 계산 공식(`max(sum(app), max(init))`)이 시험과 설계에서 자주 나오므로 원리를 정확히 익혀 두어야 합니다.",
  summaryPoints: [
    {
      label: "실행 규칙",
      text: "일반 `initContainers`는 정의된 순서대로 하나씩 `exit 0`으로 완료되어야 메인 `containers`가 병렬 기동합니다.",
    },
    {
      label: "리소스 공식",
      text: "스케줄러는 일반 Init 최댓값(`max`)과 앱 합계(`sum`) 중 큰 값(`max(sum(app), max(init))`)을 `Pod` 유효 자원으로 씁니다.",
    },
    {
      label: "실전 포인트",
      text: "일반 Init에는 Probe를 쓸 수 없으며, `Init:0/2` 정체 시 `describe`와 `logs <pod> -c <init>`로 원인을 찾습니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "init-sequential-execution-lifecycle",
      term: "Init Container 순차 실행과 실패 시 재시작 동작",
      englishTerm: "Sequential Execution & Startup Gating",
      oneLineDef:
        "일반 `initContainers`는 정의된 순서대로 한 번에 하나씩 실행되어 `exit 0`으로 종료되어야 다음 단계나 메인 `containers`가 시작됩니다.",
      whyItExists:
        "메인 이미지에 `nc`, `curl`, `git` 같은 초기화 도구를 넣으면 이미지가 무거워지고 보안 위험이 커집니다. 선행 조건이 갖춰지기 전에 메인 앱이 먼저 뜨면 초기화 오류로 반복 재시작됩니다.",
      howItWorks: [
        "볼륨 준비 후 시작 (kubelet): `Pod` 네트워크와 볼륨이 준비되면 `kubelet`이 `initContainers[0]`부터 실행합니다.",
        "순차 완료 전이 (Init Container): 앞선 Init이 `exit 0`으로 종료되어야 다음 Init 컨테이너가 순서대로 시작됩니다.",
        "메인 병렬 기동 (containers): 모든 Init이 성공하면 `Initialized: True`가 되고 `containers`가 동시에 뜹니다.",
        "실패 시 처리 (restartPolicy): `0`이 아닌 코드로 끝나면 `Pod`의 `restartPolicy`에 따라 재시도하거나 `Failed`가 됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.initContainers",
          role: "메인 컨테이너 실행 전에 순서대로 돌릴 초기화 컨테이너 목록입니다.",
          example: "initContainers: [{ name: wait-db, image: busybox:1.36, ... }]",
        },
        {
          name: "spec.restartPolicy",
          role: "Init 실패 시 재시작 여부를 정합니다(`Always`/`OnFailure`면 재시도, `Never`면 실패).",
          example: "restartPolicy: Always (Pod 기본값)",
        },
        {
          name: "kubectl logs <pod> -c <init>",
          role: "`Init:0/2` 상태에서 멈춘 특정 Init 컨테이너의 표준 출력 로그를 조회합니다.",
          example: "kubectl logs web-app -c init-wait-db",
        },
      ],
      mentalModel:
        "비행기 이륙 전 1번 급유차가 빠져야 2번 정비차가 들어가는 절차와 같습니다. 모든 사전 점검 차량이 나간 뒤에야 승객 탑승과 엔진 점화가 동시에 시작됩니다.",
    },
    {
      id: "init-resource-calculation-rules",
      term: "Pod Effective Requests/Limits 계산 규칙 (max vs sum)",
      englishTerm: "Effective Init Resource Calculation for Scheduling",
      oneLineDef:
        "일반 Init 컨테이너는 한 번에 하나씩만 돌고 앱 전에 종료되므로, 스케줄러는 `max(모든 앱 합계, 가장 큰 단일 Init)`를 `Pod`의 유효 리소스로 봅니다.",
      whyItExists:
        "순차 실행되는 Init 자원을 모두 합산하면 노드 여유 용량을 과도하게 낭비합니다. 반대로 초기화 때 일시적으로 큰 메모리를 쓰는 Init을 무시하면 기동 중 `OOMKilled`가 발생합니다.",
      howItWorks: [
        "Init 최댓값 산출 (kube-scheduler): 일반 Init은 동시에 돌지 않으므로 각 `requests`/`limits` 중 최댓값(`max`)을 고릅니다.",
        "App 합계 산출 (kube-scheduler): 동시 실행되는 일반 `containers`와 네이티브 Sidecar의 자원을 모두 더합니다(`sum`).",
        "스케줄링 기준 확정 (ResourceQuota): `kube-scheduler`와 `ResourceQuota`는 두 값 중 더 큰 쪽을 `Pod` 유효 자원으로 씁니다.",
      ],
      comparison: {
        title: "Init Container vs 일반 App Container 차이",
        headers: ["항목", "일반 Init Container", "일반 App Container"],
        rows: [
          [
            "실행 방식",
            "선언 순서대로 1개씩 순차 실행 (`exit 0` 종료 필수)",
            "모든 Init 완료 후 동시 병렬 기동 및 상시 실행",
          ],
          [
            "Probe 지원",
            "`livenessProbe`/`readinessProbe`/`startupProbe` 미지원",
            "모든 Probe 지원 (네이티브 Sidecar는 예외로 지원)",
          ],
          [
            "리소스 계산",
            "Init 중 **최댓값(max)** 1개만 비교 대상",
            "모든 App 컨테이너의 **합계(sum)** 계산",
          ],
          [
            "이미지 변경 시",
            "Init 이미지 변경 시 `Pod` 전체 재시작",
            "이미지 변경 시 해당 컨테이너만 재시작 가능",
          ],
        ],
      },
      mentalModel:
        "집 인테리어 때 목공팀(2명)이 빠진 뒤 도배팀(3명)이 들어오고, 공사 후 입주자(4명)가 들어옵니다. 집의 최대 동시 인원은 `2+3+4`가 아니라 공사 최대(3)와 입주(4) 중 큰 `4명`입니다.",
    },
    {
      id: "init-vs-app-constraints",
      term: "Init Container 제약사항과 의존성 대기 실전 패턴",
      englishTerm: "Init Container Constraints & Dependency Polling",
      oneLineDef:
        "일반 Init 컨테이너에는 Probe를 붙일 수 없으며, 의존 `Service`를 기다릴 때 대기 로그를 남기고 공유 `emptyDir`로 설정 파일을 전달합니다.",
      whyItExists:
        "`Pod`가 `Init:0/1`에서 멈췄을 때 대기 로그가 없으면 DNS 오류인지 DB 미기동인지 구분하기 어렵습니다. 일반 Init은 Probe가 허용되지 않으므로 스크립트 종료 조건을 직접 제어해야 합니다.",
      howItWorks: [
        "대기 루프 실행 (Init Container): Init 컨테이너가 `until nslookup` 같은 셸 루프를 돌며 의존 `Service` 응답을 기다립니다.",
        "공유 파일 준비 (emptyDir): 조건이 맞으면 `emptyDir`에 설정이나 HTML을 생성한 뒤 `exit 0`으로 종료합니다.",
        "상태·로그 추적 (kubectl): 정체 시 `Init:0/2` 상태를 보고 해당 Init 이름으로 로그를 조회해 원인을 찾습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "initContainers[*].command",
          role: "의존성 대기 루프나 초기화 파일 생성 명령을 정의합니다(재실행 대비 멱등성 권장).",
          example: 'command: ["/bin/sh", "-c", "until nslookup db; do sleep 2; done"]',
        },
        {
          name: "kubectl logs <pod> -c <init-name>",
          role: "`Init:0/1` 상태에서 멈춘 특정 Init 컨테이너의 로그를 조회합니다.",
          example: "kubectl logs web-app -c init-wait-db",
        },
        {
          name: "status.initContainerStatuses",
          role: "`kubectl describe pod`나 `-o jsonpath`로 Init 단계별 종료 코드를 확인합니다.",
          example: "kubectl get pod web -o jsonpath='{.status.initContainerStatuses}'",
        },
      ],
      mentalModel:
        "Init 컨테이너는 출근 전 문을 열어 주고 퇴근하는 경비원입니다. 상시 근무하지 않으므로 건강검진(Probe) 대신 문이 열릴 때까지 확인한 뒤 교대(`exit 0`)합니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Start["Pod 스케줄 완료<br/>네트워크 · 볼륨 준비"] --> Init1["initContainers 0<br/>의존성 대기"]
  Init1 -->|"exit 0"| Init2["initContainers 1<br/>초기 파일 생성"]
  Init1 -.->|"0이 아닌 종료"| Retry["Init:CrashLoopBackOff<br/>restartPolicy 따라 재시도"]
  Init2 -->|"exit 0"| Ready["Initialized: True"]
  subgraph AppGroup["App 컨테이너 병렬 기동"]
    direction LR
    App1["메인 앱 컨테이너"]
    App2["보조 컨테이너"]
  end
  Ready --> App1
  Ready --> App2
  class Init1,Init2,Ready accent
  class Retry warn`,
  diagramCaption:
    "모든 initContainers가 순서대로 exit 0 종료를 마쳐야 Initialized 상태가 되고, 이후 메인 컨테이너들이 동시에 기동하는 흐름입니다.",
  triageTable: [
    {
      symptom: "`Init:0/2` (대기 정체)",
      stage: "Init 실행 중",
      command: "kubectl logs <pod> -c <init-name>",
      cause: "의존 `Service`/DB 미기동 또는 무한 루프(`sleep` 미종료)로 `exit 0` 미도달",
    },
    {
      symptom: "`Init:CrashLoopBackOff`",
      stage: "Init 실패 반복",
      command: "kubectl logs <pod> -c <init-name> --previous",
      cause: "초기화 스크립트 오류(`exit != 0`) 또는 볼륨 마운트 경로 오타",
    },
    {
      symptom: "`PodInitializing` 영구 정체",
      stage: "Init 종료 안 됨",
      command: "kubectl describe pod <pod>",
      cause: "상시 프로세스를 일반 `initContainers`에 배치 (`restartPolicy: Always` 누락)",
    },
    {
      symptom: "스키마 검증 거부 (`Probe`)",
      stage: "매니페스트 적용 시",
      command: "kubectl explain pod.spec.initContainers",
      cause: "일반 Init에 `livenessProbe`/`readinessProbe` 지정 (`Always` Sidecar만 허용)",
    },
  ],
  coreConcepts: [
    {
      title: "1. CKAD 빈출 Init Container 2대 패턴",
      summary:
        "실전 문제는 '공유 볼륨 파일 전달'과 '선행 Service 대기' 두 유형으로 나뉩니다.",
      bullets: [
        "**파일 준비:** Init이 `emptyDir`(`/work`)에 파일을 쓰고 `exit 0`으로 끝나면, 메인 앱이 같은 볼륨을 마운트해 읽습니다.",
        "**의존성 대기:** `until nc -z myservice 80; do sleep 2; done`으로 선행 `Service`가 뜰 때까지 대기합니다.",
        "**멱등성 유지:** 노드 문제로 Init이 재실행될 수 있으므로 파일 덮어쓰기 시 오류가 나지 않게 작성합니다.",
      ],
    },
    {
      title: "2. Effective 리소스 10초 계산 공식",
      summary:
        "`max(sum(app + nativeSidecar), max(normalInit))` 공식으로 스케줄링 요구량을 구합니다.",
      bullets: [
        "**예시:** Init1(`200m`), Init2(`500m`), App1(`100m`), App2(`300m`)일 때 App 합계는 `400m`입니다.",
        "**비교:** 일반 Init 중 최댓값은 `500m`이므로 최종 `Pod` 유효 CPU Request는 `max(400m, 500m) = 500m`입니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "init-wait-and-setup",
      title: "의존 Service 대기 + 공유 볼륨 초기 파일 생성 Init Container Pod",
      description:
        "두 개의 Init 컨테이너(`init-file` → `wait-svc`)가 순서대로 끝난 뒤, 메인 `nginx`가 준비된 파일을 서빙하는 YAML입니다.",
      language: "yaml",
      highlights: [
        {
          token: "initContainers:",
          note: "메인 `containers`보다 먼저 선언 순서대로 1개씩 실행",
        },
        {
          token: "mountPath: /work",
          note: "Init이 생성한 파일을 `emptyDir`에 저장해 메인 앱에 전달",
        },
        {
          token: "until nslookup backend-svc",
          note: "선행 `Service`가 DNS에 등록될 때까지 대기 후 `exit 0` 종료",
        },
      ],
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
        "`Pod`가 `Running`이 되지 않고 `Init:*` 상태에 머무를 때 어느 Init 컨테이너에서 막혔는지 확인하는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl describe pod",
          note: "`Init:1/2` 정체 단계의 `Events`와 `initContainerStatuses` 확인",
        },
        {
          token: "kubectl logs ... -c wait-svc",
          note: "대기 중인 특정 Init 컨테이너의 표준 출력 로그만 지정 조회",
        },
        {
          token: "kubectl get pod ... -w",
          note: "의존 `Service` 생성 직후 `Running` 전환 실시간 관찰",
        },
      ],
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
      trap: "Init 컨테이너가 끝나지 않고 계속 떠 있게(`sleep 3600`) 만들어 앱 컨테이너가 영원히 `PodInitializing`에 갇힘",
      reason:
        "일반 `initContainers`는 작업을 마치고 반드시 `exit 0`으로 종료되어야 다음 단계로 넘어갑니다.",
      fix: "상시 실행되어야 하는 보조 프로세스는 `spec.containers`에 두거나, 네이티브 Sidecar(`initContainers` + `restartPolicy: Always`)로 선언하세요.",
    },
    {
      trap: "일반 `initContainers` 항목에 `livenessProbe`나 `readinessProbe`를 추가해 스키마 검증 실패",
      reason:
        "종료가 목적인 일반 Init 컨테이너에서는 Probe 필드가 허용되지 않습니다(`restartPolicy: Always`인 네이티브 Sidecar만 예외).",
      fix: "초기화 대기 로직은 Probe 대신 Init 컨테이너의 `command`나 `args` 스크립트 종료 조건으로 구현하세요.",
    },
    {
      trap: "`Pod`가 `Init:0/1`인데 `kubectl logs <pod>`만 실행해 `waiting to start` 오류만 확인함",
      reason:
        "`-c` 없이 `kubectl logs`를 치면 아직 시작조차 안 한 첫 번째 앱 컨테이너(`spec.containers[0]`)를 조회합니다.",
      fix: "Init 단계 로그를 보려면 반드시 `kubectl logs <pod> -c <init-container-name>`으로 이름을 지정하세요.",
    },
  ],
  watchChecklist: [
    "일반 `initContainers`는 순차 실행 후 `exit 0`으로 끝나야 메인 `containers`가 동시에 시작됨을 안다.",
    "Init 실패 시 `Pod`의 `restartPolicy`에 따라 재시도(`Always`/`OnFailure`) 또는 실패(`Never`)가 갈림을 이해한다.",
    "`Pod` 유효 리소스 공식 `max(sum(app), max(init))`를 직접 계산할 수 있다.",
    "`Init:0/2` 상태에서 `-c <init-name>`으로 로그를 보고 `emptyDir` 공유 볼륨을 연결할 수 있다.",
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
