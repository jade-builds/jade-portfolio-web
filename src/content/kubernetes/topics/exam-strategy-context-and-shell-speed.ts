import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "exam-strategy-context-and-shell-speed",
  sectionId: "exam-strategy",
  title: "컨텍스트 전환(use-context)과 Shell Alias · Vim 최적화",
  subtitle:
    "멀티 클러스터 오답을 막는 컨텍스트 전환 습관과 시험 시작 30초 만에 세팅하는 kubectl·Shell·Vim 환경을 정리합니다.",
  updatedAt: "2026-12-22",
  estimatedMinutes: 7,
  preWatchSummary:
    "CKAD 시험은 120분 동안 여러 클러스터와 네임스페이스를 오가며 15~20개 실기 문제를 푸는 시험입니다. YAML을 아무리 잘 짜도 **다른 컨텍스트나 잘못된 네임스페이스**에 만들면 0점입니다. 시험 시작 후 첫 30초 동안 `k` 별칭, `$do`, `$now` 변수, Vim 2칸 들여쓰기(`.vimrc`)를 고정해 두세요. 그리고 매 문항 첫 줄의 `kubectl config use-context`를 기계적으로 실행하는 루틴을 익히면 오타와 치명적 실수를 크게 줄일 수 있습니다.",
  summaryPoints: [
    {
      label: "핵심 원칙",
      text: "`context`는 클러스터·사용자·기본 네임스페이스의 묶음이므로, 매 문항 첫 줄의 `use-context`를 누락하면 다른 클러스터에 작업해 0점 처리됩니다.",
    },
    {
      label: "30초 셋업",
      text: "시험 시작 30초 안에 `k` 자동완성, `$do`/`$now` 변수(`'EOF'` 이스케이프), `.vimrc` 2칸 들여쓰기(`ts=2 sw=2 et`)를 고정해 오타와 입력 시간을 줄입니다.",
    },
    {
      label: "실전 포인트",
      text: "`$do`·`$now`는 큰따옴표 없이 사용하고, 복붙 시 `:set paste`로 계단 깨짐을 막으며, 노드 `ssh` 점검 후에는 즉시 `exit`로 복귀합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "kubeconfig-context-switching",
      term: "`kubeconfig` 컨텍스트 전환과 네임스페이스 고정 규칙",
      englishTerm: "kubeconfig Contexts · Cluster / User / Namespace Tuple",
      oneLineDef:
        "Kubernetes의 `context`는 클러스터·사용자·기본 네임스페이스의 묶음이며, `kubectl config use-context <ctx>`를 실행하지 않으면 직전 문제의 클러스터에 명령이 들어갑니다.",
      whyItExists:
        "멀티 클러스터 환경에서 컨텍스트 전환과 확인을 빼먹으면 채점 대상이 아닌 클러스터에 리소스를 만들어 0점 처리되거나 앞 문제의 리소스를 망가뜨립니다.",
      howItWorks: [
        "컨텍스트 전환 (수험자): 문항 시작 즉시 문제 상단의 `kubectl config use-context <ctx>`를 실행합니다.",
        "활성 상태 검증 (kubectl): `kubectl config current-context`로 활성 클러스터가 바뀌었는지 확인합니다.",
        "네임스페이스 명시 (kubectl): 명령마다 `-n <ns>`를 직접 붙여 기본 네임스페이스 혼동을 막습니다.",
        "SSH 즉시 복귀 (수험자): 노드에 `ssh`로 들어갔다면 작업 직후 `exit`로 기본 호스트로 돌아옵니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl config use-context <ctx>",
          role: "`kubeconfig`의 현재 활성 컨텍스트를 지정된 클러스터로 전환합니다.",
          example: "kubectl config use-context k8s-c1",
        },
        {
          name: "kubectl config current-context",
          role: "지금 선택된 컨텍스트 이름을 즉시 출력합니다.",
          example: "kubectl config current-context",
        },
        {
          name: "kubectl config get-contexts",
          role: "전체 컨텍스트 목록과 각 컨텍스트에 묶인 기본 `NAMESPACE` 열을 보여줍니다.",
          example: "kubectl config get-contexts",
        },
        {
          name: "-n <ns> / --namespace=<ns>",
          role: "컨텍스트 기본값과 무관하게 대상 네임스페이스를 명시적으로 고정합니다.",
          example: "kubectl get pod -n team-alpha",
        },
      ],
      mentalModel:
        "`use-context`는 '원격 데스크톱 창 전환'이고, `-n <ns>`는 '작업 폴더 지정'입니다. 창을 잘못 열어두고 파일을 저장하면 채점관 폴더에는 아무것도 남지 않습니다.",
    },
    {
      id: "shell-aliases-and-shortcuts",
      term: "Shell Alias · 자동완성 · `$do` / `$now` 안전 사용법",
      englishTerm: "Bash Completion · Dry-Run & Force Delete Variables",
      oneLineDef:
        "시험 시작 30초 안에 `k` 자동완성과 `export do='--dry-run=client -o yaml'`, `export now='--force --grace-period=0'`을 설정하면 YAML 생성과 교체가 훨씬 빨라집니다.",
      whyItExists:
        "긴 플래그를 매번 손으로 치면 오타 디버깅에 시간을 빼앗기고, `$do`를 큰따옴표로 감싸거나 `alias do=...`로 셸 예약어와 충돌시키면 명령 자체가 실패해 흐름이 끊깁니다.",
      howItWorks: [
        "환경 일괄 등록 (Bash): `cat << 'EOF' >> ~/.bashrc`로 자동완성, `k` 별칭, `$do`, `$now`를 넣고 `source`합니다.",
        "스켈레톤 생성 (kubectl · $do): `k create`/`run ... $do > file.yaml`로 따옴표 없이 YAML 뼈대를 만듭니다.",
        "매니페스트 적용 (kubectl): 생성한 YAML을 편집한 뒤 `k apply -f file.yaml`로 클러스터에 반영합니다.",
        "불변 리소스 교체 (kubectl · $now): 불변 필드 수정이 필요하면 `k replace $now -f file.yaml`로 즉시 교체합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "export do='--dry-run=client -o yaml'",
          role: "클러스터 반영 없이 표준 YAML 뼈대만 출력합니다(사용 시 따옴표 없이 `$do` 작성).",
          example: "k run p1 --image=busybox $do > 1.yaml",
        },
        {
          name: "export now='--force --grace-period=0'",
          role: "`Pod` 종료 유예시간(30초)을 생략하고 즉시 삭제·교체합니다(따옴표 없이 `$now` 작성).",
          example: "k delete pod web $now",
        },
        {
          name: "source <(kubectl completion bash)",
          role: "리소스명·서브커맨드·네임스페이스 이름까지 `<Tab>` 자동완성을 켭니다.",
          example: "complete -o default -F __start_kubectl k",
        },
      ],
      mentalModel:
        "`$do`는 'YAML 틀 찍는 스탬프', `$now`는 '즉시 철거 스위치'입니다. 단, 스탬프(`$do`)를 큰따옴표로 묶으면 뭉쳐서 찍히지 않으니 항상 맨몸(`$do`)으로 씁니다.",
    },
    {
      id: "vim-yaml-editing-setup",
      term: "YAML 오류를 막는 `.vimrc` 2칸 들여쓰기와 붙여넣기 전략",
      englishTerm: "Vim YAML Editing · Tabstop / Shiftwidth / Paste Mode",
      oneLineDef:
        "YAML 문법 오류 대부분은 탭 문자(`\\t`) 혼입과 들여쓰기 어긋남이므로, `~/.vimrc`에 2칸 공백 설정을 고정하고 복붙 시 `:set paste`를 씁니다.",
      whyItExists:
        "기본 Vim은 탭을 8칸 문자로 넣거나 여러 줄을 붙여넣을 때 자동 들여쓰기가 누적되어 계단식으로 코드가 무너집니다. 공백 1칸만 어긋나도 `apply`가 파싱 오류로 거절됩니다.",
      howItWorks: [
        "2칸 들여쓰기 고정 (Vim): `~/.vimrc`에 공백 2칸(`ts=2`, `sw=2`, `et`)과 `cursorcolumn`을 먼저 고정합니다.",
        "안전 붙여넣기 (Vim · Shell): 공식 문서 복사 시 `:set paste`를 켜거나 `cat << 'EOF'`로 원본을 저장합니다.",
        "블록 일괄 정렬 (Vim): 여러 줄 들여쓰기는 `Shift+V` 선택 후 `>`/`<`와 `.` 반복으로 일괄 정렬합니다.",
      ],
      comparison: {
        title: "YAML 편집 · 붙여넣기 상황별 최적 방법",
        headers: ["상황", "추천 방법", "방지되는 실수"],
        rows: [
          [
            "새 YAML 뼈대 생성",
            "`k run` / `k create` + `$do > file.yaml`",
            "`apiVersion`·`kind`·기본 필드 오타",
          ],
          [
            "공식 문서 긴 예제 복사",
            "`cat << 'EOF' > file.yaml` 또는 Vim `:set paste`",
            "자동 들여쓰기로 계단식 깨짐 방지",
          ],
          [
            "기존 블록 들여쓰기 조정",
            "Vim `Shift+V` 선택 후 `>` / `<` (반복은 `.`)",
            "특정 줄만 1칸·3칸 들여쓰기 어긋남 방지",
          ],
        ],
      },
      mentalModel:
        "YAML에서 공백 1칸 차이는 파이썬 문법 에러와 같습니다. `expandtab`과 `cursorcolumn` 설정은 YAML 편집을 위한 모눈종이를 깔아 두는 작업입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  subgraph Init["시험 시작 30초 환경 설정"]
    Bash["~/.bashrc 설정<br/>alias k · complete · $do · $now"]
    Vim["~/.vimrc 설정<br/>ts=2 sw=2 sts=2 et · cursorcolumn"]
  end
  subgraph Loop["매 문항 반복 루틴"]
    Ctx["컨텍스트 전환<br/>use-context · current-context"]
    Gen["스켈레톤 생성<br/>k create 또는 run ... $do"]
    Edit["Vim 편집<br/>복붙 시 :set paste 사용"]
    Apply["적용 및 상태 확인<br/>apply -f · get/describe -n"]
    Warn["컨텍스트 미전환 · SSH 미복귀<br/>큰따옴표 감싼 $do 오류 주의"]
  end
  Bash --> Ctx
  Vim --> Edit
  Ctx --> Gen
  Gen --> Edit
  Edit --> Apply
  Ctx -.->|"확인 누락 시"| Warn
  Gen -.->|"따옴표 · 이스케이프 실수 시"| Warn
  class Bash,Ctx accent
  class Warn warn`,
  diagramCaption:
    "시험 시작 직후 셸 단축키와 Vim 들여쓰기를 고정한 뒤 매 문항마다 컨텍스트 확인부터 스켈레톤 생성과 적용까지 같은 순서로 반복합니다.",
  triageTable: [
    {
      symptom: "리소스 만들었는데 채점·조회에 안 보임",
      stage: "문항 풀이 후",
      command: "kubectl config current-context",
      cause: "이전 문항 클러스터 컨텍스트가 남아 있거나 `-n <ns>`를 빼먹어 `default`에 생성됨",
    },
    {
      symptom: "`unknown flag: --dry-run=client -o yaml`",
      stage: "스켈레톤 생성 시",
      command: "echo $do",
      cause: "`\"$do\"`처럼 큰따옴표로 감싸 공백 포함 단일 인자로 전달됨 — 따옴표 없이 `$do` 사용",
    },
    {
      symptom: "YAML `mapping values are not allowed`",
      stage: "kubectl apply 시",
      command: "cat -n <file>.yaml",
      cause: "탭(`\\t`) 혼입 또는 `:set paste` 없이 붙여넣어 계단식 들여쓰기 깨짐",
    },
    {
      symptom: "`kubectl` 명령·로컬 YAML·별칭이 안 보임",
      stage: "원격 점검 이후",
      command: "hostname && exit",
      cause: "워커 노드에 `ssh` 접속한 상태에서 빠져나오지 않고 다음 문항 명령을 실행함",
    },
  ],
  coreConcepts: [
    {
      title: "1. 시작 30초 셋업과 파일 정리 습관",
      summary:
        "개인 별칭을 과하게 늘리지 말고 `k`, `$do`, `$now`, `.vimrc` 4가지만 먼저 점검합니다.",
      bullets: [
        "먼저 `alias`와 `echo \"$do\"`로 시험 환경 기본 설정을 확인한 뒤 부족한 것만 추가합니다.",
        "`mkdir ~/work && cd ~/work` 안에 `1.yaml`, `2-deploy.yaml`처럼 문항 번호로 저장하면 재확인이 빠릅니다.",
      ],
    },
    {
      title: "2. 터미널 분할 / `tmux` 사용 시 전역 컨텍스트 주의",
      summary:
        "창을 여러 개 띄워도 `~/.kube/config` 파일은 하나를 공유합니다.",
      bullets: [
        "한쪽 창에서 `use-context`를 실행하면 다른 창 컨텍스트도 즉시 함께 바뀝니다.",
        "익숙하지 않다면 단일 터미널과 `Ctrl+r` 명령 검색만으로도 모든 문항을 시간 안에 풀 수 있습니다.",
      ],
    },
    {
      title: "3. 불변(Immutable) 리소스 즉시 교체 패턴",
      summary:
        "`Pod`·`Job`처럼 생성 후 바로 `edit`할 수 없는 필드는 추출 후 `$now`로 교체합니다.",
      bullets: [
        "`k get pod <name> -n <ns> -o yaml > fix.yaml`로 뽑아 수정한 뒤 `k replace $now -f fix.yaml`을 실행합니다.",
        "`replace --force`는 기존 객체를 삭제 후 재생성하므로 `resourceVersion`·`status`가 남아 있어도 동작합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "ckad-bashrc-vimrc-setup",
      title: "시험 시작 직후 30초 ~/.bashrc & ~/.vimrc 원라인 셋업",
      description:
        "bash 자동완성, `k` 별칭, `$do`/`$now` 변수, Vim 2칸 들여쓰기 설정을 한 번에 적용합니다. `'EOF'` 작은따옴표로 셸 확장을 막는 점이 핵심입니다.",
      language: "bash",
      highlights: [
        {
          token: "cat << 'EOF' >> ~/.bashrc",
          note: "작은따옴표 `'EOF'`로 감싸 작성 시점에 `$do`·`$now`가 미리 확장되는 현상 방지",
        },
        {
          token: "complete -o default -F __start_kubectl k",
          note: "별칭 `k`에서도 리소스명·네임스페이스 `<Tab>` 자동완성 활성화",
        },
        {
          token: "set tabstop=2 / expandtab / cursorcolumn",
          note: "YAML 탭 문자 혼입 차단 및 세로 들여쓰기 줄 맞춤 보조선 표시",
        },
      ],
      code: `# 1. Bash 자동완성 및 kubectl 단축키 ($do, $now)
# 주의: 'EOF'에 작은따옴표를 붙여야 작성 시점에 변수가 풀리지 않음
cat << 'EOF' >> ~/.bashrc
source <(kubectl completion bash)
alias k=kubectl
complete -o default -F __start_kubectl k
export do='--dry-run=client -o yaml'
export now='--force --grace-period=0'
EOF
source ~/.bashrc

# 설정 정상 적용 확인 (두 값이 그대로 출력되어야 함)
echo "do=$do | now=$now"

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
        "매 문항 컨텍스트 전환 후 `$do`를 따옴표 없이 사용해 스켈레톤을 만들고, 불변 필드 수정 시 `$now`로 즉시 교체합니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl config use-context",
          note: "매 문항 첫 동작으로 채점 대상 클러스터 컨텍스트 고정",
        },
        {
          token: "$do > q3-deploy.yaml",
          note: "따옴표 없이 `$do`를 넘겨야 `--dry-run=client`와 `-o yaml`이 별도 플래그로 분리됨",
        },
        {
          token: "k replace $now -f",
          note: "불변 `Pod` 필드를 `grace-period=0`으로 지연 없이 삭제 후 재생성",
        },
      ],
      code: `# [Step 1] 매 문항 첫 줄의 컨텍스트 전환 및 확인
kubectl config use-context k8s-c1
kubectl config current-context

# [Step 2] 명령형 스켈레톤 생성 (반드시 따옴표 없이 $do 사용!)
k create deployment api-srv --image=nginx:1.27 --replicas=2 \\
  -n team-blue $do > q3-deploy.yaml

# 잘못된 예: k create deploy api-srv --image=nginx "$do"  (인자 1개로 묶여 에러 발생)

# [Step 3] 필요한 필드 편집 (예: livenessProbe / resources 추가) 후 적용
vim q3-deploy.yaml
k apply -f q3-deploy.yaml

# [Step 4] 단일 Pod 불변 필드 수정 필요 시 즉시 삭제/교체 ($now 역시 따옴표 없이 사용)
k get pod web -n team-blue -o yaml > q4-pod.yaml
vim q4-pod.yaml
k replace $now -f q4-pod.yaml`,
    },
  ],
  examTraps: [
    {
      trap: "`k run p1 --image=nginx \"$do\"`처럼 `$do`를 큰따옴표로 감싸 `unknown flag` 오류가 남",
      reason:
        "큰따옴표로 감싸면 `--dry-run=client -o yaml` 전체가 공백이 포함된 하나의 문자열 인자로 넘어가 `kubectl`이 플래그를 해석하지 못합니다.",
      fix: "`$do`와 `$now`는 항상 큰따옴표 없이 `$do`, `$now` 그대로 작성하세요. `alias do=...`도 셸 예약어와 충돌하므로 절대 쓰지 마세요.",
    },
    {
      trap: "이전 문제에서 바꿔 둔 컨텍스트 그대로 다음 문제를 풀고 넘어감",
      reason:
        "채점기는 문제마다 지정된 클러스터 컨텍스트와 네임스페이스만 검사합니다. 다른 클러스터에 만든 리소스는 점수를 받지 못합니다.",
      fix: "새 문제를 읽자마자 가장 먼저 `kubectl config use-context <name>`을 실행하고, 매 명령에 `-n <ns>`를 붙이세요.",
    },
    {
      trap: "Vim에서 `autoindent`가 켜진 채 공식 문서 YAML을 붙여넣어 들여쓰기가 대각선으로 무너짐",
      reason:
        "터미널 붙여넣기는 키보드 입력으로 인식되므로 Vim이 매 줄마다 앞줄 공백 위에 공백을 또 추가합니다.",
      fix: "여러 줄 YAML을 붙이기 직전에는 `:set paste`를 입력하거나, 셸에서 `cat << 'EOF' > file.yaml`로 저장한 뒤 `vim`으로 여세요.",
    },
    {
      trap: "원격 노드에 `ssh`로 들어간 뒤 빠져나오지 않고 다음 문항 `kubectl` 명령을 실행함",
      reason:
        "워커 노드에는 관리자 `~/.kube/config`나 로컬에 저장한 YAML 파일·별칭이 없는 경우가 많습니다.",
      fix: "노드 점검이 끝나면 즉시 `exit`를 입력해 기본 호스트 프롬프트로 돌아왔는지 확인하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl config use-context`와 `current-context` 확인을 매 문항 첫 동작으로 고정했다.",
    "`alias k=kubectl`과 `complete -o default -F __start_kubectl k`를 함께 넣어야 자동완성이 됨을 안다.",
    "`$do`와 `$now`를 정의할 때 `'EOF'`로 감싸고, 실행 시에는 따옴표 없이 `$do`·`$now`로 써야 함을 안다.",
    "`~/.vimrc`의 `ts=2 sw=2 sts=2 et` 설정과 복붙 시 `:set paste` 또는 `cat << 'EOF'` 사용법을 익혔다.",
    "`Pod` 불변 필드를 고칠 때 `kubectl replace $now -f`로 지연 없이 재생성할 수 있다.",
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
