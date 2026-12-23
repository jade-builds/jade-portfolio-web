import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d5-aif-c01-exam-strategy-and-service-map",
  domainId: "d5-security-governance",
  title: "AIF-C01 전 범위 AWS AI 서비스 맵과 실전 소거법 전략",
  subtitle:
    "5개 도메인 가중치 기반 복습 우선순위, 5대 문항 유형 공략법, 헷갈리는 AWS 서비스 최종 비교표",
  updatedAt: "2026-12-23",
  estimatedMinutes: 10,
  summaryPoints: [
    {
      label: "배점 집중 전략",
      text: "`Domain 3(28%)`과 `Domain 2(24%)`가 전체 시험의 절반 이상(`52%`)을 차지하므로 Bedrock·RAG·프롬프트·커스터마이징 의사결정을 최우선으로 다집니다.",
    },
    {
      label: "5대 문항 공략",
      text: "단일·다중 선택형뿐 아니라 단계 배치형(`Ordering`), 서비스-설명 연결형(`Matching`), 사례 기반 문제(`Case Study`)의 지문 단서 추출 루틴을 적용합니다.",
    },
    {
      label: "최종 소거 법칙",
      text: "'최소 운영 부담(least operational overhead)', '실시간 vs 배치', '재학습 없이 최신 문서 반영' 같은 제약 조건을 먼저 표시하면 오답을 즉시 지울 수 있습니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "aif-c01-five-question-patterns",
      term: "`AIF-C01` 5대 출제 문항 유형과 실전 공략 루틴",
      englishTerm: "Single · Multiple · Ordering · Matching · Constraint Elimination",
      oneLineDef:
        "AWS AIF-C01은 단순 암기보다 비즈니스 시나리오 제약 조건, 파이프라인 순서, 서비스 매칭 능력을 5가지 대표 패턴으로 검증합니다.",
      whyItExists:
        "문제 유형별 함정 패턴을 미리 알고 풀면 긴 지문을 두 번 읽는 시간을 줄이고 90분 시험에서 여유 있게 검산할 수 있습니다.",
      howItWorks: [
        "1단계 제약 조건 표시: 지문 마지막 질문과 함께 '최소 비용', '최소 노력(least effort)', '최신 데이터', 'ms 지연', '규제 감사' 키워드에 먼저 집중합니다.",
        "2단계 계층 좁히기: 완전 관리형 API → 서버리스 Bedrock → 커스텀 SageMaker 순으로 과잉 설계 보기를 우선 소거합니다.",
        "3단계 유형별 풀이 적용: 순서형(Ordering)은 데이터 수집·임베딩·질의·응답 인과관계를, 매칭형(Matching)은 고유 키워드 1대1 대조를 우선 확정합니다.",
        "4단계 다중 선택 검산: 다중 선택형(2~3개 고르기)은 서로 모순되는 보기를 묶어 제거한 뒤 독립적으로 참인 항목만 남깁니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "유형 1. 서비스 매핑형 (Single Choice)",
          role: "요구 기능(문서 표 추출, 음성 자막, 고객 이탈 예측 등)에 맞는 최소 노력 관리형 서비스를 고릅니다.",
          example: "스캔된 영수증 표/키-값 추출 → Amazon Textract (Comprehend 오답 소거)",
        },
        {
          name: "유형 2. 제약 최적화형 (Least Effort / Cost)",
          role: "기술적으로 둘 다 가능해 보여도 '개발 공수 최소', '비용 절감' 단서에 부합하는 선택지를 고릅니다.",
          example: "재학습 없는 최신 사내 규정 챗봇 → RAG (파인튜닝/CPT 소거)",
        },
        {
          name: "유형 3. 다중 선택 조합형 (Multiple Response)",
          role: "보안·평가·RAG 개선 같은 복합 요구에서 함께 조합할 2~3개 조치(예: IAM + PrivateLink)를 고릅니다.",
          example: "인터넷 미경유 + 키 통제 요구 → AWS PrivateLink + KMS CMK",
        },
        {
          name: "유형 4. 순서 배치형 (Ordering)",
          role: "ML 수명주기, RAG 수집 파이프라인, 모델 커스터마이징 순서처럼 선후 인과관계를 정확히 배열합니다.",
          example: "데이터 수집 → 청킹 → 임베딩 생성 → 벡터 DB 적재 → 질의 검색",
        },
        {
          name: "유형 5. 매칭 연결형 (Matching)",
          role: "4~5개 개념(ROUGE·BLEU·BERTScore 또는 Artifact·Config·Macie)을 각각의 정의와 1대1로 짝짓습니다.",
          example: "정답지 N-gram 재현율 = ROUGE / 정밀도 = BLEU / 의미 유사도 = BERTScore",
        },
      ],
      mentalModel:
        "시험 문제는 **지문 속 단서 3개를 조합해 자물쇠를 여는 게임**입니다. 보기 4개를 먼저 보지 말고, '언제(학습 전/추론 중)', '무엇을(정형/텍스트/이미지)', '제약(최소 비용/최소 지연)' 세 가지 열쇠부터 뽑으세요.",
    },
    {
      id: "confused-ai-services-final-matrix",
      term: "시험 직전 헷갈리는 AWS AI · GenAI 서비스 최종 비교표",
      englishTerm: "Managed AI APIs · Bedrock · SageMaker · Amazon Q",
      oneLineDef:
        "기능이 겹쳐 보이지만 입력 데이터 형태, 커스터마이징 수준, 관리 책임에 따라 정답이 완전히 갈리는 대표 서비스 쌍을 정리한 최종 대조표입니다.",
      whyItExists:
        "AIF-C01 오답의 상당수는 각 서비스의 고유 경계(`Textract` vs `Comprehend`, `Kendra` vs `Bedrock KB`, `Q Business` vs `Q Developer`)를 헷갈려 발생합니다.",
      howItWorks: [
        "문서 vs 텍스트 구분: 스캔 이미지·PDF에서 글자와 표 구조를 뽑는 단계는 `Textract`, 이미 추출된 텍스트의 감성·개체명·PII 분석은 `Comprehend`입니다.",
        "음성 vs 번역 vs 발화 구분: 음성→텍스트는 `Transcribe`, 텍스트→음성은 `Polly`, 언어 간 번역은 `Translate`입니다.",
        "완전 SaaS vs 앱 빌더 구분: 코딩 없이 바로 쓰는 사내 업무 비서는 `Amazon Q Business`, 개발자 코드 보조는 `Q Developer`, API로 자체 AI 앱을 만들 때는 `Bedrock`입니다.",
        "서버리스 FM vs 커스텀 ML 구분: FM API 호출·RAG·에이전트는 `Bedrock`, 표 데이터 `XGBoost`·자체 모델 학습·`Clarify`·`Batch Transform`은 `SageMaker`입니다.",
      ],
      comparison: {
        title: "최빈출 혼동 AWS AI · GenAI 서비스 6대 비교",
        headers: ["혼동 서비스 쌍", "왼쪽 서비스 핵심 용도", "오른쪽 서비스 핵심 용도"],
        rows: [
          [
            "`Textract` vs `Comprehend`",
            "PDF·이미지 스캔 문서에서 텍스트·표·폼 추출(OCR+구조)",
            "추출된 텍스트의 감성·주제·개체명·핵심 구문·PII 분석(NLP)",
          ],
          [
            "`Transcribe` vs `Polly`",
            "음성 오디오 파일을 텍스트 자막으로 변환(STT)",
            "텍스트를 자연스러운 사람 목소리 오디오로 합성(TTS)",
          ],
          [
            "`Bedrock` vs `SageMaker`",
            "서버리스 FM API · Knowledge Bases · Agents · Guardrails",
            "커스텀 ML·DL 모델 학습, JumpStart 호스팅, Clarify · Batch Transform",
          ],
          [
            "`Amazon Q Business` vs `Q Developer`",
            "비개발자 포함 전사 사내 문서 검색·요약·업무 자동화 비서",
            "IDE·CLI·AWS 콘솔에서 코드 생성·테스트·디버깅·업그레이드 보조",
          ],
          [
            "`Bedrock KB` vs `Amazon Kendra`",
            "S3 등 문서를 청킹·임베딩해 RAG 파이프라인을 직접 구성",
            "40개+ 엔터프라이즈 커넥터와 권한(ACL) 기반 지능형 엔터프라이즈 검색",
          ],
          [
            "`Trainium` vs `Inferentia`",
            "대규모 딥러닝·파운데이션 모델 학습(Training) 비용·성능 최적화 칩",
            "학습 완료 모델의 저지연·고처리량 추론(Inference) 전용 칩",
          ],
        ],
      },
      mentalModel:
        "`Textract`는 **눈으로 서류 스캔하기**, `Comprehend`는 **읽은 글의 의미 파악하기**입니다. 또한 `Bedrock`은 **주방 재료를 사서 요리를 조합(앱 개발)**하는 것이고, `Amazon Q`는 **이미 완성된 배달 도시락(SaaS 비서)**입니다.",
    },
    {
      id: "confused-security-governance-services-map",
      term: "평가 · 보안 · 거버넌스 서비스 키워드 즉답 매핑",
      englishTerm: "Metrics · Security · Compliance Quick Mapping",
      oneLineDef:
        "D3·D4·D5에서 자주 짝지어 출제되는 평가 지표와 보안·거버넌스 도구의 결정적 구분 키워드를 한눈에 정리합니다.",
      whyItExists:
        "시험 후반부로 갈수록 체력이 떨어지면서 `ROUGE`/`BLEU`, `Artifact`/`Audit Manager`, `Macie`/`Guardrails` 같은 단어를 순간적으로 혼동하기 쉽습니다.",
      howItWorks: [
        "FM 평가 지표 구분: 요약문 평가는 재현율 중심 `ROUGE`, 기계 번역 평가는 정밀도 중심 `BLEU`, 동의어·문맥 의미 반영은 `BERTScore`입니다.",
        "보안 위치 구분: S3 저장 데이터 스캔은 `Macie`, 실시간 FM 입출력 필터링은 `Bedrock Guardrails`, VPC 내부망 호출은 `PrivateLink`입니다.",
        "감사 주체 구분: AWS의 인증 문서는 `Artifact`, 고객 계정의 감사 증적 수집은 `Audit Manager`, 리소스 설정 규칙 검사는 `Config`입니다.",
        "로깅 내용 구분: API 호출 이벤트는 `CloudTrail`, 프롬프트와 응답 본문은 `Bedrock Model Invocation Logging`입니다.",
      ],
      comparison: {
        title: "평가 · 보안 · 거버넌스 핵심 키워드 즉답표",
        headers: ["혼동 항목", "핵심 구분 포인트", "즉시 선택할 정답"],
        rows: [
          [
            "요약 vs 번역 vs 의미 평가",
            "단어 겹침(요약 재현율 / 번역 정밀도) vs 임베딩 의미 유사도",
            "요약=`ROUGE`, 번역=`BLEU`, 의미=`BERTScore`",
          ],
          [
            "S3 PII 스캔 vs 대화 PII 가림",
            "저장소 정적 스캔(Data at Rest) vs 추론 실시간 필터링",
            "S3 스캔=`Macie`, 대화 마스킹=`Bedrock Guardrails`",
          ],
          [
            "인증서 조회 vs 증적 수집 vs 설정 감시",
            "AWS 보고서 vs 고객 감사 증거 vs 리소스 구성 규칙",
            "AWS 보고서=`Artifact`, 증적=`Audit Manager`, 설정=`Config`",
          ],
          [
            "API 이력 vs 프롬프트 원문 저장",
            "누가 호출했는지(메타) vs 무슨 문장을 주고받았는지(본문)",
            "API 메타=`CloudTrail`, 대화 본문=`Invocation Logging`",
          ],
          [
            "학습 라벨링 vs 추론 인간 검수",
            "학습 전 정답 데이터 구축 vs 운영 추론 저신뢰 건 검토",
            "학습 전=`Ground Truth`, 추론 중=`Amazon A2I`",
          ],
        ],
      },
      mentalModel:
        "시험 직전에는 긴 설명 대신 **동작 시점(학습 전 / 추론 중 / 저장 후)과 대상(데이터 / 설정 / API / 본문)** 두 축만 머릿속에 띄우면 헷갈리는 보기 두 개를 3초 안에 가를 수 있습니다.",
    },
    {
      id: "domain-weight-review-strategy",
      term: "5대 도메인 출제 비중별 최종 복습 전략",
      englishTerm: "D1 20% · D2 24% · D3 28% · D4 14% · D5 14%",
      oneLineDef:
        "실제 `AIF-C01` 시험의 도메인 가중치에 비례해 제한된 복습 시간을 배분하고, 고배점 영역의 의사결정 트리를 마지막까지 점검하는 전략입니다.",
      whyItExists:
        "출제 비중이 14%인 영역에만 과도하게 시간을 쓰거나 28% 핵심 영역의 트레이드오프(RAG vs 파인튜닝, 파라미터 제어)를 놓치면 합격선(700/1000점) 확보가 불안정해집니다.",
      howItWorks: [
        "1순위 집중 (`D3 28%` + `D2 24%` = 52%): RAG 아키텍처, 프롬프트 기법, 파인튜닝 vs CPT vs RAG 선택, Temperature·Top-P, Bedrock vs SageMaker vs Q 구분을 완벽히 숙지합니다.",
        "2순위 탄탄화 (`D1 20%`): 지도·비지도·강화학습 구분, 정밀도·재현율·F1·RMSE 해석, 관리형 AI 서비스 8종 매핑, 실시간 vs 배치 추론을 점검합니다.",
        "3순위 정밀 암기 (`D4 14%` + `D5 14%` = 28%): Bedrock Guardrails(특히 Contextual Grounding), A2I, Clarify(CI/DPL/DI/DPPL) & Model Cards, IAM·KMS·PrivateLink·Macie·Artifact·Audit Manager 차이를 정리합니다.",
      ],
      comparison: {
        title: "`AIF-C01` 5대 도메인 가중치 및 막판 점검 포인트",
        headers: ["도메인 (비중)", "최핵심 출제 테마", "시험 전 최종 확인 질문"],
        rows: [
          [
            "D3: FM 응용 (`28%`)",
            "RAG vs 파인튜닝 vs 프롬프트, 추론 파라미터, Agents, 평가 지표",
            "최신 데이터·낮은 비용·출처 인용 요구에 RAG를 바로 고를 수 있는가?",
          ],
          [
            "D2: 생성형 AI 기초 (`24%`)",
            "토큰·임베딩·Transformer, 환각·ROI, Bedrock/SageMaker/Q 스택, Trainium/Inferentia",
            "학습 칩(Trainium)과 추론 칩(Inferentia) 및 3계층 스택을 구분하는가?",
          ],
          [
            "D1: AI · ML 기초 (`20%`)",
            "학습 패러다임 3종, 혼동 행렬·RMSE, 관리형 AI 서비스, 배치 vs 실시간 추론",
            "위양성 vs 위음성 비용에 따라 정밀도와 재현율을 바르게 고르는가?",
          ],
          [
            "D4: 책임감 있는 AI (`14%`)",
            "8대 차원, Guardrails · Grounding, A2I, Clarify · SHAP · Model Cards",
            "Guardrails, A2I, Ground Truth의 개입 시점을 혼동하지 않는가?",
          ],
          [
            "D5: 보안 · 거버넌스 (`14%`)",
            "공동 책임, IAM·KMS·PrivateLink·Macie, Artifact·Audit Manager·Config",
            "CloudTrail과 Invocation Logging, Artifact와 Audit Manager를 구분하는가?",
          ],
        ],
      },
      mentalModel:
        "시험 공부는 **투자 포트폴리오 배분**과 같습니다. 배점 52%를 차지하는 D2·D3를 핵심 우량주처럼 집중 확보하고, D1의 서비스 매핑과 D4·D5의 고정 키워드 문제로 흔들리지 않는 안전 마진을 만드세요.",
    },
  ],
  architectureMermaid: `flowchart TD
  Q["시험 지문 읽기<br/>최종 요구 · 제약 단서 추출"] --> T{"요구 과업 분류"}
  T -->|"정형 · 예측 · 분류"| ML["SageMaker · 관리형 AI API<br/>(Textract · Comprehend 등)"]
  T -->|"사내 문서 · 생성 · 요약"| GEN{"데이터 최신 · 맞춤 수준"}
  GEN -->|"최신 사실 · 출처 필요"| RAG["Bedrock Knowledge Bases<br/>(RAG + Guardrails)"]
  GEN -->|"어조 · 형식 · 도메인 학습"| FT["Fine-tuning · CPT<br/>(커스터마이징)"]
  RAG --> SEC["D4 · D5 보안 거버넌스<br/>PrivateLink · KMS · A2I"]
  ML --> SEC
  FT --> SEC
  class Q accent
  class RAG warn
  class SEC warn`,
  diagramCaption:
    "실전 풀이에서는 먼저 지문의 과업 유형과 제약 조건(최소 비용·최신 문서·지연)을 추출해 전통 ML·관리형 API와 RAG·파인튜닝 경로로 분기한 뒤, D4·D5의 안전·보안·거버넌스 요구사항을 결합해 최종 답을 확정합니다.",
  decisionMatrix: [
    {
      scenario: "지문에 '최소 개발 노력(least development effort)'으로 이미지 속 차량 번호판을 읽고 부적절한 이미지를 걸러내야 한다고 나온다.",
      choice: "사전 학습된 관리형 AI API (`Amazon Rekognition`)",
      why: "자체 모델을 학습하거나 파운데이션 모델 프롬프트를 설계할 필요 없이 단일 API 호출로 즉시 해결되기 때문입니다.",
      distractor: "SageMaker로 직접 CNN 모델을 학습시키거나 Bedrock 커스텀 에이전트를 만드는 것은 과도한 운영 부담입니다.",
    },
    {
      scenario: "매일 바뀌는 제품 매뉴얼을 기반으로 답변해야 하며, 비용을 최소화하고 재학습 없이 출처 문서를 함께 제공해야 한다.",
      choice: "`Amazon Bedrock Knowledge Bases` (RAG)",
      why: "모델 가중치 재학습 없이 S3 동기화만으로 최신 사실을 반영하고 인용 출처를 제공하기 때문입니다.",
      distractor: "지속 사전학습(CPT)이나 매일 밤 파인튜닝을 돌리는 것은 비용과 유지보수 부담이 큽니다.",
    },
    {
      scenario: "특정 JSON 스키마나 브랜드 고유의 어조를 일관되게 따르도록 Few-shot으로 부족할 때 소량 라벨 데이터로 응답 스타일을 교정하고 싶다.",
      choice: "지도 파인튜닝 (`Instruction / Supervised Fine-tuning`)",
      why: "새로운 사실 주입보다 일관된 출력 형식과 도메인 말투 학습에는 라벨링된 예시 기반 파인튜닝이 효과적이기 때문입니다.",
      distractor: "단순 컨텍스트 주입(RAG)만으로는 복잡한 출력 스타일과 포맷을 매번 동일하게 강제하기 어렵습니다.",
    },
    {
      scenario: "보안팀이 '프롬프트 내 PII 마스킹', 'S3 저장 문서의 PII 사전 탐색', 'API 호출 감사' 세 가지를 각각 담당할 AWS 서비스 매칭을 요구한다.",
      choice: "`Guardrails` (실시간 마스킹) + `Macie` (S3 스캔) + `CloudTrail` (API 감사)",
      why: "사용 시점(실시간 대화 vs S3 저장소 vs API 메타 로그)에 따라 각 서비스의 전담 영역이 정확히 분리되기 때문입니다.",
      distractor: "Macie 하나로 실시간 대화 마스킹까지 처리하거나 CloudTrail로 S3 파일 본문 스캔을 대체할 수 없습니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d5-t3-q1",
      type: "single",
      prompt:
        "한 유통 기업이 최소한의 개발 및 운영 노력으로 스캔된 세금계산서 PDF에서 공급가액·사업자번호 표를 추출한 뒤, 추출된 고객 피드백 텍스트의 긍정/부정 감성을 분류하려 합니다. 가장 적합한 AWS 서비스 조합은 무엇입니까?",
      options: [
        "표 추출: Amazon Comprehend / 감성 분석: Amazon Textract",
        "표 추출: Amazon Textract / 감성 분석: Amazon Comprehend",
        "표 추출: Amazon Rekognition / 감성 분석: Amazon Polly",
        "표 추출: AWS Trainium / 감성 분석: Amazon Kendra",
      ],
      answerIndices: [1],
      explanation:
        "스캔 문서·PDF에서 텍스트와 표(Table)·양식(Form) 구조를 추출하는 서비스는 Amazon Textract이고, 추출된 텍스트에서 감성·개체명·핵심 구문을 분석하는 NLP 서비스는 Amazon Comprehend입니다.",
    },
    {
      id: "d5-t3-q2",
      type: "single",
      prompt:
        "RAG 기반 사내 AI 파이프라인 구축 작업을 올바른 실행 순서대로 나열한 것은 무엇입니까?\n(가) 문서 청킹 및 임베딩 생성  (나) S3 원천 문서 수집  (다) 사용자 질문 임베딩 후 유사 청크 검색  (라) 벡터 저장소 적재  (마) FM 프롬프트 주입 및 출처 포함 답변 생성",
      options: [
        "(가) → (나) → (라) → (다) → (마)",
        "(나) → (가) → (라) → (다) → (마)",
        "(나) → (라) → (가) → (다) → (마)",
        "(다) → (나) → (가) → (라) → (마)",
      ],
      answerIndices: [1],
      explanation:
        "수집 단계는 S3 원천 문서 확보(나) → 청킹 및 임베딩 생성(가) → 벡터 저장소 적재(라) 순서로 진행되며, 이후 질의 단계에서 유사 청크 검색(다) → FM 프롬프트 주입 및 답변 생성(마)으로 이어집니다.",
    },
    {
      id: "d5-t3-q3",
      type: "multi",
      prompt:
        "AIF-C01 실전 시험에서 헷갈리기 쉬운 AWS 서비스의 용도를 올바르게 연결한 항목을 모두 고르십시오. (2개 선택)",
      options: [
        "Amazon Q Developer — 소프트웨어 개발자의 코드 생성, 디버깅, 테스트 및 업그레이드 지원",
        "AWS Inferentia — 대규모 파운데이션 모델 사전학습 전용으로 설계된 고성능 학습 칩",
        "AWS Audit Manager — 고객 AWS 계정 리소스의 컴플라이언스 증적을 자동 수집해 감사 대비",
        "Amazon SageMaker Clarify — S3 버킷에 저장된 고객 개인정보 파일을 실시간으로 암호화 삭제",
      ],
      answerIndices: [0, 2],
      explanation:
        "Amazon Q Developer는 개발자용 AI 어시스턴트이며(A), AWS Audit Manager는 고객 계정의 규정 준수 증적을 자동 수집합니다(C). Inferentia는 추론(Inference) 전용 칩이며 학습 칩은 Trainium입니다(B 오답). S3 개인정보 스캔은 Macie이며, Clarify는 편향 탐지 및 SHAP 설명가능성 도구입니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "지문의 '최소 운영 부담(least operational overhead)' 단서를 무시하고 커스텀 구축 보기를 고름",
      reason: "`SageMaker`로 직접 학습하는 보기가 기술적으로 더 강력해 보여 정답처럼 착각합니다.",
      fix: "AWS 시험에서는 요구사항을 충족하는 가장 관리형인 서비스(관리형 AI API → Bedrock → SageMaker 순)를 우선 선택하세요.",
    },
    {
      trap: "`Amazon Kendra`와 `Bedrock Knowledge Bases`, `Amazon Q Business`를 혼동함",
      reason: "세 서비스 모두 사내 문서를 검색해 질의응답에 활용한다는 공통점이 있습니다.",
      fix: "코드 없이 즉시 쓰는 SaaS 업무 비서는 `Q Business`, 40개+ 엔터프라이즈 커넥터·권한 검색 엔진은 `Kendra`, 자체 GenAI 앱에 붙이는 관리형 RAG 저장 파이프라인은 `Bedrock Knowledge Bases`입니다.",
    },
    {
      trap: "다중 선택형에서 부분적으로 맞지만 핵심 조건에 어긋나는 보기를 함께 선택함",
      reason: "문장 앞부분에 익숙한 서비스 이름이 나오면 끝부분의 틀린 역할을 놓칩니다.",
      fix: "각 보기의 '주어(서비스)'와 '목적어/동작(무엇을 언제 하는지)'을 끝까지 대조한 뒤 100% 참인 보기만 확정하세요.",
    },
  ],
  studyChecklist: [
    "`D3(28%)`와 `D2(24%)`가 전체 배점의 52%임을 인지하고 RAG·커스터마이징·추론 파라미터를 최종 점검했다.",
    "`Textract` vs `Comprehend`, `Transcribe` vs `Polly`, `Trainium` vs `Inferentia` 차이를 1초 만에 구분할 수 있다.",
    "`Bedrock` vs `SageMaker` vs `Amazon Q Business` vs `Amazon Q Developer`의 계층과 사용 주체를 설명할 수 있다.",
    "`Guardrails` vs `Macie`, `Artifact` vs `Audit Manager` vs `Config`, `CloudTrail` vs `Invocation Logging`을 헷갈리지 않고 구분한다.",
    "Ordering(순서), Matching(매칭), Least Effort(최소 노력) 지문 단서 추출 루틴으로 모의 문항을 점검했다.",
  ],
  officialDocs: [
    {
      label: "AWS Certified AI Practitioner (AIF-C01) Exam Guide",
      url: "https://docs.aws.amazon.com/aws-certification/latest/examguides/ai-practitioner-01.html",
    },
    {
      label: "AWS Machine Learning and AI Services Overview",
      url: "https://aws.amazon.com/ai/services/",
    },
    {
      label: "Amazon Bedrock User Guide",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    },
    {
      label: "Amazon Q Business and Amazon Q Developer",
      url: "https://aws.amazon.com/q/",
    },
    {
      label: "AWS AI Infrastructure — Trainium and Inferentia",
      url: "https://aws.amazon.com/ai/machine-learning/trainium/",
    },
  ],
};
