// One-off: generates public/images/serigrafie-og.png (1200x630), the social preview of
// /it/soluzioni/serigrafie. Run `node scripts/generate-og-serigrafie.mjs` after changing the copy below;
// the PNG is committed, the build does not run this. Colors from the Brand Kit (tailwind `brand.*`).
import sharp from 'sharp';

const W = 1200;
const H = 630;
const LOGO = 'src/imgs/brand/humanaise-horizontal-nopayoff-dark.svg';
const OUT = 'public/images/serigrafie-og.png';

const background = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0B1033"/>
      <stop offset="1" stop-color="#1e1b6b"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="1080" cy="560" r="260" fill="#6A5CFF" opacity="0.18"/>
  <circle cx="1150" cy="80" r="140" fill="#00D4FF" opacity="0.10"/>
  <rect x="80" y="210" width="88" height="6" rx="3" fill="#00D4FF"/>
  <g font-family="DejaVu Sans, Arial, sans-serif" fill="#ffffff">
    <text x="80" y="290" font-size="56" font-weight="bold">Automazione per serigrafie</text>
    <text x="80" y="360" font-size="56" font-weight="bold">e ricamifici</text>
    <text x="80" y="440" font-size="30" fill="#c7d2fe">Ordini, schede di lavorazione e produzione:</text>
    <text x="80" y="482" font-size="30" fill="#c7d2fe">richiedi un’analisi gratuita dei tuoi processi.</text>
    <text x="80" y="570" font-size="24" fill="#00D4FF">humanaise.com/it/soluzioni/serigrafie</text>
  </g>
</svg>`;

const logo = await sharp(LOGO).resize({ width: 300 }).png().toBuffer();

await sharp(Buffer.from(background))
  .composite([{ input: logo, top: 80, left: 80 }])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log(`wrote ${OUT}`);
