// The Douban extension's list view: IMDb and Rotten Tomatoes scores written into
// Top 250, sorted by IMDb. The real extension runs in Chromium on a page laid out
// like Douban's list (its repository's own test page); OMDb and IMDb's file are
// answered here, so nothing is requested from either.
//   APP_REPO=../douban-ratings CHROMIUM_PATH=<full Chromium> OUT=/tmp node scripts/captures/douban-list.cjs
const fs = require("node:fs");
const path = require("node:path");

const repo = path.resolve(process.env.APP_REPO || "../douban-ratings");
const out = path.resolve(process.env.OUT || "/tmp");
const { launchWithExtension, grantedCopy, dataset } = require(path.join(repo, "tests/browser"));
const fixture = require(path.join(repo, "tests/fixture"));

// Douban id, title, Douban score, IMDb id, IMDb score (as in the extension's store pictures), year, credits.
const films = [
  [
    "1292052",
    "肖申克的救赎",
    "9.7",
    "tt0111161",
    9.3,
    1994,
    "导演: 弗兰克·德拉邦特 &nbsp; 主演: 蒂姆·罗宾斯",
    "美国 / 剧情 犯罪",
  ],
  ["1291546", "霸王别姬", "9.6", "tt0106332", 8.1, 1993, "导演: 陈凯歌 &nbsp; 主演: 张国荣", "中国大陆 / 剧情 爱情"],
  [
    "1292720",
    "阿甘正传",
    "9.5",
    "tt0109830",
    8.8,
    1994,
    "导演: 罗伯特·泽米吉斯 &nbsp; 主演: 汤姆·汉克斯",
    "美国 / 剧情 爱情",
  ],
  [
    "1295644",
    "这个杀手不太冷",
    "9.4",
    "tt0110413",
    8.5,
    1994,
    "导演: 吕克·贝松 &nbsp; 主演: 让·雷诺",
    "法国 / 剧情 动作",
  ],
  [
    "1889243",
    "星际穿越",
    "9.4",
    "tt0816692",
    8.7,
    2014,
    "导演: 克里斯托弗·诺兰 &nbsp; 主演: 马修·麦康纳",
    "美国 / 剧情 科幻",
  ],
  [
    "3541415",
    "盗梦空间",
    "9.4",
    "tt1375666",
    8.8,
    2010,
    "导演: 克里斯托弗·诺兰 &nbsp; 主演: 莱昂纳多·迪卡普里奥",
    "美国 / 科幻 悬疑",
  ],
  [
    "1292722",
    "泰坦尼克号",
    "9.5",
    "tt0120338",
    7.9,
    1997,
    "导演: 詹姆斯·卡梅隆 &nbsp; 主演: 莱昂纳多·迪卡普里奥",
    "美国 / 剧情 爱情",
  ],
  ["1291561", "千与千寻", "9.4", "tt0245429", 8.6, 2001, "导演: 宫崎骏", "日本 / 动画 奇幻"],
  [
    "1292063",
    "美丽人生",
    "9.5",
    "tt0118799",
    8.6,
    1997,
    "导演: 罗伯托·贝尼尼 &nbsp; 主演: 罗伯托·贝尼尼",
    "意大利 / 剧情 喜剧",
  ],
];
let list = fixture.listPage(films);
for (const film of films)
  list = list.replace("导演: 某导演 &nbsp; 主演: 某演员", film[6]).replace("美国 / 剧情</p>", `${film[7]} </p>`);

(async () => {
  const extension = grantedCopy();
  const context = await launchWithExtension(
    { deviceScaleFactor: 3, viewport: { width: 1100, height: 700 }, locale: "zh-CN" },
    extension,
  );
  await context.route("https://movie.douban.com/**", (route) =>
    route.fulfill({ contentType: "text/html; charset=utf-8", body: list }),
  );
  await context.route("https://www.omdbapi.com/**", (route) => route.abort());
  await context.route("https://datasets.imdbws.com/**", (route) =>
    route.fulfill({ body: dataset(films.map((film) => [film[3], film[4], 2000000])) }),
  );
  const [worker] = context.serviceWorkers().length
    ? context.serviceWorkers()
    : [await context.waitForEvent("serviceworker")];
  const popup = await context.newPage();
  await popup.goto(`chrome-extension://${worker.url().split("/")[2]}/popup.html`);
  await popup.click("#libToggle");
  await popup.waitForFunction(() => document.getElementById("libStatus").textContent.includes("已收录"));
  await popup.close();

  const page = await context.newPage();
  await page.goto("https://movie.douban.com/top250");
  await page.waitForSelector(".dbx-badge");
  await page.click("[data-sort=imdb]");
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);
  const bar = await page.locator(".dbx-bar").boundingBox();
  await page.screenshot({
    path: path.join(out, "douban-list.png"),
    clip: { x: bar.x - 24, y: bar.y - 14, width: 600, height: 474 },
  });
  await context.close();
  fs.rmSync(extension, { recursive: true, force: true });
})();
