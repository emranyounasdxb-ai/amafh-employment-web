import { eq } from "drizzle-orm";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { PageHero } from "@/components/page-hero";
import { PageSections } from "@/components/page-sections";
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
    <div className="page container public-page policy-library-page">
      <PageHero
        title="Policy library"
        description="Read our published policies and company information. Each page explains a specific topic, with its own version and review details."
        section="policy-library"
      />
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
              <BrandMark className="disclosure-mark" />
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
      <PageSections
        sections={[
          {
            title: "Clear information. One place to find it.",
            image: "documents",
            paragraphs: [
              "The library groups policy pages by topic. Open a category to see the pages that have been approved for publication. Policies are presented as website pages so they can be read on a phone or a larger screen.",
              "A title in the library does not prove that AMAFH holds a certification. Any accreditation or certificate needs its own supporting evidence. Draft pages remain within the team preview until their content has been checked and approved.",
            ],
          },
          {
            title: "Looking for information about your account?",
            image: "privacy",
            paragraphs: [
              "The Privacy Policy describes how the portal handles account details, CVs and recruitment records. The Cookies Policy explains the essential cookies used for sign in and security. Website terms cover candidate and employer use of the portal.",
              "If a published page does not answer your question, contact AMAFH using the details on the contact page. Identify the policy and the point you would like the team to explain. Avoid sending private documents with a general policy enquiry.",
            ],
          },
        ]}
      />
    </div>
  );
}
