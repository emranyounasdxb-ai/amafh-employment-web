import { and, asc, count, desc, eq, gt, gte, like, or } from "drizzle-orm";
import { db } from "@/db";
import { company, job } from "@/db/schema";
export const emirates = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
] as const;
export const categories = [
  "Administration",
  "Construction",
  "Customer service",
  "Finance",
  "Hospitality",
  "Human resources",
  "Logistics",
  "Sales",
  "Security",
  "Technology",
  "Other",
] as const;
export const employmentTypes = [
  "FULL_TIME",
  "PART_TIME",
  "CONTRACTOR",
  "TEMPORARY",
  "INTERN",
] as const;
export const applicationStatuses = [
  "submitted",
  "reviewing",
  "shortlisted",
  "interview",
  "offered",
  "hired",
  "rejected",
  "withdrawn",
] as const;
export type Job = typeof job.$inferSelect;
export function activeJob(j: Pick<Job, "status" | "validThrough">, now = new Date()) {
  return j.status === "published" && j.validThrough > now;
}
export function publicCondition() {
  return and(
    eq(job.status, "published"),
    gt(job.validThrough, new Date()),
    eq(company.status, "approved"),
  );
}
export async function listJobs(
  filters: {
    q?: string;
    emirate?: string;
    category?: string;
    type?: string;
    workplace?: string;
    salary?: string;
    sort?: string;
    companyId?: string;
    page?: number;
  } = {},
) {
  const q = filters.q
    ?.trim()
    .slice(0, 100)
    .replace(/[\\%_]/g, "\\$&");
  const where = and(
    publicCondition(),
    q ? or(like(job.title, `%${q}%`), like(job.description, `%${q}%`)) : undefined,
    filters.emirate ? eq(job.emirate, filters.emirate) : undefined,
    filters.category ? eq(job.category, filters.category) : undefined,
    filters.type ? eq(job.employmentType, filters.type) : undefined,
    filters.workplace ? eq(job.workplace, filters.workplace) : undefined,
    filters.companyId ? eq(job.companyId, filters.companyId) : undefined,
    Number(filters.salary) > 0
      ? gte(job.salaryMin, Math.min(1000000, Number(filters.salary)))
      : undefined,
  );
  const page = Math.max(1, Math.min(Math.floor(filters.page || 1), 1000));
  const [rows, totals] = await Promise.all([
    db
      .select({ job, companyName: company.name })
      .from(job)
      .innerJoin(company, eq(job.companyId, company.id))
      .where(where)
      .orderBy(
        filters.sort === "salary"
          ? desc(job.salaryMax)
          : filters.sort === "closing"
            ? asc(job.validThrough)
            : desc(job.publishedAt),
      )
      .limit(12)
      .offset((page - 1) * 12),
    db
      .select({ total: count() })
      .from(job)
      .innerJoin(company, eq(job.companyId, company.id))
      .where(where),
  ]);
  return { rows, total: totals[0]?.total || 0, page };
}
export function salaryLabel(j: Pick<Job, "salaryMin" | "salaryMax">) {
  return j.salaryMin && j.salaryMax
    ? `AED ${j.salaryMin.toLocaleString("en-AE")} to ${j.salaryMax.toLocaleString("en-AE")} / month`
    : "Salary discussed during recruitment";
}
export function human(value: string) {
  return value.toLowerCase().replaceAll("_", " ");
}
