import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "observability-debugging-and-ephemeral",
  sectionId: "observability",
  title: "CrashLoopBackOff · Pending · kubectl debug 장애 진단",
  subtitle:
    "상태별 트러블슈팅 흐름, 셸 없는 Distroless 이미지 대응 Ephemeral Container, 노드/복제 디버깅",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "장애를 진단할 때 가장 흔한 실수는 컨테이너가 뜨지도 않았는데 로그부터 뒤지는 일입니다. 반대로 셸(`/bin/sh`)조차 없는 최소 이미지(Distroless)에 `kubectl exec`를 시도하다 막히기도 합니다. 먼저 `Pending`, `ImagePullBackOff`, `CrashLoopBackOff`, `CreateContainerConfigError`를 스케줄링 전, 생성 전, 실행 후 3단계로 나누어 확인하세요. 이어서 실행 중인 `Pod`를 재시작하지 않고 툴킷을 붙이는 `kubectl debug`와 `--copy-to` 기법을 익히면 어떤 장애도 빠르게 풀 수 있습니다.",
  summaryPoints: [
    {
      label: "단계별 분기",
      text: "`Pending`(스케줄러), `ImagePull`/`ConfigError`(kubelet 생성), `CrashLoopBackOff`(실행 후 종료) 3단계로 나누어 첫 명령을 고릅니다.",
    },
    {
      label: "무중단 디버깅",
      text: "셸 없는 Distroless `Pod`는 `kubectl debug -it --target`으로 Ephemeral 컨테이너를 붙이고, 즉시 죽는 `Pod`는 `--copy-to` 사본으로 우회합니다.",
    },
    {
      label: "실전 포인트",
      text: "`Exit 137`(`OOMKilled`)은 로그가 안 남으므로 `describe` `Last State`를 보고, `--copy-to`·`node/` 디버그 `Pod`는 점검 후 반드시 삭제합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "failure-triage-flowchart",
      term: "Pod 4대 장애 상태별 계층 분기와 Exit Code 판독",
      englishTerm: "Pod Failure Triage & POSIX Exit Codes",
      oneLineDef:
        "장애는 스케줄러(`Pending`), kubelet 생성(`ImagePullBackOff`/`CreateContainerConfigError`), 실행 후(`CrashLoopBackOff`) 3단계로 나뉘며 단계별 첫 명령이 다릅니다.",
      whyItExists:
        "`STATUS`만 보고 감으로 YAML을 고치면 멀쩡한 설정까지 망가뜨립니다. 멈춘 단계에 맞는 첫 명령을 모르면 로그가 없는 상태에서도 `kubectl logs`만 뒤지며 시간을 낭비합니다.",
      howItWorks: [
        "스케줄링 정체 (kube-scheduler): `kube-scheduler`가 노드를 못 찾아 멈추므로 `describe`의 `FailedScheduling`을 봅니다.",
        "생성 단계 오류 (kubelet · CRI): 노드는 잡혔으나 이미지 Pull·`ConfigMap`/`Secret` 조립 실패 시 `kubelet`이 멈춥니다.",
        "실행 후 백오프 (kubelet): 기동 후 즉시 죽어 10초~5분 지수 백오프로 재시도를 반복합니다.",
        "종료 코드 판독 (Exit Code): `logs --previous`와 `Last State`의 Exit Code(`137` OOM, `127` 경로 오류)로 원인을 확정합니다.",
      ],
      comparison: {
        title: "Pod STATUS별 멈춘 위치와 1순위 확인 항목",
        headers: ["STATUS", "멈춘 위치", "1순위 확인 항목 및 대표 해결책"],
        rows: [
          [
            "`Pending`",
            "`kube-scheduler`",
            "`describe` Events(`FailedScheduling`) → 자원, Taint, `nodeSelector`, `PVC` 확인",
          ],
          [
            "`ImagePullBackOff`",
            "CRI 이미지 Pull",
            "`describe` Events → 이미지명·태그·`imagePullSecrets` 수정",
          ],
          [
            "`CreateContainerConfigError`",
            "`kubelet` 설정 조립",
            "`describe` Events → 누락된 `ConfigMap`/`Secret` 이름 및 키 오타 수정",
          ],
          [
            "`CrashLoopBackOff`",
            "컨테이너 실행 후",
            "`logs --previous` + `Last State` → 앱 설정 오류, `command` 오타(`127`), `OOMKilled`(`137`)",
          ],
        ],
      },
      mentalModel:
        "`Pending`은 택배 배차 전, `ImagePullBackOff`·`CreateContainerConfigError`는 포장 누락, `CrashLoopBackOff`는 출발 뒤 문 앞에서 반복 반송되는 상태입니다.",
    },
    {
      id: "ephemeral-containers-and-kubectl-debug",
      term: "Ephemeral Container와 `kubectl debug` 동작 원리",
      englishTerm: "Ephemeral Containers & Process Namespace Sharing",
      oneLineDef:
        "`kubectl debug -it <pod> --image=<tool>`은 실행 중인 `Pod`를 끄지 않고 `spec.ephemeralContainers`에 임시 디버그 컨테이너를 붙여 줍니다.",
      whyItExists:
        "Distroless나 scratch 이미지는 `/bin/sh`와 진단 도구가 없어 `kubectl exec`가 실패합니다. 재현된 `Pod`를 죽이고 다시 띄우면 장애 상태가 사라지므로 무중단 디버깅 수단이 필요합니다.",
      howItWorks: [
        "임시 스펙 주입 (kube-apiserver): 일반 `containers`는 불변이지만 `spec.ephemeralContainers`에는 실행 중에도 추가할 수 있습니다.",
        "네트워크·PID 공유 (Pod Sandbox): `localhost`를 기본 공유하며 `--target`을 주면 대상 PID와 `/proc/<pid>/root`까지 봅니다.",
        "제약 사항 적용 (Ephemeral Spec): 보안·자원 보호를 위해 `ports`, `livenessProbe`, `resources` 필드는 설정할 수 없습니다.",
        "Pod 수명 종속 (Pod Lifecycle): 한 번 붙은 Ephemeral 컨테이너는 개별 삭제나 재시작이 안 되며 `Pod` 삭제 시 함께 사라집니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "--image=busybox:1.36 / nicolaka/netshoot",
          role: "디버깅 도구가 담긴 이미지를 지정합니다(`curl`, `dig`, `tcpdump` 등).",
          example: "kubectl debug -it web --image=busybox:1.36",
        },
        {
          name: "--target=<container>",
          role: "대상 컨테이너와 PID 네임스페이스를 공유해 프로세스와 파일을 함께 봅니다.",
          example: "kubectl debug -it web --image=busybox:1.36 --target=app",
        },
        {
          name: "--profile=general | netadmin | sysadmin",
          role: "디버그 컨테이너에 부여할 권한 프로필을 고릅니다(v1.25+).",
          example: "kubectl debug -it web --image=nicolaka/netshoot --profile=netadmin",
        },
        {
          name: "spec.ephemeralContainers",
          role: "실행 중인 `Pod`에 동적으로 추가되는 임시 디버그 컨테이너 목록 필드입니다.",
          example: "kubectl get pod web -o jsonpath='{.spec.ephemeralContainers[*].name}'",
        },
      ],
      mentalModel:
        "운행 중인 잠수함(운영 `Pod`)을 해체하지 않고 외부 도킹 해치에 진단 장비가 실린 작은 점검선을 잠시 붙여 내부 계기판을 들여다보는 방식입니다.",
    },
    {
      id: "copy-to-and-node-debugging",
      term: "복제 Pod 디버깅(`--copy-to`)과 노드 호스트 디버깅(`node/<name>`)",
      englishTerm: "Pod Cloning Debug & Node-Level Troubleshooting",
      oneLineDef:
        "뜨자마자 죽는 `Pod`는 `--copy-to`로 진입점(`command`)을 바꾼 복제본을 띄워 점검하고, 노드 장애는 `kubectl debug node/<name>`으로 진단합니다.",
      whyItExists:
        "컨테이너가 1초 만에 죽어 버리면 Ephemeral 컨테이너가 붙을 틈이 없습니다. 또한 운영 `Service` 트래픽에 영향을 주지 않고 `command`를 바꿔 실험하거나 노드 호스트를 점검할 수단이 필요합니다.",
      howItWorks: [
        "사본 Pod 생성 (kubectl debug): 볼륨·환경변수를 복제한 새 `Pod`를 띄우고 진입점만 `/bin/sh`로 덮어씁니다.",
        "사본 트래픽 주의 (Service Selector): 원본 라벨이 그대로 복사돼 `Service` 요청을 받을 수 있으므로 점검 후 즉시 삭제합니다.",
        "노드 호스트 점검 (kubectl debug node): `node/<name>`은 `hostNetwork`·`hostPID` 특권 `Pod`를 띄워 호스트 루트를 `/host`에 붙입니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "--copy-to=<new-pod>",
          role: "원본 설정을 그대로 복제한 별도 디버그 `Pod`를 만듭니다(원본 유지).",
          example: "kubectl debug broken -it --copy-to=broken-dbg -- /bin/sh",
        },
        {
          name: "--share-processes",
          role: "`--copy-to` 사본 안의 모든 컨테이너가 PID 공간을 공유하게 합니다.",
          example: "kubectl debug app -it --copy-to=app-dbg --share-processes --image=busybox",
        },
        {
          name: "--set-image",
          role: "`--copy-to` 복제 시 특정 컨테이너의 이미지만 다른 이미지로 바꿉니다.",
          example: "--set-image=app=busybox:1.36",
        },
        {
          name: "node/<node-name>",
          role: "워커 `Node` 호스트 파일시스템(`/host`)과 네트워크에 접속하는 디버그 `Pod`를 띄웁니다.",
          example: "kubectl debug node/worker-01 -it --image=ubuntu",
        },
      ],
      mentalModel:
        "시동이 1초 만에 꺼지는 사고 차량을 그대로 둔 채 같은 부품을 끼운 테스트카를 옆 트랙에서 수동 시동(`/bin/sh`)해 보는 방식이 `--copy-to`입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Status["Pod 이상 상태 감지<br/>kubectl get pods"] --> Pending["Pending<br/>스케줄링 실패"]
  Status --> ImageCfg["ImagePullBackOff /<br/>CreateContainerConfigError"]
  Status --> Crash["CrashLoopBackOff<br/>실행 후 종료"]
  Pending -->|"describe Events"| FixPending["자원 · Taint · PVC 확인"]
  ImageCfg -->|"describe Events"| FixCfg["이미지 · Secret · ConfigMap 확인"]
  Crash -->|"logs -p 및 Exit Code"| Branch{"접속 가능 여부"}
  Branch -->|"셸 없음 Distroless"| Ephemeral["kubectl debug --target<br/>Ephemeral Container 주입"]
  Branch -->|"기동 즉시 종료"| CopyTo["kubectl debug --copy-to<br/>사본 Pod로 셸 우회"]
  class Ephemeral,CopyTo accent
  class Pending,ImageCfg,Crash warn`,
  diagramCaption:
    "Pod 이상 상태에 따라 describe, logs -p, Ephemeral Container, --copy-to 사본 디버깅으로 분기하는 장애 진단 흐름입니다.",
  triageTable: [
    {
      symptom: "`Pending`",
      stage: "스케줄링 전",
      command: "kubectl describe pod <name>",
      cause: "`FailedScheduling` — CPU/메모리 부족, Taint 미허용, `nodeSelector`/`PVC` 불일치",
    },
    {
      symptom: "`CreateContainerConfigError`",
      stage: "컨테이너 조립 전",
      command: "kubectl describe pod <name>",
      cause: "참조한 `ConfigMap`·`Secret` 이름 또는 키 누락",
    },
    {
      symptom: "`OOMKilled` (`Exit 137`)",
      stage: "실행 중 커널 종료",
      command: "kubectl describe pod <name>",
      cause: "`limits.memory` 초과(`SIGKILL`) — 앱 로그 미기록, `Last State` 확인",
    },
    {
      symptom: "Distroless `exec` 실패",
      stage: "셸 미포함 이미지",
      command: "kubectl debug -it <pod> --image=busybox:1.36 --target=<c>",
      cause: "`/bin/sh` 부재 — `Ephemeral Container`로 PID·`/proc/1/root` 접근",
    },
  ],
  coreConcepts: [
    {
      title: "1. exec vs Ephemeral vs --copy-to 선택 기준",
      summary:
        "컨테이너 생존 여부와 셸 유무에 따라 세 가지 접속 수단을 즉시 고릅니다.",
      bullets: [
        "`Running` + 셸 있음 → `kubectl exec -it <pod> -- /bin/sh`로 바로 접속합니다.",
        "`Running` + Distroless → `kubectl debug -it <pod> --image=busybox:1.36 --target=<c>` 후 `/proc/1/root/`로 내부 파일을 봅니다.",
        "기동 즉시 죽음 → `--copy-to`로 복제본을 띄워 `/bin/sh` 우회 검증하고 작업 후 사본을 지웁니다.",
      ],
    },
    {
      title: "2. Node 이상 및 OOMKilled(137) 빠른 확인",
      summary:
        "호스트 레벨 장애와 커널 강제 종료는 앱 로그가 아니라 노드·상태 필드에서 단서를 찾습니다.",
      bullets: [
        "`Exit Code 137`(`OOMKilled`)은 커널이 즉시 `SIGKILL`을 내려 로그가 안 남으므로 `describe`의 `Last State`를 봅니다.",
        "`kubectl debug node/<node> -it --image=ubuntu` 후 `chroot /host`로 `kubelet`을 점검하고 `node-debugger-*` `Pod`를 꼭 삭제하세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "debug-triage-checklist",
      title: "CrashLoopBackOff / Pending 표준 트러블슈팅 원라이너",
      description:
        "장애 `Pod`를 만났을 때 상태, 종료 코드, 직전 로그, 스펙을 순서대로 짚어 나가는 기본 명령 모음입니다.",
      language: "bash",
      highlights: [
        {
          token: "--field-selector=status.phase!=Running",
          note: "`Running`이 아닌 비정상 상태 `Pod`만 빠르게 필터링",
        },
        {
          token: "kubectl logs ... --previous",
          note: "`CrashLoopBackOff` 직전 종료된 컨테이너의 표준 출력 확인",
        },
        {
          token: "-o jsonpath='{.spec.containers[*].command}...'",
          note: "실제 적용된 `command`·`args` 오타 여부를 즉시 추출",
        },
      ],
      code: `# 1. 비정상 Pod만 골라 현황 파악
kubectl get pods -A --field-selector=status.phase!=Running

# 2. Pod Events 및 직전 종료 사유(OOMKilled, Exit Code) 요약 추출
kubectl describe pod broken-pod

# 3. 직전 컨테이너 로그 확인 (멀티 컨테이너면 -c 추가)
kubectl logs broken-pod --previous

# 4. 현재 Pod의 실제 command/args/env/mount 구조만 빠르게 확인
kubectl get pod broken-pod -o jsonpath='{.spec.containers[*].command}{"\\n"}{.spec.containers[*].args}{"\\n"}'`,
    },
    {
      id: "kubectl-debug-patterns",
      title: "Ephemeral Container 주입 및 --copy-to 복제 디버깅",
      description:
        "Distroless 운영 `Pod`에 툴킷을 붙이거나, 즉시 죽는 `Pod`를 복제해 `/bin/sh`로 우회 접속하는 실전 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "--target=app",
          note: "Ephemeral 컨테이너가 대상 컨테이너의 PID·파일(`/proc/1/root`)을 공유",
        },
        {
          token: "--copy-to=crash-pod-debug",
          note: "즉시 죽는 `Pod`의 env·volume을 복사한 사본을 `/bin/sh`로 우회 기동",
        },
        {
          token: "node/worker-01",
          note: "워커 노드 호스트 파일시스템(`/host`)과 `kubelet` 점검용 특권 `Pod` 실행",
        },
        {
          token: "kubectl delete pod crash-pod-debug",
          note: "원본 라벨을 물려받은 디버그 사본이 트래픽을 받지 않도록 즉시 정리",
        },
      ],
      code: `# 1. 셸 없는 실행 중 Pod(app-pod)에 busybox 임시 컨테이너 주입 (PID 네임스페이스 공유)
kubectl debug -it app-pod --image=busybox:1.36 --target=app

# 2. 디버그 컨테이너 내부에서 대상 프로세스 및 로컬 파일시스템 확인 예시
# ps aux
# ls -la /proc/1/root/app
# wget -qO- http://localhost:8080/healthz

# 3. 기동 직후 죽어버리는 Pod를 동일 env/volume 그대로 복제해 /bin/sh로 우회 기동
kubectl debug crash-pod -it --copy-to=crash-pod-debug --container=app -- /bin/sh

# 4. 노드 호스트(worker-01) 파일시스템 및 kubelet 점검 (종료 후 Pod 정리 필수)
kubectl debug node/worker-01 -it --image=busybox:1.36
# 컨테이너 내부: chroot /host
# 사용 후 정리:
kubectl delete pod crash-pod-debug`,
    },
  ],
  examTraps: [
    {
      trap: "`kubectl debug`로 만든 `--copy-to` 또는 `node/...` 디버그 `Pod`를 지우지 않고 방치",
      reason:
        "`--copy-to` 사본은 원본 라벨을 그대로 가지므로 `Service` 엔드포인트에 들어가 잘못된 트래픽을 받을 수 있습니다.",
      fix: "원인을 찾자마자 `kubectl delete pod <debug-pod>`로 정리하고 `kubectl get pods`로 확인하세요.",
    },
    {
      trap: "`kubectl debug`에 `--target`을 빼고 실행해 대상 컨테이너의 프로세스와 파일이 안 보임",
      reason:
        "Ephemeral 컨테이너는 기본값으로 자체 파일시스템만 보며, `--target=<container>`가 있어야 대상의 PID와 `/proc/<pid>/root`를 봅니다.",
      fix: "대상 프로세스나 파일을 보려면 반드시 `--target=<container-name>`을 함께 넘기세요.",
    },
    {
      trap: "`OOMKilled`(Exit Code `137`)가 났는데 앱 로그만 뒤지며 원인을 못 찾음",
      reason:
        "커널 OOM Killer가 `limits.memory` 초과 순간 프로세스를 `SIGKILL`로 즉시 끝내므로 앱이 로그를 남길 틈이 없습니다.",
      fix: "`kubectl describe pod`의 `Last State: Terminated / Reason: OOMKilled`를 보고 `resources.limits.memory`를 조정하세요.",
    },
  ],
  watchChecklist: [
    "`Pending`, `ImagePullBackOff`, `CreateContainerConfigError`, `CrashLoopBackOff`의 멈춘 위치와 1순위 명령을 구분할 수 있다.",
    "`Exit Code 137`(`OOMKilled`), `127`(명령 없음), `143`(`SIGTERM`), `0`(정상 종료)의 뜻을 바로 해석할 수 있다.",
    "`kubectl debug -it <pod> --image=... --target=<c>`로 셸 없는 컨테이너를 재시작 없이 점검할 수 있다.",
    "즉시 죽는 `Pod`를 `--copy-to`로 복제해 셸 검증한 뒤 사본 `Pod`를 깔끔히 삭제할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Ephemeral Containers",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/ephemeral-containers/",
    },
    {
      label: "Debug Running Pods (kubectl debug)",
      url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/",
    },
    {
      label: "Determine the Reason for Pod Failure",
      url: "https://kubernetes.io/docs/tasks/debug/debug-application/determine-reason-pod-failure/",
    },
    {
      label: "kubectl Reference — debug",
      url: "https://kubernetes.io/docs/reference/kubectl/generated/kubectl_debug/",
    },
  ],
};
