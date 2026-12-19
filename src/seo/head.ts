import i18n, { LANGUAGE_META, LANGUAGES, DEFAULT_LANGUAGE, type Language } from "../i18n";
import { SITE } from "../config/site";
import { pageUrl, type Variant } from "../config/pages";
import { SERVICES } from "../data/services";
import { HOURS } from "../data/hours";
import { PHOTOS } from "../data/photos";

const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** schema.org data for Google's local results: a home-service (service-area) business. */
export function structuredData(lng: Language) {
  const t = i18n.getFixedT(lng);
  const { area } = SITE;

  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    url: pageUrl(lng),
    logo: `${SITE.url}/apple-touch-icon.png`,
    description: t("meta.description"),
    inLanguage: LANGUAGE_META[lng].htmlLang,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: area.locality,
      addressRegion: area.region,
      addressCountry: area.country,
    },
    areaServed: { "@type": "City", name: `${area.locality}, ${area.region}` },
    openingHoursSpecification: HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [SITE.links.instagram],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t("sections.services"),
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

/**
 * <head> tags for one page. The full (presentation) version is noindex and points its
 * canonical at the public page, so it never competes with it in search.
 */
export function buildHead(lng: Language, variant: Variant) {
  const t = i18n.getFixedT(lng);
  const meta = LANGUAGE_META[lng];
  const { area } = SITE;
  const title = escapeAttr(t("meta.title"));
  const description = escapeAttr(t("meta.description"));
  const ogDescription = escapeAttr(t("meta.ogDescription"));
  const url = pageUrl(lng);
  const indexable = variant === "minimal";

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
    `<link rel="preload" as="image" imagesrcset="${heroSrcset}" imagesizes="${hero.sizes}" />`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...(indexable
      ? [...alternates, `<link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LANGUAGE)}" />`]
      : [`<meta name="robots" content="noindex, follow" />`]),
    `<meta name="geo.region" content="${area.regionCode}" />`,
    `<meta name="geo.placename" content="${area.locality}, ${area.region}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${ogDescription}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${meta.ogLocale}" />`,
    ...ogAlternates,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${ogDescription}" />`,
    ...(indexable
      ? [`<script type="application/ld+json">${JSON.stringify(structuredData(lng)).replace(/</g, "\\u003c")}</script>`]
      : []),
  ].join("\n    ");
}
