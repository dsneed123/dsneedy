"use client";

import dynamic from "next/dynamic";

// Canvas-only decoration: skipped during server rendering and loaded after hydration.
export const HeroParticles = dynamic(() => import("./HeroParticles"), { ssr: false });
