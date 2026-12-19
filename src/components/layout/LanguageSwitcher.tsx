import type { MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { DEFAULT_LANGUAGE, LANGUAGE_META, LANGUAGES, switchLanguage, type Language } from "../../i18n";

/**
 * Real links to each language URL (so crawlers find both), but a normal click switches
 * the language in place and updates the address bar without reloading the page.
 */
export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage ?? DEFAULT_LANGUAGE;

  const switchTo = (lng: Language) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; // allow "open in new tab"
    e.preventDefault();
    if (lng === current) return;
    window.history.pushState(null, "", LANGUAGE_META[lng].path + window.location.hash);
    switchLanguage(lng);
  };

  return (
    <div className="lang-switch" role="group" aria-label={t("header.language")}>
      {LANGUAGES.map((lng) => (
        <a
          key={lng}
          href={LANGUAGE_META[lng].path}
          hrefLang={LANGUAGE_META[lng].htmlLang}
          lang={lng}
          aria-current={current === lng ? "page" : undefined}
          onClick={switchTo(lng)}
        >
          {lng.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
