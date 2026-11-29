import Link from "next/link";
import { CookiePreferences } from "@/components/cookie-preferences";
export const metadata = {
  title: "Cookies Policy",
  description: "How AMAFH Employment uses essential cookies for portal accounts and security.",
  alternates: { canonical: "/cookies-policy" },
};
export default function Cookies() {
  return (
    <article className="page container">
      <div className="page-intro">
        <h1>Cookies Policy</h1>
        <p>How cookies support your AMAFH account and what you can control.</p>
      </div>
      <div className="prose legal">
        <h2>What cookies do</h2>
        <p>
          A cookie is a small piece of information a website stores in your browser. AMAFH uses
          essential cookies to keep account features working.
        </p>
        <h2>Essential account cookies</h2>
        <p>
          A session cookie keeps you signed in. A normal session lasts up to seven days. It can end
          sooner if you sign out or access is revoked. Temporary cookies may also support sign in
          and email verification.
        </p>
        <h2>Optional cookies</h2>
        <p>
          The portal has no optional advertising or analytics tools. There are no optional cookies
          to turn on in the preferences panel.
        </p>
        <h2>Your controls</h2>
        <p>
          Sign out to end your portal session. Your browser settings let you block or delete
          cookies. Blocking essential cookies may stop you from signing in.
        </p>
        <CookiePreferences className="button quiet" />
        <h2>Changes and contact</h2>
        <p>
          This notice will need to change before any optional cookie tools are added. For questions,
          email <a href="mailto:hr@amafhemployment.ae">hr@amafhemployment.ae</a> with cookie
          enquiries.
        </p>
        <p>
          <Link href="/privacy">Read the Privacy Policy</Link> or visit the{" "}
          <Link href="/policy-library">Policy Library</Link>.
        </p>
      </div>
    </article>
  );
}
