import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "crd-helm-kustomize-crd-and-operators",
  sectionId: "crd-helm-kustomize",
  title: "CustomResourceDefinition(CRD) 조회와 Operator 패턴 이해",
  subtitle:
    "Kubernetes API를 내장 리소스 너머로 확장하는 CRD 스키마 구조, kubectl 조회 루틴, 그리고 Control Loop 기반 Operator 동작 원리",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "Pod·Deployment 같은 기본 리소스만으로는 데이터베이스 백업, TLS 인증서 자동 갱신, Kafka 클러스터 토폴로지 관리 같은 도메인 특화 운영을 표현하기 어렵습니다. Kubernetes는 `CustomResourceDefinition(CRD)`으로 `kube-apiserver`에 새로운 REST API 경로와 리소스 종류(`Kind`)를 등록하고, 그 규칙에 맞춰 생성한 인스턴스를 `CustomResource(CR)`로 저장합니다. 단, CRD와 CR만 등록하면 `etcd`에 설정 데이터만 저장될 뿐 실제 동작은 일어나지 않습니다. CR의 변경을 감시(Watch)해 실제 Pod·Service·PVC를 생성하고 장애를 복구하는 상주 컨트롤러가 바로 `Operator`입니다.",
  deepDiveConcepts: [
    {
      id: "crd-api-extension",
      term: "CustomResourceDefinition(CRD)과 동적 API 확장",
      englishTerm: "API Extension · apiextensions.k8s.io/v1",
      oneLineDef:
        "CRD(`apiextensions.k8s.io/v1`)는 클러스터 스코프 메타 리소스로, 적용 즉시 `kube-apiserver`에 새 REST 엔드포인트(`/apis/<group>/<version>/<plural>`)를 생성합니다.",
      whyItExists:
        "Kubernetes 코어 소스코드를 수정하거나 API 서버를 재컴파일하지 않고도 사용자·서드파티 도메인 객체(예: `Certificate`, `Prometheus`, `CronTab`)를 네이티브 `kubectl` 명령과 RBAC 체계 안으로 통합하기 위해 존재합니다.",
      howItWorks: [
        "고유 이름 규칙 (`<plural>.<group>`): CRD의 `metadata.name`은 반드시 `spec.names.plural`과 `spec.group`을 점(`.`)으로 연결한 형식이어야 API 서버 검증을 통과합니다(예: `crontabs.stable.example.com`).",
        "스코프 선택 (`spec.scope`): 새 커스텀 리소스가 특정 네임스페이스 안에 속하는 `Namespaced`(예: `AppConfig`)인지, 클러스터 전역 자원인 `Cluster`(예: `ClusterIssuer`)인지 결정합니다.",
        "동적 REST 라우트 등록: CRD가 생성되면 `kube-apiserver`는 별도 재시작 없이 즉시 새 GVK(Group/Version/Kind) 경로를 서빙하며 `etcd`에 CR JSON/YAML을 저장·조회할 수 있게 합니다.",
        "OpenAPI v3 구조적 스키마(`openAPIV3Schema`): `v1` CRD에서는 각 버전마다 필드의 타입·필수 여부·제약을 정의하는 구조적 스키마가 필수이며, 잘못된 필드를 포함한 CR 생성 요청을 API 서버 입구에서 차단합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "metadata.name",
          role: "반드시 `<spec.names.plural>.<spec.group>` 형식과 정확히 일치해야 함",
          example: "name: crontabs.stable.example.com",
        },
        {
          name: "spec.group / spec.scope",
          role: "API 그룹 도메인(충돌 방지)과 `Namespaced` 또는 `Cluster` 스코프 지정",
          example: "group: stable.example.com / scope: Namespaced",
        },
        {
          name: "spec.names",
          role: "`plural`(URL/kubectl get용), `singular`, `kind`(YAML `kind:`), `shortNames`(축약어) 정의",
          example: "plural: crontabs, kind: CronTab, shortNames: [ct]",
        },
        {
          name: "spec.versions[*].schema.openAPIV3Schema",
          role: "CR 인스턴스의 `spec`·`status` 구조 및 타입 유효성 검사 규칙",
          example: "type: object / properties: { spec: ... }",
        },
      ],
      mentalModel:
        "CRD는 '데이터베이스 테이블 스키마(CREATE TABLE)'이고, CR은 그 테이블에 넣는 '실제 행(INSERT INTO)'입니다. 테이블 정의(CRD)를 먼저 등록해야 `kubectl`이 해당 리소스 타입(`kind`)을 이해하고 CR을 저장할 수 있습니다.",
    },
    {
      id: "custom-resource-discovery",
      term: "Custom Resource(CR) 탐색과 `api-resources` · `explain` 루틴",
      englishTerm: "API Discovery · GVK & ShortNames",
      oneLineDef:
        "시험·실무에서 처음 보는 커스텀 리소스를 만나면 `kubectl get crd`, `kubectl api-resources`, `kubectl explain` 3단계로 정확한 `apiVersion`, `kind`, 스키마 필드를 즉시 파악합니다.",
      whyItExists:
        "외부 도구나 Operator가 미리 설치된 클러스터에서는 어떤 커스텀 리소스가 어느 `apiGroup`과 `scope`로 등록되어 있는지 암기할 수 없습니다. API 서버의 Discovery 엔드포인트(`/apis`)가 직접 제공하는 메타데이터를 조회하면 문서 검색 없이도 정확한 YAML을 작성할 수 있습니다.",
      howItWorks: [
        "등록된 CRD 목록 확인: `kubectl get crd`로 `<plural>.<group>` 목록을 보고, 이름 충돌이 있으면 풀네임(`kubectl get <plural>.<group>`)으로 정확히 지정해 조회합니다.",
        "API 그룹·축약어·스코프 파악: `kubectl api-resources --api-group=<group>`을 실행하면 `SHORTNAMES`, `APIVERSION`, `NAMESPACED(true/false)`, `KIND`를 표 한 장으로 확인할 수 있습니다.",
        "CR 필드 구조 탐색: CRD에 정의된 `openAPIV3Schema` 덕분에 내장 리소스처럼 `kubectl explain <kind>.spec --recursive`가 그대로 동작해 필수 필드와 타입을 보여줍니다.",
        "Subresource(`status` / `scale`) 분리: CRD에 `subresources.status: {}`가 선언되면 사용자는 `spec`만 수정하고 컨트롤러는 `/status` 엔드포인트로 관측 상태를 별도 기록하며, `scale` 서브리스가 있으면 `kubectl scale`과 HPA 연동도 가능해집니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl get crd",
          role: "클러스터에 설치된 모든 CustomResourceDefinition 목록 조회",
          example: "kubectl get crd | grep cert",
        },
        {
          name: "kubectl api-resources",
          role: "내장 + 확장 리소스의 `APIVERSION`, `NAMESPACED`, `KIND`, `SHORTNAMES` 출력",
          example: "kubectl api-resources --api-group=stable.example.com",
        },
        {
          name: "kubectl explain <resource>",
          role: "CRD의 OpenAPI v3 스키마를 파싱해 필드 설명 및 타입 출력",
          example: "kubectl explain crontab.spec --recursive",
        },
      ],
      mentalModel:
        "`kubectl api-resources`는 클러스터가 현재 알고 있는 '명사 사전'이고, `kubectl explain`은 그 명사의 '문법 설명서'입니다. 낯선 CR 문제가 나오면 검색창보다 이 두 명령이 훨씬 빠르고 정확합니다.",
    },
    {
      id: "operator-reconcile-loop",
      term: "Operator 패턴과 Custom Controller 조정 루프",
      englishTerm: "Operator Pattern · CRD + Custom Controller",
      oneLineDef:
        "Operator는 `CRD`(선언형 도메인 스펙)와 클러스터 내부에서 도는 `Custom Controller`(도메인 운영 자동화 루프)를 결합해 Day-2 운영을 코드화한 패턴입니다.",
      whyItExists:
        "Deployment나 StatefulSet은 컨테이너를 띄우고 재시작하는 범용 작업만 수행합니다. 반면 데이터베이스 프라이머리 선출, 스키마 마이그레이션, 안전 백업, 인증서 만료 전 재발급 같은 애플리케이션 특화 운영 지식(Runbook)은 도메인 전용 컨트롤러가 필요합니다.",
      howItWorks: [
        "1. Watch 구독: 클러스터 내에 Deployment 등으로 배포된 Operator Pod는 `ServiceAccount`와 RBAC 권한을 사용해 `kube-apiserver`에서 대상 CR(`ADDED`/`MODIFIED`/`DELETED`)과 자신이 생성한 하위 리소스(Pod, Secret 등)를 Watch합니다.",
        "2. Reconcile 루프 실행: 변경 이벤트가 감지되면 컨트롤러의 조정 함수(`Reconcile`)가 호출되어 현재 클러스터 상태(Actual)와 CR의 `spec`(Desired) 차이를 계산합니다.",
        "3. 하위 네이티브 리소스 조율: Operator는 직접 컨테이너를 실행하지 않고 `kube-apiserver`를 통해 표준 `Deployment`, `StatefulSet`, `Service`, `Job`, `Secret` 등을 생성·수정하며 `ownerReferences`를 연결합니다.",
        "4. Status 갱신 및 재수렴: 작업 결과를 CR의 `status` 서브리스에 기록하며, 외부에서 하위 리소스가 잘못 삭제되어도 다음 Watch/Reconcile 사이클에서 즉시 복구합니다.",
      ],
      comparison: {
        title: "CRD 단독 vs Custom Controller / Operator 역할 비교",
        headers: ["구분", "CRD + CR만 있는 상태", "Operator (CRD + Custom Controller)"],
        rows: [
          [
            "API 저장",
            "`kubectl apply/get`으로 CR 저장·조회 가능",
            "동일하게 CR을 선언형 진입점으로 사용",
          ],
          [
            "실제 동작",
            "아무 일도 일어나지 않음 (`etcd`에 데이터만 존재)",
            "Watch 후 Pod·Service·Job 등 실제 워크로드 생성/조율",
          ],
          [
            "Day-2 자동화",
            "없음 (수동 스크립트 필요)",
            "백업, 버전 업그레이드, 페일오버, `status` 보고 자동 수행",
          ],
        ],
      },
      mentalModel:
        "CRD가 '레스토랑 주문서 양식'이라면 CR은 '손님이 작성한 주문서'이고, Operator는 '주문을 읽고 실제로 불을 켜서 요리를 완성한 뒤 진동벨(`status`)을 울리는 전담 셰프'입니다.",
    },
    {
      id: "crd-versioning-validation",
      term: "CRD 버전 관리(`served`/`storage`)와 스키마 검증",
      englishTerm: "API Versioning · Storage Version & Structural Schema",
      oneLineDef:
        "하나의 CRD는 여러 API 버전(`v1alpha1`, `v1beta1`, `v1`)을 동시에 서빙(`served: true`)할 수 있지만, `etcd`에 영구 저장하는 기준 버전(`storage: true`)은 반드시 정확히 하나만 지정해야 합니다.",
      whyItExists:
        "리소스 스펙이 진화할 때 기존 사용자의 매니페스트(`v1alpha1`)를 한 번에 깨뜨리지 않고 점진적으로 새 버전(`v1`)으로 마이그레이션하기 위함입니다.",
      howItWorks: [
        "`served: true` vs `false`: API 서버가 해당 버전에 대한 REST 요청을 수락할지 결정합니다. 구버전을 폐기할 때 삭제 전 `served: false`로 먼저 비활성화할 수 있습니다.",
        "`storage: true` 단일 원칙: `etcd`에는 하나의 스키마 형식으로만 저장되므로 `spec.versions` 배열 전체에서 `storage: true`인 항목은 정확히 1개여야 합니다.",
        "`additionalPrinterColumns`: `kubectl get <cr>` 기본 출력에는 `NAME`과 `AGE`만 나오지만, 이 필드에 JSONPath를 등록하면 `STATUS`, `REPLICAS` 등 핵심 필드를 테이블 열로 바로 표시합니다.",
        "Conversion Webhook (선택): 단순 필드 추가가 아니라 버전 간 구조 변환이 필요할 때 `spec.conversion.strategy: Webhook`으로 외부 변환 엔드포인트를 연결합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.versions[*].served",
          role: "해당 API 버전을 REST 엔드포인트로 노출할지 여부 (`true`/`false`)",
          example: "served: true",
        },
        {
          name: "spec.versions[*].storage",
          role: "`etcd` 영속 저장에 사용할 단 하나의 버전 지정 (전체 중 1개만 `true`)",
          example: "storage: true",
        },
        {
          name: "additionalPrinterColumns",
          role: "`kubectl get <kind>` 실행 시 기본 출력 외 추가로 보여줄 JSONPath 컬럼",
          example: "jsonPath: .spec.replicas",
        },
      ],
      mentalModel:
        "웹사이트가 `/api/v1`과 `/api/v2` 요청을 동시에 받더라도(`served: true`), 백엔드 DB 테이블 포맷은 한 가지 표준(`storage: true`)으로 통일해 저장하는 것과 같습니다.",
    },
  ],
  architectureDiagram: `  [사용자 / kubectl apply -f crontab-cr.yaml]
                    |
                    v
  +----------------------------------------------------------+
  |                     kube-apiserver                       |
  |  1. CRD(crontabs.stable.example.com)로 동적 REST 경로 생성 |
  |  2. OpenAPI v3 Schema 검증 후 etcd에 CustomResource 저장   |
  +---------------------------+------------------------------+
                              |
                Watch (List-Watch)
                              v
  +----------------------------------------------------------+
  |              Operator Pod (Custom Controller)            |
  |  - ServiceAccount + RBAC 권한으로 CR 및 하위 리소스 감시    |
  |  - Reconcile Loop: Desired(CR.spec) <-> Actual 비교      |
  +---------------------------+------------------------------+
                              |
               create / update / delete
                              v
  +----------------------------------------------------------+
  |         네이티브 Kubernetes 리소스 자동 관리             |
  |   [ Deployment ]   [ Service ]   [ CronJob ]   [ Secret ]|
  +----------------------------------------------------------+`,
  coreConcepts: [
    {
      title: "1. CRD 네이밍·스코프와 API 경로 구조",
      summary:
        "CRD는 `apiextensions.k8s.io/v1`을 사용하며 `metadata.name`과 `spec` 내부 이름 필드가 엄격히 맞물려야 등록됩니다.",
      bullets: [
        "`metadata.name` = `<spec.names.plural>.<spec.group>` 형식 필수 (예: `backups.ops.example.com`).",
        "`spec.scope`는 `Namespaced`(네임스페이스별 격리) 또는 `Cluster`(클러스터 전역 유일) 중 하나입니다.",
        "등록 후 CR의 `apiVersion`은 `<spec.group>/<version>`(예: `ops.example.com/v1`), `kind`는 `spec.names.kind`가 됩니다.",
      ],
    },
    {
      title: "2. CKAD 실전에서의 CRD·CR 조회 및 디버깅 루틴",
      summary:
        "시험에서는 보통 CRD를 처음부터 외워 쓰기보다 이미 설치된 CRD를 조회하고 그 스키마에 맞는 CR을 작성·수정·확인하는 능력이 중요합니다.",
      bullets: [
        "`kubectl get crd`로 설치된 CRD 목록을 확인하고, `kubectl get crd <name> -o yaml`로 버전·스코프·필수 스키마를 봅니다.",
        "`kubectl api-resources --api-group=<group>`으로 정확한 `APIVERSION`, `KIND`, `NAMESPACED` 여부를 빠르게 확인합니다.",
        "같은 `kind` 이름이 여러 API 그룹에 겹칠 때는 `kubectl get <plural>.<group>`처럼 풀네임을 명시하면 모호성을 피할 수 있습니다.",
      ],
    },
    {
      title: "3. Operator 구성요소 3종 세트",
      summary:
        "Operator가 정상 작동하지 않을 때는 CRD만 보지 말고 컨트롤러 배포 리소스와 RBAC까지 함께 점검해야 합니다.",
      bullets: [
        "1) **CRD**: API 스키마 정의 (클러스터 스코프).",
        "2) **Custom Controller(Operator Pod)**: 보통 전용 네임스페이스(예: `cert-manager`, `operators`)의 Deployment로 실행됩니다.",
        "3) **ServiceAccount + ClusterRole/RoleBinding**: Operator Pod가 CR을 읽고 하위 Pod/Secret을 만들 수 있는 권한 묶음입니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "crd-inspect-and-discover",
      title: "클러스터 내 CRD · API 그룹 · 스키마 즉시 조회",
      description:
        "클러스터에 어떤 커스텀 리소스가 등록되어 있는지 확인하고, CR 매니페스트 작성 전 정확한 필드와 버전을 조회하는 명령입니다.",
      language: "bash",
      code: `# 1. 클러스터에 등록된 모든 CRD 목록 확인
kubectl get crd

# 2. 특정 API 그룹의 리소스 Kind, apiVersion, Namespaced 여부, 단축명 확인
kubectl api-resources --api-group=stable.example.com

# 3. CRD 스키마 기반 필드 구조 확인 (문서 없이 스펙 파악)
kubectl explain crontab.spec --recursive

# 4. 이름이 겹칠 수 있는 커스텀 리소스를 풀네임(<plural>.<group>)으로 조회
kubectl get crontabs.stable.example.com -A

# 5. 특정 Custom Resource의 spec과 status 상세 확인
kubectl describe crontab my-new-cron-object -n default`,
    },
    {
      id: "crd-and-cr-manifest",
      title: "CustomResourceDefinition(v1) 및 CustomResource 매니페스트",
      description:
        "Kubernetes 공식 문서의 `CronTab` 예제를 기준으로 한 `apiextensions.k8s.io/v1` CRD와 이를 인스턴스화한 CR YAML입니다.",
      language: "yaml",
      code: `apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  # 반드시 <spec.names.plural>.<spec.group> 과 일치해야 함
  name: crontabs.stable.example.com
spec:
  group: stable.example.com
  scope: Namespaced
  names:
    plural: crontabs
    singular: crontab
    kind: CronTab
    shortNames:
      - ct
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              required:
                - cronSpec
                - image
              properties:
                cronSpec:
                  type: string
                image:
                  type: string
                replicas:
                  type: integer
                  minimum: 1
---
apiVersion: stable.example.com/v1
kind: CronTab
metadata:
  name: my-new-cron-object
  namespace: default
spec:
  cronSpec: "* * * * */5"
  image: my-cron-image:1.0
  replicas: 2`,
    },
    {
      id: "operator-troubleshoot",
      title: "Operator 동작 이상 시 컨트롤러 · 권한 · CR 이벤트 진단",
      description:
        "CR을 생성했는데 하위 리소스가 생기지 않거나 `status`가 갱신되지 않을 때 Operator Pod와 CR 상태를 확인하는 절차입니다.",
      language: "bash",
      code: `# 1. Operator 컨트롤러 Pod 실행 상태 확인
kubectl get pods -A | grep -i operator

# 2. Operator 컨트롤러 로그에서 Reconcile 에러 또는 RBAC Forbidden 확인
kubectl logs -n operators deploy/sample-operator --tail=50

# 3. CR의 Events 및 status 조건 확인
kubectl get crontab my-new-cron-object -o yaml

# 4. Operator가 사용하는 ServiceAccount의 권한 점검
kubectl auth can-i create deployments \\
  --as=system:serviceaccount:operators:sample-operator-sa -n default`,
    },
  ],
  examTraps: [
    {
      trap: "CRD를 지우면(`kubectl delete crd ...`) 해당 종류의 Custom Resource는 그대로 남을 거라 생각함",
      reason:
        "CRD를 삭제하면 클러스터에 생성돼 있던 해당 CRD의 모든 Custom Resource 인스턴스도 연쇄적으로 함께 삭제됩니다.",
      fix: "운영 중이거나 시험에서 주어진 기존 CRD는 절대 임의로 삭제·재생성하지 말고, CR만 수정하거나 새로 추가하세요.",
    },
    {
      trap: "CRD의 `metadata.name`과 `spec.names.plural`·`spec.group` 조합이 어긋나 생성이 거부됨",
      reason:
        "API 서버는 `metadata.name`이 `<plural>.<group>`과 정확히 일치하지 않으면 Invalid 에러를 반환합니다.",
      fix: "CRD 작성·수정 시 `metadata.name` = `spec.names.plural` + `.` + `spec.group` 공식을 반드시 대조하세요.",
    },
    {
      trap: "`spec.versions`에 여러 버전을 두면서 `storage: true`를 2개 이상(또는 0개) 설정함",
      reason:
        "`etcd` 저장 포맷은 단일 버전이어야 하므로 `storage: true`가 정확히 1개여야 검증을 통과합니다.",
      fix: "여러 버전을 `served: true`로 두더라도 `storage: true`는 대표 버전 하나에만 지정하고 나머지는 `storage: false`로 두세요.",
    },
  ],
  watchChecklist: [
    "CRD(`apiextensions.k8s.io/v1`)의 `metadata.name`이 `<plural>.<group>` 규칙을 따라야 하는 이유를 안다.",
    "`kubectl get crd`, `kubectl api-resources --api-group=...`, `kubectl explain <kind>`로 낯선 CR의 스펙을 바로 조회할 수 있다.",
    "`Namespaced` 스코프 CRD와 `Cluster` 스코프 CRD를 구분해 조회·생성할 수 있다.",
    "CRD(데이터 스키마)와 Operator(Watch + Reconcile 제어 루프)의 역할 차이를 설명할 수 있다.",
    "CRD의 `served`와 `storage: true` 단일 지정 원칙을 알고 있다.",
  ],
  officialDocs: [
    {
      label: "Extend Kubernetes — Custom Resources",
      url: "https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/",
    },
    {
      label: "Tasks — Extend the Kubernetes API with CustomResourceDefinition",
      url: "https://kubernetes.io/docs/tasks/extend-kubernetes/custom-resources/custom-resource-definitions/",
    },
    {
      label: "Extend Kubernetes — Operator pattern",
      url: "https://kubernetes.io/docs/concepts/extend-kubernetes/operator/",
    },
    {
      label: "kubectl Quick Reference",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
  ],
};
