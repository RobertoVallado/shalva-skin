import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import type es from "./locales/es.json";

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

// Each locale is its own chunk: a page loads only its language, the other one on switch.
const LOCALES = import.meta.glob<{ default: typeof es }>("./locales/*.json");

export async function loadLanguage(lng: Language) {
  if (i18n.hasResourceBundle(lng, "translation")) return;
  const { default: resources } = await LOCALES[`./locales/${lng}.json`]();
  i18n.addResourceBundle(lng, "translation", resources);
}

export async function switchLanguage(lng: Language) {
  await loadLanguage(lng);
  await i18n.changeLanguage(lng);
}

i18n.use(initReactI18next).init({
  resources: {},
  partialBundledLanguages: true,
  lng: typeof window === "undefined" ? DEFAULT_LANGUAGE : languageFromPath(window.location.pathname),
  supportedLngs: LANGUAGES,
  fallbackLng: DEFAULT_LANGUAGE,
  initAsync: false,
  showSupportNotice: false,
  interpolation: { escapeValue: false },
});

// In the browser: keep <html lang> and the tab title in step with in-place switches, and follow back/forward.
if (typeof window !== "undefined") {
  i18n.on("languageChanged", (lng) => {
    document.documentElement.lang = LANGUAGE_META[lng as Language]?.htmlLang ?? lng;
    if (i18n.hasResourceBundle(lng, "translation")) document.title = i18n.t("meta.title");
  });
  window.addEventListener("popstate", () => {
    switchLanguage(languageFromPath(window.location.pathname));
  });
}

export default i18n;
