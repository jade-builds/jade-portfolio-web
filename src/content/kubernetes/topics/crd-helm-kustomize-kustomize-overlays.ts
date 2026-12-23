import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "crd-helm-kustomize-kustomize-overlays",
  sectionId: "crd-helm-kustomize",
  title: "Kustomize Base/Overlay와 kubectl apply -k 패치 관리",
  subtitle:
    "템플릿 문법 없이 순수 YAML을 합성하는 Base/Overlay 구조, 제너레이터 해시, 패치 전략 비교를 정리합니다.",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "Helm이 `{{ .Values.replicas }}` 같은 Go 템플릿으로 YAML을 찍어낸다면, Kustomize는 원본 YAML을 그대로 둔 채 환경별 차이만 겹쳐서 합성합니다. `kubectl`에 기본 내장되어 별도 설치 없이 `kubectl kustomize <dir>`로 미리 보고 `kubectl apply -k <dir>`로 바로 반영할 수 있습니다. 핵심은 세 가지입니다. 첫째, 공통 원본인 `base`와 환경별 변형인 `overlays` 구조입니다. 둘째, 설정이 바뀔 때 이름 뒤에 해시를 붙여 자동 롤아웃을 유도하는 `Generator`입니다. 셋째, 구조적 병합(`Strategic Merge Patch`)과 정밀 경로 수정(`JSON 6902 Patch`)의 구분입니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "Kustomize는 템플릿 문법 없이 원본 YAML(`base/`) 위에 환경별 변경(`overlays/<env>/`)을 `kustomization.yaml`로 겹쳐 합성하며 `kubectl -k`에 기본 내장되어 있습니다.",
    },
    {
      label: "합성·롤아웃",
      text: "`configMapGenerator`·`secretGenerator`는 내용 해시 접미사를 붙이고 `Deployment` 참조까지 자동 치환해 설정 변경 시 안전한 롤아웃을 유도합니다.",
    },
    {
      label: "실전 포인트",
      text: "적용·삭제는 `-f`가 아닌 `-k`를 쓰고, `apply -k` 전에 `kubectl kustomize`·`diff -k`로 해시 이름과 불변 `selector` 충돌 여부를 먼저 확인합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "kustomize-template-free-model",
      term: "템플릿 없는 선언형 합성(`kustomization.yaml`)과 `kubectl -k`",
      englishTerm: "Template-Free Configuration · Built-in kubectl -k",
      oneLineDef:
        "Kustomize는 원본 YAML에 템플릿 기호를 섞지 않고 `kustomization.yaml` 지시서만 읽어 공통 필드 주입, 리소스 생성, 패치를 적용한 순수 YAML을 출력합니다.",
      whyItExists:
        "템플릿 분기가 늘어난 매니페스트는 원본 YAML 구조를 읽기 어렵고 IDE 문법 검사도 깨집니다. 템플릿 없는 합성을 쓰지 않으면 사소한 환경 차이에도 복잡한 템플릿 문법을 고쳐야 합니다.",
      howItWorks: [
        "지시서 파싱 (Kustomize): 지정 디렉터리에서 `kustomization.yaml` 파일을 읽어 빌드 규칙을 파악합니다.",
        "원본 리소스 수집 (Kustomize): `resources`에 적힌 로컬 YAML과 상위 디렉터리 리소스를 메모리에 모읍니다.",
        "변환·패치 합성 (Kustomize): 공통 필드 변환과 패치를 순서대로 적용해 순수 Kubernetes YAML을 생성합니다.",
        "미리보기 및 적용 (kubectl): `kubectl kustomize`로 결과를 확인한 뒤 `apply -k`로 클러스터에 반영합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl kustomize <dir>",
          role: "클러스터 적용 없이 `kustomization.yaml` 기준으로 합쳐진 최종 YAML을 미리 봅니다.",
          example: "kubectl kustomize overlays/prod",
        },
        {
          name: "kubectl apply -k <dir>",
          role: "Kustomize 빌드를 실행하고 결과 리소스들을 클러스터에 생성·갱신합니다.",
          example: "kubectl apply -k overlays/dev",
        },
        {
          name: "kubectl diff -k <dir>",
          role: "클러스터에 떠 있는 리소스와 Kustomize 빌드 결과의 차이를 비교합니다.",
          example: "kubectl diff -k overlays/prod",
        },
        {
          name: "kubectl delete -k <dir>",
          role: "Kustomize로 생성·관리되는 리소스 목록 전체를 클러스터에서 삭제합니다.",
          example: "kubectl delete -k overlays/dev",
        },
      ],
      mentalModel:
        "Helm이 '빈칸이 뚫린 양식에 변수를 채워 인쇄'한다면, Kustomize는 '완성된 원본 문서 위에 수정 테이프와 포스트잇(`overlays`)을 겹쳐 복사'하는 방식입니다.",
    },
    {
      id: "kustomize-base-and-overlays",
      term: "`base` / `overlays` 계층과 일괄 변환(`namePrefix` · `namespace` · `images`)",
      englishTerm: "Bases & Overlays · Cross-Cutting Transformations",
      oneLineDef:
        "공통 리소스는 `base/`에 두고 `overlays/dev`, `overlays/prod`가 `resources: [../../base]`로 참조하면서 환경별 차이만 덮어씁니다.",
      whyItExists:
        "환경마다 `Deployment`와 `Service`를 복사해 두면 포트 하나를 바꿀 때도 모든 폴더를 수정해야 합니다. 공통 `base`와 `overlays`를 나누지 않으면 환경 간 설정 불일치가 생깁니다.",
      howItWorks: [
        "공통 기준 정의 (base): `base/`에 환경 공통 리소스와 `base/kustomization.yaml` 기준점을 둡니다.",
        "환경별 덮어쓰기 (overlay): `overlays/<env>`가 `../../base`를 불러와 `namespace`와 `namePrefix`를 덮어씁니다.",
        "이미지·패치 분리 (overlay): 환경별 이미지 태그와 패치를 추가 합성해 `dev`·`prod` 매니페스트를 분리합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "resources",
          role: "포함할 YAML 파일이나 상위 `base` 디렉터리 경로 목록을 지정합니다.",
          example: "resources: [../../base]",
        },
        {
          name: "namespace",
          role: "Overlay 내 모든 네임스페이스 스코프 리소스의 네임스페이스를 일괄 지정합니다.",
          example: "namespace: prod",
        },
        {
          name: "namePrefix / nameSuffix",
          role: "리소스 이름 앞뒤에 접두·접미사를 붙이고 내부 참조 이름도 함께 치환합니다.",
          example: "namePrefix: prod-",
        },
        {
          name: "images",
          role: "별도 패치 파일 없이 특정 컨테이너 이미지 이름이나 태그를 교체합니다.",
          example: "name: nginx / newTag: \"1.27.2\"",
        },
      ],
      mentalModel:
        "`base/`는 '자동차 기본 트림 설계도'이고, `overlays/dev`와 `overlays/prod`는 색상과 타이어 옵션만 추가하는 '환경별 옵션 주문서'입니다.",
    },
    {
      id: "kustomize-generators-and-hashes",
      term: "`configMapGenerator` · `secretGenerator`와 해시 접미사 롤아웃",
      englishTerm: "Resource Generators · Content Hash Suffix",
      oneLineDef:
        "제너레이터로 `ConfigMap`·`Secret`을 만들면 이름 뒤에 내용 기반 해시가 붙고 참조하는 `Deployment` 이름까지 자동 치환되어 새 롤아웃이 일어납니다.",
      whyItExists:
        "일반 `ConfigMap`을 같은 이름으로 수정해 `apply`해도 기존 `Pod`가 재시작되지 않아 새 설정이 바로 반영되지 않습니다. 해시 기반 이름 변경이 없으면 운영 중 설정 반영 누락이 발생합니다.",
      howItWorks: [
        "입력 소스 읽기 (Generator): `literals`·`files`·`envs` 입력을 읽어 `ConfigMap`·`Secret`을 생성합니다.",
        "내용 해시 부여 (Generator): 데이터 해시를 계산해 이름 뒤에 붙입니다(예: `app-config-8f4d9c2b1a`).",
        "참조 이름 자동 치환 (Kustomize): 같은 범위의 `Deployment`가 참조하는 이름을 해시 포함 이름으로 바꿉니다.",
        "자동 롤아웃 트리거 (Controller): `spec.template` 값이 바뀌므로 `apply -k` 시 안전하게 `RollingUpdate`가 돕니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "configMapGenerator",
          role: "`literals`, `files`, `envs`로부터 해시 접미사가 붙은 `ConfigMap`을 생성합니다.",
          example: "literals: [LOG_LEVEL=info]",
        },
        {
          name: "secretGenerator",
          role: "파일·리터럴·env로부터 base64 인코딩된 `Secret`을 생성합니다 (`echo -n` 주의).",
          example: "files: [password.txt]",
        },
        {
          name: "generatorOptions.disableNameSuffixHash",
          role: "`true`로 설정하면 이름 뒤 해시 접미사를 붙이지 않습니다 (기본값 `false`).",
          example: "disableNameSuffixHash: true",
        },
      ],
      mentalModel:
        "설정이 바뀔 때마다 파일명 뒤에 새 버전 해시를 붙이고 참조하는 코드까지 함께 고쳐 주는 '캐시 버스팅' 장치입니다.",
    },
    {
      id: "kustomize-patches-strategic-vs-json",
      term: "Strategic Merge Patch vs JSON 6902 Patch (`patches`)",
      englishTerm: "Strategic Merge Patch · JSON Patch (RFC 6902)",
      oneLineDef:
        "Kustomize는 원본 모양 그대로 덮어쓰는 `Strategic Merge Patch`와 `op`/`path`/`value`로 좌표를 찍어 고치는 `JSON 6902 Patch`를 `patches` 필드에서 모두 지원합니다.",
      whyItExists:
        "부분 YAML 덮어쓰기만으로는 배열 특정 인덱스를 지우거나 병합 키가 없는 `CR`을 고치기 어렵습니다. 반대로 단순 수정에 JSON 경로를 남발하면 가독성과 유지보수성이 떨어집니다.",
      howItWorks: [
        "패치 대상 식별 (Kustomize): `patches:` 목록에서 `target` 또는 인라인 리소스 헤더로 대상을 찾습니다.",
        "전략별 병합 수행 (Kustomize): 부분 YAML은 병합 키 기준으로 합치고, `op`/`path` 목록은 지정 경로를 직접 바꿉니다.",
        "최종 매니페스트 출력 (Kustomize): 원본 `base` 리소스에 패치를 순서대로 덮어쓴 최종 YAML을 출력합니다.",
      ],
      comparison: {
        title: "Strategic Merge Patch vs JSON 6902 Patch 비교 (`patches:`)",
        headers: ["비교 항목", "Strategic Merge Patch", "JSON 6902 Patch"],
        rows: [
          [
            "작성 형식",
            "수정할 필드만 담은 부분 K8s YAML (`apiVersion`/`kind`/`name` 포함)",
            "`target` 지정 후 `op`(`add`/`replace`/`remove`), `path`, `value` 배열",
          ],
          [
            "배열·삭제 처리",
            "K8s 병합 키(`containers[*].name`) 기준 병합, `$patch: delete` 지원",
            "`/spec/.../containers/0`처럼 정확한 배열 인덱스 지정·삭제 가능",
          ],
          [
            "적합한 대상",
            "표준 리소스(`Deployment`, `Service`)의 레플리카·이미지·환경변수 수정",
            "병합 키 없는 `CRD`/`CR`, 특정 배열 요소 정밀 교체·제거",
          ],
        ],
      },
      mentalModel:
        "Strategic Merge Patch는 '원본 양식에서 고칠 칸만 적어 겹치는 수정안'이고, JSON 6902 Patch는 '3페이지 2번째 줄을 5로 바꾸는 좌표 편집'입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  subgraph Src["선언형 소스"]
    direction LR
    Base["base/ 디렉터리<br/>deployment.yaml · service.yaml"]
    Overlay["overlays/prod/<br/>namespace · namePrefix · patches"]
    Base -->|"resources 참조"| Overlay
  end
  subgraph Build["Kustomize 합성 및 적용"]
    direction TB
    Gen["Generator<br/>ConfigMap · Secret 해시 추가"]
    Render["kubectl kustomize<br/>최종 YAML 합성 · 참조 치환"]
    Apply["kubectl apply -k<br/>kube-apiserver 반영"]
    Warn["-f 사용 또는 commonLabels<br/>셀렉터 불변성 충돌 주의"]
    Gen -->|"해시 이름 자동 치환"| Render
    Render -->|"diff 확인 후"| Apply
    Apply -.->|"플래그·라벨 실수 시"| Warn
  end
  Overlay --> Gen
  Overlay --> Render
  class Overlay,Render accent
  class Warn warn`,
  diagramCaption:
    "공통 base 리소스와 환경별 overlay 규칙을 kubectl kustomize로 합성하면 해시 접미사와 패치가 반영된 순수 YAML이 클러스터에 적용됩니다.",
  triageTable: [
    {
      symptom: '`no matches for kind "Kustomization"`',
      stage: "클러스터 적용 시",
      command: "kubectl apply -k overlays/prod",
      cause: "디렉터리에 `-k` 대신 `-f`를 써서 `kustomization.yaml`을 일반 K8s 리소스로 파싱 시도",
    },
    {
      symptom: "`spec.selector` `field is immutable`",
      stage: "Overlay 재적용 시",
      command: "kubectl kustomize overlays/prod | grep -A5 selector",
      cause: "기존 `Deployment`에 `commonLabels`를 추가해 불변 셀렉터가 변경됨 — `labels:` 블록 사용",
    },
    {
      symptom: "`ConfigMap` 수정 후 `Pod` 미재시작",
      stage: "설정 변경 후",
      command: "kubectl get cm -n <ns>",
      cause: "일반 YAML 리소스나 `disableNameSuffixHash: true` 사용으로 해시 접미사 변경 및 롤아웃 미발생",
    },
    {
      symptom: "`Secret` 인증 실패 (끝 개행 혼입)",
      stage: "secretGenerator 사용 시",
      command: "kubectl get secret <name> -o jsonpath='{.data}'",
      cause: "`echo 'pw' > pass.txt`로 끝 개행(`\\n`)이 포함됨 — `echo -n`으로 줄바꿈 제거 필수",
    },
  ],
  coreConcepts: [
    {
      title: "1. Base/Overlay 설계와 적용 전 검증",
      summary:
        "환경 독립성은 `base`에, 검증은 `kustomize` 출력 확인에 집중합니다.",
      bullets: [
        "`base/`에는 운영 전용 네임스페이스나 환경별 레플리카 수를 하드코딩하지 않습니다.",
        "클러스터 반영 전 `kubectl kustomize <dir>`과 `diff -k`로 최종 이름·라벨을 먼저 봅니다.",
      ],
    },
    {
      title: "2. 자동 참조 치환과 불변 필드 함정",
      summary:
        "이름 자동 변경의 적용 범위와 `selector` 불변성 충돌만 조심하면 됩니다.",
      bullets: [
        "같은 `kustomization.yaml` 밖에서 미리 만든 `ConfigMap`·`Secret` 이름은 자동 치환되지 않습니다.",
        "기존 `Deployment`에 `commonLabels`를 추가하면 불변 `selector`가 바뀌어 실패하므로 `labels:` 블록을 씁니다.",
      ],
    },
    {
      title: "3. `-k` 플래그와 Secret 개행 주의",
      summary:
        "디렉터리 적용 플래그와 `secretGenerator` 입력 생성 규칙을 실수 없이 지킵니다.",
      bullets: [
        "폴더 적용·삭제는 `-f`가 아니라 `-k`(`apply -k`, `delete -k`)를 써야 `Kustomization` 오류를 피합니다.",
        "`secretGenerator`용 파일 생성 시 `echo -n`으로 끝 개행(`\\n`) 혼입을 막으세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "kustomize-base-layout",
      title: "base/kustomization.yaml — 공통 리소스와 ConfigMap 제너레이터",
      description:
        "`base/` 디렉터리에서 공통 `Deployment`·`Service`와 설정용 `ConfigMap`을 묶어 선언하는 기본 지시서입니다.",
      language: "yaml",
      highlights: [
        {
          token: "kind: Kustomization",
          note: "디렉터리 내 리소스 목록과 변환 규칙을 선언하는 Kustomize 지시서",
        },
        {
          token: "resources:",
          note: "`base/`에 포함할 공통 원본 YAML 파일 지정",
        },
        {
          token: "configMapGenerator:",
          note: "내용 기반 해시 접미사가 붙는 `ConfigMap` 자동 생성",
        },
      ],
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
        "`base`를 참조하면서 운영 네임스페이스, 이름 접두사, 이미지 태그, 레플리카 수, JSON 패치를 한 번에 합성하는 예시입니다.",
      language: "yaml",
      highlights: [
        {
          token: "namespace: / namePrefix:",
          note: "`base`의 모든 리소스에 운영 네임스페이스와 이름 접두사 일괄 주입",
        },
        {
          token: "images: / newTag:",
          note: "별도 패치 파일 없이 컨테이너 이미지 태그만 간편하게 교체",
        },
        {
          token: "patches: (Strategic / JSON 6902)",
          note: "부분 YAML 병합과 `target`+`op`/`path` 정밀 패치를 하나의 `patches` 블록에서 혼용",
        },
      ],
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
        "클러스터 반영 전에 `kubectl kustomize`로 해시 이름과 패치 결과를 확인한 뒤 `-k`로 적용하는 루틴입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl kustomize",
          note: "클러스터 반영 없이 합성된 해시 이름·네임스페이스·패치 결과 사전 출력",
        },
        {
          token: "kubectl diff -k",
          note: "현재 클러스터 상태와 Overlay 빌드 결과의 변경점만 미리 비교",
        },
        {
          token: "kubectl apply -k",
          note: "Kustomize 디렉터리는 `-f`가 아닌 `-k` 플래그로 생성 및 갱신",
        },
      ],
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
      trap: "`kubectl apply -f overlays/prod/`처럼 `-k` 대신 `-f`로 Kustomize를 적용하려 함",
      reason:
        "`-f`는 폴더 안의 모든 파일을 일반 Kubernetes 리소스로 읽으므로 `kustomization.yaml`을 만나면 `no matches for kind \"Kustomization\"` 오류를 냅니다.",
      fix: "Kustomize 디렉터리를 적용하거나 삭제할 때는 반드시 `-k`(`kubectl apply -k`, `kubectl delete -k`)를 쓰세요.",
    },
    {
      trap: "이미 떠 있는 `Deployment` Overlay에 `commonLabels`를 추가했다가 `apply -k`가 실패함",
      reason:
        "`commonLabels`는 `metadata.labels`뿐 아니라 `spec.selector.matchLabels`까지 바꿉니다. `Deployment`와 `Service`의 `selector`는 생성 후 수정할 수 없는 불변 필드입니다.",
      fix: "셀렉터를 건드리지 않으려면 신버전 `labels:` 블록(기본 `includeSelectors: false`)으로 메타데이터와 템플릿 라벨만 추가하세요.",
    },
    {
      trap: "`secretGenerator`에 `echo 'secret' > pass.txt`로 만든 파일을 넣어 끝에 개행(`\\n`)이 함께 인코딩됨",
      reason:
        "일반 `echo`는 끝에 줄바꿈 문자를 붙입니다. 그대로 `Secret`을 만들면 비밀번호 뒤에 `\\n`이 들어가 인증이 실패합니다.",
      fix: "`Secret`용 파일 값을 만들 때는 항상 `echo -n 'secret' > pass.txt`로 줄바꿈을 빼고 저장하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl apply -f`와 `kubectl apply -k`의 차이 및 `kubectl kustomize` 미리보기 방법을 안다.",
    "`base/`와 `overlays/<env>/`를 연결해 `namespace`, `namePrefix`, `images`, `patches`를 적용할 수 있다.",
    "`configMapGenerator`와 `secretGenerator`가 해시 접미사로 자동 롤아웃을 유도하는 원리를 설명할 수 있다.",
    "`Strategic Merge Patch`와 `JSON 6902 Patch`(`op`, `path`, `value`, `target`)의 차이를 구분한다.",
    "기존 `Deployment`에 `commonLabels`를 넣을 때 `selector` 불변성 충돌이 나는 이유를 안다.",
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
