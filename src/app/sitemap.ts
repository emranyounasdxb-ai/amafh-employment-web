import { eq } from "drizzle-orm";
import type { MetadataRoute } from "next";
import { db } from "@/db";
import { company, job, policyPage } from "@/db/schema";
import { publicCondition } from "@/lib/catalogue";
import { industries, services } from "@/lib/content";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = process.env.APP_URL || "http://localhost:3000";
  const rows = await db
    .select({ slug: job.slug, updatedAt: job.updatedAt })
    .from(job)
    .innerJoin(company, eq(job.companyId, company.id))
    .where(publicCondition());
  const policies = await db.select().from(policyPage).where(eq(policyPage.status, "published"));
  return [
    ...[
      "",
      "/jobs",
      "/services",
      "/industries",
      "/about",
      "/employers",
      "/contact",
      "/faq",
      "/privacy",
      "/terms",
      "/cookies-policy",
      "/policy-library",
      ...services.map((s) => `/services/${s.slug}`),
      ...industries.map((i) => `/industries/${i.slug}`),
    ].map((p) => ({ url: `${origin}${p}` })),
    ...rows.map((j) => ({ url: `${origin}/jobs/${j.slug}`, lastModified: j.updatedAt })),
    ...policies.map((p) => ({
      url: `${origin}/policy-library/${p.slug}`,
      lastModified: p.updatedAt,
    })),
  ];
}
