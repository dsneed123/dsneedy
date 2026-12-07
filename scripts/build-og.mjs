import sharp from 'sharp';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect x="0" y="0" width="1200" height="8" fill="#1a1a1a"/>
  <text x="96" y="268" font-family="DejaVu Sans, Arial, sans-serif" font-size="76" font-weight="600" fill="#1a1a1a">Davis Sneed</text>
  <text x="96" y="356" font-family="DejaVu Sans, Arial, sans-serif" font-size="46" font-weight="400" fill="#525252">AI automation engineer in Seattle</text>
  <text x="96" y="534" font-family="DejaVu Sans, Arial, sans-serif" font-size="30" font-weight="400" fill="#6b6b6b">dsneedy.com</text>
</svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/media/og-card.png');
console.log('og-card.png written');
