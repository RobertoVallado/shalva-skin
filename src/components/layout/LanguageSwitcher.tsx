import { useTranslation } from "react-i18next";
import { DEFAULT_LANGUAGE, LANGUAGE_META, LANGUAGES } from "../../i18n";
import { pagePath } from "../../config/pages";
import { useVariant } from "../../hooks/useVariant";

/** Links between the per-language URLs of the current page version. */
export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const variant = useVariant();
  const current = i18n.resolvedLanguage ?? DEFAULT_LANGUAGE;

  return (
    <nav className="lang-switch" aria-label={t("header.language")}>
      {LANGUAGES.map((lng) => (
        <a
          key={lng}
          href={pagePath(lng, variant)}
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
