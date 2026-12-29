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
      "A small harbour game: every day the tide brings three things. Put one on the roof, the beach or the pier, watch one thing lead to another, and fill an album of 164 pages.",
    eyebrow: "Small harbour game",
    headline: "Put one thing down and see what it starts.",
    lead: "Every day the tide brings three things. Put one somewhere in the harbour, and one thing leads to another.",
    summary: "A small harbour where one thing leads to another.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/world-machine/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/world-machine",
    },
    releaseHighlights: {
      version: "v4.2.0",
      written: "2026-12-29",
      items: [
        "Faces: people are surprised, puzzled, cross or delighted, and their eyes follow what is in your hand.",
        "All 164 photographs are framed again, nearer to whoever they are about, and the album opens on the newest.",
        "A harbour from 4.1 does not open here. It is put aside, and a new one begins.",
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
        alt: "The harbour on day 26, in autumn: a pub, a tall red house, a bakery and a red and white lighthouse with a gull on top. A cake with candles is held over the end of the pier, and Mia, in pink, has turned to it with one eyebrow up; Sofia sits in a bathtub. A telescope and a bed wait on the water.",
        width: 2880,
        height: 1800,
      },
      caption: "A cake over the pier, and Mia has noticed.",
      asOf: "v4.2.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-scene-en.webp",
        alt: "The first summer day. The gull flies past the bakery with a jar of jam, and its bubble says: For me? You shouldn’t have. Everybody on the quay watches it go. The balloons that took the jam up are still on the roof of the tall house, and a label at the top reads 3 in a row.",
        width: 2880,
        height: 1800,
        asOf: "v4.2.0",
        // One scene in the app's own window (scripts/captures/world-machine.sh).
        video: { mp4: "/assets/world-machine-scene-en.mp4" },
        title: "Then it goes on by itself",
        body: "Balloons take the jam up to the roof, the gull takes it from there, and the baker goes after the gull. Nobody acts twice in a day, so it always comes to an end.",
      },
      {
        src: "/assets/world-machine-album-en.webp",
        alt: "The album at 142 of 164 pages, newest first: two rows of four framed photographs, each with its title and a line under it. In A bit closer Evan holds a telescope at the top of a ladder at night; in Winter in a bottle Mia has found a snowman in a glass bottle.",
        width: 2880,
        height: 1800,
        asOf: "v4.2.0",
        title: "Every scene is a page",
        body: "When a run brings the right things together, there is a small scene, and it goes in the album. Watch any page again, or save it as a picture or a GIF.",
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
            body: "Anything can go anywhere. If a place is full, something there has to move, which is half the fun.",
          },
          {
            title: "Eight people and a gull",
            body: "Everyone cares for one or two kinds of thing. Hold something over a place, and whoever minds looks up. The gull wants your jam.",
          },
          {
            title: "Today again",
            body: "Have the same morning and the same three things again, and begin somewhere else. What you have seen stays in the album.",
          },
          {
            title: "Your friend’s turn",
            body: "Copy a day as a link. Your friend pastes it into the app, sees what you set off, and gets the same morning to do better.",
          },
          {
            title: "Mouse or keyboard",
            body: "Drag a thing to its place, or press `1` to `3`, the arrow keys and `Enter`. `A` opens the album.",
          },
          {
            title: "Four seasons",
            body: "Each lasts fourteen days and has its own look. Every scene comes in English, Chinese and Japanese.",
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
            body: "Only one begun in 4.2. An older one is put aside on your computer, not deleted, and the release that made it still opens it.",
            link: {
              label: "All releases",
              href: "https://github.com/hxddh/world-machine/releases",
            },
            asOf: "v4.2.0",
          },
          {
            title: "Does it ever end?",
            body: "Not by itself. When the album is full, nobody goes home that night; after it the days go on, or you can start over.",
            asOf: "v4.2.0",
          },
          {
            title: "Does time pass while I am away?",
            body: "No. A day ends when you press Tomorrow, and the harbour waits as you left it.",
            asOf: "v4.2.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "World Machine",
    description:
      "海港小游戏：潮水每天送来三样东西，挑一样放到屋顶、沙滩或码头，看一件事怎样引出另一件，慢慢攒满 164 页的画册。",
    eyebrow: "海港小游戏",
    headline: "放下一样东西，看它引出什么",
    lead: "潮水每天送来三样东西。挑一样放进港口，接下来，一件事会引出另一件。",
    summary: "放下一样东西，整个港口都跟着动起来。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/world-machine/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/world-machine",
    },
    releaseHighlights: {
      version: "v4.2.0",
      items: [
        "人有了表情：惊讶、疑惑、生气、高兴；你手里拿着什么，他们的眼睛就跟着看。",
        "164 张照片都重新取了景，离主角更近；画册从最新的一页翻起。",
        "4.1 的港口在这里打不开：它会被收在一边，另外开始一个新的。",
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
        alt: "第 26 天，秋天的港口：酒馆、红色高楼、面包房，红白灯塔顶上站着一只海鸥。插着蜡烛的蛋糕正悬在码头尽头，穿粉衣的米娅转过头，挑起一边眉毛；索菲亚坐在浴缸里。水上漂着望远镜和床。",
        width: 2880,
        height: 1800,
      },
      caption: "蛋糕悬在码头上，米娅先挑起了眉毛。",
      asOf: "v4.2.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-scene-zh.webp",
        alt: "第一天，夏天：海鸥抓着一罐果酱飞过面包房，说：“这是给我的吧。”岸上的人都看着它飞走。把果酱带上去的那束气球还在高楼屋顶，顶上写着“一连 3 下”。",
        width: 2880,
        height: 1800,
        asOf: "v4.2.0",
        // One scene in the app's own window (scripts/captures/world-machine.sh).
        video: { mp4: "/assets/world-machine-scene-zh.mp4" },
        title: "接下来，它自己会动",
        body: "气球把果酱带上了屋顶，海鸥把它叼走，面包师又去追海鸥。一天里谁都只动一次，所以总会停下来。",
      },
      {
        src: "/assets/world-machine-album-zh.webp",
        alt: "画册攒到 164 页中的 142 页，最新的在前：两排八张带白边的照片，各有标题和一句话。《近一点》里埃文夜里站在梯子顶上举着望远镜，《瓶子里的冬天》里米娅发现玻璃瓶里住着一个雪人。",
        width: 2880,
        height: 1800,
        asOf: "v4.2.0",
        title: "每一段，都是一页",
        body: "该碰到一起的碰到一起，就会演一小段，收进画册。见过的随时能再看，也能存成图片或动图。",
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
            body: "什么都能放，哪里都能放。地方满了，就得有东西让开，好戏多半从这里开始。",
          },
          {
            title: "八个人，一只海鸥",
            body: "每个人都有一两样在意的东西。把东西悬在哪里，在意的人就会抬头。海鸥惦记着你的果酱。",
          },
          {
            title: "今天重来",
            body: "还是那个早晨，还是那三样东西，换个地方开始。看过的都留在画册里。",
          },
          {
            title: "换朋友来",
            body: "把这一天复制成链接。朋友在应用里粘贴，先看你引出了什么，再从同一个早晨自己试一次。",
          },
          {
            title: "鼠标或键盘",
            body: "把东西拖过去，或者按 `1` 到 `3`、方向键和 `Enter`。按 `A` 打开画册。",
          },
          {
            title: "四个季节",
            body: "一季十四天，每季样子都不同。每一段都有中文、英文和日文。",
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
            body: "只有 4.2 开始的才能打开。更早的会收在你的电脑上，不会删掉，用当初的版本还能打开。",
            link: {
              label: "所有版本",
              href: "https://github.com/hxddh/world-machine/releases",
            },
            asOf: "v4.2.0",
          },
          {
            title: "会玩到头吗？",
            body: "它自己不会结束。画册攒满的那晚，谁也不回家；之后日子照常过，你也可以从头开始。",
            asOf: "v4.2.0",
          },
          {
            title: "我不在时，时间会走吗？",
            body: "不会。你点“明天”，这一天才结束；在那之前，港口一直是你离开时的样子。",
            asOf: "v4.2.0",
          },
        ],
      },
    ],
  },
});
