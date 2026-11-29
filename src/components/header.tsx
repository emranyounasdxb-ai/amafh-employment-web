"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  ["/jobs", "Find a job"],
  ["/services", "Our services"],
  ["/employers", "For employers"],
  ["/about", "About AMAFH"],
];
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header container">
        <Link className="brand" href="/" aria-label="AMAFH Employment home">
          <img src="/brand/logo-light.svg" alt="AMAFH Employment" width="206" height="70" />
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="header-account" href="/dashboard">
          My account
        </Link>
        <button
          className={`menu-toggle ${open ? "is-open" : ""}`}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </header>
      <dialog
        ref={dialog}
        className="mobile-menu"
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <div className="mobile-menu-head">
          <img src="/brand/logo-light.svg" alt="AMAFH Employment" width="206" height="70" />
          <button
            type="button"
            className="button quiet"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          >
            Close
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {[...links, ["/dashboard", "My account"], ["/contact", "Contact"]].map(
            ([href, label], i) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                style={{ animationDelay: `${i * 60}ms` }}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ),
          )}
        </nav>
      </dialog>
    </>
  );
}
