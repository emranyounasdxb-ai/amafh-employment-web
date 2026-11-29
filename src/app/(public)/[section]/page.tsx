import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialImage as Image } from "@/components/editorial-image";
import { PageHero } from "@/components/page-hero";
import { PageQuestions, PageSections } from "@/components/page-sections";
import { ReadingLayout } from "@/components/reading-layout";
import { faq, industries, services } from "@/lib/content";
import { scene } from "@/lib/imagery";
import { overviewDepth } from "@/lib/page-depth";

// Owner's writing guide: docs/human-content-writing-instructions.md.
const pages: Record<string, { title: string; seo: string; description: string }> = {
  about: {
    title: "Recruitment built around people.",
    seo: "About AMAFH Employment in Dubai",
    description:
      "AMAFH Employment Services L.L.C supports job seekers and businesses with recruitment enquiries in the UAE.",
  },
  services: {
    title: "Recruitment support for UAE businesses.",
    seo: "Recruitment, Manpower & HR Services in the UAE",
    description:
      "Discuss recruitment, manpower supply, HR support, payroll administration or PRO services with the AMAFH team in Dubai.",
  },
  industries: {
    title: "Staffing for your industry.",
    seo: "Industry Recruitment & Staffing in the UAE",
    description:
      "Share hiring needs for construction, security, cleaning, facilities, transport or logistics roles with AMAFH Employment.",
  },
  employers: {
    title: "Find staff for your UAE business.",
    seo: "Hire Staff in the UAE",
    description:
      "Register your company with AMAFH. After approval, send hiring requests and follow their progress from your employer account.",
  },
  contact: {
    title: "Talk to the AMAFH team.",
    seo: "Contact AMAFH Employment in Dubai",
    description:
      "Call +971 4 611 3100 or email hr@amafhemployment.ae for recruitment, staffing or account enquiries.",
  },
  faq: {
    title: "Questions about jobs and hiring.",
    seo: "Job Applications & Employer Account FAQs",
    description:
      "Find answers about AMAFH accounts, CV uploads, applications, job alerts and company registration.",
  },
  privacy: {
    title: "Privacy Policy",
    seo: "Privacy Policy",
    description:
      "Read how the AMAFH portal uses account details, CVs and recruitment records. Find out how to make a privacy request.",
  },
  terms: {
    title: "Website terms",
    seo: "Website Terms",
    description:
      "Read the terms for AMAFH candidate accounts, employer registration, vacancies and online applications.",
  },
};
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  if (!pages[section]) notFound();
  return {
    title: pages[section].seo,
    description: pages[section].description,
    alternates: { canonical: `/${section}` },
  };
}
export default async function PublicPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const page = pages[section];
  if (!page) notFound();
  return (
    <div className={`page container public-page public-${section}`}>
      <PageHero title={page.title} description={page.description} section={section} />
      {section === "services" && (
        <>
          <div className="service-index">
            {services.map((s, i) => (
              <Link
                className="service-row"
                href={`/services/${s.slug}`}
                key={s.slug}
                data-reveal="up"
              >
                <span className="service-number">{String(i + 1).padStart(2, "0")}</span>
                <span className="service-row-photo">
                  <Image
                    src={scene(s.slug).src}
                    alt={scene(s.slug).alt}
                    fill
                    sizes="(max-width: 760px) 30vw, 140px"
                  />
                </span>
                <h2>{s.title}</h2>
                <p>{s.intro}</p>
                <span className="text-link">View service</span>
              </Link>
            ))}
          </div>
          <p className="notice">
            The team will confirm the scope and terms for the service you need.
          </p>
        </>
      )}
      {section === "industries" && (
        <div className="industry-list">
          {industries.map((i) => (
            <Link href={`/industries/${i.slug}`} key={i.slug} data-reveal="up">
              <div className="industry-index-photo">
                <Image
                  src={scene(i.slug).src}
                  alt={scene(i.slug).alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 40vw"
                />
              </div>
              <h2>{i.title}</h2>
              <p>{i.intro}</p>
              <span className="text-link">View staffing information</span>
            </Link>
          ))}
        </div>
      )}
      {section === "about" && (
        <>
          <div className="editorial-split" data-reveal="up">
            <h2>
              For the person applying.
              <br />
              For the team hiring.
            </h2>
            <div className="prose">
              <p>
                Finding work and filling a vacancy both start with clear information. A candidate
                needs to understand the role. A business needs to explain the work.
              </p>
              <p>
                AMAFH brings those details into one recruitment portal. Candidates can save a CV,
                apply for jobs and follow their applications. Businesses can register a company and
                send hiring requests after approval.
              </p>
              <p>
                The AMAFH team prepares vacancies and reviews applications. An administrator checks
                each vacancy before it appears on the website.
              </p>
            </div>
          </div>
          <div className="page-links">
            <Link href="/services" className="button quiet">
              View AMAFH services
            </Link>
            <Link href="/contact" className="text-link">
              Contact our Dubai office
            </Link>
          </div>
          <h2>Hiring in these industries?</h2>
          <div className="location-links">
            {industries.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`}>
                {i.title}
              </Link>
            ))}
          </div>
        </>
      )}
      {section === "employers" && (
        <>
          <div className="editorial-split">
            <h2>
              Tell us about
              <br />
              the vacancy.
            </h2>
            <div className="prose">
              <p>
                What will the person do? Where will they work? Start with the duties, required
                experience and number of people you need.
              </p>
              <p>
                Your employer account keeps hiring requests in one place. AMAFH uses those details
                to prepare vacancies and review applications.
              </p>
              <Link className="button" href="/employer">
                Register your company
              </Link>
            </div>
          </div>
          <div className="process-section employer-process">
            <ol className="process-list">
              <li>
                <h3>Add your company details.</h3>
                <p>Create an account and tell us about your business.</p>
              </li>
              <li>
                <h3>Wait for account approval.</h3>
                <p>An AMAFH administrator reviews the registration.</p>
              </li>
              <li>
                <h3>Send a hiring request.</h3>
                <p>Include the role, location and staffing requirements.</p>
              </li>
            </ol>
          </div>
          <p className="notice">
            Employer registration is free at launch. Recruitment services have separate terms,
            agreed with your business.
          </p>
        </>
      )}
      {section === "contact" && (
        <div className="editorial-split">
          <div className="contact-details">
            <a href="tel:+97146113100">+971 4 611 3100</a>
            <a href="mailto:hr@amafhemployment.ae">hr@amafhemployment.ae</a>
            <address>
              Office 218, Block B<br />
              Business Village
              <br />
              Dubai, United Arab Emirates
            </address>
          </div>
          <div className="prose">
            <h2>Applying for work?</h2>
            <p>
              Use the job page to send an application. It will appear in your dashboard, where you
              can follow its progress.
            </p>
            <Link className="button" href="/jobs">
              Find jobs
            </Link>
            <h2>Need staff?</h2>
            <p>
              Register your company first. Once the account is approved, you can send a hiring
              request.
            </p>
            <Link href="/employer" className="text-link">
              Open your employer account
            </Link>
            <h2>Need account help?</h2>
            <p>Email the team with the address you use to sign in. Keep your password private.</p>
          </div>
        </div>
      )}
      {section === "faq" && (
        <div className="faq-page">
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <p>
            Still need help? <Link href="/contact">Contact the AMAFH team</Link>.
          </p>
        </div>
      )}
      {section === "privacy" && (
        <ReadingLayout>
          <p>
            AMAFH Employment Services L.L.C uses this portal for recruitment and company hiring
            enquiries. Email hr@amafhemployment.ae to ask about your information.
          </p>
          <h2>What you share with us</h2>
          <p>
            Your account includes your name, email and sign in details. A candidate profile also
            holds contact information, skills, work experience and a CV. Employer accounts hold
            company details and hiring requests.
          </p>
          <p>
            The portal records applications, recruitment updates and interview arrangements. It also
            keeps session and activity records used for account security.
          </p>
          <h2>How the information is used</h2>
          <p>
            AMAFH recruitment staff review profiles and applications. They use these details to
            manage recruitment and arrange interviews. Employers cannot search the private candidate
            directory.
          </p>
          <p>
            An application keeps the CV and profile details you sent at that time. Changing your
            profile updates future applications.
          </p>
          <h2>Your CV stays private</h2>
          <p>
            CV documents are stored outside the public website folder. A signed in user must pass an
            access check before downloading one.
          </p>
          <h2>Emails and job alerts</h2>
          <p>
            Account emails include verification links and password resets. Recruitment emails cover
            application updates and interviews. Job alert emails are sent only when you create an
            alert. You can remove alerts in your dashboard.
          </p>
          <h2>Cookies</h2>
          <p>
            The portal uses essential cookies for sign in and account security. No optional
            advertising or analytics tools are configured. Read the{" "}
            <Link href="/cookies-policy">Cookies Policy</Link> for more.
          </p>
          <h2>Update or request your records</h2>
          <p>
            You can edit your profile and withdraw an active application in the dashboard. For
            access, correction or deletion requests, contact hr@amafhemployment.ae. AMAFH will
            review the request and any records it needs to retain.
          </p>
          <h2>Hosting and storage</h2>
          <p>
            Hosting, document storage and email services support the portal. Contact AMAFH if you
            need details about where your information is held or how long it is kept.
          </p>
        </ReadingLayout>
      )}
      {section === "terms" && (
        <ReadingLayout>
          <h2>Using your account</h2>
          <p>
            Give accurate information and keep your password private. Use a company account only if
            you are authorised to act for that business.
          </p>
          <p>
            Upload documents you have permission to share. Do not upload harmful files or use the
            portal to mislead another person.
          </p>
          <h2>Applying for a role</h2>
          <p>
            An application tells the recruitment team you are interested. It does not guarantee an
            interview or a job offer. Confirm the role, pay and employment terms during recruitment.
          </p>
          <h2>Registering a company</h2>
          <p>
            Employer registration is free at launch. An AMAFH administrator must approve the account
            before you send hiring requests. The AMAFH team prepares vacancies and controls
            publication.
          </p>
          <h2>Agreeing a service</h2>
          <p>
            Recruitment and other business services have their own scope and terms. These are agreed
            separately. Creating a portal account does not, by itself, create a service contract.
          </p>
          <h2>Listings and account concerns</h2>
          <p>
            Closed vacancies stop accepting applications. AMAFH may review inaccurate listings,
            suspicious activity or account misuse. Email hr@amafhemployment.ae for help with an
            account or a listing.
          </p>
        </ReadingLayout>
      )}
      {overviewDepth[section] && (
        <>
          <PageSections sections={overviewDepth[section].sections} />
          {overviewDepth[section].questions.length > 0 && (
            <PageQuestions
              questions={overviewDepth[section].questions}
              image={section === "contact" ? "interview" : "contact"}
            />
          )}
        </>
      )}
    </div>
  );
}
