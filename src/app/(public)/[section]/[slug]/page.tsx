import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { PageQuestions, PageSections } from "@/components/page-sections";
import { industries, services } from "@/lib/content";
import { detailDepth } from "@/lib/page-depth";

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
    <article className="page container public-page public-detail">
      <PageHero
        title={`${item.title} in the UAE.`}
        description={item.intro}
        section={item.slug}
        back={section}
      />
      <div className="editorial-split" data-reveal="up">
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
      {detailDepth[item.slug] && (
        <>
          <PageSections sections={detailDepth[item.slug].sections} />
          <PageQuestions
            questions={detailDepth[item.slug].questions}
            image={item.slug === "construction" ? "safety" : "contact"}
          />
        </>
      )}
      <div className="notice">
        <strong>Looking for a job?</strong>
        <p>
          <Link href="/jobs">Browse UAE vacancies</Link> and apply from your candidate account.
        </p>
      </div>
    </article>
  );
}
