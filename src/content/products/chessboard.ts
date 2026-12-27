import { defineProduct } from "../schema";

// The demo puzzle: Lichess puzzle GJsTC (lichess.org/training/GJsTC, CC0),
// one of the 40,000 Chessboard ships, row "GJsTC" in src/web/js/lichess/band-0600.js
// (line 18 at hxddh/chessboard v25.0.0, unchanged since v10.0.0; rated 600, themes
// "sacrifice m2"). The FEN is the
// puzzle position (puzzle-db.js decodeRow; Black to move, so the app turns the
// board). Checked with python-chess: no mate in one, Qxf2+ is Black's only mate
// in two, Bxf2 is White's only legal reply, and Rxf2# is the only mate after it.
// (The earlier demo, 6kxUl, left the shipped set with the 8.4 puzzle refresh.)
// Pictures and the review recording were captured at the release in `asOf` by
// scripts/capture-board-screenshots.mjs and scripts/record-board-demos.mjs.
const puzzle = {
  fen: "5rk1/1p5p/3p2pb/P2P1r2/4pq2/R3B2Q/1P3P2/4RKN1 b - - 4 27",
  line: [
    { from: "f4", to: "f2", san: "Qxf2+" },
    { from: "e3", to: "f2", san: "Bxf2" },
    { from: "f5", to: "f2", san: "Rxf2#" },
  ],
};

export default defineProduct({
  slug: "chessboard",
  line: "games",
  type: "game",
  platforms: [{ id: "macos", min: "13.3", intel: false }, { id: "windows" }],
  license: "GPL-3.0-or-later",
  firstOpen: { macos: "once" },
  repo: "hxddh/chessboard",
  featured: { order: 2, frame: "board" },
  icon: "/assets/icons/chessboard.webp",
  og: "/assets/og-chessboard.png",
  schema: {
    category: "GameApplication",
  },
  sectionIndex: true,
  en: {
    title: "Chessboard",
    description:
      "A desktop chess app with Stockfish 19 and Maia opponents, lessons, 40,000 puzzles, and a searchable game library.",
    eyebrow: "Desktop chess",
    headline: "Play chess, and Stockfish marks your mistakes.",
    lead: "The Stockfish engine reviews each game on your computer, and the moves you got wrong come back to practise. Lessons and 40,000 puzzles cover the rest.",
    summary: "Play the computer or a friend, get a Stockfish review of each game, and practise your mistakes.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/chessboard/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/chessboard",
    },
    releaseHighlights: {
      version: "v38.0.0",
      written: "2026-12-27",
      items: [
        "Ratings now use Lichess’s scale, for you, your opponents and your history. The numbers change; your level has not.",
        "When mistakes cost about the same, the review first explains the move a slightly stronger player would find.",
        "The first lesson starts with moving a piece, and the first 11 are rewritten to less than half their length.",
      ],
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "Goes online only after you allow sync: syncing sends only your user name, and the desktop app then checks GitHub for a new version at most once a week, without downloading it.",
      stays: "Games, puzzles, lessons and progress stay on this computer.",
    },
    visual: {
      kind: "screenshot",
      label: "Chessboard",
      image: {
        src: "/assets/chessboard-game-board-en.webp",
        alt: "Chessboard in light appearance with the wood board: the rail with Today, Play, Train, Me and Settings, a game in the Italian Game at move 17, White’s queen giving check on e7, the opening’s name and the move list beside the board, and Hint, Undo, Offer draw and Resign below",
        width: 2446,
        height: 1536,
      },
      asOf: "v38.0.0",
    },
    showcases: [
      {
        src: "/assets/chessboard-review-en.webp",
        alt: "Chessboard after a Stockfish review of a 17-move game: a one-line summary of the turning point, six key moments one by one with the win chance before and after, then the full report with each side's accuracy",
        width: 2446,
        height: 1536,
        asOf: "v38.0.0",
        // Recorded from the app's own review (scripts/record-board-demos.mjs).
        video: { mp4: "/assets/chessboard-review-en.mp4", webm: "/assets/chessboard-review-en.webm" },
        title: "The review starts with key moments",
        body: "One pass over the game gives a one-line summary, the win-chance curve, and moments you can try again.",
      },
    ],
    sections: [
      {
        kind: "demo",
        id: "try",
        nav: "Puzzle",
        title: "Solve one here",
        body: "Tap a piece, then the square to move it to, or use the arrow keys and Enter.",
        caption: "A position from Chessboard’s built-in Lichess puzzle set (puzzle GJsTC).",
        demo: {
          kind: "chessPuzzle",
          ...puzzle,
          label: "Puzzle board",
          prompt: "Black to move. Mate in two.",
          good: "Right.",
          reply: "Right. White plays {move}. Your move.",
          wrong: "Not this one. Try again.",
          solved: "Checkmate. The app has 40,000 more, rated 600–2799.",
          reset: "Reset",
          selected: "{piece} on {square} selected",
          square: "{square}, {piece}",
          piece: "{color} {piece}",
          colors: { w: "white", b: "black" },
          pieces: { k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" },
        },
      },
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Practice from your own games",
        items: [
          {
            title: "Your mistakes come back",
            body: "Each review keeps one mistake to practise again, after 1, 4 and 14 days; three right in a row retire it.",
          },
          {
            title: "Opponents that play like people",
            body: "Every level but the strongest uses Maia, a neural network that learned from people’s games and plays to the rating you pick.",
          },
          {
            title: "Endgames and classics",
            body: "Play out 90 endgames against full-strength Stockfish, or guess the moves of 40 master games.",
          },
          {
            title: "Your opening book",
            body: "Keep up to 5,000 lines a side, or build it from the built-in openings.",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        nav: "FAQ",
        label: "FAQ",
        items: [
          {
            title: "Can I play online?",
            body: "No. There is no online matchmaking: you play the engine or a friend on the same screen. Optional sync, off until you allow the network in Settings › Data, imports your Lichess or Chess.com games into the library.",
            asOf: "v38.0.0",
          },
          {
            title: "What can I do with a PGN game file?",
            body: "Double-click it to open the game; on Windows, run the bundled register-pgn.cmd once first.",
            steps: [
              "To review one, choose “Review a game” from the ⋯ menu on Today, then paste a PGN, open a file, or paste a Lichess game link.",
              "“Play on from here” continues the game from any move.",
              "To keep a whole PGN, use “Import to library” or “Paste PGN” on the Me page.",
              "The library holds 10,000 games and asks before an import would push older ones out.",
              "Chess.com has no single-game link to fetch, so copy the PGN from its “Share” menu.",
            ],
            asOf: "v38.0.0",
          },
          {
            title: "Does it track my progress?",
            body: "Yes. Games against the engine give you a game rating, kept apart from your puzzle rating.",
            steps: [
              "The game rating starts from your placement score.",
              "Today lists your last four games, each with the change it made.",
              "Today shows your streak and one number, “Your level”.",
              "The Me page has both ratings with their curves, a practice calendar, and your strengths and weaknesses.",
            ],
            asOf: "v38.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Chessboard",
    description: "桌面国际象棋：Stockfish 19 与 Maia 对手、课程、四万道谜题与可搜索的棋谱库。",
    eyebrow: "桌面国际象棋",
    headline: "下完一局，Stockfish 标出你的失着",
    lead: "Stockfish 引擎在你的电脑上复盘每一盘，走错的棋会回来让你再练。另有课程和四万道谜题。",
    summary: "和电脑或同屏的朋友下棋，每盘由 Stockfish 复盘，再把失着练回来。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/chessboard/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/chessboard",
    },
    releaseHighlights: {
      version: "v38.0.0",
      items: [
        "等级分换成 Lichess 的标准，你、对手和历史曲线一起换算；数字变了，你的水平没变。",
        "几处失着丢得差不多时，复盘先讲比你稍强的人就能走对的那一步。",
        "第一课一上来就走子；前 11 课重写过，字数不到原来的一半。",
      ],
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "要先在设置里允许联网同步才会联网：同步只发送用户名，桌面应用随后每周最多查一次 GitHub 上有没有新版本，只提示，不下载。",
      stays: "对局、谜题、课程与进度都留在这台电脑上。",
    },
    visual: {
      kind: "screenshot",
      label: "Chessboard",
      image: {
        src: "/assets/chessboard-game-board-zh.webp",
        alt: "Chessboard 浅色外观、木色棋盘：左侧是今天、下棋、训练、我的与设置，一局意大利开局下到第 17 回合，白后在 e7 将军；棋盘旁是开局名和着法，下方是提示、悔棋、提和与认输",
        width: 2446,
        height: 1536,
      },
      asOf: "v38.0.0",
    },
    showcases: [
      {
        src: "/assets/chessboard-review-zh.webp",
        alt: "Chessboard 用 Stockfish 复盘完一局 17 回合的棋：一句话说出转折点，逐个翻看六个关键时刻和前后的胜率，再展开写着双方精准度的完整报告",
        width: 2446,
        height: 1536,
        asOf: "v38.0.0",
        video: { mp4: "/assets/chessboard-review-zh.mp4", webm: "/assets/chessboard-review-zh.webm" },
        title: "复盘先看关键时刻",
        body: "引擎把整局过一遍，给出一句总结、胜率曲线，以及能再试一次的局面。",
      },
    ],
    sections: [
      {
        kind: "demo",
        id: "try",
        nav: "试一道",
        title: "在这里解一道",
        body: "先点棋子，再点要走到的格子；也可以用方向键和回车。",
        caption: "取自 Chessboard 内置的 Lichess 题库（谜题 GJsTC）。",
        demo: {
          kind: "chessPuzzle",
          ...puzzle,
          label: "谜题棋盘",
          prompt: "黑方走，两步杀。",
          good: "对了。",
          reply: "对了。白方走 {move}，轮到你。",
          wrong: "不是这步，再想想。",
          solved: "将死。应用里还有四万道，600–2799 分。",
          reset: "重来",
          selected: "已选中{square}的{piece}",
          square: "{square}，{piece}",
          piece: "{color}{piece}",
          colors: { w: "白", b: "黑" },
          pieces: { k: "王", q: "后", r: "车", b: "象", n: "马", p: "兵" },
        },
      },
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "从你自己的对局里练",
        items: [
          { title: "失着会再回来", body: "每次复盘收一道错题，隔 1 天、4 天、14 天再考；连着做对三次就算学会。" },
          {
            title: "下得像人的对手",
            body: "除了最强的一档，都用 Maia：一种从真人对局里学出来、按等级分走棋的神经网络。",
          },
          { title: "残局与名局", body: "90 个残局和满强度的 Stockfish 下到出结果；40 局名局可以猜着走。" },
          { title: "你的开局书", body: "每方最多 5,000 条线，也可以从内置开局生成。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        nav: "常见问题",
        label: "常见问题",
        items: [
          {
            title: "能在线对战吗？",
            body: "不能，没有在线匹配，对手是引擎或同屏的朋友。可选的同步要先在“设置 › 数据”里允许联网，能把你在 Lichess 或 Chess.com 的对局导入棋谱库。",
            asOf: "v38.0.0",
          },
          {
            title: "PGN 棋谱文件能做什么？",
            body: "双击就能打开这局棋；Windows 上要先运行一次随包的 register-pgn.cmd。",
            steps: [
              "要复盘，在今天页右上角的 ⋯ 里选“复盘一局”，再粘贴 PGN、打开文件，或粘贴 Lichess 对局链接。",
              "任意一手都能“从这里续下”。",
              "要把整份 PGN 收进棋谱库，用“我的”页的“导入到库”或“粘贴 PGN”。",
              "棋谱库最多收 1 万局；导入会挤掉旧对局时，会先问你。",
              "Chess.com 没有单局接口，要去它的“分享”里复制 PGN。",
            ],
            asOf: "v38.0.0",
          },
          {
            title: "能看到自己的进步吗？",
            body: "能。和引擎下的对局有自己的对局等级分，和谜题等级分分开记。",
            steps: [
              "对局等级分从定级的分数起算。",
              "今天页列出最近四盘，每盘写着涨跌多少。",
              "今天页有连续练习的天数，还有一个数“你的水平”。",
              "“我的”页有两个等级分和各自的曲线、练习日历，以及强项与弱项。",
            ],
            asOf: "v38.0.0",
          },
        ],
      },
    ],
  },
});
