import { defineProduct } from "../schema";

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
        caption: "Promo art",
      },
      zh: { src: "/assets/world-machine-harbour.webp", width: 2880, height: 1620, caption: "宣传图" },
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
      "A small harbour town that grows a day at a time: each day you sit down with it, the morning brings a choice and a find, and now and then a letter.",
    eyebrow: "Harbour town game",
    headline: "A harbour town that grows a day at a time.",
    lead: "A small harbour town whose people work, fall out, marry and grow old. Each morning brings a choice and a find; now and then, a letter.",
    summary: "A small harbour town with a new morning for every day you visit.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/world-machine/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/world-machine",
    },
    releaseHighlights: {
      version: "v2.1.0",
      written: "2026-12-26",
      items: [
        "Worlds from 2.0 and earlier do not open in this version; finish them in the version that made them.",
        "A yes now costs something: works need upkeep from the harbour fund, and people have only so many evenings.",
        "Over three hundred new letters, each written for one thing that happened, and a town laid out along two streets.",
      ],
    },
    privacy: {
      network: "automatic",
      networkNote: "Once per launch it asks `api.github.com` for the latest release; World voice is off by default.",
      stays: "Worlds are files on your computer; no account, no telemetry, nothing uploaded.",
    },
    visual: {
      kind: "screenshot",
      label: "World Machine",
      image: {
        src: "/assets/world-machine-dusk-en.webp",
        alt: "The harbour at dusk on day 21: lit windows up the hill, the inn and a red and white lighthouse aglow, neighbours sitting out along the quay, and Noah asking whether to fetch the glass from the mainland dock.",
        width: 2200,
        height: 1800,
      },
      caption: "Dusk in the harbour. The light follows your computer’s clock.",
      asOf: "v2.1.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-chapter-en.webp",
        alt: "The harbour on day 35 as chapter 3 ends: over the quay, a paper card titled The lean season we shared tells how the harbour went short and shared, with the button Begin chapter 4.",
        width: 2200,
        height: 1800,
        asOf: "v2.1.0",
        title: "Every few weeks, a chapter closes.",
        body: "It tells what the harbour has been through since the last one, drawn from what happened in yours.",
      },
      {
        src: "/assets/world-machine-years-en.webp",
        alt: "The harbour on day 1,002, seen from further out: greens, shops, a clock tower and flags fill the town, and Olek, who has fallen out with Arun, asks for today’s choice.",
        width: 2200,
        height: 1800,
        asOf: "v2.1.0",
        title: "The town becomes what you answered.",
        body: "By the third year its works, shops and friendships are the ones your choices built.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "The town lives on its own.",
        items: [
          {
            title: "Whole lives",
            body: "Residents are born, grow up and, in the end, die. Eight of them have long stories that your choices end differently.",
          },
          {
            title: "Build, paint, name",
            body: "Works rise over several days, and you can turn them round, paint them or build on. Boats and babies take the names you give.",
          },
          {
            title: "Talk without AI",
            body: "Residents answer from what they know, and when someone asks a favour, talking it through gets it done.",
          },
          {
            title: "Hard choices",
            body: "Once a season or so the whole harbour has to give something up, and no answer is free.",
          },
          {
            title: "Three languages",
            body: "The interface, the stories and the talk come in English, Chinese or Japanese.",
          },
          {
            title: "World voice, if you want it",
            body: "Experimental and off by default. Turned on, an AI model can word the World’s news and replies.",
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
            body: "Only in the version that made them. A new version starts new Worlds and leaves the old files as they were.",
            steps: [
              "Finish what you want to finish before you update.",
              "To go back to an older World, download that version again from GitHub Releases.",
              "Within a version, each save keeps the one before as `<name>.world.bak`, and once a day a `<name>.world.day.bak`.",
            ],
            asOf: "v2.1.0",
          },
          {
            title: "Is there a free demo?",
            body: "Yes. World Machine Demo on GitHub Releases plays the first six days and next morning of the harbour town. Your save carries on in the full app of the same version.",
            asOf: "v2.1.0",
          },
          {
            title: "Does a World move while I am away?",
            body: "No. Opening a World on a new day of this computer’s calendar begins a sitting of up to three World days, each ended by you. A month away brings no more than that.",
            steps: [
              "A new World's first sitting is six days.",
              "When the days are spent, a Goodnight card comes up; Not yet keeps the evening open.",
              "With Play freely on in Settings, you can go on as long as you like.",
            ],
            asOf: "v2.1.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "World Machine",
    description: "一座一天一天长大的海港小镇：每天陪它坐一会儿，早晨会带来一个选择和一件新发现，偶尔还有一封信。",
    eyebrow: "海港小镇游戏",
    headline: "一天天长大的海港小镇",
    lead: "一座海港小镇，居民工作、拌嘴、成家、变老。每天早晨有一个选择和一件新发现，偶尔还有一封信。",
    summary: "一座海港小镇，你哪天来，哪天就有一个新的早晨。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/world-machine/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/world-machine",
    },
    releaseHighlights: {
      version: "v2.1.0",
      items: [
        "2.0 及更早的世界在这一版里打不开，请用当初的版本把它玩完。",
        "答应别人现在有代价：工程要靠海港基金维护，每个人的晚上也有限。",
        "新写了三百多封信，每封只为一件发生过的事；小镇沿两条街重新排开。",
      ],
    },
    privacy: {
      network: "automatic",
      networkNote: "每次启动向 `api.github.com` 查询一次最新版本；世界之声默认关闭。",
      stays: "世界是你电脑上的文件；没有账户、没有遥测，什么都不上传。",
    },
    visual: {
      kind: "screenshot",
      label: "World Machine",
      image: {
        src: "/assets/world-machine-dusk-zh.webp",
        alt: "第 21 天黄昏的海港：山坡上的窗户、酒馆和红白灯塔都亮着灯，邻居们坐在码头边，诺亚在问要不要去大陆码头把玻璃取回来。",
        width: 2200,
        height: 1800,
      },
      caption: "海港的黄昏。小镇的天色跟着电脑的时钟走。",
      asOf: "v2.1.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-chapter-zh.webp",
        alt: "第 35 天的海港，第 3 章结束：码头上展开一张纸卡，标题是“我们共渡的歉收季”，讲大家怎样在钱紧时互相接济，下面是“开始第 4 章”按钮。",
        width: 2200,
        height: 1800,
        asOf: "v2.1.0",
        title: "隔几周，合上一章",
        body: "它写下这段日子里海港的经历，都是你这座小镇里真的发生过的事。",
      },
      {
        src: "/assets/world-machine-years-zh.webp",
        alt: "第 1002 天的海港，镜头拉远：绿地、店铺、钟楼和彩旗铺满小镇，奥列克和阿伦闹翻了，等你决定怎么办。",
        width: 2200,
        height: 1800,
        asOf: "v2.1.0",
        title: "小镇长成你回答过的样子",
        body: "到第三年，镇上的工程、店铺和交情，都来自你做过的选择。",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "小镇自己过日子",
        items: [
          {
            title: "完整的一生",
            body: "居民会出生、长大，最后离世。其中八位有自己的长篇故事，结局随你的选择而变。",
          },
          {
            title: "建造、绘制、命名",
            body: "工程要盖上好几天，盖好后还能转向、上色、加盖。船和新生儿的名字由你来起。",
          },
          { title: "不用 AI 也能聊", body: "居民按自己知道的回答；有人托你帮忙，聊一聊就能办成。" },
          { title: "两难的选择", body: "大约每个季节一次，整个海港得放弃一样东西，怎么选都有代价。" },
          { title: "三种语言", body: "界面、故事和对话都有中文、英文和日文。" },
          { title: "想用再开的世界之声", body: "实验功能，默认关闭。打开后，可由 AI 模型讲述世界的消息、替居民回答。" },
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
            body: "只能用当初的版本打开。新版本会从新的世界开始，旧文件原样保留。",
            steps: [
              "更新之前，先把想玩完的世界玩完。",
              "想回到旧世界，到 GitHub Releases 重新下载那个版本。",
              "同一版本里，每次保存都会把上一份留作 `<name>.world.bak`，每天还会留一份 `<name>.world.day.bak`。",
            ],
            asOf: "v2.1.0",
          },
          {
            title: "有免费试玩版吗？",
            body: "有。GitHub Releases 提供 World Machine Demo，可体验海港小镇的头六天与第七天早晨；存档可在同一版本的完整版里接着玩。",
            asOf: "v2.1.0",
          },
          {
            title: "我不在时世界还会走吗？",
            body: "不会。在这台电脑日历上的新一天打开世界，就是一次到访，最多走三天，每一天都由你来结束。离开一个月也是这样。",
            steps: [
              "新世界的第一次到访走六天。",
              "日子过完会出现“晚安”卡片；选“还不睡”，夜晚就继续。",
              "在设置里打开“自由游玩”，想过多少天都行。",
            ],
            asOf: "v2.1.0",
          },
        ],
      },
    ],
  },
});
