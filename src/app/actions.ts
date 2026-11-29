"use server";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { canPublish, requireStaff, requireUser } from "@/lib/access";
import { activeJob, applicationStatuses } from "@/lib/catalogue";
import { storeCv } from "@/lib/files";
import { companyInput, hiringInput, jobInput, parseForm, profileInput } from "@/lib/validation";

export type FormState = { error?: string; success?: string };
export async function saveJobAlert(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireUser();
    if (actor.role !== "candidate")
      throw new Error("Job alerts are available to candidate accounts.");
    const { emirates, categories } = await import("@/lib/catalogue");
    const values = parseForm(
      z.object({
        keyword: z.string().trim().max(100),
        emirate: z.union([z.literal(""), z.enum(emirates)]),
        category: z.union([z.literal(""), z.enum(categories)]),
      }),
      form,
    );
    const alerts = await db.select().from(s.jobAlert).where(eq(s.jobAlert.userId, actor.id));
    if (alerts.length >= 5)
      throw new Error("You can keep up to five job alerts. Remove an existing alert first.");
    await db.insert(s.jobAlert).values({ id: crypto.randomUUID(), userId: actor.id, ...values });
    return "Job alert saved. New matching vacancies will be emailed in a daily digest.";
  });
}
export async function removeJobAlert(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireUser();
    const id = z.uuid().parse(form.get("alertId"));
    await db.delete(s.jobAlert).where(and(eq(s.jobAlert.id, id), eq(s.jobAlert.userId, actor.id)));
    return "Job alert removed.";
  });
}
export async function setTeamRole(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireStaff();
    if (actor.role !== "admin") throw new Error("An administrator is required.");
    const email = z.email().parse(form.get("email"));
    const role = z.enum(["candidate", "recruiter", "admin"]).parse(form.get("role"));
    await db.transaction(async (tx) => {
      const [target] = await tx.select().from(s.user).where(eq(s.user.email, email)).for("update");
      if (!target?.emailVerified)
        throw new Error("The team member must register and verify this email first.");
      if (target.id === actor.id)
        throw new Error("You cannot change your own administrator role here.");
      const [company] = await tx.select().from(s.company).where(eq(s.company.ownerId, target.id));
      if (company)
        throw new Error(
          "Use a separate account for AMAFH team access, without an employer registration.",
        );
      await tx.update(s.user).set({ role }).where(eq(s.user.id, target.id));
      await tx.delete(s.session).where(eq(s.session.userId, target.id));
      await tx.insert(s.audit).values({
        id: crypto.randomUUID(),
        actorId: actor.id,
        action: "user.role_changed",
        entityId: target.id,
        detail: `Team role set to ${role}; existing sessions revoked`,
      });
    });
    return "Team role updated. The user must sign in again.";
  });
}
export async function retryEmail(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireStaff();
    if (actor.role !== "admin") throw new Error("An administrator is required.");
    const id = z.uuid().parse(form.get("emailId"));
    await db
      .update(s.outbox)
      .set({
        status: "pending",
        attempts: 0,
        nextAttemptAt: new Date(),
        lockToken: null,
        lockedUntil: null,
      })
      .where(and(eq(s.outbox.id, id), eq(s.outbox.status, "failed")));
    return "Failed email queued for another delivery attempt.";
  });
}
export async function editJob(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireStaff();
    const id = z.uuid().parse(form.get("jobId"));
    const values = parseForm(jobInput, form);
    const [company] = await db
      .select()
      .from(s.company)
      .where(and(eq(s.company.id, values.companyId), eq(s.company.status, "approved")));
    if (!company) throw new Error("Choose an approved company.");
    await db.transaction(async (tx) => {
      const [job] = await tx.select().from(s.job).where(eq(s.job.id, id)).for("update");
      if (!job) throw new Error("Vacancy not found.");
      await tx
        .update(s.job)
        .set({
          ...values,
          salaryMin: values.salaryMin || null,
          salaryMax: values.salaryMax || null,
          status: "draft",
        })
        .where(eq(s.job.id, id));
      await tx.insert(s.audit).values({
        id: crypto.randomUUID(),
        actorId: actor.id,
        action: "job.edited",
        entityId: id,
        detail: "Changes saved as a draft for a new publication review",
      });
    });
    return "Changes saved as a draft. Review and publish the vacancy again when ready.";
  });
}
export async function savePolicyPage(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireStaff();
    const id = z.uuid().parse(form.get("policyId"));
    const { policyCategories } = await import("@/lib/policies");
    const data = parseForm(
      z.object({
        title: z.string().trim().min(3).max(200),
        summary: z.string().trim().min(10).max(600),
        category: z.enum(policyCategories),
        version: z.string().trim().min(1).max(30),
        body: z.string().trim().min(30).max(50000),
        status: z.enum(["draft", "published", "archived"]),
      }),
      form,
    );
    if (actor.role !== "admin" && data.status !== "draft")
      throw new Error("An administrator must authorise policy publication.");
    if (data.status === "published" && form.get("approved") !== "on")
      throw new Error("Confirm AMAFH approval and supporting evidence before publishing.");
    await db.transaction(async (tx) => {
      const [page] = await tx
        .select()
        .from(s.policyPage)
        .where(eq(s.policyPage.id, id))
        .for("update");
      if (!page) throw new Error("Policy page not found.");
      await tx
        .update(s.policyPage)
        .set({ ...data, approvedAt: data.status === "published" ? new Date() : null })
        .where(eq(s.policyPage.id, id));
      await tx.insert(s.audit).values({
        id: crypto.randomUUID(),
        actorId: actor.id,
        action: `policy.${data.status}`,
        entityId: id,
        detail: data.title,
      });
    });
    return data.status === "published" ? "Approved policy page published." : "Policy draft saved.";
  });
}
const uuid = () => crypto.randomUUID();
async function wrap(work: () => Promise<string>): Promise<FormState> {
  try {
    const success = await work();
    revalidatePath("/", "layout");
    return { success };
  } catch (error) {
    if (error instanceof Error && "digest" in error) throw error;
    if (error instanceof Error && (error.message.startsWith("Failed query") || "code" in error))
      return { error: "This request could not be saved. Refresh the page and try again." };
    return {
      error: error instanceof Error ? error.message : "The request failed. Please try again.",
    };
  }
}
export async function saveProfile(_: FormState, form: FormData) {
  return wrap(async () => {
    const user = await requireUser();
    if (user.role !== "candidate") throw new Error("A candidate account is required.");
    const values = parseForm(profileInput, form);
    const file = form.get("cv");
    let cvFileId: string | undefined;
    if (file instanceof File && file.size) cvFileId = await storeCv(file, user.id);
    await db
      .insert(s.candidateProfile)
      .values({ userId: user.id, ...values, cvFileId })
      .onDuplicateKeyUpdate({ set: { ...values, ...(cvFileId ? { cvFileId } : {}) } });
    return "Your profile has been saved.";
  });
}
export async function registerCompany(_: FormState, form: FormData) {
  return wrap(async () => {
    const user = await requireUser();
    if (user.role !== "candidate") throw new Error("This account already has a different role.");
    const values = parseForm(companyInput, form);
    await db.transaction(async (tx) => {
      const existing = await tx
        .select()
        .from(s.company)
        .where(eq(s.company.ownerId, user.id))
        .limit(1);
      if (existing.length) throw new Error("A company request already exists for this account.");
      await tx.insert(s.company).values({ id: uuid(), ownerId: user.id, ...values });
    });
    return "Company registration received. AMAFH will review your account.";
  });
}
export async function submitHiringRequest(_: FormState, form: FormData) {
  return wrap(async () => {
    const user = await requireUser();
    const values = parseForm(hiringInput, form);
    const [company] = await db
      .select()
      .from(s.company)
      .where(and(eq(s.company.ownerId, user.id), eq(s.company.status, "approved")))
      .limit(1);
    if (!company || user.role !== "employer")
      throw new Error("Your company needs AMAFH approval before it can request staff.");
    await db.insert(s.hiringRequest).values({ id: uuid(), companyId: company.id, ...values });
    return "Hiring requirement sent to the AMAFH recruitment team.";
  });
}
export async function reviewCompany(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireStaff();
    if (actor.role !== "admin") throw new Error("An administrator must approve employer accounts.");
    const id = z.uuid().parse(form.get("companyId"));
    const status = z.enum(["approved", "rejected"]).parse(form.get("status"));
    await db.transaction(async (tx) => {
      const [company] = await tx.select().from(s.company).where(eq(s.company.id, id)).for("update");
      if (!company) throw new Error("Company not found.");
      const [owner] = await tx.select().from(s.user).where(eq(s.user.id, company.ownerId));
      if (!owner || !["candidate", "employer"].includes(owner.role))
        throw new Error("Team company accounts cannot be changed here.");
      await tx
        .update(s.company)
        .set({ status, reviewNote: String(form.get("note") || "").slice(0, 2000) })
        .where(eq(s.company.id, id));
      await tx
        .update(s.user)
        .set({ role: status === "approved" ? "employer" : "candidate" })
        .where(eq(s.user.id, company.ownerId));
      await tx.insert(s.notification).values({
        id: uuid(),
        userId: company.ownerId,
        title: `Company registration ${status}`,
        body: "Open your employer workspace to view the review.",
        href: "/employer",
      });
      await tx.insert(s.audit).values({
        id: uuid(),
        actorId: actor.id,
        action: `company.${status}`,
        entityId: id,
        detail: "Company account review",
      });
    });
    return `Company ${status}.`;
  });
}
export async function createJob(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireStaff();
    const values = parseForm(jobInput, form);
    const id = uuid();
    const [company] = await db
      .select()
      .from(s.company)
      .where(and(eq(s.company.id, values.companyId), eq(s.company.status, "approved")));
    if (!company) throw new Error("Choose an approved company.");
    const slug = `${values.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 140)}-${id.slice(0, 8)}`;
    const requestId = String(form.get("hiringRequestId") || "");
    await db.transaction(async (tx) => {
      if (requestId) {
        const [request] = await tx
          .select()
          .from(s.hiringRequest)
          .where(
            and(
              eq(s.hiringRequest.id, z.uuid().parse(requestId)),
              eq(s.hiringRequest.companyId, company.id),
            ),
          )
          .for("update");
        if (!request) throw new Error("The hiring request does not belong to this company.");
        await tx
          .update(s.hiringRequest)
          .set({ status: "in progress" })
          .where(eq(s.hiringRequest.id, requestId));
      }
      await tx.insert(s.job).values({
        ...values,
        id,
        slug,
        salaryMin: values.salaryMin || null,
        salaryMax: values.salaryMax || null,
        createdBy: actor.id,
        hiringRequestId: requestId || null,
      });
      await tx.insert(s.audit).values({
        id: uuid(),
        actorId: actor.id,
        action: "job.created",
        entityId: id,
        detail: values.title,
      });
    });
    return "Vacancy saved as a draft. An administrator can publish it after review.";
  });
}
export async function changeJobState(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireStaff();
    const id = z.uuid().parse(form.get("jobId"));
    const state = z.enum(["pending", "published", "closed"]).parse(form.get("status"));
    if (state === "published" && !canPublish(actor.role))
      throw new Error("Only administrators can publish reviewed jobs.");
    await db.transaction(async (tx) => {
      const [j] = await tx.select().from(s.job).where(eq(s.job.id, id)).for("update");
      if (!j) throw new Error("Vacancy not found.");
      const [company] = await tx.select().from(s.company).where(eq(s.company.id, j.companyId));
      if (state === "published" && (j.validThrough <= new Date() || company?.status !== "approved"))
        throw new Error("An approved employer and a future closing date are required.");
      if (state === "pending" && j.status !== "draft")
        throw new Error("Only draft vacancies can be submitted for review.");
      await tx
        .update(s.job)
        .set({
          status: state,
          ...(state === "published" && !j.publishedAt ? { publishedAt: new Date() } : {}),
        })
        .where(eq(s.job.id, id));
      await tx.insert(s.audit).values({
        id: uuid(),
        actorId: actor.id,
        action: `job.${state}`,
        entityId: id,
        detail: j.title,
      });
    });
    return `Vacancy ${state === "pending" ? "sent for review" : state}.`;
  });
}
export async function applyToJob(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireUser();
    if (actor.role !== "candidate") throw new Error("Use a candidate account to apply for jobs.");
    const jobId = z.uuid().parse(form.get("jobId"));
    const coverLetter = z
      .string()
      .max(4000)
      .parse(form.get("coverLetter") || "");
    if (form.get("consent") !== "on")
      throw new Error("Confirm that AMAFH can review your profile and CV for this application.");
    await db.transaction(async (tx) => {
      const [j] = await tx.select().from(s.job).where(eq(s.job.id, jobId)).for("update");
      if (!j || !activeJob(j)) throw new Error("This vacancy is no longer accepting applications.");
      const [company] = await tx.select().from(s.company).where(eq(s.company.id, j.companyId));
      if (company?.status !== "approved") throw new Error("This vacancy is unavailable.");
      const [profile] = await tx
        .select()
        .from(s.candidateProfile)
        .where(eq(s.candidateProfile.userId, actor.id));
      if (!profile?.cvFileId)
        throw new Error("Save your candidate profile and CV before applying.");
      const [existing] = await tx
        .select()
        .from(s.application)
        .where(and(eq(s.application.jobId, jobId), eq(s.application.candidateId, actor.id)));
      if (existing)
        throw new Error("You have already applied for this vacancy. View it in your dashboard.");
      const id = uuid();
      await tx.insert(s.application).values({
        id,
        jobId,
        candidateId: actor.id,
        cvFileId: profile.cvFileId,
        coverLetter,
        profileSnapshot: { ...profile, name: actor.name, email: actor.email },
        status: "submitted",
      });
      await tx.insert(s.applicationEvent).values({
        id: uuid(),
        applicationId: id,
        actorId: actor.id,
        status: "submitted",
        message: "Application received by AMAFH.",
      });
      await tx.insert(s.notification).values({
        id: uuid(),
        userId: actor.id,
        title: "Application received",
        body: j.title,
        href: "/dashboard",
      });
      await tx.insert(s.outbox).values({
        id: uuid(),
        recipient: actor.email,
        subject: "AMAFH application received",
        body: `We received your application for ${j.title}. Track progress at ${process.env.APP_URL}/dashboard.`,
      });
    });
    return "Application received. You can track it in your dashboard.";
  });
}
export async function toggleSavedJob(_: FormState, form: FormData) {
  return wrap(async () => {
    const user = await requireUser();
    const jobId = z.uuid().parse(form.get("jobId"));
    const [j] = await db.select().from(s.job).where(eq(s.job.id, jobId));
    if (!j || !activeJob(j)) throw new Error("This job is no longer available to save.");
    const [saved] = await db
      .select()
      .from(s.savedJob)
      .where(and(eq(s.savedJob.userId, user.id), eq(s.savedJob.jobId, jobId)));
    if (saved) {
      await db.delete(s.savedJob).where(eq(s.savedJob.id, saved.id));
      return "Job removed from your saved list.";
    }
    await db.insert(s.savedJob).values({ id: uuid(), userId: user.id, jobId });
    return "Job saved to your dashboard.";
  });
}
export async function updateApplication(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireUser();
    const id = z.uuid().parse(form.get("applicationId"));
    const state = z.enum(applicationStatuses).parse(form.get("status"));
    const staff = ["admin", "recruiter"].includes(actor.role);
    await db.transaction(async (tx) => {
      const [app] = await tx
        .select()
        .from(s.application)
        .where(eq(s.application.id, id))
        .for("update");
      if (!app || (!staff && app.candidateId !== actor.id))
        throw new Error("Application not found.");
      if (!staff && state !== "withdrawn")
        throw new Error("Candidates can only withdraw their own applications.");
      if (app.status === "withdrawn")
        throw new Error("A withdrawn application cannot be reopened.");
      if (app.status === state) throw new Error("The application already has this status.");
      const message = String(
        form.get("message") || `Application status changed to ${state}.`,
      ).slice(0, 4000);
      await tx.update(s.application).set({ status: state }).where(eq(s.application.id, id));
      await tx
        .insert(s.applicationEvent)
        .values({ id: uuid(), applicationId: id, actorId: actor.id, status: state, message });
      const [candidate] = await tx.select().from(s.user).where(eq(s.user.id, app.candidateId));
      await tx.insert(s.notification).values({
        id: uuid(),
        userId: app.candidateId,
        title: `Application ${state}`,
        body: message,
        href: "/dashboard",
      });
      if (candidate)
        await tx.insert(s.outbox).values({
          id: uuid(),
          recipient: candidate.email,
          subject: "AMAFH application update",
          body: `${message}\nView your applications: ${process.env.APP_URL}/dashboard`,
        });
      await tx.insert(s.audit).values({
        id: uuid(),
        actorId: actor.id,
        action: `application.${state}`,
        entityId: id,
        detail: "Application status updated",
      });
    });
    return "Application status updated.";
  });
}
export async function addNote(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireStaff();
    const id = z.uuid().parse(form.get("applicationId"));
    const message = z.string().trim().min(1).max(4000).parse(form.get("message"));
    const [app] = await db.select().from(s.application).where(eq(s.application.id, id));
    if (!app) throw new Error("Application not found.");
    await db.insert(s.applicationEvent).values({
      id: uuid(),
      actorId: actor.id,
      applicationId: id,
      status: app.status,
      message,
      private: true,
    });
    return "Private recruitment note saved.";
  });
}
export async function scheduleInterview(_: FormState, form: FormData) {
  return wrap(async () => {
    const actor = await requireStaff();
    const id = z.uuid().parse(form.get("applicationId"));
    const localTime = z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, "Choose a date and time.")
      .parse(form.get("scheduledAt"));
    const scheduledAt = z
      .date()
      .refine((d) => d > new Date(), "Choose a future interview time.")
      .parse(new Date(`${localTime}:00+04:00`));
    const location = z.string().trim().min(3).max(500).parse(form.get("location"));
    await db.transaction(async (tx) => {
      const [app] = await tx
        .select()
        .from(s.application)
        .where(eq(s.application.id, id))
        .for("update");
      if (!app || ["withdrawn", "rejected", "hired"].includes(app.status))
        throw new Error("This application is not available for an interview.");
      await tx.insert(s.interview).values({ id: uuid(), applicationId: id, scheduledAt, location });
      await tx.update(s.application).set({ status: "interview" }).where(eq(s.application.id, id));
      const time = scheduledAt.toLocaleString("en-GB", {
        timeZone: "Asia/Dubai",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const message = `Interview on ${time} (UAE time). Location: ${location}`;
      await tx
        .insert(s.applicationEvent)
        .values({ id: uuid(), actorId: actor.id, applicationId: id, status: "interview", message });
      const [candidate] = await tx.select().from(s.user).where(eq(s.user.id, app.candidateId));
      await tx.insert(s.notification).values({
        id: uuid(),
        userId: app.candidateId,
        title: "Interview scheduled",
        body: message,
        href: "/dashboard",
      });
      if (candidate)
        await tx.insert(s.outbox).values({
          id: uuid(),
          recipient: candidate.email,
          subject: "Your AMAFH interview",
          body: message,
        });
    });
    return "Interview scheduled. The candidate has been notified.";
  });
}
export async function markNotificationsRead(_: FormState, _form: FormData) {
  return wrap(async () => {
    const user = await requireUser();
    await db
      .update(s.notification)
      .set({ readAt: new Date() })
      .where(eq(s.notification.userId, user.id));
    return "Notifications marked as read.";
  });
}
