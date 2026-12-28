// Source checks: product files, site copy, releases, share images, and the
// style rules DESIGN.md makes measurable. Runs before the build.
//   npm run check
import fs from "node:fs";
import sharp from "sharp";
import releases from "../src/content/releases.json" with { type: "json" };
import { products } from "../src/content/products/index.ts";
import { locales, type Locale, type Product, type ProductCopy } from "../src/content/schema.ts";
import { familyMembers, site, ui, workflows } from "../src/content/site.ts";
import { allPages, siteRoutes } from "../src/lib/pages.ts";
import { sectionIndexPolicy } from "../src/scripts/section-index-policy.ts";
import { copyIssues, enCopyIssues } from "./copy-rules.mjs";
import { cards as ogCards, ogFingerprint, readOgManifest } from "./og-cards.ts";
import { MARKER as scaffoldMarker } from "./new-product.mjs";

const failures: string[] = [];
const fail = (message: string) => failures.push(message);
const read = (path: string) => fs.readFileSync(path, "utf8");
const norm = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

/* ---------- Registry ---------- */

const files = fs
  .readdirSync("src/content/products")
  .filter((file) => file.endsWith(".ts") && file !== "index.ts")
  .map((file) => file.replace(/\.ts$/, ""));
const slugs = products.map((product) => product.slug);
if (new Set(slugs).size !== slugs.length) fail("products/index.ts lists a product twice");
for (const file of files) if (!slugs.includes(file)) fail(`products/${file}.ts is not listed in products/index.ts`);
for (const product of products) {
  if (!files.includes(product.slug)) fail(`${product.slug}: slug must match its file name`);
  // A download from the product's own GitHub releases opens the latest one, as
  // every product does, never the list (where a pre-release can sit on top).
  for (const locale of ["en", "zh"] as const) {
    const href = product[locale].primaryCta.href;
    if (product.repo && href.replace(/\/$/, "") === `https://github.com/${product.repo}/releases`) {
      fail(`${product.slug}.${locale}.primaryCta: link to ${href}/latest, not the release list`);
    }
  }
}
const featuredCount = products.filter((product) => product.featured).length;
if (featuredCount < 4 || featuredCount > 8) fail("four to eight products have a scene on Home (featured)");
const featuredOrder = products.flatMap((product) => (product.featured ? [product.featured.order] : [])).sort();
if (featuredOrder.some((order, index) => order !== index + 1)) fail("featured rows are ordered 1..N without gaps");
for (const product of products) {
  if (
    product.featured &&
    !product.featured.image &&
    !product.featured.chart &&
    locales.some((locale) => product[locale].visual.kind !== "screenshot")
  ) {
    fail(`${product.slug}: featured without an image, and its hero is not a screenshot`);
  }
}
{
  // Home sets the half-width scenes two to a row.
  const scenes = products.filter((product) => product.featured).sort((a, b) => a.featured!.order - b.featured!.order);
  let halves = 0;
  for (const { featured } of scenes) {
    if (!featured!.wide) halves += 1;
    else if (halves % 2) fail("Home: a half-width scene stands alone before a wide one");
  }
  if (halves % 2) fail("Home: the last half-width scene stands alone");
}

/* ---------- Families ---------- */

const familySlugs = Object.values(familyMembers).flat();
if (new Set(familySlugs).size !== familySlugs.length) fail("site.ts familyMembers: a product belongs to one family");
for (const [id, members] of Object.entries(familyMembers)) {
  if (members.length < 2) fail(`site.ts familyMembers.${id}: a family has at least two products`);
  for (const slug of members) {
    if (!slugs.includes(slug)) fail(`site.ts familyMembers.${id}: ${slug} is not a product`);
    for (const locale of locales) {
      const family = ui[locale].families[id as keyof typeof familyMembers];
      if (!family?.title) fail(`site.ts ${locale}: family ${id} needs a title`);
      if (!family?.roles[slug]) fail(`site.ts ${locale}: family ${id} has no role for ${slug}`);
    }
  }
}

/* ---------- Workflows and agent access ---------- */

// A workflow joins real products, each step with its words in both
// languages, and every step but the last names the file it hands on.
for (const workflow of workflows) {
  if (workflow.steps.length < 2) fail(`site.ts workflows.${workflow.id}: a handoff needs two steps`);
  workflow.steps.forEach((step, index) => {
    if (!slugs.includes(step.slug)) fail(`site.ts workflows.${workflow.id}: ${step.slug} is not a product`);
    const last = index === workflow.steps.length - 1;
    if (last === Boolean(step.hands))
      fail(`site.ts workflows.${workflow.id}: every step but the last names what it hands on (step ${index + 1})`);
  });
  for (const locale of locales) {
    const copy = ui[locale].workflows[workflow.id];
    if (!copy?.title || copy.steps.length !== workflow.steps.length)
      fail(`site.ts ${locale}: workflows.${workflow.id} needs a title and one line per step`);
  }
}
// A platform minimum lives in `platforms`; copy names it as {min:<id>}
// (defineProduct fills it in), never as a number of its own.
const platformNames = { macos: "macOS", windows: "Windows", linux: "Linux", chrome: "Chrome", android: "Android" };
for (const product of products) {
  const source = fs
    .readFileSync(`src/content/products/${product.slug}.ts`, "utf8")
    .split("\n")
    .filter((line) => !line.trim().startsWith("//"))
    .join("\n");
  for (const platform of product.platforms) {
    if (platform.intel !== undefined && platform.id !== "macos")
      fail(`${product.slug}: platforms: intel is only for macos`);
    if (platform.intel && !/^v\d+(\.\d+)+$/.test(platform.intel))
      fail(`${product.slug}: platforms: intel is a release tag ("v7.0.0") or false, not "${platform.intel}"`);
    if (!platform.min) continue;
    const written = `${platformNames[platform.id]} ${platform.min}`;
    if (new RegExp(`${written.replace(/[.]/g, "\\.")}(?![\\d.])`).test(source))
      fail(`${product.slug}: copy writes "${written}"; write {min:${platform.id}} so it follows platforms`);
  }
}
// An agent's way in is a fact from the product's own docs: a named command
// must already appear, verbatim, in what the product's page says.
for (const product of products) {
  const said = JSON.stringify(product.en);
  for (const access of product.agentAccess ?? []) {
    if (access.command && !said.includes(access.command))
      fail(`${product.slug}.agentAccess: "${access.command}" appears nowhere in its English copy`);
  }
  // An install command says where it works, within where the product runs.
  const platforms = product.platforms.map((platform) => platform.id);
  for (const item of product.en.commands?.items ?? []) {
    for (const id of item.install?.on ?? []) {
      if (platforms.length > 0 && !platforms.includes(id))
        fail(`${product.slug}: install command "${item.command}" names ${id}, which the product does not run on`);
    }
  }
}

/* ---------- Releases ---------- */

const releaseTags = releases as unknown as Record<
  string,
  {
    repo?: string;
    pypi?: string;
    chrome?: string;
    version: string;
    history?: Array<{ version: string; published: string; title: string }>;
  }
>;
for (const [slug, entry] of Object.entries(releaseTags)) {
  const product = products.find((item) => item.slug === slug);
  if (!product) fail(`releases.json: ${slug} is not a product`);
  else if (entry.repo && product.repo !== entry.repo)
    fail(`releases.json: ${slug} repo ${entry.repo} differs from product ${product.repo}`);
  if ([entry.repo, entry.pypi, entry.chrome].filter(Boolean).length !== 1)
    fail(`releases.json: ${slug} names one source: a repo, a pypi package or a chrome extension`);
  if (entry.chrome && !product?.en.primaryCta.href.endsWith(`/${entry.chrome}`))
    fail(`releases.json: ${slug} reads the store page of another extension than its Install button opens`);
  // History (sync-releases.mjs): at most five releases, newest first, the latest among them.
  const history = entry.history ?? [];
  if (history.length > 5) fail(`releases.json: ${slug} history has ${history.length} releases (max 5)`);
  for (const [index, item] of history.entries()) {
    if (!/^v?\d+\.\d+/.test(item.version)) fail(`releases.json: ${slug} history tag "${item.version}" is not a tag`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.published))
      fail(`releases.json: ${slug} history ${item.version} date "${item.published}" is not YYYY-MM-DD`);
    if (typeof item.title !== "string") fail(`releases.json: ${slug} history ${item.version} has no title string`);
    const newer = history[index - 1];
    if (newer && newer.published < item.published)
      fail(`releases.json: ${slug} history is not newest first (${newer.version} before ${item.version})`);
  }
  if (new Set(history.map((item) => item.version)).size !== history.length)
    fail(`releases.json: ${slug} history lists a tag twice`);
  if (history.length > 0 && !history.some((item) => item.version === entry.version))
    fail(`releases.json: ${slug} history does not include the latest release ${entry.version}`);
}
// One source per version: a synced release, or the product's own `version`
// when nothing is synced; never both, never a version written into copy.
const staleHighlights: string[] = [];
// Release highlights say what a reader notices, not what the commit log says
// (DESIGN.md, Voice): an item that opens like a changelog line, or that lists
// dependency bumps, is reported so it can be rewritten.
const changelogHighlights: string[] = [];
const changelogOpening =
  /^(Added|Fixed|Updated|Bumped|Refactored|Rebuilt|Replaced|Removed|Consolidated|Isolated|Hardened)\b/;
const dependencyBump =
  /\b(updated?|upgraded?|bump(ed)?)\b[^.;]{0,20}\bdependenc(y|ies)\b|\bdependenc(y|ies)\b[^.;]{0,15}\b(updated|upgraded|bumped)\b|等依赖|依赖(升级|更新)|(升级|更新)了?依赖/i;
for (const product of products) {
  if (JSON.stringify(product).includes("{version}"))
    fail(`${product.slug}: copy writes {version}; the version is a fact the page adds itself`);
  if (product.repo && !releaseTags[product.slug])
    fail(`${product.slug}: repo ${product.repo} has no releases.json entry`);
  if (product.version && releaseTags[product.slug])
    fail(`${product.slug}: version is set in its file and synced in releases.json; keep the synced one`);
  if (product.version && !/^v\d+(\.\d+)+$/.test(product.version))
    fail(`${product.slug}: version "${product.version}" is not a tag like v1.2.0`);
  if (!product.version && !releaseTags[product.slug]) fail(`${product.slug}: has no version (releases.json or file)`);
  const highlights = product.en.releaseHighlights;
  const current = releaseTags[product.slug]?.version;
  if (highlights?.written !== undefined) {
    const today = new Date().toISOString().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(highlights.written) || highlights.written > today)
      fail(`${product.slug}: releaseHighlights.written "${highlights.written}" is not a past date (YYYY-MM-DD)`);
  }
  if (highlights && current && highlights.version !== current)
    staleHighlights.push(`${product.slug}: highlights describe ${highlights.version}, the release is ${current}`);
  for (const locale of locales) {
    for (const item of product[locale].releaseHighlights?.items ?? []) {
      if (changelogOpening.test(item) || dependencyBump.test(item))
        changelogHighlights.push(`${product.slug}.${locale}: "${item.slice(0, 90)}${item.length > 90 ? "…" : ""}"`);
    }
    for (const value of product[locale].stack ?? []) {
      if (value.length > 24) fail(`${product.slug}.${locale}.stack: "${value}" is a feature, not a fact`);
    }
  }
}

/* ---------- Copy ---------- */

const genericHeadings = new Set(
  [
    "learn more",
    "details",
    "overview",
    "on this page",
    "questions & how-to",
    "fit and limits",
    "local by design",
    "use it when",
    "current platforms",
    "out of scope",
    "what it isn't",
    "what it is not",
    "private by design",
    "更多",
    "概览",
    "页面内容",
    "常见问题与用法",
    "适用与边界",
    "本地优先",
    "什么时候用",
    "当前支持范围",
    "本地运行",
    "明确不做",
    "它不是什么",
  ].map(norm),
);
// The product page shape (DESIGN.md, "Product Pages"; simplified at the owner's
// request, October 2026): the product shown large up to twice after the
// hero (showcases and at most one live demo; maxShown), one feature list of at
// most six items, at most one command block under Get started, at most three
// FAQ questions.
const maxCards = 6;
const maxFaq = 3;
const maxShown = 2;
// The h1 is one plain sentence (design v7), not a slogan of clipped phrases.
const headlineLimit: Record<Locale, number> = { en: 52, zh: 24 };
const leadLimit: Record<Locale, number> = { en: 240, zh: 120 };

/** Every visible string in a product's copy, without links, image paths, or commands. */
function visibleStrings(value: unknown, key = ""): string[] {
  if (typeof value === "string")
    return [
      "href",
      "src",
      "command",
      "capturedOutput",
      "asOf",
      "className",
      "kind",
      "id",
      "zone",
      "country",
      "fen",
      "from",
      "to",
      "san",
    ].includes(key)
      ? []
      : [value];
  if (Array.isArray(value)) return value.flatMap((item) => visibleStrings(item, key));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => visibleStrings(v, k));
  return [];
}

function checkCopy(product: Product, locale: Locale, copy: ProductCopy) {
  const at = `${product.slug} (${locale})`;
  const claim = copy.headline.replace(/[.。]$/, "");
  if (claim.length > headlineLimit[locale]) {
    fail(`${at}: headline "${copy.headline}" is ${claim.length} characters (max ${headlineLimit[locale]})`);
  }
  if (norm(copy.headline) === norm(copy.title)) fail(`${at}: the h1 is the claim, not the product name`);

  // One sentence: "Ask. Check the page." is two clipped ones.
  if (locale === "en" && !copy.headline.endsWith(".")) fail(`${at}: the English headline ends with a period`);
  if (/[.!?]\s+\S/.test(claim) || (locale === "zh" && /[。！？]/.test(claim)))
    fail(`${at}: the headline is one sentence, not a run of short ones: "${copy.headline}"`);
  if (locale === "zh" && /[。.！!]$/.test(copy.headline))
    fail(`${at}: the Chinese headline has no closing punctuation`);
  const words = (text: string) => text.trim().split(/\s+/).length;
  // CJK characters count one each; a Latin name or number counts as one unit.
  const cjk = (text: string) =>
    text.replace(/[A-Za-z0-9][\w.+-]*/g, "x").replace(/[\s，。、；：！？（）“”]/g, "").length;
  const tooLong = (text: string, en: number, zh: number) => (locale === "en" ? words(text) > en : cjk(text) > zh);
  // One or two plain sentences: short, but whole enough that a first-time reader follows them.
  if (tooLong(copy.lead, 36, 72)) fail(`${at}: lead is longer than two plain sentences: "${copy.lead}"`);
  for (const section of copy.sections) {
    if (product.sectionIndex && !section.nav) fail(`${at}: section "${section.id}" needs a short nav label`);
    if (section.nav && tooLong(section.nav, 4, 8)) fail(`${at}: nav label "${section.nav}" is longer than 4 words`);
    if (section.kind === "faq") {
      if (section.label !== (locale === "en" ? "FAQ" : "常见问题")) fail(`${at}: the FAQ heading is FAQ / 常见问题`);
      for (const item of section.items) {
        if (!/[?？]$/.test(item.title)) fail(`${at}: FAQ entry is not a question: "${item.title}"`);
        // A long answer is a sentence or two, then its steps: no wall of text.
        if (tooLong(item.body, 48, 96))
          fail(`${at}: FAQ answer "${item.title}" is a wall of text; move its steps or facts into steps`);
        for (const step of item.steps ?? []) {
          if (tooLong(step, 36, 72)) fail(`${at}: FAQ step is long: "${step}"`);
        }
        if (item.steps && item.steps.length < 2) fail(`${at}: FAQ "${item.title}" has one step; say it in the body`);
      }
    }
    if (section.kind === "cards") {
      for (const item of section.items) {
        if (tooLong(item.title, 6, 12)) fail(`${at}: feature title is long: "${item.title}"`);
        if (tooLong(item.body, 30, 60)) fail(`${at}: feature body is longer than two sentences: "${item.body}"`);
      }
    }
  }
  // One feature list of the product's real highlights (one to six, never a
  // count to fill), and a body adds to its title instead of repeating it.
  const lists = copy.sections.filter((section) => section.kind === "cards");
  if (lists.length !== 1) fail(`${at}: ${lists.length} feature lists (one per page)`);
  const cards = lists.reduce((count, section) => count + section.items.length, 0);
  if (cards > maxCards) fail(`${at}: ${cards} features on one page (max ${maxCards})`);
  for (const section of copy.sections) {
    if (section.kind === "faq" && section.items.length > maxFaq)
      fail(`${at}: ${section.items.length} FAQ questions (max ${maxFaq})`);
  }
  // Up to three sections show the product after the hero: showcases and at most one live demo.
  const demoCount = copy.sections.filter((section) => section.kind === "demo").length;
  if (demoCount > 1) fail(`${at}: ${demoCount} live demo sections (max 1)`);
  const shown = (copy.showcases?.length ?? 0) + demoCount;
  if (shown > maxShown) fail(`${at}: ${shown} showcase and demo sections (max ${maxShown})`);
  // Get started holds every command (design v5), each its own copyable row; three
  // is enough to install a product, so more belongs in its README.
  const commandBlocks = copy.commands?.items.length ?? 0;
  if (commandBlocks > 3) fail(`${at}: ${commandBlocks} command blocks under Get started (max 3)`);
  for (const section of copy.sections) {
    if (section.kind !== "cards") continue;
    for (const item of section.items) {
      if (norm(item.body).startsWith(norm(item.title)))
        fail(`${at}: card "${item.title}" repeats its title in the body`);
    }
  }
  if (copy.lead.length > leadLimit[locale])
    fail(`${at}: lead is ${copy.lead.length} characters (max ${leadLimit[locale]})`);
  if (copy.primaryCta.href === copy.secondaryCta.href)
    fail(`${at}: primary and secondary actions go to the same place`);
  if (copy.sections.length === 0) fail(`${at}: needs at least one section`);
  const ids = copy.sections.map((section) => section.id);
  if (new Set(ids).size !== ids.length) fail(`${at}: duplicate section ids ${ids.join(", ")}`);
  for (const section of copy.sections) {
    const heading = "title" in section ? section.title : section.label;
    if (genericHeadings.has(norm(heading))) fail(`${at}: generic section heading "${heading}"`);
    if (norm(heading) === norm(copy.headline)) fail(`${at}: section "${section.id}" restates the headline`);
    if ("items" in section) {
      for (const item of section.items) {
        if (typeof item === "object" && "title" in item && genericHeadings.has(norm(item.title))) {
          fail(`${at}: generic card title "${item.title}"`);
        }
      }
    }
  }
  if (product.schema.category === "BrowserApplication") {
    const privacy =
      locale === "zh" ? /声明不收集数据|不使用分析服务|没有分析服务|无分析服务/ : /no data collection|analytics/i;
    // Said in its privacy summary, which the Privacy index shows.
    if (!privacy.test(`${copy.privacy.networkNote} ${copy.privacy.stays}`))
      fail(`${at}: browser extension must state its data posture in privacy.networkNote`);
  }
  if (locale === "zh") for (const issue of copyIssues(visibleStrings(copy))) fail(`${at}: ${issue}`);
  for (const issue of enCopyIssues(visibleStrings(copy))) fail(`${at}: ${issue}`);
}

const shape = (copy: ProductCopy) =>
  JSON.stringify({
    sections: copy.sections.map((section) => [
      section.kind,
      section.id,
      "items" in section ? section.items.length : 0,
      section.kind === "faq" ? section.items.map((item) => item.steps?.length ?? 0) : [],
    ]),
    // A demo runs the same thing in both languages: the same position and line.
    demos: copy.sections.flatMap((section) =>
      section.kind !== "demo"
        ? []
        : [[section.demo.kind, section.demo.fen, ...section.demo.line.map((move) => move.from + move.to)]],
    ),
    showcases: copy.showcases?.map((showcase) => ("kind" in showcase ? showcase.kind : "image")) ?? [],
    commands: copy.commands?.items.map((item) => [item.command, item.install?.on ?? (item.install ? "any" : "")]) ?? [],
    visual: copy.visual.kind,
  });

for (const product of products) {
  for (const locale of locales) checkCopy(product, locale, product[locale]);
  if (shape(product.en) !== shape(product.zh)) fail(`${product.slug}: English and Chinese pages differ in structure`);
}

for (const issue of copyIssues(visibleStrings(ui.zh))) fail(`site copy (zh): ${issue}`);
for (const locale of locales)
  for (const issue of enCopyIssues(visibleStrings(ui[locale]))) fail(`site copy (${locale}): ${issue}`);
for (const key of Object.keys(ui.en)) if (!(key in ui.zh)) fail(`site copy: "${key}" is missing in zh`);

/* ---------- Pages and routes ---------- */

const paths = new Set(siteRoutes.map((route) => route.path));
for (const page of allPages) {
  const { seo } = page;
  if (seo.title.length < 3 || seo.title.length > 70) fail(`${page.path}: title must be 3–70 characters`);
  const minDescription = page.locale === "zh" ? 18 : 50;
  if (seo.description.length < minDescription || seo.description.length > 180) {
    fail(`${page.path}: description must be ${minDescription}–180 characters`);
  }
  if (!paths.has(page.alternatePath)) fail(`${page.path}: alternate ${page.alternatePath} is not a route`);
  if (!seo.canonicalUrl.startsWith(site.baseUrl)) fail(`${page.path}: canonical URL must be absolute`);
}

/* ---------- App icons ---------- */

// Every product shows an icon wherever products appear together; a missing
// one breaks the row. Sources live in design/icons (npm run assets:icons).
for (const product of products) {
  if (!product.icon) {
    fail(`${product.slug}: missing icon — add design/icons/${product.slug}.svg and run npm run assets:icons`);
    continue;
  }
  const file = `public${product.icon}`;
  if (!fs.existsSync(file)) {
    fail(`${product.icon}: missing — run npm run assets:icons`);
    continue;
  }
  const meta = await sharp(file).metadata();
  if (meta.width !== meta.height || (meta.width ?? 0) < 160) {
    fail(`${product.icon}: must be square and at least 160px, got ${meta.width}×${meta.height}`);
  }
}

/* ---------- Scaffold placeholders ---------- */

// npm run new:product marks every placeholder; none may ship.
for (const file of [
  ...fs.readdirSync("src/content/products").map((name) => `src/content/products/${name}`),
  "src/styles/tokens.css",
]) {
  const count = read(file).split(scaffoldMarker).length - 1;
  if (count > 0) fail(`${file}: ${count} ${scaffoldMarker} placeholder(s) left from npm run new:product`);
}

/* ---------- Share images ---------- */

for (const image of new Set(siteRoutes.map((route) => route.ogImage))) {
  const file = `public${image}`;
  if (!fs.existsSync(file)) {
    fail(`${image}: missing — run npm run assets:og`);
    continue;
  }
  const meta = await sharp(file).metadata();
  if (meta.format !== "png" || meta.width !== 1200 || meta.height !== 630) {
    fail(`${image}: must be a 1200×630 PNG, got ${meta.format} ${meta.width}×${meta.height}`);
  }
}

/* ---------- Product images ---------- */

// Every screenshot, showcase, demo fallback and
// recording a product names must exist, and an image's declared width and
// height (which size the frame and the srcset) must be the file's own.
type ImageRef = { at: string; src: string; width?: number; height?: number };

function productImages(value: unknown, at: string): ImageRef[] {
  if (Array.isArray(value)) return value.flatMap((item, index) => productImages(item, `${at}[${index}]`));
  if (!value || typeof value !== "object") return [];
  const record = value as Record<string, unknown>;
  const refs: ImageRef[] = [];
  const size = {
    width: typeof record.width === "number" ? record.width : undefined,
    height: typeof record.height === "number" ? record.height : undefined,
  };
  if (typeof record.src === "string") refs.push({ at, src: record.src, ...size });
  for (const key of ["mp4", "webm"]) {
    if (typeof record[key] === "string") refs.push({ at: `${at}.${key}`, src: record[key] as string });
  }
  for (const [key, child] of Object.entries(record)) {
    if (key !== "src") refs.push(...productImages(child, `${at}.${key}`));
  }
  return refs;
}

const imageSizes = new Map<string, Promise<{ width?: number; height?: number }>>();
for (const product of products) {
  const refs = [...locales.flatMap((locale) => productImages(product[locale], `${product.slug}.${locale}`))];
  for (const ref of refs) {
    // Only files the site serves itself; external links are not images here.
    if (!ref.src.startsWith("/")) continue;
    const file = `public${ref.src.split(/[?#]/)[0]}`;
    if (!fs.existsSync(file)) {
      fail(`${ref.at}: ${ref.src} does not exist`);
      continue;
    }
    if (ref.width === undefined && ref.height === undefined) continue;
    if (!imageSizes.has(file)) imageSizes.set(file, sharp(file).metadata());
    const meta = await imageSizes.get(file)!;
    if (meta.width !== ref.width || meta.height !== ref.height) {
      fail(`${ref.at}: ${ref.src} is declared ${ref.width}×${ref.height} but the file is ${meta.width}×${meta.height}`);
    }
  }
}

/* ---------- Share images ---------- */

// Every share image was drawn from the inputs it shows now (og-cards.ts):
// a changed headline, catalog line, icon or hero screenshot needs a redraw.
const ogManifest = readOgManifest();
for (const card of ogCards) {
  if (ogManifest[card.file] !== ogFingerprint(card))
    fail(`${card.file}: share image is stale or unrecorded; run npm run assets:og ${card.name}`);
}

/* ---------- Provenance ---------- */

// `asOf` names the release a screenshot, showcase, captured output or FAQ
// answer describes. A product whose current version (synced release, or the
// version in its meta line) is a whole major version ahead gets a warning
// (not a failure), listing every such item to recheck.
const tagPattern = /^v?(\d+)\.\d+(\.\d+)?([-+][\w.]+)?$/;
const majorOf = (tag: string) => Number(tagPattern.exec(tag)?.[1]);
const staleClaims: Array<{ slug: string; release: string; asOf: string; at: string }> = [];
// How far behind a product's captures and claims may fall before the report
// marks it over budget. Only a warning: a new upstream major arrives with the
// daily release sync, and a release must never stop the site from deploying.
const freshnessBudgetMajors = 6;

function asOfRefs(value: unknown, at: string): Array<{ at: string; asOf: string }> {
  if (Array.isArray(value)) return value.flatMap((item, index) => asOfRefs(item, `${at}[${index}]`));
  if (!value || typeof value !== "object") return [];
  const record = value as Record<string, unknown>;
  const label = typeof record.title === "string" ? ` "${record.title}"` : "";
  return [
    ...(typeof record.asOf === "string" ? [{ at: `${at}${label}`, asOf: record.asOf }] : []),
    ...Object.entries(record).flatMap(([key, child]) => asOfRefs(child, `${at}.${key}`)),
  ];
}

// A caption says what a picture is (a sample, a demo, real), not how it was
// made (design v6): one short line, at most 14 English words or 44 characters.
const captions = (value: unknown, at: string): Array<{ at: string; text: string }> => {
  if (!value || typeof value !== "object") return [];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    key === "caption" && typeof child === "string" ? [{ at, text: child }] : captions(child, `${at}.${key}`),
  );
};
for (const product of products) {
  for (const locale of locales) {
    for (const caption of captions(product[locale], `${product.slug}.${locale}`)) {
      const size = locale === "zh" ? [...caption.text].length : caption.text.split(/\s+/).length;
      if (size > (locale === "zh" ? 44 : 14))
        fail(
          `${caption.at}: caption too long (${size} ${locale === "zh" ? "characters" : "words"}): say what it shows`,
        );
    }
  }
}

// A Chinese capture (a "-zh" file) never says its interface is English: the
// sonde hero once did, over a Chinese window.
for (const product of products) {
  const zh = product.zh;
  const shots = [
    ...(zh.visual.kind === "screenshot"
      ? [{ at: "visual", src: zh.visual.image.src, words: [zh.visual.image.alt, zh.visual.caption] }]
      : []),
    ...(zh.showcases ?? []).flatMap((showcase, index) =>
      showcase.kind === "chart"
        ? []
        : [{ at: `showcases[${index}]`, src: showcase.src, words: [showcase.alt, showcase.caption] }],
    ),
  ];
  for (const shot of shots) {
    if (!/-zh[.-]/.test(shot.src)) continue;
    if (shot.words.some((text) => text && /(?<!下面两张)界面为英文|英文界面/.test(text)))
      fail(`${product.slug}.zh.${shot.at}: ${shot.src} is a Chinese capture, but its words call the interface English`);
  }
}

for (const product of products) {
  const release = releaseTags[product.slug]?.version ?? product.version;
  for (const locale of locales) {
    for (const ref of asOfRefs(product[locale], `${product.slug}.${locale}`)) {
      if (!tagPattern.test(ref.asOf)) {
        fail(`${ref.at}: asOf "${ref.asOf}" is not a release tag like v1.2.3`);
        continue;
      }
      if (!release) {
        fail(`${ref.at}: asOf ${ref.asOf}, but ${product.slug} has no version`);
        continue;
      }
      if (majorOf(release) > majorOf(ref.asOf))
        staleClaims.push({ slug: product.slug, release, asOf: ref.asOf, at: ref.at });
    }
  }
}

/* ---------- Style ---------- */

// Every capture, recording and share image under public/assets/ (not its
// subfolders) is named somewhere in the source; a replaced screenshot's old
// file and its -900w/-1200w variants go with it.
{
  const sourceDirs = ["src", "scripts", "public/scripts"];
  const corpus = sourceDirs
    .flatMap((dir) =>
      fs
        .readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => `${entry.parentPath}/${entry.name}`),
    )
    .filter((file) => /\.(ts|mjs|js|astro|json|css)$/.test(file))
    .map(read)
    .join("\n");
  for (const entry of fs.readdirSync("public/assets", { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const stem = entry.name.replace(/\.[a-z0-9]+$/, "").replace(/-(900|1200)w$/, "");
    if (!stem.startsWith("og-") && !corpus.includes(`/assets/${stem}`)) {
      fail(`public/assets/${entry.name}: no source names it; delete it or use it`);
    }
  }
}

const tokens = read("src/styles/tokens.css");

// Each product wears its own ground and text colour (DESIGN.md, "Scenes"):
// reading text on it holds 7:1, the softer text (84% of it) 4.5:1.
const luminance = (rgb: number[]) => {
  const [r, g, b] = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: number[], b: number[]) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};
const rgbOf = (hex: string) => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
for (const product of products) {
  const pair = tokens.match(
    new RegExp(`\\[data-product="${product.slug}"\\] \\{\\s*--scene: (#[0-9a-f]{6});[^}]*?--on-scene: (#[0-9a-f]{6});`),
  );
  if (!pair) {
    fail(`tokens.css: [data-product="${product.slug}"] must set --scene and --on-scene as #rrggbb`);
    continue;
  }
  const [ground, text] = [rgbOf(pair[1]), rgbOf(pair[2])];
  const soft = text.map((value, index) => value * 0.84 + ground[index] * 0.16);
  if (contrast(ground, text) < 7) fail(`tokens.css: ${product.slug}: --on-scene is under 7:1 on --scene`);
  if (contrast(ground, soft) < 4.5) fail(`tokens.css: ${product.slug}: softer text is under 4.5:1 on --scene`);
}
// The browser's toolbar colour (<meta name="theme-color">) is the page paper:
// SiteLayout writes one tag per scheme and theme.js copies the matching one for
// a manual choice, so these two values must stay --paper's.
{
  const layout = read("src/layouts/SiteLayout.astro");
  const papers = tokens.match(/--paper:\s*light-dark\((#[0-9a-f]{3,8}),\s*(#[0-9a-f]{3,8})\)/i);
  for (const [scheme, paper] of [
    ["light", papers?.[1]],
    ["dark", papers?.[2]],
  ] as const) {
    const meta = layout.match(
      new RegExp(
        `<meta name="theme-color" content="(#[0-9a-f]{3,8})" media="\\(prefers-color-scheme: ${scheme}\\)"`,
        "i",
      ),
    )?.[1];
    if (!meta) fail(`SiteLayout.astro: missing <meta name="theme-color"> for prefers-color-scheme: ${scheme}`);
    else if (!paper || norm(meta) !== norm(paper)) {
      fail(`SiteLayout.astro: theme-color ${meta} (${scheme}) is not tokens.css --paper ${paper ?? "(not found)"}`);
    }
  }
  if (/#[0-9a-f]{6}\b/i.test(read("public/scripts/theme.js"))) {
    fail("public/scripts/theme.js: write no colour; copy it from SiteLayout's theme-color tags");
  }
}
const defined = new Set([...tokens.matchAll(/(--[a-z0-9-]+):/g)].map((match) => match[1]));
const styleFiles = fs.readdirSync("src/styles").map((file) => `src/styles/${file}`);
for (const file of styleFiles) {
  const css = read(file);
  for (const match of css.matchAll(/var\((--[a-z0-9-]+)/g)) {
    if (!defined.has(match[1])) fail(`${file}: ${match[1]} is not a token`);
  }
  if (/Noto Sans CJK|Source Han|LXGW|Sarasa|WenQuanYi/i.test(css) && file !== "src/styles/tokens.css") {
    fail(`${file}: CJK text uses the system face; do not load a CJK webfont`);
  }
}

// Type is a token decision (design v5): a page stylesheet sets a font size
// only from the steps in tokens.css, or relative to its parent (em).
// Product mocks (visuals.css, demo-*.css) draw an app's own interface and
// keep its sizes.
const typeTokens = new Set([
  "--text-meta",
  "--text-small",
  "--text-body",
  "--text-lede",
  "--text-heading-s",
  "--text-heading",
  "--title-display",
  "--title-product",
  "--text-title",
  "--text-scene",
]);
for (const file of styleFiles.filter((file) => !/\/(tokens|visuals|demo(-[a-z-]+)?)\.css$/.test(file))) {
  read(file)
    .split("\n")
    .forEach((line, index) => {
      const size = /^\s*font-size:\s*([^;]+);/.exec(line)?.[1].trim();
      if (!size || /^[\d.]+em$|^inherit$/.test(size)) return;
      const token = /^var\((--[a-z0-9-]+)\)$/.exec(size)?.[1];
      if (!token || !typeTokens.has(token)) {
        fail(`${file}:${index + 1}: font-size ${size} is not one of the type scale's steps (tokens.css)`);
      }
    });
}
for (const token of typeTokens) {
  if (!new RegExp(`${token}:`).test(tokens)) fail(`tokens.css: the type step ${token} is not defined`);
}

// DESIGN.md is read before every change: it stays short enough to be read.
if (fs.statSync("DESIGN.md").size > 15 * 1024) fail("DESIGN.md is over 15 KB: say less, or move detail to a check");

// Depth is a token decision: page styles may use shadow and blur
// only through tokens, so light and dark stay in step.
for (const file of styleFiles.filter((file) => file !== "src/styles/tokens.css")) {
  const lines = read(file).split("\n");
  lines.forEach((line, index) => {
    const declaration = /^\s*(box-shadow|text-shadow|backdrop-filter|-webkit-backdrop-filter|filter)\s*:/.exec(line);
    if (declaration) {
      let value = line.slice(line.indexOf(":") + 1);
      for (let next = index + 1; !value.includes(";") && next < lines.length; next += 1) value += lines[next];
      if (/rgba?\(|#[0-9a-f]{3,8}\b/i.test(value)) fail(`${file}:${index + 1}: raw color in ${declaration[1]}`);
    }
    if (/(linear|radial|conic)-gradient/.test(line) && !/mask-image|#000/.test(line)) {
      fail(`${file}:${index + 1}: gradient in a page stylesheet (grounds are flat, design v11)`);
    }
  });
}

const locale = read("src/styles/locale.css");
for (const selector of [".display", ".heading", ".lead"]) {
  if (!locale.includes(`:lang(zh) ${selector}`)) fail(`locale.css: missing :lang(zh) rule for ${selector}`);
}
if (!/font-family:\s*Inter;/.test(read("src/styles/fonts.css"))) fail("fonts.css must declare Inter for Latin text");

const tokenPx = (name: string) => Number(tokens.match(new RegExp(`${name}:\\s*(\\d+)px`))?.[1]);
if (tokenPx("--section-index-sticky-top") !== sectionIndexPolicy.stickyTopPx) {
  fail("--section-index-sticky-top must match sectionIndexPolicy.stickyTopPx");
}
if (tokenPx("--section-index-desktop-scroll-margin") !== sectionIndexPolicy.desktopScrollMarginPx) {
  fail("--section-index-desktop-scroll-margin must match sectionIndexPolicy.desktopScrollMarginPx");
}
if (tokenPx("--section-index-mobile-scroll-margin") !== sectionIndexPolicy.mobileScrollMarginPx) {
  fail("--section-index-mobile-scroll-margin must match sectionIndexPolicy.mobileScrollMarginPx");
}

/* ---------- Report ---------- */

if (changelogHighlights.length > 0) {
  console.warn(
    `Warning: ${changelogHighlights.length} release highlight(s) read like a changelog; say what the reader notices:`,
  );
  for (const line of changelogHighlights) console.warn(`- ${line}`);
}
if (staleHighlights.length > 0) {
  console.warn(
    `Warning: ${staleHighlights.length} product(s) show no "what changed" on Releases until their highlights name the current tag:`,
  );
  for (const line of staleHighlights) console.warn(`- ${line}`);
}
if (staleClaims.length > 0) {
  // One row per product: how many captures and claims trail its release, and
  // by how many majors at worst. npm run check -- --freshness lists each one.
  const rows = [...Map.groupBy(staleClaims, (claim) => claim.slug)].map(([slug, claims]) => {
    const oldest = claims.reduce((worst, claim) => (majorOf(claim.asOf) < majorOf(worst.asOf) ? claim : worst));
    const behind = majorOf(oldest.release) - majorOf(oldest.asOf);
    return { slug, release: oldest.release, oldest: oldest.asOf, behind, items: claims.length };
  });
  rows.sort((a, b) => b.behind - a.behind);
  const over = rows.filter((row) => row.behind > freshnessBudgetMajors);
  console.warn(
    `Warning: ${staleClaims.length} capture(s) or claim(s) in ${rows.length} product(s) are a major release behind (asOf); ` +
      `${over.length} over the ${freshnessBudgetMajors}-major budget:`,
  );
  for (const row of rows) {
    console.warn(
      `- ${row.slug.padEnd(24)} ${row.release.padEnd(9)} oldest ${row.oldest.padEnd(9)} ${String(row.behind).padStart(2)} behind, ` +
        `${row.items} item(s)${row.behind > freshnessBudgetMajors ? "  over budget: recapture or recheck" : ""}`,
    );
  }
  if (process.argv.includes("--freshness"))
    for (const claim of staleClaims) console.warn(`  ${claim.at}: as of ${claim.asOf}, release is ${claim.release}`);
}
if (failures.length > 0) {
  console.error(`Check failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`Check passed: ${products.length} products, ${allPages.length} pages`);
