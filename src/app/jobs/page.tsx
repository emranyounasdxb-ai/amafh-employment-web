import type { Metadata } from "next";
import Link from "next/link";
import { JobList } from "@/components/job-list";
import { Search } from "@/components/search";
import { categories, employmentTypes, human, listJobs } from "@/lib/catalogue";
export const dynamic = "force-dynamic";
type SearchParams = {
  q?: string;
  emirate?: string;
  category?: string;
  page?: string;
  type?: string;
  workplace?: string;
  salary?: string;
  sort?: string;
};
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  const p = await searchParams;
  return {
    title: "Jobs in the UAE",
    description:
      "Find current UAE jobs managed by AMAFH. Filter by role, emirate, employment type or salary. Read the requirements and apply online.",
    alternates: { canonical: "/jobs" },
    ...(Object.keys(p).length ? { robots: { index: false, follow: true } } : {}),
  };
}
export default async function Jobs({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const { rows, total, page } = await listJobs({ ...params, page: Number(params.page) || 1 });
  const href = (page: number) => `/jobs?${new URLSearchParams({ ...params, page: String(page) })}`;
  return (
    <div className="page container">
      <div className="page-intro">
        <h1>
          Find a job
          <br />
          in the UAE.
        </h1>
        <p>
          Search current vacancies. Check the duties, location and closing date before you apply.
        </p>
      </div>
      <Search q={params.q} emirate={params.emirate} />
      <div className="catalogue">
        <aside>
          <form action="/jobs" className="form-stack">
            <h2>Refine your search</h2>
            <input type="hidden" name="q" value={params.q || ""} />
            <input type="hidden" name="emirate" value={params.emirate || ""} />
            <label className="field">
              Category
              <select name="category" defaultValue={params.category || ""}>
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="field">
              Employment type
              <select
                name="type"
                aria-label="Employment type filter"
                defaultValue={params.type || ""}
              >
                <option value="">All types</option>
                {employmentTypes.map((t) => (
                  <option key={t} value={t}>
                    {human(t)}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Workplace
              <select name="workplace" defaultValue={params.workplace || ""}>
                <option value="">All workplaces</option>
                <option>On site</option>
                <option>Hybrid</option>
              </select>
            </label>
            <label className="field">
              Minimum monthly salary (AED)
              <input
                name="salary"
                type="number"
                min={0}
                max={1000000}
                defaultValue={params.salary || ""}
              />
            </label>
            <label className="field">
              Sort results
              <select name="sort" defaultValue={params.sort || "newest"}>
                <option value="newest">Newest vacancies</option>
                <option value="salary">Highest salary</option>
                <option value="closing">Closing soon</option>
              </select>
            </label>
            <button className="button quiet" type="submit">
              Update results
            </button>
            <Link href="/jobs">Clear filters</Link>
          </form>
        </aside>
        <section aria-label="Job results">
          <p className="results-count">
            {total} {total === 1 ? "vacancy" : "vacancies"}
            {params.q ? ` for “${params.q.slice(0, 100)}”` : ""}
          </p>
          <JobList rows={rows} />
          <nav className="pagination" aria-label="Results pages">
            {page > 1 && (
              <Link className="button quiet" href={href(page - 1)}>
                Previous page
              </Link>
            )}
            {page * 12 < total && (
              <Link className="button quiet" href={href(page + 1)}>
                Next page
              </Link>
            )}
          </nav>
        </section>
      </div>
    </div>
  );
}
