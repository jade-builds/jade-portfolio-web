import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "services-networking-dns-and-troubleshooting",
  sectionId: "services-networking",
  title: "CoreDNS 구조와 서비스 연결 장애 빠른 검증법",
  subtitle:
    "CoreDNS의 Service/Pod 전체 주소(FQDN) 체계, /etc/resolv.conf search·ndots 동작, 그리고 4단계 임시 Pod 장애 진단",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "클러스터 안에서 `curl http://api-svc`나 `http://api-svc.prod`로 통신할 수 있는 이유는 `CoreDNS` 덕분입니다. 모든 `Pod`는 시작할 때 `kubelet`에게 `/etc/resolv.conf` 파일을 받습니다. 이 파일 안에 클러스터 DNS 주소(`kube-dns`)와 자동 검색 도메인(`search`) 목록이 들어 있습니다. 네트워크가 안 될 때는 감으로 YAML을 고치지 마세요. **① `Pod` IP 직접 호출 → ② `Endpoints` 확인 → ③ `ClusterIP` 호출 → ④ `CoreDNS` 확인** 순서로 찔러 보면 원인이 1분 안에 드러납니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`CoreDNS`는 일반 `Service`를 `<svc>.<ns>.svc.cluster.local`로 해석합니다. `Pod`의 `/etc/resolv.conf`는 `search`와 `ndots: 5`를 씁니다.",
    },
    {
      label: "진단 순서",
      text: "통신 장애는 **① `Pod` IP → ② `Endpoints` → ③ `ClusterIP` → ④ `CoreDNS`** 순으로 아래 계층부터 찔러 원인을 가릅니다.",
    },
    {
      label: "실전 포인트",
      text: "다른 네임스페이스는 `<svc>.<ns>`를 꼭 붙이고, `hostNetwork: true` `Pod`는 `ClusterFirstWithHostNet`을 지정합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "coredns-fqdn-and-pod-dns-records",
      term: "CoreDNS 주소 체계 (`Service` · `Headless` · `Pod` FQDN)",
      englishTerm: "Cluster DNS Specification · A & SRV Records",
      oneLineDef:
        "`CoreDNS`는 일반 `Service`에 `<svc>.<ns>.svc.cluster.local` 주소로 `ClusterIP`를 연결합니다. Headless `Service`에는 개별 `Pod` IP들을, 모든 `Pod`에는 하이픈 IP 기반 주소를 제공합니다.",
      whyItExists:
        "`Pod` IP가 수시로 바뀌는 환경에서 중앙 DNS 주소록이 없으면 다른 네임스페이스나 Headless 멤버와 안정적으로 통신할 수 없습니다.",
      howItWorks: [
        "1단계 — 변경 감시 (CoreDNS): API 서버에서 `Service`와 `EndpointSlice` 변화를 감시해 DNS 레코드를 갱신합니다.",
        "2단계 — 레코드 분기 (CoreDNS): 일반 `Service`는 `ClusterIP`를, Headless `Service`는 `Ready` `Pod` IP 목록을 반환합니다.",
        "3단계 — 이름 조회 (Pod Client): 같은 네임스페이스는 `<svc>`만으로, 다른 네임스페이스는 `<svc>.<ns>` 이상으로 조회합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "<svc>.<ns>.svc.cluster.local",
          role: "클러스터 내 모든 네임스페이스에서 구별되는 `Service` 전체 도메인(FQDN)입니다.",
          example: "db-svc.prod.svc.cluster.local",
        },
        {
          name: "<pod-ip-dashed>.<ns>.pod.cluster.local",
          role: "개별 `Pod` IP에 자동으로 붙는 `Pod` 전용 DNS 이름 형식입니다.",
          example: "10-244-0-12.default.pod.cluster.local",
        },
        {
          name: "kube-dns Service (kube-system)",
          role: "`CoreDNS` `Pod`들을 앞단에서 묶어 주는 클러스터 표준 DNS `Service`입니다.",
          example: "kubectl get svc,ep kube-dns -n kube-system",
        },
      ],
      mentalModel:
        "`CoreDNS`는 '클러스터 전용 사내 전화번호부'입니다. 같은 팀(네임스페이스) 직원은 이름(`api-svc`)만 불러도 연결되지만, 다른 팀 직원은 팀 이름까지(`api-svc.prod`) 붙여야 연결됩니다.",
    },
    {
      id: "pod-dnsconfig-and-ndots-resolution",
      term: "`Pod` `/etc/resolv.conf` (`search` · `ndots: 5`)와 `dnsPolicy`",
      englishTerm: "DNS Resolution Order · dnsPolicy & dnsConfig",
      oneLineDef:
        "`Pod`의 `/etc/resolv.conf`는 기본 `dnsPolicy: ClusterFirst` 아래 `kube-dns`를 DNS 서버로 씁니다. `search` 목록과 `options ndots:5` 규칙으로 짧은 이름(`api`)을 전체 주소로 자동 확장합니다.",
      whyItExists:
        "`search`와 `ndots` 규칙이 없으면 짧은 이름 조회가 외부 DNS로 새어 나가 실패하고, `hostNetwork` `Pod`는 내부 서비스를 못 찾습니다.",
      howItWorks: [
        "1단계 — 설정 주입 (kubelet): `Pod`의 `dnsPolicy`에 맞춰 컨테이너 안에 `/etc/resolv.conf`를 생성합니다.",
        "2단계 — 점 개수 비교 (Resolver): 도메인 조회 시 이름 안의 점(`.`) 개수를 `ndots: 5`와 비교합니다.",
        "3단계 — 접미사 탐색 (Resolver): 점이 5개 미만이면 `search` 접미사(`<ns>.svc.cluster.local` 등)를 차례로 붙여 먼저 질의합니다.",
        "4단계 — 외부 폴백 (CoreDNS): 내부 도메인이 모두 없으면 마지막으로 외부 업스트림 DNS로 질의를 넘깁니다.",
      ],
      comparison: {
        title: "`Pod` `dnsPolicy` 주요 4가지 옵션 비교",
        headers: ["`dnsPolicy` 값", "사용하는 DNS 서버", "대표 사용 사례"],
        rows: [
          [
            "`ClusterFirst` (기본)",
            "클러스터 `CoreDNS` (`kube-dns`)",
            "일반 `Pod` 전체의 기본값",
          ],
          [
            "`ClusterFirstWithHostNet`",
            "클러스터 `CoreDNS` (`kube-dns`)",
            "`hostNetwork: true` `Pod`가 내부 `Service` 이름을 찾을 때 필수",
          ],
          [
            "`Default`",
            "워커 노드 호스트의 `/etc/resolv.conf`",
            "클러스터 DNS를 건너뛰고 노드 DNS만 쓸 때",
          ],
          [
            "`None`",
            "`spec.dnsConfig`에 직접 적은 서버",
            "외부 전용 DNS나 맞춤 설정(`ndots` 등)이 필요할 때",
          ],
        ],
      },
      mentalModel:
        "`search`와 `ndots: 5`는 '점(.)이 5개보다 적은 짧은 번호를 누르면 회사 내선(`prod.svc.cluster.local`)부터 걸어 보고, 없으면 외부 국선으로 넘기는 사내 교환기'입니다.",
    },
    {
      id: "four-step-network-triage",
      term: "서비스 연결 장애 4단계 분리 진단",
      englishTerm: "Layered Network Troubleshooting Playbook",
      oneLineDef:
        "통신이 안 될 때는 **① `Pod` IP 직접 호출 → ② `Endpoints` 확인 → ③ `ClusterIP` 호출 → ④ `CoreDNS` 확인** 순서로 점검합니다. 아래 계층부터 밟아 올라가면 고장 지점이 바로 보입니다.",
      whyItExists:
        "`127.0.0.1` 바인딩, `selector` 오타, `targetPort` 불일치, DNS 장애가 모두 똑같은 '접속 실패'로 보여 계층 분리 없이는 원인 파악이 늦어집니다.",
      howItWorks: [
        "1단계 — Pod 직접 호출 (임시 Pod): `<PodIP>:<containerPort>`를 직접 찔러 앱 리슨과 `NetworkPolicy`를 점검합니다.",
        "2단계 — 주소록 확인 (Endpoints): `kubectl get ep <svc>`로 `selector` 매칭과 `ReadinessProbe` 통과 여부를 확인합니다.",
        "3단계 — 가상 IP 호출 (kube-proxy): `<ClusterIP>:<port>`를 호출해 `targetPort` 일치 여부와 `kube-proxy` 동작을 가려냅니다.",
        "4단계 — 이름 해석 검증 (CoreDNS): 서비스 이름으로 조회해 타 네임스페이스 표기 누락이나 `CoreDNS` 장애를 확정합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl get ep <svc>",
          role: "`Service`에 연결된 실제 `Pod` IP와 포트 목록이 비어 있지 않은지 봅니다.",
          example: "kubectl get ep api-svc -n prod",
        },
        {
          name: "kubectl get pods -n kube-system -l k8s-app=kube-dns",
          role: "`CoreDNS` `Pod`가 정상 실행 중인지, 재시작되지 않았는지 확인합니다.",
          example: "kubectl logs -n kube-system -l k8s-app=kube-dns",
        },
        {
          name: "kubectl get netpol -A",
          role: "클러스터 안에 트래픽을 막고 있는 `NetworkPolicy`가 있는지 확인합니다.",
          example: "kubectl describe netpol -n prod",
        },
      ],
      mentalModel:
        "집에 물이 안 나올 때 ① 수도꼭지(`Pod` IP) → ② 계량기 연결관(`Endpoints`) → ③ 동 배관 밸브(`ClusterIP`) → ④ 주소 표지판(`CoreDNS`) 순서로 확인하면 막힌 곳을 단번에 찾을 수 있습니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  App["App Pod (ns: dev)<br/>/etc/resolv.conf에 kube-dns 설정"] -->|"4단계: 이름 해석 (UDP/TCP 53)"| CoreDNS["CoreDNS (ns: kube-system)<br/>kube-dns Service 10.96.0.10"]:::accent
  CoreDNS -->|"ClusterIP 반환"| ClusterIP["3단계: Service ClusterIP:80<br/>kube-proxy DNAT"]
  ClusterIP -->|"2단계: 주소록 조회"| EP["Endpoints / EndpointSlice<br/>selector 및 Ready 확인"]
  EP -->|"targetPort: 8080"| Target["1단계: 대상 Pod (ns: prod)<br/>10.244.2.15:8080"]
  App -.->|"1단계: Pod IP 직접 호출로 계층 우회"| Target
  Fail["연결 실패 시<br/>1단계 -> 2단계 -> 3단계 -> 4단계 역추적"]:::warn

  class CoreDNS accent
  class Fail warn`,
  diagramCaption:
    "App Pod의 서비스 요청은 CoreDNS 해석과 ClusterIP, Endpoints를 거쳐 대상 Pod로 이어지며 장애 시 1단계부터 4단계 순으로 계층을 분리해 진단합니다.",
  triageTable: [
    {
      symptom: "1단계 `Pod` IP 직접 호출 실패",
      stage: "컨테이너 리슨 · NetPol",
      command: "kubectl exec <pod> -- ss -tlnp",
      cause: "앱이 `127.0.0.1`에만 바인딩되었거나(`0.0.0.0` 필요) `NetworkPolicy`가 트래픽을 차단",
    },
    {
      symptom: "3단계 `ClusterIP` 호출 실패 (1단계 성공)",
      stage: "Service · kube-proxy",
      command: "kubectl get svc,ep <svc> -n <ns>",
      cause: "`Endpoints`가 `<none>`이거나 `Service.spec.ports[*].targetPort`가 앱 포트와 불일치",
    },
    {
      symptom: "`NXDOMAIN` (타 네임스페이스 조회 실패)",
      stage: "DNS Search 도메인",
      command: "kubectl exec <pod> -- cat /etc/resolv.conf",
      cause: "타 NS `Service`를 `<svc>`로만 호출(`<svc>.<ns>` 필요) 또는 `hostNetwork` 정책 누락",
    },
    {
      symptom: "클러스터 전체 DNS 타임아웃",
      stage: "CoreDNS · kube-dns",
      command: "kubectl get pods,ep -n kube-system -l k8s-app=kube-dns",
      cause: "`CoreDNS` `Pod` 비정상, `kube-dns` `Endpoints` 공백, 또는 `Egress 53` 포트 차단",
    },
  ],
  coreConcepts: [
    {
      title: "1. `CoreDNS` 설정 및 상태 확인 (`kube-system`)",
      summary:
        "클러스터 전체에서 DNS 조회가 실패할 때는 `CoreDNS` `Pod`와 `Corefile`을 바로 확인합니다.",
      bullets: [
        "`kubectl get cm coredns -n kube-system -o yaml`로 `Corefile` 설정과 업스트림 포워딩을 확인하세요.",
        "`kubectl get ep kube-dns -n kube-system`이 비어 있다면 `CoreDNS` `Pod`가 `CrashLoopBackOff`이거나 `Pending` 상태입니다.",
      ],
    },
    {
      title: "2. 임시 네트워크 진단 `Pod` 원라이너",
      summary:
        "운영 컨테이너에 `nslookup`이나 `curl`이 없을 때는 `--rm -it` 임시 `Pod`를 띄워 바로 확인합니다.",
      bullets: [
        "DNS 확인: `kubectl run tmp-dns --image=busybox:1.36 --rm -it --restart=Never -- nslookup <svc>.<ns>`",
        "HTTP 확인: `kubectl run tmp-curl --image=curlimages/curl:8.10.1 --rm -it --restart=Never -- curl -v --max-time 3 http://<svc>.<ns>`",
      ],
    },
    {
      title: "3. `127.0.0.1` 바인딩 및 `dnsConfig` 빠른 점검",
      summary:
        "로컬 테스트는 되는데 외부 `Pod` 연결만 거부되거나 외부 도메인 쿼리가 느릴 때 확인하는 포인트입니다.",
      bullets: [
        "앱 서버가 `127.0.0.1`에만 열려 있으면 다른 `Pod` 패킷을 받지 못하므로 `0.0.0.0`에 바인딩해야 합니다.",
        "외부 도메인 질의 지연을 줄이려면 `spec.dnsConfig.options`에서 `ndots` 값을 `2` 이하로 낮출 수 있습니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "dns-4step-triage-bash",
      title: "서비스 연결 장애 4단계 분리 진단 스크립트",
      description:
        "`Pod` IP → `Endpoints` → `ClusterIP` → `CoreDNS` 순으로 찔러 보며 고장 지점을 즉시 가려내는 실전 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl get pod,svc,ep",
          note: "진단에 필요한 `Pod` IP, `ClusterIP`, `Endpoints`를 한 번에 조회",
        },
        {
          token: "kubectl describe svc",
          note: "2단계 `Endpoints` 공백 시 `selector`와 포트 매핑 확인",
        },
        {
          token: "nslookup api.prod.svc.cluster.local",
          note: "4단계에서 `CoreDNS` 이름 해석 정상 동작 여부 확정",
        },
      ],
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
        "클러스터 DNS 서비스가 정상 작동하는지 `kube-system` 네임스페이스를 점검합니다.",
      language: "bash",
      highlights: [
        {
          token: "-l k8s-app=kube-dns",
          note: "`CoreDNS` `Pod`와 `kube-dns` `Endpoints` 생존 여부를 동시 점검",
        },
        {
          token: "get cm coredns",
          note: "`Corefile` 설정과 업스트림 DNS 포워딩 규칙 확인",
        },
        {
          token: "kubectl logs -n kube-system",
          note: "`CoreDNS` 쿼리 실패 및 업스트림 타임아웃 에러 조회",
        },
      ],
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
        "`Pod`의 `/etc/resolv.conf`에 원하는 `nameservers`, `searches`, `ndots` 값을 직접 지정하는 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "dnsPolicy: None",
          note: "기본 `ClusterFirst`를 끄고 `dnsConfig` 값만 사용하도록 전환",
        },
        {
          token: "searches:",
          note: "짧은 이름 조회 시 붙일 도메인 탐색 접미사 목록 지정",
        },
        {
          token: "name: ndots",
          note: "외부 도메인 불필요 질의를 줄이기 위해 임계 점 개수 조정",
        },
      ],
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
      trap: "다른 네임스페이스(`prod`)의 `Service`를 `dev` `Pod`에서 `http://api-svc`로만 불러 `NXDOMAIN` 에러 발생",
      reason:
        "`Pod`의 `search` 목록은 자기 네임스페이스(`dev.svc.cluster.local`)만 자동으로 붙여 줍니다. 다른 네임스페이스는 이름을 생략하면 찾지 못합니다.",
      fix: "다른 네임스페이스 `Service`는 반드시 `api-svc.prod`나 전체 주소 `api-svc.prod.svc.cluster.local`로 호출하세요.",
    },
    {
      trap: "`kubectl get ep <svc>`가 `<none>`인데도 `Service`의 `port`와 `targetPort`만 계속 수정함",
      reason:
        "`Endpoints`가 비어 있다는 것은 연결할 `Pod`를 아예 못 찾았거나(`selector` 불일치) 모든 `Pod`가 `Ready`가 아니라는 뜻입니다.",
      fix: "`kubectl get svc <svc> -o yaml`의 `selector`와 `kubectl get pods --show-labels`를 비교하세요. 그다음 `Pod`의 `Ready` 상태를 고치세요.",
    },
    {
      trap: "`hostNetwork: true`를 켠 `Pod`에서 클러스터 내부 `Service` 이름(`api-svc.default.svc.cluster.local`)이 안 풀림",
      reason:
        "`hostNetwork: true` `Pod`는 기본 `dnsPolicy: ClusterFirst` 상태여도 노드 호스트 DNS를 써 버립니다.",
      fix: "호스트 네트워크 `Pod`가 클러스터 내부 DNS를 써야 하면 `spec.dnsPolicy: ClusterFirstWithHostNet`을 적으세요.",
    },
  ],
  watchChecklist: [
    "일반 `Service`, Headless `Service`, 개별 `Pod`의 `CoreDNS` 전체 주소(FQDN) 형식을 적을 수 있습니다.",
    "`/etc/resolv.conf`의 `search` 목록과 `ndots: 5`가 짧은 이름 해석에 어떻게 작동하는지 설명할 수 있습니다.",
    "다른 네임스페이스 `Service` 호출 시 왜 `<svc>.<ns>` 표기가 필요한지 압니다.",
    "`Pod` IP → `Endpoints` → `ClusterIP` → `CoreDNS` 4단계 임시 `Pod` 점검으로 1분 안에 원인을 찾을 수 있습니다.",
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
