import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d1-ml-lifecycle-and-metrics",
  domainId: "d1-ai-ml-fundamentals",
  title: "ML 수명주기 단계와 모델 성능 지표 (정밀도 · 재현율 · RMSE)",
  subtitle:
    "Amazon SageMaker 기반 ML 수명주기, 데이터 분할과 과적합·과소적합 진단, 분류(Accuracy·Precision·Recall·F1·AUC-ROC)와 회귀(RMSE·MAE·R2) 평가 지표 해석",
  updatedAt: "2026-12-23",
  estimatedMinutes: 12,
  summaryPoints: [
    {
      label: "순환 수명주기",
      text: "ML 수명주기는 비즈니스 문제 정의에서 시작해 데이터 준비, 학습·튜닝, 평가·배포를 거쳐 운영 중 데이터 드리프트 감지와 재학습으로 이어지는 순환 구조입니다.",
    },
    {
      label: "일반화 진단",
      text: "훈련 점수는 높은데 검증 점수가 낮으면 과적합(Overfitting), 둘 다 낮으면 과소적합(Underfitting)이며 테스트 세트는 최종 평가 전까지 격리해야 합니다.",
    },
    {
      label: "상황별 지표",
      text: "불균형 분류는 `Accuracy` 대신 `Precision`·`Recall`·`F1`·`AUC-ROC`를 비교하고, 수치 예측 회귀는 큰 오차 민감도에 따라 `RMSE`와 `MAE`를 고릅니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "ml-lifecycle-and-sagemaker-tools",
      term: "SageMaker ML 수명주기 6단계와 단계별 핵심 도구",
      englishTerm: "ML Lifecycle · Data Prep · Training · Evaluation · Monitoring",
      oneLineDef:
        "ML 모델은 한 번 학습하고 끝나는 코드가 아니라 데이터 변화에 맞춰 수집·전처리·학습·평가·배포·모니터링을 반복하는 생명주기를 가집니다.",
      whyItExists:
        "실제 운영 환경에서는 고객 행동이나 계절성이 변하면서 모델 정확도가 서서히 떨어지므로(Data/Concept Drift), 전체 파이프라인을 자동화하고 추적해야 합니다.",
      howItWorks: [
        "목표 정의 및 데이터 수집: 예측 대상(Target)과 성공 KPI를 정하고 `Amazon S3` 데이터 레이크에서 원천 데이터를 모읍니다.",
        "데이터 준비 및 특징 공학: 결측치 처리, 이상치 제거, 범주형 인코딩을 수행해 모델이 학습하기 좋은 특징(Feature)을 만듭니다.",
        "모델 학습·튜닝·평가: 데이터를 분할해 알고리즘을 학습시키고 하이퍼파라미터를 조정한 뒤, 비즈니스 지표로 성능을 검증합니다.",
        "배포 및 지속 모니터링: 엔드포인트로 추론을 서빙하면서 입력 분포와 예측 품질 변화를 감지해 재학습을 트리거합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Amazon SageMaker Data Wrangler",
          role: "코드 작성 부담을 줄여 시각적으로 데이터를 정제·변환하고 불균형과 이상치를 탐색합니다.",
          example: "결측 연령대 평균 대치, 원-핫 인코딩, 날짜 파생 변수 생성",
        },
        {
          name: "Amazon SageMaker Feature Store",
          role: "학습과 실시간 추론에서 동일한 특징 정의를 재사용해 학습-서빙 불일치(Training-Serving Skew)를 막습니다.",
          example: "최근 30일 결제 합계 특징을 오프라인·온라인 스토어에 동시 제공",
        },
        {
          name: "SageMaker Automatic Model Tuning (HPO)",
          role: "학습률, 트리 깊이 같은 하이퍼파라미터 조합을 자동 탐색해 검증 지표가 가장 높은 모델을 찾습니다.",
          example: "베이지안 최적화로 XGBoost의 max_depth와 eta 자동 탐색",
        },
        {
          name: "Amazon SageMaker Model Monitor",
          role: "운영 중 유입되는 데이터의 통계 분포 변화(Data Drift)와 실제 정답 대비 정확도 하락(Model Quality Drift)을 경보합니다.",
          example: "인플레이션으로 평균 거래액 분포가 급변할 때 재학습 알람 발송",
        },
        {
          name: "Amazon SageMaker Pipelines",
          role: "전처리·학습·평가·등록 단계를 CI/CD 워크플로로 자동화하고 모델 계보를 추적합니다.",
          example: "평가 기준 F1 0.85 이상일 때만 Model Registry에 자동 등록",
        },
      ],
      mentalModel:
        "ML 수명주기는 **스포츠 선수 육성**과 같습니다. 데이터 전처리는 **체력 훈련**, 학습은 **전술 연습**, 검증은 **연습 경기**, 배포는 **실전 출전**, 모델 모니터는 **시즌 중 컨디션 체크**입니다.",
    },
    {
      id: "data-split-overfitting-underfitting",
      term: "데이터 분할과 과적합(Overfitting) · 과소적합(Underfitting)",
      englishTerm: "Train / Validation / Test Split · Bias-Variance Tradeoff",
      oneLineDef:
        "모델이 훈련 데이터의 잡음까지 외우면 과적합, 핵심 패턴조차 못 배우면 과소적합이며 이를 훈련·검증·테스트 3분할로 정확히 구분합니다.",
      whyItExists:
        "학습 데이터 점수가 99%라도 처음 보는 고객 데이터에서 60%가 나오면 프로덕션에서 실패합니다. 일반화(Generalization) 능력을 객관적으로 측정해야 합니다.",
      howItWorks: [
        "3단계 데이터 분할: 학습(Train)으로 가중치를 갱신하고, 검증(Validation)으로 하이퍼파라미터를 비교한 뒤, 최종 1회만 테스트(Test)로 실전 성능을 평가합니다.",
        "과적합(High Variance) 처방: 훈련 데이터를 늘리거나, 정규화(L1/L2)·드롭아웃(Dropout)·조기 종료(Early Stopping)를 적용하고, 모델 복잡도를 낮춥니다.",
        "과소적합(High Bias) 처방: 더 표현력이 높은 모델 구조를 쓰고, 유의미한 특징(Feature)을 추가하거나, 학습 에포크를 늘리고 정규화 강도를 낮춥니다.",
      ],
      comparison: {
        title: "과소적합 vs 균형 적합 vs 과적합 진단 및 처방",
        headers: ["상태", "훈련 vs 검증 성능 패턴", "핵심 원인 및 해결 방향"],
        rows: [
          [
            "과소적합 (`Underfitting`)",
            "훈련 오차 높음 · 검증 오차도 높음",
            "모델이 너무 단순하거나 특징 부족 → 모델 복잡도 상향, 특징 추가, 학습 시간 증가",
          ],
          [
            "적절한 일반화 (`Good Fit`)",
            "훈련 오차 낮음 · 검증 오차도 유사하게 낮음",
            "핵심 패턴만 학습해 신규 데이터에서도 안정적 성능 유지",
          ],
          [
            "과적합 (`Overfitting`)",
            "훈련 오차 매우 낮음 · 검증 오차 높음",
            "데이터 부족 또는 모델 과대 → 데이터 증강, 정규화(L1/L2), 드롭아웃, 조기 종료",
          ],
        ],
      },
      mentalModel:
        "과소적합은 **교과서를 대충 훑어 기본 문제도 틀리는 상태**, 과적합은 **기출문제 숫자까지 통째로 외워 숫자만 바뀐 시험에서 틀리는 상태**입니다.",
    },
    {
      id: "classification-metrics-confusion-matrix",
      term: "혼동 행렬과 분류 평가 지표 (`Precision` · `Recall` · `F1` · `AUC-ROC`)",
      englishTerm: "Confusion Matrix · Accuracy · Precision · Recall · F1 · AUC-ROC",
      oneLineDef:
        "양성·음성 예측의 맞고 틀린 4가지 경우(TP·FP·TN·FN)를 바탕으로 오탐 비용과 미탐 비용 중 무엇을 줄일지에 따라 핵심 지표를 고릅니다.",
      whyItExists:
        "사기 거래가 전체의 1%뿐인 데이터에서는 무조건 정상이라고 찍어도 `Accuracy`가 99%가 됩니다. 불균형 데이터에서 진짜 성능을 보려면 정밀도와 재현율이 필수입니다.",
      howItWorks: [
        "혼동 행렬 4요소: 참양성(`TP`)은 양성을 양성으로 맞힘, 거짓양성(`FP`, 오탐)은 정상을 양성으로 잘못 예측, 거짓음성(`FN`, 미탐)은 진짜 양성을 놓침, 참음성(`TN`)은 음성을 맞게 판별합니다.",
        "정밀도(`Precision`) 집중: 모델이 양성이라고 예측한 것 중 진짜 비율입니다. 정상 메일을 스팸함에 넣는 오탐(`FP`) 비용이 클 때 최우선으로 높입니다.",
        "재현율(`Recall`) 집중: 실제 양성 전체 중 모델이 찾아낸 비율입니다. 암 환자나 사기 결제를 놓치는 미탐(`FN`) 치명도가 클 때 최우선으로 높입니다.",
        "균형·임계값 종합: `F1-Score`는 정밀도와 재현율의 조화평균이며, `AUC-ROC`는 모든 분류 임계값(Threshold)에서 모델의 전반적 변별력을 0.5~1.0으로 평가합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Accuracy (정확도)",
          role: "전체 샘플 중 맞춘 비율 `(TP+TN)/(전체)`로, 클래스 비율이 균등할 때만 유효합니다.",
          example: "개와 고양이 사진이 50:50일 때 모델 판별률 측정",
        },
        {
          name: "Precision (정밀도)",
          role: "양성 예측 중 실제 양성 비율 `TP/(TP+FP)`로, 거짓 경보(`FP`)를 줄여야 할 때 중요합니다.",
          example: "자동 스팸 차단기나 부적절 계정 자동 정지(억울한 차단 방지)",
        },
        {
          name: "Recall (재현율 / 민감도)",
          role: "실제 양성 중 찾아낸 비율 `TP/(TP+FN)`로, 놓치면 위험한(`FN`) 문제에서 핵심입니다.",
          example: "암 조기 선별 검사, 신용카드 사기 탐지, 설비 고장 예지 보전",
        },
        {
          name: "F1-Score",
          role: "정밀도와 재현율의 조화평균 `2*(P*R)/(P+R)`으로 불균형 데이터에서 두 지표 균형을 봅니다.",
          example: "양성 비율이 5%인 이탈 예측 모델 성능 비교",
        },
        {
          name: "AUC-ROC",
          role: "임계값 변화에 따른 `TPR(재현율)`과 `FPR(오탐률)` 곡선 아래 면적으로 순위 변별력을 나타냅니다.",
          example: "대출 부도 위험 점수화 모델의 임계값 조정 전 전반적 변별력 비교",
        },
      ],
      mentalModel:
        "그물망 비유에서 `Recall`은 **물고기를 한 마리도 놓치지 않고 다 건지는 촘촘함**, `Precision`은 **건져 올린 것 중 쓰레기 없이 진짜 물고기만 있는 순도**입니다.",
    },
    {
      id: "regression-metrics-comparison",
      term: "회귀 모델 평가 지표 (`RMSE` · `MAE` · `R2`)",
      englishTerm: "RMSE · MAE · R-squared",
      oneLineDef:
        "연속 숫자를 예측하는 회귀 모델은 예측값과 실제값의 차이를 제곱해 큰 오차에 벌점을 주는지(`RMSE`), 절대값 평균을 쓰는지(`MAE`)로 평가 기준이 갈립니다.",
      whyItExists:
        "비즈니스 도메인마다 간헐적인 큰 예측 오차를 치명적으로 볼지, 평균적인 오차 크기를 직관적으로 볼지에 따라 선택할 손실·평가 지표가 다릅니다.",
      howItWorks: [
        "평균 절대 오차(`MAE`): 오차의 절댓값 평균입니다. 모든 오차에 동일한 선형 가중치를 부여하므로 이상치(Outlier) 영향이 적고 단위 해석이 직관적입니다.",
        "평균 제곱근 오차(`RMSE`): 오차를 제곱해 평균한 뒤 루트를 씌웁니다. 큰 오차에 제곱만큼 훨씬 큰 패널티를 주므로 치명적 오차를 피해야 할 때 씁니다.",
        "결정계수(`R2`): 모델이 타깃 데이터의 전체 변동 중 몇 퍼센트를 설명하는지 0~1 범위(일반적)로 보여줍니다.",
      ],
      comparison: {
        title: "회귀 평가 지표별 특징과 선택 시점",
        headers: ["지표", "계산 방식 및 단위", "언제 선택하는가"],
        rows: [
          [
            "`RMSE` (Root Mean Squared Error)",
            "오차 제곱 평균의 제곱근 · 타깃과 같은 단위",
            "큰 예측 오차가 비즈니스에 치명적일 때 (예: 전력 수요 급증 오차)",
          ],
          [
            "`MAE` (Mean Absolute Error)",
            "오차 절댓값의 평균 · 타깃과 같은 단위",
            "이상치가 섞여 있고 평균 오차 크기를 직관적으로 보고할 때",
          ],
          [
            "`R2` (결정계수)",
            "모델의 분산 설명 비율 (단위 없음, 1에 가까울수록 우수)",
            "서로 다른 스케일의 데이터셋이나 모델 설명력을 비율로 비교할 때",
          ],
        ],
      },
      mentalModel:
        "`MAE`는 **지각 10분을 5분 2번과 똑같이 취급하는 벌점**, `RMSE`는 **크게 지각할수록 기하급수적으로 가중 벌점을 매기는 엄격한 지각 규정**입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  OBJ["1. 비즈니스 목표 정의<br/>지표 및 KPI 설정"] --> PREP["2. 데이터 준비<br/>Data Wrangler · 분할"]
  PREP --> TRAIN["3. 학습 및 튜닝<br/>Feature Store · HPO"]
  TRAIN --> EVAL{"4. 검증 평가<br/>과적합 · 지표 점검"}
  EVAL -->|"성능 미달 · 과적합"| PREP
  EVAL -->|"기준 통과"| DEP["5. 모델 배포<br/>엔드포인트 · 배치"]
  DEP --> MON["6. 운영 모니터링<br/>Model Monitor 드리프트 감지"]
  MON -->|"드리프트 발생 시 재학습"| PREP
  class OBJ accent
  class MON warn`,
  diagramCaption:
    "ML 수명주기는 목표와 지표 설정에서 출발해 데이터 준비·학습·검증 루프를 통과한 모델만 배포하며, 운영 중 Model Monitor가 데이터 드리프트를 감지하면 재학습 사이클로 되돌립니다.",
  decisionMatrix: [
    {
      scenario: "신용카드 사기 탐지 모델에서 실제 사기 거래 비율이 0.5%이며, 사기를 놓치면 큰 금전 피해가 발생한다.",
      choice: "`Recall` (재현율) 및 `F1-Score` 우선",
      why: "실제 사기를 정상으로 놓치는 거짓음성(`FN`) 비용이 매우 크며, 불균형 데이터라 `Accuracy`는 착시를 일으키기 때문입니다.",
      distractor: "`Accuracy`는 모든 거래를 정상으로 찍어도 99.5%가 나와 모델 분별력을 전혀 반영하지 못합니다.",
    },
    {
      scenario: "법무 문서 자동 분류기에서 중요 계약서를 스팸·폐기함으로 잘못 분류(오탐)하는 사고를 절대 피해야 한다.",
      choice: "`Precision` (정밀도) 우선",
      why: "폐기 대상으로 예측한 항목 중 실제 폐기 대상 비율을 높여 정상 계약서의 오탐(`FP`)을 최소화해야 하기 때문입니다.",
      distractor: "`Recall`만 높이면 의심 문서를 모두 폐기함으로 보내 정상 문서까지 대량 유실됩니다.",
    },
    {
      scenario: "훈련 데이터 정확도는 98%인데 검증 데이터 정확도가 64%에 머물러 있다.",
      choice: "과적합(`Overfitting`) 해결 — 정규화·드롭아웃·데이터 증강",
      why: "모델이 훈련 데이터의 잡음까지 암기해 일반화 능력이 떨어진 전형적인 과적합 상태이기 때문입니다.",
      distractor: "층을 더 깊게 쌓거나 학습 에포크를 무한정 늘리면 과적합이 더욱 악화됩니다.",
    },
    {
      scenario: "물류 배송 지연 시간 예측에서 평균 오차도 중요하지만 특히 2시간 이상 크게 빗나가는 극단 오차를 강력히 억제하고 싶다.",
      choice: "`RMSE` (평균 제곱근 오차)",
      why: "오차를 제곱한 뒤 평균을 내므로 오차가 커질수록 가중 패널티가 급격히 커지기 때문입니다.",
      distractor: "`MAE`는 모든 크기의 오차를 선형으로 동일하게 취급해 큰 오차를 별도로 강하게 벌주지 않습니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d1-m-q1",
      type: "single",
      prompt:
        "한 병원 AI 팀이 흉부 X-ray에서 희귀 폐 질환(유병률 2%)을 선별하는 이진 분류 모델을 평가하려 합니다. 환자가 실제 병이 있는데 정상으로 판정해 치료 시기를 놓치는 일을 가장 경계해야 합니다. 어떤 지표를 최우선으로 최적화해야 합니까?",
      options: [
        "Accuracy (정확도)",
        "Precision (정밀도)",
        "Recall (재현율)",
        "RMSE (평균 제곱근 오차)",
      ],
      answerIndices: [2],
      explanation:
        "실제 양성(환자)을 놓치는 거짓음성(FN)을 최소화해야 하므로 실제 양성 중 모델이 찾아낸 비율인 Recall(재현율)을 최우선으로 높여야 합니다. Accuracy는 유병률 2% 불균형 데이터에서 신뢰할 수 없으며, Precision은 양성 오탐을 줄이는 지표이고, RMSE는 회귀 지표입니다.",
    },
    {
      id: "d1-m-q2",
      type: "single",
      prompt:
        "한 ML 엔지니어가 주택 가격 예측 모델을 배포한 지 6개월 후, 최근 금리 급등으로 유입 데이터의 특성 분포가 학습 당시와 크게 달라져 예측 오차가 커졌습니다. 이를 자동으로 탐지해 재학습 알림을 받기 위해 연결해야 할 서비스는 무엇입니까?",
      options: [
        "Amazon SageMaker Ground Truth",
        "Amazon SageMaker Model Monitor",
        "Amazon Polly",
        "Amazon Translate",
      ],
      answerIndices: [1],
      explanation:
        "프로덕션 엔드포인트의 입력 데이터 드리프트(Data Drift)와 모델 품질 저하를 지속적으로 감시하고 경보를 울리는 서비스는 Amazon SageMaker Model Monitor입니다. Ground Truth는 데이터 라벨링 서비스입니다.",
    },
    {
      id: "d1-m-q3",
      type: "multi",
      prompt:
        "모델 학습 중 과적합(Overfitting)을 진단하고 완화하는 올바른 방법을 모두 고르십시오. (2개 선택)",
      options: [
        "훈련 데이터 손실은 매우 낮지만 검증 데이터 손실이 계속 증가하면 과적합 신호다.",
        "과적합이 발생하면 모델의 파라미터 수와 트리 깊이를 훨씬 더 늘려 훈련 데이터를 완벽히 외우게 한다.",
        "L1/L2 정규화, 드롭아웃(Dropout), 조기 종료(Early Stopping), 훈련 데이터 추가 확보를 적용한다.",
        "최종 테스트 세트(Test Set)를 매 에포크마다 검증용으로 사용해 하이퍼파라미터를 수십 번 튜닝한다.",
      ],
      answerIndices: [0, 2],
      explanation:
        "훈련 성능과 검증 성능의 격차가 벌어지면 과적합(A)이며, 이를 완화하려면 정규화·드롭아웃·조기 종료·데이터 증강(C)을 적용해야 합니다. 모델을 더 복잡하게 만들면 과적합이 심해지며(B 오답), 테스트 세트를 튜닝에 반복 사용하면 정보 누수가 발생하므로 검증 세트로만 튜닝해야 합니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "불균형 데이터셋에서 `Accuracy` 98%를 보고 훌륭한 모델로 판단함",
      reason: "일상 직관상 정확도가 높으면 항상 좋은 모델일 것이라 착각합니다.",
      fix: "양성 비율이 1~5% 수준인 사기·질병·불량 탐지 문제에서는 `Accuracy`를 즉시 소거하고 `Recall`·`Precision`·`F1`·`AUC-ROC`를 확인하세요.",
    },
    {
      trap: "`Precision`과 `Recall`의 분모(예측 양성 vs 실제 양성)를 거꾸로 암기함",
      reason: "두 지표 모두 분자가 참양성(`TP`)이라 분모가 `FP`인지 `FN`인지 자주 헷갈립니다.",
      fix: "`Precision`은 모델이 찍은 것 중 정답(`FP` 축소), `Recall`은 실제 정답 중 찾은 것(`FN` 축소)으로 연결하세요.",
    },
    {
      trap: "하이퍼파라미터 튜닝과 모델 선택에 `Test Set`을 직접 사용함",
      reason: "데이터를 나누는 번거로움을 줄이려 검증 세트와 테스트 세트를 혼용합니다.",
      fix: "튜닝은 반드시 `Validation Set`(또는 교차 검증)으로만 수행하고 `Test Set`은 최종 성능 보고용으로 한 번만 열어야 합니다.",
    },
  ],
  studyChecklist: [
    "ML 수명주기 6단계와 `Data Wrangler`, `Feature Store`, `HPO`, `Model Monitor`, `Pipelines`의 역할을 매핑할 수 있다.",
    "훈련·검증·테스트 데이터 분할 목적과 데이터 누수(Data Leakage) 방지 원칙을 설명할 수 있다.",
    "과적합과 과소적합의 훈련/검증 오차 패턴과 각각의 처방 3가지를 말할 수 있다.",
    "혼동 행렬의 `TP`, `FP`, `TN`, `FN`을 바탕으로 `Precision`, `Recall`, `F1`, `AUC-ROC` 선택 시나리오를 구분할 수 있다.",
    "회귀 지표 `RMSE`, `MAE`, `R2`의 차이와 이상치 민감도 차이를 설명할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Machine Learning Lifecycle — AWS Well-Architected ML Lens",
      url: "https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/wellarchitected-machine-learning-lens.html",
    },
    {
      label: "Amazon SageMaker Model Monitor",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html",
    },
    {
      label: "Amazon SageMaker Data Wrangler",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html",
    },
    {
      label: "Amazon SageMaker Feature Store",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html",
    },
    {
      label: "Automatic Model Tuning with SageMaker",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html",
    },
    {
      label: "Evaluate Model Performance in SageMaker Canvas",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-evaluate-models.html",
    },
  ],
};
