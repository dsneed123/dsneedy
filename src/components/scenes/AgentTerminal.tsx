"use client";

import { useEffect, useState } from "react";
import { useInViewOnce } from "@/components/motion/InView";

type Line = { kind: "cmd" | "out" | "ok"; text: string };

// An illustrative session showing what TARS does. It is not a transcript of a real run.
const LINES: Line[] = [
  { kind: "cmd", text: "tars start" },
  { kind: "out", text: "› picked up issue #42: add retry to model download" },
  { kind: "out", text: "› planning the change… 3 steps" },
  { kind: "out", text: "› build ✓   tests ✓   lint ✓" },
  { kind: "out", text: "› reviewing its own diff… looks good" },
  { kind: "ok", text: "✓ opened pull request #43" },
];

/**
 * Lines appear one by one once the terminal is in view. Every line is rendered from the start
 * (only hidden), so the box never changes size. Under reduced motion, everything shows at once.
 */
export default function AgentTerminal() {
  const [ref, inView] = useInViewOnce<HTMLDivElement>();
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => {
        setTyped(LINES[0].text.length);
        setShown(LINES.length);
      });
      return () => cancelAnimationFrame(id);
    }
    const cmdLength = LINES[0].text.length;
    let cancelled = false;
    let timer = 0;
    // Type the command a character at a time, then reveal one output line every ~550ms.
    const step = (chars: number, lines: number) => {
      if (cancelled) return;
      if (chars < cmdLength) {
        setTyped(chars + 1);
        timer = window.setTimeout(() => step(chars + 1, lines), 65);
      } else if (lines < LINES.length) {
        setShown(lines + 1);
        timer = window.setTimeout(() => step(chars, lines + 1), 550);
      }
    };
    timer = window.setTimeout(() => step(0, 1), 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [inView]);

  return (
    <figure className="m-0">
      <div
        ref={ref}
        className="overflow-hidden rounded-lg border-2 border-ink bg-ink font-mono text-[0.8125rem] leading-relaxed text-[#dbe7f5] shadow-[0_4px_0_var(--ink)] sm:text-sm"
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-spark" />
          <span className="h-3 w-3 rounded-full bg-butter" />
          <span className="h-3 w-3 rounded-full bg-accent" />
          <span className="ml-2 text-xs text-[#a9b8cb]">tars · ~/projects/app</span>
        </div>
        <ol className="space-y-1 p-4 sm:p-5" aria-label="Illustrative TARS session">
          {LINES.map((line, i) => {
            const visible = i === 0 ? true : i < shown;
            const text = i === 0 ? line.text.slice(0, typed) : line.text;
            return (
              <li
                key={i}
                className={`whitespace-pre-wrap transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"} ${
                  line.kind === "ok" ? "font-semibold text-[#7ee0b0]" : line.kind === "cmd" ? "text-white" : ""
                }`}
              >
                {line.kind === "cmd" && <span className="text-accent">$ </span>}
                <span className="sr-only">{line.text}</span>
                <span aria-hidden="true">{text}</span>
                {i === 0 && typed < line.text.length && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="mt-2 text-sm text-ink-3">Illustrative session.</figcaption>
    </figure>
  );
}
