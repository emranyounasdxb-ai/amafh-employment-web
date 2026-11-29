import { and, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { applyToJob, toggleSavedJob } from "@/app/actions";
import { ActionForm, TextField } from "@/components/forms";
import { db } from "@/db";
import { company, job } from "@/db/schema";
import { currentUser } from "@/lib/access";
import { activeJob, human, salaryLabel } from "@/lib/catalogue";
import { jobSchema, serializeJsonLd } from "@/lib/seo";

const getJob = cache(async (slug: string) => {
  const [row] = await db
    .select({ job, companyName: company.name })
    .from(job)
    .innerJoin(company, eq(job.companyId, company.id))
    .where(and(eq(job.slug, slug), eq(company.status, "approved")));
  return row && ["published", "closed"].includes(row.job.status) ? row : null;
});
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const row = await getJob(slug);
  if (!row) return { title: "Vacancy unavailable", robots: { index: false } };
  return {
    title: `${row.job.title} in ${row.job.emirate}`,
    description: row.job.description.slice(0, 155),
    alternates: { canonical: `/jobs/${slug}` },
    ...(!activeJob(row.job) ? { robots: { index: false, follow: true } } : {}),
  };
}
export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await getJob(slug);
  if (!row) notFound();
  const { job: j, companyName } = row;
  const user = await currentUser();
  const active = activeJob(j);
  const schema = jobSchema(j, companyName);
  return (
    <article className="page container">
      {schema && (
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD escapes every less-than character before insertion.
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
        />
      )}
      <Link href="/jobs" className="text-link">
        Back to vacancies
      </Link>
      <header className="job-detail-head">
        <h1>{j.title}</h1>
        <p>{companyName}</p>
        <div className="detail-facts">
          <span>{j.emirate}</span>
          <span>{human(j.employmentType)}</span>
          <span>{j.workplace}</span>
        </div>
      </header>
      {!active && (
        <p className="notice">
          This vacancy is closed. It no longer accepts applications.{" "}
          <Link href="/jobs">Browse current jobs</Link>.
        </p>
      )}
      <div className="dashboard-grid">
        <div className="prose">
          <h2>About the role</h2>
          <p className="pre-wrap">{j.description}</p>
          <h2>Skills and experience</h2>
          <p className="pre-wrap">{j.requirements}</p>
          <dl>
            <dt>Experience</dt>
            <dd>{j.experienceYears} years minimum</dd>
            <dt>Salary</dt>
            <dd>{salaryLabel(j)}</dd>
            <dt>Closing date</dt>
            <dd>{j.validThrough.toLocaleDateString("en-AE", { timeZone: "Asia/Dubai" })}</dd>
          </dl>
        </div>
        <aside className="apply-panel">
          <h2>Apply for this job</h2>
          {active ? (
            user?.role === "candidate" ? (
              <>
                <ActionForm action={applyToJob} label="Apply for this role">
                  <input type="hidden" name="jobId" value={j.id} />
                  <p>
                    This application will use the CV and profile in your{" "}
                    <Link href="/dashboard">candidate dashboard</Link>.
                  </p>
                  <TextField
                    name="coverLetter"
                    label="A note to the recruitment team (optional)"
                    required={false}
                  />
                  <label className="check-field">
                    <input type="checkbox" name="consent" required />
                    <span>
                      I agree that AMAFH can review my profile and CV for this application.
                    </span>
                  </label>
                </ActionForm>
                <ActionForm action={toggleSavedJob} label="Save or unsave job" quiet>
                  <input type="hidden" name="jobId" value={j.id} />
                </ActionForm>
              </>
            ) : user ? (
              <p>Applications are available to candidate accounts.</p>
            ) : (
              <>
                <p>Sign in and complete your profile to send an application.</p>
                <Link href="/sign-in" className="button">
                  Sign in to apply
                </Link>
                <Link href="/register">Create a candidate account</Link>
              </>
            )
          ) : (
            <Link href="/jobs" className="button">
              Find jobs
            </Link>
          )}
        </aside>
      </div>
    </article>
  );
}
