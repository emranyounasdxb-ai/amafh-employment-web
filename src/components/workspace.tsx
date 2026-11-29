import Image from "next/image";
import Link from "next/link";
import { currentUser } from "@/lib/access";
import { scene } from "@/lib/imagery";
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
        <div className="workspace-photo">
          <Image
            src={scene(team ? "team" : "candidate").src}
            alt={scene(team ? "team" : "candidate").alt}
            fill
            sizes="(max-width: 760px) 100vw, 22vw"
          />
        </div>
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
      <img className="empty-brand-mark" src="/brand/mark.svg" width="48" height="48" alt="" />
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
