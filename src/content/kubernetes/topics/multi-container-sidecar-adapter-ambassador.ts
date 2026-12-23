import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "multi-container-sidecar-adapter-ambassador",
  sectionId: "multi-container-pods",
  title: "Sidecar · Adapter · Ambassador 패턴과 네이티브 Sidecar",
  subtitle:
    "보조 컨테이너 3대 패턴 구분과 네이티브 Sidecar(initContainers + restartPolicy: Always)의 기동·종료 보장",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "멀티 컨테이너 `Pod`의 대표 3대 패턴은 메인 컨테이너와의 역할 관계로 구분합니다. 메인 앱의 기능을 보강하면 **Sidecar**, 앱 출력을 외부 표준 형식으로 바꾸면 **Adapter**, 외부 연결을 대신 중계하면 **Ambassador**입니다. 과거에는 보조 컨테이너를 일반 `spec.containers`에 넣어 앱과 기동·종료 순서가 꼬이곤 했습니다. Kubernetes v1.29부터 기본 활성화된 **네이티브 Sidecar(`initContainers` + `restartPolicy: Always`)**를 쓰면 선행 기동과 역순 종료, `Job` 자동 완료까지 깔끔하게 해결됩니다.",
  summaryPoints: [
    {
      label: "3대 패턴",
      text: "기능 확장은 **Sidecar**, 출력 형식 표준화는 **Adapter**, 외부 연결 중계는 **Ambassador**로 역할을 구분합니다.",
    },
    {
      label: "네이티브 Sidecar",
      text: "`initContainers`에 `restartPolicy: Always`를 지정하면 선행 기동(`startupProbe`), 역순 종료, `Job` 자동 완료가 보장됩니다.",
    },
    {
      label: "실전 포인트",
      text: "파일 로그 중계는 `tail -n+1 -F`를 쓰고, 네이티브 Sidecar 자원은 일반 Init `max`가 아닌 앱 `sum`에 합산합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "classic-three-multicontainer-patterns",
      term: "Sidecar · Adapter · Ambassador 3대 설계 패턴 비교",
      englishTerm: "Sidecar, Adapter & Ambassador Design Patterns",
      oneLineDef:
        "세 패턴 모두 같은 `Pod`의 네트워크와 볼륨을 공유하지만, 기능 확장(Sidecar), 출력 표준화(Adapter), 외부 연결 대리(Ambassador)로 역할이 나뉩니다.",
      whyItExists:
        "로그 수집, 메트릭 변환, DB 프록시 코드를 비즈니스 앱에 섞으면 유지보수와 언어 독립성이 깨집니다. 보조 역할을 별도 컨테이너로 떼어 내지 않으면 앱 수정 없이 인프라 기능을 재사용할 수 없습니다.",
      howItWorks: [
        "요청·데이터 생성 (Main App): 메인 앱이 `emptyDir`에 로그를 쓰거나 `localhost` 포트로 단순 요청을 보냅니다.",
        "보조 컨테이너 개입 (Sidecar · Adapter · Ambassador): 같은 `Pod` 안의 보조 컨테이너가 파일·소켓을 가로채 가공·전송·중계를 맡습니다.",
        "역할별 외부 연결 (Pod Sandbox): Sidecar는 기능 보강, Adapter는 형식 표준화, Ambassador는 외부 프록시를 수행합니다.",
      ],
      comparison: {
        title: "Multi-Container 3대 패턴 핵심 비교",
        headers: ["패턴", "데이터/트래픽 흐름", "대표 실무 예시"],
        rows: [
          [
            "Sidecar",
            "메인 ↔ 공유 볼륨/`localhost` (기능 보강)",
            "로그 포워더(Fluentd), Git-sync, Envoy 프록시",
          ],
          [
            "Adapter",
            "메인 출력 → 변환 → 외부 관측 시스템",
            "커스텀 로그/상태 파일을 Prometheus 메트릭으로 변환",
          ],
          [
            "Ambassador",
            "메인 → `localhost` → Ambassador → 외부 서비스",
            "로컬 DB 프록시(PgBouncer, Cloud SQL Auth Proxy)",
          ],
        ],
      },
      mentalModel:
        "메인 앱을 외국인 CEO라 하면 **Sidecar**는 비서, **Adapter**는 보고서 양식을 맞추는 편집자, **Ambassador**는 외부 거래처 연결을 대행하는 통역사입니다.",
    },
    {
      id: "native-sidecar-init-restart-always",
      term: "네이티브 Sidecar (`initContainers` + `restartPolicy: Always`)",
      englishTerm: "Native Sidecar Containers (KEP-753, v1.29+ Default)",
      oneLineDef:
        "`spec.initContainers` 안에 `restartPolicy: Always`를 넣으면 메인 앱보다 먼저 Ready가 된 뒤 메인 앱이 끝날 때까지 함께 도는 네이티브 Sidecar가 됩니다.",
      whyItExists:
        "일반 `containers` Sidecar는 앱보다 늦게 떠 첫 요청이 실패하고, 종료 시 먼저 죽어 마지막 로그가 유실되었습니다. 또한 `Job`이 끝나도 Sidecar가 남아 `Pod`가 `Completed` 되지 못하는 장애가 생겼습니다.",
      howItWorks: [
        "선행 기동 (kubelet): `kubelet`이 네이티브 Sidecar를 먼저 시작해 `startupProbe` 통과를 확인한 뒤 앱을 띄웁니다.",
        "상시 유지 (initContainers): 메인 앱이 도는 동안 백그라운드에서 계속 실행되며 비정상 종료 시 독립적으로 재시작합니다.",
        "역순 종료 (Pod Shutdown): `Pod` 종료 시 일반 `containers`가 모두 멈춘 뒤에야 네이티브 Sidecar가 역순으로 종료됩니다.",
        "Job 자동 정리 (kubelet): `Job`의 메인 컨테이너가 `exit 0`으로 끝나면 `kubelet`이 Sidecar에 `SIGTERM`을 보냅니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.initContainers[*].restartPolicy",
          role: "`Always`를 지정하면 해당 Init 컨테이너가 네이티브 Sidecar로 동작합니다(v1.29+ 기본 활성).",
          example: "initContainers:\n  - name: log-shipper\n    restartPolicy: Always",
        },
        {
          name: "initContainers[*].startupProbe",
          role: "Sidecar가 완전히 준비된 뒤에 메인 앱을 띄우는 기동 순서 게이트입니다.",
          example: "startupProbe: { tcpSocket: { port: 15001 } }",
        },
        {
          name: "initContainers[*].readinessProbe",
          role: "실행 중인 네이티브 Sidecar의 준비 상태를 `Pod` `Ready` 조건에 반영합니다.",
          example: "readinessProbe: { httpGet: { path: /ready, port: 15000 } }",
        },
      ],
      mentalModel:
        "네이티브 Sidecar는 공연 시작 전 먼저 불을 켜고 준비 사인을 보내는 조명 스태프입니다. 공연이 끝나 배우(메인 앱)가 모두 퇴장한 뒤에야 마지막으로 불을 끄고 퇴근합니다.",
    },
    {
      id: "legacy-vs-native-sidecar-comparison",
      term: "기존 일반 `containers` Sidecar vs 네이티브 Sidecar 차이",
      englishTerm: "Regular Container Sidecar vs Native Sidecar",
      oneLineDef:
        "기존 방식은 앱과 동시에 뜨고 동시에 꺼져 순서 제어가 안 되지만, 네이티브 Sidecar는 선 기동·후 종료·`Job` 자동 종료·리소스 합산 규칙을 따릅니다.",
      whyItExists:
        "기존 YAML과 v1.29+ 매니페스트가 섞여 있어 두 방식의 차이를 모르면 기동 순서 오류나 리소스 계산 착오가 생깁니다. 특히 `Job` 종료 판정과 스케줄링 합산에서 예기치 않은 장애가 발생합니다.",
      howItWorks: [
        "혼합 배치 해석 (kubelet): `initContainers`에 일반 Init과 네이티브 Sidecar를 섞어 적으면 선언 순서대로 기동합니다.",
        "리소스 합산 전환 (kube-scheduler): 네이티브 Sidecar는 종료되지 않으므로 `max`가 아니라 앱 합계(`sum`)에 합산됩니다.",
        "GA 버전 확인 (Cluster API): v1.29부터 기본 활성화되었고 v1.33에서 GA가 되었으므로 클러스터 버전을 먼저 확인합니다.",
      ],
      comparison: {
        title: "일반 Container Sidecar vs 네이티브 Sidecar 비교",
        headers: ["비교 항목", "일반 `containers` Sidecar", "네이티브 Sidecar (`initContainers` + `Always`)"],
        rows: [
          [
            "기동 순서",
            "메인 앱과 동시 병렬 시작 (순서 보장 없음)",
            "메인 앱보다 먼저 기동 (`startupProbe` 통과 후 진행)",
          ],
          [
            "종료 순서",
            "메인 앱과 동시 `SIGTERM` (조기 종료 위험)",
            "모든 메인 컨테이너 종료 후 역순 종료",
          ],
          [
            "`Job` / `CronJob` 완료",
            "Sidecar가 안 끝나면 `Job` `Pod`가 영구 미완료",
            "메인 작업 종료 시 `kubelet`이 Sidecar 자동 종료",
          ],
          [
            "`Pod` 리소스 계산",
            "`sum(containers)`에 포함",
            "상시 실행이므로 일반 컨테이너와 함께 `sum`에 포함",
          ],
        ],
      },
      mentalModel:
        "배우와 조명팀이 동시에 뛰어들어갔던 어수선한 무대가 기존 방식이라면, 조명팀 선입장·후퇴장 순서를 지키는 정식 무대 절차가 네이티브 Sidecar입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  subgraph InitPhase["초기화 및 선행 기동 단계"]
    Init0["일반 Init 컨테이너<br/>작업 완료 후 exit 0"]
    Sidecar["네이티브 Sidecar<br/>restartPolicy: Always"]
  end
  subgraph RunPhase["실행 및 역순 종료 단계"]
    MainApp["메인 App 컨테이너<br/>본 작업 실행"]
    Graceful["역순 안전 종료<br/>App 종료 후 Sidecar 종료"]
    JobDone["Job Pod 상태<br/>Completed 정상 전환"]
  end
  LegacyWarn["일반 containers Sidecar<br/>Job 완료 불가 · 조기 종료"]
  Init0 -->|"완료"| Sidecar
  Sidecar -->|"startupProbe 통과"| MainApp
  MainApp -->|"SIGTERM 완료"| Graceful
  Graceful --> JobDone
  Sidecar -.->|"기존 한계 해결"| LegacyWarn
  class Sidecar,Graceful accent
  class LegacyWarn warn`,
  diagramCaption:
    "네이티브 Sidecar는 일반 Init 이후 먼저 Ready 상태가 되고, 메인 앱과 Job이 완전히 끝난 뒤에야 역순으로 안전 종료됩니다.",
  coreConcepts: [
    {
      title: "1. 파일 로그 중계 Sidecar 실전 구성",
      summary:
        "`kubectl logs`는 `stdout`/`stderr`만 읽으므로 파일 로그는 Sidecar가 중계해야 합니다.",
      bullets: [
        "두 컨테이너에 같은 `emptyDir`을 마운트하고 Sidecar 쪽은 `readOnly: true`로 둡니다.",
        "Sidecar 명령은 `cat` 대신 `tail -n+1 -F /var/log/app.log`를 써야 종료되지 않고 계속 스트리밍합니다.",
      ],
    },
    {
      title: "2. 네이티브 Sidecar 적용 시 핵심 체크 3가지",
      summary:
        "`initContainers` 항목에 `restartPolicy: Always`를 넣으면 기동·종료 순서가 자동 보장됩니다.",
      bullets: [
        "메인 앱보다 먼저 준비되게 하려면 네이티브 Sidecar에 `startupProbe`나 `readinessProbe`를 꼭 넣으세요.",
        "`Pod` 리소스 계산 시 일반 Init의 `max`가 아니라 `sum(app + native_sidecar)`에 합산됩니다.",
        "`Job` 템플릿 루트 `restartPolicy: Never`와 무관하게 Sidecar만 `Always`를 유지할 수 있습니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "legacy-log-sidecar",
      title: "파일 로그를 stdout으로 중계하는 전통적 Sidecar 패턴",
      description:
        "로컬 파일에만 로그를 남기는 메인 앱 옆에 `busybox` Sidecar를 붙여 `emptyDir` 파일을 `stdout`으로 스트리밍하는 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "emptyDir: {}",
          note: "앱이 남긴 파일 로그를 Sidecar가 읽도록 연결하는 공용 볼륨",
        },
        {
          token: "tail -n+1 -F /var/log/app.log",
          note: "`cat`과 달리 파일 끝에서도 종료되지 않고 계속 로그 스트리밍",
        },
        {
          token: "readOnly: true",
          note: "로그 중계 컨테이너가 원본 로그 파일을 훼손하지 않게 보호",
        },
      ],
      code: `apiVersion: v1
kind: Pod
metadata:
  name: legacy-logging-pod
spec:
  volumes:
    - name: varlog
      emptyDir: {}
  containers:
    - name: app
      image: busybox:1.36
      args:
        - /bin/sh
        - -c
        - i=0; while true; do echo "$i: $(date)" >> /var/log/app.log; i=$((i+1)); sleep 2; done
      volumeMounts:
        - name: varlog
          mountPath: /var/log
    - name: log-sidecar
      image: busybox:1.36
      args: ["/bin/sh", "-c", "tail -n+1 -F /var/log/app.log"]
      volumeMounts:
        - name: varlog
          mountPath: /var/log
          readOnly: true`,
    },
    {
      id: "native-sidecar-job",
      title: "네이티브 Sidecar(initContainers + restartPolicy: Always) 적용 Job",
      description:
        "메인 작업보다 먼저 기동해 `startupProbe`를 통과한 뒤, 메인 `Job`이 `exit 0`으로 끝나면 자동으로 함께 종료되는 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "restartPolicy: Never",
          note: "`Job` 템플릿 루트의 메인 컨테이너 재시작 정책",
        },
        {
          token: "initContainers[*].restartPolicy: Always",
          note: "선 기동·후 종료·`Job` 자동 정리를 보장하는 네이티브 Sidecar 선언",
        },
        {
          token: "startupProbe:",
          note: "Sidecar가 완전히 준비된 뒤에야 메인 작업을 시작시키는 게이트",
        },
      ],
      code: `apiVersion: batch/v1
kind: Job
metadata:
  name: native-sidecar-job
spec:
  template:
    spec:
      restartPolicy: Never
      initContainers:
        - name: proxy-sidecar
          image: nginx:1.27
          restartPolicy: Always
          ports:
            - containerPort: 80
          startupProbe:
            tcpSocket:
              port: 80
            periodSeconds: 2
            failureThreshold: 10
      containers:
        - name: main-task
          image: busybox:1.36
          command: ["/bin/sh", "-c", "wget -qO- http://localhost:80 >/dev/null && echo done"]`,
    },
  ],
  examTraps: [
    {
      trap: "`Pod` 루트의 `spec.restartPolicy: Never` 때문에 `initContainers`의 `restartPolicy: Always`도 무시될 것이라 오해",
      reason:
        "네이티브 Sidecar의 `initContainers[*].restartPolicy: Always`는 `Pod` 레벨 `restartPolicy`와 무관하게 Sidecar를 상시 유지하며, 메인 작업이 끝나면 `kubelet`이 안전하게 종료합니다.",
      fix: "`Job` 템플릿(`restartPolicy: Never` 또는 `OnFailure`) 안에서도 Sidecar에만 `restartPolicy: Always`를 그대로 쓰면 됩니다.",
    },
    {
      trap: "로그 Sidecar에서 `tail -f` 대신 `cat`을 써서 Sidecar가 즉시 종료(`CrashLoopBackOff`)됨",
      reason:
        "`cat`은 현재 파일 끝까지 읽자마자 프로세스를 끝내므로 상시 스트리밍을 하지 못하고 계속 재시작됩니다.",
      fix: "로그 중계 Sidecar에는 반드시 `tail -n+1 -F <file>`처럼 파일을 계속 추적하는 명령을 넣으세요.",
    },
    {
      trap: "네이티브 Sidecar 리소스를 일반 Init처럼 `max` 계산에 넣었다가 스케줄링 용량 계산 오류",
      reason:
        "네이티브 Sidecar(`restartPolicy: Always`)는 메인 앱이 도는 동안에도 메모리를 함께 쓰므로 일반 컨테이너 합계(`sum`)에 들어갑니다.",
      fix: "`Pod` 유효 리소스는 `max(sum(app + native_sidecar), max(normal_init))` 기준으로 계산하세요.",
    },
  ],
  watchChecklist: [
    "Sidecar(기능 확장), Adapter(출력 정규화), Ambassador(외부 프록시)의 차이를 예시와 함께 구분할 수 있다.",
    "`emptyDir`과 `tail -n+1 -F`로 파일 로그를 `kubectl logs -c <sidecar>`로 끌어올리는 YAML을 작성할 수 있다.",
    "네이티브 Sidecar(`initContainers` + `restartPolicy: Always`)가 기동·종료 순서 및 `Job` 미종료 문제를 어떻게 해결하는지 안다.",
    "네이티브 Sidecar는 Probe를 쓸 수 있고, 유효 리소스 합산(`sum`)에 포함됨을 기억한다.",
  ],
  officialDocs: [
    {
      label: "Sidecar Containers (Native Sidecars)",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/",
    },
    {
      label: "Logging Architecture — Sidecar Container with a Logging Agent",
      url: "https://kubernetes.io/docs/concepts/cluster-administration/logging/#sidecar-container-with-logging-agent",
    },
    {
      label: "Init Containers",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/init-containers/",
    },
  ],
};
