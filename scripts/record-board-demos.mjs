/**
 * Record short muted demo loops from the real Goban / Chessboard web UIs
 * (the apps' own src/web, served locally): Goban steps through the mistakes
 * its review names, Chessboard runs its Stockfish review and steps through its key moments.
 * Nothing is scripted inside the apps; the recording only clicks their UI.
 * Each loop is recorded twice, with the app in English and in Chinese, and
 * written as public/assets/<name>-<en|zh>.mp4 (H.264) and .webm (VP9), with
 * a 2x still of its first frame as the .webp poster.
 *
 *   Check out the pinned releases (scripts/board-apps.mjs), then
 *   pip install imageio-ffmpeg
 *   node scripts/record-board-demos.mjs
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";
import {
  analyseChessboard,
  assertPinned,
  CHESS_PGN,
  chessboardInit,
  GOMOKU_REVIEW_SGF,
  pasteGoban,
  pinGobanFont,
  serveDir,
} from "./board-apps.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "../public/assets");
const VIEWPORT = { width: 1223, height: 768 };
const ffmpeg = execFileSync("python3", ["-c", "import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())"])
  .toString()
  .trim();

const quiet = (page) =>
  page.evaluate(() => document.querySelectorAll(".toast, .toast-stack, [class*='toast']").forEach((el) => el.remove()));

/** Record `act` in a fresh context; keep the part after `trimStart` seconds. */
async function record(browser, name, root, init, act, trimStart) {
  const server = await serveDir(root);
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "board-video-"));
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
    recordVideo: { dir, size: VIEWPORT },
    locale: init.arg.lang === "en" ? "en-US" : "zh-CN",
    permissions: ["clipboard-read", "clipboard-write"],
    bypassCSP: true,
  });
  if (name.startsWith("goban")) await pinGobanFont(context);
  await context.addInitScript(init.script, init.arg);
  const page = await context.newPage();
  await page.goto(`${server.origin}/`, { waitUntil: "networkidle" });
  await page.waitForSelector("#board");
  const posterPath = path.join(dir, "poster.png");
  const markStart = await act(page, posterPath);
  // The take is the last part of the recording, which ends when the context
  // closes. Its start is measured back from that end: the recorder's frames
  // can trail the page by seconds while the apps' engines run, so an offset
  // from the page's opening lands in the wrong place.
  const take = ((Date.now() - markStart) / 1000 - trimStart).toFixed(2);
  const video = page.video();
  await context.close();
  await server.close();
  const raw = await video.path();
  const mp4 = path.join(outDir, `${name}.mp4`);
  const webm = path.join(outDir, `${name}.webm`);
  const common = ["-y", "-sseof", `-${take}`, "-i", raw, "-an", "-vf", "fps=30,crop=1222:766:0:0"];
  execFileSync(
    ffmpeg,
    [
      ...common,
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      "26",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      mp4,
    ],
    { stdio: "ignore" },
  );
  execFileSync(ffmpeg, [...common, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "40", "-row-mt", "1", webm], {
    stdio: "ignore",
  });
  const poster = path.join(outDir, `${name}.webp`);
  await sharp(posterPath).webp({ quality: 82 }).toFile(poster);
  for (const file of [mp4, webm, poster])
    console.log(`${path.basename(file)} ${Math.round((await fs.stat(file)).size / 1024)} KB`);
}

async function recordGoban(browser, lang) {
  await record(
    browser,
    `goban-review-${lang}`,
    assertPinned("goban"),
    {
      arg: { lang },
      script: ({ lang }) => {
        localStorage.setItem("goban.v12.lang", lang);
        localStorage.setItem(
          "goban.v11.settings",
          JSON.stringify({
            mode: "pvp",
            difficulty: "normal",
            humanColor: "b",
            soundOn: false,
            showCoords: true,
            openingRule: "standard",
          }),
        );
      },
    },
    async (page, posterPath) => {
      await pasteGoban(page, GOMOKU_REVIEW_SGF);
      await page.waitForTimeout(5000);
      await quiet(page);
      // Review is a state of the board (v1.74+): open it from the ⋯ menu and
      // let its engine pass settle, so the mistake list does not change mid-take.
      await page.click("#more-btn");
      await page.click("#sgf-review");
      await page.waitForSelector("#review-side:not([hidden])");
      // Step through the mistakes it names: Up and Down (v13.0) go to the one
      // before and after, rebuild that position and explain it beside the
      // curve. Review adds mistakes as its engine confirms them, so wait until
      // the card has stopped changing, then start the take at the first.
      const card = () => page.locator("#review-side").innerText();
      let text = await card();
      for (let still = 0, tries = 0; still < 6 && tries < 120; tries += 1) {
        await page.waitForTimeout(500);
        const now = await card();
        still = now === text && !(await page.locator("#review-progress").isVisible()) ? still + 1 : 0;
        text = now;
      }
      const step = async (key) => {
        const before = await card();
        await page.keyboard.press(key);
        await page.waitForTimeout(300);
        return (await card()) !== before;
      };
      for (let tries = 0; tries < 20 && (await step("ArrowUp")); tries += 1);
      await page.waitForTimeout(2000);
      await quiet(page);
      const start = Date.now();
      // A 2x still of the frame the take starts on; the video itself stays 1222 wide.
      await page.screenshot({ path: posterPath, type: "png" });
      await page.waitForTimeout(1800);
      for (let tries = 0; tries < 6 && (await step("ArrowDown")); tries += 1) {
        await quiet(page);
        await page.waitForTimeout(1800);
      }
      await page.waitForTimeout(1200);
      return start;
    },
    0,
  );
}

async function recordChessboard(browser, lang) {
  await record(
    browser,
    `chessboard-review-${lang}`,
    assertPinned("chessboard"),
    { script: chessboardInit, arg: { pgn: CHESS_PGN, langId: lang === "en" ? "en" : "zh-CN", lang } },
    async (page, posterPath) => {
      await page.waitForTimeout(800);
      await quiet(page);
      if (!(await page.evaluate(() => document.getElementById("app")?.classList.contains("panel-open")))) {
        await page.click("#toggle-panel");
        await page.waitForTimeout(400);
      }
      // Stockfish reviews every ply in the browser; the loop starts once it has.
      await analyseChessboard(page);
      await quiet(page);
      // 9.0+: the review's first layer is the summary, the curve and the key
      // moments. Show the panel from its top (33.0 has its tools there) and
      // start at the first moment.
      await page.evaluate(() => {
        for (let el = document.getElementById("rv-summary"); el; el = el.parentElement) el.scrollTop = 0;
      });
      const prev = page.locator("#rv-km .km-prev");
      const next = page.locator("#rv-km .km-next");
      while (await prev.isEnabled()) await prev.click();
      await page.waitForTimeout(600);
      const start = Date.now();
      // A 2x still of the frame the take starts on; the video itself stays 1222 wide.
      await page.screenshot({ path: posterPath, type: "png" });
      await page.waitForTimeout(1800);
      while (await next.isEnabled()) {
        await next.click();
        await quiet(page);
        await page.waitForTimeout(1800);
      }
      // The second layer: the full report folded under the key moments.
      await page.click("#rv-full > summary");
      await page.evaluate(() => document.getElementById("rv-full")?.scrollIntoView({ block: "start" }));
      await quiet(page);
      await page.waitForTimeout(2400);
      return start;
    },
    0,
  );
}

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
});
try {
  // `--only goban` or `--only chessboard` records one app. Chessboard needs its
  // bundle built first (npm run build in its checkout).
  const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1] : undefined;
  for (const lang of ["en", "zh"]) {
    if (!only || only === "goban") await recordGoban(browser, lang);
    if (!only || only === "chessboard") await recordChessboard(browser, lang);
  }
} finally {
  await browser.close();
}
