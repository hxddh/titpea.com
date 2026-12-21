// Site-wide facts and interface copy. Product copy lives in ./products.
import type { AgentAccess, FamilyId, Image, Line, Locale, PrivacySummary } from "./schema";

export const site = {
  brand: "Titpea",
  baseUrl: "https://titpea.com",
  email: "info@titpea.com",
  github: "https://github.com/hxddh",
  og: { home: "/assets/og-home.png", about: "/assets/og-about.png" },
  /**
   * Cloudflare Web Analytics. The zone's "automatic setup" site injects the
   * cookieless beacon at the edge, so pages carry no token of their own
   * (adding one as well would count every view twice). Either one being on
   * makes About disclose it.
   */
  analyticsAutoInjected: true,
  /** Site token for the JS-snippet method, only if automatic setup is off. */
  analyticsToken: "",
} as const;

/**
 * Products that work together, in the order a visitor would reach for them.
 * Each member's page ends on its family.
 */
export const familyMembers: Record<FamilyId, string[]> = {
  s3: ["s3-turbo-list", "storage-agent-workbench", "sonde", "oprobe", "corecut", "storageops", "httpmon", "lenslet"],
  agents: ["pulse", "readout", "agent-radar", "pressrun"],
};

/**
 * Products that hand work to each other, each step a product and, before the
 * next, the file it hands on (a format, never a claim). The words for each
 * step are in `ui.workflows` and restate facts from that product's own page.
 */
export type WorkflowId = "bucket" | "briefing";
export const workflows: Array<{ id: WorkflowId; steps: Array<{ slug: string; hands?: string }> }> = [
  { id: "bucket", steps: [{ slug: "s3-turbo-list", hands: "Parquet" }, { slug: "storage-agent-workbench" }] },
  { id: "briefing", steps: [{ slug: "pressrun", hands: "Markdown" }, { slug: "readout" }] },
];

export const familyOf = (slug: string) =>
  (Object.keys(familyMembers) as FamilyId[]).find((id) => familyMembers[id].includes(slug));

export const absoluteUrl = (path: string) => `${site.baseUrl}${path}`;

/** The person behind Titpea, in their own words, on About. */
export type AboutPerson = {
  /** First person, in the owner's words: short paragraphs, read in order. */
  paragraphs: string[];
  /** Optional portrait the owner supplies (public/assets/...). */
  portrait?: Image;
};

/**
 * About's person slot, per locale. The owner writes it and supplies the
 * photo; until then it stays empty and About shows nothing in its place.
 * Never invent personal details here. Fill both locales or neither.
 */
export const about: { person: Partial<Record<Locale, AboutPerson>> } = {
  person: {
    en: {
      paragraphs: [
        "I’m hxddh, and I make all the software here on my own: tools for object storage and coding agents, a desktop PDF reader, a few browser extensions, three board games, a Sudoku notebook for Android, and a small harbour-town game for macOS.",
        "I like reading, good food and digital gadgets. What I love most is making interesting things, and this site is where they live.",
        "Most of the code is on GitHub. The privacy page says plainly what each tool touches on your machine and on the network; they update often, and the releases page shows what shipped and when.",
      ],
    },
    zh: {
      paragraphs: [
        "我是 hxddh，这里的软件都是我一个人做的：对象存储和编码 Agent 的工具，一款桌面 PDF 阅读器，几个浏览器扩展，三款棋类游戏，一本 Android 上的数独本，还有一款 macOS 上的海港小镇游戏。",
        "我喜欢读书，喜欢美食，也喜欢数码产品。最热爱的，是做出有趣的东西；这个网站就是它们待的地方。",
        "大部分代码放在 GitHub 上。隐私页写清楚了每个工具在你的电脑上、在网络上碰了什么。它们更新得很勤，发布页上能看到每次发布的版本和日期。",
      ],
    },
  },
};

type Ui = {
  // Chrome
  primaryLabel: string;
  footerLabel: string;
  footerFeed: string;
  skipLink: string;
  homeLabel: string;
  sectionDirectory: string;
  themeToDark: string;
  themeToLight: string;
  copy: string;
  copied: string;
  /** When the clipboard refuses: the command is selected instead. */
  copyFailed: string;
  /** Labels of the product page's spec sheet. */
  spec: { label: string; source: string };
  /** The hero's band of figures (design v8). Each figure is a fact from the
   catalog; these are only the words under it. */
  stats: {
    platforms: string;
    license: string;
    networkNone: string;
    networkOnRequest: { figure: string; caption: string };
    networkAutomatic: { figure: string; caption: string };
    version: string;
  };
  gallery: { label: string; previous: string; next: string };
  /** The release a capture shows: "Captured at v15.0.0". Said once under the
   hero, and under a showcase only when its release differs. `{version}` is filled in. */
  capturedAt: string;
  pauseVideo: string;
  commandOutput: string;
  releaseNotes: string;
  playVideo: string;
  about: string;
  releases: string;
  privacy: string;
  groups: Record<Line, string>;
  // Home
  productIndex: string;
  homeMetaTitle: string;
  homeTitle: string;
  homeDescription: string;
  homeLead: string;
  featuredTitle: string;
  moreToolsTitle: string;
  /** A family's title and one line; `roles` is each member's step, by slug. */
  families: Record<FamilyId, { title: string; roles: Record<string, string> }>;
  aboutMore: string;
  /** Home's router: each family's members by the step they take (`families`), then the handoffs. */
  jobsTitle: string;
  jobsLead: string;
  handoffsTitle: string;
  /** `{format}` is the file one step hands the next. */
  handoff: string;
  workflows: Record<WorkflowId, { title: string; steps: string[] }>;
  /** The footer's link to /llms.txt, and how an agent reaches a product (`agentAccess`). */
  forAgents: string;
  agentKinds: Record<AgentAccess["kind"], string>;
  agentFilter: string;
  agentShortTags: Record<AgentAccess["kind"], string>;
  jobsMcpSetup: { summary: string; note: string; llmsLink: string };
  productAgent: {
    heading: string;
    mcpComment: string;
    cliComment: string;
    mdComment: string;
    mdLink: string;
  };
  installTabs: { label: string; anyOs: string };
  /** Field names in a product's Markdown page (/<slug>.md), for agents and readers without the page. */
  markdown: {
    kind: string;
    platforms: string;
    license: string;
    version: string;
    released: string;
    network: string;
    stays: string;
    page: string;
    source: string;
    agents: string;
    firstOpen: string;
    changed: string;
    family: string;
    workflows: string;
    capturedAt: string;
  };
  // About
  aboutMetaTitle: string;
  aboutDescription: string;
  aboutEyebrow: string;
  /** `{count}` is the number of products. */
  aboutHeadline: string;
  /** The About share image's line (scripts/og-cards.ts); the page itself has no lede. */
  aboutLead: string;
  aboutFeed: string;
  aboutAnalytics: string;
  // Releases
  releasesMetaTitle: string;
  releasesDescription: string;
  releasesHeadline: string;
  releasesLead: string;
  /** Before a product's earlier releases (tag and date) under its latest one. */
  releasesEarlier: string;
  /** Products without GitHub releases: the Chrome extensions, and source-only tools. */
  releasesUndatedTitle: string;
  releasesUndatedSub: string;
  // Privacy index
  privacyMetaTitle: string;
  privacyDescription: string;
  privacyHeadline: string;
  privacyLead: string;
  privacyColumns: { tool: string; network: string; stays: string };
  privacyLevels: Record<PrivacySummary["network"], string>;
  // Catalog vocabulary: one word for each platform and kind, everywhere.
  products: string;
  allLabel: string;
  /** Names the category chips on Home for assistive tech. */
  filterLabel: string;
  /** Labels a platform tag; `{min}` is the oldest supported version. */
  platforms: Record<"macos" | "windows" | "linux" | "chrome" | "android", { name: string; min: string }>;
  /** What kind of thing it is, by product type. */
  kinds: Record<"cli" | "pi" | "actions" | "desktop" | "mac" | "extension" | "game", string>;
  /** The first-open guide beside the download button for an unnotarized build. */
  firstOpen: {
    summary: string;
    macosOnce: string;
    macosEachRelease: string;
    /** `{version}` is the macOS version the step starts at. */
    macosFrom: string;
    windows: string;
  };
  /** At the end of a product page without a family: up to three products of its line. */
  moreIn: string;
};

export const ui: Record<Locale, Ui> = {
  en: {
    primaryLabel: "Primary",
    footerLabel: "Footer",
    footerFeed: "Releases feed",
    skipLink: "Skip to content",
    homeLabel: "Titpea home",
    sectionDirectory: "Sections",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Selected: copy it",
    spec: {
      label: "Specifications",
      source: "Source",
    },
    stats: {
      platforms: "platforms",
      license: "open-source licence",
      networkNone: "network connections",
      networkOnRequest: { figure: "Opt-in", caption: "online only when you ask" },
      networkAutomatic: { figure: "Online", caption: "connects on its own, see Privacy" },
      version: "latest release",
    },
    gallery: { label: "Screenshots", previous: "Previous", next: "Next" },
    capturedAt: "Captured at {version}",
    pauseVideo: "Pause",
    commandOutput: "Show real output",
    releaseNotes: "Release notes",
    playVideo: "Play",
    about: "About",
    releases: "Releases",
    privacy: "Privacy",
    groups: {
      storage: "Storage",
      agents: "Agents",
      everyday: "Everyday",
      games: "Games",
    },
    productIndex: "One developer",
    homeMetaTitle: "Titpea — Small software by hxddh",
    homeTitle: "Small software, made with care.",
    homeDescription: "Small software by one developer, hxddh: object storage, coding agents, Chrome extensions, games.",
    homeLead: "No accounts, no subscriptions, no telemetry. Each tool is built for one clear job.",
    featuredTitle: "Selected work",
    moreToolsTitle: "Everything",
    families: {
      s3: {
        title: "The S3 kit",
        roles: {
          "s3-turbo-list": "List the bucket",
          "storage-agent-workbench": "Find what needs attention",
          sonde: "See what a program does to S3",
          oprobe: "Profile and prove OpenDAL fixes",
          corecut: "Inspect Parquet, Iceberg, Delta and Lance",
          storageops: "Diagnose in Pi",
          httpmon: "See the real requests",
          lenslet: "Try AWS calls locally",
        },
      },
      agents: {
        title: "Working with agents",
        roles: {
          pulse: "Which one needs you",
          readout: "Read what it writes",
          "agent-radar": "Scheduled research",
          pressrun: "HN briefings and MCP reports",
        },
      },
    },
    aboutMore: "About hxddh",
    jobsTitle: "Start from the job",
    jobsLead: "The storage and agent tools, each by the step it takes.",
    handoffsTitle: "Tools that hand work on",
    handoff: "hands on {format}",
    workflows: {
      bucket: {
        title: "Audit a large bucket",
        steps: [
          "Lists the bucket in parallel into a Parquet dataset.",
          "Loads the Parquet into local SQLite for your questions; a change runs only after you approve it.",
        ],
      },
      briefing: {
        title: "Read Hacker News as a briefing",
        steps: [
          "Keeps a Hacker News briefing in a Markdown file and refreshes it every hour.",
          "Follows the file as it changes and marks what changed since you last read.",
        ],
      },
    },
    forAgents: "For agents (llms.txt)",
    agentKinds: { mcp: "MCP server", json: "JSON output", skill: "Agent skills" },
    agentFilter: "MCP & JSON",
    agentShortTags: { mcp: "MCP", json: "JSON", skill: "Skill" },
    jobsMcpSetup: {
      summary: "Connect the local MCP servers to a coding agent",
      note: "Registers every local MCP server in this catalog with Claude Code.",
      llmsLink: "Read /llms.txt",
    },
    productAgent: {
      heading: "For coding agents",
      mcpComment: "Register the local MCP server in Claude Code",
      cliComment: "Fetch this page as Markdown ({kind}: `{command}`)",
      mdComment: "Fetch this page as Markdown ({kind})",
      mdLink: "Markdown version (.md)",
    },
    installTabs: { label: "Install command by platform", anyOs: "Any OS" },
    markdown: {
      kind: "Kind",
      platforms: "Platforms",
      license: "Licence",
      version: "Version",
      released: "released",
      network: "Network",
      stays: "Where data stays",
      page: "Page",
      source: "Source",
      agents: "For coding agents",
      firstOpen: "First open",
      changed: "What changed in {version}",
      family: "Works with",
      workflows: "Hands work on",
      capturedAt: "captured at {version}",
    },
    aboutMetaTitle: "About Titpea — hxddh",
    aboutDescription:
      "Titpea is one person’s product shelf: object storage, agents, everyday apps, and games, built and released by hxddh.",
    aboutEyebrow: "About Titpea",
    aboutHeadline: "{count} tools, made by one person.",
    aboutLead: "Object storage, coding agents, everyday apps and games.",
    aboutFeed: "Follow releases (Atom)",
    aboutAnalytics: "Page views are counted by Cloudflare Web Analytics: no cookies, no cross-site tracking.",
    releasesMetaTitle: "Releases — Titpea",
    releasesDescription:
      "The latest release of every Titpea tool, newest first: the tag, the date, what changed, and a link to the full notes.",
    releasesHeadline: "What shipped, and when.",
    releasesLead: "The latest version of each tool, newest first.",
    releasesEarlier: "Earlier",
    releasesUndatedTitle: "Without synced releases.",
    releasesUndatedSub:
      "Their releases are not synced from GitHub or PyPI, so they carry no date. The version is the one each page shows.",
    privacyMetaTitle: "Privacy — Titpea",
    privacyDescription:
      "Which Titpea tools go online, when, and to whom, and where each keeps your data, with links to every privacy policy.",
    privacyHeadline: "Which tools go online.",
    privacyLead: "What each tool sends over the network, and where your data stays.",
    privacyColumns: { tool: "Tool", network: "Network", stays: "Where data stays" },
    privacyLevels: { none: "None", onRequest: "Only when you ask", automatic: "Automatic" },
    products: "Products",
    allLabel: "All",
    filterLabel: "Show",
    platforms: {
      macos: { name: "macOS", min: "macOS {min}+" },
      windows: { name: "Windows", min: "Windows {min}+" },
      linux: { name: "Linux", min: "Linux" },
      chrome: { name: "Chrome", min: "Chrome {min}+" },
      android: { name: "Android", min: "Android {min}+" },
    },
    kinds: {
      cli: "CLI",
      pi: "Pi extension",
      actions: "GitHub Actions",
      desktop: "Desktop app",
      mac: "Mac app",
      extension: "Chrome extension",
      game: "Game",
    },
    firstOpen: {
      summary: "Not notarized: how to open it",
      macosOnce: "macOS: the first time, open System Settings → Privacy & Security and click “Open Anyway”.",
      macosEachRelease:
        "macOS: after installing each new version, open System Settings → Privacy & Security and click “Open Anyway” once.",
      macosFrom: "macOS {version} or later",
      windows: "Windows: if SmartScreen stops it, choose “More info”, then “Run anyway”.",
    },
    moreIn: "Also in {line}",
  },
  zh: {
    primaryLabel: "主导航",
    footerLabel: "页脚",
    footerFeed: "发布订阅（英文）",
    skipLink: "跳到主要内容",
    homeLabel: "Titpea 首页",
    sectionDirectory: "目录",
    themeToDark: "切换到深色主题",
    themeToLight: "切换到浅色主题",
    copy: "复制",
    copied: "已复制",
    copyFailed: "已选中，请手动复制",
    spec: { label: "规格", source: "源码" },
    stats: {
      platforms: "个平台",
      license: "开源许可",
      networkNone: "次联网",
      networkOnRequest: { figure: "按需", caption: "只在你要求时联网" },
      networkAutomatic: { figure: "联网", caption: "会自动联网，详见隐私页" },
      version: "最新版本",
    },
    gallery: { label: "截图", previous: "上一张", next: "下一张" },
    capturedAt: "截自 {version}",
    pauseVideo: "暂停",
    commandOutput: "查看实际输出",
    releaseNotes: "发布说明",
    playVideo: "播放",
    about: "关于",
    releases: "发布记录",
    privacy: "隐私",
    groups: {
      storage: "存储",
      agents: "Agent",
      everyday: "日常",
      games: "游戏",
    },
    productIndex: "一个人开发",
    homeMetaTitle: "Titpea — hxddh 的小软件",
    homeTitle: "认真做的小软件",
    homeDescription: "hxddh 一个人开发的小软件：对象存储、编码 Agent、Chrome 扩展、游戏。",
    homeLead: "不建账号，不做订阅，不埋遥测。每款软件只专心做好一件事。",
    featuredTitle: "主要作品",
    moreToolsTitle: "全部作品",
    families: {
      s3: {
        title: "S3 工具组",
        roles: {
          "s3-turbo-list": "列清单",
          "storage-agent-workbench": "找问题",
          sonde: "看程序对 S3 做了什么",
          oprobe: "剖析并证明 OpenDAL 修复",
          corecut: "查 Parquet、Iceberg、Delta 与 Lance",
          storageops: "在 Pi 里排查",
          httpmon: "看实际请求",
          lenslet: "在本机试 AWS 调用",
        },
      },
      agents: {
        title: "和 Agent 一起工作",
        roles: {
          pulse: "谁需要你",
          readout: "读它写的",
          "agent-radar": "定时调研",
          pressrun: "HN 晨报与 Agent 实录",
        },
      },
    },
    aboutMore: "关于 hxddh",
    jobsTitle: "从要做的事开始",
    jobsLead: "存储和 Agent 两套工具，按各自负责的那一步排列。",
    handoffsTitle: "前后衔接的工具",
    handoff: "交出 {format}",
    workflows: {
      bucket: {
        title: "盘点一个大桶",
        steps: [
          "并行列出整个桶，写成 Parquet 数据集。",
          "把 Parquet 载入本地 SQLite 供你提问；任何改动都要你批准后才执行。",
        ],
      },
      briefing: {
        title: "把 Hacker News 当晨报读",
        steps: [
          "把 Hacker News 晨报写进 Markdown 文件，每小时刷新。",
          "文件一变就跟着更新，并标出你上次读过之后改了什么。",
        ],
      },
    },
    forAgents: "给 Agent（llms.txt）",
    agentKinds: { mcp: "MCP 服务器", json: "JSON 输出", skill: "Agent 技能" },
    agentFilter: "支持 Agent",
    agentShortTags: { mcp: "MCP", json: "JSON", skill: "技能" },
    jobsMcpSetup: {
      summary: "一键接入全部本地 MCP 服务器",
      note: "将本目录中的本地 MCP 服务器注册到 Claude Code。",
      llmsLink: "查看 /llms.txt",
    },
    productAgent: {
      heading: "给编码 Agent 用",
      mcpComment: "在 Claude Code 中注册本地 MCP 服务器",
      cliComment: "读取本页 Markdown（{kind}：`{command}`）",
      mdComment: "读取本页 Markdown（{kind}）",
      mdLink: "Markdown 版（.md）",
    },
    installTabs: { label: "按系统切换安装命令", anyOs: "全平台" },
    markdown: {
      kind: "类型",
      platforms: "平台",
      license: "许可",
      version: "版本",
      released: "发布于",
      network: "联网",
      stays: "数据留在哪里",
      page: "页面",
      source: "源码",
      agents: "给编码 Agent 用",
      firstOpen: "首次打开",
      changed: "{version} 更新了什么",
      family: "配合使用",
      workflows: "前后衔接",
      capturedAt: "截自 {version}",
    },
    aboutMetaTitle: "关于 Titpea — hxddh",
    aboutDescription: "Titpea 是一个人的产品架：对象存储、Agent、日常小工具和游戏，由 hxddh 开发并发布。",
    aboutEyebrow: "关于 Titpea",
    aboutHeadline: "一个人做的 {count} 个工具",
    aboutLead: "对象存储、编码 Agent、日常应用和游戏。",
    aboutFeed: "订阅发布（Atom，英文）",
    aboutAnalytics: "访问量由 Cloudflare Web Analytics 统计：不用 cookie，不做跨站追踪。",
    releasesMetaTitle: "发布记录 — Titpea",
    releasesDescription: "Titpea 每个工具的最新发布，最新的在前：版本、日期、更新了什么，以及完整发布说明的链接。",
    releasesHeadline: "最近发布了什么",
    releasesLead: "每个工具的最新版本，最新的在前。",
    releasesEarlier: "更早",
    releasesUndatedTitle: "未自动同步版本的工具",
    releasesUndatedSub: "它们的版本不从 GitHub 或 PyPI 同步，所以没有日期。版本号与各自页面一致。",
    privacyMetaTitle: "隐私 — Titpea",
    privacyDescription: "Titpea 的各个工具什么时候联网、发给谁、数据留在哪里，并链接到各自的隐私政策。",
    privacyHeadline: "哪些工具会联网",
    privacyLead: "每个工具通过网络发送什么，你的数据留在哪里。",
    privacyColumns: { tool: "工具", network: "联网", stays: "数据留在哪里" },
    privacyLevels: { none: "不联网", onRequest: "只在你要求时", automatic: "自动" },
    products: "产品",
    allLabel: "全部",
    filterLabel: "显示",
    platforms: {
      macos: { name: "macOS", min: "macOS {min}+" },
      windows: { name: "Windows", min: "Windows {min}+" },
      linux: { name: "Linux", min: "Linux" },
      chrome: { name: "Chrome", min: "Chrome {min}+" },
      android: { name: "Android", min: "Android {min}+" },
    },
    kinds: {
      cli: "命令行工具",
      pi: "Pi 扩展",
      actions: "GitHub Actions",
      desktop: "桌面应用",
      mac: "Mac 应用",
      extension: "Chrome 扩展",
      game: "游戏",
    },
    firstOpen: {
      summary: "未经公证：首次打开方法",
      macosOnce: "macOS：第一次打开时，到“系统设置 → 隐私与安全性”点“仍要打开”。",
      macosEachRelease: "macOS：每装一个新版本，到“系统设置 → 隐私与安全性”点一次“仍要打开”。",
      macosFrom: "macOS {version} 及以上",
      windows: "Windows：如果 SmartScreen 拦下，点“更多信息”，再点“仍要运行”。",
    },
    moreIn: "{line}类的其他产品",
  },
};
