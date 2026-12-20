// Tenderwise mark: a tender page with a folded corner, one clause highlighted, and a tick.
export function Mark({ size = 32, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#161a17" />
      <path d="M18 12h20l10 10v30a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3z" fill="#f4f1ea" />
      <path d="M38 12v8a2 2 0 0 0 2 2h8" fill="#d9d2c2" />
      <rect x="20" y="27" width="22" height="3" rx="1.5" fill="#b9b2a2" />
      <rect x="19" y="34" width="25" height="7" rx="2" fill="#f2cf3c" />
      <rect x="21.5" y="36.5" width="16" height="2" rx="1" fill="#161a17" />
      <rect x="20" y="45" width="15" height="3" rx="1.5" fill="#b9b2a2" />
      <circle cx="46" cy="47" r="9" fill="#1e684a" />
      <path d="M41.8 47.2l2.9 2.9 5.6-5.8" stroke="#f4f1ea" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark size={30} />
      <span className="font-display text-[22px] font-semibold tracking-tight" style={{ fontVariationSettings: "'opsz' 72" }}>Tenderwise</span>
    </span>
  );
}
