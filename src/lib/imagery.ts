export const imagery: Record<string, { src: string; alt: string }> = {
  recruitment: {
    src: "/images/generated/recruitment.webp",
    alt: "Illustrative recruitment conversation in a Dubai workplace",
  },
  construction: {
    src: "/images/generated/construction.webp",
    alt: "Illustrative site engineer and supervisor discussing a UAE construction project",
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
  return imagery[aliases[name] || name] || imagery.recruitment;
}
