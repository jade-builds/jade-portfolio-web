import type { AwsAiDomainMeta, AwsAiTopicCatalogItem } from "./types";

export const AWS_AI_DOMAINS: readonly AwsAiDomainMeta[] = [
  {
    id: "d1-ai-ml-fundamentals",
    order: 1,
    code: "D1",
    title: "Fundamentals of AI and ML",
    koreanTitle: "AI · ML 기초",
    weight: "20%",
    description:
      "AI·ML·DL 계층 용어, 지도·비지도·강화학습 구분, 데이터 유형과 추론 방식(배치 vs 실시간), AWS 관리형 AI 서비스 매핑과 ML 수명주기를 정리합니다.",
  },
  {
    id: "d2-generative-ai",
    order: 2,
    code: "D2",
    title: "Fundamentals of GenAI",
    koreanTitle: "생성형 AI 기초",
    weight: "24%",
    description:
      "토큰·임베딩·Transformer 원리, 생성형 AI의 한계와 ROI 판단 기준, Amazon Bedrock · SageMaker · Amazon Q 스택, Trainium · Inferentia · 벡터 DB 인프라를 다룹니다.",
  },
  {
    id: "d3-fm-applications",
    order: 3,
    code: "D3",
    title: "Applications of Foundation Models",
    koreanTitle: "파운데이션 모델 응용",
    weight: "28%",
    description:
      "FM 선택과 추론 파라미터, RAG와 Bedrock Knowledge Bases, 프롬프트 엔지니어링과 인젝션 방어, RAG vs 파인튜닝 의사결정, 에이전트와 FM 평가 지표를 집중 정리합니다.",
  },
  {
    id: "d4-responsible-ai",
    order: 4,
    code: "D4",
    title: "Guidelines for Responsible AI",
    koreanTitle: "책임감 있는 AI",
    weight: "14%",
    description:
      "공정성·설명가능성·투명성 원칙, 편향과 환각 리스크 대응, Bedrock Guardrails와 A2I 휴먼 인 더 루프, SageMaker Clarify와 Model Cards를 다룹니다.",
  },
  {
    id: "d5-security-governance",
    order: 5,
    code: "D5",
    title: "Security, Compliance, and Governance",
    koreanTitle: "보안 · 규정 준수 · 거버넌스",
    weight: "14%",
    description:
      "IAM · KMS · PrivateLink · Macie 기반 AI 데이터 보호, 규정 준수·거버넌스 프레임워크, AIF-C01 전 범위 서비스 맵과 실전 풀이 전략으로 마무리합니다.",
  },
];

export const AWS_AI_TOPIC_CATALOG: readonly AwsAiTopicCatalogItem[] = [
  // Domain 1: Fundamentals of AI and ML (20%, 3 topics)
  {
    slug: "d1-ai-ml-dl-terminology",
    domainId: "d1-ai-ml-fundamentals",
    orderInDomain: 1,
    code: "D1-01",
    title: "AI · ML · DL 핵심 용어와 학습 패러다임 · 추론 방식",
    summary:
      "AI·ML·DL 계층 관계, 지도·비지도·강화학습 구분, 정형·비정형·라벨링 데이터 특성, `Batch Transform`과 실시간 엔드포인트 추론 선택 기준을 정리합니다.",
    status: "published",
    examWeight: "20%",
    estimatedMinutes: 10,
    keywords: ["AI/ML/DL", "Supervised", "Unsupervised", "Reinforcement", "Batch Inference"],
  },
  {
    slug: "d1-ml-usecases-and-aws-ai-services",
    domainId: "d1-ai-ml-fundamentals",
    orderInDomain: 2,
    code: "D1-02",
    title: "비즈니스 유스케이스별 AWS 관리형 AI 서비스 매핑",
    summary:
      "분류·회귀·예측 문제를 식별하고 `Comprehend` · `Rekognition` · `Textract` · `Transcribe` · `Translate` · `Polly` · `Personalize` 중 최적 서비스를 고릅니다.",
    status: "published",
    examWeight: "20%",
    estimatedMinutes: 10,
    keywords: ["Comprehend", "Rekognition", "Textract", "Transcribe", "Forecast"],
  },
  {
    slug: "d1-ml-lifecycle-and-metrics",
    domainId: "d1-ai-ml-fundamentals",
    orderInDomain: 3,
    code: "D1-03",
    title: "ML 수명주기 단계와 모델 성능 지표 (정밀도 · 재현율 · RMSE)",
    summary:
      "문제 정의부터 모니터링까지의 ML 파이프라인과 과적합·과소적합, 혼동 행렬(`Precision`/`Recall`/`F1`), `RMSE`·`MAE`·`AUC-ROC` 해석법을 정리합니다.",
    status: "published",
    examWeight: "20%",
    estimatedMinutes: 12,
    keywords: ["ML Lifecycle", "Overfitting", "Precision", "Recall", "RMSE"],
  },

  // Domain 2: Fundamentals of GenAI (24%, 4 topics)
  {
    slug: "d2-genai-tokens-embeddings-transformers",
    domainId: "d2-generative-ai",
    orderInDomain: 1,
    code: "D2-01",
    title: "토큰 · 임베딩 · Transformer 어텐션 핵심 원리",
    summary:
      "텍스트가 토큰 ID와 고차원 벡터 임베딩으로 변환되는 흐름, 셀프 어텐션 구조, 컨텍스트 윈도우와 확산(Diffusion)·멀티모달 모델 기초를 다룹니다.",
    status: "published",
    examWeight: "24%",
    estimatedMinutes: 10,
    keywords: ["Tokens", "Embeddings", "Transformer", "Self-Attention", "Diffusion"],
  },
  {
    slug: "d2-genai-capabilities-limitations-roi",
    domainId: "d2-generative-ai",
    orderInDomain: 2,
    code: "D2-02",
    title: "생성형 AI 역량 · 한계(환각/비결정성)와 비즈니스 ROI 평가",
    summary:
      "요약·생성·코드 보조 등 적합 과업과 환각·지식 컷오프·비결정성 같은 한계를 구분하고 비용·지연·정확도 기반 도입 타당성을 점검합니다.",
    status: "published",
    examWeight: "24%",
    estimatedMinutes: 9,
    keywords: ["Hallucination", "Non-determinism", "ROI", "Use Cases"],
  },
  {
    slug: "d2-aws-genai-stack-bedrock-sagemaker-q",
    domainId: "d2-generative-ai",
    orderInDomain: 3,
    code: "D2-03",
    title: "AWS 생성형 AI 3계층 스택 (Bedrock · SageMaker · Amazon Q)",
    summary:
      "인프라·모델 계층부터 서버리스 API(`Amazon Bedrock`), 커스텀 학습(`SageMaker JumpStart`), 업무 어시스턴트(`Amazon Q Business`/`Developer`) 선택 기준을 비교합니다.",
    status: "published",
    examWeight: "24%",
    estimatedMinutes: 11,
    keywords: ["Amazon Bedrock", "SageMaker", "Amazon Q", "JumpStart"],
  },
  {
    slug: "d2-ai-infra-trainium-inferentia-vector-db",
    domainId: "d2-generative-ai",
    orderInDomain: 4,
    code: "D2-04",
    title: "AI 전용 인프라 (Trainium · Inferentia · GPU)와 벡터 저장소 개요",
    summary:
      "학습 비용 최적화 칩(`AWS Trainium`), 저지연 추론 칩(`AWS Inferentia`), GPU 인스턴스(`P5`/`G5`)와 관리형 벡터 DB 역할을 구분합니다.",
    status: "published",
    examWeight: "24%",
    estimatedMinutes: 10,
    keywords: ["Trainium", "Inferentia", "EC2 P5", "Vector DB"],
  },

  // Domain 3: Applications of Foundation Models (28%, 5 topics)
  {
    slug: "d3-fm-selection-inference-and-throughput",
    domainId: "d3-fm-applications",
    orderInDomain: 1,
    code: "D3-01",
    title: "FM 선정 기준 · 추론 파라미터 · Provisioned Throughput",
    summary:
      "모달리티·컨텍스트·지연·비용별 FM 선정, `Temperature`/`Top-P`/`Top-K` 제어, `On-Demand`와 `Provisioned Throughput`·배치 추론 차이를 정리합니다.",
    status: "published",
    examWeight: "28%",
    estimatedMinutes: 11,
    keywords: ["Temperature", "Top-P", "On-Demand", "Provisioned Throughput"],
  },
  {
    slug: "d3-rag-knowledge-bases-and-vectors",
    domainId: "d3-fm-applications",
    orderInDomain: 2,
    code: "D3-02",
    title: "RAG 파이프라인 · Bedrock Knowledge Bases · 벡터 DB 비교",
    summary:
      "S3 문서 청킹·임베딩 수집부터 `OpenSearch Serverless` · `Aurora pgvector` · `Kendra GenAI Index` 선택, 하이브리드 검색과 인용 출처 반환 흐름을 정리합니다.",
    status: "published",
    examWeight: "28%",
    estimatedMinutes: 12,
    keywords: ["RAG", "Bedrock Knowledge Bases", "OpenSearch", "pgvector", "Kendra"],
  },
  {
    slug: "d3-prompt-engineering-and-injection",
    domainId: "d3-fm-applications",
    orderInDomain: 3,
    code: "D3-03",
    title: "프롬프트 엔지니어링 기법과 프롬프트 인젝션 방어",
    summary:
      "Zero-shot · Few-shot · Chain-of-Thought · 시스템 프롬프트 구조화 기법과 직접/간접 프롬프트 인젝션, 탈옥(Jailbreaking) 완화 원칙을 다룹니다.",
    status: "published",
    examWeight: "28%",
    estimatedMinutes: 10,
    keywords: ["Few-shot", "Chain-of-Thought", "Prompt Injection", "Jailbreak"],
  },
  {
    slug: "d3-fm-customization-vs-rag-finetuning",
    domainId: "d3-fm-applications",
    orderInDomain: 4,
    code: "D3-04",
    title: "프롬프트 vs RAG vs 파인튜닝 vs 지속 사전학습 의사결정",
    summary:
      "최신 사실 주입, 응답 형식 교정, 도메인 어휘 학습 등 요구사항에 따라 비용·데이터 라벨·유지보수 관점에서 최적 커스터마이징 경로를 선택합니다.",
    status: "published",
    examWeight: "28%",
    estimatedMinutes: 11,
    keywords: ["RAG", "Fine-tuning", "CPT", "RLHF", "Distillation"],
  },
  {
    slug: "d3-agentic-ai-and-fm-evaluation",
    domainId: "d3-fm-applications",
    orderInDomain: 5,
    code: "D3-05",
    title: "Bedrock Agents 워크플로와 FM 평가 지표 (ROUGE · BLEU · BERTScore)",
    summary:
      "Action Group · Lambda · Knowledge Base를 조합하는 에이전트 구조와 자동/사람/LLM-as-a-Judge 기반 FM 평가(`ROUGE`, `BLEU`, `BERTScore`)를 정리합니다.",
    status: "published",
    examWeight: "28%",
    estimatedMinutes: 11,
    keywords: ["Bedrock Agents", "ROUGE", "BLEU", "BERTScore", "Model Evaluation"],
  },

  // Domain 4: Guidelines for Responsible AI (14%, 3 topics)
  {
    slug: "d4-responsible-ai-principles-and-risks",
    domainId: "d4-responsible-ai",
    orderInDomain: 1,
    code: "D4-01",
    title: "책임감 있는 AI 8대 차원과 주요 리스크 (편향 · 환각 · 프라이버시)",
    summary:
      "AWS 책임감 있는 AI 핵심 차원(공정성·설명가능성·프라이버시·안전성·제어가능성 등)과 생성형 AI 고유의 유해성·지식재산권·과신 리스크를 정리합니다.",
    status: "published",
    examWeight: "14%",
    estimatedMinutes: 9,
    keywords: ["Responsible AI", "Fairness", "Bias", "Transparency"],
  },
  {
    slug: "d4-bedrock-guardrails-and-a2i",
    domainId: "d4-responsible-ai",
    orderInDomain: 2,
    code: "D4-02",
    title: "Amazon Bedrock Guardrails와 Augmented AI (A2I) 검토 루프",
    summary:
      "콘텐츠 필터·거부 주제·PII 마스킹·문맥 근거 검사(Contextual Grounding) 정책과 저신뢰 예측을 사람에게 라우팅하는 `Amazon A2I` 흐름을 비교합니다.",
    status: "published",
    examWeight: "14%",
    estimatedMinutes: 10,
    keywords: ["Guardrails", "PII Masking", "Contextual Grounding", "Amazon A2I"],
  },
  {
    slug: "d4-explainability-clarify-and-model-cards",
    domainId: "d4-responsible-ai",
    orderInDomain: 3,
    code: "D4-03",
    title: "설명가능성 (SHAP · SageMaker Clarify)과 Model Cards 투명성",
    summary:
      "블랙박스 vs 해석 가능 모델 트레이드오프, `SageMaker Clarify`의 데이터·모델 편향 탐지와 `SHAP` 특성 기여도, `Model Cards` 문서화 기준을 다룹니다.",
    status: "published",
    examWeight: "14%",
    estimatedMinutes: 9,
    keywords: ["SageMaker Clarify", "SHAP", "Model Cards", "Explainability"],
  },

  // Domain 5: Security, Compliance, and Governance (14%, 3 topics)
  {
    slug: "d5-ai-security-iam-kms-privatelink-macie",
    domainId: "d5-security-governance",
    orderInDomain: 1,
    code: "D5-01",
    title: "AI 보안 아키텍처 (IAM · KMS · PrivateLink · Macie · CloudTrail)",
    summary:
      "최소 권한 `IAM`, `KMS` 암·복호화, `AWS PrivateLink` 비공개 VPC 호출, `Amazon Macie` 민감정보 탐지, `CloudTrail` 감사 로그 구성을 정리합니다.",
    status: "published",
    examWeight: "14%",
    estimatedMinutes: 10,
    keywords: ["IAM", "KMS", "PrivateLink", "Macie", "CloudTrail"],
  },
  {
    slug: "d5-governance-compliance-and-scoping",
    domainId: "d5-security-governance",
    orderInDomain: 2,
    code: "D5-02",
    title: "AI 거버넌스 · 규정 준수 도구 (Artifact · Audit Manager · Config)",
    summary:
      "데이터 계보·보존 정책, AWS 공동 책임 모델의 AI 확장, `AWS Artifact` 규정 문서·`Audit Manager` 증적·`AWS Config`·`Model Registry` 거버넌스를 다룹니다.",
    status: "published",
    examWeight: "14%",
    estimatedMinutes: 9,
    keywords: ["Shared Responsibility", "AWS Artifact", "Audit Manager", "AWS Config"],
  },
  {
    slug: "d5-aif-c01-exam-strategy-and-service-map",
    domainId: "d5-security-governance",
    orderInDomain: 3,
    code: "D5-03",
    title: "AIF-C01 전 범위 AWS AI 서비스 맵과 실전 소거법 전략",
    summary:
      "시험 직전 5개 도메인 가중치에 맞춘 복습 순서, 키워드→AWS 서비스 빠른 매핑 표, 다지선다/순서형/매칭형 문제 소거법 루틴을 정리합니다.",
    status: "published",
    examWeight: "14%",
    estimatedMinutes: 10,
    keywords: ["AIF-C01", "Service Map", "Exam Strategy", "Elimination"],
  },
];
