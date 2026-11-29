export function BrandMark({ className = "", label }: { className?: string; label?: string }) {
  const classes = `brand-mark ${className}`.trim();
  if (label) return <span className={classes} role="img" aria-label={label} />;
  return <span className={classes} aria-hidden="true" />;
}
