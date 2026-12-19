import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { BASE, LANGUAGE_META, switchLanguage, type Language } from "./i18n";
import { SITE } from "./config/site";
import { PAGES, pageUrl } from "./config/pages";
import { buildHead } from "./seo/head";
import App from "./App";

export { PAGES, pageUrl, BASE, SITE };

/** Renders one language version of the page for static prerendering. */
export async function render(lng: Language) {
  await switchLanguage(lng);
  return {
    html: renderToString(
      <StrictMode>
        <App />
      </StrictMode>
    ),
    head: buildHead(lng),
    htmlLang: LANGUAGE_META[lng].htmlLang,
  };
}
