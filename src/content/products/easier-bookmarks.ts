import { defineProduct } from "../schema";

export default defineProduct({
  slug: "easier-bookmarks",
  line: "everyday",
  type: "extension",
  platforms: [{ id: "chrome" }],
  icon: "/assets/icons/easier-bookmarks.webp",
  og: "/assets/og-easier-bookmarks.png",
  schema: {
    category: "BrowserApplication",
  },
  sectionIndex: false,
  en: {
    title: "Easier Bookmarks",
    description:
      "Find, save and tidy the bookmarks Chrome already has, from a side panel or the address bar. Nothing leaves your browser.",
    eyebrow: "Bookmark search for Chrome",
    headline: "Search and tidy Chrome’s bookmarks in a side panel.",
    lead: "Save bookmarks there too, or search from the address bar, all in the bookmarks Chrome already has. Nothing is sent to outside servers.",
    summary: "Search the bookmarks Chrome already has, from the side panel or the address bar.",
    primaryCta: {
      label: "Install",
      href: "https://chromewebstore.google.com/detail/easier-bookmarks/polhblfkobplgbnklgkecpkpgollapbp",
    },
    secondaryCta: {
      label: "Privacy policy",
      href: "/easier-bookmarks/privacy/",
    },
    privacy: {
      network: "none",
      networkNote: "Nothing is sent: no servers, no analytics, no ads. Chrome Sync, if on, syncs bookmarks.",
      stays:
        "Which folders are open, what you open most, the folder you last picked and a copy of the last list on screen, all in the browser’s own storage.",
      policy: {
        label: "Privacy policy",
        href: "/easier-bookmarks/privacy/",
      },
    },
    releaseHighlights: {
      version: "v6.1.0",
      written: "2026-12-26",
      items: [
        "The row in highlight is the one Enter opens, and what you open often comes first, in the panel and in the address bar.",
        "⌘/Ctrl+Z steps back through every change you made in the panel, even after it was closed.",
        "A saved page lands beside others by the same author or from the same part of a site, and tracking codes in its address no longer make it look new.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Easier Bookmarks",
      image: {
        src: "/assets/easier-bookmarks-en.webp",
        alt: "The Easier Bookmarks side panel: a search box and star button at the top, the Bookmarks bar with the Work folder open on five bookmarks with site icons, Reading and Travel folded, three bookmarks on the bar itself, and a count of 14 bookmarks at the foot",
        width: 1140,
        height: 1980,
      },
      caption: "The side panel; bookmarks and site icons are examples.",
      asOf: "v6.1.0",
    },
    showcases: [
      {
        src: "/assets/easier-bookmarks-search-en.webp",
        alt: "The side panel searching “plan”: Q4 Product Plan, Kyoto Trip Plan and Weekly Meal Plan, each with “Plan” highlighted and its folder path under it",
        width: 1900,
        height: 1070,
        dark: { src: "/assets/easier-bookmarks-search-en-dark.webp", width: 1900, height: 1070 },
        title: "Results as you type",
        body: "What you open often comes first. Each match shows its folder, and Enter opens the highlighted one.",
        caption: "Searching “plan”; bookmarks are examples.",
        asOf: "v6.1.0",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "Finding, saving and tidying",
        items: [
          {
            title: "From the address bar",
            body: "Type `b` and a space, then a few letters; Enter opens the best match.",
          },
          {
            title: "Titles, links and folders",
            body: "Search matches despite accents or one typo, by full pinyin, and across simplified and traditional Chinese.",
          },
          {
            title: "Save in one click",
            body: "A page goes beside others by the same author or from the same site, or into your last folder. If it is already saved, the star opens it for editing.",
          },
          {
            title: "Undo, step by step",
            body: "Tick a few to move or delete them together. ⌘/Ctrl+Z takes back each change in turn, even after you close the panel, until Chrome quits.",
          },
          { title: "Tidy up", body: "Removes extra copies of an address, and empty folders, in one step." },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "FAQ",
        items: [
          {
            title: "Can I add a link without opening it?",
            body: "Yes, by dragging or pasting. Links you already have aren’t added twice.",
            steps: [
              "Drag a link from any page, or the address from the address bar, onto a folder or between bookmarks; it is saved there with its link text.",
              "With addresses on the clipboard, ⌘/Ctrl+V saves them into the selected folder.",
            ],
          },
          {
            title: "How do I save a whole window?",
            body: "Press ⌘/Ctrl+Shift+D. Every tab goes into a new folder in Other bookmarks, named with the date and the number of tabs.",
            steps: [
              "Pages that can’t be bookmarked, such as `chrome://` pages, and repeated addresses are skipped.",
              "Change edits the new folder; Undo removes it.",
              "To save the tabs somewhere else, choose “Save all tabs here” from that folder’s ⋯ menu.",
              "The same menu can open all of a folder’s bookmarks in a new window.",
            ],
          },
          {
            title: "Which languages does the panel speak?",
            body: "English, Simplified Chinese, Japanese and Traditional Chinese, in the panel, its menus and the address-bar hints. Chrome’s language decides; there is no switch.",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Easier Bookmarks",
    description: "Chrome 侧边栏和地址栏里的书签工具，在本地搜索、收藏和整理书签。",
    eyebrow: "Chrome 书签搜索",
    headline: "在侧边栏搜索整理书签",
    lead: "也能在那里收藏，或在地址栏里搜，用的就是 Chrome 已有的书签。数据不发往任何外部服务器。",
    summary: "在侧边栏或地址栏搜索 Chrome 里已有的书签。",
    primaryCta: {
      label: "安装",
      href: "https://chromewebstore.google.com/detail/easier-bookmarks/polhblfkobplgbnklgkecpkpgollapbp",
    },
    secondaryCta: {
      label: "隐私政策",
      href: "/zh/easier-bookmarks/privacy/",
    },
    privacy: {
      network: "none",
      networkNote: "不发送任何数据：没有服务器，没有分析服务，也没有广告；开启 Chrome 同步时书签照常同步。",
      stays: "哪些文件夹展开着、哪些书签常打开、上次选的文件夹，以及上次显示的列表，都只存在浏览器自己的存储里。",
      policy: {
        label: "隐私政策",
        href: "/zh/easier-bookmarks/privacy/",
      },
    },
    releaseHighlights: {
      version: "v6.1.0",
      items: [
        "高亮的就是回车会打开的那一个；常打开的书签排在前面，侧边栏和地址栏都一样。",
        "按 ⌘/Ctrl+Z 可以逐步撤销面板里的每一次改动，关掉再打开也行。",
        "新收藏会放到同一作者或同一栏目的书签旁边；网址里的追踪参数不同，也认得出是同一页。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Easier Bookmarks",
      image: {
        src: "/assets/easier-bookmarks-zh.webp",
        alt: "Easier Bookmarks 侧边栏：顶部是搜索框和星标按钮，书签栏下“工作”文件夹已展开，五个书签带网站图标，“阅读”和“旅行”收起，书签栏上另有三个书签，底部显示 14 个书签",
        width: 1140,
        height: 1980,
      },
      caption: "侧边栏；书签和网站图标为示例。",
      asOf: "v6.1.0",
    },
    showcases: [
      {
        src: "/assets/easier-bookmarks-search-zh.webp",
        alt: "侧边栏用全拼“jingdu”搜索，找到“京都行程规划”和“京都赏枫地图”，下面写着所在文件夹：书签栏 › 旅行",
        width: 1900,
        height: 1070,
        dark: { src: "/assets/easier-bookmarks-search-zh-dark.webp", width: 1900, height: 1070 },
        title: "打全拼也能搜到",
        body: "常打开的排在前面。每个结果都写明所在文件夹，回车打开高亮的那一个。",
        caption: "搜索“jingdu”；书签为示例。",
        asOf: "v6.1.0",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "查找、收藏和整理",
        items: [
          { title: "在地址栏里搜", body: "输入 `b` 加空格再打几个字，回车打开最匹配的书签。" },
          { title: "标题、网址、文件夹都能搜", body: "认简繁，也认全拼；字母带重音、错一个字也找得到。" },
          {
            title: "一键收藏",
            body: "自动放到同一作者或同一网站的书签旁边，没有就放进上次选的文件夹。已经收藏过的，再点就是编辑。",
          },
          {
            title: "一步步撤销",
            body: "可以勾选几项一起移动或删除。按 ⌘/Ctrl+Z 逐步撤销，关掉侧边栏也还在，直到退出 Chrome。",
          },
          { title: "一键清理", body: "重复保存的网址和空文件夹，一步就能删掉。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "不打开网页也能收藏链接吗？",
            body: "能，拖进来或粘贴都行。已经收藏过的链接不会重复添加。",
            steps: [
              "把网页上的任意链接、或地址栏里的网址拖到文件夹上或两个书签之间，就会连同链接文字存在那里。",
              "剪贴板里有网址时，按 ⌘/Ctrl+V 会存进选中的文件夹。",
            ],
          },
          {
            title: "怎样收藏整个窗口？",
            body: "按 ⌘/Ctrl+Shift+D，每个标签页都存进“其他书签”里的一个新文件夹，名称是日期和标签页数量。",
            steps: [
              "`chrome://` 之类无法收藏的页面和重复的网址会跳过。",
              "点“更改”可以编辑这个文件夹，点“撤销”则删除它。",
              "想存到别处，就在那个文件夹的 ⋯ 菜单里选“把所有标签页存到这里”。",
              "同一个菜单也能在新窗口里打开文件夹内的全部书签。",
            ],
          },
          {
            title: "面板支持哪些语言？",
            body: "英文、简体中文、日文和繁体中文，面板、菜单和地址栏提示都有。由 Chrome 的语言决定，没有切换开关。",
          },
        ],
      },
    ],
  },
});
