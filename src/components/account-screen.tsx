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
        <p className="auth-footnote">
          Need help with your account?
          <br />
          <a href="mailto:hr@amafhemployment.ae">Email the AMAFH team.</a>
        </p>
      </div>
      <div className="auth-panel">
        <AuthForm mode={mode} />
      </div>
    </div>
  );
}
