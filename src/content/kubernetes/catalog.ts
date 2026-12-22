import type { K8sSection, K8sTopicCatalogItem } from "./types";

export const K8S_SECTIONS: readonly K8sSection[] = [
  {
    id: "core-concepts",
    order: 1,
    title: "Core Concepts",
    subtitle: "클러스터 아키텍처 · Pod · Deployment · Namespace",
    ckadWeight: "공통 기반 (Design 20% · Deployment 20%)",
    description:
      "Control Plane과 Worker Node의 역할 분담, 최소 배포 단위인 Pod, 선언형 컨트롤러(ReplicaSet · Deployment), 논리적 격리 단위인 Namespace와 클러스터 DNS 구조를 먼저 머릿속에 고정합니다.",
  },
  {
    id: "configuration",
    order: 2,
    title: "Configuration & Images",
    subtitle: "명령어/인자 · ConfigMap · Secret · 리소스 제약 · 이미지 빌드",
    ckadWeight: "Env, Config & Security (25%)",
    description:
      "컨테이너 실행 진입점(command/args), 환경변수와 볼륨 기반 설정 주입, CPU/Memory requests·limits, ResourceQuota/LimitRange, 컨테이너 이미지 빌드 및 imagePullPolicy를 정리합니다.",
  },
  {
    id: "multi-container-pods",
    order: 3,
    title: "Multi-Container Pods",
    subtitle: "Init Container · Sidecar · Adapter · Ambassador",
    ckadWeight: "Application Design & Build (20%)",
    description:
      "단일 Pod 안에서 네트워크 네임스페이스와 볼륨을 공유하는 멀티 컨테이너 패턴을 다루며, Init Container와 네이티브 Sidecar(restartPolicy: Always)의 기동 순서를 비교합니다.",
  },
  {
    id: "observability",
    order: 4,
    title: "Observability & Debugging",
    subtitle: "Probe · 로그/메트릭 · 이벤트 · 장애 진단",
    ckadWeight: "Application Observability & Maintenance (15%)",
    description:
      "Readiness/Liveness/Startup Probe로 트래픽 유입과 재시작 조건을 제어하고, kubectl logs·events·top·debug를 활용해 애플리케이션 장애 원인을 빠르게 좁힙니다.",
  },
  {
    id: "pod-design",
    order: 5,
    title: "Pod Design & Scheduling",
    subtitle: "Labels · 배포 전략 · Job/CronJob · 스케줄링 제약",
    ckadWeight: "Design (20%) · Deployment (20%)",
    description:
      "Label Selector 기반 객체 연결, Rolling/Blue-Green/Canary 배포 전략, 배치 워크로드(Job/CronJob), Taint/Toleration 및 Affinity 기반 노드 배치 제약을 익힙니다.",
  },
  {
    id: "services-networking",
    order: 6,
    title: "Services & Networking",
    subtitle: "Service 타입 · Ingress · NetworkPolicy · CoreDNS",
    ckadWeight: "Services & Networking (20%)",
    description:
      "ClusterIP/NodePort/LoadBalancer와 Endpoints 연결 원리, Ingress HTTP 라우팅 및 TLS, NetworkPolicy의 Ingress/Egress 화이트리스트 규칙과 DNS 검증법을 다룹니다.",
  },
  {
    id: "state-persistence",
    order: 7,
    title: "State Persistence",
    subtitle: "Volume · PV/PVC · StorageClass · 동적 프로비저닝",
    ckadWeight: "Application Design & Build (20%)",
    description:
      "컨테이너 재시작에도 유지되는 볼륨 계층(emptyDir, hostPath, PV/PVC)의 바인딩 조건과 AccessModes, StorageClass 동적 프로비저닝 및 ReclaimPolicy 차이를 정리합니다.",
  },
  {
    id: "security-rbac",
    order: 8,
    title: "Security & RBAC",
    subtitle: "ServiceAccount · Role/RoleBinding · SecurityContext",
    ckadWeight: "Env, Config & Security (25%)",
    description:
      "Pod 단위 자격 증명인 ServiceAccount, 최소 권한 RBAC(Role/ClusterRole/Binding)와 `auth can-i` 검증, SecurityContext 및 Linux Capabilities 제한을 학습합니다.",
  },
  {
    id: "crd-helm-kustomize",
    order: 9,
    title: "CRD, Helm & Kustomize",
    subtitle: "확장 API · Operator · 패키지 배포 · Overlay 패치",
    ckadWeight: "Deployment (20%) · Config (25%)",
    description:
      "CRD/Custom Resource 조회와 Operator 패턴, Helm Chart 설치·values 오버라이드·롤백, Kustomize Base/Overlay 기반 선언형 매니페스트 관리를 비교합니다.",
  },
  {
    id: "exam-strategy",
    order: 10,
    title: "CKAD Exam Strategy",
    subtitle: "컨텍스트 전환 · 공식 문서 탐색 · 120분 시간 배분",
    ckadWeight: "실전 운영 · 5개 도메인 통합",
    description:
      "멀티 클러스터 환경에서의 안전한 컨텍스트 전환, 허용된 공식 문서 빠른 탐색 루트, Shell alias와 Vim 들여쓰기 설정, 제출 전 상태 검증 체크리스트를 정리합니다.",
  },
];

export const K8S_TOPIC_CATALOG: readonly K8sTopicCatalogItem[] = [
  // Section 1: Core Concepts (3 topics)
  {
    slug: "core-concepts-cluster-and-pods",
    sectionId: "core-concepts",
    orderInSection: 1,
    title: "클러스터 아키텍처와 Pod 핵심 원리",
    summary:
      "Control Plane(kube-apiserver·etcd·scheduler·controller-manager)과 Worker Node(kubelet·kube-proxy·container runtime)의 요청 흐름, `--dry-run=client -o yaml` 생성, CrashLoopBackOff·ImagePullBackOff 즉시 진단 루틴을 다룹니다.",
    status: "published",
    estimatedMinutes: 10,
    keywords: [
      "Control Plane",
      "kube-apiserver",
      "etcd",
      "kubelet",
      "Pod",
      "dry-run",
      "CrashLoopBackOff",
    ],
  },
  {
    slug: "core-concepts-deployments-and-namespaces",
    sectionId: "core-concepts",
    orderInSection: 2,
    title: "ReplicaSet · Deployment · Namespace 핵심 정리",
    summary:
      "`selector.matchLabels`와 `template.metadata.labels` 매칭 규칙, Deployment rollout 상태 확인 및 undo 롤백, 명령형·선언형 조합 워크플로, Namespace 격리와 DNS FQDN(`svc.ns.svc.cluster.local`) 체계를 정리합니다.",
    status: "published",
    estimatedMinutes: 12,
    keywords: [
      "ReplicaSet",
      "Deployment",
      "matchLabels",
      "rollout",
      "Namespace",
      "CoreDNS",
      "FQDN",
    ],
  },
  {
    slug: "core-concepts-imperative-and-yaml-workflow",
    sectionId: "core-concepts",
    orderInSection: 3,
    title: "명령형 생성 · YAML 편집 · kubectl explain 고속 워크플로",
    summary:
      "시험 환경에서 문서를 열지 않고도 `kubectl explain --recursive`, JSONPath 필터, `apply`와 `replace --force`를 구분해 빠르게 매니페스트를 완성하는 루틴을 다룹니다.",
    status: "published",
    estimatedMinutes: 8,
    keywords: ["kubectl explain", "JSONPath", "replace --force", "imperative"],
  },

  // Section 2: Configuration & Images (4 topics)
  {
    slug: "configuration-commands-args-and-env",
    sectionId: "configuration",
    orderInSection: 1,
    title: "Container command/args와 환경변수 오버라이드",
    summary:
      "Dockerfile의 ENTRYPOINT/CMD가 Pod 스펙의 `command`/`args`와 어떻게 대응·덮어쓰기 되는지 4가지 조합으로 비교합니다.",
    status: "published",
    estimatedMinutes: 10,
    keywords: ["command", "args", "ENTRYPOINT", "CMD", "env"],
  },
  {
    slug: "configuration-configmaps-and-secrets",
    sectionId: "configuration",
    orderInSection: 2,
    title: "ConfigMap · Secret 주입 (env · envFrom · Volume 마운트)",
    summary:
      "평문 설정과 민감 데이터를 Pod에 주입하는 세 가지 경로와 base64 인코딩, 파일 권한(`defaultMode`), 갱신 반영 차이를 정리합니다.",
    status: "published",
    estimatedMinutes: 12,
    keywords: ["ConfigMap", "Secret", "envFrom", "volumeMount", "base64"],
  },
  {
    slug: "configuration-resources-and-quotas",
    sectionId: "configuration",
    orderInSection: 3,
    title: "Requests · Limits · ResourceQuota · LimitRange",
    summary:
      "QoS 클래스(Guaranteed/Burstable/BestEffort), OOMKilled 원인, Namespace 단위 쿼터 충돌을 예방하는 기본값 설계를 다룹니다.",
    status: "published",
    estimatedMinutes: 10,
    keywords: ["requests", "limits", "OOMKilled", "ResourceQuota", "LimitRange"],
  },
  {
    slug: "configuration-docker-images-and-build",
    sectionId: "configuration",
    orderInSection: 4,
    title: "컨테이너 이미지 빌드 · 태그 · imagePullPolicy",
    summary:
      "CKAD 출제 범위의 컨테이너 이미지 빌드·아카이브(save/load), 멀티 스테이지 경량화, `Always`/`IfNotPresent`/`Never` 동작 차이를 정리합니다.",
    status: "published",
    estimatedMinutes: 9,
    keywords: ["Docker", "Podman", "imagePullPolicy", "multi-stage", "tag"],
  },

  // Section 3: Multi-Container Pods (3 topics)
  {
    slug: "multi-container-shared-network-and-volumes",
    sectionId: "multi-container-pods",
    orderInSection: 1,
    title: "공유 네트워크 네임스페이스와 emptyDir 볼륨 통신",
    summary:
      "동일 Pod 내 컨테이너가 `localhost`와 `emptyDir` 마운트로 데이터를 주고받는 원리와 포트 충돌 방지 규칙을 확인합니다.",
    status: "published",
    estimatedMinutes: 8,
    keywords: ["Multi-Container", "localhost", "emptyDir", "shared volume"],
  },
  {
    slug: "multi-container-init-containers",
    sectionId: "multi-container-pods",
    orderInSection: 2,
    title: "Init Container 실행 순서와 의존성 대기 패턴",
    summary:
      "앱 컨테이너 기동 전 순차 실행되는 Init Container의 완료 조건, 실패 시 재시도 동작, 리소스 합산 계산(max vs sum)을 다룹니다.",
    status: "published",
    estimatedMinutes: 9,
    keywords: ["initContainers", "sequential", "startup dependency", "emptyDir"],
  },
  {
    slug: "multi-container-sidecar-adapter-ambassador",
    sectionId: "multi-container-pods",
    orderInSection: 3,
    title: "Sidecar · Adapter · Ambassador 패턴과 네이티브 Sidecar",
    summary:
      "로그 수집·포맷 변환·프록시 패턴을 구분하고, Kubernetes 네이티브 Sidecar(`initContainers` + `restartPolicy: Always`)가 종료 순서를 개선하는 방식을 정리합니다.",
    status: "published",
    estimatedMinutes: 10,
    keywords: ["Sidecar", "Adapter", "Ambassador", "native sidecar"],
  },

  // Section 4: Observability & Debugging (3 topics)
  {
    slug: "observability-probes-and-lifecycle",
    sectionId: "observability",
    orderInSection: 1,
    title: "Readiness · Liveness · Startup Probe 설계와 장애 복구",
    summary:
      "트래픽 분리(Readiness)와 컨테이너 재시작(Liveness), 느린 초기화 보호(Startup)의 역할과 `initialDelaySeconds`/`failureThreshold` 튜닝 기준을 정리합니다.",
    status: "published",
    estimatedMinutes: 11,
    keywords: ["readinessProbe", "livenessProbe", "startupProbe", "httpGet"],
  },
  {
    slug: "observability-logs-and-metrics",
    sectionId: "observability",
    orderInSection: 2,
    title: "kubectl logs · events · top 기반 모니터링",
    summary:
      "멀티 컨테이너 `-c`, 이전 크래시 로그 `-p`, 라벨 셀렉터 스트리밍, 시간순 이벤트 정렬, metrics-server 기반 `kubectl top` 사용법을 익힙니다.",
    status: "published",
    estimatedMinutes: 8,
    keywords: ["kubectl logs", "events", "kubectl top", "metrics-server"],
  },
  {
    slug: "observability-debugging-and-ephemeral",
    sectionId: "observability",
    orderInSection: 3,
    title: "CrashLoopBackOff · Pending · kubectl debug 장애 진단",
    summary:
      "Distroless/경량 이미지에서 쉘이 없을 때 임시 디버그 컨테이너를 붙이는 방법과 단계별 트러블슈팅 플로우차트를 정리합니다.",
    status: "published",
    estimatedMinutes: 10,
    keywords: ["kubectl debug", "ephemeral", "Pending", "CrashLoopBackOff"],
  },

  // Section 5: Pod Design & Scheduling (4 topics)
  {
    slug: "pod-design-labels-selectors-annotations",
    sectionId: "pod-design",
    orderInSection: 1,
    title: "Labels · Selectors · Annotations 쿼리와 객체 필터링",
    summary:
      "`-l` 등치/집합 셀렉터로 수십 개 리소스 중 대상만 정확히 추출하고, 메타데이터 기록용 Annotation과 식별용 Label을 구분합니다.",
    status: "published",
    estimatedMinutes: 8,
    keywords: ["labels", "selector", "annotations", "matchExpressions"],
  },
  {
    slug: "pod-design-rolling-blue-green-canary",
    sectionId: "pod-design",
    orderInSection: 2,
    title: "Rolling Update · Recreate · Blue/Green · Canary 전략",
    summary:
      "Service 셀렉터 전환 기반 Blue/Green과 Replica 비율 기반 Canary 구성을 실습 관점에서 비교합니다.",
    status: "published",
    estimatedMinutes: 11,
    keywords: ["RollingUpdate", "Recreate", "Blue/Green", "Canary"],
  },
  {
    slug: "pod-design-jobs-and-cronjobs",
    sectionId: "pod-design",
    orderInSection: 3,
    title: "Job(completions/parallelism/backoffLimit) · CronJob 스케줄링",
    summary:
      "1회성 배치와 주기 실행 워크로드의 `restartPolicy: Never/OnFailure`, `activeDeadlineSeconds`, `concurrencyPolicy`, 히스토리 제한 설정을 정리합니다.",
    status: "published",
    estimatedMinutes: 11,
    keywords: ["Job", "CronJob", "completions", "parallelism", "backoffLimit"],
  },
  {
    slug: "pod-design-scheduling-constraints",
    sectionId: "pod-design",
    orderInSection: 4,
    title: "NodeSelector · Taints/Tolerations · Node/Pod Affinity",
    summary:
      "노드의 밀어내기(Taint/Toleration)와 Pod의 끌어당기기(Affinity)가 함께 작동할 때의 스케줄링 판정 규칙을 명확히 구분합니다.",
    status: "published",
    estimatedMinutes: 12,
    keywords: ["taint", "toleration", "nodeSelector", "affinity"],
  },

  // Section 6: Services & Networking (4 topics)
  {
    slug: "services-networking-service-types",
    sectionId: "services-networking",
    orderInSection: 1,
    title: "ClusterIP · NodePort · LoadBalancer와 Endpoints 연결 구조",
    summary:
      "`port`, `targetPort`, `nodePort`의 방향성과 Service 셀렉터가 EndpointSlice/Endpoints를 자동 생성하는 연결 구조를 정리합니다.",
    status: "published",
    estimatedMinutes: 10,
    keywords: ["ClusterIP", "NodePort", "LoadBalancer", "EndpointSlice"],
  },
  {
    slug: "services-networking-ingress-routing",
    sectionId: "services-networking",
    orderInSection: 2,
    title: "Ingress Host/Path 라우팅 · Rewrite · TLS 설정",
    summary:
      "`ingressClassName`, `pathType`(`Prefix`/`Exact`), 호스트 기반 라우팅, Ingress Controller 어노테이션과 TLS Secret 연결 방식을 다룹니다.",
    status: "published",
    estimatedMinutes: 11,
    keywords: ["Ingress", "pathType", "ingressClassName", "rewrite-target", "TLS"],
  },
  {
    slug: "services-networking-network-policies",
    sectionId: "services-networking",
    orderInSection: 3,
    title: "NetworkPolicy Ingress/Egress 격리와 AND/OR 셀렉터 규칙",
    summary:
      "CKAD 최고 빈출 함정인 YAML 대시(`-`) 유무에 따른 AND/OR 평가 차이, Default Deny 정책, Egress DNS(UDP/TCP 53) 허용 패턴을 집중 정리합니다.",
    status: "published",
    estimatedMinutes: 13,
    keywords: ["NetworkPolicy", "Ingress", "Egress", "podSelector", "namespaceSelector"],
  },
  {
    slug: "services-networking-dns-and-troubleshooting",
    sectionId: "services-networking",
    orderInSection: 4,
    title: "CoreDNS 구조와 서비스 연결 장애 빠른 검증법",
    summary:
      "Endpoints 비어있음, targetPort 불일치, NetworkPolicy 차단, DNS 해석 실패를 4단계 임시 Pod 테스트로 판별합니다.",
    status: "published",
    estimatedMinutes: 9,
    keywords: ["CoreDNS", "nslookup", "Endpoints", "net-debug"],
  },

  // Section 7: State Persistence (3 topics)
  {
    slug: "state-persistence-volumes-and-pv-pvc",
    sectionId: "state-persistence",
    orderInSection: 1,
    title: "PV · PVC 바인딩 생명주기와 AccessModes",
    summary:
      "Capacity, AccessModes(`RWO`/`ROX`/`RWX`), VolumeMode, StorageClass 이름이 일치해야 Bound 되는 조건과 Pod 마운트 시 `claimName` 연결을 다룹니다.",
    status: "published",
    estimatedMinutes: 10,
    keywords: ["PersistentVolume", "PersistentVolumeClaim", "RWO", "RWX", "Bound"],
  },
  {
    slug: "state-persistence-storageclass-dynamic",
    sectionId: "state-persistence",
    orderInSection: 2,
    title: "StorageClass 동적 프로비저닝과 ReclaimPolicy",
    summary:
      "`WaitForFirstConsumer` 바인딩 모드와 `Delete`/`Retain` 회수 정책, 기본 StorageClass 변경 주의점을 정리합니다.",
    status: "published",
    estimatedMinutes: 9,
    keywords: ["StorageClass", "WaitForFirstConsumer", "ReclaimPolicy", "Retain"],
  },
  {
    slug: "state-persistence-stateful-patterns",
    sectionId: "state-persistence",
    orderInSection: 3,
    title: "subPath 마운트 · ReadOnly · StatefulSet 볼륨 개요",
    summary:
      "기존 디렉터리 덮어쓰기를 피하는 `subPath`, 읽기 전용 마운트, `volumeClaimTemplates`를 통한 Pod별 독립 볼륨 구조를 개괄합니다.",
    status: "published",
    estimatedMinutes: 9,
    keywords: ["subPath", "readOnly", "StatefulSet", "volumeClaimTemplates"],
  },

  // Section 8: Security & RBAC (3 topics)
  {
    slug: "security-rbac-service-accounts",
    sectionId: "security-rbac",
    orderInSection: 1,
    title: "ServiceAccount · 토큰 마운트 제어 · Pod 자격 증명",
    summary:
      "`serviceAccountName` 할당, `automountServiceAccountToken: false` 보안 기본값, `kubectl create token` 기반 단기 토큰 발급을 정리합니다.",
    status: "published",
    estimatedMinutes: 9,
    keywords: ["ServiceAccount", "automountServiceAccountToken", "TokenRequest"],
  },
  {
    slug: "security-rbac-roles-and-bindings",
    sectionId: "security-rbac",
    orderInSection: 2,
    title: "Role · ClusterRole · RoleBinding · auth can-i 검증",
    summary:
      "`apiGroups`, `resources`, `verbs` 조합 규칙과 `RoleBinding`이 `ClusterRole`을 참조할 때의 네임스페이스 스코프 제한을 명확히 구분합니다.",
    status: "published",
    estimatedMinutes: 11,
    keywords: ["Role", "ClusterRole", "RoleBinding", "auth can-i"],
  },
  {
    slug: "security-rbac-security-context-and-admission",
    sectionId: "security-rbac",
    orderInSection: 3,
    title: "SecurityContext(runAsNonRoot/capabilities)와 Pod Security Standards",
    summary:
      "Pod 레벨과 Container 레벨 SecurityContext 우선순위, `allowPrivilegeEscalation: false`, `NET_ADMIN` 추가·제거, Baseline/Restricted 기준을 정리합니다.",
    status: "published",
    estimatedMinutes: 11,
    keywords: ["SecurityContext", "runAsUser", "runAsNonRoot", "capabilities"],
  },

  // Section 9: CRD, Helm & Kustomize (3 topics)
  {
    slug: "crd-helm-kustomize-crd-and-operators",
    sectionId: "crd-helm-kustomize",
    orderInSection: 1,
    title: "CustomResourceDefinition(CRD) 조회와 Operator 패턴 이해",
    summary:
      "클러스터에 등록된 CRD와 커스텀 리소스 조회(`kubectl get crd`, `kubectl explain`), 제어 루프 기반 Operator의 기본 동작 구조를 익힙니다.",
    status: "published",
    estimatedMinutes: 8,
    keywords: ["CRD", "CustomResource", "Operator", "api-resources"],
  },
  {
    slug: "crd-helm-kustomize-helm-lifecycle",
    sectionId: "crd-helm-kustomize",
    orderInSection: 2,
    title: "Helm Chart 설치 · values.yaml 오버라이드 · 업그레이드/롤백",
    summary:
      "`helm repo add/update`, `search`, `install`, `upgrade -f`, `template`, `list -A`, `uninstall` 등 실전 필수 라이프사이클 명령을 정리합니다.",
    status: "published",
    estimatedMinutes: 10,
    keywords: ["Helm", "values.yaml", "upgrade", "rollback", "helm template"],
  },
  {
    slug: "crd-helm-kustomize-kustomize-overlays",
    sectionId: "crd-helm-kustomize",
    orderInSection: 3,
    title: "Kustomize Base/Overlay와 kubectl apply -k 패치 관리",
    summary:
      "템플릿 없이 `kustomization.yaml`의 `resources`, `namePrefix`, `commonLabels`, `patches`로 환경별 매니페스트를 합성하는 구조를 익힙니다.",
    status: "published",
    estimatedMinutes: 9,
    keywords: ["Kustomize", "overlay", "patches", "kubectl apply -k"],
  },

  // Section 10: CKAD Exam Strategy (3 topics)
  {
    slug: "exam-strategy-context-and-shell-speed",
    sectionId: "exam-strategy",
    orderInSection: 1,
    title: "컨텍스트 전환(use-context)과 Shell Alias · Vim 최적화",
    summary:
      "매 문항 첫 줄의 `kubectl config use-context` 실수 방지 습관과 `do='--dry-run=client -o yaml'`, Vim 2칸 들여쓰기 설정을 정리합니다.",
    status: "published",
    estimatedMinutes: 7,
    keywords: ["use-context", "alias", "vimrc", "kubectl speed"],
  },
  {
    slug: "exam-strategy-docs-navigation-and-time",
    sectionId: "exam-strategy",
    orderInSection: 2,
    title: "허용 공식 문서 검색 루트와 120분 시간 배분 전략",
    summary:
      "허용 도메인(`kubernetes.io/docs`)에서 원하는 YAML 템플릿을 10초 내로 찾는 키워드 규칙과 가중치 기반 문제 풀이 우선순위를 다룹니다.",
    status: "published",
    estimatedMinutes: 8,
    keywords: ["kubernetes.io/docs", "time management", "flagging"],
  },
  {
    slug: "exam-strategy-mock-checklist-and-verification",
    sectionId: "exam-strategy",
    orderInSection: 3,
    title: "모의 실전 시나리오 점검과 제출 전 리소스 검증 루틴",
    summary:
      "저장된 파일 경로·리소스 이름·네임스페이스·Running 상태를 마지막 10분에 전수 검증해 억울한 감점을 막는 마감 루틴입니다.",
    status: "published",
    estimatedMinutes: 8,
    keywords: ["verification", "namespace check", "mock exam", "CKAD"],
  },
];
