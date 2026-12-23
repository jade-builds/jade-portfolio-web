import type { K8sTopicDetail } from "../types";

export const topic: K8sTopicDetail = {
  slug: "pod-design-jobs-and-cronjobs",
  sectionId: "pod-design",
  title: "Job(completions/parallelism/backoffLimit) · CronJob 스케줄링",
  subtitle:
    "유한 배치 작업의 완료·병렬성·재시도·타임아웃 제어와 CronJob 주기 스케줄·동시성 정책·히스토리 관리",
  updatedAt: "2026-12-22",
  estimatedMinutes: 11,
  preWatchSummary:
    "`Deployment`는 죽은 컨테이너를 끝없이 다시 살리는 상시 서비스용 컨트롤러입니다. 반면 DB 마이그레이션이나 백업처럼 **작업이 끝나면 `Completed` 상태로 멈춰야 하는 배치 작업**에는 `Job`과 `CronJob`을 씁니다. `Job`에서는 `restartPolicy`로 절대 `Always`를 쓸 수 없으며(`Never` 또는 `OnFailure`만 가능), `completions`, `parallelism`, `backoffLimit`, `activeDeadlineSeconds`로 완료 조건과 안전장치를 잡습니다. `CronJob`은 여기에 5필드 cron 스케줄과 `concurrencyPolicy`가 더해집니다.",
  summaryPoints: [
    {
      label: "완료·재시도",
      text: "`Job`은 `completions`·`parallelism`으로 완료 수와 동시성을 정하며, `restartPolicy`는 `Never` 또는 `OnFailure`만 허용됩니다.",
    },
    {
      label: "안전장치",
      text: "`backoffLimit`(기본 6), `activeDeadlineSeconds`, `ttlSecondsAfterFinished`로 실패 반복·타임아웃·잔여 객체 누적을 막습니다.",
    },
    {
      label: "CronJob·실전",
      text: "`CronJob`은 `concurrencyPolicy`(`Allow`/`Forbid`/`Replace`)와 히스토리 제한(`3`/`1`)을 가지며 `--from=cronjob`으로 즉시 테스트합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "job-completion-and-parallelism",
      term: "Job의 `completions`, `parallelism`, `restartPolicy` 동작 원리",
      englishTerm: "Kubernetes Job Execution & Pod Restart Policy",
      oneLineDef:
        "`completions`는 성공(`exit 0`)해야 할 총 `Pod` 수, `parallelism`은 동시 실행 한도이며, `Job`의 `restartPolicy`는 `Never`나 `OnFailure`만 허용됩니다.",
      whyItExists:
        "`Deployment`처럼 `restartPolicy: Always`를 쓰면 배치 작업이 성공(`exit 0`) 뒤에도 무한 재실행됩니다. 또한 순차 반복이나 병렬 워커 처리에 맞춰 완료 수와 동시성을 제한할 수 있어야 합니다.",
      howItWorks: [
        "병렬 상한 실행 (Job Controller): `Job`이 `parallelism` 개수만큼 `Pod`를 동시에 띄워 작업을 시작합니다.",
        "성공 누적 카운트 (Job Controller): `Pod` 하나가 `exit 0`으로 끝나면 다음 `Pod`를 띄워 `completions` 횟수를 채웁니다.",
        "실패 재시도 분기 (kubelet · Job Controller): `OnFailure`는 같은 `Pod` 내 컨테이너를, `Never`는 실패 `Pod`를 남긴 채 새 `Pod`를 띄웁니다.",
        "완료 전환 (Job Controller): 목표 성공 횟수에 도달하면 `Job`이 `Complete` 상태가 되어 더 이상 `Pod`를 만들지 않습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.completions",
          role: "`Job` 완료로 인정되기 위해 성공(`exit 0`)해야 하는 총 `Pod` 수(기본 `1`)입니다.",
          example: "completions: 5",
        },
        {
          name: "spec.parallelism",
          role: "동시에 실행될 수 있는 최대 `Pod` 수입니다(`0`을 주면 일시 중지합니다).",
          example: "parallelism: 2",
        },
        {
          name: "spec.template.spec.restartPolicy",
          role: "`Never`(새 `Pod` 생성, 로그 보존) 또는 `OnFailure`(같은 `Pod` 내 재시작)만 유효합니다.",
          example: "restartPolicy: Never",
        },
        {
          name: "spec.completionMode",
          role: "`NonIndexed`(기본) 또는 `0..completions-1` 인덱스를 부여하는 `Indexed`를 고릅니다.",
          example: "completionMode: Indexed",
        },
      ],
      mentalModel:
        "`completions`는 배달할 상자 수, `parallelism`은 동시 투입 기사 수입니다. `Never`는 실패 기록지를 남기고 새 기사를 내보내는 방식, `OnFailure`는 같은 기사가 재시도하는 방식입니다.",
    },
    {
      id: "job-failure-backoff-and-ttl",
      term: "Job 안전장치: `backoffLimit`, `activeDeadlineSeconds`, `ttlSecondsAfterFinished`",
      englishTerm: "Job Failure Limits, Deadlines & TTL Cleanup",
      oneLineDef:
        "`backoffLimit`은 최대 실패 횟수(기본 `6`), `activeDeadlineSeconds`는 전체 시간 제한(초), `ttlSecondsAfterFinished`는 종료 후 자동 삭제 대기 시간입니다.",
      whyItExists:
        "잘못된 `Job`을 무한 재시도하게 두면 실패 `Pod`가 수백 개 쌓여 노드 자원과 `etcd`를 고갈시킵니다. 재시도 상한, 전체 타임아웃, 종료 후 자동 삭제 기준이 없으면 클러스터가 오염됩니다.",
      howItWorks: [
        "지수 백오프 재시도 (Job Controller): 실패 시 10초→20초→40초(최대 6분) 간격으로 재시도하다 `backoffLimit`에 닿으면 중단합니다.",
        "데드라인 강제 종료 (Job Controller): `activeDeadlineSeconds`를 넘기면 횟수가 남아도 실행 중인 `Pod`를 모두 끄고 `Failed` 처리합니다.",
        "TTL 자동 청소 (TTL-after-finished): `Complete`나 `Failed` 후 `ttlSecondsAfterFinished`가 지나면 `Job`과 하위 `Pod`를 자동 삭제합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.backoffLimit",
          role: "`Job`을 실패로 확정하기 전까지 허용할 최대 실패 횟수(기본 `6`)입니다.",
          example: "backoffLimit: 3",
        },
        {
          name: "spec.activeDeadlineSeconds",
          role: "`Job` 전체가 돌 수 있는 최대 시간(초)으로 초과 시 강제 종료합니다.",
          example: "activeDeadlineSeconds: 60",
        },
        {
          name: "spec.ttlSecondsAfterFinished",
          role: "`Job` 종료 후 자동 삭제까지 유지할 시간(초)을 정합니다.",
          example: "ttlSecondsAfterFinished: 300",
        },
      ],
      mentalModel:
        "`backoffLimit`은 삼진아웃 규칙, `activeDeadlineSeconds`는 경기 종료 휘슬, `ttlSecondsAfterFinished`는 경기 뒤 경기장을 치우는 청소부입니다.",
    },
    {
      id: "cronjob-schedule-and-concurrency",
      term: "CronJob 스케줄, `concurrencyPolicy`, `startingDeadlineSeconds`",
      englishTerm: "CronJob Scheduling & Concurrency Control",
      oneLineDef:
        "`CronJob`은 `batch/v1` 리소스로, 5필드 cron 식에 따라 `Job`을 주기적으로 만들며 실행 겹침 처리를 `concurrencyPolicy`로 제어합니다.",
      whyItExists:
        "1분 주기 배치가 90초 걸리면 이전 `Job`과 실행이 겹쳐 데이터가 꼬이거나 `Pod`가 폭증합니다. 겹침 처리 정책과 지연 허용 한계를 정하지 않으면 장애 복구 직후 밀린 배치가 한꺼번에 터집니다.",
      howItWorks: [
        "스케줄 평가 (CronJob Controller): 컨트롤러가 `spec.schedule`(기본 UTC, `timeZone` 지정 가능)에 맞춰 주기마다 `Job` 생성을 확인합니다.",
        "동시성 제어 (CronJob Controller): 이전 `Job`이 남아 있으면 `concurrencyPolicy`(`Allow`/`Forbid`/`Replace`)에 따라 겹침을 처리합니다.",
        "지연 허용 판정 (CronJob Controller): 정각을 놓친 경우 `startingDeadlineSeconds` 내라면 따라잡되 100회 이상 누락 시 중단합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.schedule",
          role: "표준 5필드 Cron 표현식 또는 `@hourly`, `@daily`, `@weekly` 매크로입니다.",
          example: 'schedule: "*/5 * * * *"',
        },
        {
          name: "spec.concurrencyPolicy",
          role: "이전 `Job`이 안 끝났을 때의 동시 실행 정책(`Allow` | `Forbid` | `Replace`)입니다.",
          example: "concurrencyPolicy: Forbid",
        },
        {
          name: "spec.startingDeadlineSeconds",
          role: "예정 시각을 놓쳤을 때 늦게라도 `Job`을 시작할 수 있는 허용 지연 시간(초)입니다.",
          example: "startingDeadlineSeconds: 200",
        },
        {
          name: "spec.timeZone",
          role: "스케줄 평가 기준 시간대(IANA Time Zone)를 지정합니다.",
          example: 'timeZone: "Asia/Seoul"',
        },
      ],
      mentalModel:
        "매시 정각 셔틀버스에서 앞차가 안 돌아왔을 때 `Allow`는 예비차 추가, `Forbid`는 결행, `Replace`는 앞차를 회수하고 새 차를 내보내는 규칙입니다.",
    },
    {
      id: "cronjob-history-and-suspend",
      term: "CronJob 히스토리 제한(`*HistoryLimit`), 일시정지, 수동 즉시 실행",
      englishTerm: "CronJob History Limits, Suspend & Manual Trigger",
      oneLineDef:
        "`CronJob`은 과거 `Job` 보관 개수를 성공 `3`개·실패 `1`개로 자동 제한하며, `--from=cronjob/...`으로 기다리지 않고 즉시 1회 테스트할 수 있습니다.",
      whyItExists:
        "주기적으로 도는 `CronJob`의 완료 기록을 제한하지 않으면 네임스페이스에 종료 `Pod`가 수천 개 쌓입니다. 또한 정각까지 기다리지 않고 즉시 1회 테스트하거나 임시 중단할 제어 수단이 필요합니다.",
      howItWorks: [
        "히스토리 제한 (CronJob Controller): 실행이 쌓이면 `successfulJobsHistoryLimit`(기본 3)과 `failedJobsHistoryLimit`(기본 1) 초과분을 지웁니다.",
        "일시 중지 (CronJob Spec): `spec.suspend: true`로 바꾸면 실행 중인 `Job`은 유지한 채 다음 스케줄 생성만 멈춥니다.",
        "수동 즉시 트리거 (kubectl): `kubectl create job --from=cronjob/<name>`을 치면 `jobTemplate`으로 즉시 1회 실행합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.successfulJobsHistoryLimit",
          role: "보관할 최근 성공 `Job` 개수(기본 `3`)를 정합니다.",
          example: "successfulJobsHistoryLimit: 3",
        },
        {
          name: "spec.failedJobsHistoryLimit",
          role: "보관할 최근 실패 `Job` 개수(기본 `1`)를 정합니다.",
          example: "failedJobsHistoryLimit: 1",
        },
        {
          name: "spec.suspend",
          role: "`true`로 두면 앞으로의 스케줄 생성을 일시 중단합니다(기본 `false`).",
          example: "suspend: false",
        },
        {
          name: "kubectl create job --from=cronjob/<name>",
          role: "`CronJob` 템플릿으로 지금 바로 1회성 `Job`을 생성합니다.",
          example: "kubectl create job test-now --from=cronjob/nightly-backup",
        },
      ],
      mentalModel:
        "최근 성공 영수증 3장과 실패 영수증 1장만 남기고 파쇄하는 서랍이 `*HistoryLimit`, 예약 타이머 없이 지금 누르는 테스트 버튼이 `--from=cronjob`입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  Cron["CronJob<br/>schedule · concurrencyPolicy"] -->|"주기마다 생성"| Job["Job<br/>completions 4 · parallelism 2"]
  Job --> Pod1["Pod #1 실행<br/>exit 0 성공"]
  Job --> Pod2["Pod #2 실행<br/>exit 1 실패"]
  Pod2 -->|"restartPolicy: Never"| NewPod["새 Pod 생성<br/>실패 기록 보존"]
  Pod2 -->|"restartPolicy: OnFailure"| SamePod["같은 Pod 내 재시작<br/>RESTARTS 증가"]
  Job -->|"backoffLimit · deadline 초과"| Failed["Job Failed 상태<br/>강제 종료"]
  class Cron,Job accent
  class Pod2,Failed warn`,
  diagramCaption:
    "CronJob이 주기적으로 Job을 만들고, Job은 completions·parallelism·restartPolicy·backoffLimit 규칙에 따라 Pod를 실행하고 종료합니다.",
  triageTable: [
    {
      symptom: "`BackoffLimitExceeded`",
      stage: "`Job` 실패 중단",
      command: "kubectl describe job <name> && kubectl logs job/<name>",
      cause: "종료 코드 `0` 미반환 반복이 `backoffLimit`(기본 6)에 도달",
    },
    {
      symptom: "`DeadlineExceeded`",
      stage: "실행 시간 초과",
      command: "kubectl describe job <name>",
      cause: "`activeDeadlineSeconds` 초과로 실행 중 `Pod` 강제 종료 및 `Failed` 전환",
    },
    {
      symptom: "`CronJob` 신규 `Job` 미생성",
      stage: "스케줄 정각 경과",
      command: "kubectl describe cronjob <name>",
      cause: "`suspend: true`, `Forbid` 중 이전 `Job` 잔류, 또는 `startingDeadlineSeconds` 100회 누락",
    },
    {
      symptom: "`restartPolicy: Always` 거부",
      stage: "`Job` 매니페스트 적용",
      command: "kubectl create job <n> --image=... --dry-run=client -o yaml",
      cause: "`Job`/`CronJob`은 유한 작업 보장을 위해 `Never` 또는 `OnFailure`만 허용",
    },
  ],
  coreConcepts: [
    {
      title: "1. --dry-run=client로 Job · CronJob YAML 10초 생성",
      summary:
        "`CronJob`은 `spec.jobTemplate.spec.template.spec` 2단 중첩이라 명령형으로 뼈대를 먼저 뽑는 편이 안전합니다.",
      bullets: [
        "`kubectl create job j1 --image=busybox:1.36 --dry-run=client -o yaml -- /bin/sh -c 'echo ok'`로 `restartPolicy: Never`가 들어간 초안을 뽑습니다.",
        "`kubectl create cronjob cj1 --image=busybox:1.36 --schedule='*/5 * * * *' --dry-run=client -o yaml -- date`에 `concurrencyPolicy` 등만 덧붙입니다.",
      ],
    },
    {
      title: "2. CronJob이 신규 Job을 안 만들 때 3단 점검",
      summary:
        "예정 시각이 지나도 `Pod`가 0개라면 아래 세 지점 중 하나에 걸려 있습니다.",
      bullets: [
        "`spec.suspend: true`가 켜져 있거나 `concurrencyPolicy: Forbid` 상태에서 이전 `Job`이 미종료로 남아 있는지 확인합니다.",
        "`startingDeadlineSeconds`가 너무 짧아 100회 누락 판정에 걸렸는지 `kubectl describe cronjob` Events를 봅니다.",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "job-dry-run-and-manifest",
      title: "completions · parallelism · backoffLimit · deadline을 포함한 Job YAML",
      description:
        "총 4회 성공이 필요하고 최대 2개씩 병렬 실행되며, 실패 한도 3회와 전체 제한 120초가 걸린 `Job` 예제입니다.",
      language: "yaml",
      highlights: [
        {
          token: "completions: 4 / parallelism: 2",
          note: "2개씩 동시 실행해 총 4개 `Pod`가 `exit 0` 성공해야 완료",
        },
        {
          token: "backoffLimit: 3",
          note: "최대 3회 실패 시 지수 백오프 재시도를 멈추고 `Failed` 처리",
        },
        {
          token: "activeDeadlineSeconds: 120",
          note: "전체 실행 시간이 120초를 넘기면 강제 종료",
        },
        {
          token: "restartPolicy: Never",
          note: "`Job`에서 실패 로그를 남기며 새 `Pod`로 재시도하는 필수 정책",
        },
      ],
      code: `apiVersion: batch/v1
kind: Job
metadata:
  name: batch-worker
spec:
  completions: 4
  parallelism: 2
  backoffLimit: 3
  activeDeadlineSeconds: 120
  ttlSecondsAfterFinished: 600
  template:
    spec:
      restartPolicy: Never
      containers:
        - name: worker
          image: busybox:1.36
          command: ["/bin/sh", "-c", "echo processing && sleep 5"]`,
    },
    {
      id: "cronjob-create-and-manual-run",
      title: "CronJob 생성, 동시성 제어 및 수동 즉시 테스트",
      description:
        "`kubectl create cronjob`으로 뼈대를 만든 뒤, 스케줄을 기다리지 않고 `--from=cronjob`으로 바로 검증하는 흐름입니다.",
      language: "bash",
      highlights: [
        {
          token: '--schedule="*/10 * * * *"',
          note: "5필드 cron 식을 따옴표로 감싸 `jobTemplate` 중첩 YAML 자동 생성",
        },
        {
          token: "--from=cronjob/log-cleanup",
          note: "정각을 기다리지 않고 `CronJob` 템플릿 그대로 즉시 1회 `Job` 실행",
        },
        {
          token: "kubectl logs job/manual-cleanup-test",
          note: "`Job` 이름으로 완료된 `Pod`의 로그 바로 조회",
        },
      ],
      code: `# 1. CronJob 매니페스트 빠르게 생성 (--schedule 작은따옴표 주의)
kubectl create cronjob log-cleanup \\
  --image=busybox:1.36 \\
  --schedule="*/10 * * * *" \\
  --dry-run=client -o yaml -- /bin/sh -c "echo cleanup done" > cronjob.yaml

# (필요 시 cronjob.yaml에 spec.concurrencyPolicy: Forbid, successfulJobsHistoryLimit: 2 추가)
kubectl apply -f cronjob.yaml

# 2. 스케줄 정각까지 기다리지 않고 CronJob 템플릿 그대로 즉시 1회 실행 테스트
kubectl create job manual-cleanup-test --from=cronjob/log-cleanup

# 3. Job 상태 및 완료된 Pod 로그 확인
kubectl get jobs,pods
kubectl logs job/manual-cleanup-test`,
    },
  ],
  examTraps: [
    {
      trap: "`Job`/`CronJob`의 `Pod` 템플릿에 `restartPolicy: Always`를 쓰거나 생략해 적용 실패",
      reason:
        "`Pod` 기본값은 `Always`이지만 유한 작업을 보장해야 하는 `Job`과 `CronJob`은 `Never` 또는 `OnFailure`만 허용합니다.",
      fix: "YAML을 직접 쓸 때는 `spec.template.spec.restartPolicy: Never`를 꼭 적으세요(`kubectl create job`은 자동 추가).",
    },
    {
      trap: "`CronJob`을 고치려다 `spec.jobTemplate` 계층을 빼먹고 `spec.template`에 `containers`를 작성",
      reason:
        "`CronJob`은 `Job`을 만드는 리소스이므로 `spec.jobTemplate.spec.template.spec.containers`의 2단 구조를 가집니다.",
      fix: "중첩 구조를 외워 치지 말고 `kubectl create cronjob ... --dry-run=client -o yaml`로 뼈대를 먼저 뽑아 수정하세요.",
    },
    {
      trap: "`Job` 완료 후 정리하려고 `kubectl delete pod`만 지워 `Job` 객체가 남거나 재실행됨",
      reason:
        "`Pod`만 지우면 `Job` 컨트롤러가 개입하거나 빈 `Job`이 남습니다. `Job`을 지워야 하위 `Pod`도 함께 지워집니다.",
      fix: "배치 정리는 항상 `kubectl delete job <job-name>`으로 하거나 `ttlSecondsAfterFinished`를 설정하세요.",
    },
  ],
  watchChecklist: [
    "`completions`, `parallelism`, `backoffLimit`, `activeDeadlineSeconds` 4개 필드의 역할을 설명할 수 있다.",
    "`Job` `Pod`에서 `restartPolicy: Always`가 금지되는 이유와 `Never` vs `OnFailure` 차이를 안다.",
    "`CronJob`의 `concurrencyPolicy`(`Allow`/`Forbid`/`Replace`)와 `*HistoryLimit` 기본값(성공 `3`, 실패 `1`)을 기억한다.",
    "`kubectl create job <name> --from=cronjob/<cj>`로 스케줄을 기다리지 않고 즉시 1회 테스트를 할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Jobs",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/job/",
    },
    {
      label: "CronJob",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/",
    },
    {
      label: "Running Automated Tasks with a CronJob",
      url: "https://kubernetes.io/docs/tasks/job/automated-tasks-with-cron-jobs/",
    },
  ],
};
