import type { DrawioFlowStep } from "@/components/public/diagrams/DrawioFlowViewer";

export interface GeneratedDrawioEntry {
  title: string;
  subtitle: string;
  downloadHref: string;
  xml: string;
  flowSteps: readonly DrawioFlowStep[];
}

export const K8S_DRAWIO_DIAGRAMS: Record<string, GeneratedDrawioEntry> = {
  "core-concepts-cluster-and-pods": {
    "title": "Kubernetes 클러스터 제어 계층과 실행 계층 (2D 입체 구조)",
    "subtitle": "상단 Control Plane과 하단 Worker Node 간 수평·수직 제어 흐름을 시각화합니다.",
    "downloadHref": "/diagrams/drawio/k8s-cluster-and-pods.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"k8s-cluster\" name=\"Control Plane and Worker Node 2D\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"410\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"kubectl\" value=\"사용자 (kubectl)&lt;br/&gt;YAML 선언 요청\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"20\" y=\"66\" width=\"136\" height=\"58\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"cp\" value=\"Control Plane (클러스터 제어 계층)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"192\" y=\"16\" width=\"522\" height=\"190\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"apiserver\" value=\"kube-apiserver&lt;br/&gt;유일한 API 관문\" style=\"rounded=1;\" vertex=\"1\" parent=\"cp\">\n          <mxGeometry x=\"22\" y=\"38\" width=\"170\" height=\"54\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"etcd\" value=\"etcd&lt;br/&gt;클러스터 상태 저장\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"cp\">\n          <mxGeometry x=\"332\" y=\"34\" width=\"156\" height=\"62\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"sched\" value=\"kube-scheduler&lt;br/&gt;노드 배치 결정\" style=\"rounded=1;\" vertex=\"1\" parent=\"cp\">\n          <mxGeometry x=\"22\" y=\"122\" width=\"170\" height=\"52\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"cm\" value=\"Controller Manager&lt;br/&gt;목표 상태 Reconcile\" style=\"rounded=1;\" vertex=\"1\" parent=\"cp\">\n          <mxGeometry x=\"320\" y=\"122\" width=\"176\" height=\"52\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"wn\" value=\"Worker Node (컨테이너 실행 계층)\" style=\"swimlane;\" vertex=\"1\" parent=\"1\">\n          <mxGeometry x=\"192\" y=\"236\" width=\"522\" height=\"132\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"kubelet\" value=\"kubelet + CRI&lt;br/&gt;컨테이너 생성·감시\" style=\"rounded=1;\" vertex=\"1\" parent=\"wn\">\n          <mxGeometry x=\"22\" y=\"46\" width=\"170\" height=\"60\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"pod\" value=\"Pod (Running)&lt;br/&gt;공유 네트워크 · 볼륨\" style=\"rounded=1;\" vertex=\"1\" parent=\"wn\">\n          <mxGeometry x=\"320\" y=\"46\" width=\"176\" height=\"60\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e1\" value=\"REST API\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"kubectl\" target=\"apiserver\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e2\" value=\"상태 영속화\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"apiserver\" target=\"etcd\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e3\" value=\"Watch\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"apiserver\" target=\"sched\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e4\" value=\"Watch\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"apiserver\" target=\"cm\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e5\" value=\"PodSpec 배정\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"sched\" target=\"kubelet\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n        <mxCell id=\"e6\" value=\"컨테이너 기동\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"kubelet\" target=\"pod\">\n          <mxGeometry relative=\"1\" as=\"geometry\" />\n        </mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "API 요청 & etcd 저장",
        "caption": "kubectl 선언 요청이 kube-apiserver의 인증·검증을 거쳐 etcd에 목표 상태로 기록됩니다.",
        "activeNodeIds": [
          "kubectl",
          "apiserver",
          "etcd"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "Phase: Pending",
          "etcd: Stored"
        ]
      },
      {
        "label": "Watch & 스케줄링",
        "caption": "kube-scheduler와 Controller Manager가 Watch로 미배정 Pod를 감지하고 노드를 배정합니다.",
        "activeNodeIds": [
          "apiserver",
          "sched",
          "cm"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "Scheduler: Node Bound",
          "Reconcile Loop"
        ]
      },
      {
        "label": "kubelet Pod 기동",
        "caption": "하단 Worker Node의 kubelet이 CRI로 컨테이너를 생성해 Pod를 Running 상태로 만듭니다.",
        "activeNodeIds": [
          "sched",
          "kubelet",
          "pod"
        ],
        "activeEdgeIds": [
          "e5",
          "e6"
        ],
        "stateChips": [
          "CRI: ContainerCreated",
          "Pod: Running"
        ]
      },
      {
        "label": "장애 점검 포인트",
        "caption": "Pending이 지속되면 scheduler 이벤트를, CrashLoopBackOff면 kubelet/Pod 로그를 확인합니다.",
        "activeNodeIds": [
          "sched",
          "kubelet",
          "pod"
        ],
        "activeEdgeIds": [
          "e5",
          "e6"
        ],
        "warnNodeIds": [
          "pod"
        ],
        "stateChips": [
          "kubectl describe pod",
          "kubectl logs --previous"
        ]
      }
    ]
  },
  "core-concepts-deployments-and-namespaces": {
    "title": "ReplicaSet · Deployment · Namespace 핵심 정리 아키텍처 흐름",
    "subtitle": "Deployment는 버전별 ReplicaSet으로 Pod를 관리하며, 다른 Namespace의 Service를 부를 때는 FQDN을 명시해야 합니다.",
    "downloadHref": "/diagrams/drawio/core-concepts-deployments-and-namespaces.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"core-concepts-deployments-and-namespaces\" name=\"ReplicaSet · Deployment · Namespace 핵심 정리 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"864\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Deploy\" value=\"Deployment · 버전 · 롤아웃 관리\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"244\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Caller\" value=\"team-b Pod · 외부 서비스 호출\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"444\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"RS2\" value=\"ReplicaSet Rev 2 · replicas…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"44\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"RS1\" value=\"ReplicaSet Rev 1 · replicas…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"244\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Fail\" value=\"조회 실패 · team-b 안에서 검색\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"444\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Svc\" value=\"team-a Service · 정상 연결\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"644\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"P1\" value=\"Pod 1 · app=web\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"244\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"P2\" value=\"Pod 2 · app=web\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"444\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Deploy\" target=\"RS2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Deploy\" target=\"RS1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"RS2\" target=\"P1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"RS2\" target=\"P2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"짧은 이름 api-svc\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Caller\" target=\"Fail\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"FQDN api-svc.team…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Caller\" target=\"Svc\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Deployment · 버…",
        "caption": "Deployment · 버전 · 롤… · team-b Pod · 외부 서비스…",
        "activeNodeIds": [
          "Deploy",
          "Caller"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e5",
          "e6"
        ],
        "stateChips": [
          "Deployment · 버전 ·…",
          "team-b Pod · 외부 서…"
        ]
      },
      {
        "label": "ReplicaSet Rev…",
        "caption": "ReplicaSet Rev 2 · … · ReplicaSet Rev 1 · … · 조회 실패 · team-b 안에서 … · team-a Service · 정상…",
        "activeNodeIds": [
          "RS2",
          "RS1",
          "Fail",
          "Svc"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "ReplicaSet Rev 2 …",
          "ReplicaSet Rev 1 …",
          "조회 실패 · team-b 안에…"
        ]
      },
      {
        "label": "Pod 1 · app=web",
        "caption": "Pod 1 · app=web · Pod 2 · app=web",
        "activeNodeIds": [
          "P1",
          "P2"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Pod 1 · app=web",
          "Pod 2 · app=web"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `spec.selector.matchLabels`와 `spec.template.metadata.labels`가 어긋나거나 `selector`를 빼먹음 — `selector.matchLabels`와 `template.metadata.labels`를 항상 짝지어 대조하고, 라벨 체계를 바꿀 때는 새 이름으로 만드세요.",
        "activeNodeIds": [
          "Fail"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Fail"
        ],
        "stateChips": [
          "`spec.selector.matchLab…"
        ]
      }
    ]
  },
  "core-concepts-imperative-and-yaml-workflow": {
    "title": "명령형 생성 · YAML 편집 · kubectl explain 고속 워크플로 아키텍처 흐름",
    "subtitle": "dry-run으로 YAML 초안을 뽑고 explain으로 스키마를 확인한 뒤, 리소스 성격에 맞춰 apply 또는 replace --force로 적용합니다.",
    "downloadHref": "/diagrams/drawio/core-concepts-imperative-and-yaml-workflow.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"core-concepts-imperative-and-yaml-workflow\" name=\"명령형 생성 · YAML 편집 · kubectl explain 고속 워크플로 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Start\" value=\"요구사항 확인\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Dry\" value=\"뼈대 생성 · dry-run=client -o y…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Explain\" value=\"스키마 확인 · kubectl explain --…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ServerCheck\" value=\"사전 검증 · apply --dry-run=ser…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Apply\" value=\"kubectl apply -f · 변경분만 반영\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Replace\" value=\"kubectl replace --force · 삭…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Err\" value=\"검증 실패 · 스키마 · 따옴표 재확인\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Verify\" value=\"결과 추출 · jsonpath · custom-c…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Start\" target=\"Dry\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Dry\" target=\"Explain\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Explain\" target=\"ServerCheck\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"Deployment · Serv…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"ServerCheck\" target=\"Apply\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"단독 Pod 불변 필드\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"ServerCheck\" target=\"Replace\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"필드 불일치 · 오타\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"ServerCheck\" target=\"Err\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Apply\" target=\"Verify\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Replace\" target=\"Verify\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "요구사항 확인",
        "caption": "요구사항 확인",
        "activeNodeIds": [
          "Start"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "요구사항 확인"
        ]
      },
      {
        "label": "뼈대 생성 · dry-ru…",
        "caption": "뼈대 생성 · dry-run=cli…",
        "activeNodeIds": [
          "Dry"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "뼈대 생성 · dry-run=c…"
        ]
      },
      {
        "label": "스키마 확인 · kubec…",
        "caption": "스키마 확인 · kubectl ex…",
        "activeNodeIds": [
          "Explain"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "스키마 확인 · kubectl …"
        ]
      },
      {
        "label": "사전 검증 · apply …",
        "caption": "사전 검증 · apply --dry…",
        "activeNodeIds": [
          "ServerCheck"
        ],
        "activeEdgeIds": [
          "e4",
          "e5",
          "e6"
        ],
        "stateChips": [
          "사전 검증 · apply --d…"
        ]
      },
      {
        "label": "kubectl apply …",
        "caption": "kubectl apply -f · … · kubectl replace --f… · 검증 실패 · 스키마 · 따옴표 재…",
        "activeNodeIds": [
          "Apply",
          "Replace",
          "Err"
        ],
        "activeEdgeIds": [
          "e7",
          "e8"
        ],
        "stateChips": [
          "kubectl apply -f …",
          "kubectl replace -…",
          "검증 실패 · 스키마 · 따옴표…"
        ]
      },
      {
        "label": "결과 추출 · jsonpa…",
        "caption": "결과 추출 · jsonpath · …",
        "activeNodeIds": [
          "Verify"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "결과 추출 · jsonpath …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `JSONPath` 바깥을 큰따옴표(`\"`)로 감싸서 `\\n`이나 조건식이 쉘에서 깨짐 — `JSONPath` 바깥은 항상 작은따옴표(`'...'`)로 감싸고, 내부 줄바꿈이나 문자열 비교에만 큰따옴표(`\"\\n\"`)를 쓰세요.",
        "activeNodeIds": [
          "Err"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Err"
        ],
        "stateChips": [
          "`JSONPath` 바깥을 큰따옴표(`\"`…"
        ]
      }
    ]
  },
  "configuration-commands-args-and-env": {
    "title": "Container command/args와 환경변수 오버라이드 아키텍처 흐름",
    "subtitle": "Pod의 command는 ENTRYPOINT와 CMD를 모두 덮어쓰며, kubelet은 env를 위에서 아래로 치환한 뒤 컨테이너를 실행합니다.",
    "downloadHref": "/diagrams/drawio/configuration-commands-args-and-env.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"configuration-commands-args-and-env\" name=\"Container command/args와 환경변수 오버라이드 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"368\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"EP\" value=\"ENTRYPOINT · 기본 실행 프로그램\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"39\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CMD\" value=\"CMD · 기본 인자\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"117\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"EnvStep\" value=\"env 위에서 아래로 해석 · $(VAR) 치환\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"195\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Trap\" value=\"공백 포함 단일 문자열 · 예: /bin/sh…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"273\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ArgsOnly\" value=\"args만 지정 · ENTRYPOINT 유지 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"39\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"WithCmd\" value=\"command 지정 · ENTRYPOINT와 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"117\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Exec\" value=\"컨테이너 실행 · 직접 exec 또는 /bin…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"195\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Fail\" value=\"StartError · 컨테이너 기동 실패\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"273\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"EP\" target=\"ArgsOnly\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CMD\" target=\"WithCmd\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"ArgsOnly\" target=\"Exec\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"WithCmd\" target=\"Exec\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"EnvStep\" target=\"Exec\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"실행 파일 못 찾음\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Trap\" target=\"Fail\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "ENTRYPOINT · 기…",
        "caption": "ENTRYPOINT · 기본 실행 … · CMD · 기본 인자 · env 위에서 아래로 해석 · $(… · 공백 포함 단일 문자열 · 예: /…",
        "activeNodeIds": [
          "EP",
          "CMD",
          "EnvStep",
          "Trap"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e5",
          "e6"
        ],
        "stateChips": [
          "ENTRYPOINT · 기본 실…",
          "CMD · 기본 인자",
          "env 위에서 아래로 해석 · …"
        ]
      },
      {
        "label": "args만 지정 · ENT…",
        "caption": "args만 지정 · ENTRYPOI… · command 지정 · ENTRYP… · 컨테이너 실행 · 직접 exec 또… · StartError · 컨테이너 기…",
        "activeNodeIds": [
          "ArgsOnly",
          "WithCmd",
          "Exec",
          "Fail"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "args만 지정 · ENTRYP…",
          "command 지정 · ENTR…",
          "컨테이너 실행 · 직접 exec…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `env`의 `value`에 따옴표 없이 `8080`이나 `true`를 적어 스키마 오류로 거부됨 — 모든 `env[].value` 값은 항상 큰따옴표(`\"8080\"`, `\"true\"`)로 감싸세요.",
        "activeNodeIds": [
          "Trap",
          "Fail"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Trap",
          "Fail"
        ],
        "stateChips": [
          "`env`의 `value`에 따옴표 없이 …"
        ]
      }
    ]
  },
  "configuration-configmaps-and-secrets": {
    "title": "ConfigMap · Secret 주입 (env · envFrom · Volume 마운트) 아키텍처 흐름",
    "subtitle": "ConfigMap과 Secret은 env, envFrom, volumes 경로로 주입되며, 볼륨 마운트만 재시작 없이 자동 갱신됩니다(subPath 제외).",
    "downloadHref": "/diagrams/drawio/configuration-configmaps-and-secrets.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"configuration-configmaps-and-secrets\" name=\"ConfigMap · Secret 주입 (env · envFrom · Volume 마운트) 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"CM\" value=\"ConfigMap · 일반 설정 평문\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"76\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SEC\" value=\"Secret · Base64 · tmpfs 저장\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"154\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Env\" value=\"env 단일 매핑 · 원하는 변수명으로 연결\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"EnvFrom\" value=\"envFrom 일괄 주입 · 모든 키 한 번에…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Vol\" value=\"volumes 파일 마운트 · 자동 갱신 지원\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Sub\" value=\"subPath 파일 삽입 · 기존 파일 보존 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"76\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Restart\" value=\"수정 시 Pod 재시작 필요\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"154\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CM\" target=\"Env\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CM\" target=\"EnvFrom\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CM\" target=\"Vol\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SEC\" target=\"EnvFrom\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SEC\" target=\"Vol\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Vol\" target=\"Sub\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Env\" target=\"Restart\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"EnvFrom\" target=\"Restart\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "ConfigMap · 일반…",
        "caption": "ConfigMap · 일반 설정 평문 · Secret · Base64 · t…",
        "activeNodeIds": [
          "CM",
          "SEC"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "ConfigMap · 일반 설정…",
          "Secret · Base64 ·…"
        ]
      },
      {
        "label": "env 단일 매핑 · 원하…",
        "caption": "env 단일 매핑 · 원하는 변수명… · envFrom 일괄 주입 · 모든 … · volumes 파일 마운트 · 자동…",
        "activeNodeIds": [
          "Env",
          "EnvFrom",
          "Vol"
        ],
        "activeEdgeIds": [
          "e6",
          "e7",
          "e8"
        ],
        "stateChips": [
          "env 단일 매핑 · 원하는 변…",
          "envFrom 일괄 주입 · 모…",
          "volumes 파일 마운트 · …"
        ]
      },
      {
        "label": "subPath 파일 삽입 …",
        "caption": "subPath 파일 삽입 · 기존 … · 수정 시 Pod 재시작 필요",
        "activeNodeIds": [
          "Sub",
          "Restart"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "subPath 파일 삽입 · 기…",
          "수정 시 Pod 재시작 필요"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `spec.volumes[].secret.name`으로 적어서 `unknown field \"name\"` 오류로 거부됨 — `Secret` 볼륨에는 항상 `secret: { secretName: <name> }`을 쓰고, 헷갈리면 `kubectl explain pod.spec.volumes.secret`을 실행하세요.",
        "activeNodeIds": [
          "Sub",
          "Restart"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Sub",
          "Restart"
        ],
        "stateChips": [
          "`spec.volumes[].secret.…"
        ]
      }
    ]
  },
  "configuration-resources-and-quotas": {
    "title": "Requests · Limits · ResourceQuota · LimitRange 아키텍처 흐름",
    "subtitle": "LimitRange가 기본값을 채운 뒤 ResourceQuota를 통과하면 노드에 배치되며, 실행 중 메모리 한도를 넘기면 OOMKilled로 종료됩니다.",
    "downloadHref": "/diagrams/drawio/configuration-resources-and-quotas.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"configuration-resources-and-quotas\" name=\"Requests · Limits · ResourceQuota · LimitRange 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Req\" value=\"Pod 생성 요청\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LR\" value=\"LimitRange 기본값 보정 · default…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"RQ\" value=\"ResourceQuota · 총량 한도 여유 있나\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Deny\" value=\"403 Forbidden · Pod 생성 거부\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Sched\" value=\"kube-scheduler · requests 기…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CPU\" value=\"CPU limits 초과 · 속도 제한 Throt…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Mem\" value=\"Memory limits 초과 · OOMKille…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Evict\" value=\"노드 메모리 부족 · BestEffort 먼저 퇴출\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Req\" target=\"LR\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"LR\" target=\"RQ\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"초과 또는 미기재\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"RQ\" target=\"Deny\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"통과\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"RQ\" target=\"Sched\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Sched\" target=\"CPU\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Sched\" target=\"Mem\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Sched\" target=\"Evict\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Pod 생성 요청",
        "caption": "Pod 생성 요청",
        "activeNodeIds": [
          "Req"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Pod 생성 요청"
        ]
      },
      {
        "label": "LimitRange 기본값…",
        "caption": "LimitRange 기본값 보정 ·…",
        "activeNodeIds": [
          "LR"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "LimitRange 기본값 보정…"
        ]
      },
      {
        "label": "ResourceQuota …",
        "caption": "ResourceQuota · 총량 …",
        "activeNodeIds": [
          "RQ"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "ResourceQuota · 총…"
        ]
      },
      {
        "label": "403 Forbidden …",
        "caption": "403 Forbidden · Pod… · kube-scheduler · re…",
        "activeNodeIds": [
          "Deny",
          "Sched"
        ],
        "activeEdgeIds": [
          "e5",
          "e6",
          "e7"
        ],
        "stateChips": [
          "403 Forbidden · P…",
          "kube-scheduler · …"
        ]
      },
      {
        "label": "CPU limits 초과 …",
        "caption": "CPU limits 초과 · 속도 … · Memory limits 초과 · … · 노드 메모리 부족 · BestEff…",
        "activeNodeIds": [
          "CPU",
          "Mem",
          "Evict"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "CPU limits 초과 · 속…",
          "Memory limits 초과 …",
          "노드 메모리 부족 · BestE…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 메모리 단위에 소문자 `m`(`memory: 256m`)을 적어 밀리바이트로 해석되거나 오류 발생 — 메모리 단위에는 반드시 대문자 `Mi`, `Gi` (또는 `M`, `G`)를 쓰세요.",
        "activeNodeIds": [
          "Deny",
          "Mem",
          "Evict"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Deny",
          "Mem",
          "Evict"
        ],
        "stateChips": [
          "메모리 단위에 소문자 `m`(`memory…"
        ]
      }
    ]
  },
  "configuration-docker-images-and-build": {
    "title": "컨테이너 이미지 빌드 · 태그 · imagePullPolicy 아키텍처 흐름",
    "subtitle": "멀티 스테이지로 빌드한 이미지는 레지스트리나 tar 아카이브로 전달되며, kubelet은 태그 규칙에 따라 imagePullPolicy를 적용합니다.",
    "downloadHref": "/diagrams/drawio/configuration-docker-images-and-build.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"configuration-docker-images-and-build\" name=\"컨테이너 이미지 빌드 · 태그 · imagePullPolicy 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"DF\" value=\"Multi-Stage Dockerfile · bu…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Choose\" value=\"전달 경로\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Reg\" value=\"Private Registry · imagePul…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Tar\" value=\"save -o app.tar · ctr impor…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Policy\" value=\"imagePullPolicy 확인\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Always\" value=\"Always · 매번 레지스트리 확인\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"IfNot\" value=\"IfNotPresent · 로컬 캐시 우선 사용\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PullErr\" value=\"ErrImagePull 실패\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"build -t app:1.0\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"DF\" target=\"Choose\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"원격 레지스트리\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Choose\" target=\"Reg\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"오프라인 tar 전달\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Choose\" target=\"Tar\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Reg\" target=\"Policy\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Tar\" target=\"Policy\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\":latest 또는 태그 생략\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Policy\" target=\"Always\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\":1.0 또는 sha256\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Policy\" target=\"IfNot\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"로컬 전용 이미지일 때\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Always\" target=\"PullErr\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Multi-Stage Do…",
        "caption": "Multi-Stage Dockerf…",
        "activeNodeIds": [
          "DF"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Multi-Stage Docke…"
        ]
      },
      {
        "label": "전달 경로",
        "caption": "전달 경로",
        "activeNodeIds": [
          "Choose"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "전달 경로"
        ]
      },
      {
        "label": "Private Regist…",
        "caption": "Private Registry · … · save -o app.tar · c…",
        "activeNodeIds": [
          "Reg",
          "Tar"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "Private Registry …",
          "save -o app.tar ·…"
        ]
      },
      {
        "label": "imagePullPolic…",
        "caption": "imagePullPolicy 확인",
        "activeNodeIds": [
          "Policy"
        ],
        "activeEdgeIds": [
          "e6",
          "e7"
        ],
        "stateChips": [
          "imagePullPolicy 확인"
        ]
      },
      {
        "label": "Always · 매번 레지…",
        "caption": "Always · 매번 레지스트리 확인 · IfNotPresent · 로컬 캐…",
        "activeNodeIds": [
          "Always",
          "IfNot"
        ],
        "activeEdgeIds": [
          "e8"
        ],
        "stateChips": [
          "Always · 매번 레지스트리…",
          "IfNotPresent · 로컬…"
        ]
      },
      {
        "label": "ErrImagePull 실패",
        "caption": "ErrImagePull 실패",
        "activeNodeIds": [
          "PullErr"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "ErrImagePull 실패"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `imagePullSecrets`를 `spec.containers[0]` 아래에 적어서 스키마 오류가 남 — 항상 `spec.imagePullSecrets` (`Deployment`는 `spec.template.spec.imagePullSecrets`) 위치에 적으세요.",
        "activeNodeIds": [
          "PullErr"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "PullErr"
        ],
        "stateChips": [
          "`imagePullSecrets`를 `sp…"
        ]
      }
    ]
  },
  "multi-container-shared-network-and-volumes": {
    "title": "공유 네트워크 네임스페이스와 emptyDir 볼륨 통신 아키텍처 흐름",
    "subtitle": "하나의 Pod 안에서 pause 컨테이너가 네트워크를 제공하고, writer와 nginx 컨테이너가 emptyDir 볼륨으로 파일을 주고받는 구조입니다.",
    "downloadHref": "/diagrams/drawio/multi-container-shared-network-and-volumes.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"multi-container-shared-network-and-volumes\" name=\"공유 네트워크 네임스페이스와 emptyDir 볼륨 통신 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"240\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Pause\" value=\"pause 컨테이너 · IP · Port · …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"92\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Writer\" value=\"writer 컨테이너 · 마운트: /work-…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Nginx\" value=\"nginx 컨테이너 · 마운트: /usr/sh…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Vol\" value=\"emptyDir 볼륨 · shared-html\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"53\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PortClash\" value=\"동일 포트 중복 시 · CrashLoopBac…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"131\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"localhost 공유\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pause\" target=\"Writer\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"localhost 공유\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pause\" target=\"Nginx\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"파일 쓰기\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Writer\" target=\"Vol\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"readOnly 읽기\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Nginx\" target=\"Vol\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"포트 충돌 주의\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Nginx\" target=\"PortClash\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "pause 컨테이너 · I…",
        "caption": "pause 컨테이너 · IP · P…",
        "activeNodeIds": [
          "Pause"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "pause 컨테이너 · IP ·…"
        ]
      },
      {
        "label": "writer 컨테이너 · …",
        "caption": "writer 컨테이너 · 마운트: … · nginx 컨테이너 · 마운트: /…",
        "activeNodeIds": [
          "Writer",
          "Nginx"
        ],
        "activeEdgeIds": [
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "writer 컨테이너 · 마운트…",
          "nginx 컨테이너 · 마운트:…"
        ]
      },
      {
        "label": "emptyDir 볼륨 · …",
        "caption": "emptyDir 볼륨 · share… · 동일 포트 중복 시 · CrashL…",
        "activeNodeIds": [
          "Vol",
          "PortClash"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "emptyDir 볼륨 · sha…",
          "동일 포트 중복 시 · Cras…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 한 `Pod` 안의 두 컨테이너가 모두 `80`번 포트를 열도록 설정해 `CrashLoopBackOff` 발생 — 컨테이너마다 서로 다른 포트를 쓰도록 바꾸거나(예: `80`과 `8080`) 별도 `Pod`로 분리하세요.",
        "activeNodeIds": [
          "PortClash"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "PortClash"
        ],
        "stateChips": [
          "한 `Pod` 안의 두 컨테이너가 모두 `…"
        ]
      }
    ]
  },
  "multi-container-init-containers": {
    "title": "Init Container 실행 순서와 의존성 대기 패턴 아키텍처 흐름",
    "subtitle": "모든 initContainers가 순서대로 exit 0 종료를 마쳐야 Initialized 상태가 되고, 이후 메인 컨테이너들이 동시에 기동하는 흐름입니다.",
    "downloadHref": "/diagrams/drawio/multi-container-init-containers.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"multi-container-init-containers\" name=\"Init Container 실행 순서와 의존성 대기 패턴 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Start\" value=\"Pod 스케줄 완료 · 네트워크 · 볼륨 준비\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Init1\" value=\"initContainers 0 · 의존성 대기\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Init2\" value=\"initContainers 1 · 초기 파일 생성\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Retry\" value=\"Init:CrashLoopBackOff · res…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Ready\" value=\"Initialized: True\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"App1\" value=\"메인 앱 컨테이너\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"App2\" value=\"보조 컨테이너\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Start\" target=\"Init1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"exit 0\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Init1\" target=\"Init2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"0이 아닌 종료\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Init1\" target=\"Retry\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"exit 0\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Init2\" target=\"Ready\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Ready\" target=\"App1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Ready\" target=\"App2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Pod 스케줄 완료 · 네…",
        "caption": "Pod 스케줄 완료 · 네트워크 ·…",
        "activeNodeIds": [
          "Start"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Pod 스케줄 완료 · 네트워크…"
        ]
      },
      {
        "label": "initContainers…",
        "caption": "initContainers 0 · …",
        "activeNodeIds": [
          "Init1"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "initContainers 0 …"
        ]
      },
      {
        "label": "initContainers…",
        "caption": "initContainers 1 · … · Init:CrashLoopBackO…",
        "activeNodeIds": [
          "Init2",
          "Retry"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "initContainers 1 …",
          "Init:CrashLoopBac…"
        ]
      },
      {
        "label": "Initialized: T…",
        "caption": "Initialized: True",
        "activeNodeIds": [
          "Ready"
        ],
        "activeEdgeIds": [
          "e5",
          "e6"
        ],
        "stateChips": [
          "Initialized: True"
        ]
      },
      {
        "label": "메인 앱 컨테이너",
        "caption": "메인 앱 컨테이너 · 보조 컨테이너",
        "activeNodeIds": [
          "App1",
          "App2"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "메인 앱 컨테이너",
          "보조 컨테이너"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Init 컨테이너가 끝나지 않고 계속 떠 있게(`sleep 3600`) 만들어 앱 컨테이너가 영원히 `PodInitializing`에 갇힘 — 상시 실행되어야 하는 보조 프로세스는 `spec.containers`에 두거나, 네이티브 Sidecar(`initContainers` + `restartPolicy: Always`)로 선언하세요.",
        "activeNodeIds": [
          "Retry"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Retry"
        ],
        "stateChips": [
          "Init 컨테이너가 끝나지 않고 계속 떠 …"
        ]
      }
    ]
  },
  "multi-container-sidecar-adapter-ambassador": {
    "title": "Sidecar · Adapter · Ambassador 패턴과 네이티브 Sidecar 아키텍처 흐름",
    "subtitle": "네이티브 Sidecar는 일반 Init 이후 먼저 Ready 상태가 되고, 메인 앱과 Job이 완전히 끝난 뒤에야 역순으로 안전 종료됩니다.",
    "downloadHref": "/diagrams/drawio/multi-container-sidecar-adapter-ambassador.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"multi-container-sidecar-adapter-ambassador\" name=\"Sidecar · Adapter · Ambassador 패턴과 네이티브 Sidecar 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Init0\" value=\"일반 Init 컨테이너 · 작업 완료 후 exit…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Sidecar\" value=\"네이티브 Sidecar · restartPolic…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"MainApp\" value=\"메인 App 컨테이너 · 본 작업 실행\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"LegacyWarn\" value=\"일반 containers Sidecar · Job…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Graceful\" value=\"역순 안전 종료 · App 종료 후 Sidecar…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"JobDone\" value=\"Job Pod 상태 · Completed 정상 전환\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Init0\" target=\"Sidecar\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"startupProbe 통과\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Sidecar\" target=\"MainApp\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"SIGTERM 완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"MainApp\" target=\"Graceful\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Graceful\" target=\"JobDone\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"기존 한계 해결\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Sidecar\" target=\"LegacyWarn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "일반 Init 컨테이너 ·…",
        "caption": "일반 Init 컨테이너 · 작업 완…",
        "activeNodeIds": [
          "Init0"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "일반 Init 컨테이너 · 작업…"
        ]
      },
      {
        "label": "네이티브 Sidecar ·…",
        "caption": "네이티브 Sidecar · rest…",
        "activeNodeIds": [
          "Sidecar"
        ],
        "activeEdgeIds": [
          "e2",
          "e5"
        ],
        "stateChips": [
          "네이티브 Sidecar · re…"
        ]
      },
      {
        "label": "메인 App 컨테이너 · …",
        "caption": "메인 App 컨테이너 · 본 작업 … · 일반 containers Sidec…",
        "activeNodeIds": [
          "MainApp",
          "LegacyWarn"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "메인 App 컨테이너 · 본 작…",
          "일반 containers Sid…"
        ]
      },
      {
        "label": "역순 안전 종료 · App…",
        "caption": "역순 안전 종료 · App 종료 후…",
        "activeNodeIds": [
          "Graceful"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "역순 안전 종료 · App 종료…"
        ]
      },
      {
        "label": "Job Pod 상태 · C…",
        "caption": "Job Pod 상태 · Comple…",
        "activeNodeIds": [
          "JobDone"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Job Pod 상태 · Comp…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `Pod` 루트의 `spec.restartPolicy: Never` 때문에 `initContainers`의 `restartPolicy: Always`도 무시될 것이라 오해 — `Job` 템플릿(`restartPolicy: Never` 또는 `OnFailure`) 안에서도 Sidecar에만 `restartPolicy: Always`를 그대로 쓰면 됩니다.",
        "activeNodeIds": [
          "LegacyWarn"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "LegacyWarn"
        ],
        "stateChips": [
          "`Pod` 루트의 `spec.restart…"
        ]
      }
    ]
  },
  "observability-probes-and-lifecycle": {
    "title": "Readiness · Liveness · Startup Probe 설계와 장애 복구 아키텍처 흐름",
    "subtitle": "startupProbe가 통과한 뒤에야 readinessProbe(트래픽 제어)와 livenessProbe(재시작 제어)가 각각 독립적으로 실행되는 흐름입니다.",
    "downloadHref": "/diagrams/drawio/observability-probes-and-lifecycle.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"observability-probes-and-lifecycle\" name=\"Readiness · Liveness · Startup Probe 설계와 장애 복구 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Start\" value=\"컨테이너 시작\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Startup\" value=\"startupProbe · 성공 여부\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Kill1\" value=\"컨테이너 재시작 · 기동 실패\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Readiness\" value=\"readinessProbe · 주기적 점검\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Liveness\" value=\"livenessProbe · 주기적 점검\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ReadyOn\" value=\"Ready: True · Service 트래픽 유입\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ReadyOff\" value=\"Ready: False · 엔드포인트 제외 · 재…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Kill2\" value=\"컨테이너 강제 재시작 · SIGTERM 후 SIG…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Start\" target=\"Startup\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"실패 횟수 초과\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Startup\" target=\"Kill1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"1회 성공 또는 미설정\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Startup\" target=\"Readiness\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"1회 성공 또는 미설정\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Startup\" target=\"Liveness\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"성공\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Readiness\" target=\"ReadyOn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"실패\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Readiness\" target=\"ReadyOff\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"실패 횟수 초과\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Liveness\" target=\"Kill2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "컨테이너 시작",
        "caption": "컨테이너 시작",
        "activeNodeIds": [
          "Start"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "컨테이너 시작"
        ]
      },
      {
        "label": "startupProbe ·…",
        "caption": "startupProbe · 성공 여부",
        "activeNodeIds": [
          "Startup"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "startupProbe · 성공…"
        ]
      },
      {
        "label": "컨테이너 재시작 · 기동 …",
        "caption": "컨테이너 재시작 · 기동 실패 · readinessProbe · 주기… · livenessProbe · 주기적…",
        "activeNodeIds": [
          "Kill1",
          "Readiness",
          "Liveness"
        ],
        "activeEdgeIds": [
          "e5",
          "e6",
          "e7"
        ],
        "stateChips": [
          "컨테이너 재시작 · 기동 실패",
          "readinessProbe · …",
          "livenessProbe · 주…"
        ]
      },
      {
        "label": "Ready: True · …",
        "caption": "Ready: True · Servi… · Ready: False · 엔드포인… · 컨테이너 강제 재시작 · SIGTE…",
        "activeNodeIds": [
          "ReadyOn",
          "ReadyOff",
          "Kill2"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Ready: True · Ser…",
          "Ready: False · 엔드…",
          "컨테이너 강제 재시작 · SIG…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `livenessProbe`나 `startupProbe`에 `successThreshold: 2`를 넣어 매니페스트 적용 오류 발생 — Liveness와 Startup Probe에서는 `successThreshold`를 빼거나 `1`로 유지하세요.",
        "activeNodeIds": [
          "Kill1",
          "ReadyOff",
          "Kill2"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Kill1",
          "ReadyOff",
          "Kill2"
        ],
        "stateChips": [
          "`livenessProbe`나 `start…"
        ]
      }
    ]
  },
  "observability-logs-and-metrics": {
    "title": "kubectl logs · events · top 기반 모니터링 아키텍처 흐름",
    "subtitle": "워커 노드의 kubelet과 metrics-server가 로그와 리소스 지표를 모아 kube-apiserver를 통해 kubectl 명령으로 전달하는 구조입니다.",
    "downloadHref": "/diagrams/drawio/observability-logs-and-metrics.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"observability-logs-and-metrics\" name=\"kubectl logs · events · top 기반 모니터링 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"App\" value=\"컨테이너 · stdout · stderr · cg…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Kubelet\" value=\"kubelet · 로그 프록시 · cAdvisor\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Metrics\" value=\"metrics-server · 15~60초 주기 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"kube-apiserver · 관측 API 허브\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CmdLogs\" value=\"kubectl logs · -c · -p 조회\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CmdEvents\" value=\"kubectl get events · --sort…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CmdTop\" value=\"kubectl top · 실시간 사용량\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"WarnNote\" value=\"주의: Event TTL 1시간 · 재시작 로그는…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"로그 · 지표 전달\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"App\" target=\"Kubelet\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"metrics.k8s.io\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Metrics\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"CmdLogs\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"CmdEvents\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"CmdTop\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"CmdEvents\" target=\"WarnNote\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"CmdLogs\" target=\"WarnNote\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"스크랩\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Kubelet\" target=\"Metrics\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e9\" value=\"로그 스트림\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Kubelet\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "컨테이너 · stdout …",
        "caption": "컨테이너 · stdout · std…",
        "activeNodeIds": [
          "App"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "컨테이너 · stdout · s…"
        ]
      },
      {
        "label": "kubelet · 로그 프…",
        "caption": "kubelet · 로그 프록시 · …",
        "activeNodeIds": [
          "Kubelet"
        ],
        "activeEdgeIds": [
          "e8",
          "e9"
        ],
        "stateChips": [
          "kubelet · 로그 프록시 …"
        ]
      },
      {
        "label": "metrics-server…",
        "caption": "metrics-server · 15… · kube-apiserver · 관측…",
        "activeNodeIds": [
          "Metrics",
          "API"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "metrics-server · …",
          "kube-apiserver · …"
        ]
      },
      {
        "label": "kubectl logs ·…",
        "caption": "kubectl logs · -c ·… · kubectl get events … · kubectl top · 실시간 사…",
        "activeNodeIds": [
          "CmdLogs",
          "CmdEvents",
          "CmdTop"
        ],
        "activeEdgeIds": [
          "e6",
          "e7"
        ],
        "stateChips": [
          "kubectl logs · -c…",
          "kubectl get event…",
          "kubectl top · 실시간…"
        ]
      },
      {
        "label": "주의: Event TTL …",
        "caption": "주의: Event TTL 1시간 ·…",
        "activeNodeIds": [
          "WarnNote"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "주의: Event TTL 1시간…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `kubectl top` 실행 시 `Metrics API not available` 오류가 뜨는데 문법 오류로 착각 — `kubectl get apiservices v1beta1.metrics.k8s.io`와 `kube-system`의 `metrics-server` 상태를 확인하고, 새 `Pod`는 30~60초 뒤 다시 조회하세요.",
        "activeNodeIds": [
          "WarnNote"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "WarnNote"
        ],
        "stateChips": [
          "`kubectl top` 실행 시 `Met…"
        ]
      }
    ]
  },
  "observability-debugging-and-ephemeral": {
    "title": "CrashLoopBackOff · Pending · kubectl debug 장애 진단 아키텍처 흐름",
    "subtitle": "Pod 이상 상태에 따라 describe, logs -p, Ephemeral Container, --copy-to 사본 디버깅으로 분기하는 장애 진단 흐름입니다.",
    "downloadHref": "/diagrams/drawio/observability-debugging-and-ephemeral.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"observability-debugging-and-ephemeral\" name=\"CrashLoopBackOff · Pending · kubectl debug 장애 진단 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Status\" value=\"Pod 이상 상태 감지 · kubectl get …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pending\" value=\"Pending · 스케줄링 실패\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ImageCfg\" value=\"ImagePullBackOff / · Create…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Crash\" value=\"CrashLoopBackOff · 실행 후 종료\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"FixPending\" value=\"자원 · Taint · PVC 확인\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"FixCfg\" value=\"이미지 · Secret · ConfigMap 확인\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Branch\" value=\"접속 가능 여부\" style=\"rhombus;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Ephemeral\" value=\"kubectl debug --target · Ep…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CopyTo\" value=\"kubectl debug --copy-to · 사…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Status\" target=\"Pending\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Status\" target=\"ImageCfg\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Status\" target=\"Crash\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"describe Events\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pending\" target=\"FixPending\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"describe Events\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"ImageCfg\" target=\"FixCfg\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"logs -p 및 Exit Co…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Crash\" target=\"Branch\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"셸 없음 Distroless\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Branch\" target=\"Ephemeral\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"기동 즉시 종료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Branch\" target=\"CopyTo\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Pod 이상 상태 감지 ·…",
        "caption": "Pod 이상 상태 감지 · kube…",
        "activeNodeIds": [
          "Status"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3"
        ],
        "stateChips": [
          "Pod 이상 상태 감지 · ku…"
        ]
      },
      {
        "label": "Pending · 스케줄링…",
        "caption": "Pending · 스케줄링 실패 · ImagePullBackOff / … · CrashLoopBackOff · …",
        "activeNodeIds": [
          "Pending",
          "ImageCfg",
          "Crash"
        ],
        "activeEdgeIds": [
          "e4",
          "e5",
          "e6"
        ],
        "stateChips": [
          "Pending · 스케줄링 실패",
          "ImagePullBackOff …",
          "CrashLoopBackOff …"
        ]
      },
      {
        "label": "자원 · Taint · P…",
        "caption": "자원 · Taint · PVC 확인 · 이미지 · Secret · Conf… · 접속 가능 여부",
        "activeNodeIds": [
          "FixPending",
          "FixCfg",
          "Branch"
        ],
        "activeEdgeIds": [
          "e7",
          "e8"
        ],
        "stateChips": [
          "자원 · Taint · PVC …",
          "이미지 · Secret · Co…",
          "접속 가능 여부"
        ]
      },
      {
        "label": "kubectl debug …",
        "caption": "kubectl debug --tar… · kubectl debug --cop…",
        "activeNodeIds": [
          "Ephemeral",
          "CopyTo"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "kubectl debug --t…",
          "kubectl debug --c…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `kubectl debug`로 만든 `--copy-to` 또는 `node/...` 디버그 `Pod`를 지우지 않고 방치 — 원인을 찾자마자 `kubectl delete pod <debug-pod>`로 정리하고 `kubectl get pods`로 확인하세요.",
        "activeNodeIds": [
          "Pending",
          "ImageCfg",
          "Crash"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Pending",
          "ImageCfg",
          "Crash"
        ],
        "stateChips": [
          "`kubectl debug`로 만든 `--…"
        ]
      }
    ]
  },
  "pod-design-labels-selectors-annotations": {
    "title": "Labels · Selectors · Annotations 쿼리와 객체 필터링 아키텍처 흐름",
    "subtitle": "하나의 Pod에 붙은 labels를 Service, Deployment, kubectl CLI가 각자의 셀렉터 규칙으로 선택하고, annotations는 참고용으로 분리되는 구조입니다.",
    "downloadHref": "/diagrams/drawio/pod-design-labels-selectors-annotations.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"pod-design-labels-selectors-annotations\" name=\"Labels · Selectors · Annotations 쿼리와 객체 필터링 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"368\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Pod\" value=\"Pod metadata.labels · app…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"156\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Svc\" value=\"Service spec.selector · 단…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"39\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Deploy\" value=\"Deployment spec.selector …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"117\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Cli\" value=\"kubectl get -l · Set · Eq…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"195\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Ann\" value=\"metadata.annotations · 비식…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"273\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SvcWarn\" value=\"주의: Service selector는 · m…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"156\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"키-값 일치\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pod\" target=\"Svc\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"In · NotIn · Exis…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pod\" target=\"Deploy\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"즉시 CLI 검색\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pod\" target=\"Cli\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"설명 · 변경 이력\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Pod\" target=\"Ann\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"스키마 차이\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Svc\" target=\"SvcWarn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Pod metadata.l…",
        "caption": "Pod metadata.labels…",
        "activeNodeIds": [
          "Pod"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "Pod metadata.labe…"
        ]
      },
      {
        "label": "Service spec.s…",
        "caption": "Service spec.select… · Deployment spec.sel… · kubectl get -l · Se… · metadata.annotation…",
        "activeNodeIds": [
          "Svc",
          "Deploy",
          "Cli",
          "Ann"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "Service spec.sele…",
          "Deployment spec.s…",
          "kubectl get -l · …"
        ]
      },
      {
        "label": "주의: Service se…",
        "caption": "주의: Service selecto…",
        "activeNodeIds": [
          "SvcWarn"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "주의: Service selec…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `Service` 매니페스트에 `Deployment`처럼 `spec.selector.matchLabels`를 적었다가 적용 오류 발생 — `Service`에서는 `spec.selector` 바로 아래에 `app: web`처럼 키-값을 직접 적으세요.",
        "activeNodeIds": [
          "SvcWarn"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "SvcWarn"
        ],
        "stateChips": [
          "`Service` 매니페스트에 `Deplo…"
        ]
      }
    ]
  },
  "pod-design-rolling-blue-green-canary": {
    "title": "Rolling Update · Recreate · Blue/Green · Canary 전략 아키텍처 흐름",
    "subtitle": "Blue/Green은 Service 셀렉터로 버전을 즉시 바꾸고, Canary는 공통 라벨을 통해 Deployment의 replicas 비율대로 트래픽을 나눕니다.",
    "downloadHref": "/diagrams/drawio/pod-design-rolling-blue-green-canary.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"pod-design-rolling-blue-green-canary\" name=\"Rolling Update · Recreate · Blue/Green · Canary 전략 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"368\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"SvcBG\" value=\"Service · version=green 선택\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"117\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SvcCan\" value=\"Service · 공통 app=web 선택\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"195\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Blue\" value=\"Deployment blue · 대기 · 롤백용\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"39\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Green\" value=\"Deployment green · 100% 트…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"117\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Stable\" value=\"Deployment stable · repli…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"195\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Can\" value=\"Deployment canary · repli…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"273\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CanWarn\" value=\"주의: Deployment 간 · matchL…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"400\" y=\"156\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"기존 차단\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"SvcBG\" target=\"Blue\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"스위치 전환\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SvcBG\" target=\"Green\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SvcCan\" target=\"Stable\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SvcCan\" target=\"Can\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Stable\" target=\"CanWarn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Can\" target=\"CanWarn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Service · vers…",
        "caption": "Service · version=g… · Service · 공통 app=we…",
        "activeNodeIds": [
          "SvcBG",
          "SvcCan"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "Service · version…",
          "Service · 공통 app=…"
        ]
      },
      {
        "label": "Deployment blu…",
        "caption": "Deployment blue · 대… · Deployment green · … · Deployment stable ·… · Deployment canary ·…",
        "activeNodeIds": [
          "Blue",
          "Green",
          "Stable",
          "Can"
        ],
        "activeEdgeIds": [
          "e5",
          "e6"
        ],
        "stateChips": [
          "Deployment blue ·…",
          "Deployment green …",
          "Deployment stable…"
        ]
      },
      {
        "label": "주의: Deployment…",
        "caption": "주의: Deployment 간 · …",
        "activeNodeIds": [
          "CanWarn"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "주의: Deployment 간 …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: Blue/Green 전환 시 `kubectl set selector`에 기존 `app=web`을 빼고 `version=green`만 적어 다른 앱까지 묶임 — 수정 전 `kubectl get svc <name> -o yaml`로 기존 `selector` 키를 확인하고 `app=web,version=green`처럼 전부 유지하세요.",
        "activeNodeIds": [
          "CanWarn"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "CanWarn"
        ],
        "stateChips": [
          "Blue/Green 전환 시 `kubect…"
        ]
      }
    ]
  },
  "pod-design-jobs-and-cronjobs": {
    "title": "Job(completions/parallelism/backoffLimit) · CronJob 스케줄링 아키텍처 흐름",
    "subtitle": "CronJob이 주기적으로 Job을 만들고, Job은 completions·parallelism·restartPolicy·backoffLimit 규칙에 따라 Pod를 실행하고 종료합니다.",
    "downloadHref": "/diagrams/drawio/pod-design-jobs-and-cronjobs.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"pod-design-jobs-and-cronjobs\" name=\"Job(completions/parallelism/backoffLimit) · CronJob 스케줄링 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Cron\" value=\"CronJob · schedule · concur…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Job\" value=\"Job · completions 4 · paral…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pod1\" value=\"Pod #1 실행 · exit 0 성공\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pod2\" value=\"Pod #2 실행 · exit 1 실패\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Failed\" value=\"Job Failed 상태 · 강제 종료\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"NewPod\" value=\"새 Pod 생성 · 실패 기록 보존\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"SamePod\" value=\"같은 Pod 내 재시작 · RESTARTS 증가\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"주기마다 생성\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Cron\" target=\"Job\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Job\" target=\"Pod1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Job\" target=\"Pod2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"restartPolicy: Ne…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pod2\" target=\"NewPod\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"restartPolicy: On…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pod2\" target=\"SamePod\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"backoffLimit · de…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Job\" target=\"Failed\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "CronJob · sche…",
        "caption": "CronJob · schedule …",
        "activeNodeIds": [
          "Cron"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "CronJob · schedul…"
        ]
      },
      {
        "label": "Job · completi…",
        "caption": "Job · completions 4…",
        "activeNodeIds": [
          "Job"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e6"
        ],
        "stateChips": [
          "Job · completions…"
        ]
      },
      {
        "label": "Pod #1 실행 · ex…",
        "caption": "Pod #1 실행 · exit 0 … · Pod #2 실행 · exit 1 … · Job Failed 상태 · 강제 …",
        "activeNodeIds": [
          "Pod1",
          "Pod2",
          "Failed"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "Pod #1 실행 · exit …",
          "Pod #2 실행 · exit …",
          "Job Failed 상태 · 강…"
        ]
      },
      {
        "label": "새 Pod 생성 · 실패 …",
        "caption": "새 Pod 생성 · 실패 기록 보존 · 같은 Pod 내 재시작 · REST…",
        "activeNodeIds": [
          "NewPod",
          "SamePod"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "새 Pod 생성 · 실패 기록 …",
          "같은 Pod 내 재시작 · RE…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `Job`/`CronJob`의 `Pod` 템플릿에 `restartPolicy: Always`를 쓰거나 생략해 적용 실패 — YAML을 직접 쓸 때는 `spec.template.spec.restartPolicy: Never`를 꼭 적으세요(`kubectl create job`은 자동 추가).",
        "activeNodeIds": [
          "Pod2",
          "Failed"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Pod2",
          "Failed"
        ],
        "stateChips": [
          "`Job`/`CronJob`의 `Pod` …"
        ]
      }
    ]
  },
  "pod-design-scheduling-constraints": {
    "title": "NodeSelector · Taints/Tolerations · Node/Pod Affinity 아키텍처 흐름",
    "subtitle": "kube-scheduler가 Filtering(Taint, nodeSelector, required Affinity)으로 후보 노드를 거른 뒤 Scoring 점수로 최종 노드를 고르는 과정입니다.",
    "downloadHref": "/diagrams/drawio/pod-design-scheduling-constraints.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"pod-design-scheduling-constraints\" name=\"NodeSelector · Taints/Tolerations · Node/Pod Affinity 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"644\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Pod\" value=\"Pod 생성 · 스케줄링 대기\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Taint\" value=\"Taint · Toleration 검사 · 허용 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Hard\" value=\"nodeSelector · required Aff…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Res\" value=\"리소스 requests · · topologyKe…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pref\" value=\"preferred Affinity 가산점 · Pr…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pending\" value=\"조건 불일치 시 · Pod Pending 정체\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Bind\" value=\"최고점 노드 선택 · 바인딩 및 kubelet 실행\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"530\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pod\" target=\"Taint\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Taint\" target=\"Hard\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Hard\" target=\"Res\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"통과\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Res\" target=\"Pref\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"후보 노드 없음\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Res\" target=\"Pending\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pref\" target=\"Bind\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Pod 생성 · 스케줄링 …",
        "caption": "Pod 생성 · 스케줄링 대기",
        "activeNodeIds": [
          "Pod"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Pod 생성 · 스케줄링 대기"
        ]
      },
      {
        "label": "Taint · Tolera…",
        "caption": "Taint · Toleration …",
        "activeNodeIds": [
          "Taint"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "Taint · Toleratio…"
        ]
      },
      {
        "label": "nodeSelector ·…",
        "caption": "nodeSelector · requ…",
        "activeNodeIds": [
          "Hard"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "nodeSelector · re…"
        ]
      },
      {
        "label": "리소스 requests ·…",
        "caption": "리소스 requests · · to…",
        "activeNodeIds": [
          "Res"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "리소스 requests · · …"
        ]
      },
      {
        "label": "preferred Affi…",
        "caption": "preferred Affinity … · 조건 불일치 시 · Pod Pend…",
        "activeNodeIds": [
          "Pref",
          "Pending"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "preferred Affinit…",
          "조건 불일치 시 · Pod Pe…"
        ]
      },
      {
        "label": "최고점 노드 선택 · 바인…",
        "caption": "최고점 노드 선택 · 바인딩 및 k…",
        "activeNodeIds": [
          "Bind"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "최고점 노드 선택 · 바인딩 및…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `Pod`에 `tolerations`만 넣으면 해당 Taint 노드로 무조건 배치될 거라 가정 — 특정 노드 집합에만 전담 배치하려면 `tolerations`와 `nodeSelector`(또는 `nodeAffinity`)를 꼭 같이 쓰세요.",
        "activeNodeIds": [
          "Taint",
          "Pending"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Taint",
          "Pending"
        ],
        "stateChips": [
          "`Pod`에 `tolerations`만 넣…"
        ]
      }
    ]
  },
  "services-networking-service-types": {
    "title": "ClusterIP · NodePort · LoadBalancer와 Endpoints 연결 구조 아키텍처 흐름",
    "subtitle": "외부 요청은 kube-proxy를 거쳐 Service가 EndpointSlice에 등록한 Ready 상태의 Pod로만 전달됩니다.",
    "downloadHref": "/diagrams/drawio/services-networking-service-types.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"services-networking-service-types\" name=\"ClusterIP · NodePort · LoadBalancer와 Endpoints 연결 구조 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Client\" value=\"외부 클라이언트 · NodeIP:30080 또는 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Svc\" value=\"Service: web-svc · ClusterI…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Proxy\" value=\"kube-proxy · iptables 또는 IP…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"EP\" value=\"EndpointSlice · Ready 상태 Po…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pod1\" value=\"Pod web-1 (Ready) · targetP…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pod2\" value=\"Pod web-2 (NotReady) · Read…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"port: 80\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Client\" target=\"Proxy\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"라벨 감시\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Svc\" target=\"EP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"규칙 참조\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Proxy\" target=\"EP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"트래픽 전달\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"EP\" target=\"Pod1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"주소록 제외\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"EP\" target=\"Pod2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "외부 클라이언트 · Nod…",
        "caption": "외부 클라이언트 · NodeIP:3… · Service: web-svc · …",
        "activeNodeIds": [
          "Client",
          "Svc"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "외부 클라이언트 · NodeIP…",
          "Service: web-svc …"
        ]
      },
      {
        "label": "kube-proxy · i…",
        "caption": "kube-proxy · iptabl… · EndpointSlice · Rea…",
        "activeNodeIds": [
          "Proxy",
          "EP"
        ],
        "activeEdgeIds": [
          "e3",
          "e4",
          "e5"
        ],
        "stateChips": [
          "kube-proxy · ipta…",
          "EndpointSlice · R…"
        ]
      },
      {
        "label": "Pod web-1 (Rea…",
        "caption": "Pod web-1 (Ready) ·… · Pod web-2 (NotReady…",
        "activeNodeIds": [
          "Pod1",
          "Pod2"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Pod web-1 (Ready)…",
          "Pod web-2 (NotRea…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `targetPort`에 컨테이너 포트(`8080`) 대신 `Service`의 `port`(`80`)를 적어 `Connection refused` 발생 — `kubectl get pod <name> -o jsonpath='{.spec.containers[*].ports}'`로 컨테이너 포트를 확인해 `targetPort`에 적으세요.",
        "activeNodeIds": [
          "Pod2"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Pod2"
        ],
        "stateChips": [
          "`targetPort`에 컨테이너 포트(`…"
        ]
      }
    ]
  },
  "services-networking-ingress-routing": {
    "title": "Ingress Host/Path 라우팅 · Rewrite · TLS 설정 아키텍처 흐름",
    "subtitle": "클라이언트의 HTTPS 요청은 Ingress Controller에서 인증서로 복호화된 뒤 호스트와 경로 규칙에 따라 내부 ClusterIP Service로 분기됩니다.",
    "downloadHref": "/diagrams/drawio/services-networking-ingress-routing.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"services-networking-ingress-routing\" name=\"Ingress Host/Path 라우팅 · Rewrite · TLS 설정 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"864\" pageHeight=\"236\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Client\" value=\"클라이언트 · HTTPS app.example.c…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"144\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TLS\" value=\"TLS Secret · app-tls-secret…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"344\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Rules\" value=\"라우팅 규칙 · /web -&gt; web-svc · …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"544\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Controller\" value=\"Ingress Controller Pod · in…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"44\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"WebSvc\" value=\"Service: web-svc · port: 80\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"244\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ApiSvc\" value=\"Service: api-svc · port: 80…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"444\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Fallback\" value=\"defaultBackend · 매칭 실패 시 폴백\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"644\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"443 요청\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Client\" target=\"Controller\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"/web\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Rules\" target=\"WebSvc\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"/api -&gt; /orders\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Rules\" target=\"ApiSvc\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"미매칭 요청\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Rules\" target=\"Fallback\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "클라이언트 · HTTPS …",
        "caption": "클라이언트 · HTTPS app.e… · TLS Secret · app-tl… · 라우팅 규칙 · /web -> we…",
        "activeNodeIds": [
          "Client",
          "TLS",
          "Rules"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3",
          "e4"
        ],
        "stateChips": [
          "클라이언트 · HTTPS app…",
          "TLS Secret · app-…",
          "라우팅 규칙 · /web -> …"
        ]
      },
      {
        "label": "Ingress Contro…",
        "caption": "Ingress Controller … · Service: web-svc · … · Service: api-svc · … · defaultBackend · 매칭…",
        "activeNodeIds": [
          "Controller",
          "WebSvc",
          "ApiSvc",
          "Fallback"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Ingress Controlle…",
          "Service: web-svc …",
          "Service: api-svc …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `spec.ingressClassName`을 빠뜨렸는데 기본 `IngressClass`도 없어 `Ingress`가 전혀 동작하지 않음 — 항상 `kubectl get ingressclass`로 클래스 이름을 확인해 `spec.ingressClassName`에 꼭 적으세요.",
        "activeNodeIds": [
          "Fallback"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Fallback"
        ],
        "stateChips": [
          "`spec.ingressClassName`…"
        ]
      }
    ]
  },
  "services-networking-network-policies": {
    "title": "NetworkPolicy Ingress/Egress 격리와 AND/OR 셀렉터 규칙 아키텍처 흐름",
    "subtitle": "Ingress와 Egress가 모두 격리된 api Pod는 AND 조건에 맞는 frontend 트래픽만 받고, db와 CoreDNS 53번 포트로만 나갑니다.",
    "downloadHref": "/diagrams/drawio/services-networking-network-policies.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"services-networking-network-policies\" name=\"NetworkPolicy Ingress/Egress 격리와 AND/OR 셀렉터 규칙 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Rogue\" value=\"rogue-client · ns: default\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"FE\" value=\"frontend Pod · ns: web, app…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"api Pod (app=api) · Ingress…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DB\" value=\"db Pod (app=db) · TCP 5432\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"DNS\" value=\"CoreDNS · kube-system · k8s…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"차단됨\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Rogue\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"TCP 8080 허용 (AND)\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"FE\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"TCP 5432 허용\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"DB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"UDP/TCP 53 허용\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"DNS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "rogue-client ·…",
        "caption": "rogue-client · ns: … · frontend Pod · ns: …",
        "activeNodeIds": [
          "Rogue",
          "FE"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "rogue-client · ns…",
          "frontend Pod · ns…"
        ]
      },
      {
        "label": "api Pod (app=a…",
        "caption": "api Pod (app=api) ·…",
        "activeNodeIds": [
          "API"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "api Pod (app=api)…"
        ]
      },
      {
        "label": "db Pod (app=db…",
        "caption": "db Pod (app=db) · T… · CoreDNS · kube-syst…",
        "activeNodeIds": [
          "DB",
          "DNS"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "db Pod (app=db) ·…",
          "CoreDNS · kube-sy…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `from` 아래 `namespaceSelector`와 `podSelector` 앞에 모두 `-`를 붙여 `AND`가 아닌 `OR`로 잘못 열림 — 특정 네임스페이스의 특정 `Pod`만 고를(`AND`) 때는 `namespaceSelector` 앞에만 `-`를 적고, `podSelector` 앞 `-`는 빼세요.",
        "activeNodeIds": [
          "Rogue"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Rogue"
        ],
        "stateChips": [
          "`from` 아래 `namespaceSel…"
        ]
      }
    ]
  },
  "services-networking-dns-and-troubleshooting": {
    "title": "CoreDNS 구조와 서비스 연결 장애 빠른 검증법 아키텍처 흐름",
    "subtitle": "App Pod의 서비스 요청은 CoreDNS 해석과 ClusterIP, Endpoints를 거쳐 대상 Pod로 이어지며 장애 시 1단계부터 4단계 순으로 계층을 분리해 진단합니다.",
    "downloadHref": "/diagrams/drawio/services-networking-dns-and-troubleshooting.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"services-networking-dns-and-troubleshooting\" name=\"CoreDNS 구조와 서비스 연결 장애 빠른 검증법 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"App\" value=\"App Pod (ns: dev) · /etc/re…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Fail\" value=\"연결 실패 시 · 1단계 -&gt; 2단계 -&gt; 3단계…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CoreDNS\" value=\"CoreDNS (ns: kube-system) ·…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Target\" value=\"1단계: 대상 Pod (ns: prod) · 10…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ClusterIP\" value=\"3단계: Service ClusterIP:80 ·…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"EP\" value=\"Endpoints / EndpointSlice ·…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"4단계: 이름 해석 (UDP/T…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"App\" target=\"CoreDNS\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"ClusterIP 반환\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CoreDNS\" target=\"ClusterIP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"2단계: 주소록 조회\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"ClusterIP\" target=\"EP\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"targetPort: 8080\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"EP\" target=\"Target\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"1단계: Pod IP 직접 호출…\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"App\" target=\"Target\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "App Pod (ns: d…",
        "caption": "App Pod (ns: dev) ·… · 연결 실패 시 · 1단계 -> 2단…",
        "activeNodeIds": [
          "App",
          "Fail"
        ],
        "activeEdgeIds": [
          "e1",
          "e5"
        ],
        "stateChips": [
          "App Pod (ns: dev)…",
          "연결 실패 시 · 1단계 -> …"
        ]
      },
      {
        "label": "CoreDNS (ns: k…",
        "caption": "CoreDNS (ns: kube-s… · 1단계: 대상 Pod (ns: pr…",
        "activeNodeIds": [
          "CoreDNS",
          "Target"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "CoreDNS (ns: kube…",
          "1단계: 대상 Pod (ns: …"
        ]
      },
      {
        "label": "3단계: Service C…",
        "caption": "3단계: Service Cluste…",
        "activeNodeIds": [
          "ClusterIP"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "3단계: Service Clus…"
        ]
      },
      {
        "label": "Endpoints / En…",
        "caption": "Endpoints / Endpoin…",
        "activeNodeIds": [
          "EP"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "Endpoints / Endpo…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 다른 네임스페이스(`prod`)의 `Service`를 `dev` `Pod`에서 `http://api-svc`로만 불러 `NXDOMAIN` 에러 발생 — 다른 네임스페이스 `Service`는 반드시 `api-svc.prod`나 전체 주소 `api-svc.prod.svc.cluster.local`로 호출하세요.",
        "activeNodeIds": [
          "Fail"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Fail"
        ],
        "stateChips": [
          "다른 네임스페이스(`prod`)의 `Ser…"
        ]
      }
    ]
  },
  "state-persistence-volumes-and-pv-pvc": {
    "title": "PV · PVC 바인딩 생명주기와 AccessModes 아키텍처 흐름",
    "subtitle": "Pod는 같은 네임스페이스의 PVC를 마운트하고, PVC는 용량과 접근 모드·StorageClass가 맞는 클러스터 PV와 1:1로 바인딩됩니다.",
    "downloadHref": "/diagrams/drawio/state-persistence-volumes-and-pv-pvc.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"state-persistence-volumes-and-pv-pvc\" name=\"PV · PVC 바인딩 생명주기와 AccessModes 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Pod\" value=\"Pod: web-app · mountPath: /…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PVC\" value=\"PVC: pvc-data · requests: 2…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Prot\" value=\"Finalizer 보호 · Pod 사용 중이면 T…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PV\" value=\"PV: pv-data · capacity: 5Gi…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Disk\" value=\"실제 백엔드 스토리지 · hostPath / NF…\" style=\"shape=cylinder3;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"claimName 참조\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pod\" target=\"PVC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"pvc-protection\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"PVC\" target=\"Prot\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"물리 저장소 연결\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PV\" target=\"Disk\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"1:1 Bound · 용량·모드…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PVC\" target=\"PV\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Pod: web-app ·…",
        "caption": "Pod: web-app · moun…",
        "activeNodeIds": [
          "Pod"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "Pod: web-app · mo…"
        ]
      },
      {
        "label": "PVC: pvc-data …",
        "caption": "PVC: pvc-data · req…",
        "activeNodeIds": [
          "PVC"
        ],
        "activeEdgeIds": [
          "e2",
          "e4"
        ],
        "stateChips": [
          "PVC: pvc-data · r…"
        ]
      },
      {
        "label": "Finalizer 보호 ·…",
        "caption": "Finalizer 보호 · Pod … · PV: pv-data · capac…",
        "activeNodeIds": [
          "Prot",
          "PV"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Finalizer 보호 · Po…",
          "PV: pv-data · cap…"
        ]
      },
      {
        "label": "실제 백엔드 스토리지 · …",
        "caption": "실제 백엔드 스토리지 · hostP…",
        "activeNodeIds": [
          "Disk"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "실제 백엔드 스토리지 · hos…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `PVC`에서 `storageClassName`을 비웠는데 `PV`의 값이 `\"\"`나 `manual`이라 계속 `Pending`에 멈춤 — 정적 `PV`에 붙일 때는 `PV`와 `PVC` 양쪽에 같은 `storageClassName`(또는 둘 다 `\"\"`)을 적으세요.",
        "activeNodeIds": [
          "Prot"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Prot"
        ],
        "stateChips": [
          "`PVC`에서 `storageClassNa…"
        ]
      }
    ]
  },
  "state-persistence-storageclass-dynamic": {
    "title": "StorageClass 동적 프로비저닝과 ReclaimPolicy 아키텍처 흐름",
    "subtitle": "WaitForFirstConsumer가 설정된 StorageClass는 Pod가 노드에 스케줄링될 때까지 PVC를 Pending으로 두었다가 해당 영역에 디스크와 PV를 생성해 바인딩합니다.",
    "downloadHref": "/diagrams/drawio/state-persistence-storageclass-dynamic.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"state-persistence-storageclass-dynamic\" name=\"StorageClass 동적 프로비저닝과 ReclaimPolicy 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"SC\" value=\"StorageClass: fast-ssd · re…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pod\" value=\"Pod 생성 · PVC 마운트 요청\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PVC\" value=\"PVC 생성 (Pending) · 첫 Pod 스케…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Sched\" value=\"kube-scheduler · 최적 노드 및 Zo…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CSI\" value=\"CSI Provisioner · Zone-A에 1…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Mounted\" value=\"Pod 정상 실행 · 볼륨 마운트 완료\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"클래스 참조\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SC\" target=\"PVC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Pod\" target=\"Sched\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Consumer 대기\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"PVC\" target=\"Sched\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"위치 결정 전달\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Sched\" target=\"CSI\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"1:1 Bound 완료\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CSI\" target=\"Mounted\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "StorageClass: …",
        "caption": "StorageClass: fast-… · Pod 생성 · PVC 마운트 요청",
        "activeNodeIds": [
          "SC",
          "Pod"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "StorageClass: fas…",
          "Pod 생성 · PVC 마운트 …"
        ]
      },
      {
        "label": "PVC 생성 (Pendin…",
        "caption": "PVC 생성 (Pending) · … · kube-scheduler · 최적…",
        "activeNodeIds": [
          "PVC",
          "Sched"
        ],
        "activeEdgeIds": [
          "e3",
          "e4"
        ],
        "stateChips": [
          "PVC 생성 (Pending) …",
          "kube-scheduler · …"
        ]
      },
      {
        "label": "CSI Provisione…",
        "caption": "CSI Provisioner · Z…",
        "activeNodeIds": [
          "CSI"
        ],
        "activeEdgeIds": [
          "e5"
        ],
        "stateChips": [
          "CSI Provisioner ·…"
        ]
      },
      {
        "label": "Pod 정상 실행 · 볼륨…",
        "caption": "Pod 정상 실행 · 볼륨 마운트 …",
        "activeNodeIds": [
          "Mounted"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Pod 정상 실행 · 볼륨 마운…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `WaitForFirstConsumer` `StorageClass`로 `PVC`만 만든 뒤 `Pending` 상태만 보고 바인딩 실패로 착각함 — `kubectl describe pvc` 이벤트에서 `waiting for first consumer` 문구를 확인한 뒤, 이 `PVC`를 쓰는 `Pod`를 띄우세요.",
        "activeNodeIds": [
          "PVC"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "PVC"
        ],
        "stateChips": [
          "`WaitForFirstConsumer` …"
        ]
      }
    ]
  },
  "state-persistence-stateful-patterns": {
    "title": "subPath 마운트 · ReadOnly · StatefulSet 볼륨 개요 아키텍처 흐름",
    "subtitle": "subPath는 기존 디렉터리 파일을 보존한 채 단일 파일만 읽기 전용으로 끼워 넣으며, StatefulSet은 Headless Service와 volumeClaimTemplates로 각 Pod에 전용 PVC를 연결합니다.",
    "downloadHref": "/diagrams/drawio/state-persistence-stateful-patterns.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"state-persistence-stateful-patterns\" name=\"subPath 마운트 · ReadOnly · StatefulSet 볼륨 개요 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"740\" pageHeight=\"286\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"CM\" value=\"ConfigMap · app.conf 보유\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"WarnReload\" value=\"subPath 마운트는 · ConfigMap …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"HL\" value=\"Headless Service · cluste…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"20\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Dir\" value=\"Pod /etc/nginx/conf.d/ · …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"37\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"W0\" value=\"Pod: web-0 · PVC: www-web…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"115\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"W1\" value=\"Pod: web-1 · PVC: www-web…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"210\" y=\"193\" width=\"154\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"subPath: app.conf…\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CM\" target=\"Dir\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"web-0.web-headless\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"HL\" target=\"W0\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"web-1.web-headless\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"HL\" target=\"W1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "ConfigMap · ap…",
        "caption": "ConfigMap · app.con… · subPath 마운트는 · Conf… · Headless Service · …",
        "activeNodeIds": [
          "CM",
          "WarnReload",
          "HL"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3"
        ],
        "stateChips": [
          "ConfigMap · app.c…",
          "subPath 마운트는 · Co…",
          "Headless Service …"
        ]
      },
      {
        "label": "Pod /etc/nginx…",
        "caption": "Pod /etc/nginx/conf… · Pod: web-0 · PVC: w… · Pod: web-1 · PVC: w…",
        "activeNodeIds": [
          "Dir",
          "W0",
          "W1"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Pod /etc/nginx/co…",
          "Pod: web-0 · PVC:…",
          "Pod: web-1 · PVC:…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: 단일 파일 `ConfigMap`을 마운트할 때 `subPath`를 빼먹어 `/etc/nginx/conf.d`의 기본 파일들이 전부 사라짐 — 기존 파일을 살린 채 파일 1개만 추가하려면 `mountPath`에 파일명까지 적고 `subPath: <key>`를 함께 쓰세요.",
        "activeNodeIds": [
          "WarnReload"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "WarnReload"
        ],
        "stateChips": [
          "단일 파일 `ConfigMap`을 마운트할…"
        ]
      }
    ]
  },
  "security-rbac-service-accounts": {
    "title": "ServiceAccount · 토큰 마운트 제어 · Pod 자격 증명 아키텍처 흐름",
    "subtitle": "ServiceAccount 토큰이 마운트된 Pod는 kubelet이 갱신해 주는 단기 JWT로 kube-apiserver에 인증하고, API 호출이 불필요한 Pod는 자동 마운트를 비활성화합니다.",
    "downloadHref": "/diagrams/drawio/security-rbac-service-accounts.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"security-rbac-service-accounts\" name=\"ServiceAccount · 토큰 마운트 제어 · Pod 자격 증명 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"SA\" value=\"serviceAccountName: metrics…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"NoMount\" value=\"일반 웹 Pod · automountService…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"TokenPath\" value=\"/var/run/secrets/.../token …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"kube-apiserver · JWT 서명·만료 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"RBAC\" value=\"RBAC 인가 확인 · system:service…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"Projected Volume\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SA\" target=\"TokenPath\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"RBAC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"HTTPS Bearer JWT\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"TokenPath\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "serviceAccount…",
        "caption": "serviceAccountName:… · 일반 웹 Pod · automoun…",
        "activeNodeIds": [
          "SA",
          "NoMount"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "serviceAccountNam…",
          "일반 웹 Pod · automo…"
        ]
      },
      {
        "label": "/var/run/secre…",
        "caption": "/var/run/secrets/..…",
        "activeNodeIds": [
          "TokenPath"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "/var/run/secrets/…"
        ]
      },
      {
        "label": "kube-apiserver…",
        "caption": "kube-apiserver · JW…",
        "activeNodeIds": [
          "API"
        ],
        "activeEdgeIds": [
          "e2"
        ],
        "stateChips": [
          "kube-apiserver · …"
        ]
      },
      {
        "label": "RBAC 인가 확인 · s…",
        "caption": "RBAC 인가 확인 · system…",
        "activeNodeIds": [
          "RBAC"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "RBAC 인가 확인 · syst…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `ServiceAccount` YAML에 `spec:`을 만들고 그 아래 `automountServiceAccountToken: false`를 적어 에러 발생 — `ServiceAccount`에서는 `metadata`와 같은 맨 바깥 줄에 `automountServiceAccountToken: false`를 적으세요.",
        "activeNodeIds": [
          "NoMount"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "NoMount"
        ],
        "stateChips": [
          "`ServiceAccount` YAML에 …"
        ]
      }
    ]
  },
  "security-rbac-roles-and-bindings": {
    "title": "Role · ClusterRole · RoleBinding · auth can-i 검증 아키텍처 흐름",
    "subtitle": "ServiceAccount의 실제 권한 범위는 Role이 아니라 연결에 쓰는 RoleBinding(네임스페이스 한정)과 ClusterRoleBinding(클러스터 전체)이 결정합니다.",
    "downloadHref": "/diagrams/drawio/security-rbac-roles-and-bindings.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"security-rbac-roles-and-bindings\" name=\"Role · ClusterRole · RoleBinding · auth can-i 검증 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"SA\" value=\"ServiceAccount · app-sa (ns…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Bad\" value=\"ClusterRoleBinding -&gt; Role …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"RB1\" value=\"RoleBinding · ns: dev\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"RB2\" value=\"RoleBinding · ns: dev\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CRB\" value=\"ClusterRoleBinding · 전역 연결\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Role\" value=\"Role · ns: dev 리소스만\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"CR\" value=\"ClusterRole · 공통 권한 또는 전역 리…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"권한 부여\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"RB1\" target=\"Role\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"dev 범위로 축소\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"RB2\" target=\"CR\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"전체 NS 및 nodes/pv\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"CRB\" target=\"CR\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SA\" target=\"RB1\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SA\" target=\"RB2\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"SA\" target=\"CRB\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "ServiceAccount…",
        "caption": "ServiceAccount · ap… · ClusterRoleBinding …",
        "activeNodeIds": [
          "SA",
          "Bad"
        ],
        "activeEdgeIds": [
          "e4",
          "e5",
          "e6"
        ],
        "stateChips": [
          "ServiceAccount · …",
          "ClusterRoleBindin…"
        ]
      },
      {
        "label": "RoleBinding · …",
        "caption": "RoleBinding · ns: d… · RoleBinding · ns: d… · ClusterRoleBinding …",
        "activeNodeIds": [
          "RB1",
          "RB2",
          "CRB"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3"
        ],
        "stateChips": [
          "RoleBinding · ns:…",
          "RoleBinding · ns:…",
          "ClusterRoleBindin…"
        ]
      },
      {
        "label": "Role · ns: dev…",
        "caption": "Role · ns: dev 리소스만 · ClusterRole · 공통 권한…",
        "activeNodeIds": [
          "Role",
          "CR"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Role · ns: dev 리소…",
          "ClusterRole · 공통 …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `Deployment`나 `NetworkPolicy` 규칙에 `apiGroups: [\"\"]`를 적거나 그룹명을 빼먹음 — `kubectl api-resources`로 API 그룹을 먼저 확인하거나 `kubectl create role --resource=deployments.apps`처럼 그룹을 붙여 만드세요.",
        "activeNodeIds": [
          "Bad"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Bad"
        ],
        "stateChips": [
          "`Deployment`나 `NetworkP…"
        ]
      }
    ]
  },
  "security-rbac-security-context-and-admission": {
    "title": "SecurityContext(runAsNonRoot/capabilities)와 Pod Security Standards 아키텍처 흐름",
    "subtitle": "Restricted 등급이 적용된 네임스페이스에서는 Pod Security Admission이 Pod와 Container 레벨의 SecurityContext 필수 조건 충족 여부를 검사해 위반 Pod를 차단합니다.",
    "downloadHref": "/diagrams/drawio/security-rbac-security-context-and-admission.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"security-rbac-security-context-and-admission\" name=\"SecurityContext(runAsNonRoot/capabilities)와 Pod Security Standards 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"NS\" value=\"Namespace: prod · enforce: …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PodSC\" value=\"Pod SecurityContext · runAs…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Gate\" value=\"Pod Security Admission · 생성…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ContSC\" value=\"Container SecurityContext ·…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Reject\" value=\"Blocked! · privileged 또는 ro…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"PodBox\" value=\"PodBox\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"NS\" target=\"Gate\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"위반 시 생성 거부\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Gate\" target=\"Reject\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"기준 통과\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Gate\" target=\"PodBox\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"하위 설정 덮어쓰기 가능\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"PodSC\" target=\"ContSC\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Namespace: pro…",
        "caption": "Namespace: prod · e… · Pod SecurityContext…",
        "activeNodeIds": [
          "NS",
          "PodSC"
        ],
        "activeEdgeIds": [
          "e1",
          "e4"
        ],
        "stateChips": [
          "Namespace: prod ·…",
          "Pod SecurityConte…"
        ]
      },
      {
        "label": "Pod Security A…",
        "caption": "Pod Security Admiss… · Container SecurityC…",
        "activeNodeIds": [
          "Gate",
          "ContSC"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "Pod Security Admi…",
          "Container Securit…"
        ]
      },
      {
        "label": "Blocked! · pri…",
        "caption": "Blocked! · privileg… · PodBox",
        "activeNodeIds": [
          "Reject",
          "PodBox"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "Blocked! · privil…",
          "PodBox"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `capabilities`나 `allowPrivilegeEscalation`을 `Pod` 레벨(`spec.securityContext`)에 적어 오류 발생 — 헷갈리면 `kubectl explain pod.spec.securityContext`와 `kubectl explain pod.spec.containers.securityContext`로 3초 만에 확인하세요.",
        "activeNodeIds": [
          "Reject"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Reject"
        ],
        "stateChips": [
          "`capabilities`나 `allowP…"
        ]
      }
    ]
  },
  "crd-helm-kustomize-crd-and-operators": {
    "title": "CustomResourceDefinition(CRD) 조회와 Operator 패턴 이해 아키텍처 흐름",
    "subtitle": "사용자가 제출한 CustomResource를 kube-apiserver가 검증해 저장하면 Operator가 변경을 감시해 하위 리소스를 자동 생성하고 복구합니다.",
    "downloadHref": "/diagrams/drawio/crd-helm-kustomize-crd-and-operators.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"crd-helm-kustomize-crd-and-operators\" name=\"CustomResourceDefinition(CRD) 조회와 Operator 패턴 이해 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"User\" value=\"사용자 요청 · kubectl apply -f c…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"kube-apiserver · CRD 경로 생성 …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"ETCD\" value=\"etcd · CustomResource 저장\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Ctrl\" value=\"Operator Pod · Watch 감시 · R…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Child\" value=\"네이티브 리소스 · Deployment · Ser…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Warn\" value=\"CRD 또는 RBAC 오류 · 하위 리소스 미생성…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"CR 생성 및 수정\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"User\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"검증 통과 데이터 저장\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"ETCD\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Watch 변경 이벤트\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"Ctrl\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"조율 요청 및 status 갱신\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Ctrl\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"생성 · 수정 · 복구\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"Child\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"권한 부족 또는 스펙 오류\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Ctrl\" target=\"Warn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "사용자 요청 · kubec…",
        "caption": "사용자 요청 · kubectl ap…",
        "activeNodeIds": [
          "User"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "사용자 요청 · kubectl …"
        ]
      },
      {
        "label": "kube-apiserver…",
        "caption": "kube-apiserver · CR…",
        "activeNodeIds": [
          "API"
        ],
        "activeEdgeIds": [
          "e2",
          "e3",
          "e5"
        ],
        "stateChips": [
          "kube-apiserver · …"
        ]
      },
      {
        "label": "etcd · CustomR…",
        "caption": "etcd · CustomResour… · Operator Pod · Watc… · 네이티브 리소스 · Deployme…",
        "activeNodeIds": [
          "ETCD",
          "Ctrl",
          "Child"
        ],
        "activeEdgeIds": [
          "e4",
          "e6"
        ],
        "stateChips": [
          "etcd · CustomReso…",
          "Operator Pod · Wa…",
          "네이티브 리소스 · Deploy…"
        ]
      },
      {
        "label": "CRD 또는 RBAC 오류…",
        "caption": "CRD 또는 RBAC 오류 · 하위…",
        "activeNodeIds": [
          "Warn"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "CRD 또는 RBAC 오류 · …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `kubectl delete crd`로 `CRD`를 지워도 기존 `CR` 데이터는 남을 거라고 생각함 — 시험이나 운영 환경에 미리 있는 `CRD`는 함부로 지우지 말고, `CR`만 수정하거나 새로 추가하세요.",
        "activeNodeIds": [
          "Warn"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Warn"
        ],
        "stateChips": [
          "`kubectl delete crd`로 `…"
        ]
      }
    ]
  },
  "crd-helm-kustomize-helm-lifecycle": {
    "title": "Helm Chart 설치 · values.yaml 오버라이드 · 업그레이드/롤백 아키텍처 흐름",
    "subtitle": "Helm v3 CLI가 차트와 오버라이드 값을 병합해 kube-apiserver에 적용하면 워크로드 리소스와 Secret 기반 리비전 이력이 함께 저장됩니다.",
    "downloadHref": "/diagrams/drawio/crd-helm-kustomize-helm-lifecycle.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"crd-helm-kustomize-helm-lifecycle\" name=\"Helm Chart 설치 · values.yaml 오버라이드 · 업그레이드/롤백 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"440\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Chart\" value=\"Chart 패키지 · Chart.yaml · te…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Values\" value=\"Values\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Engine\" value=\"Go 템플릿 렌더링 · 최종 YAML 생성\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Warn\" value=\"Warn\" style=\"rounded=1;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"API\" value=\"kube-apiserver · 매니페스트 검증 및…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Workloads\" value=\"워크로드 리소스 · Deployment · Ser…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Secret\" value=\"Release 이력 저장 · Secret sh.h…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Chart\" target=\"Engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"우선순위 병합\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Values\" target=\"Engine\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"install / upgrade\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Engine\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"Workloads\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"Revision 스냅샷 기록\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"API\" target=\"Secret\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"rollback 시 복원\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Secret\" target=\"API\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"업그레이드 시 주의\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Values\" target=\"Warn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "Chart 패키지 · Ch…",
        "caption": "Chart 패키지 · Chart.y… · Values",
        "activeNodeIds": [
          "Chart",
          "Values"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e7"
        ],
        "stateChips": [
          "Chart 패키지 · Chart…",
          "Values"
        ]
      },
      {
        "label": "Go 템플릿 렌더링 · 최…",
        "caption": "Go 템플릿 렌더링 · 최종 YAM… · Warn",
        "activeNodeIds": [
          "Engine",
          "Warn"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "Go 템플릿 렌더링 · 최종 Y…",
          "Warn"
        ]
      },
      {
        "label": "kube-apiserver…",
        "caption": "kube-apiserver · 매니…",
        "activeNodeIds": [
          "API"
        ],
        "activeEdgeIds": [
          "e4",
          "e5"
        ],
        "stateChips": [
          "kube-apiserver · …"
        ]
      },
      {
        "label": "워크로드 리소스 · Dep…",
        "caption": "워크로드 리소스 · Deployme… · Release 이력 저장 · Sec…",
        "activeNodeIds": [
          "Workloads",
          "Secret"
        ],
        "activeEdgeIds": [
          "e6"
        ],
        "stateChips": [
          "워크로드 리소스 · Deploy…",
          "Release 이력 저장 · S…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `helm list`를 실행했는데 목록이 비어 있어 차트가 없다고 판단함 — 전체 `Release`를 찾을 때는 항상 `helm list -A -a`를 실행하세요.",
        "activeNodeIds": [
          "Warn"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Warn"
        ],
        "stateChips": [
          "`helm list`를 실행했는데 목록이 …"
        ]
      }
    ]
  },
  "crd-helm-kustomize-kustomize-overlays": {
    "title": "Kustomize Base/Overlay와 kubectl apply -k 패치 관리 아키텍처 흐름",
    "subtitle": "공통 base 리소스와 환경별 overlay 규칙을 kubectl kustomize로 합성하면 해시 접미사와 패치가 반영된 순수 YAML이 클러스터에 적용됩니다.",
    "downloadHref": "/diagrams/drawio/crd-helm-kustomize-kustomize-overlays.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"crd-helm-kustomize-kustomize-overlays\" name=\"Kustomize Base/Overlay와 kubectl apply -k 패치 관리 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"542\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Base\" value=\"base/ 디렉터리 · deployment.yam…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Overlay\" value=\"overlays/prod/ · namespace …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Gen\" value=\"Generator · ConfigMap · Sec…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Render\" value=\"kubectl kustomize · 최종 YAML…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Apply\" value=\"kubectl apply -k · kube-api…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"326\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Warn\" value=\"-f 사용 또는 commonLabels · 셀렉터…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"428\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"resources 참조\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Base\" target=\"Overlay\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"해시 이름 자동 치환\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Gen\" target=\"Render\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"diff 확인 후\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Render\" target=\"Apply\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"플래그·라벨 실수 시\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Apply\" target=\"Warn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Overlay\" target=\"Gen\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Overlay\" target=\"Render\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "base/ 디렉터리 · d…",
        "caption": "base/ 디렉터리 · deploy…",
        "activeNodeIds": [
          "Base"
        ],
        "activeEdgeIds": [
          "e1"
        ],
        "stateChips": [
          "base/ 디렉터리 · depl…"
        ]
      },
      {
        "label": "overlays/prod/…",
        "caption": "overlays/prod/ · na…",
        "activeNodeIds": [
          "Overlay"
        ],
        "activeEdgeIds": [
          "e5",
          "e6"
        ],
        "stateChips": [
          "overlays/prod/ · …"
        ]
      },
      {
        "label": "Generator · Co…",
        "caption": "Generator · ConfigM… · kubectl kustomize ·…",
        "activeNodeIds": [
          "Gen",
          "Render"
        ],
        "activeEdgeIds": [
          "e2",
          "e3"
        ],
        "stateChips": [
          "Generator · Confi…",
          "kubectl kustomize…"
        ]
      },
      {
        "label": "kubectl apply …",
        "caption": "kubectl apply -k · …",
        "activeNodeIds": [
          "Apply"
        ],
        "activeEdgeIds": [
          "e4"
        ],
        "stateChips": [
          "kubectl apply -k …"
        ]
      },
      {
        "label": "-f 사용 또는 commo…",
        "caption": "-f 사용 또는 commonLabe…",
        "activeNodeIds": [
          "Warn"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "-f 사용 또는 commonLa…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `kubectl apply -f overlays/prod/`처럼 `-k` 대신 `-f`로 Kustomize를 적용하려 함 — Kustomize 디렉터리를 적용하거나 삭제할 때는 반드시 `-k`(`kubectl apply -k`, `kubectl delete -k`)를 쓰세요.",
        "activeNodeIds": [
          "Warn"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Warn"
        ],
        "stateChips": [
          "`kubectl apply -f overl…"
        ]
      }
    ]
  },
  "exam-strategy-context-and-shell-speed": {
    "title": "컨텍스트 전환(use-context)과 Shell Alias · Vim 최적화 아키텍처 흐름",
    "subtitle": "시험 시작 직후 셸 단축키와 Vim 들여쓰기를 고정한 뒤 매 문항마다 컨텍스트 확인부터 스켈레톤 생성과 적용까지 같은 순서로 반복합니다.",
    "downloadHref": "/diagrams/drawio/exam-strategy-context-and-shell-speed.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"exam-strategy-context-and-shell-speed\" name=\"컨텍스트 전환(use-context)과 Shell Alias · Vim 최적화 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Bash\" value=\"~/.bashrc 설정 · alias k · co…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Vim\" value=\"~/.vimrc 설정 · ts=2 sw=2 sts…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Ctx\" value=\"컨텍스트 전환 · use-context · cur…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Edit\" value=\"Vim 편집 · 복붙 시 :set paste 사용\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Gen\" value=\"스켈레톤 생성 · k create 또는 run .…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Apply\" value=\"적용 및 상태 확인 · apply -f · get…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Warn\" value=\"컨텍스트 미전환 · SSH 미복귀 · 큰따옴표 감…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Bash\" target=\"Ctx\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Vim\" target=\"Edit\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Ctx\" target=\"Gen\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Gen\" target=\"Edit\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Edit\" target=\"Apply\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"확인 누락 시\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Ctx\" target=\"Warn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"따옴표 · 이스케이프 실수 시\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Gen\" target=\"Warn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "~/.bashrc 설정 ·…",
        "caption": "~/.bashrc 설정 · alia… · ~/.vimrc 설정 · ts=2 …",
        "activeNodeIds": [
          "Bash",
          "Vim"
        ],
        "activeEdgeIds": [
          "e1",
          "e2"
        ],
        "stateChips": [
          "~/.bashrc 설정 · al…",
          "~/.vimrc 설정 · ts=…"
        ]
      },
      {
        "label": "컨텍스트 전환 · use-…",
        "caption": "컨텍스트 전환 · use-conte… · Vim 편집 · 복붙 시 :set …",
        "activeNodeIds": [
          "Ctx",
          "Edit"
        ],
        "activeEdgeIds": [
          "e3",
          "e5",
          "e6"
        ],
        "stateChips": [
          "컨텍스트 전환 · use-con…",
          "Vim 편집 · 복붙 시 :se…"
        ]
      },
      {
        "label": "스켈레톤 생성 · k cr…",
        "caption": "스켈레톤 생성 · k create … · 적용 및 상태 확인 · apply … · 컨텍스트 미전환 · SSH 미복귀 …",
        "activeNodeIds": [
          "Gen",
          "Apply",
          "Warn"
        ],
        "activeEdgeIds": [
          "e4",
          "e7"
        ],
        "stateChips": [
          "스켈레톤 생성 · k creat…",
          "적용 및 상태 확인 · appl…",
          "컨텍스트 미전환 · SSH 미복…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `k run p1 --image=nginx \"$do\"`처럼 `$do`를 큰따옴표로 감싸 `unknown flag` 오류가 남 — `$do`와 `$now`는 항상 큰따옴표 없이 `$do`, `$now` 그대로 작성하세요. `alias do=...`도 셸 예약어와 충돌하므로 절대 쓰지 마세요.",
        "activeNodeIds": [
          "Warn"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Warn"
        ],
        "stateChips": [
          "`k run p1 --image=nginx…"
        ]
      }
    ]
  },
  "exam-strategy-docs-navigation-and-time": {
    "title": "허용 공식 문서 검색 루트와 120분 시간 배분 전략 아키텍처 흐름",
    "subtitle": "120분 시험을 Pass 1 빠른 확보, Pass 2 Flag 문항 공략, Pass 3 마지막 10분 검증으로 나누어 66% 합격선을 안정적으로 넘깁니다.",
    "downloadHref": "/diagrams/drawio/exam-strategy-docs-navigation-and-time.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"exam-strategy-docs-navigation-and-time\" name=\"허용 공식 문서 검색 루트와 120분 시간 배분 전략 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Setup\" value=\"00:00 ~ 00:30 · 셸 단축키 · Vim…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Docs\" value=\"공식 문서 10초 검색 · Tasks 예제 YAM…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Fast\" value=\"5분 내 해결 문항 · 명령형 $do + expl…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"High\" value=\"Pass 2: Flag 문항 공략 · 고배점 순서…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Flag\" value=\"3분 이상 막힌 문항 · Flag 표시 · 한 줄…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Audit\" value=\"Pass 3: 마지막 10분 검증 · Runnin…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Setup\" target=\"Fast\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"해결 지연 시 전환\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Fast\" target=\"Flag\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"Pass 1 종료 후\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Flag\" target=\"High\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"완료 후 합류\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Fast\" target=\"Audit\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"복잡한 YAML 필요 시\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"Docs\" target=\"High\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"High\" target=\"Audit\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "00:00 ~ 00:30 …",
        "caption": "00:00 ~ 00:30 · 셸 단… · 공식 문서 10초 검색 · Task…",
        "activeNodeIds": [
          "Setup",
          "Docs"
        ],
        "activeEdgeIds": [
          "e1",
          "e5"
        ],
        "stateChips": [
          "00:00 ~ 00:30 · 셸…",
          "공식 문서 10초 검색 · Ta…"
        ]
      },
      {
        "label": "5분 내 해결 문항 · 명…",
        "caption": "5분 내 해결 문항 · 명령형 $d… · Pass 2: Flag 문항 공략 …",
        "activeNodeIds": [
          "Fast",
          "High"
        ],
        "activeEdgeIds": [
          "e2",
          "e4",
          "e6"
        ],
        "stateChips": [
          "5분 내 해결 문항 · 명령형 …",
          "Pass 2: Flag 문항 공…"
        ]
      },
      {
        "label": "3분 이상 막힌 문항 · …",
        "caption": "3분 이상 막힌 문항 · Flag … · Pass 3: 마지막 10분 검증 …",
        "activeNodeIds": [
          "Flag",
          "Audit"
        ],
        "activeEdgeIds": [
          "e3"
        ],
        "stateChips": [
          "3분 이상 막힌 문항 · Fla…",
          "Pass 3: 마지막 10분 검…"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `kubernetes.io/docs` 검색 결과 안의 외부 블로그·GitHub 링크를 무심코 클릭함 — 문서 본문에 있는 CNI 공식 사이트나 GitHub 저장소 링크는 절대 누르지 말고 허용 도메인 안에만 머무르세요.",
        "activeNodeIds": [
          "Flag"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Flag"
        ],
        "stateChips": [
          "`kubernetes.io/docs` 검색…"
        ]
      }
    ]
  },
  "exam-strategy-mock-checklist-and-verification": {
    "title": "모의 실전 시나리오 점검과 제출 전 리소스 검증 루틴 아키텍처 흐름",
    "subtitle": "시험 종료 10분 전에는 새 문제를 시작하지 않고 모든 컨텍스트의 워크로드 상태, Service Endpoints, RBAC 권한, 출력 파일을 순서대로 검증합니다.",
    "downloadHref": "/diagrams/drawio/exam-strategy-mock-checklist-and-verification.drawio",
    "xml": "<mxfile host=\"app.diagrams.net\">\n  <diagram id=\"exam-strategy-mock-checklist-and-verification\" name=\"모의 실전 시나리오 점검과 제출 전 리소스 검증 루틴 아키텍처 흐름\">\n    <mxGraphModel dx=\"900\" dy=\"540\" grid=\"1\" gridSize=\"10\" guides=\"1\" tooltips=\"1\" connect=\"1\" arrows=\"1\" fold=\"1\" page=\"1\" pageScale=\"1\" pageWidth=\"720\" pageHeight=\"338\">\n      <root>\n        <mxCell id=\"0\" />\n        <mxCell id=\"1\" parent=\"0\" />\n        <mxCell id=\"Start\" value=\"01:50 마지막 10분 시작 · 컨텍스트별 순회…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"20\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"W\" value=\"1. 워크로드 · 스토리지 · Running · …\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"72\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"N\" value=\"2. 네트워크 · Endpoints · get e…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"272\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"R\" value=\"3. RBAC · 출력 파일 · auth can-…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"472\" y=\"122\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Pass\" value=\"모든 조건 충족 · 감점 없는 제출 완료\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"172\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"Warn\" value=\"Endpoints 비어있음 · 헤더 오염 · 종료…\" style=\"rounded=0;\" vertex=\"1\" parent=\"1\"><mxGeometry x=\"372\" y=\"224\" width=\"176\" height=\"56\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e1\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Start\" target=\"W\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e2\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Start\" target=\"N\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e3\" value=\"\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"Start\" target=\"R\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e4\" value=\"상태 정상\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"W\" target=\"Pass\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e5\" value=\"실통신 성공\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"N\" target=\"Pass\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e6\" value=\"권한 · 파일 일치\" style=\"edgeStyle=orthogonalEdgeStyle;\" edge=\"1\" parent=\"1\" source=\"R\" target=\"Pass\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e7\" value=\"비정상 상태 발견\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"W\" target=\"Warn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n        <mxCell id=\"e8\" value=\"트래픽 단절 발견\" style=\"edgeStyle=orthogonalEdgeStyle;dashed=1;\" edge=\"1\" parent=\"1\" source=\"N\" target=\"Warn\"><mxGeometry relative=\"1\" as=\"geometry\" /></mxCell>\n      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>",
    "flowSteps": [
      {
        "label": "01:50 마지막 10분 …",
        "caption": "01:50 마지막 10분 시작 · …",
        "activeNodeIds": [
          "Start"
        ],
        "activeEdgeIds": [
          "e1",
          "e2",
          "e3"
        ],
        "stateChips": [
          "01:50 마지막 10분 시작 …"
        ]
      },
      {
        "label": "1. 워크로드 · 스토리지…",
        "caption": "1. 워크로드 · 스토리지 · Ru… · 2. 네트워크 · Endpoints… · 3. RBAC · 출력 파일 · a…",
        "activeNodeIds": [
          "W",
          "N",
          "R"
        ],
        "activeEdgeIds": [
          "e4",
          "e5",
          "e6",
          "e7",
          "e8"
        ],
        "stateChips": [
          "1. 워크로드 · 스토리지 · …",
          "2. 네트워크 · Endpoin…",
          "3. RBAC · 출력 파일 ·…"
        ]
      },
      {
        "label": "모든 조건 충족 · 감점 …",
        "caption": "모든 조건 충족 · 감점 없는 제출… · Endpoints 비어있음 · 헤더…",
        "activeNodeIds": [
          "Pass",
          "Warn"
        ],
        "activeEdgeIds": [],
        "stateChips": [
          "모든 조건 충족 · 감점 없는 …",
          "Endpoints 비어있음 · …"
        ]
      },
      {
        "label": "주의·장애 포인트",
        "caption": "주의: `Service`를 만든 뒤 `kubectl get svc`만 보고 `Endpoints` 확인 없이 넘어감 — 모든 `Service`·`Ingress` 작업 뒤에는 반드시 `kubectl get ep <svc> -n <ns>`와 임시 `busybox` 통신 테스트를 붙이세요.",
        "activeNodeIds": [
          "Warn"
        ],
        "activeEdgeIds": [],
        "warnNodeIds": [
          "Warn"
        ],
        "stateChips": [
          "`Service`를 만든 뒤 `kubect…"
        ]
      }
    ]
  }
};
