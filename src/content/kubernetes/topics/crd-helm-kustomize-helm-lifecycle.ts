import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "crd-helm-kustomize-helm-lifecycle",
  sectionId: "crd-helm-kustomize",
  title: "Helm Chart 설치 · values.yaml 오버라이드 · 업그레이드/롤백",
  subtitle:
    "Kubernetes 패키지 매니저 Helm v3의 Chart·Release·Revision 생명주기, Values 병합 우선순위, 무중단 업그레이드 및 롤백 실전 패턴",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "애플리케이션 하나를 띄울 때도 Deployment, Service, ConfigMap, Ingress, RBAC 등 수십 개의 YAML 파일을 함께 관리해야 합니다. Helm은 이 관련 리소스 묶음을 Go 템플릿으로 매개변수화한 `Chart`로 패키징하고, 클러스터에 실제로 설치한 인스턴스를 `Release`, 변경 이력을 `Revision`으로 관리합니다. 시험과 실무에서 가장 중요한 감각은 두 가지입니다. 첫째, `helm list`는 기본적으로 현재 네임스페이스만 보므로 전체 조회 시 `-A`를 습관화해야 합니다. 둘째, 설정을 바꿀 때는 `values.yaml`(차트 기본값) < `-f custom.yaml`(파일 오버라이드) < `--set key=val`(CLI 인라인 오버라이드) 순서의 우선순위를 정확히 활용해야 합니다.",
  deepDiveConcepts: [
    {
      id: "helm-chart-release-revision",
      term: "Helm v3 3계층 (`Chart` · `Release` · `Revision`)과 Secret 상태 저장",
      englishTerm: "Helm Architecture · Release History in Secrets",
      oneLineDef:
        "Helm v3는 클러스터 내 서버 컴포넌트(구 Tiller) 없이 로컬 CLI가 직접 `kube-apiserver`와 통신하며, 각 Release의 리비전 스냅샷을 대상 네임스페이스 내 `Secret`에 저장합니다.",
      whyItExists:
        "단순 `kubectl apply`만으로는 '이 Deployment와 Service가 어떤 버전의 패키지로 함께 배포되었는지' 추적하거나 한 번에 이전 버전 전체로 되돌리기 어렵습니다. Release 단위와 Revision 메타데이터를 두면 패키지 설치·업그레이드·롤백·삭제를 원자적 단위로 관리할 수 있습니다.",
      howItWorks: [
        "Chart (패키지 설계도): `Chart.yaml`(이름·버전 메타데이터), `values.yaml`(기본 설정값), `templates/`(Go 템플릿 매니페스트)로 구성된 배포 가능한 패키지입니다.",
        "Release (설치된 인스턴스): 같은 Chart를 서로 다른 설정이나 이름으로 여러 번 설치할 수 있으며 각각 독립된 Release 이름을 가집니다(예: `web-staging`, `web-prod`).",
        "Revision (변경 이력 번호): `helm install` 시 `Revision 1`이 생성되고, `helm upgrade` 또는 `helm rollback`을 수행할 때마다 번호가 1씩 증가합니다.",
        "Secret 기반 상태 저장: Helm v3는 배포된 네임스페이스 안에 `sh.helm.release.v1.<release>.v<revision>` 타입(`helm.sh/release.v1`)의 Secret으로 매니페스트와 values 이력을 보관합니다. 따라서 RBAC 권한도 `kubeconfig`의 사용자 권한을 그대로 따릅니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Chart.yaml",
          role: "차트의 `name`, `version`(차트 버전), `appVersion`(내부 앱 버전), `dependencies` 정의",
          example: "version: 1.4.2 / appVersion: \"1.27.0\"",
        },
        {
          name: "helm list -A",
          role: "모든 네임스페이스에 설치된 Release와 현재 Revision·Status·Chart 버전 조회",
          example: "helm list -A --all (failed/pending 포함)",
        },
        {
          name: "helm history <release>",
          role: "특정 Release의 Revision 번호, 상태(`superseded`/`deployed`/`failed`), 설명 확인",
          example: "helm history webapp -n web",
        },
      ],
      mentalModel:
        "`Chart`는 '설치 프로그램 ISO 이미지', `Release`는 '서버에 실제로 설치해 둔 프로그램 인스턴스', `Revision`은 '업데이트할 때마다 자동으로 찍히는 시스템 복원 지점'입니다.",
    },
    {
      id: "helm-values-precedence",
      term: "`values.yaml` 계층과 `-f` / `--set` 오버라이드 우선순위",
      englishTerm: "Values Precedence · .Values Merge Order",
      oneLineDef:
        "템플릿의 `.Values` 객체는 차트 기본 `values.yaml`에서 출발해 `-f` 파일들과 `--set` 플래그를 순서대로 깊은 병합(Deep Merge)하며, 뒤에 지정된 값이 앞의 값을 덮어씁니다.",
      whyItExists:
        "차트 원본 파일을 직접 수정하지 않고도 dev/staging/prod 환경이나 시험 문항별 요구사항(예: replica 수, 이미지 태그, Service 타입)만 깔끔하게 바꿔 주입하기 위함입니다.",
      howItWorks: [
        "1순위(최저) — 차트 내 `values.yaml`: 차트 작성자가 제공한 기본값입니다. `helm show values <chart>`로 전체 키 구조를 확인할 수 있습니다.",
        "2순위 — 부모 차트 `values.yaml`: 현재 차트가 다른 차트의 subchart로 포함될 때 상위 차트의 키 아래에서 기본값을 재정의합니다.",
        "3순위 — `-f` / `--values` 파일: 사용자 정의 YAML 파일을 넘깁니다. 여러 파일을 동시에 주면(`-f base.yaml -f prod.yaml`) 오른쪽 파일이 왼쪽 파일을 덮어씁니다.",
        "4순위(최고) — `--set` / `--set-string`: CLI에서 단일 키 경로를 점(`.`)으로 지정해 덮어씁니다. 여러 `--set`이나 `-f`와 함께 쓰면 `--set`이 최종 승리합니다.",
        "리스트와 `null` 주의: 맵(dict)은 키 단위로 깊은 병합되지만 배열(list)은 통째로 교체되며, 특정 키를 삭제하려면 값을 `null`로 오버라이드해야 합니다.",
      ],
      comparison: {
        title: "Helm 설정 오버라이드 방식별 특징과 사용 시점",
        headers: ["방식", "우선순위", "실전 권장 용도 및 주의점"],
        rows: [
          [
            "차트 기본 `values.yaml`",
            "가장 낮음",
            "`helm show values`로 키 이름과 기본 구조 확인용 (직접 수정 비권장)",
          ],
          [
            "`-f custom.yaml` (`--values`)",
            "중간 (우측 파일 우선)",
            "다수 설정·리스트·중첩 객체 오버라이드, 재현성 높은 변경에 최적",
          ],
          [
            "`--set key=val`",
            "가장 높음",
            "1~2개 스칼라 값 빠른 변경용 (`--set-string`으로 숫자 문자열 오인 방지)",
          ],
        ],
      },
      mentalModel:
        "CSS 캐스케이딩이나 투명 필름 겹치기와 같습니다. 맨 아래에 기본 `values.yaml` 도화지가 깔리고, 그 위에 `-f` 파일들을 왼쪽부터 차례로 얹은 뒤, 맨 꼭대기에 `--set` 스티커를 붙입니다.",
    },
    {
      id: "helm-template-dry-run",
      term: "`helm template` vs `helm install --dry-run` 렌더링 검증",
      englishTerm: "Client-Side Rendering vs Server-Aware Dry-Run",
      oneLineDef:
        "`helm template`은 클러스터 연결 없이 로컬에서 최종 YAML을 렌더링해 확인하고, `helm install --dry-run`은 클러스터 API 버전·릴리스 메타데이터를 반영해 배포 직전 결과를 시뮬레이션합니다.",
      whyItExists:
        "Values 키 경로 오타나 들여쓰기 오류를 클러스터에 리소스를 실제로 생성하기 전에 잡아내고, 필요 시 렌더링된 순수 YAML을 추출해 `kubectl`이나 `grep`으로 검증하기 위함입니다.",
      howItWorks: [
        "`helm template [NAME] [CHART]`: `kube-apiserver`와 통신하지 않고 로컬 Go 템플릿 엔진만 돌려 렌더링 결과를 stdout에 출력합니다. `.Capabilities.KubeVersion` 등은 기본값이 쓰이며 `lookup` 함수는 빈 값을 반환합니다.",
        "`helm install --dry-run [NAME] [CHART]` (및 `--debug`): 클러스터에 접속해 실제 K8s API 버전을 확인하고 템플릿을 렌더링하지만, Release 생성 및 리소스 적용은 건너뜁니다.",
        "생성 예정 리소스 필터링: `helm template my-app ./chart -f prod.yaml | kubectl apply --dry-run=server -f -`처럼 파이프로 연결하면 API 서버 스키마 검증까지 사전 통과 여부를 볼 수 있습니다.",
        "이미 배포된 Release 확인: `helm get manifest <release>`와 `helm get values <release>`를 쓰면 현재 클러스터에 적용된 실제 YAML과 오버라이드된 values를 즉시 조회합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "helm template",
          role: "로컬에서 차트 템플릿을 순수 Kubernetes YAML로 렌더링 (`--show-only`로 특정 파일만 출력 가능)",
          example: "helm template web bitnami/nginx --set replicaCount=2",
        },
        {
          name: "helm install --dry-run --debug",
          role: "실제 클러스터에 배포하지 않고 최종 계산된 values와 렌더링 매니페스트 출력",
          example: "helm upgrade --install web ./chart --dry-run --debug",
        },
        {
          name: "helm get values / manifest",
          role: "이미 설치된 Release의 적용 values(기본값 포함 시 `--all`) 또는 렌더링된 YAML 조회",
          example: "helm get values web -n prod -a",
        },
      ],
      mentalModel:
        "`helm template`은 '오프라인 미리보기 인쇄', `--dry-run --debug`는 '실제 프린터 규격까지 확인한 후 인쇄 버튼 직전에 멈추기'입니다.",
    },
    {
      id: "helm-upgrade-rollback-history",
      term: "업그레이드(`upgrade --install`)와 리비전 롤백(`rollback`)",
      englishTerm: "Release Upgrade · Value Reuse & Rollback",
      oneLineDef:
        "`helm upgrade`는 변경된 차트 버전이나 values를 새 Revision으로 배포하고, `helm rollback <release> <revision>`은 지정한 과거 Revision 스냅샷을 새로운 최신 Revision으로 복원합니다.",
      whyItExists:
        "배포 후 설정 오류나 앱 크래시가 발생했을 때 일일이 수정한 YAML을 되돌리는 대신, 검증된 직전 정상 리비전 상태로 수초 만에 복구하기 위함입니다.",
      howItWorks: [
        "멱등적 배포 (`helm upgrade --install`): Release가 없으면 `install`, 이미 있으면 `upgrade`로 동작해 스크립트·자동화에 표준으로 쓰입니다.",
        "업그레이드 시 Values 상속 주의: 기본 `helm upgrade`는 **새 차트의 `values.yaml` + 이번 명령에 넘긴 `-f`/`--set`**만 사용합니다. 직전 릴리스의 커스텀 values를 유지하려면 `--reuse-values`를 주거나 항상 전체 `-f` 파일을 다시 전달해야 합니다.",
        "롤백의 새 Revision 생성: `Revision 3`에서 `helm rollback web 1`을 실행하면 `Revision 1`이 덮어씌워지는 것이 아니라, 1번 스냅샷 내용과 동일한 **`Revision 4`**가 새로 추가되어 감사 추적이 보존됩니다.",
        "`--wait` / `--atomic`: `--wait`는 배포된 Pod·Service가 Ready가 될 때까지 대기하며, `--atomic`은 타임아웃 내 준비되지 않으면 자동으로 직전 정상 Revision으로 롤백합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "helm upgrade --install",
          role: "Release 존재 여부에 따라 설치 또는 업그레이드를 멱등하게 수행",
          example: "helm upgrade --install api ./chart -n prod -f values-prod.yaml",
        },
        {
          name: "--reuse-values / --reset-values",
          role: "이전 리비전의 사용자 values 재사용 여부 제어 (차트 버전 변경 시엔 전체 `-f` 재전달 권장)",
          example: "helm upgrade api ./chart --reuse-values --set replicaCount=3",
        },
        {
          name: "helm rollback <release> [rev]",
          role: "지정 리비전(생략 시 직전 리비전) 상태로 복원하는 새 리비전 생성",
          example: "helm rollback api 1 -n prod",
        },
        {
          name: "helm uninstall",
          role: "Release와 연관된 K8s 리소스 및 릴리스 히스토리 Secret 제거 (`--keep-history`로 이력 보존 가능)",
          example: "helm uninstall api -n prod",
        },
      ],
      mentalModel:
        "`helm rollback`은 Git의 `git reset --hard`가 아니라 `git revert`와 비슷합니다. 과거 1번 시점의 코드를 복사해 4번 커밋(Revision 4)으로 새로 올리므로 이전 실패 이력도 그대로 남아 있습니다.",
    },
  ],
  architectureDiagram: `  [Chart 저장소 / 로컬 디렉터리]
   ├── Chart.yaml (메타 · 버전)
   ├── values.yaml (기본값)       +  [-f prod.yaml]  +  [--set key=val]
   └── templates/*.yaml           |                    |
          |                       v                    v
          +----------------> [ Helm v3 CLI (Go Template Engine) ]
                                            |
                             렌더링된 K8s YAML + Release 메타
                                            v
                             +-----------------------------+
                             |       kube-apiserver        |
                             +--------------+--------------+
                                            |
                    +-----------------------+-----------------------+
                    v                                               v
       [실제 워크로드 리소스]                         [Release 상태 저장소]
       Deployment / Service / Ingress                 Secret: sh.helm.release.v1.<name>.vN`,
  coreConcepts: [
    {
      title: "1. 리포지토리 관리부터 설치까지 4단계 기본 흐름",
      summary:
        "외부 차트를 다룰 때는 인덱스 갱신(`repo update`) → 검색(`search repo`) → values 구조 확인(`show values`) → 설치(`install`) 순서를 따릅니다.",
      bullets: [
        "`helm repo add <alias> <url>` 후 반드시 `helm repo update`를 실행해야 최신 차트 목록이 동기화됩니다.",
        "`helm search repo <keyword> -l` (`--versions`)로 설치 가능한 차트 버전(`CHART VERSION`)과 앱 버전(`APP VERSION`)을 구분합니다.",
        "로컬 수정이나 오프라인 확인이 필요하면 `helm pull <repo>/<chart> --untar`로 차트 폴더를 내려받습니다.",
      ],
    },
    {
      title: "2. 네임스페이스 스코프와 Release 생명주기 관리",
      summary:
        "Helm v3에서 모든 Release는 특정 네임스페이스에 소속됩니다. 다른 네임스페이스에 같은 이름의 Release를 설치해도 충돌하지 않습니다.",
      bullets: [
        "`helm install` 시 `-n <ns> --create-namespace`를 함께 쓰면 네임스페이스가 없을 때도 한 번에 생성·설치됩니다.",
        "`helm list`는 현재 컨텍스트 기본 네임스페이스만 출력하므로 시험 중 기존 릴리스를 찾을 때는 반드시 `helm list -A`를 실행합니다.",
        "설치 실패 후 남은 잔여 릴리스는 `helm list -A --all` (또는 `-a`)로 확인하고 필요 시 `helm uninstall` 또는 `helm upgrade`로 정리합니다.",
      ],
    },
    {
      title: "3. CKAD에서 자주 나오는 Helm 실전 작업 패턴",
      summary:
        "시험에서는 새 차트를 처음부터 코딩하기보다 기존 Release 점검·업그레이드·롤백·values 오버라이드 설치 비중이 높습니다.",
      bullets: [
        "1) 모든 네임스페이스에서 문제가 있는 Release 찾기 (`helm list -A -a`) → `pending-install` / `failed` 정리.",
        "2) 차트의 특정 값만 바꿔 업그레이드하거나(`helm upgrade ... -f custom.yaml` 또는 `--set`), 직전 정상 리비전으로 롤백(`helm rollback`).",
        "3) 로컬에 제공된 차트 디렉터리(`./my-chart`)에서 `helm template`으로 YAML을 추출해 매니페스트로 변환.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "helm-repo-and-search",
      title: "Helm 리포지토리 등록 · 차트 검색 · Values 확인",
      description:
        "차트를 설치하기 전 리포지토리를 등록·갱신하고 차트 버전과 오버라이드 가능한 기본 `values.yaml` 키를 확인합니다.",
      language: "bash",
      code: `# 1. 리포지토리 추가 및 인덱스 최신화
helm repo add bitnami https://charts.bitnami.com/bitnami
helm repo update

# 2. 차트 검색 (모든 버전 목록 출력 시 --versions)
helm search repo bitnami/nginx --versions | head -n 10

# 3. 기본 values.yaml 전체 확인 및 로컬 파일로 저장
helm show values bitnami/nginx > nginx-default-values.yaml

# 4. 로컬에서 수정/검토하기 위해 차트 압축 해제 다운로드
helm pull bitnami/nginx --version 18.2.4 --untar`,
    },
    {
      id: "helm-install-upgrade-rollback",
      title: "Helm 설치 · 업그레이드 · 이력 확인 · 롤백 실전 흐름",
      description:
        "네임스페이스 지정 설치부터 오버라이드 업그레이드, 리비전 이력 확인, 이전 리비전 롤백 및 삭제까지의 전체 라이프사이클입니다.",
      language: "bash",
      code: `# 1. 네임스페이스 생성과 함께 Release 설치 (-f 파일 + --set 병행)
helm install web ./nginx -n frontend --create-namespace \\
  -f prod-values.yaml --set replicaCount=3

# 2. 클러스터 전체 Release 목록 확인 (failed/pending 포함 시 -a)
helm list -A -a

# 3. 기존 values 유지하며 특정 값만 업그레이드 (--wait로 Ready 확인)
helm upgrade web ./nginx -n frontend --reuse-values \\
  --set image.tag=1.27.2 --wait

# 4. 리비전 이력 및 현재 적용된 values 확인
helm history web -n frontend
helm get values web -n frontend

# 5. 문제 발생 시 리비전 1로 롤백 (새 리비전 번호로 복원됨)
helm rollback web 1 -n frontend

# 6. Release 및 생성된 K8s 리소스 일괄 제거
helm uninstall web -n frontend`,
    },
    {
      id: "helm-values-override-example",
      title: "오버라이드용 custom-values.yaml 및 helm template 사전 검증",
      description:
        "`--set`으로 복잡한 중첩 맵이나 배열을 넘기다 실수하는 대신, 간결한 YAML 파일을 작성하고 `helm template`으로 결과를 확인합니다.",
      language: "yaml",
      code: `# custom-values.yaml
replicaCount: 2
image:
  repository: nginx
  tag: "1.27-alpine"
service:
  type: ClusterIP
  port: 80
resources:
  requests:
    cpu: 100m
    memory: 128Mi
  limits:
    cpu: 200m
    memory: 256Mi

# [검증 명령] 클러스터 반영 전 최종 렌더링 YAML 확인:
# helm template web ./nginx -n frontend -f custom-values.yaml`,
    },
  ],
  examTraps: [
    {
      trap: "`helm list`를 실행했는데 아무것도 안 나와서 차트가 설치되지 않았다고 판단함",
      reason:
        "`helm list`는 `-n` 플래그가 없으면 현재 `kubeconfig` 컨텍스트의 기본 네임스페이스만 조회하며, `pending`/`failed` 상태 릴리스도 기본 목록에서 숨겨질 수 있습니다.",
      fix: "전체 Release를 확인할 때는 항상 `helm list -A -a`를 실행하세요.",
    },
    {
      trap: "`helm upgrade` 실행 시 이전에 `-f`나 `--set`으로 넣었던 커스텀 설정이 사라짐",
      reason:
        "`helm upgrade`는 기본적으로 새 차트의 `values.yaml`을 기준으로 동작하며, 이전 릴리스의 오버라이드 값을 자동 승계하지 않습니다.",
      fix: "기존 설정을 유지한 채 일부 키만 바꾸려면 `--reuse-values`를 붙이거나, 전체 설정 파일(`-f custom.yaml`)을 매 업그레이드마다 명시적으로 다시 전달하세요.",
    },
    {
      trap: "`--set`으로 `1234` 같은 숫자 형태 문자열이나 점(`.`)이 들어간 어노테이션 키를 넘기다 파싱 에러 발생",
      reason:
        "`--set`은 숫자를 int/float으로 자동 형변환하거나 `.`을 중첩 객체 경로로 해석합니다(예: `1.2e3`이 지수 표기법으로 바뀜).",
      fix: "문자열 타입을 강제하려면 `--set-string`을 쓰고, 키에 점이 포함되면 `\\.`로 이스케이프하거나 `-f values.yaml` 파일로 전달하세요.",
    },
    {
      trap: "차트 이름과 Release 이름 인자 순서를 뒤바꿔 `helm install bitnami/nginx my-web`처럼 실행",
      reason:
        "`helm install`의 첫 번째 위치 인자는 `[NAME]`(Release 이름)이고 두 번째가 `[CHART]`입니다.",
      fix: "`helm install <release-name> <chart-or-path>` 순서를 고정하거나, Release 이름을 자동 생성할 때만 `--generate-name`을 쓰세요.",
    },
  ],
  watchChecklist: [
    "`Chart` · `Release` · `Revision`의 차이와 Helm v3가 릴리스 이력을 `Secret`에 저장한다는 구조를 이해한다.",
    "`values.yaml` < `-f` (오른쪽 파일 우선) < `--set` 순서의 오버라이드 우선순위를 설명할 수 있다.",
    "`helm list -A -a`로 모든 네임스페이스와 실패/대기 상태 릴리스까지 누락 없이 조회할 수 있다.",
    "`helm upgrade` 시 `--reuse-values`의 의미와 `helm rollback`이 새 리비전을 생성하는 원리를 안다.",
    "`helm template`과 `--dry-run --debug`로 배포 전 최종 YAML을 검증할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Helm Docs — Using Helm",
      url: "https://helm.sh/docs/intro/using_helm/",
    },
    {
      label: "Helm Docs — Values Files (.Values Precedence)",
      url: "https://helm.sh/docs/chart_template_guide/values_files/",
    },
    {
      label: "Helm Docs — helm upgrade",
      url: "https://helm.sh/docs/helm/helm_upgrade/",
    },
    {
      label: "Helm Docs — helm rollback",
      url: "https://helm.sh/docs/helm/helm_rollback/",
    },
    {
      label: "Helm Docs — helm template",
      url: "https://helm.sh/docs/helm/helm_template/",
    },
  ],
};
