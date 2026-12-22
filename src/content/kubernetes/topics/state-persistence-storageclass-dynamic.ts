import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "state-persistence-storageclass-dynamic",
  sectionId: "state-persistence",
  title: "StorageClass 동적 프로비저닝과 ReclaimPolicy",
  subtitle:
    "PVC 생성만으로 백엔드 스토리지와 PV를 자동 생성하는 StorageClass 구조와 바인딩 모드·회수 정책·볼륨 확장 제어",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "매번 관리자가 수작업으로 PV를 미리 만들어 두는 정적 프로비저닝은 클라우드와 대규모 클러스터에서 한계가 있습니다. `StorageClass`는 스토리지 등급(예: `fast-ssd`, `standard-hdd`)과 실제 디스크를 생성할 `provisioner`(CSI 드라이버)를 정의해 두는 설계도입니다. 사용자가 해당 `storageClassName`으로 PVC만 생성하면 프로비저너가 즉시 PV와 실제 스토리지를 동적으로 만들어 바인딩합니다. 이때 특히 주의할 두 가지는 `volumeBindingMode: WaitForFirstConsumer`(Pod가 스케줄링될 때까지 PV 생성을 늦춰 가용 영역 불일치를 막는 옵션)와 `reclaimPolicy`(`Delete` vs `Retain`)입니다.",
  deepDiveConcepts: [
    {
      id: "static-vs-dynamic-provisioning",
      term: "정적 프로비저닝 vs `StorageClass` 기반 동적 프로비저닝",
      englishTerm: "Dynamic Volume Provisioning · CSI Provisioner",
      oneLineDef:
        "`StorageClass`는 스토리지 프로필과 `provisioner`(CSI 드라이버)를 정의해 두고, `PVC`가 요청되는 순간 클러스터가 실제 스토리지와 `PV`를 온디맨드로 자동 생성·바인딩하게 만듭니다.",
      whyItExists:
        "애플리케이션 팀이 매번 인프라 팀에게 다양한 크기(10Gi, 50Gi, 200Gi)의 PV를 사전에 만들어 달라고 요청하면 병목이 생기고 미사용 스토리지가 낭비됩니다. `StorageClass`를 사용하면 용량과 등급별 요청을 자동화할 수 있습니다.",
      howItWorks: [
        "1단계 — `StorageClass` 등록: 관리자가 `provisioner`(예: `ebs.csi.aws.com`, `pd.csi.storage.gke.io`, `kubernetes.io/no-provisioner`), `parameters`(디스크 타입, IOPS, fsType 등), `reclaimPolicy`, `volumeBindingMode`를 정의합니다.",
        "2단계 — PVC의 `storageClassName` 지정: 개발자가 PV를 직접 만들지 않고 `spec.storageClassName: <sc-name>`을 지정해 PVC를 생성합니다.",
        "3단계 — 기본(Default) StorageClass 폴백: PVC에서 `storageClassName`을 아예 생략하면 클러스터에서 어노테이션 `storageclass.kubernetes.io/is-default-class: \"true\"`가 붙은 StorageClass가 자동 선택됩니다. 반대로 동적 프로비저닝을 끄려면 반드시 `storageClassName: \"\"`를 명시해야 합니다.",
        "4단계 — CSI 프로비저너 실행 및 PV 생성: 해당 드라이버 컨트롤러가 PVC를 Watch하다가 백엔드 스토리지 볼륨을 할당하고, 매칭되는 PV 객체를 자동 생성해 PVC와 `Bound` 시킵니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "provisioner",
          role: "실제 볼륨 생성을 담당하는 CSI/내장 스토리지 드라이버 식별자 (필수, 변경 불가)",
          example: "provisioner: rancher.io/local-path",
        },
        {
          name: "parameters",
          role: "프로비저너에 전달되는 스토리지 세부 옵션 (디스크 종류, 암호화, FS 등)",
          example: "type: gp3, fsType: ext4",
        },
        {
          name: "storageclass.kubernetes.io/is-default-class",
          role: "PVC가 `storageClassName` 생략 시 사용할 기본 StorageClass 지정 어노테이션",
          example: "\"true\" (클러스터 내 최대 1개만 권장)",
        },
        {
          name: "kubernetes.io/no-provisioner",
          role: "로컬 볼륨처럼 동적 생성을 지원하지 않지만 `WaitForFirstConsumer`를 활용하기 위해 지정하는 값",
          example: "provisioner: kubernetes.io/no-provisioner",
        },
      ],
      comparison: {
        title: "정적(Static) vs 동적(Dynamic) 프로비저닝 비교",
        headers: ["구분", "정적 프로비저닝", "동적 프로비저닝 (`StorageClass`)"],
        rows: [
          [
            "PV 생성 주체",
            "관리자가 사전에 수동으로 PV 생성",
            "PVC 요청 시 CSI Provisioner가 PV 자동 생성",
          ],
          [
            "PVC `storageClassName`",
            "`\"\"` 또는 정적 PV와 동일한 이름",
            "생성된 `StorageClass` 이름 (또는 생략 시 Default SC)",
          ],
          [
            "용량 활용 효율",
            "미리 쪼개 둔 PV 크기에 맞춰야 해 낭비 가능",
            "요청한 정확한 크기로 즉석 할당",
          ],
        ],
      },
      mentalModel:
        "정적 프로비저닝이 '미리 썰어 진열해 둔 케이크 조각(PV) 중에서 고르기'라면, 동적 프로비저닝은 '메뉴판(`StorageClass`)에서 종류와 크기를 주문(`PVC`)하면 주방(`provisioner`)이 즉시 구워 내오는 방식'입니다.",
    },
    {
      id: "volume-binding-mode",
      term: "`volumeBindingMode`: `Immediate` vs `WaitForFirstConsumer`",
      englishTerm: "Topology-Aware Dynamic Provisioning",
      oneLineDef:
        "`Immediate`는 PVC 생성 즉시 PV를 만들어 버리는 반면, `WaitForFirstConsumer`는 해당 PVC를 쓰는 첫 번째 Pod가 노드에 스케줄링될 때까지 바인딩을 지연시켜 가용 영역(AZ)·노드 토폴로지 불일치를 방지합니다.",
      whyItExists:
        "멀티 존 클러스터에서 PVC를 만들자마자 `zone-a`에 블록 디스크가 생성됐는데, 정작 Pod는 CPU 여유가 있는 `zone-b` 노드에 스케줄링되면 디스크를 붙일 수 없어 Pod가 영원히 `Pending`에 빠집니다. 또한 로컬 PV는 Pod가 어느 노드로 갈지 정해져야 비로소 바인딩할 수 있습니다.",
      howItWorks: [
        "`Immediate` (기본값): PVC가 API 서버에 등록되자마자 이를 사용하는 Pod가 없더라도 즉시 프로비저닝과 바인딩이 완료되어 PVC가 `Bound` 상태가 됩니다. 클라우드 프로비저너가 임의의 존에 볼륨을 생성할 위험이 있습니다.",
        "`WaitForFirstConsumer` (권장): PVC가 생성되어도 처음에는 `STATUS: Pending`으로 대기합니다(`Events: waiting for first consumer to be created before binding`).",
        "스케줄러 연계: 해당 PVC를 마운트하는 Pod가 생성되면 `kube-scheduler`가 CPU/메모리/Affinity/Taint 및 스토리지 허용 토폴로지를 모두 고려해 최적 노드(예: `zone-b`)를 결정합니다.",
        "지연 바인딩 완료: 노드가 선택된 직후 프로비저너가 정확히 그 노드/존(`zone-b`)에 볼륨과 PV를 생성해 바인딩하고, Pod가 정상 기동합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "volumeBindingMode: Immediate",
          role: "PVC 생성 즉시 바인딩/프로비저닝 수행 (기본값)",
          example: "volumeBindingMode: Immediate",
        },
        {
          name: "volumeBindingMode: WaitForFirstConsumer",
          role: "첫 Pod 스케줄링 시점까지 PV 생성·바인딩 지연 (멀티 AZ · Local PV 필수)",
          example: "volumeBindingMode: WaitForFirstConsumer",
        },
        {
          name: "allowedTopologies",
          role: "StorageClass가 볼륨을 생성할 수 있는 특정 존/리전 레이블 제한",
          example: "topology.kubernetes.io/zone: [ap-northeast-2a]",
        },
      ],
      comparison: {
        title: "`Immediate` vs `WaitForFirstConsumer` 동작 비교",
        headers: ["비교 기준", "`Immediate`", "`WaitForFirstConsumer`"],
        rows: [
          [
            "Pod 생성 전 PVC 상태",
            "즉시 `Bound`",
            "`Pending` 유지 (Consumer 대기)",
          ],
          [
            "노드/AZ 불일치 위험",
            "높음 (볼륨 존과 Pod 스케줄링 존이 엇갈릴 수 있음)",
            "없음 (Pod가 배치될 존에 맞춰 볼륨 생성)",
          ],
          [
            "Local Volume 지원",
            "부적합 (노드 선택 전에 볼륨이 고정됨)",
            "필수 (`no-provisioner` + 지연 바인딩)",
          ],
        ],
      },
      mentalModel:
        "`Immediate`는 '이삿짐을 일단 아무 창고에 먼저 넣어 두고 나중에 집을 구하는 것'이고, `WaitForFirstConsumer`는 '살 집(Node)이 계약된 직후 그 동네(Zone) 창고에 짐을 넣는 것'입니다.",
    },
    {
      id: "reclaim-policy-and-expansion",
      term: "`reclaimPolicy` (`Delete` · `Retain`)와 볼륨 확장(`allowVolumeExpansion`)",
      englishTerm: "Volume Reclamation & Online Expansion",
      oneLineDef:
        "`reclaimPolicy`는 PVC가 삭제된 뒤 PV와 실제 백엔드 데이터를 삭제(`Delete`)할지 보존(`Retain`)할지 결정하며, `allowVolumeExpansion: true`는 PVC 용량을 늘려 무중단/재시작 확장을 허용합니다.",
      whyItExists:
        "동적 프로비저닝의 기본 `reclaimPolicy`는 `Delete`입니다. 테스트용 볼륨에는 편리하지만 운영 DB의 PVC를 실수로 삭제했을 때 실제 클라우드 디스크까지 함께 증발하는 재앙을 막으려면 `Retain` 정책을 명시해야 합니다.",
      howItWorks: [
        "`Delete` (동적 프로비저닝 기본값): PVC를 삭제하면 연결된 PV 객체와 백엔드 클라우드 볼륨(EBS, GCE PD 등)이 모두 자동으로 영구 삭제됩니다.",
        "`Retain` (운영 데이터 권장): PVC를 삭제해도 PV는 `Released` 상태로 남고 백엔드 디스크의 데이터도 그대로 보존됩니다. 관리자가 데이터를 수동 백업·정리한 뒤 직접 삭제하거나 재활용해야 합니다.",
        "이미 생성된 PV의 정책 변경: StorageClass의 `reclaimPolicy`를 수정해도 **이미 만들어진 기존 PV에는 소급 적용되지 않습니다.** 기존 PV를 보호하려면 `kubectl patch pv <pv-name> -p '{\"spec\":{\"persistentVolumeReclaimPolicy\":\"Retain\"}}'`로 직접 패치해야 합니다.",
        "`allowVolumeExpansion: true`: StorageClass에 이 필드가 켜져 있으면 바인딩된 PVC의 `spec.resources.requests.storage` 값을 더 큰 값으로 `edit`/`patch` 하여 볼륨을 확장할 수 있습니다(축소는 불가).",
      ],
      keyFieldsOrFlags: [
        {
          name: "reclaimPolicy: Delete | Retain",
          role: "동적 생성될 PV가 물려받을 회수 정책 (SC 기본값은 `Delete`)",
          example: "reclaimPolicy: Retain",
        },
        {
          name: "allowVolumeExpansion",
          role: "Bound 상태 PVC의 용량 증설 허용 여부 (기본 `false`)",
          example: "allowVolumeExpansion: true",
        },
        {
          name: "persistentVolumeReclaimPolicy (PV)",
          role: "개별 PV에 실제로 적용 중인 회수 정책 필드",
          example: "kubectl patch pv <pv> -p '{\"spec\":{\"persistentVolumeReclaimPolicy\":\"Retain\"}}'",
        },
      ],
      mentalModel:
        "`StorageClass`의 `reclaimPolicy`는 '공장에서 출고되는 새 금고의 기본 폐기 규정'이고, 이미 출고된 금고(`PV`)의 폐기 규정을 바꾸려면 그 금고에 붙은 라벨(`persistentVolumeReclaimPolicy`)을 직접 고쳐야 합니다.",
    },
  ],
  architectureDiagram: `  [1] Admin defines StorageClass (fast-ssd)
      provisioner: ebs.csi.aws.com | reclaimPolicy: Retain | volumeBindingMode: WaitForFirstConsumer
                 |
                 v
  [2] User creates PVC (status: Pending - waiting for first consumer)
      storageClassName: fast-ssd, requests.storage: 10Gi
                 |
                 v  (Pod created referencing PVC)
  [3] kube-scheduler selects Worker Node in Zone-A
                 |
                 v
  [4] CSI Provisioner creates 10Gi Disk in Zone-A + PV object (reclaimPolicy: Retain)
                 |
                 v
  [5] PVC & PV transition to Bound ---> kubelet mounts disk into Pod`,
  coreConcepts: [
    {
      title: "1. StorageClass의 불변 필드와 수정 규칙",
      summary:
        "`StorageClass`는 생성 후 `provisioner`, `parameters`, `volumeBindingMode`를 변경할 수 없습니다.",
      bullets: [
        "`provisioner`나 `parameters`를 바꿔야 하면 `kubectl edit` 대신 기존 SC를 삭제하고 재생성하거나 새 이름의 SC를 만들어야 합니다.",
        "`reclaimPolicy`나 `allowVolumeExpansion`은 새로 생성되는 PVC/PV에만 영향을 주며, 기존 PV에는 소급 적용되지 않습니다.",
      ],
    },
    {
      title: "2. Default StorageClass 제어 실무",
      summary:
        "클러스터에 Default StorageClass가 2개 이상 지정되면 `storageClassName`을 생략한 PVC가 생성 오류를 낼 수 있습니다.",
      bullets: [
        "`kubectl get sc`에서 이름 옆에 `(default)`가 몇 개인지 먼저 확인하세요.",
        "기본 SC를 교체할 때는 기존 기본 SC의 `storageclass.kubernetes.io/is-default-class` 어노테이션을 `\"false\"`(또는 제거)로 먼저 바꾼 뒤 새 SC를 `\"true\"`로 설정합니다.",
      ],
    },
    {
      title: "3. `WaitForFirstConsumer` 환경에서의 정상 Pending 판별",
      summary:
        "시험이나 실무에서 PVC만 단독으로 만들고 `kubectl get pvc`가 `Pending`이라고 당황하지 마세요.",
      bullets: [
        "`kubectl describe pvc` 하단 Events에 `waiting for first consumer to be created before binding`이 뜨면 설정 오류가 아니라 **Pod 연결을 기다리는 정상 대기 상태**입니다.",
        "해당 PVC를 `claimName`으로 마운트하는 Pod를 배포하면 몇 초 내로 `Bound`로 전환됩니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "storageclass-retain-wait",
      title: "WaitForFirstConsumer · Retain 기반 StorageClass & PVC",
      description:
        "데이터 유실을 방지(`Retain`)하고 Pod 스케줄링 후 볼륨을 생성(`WaitForFirstConsumer`)하며 확장까지 허용하는 실전 StorageClass 예제입니다.",
      language: "yaml",
      code: `apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-retain
provisioner: kubernetes.io/no-provisioner
reclaimPolicy: Retain
volumeBindingMode: WaitForFirstConsumer
allowVolumeExpansion: true
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: db-data-pvc
spec:
  storageClassName: fast-retain
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 10Gi`,
    },
    {
      id: "default-sc-switch-bash",
      title: "기본 StorageClass 변경 및 기존 PV 회수 정책 패치",
      description:
        "기본 StorageClass 어노테이션을 안전하게 전환하고, 이미 생성된 PV의 `reclaimPolicy`를 `Retain`으로 바꾸는 명령입니다.",
      language: "bash",
      code: `# 1. 클러스터 내 StorageClass 목록 및 (default) 여부 확인
kubectl get sc

# 2. 기존 기본 StorageClass 해제
kubectl patch storageclass standard \\
  -p '{"metadata":{"annotations":{"storageclass.kubernetes.io/is-default-class":"false"}}}'

# 3. 새 기본 StorageClass 지정
kubectl patch storageclass fast-retain \\
  -p '{"metadata":{"annotations":{"storageclass.kubernetes.io/is-default-class":"true"}}}'

# 4. 이미 Bound된 기존 PV의 회수 정책을 Delete -> Retain으로 즉시 변경
kubectl patch pv pvc-12345 \\
  -p '{"spec":{"persistentVolumeReclaimPolicy":"Retain"}}'`,
    },
    {
      id: "pvc-expand-bash",
      title: "Bound 상태의 PVC 용량 확장 (allowVolumeExpansion: true)",
      description:
        "확장이 허용된 StorageClass의 PVC 용량을 `10Gi`에서 `20Gi`로 증설하고 이벤트를 확인합니다.",
      language: "bash",
      code: `# PVC 용량 요청을 20Gi로 패치 (축소는 불가)
kubectl patch pvc db-data-pvc \\
  -p '{"spec":{"resources":{"requests":{"storage":"20Gi"}}}}'

# 확장 진행 상태(Resizing / FileSystemResizePending) 확인
kubectl describe pvc db-data-pvc`,
    },
  ],
  examTraps: [
    {
      trap: "`WaitForFirstConsumer` StorageClass를 쓰는 PVC만 생성한 뒤 `STATUS: Pending`만 보고 바인딩 실패로 오해함",
      reason:
        "`WaitForFirstConsumer`는 의도적으로 첫 번째 Pod가 스케줄링될 때까지 PV 생성과 바인딩을 미룹니다.",
      fix: "`kubectl describe pvc` Events에서 `waiting for first consumer` 메시지를 확인하고, 해당 PVC를 사용하는 Pod를 생성해 `Bound` 전환을 검증하세요.",
    },
    {
      trap: "StorageClass의 `reclaimPolicy`를 `Retain`으로 바꾸면 이미 만들어져 있던 PV도 보호될 것이라 착각함",
      reason:
        "StorageClass는 신규 PV 생성 시 템플릿으로만 읽히므로 기존 PV의 `spec.persistentVolumeReclaimPolicy`는 바뀌지 않습니다.",
      fix: "이미 생성된 볼륨은 `kubectl patch pv <pv-name> -p '{\"spec\":{\"persistentVolumeReclaimPolicy\":\"Retain\"}}'`로 직접 수정해야 합니다.",
    },
    {
      trap: "기존 기본 StorageClass를 끄지 않고 새 StorageClass에 `is-default-class: \"true\"`만 추가함",
      reason:
        "기본 StorageClass가 2개 이상이면 Kubernetes 버전/설정에 따라 `storageClassName`을 생략한 PVC가 생성 거부되거나 예측 불가능한 클래스에 바인딩됩니다.",
      fix: "항상 기존 기본 클래스의 어노테이션을 `\"false\"`로 내린 뒤 새 클래스에 `\"true\"`를 설정하고 `kubectl get sc`로 확인하세요.",
    },
  ],
  watchChecklist: [
    "정적 프로비저닝과 `StorageClass` 기반 동적 프로비저닝의 차이와 `storageClassName: \"\"`의 의미를 설명할 수 있다.",
    "`Immediate`와 `WaitForFirstConsumer` 바인딩 모드의 차이 및 멀티 AZ 클러스터에서 후자를 쓰는 이유를 안다.",
    "`reclaimPolicy`의 `Delete`와 `Retain` 차이, 그리고 기존 PV 정책 변경 방법을 알고 있다.",
    "`kubectl get sc`로 기본 StorageClass를 확인하고 어노테이션을 패치해 변경할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Storage — Storage Classes",
      url: "https://kubernetes.io/docs/concepts/storage/storage-classes/",
    },
    {
      label: "Storage — Dynamic Volume Provisioning",
      url: "https://kubernetes.io/docs/concepts/storage/dynamic-provisioning/",
    },
    {
      label: "Tasks — Change the default StorageClass",
      url: "https://kubernetes.io/docs/tasks/administer-cluster/change-default-storage-class/",
    },
  ],
};
