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
    "Kubernetes에서 Pod·Service·Deployment·NetworkPolicy는 객체 이름으로 직접 엮이지 않고 전부 `metadata.labels`와 `selector`의 느슨한 매칭으로 연결됩니다. 핵심은 두 가지입니다. 첫째, 검색·그룹핑·라우팅 대상에는 엄격한 문자 길이 제약(63자 이하)을 따르는 **Label**을 쓰고, 빌드 번호·릴리스 노트·툴 설정처럼 셀렉터로 찾지 않는 부가 설명은 **Annotation**에 둡니다. 둘째, `kubectl get -l`에서는 등치(`=`, `!=`)뿐 아니라 집합(`in`, `notin`, 키 존재/부재) 표현식을 자유롭게 조합해 수백 개 객체 중 원하는 대상만 1초 만에 추려낼 수 있어야 합니다.",
  deepDiveConcepts: [
    {
      id: "labels-vs-annotations-purpose",
      term: "Labels vs Annotations 역할 분리 및 명명 제약",
      englishTerm: "Labels (Identifying) vs Annotations (Non-Identifying)",
      oneLineDef:
        "Labels는 Service·컨트롤러·`kubectl -l`이 객체를 선택·분류하기 위한 색인용 키-값(63자 제한)이고, Annotations는 도구나 사람이 참고할 비식별 설명·메타데이터(길고 자유로운 문자열)입니다.",
      whyItExists:
        "하나의 메타데이터 맵에 검색용 태그와 긴 JSON/빌드 메모를 전부 넣으면 etcd 인덱싱 성능이 저하되고 셀렉터 표현식이 깨집니다. 색인 대상(Label)과 비색인 부록(Annotation)을 분리해 컨트롤러의 Watch/필터링 효율을 높입니다.",
      howItWorks: [
        "Label 제약: 키는 선택적 `<prefix>/<name>`(prefix 최대 253자 DNS 서브도메인, name 최대 63자 영숫자/`-`/`_`/`.`), 값은 **63자 이하**이며 시작·끝은 영숫자여야 합니다(공백·긴 URL 불가).",
        "Annotation 유연성: 키 형식은 Label과 비슷하지만 값은 크기 제한(객체 전체 256KB 내) 외에 형식 제약이 없어 JSON, 멀티라인 설명, Ingress 어노테이션(`nginx.ingress.kubernetes.io/...`), 변경 사유(`kubernetes.io/change-cause`) 등을 자유롭게 저장합니다.",
        "다대다 연결: 하나의 Pod에 `app=web`, `tier=frontend`, `env=prod`, `version=v2`처럼 여러 Label을 붙여 두면 Deployment, Service, NetworkPolicy, HPA가 각기 다른 Label 조합으로 같은 Pod를 독립적으로 선택할 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "metadata.labels",
          role: "객체 식별 및 Selector 매칭용 키-값 쌍 (권장 표준 키: `app.kubernetes.io/name` 등)",
          example: "labels: { app: payment, env: prod }",
        },
        {
          name: "metadata.annotations",
          role: "셀렉터로 조회할 수 없는 비식별 메타데이터 (빌드 정보, Ingress 설정 등)",
          example: 'annotations: { "kubernetes.io/change-cause": "upgrade to 1.27" }',
        },
        {
          name: "kubectl label / annotate",
          role: "실행 중인 리소스에 Label/Annotation을 추가, 덮어쓰기(`--overwrite`), 삭제(`key-`)하는 명령",
          example: "kubectl label pod web env=staging --overwrite",
        },
      ],
      comparison: {
        title: "Labels vs Annotations 핵심 비교",
        headers: ["구분", "Labels", "Annotations"],
        rows: [
          [
            "주 목적",
            "객체 그룹핑, Service/Controller Selector 매칭",
            "설명, 빌드/배포 이력, 인그레스·툴 설정 전달",
          ],
          [
            "값 제약",
            "63자 이하, 공백/특수문자 제한 (영숫자 시작·끝)",
            "사실상 제한 없음 (JSON, URL, 멀티라인 가능)",
          ],
          [
            "Selector 조회",
            "가능 (`kubectl get pods -l ...`)",
            "불가 (Kubernetes API Selector 필터 대상 아님)",
          ],
        ],
      },
      mentalModel:
        "Label은 '도서관 책 등뼈에 붙은 분류 스티커(소설/IT/빨간색)'라서 사서가 한 번에 같은 스티커 책을 다 찾아낼 수 있고, Annotation은 '책 표지 안쪽에 적힌 기증자 메모나 대출 유의사항'이라 검색용이 아닌 참고용입니다.",
    },
    {
      id: "equality-vs-set-based-selectors",
      term: "Equality 기반 vs Set 기반 Label Selector 및 Field Selector",
      englishTerm: "Label Selectors & Field Selectors",
      oneLineDef:
        "Label Selector는 쉼표(`,`)로 AND 결합되며 등치 연산(`=`, `!=`)과 집합 연산(`in`, `notin`, `key`, `!key`)을 지원하고, Field Selector(`--field-selector`)는 리소스 자체 필드(`status.phase`, `spec.nodeName`)를 필터링합니다.",
      whyItExists:
        "여러 환경(`dev`, `staging`, `prod`)과 계층(`web`, `api`, `db`)이 섞인 네임스페이스에서 원하는 부분집합만 정확히 조회하거나 일괄 삭제·수정하려면 집합 조건 표현이 필수입니다.",
      howItWorks: [
        "Equality-based (등치 기반): `=`, `==`, `!=` 세 연산자를 사용합니다. 예: `kubectl get pods -l 'env=prod,tier!=db'` (쉼표는 논리 AND).",
        "Set-based (집합 기반): `in`, `notin`, `exists`(키만 적음), `does not exist`(`!key`)를 지원합니다. 예: `kubectl get pods -l 'env in (prod,staging),!canary'`.",
        "셸 따옴표 주의: `!`나 괄호 `()`는 Bash/Zsh에서 특수문자로 해석되므로 Set 기반 셀렉터는 반드시 작은따옴표(`'...'`)로 감싸야 합니다.",
        "Field Selector (`--field-selector`): 라벨이 아닌 객체의 실제 스펙/상태 필드를 필터링할 때 사용합니다(`=`, `==`, `!=`만 지원, OR/in 미지원). 예: `--field-selector status.phase=Running,spec.nodeName=worker-01`.",
      ],
      keyFieldsOrFlags: [
        {
          name: "-l / --selector",
          role: "Label 기반 필터링 (목록 조회·로그·삭제 등 거의 모든 `kubectl` 명령에서 지원)",
          example: "kubectl get pods -l 'app in (web,api),env!=dev'",
        },
        {
          name: "--show-labels",
          role: "`kubectl get` 테이블 마지막 열에 모든 객체의 라벨 목록 출력",
          example: "kubectl get pods --show-labels",
        },
        {
          name: "-L <label-key>",
          role: "지정한 라벨 키의 값을 테이블의 독립 컬럼으로 펼쳐 출력",
          example: "kubectl get pods -L app,env",
        },
        {
          name: "--field-selector",
          role: "`status.phase`, `metadata.name`, `spec.nodeName` 등 리소스 필드로 필터링",
          example: "kubectl get pods --field-selector status.phase!=Running",
        },
      ],
      mentalModel:
        "Equality 셀렉터(`env=prod`)가 '정확히 빨간색 사과만 골라내기'라면, Set 셀렉터(`env in (prod,staging),!deprecated`)는 '빨간색이거나 초록색이면서 폐기 딱지가 안 붙은 사과를 바구니에서 한 번에 추려내기'입니다.",
    },
    {
      id: "controller-matchlabels-vs-matchexpressions",
      term: "리소스별 Selector 스펙 차이 (`selector` 맵 vs `matchLabels`/`matchExpressions`)",
      englishTerm: "Service Simple Selector vs Workload LabelSelector",
      oneLineDef:
        "Service는 단순 키-값 맵(`spec.selector`)으로 Equality AND 매칭만 지원하는 반면, Deployment·ReplicaSet·Job·NetworkPolicy는 `matchLabels`와 `matchExpressions`(Set 기반)를 모두 지원합니다.",
      whyItExists:
        "초기 API인 Service(`v1`)는 빠른 패킷/엔드포인트 매핑을 위해 단순 맵 구조를 유지하고, 이후 설계된 `apps/v1` 워크로드 컨트롤러와 `networking.k8s.io/v1`은 집합 연산이 가능한 통합 `LabelSelector` 구조를 채택했습니다.",
      howItWorks: [
        "Service 스타일 (`spec.selector`): `matchLabels`라는 하위 키 없이 바로 `app: web`처럼 키-값을 적습니다. 2개 적으면 AND 조건입니다.",
        "Deployment/ReplicaSet 스타일 (`spec.selector.matchLabels` / `matchExpressions`): `matchLabels`는 단순 일치 맵이고, `matchExpressions`는 `{ key, operator: In|NotIn|Exists|DoesNotExist, values: [...] }` 배열입니다.",
        "모두 충족 조건: `matchLabels`와 `matchExpressions`를 함께 적으면 두 조건을 **모두(AND)** 만족하는 Pod만 선택됩니다. 그리고 Deployment에서는 이 `selector`가 `spec.template.metadata.labels`를 반드시 포함해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.selector.matchLabels",
          role: "Deployment/NetworkPolicy에서 정확한 키-값 일치 조건 정의",
          example: "matchLabels: { app: api }",
        },
        {
          name: "spec.selector.matchExpressions",
          role: "`In`, `NotIn`, `Exists`, `DoesNotExist` 집합 연산 조건 리스트 정의",
          example: "- { key: tier, operator: In, values: [frontend, api] }",
        },
        {
          name: "Service spec.selector",
          role: "Service는 `matchLabels` 없이 키-값 맵 직접 작성 (Set 연산 불가)",
          example: "selector:\n  app: api",
        },
      ],
      mentalModel:
        "`Service`의 셀렉터는 구형 검색창(정확한 단어 일치만 가능)이고, `Deployment`/`NetworkPolicy`의 `matchExpressions`는 고급 필터 검색창(포함/제외/키 존재 여부까지 조합 가능)입니다.",
    },
  ],
  architectureDiagram: `  [Pod: metadata.labels]
   app: web
   tier: frontend
   env: prod
   track: stable
       |
       +--- Service (spec.selector: { app: web, env: prod })  --> 단순 Equality AND 매칭
       |
       +--- Deployment (spec.selector.matchLabels + matchExpressions)
       |      matchLabels: { app: web }
       |      matchExpressions: [{ key: track, operator: In, values: [stable, canary] }]
       |
       +--- kubectl get pods -l 'app=web,track in (stable,canary),!debug'  --> 즉시 CLI 필터링`,
  coreConcepts: [
    {
      title: "1. kubectl label / annotate 실전 조작 3종 세트",
      summary:
        "기존 YAML을 다시 apply하지 않고도 실행 중인 리소스의 라벨과 어노테이션을 즉시 추가·수정·제거할 수 있습니다.",
      bullets: [
        "추가: `kubectl label pod web release=v1` (이미 키가 있으면 오류 발생)",
        "수정(덮어쓰기): `kubectl label pod web release=v2 --overwrite`",
        "삭제(키 뒤에 `-` 붙임): `kubectl label pod web release-`",
        "다수 대상 일괄 태깅: `kubectl label pods -l app=web tier=frontend`",
      ],
    },
    {
      title: "2. 라벨을 수정하면 ReplicaSet/Service에서 무슨 일이 일어나는가?",
      summary:
        "라벨 변경만으로 컨트롤러의 소속이나 Service 트래픽 유입을 실시간으로 분리할 수 있습니다.",
      bullets: [
        "장애가 난 특정 Pod의 라벨을 `kubectl label pod web-abc app=web-quarantine --overwrite`로 바꾸면, Service는 즉시 그 Pod로의 트래픽을 끊고(EndpointSlice 제외), ReplicaSet은 부족한 1개를 채우기 위해 새 정상 Pod를 즉시 띄우며, 장애 Pod는 삭제되지 않아 사후 디버깅이 가능해집니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "label-selector-queries",
      title: "CKAD 실전 Label · Field Selector 필터링 및 라벨 조작",
      description:
        "집합 연산 필터링, 특정 라벨 컬럼 출력, 라벨 변경으로 Service/ReplicaSet에서 Pod를 격리하는 명령 모음입니다.",
      language: "bash",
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
        "`In` 연산자를 사용해 `track`이 `stable` 또는 `canary`인 Pod를 함께 포괄하도록 설계한 예시입니다.",
      language: "yaml",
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
      trap: "Service 매니페스트에 Deployment처럼 `spec.selector.matchLabels`를 적었다가 적용 오류 발생",
      reason:
        "`Service` 리소스의 `spec.selector`는 `LabelSelector` 타입이 아니라 단순 `map[string]string`이므로 `matchLabels` 키가 존재하지 않습니다.",
      fix: "Service에서는 `spec.selector` 바로 아래에 `app: web` 형태로 키-값을 직접 작성하세요.",
    },
    {
      trap: "`kubectl get pods -l !canary`처럼 작은따옴표 없이 `!`를 입력해 Bash 히스토리 확장 에러 발생",
      reason:
        "Bash/Zsh 셸에서 `!`나 `( )`는 따옴표로 감싸지 않으면 명령 히스토리 치환이나 서브셸 문법 오류를 일으킵니다.",
      fix: "Set 기반 셀렉터(`in`, `notin`, `!key`)는 항상 작은따옴표(`'...'`)로 감싸서 실행하세요.",
    },
    {
      trap: "`kubectl label pod web env=prod`로 기존 라벨을 바꾸려다 `already has a value` 오류 발생",
      reason:
        "실수로 기존 태그를 덮어쓰는 것을 막기 위해 `kubectl label`과 `kubectl annotate`는 기본적으로 기존 키 수정을 거부합니다.",
      fix: "기존 값을 변경할 때는 반드시 `--overwrite` 플래그를 추가하세요.",
    },
  ],
  watchChecklist: [
    "Label(식별·63자 이하·셀렉터 조회)과 Annotation(비식별 메타데이터·자유 형식)의 차이를 구분할 수 있다.",
    "`-l 'env in (prod,dev),!debug'` 같은 Set/Equality 복합 셀렉터와 `--show-labels`, `-L`을 자유롭게 쓸 수 있다.",
    "Service(`spec.selector`)와 Deployment/NetworkPolicy(`matchLabels`/`matchExpressions`)의 스펙 차이를 안다.",
    "라벨을 변경해 장애 Pod를 Service/ReplicaSet에서 격리하고 보존하는 트러블슈팅 기법을 이해한다.",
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
