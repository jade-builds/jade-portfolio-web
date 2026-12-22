import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "configuration-docker-images-and-build",
  sectionId: "configuration",
  title: "컨테이너 이미지 빌드 · 태그 · imagePullPolicy",
  subtitle:
    "CKAD 출제 범위의 OCI/Docker 컨테이너 이미지 빌드·아카이브(save/load), 멀티 스테이지 경량화, Private Registry 인증 및 `imagePullPolicy` 동작 규칙",
  updatedAt: "2026-12-22",
  estimatedMinutes: 9,
  preWatchSummary:
    "CKAD 'Application Design and Build' 도메인에는 Kubernetes YAML뿐 아니라 컨테이너 이미지를 직접 빌드·태깅·경량화하거나 OCI tarball로 내보내는(`docker save`/`podman save`) 기본 역량이 포함됩니다. 클러스터 관점에서는 노드의 `kubelet`과 CRI 런타임이 어떤 규칙으로 레지스트리에서 이미지를 당겨오는지(`imagePullPolicy`의 `Always`/`IfNotPresent`/`Never` 기본값 분기)와 비공개 레지스트리 인증(`imagePullSecrets`)을 정확히 연결해야 `ErrImagePull`/`ImagePullBackOff`를 막을 수 있습니다.",
  deepDiveConcepts: [
    {
      id: "image-pull-policy-defaults",
      term: "`imagePullPolicy` 3종(`Always`/`IfNotPresent`/`Never`)과 태그별 기본값 결정 규칙",
      englishTerm: "Image Pull Policies & Tag Resolution Rules",
      oneLineDef:
        "Pod에 `imagePullPolicy`를 생략하면 이미지 태그가 `:latest`이거나 생략된 경우 `Always`가 기본 적용되고, 명시적 버전 태그(`:1.27`)나 SHA256 다이제스트가 있으면 `IfNotPresent`가 기본 적용됩니다.",
      whyItExists:
        "개발 중 덮어쓰기 잦은 `:latest` 태그는 노드에 구버전 캐시가 남아 있어도 매번 원격 레지스트리와 다이제스트를 대조해 최신을 보장(`Always`)해야 하고, 불변이어야 하는 버전 태그(`:1.27`)나 로컬에 미리 로드해 둔(`docker/podman load`) 이미지는 불필요한 네트워크 트래픽을 아끼기 위해 로컬 캐시를 재사용(`IfNotPresent`/`Never`)해야 하기 때문입니다.",
      howItWorks: [
        "`Always`: Pod가 시작·재시작될 때마다 `kubelet`이 원격 레지스트리에 이미지 매니페스트 다이제스트를 질의합니다. 로컬에 동일 다이제스트가 캐시되어 있으면 레이어를 다시 받지 않고 통과하지만, 레지스트리 접속 자체가 실패하거나 오프라인/로컬 전용 이미지이면 `ErrImagePull`이 발생합니다!",
        "`IfNotPresent`: 노드의 CRI 이미지 캐시에 해당 태그가 없을 때만 레지스트리에서 Pull합니다. 명시적 버전 태그(`nginx:1.27`)나 `@sha256:...` 지정 시 기본값입니다.",
        "`Never`: 원격 레지스트리에 절대 접속하지 않고 오직 노드에 미리 로드된 로컬 이미지만 사용합니다. 로컬에 없으면 `ErrImageNeverPull` 상태가 됩니다.",
        "`:latest` 생략 규칙: `image: my-local-app`처럼 태그를 안 적으면 Kubernetes가 자동으로 `:latest`로 취급하고 Admission 단계에서 `imagePullPolicy: Always`를 주입합니다. 따라서 로컬에서 빌드해 `load`한 이미지를 띄울 때 태그가 `:latest`면 명시적으로 `imagePullPolicy: IfNotPresent`(또는 `Never`)를 적어야 `ErrImagePull`을 피합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "imagePullPolicy: Always",
          role: "매번 레지스트리에 이미지 다이제스트 확인 (태그 생략 또는 `:latest` 시 기본값)",
          example: "image: nginx:latest → 기본 Always",
        },
        {
          name: "imagePullPolicy: IfNotPresent",
          role: "노드에 이미지가 없을 때만 Pull (명시적 버전 태그/다이제스트 시 기본값)",
          example: "image: nginx:1.27 → 기본 IfNotPresent",
        },
        {
          name: "imagePullPolicy: Never",
          role: "로컬 노드 캐시만 사용하며 레지스트리 접근 금지 (미존재 시 `ErrImageNeverPull`)",
          example: "imagePullPolicy: Never",
        },
        {
          name: "@sha256:<digest>",
          role: "태그 변조를 원천 차단하고 모든 노드에서 100% 동일한 이미지 바이트 보장",
          example: "image: nginx@sha256:...",
        },
      ],
      comparison: {
        title: "이미지 표기 형태별 `imagePullPolicy` 기본값 및 로컬 전용 이미지 동작",
        headers: ["`image` 표기 예시", "생략 시 기본 `imagePullPolicy`", "레지스트리 없는 로컬 이미지일 때"],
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
            "노드에 미리 로드되어 있으면 정상 실행",
          ],
          [
            "`my-app@sha256:...`",
            "`IfNotPresent`",
            "다이제스트 불변 고정, 캐시 존재 시 정상 실행",
          ],
        ],
      },
      mentalModel:
        "`Always`는 '배달 앱에서 매번 메뉴판 최신 확인 후 주문(와이파이 끊기면 로컬 도시락이 있어도 실패)', `IfNotPresent`는 '냉장고(노드 캐시)에 있으면 바로 먹고 없을 때만 주문', `Never`는 '오직 냉장고 속 음식만 먹는 규칙'입니다.",
    },
    {
      id: "private-registry-image-pull-secrets",
      term: "Private Registry 인증 (`imagePullSecrets`)과 `ServiceAccount` 연동",
      englishTerm: "Private Registry Authentication & ImagePullSecrets",
      oneLineDef:
        "비공개 레지스트리에서 이미지를 받으려면 `kubernetes.io/docker-registry` 타입의 Secret을 생성한 뒤 Pod의 `spec.imagePullSecrets`에 연결하거나, 네임스페이스 `ServiceAccount`에 등록해 모든 Pod에 자동 상속시킵니다.",
      whyItExists:
        "사내 프라이빗 레지스트리나 Docker Hub Rate Limit 우회를 위한 유료 계정의 인증 정보를 노드 전체에 전역 파일로 뿌리지 않고, 네임스페이스별 Secret과 Pod/ServiceAccount 스펙만으로 안전하게 격리·위임하기 위함입니다.",
      howItWorks: [
        "1) Docker Registry Secret 생성: `kubectl create secret docker-registry regcred --docker-server=<registry> --docker-username=<user> --docker-password=<pass>`로 `.dockerconfigjson` 키를 가진 Secret을 같은 네임스페이스에 만듭니다.",
        "2) Pod/Deployment 직접 연결: `spec.imagePullSecrets: [{ name: regcred }]`를 지정합니다. 주의할 점은 `containers` 안이 아니라 **`spec` 바로 아래(Pod 레벨)**에 위치한다는 점입니다.",
        "3) ServiceAccount 자동 연결: 매번 Deployment YAML에 `imagePullSecrets`를 적기 번거롭다면 해당 Pod가 사용하는 `ServiceAccount`(예: `default`)에 `imagePullSecrets`를 패치해 두면 이후 그 ServiceAccount로 뜨는 모든 Pod에 자동 주입됩니다.",
        "네임스페이스 일치 제약: `imagePullSecrets`는 클러스터 전역이 아니라 반드시 **Pod와 동일한 네임스페이스** 안에 존재해야 `kubelet`이 읽을 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.imagePullSecrets",
          role: "컨테이너가 아닌 Pod `spec` 루트에 선언하는 레지스트리 Secret 이름 목록",
          example: "imagePullSecrets: [{ name: regcred }]",
        },
        {
          name: "kubectl create secret docker-registry",
          role: "`kubernetes.io/docker-registry` 타입의 인증 Secret을 한 줄로 생성",
          example: "kubectl create secret docker-registry regcred --docker-server=ghcr.io ...",
        },
        {
          name: "ServiceAccount.imagePullSecrets",
          role: "SA에 연결해 두면 해당 SA를 쓰는 모든 신규 Pod에 자동 전파",
          example: "kubectl patch serviceaccount default -p '{\"imagePullSecrets\":[{\"name\":\"regcred\"}]}'",
        },
      ],
      comparison: {
        title: "Private Registry 인증 연결 위치 비교",
        headers: ["연결 위치", "적용 범위", "장단점"],
        rows: [
          [
            "Pod `spec.imagePullSecrets`",
            "해당 Pod / Deployment 템플릿에만 적용",
            "명시적이고 영향 범위가 좁아 특정 앱에만 자격 부여 가능",
          ],
          [
            "`ServiceAccount.imagePullSecrets`",
            "해당 SA를 쓰는 네임스페이스 내 모든 신규 Pod",
            "YAML 중복 제거, 단 SA 권한 범위에 유의",
          ],
        ],
      },
      mentalModel:
        "`imagePullSecrets`는 공항 출입증과 같습니다. 개별 직원(`Pod`) 목에 직접 걸어 줄 수도 있고, 특정 부서 출입증 규격(`ServiceAccount`)에 기본 포함시켜 부서원 모두에게 자동 발급할 수도 있지만, 타 지사(`다른 Namespace`) 출입증은 사용할 수 없습니다.",
    },
    {
      id: "dockerfile-multistage-and-layer-cache",
      term: "Dockerfile 멀티 스테이지 빌드 · 레이어 캐싱 · 경량화 원칙",
      englishTerm: "Multi-Stage Builds · Layer Caching & OCI Hygiene",
      oneLineDef:
        "빌드 도구(컴파일러·SDK)가 포함된 `builder` 스테이지와 최종 실행 바이너리만 복사하는 최소 `runtime` 스테이지를 분리(Multi-stage)하고, 자주 안 바뀌는 의존성 설치 레이어를 소스 복사보다 위에 두면 이미지 용량과 빌드 시간을 동시에 줄일 수 있습니다.",
      whyItExists:
        "Go/Java/Node 빌드 도구와 소스 코드가 최종 런타임 이미지에 남아 있으면 이미지 크기가 수백 MB~GB로 커져 Pod 스케줄링(`ImagePull`)이 느려지고, 쉘·패키지 매니저가 공격 표면(CVE)으로 노출됩니다.",
      howItWorks: [
        "멀티 스테이지 빌드 (`FROM ... AS builder` → `COPY --from=builder`): 첫 번째 스테이지에서 소스를 컴파일하고, 두 번째 스테이지(`alpine`, `distroless`, `scratch`)로 최종 산출물 바이너리만 복사합니다.",
        "레이어 캐싱 순서 최적화: Dockerfile 명령(`FROM`, `RUN`, `COPY`)은 위에서 아래로 캐시를 검사합니다. `package.json`/`go.mod` 복사 및 의존성 설치를 `COPY . .`보다 먼저 배치해야 코드 한 줄 바뀔 때마다 의존성을 다시 받지 않습니다.",
        "`.dockerignore` 활용: `.git`, `node_modules`, 로컬 테스트/시크릿 파일이 Docker Build Context로 전송되지 않게 제외해 빌드 속도를 높이고 민감정보 유입을 막습니다.",
        "Non-root `USER` 지정: 가능하면 이미지 내부에 `USER 1000:1000`처럼 비루트 사용자를 기본 설정해 Kubernetes `runAsNonRoot: true` 보안 정책과 바로 호환되게 만듭니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "FROM <img > AS builder",
          role: "컴파일/빌드 전용 중간 스테이지 이름 지정",
          example: "FROM golang:1.23-alpine AS builder",
        },
        {
          name: "COPY --from=builder",
          role: "이전 스테이지의 빌드 결과물만 최종 경량 이미지로 복사",
          example: "COPY --from=builder /app/server /usr/local/bin/server",
        },
        {
          name: "USER <uid>",
          role: "컨테이너 기본 실행 UID를 non-root로 고정 (K8s Pod Security 준수)",
          example: "USER 65532:65532",
        },
      ],
      comparison: {
        title: "단일 스테이지 vs 멀티 스테이지 이미지 빌드 비교",
        headers: ["비교 항목", "단일 스테이지 빌드", "멀티 스테이지 빌드"],
        rows: [
          [
            "최종 이미지 크기",
            "컴파일러·캐시 포함 (수백 MB ~ 1GB+)",
            "실행 바이너리 + 최소 OS만 포함 (수 MB ~ 수십 MB)",
          ],
          [
            "보안 공격 표면",
            "`curl`, `gcc`, 소스코드, 패키지 매니저 잔존",
            "불필요한 도구 제거로 취약점(CVE) 대폭 축소",
          ],
          [
            "Kubernetes 기동 속도",
            "새 노드 이미지 Pull 지연",
            "빠른 이미지 다운로드 및 스케일 아웃",
          ],
        ],
      },
      mentalModel:
        "집을 지을 때 포크레인과 철근 가공 장비(`builder` 스테이지)까지 안방에 넣어 둔 채 입주하지 않고, 완공된 건물과 가구(`COPY --from=builder`)만 남겨 깔끔하게 입주(`runtime` 스테이지)하는 것과 같습니다.",
    },
    {
      id: "image-cli-build-tag-save-load",
      term: "실전 이미지 빌드·태깅·OCI 아카이브(`build`/`tag`/`save`/`load`)",
      englishTerm: "Docker / Podman CLI · OCI Tarball Archive",
      oneLineDef:
        "CKAD 환경에서는 `docker` 또는 `podman` CLI로 Dockerfile을 빌드하고(`<registry>/<repo>:<tag>`), 레지스트리 없이 오프라인·노드 간 전달이 필요할 때 `save -o`로 OCI/Docker 아카이브 tar 파일을 만들어 `load`/`ctr`로 적재합니다.",
      whyItExists:
        "시험 문제나 폐쇄망 환경에서 '특정 경로의 Dockerfile로 이미지를 빌드한 뒤 `.tar` 아카이브로 저장하라'거나 '로컬 이미지를 컨테이너 런타임에 적재해 Pod로 띄워라'는 과제가 출제되기 때문입니다.",
      howItWorks: [
        "이미지 빌드 및 태그 부여: `docker build -t my-app:1.0 .` (또는 `podman build --format docker -t ...`). `--build-arg`, `-f Dockerfile.prod`로 빌드 인자와 파일 경로를 지정할 수 있습니다.",
        "다중 태그 및 푸시: `docker tag my-app:1.0 localhost:5000/my-app:1.0`으로 레지스트리 주소가 포함된 새 태그를 추가한 뒤 `docker push` 합니다.",
        "tar 아카이브 내보내기/불러오기 (`save` vs `export`): `docker save -o my-app.tar my-app:1.0`은 이미지의 **모든 레이어와 메타데이터(ENTRYPOINT/ENV)**를 보존해 저장하므로 `docker load -i my-app.tar`(또는 `ctr -n k8s.io images import`)로 바로 Pod 실행에 쓸 수 있습니다. (반면 `export`는 실행 중인 컨테이너 파일시스템만 평탄화해 메타데이터가 사라집니다.)",
        "Containerd 환경 확인 (`crictl` / `ctr`): Docker 데몬 대신 `containerd`를 CRI로 쓰는 노드에서 로컬 이미지 목록은 `crictl images`, tar 적재는 `ctr -n k8s.io images import app.tar`를 사용합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "docker/podman build -t <name>:<tag> <dir>",
          role: "지정 디렉터리의 Dockerfile로 이미지 빌드 및 태깅",
          example: "docker build -t web-app:v1 -f Dockerfile .",
        },
        {
          name: "docker/podman save -o <file.tar> <image>",
          role: "이미지 레이어와 메타데이터를 포함한 OCI/Docker tarball 아카이브 저장",
          example: "podman save -o /tmp/app.tar --format oci-archive web-app:v1",
        },
        {
          name: "docker/podman load -i <file.tar>",
          role: "아카이브 tarball을 로컬 이미지 저장소로 복원",
          example: "docker load -i /tmp/app.tar",
        },
        {
          name: "ctr -n k8s.io images import",
          role: "`containerd`가 CRI인 Kubernetes 노드(`k8s.io` 네임스페이스)에 tar 이미지 직접 적재",
          example: "ctr -n k8s.io images import /tmp/app.tar",
        },
      ],
      comparison: {
        title: "`save`/`load` vs `export`/`import` 아카이브 명령 비교",
        headers: ["비교 항목", "`save` / `load` (이미지 단위)", "`export` / `import` (컨테이너 FS 단위)"],
        rows: [
          [
            "대상",
            "빌드된 이미지 (`image:tag`)",
            "실행/중지된 컨테이너의 파일시스템",
          ],
          [
            "레이어 & 메타데이터",
            "히스토리·레이어·`ENTRYPOINT`/`CMD`/`ENV` 모두 보존",
            "단일 레이어로 평탄화, `ENTRYPOINT`/`ENV` 손실",
          ],
          [
            "CKAD / K8s 용도",
            "**정답 (표준 OCI 이미지 아카이브 생성 및 적재)**",
            "단순 루트 파일시스템 백업용 (Pod 배포 부적합)",
          ],
        ],
      },
      mentalModel:
        "`save`는 '조립 설명서(`ENTRYPOINT`/`ENV`)와 부품 박스(`레이어`)를 통째로 상자에 포장해 보내는 것'이고, `export`는 '완성된 가구 겉모습만 본떠서 덩어리 하나로 떠내는 것'입니다. Kubernetes에서 다시 실행하려면 반드시 `save`/`load`를 써야 합니다.",
    },
  ],
  architectureDiagram: `  [Dockerfile (Multi-Stage)]
     |-- Stage 1: builder (SDK + 컴파일)
     +-- Stage 2: runtime (최종 바이너리 + USER non-root)
            |
            |  docker/podman build -t registry.local/app:1.2 .
            +----------------------------+----------------------------+
            | (원격 레지스트리 경로)                                   | (오프라인/노드 전달 경로)
            v                                                        v
  [Private Registry]  <--- (Secret: docker-registry)        [save -o app.tar --> ctr import]
            |                                                        |
            +----------------------------+---------------------------+
                                         v
  +--------------------- Worker Node (kubelet + CRI) ---------------------+
  |  imagePullPolicy 판정:                                                |
  |   - :latest 또는 태그 생략 --> Always (레지스트리 매번 확인)          |
  |   - :1.2 또는 @sha256     --> IfNotPresent (노드 캐시 우선 사용)      |
  |   - Never                  --> 로컬 캐시만 사용 (미존재 시 실패)       |
  +-----------------------------------------------------------------------+`,
  coreConcepts: [
    {
      title: "1. `imagePullPolicy` 기본값과 로컬 이미지 트러블슈팅",
      summary:
        "태그를 생략하거나 `:latest`를 쓰면 Kubernetes가 자동으로 `Always`를 강제한다는 점이 가장 흔한 함정입니다.",
      bullets: [
        "`image: nginx` 또는 `image: nginx:latest` → 기본 `imagePullPolicy: Always`.",
        "`image: nginx:1.27` 또는 `image: nginx@sha256:...` → 기본 `imagePullPolicy: IfNotPresent`.",
        "노드에 로컬로 빌드/로드한 이미지를 실행할 때 원격 레지스트리에 푸시하지 않았다면 `imagePullPolicy: Never` 또는 `IfNotPresent`(+명시적 버전 태그)를 설정해야 `ErrImagePull`을 막을 수 있습니다.",
      ],
    },
    {
      title: "2. Private Registry와 `imagePullSecrets` 배치 위치",
      summary:
        "`imagePullSecrets`는 `containers` 하위가 아니라 Pod `spec` 바로 아래에 위치합니다.",
      bullets: [
        "`kubectl create secret docker-registry <name> --docker-server=... --docker-username=... --docker-password=...`로 생성합니다.",
        "Deployment에서는 `spec.template.spec.imagePullSecrets` 아래에 지정하며, Secret은 반드시 Pod와 같은 네임스페이스에 있어야 합니다.",
        "인증 정보 오류나 권한 부족 시 Pod 상태는 `ImagePullBackOff`로 표시되며 `kubectl describe pod` Events에 `401 Unauthorized` 또는 `pull access denied`가 찍힙니다.",
      ],
    },
    {
      title: "3. Multi-Stage Dockerfile 및 OCI 아카이브 작업",
      summary:
        "작고 안전한 이미지를 빌드하고 필요 시 `.tar` 파일로 내보내거나 검증하는 실전 역량입니다.",
      bullets: [
        "의존성 파일(`package.json`, `requirements.txt`, `go.mod`) 복사 및 설치를 소스 `COPY . .` 위에 두어 레이어 캐시 히트율을 극대화합니다.",
        "`FROM ... AS builder`와 `COPY --from=builder`로 빌드 도구를 최종 이미지에서 완전히 분리합니다.",
        "이미지 아카이브를 생성할 때는 반드시 `docker save -o out.tar <image:tag>`(또는 `podman save`)를 사용해 레이어와 실행 메타데이터를 보존합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "multistage-dockerfile-and-save",
      title: "멀티 스테이지 Dockerfile 및 빌드 · save 아카이브 명령",
      description:
        "빌드 스테이지와 경량 non-root 실행 스테이지를 분리한 Dockerfile과 OCI tarball 저장 CLI 예시입니다.",
      language: "bash",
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
        "비공개 레지스트리 인증 Secret을 만들고 Pod `spec.imagePullSecrets`와 `imagePullPolicy`를 연결하는 표준 구성입니다.",
      language: "bash",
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
        "`imagePullSecrets`가 `containers`가 아닌 `spec` 최상위 목록에 위치하는 정확한 구조를 확인하세요.",
      language: "yaml",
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
      trap: "`imagePullSecrets`를 `spec.containers[0]` 아래에 들여써서 스키마 오류 발생",
      reason:
        "Pod 내 모든 컨테이너가 레지스트리 인증 Secret을 공유할 수 있도록 `imagePullSecrets`는 컨테이너 배열 항목이 아니라 `Pod.spec` 직속 필드로 정의되어 있습니다.",
      fix: "항상 `spec.imagePullSecrets` (Deployment에서는 `spec.template.spec.imagePullSecrets`) 위치에 배치하세요.",
    },
    {
      trap: "로컬에만 로드해 둔 이미지(`my-app:latest` 또는 태그 생략)를 Pod로 띄우면서 `imagePullPolicy`를 생략해 `ErrImagePull` 발생",
      reason:
        "태그가 `:latest`이거나 생략되면 Kubernetes가 `imagePullPolicy: Always`를 기본 적용해 존재하지 않는 원격 레지스트리에서 Pull을 시도하다 실패합니다.",
      fix: "로컬 노드 이미지를 쓸 때는 명시적 버전 태그(`:1.0`)와 함께 `imagePullPolicy: IfNotPresent` 또는 `Never`를 지정하세요.",
    },
    {
      trap: "이미지 아카이브를 만들 때 `docker save` 대신 `docker export`를 사용해 `ENTRYPOINT`와 `ENV`가 날아감",
      reason:
        "`docker export`는 컨테이너의 루트 파일시스템만 tar로 묶을 뿐 이미지 레이어 히스토리와 실행 메타데이터(`ENTRYPOINT`, `CMD`, `ENV`, `USER`)를 저장하지 않습니다.",
      fix: "이미지 백업/전달 과제에서는 항상 `docker save -o <file.tar> <image:tag>` (또는 `podman save`)를 사용하세요.",
    },
  ],
  watchChecklist: [
    "`:latest`/태그 생략 시 `Always`, 명시적 버전 태그/다이제스트 시 `IfNotPresent`가 기본 적용되는 규칙을 설명할 수 있다.",
    "`kubectl create secret docker-registry`로 Secret을 만들고 `spec.imagePullSecrets`의 정확한 들여쓰기 위치에 연결할 수 있다.",
    "멀티 스테이지 Dockerfile에서 `FROM ... AS`와 `COPY --from=...`으로 이미지 크기를 줄이는 이유를 설명할 수 있다.",
    "레이어 캐싱을 위해 의존성 설치 레이어를 소스 복사(`COPY . .`)보다 앞에 배치할 수 있다.",
    "`docker/podman save -o`와 `export`의 차이를 구분하고 올바른 OCI 아카이브를 생성할 수 있다.",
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
