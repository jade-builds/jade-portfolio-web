import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "crd-helm-kustomize-kustomize-overlays",
  sectionId: "crd-helm-kustomize",
  title: "Kustomize Base/Overlay와 kubectl apply -k 패치 관리",
  subtitle:
    "템플릿 문법 없이 순수 YAML 합성(`kustomization.yaml`)으로 환경별 차이를 관리하는 Base/Overlay 구조, 제너레이터 해시, 패치 전략 비교",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "Helm이 `{{ .Values.replicas }}` 같은 Go 템플릿 문법으로 YAML을 '찍어내는' 도구라면, Kustomize는 원본 YAML을 그대로 유효한 Kubernetes 매니페스트로 유지한 채 환경별 차이만 겹쳐서(Overlay) '합성'하는 도구입니다. Kubernetes v1.14부터 `kubectl`에 기본 내장되어 별도 바이너리 없이 `kubectl kustomize <dir>`로 결과를 미리 보고 `kubectl apply -k <dir>`로 즉시 반영할 수 있습니다. 핵심 개념은 세 가지입니다. ① 공통 원본을 담는 `base`와 환경별 변형을 담는 `overlays`, ② ConfigMap/Secret 변경 시 자동 롤아웃을 유도하는 `Generator`의 해시 접미사, ③ 구조적 병합(Strategic Merge)과 정밀 JSON 6902 패치의 구분입니다.",
  deepDiveConcepts: [
    {
      id: "kustomize-template-free-model",
      term: "템플릿 없는 선언형 합성(`kustomization.yaml`)과 `kubectl -k`",
      englishTerm: "Template-Free Configuration · Built-in kubectl -k",
      oneLineDef:
        "Kustomize는 원본 YAML에 템플릿 치환 기호를 섞지 않고, `kustomization.yaml` 지시서만 읽어 공통 필드 주입·리소스 생성·패치를 수행한 순수 YAML 스트림을 출력합니다.",
      whyItExists:
        "Helm 차트는 템플릿 분기가 복잡해지면 원본 YAML이 무엇인지 읽기 어렵고 IDE 스키마 검증도 깨지기 쉽습니다. Kustomize는 모든 입력 파일이 그 자체로 유효한 표준 Kubernetes YAML이므로 GitOps·코드 리뷰·재사용이 단순해집니다.",
      howItWorks: [
        "지시서 파일 탐색: Kustomize는 지정한 디렉터리 내 `kustomization.yaml`(또는 `kustomization.yml`, `Kustomization`)을 진입점으로 읽습니다.",
        "리소스 수집 (`resources`): `resources:` 목록에 나열된 로컬 YAML 파일이나 다른 Kustomize 디렉터리(예: `../../base`)를 읽어 메모리 상의 리소스 집합으로 적재합니다.",
        "변환 및 패치 적용: `namespace`, `namePrefix`/`nameSuffix`, `labels`/`commonLabels`, `images`, `patches` 규칙을 순서대로 적용해 최종 매니페스트를 합성합니다.",
        "미리보기와 적용 분리: `kubectl kustomize <dir>`(또는 `kustomize build <dir>`)은 클러스터에 아무것도 보내지 않고 최종 YAML만 stdout으로 출력하며, `kubectl apply -k <dir>`은 빌드와 적용을 한 번에 수행합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl kustomize <dir>",
          role: "클러스터 적용 없이 `kustomization.yaml` 기준으로 병합된 최종 YAML 미리보기",
          example: "kubectl kustomize overlays/prod",
        },
        {
          name: "kubectl apply -k <dir>",
          role: "Kustomize 빌드를 수행하고 결과 리소스들을 클러스터에 일괄 생성·갱신",
          example: "kubectl apply -k overlays/dev",
        },
        {
          name: "kubectl diff -k <dir>",
          role: "실제 클러스터에 떠 있는 리소스와 Kustomize 빌드 결과의 차이 사전 비교",
          example: "kubectl diff -k overlays/prod",
        },
        {
          name: "kubectl delete -k <dir>",
          role: "Kustomize로 빌드되는 리소스 목록 전체를 클러스터에서 삭제",
          example: "kubectl delete -k overlays/dev",
        },
      ],
      mentalModel:
        "Helm이 '빈칸이 뚫린 문서 양식에 변수를 채워 인쇄'하는 방식이라면, Kustomize는 '이미 완성된 기본 문서 위에 수정 테이프와 포스트잇(`overlays`)을 겹쳐 복사기를 돌리는' 방식입니다.",
    },
    {
      id: "kustomize-base-and-overlays",
      term: "Base / Overlay 계층과 Cross-Cutting 필드(`namePrefix` · `namespace` · `labels`)",
      englishTerm: "Bases & Overlays · Cross-Cutting Transformations",
      oneLineDef:
        "공통 리소스를 `base/`에 두고 `overlays/dev`, `overlays/prod`가 `resources: [../../base]`로 참조하면서 환경별 네임스페이스·접두사·이미지 태그·레플리카만 덮어씁니다.",
      whyItExists:
        "개발·스테이징·운영 환경마다 Deployment·Service YAML을 통째로 복사해 두면 포트 하나를 바꿀 때도 모든 환경 파일을 고쳐야 합니다. Base를 단일 진실 공급원으로 두면 공통 변경은 한 번만 수정하고 환경별 차이만 Overlay에 격리할 수 있습니다.",
      howItWorks: [
        "Base 디렉터리 구성: 환경에 무관한 표준 `deployment.yaml`, `service.yaml`과 이들을 나열한 `base/kustomization.yaml`을 둡니다.",
        "Overlay 참조: `overlays/prod/kustomization.yaml`의 `resources:`에 `- ../../base`를 지정해 Base의 모든 리소스를 상속받습니다.",
        "일괄 변환(Cross-cutting): `namespace: prod`는 모든 네임스페이스 스코프 리소스에 네임스페이스를 주입하고, `namePrefix: prod-`는 이름 앞에 접두사를 붙이며 Service/Deployment 간 참조 이름도 가능한 범위에서 함께 갱신합니다.",
        "`images` 변환기: 패치 파일을 따로 쓰지 않고 `images:` 블록만으로 특정 이미지의 `newName`이나 `newTag`를 깔끔하게 교체할 수 있습니다.",
      ],
      comparison: {
        title: "Helm vs Kustomize 구조 및 선택 기준 비교",
        headers: ["비교 항목", "Helm", "Kustomize"],
        rows: [
          [
            "커스터마이징 방식",
            "Go 템플릿(`{{ .Values.* }}`) + `values.yaml`",
            "템플릿 없는 순수 YAML + `kustomization.yaml` 패치",
          ],
          [
            "패키징 / 의존성 / 롤백",
            "Chart 버전, Subchart 의존성, `helm rollback` 내장",
            "패키징·리비전 롤백 기능 없음 (`kubectl` + Git 이력 의존)",
          ],
          [
            "적합한 대상",
            "PostgreSQL, Nginx Ingress 등 서드파티 패키지 배포",
            "사내 마이크로서비스의 dev/staging/prod 환경 변형 관리",
          ],
        ],
      },
      mentalModel:
        "`base/`는 '자동차 기본 트림 설계도'이고, `overlays/dev`와 `overlays/prod`는 기본 설계도를 그대로 참조하면서 색상·타이어·엔진 출력 옵션만 추가 주문하는 '옵션 패키지 주문서'입니다.",
    },
    {
      id: "kustomize-generators-and-hashes",
      term: "`configMapGenerator` · `secretGenerator`와 해시 접미사 롤아웃",
      englishTerm: "Resource Generators · Content Hash Suffix",
      oneLineDef:
        "Kustomize의 제너레이터로 ConfigMap/Secret을 만들면 이름 뒤에 내용 기반 10자리 해시가 붙고, 이를 참조하는 Deployment·Pod의 이름 참조까지 자동 치환되어 설정 변경 시 즉시 새 롤아웃이 발생합니다.",
      whyItExists:
        "일반 `ConfigMap`을 같은 이름으로 수정해 `apply`하면 기존 Pod는 재시작되지 않아 새 설정이 반영되지 않는 경우가 많습니다. 내용 해시가 바뀌어 리소스 이름이 새로 생성되면 Deployment의 `spec.template`도 바뀌므로 Kubernetes가 자동으로 안전한 RollingUpdate를 수행합니다.",
      howItWorks: [
        "소스 기반 생성: `configMapGenerator`와 `secretGenerator`는 `literals`(키=값), `files`(파일 내용), `envs`(`.env` 파일) 세 가지 입력을 받아 표준 ConfigMap/Secret 매니페스트를 합성합니다.",
        "콘텐츠 해시 접미사: 예를 들어 `name: app-config`로 선언하면 실제 생성 이름은 `app-config-8f4d9c2b1a`처럼 내용 해시가 붙습니다.",
        "자동 참조 치환: 같은 Kustomization 범위 안의 Deployment/Pod에서 `configMapRef: { name: app-config }` 또는 `secretKeyRef: { name: db-creds }`처럼 **해시 없는 기본 이름**으로 적어 두면 Kustomize가 빌드 시 해시가 붙은 실제 이름으로 자동 바꿔줍니다.",
        "해시 비활성화 옵션: 외부 시스템이 고정 이름을 요구할 때만 `generatorOptions: { disableNameSuffixHash: true }`로 해시를 끌 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "configMapGenerator",
          role: "`literals`, `files`, `envs`로부터 해시 접미사가 붙은 불변형 ConfigMap 생성",
          example: "literals: [LOG_LEVEL=info]",
        },
        {
          name: "secretGenerator",
          role: "파일·리터럴·env로부터 base64 인코딩된 Secret 생성 (Trailing newline 주의: `echo -n`)",
          example: "files: [password.txt]",
        },
        {
          name: "generatorOptions.disableNameSuffixHash",
          role: "`true` 설정 시 이름 뒤 해시 접미사 생성을 끔 (기본값 `false`)",
          example: "disableNameSuffixHash: true",
        },
      ],
      mentalModel:
        "설정이 바뀔 때마다 새 버전 번호가 찍힌 파일명(`config-v2.json`)을 만들고 참조하는 코드까지 자동으로 치환해 주는 '캐시 버스팅(Cache Busting)' 장치입니다.",
    },
    {
      id: "kustomize-patches-strategic-vs-json",
      term: "Strategic Merge Patch vs JSON 6902 Patch (`patches`)",
      englishTerm: "Strategic Merge Patch · JSON Patch (RFC 6902)",
      oneLineDef:
        "Kustomize는 리소스 구조 모양 그대로 덮어쓰는 `Strategic Merge Patch`와, `op/path/value`로 특정 경로를 정확히 추가·교체·삭제하는 `JSON 6902 Patch`를 `patches` 필드에서 모두 지원합니다.",
      whyItExists:
        "대부분의 필드는 부분 YAML 조각을 합치는 방식이 읽기 쉽지만, 리스트의 특정 인덱스 요소를 삭제하거나 CustomResource처럼 병합 키 메타데이터가 없는 객체는 정확한 JSON 경로 연산이 필요하기 때문입니다.",
      howItWorks: [
        "Strategic Merge Patch: 수정할 리소스의 `apiVersion`, `kind`, `metadata.name`과 바꿀 하위 필드만 적은 YAML을 합칩니다. K8s 내장 스키마의 merge key(예: `containers[*].name`)를 인식해 이름이 같은 컨테이너 필드만 병합하고, `$patch: delete` 지시어로 항목 제거도 가능합니다.",
        "JSON 6902 Patch: `target`(대상 `group/version/kind/name`)을 지정하고 `patch`에 `op: replace | add | remove`, `path: /spec/replicas`, `value: 5` 리스트를 적어 배열 인덱스나 임의 경로를 정밀 조작합니다.",
        "현대화된 단일 `patches:` 필드: 과거 `patchesStrategicMerge`와 `patchesJson6902`로 나뉘어 있던 필드는 현재 통합 `patches:` 목록으로 통합되어 `path:` 또는 인라인 `patch:`와 `target:`을 함께 씁니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "patches[*].path / patch",
          role: "외부 패치 파일 경로 또는 인라인 YAML/JSON6902 패치 본문 지정",
          example: "path: replica-patch.yaml",
        },
        {
          name: "patches[*].target",
          role: "패치를 적용할 대상 리소스를 `group`, `version`, `kind`, `name`, `labelSelector`로 선택",
          example: "target: { kind: Deployment, name: web }",
        },
      ],
      mentalModel:
        "Strategic Merge Patch는 '원본 양식에서 고칠 칸만 적어서 겹쳐 놓는 수정안'이고, JSON 6902 Patch는 '3페이지 2번째 줄의 숫자를 5로 바꿔라'라고 좌표를 찍어 지시하는 정밀 편집 명령입니다.",
    },
  ],
  architectureDiagram: `  base/                                overlays/prod/
  ├── kustomization.yaml               ├── kustomization.yaml
  │   (resources: deployment, svc)     │   - resources: [../../base]
  ├── deployment.yaml                  │   - namespace: prod
  └── service.yaml                     │   - namePrefix: prod-
                                       │   - patches: (replicas: 5)
                                       │   - images: (newTag: 1.27.2)
                                       └── replica-patch.yaml
                     |                              |
                     +--------------+---------------+
                                    |
                                    v
                   [ kubectl kustomize overlays/prod ]
                   (순수 YAML 병합 · 해시 접미사 참조 치환)
                                    |
                                    v
                   [ kubectl apply -k overlays/prod ]
                                    |
                                    v
                         (kube-apiserver 적용)`,
  coreConcepts: [
    {
      title: "1. Base와 Overlay 디렉터리 표준 레이아웃",
      summary:
        "Base는 환경 독립적인 기본 골격을 유지하고, Overlay는 자신의 `kustomization.yaml`에서 `../../base`를 불러와 차이점만 덮어씁니다.",
      bullets: [
        "Base와 Overlay의 경계: `base/` 안에는 특정 환경(`prod` 등) 전용 네임스페이스나 과도한 레플리카 수를 하드코딩하지 않습니다.",
        "Overlay는 필요에 따라 중첩 참조가 가능하지만, 실무·시험에서는 1단계(`base` → `overlays/<env>`)를 유지하는 편이 추적이 가장 쉽습니다.",
        "적용 전 반드시 `kubectl kustomize <overlay-dir> | less`로 최종 이름(`namePrefix`), 네임스페이스, 라벨이 의도대로 합성됐는지 눈으로 확인합니다.",
      ],
    },
    {
      title: "2. 리소스 이름 참조 자동 연결 범위",
      summary:
        "`namePrefix`나 `configMapGenerator`로 이름이 바뀌면 Kustomize가 같은 Kustomization 내 참조 필드를 자동으로 함께 바꿔 줍니다.",
      bullets: [
        "Deployment의 `envFrom.configMapRef.name`이나 `volumes[*].configMap.name`에 base 이름만 적으면 해시와 접두사가 자동 반영됩니다.",
        "단, Kustomization 외부에 이미 존재하는(외부에서 별도 생성된) ConfigMap/Secret 이름은 치환되지 않고, Kustomization 안에 선언된 리소스만 대상이 됩니다.",
      ],
    },
    {
      title: "3. Kustomize 적용·검증 CLI 요약",
      summary:
        "`-f` 대신 `-k` 플래그를 사용한다는 점만 정확히 구분하면 기존 `kubectl` 워크플로와 100% 동일합니다.",
      bullets: [
        "`kubectl kustomize <dir>`: 빌드 결과 YAML 출력 (적용 안 함).",
        "`kubectl apply -k <dir>`: 빌드 후 클러스터에 적용.",
        "`kubectl diff -k <dir>`: 클러스터 현재 상태와의 변경점(diff) 확인.",
        "`kubectl delete -k <dir>`: 해당 Overlay로 관리되는 리소스 일괄 삭제.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "kustomize-base-layout",
      title: "base/kustomization.yaml — 공통 리소스와 ConfigMap 제너레이터",
      description:
        "`base/` 디렉터리에서 공통 Deployment/Service와 설정용 ConfigMap을 묶어 선언하는 기본 지시서입니다.",
      language: "yaml",
      code: `# base/kustomization.yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - deployment.yaml
  - service.yaml

configMapGenerator:
  - name: app-config
    literals:
      - APP_ENV=base
      - LOG_LEVEL=info`,
    },
    {
      id: "kustomize-overlay-patch",
      title: "overlays/prod/kustomization.yaml — 네임스페이스 · 이미지 · 패치 적용",
      description:
        "Base를 참조하면서 운영 네임스페이스, 이름 접두사, 이미지 태그, 레플리카 수 및 JSON 패치를 한 번에 합성하는 Overlay 예시입니다.",
      language: "yaml",
      code: `# overlays/prod/kustomization.yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

namespace: prod
namePrefix: prod-

resources:
  - ../../base

images:
  - name: nginx
    newTag: "1.27.2"

# Strategic Merge Patch와 JSON 6902 Patch를 unified patches 필드로 적용
patches:
  - patch: |-
      apiVersion: apps/v1
      kind: Deployment
      metadata:
        name: web
      spec:
        replicas: 4
  - target:
      group: apps
      version: v1
      kind: Deployment
      name: web
    patch: |-
      - op: replace
        path: /spec/template/spec/containers/0/resources/limits/memory
        value: "512Mi"`,
    },
    {
      id: "kustomize-build-and-apply",
      title: "Kustomize 빌드 미리보기 · Diff 확인 · Apply 실행",
      description:
        "클러스터에 반영하기 전 `kubectl kustomize`로 해시 접미사와 패치 결과를 확인한 뒤 `-k`로 적용하는 루틴입니다.",
      language: "bash",
      code: `# 1. 실제 클러스터 변경 없이 병합된 최종 YAML 확인
kubectl kustomize overlays/prod

# 2. 현재 클러스터 리소스와의 차이 미리 비교
kubectl diff -k overlays/prod

# 3. Kustomize Overlay 적용
kubectl apply -k overlays/prod

# 4. 생성된 리소스 및 해시가 붙은 ConfigMap 이름 확인
kubectl get deploy,svc,cm -n prod`,
    },
  ],
  examTraps: [
    {
      trap: "`kubectl apply -f overlays/prod/`처럼 `-k` 대신 `-f`를 사용해 Kustomize를 적용하려 함",
      reason:
        "`-f`는 디렉터리 안의 모든 YAML을 단순 Kubernetes 리소스로 읽으려 하므로 `kustomization.yaml`을 만나면 `no matches for kind \"Kustomization\"` 에러가 발생합니다.",
      fix: "Kustomize 디렉터리를 적용하거나 삭제할 때는 반드시 `-k` (`kubectl apply -k`, `kubectl delete -k`)를 사용하세요.",
    },
    {
      trap: "`commonLabels`를 기존에 이미 떠 있는 Deployment Overlay에 추가했다가 `apply -k`가 실패함",
      reason:
        "`commonLabels`는 `metadata.labels`뿐 아니라 `spec.selector.matchLabels`에도 라벨을 삽입하는데, Deployment/Service의 셀렉터는 생성 후 불변(immutable) 필드입니다.",
      fix: "셀렉터를 건드리지 않으려면 신버전 필드인 `labels:` 블록(기본적으로 `includeSelectors: false`)을 사용해 메타데이터·템플릿 라벨만 추가하세요.",
    },
    {
      trap: "`secretGenerator`에 `echo 'secret' > pass.txt`로 만든 파일을 넣어 끝에 개행(`\\n`)이 함께 인코딩됨",
      reason:
        "일반 `echo`는 끝에 줄바꿈 문자를 추가하므로 Secret 디코딩 시 비밀번호 뒤에 `\\n`이 붙어 인증 실패가 발생합니다.",
      fix: "파일로 Secret 값을 만들 때는 항상 `echo -n 'secret' > pass.txt`로 줄바꿈을 제거하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl apply -f`와 `kubectl apply -k`의 차이 및 `kubectl kustomize` 미리보기 방법을 안다.",
    "`base/`와 `overlays/<env>/`를 연결해 `namespace`, `namePrefix`, `images`, `patches`를 적용할 수 있다.",
    "`configMapGenerator` / `secretGenerator`가 해시 접미사를 붙여 자동 롤아웃을 유도하는 원리를 설명할 수 있다.",
    "Strategic Merge Patch와 JSON 6902 Patch(`op`, `path`, `value`, `target`)의 차이를 구분한다.",
    "기존 Deployment에 `commonLabels`를 적용할 때 셀렉터 불변성 충돌이 나는 이유를 안다.",
  ],
  officialDocs: [
    {
      label: "Tasks — Declarative Management of Kubernetes Objects Using Kustomize",
      url: "https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/",
    },
    {
      label: "kubectl Quick Reference",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
  ],
};
