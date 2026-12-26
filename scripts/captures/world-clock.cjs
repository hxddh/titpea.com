// Capture World Clock 10.1.0 (the real extension loaded unpacked, a fresh profile, a fixed clock).
//   APP_REPO=../world-clock [CHROME_PATH=…] OUT=… node scripts/captures/world-clock.cjs [en|zh]
// Three pictures a language: the popup now, moved to an hour everyone shares, and an entry with a name.
const { chromium } = require("playwright");
const fs = require("fs"),
  os = require("os"),
  path = require("path");
const EXT = path.resolve(process.env.APP_REPO || "../world-clock", "extension");
const OUT = process.env.OUT || "captures-out/world-clock";
fs.mkdirSync(OUT, { recursive: true });

// Mid-November, so no clock change is near; 09:20 UTC puts dusk, day and night in one picture.
const TIME = Date.parse("2026-11-18T09:20:00Z");
const SETS = {
  en: {
    locale: "en-US",
    env: "en_US",
    tz: "Europe/London",
    cities: ["local", "new-york", "san-francisco", "berlin", "singapore", "tokyo"],
    meet: ["local", "new-york", "berlin", "paris"],
    steps: 5,
    person: "new-york",
    work: ["8", "16"],
  },
  zh: {
    locale: "zh-CN",
    env: "zh_CN",
    tz: "Asia/Shanghai",
    cities: ["local", "tokyo", "singapore", "london", "berlin", "new-york"],
    meet: ["local", "hong-kong", "singapore", "berlin"],
    steps: 23,
    person: "london",
    work: ["10", "19"],
  },
};
const ONLY = process.argv[2];

(async () => {
  for (const [key, S] of Object.entries(SETS)) {
    if (ONLY && ONLY !== key) continue;
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), "wc-"));
    const ctx = await chromium.launchPersistentContext(profile, {
      channel: process.env.CHROME_PATH ? undefined : "chromium",
      executablePath: process.env.CHROME_PATH || undefined,
      headless: true,
      locale: S.locale,
      timezoneId: S.tz,
      deviceScaleFactor: 3,
      viewport: { width: 360, height: 600 },
      env: { ...process.env, LANG: `${S.env}.UTF-8`, LANGUAGE: S.env },
      args: [`--lang=${S.locale}`, `--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`],
    });
    await ctx.clock.setFixedTime(new Date(TIME));
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("chrome://extensions");
    await page.waitForTimeout(400);
    const id = await page.evaluate(
      () => new Promise((done) => chrome.developerPrivate.getExtensionsInfo((list) => done(list[0].id))),
    );
    await page.goto(`chrome-extension://${id}/popup.html`);
    await page.waitForTimeout(400);
    const setup = async (extra) => {
      await page.setViewportSize({ width: 360, height: 600 });
      await page.evaluate(
        (stored) => {
          localStorage.clear();
          return chrome.storage.sync.set(stored);
        },
        {
          v: 2,
          cities: S.cities,
          hour12: null,
          theme: "default",
          scheme: "light",
          people: {},
          hintSeen: true,
          copySeen: true,
          ...extra,
        },
      );
      await page.reload();
      await page.waitForTimeout(400);
    };
    // The popup at the height Chrome gives it, with the pointer out of the way.
    const save = async (name) => {
      await page.evaluate(() => document.activeElement?.blur());
      await page.mouse.move(359, 1);
      const height = Math.ceil(await page.evaluate(() => document.body.getBoundingClientRect().height));
      await page.setViewportSize({ width: 360, height: Math.min(600, height) });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, `world-clock-${name}-${key}.png`) });
      console.log(`${name}-${key}`, 1080, "×", Math.min(600, height) * 3);
    };

    await setup({});
    await save("now");
    await setup({ scheme: "dark", cities: S.meet });
    for (let i = 0; i < S.steps; i += 1) await page.keyboard.press("ArrowDown");
    await save("meet");
    await setup({ people: { [S.person]: { label: "Alice", work: S.work.map(Number) } } });
    await page.click("#openSettings");
    await page.click(`#cityList li[data-key="${S.person}"]`);
    await save("names");
    if (errors.length > 0) console.log("page errors:", errors);
    await ctx.close();
    fs.rmSync(profile, { recursive: true, force: true });
  }
})();
