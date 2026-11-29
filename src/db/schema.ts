import {
  bigint,
  boolean,
  datetime,
  index,
  int,
  json,
  mysqlTable,
  text,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";

export const policyPage = mysqlTable("policy_page", {
  id: varchar("id", { length: 36 }).primaryKey(),
  slug: varchar("slug", { length: 190 }).notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  summary: varchar("summary", { length: 600 }).notNull(),
  body: text("body").notNull(),
  version: varchar("version", { length: 30 }).notNull().default("Draft 1"),
  status: varchar("status", { length: 20 }).notNull().default("draft"),
  approvedAt: datetime("approved_at", { fsp: 3 }),
  updatedAt: datetime("updated_at", { fsp: 3 })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdateFn(() => new Date()),
});

export const jobAlert = mysqlTable("job_alert", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: varchar("user_id", { length: 36 })
    .notNull()
    .references(() => user.id),
  keyword: varchar("keyword", { length: 100 }).notNull().default(""),
  emirate: varchar("emirate", { length: 50 }).notNull().default(""),
  category: varchar("category", { length: 80 }).notNull().default(""),
  lastCheckedAt: datetime("last_checked_at", { fsp: 3 })
    .notNull()
    .$defaultFn(() => new Date()),
  enabled: boolean("enabled").notNull().default(true),
});

const id = () => varchar("id", { length: 36 }).primaryKey();
const created = () =>
  datetime("created_at", { mode: "date", fsp: 3 })
    .notNull()
    .$defaultFn(() => new Date());
const updated = () =>
  datetime("updated_at", { mode: "date", fsp: 3 })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdateFn(() => new Date());
export const user = mysqlTable("user", {
  id: id(),
  name: varchar("name", { length: 150 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: varchar("role", { length: 20 }).notNull().default("candidate"),
  createdAt: created(),
  updatedAt: updated(),
});
export const session = mysqlTable(
  "session",
  {
    id: id(),
    token: varchar("token", { length: 255 }).notNull().unique(),
    expiresAt: datetime("expires_at", { fsp: 3 }).notNull(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: created(),
    updatedAt: updated(),
  },
  (t) => [index("session_user_idx").on(t.userId)],
);
export const account = mysqlTable(
  "account",
  {
    id: id(),
    accountId: varchar("account_id", { length: 255 }).notNull(),
    providerId: varchar("provider_id", { length: 100 }).notNull(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: datetime("access_token_expires_at", { fsp: 3 }),
    refreshTokenExpiresAt: datetime("refresh_token_expires_at", { fsp: 3 }),
    scope: text("scope"),
    password: text("password"),
    createdAt: created(),
    updatedAt: updated(),
  },
  (t) => [index("account_user_idx").on(t.userId)],
);
export const verification = mysqlTable(
  "verification",
  {
    id: id(),
    identifier: varchar("identifier", { length: 255 }).notNull(),
    value: text("value").notNull(),
    expiresAt: datetime("expires_at", { fsp: 3 }).notNull(),
    createdAt: created(),
    updatedAt: updated(),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);
export const rateLimit = mysqlTable("rate_limit", {
  id: varchar("id", { length: 255 }).primaryKey(),
  key: varchar("key", { length: 255 }).notNull().unique(),
  count: int("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});
export const company = mysqlTable("company", {
  id: id(),
  ownerId: varchar("owner_id", { length: 36 })
    .notNull()
    .unique()
    .references(() => user.id),
  name: varchar("name", { length: 180 }).notNull(),
  website: varchar("website", { length: 500 }),
  phone: varchar("phone", { length: 40 }).notNull(),
  industry: varchar("industry", { length: 100 }).notNull(),
  emirate: varchar("emirate", { length: 50 }).notNull(),
  description: text("description").notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  reviewNote: text("review_note"),
  createdAt: created(),
  updatedAt: updated(),
});
export const privateFile = mysqlTable("private_file", {
  id: id(),
  ownerId: varchar("owner_id", { length: 36 })
    .notNull()
    .references(() => user.id),
  storageName: varchar("storage_name", { length: 80 }).notNull().unique(),
  originalName: varchar("original_name", { length: 200 }).notNull(),
  mime: varchar("mime", { length: 100 }).notNull(),
  size: int("size").notNull(),
  sha256: varchar("sha256", { length: 64 }).notNull(),
  scanStatus: varchar("scan_status", { length: 20 }).notNull(),
  createdAt: created(),
});
export const candidateProfile = mysqlTable("candidate_profile", {
  userId: varchar("user_id", { length: 36 })
    .primaryKey()
    .references(() => user.id),
  phone: varchar("phone", { length: 40 }).notNull(),
  emirate: varchar("emirate", { length: 50 }).notNull(),
  headline: varchar("headline", { length: 160 }).notNull(),
  summary: text("summary").notNull(),
  skills: varchar("skills", { length: 1000 }).notNull(),
  experienceYears: int("experience_years").notNull().default(0),
  cvFileId: varchar("cv_file_id", { length: 36 }).references(() => privateFile.id),
  updatedAt: updated(),
});
export const hiringRequest = mysqlTable("hiring_request", {
  id: id(),
  companyId: varchar("company_id", { length: 36 })
    .notNull()
    .references(() => company.id),
  title: varchar("title", { length: 150 }).notNull(),
  emirate: varchar("emirate", { length: 50 }).notNull(),
  category: varchar("category", { length: 80 }).notNull(),
  headcount: int("headcount").notNull(),
  description: text("description").notNull(),
  status: varchar("status", { length: 30 }).notNull().default("submitted"),
  createdAt: created(),
  updatedAt: updated(),
});
export const job = mysqlTable(
  "job",
  {
    id: id(),
    companyId: varchar("company_id", { length: 36 })
      .notNull()
      .references(() => company.id),
    hiringRequestId: varchar("hiring_request_id", { length: 36 }).references(
      () => hiringRequest.id,
    ),
    title: varchar("title", { length: 150 }).notNull(),
    slug: varchar("slug", { length: 190 }).notNull().unique(),
    description: text("description").notNull(),
    requirements: text("requirements").notNull(),
    category: varchar("category", { length: 80 }).notNull(),
    emirate: varchar("emirate", { length: 50 }).notNull(),
    employmentType: varchar("employment_type", { length: 30 }).notNull(),
    workplace: varchar("workplace", { length: 30 }).notNull(),
    salaryMin: int("salary_min"),
    salaryMax: int("salary_max"),
    experienceYears: int("experience_years").notNull().default(0),
    status: varchar("status", { length: 20 }).notNull().default("draft"),
    publishedAt: datetime("published_at", { fsp: 3 }),
    validThrough: datetime("valid_through", { fsp: 3 }).notNull(),
    createdBy: varchar("created_by", { length: 36 })
      .notNull()
      .references(() => user.id),
    createdAt: created(),
    updatedAt: updated(),
  },
  (t) => [
    index("job_public_idx").on(t.status, t.validThrough),
    index("job_company_idx").on(t.companyId),
  ],
);
export const application = mysqlTable(
  "application",
  {
    id: id(),
    jobId: varchar("job_id", { length: 36 })
      .notNull()
      .references(() => job.id),
    candidateId: varchar("candidate_id", { length: 36 })
      .notNull()
      .references(() => user.id),
    cvFileId: varchar("cv_file_id", { length: 36 })
      .notNull()
      .references(() => privateFile.id),
    profileSnapshot: json("profile_snapshot").$type<Record<string, unknown>>().notNull(),
    coverLetter: text("cover_letter").notNull(),
    status: varchar("status", { length: 30 }).notNull().default("submitted"),
    sharedWithEmployer: boolean("shared_with_employer").notNull().default(false),
    createdAt: created(),
    updatedAt: updated(),
  },
  (t) => [
    uniqueIndex("one_application_per_job").on(t.jobId, t.candidateId),
    index("application_candidate_idx").on(t.candidateId),
  ],
);
export const applicationEvent = mysqlTable("application_event", {
  id: id(),
  applicationId: varchar("application_id", { length: 36 })
    .notNull()
    .references(() => application.id),
  actorId: varchar("actor_id", { length: 36 })
    .notNull()
    .references(() => user.id),
  status: varchar("status", { length: 30 }).notNull(),
  message: text("message").notNull(),
  private: boolean("private").notNull().default(false),
  createdAt: created(),
});
export const interview = mysqlTable("interview", {
  id: id(),
  applicationId: varchar("application_id", { length: 36 })
    .notNull()
    .references(() => application.id),
  scheduledAt: datetime("scheduled_at", { fsp: 3 }).notNull(),
  location: varchar("location", { length: 500 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("scheduled"),
  createdAt: created(),
});
export const savedJob = mysqlTable(
  "saved_job",
  {
    id: id(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => user.id),
    jobId: varchar("job_id", { length: 36 })
      .notNull()
      .references(() => job.id),
    createdAt: created(),
  },
  (t) => [uniqueIndex("saved_job_unique").on(t.userId, t.jobId)],
);
export const notification = mysqlTable("notification", {
  id: id(),
  userId: varchar("user_id", { length: 36 })
    .notNull()
    .references(() => user.id),
  title: varchar("title", { length: 180 }).notNull(),
  body: text("body").notNull(),
  href: varchar("href", { length: 500 }).notNull(),
  readAt: datetime("read_at", { fsp: 3 }),
  createdAt: created(),
});
export const outbox = mysqlTable("outbox", {
  id: id(),
  recipient: varchar("recipient", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 180 }).notNull(),
  body: text("body").notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  attempts: int("attempts").notNull().default(0),
  nextAttemptAt: datetime("next_attempt_at", { fsp: 3 })
    .notNull()
    .$defaultFn(() => new Date()),
  lockToken: varchar("lock_token", { length: 36 }),
  lockedUntil: datetime("locked_until", { fsp: 3 }),
  createdAt: created(),
});
export const audit = mysqlTable("audit", {
  id: id(),
  actorId: varchar("actor_id", { length: 36 })
    .notNull()
    .references(() => user.id),
  action: varchar("action", { length: 80 }).notNull(),
  entityId: varchar("entity_id", { length: 36 }).notNull(),
  detail: text("detail").notNull(),
  createdAt: created(),
});
