import i18n, { LANGUAGE_META, LANGUAGES, DEFAULT_LANGUAGE, type Language } from "../i18n";
import { SITE } from "../config/site";
import { pageUrl } from "../config/pages";
import { SERVICES } from "../data/services";
import { HOURS } from "../data/hours";
import { PHOTOS } from "../data/photos";
import serifFont from "../assets/fonts/cormorant-garamond-latin.woff2";
import sansFont from "../assets/fonts/karla-latin.woff2";

const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Link-preview card per language, rendered by scripts/og-image.mjs (npm run og). */
export const OG_IMAGE = { path: (lng: Language) => `/og-${lng}.png`, width: 1200, height: 630 };

// Wikipedia reference for the main city, so search engines resolve "Mérida" unambiguously.
const CITY_REFS: Record<string, string> = {
  Mérida: "https://es.wikipedia.org/wiki/M%C3%A9rida_(Yucat%C3%A1n)",
};

/** schema.org data for Google's local results: a home-service (service-area) business. */
export function structuredData(lng: Language) {
  const t = i18n.getFixedT(lng);
  const { region } = SITE;
  const [mainCity] = SITE.areasServed;

  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    url: pageUrl(lng),
    image: `${SITE.url}${OG_IMAGE.path(lng)}`,
    logo: `${SITE.url}/apple-touch-icon.png`,
    description: t("meta.description"),
    telephone: SITE.phone,
    ...(SITE.email ? { email: SITE.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: mainCity,
      addressRegion: region.name,
      addressCountry: region.country,
    },
    areaServed: SITE.areasServed.map((name) => ({
      "@type": "City",
      name: `${name}, ${region.name}`,
      ...(CITY_REFS[name] ? { sameAs: CITY_REFS[name] } : {}),
    })),
    openingHoursSpecification: HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
    })),
    ...(SITE.links.instagram ? { sameAs: [SITE.links.instagram] } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t("services.title"),
      itemListElement: SERVICES.map((id) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: t(`services.items.${id}.name`),
          description: t(`services.items.${id}.text`),
        },
      })),
    },
  };
}

/** <head> tags for one language version of the page. */
export function buildHead(lng: Language) {
  const t = i18n.getFixedT(lng);
  const meta = LANGUAGE_META[lng];
  const { region } = SITE;
  const [mainCity] = SITE.areasServed;
  const title = escapeAttr(t("meta.title"));
  const description = escapeAttr(t("meta.description"));
  const ogDescription = escapeAttr(t("meta.ogDescription"));
  const url = pageUrl(lng);
  const ogImage = `${SITE.url}${OG_IMAGE.path(lng)}`;
  const ogImageAlt = escapeAttr(t("meta.ogImageAlt"));

  const alternates = LANGUAGES.map(
    (l) => `<link rel="alternate" hreflang="${LANGUAGE_META[l].htmlLang}" href="${pageUrl(l)}" />`
  );
  const ogAlternates = LANGUAGES.filter((l) => l !== lng).map(
    (l) => `<meta property="og:locale:alternate" content="${LANGUAGE_META[l].ogLocale}" />`
  );

  const hero = PHOTOS.hero;
  const heroSrcset = hero.sources.map((s) => `${s.src} ${s.width}w`).join(", ");

  return [
    `<title>${title}</title>`,
    // Hero photo is the largest above-the-fold element: fetch it early.
    `<link rel="preload" as="image" imagesrcset="${heroSrcset}" imagesizes="${hero.sizes}" fetchpriority="high" />`,
    // Fonts used above the fold.
    `<link rel="preload" as="font" type="font/woff2" href="${serifFont}" crossorigin />`,
    `<link rel="preload" as="font" type="font/woff2" href="${sansFont}" crossorigin />`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates,
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LANGUAGE)}" />`,
    `<meta name="geo.region" content="${region.code}" />`,
    `<meta name="geo.placename" content="${mainCity}, ${region.name}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${ogDescription}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${meta.ogLocale}" />`,
    ...ogAlternates,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${ogImageAlt}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${ogDescription}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData(lng)).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}
