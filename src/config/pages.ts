import { LANGUAGE_META, LANGUAGES, type Language } from "../i18n";
import { SITE } from "./site";

export const pageUrl = (lng: Language) => `${SITE.url}${LANGUAGE_META[lng].path}`;

/** Every prerendered page: one per language. */
export const PAGES = LANGUAGES.map((lng) => ({ lng, path: LANGUAGE_META[lng].path }));
