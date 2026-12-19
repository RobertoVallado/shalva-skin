import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // scripts/prerender.mjs reads the manifest to preload each page's locale chunk.
  build: { manifest: true },
});
