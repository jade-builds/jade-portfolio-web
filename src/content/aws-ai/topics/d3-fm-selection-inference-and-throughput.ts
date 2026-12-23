import type { AwsAiTopicDetail } from "../types";

export const topic: AwsAiTopicDetail = {
  slug: "d3-fm-selection-inference-and-throughput",
  domainId: "d3-fm-applications",
  title: "FM 선정 기준 · 추론 파라미터 · Provisioned Throughput",
  subtitle:
    "모달리티·컨텍스트·지연·비용 기반 파운데이션 모델 선정과 `Temperature`·`Top-P`·`Top-K` 제어, `On-Demand` vs `Provisioned Throughput`·배치 추론 비교",
  updatedAt: "2026-12-23",
  estimatedMinutes: 11,
  summaryPoints: [
    {
      label: "모델 선정 기준",
      text: "작업의 모달리티, 입력 문서 길이를 담을 컨텍스트 윈도우, 목표 응답 지연과 토큰 단가, 커스터마이징 지원 여부를 함께 비교해 최적 모델을 고릅니다.",
    },
    {
      label: "추론 파라미터",
      text: "`Temperature`는 확률 분포의 무작위성을, `Top-P`와 `Top-K`는 다음 토큰 후보의 범위를 제한하고, `Max Tokens`와 `Stop Sequences`는 생성 길이를 제어합니다.",
    },
    {
      label: "처리량과 과금",
      text: "변동성이 큰 일반 호출은 `On-Demand`, 대규모 고정 처리량(TPM) 보장이나 파인튜닝 모델 호스팅은 `Provisioned Throughput`, 대용량 비실시간 작업은 `Batch Inference`를 선택합니다.",
    },
  ],
  deepDiveConcepts: [
    {
      id: "fm-selection-criteria",
      term: "파운데이션 모델(FM) 선정 기준과 트레이드오프",
      englishTerm: "FM Selection Criteria · Modality · Context Window · Latency",
      oneLineDef:
        "가장 크고 비싼 모델이 항상 정답이 아니며, 작업 난이도·입력 크기·응답 속도·비용 예산의 균형점을 기준으로 파운데이션 모델을 선택해야 합니다.",
      whyItExists:
        "단순 분류나 짧은 요약에 초대형 추론 모델을 쓰면 비용과 지연 시간이 불필요하게 커집니다. 반대로 긴 계약서 분석에 컨텍스트 윈도우가 작은 모델을 쓰면 앞부분 문맥이 잘립니다.",
      howItWorks: [
        "모달리티 확인 (Modality): 입력과 출력이 텍스트인지, 이미지·문서 시각 분석인지, 검색용 벡터 임베딩인지에 따라 모델군을 좁힙니다.",
        "컨텍스트 윈도우 점검 (Context Window): 프롬프트, 시스템 지시, 검색된 RAG 문서와 기대 출력까지 합친 총 토큰 수를 모델 한도 안에 수용할 수 있는지 확인합니다.",
        "크기·지연·비용 균형 (Size vs Latency vs Cost): 고난도 추론은 대형 모델에 맡기고, 단순 라우팅·요약·분류는 경량 모델(Haiku·Nova Micro/Lite 등)로 처리해 단가와 응답 시간을 낮춥니다.",
        "운영 요건 검토 (Region & Customization): 파인튜닝 지원 여부, 교차 리전 추론(`Cross-region Inference`) 가용성, 데이터 레지던시 규정을 최종 확인합니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "모달리티 (Modality)",
          role: "모델이 처리할 수 있는 데이터 형태입니다. 텍스트 전용, 멀티모달(텍스트+이미지), 이미지 생성, 임베딩 생성 모델로 구분됩니다.",
          example: "문서 이미지 표 추출에는 비전 지원 멀티모달 FM 선택",
        },
        {
          name: "컨텍스트 윈도우 (Context Window)",
          role: "단일 요청에서 모델이 한 번에 수용할 수 있는 최대 입력 및 출력 토큰 한도입니다.",
          example: "장문 보고서 100쪽 전체 요약 시 128K 이상 컨텍스트 모델 필요",
        },
        {
          name: "지연시간 대 비용 (Latency vs Cost)",
          role: "파라미터 규모가 큰 모델은 추론 정확도가 높지만 토큰 단가와 첫 토큰 응답 시간(TTFT)이 증가합니다.",
          example: "실시간 챗봇 1차 의도 분류는 경량 저지연 모델로 라우팅",
        },
        {
          name: "모델 커스터마이징 지원",
          role: "사전 학습 모델 그대로 쓸지, 추가 파인튜닝이나 지속 사전학습을 적용할 수 있는지에 따라 선택지가 달라집니다.",
          example: "도메인 문체 학습이 필요하면 파인튜닝 지원 FM 선정",
        },
        {
          name: "교차 리전 추론 (Cross-region Inference)",
          role: "여러 AWS 리전의 추론 용량을 동적으로 라우팅해 트래픽 급증 시 스로틀링을 완화하고 처리량을 높입니다.",
          example: "피크 시간대 On-Demand 요청 분산 처리",
        },
      ],
      mentalModel:
        "FM 선정은 **배달 차량 고르기**와 같습니다. 골목길 빠른 도시락 배달에 대형 덤프트럭을 쓰면 기름값과 시간만 낭비하므로, 짐의 크기와 도착 시간에 맞춰 오토바이·밴·트럭을 골라야 합니다.",
    },
    {
      id: "inference-parameters-control",
      term: "추론 파라미터 (`Temperature` · `Top-P` · `Top-K`)와 출력 제어",
      englishTerm: "Inference Parameters & Decoding Controls",
      oneLineDef:
        "추론 파라미터는 모델 가중치를 바꾸지 않고도 호출 시점의 다음 토큰 선택 확률을 조절해 응답의 일관성, 창의성, 길이를 제어하는 설정입니다.",
      whyItExists:
        "동일한 모델이라도 SQL·JSON 추출처럼 정확한 사실과 형식이 필요한 작업과, 마케팅 카피처럼 다양한 표현이 필요한 작업은 요구하는 확률 탐색 폭이 다릅니다.",
      howItWorks: [
        "Temperature 조정: 확률 분포의 날카로움을 조절합니다. `0`에 가까울수록 가장 확률 높은 토큰을 반복 선택해 결정적이며, 높을수록 드문 단어도 선택해 창의적이 됩니다.",
        "Top-P (Nucleus Sampling): 확률이 높은 토큰부터 더해 누적 확률이 `P`에 도달하는 최소 집합만 후보로 남깁니다.",
        "Top-K 필터링: 누적 확률과 무관하게 확률 순위 상위 `K`개의 토큰만 후보로 제한합니다. 극단적인 엉뚱한 단어 선택을 차단합니다.",
        "길이 및 종료 제어: `Max Tokens`로 생성 상한을 막아 비용 폭주를 방지하고, `Stop Sequences`로 특정 구분자가 나오면 즉시 응답을 마칩니다.",
      ],
      keyFieldsOrFlags: [
        {
          name: "Temperature",
          role: "확률 분포 평탄화 계수입니다. 낮은 값(0.0~0.2)은 사실 요약·코드·분류에, 높은 값(0.7~1.0)은 브레인스토밍·창작에 적합합니다.",
          example: "temperature: 0.0 (일관된 JSON 추출 및 규정 답변)",
        },
        {
          name: "Top-P (Nucleus Sampling)",
          role: "상위 토큰들의 누적 확률 임계치입니다. `0.9`이면 상위 90% 확률 질량 안에 드는 토큰만 후보로 둡니다.",
          example: "topP: 0.9 (자연스러운 문장 다양성 유지)",
        },
        {
          name: "Top-K",
          role: "다음 토큰 후보 개수를 고정 정수 `K`개로 자릅니다. `K=1`이면 매 단계 최고 확률 토큰 하나만 선택합니다.",
          example: "topK: 50 (하위 저확률 노이즈 토큰 배제)",
        },
        {
          name: "Max Tokens",
          role: "응답으로 생성할 최대 토큰 수입니다. 응답 잘림을 막되 불필요한 장문 생성과 비용을 제한합니다.",
          example: "maxTokens: 512",
        },
        {
          name: "Stop Sequences",
          role: "모델 출력 중 지정 문자열이 등장하면 즉시 생성을 멈추는 종료 트리거입니다.",
          example: 'stopSequences: ["</answer>", "\\nHuman:"]',
        },
      ],
      mentalModel:
        "`Top-K`가 **메뉴판에서 인기 메뉴 상위 K개만 남기는 규칙**이라면, `Top-P`는 **전체 주문의 90%를 차지하는 주력 메뉴군만 남기는 규칙**이고, `Temperature`는 **사장이 늘 먹던 대표 메뉴만 추천할지 새로운 조합을 권할지 정하는 모험심**입니다.",
    },
    {
      id: "throughput-and-inference-modes",
      term: "처리량과 추론 과금 모드 (`On-Demand` · `Provisioned Throughput` · `Batch`)",
      englishTerm: "On-Demand vs Provisioned Throughput vs Batch Inference",
      oneLineDef:
        "`Amazon Bedrock`은 트래픽 예측 가능성, 파인튜닝 모델 사용 여부, 실시간 응답 필요성에 따라 세 가지 추론 제공 및 과금 모드를 구분해 사용합니다.",
      whyItExists:
        "간헐적 API 호출에 시간당 전용 용량을 예약하면 유휴 비용이 낭비됩니다. 반대로 대규모 상시 트래픽이나 커스텀 모델은 전용 처리량 없이 스로틀링과 지연 문제를 겪습니다.",
      howItWorks: [
        "On-Demand 평가: 사용량 예측이 어렵거나 초기 프로토타입·소규모 트래픽일 때 사용한 입력/출력 토큰만큼만 지불합니다.",
        "Provisioned Throughput 전환: 분당 토큰 수(TPM)가 크고 일정하거나, 일관된 SLA가 필요하거나, 파인튜닝·지속 사전학습 커스텀 모델을 배포할 때 모델 단위(Model Unit)를 예약합니다.",
        "Batch Inference 활용: 수십만 건의 문서 요약이나 야간 감성 분류처럼 즉시 응답이 불필요한 대규모 작업은 `S3` 입출력으로 한 번에 처리해 비용을 절감합니다.",
      ],
      comparison: {
        title: "Amazon Bedrock 추론 및 처리량 모드 비교",
        headers: ["추론 모드", "과금 · 용량 구조", "권장 시나리오 (시험 키워드)"],
        rows: [
          [
            "`On-Demand`",
            "입력·출력 토큰당 종량제 과금, 공용 풀 공유",
            "간헐적 트래픽, 초기 PoC, 예측 불가능한 요청량",
          ],
          [
            "`Provisioned Throughput`",
            "모델 단위(Model Unit) 시간당 과금, 약정(1·6개월 등) 할인",
            "대규모 고정 처리량(TPM) 보장, 파인튜닝·CPT 커스텀 모델 호스팅",
          ],
          [
            "`Batch Inference`",
            "S3 기반 비동기 일괄 처리, 실시간 대비 낮은 토큰 단가",
            "수백만 건 야간 문서 요약, 비실시간 대량 라벨링·분류",
          ],
        ],
      },
      mentalModel:
        "`On-Demand`는 **탄 만큼 내는 택시**, `Provisioned Throughput`은 **항상 대기 중인 전용 리스 차량**, `Batch Inference`는 **밤사이 화물을 한꺼번에 실어 나르는 정기 화물열차**입니다.",
    },
  ],
  architectureMermaid: `flowchart TD
  REQ["워크로드 요구사항<br/>모달리티 · 지연 · 비용"] --> SEL["FM 선정<br/>컨텍스트 · 모델 규모"]
  SEL --> PAR["추론 파라미터 설정<br/>Temperature · Top-P · Top-K"]
  PAR --> ROUTE{"트래픽 패턴 및<br/>커스텀 모델 여부"}
  ROUTE -->|"소규모 · 변동"| OD["On-Demand<br/>토큰당 종량 과금"]
  ROUTE -->|"대규모 고정 · 커스텀"| PT["Provisioned Throughput<br/>전용 모델 단위 예약"]
  ROUTE -->|"비실시간 대량 S3"| BA["Batch Inference<br/>저비용 일괄 처리"]
  class REQ,SEL accent
  class PT warn`,
  diagramCaption:
    "작업의 모달리티와 컨텍스트 요건에 맞춰 파운데이션 모델을 고르고 추론 파라미터를 조정한 뒤, 트래픽 변동성과 커스텀 모델 여부에 따라 On-Demand, Provisioned Throughput, Batch Inference 중 하나로 실행합니다.",
  decisionMatrix: [
    {
      scenario: "계약서 JSON 추출 API에서 매번 일관된 키 이름과 사실만 출력하고 창의적 변형은 막고 싶다.",
      choice: "`Temperature` 낮춤 (`0.0`~`0.1`) + `Stop Sequences`",
      why: "낮은 Temperature는 최고 확률 토큰 위주로 선택해 비결정적 변동과 형식 깨짐을 최소화합니다.",
      distractor: "`Temperature`를 `0.9` 이상으로 높이면 다양한 표현이 섞여 스키마 파싱 오류가 늘고 환각 위험이 커집니다.",
    },
    {
      scenario: "고객 문의 분류 챗봇의 응답 속도와 토큰 비용을 줄이고 싶으며 고난도 추론까지는 필요 없다.",
      choice: "경량·저지연 FM 선정 (예: Haiku · Nova Micro 계열)",
      why: "단순 분류와 짧은 응답은 소형 모델로도 정확도가 충분하며 추론 단가와 지연 시간을 크게 낮출 수 있습니다.",
      distractor: "무조건 최상위 대형 플래그십 모델을 쓰면 비용과 첫 토큰 지연이 과도하게 증가합니다.",
    },
    {
      scenario: "자사 데이터로 파인튜닝한 커스텀 Bedrock 모델을 프로덕션에 상시 배포해 일관된 대규모 처리량을 보장해야 한다.",
      choice: "`Provisioned Throughput` (Model Units 예약)",
      why: "Bedrock의 파인튜닝·지속 사전학습 커스텀 모델 추론과 고정 TPM SLA 보장은 Provisioned Throughput을 통해 제공됩니다.",
      distractor: "`On-Demand`는 기본 파운데이션 모델의 종량제 호출용이며 대규모 고정 처리량 예약이나 커스텀 모델 전용 호스팅에 맞지 않습니다.",
    },
    {
      scenario: "매일 새벽 `S3`에 쌓인 고객 상담 녹취록 50만 건을 요약해 아침 출근 전까지 저장하려 한다.",
      choice: "`Amazon Bedrock Batch Inference`",
      why: "실시간 대기 시간이 필요 없는 대용량 비동기 작업은 S3 입출력 기반 배치 추론으로 처리하면 비용 효율이 높습니다.",
      distractor: "실시간 `On-Demand` 루프로 50만 건을 순차 호출하면 스로틀링과 높은 토큰 비용을 감수해야 합니다.",
    },
  ],
  practiceQuestions: [
    {
      id: "d3-fm-q1",
      type: "single",
      prompt:
        "한 기업이 사내 정책 문서에서 조항 번호와 마감 기한을 추출해 고정된 JSON 형식으로 반환하는 애플리케이션을 구축하고 있습니다. 모델의 환각을 줄이고 일관된 출력을 얻기 위해 가장 먼저 조정해야 할 추론 설정은 무엇입니까?",
      options: [
        "`Temperature`를 `0.0`에 가깝게 낮추고 `Max Tokens`를 적절히 제한한다.",
        "`Temperature`를 `1.0`으로 올리고 `Top-K`를 최대로 설정한다.",
        "`Top-P`를 `1.0`으로 고정해 모든 저확률 토큰을 후보에 포함한다.",
        "`Provisioned Throughput`을 6개월 약정으로 구매해 응답 창의성을 높인다.",
      ],
      answerIndices: [0],
      explanation:
        "사실 추출과 정형 JSON 출력처럼 결정적이고 일관된 응답이 필요할 때는 `Temperature`를 낮춰 최고 확률 토큰 중심으로 생성해야 합니다. `Temperature`나 `Top-P`/`Top-K`를 크게 높이면 무작위성이 커지고, 처리량 구매는 출력 확률 분포를 바꾸지 않습니다.",
    },
    {
      id: "d3-fm-q2",
      type: "single",
      prompt:
        "개발팀이 `Amazon Bedrock`에서 자체 데이터로 모델을 지도 파인튜닝했습니다. 이 커스텀 모델을 안정적인 프로덕션 API로 서빙하고 대규모 고정 처리량을 확보하려면 어떤 추론 옵션을 선택해야 합니까?",
      options: [
        "별도 설정 없이 `On-Demand` 엔드포인트로 즉시 종량 호출한다.",
        "`Provisioned Throughput`을 구매해 커스텀 모델용 모델 단위를 할당한다.",
        "`Batch Inference` 전용으로만 호스팅해 실시간 요청마다 S3 파일을 생성한다.",
        "`AWS Glue` 잡을 실행해 모델 가중치를 매 요청마다 재로드한다.",
      ],
      answerIndices: [1],
      explanation:
        "Amazon Bedrock에서 파인튜닝 등으로 생성한 커스텀 모델을 호스팅해 호출하거나 대규모 고정 처리량(TPM/RPM)을 보장받으려면 `Provisioned Throughput`으로 전용 모델 단위를 할당해야 합니다.",
    },
    {
      id: "d3-fm-q3",
      type: "multi",
      prompt:
        "유스케이스에 적합한 파운데이션 모델(FM)을 선정하고 추론 비용을 최적화하기 위한 올바른 기준을 모두 고르십시오. (2개 선택)",
      options: [
        "모든 작업에는 항상 파라미터 수가 가장 큰 모델만 선택해야 정확도와 ROI가 극대화된다.",
        "입력 프롬프트와 RAG 검색 컨텍스트, 예상 출력을 합친 토큰 길이가 모델의 컨텍스트 윈도우를 넘지 않는지 확인한다.",
        "즉시 응답이 필요 없는 대량의 야간 문서 분석 작업에는 `Batch Inference`를 적용해 비용을 절감한다.",
        "`Top-K`와 `Top-P`는 학습 단계의 손실 함수 하이퍼파라미터이므로 추론 시점에는 변경할 수 없다.",
      ],
      answerIndices: [1, 2],
      explanation:
        "모델 선정 시 컨텍스트 윈도우가 입력+문맥+출력 토큰을 수용하는지 반드시 확인해야 하며(B), 실시간성이 불필요한 대규모 작업은 배치 추론으로 비용을 낮출 수 있습니다(C). 단순 작업에는 경량 모델이 비용·지연 면에서 유리하며(A 오답), `Top-K`/`Top-P`는 추론 시점의 디코딩 파라미터입니다(D 오답).",
    },
  ],
  examTraps: [
    {
      trap: "`Temperature = 0`이면 같은 입력에 대해 100% 동일한 출력을 항상 보장한다고 생각함",
      reason: "낮은 Temperature가 확률 변동을 줄여준다는 점만 기억해 부동소수점·서빙 환경 차이를 간과합니다.",
      fix: "`Temperature = 0`은 가장 결정적인 출력에 가깝게 만들지만 완전한 비트 단위 동일성을 항상 보장하지는 않으므로, 형식 보장은 구조화 출력이나 스키마 검증과 함께 씁니다.",
    },
    {
      trap: "`Provisioned Throughput`이 모든 워크로드에서 `On-Demand`보다 저렴하다고 착각함",
      reason: "할인율 문구만 보고 시간당 고정 예약 비용이 유휴 시간에도 부과된다는 점을 놓칩니다.",
      fix: "트래픽이 간헐적이거나 적으면 `On-Demand`가 훨씬 저렴하며, `Provisioned Throughput`은 높은 가동률이 유지되는 대규모 트래픽이나 커스텀 모델 배포에 적합합니다.",
    },
    {
      trap: "`Top-P`와 `Top-K`의 동작 기준을 반대로 외움",
      reason: "둘 다 다음 토큰 후보를 줄이는 파라미터라 기준 단위(확률 합 vs 개수)가 헷갈립니다.",
      fix: "`Top-K`는 개수(K개), `Top-P`는 누적 확률(Probability P)로 기억하세요.",
    },
  ],
  studyChecklist: [
    "모달리티, 컨텍스트 윈도우, 지연시간, 토큰 비용, 커스터마이징 지원 기준으로 FM을 비교해 고를 수 있다.",
    "`Temperature`, `Top-P`, `Top-K`, `Max Tokens`, `Stop Sequences` 각각의 역할과 조정 방향을 설명할 수 있다.",
    "사실 추출·분류·창작 작업별로 알맞은 추론 파라미터 조합을 제시할 수 있다.",
    "`On-Demand`, `Provisioned Throughput`, `Batch Inference`의 과금 구조와 선택 기준을 구분할 수 있다.",
    "커스텀 파인튜닝 모델 호스팅 시 `Provisioned Throughput`이 필요한 이유를 이해한다.",
  ],
  officialDocs: [
    {
      label: "Supported Foundation Models in Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html",
    },
    {
      label: "Influence Response Generation with Inference Parameters",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html",
    },
    {
      label: "Provisioned Throughput for Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html",
    },
    {
      label: "Run Batch Inference in Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html",
    },
    {
      label: "Cross-region Inference in Amazon Bedrock",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
    },
  ],
};
