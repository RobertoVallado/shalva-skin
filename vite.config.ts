import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// VITE_SITE_URL overrides settings.siteUrl for a temporary host (e.g. a GitHub Pages
// project URL); its path becomes the base the site is served from.
const siteUrl = process.env.VITE_SITE_URL;

export default defineConfig({
  base: siteUrl ? new URL(siteUrl).pathname.replace(/\/?$/, "/") : "/",
  plugins: [react()],
  // scripts/prerender.mjs reads the manifest to preload each page's locale chunk.
  build: { manifest: true },
});
