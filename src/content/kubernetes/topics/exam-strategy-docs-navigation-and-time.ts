import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "exam-strategy-docs-navigation-and-time",
  sectionId: "exam-strategy",
  title: "허용 공식 문서 검색 루트와 120분 시간 배분 전략",
  subtitle:
    "CNCF 시험 허용 도메인 규칙, 10초 YAML 템플릿 검색 키워드, Flag 기반 2-Pass 시간 배분 전략을 정리합니다.",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "CKAD는 오픈북 시험이지만 허용되는 문서는 `kubernetes.io/docs/`, `kubernetes.io/blog/`, `helm.sh/docs/` 등 공식 도메인으로 엄격히 제한됩니다. 또한 문항마다 배점이 다릅니다(예: 4% vs 8~10%). 어려운 한 문제에 20분을 쓰면 뒤쪽의 쉬운 문제 두 개를 통째로 놓치게 됩니다. 시험장에서는 **10초 안에 예제 YAML로 직행하는 검색 키워드**와 **3분 막히면 Flag 후 넘어가는 2-Pass 시간 배분**이 합격선(66%)을 안정적으로 넘는 핵심 전략입니다.",
  summaryPoints: [
    {
      label: "허용 문서",
      text: "시험 브라우저는 `kubernetes.io/docs`, `kubernetes.io/blog`, `helm.sh/docs`만 허용하며 본문의 GitHub·외부 링크 클릭은 부정행위로 간주될 수 있습니다.",
    },
    {
      label: "검색·생성 분업",
      text: "단순 리소스는 명령형 `$do`와 `kubectl explain`으로 3초 만에 만들고, `NetworkPolicy`·`PV/PVC`·`SecurityContext`만 `Tasks` 예제 YAML을 복사합니다.",
    },
    {
      label: "2-Pass 시간 배분",
      text: "120분을 Pass 1(0~85분, 3분 막힘 시 Flag) → Pass 2(85~110분, 고배점 Flag 회수) → Pass 3(110~120분, 전수 검증)로 나눠 66% 합격선을 넘깁니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "ckad-allowed-resources-and-rules",
      term: "허용 공식 문서 범위와 검색 시 부정행위 방지 수칙",
      englishTerm: "LF Certification Resources Allowed · Domain Boundaries",
      oneLineDef:
        "시험 브라우저에서는 `kubernetes.io/docs`, `kubernetes.io/blog`, `helm.sh/docs` 및 문항 링크만 허용되며 외부 사이트 클릭은 금지됩니다.",
      whyItExists:
        "허용 도메인 경계를 어겨 본문의 GitHub·벤더 블로그 링크를 누르면 부정행위로 간주되어 시험이 무효 처리될 수 있습니다. 반대로 허용 범위를 모르면 검색 자체를 망설여 시간을 낭비합니다.",
      howItWorks: [
        "터미널 우선 조회 (kubectl): `kubectl explain <field> --recursive`로 브라우저 전환 없이 필드 구조를 확인합니다.",
        "허용 도메인 열람 (브라우저): 완성 YAML 예제가 필요하면 문항 링크나 `kubernetes.io/docs`·`helm.sh/docs`만 엽니다.",
        "외부 링크 차단 (수험자): 검색 결과나 본문 안의 GitHub·외부 사이트 링크는 클릭하지 않고 즉시 닫습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "https://kubernetes.io/docs/",
          role: "`Concepts`, `Tasks`, `Reference` YAML 템플릿을 찾는 1순위 도메인입니다.",
          example: "검색: NetworkPolicy / PersistentVolumeClaim / SecurityContext",
        },
        {
          name: "https://helm.sh/docs/",
          role: "Helm CLI 플래그(`upgrade`, `rollback`, `template`)와 `values` 우선순위를 확인합니다.",
          example: "Helm Docs 내 Command Reference",
        },
        {
          name: "kubectl explain <resource.field>",
          role: "브라우저 전환 없이 현재 클러스터 버전의 스키마와 타입을 즉시 확인합니다.",
          example: "kubectl explain pod.spec.securityContext --recursive",
        },
      ],
      mentalModel:
        "시험장 공식 문서는 '교과서 정독용'이 아니라 '복사용 템플릿 창고'입니다. `Concepts` 설명은 건너뛰고 `Tasks`의 완성된 YAML 블록만 바로 찾으세요.",
    },
    {
      id: "docs-10-second-search-routes",
      term: "`kubernetes.io/docs` 10초 YAML 템플릿 검색 루트",
      englishTerm: "Fast Template Lookup · Tasks & Cheat Sheet",
      oneLineDef:
        "명령형(`kubectl create`/`run`)으로 못 만드는 `NetworkPolicy`, `PV/PVC`, `SecurityContext`, `Probe`, `InitContainer`는 정확한 검색어 1개면 예제 YAML이 바로 나옵니다.",
      whyItExists:
        "`pod security`처럼 모호한 단어를 치면 개념 문서만 수십 개 떠서 2~3분을 허비합니다. 명령형과 문서 검색 기준이 없으면 단순 `Pod`까지 문서를 뒤지다 시간이 부족해집니다.",
      howItWorks: [
        "명령형 가능 여부 판단 (수험자): `kubectl create`/`run ... $do`로 뼈대를 만들 수 있는 리소스인지 먼저 구분합니다.",
        "Tasks 키워드 직행 (브라우저): 명령형으로 못 만드는 리소스만 검증된 `Tasks` 키워드로 예제 YAML을 복사합니다.",
        "메타데이터 치환 (수험자): 붙여넣기 직후 `apiVersion`, `name`, `namespace`, `labels`를 문제 조건에 맞게 고칩니다.",
      ],
      comparison: {
        title: "리소스 유형별 가장 빠른 확보 경로 (`kubectl` vs 공식 문서)",
        headers: ["리소스 / 기능", "최적 확보 경로", "검색 키워드 / CLI 명령"],
        rows: [
          [
            "`Pod`, `Deploy`, `Service`, `Job`, `CronJob`, `CM`, `Secret`, `SA`, `Role`",
            "터미널 명령형 + 따옴표 없는 `$do` (문서 미사용)",
            "`k create ... $do > file.yaml`",
          ],
          [
            "`NetworkPolicy`, `Ingress`",
            "`kubernetes.io/docs` 예제 YAML 복사",
            "`network policies` / `ingress`",
          ],
          [
            "`PV/PVC`, `Probe`, `SecurityContext`, `InitContainer`",
            "`kubernetes.io/docs` Tasks 예제 복사",
            "`configure persistent volume`, `configure liveness readiness`, `configure security context`, `init containers`",
          ],
          [
            "단일 하위 필드명·들여쓰기 위치 확인",
            "터미널 `kubectl explain` (문서 미사용)",
            "`k explain <kind>.spec.<field>`",
          ],
        ],
      },
      mentalModel:
        "뼈대는 터미널(`$do`)이 3초 만에 만들고, 세부 옵션(`Probe`·`SecurityContext`·`NetworkPolicy`)만 `Tasks` 문서에서 도려내 붙인다는 분업 원칙을 지키세요.",
    },
    {
      id: "120-min-two-pass-time-management",
      term: "도메인 가중치와 2-Pass 시간 배분 전략 (120분 · 합격 66%)",
      englishTerm: "Weight-Based Triage · 3-Minute Flag Rule",
      oneLineDef:
        "CKAD는 100점이 아니라 120분 안에 66% 이상을 확보하는 시험이므로, 1차 순회(Pass 1)에서 확실한 문제를 다 풀고 막히는 문제는 Flag 후 2차 순회(Pass 2)로 넘깁니다.",
      whyItExists:
        "초반의 까다로운 한 문제에 20분을 쏟아부으면 뒤쪽의 쉬운 `CronJob`·`ConfigMap`·Helm 고배점 문항을 시간 부족으로 못 풀고 불합격하기 쉽습니다.",
      howItWorks: [
        "Pass 1 빠른 점수 확보 (0~85분): 순서대로 풀되 3분 안에 진전이 없으면 즉시 Flag하고 메모 후 넘어갑니다.",
        "Pass 2 Flag 문항 회수 (85~110분): 합격선을 확보한 뒤 Flag 문항을 배점(%) 높은 순으로 공략합니다.",
        "Pass 3 전수 상태 검증 (110~120분): 새 작업을 멈추고 모든 컨텍스트의 기동 상태와 출력 파일을 검증합니다.",
      ],
      comparison: {
        title: "2-Pass + 최종 검증 단계별 시간 배분 및 의사결정 기준",
        headers: ["단계 (시간)", "대상 문항 / 기준", "행동 원칙"],
        rows: [
          [
            "Pass 1 (0~85분)",
            "전 문항 순회 (4% 문항 ≤5분, 3분 막힘 시 스킵)",
            "명령형 `$do`·`explain`으로 쉬운 점수 확보, 막히면 Flag + 한 줄 메모",
          ],
          [
            "Pass 2 (85~110분)",
            "Flag 문항 (배점 7~10% 고가중치 우선)",
            "남은 시간에 공략, 종료 3~5분 전 파괴적 `delete` 금지",
          ],
          [
            "Pass 3 (110~120분)",
            "이미 제출한 전 문항 리소스·파일",
            "컨텍스트별 `Running`·`Endpoints`·출력 파일 경로 전수 감사",
          ],
        ],
      },
      mentalModel:
        "120분 마라톤에서 초반 오르막길에 힘을 다 쓰지 마세요. 평지 문제로 합격선을 먼저 채운 뒤 남은 시간에 어려운 문제를 푸는 것이 정석입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Setup["00:00 ~ 00:30<br/>셸 단축키 · Vim 환경 고정"]
  subgraph Pass1["Pass 1 (00:30 ~ 01:25): 빠른 점수 확보"]
    Fast["5분 내 해결 문항<br/>명령형 $do + explain 즉시 풀이"]
    Flag["3분 이상 막힌 문항<br/>Flag 표시 · 한 줄 메모 후 스킵"]
  end
  subgraph Pass23["Pass 2~3 (01:25 ~ 02:00): 회수 및 마감"]
    High["Pass 2: Flag 문항 공략<br/>고배점 순서로 집중 해결"]
    Docs["공식 문서 10초 검색<br/>Tasks 예제 YAML 복사"]
    Audit["Pass 3: 마지막 10분 검증<br/>Running · Endpoints · 파일 경로"]
  end
  Setup --> Fast
  Fast -->|"해결 지연 시 전환"| Flag
  Flag -->|"Pass 1 종료 후"| High
  Fast -->|"완료 후 합류"| Audit
  Docs -.->|"복잡한 YAML 필요 시"| High
  High --> Audit
  class Fast,High accent
  class Flag warn`,
  diagramCaption:
    "120분 시험을 Pass 1 빠른 확보, Pass 2 Flag 문항 공략, Pass 3 마지막 10분 검증으로 나누어 66% 합격선을 안정적으로 넘깁니다.",
  coreConcepts: [
    {
      title: "1. 5대 도메인 비중과 빠른 점수 확보 기준",
      summary:
        "배점이 큰 기본기 영역을 확실히 챙기고 불필요한 브라우저 전환을 줄입니다.",
      bullets: [
        "도메인 비중: Env/Config/Security(25%), Design/Build(20%), Deployment(20%), Services/Networking(20%), Observability(15%).",
        "하위 필드 이름만 헷갈리면 문서 대신 `kubectl explain <resource>.<field>`로 1초 만에 확인합니다.",
      ],
    },
    {
      title: "2. 문항 요구사항 해체 체크 (5요소 추출법)",
      summary:
        "긴 지문에서 조건을 빠뜨리지 않도록 풀이 전 5가지를 먼저 메모합니다.",
      bullets: [
        "**Context · Namespace:** 클러스터(`use-context`)와 네임스페이스(미언급 시 `default`)를 고정합니다.",
        "**Name · Kind · Output:** 리소스명·라벨·포트와 지정 파일 경로(`/opt/...`) 저장 여부를 대조합니다.",
        "**Verification:** 생성 후 실제 `Running` 상태, `curl` 응답, 스케일링 조건까지 확인합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "docs-cli-alternative-explain",
      title: "공식 문서 열기 전 터미널에서 1초 만에 스펙 찾는 kubectl explain 패턴",
      description:
        "브라우저 검색 대신 현재 클러스터 API 서버로부터 정확한 필드명과 타입을 조회하는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "livenessProbe --recursive",
          note: "브라우저 검색 없이 `initialDelaySeconds`·`periodSeconds` 등 하위 스키마 일괄 확인",
        },
        {
          token: "pod.spec.securityContext",
          note: "`Pod` 레벨과 `containers[*].securityContext` 레벨의 허용 필드 차이 대조",
        },
        {
          token: "networkpolicy.spec.ingress",
          note: "`from`/`ports` 리스트 계층과 `podSelector`·`namespaceSelector` 구조 즉시 조회",
        },
      ],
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
      title: "시험 중 메모장 2-Pass 진행 현황 추적 포맷",
      description:
        "시험 환경 메모장에 문항별 배점·컨텍스트·Flag 사유를 한 줄씩 적어 두면 Pass 2와 최종 점검이 훨씬 빨라집니다.",
      language: "bash",
      highlights: [
        {
          token: "(4%, k8s-c1, ns:web)",
          note: "문항별 배점·컨텍스트·네임스페이스를 한 줄에 고정해 컨텍스트 혼동 방지",
        },
        {
          token: "FLAG -> ...",
          note: "3분 막힘 시 보류 사유를 짧게 남겨 Pass 2 재진입 시간 단축",
        },
        {
          token: "/opt/q3/out.txt 저장 완료",
          note: "Pass 3 최종 감사 시 확인해야 할 출력 파일 경로까지 함께 기록",
        },
      ],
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
      trap: "`kubernetes.io/docs` 검색 결과 안의 외부 블로그·GitHub 링크를 무심코 클릭함",
      reason:
        "시험 규정상 허용된 도메인(`kubernetes.io/docs`, `kubernetes.io/blog`, `helm.sh/docs`) 밖으로 벗어나면 부정행위로 간주될 수 있습니다.",
      fix: "문서 본문에 있는 CNI 공식 사이트나 GitHub 저장소 링크는 절대 누르지 말고 허용 도메인 안에만 머무르세요.",
    },
    {
      trap: "앞부분의 어려운 1문제(6%)에 25분을 쏟아 뒤쪽 쉬운 3문제를 못 풀고 종료됨",
      reason:
        "모든 문제는 독립 채점됩니다. 6% 한 문제를 붙잡는 것보다 5~7% 세 문제를 빠르게 푸는 편이 합격 점수(66%) 달성에 훨씬 유리합니다.",
      fix: "문항당 3분 규칙(3분 안에 진전이 없으면 즉시 Flag 후 이동)을 엄격히 지키세요.",
    },
    {
      trap: "공식 문서 예제의 더미 네임스페이스나 불필요한 필드를 그대로 붙여넣어 적용함",
      reason:
        "문서 예제 YAML에는 작성 편의를 위한 임의의 `metadata.namespace`나 이름이 적혀 있는 경우가 많습니다.",
      fix: "문서 YAML을 복사한 뒤에는 반드시 `apiVersion`, `metadata.name`, `metadata.namespace`, `labels` 4가지를 문제 요구사항에 맞게 고쳤는지 확인하세요.",
    },
  ],
  watchChecklist: [
    "CKAD 허용 도메인(`kubernetes.io/docs`, `kubernetes.io/blog`, `helm.sh/docs`)과 외부 링크 클릭 금지 규칙을 숙지했다.",
    "`NetworkPolicy`, `PV/PVC`, `Probe`, `SecurityContext` 문서를 10초 안에 찾는 검색 키워드를 외웠다.",
    "단순 리소스는 문서 대신 `kubectl create`/`run ... $do`와 `kubectl explain`으로 처리해 시간을 절약한다.",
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
