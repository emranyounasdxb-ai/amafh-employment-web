"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
export function AuthForm({
  mode,
}: {
  mode: "register" | "sign-in" | "forgot-password" | "reset-password";
}) {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <form
      className="form-stack"
      onSubmit={async (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setPending(true);
        setMessage("");
        setFailed(false);
        try {
          const email = String(data.get("email") || "");
          const password = String(data.get("password") || "");
          let result: { error: { message?: string } | null };
          if (mode === "register")
            result = await authClient.signUp.email({
              name: String(data.get("name")),
              email,
              password,
              callbackURL: "/dashboard",
            });
          else if (mode === "sign-in")
            result = await authClient.signIn.email({ email, password, callbackURL: "/dashboard" });
          else if (mode === "forgot-password")
            result = await authClient.requestPasswordReset({
              email,
              redirectTo: "/reset-password",
            });
          else
            result = await authClient.resetPassword({
              newPassword: password,
              token: new URLSearchParams(location.search).get("token") || "",
            });
          if (result.error) {
            setFailed(true);
            setMessage(result.error.message || "This request failed. Please try again.");
          } else if (mode === "register")
            setMessage("Check your email to verify your account before signing in.");
          else if (mode === "forgot-password")
            setMessage("If an account exists, a password reset link will arrive by email.");
          else if (mode === "reset-password") setMessage("Password updated. You can now sign in.");
          else location.assign("/dashboard");
        } catch {
          setFailed(true);
          setMessage("Could not reach the portal. Please try again.");
        } finally {
          setPending(false);
        }
      }}
    >
      {mode === "register" && (
        <label className="field">
          Full name
          <input name="name" autoComplete="name" required minLength={2} maxLength={150} />
        </label>
      )}
      {mode !== "reset-password" && (
        <label className="field">
          Email address
          <input name="email" type="email" autoComplete="email" required maxLength={255} />
        </label>
      )}
      {mode !== "forgot-password" && (
        <label className="field">
          Password
          <input
            name="password"
            type="password"
            autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
            required
            minLength={12}
            maxLength={128}
          />
          {mode !== "sign-in" && <small>Use at least 12 characters.</small>}
        </label>
      )}
      {mode === "register" && (
        <label className="check-field">
          <input type="checkbox" name="terms" required />
          <span>
            I agree to the <Link href="/terms">terms</Link> and have read the{" "}
            <Link href="/privacy">privacy notice</Link>.
          </span>
        </label>
      )}
      <button className="button" type="submit" disabled={pending}>
        {pending
          ? "Please wait…"
          : mode === "register"
            ? "Create account"
            : mode === "sign-in"
              ? "Sign in"
              : mode === "forgot-password"
                ? "Send reset link"
                : "Save new password"}
      </button>
      <p className={`form-status ${failed ? "error" : "success"}`} role="status">
        {message}
      </p>
      {mode === "sign-in" && (
        <>
          <Link href="/forgot-password">Forgot your password?</Link>
          <p>
            New to AMAFH? <Link href="/register">Create an account</Link>
          </p>
        </>
      )}
      {mode !== "sign-in" && <Link href="/sign-in">Back to sign in</Link>}
    </form>
  );
}
export function SignOut() {
  return (
    <button
      className="button quiet"
      type="button"
      onClick={async () => {
        await authClient.signOut();
        location.assign("/");
      }}
    >
      Sign out
    </button>
  );
}
