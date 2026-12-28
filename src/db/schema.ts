import { relations } from "drizzle-orm";
import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export type PostKind = "essay" | "daily_cs";
export type QuestionHistoryKind = "interview" | "cs";
export type JobApplicationStatus =
  | "radar"
  | "reviewing"
  | "applied"
  | "assignment"
  | "interview"
  | "offer"
  | "rejected";
export type IngestRunKind = "daily" | "weekly_jobs";
export type IngestRunStatus = "processing" | "completed" | "failed";
export type StudyDomain =
  | "algorithm"
  | "kubernetes"
  | "aws-ai"
  | "cs-architecture"
  | "kafka"
  | "redis";

export interface PostTopicItem {
  title: string;
  domain: string;
  summary: string;
}

export interface InterviewFollowUpItem {
  question: string;
  keyPoint: string;
}

/* -------------------------------------------------------------------------- */
/* 1. Better Auth Core Tables                                                 */
/* -------------------------------------------------------------------------- */

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_userId_idx").on(t.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (t) => [index("account_userId_idx").on(t.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));

/* -------------------------------------------------------------------------- */
/* 2. Public Writing (Essays & Daily CS)                                      */
/* -------------------------------------------------------------------------- */

export const posts = pgTable(
  "posts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    kind: text("kind").$type<PostKind>().notNull(),
    title: text("title").notNull(),
    tldr: jsonb("tldr").$type<string[]>().notNull().default([]),
    summary: text("summary").notNull().default(""),
    contentMd: text("content_md").notNull(),
    projectId: text("project_id"),
    tags: jsonb("tags").$type<string[]>().notNull().default([]),
    topicsJson: jsonb("topics_json").$type<PostTopicItem[]>().notNull().default([]),
    readingMinutes: integer("reading_minutes").notNull().default(5),
    published: boolean("published").notNull().default(true),
    publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    index("idx_posts_kind_pub").on(t.kind, t.published, t.publishedAt),
    index("idx_posts_project").on(t.projectId),
  ],
);

/* -------------------------------------------------------------------------- */
/* 3. Private Interview Sets & Questions                                      */
/* -------------------------------------------------------------------------- */

export const interviewSets = pgTable("interview_sets", {
  id: uuid("id").defaultRandom().primaryKey(),
  dateKst: date("date_kst", { mode: "string" }).notNull().unique(),
  projectId: text("project_id").notNull(),
  projectTitle: text("project_title").notNull(),
  summary: text("summary").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const interviewQuestions = pgTable(
  "interview_questions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    setId: uuid("set_id")
      .notNull()
      .references(() => interviewSets.id, { onDelete: "cascade" }),
    orderIndex: integer("order_index").notNull(),
    projectId: text("project_id").notNull(),
    question: text("question").notNull(),
    spokenSummary: text("spoken_summary").notNull(),
    deepDiveMd: text("deep_dive_md").notNull(),
    followUpsJson: jsonb("follow_ups_json").$type<InterviewFollowUpItem[]>().notNull().default([]),
    tagsJson: jsonb("tags_json").$type<string[]>().notNull().default([]),
    isReviewed: boolean("is_reviewed").notNull().default(false),
    isBookmarked: boolean("is_bookmarked").notNull().default(false),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("uq_iq_set_order").on(t.setId, t.orderIndex),
    index("idx_iq_project_review").on(t.projectId, t.isReviewed),
    index("idx_iq_bookmark").on(t.isBookmarked),
  ],
);

export const interviewSetsRelations = relations(interviewSets, ({ many }) => ({
  questions: many(interviewQuestions),
}));

export const interviewQuestionsRelations = relations(interviewQuestions, ({ one }) => ({
  set: one(interviewSets, {
    fields: [interviewQuestions.setId],
    references: [interviewSets.id],
  }),
}));

/* -------------------------------------------------------------------------- */
/* 4. Question History (Zero-Duplication Round-Robin Index)                   */
/* -------------------------------------------------------------------------- */

export const questionHistory = pgTable(
  "question_history",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    projectId: text("project_id").notNull(),
    kind: text("kind").$type<QuestionHistoryKind>().notNull(),
    topicFingerprint: text("topic_fingerprint").notNull().unique(),
    questionTitle: text("question_title").notNull(),
    keywordsJson: jsonb("keywords_json").$type<string[]>().notNull().default([]),
    askedDate: date("asked_date", { mode: "string" }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("idx_qh_project_date").on(t.projectId, t.askedDate)],
);

/* -------------------------------------------------------------------------- */
/* 5. Private Job Applications CRM                                            */
/* -------------------------------------------------------------------------- */

export const jobApplications = pgTable(
  "job_applications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    jobNumber: serial("job_number").notNull().unique(),
    notionPageId: text("notion_page_id").unique(),
    title: text("title").notNull(),
    company: text("company").notNull(),
    position: text("position").notNull(),
    postingNumber: text("posting_number"),
    jobUrl: text("job_url"),
    normalizedUrl: text("normalized_url").notNull().unique(),
    status: text("status").$type<JobApplicationStatus>().notNull().default("radar"),
    sourceChannel: text("source_channel"),
    coreCompetenciesJson: jsonb("core_competencies_json").$type<string[]>().notNull().default([]),
    researchedDate: date("researched_date", { mode: "string" }),
    startDate: date("start_date", { mode: "string" }),
    endDate: date("end_date", { mode: "string" }),
    appliedDate: date("applied_date", { mode: "string" }),
    fitScore: integer("fit_score"),
    docVersion: text("doc_version"),
    nextAction: text("next_action"),
    retrospective: text("retrospective"),
    bodyMd: text("body_md").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
    statusChangedAt: timestamp("status_changed_at", { withTimezone: true }),
  },
  (t) => [
    index("idx_job_applications_status").on(t.status, t.updatedAt),
    index("idx_job_applications_company").on(t.company),
  ],
);

/* -------------------------------------------------------------------------- */
/* 6. Idempotent Ingest Runs                                                  */
/* -------------------------------------------------------------------------- */

export const ingestRuns = pgTable("ingest_runs", {
  idempotencyKey: text("idempotency_key").primaryKey(),
  kind: text("kind").$type<IngestRunKind>().notNull(),
  status: text("status").$type<IngestRunStatus>().notNull(),
  payloadSummaryJson: jsonb("payload_summary_json")
    .$type<Record<string, unknown>>()
    .notNull()
    .default({}),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* -------------------------------------------------------------------------- */
/* 7. Owner Study Progress (Algorithm / Kubernetes / AWS AI)                  */
/* -------------------------------------------------------------------------- */

export const studyProgress = pgTable(
  "study_progress",
  {
    id: serial("id").primaryKey(),
    domain: text("domain").$type<StudyDomain>().notNull(),
    slug: text("slug").notNull(),
    completed: boolean("completed").notNull().default(false),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("study_progress_domain_slug_uidx").on(table.domain, table.slug),
    index("study_progress_domain_idx").on(table.domain),
  ],
);

export type PostRecord = typeof posts.$inferSelect;
export type NewPostRecord = typeof posts.$inferInsert;
export type InterviewSetRecord = typeof interviewSets.$inferSelect;
export type InterviewQuestionRecord = typeof interviewQuestions.$inferSelect;
export type QuestionHistoryRecord = typeof questionHistory.$inferSelect;
export type JobApplicationRecord = typeof jobApplications.$inferSelect;
export type IngestRunRecord = typeof ingestRuns.$inferSelect;
export type StudyProgressRecord = typeof studyProgress.$inferSelect;
export type NewStudyProgressRecord = typeof studyProgress.$inferInsert;
