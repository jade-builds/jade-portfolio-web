import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "state-persistence-volumes-and-pv-pvc",
  sectionId: "state-persistence",
  title: "PV · PVC 바인딩 생명주기와 AccessModes",
  subtitle:
    "컨테이너가 재시작돼도 데이터를 지키는 Volume 계층과 클러스터 저장소(PV)를 워크로드 요청서(PVC)에 연결하는 규칙",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "컨테이너 안의 파일은 컨테이너가 꺼지거나 `Pod`가 지워지면 바로 사라집니다. 이 문제를 풀기 위해 Kubernetes는 **저장소 공급과 요청을 분리**했습니다. 관리자가 실제 저장 공간인 `PersistentVolume`(`PV`, 클러스터 전체 자원)을 준비해 둡니다. 개발자는 필요한 용량과 접근 방식만 적은 `PersistentVolumeClaim`(`PVC`, 네임스페이스 자원)을 제출합니다. `Pod`는 `PV`를 몰라도 같은 네임스페이스의 `PVC` 이름(`claimName`)만 연결하면 됩니다. `PV`와 `PVC`가 연결(`Bound`)되려면 용량(`capacity`)뿐 아니라 `accessModes`, `volumeMode`, `storageClassName`이 모두 맞아야 합니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`PV`는 클러스터 저장소 자원이고 `PVC`는 같은 네임스페이스 `Pod`의 요청서입니다. 두 객체가 1:1 `Bound` 되어야 마운트됩니다.",
    },
    {
      label: "매칭 기준",
      text: "용량(`capacity`)뿐 아니라 `storageClassName`, `accessModes`, `volumeMode`, `selector`까지 모두 일치해야 연결됩니다.",
    },
    {
      label: "실전 포인트",
      text: "사용 중인 `PVC`는 `pvc-protection` 때문에 `Pod`부터 지워야 삭제되며, `Released` `PV`는 `claimRef`를 비워야 재사용됩니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "ephemeral-vs-persistent-volumes",
      term: "임시 Volume(`emptyDir` · `hostPath`) vs 영속 스토리지(`PV` / `PVC`)",
      englishTerm: "Storage Abstraction · Decoupled Provisioning",
      oneLineDef:
        "`emptyDir`과 `hostPath`는 `Pod`나 노드에 수명이 묶여 있습니다. 반면 `PV`와 `PVC`는 저장소 세부 구현을 `Pod`에서 떼어 내어 이식성과 데이터 보존을 보장합니다.",
      whyItExists:
        "컨테이너 디스크는 재시작 시 초기화되고, `Pod` YAML에 NFS나 클라우드 디스크 ID를 직접 적으면 환경마다 매니페스트를 다 고쳐야 합니다.",
      howItWorks: [
        "1단계 — 임시 공간 생성 (emptyDir): `Pod` 배치 시 생성되며 컨테이너 재시작엔 남지만 `Pod` 삭제 시 소멸합니다.",
        "2단계 — 노드 경로 연결 (hostPath): 노드 로컬 폴더를 그대로 연결하므로 `Pod`가 다른 노드로 옮겨지면 접근할 수 없습니다.",
        "3단계 — 영속 계층 분리 (PV · PVC): 저장소 세부 구현을 `Pod`에서 분리해 `Pod`가 재스케줄되어도 영속 데이터를 이어서 씁니다.",
      ],
      comparison: {
        title: "주요 Kubernetes 볼륨 유형별 수명과 특징 비교",
        headers: ["볼륨 유형", "데이터 수명", "대표 용도 및 주의점"],
        rows: [
          [
            "`emptyDir`",
            "`Pod` 수명과 동일 (컨테이너 재시작 시 유지)",
            "컨테이너 간 파일 공유, 임시 캐시 (`Pod` 삭제 시 소멸)",
          ],
          [
            "`hostPath`",
            "워커 노드 로컬 디스크에 남음",
            "노드 로그·소켓 접근용 (`Pod`가 다른 노드로 가면 접근 불가)",
          ],
          [
            "`PV` / `PVC`",
            "`Pod`·네임스페이스 삭제와 따로 제어 가능",
            "DB 등 상태 저장 앱의 표준 저장소 (`ReclaimPolicy`로 수명 제어)",
          ],
        ],
      },
      mentalModel:
        "`emptyDir`은 호텔 방 안의 메모장(체크아웃하면 버림)입니다. `hostPath`는 특정 지점의 창고 열쇠(다른 지점에서는 못 씀)입니다. `PVC`는 '10GB 금고 요청서', `PV`는 클러스터에 준비된 '실제 금고 칸'입니다.",
    },
    {
      id: "pv-pvc-binding-criteria",
      term: "`PV` · `PVC` 바인딩(Binding) 매칭 조건과 1:1 독점 규칙",
      englishTerm: "PV-PVC Control Loop · Matching Criteria",
      oneLineDef:
        "컨트롤러는 `PVC`와 `PV`를 1:1로 짝지을 때 용량만 보지 않습니다. `storageClassName`, `accessModes`, `volumeMode`, `selector`가 모두 맞아야 `Bound` 상태가 됩니다.",
      whyItExists:
        "용량만 보고 아무 `PV`나 연결하면 읽기·쓰기 방식 충돌이나 중복 마운트로 저장된 데이터가 손상됩니다.",
      howItWorks: [
        "1단계 — 미연결 탐색 (PV Controller): 새 `PVC`를 감지하고 `Available` 상태의 `PV` 후보를 탐색합니다.",
        "2단계 — 조건 필터링 (PV Controller): `storageClassName`, `accessModes`, `volumeMode`, `selector`가 모두 맞는 `PV`만 추립니다.",
        "3단계 — 최적 용량 선택 (PV Controller): 요청 용량 이상인 후보 중 남는 용량이 가장 적은 `PV`를 우선 선택합니다.",
        "4단계 — 양방향 바인딩 (PV Controller): `PV.spec.claimRef`와 `PVC.spec.volumeName`을 상호 기록해 `Bound`로 전환합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.capacity.storage (PV) / resources.requests.storage (PVC)",
          role: "`PV` 용량이 `PVC` 요청 용량보다 크거나 같아야 연결 후보가 됩니다.",
          example: "storage: 5Gi",
        },
        {
          name: "spec.storageClassName",
          role: "동적·정적 연결을 맞추는 키입니다(생략 시 기본 `StorageClass`가 붙음).",
          example: "storageClassName: \"\" (정적 연결)",
        },
        {
          name: "spec.selector.matchLabels",
          role: "`PVC`가 특정 라벨을 가진 `PV`만 골라서 연결하도록 제한합니다.",
          example: "tier: gold",
        },
        {
          name: "spec.volumeMode",
          role: "폴더 마운트(`Filesystem`)인지 원시 블록 장치(`Block`)인지 정합니다.",
          example: "volumeMode: Filesystem",
        },
      ],
      mentalModel:
        "`PVC`는 '조건이 적힌 구인 공고', `PV`는 '스펙이 적힌 지원자'입니다. 희망 연봉(용량)만 맞는다고 계약되지 않습니다. 근무 형태(`accessModes`)와 직군(`storageClassName`)까지 모두 맞아야 1:1 계약(`Bound`)이 성사됩니다.",
    },
    {
      id: "access-modes-and-pod-mount",
      term: "`AccessModes` (`RWO` · `ROX` · `RWX` · `RWOP`)와 `Pod` 마운트",
      englishTerm: "Volume AccessModes · Node-Level Attachment",
      oneLineDef:
        "`AccessModes`는 볼륨을 어느 범위의 노드와 `Pod`가 동시에 읽고 쓸 수 있는지 정하는 규칙입니다. 사용하는 스토리지 드라이버가 지원하는 모드만 쓸 수 있습니다.",
      whyItExists:
        "클라우드 블록 디스크를 여러 노드에 동시에 붙여 쓰면 파일 잠금 충돌로 파일시스템이 망가지므로 접근 범위를 강제해야 합니다.",
      howItWorks: [
        "1단계 — 접근 모드 매칭 (PV Controller): `PVC`에 적은 `accessModes`를 지원하는 `PV`와 1:1로 짝짓습니다.",
        "2단계 — 볼륨 마운트 (kubelet): `Pod`가 노드에 배치되면 스토리지 드라이버를 통해 노드와 컨테이너에 마운트합니다.",
        "3단계 — 배타 잠금 충돌 (Attach Controller): 타 노드가 `RWO` 볼륨을 선점 중이면 새 노드의 `Pod`는 `Multi-Attach error`로 대기합니다.",
      ],
      comparison: {
        title: "`AccessModes` 4종 동시 접근 범위 비교",
        headers: ["`AccessMode`", "동시 마운트 허용 범위", "대표 스토리지 · 주의점"],
        rows: [
          [
            "`ReadWriteOnce` (`RWO`)",
            "한 번에 **단일 노드**에서 읽기·쓰기",
            "블록 디스크 기본값 (같은 노드의 여러 `Pod`는 공유 가능)",
          ],
          [
            "`ReadOnlyMany` (`ROX`)",
            "**여러 노드**에서 동시에 읽기 전용",
            "공통 에셋·AI 모델 배포 (쓰기 불가)",
          ],
          [
            "`ReadWriteMany` (`RWX`)",
            "**여러 노드**에서 동시에 읽기·쓰기",
            "NFS, CephFS, EFS 등 공유 파일시스템 필수",
          ],
          [
            "`ReadWriteOncePod` (`RWOP`)",
            "클러스터 전체에서 **딱 1개 `Pod`**만 읽기·쓰기",
            "CSI 드라이버 필요 (같은 노드 타 `Pod` 접근도 차단)",
          ],
        ],
      },
      mentalModel:
        "`RWO`는 '한 지점 건물(Node) 안에서 같이 쓰는 열쇠'입니다. `RWOP`는 '딱 한 사람(`Pod`)만 여는 개인 금고'이고, `RWX`는 '여러 지점(Nodes)에서 동시에 편집하는 공유 문서'입니다.",
    },
    {
      id: "pv-pvc-lifecycle-phases",
      term: "`PV` 생명주기 4단계(`Available` · `Bound` · `Released`)와 삭제 보호",
      englishTerm: "PV Phases · Storage Object in Use Protection",
      oneLineDef:
        "`PV`는 `Available` → `Bound` → `Released` 순서로 바뀝니다. `Released` 상태 `PV`는 이전 데이터가 남아 있어 새 `PVC`가 바로 못 붙고, 사용 중인 볼륨은 보호 잠금(Finalizer)으로 삭제가 지연됩니다.",
      whyItExists:
        "사용 중인 볼륨을 실수로 지워 데이터가 소실되거나, 이전 데이터가 남은 `PV`가 다른 네임스페이스에 재할당되어 유출될 위험이 있습니다.",
      howItWorks: [
        "1단계 — 생성 및 바인딩 (PV Controller): `Available`로 대기하던 `PV`가 `PVC`와 짝이 맞으면 `Bound` 상태로 전환됩니다.",
        "2단계 — 삭제 보호 (Finalizer): `Pod`가 마운트 중일 때는 `pvc-protection` 잠금 때문에 `PVC` 삭제가 `Terminating`에 머뭅니다.",
        "3단계 — 회수 전환 (Retain Policy): `Pod` 제거 후 `PVC`가 지워지면 `Retain` 정책의 `PV`는 이전 `claimRef`를 남긴 채 `Released`가 됩니다.",
        "4단계 — 수동 초기화 (관리자): 데이터를 확인한 뒤 `spec.claimRef`를 비워야 `PV`가 다시 `Available`로 돌아옵니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubernetes.io/pvc-protection",
          role: "`Pod`가 마운트 중인 `PVC`가 바로 삭제되지 않게 막는 기본 잠금(Finalizer)입니다.",
          example: "STATUS: Terminating (참조 Pod 삭제 시 해제)",
        },
        {
          name: "kubernetes.io/pv-protection",
          role: "`PVC`에 연결된 `PV`가 먼저 삭제되지 않게 막는 기본 잠금입니다.",
          example: "PVC 먼저 삭제 후 PV 삭제 가능",
        },
        {
          name: "spec.claimRef",
          role: "`PV`가 기억하는 이전 `PVC` 정보입니다(`Released` 재사용 시 비워야 함).",
          example: "kubectl patch pv <pv> -p '{\"spec\":{\"claimRef\": null}}'",
        },
      ],
      mentalModel:
        "`Released` 상태는 '전 세입자가 짐을 뺐지만 집주인이 아직 청소를 안 한 빈방'입니다. 집주인이 옛날 명패(`claimRef`)를 떼고 청소해야 다시 `Available` 상태가 됩니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  subgraph NS["Namespace: app-ns"]
    direction LR
    Pod["Pod: web-app<br/>mountPath: /data"] -->|"claimName 참조"| PVC["PVC: pvc-data<br/>requests: 2Gi<br/>STATUS: Bound"]:::accent
    PVC -.->|"pvc-protection"| Prot["Finalizer 보호<br/>Pod 사용 중이면 Terminating 대기"]:::warn
  end
  subgraph Cluster["Cluster-Scoped 자원"]
    direction LR
    PV["PV: pv-data<br/>capacity: 5Gi<br/>RWO · SC: manual"] -->|"물리 저장소 연결"| Disk[("실제 백엔드 스토리지<br/>hostPath / NFS / CSI")]
  end
  PVC <-->|"1:1 Bound<br/>용량·모드·SC 일치"| PV

  class PVC accent
  class Prot warn`,
  diagramCaption:
    "Pod는 같은 네임스페이스의 PVC를 마운트하고, PVC는 용량과 접근 모드·StorageClass가 맞는 클러스터 PV와 1:1로 바인딩됩니다.",
  triageTable: [
    {
      symptom: "`PVC` `Pending` 지속",
      stage: "PV-PVC 바인딩 대기",
      command: "kubectl describe pvc <name>",
      cause: "`storageClassName`, `accessModes`, `volumeMode` 불일치 또는 요청 용량을 채울 `PV` 없음",
    },
    {
      symptom: "`PVC` `Terminating` 멈춤",
      stage: "볼륨 삭제 보호",
      command: "kubectl get pods -A -o wide",
      cause: "`kubernetes.io/pvc-protection` Finalizer 작동 — 아직 이 `PVC`를 쓰는 `Pod`가 실행 중",
    },
    {
      symptom: "`PV`가 `Released`라 새 `PVC` 연결 실패",
      stage: "Retain 정책 회수 후",
      command: "kubectl get pv <name>",
      cause: "이전 `spec.claimRef`가 남아 재바인딩 차단됨(`claimRef` 제거 시 `Available` 전환)",
    },
    {
      symptom: "`ContainerCreating` (`Multi-Attach error`)",
      stage: "노드 볼륨 연결",
      command: "kubectl describe pod <name>",
      cause: "다른 노드에 살아 있는 `Pod`가 이미 `RWO` 볼륨을 선점 중",
    },
  ],
  coreConcepts: [
    {
      title: "1. `PV`·`PVC` 스코프와 `Pod` 마운트 연결",
      summary:
        "`PV`는 클러스터 전역 자원이지만 `PVC`와 `Pod`는 반드시 같은 네임스페이스 안에 두어야 합니다.",
      bullets: [
        "`PV`는 `-n` 없이 `kubectl get pv`로 조회하고, `Pod`의 `claimName`은 같은 네임스페이스의 `PVC`를 가리킵니다.",
        "마운트 경로는 `containers[*].volumeMounts[*].mountPath`로 정하며, 필요 시 `readOnly: true`로 쓰기를 막습니다.",
      ],
    },
    {
      title: "2. 정적 연결 `Pending` 함정 피하기",
      summary:
        "`PVC`가 `Pending`에 멈춘다면 `storageClassName`, `accessModes`, `capacity` 세 가지부터 대조하세요.",
      bullets: [
        "기본 `StorageClass`가 자동 지정되지 않도록 정적 `PV`·`PVC` 양쪽에 같은 `storageClassName`(예: `\"\"` 또는 `manual`)을 적으세요.",
        "특정 `PV`를 콕 집어 연결해야 할 때는 `PVC`에 `spec.volumeName: <pv-name>`을 직접 명시하세요.",
      ],
    },
    {
      title: "3. 사용 중인 볼륨 보호 잠금과 안전한 삭제 순서",
      summary:
        "실행 중인 `Pod`가 붙은 `PVC`를 먼저 지우면 `Terminating`에 걸려 프롬프트가 멈춥니다.",
      bullets: [
        "항상 **`Pod`(또는 `Deployment`) 삭제 → `PVC` 삭제 → `PV` 삭제** 순서를 지키세요.",
        "`kubectl delete pvc`가 멈추면 `Ctrl+C`로 빠져나온 뒤, 연결된 `Pod`부터 찾아서 지우세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "pv-pvc-pod-static",
      title: "정적 PV · PVC 생성 및 Pod 마운트 전체 YAML",
      description:
        "같은 `storageClassName`과 `accessModes`를 맞춰 `Bound` 시킨 뒤 `Pod`의 `/usr/share/nginx/html`에 연결하는 표준 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "persistentVolumeReclaimPolicy: Retain",
          note: "`PVC` 삭제 시 데이터를 지우지 않고 `Released` 상태로 보존",
        },
        {
          token: "storageClassName: manual",
          note: "`PV`와 `PVC` 양쪽에 동일 클래스명을 맞춰 정적 바인딩 고정",
        },
        {
          token: "claimName: app-pvc",
          note: "같은 네임스페이스의 `PVC`를 `Pod` 볼륨으로 연결",
        },
      ],
      code: `apiVersion: v1
kind: PersistentVolume
metadata:
  name: app-pv
spec:
  capacity:
    storage: 1Gi
  volumeMode: Filesystem
  accessModes:
    - ReadWriteOnce
  persistentVolumeReclaimPolicy: Retain
  storageClassName: manual
  hostPath:
    path: /mnt/data
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: app-pvc
  namespace: default
spec:
  storageClassName: manual
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 500Mi
---
apiVersion: v1
kind: Pod
metadata:
  name: web-storage
  namespace: default
spec:
  containers:
    - name: nginx
      image: nginx:1.27
      volumeMounts:
        - name: app-storage
          mountPath: /usr/share/nginx/html
  volumes:
    - name: app-storage
      persistentVolumeClaim:
        claimName: app-pvc`,
    },
    {
      id: "pv-pvc-verify-bash",
      title: "PV/PVC 바인딩 상태 확인 및 Terminating 원인 진단",
      description:
        "`PVC`가 `Pending`이나 `Terminating`에서 멈췄을 때 10초 안에 원인을 찾는 명령 묶음입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl get pv,pvc -A",
          note: "`PV`·`PVC` 용량·접근 모드·`StorageClass`·상태를 한눈에 대조",
        },
        {
          token: "kubectl describe pvc",
          note: "`Pending` 시 매칭 실패 `Events` 사유 확인",
        },
        {
          token: "df -h /usr/share/nginx/html",
          note: "컨테이너 내부 경로에 볼륨이 실제로 마운트되었는지 검증",
        },
      ],
      code: `# PV와 PVC의 CAPACITY, ACCESS MODES, STATUS, STORAGECLASS 한눈에 비교
kubectl get pv,pvc -A

# PVC가 Pending일 때 매칭 실패 사유(Events) 확인
kubectl describe pvc app-pvc

# Pod 내부에 볼륨이 정상 마운트되었는지 확인
kubectl exec web-storage -- df -h /usr/share/nginx/html

# Terminating에 걸린 PVC를 사용 중인 Pod가 있는지 조회
kubectl get pods -A -o jsonpath='{range .items[*]}{.metadata.namespace}{"/"}{.metadata.name}{" -> "}{.spec.volumes[*].persistentVolumeClaim.claimName}{"\\n"}{end}'`,
    },
    {
      id: "released-pv-reuse",
      title: "Released 상태의 PV를 다시 Available로 되돌리기 (Retain 정책)",
      description:
        "`Retain` 정책의 `PV`에서 `PVC`를 지워 `Released`가 됐을 때, `spec.claimRef`를 지워 다시 쓸 수 있게 복구합니다.",
      language: "bash",
      highlights: [
        {
          token: "--type=json",
          note: "JSON Patch 문법으로 특정 하위 필드(`claimRef`) 제거",
        },
        {
          token: '"op": "remove"',
          note: "이전 `PVC` 참조 기록을 삭제해 `Available` 상태로 복귀",
        },
        {
          token: '"/spec/claimRef"',
          note: "`Released` 상태의 `PV`를 재사용하기 위해 비우는 대상 경로",
        },
      ],
      code: `# 현재 PV 상태 및 claimRef 확인
kubectl get pv app-pv

# spec.claimRef 제거 → STATUS가 Released에서 Available로 전환됨
kubectl patch pv app-pv --type=json -p='[{"op": "remove", "path": "/spec/claimRef"}]'

# 상태 재확인
kubectl get pv app-pv`,
    },
  ],
  examTraps: [
    {
      trap: "`PVC`에서 `storageClassName`을 비웠는데 `PV`의 값이 `\"\"`나 `manual`이라 계속 `Pending`에 멈춤",
      reason:
        "클러스터에 `(default)`가 붙은 `StorageClass`가 있으면, `storageClassName`을 비운 `PVC`에 기본 클래스 이름이 자동으로 들어갑니다.",
      fix: "정적 `PV`에 붙일 때는 `PV`와 `PVC` 양쪽에 같은 `storageClassName`(또는 둘 다 `\"\"`)을 적으세요.",
    },
    {
      trap: "`PVC`에 `namespace`를 빼먹어 `Pod`가 있는 곳이 아닌 `default` 네임스페이스에 생성함",
      reason:
        "`PV`는 클러스터 전체 자원이지만 `PVC`는 네임스페이스 자원입니다. `Pod`는 다른 네임스페이스의 `PVC`를 붙일 수 없습니다.",
      fix: "`kubectl describe pod` 이벤트에서 `not found`가 보이면 `PVC`의 `metadata.namespace`를 확인하세요.",
    },
    {
      trap: "`Pod`가 실행 중인데 `kubectl delete pvc`를 먼저 실행해 터미널이 멈춤",
      reason:
        "`kubernetes.io/pvc-protection` 잠금(Finalizer)이 사용 중인 `PVC` 삭제를 막기 때문입니다.",
      fix: "항상 `Pod`나 `Deployment`를 먼저 지워 볼륨 연결을 끊은 다음 `PVC`를 지우세요.",
    },
    {
      trap: "`STATUS`가 `Released`인 `PV`에 새 `PVC`가 자동으로 연결될 거라 생각함",
      reason:
        "`Released` `PV`는 이전 `spec.claimRef`와 데이터가 남아 있어 보안상 새 `PVC`에 자동으로 붙지 않습니다.",
      fix: "새 `PV`를 만들거나, 기존 데이터를 유지해 다시 쓰려면 `spec.claimRef`를 지워 `Available`로 되돌리세요.",
    },
  ],
  watchChecklist: [
    "`emptyDir`, `hostPath`, `PV`/`PVC` 각각의 데이터 수명과 알맞은 용도를 구분할 수 있습니다.",
    "`PV`와 `PVC`가 `Bound` 되기 위해 일치해야 하는 4가지 조건(`capacity`, `accessModes`, `volumeMode`, `storageClassName`)을 말할 수 있습니다.",
    "`RWO`, `ROX`, `RWX`, `RWOP`의 차이를 노드 단위와 `Pod` 단위로 설명할 수 있습니다.",
    "사용 중인 `PVC`를 지울 때 `Terminating`에 걸리는 이유(`pvc-protection`)와 해결 순서를 압니다.",
    "`Pod` YAML의 `claimName`과 `mountPath`를 실수 없이 연결할 수 있습니다.",
  ],
  officialDocs: [
    {
      label: "Storage — Persistent Volumes",
      url: "https://kubernetes.io/docs/concepts/storage/persistent-volumes/",
    },
    {
      label: "Storage — Volumes",
      url: "https://kubernetes.io/docs/concepts/storage/volumes/",
    },
    {
      label: "Tasks — Configure a Pod to Use a PersistentVolume for Storage",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-persistent-volume-storage/",
    },
  ],
};
