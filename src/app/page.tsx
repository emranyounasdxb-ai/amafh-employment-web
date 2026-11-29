import Image from "next/image";
import Link from "next/link";
import { JobList } from "@/components/job-list";
import { Tagline } from "@/components/reveal";
import { Search } from "@/components/search";
import { listJobs } from "@/lib/catalogue";
export const dynamic = "force-dynamic";
export const metadata = { alternates: { canonical: "/" } };
const faq = [
  [
    "How do I apply for a job?",
    "Create an account and verify your email. Save your profile and CV, then apply from the job page.",
  ],
  [
    "Which CV files can I upload?",
    "Use a PDF or DOCX document up to 8 MB. Check that your phone number and experience are current.",
  ],
  [
    "Can I track an application?",
    "Yes. Your dashboard shows application updates and interview details.",
  ],
  [
    "Who can see my CV?",
    "You and the authorised AMAFH recruitment team can access it. Your CV is not a public file.",
  ],
  [
    "How can my company request staff?",
    "Register your company and wait for account approval. You can then send a hiring request from your employer workspace.",
  ],
  [
    "Who publishes vacancies?",
    "AMAFH prepares each vacancy. An administrator checks the details before publishing it.",
  ],
];
export default async function Home() {
  const { rows } = await listJobs();
  return (
    <>
      <section className="hero container">
        <div className="intro-grid">
          <div className="intro-copy">
            <h1>
              Your next role
              <br />
              starts here.
            </h1>
            <p>Explore UAE jobs, apply online and track every application.</p>
          </div>
          <figure className="hero-photo">
            <Image
              src="/images/workplace.jpg"
              alt="Colleagues working together in a shared office"
              width={900}
              height={700}
              priority
              sizes="(max-width: 760px) 100vw, 42vw"
            />
          </figure>
        </div>
        <Search />
        <div className="hero-bottom">
          <p>Recruitment managed by the AMAFH team.</p>
          <p>Vacancies across the United Arab Emirates.</p>
        </div>
      </section>
      <section className="vacancy-section container">
        <div className="section-head">
          <h2>Jobs open for applications.</h2>
          <Link href="/jobs" className="text-link">
            View all vacancies
          </Link>
        </div>
        <JobList rows={rows.slice(0, 4)} />
        <div className="location-links">
          <span>Explore by location</span>
          {["Dubai", "Abu Dhabi", "Sharjah"].map((e) => (
            <Link href={`/jobs?emirate=${encodeURIComponent(e)}`} key={e}>
              {e}
            </Link>
          ))}
        </div>
      </section>
      <section className="process-section">
        <div className="container process-grid">
          <div>
            <h2>
              Apply online.
              <br />
              Know where you stand.
            </h2>
            <Link href="/register" className="text-link">
              Create your profile
            </Link>
          </div>
          <ol className="process-list">
            <li>
              <h3>Save your profile and CV.</h3>
              <p>Add your experience, skills and contact details.</p>
            </li>
            <li>
              <h3>Apply for a suitable role.</h3>
              <p>Read the job details before you apply.</p>
            </li>
            <li>
              <h3>Check your progress.</h3>
              <p>Check application updates and interview details.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="tagline-section container">
        <Tagline />
        <div>
          <p>Keep your CV ready. Follow each application.</p>
          <Link className="text-link" href="/jobs">
            Browse current jobs
          </Link>
        </div>
      </section>
      <section className="employer-band container">
        <h2>
          Have a role
          <br />
          to fill?
        </h2>
        <div>
          <p>
            Tell us who you need and where they will work. AMAFH manages the vacancy and
            applications.
          </p>
          <Link href="/employers" className="button quiet">
            Request staff
          </Link>
        </div>
      </section>
      <section className="faq-section container">
        <h2>Questions before you apply.</h2>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="closing container">
        <h2>
          Find your next role
          <br />
          in the UAE.
        </h2>
        <Link className="button" href="/jobs">
          Find jobs
        </Link>
      </section>
    </>
  );
}
