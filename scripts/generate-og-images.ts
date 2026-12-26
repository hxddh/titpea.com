// Render the 1200×630 share images from the same copy and assets the pages
// use. A product with a screenshot gets a split card: icon, name, headline,
// and catalog line on the left, the screenshot bleeding off the right edge.
// Other products get a centered card with their icon when they have one;
// Home shows the shelf of app icons in two rows. The ground is the
// product's own (tokens.css, --scene). `npm run assets:og [slug ...]` rewrites them
// and records their input fingerprints in design/og-manifest.json (og-cards.ts).
// Chromium sets the text in the site's own Inter (PW_CHROMIUM names another binary).
import fs from "node:fs/promises";
import { chromium } from "playwright";
import sharp, { type OverlayOptions } from "sharp";
import { cards, ogFingerprint, ogManifestPath, readOgManifest, type Card } from "./og-cards.ts";

const escape = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** Word wrap (SVG text has no layout of its own), with lines as even as their number allows. */
function wrap(text: string, maxChars: number) {
  const lines = greedyWrap(text, maxChars);
  for (let chars = maxChars - 1; chars > 0; chars -= 1) {
    const evener = greedyWrap(text, chars);
    if (evener.length > lines.length) break;
    lines.splice(0, lines.length, ...evener);
  }
  return lines;
}

function greedyWrap(text: string, maxChars: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && `${line} ${word}`.length > maxChars) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const sans = "Inter";
const W = 1200;
const H = 630;

const interFile = (await fs.readdir("public/fonts")).find((name) => name.startsWith("inter-"))!;
const inter = (await fs.readFile(`public/fonts/${interFile}`)).toString("base64");
const browser = await chromium.launch(
  process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : undefined,
);
const page = await browser.newPage({ viewport: { width: W, height: H } });

/** The drawing as a picture, its text in Inter. */
async function rasterize(svg: string) {
  await page.setContent(`<style>
    @font-face { font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,${inter}); }
    body { margin: 0; }
    svg { display: block; }
  </style>${svg}`);
  await page.evaluate(() => document.fonts.ready);
  return page.screenshot();
}

/** The product's flat ground, and the shadow under its screenshot. */
const ground = (card: Card) => `<defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="26"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="${card.ground}"/>`;

const textLines = (lines: string[], x: number, top: number, step: number) =>
  lines.map((line, index) => `<tspan x="${x}" y="${top + index * step}">${escape(line)}</tspan>`).join("");

async function roundedImage(file: string, width: number, height: number, radius: number) {
  const mask = Buffer.from(
    `<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" fill="#fff"/></svg>`,
  );
  const resized = await sharp(`public${file}`)
    .resize(width, height, { fit: "cover", position: "top" })
    .png()
    .toBuffer();
  return sharp(resized)
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
}

// The split card's copy column ends above the footer (titpea.com at y 578).
const splitBodyBottom = 510;

/**
 * The headline and the summary whole, never cut: the headline at 62px when it
 * fits in three lines with the summary under it, else one step smaller. The
 * summary is left out only when it cannot fit even under the smallest step.
 */
function splitLayout(card: Card, eyebrowY: number) {
  const titleTop = eyebrowY + 76;
  const steps = [
    { titleSize: 62, titleStep: 64, chars: 14 },
    { titleSize: 54, titleStep: 56, chars: 16 },
    { titleSize: 48, titleStep: 50, chars: 19 },
  ];
  const body = wrap(card.body, 30);
  const fit = (step: (typeof steps)[number], bodyLines: string[]) => {
    const titleLines = wrap(card.title, step.chars);
    const bodyTop = titleTop + (titleLines.length - 1) * step.titleStep + 64;
    const bottom = bodyLines.length ? bodyTop + (bodyLines.length - 1) * 36 : bodyTop - 64;
    return titleLines.length <= 3 && bottom <= splitBodyBottom
      ? { ...step, titleLines, bodyLines, titleTop, bodyTop }
      : null;
  };
  for (const bodyLines of [body, []]) {
    for (const step of steps) {
      const layout = fit(step, bodyLines);
      if (layout) return layout;
    }
  }
  throw new Error(`${card.name}: the headline does not fit the share image in three lines; shorten it`);
}

/** Split card: copy on the left, the screenshot bleeding off the right edge. */
async function splitCard(card: Card) {
  const meta = await sharp(`public${card.screenshot!}`).metadata();
  const shotWidth = 700;
  const shotHeight = Math.round((shotWidth * (meta.height ?? 1)) / (meta.width ?? 1));
  const shotX = 590;
  const shotY = 118;
  const visibleWidth = W - shotX;
  const visibleHeight = Math.min(shotHeight, H - shotY);
  const hasIcon = Boolean(card.icons?.length);
  const eyebrowY = hasIcon ? 250 : 170;
  const { titleSize, titleStep, titleLines, bodyLines, titleTop, bodyTop } = splitLayout(card, eyebrowY);
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  ${ground(card)}
  <rect x="${shotX + 20}" y="${shotY + 34}" width="${shotWidth - 40}" height="${shotHeight}" rx="18" fill="#000000" fill-opacity=".36" filter="url(#shadow)"/>
  <text x="72" y="${eyebrowY}" fill="${card.ink}" fill-opacity=".84" font-family="${sans}" font-size="30" font-weight="600">${escape(card.eyebrow)}</text>
  <text fill="${card.ink}" font-family="${sans}" font-size="${titleSize}" font-weight="600" letter-spacing="-.03em">${textLines(titleLines, 72, titleTop, titleStep)}</text>
  <text fill="${card.ink}" fill-opacity=".84" font-family="${sans}" font-size="26">${textLines(bodyLines, 72, bodyTop, 36)}</text>
  <text x="72" y="578" fill="${card.ink}" font-family="${sans}" font-size="22" font-weight="600">titpea.com</text>
</svg>`;
  const shot = await roundedImage(card.screenshot!, shotWidth, shotHeight, 18);
  const visible = await sharp(shot).extract({ left: 0, top: 0, width: visibleWidth, height: visibleHeight }).toBuffer();
  const layers: OverlayOptions[] = [{ input: visible, left: shotX, top: shotY }];
  if (hasIcon) layers.push({ input: await roundedImage(card.icons![0], 96, 96, 22), left: 72, top: 96 });
  return sharp(await rasterize(svg))
    .composite(layers)
    .png()
    .toBuffer();
}

/** Centered card: icons (if any), eyebrow, headline, and body over the wash. */
async function centeredCard(card: Card) {
  const icons = card.icons ?? [];
  // Many icons stand in two rows, as on Home's shelf; one stands alone.
  const perRow = icons.length > 1 ? Math.ceil(icons.length / 2) : 1;
  const iconGap = 22;
  const iconSize = icons.length > 1 ? Math.min(72, Math.floor((1200 - 144 + iconGap) / perRow) - iconGap) : 112;
  const titleLines = wrap(card.title, 32);
  const bodyLines = wrap(card.body, 52).slice(0, 2);
  const titleSize = titleLines.length > 1 ? 68 : 72;
  const shift = icons.length > 1 ? 106 : icons.length ? 66 : 0;
  const titleTop = 300 + shift - ((titleLines.length - 1) * titleSize * 1.04) / 2;
  const bodyTop = titleTop + (titleLines.length - 1) * titleSize * 1.04 + 78;
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  ${ground(card)}
  ${
    icons.length
      ? ""
      : `<rect x="470" y="48" width="260" height="52" rx="26" fill="#ffffff" fill-opacity=".72" stroke="#000000" stroke-opacity=".08"/>
  <text x="600" y="82" text-anchor="middle" fill="${card.ink}" font-family="${sans}" font-size="24" font-weight="600">titpea.com</text>`
  }
  <text x="600" y="${titleTop - 88}" text-anchor="middle" fill="${card.ink}" fill-opacity=".84" font-family="${sans}" font-size="30" font-weight="600">${escape(card.eyebrow)}</text>
  <text text-anchor="middle" fill="${card.ink}" font-family="${sans}" font-size="${titleSize}" font-weight="600" letter-spacing="-.03em">${textLines(titleLines, 600, titleTop, titleSize * 1.04)}</text>
  <text text-anchor="middle" fill="${card.ink}" fill-opacity=".84" font-family="${sans}" font-size="30">${textLines(bodyLines, 600, bodyTop, 42)}</text>
  ${icons.length ? `<text x="600" y="586" text-anchor="middle" fill="${card.ink}" font-family="${sans}" font-size="22" font-weight="600">titpea.com</text>` : ""}
</svg>`;
  const rowWidth = perRow * iconSize + (perRow - 1) * iconGap;
  const layers = await Promise.all(
    icons.map(async (icon, index) => ({
      input: await roundedImage(icon, iconSize, iconSize, Math.round(iconSize * 0.23)),
      left: Math.round(600 - rowWidth / 2 + (index % perRow) * (iconSize + iconGap)),
      top: 60 + Math.floor(index / perRow) * (iconSize + iconGap),
    })),
  );
  return sharp(await rasterize(svg))
    .composite(layers)
    .png()
    .toBuffer();
}

export const renderOg = (card: Card) => (card.screenshot ? splitCard(card) : centeredCard(card));

const requested = new Set(process.argv.slice(2));
const selected =
  requested.size > 0
    ? cards.filter((card) => [...requested].some((name) => card.name === name || card.file.includes(name)))
    : cards;
const manifest = readOgManifest();
for (const card of selected) {
  const png = await sharp(await renderOg(card))
    .png({ compressionLevel: 9 })
    .toBuffer();
  await fs.writeFile(new URL(`../public${card.file}`, import.meta.url), png);
  manifest[card.file] = ogFingerprint(card);
  console.log(`generated ${card.file}`);
}
await browser.close();
// Keyed by image file, in site order; npm run check compares it with the cards.
const ordered = Object.fromEntries(
  cards.filter((card) => manifest[card.file]).map((card) => [card.file, manifest[card.file]]),
);
await fs.writeFile(ogManifestPath, `${JSON.stringify(ordered, null, 2)}\n`);
