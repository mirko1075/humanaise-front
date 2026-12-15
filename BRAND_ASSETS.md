# Brand assets

The HumanAIse logo, icons and social images in this repo are **copies** of the official Brand Kit. Do not edit or regenerate them here. Change the kit in `humanaise-marketing/brand/` (single source of truth for the visual identity), then copy the files again and update this file.

- Brand Kit version: **2.0.0**
- Source: `mirko1075/humanaise-marketing`, folder `brand/`, commit **`8925a087a0f63e6fdc61cbe8d04c682275da6557`** on branch `feat/email-signature-logo` (PR #9). Replace it with the merge commit on `main` before merging. Every file copied earlier from `2e55605` (merge of PR #3) is byte-identical at this commit.
- Kit manifest: `brand/MANIFEST.sha256` at that commit. Each hash below must match it.
- The 2.0.0 master received final approval on 2026-12-09. The trademark clearance search is still open: nothing here states that the mark is verified or registrable.

## Files

This table lists every brand file shipped by this repo. "Served" is what the build publishes: PNG and ICO files are excluded from the image optimizer and ship unchanged, while SVG files go through svgo.

| File in this repo | Kit source | sha256 (repo = kit) | Served |
|---|---|---|---|
| `src/imgs/brand/humanaise-horizontal-nopayoff-dark.svg` | `brand/logos/horizontal-nopayoff-dark-transparent.svg` | `a8849c46032d89186429f8a4012b5599a2059809b253f3c84ee982f6af6690b4` | `/assets/humanaise-horizontal-nopayoff-dark-[hash].svg`: `c2d10de1155877ae9b5612c3d9486810c0e77510f350eacf920e1f1b174c8557` (svgo) |
| `public/favicon.ico` | `brand/icons/favicon.ico` | `014d25f38218bc686382830e1db131da716e1dfa7a396260344a692dee624adc` | same file |
| `public/favicon.svg` | `brand/icons/favicon.svg` | `7f22eea662d1f1919721dbdac998b288964e5266f9fb0bae36c9143ef981fce7` | `/favicon.svg`: `1e3e2a625a3a2224cade931e4172f73b691583707ab5189da5ca3add97a13b6c` (svgo) |
| `public/apple-touch-icon.png` | `brand/icons/apple-touch-icon.png` | `fd6a03d9eeb7d6aa1495df9aa613f83d7700bcd3adfccdcafec50e295e822045` | same file |
| `public/icon-192.png` | `brand/icons/icon-192.png` | `3bab7de1375ac93a3978dc923700fe218a8180a63831caf8a7bff792db93a188` | same file |
| `public/icon-512.png` | `brand/icons/icon-512.png` | `4f4e8c93f0a277b2454abfdfa06e7d5929c9484e612f2ac7e9bf5bf05e252c8e` | same file |
| `public/og-image.png` | `brand/social/og-image.png` | `37f622db9b21e1524a26316cd70bd372bdd841174e170df037545ecb3f3bc237` | same file |
| `public/email/signature-logo.png` | `brand/email/signature-logo.png` | `0e8818bada5760a28ea2f9bbb7726d32c6fcf3cfeb1e5fc8be0a5a4fc0db0caf` | same file |

## Email signature logo

`public/email/signature-logo.png` is served at `https://humanaise.com/email/signature-logo.png` and linked from the HumanAIse email signature. Every email already sent points to that URL. Do not move, rename or delete the file. If the kit changes it, overwrite it at the same path.

## Colour tokens

`tailwind.config.js` → `brand.*`, values from `brand/guidelines/BRAND.md` of the same kit version:

| Token | Value | Use |
|---|---|---|
| `brand.midnight` | `#0B1033` | Header and mobile-menu background, `theme-color` |
| `brand.indigo` | `#6A5CFF` | UI accent (not used yet) |
| `brand.cyan` | `#00D4FF` | Accent on dark backgrounds (not used yet) |
| `brand.cyan-deep` | `#0099B8` | Cyan on light backgrounds (not used yet) |

## Verify

Run from this repo, with `humanaise-marketing` checked out next to it at the source commit. Every line must print `OK`:

```bash
K=../humanaise-marketing/brand
grep -E '^\| `(src|public)/' BRAND_ASSETS.md | awk -F'`' '{print $2, $4, $6}' |
while read -r file src hash; do
  repo=$(sha256sum "$file" | cut -c1-64)
  kit=$(grep "  ${src#brand/}\$" "$K/MANIFEST.sha256" | cut -c1-64)
  [ "$repo" = "$hash" ] && [ "$kit" = "$hash" ] && echo "OK $file" || echo "MISMATCH $file"
done
```

## Merge order

1. Merge the kit PR (`humanaise-marketing#9`; for the first kit copy it was `#3`).
2. On this branch, set the source commit above to the merge commit on `main`, run Verify, and commit.
3. Merge this PR. A merge to `master` deploys to production through Vercel.
