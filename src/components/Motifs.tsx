/** Decorative Moroccan craft motifs — symmetric so they work in LTR and RTL. */

export function ZelligeBand({ tone = "warm", size = "md", className = "" }: { tone?: "warm" | "dark"; size?: "sm" | "md"; className?: string }) {
  const stroke = tone === "dark" ? "%23d99b3c" : "%239c4326";
  const star = tone === "dark" ? "%23f6f1e8" : "%2324536b";
  const bg = tone === "dark" ? "#1e2b3a" : "#f6f1e8";
  const tile = `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='16' viewBox='0 0 32 16'><path d='M16 1 L20 5 L16 9 L12 5 Z M0 9 L4 13 L0 17 L-4 13 Z M32 9 L36 13 L32 17 L28 13 Z' fill='${star}' fill-opacity='0.85'/><path d='M0 5 L16 5 L16 1 M16 13 L32 13 M0 13 L0 9 M32 5 L32 9' fill='none' stroke='${stroke}' stroke-width='0.9' stroke-opacity='0.55'/><path d='M16 9 L20 13 L16 15 L12 13 Z' fill='${stroke}' fill-opacity='0.75'/></svg>`;
  return (
    <div
      aria-hidden="true"
      className={`w-full ${size === "sm" ? "h-2" : "h-4"} ${className}`}
      style={{ backgroundColor: bg, backgroundImage: `url("data:image/svg+xml,${tile}")`, backgroundRepeat: "repeat-x" }}
    />
  );
}

export function StarMark({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M12 1.5 L14.7 7.3 L20.5 4.8 L17.9 10.6 L23.5 12 L17.9 13.4 L20.5 19.2 L14.7 16.7 L12 22.5 L9.3 16.7 L3.5 19.2 L6.1 13.4 L0.5 12 L6.1 10.6 L3.5 4.8 L9.3 7.3 Z" fill="currentColor" />
    </svg>
  );
}

export function SealBadge({ className = "", id = "seal-circle" }: { className?: string; id?: string }) {
  return (
    <div aria-hidden="true" className={`seal-badge relative grid h-28 w-28 place-items-center rounded-full sm:h-32 sm:w-32 ${className}`}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" focusable="false">
        <defs>
          <path id={id} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <circle cx="60" cy="60" r="55" fill="none" stroke="#1e2b3a" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.7" />
        <circle cx="60" cy="60" r="36" fill="none" stroke="#9c4326" strokeWidth="1" opacity="0.65" />
        <text fill="#1e2b3a" fontSize="9.4" fontWeight="700" letterSpacing="2.1" fontFamily="system-ui, sans-serif">
          <textPath href={`#${id}`} startOffset="4%">CH TOURS • MARRAKECH • 24/7 •</textPath>
        </text>
      </svg>
      <div className="relative flex flex-col items-center leading-none text-indigo-deep">
        <StarMark className="h-3 w-3 text-terracotta" />
        <span className="mt-1 font-display text-2xl font-bold tracking-tight">CH</span>
        <span className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.22em] text-terracotta">Atlas → Sahara</span>
      </div>
    </div>
  );
}

/** Thin ornamental rule used between editorial sections. */
export function OrnamentRule({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 text-terracotta/70 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-sand-dark to-sand-dark" />
      <StarMark className="h-3 w-3 text-saffron" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-sand-dark to-sand-dark" />
    </div>
  );
}
