import { defineProduct } from "../schema";

export default defineProduct({
  slug: "bilingual",
  line: "everyday",
  type: "extension",
  platforms: [{ id: "chrome", min: "138" }],
  featured: {
    order: 3,
    frame: "page",
    image: {
      en: { src: "/assets/bilingual-lookup-en.webp", width: 2560, height: 1448, asOf: "v7.3.0" },
      zh: { src: "/assets/bilingual-lookup-zh.webp", width: 2560, height: 1448, asOf: "v7.3.0" },
    },
  },
  icon: "/assets/icons/bilingual.webp",
  og: "/assets/og-bilingual.png",
  schema: {
    category: "BrowserApplication",
  },
  sectionIndex: false,
  en: {
    title: "Bilingual",
    description:
      "Chrome extension that shows the original by default, a paragraph’s translation while you hold a key, or both languages together.",
    eyebrow: "Translation extension for Chrome",
    headline: "Pages stay in their language until you hold a key.",
    lead: "Leaves pages in their original language. Hold a key to see a paragraph’s translation, or tap it twice to keep both showing.",
    summary: "Read the original; hold a key for the translation.",
    primaryCta: {
      label: "Install",
      href: "https://chromewebstore.google.com/detail/fpdeaghfidcmigonjajbmllmcleoklip",
    },
    secondaryCta: {
      label: "Privacy policy",
      href: "https://hxddh.github.io/bilingual-site/",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "On-device translation by default; Precise translation sends paragraphs to your chosen provider only when you ask. No account, no analytics, no data collection.",
      stays:
        "Page text stays on your computer unless you use Precise translation; your own key stays in the extension’s IndexedDB.",
      policy: {
        label: "Privacy policy",
        href: "https://hxddh.github.io/bilingual-site/",
      },
    },
    releaseHighlights: {
      version: "v7.4.0",
      written: "2026-12-29",
      items: [
        "Hold the key on a busy page that has just opened, such as a news front page, and the translation comes; before, it sometimes never did.",
        "If the page redraws a paragraph while you hold the key, its translation comes back.",
        "On-device Chinese translations lose the stray spaces after punctuation. Translate a page again to update old ones.",
      ],
    },
    visual: {
      kind: "demo",
      label: "Bilingual",
      caption: "Try it: sample French text, with a translation written for this page.",
      demo: {
        kind: "bilingual",
        label: "Bilingual peek, working copy",
        sourceLang: "fr",
        targetLang: "en",
        source:
          "Le matin, le marché du quartier s’anime avant même l’ouverture des boutiques. Les maraîchers installent leurs étals, et l’odeur du pain chaud flotte déjà dans la rue. On y vient pour faire ses courses, mais surtout pour prendre des nouvelles des voisins.",
        translation:
          "In the morning, the neighbourhood market comes to life before the shops have even opened. Growers set up their stalls, and the smell of warm bread already drifts down the street. People come to do their shopping, but mostly to catch up with their neighbours.",
        hint: "Hold {key} to see the translation. Tap it twice to keep it showing.",
        touchHint: "Tap Show translation to see it.",
        show: "Show translation",
        hide: "Hide translation",
        shown: "Translation shown: {text}",
        hidden: "Translation hidden",
        translationLabel: "English translation: ",
      },
    },
    showcases: [
      {
        src: "/assets/bilingual-align-en.webp",
        alt: "A French article on night trains in Chrome with its English translation in the margin; the pointer rests on the second English sentence of a paragraph, and that sentence and its French counterpart are both highlighted",
        width: 2560,
        height: 1448,
        asOf: "v7.3.0",
        title: "Each sentence has its pair",
        body: "Point at a sentence and its counterpart lights up in the other language.",
        caption: "A sample page; the translation was written for this image.",
      },
      {
        src: "/assets/bilingual-lookup-en.webp",
        alt: "The same French article with the reveal key held over the word “attrait”: a small card reads “attrait · In this sentence”, “appeal, draw”, “here: what makes it attractive”, and that paragraph’s English translation sits in the margin",
        width: 2560,
        height: 1448,
        asOf: "v7.3.0",
        title: "Look up a word in context",
        body: "Hold the key over a word. With Precise translation, you get its meaning in this sentence, not a dictionary list.",
        caption: "A sample page; the note was written for this image.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "Layout, sites and languages",
        items: [
          {
            title: "Margin or below",
            body: "Each translation lines up with its paragraph in the margin. If the page can make room, it does; if not, translations go below.",
          },
          {
            title: "The text, not the buttons",
            body: "It finds paragraphs by how a page is laid out, so it works on sites it has never seen and leaves menus and bylines alone.",
          },
          {
            title: "Links and code survive",
            body: "Inline code and formulas come through as written. Precise translation keeps links and bold text too.",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "FAQ",
        items: [
          {
            title: "What do I need to run it?",
            body: "Desktop Chrome {min:chrome} or later. It translates into 38 languages; where Chrome’s own translation lacks a pair, switch to Precise translation.",
            steps: [
              "Turning on a language pair downloads Chrome’s language pack once.",
              "After that the pair works on every site, because translation runs in the extension’s own hidden document.",
              "Local files work too, once you turn on “Allow access to file URLs” for it in `chrome://extensions`.",
            ],
          },
          {
            title: "Which key do I hold?",
            body: "⌥ on Mac, Shift on other systems. You can also assign a shortcut for switching modes at `chrome://extensions/shortcuts`.",
          },
          {
            title: "Is it free?",
            body: "Yes. On-device translation is free, with no account or subscription. Precise translation uses your own API key, so the provider bills you for it.",
          },
        ],
      },
    ],
  },
  zh: {
    title: "对读",
    description: "Chrome 扩展：默认只显示原文，按住一个键看这一段的译文，也能切到双语对照。",
    eyebrow: "Chrome 翻译扩展",
    headline: "网页保持原文，按住一个键才看译文",
    lead: "网页默认保持原文。按住一个键，看这一段的译文；连按两下，原文和译文一起保留。",
    summary: "默认只看原文，按住一个键看译文。",
    primaryCta: {
      label: "安装",
      href: "https://chromewebstore.google.com/detail/fpdeaghfidcmigonjajbmllmcleoklip",
    },
    secondaryCta: {
      label: "隐私政策",
      href: "https://hxddh.github.io/bilingual-site/",
    },
    privacy: {
      network: "onRequest",
      networkNote: "默认本地翻译；只有你要看精译时，段落才发给你选择的服务商。没有账号，没有分析服务，不收集任何数据。",
      stays: "除非使用精译，网页文字不离开你的电脑；你的密钥存在扩展的 IndexedDB 中。",
      policy: {
        label: "隐私政策",
        href: "https://hxddh.github.io/bilingual-site/",
      },
    },
    releaseHighlights: {
      version: "v7.4.0",
      items: [
        "新闻首页这类内容多的网页，刚打开就按住也能出译文；以前有时一直按着也不出。",
        "按着的时候，网页把那一段重画了，译文会重新出现。",
        "本地译文里，中文标点后面多出来的空格去掉了；以前存下的译文，重新翻译本页就会更新。",
      ],
    },
    visual: {
      kind: "demo",
      label: "对读",
      caption: "试一试：示例英文原文，译文为本页预先写好。",
      demo: {
        kind: "bilingual",
        label: "对读按键查看的可操作演示",
        sourceLang: "en",
        targetLang: "zh-CN",
        source:
          "In the morning, the neighbourhood market comes to life before the shops have even opened. Growers set up their stalls, and the smell of warm bread already drifts down the street. People come to do their shopping, but mostly to catch up with their neighbours.",
        translation:
          "清晨，商店还没开门，街区的集市就已经热闹起来。菜农摆好摊位，街上已经飘着刚出炉的面包香。人们来这里买菜，更多是为了和邻居聊聊近况。",
        hint: "按住 {key} 看译文，连按两下保持显示。",
        touchHint: "点“显示译文”查看。",
        show: "显示译文",
        hide: "隐藏译文",
        shown: "已显示译文：{text}",
        hidden: "已收起译文",
        translationLabel: "中文译文：",
      },
    },
    showcases: [
      {
        src: "/assets/bilingual-align-zh.webp",
        alt: "Chrome 里一篇讲夜行列车的英文文章，右侧边注是中文译文；指针停在一段译文的第二句末尾，这句中文和对应的英文原句同时高亮",
        width: 2560,
        height: 1448,
        asOf: "v7.3.0",
        title: "一句对一句",
        body: "指向任意一句，原文和译文里对应的那句同时高亮。",
        caption: "示例页面；译文为这张图预先写好。",
      },
      {
        src: "/assets/bilingual-lookup-zh.webp",
        alt: "同一篇英文文章，按住键停在单词 draw 上：小卡片写着“draw · 在这句里”“吸引力，魅力”“名词，指吸引人的地方”，旁边是这一段的中文边注",
        width: 2560,
        height: 1448,
        asOf: "v7.3.0",
        title: "查词，看它在这句里的意思",
        body: "按住键停在词上。用精译时，给出的是它在这句话里的意思，而不是一串词典释义。",
        caption: "示例页面；释义为这张图预先写好。",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "排版、网站和语言",
        items: [
          {
            title: "边注或段下",
            body: "译文放在右侧，和原文一段对一段。页面能腾出地方就腾一点，腾不出来就放到每段下方。",
          },
          {
            title: "只译正文，不译按钮",
            body: "它按网页的排版认段落，没见过的网站也能用；菜单、按钮和署名不会动。",
          },
          { title: "链接和代码都还在", body: "行内代码和公式照原样保留；用精译时，链接和粗体也留着。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "需要什么环境？",
            body: "桌面版 Chrome {min:chrome} 或更高版本。可以译成 38 种语言；Chrome 自带的翻译不支持某个组合时，改用精译。",
            steps: [
              "启用一个语言对时，Chrome 会下载一次语言包。",
              "之后这个语言对在所有网站上都能用，因为翻译在扩展自己的隐藏页面里运行。",
              "在 `chrome://extensions` 里为它打开“允许访问文件网址”后，本地文件也能用。",
            ],
          },
          {
            title: "按哪个键？",
            body: "Mac 上是 ⌥，其他系统是 Shift。也可以在 `chrome://extensions/shortcuts` 给切换指定一个快捷键。",
          },
          {
            title: "免费吗？",
            body: "免费。本地翻译不需要账号，也没有订阅。精译用你自己的 API 密钥，费用由服务商向你收取。",
          },
        ],
      },
    ],
  },
});
