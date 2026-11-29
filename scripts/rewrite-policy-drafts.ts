import { loadEnvFile } from "node:process";

loadEnvFile(".env");
const { and, eq } = await import("drizzle-orm");
const { db, pool } = await import("../src/db");
const { policyPage } = await import("../src/db/schema");
const { policyCatalogue, policyCategories, policySlug, draftPolicyBody } = await import(
  "../src/lib/policies"
);
let changed = 0;
for (const [category, title] of policyCatalogue) {
  const body = draftPolicyBody(title, policyCategories[category]);
  const [result] = await db
    .update(policyPage)
    .set({ body, summary: body.split("\n\n")[0].slice(0, 155), version: "Draft 2" })
    .where(and(eq(policyPage.slug, policySlug(title)), eq(policyPage.status, "draft")));
  changed += result.affectedRows;
}
await pool.end();
console.log(`Rewrote ${changed} draft pages. Publication states were preserved.`);
