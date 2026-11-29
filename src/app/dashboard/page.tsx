import { and, desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm, Field, SelectField, TextField } from "@/components/forms";
import { Empty, Workspace } from "@/components/workspace";
import { db } from "@/db";
import * as s from "@/db/schema";
import { isStaff, requireUser } from "@/lib/access";
import { categories, emirates } from "@/lib/catalogue";
import {
  markNotificationsRead,
  removeJobAlert,
  saveJobAlert,
  saveProfile,
  updateApplication,
} from "../actions";
export const metadata: Metadata = {
  title: "Candidate dashboard",
  robots: { index: false, follow: false },
};
export default async function Dashboard() {
  const user = await requireUser();
  if (isStaff(user.role)) redirect("/team");
  if (user.role === "employer") redirect("/employer");
  const [profiles, apps, saved, notifications, alerts] = await Promise.all([
    db.select().from(s.candidateProfile).where(eq(s.candidateProfile.userId, user.id)),
    db
      .select({ app: s.application, job: s.job })
      .from(s.application)
      .innerJoin(s.job, eq(s.application.jobId, s.job.id))
      .where(eq(s.application.candidateId, user.id))
      .orderBy(desc(s.application.createdAt)),
    db
      .select({ job: s.job })
      .from(s.savedJob)
      .innerJoin(s.job, eq(s.savedJob.jobId, s.job.id))
      .where(eq(s.savedJob.userId, user.id)),
    db
      .select()
      .from(s.notification)
      .where(eq(s.notification.userId, user.id))
      .orderBy(desc(s.notification.createdAt))
      .limit(30),
    db.select().from(s.jobAlert).where(eq(s.jobAlert.userId, user.id)),
  ]);
  const profile = profiles[0];
  return (
    <Workspace
      title={`Hello, ${user.name.split(" ")[0]}.`}
      intro="Update your CV, check applications and read recruitment updates here."
    >
      <div className="dashboard-grid">
        <section>
          <h2>Your applications</h2>
          {!apps.length && (
            <Empty title="No applications yet." href="/jobs" label="Browse current jobs">
              Apply from a job page. You can then follow the application here.
            </Empty>
          )}
          {apps.map(async ({ app, job }) => {
            const [events, interviews] = await Promise.all([
              db
                .select()
                .from(s.applicationEvent)
                .where(
                  and(
                    eq(s.applicationEvent.applicationId, app.id),
                    eq(s.applicationEvent.private, false),
                  ),
                )
                .orderBy(desc(s.applicationEvent.createdAt)),
              db
                .select()
                .from(s.interview)
                .where(eq(s.interview.applicationId, app.id))
                .orderBy(desc(s.interview.scheduledAt)),
            ]);
            return (
              <article className="application-row" key={app.id}>
                <div className="row-heading">
                  <h3>
                    <Link href={`/jobs/${job.slug}`}>{job.title}</Link>
                  </h3>
                  <span className="status">{app.status}</span>
                </div>
                <p>
                  {job.emirate} / Applied {app.createdAt.toLocaleDateString("en-AE")}
                </p>
                <details>
                  <summary>Application timeline</summary>
                  <ol className="timeline">
                    {events.map((e) => (
                      <li key={e.id}>
                        <time>
                          {e.createdAt.toLocaleString("en-AE", { timeZone: "Asia/Dubai" })} GST
                        </time>
                        <p>{e.message}</p>
                      </li>
                    ))}
                  </ol>
                </details>
                {interviews.map((i) => (
                  <p key={i.id} className="notice">
                    Interview: {i.scheduledAt.toLocaleString("en-AE", { timeZone: "Asia/Dubai" })}{" "}
                    GST. {i.location}
                  </p>
                ))}
                {!["withdrawn", "hired", "rejected"].includes(app.status) && (
                  <ActionForm action={updateApplication} label="Withdraw application" quiet>
                    <input type="hidden" name="applicationId" value={app.id} />
                    <input type="hidden" name="status" value="withdrawn" />
                  </ActionForm>
                )}
              </article>
            );
          })}
          <h2>Saved jobs</h2>
          {saved.length ? (
            saved.map(({ job }) => (
              <p className="list-line" key={job.id}>
                <Link href={`/jobs/${job.slug}`}>{job.title}</Link>
                <span>{job.emirate}</span>
              </p>
            ))
          ) : (
            <Empty title="No saved jobs.">
              Save a job from its vacancy page to find it here later.
            </Empty>
          )}
          <h2>Recruitment updates</h2>
          {notifications.length ? (
            <>
              <ul className="notification-list">
                {notifications.map((n) => (
                  <li key={n.id}>
                    <strong>
                      {n.title}
                      {!n.readAt ? " (new)" : ""}
                    </strong>
                    <p>{n.body}</p>
                  </li>
                ))}
              </ul>
              <ActionForm action={markNotificationsRead} label="Mark updates as read" quiet />
            </>
          ) : (
            <p className="muted">Updates will appear as your applications progress.</p>
          )}
        </section>
        <aside>
          <h2>Your candidate profile</h2>
          <ActionForm action={saveProfile} label="Save profile">
            <Field
              label="Phone number"
              name="phone"
              type="tel"
              autoComplete="tel"
              defaultValue={profile?.phone}
              maxLength={40}
            />
            <SelectField
              label="Preferred emirate"
              name="emirate"
              options={emirates}
              defaultValue={profile?.emirate}
            />
            <Field
              label="Professional headline"
              name="headline"
              defaultValue={profile?.headline}
              maxLength={160}
            />
            <TextField
              label="About your experience"
              name="summary"
              defaultValue={profile?.summary}
            />
            <Field
              label="Skills, separated by commas"
              name="skills"
              defaultValue={profile?.skills}
              maxLength={1000}
            />
            <Field
              label="Years of experience"
              name="experienceYears"
              type="number"
              min={0}
              max={60}
              defaultValue={profile?.experienceYears || 0}
            />
            <label className="field">
              CV document
              <input type="file" name="cv" accept=".pdf,.docx" />
              <small>PDF or DOCX, up to 8 MB. Your CV is private.</small>
            </label>
            {profile?.cvFileId && (
              <Link href={`/api/files/${profile.cvFileId}`}>Download current CV</Link>
            )}
            <p className="muted small">
              Applications keep the CV and profile you sent at the time you applied.
            </p>
          </ActionForm>
          <h2>Email me new jobs</h2>
          <p className="muted">
            Create up to five daily job alerts. Remove an alert whenever you want.
          </p>
          {alerts.map((alert) => (
            <div className="application-row" key={alert.id}>
              <p>
                {alert.keyword || "All roles"} / {alert.emirate || "All UAE locations"} /{" "}
                {alert.category || "All categories"}
              </p>
              <ActionForm action={removeJobAlert} label="Remove alert" quiet>
                <input type="hidden" name="alertId" value={alert.id} />
              </ActionForm>
            </div>
          ))}
          <ActionForm action={saveJobAlert} label="Email me matching jobs">
            <Field
              name="keyword"
              label="Role keyword (optional)"
              required={false}
              maxLength={100}
            />
            <SelectField
              name="emirate"
              label="Alert location (optional)"
              required={false}
              options={emirates}
            />
            <SelectField
              name="category"
              label="Alert category (optional)"
              required={false}
              options={categories}
            />
          </ActionForm>
        </aside>
      </div>
    </Workspace>
  );
}
