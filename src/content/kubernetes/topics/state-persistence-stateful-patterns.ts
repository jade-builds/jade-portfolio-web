import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "state-persistence-stateful-patterns",
  sectionId: "state-persistence",
  title: "subPath 마운트 · ReadOnly · StatefulSet 볼륨 개요",
  subtitle:
    "기존 디렉터리를 덮어쓰지 않는 subPath/readOnly 마운트와 Pod마다 독립 영속 스토리지를 부여하는 StatefulSet 볼륨 구조",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "실무에서 볼륨을 마운트할 때 가장 자주 겪는 두 가지 문제가 있습니다. 첫째, `/etc/nginx/conf.d/default.conf` 파일 하나만 덮어쓰고 싶어서 디렉터리 전체에 ConfigMap이나 볼륨을 마운트했다가 기존 파일이 통째로 가려져 사라지는 문제입니다 — 이때 `subPath`와 `readOnly: true`를 조합합니다. 둘째, `Deployment`는 모든 레플리카가 하나의 PVC를 공유하려 들어 DB 클러스터처럼 각 인스턴스(`db-0`, `db-1`, `db-2`)마다 자기만의 전용 디스크와 고정 호스트명이 필요한 워크로드에 맞지 않습니다 — 이때 `StatefulSet`의 `volumeClaimTemplates`와 Headless Service가 해답이 됩니다.",
  deepDiveConcepts: [
    {
      id: "subpath-and-readonly-mount",
      term: "`subPath` 부분 마운트와 `readOnly: true` 안전 제약",
      englishTerm: "Selective File Mount · Non-Destructive Injection",
      oneLineDef:
        "`volumeMounts[*].subPath`는 볼륨 루트 전체가 아닌 볼륨 내부의 특정 파일/하위 디렉터리만 지정 경로에 마운트해 기존 컨테이너 디렉터리의 다른 파일이 가려지는(shadowing) 현상을 막고, `readOnly: true`는 컨테이너의 변조를 차단합니다.",
      whyItExists:
        "Linux에서 어떤 디렉터리에 새 볼륨을 마운트하면 이미지 안에 원래 들어 있던 파일들이 가려져 보이지 않게 됩니다. 단일 볼륨 안에 `logs/`, `cache/`, `config.yaml`을 함께 담고 각 컨테이너나 특정 파일 경로에 필요한 조각만 꽂아 넣으려면 `subPath`가 필수적입니다.",
      howItWorks: [
        "단일 파일 마운트 (`subPath`): 예를 들어 ConfigMap이나 볼륨 안의 `app.conf`를 `/etc/nginx/conf.d/app.conf`에 마운트할 때 `mountPath: /etc/nginx/conf.d/app.conf`와 `subPath: app.conf`를 함께 지정하면 `/etc/nginx/conf.d/` 내의 기존 다른 `.conf` 파일들은 그대로 보존됩니다.",
        "하나의 PVC를 여러 하위 폴더로 분리: Pod 내 컨테이너 A는 `subPath: app-logs`를 `/var/log`에, 컨테이너 B는 `subPath: db-data`를 `/data`에 마운트해 PVC 1개를 용도별 디렉터리로 쪼개 쓸 수 있습니다.",
        "동적 치환 `subPathExpr`: `$(POD_NAME)` 같은 환경변수를 확장해 Pod 이름별 하위 디렉터리(`/shared/$(POD_NAME)`)를 자동으로 분리 마운트할 때 사용합니다.",
        "ConfigMap/Secret 자동 갱신 예외: 매우 중요한 제약으로, `subPath`를 사용해 마운트한 ConfigMap 또는 Secret은 나중에 값이 수정되어도 **실행 중인 Pod에 자동 반영되지 않습니다.** 갱신 반영이 필요하면 디렉터리 단위로 마운트해야 합니다.",
        "`readOnly: true`: `volumeMounts` 항목에 설정하면 해당 컨테이너는 그 볼륨을 읽기 전용으로만 접근합니다(Write 시 `Read-only file system` 에러). 한 컨테이너가 로그를 쓰고 Sidecar가 `readOnly: true`로 읽기만 하는 패턴에 표준으로 쓰입니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "volumeMounts[*].subPath",
          role: "볼륨 내부의 특정 파일 또는 하위 경로만 `mountPath`에 연결",
          example: "mountPath: /etc/app/cfg.yaml, subPath: cfg.yaml",
        },
        {
          name: "volumeMounts[*].subPathExpr",
          role: "Pod 환경변수(`$(VAR)`)를 치환해 동적 하위 경로 지정",
          example: "subPathExpr: $(POD_NAME)",
        },
        {
          name: "volumeMounts[*].readOnly",
          role: "컨테이너 마운트 지점을 읽기 전용으로 잠금 (`true`/`false`)",
          example: "readOnly: true",
        },
      ],
      comparison: {
        title: "일반 디렉터리 마운트 vs `subPath` 마운트 차이",
        headers: ["비교 항목", "일반 디렉터리 마운트", "`subPath` 마운트"],
        rows: [
          [
            "대상 경로의 기존 파일",
            "가려져서 접근 불가 (볼륨 내용으로 대체)",
            "보존됨 (지정한 파일/폴더만 추가·대체)",
          ],
          [
            "ConfigMap/Secret 변경 시",
            "kubelet 동기화 주기에 따라 자동 갱신",
            "자동 갱신되지 않음 (Pod 재시작 필요)",
          ],
          [
            "대표 활용처",
            "설정 디렉터리 전체 교체, 동적 리로드 설정",
            "기존 파일 옆에 단일 설정 파일 끼워 넣기, PVC 폴더 분리",
          ],
        ],
      },
      mentalModel:
        "일반 마운트가 '책상 위를 통째로 치우고 새 서랍장을 올려놓는 것'이라면, `subPath`는 '책상 위 기존 물건은 그대로 두고 특정 파일 꽂이 한 칸만 정확히 끼워 넣는 것'입니다.",
    },
    {
      id: "statefulset-volume-claim-templates",
      term: "StatefulSet `volumeClaimTemplates`와 Pod별 독립 스토리지",
      englishTerm: "StatefulSet · Per-Pod Persistent Identity & Storage",
      oneLineDef:
        "`Deployment`가 모든 레플리카에 동일한 PVC를 공유시키는 반면, `StatefulSet`은 `volumeClaimTemplates`와 Headless Service를 통해 순서가 부여된 각 Pod(`web-0`, `web-1`)마다 고유한 네트워크 ID와 전용 PVC를 자동 생성·재연결합니다.",
      whyItExists:
        "PostgreSQL 복제본, Kafka 브로커, Elasticsearch 노드처럼 각 인스턴스가 서로 다른 디스크 상태를 가져야 하는 분산 상태 저장 시스템은 무작위 이름의 Pod가 하나의 PVC를 공유할 수 없습니다. Pod가 죽고 다른 노드에서 살아나더라도 기존 자기 이름(`web-1`)과 자기 디스크(`data-web-1`)를 그대로 되찾아야 합니다.",
      howItWorks: [
        "순차적·고정적 Pod 식별자: `StatefulSet` 이름이 `web`이면 Pod는 항상 `0`부터 순차적으로 `web-0`, `web-1`, `web-2`로 생성되고 역순(`web-2` → `web-1`)으로 종료됩니다.",
        "`volumeClaimTemplates` 자동 생성: 템플릿 이름이 `data`이고 StatefulSet이 `web`이면, `web-0` 생성 시 `data-web-0`, `web-1` 생성 시 `data-web-1`이라는 전용 PVC가 StorageClass를 통해 자동 생성되어 각 Pod에 바인딩됩니다.",
        "장애 복구 시 재결합(Sticky Identity): `web-1` Pod가 장애로 삭제되면 새로 만들어지는 `web-1` Pod는 새 볼륨을 만들지 않고 기존 `data-web-1` PVC를 그대로 다시 마운트합니다.",
        "Headless Service(`clusterIP: None`) 연계: `spec.serviceName`에 연결된 Headless Service는 각 Pod IP를 직접 반환하는 안정적 DNS 엔트리(`<pod-name>.<svc-name>.<ns>.svc.cluster.local`, 예: `web-0.web-headless.default.svc.cluster.local`)를 제공합니다.",
        "축소·삭제 시 PVC 보존: 데이터를 보호하기 위해 StatefulSet을 `scale --replicas=1`로 줄이거나 StatefulSet 자체를 지워도 이미 생성된 `data-web-*` PVC는 기본적으로 자동 삭제되지 않고 남습니다(1.27+ `persistentVolumeClaimRetentionPolicy`로 정책 조정 가능).",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.serviceName",
          role: "StatefulSet Pod들의 안정적 DNS 도메인을 담당하는 Headless Service 이름",
          example: "serviceName: \"nginx-headless\"",
        },
        {
          name: "spec.volumeClaimTemplates",
          role: "Pod 레플리카마다 고유한 PVC(`<template>-<sts>-<ordinal>`)를 생성하는 템플릿",
          example: "metadata.name: data → data-web-0",
        },
        {
          name: "spec.podManagementPolicy",
          role: "순차 기동(`OrderedReady`, 기본) 또는 병렬 기동(`Parallel`) 제어",
          example: "podManagementPolicy: OrderedReady",
        },
        {
          name: "spec.persistentVolumeClaimRetentionPolicy",
          role: "StatefulSet 삭제/축소 시 자동 생성된 PVC의 유지(`Retain`) 또는 삭제(`Delete`) 정책",
          example: "whenDeleted: Retain, whenScaled: Retain",
        },
      ],
      comparison: {
        title: "Deployment vs StatefulSet 스토리지 & 네트워크 비교",
        headers: ["비교 항목", "Deployment", "StatefulSet"],
        rows: [
          [
            "Pod 이름 및 순서",
            "무작위 해시(`web-6d4f8...`), 병렬 생성/삭제",
            "고정 인덱스(`web-0`, `web-1`), 순차 생성/역순 삭제",
          ],
          [
            "PVC 연결 구조",
            "모든 Pod가 동일한 PVC 1개를 공유(보통 RWX 필요)",
            "Pod마다 전용 PVC(`data-web-0`, `data-web-1`) 1:1 보유",
          ],
          [
            "DNS 접근 방식",
            "Service ClusterIP로 무작위 로드밸런싱",
            "Headless Service로 특정 Pod(`web-0.svc...`) 직접 지정 가능",
          ],
        ],
      },
      mentalModel:
        "`Deployment`가 '공용 사물함을 함께 쓰는 무작위 번호표 아르바이트생'이라면, `StatefulSet`은 '사번(`web-0`, `web-1`)과 개인 전용 금고(`data-web-0`, `data-web-1`) 및 개인 내선 번호(`web-0.svc`)를 평생 유지하는 정규직 전문가 팀'입니다.",
    },
    {
      id: "deployment-shared-pvc-vs-stateful",
      term: "단일 Pod / Deployment `RWO` 주의점과 마운트 패턴 선택 기준",
      englishTerm: "Workload-to-Storage Fit Matrix",
      oneLineDef:
        "`Deployment`에서 `replicas > 1`일 때 `ReadWriteOnce(RWO)` PVC를 붙이면 다른 노드에 뜬 Pod가 `Multi-Attach error`로 멈추므로, 다중 레플리카 공유는 `RWX`를 쓰고 인스턴스별 독립 상태는 `StatefulSet`을 선택해야 합니다.",
      whyItExists:
        "CKAD와 실무에서 `Deployment` 레플리카를 2개로 늘렸을 때 새 Pod가 `ContainerCreating`에서 `Multi-Attach error for volume`으로 막히는 사례가 매우 흔합니다. 워크로드 특성과 AccessMode 조합을 미리 구분하면 배포 장애를 피할 수 있습니다.",
      howItWorks: [
        "단일 레플리카 Stateful 앱 또는 동일 노드 제약: `RWO` 블록 스토리지는 한 번에 한 워커 노드에만 Attach 됩니다. `Deployment` `replicas: 1`이라도 `RollingUpdate` 중 새 Pod가 다른 노드에 뜨면 기존 Pod가 종료될 때까지 볼륨을 넘겨받지 못해 교착이 발생할 수 있습니다(`strategy: Recreate` 필요).",
        "여러 Pod가 같은 파일을 공유해야 할 때: 정적 업로드 파일·공유 캐시처럼 모든 Pod가 같은 볼륨을 동시에 읽고 써야 하면 `ReadWriteMany(RWX)` 스토리지(NFS 등)를 사용하는 `Deployment`를 구성합니다.",
        "각 Pod가 독립적인 상태/샤드를 가질 때: DB 레플리카·분산 큐는 반드시 `StatefulSet` + `volumeClaimTemplates`(`RWO` 가능)를 사용해 각 Pod가 독립 PV를 갖게 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "strategy.type: Recreate",
          role: "Deployment가 RWO 볼륨을 쓸 때 구버전 Pod를 먼저 내려 볼륨 잠금 충돌 방지",
          example: "strategy: { type: Recreate }",
        },
        {
          name: "ReadWriteMany (RWX)",
          role: "여러 노드에 퍼진 Deployment Pod들이 동일 PVC를 공유할 때 필수인 접근 모드",
          example: "accessModes: [ReadWriteMany]",
        },
      ],
      mentalModel:
        "USB 외장하드(`RWO`)는 한 번에 컴퓨터 1대(Node)에만 꽂을 수 있습니다. 여러 컴퓨터가 동시에 파일을 쓰려면 NAS(`RWX`)를 쓰거나, 각 컴퓨터마다 자기만의 외장하드(`StatefulSet`)를 하나씩 지급해야 합니다.",
    },
  ],
  architectureDiagram: `  [Pattern A: subPath & readOnly]
  ConfigMap (app.conf, extra.txt)
     |  subPath: app.conf, readOnly: true
     v
  Pod:/etc/nginx/conf.d/
     +-- default.conf  (이미지 원본 파일 그대로 보존!)
     +-- app.conf      (ConfigMap에서 단일 파일만 주입)

  [Pattern B: StatefulSet + volumeClaimTemplates]
  Headless Service (clusterIP: None, name: db-svc)
     |
     +-- web-0 (DNS: web-0.db-svc...) ---> PVC: data-web-0 ---> PV-0
     +-- web-1 (DNS: web-1.db-svc...) ---> PVC: data-web-1 ---> PV-1`,
  coreConcepts: [
    {
      title: "1. `subPath`로 기존 파일 보존 + `readOnly: true` 적용",
      summary:
        "특정 설정 파일 1개만 덮어쓰거나 공용 PVC의 하위 폴더만 노출할 때 `subPath`를 사용합니다.",
      bullets: [
        "`mountPath: /etc/nginx/conf.d/custom.conf`와 `subPath: custom.conf`를 함께 써야 디렉터리 전체가 가려지지 않습니다.",
        "읽기만 해야 하는 컨테이너에는 `readOnly: true`를 명시해 의도치 않은 파일 쓰기를 커널 레벨에서 차단합니다.",
        "단, `subPath`로 마운트한 ConfigMap/Secret은 값 변경 시 자동 동기화되지 않으므로 Pod 재시작이 필요합니다.",
      ],
    },
    {
      title: "2. StatefulSet 네이밍 규칙과 Headless Service",
      summary:
        "`StatefulSet`은 고정된 이름·네트워크 ID·개별 PVC를 조합해 상태 저장 워크로드를 안정적으로 운영합니다.",
      bullets: [
        "`spec.serviceName`에는 반드시 `spec.clusterIP: None`으로 정의한 Headless Service 이름을 연결해야 개별 Pod DNS가 동작합니다.",
        "자동 생성되는 PVC 이름은 `<volumeClaimTemplates.metadata.name>-<statefulset.metadata.name>-<ordinal>` 형식입니다(예: `data-web-0`).",
      ],
    },
    {
      title: "3. StatefulSet 스케일링/삭제 후 잔존 PVC 관리",
      summary:
        "StatefulSet은 데이터 보호를 우선하므로 `replicas` 축소 시 PVC를 자동으로 지우지 않습니다.",
      bullets: [
        "다시 스케일 업하면 새 `web-1`은 남아 있던 `data-web-1` PVC를 그대로 재사용합니다.",
        "더 이상 필요 없는 볼륨을 정리할 때는 StatefulSet 삭제 후 `kubectl delete pvc`로 잔여 PVC를 별도 정리해야 합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "subpath-readonly-pod",
      title: "subPath 단일 파일 주입 및 readOnly 마운트 YAML",
      description:
        "기존 `/etc/nginx/conf.d` 디렉터리를 지우지 않고 `custom.conf` 파일 1개만 읽기 전용으로 끼워 넣는 예제입니다.",
      language: "yaml",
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
        "각 Pod(`web-0`, `web-1`)마다 1Gi 전용 PVC(`www-web-0`, `www-web-1`)와 개별 DNS 이름을 생성하는 최소 구성입니다.",
      language: "yaml",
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
        "각 Pod에 전용 PVC가 순서대로 바인딩됐는지와 Pod별 DNS 이름이 해석되는지 확인합니다.",
      language: "bash",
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
      trap: "단일 파일 ConfigMap을 마운트할 때 `subPath`를 빼먹어 `/etc/nginx/conf.d` 안의 기본 파일들이 전부 사라짐",
      reason:
        "`subPath` 없이 디렉터리에 마운트하면 Linux 마운트 규칙에 의해 이미지에 있던 기존 디렉터리 내용이 완전히 가려집니다.",
      fix: "기존 파일을 유지한 채 특정 파일 하나만 추가·교체하려면 `mountPath`에 파일명까지 적고 `subPath: <key>`를 함께 지정하세요.",
    },
    {
      trap: "`subPath`로 마운트한 ConfigMap을 수정하고 Pod 내부 파일이 바뀌기를 계속 기다림",
      reason:
        "kubelet의 ConfigMap/Secret 자동 업데이트 동기화는 `subPath` 마운트 대상에는 적용되지 않습니다.",
      fix: "수정한 값을 반영하려면 Pod를 롤링 재시작하거나, 자동 리로드가 필요하면 디렉터리 단위 마운트를 사용하세요.",
    },
    {
      trap: "StatefulSet을 삭제하거나 `replicas: 0`으로 줄였으니 PVC도 자동으로 지워졌을 것이라 생각함",
      reason:
        "StatefulSet은 데이터 손실 방지를 위해 기본 정책상 축소·삭제 시 `volumeClaimTemplates`로 만든 PVC를 보존합니다.",
      fix: "스토리지 비용 정리나 클린업이 필요할 때는 `kubectl get pvc`로 잔존 PVC를 확인해 직접 삭제하거나 `persistentVolumeClaimRetentionPolicy`를 설정하세요.",
    },
  ],
  watchChecklist: [
    "볼륨 마운트 시 기존 디렉터리 파일을 덮어쓰지 않고 단일 파일만 주입하는 `subPath` 문법을 작성할 수 있다.",
    "`subPath` 마운트 시 ConfigMap/Secret 변경 사항이 자동 갱신되지 않는다는 제약을 설명할 수 있다.",
    "`readOnly: true`가 `volumes`가 아니라 `containers[*].volumeMounts`에 위치함을 안다.",
    "StatefulSet의 `serviceName`(Headless Service)과 `volumeClaimTemplates`가 만드는 PVC 네이밍 규칙(`template-sts-ordinal`)을 이해한다.",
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
