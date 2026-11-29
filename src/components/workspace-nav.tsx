"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function WorkspaceNav({ team, admin }: { team: boolean; admin: boolean }) {
  const pathname = usePathname();
  const links = team
    ? [
        ["/team", "Recruitment desk"],
        ["/team/applications", "Applications"],
        ["/team/candidates", "Candidates"],
        ["/team/jobs/new", "Create vacancy"],
        ["/team/policies", "Policy pages"],
        ...(admin ? [["/team/settings", "Administration"]] : []),
      ]
    : [
        ["/dashboard", "Candidate dashboard"],
        ["/employer", "Employer workspace"],
      ];
  return (
    <nav aria-label="Workspace navigation" className="workspace-nav">
      {[...links, ["/jobs", "Public vacancies"]].map(([href, label]) => {
        const active = pathname === href || (href !== "/team" && pathname.startsWith(`${href}/`));
        return (
          <Link href={href} key={href} aria-current={active ? "page" : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
