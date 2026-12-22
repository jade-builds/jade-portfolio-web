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
    "Deployment는 컨테이너가 죽으면 영원히 다시 살리는 '상시 서비스'용 컨트롤러지만, DB 마이그레이션·일괄 리포트 생성·백업처럼 **정해진 작업이 끝나면 `Completed(Succeeded)` 상태로 멈춰야 하는 배치 워크로드**에는 `Job`과 `CronJob`을 씁니다. Job에서는 Pod 템플릿의 `restartPolicy`를 절대 `Always`로 둘 수 없으며(`Never` 또는 `OnFailure`만 허용), `completions`·`parallelism`·`backoffLimit`·`activeDeadlineSeconds` 4개 숫자로 완료 조건과 안전장치를 설계합니다. CronJob은 여기에 5필드 cron 스케줄과 `concurrencyPolicy`가 추가됩니다.",
  deepDiveConcepts: [
    {
      id: "job-completion-and-parallelism",
      term: "Job의 `completions`, `parallelism`, `restartPolicy` 동작 원리",
      englishTerm: "Kubernetes Job Execution & Pod Restart Policy",
      oneLineDef:
        "`completions`는 성공(`exit 0`)해야 하는 총 Pod 완료 횟수, `parallelism`은 동시에 실행할 최대 Pod 수이며, Job 내 Pod의 `restartPolicy`는 반드시 `Never` 또는 `OnFailure`여야 합니다.",
      whyItExists:
        "배치 작업은 1회 실행 후 종료되어야 하므로 `restartPolicy: Always`를 쓰면 성공(exit 0)한 뒤에도 kubelet이 컨테이너를 무한 재시작해 Job이 끝나지 않습니다. 또한 수십 건의 독립 작업을 순차 처리할지, 워커 3개를 병렬로 띄워 빠르게 소진할지 제어해야 합니다.",
      howItWorks: [
        "기본 1회성 Job: `completions`와 `parallelism`을 생략하면 둘 다 기본값 `1`이 적용되어 Pod 1개가 성공 종료될 때까지 실행됩니다.",
        "순차 vs 병렬 실행: `completions: 6, parallelism: 2`를 주면 최대 2개의 Pod가 동시에 돌며, 하나가 성공할 때마다 남은 횟수만큼 새 Pod를 띄워 누적 성공 횟수 6에 도달하면 멈춥니다.",
        "`restartPolicy: OnFailure` vs `Never`: 컨테이너가 0이 아닌 코드로 실패했을 때, `OnFailure`는 **같은 Pod 안에서** kubelet이 컨테이너만 재시작(Pod 수 증가 안 함)하고, `Never`는 실패한 Pod를 그대로(`Error` 상태로) 남겨 둔 채 Job 컨트롤러가 **새 Pod**를 생성합니다(실패 로그·디버깅 흔적을 남길 때 `Never` 유리).",
        "`completionMode: Indexed`: `NonIndexed`(기본)와 달리 `Indexed` 모드를 켜면 각 Pod에 `0`부터 `completions-1`까지 고유 인덱스(`JOB_COMPLETION_INDEX` 환경변수)가 부여되어 샤드별 분산 처리에 활용됩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.completions",
          role: "Job이 완료로 인정되기 위해 성공 종료되어야 하는 총 Pod 횟수(기본 `1`)",
          example: "completions: 5",
        },
        {
          name: "spec.parallelism",
          role: "동시에 실행될 수 있는 최대 Pod 수(기본 `1`, `0` 설정 시 일시 중지)",
          example: "parallelism: 2",
        },
        {
          name: "spec.template.spec.restartPolicy",
          role: "Job Pod의 재시작 정책 (`Never` 또는 `OnFailure`만 유효, `Always` 금지)",
          example: "restartPolicy: Never",
        },
        {
          name: "spec.completionMode",
          role: "완료 추적 방식 (`NonIndexed` 기본값 또는 인덱스 번호 부여 `Indexed`)",
          example: "completionMode: Indexed",
        },
      ],
      comparison: {
        title: "Job 실패 시 `restartPolicy: Never` vs `OnFailure` 차이",
        headers: ["항목", "`restartPolicy: Never`", "`restartPolicy: OnFailure`"],
        rows: [
          [
            "실패 시 동작",
            "기존 Pod는 실패 상태(`Error`)로 유지, Job이 **새 Pod** 생성",
            "동일 Pod 내부에서 **컨테이너만** 재시작 (`RESTARTS` 증가)",
          ],
          [
            "사후 로그 확인",
            "실패한 Pod 객체가 남아 `kubectl logs` 확인 용이",
            "`--previous`로 직전 컨테이너 로그만 조회 가능",
          ],
          [
            "`backoffLimit` 카운트",
            "실패한 Pod 수마다 1회씩 증가",
            "컨테이너 재시작 실패 횟수마다 1회씩 증가",
          ],
        ],
      },
      mentalModel:
        "`completions`는 '총 배달해야 할 택배 상자 개수(예: 10박스)', `parallelism`은 '동시에 투입하는 배달 기사 수(예: 2명)'입니다. `restartPolicy: Never`는 '배달 실패 시 그 기록지를 보관하고 새 기사를 내보내는 방식', `OnFailure`는 '같은 기사가 그 자리에서 다시 시도하는 방식'입니다.",
    },
    {
      id: "job-failure-backoff-and-ttl",
      term: "Job 안전장치: `backoffLimit`, `activeDeadlineSeconds`, `ttlSecondsAfterFinished`",
      englishTerm: "Job Failure Limits, Deadlines & TTL Cleanup",
      oneLineDef:
        "`backoffLimit`은 최대 실패 재시도 횟수(기본 6), `activeDeadlineSeconds`는 Job 전체 최대 실행 시간(초), `ttlSecondsAfterFinished`는 완료 후 자동 삭제 대기 시간입니다.",
      whyItExists:
        "잘못된 설정의 배치 Job을 무한정 재시도하게 두면 실패한 Pod가 수백 개 쌓여 클러스터 API와 노드를 고갈시킵니다. 재시도 횟수 상한과 전체 타임아웃, 완료 후 자동 청소 규칙이 반드시 필요합니다.",
      howItWorks: [
        "`backoffLimit` (기본 `6`): 실패 횟수가 `backoffLimit`에 도달하면(지수 백오프: 10s, 20s, 40s ... 최대 6분) Job 컨트롤러가 실행 중인 Pod를 모두 종료하고 Job 상태를 `Failed` (`Reason: BackoffLimitExceeded`)로 확정합니다.",
        "`activeDeadlineSeconds`: Job이 시작된 후 지정한 초가 지나도 끝나지 않으면 `backoffLimit`과 무관하게 즉시 모든 실행 중 Pod를 종료하고 Job을 `Failed` (`Reason: DeadlineExceeded`) 처리합니다. 무한 루프 방지용으로 `backoffLimit`보다 우선 적용됩니다.",
        "`ttlSecondsAfterFinished`: Job이 `Complete` 또는 `Failed`로 끝난 뒤 지정한 초(예: `0`이면 완료 즉시, `3600`이면 1시간 뒤)가 지나면 TTL 컨트롤러가 Job과 하위 Pod를 자동 삭제합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.backoffLimit",
          role: "Job을 Failed로 마킹하기 전까지의 최대 재시도 실패 횟수(기본 `6`)",
          example: "backoffLimit: 3",
        },
        {
          name: "spec.activeDeadlineSeconds",
          role: "Job 전체가 활성화될 수 있는 최대 시간(초) — 초과 시 강제 종료",
          example: "activeDeadlineSeconds: 60",
        },
        {
          name: "spec.ttlSecondsAfterFinished",
          role: "Job 종료(Complete/Failed) 후 자동 가비지 컬렉션까지 유지할 시간(초)",
          example: "ttlSecondsAfterFinished: 300",
        },
      ],
      mentalModel:
        "`backoffLimit`은 '삼진아웃 제도(몇 번까지 실패를 봐줄지)', `activeDeadlineSeconds`는 '경기 종료 휘슬(시간이 다 되면 점수와 무관하게 강제 종료)', `ttlSecondsAfterFinished`는 '경기 끝난 뒤 일정 시간이 지나면 경기장을 자동 청소하는 청소부'입니다.",
    },
    {
      id: "cronjob-schedule-and-concurrency",
      term: "CronJob 스케줄, `concurrencyPolicy`, `startingDeadlineSeconds`",
      englishTerm: "CronJob Scheduling & Concurrency Control",
      oneLineDef:
        "CronJob은 `batch/v1` 리소스로, 5필드 cron 표현식(`분 시 일 월 요일`)에 따라 주기적으로 Job을 생성하며, 이전 Job이 아직 돌고 있을 때의 처리 방식을 `concurrencyPolicy`로 결정합니다.",
      whyItExists:
        "매분 도는 배치 작업이 90초 걸린다면 이전 실행과 겹치게 됩니다. 이때 중복 실행을 허용할지(`Allow`), 건너뛸지(`Forbid`), 이전 작업을 죽이고 새로 시작할지(`Replace`) 명확히 선언하지 않으면 데이터 정합성이 깨지거나 Pod가 폭증합니다.",
      howItWorks: [
        "5필드 스케줄: `<분(0-59)> <시(0-23)> <일(1-31)> <월(1-12)> <요일(0-6, 0=일요일)>` 순이며 기본은 컨트롤러 매니저 시간대(보통 UTC)를 따릅니다(`spec.timeZone`으로 `Asia/Seoul` 등 지정 가능, v1.27 GA).",
        "`concurrencyPolicy` 3종: `Allow`(기본값, 이전 Job이 끝나지 않아도 새 Job 동시 실행), `Forbid`(이전 Job이 아직 Active면 이번 주기는 건너뜀), `Replace`(실행 중인 이전 Job을 취소하고 새 Job으로 교체).",
        "`startingDeadlineSeconds`: 클러스터 장애 등으로 예정 시각을 놓쳤을 때, 예정 시각 이후 몇 초 이내의 지연분까지는 따라잡아 실행할지 지정합니다(이 시간 안에 놓친 횟수가 100회를 넘기면 실행 중단).",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.schedule",
          role: "표준 5필드 Cron 표현식 (또는 `@hourly`, `@daily`, `@weekly` 매크로)",
          example: 'schedule: "*/5 * * * *"',
        },
        {
          name: "spec.concurrencyPolicy",
          role: "이전 Job 미완료 시 동시 실행 정책 (`Allow` | `Forbid` | `Replace`)",
          example: "concurrencyPolicy: Forbid",
        },
        {
          name: "spec.startingDeadlineSeconds",
          role: "예정 스케줄 시각을 놓쳤을 때 늦게라도 Job을 시작할 수 있는 허용 지연(초)",
          example: "startingDeadlineSeconds: 200",
        },
        {
          name: "spec.timeZone",
          role: "스케줄 평가 기준 시간대(IANA Time Zone, 미지정 시 controller-manager 로컬 타임존)",
          example: 'timeZone: "Asia/Seoul"',
        },
      ],
      mentalModel:
        "`concurrencyPolicy`는 '매시간 정각에 출발하는 셔틀버스' 규칙입니다. 앞 버스가 아직 안 돌아왔을 때 `Allow`는 '예비 버스 추가 출발', `Forbid`는 '앞 차 돌아올 때까지 이번 정각 출발 취소', `Replace`는 '기존 버스 운행 강제 종료 후 새 버스 출발'입니다.",
    },
    {
      id: "cronjob-history-and-suspend",
      term: "CronJob 히스토리 제한(`*HistoryLimit`), 일시정지, 수동 즉시 실행",
      englishTerm: "CronJob History Limits, Suspend & Manual Trigger",
      oneLineDef:
        "CronJob은 완료·실패한 과거 Job 보관 개수를 `successfulJobsHistoryLimit`(기본 3)과 `failedJobsHistoryLimit`(기본 1)으로 자동 제한하며, `kubectl create job --from=cronjob/...`로 스케줄을 기다리지 않고 즉시 1회 실행할 수 있습니다.",
      whyItExists:
        "매분 실행되는 CronJob의 모든 과거 Job과 Pod를 무제한으로 남기면 클러스터 네임스페이스가 수천 개의 완료된 Pod로 가득 차게 됩니다. 또한 시험·운영 검증 시 다음 정각까지 기다리지 않고 CronJob 템플릿 그대로 즉시 테스트할 수 있어야 합니다.",
      howItWorks: [
        "히스토리 정리: `successfulJobsHistoryLimit`(기본 `3`), `failedJobsHistoryLimit`(기본 `1`) 초과분은 오래된 순으로 자동 삭제됩니다. `0`으로 두면 완료/실패 직후 기록을 남기지 않고 지웁니다.",
        "일시 중지 (`spec.suspend: true`): 기존 실행 중인 Job은 건드리지 않으면서 앞으로의 신규 Job 스케줄링만 멈춥니다.",
        "수동 트리거: `kubectl create job manual-run --from=cronjob/my-cron` 명령으로 CronJob의 `jobTemplate`을 그대로 복제해 단발성 Job을 즉시 생성하고 결과를 검증합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "spec.successfulJobsHistoryLimit",
          role: "보관할 최근 성공 Job 개수(기본 `3`)",
          example: "successfulJobsHistoryLimit: 3",
        },
        {
          name: "spec.failedJobsHistoryLimit",
          role: "보관할 최근 실패 Job 개수(기본 `1`)",
          example: "failedJobsHistoryLimit: 1",
        },
        {
          name: "spec.suspend",
          role: "`true` 설정 시 향후 스케줄링 중단(기본 `false`)",
          example: "suspend: false",
        },
        {
          name: "kubectl create job --from=cronjob/<name>",
          role: "CronJob 스펙을 즉시 1회 실행하여 동작 검증",
          example: "kubectl create job test-now --from=cronjob/nightly-backup",
        },
      ],
      mentalModel:
        "`successfulJobsHistoryLimit`과 `failedJobsHistoryLimit`은 '최근 성공 영수증 3장, 실패 영수증 1장만 서랍에 남기고 옛날 영수증은 파쇄하는 규칙'이고, `--from=cronjob`은 '예약 타이머를 안 기다리고 지금 바로 1회 테스트 버튼을 누르는 것'입니다.",
    },
  ],
  architectureDiagram: `  [CronJob: schedule "*/5 * * * *"]
          |  (5분마다 jobTemplate 복제하여 Job 생성 · HistoryLimit 초과분 정리)
          v
  [Job: completions=4, parallelism=2, backoffLimit=3]
          |
          +---> [Pod #1] (실행 중) ---> exit 0 (성공 1/4)
          +---> [Pod #2] (실행 중) ---> exit 1 (실패) ---> restartPolicy 확인
          |                                                  |-- Never: 새 Pod #3 생성 (backoff +1)
          |                                                  '-- OnFailure: 동일 Pod 내 재시작
          v
  (성공 4회 도달 -> Job: Complete | backoff/deadline 초과 -> Job: Failed)`,
  coreConcepts: [
    {
      title: "1. 명령형 생성으로 Job · CronJob YAML 10초 만에 뽑기",
      summary:
        "CronJob은 계층(`spec.jobTemplate.spec.template.spec`)이 깊어 직접 타이핑하면 들여쓰기 실수가 잦으므로 무조건 명령형 드라이런을 씁니다.",
      bullets: [
        "Job 생성: `kubectl create job my-job --image=busybox:1.36 --dry-run=client -o yaml -- /bin/sh -c 'echo ok'`",
        "CronJob 생성: `kubectl create cronjob my-cj --image=busybox:1.36 --schedule='*/5 * * * *' --dry-run=client -o yaml -- date`",
        "생성된 YAML에 `completions`, `parallelism`, `backoffLimit`, `activeDeadlineSeconds`, `concurrencyPolicy`만 추가해 `apply`하면 됩니다.",
      ],
    },
    {
      title: "2. CronJob이 만든 Pod가 0개일 때 점검할 3가지",
      summary:
        "스케줄 시간이 지났는데도 Job이 안 생겼다면 아래 순서로 확인합니다.",
      bullets: [
        "`spec.suspend`가 `true`로 설정되어 있지 않은지 확인",
        "`concurrencyPolicy: Forbid` 상태에서 이전 Job이 아직 종료되지 않고 계속 실행 중인지 확인",
        "`startingDeadlineSeconds`가 너무 짧게(예: 10초 미만) 잡혀 스케줄러 누락 판정에 걸리지 않았는지 `kubectl describe cronjob` Events로 확인",
      ],
    },
  ],
  codeSnippets: [
    {
      id: "job-dry-run-and-manifest",
      title: "completions · parallelism · backoffLimit · deadline을 포함한 Job YAML",
      description:
        "총 4회 성공이 필요하며 최대 2개씩 병렬로 실행되고, 실패 한도 3회·전체 제한 시간 120초가 걸린 Job 매니페스트입니다.",
      language: "yaml",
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
        "`kubectl create cronjob`으로 뼈대를 생성·적용한 뒤, 스케줄을 기다리지 않고 `--from=cronjob`으로 즉시 1회 검증하는 워크플로입니다.",
      language: "bash",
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
      trap: "Job/CronJob의 Pod 템플릿에 `restartPolicy: Always`를 쓰거나 생략해 매니페스트 적용 실패",
      reason:
        "Pod 스펙의 기본 `restartPolicy`가 `Always`이지만, 유한 실행을 보장해야 하는 `Job`과 `CronJob`은 `Never` 또는 `OnFailure`만 허용합니다.",
      fix: "직접 YAML을 작성할 때는 반드시 `spec.template.spec.restartPolicy: Never`(또는 `OnFailure`)를 명시하세요. `kubectl create job` 명령형 생성 시에는 자동으로 `Never`가 들어갑니다.",
    },
    {
      trap: "CronJob을 수정하려고 `spec.template`에 직접 `containers`를 넣어 `spec.jobTemplate` 계층을 빠뜨림",
      reason:
        "CronJob은 Pod를 직접 관리하지 않고 Job을 생성하므로 `spec.jobTemplate.spec.template.spec.containers`처럼 2단계 템플릿 중첩 구조를 가집니다.",
      fix: "절대 손으로 중첩 구조를 외워 치지 말고 `kubectl create cronjob ... --dry-run=client -o yaml`로 생성된 정확한 계층을 편집하세요.",
    },
    {
      trap: "Job 생성 후 완료된 Pod까지 정리하려고 `kubectl delete pod`만 지워 `Job`이 남아 있거나 재실행됨",
      reason:
        "Pod만 지우면 완료 기록이 사라진 Job 상태에 따라 컨트롤러가 개입할 수 있으며, Job 자체를 지워야 하위 Pod까지 함께 깔끔하게 정리됩니다.",
      fix: "Job 정리는 항상 `kubectl delete job <job-name>`으로 수행하고, 자동 정리가 필요하면 `ttlSecondsAfterFinished`를 활용하세요.",
    },
  ],
  watchChecklist: [
    "`completions`, `parallelism`, `backoffLimit`, `activeDeadlineSeconds` 4개 필드의 상호작용을 설명할 수 있다.",
    "Job Pod에서 `restartPolicy: Always`가 금지되는 이유와 `Never` vs `OnFailure` 차이를 안다.",
    "CronJob의 `concurrencyPolicy`(`Allow`/`Forbid`/`Replace`)와 `*HistoryLimit` 기본값(성공 3, 실패 1)을 기억한다.",
    "`kubectl create job <name> --from=cronjob/<cj>`로 스케줄을 기다리지 않고 즉시 1회 실행 검증을 할 수 있다.",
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
