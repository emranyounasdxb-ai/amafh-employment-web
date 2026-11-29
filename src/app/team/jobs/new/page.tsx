import { eq } from "drizzle-orm";
import { createJob } from "@/app/actions";
import { ActionForm, Field, SelectField, TextField } from "@/components/forms";
import { Workspace } from "@/components/workspace";
import { db } from "@/db";
import { company, hiringRequest } from "@/db/schema";
import { requireStaff } from "@/lib/access";
import { categories, emirates, employmentTypes } from "@/lib/catalogue";
export default async function NewJob({
  searchParams,
}: {
  searchParams: Promise<{ request?: string }>;
}) {
  await requireStaff();
  const { request: id } = await searchParams;
  const companies = await db.select().from(company).where(eq(company.status, "approved"));
  const [request] = id ? await db.select().from(hiringRequest).where(eq(hiringRequest.id, id)) : [];
  return (
    <Workspace
      title="Prepare a vacancy."
      intro="Use confirmed hiring details. Save a draft for publication review."
      team
    >
      <div className="form-page">
        <ActionForm action={createJob} label="Save vacancy draft">
          {request && <input type="hidden" name="hiringRequestId" value={request.id} />}
          <SelectField
            name="companyId"
            label="Hiring organisation"
            options={companies.map((c) => ({ value: c.id, label: c.name }))}
            defaultValue={request?.companyId}
          />
          <Field name="title" label="Job title" defaultValue={request?.title} maxLength={150} />
          <div className="field-grid">
            <SelectField
              name="emirate"
              label="Job location"
              options={emirates}
              defaultValue={request?.emirate}
            />
            <SelectField
              name="category"
              label="Category"
              options={categories}
              defaultValue={request?.category}
            />
            <SelectField name="employmentType" label="Employment type" options={employmentTypes} />
            <SelectField name="workplace" label="Workplace" options={["On site", "Hybrid"]} />
          </div>
          <TextField
            name="description"
            label="Role and responsibilities"
            defaultValue={request?.description}
            maxLength={15000}
            rows={8}
          />
          <TextField
            name="requirements"
            label="Required skills and qualifications"
            maxLength={10000}
            rows={6}
          />
          <div className="field-grid">
            <Field
              name="salaryMin"
              label="Minimum monthly salary (AED)"
              type="number"
              min={0}
              max={1000000}
              defaultValue={0}
            />
            <Field
              name="salaryMax"
              label="Maximum monthly salary (AED)"
              type="number"
              min={0}
              max={1000000}
              defaultValue={0}
            />
            <Field
              name="experienceYears"
              label="Minimum years of experience"
              type="number"
              min={0}
              max={60}
              defaultValue={0}
            />
            <Field name="validThrough" label="Closing date" type="date" />
          </div>
          <p className="muted">
            Keep both salary fields at zero if the hiring organisation has not provided a range.
          </p>
        </ActionForm>
      </div>
    </Workspace>
  );
}
