import { count, desc } from "drizzle-orm";
import { notFound } from "next/navigation";
import { retryEmail, setTeamRole } from "@/app/actions";
import { ActionForm, Field, SelectField } from "@/components/forms";
import { Workspace } from "@/components/workspace";
import { db } from "@/db";
import * as s from "@/db/schema";
import { requireStaff } from "@/lib/access";
export default async function Settings() {
  const actor = await requireStaff();
  if (actor.role !== "admin") notFound();
  const [users, applications, emails] = await Promise.all([
    db.select({ total: count() }).from(s.user),
    db.select({ total: count() }).from(s.application),
    db.select().from(s.outbox).orderBy(desc(s.outbox.createdAt)).limit(50),
  ]);
  return (
    <Workspace
      title="Portal administration."
      intro="Manage team access and check notification delivery."
      team
    >
      <div className="report-strip">
        <div>
          <strong>{users[0]?.total || 0}</strong>
          <span>Registered accounts</span>
        </div>
        <div>
          <strong>{applications[0]?.total || 0}</strong>
          <span>Total applications</span>
        </div>
      </div>
      <div className="dashboard-grid">
        <section>
          <h2>Team access</h2>
          <p className="lede">
            Ask the team member to register and verify their email, then assign access here.
          </p>
          <ActionForm action={setTeamRole} label="Update team access">
            <Field label="Verified team email" name="email" type="email" />
            <SelectField
              label="Team role"
              name="role"
              options={["candidate", "recruiter", "admin"]}
            />
          </ActionForm>
        </section>
        <aside>
          <h2>Delivery queue</h2>
          <p className="muted">
            Latest 50 messages. The email worker handles delivery and retries.
          </p>
          {emails.map((mail) => (
            <article className="application-row" key={mail.id}>
              <strong>{mail.subject}</strong>
              <p>{mail.recipient}</p>
              <p>
                {mail.status} / {mail.attempts} attempts
              </p>
              {mail.status === "failed" && (
                <ActionForm action={retryEmail} label="Retry email" quiet>
                  <input type="hidden" name="emailId" value={mail.id} />
                </ActionForm>
              )}
            </article>
          ))}
        </aside>
      </div>
    </Workspace>
  );
}
