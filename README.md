# Shalva Skin Studio

Website for **Shalva Skin Studio**, a skin care and facial studio: https://shalvaskinstudio.com

Built from the [personal-hub react landing page](https://github.com/RobertoVallado/personal-hub_react-landing-page) stencil.

## Stack

- React 18 + Vite + TypeScript
- react-i18next: Spanish (default) and English, with browser detection and the choice remembered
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
  data/        language-neutral content: services, intents, hours
  i18n/        i18next setup, typed keys, locales/{es,en}.json
  hooks/       useScrolled, useWhatsAppHref
  components/
    layout/    Header, Footer, NavLinks, PromoStrip, LanguageSwitcher
    sections/  Hero, Intent, Services, Process, About, GiftCard, Visit
    ui/        Section, SectionHeading, Logo, Anchor, WhatsAppLink, Leaf
    forms/     ContactForm, Field
  styles/      tokens, base, layout, shared ui classes (component CSS is colocated)
```

## Editing content

- Copy for both languages: `src/i18n/locales/{es,en}.json`. Keys are type-checked, and both files must have the same keys.
- Add or reorder a treatment: add an entry to `src/data/services.ts` and add `services.items.<id>` to both locales.
- Business details (WhatsApp, email, Instagram, Formspree id): `src/config/site.ts`

## Deploy

1. Run `npm run deploy`.
2. In the repo settings, under Pages, set the source to the `gh-pages` branch.
3. At the DNS provider, point `shalvaskinstudio.com` to GitHub Pages: A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus a `www` CNAME to `robertovallado.github.io`.
