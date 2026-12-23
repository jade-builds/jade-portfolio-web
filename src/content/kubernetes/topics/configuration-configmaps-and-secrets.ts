import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "configuration-configmaps-and-secrets",
  sectionId: "configuration",
  title: "ConfigMap · Secret 주입 (env · envFrom · Volume 마운트)",
  subtitle:
    "설정값과 비밀번호를 `Pod`에 넣는 3가지 방법(`env`, `envFrom`, `volumes`)과 실시간 갱신 차이",
  updatedAt: "2026-12-22",
  estimatedMinutes: 12,
  preWatchSummary:
    "설정값과 비밀번호를 이미지 안에 박아 두면 환경마다 이미지를 새로 빌드해야 합니다. Kubernetes는 일반 설정을 `ConfigMap`에, 민감 정보를 `Secret`에 분리한 뒤 `env`, `envFrom`, `volumes` 세 가지 방식으로 `Pod`에 넣어 줍니다. 환경변수 방식은 `Pod`를 다시 띄워야 값이 바뀌지만, 볼륨 마운트는 자동으로 새 파일이 반영된다는 차이를 꼭 기억하세요.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`ConfigMap`은 일반 설정을 평문으로, `Secret`은 민감 정보를 `Base64`로 보관하며 둘 다 최대 크기는 `1 MiB`입니다. 노드의 `Secret` 볼륨은 디스크 대신 메모리(`tmpfs`)에 마운트됩니다.",
    },
    {
      label: "동작/적용 원리",
      text: "`env`·`envFrom`은 기동 시 환경변수로 고정되어 수정 후 `Pod` 재시작이 필요하지만, 일반 `volumes` 마운트는 `..data` 심볼릭 링크 교체로 1~2분 내 자동 갱신됩니다.",
    },
    {
      label: "실전 포인트",
      text: "`subPath`는 기존 폴더 파일을 보호하지만 자동 갱신이 중단됩니다. `volumes[].configMap.name`과 `volumes[].secret.secretName` 필드명 차이 및 `echo -n` 줄바꿈 실수를 주의하세요.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "configmap-vs-secret-internals",
      term: "`ConfigMap` vs `Secret` 저장 구조와 `Base64` 주의점",
      englishTerm: "ConfigMap & Secret Data Representation · 1 MiB Limit",
      oneLineDef:
        "`ConfigMap`은 일반 설정을 평문으로 보관하고 `Secret`은 값을 `Base64`로 인코딩해 보관하며, 두 객체 모두 최대 크기는 `1 MiB`입니다.",
      whyItExists:
        "설정값과 비밀번호를 컨테이너 이미지 안에 박아 두면 환경마다 다시 빌드해야 하고 저장소에 자격증명이 노출됩니다. 민감 정보를 일반 설정과 분리하지 않으면 RBAC 접근 통제와 메모리(`tmpfs`) 격리를 적용할 수 없습니다.",
      howItWorks: [
        "1단계 — 저장소 인코딩 (kube-apiserver): `Secret` 평문 입력은 API 서버에서 `Base64`로 자동 변환되어 `etcd`에 저장됩니다(`1 MiB` 한도).",
        "2단계 — 노드 전달 (kubelet): `Pod` 배정 후 `ConfigMap`은 일반 볼륨 경로에, `Secret`은 휘발성 메모리(`tmpfs`)에 내려받습니다.",
        "3단계 — 감시 최적화 (kubelet): `immutable: true`를 설정하면 이후 변경이 차단되고 `Watch` 구독 부하도 줄어듭니다.",
      ],
      comparison: {
        title: "`ConfigMap` vs `Secret` 핵심 비교",
        headers: ["비교 항목", "`ConfigMap`", "`Secret`"],
        rows: [
          [
            "용도 및 최대 크기",
            "일반 앱 설정 / `1 MiB` (`etcd` 부하 방지)",
            "비밀번호·토큰·인증서 / `1 MiB`",
          ],
          [
            "YAML 데이터 필드",
            "평문 문자열(`data`), 바이너리(`binaryData`)",
            "`Base64` 필수(`data`), 평문 입력 편의(`stringData`)",
          ],
          [
            "노드 저장 방식",
            "노드의 일반 디스크 볼륨 경로",
            "디스크 미기록 — 메모리 기반 `tmpfs` 마운트",
          ],
          [
            "보안 특성",
            "일반 조회 가능 설정",
            "`Base64`는 암호화가 아니므로 RBAC 분리 및 `etcd` 암호화 필수",
          ],
        ],
      },
      mentalModel:
        "`ConfigMap`은 **공용 게시판 안내문**이고, `Secret`은 **메모리 금고(`tmpfs`)에만 꺼내 두는 봉투(`Base64`)**입니다. 봉투는 누구나 뜯어볼 수 있으니 금고 열쇠(`RBAC`)를 잠가야 합니다.",
    },
    {
      id: "three-injection-paths-and-live-updates",
      term: "3가지 주입 경로 (`env` · `envFrom` · `volumeMounts`)와 실시간 갱신 차이",
      englishTerm: "Env vs EnvFrom vs Volume Mount Propagation",
      oneLineDef:
        "`env`는 키 1개를 골라 연결하고 `envFrom`은 전체 키를 한 번에 넣으며, `volumes` 마운트는 파일로 제공해 `Pod` 재시작 없이도 자동 갱신됩니다.",
      whyItExists:
        "단일 키 이름 변경·수십 개 일괄 주입·실시간 설정 파일 교체를 구분해 적용하지 않으면 불필요한 환경변수 충돌이나 무중단 갱신 실패로 이어집니다.",
      howItWorks: [
        "1단계 — 참조 존재 검증 (kubelet): `Pod` 기동 시 참조 키를 확인하며, 키가 없으면 `CreateContainerConfigError`로 멈춥니다.",
        "2단계 — 초기 주입 (kubelet): `env`·`envFrom`은 프로세스 환경변수로 고정되고, `volumes`는 각 키를 파일명으로 만들어 경로에 마운트합니다.",
        "3단계 — 수정 후 반영 분기 (kubelet): 환경변수는 `Pod` 재시작 전까지 안 바뀌지만, 일반 `volumes` 마운트는 `..data` 심볼릭 링크 교체로 1~2분 내 자동 갱신됩니다.",
      ],
      comparison: {
        title: "`ConfigMap`/`Secret` 3가지 주입 방식 비교",
        headers: ["주입 방식", "적합한 실무 상황", "수정 후 자동 반영 및 주의점"],
        rows: [
          [
            "`env` (`*KeyRef`)",
            "키 1~3개만 골라 다른 환경변수 이름으로 매핑할 때",
            "자동 반영 안 됨 (`Pod` 재시작 필요) / 키 오타 시 기동 멈춤",
          ],
          [
            "`envFrom` (`*Ref`)",
            "다수 키를 한 번에 환경변수로 넣을 때 (`prefix` 가능)",
            "자동 반영 안 됨 / 점(`.`)·하이픈 포함 키는 환경변수에서 누락",
          ],
          [
            "`volumes` 마운트",
            "`nginx.conf`, TLS 인증서 등 파일 형태 및 무중단 갱신",
            "`kubelet`이 자동 갱신 (`subPath`를 쓰면 갱신 중단)",
          ],
        ],
      },
      mentalModel:
        "`env`/`envFrom`은 출근 때 받아 가는 **인쇄된 지시서**(공지가 바뀌어도 종이는 그대로)이고, `volumes` 마운트는 본사가 내용물을 실시간으로 갈아 끼워 주는 **공유 사물함**입니다.",
    },
    {
      id: "volume-mount-subpath-items-defaultmode",
      term: "볼륨 마운트 세부 제어 (`items` · `subPath` · `defaultMode`)",
      englishTerm: "Volume Projection · File Permissions · subPath Caveat",
      oneLineDef:
        "볼륨 마운트는 기본적으로 폴더 전체를 가리고 `0644` 권한을 주므로, 기존 파일 보호는 `subPath`, 키 선택은 `items`, 권한 조정은 `defaultMode`로 제어합니다.",
      whyItExists:
        "기존 설정 파일이 있는 디렉터리에 볼륨을 통째로 마운트하면 원래 파일이 모두 가려져 웹 서버가 기동에 실패합니다. 또한 개인키 파일에 `0644` 기본 권한을 그대로 두면 보안 검증에서 거부됩니다.",
      howItWorks: [
        "1단계 — 키 선별 및 권한 부여 (kubelet): 볼륨 파일을 생성할 때 `items`로 필요한 키만 골라 `path`를 정하고 `defaultMode` 8진수 권한을 적용합니다.",
        "2단계 — 마운트 범위 결정 (kubelet): 일반 마운트는 폴더 전체를 덮어쓰지만, `subPath`를 주면 기존 폴더 파일을 살린 채 파일 1개만 연결합니다.",
        "3단계 — 갱신 추적 예외 (kubelet): 일반 폴더 마운트는 원본 수정 시 파일이 바뀌지만, `subPath`로 연결한 파일은 자동 갱신 대상에서 제외됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.containers[*].volumeMounts[*].subPath",
          role: "기존 폴더의 다른 파일을 가리지 않고 파일 1개만 지정 경로에 삽입 (단, 자동 갱신 불가)",
          example: "mountPath: /etc/nginx/nginx.conf, subPath: nginx.conf",
        },
        {
          name: "spec.volumes[*].configMap.items",
          role: "전체 키 중 원하는 키만 골라 상대 경로(`path`)와 새 파일명으로 매핑",
          example: "items: [{ key: raw.conf, path: prod/app.conf }]",
        },
        {
          name: "spec.volumes[*].secret.defaultMode",
          role: "마운트되는 파일의 Unix 권한 지정 (기본 `0644`, 개인키는 `0400` 권장)",
          example: "defaultMode: 0400",
        },
        {
          name: "volumes[*].configMap.name vs secret.secretName",
          role: "볼륨 참조 시 `ConfigMap`은 `name`, `Secret`은 `secretName`을 사용하는 스키마 차이",
          example: "secret: { secretName: tls-cert }",
        },
        {
          name: "spec.containers[*].volumeMounts[*].readOnly",
          role: "컨테이너 내부에서 해당 마운트 경로를 읽기 전용으로 명시",
          example: "readOnly: true",
        },
      ],
      mentalModel:
        "일반 마운트는 책상 위를 덮는 **새 서류함**(내용물 자동 교체 가능)이고, `subPath`는 기존 서류함 틈에 **종이 1장만 풀로 붙이는 것**(주변 물건은 살지만 자동 교체 불가)입니다.",
    },
    {
      id: "secret-types-and-creation-cli",
      term: "`Secret` 주요 타입 3종과 CLI 생성 (`echo -n` 함정)",
      englishTerm: "Secret Types & Imperative Creation",
      oneLineDef:
        "`Secret`은 용도별로 `Opaque`, `kubernetes.io/tls`, `kubernetes.io/docker-registry` 타입으로 나뉘며, CLI로 만들면 `Base64` 줄바꿈 실수를 막을 수 있습니다.",
      whyItExists:
        "`Ingress` TLS나 레지스트리 인증처럼 특정 키(`tls.crt`, `.dockerconfigjson`)가 고정된 기능에서 손으로 `Base64`를 변환하면 끝 줄바꿈(`\n`)이 섞여 인증 오류가 반복됩니다.",
      howItWorks: [
        "1단계 — 입력 소스 파싱 (kubectl): `kubectl create secret`이 리터럴·파일·`.env` 입력에서 키-값 쌍을 읽어 들입니다.",
        "2단계 — 무손실 인코딩 (kubectl): 줄바꿈 오류 없이 값을 `Base64`로 인코딩하고 지정된 타입의 필수 키 규격으로 조립합니다.",
        "3단계 — 저장 및 참조 (kube-apiserver): `Secret`을 저장하면 `Ingress`·`imagePullSecrets`·`Pod` 볼륨이 정해진 키 이름으로 소비합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "type: Opaque",
          role: "일반 키-값 비밀번호·API 키용 기본 타입 (`kubectl create secret generic`)",
          example: "kubectl create secret generic api-sec --from-literal=KEY=val",
        },
        {
          name: "type: kubernetes.io/tls",
          role: "`Ingress` 등 HTTPS 인증서와 개인키 보관 (`tls.crt`, `tls.key` 필수)",
          example: "kubectl create secret tls web-tls --cert=a.crt --key=a.key",
        },
        {
          name: "type: kubernetes.io/docker-registry",
          role: "비공개 레지스트리 인증용 `.dockerconfigjson` 키 자동 생성",
          example: "kubectl create secret docker-registry regcred --docker-server=... --docker-username=... --docker-password=...",
        },
        {
          name: "--from-literal / --from-file / --from-env-file",
          role: "직접 문자열, 파일 전체 내용(키=파일명), `.env` 다중 행 일괄 등록 플래그",
          example: "kubectl create configmap cfg --from-env-file=.env",
        },
      ],
      mentalModel:
        "`kubectl create secret`은 번거로운 `Base64` 변환과 JSON 조립을 대신해 주는 **전용 인코더**입니다. 손으로 변환하다 숨은 줄바꿈에 막히는 것보다 CLI `--dry-run=client -o yaml`이 안전합니다.",
    },
  ],
  architectureMermaid: `flowchart LR
  subgraph Src["설정 소스 (최대 1 MiB)"]
    direction TB
    CM["ConfigMap<br/>일반 설정 평문"]
    SEC["Secret<br/>Base64 · tmpfs 저장"]
  end
  subgraph Pod["Pod 주입 경로"]
    direction TB
    Env["env 단일 매핑<br/>원하는 변수명으로 연결"]
    EnvFrom["envFrom 일괄 주입<br/>모든 키 한 번에 등록"]
    Vol["volumes 파일 마운트<br/>자동 갱신 지원"]
    Sub["subPath 파일 삽입<br/>기존 파일 보존 · 갱신 안 됨"]
  end
  CM --> Env
  CM --> EnvFrom
  CM --> Vol
  SEC --> EnvFrom
  SEC --> Vol
  Vol --> Sub
  Env --> Restart["수정 시 Pod 재시작 필요"]
  EnvFrom --> Restart
  class CM,Vol accent
  class Sub,Restart warn`,
  diagramCaption:
    "ConfigMap과 Secret은 env, envFrom, volumes 경로로 주입되며, 볼륨 마운트만 재시작 없이 자동 갱신됩니다(subPath 제외).",
  triageTable: [
    {
      symptom: "`CreateContainerConfigError`",
      stage: "Waiting · 설정 주입 전",
      command: "kubectl describe pod <name>",
      cause: "참조한 `ConfigMap`·`Secret` 또는 필수 키 누락 (`optional: true` 미설정)",
    },
    {
      symptom: "`unknown field \"name\"`",
      stage: "Pod YAML apply 시",
      command: "kubectl explain pod.spec.volumes.secret",
      cause: "`volumes[].secret` 아래에 `secretName` 대신 `configMap`처럼 `name`을 적음",
    },
    {
      symptom: "Secret 인증 실패 (개행 혼입)",
      stage: "DB · 레지스트리 접속 시",
      command: "kubectl get secret <name> -o jsonpath='{.data.<KEY>}' | base64 -d",
      cause: "`echo \"pw\" | base64`로 끝 줄바꿈(`\\n`)까지 함께 인코딩해 실제 값이 달라짐",
    },
    {
      symptom: "수정 후 설정 파일 미갱신",
      stage: "ConfigMap 수정 2분 후",
      command: "kubectl rollout restart deploy/<name>",
      cause: "`env`/`envFrom` 주입이거나 `volumeMounts.subPath`를 사용해 자동 동기화 대상에서 제외됨",
    },
  ],
  coreConcepts: [
    {
      title: "1. CLI 생성 옵션 선택 체크포인트",
      summary: "수동 Base64 인코딩 실수를 피하는 입력 옵션을 고릅니다.",
      bullets: [
        "`--from-literal=K=V`는 단건 값, `--from-env-file`은 `.env` 다건 키 등록",
        "`--from-file=[KEY=]PATH`로 설정 파일 전체나 폴더 내 파일 일괄 저장",
        "직접 Base64 인코딩 시 줄바꿈 방지를 위해 `echo -n` 또는 `stringData` 사용",
      ],
    },
    {
      title: "2. 주입 방식 선택 체크포인트",
      summary: "무중단 갱신 여부와 기존 폴더 보존 기준으로 경로를 정합니다.",
      bullets: [
        "`env`·`envFrom`은 수정 후 `Pod` 재시작 필요 (`envFrom`은 특수문자 키 생략 주의)",
        "무중단 파일 갱신은 일반 `volumes` 마운트 사용 (`..data` 심볼릭 링크 교체)",
        "기존 디렉터리 보존은 `subPath` 사용 (단, 자동 갱신 안 되므로 재시작 필요)",
      ],
    },
    {
      title: "3. 볼륨 참조 필드명 구분 체크포인트",
      summary: "가장 자주 헷갈리는 `volumes` 하위 이름 키를 바로 대조합니다.",
      bullets: [
        "`volumes[].configMap.name` ↔ `volumes[].secret.secretName`",
        "`envFrom`에서는 `configMapRef.name`·`secretRef.name` 모두 `name` 사용",
        "누락 시 기동을 멈추지 않으려면 참조 아래 `optional: true` 추가",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "cm-secret-imperative-create",
      title: "ConfigMap · Secret 명령형 생성 (`--from-literal` / `--from-file`)",
      description:
        "줄바꿈 실수 없이 CLI로 `ConfigMap`과 `Secret`을 만들고 디코딩까지 검증하는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "--from-literal",
          note: "명령줄에서 `KEY=VALUE` 문자열을 직접 넣어 `ConfigMap`·`Secret` 생성",
        },
        {
          token: "--from-file",
          note: "설정 파일 전체 내용을 하나의 키 값으로 담아 YAML 초안 생성",
        },
        {
          token: "base64 -d",
          note: "줄바꿈(`\\n`) 오입력 없이 저장됐는지 `Secret` 값을 복호화 검증",
        },
      ],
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
        "단일 키 `env`, 일괄 `envFrom`, 권한(`0400`)이 지정된 볼륨 마운트를 한 `Pod`에 모두 적용한 예시입니다.",
      language: "yaml",
      highlights: [
        {
          token: "configMapKeyRef",
          note: "`ConfigMap`의 특정 키 1개만 골라 원하는 환경변수 이름으로 매핑",
        },
        {
          token: "envFrom.secretRef",
          note: "`Secret` 안의 모든 키를 한 번에 컨테이너 환경변수로 주입",
        },
        {
          token: "secretName / defaultMode",
          note: "`Secret` 볼륨의 전용 키 이름(`secretName`)과 읽기 전용 권한(`0400`) 설정",
        },
      ],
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
      trap: "`spec.volumes[].secret.name`으로 적어서 `unknown field \"name\"` 오류로 거부됨",
      reason:
        "`configMap` 볼륨은 `name`을 쓰지만 `secret` 볼륨은 `secretName`을 쓰도록 스키마가 다르게 정해져 있습니다.",
      fix: "`Secret` 볼륨에는 항상 `secret: { secretName: <name> }`을 쓰고, 헷갈리면 `kubectl explain pod.spec.volumes.secret`을 실행하세요.",
    },
    {
      trap: "`Secret`을 손으로 만들 때 `echo \"mypass\" | base64`로 줄바꿈(`\\n`)까지 함께 인코딩함",
      reason:
        "`echo`는 끝에 줄바꿈 문자를 붙입니다. 디코딩된 비밀번호 끝에 줄바꿈이 섞여 DB나 레지스트리 인증이 계속 실패합니다.",
      fix: "항상 `echo -n \"mypass\" | base64`를 쓰거나, 평문 입력용 `stringData:` 또는 `kubectl create secret` 명령을 쓰세요.",
    },
    {
      trap: "`subPath`로 설정 파일을 마운트한 뒤 `ConfigMap`만 고치고 `Pod`에 자동 반영되길 기다림",
      reason:
        "`subPath` 마운트는 심볼릭 링크 교체 방식을 쓸 수 없어서 `kubelet`이 변경 사항을 동기화해 주지 않습니다.",
      fix: "실시간 갱신이 필요하면 `subPath` 없이 폴더 전체를 마운트하거나, 수정 후 `kubectl rollout restart deploy/<name>`으로 재시작하세요.",
    },
    {
      trap: "`ConfigMap`/`Secret` 이름이나 키에 오타가 있어 `Pod`가 `CreateContainerConfigError`에 멈춤",
      reason:
        "`optional: true`를 주지 않으면 `kubelet`이 해당 키를 찾을 때까지 컨테이너 시작을 계속 보류합니다.",
      fix: "`kubectl describe pod`의 `Events`에서 빠진 `ConfigMap`/`Secret` 이름과 키 이름을 바로 찾아 수정하세요.",
    },
  ],
  watchChecklist: [
    "`ConfigMap`과 `Secret`의 저장 방식 차이(평문 vs `Base64` · `tmpfs` 마운트)를 설명할 수 있다.",
    "`env`, `envFrom`, `volumes`의 용도와 설정 수정 시 자동 갱신 여부를 구분할 수 있다.",
    "`subPath`를 쓰면 기존 폴더 파일은 살지만 자동 갱신이 안 된다는 제약을 알고 있다.",
    "`volumes[].configMap.name`과 `volumes[].secret.secretName` 필드명 차이를 틀리지 않고 적는다.",
    "`kubectl create configmap` / `secret`으로 생성하고 `base64 -d`로 값을 바로 확인할 수 있다.",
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
