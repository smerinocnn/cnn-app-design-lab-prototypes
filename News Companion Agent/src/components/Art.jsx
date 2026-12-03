export function Art({ motif = "sea", className = "" }) {
  return (
    <div className={`art art-${motif} ${className}`.trim()} aria-hidden="true">
      {motif === "sea" && (
        <svg className="art-svg" viewBox="0 0 320 180" preserveAspectRatio="none">
          <path d="M0 86 H320" />
          <path d="M24 118 H210" />
          <path d="M80 146 H300" />
        </svg>
      )}
      {motif === "market" && (
        <svg className="art-svg" viewBox="0 0 320 180" preserveAspectRatio="none">
          <path d="M0 130 C 40 120, 60 90, 100 96 S 160 150, 210 80 280 40, 320 48" />
        </svg>
      )}
      {motif === "routes" && (
        <svg className="art-svg routes" viewBox="0 0 320 180" preserveAspectRatio="none">
          <path d="M-10 40 H330" />
          <path d="M-10 90 H330" />
          <path d="M20 150 C 80 150, 120 30, 300 36" />
        </svg>
      )}
      {motif === "live" && <span className="live-dot" />}
    </div>
  );
}
