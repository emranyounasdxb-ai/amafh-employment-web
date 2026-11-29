import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMark } from "@/components/brand-mark";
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
                <li key={d}>
                  <BrandMark className="brand-list-mark" />
                  {d}
                </li>
              ))}
            </ul>
          )}
          <p>{item.nextStep}</p>
          <div className="service-actions">
            <Link href="/employer" className="button">
              {item.cta}
            </Link>
            <Link href="/contact" className="text-link">
              Contact the AMAFH team
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      {detailDepth[item.slug] && (
        <>
          <PageSections sections={detailDepth[item.slug].sections} />
          <PageQuestions
            questions={detailDepth[item.slug].questions}
            image={item.slug === "pro-services" ? "interview" : "contact"}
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
