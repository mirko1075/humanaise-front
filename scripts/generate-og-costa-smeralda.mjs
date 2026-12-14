// One-off: generates public/images/costa-smeralda-og-{lang}.png (1200x630), the social preview of
// /{lang}/costa-smeralda, one per language. Run `node scripts/generate-og-costa-smeralda.mjs` after
// changing the copy or the template; the PNGs are committed, the build does not run this.
// Copy follows landing.costaSmeralda in src/constants/i18n/{lang}.ts (hero.badge, hero.title,
// the "in 4 languages, 24/7" highlight): keep them in step when that copy changes.
import sharp from 'sharp';

const COPY = {
  it: {
    badge: 'PILOT GRATUITO 30 GIORNI',
    titleLead: 'AI Concierge per',
    region: 'Costa Smeralda',
    subtitle: 'Assistente WhatsApp per ville di lusso, yacht e servizi concierge',
    footer: '24/7 in 4 lingue',
  },
  en: {
    badge: 'FREE 30-DAY PILOT',
    titleLead: 'AI Concierge for',
    region: 'Costa Smeralda',
    subtitle: 'WhatsApp assistant for luxury villas, yachts and concierge services',
    footer: '24/7 in 4 languages',
  },
  es: {
    badge: 'PILOTO GRATUITO 30 DÍAS',
    titleLead: 'AI Concierge para',
    region: 'Costa Esmeralda',
    subtitle: 'Asistente WhatsApp para villas de lujo, yates y servicios concierge',
    footer: '24/7 en 4 idiomas',
  },
  fr: {
    badge: 'PILOTE GRATUIT 30 JOURS',
    titleLead: 'AI Concierge pour',
    region: 'Costa Smeralda',
    subtitle: 'Assistant WhatsApp pour villas de luxe, yachts et services concierge',
    footer: '24h/24 en 4 langues',
  },
};

const svg = (c) => `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0B1D3A"/>
      <stop offset="60%" style="stop-color:#0e2347"/>
      <stop offset="100%" style="stop-color:#1a1060"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="6" height="630" fill="#C4A55A" opacity="0.8"/>
  <circle cx="950" cy="180" r="220" fill="#C4A55A" opacity="0.04"/>
  <circle cx="200" cy="480" r="180" fill="#4f46e5" opacity="0.06"/>
  <text x="72" y="80" font-family="Georgia, serif" font-size="18" font-weight="700" letter-spacing="6" fill="#C4A55A" opacity="0.9">HUMANAISE</text>
  <rect x="72" y="120" width="260" height="34" rx="17" fill="#C4A55A" opacity="0.12"/>
  <rect x="72" y="120" width="260" height="34" rx="17" fill="none" stroke="#C4A55A" stroke-width="1" opacity="0.4"/>
  <text x="202" y="143" font-family="system-ui, sans-serif" font-size="12" font-weight="600" letter-spacing="2" fill="#C4A55A" text-anchor="middle" dominant-baseline="middle">${c.badge}</text>
  <text x="72" y="240" font-family="Georgia, serif" font-size="62" font-weight="700" fill="#FFFFFF" opacity="0.97">${c.titleLead}</text>
  <text x="72" y="320" font-family="Georgia, serif" font-size="62" font-weight="700" fill="#C4A55A">${c.region}</text>
  <text x="72" y="390" font-family="system-ui, sans-serif" font-size="22" fill="#FFFFFF" opacity="0.65">${c.subtitle}</text>
  <rect x="72" y="440" width="80" height="2" fill="#C4A55A" opacity="0.6"/>
  <text x="72" y="490" font-family="system-ui, sans-serif" font-size="16" fill="#FFFFFF" opacity="0.45">Porto Cervo  ·  Porto Rotondo  ·  Arzachena  ·  ${c.footer}</text>
  <text x="1128" y="600" font-family="system-ui, sans-serif" font-size="16" fill="#C4A55A" opacity="0.5" text-anchor="end">humanaise.com</text>
</svg>`;

for (const [lang, c] of Object.entries(COPY)) {
  const out = `public/images/costa-smeralda-og-${lang}.png`;
  await sharp(Buffer.from(svg(c))).png({ compressionLevel: 9 }).toFile(out);
  console.log(`wrote ${out}`);
}
