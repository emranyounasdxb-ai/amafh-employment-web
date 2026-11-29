export default function Loading() {
  return (
    <div className="page container" role="status" aria-label="Loading dashboard">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-panel" />
      <span className="muted">Loading dashboard…</span>
    </div>
  );
}
