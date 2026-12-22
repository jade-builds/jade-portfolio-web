import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "services-networking-ingress-routing",
  sectionId: "services-networking",
  title: "Ingress Host/Path 라우팅 · Rewrite · TLS 설정",
  subtitle:
    "L7 HTTP/HTTPS 라우팅 규칙(Ingress)과 실행 주체(Ingress Controller)의 분리, pathType 매칭, rewrite-target 및 TLS 종단",
  updatedAt: "2026-12-22",
  estimatedMinutes: 11,
  preWatchSummary:
    "외부에 노출할 마이크로서비스가 20개라고 해서 `LoadBalancer` Service를 20개 만들면 비용과 공인 IP 관리가 폭증합니다. `Ingress`는 단 하나의 진입점(Ingress Controller) 뒤에서 도메인(`api.example.com`)과 URL 경로(`/users`, `/orders`)를 보고 내부 `ClusterIP` Service로 분기하는 L7 HTTP/HTTPS 라우팅 규칙표입니다. 가장 중요한 점은 **`Ingress` 리소스를 만든다고 자동으로 프록시가 뜨는 것이 아니라, 클러스터에 이미 설치된 `Ingress Controller`(NGINX, Traefik 등)가 `spec.ingressClassName`을 보고 자신의 설정을 갱신**한다는 사실입니다. 또한 `Ingress`의 백엔드는 Pod가 아니라 **Service의 이름과 Service의 `port`**를 가리킵니다.",
  deepDiveConcepts: [
    {
      id: "ingress-vs-ingress-controller",
      term: "`Ingress` 리소스(규칙 선언) vs `Ingress Controller`(L7 프록시 엔진)",
      englishTerm: "Control/Data Plane Separation · ingressClassName",
      oneLineDef:
        "`Ingress`(`networking.k8s.io/v1`)는 호스트·경로·백엔드 Service 매핑을 적은 선언형 규칙표이고, `Ingress Controller`는 클러스터 안에서 해당 규칙을 Watch하며 실제 HTTP/HTTPS 리버스 프록시 트래픽을 중계하는 실행 Pod입니다.",
      whyItExists:
        "Kubernetes는 특정 리버스 프록시 벤더(NGINX, HAProxy, Envoy, AWS ALB)에 종속되지 않도록 표준 L7 API(`Ingress`)만 정의하고 실제 패킷 처리는 플러그형 `Ingress Controller`에 위임합니다. 덕분에 동일한 Ingress YAML 구조를 유지한 채 클라우드나 온프레미스 환경에 맞는 컨트롤러를 선택할 수 있습니다.",
      howItWorks: [
        "Controller의 Watch 루프: 클러스터에 배포된 Ingress Controller Pod(예: `ingress-nginx-controller`)는 API 서버에서 `Ingress`와 `IngressClass` 객체를 Watch합니다.",
        "`ingressClassName` 매칭: 클러스터에 여러 컨트롤러가 있거나 기본 클래스가 없는 경우 `spec.ingressClassName: nginx`처럼 정확히 일치하는 `IngressClass`를 지정해야 컨트롤러가 이 규칙을 반영합니다(구버전 `kubernetes.io/ingress.class` 어노테이션 대신 `spec.ingressClassName` 필드가 표준).",
        "Service 우회가 아닌 Endpoint 직접 전달 가능: 논리적으로 Ingress는 백엔드 `Service`의 `port`를 가리키지만, 많은 Ingress Controller(예: NGINX)는 실제로 Service VIP를 한 번 더 거치지 않고 그 Service의 `EndpointSlice` Pod IP 목록을 프록시 upstream에 직접 채워 성능을 높입니다(단, YAML에는 반드시 Service 이름과 **Service `port`**를 적어야 함).",
        "Gateway API 진화 참고: 공식 차세대 표준으로 `Gateway`/`HTTPRoute`(Gateway API)가 도입되었지만 CKAD 및 많은 기존 클러스터에서는 여전히 `Ingress`가 핵심 출제 대상입니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.ingressClassName",
          role: "이 Ingress 규칙을 처리할 Ingress Controller의 `IngressClass` 이름 지정",
          example: "ingressClassName: nginx",
        },
        {
          name: "kubectl get ingressclass",
          role: "클러스터에 사용 가능한 IngressClass 이름과 기본(`default`) 여부 조회",
          example: "kubectl get ingressclass",
        },
        {
          name: "backend.service.name / port.number",
          role: "요청을 넘길 내부 Service 이름과 **Service의 `port`**(Pod의 targetPort 아님!)",
          example: "name: api-svc, port: { number: 80 }",
        },
      ],
      mentalModel:
        "`Ingress`는 '건물 로비 안내판(어느 부서로 가려면 몇 번 엘리베이터를 타라는 표지판)'이고, `Ingress Controller`는 '실제 로비에 서서 손님 요청을 읽고 안내하는 안내 데스크 직원'입니다.",
    },
    {
      id: "path-types-prefix-exact",
      term: "`pathType` 3종 (`Exact` · `Prefix` · `ImplementationSpecific`) 매칭 규칙",
      englishTerm: "Ingress Path Matching · Segment Boundary Semantics",
      oneLineDef:
        "`Exact`는 대소문자까지 경로가 100% 일치해야 매칭되고, `Prefix`는 `/` 슬래시 세그먼트 단위로 접두사가 일치할 때 매칭되므로 `/api`는 `/api/v1`과는 매칭되지만 `/apiv2`와는 매칭되지 않습니다.",
      whyItExists:
        "단순 문자열 접두사 매칭을 쓰면 `/app` 규칙이 의도치 않게 `/apple` 요청까지 가로채는 버그가 발생합니다. `networking.k8s.io/v1`에서는 `pathType`을 필수 필드로 승격하고 `/` 세그먼트 경계 기준을 명확히 규정했습니다.",
      howItWorks: [
        "`Exact`: URL 경로와 완벽히 동일해야 합니다(후행 슬래시 `/` 포함 구분: `/foo` ≠ `/foo/`).",
        "`Prefix`: `/`로 나뉜 경로 세그먼트 단위로 접두사를 비교합니다. 예를 들어 `path: /aaa/bbb`는 `/aaa/bbb`, `/aaa/bbb/`, `/aaa/bbb/ccc`와 매칭되지만 `/aaa/bbbccc`와는 매칭되지 않습니다. 또한 `path: /aaa/bbb/`의 후행 슬래시는 무시하고 비교합니다.",
        "다중 매칭 우선순위: 같은 호스트 내 여러 경로가 동시에 일치하면 **가장 긴(구체적인) 경로**가 우선하며, 길이가 같으면 `Exact`가 `Prefix`보다 우선합니다.",
        "`ImplementationSpecific`: 매칭 방식을 사용하는 Ingress Controller 구현체에 전적으로 위임합니다(정규식 경로 등 특수 케이스 외 비권장).",
      ],
      keyFieldsOrFlags: [
        {
          name: "pathType: Prefix",
          role: "세그먼트(`/`) 단위 접두사 매칭 (가장 널리 쓰이는 기본 패턴)",
          example: "path: /api, pathType: Prefix",
        },
        {
          name: "pathType: Exact",
          role: "경로 문자열 완전 일치 매칭 (단일 엔드포인트 정밀 분기)",
          example: "path: /healthz, pathType: Exact",
        },
      ],
      comparison: {
        title: "`Prefix` vs `Exact` 매칭 결과 예시 (`path: /api` 기준)",
        headers: ["요청 URI", "`pathType: Prefix`", "`pathType: Exact`"],
        rows: [
          ["`/api`", "매칭", "매칭"],
          ["`/api/`", "매칭", "불일치 (후행 `/` 다름)"],
          ["`/api/users`", "매칭 (세그먼트 일치)", "불일치"],
          ["`/apiv2`", "**불일치** (세그먼트 경계 다름)", "불일치"],
        ],
      },
      mentalModel:
        "`Prefix`는 '폴더 트리 하위 전부 허용(`/` 단위로 끊어서 검사)', `Exact`는 '정확한 파일 주소 1개만 허용'으로 기억하세요.",
    },
    {
      id: "host-fanout-and-default-backend",
      term: "가상 호스트(`host`) · Fanout 라우팅과 `defaultBackend`",
      englishTerm: "Name-Based Virtual Hosting · Simple Fanout",
      oneLineDef:
        "`Ingress`는 `rules[*].host`로 도메인별 가상 호스팅을 수행하고, 하나의 `host` 아래 여러 `paths`를 두어 백엔드 Service들로 쪼개는 Fanout 라우팅 및 미매칭 요청용 `defaultBackend`를 지원합니다.",
      whyItExists:
        "한 클러스터에서 `shop.example.com`과 `admin.example.com`을 동시에 운영하거나, 동일 도메인 아래 `/web`은 프론트엔드, `/api`는 백엔드로 보내야 할 때 단일 Ingress(또는 복수 Ingress)로 L7 트래픽을 깔끔하게 분리할 수 있습니다.",
      howItWorks: [
        "Name-Based Virtual Hosting: `rules` 항목마다 `host: api.example.com`과 `host: web.example.com`을 다르게 지정하면 HTTP `Host` 헤더를 보고 서로 다른 백엔드로 보냅니다.",
        "Simple Fanout: `host`를 지정(또는 생략해 모든 호스트 허용)한 뒤 `http.paths` 배열에 `/video`, `/pay` 등을 나열해 하나의 진입점 뒤 여러 마이크로서비스로 분기합니다.",
        "와일드카드 호스트: `host: \"*.foo.com\"`처럼 첫 번째 DNS 레이블에만 와일드카드(`*`)를 사용할 수 있습니다(`foo.bar.com` 일치, `a.b.foo.com` 불일치).",
        "`spec.defaultBackend`: 어떤 `rules`의 `host`/`path`에도 매칭되지 않는 요청이 들어왔을 때 404 대신 응답을 처리할 기본 Service를 지정합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.rules[*].host",
          role: "매칭할 HTTP `Host` 헤더 도메인 (생략 시 모든 Host 헤더 허용)",
          example: "host: app.example.com",
        },
        {
          name: "spec.defaultBackend",
          role: "매칭 규칙이 없을 때 트래픽을 받을 폴백 Service (rules 없이 단독 지정도 가능)",
          example: "defaultBackend: { service: { name: fallback-svc, port: { number: 80 } } }",
        },
      ],
      mentalModel:
        "`host`는 '백화점 층수/건물 이름(식품관 vs 가전관)', `paths`는 '그 층 안의 코너 안내(`/bakery`, `/cafe`)', `defaultBackend`는 '없는 매장을 찾았을 때 연결되는 고객센터'입니다.",
    },
    {
      id: "ingress-rewrite-and-tls",
      term: "경로 재작성(`rewrite-target`)과 `TLS` Secret 인증서 종단",
      englishTerm: "Path Rewriting Annotations · TLS Termination",
      oneLineDef:
        "`rewrite-target` 어노테이션은 외부 경로 접두사(`/api/users`)를 백엔드 앱이 기대하는 경로(`/users`)로 변환해 전달하며, `spec.tls`는 `kubernetes.io/tls` Secret의 인증서로 Ingress Controller에서 HTTPS 복호화(TLS Termination)를 수행합니다.",
      whyItExists:
        "내부 백엔드 마이크로서비스는 보통 루트(`/`)나 `/users` 기준으로 작성되어 있는데, Ingress에서 `/api` 경로 아래에 마운트하면 백엔드가 `/api/users` 요청을 받고 404를 뱉습니다. 또한 서비스마다 개별적으로 HTTPS 인증서를 관리하는 대신 Ingress 경계에서 TLS를 일괄 종단하면 운영이 단순해집니다.",
      howItWorks: [
        "Path Rewrite 동작 (NGINX Ingress Controller 기준): `nginx.ingress.kubernetes.io/rewrite-target: /`를 붙이면 `/pay`로 들어온 요청을 백엔드 Service에는 `/`로 바꿔 보냅니다.",
        "정규식 캡처 그룹 재작성: `/api/users/1`에서 `/api`만 떼고 나머지(`/users/1`)를 보존하려면 `use-regex: \"true\"`와 `path: /api(/|$)(.*)` 및 `rewrite-target: /$2` 패턴을 사용합니다.",
        "TLS Secret 준비: 인증서(`tls.crt`)와 개인키(`tls.key`)를 담은 `kubernetes.io/tls` 타입 Secret을 **Ingress와 동일한 Namespace**에 생성합니다(`kubectl create secret tls my-tls --cert=... --key=...`).",
        "HTTPS 종단: Ingress `spec.tls`에 `hosts`와 `secretName`을 연결하면 클라이언트는 HTTPS(443)로 Ingress Controller와 통신하고, 컨트롤러가 복호화한 뒤 내부 백엔드 Pod로는 HTTP로 전달합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "nginx.ingress.kubernetes.io/rewrite-target",
          role: "NGINX Ingress Controller가 백엔드로 요청을 넘기기 전에 URI를 재작성하는 어노테이션",
          example: "nginx.ingress.kubernetes.io/rewrite-target: /",
        },
        {
          name: "spec.tls[*].hosts / secretName",
          role: "HTTPS를 적용할 도메인과 동일 네임스페이스의 TLS Secret 이름",
          example: "hosts: [secure.example.com], secretName: app-tls-secret",
        },
      ],
      mentalModel:
        "`rewrite-target`은 '국제 우편물 봉투 겉면의 국가 코드(`/api`)를 공항 우체국(Ingress Controller)에서 떼고 국내 배송 주소(`/users`)만 남겨 전달하는 것'이고, `TLS`는 '로비 보안 검색대에서 암호 편지(`HTTPS`)를 개봉해 내부 부서(`HTTP`)로 전달하는 것'입니다.",
    },
  ],
  architectureDiagram: `  [Client]
     |  HTTPS://app.example.com/api/orders  (or HTTP Host: app.example.com)
     v
  +------------------- Ingress Controller (e.g. nginx) -------------------+
  |  1. TLS Termination via Secret (app-tls-secret)                       |
  |  2. Match Ingress (ingressClassName: nginx)                           |
  |     - host: app.example.com                                           |
  |     - /web (Prefix) ----------------> web-svc:80                      |
  |     - /api(/|$)(.*) (rewrite: /$2) -> api-svc:8080  (receives /orders)|
  +-----------------------+---------------------------+-------------------+
                          |                           |
                          v                           v
                 [Service: web-svc]          [Service: api-svc]
                 port: 80 -> Pod:80          port: 8080 -> Pod:8080`,
  coreConcepts: [
    {
      title: "1. `kubectl create ingress` 명령형 생성 문법",
      summary:
        "`networking.k8s.io/v1` Ingress YAML은 중첩 깊이가 깊어 손으로 타이핑하면 오타가 나기 쉽습니다. `--rule` 옵션으로 뼈대를 먼저 뽑으세요.",
      bullets: [
        "형식: `kubectl create ingress <name> --class=nginx --rule=\"host/path=svc:port\" --dry-run=client -o yaml > ing.yaml`",
        "TLS까지 한 번에 넣으려면 `--rule=\"app.example.com/api*=api-svc:80,tls=my-tls\"` 형태로 작성할 수 있습니다(`*` 접미사가 `Prefix`, 생략 시 `Exact`).",
      ],
    },
    {
      title: "2. Ingress 백엔드 포트는 항상 'Service의 port'",
      summary:
        "Ingress는 Pod 컨테이너와 직접 통신하지 않고 Service 정의를 참조합니다.",
      bullets: [
        "`backend.service.port.number`에는 Pod의 `containerPort`나 Service의 `targetPort`가 아니라 **`Service.spec.ports[*].port`**(또는 port 이름 `port.name`)를 적어야 합니다.",
      ],
    },
    {
      title: "3. Ingress 네임스페이스 제약",
      summary:
        "Ingress는 자신이 속한 네임스페이스 밖의 Service나 TLS Secret을 직접 참조할 수 없습니다.",
      bullets: [
        "`Ingress`, 백엔드 `Service`, `spec.tls[*].secretName`은 모두 **같은 Namespace**에 있어야 합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "ingress-imperative-create",
      title: "kubectl create ingress 명령형 생성 및 IngressClass 확인",
      description:
        "먼저 클러스터의 IngressClass 이름을 확인하고, `--rule` 문법으로 `Prefix`/`Exact`/TLS Ingress YAML을 즉시 생성합니다.",
      language: "bash",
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
        "`/pay`로 들어온 요청을 백엔드 `pay-svc:80`의 루트(`/`)로 재작성하고 TLS 인증서를 적용한 표준 매니페스트입니다.",
      language: "yaml",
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
        "DNS 레코드를 수정하지 않고도 `curl -H \"Host: ...\"` 또는 `--resolve`로 Ingress 라우팅을 즉시 검증합니다.",
      language: "bash",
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
      trap: "`spec.ingressClassName`을 빠뜨렸는데 클러스터에 기본 IngressClass가 없어 Ingress가 전혀 동작하지 않음",
      reason:
        "기본(`is-default-class`) IngressClass가 없는 환경에서는 `ingressClassName`이 비어 있는 Ingress를 컨트롤러가 무시합니다.",
      fix: "항상 `kubectl get ingressclass`로 클래스 이름을 확인해 `spec.ingressClassName`에 명시하세요.",
    },
    {
      trap: "`backend.service.port.number`에 Pod의 `containerPort`(`8080`)를 적었는데 정작 Service `port`는 `80`이라 `503 Service Temporarily Unavailable` 발생",
      reason:
        "Ingress의 백엔드 포트 설정은 Pod가 아니라 Service 정의의 `port`와 일치해야 합니다.",
      fix: "`kubectl get svc <name>`으로 Service의 `PORT(S)` 첫 번째 번호를 확인해 `backend.service.port.number`에 맞추세요.",
    },
    {
      trap: "구버전 API(`extensions/v1beta1`) 또는 `pathType` 생략 YAML을 그대로 작성해 `kubectl apply` 실패",
      reason:
        "Kubernetes 1.22+에서는 `networking.k8s.io/v1`만 지원되며, 모든 `paths` 항목에 `pathType`(`Prefix`/`Exact`/`ImplementationSpecific`)이 필수입니다.",
      fix: "`kubectl create ingress` 명령형 생성으로 최신 스키마를 뽑아 수정하세요.",
    },
    {
      trap: "`/service`로 라우팅했는데 백엔드 nginx가 `/service` 디렉터리를 찾다 `404 Not Found`를 반환함",
      reason:
        "`rewrite-target` 어노테이션을 지정하지 않으면 Ingress Controller가 원래 경로(`/service`)를 그대로 백엔드에 전달합니다.",
      fix: "백엔드가 `/`에서 응답하는 앱이라면 사용 중인 컨트롤러(NGINX 등)에 맞는 `rewrite-target` 어노테이션을 추가하세요.",
    },
  ],
  watchChecklist: [
    "`Ingress` 리소스(선언적 규칙)와 `Ingress Controller`(실제 L7 프록시 실행체)의 역할 분담 및 `ingressClassName`을 설명할 수 있다.",
    "`pathType: Prefix`의 세그먼트 단위 매칭과 `Exact` 매칭의 차이를 예시로 구분할 수 있다.",
    "`kubectl create ingress --rule=...`로 Host/Path/TLS가 포함된 YAML을 빠르게 생성할 수 있다.",
    "`backend.service.port.number`가 Pod 포트가 아니라 Service 포트임을 확인하고, `rewrite-target`이 필요한 상황을 판단할 수 있다.",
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
