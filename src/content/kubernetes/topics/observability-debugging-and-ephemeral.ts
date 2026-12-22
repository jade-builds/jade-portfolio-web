import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "observability-debugging-and-ephemeral",
  sectionId: "observability",
  title: "CrashLoopBackOff · Pending · kubectl debug 장애 진단",
  subtitle:
    "상태별 트러블슈팅 플로우차트, 쉘 없는 Distroless 이미지 대응 Ephemeral Container, 노드/복사 디버깅",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "장애 진단에서 시간을 가장 많이 까먹는 실수는 '컨테이너가 실행된 적이 없는 상태'에서 로그를 뒤지거나, 반대로 '셸(`/bin/sh`)조차 없는 최소 이미지(Distroless)'에 `kubectl exec`를 시도하다 막히는 것입니다. 먼저 `Pending`·`ImagePullBackOff`·`CrashLoopBackOff`·`CreateContainerConfigError`를 '스케줄링 전 / 생성 전 / 실행 후' 3단계로 즉시 분기하는 루틴을 고정하고, 이어서 실행 중인 Pod 스펙을 건드리지 않고 디버그 툴셋 컨테이너를 실시간으로 붙이는 `kubectl debug`(Ephemeral Container)와 `--copy-to` 기법을 익히세요.",
  deepDiveConcepts: [
    {
      id: "failure-triage-flowchart",
      term: "Pod 4대 장애 상태별 계층 분기와 Exit Code 판독",
      englishTerm: "Pod Failure Triage & POSIX Exit Codes",
      oneLineDef:
        "장애 원인은 ① 스케줄러 이전(`Pending`), ② kubelet 생성/이미지 단계(`ImagePullBackOff`/`CreateContainerConfigError`), ③ 컨테이너 실행 이후(`CrashLoopBackOff`/`OOMKilled`)로 나뉘며 각 단계의 1순위 명령이 다릅니다.",
      whyItExists:
        "`kubectl get pods`의 `STATUS` 문자열만 보고 추측하면 엉뚱한 설정 파일을 수정하게 됩니다. 각 상태가 컨트롤 플레인과 워커 노드의 어느 파이프라인에서 멈췄는지 매핑하면 한 번의 `describe` 또는 `logs --previous`로 정확한 원인을 짚어낼 수 있습니다.",
      howItWorks: [
        "1단계 `Pending`: `kube-scheduler`가 노드를 못 찾은 상태입니다. `kubectl describe pod`의 `FailedScheduling` 이벤트에서 CPU/Memory 요청량 초과(`Insufficient cpu/memory`), Taint 미허용(`node(s) had untolerated taint`), `nodeSelector`/Affinity 불일치, 바인딩 안 된 PVC(`unbound immediate PersistentVolumeClaims`)를 확인합니다.",
        "2단계 `ImagePullBackOff` / `CreateContainerConfigError`: 노드 배정은 됐지만 `kubelet`/런타임이 컨테이너를 띄우지 못한 상태입니다. 이미지 태그 오타, 프라이빗 레지스트리 `imagePullSecrets` 누락, 존재하지 않는 ConfigMap/Secret 키 참조가 대표 원인이며, `kubectl describe pod` Events가 정확한 키·이미지 주소를 알려줍니다.",
        "3단계 `CrashLoopBackOff` / `Completed` / `Error`: 컨테이너가 시작됐다가 빠르게 죽어 지수 백오프(10s → 20s → 40s ... 최대 5분) 대기 중입니다. `kubectl logs <pod> -p`로 앱 에러를 읽고, `describe`의 `Last State: Terminated`에서 `Reason`과 `Exit Code`를 판독합니다.",
        "주요 Exit Code 해석: `0`(정상 종료 — Deployment에서 계속 돈다면 명령이 일회성이라 즉시 끝난 것), `1`(일반 애플리케이션 오류), `127`(바이너리/명령 경로 없음), `137`(128+9, `SIGKILL` — 대개 `OOMKilled` 메모리 상한 초과), `143`(128+15, `SIGTERM` 정상 종료 시그널 수신).",
      ],
      keyFieldsOrFlags: [
        {
          name: "Last State: Terminated",
          role: "`kubectl describe pod`에서 방금 죽은 컨테이너의 종료 사유(`OOMKilled`/`Error`)와 Exit Code 확인",
          example: "Reason: OOMKilled, Exit Code: 137",
        },
        {
          name: "kubectl get pod -o yaml",
          role: "실제 클러스터에 적용된 `image`, `command`, `args`, `env`, `volumeMounts` 전체 검증",
          example: "kubectl get pod web -o jsonpath='{.status.containerStatuses}'",
        },
        {
          name: "CreateContainerConfigError",
          role: "존재하지 않는 ConfigMap/Secret 또는 잘못된 `key` 참조 시 발생하는 Waiting Reason",
          example: "Couldn't find key DB_PASS in Secret default/app-sec",
        },
        {
          name: "exitCode 137 vs 127",
          role: "`137`은 메모리 limits 초과(`OOMKilled`) 또는 강제 킬, `127`은 잘못된 `command`/`args` 경로",
          example: "resources.limits.memory 증설 또는 command 경로 수정",
        },
      ],
      comparison: {
        title: "Pod STATUS별 발생 단계 및 즉시 확인 체크포인트",
        headers: ["STATUS", "멈춘 위치", "1순위 확인 항목 및 대표 해결책"],
        rows: [
          [
            "`Pending`",
            "`kube-scheduler`",
            "`describe` Events(`FailedScheduling`) → resources, taint, nodeSelector, PVC 확인",
          ],
          [
            "`ImagePullBackOff`",
            "CRI 이미지 Pull",
            "`describe` Events → 이미지명·태그·레지스트리 인증(`imagePullSecrets`) 수정",
          ],
          [
            "`CreateContainerConfigError`",
            "`kubelet` 설정 조립",
            "`describe` Events → 누락된 ConfigMap/Secret 이름 및 key 오타 수정",
          ],
          [
            "`CrashLoopBackOff`",
            "컨테이너 런타임 실행 후",
            "`logs --previous` + `Last State` → 앱 설정 오류, `command` 오타(127), `OOMKilled`(137)",
          ],
        ],
      },
      mentalModel:
        "택배 배송 추적과 같습니다. '배차 대기(`Pending`)'는 기사님 배정 전이고, '물품 누락(`CreateContainerConfigError`/`ImagePullBackOff`)'은 상자 포장을 못 한 상태이며, '배송 중 반송 반복(`CrashLoopBackOff`)'은 출발했는데 목적지 문 앞에서 계속 거부당한 상태입니다.",
    },
    {
      id: "ephemeral-containers-and-kubectl-debug",
      term: "Ephemeral Container와 `kubectl debug` 동작 원리",
      englishTerm: "Ephemeral Containers & Process Namespace Sharing",
      oneLineDef:
        "`kubectl debug -it <pod> --image=<tool>`은 실행 중인 Pod를 재시작하지 않고 `spec.ephemeralContainers` 필드에 임시 디버그 컨테이너를 주입해, 셸 없는 이미지 내부까지 점검하게 해줍니다.",
      whyItExists:
        "운영 보안 강화를 위해 Distroless나 scratch 기반 최소 이미지를 쓰면 이미지 안에 `/bin/sh`, `curl`, `netstat`, `tcpdump` 등이 전혀 없어 `kubectl exec`가 실패합니다. 문제 재현 중인 Pod를 죽여서 새 이미지를 띄우면 장애 상태가 날아가므로, 살아 있는 Pod에 일시적으로 툴킷 컨테이너만 덧붙일 수 있어야 합니다.",
      howItWorks: [
        "기존 Pod 불변성 우회: 일반 `spec.containers` 목록은 Pod 생성 후 추가/삭제가 불가능하지만, `/ephemeralcontainers` 서브리소스(`spec.ephemeralContainers`)는 실행 중인 Pod에도 동적으로 새 컨테이너를 붙일 수 있습니다.",
        "네트워크·PID 네임스페이스 공유(`--target`): Ephemeral Container는 Pod의 네트워크 네임스페이스(`localhost`, Pod IP)를 기본 공유합니다. 여기에 `--target=<container-name>`을 주면 대상 컨테이너의 PID 네임스페이스까지 공유해 `ps aux`로 대상 프로세스를 보고 `/proc/<pid>/root/` 경로로 대상 파일시스템을 열람할 수 있습니다.",
        "원본 파일시스템과 볼륨: Ephemeral Container는 보안·격리상 `ports`, `livenessProbe`, `resources`를 가질 수 없으며, 원본 컨테이너의 `volumeMounts`는 자동 복사되지 않습니다(PID 공유 시 `/proc/<pid>/root`를 통해 접근).",
        "종료 후 잔존 특성: Ephemeral Container는 한 번 추가되면 종료되어도 `spec.ephemeralContainers`에서 삭제할 수 없으며 재시작되지도 않습니다(Pod가 삭제될 때 함께 사라짐).",
      ],
      keyFieldsOrFlags: [
        {
          name: "--image=busybox:1.36 / nicolaka/netshoot",
          role: "디버그에 사용할 툴킷 이미지 지정 (`curl`, `dig`, `ss`, `tcpdump` 등 포함)",
          example: "kubectl debug -it web --image=busybox:1.36",
        },
        {
          name: "--target=<container>",
          role: "대상 컨테이너와 PID 네임스페이스를 공유 (`shareProcessNamespace` 활성화 효과)",
          example: "kubectl debug -it web --image=busybox:1.36 --target=app",
        },
        {
          name: "--profile=general | netadmin | sysadmin",
          role: "디버그 컨테이너에 부여할 보안 권한/Capabilities 프로필 지정 (v1.25+)",
          example: "kubectl debug -it web --image=nicolaka/netshoot --profile=netadmin",
        },
      ],
      mentalModel:
        "Ephemeral Container는 '운행 중인 잠수함(운영 Pod)을 항구로 끌어올려 해체하지 않고, 외부 도킹 해치(`ephemeralContainers`)에 진단 장비가 가득한 작은 점검선(`netshoot`/`busybox`)을 잠깐 도킹해 내부 배관(`localhost`)과 계기판(`--target` PID)을 들여다보는 작업'입니다.",
    },
    {
      id: "copy-to-and-node-debugging",
      term: "복제 Pod 디버깅(`--copy-to`)과 노드 호스트 디버깅(`node/<name>`)",
      englishTerm: "Pod Cloning Debug & Node-Level Troubleshooting",
      oneLineDef:
        "`CrashLoopBackOff`로 1초 만에 죽어 버려 `exec`/`debug`조차 붙일 수 없는 Pod는 `--copy-to`로 `command`를 덮어쓴 복제 Pod를 띄워 조사하고, 노드 커널/네트워크 장애는 `kubectl debug node/<name>`으로 진단합니다.",
      whyItExists:
        "컨테이너가 시작하자마자 크래시 나면 Ephemeral Container가 붙어 있을 시간도 없이 계속 종료되거나, 대상 컨테이너의 `restartPolicy`가 꼬여 있고 Service 트래픽을 건드리지 않고 격리 테스트를 해야 할 때가 있습니다. 이때 원본은 보존하고 스펙만 살짝 바꾼 사본을 만드는 편이 훨씬 안전합니다.",
      howItWorks: [
        "Pod 복제 및 명령 덮어쓰기 (`--copy-to`): `kubectl debug <orig-pod> -it --copy-to=<debug-pod> --container=<c> -- /bin/sh`를 실행하면 원본 Pod의 스펙(볼륨, 환경변수, Secret, ConfigMap)을 그대로 복사한 새 Pod를 생성하되 지정 컨테이너의 진입점만 셸로 바꿉니다.",
        "Service 트래픽 격리 (`--same-node` / 라벨 주의): `--copy-to`로 만든 사본은 기본적으로 원본 라벨을 복사하므로 Service 트래픽이 사본으로 섞일 수 있습니다. `--set-image`나 `--share-processes`와 함께 쓰되, 필요 시 `--replace`로 원본을 교체하거나 테스트 후 사본 Pod를 반드시 삭제해야 합니다.",
        "노드 레벨 디버깅 (`kubectl debug node/<node-name>`): SSH 접속 권한이 없는 클러스터에서도 `hostNetwork`, `hostPID`, `hostIPC`가 켜지고 호스트 루트(`/`)가 `/host`에 마운트된 특권 디버그 Pod를 해당 노드에 띄워 `chroot /host`로 `kubelet` 로그(`journalctl -u kubelet`)나 `crictl`을 점검할 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "--copy-to=<new-pod>",
          role: "원본 Pod와 동일한 설정을 복제한 별도 디버그 Pod 생성 (원본 무손상)",
          example: "kubectl debug broken -it --copy-to=broken-dbg -- /bin/sh",
        },
        {
          name: "--share-processes",
          role: "`--copy-to`와 함께 사용하여 복제본 전체 컨테이너의 PID 네임스페이스 공유",
          example: "kubectl debug app -it --copy-to=app-dbg --share-processes --image=busybox",
        },
        {
          name: "--set-image",
          role: "`--copy-to` 복제 시 특정 컨테이너의 이미지만 디버그/신규 이미지로 교체",
          example: "--set-image=app=busybox:1.36",
        },
        {
          name: "node/<node-name>",
          role: "Worker Node 호스트 파일시스템(`/host`)과 네트워크 스택에 진입하는 특권 디버그 Pod 생성",
          example: "kubectl debug node/worker-01 -it --image=ubuntu",
        },
      ],
      comparison: {
        title: "`kubectl exec` vs `kubectl debug`(Ephemeral) vs `--copy-to` 선택 기준",
        headers: ["기법", "원본 Pod 영향", "언제 사용하는가"],
        rows: [
          [
            "`kubectl exec`",
            "영향 없음 (기존 컨테이너 내부 실행)",
            "컨테이너가 `Running` 중이고 이미지 안에 `/bin/sh`·도구가 있을 때",
          ],
          [
            "`kubectl debug` (Ephemeral)",
            "재시작 없음 (원본 Pod에 임시 컨테이너 추가)",
            "컨테이너는 살아 있지만 Distroless/경량 이미지라 셸·네트워크 도구가 없을 때",
          ],
          [
            "`kubectl debug --copy-to`",
            "원본 보존 · 별도 사본 Pod 생성",
            "기동 즉시 죽어(`CrashLoopBackOff`) 접속 불가하거나 command/이미지를 바꿔 실험할 때",
          ],
        ],
      },
      mentalModel:
        "Ephemeral이 '돌아가는 차에 진단 단말기 꽂기'라면, `--copy-to`는 '시동이 1초 만에 꺼지는 사고 차량을 그대로 둔 채, 같은 부품(ConfigMap/Secret/Volume)을 끼운 복제 테스트카를 옆 트랙에 세워 수동 시동(`/bin/sh`)으로 원인을 찾는 것'입니다.",
    },
  ],
  architectureDiagram: `  [Pod 상태 이상 감지: kubectl get pods]
           |
           +--- Pending -----------------> [describe pod -> Events: FailedScheduling]
           |                                (CPU/Mem 부족, Taint, nodeSelector, PVC 미바인딩)
           |
           +--- ImagePullBackOff / ------> [describe pod -> Events: ErrImagePull / Key 누락]
           |    CreateContainerConfigError  (이미지 태그 오타, Secret/ConfigMap 확인)
           |
           +--- CrashLoopBackOff --------> [logs -p] + [describe -> Last State / Exit Code]
                                            (137: OOMKilled, 127: 명령어 없음, 1: 앱 오류)
                                                |
                 +------------------------------+------------------------------+
                 | 실행 중이나 셸 없음 (Distroless)                             | 기동 즉시 사망 (접속 불가)
                 v                                                             v
     [kubectl debug -it pod --image=busybox --target=app]          [kubectl debug pod -it --copy-to=dbg -- /bin/sh]
     (원본 Pod에 Ephemeral Container 주입 / PID·Net 공유)          (동일 env·volume 복제 사본에서 command 우회 진단)`,
  coreConcepts: [
    {
      title: "1. 쉘이 없는 Distroless 컨테이너 디버깅",
      summary:
        "최신 프로덕션 이미지는 공격 표면 축소를 위해 `/bin/sh`, `curl`, `ls`를 포함하지 않는 경우가 많습니다.",
      bullets: [
        "`kubectl exec -it <pod> -- /bin/sh`가 `executable file not found in $PATH`로 실패하면 당황하지 말고 `kubectl debug`로 전환합니다.",
        "`kubectl debug -it <pod> --image=busybox:1.36 --target=<container>`를 실행하면 대상 컨테이너의 네트워크(`localhost`)와 프로세스 목록(`ps`)을 그대로 보면서 디버깅할 수 있습니다.",
        "대상 컨테이너의 파일시스템이 궁금할 때는 `--target`으로 PID를 공유한 뒤 `/proc/1/root/`(또는 대상 PID의 `/proc/<pid>/root/`) 경로로 접근합니다.",
      ],
    },
    {
      title: "2. Node 및 Control Plane 장애 시 `crictl` / `kubectl debug node`",
      summary:
        "`kubelet`이나 노드 네트워크 이상으로 Pod가 뜨지 않을 때는 노드 단위로 시야를 넓혀야 합니다.",
      bullets: [
        "`kubectl get nodes`에서 노드가 `NotReady`이거나 `MemoryPressure`/`DiskPressure` Taint가 붙어 있는지 확인합니다.",
        "`kubectl debug node/<node> -it --image=ubuntu`는 해당 노드의 호스트 루트를 `/host`에 마운트해 줍니다. 디버깅 후 생성된 `node-debugger-...` Pod는 반드시 수동 삭제해 클러스터를 깨끗하게 유지하세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "debug-triage-checklist",
      title: "CrashLoopBackOff / Pending 표준 트러블슈팅 원라이너",
      description:
        "장애 Pod가 발견됐을 때 불필요한 추측 없이 상태·종료코드·로그·스펙을 순서대로 점검하는 스크립트입니다.",
      language: "bash",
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
        "Distroless 운영 Pod에 툴킷 컨테이너를 붙이거나, 즉시 종료되는 Pod를 복제해 진입점을 셸로 바꿔 진입하는 실전 명령입니다.",
      language: "bash",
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
      trap: "`kubectl debug`로 생성한 `--copy-to` 또는 `node/...` 디버그 Pod를 삭제하지 않고 방치",
      reason:
        "`--copy-to` 사본 Pod는 원본 Pod와 동일한 라벨을 가지므로 Service 엔드포인트에 포함되어 잘못된 응답을 반환하거나 클러스터 자원을 점유할 수 있습니다.",
      fix: "원인 파악이 끝나면 즉시 `kubectl delete pod <debug-pod>`로 임시 디버그 Pod를 정리하고, `kubectl get pods`로 원본만 남았는지 확인하세요.",
    },
    {
      trap: "Ephemeral Container에 `kubectl exec`가 아니라 다시 `kubectl debug`를 걸어 파일시스템이 바로 보일 거라 기대",
      reason:
        "Ephemeral Container는 기본적으로 자체 루트 파일시스템으로 뜨며, `--target=<container>` 없이 실행하면 대상 컨테이너의 PID 및 `/proc/<pid>/root`를 볼 수 없습니다.",
      fix: "대상 컨테이너의 프로세스와 파일시스템까지 확인하려면 반드시 `--target=<container-name>` 플래그를 함께 넘기세요.",
    },
    {
      trap: "`OOMKilled`(Exit Code 137)가 발생했는데 앱 로그만 보며 원인을 못 찾음",
      reason:
        "커널 OOM Killer가 `limits.memory` 초과 순간 프로세스를 `SIGKILL`로 즉시 사살하므로 애플리케이션이 에러 로그를 남길 틈조차 없이 종료됩니다.",
      fix: "`kubectl describe pod`의 `Last State: Terminated / Reason: OOMKilled / Exit Code: 137`을 확인하고, `resources.limits.memory` 조정 또는 메모리 누수 여부를 점검하세요.",
    },
  ],
  watchChecklist: [
    "`Pending`, `ImagePullBackOff`, `CreateContainerConfigError`, `CrashLoopBackOff` 각각의 멈춘 단계와 1순위 명령을 구분할 수 있다.",
    "`Exit Code 137(OOMKilled)`, `127(명령 없음)`, `143(SIGTERM)`, `0(정상 종료)`의 의미를 바로 해석할 수 있다.",
    "`kubectl debug -it <pod> --image=... --target=<c>`로 셸 없는 컨테이너를 재시작 없이 디버깅할 수 있다.",
    "기동 즉시 죽는 Pod에 `--copy-to`를 사용해 동일 환경변수·볼륨 조건에서 수동 셸 검증 후 사본을 정리할 수 있다.",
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
