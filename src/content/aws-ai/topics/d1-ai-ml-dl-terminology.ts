import type { AwsAiTopicDetail } from "../types";

export const D1_AI_ML_DL_TERMINOLOGY: AwsAiTopicDetail = {
  slug: "d1-ai-ml-dl-terminology",
  domainId: "d1-ai-ml-fundamentals",
  title: "AI · ML · DL 핵심 용어와 학습 패러다임 · 추론 방식",
  subtitle:
    "규칙 기반 AI부터 `ML`·`DL` 계층, 지도·비지도·강화학습, 데이터 유형과 배치·실시간 추론 선택 기준",
  updatedAt: "2026-12-23",
  estimatedMinutes: 10,
  summaryPoints: [
    {
      label: "핵심 계층",
      text: "`AI` 안에 데이터로 패턴을 배우는 `ML`이 있고, 그 안에 다층 신경망 기반 `DL`이 포함됩니다. `GenAI`는 `DL`의 파운데이션 모델에서 발전했습니다.",
    },
    {
      label: "학습 구분",
      text: "정답 라벨 유무와 목표가 핵심 기준입니다. 정답이 있으면 지도학습, 숨은 구조·군집을 찾으면 비지도학습, 보상으로 행동을 배우면 강화학습입니다.",
    },
    {
      label: "실전 추론",
      text: "수백만 건을 주기적으로 점수화하면 `Batch Transform`, 즉시 응답(ms 단위)이 필요하면 실시간 엔드포인트(`Real-time Endpoint`)를 고릅니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "ai-ml-dl-hierarchy",
      term: "`AI` · `ML` · `DL` 계층 구조와 포함 관계",
      englishTerm: "Artificial Intelligence · Machine Learning · Deep Learning",
      oneLineDef:
        "인간 지능을 모방하는 넓은 분야가 `AI`이고, 데이터로 학습하는 하위 집합이 `ML`, 다층 신경망으로 비정형 데이터를 다루는 하위 집합이 `DL`입니다.",
      whyItExists:
        "시험 시나리오마다 규칙 기반 로직, 표 데이터 예측, 영상·언어 생성을 구분해 과잉 설계와 잘못된 AWS 서비스 선택을 막아야 합니다.",
      howItWorks: [
        "규칙 기반 AI (Rule-based AI): 사람이 직접 `if-else` 조건을 작성해 결정합니다. 규칙이 단순하고 명확할 때 가장 저렴하고 투명합니다.",
        "머신러닝 (ML): 입력 데이터와 통계 알고리즘으로 패턴을 학습합니다. 정형 표 데이터에서 분류·회귀·군집 예측에 강합니다.",
        "딥러닝 (DL): 은닉층이 많은 인공신경망이 특징(Feature)을 스스로 추출합니다. 이미지·음성·자연어 같은 고차원 비정형 데이터에 강합니다.",
        "생성형 AI (GenAI): 대규모 `DL` 모델(Transformer 등)이 문맥 확률을 학습해 새 텍스트·이미지·코드를 생성합니다.",
      ],
      comparison: {
        title: "`AI` · `ML` · `DL` · `GenAI` 핵심 특성 비교",
        headers: ["계층", "핵심 메커니즘 및 대표 데이터", "대표 AWS 활용 예시"],
        rows: [
          [
            "`AI` (최상위 범주)",
            "규칙 기반 시스템부터 학습 모델까지 포괄",
            "업무 자동화 판단 로직, 모든 AWS AI 서비스 총칭",
          ],
          [
            "`ML` (AI 하위)",
            "통계 알고리즘으로 패턴 학습 · 정형 표 데이터 강점",
            "`Amazon SageMaker` XGBoost 이탈 예측, 이상 탐지",
          ],
          [
            "`DL` (ML 하위)",
            "다층 신경망으로 특징 자동 추출 · 비정형 데이터 강점",
            "`Amazon Rekognition` 객체 탐지, `Transcribe` 음성 인식",
          ],
          [
            "`GenAI` (DL 응용)",
            "파운데이션 모델로 새 콘텐츠(텍스트·이미지·코드) 생성",
            "`Amazon Bedrock` 요약·챗봇·RAG 질의응답",
          ],
        ],
      },
      mentalModel:
        "`AI`는 **운송 수단 전체**, `ML`은 **자동차**, `DL`은 **고속 자율주행 전기차**입니다. 목적지가 골목 앞이면(단순 규칙) 굳이 자율주행차를 쓰지 않듯, 문제 난이도에 맞는 계층을 골라야 합니다.",
    },
    {
      id: "ml-learning-paradigms",
      term: "지도 · 비지도 · 강화학습 3대 학습 패러다임",
      englishTerm: "Supervised · Unsupervised · Reinforcement Learning",
      oneLineDef:
        "학습 데이터에 정답 라벨이 있는지, 그리고 모델이 보상을 최대화하며 환경과 상호작용하는지로 ML 학습 방식을 세 가지로 나눕니다.",
      whyItExists:
        "AIF-C01 Domain 1에서는 비즈니스 문제 문장만 보고 어떤 학습 패러다임과 하위 태스크(분류·회귀·군집·최적화)가 맞는지 정확히 골라야 합니다.",
      howItWorks: [
        "지도학습 (Supervised Learning): 입력과 정답(Label) 쌍을 함께 주고 예측 오차를 줄입니다. 범주면 분류(Classification), 연속 숫자면 회귀(Regression)입니다.",
        "비지도학습 (Unsupervised Learning): 정답 없는 데이터만 주고 유사도·밀도를 분석합니다. 고객 세분화(Clustering)와 이상치 탐지(Anomaly Detection)에 씁니다.",
        "강화학습 (Reinforcement Learning): 에이전트가 환경에서 행동하고 보상(Reward)·벌점(Penalty)을 받아 누적 보상을 최대화하는 정책(Policy)을 찾습니다.",
        "준지도·자기지도학습 (Semi/Self-supervised): 소량 라벨과 대량 미라벨 데이터를 함께 쓰거나 데이터 자체의 빈칸을 맞추며 `FM`을 사전학습합니다.",
      ],
      comparison: {
        title: "3대 ML 학습 패러다임 판별 기준",
        headers: ["학습 방식", "필요 데이터 조건", "대표 문제 및 출력 형태"],
        rows: [
          [
            "지도학습 (`Supervised`)",
            "정답 라벨이 붙은 데이터 (`Labeled Data`)",
            "스팸 여부(이진 분류), 다중 카테고리(다중 분류), 주택 가격(회귀)",
          ],
          [
            "비지도학습 (`Unsupervised`)",
            "정답이 없는 원본 데이터 (`Unlabeled Data`)",
            "고객 그룹 세분화(클러스터링), 비정상 결제 패턴(이상 탐지), 차원 축소",
          ],
          [
            "강화학습 (`Reinforcement`)",
            "상태·행동·보상 피드백 환경 (`Environment`)",
            "로봇 제어, 게임 전략, 동적 가격·물류 경로 최적화",
          ],
        ],
      },
      mentalModel:
        "지도학습은 **정답지가 있는 문제집 풀이**, 비지도학습은 **정답 없이 색깔·모양대로 블록을 분류하는 놀이**, 강화학습은 **점수가 오르내리는 게임을 반복하며 공략법을 익히는 과정**입니다.",
    },
    {
      id: "data-types-and-inference-modes",
      term: "데이터 유형과 추론(Inference) 실행 방식",
      englishTerm: "Structured / Unstructured Data · Batch vs Real-time Inference",
      oneLineDef:
        "모델이 소비하는 데이터의 형태(정형·비정형·라벨링)와 예측 요청을 묶어 처리할지 즉시 처리할지(배치 vs 실시간)에 따라 파이프라인 비용과 지연이 갈립니다.",
      whyItExists:
        "실시간 엔드포인트는 24시간 인스턴스 비용이 발생합니다. 지연 요구가 없는 대량 예측에 배치 추론을 고르지 못하면 운영 비용이 급증합니다.",
      howItWorks: [
        "데이터 유형 분류 (Data Prep): 행·열 스키마가 있는 정형 데이터와 텍스트·이미지·오디오 같은 비정형 데이터를 구분하고, 필요 시 라벨링 작업을 거칩니다.",
        "학습과 추론 분리 (Train vs Infer): 학습(Training)은 패턴을 찾아 모델 아티팩트를 만드는 단계이고, 추론(Inference)은 새 입력에 예측값을 반환하는 단계입니다.",
        "배치 추론 실행 (Batch Transform): `S3`에 쌓인 대량 입력을 일괄 처리하고 결과를 다시 `S3`에 저장한 뒤 컴퓨팅 자원을 즉시 반납합니다.",
        "실시간 추론 실행 (Real-time Endpoint): 상시 대기하는 HTTPS 엔드포인트로 건별 요청을 받아 수십 밀리초 안에 예측 응답을 반환합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "정형 데이터 (Structured)",
          role: "RDB 테이블·CSV처럼 고정 열과 자료형을 갖춘 데이터로 전통 ML(`XGBoost`, 회귀)에 적합합니다.",
          example: "age, tenure_months, monthly_charge, churn_label",
        },
        {
          name: "비정형 데이터 (Unstructured)",
          role: "고정 스키마가 없는 자유 텍스트·이미지·오디오·PDF로 `DL`·`FM`·임베딩 처리가 필요합니다.",
          example: "고객 상담 녹취록(.wav), 계약서 스캔본(.pdf), 상품 사진(.png)",
        },
        {
          name: "라벨링 데이터 (Labeled)",
          role: "정답 값(`Target`)이 결합된 학습용 데이터입니다. `Amazon SageMaker Ground Truth`로 구축할 수 있습니다.",
          example: "이미지 바운딩 박스 + \"helmet\", 리뷰 문장 + \"negative\"",
        },
        {
          name: "배치 추론 (Batch Transform)",
          role: "대량 데이터셋을 주기적·오프라인으로 예측하고 종료해 상시 유휴 비용을 없앱니다.",
          example: "매일 새벽 전체 회원 100만 명의 이탈 확률을 S3로 일괄 산출",
        },
        {
          name: "실시간 추론 (Real-time Endpoint)",
          role: "상시 호스팅 엔드포인트로 단일 요청에 낮은 지연(ms)으로 즉시 응답합니다.",
          example: "결제 승인 직전 50ms 이내 카드 사기 여부 판정 API",
        },
      ],
      mentalModel:
        "배치 추론은 **밤새 빨래를 모아 한 번에 돌리는 세탁기**, 실시간 추론은 **손님이 버튼 누르면 즉시 한 잔 내주는 에스프레소 머신**입니다. 속도보다 단가가 중요하면 세탁기를 씁니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  D["원천 데이터<br/>정형(CSV) · 비정형(텍스트)"]:::accent --> P{"정답 라벨 유무<br/>및 목표 확인"}
  P -->|"라벨 있음"| S["지도학습<br/>분류 · 회귀"]
  P -->|"라벨 없음"| U["비지도학습<br/>군집 · 이상 탐지"]
  P -->|"보상 피드백"| R["강화학습<br/>정책 최적화"]
  S --> M["학습된 모델<br/>(Trained Model)"]
  U --> M
  R --> M
  M -->|"즉시 응답(ms)"| RT["실시간 추론<br/>Real-time Endpoint"]
  M -->|"대량·주기 처리"| BT["배치 추론<br/>Batch Transform"]:::warn`,
  diagramCaption:
    "원천 데이터의 정답 라벨 유무와 학습 목표에 따라 지도·비지도·강화학습이 갈리며, 최종 모델의 배포 방식은 지연 시간 요구에 따라 실시간 엔드포인트와 배치 추론으로 나뉩니다.",
  decisionMatrix: [
    {
      scenario: "과거 구매 이력(표)과 실제 이탈 여부(Yes/No)로 신규 고객의 이탈을 예측한다.",
      choice: "지도학습 — 이진 분류 (`Classification`)",
      why: "이탈 여부라는 명확한 정답 라벨이 있고 출력이 두 범주(이탈/유지)이기 때문입니다.",
      distractor: "비지도학습(군집)은 정답 없이 그룹을 묶으므로 이탈 확률 예측에 맞지 않습니다.",
    },
    {
      scenario: "정답 없이 수백만 건의 로그·거래 패턴에서 평소와 다른 의심 거래를 찾아낸다.",
      choice: "비지도학습 — 이상 탐지 (`Anomaly Detection`)",
      why: "사전에 정의된 사기 라벨이 없어도 정상 분포에서 벗어난 패턴을 식별할 수 있습니다.",
      distractor: "회귀(`Regression`)는 라벨이 있는 연속 숫자(가격·온도 등)를 예측할 때 씁니다.",
    },
    {
      scenario: "물류 로봇이 시행착오에 따른 보상·벌점을 받으며 최단 이동 경로를 학습한다.",
      choice: "강화학습 (`Reinforcement Learning`)",
      why: "정답 데이터셋 대신 환경과의 상호작용과 누적 보상 최대화로 정책을 개선하기 때문입니다.",
      distractor: "지도학습은 고정된 정답 쌍을 요구하므로 동적 보상 학습에 부적합합니다.",
    },
    {
      scenario: "매월 1일 전체 고객 200만 명의 위험 점수를 계산해 리포트로 저장한다.",
      choice: "배치 추론 (`SageMaker Batch Transform`)",
      why: "실시간 지연 요구가 없으며 작업 완료 후 인스턴스를 종료해 비용을 절감합니다.",
      distractor: "상시 실시간 엔드포인트는 나머지 29일 동안 유휴 컴퓨팅 비용만 발생시킵니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d1-q1",
      type: "single",
      prompt:
        "한 이커머스 팀이 정답 라벨 없이 고객의 방문 빈도·장바구니 패턴을 분석해 유사한 성향의 5개 고객 그룹으로 나누려 합니다. 가장 적합한 학습 방식은 무엇입니까?",
      options: [
        "지도학습 — 회귀(Regression)",
        "지도학습 — 다중 클래스 분류(Multi-class Classification)",
        "비지도학습 — 클러스터링(Clustering)",
        "강화학습(Reinforcement Learning)",
      ],
      answerIndices: [2],
      explanation:
        "정답 라벨이 없고 데이터 내 유사한 특성을 기준으로 그룹을 묶는 작업은 비지도학습의 클러스터링입니다. 회귀·분류는 라벨이 필요하며, 강화학습은 보상 신호 기반 의사결정 학습입니다.",
    },
    {
      id: "d1-q2",
      type: "single",
      prompt:
        "신용카드 결제 요청이 들어올 때 100ms 이내에 사기 여부를 판정해야 합니다. 반면 매주 일요일 밤에는 지난주 전체 거래 500만 건의 리스크 리포트를 일괄 생성합니다. 두 워크로드의 추론 방식 조합으로 올바른 것은 무엇입니까?",
      options: [
        "결제 판정: 배치 추론 / 주간 리포트: 실시간 추론",
        "결제 판정: 실시간 추론 / 주간 리포트: 배치 추론",
        "결제 판정: 강화학습 / 주간 리포트: 비지도학습",
        "두 워크로드 모두 학습(Training) 잡으로 매번 재실행",
      ],
      answerIndices: [1],
      explanation:
        "100ms 이내 즉각 응답이 필요한 결제 판정은 상시 대기하는 실시간 추론 엔드포인트가 적합합니다. 지연 민감도가 낮은 주 1회 500만 건 처리는 Batch Transform으로 작업 후 자원을 반납해 비용을 아껴야 합니다.",
    },
    {
      id: "d1-q3",
      type: "multi",
      prompt:
        "정형 데이터와 비정형 데이터의 특성, 그리고 AI·ML·DL 관계에 대한 설명으로 올바른 항목을 모두 고르십시오. (2개 선택)",
      options: [
        "고객 상담 음성 파일과 스캔된 계약서 PDF는 비정형 데이터(Unstructured Data)에 속한다.",
        "모든 AI 시스템은 반드시 다층 인공신경망(Deep Learning)으로 구현되어야 한다.",
        "CSV·관계형 DB 테이블처럼 고정 열과 자료형을 갖는 데이터는 정형 데이터(Structured Data)다.",
        "비지도학습 모델은 항상 사전 라벨링된 정답 열을 필수 입력으로 요구한다.",
      ],
      answerIndices: [0, 2],
      explanation:
        "음성·PDF·이미지는 비정형 데이터(A), 고정 스키마가 있는 CSV·RDB 테이블은 정형 데이터(C)입니다. AI에는 규칙 기반 시스템도 포함되므로 DL이 필수는 아니며(B 오답), 비지도학습은 라벨 없는 데이터를 사용합니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "회귀(Regression)와 분류(Classification)를 혼동함",
      reason: "둘 다 정답 라벨을 쓰는 지도학습이라 문장 끝 단어(예측)만 읽으면 헷갈리기 쉽습니다.",
      fix: "출력값이 '예/아니오·등급' 같은 범주면 분류, '매출액·온도·시간' 같은 연속 숫자면 회귀로 판별하세요.",
    },
    {
      trap: "지연 제약이 없는 대량 예측에 실시간 엔드포인트를 선택함",
      reason: "'자동화'나 '최신'이라는 표현 때문에 상시 API가 항상 유리하다고 오해합니다.",
      fix: "'매일 밤·주 1회·수백만 건·S3 저장' 키워드가 보이면 무조건 배치 추론(`Batch Transform`)을 우선 검토하세요.",
    },
    {
      trap: "복잡한 규칙 없이도 해결되는 문제에 딥러닝(DL)을 무조건 권장함",
      reason: "DL이 최신 기술이므로 항상 가장 높은 정확도와 효율을 낼 것이라 가정합니다.",
      fix: "정형 표 데이터·적은 데이터량·높은 해석 가능성이 필요하면 전통 ML이나 규칙 기반 접근이 더 비용 효율적입니다.",
    },
  ],
  studyChecklist: [
    "`AI ⊃ ML ⊃ DL ⊃ GenAI` 포함 관계와 각 계층의 대표 AWS 활용 예시를 구분할 수 있다.",
    "시나리오 문장에서 라벨 유무와 보상 신호를 찾아 지도·비지도·강화학습을 5초 안에 판별할 수 있다.",
    "지도학습 내 분류(범주)와 회귀(연속 수치)의 차이를 실제 사례 2개씩 들 수 있다.",
    "정형 데이터와 비정형 데이터, 라벨링 데이터의 차이와 적합한 모델 계열을 설명할 수 있다.",
    "`Batch Transform`과 실시간 엔드포인트의 지연 시간·비용 트레이드오프를 비교할 수 있다.",
  ],
  officialDocs: [
    {
      label: "AWS Certified AI Practitioner (AIF-C01) Exam Guide",
      url: "https://docs.aws.amazon.com/aws-certification/latest/examguides/ai-practitioner-01.html",
    },
    {
      label: "What is Machine Learning? — AWS",
      url: "https://aws.amazon.com/what-is/machine-learning/",
    },
    {
      label: "What is Deep Learning? — AWS",
      url: "https://aws.amazon.com/what-is/deep-learning/",
    },
    {
      label: "Supervised, Unsupervised & Reinforcement Learning — AWS",
      url: "https://aws.amazon.com/what-is/supervised-learning/",
    },
    {
      label: "Amazon SageMaker Batch Transform",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html",
    },
    {
      label: "Amazon SageMaker Real-time Inference Endpoints",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints.html",
    },
  ],
};
