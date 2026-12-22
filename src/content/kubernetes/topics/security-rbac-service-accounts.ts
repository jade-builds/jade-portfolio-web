import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "security-rbac-service-accounts",
  sectionId: "security-rbac",
  title: "ServiceAccount · 토큰 마운트 제어 · Pod 자격 증명",
  subtitle:
    "Pod 내부 프로세스가 kube-apiserver에 인증할 때 사용하는 ServiceAccount와 TokenRequest 기반 단기 토큰·자동 마운트 차단 보안",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "사람(개발자·운영자)이 `kubectl`로 클러스터에 접속할 때 클라이언트 인증서나 OIDC를 쓰는 반면, 클러스터 안의 **Pod에서 돌아가는 애플리케이션**이 `kube-apiserver`를 호출할 때는 `ServiceAccount`라는 신분증을 사용합니다. 모든 네임스페이스에는 기본 `default` ServiceAccount가 자동으로 존재하며, Pod에 `serviceAccountName`을 적지 않으면 `default`가 배정되고 토큰이 자동 마운트됩니다. 하지만 외부 API나 일반 웹 서버처럼 Kubernetes API를 호출할 일이 전혀 없는 Pod에까지 토큰이 마운트되면 침해 사고 시 공격 경로가 됩니다. 따라서 전용 ServiceAccount를 분리하고 불필요한 곳에서는 `automountServiceAccountToken: false`로 막는 것이 보안의 출발점입니다.",
  deepDiveConcepts: [
    {
      id: "service-account-identity-model",
      term: "User vs `ServiceAccount` 모델과 네임스페이스 단위 신원",
      englishTerm: "Workload Identity · Namespaced ServiceAccount",
      oneLineDef:
        "`ServiceAccount`는 클러스터 외부 사람(User)과 달리 Kubernetes API 객체로 관리되는 네임스페이스 스코프 워크로드 신원이며, RBAC에서 `system:serviceaccount:<namespace>:<name>` 주체로 식별됩니다.",
      whyItExists:
        "클러스터 내부의 모니터링 에이전트, CI 러너, Ingress Controller가 `kube-apiserver`를 조회·제어하려면 각 워크로드마다 독립적인 인증 주체와 최소 권한을 부여할 수 있어야 합니다. 사람 계정처럼 외부 IdP를 거치지 않고 네임스페이스 안에서 선언형으로 즉시 발급·회수할 수 있도록 `ServiceAccount`가 존재합니다.",
      howItWorks: [
        "네임스페이스당 `default` 자동 생성: 새 네임스페이스를 만들면 `default`라는 이름의 `ServiceAccount`가 자동으로 생성됩니다.",
        "Pod 할당 (`spec.serviceAccountName`): Pod를 생성할 때 `serviceAccountName`을 명시하지 않으면 `default`가 할당됩니다. (구버전 필드 `serviceAccount`는 deprecated 되었으며 `serviceAccountName`을 사용합니다.)",
        "RBAC 주체 형식: 인가(Authorization) 계층에서는 해당 ServiceAccount를 `system:serviceaccount:<ns>:<name>` 사용자명으로 인식합니다.",
        "불변 할당 특성: Pod가 한 번 생성된 뒤에는 실행 중인 Pod의 `spec.serviceAccountName`을 바꿀 수 없으므로, 변경이 필요하면 Pod를 재생성(또는 Deployment 템플릿 수정)해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.serviceAccountName",
          role: "Pod에 바인딩할 동일 네임스페이스 내 ServiceAccount 이름",
          example: "serviceAccountName: metrics-reader",
        },
        {
          name: "imagePullSecrets",
          role: "ServiceAccount에 등록해 해당 SA를 쓰는 모든 Pod가 프라이빗 레지스트리 인증 공유",
          example: "imagePullSecrets: [{ name: regcred }]",
        },
        {
          name: "system:serviceaccount:<ns>:<sa>",
          role: "클러스터 로그 및 RBAC에서 ServiceAccount를 가리키는 정식 Username 형식",
          example: "system:serviceaccount:prod:app-sa",
        },
      ],
      comparison: {
        title: "Normal User vs ServiceAccount 비교",
        headers: ["구분", "Normal User (사람/외부 클라이언트)", "ServiceAccount (Pod/워크로드)"],
        rows: [
          [
            "Kubernetes API 객체 여부",
            "아님 (인증서/OIDC 등 외부에서 관리)",
            "`v1` API 리소스 (`kubectl get sa`로 관리)",
          ],
          [
            "스코프",
            "클러스터 전역 신원",
            "특정 Namespace에 소속",
          ],
          [
            "Pod 마운트 방식",
            "해당 없음 (`kubeconfig` 사용)",
            "Projected Volume 경로에 JWT 토큰 자동 마운트",
          ],
        ],
      },
      mentalModel:
        "`User`는 회사 정직원 사원증(외부 인사 시스템 발급)이고, `ServiceAccount`는 특정 부서(`Namespace`) 서버실 안에서만 쓰는 무인 장비 출입 카드입니다.",
    },
    {
      id: "bound-service-account-token-projection",
      term: "`TokenRequest` API 기반 단기 바운드 토큰과 1.24+ 변경점",
      englishTerm: "Bound Service Account Tokens · Projected Volume",
      oneLineDef:
        "현대 Kubernetes(1.24+)는 `ServiceAccount` 생성 시 영구 토큰 `Secret`을 만들지 않고, Pod 기동 시 `TokenRequest` API를 통해 만료 시간(`expirationSeconds`)과 대상(`audience`)이 제한된 단기 JWT를 Projected Volume으로 마운트합니다.",
      whyItExists:
        "예전처럼 만료 기한 없는 토큰을 `Secret`에 영구 저장해 두면 토큰이 유출됐을 때 회수가 어렵고 Pod가 삭제되어도 토큰이 계속 유효했습니다. `BoundServiceAccountTokenVolume` 방식은 토큰의 수명을 Pod 수명과 만료 시간에 묶고 kubelet이 주기적으로 자동 갱신해 탈취 위험을 크게 줄입니다.",
      howItWorks: [
        "1.24+ Secret 미생성: `kubectl create sa my-sa`를 실행해도 `kubectl get secrets`에 더 이상 자동 토큰 Secret이 생기지 않습니다.",
        "Pod 기동 시 자동 Projected 마운트: kubelet이 Pod를 띄울 때 `TokenRequest` API로 JWT를 발급받아 `/var/run/secrets/kubernetes.io/serviceaccount/` 경로에 `token`, `ca.crt`, `namespace` 파일로 마운트하고 만료 전 자동 로테이션합니다.",
        "수동 단기 토큰 발급 (`kubectl create token`): 테스트나 외부 CI 연동으로 SA 토큰 문자열이 필요할 때는 `kubectl create token <sa> --duration=1h`로 시간 제한 토큰을 발급합니다.",
        "커스텀 `projected` 볼륨: `audience`나 `expirationSeconds`를 직접 제어해야 할 때는 Pod `spec.volumes[*].projected.sources[*].serviceAccountToken`을 명시합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "/var/run/secrets/kubernetes.io/serviceaccount/token",
          role: "Pod 컨테이너 내부에서 자신의 SA JWT 토큰을 읽을 수 있는 기본 경로",
          example: "TOKEN=$(cat /var/run/secrets/kubernetes.io/serviceaccount/token)",
        },
        {
          name: "kubectl create token <sa>",
          role: "TokenRequest API로 단기 ServiceAccount JWT를 즉시 생성하는 CLI",
          example: "kubectl create token app-sa --duration=2h -n dev",
        },
        {
          name: "projected.sources[*].serviceAccountToken",
          role: "토큰의 `audience`, `expirationSeconds`, 마운트 파일 경로를 커스터마이징",
          example: "expirationSeconds: 3600, path: api-token",
        },
      ],
      mentalModel:
        "구버전 Secret 토큰이 '만료일 없는 마스터키 복사본'이었다면, TokenRequest 기반 Projected 토큰은 '출입하는 동안만 1시간마다 새로 갱신되는 일회용 QR 패스'입니다.",
    },
    {
      id: "automount-token-least-privilege",
      term: "`automountServiceAccountToken: false` 제어와 우선순위 규칙",
      englishTerm: "Token Automount Opt-Out · Precedence",
      oneLineDef:
        "Kubernetes API와 통신할 필요가 없는 Pod는 `automountServiceAccountToken: false`로 자격 증명 마운트를 꺼야 하며, ServiceAccount와 Pod 양쪽에 설정이 충돌하면 **Pod 스펙 설정이 항상 우선**합니다.",
      whyItExists:
        "웹 애플리케이션에서 SSRF나 파일 읽기 취약점(LFI)이 터졌을 때 `/var/run/secrets/kubernetes.io/serviceaccount/token` 파일이 존재하면 공격자가 클러스터 API에 접근할 발판을 얻습니다. API 호출이 없는 워크로드에서 토큰 마운트를 원천 차단하는 것은 CKAD 보안 핵심 습관입니다.",
      howItWorks: [
        "ServiceAccount 레벨 설정: 특정 `ServiceAccount`의 `automountServiceAccountToken: false`를 지정하면 해당 SA를 쓰는 모든 Pod에 기본적으로 토큰이 마운트되지 않습니다.",
        "Pod 레벨 설정: `Pod.spec.automountServiceAccountToken: false`를 지정하면 그 Pod만 토큰 마운트를 건너뜁니다.",
        "우선순위 규칙: 만약 SA에 `false`가 설정되어 있더라도 Pod 스펙에 `automountServiceAccountToken: true`가 명시되어 있으면 **Pod 설정이 이겨서 토큰이 마운트**됩니다. 반대로 SA가 `true`(또는 생략)여도 Pod가 `false`면 마운트되지 않습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "ServiceAccount.automountServiceAccountToken",
          role: "ServiceAccount 최상위(metadata와 같은 레벨, spec 아님!)에 위치하는 토큰 마운트 기본값",
          example: "automountServiceAccountToken: false",
        },
        {
          name: "Pod.spec.automountServiceAccountToken",
          role: "개별 Pod 단위의 토큰 마운트 제어 (ServiceAccount 설정보다 우선)",
          example: "spec: { automountServiceAccountToken: false }",
        },
      ],
      comparison: {
        title: "SA vs Pod `automountServiceAccountToken` 우선순위 표",
        headers: ["ServiceAccount 설정", "Pod `spec` 설정", "최종 토큰 마운트 결과"],
        rows: [
          ["미설정 (`true` 기본)", "미설정", "마운트됨"],
          ["`false`", "미설정", "마운트 안 됨"],
          ["`false`", "`true`", "**마운트됨 (Pod 설정 우선)**"],
          ["`true` / 미설정", "`false`", "**마운트 안 됨 (Pod 설정 우선)**"],
        ],
      },
      mentalModel:
        "부서 내규(`ServiceAccount`)로 출입 카드 지급을 금지해 두었더라도, 개별 작업 지시서(`Pod.spec`)에 예외 승인(`true`)이 적혀 있으면 작업 지시서가 우선합니다.",
    },
  ],
  architectureDiagram: `  +-----------------------------------------------------------------+
  | Pod: api-client (ns: prod)                                      |
  |  spec.serviceAccountName: metrics-sa                            |
  |  spec.automountServiceAccountToken: true (default)              |
  |                                                                 |
  |  [Container] --reads--> /var/run/secrets/kubernetes.io/         |
  |                         serviceaccount/{token, ca.crt, ns}      |
  +------------------------------+----------------------------------+
                                 |
         HTTPS + Bearer <JWT>    |  (kubelet auto-rotates via TokenRequest)
                                 v
  +-----------------------------------------------------------------+
  | kube-apiserver                                                  |
  |  AuthN: Verify JWT signature & expiry                           |
  |  Identity: system:serviceaccount:prod:metrics-sa                |
  |  AuthZ: Check RBAC RoleBinding / ClusterRoleBinding             |
  +-----------------------------------------------------------------+`,
  coreConcepts: [
    {
      title: "1. ServiceAccount 빠른 생성과 Deployment/Pod 연결",
      summary:
        "명령형 CLI로 ServiceAccount를 만든 뒤 Deployment나 Pod의 `spec.serviceAccountName`에 연결합니다.",
      bullets: [
        "`kubectl create sa <name> -n <ns>`로 1초 만에 생성할 수 있습니다.",
        "Deployment에서는 `spec.template.spec.serviceAccountName` 위치에 작성해야 생성되는 Pod에 적용됩니다.",
      ],
    },
    {
      title: "2. `automountServiceAccountToken` YAML 위치 주의",
      summary:
        "`ServiceAccount` 객체와 `Pod` 객체에서 `automountServiceAccountToken` 필드의 들여쓰기 계층이 다릅니다.",
      bullets: [
        "`ServiceAccount`에는 `spec` 섹션이 없으므로 `apiVersion`, `kind`, `metadata`와 같은 **최상위 레벨**에 `automountServiceAccountToken: false`를 둡니다.",
        "`Pod`에서는 **`spec` 아래**(`spec.automountServiceAccountToken: false`)에 작성합니다.",
      ],
    },
    {
      title: "3. Pod 내부에서 토큰 존재 여부와 API 호출 검증",
      summary:
        "실제 토큰 마운트 여부는 `kubectl exec`로 `/var/run/secrets/kubernetes.io/serviceaccount` 디렉터리 유무를 보면 즉시 확인됩니다.",
      bullets: [
        "`automountServiceAccountToken: false`가 적용된 Pod에서는 해당 디렉터리 자체가 존재하지 않습니다.",
        "토큰이 마운트된 Pod 안에서는 `curl --cacert .../ca.crt -H \"Authorization: Bearer $(cat .../token)\" https://kubernetes.default.svc/api`로 API 접근을 검증할 수 있습니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "sa-no-automount-yaml",
      title: "토큰 자동 마운트를 비활성화한 ServiceAccount & Pod YAML",
      description:
        "ServiceAccount 최상위 레벨과 Pod `spec` 레벨 각각의 `automountServiceAccountToken: false` 위치를 확인하세요.",
      language: "yaml",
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
        "1.24+ 환경에서 `kubectl create token`으로 토큰을 발급하고, Pod 내부의 마운트 상태를 확인하는 명령입니다.",
      language: "bash",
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
        "외부 서비스 검증용이나 짧은 만료 시간(600초)이 필요한 경우 `projected` 볼륨으로 토큰 속성을 직접 제어합니다.",
      language: "yaml",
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
      trap: "`ServiceAccount` 매니페스트에서 `spec:` 블록을 만들어 그 아래에 `automountServiceAccountToken: false`를 작성함",
      reason:
        "`ServiceAccount` 리소스 스키마에는 `spec` 필드가 존재하지 않아 유효성 검증 에러(`unknown field \"spec\"`)로 적용이 거부됩니다.",
      fix: "`ServiceAccount`에서는 `metadata`와 같은 루트 들여쓰기 레벨에 `automountServiceAccountToken: false`를 두세요. (`kubectl explain sa`로 즉시 확인 가능)",
    },
    {
      trap: "Kubernetes 1.24+ 클러스터에서 `kubectl describe sa <name>`에 `Tokens: <none>`이 뜬다고 SA 생성이 실패한 줄 암",
      reason:
        "1.24부터는 영구 토큰 Secret이 자동 생성되지 않는 것이 정상이며, Pod가 실행될 때 `TokenRequest` API가 동적으로 토큰을 발급해 마운트합니다.",
      fix: "토큰이 필요하면 `kubectl create token <sa>`를 사용하고, Pod 실행 중 토큰 마운트 여부는 Pod 내부 경로 확인 또는 `describe pod`의 `Mounts`를 확인하세요.",
    },
    {
      trap: "실행 중인 Pod의 YAML을 수정해 `serviceAccountName`을 바꾸려다 불변 필드 에러를 만남",
      reason:
        "`Pod.spec.serviceAccountName`은 생성 이후 수정할 수 없는 불변 필드입니다.",
      fix: "`kubectl replace --force -f pod.yaml`로 Pod를 삭제 후 재생성하거나, 상위 Deployment에 `kubectl set serviceaccount deploy/<name> <sa>`를 실행하세요.",
    },
  ],
  watchChecklist: [
    "일반 `User`와 네임스페이스 스코프 `ServiceAccount`의 차이 및 `system:serviceaccount:<ns>:<name>` 형식을 안다.",
    "Pod에 `serviceAccountName`을 할당하고, Deployment 템플릿에서 올바른 위치에 선언할 수 있다.",
    "`ServiceAccount`와 `Pod` 양쪽에서 `automountServiceAccountToken: false`의 YAML 위치와 우선순위를 구분할 수 있다.",
    "1.24+ 환경에서 `kubectl create token`으로 단기 토큰을 발급할 수 있다.",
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
