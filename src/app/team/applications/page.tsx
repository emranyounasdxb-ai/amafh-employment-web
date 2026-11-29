import { and, count, desc, eq, like, or } from "drizzle-orm";
import Link from "next/link";
import { ThemedSelect } from "@/components/themed-select";
import { Empty, Workspace } from "@/components/workspace";
import { db } from "@/db";
import * as s from "@/db/schema";
import { requireStaff } from "@/lib/access";
import { applicationStatuses } from "@/lib/catalogue";
export default async function Applications({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  await requireStaff();
  const p = await searchParams;
  const q = p.q
    ?.trim()
    .slice(0, 100)
    .replace(/[\\%_]/g, "\\$&");
  const page = Math.max(1, Math.min(10000, Math.floor(Number(p.page) || 1)));
  const where = and(
    q ? or(like(s.user.name, `%${q}%`), like(s.job.title, `%${q}%`)) : undefined,
    p.status ? eq(s.application.status, p.status) : undefined,
  );
  const [rows, total] = await Promise.all([
    db
      .select({ app: s.application, candidate: s.user.name, title: s.job.title })
      .from(s.application)
      .innerJoin(s.user, eq(s.application.candidateId, s.user.id))
      .innerJoin(s.job, eq(s.application.jobId, s.job.id))
      .where(where)
      .orderBy(desc(s.application.createdAt))
      .limit(25)
      .offset((page - 1) * 25),
    db
      .select({ count: count() })
      .from(s.application)
      .innerJoin(s.user, eq(s.application.candidateId, s.user.id))
      .innerJoin(s.job, eq(s.application.jobId, s.job.id))
      .where(where),
  ]);
  const href = (n: number) =>
    `/team/applications?${new URLSearchParams({ ...p, page: String(n) })}`;
  return (
    <Workspace
      title="Follow every application."
      intro="Find a candidate, review a role or filter the recruitment stage."
      team
    >
      <form className="filter-bar" action="/team/applications">
        <label className="field">
          Candidate or role
          <input name="q" defaultValue={p.q} maxLength={100} />
        </label>
        <label className="field" htmlFor="filter-stage">
          Application stage
          <ThemedSelect
            id="filter-stage"
            key={p.status || ""}
            name="status"
            label="Application stage"
            defaultValue={p.status || ""}
            placeholder="All stages"
            options={applicationStatuses.map((s) => ({ value: s, label: s }))}
          />
        </label>
        <button className="button" type="submit">
          Find applications
        </button>
      </form>
      <p className="results-count">{total[0]?.count || 0} applications</p>
      {rows.length ? (
        rows.map((r) => (
          <Link className="record-row" href={`/team/applications/${r.app.id}`} key={r.app.id}>
            <div>
              <strong>{r.candidate}</strong>
              <span>{r.title}</span>
            </div>
            <span className="status">{r.app.status}</span>
          </Link>
        ))
      ) : (
        <Empty title="No matching applications.">
          Try another name, role or recruitment stage.
        </Empty>
      )}
      <nav className="pagination" aria-label="Application pages">
        {page > 1 && <Link href={href(page - 1)}>Previous page</Link>}
        {page * 25 < (total[0]?.count || 0) && <Link href={href(page + 1)}>Next page</Link>}
      </nav>
    </Workspace>
  );
}
