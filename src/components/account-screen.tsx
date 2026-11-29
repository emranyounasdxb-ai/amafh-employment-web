import { EditorialImage as Image } from "@/components/editorial-image";
import { scene } from "@/lib/imagery";
import { AuthForm } from "./auth-form";
export function AccountScreen({
  mode,
  title,
  intro,
}: {
  mode: "sign-in" | "register" | "forgot-password" | "reset-password";
  title: string;
  intro: string;
}) {
  return (
    <div className="auth-layout container">
      <div>
        <h1>{title}</h1>
        <p>{intro}</p>
        <div className="account-photo">
          <Image
            src={scene("candidate").src}
            alt={scene("candidate").alt}
            fill
            sizes="(max-width: 760px) 100vw, 40vw"
            priority
          />
          <span>Your next chapter starts with you.</span>
        </div>
        <p className="auth-footnote">
          Need help with your account?
          <br />
          <a href="mailto:hr@amafhemployment.ae">Email the AMAFH team.</a>
        </p>
      </div>
      <div className="auth-panel">
        <AuthForm mode={mode} />
        <div className="account-guidance">
          <h2>
            {mode === "register" ? "A little preparation helps." : "Your account, your next step."}
          </h2>
          <p>
            {mode === "register"
              ? "Use an email address you can access. You will receive a verification link before using protected account features. Candidates can then add a profile and CV. Company registration is reviewed by the AMAFH team."
              : "Use the email linked to your AMAFH account. Password reset messages are sent to that address. Keep your password private, and sign out when using a shared device."}
          </p>
          <a href="/privacy">How your information is used</a>
        </div>
      </div>
    </div>
  );
}
