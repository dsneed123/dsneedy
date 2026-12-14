"use client";

import { m, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { pipeline } from "@content/fauna";
import { Tars } from "@/components/mascot/Tars";

/**
 * "How a robot learns": SOP → Teleop capture → QA → Training → Deployed robot.
 *
 * Desktop with motion: a tall section with a sticky stage. Scrolling moves TARS along the
 * track and lights up each stage in turn.
 * Mobile, reduced motion or no JS: a plain list where every stage is visible at once.
 */

function StageIcon({ id }: { id: (typeof pipeline)[number]["id"] }) {
  const common = { fill: "none", className: "stroke-ink", strokeWidth: 2.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (id) {
    case "sop":
      return (
        <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
          <rect x="10" y="8" width="28" height="34" rx="6" className="fill-surface stroke-ink" strokeWidth={2.5} />
          <rect x="17" y="4" width="14" height="8" rx="3" className="fill-accent stroke-ink" strokeWidth={2.5} />
          <path d="M16 22l3 3 5-6M16 33h16" {...common} />
        </svg>
      );
    case "teleop":
      return (
        <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
          <rect x="6" y="16" width="36" height="20" rx="10" className="fill-butter stroke-ink" strokeWidth={2.5} />
          <circle cx="16" cy="26" r="3.5" className="fill-ink" />
          <circle cx="31" cy="23" r="2.5" className="fill-spark" />
          <circle cx="35" cy="29" r="2.5" className="fill-accent" />
        </svg>
      );
    case "qa":
      return (
        <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
          <circle cx="21" cy="21" r="12" className="fill-mint stroke-ink" strokeWidth={2.5} />
          <path d="M30 30l10 10" {...common} strokeWidth={4} />
          <circle cx="17" cy="19" r="2.5" className="fill-spark" />
          <circle cx="24" cy="23" r="2.5" className="fill-accent" />
          <circle className="qa-reject fill-err" cx="40" cy="10" r="3" />
        </svg>
      );
    case "train":
      return (
        <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
          <path d="M10 14L24 8l14 6v20l-14 6-14-6z" className="fill-lilac stroke-ink" strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M10 14l14 6 14-6M24 20v20" {...common} />
          <circle cx="24" cy="20" r="3" className="fill-spark" />
        </svg>
      );
    case "deploy":
      return (
        <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
          <path d="M14 40h20" {...common} />
          <path d="M24 40V28l-8-10" {...common} strokeWidth={5} />
          <circle cx="24" cy="28" r="3.5" className="fill-accent stroke-ink" strokeWidth={2} />
          <path d="M12 14l4 4m-8 0l4-4" {...common} />
          <rect x="28" y="10" width="11" height="11" rx="3" className="fill-spark stroke-ink" strokeWidth={2} />
        </svg>
      );
  }
}

export default function LearningPipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  const [stage, setStage] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const left = useTransform(scrollYProgress, [0.04, 0.96], ["10%", "90%"]);
  const fill = useTransform(scrollYProgress, [0.04, 0.96], ["0%", "100%"]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (v) => setStage(Math.min(pipeline.length - 1, Math.floor(v * pipeline.length))));

  const scrubbing = desktop && !reduce;

  return (
    <div ref={ref} className={scrubbing ? "relative h-[280vh]" : "relative"}>
      <div
        className={
          scrubbing
            ? "sticky top-[var(--header-h)] flex h-[calc(100svh-var(--header-h))] flex-col justify-center"
            : ""
        }
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-2xl font-bold sm:text-3xl">How a robot learns</h3>
          <p className="max-w-sm text-sm text-ink-3">A general picture of robot learning, not a depiction of Amazon systems.</p>
        </div>

        <div className="relative">
          {/* Track and travelling TARS (desktop scrub only) */}
          {scrubbing && (
            <>
              <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[118px] h-1.5 rounded-full bg-line">
                <m.div className="h-full rounded-full bg-accent" style={{ width: fill }} />
              </div>
              <m.div aria-hidden="true" className="absolute top-0 w-20 -translate-x-1/2" style={{ left }}>
                <Tars pose={stage === pipeline.length - 1 ? "cheer" : stage === 1 ? "controller" : "idle"} className="h-24 w-20" />
              </m.div>
            </>
          )}

          <ol className={scrubbing ? "grid grid-cols-5 gap-4 pt-[140px]" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-5"}>
            {pipeline.map((step, i) => {
              const on = !scrubbing || i <= stage;
              const current = scrubbing && i === stage;
              return (
                <li
                  key={step.id}
                  aria-current={current ? "step" : undefined}
                  data-stage={step.id}
                  data-on={on}
                  className={`flex flex-col gap-3 rounded-lg border-2 p-5 transition-all duration-500 ease-[var(--ease-squish)] ${
                    on ? "border-ink shadow-[0_4px_0_var(--ink)]" : "border-line"
                  } ${current ? "-translate-y-1.5 bg-butter" : on ? "bg-surface" : "bg-surface/60"}`}
                >
                  <div className="flex items-center justify-between">
                    <StageIcon id={step.id} />
                    <span className="font-mono text-sm text-ink-3">0{i + 1}</span>
                  </div>
                  <h4 className="font-display text-lg font-bold">{step.title}</h4>
                  <p className={`text-[0.9375rem] leading-snug ${on ? "text-ink-2" : "text-ink-3"}`}>{step.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
