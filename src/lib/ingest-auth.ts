import type { JobApplicationStatus } from "@/db/schema";
import { NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";

export const INGEST_NO_STORE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
} as const;

export type IngestAuthResult =
  | { ok: true }
  | { ok: false; response: NextResponse };

const MAX_BEARER_TOKEN_LENGTH = 4096;

/**
 * Synchronous constant-time bearer verification for Career-OS ingest endpoints.
 * Must run before any `await` or database access.
 */
export function verifyIngestBearer(request: Request): IngestAuthResult {
  const expectedToken = process.env.INGEST_API_TOKEN?.trim() ?? "";
  if (!expectedToken) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Unauthorized" },
        { status: 401, headers: INGEST_NO_STORE_HEADERS },
      ),
    };
  }

  const authHeader = request.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  const providedToken = match?.[1]?.trim() ?? "";

  if (!providedToken || providedToken.length > MAX_BEARER_TOKEN_LENGTH) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Unauthorized" },
        { status: 401, headers: INGEST_NO_STORE_HEADERS },
      ),
    };
  }

  const expectedDigest = createHash("sha256").update(expectedToken, "utf8").digest();
  const providedDigest = createHash("sha256").update(providedToken, "utf8").digest();

  if (!timingSafeEqual(providedDigest, expectedDigest)) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Unauthorized" },
        { status: 401, headers: INGEST_NO_STORE_HEADERS },
      ),
    };
  }

  return { ok: true };
}

/* -------------------------------------------------------------------------- */
/* Job URL & Deduplication Normalization (synced with notion_sync_helper.py)  */
/* -------------------------------------------------------------------------- */

const IDENTIFYING_QUERY_KEYS = [
  "job_id",
  "sub_position_id",
  "gh_jid",
  "annoId",
  "id",
  "postingId",
  "jobId",
  "posting_id",
  "anno_id",
  "rec_idx",
  "gi_no",
  "recruitId",
  "openingId",
] as const;

const IDENTIFYING_KEY_CANONICAL = new Map<string, string>(
  IDENTIFYING_QUERY_KEYS.map((key) => [key.toLowerCase(), key]),
);

const EMPTY_MARKERS = new Set([
  "",
  "-",
  "n/a",
  "na",
  "none",
  "null",
  "없음",
  "공란",
]);

const MARKDOWN_LINK_RE = /^\[[^\]]*\]\((https?:\/\/[^)\s]+)\)$/i;
const GREETING_LANG_PATH_RE = /^\/(?:ko|en)\/o\/([^/]+)(\/.*)?$/i;
const CORP_DESIGNATOR_RE =
  /(?:\(\s*주\s*\)|㈜|주식회사|\(\s*유\s*\)|유한회사|\bco\.,?\s*ltd\.?\b|\binc\.?\b|\bcorp\.?\b|\bltd\.?\b)/gi;
const TRAILING_PAREN_RE = /\([^)]*\)/g;
const NON_ALNUM_KO_RE = /[\s\-_·.,/|()\[\]{}:]+/g;

export function unescapeNotionMarkdown(text: string): string {
  if (!text) return "";
  return text
    .replace(/\\\|/g, "|")
    .replace(/\\\[/g, "[")
    .replace(/\\\]/g, "]")
    .replace(/\\_/g, "_")
    .replace(/\\&/g, "&")
    .replace(/\\\?/g, "?")
    .replace(/\\=/g, "=");
}

/**
 * Deterministic job URL normalization matching `career-os/scripts/notion_sync_helper.py`.
 */
export function normalizeJobUrl(rawUrl: string): string {
  if (!rawUrl || typeof rawUrl !== "string") {
    return "";
  }

  let cleaned = unescapeNotionMarkdown(rawUrl).trim();
  if (!cleaned || EMPTY_MARKERS.has(cleaned.toLowerCase())) {
    return "";
  }

  const mdMatch = MARKDOWN_LINK_RE.exec(cleaned);
  if (mdMatch?.[1]) {
    cleaned = mdMatch[1].trim();
  } else if (cleaned.startsWith("<") && cleaned.endsWith(">")) {
    cleaned = cleaned.slice(1, -1).trim();
  }

  if (!cleaned.includes("://") && cleaned.split("/", 1)[0].includes(".")) {
    cleaned = `https://${cleaned}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(cleaned);
  } catch {
    return "";
  }

  const scheme = parsed.protocol.replace(/:$/, "").toLowerCase();
  let netloc = parsed.host.toLowerCase();
  if (!scheme || !netloc || (scheme !== "http" && scheme !== "https")) {
    return "";
  }

  if (scheme === "https" && netloc.endsWith(":443")) {
    netloc = netloc.slice(0, -4);
  } else if (scheme === "http" && netloc.endsWith(":80")) {
    netloc = netloc.slice(0, -3);
  }

  let path = (parsed.pathname || "").replace(/\/{2,}/g, "/").replace(/\/+$/, "");

  if (path.toLowerCase().endsWith("/apply")) {
    path = path.slice(0, -6).replace(/\/+$/, "");
  }

  if (netloc.includes("greetinghr") || /^\/(?:ko|en)\/o\/[^/]+$/i.test(path)) {
    path = path.replace(
      GREETING_LANG_PATH_RE,
      (_, id: string, rest?: string) => `/o/${id}${rest ?? ""}`,
    );
  }

  path = path.replace(/\/+$/, "");

  const keptParams: Array<[string, string]> = [];
  for (const [key, val] of parsed.searchParams.entries()) {
    if (val === "") continue;
    const canonicalKey = IDENTIFYING_KEY_CANONICAL.get(key.toLowerCase());
    if (canonicalKey) {
      keptParams.push([canonicalKey, val.trim()]);
    }
  }

  keptParams.sort((a, b) => {
    if (a[0] !== b[0]) return a[0] < b[0] ? -1 : 1;
    if (a[1] !== b[1]) return a[1] < b[1] ? -1 : 1;
    return 0;
  });

  const search = new URLSearchParams();
  for (const [k, v] of keptParams) {
    search.append(k, v);
  }
  const query = search.toString();

  return `${scheme}://${netloc}${path}${query ? `?${query}` : ""}`;
}

export function normalizeCompany(company?: string | null): string {
  if (!company || typeof company !== "string") return "";
  let text = unescapeNotionMarkdown(company).trim();
  if (!text || EMPTY_MARKERS.has(text.toLowerCase())) return "";

  text = text.replace(CORP_DESIGNATOR_RE, " ").trim();
  const withoutParens = text.replace(TRAILING_PAREN_RE, " ").trim();
  if (withoutParens) {
    text = withoutParens;
  }
  return text.replace(NON_ALNUM_KO_RE, "").toLowerCase();
}

export function normalizeJobNumber(jobNo?: string | number | null): string {
  if (jobNo === null || jobNo === undefined) return "";
  let text = unescapeNotionMarkdown(String(jobNo)).trim();
  if (!text || EMPTY_MARKERS.has(text.toLowerCase())) return "";

  text = text.replace(/\s+/g, "").replace(/^#+/, "").toLowerCase();
  return EMPTY_MARKERS.has(text) ? "" : text;
}

export function normalizePosition(position?: string | null): string {
  if (!position || typeof position !== "string") return "";
  const text = unescapeNotionMarkdown(position).trim();
  if (!text || EMPTY_MARKERS.has(text.toLowerCase())) return "";
  return text.replace(NON_ALNUM_KO_RE, "").toLowerCase();
}

/* -------------------------------------------------------------------------- */
/* Job Application Status Normalization                                       */
/* -------------------------------------------------------------------------- */

const STATUS_ALIASES = new Map<string, JobApplicationStatus>([
  ["", "radar"],
  ["radar", "radar"],
  ["미작성", "radar"],
  ["미작성(공란)", "radar"],
  ["공란", "radar"],
  ["미정", "radar"],
  ["수집", "radar"],
  ["reviewing", "reviewing"],
  ["작성 중", "reviewing"],
  ["작성중", "reviewing"],
  ["applied", "applied"],
  ["지원 완료", "applied"],
  ["지원완료", "applied"],
  ["assignment", "assignment"],
  ["서류 합격", "assignment"],
  ["서류합격", "assignment"],
  ["과제", "assignment"],
  ["interview", "interview"],
  ["면접 진행", "interview"],
  ["면접진행", "interview"],
  ["면접", "interview"],
  ["offer", "offer"],
  ["최종 합격", "offer"],
  ["최종합격", "offer"],
  ["합격", "offer"],
  ["rejected", "rejected"],
  ["서류 불합격", "rejected"],
  ["서류불합격", "rejected"],
  ["불합격", "rejected"],
  ["지원 철회", "rejected"],
  ["지원철회", "rejected"],
  ["철회", "rejected"],
  ["withdrawn", "rejected"],
]);

export function normalizeJobStatus(
  rawStatus?: string | null,
  fallback: JobApplicationStatus = "radar",
): JobApplicationStatus {
  if (rawStatus === null || rawStatus === undefined) return fallback;
  const cleaned = unescapeNotionMarkdown(String(rawStatus)).trim().toLowerCase();
  return STATUS_ALIASES.get(cleaned) ?? fallback;
}

export const PROTECTED_APPLIED_STATUSES = [
  "지원 완료",
  "서류 합격",
  "서류 불합격",
  "면접 진행",
  "최종 합격",
  "지원 철회",
  "applied",
  "assignment",
  "rejected",
  "interview",
  "offer",
  "withdrawn",
] as const;

const PROTECTED_RAW_STATUS_SET = new Set<string>([
  ...PROTECTED_APPLIED_STATUSES.map((status) => status.toLowerCase()),
  "지원완료",
  "서류합격",
  "서류불합격",
  "면접진행",
  "최종합격",
  "지원철회",
  "과제",
  "면접",
  "합격",
  "불합격",
  "철회",
]);

const PROTECTED_CANONICAL_STATUSES = new Set<JobApplicationStatus>([
  "applied",
  "assignment",
  "interview",
  "offer",
  "rejected",
]);

const ELIGIBLE_TAILOR_RAW_STATUS_SET = new Set<string>([
  "",
  "radar",
  "미작성",
  "미작성(공란)",
  "공란",
  "미정",
  "수집",
  "reviewing",
  "작성 중",
  "작성중",
]);

/**
 * Returns true if a job application is already applied, in progress, or finalized,
 * either via status or via a non-empty appliedDate.
 */
export function isProtectedAppliedJob(row: {
  status?: string | null;
  appliedDate?: string | null;
}): boolean {
  const appliedDate = (row.appliedDate ?? "").trim();
  if (appliedDate.length > 0) {
    return true;
  }

  const rawStatus = unescapeNotionMarkdown(String(row.status ?? ""))
    .trim()
    .toLowerCase();
  if (PROTECTED_RAW_STATUS_SET.has(rawStatus)) {
    return true;
  }

  const canonical = normalizeJobStatus(rawStatus, "radar");
  return PROTECTED_CANONICAL_STATUSES.has(canonical);
}

/**
 * Returns true only for unapplied/draft jobs (empty/radar or reviewing) with
 * no appliedDate and not expired as of todayKst (YYYY-MM-DD).
 */
export function isEligibleForTailor(
  row: {
    status?: string | null;
    appliedDate?: string | null;
    endDate?: string | null;
  },
  todayKst: string,
): boolean {
  if (isProtectedAppliedJob(row)) {
    return false;
  }

  const rawStatus = unescapeNotionMarkdown(String(row.status ?? ""))
    .trim()
    .toLowerCase();
  if (!ELIGIBLE_TAILOR_RAW_STATUS_SET.has(rawStatus)) {
    return false;
  }

  const endDate = (row.endDate ?? "").trim();
  if (endDate && endDate < todayKst) {
    return false;
  }

  return true;
}
