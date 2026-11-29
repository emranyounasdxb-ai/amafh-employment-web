import { describe, expect, it } from "vitest";
import { canPublish, isStaff } from "@/lib/access";
import { activeJob, type Job } from "@/lib/catalogue";
import { inspectCv, uploadPath } from "@/lib/files";
import { jobSchema, serializeJsonLd } from "@/lib/seo";
import { jobInput } from "@/lib/validation";

describe("Publishing and privacy contracts", () => {
  it("restricts team access and final publication", () => {
    for (const role of ["candidate", "employer", "ADMIN", "", undefined]) {
      expect(isStaff(role)).toBe(false);
      expect(canPublish(role)).toBe(false);
    }
    expect(isStaff("recruiter")).toBe(true);
    expect(canPublish("recruiter")).toBe(false);
    expect(canPublish("admin")).toBe(true);
  });
  it("removes active JobPosting markup when closed or expired", () => {
    const job = {
      id: crypto.randomUUID(),
      status: "published",
      validThrough: new Date(Date.now() + 86400000),
      publishedAt: new Date(),
      title: "Test role",
      description: "<script>test</script>",
      requirements: "A & B",
      emirate: "Dubai",
      employmentType: "FULL_TIME",
      salaryMin: null,
      salaryMax: null,
    } as Job;
    expect(jobSchema(job, "Test employer")?.description).toContain("&lt;script&gt;");
    expect(jobSchema({ ...job, status: "closed" }, "Test employer")).toBeNull();
    expect(jobSchema({ ...job, validThrough: new Date(0) }, "Test employer")).toBeNull();
    expect(activeJob({ ...job, status: "draft" })).toBe(false);
  });
  it("escapes script closing sequences in JSON-LD", () => {
    expect(serializeJsonLd({ title: "</script><script>alert(1)</script>" })).not.toContain("<");
  });
  it("rejects disguised and oversized CV files and traversal paths", () => {
    expect(() => inspectCv(Buffer.from("MZ-malware"), "cv.pdf")).toThrow();
    expect(() => inspectCv(Buffer.alloc(8 * 1024 * 1024 + 1), "cv.pdf")).toThrow();
    expect(() => inspectCv(Buffer.from("not-a-docx"), "cv.docx")).toThrow();
    expect(() => uploadPath("../../mail/passwd")).toThrow();
    expect(inspectCv(Buffer.from("%PDF-1.4\n%%EOF"), "cv.pdf").mime).toBe("application/pdf");
  });
  it("rejects inverted salary and past closing dates", () => {
    const base = {
      companyId: crypto.randomUUID(),
      title: "Test vacancy",
      description: "Real responsibilities and role description. ".repeat(3),
      requirements: "Relevant work experience and skills.",
      category: "Technology",
      emirate: "Dubai",
      employmentType: "FULL_TIME",
      workplace: "On site",
      experienceYears: 1,
      salaryMin: 8000,
      salaryMax: 6000,
      validThrough: new Date(Date.now() + 86400000),
    };
    expect(jobInput.safeParse(base).success).toBe(false);
    expect(
      jobInput.safeParse({ ...base, salaryMax: 9000, validThrough: new Date(0) }).success,
    ).toBe(false);
    expect(jobInput.safeParse({ ...base, salaryMax: 9000 }).success).toBe(true);
  });
});
