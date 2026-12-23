import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d1-ml-usecases-and-aws-ai-services",
  domainId: "d1-ai-ml-fundamentals",
  title: "비즈니스 유스케이스별 AWS 관리형 AI 서비스 매핑",
  subtitle:
    "비즈니스 문제별 ML 유형 선택과 목적별 AWS 관리형 AI API 10종(Comprehend · Rekognition · Textract · Transcribe · Translate · Polly · Personalize · Forecast · Kendra · Lex) 매핑",
  updatedAt: "2026-12-23",
  estimatedMinutes: 10,
  summaryPoints: [
    {
      label: "문제 유형 식별",
      text: "비즈니스 문제가 범주 분류, 수치·수요 예측, 개인화 추천, 아니면 텍스트·음성·이미지 인지 작업인지 먼저 구분합니다.",
    },
    {
      label: "목적별 AI API",
      text: "AWS가 이미 대규모 데이터로 학습한 인지 영역(OCR, 번역, 감정 분석, 음성 변환, 추천)은 모델 구축 없이 관리형 AI API 호출만으로 해결합니다.",
    },
    {
      label: "맞춤형 전환",
      text: "고유한 사내 정형 데이터로 독자적인 이탈 예측이나 특수 KPI 모델을 학습해야 할 때만 `Amazon SageMaker` 커스텀 ML로 넘어갑니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "business-problem-to-ml-type",
      term: "비즈니스 문제 유형별 ML 과업 매핑",
      englishTerm: "Business Problem to ML Task Mapping",
      oneLineDef:
        "현업의 요구 문장을 분류, 회귀, 시계열 예측, 군집·이상 탐지, 추천, 자연어·비전 인지 중 하나로 번역하면 적합한 모델과 서비스가 바로 결정됩니다.",
      whyItExists:
        "AIF-C01 시험에서는 기술명 대신 현업 시나리오를 제시하므로, 요구사항 속 핵심 동사와 출력 형태를 ML 과업으로 치환할 수 있어야 합니다.",
      howItWorks: [
        "이산 범주 판정 (Classification): 이탈 여부, 스팸 필터링, 문서 카테고리 분류처럼 정해진 선택지 중 하나를 고릅니다.",
        "연속 수치 예측 (Regression / Forecasting): 주택 가격, 배송 소요 시간, 향후 12주 상품 수요량처럼 숫자를 예측합니다.",
        "그룹화·이상 탐지 (Clustering / Anomaly Detection): 정답 없이 유사 고객을 묶거나 비정상 센서·결제 패턴을 포착합니다.",
        "비정형 인지·생성 (Perception / NLP): 이미지 객체 탐지, 영수증 표 추출, 음성 자막화, 다국어 번역 같은 인지 과업을 처리합니다.",
      ],
      comparison: {
        title: "비즈니스 요구와 ML 과업 · AWS 서비스 연결",
        headers: ["비즈니스 시나리오", "ML 과업 유형", "우선 검토 AWS 서비스"],
        rows: [
          [
            "과거 이력으로 다음 분기 품목별 판매량 예측",
            "시계열 예측 (Time-series Forecasting)",
            "`Amazon Forecast` · `SageMaker Canvas`",
          ],
          [
            "고객 행동 로그 기반 실시간 상품 추천 배너",
            "개인화 추천 (Recommendation)",
            "`Amazon Personalize`",
          ],
          [
            "고객 리뷰의 긍정·부정 감성 및 핵심 개체 추출",
            "자연어 처리 (NLP)",
            "`Amazon Comprehend`",
          ],
          [
            "스캔된 세금계산서에서 표·항목 키-값 추출",
            "지능형 문서 추출 (Document AI)",
            "`Amazon Textract`",
          ],
        ],
      },
      mentalModel:
        "비즈니스 문제는 **증상**, ML 과업은 **진단명**, AWS AI 서비스는 **처방약**입니다. 진단명을 먼저 정확히 내려야 잘못된 서비스를 처방하지 않습니다.",
    },
    {
      id: "aws-ai-language-speech-document-apis",
      term: "텍스트 · 문서 · 음성 처리 AWS AI API 6종",
      englishTerm: "Comprehend · Textract · Transcribe · Translate · Polly · Lex",
      oneLineDef:
        "문서 구조 추출, 자연어 의미 분석, 음성-텍스트 상호 변환, 다국어 번역, 대화형 챗봇 흐름을 코드 몇 줄의 API로 제공하는 관리형 서비스군입니다.",
      whyItExists:
        "기업이 자체 OCR 엔진이나 음성 인식·합성 신경망을 처음부터 학습하려면 막대한 라벨링 비용과 GPU 인프라가 필요합니다.",
      howItWorks: [
        "문서에서 글자·표·양식을 읽으면 `Amazon Textract`, 그 텍스트의 감정·개체명·언어·PII를 분석하면 `Amazon Comprehend`를 연결합니다.",
        "오디오를 글로 옮기면 `Amazon Transcribe`, 글자를 사람 목소리로 읽으면 `Amazon Polly`를 사용합니다.",
        "다국어 전환은 `Amazon Translate`가 맡고, 의도(Intent)와 슬롯(Slot)을 파악해 응대하는 챗봇 인터페이스는 `Amazon Lex`가 담당합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Amazon Comprehend",
          role: "텍스트의 감성(Sentiment), 개체(Entity), 핵심 구문, 언어, PII(개인정보)를 자동 탐지하고 문서를 분류합니다.",
          example: "고객센터 문의 메일에서 불만 감성 점수와 주문번호 개체 추출",
        },
        {
          name: "Amazon Textract",
          role: "단순 OCR을 넘어 스캔 문서·PDF의 양식(Key-Value)과 다단 표(Table) 구조까지 정확히 파싱합니다.",
          example: "신분증·진료비 영수증에서 합계 금액과 항목별 표 데이터 자동 입력",
        },
        {
          name: "Amazon Transcribe",
          role: "실시간 스트리밍 또는 녹음 오디오를 텍스트로 변환(STT)하며 화자 분리와 도메인 맞춤 어휘를 지원합니다.",
          example: "콜센터 상담 녹취록을 텍스트 자막과 상담사/고객 발화별로 변환",
        },
        {
          name: "Amazon Translate",
          role: "신경망 기계 번역으로 텍스트를 수십 개 언어로 빠르고 일관되게 번역하며 맞춤 용어집을 적용할 수 있습니다.",
          example: "글로벌 쇼핑몰 상품 설명과 실시간 채팅 문장의 다국어 번역",
        },
        {
          name: "Amazon Polly",
          role: "텍스트를 자연스러운 음성으로 합성(TTS)하며 `SSML` 태그로 억양·속도·휴지(Pause)를 세밀하게 제어합니다.",
          example: "뉴스 기사 오디오 브리핑 생성 및 ARS 안내 음성 송출",
        },
        {
          name: "Amazon Lex",
          role: "음성·텍스트 대화에서 사용자 의도(Intent)와 필수 정보(Slot)를 추출해 Lambda 백엔드와 연결하는 챗봇 서비스입니다.",
          example: "항공권 예약 날짜·출발지·도착지를 대화로 수집하는 예약 봇",
        },
      ],
      mentalModel:
        "인간의 감각 기관에 비유하면 `Textract`는 **문서를 읽는 눈**, `Transcribe`는 **소리를 듣는 귀**, `Comprehend`는 **뜻을 헤아리는 두뇌**, `Translate`는 **통역사**, `Polly`는 **말하는 입**, `Lex`는 **응대하는 상담원**입니다.",
    },
    {
      id: "aws-ai-vision-recommend-forecast-search",
      term: "비전 · 추천 · 예측 · 검색 AWS AI API 4종",
      englishTerm: "Rekognition · Personalize · Forecast · Kendra",
      oneLineDef:
        "이미지·영상 분석부터 개인화 추천, 시계열 수요 예측, 사내 문서 자연어 검색까지 산업 공통 난제를 완전 관리형으로 해결하는 서비스 4종입니다.",
      whyItExists:
        "컴퓨터 비전과 추천·검색 시스템은 정확도 튜닝뿐 아니라 실시간 트래픽 확장과 인덱스 관리가 까다로워 관리형 서비스 이점이 큽니다.",
      howItWorks: [
        "이미지·동영상에서 사물·라벨·얼굴·유해 콘텐츠를 찾거나 영상 속 짧은 간판 글자를 읽을 때는 `Amazon Rekognition`을 씁니다.",
        "사용자 클릭·구매 이력을 반영해 실시간 개인화 추천 목록을 만들 때는 `Amazon Personalize`가 모델을 자동 학습·서빙합니다.",
        "과거 판매량과 공휴일·가격 데이터를 결합해 미래 수요를 예측하면 `Amazon Forecast`, 사내 분산 문서에서 정답 문장을 검색하면 `Amazon Kendra`를 씁니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Amazon Rekognition",
          role: "이미지·비디오 속 객체·장면·얼굴 비교·안전모 착용(PPE)·부적절 콘텐츠(`Content Moderation`)를 탐지합니다.",
          example: "건설 현장 CCTV에서 안전모 미착용 작업자 식별 및 유해 이미지 차단",
        },
        {
          name: "Amazon Personalize",
          role: "아마존닷컴의 추천 노하우를 기반으로 사용자별 맞춤 상품 추천과 유사 아이템 랭킹을 실시간 API로 제공합니다.",
          example: "OTT 홈 화면의 개인별 맞춤 콘텐츠 캐러셀과 장바구니 연관 상품 추천",
        },
        {
          name: "Amazon Forecast",
          role: "과거 시계열 데이터와 관련 변수(날씨·프로모션)를 조합해 재고·매출·인력 수요를 확률 분위수로 예측합니다.",
          example: "유통 물류센터의 다음 달 지역별·품목별 적정 재고량 산출",
        },
        {
          name: "Amazon Kendra",
          role: "S3·SharePoint·Confluence 등 다양한 사내 저장소를 커넥터로 색인해 키워드가 아닌 자연어 질문에 정확한 답을 찾습니다.",
          example: "사내 법무·인사 규정 문서에서 연차 이월 기준 문단을 즉시 검색",
        },
      ],
      mentalModel:
        "`Rekognition`은 **CCTV 관제사**, `Personalize`는 **단골 취향을 아는 점원**, `Forecast`는 **재고 예측가**, `Kendra`는 **사내 모든 서류함을 꿰뚫는 사서**입니다.",
    },
    {
      id: "managed-ai-api-vs-sagemaker",
      term: "관리형 AI API vs `Amazon SageMaker` 선택 기준",
      englishTerm: "Managed AI Services vs Custom ML on SageMaker",
      oneLineDef:
        "사전학습 API로 80% 이상 즉시 해결되는 범용 인지 문제는 관리형 AI 서비스를, 독점 데이터와 세밀한 모델 제어가 필요한 문제는 `SageMaker`를 선택합니다.",
      whyItExists:
        "시험에서는 비용 효율과 출시 속도(Time-to-Market)를 중시하므로, API로 끝낼 수 있는 문제에 SageMaker 커스텀 학습을 고르면 오답이 됩니다.",
      howItWorks: [
        "가장 적은 공수 원칙: ML 전문 인력이 부족하거나 표준 인지 기능(OCR·번역·음성인식)이 목적이면 관리형 AI API를 최우선 선택합니다.",
        "노코드 정형 예측: 비즈니스 분석가가 코드 없이 표 데이터(`CSV`)로 분류·회귀·시계열 모델을 만들고 싶다면 `SageMaker Canvas`를 검토합니다.",
        "전면 커스텀 ML: 알고리즘 선택, 하이퍼파라미터 튜닝, 고유 특징 공학(Feature Engineering)이 필수라면 `Amazon SageMaker`를 사용합니다.",
      ],
      comparison: {
        title: "관리형 AI 서비스 vs `SageMaker Canvas` vs `SageMaker` 커스텀",
        headers: ["선택지", "적합한 데이터·요구사항", "운영 부담 및 제어 수준"],
        rows: [
          [
            "목적별 AI API 10종",
            "음성·번역·문서 OCR·감성 분석·추천 등 표준 인지 과제",
            "ML 학습·인프라 관리 불필요 · API 호출 단가 과금",
          ],
          [
            "`Amazon SageMaker Canvas`",
            "비개발자·분석가가 정형 표 데이터로 빠르게 예측 모델 생성",
            "노코드 AutoML · 코드 작성 없이 시각화 및 예측 실행",
          ],
          [
            "`Amazon SageMaker` 커스텀",
            "독자적 학습 파이프라인, 특수 알고리즘, 초저지연·커스텀 KPI",
            "높은 유연성과 제어권 · 데이터 사이언티스트 역량 필요",
          ],
        ],
      },
      mentalModel:
        "목적별 AI API는 **배달 음식**, `SageMaker Canvas`는 **밀키트**, `SageMaker` 커스텀 학습은 **직접 장을 봐서 조리하는 풀코스 요리**입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  REQ["비즈니스 요구사항<br/>입력 데이터 확인"] --> TYPE{"표준 인지 기능인가<br/>독자 예측 모델인가"}
  TYPE -->|"텍스트 · 문서"| TXT["Comprehend · Textract<br/>Translate · Kendra"]
  TYPE -->|"음성 · 대화 · 영상"| AV["Transcribe · Polly<br/>Lex · Rekognition"]
  TYPE -->|"추천 · 시계열"| REC["Personalize<br/>Forecast"]
  TYPE -->|"독자 정형 데이터 학습"| SM["Amazon SageMaker<br/>Canvas · 커스텀 ML"]
  TXT --> APP["애플리케이션 통합<br/>Lambda · API Gateway"]
  AV --> APP
  REC --> APP
  SM --> APP
  class REQ accent
  class SM warn`,
  diagramCaption:
    "비즈니스 요구사항이 AWS가 사전학습한 표준 인지·추천 영역에 해당하면 10종의 관리형 AI API를 즉시 연결하고, 고유 도메인 데이터와 맞춤 알고리즘이 필요할 때만 Amazon SageMaker로 분기합니다.",
  decisionMatrix: [
    {
      scenario: "스캔된 보험 청구서 PDF에서 항목별 표와 신청자 서명·금액 필드를 자동 추출하려 한다.",
      choice: "`Amazon Textract`",
      why: "단순 문자 인식을 넘어 양식의 키-값 쌍과 표(Table) 구조를 그대로 복원하기 때문입니다.",
      distractor: "`Amazon Rekognition`은 이미지 속 일반 객체·얼굴·짧은 간판 글자 탐지에 적합하며 다단 문서 표 추출용이 아닙니다.",
    },
    {
      scenario: "콜센터 녹음 파일(`.wav`)을 텍스트로 바꾼 뒤 고객의 불만 감성과 개인정보(주민번호 등)를 마스킹하고 싶다.",
      choice: "`Amazon Transcribe` + `Amazon Comprehend`",
      why: "Transcribe가 음성을 텍스트로 전환하고, Comprehend가 감성 분석과 PII 탐지·수정을 수행하기 때문입니다.",
      distractor: "`Amazon Polly`는 반대로 텍스트를 음성으로 합성(TTS)하는 서비스입니다.",
    },
    {
      scenario: "ML 엔지니어 없이 이커머스 사이트에 사용자 클릭·구매 이력 기반 실시간 맞춤 상품 추천 기능을 추가한다.",
      choice: "`Amazon Personalize`",
      why: "상호작용 데이터만 연결하면 추천 모델 학습·배포·실시간 API 서빙을 완전 관리형으로 제공하기 때문입니다.",
      distractor: "`Amazon Kendra`는 사내 문서 자연어 검색 서비스이며 개인화 상품 추천 엔진이 아닙니다.",
    },
    {
      scenario: "표준 AI API로는 해결할 수 없는 자사만의 고유 센서 이상 판정 모델을 직접 알고리즘을 튜닝해 구축하려 한다.",
      choice: "`Amazon SageMaker`",
      why: "데이터 준비부터 커스텀 알고리즘 학습, 하이퍼파라미터 튜닝, 전용 엔드포인트 배포까지 전 주기를 제어할 수 있기 때문입니다.",
      distractor: "`Amazon Comprehend`는 텍스트 전용 관리형 NLP API이므로 설비 센서 수치 데이터에 맞지 않습니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d1-u-q1",
      type: "single",
      prompt:
        "한 물류 기업이 매일 수천 장씩 스캔되어 들어오는 선하증권(PDF)에서 송하인, 수하인, 품목 표 데이터를 추출해 ERP에 자동 입력하려 합니다. 별도의 ML 모델 학습 없이 가장 빠르게 구현할 수 있는 AWS 서비스는 무엇입니까?",
      options: [
        "Amazon Rekognition",
        "Amazon Textract",
        "Amazon Comprehend",
        "Amazon Kendra",
      ],
      answerIndices: [1],
      explanation:
        "문서 이미지나 PDF에서 일반 텍스트뿐 아니라 양식(Key-Value)과 표(Table) 구조를 추출하는 전용 서비스는 Amazon Textract입니다. Rekognition은 일반 사진·영상 분석용이며, Comprehend는 이미 추출된 텍스트의 의미·감성 분석용, Kendra는 사내 문서 검색 엔진입니다.",
    },
    {
      id: "d1-u-q2",
      type: "single",
      prompt:
        "글로벌 미디어 기업이 한국어로 작성된 뉴스 기사를 스페인어와 일본어로 번역한 뒤, 자연스러운 원어민 음성 오디오 파일로 변환해 팟캐스트로 제공하려 합니다. 올바른 AWS 서비스 조합은 무엇입니까?",
      options: [
        "Amazon Transcribe → Amazon Lex",
        "Amazon Comprehend → Amazon Personalize",
        "Amazon Translate → Amazon Polly",
        "Amazon Polly → Amazon Translate",
      ],
      answerIndices: [2],
      explanation:
        "먼저 텍스트를 다른 언어로 번역하는 것은 Amazon Translate이며, 번역된 텍스트를 자연스러운 음성으로 합성(TTS)하는 것은 Amazon Polly입니다. Transcribe는 음성을 텍스트로 바꾸는 반대 방향 서비스입니다.",
    },
    {
      id: "d1-u-q3",
      type: "multi",
      prompt:
        "목적별 AWS 관리형 AI 서비스의 특성과 선택 기준으로 올바른 설명을 모두 고르십시오. (2개 선택)",
      options: [
        "Amazon Lex는 사용자의 대화 의도(Intent)와 필수 슬롯(Slot)을 파악하는 대화형 챗봇 구축 서비스다.",
        "Amazon Kendra는 사용자가 업로드한 사진에서 안전모 착용 여부를 판별하는 컴퓨터 비전 서비스다.",
        "Amazon Rekognition은 이미지·비디오 내 부적절한 콘텐츠 탐지와 얼굴 비교 기능을 API로 제공한다.",
        "Amazon Forecast는 별도 시계열 데이터 없이 실시간 텍스트 번역을 수행하는 신경망 번역 API다.",
      ],
      answerIndices: [0, 2],
      explanation:
        "Amazon Lex는 의도·슬롯 기반 대화형 봇 서비스(A)이고, Amazon Rekognition은 영상·이미지 객체, 얼굴 비교, 유해 콘텐츠 검열을 제공합니다(C). 안전모 탐지는 Rekognition PPE 기능이며 Kendra는 엔터프라이즈 검색 서비스입니다(B 오답). Forecast는 시계열 수요 예측 서비스입니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "문서 OCR 문제에서 `Textract` 대신 `Rekognition`을 고름",
      reason: "두 서비스 모두 이미지 내 글자를 읽을 수 있다는 점만 보고 혼동합니다.",
      fix: "거리 간판·번호판·사진 속 짧은 단어는 `Rekognition`, 계약서·영수증·PDF의 양식과 표 추출은 무조건 `Textract`입니다.",
    },
    {
      trap: "`Transcribe`와 `Polly`의 변환 방향을 반대로 선택함",
      reason: "둘 다 음성 관련 서비스라 이름의 어원을 놓치면 헷갈립니다.",
      fix: "`Transcribe`는 받아쓰기(음성→텍스트, STT), `Polly`는 앵무새처럼 말하기(텍스트→음성, TTS)로 기억하세요.",
    },
    {
      trap: "표준 AI API로 충분한 요구사항에 `SageMaker` 커스텀 학습을 선택함",
      reason: "모든 AI 문제를 직접 학습해야 성능이 높을 것이라 가정합니다.",
      fix: "시험 지문에 '최소 운영 공수·빠른 적용·ML 전문 지식 부족'이 나오면 관리형 AI API 10종 중 하나를 먼저 찾으세요.",
    },
  ],
  studyChecklist: [
    "비즈니스 시나리오를 읽고 분류·회귀·시계열 예측·군집·추천·인지 과업 중 하나로 분류할 수 있다.",
    "언어·음성·문서 API 6종(`Comprehend`, `Textract`, `Transcribe`, `Translate`, `Polly`, `Lex`)의 입력과 출력을 구분할 수 있다.",
    "비전·추천·예측·검색 API 4종(`Rekognition`, `Personalize`, `Forecast`, `Kendra`)의 대표 유스케이스를 연결할 수 있다.",
    "목적별 AI API, `SageMaker Canvas`, `SageMaker` 커스텀 ML 중 상황에 맞는 선택 기준을 설명할 수 있다.",
  ],
  officialDocs: [
    {
      label: "AWS AI Services Overview",
      url: "https://aws.amazon.com/ai/services/",
    },
    {
      label: "Amazon Comprehend Documentation",
      url: "https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html",
    },
    {
      label: "Amazon Textract Documentation",
      url: "https://docs.aws.amazon.com/textract/latest/dg/what-is.html",
    },
    {
      label: "Amazon Rekognition Documentation",
      url: "https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html",
    },
    {
      label: "Amazon Transcribe, Translate & Polly — AWS",
      url: "https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html",
    },
    {
      label: "Amazon Personalize Documentation",
      url: "https://docs.aws.amazon.com/personalize/latest/dg/what-is-personalize.html",
    },
    {
      label: "Amazon Kendra Documentation",
      url: "https://docs.aws.amazon.com/kendra/latest/dg/what-is-kendra.html",
    },
    {
      label: "Amazon Lex V2 Documentation",
      url: "https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html",
    },
  ],
};
