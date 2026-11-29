"use client";
import Link from "next/link";
import { useId, useRef } from "react";
export function CookiePreferences({ className = "footer-text-button" }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <>
      <button type="button" className={className} onClick={() => dialog.current?.showModal()}>
        Cookie Preferences
      </button>
      <dialog className="cookie-dialog" ref={dialog} aria-labelledby={titleId}>
        <div className="cookie-dialog-head">
          <h2 id={titleId}>Cookie preferences</h2>
          <button
            className="button quiet"
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close cookie preferences"
          >
            Close
          </button>
        </div>
        <p>Only essential cookies are used on this portal.</p>
        <section className="cookie-category">
          <h3>Essential cookies</h3>
          <span className="status">Always active</span>
          <p>
            These keep account access and security features working. You can sign out or delete
            cookies in your browser. This panel cannot switch essential cookies off.
          </p>
        </section>
        <section className="cookie-category">
          <h3>Analytics and advertising</h3>
          <span className="status">Not used</span>
          <p>This portal has no optional analytics or advertising cookies.</p>
        </section>
        <p>
          <Link href="/cookies-policy" onClick={() => dialog.current?.close()}>
            Read the Cookies Policy
          </Link>
        </p>
        <button className="button" type="button" onClick={() => dialog.current?.close()}>
          Done
        </button>
      </dialog>
    </>
  );
}
