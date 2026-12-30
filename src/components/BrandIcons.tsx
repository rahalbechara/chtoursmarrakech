/** Recognizable brand marks for WhatsApp and TripAdvisor. Decorative: labels stay in text. */

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.614 4.64 1.78 6.667L2.667 29.333l6.827-1.786A13.28 13.28 0 0 0 16 29.333c7.36 0 13.333-5.973 13.333-13.333S23.36 2.667 16 2.667zm0 24a11.03 11.03 0 0 1-5.627-1.54l-.404-.24-4.05 1.06 1.08-3.947-.263-.413A11.03 11.03 0 0 1 4.973 16C4.973 10.04 10.04 4.973 16 4.973S27.027 10.04 27.027 16 21.96 26.667 16 26.667zm6.06-7.893c-.333-.167-1.973-.974-2.28-1.085-.307-.11-.53-.167-.754.166-.22.333-.866 1.085-1.06 1.307-.195.22-.39.25-.724.083-.333-.167-1.407-.52-2.68-1.653-.991-.883-1.66-1.973-1.855-2.307-.195-.333-.02-.513.147-.68.15-.149.333-.39.5-.583.166-.194.222-.333.333-.556.11-.222.056-.417-.028-.583-.083-.167-.754-1.82-1.033-2.493-.272-.653-.548-.565-.754-.575l-.642-.01c-.222 0-.583.083-.889.417-.306.333-1.167 1.14-1.167 2.78s1.195 3.226 1.361 3.45c.167.222 2.35 3.587 5.69 5.027.795.343 1.415.548 1.899.701.798.254 1.524.218 2.098.132.64-.096 1.973-.807 2.25-1.586.278-.78.278-1.447.195-1.586-.084-.14-.306-.222-.64-.39z" />
    </svg>
  );
}

export function TripAdvisorOwl({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={className}>
      <circle cx="24" cy="24" r="22" fill="#34e0a1" />
      <path d="M9.5 15.5 Q16 8.5 22 14 M26 14 Q32 8.5 38.5 15.5" fill="none" stroke="#1e2b3a" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="16.2" cy="21" r="7.2" fill="#ffffff" />
      <circle cx="31.8" cy="21" r="7.2" fill="#ffffff" />
      <circle cx="16.2" cy="21" r="3.1" fill="#1e2b3a" />
      <circle cx="31.8" cy="21" r="3.1" fill="#1e2b3a" />
      <circle cx="17.3" cy="19.9" r="1" fill="#ffffff" />
      <circle cx="32.9" cy="19.9" r="1" fill="#ffffff" />
      <path d="M24 24 L18.8 32.2 Q24 36.4 29.2 32.2 Z" fill="#1e2b3a" />
    </svg>
  );
}

export function TripAdvisorLogo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <TripAdvisorOwl className="h-7 w-7 shrink-0" />
      <span className={`font-body text-base font-extrabold tracking-tight ${light ? "text-white" : "text-indigo-deep"}`}>Tripadvisor</span>
    </span>
  );
}

export function SocialIcon({ network, className = "h-4 w-4" }: { network: string; className?: string }) {
  const common = { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true as const, focusable: "false" as const, className };
  switch (network) {
    case "instagram":
      return (
        <svg {...common}>
          <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-2.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.4V14h2.7v8h3.4z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path d="M16.6 2h-3v13.2a2.6 2.6 0 1 1-2.1-2.5V9.6a5.6 5.6 0 1 0 5.1 5.6V8.4a6.5 6.5 0 0 0 3.7 1.2V6.6a3.6 3.6 0 0 1-3.7-3.6V2z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
        </svg>
      );
    default:
      return <TripAdvisorOwl className={className} />;
  }
}
