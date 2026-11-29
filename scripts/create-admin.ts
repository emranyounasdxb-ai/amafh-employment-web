import { loadEnvFile } from "node:process";

loadEnvFile(".env");
const { eq } = await import("drizzle-orm");
const { auth } = await import("../src/lib/auth");
const { db, pool } = await import("../src/db");
const { user, company } = await import("../src/db/schema");
const email = process.env.INITIAL_ADMIN_EMAIL;
const password = process.env.INITIAL_ADMIN_PASSWORD;
if (!email || !password || password.length < 16 || password.includes("replace-"))
  throw new Error("Set a unique admin email and password of at least 16 characters.");
const existing = await db.select().from(user).where(eq(user.email, email)).limit(1);
if (existing.length)
  throw new Error(
    "Account already exists. This command never promotes an existing public account.",
  );
const result = await auth.api.signUpEmail({
  body: { name: "AMAFH administrator", email, password },
});
await db
  .update(user)
  .set({ role: "admin", emailVerified: true })
  .where(eq(user.id, result.user.id));
await db.insert(company).values({
  id: crypto.randomUUID(),
  ownerId: result.user.id,
  name: "AMAFH Employment Services L.L.C",
  phone: "+971 4 611 3100",
  industry: "Recruitment",
  emirate: "Dubai",
  description: "Recruitment and employment services in the United Arab Emirates.",
  status: "approved",
});
await pool.end();
console.log(
  "Administrator and AMAFH company created. Credentials are in your private environment file.",
);
