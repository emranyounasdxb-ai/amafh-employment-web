import { desc } from "drizzle-orm";
import Link from "next/link";
import { Workspace } from "@/components/workspace";
import { db } from "@/db";
import { policyPage } from "@/db/schema";
import { requireStaff } from "@/lib/access";
export default async function Policies() {
  await requireStaff();
  const pages = await db.select().from(policyPage).orderBy(desc(policyPage.updatedAt));
  return (
    <Workspace
      title="Manage policy pages"
      intro="Write and review each page here. Drafts stay private until an administrator publishes them."
      team
    >
      <p className="notice">
        All reference headings are drafts. Certification pages need real, verifiable AMAFH evidence
        before publication.
      </p>
      <div className="record-list">
        {pages.map((p) => (
          <div className="record-row" key={p.id}>
            <div>
              <Link href={`/team/policies/${p.id}`}>
                <strong>{p.title}</strong>
              </Link>
              <span>{p.category}</span>
            </div>
            <span className="status">{p.status}</span>
          </div>
        ))}
      </div>
    </Workspace>
  );
}
