import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Workspace } from "@/components/workspace";
import { db } from "@/db";
import { candidateProfile, user } from "@/db/schema";
import { requireStaff } from "@/lib/access";
export default async function Candidate({ params }: { params: Promise<{ id: string }> }) {
  await requireStaff();
  const { id } = await params;
  const [r] = await db
    .select({ profile: candidateProfile, user })
    .from(candidateProfile)
    .innerJoin(user, eq(candidateProfile.userId, user.id))
    .where(eq(user.id, id));
  if (!r) notFound();
  return (
    <Workspace title={r.user.name} intro={r.profile.headline} team>
      <div className="prose">
        <h2>Candidate profile</h2>
        <dl>
          <dt>Contact</dt>
          <dd>
            {r.user.email}
            <br />
            {r.profile.phone}
          </dd>
          <dt>Location</dt>
          <dd>{r.profile.emirate}</dd>
          <dt>Experience</dt>
          <dd>{r.profile.experienceYears} years</dd>
          <dt>Skills</dt>
          <dd>{r.profile.skills}</dd>
        </dl>
        <h2>About their experience</h2>
        <p className="pre-wrap">{r.profile.summary}</p>
        {r.profile.cvFileId && (
          <Link href={`/api/files/${r.profile.cvFileId}`} className="button quiet">
            Download current CV
          </Link>
        )}
      </div>
    </Workspace>
  );
}
