import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "security-rbac-service-accounts",
  sectionId: "security-rbac",
  title: "ServiceAccount · 토큰 마운트 제어 · Pod 자격 증명",
  subtitle:
    "Pod 안의 앱이 kube-apiserver에 인증할 때 쓰는 ServiceAccount와 단기 토큰 발급, 그리고 불필요한 토큰 마운트 차단",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "사람이 `kubectl`로 클러스터에 접속할 때는 인증서나 로그인 계정(`User`)을 씁니다. 반대로 클러스터 안의 **`Pod`에서 돌아가는 프로그램**이 `kube-apiserver`를 부를 때는 `ServiceAccount`(`SA`)라는 신분증을 씁니다. 모든 네임스페이스에는 `default`라는 기본 `ServiceAccount`가 자동으로 만들어집니다. `Pod`에 `serviceAccountName`을 안 적으면 `default`가 배정되고 인증 토큰이 자동으로 들어갑니다. 하지만 API 서버를 부를 일이 없는 일반 웹 서버에까지 토큰을 넣어 두면 해킹 시 탈취 경로가 됩니다. 그래서 전용 `ServiceAccount`를 나누고 필요 없는 `Pod`에서는 `automountServiceAccountToken: false`로 막아야 합니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`ServiceAccount`는 `Pod`가 `kube-apiserver`에 인증하는 네임스페이스 소속 신분증(`system:serviceaccount:<ns>:<name>`)입니다.",
    },
    {
      label: "토큰 방식",
      text: "1.24+부터는 영구 `Secret` 대신 `TokenRequest` 단기 JWT가 마운트됩니다. 충돌 시 `Pod.spec` 설정이 `SA` 설정을 덮어씁니다.",
    },
    {
      label: "실전 포인트",
      text: "API 호출이 없는 `Pod`는 `automountServiceAccountToken: false`로 잠그고, `SA` YAML에는 `spec:`을 쓰지 않도록 주의합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "service-account-identity-model",
      term: "`User` vs `ServiceAccount` 모델과 네임스페이스 단위 신분",
      englishTerm: "Workload Identity · Namespaced ServiceAccount",
      oneLineDef:
        "`ServiceAccount`는 사람(`User`)과 달리 Kubernetes API 객체로 관리되는 워크로드 신분증입니다. RBAC에서는 `system:serviceaccount:<namespace>:<name>`이라는 이름으로 구별합니다.",
      whyItExists:
        "외부 인증서 체계 없이 클러스터 내부 `Pod`마다 독립된 API 신분증을 네임스페이스 단위로 빠르게 발급·회수하고 최소 권한만 부여해야 합니다.",
      howItWorks: [
        "1단계 — 기본 계정 생성 (Namespace Controller): 새 네임스페이스가 만들어지면 기본 `default` `ServiceAccount`가 자동 생성됩니다.",
        "2단계 — 신분 배정 (Pod Admission): `Pod` 생성 시 `spec.serviceAccountName`을 비우면 `default`가 배정되며 이후 수정할 수 없습니다.",
        "3단계 — 주체 매핑 (kube-apiserver): API 서버가 `Pod`의 요청을 `system:serviceaccount:<ns>:<name>` 주체로 인식해 RBAC에 넘깁니다.",
      ],
      comparison: {
        title: "Normal User vs ServiceAccount 비교",
        headers: ["비교 항목", "Normal User (사람·외부 도구)", "ServiceAccount (Pod·워크로드)"],
        rows: [
          [
            "Kubernetes API 객체 여부",
            "아님 (인증서 등 외부에서 관리)",
            "`v1` API 리소스 (`kubectl get sa`로 관리)",
          ],
          [
            "소속 범위",
            "클러스터 전역 신분",
            "특정 네임스페이스에 소속",
          ],
          [
            "인증 전달 방식",
            "클라이언트 `kubeconfig` 사용",
            "`Pod` 안 특정 경로에 단기 JWT 토큰 자동 마운트",
          ],
        ],
      },
      mentalModel:
        "`User`는 외부 인사 시스템에서 발급하는 '정직원 사원증'입니다. `ServiceAccount`는 특정 부서(`Namespace`) 서버실 안에서만 쓰는 '무인 장비 전용 출입 카드'입니다.",
    },
    {
      id: "bound-service-account-token-projection",
      term: "`TokenRequest` 기반 단기 바운드 토큰과 1.24+ 변경점",
      englishTerm: "Bound Service Account Tokens · Projected Volume",
      oneLineDef:
        "Kubernetes 1.24부터는 `ServiceAccount`를 만들어도 영구 토큰 `Secret`이 생기지 않습니다. 대신 `Pod`가 뜰 때 `TokenRequest` API로 만료 시간이 있는 단기 JWT를 받아 마운트합니다.",
      whyItExists:
        "1.24 이전처럼 만료 기한 없는 토큰을 `Secret`에 영구 저장하면 토큰이 유출됐을 때 회수하기 어려워 장기 침해 위험이 남습니다.",
      howItWorks: [
        "1단계 — 영구 Secret 미생성 (Kubernetes 1.24+): `ServiceAccount`를 만들어도 영구 토큰 `Secret`이 자동으로 생성되지 않습니다.",
        "2단계 — 단기 토큰 발급 (kubelet · TokenRequest): `Pod`가 뜰 때 `TokenRequest` API로 만료 시간이 정해진 단기 JWT를 발급받습니다.",
        "3단계 — 자동 갱신 마운트 (Projected Volume): `/var/run/secrets/.../token` 경로로 마운트되어 만료 전 자동 갱신됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "/var/run/secrets/kubernetes.io/serviceaccount/token",
          role: "`Pod` 안에서 자기 `ServiceAccount`의 JWT 토큰을 읽는 기본 파일 경로입니다.",
          example: "TOKEN=$(cat /var/run/secrets/kubernetes.io/serviceaccount/token)",
        },
        {
          name: "kubectl create token <sa>",
          role: "`TokenRequest` API를 호출해 시간 제한이 있는 단기 토큰을 바로 발급합니다.",
          example: "kubectl create token app-sa --duration=2h -n dev",
        },
        {
          name: "projected.sources[*].serviceAccountToken",
          role: "토큰의 `audience`, `expirationSeconds`, 저장 경로를 직접 정할 때 씁니다.",
          example: "expirationSeconds: 3600, path: api-token",
        },
      ],
      mentalModel:
        "예전 `Secret` 토큰이 '만료일 없는 마스터키 복사본'이었다면, `TokenRequest` 기반 토큰은 '출입하는 동안만 1시간마다 새로 바뀌는 일회용 QR 패스'입니다.",
    },
    {
      id: "automount-token-least-privilege",
      term: "`automountServiceAccountToken: false` 제어와 우선순위 규칙",
      englishTerm: "Token Automount Opt-Out · Precedence",
      oneLineDef:
        "API 서버와 통신할 일이 없는 `Pod`는 `automountServiceAccountToken: false`로 토큰 마운트를 꺼야 합니다. `ServiceAccount`와 `Pod` 양쪽에 설정이 충돌하면 **항상 `Pod` 스펙이 이깁니다.**",
      whyItExists:
        "API 서버를 부를 일 없는 일반 `Pod`에 토큰이 마운트된 채 파일 읽기 취약점이 터지면 공격자가 그 토큰으로 클러스터 API를 호출할 수 있습니다.",
      howItWorks: [
        "1단계 — 마운트 정책 확인 (kubelet): `Pod`를 띄울 때 `Pod.spec`과 연결된 `ServiceAccount`의 자동 마운트 설정을 읽습니다.",
        "2단계 — 비활성화 적용 (kubelet): 한쪽이라도 `automountServiceAccountToken: false`면 토큰 볼륨 마운트를 건너뜁니다.",
        "3단계 — 우선순위 판정 (Pod 우선): 양쪽 설정이 서로 충돌하면 항상 `Pod.spec`의 설정이 `ServiceAccount` 설정을 덮어씁니다.",
      ],
      comparison: {
        title: "`ServiceAccount` vs `Pod` 토큰 자동 마운트 우선순위",
        headers: ["`ServiceAccount` 설정", "`Pod` `spec` 설정", "최종 토큰 마운트 결과"],
        rows: [
          ["미설정 (`true` 기본)", "미설정", "마운트됨"],
          ["`false`", "미설정", "마운트 안 됨"],
          ["`false`", "`true`", "**마운트됨 (`Pod` 설정 우선)**"],
          ["`true` / 미설정", "`false`", "**마운트 안 됨 (`Pod` 설정 우선)**"],
        ],
      },
      mentalModel:
        "부서 내규(`ServiceAccount`)로 출입 카드 발급을 막아 두었더라도, 개별 작업 지시서(`Pod.spec`)에 예외 승인(`true`)이 적혀 있으면 작업 지시서가 우선합니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  subgraph PodSide["Pod: api-client (ns: prod)"]
    direction TB
    SA["serviceAccountName: metrics-sa<br/>단기 토큰 자동 마운트"]
    TokenPath["/var/run/secrets/.../token<br/>kubelet이 만료 전 자동 갱신"]
    NoMount["일반 웹 Pod<br/>automountServiceAccountToken: false"]:::warn
    SA -->|"Projected Volume"| TokenPath
  end
  subgraph Control["Control Plane 검증"]
    direction TB
    API["kube-apiserver<br/>JWT 서명·만료 검증"]:::accent
    RBAC["RBAC 인가 확인<br/>system:serviceaccount:prod:metrics-sa"]
    API --> RBAC
  end
  TokenPath -->|"HTTPS Bearer JWT"| API

  class API accent
  class NoMount warn`,
  diagramCaption:
    "ServiceAccount 토큰이 마운트된 Pod는 kubelet이 갱신해 주는 단기 JWT로 kube-apiserver에 인증하고, API 호출이 불필요한 Pod는 자동 마운트를 비활성화합니다.",
  triageTable: [
    {
      symptom: "`ServiceAccount` 생성 시 `unknown field \"spec\"`",
      stage: "API 서버 스키마 검증",
      command: "kubectl explain serviceaccount",
      cause: "`ServiceAccount`는 `spec` 블록이 없으므로 `automountServiceAccountToken`을 최상위에 적어야 함",
    },
    {
      symptom: "`describe sa`에 `Tokens: <none>` 표시",
      stage: "1.24+ 토큰 확인",
      command: "kubectl create token <sa> --duration=1h",
      cause: "1.24+ 정상 동작(영구 `Secret` 미생성) — 실행 중 `Pod` 안에는 단기 `projected` 토큰이 들어감",
    },
    {
      symptom: "`Pod` 내 `/var/run/secrets/.../token` 없음",
      stage: "컨테이너 볼륨 마운트",
      command: "kubectl get pod,sa -n <ns> -o yaml",
      cause: "`ServiceAccount` 또는 `Pod.spec`에 `automountServiceAccountToken: false`가 설정됨",
    },
    {
      symptom: "`Pod`의 `serviceAccountName` 수정 거부",
      stage: "실행 중 Pod 업데이트",
      command: "kubectl replace --force -f pod.yaml",
      cause: "`Pod.spec.serviceAccountName`은 불변 필드이므로 재생성하거나 `Deployment`에 `set serviceaccount` 적용",
    },
  ],
  coreConcepts: [
    {
      title: "1. `ServiceAccount` 빠른 생성과 워크로드 연결",
      summary:
        "명령어로 `ServiceAccount`를 만들고 `Pod`·`Deployment`의 `spec.serviceAccountName`에 연결합니다.",
      bullets: [
        "`kubectl create sa <name> -n <ns>`로 생성하고, `Deployment`에서는 `kubectl set serviceaccount deployment/<dep> <sa>`로 한 번에 바꿀 수 있습니다.",
        "이미 실행 중인 `Pod`의 `serviceAccountName`은 수정 불가이므로 삭제 후 다시 생성해야 합니다.",
      ],
    },
    {
      title: "2. `automountServiceAccountToken` YAML 위치 주의",
      summary:
        "`ServiceAccount` 리소스와 `Pod` 리소스는 이 필드를 적는 들여쓰기 계층이 서로 다릅니다.",
      bullets: [
        "`ServiceAccount`에는 `spec` 블록이 없으므로 `metadata`와 같은 **최상위 레벨**에 `automountServiceAccountToken: false`를 적습니다.",
        "`Pod`에서는 반드시 **`spec` 아래**(`spec.automountServiceAccountToken: false`)에 적어야 합니다.",
      ],
    },
    {
      title: "3. `Pod` 내부에서 토큰 마운트 여부 즉시 확인",
      summary:
        "`kubectl exec`로 기본 토큰 디렉터리 유무를 확인하면 설정 반영 여부를 바로 알 수 있습니다.",
      bullets: [
        "`automountServiceAccountToken: false`가 적용되면 `/var/run/secrets/kubernetes.io/serviceaccount` 경로 자체가 생기지 않습니다.",
        "토큰이 마운트된 `Pod`는 `ca.crt`와 `Authorization: Bearer $(cat .../token)` 헤더로 `kubernetes.default.svc` 호출을 검증합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "sa-no-automount-yaml",
      title: "토큰 자동 마운트를 비활성화한 ServiceAccount & Pod YAML",
      description:
        "`ServiceAccount` 최상위 레벨과 `Pod` `spec` 레벨 각각에 `automountServiceAccountToken: false`를 두는 위치를 확인하세요.",
      language: "yaml",
      highlights: [
        {
          token: "kind: ServiceAccount",
          note: "`ServiceAccount`에는 `spec` 블록이 없어 최상위 레벨에 설정 배치",
        },
        {
          token: "automountServiceAccountToken: false",
          note: "이 계정을 쓰는 `Pod`에 불필요한 API 토큰 자동 마운트 차단",
        },
        {
          token: "serviceAccountName: locked-sa",
          note: "`Pod` `spec` 아래에서 생성 시 연결할 전용 `ServiceAccount` 지정",
        },
      ],
      code: `apiVersion: v1
kind: ServiceAccount
metadata:
  name: locked-sa
  namespace: default
automountServiceAccountToken: false
---
apiVersion: v1
kind: Pod
metadata:
  name: web-no-token
  namespace: default
spec:
  serviceAccountName: locked-sa
  containers:
    - name: nginx
      image: nginx:1.27`,
    },
    {
      id: "sa-cli-and-token-verify",
      title: "ServiceAccount 생성 · 단기 토큰 발급 · 마운트 여부 검증",
      description:
        "1.24+ 클러스터에서 `kubectl create token`으로 토큰을 뽑고, `Pod` 안의 마운트 상태를 확인하는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl set serviceaccount",
          note: "`Deployment` 템플릿의 `serviceAccountName`을 명령형으로 즉시 교체",
        },
        {
          token: "kubectl create token",
          note: "`TokenRequest` API로 만료 시간이 있는 단기 JWT 토큰 수동 발급",
        },
        {
          token: "ls /var/run/secrets/kubernetes.io/serviceaccount",
          note: "토큰 마운트 차단(`No such file`) 또는 정상 주입 여부 검증",
        },
      ],
      code: `# 1. ServiceAccount 생성
kubectl create serviceaccount app-reader -n default

# 2. Deployment에 ServiceAccount 할당 (명령형)
kubectl set serviceaccount deployment/web app-reader

# 3. TokenRequest API로 1시간짜리 단기 토큰 발급 (1.24+ 표준)
kubectl create token app-reader --duration=1h

# 4. Pod에 토큰 디렉터리가 마운트되지 않았는지 검증
kubectl exec web-no-token -- ls /var/run/secrets/kubernetes.io/serviceaccount`,
    },
    {
      id: "pod-projected-token-yaml",
      title: "Projected Volume으로 만료시간·Audience를 지정한 토큰 마운트",
      description:
        "외부 검증용이나 짧은 만료 시간(600초)이 필요할 때 `projected` 볼륨으로 토큰 속성을 직접 조절합니다.",
      language: "yaml",
      highlights: [
        {
          token: "automountServiceAccountToken: false",
          note: "기본 토큰 경로 마운트를 끄고 `projected` 볼륨으로만 한정",
        },
        {
          token: "projected:",
          note: "토큰의 `audience`와 만료 시간을 맞춤 제어하는 볼륨 유형",
        },
        {
          token: "expirationSeconds: 600",
          note: "토큰 유효 수명을 600초(10분) 단기 토큰으로 제한",
        },
      ],
      code: `apiVersion: v1
kind: Pod
metadata:
  name: custom-token-pod
spec:
  serviceAccountName: app-reader
  automountServiceAccountToken: false
  containers:
    - name: app
      image: busybox:1.36
      command: ["sleep", "3600"]
      volumeMounts:
        - name: vault-token
          mountPath: /var/run/secrets/tokens
          readOnly: true
  volumes:
    - name: vault-token
      projected:
        sources:
          - serviceAccountToken:
              audience: api.example.com
              expirationSeconds: 600
              path: token`,
    },
  ],
  examTraps: [
    {
      trap: "`ServiceAccount` YAML에 `spec:`을 만들고 그 아래 `automountServiceAccountToken: false`를 적어 에러 발생",
      reason:
        "`ServiceAccount` 구조에는 `spec` 필드가 아예 없습니다. `unknown field \"spec\"` 오류로 생성이 거부됩니다.",
      fix: "`ServiceAccount`에서는 `metadata`와 같은 맨 바깥 줄에 `automountServiceAccountToken: false`를 적으세요.",
    },
    {
      trap: "1.24+ 클러스터에서 `kubectl describe sa <name>`에 `Tokens: <none>`이 뜬다고 생성 실패로 오해함",
      reason:
        "1.24부터는 영구 토큰 `Secret`을 자동으로 안 만드는 것이 정상입니다. `Pod`가 뜰 때 동적으로 발급됩니다.",
      fix: "수동 토큰이 필요하면 `kubectl create token <sa>`를 쓰세요. 마운트 여부는 `Pod` 내부 경로로 확인하세요.",
    },
    {
      trap: "이미 실행 중인 `Pod`의 YAML을 고쳐 `serviceAccountName`을 바꾸려다 수정 거부 에러 만남",
      reason:
        "`Pod.spec.serviceAccountName`은 처음 만든 뒤에는 바꿀 수 없는 고정 필드입니다.",
      fix: "`kubectl replace --force -f pod.yaml`로 다시 만들거나, `Deployment`에 `kubectl set serviceaccount`를 실행하세요.",
    },
  ],
  watchChecklist: [
    "일반 `User`와 네임스페이스 소속 `ServiceAccount`의 차이 및 `system:serviceaccount:<ns>:<name>` 형식을 압니다.",
    "`Pod`에 `serviceAccountName`을 넣고 `Deployment` 템플릿에서도 올바른 위치에 쓸 수 있습니다.",
    "`ServiceAccount`와 `Pod` 양쪽에서 `automountServiceAccountToken: false`의 위치와 우선순위를 구분할 수 있습니다.",
    "1.24+ 환경에서 `kubectl create token`으로 단기 토큰을 발급할 수 있습니다.",
  ],
  officialDocs: [
    {
      label: "Security — Service Accounts",
      url: "https://kubernetes.io/docs/concepts/security/service-accounts/",
    },
    {
      label: "Tasks — Configure Service Accounts for Pods",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/",
    },
  ],
};
