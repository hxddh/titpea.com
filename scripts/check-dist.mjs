// Built-output checks: security headers and CSP, accessibility landmarks,
// structured data, raw code markers, Chinese headings, and the sitemap. Runs after the build.
//   npm run check:dist
import fs from "node:fs";
import path from "node:path";
import { headingIssues } from "./copy-rules.mjs";

const failures = [];
const fail = (message) => failures.push(message);

/* ---------- Headers and CSP ---------- */

const headers = fs.readFileSync("public/_headers", "utf8");
for (const header of [
  "Content-Security-Policy:",
  "Permissions-Policy:",
  "Cross-Origin-Opener-Policy:",
  "X-Content-Type-Options: nosniff",
  "Referrer-Policy: strict-origin-when-cross-origin",
]) {
  if (!headers.includes(header)) fail(`_headers: missing ${header}`);
}
if (headers.includes("unsafe-inline")) fail("_headers: CSP must not allow unsafe-inline");
// Pages did not apply both blocks when /assets/* was written twice: give each
// path one block.
{
  const paths = headers.split("\n").filter((line) => /^\S/.test(line) && !line.startsWith("#"));
  const repeated = paths.filter((path, index) => paths.indexOf(path) !== index);
  if (repeated.length > 0) fail(`_headers: one block per path; repeated: ${[...new Set(repeated)].join(", ")}`);
}
if (!/assetsInlineLimit:\s*0/.test(fs.readFileSync("astro.config.mjs", "utf8"))) {
  fail("astro.config.mjs: keep scripts external (assetsInlineLimit: 0) for the script-src 'self' CSP");
}

/* ---------- Pages ---------- */

if (!fs.existsSync("dist")) {
  console.error("dist/ is missing — run npm run build first");
  process.exit(1);
}

const pages = fs
  .readdirSync("dist", { recursive: true })
  .filter((file) => typeof file === "string" && file.endsWith(".html"))
  .map((file) => ({ file: path.join("dist", file), html: fs.readFileSync(path.join("dist", file), "utf8") }));

const layerOrder = fs
  .readFileSync("src/styles/global.css", "utf8")
  .match(/^@layer ([\w\s,-]+);/m)[1]
  .split(",")
  .map((name) => name.trim());

const text = (html) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

for (const { file, html } of pages) {
  // CSP: only external or data scripts.
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const [, attributes, body] = match;
    const type = attributes.match(/\btype=["']([^"']+)["']/i)?.[1]?.toLowerCase();
    if (type === "application/ld+json") {
      try {
        JSON.parse(body);
      } catch {
        fail(`${file}: structured data is not valid JSON`);
      }
      continue;
    }
    if (/\bsrc\s*=/.test(attributes) || body.trim().length === 0) continue;
    fail(`${file}: inline executable script conflicts with the CSP`);
  }
  if (/<style[\s>]/i.test(html)) fail(`${file}: inline <style> conflicts with the CSP`);
  // The CSP (no 'unsafe-inline') also drops style="" and on…="" attributes and
  // javascript: links, and astro preview does not apply it, so QA cannot see
  // the loss. Text and attribute values are left out of the scan.
  const tags = html.replace(/<script\b[\s\S]*?<\/script>/gi, "").match(/<[a-z][^>]*>/gi) ?? [];
  for (const tag of tags) {
    const bare = tag.replace(/"[^"]*"|'[^']*'/g, '""');
    if (/\sstyle\s*=/i.test(bare)) fail(`${file}: inline style attribute conflicts with the CSP: ${tag.slice(0, 80)}`);
    if (/\son[a-z]+\s*=/i.test(bare)) fail(`${file}: inline event handler conflicts with the CSP: ${tag.slice(0, 80)}`);
    if (/\b(?:href|src|action)\s*=\s*["']?\s*javascript:/i.test(tag))
      fail(`${file}: javascript: URL conflicts with the CSP`);
  }

  // Cascade layers: the page's stylesheets, read in the order they load, must
  // set up the layers in global.css's order, whichever file comes first. A
  // page off the product pages loads at most 40 KB of CSS (DESIGN.md).
  const established = [];
  let cssBytes = 0;
  for (const [, href] of html.matchAll(/<link rel="stylesheet" href="([^"?]+)/g)) {
    const css = fs.readFileSync(path.join("dist", href), "utf8");
    cssBytes += Buffer.byteLength(css);
    for (const [, names] of css.matchAll(/@layer\s+([\w\s,-]+?)\s*[;{]/g)) {
      for (const name of names.split(",").map((part) => part.trim())) {
        if (!established.includes(name)) established.push(name);
      }
    }
  }
  if (established.join() !== layerOrder.join()) {
    fail(`${file}: stylesheets set up layers as ${established.join(", ")}, not ${layerOrder.join(", ")}`);
  }
  if (!/<body[^>]*\sdata-product=/.test(html) && cssBytes > 40 * 1024) {
    fail(`${file}: ${(cssBytes / 1024).toFixed(1)} KB of CSS; a page off the product pages loads at most 40 KB`);
  }

  // Accessibility landmarks.
  if (!/<html lang="(?:en|zh-CN)">/.test(html)) fail(`${file}: missing document language`);
  if ((html.match(/<h1\b/g) ?? []).length !== 1) fail(`${file}: expected exactly one h1`);
  if (!html.includes('<a class="skip-link" href="#main-content">')) fail(`${file}: missing skip link`);
  if (!html.includes('<main id="main-content" tabindex="-1">')) fail(`${file}: missing focusable main landmark`);
  if (!/aria-label="(?:Primary|主导航)"/.test(html)) fail(`${file}: missing labeled primary navigation`);
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(image[0])) fail(`${file}: image without alt`);
    if (!/\bwidth="\d+"/.test(image[0]) || !/\bheight="\d+"/.test(image[0]))
      fail(`${file}: image without intrinsic size`);
  }
  // Each link that opens a new tab carries noopener itself; one elsewhere on the page does not count.
  for (const link of html.matchAll(/<a\b[^>]*\btarget="_blank"[^>]*>/g)) {
    if (!/\brel="[^"]*\bnoopener\b/.test(link[0]))
      fail(`${file}: target=_blank lacks noopener: ${link[0].slice(0, 80)}`);
  }

  // Every local file a page loads exists in the build (a missing one ships as a broken image).
  for (const match of html.matchAll(/\b(?:src|href|poster|srcset|content)="([^"]+)"/g)) {
    for (const candidate of match[1].split(",")) {
      const url = candidate.trim().split(/\s+/)[0];
      const local = url.replace(/^https:\/\/titpea\.com(?=\/)/, "");
      if (!/^\/(?:assets|_astro|scripts)\//.test(local)) continue;
      const target = path.join("dist", decodeURIComponent(local.replace(/[?#].*$/, "")));
      if (!fs.existsSync(target)) fail(`${file}: ${local.replace(/[?#].*$/, "")} is missing from the build`);
    }
  }

  // Every in-site link to a #fragment lands on an element with that id.
  for (const match of html.matchAll(/\bhref="((?:https:\/\/titpea\.com)?\/[^"#?]*|)#([^"]+)"/g)) {
    const page = match[1].replace(/^https:\/\/titpea\.com/, "");
    const targetFile = page === "" ? file : path.join("dist", page, page.endsWith("/") ? "index.html" : "");
    if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) continue;
    const target = page === "" ? html : fs.readFileSync(targetFile, "utf8");
    const id = decodeURIComponent(match[2]);
    if (!target.includes(`id="${id}"`)) fail(`${file}: link to ${page || ""}#${id} has no matching id on that page`);
  }

  // Cloudflare's Scrape Shield rewrites an email address in page HTML into
  // "[email protected]" and adds a decoding script, unless the address sits
  // between email_off markers (src/components/Email.astro): without them the
  // address is gone for readers without JavaScript and for store crawlers.
  const unshielded = html
    .replace(/<!--email_off-->[\s\S]*?<!--\/email_off-->/g, " ")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, " ");
  if (/mailto:|[\w.+-]+@titpea\.com/.test(unshielded))
    fail(`${file}: an email address outside <!--email_off--> (render it with Email.astro)`);
  if ((html.match(/<!--email_off-->/g) ?? []).length !== (html.match(/<!--\/email_off-->/g) ?? []).length)
    fail(`${file}: unbalanced email_off markers`);

  // Copy never shows raw Markdown code markers: `x` renders as <code>.
  const visible = text(
    html
      .replace(/<(script|style|code|pre)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+\b(?:content|data-[\w-]+)="[^"]*"[^>]*>/g, " "),
  );
  if (visible.includes("`")) fail(`${file}: a raw backtick shows in page text (use Prose.astro)`);
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    if (match[1].includes("`")) fail(`${file}: structured data carries a raw backtick (use plainText)`);
  }

  // Chinese headings read as headings, not sentences.
  if (/<html lang="zh-CN">/.test(html)) {
    for (const match of html.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
      for (const issue of headingIssues(text(match[2]), match[1].toLowerCase())) fail(`${file}: ${issue}`);
    }
  }
}

/* ---------- SVG assets ---------- */

// style-src 'self' also blocks inline styles inside SVGs served as files.
for (const file of fs.readdirSync("dist", { recursive: true })) {
  if (typeof file !== "string" || !file.endsWith(".svg")) continue;
  const svg = fs.readFileSync(path.join("dist", file), "utf8");
  if (/\sstyle="|<style[\s>]/.test(svg)) fail(`dist/${file}: inline style conflicts with the CSP`);
}

/* ---------- Sitemap ---------- */

const sitemap = fs.readFileSync("dist/sitemap.xml", "utf8");
for (const { file } of pages) {
  const route = `/${path.relative("dist", file)}`.replace(/index\.html$/, "");
  if (route.endsWith("/404.html")) continue;
  // A noindex page (the unlinked design samples under /v3/) stays out of the sitemap.
  if (/<meta name="robots" content="[^"]*noindex/.test(fs.readFileSync(file, "utf8"))) {
    if (sitemap.includes(`<loc>https://titpea.com${route}</loc>`)) fail(`sitemap.xml: lists noindex page ${route}`);
    continue;
  }
  if (!sitemap.includes(`<loc>https://titpea.com${route}</loc>`)) fail(`sitemap.xml: missing ${route}`);
}

/* ---------- Releases feed ---------- */

const feed = fs.existsSync("dist/releases.xml") ? fs.readFileSync("dist/releases.xml", "utf8") : "";
if (!feed.includes('<feed xmlns="http://www.w3.org/2005/Atom">')) fail("releases.xml: missing Atom feed");
if ((feed.match(/<entry>/g) ?? []).length === 0) fail("releases.xml: no entries");
// Copy reaches the feed as text: code spans become <code>, never raw backticks.
if (feed.includes("`")) fail("releases.xml: raw backticks in an entry (render them as <code>)");
for (const match of feed.matchAll(/<updated>([^<]+)<\/updated>/g)) {
  if (Number.isNaN(Date.parse(match[1]))) fail(`releases.xml: <updated> is not a date: ${match[1]}`);
}
for (const page of pages.filter(({ file }) => !file.endsWith("404.html"))) {
  if (!page.html.includes('href="/releases.xml"')) fail(`${page.file}: missing releases feed link`);
}
// One clock for the feed and the sitemap: an entry is published on its
// release and updated no earlier; entries run most recently updated first,
// and a product page's <lastmod> is its entry's <updated>, so a crawler and a
// feed reader see the same change on the same day.
const entries = [...feed.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, entry]) => ({
  page: entry.match(/<link rel="alternate" href="([^"]+)"/)?.[1],
  published: entry.match(/<published>(\d{4}-\d{2}-\d{2})T/)?.[1],
  updated: entry.match(/<updated>(\d{4}-\d{2}-\d{2})T/)?.[1],
}));
const lastmods = new Map(
  [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map(([, loc, lastmod]) => [
    loc,
    lastmod,
  ]),
);
entries.forEach((entry, index) => {
  if (!entry.published || !entry.updated) return fail(`releases.xml: ${entry.page} lacks <published> or <updated>`);
  if (entry.updated < entry.published) fail(`releases.xml: ${entry.page} is updated before it was published`);
  const previous = entries[index - 1];
  if (previous?.updated && previous.updated < entry.updated)
    fail(`releases.xml: ${entry.page} is out of <updated> order`);
  if (lastmods.get(entry.page) !== entry.updated)
    fail(`sitemap.xml: ${entry.page} lastmod ${lastmods.get(entry.page)} is not its feed entry's ${entry.updated}`);
});
const newestEntry = entries
  .map((entry) => entry.updated)
  .sort()
  .at(-1);
for (const page of ["https://titpea.com/", "https://titpea.com/releases/"]) {
  if (lastmods.get(page) !== newestEntry) fail(`sitemap.xml: ${page} lastmod is not the newest entry's ${newestEntry}`);
}

/* ---------- The site for agents ---------- */

// /llms.txt, each product's Markdown page, /llms-full.txt and /catalog.json
// (src/lib/pages/machine.ts): every page that declares a Markdown twin has
// one, every product page declares it, and every site link they carry lands.
const builtFile = (url) => {
  const local = url.replace(/^https:\/\/titpea\.com/, "").replace(/[?#].*$/, "");
  return path.join("dist", decodeURIComponent(local), local.endsWith("/") ? "index.html" : "");
};
const resolves = (url) => fs.existsSync(builtFile(url)) && fs.statSync(builtFile(url)).isFile();
const siteLinks = (text) => [...text.matchAll(/https:\/\/titpea\.com\/[^\s)"'<>]*/g)].map(([url]) => url);
const markdownPages = [];
for (const { file, html } of pages) {
  const twin = html.match(/<link rel="alternate" type="text\/markdown" href="([^"]+)"/)?.[1];
  const isProduct = /<body[^>]*\sdata-product=/.test(html);
  if (isProduct && !twin)
    fail(`${file}: a product page declares its Markdown page (rel="alternate" type="text/markdown")`);
  if (!twin) continue;
  if (!resolves(twin)) fail(`${file}: its Markdown page ${twin} is not in the build`);
  else if (isProduct) markdownPages.push({ twin, canonical: html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] });
}
for (const { twin, canonical } of markdownPages) {
  const markdown = fs.readFileSync(builtFile(twin), "utf8");
  if (!/^# \S/.test(markdown)) fail(`${twin}: does not open on the product's name as a # heading`);
  if (canonical && !markdown.includes(canonical)) fail(`${twin}: does not link its page ${canonical}`);
  if (/\bundefined\b|\[object |\{(version|format|min|count)\}/.test(markdown))
    fail(`${twin}: carries a placeholder or an unset value`);
  for (const url of siteLinks(markdown)) if (!resolves(url)) fail(`${twin}: ${url} is not in the build`);
}
const llms = fs.existsSync("dist/llms.txt") ? fs.readFileSync("dist/llms.txt", "utf8") : "";
if (!/^# Titpea\n\n> \S/.test(llms)) fail("llms.txt: missing, or not opening on # Titpea and a > summary");
for (const url of siteLinks(llms)) if (!resolves(url)) fail(`llms.txt: ${url} is not in the build`);
const englishTwins = markdownPages.filter(({ twin }) => !twin.startsWith("/zh/")).map(({ twin }) => twin);
for (const twin of englishTwins) {
  if (!llms.includes(`(https://titpea.com${twin})`)) fail(`llms.txt: does not list ${twin}`);
}
const full = fs.existsSync("dist/llms-full.txt") ? fs.readFileSync("dist/llms-full.txt", "utf8") : "";
for (const twin of englishTwins) {
  const heading = fs.readFileSync(builtFile(twin), "utf8").split("\n")[0];
  if (!full.includes(`\n${heading}\n`)) fail(`llms-full.txt: lacks ${twin} (${heading})`);
}
try {
  const catalog = JSON.parse(fs.readFileSync("dist/catalog.json", "utf8"));
  if (catalog.products?.length !== englishTwins.length)
    fail(`catalog.json: ${catalog.products?.length} products, the site has ${englishTwins.length}`);
  for (const url of siteLinks(JSON.stringify(catalog)))
    if (!resolves(url)) fail(`catalog.json: ${url} is not in the build`);
} catch (error) {
  fail(`catalog.json: ${error.message}`);
}

if (failures.length > 0) {
  console.error(`Dist check failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`Dist check passed: ${pages.length} pages`);
