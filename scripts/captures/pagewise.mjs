// PageWise: its own UI harness on the sample document it ships
// (src-tauri/resources/sample.pdf), with a scripted answer in the margin.
//
//   (pagewise checkout at a release tag) npm ci && npm run dev
//   APP_REPO=../pagewise node scripts/captures/pagewise.mjs
//
// The page, its words and the checks on each citation are the app's own; only
// the model is scripted, so the caption calls the picture an illustration.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const repo = path.resolve(process.env.APP_REPO ?? "../pagewise");
const out = process.env.OUT ?? "public/assets";
const { harnessModels, installTauriMock } = await import(
  pathToFileURL(path.join(repo, "scripts/ui-harness/tauri-mock.mjs")).href
);
const pdfjs = await import(pathToFileURL(path.join(repo, "node_modules/pdfjs-dist/legacy/build/pdf.mjs")).href);

const file = path.join(repo, "src-tauri/resources/sample.pdf");
const pdf = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(file)), verbosity: 0 }).promise;
const runsByPage = {};
const pages = [];
for (let n = 1; n <= pdf.numPages; n += 1) {
  const { items } = await (await pdf.getPage(n)).getTextContent();
  runsByPage[n] = items
    .filter((item) => item.str.trim())
    .map((item) => ({
      text: item.str,
      rect: { x: item.transform[4], y: item.transform[5], width: item.width, height: item.height },
    }));
  pages.push({
    page: n,
    text: items.map((item) => item.str + (item.hasEOL ? "\n" : "")).join(""),
    needs_vision: false,
    has_table: n === 1,
  });
}
const doc = {
  page_count: pdf.numPages,
  title: "Equipment & Service Brief",
  pages,
  outline: [
    ["Overview & Scope", 1],
    ["Schedule of Deliverables & Pricing", 1],
    ["Payment, Warranty & Uptime Terms", 2],
    ["Late Delivery & Liability Cap", 2],
  ].map(([title, page]) => ({ title, page, level: 1 })),
  links: [],
  figures: [],
};

const chunk = (delta, finish = null) =>
  `data: ${JSON.stringify({ id: "capture", object: "chat.completion.chunk", created: 1, model: "capture", choices: [{ index: 0, delta, finish_reason: finish }] })}\n\n`;
const done = "data: [DONE]\n\n";
const read =
  chunk({
    role: "assistant",
    tool_calls: [{ index: 0, id: "t1", type: "function", function: { name: "read", arguments: "" } }],
  }) +
  chunk({ tool_calls: [{ index: 0, function: { arguments: '{"pages":"1-2"}' } }] }) +
  chunk({}, "tool_calls") +
  done;
const answer =
  chunk({ role: "assistant", content: "" }) +
  [
    'Riverside Clinic buys two digital radiography units and one workstation, delivered within 45 calendar days. 〔p1 "within 45"〕',
    'The total contract value is $320,000. 〔p1 "$320,000"〕',
  ]
    .join("\n\n")
    .split(" ")
    .map((word) => chunk({ content: `${word} ` }))
    .join("") +
  chunk({}, "stop") +
  done;

const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
await page.addInitScript(installTauriMock, {
  pdfB64: fs.readFileSync(file).toString("base64"),
  doc,
  runsByPage,
  apiKey: "capture",
  files: { "models.json": harnessModels(), "preferences.json": { app: { theme: "light" } } },
});
await page.addInitScript((target) => {
  window.__HARNESS_OPEN_PATH__ = target;
}, "/Documents/Equipment & Service Brief.pdf");
const save = async (name) => {
  await sharp(await page.screenshot())
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  console.log(name);
};
await page.goto(process.env.PAGEWISE_DEV_URL ?? "http://localhost:1420/", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page
  .getByRole("button", { name: /open document/i })
  .first()
  .click();
await page.waitForTimeout(3000);

let turn = 0;
await page.route("**/chat/completions", (route) => {
  turn += 1;
  return route.fulfill({
    status: 200,
    headers: { "content-type": "text/event-stream" },
    body: turn === 1 ? read : answer,
  });
});
// Two steps out, so the table's total and the margin's cards share the window.
for (let step = 0; step < 2; step += 1) await page.keyboard.press("Control+Minus");
await page.waitForTimeout(800);
const composer = page.getByRole("textbox", { name: /ask about this document/i });
await composer.click();
await composer.fill("What are we buying, and for how much?");
await page.keyboard.press("Enter");
await page.waitForTimeout(5000);
await page.evaluate(() => document.activeElement?.blur());
await page.mouse.move(5, 795);
await page.waitForTimeout(400);
await save("pagewise-analysis");

await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page
  .getByRole("button", { name: /open document/i })
  .first()
  .click();
await page.waitForTimeout(3000);
await page.keyboard.press("Control+f");
await page.keyboard.type("warranty", { delay: 40 });
await page.waitForTimeout(1800);
await save("pagewise-search-en");
await browser.close();
