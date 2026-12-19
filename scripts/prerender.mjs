// Writes one static HTML page per language plus sitemap.xml, after `vite build` (client)
// and `vite build --ssr` (server bundle in dist-ssr/).
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const { render, PAGES, pageUrl, BASE, SITE } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const template = await readFile(join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(join(dist, ".vite", "manifest.json"), "utf8"));
// Preload the page's own locale chunk so hydration does not wait on a second round trip.
const localePreload = (lng) => {
  const chunk = manifest[`src/i18n/locales/${lng}.json`];
  return chunk ? `\n    <link rel="modulepreload" href="${BASE}${chunk.file}" />` : "";
};

for (const { lng, path } of PAGES) {
  const { html, head, htmlLang } = await render(lng);
  const page = template
    .replace("<!--app-lang-->", htmlLang)
    .replace("<!--app-head-->", head + localePreload(lng))
    .replace("<!--app-html-->", html);
  const outDir = join(dist, path);
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "index.html"), page);
  console.log(`prerendered ${path} (${lng})`);
}

// lastmod = date of the last commit (content changes), not the build date; omitted outside git.
let lastmod = "";
try {
  lastmod = execSync("git log -1 --format=%cs", { cwd: root }).toString().trim();
} catch {
  /* not a git checkout */
}
const alternates = PAGES.map(
  ({ lng }) => `    <xhtml:link rel="alternate" hreflang="${lng === "es" ? "es-MX" : lng}" href="${pageUrl(lng)}" />`
).join("\n");
const urls = PAGES.map(
  ({ lng }) => `  <url>\n    <loc>${pageUrl(lng)}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}${alternates}\n  </url>`
).join("\n");
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
);
console.log("wrote sitemap.xml");

await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log("wrote robots.txt");

await rm(ssrDir, { recursive: true, force: true });
await rm(join(dist, ".vite"), { recursive: true, force: true });
