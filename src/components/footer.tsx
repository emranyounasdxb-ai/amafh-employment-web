import { ArrowUpRight, EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { CookiePreferences } from "./cookie-preferences";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-invitation">
        <h2>
          Let’s find
          <br />
          <span>what’s next.</span>
        </h2>
        <div className="footer-invitation-action">
          <p>Tell us about your next role or hiring need.</p>
          <Link href="/contact" className="footer-contact-button">
            Talk to our team <ArrowUpRight size={24} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="container footer-grid">
        <div className="footer-identity">
          <Link className="footer-brand" href="/" aria-label="AMAFH Employment home">
            <img src="/brand/logo-dark.svg" alt="AMAFH Employment" width="240" height="81" />
          </Link>
          <p>Based in Dubai. Helping job seekers and businesses take the next step in the UAE.</p>
          <span className="footer-location">Dubai, UAE</span>
        </div>
        <nav className="footer-nav" aria-label="Explore AMAFH">
          <h2>Explore</h2>
          <Link href="/jobs">Find a job</Link>
          <Link href="/employers">For employers</Link>
          <Link href="/about">About AMAFH</Link>
          <Link href="/faq">FAQs</Link>
        </nav>
        <nav className="footer-nav" aria-label="AMAFH services">
          <h2>Our services</h2>
          <Link href="/services/recruitment">Recruitment</Link>
          <Link href="/services/manpower-supply">Manpower supply</Link>
          <Link href="/services/hr-support">HR support</Link>
          <Link href="/services/payroll-support">Payroll support</Link>
          <Link href="/services/pro-services">PRO services</Link>
        </nav>
        <nav className="footer-nav footer-policies" aria-label="Our policies">
          <h2>Our policies</h2>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/cookies-policy">Cookies Policy</Link>
          <Link href="/policy-library">Policy Library</Link>
          <CookiePreferences />
        </nav>
        <div className="footer-contact">
          <h2>Get in touch</h2>
          <address>
            <a href="mailto:hr@amafhemployment.ae">
              <EnvelopeSimple size={24} aria-hidden="true" />
              <span>hr@amafhemployment.ae</span>
            </a>
            <a href="tel:+97146113100">
              <Phone size={24} aria-hidden="true" />
              <span>+971 4 611 3100</span>
            </a>
            <p>
              <MapPin size={24} aria-hidden="true" />
              <span>Dubai, United Arab Emirates</span>
            </p>
          </address>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} AMAFH Employment Services L.L.C</span>
        <div>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
