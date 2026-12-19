import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import i18n, { LANGUAGE_META } from "./i18n";
import { PAGES, pageUrl } from "./config/pages";
import { buildHead } from "./seo/head";
import App from "./App";

export { PAGES, pageUrl };

type Page = (typeof PAGES)[number];

/** Renders one page (language + version) for static prerendering. */
export async function render({ lng, variant }: Page) {
  await i18n.changeLanguage(lng);
  return {
    html: renderToString(
      <StrictMode>
        <App variant={variant} />
      </StrictMode>
    ),
    head: buildHead(lng, variant),
    htmlLang: LANGUAGE_META[lng].htmlLang,
  };
}
