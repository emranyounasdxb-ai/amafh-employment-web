import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { ActionForm, Field, SelectField, TextField } from "@/components/forms";
import { Empty, Workspace } from "@/components/workspace";
import { db } from "@/db";
import * as s from "@/db/schema";
import { requireUser } from "@/lib/access";
import { categories, emirates } from "@/lib/catalogue";
import { registerCompany, submitHiringRequest } from "../actions";
export const metadata: Metadata = {
  title: "Employer workspace",
  robots: { index: false, follow: false },
};
export default async function Employer() {
  const user = await requireUser();
  const [company] = await db.select().from(s.company).where(eq(s.company.ownerId, user.id));
  const requests = company
    ? await db
        .select()
        .from(s.hiringRequest)
        .where(eq(s.hiringRequest.companyId, company.id))
        .orderBy(desc(s.hiringRequest.createdAt))
    : [];
  return (
    <Workspace
      title="Your company’s hiring requests."
      image="employer"
      intro="Send role requirements and check their progress. AMAFH prepares the vacancies and reviews applications."
    >
      {!company ? (
        <div className="dashboard-grid">
          <section>
            <h2>Register your company</h2>
            <p className="lede">Employer accounts are free at launch and reviewed by AMAFH.</p>
            <ActionForm action={registerCompany} label="Request company approval">
              <Field label="Company name" name="name" maxLength={180} />
              <Field
                label="Business phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
              />
              <Field label="Industry" name="industry" maxLength={100} />
              <SelectField label="Emirate" name="emirate" options={emirates} />
              <Field
                label="Company website (optional)"
                name="website"
                type="url"
                required={false}
                maxLength={500}
              />
              <TextField label="Tell us about your business" name="description" />
            </ActionForm>
          </section>
          <aside className="editorial-note">
            <h2>
              What happens
              <br />
              after approval?
            </h2>
            <p>
              Use this account to send a hiring request. Include the duties, location and number of
              people you need. AMAFH checks the brief before preparing a vacancy.
            </p>
          </aside>
        </div>
      ) : (
        <>
          <div className="notice">
            <strong>{company.name}</strong>
            <p>Company registration: {company.status}</p>
            {company.reviewNote && <p>{company.reviewNote}</p>}
          </div>
          <div className="dashboard-grid">
            <section>
              <h2>Your hiring requests</h2>
              {requests.length ? (
                requests.map((r) => (
                  <article className="application-row" key={r.id}>
                    <div className="row-heading">
                      <h3>{r.title}</h3>
                      <span className="status">{r.status}</span>
                    </div>
                    <p>
                      {r.emirate} / {r.headcount} positions
                    </p>
                    <p className="pre-wrap">{r.description}</p>
                  </article>
                ))
              ) : (
                <Empty title="No hiring requests yet.">
                  Send a role requirement after your company account is approved.
                </Empty>
              )}
            </section>
            <aside>
              <h2>Request staff</h2>
              {company.status === "approved" && user.role === "employer" ? (
                <ActionForm action={submitHiringRequest} label="Send hiring requirement">
                  <Field name="title" label="Role title" maxLength={150} />
                  <SelectField name="emirate" label="Job location" options={emirates} />
                  <SelectField name="category" label="Job category" options={categories} />
                  <Field
                    name="headcount"
                    label="Number of positions"
                    type="number"
                    min={1}
                    max={10000}
                    defaultValue={1}
                  />
                  <TextField
                    name="description"
                    label="Responsibilities, requirements and salary details"
                    maxLength={10000}
                  />
                </ActionForm>
              ) : (
                <p className="notice">
                  Your account needs AMAFH approval before you can send hiring requirements.
                </p>
              )}
            </aside>
          </div>
        </>
      )}
    </Workspace>
  );
}
