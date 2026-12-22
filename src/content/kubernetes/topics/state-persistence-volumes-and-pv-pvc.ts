import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "state-persistence-volumes-and-pv-pvc",
  sectionId: "state-persistence",
  title: "PV · PVC 바인딩 생명주기와 AccessModes",
  subtitle:
    "컨테이너 재시작에도 데이터를 보존하는 Volume 계층과 클러스터 스토리지(PV)를 워크로드 요청(PVC)에 연결하는 바인딩 규칙",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "컨테이너 내부 파일시스템은 컨테이너가 재시작되거나 Pod가 삭제되면 즉시 사라지는 휘발성입니다. 이를 해결하는 Kubernetes 스토리지 모델의 핵심은 '공급과 요청의 분리'입니다. 클러스터 관리자나 프로비저너가 실제 저장 공간인 `PersistentVolume(PV, 클러스터 스코프)`을 준비하고, 애플리케이션 개발자는 필요한 용량과 접근 모드만 적은 `PersistentVolumeClaim(PVC, 네임스페이스 스코프)`을 제출합니다. Pod는 PV를 직접 알 필요 없이 자신의 네임스페이스에 있는 PVC의 `claimName`만 참조합니다. 시청 전 가장 먼저 기억할 점은 PV와 PVC가 `Bound` 되려면 용량(`capacity`)뿐 아니라 `accessModes`, `volumeMode`, `storageClassName`이 모두 호환되어야 한다는 것입니다.",
  deepDiveConcepts: [
    {
      id: "ephemeral-vs-persistent-volumes",
      term: "임시 Volume(`emptyDir` · `hostPath`) vs 영속 스토리지(`PV` / `PVC`)",
      englishTerm: "Storage Abstraction · Decoupled Provisioning",
      oneLineDef:
        "`emptyDir`·`hostPath`는 Pod/Node에 수명이 묶인 직접 참조 볼륨인 반면, `PV`/`PVC`는 물리 스토리지 세부 구현을 Pod 명세에서 분리해 이식성과 데이터 영속성을 보장하는 2계층 추상화입니다.",
      whyItExists:
        "Pod 매니페스트 안에 NFS 서버 주소나 클라우드 디스크 ID를 직접 적으면 개발·스테이징·운영 클러스터마다 YAML을 전부 고쳐야 합니다. `PVC`라는 추상 요청서와 `PV`라는 실제 자원 객체를 분리하면, 동일한 Pod/Deployment 매니페스트가 어떤 환경에서도 각 클러스터의 스토리지 백엔드에 유연하게 바인딩됩니다.",
      howItWorks: [
        "컨테이너 로컬 디스크의 한계: 컨테이너의 쓰기 가능 레이어는 컨테이너 크래시로 재시작될 때 초기화됩니다. 반면 Pod 스펙의 `volumes`는 Pod의 수명 또는 그 이상으로 유지됩니다.",
        "`emptyDir`: Pod가 노드에 스케줄링될 때 빈 디렉터리로 생성되며, 동일 Pod 내 여러 컨테이너가 파일을 공유할 때 사용합니다. Pod 내 컨테이너가 재시작돼도 유지되지만 Pod 자체가 삭제되면 데이터도 삭제됩니다.",
        "`hostPath`: 워커 노드의 로컬 파일/디렉터리(`/var/log` 등)를 직접 마운트합니다. 노드가 바뀌면 데이터가 없으므로 일반 앱에는 비권장되며 로그 수집 DaemonSet 등에 제한적으로 사용됩니다.",
        "`PV`(Cluster-scoped)와 `PVC`(Namespace-scoped): PV는 클러스터 전체 자원으로서 물리 스토리지 유형(CSI, NFS, Local 등)과 용량을 정의하고, PVC는 특정 네임스페이스 내에서 해당 PV를 점유하는 요청서 역할을 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.volumes[*].persistentVolumeClaim.claimName",
          role: "Pod가 동일 네임스페이스의 PVC를 참조하는 연결 필드",
          example: "claimName: app-data-pvc",
        },
        {
          name: "spec.containers[*].volumeMounts[*].mountPath",
          role: "컨테이너 내부 파일시스템에 볼륨이 붙을 절대 경로",
          example: "mountPath: /var/lib/postgresql/data",
        },
        {
          name: "emptyDir.medium",
          role: "기본 디스크(`\"\"`) 대신 노드 RAM 기반 tmpfs(`Memory`) 사용 여부",
          example: "medium: Memory",
        },
        {
          name: "hostPath.type",
          role: "호스트 경로 존재 여부 사전 검증 (`DirectoryOrCreate`, `File` 등)",
          example: "type: DirectoryOrCreate",
        },
      ],
      comparison: {
        title: "주요 Kubernetes 볼륨 유형별 수명과 스코프 비교",
        headers: ["볼륨 유형", "데이터 수명", "대표 용도 및 주의점"],
        rows: [
          [
            "`emptyDir`",
            "Pod 수명과 동일 (컨테이너 재시작 시 유지)",
            "컨테이너 간 파일 공유, 임시 캐시 (Pod 삭제 시 소멸)",
          ],
          [
            "`hostPath`",
            "Worker Node 로컬 디스크에 영구 잔존",
            "노드 로그·소켓 접근용; 다른 노드로 재스케줄링 시 접근 불가",
          ],
          [
            "`PV` / `PVC`",
            "Pod·네임스페이스 삭제와 독립적으로 제어",
            "DB·상태 저장 앱의 표준 영속 스토리지 (`ReclaimPolicy`로 수명 제어)",
          ],
        ],
      },
      mentalModel:
        "`emptyDir`은 호텔 객실 안의 메모장(체크아웃하면 폐기), `hostPath`는 특정 지점 창고 열쇠(다른 지점으로 이동하면 못 씀), `PVC`는 '10GB 금고 1칸 요청서'이고 `PV`는 클러스터에 실제로 준비된 '금고 칸'입니다.",
    },
    {
      id: "pv-pvc-binding-criteria",
      term: "PV · PVC 바인딩(Binding) 매칭 조건과 1:1 점유 규칙",
      englishTerm: "PV-PVC Control Loop · Matching Criteria",
      oneLineDef:
        "Kubernetes의 PersistentVolume 컨트롤러는 `PVC`와 `PV`를 1:1로 독점 바인딩하며, 용량 조건뿐 아니라 `storageClassName`, `accessModes`, `volumeMode`, `selector`가 모두 맞아야 `Bound` 상태로 전이됩니다.",
      whyItExists:
        "여러 PVC가 같은 PV에 중복 연결되거나, 읽기/쓰기 모드가 맞지 않는 스토리지가 연결되면 데이터 손상과 마운트 오류가 발생합니다. 컨트롤러 루프가 바인딩 시점에 호환성을 엄격히 검증하고 `spec.claimRef`를 기록해 1:1 독점을 보장합니다.",
      howItWorks: [
        "1단계 — `storageClassName` 정확 일치: PVC와 PV의 `spec.storageClassName` 값이 정확히 같아야 합니다. 정적 바인딩 시 클러스터 기본 StorageClass가 가로채지 않도록 양쪽 모두 명시적으로 빈 문자열 `\"\"` 또는 동일한 클래스명을 맞추는 것이 안전합니다.",
        "2단계 — `accessModes` 및 `volumeMode` 호환: PV의 `accessModes`는 PVC가 요구하는 모든 접근 모드를 포함해야 하며(예: PVC가 `RWO`면 `RWO` 또는 `RWO+RWX` 지원 PV 가능), `volumeMode`(`Filesystem` 기본값 vs `Block`)도 일치해야 합니다.",
        "3단계 — `capacity` 충족 및 최소 초과 선택: PV의 `capacity.storage`는 PVC의 `resources.requests.storage` 이상이어야 합니다. 후보 PV가 여러 개이면 요청 용량보다 큰 PV 중 가장 작은 PV(Best-fit)를 우선 선택합니다.",
        "4단계 — 선택적 `selector` / `volumeName` 필터링: PVC에 `spec.selector.matchLabels`를 지정하면 해당 라벨을 가진 PV만 후보가 되며, `spec.volumeName`을 명시하면 특정 PV와 직접 결합할 수 있습니다.",
        "5단계 — 양방향 참조 기록: 매칭이 성사되면 PV의 `spec.claimRef`에 PVC 정보가, PVC의 `spec.volumeName`에 PV 이름이 기록되며 두 객체 모두 `STATUS: Bound`가 됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.capacity.storage (PV) / resources.requests.storage (PVC)",
          role: "PV 용량 ≥ PVC 요청 용량일 때만 바인딩 후보가 됨",
          example: "storage: 5Gi",
        },
        {
          name: "spec.storageClassName",
          role: "동적·정적 프로비저닝 매칭 키 (생략 시 클러스터 기본 StorageClass 적용)",
          example: "storageClassName: \"\" (정적 바인딩)",
        },
        {
          name: "spec.selector.matchLabels",
          role: "PVC가 특정 라벨이 붙은 PV만 선별해 바인딩하도록 제한",
          example: "tier: gold",
        },
        {
          name: "spec.volumeMode",
          role: "디렉터리 마운트(`Filesystem`) 또는 원시 블록 장치(`Block`) 지정",
          example: "volumeMode: Filesystem",
        },
      ],
      comparison: {
        title: "PVC가 `Pending`에 멈추는 대표 원인 3가지 비교",
        headers: ["불일치 항목", "현상", "즉시 해결 방법"],
        rows: [
          [
            "`storageClassName` 누락/불일치",
            "PV는 `\"\"`인데 PVC에서 생략해 기본 SC가 개입",
            "PVC에 `storageClassName: \"\"` 또는 PV와 동일한 이름 명시",
          ],
          [
            "`accessModes` 불일치",
            "PVC는 `RWX` 요청, PV는 `RWO`만 지원",
            "지원 가능한 `accessModes`로 맞추거나 백엔드 변경",
          ],
          [
            "`capacity` 부족",
            "PVC 요청 `10Gi` > 가용 PV `5Gi`",
            "PVC 요청 용량을 낮추거나 더 큰 PV 생성",
          ],
        ],
      },
      mentalModel:
        "PVC는 '조건이 적힌 구인 공고', PV는 '스펙이 적힌 지원자'입니다. 희망 연봉(용량)만 맞는다고 채용되는 게 아니라 근무 형태(`accessModes`)와 직군(`storageClassName`)까지 모두 일치해야 1:1 계약(`Bound`)이 체결됩니다.",
    },
    {
      id: "access-modes-and-pod-mount",
      term: "AccessModes (`RWO` · `ROX` · `RWX` · `RWOP`)와 Pod 마운트",
      englishTerm: "Volume AccessModes · Node-Level Attachment",
      oneLineDef:
        "`AccessModes`는 스토리지 볼륨을 '어느 범위의 노드와 Pod가 읽기/쓰기로 동시 마운트할 수 있는지' 정의하는 계약으로, 사용하는 스토리지 드라이버가 지원하는 모드만 선언할 수 있습니다.",
      whyItExists:
        "클라우드 블록 디스크(EBS, PD 등)는 파일시스템 잠금 문제로 한 번에 한 노드에만 붙을 수 있는 반면, 공유 파일시스템(NFS, EFS)은 여러 노드의 Pod가 동시에 쓸 수 있습니다. `AccessModes`는 스케줄러와 볼륨 컨트롤러가 불가능한 다중 마운트를 시도하지 않도록 제약합니다.",
      howItWorks: [
        "`ReadWriteOnce (RWO)`: 단일 **노드**에서 읽기/쓰기로 마운트할 수 있습니다. 주의할 점은 같은 노드 위에 스케줄링된 여러 Pod는 동일한 RWO PVC를 동시에 마운트할 수 있다는 것입니다.",
        "`ReadOnlyMany (ROX)`: 여러 노드에서 동시에 읽기 전용으로 마운트할 수 있습니다. 정적 에셋이나 모델 가중치 배포에 적합합니다.",
        "`ReadWriteMany (RWX)`: 여러 노드에서 동시에 읽기/쓰기로 마운트할 수 있습니다. NFS, CephFS, EFS 같은 네트워크 파일시스템 백엔드가 필요합니다.",
        "`ReadWriteOncePod (RWOP)`: 클러스터 전체에서 단 하나의 **Pod**만 읽기/쓰기로 마운트할 수 있습니다(CSI 드라이버 지원 필요). 같은 노드 내 다른 Pod의 접근까지 차단할 때 사용합니다.",
        "Pod 연결 규칙: Pod는 반드시 PVC와 **같은 Namespace**에 존재해야 하며, `spec.volumes[*].persistentVolumeClaim.claimName`으로 연결합니다. 필요 시 컨테이너 `volumeMounts[*].readOnly: true`로 Pod 단에서 쓰기를 막을 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "ReadWriteOnce (RWO)",
          role: "단일 노드 읽기/쓰기 (블록 스토리지 기본 모드)",
          example: "accessModes: [ReadWriteOnce]",
        },
        {
          name: "ReadOnlyMany (ROX)",
          role: "다중 노드 읽기 전용 마운트",
          example: "accessModes: [ReadOnlyMany]",
        },
        {
          name: "ReadWriteMany (RWX)",
          role: "다중 노드 동시 읽기/쓰기 (NFS 등 공유 FS 필요)",
          example: "accessModes: [ReadWriteMany]",
        },
        {
          name: "ReadWriteOncePod (RWOP)",
          role: "단일 Pod 단독 읽기/쓰기 (CSI 전용)",
          example: "accessModes: [ReadWriteOncePod]",
        },
      ],
      mentalModel:
        "`RWO`는 '한 건물(Node) 안에서 공유하는 열쇠', `RWOP`는 '오직 한 사람(Pod)만 들어가는 개인 금고', `RWX`는 '여러 지점(Nodes)에서 동시에 편집하는 클라우드 문서'로 구분하세요.",
    },
    {
      id: "pv-pvc-lifecycle-phases",
      term: "PV 생명주기 4단계(`Available` · `Bound` · `Released`)와 Protection Finalizer",
      englishTerm: "PV Phases · Storage Object in Use Protection",
      oneLineDef:
        "PV는 `Available` → `Bound` → `Released` 순서로 전이되며, `Released` 상태의 PV는 이전 데이터가 남아 있어 새 PVC가 자동으로 재바인딩되지 않고, 사용 중인 PV/PVC는 Finalizer에 의해 즉시 삭제가 차단됩니다.",
      whyItExists:
        "이전 테넌트가 쓰던 디스크가 PVC 삭제 직후 곧바로 다른 네임스페이스의 새 PVC에 자동 연결되면 심각한 데이터 유출 사고가 납니다. 또한 Pod가 아직 쓰고 있는 PVC를 실수로 `delete` 했을 때 디스크가 날아가면 프로세스가 손상되므로 Kubernetes가 Finalizer로 보호합니다.",
      howItWorks: [
        "`Available`: 생성 직후 아직 어떤 PVC에도 바인딩되지 않은 대기 상태입니다.",
        "`Bound`: 특정 PVC와 1:1 매칭되어 `spec.claimRef`가 채워진 상태입니다.",
        "`Released`: 바인딩된 PVC가 삭제됐지만, `persistentVolumeReclaimPolicy: Retain` 등으로 인해 물리 데이터와 이전 `claimRef` 기록이 남아 있어 클러스터가 자원을 회수하지 않은 상태입니다. 다른 PVC는 `Released` PV에 바인딩할 수 없습니다.",
        "`Failed`: `Delete` 정책 등에서 자동 회수 작업이 실패했을 때 전이됩니다.",
        "`StorageObjectInUseProtection` Finalizer: Pod가 사용 중인 PVC를 삭제하거나, PVC에 바인딩된 PV를 삭제하면 상태가 `Terminating`에 머뭅니다. `kubectl describe` 시 `Finalizers: [kubernetes.io/pvc-protection]`(또는 `pv-protection`)이 보이며, 참조 중인 Pod/PVC를 먼저 지워야 비로소 삭제가 완료됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubernetes.io/pvc-protection",
          role: "Pod가 마운트 중인 PVC가 즉시 삭제되는 것을 막는 기본 Finalizer",
          example: "STATUS: Terminating (참조 Pod 삭제 시 해제)",
        },
        {
          name: "kubernetes.io/pv-protection",
          role: "PVC에 Bound된 PV가 먼저 삭제되는 것을 막는 기본 Finalizer",
          example: "PVC 먼저 삭제 후 PV 삭제 가능",
        },
        {
          name: "spec.claimRef",
          role: "PV가 기억하는 바인딩 대상 PVC 정보 (`Released` 재활용 시 수동 제거 필요)",
          example: "kubectl patch pv <pv> -p '{\"spec\":{\"claimRef\": null}}'",
        },
      ],
      mentalModel:
        "`Released` 상태는 '전 세입자가 짐만 빼고 퇴실했지만 아직 집주인이 청소를 안 한 빈방'과 같습니다. 집주인이 이전 세입자 명패(`claimRef`)를 떼고 청소해야 다시 `Available`이 됩니다.",
    },
  ],
  architectureDiagram: `  [ Namespace: app-ns ]                      [ Cluster-Scoped ]
  +-------------------------------+          +-------------------------------+
  | Pod: web-app                  |          | PersistentVolume: pv-data     |
  |  spec.containers[0]           |          |  capacity: 5Gi                |
  |   volumeMounts:               |          |  accessModes: [ReadWriteOnce] |
  |     mountPath: /data          |          |  storageClassName: ""         |
  |  spec.volumes:                |          |  reclaimPolicy: Retain        |
  |   - name: data-vol            |          |  status: Bound                |
  |     persistentVolumeClaim:    |          |  claimRef -> app-ns/pvc-data  |
  |       claimName: pvc-data ----+--+       +---------------+---------------+
  +-------------------------------+  |                       ^
                                     v                       | 1:1 Binding
  +-------------------------------+  |                       | (capacity, mode, SC 일치)
  | PersistentVolumeClaim         |<-+-----------------------+
  |  name: pvc-data               |
  |  requests.storage: 2Gi        |          +-------------------------------+
  |  accessModes: [ReadWriteOnce] |          | Physical Backend              |
  |  storageClassName: ""         |          |  hostPath / NFS / CSI Disk    |
  |  status: Bound                |          +-------------------------------+
  +-------------------------------+`,
  coreConcepts: [
    {
      title: "1. PV(Cluster-scoped) vs PVC(Namespace-scoped) 스코프 분리",
      summary:
        "PV에는 `metadata.namespace`가 없지만 PVC와 Pod는 반드시 같은 네임스페이스에 위치해야 합니다.",
      bullets: [
        "PV는 노드·스토리지와 마찬가지로 클러스터 전역 자원이므로 `-n` 옵션 없이 `kubectl get pv`로 조회합니다.",
        "PVC는 네임스페이스에 종속되므로 Pod의 `claimName`은 항상 Pod와 같은 네임스페이스 내의 PVC만 가리킬 수 있습니다.",
        "바인딩 시 PV 용량(`capacity`)은 PVC 요청(`requests`)보다 크거나 같아도 되며, 마운트되는 실제 크기는 PV의 용량을 따릅니다.",
      ],
    },
    {
      title: "2. 정적 바인딩 시 `storageClassName` 함정 피하기",
      summary:
        "클러스터에 기본 StorageClass가 설정되어 있으면 `storageClassName`을 생략한 PVC가 의도치 않게 동적 프로비저닝으로 흐를 수 있습니다.",
      bullets: [
        "미리 만들어 둔 PV(`storageClassName: \"\"` 또는 특정 이름)에 정적 바인딩하려면 PVC에도 정확히 같은 `storageClassName`을 적어야 합니다.",
        "수동으로 특정 PV에 꼭 묶어야 한다면 PVC에 `spec.volumeName: <pv-name>`을 직접 지정할 수도 있습니다(단, 접근 모드와 용량 조건은 여전히 만족해야 함).",
      ],
    },
    {
      title: "3. 사용 중인 볼륨 보호(Protection Finalizer)와 안전한 해제 순서",
      summary:
        "실행 중인 Pod가 연결된 PVC를 지우면 `Terminating` 상태로 걸려 시간 소모를 유발하기 쉽습니다.",
      bullets: [
        "항상 **Pod(또는 Deployment) 삭제 → PVC 삭제 → (필요 시) PV 삭제** 순서를 지키세요.",
        "만약 `kubectl delete pvc`가 프롬프트를 반환하지 않고 멈춰 있다면 `Ctrl+C` 후 `kubectl describe pvc`와 연결된 Pod를 찾아 먼저 종료해야 합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "pv-pvc-pod-static",
      title: "정적 PV · PVC 생성 및 Pod 마운트 전체 YAML",
      description:
        "동일한 `storageClassName`과 `accessModes`를 맞춰 `Bound` 시킨 뒤 Pod의 `/usr/share/nginx/html`에 마운트하는 CKAD 표준 패턴입니다.",
      language: "yaml",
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
        "PVC가 `Pending`이거나 `Terminating`에서 빠져나오지 못할 때 원인을 10초 안에 확인하는 명령 묶음입니다.",
      language: "bash",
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
        "`Retain` 정책의 PV에서 PVC를 삭제해 `Released`가 된 경우, `spec.claimRef`를 비우면 재바인딩 가능 상태로 복구됩니다.",
      language: "bash",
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
      trap: "PVC에서 `storageClassName`을 생략했는데 PV의 `storageClassName`은 `\"\"` 또는 `manual`이라 영원히 `Pending`에 멈춤",
      reason:
        "클러스터에 `(default)` 어노테이션이 붙은 StorageClass가 있으면 `storageClassName`을 생략한 PVC에 기본 StorageClass 이름이 자동 주입되므로 PV와 불일치합니다.",
      fix: "정적 PV에 바인딩할 때는 PV와 PVC 양쪽에 동일한 `storageClassName`(또는 양쪽 모두 `storageClassName: \"\"`)을 명시하세요.",
    },
    {
      trap: "PVC에 `namespace`를 빠뜨려 Pod가 있는 네임스페이스가 아닌 `default`에 PVC를 생성함",
      reason:
        "PV는 클러스터 스코프지만 PVC는 네임스페이스 스코프입니다. Pod는 다른 네임스페이스의 PVC를 마운트할 수 없어 `Pending` 상태(`persistentvolumeclaim not found`)가 됩니다.",
      fix: "`kubectl describe pod` Events에서 `not found`가 보이면 PVC의 `metadata.namespace`가 Pod와 동일한지 즉시 확인하세요.",
    },
    {
      trap: "Pod가 실행 중인 상태에서 PVC를 `kubectl delete pvc`로 먼저 지워 터미널이 무한 대기(Hang)함",
      reason:
        "`kubernetes.io/pvc-protection` Finalizer가 마운트 중인 PVC 삭제를 막기 때문입니다.",
      fix: "항상 Pod/Deployment를 먼저 삭제해 볼륨 언마운트가 끝난 뒤 PVC를 삭제하세요.",
    },
    {
      trap: "`kubectl get pv`에서 `STATUS`가 `Released`인 PV에 새 PVC가 자동으로 붙을 것이라 기대함",
      reason:
        "`Released` PV는 기존 `spec.claimRef`와 데이터가 남아 있으므로 보안상 새 PVC에 자동 바인딩되지 않습니다.",
      fix: "새 PV를 만들거나, 기존 데이터를 유지해 재사용해야 한다면 `spec.claimRef`를 제거해 `Available`로 되돌린 뒤 사용하세요.",
    },
  ],
  watchChecklist: [
    "`emptyDir`, `hostPath`, `PV/PVC` 각각의 데이터 수명과 적절한 사용 사례를 구분할 수 있다.",
    "PV와 PVC가 `Bound` 되기 위해 일치해야 하는 4가지 조건(`capacity`, `accessModes`, `volumeMode`, `storageClassName`)을 말할 수 있다.",
    "`RWO`, `ROX`, `RWX`, `RWOP`의 차이를 노드 단위와 Pod 단위로 구분할 수 있다.",
    "Pod가 사용 중인 PVC를 삭제했을 때 `Terminating`에 걸리는 이유(`pvc-protection` Finalizer)와 해결 순서를 안다.",
    "Pod YAML의 `spec.volumes[*].persistentVolumeClaim.claimName`과 `volumeMounts[*].mountPath`를 실수 없이 연결할 수 있다.",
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
