import { defineProduct } from "../schema";

export default defineProduct({
  slug: "douban-movie-rating",
  line: "everyday",
  type: "extension",
  platforms: [{ id: "chrome" }],
  icon: "/assets/icons/douban-movie-rating.webp",
  og: "/assets/og-douban-movie-rating.png",
  schema: {
    category: "BrowserApplication",
  },
  sectionIndex: false,
  en: {
    title: "Douban Movie Rating Assistant",
    description:
      "IMDb, Rotten Tomatoes and Metacritic scores on Douban film pages, and IMDb scores across its lists. An unofficial Chrome extension.",
    eyebrow: "Ratings extension for Douban",
    headline: "See IMDb and other scores while you browse Douban.",
    lead: "Film pages get IMDb, Rotten Tomatoes and Metacritic. Lists such as Top 250 can show IMDb too, and sort by it.",
    summary: "IMDb, Rotten Tomatoes and Metacritic scores on Douban’s film pages and lists.",
    primaryCta: {
      label: "Install",
      href: "https://chromewebstore.google.com/detail/%E8%B1%86%E7%93%A3%E7%94%B5%E5%BD%B1%E8%AF%84%E5%88%86%E5%8A%A9%E6%89%8B/alhcfchcficmeggkhcpkojoipdkkgoif",
    },
    secondaryCta: {
      label: "Privacy policy",
      href: "/douban-movie-rating/privacy/",
    },
    privacy: {
      network: "automatic",
      networkNote:
        "A film’s title, year and IMDb ID go only to OMDb, when you open its page or rest on its link. Scores in lists come from a file your browser downloads from IMDb, if you turn that on. No analytics.",
      stays:
        "Settings and your own key, if you add one, in Chrome sync storage. Scores are kept on your computer for up to 7 days, and IMDb’s file until you turn it off.",
      policy: {
        label: "Privacy policy",
        href: "/douban-movie-rating/privacy/",
      },
    },
    releaseHighlights: {
      version: "v2.2",
      written: "2026-12-26",
      items: [
        "Turn on IMDb scores in lists: Top 250, the charts and your own lists show them, sort by them and filter by them.",
        "Sort by disagreement to find the films Douban and IMDb see differently.",
        "Scores in lists keep working after the day’s shared lookups are used up.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Douban Movie Rating Assistant",
      image: {
        src: "/assets/douban-movie-rating-ratings.webp",
        alt: "Illustration of the head of a Douban film page, The Shawshank Redemption: its credits end in an Other ratings line written like the director and cast lines, as blue links split by slashes: IMDb 9.3 (3.01 million votes) / Rotten Tomatoes 89% / Metacritic 82",
        width: 2640,
        height: 1280,
      },
      asOf: "v2.2",
      caption: "An illustration of a Douban film page, with sample ratings.",
    },
    showcases: [
      {
        src: "/assets/douban-list.webp",
        alt: "A Douban list with a bar above it: sort by default, by IMDb score or by disagreement, and a menu for the lowest IMDb score. Sorted by IMDb: The Shawshank Redemption, Forrest Gump and Inception, each with its IMDb and Rotten Tomatoes scores beside Douban’s; Inception carries the note that IMDb likes it more",
        width: 1800,
        height: 1422,
        asOf: "v2.2",
        title: "Scores right in the list",
        body: "Turn it on once, and Top 250, the charts and your own lists show IMDb scores. Sort by them, or by how much Douban and IMDb disagree.",
        caption: "Laid out like Top 250; sample scores, blank posters.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "As you browse Douban",
        items: [
          {
            title: "Written the Douban way",
            body: "An “Other ratings” line styled like Douban’s own, with IMDb’s vote count; each score links to its site.",
          },
          {
            title: "On any film link",
            body: "Rest the pointer on it for a moment, and all three scores appear below.",
          },
          {
            title: "The right film",
            body: "It goes by IMDb ID. Without one it matches title and year, and says so; when in doubt, it shows nothing.",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "FAQ",
        items: [
          {
            title: "Is it an official Douban extension?",
            body: "No. It is an independent third-party tool, not affiliated with Douban, IMDb, Rotten Tomatoes, Metacritic, or OMDb. The scores are the ones each site publishes.",
          },
          {
            title: "Which pages does it run on?",
            body: "On movie.douban.com, and on Douban’s film search if you allow it in the settings. You can switch it off from its button in the toolbar.",
          },
          {
            title: "Why are scores sometimes missing?",
            body: "Either there is no score for that film, which is common for new, obscure or TV titles, or the day’s shared OMDb lookups are used up.",
            steps: [
              "For the second, add your own free OMDb key in the settings; it is checked before it is saved.",
              "With IMDb scores in lists turned on, those keep working when the lookups are used up.",
            ],
          },
        ],
      },
    ],
  },
  zh: {
    title: "豆瓣电影评分助手",
    description:
      "在豆瓣影片页看 IMDb、烂番茄和 Metacritic 评分，Top 250 等列表也能直接显示 IMDb 评分、按它排序。非官方 Chrome 扩展。",
    eyebrow: "豆瓣评分扩展",
    headline: "逛豆瓣时看到 IMDb 等评分",
    lead: "影片页补上 IMDb、烂番茄和 Metacritic 评分。Top 250 这样的列表也能直接显示 IMDb 评分，还能按它排序。",
    summary: "在豆瓣的影片页和列表里，显示 IMDb、烂番茄和 Metacritic 评分。",
    primaryCta: {
      label: "安装",
      href: "https://chromewebstore.google.com/detail/%E8%B1%86%E7%93%A3%E7%94%B5%E5%BD%B1%E8%AF%84%E5%88%86%E5%8A%A9%E6%89%8B/alhcfchcficmeggkhcpkojoipdkkgoif",
    },
    secondaryCta: {
      label: "隐私政策",
      href: "/zh/douban-movie-rating/privacy/",
    },
    privacy: {
      network: "automatic",
      networkNote:
        "打开影片页或停在影片链接上时，片名、年份和 IMDb 编号只发给 OMDb。列表里的评分来自浏览器从 IMDb 下载的一份文件，由你决定开不开。没有分析服务。",
      stays: "设置和你填写的密钥在 Chrome 同步存储里。评分在本机最多存 7 天；IMDb 的那份文件，关掉这项功能就删除。",
      policy: {
        label: "隐私政策",
        href: "/zh/douban-movie-rating/privacy/",
      },
    },
    releaseHighlights: {
      version: "v2.2",
      items: [
        "列表里可以直接显示 IMDb 评分：Top 250、排行榜和你的片单都行，还能排序和筛选。",
        "按“分歧”排序，找出豆瓣和 IMDb 看法不同的影片。",
        "当天共用的查询次数用完后，列表里的评分照常显示。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "豆瓣电影评分助手",
      image: {
        src: "/assets/douban-movie-rating-ratings.webp",
        alt: "示意图：豆瓣《肖申克的救赎》页面顶部，影片信息末尾多出一行“其他评分”。写法与导演、主演行相同，蓝色链接以斜杠分隔：IMDb 9.3（301万人）/ 烂番茄 89% / Metacritic 82",
        width: 2640,
        height: 1280,
      },
      asOf: "v2.2",
      caption: "豆瓣影片页面示意图，评分为示例。",
    },
    showcases: [
      {
        src: "/assets/douban-list.webp",
        alt: "豆瓣列表上方多了一行：本页排序可选默认、IMDb 评分或分歧，还能设 IMDb 最低分。按 IMDb 排序后依次是《肖申克的救赎》《阿甘正传》《盗梦空间》，豆瓣评分旁边是 IMDb 和烂番茄评分；《盗梦空间》旁注“IMDb 更看好”",
        width: 1800,
        height: 1422,
        asOf: "v2.2",
        title: "列表里直接看评分",
        body: "开启一次，Top 250、排行榜和你自己的片单都会显示 IMDb 评分。可以按它排序，也可以找出豆瓣和 IMDb 分歧最大的影片。",
        caption: "按 Top 250 的样子排的示例列表，评分为示例，海报留空。",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "逛豆瓣时直接看到",
        items: [
          {
            title: "沿用豆瓣的写法",
            body: "多出的一行“其他评分”和导演、主演行写法一样，IMDb 附评分人数；点评分可打开对应网站。",
          },
          { title: "影片链接上也能看", body: "鼠标在链接上停一下，三种评分就显示在下方。" },
          { title: "不会认错片", body: "优先按 IMDb 编号查。没有编号时按片名和年份匹配，并注明；拿不准的不显示。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "是豆瓣官方的扩展吗？",
            body: "不是。这是个人开发的第三方工具，与豆瓣、IMDb、烂番茄、Metacritic 及 OMDb 均无关联，评分以各网站为准。",
          },
          {
            title: "在哪些页面上运行？",
            body: "在 movie.douban.com 上运行；在设置里允许后，豆瓣的电影搜索结果里也能用。点工具栏上的按钮可以随时关掉。",
          },
          {
            title: "为什么有时看不到评分？",
            body: "要么这部片还没有评分，新片、冷门片和剧集常会这样；要么当天共用的 OMDb 查询次数用完了。",
            steps: [
              "次数用完时，可以在设置里填入自己免费申请的 OMDb 密钥，保存前会先验证。",
              "开了列表评分的话，次数用完也照常显示 IMDb 评分。",
            ],
          },
        ],
      },
    ],
  },
});
