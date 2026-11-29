import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { savePolicyPage } from "@/app/actions";
import { ActionForm, Field, SelectField, TextField } from "@/components/forms";
import { Workspace } from "@/components/workspace";
import { db } from "@/db";
import { policyPage } from "@/db/schema";
import { requireStaff } from "@/lib/access";
import { policyCategories } from "@/lib/policies";
export default async function EditPolicy({ params }: { params: Promise<{ id: string }> }) {
  const actor = await requireStaff();
  const { id } = await params;
  const [page] = await db.select().from(policyPage).where(eq(policyPage.id, id));
  if (!page) notFound();
  return (
    <Workspace
      title="Edit policy page."
      intro="Only approved wording and supported company statements belong in a published policy."
      team
    >
      <Link href={`/policy-library/${page.slug}`} className="text-link">
        Preview this page
      </Link>
      <div className="form-page">
        <ActionForm action={savePolicyPage} label="Save policy page">
          <input type="hidden" name="policyId" value={id} />
          <Field name="title" label="Page title" defaultValue={page.title} maxLength={200} />
          <SelectField
            name="category"
            label="Policy category"
            options={policyCategories}
            defaultValue={page.category}
          />
          <Field
            name="version"
            label="Document version"
            defaultValue={page.version}
            maxLength={30}
          />
          <TextField
            name="summary"
            label="Page summary"
            defaultValue={page.summary}
            maxLength={600}
            rows={3}
          />
          <TextField
            name="body"
            label="Policy page content"
            defaultValue={page.body}
            maxLength={50000}
            rows={20}
          />
          <SelectField
            name="status"
            label="Publication status"
            options={actor.role === "admin" ? ["draft", "published", "archived"] : ["draft"]}
            defaultValue={page.status}
          />
          {actor.role === "admin" && (
            <label className="check-field">
              <input name="approved" type="checkbox" />
              <span>
                I have AMAFH approval to publish this wording. Any certification or accreditation
                statement has supporting evidence.
              </span>
            </label>
          )}
        </ActionForm>
      </div>
    </Workspace>
  );
}
