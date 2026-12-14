/** Static TARS head for small spots (wordmark, icons). No JS. */
export function TarsHead({ className }: { className?: string }) {
  return (
    <svg viewBox="22 6 156 140" className={className} aria-hidden="true" focusable="false">
      <line x1="100" y1="50" x2="100" y2="27" className="stroke-ink" strokeWidth={6} strokeLinecap="round" />
      <circle cx="100" cy="20" r="10" className="fill-spark stroke-ink" strokeWidth={5} />
      <rect x="38" y="46" width="124" height="94" rx="42" className="fill-accent stroke-ink" strokeWidth={6} />
      <circle cx="78" cy="92" r="17" className="fill-surface stroke-ink" strokeWidth={5} />
      <circle cx="122" cy="92" r="17" className="fill-surface stroke-ink" strokeWidth={5} />
      <circle cx="80" cy="93" r="9" className="fill-ink" />
      <circle cx="124" cy="93" r="9" className="fill-ink" />
    </svg>
  );
}

/** Same head as a plain SVG string with literal colors, for the favicon and OG image. */
export const TARS_HEAD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="22 6 156 140"><line x1="100" y1="50" x2="100" y2="27" stroke="#14233a" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="20" r="10" fill="#ff9a62" stroke="#14233a" stroke-width="5"/><rect x="38" y="46" width="124" height="94" rx="42" fill="#7cc8ff" stroke="#14233a" stroke-width="6"/><circle cx="78" cy="92" r="17" fill="#fff" stroke="#14233a" stroke-width="5"/><circle cx="122" cy="92" r="17" fill="#fff" stroke="#14233a" stroke-width="5"/><circle cx="80" cy="93" r="9" fill="#14233a"/><circle cx="124" cy="93" r="9" fill="#14233a"/><ellipse cx="58" cy="117" rx="9" ry="5.5" fill="#ffb08a"/><ellipse cx="142" cy="117" rx="9" ry="5.5" fill="#ffb08a"/><path d="M90 116 Q100 126 110 116" fill="none" stroke="#14233a" stroke-width="4" stroke-linecap="round"/></svg>`;
