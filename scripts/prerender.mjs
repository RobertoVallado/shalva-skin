// Writes one static HTML page per language and version plus sitemap.xml, after `vite build`
// (client) and `vite build --ssr` (server bundle in dist-ssr/).
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const { render, PAGES, pageUrl } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const template = await readFile(join(dist, "index.html"), "utf8");

for (const page of PAGES) {
  const { html, head, htmlLang } = await render(page);
  const out = template
    .replace("<!--app-lang-->", htmlLang)
    .replace("<!--app-head-->", head)
    .replace("<!--app-html-->", html);
  const outDir = join(dist, page.path);
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "index.html"), out);
  console.log(`prerendered ${page.path} (${page.lng}, ${page.variant})`);
}

// Only the public (minimal) pages go in the sitemap.
const publicPages = PAGES.filter((p) => p.variant === "minimal");
const today = new Date().toISOString().slice(0, 10);
const alternates = publicPages
  .map((p) => `    <xhtml:link rel="alternate" hreflang="${p.lng === "es" ? "es-MX" : p.lng}" href="${pageUrl(p.lng)}" />`)
  .join("\n");
const urls = publicPages
  .map((p) => `  <url>\n    <loc>${pageUrl(p.lng)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`)
  .join("\n");
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
);
console.log("wrote sitemap.xml");

await rm(ssrDir, { recursive: true, force: true });
