import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import es from "./locales/es.json";
import en from "./locales/en.json";

export const LANGUAGES = ["es", "en"] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = "es";

/** Each language has its own URL so search engines can index both. Spanish is the root. */
export const LANGUAGE_META: Record<Language, { path: string; htmlLang: string; ogLocale: string }> = {
  es: { path: "/", htmlLang: "es-MX", ogLocale: "es_MX" },
  en: { path: "/en/", htmlLang: "en", ogLocale: "en_US" },
};

export const languageFromPath = (pathname: string): Language =>
  LANGUAGES.find((lng) => lng !== DEFAULT_LANGUAGE && pathname.startsWith(LANGUAGE_META[lng].path)) ??
  DEFAULT_LANGUAGE;

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: typeof window === "undefined" ? DEFAULT_LANGUAGE : languageFromPath(window.location.pathname),
  supportedLngs: LANGUAGES,
  fallbackLng: DEFAULT_LANGUAGE,
  initAsync: false,
  showSupportNotice: false,
  interpolation: { escapeValue: false },
});

// In the browser: keep <html lang> in step with in-place switches, and follow back/forward.
if (typeof window !== "undefined") {
  i18n.on("languageChanged", (lng) => {
    document.documentElement.lang = LANGUAGE_META[lng as Language]?.htmlLang ?? lng;
  });
  window.addEventListener("popstate", () => {
    i18n.changeLanguage(languageFromPath(window.location.pathname));
  });
}

export default i18n;
