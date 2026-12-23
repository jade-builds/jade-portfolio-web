import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "state-persistence-stateful-patterns",
  sectionId: "state-persistence",
  title: "subPath 마운트 · ReadOnly · StatefulSet 볼륨 개요",
  subtitle:
    "기존 폴더 파일을 가리지 않는 subPath/readOnly 마운트와 Pod마다 독립 디스크를 주는 StatefulSet 볼륨 구조",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "볼륨을 붙일 때 실무에서 가장 자주 부딪히는 문제가 두 가지 있습니다. 첫째, `/etc/nginx/conf.d/custom.conf` 파일 1개만 바꾸려다 폴더 전체에 볼륨을 덮어씌워 기존 설정 파일들이 통째로 사라지는 문제입니다. 이때 `subPath`와 `readOnly: true`를 함께 씁니다. 둘째, `Deployment`는 모든 복제본 `Pod`가 하나의 `PVC`를 같이 쓰려 듭니다. 하지만 DB처럼 인스턴스(`db-0`, `db-1`)마다 자기만의 디스크와 고정 주소가 필요할 때는 `StatefulSet`의 `volumeClaimTemplates`와 Headless `Service`를 써야 합니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`subPath`는 기존 폴더 파일을 덮어쓰지 않고 단일 파일만 마운트합니다. `StatefulSet`은 순번별 전용 `PVC`와 고정 DNS를 부여합니다.",
    },
    {
      label: "선택 기준",
      text: "여러 `Pod`가 같은 폴더를 쓰면 `RWX`를 쓰고, `Deployment`+`RWO`는 `Multi-Attach` 충돌이 나므로 `Recreate`나 `StatefulSet`을 선택합니다.",
    },
    {
      label: "실전 포인트",
      text: "`subPath` 마운트는 `ConfigMap` 수정이 자동 반영되지 않으며, `StatefulSet` 삭제 후 남은 `PVC`는 수동 정리가 필요합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "subpath-and-readonly-mount",
      term: "`subPath` 부분 마운트와 `readOnly: true` 안전 잠금",
      englishTerm: "Selective File Mount · Non-Destructive Injection",
      oneLineDef:
        "`volumeMounts[*].subPath`는 볼륨 전체가 아니라 그 안의 특정 파일이나 하위 폴더만 끼워 넣습니다. 기존 폴더의 다른 파일은 지워지지 않으며, `readOnly: true`로 쓰기를 막을 수 있습니다.",
      whyItExists:
        "기존 폴더에 볼륨을 그대로 마운트하면 이미지 안의 설정 파일들이 전부 가려져 사라지고, 사이드카가 공용 볼륨을 실수로 덮어쓸 위험이 있습니다.",
      howItWorks: [
        "1단계 — 부분 바인딩 (kubelet): 볼륨 전체가 아닌 `subPath`(또는 `subPathExpr`) 지정 항목만 꺼내 `mountPath`에 연결합니다.",
        "2단계 — 기존 파일 보존 (Linux VFS): 대상 디렉터리의 기존 파일은 그대로 살아남으며 `readOnly: true`를 붙이면 쓰기가 차단됩니다.",
        "3단계 — 갱신 제약 (kubelet): `subPath`로 붙인 `ConfigMap`·`Secret`은 값을 수정해도 자동 갱신되지 않아 `Pod` 재시작이 필요합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "volumeMounts[*].subPath",
          role: "볼륨 안의 특정 파일이나 하위 폴더만 골라 `mountPath`에 연결합니다.",
          example: "mountPath: /etc/app/cfg.yaml, subPath: cfg.yaml",
        },
        {
          name: "volumeMounts[*].subPathExpr",
          role: "`Pod` 환경변수(`$(VAR)`)를 치환해 동적 하위 경로를 만듭니다.",
          example: "subPathExpr: $(POD_NAME)",
        },
        {
          name: "volumeMounts[*].readOnly",
          role: "컨테이너 마운트 경로를 읽기 전용으로 잠급니다(`true` 또는 `false`).",
          example: "readOnly: true",
        },
      ],
      mentalModel:
        "일반 마운트가 '책상 위를 싹 치우고 새 서랍장을 올려놓는 것'이라면, `subPath`는 '책상 위 기존 물건은 그대로 두고 파일 꽂이 1칸만 정확히 끼워 넣는 것'입니다.",
    },
    {
      id: "statefulset-volume-claim-templates",
      term: "`StatefulSet` `volumeClaimTemplates`와 `Pod`별 전용 스토리지",
      englishTerm: "StatefulSet · Per-Pod Persistent Identity & Storage",
      oneLineDef:
        "`Deployment`는 모든 `Pod`가 같은 `PVC`를 공유합니다. 반면 `StatefulSet`은 순번이 있는 `Pod`(`web-0`, `web-1`)마다 고유한 DNS 주소와 전용 `PVC`를 자동으로 만들어 연결합니다.",
      whyItExists:
        "`Deployment`는 무작위 `Pod` 이름과 공용 `PVC`를 쓰므로 DB 복제본처럼 인스턴스별 고유 디스크(`db-0`, `db-1`)와 고정 주소를 유지할 수 없습니다.",
      howItWorks: [
        "1단계 — 순차 스케줄링 (StatefulSet Controller): `0`번부터 `web-0`, `web-1` 순으로 `Pod`를 순차 생성하고 역순으로 삭제합니다.",
        "2단계 — 전용 PVC 발급 (StatefulSet Controller): 각 `Pod`가 뜰 때 `volumeClaimTemplates`로 전용 `PVC`(`<tpl>-<sts>-<순번>`)를 자동 생성해 연결합니다.",
        "3단계 — 고정 DNS 부여 (Headless Service): 각 `Pod`에 개별 DNS 주소(`<pod>.<svc>.<ns>.svc.cluster.local`)를 부여합니다.",
        "4단계 — 상태 재연결 (kubelet): `Pod`가 장애로 재시작되더라도 같은 순번에 묶인 기존 `PVC`를 그대로 다시 마운트합니다.",
      ],
      comparison: {
        title: "`Deployment` vs `StatefulSet` 스토리지 · 네트워크 비교",
        headers: ["비교 항목", "`Deployment`", "`StatefulSet`"],
        rows: [
          [
            "`Pod` 이름과 순서",
            "무작위 해시(`web-6d4f8...`), 동시 생성·삭제",
            "고정 순번(`web-0`, `web-1`), 순차 생성·역순 삭제",
          ],
          [
            "`PVC` 연결 구조",
            "모든 `Pod`가 같은 `PVC` 1개 공유 (보통 `RWX` 필요)",
            "`Pod`마다 전용 `PVC`(`data-web-0`, `data-web-1`) 1:1 보유",
          ],
          [
            "DNS 접근 방식",
            "`ClusterIP`로 무작위 분산 연결",
            "Headless `Service`로 `web-0.svc...`처럼 특정 `Pod` 직접 지정",
          ],
        ],
      },
      mentalModel:
        "`Deployment`가 '공용 사물함을 함께 쓰는 아르바이트생'이라면, `StatefulSet`은 '사번(`web-0`, `web-1`)과 개인 금고(`data-web-0`, `data-web-1`), 개인 내선 번호(`web-0.svc`)를 평생 쓰는 정규직 팀'입니다.",
    },
    {
      id: "deployment-shared-pvc-vs-stateful",
      term: "`Deployment`에서 `RWO` 사용 주의점과 패턴 선택 기준",
      englishTerm: "Workload-to-Storage Fit Matrix",
      oneLineDef:
        "`Deployment` `replicas`가 2 이상일 때 `RWO` `PVC`를 붙이면 다른 노드의 `Pod`가 `Multi-Attach error`로 멈춥니다. 다중 공유는 `RWX`를 쓰고, 각자 독립 상태는 `StatefulSet`을 선택하세요.",
      whyItExists:
        "`Deployment` 레플리카를 늘리거나 `RollingUpdate`를 돌릴 때 `RWO` `PVC`가 다른 노드에 붙으려다 `Multi-Attach error`로 멈추는 장애가 잦습니다.",
      howItWorks: [
        "1단계 — 잠금 충돌 (Deployment + RWO): `RollingUpdate` 중 새 `Pod`가 타 노드에 뜨며 디스크 잠금 충돌이 납니다.",
        "2단계 — 순차 교체 (Recreate 전략): 단일 레플리카에서 `RWO`를 쓰려면 `strategy.type: Recreate`로 기존 `Pod`를 먼저 내린 뒤 교체합니다.",
        "3단계 — 패턴 분리 (아키텍처 선택): 여러 `Pod`가 같은 폴더를 공유하면 `RWX` 스토리지를, 각자 독립 상태면 `StatefulSet`을 선택합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "strategy.type: Recreate",
          role: "`Deployment`가 `RWO` 볼륨을 쓸 때 기존 `Pod`를 먼저 내려 잠금 충돌을 막습니다.",
          example: "strategy: { type: Recreate }",
        },
        {
          name: "ReadWriteMany (RWX)",
          role: "여러 노드에 퍼진 `Deployment` `Pod`들이 같은 `PVC`를 공유할 때 필수입니다.",
          example: "accessModes: [ReadWriteMany]",
        },
      ],
      mentalModel:
        "USB 외장하드(`RWO`)는 한 번에 컴퓨터 1대(Node)에만 꽂을 수 있습니다. 여러 컴퓨터가 동시에 파일을 쓰려면 공유 네트워크 드라이브(`RWX`)를 쓰거나, 각 컴퓨터마다 외장하드를 1개씩(`StatefulSet`) 지급해야 합니다.",
    },
  ],
  architectureMermaid: `flowchart LR
  subgraph SubPathBox["패턴 A: subPath + readOnly"]
    direction TB
    CM["ConfigMap<br/>app.conf 보유"] -->|"subPath: app.conf<br/>readOnly: true"| Dir["Pod /etc/nginx/conf.d/<br/>기존 default.conf 보존"]
    WarnReload["subPath 마운트는<br/>ConfigMap 수정 시 자동 반영 안 됨"]:::warn
    Dir --- WarnReload
  end
  subgraph StsBox["패턴 B: StatefulSet 독립 볼륨"]
    direction TB
    HL["Headless Service<br/>clusterIP: None (web-headless)"]:::accent -->|"web-0.web-headless"| W0["Pod: web-0<br/>PVC: www-web-0"]
    HL -->|"web-1.web-headless"| W1["Pod: web-1<br/>PVC: www-web-1"]
  end

  class HL accent
  class WarnReload warn`,
  diagramCaption:
    "subPath는 기존 디렉터리 파일을 보존한 채 단일 파일만 읽기 전용으로 끼워 넣으며, StatefulSet은 Headless Service와 volumeClaimTemplates로 각 Pod에 전용 PVC를 연결합니다.",
  triageTable: [
    {
      symptom: "마운트 폴더의 기존 설정 파일 사라짐",
      stage: "컨테이너 볼륨 마운트",
      command: "kubectl describe pod <name>",
      cause: "`subPath` 없이 디렉터리에 마운트해 이미지 내부 기본 파일들이 가려짐",
    },
    {
      symptom: "`ConfigMap` 수정 후에도 앱 설정 불변",
      stage: "실행 중 설정 갱신",
      command: "kubectl get pod <name> -o yaml",
      cause: "`subPath` 마운트는 `kubelet`의 `ConfigMap` 자동 동기화 대상에서 제외됨(`Pod` 재시작 필요)",
    },
    {
      symptom: "`Deployment` 롤링 중 `Multi-Attach error`",
      stage: "Pod 스케줄링 · 마운트",
      command: "kubectl describe pod <new-pod>",
      cause: "`replicas >= 2` 또는 `RollingUpdate`에 `RWO` 볼륨 사용(`Recreate`·`RWX`·`StatefulSet` 전환)",
    },
    {
      symptom: "`StatefulSet` `Pod` DNS 해석 불가",
      stage: "Headless Service 조회",
      command: "kubectl get svc <svc> -o yaml",
      cause: "`spec.serviceName` 오타 또는 서비스에 `clusterIP: None` 설정 누락",
    },
  ],
  coreConcepts: [
    {
      title: "1. `subPath`와 `readOnly: true` 위치 헷갈리지 않기",
      summary:
        "부분 마운트와 읽기 전용 잠금은 모두 `volumes`가 아니라 `containers[*].volumeMounts` 아래에 작성합니다.",
      bullets: [
        "`mountPath`에 대상 파일 경로까지 적고 `subPath: <key>`를 맞춰야 기존 디렉터리 파일이 보존됩니다.",
        "`subPath`로 마운트한 `ConfigMap`·`Secret`은 수정 후 `Pod`를 재시작해야 변경 내용이 반영됩니다.",
      ],
    },
    {
      title: "2. `StatefulSet` 필수 구성요소 (`serviceName` · `volumeClaimTemplates`)",
      summary:
        "고유 DNS와 전용 디스크가 끊기지 않으려면 Headless `Service`와 템플릿 이름을 정확히 맞춰야 합니다.",
      bullets: [
        "`spec.serviceName`에는 `clusterIP: None`으로 만든 Headless `Service` 이름을 지정하세요.",
        "자동 발급되는 `PVC` 이름은 `<template-name>-<sts-name>-<순번>`(예: `www-web-0`) 규칙을 따릅니다.",
      ],
    },
    {
      title: "3. `StatefulSet` 축소·삭제 후 남은 `PVC` 정리",
      summary:
        "데이터 유실을 막기 위해 `StatefulSet`은 축소·삭제 시에도 전용 `PVC`를 기본적으로 남겨 둡니다.",
      bullets: [
        "다시 `replicas`를 늘리면 새 `web-1`이 기존 `www-web-1` `PVC`를 그대로 이어서 사용합니다.",
        "테스트 후 볼륨을 회수하려면 `kubectl delete pvc`로 따로 지우거나 `persistentVolumeClaimRetentionPolicy`를 설정하세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "subpath-readonly-pod",
      title: "subPath 단일 파일 주입 및 readOnly 마운트 YAML",
      description:
        "기존 `/etc/nginx/conf.d` 폴더를 가리지 않고 `custom.conf` 파일 1개만 읽기 전용으로 끼워 넣는 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "mountPath: /etc/nginx/conf.d/custom.conf",
          note: "디렉터리가 아닌 삽입할 파일의 전체 경로까지 지정",
        },
        {
          token: "subPath: custom.conf",
          note: "`ConfigMap` 내 특정 키만 꺼내 기존 폴더 파일을 보존",
        },
        {
          token: "readOnly: true",
          note: "컨테이너 내부에서 해당 마운트 파일 수정 차단",
        },
      ],
      code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: nginx-custom-cfg
data:
  custom.conf: |
    server {
      listen 8080;
      location / { return 200 "ok\\n"; }
    }
---
apiVersion: v1
kind: Pod
metadata:
  name: nginx-subpath
spec:
  containers:
    - name: nginx
      image: nginx:1.27
      volumeMounts:
        - name: cfg-vol
          mountPath: /etc/nginx/conf.d/custom.conf
          subPath: custom.conf
          readOnly: true
  volumes:
    - name: cfg-vol
      configMap:
        name: nginx-custom-cfg`,
    },
    {
      id: "statefulset-volumeclaimtemplates",
      title: "Headless Service + StatefulSet volumeClaimTemplates YAML",
      description:
        "`web-0`과 `web-1` 각각에 `1Gi` 전용 `PVC`(`www-web-0`, `www-web-1`)와 개별 DNS 주소를 붙여 주는 구성입니다.",
      language: "yaml",
      highlights: [
        {
          token: "clusterIP: None",
          note: "`Pod`별 개별 DNS 레코드를 발급하는 Headless `Service` 선언",
        },
        {
          token: "serviceName: web-headless",
          note: "`StatefulSet`이 네트워크 ID를 묶을 Headless `Service` 연결",
        },
        {
          token: "volumeClaimTemplates:",
          note: "`web-0`, `web-1` 순번마다 전용 `PVC`를 자동 생성하는 템플릿",
        },
      ],
      code: `apiVersion: v1
kind: Service
metadata:
  name: web-headless
spec:
  clusterIP: None
  selector:
    app: web-sts
  ports:
    - port: 80
      name: http
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: web
spec:
  serviceName: web-headless
  replicas: 2
  selector:
    matchLabels:
      app: web-sts
  template:
    metadata:
      labels:
        app: web-sts
    spec:
      containers:
        - name: nginx
          image: nginx:1.27
          ports:
            - containerPort: 80
              name: http
          volumeMounts:
            - name: www
              mountPath: /usr/share/nginx/html
  volumeClaimTemplates:
    - metadata:
        name: www
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 1Gi`,
    },
    {
      id: "statefulset-inspect-bash",
      title: "StatefulSet Pod 순서 · 생성된 PVC · Headless DNS 검증",
      description:
        "각 `Pod`에 전용 `PVC`가 순서대로 연결되었는지와 `Pod`별 DNS 이름이 풀리는지 확인합니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl get pods -l app=web-sts -w",
          note: "`web-0`이 `Ready`된 뒤 `web-1`이 순차 생성되는 과정 관찰",
        },
        {
          token: "kubectl get pvc",
          note: "`www-web-0`, `www-web-1` 패턴으로 자동 발급된 `PVC` 확인",
        },
        {
          token: "nslookup web-0.web-headless.default.svc.cluster.local",
          note: "특정 순번 `Pod`의 고유 Headless DNS 주소 해석 검증",
        },
      ],
      code: `# Pod 생성 순서(web-0 -> web-1) 및 상태 확인
kubectl get pods -l app=web-sts -w

# volumeClaimTemplates로 자동 생성된 PVC 목록(www-web-0, www-web-1) 확인
kubectl get pvc

# 임시 Pod로 web-0의 고유 DNS 해석 확인
kubectl run dns-test --image=busybox:1.36 --rm -it --restart=Never \\
  -- nslookup web-0.web-headless.default.svc.cluster.local`,
    },
  ],
  examTraps: [
    {
      trap: "단일 파일 `ConfigMap`을 마운트할 때 `subPath`를 빼먹어 `/etc/nginx/conf.d`의 기본 파일들이 전부 사라짐",
      reason:
        "`subPath` 없이 폴더 경로에 마운트하면 리눅스 마운트 규칙 때문에 이미지 안에 있던 기존 파일들이 가려집니다.",
      fix: "기존 파일을 살린 채 파일 1개만 추가하려면 `mountPath`에 파일명까지 적고 `subPath: <key>`를 함께 쓰세요.",
    },
    {
      trap: "`subPath`로 마운트한 `ConfigMap`을 수정한 뒤 `Pod` 안의 파일이 바뀌기를 계속 기다림",
      reason:
        "`kubelet`의 `ConfigMap`·`Secret` 자동 갱신 기능은 `subPath` 마운트에는 동작하지 않습니다.",
      fix: "고친 값을 반영하려면 `Pod`를 재시작하세요. 자동 반영이 필요하면 폴더 단위 마운트를 쓰세요.",
    },
    {
      trap: "`StatefulSet`을 지우거나 `replicas: 0`으로 줄였으니 `PVC`도 같이 지워졌을 거라 생각함",
      reason:
        "`StatefulSet`은 데이터 유실을 막기 위해 기본적으로 축소·삭제 시 `volumeClaimTemplates` `PVC`를 그대로 남깁니다.",
      fix: "정리가 필요할 때는 `kubectl get pvc`로 남은 `PVC`를 찾아 직접 지우거나 `persistentVolumeClaimRetentionPolicy`를 쓰세요.",
    },
  ],
  watchChecklist: [
    "기존 폴더의 파일을 지우지 않고 파일 1개만 끼워 넣는 `subPath` 문법을 적을 수 있습니다.",
    "`subPath` 마운트 시 `ConfigMap`·`Secret` 수정 내용이 자동 반영되지 않는 제약을 설명할 수 있습니다.",
    "`readOnly: true`가 `volumes`가 아니라 `containers[*].volumeMounts` 아래에 들어감을 압니다.",
    "`StatefulSet`의 `serviceName`과 `volumeClaimTemplates`가 만드는 `PVC` 이름 규칙(`template-sts-순번`)을 이해합니다.",
  ],
  officialDocs: [
    {
      label: "Storage — Volumes (Using subPath)",
      url: "https://kubernetes.io/docs/concepts/storage/volumes/#using-subpath",
    },
    {
      label: "Workloads — StatefulSets",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/",
    },
    {
      label: "Services — Headless Services",
      url: "https://kubernetes.io/docs/concepts/services-networking/service/#headless-services",
    },
  ],
};
