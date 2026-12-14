"use client";

import { m, useAnimationControls, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useId, useRef, useState, type Ref } from "react";

/**
 * TARS, the site mascot: an original character built from simple shapes. It has a sky-blue
 * head with a dark sensor visor and LED eyes, a slim antenna, a white torso, one short arm,
 * one two-segment gripper arm, and a tracked base.
 *
 * Behaviors: blinks, follows the cursor with its eyes (fine pointers only), waves,
 * squishes on hover. All motion turns off under prefers-reduced-motion.
 */

export type TarsPose = "idle" | "wave" | "controller" | "cheer" | "confused";

type TarsProps = {
  pose?: TarsPose;
  /** Eyes follow the pointer while TARS is on screen. */
  track?: boolean;
  /** Accessible name. Leave empty for decorative use (aria-hidden). */
  label?: string;
  className?: string;
  /** Pulses the antenna and chest light, as if recording a demonstration. */
  recording?: boolean;
  /** Joystick group, so a scene can drive it directly. */
  stickRef?: Ref<SVGGElement>;
  /** Change this number to replay the wave. */
  waveKey?: number;
};

const S = 3; // outline width
const EYES = [82, 118] as const;
const VISOR = "#0f1a2b";

export function Tars({
  pose = "idle",
  track = false,
  label,
  className,
  recording = false,
  stickRef,
  waveKey = 0,
}: TarsProps) {
  const reduce = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 24 });
  const sy = useSpring(py, { stiffness: 180, damping: 24 });
  const lids = useAnimationControls();
  const body = useAnimationControls();
  const [hover, setHover] = useState(false);

  // Eyes follow the pointer. One rAF per pointer move, paused while off screen.
  useEffect(() => {
    if (!track || reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const svg = svgRef.current;
    if (!svg) return;
    let inView = true;
    let frame = 0;
    let last: PointerEvent | null = null;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) {
        px.set(0);
        py.set(0);
      }
    });
    io.observe(svg);
    const update = () => {
      frame = 0;
      if (!last || !inView) return;
      const r = svg.getBoundingClientRect();
      const dx = last.clientX - (r.left + r.width / 2);
      const dy = last.clientY - (r.top + r.height * 0.32);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(d / 260, 1) * 4.5;
      px.set((dx / d) * k);
      py.set((dy / d) * k * 0.8);
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [track, reduce, px, py]);

  // Blink every 3 to 6 seconds, with an occasional double blink.
  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    let timer = 0;
    const blink = () => lids.start({ scaleY: [0, 1, 0], transition: { duration: 0.2, times: [0, 0.5, 1] } });
    const loop = () => {
      timer = window.setTimeout(async () => {
        if (cancelled) return;
        await blink();
        if (!cancelled && Math.random() < 0.25) await blink();
        if (!cancelled) loop();
      }, 2800 + Math.random() * 3200);
    };
    loop();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [reduce, lids]);

  const onEnter = () => {
    setHover(true);
    if (!reduce) {
      body.start({
        scaleX: [1, 1.06, 0.98, 1],
        scaleY: [1, 0.92, 1.04, 1],
        transition: { duration: 0.55, ease: "easeOut" },
      });
    }
  };

  const happy = pose === "cheer";
  const waving = pose === "wave" && !reduce;
  const holdsController = pose === "controller";
  const fillBox = { transformBox: "fill-box" as const };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 200 240"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      onPointerEnter={onEnter}
      onPointerLeave={() => setHover(false)}
    >
      <defs>
        <clipPath id={`tars-visor-${uid}`}>
          <rect x="60" y="62" width="80" height="28" rx="10" />
        </clipPath>
      </defs>

      <ellipse cx="100" cy="234" rx="44" ry="5" className="fill-ink/10" />

      <g className="tars-bob">
        <m.g animate={body} style={{ ...fillBox, originX: 0.5, originY: 1 }}>
          {/* Tracked base */}
          <rect x="91" y="196" width="18" height="10" rx="2" className="fill-ink-2" />
          <rect x="68" y="204" width="64" height="22" rx="11" className="fill-ink-2 stroke-ink" strokeWidth={S} />
          <circle cx="80" cy="215" r="5" className="fill-white/30" />
          <circle cx="100" cy="215" r="5" className="fill-white/30" />
          <circle cx="120" cy="215" r="5" className="fill-white/30" />

          {/* Stubby left arm (hidden while holding the controller) */}
          {!holdsController && (
            <m.g
              style={{ ...fillBox, originX: 1, originY: 0.5 }}
              animate={{ rotate: pose === "cheer" ? 70 : pose === "confused" ? -10 : 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 14 }}
            >
              <rect
                x="30"
                y="150"
                width="28"
                height="12"
                rx="5"
                transform="rotate(-14 56 156)"
                className="fill-surface stroke-ink"
                strokeWidth={S}
              />
            </m.g>
          )}

          {/* Torso */}
          <path
            d="M60 126 H140 Q149 126 148 135 L142 192 Q141 200 133 200 H67 Q59 200 58 192 L52 135 Q51 126 60 126 Z"
            className="fill-surface stroke-ink"
            strokeWidth={S}
            strokeLinejoin="round"
          />
          <rect x="76" y="146" width="48" height="22" rx="5" className="fill-bg stroke-ink" strokeWidth={2} />
          <rect x="84" y="155" width="20" height="4" rx="2" className="fill-line-strong" />
          <circle
            cx="114"
            cy="157"
            r="3.5"
            className={`fill-[#4fcb98] ${recording ? "tars-pulse" : ""}`}
          />

          {/* Gripper arm: upper arm, elbow joint and forearm with a two-finger claw */}
          {!holdsController && (
            <g>
              <rect x="142" y="152" width="24" height="12" rx="5" className="fill-surface stroke-ink" strokeWidth={S} />
              <m.g
                key={waveKey}
                style={{ ...fillBox, originX: 0.5, originY: 1 }}
                initial={{ rotate: pose === "confused" ? 35 : 0 }}
                animate={
                  waving
                    ? { rotate: [0, -28, 14, -28, 14, 0] }
                    : { rotate: pose === "confused" ? 35 : pose === "cheer" ? -12 : 0 }
                }
                transition={waving ? { duration: 1.8, delay: 0.4, ease: "easeInOut" } : { type: "spring", stiffness: 260, damping: 16 }}
              >
                <rect x="160.5" y="118" width="12" height="40" rx="5" className="fill-surface stroke-ink" strokeWidth={S} />
                <path d="M161.5 120 C154 112 156 104 163 100" fill="none" className="stroke-ink" strokeWidth={4} strokeLinecap="round" />
                <path d="M171.5 120 C179 112 177 104 170 100" fill="none" className="stroke-ink" strokeWidth={4} strokeLinecap="round" />
              </m.g>
              <circle cx="166.5" cy="158.5" r="5.5" className="fill-accent-ink stroke-ink" strokeWidth={2.5} />
            </g>
          )}

          {/* Controller pose: two arms reaching a little gamepad */}
          {holdsController && (
            <g>
              <path d="M60 156 Q64 178 80 186" fill="none" className="stroke-ink" strokeWidth={14} strokeLinecap="round" />
              <path d="M60 156 Q64 178 80 186" fill="none" className="stroke-surface" strokeWidth={7} strokeLinecap="round" />
              <path d="M140 156 Q136 178 120 186" fill="none" className="stroke-ink" strokeWidth={14} strokeLinecap="round" />
              <path d="M140 156 Q136 178 120 186" fill="none" className="stroke-surface" strokeWidth={7} strokeLinecap="round" />
              <rect x="70" y="176" width="60" height="26" rx="13" className="fill-butter stroke-ink" strokeWidth={S} />
              <g ref={stickRef}>
                <circle cx="86" cy="189" r="5.5" className="fill-ink" />
              </g>
              <circle cx="113" cy="185" r="3.2" className="fill-spark stroke-ink" strokeWidth={1.5} />
              <circle cx="120" cy="192" r="3.2" className="fill-accent stroke-ink" strokeWidth={1.5} />
            </g>
          )}

          {/* Head */}
          <m.g
            style={{ ...fillBox, originX: 0.5, originY: 1 }}
            animate={{ rotate: pose === "confused" ? -8 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
          >
            {/* Neck */}
            <rect x="90" y="110" width="20" height="18" rx="3" className="fill-ink-2 stroke-ink" strokeWidth={S} />
            {/* Antenna */}
            <line x1="100" y1="40" x2="100" y2="22" className="stroke-ink" strokeWidth={S} strokeLinecap="round" />
            <m.circle
              cx="100"
              cy="19"
              r="4.5"
              className={`fill-spark stroke-ink ${recording ? "tars-pulse" : ""}`}
              strokeWidth={2.5}
              animate={hover && !reduce ? { y: [0, -3, 0] } : { y: 0 }}
              transition={{ duration: 0.4 }}
            />
            {/* Side sensors */}
            <rect x="42" y="62" width="12" height="28" rx="3" className="fill-accent-ink stroke-ink" strokeWidth={S} />
            <rect x="146" y="62" width="12" height="28" rx="3" className="fill-accent-ink stroke-ink" strokeWidth={S} />
            {/* Head */}
            <rect x="50" y="40" width="100" height="74" rx="20" className="fill-accent stroke-ink" strokeWidth={S} />
            <path d="M62 50 H86" fill="none" className="stroke-white/60" strokeWidth={4} strokeLinecap="round" />
            <rect x="60" y="62" width="80" height="28" rx="10" fill={VISOR} className="stroke-ink" strokeWidth={S} />

            {/* LED eyes inside the visor */}
            <g clipPath={`url(#tars-visor-${uid})`}>
              {happy
                ? EYES.map((cx) => (
                    <path
                      key={cx}
                      d={`M${cx - 9} 80 Q${cx} 70 ${cx + 9} 80`}
                      fill="none"
                      className="stroke-accent"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                  ))
                : (
                  <m.g style={{ x: sx, y: sy }}>
                    {EYES.map((cx) => (
                      <rect
                        key={cx}
                        x={cx - 9}
                        y={pose === "confused" && cx === EYES[1] ? 74 : 71.5}
                        width={18}
                        height={pose === "confused" && cx === EYES[1] ? 4 : 9}
                        rx={2}
                        className="fill-accent"
                        style={{ filter: "drop-shadow(0 0 3px rgb(124 200 255 / 0.9))" }}
                      />
                    ))}
                  </m.g>
                )}
              <m.rect
                x={60}
                y={62}
                width={80}
                height={28}
                fill={VISOR}
                initial={{ scaleY: 0 }}
                animate={lids}
                style={{ ...fillBox, originY: 0 }}
              />
            </g>
          </m.g>
        </m.g>
      </g>
    </svg>
  );
}
