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

## Content

- Text for both languages: `src/config/locales/{es,en}/translation.json`
- Business details (WhatsApp, email, Instagram, Formspree id): `src/config/site.ts`

## Deploy

1. Run `npm run deploy`.
2. In the repo settings, under Pages, set the source to the `gh-pages` branch.
3. At the DNS provider, point `shalvaskinstudio.com` to GitHub Pages: A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus a `www` CNAME to `robertovallado.github.io`.
