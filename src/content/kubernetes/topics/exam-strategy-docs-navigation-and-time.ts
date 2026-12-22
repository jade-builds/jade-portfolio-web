import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "exam-strategy-docs-navigation-and-time",
  sectionId: "exam-strategy",
  title: "허용 공식 문서 검색 루트와 120분 시간 배분 전략",
  subtitle:
    "CNCF 시험 허용 도메인 규칙, kubernetes.io/docs 10초 템플릿 검색 키워드, 도메인 가중치 기반 Flag & 2-Pass 시간 관리 전략",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "CKAD는 오픈북 시험이지만 허용되는 문서는 `kubernetes.io/docs/`, `kubernetes.io/blog/`, `helm.sh/docs/` 등 극히 제한된 공식 도메인뿐입니다. 또한 모든 문항이 같은 배점을 갖지 않으며(예: 어떤 문제는 4%, 어떤 문제는 8~10%), 어려운 한 문제에 20분을 붙잡고 있으면 뒤에 있는 쉬운 6~8% 문제 두 개를 통째로 놓치게 됩니다. 시험장에서는 **'10초 안에 공식 문서 예제 YAML로 직행하는 검색 키워드'**와 **'3분 이상 막히면 Flag 후 넘기는 2-Pass 시간 배분'**이 합격선(66%)을 안정적으로 넘기는 핵심 무기입니다.",
  deepDiveConcepts: [
    {
      id: "ckad-allowed-resources-and-rules",
      term: "허용 공식 문서 범위와 검색 시 부정행위 방지 수칙",
      englishTerm: "LF Certification Resources Allowed · Domain Boundaries",
      oneLineDef:
        "CKAD 시험 브라우저에서는 `kubernetes.io/docs`, `kubernetes.io/blog`, `helm.sh/docs` 및 문항 내 Quick Reference 링크만 허용되며, 외부 검색엔진이나 GitHub/블로그 링크 클릭은 금지됩니다.",
      whyItExists:
        "실무에서도 개발자는 모든 YAML 필드를 암기하지 않고 공식 레퍼런스를 참고해 정확히 작성합니다. 단, 외부 커뮤니티·Q&A 사이트·AI 도구를 차단해 공정한 실무 문서 활용 능력을 평가하기 위함입니다.",
      howItWorks: [
        "허용 도메인 3대 축: `https://kubernetes.io/docs/`(모든 공식 번역 경로 포함), `https://kubernetes.io/blog/`, `https://helm.sh/docs/`만 접근 가능합니다.",
        "내부 검색창 사용 규칙: `kubernetes.io/docs` 상단 검색창으로 문서를 찾는 것은 허용되지만, 검색 결과나 문서 본문에 포함된 **외부 도메인(GitHub, StackOverflow, 외부 벤더 사이트) 링크를 클릭해 이동해서는 안 됩니다.**",
        "공식 문서보다 빠른 1순위 — `kubectl explain`: 네트워크/브라우저 로딩 없이 터미널에서 `kubectl explain <field> --recursive`로 정확한 필드명과 계층 구조를 1초 만에 확인할 수 있습니다.",
        "Quick Reference 활용: 시험 UI 문항 패널에 제공되는 직접 문서 링크가 있다면 별도 검색 없이 바로 클릭해 여는 것이 가장 빠릅니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "https://kubernetes.io/docs/",
          role: "Concepts, Tasks, Reference YAML 템플릿의 1순위 탐색 도메인",
          example: "검색: NetworkPolicy / PersistentVolumeClaim / SecurityContext",
        },
        {
          name: "https://helm.sh/docs/",
          role: "Helm CLI 플래그(`upgrade`, `rollback`, `template`) 및 values 우선순위 확인",
          example: "Helm Docs 내 Command Reference",
        },
        {
          name: "kubectl explain <resource.field>",
          role: "브라우저 전환 없이 현재 클러스터 버전의 정확한 스키마와 타입 확인",
          example: "kubectl explain pod.spec.securityContext --recursive",
        },
      ],
      mentalModel:
        "공식 문서는 '사전 읽기용'이 아니라 '복사용 템플릿 창고'입니다. Concepts로 개념을 읽으려 하지 말고, `Tasks` 문서의 완성된 YAML 코드 블록을 찾는 데 집중하세요.",
    },
    {
      id: "docs-10-second-search-routes",
      term: "`kubernetes.io/docs` 10초 YAML 템플릿 검색 루트",
      englishTerm: "Fast Template Lookup · Tasks & Cheat Sheet",
      oneLineDef:
        "명령형 생성(`kubectl create/run`)으로 못 만드는 복잡한 리소스(`NetworkPolicy`, `PV/PVC`, `SecurityContext`, `Probe`, `InitContainer`)는 공식 문서의 정확한 검색어 1개만 치면 복사 가능한 YAML이 바로 나옵니다.",
      whyItExists:
        "시험 중 `kubernetes.io/docs` 검색창에 모호한 단어(예: `pod security`)를 치면 개념 문서 수십 개가 쏟아져 원하는 YAML을 찾는 데 2~3분을 허비합니다. 정확한 페이지 제목 키워드를 미리 익혀 두면 항상 10초 내로 복사할 수 있습니다.",
      howItWorks: [
        "NetworkPolicy YAML: `network policies` 검색 → *Concepts > Services, Load Balancing, and Networking > Network Policies* 상단의 완전한 Ingress+Egress YAML 템플릿 복사.",
        "PV / PVC / StorageClass: `configure persistent volume` 검색 → *Tasks > Configure Pods and Containers > Configure a Pod to Use a PersistentVolume for Storage*에서 PV, PVC, Pod `volumeMounts` 3종 한 번에 복사.",
        "Readiness / Liveness / Startup Probe: `configure liveness readiness` 검색 → *Tasks > Configure Liveness, Readiness and Startup Probes*에서 `httpGet`, `exec`, `tcpSocket` 스니펫 선택 복사.",
        "SecurityContext / Capabilities: `configure security context` 검색 → *Tasks > Security > Configure a Security Context for a Pod or Container*에서 `runAsUser`, `runAsNonRoot`, `capabilities.add/drop` 복사.",
        "Init Container & Sidecar: `init containers` 또는 `sidecar containers` 검색 → *Tasks* 예제에서 `initContainers` / `restartPolicy: Always` 구조 복사.",
        "Ingress: `ingress` 검색 → *Concepts > Services... > Ingress*에서 `networking.k8s.io/v1` `pathType: Prefix`, `backend.service`, `tls` 블록 복사.",
      ],
      comparison: {
        title: "리소스 유형별 가장 빠른 확보 경로 (`kubectl` vs 공식 문서)",
        headers: ["리소스 / 기능", "최적 확보 경로", "검색 키워드 / CLI 명령"],
        rows: [
          [
            "Pod, Deploy, Service, Job, CronJob, ConfigMap, Secret, SA, Role/Binding",
            "터미널 명령형 + `$do` (문서 열지 않음)",
            "`k create ... $do > file.yaml`",
          ],
          [
            "NetworkPolicy, Ingress, PV/PVC, Probe, SecurityContext, InitContainer",
            "`kubernetes.io/docs` Tasks/Concepts YAML 복사",
            "`network policies`, `configure persistent volume`, `configure security context`",
          ],
          [
            "단일 하위 필드명/들여쓰기 위치 확인",
            "터미널 `kubectl explain` (문서 열지 않음)",
            "`k explain <kind>.spec.<field>`",
          ],
        ],
      },
      mentalModel:
        "시험장에서는 두 개의 도구만 번갈아 씁니다. '뼈대는 터미널(`$do`)이 만들고, 살(Probe/SecurityContext/NetworkPolicy)은 `Tasks` 문서 예제에서 도려내 붙인다'는 분업 원칙을 지키세요.",
    },
    {
      id: "120-min-two-pass-time-management",
      term: "도메인 가중치와 2-Pass 시간 배분 전략 (120분 · 합격 66%)",
      englishTerm: "Weight-Based Triage · 3-Minute Flag Rule",
      oneLineDef:
        "CKAD는 100점을 노리는 시험이 아니라 120분 안에 66% 이상을 안정적으로 확보하는 실기 시험이므로, 1차 순회(Pass 1)에서 빠르고 확실한 문항을 모두 풀고 막히는 문제는 Flag 후 2차 순회(Pass 2)로 넘깁니다.",
      whyItExists:
        "시험 초반(예: 2번 문항)에 까다로운 트러블슈팅이나 NetworkPolicy 문제가 배치되어 있을 때 20분을 소모하면, 후반부의 단순 CronJob·ConfigMap·Helm 7~8% 문항들을 시간 부족으로 손도 못 대고 탈락하는 경우가 가장 흔합니다.",
      howItWorks: [
        "5대 도메인 출제 비중 이해: Env/Config/Security(25%) + Design/Build(20%) + Deployment(20%) + Services/Networking(20%) + Observability/Maintenance(15%). 설정·보안·배포·네트워킹 비중이 높으므로 기본기 문항에서 실수하지 않는 것이 핵심입니다.",
        "Pass 1 (0 ~ 85분) — 빠른 확보 & 3분 Flag 규칙: 1번부터 순서대로 읽되, ① 문항 가중치(%)를 먼저 보고 ② 3분 안에 해결 방향이 보이지 않거나 디버깅이 길어지면 즉시 **Flag(북마크)**를 걸고 다음 문항으로 넘어갑니다. 메모장에 `Q4: netpol 확인 필요`처럼 한 줄만 적어 둡니다.",
        "Pass 2 (85 ~ 110분) — Flag 문항 집중 공략: 이미 쉬운 문항들로 60~70%를 확보한 안정된 상태에서 Flag 걸어 둔 고난도/시간 소요 문항을 해결합니다. 심리적 압박이 줄어 오히려 원인이 빨리 보입니다.",
        "Pass 3 (110 ~ 120분) — 마지막 10분 전수 검증: 새 리소스를 무리하게 건드리기보다 이미 푼 문항들이 각 컨텍스트·네임스페이스에서 `Running`/`Completed` 상태인지, 지정된 파일 경로에 결과가 저장됐는지 최종 점검합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "문항 가중치(%) 확인",
          role: "각 문제 좌측/상단에 표시되는 배점 비중을 보고 투입 가능한 시간 상한 결정",
          example: "4% 문항은 최대 5분 / 9% 문항은 최대 10분 상한",
        },
        {
          name: "Flag (북마크) 기능",
          role: "어렵거나 재확인이 필요한 문항을 표시해 Pass 2에서 즉시 점프",
          example: "3분 초과 막힘 시 즉시 Flag 후 다음 문제",
        },
      ],
      mentalModel:
        "120분 마라톤에서 한 오르막길에 멈춰 서서 힘을 다 쓰지 마세요. 내리막길과 평지 문항(명령형·단순 설정)을 먼저 다 주워 담아 합격선을 확보한 뒤, 남은 시간에 어려운 오르막을 공략하는 2-Pass 전략이 정석입니다.",
    },
  ],
  architectureDiagram: `  [120분 CKAD 시험 타임라인 (Pass 1 -> Pass 2 -> Final Check)]

   00:00  [환경 셋업 30초] alias k / $do / $now / .vimrc
     |
     v
   00:30 ~ 01:25  [Pass 1: 빠른 순회 (목표: 전체의 75~80% 해결)]
     ├── 명령형+문서 복붙으로 5분 내 풀리는 문제 -> 즉시 해결 & 간단 확인
     └── 3분 내 감 안 잡히거나 디버깅 장기화 문제 -> Flag 표시 + 한 줄 메모 후 스킵
     |
     v
   01:25 ~ 01:50  [Pass 2: Flag 문항 집중 해결]
     └── 높은 배점(%) Flag 문항부터 우선 공략 (트러블슈팅 / NetworkPolicy 등)
     |
     v
   01:50 ~ 02:00  [Pass 3: 마지막 10분 전수 검증]
     └── 모든 컨텍스트별 Pod Running, 파일 출력 경로, Service Endpoints 재확인`,
  coreConcepts: [
    {
      title: "1. 터미널 기반 검색(`explain`) vs 브라우저 검색(`docs`) 분기 기준",
      summary:
        "브라우저 탭을 열고 스크롤하는 시간도 누적되면 10분 이상을 잡아먹습니다. 꼭 필요한 경우에만 문서를 여세요.",
      bullets: [
        "필드 스펠링·위치만 헷갈릴 때 → `kubectl explain <resource>.<field>` (1초 컷).",
        "Pod/Deploy/Service/ConfigMap/Secret/Job/CronJob/Role 기본 뼈대 → `kubectl create/run ... $do` (3초 컷).",
        "다중 계층 구조 전체가 필요할 때(`NetworkPolicy`, `Ingress`, `PV/PVC`, `Probe`, `SecurityContext`) → `kubernetes.io/docs` 검색 후 코드 블록 복사 (10초 컷).",
      ],
    },
    {
      title: "2. 문항 요구사항 해체 체크 (5요소 추출법)",
      summary:
        "긴 지문을 읽다 한 조건을 빠뜨리는 실수를 막으려면 문제 문장을 읽으면서 5가지를 먼저 동그라미(메모) 치세요.",
      bullets: [
        "1) **Context**: 어느 클러스터인가? (`use-context`)",
        "2) **Namespace**: 어느 네임스페이스인가? (명시 없으면 `default`)",
        "3) **Resource Name & Kind**: 정확한 이름·라벨·포트·이미지 태그 오타는 없는가?",
        "4) **Output File**: 결과를 특정 경로(예: `/opt/course/1/pod.yaml`, `logs.txt`)에 저장하라는 지시가 있는가?",
        "5) **Verification**: 생성 후 실제로 `Running`이어야 하는지, `curl` 응답이나 스케일링 동작까지 요구하는지 확인.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "docs-cli-alternative-explain",
      title: "공식 문서 열기 전 터미널에서 1초 만에 스펙 찾는 kubectl explain 패턴",
      description:
        "브라우저 검색 대신 현재 클러스터 API 서버로부터 직접 검증된 필드명과 예시 타입을 조회하는 고속 명령입니다.",
      language: "bash",
      code: `# 1. Probe 필드명 확인 (initialDelaySeconds, periodSeconds 등)
kubectl explain pod.spec.containers.livenessProbe --recursive

# 2. SecurityContext 레벨별 위치 구분 (Pod 레벨 vs Container 레벨)
kubectl explain pod.spec.securityContext
kubectl explain pod.spec.containers.securityContext

# 3. NetworkPolicy ingress / egress rules 구조 확인
kubectl explain networkpolicy.spec.ingress --recursive

# 4. CronJob 스케줄 및 동시성 제어 필드 확인
kubectl explain cronjob.spec --recursive`,
    },
    {
      id: "ckad-pass-tracking-note",
      title: "시험 중 터미널/메모패드 2-Pass 진행 현황 추적 포맷",
      description:
        "시험 환경 메모장에 문항별 배점·컨텍스트·Flag 사유를 한 줄씩 기록하면 Pass 2와 최종 점검 때 낭비 시간을 없앨 수 있습니다.",
      language: "bash",
      code: `# [메모장 예시 - Pass 1 진행 중]
# Q1 (4%, k8s-c1, ns:web)    : OK (deploy + svc)
# Q2 (7%, k8s-c1, ns:dev)    : FLAG -> NetworkPolicy egress DNS 확인 필요
# Q3 (5%, k8s-c2, ns:ops)    : OK (/opt/q3/out.txt 저장 완료)
# Q4 (8%, k8s-c2, ns:batch)  : OK (cronjob)
# Q5 (8%, k8s-c1, ns:sec)    : FLAG -> ServiceAccount RBAC 403 원인 추적 중`,
    },
  ],
  examTraps: [
    {
      trap: "`kubernetes.io/docs` 검색 결과에서 외부 블로그·GitHub 이슈 링크를 무심코 클릭함",
      reason:
        "Linux Foundation 규정상 허용된 도메인(`kubernetes.io/docs`, `kubernetes.io/blog`, `helm.sh/docs`) 밖으로 벗어나면 시험 규칙 위반으로 간주될 수 있습니다.",
      fix: "문서 내 외부 링크(예: 특정 CNI 플러그인 공식 사이트나 GitHub 저장소)는 절대 클릭하지 말고 `kubernetes.io/docs` 또는 `helm.sh/docs` 내부 페이지에만 머무르세요.",
    },
    {
      trap: "앞부분의 어려운 트러블슈팅 1문제(6%)에 25분을 쏟고 뒤쪽 쉬운 3문제를 못 풀고 종료됨",
      reason:
        "모든 문제는 독립 채점되며, 6% 한 문제를 맞추는 것보다 5~7% 세 문제를 빠르게 확보하는 것이 합격 점수(66%) 달성에 절대적으로 유리합니다.",
      fix: "문항당 3분 규칙(3분 내 진전이 없으면 즉시 Flag 후 다음 문제로 이동)을 엄격히 지키세요.",
    },
    {
      trap: "공식 문서에서 구버전 API(`extensions/v1beta1` 또는 `policy/v1beta1`)나 예시의 더미 네임스페이스를 그대로 적용함",
      reason:
        "문서 예제 YAML에는 작성 편의를 위한 임의의 `metadata.namespace`나 이름, 불필요한 주석이 들어 있는 경우가 많습니다.",
      fix: "문서 YAML을 복사한 뒤에는 반드시 `apiVersion`, `metadata.name`, `metadata.namespace`, `labels` 4가지를 문제 요구사항에 맞게 덮어썼는지 확인하세요.",
    },
  ],
  watchChecklist: [
    "CKAD 허용 도메인(`kubernetes.io/docs`, `kubernetes.io/blog`, `helm.sh/docs`)과 외부 링크 클릭 금지 규칙을 숙지했다.",
    "`NetworkPolicy`, `PV/PVC`, `Probe`, `SecurityContext` 문서를 10초 내로 찾는 검색 키워드를 외웠다.",
    "단순 리소스는 문서 대신 `kubectl create/run ... $do`와 `kubectl explain`으로 처리해 시간을 절약한다.",
    "3분 막힘 시 Flag 후 넘어가는 Pass 1 → Pass 2 → 마지막 10분 검증 3단계 시간 배분 전략을 세웠다.",
  ],
  officialDocs: [
    {
      label: "Kubernetes Documentation Home",
      url: "https://kubernetes.io/docs/home/",
    },
    {
      label: "kubectl Quick Reference (Cheat Sheet)",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
    {
      label: "Kubernetes Tasks Index",
      url: "https://kubernetes.io/docs/tasks/",
    },
    {
      label: "Helm Documentation",
      url: "https://helm.sh/docs/",
    },
  ],
};
