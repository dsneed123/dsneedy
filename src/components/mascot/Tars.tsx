"use client";

import { m, useAnimationControls, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useId, useRef, useState, type Ref } from "react";

/**
 * TARS, the site mascot: an original character built from simple shapes. It has a sky-blue
 * squircle head, round eyes, peach cheek LEDs, an apricot sensor-dot antenna, a cloud-white
 * body, one stubby arm, one two-segment gripper arm, and a single ball-wheel.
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

const S = 3.5; // outline width
const EYES = [78, 122] as const;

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
      const dy = last.clientY - (r.top + r.height * 0.38);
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

  const happy = hover || pose === "cheer";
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
        {EYES.map((cx) => (
          <clipPath key={cx} id={`tars-eye-${cx}-${uid}`}>
            <circle cx={cx} cy={92} r={17} />
          </clipPath>
        ))}
      </defs>

      <ellipse cx="100" cy="234" rx="44" ry="5" className="fill-ink/10" />

      <g className="tars-bob">
        <m.g animate={body} style={{ ...fillBox, originX: 0.5, originY: 1 }}>
          {/* Ball-wheel */}
          <rect x="91" y="196" width="18" height="10" rx="3" className="fill-ink-2" />
          <circle cx="100" cy="215" r="15" className="fill-ink-2 stroke-ink" strokeWidth={S} />
          <circle cx="95" cy="210" r="4" className="fill-white/50" />

          {/* Stubby left arm (hidden while holding the controller) */}
          {!holdsController && (
            <m.g
              style={{ ...fillBox, originX: 1, originY: 0.5 }}
              animate={{ rotate: pose === "cheer" ? 70 : pose === "confused" ? -10 : 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 14 }}
            >
              <rect
                x="34"
                y="152"
                width="30"
                height="14"
                rx="7"
                transform="rotate(-18 62 159)"
                className="fill-surface stroke-ink"
                strokeWidth={S}
              />
            </m.g>
          )}

          {/* Body */}
          <path
            d="M64 146 H136 Q145 146 144 155 L138 194 Q137 202 129 202 H71 Q63 202 62 194 L56 155 Q55 146 64 146 Z"
            className="fill-surface stroke-ink"
            strokeWidth={S}
            strokeLinejoin="round"
          />
          <circle
            cx="100"
            cy="168"
            r="7"
            className={`fill-[#4fcb98] stroke-ink ${recording ? "tars-pulse" : ""}`}
            strokeWidth={2.5}
          />

          {/* Gripper arm: upper arm, elbow joint and forearm with a two-finger claw */}
          {!holdsController && (
            <g>
              <rect x="136" y="152" width="30" height="13" rx="6.5" className="fill-surface stroke-ink" strokeWidth={S} />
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
                <rect x="160" y="118" width="13" height="40" rx="6.5" className="fill-surface stroke-ink" strokeWidth={S} />
                <path d="M161.5 120 C154 112 156 104 163 100" fill="none" className="stroke-ink" strokeWidth={4} strokeLinecap="round" />
                <path d="M171.5 120 C179 112 177 104 170 100" fill="none" className="stroke-ink" strokeWidth={4} strokeLinecap="round" />
              </m.g>
              <circle cx="166.5" cy="158.5" r="6" className="fill-accent stroke-ink" strokeWidth={3} />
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
            <line x1="100" y1="50" x2="100" y2="27" className="stroke-ink" strokeWidth={S} strokeLinecap="round" />
            <m.circle
              cx="100"
              cy="20"
              r="8"
              className={`fill-spark stroke-ink ${recording ? "tars-pulse" : ""}`}
              strokeWidth={3}
              animate={happy && !reduce ? { y: [0, -3, 0] } : { y: 0 }}
              transition={{ duration: 0.4 }}
            />
            <rect x="29" y="80" width="12" height="28" rx="6" className="fill-accent-ink stroke-ink" strokeWidth={3} />
            <rect x="159" y="80" width="12" height="28" rx="6" className="fill-accent-ink stroke-ink" strokeWidth={3} />
            <rect x="38" y="46" width="124" height="94" rx="42" className="fill-accent stroke-ink" strokeWidth={S} />
            <path d="M58 70 Q62 59 76 56" fill="none" className="stroke-white/70" strokeWidth={5} strokeLinecap="round" />

            {/* Eyes */}
            {happy && pose !== "confused"
              ? EYES.map((cx) => (
                  <path
                    key={cx}
                    d={`M${cx - 12} 97 Q${cx} 81 ${cx + 12} 97`}
                    fill="none"
                    className="stroke-ink"
                    strokeWidth={4.5}
                    strokeLinecap="round"
                  />
                ))
              : EYES.map((cx) => (
                  <g key={cx}>
                    <g clipPath={`url(#tars-eye-${cx}-${uid})`}>
                      <circle cx={cx} cy={92} r={17} className="fill-surface" />
                      <m.g style={{ x: sx, y: sy }}>
                        <circle cx={cx} cy={93} r={8.5} className="fill-ink" />
                        <circle cx={cx + 3} cy={89.5} r={2.6} className="fill-white" />
                      </m.g>
                      <m.rect
                        x={cx - 18}
                        y={74}
                        width={36}
                        height={36}
                        className="fill-accent"
                        initial={{ scaleY: 0 }}
                        animate={lids}
                        style={{ ...fillBox, originY: 0 }}
                      />
                    </g>
                    <circle cx={cx} cy={92} r={17} fill="none" className="stroke-ink" strokeWidth={3} />
                  </g>
                ))}

            {/* Cheek LEDs */}
            <ellipse cx="58" cy="117" rx="9" ry="5.5" className="fill-[#ffb08a] transition-opacity duration-300" opacity={happy ? 1 : 0.7} />
            <ellipse cx="142" cy="117" rx="9" ry="5.5" className="fill-[#ffb08a] transition-opacity duration-300" opacity={happy ? 1 : 0.7} />

            {/* Mouth */}
            {pose === "confused" ? (
              <path d="M92 121 Q97 116 102 121 T112 121" fill="none" className="stroke-ink" strokeWidth={3.5} strokeLinecap="round" />
            ) : happy ? (
              <path d="M89 115 Q100 132 111 115 Z" className="fill-ink stroke-ink" strokeWidth={2} strokeLinejoin="round" />
            ) : (
              <path d="M90 116 Q100 126 110 116" fill="none" className="stroke-ink" strokeWidth={3.5} strokeLinecap="round" />
            )}
          </m.g>
        </m.g>
      </g>
    </svg>
  );
}
