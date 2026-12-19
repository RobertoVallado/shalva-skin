// Renders the link-preview cards (public/og-es.png, public/og-en.png, 1200x630) with headless
// Chrome, from settings.json, the locales and the brand assets. Run after changing any of them:
//   npm run og            (set CHROME=/path/to/chrome if it is not "google-chrome")
// Everything is centered, so the square crop some apps (WhatsApp) use still shows the logo.
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const json = async (p) => JSON.parse(await readFile(join(root, p), "utf8"));
const settings = await json("src/config/settings.json");
const asset = (p) => pathToFileURL(join(root, "src/assets", p)).href;
const chrome = process.env.CHROME || "google-chrome";

const card = (t) => `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: Cormorant; src: url(${asset("fonts/cormorant-garamond-latin.woff2")}); font-weight: 300 700; }
  @font-face { font-family: Karla; src: url(${asset("fonts/karla-latin.woff2")}); font-weight: 200 800; }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; }
  body {
    background: #fcf9f2; color: #55644f; font-family: Karla, sans-serif;
    display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
    border: 14px solid #fcf9f2; outline: 1px solid #e4e1d3; outline-offset: -28px;
  }
  .emblem { width: 190px; }
  .wordmark { width: 300px; margin-top: 18px; }
  .eyebrow { margin-top: 34px; font-size: 21px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; }
  .treatments { margin-top: 14px; font-family: Cormorant, serif; font-size: 28px; color: #5d6855; }
  .whatsapp { margin-top: 22px; display: inline-flex; align-items: center; gap: 12px;
    background: #55644f; color: #fcf9f2; border-radius: 999px; padding: 13px 30px;
    font-size: 21px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
  .dot { color: #c19978; padding: 0 .35em; }
</style></head><body>
  <img class="emblem" src="${asset("brand/emblem.svg")}" alt="">
  <img class="wordmark" src="${asset("brand/wordmark.svg")}" alt="">
  <p class="eyebrow">${t.hero.eyebrow.replace(" · ", '<span class="dot">·</span>')}</p>
  <p class="treatments">${Object.values(t.services.items).map((i) => i.name).join('<span class="dot">·</span>')}</p>
  <p class="whatsapp">WhatsApp&nbsp;&nbsp;${settings.phone.display}</p>
</body></html>`;

const work = await mkdtemp(join(tmpdir(), "og-"));
try {
  for (const lng of ["es", "en"]) {
    const t = await json(`src/i18n/locales/${lng}.json`);
    const html = join(work, `${lng}.html`);
    await writeFile(html, card(t));
    const out = join(root, "public", `og-${lng}.png`);
    execFileSync(chrome, [
      "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-sandbox",
      `--user-data-dir=${join(work, "profile")}`, "--allow-file-access-from-files",
      "--window-size=1200,630", "--virtual-time-budget=3000", `--screenshot=${out}`,
      pathToFileURL(html).href,
    ], { stdio: "ignore" });
    console.log(`wrote public/og-${lng}.png`);
  }
} finally {
  await rm(work, { recursive: true, force: true });
}
