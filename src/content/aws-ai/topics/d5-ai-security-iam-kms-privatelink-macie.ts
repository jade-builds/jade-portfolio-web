import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d5-ai-security-iam-kms-privatelink-macie",
  domainId: "d5-security-governance",
  title: "AI 보안 아키텍처 (IAM · KMS · PrivateLink · Macie · CloudTrail)",
  subtitle:
    "공동 책임 모델의 AI 확장, 최소 권한 `IAM`, `KMS` CMK 암호화, `PrivateLink` 폐쇄망, `Amazon Macie` 민감정보 탐지",
  updatedAt: "2026-12-23",
  estimatedMinutes: 10,
  summaryPoints: [
    {
      label: "AI 공동 책임 모델",
      text: "AWS는 클라우드 인프라와 Bedrock 기반 FM 호스팅의 보안을 책임지고, 고객은 학습·RAG 데이터 보호, IAM 권한, KMS 키 관리, 입출력 검증을 책임집니다.",
    },
    {
      label: "신원 · 암호화 · 망 분리",
      text: "`IAM` 최소 권한으로 모델 호출과 S3 접근을 제한하고, `AWS KMS` CMK로 저장 데이터를 암호화하며, `AWS PrivateLink`로 퍼블릭 인터넷 없이 VPC 내부에서 호출합니다.",
    },
    {
      label: "민감정보 · 감사 분리",
      text: "`Amazon Macie`는 `S3` 저장소의 PII를 자동 스캔하고, `CloudTrail`은 API 제어 이력을, `Bedrock Model Invocation Logging`은 프롬프트·응답 본문을 감사합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "shared-responsibility-for-ai",
      term: "생성형 AI 환경의 AWS 공동 책임 모델",
      englishTerm: "AWS Shared Responsibility Model for AI/ML",
      oneLineDef:
        "AWS는 클라우드 기반 인프라와 관리형 서비스 운영 보안(Security OF the Cloud)을 담당하고, 고객은 데이터·권한·애플리케이션 안전(Security IN the Cloud)을 담당합니다.",
      whyItExists:
        "관리형 서비스(`Bedrock`, `Rekognition`)를 쓸 때와 직접 모델(`SageMaker`)을 학습·호스팅할 때 AWS와 고객의 책임 경계가 어떻게 이동하는지 시험에서 빈번히 출제됩니다.",
      howItWorks: [
        "AWS의 책임 영역 (OF the Cloud): 물리 데이터센터, GPU/Trainium 하드웨어, Bedrock의 호스팅 모델 인프라 패치, 전송·기본 암호화 계층을 관리합니다.",
        "고객의 책임 영역 (IN the Cloud): S3 학습·RAG 데이터의 분류와 암호화 키 선택, IAM 최소 권한 설정, 프롬프트 인젝션 방어와 출력 검증을 수행합니다.",
        "데이터 프라이버시 보장 (Bedrock Data Privacy): Amazon Bedrock은 고객의 프롬프트, 응답, 커스터마이징 데이터를 기본 모델 학습에 재사용하거나 타 고객과 공유하지 않습니다.",
        "서비스 추상화별 경계 이동: 완전 관리형 AI API보다 `SageMaker` 커스텀 컨테이너나 `EC2` 직접 호스팅으로 갈수록 OS·라이브러리 패치와 네트워크 보안 책임이 고객 쪽으로 커집니다.",
      ],
      comparison: {
        title: "AI 서비스 계층별 AWS vs 고객 보안 책임 경계",
        headers: ["서비스 계층", "AWS 담당 (OF the Cloud)", "고객 담당 (IN the Cloud)"],
        rows: [
          [
            "관리형 AI API (`Comprehend` · `Textract`)",
            "사전 학습 모델, 런타임 인프라, OS·런타임 패치",
            "IAM 권한, 입력 데이터 적법성, 출력 결과의 비즈니스 검증",
          ],
          [
            "`Amazon Bedrock` (서버리스 FM)",
            "FM 호스팅 인프라, 모델 가중치 격리, 기본 암호화",
            "IAM·KMS 키 정책, PrivateLink 구성, Guardrails·RAG 데이터 보호",
          ],
          [
            "`Amazon SageMaker` (커스텀 학습·배포)",
            "관리형 컴퓨팅 호스트, Hypervisor, SageMaker 제어 평면",
            "VPC/서브넷 배치, 커스텀 도커 이미지 취약점 관리, Clarify·IAM 구성",
          ],
          [
            "`EC2` 자체 호스팅 오픈웨이트 모델",
            "물리 인프라 및 가상화 계층",
            "OS 패치, CUDA/모델 프레임워크 보안, 방화벽·로드밸런서·로깅 전체",
          ],
        ],
      },
      mentalModel:
        "공동 책임 모델은 **아파트 임대 계약**과 같습니다. 건물주(AWS)는 건물 구조 안전, 엘리베이터 정비, 공용 보안(인프라)을 책임지고, 세입자(고객)는 현관문 잠금장치(IAM), 금고 보관(KMS), 집 안 물건 관리(데이터·출력)를 책임집니다.",
    },
    {
      id: "iam-kms-and-privatelink",
      term: "`IAM` · `AWS KMS` · `AWS PrivateLink` 심층 방어 통제",
      englishTerm: "Least Privilege · CMK Encryption · Private VPC Endpoint",
      oneLineDef:
        "AI 워크로드의 무단 호출을 `IAM`으로 막고, 유출 시에도 읽지 못하도록 `KMS`로 암호화하며, 아예 인터넷을 거치지 않도록 `PrivateLink`로 통신 경로를 격리합니다.",
      whyItExists:
        "규제 산업(금융·공공·헬스케어) 시험 시나리오에서는 세 가지 보안 요구(권한 통제, 키 통제 암호화, 인터넷 미경유 통신)를 동시에 만족하는 서비스 조합을 묻습니다.",
      howItWorks: [
        "최소 권한 접근 제어 (IAM): 사용자와 서비스 역할(Execution Role)에 꼭 필요한 모델 ARN과 특정 `S3` 프리픽스 작업(`bedrock:InvokeModel` 등)만 허용합니다.",
        "고객 관리형 키 암호화 (AWS KMS CMK): 학습 데이터, Knowledge Bases 벡터 저장소, 커스터마이징 모델 아티팩트, 호출 로그를 고객이 키 정책과 순환(Rotation)을 통제하는 `CMK`로 암호화합니다.",
        "전송 중 암호화 (TLS): 클라이언트와 AWS AI 엔드포인트 간 모든 API 트래픽을 TLS 1.2 이상으로 암호화합니다.",
        "비공개 네트워크 연결 (AWS PrivateLink): VPC 인터페이스 엔드포인트를 생성해 프롬프트와 응답 트래픽이 퍼블릭 인터넷을 거치지 않고 AWS 백본 내부로만 이동하게 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "IAM 역할 및 조건 키",
          role: "특정 VPC 엔드포인트나 특정 Bedrock 모델 ID만 호출하도록 `Condition` 기반 최소 권한을 강제합니다.",
          example: "RAG 파이프라인 역할에 특정 S3 버킷 읽기 및 지정 임베딩 모델 호출만 허용",
        },
        {
          name: "AWS KMS 고객 관리형 키 (CMK)",
          role: "고객이 키 생성·접근 정책·자동 교체·즉시 비활성화를 직접 제어해 데이터 암호화 통제권을 확보합니다.",
          example: "Bedrock 커스텀 모델 가중치 및 S3 감사 로그를 고객 CMK로 암호화",
        },
        {
          name: "AWS PrivateLink (VPC 엔드포인트)",
          role: "사설 IP 기반으로 VPC와 Bedrock/SageMaker API를 연결해 인터넷 게이트웨이 노출을 차단합니다.",
          example: "금융사 프라이빗 서브넷 앱이 인터넷 경로 없이 Bedrock 호출",
        },
        {
          name: "S3 VPC 게이트웨이 엔드포인트",
          role: "SageMaker 학습 인스턴스나 RAG 수집 잡이 S3에서 대량 문서를 읽을 때 AWS 내부망으로만 전송합니다.",
          example: "인터넷 접근이 차단된 프라이빗 서브넷에서 S3 학습 데이터 로드",
        },
      ],
      mentalModel:
        "`IAM`은 **출입증 검사**, `KMS CMK`는 **고객만 열쇠를 쥔 금고 자물쇠**, `PrivateLink`는 **외부 도로를 타지 않는 전용 지하 터널**입니다. 세 겹이 함께 작동해야 엔터프라이즈 보안을 충족합니다.",
    },
    {
      id: "macie-and-prompt-sanitization",
      term: "`Amazon Macie` 민감 데이터 탐지와 실시간 PII 마스킹 구분",
      englishTerm: "Data-at-Rest Discovery vs Runtime PII Filtering",
      oneLineDef:
        "`Amazon Macie`는 S3 버킷에 저장된 학습·RAG 문서 속 민감정보를 사전에 찾아내는 서비스이고, 실시간 대화 중 PII 가림은 `Guardrails`나 `Comprehend`가 담당합니다.",
      whyItExists:
        "시험에서 'S3에 쌓인 대량 문서의 개인정보 사전 식별'과 '사용자 챗봇 입력/출력의 실시간 마스킹'을 혼동시키는 오답이 매우 자주 나옵니다.",
      howItWorks: [
        "저장 데이터 스캔 (Amazon Macie): 머신러닝과 패턴 매칭으로 `S3` 버킷 내 주민등록번호·여권·신용카드·AWS 키 같은 민감정보와 퍼블릭 노출 버킷을 탐지합니다.",
        "수집 전 격리 (Pre-ingestion Hygiene): Macie가 찾아낸 PII 포함 문서는 RAG 벡터 저장소나 파인튜닝 데이터셋에 들어가기 전에 격리·익명화합니다.",
        "런타임 마스킹 (Guardrails / Comprehend): 이미 운영 중인 챗봇에 사용자가 실수로 카드번호를 입력하면 `Bedrock Guardrails`가 즉시 마스킹해 모델 전달과 응답 노출을 막습니다.",
      ],
      comparison: {
        title: "PII 탐지 · 보호 도구 3종 역할 비교",
        headers: ["서비스", "검사 대상 및 시점", "적합한 시험 시나리오"],
        rows: [
          [
            "`Amazon Macie`",
            "`Amazon S3`에 저장된 정적 파일(Data at Rest) 자동 스캔",
            "RAG 지식 베이스 또는 학습용 S3 버킷의 개인정보·금융정보 사전 식별",
          ],
          [
            "`Amazon Bedrock Guardrails`",
            "FM 입출력 프롬프트·응답(Data in Use) 실시간 검사",
            "사용자가 챗봇에 입력하거나 FM이 생성한 PII를 즉시 마스킹·차단",
          ],
          [
            "`Amazon Comprehend`",
            "API로 전달된 자유 텍스트 내 엔티티·PII 탐지 및 수정",
            "문서 파이프라인 전처리 단계에서 비정형 텍스트 PII 위치 추출·익명화",
          ],
        ],
      },
      mentalModel:
        "`Amazon Macie`는 **창고(`S3`)를 돌아다니며 기밀 서류가 섞여 있는지 적발하는 보안 감사관**이고, `Bedrock Guardrails`는 **대화창 앞을 지키며 실수로 뱉은 개인정보를 가려주는 실시간 검열관**입니다.",
    },
    {
      id: "cloudtrail-vs-invocation-logging",
      term: "`AWS CloudTrail` vs `Bedrock Model Invocation Logging` 감사 분리",
      englishTerm: "API Control/Call Metadata vs Prompt/Response Content Logging",
      oneLineDef:
        "`CloudTrail`은 '누가 언제 어떤 API를 호출했는지' 메타데이터를 기록하고, `Bedrock Model Invocation Logging`은 실제 프롬프트와 모델 응답 본문을 감사 저장소에 남깁니다.",
      whyItExists:
        "보안 감사 시 누가 모델을 껐다 켰는지 추적하는 요구와, 사용자가 실제로 어떤 질문을 입력했고 AI가 무엇을 답했는지 사후 조사하는 요구는 사용하는 로깅 계층이 다릅니다.",
      howItWorks: [
        "API 제어·호출 추적 (AWS CloudTrail): IAM 주체, 출발지 IP, 호출 시각, 모델 생성·삭제·호출 API 이벤트를 감사 로그로 남깁니다.",
        "입출력 본문 기록 (Model Invocation Logging): Bedrock 설정에서 활성화하면 입력 프롬프트, 출력 텍스트/이미지, 토큰 수, 가드레일 개입 여부를 `S3` 또는 `CloudWatch Logs`로 전송합니다.",
        "민감 로깅 암호화 및 경보 (KMS & CloudWatch): 기록된 프롬프트 본문에도 기밀이 포함될 수 있으므로 `KMS CMK` 암호화와 비정상 호출 급증 경보를 함께 구성합니다.",
      ],
      comparison: {
        title: "AI 감사 · 모니터링 로깅 서비스 비교",
        headers: ["로깅 도구", "기록되는 핵심 데이터", "주된 활용 목적"],
        rows: [
          [
            "`AWS CloudTrail`",
            "API 호출자(IAM), 시각, IP, 리소스 변경·Invoke 이벤트 메타데이터",
            "보안 침해 조사, 권한 오남용 추적, 규정 감사 증적",
          ],
          [
            "`Bedrock Model Invocation Logging`",
            "실제 프롬프트 전문, 모델 응답 본문, 메타데이터 및 토큰 사용량",
            "생성 품질 감사, 환각/부적절 응답 사후 분석, 데이터 보존 정책 준수",
          ],
          [
            "`Amazon CloudWatch`",
            "지연 시간(Latency), 호출 횟수, 스로틀링·오류율 메트릭 및 경보",
            "실시간 운영 상태 모니터링, 알람 트리거, 비용·성능 대시보드",
          ],
        ],
      },
      mentalModel:
        "`CloudTrail`은 **건물 출입 기록부(누가 몇 시에 몇 번 방에 들어갔는지)**이고, `Model Invocation Logging`은 **회의실 녹취록(안에서 실제로 무슨 질문과 답변이 오갔는지)**입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  APP["VPC 내 애플리케이션<br/>프라이빗 서브넷"] --> PL["AWS PrivateLink<br/>인터넷 미경유 엔드포인트"]
  IAM["IAM 최소 권한 · KMS CMK<br/>접근 통제 및 키 관리"] -.->|"인증 · 암복호화"| PL
  PL --> BR["Amazon Bedrock<br/>FM 추론 · Guardrails"]
  S3[("Amazon S3<br/>RAG · 학습 데이터")] --> MC["Amazon Macie<br/>저장 PII 자동 탐지"]
  BR --> CT["CloudTrail<br/>API 호출 메타 감사"]
  BR --> IL["Invocation Logging<br/>프롬프트 · 응답 저장"]
  class APP accent
  class MC warn
  class PL warn`,
  diagramCaption:
    "VPC 애플리케이션은 IAM 인증과 AWS PrivateLink를 통해 인터넷 경유 없이 Bedrock을 호출하며, 저장 데이터는 KMS 암호화와 Amazon Macie로 보호되고 API 및 대화 내용은 CloudTrail과 Invocation Logging으로 분리 감사됩니다.",
  decisionMatrix: [
    {
      scenario: "RAG Knowledge Base에 연결할 S3 버킷에 수만 건의 PDF가 올라와 있으며, 적재 전 주민등록번호나 카드번호가 섞여 있는지 자동 탐지하고 싶다.",
      choice: "`Amazon Macie`",
      why: "S3에 저장된 비정형 파일들을 자동으로 스캔해 PII와 민감 데이터를 식별·리포팅하는 전용 서비스이기 때문입니다.",
      distractor: "AWS CloudTrail은 API 호출 이력을 기록할 뿐 S3 파일 본문 안의 PII를 스캔하지 않습니다.",
    },
    {
      scenario: "금융권 AI 서비스에서 프롬프트와 응답 데이터가 외부 공용 인터넷망을 전혀 거치지 않고 VPC와 Amazon Bedrock 사이에서만 오가도록 격리해야 한다.",
      choice: "`AWS PrivateLink` (Bedrock 인터페이스 VPC 엔드포인트)",
      why: "VPC 내부 사설 IP에서 AWS 백본 네트워크만 통해 Bedrock API를 호출할 수 있기 때문입니다.",
      distractor: "AWS KMS는 데이터 암호화 서비스이지 트래픽을 인터넷에서 분리하는 네트워크 격리 도구가 아닙니다.",
    },
    {
      scenario: "보안 감사팀이 '누가 Bedrock 모델 호출 API를 실행했는지'와 '당시 실제 전달된 프롬프트 원문과 AI 답변이 무엇이었는지'를 모두 제출하라고 요구한다.",
      choice: "`AWS CloudTrail` + `Bedrock Model Invocation Logging`",
      why: "CloudTrail은 API 호출자와 행위 메타데이터를 기록하고, Invocation Logging은 프롬프트·응답 본문을 저장하기 때문입니다.",
      distractor: "CloudTrail 단독으로는 프롬프트와 응답 텍스트 본문을 확인할 수 없습니다.",
    },
    {
      scenario: "기업이 파운데이션 모델의 학습 데이터와 추론 로그를 AWS 기본 키가 아닌 자체 통제 키로 암호화하고, 필요 시 즉시 키 접근을 철회할 수 있어야 한다.",
      choice: "`AWS KMS` 고객 관리형 키 (`CMK`)",
      why: "CMK를 사용하면 고객이 키 정책, 사용 권한, 자동 교체 및 비활성화 권한을 직접 통제할 수 있기 때문입니다.",
      distractor: "IAM 정책만으로는 저장된 데이터 블록의 암호화 키 소유권과 철회 통제를 대체할 수 없습니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d5-t1-q1",
      type: "single",
      prompt:
        "한 헬스케어 기업이 사내 VPC의 프라이빗 서브넷에서 실행 중인 애플리케이션에서 `Amazon Bedrock`을 호출하려 합니다. 규정상 어떠한 추론 트래픽도 퍼블릭 인터넷을 통과해서는 안 됩니다. 가장 적절한 구성은 무엇입니까?",
      options: [
        "S3 버킷 정책에 퍼블릭 읽기 권한을 추가한다.",
        "`AWS PrivateLink`를 사용해 Amazon Bedrock용 인터페이스 VPC 엔드포인트를 구성한다.",
        "Bedrock 콘솔에서 Model Invocation Logging을 비활성화한다.",
        "VPC에 인터넷 게이트웨이(IGW)를 연결하고 IAM 사용자 액세스 키를 발급한다.",
      ],
      answerIndices: [1],
      explanation:
        "AWS PrivateLink 인터페이스 VPC 엔드포인트를 구성하면 VPC에서 Bedrock으로 향하는 모든 API 트래픽이 퍼블릭 인터넷을 거치지 않고 AWS 내부 네트워크로만 전달됩니다.",
    },
    {
      id: "d5-t1-q2",
      type: "single",
      prompt:
        "데이터 엔지니어링 팀이 `Amazon S3`에 수집된 대량의 고객 상담 문서에서 벡터 임베딩을 생성하기 전에, 여권 번호·신용카드 번호 같은 민감정보가 포함된 파일을 자동으로 찾아내 격리하려 합니다. 가장 적합한 AWS 서비스는 무엇입니까?",
      options: [
        "Amazon Macie",
        "AWS Artifact",
        "Amazon Inspector",
        "AWS Config",
      ],
      answerIndices: [0],
      explanation:
        "Amazon Macie는 S3 버킷 내 저장된 데이터에서 PII 및 금융·보안 민감정보를 머신러닝과 패턴 매칭으로 자동 탐지하는 데이터 보안 서비스입니다.",
    },
    {
      id: "d5-t1-q3",
      type: "multi",
      prompt:
        "`Amazon Bedrock` 환경의 데이터 프라이버시 및 공동 책임 모델에 대한 설명으로 올바른 항목을 모두 고르십시오. (2개 선택)",
      options: [
        "Amazon Bedrock은 고객이 입력한 프롬프트와 모델 출력을 기반 파운데이션 모델(FM) 재학습에 기본적으로 사용하지 않는다.",
        "Bedrock을 사용하면 프롬프트 인젝션 방어와 RAG 문서 내 접근 권한 관리는 AWS가 전적으로 책임진다.",
        "고객은 IAM 최소 권한 정책과 AWS KMS 고객 관리형 키(CMK)를 설정해 모델 호출과 저장 데이터를 보호해야 한다.",
        "AWS CloudTrail을 켜면 기본적으로 모든 Bedrock 프롬프트 원문과 응답 본문이 자동 저장된다.",
      ],
      answerIndices: [0, 2],
      explanation:
        "Bedrock은 고객 프롬프트·응답을 기본 모델 학습에 사용하지 않으며(A), IAM과 KMS CMK 구성은 고객의 보안 책임 영역입니다(C). 프롬프트 방어와 데이터 권한 관리는 고객 책임이며(B 오답), 프롬프트·응답 본문 저장에는 Bedrock Model Invocation Logging을 별도로 활성화해야 합니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "`AWS CloudTrail`이 프롬프트와 응답 내용까지 기록한다고 착각함",
      reason: "CloudTrail이 '모든 활동 로그'를 남긴다는 문구 때문에 본문 페이로드까지 저장된다고 오해합니다.",
      fix: "CloudTrail은 API 호출 이력(누가·언제·무슨 API)만 기록합니다. 프롬프트·응답 원문 저장은 반드시 `Bedrock Model Invocation Logging`을 고르세요.",
    },
    {
      trap: "VPC 내부 통신 격리 문제에서 `KMS`나 `IAM`만 고르고 `PrivateLink`를 놓침",
      reason: "보안 키워드만 보고 네트워크 경로 격리와 암호화를 구분하지 못합니다.",
      fix: "'인터넷 미경유·사설 IP 통신·VPC 내부 호출'이 보이면 무조건 `AWS PrivateLink`(VPC 엔드포인트)를 찾으세요.",
    },
    {
      trap: "S3 정적 데이터 PII 탐지에 `Guardrails`를, 실시간 챗봇 마스킹에 `Macie`를 고름",
      reason: "두 서비스 모두 PII 보호라는 목적을 공유해 시점을 혼동합니다.",
      fix: "`S3` 버킷 스캔은 `Macie`, FM 대화 중 실시간 마스킹은 `Bedrock Guardrails`입니다.",
    },
  ],
  studyChecklist: [
    "관리형 AI API, `Amazon Bedrock`, `Amazon SageMaker` 각각에서 AWS와 고객의 공동 책임 경계를 설명할 수 있다.",
    "`Amazon Bedrock`이 고객 프롬프트와 커스터마이징 데이터를 기본 모델 학습에 쓰지 않는다는 데이터 프라이버시 원칙을 말할 수 있다.",
    "`IAM` 최소 권한, `AWS KMS CMK` 암호화, `AWS PrivateLink` 비공개 VPC 호출이 각각 해결하는 보안 요구를 구분할 수 있다.",
    "`Amazon Macie`(S3 저장 PII 탐지)와 `Bedrock Guardrails`(실시간 대화 PII 마스킹)를 시나리오별로 정확히 고를 수 있다.",
    "`AWS CloudTrail`(API 메타데이터)과 `Bedrock Model Invocation Logging`(프롬프트·응답 본문)의 감사 차이를 설명할 수 있다.",
  ],
  officialDocs: [
    {
      label: "AWS Shared Responsibility Model",
      url: "https://aws.amazon.com/compliance/shared-responsibility-model/",
    },
    {
      label: "Security and Privacy in Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/security.html",
    },
    {
      label: "Using AWS PrivateLink with Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/using-vpc-endpoints.html",
    },
    {
      label: "What is Amazon Macie?",
      url: "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html",
    },
    {
      label: "Monitor model invocation using CloudWatch Logs and S3",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    },
  ],
};
