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
    "애플리케이션 버전을 올릴 때 Kubernetes는 크게 두 가지 층위에서 전략을 제공합니다. Deployment 자체가 내장한 **RollingUpdate**(무중단 점진 교체)와 **Recreate**(전부 내리고 새로 올림)가 첫 번째이고, 여러 Deployment와 하나의 Service 라벨 셀렉터를 조합해 구현하는 **Blue/Green**(트래픽 일괄 스위치)과 **Canary**(소수 비율 테스트)가 두 번째입니다. 특히 CKAD 실전에서는 Deployment `strategy`의 `maxSurge`/`maxUnavailable` 계산과 `Service`의 `selector` 전환을 1분 내에 정확히 작성하는 능력이 핵심입니다.",
  deepDiveConcepts: [
    {
      id: "rolling-update-vs-recreate",
      term: "Deployment 내장 전략: `RollingUpdate` vs `Recreate`",
      englishTerm: "Deployment Update Strategies (maxSurge & maxUnavailable)",
      oneLineDef:
        "`RollingUpdate`는 `maxSurge`(초과 허용)와 `maxUnavailable`(중단 허용) 범위 내에서 신·구 ReplicaSet을 점진 교차해 무중단 배포하고, `Recreate`는 구버전을 전부 종료한 뒤 신버전을 띄웁니다.",
      whyItExists:
        "대부분의 무상태(Stateless) 웹 서비스는 서비스 중단 없이 버전을 교체해야 하지만, RWO(ReadWriteOnce) 볼륨을 독점 마운트하거나 신·구 스키마가 공존할 수 없는 워크로드는 구버전을 완전히 내린 후 신버전을 올려야 안전합니다.",
      howItWorks: [
        "`RollingUpdate` 기본 동작: `spec.strategy.type: RollingUpdate`(기본값)일 때 `maxSurge`와 `maxUnavailable` 기본값은 둘 다 `25%`입니다(소수점 처리: `maxSurge`는 올림, `maxUnavailable`은 내림).",
        "정밀 제어 (`1` / `0` vs `0` / `1`): `maxUnavailable: 0, maxSurge: 1`이면 항상 원래 Replicas 수 이상을 유지하며 1개씩 먼저 띄운 뒤 Ready 확인 후 구버전을 끕니다. 반대로 클러스터 자원이 빠듯해 추가 Pod를 못 띄우면 `maxSurge: 0, maxUnavailable: 1`로 1개를 먼저 내린 뒤 새 Pod를 띄웁니다.",
        "`minReadySeconds`와 Readiness 연계: 새 Pod의 `readinessProbe`가 성공하고 `minReadySeconds`까지 안정적으로 유지되어야 다음 교체 단계로 넘어가 불량 버전의 전면 확산을 막습니다.",
        "`Recreate` 동작: `spec.strategy.type: Recreate`를 지정하면 기존 ReplicaSet을 0으로 완전히 스케일 다운(모든 구 Pod 종료 완료)한 다음에야 새 ReplicaSet을 스케일 업합니다. 짧은 다운타임이 발생합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.strategy.type",
          role: "Deployment 업데이트 전략 (`RollingUpdate` 기본값 또는 `Recreate`)",
          example: "type: RollingUpdate",
        },
        {
          name: "rollingUpdate.maxSurge",
          role: "원하는 `replicas` 수를 초과해 동시에 존재할 수 있는 최대 Pod 수(정수 또는 `%`)",
          example: "maxSurge: 25% (또는 1)",
        },
        {
          name: "rollingUpdate.maxUnavailable",
          role: "업데이트 중 사용할 수 없어도 되는(Not Ready/종료 중) 최대 Pod 수(정수 또는 `%`)",
          example: "maxUnavailable: 0",
        },
        {
          name: "spec.minReadySeconds",
          role: "새 Pod가 Ready가 된 후 정상(Available)으로 인정하기까지 기다리는 최소 시간(초)",
          example: "minReadySeconds: 10",
        },
      ],
      comparison: {
        title: "4대 배포 전략 비교",
        headers: ["전략", "구현 방식", "장점 / 주의점"],
        rows: [
          [
            "`RollingUpdate`",
            "단일 Deployment 기본 전략",
            "추가 자원 적음, 점진 교체 / 신·구 버전 일시 공존",
          ],
          [
            "`Recreate`",
            "단일 Deployment (`type: Recreate`)",
            "신·구 공존 완전 차단(DB/RWO 안전) / 다운타임 발생",
          ],
          [
            "Blue / Green",
            "2개 Deployment + Service `selector` 전환",
            "즉시 전환·즉시 롤백 / 피크 시 2배 리소스 필요",
          ],
          [
            "Canary",
            "공통 라벨 2개 Deployment의 Replica 비율 조절",
            "소수 트래픽 검증 / 기본 Service는 정밀 가중치(%) 제어 한계",
          ],
        ],
      },
      mentalModel:
        "`RollingUpdate`는 '다리 위 차선을 1개씩 교대로 막고 아스팔트를 새로 까는 공사', `Recreate`는 '다리를 완전히 통제해 차량을 다 비운 뒤 한 번에 새로 포장하는 공사'입니다.",
    },
    {
      id: "blue-green-service-selector-switch",
      term: "Blue/Green 배포: Service 셀렉터 즉시 전환 패턴",
      englishTerm: "Blue/Green Deployment via Service Selector",
      oneLineDef:
        "현재 운영 중인 `blue` Deployment와 미리 배포·검증한 `green` Deployment 두 개를 띄워 둔 상태에서, 단일 Service의 `spec.selector` 버전 라벨을 `blue`에서 `green`으로 바꿔 0초 만에 트래픽을 전환합니다.",
      whyItExists:
        "RollingUpdate는 배포 도중 구버전과 신버전이 동시에 응답하므로 세션/API 호환성 이슈가 생길 수 있고, 롤백 시 다시 Pod를 재시작해야 합니다. Blue/Green은 신버전이 100% Ready된 것을 확인한 뒤에 한 번에 스위치를 넘기고, 이상 시 1초 만에 다시 `blue`로 되돌립니다.",
      howItWorks: [
        "1단계 (Blue 운영 중): `web-blue` Deployment(`labels: { app: web, version: blue }`)와 `Service`(`selector: { app: web, version: blue }`)가 운영 트래픽을 받습니다.",
        "2단계 (Green 사전 배포 & 검증): `web-green` Deployment(`labels: { app: web, version: green }`)를 동일 복제본 수로 배포합니다. 아직 Service 셀렉터와 안 맞으므로 운영 트래픽은 들어오지 않으며, 별도 테스트 Service나 `port-forward`로 Green을 사전 검증합니다.",
        "3단계 (트래픽 스위치): `kubectl patch svc web-svc -p '{\"spec\":{\"selector\":{\"version\":\"green\"}}}'`로 Service의 셀렉터를 변경하면 `kube-proxy`가 즉시 EndpointSlice를 `web-green` Pod들로 갈아끼웁니다.",
        "4단계 (롤백 또는 정리): 문제가 없으면 `web-blue`를 삭제(또는 `replicas: 0` 축소)하고, 문제가 발견되면 셀렉터만 다시 `blue`로 되돌립니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Service spec.selector",
          role: "Blue와 Green 중 어느 Deployment의 Pod IP 목록을 연결할지 결정하는 스위치",
          example: "selector: { app: web, version: green }",
        },
        {
          name: "kubectl set selector",
          role: "Service의 셀렉터를 CLI에서 한 줄로 즉시 교체하는 명령",
          example: "kubectl set selector svc/web-svc app=web,version=green",
        },
      ],
      mentalModel:
        "두 개의 완전히 똑같은 무대(`blue`, `green`)를 나란히 준비해 두고, 조명을 `blue`에 비추고 있다가 `green` 무대 리허설이 완벽히 끝나면 조명 스위치(`Service selector`)만 딸깍 돌리는 방식입니다.",
    },
    {
      id: "canary-replica-ratio-and-ingress",
      term: "Canary 배포: 공통 라벨 + Replica 비율 기반 트래픽 분산",
      englishTerm: "Canary Deployment via Replica Ratio",
      oneLineDef:
        "두 Deployment가 공통 라벨(예: `app: web`)을 공유하고 Service가 해당 공통 라벨만 선택하게 두면, `kube-proxy`의 균등 분산 특성에 의해 각 Deployment의 Pod 수 비율대로 트래픽이 분배됩니다.",
      whyItExists:
        "실제 운영 트래픽 중 극히 일부(예: 10~20%)만 신버전에 흘려보내 에러율과 지연을 관찰한 뒤, 안전함이 입증되면 점진적으로 신버전 비중을 100%까지 높이기 위함입니다.",
      howItWorks: [
        "공통 라벨 설계: Stable Deployment(`app: web, track: stable`, `replicas: 4`)와 Canary Deployment(`app: web, track: canary`, `replicas: 1`) 모두 `app: web` 라벨을 가집니다.",
        "Service 매칭: Service 셀렉터는 `track`을 빼고 `app: web`만 지정합니다. 총 5개의 Pod가 하나의 Service EndpointSlice에 등록되므로 L4 라운드로빈/확률 분산에 따라 약 80%가 Stable, 20%가 Canary로 갑니다.",
        "점진 확장 및 전환: Canary가 정상이면 Canary replicas를 늘리고 Stable replicas를 줄여(또는 Stable 이미지 업데이트 후 Canary 삭제) 100% 전환을 완료합니다.",
        "네이티브 Service의 한계: 순수 Kubernetes Service는 Pod 개수 비율로만 트래픽을 나누므로(1% 트래픽을 보내려면 최소 99:1 Pod 필요), HTTP 헤더 기반 라우팅이나 정확한 5%/95% 가중치가 필요하면 Ingress 컨트롤러 어노테이션 또는 Gateway API(`HTTPRoute` weight)를 사용합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "공통 Selector 라벨",
          role: "Stable과 Canary Pod 양쪽을 하나의 Service 아래로 묶는 공통 키-값",
          example: "app: web (Service는 이 키만 선택)",
        },
        {
          name: "구분용 보조 라벨",
          role: "두 Deployment의 `selector.matchLabels`가 서로 겹치지 않게 구분하는 키-값",
          example: "version: v1 vs version: v2 (또는 track: canary)",
        },
      ],
      mentalModel:
        "Canary 배포는 '손님 안내 창구(Service) 뒤에 기존 직원 4명(`stable`)과 수습 직원 1명(`canary`)을 같은 유니폼(`app: web`)을 입혀 앉혀두는 것'입니다. 손님 5명 중 1명(20%)이 자연스럽게 수습 직원에게 배정되어 반응을 살필 수 있습니다.",
    },
  ],
  architectureDiagram: `  [Blue / Green 전환]
    Service (selector: app=web, version=green)
        | (버전 스위치 전환)
        +---x  Deployment blue  (version=blue,  replicas=3)  [대기/롤백용]
        +--->  Deployment green (version=green, replicas=3)  [100% 트래픽 수신]

  [Canary 비율 분산 (80% : 20%)]
    Service (selector: app=web)   <-- track 구분 없이 공통 라벨 선택
        |
        +--->  Deployment stable (app=web, track=stable, replicas=4) -> Pod x4 (80%)
        +--->  Deployment canary (app=web, track=canary, replicas=1) -> Pod x1 (20%)`,
  coreConcepts: [
    {
      title: "1. Canary 구성 시 두 Deployment의 matchLabels 충돌 방지",
      summary:
        "Stable과 Canary Deployment가 모두 `app: web` 라벨을 Pod에 붙인다면 Deployment 자체의 `spec.selector`는 반드시 서로 구분되어야 합니다.",
      bullets: [
        "만약 Stable과 Canary 두 Deployment 모두 `selector.matchLabels`를 `app: web` 하나로만 적으면, 한 Deployment가 다른 Deployment의 Pod를 자기 것으로 인식해 삭제하거나 개수를 꼬이게 만듭니다.",
        "따라서 Deployment의 `selector`에는 `{ app: web, version: v1 }`과 `{ app: web, version: v2 }`처럼 구분 라벨을 꼭 포함하고, **Service의 `selector`에만** 공통 `{ app: web }`을 적어야 합니다.",
      ],
    },
    {
      title: "2. maxSurge · maxUnavailable 동시 0 금지 규칙",
      summary:
        "`RollingUpdate`에서 두 값을 동시에 `0`으로 설정하면 교체를 한 걸음도 진행할 수 없어 API 서버가 거부합니다.",
      bullets: [
        "`maxSurge: 0`이면서 `maxUnavailable: 0`이면 새 Pod를 더 띄울 수도, 기존 Pod를 내릴 수도 없으므로 유효하지 않은 설정입니다.",
        "무중단(최소 replicas 유지)이 최우선이면 `maxSurge: 1, maxUnavailable: 0`을, 노드 여유 자원이 없으면 `maxSurge: 0, maxUnavailable: 1`을 선택하세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "rolling-strategy-and-canary",
      title: "RollingUpdate 전략 지정 및 Replica 비율 기반 Canary 구성",
      description:
        "무중단 교체(`maxUnavailable: 0`)를 적용한 Stable Deployment(4개)와 Canary Deployment(1개), 공통 Service를 정의한 예시입니다.",
      language: "yaml",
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
        "`kubectl patch` 또는 `set selector`로 Service가 바라보는 버전을 바꾼 뒤 실제 연결된 Pod IP 목록이 교체되었는지 확인합니다.",
      language: "bash",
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
      trap: "Blue/Green 전환 시 `kubectl set selector`에 기존 키(`app=web`)를 빼고 `version=green`만 적어 예상치 못한 다른 앱 Pod까지 묶임",
      reason:
        "`kubectl set selector`나 `patch` 시 기존 `app=web` 키를 누락하면 `version=green`만 매칭하는 전혀 다른 셀렉터로 덮어써질 수 있습니다.",
      fix: "셀렉터를 수정할 때는 `kubectl get svc <name> -o yaml`로 기존 전체 `selector` 키를 확인한 뒤 `app=web,version=green`처럼 모든 식별 키를 함께 유지하세요.",
    },
    {
      trap: "`RollingUpdate`에서 `Recreate`로 바꿀 때 `rollingUpdate` 하위 필드를 지우지 않아 스키마 오류 발생",
      reason:
        "`spec.strategy.type: Recreate`일 때는 `spec.strategy.rollingUpdate` 필드가 공존할 수 없습니다.",
      fix: "`type: Recreate`로 변경할 때는 반드시 `rollingUpdate:` 블록 전체를 함께 제거하세요.",
    },
    {
      trap: "Canary 비율을 20%로 맞추라는데 Stable 5개 + Canary 1개로 설정(실제 16.7%)",
      reason:
        "Canary 비율은 `Canary Replicas / (Stable Replicas + Canary Replicas)`로 계산됩니다. 20%를 맞추려면 4:1(총 5개 중 1개) 또는 8:2(총 10개 중 2개)여야 합니다.",
      fix: "전체 합계 분모를 기준으로 목표 비율에 맞는 정수 쌍(예: 20% → 4:1, 25% → 3:1, 10% → 9:1)을 먼저 계산하고 Deployment 두 개의 `replicas`를 맞추세요.",
    },
  ],
  watchChecklist: [
    "`RollingUpdate`(`maxSurge`, `maxUnavailable`)와 `Recreate`의 동작 및 무중단/다운타임 차이를 설명할 수 있다.",
    "`maxUnavailable: 0, maxSurge: 1`과 `maxSurge: 0, maxUnavailable: 1`의 자원·가용성 트레이드오프를 이해한다.",
    "두 개의 Deployment(`blue`/`green`)와 단일 Service `selector` 전환으로 Blue/Green을 구현·롤백할 수 있다.",
    "공통 라벨을 공유하는 두 Deployment의 `replicas` 비율로 Canary 트래픽 비율을 계산하고 구성할 수 있다.",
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
