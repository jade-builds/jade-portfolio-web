export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionDomain) {
    const normalized = productionDomain.startsWith("http")
      ? productionDomain
      : `https://${productionDomain}`;
    return normalized.replace(/\/+$/, "");
  }

  const previewDomain = process.env.VERCEL_URL?.trim();
  if (previewDomain) {
    const normalized = previewDomain.startsWith("http")
      ? previewDomain
      : `https://${previewDomain}`;
    return normalized.replace(/\/+$/, "");
  }

  return "http://localhost:3000";
}

export function getPublicContactEmail(): string | null {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  return email && email.includes("@") ? email : null;
}

export function toDate(value: Date | string): Date {
  return value instanceof Date ? value : new Date(value);
}

export function formatDateDot(value: Date | string): string {
  const date = toDate(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .replace(/-/g, ".");
}

export function formatDateIso(value: Date | string): string {
  const date = toDate(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

const TAG_LABEL_MAP: Record<string, string> = {
  ai_native: "AI-Native",
  architecture: "Architecture",
  async: "Async",
  automation: "Automation",
  automotive: "Automotive",
  backend: "Backend",
  batch: "Batch",
  c_cpp: "C / C++",
  cache: "Cache",
  cicd: "CI/CD",
  concurrency: "Concurrency",
  database: "Database",
  devops: "DevOps",
  embedded: "Embedded",
  external_api: "External API",
  fintech: "Fintech",
  github_actions: "GitHub Actions",
  grafana: "Grafana",
  ha: "HA",
  hmi: "HMI",
  java: "Java",
  junit: "JUnit",
  jvm: "JVM",
  kafka: "Kafka",
  kubernetes: "Kubernetes",
  leadership: "PL / Leadership",
  markdown: "Markdown",
  migration: "Migration",
  mlops: "MLOps",
  modernization: "Modernization",
  nodejs: "Node.js",
  observability: "Observability",
  oop: "OOP",
  opensearch: "OpenSearch",
  oracle: "Oracle",
  performance: "Performance",
  postgresql: "PostgreSQL",
  pptx: "PPTX",
  provenance: "Provenance",
  python: "Python",
  rca: "RCA",
  security: "Security",
  smartfactory: "Smart Factory",
  spring: "Spring",
  sql_tuning: "SQL Tuning",
  ssg: "SSG",
  testing: "Testing",
  tibero: "Tibero",
  tx_integrity: "TX Integrity",
  typst: "Typst",
  validation: "Validation",
};

export function formatTagLabel(tag: string): string {
  const key = tag.trim().toLowerCase();
  if (TAG_LABEL_MAP[key]) {
    return TAG_LABEL_MAP[key];
  }
  return tag
    .trim()
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}
