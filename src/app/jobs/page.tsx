import { ArrowUpRight, Briefcase } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { JobList } from "@/components/job-list";
import { PageQuestions, PageSections } from "@/components/page-sections";
import { Search } from "@/components/search";
import { ThemedSelect } from "@/components/themed-select";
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
    <div className="page container jobs-page">
      <div className="page-intro jobs-intro">
        <div>
          <p className="section-label">Your next chapter</p>
          <h1>
            Find a job
            <br />
            in the UAE.
          </h1>
          <p>
            Search current vacancies. Check the duties, location and closing date before you apply.
          </p>
        </div>
        <div className="jobs-intro-graphic" aria-hidden="true">
          <span className="jobs-orbit" />
          <Briefcase size={80} weight="light" />
          <span className="jobs-graphic-arrow">
            <ArrowUpRight size={40} />
          </span>
        </div>
      </div>
      <Search q={params.q} emirate={params.emirate} />
      <div className="catalogue">
        <aside>
          <form action="/jobs" className="form-stack">
            <h2>Refine your search</h2>
            <input type="hidden" name="q" value={params.q || ""} />
            <input type="hidden" name="emirate" value={params.emirate || ""} />
            <label className="field" htmlFor="filter-category">
              Category
              <ThemedSelect
                id="filter-category"
                key={params.category || ""}
                name="category"
                label="Category"
                defaultValue={params.category || ""}
                placeholder="All categories"
                options={categories.map((c) => ({ value: c, label: c }))}
              />
            </label>
            <label className="field" htmlFor="filter-type">
              Employment type
              <ThemedSelect
                id="filter-type"
                key={params.type || ""}
                name="type"
                label="Employment type filter"
                defaultValue={params.type || ""}
                placeholder="All types"
                options={employmentTypes.map((t) => ({ value: t, label: human(t) }))}
              />
            </label>
            <label className="field" htmlFor="filter-workplace">
              Workplace
              <ThemedSelect
                id="filter-workplace"
                key={params.workplace || ""}
                name="workplace"
                label="Workplace"
                defaultValue={params.workplace || ""}
                placeholder="All workplaces"
                options={[
                  { value: "On site", label: "On site" },
                  { value: "Hybrid", label: "Hybrid" },
                ]}
              />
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
            <label className="field" htmlFor="filter-sort">
              Sort results
              <ThemedSelect
                id="filter-sort"
                key={params.sort || "newest"}
                name="sort"
                label="Sort results"
                defaultValue={params.sort || "newest"}
                placeholder="All results"
                options={[
                  { value: "newest", label: "Newest vacancies" },
                  { value: "salary", label: "Highest salary" },
                  { value: "closing", label: "Closing soon" },
                ]}
              />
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
      <PageSections
        sections={[
          {
            title: "Make your search work for you.",
            image: "candidate",
            paragraphs: [
              "Start with the work you know or the kind of role you want next. Search a job title or a useful keyword, then choose the emirate where you would like to work. The filters let you narrow the results by category, employment type and workplace.",
              "Read the full vacancy before applying. The description, experience requirements and closing date help you decide whether it is a useful match. If no suitable role is open, a candidate profile lets you prepare your CV and information for a future application.",
            ],
          },
          {
            title: "Keep your experience ready.",
            image: "interview",
            paragraphs: [
              "Your candidate account stores the profile and CV used for applications. Add clear contact information and describe the experience relevant to your search. Upload a PDF or DOCX document up to 8 MB and check that it is the version you want the team to review.",
              "You can save a job to return to later. You can also create a job alert in your dashboard. An alert is optional and can be removed when your plans change. Application and interview updates appear in the candidate workspace.",
            ],
          },
        ]}
      />
      <PageQuestions
        questions={[
          [
            "Do I need an account to search?",
            "No. You can browse published vacancies without signing in. A verified candidate account is needed to send an application.",
          ],
          [
            "Why are no jobs showing?",
            "There may be no published vacancies that match the selected filters. Clear the filters or try another search. The website does not display sample jobs as real opportunities.",
          ],
          [
            "Can I apply for a closed vacancy?",
            "No. Closed vacancies stop accepting applications. Browse the current listings for other roles that fit your experience.",
          ],
        ]}
      />
    </div>
  );
}
