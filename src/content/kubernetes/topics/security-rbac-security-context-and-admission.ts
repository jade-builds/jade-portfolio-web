import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "security-rbac-security-context-and-admission",
  sectionId: "security-rbac",
  title: "SecurityContext(runAsNonRoot/capabilities)와 Pod Security Standards",
  subtitle:
    "Pod/Container 레벨 SecurityContext 우선순위, Linux Capabilities 최소 권한 부여, 그리고 Pod Security Admission 3단계 등급",
  updatedAt: "2026-12-22",
  estimatedMinutes: 11,
  preWatchSummary:
    "RBAC이 'API 서버에 무엇을 요청할 수 있는지'를 통제한다면, `SecurityContext`는 **'컨테이너가 노드 리눅스 커널 위에서 어떤 OS 권한으로 실행되는지'**를 통제합니다. 가장 먼저 외워야 할 점은 `spec.securityContext`(`Pod` 레벨)와 `spec.containers[*].securityContext`(컨테이너 레벨)가 따로 있다는 것입니다. `runAsUser`나 `runAsNonRoot`는 양쪽 다 쓸 수 있고 겹치면 컨테이너 설정이 이깁니다. 반면 **`capabilities`와 `allowPrivilegeEscalation`은 오직 컨테이너 레벨에만 있습니다.** 클러스터 차원에서는 네임스페이스 라벨 기반의 `Pod Security Standards`가 위험한 `Pod` 생성을 입구에서 막아 줍니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`Pod` 레벨은 `fsGroup`·공통 기본값을, 컨테이너 레벨은 `capabilities`·`allowPrivilegeEscalation`·`readOnlyRootFilesystem`을 제어합니다.",
    },
    {
      label: "보안 표준",
      text: "`Pod Security Admission`은 네임스페이스 라벨(`enforce=restricted` 등)로 `runAsNonRoot`·`drop: ALL`·`seccompProfile`을 입구에서 검사합니다.",
    },
    {
      label: "실전 포인트",
      text: "비루트 강제 시 `runAsUser`를 함께 확인하고, `readOnlyRootFilesystem: true`에는 쓰기 폴더용 `emptyDir`을 마운트합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "pod-vs-container-security-context",
      term: "`Pod` 레벨 vs 컨테이너 레벨 `SecurityContext` 계층과 우선순위",
      englishTerm: "PodSecurityContext vs SecurityContext",
      oneLineDef:
        "`Pod` 레벨(`spec.securityContext`)은 모든 컨테이너와 볼륨(`fsGroup`)의 공통 기본값입니다. 컨테이너 레벨(`containers[*].securityContext`)은 개별 컨테이너 설정을 덮어쓰고 커널 권한을 세밀하게 제어합니다.",
      whyItExists:
        "`fsGroup`처럼 `Pod` 전체에 걸 설정과 `capabilities`처럼 컨테이너에만 넣을 설정을 잘못된 위치에 적으면 생성이 거부됩니다.",
      howItWorks: [
        "1단계 — 공통 기본값 하달 (Pod SecurityContext): `spec.securityContext`가 모든 컨테이너와 볼륨(`fsGroup`)에 기본 보안 값을 내려줍니다.",
        "2단계 — 개별 덮어쓰기 (Container SecurityContext): 컨테이너에 같은 필드(`runAsUser` 등)가 있으면 `Pod` 설정을 덮어씁니다.",
        "3단계 — 비루트 검사 (kubelet): `runAsNonRoot: true`일 때 이미지 기본 UID가 `0`이면 `runAsUser` 지정 없이는 실행이 거부됩니다.",
      ],
      comparison: {
        title: "`Pod` 레벨 vs 컨테이너 레벨 `SecurityContext` 필드 위치",
        headers: ["필드명", "`Pod` 레벨 (`spec.securityContext`)", "컨테이너 레벨 (`containers[*].securityContext`)"],
        rows: [
          [
            "`runAsUser` · `runAsGroup` · `runAsNonRoot` · `seccompProfile`",
            "가능 (`Pod` 전체 기본값)",
            "가능 (`Pod` 레벨 값 덮어씀)",
          ],
          [
            "`fsGroup`",
            "**가능 (`Pod` 전용)**",
            "불가 (필드 없음)",
          ],
          [
            "`capabilities` · `allowPrivilegeEscalation` · `privileged`",
            "불가 (필드 없음)",
            "**가능 (컨테이너 전용)**",
          ],
          [
            "`readOnlyRootFilesystem`",
            "불가 (필드 없음)",
            "**가능 (컨테이너 전용)**",
          ],
        ],
      },
      mentalModel:
        "`Pod` `securityContext`는 '사내 공통 복장 규정과 공용 사물함 열쇠(`fsGroup`)'입니다. 컨테이너 `securityContext`는 '개별 작업자의 안전장비(`capabilities`, `readOnlyRootFilesystem`)'이며, 개인 지정 값이 공통 규정을 덮어씁니다.",
    },
    {
      id: "linux-capabilities-and-nonroot",
      term: "Linux Capabilities(`add` / `drop`) 최소 권한 제어",
      englishTerm: "POSIX Capabilities · Fine-Grained Kernel Privileges",
      oneLineDef:
        "Linux Capabilities는 루트 권한을 잘게 쪼개 놓은 커널 기능 목록입니다. 기본 권한을 모두 버린(`drop: [\"ALL\"]`) 뒤 꼭 필요한 기능만 골라 추가(`add`)하는 것이 원칙입니다.",
      whyItExists:
        "80포트 바인딩이나 시간 변경 하나 때문에 컨테이너에 전체 `root`나 `privileged: true`를 주면 탈출 시 호스트 커널이 통째로 뚫립니다.",
      howItWorks: [
        "1단계 — 기본 권한 제거 (capabilities.drop): 컨테이너 런타임이 주는 기본 커널 권한을 `drop: [\"ALL\"]`로 먼저 비웁니다.",
        "2단계 — 최소 권한 추가 (capabilities.add): `NET_BIND_SERVICE`·`NET_ADMIN` 등 필요한 권한만 `CAP_` 없이 더합니다.",
        "3단계 — 커널 마스크 적용 (kubelet): 최종 계산된 Capabilities 마스크를 리눅스 커널에 적용해 프로세스를 띄웁니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "capabilities.drop",
          role: "컨테이너에서 제거할 커널 권한 목록입니다(표준 권장값 `[\"ALL\"]`).",
          example: "drop: [\"ALL\"]",
        },
        {
          name: "capabilities.add",
          role: "필요한 커널 권한만 추가로 부여할 때 씁니다(`NET_ADMIN`, `SYS_TIME` 등).",
          example: "add: [\"NET_BIND_SERVICE\"]",
        },
        {
          name: "privileged: true",
          role: "호스트의 거의 모든 장치와 커널 권한을 열어 줍니다(특수 시스템 외 금지).",
          example: "privileged: false",
        },
      ],
      mentalModel:
        "`root` 권한이 '건물 전체 마스터키'라면 `capabilities`는 '전등 스위치 키', '네트워크 설정 키(`NET_ADMIN`)', '시계 조절 키(`SYS_TIME`)'로 나눈 열쇠 꾸러미입니다. 모든 열쇠를 반납(`drop: [\"ALL\"]`)하고 필요한 열쇠만 빌리는 것이 원칙입니다.",
    },
    {
      id: "privilege-escalation-and-readonly-rootfs",
      term: "`allowPrivilegeEscalation: false`와 `readOnlyRootFilesystem: true`",
      englishTerm: "NoNewPrivs & Immutable Container RootFS",
      oneLineDef:
        "`allowPrivilegeEscalation: false`는 자식 프로세스가 부모보다 높은 권한을 얻지 못하게 막습니다. `readOnlyRootFilesystem: true`는 컨테이너 루트 폴더에 파일을 쓰거나 고치는 것을 차단합니다.",
      whyItExists:
        "앱 취약점으로 침투한 공격자가 `setuid` 바이너리로 권한을 높이거나 컨테이너 루트 디렉터리에 악성 파일을 심어 변조할 수 있습니다.",
      howItWorks: [
        "1단계 — 권한 상승 차단 (Kernel no_new_privs): `allowPrivilegeEscalation: false`가 자식 프로세스의 권한 상승을 막습니다.",
        "2단계 — 루트 경로 잠금 (Container RootFS): `readOnlyRootFilesystem: true`가 컨테이너 이미지 루트 경로를 읽기 전용으로 잠급니다.",
        "3단계 — 임시 쓰기 분리 (emptyDir Volume): 앱이 임시 파일을 써야 하는 경로(`/tmp` 등)만 `emptyDir` 볼륨으로 마운트해 쓰기를 허용합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "allowPrivilegeEscalation: false",
          role: "자식 프로세스의 권한 상승을 막습니다(`Restricted` 등급 필수).",
          example: "allowPrivilegeEscalation: false",
        },
        {
          name: "readOnlyRootFilesystem: true",
          role: "컨테이너 루트 파일시스템 쓰기를 차단합니다(필요 시 `emptyDir` 추가).",
          example: "readOnlyRootFilesystem: true",
        },
      ],
      mentalModel:
        "`allowPrivilegeEscalation: false`는 '인턴이 어떤 도구를 주워도 팀장 권한을 못 쓰게 막는 잠금'입니다. `readOnlyRootFilesystem: true`는 '매장 벽을 유리로 봉인하고 지정된 메모장(`emptyDir`)에만 쓰게 하는 규칙'입니다.",
    },
    {
      id: "pod-security-standards-admission",
      term: "`Pod Security Standards`(PSS) 3단계와 `Pod Security Admission`(PSA)",
      englishTerm: "Privileged · Baseline · Restricted & Namespace Labels",
      oneLineDef:
        "내장 보안 검사기인 `Pod Security Admission`(`PSA`)은 네임스페이스 라벨(`enforce`, `audit`, `warn`)을 보고 `Pod`가 3단계 보안 기준(`Privileged`, `Baseline`, `Restricted`)을 통과하는지 검사합니다.",
      whyItExists:
        "`PodSecurityPolicy`가 1.25에서 폐기된 뒤 별도 추가 설치 없이 네임스페이스 입구에서 위험한 `Pod` 생성을 막을 표준 장치가 필요합니다.",
      howItWorks: [
        "1단계 — 등급 지정 (Namespace 라벨): 네임스페이스에 `pod-security.kubernetes.io/enforce`(또는 `warn`, `audit`) 라벨을 붙입니다.",
        "2단계 — 입구 검사 (PSA Controller): `Pod` 생성 요청이 API 서버에 들어오면 내장 PSA 컨트롤러가 해당 보안 등급을 검사합니다.",
        "3단계 — 거부·경고 처리 (kube-apiserver): 위반 시 `enforce`는 생성을 거부하고, `warn`·`audit`는 터미널 경고 출력이나 감사 로그를 남깁니다.",
      ],
      comparison: {
        title: "Pod Security Standards 3단계 기준 비교",
        headers: ["보안 등급", "주요 제한 내용", "어울리는 워크로드"],
        rows: [
          [
            "`Privileged`",
            "제한 없음",
            "시스템·인프라 네임스페이스 (`kube-system` 등)",
          ],
          [
            "`Baseline`",
            "`privileged`, `hostPath`, `hostNetwork`, 위험 Capabilities 금지",
            "일반 애플리케이션 기본 보호 기준",
          ],
          [
            "`Restricted`",
            "`runAsNonRoot`, `allowPrivilegeEscalation: false`, `drop: ALL`, `seccompProfile` 필수",
            "보안이 중요한 운영 서비스 워크로드",
          ],
        ],
      },
      mentalModel:
        "`PSS`는 '건물 안전 등급(자유 `Privileged`, 기본 `Baseline`, 엄격 `Restricted`)'이고, `PSA`는 '부서 출입문(`Namespace`)에 붙어 있는 자동 심사기(`enforce`/`warn`/`audit`)'입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  NS["Namespace: prod<br/>enforce: restricted, warn: restricted"] --> Gate["Pod Security Admission<br/>생성 전 보안 기준 검사"]:::accent
  Gate -->|"위반 시 생성 거부"| Reject["Blocked!<br/>privileged 또는 root 실행 차단"]:::warn
  Gate -->|"기준 통과"| PodBox
  subgraph PodBox["Pod: secure-api 설정 계층"]
    direction TB
    PodSC["Pod SecurityContext<br/>runAsNonRoot · runAsUser: 1000<br/>fsGroup: 2000 · seccompProfile"]
    ContSC["Container SecurityContext<br/>allowPrivilegeEscalation: false<br/>readOnlyRootFilesystem: true<br/>capabilities drop ALL"]
    PodSC -->|"하위 설정 덮어쓰기 가능"| ContSC
  end

  class Gate accent
  class Reject warn`,
  diagramCaption:
    "Restricted 등급이 적용된 네임스페이스에서는 Pod Security Admission이 Pod와 Container 레벨의 SecurityContext 필수 조건 충족 여부를 검사해 위반 Pod를 차단합니다.",
  triageTable: [
    {
      symptom: "PSA `enforce=restricted` 생성 거부",
      stage: "Admission · RS Pod 생성",
      command: "kubectl describe rs -n <ns>",
      cause: "`runAsNonRoot`, `allowPrivilegeEscalation: false`, `drop: ALL`, `seccompProfile` 중 누락",
    },
    {
      symptom: "`CreateContainerConfigError` (비루트 검증)",
      stage: "Waiting · UID 확인",
      command: "kubectl describe pod <name>",
      cause: "`runAsNonRoot: true`인데 이미지 기본 계정이 `root`(UID `0`)이고 `runAsUser`가 없음",
    },
    {
      symptom: "`ReadOnlyRootFilesystem` 후 `CrashLoop`",
      stage: "컨테이너 실행 · 파일 쓰기",
      command: "kubectl logs <name> --previous",
      cause: "`readOnlyRootFilesystem: true` 상태에서 `/tmp`·`/var/run` 쓰기용 `emptyDir` 미연결",
    },
    {
      symptom: "YAML `unknown field` 적용 실패",
      stage: "API 서버 스키마 검증",
      command: "kubectl explain pod.spec.containers.securityContext",
      cause: "`capabilities`·`allowPrivilegeEscalation`·`readOnlyRootFilesystem`을 `Pod` 레벨에 잘못 적음",
    },
  ],
  coreConcepts: [
    {
      title: "1. `Restricted` 등급 통과 필수 세트 & PSA 라벨",
      summary:
        "`enforce=restricted` 네임스페이스에 `Pod`를 띄우려면 아래 4가지 설정을 세트로 맞춰야 합니다.",
      bullets: [
        "필수 스펙: `runAsNonRoot: true`(필요 시 `runAsUser` 병기) + `allowPrivilegeEscalation: false` + `capabilities.drop: [\"ALL\"]` + `seccompProfile.type: RuntimeDefault`",
        "네임스페이스 라벨은 `pod-security.kubernetes.io/enforce=restricted`·`warn`·`audit` 키를 사용합니다.",
      ],
    },
    {
      title: "2. `capabilities` 작성 위치와 충돌 주의",
      summary:
        "`capabilities`는 반드시 컨테이너 레벨 `securityContext` 아래에 적고 `CAP_` 접두사를 떼고 표기합니다.",
      bullets: [
        "`NET_ADMIN`, `SYS_TIME`, `NET_BIND_SERVICE`는 `containers[*].securityContext.capabilities.add`에 넣습니다.",
        "`privileged: true`나 `SYS_ADMIN`을 추가하면 `allowPrivilegeEscalation: false`와 충돌하므로 함께 쓰지 마세요.",
      ],
    },
    {
      title: "3. `readOnlyRootFilesystem: true` + `emptyDir` 조합",
      summary:
        "루트 파일시스템을 잠그면 임시 파일 쓰기 실패로 `CrashLoopBackOff`가 날 수 있으므로 쓰기 폴더만 열어 줍니다.",
      bullets: [
        "`kubectl logs`로 쓰기 실패 경로(`/var/cache/nginx`, `/var/run`, `/tmp`)를 확인해 `emptyDir` 볼륨을 마운트하세요.",
        "비루트 `Pod`가 볼륨에 쓰지 못하면 `Pod` 레벨 `spec.securityContext.fsGroup`으로 그룹 소유권을 맞춰 줍니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "restricted-compliant-pod-yaml",
      title: "Pod Security Standards Restricted 기준 완전 준수 Pod YAML",
      description:
        "`Pod` 레벨(`runAsNonRoot`, `runAsUser`, `fsGroup`, `seccompProfile`)과 컨테이너 레벨(`allowPrivilegeEscalation`, `drop: ALL`, `readOnlyRootFilesystem`)을 모두 맞춘 표준 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "runAsNonRoot: true",
          note: "`Pod`가 루트(UID `0`)로 실행되는 것을 차단(`Restricted` 필수)",
        },
        {
          token: "allowPrivilegeEscalation: false",
          note: "자식 프로세스 권한 상승 차단(`Restricted` 필수)",
        },
        {
          token: "readOnlyRootFilesystem: true",
          note: "루트 파일시스템 쓰기를 잠그고 `/tmp`는 `emptyDir`로 분리",
        },
        {
          token: 'drop: ["ALL"]',
          note: "모든 기본 Linux Capabilities 제거(`Restricted` 필수)",
        },
      ],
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
        "`Pod` 레벨에서 `runAsUser: 1000`을 정했더라도 특정 컨테이너에만 `runAsUser: 0`이나 필요한 `Capability`를 주는 구조입니다.",
      language: "yaml",
      highlights: [
        {
          token: "runAsUser: 0",
          note: "컨테이너 레벨 설정이 `Pod` 레벨 `runAsUser: 1000`을 덮어씀",
        },
        {
          token: 'drop: ["ALL"]',
          note: "기본 커널 권한을 모두 비운 뒤 필요한 항목만 선별 추가",
        },
        {
          token: 'add: ["NET_ADMIN", "SYS_TIME"]',
          note: "`CAP_` 접두사를 떼고 컨테이너 레벨에만 권한 추가",
        },
      ],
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
        "`enforce: restricted`를 건 네임스페이스에서 일반 `Pod`가 막히는지 확인하고, 준수 `Pod`의 UID와 `Capability`를 점검합니다.",
      language: "bash",
      highlights: [
        {
          token: "pod-security.kubernetes.io/enforce=restricted",
          note: "가장 엄격한 `Restricted` 등급으로 위반 `Pod` 생성 즉시 차단",
        },
        {
          token: "kubectl exec secure-app -n secure-ns -- id",
          note: "실제 실행 중인 프로세스의 UID·GID·fsGroup 반영 여부 검증",
        },
        {
          token: "CapEff",
          note: "`drop: ALL` 적용 후 커널 유효 Capability 비트마스크(`0`) 확인",
        },
      ],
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
      trap: "`capabilities`나 `allowPrivilegeEscalation`을 `Pod` 레벨(`spec.securityContext`)에 적어 오류 발생",
      reason:
        "`capabilities`, `allowPrivilegeEscalation`, `privileged`, `readOnlyRootFilesystem`은 오직 **컨테이너 레벨**에만 있는 필드입니다.",
      fix: "헷갈리면 `kubectl explain pod.spec.securityContext`와 `kubectl explain pod.spec.containers.securityContext`로 3초 만에 확인하세요.",
    },
    {
      trap: "`nginx`처럼 기본 사용자가 `root`인 이미지에 `runAsNonRoot: true`만 적고 `runAsUser`를 빼먹어 `CreateContainerConfigError` 발생",
      reason:
        "이미지가 `root`(UID `0`)로 시작하려는데 `runAsNonRoot: true`가 이를 막아 컨테이너를 띄우지 못합니다.",
      fix: "비루트 전용 이미지(`nginxinc/nginx-unprivileged` 등)를 쓰거나 `runAsUser: 1000`처럼 비루트 UID를 함께 적으세요.",
    },
    {
      trap: "`readOnlyRootFilesystem: true`를 켠 뒤 앱이 `/tmp`나 `/var/run`에 파일을 못 써서 `CrashLoopBackOff`에 빠짐",
      reason:
        "루트 파일시스템이 읽기 전용으로 잠겨 쓰기 작업이 모두 실패하기 때문입니다.",
      fix: "`kubectl logs`로 쓰기 실패 경로를 찾은 뒤, 그 폴더에 `emptyDir` 볼륨을 마운트해 쓰기 공간만 열어 주세요.",
    },
    {
      trap: "`Deployment`에 `restricted` 위반 설정을 넣었는데 `kubectl apply` 순간 에러가 안 난다고 통과한 줄 암",
      reason:
        "`Deployment` 생성 자체는 `warn` 경고만 띄우고 통과할 수 있습니다. 하지만 하위 `ReplicaSet`이 `Pod`를 만들 때 `enforce`에 걸려 `Pod`가 아예 안 뜹니다.",
      fix: "`Deployment`를 올린 뒤에는 반드시 `kubectl get rs,pods`로 실제 `Pod`가 `Running`까지 떴는지 확인하세요.",
    },
  ],
  watchChecklist: [
    "`Pod` 레벨 `securityContext`와 컨테이너 레벨 `securityContext`의 필드 차이와 덮어쓰기 규칙을 구분할 수 있습니다.",
    "`drop: [\"ALL\"]` 뒤 필요한 `NET_ADMIN`·`NET_BIND_SERVICE`만 넣는 최소 권한 패턴을 작성할 수 있습니다.",
    "`runAsNonRoot: true`를 쓸 때 `root` 기반 이미지에서 `runAsUser`가 왜 필요한지 설명할 수 있습니다.",
    "네임스페이스 라벨(`pod-security.kubernetes.io/enforce=restricted`)로 동작하는 PSA 규칙을 이해합니다.",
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
