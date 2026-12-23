import type { K8sTopicDetail } from "../types";

export const CORE_CONCEPTS_DEPLOYMENTS_AND_NAMESPACES: K8sTopicDetail = {
  slug: "core-concepts-deployments-and-namespaces",
  sectionId: "core-concepts",
  title: "ReplicaSet · Deployment · Namespace 핵심 정리",
  subtitle:
    "무중단 롤아웃·롤백을 맡는 `Deployment` 계층과 리소스를 분리하는 `Namespace` · `CoreDNS` 이름 규칙",
  updatedAt: "2026-12-22",
  estimatedMinutes: 12,
  preWatchSummary:
    "실무에서는 단독 `Pod` 대신 거의 항상 `Deployment`를 씁니다. `Deployment`는 배포 버전과 교체 전략을 관리하고, 실제 `Pod` 개수를 유지하는 일은 하위 `ReplicaSet`에 맡깁니다. 여러 팀이 클러스터를 같이 쓸 때는 `Namespace`로 이름과 권한을 나누고, 다른 네임스페이스의 `Service`를 부를 때는 `<svc>.<ns>.svc.cluster.local` 전체 이름을 씁니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`Deployment`는 버전 이력과 롤아웃 전략을 지휘하고, 하위 `ReplicaSet`이 `Pod` 개수(`replicas`)를 유지합니다. `Namespace`는 팀별 이름·권한·자원 경계를 분리합니다.",
    },
    {
      label: "동작/적용 원리",
      text: "`.spec.template`이 바뀌면 `Deployment`가 새 `ReplicaSet`을 띄워 `maxSurge`·`maxUnavailable` 한도 내에서 점진 교체하고 구버전은 롤백용으로 남깁니다. 다른 네임스페이스 `Service`는 `<svc>.<ns>.svc.cluster.local`로 찾습니다.",
    },
    {
      label: "실전 포인트",
      text: "`selector.matchLabels`는 `template.metadata.labels`와 일치해야 하며 생성 후 바꿀 수 없습니다. `ResourceQuota`만 있는 네임스페이스에는 `LimitRange`를 함께 두어야 자원 미기재 `Pod`가 막히지 않습니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "replicaset-vs-deployment-selector",
      term: "`ReplicaSet` vs `Deployment` 역할 분담과 `selector.matchLabels` 규칙",
      englishTerm: "Controller Delegation · Immutable Label Selector",
      oneLineDef:
        "`Deployment`는 버전 이력과 배포 전략을 지휘하고 `ReplicaSet`은 `Pod` 개수를 맞추며, 둘 다 `spec.selector.matchLabels`로 자기 `Pod`를 식별합니다.",
      whyItExists:
        "`ReplicaSet`만 단독 운영하면 이미지 버전을 고쳐도 기존 `Pod`가 새 버전으로 교체되지 않습니다. 또한 `selector` 일치 검사와 수정 금지 규칙이 없으면 컨트롤러가 다른 서비스의 `Pod`를 잘못 종료시킬 수 있습니다.",
      howItWorks: [
        "1단계 — 버전별 ReplicaSet 생성 (Deployment): `.spec.template`이 변경되면 `pod-template-hash`를 계산해 새 `ReplicaSet`을 만듭니다.",
        "2단계 — Pod 개수 동기화 (ReplicaSet): `spec.selector`에 일치하는 `Pod` 수를 감시해 부족하면 생성하고 넘치면 삭제합니다.",
        "3단계 — 소유권 연결 및 검증 (kube-apiserver): `ownerReferences`로 수동 삭제된 `Pod`를 즉시 복구하며, `apps/v1` API는 라벨 불일치나 생성 후 `selector` 수정을 막습니다.",
      ],
      comparison: {
        title: "`ReplicaSet` vs `Deployment` 핵심 차이",
        headers: ["비교 항목", "`ReplicaSet`", "`Deployment`"],
        rows: [
          [
            "핵심 역할",
            "지정한 `Pod` 개수(`replicas`) 상시 유지",
            "무중단 롤아웃·롤백·버전 이력 관리",
          ],
          [
            "이미지 수정 시",
            "기존 `Pod`는 그대로 두고 새 `Pod`에만 반영",
            "새 `ReplicaSet`을 만들어 전략에 따라 점진 교체",
          ],
          [
            "이력 / 롤백",
            "지원하지 않음",
            "구버전 `ReplicaSet` 보관 및 `rollout undo` 지원",
          ],
          [
            "실무 선택 기준",
            "직접 생성 비권장 (`Deployment`가 자동 관리)",
            "일반 웹·API 서비스 배포의 표준 리소스",
          ],
        ],
      },
      mentalModel:
        "`Deployment`는 교체 일정을 지휘하는 **총괄 감독**이고, `ReplicaSet`은 무대 위 배우 수를 항상 N명으로 채우는 **현장 매니저**입니다. 이름표 규칙(`selector`)은 공연 중 절대 바꿀 수 없습니다.",
    },
    {
      id: "rolling-update-and-rollback",
      term: "`RollingUpdate` (`maxSurge` · `maxUnavailable`)와 롤백",
      englishTerm: "RollingUpdate Math · minReadySeconds · Rollout Undo",
      oneLineDef:
        "`RollingUpdate`는 `maxSurge`(올림)와 `maxUnavailable`(내림)로 동시 교체 폭을 조절하며 무중단 배포를 진행하고, 이전 `ReplicaSet`을 남겨 두어 즉시 롤백합니다.",
      whyItExists:
        "`Recreate`처럼 모든 `Pod`를 한꺼번에 끄고 켜면 서비스가 중단되고, 새 버전을 무제한으로 먼저 띄우면 노드 메모리가 부족해집니다. 교체 상하한과 안정화 대기 없이 배포하면 장애 전파와 롤백 지연을 막을 수 없습니다.",
      howItWorks: [
        "1단계 — 교체 폭 계산 (Deployment): 기본 `25%` 기준으로 `maxSurge`는 올림해 추가 생성 한도를, `maxUnavailable`은 내림해 중단 허용 한도를 정합니다.",
        "2단계 — 점진적 교체 (ReplicaSet): 새 `ReplicaSet`을 `maxSurge` 한도 내에서 늘리고 새 `Pod`가 `Readiness Probe`를 통과한 만큼 구버전을 줄입니다.",
        "3단계 — 안정화 및 이력 보관 (Deployment): `minReadySeconds` 동안 정상 유지되면 `Available`로 인정하고 구버전 `ReplicaSet`은 `replicas: 0` 상태로 남깁니다.",
        "4단계 — 롤백 실행 (kubectl rollout): `kubectl rollout undo` 실행 시 보관된 구버전 `ReplicaSet`을 다시 스케일업하고 새 리비전 번호를 부여합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.strategy.rollingUpdate.maxSurge",
          role: "목표 `replicas`를 넘어 추가로 띄울 수 있는 최대 `Pod` 수/비율 (기본 `25%`, 올림)",
          example: "maxSurge: 1",
        },
        {
          name: "spec.strategy.rollingUpdate.maxUnavailable",
          role: "배포 중 중단 상태여도 허용되는 최대 `Pod` 수/비율 (기본 `25%`, 내림)",
          example: "maxUnavailable: 0",
        },
        {
          name: "spec.minReadySeconds",
          role: "새 `Pod`가 `Ready`된 뒤 `Available`로 인정받기까지 기다리는 초 (기본 `0`)",
          example: "minReadySeconds: 10",
        },
        {
          name: "spec.revisionHistoryLimit",
          role: "롤백용으로 남겨 둘 `replicas: 0` 구버전 `ReplicaSet` 개수 (기본 `10`, `0`이면 롤백 불가)",
          example: "revisionHistoryLimit: 5",
        },
        {
          name: "spec.progressDeadlineSeconds",
          role: "배포가 진전되지 않을 때 실패 조건으로 표시하기까지 기다리는 초 (기본 `600`)",
          example: "progressDeadlineSeconds: 300",
        },
        {
          name: "metadata.annotations[\"kubernetes.io/change-cause\"]",
          role: "폐기된 `--record` 대신 `rollout history`의 사유 열을 채우는 어노테이션",
          example: "kubectl annotate deploy/web kubernetes.io/change-cause=\"v2\"",
        },
      ],
      mentalModel:
        "무대 교대 규칙과 같습니다. `maxSurge`는 **잠깐 더 세울 수 있는 예비 인원(올림)**, `maxUnavailable`은 **비워도 버틸 수 있는 자리(내림)**이며 내려온 구버전 팀은 대기실에 남아 언제든 다시 투입됩니다.",
    },
    {
      id: "namespace-scope-and-quota",
      term: "`Namespace` 격리 범위와 `ResourceQuota` · `LimitRange`",
      englishTerm: "Object Scope · Built-in Namespaces · Quota & LimitRange",
      oneLineDef:
        "`Namespace`는 클러스터 안의 이름·권한·자원 경계이며, `ResourceQuota`가 걸린 곳에서는 모든 컨테이너가 `requests`/`limits`를 적어야 생성됩니다.",
      whyItExists:
        "여러 팀이 하나의 클러스터를 같이 쓰면서 이름과 권한 경계를 나누지 않으면 리소스가 덮어써지거나 한 팀이 자원을 독점합니다. 반대로 노드 같은 공용 자원은 특정 팀 삭제에 휘말리지 않게 전역으로 분리해야 합니다.",
      howItWorks: [
        "1단계 — 범위 분기 등록 (kube-apiserver): 생성 요청 시 `Namespaced` 리소스는 지정 네임스페이스 안에, `Cluster-scoped` 리소스는 전역에 저장합니다.",
        "2단계 — 자원 보정·검증 (LimitRange · ResourceQuota): `LimitRange`가 생략된 `requests`/`limits` 기본값을 채운 뒤 `ResourceQuota`가 네임스페이스 총합 여유를 확인합니다.",
        "3단계 — 경계 및 삭제 전파 (Namespace Controller): `Namespace` 삭제 시 내부 객체는 모두 함께 지워지며, 다른 네임스페이스와의 네트워크 차단은 별도 `NetworkPolicy`로 제어합니다.",
      ],
      comparison: {
        title: "리소스 범위 구분과 `ResourceQuota` / `LimitRange` 비교",
        headers: ["구분", "대표 대상 / 적용 단위", "핵심 특성 및 실무 주의점"],
        rows: [
          [
            "`Namespaced` 리소스",
            "`Pod`, `Deployment`, `Service`, `ConfigMap`, `Secret`, `Role`",
            "타 네임스페이스와 이름 중복 허용, `Namespace` 삭제 시 함께 삭제",
          ],
          [
            "`Cluster-scoped` 리소스",
            "`Node`, `Namespace`, `PV`, `StorageClass`, `ClusterRole`",
            "`-n` 플래그 무효, 클러스터 전체 유일 이름(`api-resources --namespaced=false` 확인)",
          ],
          [
            "내장 `Namespace` 4종",
            "`default` · `kube-system` · `kube-public` · `kube-node-lease`",
            "시스템 파드(`kube-system`), 공개 정보(`kube-public`), 노드 생존 기록(`kube-node-lease`)",
          ],
          [
            "`ResourceQuota` vs `LimitRange`",
            "네임스페이스 총합 상한 vs 개별 컨테이너 기본값·범위",
            "CPU/메모리 Quota만 있으면 자원 미기재 `Pod` 거부 → `LimitRange` 병행 필수",
          ],
        ],
      },
      mentalModel:
        "`Namespace`는 건물 안의 **입주사별 층 구분**입니다. 엘리베이터(`Node`)는 전 층 공용이고 책상(`Pod`)은 층별 관리이며, 층 전기 총량제(`ResourceQuota`)가 걸리면 스티커를 붙여 주는 안내 데스크(`LimitRange`)가 필요합니다.",
    },
    {
      id: "coredns-fqdn-resolution",
      term: "`CoreDNS` 클러스터 내부 이름(`FQDN`) 해석 순서",
      englishTerm: "CoreDNS · /etc/resolv.conf & ndots:5 Search Order",
      oneLineDef:
        "`Pod`에서 `Service` 이름으로 통신하면 `/etc/resolv.conf`의 `ndots:5`와 `search` 목록을 따라 `CoreDNS`가 같은 네임스페이스부터 차례대로 주소를 찾습니다.",
      whyItExists:
        "`Pod` IP는 다시 뜰 때마다 바뀌어 코드에 고정할 수 없습니다. 네임스페이스별 이름 탐색 우선순위가 없으면 서로 다른 팀의 동명 `Service`가 충돌하거나 외부 도메인 조회까지 뒤섞입니다.",
      howItWorks: [
        "1단계 — resolv.conf 주입 (kubelet): `ClusterFirst` `Pod` 기동 시 `/etc/resolv.conf`에 `CoreDNS` IP·`search` 목록·`ndots:5`가 기록됩니다.",
        "2단계 — ndots:5 판정 (DNS Resolver): 조회 이름의 점(`.`)이 5개 미만이면 내부 도메인으로 간주해 `search` 접미사를 먼저 붙입니다.",
        "3단계 — 순차 DNS 질의 (CoreDNS): `<own-ns>.svc.cluster.local` → `svc.cluster.local` → `cluster.local` 순으로 찾아 첫 성공 응답을 반환합니다.",
        "4단계 — IP 반환 분기 (CoreDNS): 일반 `ClusterIP`는 가상 IP 1개를, 헤드리스 `Service`는 모든 `Pod` IP 목록을 반환합니다.",
      ],
      comparison: {
        title: "호출 이름 형식별 `CoreDNS` 해석 결과 (`team-b`에서 `team-a`의 `api-svc` 호출 시)",
        headers: ["호출 이름 형식", "실제 조회되는 주소", "결과 및 실무 선택 기준"],
        rows: [
          [
            "`api-svc`",
            "`api-svc.team-b.svc.cluster.local`",
            "실패 — 같은 네임스페이스(`team-b`) 내부 호출 전용",
          ],
          [
            "`api-svc.team-a`",
            "`api-svc.team-a.svc.cluster.local`",
            "성공 — 다른 네임스페이스 `Service` 단축 호출",
          ],
          [
            "`api-svc.team-a.svc.cluster.local`",
            "`api-svc.team-a.svc.cluster.local`",
            "성공 — 권장 표준 `FQDN` (끝 `.` 추가 시 불필요한 `search` 생략)",
          ],
          [
            "`10-244-1-5.team-a.pod.cluster.local`",
            "개별 `Pod` A 레코드 (IP 점 → 하이픈)",
            "성공 — 특정 `Pod` 직접 호출용 (재생성 시 IP·이름 함께 변경)",
          ],
        ],
      },
      mentalModel:
        "사내 **내선 번호부**와 같습니다. 같은 부서(`team-b`)는 이름만 부르지만 다른 부서(`team-a`)는 `이름.부서`를 붙여야 하며, `ndots:5` 습관 때문에 외부 전화(`google.com`)도 사내 번호부를 먼저 뒤집니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Deploy["Deployment<br/>버전 · 롤아웃 관리"] --> RS2["ReplicaSet Rev 2<br/>replicas 3 실행 중"]
  Deploy --> RS1["ReplicaSet Rev 1<br/>replicas 0 롤백 대기"]
  RS2 --> P1["Pod 1<br/>app=web"]
  RS2 --> P2["Pod 2<br/>app=web"]
  subgraph NS["Namespace와 CoreDNS 호출"]
    direction LR
    Caller["team-b Pod<br/>외부 서비스 호출"] -->|"짧은 이름 api-svc"| Fail["조회 실패<br/>team-b 안에서 검색"]
    Caller -->|"FQDN api-svc.team-a"| Svc["team-a Service<br/>정상 연결"]
  end
  class Deploy,RS2,Svc accent
  class Fail warn`,
  diagramCaption:
    "Deployment는 버전별 ReplicaSet으로 Pod를 관리하며, 다른 Namespace의 Service를 부를 때는 FQDN을 명시해야 합니다.",
  triageTable: [
    {
      symptom: "`selector` 불일치 / 수정 거부",
      stage: "Deployment 생성·편집 시",
      command: "kubectl explain deploy.spec.selector",
      cause: "`selector.matchLabels`와 `template.metadata.labels` 불일치 또는 생성 후 불변 `selector` 수정 시도",
    },
    {
      symptom: "`ProgressDeadlineExceeded`",
      stage: "RollingUpdate 정체",
      command: "kubectl rollout status deploy/<name>",
      cause: "새 `Pod`가 `Readiness Probe` 미통과·이미지 풀 실패·쿼터 초과로 600초 내 진전 없음",
    },
    {
      symptom: "타 네임스페이스 DNS 실패",
      stage: "Pod 내부 Service 호출",
      command: "kubectl exec <pod> -- nslookup <svc>.<ns>.svc.cluster.local",
      cause: "`<svc>` 짧은 이름만 호출해 자기 네임스페이스(`<own-ns>.svc.cluster.local`)만 탐색함",
    },
    {
      symptom: "삭제한 `Pod` 즉시 재생성",
      stage: "장애 Pod delete 직후",
      command: "kubectl get deploy,rs -n <ns>",
      cause: "상위 `ReplicaSet`이 목표 `replicas`를 맞추려 재생성함 — `Deployment` 수정 또는 `rollout undo` 필요",
    },
  ],
  coreConcepts: [
    {
      title: "1. `Deployment` · `ReplicaSet` 계층 체크포인트",
      summary: "무중단 배포와 자동 복구의 핵심 작동 조건을 확인합니다.",
      bullets: [
        "단독 `ReplicaSet`은 이미지 수정 시 기존 `Pod` 미교체 → 항상 `Deployment` 사용",
        "`replicas: 3` 기본 `RollingUpdate`(`25%`)는 최대 4개·최소 3개 가용 유지",
        "`rollout status`, `history`, `undo --to-revision=N`으로 즉시 제어",
      ],
    },
    {
      title: "2. 라벨 셀렉터 불변 규칙 체크포인트",
      summary: "YAML 작성 시 가장 흔한 생성 거부 원인을 미리 점검합니다.",
      bullets: [
        "`spec.selector.matchLabels`의 모든 키-값은 `template.metadata.labels`에 필수 포함",
        "생성 후 `spec.selector` 수정 불가 (라벨 체계 변경 시 새 이름으로 재생성)",
        "`Pod`만 지우면 컨트롤러가 재생성하므로 `Deployment` 스펙을 수정",
      ],
    },
    {
      title: "3. 명령형 vs 선언형 병행 주의점",
      summary: "CLI 긴급 수정 후 로컬 YAML 파일과의 불일치를 방지합니다.",
      bullets: [
        "`kubectl set image deploy/web nginx=nginx:1.27`로 한 줄 이미지 교체",
        "이력 사유는 폐기된 `--record` 대신 `kubernetes.io/change-cause` 어노테이션 사용",
        "명령형 수정 후 로컬 YAML을 안 고치면 다음 `apply` 시 이전 버전으로 회귀",
      ],
    },
    {
      title: "4. `Namespace` 격리와 DNS 호출 체크포인트",
      summary: "리소스 범위와 타 네임스페이스 통신 규칙을 요약합니다.",
      bullets: [
        "`kubectl config set-context --current --namespace=<ns>`로 작업 공간 고정",
        "`Cluster-scoped` 리소스(`Node`, `PV`, `ClusterRole`)는 `-n` 플래그 미적용",
        "타 네임스페이스 `Service` 호출 시 `<svc>.<ns>.svc.cluster.local` 명시",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "deployment-imperative-and-yaml",
      title: "Deployment 명령형 생성 · 스케일링 · 이미지 갱신",
      description:
        "`apps/v1` `Deployment` 뼈대를 CLI로 만들고 `replicas` 조정과 이미지 교체를 수행하는 필수 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "--dry-run=client -o yaml",
          note: "클러스터 반영 없이 `apps/v1` `Deployment` 초안 YAML 생성",
        },
        {
          token: "kubectl get deploy,rs,pods",
          note: "`Deployment`·하위 `ReplicaSet`·`Pod` 3계층 동시 조회",
        },
        {
          token: "kubectl set image",
          note: "컨테이너명을 지정해 무중단 이미지 롤링 업데이트 트리거",
        },
      ],
      code: `# replicas 3, 포트 80 설정이 포함된 Deployment YAML 생성
kubectl create deployment web-api --image=nginx:1.26 --replicas=3 --port=80 \\
  --dry-run=client -o yaml > web-api-deploy.yaml

# 매니페스트 적용 및 상위/하위 계층 동시 조회
kubectl apply -f web-api-deploy.yaml
kubectl get deploy,rs,pods -l app=web-api

# 수동 스케일링 (5개로 확장)
kubectl scale deployment web-api --replicas=5

# 컨테이너 이름(nginx)을 지정해 이미지 버전 교체
kubectl set image deployment/web-api nginx=nginx:1.27`,
    },
    {
      id: "deployment-full-manifest",
      title: "selector · template · RollingUpdate 전략이 명시된 YAML",
      description:
        "`selector.matchLabels`와 `template.metadata.labels`가 어떻게 맞물리는지 보여주는 `apps/v1` `Deployment` 표준 골격입니다.",
      language: "yaml",
      highlights: [
        {
          token: "apiVersion: apps/v1",
          note: "`Deployment`와 `ReplicaSet`은 `apps/v1` API 그룹 소속",
        },
        {
          token: "maxSurge / maxUnavailable",
          note: "배포 중 추가 생성 상한(`1`)과 중단 허용 한도(`0`) 제어",
        },
        {
          token: "selector.matchLabels",
          note: "`template.metadata.labels`와 반드시 일치해야 하는 불변 식별자",
        },
      ],
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-api
  namespace: team-a
  labels:
    app: web-api
  annotations:
    kubernetes.io/change-cause: "initial release nginx 1.27"
spec:
  replicas: 3
  revisionHistoryLimit: 5
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: web-api
  template:
    metadata:
      labels:
        app: web-api
        version: "1.27"
    spec:
      containers:
        - name: nginx
          image: nginx:1.27
          ports:
            - containerPort: 80
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "200m"
              memory: "256Mi"`,
    },
    {
      id: "deployment-rollout-commands",
      title: "Rollout 감시 · 히스토리 기록 · 특정 리비전 롤백",
      description:
        "배포 완료를 확인하고 문제가 생겼을 때 이전 정상 `ReplicaSet`으로 되돌리는 실전 체크 루틴입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl rollout status",
          note: "새 `ReplicaSet`의 모든 `Pod`가 `Ready` 될 때까지 대기",
        },
        {
          token: "kubernetes.io/change-cause",
          note: "폐기된 `--record` 대신 리비전 사유를 남기는 표준 어노테이션",
        },
        {
          token: "rollout undo --to-revision",
          note: "보관된 구버전 `ReplicaSet` 리비전 번호로 즉시 롤백",
        },
      ],
      code: `# 배포 진행 상태 완료까지 대기
kubectl rollout status deployment/web-api -n team-a

# 변경 사유 어노테이션 기록 (--record 대체)
kubectl annotate deployment/web-api -n team-a \\
  kubernetes.io/change-cause="upgrade to nginx 1.27" --overwrite

# 리비전 이력 및 상세 확인
kubectl rollout history deployment/web-api -n team-a
kubectl rollout history deployment/web-api -n team-a --revision=2

# 직전 리비전으로 즉시 롤백 / 특정 리비전 지정 롤백
kubectl rollout undo deployment/web-api -n team-a
kubectl rollout undo deployment/web-api -n team-a --to-revision=1`,
    },
    {
      id: "namespace-and-dns-commands",
      title: "Namespace 관리 · 스코프 확인 · FQDN DNS 검증",
      description:
        "작업 네임스페이스를 컨텍스트에 고정하고 `Cluster-scoped` 리소스 목록과 타 네임스페이스 DNS 해석을 확인합니다.",
      language: "bash",
      highlights: [
        {
          token: "set-context --current --namespace",
          note: "매번 `-n`을 쓰지 않도록 현재 컨텍스트 기본 네임스페이스 고정",
        },
        {
          token: "api-resources --namespaced=false",
          note: "`Node`·`PV` 등 `-n`이 통하지 않는 전역 리소스 목록 확인",
        },
        {
          token: "nslookup ...svc.cluster.local",
          note: "다른 네임스페이스 `Service`의 `FQDN` DNS 해석 검증",
        },
      ],
      code: `# Namespace 생성
kubectl create namespace team-a

# 현재 컨텍스트의 기본 네임스페이스를 team-a로 전환 (실수 방지)
kubectl config set-context --current --namespace=team-a

# Cluster-scoped(네임스페이스 무관) 리소스 목록만 필터링
kubectl api-resources --namespaced=false

# team-b 네임스페이스에서 team-a의 Service를 FQDN으로 조회
kubectl run dns-test --image=busybox:1.36 -n team-b --rm -it --restart=Never \\
  -- nslookup api-svc.team-a.svc.cluster.local`,
    },
  ],
  examTraps: [
    {
      trap: "`spec.selector.matchLabels`와 `spec.template.metadata.labels`가 어긋나거나 `selector`를 빼먹음",
      reason:
        "`apps/v1` API는 `selector`를 필수로 요구하며, 템플릿 라벨과 맞지 않으면 생성을 거부합니다. 만든 뒤에는 수정도 안 됩니다.",
      fix: "`selector.matchLabels`와 `template.metadata.labels`를 항상 짝지어 대조하고, 라벨 체계를 바꿀 때는 새 이름으로 만드세요.",
    },
    {
      trap: "`kubectl create deployment --port=80` 실행 후 `Service`까지 같이 생겼다고 착각함",
      reason:
        "`--port=80`은 컨테이너의 `containerPort: 80`만 채울 뿐, 네트워크 진입점인 `ClusterIP` `Service`를 만들지 않습니다.",
      fix: "외부나 내부 노출이 필요하면 `kubectl expose deployment web-api --port=80 --target-port=80`을 따로 실행하세요.",
    },
    {
      trap: "다른 네임스페이스의 `Service`를 짧은 이름(`http://api-svc`)으로 불러서 연결에 실패함",
      reason:
        "`Pod`의 `search` 도메인이 자기 네임스페이스(`<own-ns>.svc.cluster.local`)부터 뒤지기 때문에 다른 네임스페이스를 못 찾습니다.",
      fix: "다른 네임스페이스 호출에는 `<service>.<namespace>` 또는 `<service>.<namespace>.svc.cluster.local`을 적으세요.",
    },
    {
      trap: "장애 난 `Deployment`의 `Pod`만 `kubectl delete pod`로 지워서 고치려 함",
      reason:
        "상위 `ReplicaSet`이 개수를 맞추려고 똑같은 오류를 가진 새 `Pod`를 몇 초 만에 다시 만들어 냅니다.",
      fix: "`Pod`가 아니라 상위 `Deployment` 스펙을 고치거나 `kubectl rollout undo deployment/<name>`으로 되돌리세요.",
    },
  ],
  watchChecklist: [
    "`ReplicaSet`을 직접 만들지 않고 `Deployment`를 쓰는 이유(롤아웃·롤백·버전 관리)를 설명할 수 있다.",
    "`selector.matchLabels`의 모든 라벨이 `template.metadata.labels`에 포함돼야 함을 바로 확인한다.",
    "`kubectl rollout status`, `history`, `undo --to-revision`을 막힘없이 입력할 수 있다.",
    "`Namespaced` 리소스(`Pod`, `Service`)와 `Cluster-scoped` 리소스(`Node`, `PV`)를 구분할 수 있다.",
    "다른 네임스페이스 `Service`를 부를 때 `<svc>.<ns>.svc.cluster.local` 주소를 바로 조합할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Workloads — Deployments",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
    },
    {
      label: "Workloads — ReplicaSet",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/",
    },
    {
      label: "Concepts — Namespaces",
      url: "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/",
    },
    {
      label: "Services & Networking — DNS for Services and Pods",
      url: "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/",
    },
    {
      label: "Tasks — Declarative Management of Kubernetes Objects",
      url: "https://kubernetes.io/docs/tasks/manage-kubernetes-objects/declarative-config/",
    },
  ],
};
