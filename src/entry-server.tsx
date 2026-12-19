import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import i18n, { LANGUAGE_META, LANGUAGES, type Language } from "./i18n";
import { buildHead, pageUrl } from "./seo/head";
import App from "./App";

export { LANGUAGES, pageUrl };

/** Renders one language version of the page for static prerendering. */
export async function render(lng: Language) {
  await i18n.changeLanguage(lng);
  return {
    html: renderToString(
      <StrictMode>
        <App />
      </StrictMode>
    ),
    head: buildHead(lng),
    htmlLang: LANGUAGE_META[lng].htmlLang,
    path: LANGUAGE_META[lng].path,
  };
}
