import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, services } from "@/lib/content";

async function content(params: Promise<{ section: string; slug: string }>) {
  const { section, slug } = await params;
  const item =
    section === "services"
      ? services.find((s) => s.slug === slug)
      : section === "industries"
        ? industries.find((i) => i.slug === slug)
        : null;
  if (!item) notFound();
  return { item, section };
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}): Promise<Metadata> {
  const { item, section } = await content(params);
  return {
    title: `${item.title} in the UAE`,
    description: item.intro,
    alternates: { canonical: `/${section}/${item.slug}` },
  };
}
export default async function Detail({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}) {
  const { item, section } = await content(params);
  return (
    <article className="page container">
      <Link href={`/${section}`} className="text-link">
        Back to {section}
      </Link>
      <div className="page-intro detail-intro">
        <h1>
          {item.title}
          <br />
          in the UAE.
        </h1>
        <p>{item.intro}</p>
      </div>
      <div className="editorial-split">
        <h2>{item.heading}</h2>
        <div className="prose">
          <p>{item.body}</p>
          {"roles" in item && <p>{item.roles}</p>}
          {"details" in item && (
            <ul className="service-points">
              {item.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          )}
          <p>{item.nextStep}</p>
          <Link href="/employer" className="button">
            {item.cta}
          </Link>
          <p>
            <Link href="/contact">Contact the AMAFH team</Link>
          </p>
        </div>
      </div>
      <div className="notice">
        <strong>Looking for a job?</strong>
        <p>
          <Link href="/jobs">Browse UAE vacancies</Link> and apply from your candidate account.
        </p>
      </div>
    </article>
  );
}
