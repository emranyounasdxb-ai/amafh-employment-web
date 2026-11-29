import Link from "next/link";
import { CookiePreferences } from "@/components/cookie-preferences";
import { PageHero } from "@/components/page-hero";
import { PageSections } from "@/components/page-sections";
import { ReadingLayout } from "@/components/reading-layout";
export const metadata = {
  title: "Cookies Policy",
  description: "How AMAFH Employment uses essential cookies for portal accounts and security.",
  alternates: { canonical: "/cookies-policy" },
};
export default function Cookies() {
  return (
    <article className="page container public-page">
      <PageHero
        title="Cookies Policy"
        description="How cookies support your AMAFH account, why they are used and the choices available in your browser."
        section="cookies-policy"
      />
      <ReadingLayout>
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
      </ReadingLayout>
      <PageSections
        sections={[
          {
            title: "Using a shared computer or phone.",
            image: "privacy",
            paragraphs: [
              "Sign out after using the portal on a shared device. Closing a browser tab does not always end a signed in session. Your browser may also remember information you have entered if you have chosen to save it.",
              "You can review and delete website data in your browser settings. If essential cookies are blocked, the account may be unable to keep a session open. Public pages can still provide information, but protected account features need a working sign in session.",
            ],
          },
          {
            title: "What the preferences panel shows.",
            image: "documents",
            paragraphs: [
              "Cookie Preferences explains the current use of essential cookies and shows that optional cookies are not used. It does not offer an advertising or analytics toggle for tools that are not installed.",
              "This notice and the preferences panel should be reviewed before new tracking tools are introduced. Read the Privacy Policy for information about account records and recruitment data, which are separate from the cookies held in your browser.",
            ],
          },
        ]}
      />
    </article>
  );
}
