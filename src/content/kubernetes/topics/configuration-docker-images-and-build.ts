import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "configuration-docker-images-and-build",
  sectionId: "configuration",
  title: "컨테이너 이미지 빌드 · 태그 · imagePullPolicy",
  subtitle:
    "멀티 스테이지 이미지 빌드와 `.tar` 아카이브 저장, 비공개 레지스트리 인증 및 `imagePullPolicy` 규칙",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "애플리케이션 배포에서는 YAML 작성뿐 아니라 이미지를 작게 빌드하고 `.tar` 아카이브로 내보내는(`save`/`load`) 작업도 중요합니다. 클러스터에서는 `imagePullPolicy` 기본값이 이미지 태그에 따라 `Always`와 `IfNotPresent`로 갈립니다. 비공개 레지스트리 인증(`imagePullSecrets`) 위치까지 정확히 맞추면 `ErrImagePull`을 깔끔하게 예방할 수 있습니다.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`imagePullPolicy` 생략 시 `:latest`·무태그는 `Always`, 버전 태그·다이제스트는 `IfNotPresent`가 기본 적용됩니다. 비공개 레지스트리 인증은 `docker-registry` 타입 `Secret`과 `spec.imagePullSecrets`로 연결합니다.",
    },
    {
      label: "동작/적용 원리",
      text: "멀티 스테이지 Dockerfile은 빌드 도구를 `builder`에 버리고 실행 바이너리만 `runtime` 이미지로 복사합니다. 오프라인 전달은 레이어와 `ENTRYPOINT`가 보존되는 `save -o`를 씁니다.",
    },
    {
      label: "실전 포인트",
      text: "로컬 전용 이미지는 버전 태그와 `IfNotPresent` 또는 `Never`를 명시해 `ErrImagePull`을 막으세요. `imagePullSecrets`는 `containers` 안이 아니라 `spec` 바로 아래에 위치해야 합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "image-pull-policy-defaults",
      term: "`imagePullPolicy` 3종과 태그별 기본값 결정 규칙",
      englishTerm: "Image Pull Policies & Tag Resolution Rules",
      oneLineDef:
        "`imagePullPolicy`를 생략하면 `:latest`나 태그 없는 이미지는 `Always`가, `:1.27` 같은 명시적 태그나 다이제스트는 `IfNotPresent`가 기본으로 적용됩니다.",
      whyItExists:
        "로컬에만 올려 둔 이미지에 태그를 빼거나 `:latest`를 쓰면 `kubelet`이 매번 원격 레지스트리를 찾다 `ErrImagePull`로 실패하고, 반대로 캐시만 고집하면 새 이미지 반영이 누락됩니다.",
      howItWorks: [
        "1단계 — 기본 정책 결정 (kube-apiserver): `imagePullPolicy`를 비우면 `:latest`·무태그에 `Always`, 버전 태그·다이제스트에 `IfNotPresent`를 자동 삽입합니다.",
        "2단계 — 이미지 풀 판정 (kubelet): `Always`는 매번 원격 다이제스트를 검증하고, `IfNotPresent`는 노드에 이미지가 없을 때만 원격에서 내려받습니다.",
        "3단계 — 로컬 전용 예외 (kubelet): `Never`는 원격 레지스트리 접속을 전면 차단해 노드 캐시에 없으면 즉시 `ErrImageNeverPull`을 반환합니다.",
      ],
      comparison: {
        title: "이미지 표기별 기본 `imagePullPolicy`와 로컬 이미지 동작",
        headers: ["`image` 표기 예시", "생략 시 기본 정책", "레지스트리 없는 로컬 이미지일 때"],
        rows: [
          [
            "`my-app` (태그 생략)",
            "`Always` (`:latest` 취급)",
            "실패 (`ErrImagePull`) → `IfNotPresent`/`Never` 명시 필요",
          ],
          [
            "`my-app:latest`",
            "`Always`",
            "실패 (`ErrImagePull`) → `IfNotPresent`/`Never` 명시 필요",
          ],
          [
            "`my-app:1.0.0`",
            "`IfNotPresent`",
            "노드에 미리 적재돼 있으면 정상 실행",
          ],
          [
            "`my-app@sha256:...`",
            "`IfNotPresent`",
            "다이제스트 고정, 노드 캐시에 있으면 정상 실행",
          ],
        ],
      },
      mentalModel:
        "`Always`는 **매번 배달 앱으로 최신 메뉴를 확인해 주문하는 방식**, `IfNotPresent`는 **냉장고에 있으면 먹고 없을 때만 시키는 방식**, `Never`는 **냉장고 속 음식만 먹는 방식**입니다.",
    },
    {
      id: "private-registry-image-pull-secrets",
      term: "비공개 레지스트리 인증 (`imagePullSecrets`)과 `ServiceAccount` 연결",
      englishTerm: "Private Registry Authentication & ImagePullSecrets",
      oneLineDef:
        "비공개 레지스트리 이미지를 받으려면 `docker-registry` 타입의 `Secret`을 만든 뒤 `Pod`의 `spec.imagePullSecrets`나 `ServiceAccount`에 연결해야 합니다.",
      whyItExists:
        "사내 레지스트리 인증 정보를 노드 전체에 전역 저장하면 보안 경계가 무너져 다른 네임스페이스 워크로드까지 비공개 이미지를 내려받을 위험이 생깁니다.",
      howItWorks: [
        "1단계 — 인증 Secret 생성 (kubectl): `Pod`와 같은 네임스페이스에 `.dockerconfigjson`을 담은 `docker-registry` 타입 `Secret`을 만듭니다.",
        "2단계 — 참조 연결 (Pod · ServiceAccount): `Pod`의 `spec.imagePullSecrets`에 직접 적거나 `ServiceAccount`에 패치해 새 `Pod`에 자동 주입되게 합니다.",
        "3단계 — 레지스트리 인증 (kubelet): 풀 시 해당 `Secret` 자격증명으로 로그인하며, 네임스페이스 불일치나 오타 시 `ImagePullBackOff`가 뜹니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.imagePullSecrets",
          role: "`containers` 안이 아니라 `Pod` `spec` 바로 아래에 적는 인증 `Secret` 목록",
          example: "imagePullSecrets: [{ name: regcred }]",
        },
        {
          name: "kubectl create secret docker-registry",
          role: "`kubernetes.io/docker-registry` 타입의 레지스트리 인증 `Secret`을 CLI로 생성",
          example: "kubectl create secret docker-registry regcred --docker-server=ghcr.io ...",
        },
        {
          name: "ServiceAccount.imagePullSecrets",
          role: "계정에 연결해 해당 네임스페이스에서 이 계정을 쓰는 모든 새 `Pod`에 자동 적용",
          example: "kubectl patch serviceaccount default -p '{\"imagePullSecrets\":[{\"name\":\"regcred\"}]}'",
        },
      ],
      mentalModel:
        "`imagePullSecrets`는 **공항 출입증**과 같습니다. 직원(`Pod`) 목에 직접 걸거나 부서 규격(`ServiceAccount`)에 기본 포함할 수 있지만, 다른 지사(`다른 Namespace`) 출입증은 통하지 않습니다.",
    },
    {
      id: "dockerfile-multistage-and-layer-cache",
      term: "Dockerfile 멀티 스테이지 빌드 · 레이어 캐싱 · 경량화",
      englishTerm: "Multi-Stage Builds · Layer Caching & OCI Hygiene",
      oneLineDef:
        "빌드용 `builder` 단계와 실행용 `runtime` 단계를 나누고(`Multi-stage`), 의존성 설치를 소스 복사보다 위에 두면 용량과 빌드 시간을 모두 줄입니다.",
      whyItExists:
        "컴파일러·패키지 도구·소스 코드를 최종 이미지에 그대로 남기면 이미지가 수백 MB 이상으로 비대해져 새 노드 기동이 느려지고 보안 취약점(`CVE`) 노출이 커집니다.",
      howItWorks: [
        "1단계 — 의존성 캐시 적재 (Dockerfile): `go.mod`나 `package.json`을 먼저 복사·설치해 소스 변경 시 라이브러리 재다운로드를 피합니다.",
        "2단계 — 컴파일 및 산출물 복사 (Multi-Stage): 앞 단계에서 빌드만 마친 뒤 경량 `runtime` 이미지(`alpine`·`distroless`)로 실행 파일만 옮깁니다.",
        "3단계 — 실행 권한 고정 (OCI Runtime): 불필요한 컨텍스트 파일은 제외하고 비루트 `USER`를 지정해 보안 정책(`runAsNonRoot`)에 맞춥니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "FROM <image> AS builder",
          role: "컴파일과 의존성 다운로드를 전담하는 중간 빌드 스테이지 선언",
          example: "FROM golang:1.23-alpine AS builder",
        },
        {
          name: "COPY --from=builder",
          role: "앞 스테이지에서 빌드된 바이너리·정적 파일만 최종 경량 이미지로 복사",
          example: "COPY --from=builder /out/app /usr/local/bin/app",
        },
        {
          name: "USER <uid>:<gid>",
          role: "컨테이너 실행 사용자를 `root` 대신 비루트 UID로 고정",
          example: "USER 10001:10001",
        },
        {
          name: ".dockerignore",
          role: "`.git`, `node_modules`, 민감 파일이 빌드 컨텍스트로 복사되는 것을 차단",
          example: ".git\\nnode_modules\\n.env",
        },
      ],
      mentalModel:
        "집을 지을 때 **포크레인과 철근 기계(`builder`)**를 안방에 둔 채 입주하지 않고, 완공된 집과 가구(`COPY --from=builder`)만 남겨 깔끔하게 입주(`runtime`)하는 것과 같습니다.",
    },
    {
      id: "image-cli-build-tag-save-load",
      term: "이미지 빌드·태깅·아카이브 저장 (`build`/`tag`/`save`/`load`)",
      englishTerm: "Docker / Podman CLI · OCI Tarball Archive",
      oneLineDef:
        "`docker`나 `podman`으로 이미지를 빌드해 태그를 붙이고, 오프라인 전달이 필요할 때는 `export`가 아니라 레이어가 보존되는 `save -o`로 `.tar` 파일을 만듭니다.",
      whyItExists:
        "폐쇄망 환경에서 `docker export`로 컨테이너를 내보내면 이미지 레이어와 `ENTRYPOINT`·`ENV` 실행 메타데이터가 통째로 날아가 Kubernetes `Pod`로 다시 띄울 수 없습니다.",
      howItWorks: [
        "1단계 — 빌드 및 태깅 (docker · podman): Dockerfile 지시어를 실행해 이미지를 만들고 `<repo>/<name>:<tag>` 형태로 태그를 추가합니다.",
        "2단계 — 아카이브 내보내기 (save -o): 오프라인 전달 시 모든 레이어와 실행 설정을 `.tar` 파일에 보존합니다.",
        "3단계 — 런타임 적재 (docker · ctr): 대상 노드의 도커 저장소(`load -i`) 또는 `containerd` `k8s.io` 네임스페이스(`ctr images import`)에 적재합니다.",
      ],
      comparison: {
        title: "`save`/`load` vs `export`/`import` 아카이브 비교",
        headers: ["비교 항목", "`save` / `load` (이미지 단위)", "`export` / `import` (컨테이너 FS 단위)"],
        rows: [
          [
            "저장 대상",
            "빌드된 이미지 (`image:tag`)",
            "실행·중지된 컨테이너의 파일시스템",
          ],
          [
            "레이어와 실행 정보",
            "히스토리·레이어·`ENTRYPOINT`·`ENV` 모두 보존",
            "단일 층으로 합쳐지고 `ENTRYPOINT`·`ENV` 손실",
          ],
          [
            "Kubernetes 활용",
            "**표준 정답** (`ctr -n k8s.io images import` / `load`로 즉시 `Pod` 실행)",
            "단순 파일 백업용 (`Pod` 배포 부적합)",
          ],
        ],
      },
      mentalModel:
        "`save`는 **조립 설명서(`ENTRYPOINT`/`ENV`)와 부품 상자(`레이어`)를 통째로 포장해 보내는 것**이고, `export`는 완성된 가구 겉모습만 덩어리 하나로 본뜨는 것입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  DF["Multi-Stage Dockerfile<br/>builder 분리 · non-root 설정"] -->|"build -t app:1.0"| Choose{"전달 경로"}
  Choose -->|"원격 레지스트리"| Reg["Private Registry<br/>imagePullSecrets 인증"]
  Choose -->|"오프라인 tar 전달"| Tar["save -o app.tar<br/>ctr import · load"]
  subgraph Kubelet["kubelet 이미지 Pull 판정"]
    direction TB
    Reg --> Policy["imagePullPolicy 확인"]
    Tar --> Policy
    Policy -->|":latest 또는 태그 생략"| Always["Always<br/>매번 레지스트리 확인"]
    Policy -->|":1.0 또는 sha256"| IfNot["IfNotPresent<br/>로컬 캐시 우선 사용"]
  end
  Always -->|"로컬 전용 이미지일 때"| PullErr["ErrImagePull 실패"]
  class DF,IfNot accent
  class PullErr warn`,
  diagramCaption:
    "멀티 스테이지로 빌드한 이미지는 레지스트리나 tar 아카이브로 전달되며, kubelet은 태그 규칙에 따라 imagePullPolicy를 적용합니다.",
  triageTable: [
    {
      symptom: "`ErrImagePull` / `ImagePullBackOff`",
      stage: "Waiting · 이미지 풀",
      command: "kubectl describe pod <name>",
      cause: "로컬 `:latest`에 기본 `Always` 적용, 태그 오타, 또는 `imagePullSecrets` 누락·네임스페이스 불일치",
    },
    {
      symptom: "`ErrImageNeverPull`",
      stage: "Waiting · 로컬 전용",
      command: "ctr -n k8s.io images ls",
      cause: "`imagePullPolicy: Never` 설정 상태에서 해당 노드 런타임 캐시에 이미지가 없음",
    },
    {
      symptom: "`unknown field \"imagePullSecrets\"`",
      stage: "Pod YAML apply 시",
      command: "kubectl explain pod.spec.imagePullSecrets",
      cause: "`spec.imagePullSecrets` 대신 `spec.containers[0]` 아래에 잘못 들여씀",
    },
    {
      symptom: "`ENTRYPOINT` · `ENV` 유실",
      stage: "아카이브 로드 후 기동 시",
      command: "docker save -o app.tar <image:tag>",
      cause: "`docker save` 대신 컨테이너 파일시스템만 묶는 `docker export`로 `.tar`를 생성함",
    },
  ],
  coreConcepts: [
    {
      title: "1. `imagePullPolicy` · 로컬 이미지 체크포인트",
      summary: "태그 규칙에 따른 기본 정책과 로컬 전용 실행 조건을 확인합니다.",
      bullets: [
        "태그 생략·`:latest`는 `Always`, 버전 태그·`@sha256:`은 `IfNotPresent`",
        "노드에 직접 올린 이미지는 버전 태그 + `IfNotPresent` 또는 `Never` 명시",
        "`Never` 사용 시 노드에 이미지가 없으면 `ErrImageNeverPull` 발생",
      ],
    },
    {
      title: "2. 비공개 레지스트리 인증 체크포인트",
      summary: "`imagePullSecrets` 배치 위치와 네임스페이스 일치 조건입니다.",
      bullets: [
        "`containers` 안이 아니라 `spec.imagePullSecrets` 위치에 작성",
        "`Secret`은 반드시 `Pod`와 같은 네임스페이스에 `docker-registry` 타입으로 생성",
        "반복 적용은 `ServiceAccount`에 `imagePullSecrets` 패치로 자동화",
      ],
    },
    {
      title: "3. 빌드 경량화 · 아카이브 체크포인트",
      summary: "캐시 순서와 오프라인 전달 명령 실수를 방지합니다.",
      bullets: [
        "의존성 파일 설치를 `COPY . .`보다 위에 두고 `FROM ... AS` 멀티 스테이지 분리",
        "아카이브 생성은 `export` 대신 메타데이터가 남는 `save -o` 사용",
        "`containerd` 노드는 `ctr -n k8s.io images import <file.tar>`로 적재",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "multistage-dockerfile-and-save",
      title: "멀티 스테이지 Dockerfile 및 빌드 · save 아카이브 명령",
      description:
        "빌드 단계와 비루트 실행 단계를 나눈 Dockerfile과 `.tar` 아카이브 저장 예시입니다.",
      language: "bash",
      highlights: [
        {
          token: "FROM ... AS builder",
          note: "컴파일 도구와 의존성을 담는 중간 빌드 스테이지 분리",
        },
        {
          token: "COPY --from=builder",
          note: "최종 경량 이미지(`alpine`)로 실행 바이너리만 복사해 용량 축소",
        },
        {
          token: "docker save -o",
          note: "`export`와 달리 이미지 레이어·`ENTRYPOINT`·`ENV`를 유지한 `.tar` 생성",
        },
      ],
      code: `# Dockerfile (멀티 스테이지 + non-root 예시)
cat << 'EOF' > Dockerfile
FROM golang:1.23-alpine AS builder
WORKDIR /src
COPY go.mod ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /out/app ./main.go

FROM alpine:3.20
RUN adduser -D -u 10001 appuser
USER 10001
COPY --from=builder /out/app /usr/local/bin/app
ENTRYPOINT ["/usr/local/bin/app"]
EOF

# 이미지 빌드 및 태그 부여
docker build -t myrepo/web-app:1.0.0 .

# OCI/Docker tarball 아카이브로 내보내기 (메타데이터 보존)
docker save -o /tmp/web-app-1.0.0.tar myrepo/web-app:1.0.0`,
    },
    {
      id: "private-registry-secret-and-pod",
      title: "docker-registry Secret 생성 및 imagePullSecrets 적용 Pod YAML",
      description:
        "비공개 레지스트리 인증 `Secret`을 만들고 `Pod`의 이미지 풀 상태를 확인하는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "create secret docker-registry",
          note: "`kubernetes.io/docker-registry` 타입의 `.dockerconfigjson` `Secret` 생성",
        },
        {
          token: "--docker-server",
          note: "비공개 레지스트리 호스트(`registry.example.com`)와 인증 정보 지정",
        },
        {
          token: "kubectl describe pod",
          note: "`Events`에서 레지스트리 로그인 성공·`ImagePullBackOff` 여부 확인",
        },
      ],
      code: `# 1. Private Registry 인증 Secret 생성
kubectl create secret docker-registry regcred \\
  --docker-server=registry.example.com \\
  --docker-username=ci-reader \\
  --docker-password='StrongPassword!' \\
  --docker-email=ci@example.com

# 2. Pod 매니페스트 적용 및 이미지 풀 상태 확인
kubectl apply -f private-pod.yaml
kubectl describe pod private-app`,
    },
    {
      id: "private-pod-manifest-yaml",
      title: "imagePullSecrets와 imagePullPolicy가 명시된 Pod YAML",
      description:
        "`imagePullSecrets`가 `containers`가 아닌 `spec` 최상위 목록에 들어가는 구조를 확인하세요.",
      language: "yaml",
      highlights: [
        {
          token: "spec.imagePullSecrets",
          note: "`containers` 안이 아닌 `Pod` `spec` 바로 아래에 인증 `Secret` 연결",
        },
        {
          token: "imagePullPolicy: IfNotPresent",
          note: "노드 캐시에 해당 버전 이미지가 없을 때만 레지스트리에서 풀",
        },
        {
          token: "containerPort: 8080",
          note: "컨테이너가 수신 대기할 애플리케이션 포트 명시",
        },
      ],
      code: `apiVersion: v1
kind: Pod
metadata:
  name: private-app
spec:
  imagePullSecrets:
    - name: regcred
  containers:
    - name: app
      image: registry.example.com/team/web-app:1.0.0
      imagePullPolicy: IfNotPresent
      ports:
        - containerPort: 8080`,
    },
  ],
  examTraps: [
    {
      trap: "`imagePullSecrets`를 `spec.containers[0]` 아래에 적어서 스키마 오류가 남",
      reason:
        "`Pod` 안의 모든 컨테이너가 인증 `Secret`을 같이 쓸 수 있도록 `imagePullSecrets`는 `spec` 바로 아래 필드로 정해져 있습니다.",
      fix: "항상 `spec.imagePullSecrets` (`Deployment`는 `spec.template.spec.imagePullSecrets`) 위치에 적으세요.",
    },
    {
      trap: "로컬에만 올려 둔 `:latest` 이미지에 `imagePullPolicy`를 빼먹어 `ErrImagePull` 발생",
      reason:
        "태그가 `:latest`이거나 생략되면 Kubernetes가 기본으로 `Always`를 적용해 없는 원격 레지스트리를 찾아 실패합니다.",
      fix: "로컬 이미지를 띄울 때는 명시적 버전 태그(`:1.0`)와 함께 `imagePullPolicy: IfNotPresent` 또는 `Never`를 꼭 적으세요.",
    },
    {
      trap: "이미지 아카이브를 만들 때 `docker save` 대신 `docker export`를 써서 `ENTRYPOINT`와 `ENV`가 사라짐",
      reason:
        "`docker export`는 컨테이너의 파일시스템만 묶을 뿐 이미지 레이어와 실행 메타데이터(`ENTRYPOINT`, `CMD`, `ENV`)를 남기지 않습니다.",
      fix: "이미지 아카이브를 만들 때는 항상 `docker save -o <file.tar> <image:tag>` (또는 `podman save`)를 쓰세요.",
    },
  ],
  watchChecklist: [
    "`:latest`·태그 생략 시 `Always`, 명시적 버전·다이제스트 시 `IfNotPresent`가 기본 적용됨을 설명할 수 있다.",
    "`kubectl create secret docker-registry`로 `Secret`을 만들고 `spec.imagePullSecrets` 위치에 연결할 수 있다.",
    "멀티 스테이지 Dockerfile에서 `FROM ... AS`와 `COPY --from=...`으로 크기를 줄이는 이유를 안다.",
    "레이어 캐시를 살리기 위해 의존성 설치를 `COPY . .`보다 위에 배치할 수 있다.",
    "`save -o`와 `export`의 차이를 구분하고 올바른 OCI 아카이브를 만들 수 있다.",
  ],
  officialDocs: [
    {
      label: "Concepts — Container Images & imagePullPolicy",
      url: "https://kubernetes.io/docs/concepts/containers/images/",
    },
    {
      label: "Tasks — Pull an Image from a Private Registry",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/",
    },
    {
      label: "Tasks — Configure Service Accounts for Pods (ImagePullSecrets)",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/#add-imagepullsecrets-to-a-service-account",
    },
  ],
};
