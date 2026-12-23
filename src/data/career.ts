export interface CareerCompany {
  id: string;
  company: string;
  employmentType: string;
  period: string;
  team: string;
  role: string;
  client: string;
  summary: string;
  highlights: string[];
  projectIds: string[];
  note?: string;
}

export interface BackgroundSummary {
  education: {
    school: string;
    college: string;
    major: string;
    period: string;
    degree: string;
    note: string;
  };
  certifications: Array<{
    name: string;
    issuer: string;
    acquiredDate: string;
  }>;
  internship: {
    company: string;
    period: string;
    duration: string;
    summary: string;
  };
  awards: Array<{
    title: string;
    date: string;
    organizer: string;
    project: string;
  }>;
  militaryService: {
    branch: string;
    period: string;
  };
}

export interface CoreSkillGroup {
  category: string;
  skills: string[];
  linkedProjectIds: string[];
}

export interface StrengthMitigationAxis {
  axis: string;
  strengthTitle: string;
  strengthDetail: string;
  evidenceProjectIds: string[];
  growthArea: string;
  mitigation: string;
}

export interface ProjectTradeoff {
  issue: string;
  choice: string;
  tradeoff: string;
}

export interface ProjectMetric {
  label: string;
  before?: string;
  after: string;
  delta?: string;
  note: string;
}

export interface ProjectCase {
  id: string;
  code: string;
  slug: string;
  category: "professional" | "personal";
  featured: boolean;
  expIds: string[];
  titleShort: string;
  title: string;
  kicker: string;
  company: string;
  period: string;
  roleSummary: string;
  tags: string[];
  oneLineImpact: string;
  contextAndScale: string[];
  tradeoffs: ProjectTradeoff[];
  verifiedMetrics: ProjectMetric[];
  boundaries: string[];
  nextStep: string;
  links?: Array<{ label: string; url: string }>;
}

export const CAREER_PROFILE = {
  name: "임재원 (Jaewon Lim)",
  kicker: "BACKEND · PLATFORM · AI-NATIVE ENGINEER",
  headline:
    "트랜잭션과 연동 경계를 분명히 나눠 데이터 정합성을 지키고, 실행 흐름과 운영 지표를 근거로 성능을 개선합니다.",
  summaryMeta:
    "임재원 (Jaewon Lim) · 경력 8~9년차 (금융 5년 8개월 · MLOps/MES 2년 6개월 · 차량 HMI PL 1년)",
  publicLinks: {
    github: "https://github.com/jade-builds",
    engineeringNotebook: "https://jade-builds.github.io/blogs/",
    engineeringNotebookRepo: "https://github.com/jade-builds/blogs",
    legacyDevlog: "https://jade-devblog.vercel.app/",
  },
  engineeringPrinciples: [
    "장애가 나면 원인 분석이 끝날 때까지 기다리지 않고, 우선 확인된 영향 범위와 다음 공유 시각을 팀에 먼저 알려 초기 대응이 함께 움직이게 합니다.",
    "실행 지표와 데이터 정합성부터 확인합니다. 개발 환경에서 시험한 수치나 진행 중인 과제는 실운영 완료 실적과 분명히 나눠 기록합니다.",
  ],
  bio: {
    short: [
      "현대오토에버 SF융합기술팀 책임으로 스마트팩토리와 MLOps 플랫폼을 설계·운영하고 있습니다. CI/CD 표준화와 PostgreSQL 17 HA 전환, 클라우드 EOS 이관을 맡았습니다. 또한 다중 Pod 비동기 E2E 검증, AI 협업 기반 Java/Spring 현대화, 공통 TOTP MFA 구축을 수행하고 있습니다.",
      "다우기술 선임으로 5년 8개월 동안 키움저축은행과 키움증권 시스템을 담당했습니다. 여신 4채널 대외연동과 24명 규모 차세대 공통파트 PL을 맡았고, ForkJoinPool과 집합 DML로 대량 배치 시간을 줄였습니다. 피크 부하에서 반복되던 JVM 메모리 누수도 서버 증설 없이 원인을 찾아 해결했습니다. 이와 함께 200여 개 금융 DB 운영과 NICE CHIPS 일 배치 구축도 수행했습니다.",
      "커리어 초반에는 MDS테크 주임으로 현대자동차 차량 세로형 내비게이션 HMI 데모 프로젝트에 참여했습니다. 공통 터치 엔진을 설계하고 개발파트 PL을 맡아 협력사 개발자 3명의 온보딩을 진행했습니다.",
    ],
    detailed: [
      "금융권(키움증권·키움저축은행)에서는 원장과 대외 전문의 송수신 상태가 중간에 끊기거나 어긋나지 않도록 처리 순서를 맞추며 백엔드 기본기를 다졌습니다. 요청의 처리 경계와 트랜잭션 단위를 분명하게 나누고 SQL 실행계획을 튜닝하는 일을 꾸준히 맡았습니다. 24명 규모의 차세대 리뉴얼에서는 공통파트 PL로서 송수신 추상화, Profile 기반 프록시, GitLab 3단계 코드 리뷰 체계를 정착시켰습니다.",
      "현대오토에버 합류 이후에는 4종 이기종 DBMS 호환 전환을 마치고 팀 최초로 JUnit 회귀 테스트를 도입했습니다. 이어서 사내 클라우드 MLOps 플랫폼(CoreNect)의 CI/CD를 표준화하고, PostgreSQL 17 HA 전환과 미들웨어 무중단 이관을 수행했습니다. 이후에는 Kubernetes EndpointSlice를 활용해 다중 Pod 환경의 비동기 콜백 검증 체계를 구축했습니다.",
      "최근에는 Claude Code 기반 멀티 에이전트를 레거시 MES 현대화와 Grafana 주간 PDF 리포팅 자동화에 활용하고 있습니다. 레거시 현대화에서는 Java 21·Spring 7·Boot 4.1 기반으로 185개 매퍼를 전환했습니다. 다만 AI가 만든 코드를 그대로 반영하지 않고, 실운영 환경과 같은 조건의 PostgreSQL에서 회귀 테스트를 돌려 검증하며 최종 반영 여부는 직접 확인하는 방식을 지키고 있습니다.",
    ],
  },
} as const;

export const CAREER_COMPANIES: readonly CareerCompany[] = [
  {
    id: "hyundai-autoever",
    company: "현대오토에버",
    employmentType: "정규직 (재직 중)",
    period: "2024.06 ~ 현재",
    team: "SF융합기술팀",
    role: "Backend · MLOps · Platform Engineer / 프로젝트 PL / 책임",
    client: "현대자동차 (스마트팩토리 · CoreNect MLOps · MES)",
    summary:
      "사내 MLOps 플랫폼(CoreNect)의 클라우드 CI/CD 표준화와 PostgreSQL 17 HA 전환, EOS 무중단 이관을 주도했습니다. 다중 Pod 비동기 검증 체계와 Grafana 주간 PDF 리포팅을 구축했으며, AI 협업 기반 레거시 Java/Spring 현대화와 공통 TOTP MFA 통합도 진행했습니다. 초기에는 이기종 4종 DB 호환 전환과 JUnit 도입, 타 공장 전개 PL을 맡았습니다.",
    highlights: [
      "AI 협업으로 MyBatis 매퍼 185개(1,729곳)를 전환했습니다. PostgreSQL 회귀 테스트 15건 중 14건도 통과시켰고, 공통 TOTP MFA 소스 18개를 하나로 통합했습니다.",
      "Kubernetes EndpointSlice 기반 다중 Pod 비동기 콜백 검증(157 tests)을 통과시켰습니다. 불필요한 의존성을 정리해 CPU 추론 이미지 크기를 6.96GB에서 2.87GB로 58.8% 줄였습니다.",
      "PostgreSQL 17 HA 전환 후 309,689행 전수 일치를 확인했고, OpenSearch 1,038개 인덱스를 순차 교체했습니다.",
      "사내 클라우드 GitLab CI/CD를 표준화해 배포 시간을 30~60분에서 5분 미만으로 줄였습니다. 이 과정에서 11개 팀(86.7%)을 조율했고, Grafana 주간 PDF 리포트는 5개 그룹 대상 7분 37초에 발송되도록 자동화했습니다.",
      "이기종 4종 DBMS 호환 전환과 팀 최초 JUnit 도입을 단독 수행(100%)했고, 타 공장 진단 시스템 전개 PL(40%)을 맡았습니다.",
    ],
    projectIds: [
      "proj-07-ai-mes-modernization",
      "proj-05-async-e2e-callback",
      "proj-06-pg-ha-eos-migration",
      "proj-08-mlops-cicd-observability",
      "proj-09-smart-factory-db-junit",
    ],
  },
  {
    id: "daou-technology",
    company: "다우기술",
    employmentType: "정규직",
    period: "2018.10 ~ 2024.06",
    team: "운영팀",
    role: "Backend Engineer / 공통파트 PL / DB 운영 / 선임",
    client: "키움저축은행 · 키움증권",
    summary:
      "키움저축은행과 키움증권에서 여신 4채널 대외연동과 24명 규모 차세대 공통파트 PL을 맡았습니다. ForkJoinPool과 집합 DML로 대량 배치 처리 시간을 단축했고, 서버 증설 없이 JVM 메모리 누수 원인을 찾아 해결했습니다. 아울러 200여 개 금융 DB 운영·튜닝과 NICE CHIPS 일 배치 구축도 담당했습니다.",
    highlights: [
      "여신 조회 중복 루프를 10단계에서 4단계로 줄였습니다. 덕분에 응답이 10초 이내로 들어오며 약 95% 개선됐고, 제휴 4채널(일 2만여 건)도 연동했습니다.",
      "24명 규모 차세대 공통파트 PL로서 전문 송수신 분리와 Profile 프록시, GitLab 3단계 코드 리뷰 체계를 정착시켰습니다.",
      "ForkJoinPool과 고객 단위 트랜잭션 분리로 주요 배치 시간을 28분에서 9분대로 68% 줄였습니다. 개인정보 파기 배치는 집합 DML로 바꿔 4시간에서 1~1.5시간으로 75% 단축했습니다.",
      "WhaTap APM과 Heap Dump로 인증 캐시 누수 원인을 규명해 서버 증설 없이 피크 Heap을 10GB에서 3.5GB로 65% 줄였습니다. GC 발생도 200건에서 80건으로 60% 감소했습니다.",
      "약 200여 개 금융 DB의 파티션·인덱스·SQL을 튜닝했습니다. NICE CHIPS 일 배치용 Metadata 양방향 직렬화와 검증 뷰어도 단독으로 구축했습니다.",
    ],
    projectIds: [
      "proj-01-loan-integration",
      "proj-02-batch-tx",
      "proj-03-jvm-cache-rca",
      "proj-10-finance-data-db-tuning",
    ],
  },
  {
    id: "mds-technology",
    company: "MDS테크",
    employmentType: "정규직",
    period: "2017.04 ~ 2018.04",
    team: "SDS3팀",
    role: "HMI Developer / 개발파트 PL / 주임",
    client: "현대자동차",
    summary:
      "차량 세로형 내비게이션 HMI 데모 프로젝트에서 C/C++와 EB Guide로 공통 터치 이벤트 엔진과 클러스터·홈 화면을 구현했습니다. 개발 4명·디자인 2명 규모의 개발파트 PL을 맡아 협력사 개발자 3명의 온보딩을 진행했습니다.",
    highlights: [
      "원클릭·더블클릭·롱터치·4방향 드래그 공통 터치 엔진을 만들고, 클러스터·홈 화면과 아이콘 자동 정렬 기능을 구현했습니다.",
      "협력업체 개발자 3명에게 솔루션을 교육하고, 작업 속도에 맞춰 업무를 유동적으로 재배치해 데모 범위를 기한 안에 마쳤습니다.",
    ],
    projectIds: ["proj-11-automotive-hmi-pl"],
    note: "경영상 사유에 따른 소속 팀(SDS3팀) 해체 퇴사",
  },
];

export const BACKGROUND_SUMMARY: BackgroundSummary = {
  education: {
    school: "광운대학교",
    college: "전자정보공과대학",
    major: "컴퓨터공학과",
    period: "2010.03 ~ 2016.02",
    degree: "학사",
    note: "공학교육인증 이력 포함",
  },
  certifications: [
    {
      name: "정보처리기사",
      issuer: "한국산업인력공단",
      acquiredDate: "2016.07.15",
    },
  ],
  internship: {
    company: "㈜넷맨",
    period: "2016.09 ~ 2016.11",
    duration: "8주 인턴",
    summary: "Python·C++ 벤치마크, 패킷 캡처, JSON 인터페이스 서버 개발",
  },
  awards: [
    {
      title: "무한상상 발명한마당 학회장상(다빈치상, 2위)",
      date: "2015.10",
      organizer: "국립과천과학관 · 한국통신학회",
      project: "Smart Safety Bike",
    },
    {
      title: "한이음 엑스포 2015 공모전 동상",
      date: "2015.11",
      organizer: "교육부 · 한국공학교육인증원",
      project: "Smart Safety Bike",
    },
    {
      title: "교내 창업 공모전 수상",
      date: "2015",
      organizer: "광운대학교",
      project: "스마트 한지 감성 조명",
    },
  ],
  militaryService: {
    branch: "육군 통신 병장 전역",
    period: "2012.02 ~ 2013.11",
  },
};

export const CORE_SKILL_GROUPS: readonly CoreSkillGroup[] = [
  {
    category: "Backend",
    skills: [
      "Java (8 · 17 · 21)",
      "Spring Framework (4 · 6 · 7)",
      "Spring Boot (2.3 · 4.1)",
      "Spring Security (4 · 6 · 7)",
      "Spring Batch · Quartz · MyBatis · JUnit",
      "Python (3.11) · FastAPI · Pydantic",
      "Node.js · TypeScript · Next.js",
      "C / C++ (차량 HMI 공통 엔진)",
    ],
    linkedProjectIds: [
      "proj-01-loan-integration",
      "proj-02-batch-tx",
      "proj-07-ai-mes-modernization",
      "proj-09-smart-factory-db-junit",
      "proj-11-automotive-hmi-pl",
    ],
  },
  {
    category: "DB & Messaging",
    skills: [
      "PostgreSQL (17 · repmgr · Pgpool2)",
      "Oracle (19c) · Tibero (6 · 7)",
      "MariaDB · MySQL · MSSQL (4종 호환 전환)",
      "OpenSearch · Kafka",
      "Redis / Valkey",
      "Range Partition · 실행계획/인덱스 튜닝 · 집합 DML",
    ],
    linkedProjectIds: [
      "proj-02-batch-tx",
      "proj-06-pg-ha-eos-migration",
      "proj-09-smart-factory-db-junit",
      "proj-10-finance-data-db-tuning",
    ],
  },
  {
    category: "Infra & Observability",
    skills: [
      "Kubernetes (클러스터 운영 및 이관) · Helm 3",
      "Docker · Harbor · GitLab CI/CD",
      "Prometheus · Grafana · Loki / Promtail",
      "WhaTap (APM) · Heap Dump / JVM · GC 분석",
      "Apache Tomcat (8 · 9 · 11) · JEUS · Nginx",
      "Jasypt · MDC · X-Forwarded-For · 정적 보안 취약점 대응",
    ],
    linkedProjectIds: [
      "proj-03-jvm-cache-rca",
      "proj-06-pg-ha-eos-migration",
      "proj-08-mlops-cicd-observability",
    ],
  },
  {
    category: "Async & AI Workflow",
    skills: [
      "K8s EndpointSlice 다중 Pod Callback 검증 (HMAC/Nonce)",
      "ForkJoinPool · Multiprocessing · ThreadPoolExecutor",
      "Claude Code 기반 멀티 에이전트 오케스트레이션",
      "Human-in-the-loop 실DB·실환경 회귀 검증 게이트",
    ],
    linkedProjectIds: [
      "proj-02-batch-tx",
      "proj-05-async-e2e-callback",
      "proj-07-ai-mes-modernization",
      "personal-career-os",
    ],
  },
];

export const STRENGTH_MITIGATION_AXES: readonly StrengthMitigationAxis[] = [
  {
    axis: "문제 해결 & 범위 통제",
    strengthTitle: "관측 기반 원인 분석과 가설 분리",
    strengthDetail:
      "서버 증설 요구나 성능 민원이 들어와도 바로 증설하지 않습니다. APM·Heap Dump·단일 스레드 벤치마크로 계층별 원인을 먼저 가려내 불필요한 비용과 재발을 막습니다.",
    evidenceProjectIds: [
      "proj-03-jvm-cache-rca",
      "proj-05-async-e2e-callback",
      "proj-06-pg-ha-eos-migration",
    ],
    growthArea:
      "초기 설계 때 구조적 완성도를 높이려다 리팩토링 범위를 넓게 잡는 편입니다.",
    mitigation:
      "Java 17·Spring 6에서 먼저 검증한 뒤 21·7로 넘어가는 2단계 전환을 지킵니다. 3~5분 단위 최소 회귀 루프와 검증된 Digest 승격 단위로 배포 범위도 작게 나눕니다.",
  },
  {
    axis: "전달력 & 팩트 경계",
    strengthTitle: "시험 수치와 운영 SLA의 분명한 구분",
    strengthDetail:
      "개발 환경 시험 수치와 실운영 SLA를 섞지 않습니다. 끝난 실적과 진행 중이거나 아직 측정하지 않은 과제도 구분해, 함께 일하는 사람들이 위험을 정확히 판단할 수 있게 합니다.",
    evidenceProjectIds: [
      "proj-05-async-e2e-callback",
      "proj-06-pg-ha-eos-migration",
      "proj-07-ai-mes-modernization",
    ],
    growthArea:
      "세부 구현 내용을 채용담당자나 비개발·타팀 관점의 의사결정 언어로 압축하는 데는 의식적인 정제가 필요합니다.",
    mitigation:
      "문서와 글을 쓸 때 핵심 제목과 3줄 요약을 먼저 적고, 맥락·트레이드오프·검증 결과·한계 순서를 기본 틀로 고정했습니다.",
  },
  {
    axis: "협업 & 자동화 부채",
    strengthTitle: "표준화 기준과 PL 실행력",
    strengthDetail:
      "24명 공통파트의 3단계 코드 리뷰와 팀 최초 JUnit 도입을 정착시켰습니다. 11개 팀 이관 작업 86.7%도 조율하며, 개인 성과에 그치지 않고 팀이 계속 쓸 수 있는 기준과 가이드를 남깁니다.",
    evidenceProjectIds: [
      "proj-01-loan-integration",
      "proj-08-mlops-cicd-observability",
      "proj-09-smart-factory-db-junit",
    ],
    growthArea:
      "일부 E2E 검증이 수동 실행에 머물거나 장시간 모델의 Rolling 인계가 아직 실증되지 않는 등 운영 자동화 부채가 남아 있습니다.",
    mitigation:
      "모든 프로젝트에 한계 사항을 따로 공개 기록합니다. 작업할 때도 멱등성 가드와 자동 검증 게이트부터 먼저 코드로 옮깁니다.",
  },
];

export const PROFESSIONAL_PROJECTS: readonly ProjectCase[] = [
  {
    id: "proj-01-loan-integration",
    code: "CASE 01",
    slug: "loan-channel-integration",
    category: "professional",
    featured: true,
    expIds: ["exp-014", "exp-010"],
    titleShort: "여신 4채널 연동 · 공통 PL",
    title: "금융 여신 4채널 대외연동 및 공통 플랫폼 구축 — 조회 응답 10초 이내 단축",
    kicker: "CASE 01 · 금융 여신 대외연동 & 공통 플랫폼",
    company: "다우기술 / 키움저축은행 · 키움증권",
    period: "2020.08 ~ 2023.10",
    roleSummary: "여신 제휴(40%) · 24명 차세대 공통파트 PL(30%)",
    tags: ["fintech", "backend", "java", "spring", "tx_integrity", "external_api", "leadership"],
    oneLineImpact: "조회 루프를 10단계에서 4단계로 줄여 응답을 10초 이내(약 95% 개선)로 단축했습니다. 제휴 4채널(일 2만여 건) 연동과 24명 3단계 리뷰 체계도 표준화했습니다.",
    contextAndScale: [
      "10단계 중복 루프와 m×n(최대 5단계) 건별 SELECT, 개별 오토커밋 구조가 겹쳐 있었습니다. 그 결과 외부 채널 180초 제한을 넘길 위험이 있었고 원문과 상태가 어긋날 우려도 컸습니다.",
      "차세대 리뉴얼로 연계 전문이 10여 개에서 3개 기관 200여 개로 늘었습니다. 여기에 대외 기관 IP 제한 때문에 로컬 환경 테스트가 막히면서 24명 개발팀 전체의 병목이 생겼습니다.",
    ],
    tradeoffs: [
      {
        issue: "여신 원문·상태 트랜잭션 경계",
        choice: "건별 오토커밋 분산 vs 단일 업무 TX 통합",
        tradeoff: "DB 락 유지 시간은 조금 늘어나지만 10초 안에 처리가 끝나 부담을 상쇄했습니다. 대신 원문 저장과 상태 변경이 중간에 어긋나지 않고 함께 반영되도록 맞췄습니다.",
      },
      {
        issue: "다중 기관 전문 및 로컬 테스트 병목",
        choice: "기관별 코드 복사 vs 송수신 분리·상속 + Profile 프록시",
        tradeoff: "초기에 공통 추상화 비용이 들었지만 3개 기관 200여 개 전문으로 확장할 수 있었고, 24명이 local 서버를 거쳐 대외 테스트를 진행할 수 있게 됐습니다.",
      },
      {
        issue: "24명 공통파트 요청 창구",
        choice: "개발자 직접 요청 vs 업무 PL 1차 취합 + GitLab 3단계 코드검토",
        tradeoff: "검토 절차가 한 단계 늘어나지만 공통 코드 충돌과 중복 구현을 막아 차세대 본 개발 기간(2022.04~2023.08) 일정을 지켰습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "여신 조회 응답 시간",
        before: "10단계 중복 루프",
        after: "4단계 · 10초 이내",
        delta: "약 95% 개선",
        note: "외부 채널 제한은 180초였습니다. 최소 단위 Unit Test 분리와 m×n 조합 쿼리 통합을 적용했습니다.",
      },
      {
        label: "제휴 채널 확장 및 일 처리량",
        before: "단일 파일럿 연동",
        after: "카카오페이 · 핀다 · 핀크 · 웰컴 4채널",
        delta: "일 2만여 건",
        note: "Thread Pool 소켓과 이중 만료 토큰(JWT+Refresh)을 적용했습니다. X-Forwarded-For로 실제 IP를 보정하고 MDC와 Jasypt도 공통으로 붙였습니다.",
      },
      {
        label: "차세대 공통파트 거버넌스",
        after: "24명 규모 · 3개 기관 200여 개 전문",
        note: "업무 PL 1차 취합 → GitLab 3단계 코드검토 → Main 병합 파이프라인을 정착시켰습니다.",
      },
    ],
    boundaries: [
      "180초는 외부 채널의 타임아웃 제한 기준입니다. 변경 전 실제 평균 응답 시간은 아닙니다.",
    ],
    nextStep:
      "대외 전문 접수와 후속 정산을 Outbox와 Idempotency Key 기반 비동기 이벤트로 나누면, 부하가 큰 구간에서도 DB 락 점유를 더 줄일 수 있습니다.",
  },
  {
    id: "proj-02-batch-tx",
    code: "CASE 02",
    slug: "batch-parallel-tx-dml",
    category: "professional",
    featured: true,
    expIds: ["exp-011", "exp-012"],
    titleShort: "대량 배치 병렬화 · 집합 DML",
    title: "고객 단위 트랜잭션 격리와 집합 DML 전환 — 주요 배치 68% · 파기 배치 75% 단축",
    kicker: "CASE 02 · 금융 대량 배치 & 트랜잭션 최적화",
    company: "다우기술 / 키움저축은행",
    period: "2021.04 ~ 2023.10",
    roleSummary: "차세대 배치 최적화 핵심 수행 · 개인정보 파기 배치 단독 개선(100%)",
    tags: ["fintech", "backend", "batch", "tx_integrity", "concurrency", "database"],
    oneLineImpact: "주요 배치 평균을 28분에서 9분대로 68% 줄였습니다. 개인정보 파기 배치는 4시간에서 1~1.5시간으로 75% 단축했습니다.",
    contextAndScale: [
      "차세대 오픈 직후 주요 배치가 업무 전체를 하나의 큰 트랜잭션으로 묶고 있었습니다. 스레드 간 락 경합과 대량 롤백 위험 때문에 평균 28분이 걸렸습니다.",
      "개인정보 파기 배치는 하루 2만여 명 대상을 건별 루프[3×N×T]로 돌렸습니다. 야간 4시간 동안 실시간 한도조회 DB에 부하를 주는 상태였습니다.",
    ],
    tradeoffs: [
      {
        issue: "배치 병렬 TX 경계",
        choice: "업무 전체 거대 TX vs ForkJoinPool + 고객 단위 TX",
        tradeoff: "고객 단위 실패 재처리 설계가 필요하지만 스레드 간 Lock 경합과 전체 롤백을 차단했습니다.",
      },
      {
        issue: "파기 배치 DML 구조",
        choice: "건별 Loop [3×N×T] vs 단계별 집합 통합 DML [3×T]",
        tradeoff: "3단계 대상 조건의 공통성을 선검증해야 하지만 야간 실시간 서비스 DB 경합을 제거했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "차세대 주요 배치 평균 (2023.08~10)",
        before: "28분",
        after: "9분대",
        delta: "-68%",
        note: "ForkJoinPool 병렬화와 고객 단위 트랜잭션 경계 축소를 적용했습니다.",
      },
      {
        label: "개인정보 파기 배치 (2021.04~06)",
        before: "4시간 (240분)",
        after: "1~1.5시간",
        delta: "-75%",
        note: "일 2만여 명 규모를 건별 루프[3×N×T]에서 집합 통합 DML[3×T]로 전환했습니다.",
      },
    ],
    boundaries: [
      "차세대 주요 배치 평균(9분대)과 개인정보 파기 배치(1~1.5시간)는 시점과 대상이 다른 별도 과제입니다. 단일 RDBMS(Tibero·Oracle)의 일 2만여 건 수준에 맞춰져 있습니다.",
    ],
    nextStep:
      "TPS가 수십 배 커지는 정산·결제 트래픽이라면 메시지 큐 기반 파티션 워커와 Idempotency Key 패턴으로 커넥션 경합을 분리하는 편이 맞습니다.",
  },
  {
    id: "proj-03-jvm-cache-rca",
    code: "CASE 03",
    slug: "jvm-heap-cache-rca",
    category: "professional",
    featured: true,
    expIds: ["exp-009"],
    titleShort: "JVM Heap 원인 분석 · 캐시 정비",
    title: "금융 인증 캐시 메모리 누수 원인 규명 — 서버 증설 없이 JVM Heap 65% · GC 60% 절감",
    kicker: "CASE 03 · 금융 인증 캐시 & JVM 메모리 장애 해결",
    company: "다우기술 / 키움저축은행",
    period: "2023.10 ~ 2023.12",
    roleSummary: "JVM 메모리 누수 단독 원인 분석 및 코드 수정 (100%)",
    tags: ["fintech", "backend", "jvm", "rca", "performance", "cache"],
    oneLineImpact: "서버를 늘리지 않고 피크 Heap을 10GB에서 3.5GB로(65% 절감) 낮췄습니다. GC는 200건에서 80건으로 60% 줄었고, LRU 점유도 약 90% 감소했습니다.",
    contextAndScale: [
      "키움저축은행 차세대 오픈 직후 피크 시간대에 CPU가 치솟고 서버가 반복해서 내려갔습니다. 현장에서는 하드웨어 사양을 늘리자는 요구가 나왔습니다.",
      "원인을 밝히지 않은 증설은 누수 객체 때문에 장애를 늦출 뿐이라고 판단했습니다. 증설을 보류하고 WhaTap APM, Heap Dump, GC 로그를 계층별로 추적했습니다.",
    ],
    tradeoffs: [
      {
        issue: "메모리 부족 대응 전략",
        choice: "서버 증설 vs 캐시 전면 삭제 vs 생명주기 분리와 명시 폐기",
        tradeoff: "요청마다 삭제를 검증하는 코드는 늘지만, 서버를 추가하지 않으면서도 RDBMS 인증 조회가 폭증하는 상황을 함께 막았습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "JVM Heap 피크 점유",
        before: "10 GB",
        after: "3.5 GB",
        delta: "-65%",
        note: "피크 부하 기준 · 하드웨어 증설 0대",
      },
      {
        label: "GC 발생 건수",
        before: "200 건",
        after: "80 건",
        delta: "-60%",
        note: "Full GC와 OS 스왑의 원인인 LRUCache 상한 오류와 일회성 인증 객체 잔존을 교정했습니다.",
      },
      {
        label: "LRU Cache 메모리 점유",
        before: "기준 100%",
        after: "약 10%",
        delta: "약 -90%",
        note: "유지할 세션과 일회성 조회 인증 객체를 나눴습니다. 정상·예외·동시성 경로마다 명시적으로 삭제되도록 고쳤습니다.",
      },
    ],
    boundaries: [
      "차세대 오픈 직후 같은 피크 부하 조건에서 WhaTap APM과 Heap·GC 로그로 비교한 실측 수치입니다.",
    ],
    nextStep:
      "JVM Heap·GC 임계치와 스레드 풀 큐 포화 지표를 Prometheus AlertRule에 연결해 재발 징후를 미리 알리는 방식을 권장합니다.",
  },
  {
    id: "proj-05-async-e2e-callback",
    code: "CASE 04",
    slug: "multi-pod-async-e2e",
    category: "professional",
    featured: true,
    expIds: ["exp-003"],
    titleShort: "다중 Pod 비동기 E2E 검증",
    title: "다중 Pod ML 서비스 비동기 E2E 검증 구축 — 157 tests 통과 · 이미지 58.8% 경량화",
    kicker: "CASE 04 · ML 서비스 비동기 E2E & 다중 Pod 검증",
    company: "현대오토에버 / 현대자동차 CoreNect",
    period: "2025.12 ~ 2026.11",
    roleSummary: "비동기 검증 도구 설계·개발 (7월 · 11월 도구 엄격 분리)",
    tags: ["backend", "mlops", "kubernetes", "testing", "async", "python"],
    oneLineImpact: "11개 스위트 157 tests를 통과시키며 단순 HTTP 200 스모크의 사각지대를 찾아냈습니다. CPU 추론 이미지도 6.96GB에서 2.87GB로 58.8% 줄였습니다.",
    contextAndScale: [
      "기존 단순 HTTP 200 스모크 테스트(20/20 통과)만으로는 실제 추론 분기가 실행되지 않는 문제를 걸러내지 못했습니다. Pod가 여러 개일 때 생기는 편중 라우팅이나 Pod 재기동 시 콜백이 사라지는 현상도 놓치고 있었습니다.",
      "그래서 역할이 다른 두 도구를 따로 만들었습니다. 7월에는 FastAPI 기반 `e2e-verifier`를 4일간 17커밋으로 개발했습니다. 인터페이스 명세 3종(143KB, 약 120건)을 분석해 20여 개 서비스를 검증했습니다. 11월에는 Kubernetes EndpointSlice 기반 다중 Pod 콜백 테스트(157 tests)를 별도로 구축했습니다.",
    ],
    tradeoffs: [
      {
        issue: "다중 Pod Callback 상태 저장소",
        choice: "프로세스 내부 메모리 저장 vs PostgreSQL 공유 DB와 EndpointSlice UID 스냅샷",
        tradeoff: "공유 DB 스키마와 RBAC·NetworkPolicy·HMAC/Nonce 관리가 늘어납니다. 대신 Pod가 재기동되거나 요청이 한쪽으로 쏠려도 3개 Pod 전체를 빠짐없이 검증합니다.",
      },
      {
        issue: "HTTP 202 비동기 응답 판정",
        choice: "HTTP 상태 코드 단순 확인 vs 302·404·503 분리와 request_id 정규화 검증",
        tradeoff: "검증 절차는 복잡해지지만 실행되지 않던 RL·Triton 추론 분기와 야간 비동기 요청 유실 결함을 직접 찾아냈습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "다중 Pod 콜백 자동 회귀 (11월)",
        before: "기존 131 tests",
        after: "157 tests 통과 (11 suites)",
        delta: "+26 tests",
        note: "3개 Pod에 각각 12회씩 보내고 수신 기록 12회를 확인했습니다. 잘못된 서명과 Nonce 거부 24회도 함께 검증했습니다.",
      },
      {
        label: "7월 e2e-verifier 검증 범위",
        after: "20여 개 서비스 검증",
        note: "동시 폴링으로 최대 10배 단축되는 구조와 메모리 80% LRU 상한을 넣었습니다. 개발 동기 4개 서비스 10/10(40건)과 운영 비동기 서비스를 확인했습니다.",
      },
      {
        label: "CPU 추론 컨테이너 이미지 크기",
        before: "6.96 GB",
        after: "2.87 GB",
        delta: "-58.8%",
        note: "불필요한 런타임과 의존성을 정리해 빌드와 노드 적재 부담을 줄였습니다.",
      },
    ],
    boundaries: [
      "7월 `e2e-verifier`(20여 개 서비스)와 11월 다중 Pod 콜백 테스트는 만든 시점과 역할이 다른 별도 도구입니다.",
      "두 도구 모두 지금은 수동으로 실행합니다. CI test stage 차단 게이트 연동과 잔여 콜백 유실·JSON timeout 정리는 진행 중입니다.",
    ],
    nextStep:
      "GitLab CI test stage 차단 게이트에 157 tests 회귀 스위트를 연동해 배포 전 비동기 계약 위반을 자동 차단할 계획입니다.",
  },
  {
    id: "proj-06-pg-ha-eos-migration",
    code: "CASE 05",
    slug: "pg-ha-eos-migration",
    category: "professional",
    featured: true,
    expIds: ["exp-002", "exp-001"],
    titleShort: "PG 17 HA · EOS 무결 이관",
    title: "PostgreSQL 17 HA 전환과 클라우드 EOS 이관 — 309,689행 전수 일치",
    kicker: "CASE 05 · PostgreSQL HA 전환 & 클라우드 EOS 이관",
    company: "현대오토에버 / 현대자동차 CoreNect",
    period: "2025.12 ~ 현재",
    roleSummary: "PostgreSQL HA·대용량 복원 및 미들웨어 무중단 이관 검증 주도",
    tags: ["database", "postgresql", "ha", "kubernetes", "kafka", "opensearch", "migration"],
    oneLineImpact: "PostgreSQL 309,689행·142개 테이블·35개 시퀀스가 모두 일치했습니다. OpenSearch 인덱스 1,038개 교체와 회귀 134건 검증도 통과했습니다.",
    contextAndScale: [
      "클라우드 EOS 대응과 단일 DB 장애 지점 제거를 위해 PostgreSQL 17 HA(repmgr·Pgpool2) 전환과 16.89GiB 모델 데이터 복원이 필요했습니다. 같은 기간 Kafka·OpenSearch와 Redis→Valkey 무중단 교체도 함께 진행해야 했습니다.",
    ],
    tradeoffs: [
      {
        issue: "HA PVC 및 대용량 복원 timeout",
        choice: "기존 Bound PVC 축소 vs 별도 PVC/PGDATA와 16MiB 청크·SHA 검증",
        tradeoff: "임시 저장 공간이 더 들지만 URI 치환에 실패하면 곧바로 원본 쓰기 상태로 되돌릴 수 있습니다. E2E 검증에서는 119건 중 116건이 통과했고 예외 3건은 따로 분리했습니다.",
      },
      {
        issue: "미들웨어 JDK EOS 교체",
        choice: "제품 버전 업그레이드 병행 vs 검증된 digest 승격과 1노드 CAS 순차 교체",
        tradeoff: "변경 변수를 JDK로 좁혀 교체 시간은 길어졌지만, Kafka 33개 토픽 ISR과 OpenSearch green 상태를 끊기지 않게 지켰습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "PostgreSQL 17 HA 데이터 무결성",
        after: "309,689행 전수 일치",
        note: "16개 DB의 142개 테이블과 35개 시퀀스를 전수 대조했습니다. 174개 모델(16.89GiB)과 14개 DB·13개 소형 DB 복원도 확인했습니다.",
      },
      {
        label: "OpenSearch / Kafka / Valkey 무중단 이관",
        after: "1,038 인덱스 · 2,085 샤드 · 회귀 134건 통과",
        note: "1노드 CAS 방식으로 교체하고 Kafka 33개 토픽의 ISR을 확인했습니다. Valkey 전환 뒤 5개 서비스의 pykafka 동작도 점검했습니다.",
      },
      {
        label: "HA 기능 시험 관측치 (개발 기준)",
        after: "writer 복구 약 7초 · 초기 격리 9.94초 · lag 0",
        note: "사내 개발 클러스터에서 기능만 시험한 값이며 실운영 SLA가 아닙니다.",
      },
    ],
    boundaries: [
      "writer 복구 약 7초와 초기 격리 9.94초, lag 0 수치는 개발 클러스터의 기능 시험 결과입니다. 실운영 SLA 기준으로 해석하면 안 됩니다.",
      "8개 모델의 장시간 작업 Rolling 인계는 아직 실증하지 못했습니다(0건). 운영계 전 서비스 CD와 공유 NFS, 비동기 복제, 상위 클러스터 전환은 진행 중입니다.",
    ],
    nextStep:
      "실시간 복제 지연·체크섬 알람과 정기 Failover 훈련을 붙여 기능 시험 기준을 실운영 SLA로 끌어올릴 계획입니다.",
  },
  {
    id: "proj-07-ai-mes-modernization",
    code: "CASE 06",
    slug: "ai-mes-modernization-mfa",
    category: "professional",
    featured: false,
    expIds: ["exp-006", "exp-019"],
    titleShort: "AI 현대화 · 공통 TOTP MFA",
    title: "AI 협업 기반 레거시 MES 현대화와 공통 TOTP MFA 통합",
    kicker: "CASE 06 · AI 기반 레거시 MES 현대화 & 공통 MFA",
    company: "현대오토에버 / 현대자동차 MES·CoreNect",
    period: "2026.01 ~ 현재",
    roleSummary: "AI 오케스트레이션, Security/SQL 유지·대체 경계 결정, 실운영 조건 DB 회귀 검증",
    tags: ["backend", "java", "spring", "ai_native", "security", "modernization", "postgresql"],
    oneLineImpact: "MyBatis 매퍼 185개(1,729곳)를 전환했습니다. PostgreSQL 회귀 테스트 15건 중 14건을 통과시켰고 공통 TOTP MFA 소스 18개도 하나로 합쳤습니다.",
    contextAndScale: [
      "제조 현장 MES가 Java 8·Tomcat 9·Spring 4(`javax.*`)와 Oracle·Tibero에 묶여 있었습니다. 이를 Java 21·Spring 7·Boot 4.1·PostgreSQL 환경으로 옮기면서, Security 4와 7이 공존하는 공통 TOTP MFA도 함께 만들어야 했습니다.",
    ],
    tradeoffs: [
      {
        issue: "레거시 버전 점프와 AI 환각 리스크",
        choice: "일괄 전환과 AI 코드 바로 반영 vs 2단계 순차 전환과 직접 DB 회귀 확인",
        tradeoff: "단계별 확인 절차가 늘어나지만 연속 배포 오류를 막아냈습니다. Java 17·Spring 6에서 먼저 검증한 뒤 21·7·Boot 4.1로 넘어갔습니다. 오류 확인부터 수정·재배포까지 평균 3~5분 주기도 유지했습니다.",
      },
      {
        issue: "Security 4 / 7 공존 환경 TOTP MFA",
        choice: "프로젝트별 개별 구현 vs 공통 코어와 어댑터로 단일화",
        tradeoff: "공통 코어 9개 파일의 Jakarta 전환과 Jackson 호환 3건을 보완해야 했습니다. 그 대신 어댑터 9개(총 18개 소스)를 합쳐 재사용 차단, 실패 잠금, 시크릿 암호화, 세션 동시성 통제를 일관되게 맞췄습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "MyBatis 매퍼와 화면 순차 전환",
        after: "매퍼 185개 (1,729곳)",
        note: "JDK 21 빌드 41소스 기준입니다. 하위 이관 범위의 SQL 350건과 JSP 107개 파일을 포함합니다. Tiles를 걷어내고 ViewLayoutInterceptor와 인가 클래스 4개를 하나로 정리했습니다.",
      },
      {
        label: "PostgreSQL JUnit SQL 회귀",
        after: "14 / 15건 통과",
        delta: "잔여 1건 분리",
        note: "실운영과 같은 조건의 PostgreSQL에서 검증했으며, 미통과 1건은 미완료 범위로 분리해 기록했습니다.",
      },
      {
        label: "공통 TOTP MFA 통합과 운영 확인",
        after: "18개 소스 통합 · 운영 Core 4 Pod Ready",
        note: "PDA 모바일 로그인 흐름 점검을 마쳤고, 공통 라이브러리와 Tiles 전환 가이드를 팀에 배포했습니다.",
      },
    ],
    boundaries: [
      "PostgreSQL SQL 회귀 잔여 1건과 공통 라이브러리 MFA 적용, 그룹 보안 과제는 미완료 범위로 남아 있습니다.",
      "관측성과 MLOps 고도화 11건은 설계 스펙 단계입니다. 보고 시간 절감분과 MTTR 단축 효과는 아직 측정하지 않았습니다.",
    ],
    nextStep:
      "잔여 SQL 회귀 1건과 공통 라이브러리 MFA를 마쳐 회귀 100%를 채운 뒤 장애·PR·Runbook 단일 소스를 연결할 계획입니다.",
  },
  {
    id: "proj-08-mlops-cicd-observability",
    code: "CASE 07",
    slug: "mlops-cicd-observability",
    category: "professional",
    featured: false,
    expIds: ["exp-001", "exp-004"],
    titleShort: "MLOps CI/CD · Grafana 리포트",
    title: "MLOps 클라우드 CI/CD 표준화와 주간 PDF 관제 리포팅 자동화",
    kicker: "CASE 07 · MLOps 클라우드 CI/CD & 관제 리포팅 자동화",
    company: "현대오토에버 / 현대자동차 CoreNect",
    period: "2025.12 ~ 현재",
    roleSummary: "클라우드 CI/CD · 표준화 거버넌스 및 Grafana 리포팅 주 운영·구축(80%)",
    tags: ["mlops", "devops", "cicd", "kubernetes", "observability", "grafana", "python", "leadership"],
    oneLineImpact: "배포 시간을 30~60분에서 5분 미만으로 줄였습니다. 11개 팀 273/315건(86.7%)을 조율했고, 주간 PDF 리포트는 5개 그룹 대상 7분 37초에 무인 발송됩니다.",
    contextAndScale: [
      "로컬 PC 수동 빌드·배포 오타, 코드에 섞인 민감 설정, Core 내장 DB 단일 장애 지점, 주간·야간 관제 공백이 한꺼번에 겹쳐 있었습니다. 팀이 함께 쓸 배포 파이프라인과 무인 리포팅 체계가 필요했습니다.",
    ],
    tradeoffs: [
      {
        issue: "배포 통제 및 비밀정보 격리",
        choice: "Helm Values 하드코딩 vs K8s Secret 분리 + 개발 자동/운영 수동 승인 게이트",
        tradeoff: "운영 수동 트리거 통제가 남지만 민감정보 유출과 오배포를 차단하고 빌드~배포 시간을 5분 미만으로 줄였습니다.",
      },
      {
        issue: "사내 메일 프로토콜 및 한글 첨부 호환",
        choice: "단순 SMTP 첨부 vs RFC 2231 · Base64 76자 분할 · SMTP Relay",
        tradeoff: "MIME 래핑 코드 210줄이 늘어나지만 Outlook 본문 깨짐, 한글 파일명 누락, Exchange 552 오류를 모두 해결했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "사내 클라우드 GitLab CI/CD 전환",
        before: "로컬 수동 30~60분",
        after: "5분 미만 (ML 9종·Gateway)",
        delta: "11팀 86.7% 조율",
        note: "30개 저장소 기준 315건 중 273건을 조율했고 11개 저장소를 GitLab으로 옮겼습니다. Harbor 태깅과 Core 독립 PG 분리, 8개 모델 metadata-only·ACK도 함께 적용했습니다.",
      },
      {
        label: "Grafana 5지표 주간 PDF 리포팅",
        before: "예상 4~6일 (11지표 혼재)",
        after: "약 2일 구현 · 7분 37초 발송",
        note: "월요일 08:00 Forbid CronJob(Helm Rev 10)으로 자동화했습니다. 5개 업무 그룹에서 실제 메일 수신까지 확인했습니다.",
      },
    ],
    boundaries: [
      "운영계 전 서비스의 CD 자동화와 Studio 권한 경계 보완은 진행 중입니다. 8개 모델의 장시간 작업 Rolling 인계도 아직 실증 전(0건)입니다.",
      "관측성 고도화 11건은 아직 스펙 정의 단계입니다. 수동 보고 절감 시간과 MTTR 단축 폭은 측정하지 않았습니다.",
    ],
    nextStep:
      "정의된 11개 관측성 스펙(Kafka Lag, AlertRule, Promtail/Loki 등)을 단계적으로 적용해 장애 대응 시간을 정량 측정할 계획입니다.",
  },
  {
    id: "proj-09-smart-factory-db-junit",
    code: "CASE 08",
    slug: "smart-factory-db-junit",
    category: "professional",
    featured: false,
    expIds: ["exp-008", "exp-007"],
    titleShort: "이기종 4종 DB · JUnit · 공장 PL",
    title: "스마트팩토리 4종 DB 호환 전환과 타 공장 전개 PL — 팀 최초 JUnit 도입",
    kicker: "CASE 08 · 스마트팩토리 4종 DB 호환 & 공장 전개 PL",
    company: "현대오토에버 (SF융합기술팀)",
    period: "2024.06 ~ 2025.11",
    roleSummary: "공통 프레임워크 DB 전환 단독(100%) · 타 공장 진단 시스템 전개 PL(40%)",
    tags: ["backend", "java", "spring", "database", "testing", "junit", "leadership", "smartfactory"],
    oneLineImpact: "MariaDB 포함 4종 DBMS 호환, 팀 최초 JUnit 회귀 도입, 3명 타 공장 전개 PL 및 외부 결함 규명",
    contextAndScale: [
      "2024년 6~8월 사내 표준 DB 정책이 바뀌면서 MariaDB에 묶인 공통 프레임워크를 다른 DBMS까지 넓혀야 했습니다. MSSQL·MySQL·PostgreSQL을 지원하고 수작업 검증 관행도 자동화해야 했습니다.",
      "2025년 3~11월에는 신규 공장의 설비와 데이터 적재량 편차에 맞춰 진단 시스템 서버 구조를 다시 산정했습니다. 3명 규모 타 공장 전개 PL도 함께 맡았습니다.",
    ],
    tradeoffs: [
      {
        issue: "다중 DBMS 호환 계층",
        choice: "단일 DB SQL 유지 vs 방언·페이징·타입 보정과 자동 검증",
        tradeoff: "초기에 방언을 고치고 테스트를 짜는 시간이 들었지만, 다른 공장과 이기종 DB로 확장할 때 수작업 재검증 부담을 없앴습니다.",
      },
      {
        issue: "타 공장 전개 방식",
        choice: "기존 소스 단순 복제 전개 vs 규모·주기 재산정 + 외부 개발 핵심 로직 결함 영향 선규명",
        tradeoff: "사전 분석 일정이 필요하지만 외부 로직 결함의 파급 범위를 미리 통제하며 3명 업무 분배를 마쳤습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "이기종 DBMS 호환 범위",
        before: "MariaDB 단독",
        after: "4종 DBMS 호환 완료",
        note: "MariaDB, MSSQL, MySQL, PostgreSQL을 지원하도록 드라이버뿐 아니라 SQL 방언과 페이징, 데이터 타입 차이를 모두 손봤습니다.",
      },
      {
        label: "팀 최초 JUnit 회귀 체계",
        before: "수작업 확인 관행",
        after: "JUnit 기반 자동 회귀 테스트 단독 도입",
        note: "공통 프레임워크나 DB가 바뀔 때마다 반복 실행할 수 있는 검증 스위트를 마련했습니다.",
      },
      {
        label: "타 공장 전개 PL 리딩",
        after: "3명 전개 PL (기여도 40%)",
        note: "설비와 적재량 편차에 맞춰 리소스를 산정하고 외부 결함의 개선 방향을 도출했습니다.",
      },
    ],
    boundaries: [
      "핵심 성과는 수작업 제거와 리소스·구조 기준 정립입니다. JUnit 테스트 건수나 전개 전후 처리 시간 단축률 같은 미측정 수치는 적지 않습니다.",
    ],
    nextStep:
      "이때 쌓아 둔 4종 DBMS 방언 패턴과 JUnit 회귀 경험은 뒤이어 진행한 레거시 MES PostgreSQL 이관(CASE 06)의 검증 기준으로 이어졌습니다.",
  },
  {
    id: "proj-10-finance-data-db-tuning",
    code: "CASE 09",
    slug: "finance-db-chips-batch",
    category: "professional",
    featured: false,
    expIds: ["exp-015", "exp-013"],
    titleShort: "금융 200+ DB 튜닝 · CHIPS 배치",
    title: "금융권 200+ DB 파티션·SQL 튜닝과 NICE CHIPS 일 배치 구축",
    kicker: "CASE 09 · 금융 200+ DB 운영·튜닝 & 신용통계 배치",
    company: "다우기술 / 키움증권 · 키움저축은행",
    period: "2018.10 ~ 2022.04",
    roleSummary: "DB 운영·튜닝 및 NICE CHIPS 배치·검증 뷰어 단독 개발(100%)",
    tags: ["database", "oracle", "tibero", "sql_tuning", "batch", "fintech", "oop"],
    oneLineImpact: "약 200+ DB 파티션·인덱스·SQL 정비, 일 2만 명 CHIPS 배치 & Metadata 양방향 재사용 뷰어 구축",
    contextAndScale: [
      "키움증권 약 200여 개 DB와 키움저축은행 DB를 함께 운영했습니다. 대용량 금융·전문 로그 테이블의 용량 압박과 비효율 SQL 부하를 상시 관리해야 했습니다.",
      "전일 조회 고객 약 2만 명을 다루는 NICE 신용통계(CHIPS) 고정길이 일 배치는 오픈 직전까지 필드가 자주 바뀌었습니다. 유지보수하기 쉬운 구조와 파싱 검증 뷰어가 함께 필요했습니다.",
    ],
    tradeoffs: [
      {
        issue: "대용량 로그 저장 및 인덱스 스캔 무력화",
        choice: "단일 테이블 누적 유지 vs Range Partition·Partition Index·Compression + 인덱스 컬럼 연산 제거",
        tradeoff: "파티션 관리 기준은 새로 세워야 했지만 조회 시 스캔 범위가 줄고 저장 공간도 아낄 수 있었습니다.",
      },
      {
        issue: "고정길이 전문 직렬화·역직렬화",
        choice: "별도 송신 배치 + 별도 뷰어 파서 중복 구현 vs Metadata VO 단일 소스 양방향 재사용",
        tradeoff: "Metadata VO 추상화 설계에 초기 시간을 투자해 오픈 직전 필드 변경과 페이징 검증 뷰어 개발 기간을 최소화했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "대규모 금융 DB 운영 및 튜닝",
        after: "약 200여 개 DB 운영 (Oracle · Tibero)",
        note: "Range Partition과 Compression을 적용했습니다. 무분별한 FBI와 서브쿼리, 인덱스 컬럼 연산을 걷어내고 같은 쿼리의 반복 호출을 합쳤습니다.",
      },
      {
        label: "NICE CHIPS 일 배치 및 검증 뷰어",
        after: "일 약 2만 명 규모 · Metadata 양방향 재사용",
        note: "Header·Body·Metadata VO를 나눠 길이와 패딩 직렬화를 자동화했습니다. 역직렬화 페이징 검증 뷰어도 같은 정의로 통합했습니다.",
      },
    ],
    boundaries: [
      "약 200여 개 DB 운영, 일 2만 명 CHIPS 배치, Metadata 양방향 재사용이 확인된 실적입니다. 개별 SQL 응답 시간 감소율처럼 기록되지 않은 수치는 추정하지 않습니다.",
    ],
    nextStep:
      "여기서 익힌 실행계획과 저장 구조, 락에 대한 이해가 이후 ForkJoinPool 배치(28→9분대)와 집합 DML(4→1~1.5시간) 최적화의 밑바탕이 됐습니다.",
  },
  {
    id: "proj-11-automotive-hmi-pl",
    code: "CASE 10",
    slug: "automotive-navi-hmi-pl",
    category: "professional",
    featured: false,
    expIds: ["exp-016"],
    titleShort: "차량 세로형 내비 HMI · PL",
    title: "현대자동차 세로형 내비게이션 HMI 데모 PL — 공통 터치 엔진 설계",
    kicker: "CASE 10 · 현대자동차 세로형 내비게이션 HMI 데모 PL",
    company: "MDS테크 (SDS3팀) / 현대자동차",
    period: "2017.04 ~ 2018.04",
    roleSummary: "HMI/GUI 개발 · 개발파트 PL (개발 4명·디자인 2명, 기여도 50%)",
    tags: ["leadership", "c_cpp", "hmi", "embedded", "automotive", "architecture"],
    oneLineImpact: "개발 4·디자인 2 데모 기한 내 완수, 공통 터치 엔진 설계, 협력사 개발자 3명 온보딩",
    contextAndScale: [
      "현대자동차 세로형 내비게이션 데모 프로젝트에서 클러스터·미디어·홈 화면을 만드는 개발 4명·디자인 2명 조직의 개발파트 PL을 맡았습니다.",
      "협력업체 개발자 3명의 솔루션 숙련도 편차가 있었고, 수시로 바뀌는 고객사와 디자인 사양 충돌도 기한 안에 조율해야 했습니다.",
    ],
    tradeoffs: [
      {
        issue: "다인 협업 터치·화면 규격 일관성",
        choice: "화면별 개별 이벤트 구현 vs EB Guide·C/C++ 공통 인터페이스 및 터치 이벤트 엔진 선행 구축",
        tradeoff: "초기에 공통 엔진을 설계할 시간을 확보해야 했습니다. 대신 원클릭·더블클릭·롱터치·4방향 드래그 동작과 아이콘 자동 정렬을 일관되게 구현했습니다.",
      },
      {
        issue: "협력사 숙련도 편차 대응",
        choice: "일률적 업무 분배 vs 솔루션 교육 후 처리 속도 관찰 기반 유동 재분배",
        tradeoff: "진행 상황을 관찰하고 다시 조율하는 부담은 크지만, 데모 일정 리스크를 잡아 전 범위를 기한 안에 끝냈습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "프로젝트 완수 및 리딩 규모",
        after: "개발 4명 · 디자인 2명 (데모 범위 기한 내 완료)",
        note: "고객사·디자인·개발팀 간 사양과 일정을 PL이 단일 창구로 중재했습니다.",
      },
      {
        label: "협력사 온보딩",
        after: "협력업체 개발자 3명 솔루션 교육 및 배치",
        note: "EB Guide(Elektrobit)·C/C++ 공통 규격을 전파했습니다.",
      },
    ],
    boundaries: [
      "당시 퇴사는 경영상 사유로 소속 팀(SDS3팀)이 해체되면서 이뤄졌습니다.",
    ],
    nextStep:
      "이때 익힌 공통 인터페이스 설계, 온보딩, 다중 이해관계자 조율 경험이 금융 24명 공통파트 PL과 스마트팩토리 공장 전개 PL로 이어졌습니다.",
  },
];

export const PERSONAL_PROJECTS: readonly ProjectCase[] = [
  {
    id: "personal-career-os",
    code: "CASE 11",
    slug: "career-os-automation",
    category: "personal",
    featured: false,
    expIds: ["exp-006", "exp-019"],
    titleShort: "Career-OS 멀티 에이전트 자동화",
    title: "AI 멀티 에이전트 기반 Career-OS 자동화 — 근거 원장과 4중 검증 게이트",
    kicker: "PERSONAL 01 · 단일 진실 공급원 기반 커리어 자동화",
    company: "개인 엔지니어링 시스템 (Career-OS)",
    period: "2026.12 ~ 현재",
    roleSummary: "아키텍처·멀티 에이전트 파이프라인·검증 게이트 단독 설계·구축",
    tags: ["ai_native", "python", "automation", "typst", "pptx", "validation"],
    oneLineImpact: "22개 정규화 경험 DB, 4중 자동 검증 게이트(validate.py), 멱등 일일·주간 동기화 가드",
    contextAndScale: [
      "수백 개로 흩어진 경력 문서에서 이력서·포트폴리오·지원 이력을 수작업으로 조합하면 수치 불일치나 개인정보 유출, 정형화된 AI 어휘가 섞이는 문제가 생깁니다. 이를 구조적으로 막으려고 직접 만들었습니다.",
      "정규화 경험 22개(`01_db/`)와 프로젝트 모듈 10개(`portfolio_master.json`)를 단일 기준으로 삼았습니다. 작업 난이도에 맞춰 모델 티어(`flash_lite` → `flash` → `pro`)를 나누고 로컬과 웹 자동화 경계도 분리했습니다.",
    ],
    tradeoffs: [
      {
        issue: "산출물 포맷과 시각 품질 보증",
        choice: "단일 HTML 변환 vs 이력서(Typst A4 PDF) · 포트폴리오(16:9 PPTX → PDF) 이원화",
        tradeoff: "렌더링 파이프라인을 두 개 유지해야 하지만 편집 가능성과 인쇄·시각 검수 품질을 함께 확보했습니다.",
      },
      {
        issue: "개인정보(PII) 및 사내 코드명 차단",
        choice: "사후 수동 점검 vs `{{PRIVATE_*}}` 로컬 치환 분리 + `validate.py` 4중 자동 검증 게이트",
        tradeoff: "문서를 저장할 때마다 자동 검사를 거쳐야 하지만 글자 수·금지어·PII·YAML 스키마 위반을 0건으로 묶어 둡니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "단일 진실 공급원 DB 및 검증 게이트",
        after: "22개 정규화 경험(exp-001~022) · 4중 자동 검증",
        note: "글자 수, 금지어·사내 코드명, PII 차단, YAML Frontmatter 스키마를 자동으로 검사합니다.",
      },
      {
        label: "멱등 동기화 및 알림 인터페이스",
        after: "주간·일일 멱등 가드 + Gmail/로컬 인박스 추상화",
        note: "오프라인 복구 후 재시도하는 기능과 중복 실행을 막는 상태 머신을 넣었습니다.",
      },
    ],
    boundaries: [
      "Windows 상시 서버로 24시간 운영을 옮기는 작업은 이식 가이드 작성을 마친 뒤 따로 진행할 예정입니다.",
    ],
    nextStep:
      "이 웹 포트폴리오·블로그(`jade-portfolio-web`)의 `POST /api/ingest/*`와 연결해 매일 09:00 KST 중복 없는 CS 아티클과 면접 질문을 자동으로 생성합니다.",
  },
  {
    id: "personal-engineering-notebook",
    code: "CASE 12",
    slug: "engineering-notebook",
    category: "personal",
    featured: false,
    expIds: ["exp-018"],
    titleShort: "Engineering Notebook (무의존성 SSG)",
    title: "외부 의존성 없는 정적 포트폴리오 생성기와 근거 원장 검증기",
    kicker: "PERSONAL 02 · 무의존성 정적 생성기 & 근거 원장",
    company: "개인 프로젝트 (GitHub Pages · portfolio-web-v1)",
    period: "2026.11",
    roleSummary: "아키텍처 설계·정적 생성기·로컬 에디터·CI/CD 단독 구축",
    tags: ["nodejs", "ssg", "testing", "provenance", "github_actions", "markdown"],
    oneLineImpact: "외부 npm 의존성 없이 정적 생성기를 만들었습니다. 자동화 테스트 48개와 정적 링크·자산 313개 검증을 통과해 v1.0.0으로 배포했습니다.",
    contextAndScale: [
      "관찰·판단·변경·검증 흐름과 근거 원장(`provenance`)을 토대로 경력 사례와 기술 노트를 검수해 발행할 수 있는 정적 파이프라인이 필요했습니다.",
    ],
    tradeoffs: [
      {
        issue: "빌드 도구 및 서드파티 의존성",
        choice: "대형 SSG 프레임워크 도입 vs Node.js 22+ 표준 라이브러리 단독 정적 생성기",
        tradeoff: "Markdown 파서, 목차, RSS, 검색 인덱스, 로컬 `/studio/` 에디터를 모두 직접 구현했습니다. 덕분에 외부 npm 의존성이 0개라 공급망이나 버전 충돌 위험이 없습니다.",
      },
      {
        issue: "기밀 초안 혼입 방지",
        choice: "수동 배포 필터링 vs `_private/drafts/` 물리 격리 + `provenance.json` SHA-256 검증 CI",
        tradeoff: "해시 원장을 관리하는 손길이 더 가지만 미검증 초안이나 내부 문서가 공개 빌드에 섞여 나가는 일을 CI 단계에서 막았습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "무의존성 빌드와 자동 검증",
        after: "테스트 48개 · 링크·자산 313개 통과 (외부 npm 0개)",
        note: "경력 사례 10개와 기술 노트 8개 구조를 정리해 GitHub Pages `v1.0.0`으로 배포했습니다.",
      },
    ],
    boundaries: [
      "정적 GitHub Pages 아카이브는 그대로 유지합니다. 동적 Daily CS 피드와 비공개 면접 허브는 Next.js 16 기반 신규 웹으로 옮겨 확장하고 있습니다.",
    ],
    nextStep:
      "검증된 경력 사례 10개와 기술 노트 자산을 신규 Neon Postgres 기반 블로그 시드 콘텐츠로 연계 활용합니다.",
    links: [
      { label: "Live Archive", url: "https://jade-builds.github.io/blogs/" },
      { label: "GitHub Repository", url: "https://github.com/jade-builds/blogs" },
    ],
  },
];

export const ALL_PROJECTS: readonly ProjectCase[] = [
  ...PROFESSIONAL_PROJECTS,
  ...PERSONAL_PROJECTS,
];

export const FEATURED_PROJECTS: readonly ProjectCase[] = ALL_PROJECTS.filter(
  (project) => project.featured,
);

/**
 * Round-robin rotation order for daily 09:00 KST CS & interview generation (10 professional projects).
 */
export const ROUND_ROBIN_PROJECT_IDS: readonly string[] = PROFESSIONAL_PROJECTS.map(
  (project) => project.id,
);

export function getProjectBySlug(slug: string): ProjectCase | undefined {
  return ALL_PROJECTS.find((project) => project.slug === slug);
}

export function getProjectById(id: string): ProjectCase | undefined {
  return ALL_PROJECTS.find((project) => project.id === id);
}
