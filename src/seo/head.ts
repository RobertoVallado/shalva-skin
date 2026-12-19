import i18n, { LANGUAGE_META, LANGUAGES, DEFAULT_LANGUAGE, type Language } from "../i18n";
import { SITE } from "../config/site";
import { pageUrl, type Variant } from "../config/pages";
import { SERVICES } from "../data/services";
import { HOURS } from "../data/hours";
import { PHOTOS } from "../data/photos";

const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** schema.org LocalBusiness data for Google's local results. */
export function structuredData(lng: Language) {
  const t = i18n.getFixedT(lng);
  const { location } = SITE;
  // Widen the literal "" placeholders so optional fields can be omitted until filled in.
  const { streetAddress, postalCode }: { streetAddress: string; postalCode: string } = location;

  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    url: pageUrl(lng),
    description: t("meta.description"),
    inLanguage: LANGUAGE_META[lng].htmlLang,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      ...(streetAddress ? { streetAddress } : {}),
      ...(postalCode ? { postalCode } : {}),
      addressLocality: location.locality,
      addressRegion: location.region,
      addressCountry: location.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: location.geo.lat, longitude: location.geo.lng },
    areaServed: { "@type": "City", name: `${location.locality}, ${location.region}` },
    openingHoursSpecification: HOURS.filter((h) => "opens" in h).map((h) => ({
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
  const { location } = SITE;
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
  const geo = `${location.geo.lat};${location.geo.lng}`;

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
    `<meta name="geo.region" content="${location.regionCode}" />`,
    `<meta name="geo.placename" content="${location.locality}, ${location.region}" />`,
    `<meta name="geo.position" content="${geo}" />`,
    `<meta name="ICBM" content="${geo.replace(";", ", ")}" />`,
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
