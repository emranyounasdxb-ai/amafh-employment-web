import Image from "next/image";
import Link from "next/link";
import { currentUser } from "@/lib/access";
import { scene } from "@/lib/imagery";
import { SignOut } from "./auth-form";
import { WorkspaceNav } from "./workspace-nav";
export async function Workspace({
  title,
  intro,
  children,
  team = false,
  image = "candidate",
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
  team?: boolean;
  image?: "candidate" | "employer";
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
            src={scene(team ? "team" : image).src}
            alt={scene(team ? "team" : image).alt}
            fill
            sizes="(max-width: 760px) 100vw, 22vw"
          />
        </div>
      </div>
      <WorkspaceNav team={team} admin={user?.role === "admin"} />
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
