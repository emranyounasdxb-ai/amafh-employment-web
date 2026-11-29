export const imagery: Record<string, { src: string; alt: string }> = {
  recruitment: {
    src: "/images/generated/recruitment-v2.webp",
    alt: "Illustrative recruitment conversation in a Dubai workplace",
  },
  construction: {
    src: "/images/generated/construction-v2.webp",
    alt: "Illustrative site engineer and supervisor discussing a UAE construction project",
  },
  employer: {
    src: "/images/generated/employer-v2.webp",
    alt: "Illustrative business owner and operations lead planning a team in Dubai",
  },
  hr: {
    src: "/images/generated/hr-v2.webp",
    alt: "Illustrative HR colleagues discussing employee onboarding",
  },
  portrait: {
    src: "/images/generated/portrait-v2.webp",
    alt: "Illustrative portrait of a professional in a Dubai workplace",
  },
  payroll: {
    src: "/images/generated/payroll-v2.webp",
    alt: "Illustrative finance colleagues checking payroll records",
  },
  pro: {
    src: "/images/generated/pro-v2.webp",
    alt: "Illustrative document coordination consultation in Dubai",
  },
  documents: {
    src: "/images/generated/documents-v3.webp",
    alt: "Illustrative arrangement of work documents and a charcoal document wallet",
  },
  security: {
    src: "/images/generated/security-v2.webp",
    alt: "Illustrative security officer and site coordinator reviewing a shift brief",
  },
  facilities: {
    src: "/images/generated/facilities-v2.webp",
    alt: "Illustrative facilities staff checking a workplace together",
  },
  logistics: {
    src: "/images/generated/logistics-v2.webp",
    alt: "Illustrative logistics colleagues reviewing a tablet beside UAE loading bays",
  },
  warehouse: {
    src: "/images/generated/warehouse-v2.webp",
    alt: "Illustrative warehouse colleagues checking inventory in a marked aisle",
  },
  safety: {
    src: "/images/generated/safety-v2.webp",
    alt: "Illustrative site induction with a supervisor and workers wearing protective equipment",
  },
  onboarding: {
    src: "/images/generated/onboarding-v2.webp",
    alt: "Illustrative first day introduction between a coordinator and a new colleague",
  },
  interview: {
    src: "/images/generated/interview-v2.webp",
    alt: "Illustrative conversation between a candidate and a recruiter",
  },
  candidate: {
    src: "/images/generated/candidate-v2.webp",
    alt: "Illustrative job seeker preparing a CV in a Dubai coworking space",
  },
  contact: {
    src: "/images/generated/contact-v2.webp",
    alt: "Illustrative support coordinator listening to an enquiry",
  },
  office: {
    src: "/images/generated/office-v2.webp",
    alt: "Illustrative Dubai reception and meeting area",
  },
  privacy: {
    src: "/images/generated/privacy-v2.webp",
    alt: "Illustrative document case and lock representing private recruitment records",
  },
  sustainability: {
    src: "/images/generated/sustainability-v2.webp",
    alt: "Illustrative reusable office materials and a plant in natural daylight",
  },
  responsibility: {
    src: "/images/generated/responsibility-v2.webp",
    alt: "Illustrative colleagues sharing a respectful workplace conversation",
  },
  technology: {
    src: "/images/generated/technology-v2.webp",
    alt: "Illustrative laptop and document folder on a quiet work desk",
  },
  team: {
    src: "/images/generated/team-v2.webp",
    alt: "Illustrative group of professionals discussing work at a standing table",
  },
  brand: {
    src: "/images/generated/brand-v2.webp",
    alt: "Abstract fuchsia ribbon sculpture on a warm ivory plinth",
  },
};
export function scene(name: string) {
  const aliases: Record<string, string> = {
    "manpower-supply": "construction",
    "hr-support": "hr",
    "payroll-support": "payroll",
    "pro-services": "pro",
    "cleaning-facilities": "facilities",
    "transport-logistics": "logistics",
    staffing: "construction",
  };
  const image = imagery[aliases[name] || name];
  if (!image) throw new Error(`Missing editorial image: ${name}`);
  return image;
}
