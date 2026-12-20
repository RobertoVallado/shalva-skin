# Shalva Skin Studio

Website for **Shalva Skin Studio**, at-home facial and relaxation treatments in Mérida, Yucatán: https://shalvaskinstudio.com

Built from the [personal-hub react landing page](https://github.com/RobertoVallado/personal-hub_react-landing-page) stencil.

## Stack

- React 18 + Vite + TypeScript
- react-i18next: Spanish (default, at `/`) and English (at `/en/`)
- Static prerendering at build time, so each language ships as full HTML with its own SEO tags
- Contact form via [FormSubmit](https://formsubmit.co) (no account needed)
- GitHub Pages, with a custom domain set in `public/CNAME`

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # writes dist/
```

## Structure

```
src/
  config/      settings.json (editable business values), site.ts (reads settings, builds links), sections.ts (anchors + nav), pages.ts (one page per language)
  data/        language-neutral content: treatment ids, opening hours, photos
  i18n/        i18next setup, language URLs, typed keys, locales/{es,en}.json (each loaded as its own chunk)
  seo/         head.ts: per-language meta, hreflang, Open Graph, geo tags, schema.org HealthAndBeautyBusiness
  entry-server.tsx  render used by scripts/prerender.mjs
  hooks/       useScrolled
  components/
    layout/    Header, Footer, NavLinks, LanguageSwitcher, ContactBubble (floating contact button)
    sections/  Hero, Services (accordion), Appointment (how a visit works, policies), Contact
    ui/        Section, SectionHeading, Disclosure (accordion), Logo, Anchor, WhatsAppLink, Icon, Photo
    forms/     ContactForm, Field
  styles/      fonts (self-hosted), tokens, base, layout, shared ui classes (component CSS is colocated)
  assets/      brand (logo SVGs), photos (WebP), fonts (woff2)
```

## SEO

Targets searches for Mérida, Yucatán. `npm run build` writes `dist/index.html` (es-MX) and `dist/en/index.html` (en). Each has its own title, description, canonical URL, hreflang alternates, Open Graph and Twitter tags (link-preview cards `public/og-es.png` and `public/og-en.png`, 1200x630: logo, service and city, treatments and WhatsApp. They are rendered from the settings and locales by `npm run og`, which needs Google Chrome; rerun it after changing the phone, treatments or copy), geo tags and schema.org `HealthAndBeautyBusiness` structured data, all generated from `src/config/settings.json`, `src/data/*` and the locales. The build also writes `sitemap.xml` and a `robots.txt` that points to it.

Shalva is a home-service (service-area) business, so the structured data lists the area served (Mérida, Yucatán) instead of a street address. Then submit the sitemap in Google Search Console and create a Google Business Profile with the same name, address and phone.

## App settings

All business values live in `src/config/settings.json`. Edit that file and rebuild; nothing else needs to change.

| Key | What it is |
|---|---|
| `phone.whatsapp` | WhatsApp number with country code, digits only (`529991341180`) |
| `phone.display` | How the number is shown on the page (`999 134 1180`) |
| `email` | Contact email. Leave `""` to hide it everywhere |
| `instagram` | Instagram handle without `@`. Leave `""` to hide it everywhere |
| `formsubmitAlias` | Optional. FormSubmit delivers form messages to `email`. After the first message, FormSubmit emails an activation link and then a random alias: put the alias here so the address no longer appears in the page code. If both are empty, the form shows the "try WhatsApp" error |
| `areasServed` | Cities served, used in the structured data. The first one is the locality |
| `hours` | Opening hours: `days` is a key in `contact.days` in the locales, `opens`/`closes` are 24h times |
| `siteUrl`, `businessName` | Canonical URL and business name |

Fonts (Cormorant Garamond, Karla) are self-hosted in `src/assets/fonts/` and preloaded, so no request goes to Google Fonts.

## Editing content

- Copy for both languages: `src/i18n/locales/{es,en}.json`. Keys are type-checked, and both files must have the same keys.
- Add or reorder a treatment: edit the id list in `src/data/services.ts` and add `services.items.<id>` (name, text, detail) to both locales. Treatments open as an accordion (`src/components/ui/Disclosure.tsx`).
- "How your at-home visit works": item order in `src/data/appointment.ts`, copy in `appointment.items.<id>` (title, text).
- The site's goal is contact, not sales: no prices are listed, and every call to action opens WhatsApp or goes to the contact form.

## Deploy

Every push to `main` builds and publishes the site to https://shalvaskinstudio.com with GitHub Actions (`.github/workflows/deploy.yml`). Pages deploys from GitHub Actions, with the custom domain set in Settings > Pages and HTTPS enforced. The old address, https://robertovallado.github.io/shalva-skin/, redirects to the domain.

DNS (GoDaddy): four A records on `@` to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, four AAAA records to `2606:50c0:8000::153` through `2606:50c0:8003::153`, and a `www` CNAME to `robertovallado.github.io`.

Building for another address (a staging copy, for example): set the repo variable `SITE_URL` (Settings > Secrets and variables > Actions > Variables), or `VITE_SITE_URL` locally. It overrides `siteUrl` from `src/config/settings.json`, and its path becomes the base the site is served from.

After launch, submit `https://shalvaskinstudio.com/sitemap.xml` in Google Search Console.

## Brand assets

`src/assets/brand/` holds the logo as vector SVG, traced from the official 1080px logo artwork and compressed (coordinates on the 1080px grid, paths merged by color): `emblem.svg` and `wordmark.svg` (sage `#929E86`, gold `#b8a06e`, copper `#C19978`), plus `-light` versions for dark backgrounds. The favicon and touch icon in `public/` are rendered from the emblem. If the designer can supply the original vector files, drop them in with the same names.

## Brand palette

Defined in `src/styles/tokens.css`:

| Token | Color | Use |
|---|---|---|
| `--olive-strong` | `#55644F` | Buttons, headings, small labels, footer and contact button |
| `--olive` | `#7C8B6F` | Subtitles, labels, icons |
| `--sage` | `#929E86` | Logo green; soft backgrounds and details |
| `--cream` | `#FCF9F2` | Page background (the logo's background) |
| `--copper` | `#C19978` | Minimal accent: thin lines and dots only |

## Photo credits

Stock photos, free for commercial use. Attribution isn't required, but they're listed here so their source and license stay on record. Replace them with the studio's own photos when available.

| File | Source | Photographer | License |
|---|---|---|---|
| `src/assets/photos/hero-facial-*.webp` (cropped) | https://unsplash.com/photos/RbIcMsh0NSk | kimia kazemi | [Unsplash License](https://unsplash.com/license) |
| `src/assets/photos/spa-essentials-*.webp` (cropped) | https://www.pexels.com/photo/shower-bath-essentials-for-daily-routine-6690828/ | Tara Winstead | [Pexels License](https://www.pexels.com/license/) |

To add or swap a photo: export WebP at 480 and 800 px wide (quality ~72), place them in `src/assets/photos/`, register them in `src/data/photos.ts`, and add `photos.<id>` alt text to both locales.
