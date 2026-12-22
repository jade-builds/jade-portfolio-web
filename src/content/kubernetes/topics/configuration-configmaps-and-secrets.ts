import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "configuration-configmaps-and-secrets",
  sectionId: "configuration",
  title: "ConfigMap · Secret 주입 (env · envFrom · Volume 마운트)",
  subtitle:
    "평문 설정과 민감 데이터를 Pod에 주입하는 3가지 경로(단일 환경변수, 일괄 envFrom, 볼륨 파일 마운트)와 Base64 인코딩, 파일 권한(`defaultMode`), 실시간 갱신 전파 차이",
  updatedAt: "2026-12-22",
  estimatedMinutes: 12,
  preWatchSummary:
    "애플리케이션 설정과 비밀번호를 컨테이너 이미지나 Pod 스펙에 직접 박아 두면 환경(dev/prod)마다 이미지를 다시 빌드해야 하고 보안 사고 위험이 커집니다. Kubernetes는 비민감 설정을 `ConfigMap`으로, 자격 증명을 `Secret`으로 분리한 뒤 Pod에 **① 단일 키 `env`**, **② 전체 키 일괄 `envFrom`**, **③ `volumes` 파일 마운트** 세 가지 방식으로 주입합니다. 특히 실행 중 값을 수정했을 때 `env`/`envFrom`은 Pod를 재시작해야 반영되지만 Volume 마운트는 `kubelet`이 심볼릭 링크를 교체해 자동 갱신된다는 점과(`subPath` 사용 시 예외!), `Secret`의 Base64는 암호화가 아니라 단순 인코딩이라는 점을 명확히 구분해야 합니다.",
  deepDiveConcepts: [
    {
      id: "configmap-vs-secret-internals",
      term: "ConfigMap vs Secret 구조 차이 (`data` / `stringData` / `binaryData`) & Base64 주의점",
      englishTerm: "ConfigMap & Secret Data Representation · 1 MiB Limit",
      oneLineDef:
        "`ConfigMap`은 일반 UTF-8/바이너리 설정을 평문(`data`/`binaryData`)으로 보관하고, `Secret`은 민감 데이터의 바이너리 안전성을 위해 `data` 필드를 Base64로 인코딩하며(YAML 작성 편의를 위한 쓰기 전용 `stringData` 지원) 둘 다 단일 객체 크기 상한이 `1 MiB`입니다.",
      whyItExists:
        "설정값과 인증 토큰을 분리하면 동일한 Deployment YAML을 유지한 채 네임스페이스별 ConfigMap/Secret만 바꿔 환경을 전환할 수 있고, RBAC에서 Secret 조회 권한만 별도로 엄격히 제한할 수 있습니다. 또한 `Secret`은 `kubelet`이 노드 디스크에 쓰지 않고 `tmpfs`(메모리 기반 파일시스템)에만 마운트하도록 특수 취급됩니다.",
      howItWorks: [
        "ConfigMap 데이터 필드: 일반 텍스트 키-값은 `data:` 아래에, 바이너리 파일 내용은 Base64로 인코딩해 `binaryData:` 아래에 저장합니다. (같은 키 이름이 `data`와 `binaryData`에 동시에 존재할 수 없습니다.)",
        "Secret `data` vs `stringData`: Secret YAML의 `data:` 값은 반드시 유효한 Base64 문자열이어야 합니다(`echo -n 'pw' | base64` — `-n`으로 개행 문자 제거 필수!). 반대로 사람이 YAML에 평문 그대로 적고 싶을 때는 `stringData:` 아래에 적으면 API 서버가 저장 시 자동 Base64 변환해 `data:`로 통합합니다.",
        "Base64 ≠ 암호화: Base64는 인코딩일 뿐이므로 `kubectl get secret -o yaml` 권한이 있는 누구나 디코딩할 수 있습니다. 실제 보안 저장이 필요하면 API 서버의 Encryption at Rest 설정과 최소 RBAC, 외부 시크릿 매니저 연동을 함께 적용해야 합니다.",
        "`1 MiB` 크기 상한과 `immutable: true`: ConfigMap과 Secret 모두 `etcd` 부하 방지를 위해 최대 크기가 `1 MiB`입니다. 자주 바뀌지 않는 설정에 `immutable: true`를 설정하면 `kubelet`의 Watch 부하를 크게 줄이고 실수로 덮어쓰는 사고를 막을 수 있습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "data / binaryData (ConfigMap)",
          role: "UTF-8 텍스트 설정(`data`) 및 Base64 인코딩된 바이너리(`binaryData`)",
          example: "data: { APP_MODE: \"prod\" }",
        },
        {
          name: "data / stringData (Secret)",
          role: "`data`는 Base64 필수, `stringData`는 입력 시 평문 작성 가능(조회 시 `data`로만 반환)",
          example: "stringData: { DB_PASS: \"s3cr3t\" }",
        },
        {
          name: "immutable: true",
          role: "생성 후 데이터 수정을 금지해 Watch 비용 절감 및 설정 불변성 보장",
          example: "immutable: true",
        },
        {
          name: "kubectl create configmap / secret",
          role: "`--from-literal`, `--from-file`, `--from-env-file`로 Base64 계산 없이 즉시 생성",
          example: "kubectl create secret generic db --from-literal=pass=1234",
        },
      ],
      comparison: {
        title: "ConfigMap vs Secret 핵심 비교",
        headers: ["비교 항목", "ConfigMap", "Secret"],
        rows: [
          [
            "용도 및 최대 크기",
            "비민감 일반 설정 / 최대 `1 MiB`",
            "비밀번호·토큰·TLS 키 / 최대 `1 MiB`",
          ],
          [
            "YAML `data` 형식",
            "평문 문자열 (`data`), 바이너리(`binaryData`)",
            "Base64 인코딩 필수 (`data`), 평문 입력 편의(`stringData`)",
          ],
          [
            "노드 저장 방식 (Volume)",
            "일반 노드 로컬 볼륨 디렉터리",
            "`tmpfs`(RAM 기반 휘발성 파일시스템)에 마운트",
          ],
          [
            "보안 및 RBAC",
            "일반 조회 가능 설정",
            "RBAC 별도 격리 + Encryption at Rest 권장",
          ],
        ],
      },
      mentalModel:
        "`ConfigMap`은 '일반 게시판 안내문', `Secret`은 '이중 봉투(`Base64`)에 넣어 메모리 금고(`tmpfs`)에만 잠시 꺼내 놓는 보안 카드'입니다. 단, 봉투(`Base64`)는 누구나 뜯어볼 수 있으므로 금고 접근 권한(`RBAC`)을 잠그는 것이 핵심입니다.",
    },
    {
      id: "three-injection-paths-and-live-updates",
      term: "3가지 Pod 주입 경로 (`env` · `envFrom` · `volumeMounts`)와 실시간 갱신 차이",
      englishTerm: "Env vs EnvFrom vs Volume Mount Propagation",
      oneLineDef:
        "`env`는 특정 키를 원하는 변수명으로 선택 매핑하고, `envFrom`은 모든 키를 일괄 주입하며, `volumes` 마운트는 각 키를 파일로 제공해 Pod 재시작 없이도 `kubelet` 동기화 주기에 따라 내용이 자동 갱신됩니다.",
      whyItExists:
        "애플리케이션마다 설정을 읽는 방식(환경변수 읽기 vs `application.yaml` 파일 읽기)이 다르고, 무중단 설정 핫 리로드가 필요한지 여부가 다르기 때문입니다. 단일 키 이름 변환에는 `env`, 수십 개 변수 일괄 주입에는 `envFrom`, 설정 파일이나 인증서 마운트에는 Volume 방식이 적합합니다.",
      howItWorks: [
        "1) 개별 환경변수 (`env[].valueFrom.configMapKeyRef` / `secretKeyRef`): ConfigMap의 키 이름(`db_host`)을 컨테이너 안에서는 다른 변수명(`DATABASE_HOST`)으로 바꿔 주입할 때 사용합니다. 존재하지 않는 키를 참조하면 `CreateContainerConfigError`가 발생합니다(단, `optional: true` 지정 시 무시).",
        "2) 일괄 환경변수 (`envFrom[].configMapRef` / `secretRef`): ConfigMap이나 Secret의 모든 키를 그대로 환경변수로 쏟아붓습니다. 필요 시 `prefix: APP_`를 붙여 충돌을 방지합니다. (단, 환경변수 명명 규칙에 어긋나는 키 이름 예: `app.properties`는 건너뛰고 이벤트를 남깁니다.)",
        "3) Volume 마운트 (`spec.volumes[].configMap` / `secret` + `volumeMounts`): 각 키가 파일명이 되고 값이 파일 내용이 됩니다. `kubelet`은 마운트 디렉터리 안에 `..data` 심볼릭 링크를 두어 주기적 sync(보통 최대 1~2분 내외) 시 원자적(atomic)으로 파일을 교체합니다.",
        "환경변수 vs 볼륨 갱신 결정적 차이: 프로세스가 시작될 때 복사된 환경변수(`env`, `envFrom`)는 ConfigMap/Secret을 수정해도 **Pod를 재시작(Deployment rollout 등)하기 전까지 절대 바뀌지 않습니다.** 반면 일반 Volume 마운트는 `kubelet`이 자동 업데이트합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "configMapKeyRef / secretKeyRef",
          role: "`env`에서 특정 1개 키만 골라 원하는 환경변수 이름으로 주입",
          example: "configMapKeyRef: { name: app-cfg, key: LOG_LEVEL }",
        },
        {
          name: "envFrom.configMapRef / secretRef",
          role: "객체의 모든 유효한 키를 한꺼번에 환경변수로 주입 (`prefix` 지정 가능)",
          example: "envFrom: [{ secretRef: { name: db-sec } }]",
        },
        {
          name: "volumes[].configMap / secret",
          role: "키를 파일명, 값을 파일 본문으로 마운트 (Secret은 `secretName`, ConfigMap은 `name` 키 주의!)",
          example: "secret: { secretName: tls-cert }",
        },
        {
          name: "optional: true",
          role: "참조하는 ConfigMap/Secret이나 특정 키가 없어도 Pod 기동을 실패시키지 않음",
          example: "optional: true",
        },
      ],
      comparison: {
        title: "ConfigMap/Secret 3가지 주입 방식 비교",
        headers: ["주입 방식", "적합한 사용 사례", "수정 후 반영 여부 / 주의점"],
        rows: [
          [
            "`env` (`*KeyRef`)",
            "1~3개 키 선택, 키 이름과 변수명을 다르게 매핑할 때",
            "자동 반영 안 됨 (Pod 재시작 필요) / 오타 시 `CreateContainerConfigError`",
          ],
          [
            "`envFrom` (`*Ref`)",
            "다수 설정을 한 번에 환경변수로 넣을 때 (`prefix` 활용)",
            "자동 반영 안 됨 / 점(`.`)·하이픈 포함 키는 환경변수로 무시될 수 있음",
          ],
          [
            "`volumes` 마운트",
            "`nginx.conf`, TLS 인증서 등 파일 기반 설정 및 핫 리로드",
            "`kubelet`이 자동 갱신 (`..data` 심볼릭 링크 교체, 단 `subPath` 예외)",
          ],
        ],
      },
      mentalModel:
        "`env`/`envFrom`은 '출근할 때 한 번 받아 가는 인쇄된 지시서(근무 중 본사 공지가 바뀌어도 내 손의 종이는 안 바뀜)'이고, `Volume` 마운트는 '실시간으로 본사 직원이 내용물을 갈아 끼워 주는 공유 사물함'입니다.",
    },
    {
      id: "volume-mount-subpath-items-defaultmode",
      term: "볼륨 마운트 세부 제어 (`items` · `subPath` · `defaultMode`)",
      englishTerm: "Volume Projection · File Permissions · subPath Caveat",
      oneLineDef:
        "ConfigMap/Secret 볼륨은 기본적으로 대상 디렉터리를 통째로 덮어쓰며 `0644` 권한으로 마운트되므로, 기존 파일 보호에는 `subPath`, 키 선택/이름 변경에는 `items`, SSH 키 등 권한 제한에는 `defaultMode`를 사용합니다.",
      whyItExists:
        "예컨대 `/etc/nginx/conf.d/`에 기본 설정 파일이 이미 있는 컨테이너에서 `/etc/nginx/conf.d` 전체를 ConfigMap 볼륨으로 마운트하면 기존 파일이 모두 가려져 사라집니다. 반대로 특정 파일 하나만 꽂아 넣거나 실행 권한(`0755`)·보안 권한(`0400`)을 맞춰야 하는 실전 요구를 제어하기 위함입니다.",
      howItWorks: [
        "디렉터리 마운트 덮어쓰기 현상: `mountPath: /etc/app`에 볼륨을 마운트하면 이미지 내부의 `/etc/app` 기존 파일은 모두 숨겨지고 오직 ConfigMap/Secret 키 파일만 보입니다.",
        "`subPath` 단일 파일 삽입과 갱신 중단 트레이드오프: `volumeMounts`에 `mountPath: /etc/nginx/nginx.conf`와 `subPath: nginx.conf`를 함께 주면 기존 디렉터리를 덮어쓰지 않고 해당 파일 하나만 교체합니다. **단, `subPath`로 마운트한 파일은 ConfigMap/Secret이 바뀌어도 `kubelet`이 자동 업데이트하지 않습니다!**",
        "`items` 배열로 키 필터링 및 경로/파일명 변경: `volumes[].configMap.items`에 `{ key: \"raw.conf\", path: \"prod/app.conf\" }`를 지정하면 지정한 키만 선택적으로 마운트되고 파일명도 바꿀 수 있습니다.",
        "`defaultMode` 8진수 파일 권한: 기본 권한은 `0644`(10진수 `420`)입니다. YAML에서 `defaultMode: 0400`(소유자 읽기 전용)이나 `0755`를 지정할 때는 선행 `0`을 붙인 8진수 표기(예: `0400`, 혹은 `256` 10진수 — YAML 1.1/1.2 호환을 위해 `0400` 표기 후 `kubectl describe` 확인 권장)를 사용합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "volumeMounts[*].subPath",
          role: "볼륨 내 특정 파일/하위 경로만 지정 위치에 마운트해 기존 디렉터리 내용 보존",
          example: "mountPath: /etc/nginx/nginx.conf, subPath: nginx.conf",
        },
        {
          name: "volumes[*].configMap.items",
          role: "전체 키 중 원하는 키만 골라 상대 경로(`path`)와 파일명을 재지정",
          example: "items: [{ key: cfg, path: app.yaml }]",
        },
        {
          name: "defaultMode",
          role: "마운트되는 파일의 POSIX 권한 지정 (기본 `0644`, YAML에서는 10진수/8진수 주의)",
          example: "defaultMode: 0400",
        },
        {
          name: "volumeMounts[*].readOnly",
          role: "마운트를 읽기 전용으로 명시 (ConfigMap/Secret은 원래 read-only)",
          example: "readOnly: true",
        },
      ],
      comparison: {
        title: "ConfigMap/Secret 볼륨 마운트 옵션별 동작 차이",
        headers: ["설정 조합", "기존 디렉터리 파일 보존", "ConfigMap 수정 시 자동 갱신"],
        rows: [
          [
            "기본 디렉터리 마운트 (`subPath` 없음)",
            "보존 안 됨 (마운트 경로 전체 가려짐)",
            "자동 갱신됨 (`..data` 심볼릭 링크 교체)",
          ],
          [
            "`subPath` 지정 마운트",
            "보존됨 (특정 파일 1개만 삽입)",
            "**자동 갱신 안 됨** (Pod 재시작 필요)",
          ],
          [
            "`items` 지정 (디렉터리 마운트)",
            "보존 안 됨 (지정한 `path` 파일만 존재)",
            "자동 갱신됨",
          ],
        ],
      },
      mentalModel:
        "디렉터리 마운트는 '책상 위에 새 서류함 통째로 올려 기존 물건을 덮는 것(실시간 교체 가능)', `subPath`는 '기존 서류함 틈에 파일 1장만 풀로 붙여 끼워 넣는 것(다른 물건은 살지만 나중에 그 1장만 따로 갈아 끼워 주지 않음)'입니다.",
    },
    {
      id: "secret-types-and-creation-cli",
      term: "Secret 주요 타입 3종 (`Opaque` · `tls` · `docker-registry`)과 CLI 생성",
      englishTerm: "Secret Types & Imperative Creation",
      oneLineDef:
        "Kubernetes Secret은 용도별 필수 키를 검증하는 `type`을 가지며, 실전에서는 직접 Base64 인코딩하다 줄바꿈 실수를 내는 대신 `kubectl create secret`으로 생성하는 것이 가장 안전합니다.",
      whyItExists:
        "Ingress TLS 인증서나 Private Registry 인증 자격 증명처럼 특정 컴포넌트(`kubelet`, Ingress Controller)가 정해진 키 이름(`tls.crt`/`tls.key`, `.dockerconfigjson`)을 기대하는 경우, 타입 수준에서 구조를 표준화해 설정 오류를 사전에 차단합니다.",
      howItWorks: [
        "`Opaque` (기본 `generic` 타입): 임의의 사용자 정의 키-값 쌍(DB 비밀번호, API 키 등)을 저장할 때 사용합니다. `kubectl create secret generic ...`으로 만듭니다.",
        "`kubernetes.io/tls`: Ingress TLS 종료나 HTTPS 서버용으로 `tls.crt`와 `tls.key` 두 키를 필수로 요구합니다. `kubectl create secret tls my-tls --cert=cert.pem --key=key.pem`으로 생성합니다.",
        "`kubernetes.io/docker-registry`: Pod의 `imagePullSecrets`에서 비공개 레지스트리 로그인에 사용하며 `.dockerconfigjson` 키를 자동 생성합니다.",
        "Base64 인코딩 시 `echo -n` 함정: 수동으로 YAML을 짤 때 `echo \"secret\" | base64`를 실행하면 끝에 개행 문자(`\\n`)까지 함께 인코딩되어 인증에 실패합니다. 반드시 `echo -n \"secret\" | base64`(또는 `printf '%s' ... | base64 -w0`)를 쓰거나 `stringData`를 사용해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "type: Opaque",
          role: "일반 키-값 시크릿 기본 타입 (`kubectl create secret generic`)",
          example: "kubectl create secret generic api-sec --from-literal=KEY=val",
        },
        {
          name: "type: kubernetes.io/tls",
          role: "TLS 인증서/개인키 저장 (`tls.crt`, `tls.key` 필수)",
          example: "kubectl create secret tls web-tls --cert=a.crt --key=a.key",
        },
        {
          name: "type: kubernetes.io/docker-registry",
          role: "프라이빗 레지스트리 인증 정보 (`.dockerconfigjson` 자동 구성)",
          example: "kubectl create secret docker-registry regcred --docker-server=... --docker-username=... --docker-password=...",
        },
        {
          name: "--from-env-file",
          role: "`.env` 형식 파일의 각 줄(`KEY=VAL`)을 파싱해 개별 키로 일괄 등록",
          example: "kubectl create configmap cfg --from-env-file=.env",
        },
      ],
      comparison: {
        title: "Secret 생성 옵션(`--from-*`)별 키 생성 결과",
        headers: ["CLI 플래그", "저장되는 키 이름", "저장되는 값"],
        rows: [
          [
            "`--from-literal=user=admin`",
            "`user`",
            "`admin`",
          ],
          [
            "`--from-file=/tmp/app.conf`",
            "`app.conf` (파일명)",
            "파일 전체 내용",
          ],
          [
            "`--from-file=cfg=/tmp/app.conf`",
            "`cfg` (지정 키명)",
            "파일 전체 내용",
          ],
          [
            "`--from-env-file=vars.env`",
            "파일 내 각 줄의 좌변 키들",
            "각 줄의 우변 값들",
          ],
        ],
      },
      mentalModel:
        "`kubectl create secret`은 복잡한 Base64 변환과 JSON 포맷팅을 대신 처리해 주는 전용 인코더입니다. 수동으로 `echo | base64`를 치다가 보이지 않는 줄바꿈(`\n`) 때문에 인증에 실패하는 것보다 `create ... --dry-run=client -o yaml`이 백 배 안전합니다.",
    },
  ],
  architectureDiagram: `  [ConfigMap: app-cfg]                         [Secret: app-sec (data: base64)]
    LOG_LEVEL: "info"                            DB_PASS: "czNjcjN0"
    app.conf:  "server { ... }"                  tls.crt / tls.key
          |                                            |
          +------------------+   +---------------------+
                             |   |
                             v   v
  +------------------------- Pod Spec -------------------------+
  |  (1) env (단일 키 매핑)         --> 컨테이너 환경변수 $LOG_LEVEL |  (갱신 시 재시작 필요)
  |  (2) envFrom (일괄 주입)        --> 모든 키 일괄 환경변수       |  (갱신 시 재시작 필요)
  |  (3) volumes + volumeMounts     --> /etc/config/app.conf     |  (kubelet 자동 갱신,
  |      (Secret은 tmpfs 마운트)        /etc/secret/DB_PASS      |   단 subPath 시 예외)
  +------------------------------------------------------------+`,
  coreConcepts: [
    {
      title: "1. ConfigMap · Secret 생성 3대 입력 소스",
      summary:
        "YAML을 손으로 쓰기 전에 CLI 입력 소스(`--from-literal`, `--from-file`, `--from-env-file`)를 목적에 맞게 고릅니다.",
      bullets: [
        "`--from-literal=KEY=VAL`: 짧은 키-값 몇 개를 바로 만들 때 사용합니다.",
        "`--from-file=[KEY=]PATH`: 설정 파일이나 인증서 전체 본문을 하나의 키로 담을 때 사용합니다. 디렉터리 경로를 주면 내부 모든 파일이 각각 키로 들어갑니다.",
        "`--from-env-file=PATH`: `.env` 파일의 여러 줄을 각각 독립된 키-값으로 풀어 넣을 때 사용합니다.",
      ],
    },
    {
      title: "2. 환경변수(`env`/`envFrom`) vs 볼륨 마운트 선택 기준",
      summary:
        "동일한 ConfigMap/Secret도 주입 경로에 따라 런타임 갱신 동작과 파일 보존 여부가 달라집니다.",
      bullets: [
        "개별 키 이름을 바꾸거나 1~2개만 쓸 때는 `env[].valueFrom.configMapKeyRef`/`secretKeyRef`를 씁니다.",
        "키 전체를 그대로 환경변수로 밀어 넣을 때는 `envFrom`을 쓰되, 하이픈이나 점(`.`)이 섞인 키는 유효한 환경변수가 되지 않을 수 있습니다.",
        "파일 기반 설정과 무중단 갱신이 필요하면 `volumes`로 마운트하며, 기존 디렉터리 파일을 살려야 할 때만 `subPath`(자동 갱신 비활성화)를 검토합니다.",
      ],
    },
    {
      title: "3. `volume` 정의 시 ConfigMap과 Secret의 필드명 차이",
      summary:
        "CKAD에서 가장 흔히 오타를 내는 부분이 `spec.volumes` 하위 키 이름입니다.",
      bullets: [
        "`volumes[].configMap.name`: ConfigMap 참조 시 필드명은 **`name`** 입니다.",
        "`volumes[].secret.secretName`: Secret 참조 시 필드명은 `name`이 아니라 **`secretName`** 입니다.",
        "반면 `envFrom`에서는 `configMapRef.name`과 `secretRef.name`으로 둘 다 `name`을 사용하므로 헷갈릴 때 `kubectl explain pod.spec.volumes.secret`으로 1초 만에 확인하세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "cm-secret-imperative-create",
      title: "ConfigMap · Secret 명령형 생성 (`--from-literal` / `--from-file`)",
      description:
        "Base64 개행 실수 없이 CLI로 ConfigMap과 Opaque/TLS Secret을 생성(또는 `--dry-run=client`로 YAML 추출)하는 명령입니다.",
      language: "bash",
      code: `# 1. 리터럴 값으로 ConfigMap 생성
kubectl create configmap app-config \\
  --from-literal=APP_ENV=prod \\
  --from-literal=LOG_LEVEL=info

# 2. 파일 내용 전체를 키로 담아 ConfigMap YAML 추출
kubectl create configmap nginx-conf \\
  --from-file=nginx.conf=./nginx.conf \\
  --dry-run=client -o yaml > nginx-cm.yaml

# 3. Opaque Secret 생성 (자동 Base64 인코딩)
kubectl create secret generic db-secret \\
  --from-literal=DB_USER=appuser \\
  --from-literal=DB_PASS='P@ssw0rd!'

# 4. Secret 값 디코딩 검증
kubectl get secret db-secret -o jsonpath='{.data.DB_PASS}' | base64 -d; echo`,
    },
    {
      id: "pod-all-three-injections-yaml",
      title: "env · envFrom · Volume(defaultMode) 동시 적용 Pod YAML",
      description:
        "하나의 Pod에서 단일 키 `env`, 일괄 `envFrom`, 그리고 권한(`0400`)이 지정된 Secret/ConfigMap 볼륨 마운트를 모두 사용하는 예시입니다.",
      language: "yaml",
      code: `apiVersion: v1
kind: Pod
metadata:
  name: config-demo
spec:
  containers:
    - name: app
      image: nginx:1.27
      env:
        # 1. ConfigMap 특정 키 1개를 다른 변수명으로 매핑
        - name: RUNTIME_MODE
          valueFrom:
            configMapKeyRef:
              name: app-config
              key: APP_ENV
      envFrom:
        # 2. Secret의 모든 키를 한꺼번에 환경변수로 주입
        - secretRef:
            name: db-secret
      volumeMounts:
        # 3. ConfigMap 볼륨 마운트 (파일 기반 설정)
        - name: cfg-vol
          mountPath: /etc/app-config
          readOnly: true
        # 4. Secret 볼륨 마운트 (tmpfs, 읽기 전용 권한)
        - name: sec-vol
          mountPath: /etc/db-secret
          readOnly: true
  volumes:
    - name: cfg-vol
      configMap:
        name: app-config
    - name: sec-vol
      secret:
        secretName: db-secret
        defaultMode: 0400`,
    },
  ],
  examTraps: [
    {
      trap: "`spec.volumes[].secret.name`으로 작성해 API 검증 실패 (`unknown field \"name\"`)",
      reason:
        "`configMap` 볼륨은 `name` 필드를 쓰지만 `secret` 볼륨은 `secretName` 필드를 사용하도록 스키마가 다르게 정의되어 있습니다.",
      fix: "Secret 볼륨에는 항상 `secret: { secretName: <name> }`을 사용하고, 헷갈리면 `kubectl explain pod.spec.volumes.secret`으로 확인하세요.",
    },
    {
      trap: "Secret 수동 작성 시 `echo \"mypass\" | base64`로 개행 문자(`\\n`)까지 함께 인코딩함",
      reason:
        "`echo`는 기본으로 줄바꿈 문자를 붙이므로 디코딩된 비밀번호 끝에 `\\n`이 포함되어 DB/레지스트리 인증이 실패합니다.",
      fix: "항상 `echo -n \"mypass\" | base64`를 사용하거나, 평문 입력용 `stringData:` 필드 또는 `kubectl create secret` CLI를 사용하세요.",
    },
    {
      trap: "`subPath`로 ConfigMap 파일을 마운트한 뒤 ConfigMap만 수정하고 Pod에 반영되길 기다림",
      reason:
        "Kubernetes 설계상 `subPath` 마운트는 심볼릭 링크 기반 원자적 교체를 사용할 수 없어 `kubelet`이 파일 변경을 동기화하지 않습니다.",
      fix: "실시간 갱신이 필요하면 디렉터리 전체 마운트(`subPath` 제거)를 사용하거나, 설정 변경 후 `kubectl rollout restart deploy/<name>`으로 Pod를 재기동하세요.",
    },
    {
      trap: "참조할 ConfigMap/Secret이 존재하지 않거나 키 이름에 오타가 있어 Pod가 `CreateContainerConfigError` 상태로 멈춤",
      reason:
        "`optional: true`가 기본 `false`이므로 `kubelet`이 컨테이너 기동 전에 필수 키가 없으면 컨테이너 생성을 보류합니다.",
      fix: "`kubectl describe pod`의 `Events`에서 누락된 ConfigMap/Secret 이름과 키 이름을 즉시 확인해 맞추세요.",
    },
  ],
  watchChecklist: [
    "`ConfigMap`과 `Secret`의 저장 방식 차이(`data`/`binaryData` vs `data` Base64/`stringData`, `tmpfs` 마운트)를 설명할 수 있다.",
    "`env`(개별 키), `envFrom`(일괄 주입), `volumes`(파일 마운트)의 용도와 설정 변경 시 자동 갱신 차이를 구분할 수 있다.",
    "`subPath`를 쓰면 기존 디렉터리 파일은 보존되지만 자동 갱신이 안 된다는 제약을 이해한다.",
    "`volumes[].configMap.name`과 `volumes[].secret.secretName`의 필드명 차이를 실수 없이 작성할 수 있다.",
    "`kubectl create configmap` / `secret` 명령으로 `--from-literal`과 `--from-file`을 빠르게 생성하고 `base64 -d`로 검증할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Concepts — ConfigMaps",
      url: "https://kubernetes.io/docs/concepts/configuration/configmap/",
    },
    {
      label: "Concepts — Secrets",
      url: "https://kubernetes.io/docs/concepts/configuration/secret/",
    },
    {
      label: "Tasks — Configure a Pod to Use a ConfigMap",
      url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-pod-configmap/",
    },
    {
      label: "Tasks — Distribute Credentials Securely Using Secrets",
      url: "https://kubernetes.io/docs/tasks/inject-data-application/distribute-credentials-secure/",
    },
  ],
};
