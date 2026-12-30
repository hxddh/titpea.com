import { defineProduct } from "../schema";

// The app's repository is private and it is not on Google Play yet, so there is
// no download link and no `repo` for releases:sync: the version is written in
// the meta line, and the primary action stays an unlinked "coming" label until
// the Play listing exists. Facts: the app's README, CHANGELOG (15.0.0), PRIVACY.md
// and docs/store-listing.md. Pictures: the 15.0 captures of the app's own
// StoreScreenshotsTest at Play's sizes (docs/store/, English UI), and for the
// Chinese showcases its screenshot-matrix captures (app/src/androidTest/screenshots/
// zh-*.png, 540×1200). `asOf` names the tag a capture or answer describes; check
// compares it with the meta line.
export default defineProduct({
  slug: "paper-sudoku",
  line: "games",
  type: "game",
  platforms: [{ id: "android", min: "8.0" }],
  version: "v15.1",
  // The store listing plans a paid app; no price is set yet.
  price: "unannounced",
  icon: "/assets/icons/paper-sudoku.webp",
  og: "/assets/og-paper-sudoku.png",
  schema: {
    category: "GameApplication",
  },
  sectionIndex: false,
  en: {
    title: "Paper Sudoku",
    description:
      "A Sudoku notebook for Android: one page a day, a practice stack that grows harder as you learn, and a Coach who writes hints under the board. No network.",
    eyebrow: "Sudoku notebook for Android",
    headline: "The notebook opens on today’s Sudoku page.",
    lead: "Each day gets a fresh page. If you get stuck, a Coach writes hints under the board. It has no network access.",
    summary: "A page of Sudoku a day on Android.",
    primaryCta: {
      label: "Coming to Google Play",
      href: "/paper-sudoku/",
      soon: true,
    },
    secondaryCta: {
      label: "Privacy policy",
      href: "/paper-sudoku/privacy/",
    },
    privacy: {
      network: "none",
      networkNote: "It does not ask Android for internet access: no ads, accounts, analytics or server.",
      stays:
        "Games, results and settings in the app’s local database on your phone. A copy you save is a plain file, kept where you put it.",
      policy: {
        label: "Privacy policy",
        href: "/paper-sudoku/privacy/",
      },
    },
    visual: {
      kind: "screenshot",
      label: "Paper Sudoku",
      image: {
        src: "/assets/paper-sudoku-page.webp",
        alt: "A 9×9 practice page, Page 1: printed digits in black, your own in slanted blue, and small pencil marks; under the grid “Tap cells to write 4. Tap 4 again to put it down.”, then Undo, Pencil and Coach on a grey desk, and digit keys that count how many of each are left, with 4 picked",
        width: 1080,
        height: 1920,
      },
      caption: "A practice page: printed digits in black, yours in blue.",
      asOf: "v15.0",
    },
    showcases: [
      {
        src: "/assets/paper-sudoku-coach.webp",
        alt: "A 6×6 daily page for Wednesday, October 21: the Coach has shaded the top-right box in red, circled a cell in it and underlined two threes, and writes under the board “Look at the top-right box. Hidden single.” and why",
        width: 1080,
        height: 1920,
        title: "Hints come in order",
        body: "The Coach writes in red under the board: first where to look, then why. It gives the answer only if you ask.",
        asOf: "v15.0",
      },
      {
        src: "/assets/paper-sudoku-notebook.webp",
        alt: "The notebook: today’s date, 21, set large beside its page, “Continue today’s page” and “9 written, 17 to go”; then Continue, Practice (“Learning: Naked pair · Known: 4 of 11”) and Type in a page; below, October 2026 with 18 pages solved",
        width: 1080,
        height: 1920,
        title: "Every finished page leaves a mark",
        body: "When a page is done, the places of your last digit become dots, and the calendar keeps them. Weekdays are 6×6, weekends 9×9.",
        asOf: "v15.0",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "Beyond today’s page",
        items: [
          {
            title: "Practice that gets harder",
            body: "Every practice page needs the technique it teaches. Find it yourself, solve three pages without the answer, and harder ones follow.",
          },
          {
            title: "Puzzles from a book",
            body: "Type one in; the app checks and grades it, and the Coach helps as usual.",
          },
          {
            title: "Replay a page",
            body: "See every digit again in order, with the technique behind it and where the Coach helped.",
          },
          {
            title: "A copy you keep",
            body: "Save the whole notebook as a file, and add it to the one on another phone. Adding never removes a page.",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "FAQ",
        items: [
          {
            title: "What does it need?",
            body: "Android {min:android} or later, on a phone, a tablet or a foldable. On a wide screen the notebook and the open page sit side by side.",
            asOf: "v15.0",
          },
          {
            title: "Where can I get it?",
            body: "Until the Google Play release, the builds are sideload builds, installed by hand for testing outside Play.",
          },
          {
            title: "Does it work with TalkBack and a keyboard?",
            body: "Yes. With TalkBack each cell can be written or erased from the cell itself, and the keys come straight after the board; a hardware keyboard writes digits too.",
            asOf: "v15.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "纸上数独",
    description: "Android 上的数独本：每天一页，练习本越做越难，卡住时教练在棋盘下方写提示。不联网。",
    eyebrow: "Android 数独本",
    headline: "打开本子，就是今天这一页数独",
    lead: "每天一页新数独。卡住时，教练会在棋盘下方写提示。应用不联网。",
    summary: "Android 上的数独本：每天一页，卡住时有教练。",
    primaryCta: {
      label: "即将上架 Google Play",
      href: "/zh/paper-sudoku/",
      soon: true,
    },
    secondaryCta: {
      label: "隐私政策",
      href: "/zh/paper-sudoku/privacy/",
    },
    privacy: {
      network: "none",
      networkNote: "不申请联网权限：没有广告、账号、统计分析，也没有服务器。",
      stays: "对局、成绩和设置存在手机上应用自己的本地数据库里。你存出来的那一份是普通文件，放在哪里由你决定。",
      policy: {
        label: "隐私政策",
        href: "/zh/paper-sudoku/privacy/",
      },
    },
    visual: {
      kind: "screenshot",
      label: "纸上数独",
      image: {
        src: "/assets/paper-sudoku-page.webp",
        alt: "纸上数独的 9×9 练习页（英文界面）“Page 1”：印好的数字是黑色，自己写的是蓝色斜体，还有小号铅笔标记；棋盘下方提示“点格子写 4，再点 4 放下”，灰色桌面上是撤销、铅笔和教练，数字键下标着每个数字还剩几个，当前选中 4",
        width: 1080,
        height: 1920,
      },
      caption: "一页练习：印好的数字是黑色，你写的是蓝色；界面为英文。",
      asOf: "v15.0",
    },
    showcases: [
      {
        src: "/assets/paper-sudoku-coach-zh.webp",
        alt: "10 月 21 日星期三的 6×6 每日一页：教练把右上宫涂成淡红色，圈出一格，并在两个 3 下面画线；棋盘下方写着“看看右上宫，隐性唯一”，说明 3 为什么只能放在这一格，下面是“看答案”",
        width: 540,
        height: 1200,
        title: "提示一步一步来",
        body: "教练用红笔写在棋盘下方：先写看哪里，再写为什么，你要了才给答案。",
        asOf: "v15.0",
      },
      {
        src: "/assets/paper-sudoku-notebook-zh.webp",
        alt: "数独本首页：大字的今天 21 日，旁边是这一页，写着“接着做今天这一页”和“写了 9 格，还剩 17 格”；下面依次是接着做、练习、抄一页题目，再往下是 2026 年 10 月的日历，已完成 18 页，每个做完的日子显示那一页的点",
        width: 540,
        height: 1200,
        title: "做完的每一页都留下印记",
        body: "一页做完，最后写的那个数字，它的几处格子变成圆点，日历里也留着。平日 6×6，周末 9×9。",
        asOf: "v15.0",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "今天这一页之外",
        items: [
          {
            title: "越做越难的练习",
            body: "每页都要用上正在学的那一招才解得开。自己找得到，又不看答案做完三页，就换更难的。",
          },
          { title: "书上的题", body: "把题输进来，应用会检查、评级，教练照常帮忙。" },
          { title: "回看一页", body: "按顺序重看每个数字，以及当时用的技巧和教练帮过的地方。" },
          { title: "自己留一份", body: "整本可以存成一个文件，也能加进另一台手机的本子里。加入时不会删掉任何一页。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "需要什么设备？",
            body: "Android {min:android} 或更高版本的手机、平板或折叠屏。宽屏上，数独本和打开的那一页并排显示。",
            asOf: "v15.0",
          },
          {
            title: "在哪里下载？",
            body: "上架 Google Play 之前，版本都是侧载版，即在 Play 之外手动安装、用于测试的版本。",
          },
          {
            title: "能用 TalkBack 和键盘吗？",
            body: "能。开启 TalkBack 时，每一格都可以在格子上直接写入或擦除，数字键紧跟在棋盘之后；实体键盘也可以输入数字。",
            asOf: "v15.0",
          },
        ],
      },
    ],
  },
});
