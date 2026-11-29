import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Check,
  FileText,
  MagnifyingGlass,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/hero-slider";
import { IndustryRail } from "@/components/industry-rail";
import { JobList } from "@/components/job-list";
import { Tagline } from "@/components/reveal";
import { Search } from "@/components/search";
import { listJobs } from "@/lib/catalogue";
import { faq, services } from "@/lib/content";
import { scene } from "@/lib/imagery";

export const dynamic = "force-dynamic";
export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const { rows } = await listJobs();
  return (
    <div className="home-experience">
      <HeroSlider>
        <Search />
      </HeroSlider>
      <div className="location-ribbon">
        <div className="location-ribbon-track" aria-hidden="true">
          {[0, 1, 2].map((set) => (
            <span className="ribbon-set" key={set}>
              {["Dubai", "Abu Dhabi", "Sharjah", "Across the UAE"].map((place) => (
                <span key={place}>
                  {place}
                  <span className="brand-mark ribbon-mark" aria-hidden="true" />
                </span>
              ))}
            </span>
          ))}
        </div>
        <span className="sr-only">Dubai, Abu Dhabi, Sharjah and across the UAE.</span>
      </div>
      <section className="people-story container section-space" aria-labelledby="people-heading">
        <div className="story-images" data-reveal="scale">
          <div className="story-photo" data-parallax>
            <Image
              src={scene("portrait").src}
              alt={scene("portrait").alt}
              fill
              sizes="(max-width: 760px) 75vw, 34vw"
            />
          </div>
          <div className="story-photo-small">
            <Image
              src={scene("onboarding").src}
              alt={scene("onboarding").alt}
              fill
              sizes="(max-width: 760px) 45vw, 22vw"
            />
          </div>
          <div className="story-stamp" aria-hidden="true">
            <img src="/brand/mark.svg" alt="" width="52" height="52" />
            <span>
              People first.
              <br />
              Always forward.
            </span>
          </div>
          <span className="story-corner" aria-hidden="true" />
        </div>
        <div className="story-copy" data-reveal="up">
          <p className="section-label">There’s a person behind every CV.</p>
          <h2 id="people-heading">
            And a new beginning
            <br />
            <span className="muted-heading">behind every hire.</span>
          </h2>
          <p>
            Work is a big part of life. Finding the right people matters just as much to the team on
            the other side of the desk.
          </p>
          <p>
            At AMAFH, we bring both sides together. A clear brief. A considered application. A
            conversation about what comes next.
          </p>
          <Link href="/about" className="text-link">
            Get to know AMAFH
            <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section
        className="vacancy-section section-space"
        id="opportunities"
        aria-labelledby="vacancies-heading"
      >
        <div className="container">
          <div className="section-head" data-reveal="up">
            <div>
              <p className="section-label">Your next move</p>
              <h2 id="vacancies-heading">
                Find work that
                <br />
                <span className="muted-heading">fits your experience.</span>
              </h2>
            </div>
            <Link href="/jobs" className="button quiet">
              Explore all jobs
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          </div>
          {rows.length ? (
            <div data-reveal="up">
              <JobList rows={rows.slice(0, 4)} />
            </div>
          ) : (
            <div className="opportunity-empty" data-reveal="up">
              <div className="opportunity-graphic" aria-hidden="true">
                <Image
                  src={scene("technology").src}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 80vw, 240px"
                />
                <div className="graphic-ring" />
                <div className="graphic-ring ring-two" />
                <Briefcase size={52} weight="light" />
                <span className="brand-mark graphic-mark" aria-hidden="true" />
              </div>
              <div>
                <h3>Your next opportunity starts with a profile.</h3>
                <p>
                  There are no open vacancies right now. Save your CV and experience so you’re ready
                  when a suitable role appears.
                </p>
                <Link href="/register" className="text-link">
                  Create your profile
                  <ArrowUpRight size={22} aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
          <div className="location-links" data-reveal="up">
            <span>Where will your next chapter be?</span>
            {["Dubai", "Abu Dhabi", "Sharjah"].map((emirate) => (
              <Link href={`/jobs?emirate=${encodeURIComponent(emirate)}`} key={emirate}>
                {emirate}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section
        className="services-showcase container section-space"
        aria-labelledby="services-heading"
      >
        <div className="service-visual" data-reveal="scale">
          <Image
            src={scene("team").src}
            alt={scene("team").alt}
            fill
            sizes="(max-width: 760px) 100vw, 42vw"
          />
          <span className="service-image-label">
            Good people.
            <br />A stronger business.
          </span>
          <div className="service-visual-mark" aria-hidden="true">
            <img src="/brand/mark.svg" alt="" width="110" height="110" />
          </div>
        </div>
        <div className="service-showcase-copy" data-reveal="up">
          <p className="section-label">For the work ahead</p>
          <h2 id="services-heading">
            The people side
            <br />
            <span className="muted-heading">of your business.</span>
          </h2>
          <p>From your next hire to everyday HR work. Start with what your business needs.</p>
          <div className="service-link-list">
            {services.map((service, index) => (
              <Link href={`/services/${service.slug}`} key={service.slug}>
                <span className="service-link-number">0{index + 1}</span>
                <span>{service.title}</span>
                <ArrowUpRight size={24} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <IndustryRail />
      <section
        className="candidate-journey container section-space"
        aria-labelledby="journey-heading"
      >
        <div className="journey-heading" data-reveal="up">
          <p className="section-label">A little preparation. A clear next step.</p>
          <h2 id="journey-heading">
            You bring the experience.
            <br />
            <span className="muted-heading">We bring it together.</span>
          </h2>
          <Link href="/register" className="text-link">
            Create your candidate account
            <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        </div>
        <div className="journey-layout">
          <div className="journey-graphic" data-reveal="scale">
            <Image
              className="journey-context-image"
              src={scene("candidate").src}
              alt={scene("candidate").alt}
              fill
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <div className="profile-preview">
              <div className="preview-top">
                <img src="/brand/mark.svg" width="36" height="36" alt="" />
                <span>Your candidate space</span>
                <span className="preview-check">
                  <Check size={18} aria-hidden="true" />
                </span>
              </div>
              <div className="preview-person">
                <UserCircle size={64} weight="light" aria-hidden="true" />
                <div>
                  <strong>
                    Your experience.
                    <br />
                    All in one place.
                  </strong>
                  <span>Ready for your next application.</span>
                </div>
              </div>
              <div className="preview-document">
                <FileText size={32} weight="light" aria-hidden="true" />
                <div>
                  <strong>Your CV</strong>
                  <span>PDF or DOCX</span>
                </div>
                <span>8 MB max</span>
              </div>
              <div className="preview-feature">
                <Check size={18} aria-hidden="true" />A private profile for your job search.
              </div>
            </div>
            <div className="journey-floating-label">
              <MagnifyingGlass size={22} aria-hidden="true" />
              <span>Find a role that fits.</span>
            </div>
            <svg className="journey-connector" viewBox="0 0 500 420" fill="none" aria-hidden="true">
              <path d="M40 20C-30 145 76 390 320 345C490 314 445 105 330 143C231 176 365 281 500 206" />
            </svg>
          </div>
          <ol className="journey-steps">
            {[
              [
                "A profile that tells your story.",
                "Add your skills, experience and CV. Keep your contact details up to date.",
              ],
              [
                "A role worth applying for.",
                "Read the work, location and requirements. Apply when the role fits your experience.",
              ],
              [
                "Your progress, in one place.",
                "Follow application updates and interview details from your candidate dashboard.",
              ],
            ].map(([title, description], index) => (
              <li key={title} data-reveal="up">
                <span className="journey-step-number">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <ArrowDown size={24} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="statement-section">
        <div className="container">
          <p className="section-label" data-reveal="up">
            Your experience deserves a place.
          </p>
          <Tagline />
          <div className="statement-bottom" data-reveal="up">
            <p>
              One profile. Every application.
              <br />A clearer view of what comes next.
            </p>
            <Link href="/register" className="round-button" aria-label="Create your profile">
              <ArrowUpRight size={32} />
            </Link>
          </div>
          <div className="statement-outline" aria-hidden="true" />
          <Image
            className="statement-brand-image"
            src={scene("brand").src}
            alt=""
            width={1536}
            height={1024}
            sizes="(max-width: 760px) 200px, 360px"
          />
        </div>
      </section>
      <section
        className="employer-feature container section-space"
        aria-labelledby="employer-heading"
      >
        <div className="employer-copy" data-reveal="up">
          <p className="section-label">Good teams don’t happen by chance.</p>
          <h2 id="employer-heading">
            Who’s next
            <br />
            <span>on your team?</span>
          </h2>
          <p>
            Tell us about the role, the work and the people you need. We’ll start with your brief.
          </p>
          <Link className="button" href="/employers">
            Let’s talk hiring
            <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        </div>
        <div className="employer-feature-image" data-reveal="scale">
          <Image
            src={scene("responsibility").src}
            alt={scene("responsibility").alt}
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
          <span className="brand-mark image-brand-mark" aria-hidden="true" />
          <span className="employer-image-caption">
            A new hire.
            <br />A new possibility.
          </span>
        </div>
      </section>
      <section className="faq-section container section-space">
        <div data-reveal="up">
          <div className="home-faq-image">
            <Image
              src={scene("contact").src}
              alt={scene("contact").alt}
              fill
              sizes="(max-width: 760px) 100vw, 35vw"
            />
          </div>
          <p className="section-label">Before you make your move</p>
          <h2>
            A few things
            <br />
            <span className="muted-heading">you might be wondering.</span>
          </h2>
          <Link href="/faq" className="text-link">
            All your questions
            <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        </div>
        <div data-reveal="up">
          {faq.slice(0, 6).map(([question, answer], index) => (
            <details key={question}>
              <summary>
                <span className="faq-number">0{index + 1}</span>
                {question}
                <span className="brand-mark disclosure-mark" aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
