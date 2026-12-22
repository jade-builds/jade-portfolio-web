import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "services-networking-dns-and-troubleshooting",
  sectionId: "services-networking",
  title: "CoreDNS 구조와 서비스 연결 장애 빠른 검증법",
  subtitle:
    "CoreDNS의 Service/Pod FQDN 체계, /etc/resolv.conf search·ndots 동작, 그리고 4단계 임시 Pod 네트워크 트러블슈팅",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "클러스터 안에서 `curl http://api-svc`나 `http://api-svc.prod`를 호출할 수 있는 것은 `kube-system` 네임스페이스에 떠 있는 `CoreDNS` 덕분입니다. 모든 Pod는 기동 시 `kubelet`으로부터 `/etc/resolv.conf`를 주입받으며, 여기에는 `kube-dns` Service IP와 자신의 네임스페이스 기반 `search` 도메인 목록이 들어 있습니다. 네트워킹 문제 해결에서 가장 중요한 습관은 감으로 YAML을 고치지 말고 **① DNS 해석 확인 → ② Endpoints 유무 확인 → ③ Pod IP 직접 호출 → ④ Service ClusterIP 호출** 순으로 계층을 좁혀 원인이 CoreDNS인지, Selector/Readiness인지, Port 불일치인지, NetworkPolicy인지 1분 안에 판별하는 것입니다.",
  deepDiveConcepts: [
    {
      id: "coredns-fqdn-and-pod-dns-records",
      term: "CoreDNS 레코드 체계 (`Service` · `Headless` · `Pod` FQDN)",
      englishTerm: "Cluster DNS Specification · A & SRV Records",
      oneLineDef:
        "CoreDNS는 `kube-apiserver`의 Service와 EndpointSlice를 감시해 일반 Service에는 `<svc>.<ns>.svc.cluster.local` → ClusterIP를, Headless Service에는 개별 Pod IP들을, 그리고 모든 Pod에는 `<ip-with-dashes>.<ns>.pod.cluster.local` 레코드를 제공합니다.",
      whyItExists:
        "클러스터 내 Pod와 Service의 IP는 동적으로 바뀝니다. CoreDNS가 서비스·엔드포인트 변화를 Watch해 중앙 DNS 레코드를 실시간으로 유지해 주면 애플리케이션은 항상 고정된 도메인 이름으로 통신할 수 있습니다.",
      howItWorks: [
        "일반 Service (`ClusterIP` 있음): `<service>.<namespace>.svc.cluster.local` 질의에 Service의 `ClusterIP`를 `A`/`AAAA` 레코드로 반환합니다. 또한 Named Port가 있으면 `_<port-name>._<protocol>.<svc>.<ns>.svc.cluster.local` SRV 레코드도 생성합니다.",
        "Headless Service (`clusterIP: None`): 단일 ClusterIP 대신 해당 Service에 연결된 모든 Ready Pod의 IP 목록을 `A` 레코드로 반환합니다. StatefulSet의 경우 `<pod-name>.<svc>.<ns>.svc.cluster.local` 개별 Pod 주소도 생성됩니다.",
        "Pod 자체 DNS 레코드: 모든 Pod는 IP의 점(`.`)을 하이픈(`-`)으로 바꾼 `<pod-ip-dashed>.<namespace>.pod.cluster.local`(예: `10-244-1-5.default.pod.cluster.local`) 주소를 가집니다.",
        "동일/타 네임스페이스 호출 단축 규칙: 같은 네임스페이스 안에서는 `<svc>`만 써도 되고, 다른 네임스페이스의 서비스를 부를 때는 최소 `<svc>.<ns>` 또는 전체 FQDN `<svc>.<ns>.svc.cluster.local`을 써야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "<svc>.<ns>.svc.cluster.local",
          role: "클러스터 내 모든 네임스페이스에서 유일하게 식별되는 Service 전체 도메인(FQDN)",
          example: "db-svc.prod.svc.cluster.local",
        },
        {
          name: "<pod-ip-dashed>.<ns>.pod.cluster.local",
          role: "개별 Pod IP에 자동 매핑되는 Pod DNS 형식",
          example: "10-244-0-12.default.pod.cluster.local",
        },
        {
          name: "kube-dns Service (kube-system)",
          role: "CoreDNS Pod들을 앞단에서 묶어 주는 클러스터 DNS 표준 Service 이름",
          example: "kubectl get svc,ep kube-dns -n kube-system",
        },
      ],
      mentalModel:
        "CoreDNS는 '클러스터 전용 사내 전화번호부'입니다. 같은 팀(`Namespace`) 직원은 이름(`api-svc`)만 부르면 되고, 다른 팀 직원은 팀 이름까지(`api-svc.prod`) 붙여 불러야 정확히 연결됩니다.",
    },
    {
      id: "pod-dnsconfig-and-ndots-resolution",
      term: "Pod `/etc/resolv.conf` (`search` · `ndots: 5`)와 `dnsPolicy`",
      englishTerm: "DNS Resolution Order · dnsPolicy & dnsConfig",
      oneLineDef:
        "Pod의 `/etc/resolv.conf`는 기본 `dnsPolicy: ClusterFirst` 아래 `kube-dns`를 nameserver로 두고 `search` 도메인 목록과 `options ndots:5`를 사용해 짧은 서비스 이름(`api`)을 FQDN으로 자동 확장합니다.",
      whyItExists:
        "앱 코드에 `http://redis`처럼 짧은 이름만 적어도 같은 네임스페이스의 `redis.<ns>.svc.cluster.local`로 자동 연결되게 하려면 OS 리졸버의 `search` 경로와 `ndots` 기준이 필요합니다.",
      howItWorks: [
        "`search` 경로 확장: `prod` 네임스페이스 Pod의 `/etc/resolv.conf`에는 `search prod.svc.cluster.local svc.cluster.local cluster.local`이 들어갑니다. 따라서 `api`를 조회하면 `api.prod.svc.cluster.local`을 1순위로 질의합니다.",
        "`ndots: 5`의 의미: 질의 이름에 점(`.`)이 5개 미만이면 절대 도메인으로 바로 보내지 않고 `search` 목록을 순서대로 붙여 먼저 내부 클러스터 DNS를 조회합니다(예: `api.prod`는 점이 1개이므로 `api.prod.svc.cluster.local`로 확장되어 성공!).",
        "`dnsPolicy` 4종: ① `ClusterFirst`(기본값: CoreDNS 우선, 외부 도메인은 Corefile의 `forward`로 전달), ② `Default`(Pod가 뜬 노드의 `/etc/resolv.conf` 상속), ③ `ClusterFirstWithHostNet`(`hostNetwork: true`인 Pod가 클러스터 DNS를 써야 할 때 필수), ④ `None`(사용자 정의 `spec.dnsConfig`만 사용).",
        "`spec.dnsConfig`: 커스텀 `nameservers`, `searches`, `options`(예: `ndots: \"2\"`로 외부 도메인 질의 지연 최적화)를 직접 주입할 때 사용합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.dnsPolicy",
          role: "Pod의 DNS 해석 정책 (`ClusterFirst` | `ClusterFirstWithHostNet` | `Default` | `None`)",
          example: "dnsPolicy: ClusterFirstWithHostNet",
        },
        {
          name: "spec.dnsConfig",
          role: "커스텀 DNS 서버 및 `ndots` 등 리졸버 옵션 추가/재정의",
          example: "options: [{ name: ndots, value: \"2\" }]",
        },
      ],
      comparison: {
        title: "Pod `dnsPolicy` 주요 4가지 옵션 비교",
        headers: ["`dnsPolicy` 값", "사용하는 DNS 서버", "대표 사용 사례"],
        rows: [
          [
            "`ClusterFirst` (기본)",
            "클러스터 CoreDNS (`kube-dns`)",
            "일반 Pod 전체의 기본값",
          ],
          [
            "`ClusterFirstWithHostNet`",
            "클러스터 CoreDNS (`kube-dns`)",
            "`hostNetwork: true` Pod가 내부 Service DNS를 조회할 때 필수",
          ],
          [
            "`Default`",
            "Worker Node 호스트의 `/etc/resolv.conf`",
            "클러스터 DNS를 거치지 않고 노드 DNS만 쓸 때",
          ],
          [
            "`None`",
            "`spec.dnsConfig`에 직접 지정한 서버",
            "외부 전용 DNS 서버나 완전 커스텀 리졸버 구성 시",
          ],
        ],
      },
      mentalModel:
        "`search`와 `ndots: 5`는 '점(.)이 5개 미만인 짧은 번호를 누르면 회사 내선(`prod.svc.cluster.local`)부터 먼저 걸어 보고, 없으면 외부 국선으로 넘기는 사내 교환기 규칙'입니다.",
    },
    {
      id: "four-step-network-triage",
      term: "서비스 연결 장애 4단계 계층별 분리 진단",
      englishTerm: "Layered Network Troubleshooting Playbook",
      oneLineDef:
        "서비스 통신이 안 될 때는 **① 대상 Pod 직접 호출 → ② Endpoints 확인 → ③ Service ClusterIP 호출 → ④ CoreDNS/NetworkPolicy 검증**의 4단계로 계층을 아래에서 위로 밟으면 정확한 고장 지점이 즉시 드러납니다.",
      whyItExists:
        "애플리케이션 버그(앱이 `127.0.0.1`에만 바인딩함), Service selector 오타, `targetPort` 불일치, NetworkPolicy 차단, CoreDNS 장애는 모두 클라이언트 눈에는 똑같이 '접속 실패'로 보입니다. 계층을 분리해 한 번씩만 찔러 보면 30초 안에 범인을 특정할 수 있습니다.",
      howItWorks: [
        "1단계 — 대상 Pod IP + `containerPort` 직접 호출: 임시 디버그 Pod에서 `<PodIP>:<containerPort>`로 직접 요청해 봅니다. 여기서 실패하면 Service 문제가 아니라 **앱이 죽었거나, `127.0.0.1` 로컬호스트에만 리슨 중이거나, `NetworkPolicy`가 막고 있는 것**입니다.",
        "2단계 — `Endpoints` / `EndpointSlice` 확인: `kubectl get ep <svc>`를 봅니다. 비어(`<none>`) 있으면 **Service `selector` 라벨 불일치, 네임스페이스 불일치, 또는 Pod `ReadinessProbe` 실패**입니다.",
        "3단계 — Service `ClusterIP:port` 직접 호출: DNS를 건너뛰고 `<ClusterIP>:<port>`로 요청해 봅니다. Pod IP 직접 호출은 되는데 ClusterIP가 안 되면 **Service `targetPort` 불일치** 또는 `kube-proxy` 문제입니다.",
        "4단계 — CoreDNS `nslookup` 검증: ClusterIP는 되는데 서비스 이름(`http://<svc>`)이 실패하면 **네임스페이스 누락(`svc.ns` 미표기), CoreDNS Pod(`kube-system`) 장애, 또는 Egress NetworkPolicy의 UDP/TCP 53 차단**입니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl get ep <svc>",
          role: "Service가 실제로 어떤 Pod IP·포트에 연결되어 있는지 확인",
          example: "kubectl get ep api-svc -n prod",
        },
        {
          name: "kubectl get pods -n kube-system -l k8s-app=kube-dns",
          role: "CoreDNS Pod 실행 상태 및 재시작 여부 확인",
          example: "kubectl logs -n kube-system -l k8s-app=kube-dns",
        },
        {
          name: "kubectl get netpol -A",
          role: "트래픽을 차단하고 있을 수 있는 NetworkPolicy 존재 여부 전수 확인",
          example: "kubectl describe netpol -n prod",
        },
      ],
      mentalModel:
        "수도관이 막혔을 때 ① 집 안 수도꼭지(Pod IP) → ② 계량기 연결관(Endpoints) → ③ 동 배관 밸브(ClusterIP) → ④ 주소 안내 표지판(CoreDNS) 순서로 확인하면 어디가 잠겨 있는지 단번에 찾을 수 있습니다.",
    },
  ],
  architectureDiagram: `  [App Pod in ns: dev] (/etc/resolv.conf -> nameserver 10.96.0.10, search dev.svc.cluster.local)
          |
          | (4) DNS Lookup: "api.prod.svc.cluster.local" (UDP/TCP 53)
          v
  +------------------------- CoreDNS (kube-system) -------------------------+
  |  Service: kube-dns (ClusterIP: 10.96.0.10)                              |
  |  Watches kube-apiserver Services & EndpointSlices                       |
  |  Resolves "api.prod.svc.cluster.local" -> 10.96.88.20                   |
  +-------------------------------------------------------------------------+
          |
          v (returns ClusterIP 10.96.88.20)
  [App Pod] ===(3) ClusterIP:80===> [kube-proxy DNAT] ===(2) Endpoints===> [Pod: api (10.244.2.15:8080)]
                                                                               ^
                                     (1) Direct Pod IP check bypasses 2,3,4 ---+`,
  coreConcepts: [
    {
      title: "1. CoreDNS 구성 확인 위치 (`kube-system` / `Corefile`)",
      summary:
        "DNS 해석 자체가 클러스터 전체에서 실패할 때는 CoreDNS Pod와 ConfigMap을 바로 점검해야 합니다.",
      bullets: [
        "CoreDNS 설정은 `kubectl get cm coredns -n kube-system -o yaml`의 `Corefile`에 들어 있습니다.",
        "`kubectl get ep kube-dns -n kube-system`이 비어 있다면 CoreDNS Pod가 Crash 또는 Pending 상태입니다.",
      ],
    },
    {
      title: "2. 임시 네트워크 진단 Pod(`busybox` / `curlimages/curl`) 원라이너",
      summary:
        "앱 컨테이너 안에 `nslookup`, `nc`, `curl`이 없는 경우(Distroless 등) `--rm -it` 임시 Pod로 즉시 검증합니다.",
      bullets: [
        "DNS 확인: `kubectl run tmp-dns --image=busybox:1.36 --rm -it --restart=Never -- nslookup <svc>.<ns>`",
        "포트/HTTP 확인: `kubectl run tmp-curl --image=curlimages/curl:8.10.1 --rm -it --restart=Never -- curl -v --max-time 3 http://<svc>.<ns>`",
      ],
    },
    {
      title: "3. 앱이 `127.0.0.1`에만 바인딩하는 흔한 실수",
      summary:
        "Pod 내부에서는 `localhost:8080` 접속이 되는데 다른 Pod에서 `<PodIP>:8080`이나 Service로 부르면 `Connection refused`가 나는 경우가 많습니다.",
      bullets: [
        "개발 서버(Flask, Vite, Spring 등)가 `127.0.0.1`에만 바인딩되어 있으면 외부 Pod 패킷(Pod IP로 유입)을 받지 못하므로 `0.0.0.0`에 바인딩해야 합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "dns-4step-triage-bash",
      title: "서비스 연결 장애 4단계 분리 진단 스크립트",
      description:
        "Pod IP → Endpoints → ClusterIP → CoreDNS 순으로 계층을 찔러 원인을 즉시 특정하는 실전 진단 명령 모음입니다.",
      language: "bash",
      code: `# [준비] 대상 Pod IP, Service ClusterIP, Endpoints 한 번에 조회
kubectl get pod,svc,ep -n prod -o wide

# [1단계] Pod IP + containerPort 직접 호출 (실패 시 앱 리슨/0.0.0.0 바인딩 또는 NetworkPolicy 의심)
kubectl run net-diag --image=busybox:1.36 --rm -it --restart=Never -n dev \\
  -- wget -qO- --timeout=3 http://10.244.2.15:8080

# [2단계] Endpoints 비어있는지 확인 (<none>이면 selector 라벨 or ReadinessProbe 점검)
kubectl describe svc api -n prod

# [3단계] Service ClusterIP:port 직접 호출 (1단계 성공 + 3단계 실패 시 targetPort 불일치)
kubectl run net-diag --image=busybox:1.36 --rm -it --restart=Never -n dev \\
  -- wget -qO- --timeout=3 http://10.96.88.20:80

# [4단계] CoreDNS 이름 해석 확인 (ClusterIP 성공 + 이름 실패 시 타 NS 표기/CoreDNS/Egress 53 점검)
kubectl run net-diag --image=busybox:1.36 --rm -it --restart=Never -n dev \\
  -- nslookup api.prod.svc.cluster.local`,
    },
    {
      id: "coredns-inspect-bash",
      title: "CoreDNS 상태 · Corefile · kube-dns Endpoints 점검",
      description:
        "클러스터 DNS 서비스가 정상 동작 중인지 `kube-system` 네임스페이스를 확인합니다.",
      language: "bash",
      code: `# CoreDNS Pod 및 kube-dns Service/Endpoints 확인
kubectl get pods,svc,ep -n kube-system -l k8s-app=kube-dns

# CoreDNS 설정(Corefile) 및 에러 로그 조회
kubectl get cm coredns -n kube-system -o yaml
kubectl logs -n kube-system -l k8s-app=kube-dns --tail=30`,
    },
    {
      id: "pod-custom-dnsconfig-yaml",
      title: "dnsPolicy: None + 커스텀 dnsConfig 적용 Pod YAML",
      description:
        "Pod의 `/etc/resolv.conf`에 사용자 정의 `nameservers`, `searches`, `ndots` 옵션을 직접 지정하는 구성입니다.",
      language: "yaml",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: custom-dns-pod
spec:
  dnsPolicy: None
  dnsConfig:
    nameservers:
      - 1.1.1.1
    searches:
      - prod.svc.cluster.local
      - svc.cluster.local
    options:
      - name: ndots
        value: "2"
  containers:
    - name: app
      image: busybox:1.36
      command: ["sleep", "3600"]`,
    },
  ],
  examTraps: [
    {
      trap: "다른 네임스페이스(`prod`)에 있는 Service를 `dev` 네임스페이스 Pod에서 `http://api-svc`로만 호출해 `NXDOMAIN` 실패",
      reason:
        "Pod의 `search` 도메인은 자기 자신의 네임스페이스(`dev.svc.cluster.local`)만 자동 확장하므로 다른 네임스페이스 이름을 생략하면 찾지 못합니다.",
      fix: "타 네임스페이스 Service는 반드시 `api-svc.prod` 또는 전체 FQDN `api-svc.prod.svc.cluster.local`로 호출하세요.",
    },
    {
      trap: "`kubectl get ep <svc>`가 `<none>`인데도 `Service`의 `port`/`targetPort`만 계속 수정함",
      reason:
        "Endpoints 자체가 비어 있다는 것은 트래픽이 갈 대상 Pod를 아직 한 대도 찾지 못했거나(`selector` 불일치) 모든 Pod가 `Ready`가 아니라는 뜻입니다.",
      fix: "`kubectl get svc <svc> -o yaml`의 `selector`와 `kubectl get pods --show-labels`를 비교하고, Pod의 `Ready` 및 `ReadinessProbe`를 먼저 고치세요.",
    },
    {
      trap: "`hostNetwork: true`를 켠 Pod에서 내부 Service DNS(`api-svc.default.svc.cluster.local`)가 해석되지 않음",
      reason:
        "`hostNetwork: true`인 Pod는 기본 `dnsPolicy`가 `ClusterFirst`여도 노드 호스트 DNS로 폴백하므로 클러스터 CoreDNS를 보지 못합니다.",
      fix: "호스트 네트워크 Pod가 클러스터 내부 DNS를 써야 하면 `spec.dnsPolicy: ClusterFirstWithHostNet`을 명시하세요.",
    },
  ],
  watchChecklist: [
    "일반 Service, Headless Service, 개별 Pod의 CoreDNS FQDN 형식을 구분해 적을 수 있다.",
    "`/etc/resolv.conf`의 `search` 도메인과 `ndots: 5`가 짧은 서비스 이름 해석에 어떻게 작동하는지 설명할 수 있다.",
    "타 네임스페이스 Service 접근 시 `<svc>.<ns>` 또는 `<svc>.<ns>.svc.cluster.local`이 필요한 이유를 안다.",
    "Pod IP → Endpoints → ClusterIP → CoreDNS 4단계 임시 Pod 테스트로 네트워크 장애 원인을 1분 안에 좁힐 수 있다.",
  ],
  officialDocs: [
    {
      label: "Services, Load Balancing, and Networking — DNS for Services and Pods",
      url: "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/",
    },
    {
      label: "Tasks — Debugging DNS Resolution",
      url: "https://kubernetes.io/docs/tasks/administer-cluster/dns-debugging-resolution/",
    },
  ],
};
