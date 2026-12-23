import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d2-genai-tokens-embeddings-transformers",
  domainId: "d2-generative-ai",
  title: "토큰 · 임베딩 · Transformer 어텐션 핵심 원리",
  subtitle:
    "토큰화와 컨텍스트 윈도우, 청킹과 고차원 벡터 임베딩, Transformer 셀프 어텐션 구조와 확산(Diffusion)·멀티모달 생성 원리",
  updatedAt: "2026-12-23",
  estimatedMinutes: 10,
  summaryPoints: [
    {
      label: "토큰과 한계 길이",
      text: "LLM은 문장을 서브워드 토큰(Token) 단위로 분해해 처리하며, 입력 프롬프트와 모델 출력 토큰의 합이 컨텍스트 윈도우를 초과할 수 없습니다.",
    },
    {
      label: "청킹과 벡터 의미",
      text: "긴 문서를 청크로 쪼개 임베딩 모델에 통과시키면 의미가 수치 좌표(벡터)로 변환되어 의미 기반 유사도 검색이 가능해집니다.",
    },
    {
      label: "아키텍처 차이",
      text: "언어 모델은 셀프 어텐션 기반 `Transformer`로 다음 토큰 확률을 예측하고, 이미지 생성 모델은 노이즈를 점진적으로 제거하는 `Diffusion` 방식을 씁니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "tokens-and-context-window",
      term: "토큰화(Tokenization)와 컨텍스트 윈도우(Context Window)",
      englishTerm: "Tokens · Subwords · Context Window",
      oneLineDef:
        "토큰은 모델이 텍스트를 읽고 생성하는 최소 원자 단위이며, 컨텍스트 윈도우는 모델이 한 번의 추론에서 동시에 기억하고 처리할 수 있는 최대 토큰 용량입니다.",
      whyItExists:
        "컴퓨터는 문자 그대로 계산하지 못하므로 어휘 사전의 정수 ID로 바꾸어야 하며, API 비용과 지연시간·정보 절단 여부가 모두 토큰 수로 결정됩니다.",
      howItWorks: [
        "서브워드 분해: 단어 전체가 아니라 자주 쓰이는 어근·접사·음절 단위(영어 평균 1단어 약 1.3토큰, 한국어는 더 잘게 쪼개져 토큰 수가 증가)로 나눕니다.",
        "정수 ID 매핑: 각 토큰을 모델 어휘 사전의 고유 번호로 바꾼 뒤 신경망에 입력합니다.",
        "컨텍스트 예산 계산: `입력(시스템 프롬프트 + 검색 문서 + 질문)`과 `출력(생성 답변)` 토큰 합계가 모델의 컨텍스트 윈도우 안에 들어가야 앞부분 망각이나 오류를 피합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "토큰 (Token)",
          role: "텍스트를 분해한 최소 처리 단위로 과금(1,000 또는 100만 토큰당 요금)과 속도 계산의 기준입니다.",
          example: "\"unbelievable\" → [\"un\", \"believ\", \"able\"] (3토큰)",
        },
        {
          name: "컨텍스트 윈도우 (Context Window)",
          role: "모델이 단일 호출에서 참조 가능한 최대 입력+출력 토큰 한도입니다.",
          example: "200K 토큰 윈도우 모델에 195K 입력을 넣으면 출력 공간은 5K로 제한됨",
        },
        {
          name: "중간 망각 (Lost in the Middle)",
          role: "컨텍스트 윈도우가 매우 커도 프롬프트 아주 앞·뒤에 비해 한가운데 문맥 주의력이 떨어지는 현상입니다.",
          example: "수십만 토큰 전체를 넣는 것보다 핵심 청크만 선별해 주입하는 RAG가 유리함",
        },
      ],
      mentalModel:
        "토큰은 **레고 블록**, 컨텍스트 윈도우는 **책상 크기**입니다. 책상이 좁으면(작은 윈도우) 레고 설명서와 완성품을 한꺼번에 올려놓을 수 없습니다.",
    },
    {
      id: "chunking-embeddings-vector-similarity",
      term: "청킹 · 임베딩 · 벡터 공간(Vector Space)",
      englishTerm: "Chunking · Embeddings · Vector Similarity",
      oneLineDef:
        "긴 문서를 적절한 조각(청크)으로 자른 뒤 임베딩 모델로 수백~수천 차원의 숫자 배열(벡터)로 바꾸면 단어 철자가 달라도 의미가 비슷한 문장을 거리로 찾을 수 있습니다.",
      whyItExists:
        "단순 키워드 검색은 '환불 규정'과 '결제 취소 절차'를 다른 문장으로 보지만, 벡터 임베딩은 두 문장을 공간상 가까운 좌표로 배치합니다.",
      howItWorks: [
        "문서 청킹 (Chunking): 수백 페이지 PDF를 고정 길이 또는 문단·의미 경계로 나누고, 문맥 단절을 막기 위해 앞뒤 청크를 일부 겹칩니다(Overlap).",
        "임베딩 생성 (Embedding): `Amazon Titan Text Embeddings` 같은 전용 임베딩 모델이 청크를 고정 길이 실수 벡터(예: 1024차원)로 변환합니다.",
        "유사도 계산 (Similarity): 질문을 같은 임베딩 모델로 벡터화한 뒤 코사인 유사도(방향 유사성)나 유클리드 거리로 가장 가까운 청크를 찾습니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "청크 크기와 오버랩 (Chunk Size & Overlap)",
          role: "너무 크면 불필요한 잡음이 섞이고 너무 작으면 앞뒤 맥락이 끊기므로 중첩(10~20%)을 두어 균형을 맞춥니다.",
          example: "300~500 토큰 단위 분할 + 50토큰 오버랩",
        },
        {
          name: "임베딩 벡터 (Embedding Vector)",
          role: "텍스트·이미지·오디오의 의미를 고차원 숫자 좌표로 압축한 표현입니다.",
          example: "[0.021, -0.184, 0.742, ...] (1024개 실수 배열)",
        },
        {
          name: "코사인 유사도 (Cosine Similarity)",
          role: "두 벡터가 가리키는 방향 각도의 유사도를 -1~1 사이로 측정해 의미 유사성을 판별합니다.",
          example: "문서 길이가 달라도 주제 방향이 같으면 1에 가까운 값 반환",
        },
        {
          name: "동일 모델 일관성",
          role: "저장 시 쓴 임베딩 모델과 검색 질의 시 쓰는 임베딩 모델은 반드시 동일해야 같은 벡터 공간에서 비교할 수 있습니다.",
          example: "Titan V2로 적재했다면 질의도 Titan V2로 임베딩해야 함",
        },
      ],
      mentalModel:
        "임베딩은 **대형 도서관의 의미 지도**입니다. 제목이 달라도 내용이 '해외여행 보험'에 관한 책이라면 지도상 같은 구역에 꽂혀 좌표 거리만으로 바로 찾습니다.",
    },
    {
      id: "transformer-and-self-attention",
      term: "`Transformer` 아키텍처와 셀프 어텐션(Self-Attention)",
      englishTerm: "Transformer · Self-Attention · Encoder / Decoder",
      oneLineDef:
        "Transformer는 문장 속 모든 토큰을 병렬로 읽으면서 어떤 단어가 다른 어떤 단어와 문맥상 강하게 연결되는지 가중치를 계산하는 셀프 어텐션 기반 신경망입니다.",
      whyItExists:
        "기존 순환신경망(RNN)은 단어를 앞에서부터 한 칸씩 순서대로 읽어 학습 속도가 느리고 긴 문장의 앞내용을 잊어버리는 병목이 있었습니다.",
      howItWorks: [
        "병렬 처리와 위치 인코딩: 모든 토큰을 동시에 입력하되 단어 순서 정보(Positional Encoding)를 더해 문장 구조를 유지합니다.",
        "셀프 어텐션 (Self-Attention): 문장 내 각 토큰이 나머지 모든 토큰과의 관련도 점수(Attention Weight)를 계산합니다. 예: '그것'이 앞 문장의 어떤 명사를 가리키는지 포착합니다.",
        "자기회귀 생성 (Autoregressive): 디코더 기반 LLM은 지금까지의 토큰 문맥을 보고 어휘 사전에서 다음 토큰 확률 분포를 계산해 하나씩 이어 붙입니다.",
      ],
      comparison: {
        title: "Transformer 3가지 변형 구조와 대표 용도",
        headers: ["구조 유형", "작동 특징", "대표 모델 및 주력 과업"],
        rows: [
          [
            "인코더 전용 (`Encoder-only`)",
            "양방향 문맥 전체를 한 번에 압축 이해",
            "`BERT`, 임베딩 모델 · 문장 분류, 개체명 인식, 검색 벡터 생성",
          ],
          [
            "디코더 전용 (`Decoder-only`)",
            "이전 토큰들만 보고 다음 토큰을 순차 예측",
            "`Claude`, `Llama`, `Nova` · 챗봇, 요약, 코드 생성 등 범용 LLM",
          ],
          [
            "인코더-디코더 (`Encoder-Decoder`)",
            "입력을 인코딩한 뒤 새 시퀀스로 디코딩 변환",
            "`T5`, 번역 모델 · 기계 번역, 구조화된 문서 요약",
          ],
        ],
      },
      mentalModel:
        "기존 RNN이 **손전등으로 한 글자씩 좁게 따라 읽는 방식**이라면, Transformer 셀프 어텐션은 **페이지 전체에 조명을 켜고 관련 단어끼리 형광펜 선으로 연결해 한눈에 이해하는 방식**입니다.",
    },
    {
      id: "diffusion-and-multimodal-models",
      term: "확산(`Diffusion`) 모델과 멀티모달 파운데이션 모델",
      englishTerm: "Diffusion Models · Multimodal Foundation Models",
      oneLineDef:
        "텍스트·이미지·영상 등 여러 양식을 함께 이해하는 멀티모달 FM과 달리, 고화질 이미지 생성은 무작위 잡음에서 점진적으로 선명한 그림을 복원하는 확산 모델을 주로 사용합니다.",
      whyItExists:
        "텍스트는 이산적인 토큰 시퀀스로 생성하기 좋지만, 수백만 픽셀로 이뤄진 연속적 이미지는 노이즈 제거 과정을 거치는 확산 모델이 훨씬 자연스럽고 정교합니다.",
      howItWorks: [
        "순방향 확산 (Forward Diffusion): 학습 시 원본 이미지에 노이즈를 단계적으로 조금씩 더해 완전한 잡음 상태로 만듭니다.",
        "역방향 노이즈 제거 (Denoising): 추론 시 완전한 랜덤 노이즈와 텍스트 프롬프트 조건을 입력받아 단계마다 노이즈를 걷어내며 이미지를 생성합니다.",
        "멀티모달 융합 (Multimodal): 이미지 패치와 텍스트 토큰을 공통 임베딩 공간에 투영해 이미지를 보고 설명하거나 텍스트로 이미지를 생성합니다.",
      ],
      comparison: {
        title: "자기회귀 텍스트 모델 vs 확산(Diffusion) 이미지 모델",
        headers: ["비교 항목", "자기회귀 `Transformer`", "확산 (`Diffusion`) 모델"],
        rows: [
          [
            "생성 대상 및 출력",
            "텍스트 · 코드 · JSON 같은 이산 토큰 시퀀스",
            "이미지 · 비디오 · 오디오 같은 연속 픽셀·파형",
          ],
          [
            "생성 메커니즘",
            "이전 문맥을 기반으로 다음 토큰을 1개씩 예측",
            "랜덤 노이즈에서 반복 스텝으로 노이즈를 제거해 선명화",
          ],
          [
            "AWS Bedrock 예시",
            "`Amazon Nova Pro/Lite`, `Anthropic Claude`",
            "`Amazon Nova Canvas`, `Stability AI Stable Diffusion`",
          ],
        ],
      },
      mentalModel:
        "자기회귀 LLM은 **단어를 한 마디씩 이어 말하는 이야기꾼**이고, 확산(Diffusion) 모델은 **안개 낀 유리창을 한 겹씩 닦아내며 숨은 그림을 드러내는 화가**입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  RAW["원문 텍스트<br/>질문 · 문서"] --> TOK["토큰화 · 청킹<br/>서브워드 ID 분해"]
  TOK --> EMB["임베딩 모델<br/>고차원 벡터 좌표화"]
  TOK --> ATT["Transformer 셀프 어텐션<br/>토큰 간 문맥 가중치 계산"]
  EMB --> VEC["벡터 유사도 검색<br/>코사인 유사도 매칭"]
  VEC --> ATT
  ATT --> OUT["다음 토큰 확률 예측<br/>텍스트 · 코드 생성"]
  NOISE["랜덤 노이즈 + 프롬프트"] --> DIFF["Diffusion 역방향 제거<br/>이미지 · 영상 생성"]
  class RAW accent
  class DIFF warn`,
  diagramCaption:
    "텍스트는 토큰화와 임베딩을 거쳐 Transformer 셀프 어텐션이 문맥을 파악한 뒤 다음 토큰 확률을 예측하며, 이미지 생성은 프롬프트 조건 하에 Diffusion 모델이 노이즈를 점진적으로 제거해 결과물을 만듭니다.",
  decisionMatrix: [
    {
      scenario: "사내 매뉴얼 500쪽에서 동의어나 문맥 표현으로 관련 조항을 빠르게 찾아 LLM 프롬프트에 넣으려 한다.",
      choice: "문서 청킹 + 임베딩 모델(`Titan Text Embeddings`) + 벡터 검색",
      why: "고정 길이/의미 단위로 분할해 벡터화하면 단어 표현이 달라도 의미 거리로 정확한 문단을 추출할 수 있기 때문입니다.",
      distractor: "원본 500쪽 전체를 매번 단일 프롬프트에 넣으면 컨텍스트 윈도우 초과, 높은 비용, 지연시간 증가가 발생합니다.",
    },
    {
      scenario: "제품 설명 문구를 입력해 마케팅용 고해상도 배너 이미지를 자동 생성하는 파이프라인을 구축한다.",
      choice: "확산(`Diffusion`) 기반 이미지 생성 FM",
      why: "연속적인 픽셀 공간에서 텍스트 조건에 맞춰 노이즈를 제거하며 고품질 시각 이미지를 합성하는 데 최적화되어 있기 때문입니다.",
      distractor: "인코더 전용 임베딩 모델은 문장을 벡터 숫자로만 바꿀 뿐 이미지를 그려내지 못합니다.",
    },
    {
      scenario: "대명사가 길게 이어진 복잡한 기술 보고서를 읽고 핵심 결론을 생성해야 한다.",
      choice: "`Transformer` 셀프 어텐션 기반 디코더 LLM",
      why: "셀프 어텐션이 문장 전체 토큰 간 먼 거리 의존성을 동시에 참조하고 문맥에 맞는 텍스트를 생성하기 때문입니다.",
      distractor: "전통적인 순차 RNN은 긴 문서에서 초기 문맥이 소실되고 병렬 학습이 어렵습니다.",
    },
    {
      scenario: "기존에 `Titan Embeddings V1`으로 10만 건의 문서를 벡터 DB에 저장했는데, 더 성능이 좋은 `V2` 모델로 질의만 바꾸려 한다.",
      choice: "전체 문서 재임베딩(Re-indexing) 후 동일 모델로 통일",
      why: "임베딩 모델마다 벡터 차원과 공간 좌표계가 달라 서로 다른 모델의 벡터끼리는 거리 비교가 무의미하기 때문입니다.",
      distractor: "수집 시점과 질의 시점의 임베딩 모델을 섞어 쓰면 관련 없는 문서가 검색되거나 차원 불일치 오류가 납니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d2-t-q1",
      type: "single",
      prompt:
        "한 개발자가 컨텍스트 윈도우가 8,000토큰인 파운데이션 모델에 7,800토큰 분량의 문서와 질문을 입력했더니 답변이 중간에 끊기거나 오류가 발생했습니다. 가장 근본적인 원인은 무엇입니까?",
      options: [
        "임베딩 벡터의 차원 수가 1,000을 초과했기 때문이다.",
        "컨텍스트 윈도우는 입력 토큰과 생성될 출력 토큰의 합계에 적용되는 최대 한도이기 때문이다.",
        "확산(Diffusion) 모델은 텍스트 출력을 전혀 지원하지 않기 때문이다.",
        "셀프 어텐션은 첫 번째 토큰 하나만 참조하도록 설계되었기 때문이다.",
      ],
      answerIndices: [1],
      explanation:
        "컨텍스트 윈도우는 입력 프롬프트 토큰과 모델이 생성할 출력 토큰을 모두 합친 전체 예산입니다. 8,000토큰 한도에서 입력이 7,800토큰을 쓰면 출력에 남은 공간이 200토큰뿐이어서 답변이 잘리거나 초과 오류가 발생합니다.",
    },
    {
      id: "d2-t-q2",
      type: "single",
      prompt:
        "텍스트-이미지 생성 파운데이션 모델이 랜덤 잡음(Noise) 상태에서 출발해 텍스트 프롬프트에 부합하는 선명한 이미지를 단계적으로 만들어 내는 핵심 원리는 무엇입니까?",
      options: [
        "자기회귀 다음 토큰 예측 (Autoregressive Next-token Prediction)",
        "역방향 노이즈 제거 확산 과정 (Diffusion Denoising)",
        "정형 데이터 원-핫 인코딩 (One-hot Encoding)",
        "비지도 K-평균 군집화 (K-means Clustering)",
      ],
      answerIndices: [1],
      explanation:
        "이미지 생성 모델은 주로 확산(Diffusion) 아키텍처를 사용하며, 무작위 노이즈에서 프롬프트 조건을 반영해 노이즈를 점진적으로 제거(Denoising)하면서 이미지를 복원·생성합니다.",
    },
    {
      id: "d2-t-q3",
      type: "multi",
      prompt:
        "토큰, 임베딩, Transformer 원리에 대한 설명으로 올바른 항목을 모두 고르십시오. (2개 선택)",
      options: [
        "임베딩은 텍스트나 이미지의 의미를 고차원 숫자 벡터로 변환해 코사인 유사도 같은 거리 기반 의미 검색을 가능하게 한다.",
        "토큰 1개는 항상 영어 또는 한국어 단어 정확히 1개와 1:1로 대응한다.",
        "Transformer의 셀프 어텐션은 문장 내 단어들이 서로 얼마나 관련 있는지 가중치를 계산해 장거리 문맥을 포착한다.",
        "문서 검색용 벡터를 생성할 때 임베딩 모델과 질문 시 사용하는 임베딩 모델은 서로 달라도 상관없다.",
      ],
      answerIndices: [0, 2],
      explanation:
        "임베딩은 의미를 벡터 좌표로 표현해 유사도 검색을 가능하게 하고(A), Transformer 셀프 어텐션은 모든 토큰 쌍의 관련도 가중치를 병렬로 계산합니다(C). 토큰은 서브워드 단위라 단어와 1:1이 아니며(B 오답), 서로 다른 임베딩 모델의 벡터 공간은 호환되지 않습니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "1토큰을 정확히 1단어 또는 1글자로 착각함",
      reason: "초기 예시에서 짧은 영어 단어가 1토큰으로 나오는 경우가 많아 동일시하기 쉽습니다.",
      fix: "토큰은 서브워드 단위입니다. 긴 단어·공백·한국어는 여러 토큰으로 쪼개지므로 예상보다 토큰 수가 많이 산정됩니다.",
    },
    {
      trap: "컨텍스트 윈도우가 입력 길이에만 적용된다고 오해함",
      reason: "문서를 얼마나 많이 넣을 수 있는지로만 설명되는 경우가 많기 때문입니다.",
      fix: "컨텍스트 윈도우 = `입력 토큰 + 출력 토큰`입니다. 긴 답변이 필요하면 입력 토큰 예산을 충분히 비워두어야 합니다.",
    },
    {
      trap: "임베딩 모델(Encoder)과 텍스트 생성 모델(Decoder) 역할을 혼동함",
      reason: "둘 다 Bedrock에서 같은 파운데이션 모델 목록으로 보이기 때문입니다.",
      fix: "숫자 벡터를 뽑아 검색/분류할 때는 임베딩 모델(`Titan Embeddings`), 문장을 생성·요약할 때는 생성형 LLM을 고릅니다.",
    },
  ],
  studyChecklist: [
    "토큰의 정의와 입력+출력 합산 기준의 컨텍스트 윈도우 제약을 설명할 수 있다.",
    "청킹 크기·오버랩이 검색 품질에 미치는 영향과 임베딩 벡터·코사인 유사도 원리를 안다.",
    "Transformer 셀프 어텐션이 RNN 대비 긴 문맥과 병렬 학습에서 유리한 이유를 설명할 수 있다.",
    "인코더 전용, 디코더 전용, 인코더-디코더 Transformer 구조의 용도 차이를 구분할 수 있다.",
    "자기회귀 텍스트 모델과 확산(Diffusion) 이미지 생성 모델의 작동 방식 차이를 설명할 수 있다.",
  ],
  officialDocs: [
    {
      label: "What is Generative AI? — AWS",
      url: "https://aws.amazon.com/what-is/generative-ai/",
    },
    {
      label: "What is a Transformer Model? — AWS",
      url: "https://aws.amazon.com/what-is/transformers/",
    },
    {
      label: "What are Embeddings in Machine Learning? — AWS",
      url: "https://aws.amazon.com/what-is/embeddings/",
    },
    {
      label: "Amazon Titan Text Embeddings Models — Bedrock Docs",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html",
    },
    {
      label: "Amazon Titan Text & Image Models — Bedrock Docs",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/titan-models.html",
    },
    {
      label: "Supported Foundation Models in Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html",
    },
  ],
};
