import { useTranslation } from "react-i18next";
import { DEFAULT_LANGUAGE, LANGUAGE_META, LANGUAGES } from "../../i18n";

/** Links between the per-language URLs (crawlable, unlike a JS toggle). */
export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage ?? DEFAULT_LANGUAGE;

  return (
    <nav className="lang-switch" aria-label={t("header.language")}>
      {LANGUAGES.map((lng) => (
        <a
          key={lng}
          href={LANGUAGE_META[lng].path}
          hrefLang={LANGUAGE_META[lng].htmlLang}
          lang={lng}
          aria-current={current === lng ? "page" : undefined}
        >
          {lng.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
