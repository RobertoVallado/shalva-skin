import { LANGUAGE_META, LANGUAGES, type Language } from "../i18n";
import { SITE } from "./site";

/**
 * Page versions. "minimal" is the public site; "full" is the longer presentation
 * version for client review (not indexed by search engines).
 */
export const VARIANTS = ["minimal", "full"] as const;
export type Variant = (typeof VARIANTS)[number];

const VARIANT_SEGMENT: Record<Variant, string> = { minimal: "", full: "completo/" };

export const pagePath = (lng: Language, variant: Variant) => `${LANGUAGE_META[lng].path}${VARIANT_SEGMENT[variant]}`;
export const pageUrl = (lng: Language, variant: Variant = "minimal") => `${SITE.url}${pagePath(lng, variant)}`;

export const variantFromPath = (pathname: string): Variant =>
  `${pathname.replace(/\/$/, "")}/`.includes(`/${VARIANT_SEGMENT.full}`) ? "full" : "minimal";

/** Every prerendered page. */
export const PAGES = LANGUAGES.flatMap((lng) => VARIANTS.map((variant) => ({ lng, variant, path: pagePath(lng, variant) })));
