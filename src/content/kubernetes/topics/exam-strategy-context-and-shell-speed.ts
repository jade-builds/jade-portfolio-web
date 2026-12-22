import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "exam-strategy-context-and-shell-speed",
  sectionId: "exam-strategy",
  title: "컨텍스트 전환(use-context)과 Shell Alias · Vim 최적화",
  subtitle:
    "멀티 클러스터 환경에서 오답을 막는 컨텍스트·네임스페이스 전환 습관과 시험 시작 직후 30초 만에 구축하는 kubectl/Vim/tmux 작업 환경",
  updatedAt: "2026-12-22",
  estimatedMinutes: 7,
  preWatchSummary:
    "CKAD 시험은 120분 안에 15~20개의 실기 태스크를 여러 클러스터와 네임스페이스에 걸쳐 해결하는 실전 시험입니다. 아무리 YAML을 완벽히 작성해도 **다른 클러스터 컨텍스트나 잘못된 네임스페이스**에 리소스를 생성하면 채점 결과는 0점입니다. 시험 시작 직후 첫 30초 동안 Shell 단축키(`do`, `now`, `kubectl` 자동완성)와 Vim YAML 2칸 들여쓰기(`.vimrc`)를 고정하고, 매 문항 첫 줄의 `kubectl config use-context`를 기계적으로 실행하는 루틴만 몸에 붙여도 불필요한 타이핑과 치명적 실수를 절반 이상 줄일 수 있습니다.",
  deepDiveConcepts: [
    {
      id: "kubeconfig-context-switching",
      term: "`kubeconfig` 컨텍스트 전환과 네임스페이스 고정 규칙",
      englishTerm: "kubeconfig Contexts · Cluster / User / Namespace Tuple",
      oneLineDef:
        "Kubernetes의 `context`는 `(cluster, user, default namespace)` 3쌍의 조합이며, `kubectl config use-context <ctx>`를 실행하지 않고 내린 모든 명령은 직전 문항의 클러스터에 적용됩니다.",
      whyItExists:
        "실제 시험과 실무 운영에서는 여러 클러스터(예: `k8s-c1`, `k8s-c2`, `app-cluster`)를 하나의 터미널에서 오가며 작업합니다. 컨텍스트 경계를 명확히 분리하지 않으면 3번 문항의 Pod 삭제 명령이 2번 문항의 운영 클러스터를 망가뜨릴 수 있습니다.",
      howItWorks: [
        "문항 시작 즉시 컨텍스트 전환: 각 문제 상단에 제시된 `kubectl config use-context <context-name>` 명령을 복사·실행하고 `kubectl config current-context`로 한 번 더 확인합니다.",
        "컨텍스트 내 기본 네임스페이스 확인/변경: 특정 컨텍스트에 기본 네임스페이스가 이미 묶여 있을 수도 있고 `default`일 수도 있습니다. `kubectl config set-context --current --namespace=<ns>`로 고정할 수 있지만, 오히려 다음 문항이나 다른 네임스페이스 전환 시 착각을 유발할 수 있으므로 매 명령에 `-n <ns>`를 명시하는 편이 가장 안전합니다.",
        "단발성 컨텍스트 지정 (`--context`): 현재 기본 컨텍스트를 바꾸지 않고 다른 클러스터 상태만 잠깐 조회하려면 `kubectl get pods --context=<ctx>` 옵션을 씁니다.",
        "SSH 노드 작업 후 복귀 확인: 특정 문항에서 Worker/Control Plane 노드에 `ssh`로 접속해 작업(`crictl`, 파일 확인 등)했다면 반드시 `exit`로 기본 시험 터미널(base host)로 돌아온 뒤 다음 문항을 시작해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl config use-context <ctx>",
          role: "`kubeconfig`의 `current-context`를 지정된 클러스터 컨텍스트로 전환",
          example: "kubectl config use-context k8s-c1",
        },
        {
          name: "kubectl config current-context",
          role: "현재 활성화된 컨텍스트 이름 즉시 확인",
          example: "kubectl config current-context",
        },
        {
          name: "kubectl config get-contexts",
          role: "등록된 전체 컨텍스트와 각 컨텍스트의 기본 `NAMESPACE` 열 확인",
          example: "kubectl config get-contexts",
        },
        {
          name: "-n <ns> / --namespace=<ns>",
          role: "기본 네임스페이스 설정과 무관하게 대상 네임스페이스를 명시적으로 고정",
          example: "kubectl get pod -n team-alpha",
        },
      ],
      mentalModel:
        "`use-context`는 '원격 데스크톱 창 전환', `-n <ns>`는 '폴더 경로 지정'입니다. 창을 잘못 열어두고 아무리 완벽한 파일을 저장해도 채점관이 보는 폴더에는 아무것도 남지 않습니다.",
    },
    {
      id: "shell-aliases-and-shortcuts",
      term: "Shell Alias · 자동완성 · `$do` / `$now` 속도 최적화",
      englishTerm: "Bash Completion · Dry-Run & Force Delete Variables",
      oneLineDef:
        "시험 환경에는 보통 `alias k=kubectl`이 미리 설정돼 있을 수 있지만, `$do='--dry-run=client -o yaml'`과 `$now='--force --grace-period=0'` 변수를 30초 만에 추가하면 YAML 생성과 Pod 교체가 극단적으로 빨라집니다.",
      whyItExists:
        "120분 실기 시험에서 병목은 암기력이 아니라 YAML 오타 수정과 반복 플래그 타이핑입니다. 명령형 생성 플래그를 환경변수로 축약하면 오타 확률을 0으로 줄이고 핵심 로직 검토 시간을 확보할 수 있습니다.",
      howItWorks: [
        "`k` alias와 자동완성 연결: `alias k=kubectl`만 걸고 끝내면 `k get po<Tab>`이 동작하지 않으므로 `complete -o default -F __start_kubectl k`를 함께 등록해야 합니다(시험 환경 `~/.bashrc`에 이미 설정된 경우 중복만 피하면 됩니다).",
        "`export do='--dry-run=client -o yaml'`: Pod, Deployment, Service, ConfigMap, Job, Role 생성 시 `k create deploy web --image=nginx $do > deploy.yaml`처럼 치환해 순식간에 검증된 스켈레톤 YAML을 뽑습니다.",
        "`export now='--force --grace-period=0'`: 불변 필드를 고치기 위해 Pod를 지우고 다시 띄워야 할 때(`k delete pod web $now` 또는 `k replace $now -f pod.yaml`) 30초 기본 종료 유예(`terminationGracePeriodSeconds`)를 기다리지 않고 즉시 재생성합니다.",
        "문항별 파일 번호 규칙: `1.yaml`, `2-deploy.yaml`처럼 작업 디렉터리(예: `mkdir ~/work && cd ~/work`)에 문항 번호 접두사를 붙여 저장하면 나중에 수정·재적용·검토할 때 헷갈리지 않습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "export do=\"--dry-run=client -o yaml\"",
          role: "API 서버 반영 없이 표준 YAML 뼈대만 즉시 출력",
          example: "k run p1 --image=busybox $do > 1.yaml",
        },
        {
          name: "export now=\"--force --grace-period=0\"",
          role: "Pod 종료 유예시간(30초)을 생략하고 즉시 삭제/교체",
          example: "k delete pod web $now",
        },
        {
          name: "source <(kubectl completion bash)",
          role: "리소스명·서브커맨드·네임스페이스 이름까지 `<Tab>` 자동완성 활성화",
          example: "complete -o default -F __start_kubectl k",
        },
      ],
      mentalModel:
        "`$do`는 'YAML 틀 찍어내는 스탬프'이고 `$now`는 'Pod 즉시 철거 스위치'입니다. 손이 기억하는 5글자 단축키 두 개만으로 시험 시간 15~20분을 벌 수 있습니다.",
    },
    {
      id: "vim-yaml-editing-setup",
      term: "YAML 오류를 원천 차단하는 `.vimrc` 2칸 들여쓰기와 붙여넣기 전략",
      englishTerm: "Vim YAML Editing · Tabstop / Shiftwidth / Paste Mode",
      oneLineDef:
        "Kubernetes YAML 오류의 80%는 탭 문자(`\t`) 혼입과 2칸 들여쓰기 어긋남이므로, `~/.vimrc`에 `et ts=2 sw=2 sts=2`를 고정하고 공식 문서 복붙 시 `:set paste`를 씁니다.",
      whyItExists:
        "Vim 기본 설정은 탭을 8칸 문자로 넣거나(`tabstop=8`), 웹 브라우저에서 복사한 여러 줄 YAML을 붙여넣을 때 자동 들여쓰기가 누적되어 계단식(staircase) 들여쓰기 폭발을 일으킵니다.",
      howItWorks: [
        "필수 `.vimrc` 4줄: `set tabstop=2`, `set shiftwidth=2`, `set softtabstop=2`, `set expandtab`을 넣어 `Tab` 키나 `>>`/`<<` 블록 이동이 항상 공백 2칸으로 동작하게 만듭니다.",
        "공식 문서 YAML 복붙 시 `:set paste` (또는 `cat << 'EOF' > file.yaml`): `autoindent`가 켜진 상태에서 여러 줄을 붙여넣으면 줄마다 공백이 누적됩니다. `:set paste` 후 삽입하고 `:set nopaste`로 복귀하거나, 터미널에서 `cat << 'EOF' > file.yaml` 히어닥을 쓰면 들여쓰기가 100% 원본 그대로 저장됩니다.",
        "시각적 블록 들여쓰기 (`V` + `j/k` + `>` 또는 `<`): `containers:` 블록 전체를 `initContainers:`나 다른 계층으로 옮길 때 한 줄씩 스페이스를 누르지 말고 Visual Line(`Shift+v`)으로 영역을 잡아 `>` / `<`로 한 번에 2칸씩 이동하고 `.`으로 반복합니다.",
        "빠른 줄 번호/커서 이동: `set nu`로 줄 번호를 켜 두고 `:45`로 에러 라인에 바로 점프하며, `set cursorcolumn`을 켜면 세로 정렬선을 눈으로 바로 맞춰 볼 수 있습니다.",
      ],
      comparison: {
        title: "YAML 편집 · 붙여넣기 상황별 최적 방법",
        headers: ["상황", "추천 방법", "방지되는 실수"],
        rows: [
          [
            "새 YAML 뼈대 생성",
            "`k run` / `k create` + `$do > file.yaml`",
            "apiVersion/kind/기본 필드 오타",
          ],
          [
            "공식 문서 긴 예제 복사",
            "`cat << 'EOF' > file.yaml` 또는 Vim `:set paste`",
            "자동 들여쓰기 계단식 깨짐 방지",
          ],
          [
            "기존 블록 들여쓰기 조정",
            "Vim `Shift+V` 선택 후 `>` / `<` (반복은 `.`)",
            "특정 줄만 1칸/3칸 들여쓰기 어긋남 방지",
          ],
        ],
      },
      mentalModel:
        "YAML에서 들여쓰기 공백 1칸 차이는 Python SyntaxError와 같습니다. `expandtab + shiftwidth=2`와 `cursorcolumn`은 YAML을 위한 '모눈종이'를 깔아 두는 작업입니다.",
    },
  ],
  architectureDiagram: `  [시험 시작 (00:00 ~ 00:30) 환경 셋업]
   ├── ~/.bashrc : alias k=kubectl, complete, export do, export now
   └── ~/.vimrc  : ts=2 sw=2 sts=2 et (모눈종이 정렬 + paste 모드)
          |
          v
  [각 문항 표준 루틴 (매 문제 반복)]
   1. kubectl config use-context <문제지정_컨텍스트>
   2. kubectl config current-context 로 확인
   3. k <create|run> ... -n <ns> $do > qN.yaml
   4. vim qN.yaml  (필요 필드만 수정 / docs 복붙 시 :set paste)
   5. k apply -f qN.yaml  &&  k get/describe -n <ns> 로 Running 확인
   6. (SSH 접속 문항이었다면) 반드시 exit 로 로컬 호스트 복귀`,
  coreConcepts: [
    {
      title: "1. 시작 30초 셋업 vs 과도한 커스터마이징 경계",
      summary:
        "너무 많은 개인 alias를 외워 쓰려 하면 시험 환경에서 손이 꼬입니다. `k`, `$do`, `$now`, Vim 2칸 설정 4가지만 고정하면 충분합니다.",
      bullets: [
        "시험 환경에는 이미 `alias k=kubectl`과 bash-completion이 잡혀 있는 경우가 많으므로 먼저 `alias`와 `type k`로 확인한 뒤 부족한 것만 보충합니다.",
        "단축키를 파일로 외워 치는 것보다 `--dry-run=client -o yaml`을 `$do`로 줄이는 것 한 가지만으로도 타이핑 양의 70%가 줄어듭니다.",
      ],
    },
    {
      title: "2. 터미널 분할 / `tmux` 활용 시 주의점",
      summary:
        "장시간 작업 로그를 보거나 한쪽에서 `kubectl get pods -w`를 띄워 둘 때 유용하지만, 컨텍스트 전환과 혼동되지 않게 주의해야 합니다.",
      bullets: [
        "창을 두 개 이상 열면 A 창에서 `use-context`를 바꿨을 때 `~/.kube/config`가 전역 갱신되므로 B 창까지 함께 컨텍스트가 바뀐다는 점을 명심하세요.",
        "단일 터미널 + 백그라운드/히스토리(`Ctrl+r`)만으로도 CKAD 전 문항은 충분히 시간 내 풀 수 있으므로 익숙하지 않다면 무리하게 복잡한 창 분할을 쓰지 않는 편이 안전합니다.",
      ],
    },
    {
      title: "3. 불변(Immutable) 리소스 수정 공식",
      summary:
        "Pod나 Job, Deployment selector처럼 생성 후 직접 `edit`이 안 되는 필드를 고칠 때는 `$now`와 `replace` 패턴을 씁니다.",
      bullets: [
        "`kubectl get pod <name> -n <ns> -o yaml > fix.yaml`로 추출 → 수정 → `kubectl replace --force -f fix.yaml` (또는 `k delete -f fix.yaml $now && k apply -f fix.yaml`).",
        "주의: `kubectl get ... -o yaml`로 뽑은 파일에는 `resourceVersion`, `uid`, `status` 등이 포함되지만 `replace --force`는 기존 객체를 지우고 새로 생성하므로 깔끔히 교체됩니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "ckad-bashrc-vimrc-setup",
      title: "시험 시작 직후 30초 ~/.bashrc & ~/.vimrc 원라인 셋업",
      description:
        "bash 자동완성, `k` alias, `$do`/`$now` 변수, Vim 2칸 공백 들여쓰기 설정을 한 번에 적용합니다.",
      language: "bash",
      code: `# 1. Bash 자동완성 및 kubectl 단축키 ($do, $now)
cat << 'EOF' >> ~/.bashrc
source <(kubectl completion bash)
alias k=kubectl
complete -o default -F __start_kubectl k
export do="--dry-run=client -o yaml"
export now="--force --grace-period=0"
EOF
source ~/.bashrc

# 2. Vim YAML 전용 2칸 들여쓰기 설정
cat << 'EOF' >> ~/.vimrc
set tabstop=2
set shiftwidth=2
set softtabstop=2
set expandtab
set number
set cursorcolumn
EOF`,
    },
    {
      id: "ckad-context-and-fast-workflow",
      title: "컨텍스트 전환부터 dry-run 생성·적용·즉시 교체까지의 표준 루틴",
      description:
        "매 문항 시작 시 컨텍스트를 전환하고 `$do`로 생성해 수정 후 반영하며, 불변 필드 수정 시 `$now`로 지체 없이 재적용하는 흐름입니다.",
      language: "bash",
      code: `# [Step 1] 매 문항 첫 줄의 컨텍스트 전환 및 확인
kubectl config use-context k8s-c1
kubectl config current-context

# [Step 2] 명령형 스켈레톤 생성 ($do 활용)
k create deployment api-srv --image=nginx:1.27 --replicas=2 \\
  -n team-blue $do > q3-deploy.yaml

# [Step 3] 필요한 필드 편집 (예: livenessProbe / resources 추가) 후 적용
vim q3-deploy.yaml
k apply -f q3-deploy.yaml

# [Step 4] 단일 Pod 불변 필드 수정 필요 시 즉시 삭제/교체 ($now 활용)
k get pod web -n team-blue -o yaml > q4-pod.yaml
vim q4-pod.yaml
k replace $now -f q4-pod.yaml`,
    },
  ],
  examTraps: [
    {
      trap: "이전 문제에서 전환해 둔 컨텍스트 그대로 다음 문제를 풀고 넘어감",
      reason:
        "시험 채점기는 문항별로 지정된 특정 클러스터 컨텍스트와 네임스페이스만 검사합니다. 다른 클러스터에 생성된 리소스는 전혀 채점되지 않습니다.",
      fix: "새 문제를 읽자마자 다른 어떤 명령보다 먼저 `kubectl config use-context <name>`을 실행하고, 문제의 `<namespace>`를 `-n`으로 붙이는 것을 습관화하세요.",
    },
    {
      trap: "Vim에서 `autoindent`가 켜진 채 공식 문서 YAML을 붙여넣어 들여쓰기가 대각선으로 무너짐",
      reason:
        "터미널 붙여넣기는 키 입력으로 전달되므로 Vim의 자동 들여쓰기가 매 줄마다 기존 공백 위에 또 공백을 추가합니다.",
      fix: "여러 줄 YAML을 붙여넣기 직전에는 반드시 `:set paste`를 입력하거나, 쉘에서 `cat << 'EOF' > file.yaml`로 저장한 뒤 `vim`으로 여세요.",
    },
    {
      trap: "원격 노드에 `ssh`로 들어간 뒤 빠져나오지 않고 다음 문항의 `kubectl` 명령을 실행함",
      reason:
        "워커 노드에는 관리자용 `~/.kube/config`나 로컬에 저장했던 YAML 파일·alias가 없을 수 있으며, 로컬 작업 디렉터리 경로도 다릅니다.",
      fix: "노드 점검이 끝나면 즉시 `exit`로 기본 호스트 프롬프트(`hostname`)로 돌아온 것을 확인하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl config use-context`와 `current-context` 확인을 매 문항 최우선 습관으로 고정했다.",
    "`alias k=kubectl`과 `complete -o default -F __start_kubectl k`를 함께 설정해야 자동완성이 동작함을 안다.",
    "`export do=\"--dry-run=client -o yaml\"`과 `export now=\"--force --grace-period=0\"`을 즉시 활용할 수 있다.",
    "`~/.vimrc`의 `ts=2 sw=2 sts=2 et` 및 복붙 시 `:set paste` 또는 `cat << 'EOF'` 사용법을 익혔다.",
    "Pod 불변 필드 수정 시 `kubectl replace --force --grace-period=0 -f`로 지연 없이 재생성할 수 있다.",
  ],
  officialDocs: [
    {
      label: "kubectl Cheat Sheet (Autocomplete & Contexts)",
      url: "https://kubernetes.io/docs/reference/kubectl/cheatsheet/",
    },
    {
      label: "Tasks — Configure Access to Multiple Clusters",
      url: "https://kubernetes.io/docs/tasks/access-application-cluster/configure-access-multiple-clusters/",
    },
    {
      label: "kubectl Quick Reference",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
  ],
};
