import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "configuration-commands-args-and-env",
  sectionId: "configuration",
  title: "Container command/args와 환경변수 오버라이드",
  subtitle:
    "Dockerfile의 ENTRYPOINT/CMD가 Pod 스펙의 `command`/`args`와 어떻게 매핑·덮어쓰기 되는지 4가지 조합으로 비교하고 환경변수 치환 규칙을 정리",
  updatedAt: "2026-12-22",
  estimatedMinutes: 10,
  preWatchSummary:
    "CKAD에서 가장 잦은 실수 중 하나가 Docker의 `ENTRYPOINT`/`CMD` 이름과 Kubernetes Pod 스펙의 `command`/`args` 이름을 1:1로 착각하는 것입니다. 핵심 매핑은 단 두 줄입니다. Pod의 `command`가 Dockerfile의 `ENTRYPOINT`를 덮어쓰고, Pod의 `args`가 Dockerfile의 `CMD`를 덮어씁니다. 게다가 Pod에 `command`만 적고 `args`를 비우면 이미지에 있던 기본 `CMD`까지 함께 무시된다는 규칙을 모르면 컨테이너가 의도치 않게 바로 종료(Completed)되거나 잘못된 인자로 실행됩니다.",
  deepDiveConcepts: [
    {
      id: "entrypoint-cmd-vs-command-args",
      term: "Dockerfile `ENTRYPOINT`/`CMD` vs Pod `command`/`args` 4가지 오버라이드 매트릭스",
      englishTerm: "Container Entrypoint & Arguments Override Matrix",
      oneLineDef:
        "Kubernetes Pod 스펙의 `command`는 이미지의 `ENTRYPOINT`를 대체하고 `args`는 이미지의 `CMD`를 대체하며, Pod에 `command`를 명시하는 순간 이미지의 기존 `ENTRYPOINT`와 `CMD`가 모두 무시됩니다.",
      whyItExists:
        "동일한 베이스 이미지(예: `busybox`, `python`, `nginx`)를 사용하더라도 환경에 따라 실행 플래그만 바꾸거나 진입점 스크립트 자체를 교체해 디버깅/배치 작업을 돌려야 합니다. 이미지를 매번 다시 빌드하지 않고 런타임 YAML만으로 실행 바이너리와 인자를 제어하기 위해 두 계층이 분리되어 있습니다.",
      howItWorks: [
        "1) Pod에 `command`, `args` 모두 미지정: 이미지에 내장된 `ENTRYPOINT` + `CMD`가 그대로 조합되어 실행됩니다.",
        "2) Pod에 `command`만 지정 (`args` 미지정): 이미지의 `ENTRYPOINT`와 `CMD`가 **모두 무시**되고, 오직 Pod의 `command`만 실행됩니다. (이미지 기본 `CMD`가 이어 붙지 않습니다!)",
        "3) Pod에 `args`만 지정 (`command` 미지정): 이미지의 `ENTRYPOINT`는 유지되고, 이미지의 `CMD`만 Pod의 `args`로 교체됩니다. (예: `ENTRYPOINT [\"sleep\"]`, `CMD [\"5\"]` 이미지에 `args: [\"3600\"]` 지정 시 `sleep 3600` 실행)",
        "4) Pod에 `command`와 `args` 모두 지정: 이미지의 `ENTRYPOINT`와 `CMD`가 완전히 무시되고, Pod의 `command` + `args`가 연결되어 실행됩니다.",
        "타입 주의 (`[]string`): YAML에서 `command`와 `args`는 단일 문자열이 아니라 반드시 문자열 배열(`[\"/bin/sh\", \"-c\", \"...\"]` 또는 `- \"...\"` 리스트)이어야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.containers[*].command",
          role: "Dockerfile의 `ENTRYPOINT`를 대체하는 실행 파일/명령어 배열(`[]string`)",
          example: "command: [\"/bin/sh\", \"-c\"]",
        },
        {
          name: "spec.containers[*].args",
          role: "Dockerfile의 `CMD`를 대체하는 인자 목록(`[]string`), `command`와 결합됨",
          example: "args: [\"echo hello && sleep 3600\"]",
        },
        {
          name: "kubectl run ... --command -- <cmd>",
          role: "`--command` 플래그 유무에 따라 `--` 뒤 인자가 `command`로 갈지 `args`로 갈지 결정",
          example: "kubectl run p --image=busybox --command -- sleep 3600",
        },
      ],
      comparison: {
        title: "Dockerfile (`ENTRYPOINT`/`CMD`) × Pod (`command`/`args`) 4가지 실행 결과",
        headers: ["Pod 스펙 설정", "Dockerfile에 미치는 영향", "최종 컨테이너 실행 명령"],
        rows: [
          [
            "`command` X, `args` X",
            "`ENTRYPOINT` 유지, `CMD` 유지",
            "`ENTRYPOINT` + `CMD` (이미지 기본 동작)",
          ],
          [
            "`command` O, `args` X",
            "`ENTRYPOINT` 대체, **`CMD`도 무시됨**",
            "Pod `command`만 단독 실행",
          ],
          [
            "`command` X, `args` O",
            "`ENTRYPOINT` 유지, `CMD`만 대체",
            "이미지 `ENTRYPOINT` + Pod `args`",
          ],
          [
            "`command` O, `args` O",
            "`ENTRYPOINT`·`CMD` 모두 대체",
            "Pod `command` + Pod `args`",
          ],
        ],
      },
      mentalModel:
        "이름이 엇갈려 헷갈릴 때는 '알파벳 순서가 아니라 역할'로 기억하세요. `command` = 실행할 프로그램(`ENTRYPOINT`), `args` = 넘겨줄 재료(`CMD`). 그리고 새 프로그램(`command`)을 지정하면 예전 프로그램이 쓰던 기본 재료(`CMD`)는 당연히 버려집니다.",
    },
    {
      id: "shell-vs-exec-and-env-substitution",
      term: "Exec 형태 vs Shell 실행 및 `$(VAR)` 환경변수 치환 규칙",
      englishTerm: "Shell Wrapper · Variable Expansion `$(VAR)`",
      oneLineDef:
        "Kubernetes의 `command`와 `args`는 기본적으로 쉘을 거치지 않고 직접 `exec`되므로 파이프(`|`), `&&`, 리다이렉션(`>`), `$VAR` 쉘 확장을 쓰려면 명시적으로 `[\"/bin/sh\", \"-c\", \"...\"]`로 감싸야 합니다.",
      whyItExists:
        "쉘 프로세스(`/bin/sh`)를 거치지 않고 바이너리를 직접 `exec`하면 PID 1이 되어 `SIGTERM` 시그널을 바로 받고 불필요한 자식 프로세스·쉘 인젝션 위험을 없앨 수 있습니다. 대신 여러 명령을 체이닝하거나 쉘 기능이 필요할 때는 명시적 쉘 래핑과 K8s 고유 변수 치환 문법을 구분해서 써야 합니다.",
      howItWorks: [
        "직접 Exec 형태 (`command: [\"sleep\", \"3600\"]`): kubelet이 쉘 없이 커널 `execve`로 직접 프로세스를 실행합니다. 이 상태에서 `args: [\"echo $HOSTNAME\"]`를 주면 `$HOSTNAME`이 치환되지 않고 문자 그대로 출력됩니다.",
        "Shell 래핑 형태 (`command: [\"/bin/sh\", \"-c\"]`, `args: [\"echo $ENV_VAR && sleep 3600\"]`): `/bin/sh -c`의 단일 인자로 전체 스크립트를 넘기면 쉘이 `&&`, `;`, `>`, `$VAR`를 모두 정상 해석합니다.",
        "K8s 네이티브 치환 문법 `$(VAR)`: 쉘을 쓰지 않고도 `command`나 `args`, 심지어 뒤쪽 `env` 항목에서 앞서 정의된 환경변수를 참조할 때는 소괄호 문법인 `$(VAR_NAME)`을 사용합니다. (예: `args: [\"$(GREETING) $(USER_NAME)\"]`)",
        "리터럴 `$` 이스케이프 (`$$(VAR)`): 치환하지 않고 `$(VAR)` 문자열 자체를 프로세스에 전달하려면 `$$`로 이중 이스케이프합니다.",
        "의존 변수 정의 순서: 동일 컨테이너의 `env` 배열 안에서 B 변수가 `$(A)`를 참조하려면, 반드시 `A`가 `env` 배열에서 `B`보다 **위(먼저)**에 선언되어야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "[\"/bin/sh\", \"-c\", \"...\"]",
          role: "파이프(`|`), `&&`, 리다이렉션(`>`), 반복문 등 쉘 문법이 필요할 때 필수 래퍼",
          example: "command: [\"/bin/sh\", \"-c\", \"while true; do date; sleep 5; done\"]",
        },
        {
          name: "$(VAR_NAME)",
          role: "쉘 없이도 `command`/`args`/`env` 내부에서 환경변수 값을 치환하는 K8s 문법",
          example: "args: [\"--port=$(APP_PORT)\"]",
        },
        {
          name: "$$(VAR_NAME)",
          role: "K8s 치환을 건너뛰고 문자 그대로 `$(VAR_NAME)`을 넘길 때 사용",
          example: "args: [\"echo $$(LITERAL)\"]",
        },
      ],
      comparison: {
        title: "`$VAR` vs `$(VAR)` 치환 시점 및 실행 형태 비교",
        headers: ["표기 / 방식", "치환 주체", "동작 조건 및 주의점"],
        rows: [
          [
            "`$(VAR)` (`command`/`args` 내)",
            "`kubelet` (컨테이너 시작 전)",
            "쉘(`sh -c`) 없이도 동작, `env`에 정의된 변수만 치환",
          ],
          [
            "`$VAR` (`[\"/bin/sh\", \"-c\", \"...\"]` 내)",
            "컨테이너 내부 `/bin/sh`",
            "반드시 쉘로 감싸야 해석되며, 런타임 쉘 내장 변수(`$HOSTNAME`)도 사용 가능",
          ],
          [
            "`$VAR` (`sh -c` 없이 직접 `args` 내)",
            "치환 안 됨",
            "문자열 `$VAR` 그대로 바이너리 인자로 전달됨",
          ],
        ],
      },
      mentalModel:
        "`$(VAR)`는 '컨테이너 출발 전 `kubelet`이 빈칸을 미리 채워 주는 스탬프'이고, `$VAR`는 '컨테이너 안에 들어간 뒤 `/bin/sh` 직원이 해석하는 쪽지'입니다. 쪽지를 읽을 직원(`/bin/sh -c`)을 부르지 않으면 `$VAR`는 그냥 글자로만 남습니다.",
    },
    {
      id: "env-and-downward-api-injection",
      term: "환경변수 주입 경로 (`env` · `envFrom` · Downward API `fieldRef`)",
      englishTerm: "Container Env · Downward API",
      oneLineDef:
        "컨테이너 환경변수는 정적 값(`value`)과 참조 값(`valueFrom` — ConfigMap/Secret/Downward API)을 `env`로 개별 매핑하거나, `envFrom`으로 전체 키를 한꺼번에 주입할 수 있습니다.",
      whyItExists:
        "애플리케이션이 실행 중인 Pod 이름, 네임스페이스, Pod IP, 할당된 CPU/메모리 한도를 코드 하드코딩이나 API 서버 조회 권한 없이 환경변수로 바로 받아 로깅·샤딩·스레드 풀 크기 계산에 활용할 수 있도록 하기 위함입니다.",
      howItWorks: [
        "직접 선언 (`env[].name` + `value`): 정적 문자열을 지정합니다. 숫자나 불리언처럼 보이는 값(`\"8080\"`, `\"true\"`)도 YAML 파싱 오류를 막으려면 반드시 따옴표로 문자열 처리해야 합니다.",
        "Downward API (`valueFrom.fieldRef` / `resourceFieldRef`): `metadata.name`(Pod명), `metadata.namespace`, `status.podIP`, `spec.nodeName`, `spec.serviceAccountName` 등 Pod 메타데이터와 컨테이너 `limits.memory`/`requests.cpu`를 API 호출 없이 환경변수로 노출합니다.",
        "CLI flags (`kubectl run` / `kubectl set env`): `kubectl run p --image=nginx --env=\"ENV=dev\"`로 생성 시 바로 넣거나, 기존 Deployment에 `kubectl set env deploy/web ENV=prod`로 롤아웃을 트리거할 수 있습니다.",
        "주의사항 (`--command` vs `--`): `kubectl run p --image=busybox --dry-run=client -o yaml -- sleep 3600`은 `args`를 생성하지만, `--command` 플래그를 추가하면 `command` 필드로 생성됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "env[].value",
          role: "환경변수에 정적 문자열 할당 (숫자·불리언은 큰따옴표 필수)",
          example: "name: LOG_LEVEL, value: \"info\"",
        },
        {
          name: "valueFrom.fieldRef.fieldPath",
          role: "Pod의 이름·네임스페이스·노드명·Pod IP를 동적으로 주입 (Downward API)",
          example: "fieldPath: status.podIP",
        },
        {
          name: "valueFrom.resourceFieldRef",
          role: "컨테이너의 CPU/메모리 `limits` 또는 `requests` 값을 정수로 주입",
          example: "resource: limits.memory",
        },
        {
          name: "kubectl set env",
          role: "Deployment 등 컨트롤러의 환경변수를 즉시 추가·변경하거나 `-`로 제거",
          example: "kubectl set env deploy/api DEBUG=true",
        },
      ],
      comparison: {
        title: "`kubectl run` 명령어 플래그에 따른 YAML 생성 차이",
        headers: ["CLI 명령 패턴", "생성되는 Pod 필드", "적합한 용도"],
        rows: [
          [
            "`kubectl run p --image=busybox -- sleep 10`",
            "`args: [\"sleep\", \"10\"]`",
            "이미지 기본 `ENTRYPOINT`를 유지하고 인자만 덮어쓸 때",
          ],
          [
            "`kubectl run p --image=busybox --command -- sleep 10`",
            "`command: [\"sleep\", \"10\"]`",
            "이미지 `ENTRYPOINT`와 `CMD`를 모두 대체할 때",
          ],
          [
            "`kubectl run p --image=busybox --command -- /bin/sh -c \"echo hi && sleep 10\"`",
            "`command: [\"/bin/sh\", \"-c\", \"echo hi && sleep 10\"]`",
            "복합 명령어·리다이렉션·환경변수 확장이 필요할 때",
          ],
        ],
      },
      mentalModel:
        "`env`는 이름표를 하나씩 지정해 붙이는 방식, `Downward API(fieldRef)`는 Pod가 배정받은 방 번호(`status.podIP`, `spec.nodeName`)를 관리실에 물어보지 않고 현관문 안쪽 안내판에서 바로 읽어 쓰는 장치입니다.",
    },
  ],
  architectureDiagram: `  [컨테이너 이미지 (Dockerfile)]            [Pod YAML (spec.containers[0])]
    ENTRYPOINT ["python", "app.py"]   <-- (1) command: [...] 가 있으면 덮어씀 (CMD도 무시!)
    CMD        ["--port=8000"]        <-- (2) args: [...]    만 있으면 CMD만 덮어씀

  [실행 전 kubelet 변수 치환]
    env:
      - name: HOST_IP   (valueFrom.fieldRef: status.podIP)
      - name: GREETING  (value: "hello")
      - name: MSG       (value: "$(GREETING) $(HOST_IP)")   <-- 앞선 env 참조
           |
           v
    command: ["/bin/sh", "-c"]
    args:    ["echo $(MSG) && sleep 3600"]
           |  (kubelet이 $(MSG) 치환 후 /bin/sh -c 로 exec)
           v
    [실행 프로세스] /bin/sh -c "echo hello 10.244.1.8 && sleep 3600"`,
  coreConcepts: [
    {
      title: "1. `command`와 `args`의 정확한 1:1 대응 관계",
      summary:
        "Docker 용어와 Kubernetes 용어가 다르므로 대응 표를 머릿속에 고정해야 합니다.",
      bullets: [
        "`ENTRYPOINT` (Docker) ↔ `command` (Kubernetes PodSpec)",
        "`CMD` (Docker) ↔ `args` (Kubernetes PodSpec)",
        "Pod에 `command`만 정의하고 `args`를 생략하면 Dockerfile에 남아 있던 `CMD`까지 실행되지 않고 버려집니다.",
        "이미지의 `ENTRYPOINT`를 유지한 채 인자만 바꾸고 싶다면 반드시 `command`를 생략하고 `args`만 작성해야 합니다.",
      ],
    },
    {
      title: "2. 복합 명령어 작성 시 `/bin/sh -c` 래핑 규칙",
      summary:
        "`&&`, `;`, `|`, `>`, `while` 루프, `$VAR` 같은 쉘 문법은 쉘 바이너리가 인자로 받아야만 작동합니다.",
      bullets: [
        "`command: [\"/bin/sh\", \"-c\"]`와 `args: [\"echo start && sleep 3600\"]`처럼 스크립트 전체를 하나의 문자열 요소로 전달합니다.",
        "알파인/데비안 등 이미지에 `/bin/bash`가 없는 경우가 많으므로 특별한 이유가 없다면 범용적인 `/bin/sh`를 쓰는 것이 안전합니다.",
        "쉘 없이 바이너리 인자나 `env` 값 안에서 환경변수를 참조할 때는 Kubernetes 문법인 `$(VAR_NAME)`을 사용합니다.",
      ],
    },
    {
      title: "3. `env` 정적 값과 Downward API 활용",
      summary:
        "실행 환경 값과 Pod 메타데이터를 코드 수정 없이 컨테이너 내부로 주입합니다.",
      bullets: [
        "`env` 항목의 `value`가 숫자(`8080`)나 불리언(`true`)처럼 보이면 YAML 파서가 string이 아닌 타입으로 해석해 API 거부(`cannot unmarshal number into Go struct field EnvVar.value of type string`)가 나므로 반드시 `\"8080\"`처럼 따옴표로 감쌉니다.",
        "`valueFrom.fieldRef`로 `metadata.name`, `metadata.namespace`, `status.podIP`, `spec.nodeName`을 런타임에 자동 주입할 수 있습니다.",
        "환경변수끼리 `$(VAR)`로 참조할 때는 참조 대상 변수가 `env` 목록에서 위쪽에 먼저 선언되어 있어야 합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "command-args-imperative-cli",
      title: "kubectl run 으로 command vs args YAML 즉시 생성",
      description:
        "`--command` 플래그 유무에 따라 생성되는 `command`와 `args` 구조 차이를 확인하고 활용하는 CLI 패턴입니다.",
      language: "bash",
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
        "쉘 래핑 실행과 K8s 환경변수 치환, Pod IP Downward API 주입을 한눈에 볼 수 있는 완전한 매니페스트입니다.",
      language: "yaml",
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
      trap: "`env`의 `value`에 따옴표 없이 숫자나 `true`/`false`를 적어 `Invalid value` 스키마 오류 발생",
      reason:
        "YAML은 따옴표 없는 `8080`, `true`를 정수/불리언으로 파싱하지만 Kubernetes `EnvVar.value` 필드는 오직 문자열(`string`)만 허용합니다.",
      fix: "모든 `env[].value` 값은 항상 큰따옴표(`\"8080\"`, `\"true\"`)로 감싸 문자열 타입을 보장하세요.",
    },
    {
      trap: "`command: [\"/bin/sh -c echo hi\"]`처럼 공백이 포함된 명령 전체를 배열 요소 1개로 적음",
      reason:
        "`command`의 첫 번째 요소는 실행 파일 경로여야 하므로 커널이 `\"/bin/sh -c echo hi\"`라는 이름의 파일을 찾다가 `exec: no such file or directory`로 즉시 크래시(`StartError`)합니다.",
      fix: "실행 바이너리(`\"/bin/sh\"`), 옵션(`\"-c\"`), 스크립트 문자열(`\"echo hi && sleep 3600\"`)을 반드시 별도 배열 원소로 분리하세요.",
    },
    {
      trap: "기존 이미지의 `ENTRYPOINT`를 살린 채 인자만 바꾸려다 `command`까지 같이 덮어써 버림",
      reason:
        "Docker `CMD`에 해당하는 필드를 `command`라고 착각해 `command`를 쓰면 이미지의 원래 `ENTRYPOINT`가 완전히 무시됩니다.",
      fix: "이미지 `ENTRYPOINT`를 유지하고 인자만 교체할 때는 `command`를 비우고 `args`만 지정하세요.",
    },
    {
      trap: "`$(VAR)` 치환 시 `env` 배열에서 참조 대상 변수보다 위쪽에 선언해 `$(VAR)`가 치환되지 않고 그대로 남음",
      reason:
        "`kubelet`은 `env` 배열을 위에서 아래로 순서대로 평가하므로, 아직 정의되지 않은 뒷순위 변수를 `$(VAR)`로 참조하면 빈 값이나 리터럴 문자열로 남습니다.",
      fix: "다른 환경변수를 조합하는 파생 변수는 반드시 참조하는 원본 변수들보다 아래쪽(뒤)에 배치하세요.",
    },
  ],
  watchChecklist: [
    "Dockerfile `ENTRYPOINT`/`CMD`와 Pod `command`/`args`의 4가지 조합 결과를 즉시 예측할 수 있다.",
    "`command`만 지정하면 이미지에 있던 `CMD`까지 함께 무시된다는 점을 설명할 수 있다.",
    "복합 명령어와 리다이렉션 실행 시 `[\"/bin/sh\", \"-c\", \"...\"]` 배열 형태로 정확히 분리해 적을 수 있다.",
    "`$(VAR)`(kubelet 치환)와 `$VAR`(쉘 치환)의 차이, `env` 배열 내 순서 의존성을 안다.",
    "`value: \"8080\"`처럼 문자열 따옴표 처리와 `valueFrom.fieldRef` Downward API를 바로 작성할 수 있다.",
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
