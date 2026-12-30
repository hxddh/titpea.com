// PageWise: its own UI harness on the sample document it ships
// (src-tauri/resources/sample.pdf), with a scripted answer beside the page.
//
//   (pagewise checkout at a release tag) npm ci && npm run dev
//   APP_REPO=../pagewise node scripts/captures/pagewise.mjs      # English
//   APP_REPO=../pagewise LOCALE=zh node scripts/captures/pagewise.mjs
//
// The Chinese run reads pagewise-sample-zh.html, a fictional agreement printed
// to PDF here, with the app in Chinese.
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
const zh = process.env.LOCALE === "zh";
const text = zh
  ? {
      path: "/Documents/设备采购与服务协议.pdf",
      title: "设备采购与服务协议",
      outline: [
        ["概述与供货范围", 1],
        ["供货清单与价格", 1],
        ["付款、保修与开机率", 2],
        ["逾期交付、违约金与责任上限", 2],
      ],
      answer: [
        '临河诊所购买两套数字化 X 光机和一台诊断工作站，45 个日历日内交付。 〔p1 "应在协议签订后 45 个日历日内，向需方临河诊所交付两套数字化 X 光机和一台诊断工作站"〕',
        '合同总价为 2,240,000 元。 〔p1 "2,240,000 元"〕',
      ],
      question: "买了什么，一共多少钱？",
      search: "违约金",
      open: /打开文档/,
      ask: /向文档提问/,
      names: ["pagewise-analysis-zh", "pagewise-search-zh", "pagewise-answer-zh"],
    }
  : {
      path: "/Documents/Equipment & Service Brief.pdf",
      title: "Equipment & Service Brief",
      outline: [
        ["Overview & Scope", 1],
        ["Schedule of Deliverables & Pricing", 1],
        ["Payment, Warranty & Uptime Terms", 2],
        ["Late Delivery & Liability Cap", 2],
      ],
      answer: [
        'Riverside Clinic buys two digital radiography units and one workstation, delivered within 45 calendar days. 〔p1 "within 45"〕',
        'The total contract value is $320,000. 〔p1 "$320,000"〕',
      ],
      question: "What are we buying, and for how much?",
      search: "warranty",
      open: /open document/i,
      ask: /ask about this document/i,
      names: ["pagewise-analysis", "pagewise-search-en", "pagewise-answer-en"],
    };
const { harnessModels, installTauriMock } = await import(
  pathToFileURL(path.join(repo, "scripts/ui-harness/tauri-mock.mjs")).href
);
const pdfjs = await import(pathToFileURL(path.join(repo, "node_modules/pdfjs-dist/legacy/build/pdf.mjs")).href);

const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined });
let bytes = fs.readFileSync(path.join(repo, "src-tauri/resources/sample.pdf"));
if (zh) {
  const printer = await browser.newPage();
  await printer.goto(new URL("pagewise-sample-zh.html", import.meta.url).href);
  bytes = await printer.pdf({ preferCSSPageSize: true, printBackground: true });
  await printer.close();
}
const pdf = await pdfjs.getDocument({ data: new Uint8Array(bytes), verbosity: 0 }).promise;
// Chromium names some Chinese glyphs by their radical (⾦ for 金) in a printed
// PDF. The radicals are turned back, as a word processor's PDF would have them.
const plain = (str) => {
  const fixed = str.replace(/[\u2f00-\u2fdf]/g, (char) => char.normalize("NFKC"));
  const left = fixed.match(/[\u2e80-\u2eff]/g);
  if (left) throw new Error(`Radicals left in the page text: ${left.join(" ")}`);
  return fixed;
};
const runsByPage = {};
const pages = [];
for (let n = 1; n <= pdf.numPages; n += 1) {
  const { items } = await (await pdf.getPage(n)).getTextContent();
  for (const item of items) item.str = plain(item.str);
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
  title: text.title,
  pages,
  outline: text.outline.map(([title, page]) => ({ title, page, level: 1 })),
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
  text.answer
    .join("\n\n")
    .split(" ")
    .map((word) => chunk({ content: `${word} ` }))
    .join("") +
  chunk({}, "stop") +
  done;

// SCENE=1 takes only Home's picture: the same answer in the smallest window
// where it still stands beside the page (58.0), the page at 100%.
const scene = process.env.SCENE === "1";
const size = scene ? { width: 1000, height: 776 } : { width: 1280, height: 800 };
const page = await browser.newPage({ viewport: size, deviceScaleFactor: scene ? 2.4 : 2 });
await page.addInitScript(installTauriMock, {
  pdfB64: bytes.toString("base64"),
  doc,
  runsByPage,
  apiKey: "capture",
  files: {
    "models.json": harnessModels(),
    "preferences.json": { app: { theme: "light", locale: zh ? "zh-CN" : "en" } },
  },
});
await page.addInitScript((target) => {
  window.__HARNESS_OPEN_PATH__ = target;
}, text.path);
const save = async (name) => {
  await sharp(await page.screenshot())
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  console.log(name);
};
await page.goto(process.env.PAGEWISE_DEV_URL ?? "http://localhost:1420/", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page.getByRole("button", { name: text.open }).first().click();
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
// Steps out, so the table's total and the answer share the window.
for (let step = 0; step < (scene ? 4 : 2); step += 1) await page.keyboard.press("Control+Minus");
await page.waitForTimeout(800);
// The question bar rests as one word; / opens it.
await page.keyboard.press("/");
const composer = page.getByRole("textbox", { name: text.ask });
await composer.click();
await composer.fill(text.question);
await page.keyboard.press("Enter");
await page.waitForTimeout(5000);
await page.evaluate(() => document.activeElement?.blur());
// Pointing at the total's citation shows its card and lights its words on the page.
await page.locator("sup button, button sup, [class*=cite]").last().hover();
await page.waitForTimeout(1200);
await save(text.names[scene ? 2 : 0]);
if (scene) {
  await browser.close();
  process.exit(0);
}

await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page.getByRole("button", { name: text.open }).first().click();
await page.waitForTimeout(3000);
await page.keyboard.press("Control+f");
await page.keyboard.type(text.search, { delay: 40 });
await page.waitForTimeout(1800);
await save(text.names[1]);
await browser.close();
