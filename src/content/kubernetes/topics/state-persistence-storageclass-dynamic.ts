import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "state-persistence-storageclass-dynamic",
  sectionId: "state-persistence",
  title: "StorageClass 동적 프로비저닝과 ReclaimPolicy",
  subtitle:
    "PVC만 제출해도 실제 디스크와 PV를 자동 생성하는 StorageClass 구조와 바인딩 지연 모드·회수 정책·용량 확장",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "관리자가 매번 손으로 `PV`를 미리 만들어 두는 방식은 대규모 환경에서 한계가 있습니다. `StorageClass`는 스토리지 등급(예: `fast-ssd`)과 디스크 생성기(`provisioner`)를 적어 둔 메뉴판입니다. 개발자가 `storageClassName`만 맞춰 `PVC`를 올리면 클러스터가 알아서 `PV`와 실제 디스크를 만들어 줍니다. 여기서 꼭 챙겨야 할 두 가지 설정이 있습니다. 첫째, `Pod`가 노드에 배치될 때까지 디스크 생성을 미루는 `volumeBindingMode: WaitForFirstConsumer`입니다. 둘째, `PVC`를 지웠을 때 디스크를 지울지 남길지 정하는 `reclaimPolicy`(`Delete` vs `Retain`)입니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`StorageClass`는 `provisioner`와 회수·확장 옵션을 담은 메뉴판입니다. `PVC`가 요청하면 `PV`와 디스크를 자동 생성합니다.",
    },
    {
      label: "주요 옵션",
      text: "`WaitForFirstConsumer`는 첫 `Pod` 배치 존에 맞춰 디스크를 만들고, `reclaimPolicy`는 `Delete`·`Retain`을 결정합니다.",
    },
    {
      label: "실전 포인트",
      text: "기존 `PV`의 회수 정책은 `kubectl patch pv`로 직접 바꿔야 하며, 기본 `StorageClass` 전환 시 기존 `(default)`를 먼저 끕니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "static-vs-dynamic-provisioning",
      term: "정적 프로비저닝 vs `StorageClass` 기반 동적 프로비저닝",
      englishTerm: "Dynamic Volume Provisioning · CSI Provisioner",
      oneLineDef:
        "`StorageClass`는 디스크 종류와 `provisioner`(CSI 드라이버)를 미리 등록해 둡니다. 사용자가 `PVC`를 올리면 클러스터가 즉석에서 디스크와 `PV`를 만들어 연결합니다.",
      whyItExists:
        "수동 `PV` 방식은 개발팀이 요청 크기(`10Gi`, `50Gi`)를 바꿀 때마다 인프라 팀이 디스크를 미리 잘라 두어야 해 대기 시간과 유휴 용량 낭비가 큽니다.",
      howItWorks: [
        "1단계 — 클래스 등록 (관리자): `provisioner`와 옵션을 담은 `StorageClass`를 클러스터에 등록합니다.",
        "2단계 — 청구 제출 (사용자): `storageClassName`을 적어(또는 비워 기본 클래스로) `PVC`를 제출합니다.",
        "3단계 — 디스크 생성 (CSI Provisioner): `PVC`를 감지해 백엔드 스토리지에 요청한 크기 그대로 디스크를 만듭니다.",
        "4단계 — 자동 바인딩 (CSI · PV Controller): 생성된 디스크에 대응하는 `PV`를 등록하고 `PVC`와 즉시 `Bound` 연결합니다.",
      ],
      comparison: {
        title: "정적(Static) vs 동적(Dynamic) 프로비저닝 비교",
        headers: ["비교 항목", "정적 프로비저닝", "동적 프로비저닝 (`StorageClass`)"],
        rows: [
          [
            "`PV` 생성 주체",
            "관리자가 미리 손으로 `PV` 생성",
            "`PVC` 생성 시 CSI 드라이버가 자동 생성",
          ],
          [
            "`PVC` `storageClassName`",
            "`\"\"` 또는 정적 `PV`와 같은 이름",
            "원하는 `StorageClass` 이름 (생략 시 기본 SC)",
          ],
          [
            "용량 효율",
            "미리 만든 `PV` 크기에 맞춰야 해 낭비 발생",
            "요청한 정확한 크기만큼 즉석 할당",
          ],
        ],
      },
      mentalModel:
        "정적 프로비저닝은 '진열장에 미리 썰어 둔 케이크 조각(`PV`) 고르기'입니다. 동적 프로비저닝은 '메뉴판(`StorageClass`)에서 크기와 맛을 주문(`PVC`)하면 주방(`provisioner`)이 바로 구워 내오는 방식'입니다.",
    },
    {
      id: "volume-binding-mode",
      term: "`volumeBindingMode`: `Immediate` vs `WaitForFirstConsumer`",
      englishTerm: "Topology-Aware Dynamic Provisioning",
      oneLineDef:
        "`Immediate`는 `PVC` 생성 즉시 `PV`를 만듭니다. 반면 `WaitForFirstConsumer`는 `Pod`가 노드에 배치될 때까지 `PV` 생성을 늦춰 가용 영역(AZ) 어긋남을 막습니다.",
      whyItExists:
        "`PVC`를 만들자마자 `zone-a`에 디스크가 생겼는데 정작 `Pod`가 `zone-b` 노드에 배치되면 볼륨을 못 붙여 `Pod`가 영원히 `Pending`에 멈춥니다.",
      howItWorks: [
        "1단계 — 바인딩 지연 (PV Controller): `WaitForFirstConsumer` 모드에서는 `PVC`를 올려도 디스크를 만들지 않고 `Pending`으로 대기합니다.",
        "2단계 — 노드 선정 (kube-scheduler): 이 `PVC`를 쓰는 첫 `Pod`가 생성되면 최적 노드와 존(AZ)을 고릅니다.",
        "3단계 — 토폴로지 전달 (kube-scheduler): 배치된 노드의 토폴로지(`allowedTopologies` 포함) 정보가 프로비저너로 전달됩니다.",
        "4단계 — 존 맞춤 생성 (CSI Provisioner): 정확히 해당 존·노드에 디스크와 `PV`를 생성해 `Bound`를 완료합니다.",
      ],
      comparison: {
        title: "`Immediate` vs `WaitForFirstConsumer` 비교",
        headers: ["비교 기준", "`Immediate`", "`WaitForFirstConsumer`"],
        rows: [
          [
            "`Pod` 생성 전 `PVC` 상태",
            "즉시 `Bound`",
            "`Pending` 대기 (첫 `Pod` 기다림)",
          ],
          [
            "노드/AZ 불일치 위험",
            "높음 (디스크와 `Pod` 위치가 엇갈릴 수 있음)",
            "없음 (`Pod`가 배치될 존에 맞춰 생성)",
          ],
          [
            "로컬 볼륨 지원",
            "부적합 (노드 선택 전에 위치가 고정됨)",
            "필수 (`no-provisioner` + 지연 바인딩)",
          ],
        ],
      },
      mentalModel:
        "`Immediate`는 '이삿짐을 아무 창고에나 먼저 넣어 두고 나중에 집을 구하는 것'입니다. `WaitForFirstConsumer`는 '살 집(Node)이 정해진 뒤 그 동네(Zone) 창고에 짐을 넣는 것'입니다.",
    },
    {
      id: "reclaim-policy-and-expansion",
      term: "`reclaimPolicy` (`Delete` · `Retain`)와 볼륨 확장(`allowVolumeExpansion`)",
      englishTerm: "Volume Reclamation & Online Expansion",
      oneLineDef:
        "`reclaimPolicy`는 `PVC`를 지웠을 때 디스크를 같이 지울지(`Delete`) 남길지(`Retain`) 정합니다. `allowVolumeExpansion: true`는 `PVC` 용량을 늘려 디스크를 증설할 수 있게 합니다.",
      whyItExists:
        "동적 생성 기본값이 `Delete`라 운영 DB의 `PVC`를 실수로 지우면 백엔드 디스크까지 영구 소멸되고, 확장 옵션 없이는 용량이 차도 증설할 수 없습니다.",
      howItWorks: [
        "1단계 — 정책 상속 (CSI Provisioner): 동적 `PV` 생성 시 `StorageClass`의 `reclaimPolicy` 값이 `PV`의 `persistentVolumeReclaimPolicy`로 복사됩니다.",
        "2단계 — 삭제·보존 분기 (PV Controller): `PVC` 삭제 시 `Delete`는 디스크까지 제거하고, `Retain`은 `Released` 상태로 데이터를 보존합니다.",
        "3단계 — 디스크 증설 (CSI Resizer): `allowVolumeExpansion: true`일 때 `PVC` 용량을 늘리면 디스크를 확장합니다(축소 불가).",
        "4단계 — 파일시스템 확장 (kubelet): 필요 시 `Pod` 재시작 시점에 파일시스템을 새 크기에 맞춰 리사이즈합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "reclaimPolicy: Delete | Retain",
          role: "새로 생길 `PV`가 물려받을 회수 정책입니다(기본값 `Delete`).",
          example: "reclaimPolicy: Retain",
        },
        {
          name: "allowVolumeExpansion",
          role: "`Bound` 상태 `PVC`의 용량 증설을 허용할지 정합니다(기본 `false`).",
          example: "allowVolumeExpansion: true",
        },
        {
          name: "persistentVolumeReclaimPolicy (PV)",
          role: "개별 `PV` 객체에 실제로 적용 중인 회수 정책 필드입니다.",
          example: "kubectl patch pv <pv> -p '{\"spec\":{\"persistentVolumeReclaimPolicy\":\"Retain\"}}'",
        },
      ],
      mentalModel:
        "`StorageClass`의 `reclaimPolicy`는 '공장에서 새로 나오는 금고의 기본 폐기 규정'입니다. 이미 출고된 금고(`PV`)의 규정을 바꾸려면 그 금고에 붙은 딱지(`persistentVolumeReclaimPolicy`)를 직접 고쳐야 합니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  SC["StorageClass: fast-ssd<br/>reclaimPolicy: Retain<br/>WaitForFirstConsumer"]:::accent -->|"클래스 참조"| PVC["PVC 생성 (Pending)<br/>첫 Pod 스케줄링 대기"]:::warn
  Pod["Pod 생성<br/>PVC 마운트 요청"] --> Sched["kube-scheduler<br/>최적 노드 및 Zone-A 선택"]
  PVC -.->|"Consumer 대기"| Sched
  Sched -->|"위치 결정 전달"| CSI["CSI Provisioner<br/>Zone-A에 10Gi 디스크 + PV 생성"]
  CSI -->|"1:1 Bound 완료"| Mounted["Pod 정상 실행<br/>볼륨 마운트 완료"]

  class SC accent
  class PVC warn`,
  diagramCaption:
    "WaitForFirstConsumer가 설정된 StorageClass는 Pod가 노드에 스케줄링될 때까지 PVC를 Pending으로 두었다가 해당 영역에 디스크와 PV를 생성해 바인딩합니다.",
  triageTable: [
    {
      symptom: "`PVC` `Pending` (`WaitForFirstConsumer`)",
      stage: "첫 Consumer 대기",
      command: "kubectl describe pvc <name>",
      cause: "`waiting for first consumer` 이벤트면 정상 대기 — 이 `PVC`를 쓰는 `Pod`를 띄우면 바인딩됨",
    },
    {
      symptom: "기본 `StorageClass` 생략 `PVC` 실패",
      stage: "API 서버 · 프로비저닝",
      command: "kubectl get sc",
      cause: "`is-default-class: \"true\"` 어노테이션이 2개 이상이거나 하나도 없음",
    },
    {
      symptom: "`StorageClass` 수정 시 업데이트 거부",
      stage: "StorageClass 변경 시",
      command: "kubectl get sc <name> -o yaml",
      cause: "`provisioner`, `parameters`, `volumeBindingMode`는 불변 필드라 삭제 후 재생성 필요",
    },
    {
      symptom: "`PVC` 용량 확장 미반영",
      stage: "볼륨 리사이즈 단계",
      command: "kubectl describe pvc <name>",
      cause: "`allowVolumeExpansion: true` 미설정이거나 `FileSystemResizePending` 상태에서 `Pod` 재시작 대기",
    },
  ],
  coreConcepts: [
    {
      title: "1. `StorageClass` 수정 불가 필드와 소급 적용 금지",
      summary:
        "`StorageClass`의 핵심 필드는 생성 후 바꿀 수 없으며, 정책 변경도 새 `PV`부터 적용됩니다.",
      bullets: [
        "`provisioner`, `parameters`, `volumeBindingMode`를 고치려면 삭제 후 재생성하거나 새 `StorageClass`를 만드세요.",
        "`reclaimPolicy` 수정은 기존 `PV`에 반영되지 않으므로 이미 있는 볼륨은 `kubectl patch pv`로 직접 바꾸세요.",
      ],
    },
    {
      title: "2. 기본(Default) `StorageClass` 안전하게 교체하기",
      summary:
        "`(default)` 어노테이션이 2개 이상 켜지면 `storageClassName`을 생략한 `PVC`가 실패하거나 엉뚱한 클래스에 붙습니다.",
      bullets: [
        "`kubectl get sc`로 `(default)` 개수를 확인한 뒤 기존 클래스의 `is-default-class`를 먼저 `\"false\"`로 내리세요.",
        "로컬 볼륨처럼 자동 생성을 안 쓰면서 지연 바인딩만 쓸 때는 `provisioner: kubernetes.io/no-provisioner`를 지정합니다.",
      ],
    },
    {
      title: "3. `WaitForFirstConsumer`의 정상 `Pending` 판별법",
      summary:
        "`PVC`만 먼저 올렸을 때 `STATUS`가 `Pending`이라고 해서 바인딩 오류인 것은 아닙니다.",
      bullets: [
        "`kubectl describe pvc` 이벤트에 `waiting for first consumer to be created before binding`이 뜨면 정상 대기입니다.",
        "이 `PVC`를 마운트하는 `Pod`가 스케줄링되면 몇 초 안에 자동으로 `Bound`로 전환됩니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "storageclass-retain-wait",
      title: "WaitForFirstConsumer · Retain 기반 StorageClass & PVC",
      description:
        "데이터를 지우고(`Retain`), `Pod` 배치 후 디스크를 만들며(`WaitForFirstConsumer`), 용량 확장까지 켠 실전 `StorageClass` 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "reclaimPolicy: Retain",
          note: "`PVC` 삭제 시 동적 생성된 `PV`와 디스크를 보존",
        },
        {
          token: "volumeBindingMode: WaitForFirstConsumer",
          note: "첫 `Pod`가 노드에 배치된 뒤 해당 존에 맞춰 볼륨 생성",
        },
        {
          token: "allowVolumeExpansion: true",
          note: "`Bound` 상태 `PVC` 용량 증설(`patch`) 허용",
        },
      ],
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
        "기본 `StorageClass` 설정을 안전하게 바꾸고, 이미 만들어진 `PV`의 회수 정책을 `Retain`으로 고치는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl get sc",
          note: "현재 `(default)`로 지정된 `StorageClass` 개수 확인",
        },
        {
          token: '"is-default-class":"false"',
          note: "새 기본 클래스를 켜기 전 기존 기본 클래스 먼저 해제",
        },
        {
          token: '"persistentVolumeReclaimPolicy":"Retain"',
          note: "이미 생성된 `PV`의 회수 정책은 직접 `patch`로 변경",
        },
      ],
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
        "확장이 켜진 `StorageClass`의 `PVC` 용량을 `10Gi`에서 `20Gi`로 늘리고 진행 상태를 확인합니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl patch pvc",
          note: "운영 중 `PVC` 용량 요청만 늘리는 안전한 부분 업데이트",
        },
        {
          token: '{"storage":"20Gi"}',
          note: "기존 `10Gi`보다 큰 용량만 가능(축소는 지원 안 됨)",
        },
        {
          token: "kubectl describe pvc",
          note: "`Resizing` 또는 `FileSystemResizePending` 진행 상태 확인",
        },
      ],
      code: `# PVC 용량 요청을 20Gi로 패치 (축소는 불가)
kubectl patch pvc db-data-pvc \\
  -p '{"spec":{"resources":{"requests":{"storage":"20Gi"}}}}'

# 확장 진행 상태(Resizing / FileSystemResizePending) 확인
kubectl describe pvc db-data-pvc`,
    },
  ],
  examTraps: [
    {
      trap: "`WaitForFirstConsumer` `StorageClass`로 `PVC`만 만든 뒤 `Pending` 상태만 보고 바인딩 실패로 착각함",
      reason:
        "`WaitForFirstConsumer`는 첫 번째 `Pod`가 노드에 배치될 때까지 일부러 `PV` 생성과 연결을 미룹니다.",
      fix: "`kubectl describe pvc` 이벤트에서 `waiting for first consumer` 문구를 확인한 뒤, 이 `PVC`를 쓰는 `Pod`를 띄우세요.",
    },
    {
      trap: "`StorageClass`의 `reclaimPolicy`를 `Retain`으로 바꿨으니 기존 `PV`도 보호될 거라 생각함",
      reason:
        "`StorageClass`는 새 `PV`를 만들 때만 참고됩니다. 이미 존재하는 `PV`의 정책은 자동으로 바뀌지 않습니다.",
      fix: "기존 볼륨을 보호하려면 `kubectl patch pv <pv-name> -p '{\"spec\":{\"persistentVolumeReclaimPolicy\":\"Retain\"}}'`로 직접 고치세요.",
    },
    {
      trap: "기존 기본 `StorageClass`를 끄지 않은 채 새 `StorageClass`에 `is-default-class: \"true\"`만 추가함",
      reason:
        "기본 클래스가 2개 이상이면 `storageClassName`을 비운 `PVC`가 생성 거부되거나 엉뚱한 곳에 연결됩니다.",
      fix: "기존 기본 클래스 어노테이션을 먼저 `\"false\"`로 바꾼 뒤 새 클래스를 `\"true\"`로 켜고 `kubectl get sc`로 확인하세요.",
    },
  ],
  watchChecklist: [
    "정적 프로비저닝과 `StorageClass` 동적 프로비저닝의 차이 및 `storageClassName: \"\"`의 뜻을 설명할 수 있습니다.",
    "`Immediate`와 `WaitForFirstConsumer`의 차이와 멀티 AZ에서 후자를 쓰는 이유를 압니다.",
    "`reclaimPolicy`의 `Delete`·`Retain` 차이와 이미 만든 `PV`의 정책을 고치는 방법을 압니다.",
    "`kubectl get sc`로 기본 `StorageClass`를 확인하고 어노테이션을 패치해 바꿀 수 있습니다.",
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
