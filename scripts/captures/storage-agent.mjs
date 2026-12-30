// Storage Agent's own window on the storage it brings along to try (its Sandbox
// connection): the check with its fixes, the plan for all of them before it runs, a
// Parquet file opened in place, and an SQL query on it. No cloud account and no AI model are needed.
//   SAGENT=./sagent OUT=/tmp/sa node scripts/captures/storage-agent.mjs [en|zh]
// `sagent` is the release's own program, unpacked (sagent-linux-x64.tar.gz).
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const app = resolve(process.env.SAGENT ?? "sagent");
const out = resolve(process.env.OUT ?? "/tmp/storage-agent");
const locale = process.argv[2] ?? "en";
const query = `SELECT region, COUNT(*) AS orders, SUM(amount_usd) AS total
FROM data WHERE status = 'paid'
GROUP BY region ORDER BY total DESC`;
mkdirSync(out, { recursive: true });
// The app asks for the system's font; the site's Inter stands in for it, as on the other captures.
const fonts = "public/fonts";
const inter = readFileSync(
  join(
    fonts,
    readdirSync(fonts).find((name) => name.startsWith("inter-")),
  ),
).toString("base64");
const css = `@font-face{font-family:Inter;font-weight:100 900;src:url(data:font/woff2;base64,${inter})}body{font-family:Inter,"Noto Sans CJK SC",sans-serif!important}`;

// A home of its own, so nothing of this computer's accounts is read or shown.
const home = mkdtempSync(join(tmpdir(), "storage-agent-"));
const port = locale === "zh" ? "7462" : "7461";
const agent = spawn(app, ["--port", port, "--no-open"], {
  cwd: home,
  env: { PATH: process.env.PATH, HOME: home, NO_PROXY: "127.0.0.1", SAGENT_TOKEN: "capture-only" },
});
let browser;
try {
  const url = await new Promise((done, fail) => {
    setTimeout(() => fail(new Error("sagent did not come up")), 15000).unref();
    agent.stdout.on("data", (text) => {
      const found = String(text).match(/http\S+token=[\w-]+/);
      if (found) done(found[0]);
    });
  });
  browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
  await page.goto(url);
  await page.addStyleTag({ content: css });
  const tab = (name) => page.locator("button", { hasText: name }).first();
  // The window opens in Chinese; the button that says 中 turns it to English, and it remembers.
  if (locale === "en") await tab(/^\s*中\s*$/).click();
  const save = async (name, clip) => {
    await page.evaluate(() => document.activeElement?.blur());
    await page.mouse.move(1279, 799);
    await page.waitForTimeout(900);
    await page.screenshot({ path: join(out, `${name}-${locale}.png`), clip });
    console.log(join(out, `${name}-${locale}.png`));
  };

  await tab(/^\s*(Guard|治理)\s*(⌘3)?\s*$/).click();
  const fix = page.getByText(/^(Preview Safe Fix|打开全部 4 项保护)$/).first();
  await fix.waitFor();
  await save("audit");

  // All four at once: the plan is taken from close up, the dialog without the
  // window behind it, with its first step open and its last one folded.
  await page.getByText(/^(Fix all 4|一次修复 4 项)$/).click();
  const dialog = page.getByRole("dialog");
  const changes = dialog.locator("summary", { hasText: /^(What changes|改动内容)$/ });
  await changes.last().click();
  await changes.first().click();
  await page.waitForTimeout(1200);
  // Square corners, or the window shows through them; the site rounds the picture.
  await dialog.evaluate((node) => (node.style.borderRadius = "0"));
  await save("fix", await dialog.boundingBox());
  await page.keyboard.press("Escape");
  await page.reload();
  await page.addStyleTag({ content: css });

  // The window opens again where it was: back to the files.
  await tab(/^\s*(Files|文件)\s*(⌘1)?\s*$/).click();
  for (const name of ["warehouse", "orders_delta", "part-00000.parquet"]) {
    await page.getByText(name, { exact: true }).last().click();
    await page.waitForTimeout(900);
  }
  await page.waitForTimeout(1500);
  await save("parquet");

  // The same file, asked a question in SQL.
  await tab(/SQL/).click();
  await page
    .locator("textarea")
    .first()
    .fill(process.env.SQL ?? query);
  await page.keyboard.press("Control+Enter");
  await page.waitForTimeout(1200);
  await save("sql");
} finally {
  await browser?.close();
  agent.kill();
  rmSync(home, { recursive: true, force: true });
}
