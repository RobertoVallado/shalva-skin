import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/index.css";
import i18n, { languageFromPath, loadLanguage } from "./i18n";
import App from "./App";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The page's language must be loaded before the first render so hydration matches.
loadLanguage(languageFromPath(window.location.pathname)).then(() => {
  // Production pages are prerendered (hydrate); the dev server serves an empty shell (render).
  if (root.firstElementChild) {
    hydrateRoot(root, app);
  } else {
    document.title = i18n.t("meta.title");
    createRoot(root).render(app);
  }
});
