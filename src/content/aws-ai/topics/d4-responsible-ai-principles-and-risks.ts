import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d4-responsible-ai-principles-and-risks",
  domainId: "d4-responsible-ai",
  title: "책임감 있는 AI 8대 차원과 주요 리스크 (편향 · 환각 · 프라이버시)",
  subtitle:
    "AWS 책임감 있는 AI 핵심 차원 정의와 생성형 AI 고유의 법적·지식재산권·안전성·과신 리스크 완화 원칙",
  updatedAt: "2026-12-23",
  estimatedMinutes: 9,
  summaryPoints: [
    {
      label: "8대 핵심 차원",
      text: "AWS는 공정성·설명가능성·프라이버시 및 보안·안전성·제어가능성·진실성 및 견고성·거버넌스·투명성의 8가지 기준으로 AI 신뢰성을 관리합니다.",
    },
    {
      label: "GenAI 고유 위험",
      text: "전통 ML의 데이터 편향뿐 아니라 환각(Hallucination), 유해 콘텐츠 생성, 지식재산권(IP) 침해, 자동화 과신(Overreliance)이 주요 위험으로 추가됩니다.",
    },
    {
      label: "다층 완화 설계",
      text: "단일 도구로 모든 위험을 제거할 수 없으므로 데이터 큐레이션, 런타임 가드레일, 인간 검토(HITL), 지속적 거버넌스 감사를 계층적으로 결합합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "aws-responsible-ai-8-dimensions",
      term: "AWS 책임감 있는 AI 8대 핵심 차원",
      englishTerm: "8 Core Dimensions of Responsible AI",
      oneLineDef:
        "AI 시스템을 설계·구축·운영하는 전 과정에서 위험을 통제하고 사회적 신뢰를 확보하기 위한 8가지 표준 평가 축입니다.",
      whyItExists:
        "시험에서는 시나리오 속 문제점(차별적 대출 심사, 근거 없는 답변, 블랙박스 결정 등)이 8대 차원 중 무엇에 위배되는지 정확히 연결할 수 있어야 합니다.",
      howItWorks: [
        "사람과 권리 보호 (Fairness · Privacy): 특정 집단에 불공정한 결과를 내지 않고 개인정보와 기밀을 안전하게 격리합니다.",
        "이해와 신뢰 확보 (Explainability · Transparency): 모델이 왜 그런 출력을 냈는지 설명하고, 시스템의 기능과 한계를 사용자에게 고지합니다.",
        "안전과 정확성 통제 (Safety · Veracity · Controllability): 유해 출력을 막고, 예상치 못한 입력에도 안정적으로 동작하며, 필요 시 사람이 개입해 중단·수정합니다.",
        "조직 책임 체계화 (Governance): 개발부터 폐기까지 정책, 승인 절차, 감사 추적을 표준 프로세스로 유지합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "공정성 (Fairness)",
          role: "성별·연령·인종 등 보호 속성에 따른 차별 없이 집단 간 일관된 성능과 기회를 보장합니다.",
          example: "채용 서류 평가 모델의 성별 간 합격률 격차 완화",
        },
        {
          name: "설명가능성 (Explainability)",
          role: "모델 예측에 어떤 입력 특성이 얼마나 기여했는지 이해할 수 있도록 근거를 제공합니다.",
          example: "대출 거절 시 소득 대비 부채 비율 등 주요 사유 제시",
        },
        {
          name: "프라이버시 및 보안 (Privacy and Security)",
          role: "학습 데이터와 추론 프롬프트에 포함된 개인식별정보(PII) 유출과 무단 접근을 차단합니다.",
          example: "고객 상담 로그 내 주민번호·카드번호 마스킹 후 저장",
        },
        {
          name: "안전성 (Safety)",
          role: "자해·혐오·위험물 제조 등 물리적·정신적 피해를 유발할 수 있는 출력을 방지합니다.",
          example: "유해 콘텐츠 필터로 폭력적·불법적 응답 차단",
        },
        {
          name: "제어가능성 (Controllability)",
          role: "AI가 기대 범위를 벗어나지 않도록 정책 경계를 강제하고 사람이 즉시 개입·무효화할 수 있게 합니다.",
          example: "가드레일 거부 주제 설정 및 저신뢰 판정의 인간 이관",
        },
        {
          name: "진실성 및 견고성 (Veracity and Robustness)",
          role: "사실과 다른 환각을 줄이고 적대적 입력이나 데이터 변화에도 신뢰할 수 있는 출력을 유지합니다.",
          example: "RAG 근거 문서 기반 답변 생성 및 문맥 근거 검사",
        },
        {
          name: "거버넌스 (Governance)",
          role: "조직 전반의 규정 준수, 모델 승인, 책임 소재, 감사 추적을 체계적으로 관리합니다.",
          example: "모델 카드 기록 및 배포 전 컴플라이언스 승인 게이트",
        },
        {
          name: "투명성 (Transparency)",
          role: "사용자가 AI와 상호작용 중임을 인지하고, 모델의 목적·데이터 출처·한계를 파악할 수 있게 공개합니다.",
          example: "챗봇 답변 상단에 AI 생성 결과임과 참조 출처 명시",
        },
      ],
      mentalModel:
        "8대 차원은 **자율주행 차량의 종합 안전 기준**과 같습니다. 브레이크(제어가능성), 에어백(안전성), 속도계와 블랙박스(설명가능성·투명성), 교통법규 준수(거버넌스)가 모두 갖춰져야 도로에 나갈 수 있습니다.",
    },
    {
      id: "genai-legal-ip-and-safety-risks",
      term: "생성형 AI 고유의 법적 · IP · 안전 리스크",
      englishTerm: "Hallucination · Toxicity · IP Infringement · Data Leakage",
      oneLineDef:
        "파운데이션 모델은 확률적으로 새 텍스트·이미지·코드를 생성하기 때문에 기존 분류 모델보다 환각, 저작권 분쟁, 유해 출력 위험이 크게 높아집니다.",
      whyItExists:
        "비즈니스 도입 시 단순히 모델 정확도만 보면 법률·평판·보안 사고로 이어질 수 있으므로 리스크 유형별 대응 수단을 매칭해야 합니다.",
      howItWorks: [
        "환각 발생 (Hallucination): 모델이 다음 토큰 확률이 높은 문장을 이어 붙이다가 사실과 다른 판례·코드·수치를 자신 있게 지어냅니다.",
        "유해성 및 탈옥 (Toxicity & Jailbreak): 악의적 사용자가 역할극이나 우회 프롬프트로 안전 필터를 뚫고 혐오·악성코드 생성을 유도합니다.",
        "지식재산권 및 라이선스 분쟁 (IP & Copyright): 학습 데이터에 포함된 저작물과 유사한 문구·이미지·오픈소스 코드를 그대로 출력해 법적 분쟁을 일으킵니다.",
        "프롬프트 기밀 유출 (Data Leakage): 직원이 퍼블릭 AI 도구에 사내 소스코드나 고객 정보를 붙여 넣어 외부 학습·노출 위험을 만듭니다.",
      ],
      comparison: {
        title: "생성형 AI 주요 리스크별 원인과 AWS 완화 수단",
        headers: ["리스크 유형", "발생 원인 및 비즈니스 영향", "핵심 완화 및 통제 수단"],
        rows: [
          [
            "환각 및 허위 정보 (`Hallucination`)",
            "확률 기반 생성과 지식 컷오프로 잘못된 법률·의료·재무 안내 제공",
            "`RAG`(`Knowledge Bases`), 문맥 근거 검사, 출처 인용 표기",
          ],
          [
            "유해 콘텐츠 및 악용 (`Toxicity`)",
            "혐오 표현·욕설·위험한 지침 출력으로 브랜드 평판 훼손 및 규제 위반",
            "`Amazon Bedrock Guardrails` 콘텐츠 필터·프롬프트 공격 차단",
          ],
          [
            "저작권 및 IP 침해 (`IP Risk`)",
            "타인의 상표·저작물·제한적 오픈소스 라이선스 코드 재현",
            "학습 데이터 라이선스 검증, 필터링, 엔터프라이즈 AI 면책 조항 확인",
          ],
          [
            "민감정보 노출 (`Privacy Leakage`)",
            "학습 데이터 암기 출력 또는 사용자 입력 내 PII·사내 기밀 노출",
            "PII 마스킹, `Bedrock` 모델 미학습 보장, `Amazon Macie` 사전 탐지",
          ],
        ],
      },
      mentalModel:
        "파운데이션 모델은 **방대한 책을 읽었지만 출처 기억이 흐릿한 즉흥 연설가**입니다. 말솜씨는 뛰어나지만 근거 서류(`RAG`)와 편집자(`Guardrails`)가 없으면 그럴듯한 오보와 저작권 문제를 일으킵니다.",
    },
    {
      id: "bias-sources-and-overreliance",
      term: "편향(Bias) 발생 경로와 자동화 과신(Overreliance)",
      englishTerm: "Data Bias · Drift · Automation Bias",
      oneLineDef:
        "AI 편향은 알고리즘 자체보다 불균형한 과거 데이터에서 주로 유입되며, 운영 중에는 사용자가 AI 출력을 검증 없이 믿는 과신 현상이 피해를 키웁니다.",
      whyItExists:
        "시험에서는 모델 학습 전 데이터 수집 단계의 편향 원인과, 배포 후 사람과 AI 협업 단계에서 나타나는 과신·드리프트 문제를 구분해 묻습니다.",
      howItWorks: [
        "표본 및 대표성 편향 (Sampling Bias): 특정 연령·지역·성별 데이터가 부족해 소수 집단에서 예측 오차가 급증합니다.",
        "역사적 및 라벨 편향 (Historical & Label Bias): 과거의 차별적 의사결정 기록이나 평가자 주관이 정답 라벨에 그대로 반영됩니다.",
        "운영 드리프트 (Concept & Data Drift): 출시 당시에는 공정하고 정확했으나 시간 경과로 현실 분포가 바뀌며 편향과 오답이 커집니다.",
        "자동화 과신 (Overreliance / Automation Bias): AI가 유창한 문장으로 답하면 사람이 오류 가능성을 의심하지 않고 그대로 결재·적용합니다.",
      ],
      comparison: {
        title: "편향 · 과신 유형별 발생 지점과 대응 방법",
        headers: ["유형", "발생 지점 및 문제 현상", "실무 대응 및 예방 조치"],
        rows: [
          [
            "대표성/표본 편향",
            "수집 데이터에서 특정 계층이 과소·과대 표집되어 성능 불균형 발생",
            "계층별 균형 데이터 증강, `SageMaker Clarify` 사전 편향 검사",
          ],
          [
            "역사적/라벨 편향",
            "과거의 편견이 담긴 합격·대출 기록을 정답으로 학습해 차별 재생산",
            "민감 속성 제거·재가중(Reweighting), 도메인 전문가 라벨 기준 재정립",
          ],
          [
            "자동화 과신 (`Overreliance`)",
            "검토자가 AI의 확신에 찬 환각 답변을 사실로 믿고 무비판적 수용",
            "신뢰도 점수·출처 인용 표시, 고위험 결정의 인간 승인(`A2I`) 의무화",
          ],
          [
            "운영 중 편향 드리프트",
            "시장·고객 변화로 특정 집단 예측 오차가 배포 이후 점진적으로 확대",
            "`SageMaker Model Monitor`와 온라인 편향 모니터링·주기적 재평가",
          ],
        ],
      },
      mentalModel:
        "편향된 데이터로 학습한 AI는 **과거의 편견을 자동화해 증폭하는 확성기**입니다. 게다가 확성기 소리가 유창할수록 사람은 내용을 의심하지 않는 자동화 과신에 빠지기 쉽습니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  D["학습 · 검색 데이터<br/>편향 · PII · IP 점검"] --> M["FM · ML 모델<br/>안전성 및 견고성 검증"]
  M --> G["정책 가드레일<br/>유해성 · 환각 · PII 차단"]
  G --> H["인간 검토 루프<br/>저신뢰 · 고위험 결정 이관"]
  H --> O["투명한 응답 제공<br/>AI 고지 및 출처 표시"]
  O --> A["지속적 거버넌스<br/>편향 · 드리프트 모니터링"]
  class D accent
  class G warn`,
  diagramCaption:
    "책임감 있는 AI는 데이터 단계의 편향·민감정보 점검에서 시작해 모델 검증, 런타임 가드레일, 고위험 인간 검토, 투명한 출처 고지, 사후 모니터링까지 다층으로 연결됩니다.",
  decisionMatrix: [
    {
      scenario: "채용 지원서 평가 모델이 특정 성별이나 연령대에 일관되게 낮은 점수를 부여한다는 내부 지적이 제기되었다.",
      choice: "공정성(Fairness) 점검 및 데이터 리밸런싱",
      why: "과거 채용 데이터의 역사적·표본 편향이 학습되어 집단 간 불균형을 일으켰기 때문입니다.",
      distractor: "추론 엔드포인트 인스턴스 크기를 늘리는 것은 편향 문제와 무관합니다.",
    },
    {
      scenario: "사내 의료·법률 보조 챗봇이 유창하지만 사실과 다른 조항을 생성하고, 직원들이 이를 검증 없이 그대로 문서에 사용한다.",
      choice: "RAG 출처 인용 + 신뢰도/한계 고지 + 인간 최종 검토",
      why: "환각(진실성 저하)과 자동화 과신(Overreliance)을 동시에 완화하려면 근거 제시와 인간 검증이 필수입니다.",
      distractor: "모델의 온도(Temperature)를 높이면 오히려 환각과 비결정성이 더 커집니다.",
    },
    {
      scenario: "고객이 챗봇과 대화할 때 사람이 아닌 AI가 응답하고 있다는 사실과 답변이 참조한 약관 버전을 알 수 있게 해야 한다.",
      choice: "투명성(Transparency) 원칙 적용 및 출처 명시",
      why: "투명성은 사용자가 AI 상호작용 여부와 정보 출처·한계를 명확히 인지하도록 요구합니다.",
      distractor: "네트워크 구간 암호화(TLS)는 프라이버시·보안 차원이며 사용자 고지 투명성과 다릅니다.",
    },
    {
      scenario: "생성형 AI 서비스 출시 전 악의적 프롬프트 탈옥과 유해 표현 생성 가능성을 사전에 줄이고 위험 시 응답을 멈춰야 한다.",
      choice: "안전성(Safety) 및 제어가능성(Controllability) 가드레일 구성",
      why: "유해 출력을 차단하고 허용된 주제 경계 안에서 동작하도록 강제하는 런타임 통제가 필요하기 때문입니다.",
      distractor: "배치 추론 전환은 비용·지연 방식 변경일 뿐 콘텐츠 안전성을 보장하지 않습니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d4-t1-q1",
      type: "single",
      prompt:
        "한 금융사가 구축한 AI 챗봇이 고객에게 존재하지 않는 세금 감면 조항을 매우 단정적인 어조로 안내했고, 상담원이 이를 의심 없이 그대로 고객에게 전달해 민원이 발생했습니다. 이 사례에서 드러난 두 가지 핵심 위험 요소의 조합은 무엇입니까?",
      options: [
        "과소적합(Underfitting)과 표본 편향",
        "환각(Hallucination)과 자동화 과신(Overreliance)",
        "저작권 침해와 네트워크 지연",
        "강화학습 보상 해킹과 모델 압출",
      ],
      answerIndices: [1],
      explanation:
        "존재하지 않는 조항을 사실처럼 생성한 것은 환각(Hallucination)이며, 상담원이 AI 출력을 검증 없이 신뢰해 그대로 사용한 것은 자동화 과신(Overreliance)입니다.",
    },
    {
      id: "d4-t1-q2",
      type: "single",
      prompt:
        "대출 심사 AI 시스템에서 신청자가 '왜 대출이 거절되었는지' 구체적인 판단 요인을 이해하고, 외부 규제 기관이 AI 의사결정 근거를 검증할 수 있도록 보장하는 책임감 있는 AI 차원은 무엇입니까?",
      options: [
        "제어가능성 (Controllability)",
        "설명가능성 (Explainability)",
        "프라이버시 및 보안 (Privacy and Security)",
        "견고성 (Robustness)",
      ],
      answerIndices: [1],
      explanation:
        "모델의 출력이 어떤 입력 특성과 근거로 도출되었는지 사람이 이해하고 검증할 수 있게 만드는 차원은 설명가능성(Explainability)입니다.",
    },
    {
      id: "d4-t1-q3",
      type: "multi",
      prompt:
        "AWS 책임감 있는 AI 원칙을 생성형 AI 서비스에 적용하는 방안으로 올바른 것을 모두 고르십시오. (2개 선택)",
      options: [
        "파운데이션 모델은 학습 데이터만 최신이면 환각이 완전히 사라지므로 출처 인용이 불필요하다.",
        "사용자가 AI 생성 결과의 한계를 인지할 수 있도록 AI 사용 사실과 근거 출처를 투명하게 표시한다.",
        "학습 전 데이터셋의 집단 불균형을 점검하고, 배포 후에도 편향 드리프트를 주기적으로 모니터링한다.",
        "고위험 의사결정은 AI가 단독으로 최종 승인하도록 설정해 사람의 개입을 완전히 배제한다.",
      ],
      answerIndices: [1, 2],
      explanation:
        "투명성을 위해 AI 생성 여부와 출처를 고지해야 하며(B), 공정성 유지를 위해 학습 전후 데이터 불균형과 운영 중 편향 드리프트를 지속 점검해야 합니다(C). 확률 기반 FM은 최신 데이터라도 환각이 가능하며(A 오답), 고위험 결정에는 인간 검토와 제어가능성이 필요합니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "투명성(Transparency)과 설명가능성(Explainability)을 혼동함",
      reason: "두 용어 모두 '정보를 공개해 이해를 돕는다'는 맥락이라 경계를 놓치기 쉽습니다.",
      fix: "투명성은 'AI 사용 고지·데이터/목적/한계 문서화(Model Card)'에 가깝고, 설명가능성은 '특정 예측에 어떤 피처가 기여했는지(SHAP) 해석'에 초점을 둡니다.",
    },
    {
      trap: "공정성 문제(Bias)를 모델 알고리즘 교체만으로 해결하려 함",
      reason: "더 복잡한 신경망을 쓰면 차별이 사라질 것이라 오해합니다.",
      fix: "편향의 대부분은 불균형하거나 차별적인 학습 데이터에서 나오므로 데이터 수집·라벨링 감사와 전후 편향 지표 측정이 우선입니다.",
    },
    {
      trap: "프라이버시(Privacy)와 안전성(Safety)을 구분하지 못함",
      reason: "둘 다 부정적 사고를 막는다는 공통점 때문에 보기에서 뒤바꿔 고르기 쉽습니다.",
      fix: "프라이버시는 'PII·기밀 데이터 보호', 안전성은 '혐오·폭력·자해 같은 유해 출력과 오작동 피해 방지'로 구분하세요.",
    },
  ],
  studyChecklist: [
    "AWS 책임감 있는 AI 8대 차원의 이름과 핵심 역할을 실제 사례와 1대1로 연결할 수 있다.",
    "환각, 유해 콘텐츠, 탈옥, IP/저작권, 데이터 유출 등 GenAI 고유 리스크의 원인을 설명할 수 있다.",
    "표본 편향·역사적 편향·운영 드리프트의 발생 지점과 예방 조치를 구분할 수 있다.",
    "자동화 과신(Overreliance)이 무엇이며 출처 인용 및 인간 검토로 어떻게 완화하는지 말할 수 있다.",
    "투명성(AI 고지·문서화)과 설명가능성(예측 기여도 해석)의 시험 출제 포인트를 구별할 수 있다.",
  ],
  officialDocs: [
    {
      label: "Responsible AI at AWS",
      url: "https://aws.amazon.com/ai/responsible-ai/",
    },
    {
      label: "Responsible Use of Foundation Models — AWS Whitepaper",
      url: "https://docs.aws.amazon.com/whitepapers/latest/responsible-use-of-foundation-models/responsible-use-of-foundation-models.html",
    },
    {
      label: "AWS AI Service Cards",
      url: "https://docs.aws.amazon.com/ai/responsible-ai/service-cards/overview.html",
    },
    {
      label: "AWS Certified AI Practitioner (AIF-C01) Exam Guide",
      url: "https://docs.aws.amazon.com/aws-certification/latest/examguides/ai-practitioner-01.html",
    },
  ],
};
