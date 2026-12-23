import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "pod-design-rolling-blue-green-canary",
  sectionId: "pod-design",
  title: "Rolling Update · Recreate · Blue/Green · Canary 전략",
  subtitle:
    "Deployment 내장 전략(maxSurge/maxUnavailable) vs Service 셀렉터 기반 Blue/Green 및 Replica 비율 Canary",
  updatedAt: "2026-12-22",
  estimatedMinutes: 11,
  preWatchSummary:
    "애플리케이션 버전을 올릴 때 Kubernetes는 두 가지 층위에서 배포 전략을 제공합니다. 첫 번째는 `Deployment`가 기본으로 제공하는 **RollingUpdate**(무중단 점진 교체)와 **Recreate**(전부 내린 뒤 새로 올림)입니다. 두 번째는 여러 `Deployment`와 하나의 `Service` 셀렉터를 조합하는 **Blue/Green**(트래픽 일괄 전환)과 **Canary**(소수 비율 검증)입니다. CKAD 시험에서는 `maxSurge`/`maxUnavailable` 계산과 `Service` 셀렉터 전환을 1분 안에 정확히 작성하는 능력이 중요합니다.",
  summaryPoints: [
    {
      label: "내장 전략",
      text: "`RollingUpdate`는 `maxSurge`/`maxUnavailable` 범위 내 무중단 점진 교체를, `Recreate`는 구버전 완전 종료 후 일괄 교체를 수행합니다.",
    },
    {
      label: "트래픽 전환",
      text: "`Blue/Green`은 `Service` `spec.selector` 스위치로 일괄 전환하고, `Canary`는 공통 라벨을 공유하는 두 `Deployment`의 `replicas` 비율로 분산합니다.",
    },
    {
      label: "실전 포인트",
      text: "`maxSurge: 0` + `maxUnavailable: 0`은 거부되며, `Recreate` 전환 시 `rollingUpdate` 블록 제거, Canary 20%는 `4:1` 합계 분모 계산에 유의합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "rolling-update-vs-recreate",
      term: "Deployment 내장 전략: `RollingUpdate` vs `Recreate`",
      englishTerm: "Deployment Update Strategies (maxSurge & maxUnavailable)",
      oneLineDef:
        "`RollingUpdate`는 `maxSurge`와 `maxUnavailable` 범위 안에서 신·구 `ReplicaSet`을 점진 교차해 무중단 배포하고, `Recreate`는 구버전을 다 끈 뒤 신버전을 올립니다.",
      whyItExists:
        "무상태 웹 앱은 중단 없이 버전을 바꿔야 하지만, `ReadWriteOnce` 볼륨을 독점하거나 신·구 스키마가 공존할 수 없는 앱은 두 버전이 동시에 뜨면 데이터 손상이나 마운트 충돌이 납니다.",
      howItWorks: [
        "RollingUpdate 점진 교체 (Deployment Controller): `maxSurge`·`maxUnavailable`(기본 25%) 범위에서 새 `ReplicaSet`을 늘리고 구버전을 줄입니다.",
        "정상 대기 (kubelet · Readiness): 새 `Pod`가 `readinessProbe` 통과 후 `minReadySeconds`를 버텨야 다음 교체를 진행합니다.",
        "Recreate 일괄 교체 (Deployment Controller): `type: Recreate`는 기존 `ReplicaSet`을 `0`으로 완전히 비운 뒤에야 새 `Pod`를 띄웁니다.",
        "자원·가용성 분기 (Deployment Spec): 무중단 우선은 `maxUnavailable: 0`, 노드 여유 부족 시에는 `maxSurge: 0`으로 교체를 제어합니다.",
      ],
      comparison: {
        title: "4대 배포 전략 비교",
        headers: ["전략", "구현 방식", "장점 / 주의점"],
        rows: [
          [
            "`RollingUpdate`",
            "단일 `Deployment` 기본 전략",
            "추가 자원 적음, 점진 교체 / 신·구 버전 일시 공존",
          ],
          [
            "`Recreate`",
            "단일 `Deployment` (`type: Recreate`)",
            "신·구 공존 차단(DB/`RWO` 안전) / 다운타임 발생",
          ],
          [
            "Blue / Green",
            "2개 `Deployment` + `Service` `selector` 전환",
            "즉시 전환·즉시 롤백 / 피크 시 2배 자원 필요",
          ],
          [
            "Canary",
            "공통 라벨 2개 `Deployment`의 `replicas` 비율 조절",
            "소수 트래픽 검증 / 기본 `Service`는 정밀 가중치(%) 한계",
          ],
        ],
      },
      mentalModel:
        "`RollingUpdate`는 다리 차선을 1개씩 교대로 막고 재포장하는 공사이고, `Recreate`는 양쪽 통행을 다 비운 뒤 한 번에 새로 까는 공사입니다.",
    },
    {
      id: "blue-green-service-selector-switch",
      term: "Blue/Green 배포: Service 셀렉터 즉시 전환 패턴",
      englishTerm: "Blue/Green Deployment via Service Selector",
      oneLineDef:
        "운영 중인 `blue`와 사전 검증한 `green` `Deployment` 두 개를 함께 띄워 두고, `Service`의 `spec.selector`를 바꿔 트래픽을 한 번에 넘깁니다.",
      whyItExists:
        "점진 교체 중에는 신·구 버전이 동시에 트래픽을 받아 세션이나 API 호환 오류가 날 수 있습니다. 새 버전을 100% 사전 검증한 뒤 한 번에 전환하고 이상 시 즉시 되돌릴 수단이 필요합니다.",
      howItWorks: [
        "Blue 운영 유지 (Service): `web-blue` `Deployment`와 `Service`(`version: blue`)가 현재 운영 트래픽을 처리합니다.",
        "Green 사전 검증 (Operator): `web-green`을 띄워 `Service` 연결 없이 `port-forward` 등으로 먼저 동작을 검증합니다.",
        "셀렉터 일괄 전환 (EndpointSlice): `Service`의 `selector`를 `version: green`으로 바꾸면 `EndpointSlice`가 즉시 교체됩니다.",
        "롤백 또는 정리 (kubectl): 이상 시 셀렉터를 다시 `blue`로 되돌리고, 안정화되면 `web-blue`를 축소·삭제합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Service.spec.selector",
          role: "`blue`와 `green` 중 어느 `Deployment`의 `Pod`를 연결할지 정하는 스위치입니다.",
          example: "selector: { app: web, version: green }",
        },
        {
          name: "kubectl set selector",
          role: "`Service`의 셀렉터를 CLI 한 줄로 즉시 교체합니다.",
          example: "kubectl set selector svc/web-svc app=web,version=green",
        },
      ],
      mentalModel:
        "무대 두 개(`blue`, `green`)를 나란히 세우고 `green` 리허설이 끝나자마자 조명 스위치(`Service` `selector`)만 딸깍 돌리는 방식입니다.",
    },
    {
      id: "canary-replica-ratio-and-ingress",
      term: "Canary 배포: 공통 라벨 + Replica 비율 기반 트래픽 분산",
      englishTerm: "Canary Deployment via Replica Ratio",
      oneLineDef:
        "두 `Deployment`가 공통 라벨(`app: web`)을 공유하고 `Service`가 그 공통 라벨만 선택하면, 각 `Deployment`의 `Pod` 수 비율대로 트래픽이 나뉩니다.",
      whyItExists:
        "새 버전을 전체 사용자에게 한꺼번에 열면 잠재 버그 피해가 커집니다. 실제 운영 트래픽의 소수 비율(예: 10~20%)만 먼저 보내 오류율과 지연을 확인한 뒤 점진 확대할 필요가 있습니다.",
      howItWorks: [
        "공통 라벨 부여 (Deployment): Stable과 Canary `Deployment` 템플릿에 공통 `app: web`과 구분용 `track` 라벨을 넣습니다.",
        "공통 셀렉터 연결 (Service): `Service`가 `app: web`만 선택하면 두 `Deployment`의 `Pod`가 하나의 목록에 묶입니다.",
        "비율 기반 분산 (kube-proxy): 총 `Pod` 수 비율(예: 4대 1 → 20%)대로 트래픽이 나뉘며 비율을 늘려 전환을 마칩니다.",
        "정밀 제어 한계 (Ingress · Gateway): 기본 `Service`는 `Pod` 수 비율만 쓰므로 정교한 `%`·헤더 분기는 `Ingress`/Gateway API를 씁니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Service.spec.selector",
          role: "Stable과 Canary `Pod`를 하나의 `Service` 아래로 묶는 공통 라벨만 지정합니다.",
          example: "selector: { app: web }",
        },
        {
          name: "Deployment.spec.selector.matchLabels",
          role: "두 `Deployment`가 서로의 `Pod`를 지우지 않도록 `track` 라벨까지 포함해 분리합니다.",
          example: "matchLabels: { app: web, track: canary }",
        },
        {
          name: "spec.replicas",
          role: "전체 `Pod` 대비 각 버전의 수(`Stable:Canary`)로 트래픽 분산 비율을 결정합니다.",
          example: "stable: 4, canary: 1 (20%)",
        },
      ],
      mentalModel:
        "창구 뒤에 기존 직원 4명과 수습 직원 1명을 같은 유니폼(`app: web`)을 입혀 앉혀 두면 손님 5명 중 1명이 자연스럽게 수습 창구로 배정됩니다.",
    },
  ],
  architectureMermaid: `flowchart LR
  subgraph BlueGreen["Blue/Green 즉시 전환"]
    SvcBG["Service<br/>version=green 선택"]
    Blue["Deployment blue<br/>대기 · 롤백용"]
    Green["Deployment green<br/>100% 트래픽 수신"]
  end
  subgraph Canary["Canary 비율 분산"]
    SvcCan["Service<br/>공통 app=web 선택"]
    Stable["Deployment stable<br/>replicas 4 · 80%"]
    Can["Deployment canary<br/>replicas 1 · 20%"]
    CanWarn["주의: Deployment 간<br/>matchLabels 분리 필수"]
  end
  SvcBG -.->|"기존 차단"| Blue
  SvcBG -->|"스위치 전환"| Green
  SvcCan --> Stable
  SvcCan --> Can
  Stable -.-> CanWarn
  Can -.-> CanWarn
  class Green,SvcCan accent
  class CanWarn warn`,
  diagramCaption:
    "Blue/Green은 Service 셀렉터로 버전을 즉시 바꾸고, Canary는 공통 라벨을 통해 Deployment의 replicas 비율대로 트래픽을 나눕니다.",
  triageTable: [
    {
      symptom: "`RollingUpdate` 교체 멈춤",
      stage: "새 `Pod` 미준비",
      command: "kubectl rollout status deploy/<name>",
      cause: "새 `Pod`의 `readinessProbe` 실패 또는 `maxUnavailable: 0` 상태에서 자원 부족",
    },
    {
      symptom: "`Invalid value` (전략 적용 거부)",
      stage: "매니페스트 적용 시",
      command: "kubectl explain deploy.spec.strategy",
      cause: "`maxSurge: 0` + `maxUnavailable: 0` 동시 설정 또는 `Recreate`에 `rollingUpdate` 잔존",
    },
    {
      symptom: "Blue/Green 전환 후 무응답",
      stage: "`Service` 셀렉터 변경",
      command: "kubectl get endpointslices -l kubernetes.io/service-name=<svc>",
      cause: "`selector` 키 오타·기존 `app` 키 누락으로 `Endpoint`가 `0`개 또는 타 앱 혼입",
    },
    {
      symptom: "Canary 비율 오차 / 충돌",
      stage: "이중 `Deployment` 운영",
      command: "kubectl get deploy,pods --show-labels",
      cause: "`matchLabels`에 `track` 미분리 또는 전체 합계(`4:1`=20%) 대신 `5:1`로 계산",
    },
  ],
  coreConcepts: [
    {
      title: "1. Canary 구성 시 라벨 충돌과 비율 계산 포인트",
      summary:
        "두 `Deployment`의 셀렉터 분리와 전체 합계 분모 계산 두 가지를 틀리지 않아야 합니다.",
      bullets: [
        "`Deployment`의 `selector.matchLabels`는 `{ app: web, track: stable|canary }`로 나누고, `Service`에만 `{ app: web }`을 적습니다.",
        "20% 트래픽은 `5:1`(16.7%)이 아니라 전체 합계 5 기준 `4:1`, 10%는 `9:1`로 `replicas`를 맞춥니다.",
      ],
    },
    {
      title: "2. RollingUpdate YAML 작성 시 주의할 2가지 규칙",
      summary:
        "`maxSurge`·`maxUnavailable` 조합 제약과 `Recreate` 전환 시 스키마 정리를 기억하세요.",
      bullets: [
        "`spec.strategy.rollingUpdate`에서 `maxSurge: 0`과 `maxUnavailable: 0`을 동시에 지정하면 교체가 멈추므로 API 서버가 거부합니다.",
        "`type: Recreate`로 바꿀 때는 기존 `rollingUpdate:` 하위 블록을 함께 지워야 적용됩니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "rolling-strategy-and-canary",
      title: "RollingUpdate 전략 지정 및 Replica 비율 기반 Canary 구성",
      description:
        "무중단 교체(`maxUnavailable: 0`)를 건 Stable `Deployment`(4개)와 Canary `Deployment`(1개), 공통 `Service` 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "maxSurge: 1 / maxUnavailable: 0",
          note: "기존 `Pod` 수를 줄이지 않고 새 `Pod`를 먼저 띄우는 무중단 설정",
        },
        {
          token: "matchLabels: { app: web, track: canary }",
          note: "두 `Deployment`가 서로의 `Pod`를 소유·삭제하지 않도록 분리",
        },
        {
          token: "replicas: 4 / replicas: 1",
          note: "전체 5개 중 1개(20%)로 Canary 트래픽 비율 설정",
        },
        {
          token: "selector: { app: web }",
          note: "Stable과 Canary를 모두 포함하는 공통 라벨만 선택",
        },
      ],
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-stable
spec:
  replicas: 4
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: web
      track: stable
  template:
    metadata:
      labels:
        app: web
        track: stable
    spec:
      containers:
        - name: nginx
          image: nginx:1.26
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-canary
spec:
  replicas: 1
  selector:
    matchLabels:
      app: web
      track: canary
  template:
    metadata:
      labels:
        app: web
        track: canary
    spec:
      containers:
        - name: nginx
          image: nginx:1.27
---
apiVersion: v1
kind: Service
metadata:
  name: web-svc
spec:
  selector:
    app: web   # stable(4) + canary(1) = 총 5개 중 20%가 canary로 유입
  ports:
    - port: 80
      targetPort: 80`,
    },
    {
      id: "blue-green-switch-cli",
      title: "Blue/Green Service 셀렉터 즉시 전환 및 엔드포인트 검증",
      description:
        "`kubectl patch`나 `kubectl set selector`로 `Service`가 가리키는 버전을 바꾼 뒤 `EndpointSlice` 교체를 확인합니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl get endpointslices -l kubernetes.io/service-name=web-svc",
          note: "전환 전후 실제 라우팅 대상 `Pod` IP 목록 즉시 검증",
        },
        {
          token: "kubectl patch svc web-svc -p",
          note: "`Service` `selector`를 `version=green`으로 무중단 스위치",
        },
        {
          token: "kubectl set selector svc web-svc",
          note: "JSON 패치 없이 한 줄 CLI로 셀렉터 전체 교체",
        },
      ],
      code: `# 1. 현재 Service가 가리키는 Endpoint Pod IP 확인 (blue)
kubectl get endpointslices -l kubernetes.io/service-name=web-svc

# 2. Service 셀렉터를 version=green으로 즉시 전환
kubectl patch svc web-svc -p '{"spec":{"selector":{"app":"web","version":"green"}}}'
# 또는: kubectl set selector svc web-svc app=web,version=green

# 3. 전환된 엔드포인트 및 셀렉터 검증
kubectl get svc web-svc -o wide
kubectl get endpointslices -l kubernetes.io/service-name=web-svc`,
    },
  ],
  examTraps: [
    {
      trap: "Blue/Green 전환 시 `kubectl set selector`에 기존 `app=web`을 빼고 `version=green`만 적어 다른 앱까지 묶임",
      reason:
        "기존 식별 키를 누락하면 `version=green`만 일치하는 다른 서비스의 `Pod`까지 함께 선택될 수 있습니다.",
      fix: "수정 전 `kubectl get svc <name> -o yaml`로 기존 `selector` 키를 확인하고 `app=web,version=green`처럼 전부 유지하세요.",
    },
    {
      trap: "`RollingUpdate`에서 `Recreate`로 바꿀 때 `rollingUpdate` 하위 블록을 지우지 않아 스키마 오류 발생",
      reason:
        "`spec.strategy.type: Recreate`일 때는 `spec.strategy.rollingUpdate` 필드가 함께 있을 수 없습니다.",
      fix: "`type: Recreate`로 바꿀 때는 `rollingUpdate:` 블록 전체를 같이 지우세요.",
    },
    {
      trap: "Canary 비율 20%를 맞추려다 Stable 5개 + Canary 1개로 설정(실제 16.7%)",
      reason:
        "Canary 비율은 전체 합계(`Stable + Canary`)를 분모로 계산합니다. 20%는 `4:1`(총 5개 중 1개)이어야 합니다.",
      fix: "전체 `Pod` 수를 먼저 맞춘 뒤(예: 20% → `4:1`, 25% → `3:1`, 10% → `9:1`) 각 `replicas`를 설정하세요.",
    },
  ],
  watchChecklist: [
    "`RollingUpdate`(`maxSurge`, `maxUnavailable`)와 `Recreate`의 무중단·다운타임 차이를 설명할 수 있다.",
    "`maxUnavailable: 0, maxSurge: 1`과 `maxSurge: 0, maxUnavailable: 1`의 자원·가용성 차이를 이해한다.",
    "두 `Deployment`(`blue`/`green`)와 단일 `Service` 셀렉터 전환으로 Blue/Green 배포와 롤백을 수행할 수 있다.",
    "공통 라벨을 공유하는 두 `Deployment`의 `replicas` 비율로 Canary 트래픽 비율을 계산하고 구성할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Deployments — Strategy",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#strategy",
    },
    {
      label: "Managing Deployments",
      url: "https://kubernetes.io/docs/concepts/cluster-administration/manage-deployment/",
    },
    {
      label: "Services — Defining a Service",
      url: "https://kubernetes.io/docs/concepts/services-networking/service/",
    },
  ],
};
