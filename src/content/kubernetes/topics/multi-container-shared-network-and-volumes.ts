import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "multi-container-shared-network-and-volumes",
  sectionId: "multi-container-pods",
  title: "공유 네트워크 네임스페이스와 emptyDir 볼륨 통신",
  subtitle:
    "같은 Pod 안 컨테이너의 localhost 통신, 포트 충돌 제약, emptyDir 볼륨 마운트, PID 네임스페이스 공유 원리",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "여러 컨테이너를 하나의 `Pod`에 담는 이유는 서로 다른 이미지를 쓰면서도 한 서버의 프로세스처럼 긴밀히 협력하게 만들기 위해서입니다. 모든 컨테이너는 `Pod`가 뜰 때 가장 먼저 생성되는 `pause` 컨테이너의 네트워크 공간을 함께 씁니다. 그래서 `localhost`로 바로 통신하고 같은 `Pod` IP를 공유합니다. 반면 파일시스템은 컨테이너마다 격리되어 있습니다. 파일을 주고받으려면 `spec.volumes`에 `emptyDir` 볼륨을 만들고 각 컨테이너의 `volumeMounts`에 연결해야 합니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "같은 `Pod`의 모든 컨테이너는 `pause` 컨테이너의 단일 IP·네트워크를 공유해 `localhost`로 통신하며, 동일 포트는 중복 열 수 없습니다.",
    },
    {
      label: "볼륨·PID 공유",
      text: "`emptyDir`은 컨테이너 재시작은 버티지만 `Pod` 삭제 시 사라지며, `shareProcessNamespace: true`로 PID 트리를 공유할 수 있습니다.",
    },
    {
      label: "실전 포인트",
      text: "`volumes`와 `volumeMounts`의 이름 일치를 확인하고, 멀티 컨테이너 조회(`exec`·`logs`) 시 `-c <컨테이너명>`을 습관적으로 붙입니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "pause-sandbox-shared-network",
      term: "`pause` 컨테이너 기반 공유 네트워크와 포트 충돌",
      englishTerm: "Pod Sandbox (`pause`) & Shared Network Namespace",
      oneLineDef:
        "같은 `Pod`의 모든 컨테이너는 `pause` 컨테이너가 잡은 단일 IP와 포트 공간(`localhost`)을 함께 쓰므로 같은 포트를 중복으로 열 수 없습니다.",
      whyItExists:
        "프록시나 로그 수집기가 별도 `Pod`로 떨어지면 네트워크 구간과 서비스 탐색 비용이 커집니다. 같은 공간이 없으면 `127.0.0.1` 초저지연 통신과 단일 IP 관리가 불가능합니다.",
      howItWorks: [
        "Sandbox 선행 생성 (kubelet · pause): `kubelet`이 먼저 `pause` 컨테이너를 띄워 Network·IPC·UTS 공간과 단일 `Pod` IP를 확보합니다.",
        "네임스페이스 합류 (initContainers · containers): 뒤이어 뜨는 `initContainers`와 `containers`가 같은 네트워크에 합류해 `localhost`로 통신합니다.",
        "충돌 시 종료 (CRI): 앱 컨테이너가 죽어 재시작해도 IP는 유지되지만, 두 컨테이너가 같은 포트를 열면 한쪽이 충돌 종료됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.containers[*].ports[*].containerPort",
          role: "컨테이너가 여는 포트를 선언합니다. 같은 `Pod` 안에서 번호가 겹칠 수 없습니다.",
          example: "app: 8080, proxy: 80",
        },
        {
          name: "localhost / 127.0.0.1",
          role: "같은 `Pod` 안의 다른 컨테이너로 요청을 보낼 때 쓰는 루프백 주소입니다.",
          example: "proxy_pass http://127.0.0.1:8080;",
        },
        {
          name: "spec.hostname",
          role: "UTS 네임스페이스를 공유하는 `Pod` 전체 컨테이너의 호스트명을 지정합니다.",
          example: "hostname: my-pod-host",
        },
      ],
      mentalModel:
        "`Pod`는 공유기 하나(IP)와 멀티탭 하나(포트 1~65535)를 함께 쓰는 쉐어하우스입니다. 방마다 인터폰(`localhost`)으로 바로 연결되지만 같은 방문 번호(`80`)를 둘이 동시에 차지할 수는 없습니다.",
    },
    {
      id: "emptydir-shared-filesystem",
      term: "`emptyDir` 볼륨 생명주기와 매질(`Memory` vs 디스크) 선택",
      englishTerm: "emptyDir Volume Lifecycle & Medium",
      oneLineDef:
        "`emptyDir`은 `Pod`가 노드에 배치될 때 빈 폴더로 만들어져 컨테이너끼리 파일을 공유하며, 컨테이너 재시작은 버티지만 `Pod` 삭제 시 사라집니다.",
      whyItExists:
        "컨테이너의 기본 루트(`/`) 파일시스템은 서로 격리되어 있어 파일을 직접 주고받을 수 없습니다. 별도 `PV`/`PVC` 없이 임시 산출물이나 로그를 나누지 못하면 결합이 까다로워집니다.",
      howItWorks: [
        "노드 배치 시 생성 (kubelet): `Pod`가 노드에 스케줄되면 `kubelet`이 디스크나 RAM(`Memory`)에 빈 디렉터리를 만듭니다.",
        "경로별 마운트 (volumeMounts): 각 컨테이너가 서로 다른 `mountPath`로 같은 볼륨을 연결해 파일을 쓰고 읽습니다.",
        "생명주기 분기 (Pod Lifecycle): 개별 컨테이너 재시작 동안은 데이터가 유지되지만 `Pod`가 삭제되면 영구히 사라집니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.volumes[*].emptyDir",
          role: "`Pod` 수명 동안 유지되는 임시 공유 볼륨을 선언합니다.",
          example: "emptyDir: { sizeLimit: 500Mi }",
        },
        {
          name: "emptyDir.medium",
          role: "저장 매질을 정합니다. 생략하면 노드 디스크, `Memory`면 RAM `tmpfs`(메모리 `limits` 합산)를 씁니다.",
          example: 'medium: "Memory"',
        },
        {
          name: "volumeMounts[*].mountPath",
          role: "볼륨을 컨테이너 내부의 어느 경로에 연결할지 지정합니다.",
          example: "mountPath: /usr/share/nginx/html",
        },
        {
          name: "volumeMounts[*].readOnly",
          role: "읽기 전용으로 마운트해 소비자 컨테이너의 실수 덮어쓰기를 막습니다.",
          example: "readOnly: true",
        },
      ],
      mentalModel:
        "`emptyDir`은 쉐어하우스 거실에 놓인 공용 사물함입니다. 각자 방에서 다른 문패(`mountPath`)로 연결해도 같은 사물함을 쓰며, 집(`Pod`)을 비우면 함께 사라집니다.",
    },
    {
      id: "pid-namespace-sharing",
      term: "`shareProcessNamespace`를 통한 PID 공유와 시그널 전달",
      englishTerm: "Process Namespace Sharing in a Pod",
      oneLineDef:
        "`spec.shareProcessNamespace: true`를 켜면 같은 `Pod`의 컨테이너들이 하나의 프로세스 트리를 공유해 서로의 PID를 보고 시그널을 보낼 수 있습니다.",
      whyItExists:
        "기본 격리 상태에서는 사이드카가 메인 컨테이너의 프로세스 ID를 볼 수 없습니다. 이 옵션이 없으면 설정 변경 후 `nginx`에 `kill -HUP` 리로드 시그널을 보낼 수 없습니다.",
      howItWorks: [
        "PID 1 전환 (pause): 옵션을 켜면 앱 대신 `pause` 컨테이너가 PID 1을 맡아 좀비 프로세스를 회수합니다.",
        "프로세스 가시화 (shareProcessNamespace): 이후 뜨는 컨테이너들이 같은 PID 트리를 공유해 `ps aux`로 서로의 프로세스를 봅니다.",
        "시그널·파일 접근 (Linux PID): 권한이 허용되면 다른 컨테이너에 시그널을 보내거나 `/proc/<pid>/root`를 조회합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.shareProcessNamespace",
          role: "`Pod` 내 모든 컨테이너가 Linux PID 공간을 공유할지 정합니다(기본 `false`).",
          example: "shareProcessNamespace: true",
        },
        {
          name: "securityContext.capabilities.add",
          role: "PID 공유 상태에서 다른 컨테이너를 `strace` 등으로 추적할 때 `SYS_PTRACE` 권한을 추가합니다.",
          example: 'capabilities: { add: ["SYS_PTRACE"] }',
        },
      ],
      mentalModel:
        "방마다 벽이 막혀 있던 쉐어하우스 거실에 공용 작업 관리자(`ps aux`) 모니터를 하나 띄워 모든 방 프로세스를 함께 보는 상태입니다.",
    },
  ],
  architectureMermaid: `flowchart LR
  subgraph Pod["Pod (10.244.1.15)"]
    Pause["pause 컨테이너<br/>IP · Port · UTS 소유"]
    Writer["writer 컨테이너<br/>마운트: /work-out"]
    Nginx["nginx 컨테이너<br/>마운트: /usr/share/nginx/html"]
    Vol[("emptyDir 볼륨<br/>shared-html")]
    PortClash["동일 포트 중복 시<br/>CrashLoopBackOff"]
  end
  Pause -->|"localhost 공유"| Writer
  Pause -->|"localhost 공유"| Nginx
  Writer -->|"파일 쓰기"| Vol
  Nginx -->|"readOnly 읽기"| Vol
  Nginx -.->|"포트 충돌 주의"| PortClash
  class Pause,Vol accent
  class PortClash warn`,
  diagramCaption:
    "하나의 Pod 안에서 pause 컨테이너가 네트워크를 제공하고, writer와 nginx 컨테이너가 emptyDir 볼륨으로 파일을 주고받는 구조입니다.",
  coreConcepts: [
    {
      title: "1. Multi-Container Pod YAML 계층 체크포인트",
      summary:
        "`volumes`는 `Pod` 레벨에, `volumeMounts`는 각 컨테이너 아래에 선언해 이름으로 연결합니다.",
      bullets: [
        "`spec.volumes[*].name`과 각 컨테이너의 `volumeMounts[*].name` 철자가 정확히 같아야 마운트됩니다.",
        "생산자와 소비자의 `mountPath`는 달라도 되며, 읽기 전용 쪽에는 `readOnly: true`를 붙입니다.",
        "`emptyDir.medium: Memory` 사용량은 컨테이너 메모리 `limits`에 잡히므로 `sizeLimit`를 함께 제한하세요.",
      ],
    },
    {
      title: "2. 단일 Pod 결합 vs 별도 Deployment 분리 기준",
      summary:
        "같은 `Pod`의 컨테이너는 항상 같은 노드에 함께 배치되고 1:1 비율로만 확장됩니다.",
      bullets: [
        "**단일 Pod 결합:** 로그 포워더·프록시·설정 동기화처럼 수명이 같고 `localhost`나 로컬 파일 공유가 필수인 경우입니다.",
        "**별도 Deployment 분리:** 웹 서버와 DB처럼 독립적으로 레플리카 수를 늘리거나 노드를 분산해야 하는 경우입니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "shared-emptydir-pod",
      title: "emptyDir 공유 볼륨으로 콘텐츠를 생성·서빙하는 2-Container Pod",
      description:
        "`writer` 컨테이너가 5초마다 공유 볼륨에 HTML을 쓰고, `nginx` 컨테이너가 읽기 전용으로 마운트해 `80`번 포트로 응답하는 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "emptyDir: { sizeLimit: 128Mi }",
          note: "노드 디스크 임시 공유 볼륨 선언 및 용량 상한 지정",
        },
        {
          token: "mountPath: /data",
          note: "생산자(`writer`)가 파일을 기록하는 컨테이너 내부 경로",
        },
        {
          token: "readOnly: true",
          note: "소비자(`nginx`)의 실수 덮어쓰기를 막는 읽기 전용 마운트",
        },
      ],
      code: `apiVersion: v1
kind: Pod
metadata:
  name: shared-volume-pod
spec:
  volumes:
    - name: html-data
      emptyDir:
        sizeLimit: 128Mi
  containers:
    - name: writer
      image: busybox:1.36
      command: ["/bin/sh", "-c"]
      args:
        - while true; do date >> /data/index.html; sleep 5; done
      volumeMounts:
        - name: html-data
          mountPath: /data
    - name: nginx
      image: nginx:1.27
      ports:
        - containerPort: 80
      volumeMounts:
        - name: html-data
          mountPath: /usr/share/nginx/html
          readOnly: true`,
    },
    {
      id: "shared-network-verify",
      title: "동일 Pod 내 localhost 통신 및 공유 볼륨 확인 명령",
      description:
        "`-c` 플래그로 각 컨테이너에 접속해 같은 `localhost` 네트워크와 공유 파일이 양쪽에 동일하게 보이는지 검증합니다.",
      language: "bash",
      highlights: [
        {
          token: "-c writer",
          note: "멀티 컨테이너 `Pod`에서 명령을 실행할 대상 컨테이너 지정",
        },
        {
          token: "http://localhost:80",
          note: "같은 `Pod` 내 다른 컨테이너(`nginx`)와 직접 루프백 통신",
        },
        {
          token: "kubectl logs ... -c nginx",
          note: "특정 컨테이너의 표준 출력 로그만 분리 조회",
        },
      ],
      code: `# 1. Pod 기동 및 READY 2/2 확인
kubectl apply -f shared-volume-pod.yaml
kubectl get pod shared-volume-pod

# 2. writer 컨테이너에서 같은 Pod의 nginx(localhost:80)에 직접 HTTP 요청
kubectl exec shared-volume-pod -c writer -- wget -qO- http://localhost:80 | tail -n 5

# 3. 각 컨테이너 로그 개별 확인 (-c 필수)
kubectl logs shared-volume-pod -c nginx --tail=10`,
    },
  ],
  examTraps: [
    {
      trap: "한 `Pod` 안의 두 컨테이너가 모두 `80`번 포트를 열도록 설정해 `CrashLoopBackOff` 발생",
      reason:
        "같은 `Pod`의 컨테이너들은 네트워크 공간을 공유합니다. 같은 IP에서 동일 포트를 두 번 열면 두 번째 컨테이너가 `Address already in use` 오류로 즉시 종료됩니다.",
      fix: "컨테이너마다 서로 다른 포트를 쓰도록 바꾸거나(예: `80`과 `8080`) 별도 `Pod`로 분리하세요.",
    },
    {
      trap: "`emptyDir` 볼륨에 중요한 데이터를 저장하고 `Pod`가 재생성돼도 남을 것이라 기대",
      reason:
        "`emptyDir`은 컨테이너 재시작 동안은 유지되지만 `Pod`가 삭제되거나 `Deployment` 롤아웃으로 새 `Pod`가 뜨면 새 빈 디렉터리로 바뀝니다.",
      fix: "`Pod` 수명을 넘어 보존할 데이터는 반드시 `PersistentVolumeClaim`(`PVC`)을 사용하세요.",
    },
    {
      trap: "멀티 컨테이너 `Pod`에서 `-c` 없이 `kubectl exec <pod> -- ls`를 실행해 잘못된 컨테이너에 접속",
      reason:
        "`-c`를 빼면 `kubectl`은 `spec.containers[0]`(목록의 첫 번째 컨테이너)에만 접속합니다.",
      fix: "멀티 컨테이너 `Pod`에서는 `kubectl exec`와 `kubectl logs` 모두 `-c <container-name>`을 습관적으로 붙이세요.",
    },
  ],
  watchChecklist: [
    "`pause` 컨테이너가 네트워크 공간을 유지하므로 `Pod` IP가 바뀌지 않고 `localhost` 통신이 가능함을 안다.",
    "같은 `Pod` 안의 두 컨테이너가 동일한 포트를 동시에 열면 충돌함을 이해한다.",
    "`spec.volumes`와 각 컨테이너의 `volumeMounts`를 다른 `mountPath`로 연결해 `emptyDir` 파일을 공유할 수 있다.",
    "`emptyDir`의 생존 범위(컨테이너 재시작 생존, `Pod` 삭제 시 소멸)와 `medium: Memory` 주의점을 안다.",
  ],
  officialDocs: [
    {
      label: "Communicate Between Containers in the Same Pod Using a Shared Volume",
      url: "https://kubernetes.io/docs/tasks/access-application-cluster/communicate-containers-same-pod-shared-volume/",
    },
    {
      label: "Volumes — emptyDir",
      url: "https://kubernetes.io/docs/concepts/storage/volumes/#emptydir",
    },
    {
      label: "Share Process Namespace Between Containers in a Pod",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/share-process-namespace/",
    },
  ],
};
