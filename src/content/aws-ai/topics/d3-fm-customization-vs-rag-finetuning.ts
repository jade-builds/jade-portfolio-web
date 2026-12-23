import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d3-fm-customization-vs-rag-finetuning",
  domainId: "d3-fm-applications",
  title: "프롬프트 vs RAG vs 파인튜닝 vs 지속 사전학습 의사결정",
  subtitle:
    "프롬프트 엔지니어링 · `RAG` · 지도 파인튜닝(`SFT`) · 지속 사전학습(`CPT`) · `RLHF` · 지식 증류(`Distillation`)의 비용·데이터·운영 선택 기준",
  updatedAt: "2026-12-23",
  estimatedMinutes: 11,
  summaryPoints: [
    {
      label: "단계적 확장",
      text: "가장 저렴하고 빠른 `프롬프트 엔지니어링`에서 시작해, 실시간·변동 사내 사실 주입이 필요하면 `RAG`, 모델의 말투·출력 형식·작업 행동을 바꾸려면 `Fine-tuning`으로 올라갑니다.",
    },
    {
      label: "사전학습 vs 정렬",
      text: "대량의 비라벨 도메인 문서로 어휘와 배경지식을 확장할 때는 `Continued Pre-training(CPT)`, 라벨 쌍으로 작업을 가르칠 때는 `Fine-tuning`, 인간 선호와 안전에 맞출 때는 `RLHF`를 씁니다.",
    },
    {
      label: "지식 증류",
      text: "`Model Distillation`은 대형 교사 모델의 응답 능력을 소형 학생 모델로 이전해 추론 지연과 비용을 크게 낮추는 경량화 기법입니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "customization-decision-ladder",
      term: "커스터마이징 4단계 의사결정 사다리 (`Prompt` → `RAG` → `Fine-tuning` → `CPT`)",
      englishTerm: "FM Customization Spectrum",
      oneLineDef:
        "AWS는 비용과 복잡도가 낮은 기법부터 순차 적용해 요구 품질을 검증한 뒤 꼭 필요할 때만 모델 가중치를 수정하는 단계적 접근을 권장합니다.",
      whyItExists:
        "처음부터 파인튜닝이나 지속 사전학습을 진행하면 고품질 데이터 준비, 학습 GPU 비용, `Provisioned Throughput` 호스팅 비용이 급증하며 최신 사실 반영에도 불리합니다.",
      howItWorks: [
        "1단계 프롬프트 엔지니어링: 모델 가중치를 건드리지 않고 지시문·Few-shot·CoT만으로 목표 정확도가 나오는지 먼저 검증합니다.",
        "2단계 RAG (검색 증강 생성): 매일 바뀌는 사내 문서, 제품 재고, 근거 출처 인용이 필요할 때 외부 검색 문맥을 주입합니다.",
        "3단계 지도 파인튜닝 (Fine-tuning): 소수의 라벨된 입력-출력 쌍으로 브랜드 어조, 특정 JSON 포맷, 도메인 특화 분류 행동을 내재화합니다.",
        "4단계 지속 사전학습 (Continued Pre-training): 일반 모델이 전혀 모르는 방대한 전문 분야(의료·반도체·법률 등) 비라벨 말뭉치를 추가 학습해 언어 이해력을 높입니다.",
      ],
      comparison: {
        title: "FM 커스터마이징 기법별 비용·데이터·적합 대상 비교",
        headers: ["기법", "필요 데이터 및 운영 부담", "해결하는 문제 (시험 키워드)"],
        rows: [
          [
            "프롬프트 엔지니어링",
            "데이터셋 불필요 (예시 몇 개), 최저 비용·즉시 반복",
            "지시 명확화, 간단한 형식 맞추기, 초기 PoC",
          ],
          [
            "`RAG`",
            "원천 문서 + 벡터 DB(`S3` 동기화), 재학습 불필요",
            "최신·변동 사실 반영, 환각 감소, 출처 인용 제공",
          ],
          [
            "지도 파인튜닝 (`Fine-tuning`)",
            "라벨된 프롬프트-응답(JSONL) 쌍 수백~수만 건, 학습·전용 호스팅 필요",
            "특정 문체·어조, 엄격한 출력 형식, 좁은 도메인 과업 성능 향상",
          ],
          [
            "지속 사전학습 (`CPT`)",
            "라벨 없는 대량의 도메인 텍스트 코퍼스, 최고 학습 비용",
            "희귀 전문 용어·복잡한 산업 도메인 지식 내재화",
          ],
        ],
      },
      mentalModel:
        "프롬프트는 **작업 지시서 고쳐 쓰기**, `RAG`는 **업무 매뉴얼 책상 위에 두기**, 파인튜닝은 **신입사원에게 모범 답안집을 훈련시켜 말투와 양식을 몸에 배게 하기**, `CPT`는 **전공 서적 수천 권을 통독시켜 해당 업계 언어를 익히게 하기**입니다.",
    },
    {
      id: "finetuning-cpt-rlhf-details",
      term: "가중치 조정 기법 구분 (`Fine-tuning` · `CPT` · `RLHF` · `PEFT/LoRA`)",
      englishTerm: "SFT vs Continued Pre-training vs RLHF vs PEFT",
      oneLineDef:
        "모델 가중치를 업데이트하는 기법들은 사용하는 데이터 형태(라벨 유무·선호 비교)와 변경하는 파라미터 범위에 따라 명확히 구별됩니다.",
      whyItExists:
        "시험에서는 '라벨이 없는 대량 문서', '입력-출력 쌍 데이터', '사람의 선호 순위 피드백', '메모리와 학습 비용 절감'이라는 힌트에 따라 정확한 학습 기법을 골라야 합니다.",
      howItWorks: [
        "지도 파인튜닝 (Instruction / Supervised Fine-tuning): `prompt`와 `completion`이 짝지어진 라벨 데이터셋으로 특정 지시 이행 능력을 학습시킵니다.",
        "지속 사전학습 (Continued Pre-training): 정답 라벨 없는 원시 도메인 문서로 다음 토큰 예측을 이어가 도메인 어휘와 문맥을 익힙니다.",
        "인간 피드백 강화학습 (RLHF): 여러 모델 응답 중 사람이 더 선호하고 안전한 답을 고른 보상 모델(Reward Model)로 모델 정책을 정렬합니다.",
        "매개변수 효율적 파인튜닝 (PEFT / LoRA): 전체 가중치를 동결하고 소수의 저랭크 어댑터 행렬만 학습해 GPU 메모리와 학습 비용을 대폭 줄입니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Supervised Fine-tuning (SFT)",
          role: "라벨링된 입력-출력 쌍을 사용해 특정 과업(요약 스타일·분류·포맷)에 맞게 가중치를 미세 조정합니다.",
          example: "Bedrock에 prompt-completion JSONL 데이터셋 업로드 후 파인튜닝",
        },
        {
          name: "Continued Pre-training (CPT)",
          role: "라벨 없는 대량의 비정형 도메인 문서로 추가 사전학습을 수행해 산업 특화 이해력을 높입니다.",
          example: "반도체 공정 논문·매뉴얼 수백만 건으로 도메인 언어 적응",
        },
        {
          name: "RLHF (인간 피드백 강화학습)",
          role: "사람의 선호도 평가를 보상 신호로 삼아 모델이 더 유용하고 무해하며 정직한 응답을 선호하도록 정렬합니다.",
          example: "두 후보 응답 중 안전하고 자연스러운 답변 선택 데이터로 정렬 학습",
        },
        {
          name: "PEFT / LoRA",
          role: "전체 파라미터 중 극히 일부 어댑터 가중치만 업데이트해 풀 파인튜닝 대비 메모리와 학습 시간을 절약합니다.",
          example: "SageMaker JumpStart에서 LoRA 어댑터 기반 저비용 파인튜닝 수행",
        },
      ],
      mentalModel:
        "`SFT`가 **문제와 모범 답안을 외우는 과외**, `CPT`가 **원서를 다독하는 어학 연수**, `RLHF`가 **예의와 취향을 교정해 주는 매너 코칭**, `LoRA`가 **본체 엔진은 그대로 두고 튜닝 칩만 갈아 끼우는 경량 개조**입니다.",
    },
    {
      id: "model-distillation",
      term: "지식 증류 (`Model Distillation`)를 통한 경량화",
      englishTerm: "Teacher-Student Knowledge Distillation",
      oneLineDef:
        "`Model Distillation`은 크고 비싼 교사 모델(Teacher)이 생성한 고품질 추론 데이터를 이용해 작고 빠른 학생 모델(Student)을 훈련시키는 기술입니다.",
      whyItExists:
        "프로토타입은 최상위 대형 모델로 잘 동작하지만, 프로덕션 트래픽이 늘어나면 대형 모델의 추론 비용과 응답 지연이 감당되지 않는 경우가 많습니다.",
      howItWorks: [
        "교사 모델 선정 (Teacher): 복잡한 추론과 높은 정확도를 보이는 대형 파운데이션 모델을 교사로 지정합니다.",
        "합성 응답 생성 (Synthetic Data): 실제 프로덕션 프롬프트나 시드 데이터를 교사 모델에 입력해 고품질 답변과 추론 근거를 생성합니다.",
        "학생 모델 파인튜닝 (Student): 생성된 입출력 쌍으로 소형·저지연 학생 모델을 파인튜닝해 교사의 핵심 역량을 전수합니다.",
        "프로덕션 배포: 학생 모델은 교사 모델에 근접한 품질을 유지하면서도 토큰 비용과 응답 지연을 크게 낮춥니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Teacher Model (교사 모델)",
          role: "높은 정확도와 추론력을 갖춘 대형 모델로, 학생 모델을 가르칠 고품질 합성 데이터를 생성합니다.",
          example: "고성능 대형 FM으로 도메인 Q&A 모범 데이터셋 생성",
        },
        {
          name: "Student Model (학생 모델)",
          role: "파라미터가 작고 추론 속도가 빠른 경량 모델로, 증류 학습 후 실제 서비스 트래픽을 처리합니다.",
          example: "Micro/Lite 계열 경량 모델에 특정 업무 능력 이식",
        },
        {
          name: "합성 데이터 보강 (Data Synthesis)",
          role: "라벨이 부족한 환경에서도 교사 모델 출력으로 학습 데이터를 자동 확장해 학생 모델 성능을 끌어올립니다.",
          example: "Bedrock Model Distillation이 프롬프트 기반으로 학습 쌍 생성",
        },
        {
          name: "품질-비용 최적화 효과",
          role: "대형 모델 수준의 특화 정확도를 유지하면서 추론 지연 시간과 호출 비용을 수 배 절감합니다.",
          example: "실시간 고빈도 고객 상담 라우팅의 응답 시간 단축",
        },
      ],
      mentalModel:
        "`Model Distillation`은 **수석 셰프(Teacher)가 핵심 레시피와 노하우만 압축해 조수(Student)에게 전수한 뒤, 실제 홀 서빙 속도가 빠른 조수가 매장을 책임지게 하는 방식**입니다.",
    },
    {
      id: "rag-vs-finetuning-ops",
      term: "운영·호스팅·지식 최신성 관점의 `RAG` vs `Fine-tuning` 트레이드오프",
      englishTerm: "Freshness · Hosting · Cost Trade-offs",
      oneLineDef:
        "`RAG`는 실시간 데이터 동기화와 출처 인용에 강하고, `Fine-tuning`은 추가 프롬프트 토큰 없이 일관된 행동과 저지연 포맷을 보장하지만 재학습과 전용 호스팅 부담이 따릅니다.",
      whyItExists:
        "실무와 시험에서는 '문서가 매일 바뀐다'는 조건과 '프롬프트 예시를 줄여 추론 토큰을 아끼고 싶다'는 조건이 엇갈릴 때 어느 쪽을 택하거나 결합할지 판단해야 합니다.",
      howItWorks: [
        "지식 최신성 반영: `RAG`는 벡터 DB 문서만 교체하면 즉시 반영되지만, 파인튜닝은 데이터가 바뀔 때마다 재학습해야 합니다.",
        "프롬프트 길이와 추론 비용: `Fine-tuning`은 행동 규칙을 가중치에 내재화해 매 호출마다 긴 예시를 붙일 필요가 없습니다.",
        "호스팅과 최소 약정: `Bedrock`에서 커스텀 파인튜닝 모델은 `Provisioned Throughput`이 필요하지만, `RAG`는 `On-Demand` 기본 모델과 조합해 시작할 수 있습니다.",
        "하이브리드 결합: 모델의 말투와 JSON 형식은 `Fine-tuning`으로 잡고, 최신 사내 규정 조회는 `RAG`로 붙이는 결합 구성도 가능합니다.",
      ],
      comparison: {
        title: "운영 및 아키텍처 관점의 RAG vs 파인튜닝 vs 증류",
        headers: ["평가 항목", "`RAG`", "파인튜닝 / `Distillation`"],
        rows: [
          [
            "정보 갱신 속도",
            "문서 재인덱싱만으로 즉시 반영 (재학습 불필요)",
            "신규 지식 반영 시 학습 파이프라인 재실행 필요",
          ],
          [
            "출처 검증 · 감사",
            "참조한 `S3` 청크와 인용 URI(`Citations`) 제공 가능",
            "가중치 내부에 암기되므로 정확한 출처 경로 추적 불가",
          ],
          [
            "추론 호스팅 구조",
            "`On-Demand` 기본 FM과 즉시 연동 가능",
            "Bedrock 커스텀 모델은 `Provisioned Throughput` 호스팅 필요",
          ],
        ],
      },
      mentalModel:
        "**어제 바뀐 가격표**는 `RAG` 서류철만 갈아 끼우면 되지만, **우리 회사 특유의 보고서 문체**는 `Fine-tuning`으로 훈련해 두는 것이 깔끔합니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  REQ["커스터마이징 목표 분석"] --> Q1{"외부 · 최신 사실<br/>및 출처 필요?"}
  Q1 -->|"예"| RAG["RAG (Knowledge Bases)<br/>S3 문서 검색 주입"]
  Q1 -->|"아니오"| Q2{"특수 문체 · 포맷<br/>또는 경량화 필요?"}
  Q2 -->|"간단한 지시로 충분"| PR["프롬프트 엔지니어링<br/>Few-shot · CoT"]
  Q2 -->|"라벨 데이터 보유 · 스타일"| FT["지도 파인튜닝 (SFT)<br/>Provisioned Throughput"]
  Q2 -->|"대량 비라벨 전문 용어"| CPT["지속 사전학습 (CPT)<br/>도메인 코퍼스 학습"]
  Q2 -->|"대형 모델 성능 경량 이식"| DIS["Model Distillation<br/>교사 → 학생 모델"]
  class REQ accent
  class RAG,DIS warn`,
  diagramCaption:
    "요구사항이 최신 사실과 출처 인용이면 RAG를 선택하고, 그렇지 않다면 복잡도와 데이터 유무에 따라 프롬프트 엔지니어링, 지도 파인튜닝, 지속 사전학습, 또는 경량화를 위한 지식 증류로 분기합니다.",
  decisionMatrix: [
    {
      scenario: "매일 갱신되는 사내 제품 가격표와 반품 규정을 모델 재학습 없이 정확히 안내하고 싶다.",
      choice: "`RAG` (`Amazon Bedrock Knowledge Bases`)",
      why: "자주 변하는 사실 데이터는 외부 벡터 저장소에서 실시간 조회해 주입해야 재학습 비용 없이 최신성과 출처 인용을 보장할 수 있습니다.",
      distractor: "파인튜닝이나 `CPT`는 데이터가 바뀔 때마다 모델을 다시 학습하고 호스팅을 교체해야 합니다.",
    },
    {
      scenario: "고객 상담 데이터를 바탕으로 모델이 사내 특유의 정중한 어조와 고정 요약 양식을 따르게 만들고 싶다.",
      choice: "지도 파인튜닝 (`Supervised Fine-tuning`)",
      why: "프롬프트-응답 예시 쌍으로 스타일, 어조, 출력 스키마 준수 행동을 모델 가중치에 내재화하는 데 가장 적합합니다.",
      distractor: "`RAG`는 사실 문맥을 가져올 뿐 모델 자체의 문체와 기본 응답 행동을 깊게 교정하는 용도가 아닙니다.",
    },
    {
      scenario: "라벨링되지 않은 수백만 건의 법률·의학 원문 문서를 통해 모델이 전문 용어와 문맥을 자연스럽게 이해하게 하고 싶다.",
      choice: "지속 사전학습 (`Continued Pre-training`)",
      why: "정답 라벨이 없는 대량의 도메인 특화 비정형 코퍼스로 모델의 기초 언어 이해력을 확장하는 기법입니다.",
      distractor: "`SFT`는 질문-정답 형태의 라벨 쌍이 필요하므로 라벨 없는 대량 원문 말뭉치 학습과 맞지 않습니다.",
    },
    {
      scenario: "대형 교사 모델의 추론 정확도는 유지하면서 프로덕션의 토큰 비용과 응답 지연 시간을 크게 낮추고 싶다.",
      choice: "지식 증류 (`Amazon Bedrock Model Distillation`)",
      why: "고성능 교사 모델이 생성한 고품질 데이터로 소형 학생 모델을 학습시켜 경량·저지연 서빙을 달성합니다.",
      distractor: "`RLHF`는 비용 경량화보다 인간 선호도와 안전 정렬에 초점을 둔 기법입니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d3-cust-q1",
      type: "single",
      prompt:
        "한 바이오테크 연구소가 라벨링되지 않은 500만 건의 유전체학 논문 PDF와 실험 노트를 보유하고 있습니다. 범용 파운데이션 모델이 유전체학 전문 약어와 도메인 맥락을 깊이 이해하도록 적응시키려 할 때 가장 적합한 기법은 무엇입니까?",
      options: [
        "지속 사전학습 (`Continued Pre-training`)",
        "`Few-shot` 프롬프트 엔지니어링",
        "`RLHF` 기반 보상 모델 학습",
        "`Model Distillation`을 통한 학생 모델 축소",
      ],
      answerIndices: [0],
      explanation:
        "라벨링되지 않은 대규모 도메인 특화 텍스트 말뭉치를 사용해 모델의 전문 어휘와 배경지식을 확장할 때는 지속 사전학습(`Continued Pre-training`)이 정답입니다.",
    },
    {
      id: "d3-cust-q2",
      type: "single",
      prompt:
        "한 이커머스 팀이 대형 파운데이션 모델을 이용해 높은 정확도의 상품 속성 추출 파이프라인을 검증했으나, 실제 서비스 트래픽에 적용하기에는 추론 단가와 지연 시간이 너무 높습니다. 대형 모델의 품질을 소형 고속 모델로 이식하기 위해 가장 적합한 `Amazon Bedrock` 기능은 무엇입니까?",
      options: [
        "`Amazon Bedrock Model Distillation`",
        "`Amazon Bedrock Knowledge Bases` 청킹 크기 확대",
        "`Continued Pre-training`을 통한 더 큰 모델 학습",
        "`Temperature`를 `0.9`로 올려 응답 속도 개선",
      ],
      answerIndices: [0],
      explanation:
        "`Model Distillation`은 대형 교사 모델(Teacher)이 생성한 고품질 출력 데이터를 활용해 소형 학생 모델(Student)을 훈련시킴으로써 정확도 손실을 최소화하면서 추론 비용과 지연을 크게 줄여줍니다.",
    },
    {
      id: "d3-cust-q3",
      type: "multi",
      prompt:
        "파운데이션 모델 커스터마이징 의사결정에 대한 올바른 설명을 모두 고르십시오. (2개 선택)",
      options: [
        "가장 먼저 비용과 구축 속도가 유리한 프롬프트 엔지니어링과 RAG로 요구 성능을 검증하는 것이 권장된다.",
        "지도 파인튜닝은 정답이 없는 원시 텍스트만으로도 수행할 수 있으며, 지속 사전학습은 항상 입출력 라벨 쌍이 필수다.",
        "`PEFT/LoRA`는 모델의 전체 파라미터를 모두 재학습하지 않고 소수의 어댑터 가중치만 업데이트해 학습 자원을 절감한다.",
        "사내 재고처럼 매시간 바뀌는 데이터를 반영할 때는 `RAG`보다 지도 파인튜닝이 유지보수 측면에서 항상 우수하다.",
      ],
      answerIndices: [0, 2],
      explanation:
        "AWS는 프롬프트 → RAG → 파인튜닝 순의 단계적 접근을 권장하며(A), `PEFT/LoRA`는 일부 어댑터만 학습해 메모리와 비용을 줄입니다(C). 라벨 없는 원시 텍스트는 지속 사전학습(CPT), 입출력 라벨 쌍은 지도 파인튜닝에 해당하므로 B는 반대이며, 매시간 바뀌는 사실 정보는 `RAG`가 훨씬 유리하므로 D는 오답입니다.",
    },
  ],
  examTraps: [
    {
      trap: "지도 파인튜닝(`SFT`)과 지속 사전학습(`CPT`)의 학습 데이터 요건을 반대로 기억함",
      reason: "둘 다 `Bedrock` 모델 커스터마이징 메뉴에 있어 데이터 포맷 차이를 놓치기 쉽습니다.",
      fix: "`SFT`는 **라벨된 프롬프트-응답 쌍**, `CPT`는 **라벨 없는 대량 도메인 문서**로 구분하세요.",
    },
    {
      trap: "기업 내부 문서를 다룬다는 이유만으로 `RAG` 대신 파인튜닝을 선택함",
      reason: "'사내 데이터 맞춤화 = 파인튜닝'이라는 고정관념에 빠집니다.",
      fix: "질문에 **최신성·빈번한 변경·출처 인용** 키워드가 보이면 `RAG`, **특정 말투·출력 형식·작업 행동** 키워드가 보이면 파인튜닝을 고르세요.",
    },
    {
      trap: "`Model Distillation`을 모델 크기와 무관한 일반 파인튜닝과 혼동함",
      reason: "학생 모델을 파인튜닝한다는 절차만 보고 목적(대형 교사 → 소형 학생 경량화)을 간과합니다.",
      fix: "**교사(대형) 성능을 학생(소형)으로 옮겨 지연·비용 절감**이라는 문구가 나오면 `Model Distillation`입니다.",
    },
  ],
  studyChecklist: [
    "프롬프트 엔지니어링 → RAG → 파인튜닝 → 지속 사전학습의 비용·복잡도 단계를 설명할 수 있다.",
    "`SFT`, `CPT`, `RLHF`, `PEFT/LoRA` 각각의 학습 데이터 형태와 목적을 구분할 수 있다.",
    "`Model Distillation`의 교사-학생 구조와 비용·지연 절감 원리를 이해한다.",
    "지식 최신성과 출처 인용 요구 여부에 따라 `RAG`와 파인튜닝을 정확히 선택할 수 있다.",
    "Bedrock 커스텀 모델 배포 시 `Provisioned Throughput`이 필요한 운영 특성을 알고 있다.",
  ],
  officialDocs: [
    {
      label: "Customize Your Model to Improve Its Performance — Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html",
    },
    {
      label: "Fine-tuning vs Continued Pre-training Guidelines",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-guidelines.html",
    },
    {
      label: "Model Distillation in Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html",
    },
    {
      label: "What is Fine-tuning? — AWS",
      url: "https://aws.amazon.com/what-is/fine-tuning/",
    },
  ],
};
