import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import es from "./locales/es/translation.json";
import en from "./locales/en/translation.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      es: { translation: es },
      en: { translation: en },
    },
    supportedLngs: ["es", "en"],
    nonExplicitSupportedLngs: true,
    fallbackLng: "es",
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "shalva-lang",
    },
    interpolation: { escapeValue: false },
  });

const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng.startsWith("en") ? "en" : "es";
};
syncHtmlLang(i18n.resolvedLanguage ?? "es");
i18n.on("languageChanged", syncHtmlLang);

export default i18n;
