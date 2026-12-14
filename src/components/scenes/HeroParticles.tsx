"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#7cc8ff", "#ff9a62", "#1a5fa8", "#7cc8ff", "#4fcb98"];

type Particle = { x0: number; y0: number; x1: number; y1: number; r: number; c: string; delay: number };

/**
 * Sensor dots drift in from around the hero and settle into a wavy underline beneath the
 * accent words. The headline itself is real text that renders first; this is a decorative
 * canvas layered on top that takes no layout space. It stops drawing once settled.
 */
export default function HeroParticles({ targetId }: { targetId: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const target = document.getElementById(targetId);
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !target || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 640 || (navigator.hardwareConcurrency ?? 8) <= 4;
    const count = small ? 22 : 56;
    const seeds = Array.from({ length: count }, () => [Math.random(), Math.random(), Math.random()]);
    let parts: Particle[] = [];
    let raf = 0;
    let start = 0;
    let settled = reduce;
    let hostW = 0;
    let hostH = 0;

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const hr = host.getBoundingClientRect();
      hostW = hr.width;
      hostH = hr.height;
      canvas.width = Math.round(hostW * dpr);
      canvas.height = Math.round(hostH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const lines = Array.from(target.getClientRects());
      const total = lines.reduce((sum, r) => sum + r.width, 0);
      parts = seeds.map(([a, b, c], i) => {
        let t = ((i + 0.5) / count) * total;
        let line = lines[lines.length - 1];
        for (const r of lines) {
          if (t <= r.width) {
            line = r;
            break;
          }
          t -= r.width;
        }
        return {
          x0: a * hostW,
          y0: b * hostH,
          x1: line.left - hr.left + Math.min(t, line.width),
          y1: line.bottom - hr.top + 2 + Math.sin(i * 0.9) * 3,
          r: 2 + c * 2.4,
          c: COLORS[i % COLORS.length],
          delay: c * 500,
        };
      });
    };

    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const draw = (elapsed: number) => {
      ctx.clearRect(0, 0, hostW, hostH);
      let done = true;
      for (const p of parts) {
        const k = settled ? 1 : Math.min(Math.max((elapsed - p.delay) / 1500, 0), 1);
        if (k < 1) done = false;
        const e = ease(k);
        const x = p.x0 + (p.x1 - p.x0) * e + Math.sin(e * Math.PI) * 24 * (p.r - 3);
        const y = p.y0 + (p.y1 - p.y0) * e;
        ctx.globalAlpha = 0.2 + 0.8 * e;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      return done;
    };

    const tick = (now: number) => {
      if (!start) start = now;
      if (draw(now - start)) {
        settled = true;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    layout();
    if (settled) draw(0);
    else raf = requestAnimationFrame(tick);

    const relayout = () => {
      layout();
      if (settled) draw(0);
    };
    const ro = new ResizeObserver(relayout);
    ro.observe(host);
    document.fonts?.ready.then(relayout);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [targetId]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
