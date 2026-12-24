// Draws the Douban hero illustration (douban-ratings.html) at 2x.
//   node scripts/captures/douban-ratings.mjs   (needs a Chinese system font)
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1320, height: 640 }, deviceScaleFactor: 2 });
await page.goto(`file://${fileURLToPath(new URL("./douban-ratings.html", import.meta.url))}`);
await sharp(await page.screenshot())
  .webp({ quality: 86 })
  .toFile("public/assets/douban-movie-rating-ratings.webp");
await browser.close();
console.log("Then: npm run assets:images");
