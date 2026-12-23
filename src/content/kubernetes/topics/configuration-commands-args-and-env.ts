import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "configuration-commands-args-and-env",
  sectionId: "configuration",
  title: "Container command/args와 환경변수 오버라이드",
  subtitle:
    "Dockerfile의 `ENTRYPOINT`/`CMD`가 `Pod`의 `command`/`args`로 어떻게 덮어써지는지와 환경변수 치환 규칙",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "Docker의 `ENTRYPOINT`/`CMD`와 Kubernetes `Pod`의 `command`/`args` 이름이 달라 헷갈리기 쉽습니다. `Pod`의 `command`가 `ENTRYPOINT`를, `args`가 `CMD`를 대신합니다. 특히 `Pod`에 `command`만 적고 `args`를 비우면 이미지에 있던 기본 `CMD`까지 함께 무시된다는 점만 꼭 기억하세요.",
  summaryPoints: [
    {
      label: "핵심 구조",
      text: "`Pod`의 `command`는 Dockerfile `ENTRYPOINT`를, `args`는 `CMD`를 대체합니다. `Downward API`(`valueFrom`)는 API 조회 없이 `Pod` IP·이름·자원 한도를 주입합니다.",
    },
    {
      label: "동작/적용 원리",
      text: "`command`를 적는 순간 이미지의 기본 `CMD`도 함께 무시되며, 배열 원소는 쉘 없이 직접 `exec` 됩니다. `kubelet`은 `env`를 위에서 아래로 읽으며 `$(VAR)`를 치환합니다.",
    },
    {
      label: "실전 포인트",
      text: "`&&`·`|`·`$VAR`가 필요하면 `[\"/bin/sh\", \"-c\", \"...\"]`로 원소를 분리해 감싸세요. `env[].value`의 숫자·불리언은 반드시 큰따옴표로 감싸야 스키마 오류를 피합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "entrypoint-cmd-vs-command-args",
      term: "Dockerfile `ENTRYPOINT`/`CMD` vs `Pod` `command`/`args` 4가지 조합",
      englishTerm: "Container Entrypoint & Arguments Override Matrix",
      oneLineDef:
        "`Pod`의 `command`는 이미지의 `ENTRYPOINT`를, `args`는 `CMD`를 덮어쓰며 `command`를 적는 순간 이미지의 기존 `CMD`도 함께 버려집니다.",
      whyItExists:
        "오버라이드 우선순위를 모른 채 `command`를 적으면 이미지에 들어 있던 기본 인자가 그대로 붙을 거라 착각해 컨테이너가 곧바로 `StartError`나 오동작을 일으킵니다.",
      howItWorks: [
        "1단계 — 이미지 메타데이터 로드 (kubelet): 실행 전 컨테이너 이미지에 정의된 `ENTRYPOINT`와 `CMD` 배열을 먼저 읽습니다.",
        "2단계 — Pod 스펙 덮어쓰기 (kubelet): `args`만 있으면 `CMD`만 바꾸고, `command`를 적으면 `ENTRYPOINT`와 `CMD`를 모두 버리고 `Pod` 값으로 대체합니다.",
        "3단계 — 배열 실행 (CRI): 최종 결정된 문자열 배열(`[]string`)의 첫 원소를 실행 파일로 삼아 컨테이너 프로세스를 시작합니다.",
      ],
      comparison: {
        title: "Dockerfile (`ENTRYPOINT`/`CMD`) × `Pod` (`command`/`args`) 4가지 결과",
        headers: ["`Pod` 스펙 설정", "Dockerfile에 미치는 영향", "최종 실행 명령"],
        rows: [
          [
            "`command` 없음, `args` 없음",
            "`ENTRYPOINT` 유지, `CMD` 유지",
            "이미지 `ENTRYPOINT` + `CMD` (기본 동작)",
          ],
          [
            "`command` 있음, `args` 없음",
            "`ENTRYPOINT` 대체, **`CMD`도 함께 무시됨**",
            "`Pod` `command`만 단독 실행",
          ],
          [
            "`command` 없음, `args` 있음",
            "`ENTRYPOINT` 유지, `CMD`만 대체",
            "이미지 `ENTRYPOINT` + `Pod` `args`",
          ],
          [
            "`command` 있음, `args` 있음",
            "`ENTRYPOINT`와 `CMD` 모두 대체",
            "`Pod` `command` + `Pod` `args`",
          ],
        ],
      },
      mentalModel:
        "이름이 아니라 **역할**로 짝지으세요. `command`는 실행할 **프로그램(`ENTRYPOINT`)**, `args`는 넘겨줄 **재료(`CMD`)**이므로 새 프로그램을 고르면 옛 기본 재료는 버려집니다.",
    },
    {
      id: "shell-vs-exec-and-env-substitution",
      term: "직접 실행(`exec`) vs 쉘 실행과 `$(VAR)` 환경변수 치환",
      englishTerm: "Shell Wrapper · Variable Expansion `$(VAR)`",
      oneLineDef:
        "`command`와 `args`는 쉘을 거치지 않고 직접 실행되므로 `&&`나 `|` 같은 쉘 문법을 쓰려면 `[\"/bin/sh\", \"-c\", \"...\"]`로 감싸야 합니다.",
      whyItExists:
        "쉘 없이 복합 명령이나 `$VAR`를 그대로 적으면 공백까지 파일명으로 취급되거나 변수 치환이 전혀 일어나지 않아 컨테이너가 기동 직후 실패합니다.",
      howItWorks: [
        "1단계 — env 위→아래 해석 (kubelet): 컨테이너 시작 전 `env` 목록을 순차적으로 읽으며 앞선 변수를 뒤쪽 `$(VAR)`에 대입합니다.",
        "2단계 — command/args 치환 (kubelet): 실행 배열 안의 `$(VAR)`를 치환하고, 리터럴 문자로 남길 `$$(VAR)`는 `$` 하나만 벗깁니다.",
        "3단계 — 프로세스 기동 (CRI · /bin/sh): 직접 `exec`는 해당 바이너리를 바로 띄우고, `[\"/bin/sh\", \"-c\", \"...\"]` 래핑 시 `/bin/sh`가 `&&`와 `$VAR`를 처리합니다.",
      ],
      comparison: {
        title: "`$VAR` vs `$(VAR)` 치환 시점과 실행 방식 비교",
        headers: ["표기 / 방식", "치환 주체", "동작 조건 및 선택 기준"],
        rows: [
          [
            "`$(VAR)` (`command`/`args`·`env` 안)",
            "`kubelet` (컨테이너 시작 전)",
            "쉘(`sh -c`) 없이도 동작, `env`에 먼저 정의된 변수만 치환 가능",
          ],
          [
            "`$VAR` (`[\"/bin/sh\", \"-c\", \"...\"]` 안)",
            "컨테이너 안의 `/bin/sh`",
            "쉘 연산(`&&`, `|`, `>`)이나 `$HOSTNAME` 같은 쉘 내장 변수 필요 시 사용",
          ],
          [
            "`$VAR` (`sh -c` 없이 직접 `args` 안)",
            "치환 없음",
            "글자 `$VAR` 그대로 실행 인자로 전달되므로 주의 필요",
          ],
        ],
      },
      mentalModel:
        "`$(VAR)`는 출발 전 **`kubelet`이 미리 채워 주는 빈칸**이고, `$VAR`는 컨테이너 안에서 **`/bin/sh` 직원이 읽는 메모**입니다. 직원을 안 부르면(`sh -c` 생략) `$VAR`는 그냥 글자로 남습니다.",
    },
    {
      id: "env-and-downward-api-injection",
      term: "환경변수 주입 (`env` · `Downward API` `fieldRef`)",
      englishTerm: "Container Env · Downward API",
      oneLineDef:
        "컨테이너 환경변수는 고정 값(`value`)뿐 아니라 `Pod` 이름·IP·할당 자원을 API 조회 없이 바로 꺼내 쓰는 `Downward API`(`valueFrom`)로도 주입할 수 있습니다.",
      whyItExists:
        "앱이 로그나 클러스터 식별을 위해 자기 `Pod` IP·노드명·메모리 한도를 조회하려고 직접 Kubernetes API를 부르면 불필요한 RBAC 권한과 클라이언트 의존성이 생깁니다.",
      howItWorks: [
        "1단계 — 환경변수 소스 수집 (kubelet): 컨테이너를 띄우기 전에 고정 문자열 `value`와 `valueFrom` 참조 대상 값을 모읍니다.",
        "2단계 — 메타데이터·자원 주입 (Downward API): `Pod` 이름·IP·노드명과 컨테이너 CPU/메모리 할당치를 환경변수 테이블에 채워 프로세스에 전달합니다.",
        "3단계 — 실행 중 변경 반영 (Deployment): `kubectl set env` 실행 시 템플릿이 바뀌며 새 `ReplicaSet` 롤아웃을 통해 변수가 교체됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.containers[*].env[].value",
          role: "정적 문자열 할당 (숫자·불리언도 스키마 오류 방지를 위해 큰따옴표 필수)",
          example: "name: APP_PORT, value: \"8080\"",
        },
        {
          name: "env[].valueFrom.fieldRef.fieldPath",
          role: "`Pod` 메타데이터(`metadata.name`, `status.podIP`, `spec.nodeName`) 동적 주입",
          example: "fieldPath: status.podIP",
        },
        {
          name: "env[].valueFrom.resourceFieldRef",
          role: "컨테이너의 `limits.memory`, `requests.cpu` 등 할당 자원 수치 주입",
          example: "resource: limits.memory",
        },
        {
          name: "kubectl run ... --command -- <cmd>",
          role: "`--command` 유무로 `--` 뒤 인자를 `command`에 넣을지 `args`에 넣을지 분기",
          example: "kubectl run p --image=busybox --command -- sleep 3600",
        },
        {
          name: "kubectl set env",
          role: "`Deployment` 등의 환경변수를 즉시 추가·수정하거나 키 뒤 `-`로 삭제",
          example: "kubectl set env deploy/api DEBUG=true",
        },
      ],
      mentalModel:
        "`env`는 이름표를 손으로 적어 붙이는 방식이고, `Downward API`(`fieldRef`)는 관리실에 묻지 않고 현관 안쪽 표지판에서 내 방 번호(`status.podIP`)를 바로 읽는 장치입니다.",
    },
  ],
  architectureMermaid: `flowchart LR
  subgraph Img["이미지 기본값 (Dockerfile)"]
    direction TB
    EP["ENTRYPOINT<br/>기본 실행 프로그램"]
    CMD["CMD<br/>기본 인자"]
  end
  subgraph PodSpec["Pod YAML 오버라이드"]
    direction TB
    ArgsOnly["args만 지정<br/>ENTRYPOINT 유지 후 CMD 교체"]
    WithCmd["command 지정<br/>ENTRYPOINT와 CMD 모두 무시"]
    EnvStep["env 위에서 아래로 해석<br/>$(VAR) 치환"]
  end
  EP --> ArgsOnly
  CMD --> WithCmd
  ArgsOnly --> Exec["컨테이너 실행<br/>직접 exec 또는 /bin/sh -c"]
  WithCmd --> Exec
  EnvStep --> Exec
  Trap["공백 포함 단일 문자열<br/>예: /bin/sh -c echo"] -->|"실행 파일 못 찾음"| Fail["StartError<br/>컨테이너 기동 실패"]
  class ArgsOnly,Exec accent
  class Trap,Fail warn`,
  diagramCaption:
    "Pod의 command는 ENTRYPOINT와 CMD를 모두 덮어쓰며, kubelet은 env를 위에서 아래로 치환한 뒤 컨테이너를 실행합니다.",
  triageTable: [
    {
      symptom: "`StartError` (executable not found)",
      stage: "Waiting · 컨테이너 기동 직전",
      command: "kubectl describe pod <name>",
      cause: "`command: [\"/bin/sh -c echo\"]`처럼 공백 포함 명령을 1개 원소로 적어 실행 파일을 찾지 못함",
    },
    {
      symptom: "YAML 스키마 타입 오류",
      stage: "apply · create 시",
      command: "kubectl apply -f pod.yaml --dry-run=server",
      cause: "`env[].value`에 따옴표 없이 숫자(`8080`)나 불리언(`true`)을 적어 문자열 타입 검증 실패",
    },
    {
      symptom: "`CrashLoopBackOff` (기본 인자 누락)",
      stage: "Running → 즉시 종료",
      command: "kubectl logs <name> --previous",
      cause: "이미지 `ENTRYPOINT`만 유지하려다 `command`를 적어 기존 `CMD` 인자까지 모두 무시됨",
    },
    {
      symptom: "`$(VAR)` 미치환 / 리터럴 출력",
      stage: "컨테이너 실행 후 로그",
      command: "kubectl exec <pod> -- env",
      cause: "참조 변수를 `env` 아래쪽에 선언했거나 `sh -c` 래핑 없이 `$VAR`를 직접 `args`에 작성함",
    },
  ],
  coreConcepts: [
    {
      title: "1. `command` vs `args` 작성 체크포인트",
      summary: "이미지 기본 진입점 보존 여부와 배열 문법을 점검합니다.",
      bullets: [
        "`ENTRYPOINT` 유지·인자만 교체 시 `command` 생략하고 `args`만 작성",
        "공백 포함 한 줄 대신 `[\"/bin/sh\", \"-c\", \"...\"]` 원소 분리 필수",
        "`kubectl run`에서 `--command`를 붙이면 `command`, 빼면 `args`로 생성",
      ],
    },
    {
      title: "2. 쉘 실행 및 `$(VAR)` 치환 체크포인트",
      summary: "쉘 연산자와 환경변수 참조 순서를 확인합니다.",
      bullets: [
        "`&&`·`|`·`>`·`$VAR`를 쓰려면 경량 이미지 호환성이 높은 `/bin/sh -c` 사용",
        "쉘 없이 변수를 채울 때는 `$(VAR)` 사용, 원본 변수는 `env` 위쪽에 선행 선언",
        "리터럴 문자 그대로 `$(VAR)`를 넘기려면 `$$(VAR)`로 이스케이프",
      ],
    },
    {
      title: "3. `env` · `Downward API` 체크포인트",
      summary: "YAML 타입 오류를 막고 메타데이터를 안전하게 주입합니다.",
      bullets: [
        "`env[].value`의 숫자(`\"8080\"`)·불리언(`\"true\"`)은 반드시 큰따옴표로 감싸기",
        "`valueFrom.fieldRef`로 `metadata.name`, `status.podIP`, `spec.nodeName` 주입",
        "할당 자원 한도는 `valueFrom.resourceFieldRef`로 API 조회 없이 전달",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "command-args-imperative-cli",
      title: "kubectl run 으로 command vs args YAML 즉시 생성",
      description:
        "`--command` 옵션 유무에 따라 `command`와 `args` 중 어디에 생성되는지 확인하는 CLI 패턴입니다.",
      language: "bash",
      highlights: [
        {
          token: "--dry-run=client -o yaml --",
          note: "`--command` 없이 `--` 뒤에 적으면 `spec.containers[0].args`로 생성",
        },
        {
          token: "--command",
          note: "`--` 뒤의 명령을 `args` 대신 `spec.containers[0].command`로 배치",
        },
        {
          token: "create deployment ... --",
          note: "`Deployment` 템플릿 안의 컨테이너 실행 인자도 `--`로 바로 지정",
        },
      ],
      code: `# 1. --command 없음: "--" 뒤 내용이 spec.containers[0].args 로 생성됨
kubectl run args-demo --image=busybox:1.36 --restart=Never \\
  --dry-run=client -o yaml -- sleep 3600 > args-demo.yaml

# 2. --command 지정: "--" 뒤 내용이 spec.containers[0].command 로 생성됨
kubectl run cmd-demo --image=busybox:1.36 --restart=Never --command \\
  -- /bin/sh -c "echo started && sleep 3600" \\
  --dry-run=client -o yaml > cmd-demo.yaml

# 3. 환경변수까지 포함해 Deployment 생성
kubectl create deployment worker --image=busybox:1.36 \\
  --dry-run=client -o yaml -- /bin/sh -c "env && sleep 3600" > worker-deploy.yaml`,
    },
    {
      id: "pod-command-args-env-yaml",
      title: "command/args, $(VAR) 치환, Downward API가 결합된 Pod YAML",
      description:
        "쉘 실행, `$(VAR)` 치환, `Pod` IP 주입을 한 파일에서 확인하는 완성 예시입니다.",
      language: "yaml",
      highlights: [
        {
          token: 'value: "8080"',
          note: "`env[].value`의 숫자·불리언은 문자열 타입 맞추기 위해 따옴표 필수",
        },
        {
          token: "valueFrom.fieldRef",
          note: "`Downward API`로 `Pod` 이름(`metadata.name`)과 IP(`status.podIP`) 주입",
        },
        {
          token: "command / args 배열 분리",
          note: '`["/bin/sh", "-c"]`와 스크립트 인자를 분리해 `$(BANNER)` 치환 후 실행',
        },
      ],
      code: `apiVersion: v1
kind: Pod
metadata:
  name: env-cmd-demo
  labels:
    app: env-cmd-demo
spec:
  restartPolicy: Never
  containers:
    - name: runner
      image: busybox:1.36
      env:
        - name: APP_ENV
          value: "staging"
        - name: APP_PORT
          value: "8080"
        - name: POD_NAME
          valueFrom:
            fieldRef:
              fieldPath: metadata.name
        - name: POD_IP
          valueFrom:
            fieldRef:
              fieldPath: status.podIP
        - name: BANNER
          value: "[$(APP_ENV)] $(POD_NAME)@$(POD_IP):$(APP_PORT)"
      command:
        - "/bin/sh"
        - "-c"
      args:
        - "echo $(BANNER) && sleep 600"`,
    },
  ],
  examTraps: [
    {
      trap: "`env`의 `value`에 따옴표 없이 `8080`이나 `true`를 적어 스키마 오류로 거부됨",
      reason:
        "YAML은 따옴표 없는 숫자와 불리언을 각각 정수와 논리값으로 읽지만, `EnvVar.value`는 문자열(`string`)만 받습니다.",
      fix: "모든 `env[].value` 값은 항상 큰따옴표(`\"8080\"`, `\"true\"`)로 감싸세요.",
    },
    {
      trap: "`command: [\"/bin/sh -c echo hi\"]`처럼 공백이 들어간 명령 전체를 원소 1개로 적음",
      reason:
        "`command`의 첫 번째 원소는 실행 파일 경로입니다. 공백까지 파일 이름으로 찾아서 `StartError`로 바로 실패합니다.",
      fix: "실행 파일(`\"/bin/sh\"`), 옵션(`\"-c\"`), 스크립트(`\"echo hi && sleep 3600\"`)를 반드시 별도 배열 원소로 나누세요.",
    },
    {
      trap: "이미지 `ENTRYPOINT`는 살리고 인자만 바꾸려다 `command`까지 같이 적어 버림",
      reason:
        "`command`를 적는 순간 이미지에 있던 원래 `ENTRYPOINT`와 `CMD`가 모두 무시됩니다.",
      fix: "이미지의 기본 실행 프로그램을 유지하고 인자만 교체할 때는 `command`를 비우고 `args`만 적으세요.",
    },
    {
      trap: "`$(VAR)`로 참조하는 원본 변수를 `env` 목록 아래쪽에 적어 치환이 안 됨",
      reason:
        "`kubelet`은 `env` 배열을 위에서 아래로 차례대로 읽으므로, 아래에 선언된 변수는 참조 시점에 값이 비어 있습니다.",
      fix: "다른 변수를 조합하는 파생 변수는 항상 원본 변수들보다 아래쪽에 배치하세요.",
    },
  ],
  watchChecklist: [
    "Dockerfile `ENTRYPOINT`/`CMD`와 `Pod` `command`/`args`의 4가지 조합 결과를 바로 예측할 수 있다.",
    "`command`만 지정하면 이미지에 있던 `CMD`까지 함께 무시된다는 점을 설명할 수 있다.",
    "복합 명령어 실행 시 `[\"/bin/sh\", \"-c\", \"...\"]` 배열 형태로 정확히 분리해 적을 수 있다.",
    "`$(VAR)`(`kubelet` 치환)와 `$VAR`(쉘 치환)의 차이, `env` 배열 순서 규칙을 안다.",
    "숫자 값 큰따옴표 처리와 `valueFrom.fieldRef` `Downward API`를 YAML로 바로 작성할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Tasks — Define a Command and Arguments for a Container",
      url: "https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/",
    },
    {
      label: "Tasks — Define Environment Variables for a Container",
      url: "https://kubernetes.io/docs/tasks/inject-data-application/define-environment-variable-container/",
    },
    {
      label: "Tasks — Expose Pod Information via Environment Variables",
      url: "https://kubernetes.io/docs/tasks/inject-data-application/environment-variable-expose-pod-information/",
    },
  ],
};
