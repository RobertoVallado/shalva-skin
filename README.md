# Shalva Skin Studio

Website for **Shalva Skin Studio**, at-home facial and relaxation treatments in Mérida, Yucatán: https://shalvaskinstudio.com

Built from the [personal-hub react landing page](https://github.com/RobertoVallado/personal-hub_react-landing-page) stencil.

## Stack

- React 18 + Vite + TypeScript
- react-i18next: Spanish (default, at `/`) and English (at `/en/`)
- Static prerendering at build time, so each language ships as full HTML with its own SEO tags
- Formspree contact form
- GitHub Pages, with a custom domain set in `public/CNAME`

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run deploy   # builds, then publishes dist/ to the gh-pages branch
```

## Page versions

| URL | Version |
|---|---|
| `/`, `/en/` | **Public site** (minimal). Indexed, in the sitemap. |
| `/completo/`, `/en/completo/` | **Presentation version** (longer, for client review). `noindex`, canonical points to the public page, not in the sitemap. |

Both share the same sections and design. The full version adds extras (promo strip, intent picker, process steps, gift card band, service tags and durations, about values). Everything specific to it lives in `src/components/full/` and the `full` key of each locale. To retire it: delete that folder and key, the `full` entry in `src/config/pages.ts`, and the `full &&` lines the type checker then flags.

## Structure

```
src/
  config/      site.ts (business details, links), sections.ts (anchors + nav), pages.ts (languages x versions)
  data/        language-neutral content: treatment ids, opening hours, photos
  i18n/        i18next setup, language URLs, typed keys, locales/{es,en}.json
  seo/         head.ts: per-language meta, hreflang, Open Graph, geo tags, schema.org BeautySalon
  entry-server.tsx  render used by scripts/prerender.mjs
  hooks/       useScrolled, useVariant
  components/
    layout/    Header, Footer, NavLinks, LanguageSwitcher, ContactBubble (floating contact button)
    sections/  Hero, Services, About, Contact
    full/      extras for the presentation version only
    ui/        Section, SectionHeading, Logo, Anchor, WhatsAppLink, Icon, Photo
    forms/     ContactForm, Field
  styles/      tokens, base, layout, shared ui classes (component CSS is colocated)
```

## SEO

Targets searches for Mérida, Yucatán. `npm run build` writes `dist/index.html` (es-MX) and `dist/en/index.html` (en). Each has its own title, description, canonical URL, hreflang alternates, Open Graph tags, geo tags and schema.org `BeautySalon` structured data, all generated from `src/config/site.ts`, `src/data/*` and the locales. The build also writes `sitemap.xml`. `robots.txt` lives in `public/`.

Shalva is a home-service (service-area) business, so the structured data lists the area served (Mérida, Yucatán) instead of a street address. Then submit the sitemap in Google Search Console and create a Google Business Profile with the same name, address and phone.

## Editing content

- Copy for both languages: `src/i18n/locales/{es,en}.json`. Keys are type-checked, and both files must have the same keys.
- Add or reorder a treatment: edit the id list in `src/data/services.ts` and add `services.items.<id>` (name, text) to both locales.
- The site's goal is contact, not sales: no prices are listed, and every call to action opens WhatsApp or goes to the contact form.
- Business details (WhatsApp, email, Instagram, Formspree id): `src/config/site.ts`

## Deploy

1. Run `npm run deploy`.
2. In the repo settings, under Pages, set the source to the `gh-pages` branch.
3. At the DNS provider, point `shalvaskinstudio.com` to GitHub Pages: A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus a `www` CNAME to `robertovallado.github.io`.

## Brand assets

`src/assets/brand/` holds the logo as vector SVG, traced from the official 1080px logo artwork: `emblem.svg` and `wordmark.svg` (sage `#929E86`, gold `#b8a06e`, copper `#C19978`), plus `-light` versions for dark backgrounds. The favicon and touch icon in `public/` are rendered from the emblem. If the designer can supply the original vector files, drop them in with the same names.

## Brand palette

Defined in `src/styles/tokens.css`:

| Token | Color | Use |
|---|---|---|
| `--olive-strong` | `#55644F` | Buttons, headings, dark bands (footer, gift band) |
| `--olive` | `#7C8B6F` | Subtitles, labels, icons |
| `--sage` | `#929E86` | Logo green; soft backgrounds and details |
| `--cream` | `#FCF9F2` | Page background (the logo's background) |
| `--copper` | `#C19978` | Minimal accent: thin lines and dots only |

## Photo credits

Stock photos, free for commercial use. Attribution isn't required, but they're listed here so their source and license stay on record. Replace them with the studio's own photos when available.

| File | Source | Photographer | License |
|---|---|---|---|
| `src/assets/photos/hero-facial-*.webp` (cropped) | https://unsplash.com/photos/RbIcMsh0NSk | kimia kazemi | [Unsplash License](https://unsplash.com/license) |
| `src/assets/photos/about-spa-essentials-*.webp` (cropped) | https://www.pexels.com/photo/shower-bath-essentials-for-daily-routine-6690828/ | Tara Winstead | [Pexels License](https://www.pexels.com/license/) |

To add or swap a photo: export WebP at 480 and 800 px wide (quality ~72), place them in `src/assets/photos/`, register them in `src/data/photos.ts`, and add `photos.<id>` alt text to both locales.
