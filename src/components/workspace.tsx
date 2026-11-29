import Link from "next/link";
import { currentUser } from "@/lib/access";
import { SignOut } from "./auth-form";
export async function Workspace({
  title,
  intro,
  children,
  team = false,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
  team?: boolean;
}) {
  const user = team ? await currentUser() : null;
  return (
    <div className="workspace container">
      <div className="workspace-head">
        <div>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <SignOut />
      </div>
      <nav aria-label="Workspace navigation" className="workspace-nav">
        {team ? (
          <>
            <Link href="/team">Recruitment desk</Link>
            <Link href="/team/applications">Applications</Link>
            <Link href="/team/candidates">Candidates</Link>
            <Link href="/team/jobs/new">Create vacancy</Link>
            <Link href="/team/policies">Policy pages</Link>
            {user?.role === "admin" && <Link href="/team/settings">Administration</Link>}
          </>
        ) : (
          <>
            <Link href="/dashboard">Candidate dashboard</Link>
            <Link href="/employer">Employer workspace</Link>
          </>
        )}
        <Link href="/jobs">Public vacancies</Link>
      </nav>
      {children}
    </div>
  );
}
export function Empty({
  title,
  children,
  href,
  label,
}: {
  title: string;
  children: React.ReactNode;
  href?: string;
  label?: string;
}) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{children}</p>
      {href && (
        <Link href={href} className="text-link">
          {label}
        </Link>
      )}
    </div>
  );
}
