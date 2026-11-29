import { execFile } from "node:child_process";
import { rm } from "node:fs/promises";
import { loadEnvFile } from "node:process";
import { promisify } from "node:util";
import { type BrowserContext, expect, type Locator, type Page, test } from "@playwright/test";
import { and, eq, inArray, like, or } from "drizzle-orm";
import { reviewUI } from "./ui-review";

loadEnvFile(".env");
const { db, pool } = await import("../../src/db");
const s = await import("../../src/db/schema");
const { uploadPath } = await import("../../src/lib/files");
const url = new URL(process.env.DATABASE_URL || "");
if (url.hostname !== "127.0.0.1" || url.port !== "57332" || url.pathname !== "/amafh_portal")
  throw new Error("E2E fixtures are restricted to the dedicated local AMAFH database.");
const tag = `e2e-${Date.now()}`;
const password = `${crypto.randomUUID()}Aa9!`;
const emails = [`${tag}-candidate@example.test`, `${tag}-employer@example.test`];
async function choose(control: Locator, value: string) {
  await control.click();
  await control.page().locator(`[role="option"][data-value="${value}"]`).click();
}
async function register(context: BrowserContext, index: number) {
  const response = await context.request.post("/api/auth/sign-up/email", {
    headers: { origin: "http://localhost:3000" },
    data: {
      name: `Test ${index === 0 ? "Candidate" : "Employer"}`,
      email: emails[index],
      password,
      role: "admin",
      callbackURL: "/dashboard",
    },
  });
  expect(response.ok()).toBeTruthy();
  const [record] = await db.select().from(s.user).where(eq(s.user.email, emails[index]));
  expect(record.role).toBe("candidate");
  const [mail] = await db
    .select()
    .from(s.outbox)
    .where(
      and(eq(s.outbox.recipient, emails[index]), eq(s.outbox.subject, "Verify your AMAFH email")),
    );
  const link = mail?.body.match(/http:\/\/localhost:3000\/\S+/)?.[0];
  expect(link).toBeTruthy();
  const page = await context.newPage();
  await page.goto(link!);
  await page.waitForURL("**/dashboard");
  return page;
}
async function signIn(page: Page, email: string, secret: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(secret);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL("**/team");
}
test.afterAll(async () => {
  const users = await db.select().from(s.user).where(inArray(s.user.email, emails));
  const userIds = users.map((u) => u.id);
  const jobs = await db
    .select()
    .from(s.job)
    .where(like(s.job.title, `${tag}%`));
  const jobIds = jobs.map((j) => j.id);
  if (jobIds.length) {
    const apps = await db.select().from(s.application).where(inArray(s.application.jobId, jobIds));
    const appIds = apps.map((a) => a.id);
    if (appIds.length) {
      await db.delete(s.interview).where(inArray(s.interview.applicationId, appIds));
      await db.delete(s.applicationEvent).where(inArray(s.applicationEvent.applicationId, appIds));
      await db.delete(s.audit).where(inArray(s.audit.entityId, appIds));
      await db.delete(s.application).where(inArray(s.application.id, appIds));
    }
    await db.delete(s.savedJob).where(inArray(s.savedJob.jobId, jobIds));
    await db.delete(s.audit).where(inArray(s.audit.entityId, jobIds));
    await db.delete(s.job).where(inArray(s.job.id, jobIds));
  }
  if (userIds.length) {
    const companies = await db.select().from(s.company).where(inArray(s.company.ownerId, userIds));
    const ids = companies.map((c) => c.id);
    if (ids.length) {
      await db.delete(s.hiringRequest).where(inArray(s.hiringRequest.companyId, ids));
      await db.delete(s.audit).where(inArray(s.audit.entityId, ids));
      await db.delete(s.company).where(inArray(s.company.id, ids));
    }
    await db.delete(s.candidateProfile).where(inArray(s.candidateProfile.userId, userIds));
    const files = await db
      .select()
      .from(s.privateFile)
      .where(inArray(s.privateFile.ownerId, userIds));
    for (const file of files) await rm(uploadPath(file.storageName), { force: true });
    await db.delete(s.privateFile).where(inArray(s.privateFile.ownerId, userIds));
    await db.delete(s.notification).where(inArray(s.notification.userId, userIds));
    await db.delete(s.jobAlert).where(inArray(s.jobAlert.userId, userIds));
    await db
      .delete(s.audit)
      .where(or(inArray(s.audit.actorId, userIds), inArray(s.audit.entityId, userIds)));
    await db.delete(s.user).where(inArray(s.user.id, userIds));
  }
  await db.delete(s.outbox).where(inArray(s.outbox.recipient, emails));
  await pool.end();
});
test("employer approval, team publication, private CV and candidate tracking", async ({
  browser,
}) => {
  const candidateContext = await browser.newContext();
  const employerContext = await browser.newContext();
  const adminContext = await browser.newContext();
  try {
    const candidate = await register(candidateContext, 0);
    const employer = await register(employerContext, 1);
    const admin = await adminContext.newPage();
    await reviewUI(candidate, "candidate-empty");
    await candidate.getByLabel("Phone number").fill("+971500000000");
    await choose(candidate.getByLabel("Preferred emirate"), "Dubai");
    await candidate.getByLabel("Professional headline").fill("Test software applicant");
    await candidate
      .getByLabel("About your experience")
      .fill("Test experience supplied for an isolated automated acceptance test.");
    await candidate.getByLabel("Skills, separated by commas").fill("Testing, software");
    await candidate.getByLabel("CV document").setInputFiles({
      name: "test-cv.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("%PDF-1.4\n1 0 obj<</Type/Catalog>>endobj\n%%EOF"),
    });
    await candidate.getByRole("button", { name: "Save profile", exact: true }).click();
    await expect(
      candidate.getByRole("status").filter({ hasText: "Your profile has been saved" }),
    ).toBeVisible();
    const cv = candidate.getByRole("link", { name: "Download current CV" });
    await candidate.getByLabel("Role keyword (optional)").fill(tag);
    await candidate.getByRole("button", { name: "Email me matching jobs" }).click();
    await expect(candidate.getByText("Job alert saved.", { exact: false })).toBeVisible();
    await expect(cv).toBeVisible();
    const fileUrl = await cv.getAttribute("href");
    expect((await employerContext.request.get(fileUrl!)).status()).toBe(404);
    expect((await employerContext.request.get("/team/jobs/new")).status()).toBe(404);
    await employer.goto("/employer");
    await reviewUI(employer, "employer-registration");
    await employer.getByLabel("Company name").fill(`${tag} Company`);
    await employer.getByLabel("Business phone").fill("+971500000001");
    await employer.getByLabel("Industry", { exact: true }).fill("Technology");
    await choose(employer.getByLabel("Emirate", { exact: true }), "Dubai");
    await employer
      .getByLabel("Tell us about your business")
      .fill("Company fixture created only for automated portal acceptance testing.");
    await employer.getByRole("button", { name: "Request company approval" }).click();
    await expect(employer.getByText("Company registration: pending")).toBeVisible();
    await reviewUI(employer, "employer-pending");
    await signIn(admin, process.env.INITIAL_ADMIN_EMAIL!, process.env.INITIAL_ADMIN_PASSWORD!);
    await admin.goto("/team");
    const review = admin
      .locator("details")
      .filter({ has: admin.locator("summary", { hasText: `${tag} Company` }) });
    await review.locator("summary").click();
    await choose(review.getByLabel("Review decision"), "approved");
    await review.getByRole("button", { name: "Save company review" }).click();
    await expect(review.getByRole("status")).toContainText("Company approved");
    await employer.reload();
    await reviewUI(employer, "employer-approved");
    await employer.getByLabel("Role title").fill(`${tag} QA specialist`);
    await choose(employer.getByLabel("Job location"), "Dubai");
    await choose(employer.getByLabel("Job category"), "Technology");
    await employer
      .getByLabel("Responsibilities, requirements and salary details")
      .fill(
        "Test vacancy requirement for an automated acceptance run. This is not a real job and is removed after testing.",
      );
    await employer.getByRole("button", { name: "Send hiring requirement" }).click();
    await expect(employer.getByText("Hiring requirement sent")).toBeVisible();
    await admin.goto("/team");
    const requestRow = admin.locator("article").filter({ hasText: `${tag} QA specialist` });
    await requestRow.getByRole("link", { name: "Prepare vacancy" }).click();
    await reviewUI(admin, "job-creation");
    await choose(admin.getByLabel("Employment type"), "FULL_TIME");
    await choose(admin.getByLabel("Workplace", { exact: true }), "On site");
    await admin
      .getByLabel("Required skills and qualifications")
      .fill("Test fixture skills for software quality assurance. No real applicants.");
    await admin
      .getByLabel("Closing date")
      .fill(new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10));
    await admin.getByRole("button", { name: "Save vacancy draft" }).click();
    await expect(admin.getByText("Vacancy saved as a draft")).toBeVisible();
    const [j] = await db
      .select()
      .from(s.job)
      .where(eq(s.job.title, `${tag} QA specialist`));
    await admin.goto(`/team/jobs/${j.id}/edit`);
    await admin.getByLabel("Minimum monthly salary (AED)").fill("5000");
    await admin.getByLabel("Maximum monthly salary (AED)").fill("7000");
    await admin.getByRole("button", { name: "Save updated draft" }).click();
    await expect(admin.getByText("Changes saved as a draft.", { exact: false })).toBeVisible();
    expect((await candidateContext.request.get(`/jobs/${j.slug}`)).status()).toBe(404);
    await admin.goto("/team");
    const vacancy = admin
      .locator("article")
      .filter({ hasText: j.title })
      .filter({ has: admin.getByRole("button", { name: "Update vacancy" }) });
    await choose(vacancy.getByLabel("Publication action"), "published");
    await vacancy.getByRole("button", { name: "Update vacancy" }).click();
    await expect(vacancy.getByRole("status")).toContainText("Vacancy published");
    const [candidateRecord] = await db.select().from(s.user).where(eq(s.user.email, emails[0]));
    await db
      .update(s.jobAlert)
      .set({ lastCheckedAt: new Date(Date.now() - 2 * 86400000) })
      .where(eq(s.jobAlert.userId, candidateRecord.id));
    if (process.env.SMTP_HOST !== "127.0.0.1" || process.env.SMTP_PORT !== "51025")
      throw new Error("Email acceptance tests only use local Mailpit.");
    await promisify(execFile)(
      process.execPath,
      ["node_modules/tsx/dist/cli.mjs", "scripts/worker.ts"],
      { cwd: process.cwd() },
    );
    const [digest] = await db
      .select()
      .from(s.outbox)
      .where(
        and(
          eq(s.outbox.recipient, emails[0]),
          eq(s.outbox.subject, "New AMAFH jobs matching your alert"),
        ),
      );
    expect(digest?.status).toBe("sent");
    expect(digest?.body).toContain(j.slug);
    await candidate.goto(`/jobs/${j.slug}`);
    await reviewUI(candidate, "job-public-open");
    await expect(candidate.locator('script[type="application/ld+json"]')).toHaveCount(1);
    await candidate.getByRole("button", { name: "Save or unsave job" }).click();
    await expect(candidate.getByText("Job saved to your dashboard")).toBeVisible();
    await candidate.getByLabel("I agree that AMAFH can review").check();
    await candidate.getByRole("button", { name: "Apply for this role" }).click();
    await expect(candidate.getByText("Application received. You can track")).toBeVisible();
    await candidate.getByLabel("I agree that AMAFH can review").check();
    await candidate.getByRole("button", { name: "Apply for this role" }).click();
    await expect(candidate.getByText("You have already applied")).toBeVisible();
    expect((await adminContext.request.get(fileUrl!)).status()).toBe(200);
    await admin.goto("/team");
    await admin.getByRole("link").filter({ hasText: "Test Candidate" }).click();
    await choose(admin.getByLabel("Application stage"), "shortlisted");
    await admin
      .getByLabel("Update visible to candidate")
      .fill("Test: Your application has moved to the shortlist.");
    await admin.getByRole("button", { name: "Save application status" }).click();
    await expect(admin.getByText("Application status updated.", { exact: true })).toBeVisible();
    await admin
      .getByLabel("Recruitment note", { exact: true })
      .fill("PRIVATE TEST NOTE: must not appear to candidate.");
    await admin.getByRole("button", { name: "Save private note" }).click();
    await expect(admin.getByText("Private recruitment note saved")).toBeVisible();
    await admin
      .getByLabel("Interview date and time (UAE)")
      .fill(new Date(Date.now() + 86400000 + 4 * 3600000).toISOString().slice(0, 16));
    await admin.getByLabel("Location or meeting address").fill("Test interview location");
    await admin.getByRole("button", { name: "Schedule interview" }).click();
    await expect(admin.getByText("Interview scheduled. The candidate")).toBeVisible();
    await reviewUI(admin, "application-management");
    await candidate.goto("/dashboard");
    await reviewUI(candidate, "candidate-populated");
    await expect(
      candidate.locator(".notice").filter({ hasText: "Test interview location" }).first(),
    ).toBeVisible();
    await expect(candidate.getByText("PRIVATE TEST NOTE", { exact: false })).toHaveCount(0);
    await candidate.getByRole("button", { name: "Withdraw application" }).click();
    await expect(candidate.getByText("withdrawn", { exact: true }).first()).toBeVisible();
    await admin.goto("/team");
    const closing = admin
      .locator("article")
      .filter({ hasText: j.title })
      .filter({ has: admin.getByRole("button", { name: "Update vacancy" }) });
    await choose(closing.getByLabel("Publication action"), "closed");
    await closing.getByRole("button", { name: "Update vacancy" }).click();
    await expect(closing.getByRole("status")).toContainText("Vacancy closed");
    await candidate.goto(`/jobs/${j.slug}`);
    await expect(candidate.locator('script[type="application/ld+json"]')).toHaveCount(0);
    await expect(candidate.getByRole("button", { name: "Apply for this role" })).toHaveCount(0);
    await reviewUI(candidate, "job-public-closed");
    await admin.goto("/team/settings");
    for (const [route, label] of [
      ["/team", "recruitment-overview"],
      ["/team/applications", "applications-list"],
      ["/team/candidates", "candidate-pool"],
      [`/team/candidates/${candidateRecord.id}`, "candidate-record"],
      [`/team/jobs/${j.id}/edit`, "job-editing"],
      ["/team/policies", "policy-management"],
      ["/team/settings", "administration"],
    ]) {
      if (process.env.AMAFH_UI_AUDIT === "1") {
        await admin.goto(route);
        await reviewUI(admin, label);
      }
    }
    if (process.env.AMAFH_UI_AUDIT === "1") {
      const [policy] = await db.select({ id: s.policyPage.id }).from(s.policyPage).limit(1);
      await admin.goto(`/team/policies/${policy.id}`);
      await reviewUI(admin, "policy-editing");
      await admin.goto("/team/settings");
    }
    await admin.getByLabel("Verified team email").fill(emails[0]);
    await choose(admin.getByLabel("Team role"), "recruiter");
    await admin.getByRole("button", { name: "Update team access" }).click();
    await expect(admin.getByText("Team role updated.", { exact: false })).toBeVisible();
    expect((await candidateContext.request.get(fileUrl!)).status()).toBe(401);
  } finally {
    await candidateContext.close();
    await employerContext.close();
    await adminContext.close();
  }
});
test("public pages, mobile navigation, focus and reduced motion", async ({ page }) => {
  for (const route of [
    "/",
    "/jobs",
    "/services",
    "/services/recruitment",
    "/industries",
    "/industries/construction",
    "/about",
    "/employers",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/register",
    "/sign-in",
    "/brand-kit",
    "/cookies-policy",
    "/policy-library",
  ]) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Find jobs", exact: true })).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.getByRole("button", { name: "Cookie Preferences", exact: true }).click();
  await expect(
    page.getByRole("dialog").getByRole("heading", { name: "Cookie preferences", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("dialog").getByText("Not used", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Done", exact: true }).click();
  const opacity = await page
    .locator(".tagline-line > span")
    .first()
    .evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe("1");
  expect((await page.request.get("/sitemap.xml")).status()).toBe(200);
  expect((await page.request.get("/opengraph-image")).status()).toBe(200);
});
test("policy drafts stay private and can be reviewed by the AMAFH team", async ({ browser }) => {
  const publicContext = await browser.newContext();
  const teamContext = await browser.newContext();
  try {
    const drafts = await db.select().from(s.policyPage).where(eq(s.policyPage.status, "draft"));
    expect(drafts.length).toBeGreaterThanOrEqual(32);
    for (const draft of drafts)
      expect((await publicContext.request.get(`/policy-library/${draft.slug}`)).status()).toBe(404);
    const page = await teamContext.newPage();
    await signIn(page, process.env.INITIAL_ADMIN_EMAIL!, process.env.INITIAL_ADMIN_PASSWORD!);
    await page.goto("/team/policies");
    await expect(page.getByRole("heading", { name: "Manage policy pages" })).toBeVisible();
    const draft = drafts[0];
    await page.goto(`/policy-library/${draft.slug}`);
    await expect(page.locator("h1")).toHaveText(draft.title);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.getByText("Draft for AMAFH review.", { exact: false })).toBeVisible();
  } finally {
    await publicContext.close();
    await teamContext.close();
  }
});
