import type { Metadata } from "next";
import { requireStaff } from "@/lib/access";
export const metadata: Metadata = {
  title: "AMAFH recruitment desk",
  robots: { index: false, follow: false },
};
export default async function TeamLayout({ children }: { children: React.ReactNode }) {
  await requireStaff();
  return children;
}
