import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d3-agentic-ai-and-fm-evaluation",
  domainId: "d3-fm-applications",
  title: "Bedrock Agents 워크플로와 FM 평가 지표 (ROUGE · BLEU · BERTScore)",
  subtitle:
    "ReAct 추론 루프로 `Action Group`·`Lambda`·`Knowledge Base`를 조율하는 에이전트 구조와 자동 지표·`LLM-as-a-Judge`·인간 평가 기반 FM 검증",
  updatedAt: "2026-12-23",
  estimatedMinutes: 11,
  summaryPoints: [
    {
      label: "에이전트 오케스트레이션",
      text: "`Amazon Bedrock Agents`는 FM이 사용자 요청을 스스로 분해하고, `Knowledge Base` 검색과 `Action Group(Lambda)` API 실행을 반복해 다단계 과업을 완료합니다.",
    },
    {
      label: "자동 평가 지표",
      text: "요약 재현율 중심의 `ROUGE`, 번역 정밀도 중심의 `BLEU`, 임베딩 의미 유사도 기반의 `BERTScore`는 대규모 모델 후보를 빠르고 일관되게 정량 비교할 때 씁니다.",
    },
    {
      label: "종합 FM 평가",
      text: "`Amazon Bedrock Model Evaluation`은 자동 지표, AI 모델이 채점하는 `LLM-as-a-Judge`, 그리고 안전성·브랜드 톤·뉘앙스를 검증하는 인간 평가를 목적에 맞게 조합합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "bedrock-agents-orchestration",
      term: "`Amazon Bedrock Agents` 구성요소와 `ReAct` 실행 루프",
      englishTerm: "ReAct (Reasoning + Acting) · Action Groups · Knowledge Bases",
      oneLineDef:
        "`Bedrock Agents`는 FM이 단순 텍스트 답변을 넘어 외부 API 호출과 지식 검색을 스스로 계획·실행해 비즈니스 작업을 완수하도록 조율하는 완전 관리형 오케스트레이터입니다.",
      whyItExists:
        "일반 챗봇은 '항공편 예약 취소해 줘'라고 물으면 절차만 안내할 뿐 실제 시스템을 변경하지 못합니다. 에이전트는 추론(Reasoning)과 행동(Acting)을 번갈아 수행하며 실제 업무를 끝까지 처리합니다.",
      howItWorks: [
        "지시문과 요청 해석 (Pre-processing & Instructions): 사용자 입력의 안전성과 의도를 파악한 뒤 에이전트 지시문과 사용 가능한 도구 목록을 FM에 전달합니다.",
        "ReAct 오케스트레이션 루프: FM이 목표 달성에 필요한 다음 행동을 추론하고, `Knowledge Base` 조회나 `Action Group` 호출을 요청합니다.",
        "Action Group 실행 (OpenAPI + AWS Lambda): OpenAPI 스키마로 정의된 파라미터를 채워 `Lambda` 함수를 실행하고, 반환 결과를 관찰(Observation)해 다음 단계로 넘깁니다.",
        "최종 응답 및 Trace 기록: 모든 하위 작업이 끝나면 최종 답변을 정리하고, 각 추론·도구 호출 단계를 `Trace` 로그로 남겨 디버깅과 감사를 지원합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Instructions (에이전트 지시문)",
          role: "에이전트의 역할, 목표, 도구 선택 기준과 응답 규칙을 자연어로 정의합니다.",
          example: "주문 조회 후 환불 규정을 확인해 7일 이내 건만 환불 API를 호출하세요.",
        },
        {
          name: "Action Groups (OpenAPI + Lambda)",
          role: "에이전트가 호출할 수 있는 외부 API 명세와 실제 비즈니스 로직(`AWS Lambda`)을 연결합니다.",
          example: "createRefund, getOrderStatus 엔드포인트 정의 및 실행",
        },
        {
          name: "Knowledge Bases 연동",
          role: "에이전트가 API를 실행하기 전 사내 정책이나 매뉴얼을 RAG로 먼저 조회할 수 있게 합니다.",
          example: "환불 예외 조건 문서를 Knowledge Base에서 검색 후 판단",
        },
        {
          name: "Session Attributes & Memory",
          role: "대화 세션 동안 사용자 ID나 이전 대화 맥락을 유지해 연속적인 다단계 업무를 처리합니다.",
          example: "사용자 인증 컨텍스트와 과거 대화 요약 메모리 유지",
        },
        {
          name: "Trace 및 Guardrails 통합",
          role: "FM의 중간 사고 과정(Rationale)과 도구 호출 입출력을 추적하고, 부적절한 동작을 Guardrails로 차단합니다.",
          example: "운영 환경 배포 전 Trace로 잘못된 파라미터 추론 디버깅",
        },
      ],
      mentalModel:
        "일반 RAG 챗봇이 **질문에 답만 적어주는 상담원**이라면, `Bedrock Agents`는 **매뉴얼(Knowledge Base)을 확인한 뒤 사내 전산망 버튼(Action Group Lambda)을 직접 눌러 환불 처리까지 완료하고 영수증을 건네는 실무 담당자**입니다.",
    },
    {
      id: "automated-fm-metrics",
      term: "FM 자동 평가 지표 (`ROUGE` · `BLEU` · `BERTScore` · `Perplexity`)",
      englishTerm: "Reference-based & Intrinsic Evaluation Metrics",
      oneLineDef:
        "자동 평가 지표는 사람이 일일이 읽지 않고도 모델의 요약, 번역, 의미 유사도, 언어 예측 확신도를 빠르게 수치화해 비교합니다.",
      whyItExists:
        "프롬프트나 모델을 바꿀 때마다 수천 건의 출력을 사람이 직접 채점하면 시간과 비용이 너무 큽니다. 지표마다 측정하는 측면이 달라 작업에 맞는 지표를 골라야 합니다.",
      howItWorks: [
        "ROUGE (요약 중심): 모델 생성 문장과 정답 요약 사이에 겹치는 단어·문구(n-gram) 비율을 재현율(Recall) 중심으로 측정합니다.",
        "BLEU (번역 중심): 기계 번역 문장의 단어·구절이 참조 번역에 얼마나 정확히 포함되는지 정밀도(Precision) 중심으로 평가합니다.",
        "BERTScore (의미 유사도): 단순 철자 일치가 아니라 사전학습 임베딩 벡터 간 코사인 유사도를 계산해 동의어와 의역(Paraphrase)까지 반영합니다.",
        "Perplexity (언어 모델 혼란도): 모델이 다음 토큰을 얼마나 확신 있게 예측하는지 나타내며, 낮을수록 텍스트 분포를 잘 학습했음을 뜻합니다.",
      ],
      comparison: {
        title: "FM 주요 자동 평가 지표 비교",
        headers: ["지표", "측정 원리 및 특성", "주요 용도 및 한계 (시험 키워드)"],
        rows: [
          [
            "`ROUGE` (`ROUGE-1/2/L`)",
            "정답 대비 생성문이 얼마나 핵심 단어를 빠짐없이 담았는지(재현율 중심)",
            "텍스트 요약 평가 — 동의어·문맥 의미 변화 반영 미흡",
          ],
          [
            "`BLEU`",
            "생성된 n-gram이 정답 문장에 얼마나 정확히 일치하는지(정밀도 중심)",
            "기계 번역 평가 — 어순 변형이나 의역에 낮은 점수 가능",
          ],
          [
            "`BERTScore`",
            "임베딩 벡터 기반 문맥·의미 유사도 계산",
            "동의어·의역이 많은 Q&A·요약 의미 평가 — n-gram 한계 보완",
          ],
          [
            "`Perplexity`",
            "테스트 말뭉치에 대한 다음 토큰 예측 불확실성 (낮을수록 우수)",
            "사전학습·CPT 언어 유창성 점검 — 사실 정확도나 유해성은 못 잡음",
          ],
        ],
      },
      mentalModel:
        "`ROUGE`는 **핵심 키워드를 얼마나 빠뜨리지 않았나(요약 체크)**, `BLEU`는 **번역한 단어가 모범 답안과 얼마나 정확히 겹치나(번역 체크)**, `BERTScore`는 **단어는 달라도 뜻이 통하는가(의미 체크)**를 봅니다.",
    },
    {
      id: "bedrock-model-evaluation-modes",
      term: "`Amazon Bedrock Model Evaluation` 3가지 평가 방식",
      englishTerm: "Automatic · LLM-as-a-Judge · Human Evaluation",
      oneLineDef:
        "`Amazon Bedrock`은 비용과 정확도의 균형을 맞추기 위해 프로그래밍 자동 평가, AI 판사(`LLM-as-a-Judge`), 인간 평가(`Human Evaluation`) 워크플로를 모두 제공합니다.",
      whyItExists:
        "n-gram 지표는 말투나 환각, 브랜드 적합성을 판단하지 못하고, 인간 평가는 모든 후보에 매번 쓰기엔 비싸고 느립니다. 단계에 따라 평가 주체를 나눠야 합니다.",
      howItWorks: [
        "자동 평가 (Automatic Evaluation): 내장 데이터셋이나 커스텀 프롬프트로 정확도, 견고성, 독성 점수를 알고리즘 기반으로 빠르게 산출합니다.",
        "LLM-as-a-Judge (모델 기반 평가): 별도의 고성능 심사 모델(Judge FM)이 정확성, 충실성, 지시 준수, 완전성 기준에 따라 응답을 채점하고 근거 설명을 생성합니다.",
        "인간 평가 (Human Evaluation): 사내 전문가나 리뷰 팀이 유창성, 도메인 안전성, 브랜드 어조, 뉘앙스를 직접 비교 평가합니다.",
      ],
      comparison: {
        title: "Amazon Bedrock Model Evaluation 방식 비교",
        headers: ["평가 방식", "속도 · 비용 및 특징", "권장 시나리오 (시험 키워드)"],
        rows: [
          [
            "자동 평가 (`Programmatic`)",
            "가장 빠르고 저렴함, 일관된 대규모 회귀 테스트",
            "초기 모델 후보 필터링, `ROUGE`/`BLEU`/독성 수치 비교",
          ],
          [
            "`LLM-as-a-Judge`",
            "인간보다 빠르고 저렴하면서도 의미·근거·어조 채점 가능",
            "대규모 RAG 품질 평가, 개방형 답변의 준실시간 심사",
          ],
          [
            "인간 평가 (`Human Evaluation`)",
            "가장 느리고 비용이 높지만 최고의 판단 신뢰도 제공",
            "의료·법률 정확성 검증, 브랜드 톤·윤리·미묘한 뉘앙스 최종 검수",
          ],
        ],
      },
      mentalModel:
        "자동 평가는 **OMR 객관식 채점기**, `LLM-as-a-Judge`는 **채점 기준표를 들고 에세이를 1차 채점하는 조교**, 인간 평가는 **최종 합격 여부를 결정하는 면접관과 도메인 전문가**입니다.",
    },
    {
      id: "rag-and-agent-eval-dimensions",
      term: "RAG · 에이전트 특화 품질 지표 (`Faithfulness` · `Relevance`)",
      englishTerm: "RAG Evaluation & Trajectory Accuracy",
      oneLineDef:
        "RAG와 에이전트 시스템은 모델의 문장력뿐 아니라 검색된 문맥의 관련성, 근거 충실성, 올바른 도구 호출 여부를 함께 평가해야 합니다.",
      whyItExists:
        "모델이 아무리 유창하게 답해도 엉뚱한 문서를 검색했거나(`Context Relevance` 낮음) 검색한 문서에 없는 말을 지어냈다면(`Faithfulness` 낮음) 프로덕션에서 신뢰할 수 없습니다.",
      howItWorks: [
        "문맥 관련성 (Context Relevance): 검색 단계가 질문에 답하는 데 실제로 필요한 청크만 정확히 가져왔는지 평가합니다.",
        "근거 충실성 (Faithfulness / Groundedness): 생성된 답변이 외부 환각 없이 검색된 문맥 사실에만 충실히 기반했는지 확인합니다.",
        "답변 정확성 및 관련성 (Correctness & Answer Relevance): 최종 답변이 사용자의 원래 질문 의도를 빠짐없이 정확하게 해결했는지 측정합니다.",
        "도구 호출 정확도 (Tool Use Accuracy): 에이전트가 상황에 맞는 `Action Group`을 고르고 올바른 API 파라미터를 전달했는지 검증합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Context Relevance (문맥 관련성)",
          role: "RAG 검색기가 질문과 무관한 잡음 없이 핵심 청크를 잘 찾아왔는지 평가합니다.",
          example: "검색 Precision/Recall 점검으로 청킹 크기 및 하이브리드 검색 튜닝",
        },
        {
          name: "Faithfulness (근거 충실성)",
          role: "최종 답변이 검색된 참조 문맥에서 벗어난 추측이나 환각을 포함하지 않는지 검증합니다.",
          example: "Bedrock Knowledge Base & Guardrails Contextual Grounding 연계",
        },
        {
          name: "Answer Relevance (답변 관련성)",
          role: "문맥에 충실하더라도 사용자 질문의 핵심 요점에 맞게 답했는지 판단합니다.",
          example: "환불 기한을 물었는데 일반 가입 절차만 답하는 오류 탐지",
        },
        {
          name: "에이전트 도구 호출 정확도",
          role: "에이전트가 의도된 `Action Group` 함수와 필수 스키마 인자를 정확히 선택했는지 확인합니다.",
          example: "주문 취소 요청에 조회 API만 호출하고 종료하는 실패 패턴 점검",
        },
      ],
      mentalModel:
        "RAG 평가에서 `Context Relevance`는 **도서관에서 알맞은 책을 뽑아왔는가**, `Faithfulness`는 **그 책에 적힌 내용만 왜곡 없이 옮겼는가**, `Answer Relevance`는 **그래서 손님이 물어본 질문에 딱 맞는 답을 줬는가**를 따지는 세 가지 관문입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  U["사용자 복합 요청<br/>조회 및 실행 필요"] --> AG["Bedrock Agents<br/>ReAct 추론 루프"]
  AG -->|"문서 조회"| KB["Knowledge Base<br/>RAG 사내 정책"]
  AG -->|"API 실행"| ACT["Action Group<br/>OpenAPI · Lambda"]
  KB --> AG
  ACT --> AG
  AG --> OUT["실행 결과 응답<br/>Trace 로그 생성"]
  OUT --> EV["Bedrock Model Evaluation<br/>ROUGE · Judge · 인간 평가"]
  class U,AG accent
  class EV warn`,
  diagramCaption:
    "Bedrock Agents는 ReAct 루프 안에서 Knowledge Base 검색과 Lambda 기반 Action Group 실행을 조율해 복합 업무를 완료하며, 생성 결과와 RAG 충실성은 자동 지표, LLM-as-a-Judge, 인간 평가로 검증합니다.",
  decisionMatrix: [
    {
      scenario: "고객이 챗봇으로 주문 상태를 조회하고 조건에 맞으면 실제 DB 환불 API까지 자동으로 실행하게 하고 싶다.",
      choice: "`Amazon Bedrock Agents` + `Action Group` (`AWS Lambda`)",
      why: "FM의 ReAct 추론으로 사용자의 복합 요청을 단계별로 분해하고 OpenAPI 스키마와 Lambda를 통해 실제 백엔드 작업을 수행할 수 있습니다.",
      distractor: "단독 `RAG`(`Knowledge Bases`)는 문서를 검색해 설명만 할 뿐 외부 API 호출이나 상태 변경 트랜잭션을 실행하지 못합니다.",
    },
    {
      scenario: "뉴스 기사 요약 모델 여러 개의 성능을 참조 정답 요약본과 비교해 빠르고 정량적으로 평가하고 싶다.",
      choice: "`ROUGE` 지표 (`ROUGE-1` · `ROUGE-2` · `ROUGE-L`)",
      why: "`ROUGE`는 참조 요약의 핵심 단어·구절을 생성 요약이 얼마나 빠짐없이 재현했는지(Recall 중심) 측정하는 요약 표준 지표입니다.",
      distractor: "`BLEU`는 주로 기계 번역의 정밀도 평가에 쓰이며, 요약의 핵심 정보 재현율 측정에는 `ROUGE`가 표준입니다.",
    },
    {
      scenario: "생성 답변이 참조 문장과 단어 철자는 다르지만 의미상 동일한 동의어·의역인지 자동으로 채점하고 싶다.",
      choice: "`BERTScore` (또는 `LLM-as-a-Judge`)",
      why: "`BERTScore`는 문맥 임베딩 벡터의 유사도를 계산하므로 철자가 다른 동의어와 의역의 의미적 일치를 포착할 수 있습니다.",
      distractor: "`BLEU`나 `ROUGE`는 표면적인 n-gram 단어 일치에 의존하므로 동의어로 바꿔 쓰면 점수가 낮게 나옵니다.",
    },
    {
      scenario: "금융·의료 상담 챗봇의 미묘한 어조, 규정 해석의 타당성, 윤리적 안전성을 출시 전에 최종 검수해야 한다.",
      choice: "인간 평가 (`Amazon Bedrock Human Evaluation`)",
      why: "미묘한 맥락 뉘앙스, 도메인 전문성, 브랜드 톤과 안전성 판단은 도메인 전문가의 직접 리뷰가 가장 신뢰도가 높습니다.",
      distractor: "단순 자동 지표(`ROUGE`, `Perplexity`)만으로는 뉘앙스나 도메인 규정 적합성을 충분히 보장할 수 없습니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d3-agent-q1",
      type: "single",
      prompt:
        "한 여행사가 고객이 채팅으로 항공편 변경 가능 여부를 정책 문서에서 확인한 뒤, 조건에 맞으면 즉시 예약 변경 API까지 호출해 완료해 주는 AI 비서를 구축하려 합니다. 가장 적은 관리형 코드로 이 워크플로를 구현할 수 있는 AWS 구성은 무엇입니까?",
      options: [
        "`Amazon Bedrock Agents`에 정책용 `Knowledge Base`와 예약 변경용 `Action Group(Lambda)`을 연결한다.",
        "`Amazon Kendra` 검색 인덱스만 생성해 API 실행 없이 문서 링크만 반환한다.",
        "`Batch Inference`로 매일 밤 고객 채팅 로그를 요약해 S3에 저장한다.",
        "`Provisioned Throughput`만 구매하면 FM이 외부 예약 DB를 별도 코드 없이 직접 수정한다.",
      ],
      answerIndices: [0],
      explanation:
        "`Amazon Bedrock Agents`는 `Knowledge Base`를 통한 정책 조회와 OpenAPI 스키마·`AWS Lambda` 기반의 `Action Group` 호출을 `ReAct` 추론으로 자동 조율합니다.",
    },
    {
      id: "d3-agent-q2",
      type: "single",
      prompt:
        "연구팀이 사내 고객 문의 자동 요약 모델을 평가할 때, 생성된 요약문이 정답 요약과 표현 단어는 조금 다르더라도 핵심 의미가 같으면 높은 점수를 주고자 합니다. n-gram 표면 일치 대신 의미적 유사도를 측정하는 가장 적합한 지표는 무엇입니까?",
      options: [
        "`BLEU`",
        "`BERTScore`",
        "`Perplexity`",
        "`ROUGE-1`",
      ],
      answerIndices: [1],
      explanation:
        "`BERTScore`는 사전학습 언어 모델의 문맥 임베딩 간 코사인 유사도를 계산해 동의어나 의역 표현의 의미 유사도를 포착합니다. `BLEU`와 `ROUGE`는 n-gram 철자 일치에 의존하며, `Perplexity`는 언어 모델의 다음 토큰 예측 확신도 지표입니다.",
    },
    {
      id: "d3-agent-q3",
      type: "multi",
      prompt:
        "`Amazon Bedrock Model Evaluation`과 평가 지표 활용에 대한 올바른 설명을 모두 고르십시오. (2개 선택)",
      options: [
        "`ROUGE`는 주로 텍스트 요약에서 참조 정답의 핵심 단어 재현율을 평가할 때 사용하고, `BLEU`는 주로 기계 번역 평가에 사용한다.",
        "`LLM-as-a-Judge` 방식은 고성능 심사 모델을 이용해 개방형 답변의 충실성·관련성·지시 준수 여부를 대규모로 평가한다.",
        "`Perplexity`가 낮을수록 모델이 사실 검증을 완벽히 마쳤으며 환각이 전혀 없음을 보장한다.",
        "`Bedrock Agents`를 사용하면 검색 문맥 관련성이나 도구 호출 정확도는 평가할 필요가 없다.",
      ],
      answerIndices: [0, 1],
      explanation:
        "`ROUGE`는 요약, `BLEU`는 번역 평가의 대표 지표이며(A), `LLM-as-a-Judge`는 인간 평가 대비 빠르고 저렴하게 의미·충실성·지시 준수를 채점할 수 있습니다(B). `Perplexity`는 다음 토큰 예측의 통계적 유창성일 뿐 사실 정확도를 보장하지 않으며(C 오답), RAG·에이전트도 문맥 관련성, 충실성, 도구 호출 정확도 검증이 필수입니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "`ROUGE`와 `BLEU`의 주 용도(요약 vs 번역)와 지표 성격을 거꾸로 외움",
      reason: "두 지표 모두 n-gram 기반이라 이름만 보고 혼동하기 쉽습니다.",
      fix: "**R**OUGE는 **R**ecall(재현율) 중심의 **요약** 평가, **BLEU**는 Precision(정밀도) 중심의 **번역** 평가로 기억하세요.",
    },
    {
      trap: "`Bedrock Agents`가 별도의 API 정의나 Lambda 없이도 외부 사내 시스템을 알아서 조작한다고 착각함",
      reason: "에이전트의 자율 추론 기능과 실제 시스템 실행 인터페이스를 혼동합니다.",
      fix: "에이전트가 실제 외부 API나 DB를 호출하려면 반드시 OpenAPI 스키마와 `AWS Lambda`로 구성된 `Action Group`을 연결해야 합니다.",
    },
    {
      trap: "`Perplexity` 수치가 낮으면 환각도 없고 도메인 사실도 정확하다고 오해함",
      reason: "수치가 낮을수록 좋은 지표라는 점만 외워 언어적 유창성과 사실성을 동일시합니다.",
      fix: "`Perplexity`는 문장이 통계적으로 자연스러운지 볼 뿐 사실 여부를 검증하지 못하므로, 사실 검증은 `RAG` 충실성(`Faithfulness`)이나 인간/Judge 평가로 확인해야 합니다.",
    },
  ],
  studyChecklist: [
    "`Amazon Bedrock Agents`가 `ReAct` 루프로 `Action Group(Lambda)`과 `Knowledge Base`를 오케스트레이션하는 흐름을 설명할 수 있다.",
    "`ROUGE`, `BLEU`, `BERTScore`, `Perplexity` 각각의 원리와 적합한 과업을 구분할 수 있다.",
    "`Amazon Bedrock Model Evaluation`의 자동 평가, `LLM-as-a-Judge`, 인간 평가 선택 기준을 제시할 수 있다.",
    "RAG·에이전트 평가에서 `Context Relevance`, `Faithfulness`, 도구 호출 정확도가 왜 필요한지 이해한다.",
    "`Trace` 로그와 `Guardrails`를 통해 에이전트 동작을 디버깅하고 통제하는 방법을 알고 있다.",
  ],
  officialDocs: [
    {
      label: "Automate Tasks in Your Application Using AI Agents — Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html",
    },
    {
      label: "Create Action Groups for Bedrock Agents",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/agents-action-create.html",
    },
    {
      label: "Evaluate the Performance of Amazon Bedrock Resources (Model Evaluation)",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html",
    },
    {
      label: "Evaluate Knowledge Bases (RAG Evaluation) in Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html",
    },
  ],
};
