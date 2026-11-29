import { ArrowUpRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { human, type Job, salaryLabel } from "@/lib/catalogue";
import { Empty } from "./workspace";
export function JobList({ rows }: { rows: { job: Job; companyName: string }[] }) {
  return rows.length ? (
    <div className="job-list">
      {rows.map(({ job: j, companyName }) => (
        <article className="job-row" key={j.id}>
          <div>
            <h3>
              <Link href={`/jobs/${j.slug}`}>{j.title}</Link>
            </h3>
            <p>{companyName}</p>
          </div>
          <div className="job-meta">
            <span>
              <MapPin size={18} aria-hidden="true" />
              {j.emirate}
            </span>
            <span>{human(j.employmentType)}</span>
            <span>{salaryLabel(j)}</span>
          </div>
          <Link className="job-arrow" href={`/jobs/${j.slug}`} aria-label={`View ${j.title}`}>
            <ArrowUpRight size={28} aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  ) : (
    <Empty title="No matching jobs right now." href="/register" label="Create your profile">
      Try another role or location. Save your profile for later.
    </Empty>
  );
}
