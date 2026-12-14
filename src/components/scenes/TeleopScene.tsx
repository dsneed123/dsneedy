"use client";

import { useEffect, useRef, useState } from "react";
import { Tars } from "@/components/mascot/Tars";

/**
 * Teleoperation moment: TARS holds a controller and a generic two-link robot arm mirrors it,
 * moving a block back and forth. Every finished demonstration becomes a glowing data point
 * that flies into the "training data" tray. This is a general illustration, not real hardware.
 *
 * The arm is solved with two-link inverse kinematics on each frame and written straight to the
 * DOM (no React re-renders). It runs only while on screen, and shows a still frame under
 * reduced motion.
 */

const SHOULDER = { x: 190, y: 192 };
const L1 = 80;
const L2 = 72;
const PAD_A = 110;
const PAD_B = 270;
const REST_Y = 200; // wrist height when gripping a block on the table
const HOVER_Y = 116;
const CYCLE = 3600; // ms per demonstration

type Key = { t: number; x: "from" | "to"; y: number; open: number; carry: boolean };
const KEYS: Key[] = [
  { t: 0, x: "from", y: HOVER_Y, open: 1, carry: false },
  { t: 0.18, x: "from", y: REST_Y, open: 1, carry: false },
  { t: 0.27, x: "from", y: REST_Y, open: 0, carry: true },
  { t: 0.44, x: "from", y: HOVER_Y, open: 0, carry: true },
  { t: 0.66, x: "to", y: HOVER_Y, open: 0, carry: true },
  { t: 0.82, x: "to", y: REST_Y, open: 0, carry: true },
  { t: 0.89, x: "to", y: REST_Y, open: 1, carry: false },
  { t: 1, x: "to", y: HOVER_Y, open: 1, carry: false },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

function sample(phase: number, from: number, to: number) {
  let i = 0;
  while (i < KEYS.length - 2 && phase > KEYS[i + 1].t) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const k = smooth(Math.min(Math.max((phase - a.t) / (b.t - a.t), 0), 1));
  const ax = a.x === "from" ? from : to;
  const bx = b.x === "from" ? from : to;
  return { x: ax + (bx - ax) * k, y: a.y + (b.y - a.y) * k, open: a.open + (b.open - a.open) * k, carry: a.carry };
}

function solve(tx: number, ty: number) {
  const dx = tx - SHOULDER.x;
  const dy = ty - SHOULDER.y;
  const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1), L1 + L2 - 1);
  const a2 = Math.acos((d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2));
  const base = Math.atan2(dy, dx);
  // Two solutions: pick the one with the elbow raised (smaller y).
  const options = [1, -1].map((s) => {
    const a1 = base - Math.atan2(L2 * Math.sin(s * a2), L1 + L2 * Math.cos(s * a2));
    return { x: SHOULDER.x + L1 * Math.cos(a1), y: SHOULDER.y + L1 * Math.sin(a1) };
  });
  return options[0].y < options[1].y ? options[0] : options[1];
}

export default function TeleopScene() {
  const rootRef = useRef<HTMLDivElement>(null);
  const upperRef = useRef<SVGLineElement>(null);
  const upperInRef = useRef<SVGLineElement>(null);
  const foreRef = useRef<SVGLineElement>(null);
  const foreInRef = useRef<SVGLineElement>(null);
  const elbowRef = useRef<SVGCircleElement>(null);
  const wristRef = useRef<SVGGElement>(null);
  const fingerL = useRef<SVGLineElement>(null);
  const fingerR = useRef<SVGLineElement>(null);
  const blockRef = useRef<SVGGElement>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const stickRef = useRef<SVGGElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const pose = (wx: number, wy: number, open: number, carry: boolean, blockX: number) => {
      const e = solve(wx, wy);
      for (const [line, ax, ay, bx, by] of [
        [upperRef.current, SHOULDER.x, SHOULDER.y, e.x, e.y],
        [upperInRef.current, SHOULDER.x, SHOULDER.y, e.x, e.y],
        [foreRef.current, e.x, e.y, wx, wy],
        [foreInRef.current, e.x, e.y, wx, wy],
      ] as const) {
        line?.setAttribute("x1", String(ax));
        line?.setAttribute("y1", String(ay));
        line?.setAttribute("x2", String(bx));
        line?.setAttribute("y2", String(by));
      }
      elbowRef.current?.setAttribute("cx", String(e.x));
      elbowRef.current?.setAttribute("cy", String(e.y));
      wristRef.current?.setAttribute("transform", `translate(${wx} ${wy})`);
      const spread = 15 + open * 6;
      fingerL.current?.setAttribute("x1", String(-spread));
      fingerL.current?.setAttribute("x2", String(-spread));
      fingerR.current?.setAttribute("x1", String(spread));
      fingerR.current?.setAttribute("x2", String(spread));
      const bx = carry ? wx : blockX;
      const by = carry ? wy + 4 : REST_Y + 4;
      blockRef.current?.setAttribute("transform", `translate(${bx - 13} ${by})`);
      const sx = ((wx - SHOULDER.x) / 80) * 5;
      const sy = ((wy - 160) / 45) * 3.5;
      stickRef.current?.setAttribute("transform", `translate(${sx.toFixed(2)} ${sy.toFixed(2)})`);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const s = sample(0.55, PAD_A, PAD_B);
      pose(s.x, s.y, s.open, s.carry, PAD_A);
      return;
    }

    let raf = 0;
    let last = 0;
    let elapsed = 0;
    let visible = false;
    let demos = 0;
    let lastCycle = 0;
    const flights: { born: number; x: number; y: number }[] = [];

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      elapsed += last ? Math.min(now - last, 50) : 0;
      last = now;

      const cycle = Math.floor(elapsed / CYCLE);
      const phase = (elapsed % CYCLE) / CYCLE;
      const forward = cycle % 2 === 0;
      const from = forward ? PAD_A : PAD_B;
      const to = forward ? PAD_B : PAD_A;
      const s = sample(phase, from, to);
      pose(s.x, s.y, s.open, s.carry, phase < 0.27 ? from : to);

      // A demo is done the moment the block is released: launch a data point.
      const released = phase >= 0.89;
      if (released && lastCycle !== cycle + 1) {
        lastCycle = cycle + 1;
        demos += 1;
        flights.push({ born: elapsed, x: to, y: REST_Y });
        if (countRef.current) countRef.current.textContent = String(demos);
      }
      dotRefs.current.forEach((dot, i) => {
        const f = flights[flights.length - 1 - i];
        if (!dot) return;
        if (!f) {
          dot.setAttribute("opacity", "0");
          return;
        }
        const k = Math.min((elapsed - f.born) / 900, 1);
        const e = 1 - Math.pow(1 - k, 2);
        const x = f.x + (330 - f.x) * e;
        const y = f.y + (26 - f.y) * e - Math.sin(e * Math.PI) * 50;
        dot.setAttribute("cx", x.toFixed(1));
        dot.setAttribute("cy", y.toFixed(1));
        dot.setAttribute("opacity", k < 1 ? "1" : "0");
      });
      if (flights.length > 4) flights.shift();

      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
      setAnimating(true);
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(root);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="Illustration: TARS uses a controller to guide a robot arm as it moves a block. Each finished demonstration becomes a data point for training."
      className="on-light relative grid aspect-[16/9] w-full grid-cols-[30%_1fr] items-end overflow-hidden rounded-lg border border-line bg-surface bg-grid p-4 shadow-3 sm:p-6"
    >
      <div aria-hidden="true" className="relative z-10 flex h-full items-end">
        <Tars pose="controller" recording={animating} stickRef={stickRef} className="h-[78%] w-full" />
        <div className="teleop-waves absolute right-[-6%] top-[30%] flex gap-1">
          <span />
          <span />
          <span />
        </div>
      </div>

      <svg viewBox="0 0 360 260" className="h-full w-full" aria-hidden="true">
        {/* Training data tray */}
        <g transform="translate(296 8)">
          <rect width="64" height="36" rx="12" className="fill-butter stroke-ink" strokeWidth={2.5} />
          <circle cx="16" cy="18" r="5" className="fill-spark" />
          <circle cx="30" cy="18" r="5" className="fill-accent" />
          <circle cx="44" cy="18" r="5" className="fill-spark" />
        </g>

        {/* Table and pads */}
        <line x1="12" y1="230" x2="348" y2="230" className="stroke-ink" strokeWidth={3} strokeLinecap="round" />
        <rect x={PAD_A - 22} y="230" width="44" height="7" rx="3" className="fill-sky stroke-ink" strokeWidth={2} />
        <rect x={PAD_B - 22} y="230" width="44" height="7" rx="3" className="fill-mint stroke-ink" strokeWidth={2} />

        {/* Block */}
        <g ref={blockRef} transform={`translate(${PAD_A - 13} ${REST_Y + 4})`}>
          <rect width="26" height="26" rx="6" className="fill-spark stroke-ink" strokeWidth={2.5} />
          <circle cx="13" cy="13" r="4" className="fill-white/70" />
        </g>

        {/* Arm base */}
        <path d="M160 230 L170 204 H210 L220 230 Z" className="fill-ink-2 stroke-ink" strokeWidth={2.5} strokeLinejoin="round" />

        {/* Links: dark outline + light core, so they read as rounded tubes */}
        <line ref={upperRef} x1={SHOULDER.x} y1={SHOULDER.y} x2="150" y2="130" className="stroke-ink" strokeWidth={18} strokeLinecap="round" />
        <line ref={upperInRef} x1={SHOULDER.x} y1={SHOULDER.y} x2="150" y2="130" className="stroke-surface" strokeWidth={11} strokeLinecap="round" />
        <line ref={foreRef} x1="150" y1="130" x2={PAD_A} y2={HOVER_Y} className="stroke-ink" strokeWidth={15} strokeLinecap="round" />
        <line ref={foreInRef} x1="150" y1="130" x2={PAD_A} y2={HOVER_Y} className="stroke-accent" strokeWidth={8} strokeLinecap="round" />
        <circle cx={SHOULDER.x} cy={SHOULDER.y} r="10" className="fill-accent stroke-ink" strokeWidth={3} />
        <circle ref={elbowRef} cx="150" cy="130" r="8" className="fill-spark stroke-ink" strokeWidth={3} />

        {/* Gripper */}
        <g ref={wristRef} transform={`translate(${PAD_A} ${HOVER_Y})`}>
          <rect x="-24" y="-6" width="48" height="10" rx="5" className="fill-ink" />
          <line ref={fingerL} x1="-21" y1="2" x2="-21" y2="22" className="stroke-ink" strokeWidth={5} strokeLinecap="round" />
          <line ref={fingerR} x1="21" y1="2" x2="21" y2="22" className="stroke-ink" strokeWidth={5} strokeLinecap="round" />
        </g>

        {/* Data points in flight */}
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={i}
            ref={(el) => {
              dotRefs.current[i] = el;
            }}
            r="6"
            opacity="0"
            className="fill-spark stroke-white"
            strokeWidth={2}
          />
        ))}
      </svg>

      <p aria-hidden="true" className="absolute bottom-3 right-4 rounded-full bg-surface/90 px-3 py-1 font-mono text-xs text-ink-2">
        {animating ? (
          <>
            training data: <span ref={countRef}>0</span> demos
          </>
        ) : (
          "each demo → training data"
        )}
      </p>
    </div>
  );
}
