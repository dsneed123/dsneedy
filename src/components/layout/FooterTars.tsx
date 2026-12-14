"use client";

import { Tars } from "@/components/mascot/Tars";
import { useInViewOnce } from "@/components/motion/InView";

/** TARS waves goodbye once the footer scrolls into view. */
export function FooterTars() {
  const [ref, inView] = useInViewOnce<HTMLDivElement>("0px");
  return (
    <div ref={ref} className="h-16 w-14 shrink-0">
      <Tars pose={inView ? "wave" : "idle"} waveKey={inView ? 1 : 0} className="h-full w-full" />
    </div>
  );
}
