import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "core-concepts-imperative-and-yaml-workflow",
  sectionId: "core-concepts",
  title: "명령형 생성 · YAML 편집 · kubectl explain 고속 워크플로",
  subtitle:
    "문서 검색 없이 `kubectl explain`, `JSONPath`, `apply`, `replace --force`를 조합해 빠르게 매니페스트를 완성하는 루틴",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "긴급 대응이나 시험장에서 YAML 40줄을 처음부터 손으로 치면 시간도 오래 걸리고 오타도 납니다. `kubectl create`나 `run`에 `--dry-run=client -o yaml`을 붙여 뼈대를 뽑은 뒤, 모르는 필드는 `kubectl explain --recursive`로 3초 만에 확인해 채우세요. 수정이 안 되는 `Pod` 불변 필드는 `replace --force`로 덮어쓰고, 값 추출은 `JSONPath`로 깔끔하게 처리합니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "객체 관리는 CLI 즉시 실행, 파일 단위 교체(`replace --force`), 변경분 병합(`apply`) 3가지로 나뉩니다. 클러스터가 품은 스펙은 `kubectl explain`으로 바로 조회합니다.",
    },
    {
      label: "동작/적용 원리",
      text: "`--dry-run=client -o yaml`로 초안을 뽑고 `--dry-run=server`로 서버 검증을 통과한 뒤 반영합니다. `JSONPath`와 `custom-columns`는 목록 조회 시 `.items[*]` 경로를 순회합니다.",
    },
    {
      label: "실전 포인트",
      text: "`Pod` 불변 필드 수정은 `get -o yaml` 후 `replace --force`로 재생성하고, `apply`와 `create`/`edit`를 섞지 마세요. `JSONPath` 바깥은 항상 작은따옴표(`'...'`)로 감쌉니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "object-management-three-approaches",
      term: "객체 관리 3가지 방식과 `apply` vs `replace --force`",
      englishTerm: "Imperative Commands · Imperative Config · Declarative `apply`",
      oneLineDef:
        "Kubernetes 객체 관리는 CLI 즉시 실행, 파일 단위 교체(`create`/`replace`), 변경분 병합(`kubectl apply`) 3가지로 나뉘며, 불변 필드는 `replace --force`로 새로 띄워야 합니다.",
      whyItExists:
        "한 가지 방식만 고집하거나 `create`와 `apply`를 섞어 쓰면, 긴급 대응 속도가 떨어지거나 `last-applied-configuration` 어노테이션이 없어 삭제한 필드가 클러스터에 유령처럼 남습니다.",
      howItWorks: [
        "1단계 — CLI 초안 생성 (kubectl): `run`·`create`에 `--dry-run=client -o yaml`을 붙여 실제 생성 없이 로컬 YAML 파일 뼈대를 뽑습니다.",
        "2단계 — 3자 대조 및 반영 (kubectl apply): 직전 어노테이션·로컬 파일·클러스터 현재 상태를 비교해 바뀐 부분만 병합합니다.",
        "3단계 — 강제 재생성 (kubectl replace): 제자리 수정이 막힌 불변 리소스는 `--force` 옵션으로 기존 객체를 지운 뒤 파일 내용으로 즉시 다시 띄웁니다.",
      ],
      comparison: {
        title: "Kubernetes 객체 관리 3가지 방식 비교",
        headers: ["관리 방식", "대표 명령어", "장단점 및 실무 선택 기준"],
        rows: [
          [
            "CLI 직접 명령",
            "`run`, `create`, `expose`, `set`",
            "가장 빠르지만 파일 이력 미보관 → 임시 테스트 및 `--dry-run=client` 초안 생성",
          ],
          [
            "파일 단위 명령",
            "`create -f`, `replace --force -f`",
            "전체 덮어쓰기에 단순 → `Pod` 불변 필드 수정 시 재생성 용도 (`apply`와 혼용 금지)",
          ],
          [
            "선언형 관리",
            "`apply -f <dir/>`, `diff -f`",
            "변경분만 안전하게 병합하고 폴더 일괄 적용 가능 → 표준 운영 관리 방식",
          ],
        ],
      },
      mentalModel:
        "`create`/`replace`는 문서를 통째로 갈아 끼우는 **새 도장**이고, `apply`는 지난번 제출본(`last-applied-configuration`)과 현재 상태를 대조해 고친 줄만 수정하는 **스마트 편집기**입니다.",
    },
    {
      id: "kubectl-explain-and-api-discovery",
      term: "`kubectl explain` 스키마 조회와 리소스·버전 탐색",
      englishTerm: "API Discovery · OpenAPI Schema Inspection",
      oneLineDef:
        "`kubectl explain`은 현재 클러스터의 `kube-apiserver`가 들고 있는 스펙 문서를 바로 보여 주므로 버전 차이 없이 정확한 필드명을 확인할 수 있습니다.",
      whyItExists:
        "Kubernetes 버전마다 `apiVersion`이나 중첩 필드 위치가 달라 외부 블로그 예제를 그대로 적용하면 스키마 오류가 발생합니다. 클러스터가 직접 품은 스펙을 확인하지 않으면 디버깅 시간을 낭비하게 됩니다.",
      howItWorks: [
        "1단계 — 리소스·버전 조회 (API Discovery): API 서버에 등록된 리소스 단축명, 소속 범위, 활성화된 `group/version` 목록을 먼저 확인합니다.",
        "2단계 — 경로별 상세 탐색 (kubectl explain): 최상위 리소스부터 점(`.`)으로 내려가며 각 필드의 타입, 설명, 필수(`-required-`) 여부를 읽습니다.",
        "3단계 — 트리 전체 펼쳐 보기 (--recursive): 하위 계층 전체를 들여쓰기 트리로 한 번에 출력해 배열(`[]Object`)과 키 위치를 YAML에 옮깁니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl explain <res>.<path>",
          role: "특정 필드의 설명, 타입, 필수(`-required-`) 여부를 터미널에서 즉시 확인",
          example: "kubectl explain deploy.spec.strategy.rollingUpdate",
        },
        {
          name: "--recursive",
          role: "지정한 경로 아래의 모든 하위 필드 구조를 들여쓰기 트리로 한 번에 출력",
          example: "kubectl explain job.spec --recursive",
        },
        {
          name: "--api-version",
          role: "같은 리소스 이름이 여러 버전에 있을 때 특정 버전을 콕 집어 스펙 조회",
          example: "kubectl explain ingress --api-version=networking.k8s.io/v1",
        },
        {
          name: "kubectl api-resources",
          role: "리소스 이름, 단축명(`SHORTNAMES`), `APIVERSION`, `NAMESPACED` 여부 전체 출력",
          example: "kubectl api-resources --namespaced=true",
        },
        {
          name: "kubectl api-versions",
          role: "클러스터에 활성화된 모든 `group/version` 목록 확인",
          example: "kubectl api-versions | grep networking",
        },
      ],
      mentalModel:
        "`kubectl explain`은 클러스터가 직접 품고 있는 **실시간 오프라인 사전**입니다. 브라우저를 열지 않아도 내가 지금 접속한 클러스터가 허용하는 정확한 설계도를 1초 만에 펼쳐 줍니다.",
    },
    {
      id: "jsonpath-custom-columns-sorting",
      term: "`JSONPath` · `custom-columns` · `--sort-by` 정밀 추출",
      englishTerm: "kubectl Output Formatting & JSONPath Templates",
      oneLineDef:
        "`-o jsonpath`, `-o custom-columns`, `--sort-by`를 쓰면 `grep`이나 `awk` 없이도 API 응답에서 원하는 값만 안전하게 뽑고 정렬할 수 있습니다.",
      whyItExists:
        "`-o wide` 표 출력을 텍스트 파싱으로 자르면 공백이나 열 순서가 바뀔 때마다 스크립트가 깨집니다. JSON 구조 경로를 직접 지정하지 않으면 자동화 스크립트나 파일 저장 결과가 쉽게 오염됩니다.",
      howItWorks: [
        "1단계 — API JSON 수령 (kubectl): 단일 조회(`{...}`) 또는 목록 조회(`{ items: [...] }`) JSON 응답을 API 서버에서 받아 옵니다.",
        "2단계 — 경로·조건 평가 (JSONPath): 지정한 경로 표현식과 조건 필터를 순회해 일치하는 필드 값을 뽑고 `--sort-by` 기준에 따라 순서를 맞춥니다.",
        "3단계 — 템플릿 포맷팅 (Output Formatter): 반복문 구분자(`\\t`, `\\n`)나 맞춤형 열 제목 매핑에 맞춰 터미널에 출력합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "-o jsonpath='...'",
          role: "JSONPath 표현식으로 순수 값 추출 (쉘 해석 방지를 위해 바깥은 작은따옴표 필수)",
          example: "-o jsonpath='{.items[*].status.podIP}'",
        },
        {
          name: "{range .items[*]}...{end}",
          role: "목록 조회(`.items[*]`)의 각 요소를 순회하며 탭·줄바꿈으로 행 포맷팅",
          example: "'{range .items[*]}{.metadata.name}{\"\\n\"}{end}'",
        },
        {
          name: "[?(@.<field>==\"<val>\")]",
          role: "배열 안에서 특정 조건을 만족하는 원소만 골라내는 필터 표현식",
          example: "'{.items[?(@.spec.nodeName==\"worker-01\")].metadata.name}'",
        },
        {
          name: "-o custom-columns=<COL>:<path>",
          role: "`range` 문법 없이 `제목:경로` 쌍으로 읽기 편한 맞춤형 요약 테이블 출력",
          example: "-o custom-columns=POD:.metadata.name,IP:.status.podIP",
        },
        {
          name: "--sort-by='.<path>'",
          role: "지정한 JSONPath 필드 값을 기준으로 조회 결과를 오름차순 정렬",
          example: "--sort-by='.lastTimestamp'",
        },
        {
          name: "--no-headers",
          role: "개수 집계(`wc -l`)나 파이프라인 전달 시 상단 컬럼 제목 행 제거",
          example: "kubectl get pods --no-headers | wc -l",
        },
      ],
      mentalModel:
        "`-o yaml`로 봤을 때 보이는 들여쓰기 단계를 그대로 점(`.`)으로 이은 것이 **JSONPath**입니다. 목록 조회(`get pods`)일 때만 맨 앞에 `.items[*]` 서랍이 하나 더 붙습니다.",
    },
    {
      id: "fast-edit-patch-and-immutability",
      term: "실행 중 리소스 수정 (`edit` · `patch` · 추출 후 `replace`)",
      englishTerm: "In-Place Mutation vs Immutable Spec Replacement",
      oneLineDef:
        "`Deployment`나 `Service`는 `kubectl edit`과 `patch`로 바로 고칠 수 있지만, 단독 `Pod`는 대부분 불변이라 YAML로 뽑아 고친 뒤 `replace --force`로 다시 띄워야 합니다.",
      whyItExists:
        "리소스별로 제자리 수정이 허용되는 필드와 거부되는 필드를 구분하지 못하면 `kubectl edit` 실패 후 `/tmp/` 임시 파일만 남긴 채 복구 시간을 허비하게 됩니다.",
      howItWorks: [
        "1단계 — 제자리 수정 요청 (edit · patch): 실행 중인 리소스의 특정 필드 변경을 `kube-apiserver`에 전송합니다.",
        "2단계 — 불변성 검증 분기 (kube-apiserver): 가변 필드는 즉시 반영되지만 `Pod` 스펙이나 `selector` 같은 불변 필드를 건드리면 오류와 함께 `/tmp/` 백업을 남깁니다.",
        "3단계 — 추출 후 강제 교체 (replace --force): 불변 필드는 `-o yaml > file.yaml`로 추출해 수정한 뒤 삭제 후 재생성합니다.",
      ],
      comparison: {
        title: "리소스별 제자리 수정 가능 여부와 해결 방법",
        headers: ["리소스", "제자리 수정(`edit`/`patch`) 가능 범위", "불변 필드 수정 시 해결책"],
        rows: [
          [
            "단독 `Pod`",
            "`image`, `tolerations`, `metadata.labels` 등 극히 일부만 가능",
            "`get -o yaml > pod.yaml` → 수정 → `kubectl replace --force -f pod.yaml`",
          ],
          [
            "`Deployment`",
            "`replicas`, `template.*` 전체, `strategy` 수정 가능",
            "`spec.selector` 변경 시에만 새 이름으로 재생성",
          ],
          [
            "`Job`",
            "`parallelism`, `activeDeadlineSeconds`, `backoffLimit` 일부",
            "`spec.template` / `completions` 변경 시 삭제 후 재생성",
          ],
          [
            "`Service`",
            "`ports`, `selector`, `type` 대부분 수정 가능",
            "`clusterIP` 변경 시 삭제 후 재생성",
          ],
        ],
      },
      mentalModel:
        "`Deployment`는 고칠 수 있는 **설계도**이고, 단독 `Pod`는 이미 구워 나온 **벽돌**입니다. 벽돌 모양(`ports`, `env`, `command`)을 바꾸려면 부수고 다시 굽는 `replace --force`가 정답입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Start["요구사항 확인"] --> Dry["뼈대 생성<br/>dry-run=client -o yaml"]
  Dry --> Explain["스키마 확인<br/>kubectl explain --recursive"]
  Explain --> ServerCheck["사전 검증<br/>apply --dry-run=server"]
  ServerCheck -->|"Deployment · Service 등"| Apply["kubectl apply -f<br/>변경분만 반영"]
  ServerCheck -->|"단독 Pod 불변 필드"| Replace["kubectl replace --force<br/>삭제 후 재생성"]
  ServerCheck -->|"필드 불일치 · 오타"| Err["검증 실패<br/>스키마 · 따옴표 재확인"]
  Apply --> Verify["결과 추출<br/>jsonpath · custom-columns"]
  Replace --> Verify
  class Dry,Apply accent
  class Err warn`,
  diagramCaption:
    "dry-run으로 YAML 초안을 뽑고 explain으로 스키마를 확인한 뒤, 리소스 성격에 맞춰 apply 또는 replace --force로 적용합니다.",
  triageTable: [
    {
      symptom: "`immutable field` / `edit` 실패",
      stage: "실행 중 Pod 수정 시",
      command: "kubectl replace --force -f pod.yaml",
      cause: "`Pod`의 `ports`·`env`·`command` 등 불변 필드를 제자리 수정 시도해 `/tmp/` 임시 파일만 남음",
    },
    {
      symptom: "`JSONPath` 빈 출력 / 쉘 깨짐",
      stage: "목록 조회 출력 시",
      command: "kubectl get pods -o jsonpath='{.items[*].metadata.name}'",
      cause: "목록 조회에서 `.items[*]`를 빠뜨렸거나 바깥을 큰따옴표(`\"`)로 감싸 쉘이 문법을 먼저 해석함",
    },
    {
      symptom: "`unknown field` / 스키마 거부",
      stage: "apply · create 시",
      command: "kubectl explain <res>.<path> --recursive",
      cause: "들여쓰기 위치 오류, 오타 또는 현재 클러스터 API 버전과 다른 필드 구조 사용",
    },
    {
      symptom: "삭제한 필드가 계속 잔존",
      stage: "apply 후 리소스 확인 시",
      command: "kubectl diff -f file.yaml",
      cause: "`create`/`edit`와 `apply`를 혼용해 `last-applied-configuration` 어노테이션이 갱신되지 않음",
    },
  ],
  coreConcepts: [
    {
      title: "1. `--dry-run` + `explain` 고속 생성 루틴",
      summary: "문서 검색 없이 터미널에서 초안 생성과 검증을 끝냅니다.",
      bullets: [
        "`--dry-run=client -o yaml > file.yaml`로 모든 리소스 뼈대 즉시 출력",
        "`kubectl explain <res>.<path> --recursive`로 중첩 필드·필수 키 확인",
        "적용 전 `kubectl apply -f file.yaml --dry-run=server`로 서버 스키마 검증",
      ],
    },
    {
      title: "2. `apply` vs `replace --force` 선택 체크포인트",
      summary: "불변 필드 여부와 이력 관리 정책에 맞춰 적용 명령을 고릅니다.",
      bullets: [
        "일반 선언형 운영: `kubectl diff -f` 확인 후 `kubectl apply -f`로 일관 관리",
        "`create`와 `apply` 혼용 시 삭제 필드 누락 위험 → 처음부터 `apply` 통일",
        "단독 `Pod` 불변 필드 변경: `get -o yaml` 수정 후 `kubectl replace --force -f`",
      ],
    },
    {
      title: "3. `JSONPath` · 정렬 출력 체크포인트",
      summary: "쉘 따옴표 깨짐 없이 정확한 값과 최신 이벤트를 뽑아냅니다.",
      bullets: [
        "목록 조회는 `.items[*]` 필수, 바깥은 작은따옴표(`'...'`)로 감싸기",
        "간단한 요약 표는 `-o custom-columns=NAME:.metadata.name,NODE:.spec.nodeName`",
        "시간순 정렬은 `kubectl get events --sort-by='.lastTimestamp'` 활용",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "imperative-dry-run-and-explain",
      title: "--dry-run=client + kubectl explain 실전 생성 루틴",
      description:
        "CLI로 `Pod`·`Deployment` 뼈대를 만든 뒤 `kubectl explain`으로 스키마를 확인하고 서버 `dry-run`으로 검증하는 흐름입니다.",
      language: "bash",
      highlights: [
        {
          token: "--dry-run=client -o yaml",
          note: "클러스터에 반영하지 않고 표준 `Pod` YAML 뼈대만 출력",
        },
        {
          token: "kubectl explain --recursive",
          note: "`livenessProbe` 등 중첩 필드 계층과 타입을 오프라인 조회",
        },
        {
          token: "--dry-run=server",
          note: "실제 저장 전 API 서버의 Admission·스키마 검증 통과 여부 확인",
        },
      ],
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
        "이미 떠 있는 `Pod`의 환경변수나 커맨드처럼 제자리 수정이 안 되는 필드를 뽑아 편집한 뒤 안전하게 교체하는 절차입니다.",
      language: "bash",
      highlights: [
        {
          token: "get pod -o yaml",
          note: "실행 중인 `Pod`의 현재 매니페스트를 로컬 YAML 파일로 추출",
        },
        {
          token: "vi api-pod-edit.yaml",
          note: "`env`·`command` 등 불변 필드 수정 및 불필요한 `status` 정리",
        },
        {
          token: "kubectl replace --force -f",
          note: "기존 `Pod` 삭제 후 수정된 파일 내용으로 즉시 재생성",
        },
      ],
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
        "노드 IP 추출, `Pod` 이미지 확인, 이벤트 시간순 정렬에 바로 쓰는 출력 명령 모음입니다.",
      language: "bash",
      highlights: [
        {
          token: "{range .items[*]}",
          note: "목록 조회 배열을 순회하며 탭(`\\t`)과 줄바꿈(`\\n`) 포맷팅",
        },
        {
          token: "-o custom-columns=",
          note: "`제목:경로` 쌍으로 `range` 문법 없이 깔끔한 요약 테이블 출력",
        },
        {
          token: "--sort-by='.lastTimestamp'",
          note: "지정한 JSONPath 필드 기준으로 이벤트를 시간순 오름차순 정렬",
        },
      ],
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
      trap: "`JSONPath` 바깥을 큰따옴표(`\"`)로 감싸서 `\\n`이나 조건식이 쉘에서 깨짐",
      reason:
        "Bash와 Zsh는 큰따옴표 안의 역슬래시나 `$`, 내부 큰따옴표를 먼저 해석해 `kubectl`에 잘못된 문자열을 넘깁니다.",
      fix: "`JSONPath` 바깥은 항상 작은따옴표(`'...'`)로 감싸고, 내부 줄바꿈이나 문자열 비교에만 큰따옴표(`\"\\n\"`)를 쓰세요.",
    },
    {
      trap: "`kubectl get pods` 목록 조회에서 `.items[*]`를 빼먹고 `{.metadata.name}`만 적어 빈 결과가 나옴",
      reason:
        "이름 없이 목록을 조회하면 API가 `List` 객체로 감싸서 주기 때문에 모든 항목이 `.items` 배열 아래에 들어갑니다.",
      fix: "목록 조회(`get pods`, `get nodes`)에서는 항상 `{.items[*].metadata.name}` 또는 `{range .items[*]}`로 `.items`를 먼저 적으세요.",
    },
    {
      trap: "`kubectl apply`와 `create`·`edit`을 섞어 썼다가 지운 필드가 클러스터에 계속 남아 있음",
      reason:
        "`create`나 `edit`은 `last-applied-configuration` 어노테이션을 갱신하지 않으므로 `apply`가 삭제된 필드를 알아채지 못합니다.",
      fix: "선언형으로 관리할 리소스는 처음부터 끝까지 `kubectl apply -f`로만 생성하고 수정하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl run`·`create`에 `--dry-run=client -o yaml`을 붙여 10초 안에 YAML 뼈대를 뽑을 수 있다.",
    "`kubectl explain <resource>.<field> --recursive`로 문서 없이 중첩 필드 구조와 필수 여부를 확인한다.",
    "`apply`(변경분 병합)와 `replace --force`(삭제 후 재생성)를 언제 구분해 쓰는지 안다.",
    "단일 조회(`{.metadata.name}`)와 목록 조회(`{range .items[*]}`)의 `JSONPath` 차이와 작은따옴표 규칙을 지킨다.",
    "`kubectl api-resources`와 `--sort-by`로 원하는 리소스와 최신 이벤트를 바로 찾아낼 수 있다.",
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
