import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { CookiePreferences } from "./cookie-preferences";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-invitation" data-reveal="up">
        <div>
          <p>A new role. A new hire. A conversation.</p>
          <h2>
            Let’s find
            <br />
            <span>what’s next.</span>
          </h2>
        </div>
        <Link href="/contact" className="footer-contact-circle" aria-label="Talk to the AMAFH team">
          <ArrowUpRight size={48} weight="light" />
        </Link>
      </div>
      <div className="container footer-grid">
        <Link className="footer-brand" href="/" aria-label="AMAFH Employment home">
          <img src="/brand/logo-dark.svg" alt="AMAFH Employment" width="240" height="81" />
        </Link>
        <div>
          <p>Recruitment enquiries</p>
          <a href="mailto:hr@amafhemployment.ae">hr@amafhemployment.ae</a>
          <a href="tel:+97146113100">+971 4 611 3100</a>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Find your next step</h2>
          <Link href="/jobs">Find a job</Link>
          <Link href="/employers">Request staff</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/services">Our services</Link>
          <Link href="/industries">Our industries</Link>
        </nav>
        <nav aria-label="Our Policies">
          <h2>Our Policies</h2>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/cookies-policy">Cookies Policy</Link>
          <Link href="/policy-library">Policy Library</Link>
          <CookiePreferences />
        </nav>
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
