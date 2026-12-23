import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "services-networking-ingress-routing",
  sectionId: "services-networking",
  title: "Ingress Host/Path 라우팅 · Rewrite · TLS 설정",
  subtitle:
    "HTTP/HTTPS 경로를 나누는 Ingress 규칙과 실제 프록시(Ingress Controller)의 분리, pathType 매칭, rewrite-target 및 TLS 암호화 해제",
  updatedAt: "2026-12-22",
  estimatedMinutes: 11,
  preWatchSummary:
    "외부에 공개할 서비스가 20개라고 해서 `LoadBalancer`를 20개 만들면 비용과 공인 IP 관리가 감당되지 않습니다. `Ingress`는 건물 로비의 층별 안내판입니다. 단 하나의 외부 진입점 뒤에서 도메인(`api.example.com`)과 URL 경로(`/users`, `/orders`)를 보고 내부 `ClusterIP` `Service`로 트래픽을 나눕니다. 가장 중요한 점은 **`Ingress`만 만든다고 트래픽이 흐르지 않는다**는 것입니다. 클러스터에 설치된 `Ingress Controller`(NGINX, Traefik 등)가 `spec.ingressClassName`을 보고 실제 중계 설정을 바꿉니다. 또한 `Ingress`의 목적지에는 `Pod`가 아니라 **`Service` 이름과 `Service`의 `port`**를 적어야 합니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`Ingress`는 호스트·경로 규칙표이고 `Ingress Controller`가 실제 프록시입니다. `spec.ingressClassName`이 맞아야 동작합니다.",
    },
    {
      label: "라우팅 규칙",
      text: "`Prefix`는 `/` 경계 단위로 비교하고 `Exact`는 끝까지 일치해야 합니다. `TLS` 복호화와 `rewrite-target`도 앞단에서 처리합니다.",
    },
    {
      label: "실전 포인트",
      text: "백엔드 포트는 `Service.spec.ports[*].port`와 맞추고, `kubectl create ingress --rule`로 YAML을 빠르게 뽑습니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "ingress-vs-ingress-controller",
      term: "`Ingress` 리소스(규칙표) vs `Ingress Controller`(실제 프록시)",
      englishTerm: "Control/Data Plane Separation · ingressClassName",
      oneLineDef:
        "`Ingress`(`networking.k8s.io/v1`)는 호스트·경로·백엔드 `Service`를 적은 규칙표입니다. `Ingress Controller`는 이 규칙을 감시하며 실제 HTTP/HTTPS 요청을 중계하는 `Pod`입니다.",
      whyItExists:
        "클러스터에 `Ingress` 규칙만 만들고 실제 프록시(`Ingress Controller`)나 `ingressClassName`이 빠지면 외부 트래픽이 전혀 라우팅되지 않습니다.",
      howItWorks: [
        "1단계 — 규칙 감시 (Ingress Controller): API 서버에서 자신의 `ingressClassName`과 맞는 `Ingress`를 감시합니다.",
        "2단계 — 설정 재로드 (Proxy Engine): 규칙이 변경되면 내부 프록시(NGINX 등) 라우팅 설정을 즉시 다시 로드합니다.",
        "3단계 — 백엔드 전달 (Ingress Controller): 요청이 들어오면 `Service`의 `EndpointSlice`에서 `Ready` `Pod` IP를 꺼내 직접 전달합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.ingressClassName",
          role: "이 `Ingress` 규칙을 처리할 컨트롤러의 `IngressClass` 이름을 지정합니다.",
          example: "ingressClassName: nginx",
        },
        {
          name: "kubectl get ingressclass",
          role: "클러스터에 설치된 `IngressClass` 목록과 기본(`default`) 설정을 조회합니다.",
          example: "kubectl get ingressclass",
        },
        {
          name: "backend.service.name / port.number",
          role: "요청을 보낼 내부 `Service` 이름과 **`Service`의 `port`**(`targetPort` 아님)입니다.",
          example: "name: api-svc, port: { number: 80 }",
        },
      ],
      mentalModel:
        "`Ingress`는 '건물 로비 안내판(몇 층으로 가라는 표지판)'입니다. `Ingress Controller`는 '실제로 로비에 서서 손님 요청을 읽고 안내하는 데스크 직원'입니다.",
    },
    {
      id: "path-types-prefix-exact",
      term: "`pathType` 3종 (`Exact` · `Prefix` · `ImplementationSpecific`) 매칭 규칙",
      englishTerm: "Ingress Path Matching · Segment Boundary Semantics",
      oneLineDef:
        "`Exact`는 경로가 글자 하나까지 100% 같아야 일치합니다. `Prefix`는 `/` 슬래시 단위로 앞부분을 비교하므로 `/api` 규칙은 `/api/v1`과는 맞지만 `/apiv2`와는 맞지 않습니다.",
      whyItExists:
        "단순 문자열 접두사로 비교하면 `/app` 규칙이 의도치 않게 `/apple` 요청까지 가로채 엉뚱한 서비스로 빠지는 오작동이 납니다.",
      howItWorks: [
        "1단계 — 경로 대조 (Ingress Controller): 요청 URL 경로를 `rules[*].http.paths[*].path`와 `pathType` 기준으로 대조합니다.",
        "2단계 — 경계 판정 (Prefix · Exact): `Prefix`는 `/` 조각 단위로, `Exact`는 끝 슬래시까지 100% 일치할 때만 통과시킵니다.",
        "3단계 — 우선순위 적용 (Routing Engine): 여러 규칙이 겹치면 가장 긴 경로가 이기며, 길이가 같을 때는 `Exact`가 `Prefix`보다 우선합니다.",
      ],
      comparison: {
        title: "`Prefix` vs `Exact` 매칭 결과 예시 (`path: /api` 기준)",
        headers: ["요청 경로", "`pathType: Prefix`", "`pathType: Exact`"],
        rows: [
          ["`/api`", "일치", "일치"],
          ["`/api/`", "일치", "불일치 (끝 슬래시 `/` 다름)"],
          ["`/api/users`", "일치 (슬래시 경계 일치)", "불일치"],
          ["`/apiv2`", "**불일치** (슬래시 경계 다름)", "불일치"],
        ],
      },
      mentalModel:
        "`Prefix`는 '폴더 트리 아래를 전부 허용(`/` 단위로 끊어서 검사)'하는 방식입니다. `Exact`는 '정확한 파일 주소 딱 1개만 허용'하는 방식입니다.",
    },
    {
      id: "host-fanout-and-default-backend",
      term: "도메인(`host`) 분기와 Fanout · `defaultBackend`",
      englishTerm: "Name-Based Virtual Hosting · Simple Fanout",
      oneLineDef:
        "`Ingress`는 `rules[*].host`로 도메인별 트래픽을 가릅니다. 한 `host` 아래 여러 `paths`를 두어 각 `Service`로 나누고, 맞는 규칙이 없을 때는 `defaultBackend`로 보냅니다.",
      whyItExists:
        "도메인이나 경로마다 `LoadBalancer`를 따로 두면 공인 IP 비용이 급증하고, 규칙에 없는 요청은 그대로 에러로 노출됩니다.",
      howItWorks: [
        "1단계 — 호스트 판별 (Ingress Controller): HTTP `Host` 헤더를 `rules[*].host`(단일 와일드카드 포함)와 비교합니다.",
        "2단계 — 경로 분기 (HTTP Paths): 일치하는 호스트 아래 `http.paths` 배열을 평가해 각 내부 `Service`로 팬아웃합니다.",
        "3단계 — 폴백 처리 (defaultBackend): 어떤 `rules`에도 맞지 않는 요청은 `spec.defaultBackend`에 지정한 폴백 `Service`로 넘깁니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.rules[*].host",
          role: "매칭할 HTTP `Host` 헤더 도메인입니다(비우면 모든 호스트를 허용).",
          example: "host: app.example.com",
        },
        {
          name: "spec.defaultBackend",
          role: "맞는 규칙이 없을 때 트래픽을 넘길 기본 `Service`를 정합니다.",
          example: "defaultBackend: { service: { name: fallback-svc, port: { number: 80 } } }",
        },
      ],
      mentalModel:
        "`host`는 '백화점 동 이름(본관 vs 별관)'입니다. `paths`는 '그 건물 안의 코너 안내(`/bakery`, `/cafe`)'이고, `defaultBackend`는 '찾는 매장이 없을 때 안내하는 고객센터'입니다.",
    },
    {
      id: "ingress-rewrite-and-tls",
      term: "경로 바꾸기(`rewrite-target`)와 `TLS` 인증서 암호화 해제",
      englishTerm: "Path Rewriting Annotations · TLS Termination",
      oneLineDef:
        "`rewrite-target` 어노테이션은 외부 경로(`/api/users`)를 앱이 원하는 경로(`/users`)로 바꿔 전달합니다. `spec.tls`는 `Secret`의 인증서로 `Ingress Controller` 앞단에서 HTTPS 암호화를 풀어 줍니다.",
      whyItExists:
        "앱은 `/`만 처리하는데 `/pay`를 그대로 넘기면 404 에러가 나고, 각 서비스에 인증서를 개별 배포하면 갱신 누락 장애가 잦습니다.",
      howItWorks: [
        "1단계 — TLS 종료 (Ingress Controller): HTTPS(443) 접속 시 같은 네임스페이스의 TLS `Secret`으로 복호화합니다.",
        "2단계 — 경로 재작성 (Annotations): `rewrite-target` 어노테이션이 있으면 백엔드 앱 경로에 맞게 URL(예: `/pay` → `/`)을 재작성합니다.",
        "3단계 — 내부 중계 (Backend Service): 암호가 풀리고 경로가 정리된 HTTP 요청을 내부 `Service`로 전달합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "nginx.ingress.kubernetes.io/rewrite-target",
          role: "NGINX 컨트롤러가 백엔드로 넘기기 전에 URL 경로를 바꿔 주는 어노테이션입니다.",
          example: "nginx.ingress.kubernetes.io/rewrite-target: /",
        },
        {
          name: "spec.tls[*].hosts / secretName",
          role: "HTTPS를 적용할 도메인과 같은 네임스페이스의 TLS `Secret` 이름을 지정합니다.",
          example: "hosts: [secure.example.com], secretName: app-tls-secret",
        },
      ],
      mentalModel:
        "`rewrite-target`은 '국제 우편 봉투 겉면의 국가 코드(`/api`)를 공항 우체국에서 떼고 국내 주소(`/users`)만 남겨 보내는 작업'입니다. `TLS`는 '로비 보안 검색대에서 암호 편지(`HTTPS`)를 개봉해 내부 부서(`HTTP`)로 전달하는 것'입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Client["클라이언트<br/>HTTPS app.example.com"] -->|"443 요청"| Controller
  subgraph IngressPlane["Ingress Controller (nginx)"]
    direction LR
    Controller["Ingress Controller Pod<br/>ingressClassName: nginx"]:::accent
    TLS["TLS Secret<br/>app-tls-secret로 HTTPS 해제"]
    Rules["라우팅 규칙<br/>/web -> web-svc<br/>/api -> rewrite 후 api-svc"]
    Controller --- TLS
    Controller --- Rules
  end
  subgraph Backends["내부 ClusterIP Service"]
    direction LR
    WebSvc["Service: web-svc<br/>port: 80"]
    ApiSvc["Service: api-svc<br/>port: 8080"]
    Fallback["defaultBackend<br/>매칭 실패 시 폴백"]:::warn
  end
  Rules -->|"/web"| WebSvc
  Rules -->|"/api -> /orders"| ApiSvc
  Rules -.->|"미매칭 요청"| Fallback

  class Controller accent
  class Fallback warn`,
  diagramCaption:
    "클라이언트의 HTTPS 요청은 Ingress Controller에서 인증서로 복호화된 뒤 호스트와 경로 규칙에 따라 내부 ClusterIP Service로 분기됩니다.",
  triageTable: [
    {
      symptom: "`ADDRESS` 비어 있음 / 무반응",
      stage: "IngressClass 매칭",
      command: "kubectl get ingress,ingressclass",
      cause: "`spec.ingressClassName` 누락·오타 또는 기본(`default`) `IngressClass` 미지정",
    },
    {
      symptom: "`404 Not Found` 반환",
      stage: "URL 경로 전달",
      command: "kubectl describe ingress <name>",
      cause: "`rewrite-target` 누락으로 `/pay` 등이 그대로 전달되거나 `Host` 헤더가 불일치",
    },
    {
      symptom: "`502 Bad Gateway` / `503`",
      stage: "백엔드 Service 연결",
      command: "kubectl get svc,ep -n <ns>",
      cause: "`backend.service.port.number`를 `containerPort`로 적었거나 `Endpoints`가 `<none>`",
    },
    {
      symptom: "TLS 인증서 불일치 / 복호화 실패",
      stage: "HTTPS 핸드셰이크",
      command: "kubectl get secret <tls-secret> -n <ns>",
      cause: "TLS `Secret` 이름 오타, 다른 네임스페이스 배치, 또는 `hosts` 도메인 불일치",
    },
  ],
  coreConcepts: [
    {
      title: "1. `kubectl create ingress` 명령형 생성 문법",
      summary:
        "들여쓰기가 깊은 `networking.k8s.io/v1` `Ingress` YAML은 `--rule` 옵션으로 뼈대를 먼저 뽑는 편이 빠릅니다.",
      bullets: [
        "`kubectl create ingress <name> --class=nginx --rule=\"host/path=svc:port\" --dry-run=client -o yaml > ing.yaml` 형식을 쓰세요.",
        "경로 뒤 `*`는 `Prefix`, 없으면 `Exact`이며, `,tls=my-tls`를 붙이면 `spec.tls` 블록도 함께 생성됩니다.",
      ],
    },
    {
      title: "2. 백엔드 포트와 `rewrite-target` 실전 체크",
      summary:
        "라우팅 설정 후 `503`이나 `404`가 뜰 때는 포트 매핑과 경로 재작성 여부를 먼저 확인합니다.",
      bullets: [
        "`backend.service.port.number`는 `Pod`의 `containerPort`가 아니라 **`Service.spec.ports[*].port`**와 맞춰야 합니다.",
        "NGINX 컨트롤러에서 `/api(/|$)(.*)`의 일부만 남기려면 `use-regex: \"true\"`와 `rewrite-target: /$2`를 함께 쓰세요.",
      ],
    },
    {
      title: "3. `Ingress` 네임스페이스 제약과 TLS `Secret`",
      summary:
        "`Ingress`는 다른 네임스페이스의 `Service`나 TLS `Secret`을 직접 참조할 수 없습니다.",
      bullets: [
        "`Ingress`, 백엔드 `Service`, `spec.tls[*].secretName`은 모두 **같은 네임스페이스**에 배치하세요.",
        "TLS 인증서는 `kubectl create secret tls <name> --cert=tls.crt --key=tls.key -n <ns>`로 만듭니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "ingress-imperative-create",
      title: "kubectl create ingress 명령형 생성 및 IngressClass 확인",
      description:
        "먼저 클러스터의 `IngressClass` 이름을 확인하고 `--rule` 옵션으로 `Prefix`·`Exact`·TLS가 포함된 YAML을 즉시 뽑습니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl get ingressclass",
          note: "`spec.ingressClassName`에 넣을 클러스터 컨트롤러 클래스 조회",
        },
        {
          token: "create secret tls",
          note: "인증서와 개인키로 `kubernetes.io/tls` 타입 `Secret` 생성",
        },
        {
          token: '--rule="app.example.com/web*=web-svc:80,tls=app-tls"',
          note: "경로 뒤 `*`로 `Prefix`를 지정하고 TLS 설정까지 한 번에 추출",
        },
      ],
      code: `# 1. 클러스터에 등록된 IngressClass 이름 확인 (예: nginx)
kubectl get ingressclass

# 2. TLS Secret 생성 (인증서/키 파일이 있을 때)
kubectl create secret tls app-tls --cert=tls.crt --key=tls.key

# 3. Prefix(*) 및 TLS 포함 Ingress YAML 뼈대 생성
kubectl create ingress app-ingress --class=nginx \\
  --rule="app.example.com/web*=web-svc:80,tls=app-tls" \\
  --rule="app.example.com/api*=api-svc:8080,tls=app-tls" \\
  --dry-run=client -o yaml > ingress.yaml`,
    },
    {
      id: "ingress-rewrite-tls-yaml",
      title: "Host/Path 라우팅 + NGINX rewrite-target + TLS Ingress YAML",
      description:
        "`/pay`로 들어온 요청을 백엔드 `pay-svc:80`의 `/`로 바꿔 보내고 TLS 인증서를 연결한 표준 매니페스트입니다.",
      language: "yaml",
      highlights: [
        {
          token: "rewrite-target: /",
          note: "외부 `/pay` 경로를 백엔드 앱의 루트(`/`) 경로로 바꿔 전달",
        },
        {
          token: "ingressClassName: nginx",
          note: "규칙을 처리할 `Ingress Controller` 클래스 명시",
        },
        {
          token: "pathType: Prefix",
          note: "`networking.k8s.io/v1`에서 모든 `paths` 항목에 필수 지정",
        },
      ],
      code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: shop-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  ingressClassName: nginx
  tls:
    - hosts:
        - shop.example.com
      secretName: app-tls
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /pay
            pathType: Prefix
            backend:
              service:
                name: pay-svc
                port:
                  number: 80
          - path: /healthz
            pathType: Exact
            backend:
              service:
                name: health-svc
                port:
                  number: 8080`,
    },
    {
      id: "ingress-verify-curl-bash",
      title: "Ingress ADDRESS 확인 및 Host 헤더 기반 라우팅 검증",
      description:
        "DNS 설정을 바꾸지 않고도 `curl -H \"Host: ...\"`나 `--resolve` 옵션으로 `Ingress` 동작을 바로 확인합니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl describe ingress",
          note: "백엔드 `Service` 연결 상태와 `Endpoints` 매칭 요약 확인",
        },
        {
          token: '-H "Host: shop.example.com"',
          note: "DNS 수정 없이 가상 호스트 라우팅 규칙을 직접 테스트",
        },
        {
          token: "--resolve shop.example.com:443",
          note: "TLS SNI 도메인을 유지한 채 특정 Ingress IP로 HTTPS 검증",
        },
      ],
      code: `# 1. Ingress에 ADDRESS가 할당되었는지 및 규칙 요약 확인
kubectl get ingress shop-ingress
kubectl describe ingress shop-ingress

# 2. Ingress Controller가 노출된 IP/NodePort로 Host 헤더를 실어 검증
curl -i -H "Host: shop.example.com" http://<INGRESS_IP>/pay
curl -vk --resolve shop.example.com:443:<INGRESS_IP> https://shop.example.com/pay`,
    },
  ],
  examTraps: [
    {
      trap: "`spec.ingressClassName`을 빠뜨렸는데 기본 `IngressClass`도 없어 `Ingress`가 전혀 동작하지 않음",
      reason:
        "기본(`is-default-class`) 클래스가 없는 클러스터에서는 `ingressClassName`이 비어 있는 `Ingress`를 컨트롤러가 무시합니다.",
      fix: "항상 `kubectl get ingressclass`로 클래스 이름을 확인해 `spec.ingressClassName`에 꼭 적으세요.",
    },
    {
      trap: "`backend.service.port.number`에 `Pod`의 `containerPort`(`8080`)를 적었는데 `Service` `port`는 `80`이라 `503` 에러 발생",
      reason:
        "`Ingress`의 백엔드 포트 설정은 `Pod`가 아니라 `Service`의 `port`와 일치해야 합니다.",
      fix: "`kubectl get svc <name>`으로 `Service`의 `PORT(S)` 첫 번째 번호를 확인해 `backend.service.port.number`에 맞추세요.",
    },
    {
      trap: "구버전 API(`extensions/v1beta1`)나 `pathType`을 빠뜨린 YAML을 작성해 `kubectl apply` 실패",
      reason:
        "Kubernetes 1.22 이후에는 `networking.k8s.io/v1`만 씁니다. 모든 `paths` 항목에 `pathType`이 필수입니다.",
      fix: "`kubectl create ingress` 명령형 생성으로 최신 양식을 뽑은 뒤 필요한 부분만 수정하세요.",
    },
    {
      trap: "`/service`로 연결했는데 백엔드 `nginx`가 `/service` 폴더를 찾다가 `404 Not Found`를 반환함",
      reason:
        "`rewrite-target` 어노테이션이 없으면 `Ingress Controller`가 원래 경로(`/service`)를 그대로 백엔드에 넘깁니다.",
      fix: "백엔드가 `/`에서 응답하는 앱이라면 컨트롤러에 맞는 `rewrite-target` 어노테이션을 추가하세요.",
    },
  ],
  watchChecklist: [
    "`Ingress` 리소스(규칙표)와 `Ingress Controller`(실제 프록시)의 역할 차이와 `ingressClassName`을 설명할 수 있습니다.",
    "`pathType: Prefix`의 슬래시(`/`) 단위 비교와 `Exact` 완전 일치의 차이를 예로 들 수 있습니다.",
    "`kubectl create ingress --rule=...`로 Host·Path·TLS가 들어간 YAML을 빠르게 만들 수 있습니다.",
    "`backend.service.port.number`가 `Service` 포트임을 확인하고, `rewrite-target`이 필요한 상황을 압니다.",
  ],
  officialDocs: [
    {
      label: "Services, Load Balancing, and Networking — Ingress",
      url: "https://kubernetes.io/docs/concepts/services-networking/ingress/",
    },
    {
      label: "Services, Load Balancing, and Networking — Ingress Controllers",
      url: "https://kubernetes.io/docs/concepts/services-networking/ingress-controllers/",
    },
  ],
};
