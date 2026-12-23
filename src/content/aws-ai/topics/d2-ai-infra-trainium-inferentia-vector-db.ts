import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d2-ai-infra-trainium-inferentia-vector-db",
  domainId: "d2-generative-ai",
  title: "AI 전용 인프라 (Trainium · Inferentia · GPU)와 벡터 저장소 개요",
  subtitle:
    "대규모 학습용 AWS Trainium(Trn1/Trn2), 저지연 추론용 AWS Inferentia(Inf2), NVIDIA GPU(P5/G5) 인스턴스와 S3·FSx·벡터 DB 스토리지 아키텍처",
  updatedAt: "2026-12-23",
  estimatedMinutes: 10,
  summaryPoints: [
    {
      label: "AWS 전용 칩",
      text: "AWS는 대규모 모델 학습 비용을 낮추는 `AWS Trainium`과 프로덕션 추론 단가·지연시간을 최적화하는 `AWS Inferentia` 칩을 제공합니다.",
    },
    {
      label: "GPU와 Neuron SDK",
      text: "범용 CUDA 커스텀 코드가 필수면 NVIDIA GPU(`P5`/`G5`)를 쓰고, `AWS Neuron SDK`로 PyTorch·JAX 모델을 컴파일하면 `Trn1`/`Inf2`로 높은 가성비를 냅니다.",
    },
    {
      label: "스토리지 계층화",
      text: "원천 데이터는 `Amazon S3`, 대규모 분산 학습 초고속 파일 I/O는 `Amazon FSx for Lustre`, 의미 기반 검색 인덱스는 관리형 벡터 DB에 분리 배치합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "trainium-vs-inferentia-vs-gpu",
      term: "`AWS Trainium` · `AWS Inferentia` · `EC2 GPU` 가속기 비교",
      englishTerm: "Trainium (Training) · Inferentia (Inference) · NVIDIA GPU",
      oneLineDef:
        "AWS 자체 설계 AI 칩은 학습 전용(`Trainium`)과 추론 전용(`Inferentia`)으로 역할을 분리해 범용 GPU 대비 가격 대비 성능을 극대화합니다.",
      whyItExists:
        "파운데이션 모델 학습과 대량 추론 트래픽을 모두 최고가 범용 GPU로만 처리하면 클라우드 비용이 급증하므로, 워크로드 단계에 맞는 실리콘을 골라야 합니다.",
      howItWorks: [
        "AWS Trainium (Trn1 / Trn2): 딥러닝·FM 대규모 학습과 파인튜닝을 위해 설계된 칩입니다. 고속 인터커넥트(`EFA`)와 결합해 수만 개 칩 규모 분산 학습 비용을 절감합니다.",
        "AWS Inferentia (Inf2): 이미 학습 완료된 LLM·비전 모델을 실제 서비스에 배포해 추론할 때 저지연·고처리량·낮은 추론 단가를 제공합니다.",
        "NVIDIA GPU (P5 / G5): `H100` 기반 `P5`는 초고성능 분산 학습·추론에, `G5`는 그래픽·중소형 모델 추론 및 기존 CUDA 커널 호환이 필수인 워크로드에 적합합니다.",
      ],
      comparison: {
        title: "AI 연산 가속기 3종 선택 기준",
        headers: ["가속기 / 인스턴스", "주력 워크로드", "핵심 선택 포인트"],
        rows: [
          [
            "`AWS Trainium` (`EC2 Trn1` / `Trn2`)",
            "대규모 DL · FM 사전학습 및 파인튜닝",
            "GPU 대비 높은 학습 가성비 · EFA 분산 학습 지원",
          ],
          [
            "`AWS Inferentia` (`EC2 Inf2`)",
            "프로덕션 DL · LLM 실시간·대량 추론 서빙",
            "낮은 추론당 비용과 저지연 · 고에너지 효율",
          ],
          [
            "`NVIDIA GPU` (`EC2 P5` / `G5`)",
            "범용 CUDA 기반 학습 · 추론 · 멀티모달",
            "CUDA 생태계 100% 호환 · 최고 사양 H100 연산력(`P5`)",
          ],
        ],
      },
      mentalModel:
        "`Trainium`은 **선수를 키워내는 전용 훈련 센터**, `Inferentia`는 **실전 경기를 저렴하고 빠르게 뛰는 경량 레이싱카**, `NVIDIA GPU`는 **모든 도로 규격(CUDA)에 다 맞는 범용 슈퍼카**입니다.",
    },
    {
      id: "aws-neuron-sdk-and-efa",
      term: "`AWS Neuron SDK`와 고속 네트워킹(`EFA`)",
      englishTerm: "AWS Neuron SDK · Elastic Fabric Adapter",
      oneLineDef:
        "`AWS Neuron SDK`는 표준 PyTorch·JAX 코드를 `Trainium`과 `Inferentia` 하드웨어 명령어로 컴파일·최적화하며, `EFA`는 노드 간 초저지연 통신을 제공합니다.",
      whyItExists:
        "AWS 전용 실리콘을 쓰기 위해 코드를 바닥부터 새로 짤 필요 없이 기존 딥러닝 프레임워크 코드를 그대로 이식하고 다중 노드 병목을 없애기 위함입니다.",
      howItWorks: [
        "프레임워크 컴파일: `Neuron Compiler`가 PyTorch/JAX 연산 그래프를 분석해 `Trainium`/`Inferentia` 코어(NeuronCore)에 맞게 최적화합니다.",
        "단일 칩 이상 분산: 모델이 단일 칩 메모리를 넘을 때 텐서 병렬화(Tensor Parallelism)로 여러 NeuronCore에 모델 계층을 분할 배치합니다.",
        "노드 간 초고속 통신: `Elastic Fabric Adapter(EFA)`는 OS 커널 우회 네트워크 인터페이스로 다중 노드 분산 학습 시 GPU/Trainium 간 그래디언트 동기화 지연을 줄입니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "AWS Neuron SDK",
          role: "PyTorch·JAX 모델을 `Trainium`과 `Inferentia`에서 실행하도록 컴파일·프로파일링하는 공식 SDK입니다.",
          example: "기존 PyTorch 학습 스크립트에 몇 줄만 추가해 `Trn1`에서 학습 실행",
        },
        {
          name: "Elastic Fabric Adapter (EFA)",
          role: "수십~수백 대의 `Trn1`·`P5` 인스턴스 간에 패킷 지연 없이 집단 통신(All-Reduce)을 가속하는 네트워크 인터페이스입니다.",
          example: "70B 파라미터 LLM 분산 학습 시 노드 간 통신 병목 해소",
        },
        {
          name: "SageMaker 통합 실행",
          role: "`EC2`를 직접 띄우지 않아도 `SageMaker`에서 `ml.trn1`·`ml.inf2` 인스턴스 유형을 지정해 학습·추론할 수 있습니다.",
          example: "SageMaker 엔드포인트 인스턴스를 `ml.g5`에서 `ml.inf2`로 교체해 추론비 절감",
        },
      ],
      mentalModel:
        "`Neuron SDK`는 **기존 악보(PyTorch)를 AWS 전용 악기(Trainium/Inferentia)에 맞게 즉시 편곡해 주는 번역기**, `EFA`는 **오케스트라 단원들이 지연 없이 합을 맞추는 고속 신호선**입니다.",
    },
    {
      id: "ai-storage-and-vector-db-tier",
      term: "AI 스토리지 계층과 벡터 DB 아키텍처",
      englishTerm: "S3 · FSx for Lustre · Vector Databases",
      oneLineDef:
        "AI 워크로드는 내구성 높은 원천 저장소(`S3`), 수백 Gbps 학습용 병렬 파일시스템(`FSx for Lustre`), 고차원 유사도 인덱스(`Vector DB`)의 3가지 스토리지 역할로 나뉩니다.",
      whyItExists:
        "수천만 건의 이미지·텍스트를 일반 객체 API로 매 에포크마다 읽으면 GPU/Trainium이 데이터 대기로 놀게 되고, 반대로 벡터 유사도 검색을 일반 S3 파일 탐색으로 처리하면 수 초 이상 지연됩니다.",
      howItWorks: [
        "객체 데이터 레이크 (`Amazon S3`): 모델 체크포인트, 학습 원천 데이터, RAG용 PDF/문서를 가장 저렴하고 내구성 있게 보관합니다.",
        "고성능 병렬 파일시스템 (`FSx for Lustre`): `S3` 버킷과 투명하게 연동해 데이터를 미리 적재하고, 수백 대 학습 노드에 초고속 POSIX 파일 I/O를 공급합니다.",
        "벡터 검색 계층 (`Vector DB`): HNSW·IVFFlat 같은 근사 최근접 이웃(ANN) 인덱스를 유지해 밀리초 단위로 유사 문맥 청크를 반환합니다.",
      ],
      comparison: {
        title: "AI 워크로드 스토리지 3계층 역할 비교",
        headers: ["스토리지 유형", "대표 AWS 서비스", "최적 사용 시점"],
        rows: [
          [
            "객체 스토리지 (Object)",
            "`Amazon S3`",
            "원천 데이터 레이크, RAG 문서 원본, 학습 완료 모델 아티팩트 보관",
          ],
          [
            "고성능 병렬 파일시스템",
            "`Amazon FSx for Lustre`",
            "수백만 소형 파일·대용량 이미지 분산 학습 시 GPU 유휴 대기 제거",
          ],
          [
            "벡터 인덱스 저장소",
            "`OpenSearch Serverless`, `Aurora pgvector`, `MemoryDB`",
            "RAG 임베딩 벡터 저장 및 실시간 코사인 유사도 최근접 검색",
          ],
        ],
      },
      mentalModel:
        "`S3`는 **대형 물류 창고**, `FSx for Lustre`는 **공장 라인 바로 옆 초고속 컨베이어 벨트**, `Vector DB`는 **의미 좌표로 즉시 책을 찾아주는 색인 카드함**입니다.",
    },
    {
      id: "aws-managed-vector-stores",
      term: "AWS 관리형 벡터 데이터베이스 선택지",
      englishTerm: "OpenSearch · Aurora pgvector · MemoryDB · Neptune",
      oneLineDef:
        "RAG·시맨틱 검색용 벡터 DB는 기존 DB 자산, 지연시간 목표, 하이브리드 검색·그래프 결합 여부에 따라 최적의 AWS 서비스를 선택합니다.",
      whyItExists:
        "벡터 검색만을 위해 매번 새 인프라를 구축하기보다 워크로드 특성과 기존 운영 스택에 맞는 관리형 벡터 저장소를 고르는 것이 운영 효율에 유리합니다.",
      howItWorks: [
        "OpenSearch Serverless: 서버리스 자동 확장과 벡터+키워드 하이브리드 검색을 기본 제공해 신규 RAG 프로젝트의 표준 선택지입니다.",
        "Aurora PostgreSQL / RDS + `pgvector`: 기존 관계형 DB 테이블의 메타데이터 트랜잭션과 벡터 유사도 검색을 SQL 한 번으로 조인합니다.",
        "Amazon MemoryDB for Redis: 인메모리 아키텍처로 한 자릿수 밀리초(ms) 초저지연 벡터 검색 및 시맨틱 캐싱에 강점을 보입니다.",
        "Amazon Neptune Analytics: 지식 그래프 관계 탐색과 벡터 유사도 검색(GraphRAG)을 동시에 수행할 때 활용합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Amazon OpenSearch Serverless",
          role: "클러스터 관리 없이 자동 확장되는 벡터 엔진으로 Bedrock Knowledge Bases의 기본 저장소입니다.",
          example: "BM25 키워드 점수와 k-NN 벡터 점수를 결합한 하이브리드 검색",
        },
        {
          name: "Amazon Aurora PostgreSQL (`pgvector`)",
          role: "기존 RDB 환경에 확장만 켜서 관계형 조건 필터와 벡터 검색을 통합합니다.",
          example: "`WHERE tenant_id = 42` 조건과 코사인 거리 정렬을 단일 SQL로 처리",
        },
        {
          name: "Amazon MemoryDB",
          role: "인메모리 내구성 저장소로 마이크로초~밀리초 단위 초저지연 벡터 조회와 캐시에 적합합니다.",
          example: "자주 묻는 동일 의미 질문을 벡터 캐시에서 즉시 반환해 LLM 호출 절감",
        },
        {
          name: "Amazon Neptune Analytics",
          role: "개체 간 연결 그래프와 벡터 임베딩을 결합해 다단계 관계 추론 정확도를 높입니다.",
          example: "부품-공급사-규정 관계망과 문서 벡터를 함께 조회하는 GraphRAG",
        },
      ],
      mentalModel:
        "새로 짓는 전용 검색관은 `OpenSearch Serverless`, 기존 RDB 창고 옆 칸 확장은 `Aurora pgvector`, 즉각 꺼내 쓰는 초고속 작업대는 `MemoryDB`입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  S3["Amazon S3<br/>원천 데이터 · RAG 문서"] --> FSX["FSx for Lustre<br/>고속 병렬 학습 공급"]
  FSX --> TRN["Trainium · EC2 P5<br/>EFA 기반 분산 학습"]
  TRN --> MOD["학습 모델 아티팩트<br/>Neuron SDK 최적화"]
  MOD --> INF["Inferentia · EC2 G5<br/>저지연 · 저비용 추론"]
  S3 --> EMB["임베딩 파이프라인<br/>청킹 · 벡터화"]
  EMB --> VDB["관리형 벡터 DB<br/>OpenSearch · pgvector"]
  VDB --> INF
  class S3 accent
  class INF warn`,
  diagramCaption:
    "Amazon S3의 원천 데이터는 FSx for Lustre를 거쳐 Trainium 또는 GPU 클러스터에서 학습된 뒤 Inferentia로 저비용 서빙되며, RAG 문서 임베딩은 관리형 벡터 DB에 적재되어 추론 단계와 연동됩니다.",
  decisionMatrix: [
    {
      scenario: "이미 PyTorch로 검증된 대형 언어 모델의 추론 트래픽이 급증해 실시간 API 서버 비용을 대폭 절감하려 한다.",
      choice: "`AWS Inferentia` (`EC2 Inf2` / `ml.inf2`) + `Neuron SDK`",
      why: "프로덕션 추론 전용 칩인 Inferentia는 범용 GPU 대비 추론당 비용과 전력 소모를 크게 낮추면서도 낮은 지연을 유지하기 때문입니다.",
      distractor: "`AWS Trainium`은 대규모 모델 학습(Training) 최적화 칩이며 추론 비용 최적화 주력 칩이 아닙니다.",
    },
    {
      scenario: "자체 파운데이션 모델을 수주 동안 분산 학습하려 하는데, GPU 클러스터 비용을 아끼면서 다중 노드 통신 속도를 높이고 싶다.",
      choice: "`AWS Trainium` (`EC2 Trn1/Trn2`) + `EFA`",
      why: "Trainium은 대규모 모델 학습 가성비에 특화되어 있고 EFA가 노드 간 그래디언트 동기화 지연을 최소화하기 때문입니다.",
      distractor: "`AWS Inferentia`는 추론 전용 칩이므로 대규모 사전학습 클러스터용으로 선택하지 않습니다.",
    },
    {
      scenario: "수천만 개의 이미지 파일이 `S3`에 있는데, 분산 학습 중 가속기가 데이터 로딩을 기다리며 유휴 상태에 빠진다.",
      choice: "`Amazon FSx for Lustre` (`S3` 데이터 리포지토리 연동)",
      why: "S3 데이터를 병렬 POSIX 파일시스템으로 고속 캐싱해 학습 노드에 초고속 I/O 대역폭을 공급하기 때문입니다.",
      distractor: "단일 `EBS` 볼륨은 여러 학습 인스턴스에 동시 병렬 대역폭을 분산 공급하는 공유 학습 스토리지로 부적합합니다.",
    },
    {
      scenario: "기존 사내 서비스가 `Aurora PostgreSQL`을 쓰고 있으며, 별도 검색 클러스터 없이 고객 권한 조건과 벡터 검색을 함께 실행하려 한다.",
      choice: "`Amazon Aurora PostgreSQL` + `pgvector`",
      why: "관계형 테이블 트랜잭션과 SQL 필터링, 벡터 유사도 검색을 단일 DB 내에서 바로 결합할 수 있기 때문입니다.",
      distractor: "`Amazon S3` 자체만으로는 밀리초 단위 k-NN 벡터 유사도 검색 엔진 역할을 수행하지 못합니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d2-i-q1",
      type: "single",
      prompt:
        "한 AI 스타트업이 자체 개발한 딥러닝 추천·언어 모델의 학습은 완료했으나, 매일 수백만 건의 프로덕션 추론 요청을 처리하는 GPU 인스턴스 비용이 너무 높습니다. 기존 PyTorch 모델을 컴파일해 추론 비용 대비 성능과 처리량을 가장 효과적으로 개선할 수 있는 AWS 실리콘과 SDK 조합은 무엇입니까?",
      options: [
        "AWS Trainium + Amazon Textract",
        "AWS Inferentia (Inf2) + AWS Neuron SDK",
        "Amazon FSx for Lustre + Amazon Polly",
        "Amazon S3 Glacier + Amazon Lex",
      ],
      answerIndices: [1],
      explanation:
        "학습이 끝난 딥러닝/FM 모델의 프로덕션 추론 단가를 낮추고 저지연·고처리량을 달성하기 위한 전용 칩은 AWS Inferentia(Inf2)이며, PyTorch·JAX 모델을 이 칩에서 구동하도록 컴파일하는 도구는 AWS Neuron SDK입니다. Trainium은 학습 전용 칩입니다.",
    },
    {
      id: "d2-i-q2",
      type: "single",
      prompt:
        "수천만 장의 고해상도 의료 영상이 `Amazon S3`에 저장되어 있습니다. 다중 노드 `Trn1` 클러스터에서 분산 학습을 진행할 때 I/O 병목으로 학습 속도가 떨어지는 문제를 해결하기 위해 `S3` 앞단에 배치하기 가장 적합한 스토리지는 무엇입니까?",
      options: [
        "Amazon FSx for Lustre",
        "Amazon Glacier Deep Archive",
        "Amazon Simple Queue Service (SQS)",
        "AWS CloudTrail",
      ],
      answerIndices: [0],
      explanation:
        "Amazon FSx for Lustre는 S3와 네이티브로 연동해 대용량 학습 데이터를 초고속 병렬 파일시스템으로 제공함으로써 분산 학습 중 가속기의 I/O 대기 시간을 없앱니다. Glacier는 장기 아카이브용 저속 스토리지입니다.",
    },
    {
      id: "d2-i-q3",
      type: "multi",
      prompt:
        "AWS AI 인프라 및 관리형 벡터 데이터베이스 선택에 관한 설명으로 올바른 항목을 모두 고르십시오. (2개 선택)",
      options: [
        "AWS Trainium은 딥러닝 및 파운데이션 모델의 대규모 학습 비용을 최적화하도록 설계된 AWS 전용 칩이다.",
        "Elastic Fabric Adapter(EFA)는 다중 노드 분산 학습 시 인스턴스 간 통신 지연을 줄이는 고속 네트워크 인터페이스다.",
        "Amazon OpenSearch Serverless는 벡터 검색을 지원하지 않으므로 반드시 EC2에 수동으로 Redis를 설치해야 한다.",
        "모든 CUDA 전용 커스텀 C++ 커널은 별도 변경 없이 AWS Inferentia 하드웨어에서 직접 네이티브 실행된다.",
      ],
      answerIndices: [0, 1],
      explanation:
        "Trainium은 대규모 학습 최적화 칩(A)이고, EFA는 분산 학습 노드 간 초저지연 통신을 제공합니다(B). OpenSearch Serverless는 벡터 검색과 하이브리드 검색을 기본 지원하며(C 오답), CUDA 전용 커스텀 커널 호환이 필수인 경우는 NVIDIA GPU(P5/G5)를 사용해야 합니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "`AWS Trainium`과 `AWS Inferentia`의 용도를 반대로 기억함",
      reason: "둘 다 AWS 자체 AI 칩이고 `Neuron SDK`를 공유한다는 점에서 헷갈리기 쉽습니다.",
      fix: "`Train`이 들어간 `Trainium`은 모델 **학습(Training)**, `Infer`가 들어간 `Inferentia`는 모델 **추론(Inference)** 으로 단어 어원 그대로 구분하세요.",
    },
    {
      trap: "CUDA 전용 커스텀 코드가 필요한 워크로드에 `Inferentia`를 무조건 권함",
      reason: "AWS 전용 칩이 항상 최선이라는 단순 암기 때문입니다.",
      fix: "PyTorch/JAX 표준 그래프는 `Neuron SDK`로 `Trn1`/`Inf2`에 잘 올라가지만, NVIDIA CUDA 전용 커스텀 커널 의존성이 강하면 `EC2 P5/G5` GPU가 정답입니다.",
    },
    {
      trap: "대규모 분산 학습 파일 병목에 `S3` 대신 일반 `EBS` 단일 볼륨만 연결함",
      reason: "로컬 디스크보다 EBS가 더 빠를 것이라는 일반 웹 서버 습관 때문입니다.",
      fix: "다중 노드 병렬 학습에서 `S3` 데이터를 초고속으로 먹여주는 표준 답안은 항상 `Amazon FSx for Lustre`입니다.",
    },
  ],
  studyChecklist: [
    "`AWS Trainium`, `AWS Inferentia`, `NVIDIA GPU(P5/G5)` 각각의 주력 워크로드와 비용·호환성 차이를 구분할 수 있다.",
    "`AWS Neuron SDK`와 `Elastic Fabric Adapter(EFA)`가 AI 인프라에서 수행하는 역할을 설명할 수 있다.",
    "`Amazon S3`, `Amazon FSx for Lustre`, 벡터 DB의 3계층 AI 스토리지 역할을 연결할 수 있다.",
    "`OpenSearch Serverless`, `Aurora pgvector`, `MemoryDB`, `Neptune Analytics` 중 조건에 맞는 벡터 DB를 고를 수 있다.",
  ],
  officialDocs: [
    {
      label: "AWS Trainium Overview",
      url: "https://aws.amazon.com/ai/machine-learning/trainium/",
    },
    {
      label: "AWS Inferentia Overview",
      url: "https://aws.amazon.com/ai/machine-learning/inferentia/",
    },
    {
      label: "AWS Neuron Overview",
      url: "https://aws.amazon.com/ai/machine-learning/neuron/",
    },
    {
      label: "Amazon EC2 P5 & G5 Instances",
      url: "https://aws.amazon.com/ec2/instance-types/p5/",
    },
    {
      label: "What is Amazon FSx for Lustre?",
      url: "https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html",
    },
    {
      label: "Vector Engine for Amazon OpenSearch Serverless",
      url: "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html",
    },
  ],
};
