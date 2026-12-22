import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "multi-container-shared-network-and-volumes",
  sectionId: "multi-container-pods",
  title: "공유 네트워크 네임스페이스와 emptyDir 볼륨 통신",
  subtitle:
    "동일 Pod 내 컨테이너 간 localhost 통신, 포트 충돌 제약, emptyDir 볼륨 마운트, PID 네임스페이스 공유 원리",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "단일 Pod 안에 여러 컨테이너를 넣는 이유는 '서로 다른 이미지·실행 주기를 유지하면서도 마치 같은 머신 위의 프로세스처럼 밀접하게 협력'하게 만들기 위해서입니다. 모든 컨테이너는 Pod가 생성될 때 먼저 띄워지는 숨겨진 `pause`(Sandbox) 컨테이너의 Network·IPC·UTS 네임스페이스에 합류합니다. 따라서 네트워크는 `localhost`와 단일 Pod IP를 그대로 공유하는 반면, 루트 파일시스템은 각자 격리되어 있어 파일을 주고받으려면 `spec.volumes`에 `emptyDir` 같은 공유 볼륨을 선언해 각 컨테이너의 `volumeMounts`에 연결해야 합니다.",
  deepDiveConcepts: [
    {
      id: "pause-sandbox-shared-network",
      term: "`pause` 컨테이너 기반 공유 네트워크 네임스페이스와 포트 충돌",
      englishTerm: "Pod Sandbox (`pause`) & Shared Network Namespace",
      oneLineDef:
        "같은 Pod의 모든 컨테이너는 `pause` 컨테이너가 확보한 단일 IP 주소와 포트 공간(`localhost`)을 공유하므로 루프백으로 직접 통신할 수 있지만, 같은 포트 번호를 중복 리슨할 수는 없습니다.",
      whyItExists:
        "프록시나 로그 에이전트 같은 보조 컨테이너가 메인 앱과 별도 Pod로 떨어지면 네트워크 홉과 서비스 디스커버리 비용이 생깁니다. 같은 Network 네임스페이스를 공유하면 IP 할당은 Pod당 1개만 쓰면서도 `127.0.0.1` 기반 초저지연 통신이 가능해집니다.",
      howItWorks: [
        "Sandbox 선행 생성: `kubelet`은 앱 컨테이너를 띄우기 전에 먼저 초경량 `pause` 컨테이너를 기동하여 Network, IPC, UTS(호스트명) 네임스페이스를 생성하고 CNI로부터 단일 Pod IP를 할당받습니다.",
        "네임스페이스 합류: 이후 기동되는 Init 및 일반 컨테이너들은 모두 `pause` 컨테이너의 네트워크 네임스페이스에 조인합니다. 앱 컨테이너 하나가 죽어 재시작해도 Pod IP가 바뀌지 않는 이유입니다.",
        "`localhost` 상호 호출: 컨테이너 A가 `8080` 포트를 열고 컨테이너 B가 `9090` 포트를 열었다면, B는 A의 Service 이름 대신 `http://localhost:8080`으로 바로 요청을 보낼 수 있습니다.",
        "포트 충돌 제약: 커널 입장에서 같은 네트워크 스택이므로 두 컨테이너가 동시에 `0.0.0.0:80`을 바인딩하려 하면 한쪽이 `Address already in use`로 크래시(`CrashLoopBackOff`)납니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.containers[*].ports.containerPort",
          role: "컨테이너가 리슨하는 포트를 선언 (동일 Pod 내 컨테이너끼리 번호 중복 불가)",
          example: "app: 8080, proxy: 80",
        },
        {
          name: "localhost / 127.0.0.1",
          role: "동일 Pod 내 다른 컨테이너 엔드포인트에 접근할 때 사용하는 루프백 주소",
          example: "proxy_pass http://127.0.0.1:8080;",
        },
        {
          name: "spec.hostname",
          role: "UTS 네임스페이스를 공유하는 Pod 전체 컨테이너에 적용되는 호스트명 오버라이드",
          example: "hostname: my-pod-host",
        },
      ],
      mentalModel:
        "Pod는 '하나의 공유기(IP)와 멀티탭(포트 번호 1~65535)을 쓰는 한 가정집'입니다. 방마다(컨테이너) 컴퓨터를 따로 두더라도 집 안에서는 내부 인터폰(`localhost`)으로 바로 연결되지만, 두 컴퓨터가 똑같은 방문 번호(예: `80`번 포트)를 동시에 점유할 수는 없습니다.",
    },
    {
      id: "emptydir-shared-filesystem",
      term: "`emptyDir` 볼륨 생명주기와 매질(`Memory` vs 디스크) 선택",
      englishTerm: "emptyDir Volume Lifecycle & Medium",
      oneLineDef:
        "`emptyDir`은 Pod가 노드에 배정될 때 빈 디렉터리로 생성되어 Pod 내 컨테이너들이 각기 다른 경로에 마운트해 파일을 공유하며, 컨테이너 재시작은 버티지만 Pod 삭제 시 영구 소멸합니다.",
      whyItExists:
        "각 컨테이너의 루트 파일시스템(`/`)은 컨테이너 이미지 레이어로 격리되어 있어 한 컨테이너가 쓴 파일을 다른 컨테이너가 직접 읽을 수 없습니다. `emptyDir`은 별도 PV/PVC 프로비저닝 없이도 Pod 내부에서 안전하게 임시 데이터나 로그·캐시를 교환할 수 있는 표준 수단입니다.",
      howItWorks: [
        "생성 시점: Pod가 특정 Worker Node에 스케줄링될 때 노드의 kubelet 관리 디렉터리(또는 tmpfs)에 빈 디렉터리가 만들어집니다.",
        "다중 마운트 경로 매핑: `spec.volumes`에 이름(예: `shared-logs`)으로 선언한 뒤, 컨테이너 A에는 `/var/log/app`으로, 컨테이너 B에는 `/input`(또는 `readOnly: true`)으로 마운트하면 서로 다른 경로를 통해 정확히 같은 파일을 바라봅니다.",
        "생명주기 차이: 컨테이너 하나가 크래시 후 재시작되어도 Pod 자체가 살아 있는 한 `emptyDir` 내용은 보존됩니다. 반대로 Pod가 삭제되거나 다른 노드로 재스케줄링되면 데이터는 완전히 사라집니다.",
        "매질 및 용량 상한: 기본 `medium`은 노드의 디스크 기반 파일시스템이지만 `medium: Memory`를 주면 RAM 기반 `tmpfs`로 마운트됩니다(단, 이 사용량은 컨테이너 메모리 `limits`에 합산되므로 `sizeLimit` 설정이 권장됩니다).",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.volumes[*].emptyDir",
          role: "Pod 수명과 함께하는 임시 공유 볼륨 선언",
          example: "emptyDir: { sizeLimit: 500Mi }",
        },
        {
          name: "emptyDir.medium",
          role: "스토리지 매질 지정 (생략 시 노드 기본 디스크, `Memory` 지정 시 tmpfs RAM)",
          example: 'medium: "Memory"',
        },
        {
          name: "volumeMounts[*].mountPath",
          role: "각 컨테이너 내부에 볼륨을 연결할 경로 (컨테이너마다 다르게 지정 가능)",
          example: "mountPath: /usr/share/nginx/html",
        },
        {
          name: "volumeMounts[*].readOnly",
          role: "읽기 전용 마운트 여부 (소비자 컨테이너의 실수 덮어쓰기 방지)",
          example: "readOnly: true",
        },
      ],
      comparison: {
        title: "Pod 내 공유 요소 vs 격리 요소 비교",
        headers: ["자원 / 영역", "컨테이너 간 공유 여부", "비고 및 주의사항"],
        rows: [
          [
            "Network (IP · Port)",
            "기본 공유 (`pause` 소유)",
            "`localhost` 통신 가능, 동일 포트 중복 바인딩 불가",
          ],
          [
            "Mount (파일시스템)",
            "기본 격리 (`volumes`로 선택 공유)",
            "`emptyDir` 선언 + `volumeMounts` 연결 시에만 파일 공유",
          ],
          [
            "PID (프로세스 테이블)",
            "기본 격리 (`shareProcessNamespace`로 선택 공유)",
            "기본값에서는 각 컨테이너가 자기 프로세스(PID 1)만 조회",
          ],
        ],
      },
      mentalModel:
        "`emptyDir`은 '쉐어하우스 거실에 놓인 공용 화이트보드(또는 공용 사물함)'입니다. 방(컨테이너)에 들어갈 때 각자 문패(`mountPath`)를 다르게 달고 들어가도 실제 사물함은 하나라서, A가 넣은 메모를 B가 `readOnly: true`로 안전하게 읽을 수 있습니다. 단, 이 집(Pod)에서 이사 나가면 사물함은 초기화됩니다.",
    },
    {
      id: "pid-namespace-sharing",
      term: "`shareProcessNamespace`를 통한 PID 공유와 시그널 전달",
      englishTerm: "Process Namespace Sharing in a Pod",
      oneLineDef:
        "Pod 스펙에 `shareProcessNamespace: true`를 설정하면 모든 컨테이너가 하나의 프로세스 트리를 공유하여, 한 컨테이너가 다른 컨테이너의 PID를 조회하거나 `SIGHUP` 같은 리로드 시그널을 보낼 수 있습니다.",
      whyItExists:
        "예를 들어 설정 리로더(Sidecar) 컨테이너가 ConfigMap 변경을 감지한 뒤 메인 Nginx 컨테이너에게 설정을 다시 읽으라는 `kill -HUP <nginx-pid>`를 보내려면, 두 컨테이너가 같은 PID 네임스페이스 안에 있어야 합니다.",
      howItWorks: [
        "PID 1의 변화: `shareProcessNamespace: true`를 켜면 각 컨테이너 프로세스가 PID 1을 갖는 대신 `pause` 컨테이너가 PID 1이 되어 고아/좀비 프로세스를 수거(reap)하고, 앱 프로세스들은 PID 2, 3, ...을 부여받습니다.",
        "프로세스 및 `/proc` 가시성: 한 컨테이너 안에서 `ps aux`를 치면 같은 Pod 안의 모든 컨테이너 프로세스가 보이며 `/proc/<pid>/root`를 통한 파일시스템 접근도 가능해집니다.",
        "보안 고려사항: 기본값(`false`)보다 컨테이너 간 경계가 약해지므로, 다른 컨테이너 프로세스에 시그널을 보내거나 디버깅할 필요가 명확할 때만 활성화하고 `SecurityContext`와 함께 신중히 써야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.shareProcessNamespace",
          role: "Pod 내 모든 컨테이너 간 Linux PID 네임스페이스 공유 활성화 (기본 `false`)",
          example: "shareProcessNamespace: true",
        },
        {
          name: "SYS_PTRACE capability",
          role: "PID 공유 상태에서 다른 컨테이너 프로세스를 `strace`/`gdb` 등으로 추적할 때 필요한 권한",
          example: "capabilities: { add: [\"SYS_PTRACE\"] }",
        },
      ],
      mentalModel:
        "기본 Pod는 '방마다 벽이 막혀 있어 서로 작업 관리자를 못 보는 쉐어하우스'이고, `shareProcessNamespace: true`는 '거실 공용 모니터에 모든 방 컴퓨터의 작업 관리자(`ps aux`)가 함께 뜨도록 연결해, 옆방 프로그램에 재시작 신호(`kill -HUP`)를 보낼 수 있게 한 상태'입니다.",
    },
  ],
  architectureDiagram: `  +---------------------------- Pod (10.244.1.15) ----------------------------+
  |                                                                           |
  |  [pause Sandbox]  <-- Network(IP/Port), IPC, UTS 소유 (PID 1 if shared)   |
  |         ^                                         ^                       |
  |         | localhost:8080                          | localhost:80          |
  |  +------+---------------+                 +-------+--------------+        |
  |  | Container: writer    |                 | Container: nginx     |        |
  |  | mount: /work-out     |                 | mount: /usr/share/.. |        |
  |  | (read-write)         |                 | (readOnly: true)     |        |
  |  +------+---------------+                 +-------+--------------+        |
  |         |                                         |                       |
  |         +----------------> [ emptyDir ] <---------+                       |
  |                        (name: shared-html)                                |
  +---------------------------------------------------------------------------+`,
  coreConcepts: [
    {
      title: "1. Multi-Container Pod 생성 시 YAML 계층 실수 방지",
      summary:
        "`volumes`는 Pod 레벨(`spec.volumes`), `volumeMounts`는 각 컨테이너 레벨(`spec.containers[*].volumeMounts`)에 위치합니다.",
      bullets: [
        "`spec.volumes[*].name`과 각 컨테이너의 `volumeMounts[*].name`이 정확히 일치해야 바인딩됩니다.",
        "두 컨테이너의 `mountPath`는 달라도 상관없습니다. 예를 들어 생산자 컨테이너는 `/output`에 쓰고 소비자 컨테이너는 `/var/www/html`에서 `readOnly: true`로 읽는 패턴이 흔합니다.",
      ],
    },
    {
      title: "2. 언제 단일 Pod로 묶고 언제 별도 Pod(Deployment)로 분리할까?",
      summary:
        "Multi-Container Pod 안의 모든 컨테이너는 항상 같은 노드에 함께 스케줄링되고 함께 수평 확장됩니다.",
      bullets: [
        "함께 묶는 경우(Tight Coupling): 메인 앱과 생명주기·확장 단위가 1:1로 동일하고 `localhost`나 로컬 파일 공유가 꼭 필요한 경우(로그 수집기, 프록시, 설정 동기화).",
        "분리하는 경우(Loose Coupling): 웹 서버와 데이터베이스처럼 독립적으로 스케일 아웃(Replica 수 분리)하거나 서로 다른 노드에 분산 배치해야 하는 경우.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "shared-emptydir-pod",
      title: "emptyDir 공유 볼륨으로 콘텐츠를 생성·서빙하는 2-Container Pod",
      description:
        "첫 번째 컨테이너(`writer`)가 5초마다 공유 볼륨에 HTML을 기록하고, 두 번째 컨테이너(`nginx`)가 읽기 전용으로 마운트해 80번 포트로 서빙하는 예제입니다.",
      language: "yaml",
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
        "`-c` 플래그로 각 컨테이너에 진입해 같은 네트워크 스택(`localhost`)과 공유 파일이 양쪽에 동일하게 보이는지 검증합니다.",
      language: "bash",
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
      trap: "한 Pod 안의 두 컨테이너가 모두 `80`번 포트(예: nginx 두 개)를 열도록 설정해 CrashLoopBackOff 발생",
      reason:
        "동일 Pod의 모든 컨테이너는 Network 네임스페이스를 공유하므로 같은 IP에서 동일 포트를 중복 바인딩하면 두 번째 컨테이너가 `bind() to 0.0.0.0:80 failed`로 즉시 종료됩니다.",
      fix: "Pod 내 각 컨테이너의 리슨 포트를 서로 다르게 구성(예: `80`과 `8080`)하거나 별도 Pod로 분리하세요.",
    },
    {
      trap: "`emptyDir` 볼륨에 영구 데이터를 저장하고 Pod가 재생성돼도 남을 것이라 기대",
      reason:
        "`emptyDir`은 컨테이너 재시작 시에는 유지되지만, Pod 자체가 삭제되거나 Deployment 롤아웃으로 새 Pod가 생성되면 새 빈 디렉터리로 교체됩니다.",
      fix: "Pod 수명을 넘어 보존해야 하는 데이터는 반드시 `PersistentVolumeClaim(PVC)`을 사용하세요.",
    },
    {
      trap: "멀티 컨테이너 Pod에서 `kubectl exec <pod> -- ls`처럼 `-c` 없이 실행했다가 의도치 않은 첫 번째 컨테이너에 접속",
      reason:
        "`-c`를 생략하면 `kubectl`은 `spec.containers[0]`(목록 첫 번째 컨테이너)에만 기본 접속합니다.",
      fix: "멀티 컨테이너 Pod에서는 `kubectl exec`와 `kubectl logs` 모두 습관적으로 `-c <container-name>`을 명시하세요.",
    },
  ],
  watchChecklist: [
    "`pause` 컨테이너가 Network/IPC/UTS 네임스페이스를 잡아두기 때문에 Pod IP가 유지되고 `localhost` 통신이 가능함을 안다.",
    "동일 Pod 내 두 컨테이너가 같은 포트를 동시에 바인딩하면 충돌함을 이해한다.",
    "`spec.volumes`와 각 컨테이너의 `volumeMounts`를 다른 `mountPath`로 연결해 `emptyDir` 파일을 공유할 수 있다.",
    "`emptyDir`의 생존 범위(컨테이너 재시작 생존, Pod 삭제 시 소멸)와 `medium: Memory`의 메모리 한도 주의점을 안다.",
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
