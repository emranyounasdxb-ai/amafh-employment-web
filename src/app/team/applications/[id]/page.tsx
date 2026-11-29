import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { addNote, scheduleInterview, updateApplication } from "@/app/actions";
import { ActionForm, Field, SelectField, TextField } from "@/components/forms";
import { Workspace } from "@/components/workspace";
import { db } from "@/db";
import * as s from "@/db/schema";
import { requireStaff } from "@/lib/access";
import { applicationStatuses } from "@/lib/catalogue";
export default async function Application({ params }: { params: Promise<{ id: string }> }) {
  await requireStaff();
  const { id } = await params;
  const [row] = await db
    .select({ app: s.application, job: s.job, user: s.user })
    .from(s.application)
    .innerJoin(s.job, eq(s.application.jobId, s.job.id))
    .innerJoin(s.user, eq(s.application.candidateId, s.user.id))
    .where(eq(s.application.id, id));
  if (!row) notFound();
  const { app, job, user } = row;
  const events = await db
    .select()
    .from(s.applicationEvent)
    .where(eq(s.applicationEvent.applicationId, id))
    .orderBy(desc(s.applicationEvent.createdAt));
  const snap = app.profileSnapshot;
  return (
    <Workspace title={user.name} intro={`Application for ${job.title}`} team>
      <div className="dashboard-grid">
        <section className="prose">
          <span className="status">{app.status}</span>
          <h2>Application profile</h2>
          <dl>
            {["headline", "phone", "emirate", "skills", "experienceYears", "summary"].map((key) => (
              <div key={key}>
                <dt>{key.replace("experienceYears", "Years of experience")}</dt>
                <dd className="pre-wrap">{String(snap[key] || "Not provided")}</dd>
              </div>
            ))}
          </dl>
          <p>
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </p>
          <Link className="button quiet" href={`/api/files/${app.cvFileId}`}>
            Download application CV
          </Link>
          <h2>Candidate note</h2>
          <p className="pre-wrap">{app.coverLetter || "No additional note."}</p>
          <h2>Recruitment timeline</h2>
          <ol className="timeline">
            {events.map((e) => (
              <li key={e.id}>
                <time>{e.createdAt.toLocaleString("en-AE", { timeZone: "Asia/Dubai" })} GST</time>
                <strong>{e.private ? "Private team note" : e.status}</strong>
                <p className="pre-wrap">{e.message}</p>
              </li>
            ))}
          </ol>
        </section>
        <aside>
          <h2>Update progress</h2>
          <ActionForm action={updateApplication} label="Save application status">
            <input type="hidden" name="applicationId" value={id} />
            <SelectField
              name="status"
              label="Application stage"
              options={applicationStatuses}
              defaultValue={app.status}
            />
            <TextField name="message" label="Update visible to candidate" required={false} />
          </ActionForm>
          <h2>Private team note</h2>
          <ActionForm action={addNote} label="Save private note" quiet>
            <input type="hidden" name="applicationId" value={id} />
            <TextField name="message" label="Recruitment note" />
          </ActionForm>
          <h2>Arrange an interview</h2>
          <ActionForm action={scheduleInterview} label="Schedule interview" quiet>
            <input type="hidden" name="applicationId" value={id} />
            <Field name="scheduledAt" label="Interview date and time (UAE)" type="datetime-local" />
            <p className="small muted">
              Choose the time in the UAE. The candidate will see it in Gulf Standard Time.
            </p>
            <Field name="location" label="Location or meeting address" maxLength={500} />
          </ActionForm>
        </aside>
      </div>
    </Workspace>
  );
}
