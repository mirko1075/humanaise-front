// One-off: renders public/images/costa-smeralda-og.svg (the design source) to
// public/images/costa-smeralda-og.png (1200x630), the social preview of /{lang}/costa-smeralda.
// Facebook, LinkedIn, X and WhatsApp don't show SVG og:images, so the page points to the PNG.
// Run `node scripts/generate-og-costa-smeralda.mjs` after editing the SVG; the PNG is committed,
// the build does not run this.
import sharp from 'sharp';

const SRC = 'public/images/costa-smeralda-og.svg';
const OUT = 'public/images/costa-smeralda-og.png';

await sharp(SRC, { density: 72 })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log(`wrote ${OUT}`);
