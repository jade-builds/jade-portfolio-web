import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d4-explainability-clarify-and-model-cards",
  domainId: "d4-responsible-ai",
  title: "설명가능성 (SHAP · SageMaker Clarify)과 Model Cards 투명성",
  subtitle:
    "블랙박스 vs 해석 가능 모델 트레이드오프, `SageMaker Clarify` 편향 탐지 · `SHAP` 기여도, `Model Cards` 거버넌스",
  updatedAt: "2026-12-23",
  estimatedMinutes: 9,
  summaryPoints: [
    {
      label: "정확도-해석 트레이드오프",
      text: "선형 모델·결정 트리는 구조 자체가 투명해 설명이 쉽지만 비선형 성능이 낮고, 딥러닝·FM은 예측력이 높지만 `SHAP` 같은 사후 설명 기법이 필요합니다.",
    },
    {
      label: "SageMaker Clarify",
      text: "`SageMaker Clarify`는 학습 전 데이터 편향(`CI`, `DPL`)과 학습 후 모델 편향(`DI`, `DPPL`)을 측정하고, `SHAP` 기반으로 특성 기여도와 FM 평가를 제공합니다.",
    },
    {
      label: "표준 투명성 문서",
      text: "`SageMaker Model Cards`는 자체 모델의 의도·성능·한계를 중앙 기록하고, `AWS AI Service Cards`는 AWS 관리형 AI 서비스의 사용 범위와 제약을 투명하게 공개합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "interpretability-vs-explainability",
      term: "해석가능성(Interpretability) vs 설명가능성(Explainability) 트레이드오프",
      englishTerm: "Intrinsic Interpretability · Post-hoc Explainability",
      oneLineDef:
        "모델 구조 자체를 사람이 직관적으로 읽을 수 있는 내재적 해석가능성과, 복잡한 블랙박스 모델의 출력을 사후 기법으로 풀이하는 설명가능성 사이에는 성능 트레이드오프가 존재합니다.",
      whyItExists:
        "금융·의료 규제 환경에서는 높은 정확도만 보고 딥러닝을 도입했다가 감사 대응이 불가능해지는 경우가 많아, 과업 성격에 맞는 모델 선택이 필수입니다.",
      howItWorks: [
        "내재적 해석 가능 모델 (Intrinsically Interpretable): 선형 회귀의 가중치 계수나 얕은 결정 트리의 분기 조건을 보면 판단 규칙이 즉시 드러납니다.",
        "블랙박스 고성능 모델 (Black-box Models): 다층 신경망이나 대규모 FM은 수백만~수천억 파라미터가 비선형 결합해 내부 경로를 직접 읽기 어렵습니다.",
        "사후 설명 기법 보완 (Post-hoc Explainability): 블랙박스 모델을 유지하면서 입력 값을 변화시켜 출력 민감도를 계산하는 `SHAP`이나 LIME 같은 기법으로 사후 해석을 제공합니다.",
        "규제 기반 선택 (Accuracy vs Compliance): 약간의 정확도를 양보하더라도 즉각적 규칙 설명이 법적 필수라면 선형·트리 계열을 선택합니다.",
      ],
      comparison: {
        title: "모델 계열별 정확도 · 해석가능성 트레이드오프",
        headers: ["모델 계열", "성능 및 데이터 적합성", "해석 및 설명 방식"],
        rows: [
          [
            "선형 · 로지스틱 회귀",
            "선형 관계 표 데이터 적합 · 복잡 패턴 정확도 제한",
            "계수(Weight) 부호와 크기로 내재적 해석 가능",
          ],
          [
            "결정 트리 (`Decision Tree`)",
            "규칙 분기가 명확한 정형 데이터 · 깊어지면 과적합 위험",
            "`if-else` 분기 경로를 시각화해 직관적 설명 가능",
          ],
          [
            "트리 앙상블 (`XGBoost` 등)",
            "정형 데이터 최고 수준 예측 정확도",
            "단독 해석 어려워 `SHAP` 기반 사후 특성 기여도 산출",
          ],
          [
            "딥러닝 · 파운데이션 모델",
            "비정형 텍스트·이미지·멀티모달 최고 성능",
            "블랙박스 구조 · 사후 설명 기법, RAG 출처, 평가 지표 필요",
          ],
        ],
      },
      mentalModel:
        "선형·결정 트리 모델은 **유리 케이스 시계**처럼 톱니바퀴가 바로 보이고, 딥러닝·FM은 **밀봉된 최신 디지털 칩**과 같습니다. 디지털 칩이 훨씬 빠르고 정확하지만, 왜 그런 결과가 나왔는지 보려면 별도 계측기(`Clarify`/`SHAP`)를 꽂아야 합니다.",
    },
    {
      id: "sagemaker-clarify-bias-metrics",
      term: "`SageMaker Clarify` 사전·사후 편향 탐지 지표",
      englishTerm: "Pre-training Bias · Post-training Bias · Drift Monitoring",
      oneLineDef:
        "`SageMaker Clarify`는 모델 학습 전 데이터셋의 편향과 학습 후 모델 예측의 집단 간 불균형을 정량 지표로 계산하고, 운영 중 편향 드리프트를 감시합니다.",
      whyItExists:
        "\"공정해 보인다\"는 주관적 느낌 대신, 보호 속성(Facet: 성별·연령 등) 기준으로 통계적 불평등 여부를 수치로 증명해야 규제 감사를 통과할 수 있습니다.",
      howItWorks: [
        "보호 속성 지정 (Facet Selection): 성별, 인종, 연령대 등 편향을 점검할 민감 열(Facet)과 기준 집단(Reference Group)을 정의합니다.",
        "사전 편향 측정 (Pre-training Bias): 모델을 학습하기 전 원천 데이터의 표본 수 불균형(`CI`)과 긍정 라벨 비율 차이(`DPL`)를 측정합니다.",
        "사후 편향 측정 (Post-training Bias): 학습된 모델이 내놓은 예측 결과에서 집단 간 긍정 예측 비율 차이(`DPPL`)나 비율(`DI`)을 계산합니다.",
        "온라인 편향 모니터링 (Clarify Online Monitor): 배포된 엔드포인트의 실시간 추론 로그를 주기적으로 분석해 편향이 기준치를 넘으면 경보를 보냅니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "클래스 불균형 (Class Imbalance, CI)",
          role: "학습 전 데이터셋에서 기준 집단과 비교 집단 간 데이터 샘플 개수 비율이 한쪽으로 치우친 정도를 측정합니다.",
          example: "전체 지원자 데이터 중 여성 표본 비율이 현저히 낮은 경우 탐지",
        },
        {
          name: "라벨 비율 차이 (DPL)",
          role: "학습 전 데이터에서 두 집단 간 긍정 정답(Positive Outcome) 비율의 차이를 계산합니다.",
          example: "과거 데이터상 두 연령대 간 실제 대출 승인률 차이 측정",
        },
        {
          name: "이질적 영향 (Disparate Impact, DI)",
          role: "학습 후 모델 예측에서 두 집단 간 긍정 예측 비율의 나눗셈 비율(1.0에 가까울수록 공정)을 확인합니다.",
          example: "비교 집단 승인률 / 기준 집단 승인률 < 0.8이면 편향 경고",
        },
        {
          name: "예측 긍정 비율 차이 (DPPL)",
          role: "학습 후 모델이 내놓은 예측값에서 두 집단의 긍정 예측 비율 차이를 뺄셈으로 측정합니다.",
          example: "두 성별 그룹 간 모델의 합격 예측 비율 차이 점검",
        },
        {
          name: "Clarify FM 평가 연동",
          role: "전통 ML 편향·SHAP뿐 아니라 파운데이션 모델의 정확성·독성·견고성 평가 워크플로에도 활용됩니다.",
          example: "FM 후보 모델 간 편향·독성·프롬프트 민감도 비교 리포트",
        },
      ],
      mentalModel:
        "`Clarify`는 **모델 개발 공정 전후의 수평계**입니다. 재료(학습 데이터)가 한쪽으로 쏠렸는지 학습 전에 재고(`CI`, `DPL`), 완성된 제품(예측 결과)이 기울었는지 학습 후에 한 번 더 잽니다(`DI`, `DPPL`).",
    },
    {
      id: "shap-feature-attribution",
      term: "`SHAP` 기반 전역 · 지역 특성 기여도 분석",
      englishTerm: "SHapley Additive exPlanations · Global vs Local",
      oneLineDef:
        "협력 게임 이론의 섀플리 값(Shapley Value)을 응용해 개별 예측(Local)과 전체 모델 경향(Global)에서 각 입력 변수가 예측을 얼마나 밀고 당겼는지 정량 분해하는 기법입니다.",
      whyItExists:
        "단순 정확도만으로는 '왜 A 고객이 이탈 고위험군으로 분류되었는지' 설명할 수 없어 비즈니스 설득과 오작동 디버깅이 어렵습니다.",
      howItWorks: [
        "기준값 설정 (Baseline): 전체 학습 데이터의 평균 예측값 또는 대표 배경 데이터를 기준선(Expected Value)으로 삼습니다.",
        "조합 기여도 계산 (Marginal Contribution): 특정 입력 특성을 포함했을 때와 뺐을 때의 예측 변화량을 모든 변수 조합에 걸쳐 평균 냅니다.",
        "지역 설명 제공 (Local Explanation): 단 한 건의 예측에 대해 '월 요금 상승(+0.32), 약정 잔여기간(-0.12)'처럼 개별 사유를 제시합니다.",
        "전역 요약 생성 (Global Explanation): 수천 건의 지역 `SHAP` 절댓값을 합산해 모델 전체에서 가장 영향력이 큰 상위 변수를 순위화합니다.",
      ],
      comparison: {
        title: "지역 설명(Local) vs 전역 설명(Global) 비교",
        headers: ["설명 범위", "분석 대상 및 목적", "실무 활용 사례"],
        rows: [
          [
            "지역 설명 (`Local SHAP`)",
            "개별 1건의 추론 결과에 대한 피처별 양/음 기여도",
            "특정 고객 대출 거절 사유 안내 및 CS 팀 응대 근거",
          ],
          [
            "전역 설명 (`Global SHAP`)",
            "전체 데이터셋 기준 모델의 전반적 피처 중요도 순위",
            "예측에 불필요하거나 편향을 유발하는 변수 제거 및 리모델링",
          ],
          [
            "편향 지표 (`CI` · `DI`)",
            "특성 기여도가 아닌 보호 집단 간 결과 불균형 검증",
            "규제 기관 제출용 공정성 감사 리포트 작성",
          ],
        ],
      },
      mentalModel:
        "`SHAP`은 **축구 경기 승리 기여도(MVP) 정산**과 같습니다. 팀 전체 시즌 기여도(`Global`)도 계산하고, 오늘 경기 역전골에서 공격수·미드필더·수비수가 각각 몇 퍼센트 기여했는지(`Local`)도 공정하게 나눕니다.",
    },
    {
      id: "model-cards-and-service-cards",
      term: "`SageMaker Model Cards`와 `AWS AI Service Cards` 투명성 체계",
      englishTerm: "Model Documentation · Intended Use · Service Constraints",
      oneLineDef:
        "모델의 개발 목적·학습 데이터·성능 지표·위험과 한계를 표준 양식으로 문서화해 조직 내외부 이해관계자와 공유하는 투명성 도구입니다.",
      whyItExists:
        "모델 개발자가 퇴사하거나 수십 개 모델이 운영될 때, 문서가 흩어져 있으면 '이 모델을 의료용으로 써도 되는지' 판단할 수 없어 거버넌스 공백이 생깁니다.",
      howItWorks: [
        "SageMaker Model Cards 작성: 커스텀 모델의 개요, 의도된 용도, 학습 세부사항, Clarify 평가 지표, 윤리적 고려사항과 제한사항을 단일 문서로 저장합니다.",
        "자동 메트릭 수집 연동: SageMaker 학습 잡 및 평가 결과와 연결해 객관적인 성능·편향 수치를 카드 안에 자동 반영할 수 있습니다.",
        "AWS AI Service Cards 참조: `Rekognition`, `Textract`, `Bedrock` 등 AWS가 제공하는 관리형 AI 서비스의 설계 한계와 권장 사용법을 확인합니다.",
        "PDF 내보내기 및 감사 제출: 완성된 Model Card를 감사팀·법무팀·외부 규제기관 제출용 보고서로 내보냅니다.",
      ],
      comparison: {
        title: "`SageMaker Model Cards` vs `AWS AI Service Cards` 구분",
        headers: ["도구", "작성 주체 및 대상", "포함되는 핵심 정보"],
        rows: [
          [
            "`Amazon SageMaker Model Cards`",
            "고객(개발/ML 팀)이 자체 구축·파인튜닝한 모델 문서화",
            "비즈니스 목적, 학습 파라미터, Clarify 편향/SHAP 결과, 위험·완화 조치",
          ],
          [
            "`AWS AI Service Cards`",
            "AWS가 자체 관리형 AI 서비스·주요 기능에 대해 공개",
            "의도된 사용 사례, 알려진 한계(조명·언어 등), 책임감 있는 설계 가이드",
          ],
          [
            "`SageMaker Model Registry`",
            "모델 아티팩트 버전 및 배포 승인 상태 관리",
            "모델 바이너리 버전, 스테이지(Approved/Rejected) 전환 이력",
          ],
        ],
      },
      mentalModel:
        "`Model Cards`는 **모델에 붙이는 의약품 설명서(성분·효능·부작용·복용 금지 대상)**입니다. `AWS AI Service Cards`는 AWS가 기성품 약에 붙여준 설명서이고, `SageMaker Model Cards`는 우리가 직접 조제한 약에 붙이는 설명서입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  D["학습 데이터셋"] --> CL1["Clarify 사전 편향<br/>CI · DPL 점검"]
  CL1 --> TR["SageMaker 모델 학습<br/>(XGBoost · 신경망)"]
  TR --> CL2["Clarify 사후 분석<br/>DI · DPPL · SHAP"]
  CL2 --> MC["SageMaker Model Cards<br/>성능 · 한계 · 의도 기록"]
  TR --> EP["배포 엔드포인트<br/>실시간 · 배치 추론"]
  EP --> MM["Clarify 온라인 모니터<br/>편향 · 기여도 드리프트"]
  class D accent
  class CL2 warn`,
  diagramCaption:
    "SageMaker Clarify는 학습 전 데이터 편향과 학습 후 모델 편향·SHAP 기여도를 측정하며, 그 결과는 SageMaker Model Cards에 문서화되고 배포 후에도 온라인 모니터링으로 지속 추적됩니다.",
  decisionMatrix: [
    {
      scenario: "주택 대출 심사 모델의 예측 정확도를 조금 낮추더라도, 규제 당국에 '각 변수의 판단 규칙'을 모델 구조 자체로 즉시 보여줘야 한다.",
      choice: "내재적 해석 가능 모델 (`Decision Tree` · `Logistic Regression`)",
      why: "모델 가중치나 분기 조건 자체가 투명해 별도 근사 추정 없이 직접 설명이 가능하기 때문입니다.",
      distractor: "대규모 딥러닝 모델은 사후 설명 기법이 필요하며 파라미터 수준에서 직관적 규칙을 읽기 어렵습니다.",
    },
    {
      scenario: "고성능 `XGBoost` 이탈 예측 모델을 운영하면서 특정 고객 1명이 왜 이탈 고위험으로 분류되었는지 사유를 뽑아 상담원 화면에 보여주고 싶다.",
      choice: "`Amazon SageMaker Clarify` — 지역 `SHAP` 분석",
      why: "블랙박스/앙상블 모델의 개별 예측에 대해 각 입력 변수의 양·음 기여도를 정량 계산해 주기 때문입니다.",
      distractor: "Model Cards는 정적 문서화 도구일 뿐 개별 실시간 예측의 피처 기여도를 계산하지 않습니다.",
    },
    {
      scenario: "모델을 학습시키기 전에 보유 중인 고객 데이터셋이 특정 연령대나 성별에 치우쳐 불균형한지 먼저 수치로 확인하고 싶다.",
      choice: "`SageMaker Clarify` 사전 편향 탐지 (`CI` · `DPL`)",
      why: "학습 전 데이터 단계에서 표본 불균형(CI)과 라벨 비율 차이(DPL)를 정량 리포트로 산출할 수 있기 때문입니다.",
      distractor: "Bedrock Guardrails는 파운데이션 모델 입출력 필터링 도구이며 정형 학습 데이터셋 편향 지표를 계산하지 않습니다.",
    },
    {
      scenario: "`Amazon Rekognition`을 얼굴 비교 업무에 도입하기 전, AWS가 밝힌 조명·각도·인구통계학적 정확도 한계와 권장 지침을 공식 확인하고 싶다.",
      choice: "`AWS AI Service Cards` 검토",
      why: "관리형 AI 서비스별로 AWS가 공식 제공하는 투명성·한계·적합 용도 문서를 확인할 수 있기 때문입니다.",
      distractor: "AWS Artifact는 SOC/ISO/PCI 같은 보안 규정 준수 보고서를 내려받는 서비스입니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d4-t3-q1",
      type: "single",
      prompt:
        "한 핀테크 팀이 `Amazon SageMaker`로 신용 평가 모델을 학습하기 전에, 원천 데이터셋에서 특정 성별 그룹의 데이터 수가 적고 과거 승인 라벨 비율이 낮게 치우쳐 있는지 사전 검증하려 합니다. 가장 적합한 도구는 무엇입니까?",
      options: [
        "Amazon SageMaker Clarify 사전 편향 분석",
        "Amazon Bedrock Guardrails 문맥 근거 검사",
        "AWS CloudTrail 데이터 이벤트 로깅",
        "Amazon Comprehend 감성 분석",
      ],
      answerIndices: [0],
      explanation:
        "SageMaker Clarify는 모델 학습 전 단계에서 클래스 불균형(CI)과 라벨 비율 차이(DPL) 같은 사전 편향 지표를 계산해 데이터 편향을 정량 탐지합니다.",
    },
    {
      id: "d4-t3-q2",
      type: "single",
      prompt:
        "의료 진단 보조 시스템의 담당자가 `SageMaker` 모델의 의도된 사용 범위, 평가 데이터셋 요약, 알려진 성능 한계, 윤리적 위험 완화 조치를 표준 형식으로 정리해 내부 거버넌스 위원회에 제출하려 합니다. 사용해야 할 기능은 무엇입니까?",
      options: [
        "Amazon SageMaker Ground Truth",
        "Amazon SageMaker Model Cards",
        "AWS PrivateLink",
        "Amazon Macie",
      ],
      answerIndices: [1],
      explanation:
        "SageMaker Model Cards는 자체 구축 모델의 목적, 학습 세부정보, 평가 지표, 의도된 용도 및 제한사항을 단일 거버넌스 문서로 기록하고 내보내는 기능입니다.",
    },
    {
      id: "d4-t3-q3",
      type: "multi",
      prompt:
        "모델 설명가능성과 `SHAP`에 대한 설명으로 올바른 항목을 모두 고르십시오. (2개 선택)",
      options: [
        "일반적으로 모델 복잡도가 높아져 예측 정확도가 오를수록 내재적 해석가능성은 낮아지는 경향이 있다.",
        "지역(Local) SHAP 값은 전체 학습 데이터셋의 평균 정확도만 표시하며 개별 예측 사유는 제공하지 않는다.",
        "선형 회귀와 얕은 결정 트리는 사후 근사 기법 없이도 계수나 분기 규칙으로 판단 근거를 직접 해석하기 쉽다.",
        "사전 편향 지표(CI, DPL)를 계산하려면 반드시 모델 학습과 배포가 모두 완료되어야 한다.",
      ],
      answerIndices: [0, 2],
      explanation:
        "정확도와 해석가능성 간에는 트레이드오프가 있으며(A), 선형 회귀와 결정 트리는 내재적 해석가능성이 높습니다(C). 개별 예측의 특성 기여도를 설명하는 것이 Local SHAP이며(B 오답), 사전 편향 지표는 모델 학습 전에 원천 데이터만으로 계산합니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "`SageMaker Model Cards`와 `AWS AI Service Cards`를 뒤바꿔 선택함",
      reason: "이름에 모두 'Cards'가 들어가고 목적도 '투명성'으로 같아 주체를 놓치기 쉽습니다.",
      fix: "우리가 SageMaker로 만든 커스텀 모델 문서화는 `Model Cards`, AWS 관리형 AI 서비스(Rekognition 등)의 공식 한계 문서는 `AWS AI Service Cards`입니다.",
    },
    {
      trap: "사전 편향 지표와 사후 편향 지표를 구분하지 못함",
      reason: "모두 `SageMaker Clarify` 기능이라 학습 전후 시점을 간과합니다.",
      fix: "데이터만 보고 재는 `CI`·`DPL`은 학습 전, 모델의 예측값을 보고 재는 `DI`·`DPPL`은 학습 후 지표로 짝지어 기억하세요.",
    },
    {
      trap: "`SHAP`을 모델 성능 향상 알고리즘이나 프롬프트 방어 도구로 오해함",
      reason: "설명가능성 도구가 모델 정확도를 직접 올려줄 것이라 착각합니다.",
      fix: "`SHAP`은 입력 특성이 예측에 미친 기여도를 계산해 설명을 제공하는 분석 기법이지, 자체로 추론 정확도를 높이거나 인젝션을 막지 않습니다.",
    },
  ],
  studyChecklist: [
    "선형/결정 트리 모델과 딥러닝/앙상블 모델 사이의 정확도-해석가능성 트레이드오프를 설명할 수 있다.",
    "`SageMaker Clarify`의 학습 전 편향 탐지(`CI`, `DPL`)와 학습 후 편향 탐지(`DI`, `DPPL`)의 차이를 구분할 수 있다.",
    "`Local SHAP`과 `Global SHAP`의 분석 범위와 비즈니스 활용 사례를 각각 1개 이상 말할 수 있다.",
    "`SageMaker Model Cards`에 기록되는 필수 항목(의도 용도, 평가, 한계)을 나열할 수 있다.",
    "`SageMaker Model Cards`와 `AWS AI Service Cards`의 작성 주체와 용도를 즉시 구별할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Amazon SageMaker Clarify — Fairness and Explainability",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-fairness-and-explainability.html",
    },
    {
      label: "How SageMaker Clarify Measures Bias (Pre-training & Post-training)",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html",
    },
    {
      label: "Amazon SageMaker Model Cards",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html",
    },
    {
      label: "AWS AI Service Cards",
      url: "https://docs.aws.amazon.com/ai/responsible-ai/service-cards/overview.html",
    },
  ],
};
