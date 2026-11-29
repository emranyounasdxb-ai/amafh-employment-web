import { loadEnvFile } from "node:process";

loadEnvFile(".env");
const { db, pool } = await import("../src/db");
const { policyPage } = await import("../src/db/schema");
const { policyCatalogue, policyCategories, policySlug, draftPolicyBody } = await import(
  "../src/lib/policies"
);
for (const [category, title] of policyCatalogue) {
  await db
    .insert(policyPage)
    .values({
      id: crypto.randomUUID(),
      slug: policySlug(title),
      title,
      category: policyCategories[category],
      summary: `Draft page awaiting AMAFH review and approved information for ${title}.`,
      body: draftPolicyBody(title, policyCategories[category]),
      status: "draft",
    })
    .onDuplicateKeyUpdate({ set: { slug: policySlug(title) } });
}
await pool.end();
console.log("32 policy and evidence page drafts prepared. No drafts were published.");
