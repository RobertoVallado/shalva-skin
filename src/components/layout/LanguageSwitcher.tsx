import type { MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { DEFAULT_LANGUAGE, LANGUAGE_META, LANGUAGES, type Language } from "../../i18n";
import { pagePath } from "../../config/pages";
import { useVariant } from "../../hooks/useVariant";

/**
 * Real links to each language URL (so crawlers find both), but a normal click switches
 * the language in place and updates the address bar without reloading the page.
 */
export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const variant = useVariant();
  const current = i18n.resolvedLanguage ?? DEFAULT_LANGUAGE;

  const switchTo = (lng: Language) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; // allow "open in new tab"
    e.preventDefault();
    if (lng === current) return;
    window.history.pushState(null, "", pagePath(lng, variant) + window.location.hash);
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="lang-switch" aria-label={t("header.language")}>
      {LANGUAGES.map((lng) => (
        <a
          key={lng}
          href={pagePath(lng, variant)}
          hrefLang={LANGUAGE_META[lng].htmlLang}
          lang={lng}
          aria-current={current === lng ? "page" : undefined}
          onClick={switchTo(lng)}
        >
          {lng.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
