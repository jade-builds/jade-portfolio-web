import type { K8sTopicDetail } from "../types";

export const CORE_CONCEPTS_DEPLOYMENTS_AND_NAMESPACES: K8sTopicDetail = {
  slug: "core-concepts-deployments-and-namespaces",
  sectionId: "core-concepts",
  title: "ReplicaSet · Deployment · Namespace 핵심 정리",
  subtitle:
    "선언형 롤아웃·롤백을 담당하는 컨트롤러 계층과 팀·환경을 격리하는 Namespace 및 클러스터 내부 DNS(FQDN) 규칙",
  updatedAt: "2026-12-22",
  estimatedMinutes: 12,
  preWatchSummary:
    "실제 서비스에서는 단일 Pod를 직접 띄우지 않고 거의 항상 `Deployment`를 사용합니다. `Deployment`는 원하는 상태와 배포 이력(Revision)을 관리하고, 실제 Pod 개수를 유지하는 일은 하위 `ReplicaSet`에 위임합니다. 여기서 가장 중요한 연결 고리는 `spec.selector.matchLabels`와 `spec.template.metadata.labels`입니다. 셀렉터의 모든 라벨이 Pod 템플릿에 포함되지 않으면 API 서버가 생성 자체를 거부합니다. 또한 여러 팀과 환경(dev/prod)이 한 클러스터를 공유할 때는 `Namespace`로 이름 공간·권한·쿼터를 분리하며, 다른 네임스페이스의 Service를 부를 때는 반드시 `<svc>.<ns>.svc.cluster.local` FQDN(또는 `<svc>.<ns>`)을 사용한다는 점만 먼저 기억하세요.",
  deepDiveConcepts: [
    {
      id: "replicaset-vs-deployment-selector",
      term: "ReplicaSet vs Deployment 내부 조정 루프 & `selector.matchLabels` 불변성",
      englishTerm: "Controller Delegation · Immutable Label Selector",
      oneLineDef:
        "`Deployment`는 배포 버전(Revision)과 롤아웃 전략을 관리하는 상위 컨트롤러로서 Pod 개수 유지를 하위 `ReplicaSet`에 위임하며, 둘의 소유 경계는 `apps/v1`에서 필수·불변인 `spec.selector.matchLabels`로 잠깁니다.",
      whyItExists:
        "`ReplicaSet` 단독으로는 Pod 수 유지(Self-Healing)만 수행하므로 이미지 버전을 바꿔도 이미 떠 있는 Pod는 갱신되지 않습니다. 또한 `selector`를 생략하거나 생성 후 바꿀 수 있으면 여러 컨트롤러가 같은 Pod를 서로 탈취하거나 기존 Pod가 영구 고아(orphan)로 방치되므로, API 서버가 생성 시점에 일치 검증과 불변성 제약을 강제합니다.",
      howItWorks: [
        "Deployment → ReplicaSet 위임: 사용자가 Deployment를 생성/수정하면 Deployment Controller는 `.spec.template`의 해시를 계산해 `pod-template-hash` 라벨을 부여하고, 해당 버전 전용 `ReplicaSet`을 생성하거나 기존 리비전의 `ReplicaSet`을 선택합니다.",
        "ReplicaSet의 개수 수렴 루프: 각 `ReplicaSet` Controller는 `spec.selector`와 일치하는 Pod 개수를 Watch하다가 부족하면 `spec.template`으로 새 Pod를 만들고, 초과하면 여유 Pod를 종료해 항상 목표 `replicas`를 맞춥니다.",
        "소유권 체인 (`metadata.ownerReferences`): 생성된 Pod의 `ownerReferences`는 `ReplicaSet`을, `ReplicaSet`은 `Deployment`를 가리킵니다. 따라서 Deployment 관리 하의 Pod를 수동 `delete` 해도 ReplicaSet이 즉시 동일 스펙의 Pod를 재생성합니다.",
        "부분집합 일치 검증: `apps/v1` API 서버 검증기는 `spec.selector.matchLabels`(및 `matchExpressions`)의 모든 조건이 `spec.template.metadata.labels`에 매칭되는지 확인합니다. 템플릿에 추가 라벨(`version: v2`)이 있는 것은 괜찮지만, 셀렉터의 라벨 하나라도 빠지면 생성 자체가 거부됩니다.",
        "생성 후 `spec.selector` 불변성: Deployment와 ReplicaSet이 생성된 뒤에는 `spec.selector`를 수정할 수 없습니다(`field is immutable`). 셀렉터 체계를 바꿔야 하면 새 이름으로 Deployment를 생성해 전환해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.selector.matchLabels",
          role: "컨트롤러가 관리 대상 Pod를 식별하는 필수·불변 키-값 조건",
          example: "app: web-api",
        },
        {
          name: "spec.template.metadata.labels",
          role: "새 Pod에 찍힐 라벨 (`selector.matchLabels`의 모든 쌍을 반드시 포함)",
          example: "app: web-api, version: \"1.27\"",
        },
        {
          name: "metadata.ownerReferences",
          role: "하위 객체가 상위 컨트롤러를 가리키는 소유 관계 메타데이터 (가비지 컬렉션 기준)",
          example: "kind: ReplicaSet / controller: true",
        },
        {
          name: "pod-template-hash",
          role: "Deployment가 구버전·신버전 ReplicaSet과 Pod 충돌을 피하려고 자동 추가하는 라벨",
          example: "pod-template-hash: 6d4f8c9b7",
        },
        {
          name: "spec.selector.matchExpressions",
          role: "`In`, `NotIn`, `Exists`, `DoesNotExist` 연산자를 지원하는 확장 셀렉터",
          example: "{ key: env, operator: In, values: [prod] }",
        },
      ],
      comparison: {
        title: "ReplicaSet vs Deployment 핵심 차이",
        headers: ["비교 항목", "ReplicaSet", "Deployment"],
        rows: [
          [
            "핵심 역할",
            "지정된 Pod 개수(`replicas`) 상시 유지",
            "선언형 롤아웃·롤백·버전 이력 오케스트레이션",
          ],
          [
            "이미지 / 템플릿 수정 시",
            "기존 Pod는 유지되고 새로 생성되는 Pod에만 반영",
            "새 ReplicaSet을 생성해 전략에 따라 점진 교체",
          ],
          [
            "Revision / Rollback",
            "지원하지 않음",
            "구버전 ReplicaSet 보관 및 `rollout undo` 지원",
          ],
          [
            "실무 / CKAD 권장",
            "직접 생성 비권장 (Deployment가 자동 관리)",
            "Stateless 워크로드 배포의 표준 컨트롤러",
          ],
        ],
      },
      mentalModel:
        "`Deployment`는 '버전과 교체 일정을 지휘하는 총괄 감독관', `ReplicaSet`은 '특정 버전 배우가 항상 N명 무대에 서 있도록 채우는 현장 매니저'입니다. 어떤 배우가 자기 팀인지 구분하는 이름표 규칙(`selector.matchLabels`)은 개막 후 절대 바꿀 수 없는 계약 조항입니다.",
    },
    {
      id: "rolling-update-and-rollback",
      term: "RollingUpdate (`maxSurge` / `maxUnavailable`)와 Revision Rollback",
      englishTerm: "RollingUpdate Math · minReadySeconds · Rollout Undo",
      oneLineDef:
        "`RollingUpdate`는 `maxSurge`(올림)와 `maxUnavailable`(내림)로 동시 최대·최소 가용 Pod 수를 제어하며 구버전 ReplicaSet을 신버전으로 교체하고, 이전 ReplicaSet을 `replicas: 0`으로 남겨 몇 초 만에 롤백할 수 있게 합니다.",
      whyItExists:
        "`Recreate`처럼 전체 Pod를 한꺼번에 내렸다 올리면 다운타임이 생기고, 반대로 신버전을 무제한으로 먼저 띄우면 노드 자원이 고갈됩니다. 두 파라미터로 가용성과 자원 버퍼를 동시에 제어하고, `revisionHistoryLimit`과 `kubernetes.io/change-cause`로 장애 시 정확한 이전 상태로 즉시 복구할 수 있습니다.",
      howItWorks: [
        "기본값 `25%` / `25%` 반올림 규칙: `maxSurge`는 올림(round up)하여 초과 생성 가능 개수를 구하고, `maxUnavailable`은 내림(round down)하여 중단 허용 개수를 구합니다. 예: `replicas: 3`이면 `3×0.25=0.75` → `maxSurge=1`(최대 4개), `maxUnavailable=0`(최소 3개 가용 유지). `replicas: 4`이면 `maxSurge=1`(최대 5), `maxUnavailable=1`(최소 3)입니다.",
        "단계적 스케일 교차: Deployment Controller는 신버전 ReplicaSet을 `maxSurge` 한도 내에서 늘리고, Readiness Probe를 통과해 Ready가 된 만큼 구버전 ReplicaSet을 줄이는 과정을 목표 `replicas`에 도달할 때까지 반복합니다.",
        "`minReadySeconds` 안정화 검증: 새 Pod가 Ready가 된 직후 바로 다음 구버전을 내리지 않고, 지정한 초(기본 `0`) 동안 크래시 없이 유지돼야 `Available`로 계산해 조기 연쇄 장애를 막습니다.",
        "`revisionHistoryLimit` 보관 정책: 이전 ReplicaSet은 삭제되지 않고 `replicas: 0` 상태로 남아 롤백 대상이 됩니다. 기본 보관 개수는 `10`개이며, `0`으로 설정하면 구버전 ReplicaSet을 남기지 않아 롤백할 수 없습니다.",
        "변경 사유 기록과 `rollout undo`: deprecated된 `--record` 대신 `metadata.annotations[\"kubernetes.io/change-cause\"]`를 남기면 `rollout history`에 기록됩니다. `kubectl rollout undo --to-revision=N` 실행 시 해당 구버전 ReplicaSet이 다시 스케일 업되며 새 최신 리비전 번호를 부여받습니다(예: Rev 2 → Rev 1로 복구 시 Rev 3으로 표시).",
      ],
      keyFieldsOrFlags: [
        {
          name: "maxSurge",
          role: "배포 중 `replicas`를 초과해 추가 생성 가능한 최대 Pod 수/비율 (기본 `25%`, 올림)",
          example: "maxSurge: 1 또는 \"25%\"",
        },
        {
          name: "maxUnavailable",
          role: "배포 중 사용 불가 상태여도 되는 최대 Pod 수/비율 (기본 `25%`, 내림)",
          example: "maxUnavailable: 0 또는 \"25%\"",
        },
        {
          name: "minReadySeconds",
          role: "새 Pod가 Ready 상태가 된 뒤 Available로 인정되기까지 대기하는 초(기본 `0`)",
          example: "minReadySeconds: 10",
        },
        {
          name: "revisionHistoryLimit",
          role: "롤백을 위해 남겨 둘 이전 `replicas: 0` ReplicaSet 개수 (기본 `10`)",
          example: "revisionHistoryLimit: 5",
        },
        {
          name: "kubernetes.io/change-cause",
          role: "`--record`를 대체해 `rollout history`의 CHANGE-CAUSE 열을 채우는 어노테이션",
          example: "kubectl annotate deploy/web ... --overwrite",
        },
        {
          name: "progressDeadlineSeconds",
          role: "롤아웃이 진전되지 않을 때 실패 조건으로 표시할 대기 한도(기본 `600`초)",
          example: "progressDeadlineSeconds: 300",
        },
      ],
      comparison: {
        title: "배포 전략 및 replicas별 RollingUpdate 계산 결과",
        headers: ["전략 / replicas 설정", "최대 동시 Pod 수 (Max)", "최소 가용 Pod 수 (Min Available)"],
        rows: [
          [
            "`RollingUpdate` · `replicas: 3` (기본 25%/25%)",
            "`4` (`maxSurge` 0.75 → 올림 `1`)",
            "`3` (`maxUnavailable` 0.75 → 내림 `0`)",
          ],
          [
            "`RollingUpdate` · `replicas: 4` (기본 25%/25%)",
            "`5` (`maxSurge` 1.0 → `1`)",
            "`3` (`maxUnavailable` 1.0 → `1`)",
          ],
          [
            "`RollingUpdate` · `maxSurge: 1, maxUnavailable: 0`",
            "`replicas + 1` (여유 자원 필요)",
            "`replicas` 전체 (무중단 보장)",
          ],
          [
            "`Recreate` · `replicas: 3`",
            "`3` (구버전 전량 종료 후 생성)",
            "`0` (다운타임 발생)",
          ],
        ],
      },
      mentalModel:
        "무대 교대 중 관객을 비우지 않는 규칙입니다. `maxSurge`는 '잠깐 더 올릴 수 있는 예비 배우 수(올림해서 여유 확보)', `maxUnavailable`은 '잠깐 빠져도 버틸 수 있는 빈자리(내림해서 보수적 유지)'이며, 내려온 구버전 팀(`replicas: 0` ReplicaSet)은 `revisionHistoryLimit`개만큼 대기실에 남아 즉시 재투입됩니다.",
    },
    {
      id: "namespace-scope-and-quota",
      term: "Namespace 논리 격리 범위 (`Namespaced` vs `Cluster-scoped`) & ResourceQuota/LimitRange",
      englishTerm: "Object Scope · Built-in Namespaces · Quota & LimitRange",
      oneLineDef:
        "`Namespace`는 단일 클러스터 내부의 이름 공간·RBAC·자원 한도 경계이며, `ResourceQuota`가 걸린 네임스페이스에서는 모든 컨테이너가 `requests`/`limits`를 명시하지 않으면 Admission 단계에서 Pod 생성이 거부됩니다.",
      whyItExists:
        "여러 팀과 환경(`dev`, `staging`, `prod`)이 클러스터 하나를 공유할 때 리소스 이름 충돌, 과도한 권한 부여, 특정 팀의 자원 독식을 막아야 합니다. 반대로 노드나 영구 볼륨 같은 전역 인프라는 특정 팀에 귀속되지 않도록 `Cluster-scoped`로 분리해 운영 책임을 명확히 합니다.",
      howItWorks: [
        "기본 내장 Namespace 4종: `default`(별도 지정 없는 리소스), `kube-system`(Control Plane·CoreDNS·kube-proxy 등 시스템 영역), `kube-public`(인증 없는 사용자도 읽을 수 있는 공개 정보용), `kube-node-lease`(노드 heartbeat용 가벼운 `Lease` 객체 보관).",
        "스코프 즉시 구분 (`Namespaced` vs `Cluster-scoped`): `kubectl api-resources --namespaced=true`/`false`로 CRD를 포함한 모든 리소스 스코프를 확인할 수 있습니다. Namespace는 중첩(nested)할 수 없으며, Namespace를 삭제하면 내부의 모든 Namespaced 리소스가 함께 삭제됩니다.",
        "`ResourceQuota`의 필수 자원 명시 제약: `ResourceQuota`로 네임스페이스 전체 CPU/메모리 총량(`requests.cpu`, `limits.memory` 등)을 제한하면, 그 네임스페이스에 새로 만드는 모든 컨테이너는 해당 `requests`/`limits` 필드를 반드시 지정해야 합니다. 누락 시 API 서버 Admission 단계에서 즉시 거부(`must specify limits...`)됩니다.",
        "`LimitRange`로 기본값 주입: `LimitRange`의 `default`(limits 기본값)와 `defaultRequest`(requests 기본값)를 함께 두면 컨테이너 YAML에서 자원 필드를 생략해도 Admission 단계에서 자동 주입되어 Quota를 통과합니다. 컨테이너별 최소(`min`)/최대(`max`) 범위도 강제할 수 있습니다.",
        "네트워크 격리와의 분리: `Namespace`는 논리 이름·권한·쿼터 경계일 뿐 기본적으로 다른 Namespace의 Pod와 통신을 막지 않습니다. 트래픽 격리가 필요하면 `NetworkPolicy`를 별도로 적용해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl api-resources --namespaced=false",
          role: "네임스페이스에 속하지 않는 Cluster-scoped 리소스 목록 전체 조회",
          example: "Node, PersistentVolume, Namespace, ClusterRole, StorageClass",
        },
        {
          name: "ResourceQuota (spec.hard)",
          role: "네임스페이스 내 CPU·메모리·오브젝트 개수(`pods`, `services` 등) 총량 상한 설정",
          example: "requests.cpu: \"2\", limits.memory: 4Gi",
        },
        {
          name: "LimitRange (default / defaultRequest)",
          role: "개별 Pod/컨테이너의 min/max 제약 및 누락된 `requests`/`limits` 자동 기본값 주입",
          example: "default: { memory: 256Mi }",
        },
        {
          name: "kube-node-lease",
          role: "각 Worker Node가 가벼운 heartbeat `Lease` 객체를 주기 갱신하는 시스템 Namespace",
          example: "kubectl get leases -n kube-node-lease",
        },
        {
          name: "set-context --current --namespace",
          role: "현재 컨텍스트의 기본 네임스페이스를 고정해 `-n` 누락 실수 방지",
          example: "kubectl config set-context --current --namespace=team-a",
        },
      ],
      comparison: {
        title: "리소스 스코프 구분 및 Quota / LimitRange 역할 비교",
        headers: ["구분", "대표 리소스 / 적용 대상", "핵심 동작 및 CKAD 주의점"],
        rows: [
          [
            "`Namespaced` 리소스",
            "Pod, Deployment, Service, ConfigMap, Secret, Role",
            "같은 이름이라도 다른 Namespace면 공존 가능, NS 삭제 시 동반 삭제",
          ],
          [
            "`Cluster-scoped` 리소스",
            "Node, Namespace, PV, StorageClass, ClusterRole",
            "`-n` 옵션이 무의미하며 클러스터 전역에서 고유한 이름 필요",
          ],
          [
            "`ResourceQuota` vs `LimitRange`",
            "NS 합산 총량(Quota) vs 개별 컨테이너 단위(LimitRange)",
            "CPU/메모리 Quota가 걸려 있으면 `LimitRange` 없이는 자원 미기재 Pod 거부",
          ],
        ],
      },
      mentalModel:
        "`Namespace`는 한 빌딩(`Cluster`) 안의 '입주사별 층 구분'입니다. 엘리베이터(`Node`)와 공용 창고(`PV`, `StorageClass`)는 전 층 공용(`Cluster-scoped`)이고 사무실 책상(`Pod`, `Service`, `Secret`)은 층별 관리(`Namespaced`)입니다. 관리실이 층별 전기 총량제(`ResourceQuota`)를 걸면 소비 전력 스티커(`requests`/`limits`)가 없는 기기는 반입이 막히며, 안내 데스크가 기본 스티커를 붙여 주는 규칙이 `LimitRange`입니다.",
    },
    {
      id: "coredns-fqdn-resolution",
      term: "CoreDNS 클러스터 내부 FQDN 해석 단계",
      englishTerm: "CoreDNS · /etc/resolv.conf & ndots:5 Search Order",
      oneLineDef:
        "Pod에서 Service 이름으로 통신할 때는 `/etc/resolv.conf`의 `options ndots:5`와 `search` 도메인 목록을 따라 CoreDNS가 같은 네임스페이스부터 클러스터 도메인 순으로 FQDN을 조합해 IP를 해석합니다.",
      whyItExists:
        "Pod IP는 재생성될 때마다 바뀌므로 하드코딩할 수 없습니다. CoreDNS와 자동 주입된 `search` 도메인 덕분에 같은 네임스페이스에서는 `<svc>`라는 짧은 이름만으로 호출하고, 크로스 네임스페이스에서는 `<svc>.<ns>.svc.cluster.local` FQDN으로 이름 충돌 없이 통신합니다.",
      howItWorks: [
        "`/etc/resolv.conf` 자동 생성: 기본 `dnsPolicy: ClusterFirst`인 Pod가 기동되면 `kubelet`이 `nameserver <CoreDNS-ClusterIP>`, `search <own-ns>.svc.cluster.local svc.cluster.local cluster.local`, `options ndots:5`를 파일에 기록합니다.",
        "`ndots:5` 판정 규칙: 질의한 이름에 포함된 점(`.`)이 5개 미만이면 절대 도메인으로 간주하지 않고 `search` 목록을 순서대로 붙여 먼저 조회합니다. 따라서 `api-svc`(0개), `api-svc.team-a`(1개), 심지어 외부 도메인 `google.com`(1개)도 모두 내부 search 경로를 먼저 거쳐 질의됩니다.",
        "순차 해석 단계 (`team-b` Pod 기준): `api-svc`를 호출하면 ① `api-svc.team-b.svc.cluster.local` → ② `api-svc.svc.cluster.local` → ③ `api-svc.cluster.local` → ④ `api-svc` 순으로 질의합니다. 이 때문에 `team-a`에 있는 Service를 짧은 이름 `api-svc`로 부르면 찾을 수 없습니다.",
        "타 네임스페이스 및 FQDN 호출: `api-svc.team-a`는 ① `api-svc.team-a.team-b.svc.cluster.local`(실패) → ② `api-svc.team-a.svc.cluster.local`(성공)으로 해석됩니다. 전체 FQDN 뒤에 마침표(`.`)를 붙이면(`api-svc.team-a.svc.cluster.local.`) 루트 도메인으로 인식해 불필요한 search 접미사 질의를 생략할 수 있습니다.",
        "Service 유형별 DNS 레코드 응답: 일반 `ClusterIP` Service는 가상 ClusterIP 1개(A 레코드)를 반환하고, `clusterIP: None`인 Headless Service는 연결된 Pod IP 목록을 직접 반환합니다. 개별 Pod A 레코드는 `<pod-ip-dashed>.<ns>.pod.cluster.local` 형태입니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "options ndots:5",
          role: "점(`.`) 개수가 5 미만일 때 search 도메인을 먼저 붙이도록 하는 resolver 기본값",
          example: "외부 도메인 호출 시 지연이 크면 dnsConfig로 조정",
        },
        {
          name: "search 도메인 목록",
          role: "Pod `/etc/resolv.conf`에 자동 삽입되는 접미사 우선순위 체인",
          example: "<ns>.svc.cluster.local svc.cluster.local cluster.local",
        },
        {
          name: "dnsPolicy: ClusterFirst",
          role: "클러스터 내부 도메인은 CoreDNS로, 그 외는 업스트림 DNS로 전달하는 기본 정책",
          example: "ClusterFirst | Default | None",
        },
        {
          name: "Service FQDN",
          role: "어느 네임스페이스에서든 유일하게 Service를 가리키는 전체 도메인 이름",
          example: "api-svc.team-a.svc.cluster.local",
        },
        {
          name: "Headless Service (clusterIP: None)",
          role: "ClusterIP 없이 매칭되는 개별 Pod IP들을 DNS A 레코드로 직접 응답",
          example: "StatefulSet 피어 탐색에 활용",
        },
      ],
      comparison: {
        title: "호출 이름 형식별 CoreDNS 해석 결과 (`team-b` Pod에서 `team-a`의 `api-svc` 호출 기준)",
        headers: ["호출 이름 형식", "실제 매칭되는 FQDN", "성공 여부 및 비고"],
        rows: [
          [
            "`api-svc`",
            "`api-svc.team-b.svc.cluster.local`",
            "실패 (`team-b` 안에서만 탐색, 같은 NS일 때만 성공)",
          ],
          [
            "`api-svc.team-a`",
            "`api-svc.team-a.svc.cluster.local`",
            "성공 (`svc.cluster.local` 접미사 단계에서 해석)",
          ],
          [
            "`api-svc.team-a.svc.cluster.local`",
            "`api-svc.team-a.svc.cluster.local`",
            "성공 (권장 표준 FQDN, 끝 `.` 추가 시 search 생략)",
          ],
          [
            "`10-244-1-5.team-a.pod.cluster.local`",
            "개별 Pod A 레코드 (IP 점 → 하이픈)",
            "성공 (특정 Pod 직접 조회용, IP 변경 시 이름도 변경)",
          ],
        ],
      },
      mentalModel:
        "사내 내선 번호부와 같습니다. 같은 부서(`team-b`) 안에서는 이름(`api-svc`)만 불러도 연결되지만, 다른 부서(`team-a`)로 걸 때는 `이름.부서`를 붙여야 하며, 외부 전화(`google.com`)조차 `ndots:5` 습관 때문에 먼저 사내 번호부 3곳을 차례로 뒤져본 뒤 국선으로 나갑니다.",
    },
  ],
  architectureDiagram: `  [Deployment: web-api (replicas: 3, strategy: RollingUpdate)]
          |
          |-- manages (Revision 2, active) --> [ReplicaSet: web-api-6d4f...] (replicas: 3)
          |                                       |-- Pod 1  (label: app=web-api)
          |                                       |-- Pod 2  (label: app=web-api)
          |                                       +-- Pod 3  (label: app=web-api)
          |
          +-- retains (Revision 1, old)    --> [ReplicaSet: web-api-5b9c...] (replicas: 0)
                                                  (rollout undo 시 즉시 재활성화)

  ----------- Namespace 격리 & CoreDNS 이름 해석 -----------
  [ns: team-a]                                [ns: team-b]
    Pod A  --(짧은 이름: api-svc)----------->   (실패: team-b에서 검색됨)
    Pod B  --(FQDN: api-svc.team-a.svc.cluster.local)--> Service: api-svc (team-a)`,
  coreConcepts: [
    {
      title: "1. Deployment → ReplicaSet → Pod 소유권 계층",
      summary:
        "ReplicaSet이 '개수 유지(Self-Healing)'를 담당한다면, Deployment는 그 위에 '버전 갱신(Rollout)과 복구(Rollback)'를 얹은 상위 컨트롤러입니다.",
      bullets: [
        "`ReplicaSet`을 단독으로 만들면 이미지 업데이트 시 기존 Pod가 자동 교체되지 않으므로, 공식 문서에서도 Deployment 사용을 권장합니다.",
        "Deployment의 Pod 템플릿(`.spec.template`)을 변경하면 새 ReplicaSet이 생성되어 점진적 교체(RollingUpdate: 기본 `maxSurge: 25%`, `maxUnavailable: 25%`)를 수행하고, 이전 ReplicaSet은 `replicas: 0`으로 남겨 두어 빠른 롤백을 지원합니다.",
        "Pod의 `metadata.ownerReferences`가 ReplicaSet을 가리키므로, Pod를 수동으로 `delete` 해도 컨트롤러가 즉시 동일 스펙의 새 Pod를 보충합니다.",
        "보관할 구버전 ReplicaSet 개수는 `spec.revisionHistoryLimit`(기본 10)으로 제어합니다.",
      ],
    },
    {
      title: "2. `selector.matchLabels` vs `template.metadata.labels` 불변 규칙",
      summary:
        "컨트롤러가 '내가 관리할 Pod'를 찾는 유일한 기준이 Label Selector입니다. `apps/v1`에서는 생략할 수 없고 불일치를 엄격히 막습니다.",
      bullets: [
        "`spec.selector.matchLabels`의 모든 키-값 쌍은 반드시 `spec.template.metadata.labels`의 부분집합이어야 합니다. Pod 템플릿에 추가 라벨(`version: v2`)이 있는 것은 허용됩니다.",
        "Deployment와 ReplicaSet이 한 번 생성된 이후에는 `spec.selector`를 수정할 수 없습니다(불변 필드).",
        "실행 중인 특정 Pod에서 관리 라벨을 수동으로 제거하면 ReplicaSet은 개수가 줄어든 것으로 판단해 새 Pod를 생성하고, 라벨이 떨어진 Pod는 고아(orphan) 상태로 디버깅에 활용할 수 있습니다.",
      ],
    },
    {
      title: "3. 명령형 · 선언형 조합과 안전한 Rollout 제어",
      summary:
        "빠른 초안 생성·스케일링·긴급 이미지 교체는 명령형이 유리하고, 장기 유지·재현·리뷰가 필요한 리소스는 선언형 YAML(`kubectl apply`)이 안전합니다.",
      bullets: [
        "`kubectl set image deploy/web nginx=nginx:1.27`: 한 줄로 이미지 태그를 갱신해 새 롤아웃을 트리거합니다.",
        "`kubectl rollout status`, `history`, `undo --to-revision=N`으로 배포 진행 상황을 감시하고 즉시 이전 정상 상태로 되돌립니다.",
        "구버전 문서의 `--record` 플래그는 deprecated 되었으므로, 변경 이력을 남길 때는 `metadata.annotations[\"kubernetes.io/change-cause\"]`를 사용합니다.",
        "단일 리소스에 명령형 수정(`set image`)과 선언형 파일(`apply -f`)을 섞으면 다음 `apply`에서 의도치 않게 구버전 이미지로 덮어쓸 수 있으니 파일에도 함께 반영하는 습관이 중요합니다.",
      ],
    },
    {
      title: "4. Namespace 격리와 클러스터 DNS FQDN 체계",
      summary:
        "Namespace는 단일 물리 클러스터 안의 논리적 분할 단위입니다. 리소스 이름 충돌을 막고 RBAC·ResourceQuota·NetworkPolicy의 경계가 됩니다.",
      bullets: [
        "기본 네임스페이스: `default`(미지정 작업), `kube-system`(시스템 컴포넌트), `kube-public`(공개 읽기), `kube-node-lease`(노드 heartbeat).",
        "Namespaced 리소스(Pod, Deployment, Service, ConfigMap, Secret, Role)와 Cluster-scoped 리소스(Node, PersistentVolume, Namespace, ClusterRole, StorageClass)는 `kubectl api-resources --namespaced=false`로 즉시 구분합니다.",
        "CoreDNS 규칙: 같은 네임스페이스 안에서는 `<svc>`, 다른 네임스페이스에서는 `<svc>.<ns>` 또는 전체 FQDN `<svc>.<ns>.svc.cluster.local`로 호출합니다. (`cluster.local`은 기본 클러스터 도메인.)",
        "Namespace를 삭제하면 내부에 속한 모든 Namespaced 리소스가 함께 삭제되므로 주의해야 합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "deployment-imperative-and-yaml",
      title: "Deployment 명령형 생성 · 스케일링 · 이미지 갱신",
      description:
        "`apps/v1` Deployment 뼈대를 CLI로 생성하고 replicas 조정 및 이미지 교체를 수행하는 필수 명령 묶음입니다.",
      language: "bash",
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
        "`selector.matchLabels`와 `template.metadata.labels`가 어떻게 맞물리는지 한눈에 확인할 수 있는 `apps/v1` Deployment 표준 골격입니다.",
      language: "yaml",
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
        "배포 완료를 기다리고 실패 시 이전 정상 ReplicaSet으로 되돌리는 실전 롤아웃 체크 루틴입니다.",
      language: "bash",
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
        "작업 네임스페이스를 컨텍스트에 고정하고 Cluster-scoped 리소스 목록 및 타 네임스페이스 DNS 해석을 점검합니다.",
      language: "bash",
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
      trap: "`spec.selector.matchLabels`와 `spec.template.metadata.labels`가 어긋나거나 `selector`를 생략",
      reason:
        "`apps/v1` API는 `selector`를 필수 필드로 요구하며, Pod 템플릿에 매칭되지 않는 셀렉터를 즉시 거부합니다. 또한 생성 후 `selector` 변경도 불가합니다.",
      fix: "작성 시 `selector.matchLabels`와 `template.metadata.labels`를 항상 쌍으로 대조하고, 라벨 구조를 바꿔야 한다면 새 Deployment 이름으로 생성 후 전환하세요.",
    },
    {
      trap: "`kubectl create deployment --port=80` 실행 후 Service까지 만들어졌다고 오해",
      reason:
        "`--port=80` 옵션은 Pod 스펙의 `containerPort: 80`만 채울 뿐, 네트워크 진입점인 `ClusterIP` Service는 전혀 생성하지 않습니다.",
      fix: "내부/외부 노출이 필요하면 반드시 `kubectl expose deployment web-api --port=80 --target-port=80` 명령(또는 Service YAML)을 별도로 실행하세요.",
    },
    {
      trap: "다른 네임스페이스에 있는 Service를 짧은 이름(`http://api-svc`)으로 호출해 연결 실패",
      reason:
        "Pod의 `/etc/resolv.conf` search 도메인은 자신이 속한 네임스페이스(`<own-ns>.svc.cluster.local`)를 최우선으로 탐색하므로 다른 네임스페이스 이름은 찾지 못합니다.",
      fix: "크로스 네임스페이스 통신에는 `<service>.<namespace>` 또는 전체 FQDN `<service>.<namespace>.svc.cluster.local`을 명시하세요.",
    },
    {
      trap: "장애 난 Deployment의 Pod만 `kubectl delete pod`로 삭제해 문제를 해결하려 함",
      reason:
        "소유자인 ReplicaSet이 Desired State(`replicas`)를 맞추려고 동일 이미지·동일 버그의 새 Pod를 몇 초 만에 재생성합니다.",
      fix: "항상 Pod가 아닌 상위 `Deployment` 스펙을 수정(`set image`/`edit`/`apply`)하거나 `kubectl rollout undo deployment/<name>`으로 원복하세요.",
    },
  ],
  watchChecklist: [
    "ReplicaSet을 직접 만들지 않고 Deployment로 감싸야 하는 이유(Rollout/Rollback/Revision 관리)를 설명할 수 있다.",
    "`selector.matchLabels`가 `template.metadata.labels`의 부분집합이어야 하는 규칙을 YAML에서 바로 찾을 수 있다.",
    "`kubectl rollout status` · `history` · `undo --to-revision`을 문서 없이 입력할 수 있다.",
    "Pod/Service/ConfigMap(Namespaced)과 Node/PV/ClusterRole(Cluster-scoped)을 구분할 수 있다.",
    "다른 네임스페이스의 Service 호출 시 `<svc>.<ns>.svc.cluster.local` FQDN을 즉시 조합할 수 있다.",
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
