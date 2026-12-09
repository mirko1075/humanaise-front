# Brand assets

The HumanAIse logo, icons and social images in this repo are **copies** of the official Brand Kit. Do not edit or regenerate them here: change the kit in `humanaise-marketing/brand/` (single source of truth for the visual identity), then copy the files again and update this table.

- Brand Kit version: **2.0.0**
- Source: `mirko1075/humanaise-marketing`, folder `brand/`, commit `0f48426` (branch `feat/brand-kit-2.0`; update the commit if the kit PR is squash-merged)
- The trademark clearance search is still open: nothing here states that the mark is verified or registrable.

| File in this repo | Kit source | sha256 |
|---|---|---|
| `src/imgs/brand/humanaise-horizontal-nopayoff-dark.svg` | `brand/logos/horizontal-nopayoff-dark-transparent.svg` | `a8849c46032d89186429f8a4012b5599a2059809b253f3c84ee982f6af6690b4` |
| `public/favicon.ico` | `brand/icons/favicon.ico` | `014d25f38218bc686382830e1db131da716e1dfa7a396260344a692dee624adc` |
| `public/favicon.svg` | `brand/icons/favicon.svg` | `7f22eea662d1f1919721dbdac998b288964e5266f9fb0bae36c9143ef981fce7` |
| `public/apple-touch-icon.png` | `brand/icons/apple-touch-icon.png` | `fd6a03d9eeb7d6aa1495df9aa613f83d7700bcd3adfccdcafec50e295e822045` |
| `public/icon-192.png` | `brand/icons/icon-192.png` | `3bab7de1375ac93a3978dc923700fe218a8180a63831caf8a7bff792db93a188` |
| `public/icon-512.png` | `brand/icons/icon-512.png` | `4f4e8c93f0a277b2454abfdfa06e7d5929c9484e612f2ac7e9bf5bf05e252c8e` |
| `public/og-image.png` | `brand/social/og-image.png` | `37f622db9b21e1524a26316cd70bd372bdd841174e170df037545ecb3f3bc237` |

Colour tokens in `tailwind.config.js` (`brand.midnight`, `brand.indigo`, `brand.cyan`, `brand.cyan-deep`) follow `brand/guidelines/BRAND.md` of the same kit version.

`vite.config.ts` excludes the brand PNGs from the image optimizer so they ship byte-identical (quality-80 quantisation bands the gradients). SVGs still go through svgo; the render difference is negligible.

Check that the copies still match:

```bash
sha256sum src/imgs/brand/*.svg public/favicon.* public/apple-touch-icon.png public/icon-*.png public/og-image.png
```
