import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { editJob } from "@/app/actions";
import { ActionForm, Field, SelectField, TextField } from "@/components/forms";
import { Workspace } from "@/components/workspace";
import { db } from "@/db";
import { company, job } from "@/db/schema";
import { requireStaff } from "@/lib/access";
import { categories, emirates, employmentTypes } from "@/lib/catalogue";
export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  await requireStaff();
  const { id } = await params;
  const [j] = await db.select().from(job).where(eq(job.id, id));
  if (!j) notFound();
  const companies = await db.select().from(company).where(eq(company.status, "approved"));
  return (
    <Workspace
      title="Edit vacancy"
      intro="Saving edits returns a vacancy to draft. An administrator reviews publication again."
      team
    >
      <div className="form-page">
        <ActionForm action={editJob} label="Save updated draft">
          <input name="jobId" type="hidden" value={id} />
          <SelectField
            name="companyId"
            label="Hiring organisation"
            options={companies.map((c) => ({ value: c.id, label: c.name }))}
            defaultValue={j.companyId}
          />
          <Field name="title" label="Job title" defaultValue={j.title} maxLength={150} />
          <div className="field-grid">
            <SelectField
              name="emirate"
              label="Job location"
              options={emirates}
              defaultValue={j.emirate}
            />
            <SelectField
              name="category"
              label="Category"
              options={categories}
              defaultValue={j.category}
            />
            <SelectField
              name="employmentType"
              label="Employment type"
              options={employmentTypes}
              defaultValue={j.employmentType}
            />
            <SelectField
              name="workplace"
              label="Workplace"
              options={["On site", "Hybrid"]}
              defaultValue={j.workplace}
            />
          </div>
          <TextField
            name="description"
            label="Role and responsibilities"
            defaultValue={j.description}
            maxLength={15000}
            rows={8}
          />
          <TextField
            name="requirements"
            label="Required skills and qualifications"
            defaultValue={j.requirements}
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
              defaultValue={j.salaryMin || 0}
            />
            <Field
              name="salaryMax"
              label="Maximum monthly salary (AED)"
              type="number"
              min={0}
              max={1000000}
              defaultValue={j.salaryMax || 0}
            />
            <Field
              name="experienceYears"
              label="Minimum years of experience"
              type="number"
              min={0}
              max={60}
              defaultValue={j.experienceYears}
            />
            <Field
              name="validThrough"
              label="Closing date"
              type="date"
              defaultValue={j.validThrough.toISOString().slice(0, 10)}
            />
          </div>
        </ActionForm>
      </div>
    </Workspace>
  );
}
