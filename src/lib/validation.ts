import { z } from "zod";
import { categories, emirates, employmentTypes } from "./catalogue";

const line = (min: number, max: number) => z.string().trim().min(min).max(max);
export const profileInput = z.object({
  phone: line(6, 40),
  emirate: z.enum(emirates),
  headline: line(3, 160),
  summary: line(10, 4000),
  skills: line(2, 1000),
  experienceYears: z.coerce.number().int().min(0).max(60),
});
export const companyInput = z.object({
  name: line(3, 180),
  phone: line(6, 40),
  industry: line(2, 100),
  emirate: z.enum(emirates),
  description: line(20, 4000),
  website: z
    .union([
      z.literal(""),
      z.url().refine((v) => /^https?:\/\//.test(v), "Use an HTTP or HTTPS website address."),
    ])
    .transform((v) => v || null),
});
export const hiringInput = z.object({
  title: line(3, 150),
  emirate: z.enum(emirates),
  category: z.enum(categories),
  headcount: z.coerce.number().int().min(1).max(10000),
  description: line(30, 10000),
});
export const jobInput = z
  .object({
    companyId: z.uuid(),
    title: line(3, 150),
    description: line(50, 15000),
    requirements: line(20, 10000),
    category: z.enum(categories),
    emirate: z.enum(emirates),
    employmentType: z.enum(employmentTypes),
    workplace: z.enum(["On site", "Hybrid"]),
    experienceYears: z.coerce.number().int().min(0).max(60),
    salaryMin: z.coerce.number().int().min(0).max(1000000),
    salaryMax: z.coerce.number().int().min(0).max(1000000),
    validThrough: z.coerce
      .date()
      .refine(
        (d) => d > new Date() && d.getTime() < Date.now() + 366 * 86400000,
        "Choose a closing date within the next year.",
      ),
  })
  .refine(
    (j) =>
      j.salaryMax >= j.salaryMin && ((j.salaryMin === 0 && j.salaryMax === 0) || j.salaryMin > 0),
    "Enter a valid salary range, or leave both amounts at zero.",
  );
export function parseForm<T>(schema: z.ZodType<T>, form: FormData): T {
  const result = schema.safeParse(Object.fromEntries(form));
  if (!result.success)
    throw new Error(result.error.issues.map((i) => `${i.path.join(" ")}: ${i.message}`).join(". "));
  return result.data;
}
