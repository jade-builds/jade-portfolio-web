import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "exam-strategy-mock-checklist-and-verification",
  sectionId: "exam-strategy",
  title: "모의 실전 시나리오 점검과 제출 전 리소스 검증 루틴",
  subtitle:
    "오타·네임스페이스 누락·Endpoints 비어있음·파일 저장 실패로 인한 억울한 감점을 막는 마지막 10분 검증 체크리스트를 정리합니다.",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "CKAD 시험에서 58~64%로 아쉽게 떨어지는 가장 큰 이유는 개념 부족이 아니라 **다 푼 문제에서의 사소한 감점**입니다. `apply`만 해두고 `Pod`가 `CrashLoopBackOff`나 `Pending`에 빠진 걸 못 보고 넘어가기 쉽습니다. `Service`의 `selector` 오타로 `Endpoints`가 비어 있거나, 출력 파일 경로에 잘못된 포맷이 저장되기도 합니다. 마지막 10분에는 새 문제를 시작하기보다 컨텍스트별로 **실행 상태 · 네트워크 연결 · 파일 결과물 · 권한** 4가지를 기계적으로 전수 점검해 확실한 점수를 지켜야 합니다.",
  summaryPoints: [
    {
      label: "핵심 원칙",
      text: "`kubectl apply`의 `created` 메시지는 문법 통과일 뿐이며, 채점기는 실제 `1/1 Running`, `Endpoints` 연결, `PVC` `Bound`, 정확한 파일 포맷을 검사합니다.",
    },
    {
      label: "검증 흐름",
      text: "종료 10분 전에는 새 문제를 멈추고 컨텍스트를 순회하며 워크로드(`get pods -A`), 네트워크(`get ep` + `busybox`), `RBAC`(`auth can-i`), 출력 파일(`cat`)을 점검합니다.",
    },
    {
      label: "실전 포인트",
      text: "`get svc`만 보지 말고 `Endpoints` `<none>` 여부를 확인하며, 출력 파일은 `--no-headers`/`jsonpath`를 쓰고 종료 3~5분 전에는 파괴적 `delete`를 피합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "workload-ready-and-status-verification",
      term: "워크로드 기동 상태(`Running` · `Ready` · `Completed`) 최종 검증",
      englishTerm: "Post-Apply Verification · Pod Readiness & Job Completion",
      oneLineDef:
        "`kubectl apply -f`가 `created`를 출력해도 API 서버가 문법만 통과시켰을 뿐, 컨테이너가 실제 정상 기동(`1/1 Running`)했다는 뜻은 아닙니다.",
      whyItExists:
        "문법이 멀쩡한 YAML도 이미지 오타(`ImagePullBackOff`), 키 누락(`CreateContainerConfigError`), 프로브 실패(`0/1 Running`), 자원 부족(`Pending`) 때문에 실행 단계에서 0점 처리될 수 있습니다.",
      howItWorks: [
        "비정상 Pod 필터링 (kubectl): `kubectl get pods -A`로 `Running`·`Completed`가 아닌 비정상 `Pod`를 걸러냅니다.",
        "롤아웃 완료 확인 (kubectl): 수정한 `Deployment`는 `rollout status`로 새 `Pod` `Ready` 완료를 확인합니다.",
        "CronJob 수동 검증 (kubectl): `CronJob` 검증 조건이 있으면 `--from=cronjob`으로 수동 `Job`을 즉시 실행합니다.",
        "재시작 원인 추적 (kubectl): `RESTARTS`가 늘면 `describe`와 `logs --previous`로 재시작 원인을 추적합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl get pods -A",
          role: "비정상 상태(`Pending`, `CrashLoopBackOff`, `Error`, `0/1`)를 한 번에 찾아냅니다.",
          example: "kubectl get pods -A | grep -vE 'Running|Completed'",
        },
        {
          name: "kubectl rollout status",
          role: "`Deployment` 업데이트가 새 `Pod` `Ready` 상태까지 끝났는지 확인합니다.",
          example: "kubectl rollout status deploy/web -n prod --timeout=30s",
        },
        {
          name: "kubectl create job --from=cronjob/...",
          role: "`CronJob` 스케줄을 기다리지 않고 즉시 1회 테스트 `Job`을 실행합니다.",
          example: "kubectl create job test-cj --from=cronjob/nightly -n batch",
        },
      ],
      mentalModel:
        "`kubectl apply`는 '택배 주문 접수'이고, `1/1 Running`과 `rollout status` 확인은 '문 앞 배송 완료 사진 확인'입니다.",
    },
    {
      id: "service-endpoints-and-network-verification",
      term: "`Service` `Endpoints` · `DNS` · `NetworkPolicy` 실통신 검증",
      englishTerm: "EndpointSlice Verification · Ephemeral Net-Test",
      oneLineDef:
        "네트워킹 문항은 적용 후 반드시 `kubectl get endpoints`가 비어 있지 않은지 보고, 임시 `busybox` `Pod`로 실제 `wget`/`nc` 통신을 확인해야 합니다.",
      whyItExists:
        "`Service`는 `selector` 라벨이 한 글자 틀려도 에러 없이 생성되지만 `Endpoints`가 `<none>`으로 비어 트래픽이 끊깁니다. `NetworkPolicy`도 대시(`-`) 하나 차이로 허용·차단이 뒤집힙니다.",
      howItWorks: [
        "Endpoints 연결 확인 (kubectl): `kubectl get endpoints <svc>`로 `<pod-ip>:<port>`가 잡히는지(`<none>` 아님) 봅니다.",
        "포트 매핑 대조 (kubectl): `describe svc`에서 `targetPort`가 실제 컨테이너 포트와 일치하는지 대조합니다.",
        "임시 통신 테스트 (busybox Pod): 임시 `busybox` `Pod`(`--rm -it`)를 띄워 `wget` 또는 `nc`로 실제 통신을 검증합니다.",
        "양방향 정책 검증 (NetworkPolicy): 허용 `Pod` 성공과 차단 `Pod` 타임아웃을 양방향 모두 테스트합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl get endpoints <svc>",
          role: "`Service`가 실제로 연결한 `Ready` 상태 `Pod` IP:Port 목록을 확인합니다.",
          example: "kubectl get ep -n web",
        },
        {
          name: "임시 busybox 검증 Pod",
          role: "종료 즉시 자동 삭제(`--rm`)되며 `DNS`·`HTTP`·`TCP` 통신을 테스트합니다.",
          example: "k run tmp --image=busybox --rm -it --restart=Never -- wget -qO- --timeout=2 http://svc",
        },
        {
          name: "nc -zv <host> <port> -w 2",
          role: "HTTP가 아닌 DB/TCP 포트나 `NetworkPolicy` 차단 여부를 빠르게 확인합니다.",
          example: "nc -zv db-svc.data.svc.cluster.local 5432 -w 2",
        },
      ],
      mentalModel:
        "`Service`는 '전화번호부 항목'이고 `Endpoints`는 '연결된 실제 내선 번호'입니다. 번호부만 보지 말고 수화기(`busybox`)를 들어 통화음까지 확인하세요.",
    },
    {
      id: "file-outputs-rbac-and-final-10min-audit",
      term: "파일 출력 결과물 · `RBAC`(`auth can-i`) · 마지막 10분 전수 감사",
      englishTerm: "Artifact Path Audit · Permission & Final 10-Minute Routine",
      oneLineDef:
        "문제가 요구한 파일 경로(`/opt/...`), JSONPath 포맷, `ServiceAccount` 권한(`auth can-i`), 컨텍스트별 최종 상태를 마지막 10분에 일괄 점검합니다.",
      whyItExists:
        "리소스가 정상이어도 출력 파일 경로 오타, 빈 파일, 표 헤더(`NAME`) 혼입, `ServiceAccount` 권한 누락 때문에 채점 스크립트가 오답 처리하는 감점이 빈번합니다.",
      howItWorks: [
        "출력 파일 무결성 확인 (Shell): 파일 저장 문항은 `ls -lh`와 `cat`으로 경로·빈 줄·헤더 오염 여부를 확인합니다.",
        "권한 부여 검증 (kubectl): `RBAC` 문항은 `kubectl auth can-i --as=system:serviceaccount:...`로 `yes`/`no`를 봅니다.",
        "스토리지 바인딩 점검 (kubectl): 스토리지 문항은 `PVC` `Bound` 상태와 `Pod` 마운트 경로를 점검합니다.",
        "컨텍스트 전수 순회 (kubectl): `config get-contexts`를 순회하며 컨텍스트별 전체 리소스 이상 유무를 확인합니다.",
      ],
      comparison: {
        title: "마지막 10분 전수 검증 우선순위 체크 매트릭스",
        headers: ["점검 영역", "핵심 확인 명령", "합격 기준(Pass Condition)"],
        rows: [
          [
            "워크로드 & 스토리지",
            "`kubectl get po,deploy,job,pvc -A`",
            "생성·수정한 `Pod` `Running`, `Job` `Completed`, `PVC` `Bound`",
          ],
          [
            "네트워크 & 서비스",
            "`kubectl get svc,ep,ing,netpol -n <ns>`",
            "`Service` `Endpoints` `<none>` 아님, 임시 `Pod` 통신 성공",
          ],
          [
            "보안 & `RBAC`",
            "`kubectl auth can-i ... --as=system:serviceaccount:...`",
            "허용 권한 `yes`, 제한 대상 `no` 출력 확인",
          ],
          [
            "파일 저장 결과물",
            "`ls -la <path>` & `cat <path>`",
            "정확한 경로에 빈 파일·헤더 오염 없이 값 존재",
          ],
        ],
      },
      mentalModel:
        "마지막 10분은 새 코드를 억지로 짜는 시간이 아니라 내 답안지에 `git diff && npm test` 채점 테스트를 돌리는 시간입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Start["01:50 마지막 10분 시작<br/>컨텍스트별 순회 점검"]
  subgraph Audit["4대 영역 전수 감사"]
    W["1. 워크로드 · 스토리지<br/>Running · Completed · Bound"]
    N["2. 네트워크 · Endpoints<br/>get ep 확인 · busybox 실통신"]
    R["3. RBAC · 출력 파일<br/>auth can-i · cat 경로·포맷"]
  end
  Pass["모든 조건 충족<br/>감점 없는 제출 완료"]
  Warn["Endpoints 비어있음 · 헤더 오염<br/>종료 직전 무리한 delete 금지"]
  Start --> W
  Start --> N
  Start --> R
  W -->|"상태 정상"| Pass
  N -->|"실통신 성공"| Pass
  R -->|"권한 · 파일 일치"| Pass
  W -.->|"비정상 상태 발견"| Warn
  N -.->|"트래픽 단절 발견"| Warn
  class Start,N accent
  class Warn warn`,
  diagramCaption:
    "시험 종료 10분 전에는 새 문제를 시작하지 않고 모든 컨텍스트의 워크로드 상태, Service Endpoints, RBAC 권한, 출력 파일을 순서대로 검증합니다.",
  triageTable: [
    {
      symptom: "`Service` `Endpoints`가 `<none>`",
      stage: "네트워크 검증 시",
      command: "kubectl get ep <svc> -n <ns>",
      cause: "`Service` `selector` 라벨 오타 또는 대상 `Pod`가 `Ready` 프로브 미통과 상태",
    },
    {
      symptom: "출력 파일에 `NAME` 헤더·여분 열 혼입",
      stage: "파일 저장 확인 시",
      command: "cat <output-path>",
      cause: "`--no-headers` 또는 `-o jsonpath` 없이 기본 표 출력을 그대로 리다이렉트함",
    },
    {
      symptom: "`apply`는 됐는데 `Pod` `0/1` · `CrashLoop`",
      stage: "최종 상태 감사 시",
      command: "kubectl get pods -A | grep -vE 'Running|Completed'",
      cause: "이미지 오타, `Probe` 실패, `ConfigMap`/`Secret` 키 누락 — `describe`·`logs --previous` 점검",
    },
    {
      symptom: "`RBAC` 적용 후에도 `Forbidden` 발생",
      stage: "권한 검증 시",
      command: "kubectl auth can-i <verb> <res> --as=system:serviceaccount:<ns>:<sa>",
      cause: "`RoleBinding` `subjects.namespace` 누락 또는 `Pod`에 `serviceAccountName` 미지정",
    },
  ],
  coreConcepts: [
    {
      title: "1. '생성했다'와 '동작한다'의 차이 구분하기",
      summary:
        "채점 스크립트는 YAML 존재가 아니라 실제 기동 상태와 기대 동작을 검사합니다.",
      bullets: [
        "`Pod`·`Deployment`: `1/1 Running` 여부와 요청한 `image`·`env`·`volumeMounts` 반영을 `describe`로 봅니다.",
        "`CronJob`·`Job`: `suspend` 설정과 완료된 `Pod` 로그의 기대 출력을 확인합니다.",
        "Helm·Kustomize: `helm list -A`가 `deployed`인지, `apply -k` 하위 리소스까지 정상인지 확인합니다.",
      ],
    },
    {
      title: "2. 이름 · 네임스페이스 · 라벨 3대 오타 방어",
      summary:
        "긴 식별자를 직접 타이핑하지 않는 것만으로 어이없는 감점을 절반 이상 줄입니다.",
      bullets: [
        "지문의 긴 리소스 이름, 네임스페이스, 이미지 태그, 파일 경로는 반드시 복사해 붙여넣습니다.",
        "`Service`·`NetworkPolicy` 셀렉터 라벨은 `kubectl get pods --show-labels -n <ns>`로 실제 값과 대조합니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "final-10min-audit-script",
      title: "마지막 10분 컨텍스트별 일괄 상태 점검 명령 모음",
      description:
        "시험 종료 10분 전 각 컨텍스트를 순회하며 비정상 `Pod`, 미바운드 `PVC`, 비어 있는 `Endpoints`를 찾아내는 명령입니다.",
      language: "bash",
      highlights: [
        {
          token: "kubectl config get-contexts",
          note: "시험 중 전환했던 모든 클러스터 컨텍스트를 빠짐없이 순회할 목록 확보",
        },
        {
          token: "grep -vE 'Running|Completed'",
          note: "`Pending`, `CrashLoopBackOff`, `Error` 등 비정상 상태 `Pod`만 즉시 필터링",
        },
        {
          token: "kubectl get endpoints -A",
          note: "`Service`는 존재하지만 연결된 `Pod`가 없는 `<none>` 엔드포인트 탐지",
        },
      ],
      code: `# 1. 모든 컨텍스트 목록 확인
kubectl config get-contexts

# 2. 현재 컨텍스트에서 Running/Completed가 아닌 비정상 Pod 즉시 필터링
kubectl get pods -A | grep -vE 'Running|Completed'

# 3. PVC 바인딩 상태 및 Service Endpoints 비어있는 항목 확인
kubectl get pvc -A
kubectl get endpoints -A

# 4. 특정 네임스페이스 내 Pod 라벨과 이미지 버전 한 번에 대조
kubectl get pods -n prod -o custom-columns=NAME:.metadata.name,STATUS:.status.phase,IMAGE:.spec.containers[*].image,LABELS:.metadata.labels`,
    },
    {
      id: "verify-service-rbac-and-file",
      title: "네트워크 통신 · RBAC 권한 · 파일 출력 문항 최종 검증 루틴",
      description:
        "`Service`/`NetworkPolicy` 통신 테스트, `ServiceAccount` 권한 검사, 파일 저장 포맷 확인을 한 번에 수행합니다.",
      language: "bash",
      highlights: [
        {
          token: "--rm -it --restart=Never",
          note: "DNS 질의와 HTTP 응답 확인 후 클러스터에 잔여물 없이 자동 삭제되는 검증 `Pod`",
        },
        {
          token: "kubectl auth can-i ... --as=...",
          note: "부여한 `Role`·`RoleBinding`이 의도대로 `yes`/`no`를 반환하는지 즉시 검증",
        },
        {
          token: "ls -lh / cat",
          note: "지정 파일 경로 일치 여부와 헤더(`NAME`)·빈 줄 오염 최종 육안 확인",
        },
      ],
      code: `# 1. 임시 Pod로 Service DNS + HTTP 응답 3초 검증 (종료 시 자동 삭제)
kubectl run net-verify --image=busybox:1.36 --rm -it --restart=Never -n web \\
  -- wget -qO- --timeout=3 http://api-svc.web.svc.cluster.local:8080

# 2. ServiceAccount 권한 부여 결과 검증 (yes/no 확인)
kubectl auth can-i list pods \\
  --as=system:serviceaccount:dev:pod-reader -n dev

# 3. 파일 저장 문항 결과 포맷(--no-headers, 빈 줄/경로) 확인
ls -lh /opt/course/output.txt
cat /opt/course/output.txt`,
    },
  ],
  examTraps: [
    {
      trap: "`Service`를 만든 뒤 `kubectl get svc`만 보고 `Endpoints` 확인 없이 넘어감",
      reason:
        "`Service`는 연결될 `Pod`가 하나도 없어도 정상 생성됩니다. `selector` 오타나 `targetPort` 불일치는 `get svc`만으로 보이지 않습니다.",
      fix: "모든 `Service`·`Ingress` 작업 뒤에는 반드시 `kubectl get ep <svc> -n <ns>`와 임시 `busybox` 통신 테스트를 붙이세요.",
    },
    {
      trap: "`kubectl get pods ... > out.txt`로 저장할 때 헤더(`NAME`)가 들어가거나 열이 섞임",
      reason:
        "특정 값이나 이름 목록만 파일에 적으라는 문항에서 기본 표 헤더가 포함되면 자동 채점 파싱이 실패할 수 있습니다.",
      fix: "`-o jsonpath=...`나 `-o custom-columns=NAME:.metadata.name --no-headers`를 쓰고, `cat out.txt`로 최종 내용을 눈으로 확인하세요.",
    },
    {
      trap: "시험 종료 2분 전에 Flag 문제를 고치려다 리소스를 `delete`한 채 타임오버됨",
      reason:
        "이미 일부 조건이 맞던 리소스를 종료 직전에 지웠다가 재생성에 실패하면 받을 수 있던 부분 점수까지 잃게 됩니다.",
      fix: "종료 3~5분 전에는 파괴적 삭제(`delete`)를 피하고, 이미 푼 리소스가 정상 `Running`/`Bound` 상태인지 지키는 데 집중하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl apply` 후 `1/1 Running`과 `rollout status`까지 확인해야 작업 완료임을 기억한다.",
    "`Service`/`Ingress`/`NetworkPolicy` 문항은 `kubectl get ep`와 임시 `busybox` 실통신 테스트로 검증한다.",
    "`RBAC` 문항은 `kubectl auth can-i ... --as=system:serviceaccount:<ns>:<sa>`로 `yes`/`no`를 확인한다.",
    "파일 출력 문항은 `--no-headers`와 `jsonpath` 적용 후 `cat`으로 실제 경로와 포맷을 확인한다.",
    "마지막 10분에는 전체 컨텍스트를 순회하며 비정상 상태(`Pending`, `CrashLoopBackOff`, `Error`)가 없는지 전수 점검한다.",
  ],
  officialDocs: [
    {
      label: "kubectl Quick Reference (JSONPath & Custom Columns)",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
    },
    {
      label: "Tasks — Debug Services",
      url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/",
    },
    {
      label: "Reference — Checking API Access (kubectl auth can-i)",
      url: "https://kubernetes.io/docs/reference/access-authn-authz/authorization/#checking-api-access",
    },
    {
      label: "Tasks — Debug Running Pods",
      url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/",
    },
  ],
};
