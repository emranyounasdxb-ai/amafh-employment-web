import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { ActionForm, SelectField, TextField } from "@/components/forms";
import { Empty, Workspace } from "@/components/workspace";
import { db } from "@/db";
import * as s from "@/db/schema";
import { requireStaff } from "@/lib/access";
import { changeJobState, reviewCompany } from "../actions";
export default async function Team() {
  const actor = await requireStaff();
  const [companies, jobs, requests, apps, audit] = await Promise.all([
    db
      .select({ company: s.company, email: s.user.email })
      .from(s.company)
      .innerJoin(s.user, eq(s.company.ownerId, s.user.id))
      .orderBy(desc(s.company.createdAt))
      .limit(100),
    db.select().from(s.job).orderBy(desc(s.job.createdAt)).limit(100),
    db
      .select({ request: s.hiringRequest, company: s.company.name })
      .from(s.hiringRequest)
      .innerJoin(s.company, eq(s.hiringRequest.companyId, s.company.id))
      .orderBy(desc(s.hiringRequest.createdAt))
      .limit(100),
    db
      .select({ app: s.application, job: s.job.title, candidate: s.user.name })
      .from(s.application)
      .innerJoin(s.job, eq(s.application.jobId, s.job.id))
      .innerJoin(s.user, eq(s.application.candidateId, s.user.id))
      .orderBy(desc(s.application.createdAt))
      .limit(100),
    db.select().from(s.audit).orderBy(desc(s.audit.createdAt)).limit(20),
  ]);
  return (
    <Workspace
      title="Recruitment overview"
      intro="Check new applications, review company accounts and manage vacancies."
      team
    >
      <section className="desk-section">
        <div className="section-head">
          <h2>Applications</h2>
          <span className="muted">Latest 100</span>
        </div>
        {apps.length ? (
          <div className="record-list">
            {apps.map(({ app, job, candidate }) => (
              <Link href={`/team/applications/${app.id}`} className="record-row" key={app.id}>
                <div>
                  <strong>{candidate}</strong>
                  <span>{job}</span>
                </div>
                <span className="status">{app.status}</span>
              </Link>
            ))}
          </div>
        ) : (
          <Empty title="No applications yet.">
            Candidate applications will appear when a published vacancy receives interest.
          </Empty>
        )}
      </section>
      <section className="desk-section">
        <div className="section-head">
          <h2>Vacancies</h2>
          <Link href="/team/jobs/new" className="button quiet">
            Create vacancy
          </Link>
        </div>
        {jobs.length ? (
          jobs.map((j) => (
            <article className="application-row" key={j.id}>
              <div className="row-heading">
                <h3>
                  <Link href={`/team/jobs/${j.id}/edit`}>{j.title}</Link>
                </h3>
                <span className="status">{j.status}</span>
              </div>
              <p>
                {j.emirate} / Closes {j.validThrough.toLocaleDateString("en-AE")}
              </p>
              {["published", "closed"].includes(j.status) && (
                <Link href={`/jobs/${j.slug}`}>View public page</Link>
              )}
              <ActionForm action={changeJobState} label="Update vacancy" quiet>
                <input type="hidden" name="jobId" value={j.id} />
                <SelectField
                  name="status"
                  label="Publication action"
                  options={[
                    ...(j.status === "draft"
                      ? [{ value: "pending", label: "Send for approval" }]
                      : []),
                    ...(actor.role === "admin"
                      ? [{ value: "published", label: "Publish after review" }]
                      : []),
                    { value: "closed", label: "Close vacancy" },
                  ]}
                />
              </ActionForm>
            </article>
          ))
        ) : (
          <Empty title="No vacancies yet.">
            Draft a vacancy, review the details and publish it when the company is approved.
          </Empty>
        )}
      </section>
      <div className="dashboard-grid">
        <section className="desk-section">
          <h2>Employer approvals</h2>
          {companies.map(({ company: c, email }) => (
            <details className="review-item" key={c.id}>
              <summary>
                {c.name} <span className="status">{c.status}</span>
              </summary>
              <p>
                {email} / {c.phone}
              </p>
              <p>
                {c.industry}, {c.emirate}
              </p>
              <p>{c.description}</p>
              {c.website && (
                <a href={c.website} target="_blank" rel="noreferrer">
                  Company website
                </a>
              )}
              {actor.role === "admin" && c.ownerId !== actor.id && (
                <ActionForm action={reviewCompany} label="Save company review">
                  <input type="hidden" name="companyId" value={c.id} />
                  <SelectField
                    name="status"
                    label="Review decision"
                    options={["approved", "rejected"]}
                  />
                  <TextField
                    name="note"
                    label="Message to company"
                    required={false}
                    maxLength={2000}
                    rows={2}
                  />
                </ActionForm>
              )}
            </details>
          ))}
        </section>
        <section className="desk-section">
          <h2>Hiring requirements</h2>
          {requests.length ? (
            requests.map(({ request: r, company }) => (
              <article className="application-row" key={r.id}>
                <h3>{r.title}</h3>
                <p>
                  {company} / {r.emirate} / {r.headcount} positions
                </p>
                <p className="pre-wrap">{r.description}</p>
                <span className="status">{r.status}</span>
                <Link href={`/team/jobs/new?request=${r.id}`} className="text-link">
                  Prepare vacancy
                </Link>
              </article>
            ))
          ) : (
            <Empty title="No hiring requests yet.">
              Requests from approved employer accounts will appear here.
            </Empty>
          )}
        </section>
      </div>
      {actor.role === "admin" && (
        <section className="desk-section">
          <h2>Recent audit activity</h2>
          <ul className="audit-list">
            {audit.map((a) => (
              <li key={a.id}>
                <time>{a.createdAt.toLocaleString("en-AE", { timeZone: "Asia/Dubai" })}</time>
                <strong>{a.action}</strong>
                <span>{a.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Workspace>
  );
}
