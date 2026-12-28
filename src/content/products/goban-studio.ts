import { defineProduct } from "../schema";

// Goban Studio, the Go app (围棋 · 바둑 · 囲碁), a separate app from Goban, the
// Gomoku game. Facts: the repo's README, .github/release-notes/v7.0.0.md
// to v28.0.0.md and docs/strength.md, rechecked at v28.0.0; macOS 13 from the
// README's download table. Pictures were captured at v27.0.0;
// v28.0.0 draws the same screens. The
// brand is not translated (docs/feasibility-zh.md §10). Pictures: the app's
// own interface rendered by its UI test harness (scripts/ui-test.mjs) at 2x,
// with four analysed sample games seeded as its practice-focus test does. The
// hero is a game taken over from a classic, Black to move, before any engine
// output; the showcases are that classic from the Library, whose KataGo scores
// ship with the app, and a whole-board question. The browser harness has no
// KataGo, so a review of one's own game is not shown.
export default defineProduct({
  slug: "goban-studio",
  line: "games",
  type: "game",
  platforms: [
    { id: "macos", min: "13", intel: "v23.0.0" },
    { id: "windows", min: "10" },
  ],
  license: "MIT",
  firstOpen: { macos: "once", macosFrom: "15", windows: true },
  repo: "hxddh/goban-studio",
  icon: "/assets/icons/goban-studio.webp",
  og: "/assets/og-goban-studio.png",
  schema: {
    category: "GameApplication",
  },
  sectionIndex: false,
  en: {
    title: "Goban Studio",
    description:
      "An offline Go app: lessons and problems, a KataGo opponent at your level, and a review of every game.",
    eyebrow: "Desktop Go game",
    headline: "Learn Go, play KataGo, and review every game.",
    lead: "Lessons start from the first stone, and the KataGo engine plays at the rank you choose, all on your computer.",
    summary: "Go lessons and problems, with KataGo to play and review your games, all offline.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/goban-studio/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/goban-studio",
    },
    releaseHighlights: {
      version: "v28.0.0",
      written: "2026-12-27",
      items: [
        "On 9×9 and 13×13, a teaching game stops only for blunders of 12 points or more, and leaves the rest to the review.",
        "The app offers to count only once the borders are closed and the count agrees with KataGo’s estimate.",
        "On a small board, a hint names an area only when its point is in it.",
      ],
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "No account or telemetry; it goes online only when you ask, for updates or for a neural network the download came without.",
      stays: "Games, progress, level and settings in the app’s storage on this computer.",
    },
    visual: {
      kind: "screenshot",
      label: "Goban Studio",
      image: {
        src: "/assets/goban-studio-quiet-en.webp",
        alt: "A game against KataGo in Goban Studio: a 19×19 board half full of stones, and beside it only the two players, You in large type and KataGo in small, their captures and clocks, and four words: Pass, Undo, Hint and More.",
        width: 2880,
        height: 1800,
      },
      caption: "A game against KataGo, taken over from a classic.",
      asOf: "v28.0.0",
    },
    showcases: [
      {
        src: "/assets/goban-studio-game-en.webp",
        alt: "The Ear-Reddening Game of 1846 open in Goban Studio: the 19×19 board at move 60, and beside it a note on the game, three moments to study at moves 60, 127 and 191, the whole game as one line with Black ahead by about 1, and Play from here.",
        width: 2880,
        height: 1800,
        asOf: "v28.0.0",
        title: "Classics, scored move by move",
        body: "20 famous games, each with KataGo’s score after every move and the moments worth studying. Take over from any position.",
      },
      {
        src: "/assets/goban-studio-whole-en.webp",
        alt: "A whole-board question in Goban Studio, answered: Black to play, which of four lettered points is the biggest. K14 is marked best, the other three about 4.5 to 5 points less, with the line that follows it on the board.",
        width: 2880,
        height: 1800,
        asOf: "v28.0.0",
        title: "Which point is the biggest?",
        body: "384 whole-board questions, each kept because two KataGo networks agree on the answer. For reading there are 543 more problems, every answer proved by the app’s solver.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "Lessons, practice and review",
        items: [
          {
            title: "Mistakes marked by KataGo",
            body: "Up to three key moves a game, each saying what went wrong and why, for you to play again. The rest are marked along the game.",
          },
          {
            title: "This week’s focus",
            body: "One or two themes drawn from your games and problems, with the reason for each.",
          },
          {
            title: "Teaching games",
            body: "A game stops at a blunder, with the reason when KataGo is sure and a better line. Smaller losses, under 12 points on 9×9 and 13×13, wait for the review.",
          },
          { title: "Lessons", body: "23 units and 104 lessons, from beginner to about 1 dan." },
          {
            title: "Boards, rules and handicaps",
            body: "9×9, 13×13 or 19×19; Japanese, Chinese or Korean rules; up to nine handicap stones (five on 9×9), with a handicap suggested from your level.",
          },
          {
            title: "Openings and classics",
            body: "An offline opening book that includes the Chinese opening, and 20 classic games scored move by move, with their key moments.",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "FAQ",
        items: [
          {
            title: "Can it sit beside Goban, the Gomoku app?",
            body: "Yes. Goban Studio is a separate app with its own name, so the two install and update independently.",
            asOf: "v28.0.0",
          },
          {
            title: "Which computers does it run on?",
            body: "A Mac with Apple silicon and macOS {min:macos} or later, or a 64-bit PC with Windows {min:windows} or later.",
            steps: [
              "Windows needs WebView2, which the supported versions of Windows usually include.",
              "Windows on ARM runs the x64 build under emulation; analysis is slower there.",
              "On macOS 14 or earlier, open it the first time by right-clicking the app and choosing “Open”.",
            ],
            asOf: "v28.0.0",
          },
          {
            title: "How strong is the computer?",
            body: "From about 30 kyu to about 8 dan; the app picks the KataGo setting closest to your rank.",
            steps: [
              "The strongest thinks for about two and a half seconds a move, so it is stronger on a faster computer.",
              "The ranks are approximate: they are calibrated against a model, not against people.",
              "Settings → Engine shows which KataGo build runs, how fast, and its networks.",
            ],
            asOf: "v28.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Goban Studio",
    description: "离线围棋应用：课程和题目，按你的水平对弈的 KataGo，以及每一局的复盘。",
    eyebrow: "桌面围棋",
    headline: "学围棋，和 KataGo 下，每局都复盘",
    lead: "课程从第一颗子教起；KataGo 围棋引擎按你选的段位陪你下，全在你的电脑上。",
    summary: "围棋课程和题目，再加上陪你对弈、帮你复盘的 KataGo，全部离线。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/goban-studio/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/goban-studio",
    },
    releaseHighlights: {
      version: "v28.0.0",
      items: [
        "9 路和 13 路的教学棋，只在损失 12 目以上时才叫停，其余留到复盘。",
        "边界围好了，数出来又和 KataGo 估计的相符，才会问要不要数子。",
        "小棋盘上的提示只说那一点所在的地方，说不准就不提。",
      ],
    },
    privacy: {
      network: "onRequest",
      networkNote: "不要账号，没有遥测；只在你要求时联网：检查更新，或补下安装包里没带的神经网络。",
      stays: "对局、进度、棋力和设置都存在这台电脑上应用自己的存储里。",
    },
    visual: {
      kind: "screenshot",
      label: "Goban Studio",
      image: {
        src: "/assets/goban-studio-quiet-zh.webp",
        alt: "在 Goban Studio 里和 KataGo 对局：19 路棋盘上已经下了一半的棋，旁边只有双方的名字（“你”字大，KataGo 字小）、提子数和用时，以及停一手、悔棋、提示、更多四个词。",
        width: 2880,
        height: 1800,
      },
      caption: "接着一局名局，和 KataGo 下完它。",
      asOf: "v28.0.0",
    },
    showcases: [
      {
        src: "/assets/goban-studio-game-zh.webp",
        alt: "Goban Studio 打开 1846 年的耳赤之局：19 路棋盘停在第 60 手。旁边是这局棋的说明和第 60、127、191 手三个看点。下面是整盘棋的一条线，写着黑领先约 1 目，还有“从这里继续下”。",
        width: 2880,
        height: 1800,
        asOf: "v28.0.0",
        title: "名局，每一手都有目差",
        body: "20 局名局，每一手都带 KataGo 的目差，并标出值得研究的时刻；从任何一手都能接着下。",
      },
      {
        src: "/assets/goban-studio-whole-zh.webp",
        alt: "Goban Studio 的一道全局题，已经答完：黑先，四个标了字母的点哪一处最大。K14 最好，另外三处少约 4.5 到 5 目；棋盘上摆出它之后的变化。",
        width: 2880,
        height: 1800,
        asOf: "v28.0.0",
        title: "全局题，找出最大的一处",
        body: "384 道全局题，只收两个 KataGo 网络答案一致的。练计算另有 543 道题，答案都由应用的求解器证明过。",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "课程、练习和复盘",
        items: [
          {
            title: "KataGo 标出失着",
            body: "每局最多挑三个关键手，写明错在哪里、为什么，让你从那里再下一次。其余的缓手和失误也标在棋局上。",
          },
          { title: "本周重点", body: "从你的对局和做题里挑出一两个主题，并说明为什么挑它。" },
          {
            title: "教学棋",
            body: "下出大错时会停下来，有把握就说明原因，还能摆出更好的下法。小失误留到复盘；9 路和 13 路上，损失不到 12 目的都留到复盘。",
          },
          { title: "课程", body: "23 个单元、104 课，从入门到约 1 段。" },
          {
            title: "棋盘、规则和让子",
            body: "9 路、13 路或 19 路；日本、中国或韩国规则；最多让九子（9 路五子），让子数按你的棋力建议。",
          },
          { title: "布局库和名局", body: "离线布局库收录了中国流；另有 20 局名局，每一手都有目差，并标出关键时刻。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "能和五子棋应用 Goban 一起装吗？",
            body: "能。Goban Studio 是另一个应用，有自己的名字，两个应用各自安装、各自更新。",
            asOf: "v28.0.0",
          },
          {
            title: "能在哪些电脑上运行？",
            body: "Apple 芯片的 Mac，macOS {min:macos} 或更高版本；或 64 位的 Windows {min:windows} 及以上。",
            steps: [
              "Windows 需要 WebView2，支持的 Windows 版本一般已预装。",
              "Windows on ARM 靠系统的 x64 模拟运行 x64 版，分析会慢一些。",
              "macOS 14 及更早版本第一次打开时，右键点应用，选“打开”。",
            ],
            asOf: "v28.0.0",
          },
          {
            title: "电脑有多强？",
            body: "约 30 级到约 8 段；应用会选最接近你所选段位的 KataGo 设置。",
            steps: [
              "最强的一档每手想约两秒半，电脑越快就越强。",
              "段位是近似值：对照模型校准，而不是对照真人。",
              "“设置 → 引擎”会显示正在用哪个 KataGo 版本、速度多快、装了哪些神经网络。",
            ],
            asOf: "v28.0.0",
          },
        ],
      },
    ],
  },
});
