import { eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { policyPage } from "@/db/schema";
import { currentUser, isStaff } from "@/lib/access";
import { policyCategories } from "@/lib/policies";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Policy Library",
  description: "Read AMAFH’s published policies and company information, organised by topic.",
  alternates: { canonical: "/policy-library" },
};
export default async function PolicyLibrary() {
  const user = await currentUser();
  const preview = isStaff(user?.role);
  const pages = await db
    .select()
    .from(policyPage)
    .where(preview ? undefined : eq(policyPage.status, "published"));
  return (
    <div className="page container">
      <div className="policy-intro">
        <h1>Policy library</h1>
        <p>Open a section to find published AMAFH policies and company information.</p>
      </div>
      {preview && (
        <p className="notice">
          Team preview: draft pages are visible to you. Public visitors only see approved, published
          pages. <Link href="/team/policies">Manage policy pages</Link>.
        </p>
      )}
      <div className="policy-accordions">
        {policyCategories.map((category) => (
          <details key={category}>
            <summary>
              <h2>{category}</h2>
              <span aria-hidden="true" className="accordion-symbol" />
            </summary>
            <div className="policy-grid">
              {pages
                .filter((p) => p.category === category)
                .map((p) => (
                  <article key={p.id}>
                    <h3>{p.title}</h3>
                    {p.status !== "published" && <span className="status">Draft</span>}
                    <p>
                      {p.status === "published" ? p.summary : "Draft page awaiting AMAFH review."}
                    </p>
                    <Link href={`/policy-library/${p.slug}`} className="text-link">
                      {p.status === "published" ? "Read policy" : "Preview draft"}
                    </Link>
                  </article>
                ))}
              {!pages.some((p) => p.category === category) && (
                <p className="policy-empty">
                  Pages in this section are being prepared. Approved policies will appear here when
                  published.
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
