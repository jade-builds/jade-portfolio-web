import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "security-rbac-roles-and-bindings",
  sectionId: "security-rbac",
  title: "Role · ClusterRole · RoleBinding · auth can-i 검증",
  subtitle:
    "RBAC 4대 객체의 스코프 조합과 apiGroups/resources/verbs 규칙 설계, 그리고 kubectl auth can-i를 통한 권한 즉시 검증",
  updatedAt: "2026-12-22",
  estimatedMinutes: 11,
  preWatchSummary:
    "Kubernetes 인가(Authorization)의 기본 모델인 RBAC(Role-Based Access Control)는 **'누구에게(Subjects)'**, **'어떤 리소스 조작 권한을(Role / ClusterRole)'**, **'어느 범위까지(RoleBinding / ClusterRoleBinding)'** 허용할지 연결하는 구조입니다. 기본적으로 모든 요청은 거부(Default Deny)되며 명시적 허용 규칙만 누적됩니다. CKAD에서 가장 많이 헷갈리는 핵심 포인트는 두 가지입니다. 첫째, `Role`과 `RoleBinding`은 특정 네임스페이스 안에만 갇히는 반면 `ClusterRole`과 `ClusterRoleBinding`은 클러스터 전체 자원(`nodes`, `pv`)이나 모든 네임스페이스에 적용됩니다. 둘째, **`RoleBinding`이 `ClusterRole`을 참조할 수 있으며**, 이 경우 해당 `ClusterRole`의 권한을 **`RoleBinding`이 속한 단일 네임스페이스 범위로만 축소해 부여**합니다.",
  deepDiveConcepts: [
    {
      id: "rbac-policy-rules-anatomy",
      term: "RBAC Rule 3요소 (`apiGroups` · `resources` · `verbs`)와 Subresource",
      englishTerm: "PolicyRule Schema · Core Group vs Named Groups",
      oneLineDef:
        "`Role`과 `ClusterRole`의 `rules`는 대상 API 그룹(`apiGroups`), 리소스 복수형 이름(`resources`), 허용 동작(`verbs`)의 조합으로 구성되며, 지정하지 않은 모든 요청은 기본 거부(Deny)됩니다.",
      whyItExists:
        "Kubernetes API는 수십 개의 API 그룹(`/api/v1` core, `/apis/apps/v1`, `/apis/batch/v1` 등)과 세부 리소스·서브리소스(`pods/log`, `pods/exec`)로 나뉩니다. 세 축을 분리해 정의해야 'Deployment 조회만 허용하고 삭제나 Exec 진입은 금지'하는 최소 권한 정책을 정밀하게 선언할 수 있습니다.",
      howItWorks: [
        "`apiGroups`: Pod, Service, ConfigMap, Secret, PersistentVolumeClaim 같은 핵심 리소스는 `\"\"`(빈 문자열 = Core API Group)입니다. Deployment/ReplicaSet은 `\"apps\"`, Job/CronJob은 `\"batch\"`, NetworkPolicy/Ingress는 `\"networking.k8s.io\"`를 씁니다. 헷갈리면 `kubectl api-resources`로 즉시 조회합니다.",
        "`resources`: 항상 **복수형 소문자**(`pods`, `deployments`, `services`)로 적습니다. 로그 조회나 Exec 접속처럼 하위 엔드포인트 권한을 줄 때는 `pods/log`, `pods/exec`, `pods/portforward` 형태로 슬래시(`/`)를 붙여 명시해야 합니다.",
        "`verbs`: HTTP 메서드와 매핑되는 허용 행위입니다. 조회용은 `get`, `list`, `watch`, 변경용은 `create`, `update`, `patch`, `delete`, `deletecollection`을 사용합니다.",
        "`resourceNames` (선택): 특정 이름의 리소스(예: `ConfigMap` 중 `app-config` 하나만 `get`/`update`)로 권한을 더 좁힐 때 사용합니다(단 `create`/`list`에서는 이름 필터링 불가).",
      ],
      keyFieldsOrFlags: [
        {
          name: "rules[*].apiGroups",
          role: "Core 그룹은 `\"\"`, 나머지는 그룹명(`\"apps\"`, `\"batch\"` 등) 지정",
          example: "apiGroups: [\"\", \"apps\"]",
        },
        {
          name: "rules[*].resources",
          role: "권한을 부여할 복수형 리소스 및 subresource 목록",
          example: "resources: [\"pods\", \"pods/log\"]",
        },
        {
          name: "rules[*].verbs",
          role: "허용할 API 작업 목록 (와일드카드 `\"*\"`는 최소 권한 원칙에 어긋나므로 지양)",
          example: "verbs: [\"get\", \"list\", \"watch\"]",
        },
        {
          name: "rules[*].resourceNames",
          role: "특정 이름을 가진 단일/소수 객체에만 `get`/`update`/`delete` 허용",
          example: "resourceNames: [\"prod-config\"]",
        },
      ],
      mentalModel:
        "`apiGroups`는 '건물 동(본관 `\"\"`, 별관 `\"apps\"`)', `resources`는 '방 종류(`pods`, `pods/log`)', `verbs`는 '그 방에서 허용된 행동(열람 `get`, 목록확인 `list`, 수정 `patch`)'입니다.",
    },
    {
      id: "role-vs-clusterrole-scope",
      term: "`Role` vs `ClusterRole` — 스코프 경계와 리소스 유형",
      englishTerm: "Namespaced vs Cluster-Wide Permissions",
      oneLineDef:
        "`Role`은 단일 네임스페이스 내부 리소스에만 권한을 정의하는 반면, `ClusterRole`은 클러스터 전체 범위 리소스(`nodes`, `pv`, `namespaces`), 비리소스 URL(`/healthz`), 또는 모든 네임스페이스에 걸친 재사용 가능한 권한 템플릿을 정의합니다.",
      whyItExists:
        "`nodes`나 `persistentvolumes`처럼 네임스페이스에 속하지 않는 클러스터 단위 리소스는 `Role`로 권한을 줄 수 없습니다. 또한 팀마다 똑같은 '개발자 읽기 전용 권한 세트'를 20개 네임스페이스에 일일이 `Role`로 복제하는 대신 `ClusterRole` 하나를 공통 템플릿으로 정의해 재사용할 수 있습니다.",
      howItWorks: [
        "`Role` (`rbac.authorization.k8s.io/v1`): 반드시 특정 `metadata.namespace` 안에 생성되며 해당 네임스페이스 리소스만 제어합니다.",
        "`ClusterRole`: `metadata.namespace`가 없는 클러스터 스코프 객체입니다.",
        "ClusterRole의 3가지 용도: ① `nodes`, `persistentvolumes`, `clusterroles` 같은 클러스터 스코프 리소스 권한 부여, ② `/healthz`, `/metrics` 같은 `nonResourceURLs` 접근 제어, ③ 모든 네임스페이스(또는 여러 개별 네임스페이스)의 네임스페이스 리소스(`pods`, `deployments`)에 대한 표준 권한 묶음(`view`, `edit`, `admin`) 정의.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kind: Role",
          role: "단일 네임스페이스 내 리소스 권한 집합 (`metadata.namespace` 필수)",
          example: "kubectl create role pod-reader --verb=get,list --resource=pods -n dev",
        },
        {
          name: "kind: ClusterRole",
          role: "클러스터 전역 권한 또는 공통 재사용 권한 템플릿 (`namespace` 없음)",
          example: "kubectl create clusterrole node-viewer --verb=get,list --resource=nodes",
        },
        {
          name: "nonResourceURLs",
          role: "API 리소스가 아닌 HTTP 경로(`/healthz` 등) 허용 (`ClusterRole` 전용)",
          example: "nonResourceURLs: [\"/healthz\"]",
        },
      ],
      mentalModel:
        "`Role`은 '특정 지점(Namespace) 내부 매뉴얼'이고, `ClusterRole`은 '본사 전체(`Cluster`) 또는 모든 지점에서 공통으로 쓰기 위해 본사가 발행한 표준 직무 권한표'입니다.",
    },
    {
      id: "rolebinding-vs-clusterrolebinding",
      term: "`RoleBinding` vs `ClusterRoleBinding` 스코프 결정 규칙",
      englishTerm: "Permission Scope Narrowing · Subject Binding",
      oneLineDef:
        "실제 권한의 적용 범위는 `Role`이 아니라 **Binding 객체(`RoleBinding` vs `ClusterRoleBinding`)**가 결정하며, `RoleBinding`으로 `ClusterRole`을 참조하면 그 권한은 해당 네임스페이스 안으로만 축소 적용됩니다.",
      whyItExists:
        "팀 A의 ServiceAccount에게는 `dev` 네임스페이스 안에서만 Pod 읽기/편집 권한을 주고, 팀 B에게는 `staging` 네임스페이스 안에서만 같은 권한 세트를 주고 싶을 때, 공통 `ClusterRole` 1개만 만들어 각 네임스페이스의 `RoleBinding`으로 연결하면 중복 YAML을 크게 줄일 수 있습니다.",
      howItWorks: [
        "허용 조합 1 — `RoleBinding` → `Role`: 동일 네임스페이스에 있는 `Role`을 대상 주체(`subjects`)에게 그 네임스페이스 안에서만 부여합니다.",
        "허용 조합 2 — `RoleBinding` → `ClusterRole`: 클러스터 전역 `ClusterRole`을 참조하더라도 바인딩 자체가 `RoleBinding`이므로, **`RoleBinding`이 위치한 네임스페이스 내부에서만** 권한이 유효합니다(클러스터 전체나 다른 네임스페이스에는 효력 없음).",
        "허용 조합 3 — `ClusterRoleBinding` → `ClusterRole`: 클러스터의 **모든 네임스페이스**와 클러스터 스코프 리소스 전체에 권한을 부여합니다.",
        "불가능한 조합 — `ClusterRoleBinding` → `Role`: 클러스터 바인딩이 네임스페이스 스코프 `Role`을 참조하는 것은 문법/구조적으로 불가능합니다.",
        "`subjects` 다중 네임스페이스 지정: `RoleBinding`은 특정 네임스페이스(`team-a`)에 생성하더라도 `subjects` 안의 `ServiceAccount`는 다른 네임스페이스(`ops`) 소속을 지정할 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "roleRef",
          role: "연결할 `Role` 또는 `ClusterRole` 참조 (생성 후 `roleRef`는 수정 불가!)",
          example: "kind: ClusterRole, name: view, apiGroup: rbac.authorization.k8s.io",
        },
        {
          name: "subjects[*]",
          role: "권한을 받는 주체 목록 (`User`, `Group`, `ServiceAccount`)",
          example: "kind: ServiceAccount, name: ci-bot, namespace: ops",
        },
      ],
      comparison: {
        title: "Role/ClusterRole × Binding 조합별 실제 적용 범위",
        headers: ["Binding 종류", "참조 대상 (`roleRef`)", "실제 부여되는 권한 범위"],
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
            "클러스터 전체 (모든 네임스페이스 + 노드/PV 등)",
          ],
          [
            "`ClusterRoleBinding`",
            "`Role`",
            "불가능 (유효하지 않은 조합)",
          ],
        ],
      },
      mentalModel:
        "`ClusterRole`이 '전국의 모든 매장 메뉴가 적힌 통합 메뉴판'이라면, `RoleBinding`은 '강남점 출입증'입니다. 강남점 출입증에 통합 메뉴판을 찍어 줘도 여전히 강남점 안에서만 주문할 수 있습니다.",
    },
    {
      id: "auth-can-i-verification",
      term: "`kubectl auth can-i`를 이용한 권한 즉시 검증 루틴",
      englishTerm: "RBAC Impersonation & SelfSubjectAccessReview",
      oneLineDef:
        "`kubectl auth can-i`는 실제 Pod를 띄워 API 요청을 날려 보지 않고도 특정 `ServiceAccount`나 사용자가 대상 리소스·동작을 수행할 수 있는지 `yes`/`no`로 즉시 판정합니다.",
      whyItExists:
        "RBAC 구성에서 `apiGroups` 하나를 빠뜨리거나 `RoleBinding` 네임스페이스를 잘못 적으면 앱 Pod가 실행된 뒤에야 `403 Forbidden`이 발생합니다. `auth can-i --as=...`로 생성 직후 2초 만에 양성과 음성 케이스를 모두 검증하면 실수를 완전히 차단할 수 있습니다.",
      howItWorks: [
        "현재 내 권한 확인: `kubectl auth can-i create deployments -n prod` 실행 시 `yes` 또는 `no`를 반환합니다.",
        "ServiceAccount 가장(Impersonation) 테스트: `kubectl auth can-i list pods -n dev --as=system:serviceaccount:dev:app-sa` 형태로 특정 SA의 권한을 정확히 시뮬레이션합니다.",
        "음성 테스트 병행: 부여해야 할 권한(`get pods`)이 `yes`인지뿐 아니라, 주면 안 되는 권한(`delete pods`, 다른 네임스페이스 `get pods -n kube-system`)이 `no`로 막히는지도 함께 확인합니다.",
        "전체 허용 목록 조회: `kubectl auth can-i --list --as=system:serviceaccount:dev:app-sa -n dev`로 해당 주체가 가진 전체 규칙 표를 확인할 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "--as=system:serviceaccount:<ns>:<sa>",
          role: "지정한 ServiceAccount 권한으로 시뮬레이션 검증",
          example: "--as=system:serviceaccount:dev:log-reader",
        },
        {
          name: "--subresource",
          role: "`pods/log`나 `pods/exec` 같은 서브리소스 권한 개별 테스트",
          example: "kubectl auth can-i get pods --subresource=log --as=...",
        },
        {
          name: "--list",
          role: "특정 네임스페이스에서 해당 주체에게 허용된 모든 리소스·동사 요약 출력",
          example: "kubectl auth can-i --list -n dev --as=...",
        },
      ],
      mentalModel:
        "`auth can-i`는 실제 출입문에 카드를 대 보기 전에 보안 관제실 시뮬레이터에 사원 번호를 넣고 'A문 열림(yes), 금고문 잠김(no)'을 사전 테스트하는 도구입니다.",
    },
  ],
  architectureDiagram: `  [Subject]
   ServiceAccount: app-sa (ns: dev)
        |
        +---(1) RoleBinding (ns: dev) ---> Role (ns: dev)
        |        => dev 네임스페이스 내부 권한만 부여
        |
        +---(2) RoleBinding (ns: dev) ---> ClusterRole (e.g. view)
        |        => ClusterRole 규칙을 dev 네임스페이스에만 한정 부여!
        |
        +---(3) ClusterRoleBinding ------> ClusterRole (e.g. node-reader)
                 => 클러스터 전역(Nodes, PVs, 모든 NS) 권한 부여`,
  coreConcepts: [
    {
      title: "1. 명령형 생성(`kubectl create role / rolebinding`)으로 오타 제로화",
      summary:
        "RBAC YAML을 손으로 처음부터 쓰면 `apiGroup: rbac.authorization.k8s.io`나 `subjects` 오타가 나기 쉽습니다. 명령형으로 뼈대를 만드세요.",
      bullets: [
        "`kubectl create role <name> --verb=get,list --resource=pods,pods/log -n <ns>`는 `apiGroups`를 클러스터 스키마에 맞춰 자동 채워 줍니다.",
        "`kubectl create rolebinding <name> --role=<role> --serviceaccount=<ns>:<sa> -n <ns>` 또는 `--clusterrole=<cr>` 옵션을 활용하세요.",
      ],
    },
    {
      title: "2. `roleRef` 불변성과 수정 방법",
      summary:
        "한 번 생성된 `RoleBinding`/`ClusterRoleBinding`의 `roleRef` 필드는 수정할 수 없습니다.",
      bullets: [
        "바인딩이 가리키는 `Role`/`ClusterRole` 이름을 잘못 적었다면 `kubectl edit`으로 바뀌지 않으므로 삭제 후 재생성하거나 `kubectl replace --force -f`를 사용해야 합니다.",
        "반면 `subjects` 목록이나 `Role`의 `rules` 내용은 `edit`/`apply`로 바로 수정 가능합니다.",
      ],
    },
    {
      title: "3. `kubectl api-resources`로 `apiGroups` 즉시 조회",
      summary:
        "특정 리소스가 Core 그룹(`\"\"`)인지 `apps`/`networking.k8s.io`인지 암기에 의존하지 마세요.",
      bullets: [
        "`kubectl api-resources`의 `APIVERSION` 열에 `v1`만 있으면 `apiGroups: [\"\"]`, `apps/v1`이면 `apiGroups: [\"apps\"]`입니다.",
        "`NAMESPACED` 열이 `false`인 리소스(`nodes`, `pv`, `storageclasses`)는 반드시 `ClusterRole` + `ClusterRoleBinding`으로만 권한을 줄 수 있습니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "rbac-imperative-commands",
      title: "명령형으로 Role · ClusterRole · Binding 생성 및 YAML 추출",
      description:
        "CKAD 실전에서 가장 빠르고 오타가 없는 RBAC 생성 워크플로입니다.",
      language: "bash",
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
        "Core 그룹(`\"\"`)과 `apps` 그룹을 rule별로 분리하고 `pods/log` 서브리소스를 명시한 표준 매니페스트입니다.",
      language: "yaml",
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
        "작업 완료 후 대상 ServiceAccount가 필요한 권한만 갖고 불필요한 권한은 차단됐는지 5초 내로 확인합니다.",
      language: "bash",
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
      trap: "`Deployment`나 `NetworkPolicy` 규칙에 `apiGroups: [\"\"]`를 적거나 `Role`에 `deployments`만 적고 그룹을 빠뜨림",
      reason:
        "`\"\"`는 Core(`v1`) 그룹만 가리키므로 `apps/v1`의 Deployment나 `networking.k8s.io/v1`의 NetworkPolicy에 매칭되지 않아 `no`가 나옵니다.",
      fix: "`kubectl api-resources`로 API 그룹을 확인하거나 `kubectl create role --resource=deployments.apps`처럼 그룹을 명시해 생성하세요.",
    },
    {
      trap: "`ClusterRole`을 만들고 `RoleBinding`으로 연결했으면서 클러스터 전체 권한이 생겼을 것이라 오해함",
      reason:
        "`RoleBinding`은 `ClusterRole`을 참조하더라도 권한 효력을 `RoleBinding`이 속한 단일 네임스페이스로 제한합니다.",
      fix: "전체 네임스페이스나 `nodes`/`pv` 같은 클러스터 리소스 권한이 목적이면 반드시 `ClusterRoleBinding`을 사용하세요.",
    },
    {
      trap: "`pods`에 `get`, `list`를 줬는데 `kubectl logs`나 `kubectl exec`가 `Forbidden`으로 거부됨",
      reason:
        "`pods/log`, `pods/exec`, `pods/portforward`는 별도의 subresource이므로 `pods` 규칙에 자동 포함되지 않습니다.",
      fix: "`resources: [\"pods\", \"pods/log\"]`처럼 필요한 서브리소스를 명시하고 `--subresource=log`로 `auth can-i` 검증을 수행하세요.",
    },
    {
      trap: "`kubectl create rolebinding ... --serviceaccount=my-sa`처럼 네임스페이스 접두사를 빠뜨림",
      reason:
        "`--serviceaccount` 플래그는 `<namespace>:<name>` 형식을 요구하므로 콜론이 빠지면 명령이 실패합니다.",
      fix: "항상 `--serviceaccount=dev:my-sa` 형태로 네임스페이스와 이름을 함께 전달하세요.",
    },
  ],
  watchChecklist: [
    "`apiGroups`, `resources`, `verbs`, `resourceNames` 각 필드의 역할과 Core 그룹(`\"\"`) 표기법을 설명할 수 있다.",
    "`RoleBinding`이 `ClusterRole`을 참조할 때 권한 스코프가 어떻게 좁혀지는지 정확히 구분할 수 있다.",
    "`kubectl create role` / `clusterrole` / `rolebinding`으로 실수 없이 매니페스트를 생성할 수 있다.",
    "`kubectl auth can-i --as=system:serviceaccount:<ns>:<sa>`로 양성/음성 권한을 검증할 수 있다.",
    "`pods/log`, `pods/exec` 같은 서브리소스 권한 설정 및 검증 방법을 안다.",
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
