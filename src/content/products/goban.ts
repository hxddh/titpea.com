import { defineProduct } from "../schema";

export default defineProduct({
  slug: "goban",
  line: "games",
  type: "game",
  platforms: [{ id: "macos", intel: false }, { id: "windows" }],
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
    description:
      "Gomoku on your desktop, against the computer or a friend: freestyle, swap2 or Renju, with a review of your mistakes and puzzles to practise.",
    eyebrow: "Desktop Gomoku game",
    headline: "Play Gomoku, then review your mistakes.",
    lead: "Five in a row on a 15×15 board, against the computer or a friend. Games stay on your computer.",
    summary: "Gomoku under three rule sets, with reviews.",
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
      version: "v17.7.0",
      written: "2027-01-01",
      items: [
        "Normal, Hard and Extreme remember how they lost: when the same position comes up, they play another move, about as good.",
        "The notebook look is drawn anew: blue pencil triangles against red-brown circles, and one stroke through the winning five.",
        "A review gives the same answer however busy the computer is, and your last 60 open at once.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Goban",
      asOf: "v17.7.0",
      image: {
        src: "/assets/goban-game-board-en.webp",
        alt: "Goban’s maple board on a dark desk at the end of a 29-move game: Black’s five down the e file, each with a red dot, the two players at the top left with Black marked Won, and three plain icons at the top right",
        width: 2446,
        height: 1536,
      },
    },
    showcases: [
      {
        src: "/assets/goban-review-en.webp",
        alt: "Goban reviewing a finished game, at Black’s move 17: written on the desk beside the board, Gave up the initiative and why, the score curve with both of Black’s mistakes marked, and Replay from move 17",
        width: 2446,
        height: 1536,
        asOf: "v17.7.0",
        // Recorded from the app's own review (scripts/record-board-demos.mjs).
        video: { mp4: "/assets/goban-review-en.mp4", webm: "/assets/goban-review-en.webm" },
        title: "The review stays on the board",
        body: "Beside it you read why each mistake cost you and see it on the score curve, and you can replay from there.",
      },
      {
        src: "/assets/goban-notebook-en.webp",
        alt: "Goban’s notebook look at the same finished game: blue pencil triangles against red-brown circles on a sheet of squared paper, one pencil stroke through the winning five",
        width: 2446,
        height: 1536,
        asOf: "v17.7.0",
        title: "Or play it in a notebook",
        body: "The other look is squared paper: Black draws blue triangles, White red circles, and a win is struck through in pencil.",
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
            body: "176 built-in puzzles, including multi-move VCF wins, Fork and 20 Renju Forbidden puzzles, plus new ones made from your own mistakes.",
          },
          {
            title: "Try lines and keep games",
            body: "Try other moves while you review and see at once who is ahead. Every finished game is kept, and exports to SGF.",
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
            body: "A Mac with Apple silicon, or a 64-bit Windows PC. On Windows it needs the WebView2 runtime, which Windows 10 and 11 usually include.",
          },
          {
            title: "What happens when I import an SGF game record?",
            body: "It opens at the last move, and the timeline under the board steps through it.",
            steps: [
              "If the game is unfinished, press “Continue” to play on, against the computer too.",
              "“Import game…” and “Paste” are at the bottom of “Games” in the ⋯ menu; you can also drag a .sgf file onto the window.",
              "“Export” is at the top right of the review.",
            ],
          },
          {
            title: "How strong is the computer?",
            body: "All five levels use one engine. In freestyle, Normal, Hard and Extreme judge positions with a network trained on self-play; Hard and Extreme also look for wins built from threes as well as fours.",
            steps: [
              "Even, the default, stays a little ahead of you: it goes up a level when you win and down half a level when you lose, faster if you keep losing.",
              "Beginner blocks your fours but often misses open threes.",
              "Normal thinks for 0.4 seconds a move; Hard for up to about 2 seconds.",
              "Extreme uses the full 2.5 seconds and searches wider than Hard. All but Beginner avoid losing the same game twice.",
              "Under Renju, its search leaves out the points where Black may not play.",
            ],
            asOf: "v17.7.0",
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
    summary: "三种规则的五子棋，想复盘时随时复盘。",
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
      version: "v17.7.0",
      items: [
        "普通、困难、极限会记得自己是怎么输的：再走到那个局面，就换一手差不多好的。",
        "练习本外观重新画过：蓝铅笔的三角对红褐色的圆圈，赢了，一道线划过五颗子。",
        "复盘不再受电脑忙不忙影响，同一局每次结论都一样；最近 60 局再打开不用等。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Goban",
      asOf: "v17.7.0",
      image: {
        src: "/assets/goban-game-board-zh.webp",
        alt: "Goban 的枫木棋盘放在深色桌面上，一局 29 手的棋刚下完：黑棋在 E 列连成五子，每颗上一粒红点；左上是双方，黑棋旁写着胜，右上是三个图标",
        width: 2446,
        height: 1536,
      },
    },
    showcases: [
      {
        src: "/assets/goban-review-zh.webp",
        alt: "Goban 在棋盘上复盘一局：停在黑棋第 17 手。右边桌面上写着这一手丢了主动权和原因，局势曲线上标出两处失着，下面有“从第 17 手重下”和“推演”",
        width: 2446,
        height: 1536,
        asOf: "v17.7.0",
        video: { mp4: "/assets/goban-review-zh.mp4", webm: "/assets/goban-review-zh.webm" },
        title: "就在棋盘上复盘",
        body: "棋盘旁边写清每个失着错在哪里，在局势曲线上标出来，还能从那一手重下。",
      },
      {
        src: "/assets/goban-notebook-zh.webp",
        alt: "Goban 练习本外观下的同一局：方格纸上，蓝铅笔画的三角对红褐色的圆圈，一道铅笔线划过连成的五颗",
        width: 2446,
        height: 1536,
        asOf: "v17.7.0",
        title: "也可以在练习本上下",
        body: "另一套外观是方格纸：黑方画蓝三角，白方画红圆圈，赢了就一笔划过五颗。",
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
            body: "内置 176 道题，包括连杀走完的 VCF、做杀和 20 道连珠禁手题，还会把你下错的棋变成新题。",
          },
          {
            title: "盘上试下与对局库",
            body: "复盘时可以在盘上试着走，马上看到评价，导出 SGF 时试过的变化也在。下完的棋都留着，连同战绩。",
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
            body: "Apple 芯片的 Mac，或 64 位的 Windows 电脑。Windows 需要 WebView2 运行时，Win10 / 11 一般已预装。",
          },
          {
            title: "导入 SGF 棋谱之后会怎样？",
            body: "棋谱停在最后一手，用棋盘下面的时间线逐手查看。",
            steps: [
              "棋局还没结束时，点“续下”接着下，也可以让电脑接着走。",
              "“导入棋谱”和“粘贴”在 ⋯ 菜单“对局”的底部；也可以把 .sgf 文件拖进窗口。",
              "导出在复盘时的右上角。",
            ],
          },
          {
            title: "电脑有多强？",
            body: "五档用同一个引擎。自由式下，普通、困难和极限用自对弈训练出的网络判断局面；困难和极限除了连续冲四，也会找带活三的连杀。",
            steps: [
              "默认的“相当”总比你强一点：你赢一局它升一级，输一局退半级，连着输就退得更快。",
              "入门会挡住你的冲四，但常漏掉活三。",
              "普通每手算 0.4 秒；困难至多约 2 秒。",
              "极限把 2.5 秒用满，搜索比困难更宽。除了入门，都不会照同一份谱再输一次。",
              "连珠规则下，它的搜索不考虑黑棋的禁手点。",
            ],
            asOf: "v17.7.0",
          },
        ],
      },
    ],
  },
});
