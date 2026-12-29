import type { CsSlideDeepDive } from "../types";

export const STAGE_6_PART2_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  {
    slug: "lecture-23-realtime-game-ranking",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 23,
    imagePath: "/images/cs-slides/stage-6/lecture-23.jpg",
    flowSteps: [
      "유저 7 점수 +15 (ZINCRBY)",
      "Redis Sorted Set 순위 갱신",
      "앱 서버 1 → Redis Pub/Sub 발행",
      "구독 앱 서버 전체 전파",
      "SSE로 브라우저 실시간 푸시",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=553380",
    instructorName: "코딩하는기술사",
    title: "실시간 게임 랭킹 시스템: Before & After 아키텍처 개선",
    subtitle:
      "수십만 명의 게임 랭킹 변경을 모든 브라우저에 즉시 알리기 위해 전통적 요청-응답(Before)을 Redis Pub/Sub + SSE 푸시(After)로 개선하고, 변경점과 개선 효과를 한눈에 비교 표현하는 기법을 해부한다.",
    readingMinutes: 8,
    coreQuestion:
      "수십만 명의 게임 랭킹을 실시간으로 보여 주면서 한 유저의 순위가 바뀔 때 다른 사용자 화면까지 즉시 갱신하려면 어떤 구조를 선택해야 하며, 기존(Before) 대비 개선(After) 설계를 다이어그램 한 장에 어떻게 설득력 있게 담아낼 수 있을까?",
    conceptCards: [
      {
        label: "DATA STRUCTURE · REDIS",
        title: "Redis Sorted Set (ZINCRBY)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "모든 앱 서버가 공유하는 인메모리 랭킹 저장소로, 점수(Score) 기반 정렬과 증분 업데이트(`ZINCRBY`)를 O(log N)으로 처리합니다.",
        backendImpact:
          "유저 7의 점수가 +15점 올라 3위에서 2위로 도약할 때 RDBMS `ORDER BY` 풀 스캔 없이 즉시 순위 재계산이 가능해 수십만 명 규모의 리더보드 병목을 제거합니다.",
      },
      {
        label: "BEFORE LIMITATION · POLLING",
        title: "전통적 요청-응답 구조의 한계",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "클라이언트가 요청할 때만 서버가 응답하는 구조에서는 서버의 Redis 순위가 바뀌어도 다른 브라우저(사용자 B·C)는 재요청 전까지 '옛 순위 그대로' 머뭅니다.",
        backendImpact:
          "실시간성을 억지로 맞추려 짧은 주기의 HTTP 폴링을 걸면 변경이 없을 때도 불필요한 트래픽과 웹/앱 서버 부하가 폭증합니다.",
      },
      {
        label: "AFTER · MESSAGING",
        title: "Redis Pub/Sub (발행자이자 구독자)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "점수를 갱신한 앱 서버 1이 변경 이벤트를 발행(Publish)하면, 구독(Subscribe) 중인 모든 앱 서버가 즉시 순위 변동 사실을 전달받습니다.",
        backendImpact:
          "로드 밸런서 뒤에 다수의 앱 서버가 수평 확장되어 있어 각자 다른 사용자의 연결을 들고 있더라도, 모든 앱 서버가 발행자이자 구독자 역할을 겸해 클러스터 전역으로 이벤트를 팬아웃합니다.",
      },
      {
        label: "AFTER · PUSH CHANNEL",
        title: "SSE (Server-Sent Events) 실시간 푸시",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "HTTP 연결을 유지한 상태에서 서버가 클라이언트로 단방향 텍스트 이벤트를 밀어 넣는(Push) 실시간 통신 채널입니다.",
        backendImpact:
          "양방향 통신이 불필요한 리더보드 알림에서는 WebSocket보다 프로토콜이 가볍고 기존 HTTP 인프라(로드 밸런서·인증)와 호환성이 뛰어나 재요청 없는 즉시 반영을 구현하기 적합합니다.",
      },
    ],
    comparisonTable: {
      title: "실시간 랭킹 Before(요청-응답) vs After(Pub/Sub + SSE) 비교",
      headers: ["비교 항목", "Before (조회 중심 구조)", "After (실시간 푸시 구조)"],
      rows: [
        ["랭킹 저장 및 갱신", "Redis Sorted Set (`ZINCRBY`)", "동일 — Redis Sorted Set (`ZINCRBY`)"],
        ["클라이언트 반영 방식", "브라우저 재요청(폴링) 시에만 반영", "앱 서버 SSE 채널을 통한 즉시 푸시"],
        ["타 사용자 화면 상태", "유저 7이 2위가 되어도 '옛 순위 그대로'", "재요청 없이 모든 브라우저에 실시간 반영"],
        ["다중 앱 서버 동기화", "서버 간 이벤트 전파 경로 없음", "Redis Pub/Sub으로 모든 앱 서버가 발행·구독"],
        ["다이어그램 강조 방식", "문제 지점('옛 순위 그대로') 붉은색 표기", "신규 요소(Pub/Sub, SSE)만 색상 강조"],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 다이어그램 설계 비법: Before & After 비교 표현",
      lead: "코딩하는기술사는 23강에서 기존 구조의 문제를 진단하고 개선안을 제시할 때, 두 그림을 따로 떼어 그리기보다 공통 골격을 유지한 채 변경점과 효과만 대비시키는 기법을 강조합니다.",
      points: [
        {
          title: "1. 공통 구성 요소 유지 + 신규 요소만 색상 강조",
          detail:
            "Before와 After에서 사용자 3명, 브라우저, 로드 밸런서, 웹/앱 서버, Redis Sorted Set 배치는 동일하게 고정합니다. 코딩하는기술사는 '보는 사람이 전체 구조를 처음부터 다시 해석하지 않고 새로 추가된 Redis Pub/Sub과 SSE에만 집중하도록 색깔을 강조했다'고 설명합니다.",
        },
        {
          title: "2. 주인공이 아닌 컴포넌트의 시각적 강약 조절",
          detail:
            "웹 서비스 앞단에 로드 밸런서가 존재하지만 이번 설계의 핵심 주인공은 아닙니다. 따라서 로드 밸런서는 연한 톤으로 흐리게 표현해 시선 분산을 막고, 실제 순위 연산과 전파가 일어나는 앱 서버와 Redis 구간에 대비를 줍니다.",
        },
        {
          title: "3. 구조 변화와 함께 '개선 효과'까지 시각화",
          detail:
            "단순히 박스만 추가하는 데 그치지 않고 Before 브라우저 옆에 '옛 순위 그대로'를 빨간색으로 명시하고, After에서는 '실시간 반영' 흐름을 대비시킵니다. 하단에는 Sorted Set·Redis Pub/Sub·SSE 핵심 특징 및 명령어 박스와 범례(화살표·색상·사각형 의미)를 두어 문서 완결성을 높입니다.",
        },
      ],
    },
    codeExample: {
      title: "Redis Sorted Set 점수 갱신 → Pub/Sub 전파 → SSE 푸시 흐름",
      language: "typescript",
      code: `import Redis from "ioredis";

const redis = new Redis();
const pub = new Redis();
const sub = new Redis();

const RANKING_CHANNEL = "ranking:updates";
const sseClients = new Set<(payload: string) => void>();

// 1. 모든 앱 서버는 구독자(Subscriber)로 대기하며 변경 시 SSE로 즉시 푸시
sub.subscribe(RANKING_CHANNEL);
sub.on("message", (_channel, message) => {
  for (const sendSse of sseClients) {
    sendSse(\`event: rank-updated\\ndata: \${message}\\n\\n\`);
  }
});

// 2. 점수 업데이트를 받은 앱 서버 1은 Sorted Set 갱신 후 발행자(Publisher)로 동작
export async function addUserScore(userId: string, delta: number) {
  const newScore = await redis.zincrby("game:leaderboard", delta, userId);
  const rank = await redis.zrevrank("game:leaderboard", userId);

  const event = JSON.stringify({
    userId,
    newScore: Number(newScore),
    rank: rank !== null ? rank + 1 : null,
  });

  await pub.publish(RANKING_CHANNEL, event);
  return event;
}`,
      explanation:
        "강의에서 설명한 것처럼 각 앱 서버 인스턴스는 특정 유저의 점수를 `ZINCRBY`로 올릴 때 발행자(Publisher)가 되고, 동시에 `ranking:updates` 채널의 구독자(Subscriber)로서 자신이 붙잡고 있는 SSE 클라이언트들에게 순위 변화를 즉시 푸시합니다.",
    },
    realWorldSystems: {
      title: "실무 실시간 알림·리더보드 조합 패턴",
      headers: ["아키텍처 요소", "실무 역할", "설계 시 유의사항"],
      rows: [
        [
          "Redis Sorted Set",
          "실시간 Top-N 조회(`ZREVRANGE`) 및 순위 계산",
          "동점자 정렬 규칙(타임스탬프 보조 점수 인코딩)과 영속성/장애 복구용 DB 비동기 백업 고려",
        ],
        [
          "Redis Pub/Sub",
          "다중 앱 서버 간 경량 브로드캐스트",
          "메시지 유실이 허용되지 않는 알림이라면 Pub/Sub 대신 Redis Streams나 Kafka 사용 검토",
        ],
        [
          "SSE (EventSource)",
          "브라우저 단방향 실시간 수신",
          "프록시/LB의 Idle Timeout으로 연결이 끊기지 않도록 주기적 Heartbeat(`: ping`) 전송 필요",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "유저 7의 점수를 `ZINCRBY`로 올린 직후 앱 서버 1이 직접 자기에게 연결된 클라이언트에게만 SSE를 보내지 않고, 굳이 Redis Pub/Sub을 한 번 더 거치는 이유는 무엇일까요?",
        hint: "로드 밸런서 뒤에 앱 서버가 여러 대 떠 있고, 사용자 A·B·C가 서로 다른 서버에 연결되어 있을 수 있습니다.",
        answer:
          "사용자 A의 점수 갱신 요청을 받은 앱 서버 1과, 사용자 B·C의 SSE 연결을 유지하고 있는 앱 서버 2·3은 서로 다른 인스턴스이기 때문입니다. 앱 서버들이 모두 Redis Pub/Sub의 발행자이자 구독자로 참여해야 어느 서버에서 점수가 바뀌든 전체 앱 서버로 이벤트가 전파되어 모든 사용자에게 즉시 알림을 보낼 수 있습니다.",
        backendTakeaway:
          "수평 확장된 무상태(Stateless) 서버 환경에서 인메모리 SSE 연결 목록은 각 서버에 격리되므로, 서버 간 상태·이벤트 동기화 브로커(Redis Pub/Sub 등)가 필수입니다.",
      },
      {
        question:
          "Before & After 비교 다이어그램을 그릴 때, 코딩하는기술사가 권장하는 시각적 강조 및 생략 원칙은 무엇인가요?",
        hint: "로드 밸런서 표현 방식과 Before/After의 색상 대비를 떠올려 보세요.",
        answer:
          "공통 구성 요소의 배치는 동일하게 유지해 독자가 구조를 재해석할 피로를 줄이고, 새로 추가된 핵심 요소(Redis Pub/Sub, SSE)에만 색상을 강조해 시선을 집중시킵니다. 반대로 설계의 주인공이 아닌 로드 밸런서는 연하게 처리하고, '옛 순위 그대로' vs '실시간 반영' 같은 개선 효과와 하단 범례·요약 박스를 함께 배치합니다.",
        backendTakeaway:
          "아키텍처 개선 문서에서는 '무엇을 넣었는가'뿐 아니라 '기존에 어떤 문제가 있었고 어떻게 해결되었는가'를 같은 프레임 안에서 대비시켜야 설득력이 높아집니다.",
      },
    ],
    backToChapterId: "ch2-high-concurrency",
  },
  {
    slug: "lecture-24-api-gateway-internals",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 24,
    imagePath: "/images/cs-slides/stage-6/lecture-24.jpg",
    flowSteps: [
      "싱글 엔드포인트 진입",
      "라우터 경로 매칭",
      "프리 필터 (JWT·레이트·캐시)",
      "업스트림 프록시 (LB·CB·헤더)",
      "내부망 서비스 실행",
      "포스트 필터 & 트레이싱 응답",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554074",
    instructorName: "코딩하는기술사",
    title: "API Gateway 내부 구조: 확대 표현 기법과 요청 파이프라인",
    subtitle:
      "MSA 전체 구조 속에서 API 게이트웨이의 위치를 먼저 제시한 뒤 내부를 확대해, 싱글 엔드포인트·라우터 매칭·프리/포스트 필터·업스트림 프록시·X-Request-Id와 트레이싱의 차이까지 정밀하게 해부한다.",
    readingMinutes: 10,
    coreQuestion:
      "클라이언트에게는 단일 진입점(Single Endpoint)을 제공하면서 내부적으로는 인증·레이트 리미팅·캐싱·서킷 브레이커·분산 추적을 일관되게 강제하려면, API 게이트웨이의 요청 파이프라인을 어떤 경계로 나누고 내부망 보안을 어떻게 설계해야 할까?",
    conceptCards: [
      {
        label: "ENTRY · SINGLE ENDPOINT",
        title: "싱글 엔드포인트와 라우터 매칭",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "클라이언트는 수많은 백단 서비스 주소를 알 필요 없이 게이트웨이 단일 엔드포인트만 호출하며, 라우터 매칭이 경로 규칙을 찾아 대상 서비스(예: 상품 API)로 연결합니다.",
        backendImpact:
          "라우팅 규칙에 경로별 정책(인증 여부, 레이트 리밋, 캐시 가능 여부)을 바인딩해 횡단 관심사가 개별 마이크로서비스에 중복 구현되는 것을 막습니다.",
      },
      {
        label: "PIPELINE · PRE-FILTER",
        title: "프리 필터 (인증·레이트 리미팅·캐싱)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "서비스 전달 전 단계에서 JWT 유효성 검증(실패 시 401), 레이트 리미팅(예: 1분당 100회 초과 시 429), GET `cacheable` 요청 캐시 응답(서비스 호출 없이 200 OK)을 처리합니다.",
        backendImpact:
          "게이트웨이가 자체 응답으로 조기 차단(Short-circuit)하므로 인증 실패 트래픽이나 캐시 적중 요청이 내부 서비스의 CPU·DB 커넥션을 소모하지 않습니다.",
      },
      {
        label: "PROXY · UPSTREAM & SECURITY",
        title: "업스트림 프록시와 신뢰 헤더 정제",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "로드 밸런싱, 타임아웃, 서킷 브레이크를 수행하며 백단에 `X-User-Id`와 `X-Request-Id` 헤더를 주입합니다. 이때 브라우저가 보낸 `X-User-Id`는 반드시 삭제 후 게이트웨이가 인증한 값으로 덮어씁니다.",
        backendImpact:
          "백단 서비스를 외부에서 직접 호출할 수 없도록 내부망에 격리해야만 게이트웨이의 인증·레이트 리미팅 우회와 `X-User-Id` 위조 공격을 원천 차단할 수 있습니다.",
      },
      {
        label: "PIPELINE · POST-FILTER & OBSERVABILITY",
        title: "포스트 필터 & X-Request-Id vs 트레이싱",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "포스트 필터는 공통 에러 핸들링·응답 헤더 변환·캐싱을 수행하며, 하단 공통 요소는 `X-Request-Id` 로깅, 메트릭, 구간별 소요 시간을 재는 트레이싱을 담당합니다.",
        backendImpact:
          "`X-Request-Id`를 응답 헤더에도 실어 보내면 고객이 오류 화면의 ID를 제보할 때 전체 구간 로그를 즉시 조회할 수 있고, 트레이싱은 게이트웨이 10ms·상품 서비스 30ms처럼 병목 구간을 분리 진단합니다.",
      },
    ],
    comparisonTable: {
      title: "API Gateway 내 요청 식별(X-Request-Id) vs 분산 트레이싱 비교",
      headers: ["비교 항목", "X-Request-Id", "트레이싱 (Distributed Tracing)"],
      rows: [
        ["핵심 목적", "단일 요청의 전체 구간 로그 검색·식별", "구간별 실행 순서와 지연 시간(병목) 파악"],
        ["주요 기록 내용", "게이트웨이가 생성한 고유 요청 번호", "Trace ID + 구간(Span) 번호 + 실행 시간(예: 10ms, 30ms)"],
        ["클라이언트 노출", "HTTP 응답 헤더에 포함해 오류 문의 시 활용", "주로 내부 관제/APM 백엔드로 수집"],
        ["장애 대응 시 역할", "특정 고객 오류의 전체 로그 타임라인 조회", "게이트웨이·상품 서비스·DB 중 어디서 느려졌는지 규명"],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 다이어그램 설계 비법: 복잡한 컴포넌트의 확대 표현",
      lead: "TVL 프레임워크 강의에서 소개한 확대 기법을 API 게이트웨이에 적용한 사례로, 큰 그림의 맥락과 작은 그림의 정밀도를 한 장에 공존시키는 레이아웃 전략을 보여 줍니다.",
      points: [
        {
          title: "1. 상단 전체 위치 + 하단 내부 확대 레이아웃",
          detail:
            "다이어그램 위쪽에는 클라이언트와 백단 서비스들 사이에서 게이트웨이가 전체 아키텍처의 어느 위치에 놓이는지 먼저 보여 주고, 아래쪽에 게이트웨이 내부 구조를 크게 확대해 배치합니다. 코딩하는기술사는 포트폴리오나 설계서에서 특정 구성요소를 강조할 때 이 상하 배치 기법을 적극 권장합니다.",
        },
        {
          title: "2. 기능 바운더리 구획과 세로 텍스트 활용",
          detail:
            "게이트웨이 내부를 '싱글 엔드포인트', '라우터 매칭', '프리 필터', '업스트림 프록시', '포스트 필터', '게이트웨이 자체 응답(401/429/200)' 바운더리로 명확히 구획합니다. 특히 '싱글 엔드포인트' 박스는 세로로 텍스트를 배치해 공간을 절약하면서도 요청 전체를 가로지르는 관문 역할을 직관적으로 드러냈습니다.",
        },
        {
          title: "3. 공통 관심사의 하단 레이어 분리",
          detail:
            "요청 ID, 로깅(상태 코드·응답 시간), 메트릭(요청 수·오류·지연), 트레이싱처럼 파이프라인 전반에 걸치는 공통 요소는 흐름 화살표에 억지로 엮지 않고 하단 별도 레이어로 뺍니다. 덕분에 메인 요청 흐름이 깔끔하게 유지됩니다.",
        },
      ],
    },
    codeExample: {
      title: "API Gateway 라우팅 · 프리 필터(인증/레이트/캐시) · 헤더 정제 선언 예시",
      language: "yaml",
      code: `gateway:
  singleEndpoint: "https://api.example.com"
  routes:
    - id: product-service-route
      predicates:
        - Path=/api/products/**
        - Method=GET
      metadata:
        cacheable: true # GET 조회 요청은 프리 필터에서 캐시 적중 시 200 OK 즉시 반환
      filters:
        - name: JwtAuthPreFilter # 실패 시 게이트웨이 자체 응답 401
        - name: RateLimitPreFilter
          args:
            limitPerMinute: 100 # 초과 시 게이트웨이 자체 응답 429 Too Many Requests
        - name: SanitizeAndInjectHeaders
          args:
            stripClientHeaders: ["X-User-Id"] # 브라우저 위조 헤더 반드시 삭제
            injectHeaders:
              X-User-Id: "\${auth.authenticatedUserId}"
              X-Request-Id: "\${request.generatedUuid}"
        - name: UpstreamProxy
          args:
            timeoutMs: 3000
            circuitBreaker: true # 백단 장애 감지 시 후속 호출 차단
        - name: CommonErrorPostFilter # 공통 에러 응답 형식 변환 및 X-Request-Id 응답 포함
  upstreamUri: "http://product-service.internal:8080" # 외부 직접 접근 차단된 내부망`,
      explanation:
        "코딩하는기술사가 강조한 실제 설계 포인트들을 선언적 설정으로 옮긴 예시입니다. `cacheable` 기반 프리 필터 캐싱, 브라우저발 `X-User-Id` 삭제 후 재주입, 내부망(`*.internal`) 격리, 자체 응답 코드(401/429/200)와 타임아웃·서킷 브레이커가 명확히 드러납니다.",
    },
    realWorldSystems: {
      title: "API Gateway 핵심 바운더리별 장애·보안 통제",
      headers: ["바운더리", "담당 기능", "게이트웨이 자체 응답 / 보안 조치"],
      rows: [
        [
          "프리 필터 (Pre-Filter)",
          "JWT 검증, 레이트 리미팅, `cacheable` GET 캐싱",
          "인증 실패 `401`, 한도 초과 `429 Too Many Requests`, 캐시 히트 `200 OK`",
        ],
        [
          "업스트림 프록시",
          "로드 밸런싱, 타임아웃, 서킷 브레이크, 헤더 주입",
          "브라우저 `X-User-Id` 삭제 후 인증 ID 주입, 서킷 오픈 시 즉시 오류 응답",
        ],
        [
          "포스트 필터 & 공통 요소",
          "공통 에러 포맷 변환, 응답 헤더, 로깅·메트릭·트레이싱",
          "응답 헤더에 `X-Request-Id` 포함, 구간별 ms(10ms/30ms) 트레이싱 기록",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "클라이언트가 HTTP 요청 헤더에 임의로 `X-User-Id: admin`을 실어 보냈을 때, 게이트웨이에서 어떤 처리를 하지 않으면 치명적인 권한 탈취 보안 사고가 날까요?",
        hint: "업스트림 프록시가 JWT 검증 결과를 헤더에 넣어 백단 서비스로 넘길 때의 선행 조건을 떠올려 보세요.",
        answer:
          "게이트웨이에서 브라우저(클라이언트)가 보낸 `X-User-Id` 헤더를 **먼저 삭제(Strip)**하지 않고 그대로 두거나 덮어쓰기에 실패하면, 백단 서비스가 위조된 사용자 ID를 신뢰해 타인의 권한으로 동작할 수 있습니다. 또한 백단 서비스 자체가 외부망에 노출되어 있으면 게이트웨이를 우회해 헤더를 위조할 수 있으므로 반드시 내부망에 배치해야 합니다.",
        backendTakeaway:
          "내부망 신뢰 헤더(`X-User-Id` 등)는 엣지 게이트웨이 진입 시 무조건 제거한 뒤 검증된 인증 컨텍스트로부터 새로 생성해 주입해야 합니다.",
      },
      {
        question:
          "운영 중 고객이 '결제 오류가 났다'며 문의했을 때 `X-Request-Id`와 분산 트레이싱(Tracing)은 각각 어떤 문제를 해결해 주나요?",
        hint: "고객 응대 시점의 로그 검색 키와, 전체 구간 중 느린 컴포넌트 식별을 구분해 보세요.",
        answer:
          "`X-Request-Id`는 게이트웨이 응답 헤더에도 내려주므로 고객이 화면에 뜬 ID를 알려주면 해당 요청이 거친 모든 서비스의 로그를 한 번에 검색하는 데 씁니다. 반면 트레이싱은 Trace ID와 함께 구간별 번호 및 소요 시간(예: 게이트웨이 10ms, 상품 서비스 30ms, 데이터 액세스 30ms)을 남겨 어느 구간이 병목인지 정량적으로 찾아냅니다.",
        backendTakeaway:
          "장애 대응에서는 `X-Request-Id`로 사건의 맥락(로그)을 모으고, 트레이싱 스팬으로 지연의 원인(구간별 latency)을 특정하는 이중 관측 체계가 효과적입니다.",
      },
    ],
    backToChapterId: "ch3-platform-consistency",
  },
  {
    slug: "lecture-25-game-ops-platform",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 25,
    imagePath: "/images/cs-slides/stage-6/lecture-25.jpg",
    flowSteps: [
      "통합 운영 포털 (게임 선택)",
      "비즈니스 기능 (라이브·CS·관제)",
      "플랫폼 공통 관리 기능",
      "게임 연동 인터페이스",
      "외부 시스템 (PG·FCM·빌링)",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554115",
    instructorName: "코딩하는기술사",
    title: "게임 서비스 통합 운영 플랫폼: 논리적 기능 구성도와 경계 설정",
    subtitle:
      "서버나 DB 같은 물리적 요소를 배제하고, 게임 연동·비즈니스 기능·플랫폼 공통 기능·통합 포털을 계층적으로 그룹화해 시스템의 논리적 책임을 한 장의 기능 구성도로 표현하는 방법을 살펴본다.",
    readingMinutes: 8,
    coreQuestion:
      "여러 장르의 게임(MMORPG, 수집형 RPG, 캐주얼)과 다양한 운영 담당자, 외부 연동 시스템이 얽힌 통합 운영 플랫폼을 포트폴리오나 설계 문서에서 '물리 인프라 나열' 없이 어떻게 논리적이고 설득력 있게 구조화할 수 있을까?",
    conceptCards: [
      {
        label: "LOGICAL VIEW · ABSTRACTION",
        title: "물리 요소 배제 & 기능 책임 중심",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "서버 스펙, 데이터베이스 종류, 네트워크 망 같은 물리적·기술적 구현 세부사항을 의도적으로 제외하고, 시스템이 제공하는 논리적 기능과 운영 대상 간 관계만 표현합니다.",
        backendImpact:
          "비즈니스 이해관계자(GM, CS, 기획)와 엔지니어가 기술 스택 논쟁 이전에 도메인 경계와 플랫폼의 책임 범위를 빠르게 합의할 수 있습니다.",
      },
      {
        label: "BOUNDARY · 4 CONTEXTS",
        title: "시스템을 둘러싼 4가지 경계 구분",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "중앙 플랫폼을 중심으로 ① 연동 대상 게임(다수 게임 수용), ② 사용자 그룹(GM·CS·QA·사업 기획 분석가), ③ 외부 연동 시스템(PG·구글 파이어베이스 푸시·소셜 감성 분석·빌링 결제 취소), ④ 플랫폼 내부 기능 경계로 구획합니다.",
        backendImpact:
          "각 경계(인바운드 게임, 사용자, 아웃바운드 외부 시스템)의 색상을 다르게 지정하면 플랫폼 안팎의 의존 방향과 통합 범위가 즉시 식별됩니다.",
      },
      {
        label: "GROUPING · BUSINESS CAPABILITY",
        title: "계층적 비즈니스 기능 그룹화",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "기능을 평면적으로 나열하지 않고 게임 연동 인터페이스 → 비즈니스 기능(라이브 관리 / 고객 지원·품질 관리 / 서비스 관제·데이터 분석) → 공통 기능 → 통합 포털 순으로 계층화합니다.",
        backendImpact:
          "MMORPG, 수집형 RPG, 캐주얼 게임 등 장르 성격에 따라 활성화 여부가 달라지는 개별 비즈니스 기능을 명확한 어댑터/모듈 단위로 분리할 수 있습니다.",
      },
      {
        label: "CORE · PLATFORM SHARED",
        title: "개별 기능과 플랫폼 공통 기능의 분리",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "게임 등록, 환경 관리, 통합 인증·권한, 운영 감사, 스케줄러처럼 게임 장르와 무관하게 모든 게임이 함께 쓰는 기능을 플랫폼 공통 관리 계층으로 분리합니다.",
        backendImpact:
          "신규 게임이 온보딩될 때마다 인증·권한·감사 로그·배치 스케줄러를 매번 새로 개발하지 않고 플랫폼 공통 코어에 태워 개발·운영 비용을 절감합니다.",
      },
    ],
    comparisonTable: {
      title: "게임 통합 운영 플랫폼 기능 계층 및 장르 종속성 비교",
      headers: ["기능 계층", "세부 기능 예시", "게임 성격(장르) 종속성"],
      rows: [
        ["통합 운영 포털", "운영자 로그인 후 대상 게임 선택·전환 UI", "공통 진입점 (선택 게임에 따라 메뉴 노출 변화)"],
        ["게임 운영 라이브 관리", "유저·계정 관리, 아이템·이벤트 관리", "높음 (MMORPG·수집형 RPG·캐주얼별로 상이)"],
        ["고객 지원 및 품질 관리", "CS 대응, 결제 이력 조회, QA 지원, 게임 로그 조사", "중간 (결제·로그 포맷 게임 연동 인터페이스 추상화)"],
        ["서비스 관제·데이터 분석", "실시간 모니터링, 게임 지표 분석, 운영 리포트", "중간 (지표 정의에 따라 확장 가능)"],
        ["플랫폼 공통 관리 기능", "게임 등록, 환경 관리, 통합 인증 권한, 운영 감사, 스케줄러", "없음 (모든 게임이 공유하는 불변 코어)"],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 다이어그램 설계 비법: 기능 구성도와 포트폴리오 전략",
      lead: "앞선 강의들이 시스템 구조와 동작 흐름(Sequence/Flow)을 다뤘다면, 25강에서는 이력서·포트폴리오에서 작성자의 논리적 사고 체계를 각인시키는 '기능 구성도' 작성법을 전수합니다.",
      points: [
        {
          title: "1. 표·텍스트 나열 대신 '계층화된 한 장의 그림'",
          detail:
            "코딩하는기술사는 '내가 설계하고 운용한 시스템에 어떤 기능들이 있는지를 텍스트나 표가 아닌 이런 그림 하나로 잘 표현할 수 있으면 훨씬 임팩트가 크다'고 강조합니다. 기능을 같은 수준으로 쭉 나열하지 않고 계층적으로 그룹화하는 순간 논리적 사고력이 드러납니다.",
        },
        {
          title: "2. 경계별 색상 구분으로 다중 테넌트·외부 연동 표현",
          detail:
            "플랫폼 위쪽에는 여러 게임이 꽂히는 모습, 아래쪽에는 GM·CS·QA·사업 기획 분석가, 좌우에는 PG사·파이어베이스 푸시·소셜 감성 분석·빌링 결제 취소 등 외부 연동 시스템을 배치합니다. 약 4가지 경계를 서로 다른 색으로 구분해 중앙 플랫폼이 여러 게임을 통합 수용한다는 맥락을 한눈에 보여 줍니다.",
        },
        {
          title: "3. 설계 원칙 박스와 '언제나 필수인 범례'",
          detail:
            "하단에는 플랫폼 설계 원칙과 핵심 기능을 요약하고 범례를 반드시 배치합니다. 코딩하는기술사는 '역시 범례는 항상 있는 게 좋습니다. 어떤 형태의 다이어그램이든'이라며, 기능 구성도에서도 색상·경계·화살표의 약속을 명시해야 오해가 없다고 짚습니다.",
        },
      ],
    },
    codeExample: {
      title: "게임 성격별 기능 플래그와 플랫폼 공통 코어 분리 모델",
      language: "typescript",
      code: `type GameGenre = "MMORPG" | "COLLECTIBLE_RPG" | "CASUAL";

interface PlatformCommonCapabilities {
  gameRegistry: true;
  environmentConfig: true;
  unifiedAuthAndRbac: true;
  operationAuditLog: true;
  centralScheduler: true;
}

interface GameDomainCapabilities {
  liveOps: { accountManagement: boolean; itemAndEventManagement: boolean };
  supportAndQa: { csTicket: boolean; paymentHistory: boolean; qaSupport: boolean; gameLogViewer: boolean };
  observabilityAndBi: { realtimeMonitoring: boolean; gameMetrics: boolean; opsReport: boolean };
}

interface ExternalIntegrations {
  pgPayment: boolean;
  firebasePush: boolean;
  socialSentimentAnalysis: boolean;
  billingCancelWebhook: boolean;
}

export interface GameOpsTenantProfile {
  gameId: string;
  genre: GameGenre;
  common: PlatformCommonCapabilities; // 모든 게임 공통 적용
  domain: GameDomainCapabilities;   // 게임 성격에 따라 선택적 활성화
  integrations: ExternalIntegrations;
}`,
      explanation:
        "기능 구성도의 계층적 그룹화를 코드 모델로 옮기면 플랫폼 공통 기능(`PlatformCommonCapabilities`)은 모든 게임이 공유하고, 라이브·CS·관제 등 비즈니스 기능(`GameDomainCapabilities`)은 게임 성격(MMORPG, 수집형 RPG, 캐주얼)에 따라 달라지는 경계가 깔끔하게 드러납니다.",
    },
    realWorldSystems: {
      title: "게임 통합 운영 플랫폼 외부 연동 및 이해관계자 매핑",
      headers: ["경계 영역", "대상 구성원 / 시스템", "플랫폼 연동 역할"],
      rows: [
        [
          "이해관계자 (포털 사용자)",
          "GM, CS, QA 개발자, 사업 기획 분석가",
          "통합 운영 포털에서 게임을 선택한 뒤 권한에 맞는 기능 수행",
        ],
        [
          "외부 연동 (결제·과금)",
          "PG사, 빌링(앱 과금) 결제 취소 연동",
          "결제 이력 조회 및 CS 환불·결제 취소 처리 연계",
        ],
        [
          "외부 연동 (알림·분석)",
          "구글 파이어베이스(FCM), 소셜 미디어 감성 분석",
          "운영 공지 앱 푸시 발송 및 유저 여론·이슈 지표 수집",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "기능 구성도(논리적 아키텍처)를 그릴 때 서버, 로드 밸런서, RDBMS 같은 물리적·기술적 요소를 의도적으로 빼는 이유는 무엇일까요?",
        hint: "이 다이어그램이 전달하려는 대상이 '인프라 토폴로지'인지 '시스템의 논리적 책임'인지 생각해 보세요.",
        answer:
          "기능 구성도의 목적은 물리적 배포 구조가 아니라 시스템이 제공하는 논리적 기능, 계층적 그룹화, 그리고 운영 대상(게임·담당자·외부 시스템)과의 책임 경계를 명확히 전달하는 것입니다. 물리 요소를 섞으면 핵심 비즈니스 기능 분류와 공통 기능 분리 의도가 흐려집니다.",
        backendTakeaway:
          "아키텍처 뷰는 목적에 따라 물리 뷰·흐름 뷰·논리(기능) 뷰를 분리해 그려야 각 장표가 선명한 메시지를 전달합니다.",
      },
      {
        question:
          "게임 통합 운영 플랫폼에서 '게임 등록·통합 인증 권한·운영 감사·스케줄러'를 '아이템·이벤트 관리'와 같은 그룹에 두지 않고 분리하는 설계적 이점은 무엇인가요?",
        hint: "MMORPG와 캐주얼 게임이 모두 필요한 기능과 게임마다 달라지는 기능을 구분해 보세요.",
        answer:
          "아이템·이벤트·QA 지원 같은 비즈니스 기능은 게임 장르(MMORPG, 수집형 RPG, 캐주얼)에 따라 존재 여부와 정책이 달라집니다. 반면 게임 등록, 환경 관리, 통합 인증 권한, 운영 감사, 스케줄러는 게임 성격과 무관한 플랫폼 공통 기능으로 분리해 두어야 다수 게임을 수용할 때 중복 개발 없이 일관된 거버넌스를 유지할 수 있습니다.",
        backendTakeaway:
          "멀티 테넌트 운영 플랫폼 설계의 핵심은 '테넌트 무관 코어(Common)'와 '테넌트 특화 모듈(Domain)'의 경계를 먼저 긋는 것입니다.",
      },
    ],
    backToChapterId: "ch3-platform-consistency",
  },
  {
    slug: "lecture-26-order-payment-state-machine",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 26,
    imagePath: "/images/cs-slides/stage-6/lecture-26.jpg",
    flowSteps: [
      "PAYMENT_PENDING / READY",
      "PROCESSING & PG 호출",
      "결과 분기 (성공·실패·UNKNOWN)",
      "Webhook·조회 API 복구",
      "중복/역전 방지 상태 확정",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554411",
    instructorName: "코딩하는기술사",
    title: "주문과 결제의 데이터 정합성: 상태 전이 다이어그램 설계",
    subtitle:
      "외부 PG 연동 시 타임아웃·응답 유실로 어긋나기 쉬운 주문 상태와 결제 시도 상태를 조합해 표현하고, UNKNOWN 미확정 상태와 Webhook·조회 API 복구 및 역전 방지 원칙까지 상태 전이 다이어그램으로 설계한다.",
    readingMinutes: 10,
    coreQuestion:
      "PG 결제 요청 중 네트워크 타임아웃이나 서버 장애로 응답을 받지 못했을 때, 실제 결제 성공 여부와 내부 DB 상태가 불일치하는 사고를 막으려면 상태를 어떻게 정의하고 어떤 복구 경로와 정합성 가드를 세워야 할까?",
    conceptCards: [
      {
        label: "STATE PAIR · TRANSACTION",
        title: "주문 상태 & 결제 시도 상태의 트랜잭션 결합",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "주문 생성 시 주문은 `PAYMENT_PENDING`, 결제는 `READY`로 시작해 PG 호출 직전 `PROCESSING`과 결제 식별자를 기록하고, 성공 시 주문 `PAID` + 결제 `SUCCEEDED`를 하나의 DB 트랜잭션으로 묶어 반영합니다.",
        backendImpact:
          "두 상태 중 하나만 커밋되는 반쪽 성공을 원천 차단하며, 결제 실패(`FAILED`) 시에는 주문 상태를 `PAYMENT_PENDING`으로 유지해 사용자가 다른 수단으로 재시도할 수 있게 합니다.",
      },
      {
        label: "CORE INSIGHT · UNKNOWN",
        title: "미확정(UNKNOWN)과 실패(FAILED)의 엄격한 분리",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "타임아웃이나 응답 유실로 PG 결과를 알 수 없을 때는 절대 실패로 간주하지 않고 `UNKNOWN` 상태로 전이시킵니다. 실제로는 PG 쪽에서 이미 결제가 승인됐을 수 있기 때문입니다.",
        backendImpact:
          "만약 응답 유실을 곧바로 `FAILED`로 처리하면 고객 카드에서는 돈이 빠져나갔는데 주문은 미결제 상태인 치명적 CS/정산 장애로 이어집니다.",
      },
      {
        label: "RECOVERY · WEBHOOK & POLLING",
        title: "UNKNOWN & 장기 PROCESSING 복구 경로",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`UNKNOWN` 건뿐 아니라 서버 장애·로컬 DB 저장 실패로 `PROCESSING`에 오래 머문 건까지 복구 대상에 포함해, Webhook과 결제 조회 API로 PG의 실제 결과를 확인해 확정합니다.",
        backendImpact:
          "조회 시점에도 PG 결과가 불확실하면 즉시 단정 짓지 않고 일정 시간 후 재확인 스케줄을 타게 하여 최종 일관성(Eventual Consistency)을 안전하게 달성합니다.",
      },
      {
        label: "GUARD · IDEMPOTENCY & ORDERING",
        title: "중복 반영 및 늦은 응답 덮어쓰기 방지",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Webhook과 배치 조회 API가 동시에 도착하거나 지연된 과거 응답이 뒤늦게 도착하더라도, 이미 확정된(`SUCCEEDED`/`FAILED`) 상태를 덮어쓰지 않고 중복 반영을 막아야 합니다.",
        backendImpact:
          "상태 머신 기반의 조건부 UPDATE(`WHERE status IN ('PROCESSING', 'UNKNOWN')`)를 적용하면 동시성 경합이나 네트워크 지연 역전 상황에서도 정합성이 깨지지 않습니다.",
      },
    ],
    comparisonTable: {
      title: "결제 결과 3가지 분기 및 장기 PROCESSING 상태 처리 전략",
      headers: ["발생 상황", "주문 상태", "결제 시도 상태", "후속 처리 및 정합성 원칙"],
      rows: [
        ["주문 생성 및 PG 호출 전", "PAYMENT_PENDING", "READY → PROCESSING", "PG 호출 전 결제 식별자 선기록 필수"],
        ["PG 결제 성공 확정", "PAID", "SUCCEEDED", "단일 DB 트랜잭션으로 주문·결제 동시 커밋"],
        ["PG 결제 명시적 실패", "PAYMENT_PENDING", "FAILED", "주문은 대기 유지(재결제 가능)"],
        ["타임아웃 · 응답 유실", "PAYMENT_PENDING", "UNKNOWN", "실패 처리 금지! Webhook·결제 조회 API로 복구"],
        ["서버 장애 · DB 저장 실패", "PAYMENT_PENDING", "PROCESSING (장기 체류)", "배치/모니터링 복구 대상에 포함해 PG 조회"],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 다이어그램 설계 비법: 상태 중심의 정합성 표현",
      lead: "26강은 컴포넌트 간 호출 화살표 대신 '상태와 전이 조건'을 주인공으로 삼아, 복잡한 결제 예외 흐름을 한눈에 검증하게 만드는 상태 전이 다이어그램 기법을 다룹니다.",
      points: [
        {
          title: "1. 상단 문제 상황 선제시로 복구 경로의 당위성 확보",
          detail:
            "다이어그램 맨 위에 PG 연동 시 타임아웃이나 응답 유실로 실제 결제 결과와 내부 인식이 어긋나는 대표 문제 상황을 먼저 제시합니다. 독자가 왜 `UNKNOWN` 상태와 점선 복구 화살표가 필요한지 납득한 상태에서 상태 머신을 읽게 됩니다.",
        },
        {
          title: "2. 두 엔티티 상태를 하나의 상자에 조합해 정합성 직관화",
          detail:
            "주문 상태(`PAYMENT_PENDING`, `PAID`)와 결제 시도 상태(`READY`, `PROCESSING`, `SUCCEEDED`, `FAILED`, `UNKNOWN`)를 별도 그래프로 쪼개지 않고 하나의 상태 박스 안에 쌍(Pair)으로 묶어 표현합니다. 덕분에 두 데이터의 결합 관계와 단일 트랜잭션 경계가 직관적으로 드러납니다.",
        },
        {
          title: "3. 색상(진행·성공·미확정·실패)과 선 스타일(실선 vs 점선) 구분",
          detail:
            "진행·성공·미확정·실패 상태를 색상으로 분리해 위험 지점(`UNKNOWN`)을 즉시 눈에 띄게 만들고, 정상 처리 흐름은 실선, Webhook·결제 조회 API를 통한 복구 전이는 점선으로 구분해 기본 경로와 예외 복구 경로가 뒤섞이지 않게 설계했습니다.",
        },
      ],
    },
    codeExample: {
      title: "UNKNOWN 복구 시 중복 반영 및 확정 상태 덮어쓰기 방지 SQL/트랜잭션 패턴",
      language: "sql",
      code: `-- 1. 결제 성공 확정 시: 주문(PAID) + 결제(SUCCEEDED) 단일 트랜잭션 & 상태 가드
BEGIN;

-- 이미 SUCCEEDED/FAILED로 확정된 건은 절대 덮어쓰지 않는다 (늦은 응답·중복 Webhook 방어)
UPDATE payment_attempts
SET status = 'SUCCEEDED',
    pg_confirmed_at = NOW(),
    updated_at = NOW()
WHERE payment_id = :paymentId
  AND status IN ('PROCESSING', 'UNKNOWN');

-- 위 UPDATE가 실제로 1건을 전이시킨 경우에만 주문을 PAID로 확정
UPDATE orders
SET status = 'PAID',
    updated_at = NOW()
WHERE order_id = :orderId
  AND status = 'PAYMENT_PENDING';

COMMIT;

-- 2. 복구 배치 대상 조회: UNKNOWN 이거나 PROCESSING에 일정 시간 이상 머무른 건
SELECT payment_id, order_id, status, updated_at
FROM payment_attempts
WHERE status = 'UNKNOWN'
   OR (status = 'PROCESSING' AND updated_at < NOW() - INTERVAL '3 minutes');`,
      explanation:
        "코딩하는기술사가 강조한 '동일 결제 결과의 중복 반영 방지'와 '늦게 도착한 결과가 이미 확정된 상태를 덮어쓰지 않도록 하는 설계'를 SQL 조건부 상태 전이(`WHERE status IN ('PROCESSING', 'UNKNOWN')`)와 복구 대상 쿼리로 구현한 예시입니다.",
    },
    realWorldSystems: {
      title: "상태 전이 다이어그램이 빛을 발하는 도메인 및 실무 체크포인트",
      headers: ["적용 도메인", "핵심 상태 불일치 위험", "실무 설계 포인트"],
      rows: [
        [
          "주문 · 결제 (PG 연동)",
          "타임아웃·응답 유실 시 승인 여부를 알 수 없음",
          "`UNKNOWN` 분리 + `PROCESSING` 장기 체류건 Webhook/조회 API 복구",
        ],
        [
          "배송 · 물류 연동",
          "외부 택배사 상태 웹훅 지연·역전 도착",
          "허용된 상태 전이 매트릭스 검증으로 역방향 상태 덮어쓰기 차단",
        ],
        [
          "예약 · 재고 차감",
          "예약 확정 직후 네트워크 단절로 중복 결제 시도",
          "결제 식별자 선기록 + 멱등한 단일 트랜잭션 상태 확정",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "PG 결제 API 호출 중 5초 타임아웃이 발생했을 때, 왜 결제 시도 상태를 곧바로 `FAILED`로 바꾸지 않고 `UNKNOWN`이라는 별도 상태를 두어야 할까요?",
        hint: "우리 서버가 타임아웃으로 연결을 끊었더라도 PG 서버 내부에서는 이미 승인 처리가 끝났을 가능성을 생각해 보세요.",
        answer:
          "네트워크 타임아웃이나 응답 유실은 '결제가 실패했다'는 뜻이 아니라 '결과를 알 수 없다'는 뜻입니다. 실제로 PG에서는 결제가 정상 승인되었을 수 있으므로, `UNKNOWN`을 `FAILED`와 명확히 구분해 두고 Webhook이나 결제 조회 API로 실제 결과를 확인한 뒤에야 내부 상태를 확정해야 금전 사고를 막을 수 있습니다.",
        backendTakeaway:
          "외부 시스템 연동에서 '실패 확인(Confirmed Failure)'과 '결과 미수신(Unknown)'을 분리하는 것은 분산 트랜잭션 정합성의 출발점입니다.",
      },
      {
        question:
          "복구 대상에 `UNKNOWN` 상태뿐만 아니라 `PROCESSING` 상태가 오래 머무는 결제 건까지 함께 포함해야 하는 이유는 무엇인가요?",
        hint: "PG 호출 도중이나 응답을 받은 직후 우리 애플리케이션 서버가 갑자기 죽거나 로컬 DB 저장에 실패한 경우를 떠올려 보세요.",
        answer:
          "PG를 호출하기 직전 `PROCESSING`으로 저장한 뒤, 응답을 받아 `UNKNOWN`이나 `SUCCEEDED`로 미처 업데이트하기 전에 서버 장애(OOM, Pod 종료)나 로컬 DB 저장 실패가 발생하면 영구적으로 `PROCESSING`에 고립되기 때문입니다. 따라서 일정 시간 이상 `PROCESSING`에 머문 건도 Webhook/조회 API 복구 대상에 반드시 포함해야 합니다.",
        backendTakeaway:
          "외부 호출 전 `PROCESSING` + 식별자를 선기록하고, 장기 체류 `PROCESSING` 건을 복구 배치에 태워야 프로세스 크래시 시에도 고아 결제를 회수할 수 있습니다.",
      },
    ],
    backToChapterId: "ch3-platform-consistency",
  },
  {
    slug: "lecture-27-kafka-retry-dlq",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 27,
    imagePath: "/images/cs-slides/stage-6/lecture-27.jpg",
    flowSteps: [
      "주문 이벤트 소비 & 택배 API 호출",
      "오류 분류 (재시도 가능/불가)",
      "Retry Topics 백오프 (10s→1m→10m)",
      "DLQ (Dead Letter Topic) 격리",
      "원인 분석 후 1차 Retry 재발행",
      "발행 확인 후 오프셋 커밋·멱등성",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554464",
    instructorName: "코딩하는기술사",
    title: "Kafka 메시지 재시도와 DLQ: 실패 유형별 경로와 비차단 복구",
    subtitle:
      "비동기 이벤트 처리 중 발생하는 오류를 재시도 가능/불가로 분류해 Non-blocking Retry 토픽(백오프·Jitter)과 DLT(DLQ)로 격리하고, 오프셋 커밋 순서와 멱등성까지 한 장의 동작 경로 다이어그램으로 설계한다.",
    readingMinutes: 10,
    coreQuestion:
      "Kafka 컨슈머가 외부 택배사 API 호출에 실패했을 때, 정상 메시지 소비를 블로킹하지 않으면서 일시적 장애는 지연 재시도로 회복시키고 영구적 오류는 안전하게 격리·재처리하려면 토픽 파이프라인과 오프셋 커밋 순서를 어떻게 설계해야 할까?",
    conceptCards: [
      {
        label: "CLASSIFICATION · ERROR TYPE",
        title: "재시도 가능 오류 vs 재시도 불가 오류",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "네트워크 타임아웃·외부 API 일시 장애처럼 재시도 시 성공 가능성이 있는 오류는 재시도 토픽으로 보내고, 메시지 포맷 오류·필수 데이터 누락은 재시도를 생략해 즉시 DLQ로 격리합니다.",
        backendImpact:
          "모든 실패를 동일하게 무한 재시도하면 복구 불가능한 독성 메시지(Poison Pill)가 불필요한 API 트래픽과 리소스 고갈을 유발하는 것을 막습니다.",
      },
      {
        label: "RETRY · NON-BLOCKING & BACKOFF",
        title: "비차단 재시도 토픽과 백오프 + Jitter",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "원본 토픽 컨슈머가 대기하지 않도록 별도 `Retry Topics`(예: 1차 10초 → 2차 1분 → 3차 10분)로 넘기며, 대기 시간을 점차 늘리는 백오프에 무작위 지연(Jitter)을 더해 동시 몰림을 완화합니다.",
        backendImpact:
          "특정 외부 장애 건 때문에 같은 파티션 뒤쪽에 줄 서 있는 정상 주문·배송 메시지들까지 함께 지연(Head-of-Line Blocking)되는 문제를 피할 수 있습니다.",
      },
      {
        label: "ISOLATION · DLQ / DLT",
        title: "Dead Letter Topic 격리와 운영 복구",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "최대 재시도 횟수를 소진하거나 재시도 불가 오류가 발생하면 원본 메시지와 실패 원인을 함께 `DLT`에 보관하며, 운영자가 원인 해결 후 첫 재시도 토픽으로 재발행하거나 제외 사유를 기록합니다.",
        backendImpact:
          "장애 메시지를 유실하지 않으면서도 운영팀이 실패 원인을 사후 분석해 안전하게 재투입(Replay)할 수 있는 가시성을 제공합니다.",
      },
      {
        label: "RELIABILITY · COMMIT & IDEMPOTENCY",
        title: "오프셋 커밋 순서와 배송 요청 ID 멱등성",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "실패한 메시지는 재시도 토픽 또는 DLQ 발행이 성공한 것을 확인한 뒤에 소비 오프셋을 커밋해야 유실이 없으며, 중복 전달에 대비해 배송 요청 ID 기반 멱등성을 보장해야 합니다.",
        backendImpact:
          "At-least-once 전달과 재처리 과정에서 같은 메시지가 두 번 처리되더라도 외부 택배사 API에 중복 배송이 등록되지 않도록 방어할 수 있습니다.",
      },
    ],
    comparisonTable: {
      title: "Kafka 실패 유형별 라우팅 및 처리 특성 비교",
      headers: ["실패 유형", "대표 원인", "이동 경로", "핵심 운영·설계 포인트"],
      rows: [
        ["정상 처리", "외부 택배사 API 200 OK", "처리 완료 → 오프셋 커밋", "기본 정상 경로 (파란색 표현)"],
        ["재시도 가능 오류", "네트워크 타임아웃, 외부 API 일시 장애", "1차(10s) → 2차(1m) → 3차(10m) Retry Topics", "비차단(Non-blocking) + 백오프 + Jitter, 순서 미보장 가능"],
        ["재시도 불가 오류", "메시지 형식 오류, 필수 데이터 누락", "재시도 생략 → 즉시 DLQ(DLT)", "원본 메시지 + 실패 정보 함께 저장해 원인 분석"],
        ["재시도 한도 소진", "3차 재시도까지 외부 장애 지속", "DLQ(DLT)로 최종 격리", "원인 해결 후 운영자가 1차 Retry Topic으로 재발행"],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 다이어그램 설계 비법: 동작 관점 그룹화와 색상 경로",
      lead: "27강은 정상 처리·재시도·DLQ 격리·운영 복구라는 복잡한 분기 흐름을 하나의 그림 안에 명쾌하게 담아내는 추상화와 시각적 구분 전략을 보여 줍니다.",
      points: [
        {
          title: "1. 구성요소가 아닌 '동작 관점'의 영역 구분",
          detail:
            "서버나 브로커 단위로 박스를 나누지 않고 '최초 처리', '재시도(Retry)', 'DLQ 및 재처리'라는 동작 단계 관점으로 영역을 그룹화합니다. 덕분에 메시지가 생애 주기 동안 어떤 상태를 거쳐 이동하는지 스토리처럼 읽힙니다.",
        },
        {
          title: "2. 반복 토픽의 적절한 추상화로 복잡도 제어",
          detail:
            "1차 10초, 2차 1분, 3차 10분 재시도 토픽과 공통 처리 로직을 매 단계마다 똑같은 도형으로 중복해서 그리면 다이어그램이 순식간에 거미줄이 됩니다. 코딩하는기술사는 반복되는 구성요소를 간결하게 추상화해 핵심 분기만 남기라고 조언합니다.",
        },
        {
          title: "3. 4색 경로 구분 + 하단 핵심 원칙 분리 배치",
          detail:
            "정상 처리(파란색), 재시도(주황색), 실패 격리(붉은색), 운영 복구(초록색) 4가지 색상으로 메시지 이동 경로를 직관적으로 분리했습니다. 또한 오프셋 커밋 순서(유실 방지), 백오프·Jitter, 멱등성(중복 방지), 순서 미보장 제약은 하단에 별도 보조 영역으로 떼어내 그림의 가독성을 지킵니다.",
        },
      ],
    },
    codeExample: {
      title: "Spring Kafka Non-Blocking Retry(백오프) + DLT 격리 + 멱등성 가드",
      language: "java",
      code: `@Service
public class DeliveryOrderConsumer {

    private final DeliveryApiClient deliveryApiClient;
    private final IdempotencyRepository idempotencyRepo;

    @RetryableTopic(
        attempts = "4", // 최초 1회 + 재시도 3회 (예: 10s -> 1m -> 10m 백오프)
        backoff = @Backoff(delay = 10_000, multiplier = 6.0, random = true), // Backoff + Jitter
        exclude = { InvalidOrderPayloadException.class }, // 재시도 불가 오류는 즉시 DLT 전송
        dltTopicSuffix = "-dlt"
    )
    @KafkaListener(topics = "order-created", groupId = "delivery-consumer")
    public void consume(OrderCreatedEvent event) {
        // 1. 배송 요청 ID 기반 멱등성 체크 (중복 소비 및 외부 택배사 중복 등록 방지)
        if (idempotencyRepo.alreadySucceeded(event.deliveryRequestId())) {
            return;
        }
        // 2. 외부 택배사 API 호출 (성공 시 프레임워크가 Retry/DLT 미발행, 실패 시 다음 토픽 발행 후 오프셋 커밋)
        deliveryApiClient.registerShipment(event);
        idempotencyRepo.markSucceeded(event.deliveryRequestId());
    }

    @DltHandler
    public void handleDlt(OrderCreatedEvent event, @Header(KafkaHeaders.EXCEPTION_MESSAGE) String reason) {
        // 원본 메시지와 실패 원인을 함께 격리·저장하여 운영자 분석 및 1차 Retry 재발행 지원
        idempotencyRepo.recordDeadLetter(event.deliveryRequestId(), event, reason);
    }
}`,
      explanation:
        "강의에서 참고 자료로 제시한 Spring Kafka의 Non-Blocking Retries 패턴입니다. `exclude`로 재시도 불가 오류를 즉시 DLT로 보내고, `random = true`로 Jitter가 섞인 백오프를 적용하며, 배송 요청 ID 기반 멱등성 체크로 중복 전달에 대비합니다.",
    },
    realWorldSystems: {
      title: "Kafka 비차단 재시도 아키텍처의 트레이드오프와 제약사항",
      headers: ["설계 요소", "기대 효과", "반드시 인지해야 할 제약/주의점"],
      rows: [
        [
          "Non-blocking Retry Topics",
          "파티션 내 정상 메시지 소비 지연(Blocking) 방지",
          "재시도 토픽으로 빠진 메시지는 원본 메시지 간 처리 순서(Ordering)가 유지되지 않음",
        ],
        [
          "Backoff + Jitter",
          "일시 장애 복구 기회 확보 및 재시도 트래픽 스파이크 완화",
          "지연 시간 제어 구현과 토픽 수 증가에 따른 운영·모니터링 비용 증가",
        ],
        [
          "발행 확인 후 오프셋 커밋",
          "컨슈머 크래시 시 재시도/DLQ 대상 메시지 유실 방지",
          "커밋 직전 장애 시 중복 소비가 가능하므로 Consumer·외부 API 멱등성 설계 필수",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "동일한 Kafka 컨슈머 스레드 안에서 `Thread.sleep(60_000)`으로 1분 대기 후 재시도하는 Blocking 방식 대신, 별도 `Retry Topics`로 넘기는 Non-blocking Retry 방식을 쓰는 핵심 이유는 무엇인가요?",
        hint: "같은 파티션 뒤에 대기 중인 수만 건의 정상 주문 메시지가 어떻게 될지 생각해 보세요.",
        answer:
          "Blocking 방식은 한 메시지가 실패해 10초·1분·10분을 기다리는 동안 해당 파티션의 오프셋이 멈춰 뒤에 있는 모든 정상 메시지 처리까지 함께 마비됩니다. 반면 비차단 재시도(Non-blocking Retry)는 실패한 메시지를 별도 재시도 토픽으로 넘기고 원본 컨슈머는 즉시 오프셋을 커밋해 다음 정상 메시지를 계속 소비하므로 전체 처리량을 지킬 수 있습니다.",
        backendTakeaway:
          "비차단 재시도를 채택하면 가용성과 처리량은 크게 올라가지만, 재시도 건과 후속 정상 건 사이의 엄격한 순서 보장은 포기해야 하므로 도메인 적합성을 먼저 따져야 합니다.",
      },
      {
        question:
          "실패한 메시지를 재시도 토픽이나 DLQ로 보낼 때, '원본 토픽의 오프셋 커밋'과 '재시도 토픽/DLQ 프로듀서 발행' 중 무엇이 반드시 먼저 성공 확인되어야 하며 그 이유는 무엇인가요?",
        hint: "두 작업 사이에 컨슈머 애플리케이션이 갑자기 죽는 최악의 타이밍을 대입해 보세요.",
        answer:
          "반드시 재시도 토픽 또는 DLQ로의 **발행 성공(Ack)을 확인한 뒤**에 원본 소비 오프셋을 커밋해야 합니다. 만약 오프셋을 먼저 커밋하고 발행 직전에 장애가 나면 메시지가 영구 유실됩니다. 반대로 발행 성공 후 커밋 전에 죽으면 재기동 시 중복 소비될 수 있으나, 이는 배송 요청 ID 기반 멱등성으로 안전하게 방어할 수 있습니다.",
        backendTakeaway:
          "분산 메시징 파이프라인에서는 '유실'보다 '중복 후 멱등 처리'가 훨씬 복구 가능한 실패 모드입니다.",
      },
    ],
    backToChapterId: "ch4-resilience-ai",
  },
  {
    slug: "lecture-28-rag-ai-consultation",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 28,
    imagePath: "/images/cs-slides/stage-6/lecture-28.jpg",
    flowSteps: [
      "문서 색인 (추출→청킹→임베딩→저장)",
      "고객 질문 접수 & 동일 모델 임베딩",
      "Vector DB 검색 (Top-3 청크·출처)",
      "프롬프트 보강 (지시·문맥·질문)",
      "LLM 답변 생성 & 출처 반환",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=554465",
    instructorName: "코딩하는기술사",
    title: "RAG 기반 AI 상담 서비스: 이원화된 데이터 파이프라인 표현",
    subtitle:
      "쇼핑몰 반품·환불 정책과 FAQ를 검색 증강 생성(RAG)으로 연결할 때, 실행 시점이 다른 '문서 색인(Indexing)'과 '실시간 검색·생성(Retrieval & Generation)' 두 흐름을 하나의 다이어그램에 명확히 담아내는 방법을 해부한다.",
    readingMinutes: 9,
    coreQuestion:
      "문서 추가·변경 시 비정기적으로 실행되는 색인 파이프라인과 고객 질문마다 실시간으로 동작하는 검색·생성 파이프라인을 어떻게 일관된 벡터 공간으로 연결하고, 두 이질적인 흐름을 한 장의 아키텍처 다이어그램으로 혼선 없이 표현할 수 있을까?",
    conceptCards: [
      {
        label: "PHASE 1 · INDEXING",
        title: "문서 색인 파이프라인 (사전 준비)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "문서가 추가·변경될 때 실행되며 텍스트 추출 → 청크 분할(Chunking) → 청크 임베딩(Embedding)을 거쳐 청크 원문·임베딩 벡터·출처 정보를 함께 Vector DB에 저장합니다.",
        backendImpact:
          "청크 원문과 출처 메타데이터를 벡터와 같이 저장해야 검색 후 LLM 프롬프트에 근거 문맥을 넣고 고객에게 참조 출처까지 돌려줄 수 있습니다.",
      },
      {
        label: "SHARED INVARIANT · EMBEDDING",
        title: "동일 임베딩 모델 & Vector DB 공유",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "고객 질문이 상담 API에 들어오면 문서 색인에 사용한 것과 반드시 동일한 임베딩 모델로 질문을 벡터화한 뒤, 공유된 Vector DB에서 의미적으로 가장 가까운 Top-3 청크를 검색합니다.",
        backendImpact:
          "색인 모델과 질문 모델이 다르면 벡터 공간(좌표계) 자체가 어긋나 의미 검색이 실패하므로, 임베딩 모델 버전 교체가 곧 전체 문서 재색인(Re-indexing)으로 이어집니다.",
      },
      {
        label: "PHASE 2 · AUGMENTATION",
        title: "프롬프트 구성 (지시 + 문맥 + 질문)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "RAG의 핵심 단계로, 제공된 문서를 근거로 답하라는 지시(Instruction), 검색된 Top-3 청크 원문과 출처(Context), 고객의 원본 질문(Question) 세 가지를 결합해 LLM에 전달합니다.",
        backendImpact:
          "내부 정책 변경 시 모델 파인튜닝 없이 Vector DB 색인 갱신만으로 최신 반품·배송 안내를 반영할 수 있으며 환각(Hallucination)을 줄입니다.",
      },
      {
        label: "PHASE 3 · GENERATION & LIMIT",
        title: "답변 생성과 정확성 한계 인지",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "LLM이 보강된 프롬프트를 바탕으로 답변과 참조 문서 출처를 고객에게 제공하지만, 관련 문서를 근거로 주더라도 LLM 생성 답변의 정확성이 100% 보장되지는 않습니다.",
        backendImpact:
          "다이어그램의 표현 범위를 기본 벡터 유사도 검색 RAG로 명확히 한정하고, 하이브리드 검색·재랭킹(Reranking)·접근 권한·품질 평가는 별도 고도화 과제로 관리해야 합니다.",
      },
    ],
    comparisonTable: {
      title: "RAG 내 두 데이터 파이프라인(문서 색인 vs 검색·생성) 비교",
      headers: ["비교 항목", "문서 색인 (Indexing)", "검색 · 생성 (Retrieval & Generation)"],
      rows: [
        ["실행 시점 및 목적", "문서 추가·변경 시 사전 준비(배치/이벤트)", "고객 질문 접수 시 실시간 온디맨드 응답"],
        ["입력 데이터", "쇼핑몰 반품·환불 정책, 배송 안내, FAQ 원문", "고객 자연어 질문 + 검색된 Top-3 청크·출처"],
        ["핵심 처리 단계", "추출 → 청크 분할 → 임베딩 → Vector DB 저장", "질문 임베딩 → Top-3 검색 → 프롬프트 보강 → LLM 생성"],
        ["공통 의존 요소", "동일한 임베딩 모델 & Vector DB (쓰기)", "동일한 임베딩 모델 & Vector DB (읽기)"],
        ["다이어그램 색상·영역", "사전 색인 그룹 영역 & 색인 전용 색상", "실시간 질의·응답 그룹 영역 & 검색·생성 전용 색상"],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 다이어그램 설계 비법: 다중 시점 흐름의 통합 표현",
      lead: "28강은 실행 시점과 주기가 전혀 다른 두 파이프라인을 한 화면에 그리면서도 독자가 헷갈리지 않게 만드는 그룹화·도형 규칙·역할 분리 기법을 제시합니다.",
      points: [
        {
          title: "1. 처리 목적별 영역 그룹화 + 공통 컴포넌트 연결",
          detail:
            "사전 '문서 색인' 영역과 실시간 '검색·생성' 영역을 물리적으로 분리된 박스로 그룹화하되, 두 과정이 공유하는 '임베딩 모델'과 'Vector DB'의 연결 관계를 명확히 교차 배치합니다. 덕분에 서로 다른 실행 시점의 흐름이 어디서 만나는지 즉시 보입니다.",
        },
        {
          title: "2. 도형·색상 의미 부여 + 구체적 데이터 예시 삽입",
          detail:
            "처리 단계, 시스템 구성요소, 데이터를 서로 다른 도형으로 구분하고 색인 흐름과 질문·답변 흐름에 다른 색상을 부여합니다. 여기에 추상적 화살표만 두지 않고 실제 청크 원문(반품·환불 정책), 임베딩 벡터, 출처 정보, 고객 질문·답변 예시를 그려 넣어 직관성을 극대화합니다.",
        },
        {
          title: "3. 그림(구조·흐름)과 하단 설명(설계 판단·제외 범위)의 역할 분리",
          detail:
            "코딩하는기술사는 '그림은 시스템의 구조와 동작 흐름을 보여 주고, 하단 설명 영역은 동일 임베딩 모델 사용 이유, 청크 크기 고려사항, 문서 갱신 정책처럼 그림만으로 드러나지 않는 설계 판단을 전달한다'고 강조합니다. 또한 상세 청킹·하이브리드 검색·재랭킹·권한 관리·품질 평가는 표현 범위에서 제외했음을 명시해 기대치를 조율합니다.",
        },
      ],
    },
    codeExample: {
      title: "동일 임베딩 모델을 공유하는 RAG 색인 & Top-3 검색·생성 파이프라인",
      language: "python",
      code: `from typing import List, Dict

# 1. 문서 색인 파이프라인 (문서 추가·변경 시 실행)
def index_documents(raw_docs: List[Dict], embed_model, vector_db) -> None:
    for doc in raw_docs:
        text = extract_text(doc["content"])
        for idx, chunk in enumerate(split_into_chunks(text, chunk_size=500)):
            vector = embed_model.encode(chunk)  # 색인용 임베딩 모델
            vector_db.upsert({
                "id": f"{doc['doc_id']}#{idx}",
                "vector": vector,
                "chunk_text": chunk,           # 프롬프트 문맥용 원문 함께 저장
                "source": doc["source_title"], # 답변 출처 반환용 메타데이터
            })

# 2. 실시간 검색·생성 파이프라인 (고객 질문 시 실행)
def answer_customer_question(question: str, embed_model, vector_db, llm) -> Dict:
    # 반드시 문서 색인에 사용한 것과 동일한 임베딩 모델 사용
    query_vector = embed_model.encode(question)
    top_chunks = vector_db.similarity_search(query_vector, top_k=3)

    context = "\\n".join(
        f"[{item['source']}] {item['chunk_text']}" for item in top_chunks
    )
    prompt = (
        "Instruction: 제공된 문서(Context)만을 근거로 정확하고 친절하게 답변하세요.\\n"
        f"Context:\\n{context}\\n"
        f"Question: {question}"
    )
    answer = llm.generate(prompt)
    return {"answer": answer, "sources": [c["source"] for c in top_chunks]}`,
      explanation:
        "강의에서 다룬 5단계 흐름(① 색인 → ② 질문 임베딩 → ③ Top-3 검색 → ④ Instruction·Context·Question 프롬프트 보강 → ⑤ 답변 및 출처 반환)과 동일 임베딩 모델 제약 조건을 그대로 반영한 파이프라인 코드입니다.",
    },
    realWorldSystems: {
      title: "기본 RAG 다이어그램 범위 vs 프로덕션 고도화 고려사항",
      headers: ["영역", "기본 RAG 설계 (28강 범위)", "실무 확장 시 추가 검토 요소 (범위 외)"],
      rows: [
        [
          "문서 분할 (Chunking)",
          "적절한 크기의 청크로 분할 후 원문·출처 저장",
          "문맥 경계 보존용 Overlap, 표/정책 문서 구조 기반 시맨틱 청킹",
        ],
        [
          "검색 (Retrieval)",
          "Vector DB 단일 유사도 검색 (Top-3)",
          "키워드(BM25) + 벡터 하이브리드 검색 및 Reranking 모델 도입",
        ],
        [
          "보안 및 품질",
          "프롬프트 지시로 근거 기반 답변 유도 및 출처 표기",
          "사용자별 문서 접근 권한 필터링, 환각·정확도 정량 평가 파이프라인",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "RAG 시스템에서 문서 청크를 저장할 때 사용했던 임베딩 모델과, 고객 질문을 벡터로 바꿀 때 사용하는 임베딩 모델을 서로 다른 최신 모델로 섞어 쓰면 어떤 문제가 발생할까요?",
        hint: "Vector DB의 유사도 검색(코사인 유사도 등)이 전제하는 수학적 공간을 떠올려 보세요.",
        answer:
          "임베딩 모델마다 텍스트를 매핑하는 고차원 벡터 공간의 좌표계와 차원·의미 분포가 다릅니다. 색인과 질문에 서로 다른 모델을 쓰면 같은 의미를 가진 문장이라도 전혀 다른 위치에 놓여 Vector DB 유사도 검색에서 엉뚱한 문서가 검색되거나 실패합니다. 따라서 반드시 동일 모델을 써야 하며, 모델을 교체할 때는 기존 문서 전체를 재색인해야 합니다.",
        backendTakeaway:
          "임베딩 모델 버전은 Vector DB 스키마의 일부로 취급해 인덱스 메타데이터와 함께 버전 관리 및 무중단 재색인 파이프라인을 준비해야 합니다.",
      },
      {
        question:
          "RAG 파이프라인에서 LLM에게 관련 정책 문서(Top-3)를 프롬프트 Context로 제공했는데도 불구하고, 운영 환경에서 별도의 안전장치나 검증이 여전히 필요한 이유는 무엇인가요?",
        hint: "코딩하는기술사가 강의 마무리에서 강조한 LLM 답변 정확성 경고를 떠올려 보세요.",
        answer:
          "관련 문서를 검색해 근거로 제공하더라도 LLM이 문맥을 오독하거나 지시를 벗어나 환각(Hallucination)을 일으킬 가능성을 완전히 배제할 수 없어 답변 정확성이 100% 보장되지 않기 때문입니다. 또한 기본 벡터 검색만으로는 경계 조건이나 최신 문서 갱신 누락에 취약할 수 있으므로 출처 링크 제공, 도메인 가드레일, 답변 품질 평가 체계가 함께 따라와야 합니다.",
        backendTakeaway:
          "RAG는 LLM의 환각을 크게 낮춰 주는 강력한 패턴이지만 '무오류 보장 장치'가 아니므로 출처(Source) 반환과 사후 품질 평가를 기본 설계에 포함해야 합니다.",
      },
    ],
    backToChapterId: "ch4-resilience-ai",
  },
];
