import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "core-concepts-imperative-and-yaml-workflow",
  sectionId: "core-concepts",
  title: "명령형 생성 · YAML 편집 · kubectl explain 고속 워크플로",
  subtitle:
    "시험과 실무에서 문서를 뒤지지 않고도 `kubectl explain --recursive`, JSONPath 필터, `apply`와 `replace --force`를 조합해 정확하게 매니페스트를 완성하는 루틴",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "CKAD 실전이나 긴급 장애 대응에서 빈 편집기에 YAML 40줄을 처음부터 타이핑하는 것은 시간 낭비이자 오타의 원인입니다. 가장 빠른 루틴은 `kubectl create`/`run`에 `--dry-run=client -o yaml`을 붙여 1차 뼈대를 뽑고, 모르는 중첩 필드나 타입은 브라우저 대신 터미널의 `kubectl explain <resource>.<field> --recursive`로 3초 만에 확인해 채우는 것입니다. 또한 선언형(`kubectl apply`)과 명령형 객체 교체(`kubectl replace --force`)를 언제 구분해 쓰는지, JSONPath로 수십 개 리소스에서 원하는 값만 한 줄로 추출하는 법을 익히면 작업 속도가 두 배 이상 빨라집니다.",
  deepDiveConcepts: [
    {
      id: "object-management-three-approaches",
      term: "Kubernetes 객체 관리 3가지 방식과 `apply` vs `replace --force`",
      englishTerm: "Imperative Commands · Imperative Config · Declarative `apply`",
      oneLineDef:
        "Kubernetes 객체 관리는 CLI 직접 실행(Imperative Commands), 파일 단위 명령 실행(`create`/`replace`), 그리고 3-way merge 기반 선언형(`kubectl apply`) 3가지로 나뉘며, 불변 필드 변경 시에는 `replace --force`가 필요합니다.",
      whyItExists:
        "단발성 테스트에는 한 줄짜리 명령형 커맨드가 가장 빠르고, 팀 협업과 재현 가능한 운영 배포에는 Git으로 관리하는 선언형 매니페스트가 필수입니다. 반면 실행 중인 Pod처럼 대부분 필드가 불변(immutable)인 리소스를 즉시 바꿔야 할 때는 기존 객체를 삭제 후 재생성하는 명령형 교체가 실용적인 탈출구가 됩니다.",
      howItWorks: [
        "Imperative Commands (`run`, `create`, `expose`, `scale`): 파일 없이 즉시 클러스터 상태를 변경합니다. 속도는 가장 빠르지만 매니페스트 파일이 남지 않으므로, 실전에서는 `--dry-run=client -o yaml > file.yaml`로 선언형 파일의 시드(seed)를 뽑는 용도로 활용하는 것이 정석입니다.",
        "Imperative Object Configuration (`create -f`, `replace -f`): YAML 파일에 정의한 내용 그대로 생성하거나 전체 스펙을 덮어씁니다. `kubectl replace --force -f pod.yaml`은 기존 객체를 `delete` 한 뒤 새로 `create`하므로 Pod의 `command`, `ports`, `env`, `volumes` 같은 불변 필드를 고칠 때 유용합니다.",
        "Declarative Object Configuration (`kubectl apply -f`): `apply`는 대상 객체의 `metadata.annotations[\"kubectl.kubernetes.io/last-applied-configuration\"]`에 직전 적용 스펙을 저장합니다. 이후 수정 시 '직전 적용 파일', '현재 파일', '클러스터 Live 상태' 3가지를 비교하는 3-way merge patch를 계산해 변경분만 반영합니다.",
        "혼용 금지 원칙: 동일한 리소스에 `kubectl create -f`로 만든 뒤 `kubectl apply -f`를 실행하면 `last-applied-configuration` 어노테이션이 없어 필드 삭제가 정상 추적되지 않을 수 있습니다. (단, 처음부터 `apply` 또는 `create --save-config`로 관리하면 안전합니다.)",
        "적용 전 사전 검증 (`kubectl diff -f`): `apply` 실행 전에 클러스터 Live 상태와 로컬 매니페스트의 차이를 서버 측 dry-run으로 미리 비교해 의도치 않은 덮어쓰기를 방지합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "--dry-run=client -o yaml",
          role: "API 서버 전송 없이 로컬에서 유효한 YAML 골격만 생성 (출력 리다이렉션 필수 패턴)",
          example: "kubectl create deploy app --image=nginx --dry-run=client -o yaml > app.yaml",
        },
        {
          name: "--dry-run=server",
          role: "실제 저장하지 않고 `kube-apiserver`의 Admission·스키마 검증까지 통과하는지 확인",
          example: "kubectl apply -f app.yaml --dry-run=server",
        },
        {
          name: "kubectl replace --force -f",
          role: "불변 필드 수정 시 기존 리소스를 삭제 후 동일 파일로 즉시 재생성",
          example: "kubectl replace --force -f web-pod.yaml",
        },
        {
          name: "last-applied-configuration",
          role: "`kubectl apply`가 삭제된 필드를 감지해 제거하기 위해 객체 어노테이션에 남기는 직전 스펙",
          example: "metadata.annotations[\"kubectl.kubernetes.io/last-applied-configuration\"]",
        },
        {
          name: "kubectl diff -f",
          role: "적용 전 Live 상태와 변경될 매니페스트의 diff를 미리 확인",
          example: "kubectl diff -f app.yaml",
        },
      ],
      comparison: {
        title: "Kubernetes 객체 관리 3가지 기법 비교",
        headers: ["관리 방식", "대표 명령어", "장단점 및 적합한 상황"],
        rows: [
          [
            "Imperative Commands",
            "`run`, `create`, `expose`, `set`",
            "가장 빠름 / 이력 미보관 → 일회성 테스트 및 `--dry-run=client` 초안 생성",
          ],
          [
            "Imperative Object Config",
            "`create -f`, `replace --force -f`",
            "단순 전체 교체 / 다중 파일·부분 병합 약함 → Pod 불변 필드 재생성",
          ],
          [
            "Declarative Object Config",
            "`apply -f <dir/>`, `diff -f`",
            "3-way merge로 Live 필드(replicas 등) 보존 · 디렉터리 일괄 적용 → 표준 운영 방식",
          ],
        ],
      },
      mentalModel:
        "`create/replace`는 '문서 전체를 통째로 갈아 끼우는 도장', `apply`는 '지난번에 내가 제출했던 사본(`last-applied-configuration`)과 이번 수정본, 그리고 현재 현장에 적힌 내용을 대조해 고친 부분만 지우고 써넣는 스마트 편집기'입니다.",
    },
    {
      id: "kubectl-explain-and-api-discovery",
      term: "`kubectl explain` 스키마 탐색과 API 리소스/버전 디스커버리",
      englishTerm: "API Discovery · OpenAPI Schema Inspection",
      oneLineDef:
        "`kubectl explain`은 클러스터 `kube-apiserver`가 실제로 서빙 중인 OpenAPI 스키마를 터미널에서 즉시 조회하므로, 외부 문서 검색 없이도 현재 클러스터 버전에 100% 맞는 필드명·타입·필수 여부를 확인할 수 있습니다.",
      whyItExists:
        "Kubernetes 버전이 올라가면서 API 그룹(`apps/v1`, `networking.k8s.io/v1`)과 필드 위치가 바뀔 수 있습니다. 클러스터 자체의 OpenAPI 스키마를 질의하면 버전 불일치 걱정 없이 정확한 대소문자(camelCase), 배열(`[]Object`) 여부, 지원 enum 값을 즉석에서 확인할 수 있습니다.",
      howItWorks: [
        "루트 및 하위 경로 탐색: `kubectl explain pod.spec.containers`처럼 점(`.`)으로 경로를 내려가며 필드 설명과 타입(`string`, `integer`, `boolean`, `Object`, `[]Object`)을 읽습니다. `-required-` 표시가 있는 항목은 누락 시 검증 에러가 나는 필수 필드입니다.",
        "전체 트리 한눈에 보기 (`--recursive`): `kubectl explain pod.spec.containers.livenessProbe --recursive`를 실행하면 하위 필드 전체 계층과 타입만 압축된 트리로 출력되어 들여쓰기 구조를 복사하듯 참고할 수 있습니다.",
        "축약형 및 API 그룹 확인 (`kubectl api-resources`): `po`, `deploy`, `svc`, `cm`, `sa`, `netpol`, `rs` 같은 단축 이름(SHORTNAMES), `APIVERSION`, `NAMESPACED` 여부를 즉시 조회합니다.",
        "지원 API 버전 확인 (`kubectl api-versions`): 현재 클러스터가 지원하는 `<group>/<version>` 목록을 출력해 deprecated API 오류 시 올바른 `apiVersion`을 확인합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl explain <res>.<path>",
          role: "특정 필드의 설명, 데이터 타입, 필수(`-required-`) 여부 조회",
          example: "kubectl explain deploy.spec.strategy.rollingUpdate",
        },
        {
          name: "--recursive",
          role: "지정한 리소스/경로 아래의 모든 하위 필드 트리를 들여쓰기로 한 번에 출력",
          example: "kubectl explain job.spec --recursive",
        },
        {
          name: "--api-version",
          role: "동일한 Kind가 여러 API 버전에 존재할 때 특정 버전을 지정해 스키마 조회",
          example: "kubectl explain ingress --api-version=networking.k8s.io/v1",
        },
        {
          name: "kubectl api-resources",
          role: "리소스명, 단축명(SHORTNAMES), APIVERSION, Namespaced 여부 전체 목록 조회",
          example: "kubectl api-resources --namespaced=true",
        },
        {
          name: "kubectl api-versions",
          role: "클러스터에 활성화된 `group/version` 전체 목록 출력",
          example: "kubectl api-versions | grep networking",
        },
      ],
      comparison: {
        title: "스키마/문법 확인 수단별 속도 및 정확도 비교",
        headers: ["확인 수단", "소요 시간 / 장점", "주의사항"],
        rows: [
          [
            "`kubectl explain <path>`",
            "1~2초 / 현재 클러스터 API 버전과 100% 일치",
            "예제 YAML은 없으므로 타입(`[]Object` 등)을 보고 배열 대시(`-`)를 직접 배치",
          ],
          [
            "`--dry-run=client -o yaml`",
            "2~3초 / 유효한 기본 YAML 골격을 자동 생성",
            "세부 필드(Probe, Volume 등)는 지원 플래그 외 수동 추가 필요",
          ],
          [
            "공식 문서 (`kubernetes.io/docs`)",
            "복잡한 전체 예제(NetworkPolicy, Ingress 등) 복사 가능",
            "검색 및 복사·편집 시간 소요, 클러스터 버전 차이 확인 필요",
          ],
        ],
      },
      mentalModel:
        "`kubectl explain`은 클러스터 API 서버가 직접 내장하고 있는 '실시간 오프라인 백과사전'입니다. 인터넷이나 브라우저 탭을 열지 않아도 현재 내가 작업 중인 클러스터가 허용하는 정확한 JSON/YAML 설계도를 1초 만에 펼쳐 보여줍니다.",
    },
    {
      id: "jsonpath-custom-columns-sorting",
      term: "JSONPath · `custom-columns` · `--sort-by` 정밀 쿼리",
      englishTerm: "kubectl Output Formatting & JSONPath Templates",
      oneLineDef:
        "`-o jsonpath`, `-o custom-columns`, `--sort-by`를 조합하면 `grep`/`awk`로 불안정하게 문자열을 자르지 않고도 Kubernetes API JSON 구조에서 정확한 필드만 추출·정렬할 수 있습니다.",
      whyItExists:
        "노드가 수십 대이거나 Pod가 수백 개인 클러스터에서 특정 라벨의 InternalIP 목록, 이미지 태그, 이벤트 발생 시각을 파일로 저장하거나 스크립트에 넘겨야 할 때, 표 형식(`-o wide`)을 텍스트 파싱하는 방식은 공백·열 변경에 쉽게 깨집니다.",
      howItWorks: [
        "단일 객체 vs 목록(`items[*]`) 구분: `kubectl get pod web -o jsonpath='{.status.podIP}'`처럼 단일 리소스는 바로 필드에 접근하고, 목록 조회(`kubectl get pods`, `get nodes`)는 루트에 `.items[]` 배열이 있으므로 `{.items[*].metadata.name}` 또는 `{range .items[*]}` 루프를 사용합니다.",
        "`range ... end`와 개행 문자: 여러 필드를 줄 단위로 깔끔하게 출력하려면 `{range .items[*]}{.metadata.name}{\"\\t\"}{.status.podIP}{\"\\n\"}{end}`처럼 큰따옴표(`\"\\t\"`, `\"\\n\"`) 리터럴을 명시합니다.",
        "필터 표현식(`[?(...)]`): `{.items[?(@.spec.nodeName==\"worker-01\")].metadata.name}`처럼 `@` 현재 요소를 기준으로 조건 필터링이 가능합니다. (단, 복잡한 JSONPath 문자열에는 반드시 작은따옴표 `'`로 바깥을 감싸 쉘 확장을 막아야 합니다.)",
        "`--sort-by` 서버/클라이언트 정렬: `kubectl get events --sort-by='.lastTimestamp'` 또는 `kubectl get pv --sort-by='.spec.capacity.storage'`처럼 JSONPath 표현식을 그대로 정렬 기준으로 전달합니다.",
        "`-o custom-columns`: JSONPath의 `range` 문법이 길어질 때는 `-o custom-columns=NAME:.metadata.name,NODE:.spec.nodeName`처럼 헤더와 경로만 쉼표로 나열하면 표 형태로 더 간결하게 출력할 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "-o jsonpath='...'",
          role: "JSONPath 템플릿으로 원하는 필드만 추출 (작은따옴표로 쉘 이스케이프 방지)",
          example: "-o jsonpath='{.items[*].status.podIP}'",
        },
        {
          name: "{range .items[*]}...{end}",
          role: "목록의 각 원소를 순회하며 여러 필드를 행 단위로 포매팅",
          example: "'{range .items[*]}{.metadata.name}{\"\\n\"}{end}'",
        },
        {
          name: "-o custom-columns",
          role: "헤더명과 JSONPath를 짝지어 깔끔한 커스텀 테이블 출력",
          example: "-o custom-columns=POD:.metadata.name,IP:.status.podIP",
        },
        {
          name: "--sort-by='.<path>'",
          role: "특정 JSONPath 필드 값을 기준으로 오름차순 정렬",
          example: "--sort-by='.metadata.creationTimestamp'",
        },
        {
          name: "--no-headers",
          role: "파이프라인(`wc -l`, `awk`) 처리 시 첫 줄 컬럼 제목 행을 제거",
          example: "kubectl get pods --no-headers | wc -l",
        },
      ],
      comparison: {
        title: "`kubectl` 출력 포맷별 활용 목적",
        headers: ["출력 플래그", "주요 용도", "장점 및 특징"],
        rows: [
          [
            "`-o wide`",
            "Pod IP, 배치 노드, 컨테이너 이미지 빠르게 확인",
            "별도 문법 없이 즉시 표 확장",
          ],
          [
            "`-o yaml`",
            "Live 상태 추출 및 재편집용 템플릿 확보",
            "전체 스펙·`status`·`managedFields` 포함",
          ],
          [
            "`-o jsonpath`",
            "스크립트·파일 저장용 순수 값 추출 및 조건 필터",
            "줄바꿈/구분자 제어 가능, 중첩 배열 순회 강력",
          ],
          [
            "`-o custom-columns`",
            "사람이 읽기 좋은 맞춤형 요약 테이블 생성",
            "`range` 루프 없이 헤더:경로 쌍으로 간단히 지정",
          ],
        ],
      },
      mentalModel:
        "`-o yaml`에서 보이는 들여쓰기 계층을 그대로 점(`.`)으로 이은 것이 JSONPath입니다. YAML에서 `status:` 아래 `podIP:`가 보이면 JSONPath는 `{.status.podIP}`가 되며, 목록(`get pods`)일 때만 맨 앞에 `.items[*]`라는 서랍이 하나 더 붙습니다.",
    },
    {
      id: "fast-edit-patch-and-immutability",
      term: "실행 중 리소스 고속 수정 (`edit` · `patch` · 추출 후 `replace`)",
      englishTerm: "In-Place Mutation vs Immutable Spec Replacement",
      oneLineDef:
        "Deployment/Service 같은 컨트롤러는 `kubectl edit`·`patch`·`set`으로 즉시 수정되지만, 단독 Pod는 대부분 필드가 불변이므로 YAML로 추출해 편집한 뒤 `kubectl replace --force`로 재생성해야 합니다.",
      whyItExists:
        "이미 실행 중인 리소스의 라벨·이미지·리소스 한도를 바꿔야 하는 상황에서, 어떤 리소스가 제자리 수정(in-place)이 되고 어떤 리소스가 재생성을 요구하는지 모르면 `kubectl edit`이 임시 파일에 실패 원인을 남기며 반복 실패해 귀중한 시간을 잃게 됩니다.",
      howItWorks: [
        "즉석 편집 (`kubectl edit`): Live 객체의 YAML을 기본 에디터(`KUBE_EDITOR` 또는 `vi`)로 열어 저장 즉시 API 서버에 반영합니다. 유효성 검증이나 불변 필드 규칙에 걸리면 수정이 거부되고 `/tmp/kubectl-edit-*.yaml` 경로에 백업 파일을 남겨 줍니다.",
        "단발성 부분 패치 (`kubectl patch` / `set` / `label` / `annotate`): 에디터를 열지 않고 한 줄로 특정 필드만 수정합니다. 예: `kubectl set resources deploy/web -c=nginx --limits=cpu=200m,memory=256Mi` 또는 Strategic Merge Patch(`kubectl patch ... -p '{...}'`).",
        "단독 Pod 불변성 탈출 패턴: `kubectl get pod web -o yaml > web.yaml`로 추출 → `vi web.yaml`로 `command`, `env`, `ports`, `resources` 등 수정 → `kubectl replace --force -f web.yaml` 실행. (`status`나 오래된 `resourceVersion` 때문에 충돌이 나면 `status` 블록을 지우면 깔끔합니다.)",
        "주의해야 할 불변 필드 목록: Pod의 거의 모든 `spec`(단, `image`, `activeDeadlineSeconds`, `tolerations` 등 일부 제외), Deployment/ReplicaSet의 `spec.selector`, Job의 `spec.template`, Service의 `spec.clusterIP`(재할당 시 재생성 필요), PVC의 대부분 스펙(용량 확장 제외)은 생성 후 수정할 수 없습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl edit <type>/<name>",
          role: "실행 중 리소스를 에디터로 바로 수정 (실패 시 `/tmp/` 임시 파일 보존)",
          example: "KUBE_EDITOR=\"nano\" kubectl edit deploy/web",
        },
        {
          name: "kubectl patch",
          role: "JSON/YAML 스니펫으로 특정 필드만 비대화형(non-interactive) 부분 패치",
          example: "kubectl patch deploy web -p '{\"spec\":{\"replicas\":3}}'",
        },
        {
          name: "kubectl set <subcommand>",
          role: "`image`, `resources`, `env`, `serviceaccount` 등을 한 줄 명령으로 갱신",
          example: "kubectl set env deploy/web ENV=prod",
        },
        {
          name: "kubectl label / annotate --overwrite",
          role: "기존 키 값을 덮어쓰거나 키 뒤에 `-`를 붙여 라벨/어노테이션 제거",
          example: "kubectl label pod web tier=backend --overwrite",
        },
      ],
      comparison: {
        title: "리소스별 수정 가능 여부 및 권장 워크플로",
        headers: ["리소스 / 대상", "제자리 수정(`edit`/`patch`) 가능", "불변 필드 수정 시 해결책"],
        rows: [
          [
            "단독 `Pod`",
            "`image`, `tolerations`, `metadata.labels` 등 극히 일부만 가능",
            "`get -o yaml > pod.yaml` → 수정 → `kubectl replace --force -f pod.yaml`",
          ],
          [
            "`Deployment`",
            "`replicas`, `template.*` 전체, `strategy` 수정 가능",
            "`spec.selector` 변경 시에만 새 Deployment로 재생성 필요",
          ],
          [
            "`Job`",
            "`parallelism`, `activeDeadlineSeconds`, `backoffLimit` 일부",
            "`spec.template` / `completions` 변경 시 삭제 후 재생성",
          ],
          [
            "`Service`",
            "`ports`, `selector`, `type` 대부분 수정 가능",
            "`clusterIP` 변경이나 `ExternalName` 전환 시 재생성 권장",
          ],
        ],
      },
      mentalModel:
        "`Deployment`는 수정 가능한 설계도(버전을 올려 새 Pod로 자동 교체)이고, 단독 `Pod`는 이미 구워 나온 벽돌(`image` 칠하기만 가능)입니다. 벽돌 모양(`ports`, `env`, `command`)을 바꾸려면 설계도를 고쳐 다시 구워 내는 `replace --force`가 정답입니다.",
    },
  ],
  architectureDiagram: `  [요구사항 확인]
         |
         +--> (1) 뼈대 생성: kubectl create / run ... --dry-run=client -o yaml > manifest.yaml
         |
         +--> (2) 스키마 확인: kubectl explain <kind>.spec.<field> --recursive
         |                     kubectl api-resources --namespaced=true
         |
         +--> (3) 편집 & 사전 검증: vi manifest.yaml  -->  kubectl apply -f manifest.yaml --dry-run=server
         |                                                (또는 kubectl diff -f manifest.yaml)
         v
  [적용 · 분기]
    |-- 신규/가변 리소스 (Deployment, Service, ConfigMap) ---> kubectl apply -f manifest.yaml
    |-- 불변 필드 수정 (단독 Pod, Job spec.template) --------> kubectl replace --force -f manifest.yaml
         |
         v
  [상태 & 필드 정밀 검증]
    +-- kubectl get <res> -o custom-columns=... / -o jsonpath='{range .items[*]}...{end}'`,
  coreConcepts: [
    {
      title: "1. `--dry-run=client` + `kubectl explain` 무문서 고속 루프",
      summary:
        "외부 브라우저를 열지 않고 터미널 안에서 매니페스트 뼈대 생성부터 스키마 확인까지 끝내는 표준 작업 루프입니다.",
      bullets: [
        "`kubectl run` (Pod), `kubectl create deployment` (Deployment), `kubectl create job` / `cronjob`, `kubectl create configmap` / `secret`, `kubectl create service` / `ingress`, `kubectl create role` / `rolebinding`은 모두 `--dry-run=client -o yaml`을 지원합니다.",
        "뼈대에 없는 필드(예: `readinessProbe`, `volumeMounts`, `securityContext`)는 `kubectl explain pod.spec.containers --recursive`로 정확한 필드명과 대소문자를 확인한 뒤 추가합니다.",
        "실제 클러스터에 적용하기 직전 `--dry-run=server`로 보낼 경우 API 서버의 Admission Webhook 및 스키마 유효성까지 에러 없이 검증할 수 있습니다.",
      ],
    },
    {
      title: "2. `apply` vs `create` vs `replace --force` 선택 기준",
      summary:
        "리소스 수명주기와 불변성 규칙에 따라 세 명령의 역할을 정확히 분리하면 충돌과 에러를 피할 수 있습니다.",
      bullets: [
        "`kubectl apply -f`: 선언형 관리의 기본. `last-applied-configuration` 어노테이션을 이용해 변경된 필드만 3-way merge로 반영하며, 디렉터리(`-f manifests/`) 단위 일괄 적용이 가능합니다.",
        "`kubectl create -f`: 새 리소스를 최초 생성할 때 사용하며 이미 존재하면 에러를 반환합니다. (`--save-config`를 붙이면 추후 `apply`로 전환하기 쉽습니다.)",
        "`kubectl replace --force -f`: 기존 리소스를 강제 삭제(`--grace-period=0` 성격의 삭제 요청 포함)하고 새로 생성합니다. 실행 중인 Pod의 `command`, `env`, `resources`, `volumes` 등을 수정할 때 가장 빠릅니다.",
      ],
    },
    {
      title: "3. JSONPath · `custom-columns` · 정렬을 통한 정확한 추출",
      summary:
        "다수의 클러스터 객체에서 특정 필드만 뽑아내거나 조건에 맞는 리소스를 정렬·필터링하는 CLI 조회 기법입니다.",
      bullets: [
        "`kubectl get nodes -o jsonpath='{.items[*].status.addresses[?(@.type==\"InternalIP\")].address}'`처럼 배열 조건 필터(`[?(@...)]`)를 사용할 수 있습니다.",
        "줄바꿈이 필요한 다중 레코드 출력에는 `{range .items[*]}{.metadata.name}{\"\\n\"}{end}` 패턴 또는 `-o custom-columns=NAME:.metadata.name,STATUS:.status.phase`가 실수를 줄여 줍니다.",
        "`--sort-by='.metadata.creationTimestamp'` 또는 `--sort-by='.lastTimestamp'`를 이용하면 최신 이벤트나 오래된 리소스를 한눈에 정렬할 수 있습니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "imperative-dry-run-and-explain",
      title: "--dry-run=client + kubectl explain 실전 생성 루틴",
      description:
        "CLI로 Pod/Deployment 뼈대를 만든 뒤 `kubectl explain`으로 스키마를 확인하고 서버 dry-run으로 검증하는 흐름입니다.",
      language: "bash",
      code: `# 1. Pod YAML 뼈대 생성 (네임스페이스와 라벨 포함)
kubectl run api-pod -n app-ns --image=nginx:1.27 --port=8080 \\
  --labels="app=api,env=prod" --dry-run=client -o yaml > api-pod.yaml

# 2. 추가할 필드(livenessProbe, resources 등) 스키마를 터미널에서 즉시 확인
kubectl explain pod.spec.containers.livenessProbe --recursive
kubectl explain pod.spec.containers.resources

# 3. 서버 측 Admission·스키마 검증 후 실제 적용
kubectl apply -f api-pod.yaml --dry-run=server
kubectl apply -f api-pod.yaml`,
    },
    {
      id: "pod-replace-force-workflow",
      title: "실행 중 Pod의 불변 필드 수정 후 replace --force 적용",
      description:
        "이미 떠 있는 Pod의 환경변수나 커맨드처럼 제자리 수정이 안 되는 필드를 추출·편집해 안전하게 교체하는 절차입니다.",
      language: "bash",
      code: `# 1. 현재 실행 중인 Pod 정의를 YAML 파일로 추출
kubectl get pod api-pod -n app-ns -o yaml > api-pod-edit.yaml

# 2. 파일 편집 (예: env, command, volumeMounts 등 불변 필드 수정)
# 필요 시 status 섹션과 resourceVersion/uid 라인을 정리
vi api-pod-edit.yaml

# 3. edit로 직접 실패했더라도 --force로 삭제 후 즉시 재생성
kubectl replace --force -f api-pod-edit.yaml

# 4. 정상 기동 확인
kubectl get pod api-pod -n app-ns -o wide`,
    },
    {
      id: "jsonpath-and-custom-columns",
      title: "JSONPath · custom-columns · sort-by 필수 쿼리 모음",
      description:
        "노드 IP 추출, Pod 이미지 목록 확인, 이벤트 시간순 정렬에 바로 쓸 수 있는 검증된 출력 템플릿입니다.",
      language: "bash",
      code: `# 1. 모든 노드의 이름과 InternalIP를 탭으로 구분해 줄바꿈 출력
kubectl get nodes -o jsonpath='{range .items[*]}{.metadata.name}{"\\t"}{.status.addresses[?(@.type=="InternalIP")].address}{"\\n"}{end}'

# 2. 특정 네임스페이스 Pod 이름과 사용 중인 컨테이너 이미지 표로 출력
kubectl get pods -n app-ns -o custom-columns=NAME:.metadata.name,IMAGE:.spec.containers[*].image,NODE:.spec.nodeName

# 3. 이벤트를 최근 발생 시각 순으로 정렬해 확인
kubectl get events -n app-ns --sort-by='.lastTimestamp'

# 4. 생성된 Deployment 리소스 JSON에서 현재 readyReplicas 값만 추출
kubectl get deploy web-api -o jsonpath='{.status.readyReplicas}{"\\n"}'`,
    },
  ],
  examTraps: [
    {
      trap: "JSONPath 바깥을 큰따옴표(`\"`)로 감싸서 `\"\\n\"`이나 `@` 조건식이 쉘 변수/이스케이프로 깨짐",
      reason:
        "Bash/Zsh는 큰따옴표 내부의 `\\n`, `$`, 내부 큰따옴표를 쉘 단계에서 먼저 해석하므로 `kubectl`에 잘못된 JSONPath가 전달되어 파싱 에러가 납니다.",
      fix: "JSONPath 표현식 전체는 항상 작은따옴표(`'...'`)로 감싸고, 내부 문자열 리터럴(개행, 비교값)에만 큰따옴표(`\"\\n\"`, `\"InternalIP\"`)를 사용하세요.",
    },
    {
      trap: "`kubectl get pod`가 아닌 `kubectl get pods` 목록 쿼리에서 `.items[*]`를 빼먹고 `{.metadata.name}`만 작성해 빈 결과 출력",
      reason:
        "단일 리소스를 이름으로 지정하지 않고 목록을 조회하면 API 응답이 `List` 객체로 감싸져 최상위 배열 `.items` 아래에 각 객체가 들어갑니다.",
      fix: "목록 조회(`get pods`, `get nodes`)에서는 항상 `{.items[*].metadata.name}` 또는 `{range .items[*]}`로 `.items`를 거쳐 접근하세요.",
    },
    {
      trap: "`kubectl apply`와 `kubectl edit` / `create`를 혼용한 뒤 삭제한 필드가 클러스터에 그대로 남아 있음",
      reason:
        "`kubectl apply`는 `last-applied-configuration` 어노테이션과 현재 파일을 비교해 빠진 필드를 삭제하는데, `create`나 `edit`으로 수정하면 어노테이션이 갱신되지 않아 3-way merge가 어긋납니다.",
      fix: "선언형 파일로 관리할 리소스는 처음부터 `kubectl apply -f`로 생성·갱신하고, 임시 수정 대신 YAML 파일을 고쳐 다시 `apply`하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl run`·`create`에 `--dry-run=client -o yaml`을 붙여 10초 안에 유효한 YAML 뼈대를 만들 수 있다.",
    "`kubectl explain <resource>.<field> --recursive`로 브라우저 없이 중첩 필드 구조와 필수 여부를 확인할 수 있다.",
    "`apply`(3-way merge)와 `replace --force`(삭제 후 재생성)를 언제 써야 하는지 구분할 수 있다.",
    "단일 리소스(`{.metadata.name}`)와 목록 조회(`{range .items[*]}`)의 JSONPath 차이 및 작은따옴표 규칙을 정확히 적용할 수 있다.",
    "`kubectl api-resources`와 `--sort-by`를 조합해 원하는 리소스와 최근 이벤트를 즉시 찾아낼 수 있다.",
  ],
  officialDocs: [
    {
      label: "Concepts — Kubernetes Object Management",
      url: "https://kubernetes.io/docs/concepts/overview/working-with-objects/object-management/",
    },
    {
      label: "Reference — JSONPath Support in kubectl",
      url: "https://kubernetes.io/docs/reference/kubectl/jsonpath/",
    },
    {
      label: "Reference — kubectl Quick Reference",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
    {
      label: "Tasks — Declarative Management of Kubernetes Objects",
      url: "https://kubernetes.io/docs/tasks/manage-kubernetes-objects/declarative-config/",
    },
  ],
};
