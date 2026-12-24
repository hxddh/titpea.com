// The two pictures on the Goban Studio page: a classic game open in the
// Library, with the KataGo scores it ships with, and one of today's problems.
require("./cap.cjs")(async ({ page, sleep, OUT, LANG }) => {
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
  await page.keyboard.press("Control+4");
  await page.locator("button", { hasText: /^(Classic games|名局)$/ }).click();
  await page.locator("button, [role=button], a", { hasText: "1846" }).first().click();
  await page.waitForSelector(".review-layer, .review-result, canvas.board");
  await sleep(2500);
  await page.screenshot({ path: OUT + `/goban-studio-game-${LANG}.png` });
  // Today's first cutting problem, this week's focus.
  await page.keyboard.press("Control+3");
  await page.locator(".practice-path .path-row").nth(1).click();
  await page.waitForFunction(() => window.__state.practice?.view === "problem");
  await sleep(1500);
  await page.mouse.move(0, 0);
  await page.screenshot({ path: OUT + `/goban-studio-problem-${LANG}.png` });
  console.log((await page.locator("body").innerText()).slice(0, 900));
});
