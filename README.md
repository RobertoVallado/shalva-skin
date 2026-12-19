# Shalva Skin Studio

Website for **Shalva Skin Studio**, a skin care and facial studio: https://shalvaskinstudio.com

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

## Structure

```
src/
  config/      site.ts (business details, links), sections.ts (anchors + nav order)
  data/        language-neutral content: treatment ids, opening hours
  i18n/        i18next setup, language URLs, typed keys, locales/{es,en}.json
  seo/         head.ts: per-language meta, hreflang, Open Graph, geo tags, schema.org BeautySalon
  entry-server.tsx  render used by scripts/prerender.mjs
  hooks/       useScrolled
  components/
    layout/    Header, Footer, NavLinks, LanguageSwitcher
    sections/  Hero, Services, About, Contact
    ui/        Section, SectionHeading, Logo, Anchor, WhatsAppLink, Leaf
    forms/     ContactForm, Field
  styles/      tokens, base, layout, shared ui classes (component CSS is colocated)
```

## SEO

Targets searches for Mérida, Yucatán. `npm run build` writes `dist/index.html` (es-MX) and `dist/en/index.html` (en). Each has its own title, description, canonical URL, hreflang alternates, Open Graph tags, geo tags and schema.org `BeautySalon` structured data, all generated from `src/config/site.ts`, `src/data/*` and the locales. The build also writes `sitemap.xml`. `robots.txt` lives in `public/`.

Before launch, fill in the street address, postal code, exact coordinates and phone in `src/config/site.ts`. Then submit the sitemap in Google Search Console and create a Google Business Profile with the same name, address and phone.

## Editing content

- Copy for both languages: `src/i18n/locales/{es,en}.json`. Keys are type-checked, and both files must have the same keys.
- Add or reorder a treatment: edit the id list in `src/data/services.ts` and add `services.items.<id>` (name, text) to both locales.
- The site's goal is contact, not sales: no prices are listed, and every call to action opens WhatsApp or goes to the contact form.
- Business details (WhatsApp, email, Instagram, Formspree id): `src/config/site.ts`

## Deploy

1. Run `npm run deploy`.
2. In the repo settings, under Pages, set the source to the `gh-pages` branch.
3. At the DNS provider, point `shalvaskinstudio.com` to GitHub Pages: A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus a `www` CNAME to `robertovallado.github.io`.
