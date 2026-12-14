import { InView } from "@/components/motion/InView";

/** Pillar 1: a controller stick and an arm that moves in sync with it. CSS-only. */
export function MiniTeleop() {
  return (
    <InView className="mini-teleop aspect-[240/150] w-full" aria-hidden="true">
      <svg viewBox="0 0 240 150" className="h-full w-full">
        <rect x="14" y="74" width="86" height="44" rx="22" className="fill-butter stroke-ink" strokeWidth={2.5} />
        <g className="mt-stick">
          <circle cx="40" cy="96" r="8" className="fill-ink" />
        </g>
        <circle cx="74" cy="90" r="4.5" className="fill-spark stroke-ink" strokeWidth={1.5} />
        <circle cx="84" cy="101" r="4.5" className="fill-accent stroke-ink" strokeWidth={1.5} />
        <path d="M108 72 q12 -10 24 0 M114 62 q6 -6 12 0" fill="none" className="mt-signal stroke-accent-ink" strokeWidth={3} strokeLinecap="round" />
        <line x1="140" y1="128" x2="226" y2="128" className="stroke-ink" strokeWidth={3} strokeLinecap="round" />
        <path d="M168 128 l6 -14 h20 l6 14 z" className="fill-ink-2 stroke-ink" strokeWidth={2} strokeLinejoin="round" />
        <g className="mt-arm">
          <line x1="184" y1="112" x2="184" y2="64" className="stroke-ink" strokeWidth={13} strokeLinecap="round" />
          <line x1="184" y1="112" x2="184" y2="64" className="stroke-surface" strokeWidth={7} strokeLinecap="round" />
          <g className="mt-fore">
            <line x1="184" y1="64" x2="214" y2="52" className="stroke-ink" strokeWidth={11} strokeLinecap="round" />
            <line x1="184" y1="64" x2="214" y2="52" className="stroke-accent" strokeWidth={5} strokeLinecap="round" />
            <path d="M214 52 l8 -8 M214 52 l10 2" className="stroke-ink" strokeWidth={3.5} strokeLinecap="round" />
          </g>
          <circle cx="184" cy="64" r="6" className="fill-spark stroke-ink" strokeWidth={2.5} />
        </g>
        <circle cx="184" cy="112" r="7" className="fill-accent stroke-ink" strokeWidth={2.5} />
        <circle className="mt-data fill-spark" cx="214" cy="40" r="5" />
      </svg>
    </InView>
  );
}

/** Pillar 3: three terminal lines that resolve to a green check. CSS-only. */
export function MiniTerminal() {
  return (
    <InView className="mini-term flex aspect-[240/150] w-full flex-col justify-center gap-2 rounded-md border border-[#22324a] bg-dark p-4 font-mono text-xs text-[#dbe7f5]" aria-hidden="true">
      <span className="mterm-line">$ agent run task.md</span>
      <span className="mterm-line">› reading files…</span>
      <span className="mterm-line">› testing on local model…</span>
      <span className="mterm-line font-semibold text-[#7ee0b0]">✓ done</span>
    </InView>
  );
}
