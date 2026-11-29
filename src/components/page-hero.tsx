import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { EditorialImage as Image } from "@/components/editorial-image";
import { scene } from "@/lib/imagery";

export function PageHero({
  title,
  description,
  section,
  back,
}: {
  title: string;
  description: string;
  section: string;
  back?: string;
}) {
  const photo = scene(
    (
      {
        about: "team",
        services: "team",
        industries: "safety",
        employers: "employer",
        contact: "contact",
        faq: "interview",
        privacy: "privacy",
        terms: "documents",
        "policy-library": "responsibility",
        "cookies-policy": "technology",
        "manpower-supply": "construction",
        "hr-support": "hr",
        "payroll-support": "payroll",
        "pro-services": "pro",
        "cleaning-facilities": "facilities",
        "transport-logistics": "logistics",
      } as Record<string, string>
    )[section] || section,
  );
  return (
    <div
      className={`page-intro designed-intro ${photo ? "intro-with-image" : "intro-typographic"}`}
    >
      <div data-reveal="up">
        <p className="section-label">
          {back ? <Link href={`/${back}`}>Explore {back}</Link> : "AMAFH Employment"}
        </p>
        <h1>{title}</h1>
        <p>{description}</p>
        {photo && (
          <Link
            href={
              section === "employers"
                ? "/employer"
                : section === "contact"
                  ? "mailto:hr@amafhemployment.ae"
                  : "/contact"
            }
            className="text-link"
          >
            {section === "employers"
              ? "Register your company"
              : section === "contact"
                ? "Email our team"
                : "Let’s talk"}
            <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        )}
      </div>
      {photo && (
        <div className="page-hero-art" data-reveal="scale">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 760px) 100vw, 40vw"
            priority
          />
          <BrandMark className="page-art-mark" />
          <span className="page-art-note">People make the difference.</span>
        </div>
      )}
      {!photo && (
        <div className="intro-line-art" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
    </div>
  );
}
