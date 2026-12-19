import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/index.css";
import i18n from "./i18n";
import { variantFromPath } from "./config/pages";
import App from "./App";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App variant={variantFromPath(window.location.pathname)} />
  </StrictMode>
);

// Production pages are prerendered (hydrate); the dev server serves an empty shell (render).
if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  document.title = i18n.t("meta.title");
  createRoot(root).render(app);
}
