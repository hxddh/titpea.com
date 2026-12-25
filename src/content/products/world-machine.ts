import { defineProduct } from "../schema";

export default defineProduct({
  slug: "world-machine",
  line: "games",
  type: "game",
  platforms: [
    { id: "macos", min: "14" },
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
      "A small harbour town that grows a day at a time: each day you sit down with it, a morning brings a letter, a choice and a find.",
    eyebrow: "Harbour town game",
    headline: "A harbour town that grows a day at a time.",
    lead: "A small harbour town whose people work, fall out, marry and grow old. Each morning brings a letter, a choice and a find.",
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
      version: "v2.0.0",
      written: "2026-12-25",
      items: [
        "The harbour is redrawn: a hill of houses, a stone sea wall, and light that changes from dawn to night.",
        "Eight residents have stories of their own, and about once a season the whole town must give something up.",
        "One sitting can now last up to three days, and there is a build for Windows.",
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
        src: "/assets/world-machine-morning-en.webp",
        alt: "Day 12 opens on a paper letter from Noah over the harbour, with what Mia looked after, a child’s paper boat found by the school, today’s choice, and the button Begin the day.",
        width: 2200,
        height: 1800,
      },
      caption: "A morning in the harbour: a letter, a find and today’s choice.",
      asOf: "v2.0.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-dusk-en.webp",
        alt: "The harbour at dusk on day 21: lit windows up the hill, lamps along the quay, neighbours sitting out, and today’s choice from Noah pinned at the bottom.",
        width: 2200,
        height: 1800,
        asOf: "v2.0.0",
        title: "The light follows your clock.",
        body: "Dawn, day, dusk and night are each lit their own way, and windows come on up the hill.",
      },
      {
        src: "/assets/world-machine-years-en.webp",
        alt: "The harbour on day 1,002, seen from further out: greens, shops, a clock tower and flags fill the town, and a card closes chapter 99, the summer Mia and Sofia made it up.",
        width: 2200,
        height: 1800,
        asOf: "v2.0.0",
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
            body: "Yes, from 1.0 on. Worlds from the v0.x previews do not open; their files are left as they were.",
            steps: [
              "A World from 1.0 or 1.1 is upgraded when you play on, and the old file is kept beside it as `<name>.world.1.0.0.bak`.",
              "Older Ares, Maple Street and Icebridge Worlds still open too, but new games start in the harbour.",
              "Each save keeps the one before as `<name>.world.bak`, and once a day a `<name>.world.day.bak`.",
              "A World saved by a newer version is refused and never written over.",
            ],
            asOf: "v2.0.0",
          },
          {
            title: "Is there a free demo?",
            body: "Yes. World Machine Demo on GitHub Releases plays the first six days and next morning of the harbour town. Your save carries straight into the full app.",
            asOf: "v2.0.0",
          },
          {
            title: "Does a World move while I am away?",
            body: "No. Opening a World on a new day of this computer’s calendar begins a sitting of up to three World days, each ended by you. A month away brings no more than that.",
            steps: [
              "A new World's first sitting is six days.",
              "When the days are spent, a Goodnight card comes up; Not yet keeps the evening open.",
              "With Play freely on in Settings, you can go on as long as you like.",
            ],
            asOf: "v2.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "World Machine",
    description: "一座一天一天长大的海港小镇：每天陪它坐一会儿，早晨会带来一封信、一个选择和一件新发现。",
    eyebrow: "海港小镇游戏",
    headline: "一天天长大的海港小镇",
    lead: "一座海港小镇，居民工作、拌嘴、成家、变老。每天早晨，都有一封信、一个选择和一件新发现等着你。",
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
      version: "v2.0.0",
      items: [
        "海港重新画过：房子沿山坡往上排，前面是石砌海堤，光线从清晨变到夜里。",
        "八位居民各有自己的故事；大约每个季节一次，全镇必须放弃一样东西。",
        "一次最多可以过三天；也有 Windows 版了。",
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
        src: "/assets/world-machine-morning-zh.webp",
        alt: "第 12 天的早晨，海港上方展开一封诺亚的信：米娅照看过的东西、在学校旁捡到的纸船、今天的选择，还有“开始这一天”按钮。",
        width: 2200,
        height: 1800,
      },
      caption: "海港的一个早晨：一封信、一件新发现和今天的选择。",
      asOf: "v2.0.0",
    },
    showcases: [
      {
        src: "/assets/world-machine-dusk-zh.webp",
        alt: "第 21 天黄昏的海港：山坡上的窗户亮着灯，码头点起路灯，邻居们坐在外面，底下是诺亚带来的今日选择。",
        width: 2200,
        height: 1800,
        asOf: "v2.0.0",
        title: "光线跟着你的时钟走",
        body: "清晨、白天、黄昏和夜里各有各的光，天一暗，山坡上的窗户就亮起来。",
      },
      {
        src: "/assets/world-machine-years-zh.webp",
        alt: "第 1002 天的海港，镜头拉远：绿地、店铺、钟楼和彩旗铺满小镇，一张卡片结束第 99 章，写着米娅和索菲亚在那个夏天和好。",
        width: 2200,
        height: 1800,
        asOf: "v2.0.0",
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
            body: "1.0 起的都能打开。v0.x 预览版的世界打不开，旧文件原样保留。",
            steps: [
              "1.0 或 1.1 的世界接着玩时会升级，旧文件留在旁边，名为 `<name>.world.1.0.0.bak`。",
              "以前的 Ares、Maple Street 和 Icebridge 世界也能打开，但新游戏只从海港开始。",
              "每次保存都会把上一份留作 `<name>.world.bak`，每天还会留一份 `<name>.world.day.bak`。",
              "更新版本保存的世界会被拒绝打开，绝不会被覆盖。",
            ],
            asOf: "v2.0.0",
          },
          {
            title: "有免费试玩版吗？",
            body: "有。GitHub Releases 提供 World Machine Demo，可体验海港小镇的头六天与第七天早晨；存档可直接在完整版里接着玩。",
            asOf: "v2.0.0",
          },
          {
            title: "我不在时世界还会走吗？",
            body: "不会。在这台电脑日历上的新一天打开世界，就是一次到访，最多走三天，每一天都由你来结束。离开一个月也是这样。",
            steps: [
              "新世界的第一次到访走六天。",
              "日子过完会出现“晚安”卡片；选“还不睡”，夜晚就继续。",
              "在设置里打开“自由游玩”，想过多少天都行。",
            ],
            asOf: "v2.0.0",
          },
        ],
      },
    ],
  },
});
