// The three pictures on the Goban Studio page: a classic game open in the
// Library, with the KataGo scores it ships with; a whole-board question once
// answered; and that classic taken over from move 126 as a game against KataGo.
const fs = require("node:fs");

require("./cap.cjs")(async ({ page, sleep, click, OUT, LANG }) => {
  // The four analysed games of the practice-focus test (scripts/ui-tests/practice-focus.mjs).
  await page.evaluate(() => {
    const key = "goban9:profile.json";
    const p = JSON.parse(localStorage.getItem(key) || '{"v":9}');
    const now = Date.now();
    const ph = (loss) => ({ loss, mistakes: 1, blunders: 0, moves: 30, accuracy: 0.6 });
    p.games = [0, 1, 2, 3].map((i) => ({
      id: "plan-" + i,
      at: now - (i + 1) * 3600000,
      size: 19,
      color: 1,
      won: false,
      moves: 180,
      confidence: "high",
      phases: { opening: ph(2), middle: ph(7), endgame: ph(2) },
      themes: { cut: 1 },
      themeLoss: { cut: 5 },
    }));
    p.week = null;
    localStorage.setItem(key, JSON.stringify(p));
  });
  await page.reload();
  await page.waitForSelector(".page");
  // The Library's first classic, the ear-reddening game; it opens at move 60,
  // the largest swing.
  const openClassic = async () => {
    await page.keyboard.press("Control+4");
    await page.locator("button", { hasText: /^(Classic games|名局)$/ }).click();
    await page.locator("button, [role=button], a", { hasText: "1846" }).first().click();
    await page.waitForSelector(".review-layer, .review-result, canvas.board");
  };
  await openClassic();
  await sleep(2500);
  await page.screenshot({ path: OUT + `/goban-studio-game-${LANG}.png` });
  // A whole-board question from the catalog, answered right: what each point
  // is worth, and the line that follows the best one. QUESTION is its id: the
  // default's column fits the window. The catalog lists questions by grade.
  const id = process.env.QUESTION || "whole-010";
  const file = JSON.parse(fs.readFileSync(process.env.APP_REPO + "/src/web/js/content/whole-board.json", "utf8"));
  const all = Array.isArray(file) ? file : Object.values(file).find(Array.isArray);
  const at = [...all].sort((a, b) => a.grade - b.grade).findIndex((q) => q.id === id);
  await page.keyboard.press("Control+3");
  await page.click(".catalog-tabs button >> nth=1");
  await page.click("[data-topic=whole]");
  await page.locator(".problem-card").nth(at).click();
  await page.waitForFunction((want) => window.__state.practice.problem?.def.id === want, id, { timeout: 8000 });
  await page.waitForFunction(() => window.__state.practice.problem?.whole && window.__board?.model.marks?.length >= 3);
  const best = await page.evaluate(() => window.__state.practice.problem.whole.choices.find((c) => c.best));
  await click(best.x, best.y);
  await page.waitForSelector(".whole-choices.done");
  await sleep(2500);
  await page.mouse.move(0, 0);
  await page.screenshot({ path: OUT + `/goban-studio-whole-${LANG}.png` });
  console.log((await page.locator("body").innerText()).slice(0, 900));

  // The quiet game (v25): "Play from here" on the classic, Black to move. The
  // desktop app names KataGo as the opponent; a browser has none, so a small
  // stand-in for the app's host answers that it is there and keeps the files
  // in localStorage. It never answers an analysis: nothing on screen is one.
  await page.evaluate(() => {
    const key = "goban9:settings.json";
    const settings = JSON.parse(localStorage.getItem(key));
    localStorage.setItem(key, JSON.stringify({ ...settings, experience: "player", playerRank: 5, evalNote: false }));
  });
  await page.addInitScript(() => {
    const at = "goban9:";
    window.zero = {
      on: () => () => {},
      invoke: async (command, p) => {
        const file = at + (p?.key ?? "");
        if (command === "studio.katagoStatus")
          return { available: true, engine: "KataGo", version: "KataGo", async: true };
        if (command === "studio.katagoAnalyzeAsync") return new Promise(() => {});
        if (command === "studio.katagoCancel") return { ok: true };
        if (command === "studio.storeList")
          return Object.keys(localStorage)
            .filter((key) => key.startsWith(at + (p.prefix || "")))
            .map((key) => key.slice(at.length));
        if (command === "studio.storeRead") {
          const text = localStorage.getItem(file);
          if (text == null) return null;
          const bytes = new TextEncoder().encode(text);
          return { b64: btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join("")), size: bytes.length };
        }
        if (command === "studio.storeWrite") {
          const text = new TextDecoder().decode(Uint8Array.from(atob(p.b64), (c) => c.charCodeAt(0)));
          localStorage.setItem(file, (p.offset ? localStorage.getItem(file) || "" : "") + text);
          return { ok: true };
        }
        if (command === "studio.storeRemove") {
          localStorage.removeItem(file);
          return { ok: true };
        }
        return null;
      },
    };
  });
  await page.reload();
  await page.waitForSelector(".page");
  await openClassic();
  // Move 126: the ear-reddening move itself is the next to play.
  for (let move = 60; move < 126; move += 1) await page.keyboard.press("ArrowRight");
  await sleep(600);
  await page.locator("button", { hasText: /^(Play from here|从这里继续下)$/ }).click();
  const slider = page.locator(".sheet input[type=range]").first();
  await slider.focus();
  for (let i = 0; i < 40 && !/≈ 5 kyu|约 5 级/.test(await page.locator(".sheet").innerText()); i += 1)
    await page.keyboard.press("ArrowRight");
  await page.locator(".sheet .segmented button", { hasText: /^(Byo-yomi|读秒)$/ }).click();
  await page.click(".sheet-foot .btn.primary");
  await page.waitForFunction(() => !document.querySelector(".sheet"));
  // Off the column, whose surroundings show only while the pointer is over it.
  await page.mouse.move(400, 860);
  await sleep(4000);
  await page.screenshot({ path: OUT + `/goban-studio-quiet-${LANG}.png` });
});
