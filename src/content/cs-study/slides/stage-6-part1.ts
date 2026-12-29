import type { CsSlideDeepDive } from "../types";

export const STAGE_6_PART1_DEEP_DIVES: readonly CsSlideDeepDive[] = [
  {
    slug: "lecture-17-aws-api-versioning",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 17,
    imagePath: "/images/cs-slides/stage-6/lecture-17.jpg",
    flowSteps: [
      "Client (accept-version 헤더)",
      "CloudFront (Origin Request)",
      "Lambda@Edge (Node.js)",
      "DynamoDB (버전 매핑 캐시)",
      "API Gateway v1/v2 (200/404/405)",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=551218",
    instructorName: "코딩하는기술사",
    title: "[AWS] API 버전 관리 아키텍처 | 시퀀스 다이어그램으로 설계 구체화하기",
    subtitle:
      "HTTP 헤더(accept-version) 기반 API 라우팅 사례를 통해, 상위 수준 구조 다이어그램에서 출발해 opt·alt 시퀀스 다이어그램과 Diagram as Code(PlantUML)로 설계를 구체화하는 기법을 학습한다.",
    readingMinutes: 12,
    coreQuestion:
      "왜 하나의 거대한 구조 다이어그램에 모든 예외와 조건 분기를 우겨넣지 않고, 전체 구조 그림과 시나리오별 시퀀스 다이어그램을 분리해 설계를 구체화해야 할까?",
    conceptCards: [
      {
        label: "ROUTING · HEADER",
        title: "HTTP 헤더 기반 API 버전 분리",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "URL 경로(`/v1`, `/v2`)에 버전을 박지 않고 동일한 엔드포인트(`/hello`)를 유지한 채 `accept-version` 요청 헤더로 버전을 전달합니다.",
        backendImpact:
          "외부 공개 URI와 내부 API 버전 생명주기를 격리할 수 있어, 여러 버전을 동시 서빙하거나 클라이언트별 점진적 버전 전환을 유연하게 수행할 수 있습니다.",
      },
      {
        label: "EDGE · CACHE",
        title: "Lambda@Edge 캐시 + DynamoDB On-Demand",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "CloudFront의 `origin request` 이벤트에서 실행되는 Node.js 기반 Lambda@Edge가 내부 캐시를 먼저 확인하고, 미스 시에만 DynamoDB에서 버전 매핑을 조회해 캐싱합니다.",
        backendImpact:
          "모든 엣지 요청마다 DynamoDB를 호출하는 비용과 지연을 막고, 다수 클라이언트가 동일한 버전 라우팅 매핑 메타데이터를 저지연으로 공유합니다.",
      },
      {
        label: "SEQUENCE · OPT / ALT",
        title: "`opt` · `alt` 조건 분기 표기법",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`opt`는 특정 조건(예: 캐시 미스 시 DynamoDB 조회)이 참일 때만 실행되는 선택 블록이며, `alt`는 `if-else`처럼 상호 배타적인 분기(405/404/200)를 나타냅니다.",
        backendImpact:
          "시퀀스 다이어그램에서 헤더 누락(405), 미존재 버전(404), 정상 라우팅(200)을 한눈에 대조할 수 있어 구현 전 누락된 예외 스펙을 조기에 발견하게 합니다.",
      },
      {
        label: "TOOLING · DAC & ADR",
        title: "Diagram as Code(PlantUML)와 ADR 연계",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "마우스로 도형을 그리는 대신 PlantUML 텍스트로 시퀀스를 정의해 Git으로 코드와 함께 변경 이력을 관리하고 ADR(아키텍처 의사결정 기록)과 함께 갱신합니다.",
        backendImpact:
          "다이어그램이 일회성 발표 자료로 썩지 않고, 코드·설계 결정과 동기화되는 살아 있는 엔지니어링 자산으로 유지됩니다.",
      },
    ],
    comparisonTable: {
      title: "API 버전 관리 설계 구체화: 개별 시나리오 vs 통합 시퀀스 다이어그램",
      headers: ["비교 항목", "상위 구조 다이어그램", "시나리오별 개별 시퀀스", "opt·alt 중첩 통합 시퀀스"],
      rows: [
        [
          "주요 목적",
          "전체 구성 요소와 관계(CloudFront–Lambda@Edge–DynamoDB–API GW) 파악",
          "단일 유스케이스(예: 405 예외, 캐시 미스) 집중 이해",
          "전체 조건 분기·공통 흐름·예외 처리 종합 검토",
        ],
        [
          "생략 기준 (TVR)",
          "세부 HTTP 헤더명·에러 코드·캐시 히트/미스 분기 생략",
          "해당 시나리오와 무관한 컴포넌트(예: 405 시 DynamoDB/API GW) 제거",
          "구현자(개발자) 관점의 런타임(Node.js)·과금(On-Demand)까지 포함",
        ],
        [
          "적합한 독자",
          "비개발 이해관계자, 신규 합류자, 아키텍처 개요 브리핑",
          "도메인 동작을 처음 학습하거나 특정 장애 경로를 분석할 때",
          "실제 코드를 구현·리뷰하는 백엔드/인프라 엔지니어",
        ],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 다이어그램 설계 원칙: '이해의 부자'가 되는 시퀀스 구체화",
      lead: "코딩하는기술사는 AWS 아키텍처 블로그(2022, 케빈 해커슨)의 사례를 인용하며, 다이어그램은 완성된 결과를 예쁘게 그리는 도구인 동시에 설계와 생각을 구체화하는 '사고의 도구'라고 강조합니다.",
      points: [
        {
          title: "1. 구조+행위 결합과 '역할명 우선, 기술명 보조' 원칙",
          detail:
            "전체 아키텍처 그림에서는 `web distribution`, `origin request`, `version mapping`처럼 역할명을 먼저 표기하고 CloudFront·Lambda@Edge·DynamoDB 같은 AWS 기술명과 아이콘을 보조 정보로 붙였습니다. 코딩하는기술사는 기술명만 나열하면 해당 클라우드를 모르는 독자가 막히므로 역할명 중심 표기가 TVR 프레임워크의 핵심이라고 짚습니다.",
        },
        {
          title: "2. 목적에 따른 과감한 생략과 논리적 그룹화",
          detail:
            "헤더가 누락되어 405를 반환하는 시나리오에서는 뒤단의 DynamoDB와 API Gateway를 아예 그리지 않아 문제 핵심에만 집중시켰고, 정상 호출 시나리오에서는 `API version1` 영역으로 API Gateway와 Lambda를 묶고 색상을 분리해 소속 관계를 명확히 했습니다. 그림 하나에 모든 정보를 담으려 할 때 그림이 망가집니다.",
        },
        {
          title: "3. 개별 그림 vs 통합 그림에는 정답이 없다 — 그리고 사고 도구로서의 가치",
          detail:
            "코딩하는기술사는 '세 장으로 나눈 그림과 opt·alt로 통합한 그림 중 무엇이 더 좋은가?'라는 질문에 독자와 목적에 따라 다르며 정답은 없다고 답합니다. 무엇보다 시퀀스를 직접 그리다 보면 '헤더가 없으면 405? 400?', '매핑은 매번 조회하나 캐싱하나?' 같은 미확정 인터페이스·오류 응답·데이터 접근 방식을 스스로 발견하게 되며, 이것이 우리를 '이해의 부자'로 만들어 줍니다.",
        },
      ],
    },
    codeExample: {
      title: "Lambda@Edge (Node.js) `origin-request` 헤더 기반 버전 라우팅 구현",
      language: "typescript",
      code: `interface VersionMapping {
  host: string;
  basePath: string;
}

// 엣지 인스턴스 메모리에 유지되는 버전 매핑 캐시
const versionCache = new Map<string, VersionMapping | null>();

export async function handler(event: {
  Records: Array<{ cf: { request: { uri: string; headers: Record<string, Array<{ value: string }>> } } }>;
}) {
  const request = event.Records[0].cf.request;
  const versionHeader = request.headers["accept-version"]?.[0]?.value;

  // [alt 1] accept-version 헤더 누락 -> 즉시 405 반환 (DynamoDB/API GW 호출 없음)
  if (!versionHeader) {
    return { status: "405", statusDescription: "Method Not Allowed: accept-version header required" };
  }

  // [opt] 캐시 미스 시에만 DynamoDB(On-Demand)에서 매핑 조회 후 캐싱
  if (!versionCache.has(versionHeader)) {
    const mappingFromDb = await fetchMappingFromDynamoDB(versionHeader);
    versionCache.set(versionHeader, mappingFromDb);
  }

  const mapping = versionCache.get(versionHeader);
  // [alt 2] 매핑 정보 없음 -> 404 반환
  if (!mapping) {
    return { status: "404", statusDescription: \`Unknown API version: \${versionHeader}\` };
  }

  // [alt 3] 정상 매핑 -> 호스트 헤더 및 패스 재작성 후 CloudFront에 반환
  request.headers["host"] = [{ value: mapping.host }];
  request.uri = \`\${mapping.basePath}\${request.uri}\`;
  return request;
}

async function fetchMappingFromDynamoDB(version: string): Promise<VersionMapping | null> {
  if (version === "version1") return { host: "v1-api.internal.example.com", basePath: "/prod-v1" };
  return null;
}`,
      explanation:
        "17강 통합 시퀀스 다이어그램의 바깥쪽 `alt`(헤더 유무 → 405), 내부 `opt`(로컬 캐시 미스 시 DynamoDB 조회), 안쪽 `alt`(매핑 없음 → 404 vs 정상 호스트·패스 재작성 → 200) 분기를 그대로 코드로 옮긴 구조입니다.",
    },
    realWorldSystems: {
      title: "실무 API 게이트웨이·엣지 라우팅에서의 버전 관리 및 다이어그램 연계",
      headers: ["아키텍처 / 도구", "구현 방식", "다이어그램·문서화 시사점"],
      rows: [
        [
          "AWS CloudFront + Lambda@Edge",
          "Origin Request 단계에서 헤더 검사 후 다중 API Gateway로 동적 라우팅",
          "전체 흐름은 구조도로, 405/404/캐시 히트 분기는 시퀀스로 분리 표현",
        ],
        [
          "PlantUML / Mermaid (Diagram as Code)",
          "텍스트 DSL로 `opt`/`alt` 시퀀스를 기술하고 Git PR에서 코드와 함께 리뷰",
          "설계 변경 시 애플리케이션 코드·ADR·다이어그램의 3종 동시 갱신 가능",
        ],
        [
          "모바일 앱/파트너 API 게이트웨이",
          "구버전 클라이언트 지원을 위해 다수 API 버전을 장기간 병행 운영",
          "URL 고정 + 헤더 기반 버전 분리로 CDN 캐시 키 및 라우팅 규칙 단순화",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "시나리오 1(버전 헤더 누락 → 405 반환) 시퀀스 다이어그램에서 DynamoDB와 API Gateway를 아예 그려 넣지 않은 이유는 무엇이며, TVR 프레임워크의 어떤 원칙과 연결되나요?",
        hint: "독자의 주의를 흩뜨리지 않고 전달 목표(Target)에 집중시키는 정보 선택 기준을 떠올려 보세요.",
        answer:
          "헤더가 누락된 요청은 Lambda@Edge에서 즉시 405 응답으로 차단되므로 DynamoDB와 API Gateway는 실행 경로에 관여하지 않습니다. 코딩하는기술사가 강조하는 TVR 프레임워크의 Target과 Identify 원칙에 따라, 해당 시나리오의 핵심(누가 어느 시점에 헤더 누락을 막는가)과 무관한 요소는 과감히 생략해 가독성과 집중도를 높인 것입니다.",
        backendTakeaway:
          "좋은 다이어그램은 '무엇을 더 그릴까'보다 '이번 설명 목적에서 무엇을 뺄 수 있을까'를 결정할 때 완성됩니다.",
      },
      {
        question:
          "URL 경로(`/v1/hello`) 대신 HTTP 헤더(`accept-version`)로 API 버전을 관리하면 어떤 운영상 이점이 있으며, 대신 Lambda@Edge에서 어떤 부하/지연 방지 설계를 추가했나요?",
        hint: "동일한 API 주소 유지의 이점과 매 요청마다 DynamoDB를 조회할 때의 문제를 생각해 보세요.",
        answer:
          "API 엔드포인트 주소를 하나로 고정한 채 버전을 분리 관리하므로 여러 버전을 동시에 제공하거나 클라이언트별로 점진적 전환이 쉽습니다. 또한 매 요청마다 DynamoDB를 조회하면 지연과 비용이 커지므로, Lambda@Edge 내부 캐시에 버전 매핑을 저장해 두고 캐시에 없을 때만(`opt`) DynamoDB를 조회하도록 설계했습니다.",
        backendTakeaway:
          "엣지 라우팅 계층에서 외부 저장소(DB) 조회가 필요하다면 반드시 인메모리 캐싱과 미스 시 폴백 경로를 시퀀스 단계에서 명시해야 합니다.",
      },
      {
        question:
          "코딩하는기술사가 PlantUML 같은 '다이어그램 as 코드'와 ADR(아키텍처 의사결정 기록)을 함께 관리하라고 조언한 이유는 무엇일까요?",
        hint: "설계가 시간이 지나면서 계속 변할 때 GUI 이미지 파일만 따로 관리하면 어떤 일이 벌어질까요?",
        answer:
          "텍스트 기반 다이어그램은 소스 코드와 함께 Git에서 변경 이력(Diff)과 리뷰를 함께 관리할 수 있습니다. 설계가 수정될 때 애플리케이션 코드, ADR(왜 이 결정을 내렸는지), 다이어그램을 같이 갱신하면 문서와 실제 시스템이 어긋나는 드리프트를 막을 수 있습니다.",
        backendTakeaway:
          "설계 문서는 구현 후 버리는 산출물이 아니라 코드와 동일한 생명주기로 버전 관리되는 엔지니어링 자산이어야 합니다.",
      },
    ],
    backToChapterId: "ch1-global-enterprises",
  },
  {
    slug: "lecture-18-slack-realtime-messaging",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 18,
    imagePath: "/images/cs-slides/stage-6/lecture-18.jpg",
    flowSteps: [
      "Web/Mobile Client",
      "Envoy Proxy (Edge TLS)",
      "Gateway Server (GS)",
      "Webapp & Vitess / Admin",
      "Channel Server (CS · Consistent Hash)",
      "Edge GS Fanout (500ms 이내)",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=551282",
    instructorName: "코딩하는기술사",
    title: "[Slack] 대규모 실시간 메시징 아키텍처 | 복잡한 동작 흐름을 표현하는 방법",
    subtitle:
      "수천만 동시 접속과 500ms 이내 글로벌 메시지 전달을 달성한 Slack의 Channel/Gateway 분리, Consistent Hashing, 팬아웃, 트랜지언트 경로 분리와 함께 '시퀀스 없이 구조도로 동작을 표현하는 기법'을 분석한다.",
    readingMinutes: 14,
    coreQuestion:
      "수천만 연결과 다중 리전 팬아웃이라는 복잡한 실시간 아키텍처를, 거대한 단일 그림이나 장황한 시퀀스 없이 어떻게 여러 장의 명쾌한 구조 중심 다이어그램으로 풀어낼 수 있을까?",
    conceptCards: [
      {
        label: "STATEFUL · SEPARATION",
        title: "Channel Server(CS) vs Gateway Server(GS)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "CS는 채널별 메시지 라우팅을 담당하고, GS는 전 세계 엣지 리전에 분산되어 사용자 WebSocket 연결과 구독 채널 목록을 메모리에 보관합니다.",
        backendImpact:
          "지역·시간대별 접속 피크가 다른 클라이언트 연결 관리(GS)와 채널 상태 관리(CS)의 확장 축을 완전히 격리할 수 있습니다.",
      },
      {
        label: "DISCOVERY · CONSISTENT HASH",
        title: "Consul + CHAM 기반 Consistent Hashing",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "CS들이 Consul에 등록되면 CHAM(Consistent Hash Ring Manager)이 원형 해시링을 계산해 Consul에 저장하고, Admin/GS가 이를 조회해 채널 ID의 담당 CS를 찾습니다.",
        backendImpact:
          "CS가 추가되거나 장애로 빠져도 전체 채널이 아닌 인접 일부 채널만 재할당되며, Consul은 구성 정보만 공유하고 메시지 중계 병목에 서지 않습니다.",
      },
      {
        label: "FANOUT · 1:N PROPAGATION",
        title: "GS 구독(Subscribe) 기반 2단 팬아웃",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "클라이언트가 개별 CS에 붙지 않고 엣지 GS가 참여 채널의 CS를 대신 구독합니다. 메시지 발행 시 CS는 구독 중인 GS에만 보내고 각 GS가 유저에게 뿌립니다.",
        backendImpact:
          "100만 명이 100개 GS에 분산되어 있다면 CS는 100개 GS에만 송신하면 되므로 전파 부하가 수만 분의 1로 줄고 500ms 이내 전달이 가능해집니다.",
      },
      {
        label: "PATH SPLIT · TRANSIENT",
        title: "영속 메시지 vs 트랜지언트 이벤트 경로 분리",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "채팅 메시지는 Webapp→Vitess(MySQL 확장) 영구 저장→Admin→CS를 타지만, '타이핑 중' 같은 트랜지언트 이벤트는 WebSocket→Envoy→GS→CS로 직행합니다.",
        backendImpact:
          "영속 저장이 불필요한 일시 이벤트가 DB(Vitess)와 Webapp 계층에 쓰기 부하를 주지 않도록 트래픽 성격에 따라 처리 경로를 분리합니다.",
      },
    ],
    comparisonTable: {
      title: "Slack 메시징 경로 분리 및 다이어그램 목적별 분할 전략",
      headers: ["흐름 / 다이어그램", "경유 컴포넌트", "생략된 컴포넌트", "핵심 표현 기법"],
      rows: [
        [
          "1. 채널 서버 디스커버리",
          "Channel Server, Consul, CHAM, Admin, GS",
          "클라이언트, Envoy, Webapp, Vitess",
          "겹친 사각형('여러 대'), 화살표 라벨('등록/조회')",
        ],
        [
          "2. 클라이언트 셋업",
          "Client, Webapp, Envoy, GS, CS",
          "Vitess, Admin, Consul/CHAM",
          "점선 리전 바운더리, TLS/Nebula 암호화 구간, 굵기 차이, 순번",
        ],
        [
          "3. Journey of a Message (팬아웃)",
          "Client, Webapp, Vitess, Admin, CS, 다중 리전 GS",
          "Consul/CHAM, Presence Server",
          "메인 리전 중앙 + 엣지 리전 상하 배치, `5B`/`5C` 분기 번호",
        ],
        [
          "4. 트랜지언트 이벤트 (타이핑)",
          "Client, Envoy, GS, CS",
          "Webapp, Vitess, Admin (영속 경로 전체)",
          "불필요 요소 생략으로 '비영속 직통 경로' 차이 극대화",
        ],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 다이어그램 해설: 복잡한 아키텍처를 4장의 단순한 그림으로 쪼개는 법",
      lead: "'아키텍처는 복잡하더라도, 그 아키텍처를 설명하는 그림까지 반드시 복잡해야 할 필요는 없습니다.' 코딩하는기술사는 Slack이 시퀀스 다이어그램 없이도 구조도만으로 동작 순서를 명쾌하게 전달한 3가지 비결을 짚습니다.",
      points: [
        {
          title: "1. 시퀀스 없이 동작을 표현하는 시각 문법: 굵기·방향·순번·`5B`/`5C` 분기",
          detail:
            "Slack은 일반 HTTP 요청은 얇은 단방향 화살표로, WebSocket 연결은 굵은 양방향 화살표로 통신 성격을 즉시 구분했습니다. 여기에 모든 화살표에 번호를 매기되, 여러 엣지 리전으로 갈라지는 지점은 `5B`, `5C`처럼 숫자+알파벳으로 표기해 '공통 흐름'과 '분기 지점'을 한 장에 담았습니다. 또한 메인 리전을 가운데, 엣지 리전을 위아래로 배치해 팬아웃 전파 구조를 공간 자체로 설명합니다.",
        },
        {
          title: "2. 겹친 사각형의 의미와 목적별 다이어그램 분리",
          detail:
            "동일 역할 서버를 3개 겹쳐 그렸다고 실제 서버가 3대라는 뜻이 아니라 '한 대 이상 여러 대(스케일 아웃)'라는 추상화 표현입니다. 무엇보다 Slack은 디스커버리, 셋업, 메시지 팬아웃, 트랜지언트 이벤트를 한 장에 합치지 않고 목적별 4장으로 나눴고, 트랜지언트 그림에서는 Webapp·Vitess·Admin을 과감히 빼서 주의 분산을 막았습니다.",
        },
        {
          title: "3. 비판적 리뷰: `Envoy` 명명 일관성 불일치",
          detail:
            "코딩하는기술사는 셋업 그림에서 게이트웨이 서버·채널 서버는 '역할명'을 쓰면서 프록시만 `Envoy`라는 '기술명'을 그대로 쓴 점을 아쉬움으로 지적합니다. 기술을 모르는 독자까지 배려한다면 '리버스 프록시'라는 역할명을 주 표기로 두고 아래에 `(Envoy)`를 부기하는 편이 명명 일관성 측면에서 훨씬 뛰어납니다.",
        },
      ],
    },
    codeExample: {
      title: "CHAM Consistent Hashing Ring & GS 2단 팬아웃 개념 구현",
      language: "go",
      code: `package messaging

import (
	"hash/crc32"
	"sort"
)

type HashRing struct {
	sortedHashes []uint32
	ring         map[uint32]string // hash -> ChannelServerID
}

// CHAM이 Consul의 활성 Channel Server 목록으로 해시링을 구성
func BuildHashRing(channelServers []string, replicas int) *HashRing {
	hr := &HashRing{ring: make(map[uint32]string)}
	for _, cs := range channelServers {
		for i := 0; i < replicas; i++ {
			h := crc32.ChecksumIEEE([]byte(cs + "#" + string(rune('0'+i))))
			hr.sortedHashes = append(hr.sortedHashes, h)
			hr.ring[h] = cs
		}
	}
	sort.Slice(hr.sortedHashes, func(i, j int) bool {
		return hr.sortedHashes[i] < hr.sortedHashes[j]
	})
	return hr
}

// 채널 ID 해시 후 시계 방향으로 가장 먼저 만나는 담당 Channel Server 탐색
func (hr *HashRing) LocateChannelServer(channelID string) string {
	h := crc32.ChecksumIEEE([]byte(channelID))
	idx := sort.Search(len(hr.sortedHashes), func(i int) bool {
		return hr.sortedHashes[i] >= h
	})
	if idx == len(hr.sortedHashes) {
		idx = 0 // 링의 끝을 넘어가면 첫 노드로 순환
	}
	return hr.ring[hr.sortedHashes[idx]]
}

// 팬아웃: Channel Server는 구독 중인 각 리전의 Gateway Server(예: 100대)에만 전송
func FanoutFromChannelServer(subscribedGateways []string, msg string, sendToGS func(gs, msg string)) {
	for _, gs := range subscribedGateways {
		sendToGS(gs, msg) // 각 GS가 로컬 WebSocket 연결 유저들에게 2차 전파
	}
}`,
      explanation:
        "Consul + CHAM이 계산한 해시링으로 Admin/GS가 담당 Channel Server를 찾고, Channel Server는 100만 클라이언트가 아닌 구독 중인 Gateway Server 목록에만 메시지를 뿌려 전파 부하를 분산하는 핵심 구조입니다.",
    },
    realWorldSystems: {
      title: "대규모 실시간 메시징 아키텍처의 역할 분리 및 프로토콜 선택",
      headers: ["컴포넌트", "핵심 기술 / 책임", "설계 트레이드오프"],
      rows: [
        [
          "Edge Reverse Proxy (Envoy)",
          "클라이언트–엣지 TLS 종단 및 내부 Nebula 암호화 연결 중계",
          "GS 앞단 로드밸런싱·보안 경계 분리(다이어그램에서는 역할명 병기 권장)",
        ],
        [
          "Gateway Server (GS)",
          "엣지 리전별 WebSocket 세션 및 구독 채널을 메모리에 유지",
          "유저 근접 리전 배치로 500ms 이내 지연 달성, 재접속 URL로 복구 제어",
        ],
        [
          "Channel Server + Consul/CHAM",
          "Consistent Hashing으로 채널 분산 담당 및 장애 시 최소 재할당",
          "Consul은 해시링 설정 메타데이터만 서빙해 데이터 플레인 병목 배제",
        ],
        [
          "Webapp + Vitess + Admin",
          "영속 채팅 메시지만 MySQL 샤딩(Vitess)에 저장 후 CS로 전달",
          "타이핑 같은 트랜지언트 이벤트는 이 경로를 우회해 DB 부하 절감",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Slack에서 100만 명이 참여한 채널에 메시지가 올라올 때, Channel Server가 100만 WebSocket 연결로 직접 보내지 않고 500ms 이내 전달을 달성한 메커니즘은 무엇인가요?",
        hint: "엣지 리전에 있는 Gateway Server(GS)가 클라이언트 셋업 단계에서 Channel Server와 맺은 관계('구독')를 떠올려 보세요.",
        answer:
          "클라이언트 셋업 시 사용자의 각 참여 채널에 대해 연결된 Gateway Server가 담당 Channel Server를 대신 **구독(Subscribe)** 해 둡니다. 메시지 전송 시 Channel Server는 구독 중인 각 리전의 Gateway Server(예: 100만 명이 100개 GS에 분산 시 100대)에게만 **팬아웃**하고, 각 GS가 자신에게 연결된 WebSocket 클라이언트들에게 2차 전파합니다.",
        backendTakeaway:
          "대규모 1:N 브로드캐스트에서는 상태(채널 라우팅)와 연결(수천만 소켓 유지)을 계층 분리하고 중간 게이트웨이로 팬아웃을 2단 분할해야 합니다.",
      },
      {
        question:
          "채팅 메시지 전달(Journey of a Message)과 타이핑 중 표시(Transient Event)의 처리 경로는 왜 다르게 설계되었으며, 다이어그램에서는 이 차이를 어떻게 드러냈나요?",
        hint: "Vitess(DB)에 영구 저장할 필요가 있는지 여부와, 트랜지언트 다이어그램에서 무엇이 빠졌는지 비교해 보세요.",
        answer:
          "채팅 메시지는 영구 저장이 필요해 Webapp 백엔드 → Vitess(DB) 저장 → Admin → Channel Server 경로를 거치지만, 타이핑 표시는 일시적 이벤트이므로 WebSocket → Envoy → Gateway → Channel Server로 직행합니다. 다이어그램에서도 트랜지언트 흐름에는 참여하지 않는 Webapp·Vitess·Admin을 완전히 생략해 경로 분리의 의도를 명확히 드러냈습니다.",
        backendTakeaway:
          "모든 실시간 이벤트를 영속 파이프라인에 태우면 DB와 백엔드 API가 병목이 되므로, 내구성 요구사항에 따라 데이터 플레인을 분리해야 합니다.",
      },
      {
        question:
          "코딩하는기술사가 Slack의 클라이언트 셋업 다이어그램을 분석하며 지적한 '명명 기준 불일치' 사례와 개선안은 무엇인가요?",
        hint: "게이트웨이 서버, 채널 서버와 비교했을 때 프록시 박스에 적힌 이름을 확인해 보세요.",
        answer:
          "다른 서버들은 'Gateway Server', 'Channel Server'처럼 역할명으로 표기했는데, 프록시만 'Envoy'라는 구체적 기술명을 그대로 적었습니다. 코딩하는기술사는 한 다이어그램 안에서는 명명 기준을 통일해야 하므로 'Reverse Proxy'라는 역할명을 먼저 쓰고 아래에 'Envoy'를 보조 표기하는 것을 권장했습니다.",
        backendTakeaway:
          "다이어그램 내 추상화 수준과 명명 기준(역할명 vs 기술명)이 섞이면 독자가 해당 컴포넌트의 책임을 한눈에 파악하기 어려워집니다.",
      },
    ],
    backToChapterId: "ch1-global-enterprises",
  },
  {
    slug: "lecture-19-shopify-cdc-pipeline",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 19,
    imagePath: "/images/cs-slides/stage-6/lecture-19.jpg",
    flowSteps: [
      "MySQL Shards (100+)",
      "Binlog (Row Changes)",
      "Debezium MySQL Connector",
      "Kafka (샤드별 토픽)",
      "Kafka Streams (테이블별 토픽)",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=551674",
    instructorName: "코딩하는기술사",
    title: "[Shopify] 대규모 CDC 데이터 파이프라인 | 아키텍처의 변화와 확장 과정 표현",
    subtitle:
      "샤드된 모놀리스 환경에서 쿼리 기반 CDC(Longboat)의 한계를 로그 기반 CDC(Debezium + Kafka + Kafka Streams)로 돌파해 p99 10초 미만을 달성한 사례와 before/after·점진적 확장·경계 표현 기법을 다룬다.",
    readingMinutes: 13,
    coreQuestion:
      "100개 이상의 MySQL 샤드에서 발생하는 변경을 p99 10초 미만으로 수집하면서도 소비자가 샤딩 구조를 모르게 하려면 어떻게 설계해야 하며, 이 아키텍처 진화 과정을 그림으로 어떻게 설득력 있게 전달할까?",
    conceptCards: [
      {
        label: "BEFORE · QUERY CDC",
        title: "쿼리 기반 CDC (Longboat)의 구조적 한계",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "리드 리플리카에 `updated_at` 조건 폴링 쿼리를 1시간 주기로 날려 Parquet 파일로 저장하는 방식입니다.",
        backendImpact:
          "하드 딜리트 감지 불가, `updated_at` 미갱신 시 변경 누락, 폴링 간격 사이 중간 상태 손실이 발생하며 DB 부하 때문에 실시간화가 불가능합니다.",
      },
      {
        label: "AFTER · LOG CDC",
        title: "로그 기반 CDC (Debezium + Kafka Connect)",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "운영 DB에 SELECT 폴링 쿼리를 날리지 않고 MySQL 바이너리 로그(binlog)를 Debezium 커넥터가 읽어 변경 이벤트를 Kafka로 발행합니다.",
        backendImpact:
          "DELETE·중간 변경까지 모든 row 변경을 누락 없이 포착하며, MySQL 입력 후 Kafka 가용까지 지연 시간을 p99 10초 미만으로 단축했습니다.",
      },
      {
        label: "DECOUPLING · STREAMS",
        title: "Kafka Streams 기반 샤드→테이블 토픽 재분류",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "Debezium이 만든 샤드별 토픽(`Shopify Shard 1~N`)의 혼합 이벤트를 Kafka Streams가 프로덕트·유저 등 논리적 테이블 토픽으로 재배치합니다.",
        backendImpact:
          "다운스트림 소비자가 100개 이상 운영 DB 샤딩 구조를 알 필요 없이 필요한 테이블 토픽만 구독하게 되어 스트롱 커플링을 제거합니다.",
      },
      {
        label: "DIAGRAM · BOUNDARY",
        title: "논리적 그룹 vs 실행·배포 경계(Boundary)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "Shopify 원문 그림은 Kafka Streams를 Kafka 영역 안에 묶어 그렸지만, 실제로는 브로커 내부 기능이 아닌 별도 실행 애플리케이션입니다.",
        backendImpact:
          "다이어그램 경계가 단순 논리 그룹인지 실행·배포 단위인지를 구분하지 않으면 운영자가 배포 아키텍처를 오해할 수 있습니다.",
      },
    ],
    comparisonTable: {
      title: "Shopify 데이터 수집 아키텍처 Before(Longboat) vs After(Debezium + Kafka)",
      headers: ["비교 항목", "Before: 쿼리 기반 CDC (Longboat)", "After: 로그 기반 CDC (Debezium + Kafka)"],
      rows: [
        ["변경 감지 원리", "MySQL 리드 리플리카에 `updated_at` 배치 쿼리", "MySQL Binlog를 Debezium 커넥터가 실시간 스트리밍"],
        ["지연 시간 (Latency)", "DB 부하 한계로 테이블당 1시간에 1회 조회", "MySQL 입력 → Kafka 이용 가능 p99 10초 미만"],
        ["삭제 및 중간 상태", "Hard Delete 감지 불가, 수집 간격 내 중간 변경 유실", "모든 INSERT/UPDATE/DELETE 및 중간 변경 이력 보존"],
        ["샤딩 결합도", "저장 경로(`/테이블/날짜/샤드번호`)에 샤드 구조 반영", "Kafka Streams가 테이블별 토픽으로 통합해 소비자 결합 제거"],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 Before/After & 점진적 확장 다이어그램 표현 전략",
      lead: "Shopify 기술 블로그(2021.03)의 그림은 '기존 시스템의 문제 해결'과 '단일 샤드에서 100+ 샤드로의 확장'이라는 두 가지 까다로운 주제를 깔끔하게 시각화한 모범 사례이자, 경계 표현의 함정도 함께 보여주는 교재입니다.",
      points: [
        {
          title: "1. Before/After 위치 고정 + 세부 데이터는 그림 밖 테이블로 분리",
          detail:
            "원본 DB(왼쪽) → 수집기(가운데) → 저장소/타깃(오른쪽)의 좌우 배치 흐름을 Before와 After에서 똑같이 유지해, 독자가 바뀐 컴포넌트에만 집중하게 했습니다. 또한 하드 딜리트·`updated_at` 미갱신 같은 쿼리 기반 CDC의 한계는 복잡한 그림 대신 테이블 데이터와 쿼리 예시로 보여줬는데, 코딩하는기술사는 '모든 정보를 그림에 담을 필요가 없다'는 대표 사례로 꼽습니다.",
        },
        {
          title: "2. 단일 샤드 → 다중 샤드 점진적 확장 표현",
          detail:
            "처음부터 100개 샤드를 그리면 Debezium과 Kafka Streams의 동작 원리가 묻힙니다. Shopify는 먼저 1개 샤드(1개 Debezium + 1개 샤드 토픽 → 테이블 토픽 분배)로 원리를 설명한 뒤, 이름·배치·색상을 100% 동일하게 유지한 채 N개 샤드 확장 그림을 이어서 제시해 독자의 인지 부하를 최소화했습니다.",
        },
        {
          title: "3. 아쉬운 점 비평: Kafka 영역 안에 들어간 Kafka Streams 경계",
          detail:
            "코딩하는기술사는 TVR 프레임워크의 경계(Boundary) 관점에서 원문의 한 가지 아쉬운 점을 짚습니다. Kafka Streams는 Kafka 브로커 안에서 돌아가는 내장 모듈이 아니라 별도 애플리케이션을 개발하는 라이브러리인데, 그림에서는 Kafka 박스에 함께 묶여 있어 오해를 유발합니다. 실행·배포 구조까지 전달해야 한다면 Kafka 경계 밖으로 분리해야 명확합니다.",
        },
      ],
    },
    codeExample: {
      title: "Kafka Streams: 100+ 샤드 토픽을 논리적 테이블 토픽으로 재분류(Decoupling)",
      language: "java",
      code: `import org.apache.kafka.streams.StreamsBuilder;
import org.apache.kafka.streams.kstream.Branched;
import org.apache.kafka.streams.kstream.KStream;
import java.util.regex.Pattern;

public class ShopifyCdcRouterTopology {

    public void buildTopology(StreamsBuilder builder) {
        // 100+ MySQL 샤드별 Debezium 토픽을 정규식 패턴으로 일괄 구독
        KStream<String, CdcEvent> shardEvents =
                builder.stream(Pattern.compile("shopify\\\\.shard\\\\.[0-9]+\\\\.events"));

        // 소비자가 샤딩 구조를 몰라도 되도록 테이블명 기준 논리 토픽으로 재분류
        shardEvents.split()
                .branch((key, event) -> "products".equals(event.tableName()),
                        Branched.withConsumer(ks -> ks.to("cdc.table.products")))
                .branch((key, event) -> "users".equals(event.tableName()),
                        Branched.withConsumer(ks -> ks.to("cdc.table.users")))
                .branch((key, event) -> "orders".equals(event.tableName()),
                        Branched.withConsumer(ks -> ks.to("cdc.table.orders")))
                .defaultBranch(
                        Branched.withConsumer(ks -> ks.to("cdc.table.dlq")));
    }

    record CdcEvent(String tableName, String op, String payloadJson) {}
}`,
      explanation:
        "Kafka Streams는 Kafka 브로커 내부 기능이 아니라 독립 실행되는 스트림 처리 애플리케이션입니다. 이 토폴로지가 샤드 토픽(`shopify.shard.*.events`)을 읽어 테이블 단위 토픽(`cdc.table.products` 등)으로 라우팅함으로써 소비자의 샤딩 의존성을 끊어냅니다.",
    },
    realWorldSystems: {
      title: "대규모 데이터 파이프라인의 CDC 패턴 및 저장 포맷 비교",
      headers: ["기술 / 패턴", "적용 역할", "실무 핵심 포인트"],
      rows: [
        [
          "Longboat + Parquet",
          "컬럼 기반 압축 파일 포맷으로 클라우드 스토리지 적재",
          "경로(`/테이블/날짜/샤드`) 예시를 그림에 직접 넣어 저장 규칙까지 전달",
        ],
        [
          "Debezium MySQL Connector",
          "Kafka Connect 위에서 MySQL Binlog 기반 변경 이벤트 추출",
          "운영 DB 쿼리 부하 없이 DELETE 포함 row 변경을 p99 < 10s로 스트리밍",
        ],
        [
          "Kafka Streams",
          "샤드별 물리 토픽 → 테이블별 논리 토픽 팬인/재라우팅",
          "다이어그램 작성 시 브로커 내부가 아닌 독립 실행 경계로 표현해야 정확",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Shopify의 기존 쿼리 기반 CDC 도구(Longboat)는 왜 리드 리플리카를 조회했는데도 실시간(분·초 단위) 수집으로 확장할 수 없었을까요?",
        hint: "Hard Delete, `updated_at` 누락, 중간 상태 손실, 그리고 조회 주기 단축 시 발생하는 DB 부하를 떠올려 보세요.",
        answer:
          "첫째, 물리 삭제(Hard Delete)와 `updated_at` 미갱신 변경을 감지할 수 없고 수집 주기 사이의 중간 변경 이력이 유실됩니다. 둘째, 조회 간격을 줄일수록 리드 리플리카 DB 부하가 급증해 테이블당 1시간에 한 번이 구조적 한계였습니다. 결국 MySQL 바이너리 로그를 읽는 로그 기반 CDC(Debezium)로 전환해 p99 10초 미만을 달성했습니다.",
        backendTakeaway:
          "분석 파이프라인이 원본 DB에 SQL 폴링을 걸기 시작하면 트래픽 증가 시 서비스 장애와 데이터 정합성 누락이 동시에 찾아옵니다.",
      },
      {
        question:
          "100개 이상의 MySQL 샤드마다 Debezium 커넥터를 붙인 뒤, 왜 바로 소비자에게 샤드 토픽을 넘기지 않고 Kafka Streams를 중간에 두었을까요?",
        hint: "운영 DB 샤드가 100개에서 200개로 늘어나거나 리샤딩될 때 소비자 서비스들이 어떤 영향을 받을지 생각해 보세요.",
        answer:
          "소비자가 100개 샤드 토픽을 직접 구독하면 운영 DB의 샤딩 구조와 강하게 결합(Strong Coupling)됩니다. Kafka Streams로 샤드 단위 이벤트를 프로덕트·유저 같은 테이블 단위 토픽으로 재분류하면, 수집 구조(물리 샤드)와 소비 구조(논리 테이블)가 분리되어 소비자는 필요한 테이블 토픽만 구독하면 됩니다.",
        backendTakeaway:
          "물리적 샤딩 전략은 다운스트림 분석/이벤트 소비자에게 숨겨져야 데이터 플랫폼의 독립적 진화가 가능합니다.",
      },
      {
        question:
          "코딩하는기술사가 Shopify 아키텍처 다이어그램에서 '표현상 아쉬운 점'으로 지적한 Kafka Streams 경계 문제의 핵심은 무엇인가요?",
        hint: "TVR 프레임워크의 Boundary(경계)가 논리적 묶음인지 실행·배포 단위인지 구분해 보세요.",
        answer:
          "원문 그림은 Kafka Streams를 Kafka 영역 박스 안에 함께 그려 마치 Kafka 브로커 내부에서 실행되는 기능처럼 보이게 했습니다. 하지만 Kafka Streams는 별도 프로세스로 띄우는 애플리케이션 라이브러리이므로, 실행·배포 경계를 명확히 전달하려면 Kafka 영역 밖으로 분리해 그려야 오해를 막을 수 있습니다.",
        backendTakeaway:
          "다이어그램의 박스로 여러 요소를 묶을 때는 그 경계가 '논리적 도메인'인지 '실행/배포 환경'인지 일관된 기준을 유지해야 합니다.",
      },
    ],
    backToChapterId: "ch1-global-enterprises",
  },
  {
    slug: "lecture-20-netflix-cqrs",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 20,
    imagePath: "/images/cs-slides/stage-6/lecture-20.jpg",
    flowSteps: [
      "CMS Authoring Tool",
      "Write DB & Webhook",
      "Ingestion Service",
      "Hollow State Write / In-Memory",
      "Page Construction (로컬 조회)",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=552215",
    instructorName: "코딩하는기술사",
    title: "[Netflix] CQRS 아키텍처 개선 사례 | 설계 변경과 개선 효과의 표현",
    subtitle:
      "Netflix Tudum이 Kafka·Cassandra·Real Cache 기반 CQRS를 자체 인메모리 DB인 RAW Hollow 기반 CQRS로 단순화하며 미리 보기 지연을 수 분에서 수 초로 단축한 사례와 색상·전후 비교·성능 시각화 기법을 다룬다.",
    readingMinutes: 13,
    coreQuestion:
      "CQRS 구현에 반드시 Kafka와 별도 Read DB가 필요할까? 아키텍처를 더 단순하게 만들면서(Simple is best) 최종적 일관성 지연을 해결하고, 그 개선 효과를 다이어그램과 수치로 어떻게 설득력 있게 표현할까?",
    conceptCards: [
      {
        label: "PATTERN · CQRS",
        title: "CQRS와 최종적 일관성(Eventual Consistency)의 딜레마",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "월 2천만 명 이상이 쓰는 Tudum에서 에디터의 CMS 쓰기/미리 보기와 유저의 빠른 조회를 분리하고자 Kafka+Cassandra+Real Cache CQRS를 구축했습니다.",
        backendImpact:
          "조회 성능용 Real Cache의 백그라운드 주기 갱신과 다단계 파이프라인 때문에, 에디터가 수정 직후 미리 보기를 확인하는 데 수 분씩 지연되는 문제가 발생했습니다.",
      },
      {
        label: "IN-MEMORY · HOLLOW",
        title: "RAW Hollow: 130MB 압축 로컬 인메모리 객체 DB",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "3년치 가공 전 콘텐츠 데이터를 약 130MB로 압축해 각 애플리케이션 로컬 메모리에 올려두고, 외부 네트워크/DB 통신 없이 직접 조회합니다.",
        backendImpact:
          "기본 최종 일관성뿐 아니라 필요 시 쓰기 직후 최신 상태를 읽는 강한 일관성(Strong Consistency)을 선택할 수 있어 미리 보기를 수 초 내로 단축했습니다.",
      },
      {
        label: "SIMPLIFICATION · TRADE-OFF",
        title: "컴포넌트 제거('Simple is Best')와 스키마 결합 주의",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "Kafka, Page Data Service, Cassandra를 모두 제거해 더 단순해진 CQRS를 만들었지만, Page Construction Service가 Hollow 모델에 강결합됩니다.",
        backendImpact:
          "데이터 크기가 로컬 메모리에 들어갈 만큼 작고 단일/소수 팀이 모델을 소유할 때 최적이며, 다수 팀이 모델을 공유하면 스키마 변경이 어려워집니다.",
      },
      {
        label: "VISUAL · COLOR & METRICS",
        title: "의미 기반 색상·추상화·점선/실선 성능 비교",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "조회(갈색)·작성(보라)·데이터(주황)·문제 경로(파랑)로 색을 구분하고 부가 시스템은 구름으로 추상화했으며, 개선 전(점선) vs 후(실선) 그래프로 1.4s→0.4s 개선을 제시했습니다.",
        backendImpact:
          "포트폴리오·발표에서 전후 배치 일관성과 정량 수치 그래프를 결합하면 아키텍처 단순화가 곧 비즈니스 성능 개선임을 즉각 납득시킬 수 있습니다.",
      },
    ],
    comparisonTable: {
      title: "Netflix Tudum CQRS 아키텍처 Before(Kafka) vs After(RAW Hollow)",
      headers: ["비교 항목", "Before: Kafka + Cassandra + Real Cache", "After: RAW Hollow 인메모리 CQRS"],
      rows: [
        [
          "인프라 구성 요소",
          "Ingestion → Kafka → Page Data Service → Cassandra + Real Cache",
          "Ingestion(Hollow Write) → Page Construction(Hollow In-Memory State)",
        ],
        [
          "일관성 및 미리 보기",
          "Real Cache 주기 갱신으로 최종적 일관성 지연(수 분 대기)",
          "필요 요청에 강한 일관성 선택 가능(미리 보기 수 분 → 수 초)",
        ],
        [
          "홈페이지 구성 레이턴시",
          "약 1.4초 (개인화 1.429s · 섹션 데이터 채우기 1.382s)",
          "약 0.4초 (개인화 378ms · 섹션 데이터 채우기 345ms)",
        ],
        [
          "적용 전제 및 리스크",
          "대용량 데이터·느슨한 서비스 결합에 유리하나 운영 복잡도 높음",
          "전체 데이터 130MB 수준일 때 유효, Hollow 데이터 모델 강결합 주의",
        ],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 설계·표현 통찰: '단순해지면서 개선되는 설계가 최고다'",
      lead: "코딩하는기술사는 2025년 7월 Netflix 기술 블로그 사례를 통해 '복잡한 아키텍처가 있어 보인다'는 편견을 깨고, 색상·배치·화살표 방향·성능 그래프로 설계 개선을 입증하는 법을 해설합니다.",
      points: [
        {
          title: "1. 'Simple is Best' — CQRS가 곧 Kafka+별도 DB는 아니다",
          detail:
            "우리는 흔히 구성 요소가 많고 복잡한 아키텍처를 잘 된 설계로 착각하지만, 코딩하는기술사는 '단순해지면서 개선되는 것이 가장 좋다'고 강조합니다. CQRS는 읽기와 쓰기 모델을 분리하는 패턴일 뿐 반드시 Kafka나 분산 Read DB를 동반해야 하는 것이 아니며, 데이터 크기(3년치 130MB)와 요구사항에 맞춰 RAW Hollow로 구현 방식을 바꾼 모범 사례입니다.",
        },
        {
          title: "2. 스케치 같은 그림도 강력한 이유: 색상의 의미 부여와 구름 추상화",
          detail:
            "Netflix 다이어그램은 손으로 스케치한 듯 단순하지만, 상하 배치로 읽기/쓰기 분리를 드러내고 색상(조회 갈색, 작성 보라, 데이터 주황, 문제 경로 파랑)을 일관되게 매겼으며 개인화·에셋·구독자 정보는 구름 모양으로 추상화했습니다. 코딩하는기술사는 '색상은 예쁘게 꾸미는 수단이 아니라 정보 전달 수단'이며, 이력서에서 이런 그림을 보면 지원자가 궁금해질 것이라고 평합니다.",
        },
        {
          title: "3. 전후 일관성 유지와 화살표 방향 비평 + 수치 그래프 활용",
          detail:
            "개선 전후 그림에서 사용자·편집자·핵심 서비스 위치를 유지해 Kafka·Cassandra가 사라진 단순화 효과를 즉각 드러냈습니다. 단, 개선 전 그림에서 Page Data Service가 Kafka를 향하는 화살표는 '컨슈머로서 읽는다'는 호출 방향과 '데이터 이동 방향'이 혼동될 수 있으므로 의미를 명확히 해야 한다고 짚었습니다. 마지막으로 점선(1.4초) vs 실선(0.4초) 성능 비교 차트는 포트폴리오·브리핑에 적극 활용할 만한 신선한 표현입니다.",
        },
      ],
    },
    codeExample: {
      title: "RAW Hollow 개념 기반 하이브리드 일관성 CQRS 조회/갱신 예시",
      language: "java",
      code: `import java.util.concurrent.atomic.AtomicReference;

public class TudumHollowCqrsService {

    // 압축된 전체 데이터셋 스냅샷(예: 130MB)을 애플리케이션 로컬 메모리에 유지
    private final AtomicReference<ContentSnapshot> localInMemoryState = new AtomicReference<>();

    // [Write Side] Ingestion Service: 템플릿 가공 후 Hollow 상태 스냅샷 발행
    public void publishContentUpdate(String pageId, String renderedHtml, long version) {
        ContentSnapshot next = localInMemoryState.get().withUpdatedPage(pageId, renderedHtml, version);
        localInMemoryState.set(next);
        notifyStateDeltaToConsumers(version);
    }

    // [Read Side] Page Construction Service: 외부 DB/네트워크 호출 없이 로컬 메모리 직접 조회
    public String renderPage(String pageId, boolean isEditorPreview, long expectedMinVersion) {
        ContentSnapshot snapshot = localInMemoryState.get();

        // 에디터 미리 보기 등 강한 일관성이 필요한 경우에만 최신 버전 반영까지 동기 대기/재로드
        if (isEditorPreview && snapshot.version() < expectedMinVersion) {
            snapshot = pullLatestDeltaImmediately(expectedMinVersion);
            localInMemoryState.set(snapshot);
        }
        return snapshot.getPageHtml(pageId);
    }

    private ContentSnapshot pullLatestDeltaImmediately(long version) {
        return localInMemoryState.get(); // 실제 Hollow에서는 최신 델타 버전 즉시 동기화
    }

    private void notifyStateDeltaToConsumers(long version) {}

    interface ContentSnapshot {
        long version();
        String getPageHtml(String pageId);
        ContentSnapshot withUpdatedPage(String pageId, String html, long version);
    }
}`,
      explanation:
        "일반 사용자 트래픽은 외부 DB나 Kafka 컨슈머 지연 없이 로컬 메모리 스냅샷에서 O(1)로 응답(약 0.4초)하고, 에디터 미리 보기 요청에만 버전 기반 강한 일관성을 선택 적용해 수 분 걸리던 지연을 수 초로 줄이는 설계입니다.",
    },
    realWorldSystems: {
      title: "CQRS 구현 패턴별 데이터 특성 및 트레이드오프 비교",
      headers: ["CQRS 구현 방식", "적합한 데이터·트래픽 특성", "주의해야 할 결합/비용"],
      rows: [
        [
          "Kafka + 외부 Read DB (Cassandra/ES)",
          "테라바이트급 대용량 데이터, 다수 독립 컨슈머 팀 존재",
          "최종적 일관성 지연, 캐시 동기화 복잡도, 다수 인프라 운영 비용",
        ],
        [
          "RAW Hollow (로컬 인메모리 스냅샷)",
          "조회 빈번·변경 적음, 압축 시 수백 MB 이내 데이터셋(130MB)",
          "컨슈머가 데이터 모델에 강결합되어 다수 팀 공유 시 스키마 변경 난이도 상승",
        ],
        [
          "성능 개선 전후 점선/실선 비교 차트",
          "아키텍처 리팩토링 결과 보고, 백엔드 포트폴리오 및 기술 발표",
          "TLS·인증·방화벽 등 외부 변수 통제 조건을 함께 명시해야 수치 신뢰도 확보",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "Netflix Tudum이 기존 Kafka+Cassandra 기반 CQRS에서 오히려 컴포넌트(Kafka, Page Data Service, Cassandra)를 제거했는데도 여전히 'CQRS 아키텍처'라고 부르는 이유는 무엇인가요?",
        hint: "CQRS의 본질적 정의(쓰기와 읽기의 책임/모델 분리)와 특정 미들웨어(Kafka) 사용 여부를 구분해 보세요.",
        answer:
          "CQRS는 데이터를 변경하는 모델(Command)과 조회하는 모델(Query)을 분리하는 아키텍처 패턴이지, 반드시 Kafka나 별도 Read DB 서버를 써야 하는 기술 스택 규칙이 아닙니다. Tudum은 Ingestion의 `Hollow State Write`(쓰기)와 Page Construction의 `Hollow In-Memory State`(읽기)로 책임을 여전히 분리하면서 구현 방식만 요구사항에 맞게 교체했습니다.",
        backendTakeaway:
          "패턴(CQRS)과 특정 구현 수단(Kafka·NoSQL)을 동일시하지 말고, 데이터 규모와 일관성 요구에 맞는 가장 단순한 구현체를 선택해야 합니다.",
      },
      {
        question:
          "RAW Hollow가 조회 성능을 1.4초에서 0.4초로 크게 개선했는데도, 코딩하는기술사와 원문 블로그가 모든 서비스에 무조건 추천하지 않고 주의를 당부한 두 가지 제약은 무엇인가요?",
        hint: "로컬 메모리에 올라간 데이터 크기(130MB)와 여러 팀이 데이터 모델을 함께 쓸 때의 문제를 생각해 보세요.",
        answer:
          "첫째, 조회할 전체 데이터셋이 압축 후 각 애플리케이션 로컬 메모리에 상주할 수 있을 만큼 작아야 합니다(Tudum은 3년치 약 130MB). 둘째, 조회 서비스가 Hollow 데이터 모델에 강하게 결합되므로, 여러 팀이 동일 데이터 모델을 공유하면 스키마를 변경하기가 매우 까다로워집니다.",
        backendTakeaway:
          "인메모리 복제 아키텍처는 네트워크 홉을 없애는 대신 메모리 상한과 스키마 강결합이라는 명확한 비용을 동반합니다.",
      },
      {
        question:
          "아키텍처 다이어그램에서 Page Data Service가 Kafka를 향해 화살표를 그릴 때 발생할 수 있는 오해는 무엇이며, 코딩하는기술사는 어떻게 개선하라고 제안했나요?",
        hint: "호출 방향(컨슈머가 브로커에 폴링)과 데이터의 실제 흐름 방향(브로커 → 서비스)이 반대일 때 생기는 혼동을 떠올려 보세요.",
        answer:
          "서비스가 Kafka에서 데이터를 소비(Consume)한다는 의미로 서비스→Kafka 방향 화살표를 그리면, 독자가 '서비스가 Kafka로 데이터를 보낸다'고 오해할 수 있습니다. 따라서 화살표가 호출 방향인지 데이터 이동 방향인지 기준을 통일하고, 필요 시 'Consume' 같은 동작 라벨을 명시해 직관성을 높여야 합니다.",
        backendTakeaway:
          "화살표 방향은 다이어그램에서 가장 먼저 시선이 닿는 정보이므로, '요청 호출'과 '데이터 흐름' 중 하나의 기준을 정해 일관되게 그려야 합니다.",
      },
    ],
    backToChapterId: "ch1-global-enterprises",
  },
  {
    slug: "lecture-21-train-ticketing-architecture",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 21,
    imagePath: "/images/cs-slides/stage-6/lecture-21.jpg",
    flowSteps: [
      "앞단 방어선 (CDN/WAF/GW)",
      "대기열 API (ZADD NX / ZRANK)",
      "입장 스케줄러 (ZPOPMIN TopN)",
      "ActiveUser (ZSCORE · 3분 만료)",
      "예매 API (Lua 원자적 차감) → MQ → RDB",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=553296",
    instructorName: "코딩하는기술사",
    title: "명절 기차표 선착순 예매 | 구조와 동작 원리를 하나의 그림에 담기",
    subtitle:
      "수백만 동시 요청을 대기열로 받아두고 백엔드가 감당할 수 있는 만큼만 입장시키는 선착순 예매 아키텍처(Redis SortedSet, Lua 스크립트, MQ)와 경계·색상·화살표 두께·번호 분리·상세도 조절 기법을 다룬다.",
    readingMinutes: 14,
    coreQuestion:
      "수백만 명이 동시에 몰리는 선착순 예매 시스템을 개발자에게 소개할 때, 핵심 기술(Redis 자료구조·명령어)은 놓치지 않으면서도 전체 아키텍처가 어지럽지 않게 한 장에 담으려면 어떻게 표현해야 할까?",
    conceptCards: [
      {
        label: "STEP 1 · WAITING QUEUE",
        title: "Redis SortedSet 대기열 (`ZADD NX` / `ZRANK`)",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "대기열 API가 스코어를 접속 시간, 멤버를 UUID로 하여 `ZADD NX`로 중복 없이 등록하고, 클라이언트는 폴링하며 `ZRANK`로 순위를 확인합니다.",
        backendImpact:
          "동일 사용자의 재시도로 대기열이 중복 오염되는 것을 막고, 폴링 주기에 Jitter 분산 및 순위 거리 비례 간격 조절을 적용해 폴링 폭증을 완화합니다.",
      },
      {
        label: "STEP 2 · THROTTLING",
        title: "입장 스케줄러 (`ZPOPMIN`)와 ActiveUser 3분 만료",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "입장 스케줄러가 부하 테스트로 산정한 N만큼 `ZPOPMIN`으로 TopN을 꺼내 `ActiveUser` SortedSet(스코어=만료 시간, KTX/SRT 사례 3분)에 넣습니다.",
        backendImpact:
          "대기열이 아무리 쌓여도 백엔드가 감당할 수 있는 만큼만(스로틀링) 통과시키며, `ZREMRANGEBYSCORE`로 이탈·만료 세션을 자동 회수합니다.",
      },
      {
        label: "STEP 3 · ATOMICITY",
        title: "Lua 스크립트 원자적 차감 + MQ 비동기 영속화",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "예매 API가 `ZSCORE`로 입장 토큰 유효성을 검증한 뒤, 잔여 좌석 조회와 차감을 Lua 스크립트로 원자 실행하고 성공 건만 MQ를 거쳐 RDB에 저장합니다.",
        backendImpact:
          "조회와 차감 사이에 다른 요청이 끼어들어 초과 예매(Overbooking)가 나는 Race Condition을 Redis 싱글 스레드 Lua 실행으로 원천 차단합니다.",
      },
      {
        label: "DIAGRAM · GRANULARITY",
        title: "상세함 조절·화살표 두께·번호 체계 분리",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "핵심 기술인 Redis만 자료구조·명령어까지 상세 표기하고, 요청 규모에 따라 화살표 두께를 줄이며, 사용자 흐름(숫자/`3A`)과 스케줄러(`S1/S2`) 번호를 분리합니다.",
        backendImpact:
          "독자(개발자)가 반드시 정확히 구현해야 할 부분에 시선을 고정시키고, 결제·좌석 지정은 설계 범위 밖임을 명시해 불필요한 논의를 차단합니다.",
      },
    ],
    comparisonTable: {
      title: "명절 기차표 선착순 예매 3단계 Redis 연산 및 다이어그램 시각 매핑",
      headers: ["단계 / 흐름", "핵심 Redis 명령어 & 메커니즘", "다이어그램 시각 표현 (코딩하는기술사)"],
      rows: [
        [
          "1단계: 대기열 등록·조회",
          "SortedSet `ZADD NX`(중복 방지), `ZRANK`(순위 조회), 폴링 Jitter",
          "파란색 계열 통일, 가장 두꺼운 초입 화살표(수백만 트래픽), 앞단 방어선 분리",
        ],
        [
          "2단계: 입장 스케줄링",
          "`ZPOPMIN`(TopN 스로틀링), `ActiveUser` 3분 만료, `ZREMRANGEBYSCORE`",
          "갈색 계열 통일, 사용자 번호와 구분되는 `S1`/`S2` 백단 스케줄러 전용 번호",
        ],
        [
          "3단계: 예매 & 영속 저장",
          "`ZSCORE`(토큰 검증), Lua 스크립트(원자적 차감), MQ → 워커 RDB 저장",
          "검정색 계열, 기존 인증 서버는 점선 박스, 예매 저장 구간은 얇은 화살표",
        ],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 실무 갤러리 기법: 한 장의 그림에 '컨셉·경계·구현 디테일' 녹이기",
      lead: "코딩하는기술사는 '수백만 동시 요청을 대기열로 받아두고 백엔드가 처리할 수 있는 만큼만 들여보낸다'는 보조 설명으로 그림의 컨셉을 먼저 선언하고, 4가지 표현 기법으로 복잡한 선착순 아키텍처를 정리합니다.",
      points: [
        {
          title: "1. 번호 체계 분리 (`1, 2, 3A` vs `S1, S2`)와 설계 범위 밖 명시",
          detail:
            "사용자 요청에 의해 흐르는 단계는 숫자(1, 2, 3)와 세부 과정(`3A`)으로 매기고, 사용자와 무관하게 백엔드에서 주기적으로 도는 입장 스케줄러는 `S1`, `S2`로 분리했습니다. 두 흐름을 같은 숫자 체계로 섞으면 읽는 사람이 순서가 엉킨 듯한 혼란을 느끼기 때문입니다. 또한 결제와 좌석 번호 지정은 대규모 트래픽 대상이 아니므로 '설계 범위 밖'임을 그림에 명확히 적어 질문 방향을 제어했습니다.",
        },
        {
          title: "2. 화살표 두께로 트래픽 스로틀링 시각화",
          detail:
            "글로 '스로틀링으로 트래픽을 줄인다'고 쓰는 대신, 앞단 방어선과 대기열 초입 화살표는 매우 두껍게 그리고, 입장 스케줄러를 거쳐 예매 API와 MQ·RDB로 들어가는 화살표는 가늘게 표현했습니다. 화살표 굵기의 변화만으로도 아키텍처의 존재 이유(부하 완충)가 직관적으로 전달됩니다.",
        },
        {
          title: "3. 강조 대상에 따른 상세함(Granularity) 차등 조절",
          detail:
            "이 다이어그램의 목적은 개발자에게 'Redis로 선착순 아키텍처를 구현하는 핵심 원리'를 전달하는 것입니다. 그래서 앞단 방어선(CDN·WAF·GW)이나 인증 서버(점선 박스)는 역할명만 적고 별도 다이어그램으로 미룬 반면, 중앙의 Redis 영역만 밝은 배경색으로 띄우고 `SortedSet`, `ZADD NX`, `Lua 스크립트`까지 구체적으로 적어 개발자가 실수 없이 구현하도록 유도했습니다.",
        },
      ],
    },
    codeExample: {
      title: "Redis SortedSet 대기열 등록(`ZADD NX`) 및 Lua 원자적 좌석 차감",
      language: "typescript",
      code: `import Redis from "ioredis";

const redis = new Redis();

// 1단계: 대기열 중복 방지 등록 (NX 옵션으로 기존 대기자의 접속 시간 덮어쓰기 차단)
export async function enqueueUser(userId: string): Promise<number | null> {
  const score = Date.now();
  await redis.zadd("queue:waiting", "NX", score, userId);
  return redis.zrank("queue:waiting", userId);
}

// 3단계: 입장 토큰 검증(ZSCORE) 후 Lua 스크립트로 잔여 좌석 확인 + 차감을 원자 실행
const DECREMENT_SEAT_LUA = \`
  local expireAt = tonumber(redis.call('ZSCORE', KEYS[1], ARGV[1]))
  if not expireAt or expireAt < tonumber(ARGV[2]) then
    return -1 -- 미입장 또는 3분 만료
  end
  local remain = tonumber(redis.call('GET', KEYS[2]) or '0')
  local reqCount = tonumber(ARGV[3])
  if remain < reqCount then
    return 0 -- 잔여 좌석 부족
  end
  redis.call('DECRBY', KEYS[2], reqCount)
  return 1 -- 차감 성공 -> 이후 MQ 발행 및 워커 RDB 저장
\`;

export async function tryReserveSeat(trainId: string, userId: string, count: number) {
  const now = Date.now();
  const res = await redis.eval(
    DECREMENT_SEAT_LUA,
    2,
    "queue:active_users",
    \`train:seats:\${trainId}\`,
    userId,
    now,
    count
  );
  return Number(res);
}`,
      explanation:
        "21강에서 코딩하는기술사가 '다른 요청이 끼어들 수 없도록' Redis 부분만 명령어와 Lua 스크립트까지 상세히 그려 개발자에게 전달하고자 했던 핵심 원자성 로직입니다.",
    },
    realWorldSystems: {
      title: "선착순 대기열·트래픽 스로틀링 아키텍처 실무 체크리스트",
      headers: ["설계 포인트", "구현 메커니즘", "실무 장애 예방 효과"],
      rows: [
        [
          "중복 등록 방지",
          "`ZADD NX` (멤버: UUID, 스코어: 접속 타임스탬프)",
          "새로고침·재요청 시 기존 순번이 초기화되거나 중복 카운트되는 문제 차단",
        ],
        [
          "폴링 부하 제어",
          "Jitter 분산 + 순위가 멀면 길게, 가까우면 짧게 폴링 간격 조절",
          "수백만 대기자가 같은 1초 주기로 동시 폴링하는 Thundering Herd 방지",
        ],
        [
          "이탈 사용자 정리",
          "ActiveUser 만료 시간(예: 3분) + `ZREMRANGEBYSCORE` 주기 삭제",
          "입장 후 이탈한 사용자가 백엔드 동시 처리 슬롯을 영구 점유하는 누수 방지",
        ],
        [
          "비동기 영속 저장",
          "Lua 차감 성공 이벤트만 MQ 발행 → 워커가 RDB 트랜잭션 저장",
          "RDB 커넥션 고갈 없이 내구성과 처리량을 확보(트래픽 따라 직접 저장도 가능)",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "대기열 예매 시스템에서 잔여 좌석 확인(`GET`)과 차감(`DECRBY`)을 애플리케이션 서버 코드의 `if`문으로 처리하지 않고 Redis Lua 스크립트로 묶은 이유는 무엇일까요?",
        hint: "두 명령어 사이에 다른 예매 요청이 끼어들었을 때 어떤 데이터 정합성 문제가 터지는지 생각해 보세요.",
        answer:
          "애플리케이션에서 `GET`으로 잔여 좌석 1석을 확인한 뒤 `DECRBY`를 보내는 사이에 다른 요청 스레드가 동시에 `GET`을 수행해 둘 다 잔여 1석으로 판단하면 초과 예매(음수 좌석)가 발생합니다. Lua 스크립트는 Redis 싱글 스레드 이벤트 루프 안에서 중단 없이 원자적으로 실행되므로 다른 요청이 끼어들 수 없습니다.",
        backendTakeaway:
          "분산 환경에서 Redis 기반 재고/좌석 차감은 Read-Check-Write가 한 덩어리의 원자적 연산(Lua 또는 Redis Transaction)이어야 안전합니다.",
      },
      {
        question:
          "전체 아키텍처 다이어그램에서 사용자 흐름(1, 2, 3A)과 입장 스케줄러 흐름(S1, S2)의 번호 체계를 분리한 이유는 무엇이며, 화살표 두께 차이는 무엇을 전달하나요?",
        hint: "독립적으로 도는 백그라운드 스케줄러를 사용자 액션 번호와 섞었을 때의 혼란과 스로틀링 컨셉을 연결해 보세요.",
        answer:
          "입장 스케줄러는 사용자 요청 흐름과 무관하게 백엔드에서 주기적으로 돌기 때문에 `S1/S2`로 분리해야 시간·인과 순서 혼란을 막을 수 있습니다. 또한 초입의 두꺼운 화살표에서 예매·저장 단계의 얇은 화살표로 두께를 줄여, 대기열 스로틀링으로 백단 트래픽이 획기적으로 감소한다는 아키텍처 핵심을 시각적으로 전달했습니다.",
        backendTakeaway:
          "비동기/스케줄러 흐름과 동기 요청 흐름이 한 그림에 공존할 때는 번호 체계나 선 스타일을 분리해 독자의 시간축 혼동을 막아야 합니다.",
      },
      {
        question:
          "코딩하는기술사는 이 다이어그램에서 왜 앞단 방어선(CDN, 방화벽, API Gateway)이나 인증 서버는 간략히 적고 Redis 부분만 자료구조와 명령어까지 상세히 적었을까요?",
        hint: "이 다이어그램의 대상(개발자)과 목적(선착순 핵심 메커니즘 전달)을 떠올려 보세요.",
        answer:
          "이 그림의 목적은 개발자에게 'Redis를 핵심으로 대규모 선착순 처리를 구현하는 방법'을 전달하는 것이기 때문입니다. 모든 영역을 같은 상세도로 그리면 그림이 너무 복잡해지므로, 강조할 Redis만 상세도를 높이고 방어선이나 인증 서버·결제 범위는 생략하거나 별도 다이어그램으로 분리해 복잡도를 통제했습니다.",
        backendTakeaway:
          "다이어그램의 모든 컴포넌트가 동일한 상세도를 가질 필요는 없으며, 핵심 메시지 영역에만 해상도를 집중해야 합니다.",
      },
    ],
    backToChapterId: "ch2-high-concurrency",
  },
  {
    slug: "lecture-22-train-ticketing-sequence",
    stageSlug: "stage-6-real-world-cases",
    stageTitle: "Stage 6 · Real-World Case Studies (인프런 17~28강)",
    slideNumber: 22,
    imagePath: "/images/cs-slides/stage-6/lecture-22.jpg",
    flowSteps: [
      "웹 브라우저 (대기열 진입)",
      "대기열 API (ZADD NX · UUID)",
      "PAR A: 입장 스케줄러 (1초 루프)",
      "PAR B: loop 폴링 (ZSCORE/ZRANK)",
      "alt 분기 (대기 / 3분 입장 / 만료)",
    ],
    sourceUrl: "https://www.inflearn.com/courses/lecture?courseId=345960&unitId=553313",
    instructorName: "코딩하는기술사",
    title: "명절 기차표 선착순 예매 | 시퀀스 다이어그램으로 상세 동작 표현하기",
    subtitle:
      "21강의 전체 구조도에서 대기열 등록·입장 처리만 떼어내 `PAR`(병렬), `loop`(반복), `alt`(조건 분기) 시퀀스 다이어그램으로 구체화하며, 0-based 순위 보정(+1)과 지터 폴링 설계까지 상세히 표현한다.",
    readingMinutes: 11,
    coreQuestion:
      "전체 아키텍처 구조도만으로는 드러나지 않는 '입장 스케줄러의 1초 루프'와 '사용자의 폴링·조건 분기(대기/입장/만료)'가 동시에 맞물려 돌아가는 시간 흐름을 시퀀스 다이어그램으로 어떻게 오해 없이 표현할까?",
    conceptCards: [
      {
        label: "SEQUENCE · PAR",
        title: "`PAR` 병렬 블록: 독립 실행 흐름의 공존",
        sharedOrIsolated: "격리 (Isolated)",
        summary:
          "`PAR`(Parallel) 블록 내부를 점선으로 나누어, 입장 스케줄러 흐름(A)과 사용자 폴링 흐름(B)이 순서 없이 각자 독립적으로 실행됨을 표현합니다.",
        backendImpact:
          "스케줄러가 돌고 나서 폴링이 일어난다는 식의 순차적 오해를 없애고, 두 비동기 루프가 Redis 상태를 매개로 느슨하게 맞물림을 명확히 보여줍니다.",
      },
      {
        label: "SEQUENCE · LOOP & ALT",
        title: "`loop` 반복 + `alt` 조건 분기 (대기/입장/만료)",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "`loop`는 1초 스케줄러 및 사용자 주기 폴링을, `alt`는 `if-else`처럼 대기 중(`ZRANK+1`), 입장 허용(3분 토큰), 만료/이탈(재등록) 3갈래를 분기합니다.",
        backendImpact:
          "0부터 시작하는 Redis `ZRANK` 값에 `+1`을 더해 UI에 노출하는 세밀한 비즈니스 규칙과 만료 시 재진입 루프까지 구현 전에 합의할 수 있습니다.",
      },
      {
        label: "CONSISTENCY · ATOMIC",
        title: "스케줄러의 `ZPOPMIN` → `ActiveUser` Lua 원자 처리",
        sharedOrIsolated: "공유 (Shared)",
        summary:
          "매초 부하 테스트로 검증된 허용량 N(예: 초당 100~200명)을 `ZPOPMIN`으로 꺼내 `ActiveUser`에 넣는 두 연산을 Lua 스크립트로 묶어 원자 처리합니다.",
        backendImpact:
          "`ZPOPMIN` 직후 장애로 `ActiveUser` 등록이 누락되어 대기자가 공중분해되는 중간 상태 유실(Lost User) 사고를 방지합니다.",
      },
      {
        label: "DIAGRAM · CONSISTENCY",
        title: "연관 다이어그램 간 번호·색상 일관성 & 범위 제한",
        sharedOrIsolated: "커널 메타데이터",
        summary:
          "웹 브라우저·대기열 API·Redis·입장 스케줄러 4개만 남기고 로그인·예매는 생략하되, 21강 전체 그림의 번호(1번)와 색상(파랑·녹색·주황)을 그대로 승계했습니다.",
        backendImpact:
          "전체 구조도와 상세 시퀀스를 나란히 두고 볼 때 독자가 색과 번호만으로 두 그림의 대응 지점을 즉시 연결해 인지 비용이 크게 줄어듭니다.",
      },
    ],
    comparisonTable: {
      title: "전체 아키텍처 다이어그램(21강) vs 상세 시퀀스 다이어그램(22강) 역할 비교",
      headers: ["비교 기준", "전체 구조·동작 그림 (21강)", "상세 시퀀스 다이어그램 (22강)"],
      rows: [
        [
          "표현 대상 범위",
          "앞단 방어선 ~ 대기열 ~ 스케줄러 ~ 예매 API ~ MQ/RDB 전체",
          "웹 브라우저, 대기열 API, Redis 대기열, 입장 스케줄러 4개 집중",
        ],
        [
          "잘 드러나는 정보",
          "경계 구분, 트래픽 규모(화살표 두께), 전체 시스템 토폴로지",
          "시간 흐름, 병렬 실행(`PAR`), 반복(`loop`), 3갈래 조건 분기(`alt`)",
        ],
        [
          "세부 구현 디테일",
          "단계별 주요 Redis 명령어 및 Lua 차감 개관",
          "서버 제어 폴링 간격+Jitter, `ZRANK + 1` UI 표기, 3분 만료 재등록",
        ],
      ],
    },
    kernelDeepDive: {
      title: "코딩하는기술사의 시퀀스 다이어그램 실무 활용법: 정석 표기와 일관성의 힘",
      lead: "코딩하는기술사는 요즘 UML 시퀀스 다이어그램을 예전보다 덜 그리지만, 여전히 복잡한 비동기 상호작용을 이해시키고 면접이나 정석 리뷰어를 설득하는 데 가장 강력한 무기라고 강조합니다.",
      points: [
        {
          title: "1. `PAR`, `loop`, `alt`를 프로그래밍 문법에 매핑해 읽기",
          detail:
            "`PAR` 내부의 점선 구분선은 위아래 흐름이 순차 실행이 아니라 병렬로 각각 움직인다는 뜻이고, `loop`는 프로그래밍의 `while/for` 반복문, `alt`(Alternative)는 `if-else` 조건 분기에 해당합니다. 대기 중(`ZRANK+1` 노출) / 입장 허용(3분 토큰 발급) / 만료·이탈(재등록)의 3가지 상태 전이가 `alt` 블록 하나로 빈틈없이 표현됩니다.",
        },
        {
          title: "2. 전체 그림과 시퀀스 그림 간 번호·색상 일관성 유지",
          detail:
            "21강의 전체 아키텍처 다이어그램에서 사용했던 번호(예: 1번 대기열 등록)와 색상(파란색, 녹색, 주황색)을 22강 시퀀스 다이어그램에서도 그대로 유지했습니다. 코딩하는기술사는 두 그림이 같은 시스템을 다른 해상도로 비추는 것이므로 표기법을 통일해야 독자가 길을 잃지 않는다고 조언합니다.",
        },
        {
          title: "3. 학습용 생략 vs 실무용 확장 판단 기준",
          detail:
            "강의에서는 가독성을 위해 로그인과 예매 처리를 제외하고 4개 생명선(Lifeline)만 그렸으며, 다루지 않는 범위를 그림에 별도로 명시했습니다. 코딩하는기술사는 '실무에서 팀 내 구현 설계서로 쓸 때는 생략한 로그인·예매 처리 흐름까지 끝까지 포함하는 것이 좋다'며 상황별 유연한 범위 조절을 권합니다.",
        },
      ],
    },
    codeExample: {
      title: "PAR 흐름 A(1초 스케줄러 Lua 이동) & 흐름 B(폴링 상태 분기 + Jitter)",
      language: "typescript",
      code: `import Redis from "ioredis";

const redis = new Redis();

// [PAR 흐름 A] 1초마다 부하 테스트 검증 N명(예: 150명)을 대기열 -> ActiveUser로 원자 이동
const ADMIT_TOP_N_LUA = \`
  local popped = redis.call('ZPOPMIN', KEYS[1], tonumber(ARGV[1]))
  local expireAt = tonumber(ARGV[2])
  for i = 1, #popped, 2 do
    local userId = popped[i]
    redis.call('ZADD', KEYS[2], expireAt, userId)
  end
  return #popped / 2
\`;

export async function runAdmissionTick(limitN = 150) {
  const expireAt = Date.now() + 3 * 60 * 1000; // 입장 후 3분 유효
  return redis.eval(ADMIT_TOP_N_LUA, 2, "queue:waiting", "queue:active_users", limitN, expireAt);
}

// [PAR 흐름 B] 사용자 폴링: ActiveUser -> 대기열 순위 확인 및 alt(입장/대기/만료) 분기
export async function pollQueueStatus(userId: string) {
  const activeExpire = await redis.zscore("queue:active_users", userId);
  if (activeExpire && Number(activeExpire) > Date.now()) {
    return { status: "ADMITTED", tokenExpireAt: Number(activeExpire) };
  }

  const waitScore = await redis.zscore("queue:waiting", userId);
  const rankZeroBased = await redis.zrank("queue:waiting", userId);
  if (waitScore === null || rankZeroBased === null) {
    // [alt 3] 만료 또는 이탈 -> 클라이언트에서 다시 대기열 등록(ZADD NX)으로 복귀
    return { status: "EXPIRED_OR_NOT_FOUND", nextPollMs: 0 };
  }

  // [alt 1] 대기 중: Redis 0-based 순위에 +1 보정 + 서버 제어 폴링 간격(Jitter 포함)
  const displayRank = rankZeroBased + 1;
  const baseDelayMs = displayRank > 10_000 ? 5000 : 1500;
  const jitterMs = Math.floor(Math.random() * 500);
  return { status: "WAITING", rank: displayRank, nextPollMs: baseDelayMs + jitterMs };
}`,
      explanation:
        "22강 시퀀스 다이어그램의 `PAR` 블록 안 두 흐름(입장 스케줄러의 `ZPOPMIN`+`ActiveUser` 원자적 Lua 이동과 사용자 폴링의 `ZSCORE`/`ZRANK + 1` 및 서버 제어 Jitter 응답)을 그대로 구현한 코드입니다.",
    },
    realWorldSystems: {
      title: "시퀀스 다이어그램 주요 표기 요소 및 선착순 대기열 적용 포인트",
      headers: ["표기 / 설계 요소", "의미 및 역할", "실무 적용 주의사항"],
      rows: [
        [
          "`PAR` (Parallel)",
          "점선 구획 내 흐름들이 순서 없이 독립·병렬 동작함을 명시",
          "스케줄러 워커와 클라이언트 폴링처럼 비동기로 맞물리는 구조 설명에 최적",
        ],
        [
          "`loop` (Iteration)",
          "고정 주기(1초 스케줄러) 또는 조건 충족 시까지 클라이언트 폴링 반복",
          "폴링 주기를 서버가 내려주고 Jitter를 섞어 동시 재요청 스파이크 방지",
        ],
        [
          "`alt` (Alternative)",
          "대기(`ZRANK+1`) / 입장(3분 토큰) / 만료(재등록) 상호 배타 분기",
          "예외/만료 복귀 경로까지 그려두어야 엣지 케이스 누락 없이 구현 가능",
        ],
      ],
    },
    deepRecalls: [
      {
        question:
          "시퀀스 다이어그램에서 입장 스케줄러(흐름 A)와 사용자 폴링(흐름 B)을 `PAR` 블록 안에 점선으로 나누어 배치한 이유는 무엇인가요?",
        hint: "입장 스케줄러가 끝나야 사용자 폴링이 실행되는 직렬 관계인지 생각해 보세요.",
        answer:
          "`PAR` 블록은 점선으로 구분된 두 흐름이 시간적 선후 순서 없이 각각 독립적·병렬적으로 실행됨을 뜻합니다. 입장 스케줄러는 매 1초마다 백엔드에서 독립적으로 돌고, 사용자 브라우저의 폴링 역시 각 클라이언트의 주기에 맞춰 독립적으로 동작하다가 Redis 상태를 통해 상호작용하기 때문입니다.",
        backendTakeaway:
          "배치/스케줄러 워커와 API 요청 스레드가 공유 저장소(Redis/DB)를 사이에 두고 비동기로 동작할 때는 `PAR` 블록으로 병렬성을 명시해야 오해가 없습니다.",
      },
      {
        question:
          "입장 스케줄러가 Redis 대기열에서 `ZPOPMIN`으로 사용자를 꺼낸 뒤 `ActiveUser`에 등록하는 과정까지 Lua 스크립트로 원자 처리해야 하는 이유는 무엇인가요?",
        hint: "`ZPOPMIN`은 대기열에서 데이터를 삭제하면서 꺼내오는 명령어라는 점에 주목하세요.",
        answer:
          "`ZPOPMIN`은 대기열에서 해당 사용자를 제거하면서 반환합니다. 만약 `ZPOPMIN` 실행 후 네트워크 오류나 스케줄러 프로세스 다운으로 `ActiveUser` 등록(`ZADD`)이 실패하면, 해당 사용자는 대기열에서도 사라지고 입장 목록에도 없는 상태가 되어 순번을 통째로 잃어버립니다. Lua 스크립트로 묶으면 두 연산이 한 번에 성공하거나 함께 실패해 안전합니다.",
        backendTakeaway:
          "상태 이동(대기 → 활성)을 두 개의 분리된 Redis 명령으로 구현하면 장애 순간 데이터 유실 창(Window)이 열립니다.",
      },
      {
        question:
          "사용자 폴링 응답에서 대기열 순위 조회 시 `ZRANK` 결과에 `+1`을 더하고, 다음 폴링 간격에 서버 제어 + Jitter를 적용하는 실무적 이유는 무엇인가요?",
        hint: "Redis SortedSet 인덱스의 시작 숫자와 수만 명의 브라우저가 정확히 같은 주기로 폴링할 때의 부하를 떠올려 보세요.",
        answer:
          "Redis `ZRANK`는 0부터 시작하므로 사용자 UI에는 `+1`을 더해 1등부터 자연스럽게 표시해야 합니다. 또한 모든 클라이언트가 고정 1초로 동시에 폴링하면 트래픽이 특정 밀리초에 몰리므로, 서버가 순위에 비례해 폴링 간격을 내려주고 Jitter(무작위 지연)를 더해 요청을 시간축에 고르게 분산시킵니다.",
        backendTakeaway:
          "대규모 대기열 UI의 폴링 주기는 클라이언트에 하드코딩하지 말고 서버 응답으로 동적 제어(Backpressure)할 수 있어야 합니다.",
      },
    ],
    backToChapterId: "ch2-high-concurrency",
  },
];
