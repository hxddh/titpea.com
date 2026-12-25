// Storage Agent's own Electron window on its own test servers: a question, the
// reads behind the answer, and the change it proposes, waiting for approval.
//   npm ci && npx electron-vite build   (in the checkout)
//   APP_REPO=../storage-agent-workbench OUT=/tmp/sa [LOCALE=zh] node scripts/captures/storage-agent.mjs
// Needs a display (Xvfb will do) and at least 1240x900 points of it.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const repo = resolve(process.env.APP_REPO ?? "../storage-agent-workbench");
const out = resolve(process.env.OUT ?? "/tmp/storage-agent");
const zh = process.env.LOCALE === "zh";
const { _electron: electron } = createRequire(join(repo, "package.json"))("playwright-core");
const [s3Port, modelPort] = zh ? [9131, 9231] : [9130, 9230];
mkdirSync(out, { recursive: true });

// The app's scripted model answers in English. For the Chinese picture the same
// script reads and answers in Chinese; the app, the reads and the card are its own.
const said = zh
  ? { public: "哪些桶是公开的？", block: "给 web-assets 关掉公开访问" }
  : { public: "Which buckets are public?", block: "Block public access on web-assets" };
let model = readFileSync(join(repo, "scripts/fake-model.mjs"), "utf8");
if (zh) {
  const swap = (from, to) => {
    if (!model.includes(from)) throw new Error(`fake-model.mjs no longer has: ${from}`);
    model = model.replaceAll(from, to);
  };
  swap("ask.includes('block public access on')", "ask.includes('关掉公开访问')");
  swap("ask.includes('public')", "ask.includes('公开')");
  swap("List the buckets, then read each one’s policy status and ACL.", "先列出存储桶，再逐个读策略状态和 ACL。");
  swap("${open.length === 1 ? 'is' : 'are'} public${cite(proof(open[0]))}.", "是公开的${cite(proof(open[0]))}。");
  swap(
    "web-assets is public through its policy; blocking public access closes it. Anything that reads it anonymously will stop working.",
    "web-assets 因为桶策略而公开，阻止公开访问就能关上。匿名读取它的程序会停止工作，先确认没有网站或下载链接在用它。",
  );
  swap("I proposed the change; it runs only when you approve it.", "变更已经提出，你批准后才会执行。");
}
const modelFile = join(repo, "scripts", `.fake-model-${zh ? "zh" : "en"}.mjs`);
writeFileSync(modelFile, model);

// Its test store, with one public bucket and one whose policy is limited to a network.
const { startFakeS3 } = await import(pathToFileURL(join(repo, "scripts/fake-s3.mjs")).href);
const s3 = await startFakeS3({
  port: s3Port,
  slowMs: 60,
  buckets: {
    "web-assets": { public: true, encryption: false },
    "data-lake": { public: false, encryption: true, conditional: true },
  },
});
const child = spawn(process.execPath, [modelFile, String(modelPort)], { stdio: "ignore" });
await new Promise((done) => setTimeout(done, 800));

const env = { ...process.env, STORAGE_AGENT_NO_UPDATE: "1" };
env.STORAGE_AGENT_DATA_DIR = mkdtempSync(join(tmpdir(), "storage-agent-"));
delete env.NODE_OPTIONS;
const app = await electron.launch({
  args: [".", "--no-sandbox", "--force-device-scale-factor=2"],
  cwd: repo,
  env,
});
try {
  const page = await app.firstWindow();
  await app.evaluate(({ BrowserWindow }) => {
    const [window] = BrowserWindow.getAllWindows();
    window?.setContentSize(1180, 720);
  });
  await page.waitForTimeout(1000);
  await page.getByRole("button", { name: "Set up a model" }).first().click();
  await page.locator("#modelId").fill("demo-model");
  await page.locator("#baseUrl").fill(`http://127.0.0.1:${modelPort}/v1`);
  await page.locator("#apiKey").fill("test-key");
  await page.getByRole("button", { name: "Save", exact: true }).first().click();
  await page.locator("#accName").fill("Prod");
  await page.locator("#accEndpoint").fill(`http://127.0.0.1:${s3Port}`);
  await page.locator("#accRegion").fill("us-east-1");
  await page.locator("#accKey").fill("logs-key");
  await page.locator("#accSecret").fill("logs-secret");
  await page.getByLabel("Path-style addressing").check();
  await page.getByLabel("Allow changes I approve").check();
  await page.locator(".account").last().getByRole("button", { name: "Save", exact: true }).click();
  await page.waitForTimeout(600);
  if (zh) {
    await page.getByRole("button", { name: "Appearance", exact: true }).click();
    await page.getByRole("button", { name: "简体中文", exact: true }).click();
  }
  await page.getByRole("button", { name: zh ? "关闭设置" : "Close settings" }).click();

  const say = async (text, until) => {
    await page.locator(".composer textarea").fill(text);
    await page.keyboard.press("Enter");
    await page.locator(until).last().waitFor({ timeout: 30_000 });
    await page.locator(".composer .send.stop").waitFor({ state: "detached", timeout: 30_000 });
    await page.waitForTimeout(500);
  };
  await say(said.public, ".msg.agent.text .cite");
  // The citation opens the read it names, with what the store returned.
  await page.locator(".msg.agent.text .cite").first().click();
  await page.locator(".step-detail").first().waitFor();
  await page.locator(".scroll").evaluate((element) => (element.scrollTop = 0));
  await page.mouse.move(2, 2);
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(out, `read-${zh ? "zh" : "en"}.png`) });
  await page.locator('.step.tool .step-line[aria-expanded="true"]').first().click();
  await say(said.block, ".change-card");
  await page.evaluate(() => document.activeElement?.blur());
  await page.mouse.move(2, 2);
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(out, `change-${zh ? "zh" : "en"}.png`) });
} finally {
  await app.close();
  child.kill();
  s3.server.close();
  s3.server.closeAllConnections();
}
