import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page container not-found">
      <h1>
        Page not
        <br />
        found.
      </h1>
      <p>Check the address or browse the current vacancies.</p>
      <Link href="/jobs" className="button">
        Find current jobs
      </Link>
      <Link href="/" className="text-link">
        Back to AMAFH home
      </Link>
    </div>
  );
}
