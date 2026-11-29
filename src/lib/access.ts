import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "./auth";
export function isStaff(role: string | null | undefined) {
  return role === "admin" || role === "recruiter";
}
export async function currentUser() {
  const user = (await auth.api.getSession({ headers: await headers() }))?.user;
  return user ? { ...user, role: user.role || "candidate" } : null;
}
export async function requireUser() {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  return user;
}
export async function requireStaff() {
  const user = await requireUser();
  if (!isStaff(user.role)) notFound();
  return user;
}
export function canPublish(role: string | null | undefined) {
  return role === "admin";
}
