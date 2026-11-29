import { policyDetail } from "./policy-detail";
import { policyDrafts } from "./policy-drafts";
export const policyCategories = [
  "Corporate Responsibility Policies",
  "ESG Accreditations and Certifications",
  "Health & Safety Policies",
  "Security & Continuity Policies",
  "Sustainability Policies",
] as const;
export const policyCatalogue = [
  [0, "Anti bribery & Competition Policy"],
  [0, "Anti Harassment, Discrimination and Bullying Policy"],
  [0, "Corporate Social Responsibility (CSR) Policy"],
  [0, "Ethical Conduct Policy"],
  [0, "Equity, Diversity & Inclusion Policy"],
  [0, "Anti Slavery and Human Trafficking Statement"],
  [0, "Quality Policy Statement"],
  [0, "Human Rights Policy Statement"],
  [0, "Whistleblowing Policies: External"],
  [0, "Anti Facilitation of Tax Evasion"],
  [1, "CDP Score Report: Climate Change"],
  [1, "CDP Verification Letter"],
  [1, "FTSE4Good Certificate"],
  [2, "Health & Safety Policy Manual"],
  [2, "Health & Safety Policy Statement"],
  [2, "HS&E Training Record 1"],
  [2, "HS&E Training Record 2"],
  [2, "Safety Scheme in Procurement (SSiP) Certificate"],
  [3, "Business Continuity Statement"],
  [3, "Environmental Management System Certificate (ISO 14001)"],
  [3, "Physical Security Policy Statement"],
  [3, "Quality Management System Certificate (ISO 9001)"],
  [3, "Information Security Management System Certificate (ISO 27001)"],
  [3, "Cyber Essentials Certificate"],
  [3, "Privacy Policy"],
  [4, "Energy Policy Statement"],
  [4, "Environmental Policy Statement"],
  [4, "Environmental Code of Practice (Suppliers)"],
  [4, "Environmental Suppliers: Legal Compliance Verification"],
  [4, "Sustainable Procurement Policy Statement"],
  [4, "Sustainability Policy Statement"],
  [4, "Carbon Reduction Plan"],
] as const;
export function policySlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
export function draftPolicyBody(title: string, _category: string) {
  const index = policyCatalogue.findIndex(([, name]) => name === title);
  if (index < 0 || !policyDrafts[index])
    throw new Error("A separate content draft is required for this policy page.");
  return [
    policyDrafts[index],
    ...(policyDetail[index] || []).map((section) => `## ${section.heading}\n\n${section.text}`),
  ].join("\n\n");
}
