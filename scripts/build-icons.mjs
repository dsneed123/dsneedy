// Builds the one mark used as favicon and header logo: an ink square with the
// lower-right quadrant in signal red. Run with `npm run icons`.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const INK = '#1a1a1a';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" rx="7" fill="${INK}"/>
  <path d="M10 8h5a8 8 0 0 1 0 16h-5z" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linejoin="round"/>
</svg>`;

await writeFile('src/app/icon.svg', svg);

const png = (size) => sharp(Buffer.from(svg)).resize(size, size, { kernel: 'nearest' }).png().toBuffer();

await writeFile('src/app/icon.png', await png(512));

// Hand-rolled ICO: ICONDIR + one ICONDIRENTRY per size, each holding a PNG.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(png));

const dir = Buffer.alloc(6);
dir.writeUInt16LE(0, 0); // reserved
dir.writeUInt16LE(1, 2); // type: icon
dir.writeUInt16LE(sizes.length, 4);

let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s === 256 ? 0 : s, 0); // width
  e.writeUInt8(s === 256 ? 0 : s, 1); // height
  e.writeUInt8(0, 2); // palette
  e.writeUInt8(0, 3); // reserved
  e.writeUInt16LE(1, 4); // colour planes
  e.writeUInt16LE(32, 6); // bits per pixel
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return e;
});

await writeFile('src/app/favicon.ico', Buffer.concat([dir, ...entries, ...pngs]));
console.log('icon.svg, icon.png (512), favicon.ico (16/32/48) written');
