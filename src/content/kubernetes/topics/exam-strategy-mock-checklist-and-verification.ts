import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "exam-strategy-mock-checklist-and-verification",
  sectionId: "exam-strategy",
  title: "모의 실전 시나리오 점검과 제출 전 리소스 검증 루틴",
  subtitle:
    "오타·네임스페이스 누락·Endpoints 비어있음·파일 저장 실패로 인한 억울한 감점을 막는 마지막 10분 전수 검증 체크리스트",
  updatedAt: "2026-12-22",
  estimatedMinutes: 8,
  preWatchSummary:
    "CKAD 시험에서 58~64%로 아쉽게 떨어지는 가장 흔한 원인은 개념 부족이 아니라 **'다 푼 줄 알았던 문항에서의 사소한 감점'**입니다. YAML을 `apply`만 해두고 Pod가 `CrashLoopBackOff`나 `Pending`에 빠진 것을 못 보고 넘어가거나, Service의 `selector` 오타로 Endpoints가 비어 있거나, 문제에서 요구한 출력 파일 경로에 빈 파일/잘못된 포맷이 저장된 경우입니다. 마지막 10분 동안은 새 문제를 무리하게 시작하기보다 컨텍스트별로 **실행 상태 · 네트워크 연결 · 파일 결과물 · 권한** 4가지를 기계적으로 전수 점검해 확실한 점수를 100% 굳혀야 합니다.",
  deepDiveConcepts: [
    {
      id: "workload-ready-and-status-verification",
      term: "워크로드 기동 상태(`Running` · `Ready` · `Completed`) 최종 검증",
      englishTerm: "Post-Apply Verification · Pod Readiness & Job Completion",
      oneLineDef:
        "`kubectl apply -f`가 `created`를 출력했다는 것은 API 서버가 YAML 문법을 수락했다는 뜻일 뿐, 실제 컨테이너가 정상 기동(`1/1 Running`)했다는 보장이 아닙니다.",
      whyItExists:
        "문법이 멀쩡한 YAML도 이미지 태그 오타(`ImagePullBackOff`), ConfigMap 키 누락(`CreateContainerConfigError`), ReadinessProbe 경로 오류(`0/1 Running`), 리소스 부족(`Pending`)으로 인해 실제 런타임에서는 실패할 수 있기 때문입니다.",
      howItWorks: [
        "전수 상태 스캔 (`kubectl get all -A` 또는 컨텍스트별 주요 네임스페이스 조회): 마지막 10분에 각 컨텍스트를 순회하며 자신이 건드린 네임스페이스의 모든 Pod가 `Running`(또는 Job은 `Completed`)이고 `READY`가 `1/1` 이상인지 확인합니다.",
        "Deployment 롤아웃 완료 확인: 이미지 업데이트나 환경변수 패치를 적용한 Deployment는 `kubectl rollout status deploy/<name> -n <ns>`가 성공 메시지로 끝났는지, 구 ReplicaSet Pod가 종료 중 오류에 걸리지 않았는지 점검합니다.",
        "Job / CronJob 실행 검증: CronJob을 만들고 '수동으로 1회 실행해 테스트하라'는 조건이 흔히 붙습니다. 이때 `kubectl create job --from=cronjob/<cj> <job-name> -n <ns>`를 빠뜨리거나 생성된 Job Pod가 `Completed`가 됐는지 확인하지 않으면 감점됩니다.",
        "Restart 횟수 확인: `STATUS`가 잠시 `Running`이더라도 `RESTARTS`가 계속 올라가고 있다면 LivenessProbe나 앱 명령어가 실패 중이므로 `describe` / `logs --previous`로 즉시 원인을 확인합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl get pods -A",
          role: "클러스터 내 비정상 상태(`Pending`, `CrashLoopBackOff`, `Error`, `0/1`) 일괄 스캔",
          example: "kubectl get pods -A | grep -vE 'Running|Completed'",
        },
        {
          name: "kubectl rollout status",
          role: "Deployment 업데이트가 모든 새 Pod Ready까지 완료됐는지 확인",
          example: "kubectl rollout status deploy/web -n prod --timeout=30s",
        },
        {
          name: "kubectl create job --from=cronjob/...",
          role: "CronJob 스케줄을 기다리지 않고 즉시 1회 테스트 Job 생성",
          example: "kubectl create job test-cj --from=cronjob/nightly -n batch",
        },
      ],
      mentalModel:
        "`kubectl apply`는 '택배 주문 접수'이고, `kubectl get pods`에서 `1/1 Running`과 `rollout status`를 확인하는 것은 '문 앞 배송 완료 사진 확인'입니다. 접수 화면만 보고 창을 닫으면 안 됩니다.",
    },
    {
      id: "service-endpoints-and-network-verification",
      term: "Service Endpoints · DNS · NetworkPolicy 실통신 검증",
      englishTerm: "EndpointSlice Verification · Ephemeral Net-Test",
      oneLineDef:
        "네트워킹 문항(Service, Ingress, NetworkPolicy)은 YAML 적용 후 반드시 `kubectl get endpoints`가 비어 있지 않은지 확인하고, 임시 busybox Pod로 실제 `wget`/`nc` 통신이 성공/차단되는지 테스트해야 합니다.",
      whyItExists:
        "Service는 `selector` 라벨이 단 한 글자만 틀려도 에러 없이 정상 생성되지만, `Endpoints`가 `<none>`으로 비어 있어 트래픽이 전혀 전달되지 않습니다. NetworkPolicy 역시 YAML 대시(`-`) 하나 차이로 AND/OR 조건이 뒤바뀌어 의도와 반대로 동작하기 쉽습니다.",
      howItWorks: [
        "1단계 — Endpoints 존재 확인: `kubectl get endpoints <svc> -n <ns>`(또는 `kubectl get endpointslices -l kubernetes.io/service-name=<svc>`)를 쳐서 `<pod-ip>:<targetPort>`가 찍히는지 확인합니다. `<none>`이면 Service `selector`와 Pod `metadata.labels` 불일치입니다.",
        "2단계 — `targetPort` 일치 확인: Service의 `targetPort`가 실제 Pod 컨테이너 `containerPort`(또는 프로세스가 리슨 중인 포트)와 일치하는지 `kubectl describe svc <svc>`로 확인합니다.",
        "3단계 — 임시 Pod 실통신 테스트: `kubectl run tmp-check --image=busybox:1.36 --rm -it --restart=Never -n <ns> -- wget -qO- --timeout=3 http://<svc>:<port>`로 ClusterIP/CoreDNS 해석과 실제 HTTP 응답을 검증합니다.",
        "4단계 — NetworkPolicy 허용/차단 양방향 테스트: 정책이 의도한 '허용 대상 Pod(라벨 매칭)'에서는 접속이 성공하고, '차단 대상 Pod(라벨 미매칭)'에서는 타임아웃으로 차단되는지 두 번 확인합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "kubectl get endpoints <svc>",
          role: "Service가 실제로 연결한 Ready 상태 Pod IP:Port 목록 즉시 확인",
          example: "kubectl get ep -n web",
        },
        {
          name: "임시 busybox 검증 Pod",
          role: "종료 즉시 자동 삭제(`--rm`)되며 DNS·HTTP·TCP 연결 검증",
          example: "k run tmp --image=busybox --rm -it --restart=Never -- wget -qO- --timeout=2 http://svc",
        },
        {
          name: "nc -zv <host> <port> -w 2",
          role: "HTTP가 아닌 DB/TCP 포트나 NetworkPolicy 차단 여부 빠른 확인",
          example: "nc -zv db-svc.data.svc.cluster.local 5432 -w 2",
        },
      ],
      mentalModel:
        "Service는 '전화번호부 항목', Endpoints는 '실제 연결된 내선 번호'입니다. 번호부 등록만 보지 말고 직접 수화기(`busybox wget/nc`)를 들어 통화음까지 확인해야 감점이 없습니다.",
    },
    {
      id: "file-outputs-rbac-and-final-10min-audit",
      term: "파일 출력 결과물 · RBAC(`auth can-i`) · 마지막 10분 전수 감사",
      englishTerm: "Artifact Path Audit · Permission & Final 10-Minute Routine",
      oneLineDef:
        "문항이 요구한 파일 경로(`/opt/...`), JSONPath/로그 추출 포맷, ServiceAccount/RBAC 권한(`auth can-i`), 컨텍스트별 최종 상태를 마지막 10분에 일괄 감사(Audit)합니다.",
      whyItExists:
        "CKAD에는 클러스터에 리소스를 만드는 문제뿐 아니라 '특정 Pod 로그의 에러 줄을 `/opt/logs.txt`에 저장하라'거나 '가장 CPU를 많이 쓰는 Pod 이름을 파일에 적으라', '특정 SA에 권한을 부여하라'는 문제가 포함되며, 경로·공백·개행·권한 검증 누락이 잦습니다.",
      howItWorks: [
        "파일 출력 문항 재검증 (`cat`, `wc -l`): 파일 경로 오타, 파일 비어 있음(리다이렉션 실패), 헤더 줄(`NAME`) 포함 여부(예: `-o custom-columns=... --no-headers` 또는 `-o jsonpath=...`)를 `cat <file>`로 직접 읽어 확인합니다.",
        "RBAC 권한 사후 검증: Role/ClusterRole/Binding 생성 후에는 `kubectl auth can-i <verb> <resource> --as=system:serviceaccount:<ns>:<sa> -n <ns>`가 문제 의도대로 `yes` / `no`를 반환하는지 검증합니다.",
        "PVC Bound 및 Pod 마운트 확인: 스토리지 문항은 `kubectl get pvc -n <ns>`가 `Pending`이 아닌 `Bound` 상태인지, Pod가 해당 볼륨 경로에 실제 쓰기/읽기가 가능한지 확인합니다.",
        "컨텍스트 전수 순회 루틴: `kubectl config get-contexts -o name`으로 모든 컨텍스트를 훑으면서 `kubectl --context=<ctx> get pods,deploy,svc,ing,netpol,pvc -A`로 전체 그림을 마지막 한 번 점검합니다.",
      ],
      comparison: {
        title: "마지막 10분 전수 검증 우선순위 체크 매트릭스",
        headers: ["점검 영역", "핵심 확인 명령", "합격 기준(Pass Condition)"],
        rows: [
          [
            "워크로드 & 스토리지",
            "`kubectl get po,deploy,job,pvc -A`",
            "생성/수정한 Pod `Running`, Job `Completed`, PVC `Bound`",
          ],
          [
            "네트워크 & 서비스",
            "`kubectl get svc,ep,ing,netpol -n <ns>`",
            "Service Endpoints `<none>` 아님, 임시 Pod 통신 성공",
          ],
          [
            "보안 & RBAC",
            "`kubectl auth can-i ... --as=system:serviceaccount:...`",
            "허용 권한 `yes`, 제한 대상 `no` 확인",
          ],
          [
            "파일 저장 결과물",
            "`ls -la <path>` & `cat <path>`",
            "지정된 정확한 경로에 빈 파일/헤더 오염 없이 값 존재",
          ],
        ],
      },
      mentalModel:
        "개발자의 코드 제출 전 `git diff && npm test`와 같습니다. 마지막 10분은 새로운 기능을 무리하게 짜는 시간이 아니라, 내가 작성한 모든 답안지에 채점 테스트 스위트를 한 번 돌리는 마감 검수 시간입니다.",
    },
  ],
  architectureDiagram: `  [마지막 10분 (01:50 ~ 02:00) 마감 전수 검증 파이프라인]

   for ctx in (k8s-c1, k8s-c2, ...):
      |
      +--> [1] 워크로드 상태 스캔 : get po,deploy,job,pvc -A (Running / Bound / Completed?)
      |
      +--> [2] 네트워크 연결 검증 : get ep -n <ns> (Endpoints 비어있지 않음?) + busybox wget/nc
      |
      +--> [3] 권한(RBAC) 검증    : auth can-i <verb> <res> --as=system:serviceaccount:...
      |
      +--> [4] 출력 파일 검증     : cat /path/to/output.txt (정확한 경로 · 포맷 · 비어있지 않음?)`,
  coreConcepts: [
    {
      title: "1. '생성했다'와 '동작한다'의 차이 구분하기",
      summary:
        "채점 스크립트는 단순히 리소스 YAML이 존재하는지뿐만 아니라 실제로 기대한 상태와 동작을 수행하는지 검사합니다.",
      bullets: [
        "Pod/Deployment: `1/1 Running`인지, 요청된 `image`, `env`, `volumeMounts`, `resources`, `securityContext`가 반영됐는지 `describe`로 확인.",
        "CronJob/Job: `suspend`가 의도대로 설정됐는지, 완료된 Pod 로그에 기대한 출력이 남았는지 확인.",
        "Helm/Kustomize: `helm list -A`에서 `deployed` 상태인지, `kubectl apply -k` 후 실제 파생 리소스까지 정상 떴는지 확인.",
      ],
    },
    {
      title: "2. 리소스 이름 · 네임스페이스 · 라벨 3대 오타 방어",
      summary:
        "지문에 적힌 문자열을 손으로 타이핑하지 말고 마우스로 정확히 복사하거나 쉘 변수에 담아 재사용하세요.",
      bullets: [
        "문항 지문의 긴 Pod 이름, 네임스페이스, 이미지 경로, 파일 경로는 직접 치지 말고 복사해 오타를 원천 차단합니다.",
        "Service/NetworkPolicy/Deployment 셀렉터 라벨(`app: web-v2` vs `app: webv2`)은 `kubectl get pods --show-labels -n <ns>`로 실제 라벨을 눈으로 대조하세요.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "final-10min-audit-script",
      title: "마지막 10분 컨텍스트별 일괄 상태 점검 명령 모음",
      description:
        "시험 종료 10분 전, 각 컨텍스트를 순회하며 비정상 Pod, 미바운드 PVC, 비어 있는 Endpoints를 한눈에 찾아내는 검증 명령입니다.",
      language: "bash",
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
        "Service/NetworkPolicy 통신 테스트, ServiceAccount 권한 검사, 그리고 JSONPath 파일 저장 결과 확인을 한 번에 수행합니다.",
      language: "bash",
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
      trap: "Service를 만든 뒤 `kubectl get svc`만 보고 `Endpoints` 확인 없이 다음 문제로 넘어감",
      reason:
        "Service는 매칭되는 Pod가 하나도 없어도 정상 생성되므로 `selector` 오타나 `targetPort` 불일치를 `get svc`만으로는 발견할 수 없습니다.",
      fix: "모든 Service·Ingress 문항 뒤에는 반드시 `kubectl get ep <svc> -n <ns>`와 임시 `busybox` `wget` 테스트를 붙이세요.",
    },
    {
      trap: "`kubectl get pods ... > out.txt`로 목록을 저장할 때 헤더(`NAME`)가 포함되거나 불필요한 열이 섞임",
      reason:
        "파일에 Pod 이름 목록이나 특정 값만 저장하라는 문항에서 기본 테이블 헤더가 포함되면 자동 채점 파싱이 실패할 수 있습니다.",
      fix: "`-o jsonpath=...` 또는 `-o custom-columns=NAME:.metadata.name --no-headers`를 쓰고, 마지막에 `cat out.txt`로 출력 형태를 직접 확인하세요.",
    },
    {
      trap: "시험 종료 2분 전에 Flag 걸어둔 문제 YAML을 수정하다가 문법 오류 상태로 `apply` 또는 삭제한 채 타임오버됨",
      reason:
        "정상 동작하던 리소스를 종료 직전에 급히 삭제하고 재생성하다 실패하면 기존에 받을 수 있던 부분 점수까지 잃을 수 있습니다.",
      fix: "종료 3~5분 전에는 파괴적 삭제(`delete`)를 피하고, 이미 푼 문제들이 정상 `Running`/`Bound` 상태인지 검증·유지하는 데 집중하세요.",
    },
  ],
  watchChecklist: [
    "`kubectl apply` 후 `1/1 Running`과 `rollout status`까지 확인해야 작업 완료임을 기억한다.",
    "Service/Ingress/NetworkPolicy 문항은 `kubectl get ep`와 임시 `busybox` 실통신 테스트로 검증한다.",
    "RBAC 문항은 `kubectl auth can-i ... --as=system:serviceaccount:<ns>:<sa>`로 `yes`/`no`를 확인한다.",
    "파일 출력 문항은 `--no-headers` / `jsonpath` 적용 후 `cat`으로 실제 저장된 경로와 내용을 눈으로 검증한다.",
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
