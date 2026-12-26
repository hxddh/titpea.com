import { defineProduct } from "../schema";

// A new game since v3.0.0, under the old name. Facts: the repo's README, CHANGELOG,
// docs/INSTALL.md and docs/PRIVACY.md at that tag, and its scenes (worlds/harbour).
// Pictures and the recording: scripts/captures/world-machine.sh.

export default defineProduct({
  slug: "world-machine",
  line: "games",
  type: "game",
  platforms: [
    { id: "macos", min: "14", intel: "v2.0.0" },
    { id: "windows", min: "10" },
  ],
  license: "Apache-2.0",
  firstOpen: { macos: "once", windows: true },
  repo: "hxddh/world-machine",
  featured: {
    order: 1,
    wide: true,
    frame: "art",
    image: {
      en: {
        src: "/assets/world-machine-harbour.webp",
        width: 2880,
        height: 1620,
        caption: "Drawn by the game",
      },
      zh: { src: "/assets/world-machine-harbour.webp", width: 2880, height: 1620, caption: "游戏绘制" },
    },
  },
  icon: "/assets/icons/world-machine.webp",
  og: "/assets/og-world-machine.png",
  schema: {
    category: "GameApplication",
  },
  sectionIndex: true,
  en: {
    title: "World Machine",
    description:
      "A small harbour game: every day the tide brings three things. Put one on the roof, the beach or the pier, see who comes and what happens, and fill an album of 120 scenes.",
    eyebrow: "Small harbour game",
    headline: "Put something down and see who comes.",
    lead: "Every day the tide brings three things. Put one somewhere in the harbour, and see who comes and what happens.",
    summary: "A small harbour game with 120 short scenes to find.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/world-machine/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/world-machine",
    },
    releaseHighlights: {
      version: "v3.0.0",
      written: "2026-12-26",
      items: [
        "A new, smaller game under the same name: put down one of the three things the tide brings, and a short scene plays.",
        "An album keeps every scene as a page. There are 120 to find, and any page can be played again or saved as a picture.",
        "Old Worlds do not open in this version. v2.1.0 still opens those it made, and their files are left as they are.",
      ],
    },
    privacy: {
      network: "automatic",
      networkNote:
        "Each time it starts it asks `api.github.com` for the latest release. Nothing is downloaded by itself.",
      stays: "Your harbour is a file on your computer. No account, no telemetry, no AI, nothing uploaded.",
    },
    visual: {
      kind: "screenshot",
      label: "World Machine",
      image: {
        src: "/assets/world-machine-where-en.webp",
        alt: "The harbour on day 12 of an autumn: a pub, a tall house with a ladder on its roof, a bakery and a red and white lighthouse, neighbours along the quay, a soup pot and a giant egg afloat, and a message bottle held over the end of the pier.",
        width: 2880,
        height: 1800,
      },
      caption: "A message bottle, about to go to the end of the pier.",
      asOf: "v3.0.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-scene-en.webp",
        alt: "A postbox stands under the big orange tree. Emma has just posted a letter in one side, Evan is reading it on the other, and a bubble says: She writes: I’ll tell you when I see you.",
        width: 2880,
        height: 1800,
        asOf: "v3.0.0",
        // One scene in the app's own window (scripts/captures/world-machine.sh).
        video: { mp4: "/assets/world-machine-scene-en.mp4" },
        title: "Then something happens.",
        body: "Most scenes are over in ten to twenty seconds, acted with hardly a word. This one took a postbox.",
      },
      {
        src: "/assets/world-machine-album-en.webp",
        alt: "The album at 93 of 120 pages: small framed photographs such as Where is the ladder and The harbour ball, and between them grey shapes marked Not seen yet, with the things each one takes.",
        width: 2880,
        height: 1800,
        asOf: "v3.0.0",
        title: "Every scene is a page.",
        body: "A page you have not seen shows only the shape of what it takes. Any page you have can be played again, or saved as a picture.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "A small place with room for surprises.",
        items: [
          {
            title: "36 things, seven places",
            body: "A piano on the roof, a bathtub at the end of the pier. What already stands there counts too.",
          },
          {
            title: "Eight people and a gull",
            body: "Each babbles in a voice of their own. The gull has plans for your ladder.",
          },
          {
            title: "Four seasons",
            body: "Each has its own look and brings things of its own. After 28 days it ends with a picture.",
          },
          {
            title: "Drawn as you play",
            body: "Houses, people and weather are all drawn by the game itself, and so are the photographs.",
          },
          {
            title: "Mouse or keyboard",
            body: "Drag a thing to its place, or press `1` to `3`, the arrow keys and `Enter`. `A` opens the album.",
          },
          {
            title: "Three languages",
            body: "Every scene and page comes in English, Chinese and Japanese.",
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
            title: "Will my old Worlds open?",
            body: "Not in this version. Each World opens in the release that made it, and updating leaves the files where they are.",
            link: {
              label: "Get v2.1.0",
              href: "https://github.com/hxddh/world-machine/releases/tag/v2.1.0",
            },
            asOf: "v3.0.0",
          },
          {
            title: "Where did the letters and the town go?",
            body: "They belonged to the earlier game, which ended with v2.1.0. Its choices, chapters, World voice and free demo went with it.",
            asOf: "v3.0.0",
          },
          {
            title: "Does time pass while I am away?",
            body: "No. A day ends when you press Next day, and the harbour waits as you left it.",
            asOf: "v3.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "World Machine",
    description:
      "海港小游戏：潮水每天送来三样东西，挑一样放到屋顶、沙滩或码头，看谁会来、会发生什么，慢慢攒满 120 页的画册。",
    eyebrow: "海港小游戏",
    headline: "放下一样东西，看看谁会来",
    lead: "潮水每天送来三样东西。挑一样放在港口的某个地方，看看谁会来，会发生什么。",
    summary: "海港小游戏：放下潮水送来的东西，找齐 120 段小故事。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/world-machine/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/world-machine",
    },
    releaseHighlights: {
      version: "v3.0.0",
      items: [
        "换成了一个更小的新游戏，名字没变：从潮水送来的三样东西里挑一样放下，就会演一小段。",
        "演过的每一段都收进画册，一共 120 页；每一页都能再看一遍，也能存成图片。",
        "以前的世界在这一版里打不开。v2.1.0 仍能打开它自己建的世界，旧文件原样保留。",
      ],
    },
    privacy: {
      network: "automatic",
      networkNote: "每次启动向 `api.github.com` 查询一次最新版本，不会自己下载任何东西。",
      stays: "你的港口是电脑上的一个文件。没有账户，没有遥测，没有 AI，什么都不上传。",
    },
    visual: {
      kind: "screenshot",
      label: "World Machine",
      image: {
        src: "/assets/world-machine-where-zh.webp",
        alt: "秋天第 12 天的港口：酒馆、屋顶架着梯子的高楼、面包房和红白灯塔，邻居们站在岸边；水上漂着汤锅和大蛋，漂流瓶正悬在码头尽头。",
        width: 2880,
        height: 1800,
      },
      caption: "漂流瓶，正要放到码头尽头。",
      asOf: "v3.0.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-scene-zh.webp",
        alt: "橙色的大树下立着邮筒。艾玛刚从一边投进一封信，埃文就在另一边读，气泡里写着：她写：“见面再说。”",
        width: 2880,
        height: 1800,
        asOf: "v3.0.0",
        // One scene in the app's own window (scripts/captures/world-machine.sh).
        video: { mp4: "/assets/world-machine-scene-zh.mp4" },
        title: "然后，就有事发生",
        body: "大多十几秒就演完，几乎不说话。这一段，只放了一个邮筒。",
      },
      {
        src: "/assets/world-machine-album-zh.webp",
        alt: "画册攒到 120 页中的 93 页：一格格带白边的照片，有“梯子呢”“码头舞会”等；中间夹着灰色剪影，写着“还没见过”和要用到的东西。",
        width: 2880,
        height: 1800,
        asOf: "v3.0.0",
        title: "每一段，都是一页",
        body: "没见过的那页，只露出要用什么东西的剪影。见过的随时能再看一遍，也能存成图片。",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "地方不大，常有意外",
        items: [
          {
            title: "36 样东西，七个地方",
            body: "钢琴放上屋顶，浴缸摆到码头尽头。原来就在那儿的东西，也会掺和进来。",
          },
          {
            title: "八个人，一只海鸥",
            body: "每个人都有自己的嘟囔声。海鸥惦记着你的梯子。",
          },
          {
            title: "四个季节",
            body: "每一季样子不同，送来的东西也不同；过完 28 天，留下一张画。",
          },
          {
            title: "边玩边画",
            body: "房子、人和天气都由游戏现场画出来，画册里的照片也是。",
          },
          {
            title: "鼠标或键盘",
            body: "把东西拖过去，或者按 `1` 到 `3`、方向键和 `Enter`。按 `A` 打开画册。",
          },
          {
            title: "三种语言",
            body: "每一段、每一页都有中文、英文和日文。",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        nav: "常见问题",
        label: "常见问题",
        items: [
          {
            title: "以前的世界还能打开吗？",
            body: "这一版不能。每个世界要用当初建它的版本打开；更新不会动这些文件。",
            link: {
              label: "下载 v2.1.0",
              href: "https://github.com/hxddh/world-machine/releases/tag/v2.1.0",
            },
            asOf: "v3.0.0",
          },
          {
            title: "信件和小镇去哪了？",
            body: "那是之前的游戏，到 v2.1.0 为止；选择、章节、世界之声和免费试玩版也随它结束了。",
            asOf: "v3.0.0",
          },
          {
            title: "我不在时，时间会走吗？",
            body: "不会。你点“第二天”，这一天才结束；在那之前，港口一直是你离开时的样子。",
            asOf: "v3.0.0",
          },
        ],
      },
    ],
  },
});
