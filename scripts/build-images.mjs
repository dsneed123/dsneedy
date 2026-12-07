// Generates responsive AVIF/WebP/JPEG variants into public/media/gen/.
// Run with `npm run images`. Output is committed, so the static export and CI
// never need sharp at build time.
import sharp from 'sharp';
import { mkdir, writeFile, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';

const SRC = 'public/media';
const OUT = 'public/media/gen';

/** @type {{file: string, name: string, widths: number[], fit?: string}[]} */
const JOBS = [
  { file: 'headshot.png', name: 'headshot', widths: [360, 540, 720] },
  { file: 'awo-hero.png', name: 'awo-hero', widths: [640, 1040, 1560, 2080] },
  { file: 'awo-builder.png', name: 'awo-builder', widths: [640, 1040, 1560, 2080] },
  // Both sources are a small logo floating in a large white field, which is why
  // they read as illegible smudges at 40px. Trim the field first.
  { file: 'qualitest-logo.jpg', name: 'qualitest-logo', widths: [112, 224], trim: true },
  { file: 'insightglobal-logo.png', name: 'insightglobal-logo', widths: [112, 224], trim: true }
];

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

let total = 0;
const manifest = {};

for (const job of JOBS) {
  const src = join(SRC, job.file);
  const prepared = job.trim
    ? await sharp(src).flatten({ background: '#ffffff' }).trim({ threshold: 12 }).toBuffer()
    : src;
  const meta = await sharp(prepared).metadata();
  const entry = { width: meta.width, height: meta.height, ratio: meta.width / meta.height, sizes: [] };

  for (const w of job.widths) {
    // Trimmed wordmarks are small sources shown in a 112px slot; allow the 2x
    // variant to upscale rather than dropping it and leaving no sizes at all.
    if (w > meta.width && !job.trim) continue;
    const h = Math.round(w / entry.ratio);
    const base = sharp(prepared).resize(w, h, { fit: 'inside', withoutEnlargement: false });

    const avif = await base.clone().avif({ quality: 58, effort: 6 }).toBuffer();
    const webp = await base.clone().webp({ quality: 78, effort: 5 }).toBuffer();

    await writeFile(join(OUT, `${job.name}-${w}.avif`), avif);
    await writeFile(join(OUT, `${job.name}-${w}.webp`), webp);
    total += avif.length + webp.length;
    entry.sizes.push({ w, h, avif: avif.length, webp: webp.length });
  }

  // One raster fallback at the largest emitted width, for browsers without WebP.
  const fallbackW = entry.sizes.at(-1).w;
  const fallbackH = entry.sizes.at(-1).h;
  const png = job.file.endsWith('.png');
  const buf = await sharp(prepared)
    .resize(fallbackW, fallbackH, { fit: 'inside', withoutEnlargement: false })
    [png ? 'png' : 'jpeg'](png ? { compressionLevel: 9, palette: true } : { quality: 80, mozjpeg: true })
    .toBuffer();
  await writeFile(join(OUT, `${job.name}-${fallbackW}.${png ? 'png' : 'jpg'}`), buf);
  total += buf.length;
  entry.fallback = { w: fallbackW, h: fallbackH, ext: png ? 'png' : 'jpg', bytes: buf.length };

  manifest[job.name] = entry;
  const kb = (n) => (n / 1024).toFixed(1) + ' KB';
  console.log(
    `${job.name.padEnd(20)} ${meta.width}x${meta.height} -> ` +
      entry.sizes.map((s) => `${s.w}:${kb(s.avif)}`).join('  ')
  );
}

await writeFile(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
const files = await readdir(OUT);
console.log(`\n${files.length} files, ${(total / 1024).toFixed(1)} KB total in ${OUT}`);
