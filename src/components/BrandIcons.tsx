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
