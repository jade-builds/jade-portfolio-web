import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "pod-design-labels-selectors-annotations",
  sectionId: "pod-design",
  title: "Labels · Selectors · Annotations 쿼리와 객체 필터링",
  subtitle:
    "식별용 Label과 메타데이터용 Annotation 구분, Equality/Set 기반 셀렉터, matchLabels vs matchExpressions",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "`Pod`, `Service`, `Deployment`, `NetworkPolicy`는 객체 이름으로 직접 연결되지 않습니다. 대신 전부 `metadata.labels`와 `selector`의 느슨한 매칭으로 묶입니다. 검색과 그룹핑 대상에는 길이 제한(63자 이하)을 따르는 **Label**을 쓰고, 빌드 번호나 설명처럼 셀렉터로 찾지 않을 정보는 **Annotation**에 둡니다. 또한 `kubectl get -l`에서 등치(`=`, `!=`)와 집합(`in`, `notin`, `!key`) 표현식을 자유롭게 조합해 원하는 객체만 빠르게 골라낼 수 있어야 합니다.",
  summaryPoints: [
    {
      label: "역할 분리",
      text: "`Labels`는 `Service`·컨트롤러·`kubectl -l`이 객체를 묶는 63자 색인 키이고, `Annotations`는 셀렉터 대상이 아닌 비식별 메모입니다.",
    },
    {
      label: "셀렉터 문법",
      text: "CLI `-l`과 `Deployment` `matchExpressions`는 집합(`in`, `notin`, `!key`)을 지원하지만, `Service` `spec.selector`는 단순 맵만 지원합니다.",
    },
    {
      label: "실전 포인트",
      text: "셸에서 Set 셀렉터는 `'...'`로 감싸고, 기존 라벨 수정은 `--overwrite`, 장애 `Pod` 격리는 라벨 변경으로 처리합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "labels-vs-annotations-purpose",
      term: "Labels vs Annotations 역할 분리 및 명명 제약",
      englishTerm: "Labels (Identifying) vs Annotations (Non-Identifying)",
      oneLineDef:
        "`Labels`는 `Service`·컨트롤러·`kubectl -l`이 객체를 찾기 위한 색인용 키-값(63자 제한)이고, `Annotations`는 도구나 사람이 참고하는 비식별 메타데이터입니다.",
      whyItExists:
        "색인용 태그와 긴 JSON 메모를 한 필드에 섞으면 `etcd` 검색 효율이 떨어지고 셀렉터 문법이 깨집니다. 식별 키와 비식별 참고 정보를 나누지 않으면 컨트롤러 필터링 속도를 보장할 수 없습니다.",
      howItWorks: [
        "Label 부착 (metadata.labels): 63자 이하·영숫자 시작/끝 규격의 키-값을 `metadata.labels`에 달아 색인을 만듭니다.",
        "다대다 매칭 (Service · Controller): `Service`, `Deployment`, `NetworkPolicy`가 각자 필요한 Label 조합으로 같은 `Pod`를 선택합니다.",
        "Annotation 기록 (metadata.annotations): 크기 제한(256KB) 안에서 JSON, 릴리스 노트, 변경 사유를 `annotations`에 따로 적습니다.",
      ],
      comparison: {
        title: "Labels vs Annotations 핵심 비교",
        headers: ["구분", "Labels", "Annotations"],
        rows: [
          [
            "주 목적",
            "객체 그룹핑, `Service`/`Controller` 셀렉터 매칭",
            "설명, 빌드/배포 이력, 인그레스·툴 설정 전달",
          ],
          [
            "값 제약",
            "63자 이하, 공백/특수문자 제한 (영숫자 시작·끝)",
            "형식 제한 없음 (JSON, URL, 멀티라인 가능)",
          ],
          [
            "Selector 조회",
            "가능 (`kubectl get pods -l ...`)",
            "불가 (API 셀렉터 필터링 대상 아님)",
          ],
        ],
      },
      mentalModel:
        "Label은 사서가 책을 한 번에 꺼내기 위해 책 등뼈에 붙인 분류 스티커이고, Annotation은 표지 안쪽에 적은 기증자 참고 메모입니다.",
    },
    {
      id: "equality-vs-set-based-selectors",
      term: "Equality 기반 vs Set 기반 Label Selector 및 Field Selector",
      englishTerm: "Label Selectors & Field Selectors",
      oneLineDef:
        "Label Selector는 쉼표(`,`)로 AND 결합되며 등치(`=`, `!=`)와 집합(`in`, `notin`, `key`, `!key`)을 지원하고, `--field-selector`는 객체 자체 필드를 거릅니다.",
      whyItExists:
        "여러 환경(`dev`, `staging`, `prod`)과 티어가 섞인 `Namespace`에서는 단일 `=` 비교만으로 원하는 그룹을 묶거나 제외할 수 없습니다. 집합 조건이 없으면 다수 리소스를 여러 번 나눠 조회·삭제해야 합니다.",
      howItWorks: [
        "등치·집합 결합 (kubectl -l): `=`, `!=`와 `in`, `notin`, `!key`를 쉼표(`,`)로 이어 모든 조건을 AND로 평가합니다.",
        "셸 특수문자 보호 (Shell): `!`나 `()` 치환 오류를 막기 위해 Set 기반 표현식은 작은따옴표(`'...'`)로 감쌉니다.",
        "필드 필터 분리 (kube-apiserver): 라벨이 아닌 `status.phase` 같은 객체 자체 필드는 `--field-selector`로 거릅니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "-l / --selector",
          role: "라벨 기반 필터링을 수행합니다(조회, 로그, 삭제 등 거의 모든 명령 지원).",
          example: "kubectl get pods -l 'app in (web,api),env!=dev'",
        },
        {
          name: "--show-labels",
          role: "`kubectl get` 출력 마지막 열에 모든 객체의 라벨을 함께 보여줍니다.",
          example: "kubectl get pods --show-labels",
        },
        {
          name: "-L <label-key>",
          role: "지정한 라벨 키의 값을 테이블의 독립 컬럼으로 펼쳐 보여줍니다.",
          example: "kubectl get pods -L app,env",
        },
        {
          name: "--field-selector",
          role: "`status.phase`, `metadata.name`, `spec.nodeName` 같은 리소스 필드로 거릅니다.",
          example: "kubectl get pods --field-selector status.phase!=Running",
        },
      ],
      mentalModel:
        "Equality 셀렉터가 빨간 사과만 고르는 작업이라면, Set 셀렉터는 빨강·초록 중 폐기 딱지 없는 사과만 한 바구니에 추려내는 일입니다.",
    },
    {
      id: "controller-matchlabels-vs-matchexpressions",
      term: "리소스별 Selector 스펙 차이 (`selector` 맵 vs `matchLabels`/`matchExpressions`)",
      englishTerm: "Service Simple Selector vs Workload LabelSelector",
      oneLineDef:
        "`Service`는 단순 `spec.selector` 맵으로 등치 AND 매칭만 지원하지만, `Deployment`·`Job`·`NetworkPolicy`는 `matchLabels`와 `matchExpressions`를 모두 지원합니다.",
      whyItExists:
        "API 버전에 따라 `Service`와 `Deployment`의 셀렉터 스펙 구조가 다릅니다. 이를 혼동해 `Service`에 `matchLabels`를 적거나 `template.labels`와 어긋나면 적용이 거부됩니다.",
      howItWorks: [
        "Service 단순 매칭 (Service): `spec.selector` 바로 아래 키-값 맵을 적어 등치 AND 조건으로 엔드포인트를 찾습니다.",
        "워크로드 복합 매칭 (Deployment · NetworkPolicy): `Deployment`·`NetworkPolicy`는 `matchLabels`와 `matchExpressions`를 모두 평가합니다.",
        "템플릿 일치 검증 (kube-apiserver): `Deployment`는 `selector` 조건이 `spec.template.metadata.labels`를 반드시 포함해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.selector.matchLabels",
          role: "`Deployment`나 `NetworkPolicy`에서 정확한 키-값 일치 조건을 적습니다.",
          example: "matchLabels: { app: api }",
        },
        {
          name: "spec.selector.matchExpressions",
          role: "`In`, `NotIn`, `Exists`, `DoesNotExist` 집합 조건 목록을 적습니다.",
          example: "- { key: tier, operator: In, values: [frontend, api] }",
        },
        {
          name: "Service.spec.selector",
          role: "`Service`는 `matchLabels` 없이 키-값 맵을 바로 적습니다(Set 연산 불가).",
          example: "selector:\n  app: api",
        },
      ],
      mentalModel:
        "`Service` 셀렉터가 정확한 단어만 찾는 기본 검색창이라면, `Deployment`의 `matchExpressions`는 포함·제외·키 유무를 조합하는 고급 필터입니다.",
    },
  ],
  architectureMermaid: `flowchart LR
  Pod["Pod metadata.labels<br/>app: web · env: prod · track: stable"]
  Svc["Service spec.selector<br/>단순 Equality AND 매칭"]
  Deploy["Deployment spec.selector<br/>matchLabels + matchExpressions"]
  Cli["kubectl get -l<br/>Set · Equality 필터링"]
  Ann["metadata.annotations<br/>비식별 메타데이터"]
  SvcWarn["주의: Service selector는<br/>matchLabels 미지원"]
  Pod -->|"키-값 일치"| Svc
  Pod -->|"In · NotIn · Exists"| Deploy
  Pod -->|"즉시 CLI 검색"| Cli
  Pod -.->|"설명 · 변경 이력"| Ann
  Svc -.->|"스키마 차이"| SvcWarn
  class Pod,Deploy accent
  class SvcWarn warn`,
  diagramCaption:
    "하나의 Pod에 붙은 labels를 Service, Deployment, kubectl CLI가 각자의 셀렉터 규칙으로 선택하고, annotations는 참고용으로 분리되는 구조입니다.",
  coreConcepts: [
    {
      title: "1. kubectl label / annotate 빠른 조작 패턴",
      summary:
        "YAML을 수정하지 않고도 실행 중인 객체에 라벨과 어노테이션을 즉시 붙이거나 뗄 수 있습니다.",
      bullets: [
        "기존 키 수정 시에는 `--overwrite`를, 키 삭제 시에는 키 뒤에 `-`(`kubectl label pod web release-`)를 붙입니다.",
        "`kubectl label pods -l app=web tier=frontend`처럼 셀렉터로 여러 객체에 한 번에 태깅할 수 있습니다.",
      ],
    },
    {
      title: "2. 라벨 변경으로 장애 Pod 격리·보존하기",
      summary:
        "`Service`와 `ReplicaSet`이 라벨로 `Pod`를 추적하는 성질을 역이용해 무중단 사후 조사를 합니다.",
      bullets: [
        "이상 `Pod`의 라벨을 `app=web-quarantine --overwrite`로 바꾸면 `Service` 트래픽에서 즉시 빠집니다.",
        "`ReplicaSet`이 빈 자리를 채워 새 정상 `Pod`를 띄우는 동안, 기존 문제 `Pod`는 지워지지 않아 로그·상태를 분석할 수 있습니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "label-selector-queries",
      title: "CKAD 실전 Label · Field Selector 필터링 및 라벨 조작",
      description:
        "집합 연산 필터링, 특정 라벨 컬럼 출력, 라벨 변경으로 `Pod`를 수정·정리하는 기본 명령 모음입니다.",
      language: "bash",
      highlights: [
        {
          token: "-L app,env,version",
          note: "지정한 라벨 키들을 출력 테이블의 독립 컬럼으로 표시",
        },
        {
          token: "-l 'env in (prod,staging),tier!=db,!canary'",
          note: "작은따옴표로 셸 치환을 막은 Set + Equality 복합 AND 필터",
        },
        {
          token: "--field-selector status.phase=Running",
          note: "라벨이 아닌 객체 상태 필드로 서버 측 필터링",
        },
        {
          token: "--overwrite / temp-",
          note: "기존 키 값 덮어쓰기(`--overwrite`) 및 키 삭제(`key-`)",
        },
      ],
      code: `# 1. 라벨 전체 보기 및 특정 키만 컬럼으로 출력
kubectl get pods --show-labels
kubectl get pods -L app,env,version

# 2. Set 기반 + Equality 기반 복합 필터링 (셸 특수문자 보호를 위해 작은따옴표 사용)
kubectl get pods -l 'env in (prod,staging),tier!=db,!canary'

# 3. Field Selector와 Label Selector 조합
kubectl get pods -l app=web --field-selector status.phase=Running

# 4. 실행 중 Pod 라벨 수정(--overwrite) 및 삭제(key-)
kubectl label pod web-1 env=prod --overwrite
kubectl label pod web-1 temp-

# 5. 특정 라벨을 가진 모든 Pod 일괄 삭제
kubectl delete pods -l env=test,temporary=true`,
    },
    {
      id: "match-expressions-deployment",
      title: "matchLabels와 matchExpressions를 함께 쓰는 Deployment YAML",
      description:
        "`In` 연산자를 써서 `track`이 `stable`이거나 `canary`인 `Pod`를 함께 선택하도록 구성한 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "kubernetes.io/change-cause",
          note: "셀렉터 대상이 아닌 롤아웃 이력 기록용 `Annotation`",
        },
        {
          token: "matchExpressions:",
          note: "`In`/`NotIn`/`Exists` 등 집합 기반 `Deployment` 셀렉터",
        },
        {
          token: "labels: { app: web-app, track: stable }",
          note: "상위 `matchLabels`와 `matchExpressions` 조건을 모두 만족해야 생성 허용",
        },
      ],
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
  annotations:
    kubernetes.io/change-cause: "Initial v1 deployment"
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web-app
    matchExpressions:
      - key: track
        operator: In
        values: ["stable", "canary"]
  template:
    metadata:
      labels:
        app: web-app
        track: stable
    spec:
      containers:
        - name: nginx
          image: nginx:1.27`,
    },
  ],
  examTraps: [
    {
      trap: "`Service` 매니페스트에 `Deployment`처럼 `spec.selector.matchLabels`를 적었다가 적용 오류 발생",
      reason:
        "`Service`의 `spec.selector`는 단순 키-값 맵(`map[string]string`)이므로 `matchLabels` 키를 지원하지 않습니다.",
      fix: "`Service`에서는 `spec.selector` 바로 아래에 `app: web`처럼 키-값을 직접 적으세요.",
    },
    {
      trap: "`kubectl get pods -l !canary`처럼 작은따옴표 없이 `!`를 입력해 셸 오류 발생",
      reason:
        "Bash와 Zsh 셸에서 `!`나 `()`는 따옴표 없이 쓰면 히스토리 치환이나 문법 오류를 일으킵니다.",
      fix: "Set 기반 셀렉터(`in`, `notin`, `!key`)는 항상 작은따옴표(`'...'`)로 감싸 실행하세요.",
    },
    {
      trap: "`kubectl label pod web env=prod`로 기존 라벨을 바꾸려다 `already has a value` 오류 발생",
      reason:
        "실수로 기존 라벨을 덮어쓰는 일을 막으려고 `kubectl label`과 `kubectl annotate`는 기본적으로 덮어쓰기를 거부합니다.",
      fix: "기존 키의 값을 바꿀 때는 반드시 `--overwrite` 플래그를 붙이세요.",
    },
  ],
  watchChecklist: [
    "`Labels`(식별·63자 이하·셀렉터 조회)와 `Annotations`(비식별 메타데이터·자유 형식)의 차이를 구분할 수 있다.",
    "`-l 'env in (prod,dev),!debug'` 같은 복합 셀렉터와 `--show-labels`, `-L`을 능숙하게 쓸 수 있다.",
    "`Service`(`spec.selector`)와 `Deployment`(`matchLabels`/`matchExpressions`)의 스펙 차이를 안다.",
    "라벨을 바꿔 장애 `Pod`를 `Service`와 `ReplicaSet`에서 격리해 보존하는 기법을 이해한다.",
  ],
  officialDocs: [
    {
      label: "Labels and Selectors",
      url: "https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
    },
    {
      label: "Annotations",
      url: "https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/",
    },
    {
      label: "Field Selectors",
      url: "https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors/",
    },
  ],
};
