import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d2-aws-genai-stack-bedrock-sagemaker-q",
  domainId: "d2-generative-ai",
  title: "AWS 생성형 AI 3계층 스택 (Bedrock · SageMaker · Amazon Q)",
  subtitle:
    "하위 인프라부터 모델 API(Amazon Bedrock), 커스텀 ML·오픈웨이트 호스팅(SageMaker JumpStart), 업무용 어시스턴트(Amazon Q Business · Developer) 비교",
  updatedAt: "2026-12-23",
  estimatedMinutes: 11,
  summaryPoints: [
    {
      label: "3계층 구조",
      text: "AWS 생성형 AI 스택은 하단 ML 인프라·칩, 중간 FM 구축 플랫폼(`Amazon Bedrock`·`SageMaker`), 상단 완성형 업무 앱(`Amazon Q`)의 3계층으로 구성됩니다.",
    },
    {
      label: "Bedrock vs SageMaker",
      text: "인프라 관리 없이 단일 API로 다중 FM과 RAG·가드레일을 빠르게 조합하려면 `Amazon Bedrock`, 모델 가중치와 컴퓨팅 인스턴스를 직접 제어하려면 `SageMaker JumpStart`를 고릅니다.",
    },
    {
      label: "Amazon Q 이원화",
      text: "사내 문서 기반 업무 챗봇을 코드 없이 배포할 때는 `Amazon Q Business`, IDE 코드 작성과 AWS 콘솔·CLI 트러블슈팅을 도울 때는 `Amazon Q Developer`를 선택합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "aws-3-layer-genai-stack",
      term: "AWS 생성형 AI 3계층 스택 구조",
      englishTerm: "Infrastructure · Model Platform · Applications",
      oneLineDef:
        "AWS는 사용자의 개발 역량과 제어 요구 수준에 맞춰 인프라 제어층(하단), 맞춤형 앱 개발 플랫폼층(중간), 즉시 사용 가능한 SaaS 어시스턴트층(상단)을 제공합니다.",
      whyItExists:
        "모든 기업이 직접 GPU 클러스터를 띄워 모델을 학습할 필요는 없으며, 반대로 모든 팀이 기성 챗봇 UI만으로 만족할 수도 없기 때문입니다.",
      howItWorks: [
        "하위 계층 (Compute & Frameworks): `Trainium`, `Inferentia`, `EC2 GPU`, `PyTorch` 등 대규모 FM을 처음부터 학습·추론하는 고성능 인프라입니다.",
        "중간 계층 (Build with FMs): `Amazon Bedrock`으로 서버리스 API 기반 AI 앱을 만들거나, `Amazon SageMaker`로 파운데이션 모델을 직접 튜닝·호스팅합니다.",
        "상위 계층 (Ready-to-use Apps): `Amazon Q` 제품군이 별도 모델 구축 없이 사내 지식 검색과 소프트웨어 개발 생산성을 즉시 높여 줍니다.",
      ],
      comparison: {
        title: "AWS 생성형 AI 3계층 스택별 역할과 대상",
        headers: ["계층", "핵심 AWS 서비스", "주 사용자 및 제어 범위"],
        rows: [
          [
            "상위 애플리케이션 계층",
            "`Amazon Q Business`, `Amazon Q Developer`",
            "현업 임직원 · 개발자 · 코드 최소화 즉시 도입",
          ],
          [
            "중간 모델·앱 구축 계층",
            "`Amazon Bedrock`, `Amazon SageMaker JumpStart`",
            "애플리케이션 개발자 · ML 엔지니어 · 맞춤 AI 서비스 구축",
          ],
          [
            "하위 인프라 계층",
            "`AWS Trainium`, `AWS Inferentia`, `EC2 P5/G5`",
            "FM 연구자 · 대규모 분산 학습·초저비용 추론 인프라 팀",
          ],
        ],
      },
      mentalModel:
        "3계층 스택은 **이동 수단 선택**과 같습니다. 상위층(`Amazon Q`)은 **기사님 포함 택시**, 중간층(`Bedrock`/`SageMaker`)은 **렌터카와 자차**, 하위층은 **엔진 부품 공장**입니다.",
    },
    {
      id: "amazon-bedrock-vs-sagemaker-jumpstart",
      term: "`Amazon Bedrock` vs `Amazon SageMaker JumpStart`",
      englishTerm: "Serverless Managed FM API vs Self-managed ML Platform",
      oneLineDef:
        "`Bedrock`은 서버리스 통합 API로 여러 AI 기업의 최신 모델을 호출하는 완전 관리형 플랫폼이고, `SageMaker JumpStart`는 모델 가중치를 내 VPC/인스턴스에 배포해 직접 제어하는 허브입니다.",
      whyItExists:
        "시험에서 가장 빈번히 출제되는 비교 축입니다. 운영 편의·서버리스 과금(Bedrock)과 심층 커스터마이징·인프라 제어(SageMaker) 사이의 정확한 경계를 알아야 합니다.",
      howItWorks: [
        "Amazon Bedrock 통합성: `Converse`·`InvokeModel` 단일 API로 `Anthropic Claude`, `Amazon Nova`, `Meta Llama`, `Cohere`, `Mistral` 모델을 코드 변경 거의 없이 교체 테스트합니다.",
        "Bedrock 관리형 도구: `Knowledge Bases`(RAG), `Agents`(도구 실행), `Guardrails`(안전 필터)를 인프라 프로비저닝 없이 연결합니다.",
        "SageMaker JumpStart 제어권: 오픈웨이트 모델을 전용 `EC2` ML 인스턴스에 배포해 모델 가중치 접근, 커스텀 학습 스크립트, VPC 내부 완전 격리 엔드포인트 운영이 가능합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Amazon Bedrock — 서버리스 API",
          role: "인스턴스 크기 선정이나 패치 없이 사용한 토큰만큼만 지불하며 여러 상용·오픈 FM을 API로 호출합니다.",
          example: "Claude와 Nova 모델을 빠르게 A/B 테스트하고 Knowledge Bases로 사내 RAG 구축",
        },
        {
          name: "Amazon Bedrock — 데이터 비공개 원칙",
          role: "고객 프롬프트와 응답, 파인튜닝 데이터는 기반 모델 학습에 절대 재사용되지 않으며 AWS 계정 경계 내에 유지됩니다.",
          example: "금융·의료 기업이 KMS 암호화와 PrivateLink로 안전하게 FM 호출",
        },
        {
          name: "SageMaker JumpStart — 모델 허브",
          role: "수백 개의 오픈소스·독점 FM 및 전통 ML 모델을 클릭 몇 번으로 전용 SageMaker 엔드포인트에 배포하고 소스코드를 수정합니다.",
          example: "Hugging Face 오픈 모델 가중치를 직접 꺼내 PyTorch 커스텀 추론 컨테이너로 호스팅",
        },
        {
          name: "SageMaker — 전체 ML 수명주기",
          role: "고급 전이 학습, 강화학습(RLHF), 분산 학습 클러스터 구성 등 저수준 ML 엔지니어링 제어권을 제공합니다.",
          example: "독자적 손실 함수로 모델 아키텍처 계층을 직접 수정해 파인튜닝",
        },
      ],
      mentalModel:
        "`Bedrock`은 **전기 콘센트**처럼 플러그만 꽂으면 바로 전력을 쓰되 발전소 관리가 필요 없고, `SageMaker JumpStart`는 **사내 전용 발전기**처럼 직접 설치·튜닝·통제하는 구조입니다.",
    },
    {
      id: "amazon-q-business-and-developer",
      term: "`Amazon Q Business` vs `Amazon Q Developer`",
      englishTerm: "Enterprise Assistant vs Software Development Assistant",
      oneLineDef:
        "`Amazon Q Business`는 사내 문서·데이터 소스를 연결하는 현업용 업무 어시스턴트이고, `Amazon Q Developer`는 코드 작성·보안 스캔·AWS 운영을 돕는 개발자 전용 어시스턴트입니다.",
      whyItExists:
        "둘 다 'Amazon Q' 브랜드지만 대상 사용자(일반 임직원 vs 개발자·클라우드 엔지니어)와 연결 데이터(사내 문서 vs 소스코드·AWS 환경)가 완전히 다릅니다.",
      howItWorks: [
        "Amazon Q Business: 40개 이상의 기본 커넥터(`S3`, `SharePoint`, `Confluence`, `Slack`, `Jira` 등)로 사내 데이터를 색인하고, 기존 `IAM Identity Center` 사용자 권한(ACL)을 지켜 권한 있는 문서만 인용해 답합니다.",
        "Amazon Q Apps: 별도 코딩 없이 자연어 프롬프트만으로 사내 데이터를 활용하는 경량 업무용 미니 앱을 생성해 팀에 공유합니다.",
        "Amazon Q Developer: VS Code·JetBrains IDE에서 코드 자동완성, 단위 테스트 생성, 보안 취약점 스캔, Java 버전 업그레이드 변환과 AWS 콘솔 오류 진단을 수행합니다.",
      ],
      comparison: {
        title: "`Amazon Q Business` vs `Amazon Q Developer` vs `Bedrock` 앱 구축",
        headers: ["기준", "`Amazon Q Business`", "`Amazon Q Developer`"],
        rows: [
          [
            "핵심 대상 및 목적",
            "전사 임직원 · 사내 문서 기반 Q&A, 요약, 보고서 작성",
            "개발자·클라우드 엔지니어 · 코딩, 테스트, AWS 트러블슈팅",
          ],
          [
            "주요 연동 대상",
            "S3, Confluence, SharePoint, Jira, Salesforce 등 40+ 커넥터",
            "IDE(VS Code/IntelliJ), Git 코드베이스, AWS 콘솔 · CLI",
          ],
          [
            "권한 및 보안 핵심",
            "사용자별 기존 ACL 문서 접근 권한 준수 (권한 밖 문서 노출 차단)",
            "보안 취약점 탐지·수정 제안 및 AWS IAM 권한 범위 내 조회",
          ],
        ],
      },
      mentalModel:
        "`Amazon Q Business`는 **전사 규정을 꿰고 있는 인사·기획 총괄 비서**, `Amazon Q Developer`는 **IDE 옆자리에서 디버깅과 AWS CLI 명령을 짜주는 시니어 페어 프로그래머**입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  NEED["기업 도입 목적<br/>구축 수준 결정"] --> APP{"즉시 사용 SaaS vs<br/>맞춤형 AI 앱 개발"}
  APP -->|"임직원 사내 문서 Q&A"| QB["Amazon Q Business<br/>40+ 커넥터 · ACL 준수"]
  APP -->|"개발 · AWS 운영 보조"| QD["Amazon Q Developer<br/>IDE 코드 · 콘솔 진단"]
  APP -->|"자체 앱 · API 구축"| BUILD{"인프라 관리 방식<br/>서버리스 vs 제어권"}
  BUILD -->|"서버리스 통합 API"| BR["Amazon Bedrock<br/>다중 FM · KB · Guardrails"]
  BUILD -->|"모델 가중치 · 인스턴스 제어"| SM["SageMaker JumpStart<br/>전용 엔드포인트 · 커스텀 학습"]
  BR --> INF["하위 가속기 계층<br/>Trainium · Inferentia · GPU"]
  SM --> INF
  class NEED accent
  class BR warn`,
  diagramCaption:
    "즉시 사용 가능한 SaaS 어시스턴트가 필요하면 용도에 따라 Amazon Q Business 또는 Developer를 선택하고, 자체 AI 애플리케이션을 구축할 때는 서버리스 API인 Bedrock과 인프라·가중치 제어권이 있는 SageMaker JumpStart 중 하나로 분기합니다.",
  decisionMatrix: [
    {
      scenario: "개발 리소스 없이 Confluence·SharePoint·S3 문서를 연결해 부서별 권한(ACL)을 지키며 답하는 사내 챗봇을 1주일 안에 띄워야 한다.",
      choice: "`Amazon Q Business`",
      why: "40여 개 엔터프라이즈 커넥터와 사용자 권한 기반 필터링을 코드 없이 즉시 제공하기 때문입니다.",
      distractor: "`Amazon Bedrock`으로 직접 웹 프론트엔드·커넥터·권한 로직을 짜면 구축 기간이 훨씬 오래 걸립니다.",
    },
    {
      scenario: "사내 Java 8 레거시 서비스를 Java 17로 마이그레이션하고 IDE에서 실시간 코드 보안 취약점을 자동 점검하고 싶다.",
      choice: "`Amazon Q Developer`",
      why: "코드 변환(Transformation), IDE 내 코드 생성, 보안 스캔, AWS 아키텍처 질의응답에 특화되어 있기 때문입니다.",
      distractor: "`Amazon Q Business`는 사내 비즈니스 문서 검색·업무 지원용이며 IDE 코드 변환 도구가 아닙니다.",
    },
    {
      scenario: "자사 모바일 앱 백엔드에서 Anthropic Claude와 Amazon Nova 모델을 서버리스 API로 번갈아 호출하고 Guardrails를 적용하려 한다.",
      choice: "`Amazon Bedrock`",
      why: "단일 API로 다중 파운데이션 모델 전환과 관리형 Guardrails·Knowledge Bases 연동을 인프라 관리 없이 제공하기 때문입니다.",
      distractor: "`SageMaker JumpStart`는 모델마다 호스팅할 EC2 ML 인스턴스 유형과 오토스케일링을 직접 관리해야 합니다.",
    },
    {
      scenario: "특수 오픈웨이트 모델의 가중치를 직접 다운로드해 커스텀 PyTorch 추론 컨테이너와 전용 GPU 인스턴스 위에서 완전 제어 운영하려 한다.",
      choice: "`Amazon SageMaker JumpStart`",
      why: "오픈 모델 아티팩트와 학습·추론 컨테이너, 인스턴스 구성을 개발팀이 세밀하게 통제할 수 있기 때문입니다.",
      distractor: "`Amazon Bedrock`은 서버리스 관리형 API라 호스팅 인스턴스 커널이나 내부 가중치 파일을 직접 수정할 수 없습니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d2-s-q1",
      type: "single",
      prompt:
        "한 기업의 IT 팀이 코드 개발 없이 사내 Jira, Slack, Google Drive, S3에 흩어진 문서를 연결해 임직원용 Q&A 어시스턴트를 배포하려 합니다. 특히 직원이 본래 접근 권한이 없는 인사 문서는 챗봇 답변에 절대 인용되지 않아야 합니다. 가장 적합한 서비스는 무엇입니까?",
      options: [
        "Amazon Q Developer",
        "Amazon Q Business",
        "Amazon SageMaker JumpStart",
        "Amazon Polly",
      ],
      answerIndices: [1],
      explanation:
        "사내 다양한 저장소 커넥터(Jira, Slack, S3 등)를 노코드로 연결하고 기존 사용자 ACL 권한을 준수해 권한 범위 내 문서만 답변에 반영하는 서비스는 Amazon Q Business입니다. Q Developer는 개발자 코딩 및 AWS 운영 보조용이며, JumpStart는 ML 모델 직접 호스팅 허브입니다.",
    },
    {
      id: "d2-s-q2",
      type: "single",
      prompt:
        "한 스타트업 개발팀이 여러 공급사의 파운데이션 모델을 테스트해 자사 고객 서비스 앱에 내장하려 합니다. 팀에 전담 ML 인프라 엔지니어가 없어 GPU 서버 관리 없이 API 호출량 기준으로만 과금되기를 원합니다. 가장 적합한 서비스는 무엇입니까?",
      options: [
        "Amazon Bedrock",
        "Amazon EC2 P5 클러스터 직접 구축",
        "Amazon SageMaker Ground Truth",
        "Amazon Forecast",
      ],
      answerIndices: [0],
      explanation:
        "인프라 관리 없는 서버리스 통합 API로 여러 모델 공급사의 FM을 호출하고 사용한 만큼만 과금되는 플랫폼은 Amazon Bedrock입니다. EC2 직접 구축은 운영 부담이 크고, Ground Truth는 라벨링 도구, Forecast는 시계열 예측 서비스입니다.",
    },
    {
      id: "d2-s-q3",
      type: "multi",
      prompt:
        "`Amazon Bedrock`과 `Amazon SageMaker JumpStart`의 차이점으로 올바른 설명을 모두 고르십시오. (2개 선택)",
      options: [
        "Amazon Bedrock은 서버리스 API를 통해 다중 파운데이션 모델을 제공하므로 호스팅 인스턴스를 직접 프로비저닝할 필요가 없다.",
        "Amazon Bedrock에 입력한 모든 고객 프롬프트는 자동으로 공용 파운데이션 모델의 차기 사전학습 데이터로 수집된다.",
        "Amazon SageMaker JumpStart는 오픈웨이트 모델을 전용 ML 인스턴스 엔드포인트에 배포해 세밀한 인프라·모델 제어를 가능하게 한다.",
        "Amazon Q Developer는 이미지에서 신분증 표 데이터를 추출하는 전용 OCR API다.",
      ],
      answerIndices: [0, 2],
      explanation:
        "Bedrock은 서버리스 FM 플랫폼(A)이고, SageMaker JumpStart는 전용 인스턴스 기반 오픈·독점 모델 배포 및 커스텀 제어에 강점이 있습니다(C). Bedrock은 고객 데이터를 기반 모델 학습에 재사용하지 않으며(B 오답), OCR 표 추출은 Amazon Textract입니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "`Amazon Q Business`와 `Bedrock Knowledge Bases` 요구사항을 혼동함",
      reason: "둘 다 사내 문서를 연결해 근거 기반 답변을 생성한다는 공통점이 있기 때문입니다.",
      fix: "별도 프론트엔드 개발 없이 '즉시 쓰는 사내 업무 챗봇 · 커넥터 · ACL'이면 `Amazon Q Business`, 자사 앱·API 내부에 RAG 엔진을 직접 심으려면 `Bedrock Knowledge Bases`입니다.",
    },
    {
      trap: "`Amazon Bedrock`에서 EC2 인스턴스 유형을 골라 모델 서버를 띄워야 한다고 생각함",
      reason: "SageMaker 엔드포인트 배포 개념과 혼동하기 쉽습니다.",
      fix: "`Bedrock`은 완전 관리형 서버리스 API입니다. EC2 인스턴스(`ml.g5` 등)를 고르는 것은 `SageMaker`입니다.",
    },
    {
      trap: "`Amazon Q Developer`를 일반 사내 HR 챗봇에 선택함",
      reason: "'사내 개발자들도 HR 문의를 한다'는 식으로 지문을 잘못 해석합니다.",
      fix: "`Q Developer`는 코드 작성·IDE·테스트·AWS 콘솔 진단 전용이고, 일반 업무·사내 문서 Q&A는 `Q Business`입니다.",
    },
  ],
  studyChecklist: [
    "AWS 생성형 AI 3계층 스택(인프라 · 모델 플랫폼 · 애플리케이션)의 구성 요소를 나열할 수 있다.",
    "`Amazon Bedrock`과 `Amazon SageMaker JumpStart`의 서버리스 편의성 vs 인프라·가중치 제어권 차이를 비교할 수 있다.",
    "`Amazon Bedrock`의 고객 데이터 비공개 및 재학습 미사용 보안 원칙을 설명할 수 있다.",
    "`Amazon Q Business`와 `Amazon Q Developer`의 대상 사용자, 연동 커넥터, 핵심 기능을 구분할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Generative AI on AWS Overview",
      url: "https://aws.amazon.com/generative-ai/",
    },
    {
      label: "What is Amazon Bedrock? — User Guide",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    },
    {
      label: "Amazon SageMaker JumpStart — Developer Guide",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/studio-jumpstart.html",
    },
    {
      label: "What is Amazon Q Business? — User Guide",
      url: "https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/what-is.html",
    },
    {
      label: "What is Amazon Q Developer? — User Guide",
      url: "https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html",
    },
    {
      label: "Data Protection in Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html",
    },
  ],
};
