import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "security-rbac-security-context-and-admission",
  sectionId: "security-rbac",
  title: "SecurityContext(runAsNonRoot/capabilities)와 Pod Security Standards",
  subtitle:
    "Pod/Container 레벨 SecurityContext 우선순위, Linux Capabilities 최소 권한 제어, 그리고 Pod Security Admission 3단계 프로파일",
  updatedAt: "2026-12-22",
  estimatedMinutes: 11,
  preWatchSummary:
    "RBAC이 'Pod가 Kubernetes API 서버에 무엇을 요청할 수 있는가'를 통제한다면, `SecurityContext`는 **'컨테이너 프로세스가 Worker Node의 Linux 커널 위에서 어떤 OS 권한(UID/GID, Capabilities, 루트 파일시스템 쓰기, 권한 상승)으로 실행되는가'**를 통제합니다. 가장 먼저 머리에 넣어야 할 규칙은 `spec.securityContext`(Pod 레벨)와 `spec.containers[*].securityContext`(Container 레벨)가 따로 존재한다는 점입니다. `runAsUser`나 `runAsNonRoot`는 양쪽 다 설정할 수 있고 충돌 시 Container 레벨이 우선하지만, **`capabilities`와 `allowPrivilegeEscalation`은 오직 Container 레벨에만 존재**합니다. 클러스터 차원에서는 네임스페이스 레이블 기반의 `Pod Security Standards`(`Privileged`/`Baseline`/`Restricted`)가 정책 위반 Pod를 사전에 차단합니다.",
  deepDiveConcepts: [
    {
      id: "pod-vs-container-security-context",
      term: "Pod 레벨 vs Container 레벨 `SecurityContext` 계층과 우선순위",
      englishTerm: "PodSecurityContext vs SecurityContext",
      oneLineDef:
        "Pod 레벨(`spec.securityContext`)은 모든 컨테이너와 볼륨(`fsGroup`)에 공통 기본값을 제공하고, Container 레벨(`spec.containers[*].securityContext`)은 개별 컨테이너에 덮어쓰기(Override) 및 Linux 커널 세부 제어를 적용합니다.",
      whyItExists:
        "한 Pod 안에 앱 컨테이너와 사이드카가 함께 실행될 때 공통 실행 사용자(`runAsUser`)나 공유 볼륨 그룹 소유권(`fsGroup`)은 Pod 단위로 한 번에 지정하고, 특정 컨테이너에만 추가 Capability나 읽기 전용 루트 파일시스템을 적용할 수 있어야 합니다.",
      howItWorks: [
        "Pod 레벨 전용 필드: `fsGroup`(마운트된 볼륨 파일들의 그룹 소유권을 해당 GID로 자동 변경), `supplementalGroups`, `sysctls` 등은 Pod 전체 볼륨·네임스페이스에 걸리므로 `spec.securityContext`에만 존재합니다.",
        "공통 오버라이드 가능 필드: `runAsUser`, `runAsGroup`, `runAsNonRoot`, `seccompProfile`은 Pod 레벨과 Container 레벨 모두에 작성할 수 있습니다. 양쪽 모두 지정되면 **Container 레벨 설정이 Pod 레벨을 덮어씁니다.**",
        "Container 레벨 전용 필드: `capabilities`, `allowPrivilegeEscalation`, `privileged`, `readOnlyRootFilesystem`은 오직 `spec.containers[*].securityContext`(및 `initContainers`)에만 허용됩니다.",
        "UID 지정과 이미지 USER의 상호작용: `runAsUser`를 생략하면 컨테이너 이미지의 `Dockerfile USER` 지시어를 따릅니다. 만약 `nginx` 등 기본 이미지가 `USER root`(UID 0)인데 `runAsNonRoot: true`만 설정하고 `runAsUser`를 지정하지 않으면 kubelet이 `container has runAsNonRoot and image will run as root` 에러(`CreateContainerConfigError`)로 실행을 막습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "runAsUser / runAsGroup",
          role: "컨테이너 프로세스가 실행될 Linux UID / GID 지정 (Pod·Container 모두 가능)",
          example: "runAsUser: 1000, runAsGroup: 3000",
        },
        {
          name: "fsGroup (Pod 레벨 전용)",
          role: "Pod에 마운트된 볼륨 디렉터리/파일의 GID를 맞춰 비루트 컨테이너 쓰기 허용",
          example: "fsGroup: 2000",
        },
        {
          name: "runAsNonRoot: true",
          role: "UID 0(root)으로 실행 시도를 차단해 비루트 실행 강제",
          example: "runAsNonRoot: true",
        },
        {
          name: "seccompProfile.type",
          role: "컨테이너가 호출할 수 있는 Linux 시스템 콜 필터링 (`RuntimeDefault` 권장)",
          example: "seccompProfile: { type: RuntimeDefault }",
        },
      ],
      comparison: {
        title: "Pod 레벨 vs Container 레벨 SecurityContext 주요 필드 배치",
        headers: ["필드명", "Pod 레벨 (`spec.securityContext`)", "Container 레벨 (`containers[*].securityContext`)"],
        rows: [
          [
            "`runAsUser` · `runAsGroup` · `runAsNonRoot`",
            "가능 (Pod 전체 기본값)",
            "가능 (Pod 레벨 값 덮어씀)",
          ],
          [
            "`fsGroup`",
            "**가능 (Pod 전용)**",
            "불가 (필드 없음)",
          ],
          [
            "`capabilities` · `allowPrivilegeEscalation` · `privileged`",
            "불가 (필드 없음)",
            "**가능 (Container 전용)**",
          ],
          [
            "`readOnlyRootFilesystem`",
            "불가 (필드 없음)",
            "**가능 (Container 전용)**",
          ],
        ],
      },
      mentalModel:
        "Pod `securityContext`는 '사내 공통 복장 규정과 공용 사물함 열쇠(`fsGroup`)', Container `securityContext`는 '개별 작업자 안전장비(`capabilities`, `readOnlyRootFilesystem`)'입니다. 개인 작업자의 복장 수치(`runAsUser`)는 개인 지정 값이 사내 공통 규정을 덮어씁니다.",
    },
    {
      id: "linux-capabilities-and-nonroot",
      term: "Linux Capabilities(`add` / `drop`) 최소 권한 제어",
      englishTerm: "POSIX Capabilities · Fine-Grained Kernel Privileges",
      oneLineDef:
        "Linux Capabilities는 루트 권한을 수십 개의 세분화된 커널 권한 조각으로 나눈 것으로, 컨테이너 기본 권한을 모두 제거(`drop: [\"ALL\"]`)한 뒤 꼭 필요한 권한(`NET_BIND_SERVICE`, `NET_ADMIN` 등)만 최소로 추가(`add`)하는 것이 원칙입니다.",
      whyItExists:
        "기존에는 1024번 이하 포트 바인딩이나 네트워크 인터페이스 설정 하나만 필요해도 컨테이너에 `privileged: true`나 전체 `root` 권한을 줘야 해서 호스트 탈출 위험이 컸습니다. Capabilities를 쓰면 비루트/제한된 컨테이너에 필요한 단일 커널 능력만 핀셋으로 부여할 수 있습니다.",
      howItWorks: [
        "컨테이너 런타임 기본값: `containerd` 등 런타임은 기본적으로 `CAP_CHOWN`, `CAP_NET_BIND_SERVICE` 등 제한된 일부 capability만 허용하고 위험한 권한은 뺀 상태로 컨테이너를 띄웁니다.",
        "`drop: [\"ALL\"]` 우선 패턴: 보안 강화(Restricted 프로파일)에서는 런타임이 기본으로 주던 capability까지 전부 버리기 위해 `drop: [\"ALL\"]`을 먼저 선언합니다.",
        "필요한 권한만 선별 `add`: 이후 정말 필요한 capability(예: 80포트 바인딩용 `NET_BIND_SERVICE`, 패킷 라우팅/방화벽 제어용 `NET_ADMIN`, 시스템 시계 변경용 `SYS_TIME`)만 `add` 배열에 넣습니다.",
        "표기 규칙: Kubernetes YAML에서는 보통 `CAP_` 접두사를 떼고 대문자(`NET_ADMIN`, `SYS_TIME`, `ALL`)로 적으며, `ALL`을 drop하는 것과 특정 항목을 add하는 것은 동일 블록에서 함께 사용할 수 있습니다(`drop` 후 `add` 순서로 적용).",
      ],
      keyFieldsOrFlags: [
        {
          name: "capabilities.drop",
          role: "컨테이너에서 제거할 Linux capability 목록 (보안 기준은 `[\"ALL\"]`)",
          example: "drop: [\"ALL\"]",
        },
        {
          name: "capabilities.add",
          role: "컨테이너에 추가로 부여할 capability 목록 (`NET_ADMIN`, `SYS_TIME`, `NET_BIND_SERVICE`)",
          example: "add: [\"NET_BIND_SERVICE\"]",
        },
        {
          name: "privileged: true",
          role: "호스트의 거의 모든 장치·커널 권한을 부여 (특수 시스템 데몬 외 절대 사용 금지)",
          example: "privileged: false",
        },
      ],
      mentalModel:
        "`root` 권한이 '마스터키 한 개'라면 `capabilities`는 '전등 스위치 키', '네트워크 설정 키(`NET_ADMIN`)', '시계 조절 키(`SYS_TIME`)'로 잘게 쪼갠 열쇠 꾸러미입니다. 먼저 모든 열쇠를 반납(`drop: [\"ALL\"]`)하고 작업에 필요한 열쇠 1개만 빌리는 것이 원칙입니다.",
    },
    {
      id: "privilege-escalation-and-readonly-rootfs",
      term: "`allowPrivilegeEscalation: false`와 `readOnlyRootFilesystem: true`",
      englishTerm: "NoNewPrivs & Immutable Container RootFS",
      oneLineDef:
        "`allowPrivilegeEscalation: false`는 자식 프로세스가 `setuid` 바이너리 등을 통해 부모보다 높은 권한을 얻지 못하게 막고, `readOnlyRootFilesystem: true`는 컨테이너 루트 파일시스템에 대한 모든 쓰기·변조를 차단합니다.",
      whyItExists:
        "애플리케이션 취약점으로 쉘을 탈취한 공격자가 가장 먼저 시도하는 행동이 `setuid` 바이너리를 악용한 권한 상승이나 `/usr/bin`·웹 루트 변조 및 악성코드 드롭입니다. 두 플래그를 켜면 쓰기 가능한 임시 디렉터리(`emptyDir`) 외에는 어떤 파일도 수정하거나 권한을 키울 수 없습니다.",
      howItWorks: [
        "`allowPrivilegeEscalation: false`: Linux 커널의 `no_new_privs` 비트를 설정합니다. `execve()` 시스템 콜을 호출할 때 `setuid`/`setgid` 비트나 파일 capability로 권한이 상승하는 것을 커널 차원에서 차단합니다.",
        "제약 사항: `privileged: true`이거나 `CAP_SYS_ADMIN`을 추가하면 `allowPrivilegeEscalation: false`와 충돌해 거부됩니다.",
        "`readOnlyRootFilesystem: true`: 컨테이너 이미지 레이어를 읽기 전용으로 마운트합니다. nginx, java, node 등 런타임 중 `/tmp`, `/var/cache`, `/var/run`에 임시 파일이나 PID 파일을 써야 하는 앱은 반드시 해당 경로들에 `emptyDir` 볼륨을 마운트해 주어야 정상 기동합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "allowPrivilegeEscalation: false",
          role: "자식 프로세스의 권한 상승(setuid/setgid) 차단 (`Restricted` 프로파일 필수)",
          example: "allowPrivilegeEscalation: false",
        },
        {
          name: "readOnlyRootFilesystem: true",
          role: "컨테이너 루트 파일시스템 쓰기 차단 (쓰기 필요 경로는 `emptyDir` 마운트)",
          example: "readOnlyRootFilesystem: true",
        },
      ],
      mentalModel:
        "`allowPrivilegeEscalation: false`는 '인턴이 어떤 도구를 주워도 부장 권한을 못 쓰게 막는 락'이고, `readOnlyRootFilesystem: true`는 '매장 진열대와 벽을 강화유리로 봉인하고 지정된 메모장(`emptyDir`)에만 글씨를 쓰게 하는 것'입니다.",
    },
    {
      id: "pod-security-standards-admission",
      term: "Pod Security Standards(PSS) 3단계와 Pod Security Admission(PSA)",
      englishTerm: "Privileged · Baseline · Restricted & Namespace Labels",
      oneLineDef:
        "Kubernetes 내장 Admission 컨트롤러인 `Pod Security Admission(PSA)`은 네임스페이스에 붙은 레이블(`enforce`, `audit`, `warn`)을 보고 Pod가 3단계 보안 기준(`Privileged`, `Baseline`, `Restricted`)을 통과하는지 검증합니다.",
      whyItExists:
        "구버전 `PodSecurityPolicy(PSP)`는 설정이 복잡하고 RBAC과 얽혀 Kubernetes 1.25에서 완전히 제거되었습니다. 후속 표준인 PSS/PSA는 별도 컨트롤러 설치 없이 네임스페이스 레이블 몇 줄만으로 일관된 클러스터 보안 가드레일을 강제합니다.",
      howItWorks: [
        "`Privileged`: 제한 없음. CNI, 스토리지 드라이버 같은 클러스터 인프라 컴포넌트용입니다.",
        "`Baseline`: 알려진 심각한 권한 상승 경로(`hostNetwork`, `hostPID`, `hostIPC`, `hostPath`, `privileged: true`, 위험 `capabilities` 추가)만 차단하며 기본 앱 호환성을 유지합니다.",
        "`Restricted`: 최신 컨테이너 보안 모범 사례 강제. `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, `capabilities.drop: [\"ALL\"]`(유일하게 `NET_BIND_SERVICE`만 추가 허용), `seccompProfile.type: RuntimeDefault`(또는 `Localhost`)를 모두 만족해야 합니다.",
        "네임스페이스 레이블 모드 3종: `enforce`(위반 시 Pod 생성 거부), `audit`(감사 로그 기록), `warn`(kubectl 경고 출력). 버전 고정(`pod-security.kubernetes.io/enforce-version: latest` 또는 `v1.31`)과 함께 사용합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "pod-security.kubernetes.io/enforce",
          role: "지정된 PSS 프로파일(`privileged` | `baseline` | `restricted`) 위반 Pod 생성 거부",
          example: "pod-security.kubernetes.io/enforce: restricted",
        },
        {
          name: "pod-security.kubernetes.io/warn",
          role: "생성 자체는 허용하되 위반 사항을 사용자 CLI 경고로 출력",
          example: "pod-security.kubernetes.io/warn: restricted",
        },
        {
          name: "pod-security.kubernetes.io/audit",
          role: "API 감사 로그(Audit Log)에 위반 이벤트 기록",
          example: "pod-security.kubernetes.io/audit: baseline",
        },
      ],
      comparison: {
        title: "Pod Security Standards 3단계 프로파일 요약",
        headers: ["프로파일", "핵심 제한 내용", "대상 워크로드"],
        rows: [
          [
            "`Privileged`",
            "제한 없음",
            "시스템·인프라 네임스페이스 (`kube-system` 등)",
          ],
          [
            "`Baseline`",
            "`privileged`, `hostPath`, `hostNetwork`, 위험 Capabilities 차단",
            "일반 애플리케이션 기본 보호선",
          ],
          [
            "`Restricted`",
            "`runAsNonRoot`, `allowPrivilegeEscalation: false`, `drop: ALL`, `seccompProfile` 필수",
            "보안 민감·멀티테넌트 프로덕션 워크로드",
          ],
        ],
      },
      mentalModel:
        "`PSS`는 '건물 안전 등급(자유 `Privileged`, 기본 `Baseline`, 엄격 `Restricted`)', `PSA`는 '부서 출입문(`Namespace`)에 붙어 있는 심사 기준표(`enforce`/`warn`/`audit`)'입니다.",
    },
  ],
  architectureDiagram: `  [Namespace: prod]
   Labels:
     pod-security.kubernetes.io/enforce: restricted
     pod-security.kubernetes.io/warn: restricted
          |
          v  (Pod Security Admission Gate)
  +-------------------------------------------------------------------+
  | Pod: secure-api                                                   |
  |  spec.securityContext (Pod Level)                                 |
  |   +-- runAsNonRoot: true                                          |
  |   +-- runAsUser: 1000                                             |
  |   +-- fsGroup: 2000                                               |
  |   +-- seccompProfile: { type: RuntimeDefault }                    |
  |                                                                   |
  |  spec.containers[0].securityContext (Container Level)             |
  |   +-- allowPrivilegeEscalation: false                             |
  |   +-- readOnlyRootFilesystem: true  (+ emptyDir for /tmp)         |
  |   +-- capabilities: { drop: ["ALL"], add: ["NET_BIND_SERVICE"] }  |
  +-------------------------------------------------------------------+`,
  coreConcepts: [
    {
      title: "1. Restricted 프로파일을 100% 통과하는 4종 세트",
      summary:
        "보안 강화 문제나 `Restricted` 네임스페이스에 Pod를 배포할 때는 아래 4가지 필드를 세트로 기억하세요.",
      bullets: [
        "`runAsNonRoot: true` (이미지가 root면 `runAsUser: 1000` 등 비루트 UID 함께 명시)",
        "`allowPrivilegeEscalation: false`",
        "`capabilities: { drop: [\"ALL\"] }` (80포트 등 필요 시 `add: [\"NET_BIND_SERVICE\"]`만 허용)",
        "`seccompProfile: { type: RuntimeDefault }`",
      ],
    },
    {
      title: "2. Capabilities 설정 시 주의할 스코프와 이름",
      summary:
        "`capabilities`는 반드시 컨테이너의 `securityContext` 아래에 작성해야 하며, Pod 레벨에 적으면 오류가 납니다.",
      bullets: [
        "CKAD에서 자주 출제되는 `NET_ADMIN`, `SYS_TIME`, `NET_BIND_SERVICE`는 `containers[*].securityContext.capabilities.add`에 넣습니다.",
        "`drop: [\"ALL\"]`과 `add: [...]`를 동시에 적으면 전체 제거 후 지정 항목만 다시 허용합니다.",
      ],
    },
    {
      title: "3. `readOnlyRootFilesystem: true` + `emptyDir` 조합",
      summary:
        "루트 파일시스템을 읽기 전용으로 잠그면 앱이 임시 파일을 쓰다 크래시할 수 있습니다.",
      bullets: [
        "로그·캐시·PID 파일 경로(예: `/var/cache/nginx`, `/var/run`, `/tmp`)를 파악해 `emptyDir` 볼륨으로 마운트해 주어야 `CrashLoopBackOff`를 피할 수 있습니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "restricted-compliant-pod-yaml",
      title: "Pod Security Standards Restricted 기준 완전 준수 Pod YAML",
      description:
        "Pod 레벨(`runAsNonRoot`, `runAsUser`, `fsGroup`, `seccompProfile`)과 Container 레벨(`allowPrivilegeEscalation`, `capabilities.drop`, `readOnlyRootFilesystem` + `emptyDir`)을 모두 반영한 표준 템플릿입니다.",
      language: "yaml",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: secure-app
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 1000
    runAsGroup: 3000
    fsGroup: 2000
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: app
      image: busybox:1.36
      command: ["sh", "-c", "id && touch /tmp/ok && sleep 3600"]
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]
      volumeMounts:
        - name: tmp-vol
          mountPath: /tmp
  volumes:
    - name: tmp-vol
      emptyDir: {}`,
    },
    {
      id: "capabilities-net-admin-yaml",
      title: "특정 Linux Capability(`NET_ADMIN` / `SYS_TIME`) 추가 및 오버라이드",
      description:
        "Pod 레벨에서 `runAsUser: 1000`을 주더라도 특정 컨테이너에만 `runAsUser: 0` 또는 특정 Capability를 부여하는 구조입니다.",
      language: "yaml",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: net-tool
spec:
  securityContext:
    runAsUser: 1000
  containers:
    - name: tool
      image: busybox:1.36
      command: ["sleep", "3600"]
      securityContext:
        runAsUser: 0
        capabilities:
          drop: ["ALL"]
          add: ["NET_ADMIN", "SYS_TIME"]`,
    },
    {
      id: "psa-namespace-labels-bash",
      title: "Namespace에 Pod Security Admission(PSA) 레이블 적용 및 검증",
      description:
        "`enforce: restricted`를 건 네임스페이스에서 일반 Pod가 거부되는지 확인하고, 준수 Pod의 UID/Capabilities를 점검합니다.",
      language: "bash",
      code: `# 1. 네임스페이스 생성 및 Restricted PSA 레이블 적용
kubectl create namespace secure-ns
kubectl label namespace secure-ns \\
  pod-security.kubernetes.io/enforce=restricted \\
  pod-security.kubernetes.io/warn=restricted

# 2. 보안 설정 없는 일반 Pod 생성 시도 → Admission 에러로 차단됨
kubectl run plain-nginx --image=nginx:1.27 -n secure-ns

# 3. 보안 설정을 갖춘 Pod 적용 후 실제 UID/GID 및 Capability 확인
kubectl apply -f secure-app.yaml -n secure-ns
kubectl exec secure-app -n secure-ns -- id
kubectl exec secure-app -n secure-ns -- grep CapEff /proc/1/status`,
    },
  ],
  examTraps: [
    {
      trap: "`capabilities`나 `allowPrivilegeEscalation`을 Pod 레벨(`spec.securityContext`)에 작성해 스키마 검증 에러 발생",
      reason:
        "`capabilities`, `allowPrivilegeEscalation`, `privileged`, `readOnlyRootFilesystem`은 오직 **Container 레벨(`spec.containers[*].securityContext`)**에만 존재하는 필드입니다.",
      fix: "작성 전 헷갈리면 `kubectl explain pod.spec.securityContext` vs `kubectl explain pod.spec.containers.securityContext`로 3초 만에 확인하세요.",
    },
    {
      trap: "`nginx`처럼 기본 `USER`가 `root`인 이미지에 `runAsNonRoot: true`만 넣고 `runAsUser`를 생략해 `CreateContainerConfigError` 발생",
      reason:
        "이미지가 root(UID 0)로 시작하려 하는데 `runAsNonRoot: true`가 이를 차단하므로 kubelet이 컨테이너 실행 자체를 거부합니다.",
      fix: "non-root 전용 이미지(예: `nginxinc/nginx-unprivileged`)를 사용하거나 `runAsUser: 1000` 같은 비루트 UID를 함께 명시하세요.",
    },
    {
      trap: "`readOnlyRootFilesystem: true`를 켠 뒤 앱이 `/tmp`나 `/var/run`에 파일을 쓰지 못해 `CrashLoopBackOff`에 빠짐",
      reason:
        "루트 파일시스템 전체가 읽기 전용으로 잠겨 쓰기 작업이 `Read-only file system` 에러를 냅니다.",
      fix: "`kubectl logs`로 쓰기 실패 경로를 확인한 뒤 해당 디렉터리에 `emptyDir` 볼륨을 마운트해 쓰기 공간만 열어 주세요.",
    },
    {
      trap: "Deployment에 PSA `restricted` 위반 스펙을 넣었는데 `kubectl apply` 순간 에러가 안 난다고 통과한 줄 암",
      reason:
        "`Deployment` 생성 자체는 `warn` 경고만 띄우고 통과할 수 있지만, 하위 `ReplicaSet`이 실제 Pod를 만들 때 `enforce`에 막혀 Pod가 아예 생성되지 않습니다.",
      fix: "Deployment 적용 후 반드시 `kubectl get rs,pods`로 실제 Pod가 `Running`까지 올라왔는지 확인하세요.",
    },
  ],
  watchChecklist: [
    "Pod 레벨 `securityContext`(`fsGroup`, 공통 `runAsUser`)와 Container 레벨 `securityContext`(`capabilities`, `allowPrivilegeEscalation`, `readOnlyRootFilesystem`)의 필드 차이와 우선순위를 구분할 수 있다.",
    "`drop: [\"ALL\"]` 후 필요한 `NET_ADMIN`/`NET_BIND_SERVICE`만 추가하는 Capabilities 최소 권한 패턴을 작성할 수 있다.",
    "`runAsNonRoot: true` 설정 시 root 기반 이미지에서 `runAsUser`가 왜 필요한지 설명할 수 있다.",
    "네임스페이스 레이블(`pod-security.kubernetes.io/enforce=restricted`) 기반 Pod Security Admission 동작을 이해한다.",
  ],
  officialDocs: [
    {
      label: "Tasks — Configure a Security Context for a Pod or Container",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/",
    },
    {
      label: "Security — Pod Security Standards",
      url: "https://kubernetes.io/docs/concepts/security/pod-security-standards/",
    },
    {
      label: "Security — Pod Security Admission",
      url: "https://kubernetes.io/docs/concepts/security/pod-security-admission/",
    },
  ],
};
