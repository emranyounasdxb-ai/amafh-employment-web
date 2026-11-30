import { loadEnvFile } from "node:process";

loadEnvFile(".env");
const { db, pool } = await import("../src/db");
const { outbox, jobAlert, user, job, company } = await import("../src/db/schema");
const { and, eq, lte, gt, like, or, isNull } = await import("drizzle-orm");
const { default: nodemailer } = await import("nodemailer");
const transport =
  process.env.MAIL_TRANSPORT === "sendmail"
    ? nodemailer.createTransport({ sendmail: true, newline: "unix", path: "/usr/sbin/sendmail" })
    : nodemailer.createTransport({
        connectionTimeout: 15000,
        greetingTimeout: 10000,
        socketTimeout: 30000,
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        ...(process.env.SMTP_USER
          ? { auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } }
          : {}),
      });
const due = new Date(Date.now() - 86400000);
const alerts = await db
  .select({ id: jobAlert.id })
  .from(jobAlert)
  .where(and(eq(jobAlert.enabled, true), lte(jobAlert.lastCheckedAt, due)))
  .limit(100);
for (const { id } of alerts) {
  await db.transaction(async (tx) => {
    const [alert] = await tx.select().from(jobAlert).where(eq(jobAlert.id, id)).for("update");
    if (!alert?.enabled || alert.lastCheckedAt > due) return;
    const checked = new Date();
    const [owner] = await tx.select().from(user).where(eq(user.id, alert.userId));
    if (!owner?.emailVerified || owner.role !== "candidate") return;
    const keyword = alert.keyword.replace(/[\\%_]/g, "\\$&");
    const jobs = await tx
      .select({ title: job.title, slug: job.slug, emirate: job.emirate })
      .from(job)
      .innerJoin(company, eq(job.companyId, company.id))
      .where(
        and(
          eq(job.status, "published"),
          eq(company.status, "approved"),
          gt(job.validThrough, checked),
          gt(job.publishedAt, alert.lastCheckedAt),
          lte(job.publishedAt, checked),
          keyword ? like(job.title, `%${keyword}%`) : undefined,
          alert.emirate ? eq(job.emirate, alert.emirate) : undefined,
          alert.category ? eq(job.category, alert.category) : undefined,
        ),
      )
      .limit(100);
    if (jobs.length)
      await tx.insert(outbox).values({
        id: crypto.randomUUID(),
        recipient: owner.email,
        subject: "New AMAFH jobs matching your alert",
        body: `${jobs.map((j) => `${j.title} (${j.emirate})\n${process.env.APP_URL}/jobs/${j.slug}`).join("\n\n")}\n\nManage or remove this alert: ${process.env.APP_URL}/dashboard`,
      });
    await tx.update(jobAlert).set({ lastCheckedAt: checked }).where(eq(jobAlert.id, id));
  });
}
const ids = await db
  .select({ id: outbox.id })
  .from(outbox)
  .where(
    and(
      or(eq(outbox.status, "pending"), eq(outbox.status, "processing")),
      lte(outbox.nextAttemptAt, new Date()),
      or(isNull(outbox.lockedUntil), lte(outbox.lockedUntil, new Date())),
    ),
  )
  .limit(50);
let sent = 0;
let failed = 0;
for (const { id } of ids) {
  const token = crypto.randomUUID();
  const [result] = await db
    .update(outbox)
    .set({ status: "processing", lockToken: token, lockedUntil: new Date(Date.now() + 120000) })
    .where(
      and(eq(outbox.id, id), or(isNull(outbox.lockedUntil), lte(outbox.lockedUntil, new Date()))),
    );
  if (!result.affectedRows) continue;
  const [mail] = await db
    .select()
    .from(outbox)
    .where(and(eq(outbox.id, id), eq(outbox.lockToken, token)));
  if (!mail) continue;
  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM,
      to: mail.recipient,
      subject: mail.subject,
      text: mail.body,
      messageId: `<${mail.id}@amafhemployment.ae>`,
    });
    await db
      .update(outbox)
      .set({ status: "sent", lockToken: null, lockedUntil: null, attempts: mail.attempts + 1 })
      .where(and(eq(outbox.id, id), eq(outbox.lockToken, token)));
    sent++;
  } catch {
    const attempts = mail.attempts + 1;
    await db
      .update(outbox)
      .set({
        attempts,
        status: attempts >= 5 ? "failed" : "pending",
        nextAttemptAt: new Date(Date.now() + 60000 * 2 ** attempts),
        lockedUntil: null,
        lockToken: null,
      })
      .where(and(eq(outbox.id, id), eq(outbox.lockToken, token)));
    failed++;
  }
}
await pool.end();
console.log(`Email worker finished: ${sent} sent, ${failed} retried or failed.`);
