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
      "A small harbour game: every day the tide brings three things. Put one on the roof, the beach or the pier, see who comes and what happens, and fill an album of 156 scenes.",
    eyebrow: "Small harbour game",
    headline: "Put something down and see who comes.",
    lead: "Every day the tide brings three things. Put one somewhere in the harbour, and see who comes and what happens.",
    summary: "A small harbour game with 156 short scenes to find.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/world-machine/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/world-machine",
    },
    releaseHighlights: {
      version: "v3.2.0",
      written: "2026-12-27",
      items: [
        "Scenes now add up: a hundred of the 156 belong to 25 stories, and what comes of a story stays in your harbour.",
        "The year ends with everyone in one picture, and a full album has an ending of its own.",
        "The view moves in on a scene as it plays, and any page can be saved as a moving picture.",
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
        alt: "The harbour on day 12 of an autumn: a pub, a tall house with a green door standing on its roof, a bakery, a red and white lighthouse with two gulls, and neighbours along the quay. A rug and a snowman are afloat, and a goat is held over the pub door.",
        width: 2880,
        height: 1800,
      },
      caption: "A goat, about to go to the pub door.",
      asOf: "v3.2.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-scene-en.webp",
        alt: "A snowy quay, seen close. The baker plays a piano at the end of the pier, an old man with a stick and a woman in purple stand listening, and his bubble says: I’ve heard harder pieces.",
        width: 2880,
        height: 1800,
        asOf: "v3.2.0",
        // One scene in the app's own window (scripts/captures/world-machine.sh).
        video: { mp4: "/assets/world-machine-scene-en.mp4" },
        title: "Then something happens",
        body: "Most scenes are over in ten to twenty seconds, acted with hardly a word. This one took a piano, and a baker who knows one tune.",
      },
      {
        src: "/assets/world-machine-album-en.webp",
        alt: "The album at 93 of 156 pages: small framed photographs such as Where is the ladder and A new friend, each with a line under it, and between them brown shapes marked Not seen yet, each with a hint.",
        width: 2880,
        height: 1800,
        asOf: "v3.2.0",
        title: "Every scene is a page",
        body: "A page you have not seen shows the shape of what it takes, and a hint. Any page you have can be played again, or saved as a picture or a GIF.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "A small place with room for surprises",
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
            body: "Each has its own look and brings things of its own. After the fourth, everyone stands together for a picture.",
          },
          {
            title: "What happens, stays",
            body: "Stories run over several days and leave something behind: a table outside the bakery, a second gull.",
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
            title: "Will my old harbour open?",
            body: "Only one made in this version. Older harbours and Worlds open in the release that made them, and updating leaves their files on your computer.",
            link: {
              label: "All releases",
              href: "https://github.com/hxddh/world-machine/releases",
            },
            asOf: "v3.2.0",
          },
          {
            title: "Does it ever end?",
            body: "Yes. When the album is full, nobody goes home that night, and you take the last picture. After it you can stay on, or start over.",
            asOf: "v3.2.0",
          },
          {
            title: "Does time pass while I am away?",
            body: "No. A day ends when you press Next day, and the harbour waits as you left it.",
            asOf: "v3.2.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "World Machine",
    description:
      "海港小游戏：潮水每天送来三样东西，挑一样放到屋顶、沙滩或码头，看谁会来、会发生什么，慢慢攒满 156 页的画册。",
    eyebrow: "海港小游戏",
    headline: "放下一样东西，看看谁会来",
    lead: "潮水每天送来三样东西。挑一样放在港口的某个地方，看看谁会来，会发生什么。",
    summary: "海港小游戏：放下潮水送来的东西，找齐 156 段小故事。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/world-machine/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/world-machine",
    },
    releaseHighlights: {
      version: "v3.2.0",
      items: [
        "小故事连起来了：156 段里有 100 段分属 25 个长故事，每个故事都会在港口留下点什么。",
        "过完一年，大家站在一起拍张合影；画册攒满，另有一个结局。",
        "演的时候镜头会推近，画册里的每一页都能存成会动的图片。",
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
        alt: "秋天第 12 天的港口：酒馆、屋顶立着一扇绿门的高楼、面包房和停着两只海鸥的红白灯塔，邻居们站在岸边。水上漂着地毯和雪人，山羊正悬在酒馆门口。",
        width: 2880,
        height: 1800,
      },
      caption: "山羊，正要放到酒馆门口。",
      asOf: "v3.2.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-scene-zh.webp",
        alt: "镜头推近的雪天码头：面包师在码头尽头弹钢琴，拄着拐杖的老人和穿紫衣的女人站在旁边听，老人说：“我听过更难的。”",
        width: 2880,
        height: 1800,
        asOf: "v3.2.0",
        // One scene in the app's own window (scripts/captures/world-machine.sh).
        video: { mp4: "/assets/world-machine-scene-zh.mp4" },
        title: "然后，就有事发生",
        body: "大多十几秒就演完，几乎不说话。这一段放了一架钢琴，面包师只会一首曲子。",
      },
      {
        src: "/assets/world-machine-album-zh.webp",
        alt: "画册攒到 156 页中的 93 页：一格格带白边的照片，有“梯子呢”“新朋友”等，下面各有一句话；中间夹着棕色剪影，写着“还没见过”和一点提示。",
        width: 2880,
        height: 1800,
        asOf: "v3.2.0",
        title: "每一段，都是一页",
        body: "没见过的那页，只露出剪影和一点风声。见过的随时能再看一遍，也能存成图片或动图。",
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
            body: "每一季样子不同，送来的东西也不同；过完四季，大家一起拍张合影。",
          },
          {
            title: "发生过的，会留下",
            body: "有的故事要演好几天，演完会留下点什么：面包房外的小桌，或第二只海鸥。",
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
            title: "以前的港口还能打开吗？",
            body: "只能打开这一版建的。更早的港口和世界，要用当初建它的版本打开；更新后，旧文件仍留在你的电脑上。",
            link: {
              label: "所有版本",
              href: "https://github.com/hxddh/world-machine/releases",
            },
            asOf: "v3.2.0",
          },
          {
            title: "会玩到头吗？",
            body: "会。画册攒满的那晚，谁也不回家，由你拍下最后一张。之后可以接着住下去，也可以重新开始。",
            asOf: "v3.2.0",
          },
          {
            title: "我不在时，时间会走吗？",
            body: "不会。你点“第二天”，这一天才结束；在那之前，港口一直是你离开时的样子。",
            asOf: "v3.2.0",
          },
        ],
      },
    ],
  },
});
