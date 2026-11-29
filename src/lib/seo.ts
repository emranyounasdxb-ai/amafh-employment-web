import type { Job } from "./catalogue";
import { activeJob } from "./catalogue";
export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}
export function jobSchema(j: Job, companyName: string) {
  if (!activeJob(j) || !j.publishedAt) return null;
  const escapeHtml = (v: string) =>
    v
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll("\n", "<br>");
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: j.title,
    description: `<p>${escapeHtml(j.description)}</p><p>${escapeHtml(j.requirements)}</p>`,
    identifier: { "@type": "PropertyValue", name: "AMAFH Employment", value: j.id },
    datePosted: j.publishedAt.toISOString(),
    validThrough: j.validThrough.toISOString(),
    employmentType: j.employmentType,
    hiringOrganization: { "@type": "Organization", name: companyName },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: j.emirate,
        addressRegion: j.emirate,
        addressCountry: "AE",
      },
    },
    directApply: true,
    ...(j.salaryMin && j.salaryMax
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "AED",
            value: {
              "@type": "QuantitativeValue",
              minValue: j.salaryMin,
              maxValue: j.salaryMax,
              unitText: "MONTH",
            },
          },
        }
      : {}),
  };
}
