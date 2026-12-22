import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "multi-container-sidecar-adapter-ambassador",
  sectionId: "multi-container-pods",
  title: "Sidecar · Adapter · Ambassador 패턴과 네이티브 Sidecar",
  subtitle:
    "보조 컨테이너 3대 설계 패턴 구분과 Kubernetes 네이티브 Sidecar(initContainers + restartPolicy: Always)의 기동·종료 보장",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "Multi-Container Pod의 고전적 3대 패턴은 메인 컨테이너와의 '역할 관계'로 구분합니다. 메인 앱의 기능을 확장·보조하면 **Sidecar**(로그 수집·설정 동기화), 메인 앱의 출력 포맷을 외부 표준으로 변환하면 **Adapter**(모니터링 메트릭 포맷 변환), 메인 앱 대신 외부 세계와의 통신을 대리·추상화하면 **Ambassador**(DB/샤딩 프록시)입니다. 또한 기존에는 보조 컨테이너를 일반 `containers`에 넣어 앱과 동시에 종료되거나 Job이 끝나지 않는 문제가 있었지만, Kubernetes v1.29에서 기본 활성화된 **네이티브 Sidecar(`initContainers` + `restartPolicy: Always`)**가 기동/종료 순서와 Job 생명주기 문제를 완전히 해결했습니다.",
  deepDiveConcepts: [
    {
      id: "classic-three-multicontainer-patterns",
      term: "Sidecar · Adapter · Ambassador 3대 설계 패턴 비교",
      englishTerm: "Sidecar, Adapter & Ambassador Design Patterns",
      oneLineDef:
        "세 패턴 모두 같은 Pod 내 네트워크와 볼륨을 공유하는 보조 컨테이너이지만, 기능 확장(Sidecar)·출력 표준화(Adapter)·외부 연결 대리(Ambassador)로 목적이 나뉩니다.",
      whyItExists:
        "비즈니스 로직(메인 앱)에 인프라 관심사(로그 포워딩, Prometheus 메트릭 변환, TLS/mTLS 프록시, DB 샤드 라우팅)를 섞지 않고 별도 재사용 가능한 컨테이너 이미지로 모듈화하기 위함입니다.",
      howItWorks: [
        "Sidecar 패턴 (기능 보강): 메인 컨테이너가 `emptyDir`에 로그를 쓰면 Sidecar 컨테이너(예: Fluent Bit, Filebeat)가 같은 볼륨을 마운트해 로그를 읽어 중앙 수집기로 전송하거나, 주기적으로 원격 Git/Config를 동기화해줍니다.",
        "Adapter 패턴 (인터페이스 변환): 서로 다른 언어·레거시 앱들이 각자 제각각인 포맷으로 로그나 상태 데이터를 남기면, Adapter 컨테이너가 이를 읽어 Prometheus 포맷이나 공통 JSON 스키마 등 외부 표준 형식으로 정규화해 노출합니다.",
        "Ambassador 패턴 (외부 통신 프록시): 메인 앱은 항상 단순하게 `localhost:5432`로만 연결하도록 두고, Ambassador 컨테이너가 환경(dev/prod)에 따라 실제 원격 DB 엔드포인트, 커넥션 풀링(PgBouncer), TLS 암호화 또는 서비스 메시 라우팅을 대신 처리합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Sidecar (보조 확장)",
          role: "메인 컨테이너의 수정 없이 로깅·모니터링·보안·설정 동기화 기능 추가",
          example: "app -> /var/log/app.log <- fluentbit sidecar",
        },
        {
          name: "Adapter (포맷 표준화)",
          role: "이질적인 앱 출력/메트릭을 외부 시스템이 기대하는 단일 표준 인터페이스로 변환",
          example: "legacy app output -> adapter -> /metrics (Prometheus)",
        },
        {
          name: "Ambassador (외부 프록시)",
          role: "메인 앱의 아웃바운드 연결(`localhost`)을 받아 실제 원격 대상(DB/샤드/외부 API)으로 중계",
          example: "app -> localhost:6379 -> ambassador -> remote redis cluster",
        },
      ],
      comparison: {
        title: "Multi-Container 3대 패턴 핵심 비교",
        headers: ["패턴", "데이터/트래픽 방향", "대표 실무 예시"],
        rows: [
          [
            "Sidecar",
            "메인 ↔ 공유 볼륨/로컬호스트 (기능 보강)",
            "로그 포워더(Fluentd), Git-sync, Envoy 인바운드/아웃바운드 보조",
          ],
          [
            "Adapter",
            "메인 출력 → 변환 → 외부 관측 시스템",
            "커스텀 로그/상태 파일을 Prometheus 메트릭 포맷으로 변환",
          ],
          [
            "Ambassador",
            "메인 → `localhost` → Ambassador → 외부 서비스",
            "로컬 프록시(Twemproxy, Cloud SQL Auth Proxy, PgBouncer)",
          ],
        ],
      },
      mentalModel:
        "메인 앱을 '외국인 CEO'라고 하면, **Sidecar**는 일정을 챙기고 회의록을 전송해 주는 '비서', **Adapter**는 CEO가 쓴 비정형 메모를 회사 표준 보고서 양식으로 고쳐 외부에 제출하는 '편집자', **Ambassador**는 CEO가 한국어로 말하면 외부 거래처에 맞춰 협상·연결해 주는 '대외 통역사(대사)'입니다.",
    },
    {
      id: "native-sidecar-init-restart-always",
      term: "네이티브 Sidecar (`initContainers` + `restartPolicy: Always`)",
      englishTerm: "Native Sidecar Containers (KEP-753, v1.29+ Default)",
      oneLineDef:
        "`spec.initContainers` 안에 `restartPolicy: Always`를 지정하면 초기화 후 종료되지 않고, 메인 앱보다 먼저 Ready가 된 뒤 메인 앱이 완전히 끝날 때까지 살아 있는 '네이티브 Sidecar'로 동작합니다.",
      whyItExists:
        "예전처럼 Sidecar를 일반 `spec.containers`에 두면 ① 앱이 Sidecar(프록시/DB 프록시)보다 먼저 떠서 초기 연결에 실패하거나, ② Pod 종료 시 Sidecar가 앱보다 먼저 죽어 마지막 요청·로그가 유실되거나, ③ Job/CronJob에서 메인 작업이 exit 0으로 끝나도 Sidecar가 안 죽어 Pod가 영원히 `NotReady`/`Running`에 머무는 치명적 문제가 있었습니다.",
      howItWorks: [
        "기동 순서 보장: `kubelet`은 `initContainers` 순서대로 네이티브 Sidecar를 시작합니다. 네이티브 Sidecar는 `exit 0`을 기다리지 않고, 자신의 `startupProbe`/`readinessProbe`가 통과해 `Started` & `Ready`가 되면 즉시 다음 Init/앱 컨테이너로 넘어갑니다.",
        "상시 실행 및 독립 재시작: 메인 컨테이너들이 실행되는 동안 네이티브 Sidecar는 백그라운드에서 계속 실행되며, 크래시 시 Pod의 `restartPolicy`와 무관하게(`Never`인 Job에서도) 스스로 재시작합니다.",
        "역순 종료(Graceful Shutdown): Pod가 종료될 때 `kubelet`은 먼저 일반 `containers`에 SIGTERM을 보내 모두 종료될 때까지 기다린 **뒤에** 네이티브 Sidecar들을 기동 역순으로 종료합니다. 마지막 로그 전송과 네트워크 프록시 연결이 끊기지 않습니다.",
        "Job 완료 허용: Kubernetes Job에서 메인 컨테이너가 모두 완료(Succeeded)되면, `kubelet`이 남아 있는 네이티브 Sidecar에 자동으로 SIGTERM을 보내 종료시켜 Job이 깔끔하게 `Completed` 상태로 끝납니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "initContainers[*].restartPolicy: Always",
          role: "해당 Init Container를 네이티브 Sidecar로 동작시키는 핵심 단일 필드 (v1.29+ 기본 GA 수준 활성)",
          example: "initContainers:\n  - name: log-shipper\n    restartPolicy: Always",
        },
        {
          name: "startupProbe / readinessProbe",
          role: "네이티브 Sidecar에서는 일반 Init과 달리 Probe 사용 가능 (기동 순서 게이트 역할)",
          example: "readinessProbe: { tcpSocket: { port: 15001 } }",
        },
      ],
      mentalModel:
        "네이티브 Sidecar는 '공연장 전력·조명 스태프'입니다. 배우(메인 앱)가 무대에 오르기 **전에** 먼저 조명을 켜고 준비 완료 사인(`startupProbe`/`readinessProbe`)을 주며, 공연(Job/Pod)이 **완전히 끝나고 배우들이 다 퇴장한 뒤에야** 마지막으로 불을 끄고 퇴근합니다.",
    },
    {
      id: "legacy-vs-native-sidecar-comparison",
      term: "기존 일반 `containers` Sidecar vs 네이티브 Sidecar 차이",
      englishTerm: "Regular Container Sidecar vs Native Sidecar",
      oneLineDef:
        "기존 방식은 메인 앱과 병렬 기동·병렬 종료되어 순서 제어가 불가능했지만, 네이티브 Sidecar는 '선 기동·후 종료·Job 자동 종료·리소스 합산'이라는 전용 수명주기를 가집니다.",
      whyItExists:
        "CKAD 시험이나 실무 YAML 리뷰에서 두 방식이 혼재되어 있으므로, `initContainers`에 `restartPolicy: Always`가 붙어 있을 때 기존 일반 Init Container 및 일반 Container와 리소스·종료 규칙이 어떻게 달라지는지 정확히 구별해야 합니다.",
      howItWorks: [
        "리소스 계산 차이: 종료되는 일반 Init Container는 `max` 비교만 하지만, 네이티브 Sidecar는 앱과 동시에 계속 떠 있으므로 Pod의 Effective Request/Limit 계산 시 일반 `containers`처럼 **합산(sum)** 됩니다.",
        "일반 Init과의 혼합 순서: `initContainers` 목록에서 [일반 Init A] → [네이티브 Sidecar B] → [일반 Init C] 순으로 적으면, A가 완료(`exit 0`)된 후 B가 기동(Ready 통과)하고, B가 떠 있는 상태에서 C가 실행·완료된 뒤 메인 앱이 뜹니다.",
        "하위 버전 호환성: Kubernetes 1.28(Alpha, 피처 게이트 필요), 1.29(Beta, 기본 활성화), 1.33(GA) 흐름으로 도입되었으므로 클러스터 버전을 `kubectl version`으로 확인하고 적용합니다.",
      ],
      comparison: {
        title: "일반 Container Sidecar vs 네이티브 Sidecar 비교",
        headers: ["비교 항목", "일반 `containers` Sidecar", "네이티브 Sidecar (`initContainers` + `Always`)"],
        rows: [
          [
            "기동 순서",
            "메인 앱과 동시 병렬 시작 (순서 보장 없음)",
            "메인 앱보다 먼저 기동 (`startupProbe` 통과 후 다음 진행)",
          ],
          [
            "종료 순서",
            "메인 앱과 동시 SIGTERM (프록시/로그 조기 종료 위험)",
            "모든 메인 컨테이너 종료 후 역순 종료",
          ],
          [
            "Job/CronJob 완료",
            "Sidecar가 안 끝나면 Job Pod가 영구 미완료",
            "메인 작업 종료 시 kubelet이 Sidecar 자동 종료",
          ],
          [
            "Pod 리소스 계산",
            "`sum(containers)`에 포함",
            "상시 실행이므로 일반 컨테이너들과 함께 `sum`에 포함",
          ],
        ],
      },
      mentalModel:
        "예전 방식(`containers`)은 '배우와 조명팀이 동시에 뛰어 들어가고 동시에 불 끄고 나오는 방식'이라 배우가 어둠 속에서 넘어졌고, 네이티브 Sidecar(`initContainers` + `restartPolicy: Always`)는 '조명팀이 먼저 입장해 불 켜고, 배우 퇴장 후 마지막에 소등하는 정식 무대 절차'입니다.",
    },
  ],
  architectureDiagram: `  [네이티브 Sidecar 수명주기 타임라인 (v1.29+)]

  t0: initContainers[0] (일반 Init) ──> 작업 후 exit 0 종료
                                            |
  t1: initContainers[1] (restartPolicy: Always)
      [Sidecar 기동 & Probe 통과] ══════════╪═══════════════════════════╗
                                            | (계속 실행 유지)           ║
  t2: containers[*] (메인 App 기동)         v                            ║
      [Main App 실행] ──────────────────────> [SIGTERM 수신 & 종료 완료] ║
                                                                         ║
  t3: 모든 메인 App 종료 확인 후 ────────────────────────────────────────╝
      [Sidecar에 SIGTERM 전송 -> 안전한 역순 종료]`,
  coreConcepts: [
    {
      title: "1. 전통적 Sidecar 로그 수집 구성 (CKAD 단골 유형)",
      summary:
        "메인 컨테이너가 `/var/log/app.log`에 쓰는 로그를 Sidecar 컨테이너가 `tail -f`로 `stdout`에 흘려보내 `kubectl logs -c sidecar`로 보게 만드는 패턴입니다.",
      bullets: [
        "Kubernetes의 `kubectl logs`는 컨테이너의 `stdout`/`stderr`만 수집합니다. 레거시 앱이 어쩔 수 없이 로컬 파일에만 로그를 남긴다면, `emptyDir`을 공유해 Sidecar(`busybox`)가 `/bin/sh -c 'tail -n+1 -F /var/log/app.log'`를 돌리면 `kubectl logs`로 조회할 수 있습니다.",
        "두 컨테이너 모두 같은 `emptyDir`을 마운트하되 Sidecar는 `readOnly: true`로 두는 것이 안전합니다.",
      ],
    },
    {
      title: "2. 네이티브 Sidecar가 시험/실무에서 중요한 이유",
      summary:
        "`initContainers` 항목에 `restartPolicy: Always` 한 줄만 추가하면 복잡한 preStop/postStart 핵 없이 기동·종료 순서를 제어합니다.",
      bullets: [
        "특히 Job에서 DB 프록시(Cloud SQL Proxy)나 서비스 메시 프록시를 띄울 때, 메인 배치 컨테이너가 끝나자마자 Pod가 `Completed` 되도록 만들 수 있습니다.",
        "반드시 `startupProbe`나 `readinessProbe`를 함께 두어야 Sidecar가 실제로 준비된 시점에 메인 앱이 시작됩니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "legacy-log-sidecar",
      title: "파일 로그를 stdout으로 중계하는 전통적 Sidecar 패턴",
      description:
        "로컬 파일에만 로그를 기록하는 메인 앱 옆에 `busybox` Sidecar를 붙여 `emptyDir` 파일을 `stdout`으로 스트리밍하는 구성입니다.",
      language: "yaml",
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
        "메인 작업 컨테이너보다 먼저 기동해 HTTP 헬스체크를 통과한 뒤, 메인 Job이 `exit 0`으로 끝나면 자동으로 함께 종료되는 네이티브 Sidecar 예제입니다.",
      language: "yaml",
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
      trap: "Pod 루트의 `spec.restartPolicy: Never` 때문에 `initContainers` 안의 `restartPolicy: Always`도 무시될 것이라 오해",
      reason:
        "네이티브 Sidecar로 지정된 `initContainers[*].restartPolicy: Always`는 Pod 레벨 `restartPolicy`와 독립적으로 Sidecar를 항상 재시작·상시 유지하며, 메인 작업 완료 시에는 kubelet이 안전하게 종료시킵니다.",
      fix: "Job 템플릿(`restartPolicy: Never` 또는 `OnFailure`) 내부에서도 Sidecar 컨테이너에만 `restartPolicy: Always`를 선언할 수 있음을 기억하세요.",
    },
    {
      trap: "Sidecar가 파일 로그를 읽을 때 `tail -f` 대신 일반 `cat`을 써서 Sidecar가 즉시 종료(`Completed`/`CrashLoopBackOff`)됨",
      reason:
        "`cat`은 현재 파일 끝까지 읽고 즉시 프로세스를 종료하므로 상시 실행되는 Sidecar가 아니라 `CrashLoopBackOff` 루프에 빠집니다.",
      fix: "로그 스트리밍 Sidecar에서는 반드시 `tail -n+1 -F <file>`처럼 파일을 계속 추적하는 명령을 사용하세요.",
    },
    {
      trap: "네이티브 Sidecar의 리소스를 일반 Init Container처럼 `max` 계산에 넣었다가 스케줄링/쿼터 계산 오류",
      reason:
        "네이티브 Sidecar(`restartPolicy: Always`)는 메인 컨테이너가 실행되는 동안에도 함께 메모리를 점유하므로 일반 컨테이너 합계에 포함됩니다.",
      fix: "Pod 유효 리소스는 `max(sum(app + native_sidecar), max(normal_init))` 기준으로 계산하세요.",
    },
  ],
  watchChecklist: [
    "Sidecar(기능 확장), Adapter(출력 정규화), Ambassador(외부 프록시)의 역할 차이를 예시와 함께 구분할 수 있다.",
    "`emptyDir` + `tail -n+1 -F`로 파일 로그를 `kubectl logs -c <sidecar>`로 끌어올리는 YAML을 작성할 수 있다.",
    "네이티브 Sidecar(`initContainers` + `restartPolicy: Always`)가 일반 Sidecar의 기동/종료 순서 및 Job 미종료 문제를 어떻게 해결하는지 안다.",
    "네이티브 Sidecar에는 Probe를 붙일 수 있고, 유효 리소스 합산(`sum`)에 포함됨을 기억한다.",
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
