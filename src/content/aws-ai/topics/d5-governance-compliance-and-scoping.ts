import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d5-governance-compliance-and-scoping",
  domainId: "d5-security-governance",
  title: "AI 거버넌스 · 규정 준수 도구 (Artifact · Audit Manager · Config)",
  subtitle:
    "계보·보존 정책, `AWS Artifact` 규정 문서, `Audit Manager` 증적, `AWS Config`·`Inspector`·Security Scoping Matrix",
  updatedAt: "2026-12-23",
  estimatedMinutes: 9,
  summaryPoints: [
    {
      label: "규정 · 감사 3총사",
      text: "`AWS Artifact`는 AWS 자체의 SOC/ISO/HIPAA 인증 문서를 제공하고, `AWS Audit Manager`는 고객 계정 증적을 자동 수집하며, `AWS Config`는 리소스 설정 규정 준수를 지속 평가합니다.",
    },
    {
      label: "취약점 · 계보 거버넌스",
      text: "`Amazon Inspector`는 SageMaker 컨테이너 이미지(ECR)와 EC2의 CVE 취약점을 스캔하고, `SageMaker Lineage Tracking`과 `Model Registry`는 학습 데이터부터 모델 배포까지의 계보를 추적합니다.",
    },
    {
      label: "Security Scoping Matrix",
      text: "생성형 AI 솔루션을 컨슈머 앱부터 자체 학습 FM까지 5가지 범위(Scope 1~5)로 구분해 조직의 보안 통제 강도와 책임 범위를 표준화합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "compliance-governance-aws-services",
      term: "규정 준수 및 거버넌스 5대 핵심 AWS 서비스 비교",
      englishTerm: "Artifact · Audit Manager · Config · Inspector · Trusted Advisor",
      oneLineDef:
        "AWS 컴플라이언스 서비스들은 'AWS 자체 인증서 조회', '고객 계정 감사 증적 수집', '설정 준수 감시', '소프트웨어 취약점 스캔'으로 역할이 명확히 나뉩니다.",
      whyItExists:
        "D5 도메인에서는 이름이 비슷한 규정 준수 도구들(`Artifact` vs `Audit Manager` vs `Config`)의 용도를 맞바꾼 오답 보기가 핵심 변별력 요소입니다.",
      howItWorks: [
        "AWS 규정 보고서 다운로드 (AWS Artifact): AWS 인프라가 SOC 2, ISO 27001, PCI DSS 등을 충족함을 증명하는 제3자 감사 보고서와 BAA 계약을 내려받습니다.",
        "고객 감사 증적 자동 수집 (AWS Audit Manager): GDPR, HIPAA, NIST AI 프레임워크 등에 맞춰 고객 AWS 계정의 CloudTrail·Config·Security Hub 증거를 자동 매핑합니다.",
        "리소스 구성 변경 감시 (AWS Config): S3 버킷 암호화 여부, KMS 키 사용, 퍼블릭 차단 같은 리소스 설정이 사내 규정에 맞는지 지속 평가하고 자동 교정합니다.",
        "컨테이너·패키지 취약점 스캔 (Amazon Inspector): SageMaker 커스텀 추론 컨테이너 이미지(ECR)나 EC2 인스턴스 내 알려진 소프트웨어 취약점(CVE)을 검사합니다.",
        "모범 사례 점검 (AWS Trusted Advisor): 보안·비용·내결함성 관점에서 S3 퍼블릭 접근이나 미사용 키 등 계정 전반의 최적화 권고를 제공합니다.",
      ],
      comparison: {
        title: "AWS 규정 준수 · 취약점 · 거버넌스 도구 매핑",
        headers: ["AWS 서비스", "핵심 검사 · 제공 대상", "시험 시나리오 판별 키워드"],
        rows: [
          [
            "`AWS Artifact`",
            "AWS가 보유한 글로벌 인증 보고서 및 규정 계약서(BAA 등)",
            "\"AWS의 SOC 2 / ISO 27001 보고서 다운로드\"",
          ],
          [
            "`AWS Audit Manager`",
            "고객 AWS 계정 사용 내역을 규제 프레임워크 증적으로 자동 수집",
            "\"HIPAA/GDPR 감사 대비 자동 증적 수집 및 평가 리포트\"",
          ],
          [
            "`AWS Config`",
            "AWS 리소스 구성 이력 추적 및 규정 준수 규칙 평가",
            "\"S3 암호화 비준수 탐지, 모델 관련 리소스 설정 변경 이력\"",
          ],
          [
            "`Amazon Inspector`",
            "EC2, Lambda, ECR 컨테이너 이미지의 CVE 및 네트워크 노출 스캔",
            "\"SageMaker 커스텀 컨테이너 이미지 취약점 자동 스캔\"",
          ],
          [
            "`AWS Trusted Advisor`",
            "보안 그룹·비용·할당량·백업 모범 사례 점검",
            "\"계정 전반의 비용 최적화 및 기본 보안 체크리스트 권고\"",
          ],
        ],
      },
      mentalModel:
        "`Artifact`는 **AWS 본사의 성적표 열람실**, `Audit Manager`는 **우리 회사의 감사 서류철 자동 편철기**, `Config`는 **사내 규정대로 세팅됐는지 감시하는 설정 감시관**, `Inspector`는 **컨테이너와 서버의 보안 백신 스캐너**입니다.",
    },
    {
      id: "genai-security-scoping-matrix",
      term: "생성형 AI 보안 범위 매트릭스 (`Generative AI Security Scoping Matrix`)",
      englishTerm: "5 Scopes of Generative AI Ownership & Risk",
      oneLineDef:
        "AWS가 제시하는 프레임워크로, 조직이 생성형 AI를 소비·구축하는 방식에 따라 5개 범위(Scope 1~5)로 나누어 데이터·모델·보안 통제 요구 수준을 설계합니다.",
      whyItExists:
        "모든 AI 프로젝트에 동일한 최고 수준 보안 규제를 적용하면 속도가 느려지고, 반대로 자체 파인튜닝 모델에 소비자용 챗봇 수준의 통제만 두면 대형 사고가 납니다.",
      howItWorks: [
        "Scope 1 — 컨슈머 애플리케이션: 일반 공개 웹 AI 챗봇 사용으로, 기업 데이터 유출 위험이 가장 커 사내 기밀 입력 금지 정책과 DLP가 핵심입니다.",
        "Scope 2 — 엔터프라이즈 애플리케이션: `Amazon Q Business` 같은 사내 SaaS형 AI로, 기업 IdP 인증과 문서 접근 권한(ACL) 승계가 핵심입니다.",
        "Scope 3 — 사전학습 FM API 활용: `Amazon Bedrock` 기본 FM이나 RAG를 호출하며, IAM·PrivateLink·Guardrails·RAG 데이터 격리가 중심입니다.",
        "Scope 4 — 파인튜닝 FM: 사내 데이터로 Bedrock 또는 SageMaker에서 FM 가중치를 조정하며, 학습 데이터 큐레이션·버전 관리·커스텀 모델 암호화가 추가됩니다.",
        "Scope 5 — 자체 학습 FM: 바닥부터 모델 아키텍처와 대용량 사전학습을 직접 수행하며, 저작권·데이터 계보·분산 학습 보안까지 최고 수준의 통제가 필요합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Scope 1 (컨슈머 앱)",
          role: "외부 공개 생성형 AI 서비스를 직원이 개인/업무용으로 사용하는 범위로, 데이터 유출·규정 위반 방지 정책이 최우선입니다.",
          example: "외부 무료 웹 챗봇에 고객 계약서 붙여넣기 차단",
        },
        {
          name: "Scope 2 (엔터프라이즈 앱)",
          role: "사내 연동형 AI 어시스턴트(`Amazon Q`)를 도입해 기존 사용자 권한 범위 내에서만 사내 문서를 검색·요약하게 합니다.",
          example: "인사팀 직원에게만 인사 규정 문서를 참조해 답변하는 Amazon Q",
        },
        {
          name: "Scope 3 (사전학습 FM + RAG)",
          role: "사내 앱에서 `Bedrock` 기본 모델을 API로 호출하고 `Knowledge Bases`로 문맥을 주입하는 가장 보편적 엔터프라이즈 범위입니다.",
          example: "RAG 기반 사내 기술 지원 챗봇에 Guardrails와 PrivateLink 적용",
        },
        {
          name: "Scope 4 (파인튜닝된 FM)",
          role: "도메인 전용 데이터로 파인튜닝해 전용 모델 가중치를 보유하므로 학습 데이터 계보·보존·전용 모델 KMS 암호화가 필수입니다.",
          example: "사내 의료 판독 요약을 위해 Bedrock 커스텀 파인튜닝 수행",
        },
        {
          name: "Scope 5 (자체 구축 FM)",
          role: "사전학습부터 모든 스택을 직접 소유하므로 대규모 데이터 라이선스 검증, 편향·독성 벤치마킹, 인프라 보안 전체를 통제합니다.",
          example: "독자 언어 파운데이션 모델을 Trainium 클러스터에서 사전학습",
        },
      ],
      mentalModel:
        "5단계 Scope는 **식당 이용 방식의 5단계**와 같습니다. 길거리 음식(Scope 1)부터 사내 구내식당(Scope 2), 밀키트 조리(Scope 3), 맞춤 레시피 변형(Scope 4), 직접 농사짓기(Scope 5)로 갈수록 자율성과 함께 위생·안전 관리 책임이 커집니다.",
    },
    {
      id: "data-lineage-retention-and-sagemaker-governance",
      term: "데이터 계보 · 보존 정책과 `SageMaker` 거버넌스 도구",
      englishTerm: "Data Lineage · Retention Policy · Model Registry · Role Manager",
      oneLineDef:
        "모델이 어떤 데이터 버전·코드·하이퍼파라미터에서 탄생했는지 계보(Lineage)를 추적하고, 데이터 보존·삭제 주기와 팀별 최소 권한을 일관되게 관리하는 체계입니다.",
      whyItExists:
        "규제 감사나 모델 오류 발생 시 '문제가 된 모델이 어떤 S3 스냅샷으로 학습됐는지' 추적할 수 없거나, 만료된 고객 데이터를 지우지 못하면 법적 제재를 받습니다.",
      howItWorks: [
        "계보 추적 (SageMaker Lineage Tracking): 학습 입력 데이터 URI, 전처리 스크립트, 학습 잡, 생성된 모델 아티팩트, 배포 엔드포인트 간의 그래프 관계를 자동 기록합니다.",
        "버전 및 승인 게이트 (SageMaker Model Registry): 모델 버전을 카탈로그로 관리하고, 검증을 통과한 모델만 승인(`Approved`) 상태로 바꿔 프로덕션에 배포합니다.",
        "역할 템플릿 표준화 (SageMaker Role Manager): 데이터 과학자·MLOps 엔지니어 직무별 최소 권한 IAM 역할을 GUI 기반으로 빠르게 생성합니다.",
        "데이터 보존 및 라이선스 관리 (Retention & Licensing): `S3 Lifecycle`과 `Object Lock`으로 법적 보존·자동 파기를 구현하고, 학습 데이터 출처·라이선스 조건을 검증합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "SageMaker Lineage Tracking",
          role: "데이터셋 → 전처리 → 학습 → 평가 → 엔드포인트 간 종속성과 계보를 그래프로 추적해 재현성과 감사를 지원합니다.",
          example: "오류 모델이 참조한 특정 날짜의 S3 학습 데이터셋 버전 역추적",
        },
        {
          name: "SageMaker Model Registry",
          role: "모델 버전을 중앙 등록하고 `PendingManualApproval` → `Approved` 승인 워크플로를 강제합니다.",
          example: "Clarify 편향 테스트를 통과한 모델 버전만 프로덕션 배포 승인",
        },
        {
          name: "SageMaker Role Manager",
          role: "ML 프로젝트 페르소나별(데이터 준비, 모델 학습, 배포 등) 최소 권한 IAM 역할을 표준 템플릿으로 생성합니다.",
          example: "신규 ML 프로젝트 팀원에게 학습 실행 전용 최소 권한 역할 발급",
        },
        {
          name: "S3 수명주기 · 보존 정책",
          role: "개인정보 보관 만료 시 자동 삭제(`Expiration`)하거나 감사 로그 변조 방지를 위해 `S3 Object Lock(WORM)`을 적용합니다.",
          example: "추론 감사 로그는 5년 Object Lock 보관 후 자동 파기",
        },
      ],
      mentalModel:
        "`Lineage Tracking`과 `Model Registry`는 **식품의 원산지 이력 추적제와 출고 합격 도장**입니다. 어떤 농장(데이터)에서 어떤 공정(학습 코드)을 거쳐 합격 도장(Approved)을 받고 매대(엔드포인트)에 올랐는지 끝까지 역추적할 수 있습니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  SC["Security Scoping<br/>Scope 1~5 통제 수준 결정"] --> DT["데이터 거버넌스<br/>보존 주기 · 라이선스 · S3 Lock"]
  DT --> SM["SageMaker 학습 · 배포<br/>Lineage · Model Registry"]
  SM --> IN["Amazon Inspector<br/>컨테이너 CVE 취약점 스캔"]
  SM --> CF["AWS Config<br/>리소스 설정 준수 평가"]
  IN --> AM["AWS Audit Manager<br/>규정 준수 증적 자동 수집"]
  CF --> AM
  AR["AWS Artifact<br/>AWS 자체 SOC · ISO 보고서"] --> AM
  class SC accent
  class AM warn`,
  diagramCaption:
    "조직은 먼저 Security Scoping Matrix로 통제 범위를 정한 뒤 데이터 계보·보존·취약점(Inspector)·설정(Config)을 통제하며, AWS Artifact 보고서와 Audit Manager 증적을 결합해 감사를 완료합니다.",
  decisionMatrix: [
    {
      scenario: "외부 감사인이 AWS 클라우드 인프라 자체가 SOC 2 Type II와 ISO 27001 인증을 받았는지 공식 보고서를 요구한다.",
      choice: "`AWS Artifact`",
      why: "AWS가 보유한 글로벌 보안·규정 준수 감사 보고서와 계약 문서를 셀프서비스로 내려받는 곳이기 때문입니다.",
      distractor: "AWS Audit Manager는 AWS의 보고서가 아니라 고객 계정 내부 리소스의 감사 증적을 수집합니다.",
    },
    {
      scenario: "HIPAA 및 GDPR 감사에 대비해 우리 회사의 AWS 계정 리소스와 AI 파이프라인 설정이 규정을 지키고 있다는 증적 자료를 자동으로 모아 보고서를 만들고 싶다.",
      choice: "`AWS Audit Manager`",
      why: "CloudTrail, Config 등 계정 데이터를 사전 구축된 컴플라이언스 프레임워크 기준의 감사 증적으로 자동 매핑하기 때문입니다.",
      distractor: "AWS Artifact는 AWS 본사의 인증 문서만 제공하며 고객 계정의 운영 증적을 수집하지 않습니다.",
    },
    {
      scenario: "의료 AI 모델이 잘못된 예측을 내렸을 때, 해당 모델 버전을 학습시키는 데 쓰인 정확한 S3 데이터 스냅샷과 학습 잡 파라미터를 역추적해야 한다.",
      choice: "`Amazon SageMaker Lineage Tracking` + `Model Registry`",
      why: "데이터셋부터 전처리·학습·평가·모델 버전·배포 엔드포인트까지의 계보 그래프를 추적하기 때문입니다.",
      distractor: "Amazon Inspector는 컨테이너 소프트웨어의 CVE 취약점을 찾는 도구이지 학습 데이터 계보를 기록하지 않습니다.",
    },
    {
      scenario: "누군가 실수로 AI 학습 데이터가 담긴 S3 버킷의 기본 암호화나 퍼블릭 액세스 차단 설정을 끄면 즉시 탐지해 규정 위반으로 표시하고 싶다.",
      choice: "`AWS Config`",
      why: "AWS 리소스의 설정 변경 이력을 기록하고 지정된 규칙(Config Rules) 위반 여부를 지속 평가하기 때문입니다.",
      distractor: "AWS Trusted Advisor는 주기적 권고 점검에 가깝고, 실시간 구성 변경 이력과 세밀한 규칙 자동 평가·교정은 AWS Config가 담당합니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d5-t2-q1",
      type: "single",
      prompt:
        "한 바이오 기업이 규제 감사를 앞두고 두 가지 문서를 준비해야 합니다. 첫째는 AWS 인프라가 ISO 27001 인증을 보유했다는 공식 보고서이고, 둘째는 자사 AWS 계정 내 AI 워크로드가 HIPAA 규정을 준수하고 있다는 지속적 운영 증적입니다. 순서대로 적합한 AWS 서비스 조합은 무엇입니까?",
      options: [
        "AWS Config / Amazon Inspector",
        "AWS Artifact / AWS Audit Manager",
        "AWS Audit Manager / AWS Artifact",
        "Amazon Macie / AWS CloudTrail",
      ],
      answerIndices: [1],
      explanation:
        "AWS가 보유한 ISO 27001, SOC 2 등 제3자 인증 보고서를 받는 서비스는 AWS Artifact이고, 고객 계정 내 리소스와 로그로부터 HIPAA 같은 프레임워크 감사 증적을 자동 수집하는 서비스는 AWS Audit Manager입니다.",
    },
    {
      id: "d5-t2-q2",
      type: "single",
      prompt:
        "AWS 생성형 AI 보안 범위 매트릭스(Generative AI Security Scoping Matrix)에서 기업이 `Amazon Bedrock`의 사전학습 파운데이션 모델 API를 호출하고 사내 문서를 `Knowledge Bases`로 연결해 챗봇을 구축하는 경우는 어느 범위에 해당합니까?",
      options: [
        "Scope 1 — 컨슈머 애플리케이션",
        "Scope 2 — 엔터프라이즈 애플리케이션",
        "Scope 3 — 사전학습 FM API 기반 자체 앱",
        "Scope 5 — 자체 학습 파운데이션 모델",
      ],
      answerIndices: [2],
      explanation:
        "외부/기성 FM API(Bedrock)와 사내 RAG 데이터를 조합해 자체 애플리케이션을 구축하는 단계는 Scope 3에 해당합니다. SaaS형 Amazon Q 사용은 Scope 2, 가중치를 직접 조정하면 Scope 4, 바닥부터 사전학습하면 Scope 5입니다.",
    },
    {
      id: "d5-t2-q3",
      type: "multi",
      prompt:
        "AI 모델 및 컨테이너 거버넌스를 위한 AWS 도구 설명으로 올바른 항목을 모두 고르십시오. (2개 선택)",
      options: [
        "`Amazon Inspector`는 SageMaker용 커스텀 ECR 컨테이너 이미지에 포함된 OS 및 패키지 CVE 취약점을 스캔한다.",
        "`AWS Config`는 모델의 편향 점수(DI, DPPL)를 계산해 SHAP 설명 그래프를 생성한다.",
        "`Amazon SageMaker Model Registry`는 모델 버전을 카탈로그로 관리하고 프로덕션 배포 전 승인 상태를 통제한다.",
        "`AWS Artifact`를 사용하면 모델 추론 중 발생하는 유해 프롬프트를 실시간으로 차단할 수 있다.",
      ],
      answerIndices: [0, 2],
      explanation:
        "Amazon Inspector는 ECR 컨테이너 이미지와 EC2 등의 소프트웨어 취약점을 스캔하며(A), SageMaker Model Registry는 모델 버전과 배포 승인 워크플로를 관리합니다(C). 편향 및 SHAP 분석은 SageMaker Clarify가 담당하고(B 오답), 실시간 유해 프롬프트 차단은 Bedrock Guardrails 역할입니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "`AWS Artifact`와 `AWS Audit Manager`를 반대로 고름",
      reason: "둘 다 '컴플라이언스 감사'라는 단어와 연결되어 주체(AWS vs 고객 계정)를 놓치기 쉽습니다.",
      fix: "AWS가 딴 인증서 다운로드 = `Artifact`, 우리 회사 계정의 감사 증적 자동 수집 = `Audit Manager`로 못 박아 두세요.",
    },
    {
      trap: "컨테이너 취약점 스캔에 `Macie`나 `Config`를 선택함",
      reason: "보안 스캔이라는 넓은 표현만 보고 대상(데이터 vs 설정 vs 소프트웨어)을 구분하지 못합니다.",
      fix: "S3 파일 내 PII 스캔은 `Macie`, 리소스 설정 규칙 검사는 `Config`, ECR 이미지·OS CVE 취약점 스캔은 `Amazon Inspector`입니다.",
    },
    {
      trap: "`SageMaker Lineage Tracking`과 `CloudTrail`을 혼동함",
      reason: "둘 다 '추적(Tracking/Trail)'이라는 뜻이 들어가 헷갈립니다.",
      fix: "API 보안 호출 이력은 `CloudTrail`, 어떤 데이터·코드·하이퍼파라미터로 어떤 모델 버전이 학습됐는지 ML 계보 추적은 `Lineage Tracking`입니다.",
    },
  ],
  studyChecklist: [
    "`AWS Artifact`, `AWS Audit Manager`, `AWS Config`, `Amazon Inspector`, `AWS Trusted Advisor` 5가지의 역할을 한 줄씩 구분해 말할 수 있다.",
    "`Generative AI Security Scoping Matrix`의 Scope 1~5 분류 기준과 대표 서비스(`Amazon Q`, `Bedrock`, 파인튜닝, 자체 사전학습)를 매핑할 수 있다.",
    "`SageMaker Lineage Tracking`, `Model Registry`, `Role Manager`가 ML 거버넌스에서 담당하는 역할을 설명할 수 있다.",
    "데이터 보존 주기(`S3 Lifecycle`, `Object Lock`)와 학습 데이터 라이선스·출처 검증이 왜 AI 거버넌스의 필수 요소인지 설명할 수 있다.",
    "시나리오 문제에서 'AWS 인증 보고서'와 '고객 계정 감사 증적' 키워드를 보고 3초 안에 Artifact와 Audit Manager를 가려낼 수 있다.",
  ],
  officialDocs: [
    {
      label: "AWS Artifact — Compliance Reports and Agreements",
      url: "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html",
    },
    {
      label: "What is AWS Audit Manager?",
      url: "https://docs.aws.amazon.com/audit-manager/latest/userguide/what-is.html",
    },
    {
      label: "What is AWS Config?",
      url: "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html",
    },
    {
      label: "What is Amazon Inspector?",
      url: "https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html",
    },
    {
      label: "Generative AI Security Scoping Matrix — AWS Security Blog",
      url: "https://aws.amazon.com/blogs/security/securing-generative-ai-applying-relevant-security-controls/",
    },
    {
      label: "Amazon SageMaker Governance (Role Manager · Model Cards · Model Dashboard)",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/governance.html",
    },
  ],
};
