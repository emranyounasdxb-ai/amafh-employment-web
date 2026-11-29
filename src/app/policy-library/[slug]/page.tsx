import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EditorialImage as Image } from "@/components/editorial-image";
import { ReadingLayout } from "@/components/reading-layout";
import { db } from "@/db";
import { policyPage } from "@/db/schema";
import { currentUser, isStaff } from "@/lib/access";
import { scene } from "@/lib/imagery";

const getPage = cache(async (slug: string) => {
  const [page] = await db.select().from(policyPage).where(eq(policyPage.slug, slug));
  if (!page) return null;
  if (page.status !== "published" && !isStaff((await currentUser())?.role)) return null;
  return page;
});
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPage(slug);
  if (!p) return { title: "Policy unavailable", robots: { index: false } };
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/policy-library/${slug}` },
    ...(p.status !== "published" ? { robots: { index: false, follow: false } } : {}),
  };
}
export default async function Policy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPage(slug);
  if (!p) notFound();
  const photo = scene(
    p.category.includes("Sustainability") || p.category.includes("ESG")
      ? "sustainability"
      : p.category.includes("Safety")
        ? "safety"
        : p.category.includes("Security")
          ? "privacy"
          : "responsibility",
  );
  return (
    <article className="page container">
      <Link href="/policy-library" className="text-link">
        Back to Policy Library
      </Link>
      <header className="policy-title">
        <h1>{p.title}</h1>
        <p>{p.category}</p>
        <p className="muted">
          Version {p.version} / Updated {p.updatedAt.toLocaleDateString("en-AE")}
        </p>
      </header>
      <div className="policy-illustration">
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 80vw" />
      </div>
      {p.status !== "published" && (
        <p className="notice">
          Draft for AMAFH review. This page is not a published company policy or certification.
        </p>
      )}
      <ReadingLayout>
        {[...p.body.matchAll(/\S[\s\S]*?(?=\n\s*\n|$)/g)].map((match) =>
          match[0].startsWith("## ") ? (
            <h2 key={match.index}>{match[0].slice(3)}</h2>
          ) : (
            <p className="pre-wrap" key={match.index}>
              {match[0]}
            </p>
          ),
        )}
      </ReadingLayout>
    </article>
  );
}
