/** Static TARS head for small spots (wordmark, icons). No JS. */
export function TarsHead({ className }: { className?: string }) {
  return (
    <svg viewBox="36 8 128 120" className={className} aria-hidden="true" focusable="false">
      <line x1="100" y1="40" x2="100" y2="20" className="stroke-ink" strokeWidth={5} strokeLinecap="round" />
      <circle cx="100" cy="17" r="6" className="fill-spark stroke-ink" strokeWidth={4} />
      <rect x="42" y="62" width="12" height="28" rx="3" className="fill-accent-ink stroke-ink" strokeWidth={5} />
      <rect x="146" y="62" width="12" height="28" rx="3" className="fill-accent-ink stroke-ink" strokeWidth={5} />
      <rect x="50" y="40" width="100" height="74" rx="20" className="fill-accent stroke-ink" strokeWidth={5} />
      <rect x="60" y="62" width="80" height="28" rx="10" fill="#0f1a2b" />
      <rect x="73" y="71.5" width="18" height="9" rx="2" fill="#a8dbff" />
      <rect x="109" y="71.5" width="18" height="9" rx="2" fill="#a8dbff" />
    </svg>
  );
}

/** Same head as a plain SVG string with literal colors, for the favicon and OG image. */
export const TARS_HEAD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="36 8 128 120"><line x1="100" y1="40" x2="100" y2="20" stroke="#0f1a2b" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="17" r="6" fill="#ff9a62" stroke="#0f1a2b" stroke-width="4"/><rect x="42" y="62" width="12" height="28" rx="3" fill="#1a5fa8" stroke="#0f1a2b" stroke-width="5"/><rect x="146" y="62" width="12" height="28" rx="3" fill="#1a5fa8" stroke="#0f1a2b" stroke-width="5"/><rect x="50" y="40" width="100" height="74" rx="20" fill="#7cc8ff" stroke="#0f1a2b" stroke-width="5"/><rect x="60" y="62" width="80" height="28" rx="10" fill="#0f1a2b"/><rect x="73" y="71.5" width="18" height="9" rx="2" fill="#a8dbff"/><rect x="109" y="71.5" width="18" height="9" rx="2" fill="#a8dbff"/></svg>`;
