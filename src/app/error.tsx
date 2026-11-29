"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="page container not-found">
      <h1>We could not load this page.</h1>
      <p>Try again. If the problem continues, contact hr@amafhemployment.ae.</p>
      <button className="button" type="button" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
