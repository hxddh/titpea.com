import fs from "node:fs";

const baseUrl = process.env.SMOKE_BASE_URL ?? "https://titpea.com";
// A fresh deploy takes a while to reach every CDN edge, and a page that did not
// exist before can answer 404 there for a minute or more. Each attempt bypasses
// the edge cache and rechecks only what failed, waiting longer each time:
// about three minutes in all before a failure counts.
const retryDelaysMs = [5_000, 10_000, 15_000, 20_000, 30_000, 45_000, 60_000];
const requestTimeoutMs = 8_000;

async function loadChecks() {
  if (process.env.SMOKE_ROUTES_FILE) {
    return JSON.parse(fs.readFileSync(process.env.SMOKE_ROUTES_FILE, "utf8"));
  }
  const [{ siteRoutes }, { privacyRoutes }, { markdownPath }] = await Promise.all([
    import("../src/lib/pages.ts"),
    import("./privacy-routes.mjs"),
    import("../src/lib/pages/machine.ts"),
  ]);
  return [...siteRoutes, ...privacyRoutes].map((route) => ({
    path: route.path,
    title: route.title,
    lang: route.locale === "zh" ? "zh-CN" : "en",
    // A product page's Markdown twin, for agents (lib/pages/machine.ts).
    ...(route.kind === "product" ? { markdown: markdownPath(route.locale, route.slug) } : {}),
  }));
}

// Verify every route the build produced: it must resolve, carry the page
// landmarks, declare the right language, and render its own page-specific
// <title>. Driving this from siteRoutes keeps the smoke test in sync with
// content automatically instead of hardcoding strings that silently drift.
// The privacy pages that store listings link to are checked the same way.
const checks = await loadChecks();

const writeIndex = process.argv.indexOf("--write-routes");
if (writeIndex !== -1) {
  const target = process.argv[writeIndex + 1];
  if (!target) throw new Error("--write-routes requires a file path");
  fs.writeFileSync(target, `${JSON.stringify(checks, null, 2)}\n`);
  console.log(`Wrote ${checks.length} smoke routes to ${target}`);
  process.exit(0);
}

function includesTitle(html, title) {
  const match = html.match(/<title>([\s\S]*?)<\/title>/i);
  return match ? match[1].includes(title) : false;
}

async function checkRoute({ path, title, lang }) {
  try {
    const url = new URL(path, baseUrl);
    url.searchParams.set("_cacheBust", `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    const response = await fetch(url, {
      redirect: "follow",
      cache: "no-store",
      headers: { "cache-control": "no-cache" },
      signal: AbortSignal.timeout(requestTimeoutMs),
    });
    const html = await response.text();
    if (!response.ok) return `${path}: ${response.status}`;
    if (!/<main\b/.test(html) || !/<h1\b/.test(html)) return `${path}: missing page landmarks`;
    if (!new RegExp(`<html[^>]*\\blang="${lang}"`).test(html)) return `${path}: wrong or missing html lang (${lang})`;
    if (!includesTitle(html, title)) return `${path}: <title> missing expected text "${title}"`;
  } catch (error) {
    return `${path}: ${error.message}`;
  }
  return null;
}

// An unknown address answers 404 with the not-found page in its own language.
const missingPaths = [
  { path: "/no-such-titpea-page/", title: "Page not found", lang: "en" },
  { path: "/zh/no-such-titpea-page/", title: "页面不存在", lang: "zh-CN" },
];

async function checkMissingPath({ path, title, lang }) {
  try {
    const url = new URL(path, baseUrl);
    url.searchParams.set("_cacheBust", `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    const response = await fetch(url, {
      redirect: "follow",
      cache: "no-store",
      headers: { "cache-control": "no-cache" },
      signal: AbortSignal.timeout(requestTimeoutMs),
    });
    if (response.status !== 404) return `${path}: expected 404, got ${response.status}`;
    const html = await response.text();
    if (includesTitle(html, "Small software by hxddh")) {
      return `${path}: unknown path served the home page`;
    }
    if (!includesTitle(html, title)) return `${path}: missing not-found title "${title}"`;
    if (!new RegExp(`<html[^>]*\\blang="${lang}"`).test(html)) return `${path}: wrong or missing html lang (${lang})`;
  } catch (error) {
    return `${path}: ${error.message}`;
  }
  return null;
}

// Response headers only the edge sets (public/_headers): pages stay
// same-origin; the share images, icons and the feed may be loaded by other
// sites; the feed is served as Atom; versioned files are kept for a year. Each value must be exact: Pages joins a
// header two rules both set with a comma.
const headerChecks = [
  { path: "/", headers: { "cross-origin-resource-policy": "same-origin" } },
  { path: "/favicon.svg", headers: { "cross-origin-resource-policy": "cross-origin" } },
  {
    path: "/assets/og-home.png",
    headers: {
      "cross-origin-resource-policy": "cross-origin",
      "cache-control": "public, max-age=31536000, immutable",
    },
  },
  { path: "/scripts/theme.js", headers: { "cache-control": "public, max-age=31536000, immutable" } },
  {
    path: "/releases.xml",
    headers: {
      "cross-origin-resource-policy": "cross-origin",
      "content-type": "application/atom+xml; charset=utf-8",
    },
  },
];

async function checkHeaders({ path, headers }) {
  try {
    const url = new URL(path, baseUrl);
    url.searchParams.set("_cacheBust", `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    const response = await fetch(url, {
      cache: "no-store",
      headers: { "cache-control": "no-cache" },
      signal: AbortSignal.timeout(requestTimeoutMs),
    });
    await response.arrayBuffer();
    for (const [name, expected] of Object.entries(headers)) {
      const actual = response.headers.get(name);
      if (actual?.toLowerCase() !== expected) return `${path}: ${name} is ${actual ?? "missing"}, expected ${expected}`;
    }
  } catch (error) {
    return `${path}: ${error.message}`;
  }
  return null;
}

// What only the live edge can break. Cloudflare's email obfuscation must leave
// the address alone (it sits inside <!--email_off-->, src/components/Email.astro):
// a rewritten "[email protected]" and its decoding script mean it did not.
// And the files agents read are served as text.
const contentChecks = [
  ...["/", "/about/", ...checks.filter((check) => check.path.endsWith("/privacy/")).map((check) => check.path)].map(
    (path) => ({
      path,
      includes: [/href="mailto:[^"@]+@titpea\.com"/],
      excludes: [/email-protection|email-decode|__cf_email__/],
    }),
  ),
  { path: "/llms.txt", type: "text/plain; charset=utf-8", includes: [/^# Titpea\n/] },
  { path: "/catalog.json", type: "application/json", includes: [/^\{\s*"site": "https:\/\/titpea\.com"/] },
  ...checks
    .filter((check) => check.markdown)
    .map((check) => ({ path: check.markdown, type: "text/markdown", includes: [/^# \S/] })),
];

async function checkContent({ path, type, includes = [], excludes = [] }) {
  try {
    const url = new URL(path, baseUrl);
    url.searchParams.set("_cacheBust", `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    const response = await fetch(url, {
      cache: "no-store",
      headers: { "cache-control": "no-cache" },
      signal: AbortSignal.timeout(requestTimeoutMs),
    });
    const body = await response.text();
    if (!response.ok) return `${path}: ${response.status}`;
    const contentType = response.headers.get("content-type") ?? "";
    if (type && !contentType.startsWith(type)) return `${path}: content-type ${contentType}, expected ${type}`;
    for (const pattern of includes) if (!pattern.test(body)) return `${path}: lacks ${pattern}`;
    for (const pattern of excludes) if (pattern.test(body)) return `${path}: carries ${pattern}`;
  } catch (error) {
    return `${path}: ${error.message}`;
  }
  return null;
}

// The pages this deploy built, so a check cannot pass against the build that
// was live before it: the edge serves each byte for byte, save that Cloudflare
// drops the email_off markers. Run where dist/ is (the deploy job).
const distDir = process.env.SMOKE_DIST_DIR ?? "dist";
const builtPages = ["/", "/releases/", "/zh/releases/"]
  .map((path) => ({ path, file: `${distDir}${path}index.html` }))
  .filter(({ file }) => fs.existsSync(file));
const unmarked = (html) => html.replace(/<!--\/?email_off-->/g, "").trim();

async function checkBuilt({ path, file }) {
  try {
    const url = new URL(path, baseUrl);
    url.searchParams.set("_cacheBust", `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    const response = await fetch(url, {
      cache: "no-store",
      headers: { "cache-control": "no-cache" },
      signal: AbortSignal.timeout(requestTimeoutMs),
    });
    const body = await response.text();
    if (!response.ok) return `${path}: ${response.status}`;
    if (unmarked(body) !== unmarked(fs.readFileSync(file, "utf8"))) return `${path}: live page is not this build`;
  } catch (error) {
    return `${path}: ${error.message}`;
  }
  return null;
}

let pending = [
  ...builtPages.map((check) => () => checkBuilt(check)),
  ...checks.map((check) => () => checkRoute(check)),
  ...contentChecks.map((check) => () => checkContent(check)),
  ...headerChecks.map((check) => () => checkHeaders(check)),
  ...missingPaths.map((check) => () => checkMissingPath(check)),
];
let failures = [];
for (let attempt = 0; ; attempt += 1) {
  const results = await Promise.all(pending.map((run) => run()));
  failures = results.filter(Boolean);
  pending = pending.filter((_, index) => results[index]);
  if (pending.length === 0 || attempt >= retryDelaysMs.length) break;
  console.log(
    `Attempt ${attempt + 1}: ${pending.length} check(s) failed; retrying in ${retryDelaysMs[attempt] / 1000} s`,
  );
  await new Promise((resolve) => setTimeout(resolve, retryDelaysMs[attempt]));
}

if (failures.length > 0) {
  console.error("Production smoke check failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`Production smoke check passed: ${checks.length} routes`);
