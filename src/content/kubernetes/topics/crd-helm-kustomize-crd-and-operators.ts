import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "crd-helm-kustomize-crd-and-operators",
  sectionId: "crd-helm-kustomize",
  title: "CustomResourceDefinition(CRD) 조회와 Operator 패턴 이해",
  subtitle:
    "내장 리소스 너머로 Kubernetes API를 확장하는 CRD 구조, kubectl 조회 루틴, Operator 동작 원리를 정리합니다.",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "`Pod`나 `Deployment` 같은 기본 리소스만으로는 DB 백업이나 TLS 인증서 자동 갱신 같은 복잡한 운영을 표현하기 어렵습니다. Kubernetes는 `CustomResourceDefinition(CRD)`으로 `kube-apiserver`에 새 API 경로와 리소스 종류(`Kind`)를 등록합니다. 이 규칙에 맞춰 만든 실제 객체가 `CustomResource(CR)`입니다. 다만 `CRD`와 `CR`만 등록하면 `etcd`에 설정 데이터만 저장될 뿐 아무 동작도 일어나지 않습니다. `CR`의 변화를 감시해 실제 `Pod`와 `Service`를 만들고 장애를 복구하는 상주 컨트롤러가 바로 `Operator`입니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`CRD`(`apiextensions.k8s.io/v1`)는 `kube-apiserver`에 새 리소스 종류와 REST 경로를 등록하는 설계도이고, `CR`은 그 규격으로 `etcd`에 저장되는 객체입니다.",
    },
    {
      label: "동작 흐름",
      text: "`CR`만 저장하면 아무 일도 일어나지 않으며, `Operator` `Pod`가 `List-Watch`로 `CR` 변경을 감지해 하위 `Deployment`·`Service`를 생성·복구합니다.",
    },
    {
      label: "실전 포인트",
      text: "낯선 커스텀 리소스는 `get crd` → `api-resources` → `explain` 3단계로 파악하고, `CRD` 삭제 시 모든 `CR`이 연쇄 삭제됨에 유의합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "crd-api-extension",
      term: "`CustomResourceDefinition(CRD)`과 동적 API 확장",
      englishTerm: "API Extension · apiextensions.k8s.io/v1",
      oneLineDef:
        "`CRD`(`apiextensions.k8s.io/v1`)를 클러스터에 적용하면 `kube-apiserver`에 새 REST 엔드포인트(`/apis/<group>/<version>/<plural>`)가 즉시 열립니다.",
      whyItExists:
        "CRD가 없으면 도메인 전용 객체를 추가할 때마다 Kubernetes 코어나 API 서버를 직접 고쳐 재빌드해야 합니다. 서드파티 리소스도 기본 `kubectl`과 `RBAC` 체계 안에서 통일해 다룰 수 없게 됩니다.",
      howItWorks: [
        "CRD 매니페스트 제출 (관리자): `CRD` YAML을 `kubectl apply`로 `kube-apiserver`에 등록합니다.",
        "REST 경로 동적 개방 (kube-apiserver): 이름·스코프·스키마 검증 통과 시 재시작 없이 새 REST 경로를 엽니다.",
        "CR 스키마 검증 및 저장 (kube-apiserver · etcd): 사용자가 `CR`을 생성하면 `openAPIV3Schema` 검증 후 `etcd`에 저장합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "metadata.name",
          role: "반드시 `<spec.names.plural>.<spec.group>` 형식과 정확히 일치해야 합니다.",
          example: "name: crontabs.stable.example.com",
        },
        {
          name: "spec.group / spec.scope",
          role: "API 그룹 도메인과 `Namespaced` 또는 `Cluster` 스코프를 지정합니다.",
          example: "group: stable.example.com / scope: Namespaced",
        },
        {
          name: "spec.names",
          role: "`plural`, `singular`, `kind`, `shortNames` 이름을 정의합니다.",
          example: "plural: crontabs, kind: CronTab, shortNames: [ct]",
        },
        {
          name: "spec.versions[*].schema.openAPIV3Schema",
          role: "`CR`의 `spec`·`status` 구조와 타입 검증 규칙을 선언합니다.",
          example: "type: object / properties: { spec: ... }",
        },
      ],
      mentalModel:
        "`CRD`는 DB 테이블을 만드는 설계도(`CREATE TABLE`)이고, `CR`은 그 테이블에 넣는 데이터 행(`INSERT INTO`)입니다.",
    },
    {
      id: "custom-resource-discovery",
      term: "`CustomResource(CR)` 탐색과 `api-resources` · `explain` 루틴",
      englishTerm: "API Discovery · GVK & ShortNames",
      oneLineDef:
        "처음 보는 커스텀 리소스는 `kubectl get crd`, `kubectl api-resources`, `kubectl explain` 3단계로 정확한 `apiVersion`, `kind`, 필드를 바로 확인합니다.",
      whyItExists:
        "외부 도구가 설치된 클러스터에서 리소스 그룹·스코프·필드를 모르면 `CR` 작성과 조회마다 오류가 발생합니다. API 서버 메타데이터를 바로 조회하지 않으면 문서 검색에 시간을 허비합니다.",
      howItWorks: [
        "CRD 목록 파악 (kubectl): `kubectl get crd`로 클러스터에 등록된 `<plural>.<group>` 목록을 먼저 확인합니다.",
        "API 그룹·스코프 조회 (kubectl): `api-resources`로 정확한 `APIVERSION`, `NAMESPACED` 여부, 단축명을 파악합니다.",
        "스키마 필드 확인 (kubectl): `kubectl explain <kind>.spec`으로 OpenAPI v3 기준 필수 필드와 타입을 읽습니다.",
        "CR 상태 점검 (kubectl): 생성된 `CR`을 `get`·`describe`로 조회해 `spec`과 `status`를 검증합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl get crd",
          role: "클러스터에 설치된 모든 `CustomResourceDefinition` 목록을 조회합니다.",
          example: "kubectl get crd | grep cert",
        },
        {
          name: "kubectl api-resources",
          role: "내장 및 확장 리소스의 `APIVERSION`, `NAMESPACED`, `KIND`, `SHORTNAMES`를 출력합니다.",
          example: "kubectl api-resources --api-group=stable.example.com",
        },
        {
          name: "kubectl explain <resource>",
          role: "`CRD`의 OpenAPI v3 스키마를 읽어 필드 설명과 타입을 출력합니다.",
          example: "kubectl explain crontab.spec --recursive",
        },
      ],
      mentalModel:
        "`kubectl api-resources`는 클러스터가 현재 이해하는 '단어장'이고, `kubectl explain`은 그 단어의 '사용 설명서'입니다.",
    },
    {
      id: "operator-reconcile-loop",
      term: "`Operator` 패턴과 커스텀 컨트롤러 조정 루프",
      englishTerm: "Operator Pattern · CRD + Custom Controller",
      oneLineDef:
        "`Operator`는 `CRD`(선언형 설정)와 클러스터 내부의 커스텀 컨트롤러(자동화 루프)를 결합해 운영 업무를 코드화한 패턴입니다.",
      whyItExists:
        "범용 `Deployment`나 `StatefulSet`만으로는 DB 프라이머리 선출, 안전 백업, 인증서 자동 재발급 같은 도메인 운영을 자동화할 수 없습니다. 컨트롤러 없이 `CR`만 두면 `etcd`에 설정만 남고 아무 동작도 일어나지 않습니다.",
      howItWorks: [
        "CR 이벤트 감시 (Operator): `Operator` `Pod`가 `RBAC` 권한으로 `kube-apiserver`의 `CR` 변경 스트림을 구독합니다.",
        "상태 차이 계산 (Reconcile Loop): `CR` 생성·수정 시 현재 클러스터 상태와 원하는 `spec`의 차이를 계산합니다.",
        "하위 리소스 조율 (Operator · API Server): API 서버를 통해 `Deployment`, `Service`, `Secret`을 생성·조율합니다.",
        "상태 기록 및 자가 복구 (Operator): 결과를 `CR`의 `status`에 기록하고, 하위 리소스가 지워지면 즉시 복구합니다.",
      ],
      comparison: {
        title: "CRD 단독 vs Operator(CRD + Custom Controller) 역할 비교",
        headers: ["구분", "CRD + CR만 있는 상태", "Operator (CRD + Custom Controller)"],
        rows: [
          [
            "API 저장",
            "`kubectl apply` / `get`으로 `CR` 저장과 조회 가능",
            "동일하게 `CR`을 선언형 진입점으로 사용",
          ],
          [
            "실제 동작",
            "아무 일도 일어나지 않음 (`etcd`에 데이터만 존재)",
            "감시 후 `Pod`·`Service`·`Job` 등 실제 워크로드 생성",
          ],
          [
            "운영 자동화",
            "없음 (수동 스크립트 필요)",
            "백업, 업그레이드, 장애 복구, `status` 보고 자동 수행",
          ],
        ],
      },
      mentalModel:
        "`CRD`가 '주문서 양식'이고 `CR`이 '손님이 적은 주문서'라면, `Operator`는 주문서를 읽고 요리를 만든 뒤 진동벨(`status`)을 울리는 전담 셰프입니다.",
    },
    {
      id: "crd-versioning-validation",
      term: "`CRD` 버전 관리(`served`/`storage`)와 출력 컬럼",
      englishTerm: "API Versioning · Storage Version & Printer Columns",
      oneLineDef:
        "`CRD`는 여러 API 버전(`v1alpha1`, `v1`)을 동시에 서빙(`served: true`)할 수 있지만, `etcd` 저장 버전(`storage: true`)은 반드시 하나만 지정해야 합니다.",
      whyItExists:
        "버전 전환 장치가 없으면 스펙이 바뀔 때마다 기존 사용자 매니페스트가 한꺼번에 깨집니다. 또한 `storage` 버전을 하나로 통일하지 않으면 `etcd` 데이터가 충돌해 `CRD` 등록 자체가 거부됩니다.",
      howItWorks: [
        "다중 버전 서빙 (CRD · API Server): `served: true`로 구버전과 신버전 REST 엔드포인트를 동시에 엽니다.",
        "단일 스토리지 변환 (etcd): 들어온 요청은 `storage: true`로 지정된 단 하나의 버전 스키마로 변환해 저장합니다.",
        "구버전 단계적 폐기 (관리자): 트래픽 전환이 끝나면 구버전을 `served: false`로 닫아 안전하게 폐기합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.versions[*].served",
          role: "해당 API 버전을 REST 엔드포인트로 노출할지 정합니다 (`true`/`false`).",
          example: "served: true",
        },
        {
          name: "spec.versions[*].storage",
          role: "`etcd` 영속 저장에 사용할 단 하나의 버전을 지정합니다 (전체 중 1개만 `true`).",
          example: "storage: true",
        },
        {
          name: "additionalPrinterColumns",
          role: "`kubectl get <kind>` 실행 시 추가로 보여줄 JSONPath 열을 정의합니다.",
          example: "jsonPath: .spec.replicas",
        },
      ],
      mentalModel:
        "웹 서비스가 `/api/v1`과 `/api/v2` 요청을 동시에 받더라도(`served`), 백엔드 DB에는 한 가지 표준 포맷(`storage`)으로만 통일해 저장하는 것과 같습니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  User["사용자 요청<br/>kubectl apply -f crontab-cr.yaml"]
  subgraph CP["Control Plane"]
    API["kube-apiserver<br/>CRD 경로 생성 · OpenAPI v3 검증"]
    ETCD["etcd<br/>CustomResource 저장"]
  end
  subgraph OP["Operator 패턴"]
    Ctrl["Operator Pod<br/>Watch 감시 · Reconcile 루프"]
    Child["네이티브 리소스<br/>Deployment · Service · Secret"]
    Warn["CRD 또는 RBAC 오류<br/>하위 리소스 미생성 · status 정체"]
  end
  User -->|"CR 생성 및 수정"| API
  API -->|"검증 통과 데이터 저장"| ETCD
  API -->|"Watch 변경 이벤트"| Ctrl
  Ctrl -->|"조율 요청 및 status 갱신"| API
  API -->|"생성 · 수정 · 복구"| Child
  Ctrl -.->|"권한 부족 또는 스펙 오류"| Warn
  class API,Ctrl accent
  class Warn warn`,
  diagramCaption:
    "사용자가 제출한 CustomResource를 kube-apiserver가 검증해 저장하면 Operator가 변경을 감시해 하위 리소스를 자동 생성하고 복구합니다.",
  triageTable: [
    {
      symptom: "`Invalid`: `metadata.name` 불일치",
      stage: "CRD apply 시",
      command: "kubectl explain crd.metadata.name",
      cause: "`metadata.name`이 `<spec.names.plural>.<spec.group>` 규칙과 다르면 API 서버가 등록 거부",
    },
    {
      symptom: "`storage: true` 버전 개수 오류",
      stage: "CRD apply 시",
      command: "kubectl get crd <name> -o yaml",
      cause: "`spec.versions` 중 `storage: true`가 0개이거나 2개 이상 지정되어 `etcd` 저장 포맷 충돌",
    },
    {
      symptom: "`CR` 생성 후 하위 `Pod` 미생성",
      stage: "CR 적용 후 정체",
      command: "kubectl logs -n <ns> deploy/<operator>",
      cause: "`Operator` `Pod` 미실행, `Reconcile` 에러 또는 `ServiceAccount` `RBAC` 권한(`Forbidden`) 부족",
    },
    {
      symptom: "리소스 종류(`Kind`) 충돌·조회 오류",
      stage: "kubectl get 실행 시",
      command: "kubectl api-resources --api-group=<group>",
      cause: "동일 `Kind`가 여러 그룹에 있거나 스코프(`Namespaced`/`Cluster`) 혼동 — `<plural>.<group>` 사용",
    },
  ],
  coreConcepts: [
    {
      title: "1. CRD 네이밍·스코프 핵심 체크",
      summary:
        "등록 실패와 조회 누락을 막으려면 이름 규칙과 스코프 분리만 먼저 확인합니다.",
      bullets: [
        "`metadata.name`은 `<plural>.<group>` 일치 필수 (어긋나면 API 서버가 즉시 거부).",
        "`Namespaced` vs `Cluster` 스코프에 따라 `kubectl` 조회·생성 시 `-n <ns>` 여부가 갈립니다.",
      ],
    },
    {
      title: "2. 낯선 CR 10초 대응 루틴",
      summary:
        "문서 검색 없이 클러스터가 제공하는 API 메타데이터만으로 스펙을 파악합니다.",
      bullets: [
        "`get crd` → `api-resources --api-group=...` → `explain <kind>.spec` 순으로 훑습니다.",
        "같은 `kind`가 여러 그룹에 겹치면 `kubectl get <plural>.<group>` 풀네임을 씁니다.",
      ],
    },
    {
      title: "3. Operator 장애 시 3단 점검 포인트",
      summary:
        "`CR`을 만들었는데 하위 리소스가 안 뜰 때는 컨트롤러와 권한을 함께 봅니다.",
      bullets: [
        "전용 네임스페이스의 Operator `Pod` 상태·로그에서 `Reconcile` 에러를 확인합니다.",
        "`kubectl auth can-i ... --as=system:serviceaccount:<ns>:<sa>`로 하위 리소스 생성 권한을 점검합니다.",
        "주의: `kubectl delete crd` 실행 시 연결된 모든 `CR` 인스턴스도 연쇄 삭제됩니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "crd-inspect-and-discover",
      title: "클러스터 내 CRD · API 그룹 · 스키마 즉시 조회",
      description:
        "클러스터에 등록된 커스텀 리소스를 찾고, `CR` 작성 전에 정확한 필드와 버전을 확인하는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl get crd",
          note: "클러스터에 설치된 모든 커스텀 리소스 정의(`<plural>.<group>`) 목록 조회",
        },
        {
          token: "--api-group=stable.example.com",
          note: "특정 API 그룹의 `APIVERSION`, `NAMESPACED`, `SHORTNAMES` 필터링",
        },
        {
          token: "kubectl explain crontab.spec --recursive",
          note: "웹 문서 없이 `CRD`의 OpenAPI v3 필드 계층 즉시 확인",
        },
      ],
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
        "공식 문서의 `CronTab` 예제를 기준으로 한 `apiextensions.k8s.io/v1` `CRD`와 이를 생성하는 `CR` YAML입니다.",
      language: "yaml",
      highlights: [
        {
          token: "name: crontabs.stable.example.com",
          note: "`CRD` 이름은 반드시 `<spec.names.plural>.<spec.group>` 형식과 일치해야 함",
        },
        {
          token: "served: true / storage: true",
          note: "API 노출 여부와 `etcd` 단일 저장 버전(`storage: true`는 1개만) 지정",
        },
        {
          token: "apiVersion: stable.example.com/v1",
          note: "`CRD`에 정의한 `<group>/<version>`과 `kind`로 `CR` 인스턴스 생성",
        },
      ],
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
        "`CR`을 만들었는데 하위 리소스가 생기지 않거나 `status`가 멈춰 있을 때 원인을 확인하는 절차입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl logs -n operators",
          note: "상주 컨트롤러 로그에서 `Reconcile` 실패와 `RBAC` `Forbidden` 오류 추적",
        },
        {
          token: "kubectl get crontab ... -o yaml",
          note: "`CR`의 `status.conditions`와 최종 반영 상태 원문 확인",
        },
        {
          token: "kubectl auth can-i --as=...",
          note: "`Operator`의 `ServiceAccount`가 하위 리소스를 생성할 권한이 있는지 검증",
        },
      ],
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
      trap: "`kubectl delete crd`로 `CRD`를 지워도 기존 `CR` 데이터는 남을 거라고 생각함",
      reason:
        "`CRD`를 삭제하면 해당 타입으로 클러스터에 생성되어 있던 모든 `CustomResource` 인스턴스도 함께 연쇄 삭제됩니다.",
      fix: "시험이나 운영 환경에 미리 있는 `CRD`는 함부로 지우지 말고, `CR`만 수정하거나 새로 추가하세요.",
    },
    {
      trap: "`CRD`의 `metadata.name`과 `spec.names.plural`·`spec.group` 조합이 달라 생성이 거부됨",
      reason:
        "API 서버는 `metadata.name`이 `<plural>.<group>` 규칙과 다르면 Invalid 오류를 반환합니다.",
      fix: "`CRD`를 작성할 때 `metadata.name`이 `spec.names.plural` + `.` + `spec.group`인지 반드시 대조하세요.",
    },
    {
      trap: "`spec.versions`에 여러 버전을 넣으면서 `storage: true`를 2개 이상 또는 0개로 설정함",
      reason:
        "`etcd` 저장 포맷은 하나만 쓸 수 있으므로 `storage: true`인 버전이 정확히 1개여야 등록됩니다.",
      fix: "여러 버전을 `served: true`로 열어 두더라도 `storage: true`는 대표 버전 1개에만 지정하세요.",
    },
  ],
  watchChecklist: [
    "`CRD`(`apiextensions.k8s.io/v1`)의 `metadata.name`이 `<plural>.<group>` 규칙을 따라야 하는 이유를 안다.",
    "`kubectl get crd`, `kubectl api-resources --api-group=...`, `kubectl explain <kind>`로 낯선 `CR` 스펙을 바로 조회할 수 있다.",
    "`Namespaced` 스코프 `CRD`와 `Cluster` 스코프 `CRD`를 구분해 조회하고 생성할 수 있다.",
    "`CRD`(데이터 스키마)와 `Operator`(Watch + Reconcile 루프)의 역할 차이를 설명할 수 있다.",
    "`CRD`의 `served` 옵션과 `storage: true` 단일 지정 원칙을 알고 있다.",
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
