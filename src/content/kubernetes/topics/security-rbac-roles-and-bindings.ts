import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "security-rbac-roles-and-bindings",
  sectionId: "security-rbac",
  title: "Role · ClusterRole · RoleBinding · auth can-i 검증",
  subtitle:
    "RBAC 4대 객체의 범위 조합과 apiGroups·resources·verbs 규칙 작성, 그리고 kubectl auth can-i로 권한 즉시 점검하기",
  updatedAt: "2026-12-22",
  estimatedMinutes: 11,
  preWatchSummary:
    "Kubernetes의 기본 접근 제어인 RBAC는 **'누구에게(`subjects`)'**, **'어떤 리소스 권한을(`Role`/`ClusterRole`)'**, **'어느 범위까지(`RoleBinding`/`ClusterRoleBinding`)'** 줄지 연결합니다. 기본은 모두 거부(Default Deny)이며, 허용한 규칙만 쌓입니다. 시험에서 가장 많이 헷갈리는 점은 두 가지입니다. 첫째, `Role`은 네임스페이스 안에만, `ClusterRole`은 클러스터 전체 자원(`nodes`, `pv`)이나 공통 규칙에 씁니다. 둘째, **`RoleBinding`이 `ClusterRole`을 연결하면**, 그 `ClusterRole`의 권한이 **`RoleBinding`이 속한 네임스페이스 안으로만 좁혀져** 적용됩니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "RBAC는 `apiGroups`·`resources`·`verbs` 규칙(`Role`/`ClusterRole`)을 주체에 바인딩합니다. 기본은 전면 거부(Default Deny)입니다.",
    },
    {
      label: "범위 규칙",
      text: "실제 권한 범위는 바인딩이 정합니다. `RoleBinding`이 `ClusterRole`을 참조하면 해당 네임스페이스 안으로만 권한이 좁혀집니다.",
    },
    {
      label: "실전 포인트",
      text: "`kubectl create role/rolebinding`으로 그룹 오타를 막고, `kubectl auth can-i --as=...`로 허용·차단을 양방향 확인합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "rbac-policy-rules-anatomy",
      term: "RBAC 규칙 3요소 (`apiGroups` · `resources` · `verbs`)와 서브리소스",
      englishTerm: "PolicyRule Schema · Core Group vs Named Groups",
      oneLineDef:
        "`Role`과 `ClusterRole`의 `rules`는 API 그룹(`apiGroups`), 복수형 리소스(`resources`), 허용 동작(`verbs`)의 조합으로 적습니다. 적지 않은 요청은 모두 기본 거부됩니다.",
      whyItExists:
        "API 그룹이나 `pods/log` 같은 서브리소스를 정확히 나누지 못하면 '조회만 허용'하려다 삭제·쉘 접속까지 열리거나 반대로 `403 Forbidden`이 납니다.",
      howItWorks: [
        "1단계 — 요청 요소 추출 (kube-apiserver): API 요청에서 API 그룹·리소스·동작(`verb`)을 추출합니다.",
        "2단계 — 규칙 대조 (RBAC Authorizer): 주체에게 연결된 `rules`의 `apiGroups`, `resources`, `verbs`가 모두 맞는지 검사합니다.",
        "3단계 — 기본 거부 판정 (RBAC Authorizer): 일치하는 허용 규칙이 하나도 없으면 `403 Forbidden`을 반환합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "rules[*].apiGroups",
          role: "Core 그룹은 `\"\"`, 나머지는 그룹명(`\"apps\"`, `\"batch\"` 등)을 적습니다.",
          example: "apiGroups: [\"\", \"apps\"]",
        },
        {
          name: "rules[*].resources",
          role: "권한을 줄 복수형 리소스 이름과 하위 서브리소스 목록입니다.",
          example: "resources: [\"pods\", \"pods/log\"]",
        },
        {
          name: "rules[*].verbs",
          role: "허용할 동작 목록입니다(보안상 `\"*\"` 전체 허용은 피하세요).",
          example: "verbs: [\"get\", \"list\", \"watch\"]",
        },
        {
          name: "rules[*].resourceNames",
          role: "특정 이름을 가진 일부 리소스에만 `get`·`update` 등을 허용할 때 씁니다.",
          example: "resourceNames: [\"prod-config\"]",
        },
      ],
      mentalModel:
        "`apiGroups`는 '건물 동(본관 `\"\"`, 별관 `\"apps\"`)', `resources`는 '방 종류(`pods`, `pods/log`)', `verbs`는 '그 방에서 허용된 행동(`get`, `list`, `patch`)'입니다.",
    },
    {
      id: "role-vs-clusterrole-scope",
      term: "`Role` vs `ClusterRole` — 적용 범위와 리소스 종류",
      englishTerm: "Namespaced vs Cluster-Wide Permissions",
      oneLineDef:
        "`Role`은 한 네임스페이스 안의 리소스 권한만 적습니다. 반면 `ClusterRole`은 클러스터 전체 리소스(`nodes`, `pv`), URL 경로(`/healthz`), 또는 여러 네임스페이스에서 재사용할 공통 규칙표로 씁니다.",
      whyItExists:
        "`nodes`·`pv`처럼 네임스페이스에 속하지 않는 자원은 `Role`로 제어할 수 없고, 공통 권한을 20개 네임스페이스마다 복사하면 관리가 무너집니다.",
      howItWorks: [
        "1단계 — 네임스페이스 규칙 (Role): 단일 네임스페이스 내부 리소스 권한만 필요하면 해당 네임스페이스 안에 `Role`을 만듭니다.",
        "2단계 — 전역·공통 규칙 (ClusterRole): 전역 리소스(`nodes`, `pv`), `/healthz` URL, 공통 템플릿은 `ClusterRole`로 정의합니다.",
        "3단계 — 바인딩 참조 (RBAC Authorizer): 정의된 규칙표는 바인딩 객체와 연결될 때 실제 권한 평가의 기준으로 사용됩니다.",
      ],
      comparison: {
        title: "`Role` vs `ClusterRole` 적용 범위 및 용도 비교",
        headers: ["리소스 종류", "소속 범위", "주요 활용 대상"],
        rows: [
          [
            "`Role`",
            "단일 네임스페이스 (`namespace` 필수)",
            "해당 네임스페이스 안의 `pods`, `deployments`, `secrets` 등",
          ],
          [
            "`ClusterRole`",
            "클러스터 전역 (`namespace` 없음)",
            "`nodes`·`pv` 전역 자원, `/healthz` URL, 여러 NS 공통 권한 템플릿",
          ],
        ],
      },
      mentalModel:
        "`Role`은 '특정 지점(`Namespace`) 내부 업무 매뉴얼'입니다. `ClusterRole`은 '본사 전체(`Cluster`) 또는 모든 지점이 공통으로 참고하는 본사 표준 직무 권한표'입니다.",
    },
    {
      id: "rolebinding-vs-clusterrolebinding",
      term: "`RoleBinding` vs `ClusterRoleBinding` 범위 결정 규칙",
      englishTerm: "Permission Scope Narrowing · Subject Binding",
      oneLineDef:
        "실제 권한이 미치는 범위는 `Role`이 아니라 **연결 객체(`RoleBinding` vs `ClusterRoleBinding`)**가 정합니다. `RoleBinding`으로 `ClusterRole`을 연결하면 권한이 그 네임스페이스 안으로만 좁혀집니다.",
      whyItExists:
        "`ClusterRole`을 만들었다고 무작정 전역 바인딩으로 연결하면 모든 네임스페이스의 `Secret`까지 열려 과도한 권한 사고가 납니다.",
      howItWorks: [
        "1단계 — 주체·규칙 연결 (Binding): 바인딩 객체가 `subjects`(사용자·SA)와 `roleRef`(`Role` 또는 `ClusterRole`)를 연결합니다.",
        "2단계 — 범위 축소 (RoleBinding): `ClusterRole`을 참조하더라도 권한을 자신이 속한 네임스페이스 안으로만 좁힙니다.",
        "3단계 — 전역 부여 (ClusterRoleBinding): `ClusterRole` 권한을 클러스터 전체 네임스페이스와 전역 자원에 부여합니다.",
      ],
      comparison: {
        title: "Role/ClusterRole × Binding 조합별 권한 범위",
        headers: ["Binding 종류", "참조 대상 (`roleRef`)", "실제로 부여되는 권한 범위"],
        rows: [
          [
            "`RoleBinding` (ns: `dev`)",
            "`Role` (ns: `dev`)",
            "`dev` 네임스페이스 내부로 한정",
          ],
          [
            "`RoleBinding` (ns: `dev`)",
            "`ClusterRole`",
            "**`dev` 네임스페이스 내부로 축소 한정** (핵심 패턴)",
          ],
          [
            "`ClusterRoleBinding`",
            "`ClusterRole`",
            "클러스터 전체 (모든 네임스페이스 + `nodes`/`pv` 등)",
          ],
          [
            "`ClusterRoleBinding`",
            "`Role`",
            "불가능 (유효하지 않은 조합)",
          ],
        ],
      },
      mentalModel:
        "`ClusterRole`이 '전국 모든 매장 메뉴가 적힌 통합 메뉴판'이라면, `RoleBinding`은 '강남점 출입증'입니다. 강남점 출입증에 통합 메뉴판을 붙여 줘도 강남점 안에서만 주문할 수 있습니다.",
    },
    {
      id: "auth-can-i-verification",
      term: "`kubectl auth can-i`를 이용한 권한 즉시 검증",
      englishTerm: "RBAC Impersonation & SelfSubjectAccessReview",
      oneLineDef:
        "`kubectl auth can-i`는 실제로 `Pod`를 띄우지 않고도 특정 `ServiceAccount`가 원하는 작업을 할 수 있는지 `yes` 또는 `no`로 바로 확인해 줍니다.",
      whyItExists:
        "`apiGroups` 오타나 바인딩 네임스페이스 실수는 실제 앱 `Pod`를 띄운 뒤에야 `403 Forbidden`으로 드러나 디버깅 시간이 길어집니다.",
      howItWorks: [
        "1단계 — 권한 질의 (kubectl auth can-i): `--as=...`로 API 서버에 `SelfSubjectAccessReview` 요청을 보냅니다.",
        "2단계 — 규칙 평가 (kube-apiserver): 지정된 `ServiceAccount` 명의로 해당 동작의 RBAC 규칙을 즉시 평가합니다.",
        "3단계 — 양방향 확인 (운영자): 실제 리소스 변경 없이 `yes`/`no`를 돌려받으므로 허용·차단을 모두 확인합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "--as=system:serviceaccount:<ns>:<sa>",
          role: "지정한 `ServiceAccount` 권한으로 시뮬레이션 테스트를 실행합니다.",
          example: "--as=system:serviceaccount:dev:log-reader",
        },
        {
          name: "--subresource",
          role: "`pods/log`나 `pods/exec` 같은 하위 서브리소스 권한을 따로 확인합니다.",
          example: "kubectl auth can-i get pods --subresource=log --as=...",
        },
        {
          name: "--list",
          role: "특정 네임스페이스에서 해당 주체가 가진 모든 허용 권한 목록을 봅니다.",
          example: "kubectl auth can-i --list -n dev --as=...",
        },
      ],
      mentalModel:
        "`auth can-i`는 실제 문에 카드를 대 보기 전에 보안 관제실 테스트기에서 사원 번호를 넣고 'A문 열림(`yes`), 금고문 잠김(`no`)'을 먼저 찍어 보는 도구입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  SA["ServiceAccount<br/>app-sa (ns: dev)"]:::accent
  subgraph NS["ns: dev 내부 한정"]
    direction TB
    RB1["RoleBinding<br/>ns: dev"] -->|"권한 부여"| Role["Role<br/>ns: dev 리소스만"]
    RB2["RoleBinding<br/>ns: dev"] -->|"dev 범위로 축소"| CR["ClusterRole<br/>공통 권한 또는 전역 리소스"]
  end
  subgraph Cluster["클러스터 전체"]
    direction TB
    CRB["ClusterRoleBinding<br/>전역 연결"] -->|"전체 NS 및 nodes/pv"| CR
    Bad["ClusterRoleBinding -> Role<br/>문법상 불가능한 조합"]:::warn
  end
  SA --> RB1
  SA --> RB2
  SA --> CRB

  class SA accent
  class Bad warn`,
  diagramCaption:
    "ServiceAccount의 실제 권한 범위는 Role이 아니라 연결에 쓰는 RoleBinding(네임스페이스 한정)과 ClusterRoleBinding(클러스터 전체)이 결정합니다.",
  triageTable: [
    {
      symptom: "`403 Forbidden` (`deployments` 등 거부)",
      stage: "RBAC 규칙 매칭",
      command: "kubectl api-resources | grep <res>",
      cause: "Core 그룹(`\"\"`)이 아닌 리소스에 `apiGroups: [\"\"]`를 적었거나 바인딩 네임스페이스가 다름",
    },
    {
      symptom: "`logs` / `exec`만 `Forbidden` 거부",
      stage: "서브리소스 인가",
      command: "kubectl auth can-i get pods --subresource=log --as=...",
      cause: "`pods` 권한만 주고 `pods/log`·`pods/exec` 서브리소스 규칙을 빠뜨림",
    },
    {
      symptom: "`ClusterRole` 연결 후 타 NS 접근 실패",
      stage: "바인딩 범위 결정",
      command: "kubectl get rolebinding,clusterrolebinding -A",
      cause: "`ClusterRole`을 `RoleBinding`으로 연결해 해당 네임스페이스 내부로만 권한이 축소됨",
    },
    {
      symptom: "바인딩 수정 시 `roleRef is immutable`",
      stage: "Binding 업데이트",
      command: "kubectl replace --force -f binding.yaml",
      cause: "`RoleBinding`·`ClusterRoleBinding`의 `roleRef`는 불변 필드라 삭제 후 재생성 필요",
    },
  ],
  coreConcepts: [
    {
      title: "1. 명령형 생성(`kubectl create role / rolebinding`)으로 오타 없애기",
      summary:
        "RBAC YAML은 `apiGroup` 문자열 오타가 잦으므로 명령형으로 뼈대를 먼저 추출하는 편이 안전합니다.",
      bullets: [
        "`kubectl create role <name> --verb=get,list --resource=pods,pods/log -n <ns>`는 `apiGroups`를 자동 추론합니다.",
        "`kubectl create rolebinding <name> --role=<role> --serviceaccount=<ns>:<sa> -n <ns>`처럼 `<ns>:<sa>` 콜론 형식을 지키세요.",
      ],
    },
    {
      title: "2. `roleRef` 수정 불가 규칙과 재적용 방법",
      summary:
        "`RoleBinding`이나 `ClusterRoleBinding`의 `roleRef` 필드는 한 번 생성한 뒤 바꿀 수 없습니다.",
      bullets: [
        "연결할 `Role`이나 `ClusterRole` 이름을 잘못 적었다면 삭제 후 재생성하거나 `kubectl replace --force -f`를 쓰세요.",
        "반면 `subjects` 목록이나 `Role` 내부의 `rules`는 `kubectl edit`·`apply`로 바로 수정 가능합니다.",
      ],
    },
    {
      title: "3. `kubectl api-resources`로 그룹과 스코프 확인",
      summary:
        "리소스의 API 그룹명과 네임스페이스 소속 여부는 클러스터 명령으로 바로 조회합니다.",
      bullets: [
        "`APIVERSION`이 `v1`이면 `apiGroups: [\"\"]`, `apps/v1`이면 `apiGroups: [\"apps\"]`로 적습니다.",
        "`NAMESPACED`가 `false`인 전역 자원(`nodes`, `pv`)은 `ClusterRole`과 `ClusterRoleBinding`으로만 권한을 줄 수 있습니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "rbac-imperative-commands",
      title: "명령형으로 Role · ClusterRole · Binding 생성 및 YAML 추출",
      description:
        "실전에서 가장 빠르고 오타 없이 RBAC 리소스를 만드는 명령어 흐름입니다.",
      language: "bash",
      highlights: [
        {
          token: "--resource=pods,deployments.apps",
          note: "그룹 접미사(`.apps`)를 함께 적어 `apiGroups`를 자동 추론",
        },
        {
          token: "--serviceaccount=dev:dev-watcher",
          note: "`<namespace>:<sa>` 콜론 형식으로 주체 정확히 지정",
        },
        {
          token: "--clusterrole=secret-reader",
          note: "`RoleBinding`에 `ClusterRole`을 붙여 특정 네임스페이스만 허용",
        },
      ],
      code: `# 1. ServiceAccount 생성
kubectl create sa dev-watcher -n dev

# 2. pods와 deployments 조회용 Role 생성 (apiGroups 자동 추론)
kubectl create role pod-deploy-reader -n dev \\
  --verb=get,list,watch \\
  --resource=pods,deployments.apps \\
  --dry-run=client -o yaml > role.yaml

# 3. RoleBinding으로 ServiceAccount 연결 (--serviceaccount=<ns>:<sa> 형식 주의)
kubectl create rolebinding read-binding -n dev \\
  --role=pod-deploy-reader \\
  --serviceaccount=dev:dev-watcher

# 4. ClusterRole 생성 후 특정 네임스페이스 RoleBinding에 연결하는 패턴
kubectl create clusterrole secret-reader --verb=get,list --resource=secrets
kubectl create rolebinding dev-secret-read -n dev \\
  --clusterrole=secret-reader \\
  --serviceaccount=dev:dev-watcher`,
    },
    {
      id: "rbac-subresource-manifest",
      title: "Subresource(`pods/log`)와 Deployment(`apps`)가 포함된 Role · RoleBinding YAML",
      description:
        "Core 그룹(`\"\"`)과 `apps` 그룹을 규칙별로 나누고 `pods/log` 서브리소스를 함께 넣은 표준 YAML입니다.",
      language: "yaml",
      highlights: [
        {
          token: 'resources: ["pods", "pods/log"]',
          note: "`kubectl logs` 허용을 위해 `pods/log` 서브리소스를 별도 추가",
        },
        {
          token: 'apiGroups: ["apps"]',
          note: "`Deployment` 리소스가 속한 `apps` API 그룹을 분리 선언",
        },
        {
          token: "roleRef:",
          note: "생성 후 변경 불가(`immutable`)한 참조 `Role` 지정 블록",
        },
      ],
      code: `apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: log-and-deploy-reader
  namespace: dev
rules:
  - apiGroups: [""]
    resources: ["pods", "pods/log"]
    verbs: ["get", "list", "watch"]
  - apiGroups: ["apps"]
    resources: ["deployments"]
    verbs: ["get", "list"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: dev-reader-binding
  namespace: dev
subjects:
  - kind: ServiceAccount
    name: dev-watcher
    namespace: dev
roleRef:
  kind: Role
  name: log-and-deploy-reader
  apiGroup: rbac.authorization.k8s.io`,
    },
    {
      id: "rbac-auth-can-i",
      title: "kubectl auth can-i로 허용/거부 양방향 검증",
      description:
        "설정을 마친 뒤 대상 `ServiceAccount`에 필요한 권한만 열리고 나머지는 막혔는지 5초 만에 확인합니다.",
      language: "bash",
      highlights: [
        {
          token: "--as=system:serviceaccount:dev:dev-watcher",
          note: "특정 `ServiceAccount` 명의로 RBAC 인가 시뮬레이션 실행",
        },
        {
          token: "--subresource=log",
          note: "`pods`가 아닌 `pods/log` 서브리소스 권한만 따로 검증",
        },
        {
          token: "-n kube-system",
          note: "다른 네임스페이스 권한이 `no`로 차단되는지 최소 권한 검증",
        },
      ],
      code: `# 허용되어야 하는 권한 (yes 기대)
kubectl auth can-i get pods -n dev --as=system:serviceaccount:dev:dev-watcher
kubectl auth can-i get pods --subresource=log -n dev --as=system:serviceaccount:dev:dev-watcher
kubectl auth can-i list deployments -n dev --as=system:serviceaccount:dev:dev-watcher

# 거부되어야 하는 권한 (no 기대)
kubectl auth can-i delete pods -n dev --as=system:serviceaccount:dev:dev-watcher
kubectl auth can-i get pods -n kube-system --as=system:serviceaccount:dev:dev-watcher`,
    },
  ],
  examTraps: [
    {
      trap: "`Deployment`나 `NetworkPolicy` 규칙에 `apiGroups: [\"\"]`를 적거나 그룹명을 빼먹음",
      reason:
        "`\"\"`는 Core(`v1`) 그룹만 뜻합니다. `apps/v1`의 `Deployment`나 `networking.k8s.io/v1`의 `NetworkPolicy`에는 적용되지 않아 `no`가 나옵니다.",
      fix: "`kubectl api-resources`로 API 그룹을 먼저 확인하거나 `kubectl create role --resource=deployments.apps`처럼 그룹을 붙여 만드세요.",
    },
    {
      trap: "`ClusterRole`을 만들고 `RoleBinding`으로 연결했으면서 클러스터 전체 권한이 생겼을 거라 착각함",
      reason:
        "`RoleBinding`은 `ClusterRole`을 연결해도 권한 범위를 `RoleBinding`이 있는 한 네임스페이스 안으로만 제한합니다.",
      fix: "전체 네임스페이스나 `nodes`·`pv` 같은 클러스터 자원을 다루려면 반드시 `ClusterRoleBinding`을 쓰세요.",
    },
    {
      trap: "`pods`에 `get`, `list`를 줬는데 `kubectl logs`나 `kubectl exec`가 `Forbidden`으로 막힘",
      reason:
        "`pods/log`, `pods/exec`, `pods/portforward`는 별도의 서브리소스라서 `pods` 규칙에 자동으로 포함되지 않습니다.",
      fix: "`resources: [\"pods\", \"pods/log\"]`처럼 서브리소스를 따로 적고 `--subresource=log` 옵션으로 검증하세요.",
    },
    {
      trap: "`kubectl create rolebinding ... --serviceaccount=my-sa`처럼 네임스페이스 이름을 빼먹음",
      reason:
        "`--serviceaccount` 옵션은 `<namespace>:<name>` 형식을 요구하므로 콜론(`:`)이 빠지면 에러가 납니다.",
      fix: "항상 `--serviceaccount=dev:my-sa`처럼 네임스페이스와 이름을 같이 적으세요.",
    },
  ],
  watchChecklist: [
    "`apiGroups`, `resources`, `verbs`, `resourceNames`의 역할과 Core 그룹(`\"\"`) 표기를 설명할 수 있습니다.",
    "`RoleBinding`이 `ClusterRole`을 참조할 때 권한 범위가 어떻게 좁혀지는지 구분할 수 있습니다.",
    "`kubectl create role`·`clusterrole`·`rolebinding` 명령어로 오타 없이 YAML을 만들 수 있습니다.",
    "`kubectl auth can-i --as=system:serviceaccount:<ns>:<sa>`로 허용·차단 여부를 모두 검증할 수 있습니다.",
    "`pods/log`, `pods/exec` 같은 서브리소스 권한 설정과 확인 방법을 압니다.",
  ],
  officialDocs: [
    {
      label: "Security — Using RBAC Authorization",
      url: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/",
    },
    {
      label: "Security — Authorization Overview",
      url: "https://kubernetes.io/docs/reference/access-authn-authz/authorization/",
    },
  ],
};
