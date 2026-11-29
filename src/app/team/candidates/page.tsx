import { count, desc, eq, like, or } from "drizzle-orm";
import Link from "next/link";
import { Empty, Workspace } from "@/components/workspace";
import { db } from "@/db";
import { candidateProfile, user } from "@/db/schema";
import { requireStaff } from "@/lib/access";
export default async function Candidates({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  await requireStaff();
  const p = await searchParams;
  const q = p.q
    ?.trim()
    .slice(0, 100)
    .replace(/[\\%_]/g, "\\$&");
  const page = Math.max(1, Math.min(10000, Math.floor(Number(p.page) || 1)));
  const where = q
    ? or(
        like(user.name, `%${q}%`),
        like(candidateProfile.skills, `%${q}%`),
        like(candidateProfile.headline, `%${q}%`),
      )
    : undefined;
  const [rows, total] = await Promise.all([
    db
      .select({ profile: candidateProfile, name: user.name })
      .from(candidateProfile)
      .innerJoin(user, eq(candidateProfile.userId, user.id))
      .where(where)
      .orderBy(desc(candidateProfile.updatedAt))
      .limit(25)
      .offset((page - 1) * 25),
    db
      .select({ count: count() })
      .from(candidateProfile)
      .innerJoin(user, eq(candidateProfile.userId, user.id))
      .where(where),
  ]);
  const href = (n: number) => `/team/candidates?${new URLSearchParams({ ...p, page: String(n) })}`;
  return (
    <Workspace
      title="Candidate profiles"
      intro="Search the private candidate directory by name, skills or headline."
      team
    >
      <form className="filter-bar" action="/team/candidates">
        <label className="field">
          Name, skill or headline
          <input name="q" defaultValue={p.q} maxLength={100} />
        </label>
        <button className="button" type="submit">
          Find candidates
        </button>
      </form>
      <p className="results-count">{total[0]?.count || 0} candidate profiles</p>
      {rows.length ? (
        rows.map((r) => (
          <Link
            href={`/team/candidates/${r.profile.userId}`}
            className="record-row"
            key={r.profile.userId}
          >
            <div>
              <strong>{r.name}</strong>
              <span>{r.profile.headline}</span>
              <span>{r.profile.skills}</span>
            </div>
            <span>{r.profile.emirate}</span>
          </Link>
        ))
      ) : (
        <Empty title="No matching profiles.">
          Candidate profiles appear after a person saves their details.
        </Empty>
      )}
      <nav className="pagination" aria-label="Candidate pages">
        {page > 1 && <Link href={href(page - 1)}>Previous page</Link>}
        {page * 25 < (total[0]?.count || 0) && <Link href={href(page + 1)}>Next page</Link>}
      </nav>
    </Workspace>
  );
}
