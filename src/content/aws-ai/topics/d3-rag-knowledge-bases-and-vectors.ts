import type { AwsAiTopicDetail } from "../types";

export const D3_RAG_KNOWLEDGE_BASES_AND_VECTORS: AwsAiTopicDetail = {
  slug: "d3-rag-knowledge-bases-and-vectors",
  domainId: "d3-fm-applications",
  title: "RAG 파이프라인 · Bedrock Knowledge Bases · 벡터 DB 비교",
  subtitle:
    "청킹·임베딩·벡터 저장소 선택부터 `Amazon Bedrock Knowledge Bases`의 하이브리드 검색·출처 인용 흐름",
  updatedAt: "2026-12-23",
  estimatedMinutes: 12,
  summaryPoints: [
    {
      label: "핵심 원리",
      text: "`RAG`는 모델 가중치를 다시 학습하지 않고, 질문과 관련된 외부 문서를 검색해 프롬프트 문맥에 주입함으로써 환각과 지식 컷오프를 줄입니다.",
    },
    {
      label: "관리형 구성",
      text: "`Amazon Bedrock Knowledge Bases`는 `S3` 문서 수집·청킹·임베딩·벡터 저장소 동기화·출처 인용(`Citations`)까지 완전 관리형으로 연결합니다.",
    },
    {
      label: "저장소 선택",
      text: "기본 서버리스 자동 확장은 `OpenSearch Serverless`, 기존 관계형 DB 결합은 `Aurora pgvector`, 커넥터·권한 기반 엔터프라이즈 검색은 `Kendra GenAI Index`를 고릅니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "rag-ingestion-and-query-pipeline",
      term: "`RAG` 수집·질의 파이프라인과 `Bedrock Knowledge Bases`",
      englishTerm: "Ingestion Pipeline · Chunking · Retrieve & RetrieveAndGenerate",
      oneLineDef:
        "`RAG`는 사내 문서를 미리 쪼개 벡터로 저장하는 수집(Ingestion) 단계와, 질문 시 유사 조각을 찾아 FM에 넘기는 질의(Query) 단계로 동작합니다.",
      whyItExists:
        "파운데이션 모델은 학습 시점 이후의 정보나 비공개 사내 정책을 모릅니다. 매일 바뀌는 문서를 파인튜닝으로 반영하면 비용과 지연이 감당되지 않습니다.",
      howItWorks: [
        "문서 수집 및 파싱 (Amazon S3): PDF·HTML·Markdown 등 원천 문서를 데이터 소스로 지정하고 텍스트를 추출합니다.",
        "청킹 분할 (Chunking): 긴 문서를 검색·문맥 주입에 알맞은 조각(Chunk)으로 나눕니다. 너무 작으면 문맥이 끊기고 너무 크면 잡음이 섞입니다.",
        "임베딩 적재 (Embedding → Vector Store): 임베딩 모델로 각 청크를 숫자 벡터로 바꿔 메타데이터와 함께 벡터 저장소에 저장합니다.",
        "질의 검색 및 생성 (Retrieve · Generate): 사용자 질문을 벡터로 변환해 상위 청크를 검색한 뒤, FM이 근거 기반 답변과 출처 인용을 생성합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Fixed-size Chunking",
          role: "지정 토큰 수와 겹침 비율(Overlap)로 균일 분할하는 기본 방식입니다. 구현이 단순하고 예측 가능합니다.",
          example: "maxTokens: 300, overlapPercentage: 20",
        },
        {
          name: "Hierarchical / Semantic",
          role: "부모-자식 계층 구조를 유지하거나 의미 변화 경계에서 분할해 검색 정확도와 문맥 보존을 동시에 높입니다.",
          example: "장·절 단위 부모 청크 반환 + 소단위 자식 청크 매칭",
        },
        {
          name: "임베딩 모델 (Embedding)",
          role: "단어 철자가 달라도 의미가 비슷한 문장을 벡터 공간의 가까운 좌표로 배치합니다.",
          example: "Amazon Titan Text Embeddings V2",
        },
        {
          name: "Retrieve API",
          role: "관련 청크와 유사도 점수·메타데이터만 반환합니다. 커스텀 프롬프트나 외부 오케스트레이션에 유용합니다.",
          example: "bedrock-agent-runtime.retrieve()",
        },
        {
          name: "RetrieveAndGenerate API",
          role: "검색·프롬프트 증강·FM 답변 생성·출처 인용(`citations`) 반환까지 단일 호출로 처리합니다.",
          example: "bedrock-agent-runtime.retrieveAndGenerate()",
        },
      ],
      mentalModel:
        "파인튜닝이 **시험 전날 교과서를 통째로 외우는 공부**라면, `RAG`는 **질문을 듣고 필요한 책갈피 페이지(`Chunk`)만 펼쳐 정확히 근거를 대는 오픈북 시험**입니다.",
    },
    {
      id: "vector-store-selection",
      term: "벡터 저장소 선택: `OpenSearch Serverless` vs `Aurora pgvector` vs `Kendra`",
      englishTerm: "Supported Vector Stores & Enterprise Search Backends",
      oneLineDef:
        "AIF-C01에서는 조직의 기존 DB 자산, 운영 부담 허용치, 외부 SaaS 커넥터 필요성에 따라 Bedrock Knowledge Bases 백엔드를 구분해야 합니다.",
      whyItExists:
        "모든 RAG 워크로드가 같은 저장소를 쓰지 않습니다. 이미 PostgreSQL을 운영 중인 팀과 SharePoint·Confluence 권한 검색이 필요한 팀은 정답이 다릅니다.",
      howItWorks: [
        "빠른 관리형 기본값 검토 (OpenSearch Serverless): 인프라 관리 없이 자동 확장되는 벡터·전문 검색 컬렉션이 필요할 때 1순위로 검토합니다.",
        "관계형 데이터 결합 확인 (Aurora pgvector): 기존 비즈니스 테이블과 벡터 검색을 같은 SQL·트랜잭션 경계에서 묶고 싶을 때 선택합니다.",
        "엔터프라이즈 커넥터 검토 (Amazon Kendra GenAI Index): 여러 사내 SaaS 문서를 기본 커넥터로 수집하고 ACL 권한 기반 검색을 결합할 때 유리합니다.",
        "추가 대안 인지 (S3 Vectors · Neptune · Pinecone): 비용 최적화 대용량 저장(`S3 Vectors`), 관계 그래프(`Neptune Analytics`), 서드파티(`Pinecone` 등)도 지원합니다.",
      ],
      comparison: {
        title: "Bedrock Knowledge Bases 주요 백엔드 3종 비교",
        headers: ["백엔드 서비스", "핵심 강점", "권장 시나리오 (시험 키워드)"],
        rows: [
          [
            "`OpenSearch Serverless`",
            "클러스터 관리 불필요, 자동 확장, 벡터+키워드 하이브리드 검색",
            "Bedrock 기본 빠른 생성, 서버리스 RAG 신규 구축",
          ],
          [
            "`Aurora PostgreSQL` (`pgvector`)",
            "SQL 조인·ACID 트랜잭션과 벡터 유사도 검색(`HNSW`/`IVFFlat`) 통합",
            "이미 Aurora PostgreSQL 사용 중, 운영 DB 단일화",
          ],
          [
            "`Amazon Kendra` (`GenAI Index`)",
            "다수 엔터프라이즈 커넥터, 문서 파싱, 사용자 권한 인식 검색",
            "SharePoint·Jira·사내 포털 통합 검색, 즉시 구축",
          ],
        ],
      },
      mentalModel:
        "`OpenSearch Serverless`는 **자동 확장되는 전용 색인 도서관**, `Aurora pgvector`는 **기존 장부 금고에 붙인 색인 서랍**, `Kendra`는 **사내 여러 건물 서류를 알아서 모아오는 통합 사서**입니다.",
    },
    {
      id: "hybrid-search-and-citations",
      term: "하이브리드 검색 · 메타데이터 필터링 · 출처 인용",
      englishTerm: "Hybrid Search · Metadata Filtering · Grounded Citations",
      oneLineDef:
        "의미 유사도 기반 벡터 검색과 정확한 키워드 검색을 결합하면 고유명사·에러코드 누락이 줄어들고, 인용 출처(`Citations`)로 답변 검증 가능성을 확보합니다.",
      whyItExists:
        "벡터 검색만 쓰면 'ERR-402'나 제품 모델명처럼 철자가 정확히 맞아야 하는 질의를 놓칠 수 있습니다. 출처가 없으면 사용자는 환각 여부를 확인하기 어렵습니다.",
      howItWorks: [
        "벡터(시맨틱) 검색: 질문을 임베딩해 표현이 달라도 의미가 가까운 문서를 찾습니다.",
        "키워드(어휘) 검색: 정확한 단어·부품 코드·규정 번호가 포함된 문서를 BM25 방식으로 잡아냅니다.",
        "하이브리드 병합 및 필터: 두 점수를 합산해 재정렬하고, `year`·`department` 같은 메타데이터 필터로 검색 범위를 미리 좁힙니다.",
        "근거 인용 반환 (Citations): 최종 답변 문장이 참조한 `S3` 문서 URI와 청크 위치를 함께 돌려줘 투명성과 감사를 지원합니다.",
      ],
      comparison: {
        title: "RAG 검색 전략별 특징과 한계",
        headers: ["검색 방식", "작동 원리", "장점 및 주의점"],
        rows: [
          [
            "시맨틱(벡터) 검색",
            "임베딩 벡터 간 거리(코사인 등)로 의미 유사 청크 추출",
            "동의어·의역 질의에 강하나 고유 코드·정확한 용어 놓침 가능",
          ],
          [
            "어휘(키워드) 검색",
            "질문 단어의 정확한 일치 빈도로 문서 매칭",
            "모델번호·오류코드에 강하나 표현이 다른 유사 문맥 누락",
          ],
          [
            "하이브리드 검색",
            "벡터 검색 + 키워드 검색 점수를 결합해 상위 결과 선정",
            "정확도와 재현율 균형이 가장 우수 (`OpenSearch Serverless` 지원)",
          ],
          [
            "메타데이터 필터 + 인용",
            "부서·날짜 속성으로 후보 축소 후 `S3` 출처 URI 함께 반환",
            "최신 문서 우선 검색·권한 분리·답변 사실 검증에 필수",
          ],
        ],
      },
      mentalModel:
        "도서관에서 책 찾을 때 **주제 느낌으로 훑는 검색(벡터)**과 **정확한 책 제목·ISBN으로 찾는 검색(키워드)**을 같이 쓰고, 답변 끝에 **참고 페이지 번호(인용)**를 적는 방식입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  S3[("Amazon S3<br/>사내 문서")]:::accent --> CH["파싱 · 청킹<br/>(Fixed · Semantic)"]
  CH --> EM["임베딩 모델<br/>(Titan V2)"]
  EM --> VS[("벡터 저장소<br/>OpenSearch · pgvector")]
  Q["사용자 질문"]:::accent --> QE["질문 임베딩<br/>하이브리드 검색"]
  VS -.->|"상위 청크 · 메타데이터"| QE
  QE --> FM["Amazon Bedrock FM<br/>근거 기반 생성"]
  FM --> OUT["답변 + 출처 인용<br/>(Citations URI)"]:::warn`,
  diagramCaption:
    "Bedrock Knowledge Bases는 S3 문서를 청킹·임베딩해 벡터 저장소에 적재한 뒤, 질의 시 하이브리드 검색으로 가져온 관련 청크와 메타데이터를 FM 프롬프트에 주입해 출처 인용이 포함된 답변을 생성합니다.",
  decisionMatrix: [
    {
      scenario: "매일 갱신되는 사내 HR 규정을 챗봇에 반영하되, 모델 재학습 비용 없이 답변마다 원본 문서 링크를 붙이고 싶다.",
      choice: "`Amazon Bedrock Knowledge Bases` (RAG)",
      why: "S3 동기화로 최신 문서를 반영하고 `RetrieveAndGenerate`가 출처 인용(`Citations`)을 기본 제공합니다.",
      distractor: "파인튜닝은 데이터가 바뀔 때마다 재학습이 필요하며 정확한 출처 URI를 보장하지 않습니다.",
    },
    {
      scenario: "인프라 클러스터 관리 부담 없이 서버리스 방식으로 빠르게 RAG 벡터 저장소를 띄우고 하이브리드 검색까지 쓰고 싶다.",
      choice: "`Amazon OpenSearch Serverless`",
      why: "자동 확장·관리형 운영을 제공하며 Bedrock Knowledge Bases의 기본 벡터 저장소로 벡터+키워드 검색을 지원합니다.",
      distractor: "직접 EC2에 오픈소스 벡터 DB를 올리면 패치·샤딩·백업 부담이 커집니다.",
    },
    {
      scenario: "이미 상품·주문 데이터를 `Aurora PostgreSQL`에서 운영 중이며 SQL 조건 필터와 벡터 검색을 하나의 DB에서 처리하고 싶다.",
      choice: "`Amazon Aurora PostgreSQL` + `pgvector`",
      why: "기존 관계형 스키마·트랜잭션 경계를 유지한 채 벡터 유사도 검색(`HNSW`/`IVFFlat`)을 통합할 수 있습니다.",
      distractor: "별도 검색 클러스터를 신설하면 데이터 이중 동기화와 운영 복잡도가 증가합니다.",
    },
    {
      scenario: "에러코드(`E-4092`) 같은 정확한 문자열 검색과 의미 기반 문맥 검색 모두 높은 정확도로 찾고 싶다.",
      choice: "하이브리드 검색 (`Hybrid Search`)",
      why: "어휘 일치 점수와 벡터 유사도 점수를 결합해 고유 코드 누락과 의역 실패를 동시에 줄입니다.",
      distractor: "벡터 검색 단독 사용은 고유명사·에러코드의 정확한 일치를 놓칠 수 있습니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d3-q1",
      type: "single",
      prompt:
        "한 금융 회사가 매일 아침 업데이트되는 상품 약관 PDF 수백 건을 근거로 고객 챗봇이 답변하고, 각 답변에 참조한 문서 위치를 표시하도록 요구합니다. 모델 가중치는 재학습하지 않으려 합니다. 가장 적합한 접근 방식은 무엇입니까?",
      options: [
        "지속 사전학습(Continued Pre-training)을 매일 밤 실행한다.",
        "S3와 `Amazon Bedrock Knowledge Bases`를 연동한 RAG 아키텍처를 구축한다.",
        "지도 파인튜닝(Fine-tuning)으로 최신 약관 문장을 모델에 암기시킨다.",
        "FM의 `Temperature`를 `1.0`으로 높여 창의적인 답변을 유도한다.",
      ],
      answerIndices: [1],
      explanation:
        "자주 바뀌는 외부 문서 기반의 사실 응답과 출처 인용(Citations)이 필요하며 재학습을 피해야 할 때는 RAG가 정답입니다. Bedrock Knowledge Bases는 S3 동기화·청킹·임베딩·인용 반환을 관리형으로 제공합니다.",
    },
    {
      id: "d3-q2",
      type: "single",
      prompt:
        "이미 `Amazon Aurora PostgreSQL`에 고객 메타데이터와 계약 정보를 저장 중인 개발팀이 별도의 검색 엔진 인프라를 추가하지 않고 `Bedrock Knowledge Bases`용 벡터 저장소를 구성하려 합니다. 가장 적합한 선택은 무엇입니까?",
      options: [
        "`Amazon Aurora PostgreSQL`에 `pgvector` 확장을 활성화해 연결한다.",
        "`Amazon Rekognition` 컬렉션을 생성해 텍스트 임베딩을 저장한다.",
        "`AWS Glue` 크롤러를 실시간 벡터 엔드포인트로 대체한다.",
        "`Amazon CloudFront` 캐시에 PDF 청크를 직접 임베딩해 저장한다.",
      ],
      answerIndices: [0],
      explanation:
        "Aurora PostgreSQL은 `pgvector` 확장을 통해 관계형 데이터와 벡터 유사도 검색(HNSW/IVFFlat)을 함께 제공하며 Bedrock Knowledge Bases의 공식 지원 벡터 저장소입니다.",
    },
    {
      id: "d3-q3",
      type: "multi",
      prompt:
        "`RAG` 파이프라인에서 검색 품질과 답변 신뢰도를 높이기 위한 올바른 설계 원칙을 모두 고르십시오. (2개 선택)",
      options: [
        "청크 크기를 무제한으로 키워 전체 문서를 한 벡터로 압축하면 모든 고유명사가 항상 정확히 매칭된다.",
        "고유 코드나 모델명 질의와 의미 기반 질의를 모두 다루기 위해 벡터+키워드 하이브리드 검색을 적용한다.",
        "부서·작성 연도 같은 메타데이터 필터링을 활용해 오래되었거나 권한 밖인 문서를 검색 전에 제외한다.",
        "RAG를 사용하면 환각이 100% 사라지므로 출처 인용(Citations)과 근거 검증은 필요 없다.",
      ],
      answerIndices: [1, 2],
      explanation:
        "하이브리드 검색(B)은 정확한 키워드와 의미 유사도를 결합해 누락을 줄이고, 메타데이터 필터링(C)은 검색 범위를 정확히 좁힙니다. 지나치게 큰 청크는 검색 정밀도를 떨어뜨리며(A 오답), RAG도 잘못된 검색·요약으로 환각이 발생할 수 있어 인용·근거 검증이 필수입니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "최신 사실 정보 주입을 위해 RAG 대신 파인튜닝을 고름",
      reason: "파인튜닝이 '도메인 맞춤화'의 만능 해법이라고 오해하기 쉽습니다.",
      fix: "자주 바뀌는 사실·문서 근거·출처 인용은 `RAG`, 출력 톤·형식·전문 용어 적응은 파인튜닝으로 구분하세요.",
    },
    {
      trap: "임베딩 모델을 수집 시점과 질의 시점에 서로 다른 모델로 섞어 씀",
      reason: "같은 텍스트라면 다른 모델의 벡터라도 비교할 수 있다고 착각합니다.",
      fix: "임베딩 모델마다 벡터 공간과 차원이 다릅니다. 모델을 바꾸면 전체 문서를 다시 임베딩(재인덱싱)해야 합니다.",
    },
    {
      trap: "`Retrieve`와 `RetrieveAndGenerate` API 역할을 반대로 기억함",
      reason: "둘 다 Knowledge Base 질의 API라 이름만 보고 혼동하기 쉽습니다.",
      fix: "청크 검색 결과만 받아 직접 프롬프트를 조립할 때는 `Retrieve`, 검색+FM 답변+인용을 한 번에 받을 때는 `RetrieveAndGenerate`입니다.",
    },
  ],
  studyChecklist: [
    "수집 파이프라인(S3 → 청킹 → 임베딩 → 벡터 저장소)과 질의 파이프라인 흐름을 그려 설명할 수 있다.",
    "`Fixed-size`, `Hierarchical`, `Semantic` 청킹의 차이와 청크 크기가 검색 품질에 미치는 영향을 안다.",
    "`OpenSearch Serverless`, `Aurora pgvector`, `Kendra GenAI Index` 중 시나리오별 최적 선택지를 고를 수 있다.",
    "벡터 검색·키워드 검색·하이브리드 검색의 차이와 메타데이터 필터링 목적을 설명할 수 있다.",
    "`Retrieve`와 `RetrieveAndGenerate` API 차이 및 출처 인용(`Citations`)의 역할을 이해한다.",
  ],
  officialDocs: [
    {
      label: "Amazon Bedrock Knowledge Bases — User Guide",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
    },
    {
      label: "Supported Vector Stores for Knowledge Bases",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-supported.html",
    },
    {
      label: "How Knowledge Bases Work (Ingestion & Retrieval)",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-how.html",
    },
    {
      label: "Content Chunking & Parsing Strategies",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking-parsing.html",
    },
    {
      label: "What is Retrieval-Augmented Generation (RAG)? — AWS",
      url: "https://aws.amazon.com/what-is/retrieval-augmented-generation/",
    },
    {
      label: "Amazon OpenSearch Serverless — Developer Guide",
      url: "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless.html",
    },
    {
      label: "Aurora PostgreSQL with pgvector — User Guide",
      url: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html",
    },
    {
      label: "What is Amazon Kendra? — Developer Guide",
      url: "https://docs.aws.amazon.com/kendra/latest/dg/what-is-kendra.html",
    },
  ],
};
