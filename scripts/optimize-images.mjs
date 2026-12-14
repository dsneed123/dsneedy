// Pre-sizes source images into AVIF + WebP, since static export can't optimize at runtime.
// Usage: npm run images   (sources live in assets/, outputs go to public/media/)
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const jobs = [
  { src: "assets/headshot.png", out: "public/media/headshot", widths: [320, 640] },
  { src: "assets/awo-hero.png", out: "public/media/projects/awo", widths: [640, 1280] },
];

for (const job of jobs) {
  await mkdir(path.dirname(job.out), { recursive: true });
  for (const w of job.widths) {
    const img = sharp(job.src).resize({ width: w, withoutEnlargement: true });
    await img.clone().avif({ quality: 55 }).toFile(`${job.out}-${w}.avif`);
    await img.clone().webp({ quality: 78 }).toFile(`${job.out}-${w}.webp`);
    console.log(`${job.out}-${w}.{avif,webp}`);
  }
}
