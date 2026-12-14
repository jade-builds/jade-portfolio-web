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
    "요청의 처리 경계와 데이터·상태 정합성을 설계하고, 실행 흐름과 운영 지표로 성능을 개선합니다.",
  summaryMeta:
    "임재원 (Jaewon Lim) · 경력 8~9년차 (금융 5년 8개월 · MLOps/MES 2년 6개월 · 차량 HMI PL 1년)",
  publicLinks: {
    github: "https://github.com/jade-builds",
    engineeringNotebook: "https://jade-builds.github.io/blogs/",
    engineeringNotebookRepo: "https://github.com/jade-builds/blogs",
    legacyDevlog: "https://jade-devblog.vercel.app/",
  },
  engineeringPrinciples: [
    "장애 발생 시 원인 분석 완료만 기다리지 않고, 먼저 확인된 영향 범위와 다음 공유 시점을 팀에 선공유해 초기 대응이 병행되도록 협업합니다.",
    "실행 지표와 데이터·상태 정합성 경계를 우선 검증하며, 개발 기능 시험 수치·진행 중 과제와 실운영 완료 성과를 엄격히 분리해 기록합니다.",
  ],
  bio: {
    short: [
      "현대오토에버 SF융합기술팀 책임으로 스마트팩토리·MLOps 플랫폼(CI/CD 표준화, PostgreSQL 17 HA·클라우드 EOS 이관, 다중 Pod 비동기 E2E 검증, AI 기반 Java/Spring 현대화 및 공통 TOTP MFA)을 설계·운영하고 있습니다.",
      "이전 다우기술 선임(키움저축은행·키움증권)으로 5년 8개월간 여신 4채널 대외연동, 24명 차세대 공통파트 PL, ForkJoinPool·집합 DML 대량 배치 최적화, 증설 없는 JVM Heap 누수 RCA, 200+ DB 운영 및 NICE CHIPS 일 배치를 수행했습니다.",
      "커리어 초반 MDS테크 주임(현대자동차)으로 차량 세로형 내비게이션 HMI 공통 터치 엔진 설계 및 개발파트 PL(협력사 3명 온보딩)을 맡았습니다.",
    ],
    detailed: [
      "금융권(키움증권·키움저축은행)에서 원장과 대외 전문 상태의 원자성을 다루며, 요청의 처리 경계와 트랜잭션 단위를 명시적으로 쪼개고 실행계획을 튜닝하는 백엔드 기본기를 다졌습니다. 24명 규모의 차세대 리뉴얼에서는 공통파트 PL로서 송수신 추상화와 Profile 기반 프록시, 3단계 GitLab 코드 리뷰 체계를 정착시켰습니다.",
      "현대오토에버 합류 이후에는 4종 이기종 DBMS 호환 전환과 팀 최초 JUnit 회귀 도입을 거쳐, 사내 클라우드 기반 MLOps 플랫폼(CoreNect)의 CI/CD 표준화, PostgreSQL 17 HA 전환 및 미들웨어 무중단 이관, Kubernetes EndpointSlice 기반 다중 Pod 비동기 콜백 검증 체계를 구축했습니다.",
      "최근에는 AI 에이전트(Claude Code 기반 멀티 에이전트 오케스트레이션)를 레거시 MES 현대화(Java 21 · Spring 7 · Boot 4.1 · 185개 매퍼 전환)와 Grafana 주간 PDF 리포팅 자동화에 적용하되, AI 산출물을 그대로 수용하지 않고 실연결 PostgreSQL 회귀와 실운영 경계 검증을 엔지니어가 직접 통제하는 Human-in-the-loop 원칙을 유지하고 있습니다.",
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
      "AI 협업 기반 레거시 Java/Spring 현대화 및 공통 TOTP MFA, 다중 Pod 비동기 검증, PostgreSQL 17 HA·EOS 무결 이관, 클라우드 CI/CD·Grafana 주간 PDF 리포팅, 이기종 4종 DB·JUnit·타 공장 전개 PL을 수행했습니다.",
    highlights: [
      "AI 오케스트레이션 기반 185개 MyBatis 매퍼 1,729곳 전환 · PG 실연결 SQL 회귀 14/15 통과 및 공통 TOTP MFA 18개 소스 통합",
      "K8s EndpointSlice 다중 Pod 비동기 콜백 검증(157 tests 통과) 및 CPU 추론 이미지 58.8% 경량화(6.96→2.87GB)",
      "PostgreSQL 17 HA 전환(309,689행 exact match) 및 OpenSearch 1,038개 인덱스 CAS 교체",
      "사내 클라우드 GitLab CI/CD 표준화(배포 30~60분→5분 미만, 11개 팀 86.7% 조율) 및 Grafana 주간 PDF 리포팅(5그룹 7분 37초)",
      "이기종 4종 DBMS 호환 전환·팀 최초 JUnit 도입(단독 100%) 및 타 공장 진단 시스템 전개 PL(40%)",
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
      "여신 4채널 대외연동, 24명 차세대 공통파트 PL, ForkJoinPool·집합 DML 배치 최적화, 증설 없는 JVM Heap 누수 RCA, 200+ 금융 DB 운영·튜닝 및 NICE CHIPS 일 배치를 담당했습니다.",
    highlights: [
      "여신 조회 중복 Loop 10→4단계·10초 이내(약 95% 개선) 단축 및 제휴 4채널(일 2만여 건) 연동",
      "24명 차세대 공통파트 PL로서 전문 송수신 분리·Profile 프록시·GitLab 3단계 리뷰 거버넌스 구축",
      "ForkJoinPool + 고객 단위 TX 분리로 주요 배치 28→9분대(-68%), 집합 DML 전환으로 파기 배치 4→1~1.5시간(-75%)",
      "WhaTap APM·Heap Dump 기반 인증 캐시 누수 RCA로 증설 없이 피크 Heap 10→3.5GB(-65%), GC 200→80건(-60%)",
      "약 200+ 금융 DB 파티션·인덱스·SQL 튜닝 및 NICE CHIPS Metadata 양방향 직렬화·뷰어 단독 구축",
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
      "차량 세로형 내비게이션 HMI 데모 프로젝트에서 C/C++·EB Guide 기반 공통 터치 이벤트 엔진과 클러스터·홈 화면을 구현하고, 협력사 개발자 3명 온보딩 및 개발파트 PL(개발 4·디자인 2)을 맡았습니다.",
    highlights: [
      "원클릭·더블클릭·롱터치·4방향 드래그 공통 터치 엔진 및 클러스터/홈 화면·아이콘 자동 정렬 구현",
      "협력업체 개발자 3명 솔루션 교육 및 처리 속도 기반 유동 재분배로 데모 범위 기한 내 완수",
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
    strengthTitle: "관측 기반 RCA와 가설 분리",
    strengthDetail:
      "서버 증설 요구나 성능 민원 앞에서도 APM·Heap Dump·단일 스레드 벤치마크로 근본 원인을 먼저 계층 분리해 불필요한 인프라 비용과 재발을 차단합니다.",
    evidenceProjectIds: [
      "proj-03-jvm-cache-rca",
      "proj-05-async-e2e-callback",
      "proj-06-pg-ha-eos-migration",
    ],
    growthArea:
      "초기 설계 단계에서 구조적 완성도를 높이려 리팩토링 범위를 넓게 잡는 경향이 있습니다.",
    mitigation:
      "2단계 순차 전환(Java 17/Spring 6 선검증 후 21/7 확장)과 3~5분 최소 회귀 루프, Digest 승격 단위로 릴리스 경계를 강제 분할합니다.",
  },
  {
    axis: "전달력 & 팩트 경계",
    strengthTitle: "시험 수치와 운영 SLA의 엄격한 분리",
    strengthDetail:
      "개발 환경 기능 시험 수치와 실운영 SLA, 완료 실적과 미완료·미측정 과제를 투명하게 구분해 이해관계자가 리스크를 정확히 판단하도록 돕습니다.",
    evidenceProjectIds: [
      "proj-05-async-e2e-callback",
      "proj-06-pg-ha-eos-migration",
      "proj-07-ai-mes-modernization",
    ],
    growthArea:
      "깊은 기술 구현 세부를 채용·비개발·타팀 관점의 핵심 의사결정 언어로 압축하는 데 추가 정제가 필요합니다.",
    mitigation:
      "Action Title 공식과 3줄 TL;DR, Context → Trade-off → Verified Impact → Boundary 4단 템플릿을 글과 문서 작성 게이트로 표준화했습니다.",
  },
  {
    axis: "협업 & 자동화 부채",
    strengthTitle: "표준화 거버넌스와 PL 실행력",
    strengthDetail:
      "24명 공통파트 3단계 코드 리뷰, 팀 최초 JUnit 도입, 11개 팀 이관 86.7% 조율 등 개인 기여를 넘어 팀 전체가 재사용할 기준과 가이드를 만듭니다.",
    evidenceProjectIds: [
      "proj-01-loan-integration",
      "proj-08-mlops-cicd-observability",
      "proj-09-smart-factory-db-junit",
    ],
    growthArea:
      "수동 E2E 트리거나 장시간 모델 Rolling 인계 미실증 등 일부 운영 자동화의 잔여 부채가 남는 구간이 있습니다.",
    mitigation:
      "모든 프로젝트에 Boundary 원장을 공개 기록하고, 멱등 가드·자동 검증 게이트부터 먼저 코드화하는 실행 규율을 적용합니다.",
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
    title: "금융 여신 4채널 대외연동 및 24명 공통 플랫폼 구축 — 중복 호출 제거로 10초 이내 응답",
    kicker: "CASE 01 · 금융 여신 대외연동 & 공통 플랫폼",
    company: "다우기술 / 키움저축은행 · 키움증권",
    period: "2020.08 ~ 2023.10",
    roleSummary: "여신 제휴(40%) · 24명 차세대 공통파트 PL(30%)",
    tags: ["fintech", "backend", "java", "spring", "tx_integrity", "external_api", "leadership"],
    oneLineImpact: "조회 Loop 10→4단계·10초 이내(약 95% 개선), 제휴 4채널 일 2만여 건, 24명 3단계 리뷰 표준화",
    contextAndScale: [
      "10단계 중복 Loop, m×n(최대 5단계) 건별 SELECT, 개별 오토커밋 구조로 인해 외부 채널 180초 제한 초과 위험과 원문·상태 불일치 우려가 존재했습니다.",
      "차세대 리뉴얼 과정에서 연계 전문이 10여 개에서 3개 기관 200여 개로 급증하고, 대외 기관 IP 제한으로 로컬 개발 환경 테스트가 차단돼 24명 개발팀 병목이 발생했습니다.",
    ],
    tradeoffs: [
      {
        issue: "여신 원문·상태 트랜잭션 경계",
        choice: "건별 오토커밋 분산 vs 단일 업무 TX 통합",
        tradeoff: "DB 락 유지 시간이 소폭 늘어나지만 10초 내 처리로 상쇄하며 원문 INSERT와 상태 UPDATE의 원자성을 확보했습니다.",
      },
      {
        issue: "다중 기관 전문 및 로컬 테스트 병목",
        choice: "기관별 코드 복사 vs 송수신 분리·상속 + Profile 프록시",
        tradeoff: "초기 공통 추상화 비용을 감수해 3기관 200여 개 전문 확장과 local 서버 경유 대외 테스트 환경을 24명에게 제공했습니다.",
      },
      {
        issue: "24명 공통파트 요청 창구",
        choice: "개발자 직접 요청 vs 업무 PL 1차 취합 + GitLab 3단계 코드검토",
        tradeoff: "검토 절차가 추가되지만 공통 코드 충돌과 중복 구현을 차단해 차세대 본 개발 기간(2022.04~2023.08) 일정을 방어했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "여신 조회 단계 및 응답 시간",
        before: "10단계 중복 Loop (채널 제한 180초)",
        after: "4단계 · 10초 이내",
        delta: "약 95% 개선",
        note: "최소 단위 Unit Test 분리 및 m×n 조합 쿼리 통합 적용",
      },
      {
        label: "제휴 채널 확장 및 일 처리량",
        before: "단일 파일럿 연동",
        after: "카카오페이 · 핀다 · 핀크 · 웰컴 4채널",
        delta: "일 2만여 건",
        note: "Thread Pool 소켓 · JWT+Refresh 이중 만료 · X-Forwarded-For 실IP 보정 · MDC/Jasypt 공통 적용",
      },
      {
        label: "차세대 공통파트 거버넌스",
        after: "24명 규모 · 3개 기관 200여 개 전문",
        note: "업무 PL 1차 취합 → GitLab 3단계 코드검토 → Main 병합 파이프라인 정착",
      },
    ],
    boundaries: [
      "180초는 외부 채널 타임아웃 제한 기준이며, 변경 전 실측 평균 응답 시간이 아닙니다.",
    ],
    nextStep:
      "대외 전문 접수와 후속 정산을 Outbox + Idempotency Key 기반 비동기 이벤트로 분리하면 고부하 환경에서도 DB 락 점유를 추가로 줄일 수 있습니다.",
  },
  {
    id: "proj-02-batch-tx",
    code: "CASE 02",
    slug: "batch-parallel-tx-dml",
    category: "professional",
    featured: true,
    expIds: ["exp-011", "exp-012"],
    titleShort: "대량 배치 병렬화 · 집합 DML",
    title: "고객 단위 트랜잭션 격리와 집합 DML 전환으로 금융 주요 배치 68% · 파기 배치 75% 시간 단축",
    kicker: "CASE 02 · 금융 대량 배치 & 트랜잭션 최적화",
    company: "다우기술 / 키움저축은행",
    period: "2021.04 ~ 2023.10",
    roleSummary: "차세대 배치 최적화 핵심 수행 · 개인정보 파기 배치 단독 개선(100%)",
    tags: ["fintech", "backend", "batch", "tx_integrity", "concurrency", "database"],
    oneLineImpact: "주요 배치 평균 28→9분대(-68%), 개인정보 파기 배치 4→1~1.5시간(-75%)",
    contextAndScale: [
      "차세대 오픈 직후 주요 배치가 업무 전체를 거대 단일 트랜잭션으로 묶어 스레드 간 Lock 경합과 대량 롤백 리스크로 평균 28분이 소요됐습니다.",
      "개인정보 파기 배치는 일 2만여 명 규모를 건별 Loop [3×N×T]로 처리해 야간 4시간 동안 실시간 한도조회 서비스 DB 부하를 유발했습니다.",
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
        note: "ForkJoinPool 병렬화 + 고객 단위 트랜잭션 경계 축소",
      },
      {
        label: "개인정보 파기 배치 (2021.04~06)",
        before: "4시간 (240분)",
        after: "1~1.5시간",
        delta: "-75%",
        note: "일 2만여 명 규모 · 건별 Loop [3×N×T] → 집합 통합 DML [3×T]",
      },
    ],
    boundaries: [
      "차세대 주요 배치 평균(9분대)과 개인정보 파기 배치(1~1.5시간)는 수행 시점과 대상이 다른 별도 과제이며, 단일 RDBMS(Tibero/Oracle) 일 2만여 건 수준에 최적화되어 있습니다.",
    ],
    nextStep:
      "TPS가 수십 배 증가하는 정산·결제 트래픽에서는 메시지 큐 기반 파티션 워커와 Idempotency Key 패턴으로 커넥션 경합을 분리합니다.",
  },
  {
    id: "proj-03-jvm-cache-rca",
    code: "CASE 03",
    slug: "jvm-heap-cache-rca",
    category: "professional",
    featured: true,
    expIds: ["exp-009"],
    titleShort: "JVM Heap RCA · 캐시 정비",
    title: "금융 인증 캐시 메모리 누수 RCA — 하드웨어 증설 없이 JVM Heap 65% · GC 60% 절감",
    kicker: "CASE 03 · 금융 인증 캐시 & JVM 메모리 장애 해결",
    company: "다우기술 / 키움저축은행",
    period: "2023.10 ~ 2023.12",
    roleSummary: "단독 JVM Root Cause Analysis 및 코드 수정 (100%)",
    tags: ["fintech", "backend", "jvm", "rca", "performance", "cache"],
    oneLineImpact: "증설 0대로 피크 Heap 10→3.5GB(-65%), GC 200→80건(-60%), LRU 점유 약 -90%",
    contextAndScale: [
      "키움저축은행 차세대 오픈 직후 피크 부하 구간에서 CPU 급등과 반복 서버 다운이 발생하며 하드웨어 스펙 증설 압박이 제기됐습니다.",
      "원인 규명 없는 증설은 누적 누수 객체로 인해 재발을 늦출 뿐이라고 판단해 증설을 보류하고 WhaTap APM, Heap Dump, GC 로그를 계층별로 추적했습니다.",
    ],
    tradeoffs: [
      {
        issue: "메모리 부족 대응 전략",
        choice: "대안 1 (서버 증설) vs 대안 2 (캐시 전면 삭제) vs 선택안 (생명주기 분리 + 명시 폐기)",
        tradeoff: "요청별 삭제 검증 로직 비용을 감수하는 대신, 서버 증설(0대)과 RDBMS 인증 조회 폭증 차단이라는 두 목표를 동시에 달성했습니다.",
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
        note: "Full GC 및 OS 스왑 유발 원인(LRUCache 상한 오류·일회성 인증 객체 잔존) 교정",
      },
      {
        label: "LRU Cache 메모리 점유",
        before: "기준 100%",
        after: "약 10%",
        delta: "약 -90%",
        note: "유지 세션과 일회성 조회 인증 객체 분리 및 정상·예외·동시성 경로별 명시 삭제 적용",
      },
    ],
    boundaries: [
      "측정 수치는 차세대 오픈 직후 동일 피크 부하 조건에서 WhaTap APM 및 Heap/GC 로그로 비교한 실측치입니다.",
    ],
    nextStep:
      "JVM Heap/GC 임계치와 Thread Pool 큐 포화 지표를 Prometheus AlertRule과 연결해 재발 징후를 사전 경보화하는 방향을 권장합니다.",
  },
  {
    id: "proj-05-async-e2e-callback",
    code: "CASE 04",
    slug: "multi-pod-async-e2e",
    category: "professional",
    featured: true,
    expIds: ["exp-003"],
    titleShort: "다중 Pod 비동기 E2E 검증",
    title: "다중 Pod ML 서비스 비동기 E2E 검증 체계 구축 — 157 tests 통과 · 이미지 58.8% 경량화",
    kicker: "CASE 04 · ML 서비스 비동기 E2E & 다중 Pod 검증",
    company: "현대오토에버 / 현대자동차 CoreNect",
    period: "2025.12 ~ 2026.11",
    roleSummary: "비동기 검증 도구 설계·개발 (7월 · 11월 도구 엄격 분리)",
    tags: ["backend", "mlops", "kubernetes", "testing", "async", "python"],
    oneLineImpact: "11개 스위트 157 tests 통과, 단순 HTTP 200 스모크 사각지대 적발, 이미지 6.96→2.87GB(-58.8%)",
    contextAndScale: [
      "기존 단순 HTTP 200 스모크 테스트(20/20 통과)로는 실제 추론 분기 미실행이나 다중 Pod 환경의 Service 편중 라우팅·Pod 재기동 시 Callback 유실을 검출할 수 없었습니다.",
      "7월 FastAPI 기반 `e2e-verifier`(4일 17커밋, 143KB 인터페이스 명세 3종 약 120건 자산 분석, 20여 개 서비스 검증)와 11월 Kubernetes EndpointSlice 기반 다중 Pod Callback 테스트(157 tests)를 목적별로 분리 구축했습니다.",
    ],
    tradeoffs: [
      {
        issue: "다중 Pod Callback 상태 저장소",
        choice: "process-local 메모리 저장 vs PostgreSQL 공유 DB + EndpointSlice UID Snapshot",
        tradeoff: "PG 공유 DB 스키마와 RBAC/NetworkPolicy·HMAC/Nonce 관리가 추가되지만 Pod 재기동과 편중 라우팅에서도 3개 Pod 전수 검증을 보장합니다.",
      },
      {
        issue: "HTTP 202 비동기 응답 판정",
        choice: "HTTP 상태 코드 단순 확인 vs 302/404/503 분리 및 result.request_id 정규화 검증",
        tradeoff: "검증 파이프라인 복잡도가 증가하나 미실행 상태이던 RL/Triton 추론 분기와 야간 비동기 요청 유실 결함을 직접 적발했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "다중 Pod Callback 자동 회귀 (11월)",
        before: "기존 131 tests",
        after: "157 tests (11 suites) 통과",
        delta: "+26 tests 확장",
        note: "3개 Pod 각 12회 & receipt 12회 전수 기록, 비정상 서명/Nonce 거부 24회 검증",
      },
      {
        label: "7월 e2e-verifier 커버리지 (7월)",
        after: "20여 개 서비스 검증",
        note: "ThreadPoolExecutor 동시 폴링(최대 10배 단축 구조) · 메모리 80% LRU · 개발 동기 4개 10/10(40건)+운영 비동기 서비스",
      },
      {
        label: "CPU 추론 컨테이너 이미지 크기",
        before: "6.96 GB",
        after: "2.87 GB",
        delta: "-58.8%",
        note: "불필요 런타임·의존성 정리로 빌드·노드 적재 부담 축소",
      },
    ],
    boundaries: [
      "7월 `e2e-verifier`(20+ 서비스)와 11월 다중 Pod Callback 테스트(157 tests)는 시점과 역할이 다른 별도 도구입니다.",
      "두 검증 도구는 현재 수동 트리거 중심이며, CI test stage 차단 게이트 연동 및 잔여 callback 유실·JSON timeout 과제는 진행 중입니다.",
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
    title: "PostgreSQL 17 HA 전환 및 클라우드 EOS 무결 이관 — 309,689행 일치 · 1,038개 인덱스 교체",
    kicker: "CASE 05 · PostgreSQL HA 전환 & 클라우드 EOS 이관",
    company: "현대오토에버 / 현대자동차 CoreNect",
    period: "2025.12 ~ 현재",
    roleSummary: "PostgreSQL HA·대용량 복원 및 미들웨어 무중단 이관 검증 주도",
    tags: ["database", "postgresql", "ha", "kubernetes", "kafka", "opensearch", "migration"],
    oneLineImpact: "PG 309,689행·142테이블·35시퀀스 exact match, OpenSearch 1,038인덱스 교체·회귀 134건 통과",
    contextAndScale: [
      "클라우드 EOS 대응과 단일 DB SPOF 제거를 위해 PostgreSQL 17 HA(repmgr + Pgpool2) 전환, 16.89GiB 모델 데이터 복원, 그리고 Kafka·OpenSearch·Redis→Valkey 무중단 교체가 동시에 요구됐습니다.",
    ],
    tradeoffs: [
      {
        issue: "HA PVC 및 대용량 복원 timeout",
        choice: "Bound PVC 인플레이스 축소 vs 별도 PVC/PGDATA + 16MiB chunk+SHA + host-only 원복 안전망",
        tradeoff: "임시 스토리지 여유가 필요하지만 URI 치환 실패 시 즉시 원본 쓰기 상태로 복구 가능하며 E2E 116/119(예외 3 분리)를 확인했습니다.",
      },
      {
        issue: "미들웨어 JDK EOS 교체",
        choice: "제품 버전 업그레이드 병행 vs 검증 digest 승격 + 상태 게이트 기반 1노드 CAS 순차 교체",
        tradeoff: "변경 변수를 JDK로 격리해 순차 교체 시간은 늘어나나 Kafka 33개 토픽 ISR 및 OpenSearch cluster green 무중단 상태를 유지했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "PostgreSQL 17 HA 데이터 무결성",
        after: "309,689행 exact match",
        note: "16 DB · 142 테이블 · 35 시퀀스 전수 일치, 174개 모델(16.89GiB) 및 14 DB/13 small DB 복원 검증",
      },
      {
        label: "OpenSearch / Kafka / Valkey 무중단 이관",
        after: "1,038 인덱스 / 2,085 샤드 · 회귀 134건 무결",
        note: "1노드 CAS 교체, Kafka 33 topic ISR 확인, Valkey 전환 후 5개 서비스 pykafka 검증 완료",
      },
      {
        label: "개발 환경 HA 기능 시험 관측치",
        after: "writer 복구 약 7초 · 초기 격리 9.94초 · lag 0",
        note: "개발 환경 기능 시험 결과 (실운영 SLA 아님)",
      },
    ],
    boundaries: [
      "개발 환경 writer 복구 약 7초·초기 격리 9.94초·lag 0 수치는 개발 기능 시험 결과이며 실운영 SLA가 아닙니다.",
      "8개 모델 장시간 작업 Rolling 인계 실증은 0건(미실증)이며, 운영계 전 서비스 CD, 공유 NFS, async replication, 상위 클러스터 cutover는 진행 중입니다.",
    ],
    nextStep:
      "실시간 Replication Lag·Checksum 알람과 정기 Failover 훈련으로 개발 기능 시험 기준을 실운영 SLA로 승격할 예정입니다.",
  },
  {
    id: "proj-07-ai-mes-modernization",
    code: "CASE 06",
    slug: "ai-mes-modernization-mfa",
    category: "professional",
    featured: false,
    expIds: ["exp-006", "exp-019"],
    titleShort: "AI 현대화 · 공통 TOTP MFA",
    title: "AI 협업 기반 레거시 Java/Spring MES 현대화 및 공통 TOTP MFA — 185개 매퍼 전환 · 실DB 회귀",
    kicker: "CASE 06 · AI 기반 레거시 MES 현대화 & 공통 MFA",
    company: "현대오토에버 / 현대자동차 MES·CoreNect",
    period: "2026.01 ~ 현재",
    roleSummary: "AI 오케스트레이션, Security/SQL 유지·대체 경계 결정, 실DB 회귀 검증",
    tags: ["backend", "java", "spring", "ai_native", "security", "modernization", "postgresql"],
    oneLineImpact: "185매퍼 1,729곳 전환, PG 실연결 회귀 14/15 통과(1건 분리), 공통 TOTP 18개 소스 통합",
    contextAndScale: [
      "Java 8 · Tomcat 9 · Spring 4(`javax.*`) · Oracle/Tibero에 묶인 제조 현장 MES를 최신 Java 21 · Spring 7 · Boot 4.1 · Jakarta EE · PostgreSQL로 전환하면서, Security 4와 7이 공존하는 공통 TOTP MFA를 함께 구축해야 했습니다.",
    ],
    tradeoffs: [
      {
        issue: "레거시 버전 점프와 AI 환각 리스크",
        choice: "일괄 전환 및 AI 코드 무비판 수용 vs 2단계 순차 전환(17/6 → 21/7/Boot 4.1) + Human-in-the-loop 실DB 게이트",
        tradeoff: "단계별 검증 절차가 추가되나 연속 반영 오류를 막고 오류→수정→재배포 사이클 평균 3~5분을 유지했습니다.",
      },
      {
        issue: "Security 4 / 7 공존 환경 TOTP MFA",
        choice: "프로젝트별 개별 구현 vs 공통 코어 9개 + 어댑터 9개(총 18개 소스) 단일화",
        tradeoff: "공통 코어 Jakarta 전환 9개 파일과 Jackson 호환 3건 보완이 필요했으나 Replay 차단·실패 잠금·시크릿 암호화·세션 동시성 통제를 일관 적용했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "MyBatis 매퍼 및 화면 순차 전환",
        after: "185개 매퍼 1,729곳 · JDK 21 빌드 41소스",
        note: "하위 이관 범위 SQL 350건 · JSP 107개 파일 포함, Tiles 제거 및 ViewLayoutInterceptor·인가 4클래스 단일화",
      },
      {
        label: "PostgreSQL 실연결 JUnit SQL 회귀",
        after: "14 / 15건 통과",
        delta: "잔여 1건 분리",
        note: "1건 스킵/미통과를 미완료 범위로 투명하게 분리 기록",
      },
      {
        label: "공통 TOTP MFA 통합 및 운영 확인",
        after: "18개 소스 통합 · 운영 Core 4 Pod Ready",
        note: "PDA 모바일 로그인 흐름 및 공통 라이브러리/Tiles 전환 가이드 배포 완료",
      },
    ],
    boundaries: [
      "PostgreSQL SQL 회귀 잔여 1건, 공통 라이브러리 MFA 적용 및 그룹 보안 과제는 미완료(진행 예정) 범위로 분리합니다.",
      "관측성·MLOps 고도화 11건은 스펙 정의 단계이며, 보고 절감 시간 및 MTTR 단축은 미측정 상태입니다.",
    ],
    nextStep:
      "잔여 SQL 회귀 1건과 공통 라이브러리 MFA를 완결해 회귀 100%를 달성한 뒤 장애·PR·Runbook 단일 소스를 연결할 계획입니다.",
  },
  {
    id: "proj-08-mlops-cicd-observability",
    code: "CASE 07",
    slug: "mlops-cicd-observability",
    category: "professional",
    featured: false,
    expIds: ["exp-001", "exp-004"],
    titleShort: "MLOps CI/CD · Grafana 리포트",
    title: "MLOps 클라우드 CI/CD 표준화 및 주간 PDF 관제 리포팅 자동화 — 배포 5분 미만 · 86.7% 조율",
    kicker: "CASE 07 · MLOps 클라우드 CI/CD & 관제 리포팅 자동화",
    company: "현대오토에버 / 현대자동차 CoreNect",
    period: "2025.12 ~ 현재",
    roleSummary: "클라우드 CI/CD · 표준화 거버넌스 및 Grafana 리포팅 주 운영·구축(80%)",
    tags: ["mlops", "devops", "cicd", "kubernetes", "observability", "grafana", "python", "leadership"],
    oneLineImpact: "배포 30~60분→5분 미만, 11팀 273/315건(86.7%) 조율, 주간 PDF 5그룹 7분 37초 무인 발송",
    contextAndScale: [
      "로컬 PC 수동 빌드·배포 오타, 코드 내 민감 설정 혼재, Core 내장 DB SPOF, 그리고 야간·주간 관제 공백이 겹쳐 표준화된 파이프라인과 무인 리포팅 체계가 필요했습니다.",
    ],
    tradeoffs: [
      {
        issue: "배포 통제 및 비밀정보 격리",
        choice: "Helm Values 하드코딩 vs K8s Secret 분리 + 개발 자동/운영 수동 승인 게이트",
        tradeoff: "운영 수동 트리거 통제가 남지만 민감정보 유출과 오배포를 차단하고 빌드~배포 시간을 5분 미만으로 단축했습니다.",
      },
      {
        issue: "사내 메일 프로토콜 및 한글 첨부 호환",
        choice: "단순 SMTP 첨부 vs multipart/alternative + RFC 2231 + Base64 76자(552 대응) + SMTP Relay",
        tradeoff: "MIME 래핑 로직(210줄)이 추가되나 Outlook 본문 깨짐, 한글 파일명 누락, Exchange 552 오류를 모두 해소했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "사내 클라우드 GitLab CI/CD 전환",
        before: "로컬 PC 수동 30~60분",
        after: "5분 미만 (ML 9종+Gateway 100%)",
        delta: "30저장소 11팀 273/315건(86.7%)",
        note: "11저장소 GitLab 이관, Harbor 태깅, Core 내장 DB 독립 PG 분리, 8모델 metadata-only·ACK 적용",
      },
      {
        label: "Grafana 5지표 주간 PDF 리포팅",
        before: "예상 4~6일 · 11지표 혼재",
        after: "약 2일 집중 구현 · 5그룹 7분 37초 발송",
        note: "월 08:00 Forbid CronJob(Helm Rev 10), 5개 업무 그룹 실메일 수신 검증",
      },
    ],
    boundaries: [
      "운영계 전 서비스 CD 자동화와 Studio 권한 경계 보완은 진행 중이며, 8개 모델 Rolling 인계 실증은 0건입니다.",
      "관측성 고도화 11건은 기술 스펙 정의 단계(미구현)이며, 수동 보고 절감 시간 및 MTTR 단축 수치는 미측정입니다.",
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
    title: "스마트팩토리 프레임워크 4종 DB 호환 전환 및 타 공장 전개 PL — 팀 최초 JUnit 회귀 도입",
    kicker: "CASE 08 · 스마트팩토리 4종 DB 호환 & 공장 전개 PL",
    company: "현대오토에버 (SF융합기술팀)",
    period: "2024.06 ~ 2025.11",
    roleSummary: "공통 프레임워크 DB 전환 단독(100%) · 타 공장 진단 시스템 전개 PL(40%)",
    tags: ["backend", "java", "spring", "database", "testing", "junit", "leadership", "smartfactory"],
    oneLineImpact: "MariaDB 포함 4종 DBMS 호환, 팀 최초 JUnit 회귀 도입, 3명 타 공장 전개 PL 및 외부 결함 규명",
    contextAndScale: [
      "2024.06~08 기간 사내 표준 DB 정책 변경으로 MariaDB 종속 공통 프레임워크를 MSSQL·MySQL·PostgreSQL까지 확장해야 했고, 팀 내 수작업 검증 관행을 자동화할 필요가 있었습니다.",
      "2025.03~11 기간에는 신규 공장 설비·데이터 적재량 편차에 맞춰 진단 시스템 서버 구조를 재산정하고 3명 규모 타 공장 전개 PL을 맡았습니다.",
    ],
    tradeoffs: [
      {
        issue: "다중 DBMS 호환 계층",
        choice: "단일 DB 전용 SQL 유지 vs SQL 문법·함수·페이징·타입 전수 보정 + JUnit 자동 검증",
        tradeoff: "초기 방언 보정 및 테스트 작성 비용이 들지만 다중 공장·이기종 DB 확산 시 수작업 재검증 리스크를 제거했습니다.",
      },
      {
        issue: "타 공장 전개 방식",
        choice: "기존 소스 단순 복제 전개 vs 규모·주기 재산정 + 외부 개발 핵심 로직 결함 영향 선규명",
        tradeoff: "사전 분석 일정이 필요하나 외부 로직 결함의 파급 범위를 선제 통제하며 3명 업무 분배를 완수했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "이기종 DBMS 호환 범위",
        before: "MariaDB 단일 종속",
        after: "MariaDB · MSSQL · MySQL · PostgreSQL 4종",
        note: "단순 드라이버 교체 외 SQL 방언·페이징·데이터 타입 차이 전수 보정",
      },
      {
        label: "팀 최초 JUnit 회귀 체계",
        before: "수작업 확인 관행",
        after: "JUnit 기반 자동 회귀 테스트 단독 도입",
        note: "공통 프레임워크·DB 변경 시 반복 실행 가능한 검증 스위트 정립",
      },
      {
        label: "타 공장 전개 PL 리딩",
        after: "3명 전개 PL (기여도 40%)",
        note: "설비/적재량 편차 기반 리소스 산정 및 외부 결함 개선 방향 도출",
      },
    ],
    boundaries: [
      "수작업 제거 및 리소스·구조 기준 정립이 핵심 검증 성과이며, JUnit 테스트 건수나 전개 전후 처리시간 단축(%) 등 미측정 수치는 표기하지 않습니다.",
    ],
    nextStep:
      "축적한 4종 DBMS SQL 방언 패턴과 JUnit 회귀 경험을 후속 레거시 MES PostgreSQL 이관(Case 06)의 검증 표준으로 확장 적용했습니다.",
  },
  {
    id: "proj-10-finance-data-db-tuning",
    code: "CASE 09",
    slug: "finance-db-chips-batch",
    category: "professional",
    featured: false,
    expIds: ["exp-015", "exp-013"],
    titleShort: "금융 200+ DB 튜닝 · CHIPS 배치",
    title: "금융권 200+ DB 파티션·SQL 튜닝 및 NICE 신용통계(CHIPS) 일 배치 구축",
    kicker: "CASE 09 · 금융 200+ DB 운영·튜닝 & 신용통계 배치",
    company: "다우기술 / 키움증권 · 키움저축은행",
    period: "2018.10 ~ 2022.04",
    roleSummary: "DB 운영·튜닝 및 NICE CHIPS 배치·검증 뷰어 단독 개발(100%)",
    tags: ["database", "oracle", "tibero", "sql_tuning", "batch", "fintech", "oop"],
    oneLineImpact: "약 200+ DB 파티션·인덱스·SQL 정비, 일 2만 명 CHIPS 배치 & Metadata 양방향 재사용 뷰어 구축",
    contextAndScale: [
      "키움증권 약 200여 개 DB와 키움저축은행 DB를 병행 운영하며 대용량 금융·전문 로그 테이블의 용량 압박과 비효율 SQL 부하를 상시 해결해야 했습니다.",
      "전일 조회 고객 약 2만 명 대상의 NICE 신용통계(CHIPS) 고정길이 일 배치는 오픈 직전까지 필드 변경이 잦아 유지보수성과 파싱 검증 뷰어 요구가 높았습니다.",
    ],
    tradeoffs: [
      {
        issue: "대용량 로그 저장 및 인덱스 스캔 무력화",
        choice: "단일 테이블 누적 유지 vs Range Partition·Partition Index·Compression + 인덱스 컬럼 연산 제거",
        tradeoff: "파티션 관리 기준 수립이 필요하나 조회 스캔 범위를 축소하고 저장 공간을 절감했습니다.",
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
        note: "Range Partition · Compression, 무분별한 FBI·서브쿼리·인덱스 컬럼 연산 정비, 동일 쿼리 반복 호출 통합",
      },
      {
        label: "NICE CHIPS 일 배치 및 검증 뷰어",
        after: "일 약 2만 명 규모 · Metadata 양방향 재사용",
        note: "Header · Body · Metadata VO 분리로 길이·패딩 자동 직렬화 및 역직렬화 페이징 뷰어 단일화",
      },
    ],
    boundaries: [
      "약 200여 개 DB 운영, 일 2만 명 CHIPS 배치 및 Metadata 양방향 재사용이 검증 실적이며, 개별 SQL 응답시간 감소율(%) 등 미기록 수치는 추정 표기하지 않습니다.",
    ],
    nextStep:
      "여기서 축적한 실행계획과 저장구조·Lock 이해도가 이후 ForkJoinPool 배치(28→9분대)와 집합 DML(4→1~1.5시간) 최적화의 기반이 됐습니다.",
  },
  {
    id: "proj-11-automotive-hmi-pl",
    code: "CASE 10",
    slug: "automotive-navi-hmi-pl",
    category: "professional",
    featured: false,
    expIds: ["exp-016"],
    titleShort: "차량 세로형 내비 HMI · PL",
    title: "현대자동차 세로형 내비게이션 HMI 데모 개발 PL — 공통 터치 엔진 설계 · 협력사 리딩",
    kicker: "CASE 10 · 현대자동차 세로형 내비게이션 HMI 데모 PL",
    company: "MDS테크 (SDS3팀) / 현대자동차",
    period: "2017.04 ~ 2018.04",
    roleSummary: "HMI/GUI 개발 · 개발파트 PL (개발 4명·디자인 2명, 기여도 50%)",
    tags: ["leadership", "c_cpp", "hmi", "embedded", "automotive", "architecture"],
    oneLineImpact: "개발 4·디자인 2 데모 기한 내 완수, 공통 터치 엔진 설계, 협력사 개발자 3명 온보딩",
    contextAndScale: [
      "현대자동차 세로형 내비게이션 데모 프로젝트에서 클러스터·미디어·홈 화면을 구현하는 개발 4명·디자인 2명 조직의 개발파트 PL을 맡았습니다.",
      "협력업체 개발자 3명의 솔루션 숙련도 편차와 수시로 변경되는 고객사·디자인 사양 충돌을 기한 내 조율해야 했습니다.",
    ],
    tradeoffs: [
      {
        issue: "다인 협업 터치·화면 규격 일관성",
        choice: "화면별 개별 이벤트 구현 vs EB Guide·C/C++ 공통 인터페이스 및 터치 이벤트 엔진 선행 구축",
        tradeoff: "초기 공통 엔진 설계 기간을 확보해야 했으나 원클릭·더블클릭·롱터치·4방향 드래그 동작과 아이콘 자동 정렬을 일관 구현했습니다.",
      },
      {
        issue: "협력사 숙련도 편차 대응",
        choice: "일률적 업무 분배 vs 솔루션 교육 후 처리 속도 관찰 기반 유동 재분배",
        tradeoff: "PL의 진행 관찰·재조정 부담이 크지만 데모 일정 리스크를 제어해 전 범위를 기한 내 완수했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "프로젝트 완수 및 리딩 규모",
        after: "개발 4명 · 디자인 2명 (데모 범위 기한 내 완료)",
        note: "고객사·디자인·개발팀 간 사양/일정 PL 단일 중재",
      },
      {
        label: "협력사 온보딩",
        after: "협력업체 개발자 3명 솔루션 교육 및 배치",
        note: "EB Guide(Elektrobit) / C / C++ 공통 규격 전파",
      },
    ],
    boundaries: [
      "해당 직장의 재직 종료는 경영상 사유에 따른 소속 팀(SDS3팀) 해체 퇴사였음을 사실대로 명시합니다.",
    ],
    nextStep:
      "여기서 체득한 공통 인터페이스 설계, 온보딩, 다중 이해관계자 조율 경험이 이후 금융 24명 공통파트 PL과 스마트팩토리 공장 전개 PL로 이어졌습니다.",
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
    title: "AI 멀티 에이전트 오케스트레이션 기반 Career-OS 자동화 — 근거 원장·4중 검증 게이트",
    kicker: "PERSONAL 01 · 단일 진실 공급원 기반 커리어 자동화",
    company: "개인 엔지니어링 시스템 (Career-OS)",
    period: "2026.12 ~ 현재",
    roleSummary: "아키텍처·멀티 에이전트 파이프라인·검증 게이트 단독 설계·구축",
    tags: ["ai_native", "python", "automation", "typst", "pptx", "validation"],
    oneLineImpact: "22개 정규화 경험 DB, 4중 자동 검증 게이트(validate.py), 멱등 일일·주간 동기화 가드",
    contextAndScale: [
      "수백 개의 파편화된 경력 문서에서 이력서·포트폴리오·지원 이력을 수작업으로 조합할 때 발생하는 수치 불일치, 개인정보(PII) 유출 위험, 상투적 AI 어휘 혼입을 구조적으로 차단하기 위해 구축했습니다.",
      "단일 진실 공급원(`01_db/` 22개 정규화 경험 + `portfolio_master.json` 10대 프로젝트 모듈)을 기준으로 모델 티어별(`flash_lite` → `flash` → `pro`) 에이전트 파이프라인과 로컬/웹 자동화 경계를 분리했습니다.",
    ],
    tradeoffs: [
      {
        issue: "산출물 포맷과 시각 품질 보증",
        choice: "단일 HTML 변환 vs 이력서(Typst A4 PDF) · 포트폴리오(16:9 PPTX → PDF) 이원화",
        tradeoff: "렌더링 파이프라인을 두 개 유지해야 하지만 편집 가능성과 인쇄/시각 QA 일관성을 동시에 확보했습니다.",
      },
      {
        issue: "개인정보(PII) 및 사내 코드명 차단",
        choice: "사후 수동 점검 vs `{{PRIVATE_*}}` 로컬 치환 분리 + `validate.py` 4중 자동 검증 게이트",
        tradeoff: "문서 저장 시마다 자동 검사를 통과해야 하지만 글자수·금지어·PII·YAML 스키마 위반을 0건으로 통제합니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "단일 진실 공급원 DB 및 검증 게이트",
        after: "22개 정규화 경험(exp-001~022) · 4중 자동 검증",
        note: "글자수 · 금지어/사내코드명 · PII 차단 · YAML Frontmatter 스키마 자동 검사",
      },
      {
        label: "멱등 동기화 및 알림 인터페이스",
        after: "주간·일일 멱등 가드 + Gmail/로컬 인박스 추상화",
        note: "오프라인 복구 재시도 및 중복 실행 방지 상태 머신 적용",
      },
    ],
    boundaries: [
      "Windows 상시 서버 24시간 운영 이관은 이식 가이드 수립 완료 후 별도 실행 예정입니다.",
    ],
    nextStep:
      "본 웹 포트폴리오·블로그(`jade-portfolio-web`)의 `POST /api/ingest/*`와 연결해 매일 09:00 KST 중복 0건 CS 아티클·면접 질문 생성을 자동화합니다.",
  },
  {
    id: "personal-engineering-notebook",
    code: "CASE 12",
    slug: "engineering-notebook",
    category: "personal",
    featured: false,
    expIds: ["exp-018"],
    titleShort: "Engineering Notebook (무의존성 SSG)",
    title: "외부 의존성 0개 정적 포트폴리오 생성기 & 근거 원장 검증기 — 테스트 48개·링크 313개 검사",
    kicker: "PERSONAL 02 · 무의존성 정적 생성기 & 근거 원장",
    company: "개인 프로젝트 (GitHub Pages · portfolio-web-v1)",
    period: "2026.11",
    roleSummary: "아키텍처 설계·정적 생성기·로컬 에디터·CI/CD 단독 구축",
    tags: ["nodejs", "ssg", "testing", "provenance", "github_actions", "markdown"],
    oneLineImpact: "외부 npm 의존성 0개, 자동화 테스트 48개 및 정적 링크·자산 313개 검증 통과 후 v1.0.0 실배포",
    contextAndScale: [
      "관찰 → 판단 → 변경 → 검증 흐름과 근거 원장(`provenance`)에 기반해 경력 사례와 기술 노트를 검수·발행할 수 있는 장기 유지보수 가능한 정적 파이프라인이 필요했습니다.",
    ],
    tradeoffs: [
      {
        issue: "빌드 도구 및 서드파티 의존성",
        choice: "대형 SSG 프레임워크 도입 vs Node.js 22+ 표준 라이브러리 단독 정적 생성기",
        tradeoff: "Markdown 파서·TOC·RSS·검색 인덱스·로컬 `/studio/` 에디터를 직접 구현했으나 외부 npm 의존성 0개로 공급망·버전 깨짐 리스크를 제거했습니다.",
      },
      {
        issue: "기밀 초안 혼입 방지",
        choice: "수동 배포 필터링 vs `_private/drafts/` 물리 격리 + `provenance.json` SHA-256 검증 CI",
        tradeoff: "해시 원장 관리 절차가 추가되나 미검증 초안이나 내부 문서의 공개 빌드 유출을 CI 단계에서 원천 차단했습니다.",
      },
    ],
    verifiedMetrics: [
      {
        label: "무의존성 빌드 및 자동 검증",
        after: "외부 npm 0개 · 테스트 48개 · 링크/자산 313개 통과",
        note: "10개 경력 사례와 8개 기술 노트 구조 정립 후 GitHub Pages `v1.0.0` 실배포",
      },
    ],
    boundaries: [
      "정적 GitHub Pages 아카이브는 유지하며, 동적 Daily CS 피드·비공개 면접 허브는 신규 Next.js 16 풀스택 웹으로 확장 이관합니다.",
    ],
    nextStep:
      "검증된 10개 경력 사례와 기술 노트 자산을 신규 Neon Postgres 기반 블로그 시드 콘텐츠로 연계 활용합니다.",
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
