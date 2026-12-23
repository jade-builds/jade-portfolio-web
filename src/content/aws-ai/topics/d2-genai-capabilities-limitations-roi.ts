import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d2-genai-capabilities-limitations-roi",
  domainId: "d2-generative-ai",
  title: "생성형 AI 역량 · 한계(환각/비결정성)와 비즈니스 ROI 평가",
  subtitle:
    "요약·생성·코드 보조 등 GenAI 강점과 환각·지식 컷오프·비결정성 한계, 비용·지연시간·정확도 기반 도입 ROI 판단 기준",
  updatedAt: "2026-12-23",
  estimatedMinutes: 9,
  summaryPoints: [
    {
      label: "강점 영역",
      text: "생성형 AI는 긴 문서 요약, 초안 작성, 대화형 질의, 코드 생성·리팩토링, 비정형 정보 구조화에서 기존 소프트웨어보다 뛰어난 유연성을 발휘합니다.",
    },
    {
      label: "구조적 한계",
      text: "모델은 사실 DB가 아닌 다음 토큰 확률 계산기이므로 환각(Hallucination), 지식 컷오프(Knowledge Cutoff), 비결정성(Non-determinism)이 내재되어 있습니다.",
    },
    {
      label: "ROI 판정",
      text: "정확한 산술·규칙 판정은 전통 코드나 ML이 훨씬 저렴하고 빠르며, GenAI는 토큰 비용·추론 지연·인적 검수 비용을 합산해 ROI를 검증해야 합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "genai-strengths-vs-traditional-ml",
      term: "생성형 AI 핵심 역량 vs 전통 ML · 규칙 기반 적합 과업",
      englishTerm: "GenAI Capabilities vs Traditional ML & Rule-based Systems",
      oneLineDef:
        "생성형 AI는 모호한 자연어 이해와 새로운 콘텐츠 생성에 탁월하지만, 확정적 계산과 정형 표 예측에서는 전통 코드나 경량 ML이 비용·신뢰성 면에서 앞섭니다.",
      whyItExists:
        "최신 기술이라는 이유로 단순 수식 계산이나 고정 규칙 검증까지 LLM에 맡기면 느리고 비싸며 간헐적 오답까지 발생합니다.",
      howItWorks: [
        "GenAI 우선 과업: 장문 회의록 요약, 다국어 이메일 초안 작성, 고객 질문 의도 파악, 단위 테스트·SQL 코드 보조, 자유 텍스트에서 JSON 필드 추출.",
        "전통 ML 우선 과업: 고객 이탈 점수화, 신용 위험 등급 예측, 시계열 수요량 계산처럼 대량의 정형 숫자·표 패턴 학습.",
        "규칙 코드 우선 과업: 세금·이자 계산, 권한 인가, 재고 차감처럼 100% 결정론적(Deterministic)이고 감사 추적이 필수인 로직.",
      ],
      comparison: {
        title: "과업 성격별 최적 기술 선택 비교",
        headers: ["비즈니스 과업", "추천 접근 방식", "판단 근거"],
        rows: [
          [
            "수백 페이지 보고서 핵심 요약 · Q&A 초안",
            "생성형 AI (`Amazon Bedrock`)",
            "비정형 언어 문맥을 이해하고 자연스러운 문장으로 재구성하는 데 최적화",
          ],
          [
            "표 데이터(CSV) 기반 대출 연체 확률 예측",
            "전통 지도학습 (`SageMaker` XGBoost)",
            "정형 수치 패턴 학습 정확도가 높고 추론 비용·지연이 극히 낮음",
          ],
          [
            "정확한 급여·부가세 계산 및 결제 잔액 검증",
            "결정론적 애플리케이션 코드",
            "동일 입력에 항상 100% 동일한 수학적 결과를 보장해야 함",
          ],
        ],
      },
      mentalModel:
        "생성형 AI는 **유능한 기획·작문 비서**, 전통 ML은 **통계 분석가**, 일반 프로그램 코드는 **전자계산기**입니다. 세무 계산은 비서에게 말로 시키지 않고 계산기로 두드립니다.",
    },
    {
      id: "genai-limitations-hallucination-nondeterminism",
      term: "생성형 AI의 4대 한계: 환각 · 지식 컷오프 · 비결정성 · 컨텍스트 제약",
      englishTerm: "Hallucination · Knowledge Cutoff · Non-determinism",
      oneLineDef:
        "파운데이션 모델은 학습 데이터 분포에서 확률적으로 가장 그럴듯한 다음 토큰을 고르기 때문에 사실과 다른 내용을 지어내거나(환각) 매번 답변이 달라질 수 있습니다.",
      whyItExists:
        "한계 원인을 정확히 알아야 RAG, Guardrails, 휴먼 인 더 루프(HITL), 도구 호출(Tool Use) 같은 적절한 완화 아키텍처를 붙일 수 있습니다.",
      howItWorks: [
        "환각 (Hallucination): 근거 없는 법률 조항·URL·수치를 사실처럼 자연스럽게 생성합니다. RAG로 사내 근거 문서를 주입하고 인용을 강제해 줄입니다.",
        "지식 컷오프 (Knowledge Cutoff): 모델 학습 완료 시점 이후의 최신 뉴스, 주가, 사내 실시간 재고는 전혀 모릅니다. RAG나 외부 API 에이전트 도구로 보완합니다.",
        "비결정성 (Non-determinism): 확률 샘플링 구조 때문에 같은 질문을 해도 표현이나 결론이 미세하게 바뀔 수 있습니다. `Temperature`를 0으로 낮추면 일관성은 커지지만 100% 확정성을 보장하지는 않습니다.",
        "복잡한 다단계 산술·논리 오류: 토큰 패턴으로 계산을 흉내 내므로 큰 수 곱셈 등은 코드 인터프리터·계산기 도구(`Action Group`)에 위임해야 합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "환각 (Hallucination)",
          role: "학습 데이터에 없거나 문맥에 없는 거짓 사실을 높은 확신 어조로 생성하는 현상입니다.",
          example: "존재하지 않는 AWS API 파라미터나 가짜 판례 번호를 만들어 출력",
        },
        {
          name: "지식 컷오프 (Knowledge Cutoff)",
          role: "사전학습 데이터 수집 마감 시점 이후의 최신 정보와 비공개 사내 정보를 알지 못하는 한계입니다.",
          example: "어제 발표된 신제품 가격표나 사내 오늘자 장애 공지를 모름",
        },
        {
          name: "비결정성 (Non-determinism)",
          role: "동일한 프롬프트를 입력해도 실행마다 조금씩 다른 문장·판정이 나올 수 있는 확률적 특성입니다.",
          example: "자동 승인 워크플로에서 어제는 승인, 오늘은 거절 문구가 생성될 위험",
        },
        {
          name: "보완 아키텍처 (Mitigation)",
          role: "단일 LLM에 의존하지 않고 `RAG`, `Bedrock Guardrails` 문맥 근거 검사, `Tool Use`, 사람 검수(`A2I`)를 결합합니다.",
          example: "금액 계산은 Python/Lambda 도구로 처리하고 답변에 출처 URI 검증 추가",
        },
      ],
      mentalModel:
        "LLM은 **작년 책까지 엄청나게 많이 읽고 달변이 된 즉흥 연설가**입니다. 어제 뉴스는 모르고(컷오프), 기억이 가물가물하면 그럴듯하게 지어내며(환각), 같은 질문을 두 번 하면 말투가 바뀝니다(비결정성).",
    },
    {
      id: "genai-business-roi-cost-latency",
      term: "비즈니스 ROI 판단: 토큰 비용 · 지연시간 · 검수 비용 균형",
      englishTerm: "Business Value · Token Cost · Latency · Accuracy Trade-off",
      oneLineDef:
        "생성형 AI 프로젝트의 성공은 모델 벤치마크 점수가 아니라 도입으로 얻는 업무 절감·매출 증대 효과가 토큰 과금·지연·오류 검수 비용을 상회하는가로 결정됩니다.",
      whyItExists:
        "초거대 모델을 무작정 연결하면 API 청구 비용과 수 초대의 응답 대기 시간 때문에 사용자가 이탈하거나 기존 수작업보다 비용이 더 들 수 있습니다.",
      howItWorks: [
        "모델 적정 크기 선택 (Model Sizing): 단순 분류·요약에는 빠르고 저렴한 경량 모델(`Nova Micro/Lite`, `Claude Haiku`)을 쓰고, 복합 추론에만 대형 모델을 배정합니다.",
        "지연시간(Latency) 최적화: 첫 토큰 출력 시간(`TTFT`)을 줄이기 위해 스트리밍 응답을 적용하고, 반복 프롬프트는 캐싱(Prompt Caching)을 검토합니다.",
        "실패·검수 비용 산정: 고위험 업무(의료·금융·법무)는 사람의 최종 검토(HITL) 인건비까지 TCO에 포함해 자동화 순이익을 계산합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "모델 티어 라우팅 (Cost Optimization)",
          role: "모든 질의에 최고가 플래그십 모델을 쓰지 않고 난이도별로 경량·고성능 모델을 분기합니다.",
          example: "단순 FAQ 분류는 경량 모델, 심층 계약 검토는 고성능 추론 모델 호출",
        },
        {
          name: "추론 지연시간 (TTFT & Total Latency)",
          role: "사용자가 첫 글자를 보기까지 걸리는 시간과 전체 완료 시간으로 UX 만족도를 좌우합니다.",
          example: "실시간 챗봇은 1초 내 첫 토큰 스트리밍, 야간 요약은 `Batch Inference`로 50% 비용 절감",
        },
        {
          name: "측정 가능한 비즈니스 KPI",
          role: "평균 상담 처리 시간(AHT) 단축률, 개발자 PR 작성 속도, 오탐 시 재작업 비용을 사전 PoC에서 정량화합니다.",
          example: "상담 요약 자동화로 건당 후처리 시간 3분→30초 단축 및 월간 순절감액 산출",
        },
      ],
      mentalModel:
        "모든 배달에 **헬리콥터(초대형 모델)** 를 띄우면 빠르고 멋져 보여도 적자가 납니다. 골목 배달은 **전기 스쿠터(경량 모델)** 로 돌리고, 장거리 특송만 헬리콥터를 써야 비즈니스 ROI가 맞습니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  USE["비즈니스 과업<br/>도입 검토"] --> DET{"100% 결정론적<br/>정형 계산인가"}
  DET -->|"예: 세금 · 정형 수치"| CODE["전통 ML · 규칙 코드<br/>저비용 · 확정 결과"]
  DET -->|"아니오: 언어 · 생성"| GEN["생성형 AI 적용<br/>요약 · 초안 · 코드 보조"]
  GEN --> LIM["한계 점검<br/>환각 · 컷오프 · 비결정성"]
  LIM --> MIT["보완 장치 결합<br/>RAG · Guardrails · 도구 호출"]
  MIT --> ROI{"ROI 검증<br/>비용 · 지연 · 검수"}
  ROI -->|"적합"| PROD["프로덕션 배포<br/>경량 모델 라우팅 · 캐싱"]
  class USE accent
  class LIM warn`,
  diagramCaption:
    "도입 검토 단계에서 확정적 계산이나 정형 예측은 전통 코드와 ML로 분리하고, 생성형 AI가 적합한 과업은 환각·컷오프 보완 장치와 비용·지연 ROI 검증을 거친 뒤 프로덕션에 배포합니다.",
  decisionMatrix: [
    {
      scenario: "상담원 채팅 챗봇이 어제 개정된 환불 정책을 몰라 예전 정책으로 틀린 답을 지어낸다.",
      choice: "RAG (`Bedrock Knowledge Bases`) + 인용 검증",
      why: "지식 컷오프와 환각을 동시에 해결하려면 최신 정책 문서를 검색해 근거 문맥으로 주입해야 하기 때문입니다.",
      distractor: "프롬프트에 '정직하게 최신 정보만 말해'라고 적어도 모델 가중치에 없는 어제 정책은 알 수 없습니다.",
    },
    {
      scenario: "간단한 고객 문의 10만 건을 5개 카테고리로 분류하려는데 초거대 모델을 쓰니 비용과 지연이 과도하다.",
      choice: "경량 파운데이션 모델 전환 또는 전통 지도학습 분류기 검토",
      why: "단순 분류는 경량 모델(`Haiku`/`Nova Micro`)이나 전통 분류 모델로도 정확도를 유지하면서 비용과 지연을 대폭 낮출 수 있기 때문입니다.",
      distractor: "초대형 모델의 `max_tokens`만 줄여도 입력 토큰 단가와 기본 추론 지연 부담이 크게 남습니다.",
    },
    {
      scenario: "보험금 지급 금액 산출 공식에 1원 오차도 없는 100% 일관된 계산이 필요하다.",
      choice: "결정론적 애플리케이션 코드 (또는 에이전트 계산 도구 위임)",
      why: "생성형 AI는 비결정적 확률 모델이므로 엄격한 수학·규칙 연산을 직접 수행시키면 안 되기 때문입니다.",
      distractor: "`Temperature`를 `0`으로 설정해도 부동소수점·다단계 산술 환각 가능성을 완전히 0으로 없애지 못합니다.",
    },
    {
      scenario: "매일 밤 쌓이는 수십만 건의 고객 리뷰를 다음 날 아침 보고서용으로 요약하려 한다.",
      choice: "배치 추론(`Batch Inference`) + 경량 요약 모델",
      why: "실시간 응답이 필요 없는 워크로드는 배치 추론으로 처리하면 온디맨드 대비 추론 단가를 크게 절감할 수 있기 때문입니다.",
      distractor: "`Provisioned Throughput` 상시 예약은 24시간 실시간 트래픽이 꾸준할 때 적합하며 야간 1회 작업에는 비효율적입니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d2-l-q1",
      type: "single",
      prompt:
        "한 기업이 사내 법무 챗봇을 시범 도입한 결과, 모델이 실제로는 존재하지 않는 사내 규정 조항 번호를 매우 그럴듯한 어조로 답변하는 문제가 발견되었습니다. 이 현상의 명칭과 가장 적절한 아키텍처 보완책은 무엇입니까?",
      options: [
        "과소적합(Underfitting) — 모델 크기를 무조건 더 키운다.",
        "환각(Hallucination) — RAG로 실제 규정 문서를 검색해 주입하고 Guardrails 문맥 근거 검사를 적용한다.",
        "지식 컷오프(Knowledge Cutoff) — Temperature 값을 1.0으로 상향 조정한다.",
        "비결정성(Non-determinism) — 모든 입력 데이터를 비정형 이미지로 변환한다.",
      ],
      answerIndices: [1],
      explanation:
        "근거 없는 사실을 그럴듯하게 지어내는 현상은 환각(Hallucination)입니다. 이를 줄이려면 RAG(Knowledge Bases)로 실제 사내 규정 문맥을 제공하고 Bedrock Guardrails의 Contextual Grounding Check로 근거 없는 응답을 차단해야 합니다. Temperature를 높이면 오히려 무작위성과 환각이 커집니다.",
    },
    {
      id: "d2-l-q2",
      type: "single",
      prompt:
        "한 금융 스타트업이 대출 심사 기준에 따라 고정된 이자·원리금 상환표를 계산하는 기능을 LLM 프롬프트로만 구현하려 합니다. 아키텍트 관점에서 가장 올바른 권고안은 무엇입니까?",
      options: [
        "LLM이 모든 사칙연산을 암산하도록 프롬프트에 예시 100개를 넣는다.",
        "가장 비싼 초거대 모델로 교체하면 산술 계산의 비결정성이 완전히 사라진다.",
        "결정론적 계산 로직은 일반 코드(또는 에이전트의 계산기 도구)로 분리하고, LLM은 결과 설명·요약에만 활용한다.",
        "학습 에포크를 늘려 지속 사전학습을 수행해 계산기를 대체한다.",
      ],
      answerIndices: [2],
      explanation:
        "생성형 AI는 확률 기반 비결정적 모델이므로 정확한 수학·규칙 계산에 취약하고 비용도 높습니다. 확정적 계산은 결정론적 코드나 Lambda 도구로 분리하고, LLM은 자연어 설명·요약 같은 강점 영역에만 쓰는 것이 ROI와 신뢰성 측면에서 정답입니다.",
    },
    {
      id: "d2-l-q3",
      type: "multi",
      prompt:
        "생성형 AI 프로젝트의 비용 효율과 ROI를 높이기 위한 올바른 전략을 모두 고르십시오. (2개 선택)",
      options: [
        "단순 의도 분류나 짧은 요약 같은 경량 과업은 비용이 낮고 빠른 소형 파운데이션 모델로 라우팅한다.",
        "실시간 응답이 필요 없는 대량 야간 문서 요약에는 배치 추론(Batch Inference)을 활용한다.",
        "모델 정확도만 높으면 비즈니스 가치가 자동 보장되므로 토큰 비용과 추론 지연시간은 측정할 필요가 없다.",
        "지연시간을 줄이기 위해 모든 질의에 대해 가장 파라미터가 큰 모델만 단독 호출한다.",
      ],
      answerIndices: [0, 1],
      explanation:
        "과업 난이도별 경량 모델 라우팅(A)과 비실시간 대량 작업의 배치 추론 적용(B)은 토큰 비용과 지연을 크게 줄여 ROI를 높입니다. 토큰 과금과 지연시간을 무시하거나(C 오답) 모든 요청에 초대형 모델만 쓰는 것(D 오답)은 ROI를 악화시킵니다.",
    },
  ],
  examTraps: [
    {
      trap: "`Temperature = 0`으로 두면 환각과 비결정성이 100% 사라진다고 믿음",
      reason: "낮은 Temperature가 가장 확률 높은 토큰만 선택한다는 설명을 '완벽한 사실성'으로 확대 해석합니다.",
      fix: "`Temperature = 0`은 출력 변동을 줄일 뿐 모델이 모르는 사실을 지어내는 환각이나 부동소수점 비결정성을 완전히 없애지 못합니다.",
    },
    {
      trap: "단순 정형 분류·회귀·산술 문제에도 생성형 AI를 만능 해법으로 선택함",
      reason: "LLM이 자연어로 대답할 수 있어 모든 문제를 대체할 수 있다고 오해합니다.",
      fix: "확정적 계산은 일반 코드, 정형 표 수치 예측은 전통 ML, 비정형 언어 생성·요약은 GenAI로 역할을 나누세요.",
    },
    {
      trap: "PoC 단계에서 대형 모델 정확도만 보고 운영 토큰 비용·지연·검수 인건비를 누락함",
      reason: "소량 테스트에서는 API 비용과 지연시간이 크게 느껴지지 않기 때문입니다.",
      fix: "월간 예상 토큰량 × 단가, 목표 지연시간(SLA), 인적 검수(HITL) 비용을 합산해 ROI를 판단해야 합니다.",
    },
  ],
  studyChecklist: [
    "생성형 AI가 강점을 보이는 과업(요약·초안·코드·구조화)과 전통 ML·규칙 코드가 나은 과업을 구분할 수 있다.",
    "환각, 지식 컷오프, 비결정성 각각의 원인과 대표 보완책(RAG·도구 호출·Guardrails·HITL)을 연결할 수 있다.",
    "모델 크기 선택(라우팅), 배치 추론, 프롬프트 캐싱, 인적 검수 비용을 포함해 비즈니스 ROI를 평가할 수 있다.",
    "`Temperature = 0`의 역할과 한계를 정확히 설명할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Generative AI Lens — AWS Well-Architected Framework",
      url: "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html",
    },
    {
      label: "What is Generative AI? — AWS",
      url: "https://aws.amazon.com/what-is/generative-ai/",
    },
    {
      label: "Amazon Bedrock Pricing",
      url: "https://aws.amazon.com/bedrock/pricing/",
    },
    {
      label: "Batch Inference in Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    },
    {
      label: "Detect Hallucinations with Bedrock Guardrails Contextual Grounding",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html",
    },
  ],
};
