"use client";

import { m, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useInViewOnce } from "@/components/motion/InView";

// Scattered task cards: [x, y, rotation]
const TASKS: [number, number, number][] = [
  [14, 18, -12], [58, 8, 8], [24, 64, 6], [86, 52, -6],
  [8, 106, 10], [62, 98, -10], [110, 16, -4], [104, 86, 12],
];
const BIN = { x: 186, y: 70 };

/** A messy pile of manual tasks gets sorted into a tidy stack by three tiny bots, then zapped done. */
export default function AutomationSwarm() {
  const reduce = useReducedMotion();
  const [ref, inView] = useInViewOnce<HTMLDivElement>();
  const [run, setRun] = useState(0);
  const playing = inView && !reduce;

  return (
    <div
      ref={ref}
      onPointerEnter={() => setRun((r) => r + 1)}
      className="aspect-[240/150] w-full"
      aria-hidden="true"
    >
      <svg viewBox="0 0 240 150" className="h-full w-full">
        {/* Bin */}
        <path d={`M${BIN.x - 30} ${BIN.y - 22} h60 l-6 62 h-48 z`} className="fill-surface stroke-ink" strokeWidth={2.5} strokeLinejoin="round" />
        <m.path
          key={`zap-${run}`}
          d={`M${BIN.x + 4} ${BIN.y - 44} l-10 16 h10 l-8 16`}
          fill="none"
          className="stroke-spark"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={playing ? { opacity: [0, 1, 0], scale: [0.6, 1.15, 1] } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: TASKS.length * 0.16 + 0.7 }}
          style={{ transformBox: "fill-box", originX: 0.5, originY: 0.5 }}
        />

        {/* Task cards */}
        {TASKS.map(([x, y, r], i) => (
          <m.g
            key={`${i}-${run}`}
            initial={{ x, y, rotate: r, scale: 1, opacity: 1 }}
            animate={
              playing
                ? {
                    // Lift, fly into the bin, and settle as a tidy stack.
                    x: [x, BIN.x - 15, BIN.x - 15],
                    y: [y, BIN.y - 30, BIN.y + 14 - i * 4],
                    rotate: [r, 0, 0],
                    scale: [1, 0.9, 1],
                  }
                : { x, y, rotate: r }
            }
            transition={{ duration: 0.9, delay: 0.3 + i * 0.16, ease: [0.34, 1.2, 0.64, 1], times: [0, 0.6, 1] }}
          >
            <rect width="30" height="22" rx="5" className={i % 3 === 0 ? "fill-peach stroke-ink" : i % 3 === 1 ? "fill-butter stroke-ink" : "fill-sky stroke-ink"} strokeWidth={2} />
            <path d="M6 8h18M6 14h11" className="stroke-ink/40" strokeWidth={2.5} strokeLinecap="round" />
          </m.g>
        ))}

        {/* Three tiny helper bots */}
        {[0, 1, 2].map((i) => (
          <m.g
            key={i}
            initial={{ x: 140 + i * 30, y: 122 }}
            animate={playing ? { y: [122, 114, 122] } : { y: 122 }}
            transition={{ duration: 0.6, repeat: playing ? 4 : 0, delay: i * 0.12 }}
          >
            <rect x="-11" y="-9" width="22" height="18" rx="8" className="fill-accent stroke-ink" strokeWidth={2} />
            <circle cx="-4" cy="0" r="2.2" className="fill-ink" />
            <circle cx="4" cy="0" r="2.2" className="fill-ink" />
            <line x1="0" y1="-9" x2="0" y2="-14" className="stroke-ink" strokeWidth={2} />
            <circle cx="0" cy="-15" r="2.5" className="fill-spark" />
          </m.g>
        ))}
      </svg>
    </div>
  );
}
