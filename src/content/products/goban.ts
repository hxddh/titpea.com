import { defineProduct } from "../schema";

export default defineProduct({
  slug: "goban",
  line: "games",
  type: "game",
  platforms: [{ id: "macos" }, { id: "windows" }],
  license: "MIT",
  firstOpen: { macos: "once" },
  repo: "hxddh/goban",
  icon: "/assets/icons/goban.webp",
  og: "/assets/og-goban.png",
  schema: {
    category: "GameApplication",
  },
  sectionIndex: false,
  en: {
    title: "Goban",
    description: "A desktop Gomoku board: freestyle, swap2, or Renju, with review and practice puzzles.",
    eyebrow: "Desktop Gomoku game",
    headline: "Play Gomoku, then review your mistakes.",
    lead: "Five in a row on a 15×15 board, against the computer or a friend. Games stay on your computer.",
    summary: "Gomoku under freestyle, swap2 or Renju rules, with a review whenever you want one.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/goban/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/goban",
    },
    privacy: {
      network: "none",
      networkNote: "No account, and it never goes online: there is no update check either.",
      stays: "Games, practice progress and settings in the app’s storage on this computer.",
    },
    releaseHighlights: {
      version: "v8.0.0",
      written: "2026-12-24",
      items: [
        "A new opponent, Even, gets a little stronger after you win and weaker after you lose; it tracks Black and White separately.",
        "The board, stones and table are redrawn, lit from one side, with no wood grain in the way.",
        "Press and hold to see a stone before you play it; drag off the board or press Esc to take it back.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Goban",
      asOf: "v8.0.0",
      image: {
        src: "/assets/goban-game-board-en.webp",
        alt: "Goban’s wood board on a dark table after a two-player game: Black’s five in a row, each stone ringed, Black’s seat marked Won in the top bar, and the timeline under the board",
        width: 2446,
        height: 1536,
      },
    },
    showcases: [
      {
        src: "/assets/goban-review-en.webp",
        alt: "Goban reviewing a finished game: the score curve under the board, and beside it the numbered mistakes, move 5 explained, and Replay from move 5",
        width: 2446,
        height: 1536,
        asOf: "v8.0.0",
        // Recorded from the app's own review (scripts/record-board-demos.mjs).
        video: { mp4: "/assets/goban-review-en.mp4", webm: "/assets/goban-review-en.webm" },
        title: "The review stays on the board.",
        body: "The timeline turns into a score curve, and the card beside it explains each mistake and lets you replay from that move.",
      },
      {
        src: "/assets/goban-notebook-en.webp",
        alt: "Goban notebook theme at the same finished game: pencil-shaded and open circles on squared paper, the winning five ringed, and Black’s seat marked Won",
        width: 2446,
        height: 1536,
        asOf: "v8.0.0",
        title: "Or play it in a notebook.",
        body: "One of four board themes draws the stones in pencil on squared paper; the game itself is the same.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "Rules, opponents and practice",
        items: [
          {
            title: "Three rule sets",
            body: "Freestyle, swap2 balanced openings, or Renju with Black forbidden moves.",
          },
          {
            title: "A computer at your level",
            body: "Even follows your results, game by game. Or choose Beginner, Normal, Hard or Extreme yourself.",
          },
          {
            title: "Practice puzzles",
            body: "176 built-in puzzles—including multi-move VCF wins, Fork and 20 Renju Forbidden puzzles—plus new ones made from your own mistakes.",
          },
          {
            title: "Try lines and keep games",
            body: "Test variations on the board during review with a live position reading, export your trial line into SGF, and revisit any finished game.",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "FAQ",
        items: [
          {
            title: "Which computers does it run on?",
            body: "macOS on Apple Silicon and Windows x64. There is no Intel Mac build. On Windows it needs the WebView2 runtime, which Windows 10 and 11 usually include.",
          },
          {
            title: "What happens when I import an SGF game record?",
            body: "It opens at the last move, and the timeline under the board steps through it.",
            steps: [
              "If the game is unfinished, press “Continue” to play on, against the computer too.",
              "“Import game…” and “Paste” are at the bottom of “Games” in the ⋯ menu; you can also drag a .sgf file onto the window.",
              "“Export” is on the review card.",
            ],
          },
          {
            title: "How strong is the computer?",
            body: "All five levels use one engine, whose pattern scores come from self-play. Hard and Extreme also look for wins built from threes as well as fours.",
            steps: [
              "Even, the default, is a little stronger after each win of yours and a little weaker after each loss.",
              "Beginner blocks your fours but often misses open threes.",
              "Normal thinks for 0.24 seconds a move; Hard for up to about 2 seconds.",
              "Extreme uses the full 2.5 seconds and searches wider than Hard.",
              "Under Renju, its search leaves out the points where Black may not play.",
            ],
            asOf: "v8.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Goban",
    description: "桌面五子棋：自由式、swap2 或连珠，需要时再复盘与做题。",
    eyebrow: "桌面五子棋",
    headline: "下完五子棋，复盘你的失着",
    lead: "在 15×15 的棋盘上连五，对手可以是电脑，也可以是朋友。对局都存在你自己的电脑上。",
    summary: "按自由式、swap2 或连珠规则下五子棋，想复盘时随时复盘。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/goban/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/goban",
    },
    privacy: {
      network: "none",
      networkNote: "不要账号，从不联网，也不检查更新。",
      stays: "对局、练习进度和设置都存在这台电脑上应用自己的存储里。",
    },
    releaseHighlights: {
      version: "v8.0.0",
      items: [
        "新对手“相当”跟着你的水平走：你赢了它强一点，输了它弱一点，执黑执白分开算。",
        "棋盘、棋子和桌面全部重画，光从一侧来，去掉了木纹。",
        "按住可以先看棋子落在哪里，拖出棋盘或按 Esc 就收回。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Goban",
      asOf: "v8.0.0",
      image: {
        src: "/assets/goban-game-board-zh.webp",
        alt: "深色桌面上的 Goban 木色棋盘，下完的一局双人对局：黑棋五连、每颗套一圈细环，顶栏黑方座位写着“胜”，棋盘下方是时间线",
        width: 2446,
        height: 1536,
      },
    },
    showcases: [
      {
        src: "/assets/goban-review-zh.webp",
        alt: "Goban 在棋盘上复盘一局：下方是评分曲线，旁边列出失着手数，解释第 5 手，并有“从第 5 手重下”和“推演”",
        width: 2446,
        height: 1536,
        asOf: "v8.0.0",
        video: { mp4: "/assets/goban-review-zh.mp4", webm: "/assets/goban-review-zh.webm" },
        title: "就在棋盘上复盘",
        body: "时间线变成评分曲线，旁边的卡片讲清每个失着，还能从那一手重下。",
      },
      {
        src: "/assets/goban-notebook-zh.webp",
        alt: "Goban 练习本棋盘上的同一局：格子纸上铅笔涂黑的圆和空心圆、五连套着细环，顶栏黑方座位写着“胜”",
        width: 2446,
        height: 1536,
        asOf: "v8.0.0",
        title: "也可以在练习本上下",
        body: "四套棋盘外观之一，在格子纸上用铅笔画棋子；棋局本身不变。",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "规则、对手和练习",
        items: [
          {
            title: "三套规则",
            body: "自由式、平衡开局的 swap2，或黑棋带禁手的连珠。",
          },
          { title: "跟你差不多的电脑", body: "“相当”跟着你的胜负调整强弱；也可以自己选入门、普通、困难或极限。" },
          {
            title: "做题练习",
            body: "内置 176 道题——含连杀走完的 VCF、做杀与 20 道连珠禁手题——还会把你下错的棋生成新题。",
          },
          {
            title: "盘上试下与对局库",
            body: "复盘时可直接在盘上试下并看即时判读，导出 SGF 时保留试下变着；所有下完的对局都连同战绩留档。",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "能在哪些电脑上运行？",
            body: "Apple Silicon 的 macOS 和 x64 的 Windows，目前没有 Intel Mac 构建。Windows 需要 WebView2 运行时，Win10 / 11 一般已预装。",
          },
          {
            title: "导入 SGF 棋谱之后会怎样？",
            body: "棋谱停在最后一手，用棋盘下方的时间线逐手查看。",
            steps: [
              "棋局还没结束时，点“续下”接着下，也可以让电脑接着走。",
              "“导入棋谱”和“粘贴”在 ⋯ 菜单“对局”的底部；也可以把 .sgf 文件拖进窗口。",
              "导出在复盘卡片上。",
            ],
          },
          {
            title: "电脑有多强？",
            body: "五档用同一个引擎，棋型分值从自对弈中拟合。困难和极限除了连续冲四，也会找带活三的连杀。",
            steps: [
              "默认的“相当”会随你的胜负变强或变弱一点。",
              "入门会挡住你的冲四，但常漏掉活三。",
              "普通每手算 0.24 秒；困难至多约 2 秒。",
              "极限把 2.5 秒用满，搜索比困难更宽。",
              "连珠规则下，它的搜索不考虑黑棋的禁手点。",
            ],
            asOf: "v8.0.0",
          },
        ],
      },
    ],
  },
});
