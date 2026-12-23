import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "crd-helm-kustomize-helm-lifecycle",
  sectionId: "crd-helm-kustomize",
  title: "Helm Chart 설치 · values.yaml 오버라이드 · 업그레이드/롤백",
  subtitle:
    "Kubernetes 패키지 매니저 Helm v3의 Chart·Release·Revision 생명주기, Values 우선순위, 업그레이드 및 롤백 실전 패턴을 정리합니다.",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "앱 하나를 띄울 때도 `Deployment`, `Service`, `ConfigMap`, `Ingress` 등 여러 YAML을 함께 관리해야 합니다. Helm은 이 리소스 묶음을 Go 템플릿으로 만든 `Chart`로 패키징합니다. 클러스터에 실제로 설치한 인스턴스는 `Release`, 변경 이력은 `Revision`으로 관리합니다. 실전에서는 두 가지 감각이 중요합니다. 첫째, `helm list`는 현재 네임스페이스만 보므로 전체 조회 시 `-A` 옵션을 습관처럼 붙여야 합니다. 둘째, 설정을 덮어쓸 때는 `values.yaml` < `-f custom.yaml` < `--set key=val` 우선순위를 정확히 활용해야 합니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "Helm v3는 서버 컴포넌트 없이 CLI가 `kube-apiserver`와 직접 통신하며, `Chart`를 설치한 `Release`와 `Revision` 이력을 대상 네임스페이스 `Secret`에 저장합니다.",
    },
    {
      label: "값 병합·흐름",
      text: "`.Values`는 기본 `values.yaml` < `-f custom.yaml`(오른쪽 우선) < `--set` 순으로 덮어쓰며, 배포 전 `helm template`과 `--dry-run`으로 렌더링 결과를 검증합니다.",
    },
    {
      label: "실전 포인트",
      text: "`helm list -A -a`로 실패·타 네임스페이스 릴리스까지 놓치지 말고, `upgrade` 시 `--reuse-values` 누락과 `install <release> <chart>` 인자 순서를 점검합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "helm-chart-release-revision",
      term: "Helm v3 3계층(`Chart` · `Release` · `Revision`)과 `Secret` 상태 저장",
      englishTerm: "Helm Architecture · Release History in Secrets",
      oneLineDef:
        "Helm v3는 클러스터 안의 서버 컴포넌트 없이 로컬 CLI가 `kube-apiserver`와 직접 통신하며, 배포 이력을 대상 네임스페이스의 `Secret`에 저장합니다.",
      whyItExists:
        "`kubectl apply`만으로는 한 앱을 이루는 여러 리소스를 묶어 버전을 올리거나 한 번에 되돌리기 어렵습니다. 릴리스 단위 추적이 없으면 실패한 배포 잔여물이 남아 장애로 이어집니다.",
      howItWorks: [
        "템플릿 렌더링 (Helm CLI): 로컬에서 `Chart` 템플릿과 `values`를 결합해 순수 Kubernetes YAML을 생성합니다.",
        "초기 릴리스 등록 (Helm CLI · API Server): `helm install` 시 리소스를 적용하고 `Revision 1` `Release`를 등록합니다.",
        "상태 스냅샷 저장 (Secret): 대상 네임스페이스에 `sh.helm.release.v1.*` `Secret`으로 이력을 기록합니다.",
        "리비전 누적 (Helm CLI): `upgrade`나 `rollback` 실행마다 새 `Revision` 번호와 `Secret`이 쌓입니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Chart.yaml",
          role: "차트의 `name`, `version`(차트 버전), `appVersion`(앱 버전), `dependencies`를 정의합니다.",
          example: "version: 1.4.2 / appVersion: \"1.27.0\"",
        },
        {
          name: "helm list -A -a",
          role: "모든 네임스페이스의 `Release`와 `failed`/`pending` 상태까지 빠짐없이 조회합니다.",
          example: "helm list -A --all",
        },
        {
          name: "helm history <release>",
          role: "특정 `Release`의 `Revision` 번호와 상태(`superseded`/`deployed`/`failed`)를 확인합니다.",
          example: "helm history webapp -n web",
        },
      ],
      mentalModel:
        "`Chart`는 '설치 ISO 이미지', `Release`는 '서버에 설치한 프로그램', `Revision`은 '업데이트마다 저장되는 시스템 복원 지점'입니다.",
    },
    {
      id: "helm-values-precedence",
      term: "`values.yaml` 계층과 `-f` / `--set` 오버라이드 우선순위",
      englishTerm: "Values Precedence · .Values Merge Order",
      oneLineDef:
        "템플릿의 `.Values`는 기본 `values.yaml`에서 출발해 `-f` 파일과 `--set` 플래그를 순서대로 합치며, 뒤에 적은 값이 앞의 값을 덮어씁니다.",
      whyItExists:
        "환경마다 차트 원본을 복제해 수정하면 차트 업그레이드 시 커스텀 내역이 모두 덮어씌워집니다. 우선순위 기반 병합이 없으면 환경별 설정을 깔끔하게 분리할 수 없습니다.",
      howItWorks: [
        "기본값 로드 (Chart): 차트 기본 `values.yaml`을 불러와 초기 설정 트리를 구성합니다.",
        "서브차트 병합 (Umbrella Chart): 부모 차트의 `values.yaml`이 하위 차트 기본값을 덮어씁니다.",
        "파일 순차 덮어쓰기 (-f): `-f`로 넘긴 YAML 파일을 왼쪽에서 오른쪽 순서대로 병합합니다.",
        "최종 플래그 확정 (--set): `--set` 플래그가 최상위 우선순위로 단일 키 값을 확정합니다.",
      ],
      comparison: {
        title: "Helm 설정 오버라이드 방식별 우선순위와 권장 용도",
        headers: ["방식", "우선순위", "실전 권장 용도 및 주의점"],
        rows: [
          [
            "차트 기본 `values.yaml`",
            "가장 낮음",
            "`helm show values`로 키 구조 확인용 (직접 수정 비권장)",
          ],
          [
            "`-f custom.yaml` (`--values`)",
            "중간 (오른쪽 파일 우선)",
            "다수 설정·배열·중첩 객체 변경과 재현성 관리에 최적",
          ],
          [
            "`--set key=val`",
            "가장 높음",
            "1~2개 단순 값 빠른 변경용 (`--set-string`으로 문자열 강제)",
          ],
        ],
      },
      mentalModel:
        "투명 필름을 여러 장 겹치는 것과 같습니다. 바닥에 기본 `values.yaml`을 깔고 `-f` 필름을 왼쪽부터 얹은 뒤, 맨 위에 `--set` 스티커를 붙입니다.",
    },
    {
      id: "helm-template-dry-run",
      term: "`helm template` vs `helm install --dry-run` 렌더링 검증",
      englishTerm: "Client-Side Rendering vs Server-Aware Dry-Run",
      oneLineDef:
        "`helm template`은 클러스터 연결 없이 로컬에서 최종 YAML을 출력하고, `helm install --dry-run`은 클러스터와 통신해 배포 직전 결과를 시뮬레이션합니다.",
      whyItExists:
        "사전 렌더링 검증 없이 바로 설치하면 템플릿 오타나 들여쓰기 오류가 클러스터에 반쪽짜리 `Release`를 남깁니다. `failed` 릴리스가 남으면 같은 이름으로 재설치조차 막히게 됩니다.",
      howItWorks: [
        "오프라인 렌더링 (helm template): 클러스터 연결 없이 로컬에서 `values`와 Go 템플릿을 합쳐 순수 YAML을 출력합니다.",
        "API 서버 시뮬레이션 (--dry-run --debug): `kube-apiserver`와 통신해 실제 K8s 버전 기준으로 매니페스트를 검증합니다.",
        "서버 드라이런 연계 (kubectl): 필요 시 `helm template` 출력을 `kubectl apply --dry-run=server -f -`로 파이프 검증합니다.",
      ],
      comparison: {
        title: "`helm template` vs `helm install --dry-run --debug` 비교",
        headers: ["비교 항목", "helm template", "helm install --dry-run --debug"],
        rows: [
          [
            "클러스터 통신",
            "불필요 (완전 오프라인 로컬 렌더링)",
            "필요 (`kube-apiserver` API 버전·시뮬레이션 확인)",
          ],
          [
            "`lookup` 함수 동작",
            "미동작 (빈 값 반환)",
            "클러스터 상태 조회 가능 (실제 리소스는 미생성)",
          ],
          [
            "실전 활용",
            "순수 YAML 추출 후 `kubectl apply` / GitOps 전달",
            "설치 직전 최종 계산된 `.Values`와 오류 디버깅",
          ],
        ],
      },
      mentalModel:
        "`helm template`은 '오프라인 인쇄 미리보기', `--dry-run --debug`는 '실제 프린터 규격까지 확인하고 인쇄 버튼 직전에 멈추기'입니다.",
    },
    {
      id: "helm-upgrade-rollback-history",
      term: "업그레이드(`upgrade --install`)와 리비전 롤백(`rollback`)",
      englishTerm: "Release Upgrade · Value Reuse & Rollback",
      oneLineDef:
        "`helm upgrade`는 바뀐 차트나 설정을 새 `Revision`으로 배포하고, `helm rollback`은 과거 `Revision` 스냅샷을 새로운 최신 `Revision`으로 복원합니다.",
      whyItExists:
        "업그레이드 시 값 상속 옵션을 놓치면 기존 운영 설정이 갑자기 초기화되어 서비스 장애가 납니다. 배포 실패 후 YAML을 손으로 되돌리다 보면 리소스 정합성이 깨지기 쉽습니다.",
      howItWorks: [
        "설치·업그레이드 분기 (Helm CLI): `helm upgrade --install`이 `Release` 유무에 따라 설치 또는 업그레이드를 시작합니다.",
        "값 병합 및 리비전 증가 (Helm CLI): 선택한 `values` 병합 옵션대로 매니페스트를 적용하고 `Revision` 번호를 올립니다.",
        "대기 및 자동 복구 (--wait · --atomic): `Pod` `Ready`를 확인하고 `--atomic` 사용 시 실패하면 자동 복구합니다.",
        "이력 복원 (helm rollback): `helm rollback <release> <rev>`로 과거 시점과 같은 새 `Revision`을 추가합니다.",
      ],
      comparison: {
        title: "`helm upgrade` 설정 병합 옵션 (`--reset-values` vs `--reuse-values`) 비교",
        headers: ["옵션", "Values 처리 방식", "실전 권장 상황 및 주의점"],
        rows: [
          [
            "기본 (`--reset-values`)",
            "새 차트 기본값 + 이번 `-f`/`--set`만 적용 (이전 값 폐기)",
            "차트 업그레이드 시 전체 `-f prod.yaml`을 매번 함께 넘길 때 안전",
          ],
          [
            "`--reuse-values`",
            "직전 `Revision`의 사용자 값을 유지하고 이번 `--set`만 덧씌움",
            "같은 차트에서 이미지 태그·레플리카 수 등 소수 값만 바꿀 때 유용",
          ],
          [
            "`helm rollback <rel> <rev>`",
            "지정 `Revision`의 매니페스트·값을 새 `Revision`으로 복원",
            "장애 시 즉시 복구 (`Revision` 번호는 덮어쓰지 않고 계속 증가)",
          ],
        ],
      },
      mentalModel:
        "`helm rollback`은 `git reset --hard`가 아니라 이전 커밋 내용을 복사해 새 커밋(`Revision 4`)으로 올리는 `git revert`와 같습니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  subgraph Local["로컬 Helm v3 CLI"]
    Chart["Chart 패키지<br/>Chart.yaml · templates"]
    Values["Values 병합<br/>기본값 → -f 파일 → --set"]
    Engine["Go 템플릿 렌더링<br/>최종 YAML 생성"]
  end
  subgraph Cluster["Kubernetes 클러스터"]
    API["kube-apiserver<br/>매니페스트 검증 및 적용"]
    Workloads["워크로드 리소스<br/>Deployment · Service · Ingress"]
    Secret["Release 이력 저장<br/>Secret sh.helm.release.v1"]
    Warn["--reuse-values 누락<br/>기존 오버라이드 값 유실"]
  end
  Chart --> Engine
  Values -->|"우선순위 병합"| Engine
  Engine -->|"install / upgrade"| API
  API --> Workloads
  API -->|"Revision 스냅샷 기록"| Secret
  Secret -.->|"rollback 시 복원"| API
  Values -.->|"업그레이드 시 주의"| Warn
  class Values,API accent
  class Warn warn`,
  diagramCaption:
    "Helm v3 CLI가 차트와 오버라이드 값을 병합해 kube-apiserver에 적용하면 워크로드 리소스와 Secret 기반 리비전 이력이 함께 저장됩니다.",
  triageTable: [
    {
      symptom: "`helm list` 결과 비어 있음",
      stage: "릴리스 조회 시",
      command: "helm list -A -a",
      cause: "기본 명령은 현재 네임스페이스·`deployed`만 표시해 타 네임스페이스와 `failed`/`pending`이 누락됨",
    },
    {
      symptom: "`upgrade` 후 이전 커스텀 값 유실",
      stage: "업그레이드 직후",
      command: "helm get values <release> -n <ns>",
      cause: "기본 `helm upgrade`는 이전 오버라이드 값을 폐기함 — `--reuse-values` 또는 전체 `-f` 재전달 필요",
    },
    {
      symptom: "`cannot re-use a name` / `pending-install`",
      stage: "재설치 시도 시",
      command: "helm history <release> -n <ns>",
      cause: "이전 설치 실패 잔여 `Secret`이 남아 이름 충돌 발생 — `helm uninstall` 정리 후 재설치",
    },
    {
      symptom: "`--set` 숫자·점(`.`) 파싱 오류",
      stage: "렌더링 · 설치 시",
      command: "helm template <rel> <chart> -f val.yaml",
      cause: "`--set`이 숫자를 int로, `.`을 중첩 키로 해석함 — `--set-string`, `\\.` 이스케이프 또는 `-f` 사용",
    },
  ],
  coreConcepts: [
    {
      title: "1. 설치 전 리포지토리·버전 빠른 확인",
      summary:
        "외부 차트는 인덱스 최신화 후 차트 버전과 앱 버전을 구분해 설치 대상을 고릅니다.",
      bullets: [
        "`helm repo add` 뒤에는 `helm repo update`를 실행해야 최신 목록이 보입니다.",
        "`helm search repo <kw> --versions`에서 `CHART VERSION`과 `APP VERSION`을 혼동하지 마세요.",
        "로컬 검토·수정이 필요하면 `helm pull <repo>/<chart> --untar`로 소스를 풉니다.",
      ],
    },
    {
      title: "2. 네임스페이스 스코프와 릴리스 탐색 습관",
      summary:
        "`Release`는 네임스페이스 단위이므로 조회 옵션을 빼먹으면 설치된 차트를 놓칩니다.",
      bullets: [
        "기존 릴리스를 찾을 때는 항상 `helm list -A -a`로 전체 네임스페이스·실패 상태까지 봅니다.",
        "새 네임스페이스가 필요하면 `helm install ... -n <ns> --create-namespace`로 한 번에 만듭니다.",
      ],
    },
    {
      title: "3. 시험 실전 트러블슈팅 포인트",
      summary:
        "자주 막히는 잔여 릴리스 충돌과 `--set` 파싱 오류만 피해도 감점을 막습니다.",
      bullets: [
        "`failed`/`pending-install` 잔여 릴리스는 `helm uninstall` 또는 `upgrade`로 정리합니다.",
        "숫자 문자열·점(`.`) 포함 키는 `--set-string`이나 `-f custom.yaml`로 오파싱을 막습니다.",
        "`helm install <release-name> <chart>` 인자 순서를 지키세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "helm-repo-and-search",
      title: "Helm 리포지토리 등록 · 차트 검색 · Values 확인",
      description:
        "설치 전에 리포지토리를 등록·갱신하고 차트 버전과 기본 `values.yaml` 키 구조를 확인하는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "helm repo update",
          note: "리포지토리 추가 후 로컬 차트 인덱스를 최신 버전으로 동기화",
        },
        {
          token: "--versions",
          note: "최신 1건이 아닌 모든 과거 차트 버전과 `APP VERSION` 함께 조회",
        },
        {
          token: "helm pull ... --untar",
          note: "차트 압축을 로컬 디렉터리로 풀어 `templates/`와 `values.yaml` 직접 검토",
        },
      ],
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
        "네임스페이스 생성 설치부터 오버라이드 업그레이드, 이력 조회, 롤백, 삭제까지의 전체 명령 흐름입니다.",
      language: "bash",
      highlights: [
        {
          token: "--create-namespace",
          note: "대상 네임스페이스가 없을 때 자동 생성하며 `Release` 설치",
        },
        {
          token: "helm list -A -a",
          note: "모든 네임스페이스와 `failed`/`pending` 상태 릴리스까지 누락 없이 조회",
        },
        {
          token: "--reuse-values --wait",
          note: "직전 오버라이드 값을 유지한 채 일부 키만 바꾸고 `Ready`까지 대기",
        },
        {
          token: "helm rollback web 1",
          note: "리비전 1 스냅샷을 복사해 새로운 리비전 번호로 즉시 복구",
        },
      ],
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
        "`--set`으로 복잡한 중첩 값을 넘기다 실수하는 대신 간결한 YAML 파일로 작성하고 `helm template`으로 검증합니다.",
      language: "yaml",
      highlights: [
        {
          token: 'tag: "1.27-alpine"',
          note: "문자열 오파싱을 막기 위해 YAML 파일에서 따옴표로 안전하게 지정",
        },
        {
          token: "resources.requests / limits",
          note: "`--set`으로 작성하기 번거로운 중첩 블록을 `-f custom-values.yaml`로 분리",
        },
        {
          token: "helm template ... -f",
          note: "클러스터 반영 전 병합된 최종 Kubernetes YAML 사전 검증",
        },
      ],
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
      trap: "`helm list`를 실행했는데 목록이 비어 있어 차트가 없다고 판단함",
      reason:
        "`-n` 없이 실행한 `helm list`는 현재 `kubeconfig`의 기본 네임스페이스만 조회합니다. 또한 `pending`·`failed` 상태 릴리스는 기본 목록에서 빠집니다.",
      fix: "전체 `Release`를 찾을 때는 항상 `helm list -A -a`를 실행하세요.",
    },
    {
      trap: "`helm upgrade` 뒤에 이전에 `-f`나 `--set`으로 넣은 커스텀 설정이 사라짐",
      reason:
        "기본 `helm upgrade`는 새 차트의 `values.yaml`만 기준으로 삼고, 이전 리비전의 오버라이드 값을 자동 유지하지 않습니다.",
      fix: "일부 키만 바꿀 때는 `--reuse-values`를 붙이거나, 전체 `-f custom.yaml` 파일을 매번 함께 전달하세요.",
    },
    {
      trap: "`--set`에 `1234` 같은 숫자 문자열이나 점(`.`)이 든 키를 넘겨 파싱 오류가 발생함",
      reason:
        "`--set`은 숫자를 int/float으로 자동 변환하거나 점(`.`)을 중첩 객체 경로로 해석합니다.",
      fix: "문자열 타입이 필요하면 `--set-string`을 쓰고, 키에 점이 있으면 `\\.`로 이스케이프하거나 `-f` 파일을 사용하세요.",
    },
    {
      trap: "차트 이름과 `Release` 이름 순서를 뒤바꿔 `helm install bitnami/nginx my-web`으로 실행함",
      reason:
        "`helm install`의 첫 번째 인자는 `[NAME]`(`Release` 이름)이고 두 번째 인자가 `[CHART]`입니다.",
      fix: "`helm install <release-name> <chart-or-path>` 순서를 지키거나, 자동 이름이 필요할 때만 `--generate-name`을 쓰세요.",
    },
  ],
  watchChecklist: [
    "`Chart` · `Release` · `Revision`의 차이와 Helm v3가 이력을 `Secret`에 저장하는 구조를 설명할 수 있다.",
    "`values.yaml` < `-f` (오른쪽 파일 우선) < `--set` 순서의 오버라이드 우선순위를 구분한다.",
    "`helm list -A -a`로 모든 네임스페이스와 실패·대기 상태 릴리스까지 빠짐없이 조회할 수 있다.",
    "`helm upgrade`의 `--reuse-values` 옵션과 `helm rollback`이 새 `Revision`을 만드는 원리를 안다.",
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
