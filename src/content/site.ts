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
  /** Home v9: hero actions, four-line overview, agent hub, velocity ledger and 4-line stage. */
  homeV9: {
    browseCta: string;
    agentsCta: string;
    pulseMore: string;
    trust: [string, string, string, string];
    linesTitle: string;
    linesLead: string;
    lineDescriptions: Record<Line, string>;
    toolCount: string;
    agentFilter: string;
    agentHub: {
      eyebrow: string;
      title: string;
      lead: string;
      tabs: { claude: string; codex: string; llms: string };
    };
    velocity: {
      title: string;
      lead: string;
      all: string;
    };
    stage: {
      label: string;
      meta: string;
      tabs: Record<Line, string>;
      storage: {
        prompt: string;
        pending: string;
        applied: string;
        rolledBack: string;
        approve: string;
        rollback: string;
        inspectRaw: string;
        backToDiff: string;
        awaitingLog: string;
        appliedLog: string;
        rolledBackLog: string;
        openLink: string;
      };
      agents: {
        title: string;
        desc: string;
        guardNote: string;
        allow: string;
        deny: string;
        reset: string;
        waitingSummary: string;
        clearSummary: string;
        allowedState: string;
        deniedState: string;
        blockedState: string;
        waitingState: string;
        returnDisabled: string;
        openLink: string;
      };
      everyday: {
        title: string;
        desc: string;
        now: string;
        reset: string;
        sliderLabel: string;
        openLink: string;
        cities: Array<{ name: string; zone: string }>;
      };
      games: {
        title: string;
        desc: string;
        puzzleTitle: string;
        prompt: string;
        solved: string;
        reset: string;
        openLink: string;
      };
    };
  };
  /** Product page v9: agent connect block, OS install tabs, and workflow kit back-link. */
  productV9: {
    agentConnect: {
      eyebrow: string;
      title: string;
      lead: string;
      kindsLabel: string;
      markdownLabel: string;
      llmsLabel: string;
      snippetMcp: string;
      snippetCli: string;
    };
    installTabsLabel: string;
    installAllLabel: string;
    kitBackLink: Record<FamilyId, string>;
  };
  /** Dedicated workflow kit pages (/kits/s3-triage/, /kits/coding-agents/). */
  kits: {
    navLabel: string;
    eyebrow: string;
    metaTitle: string;
    description: string;
    headline: string;
    lead: string;
    openKit: string;
    stepsTitle: string;
    handoffsTitle: string;
    agentSetupTitle: string;
    agentSetupLead: string;
    allToolsTitle: string;
    markdownTwin: string;
    items: Record<
      FamilyId,
      {
        slug: string;
        title: string;
        metaTitle: string;
        description: string;
        headline: string;
        lead: string;
        whenTitle: string;
        whenPoints: string[];
        setupLabel: string;
        setupCode: string;
      }
    >;
  };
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
    homeV9: {
      browseCta: "Explore all {count} tools",
      agentsCta: "For coding agents",
      pulseMore: "All releases",
      trust: [
        "Local-first · no accounts, no telemetry",
        "{agents} tools with native MCP, JSON or skills",
        "4 lines · {count} focused tools",
        "Built and maintained by one developer",
      ],
      linesTitle: "Four lines, one craft bar",
      linesLead: "Every line follows the same standard: local execution, one clear job, steady maintenance.",
      lineDescriptions: {
        storage: "Parallel S3 listing, traffic recording, lakehouse layout inspection and approval-gated triage.",
        agents: "Menu-bar status lamp for nine coding agents, live Markdown diff reading and hourly briefings.",
        everyday: "Local desktop PDF reader, world clock scrubber, key-hold translation and bookmark search.",
        games: "Offline chess, Go study studio, paper-feel Android Sudoku and a quiet macOS harbour game.",
      },
      toolCount: "{count} tools",
      agentFilter: "Agent-ready",
      agentHub: {
        eyebrow: "For coding agents",
        title: "Your agent in the terminal. Titpea on standby.",
        lead: "Every product page ships a Markdown twin and /llms.txt. Core tools expose native MCP servers, structured JSON output or installable skills.",
        tabs: { claude: "Claude Code", codex: "Codex · Cursor", llms: "llms.txt" },
      },
      velocity: {
        title: "Recent releases",
        lead: "Synced from GitHub and PyPI — the five newest releases across the shelf.",
        all: "All releases",
      },
      stage: {
        label: "Interactive preview across all four product lines",
        meta: "Zero-framework interactive preview · Click to try",
        tabs: {
          storage: "Storage · Storage Agent",
          agents: "Agents · Pulse",
          everyday: "Everyday · World Clock",
          games: "Games · Chessboard",
        },
        storage: {
          prompt: "“Find public buckets and enable PublicAccessBlock without disrupting static assets.”",
          pending: "Pending approval",
          applied: "Applied · HTTP 200",
          rolledBack: "Rolled back",
          approve: "Approve & apply",
          rollback: "Rollback snapshot",
          inspectRaw: "Inspect raw JSON",
          backToDiff: "Back to diff",
          awaitingLog: "Awaiting human diff approval…",
          appliedLog: "Approved · PutPublicAccessBlock applied (snapshot #84a2 saved)",
          rolledBackLog: "Restored snapshot #84a2 · Bucket returned to prior state",
          openLink: "Open Storage Agent",
        },
        agents: {
          title: "Run nine coding agents; see which one needs you.",
          desc: "Listens over a local 0600 Unix socket with zero network connections. Approve Claude Code and OpenCode prompts in place, with destructive-command guardrails.",
          guardNote: "Return disabled on destructive commands",
          allow: "Allow",
          deny: "Deny",
          reset: "Reset",
          waitingSummary: "{count} needs you",
          clearSummary: "All clear · nothing waiting",
          allowedState: "allowed · running",
          deniedState: "denied",
          blockedState: "blocked & denied",
          waitingState: "waiting · 2m",
          returnDisabled: "Return disabled",
          openLink: "Open Pulse",
        },
        everyday: {
          title: "Scrub across time zones without mental math.",
          desc: "Alongside PageWise (local desktop PDF reader), Bilingual key-hold translation, Easier Bookmarks and Douban ratings — zero accounts, zero telemetry.",
          now: "Now",
          reset: "Reset",
          sliderLabel: "Time offset in hours",
          openLink: "Open World Clock",
          cities: [
            { name: "San Francisco", zone: "America/Los_Angeles" },
            { name: "London", zone: "Europe/London" },
            { name: "Singapore", zone: "Asia/Singapore" },
            { name: "Tokyo", zone: "Asia/Tokyo" },
          ],
        },
        games: {
          title: "Offline board games and a harbour town, zero ads.",
          desc: "Includes Chessboard, Goban Studio, Goban, Paper Sudoku for Android, and the quiet macOS harbour-town simulation World Machine.",
          puzzleTitle: "Chessboard · Mate in 1",
          prompt: "White to mate in 1: select the queen on f6, then move to g7.",
          solved: "1. Qg7# Checkmate.",
          reset: "Reset",
          openLink: "Open Chessboard",
        },
      },
    },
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
    productV9: {
      agentConnect: {
        eyebrow: "For coding agents",
        title: "Drive {title} from your agent",
        lead: "Connect directly from Claude Code, Codex, Cursor or any MCP/CLI agent, or fetch the Markdown twin generated from this page.",
        kindsLabel: "Agent interfaces",
        markdownLabel: "Read Markdown twin",
        llmsLabel: "Browse /llms.txt",
        snippetMcp: "MCP setup",
        snippetCli: "Agent entry",
      },
      installTabsLabel: "Install method by platform",
      installAllLabel: "Any OS",
      kitBackLink: {
        s3: "Open the S3 Triage Kit",
        agents: "Open the Coding-Agent Cockpit Kit",
      },
    },
    kits: {
      navLabel: "Kits",
      eyebrow: "Workflow kits",
      metaTitle: "Workflow Kits — Titpea",
      description:
        "Focused local tools composed into repeatable pipelines for S3 storage triage and coding-agent workflows.",
      headline: "Small tools that hand work on",
      lead: "Each tool does one clear job locally and writes plain files (Parquet, traces, Markdown) the next tool reads directly.",
      openKit: "Open kit guide",
      stepsTitle: "Tools in order",
      handoffsTitle: "File handoffs",
      agentSetupTitle: "Wire the kit into your agent",
      agentSetupLead:
        "Register the MCP servers or fetch the Markdown twins so your coding agent drives the same local pipeline.",
      allToolsTitle: "Every tool in this kit",
      markdownTwin: "Markdown twin",
      items: {
        s3: {
          slug: "s3-triage",
          title: "S3 Triage Kit",
          metaTitle: "S3 Triage Kit — Titpea",
          description:
            "List huge buckets into Parquet, inspect lakehouse layouts, trace S3 traffic, prove OpenDAL fixes and approve changes safely.",
          headline: "From slow S3 buckets to proven fixes",
          lead: "Eight local tools that share Parquet datasets, trace files and MCP interfaces—never handing AWS credentials to a hosted service.",
          whenTitle: "Built for three recurring jobs",
          whenPoints: [
            "Audit multi-million-object buckets in seconds with s3-turbo-list, then query and fix issues through Storage Agent's approval diff.",
            "Record what any SDK or app actually sends to S3 with sonde or httpmon, and prove OpenDAL layer tuning with oprobe.",
            "Inspect Parquet, Iceberg, Delta and Lance layout health with Corecut before committing to a rewrite.",
          ],
          setupLabel: "Claude Code · MCP + index",
          setupCode:
            "# Register the local storage MCP servers\nclaude mcp add storage-agent -- storage-agent --mcp\nclaude mcp add corecut -- corecut mcp\nclaude mcp add httpmon -- httpmon mcp\n\n# Inspect full machine-readable catalog\ncurl -s https://titpea.com/llms.txt",
        },
        agents: {
          slug: "coding-agents",
          title: "Coding-Agent Cockpit",
          metaTitle: "Coding-Agent Cockpit Kit — Titpea",
          description:
            "Watch nine coding agents from one menu-bar lamp, read Markdown diffs live, run scheduled research and pull HN briefings.",
          headline: "Run several coding agents without losing track",
          lead: "Four calm local tools for watching permission prompts, reading what agents write, and feeding structured briefings back into your terminal.",
          whenTitle: "Built for parallel agent sessions",
          whenPoints: [
            "Keep Pulse in the macOS menu bar so one quiet status lamp tells you which agent is waiting for approval.",
            "Open Readout on your plan and draft Markdown files to track exact changes since your last read.",
            "Use pressrun and Agent Radar to keep hourly Hacker News briefings and scheduled research inside local Markdown.",
          ],
          setupLabel: "MCP + Markdown pipeline",
          setupCode:
            "# Add pressrun's local MCP server for HN field reports\nclaude mcp add pressrun -- pressrun mcp\n\n# Read agent tool specs directly as Markdown\ncurl -s https://titpea.com/pulse.md\ncurl -s https://titpea.com/readout.md",
        },
      },
    },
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
    homeV9: {
      browseCta: "浏览全部 {count} 款作品",
      agentsCta: "给编码 Agent 接入",
      pulseMore: "全部发布记录",
      trust: [
        "本地运行 · 不建账号，不埋遥测",
        "{agents} 款工具支持 MCP、JSON 或技能",
        "4 条产品线 · {count} 款专注软件",
        "一个人持续维护 · 源码开放",
      ],
      linesTitle: "四条产品线，同一把标尺",
      linesLead: "每条线都遵循同一套标准：本地运行、专心做好一件事、持续维护。",
      lineDescriptions: {
        storage: "S3 并行列桶、流量诊断、湖仓布局体检与审批式排查。",
        agents: "多 Agent 菜单栏状态灯、实时文件变更阅读与定时晨报。",
        everyday: "本地桌面 PDF 阅读器、时区滑块、按键双语对照与书签检索。",
        games: "离线国际象棋、围棋研究台、纸感数独本与 macOS 海港小镇。",
      },
      toolCount: "{count} 款",
      agentFilter: "支持 Agent",
      agentHub: {
        eyebrow: "给编码 Agent 用",
        title: "Agent 在终端里，Titpea 随时待命",
        lead: "每个产品页都同步生成 Markdown 镜像与 /llms.txt；多款核心工具原生支持 MCP、JSON 输出或 Agent 技能。",
        tabs: { claude: "Claude Code", codex: "Codex · Cursor", llms: "llms.txt" },
      },
      velocity: {
        title: "近期发布",
        lead: "同步自 GitHub 与 PyPI，按时间列出最近更新的五款工具。",
        all: "全部发布记录",
      },
      stage: {
        label: "四条产品线交互预览",
        meta: "原生零框架交互 · 点击即可体验",
        tabs: {
          storage: "存储 · Storage Agent",
          agents: "Agent · Pulse",
          everyday: "日常 · World Clock",
          games: "游戏 · Chessboard",
        },
        storage: {
          prompt: "“找出公开暴露的存储桶，并在不影响静态资源的前提下开启公开访问拦截。”",
          pending: "等待批准",
          applied: "已应用 · HTTP 200",
          rolledBack: "已回滚",
          approve: "批准并执行",
          rollback: "一键回滚",
          inspectRaw: "查看原始 JSON",
          backToDiff: "返回差异视图",
          awaitingLog: "等待人工审阅前后差异…",
          appliedLog: "已批准执行并保存快照 #84a2",
          rolledBackLog: "已按快照 #84a2 恢复到修改前状态",
          openLink: "打开 Storage Agent",
        },
        agents: {
          title: "同时跑九个编码 Agent，一眼看清谁需要你",
          desc: "在本机 0600 Unix Socket 接收钩子事件，不联网。支持就地批准 Claude Code 与 OpenCode 请求，对破坏性命令禁用回车放行。",
          guardNote: "破坏性命令自动禁用回车键",
          allow: "批准",
          deny: "拒绝",
          reset: "重置",
          waitingSummary: "{count} 个待处理",
          clearSummary: "全部顺畅 · 无需介入",
          allowedState: "已批准 · 运行中",
          deniedState: "已拒绝",
          blockedState: "已拦截并拒绝",
          waitingState: "等待中 · 2 分钟",
          returnDisabled: "已禁用回车",
          openLink: "打开 Pulse",
        },
        everyday: {
          title: "拖动时间滑块，跨时区约会不再心算",
          desc: "同产品线还包括本地桌面 PDF 阅读器 PageWise、按键浮现的双语对照扩展 Bilingual、书签检索与豆瓣评分卡片。",
          now: "现在",
          reset: "重置",
          sliderLabel: "时间偏移（小时）",
          openLink: "打开 World Clock",
          cities: [
            { name: "旧金山", zone: "America/Los_Angeles" },
            { name: "伦敦", zone: "Europe/London" },
            { name: "新加坡", zone: "Asia/Singapore" },
            { name: "东京", zone: "Asia/Tokyo" },
          ],
        },
        games: {
          title: "没有广告与体力条的离线棋盘与海港小镇",
          desc: "涵盖国际象棋 Chessboard、围棋研究台 Goban Studio、静谧围棋盘 Goban、纸感数独本 Paper Sudoku 与 macOS 海港小镇 World Machine。",
          puzzleTitle: "Chessboard · 白先一步杀",
          prompt: "点击 f6 上的白后，走到 g7 将死黑王。",
          solved: "1. Qg7# 将死。",
          reset: "重置",
          openLink: "打开 Chessboard",
        },
      },
    },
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
    productV9: {
      agentConnect: {
        eyebrow: "给编码 Agent 接入",
        title: "让 Agent 直接调用 {title}",
        lead: "可直接在 Claude Code、Codex、Cursor 或其他支持 MCP/命令行的 Agent 中接入，也可读取本页生成的 Markdown 镜像。",
        kindsLabel: "Agent 接口方式",
        markdownLabel: "读取 Markdown 镜像",
        llmsLabel: "查看 /llms.txt",
        snippetMcp: "MCP 配置",
        snippetCli: "Agent 入口",
      },
      installTabsLabel: "按系统切换安装命令",
      installAllLabel: "全平台",
      kitBackLink: {
        s3: "查看 S3 排障套件指南",
        agents: "查看编码 Agent 驾驶舱指南",
      },
    },
    kits: {
      navLabel: "套件",
      eyebrow: "工作流套件",
      metaTitle: "工作流套件 — Titpea",
      description: "把专注的本地小工具按步骤串联起来，完成 S3 存储排障与多编码 Agent 协同工作。",
      headline: "彼此交接的小工具组合",
      lead: "每款工具都在本机专心做好一步，并写出 Parquet、追踪记录或 Markdown，交由下一步直接读取。",
      openKit: "查看套件指南",
      stepsTitle: "按步骤使用",
      handoffsTitle: "文件交接链路",
      agentSetupTitle: "一键接入编码 Agent",
      agentSetupLead: "注册本地 MCP 服务器或读取各工具的 Markdown 镜像，让 Agent 沿同一条本地链路协作。",
      allToolsTitle: "套件内的全部工具",
      markdownTwin: "Markdown 镜像",
      items: {
        s3: {
          slug: "s3-triage",
          title: "S3 排障套件",
          metaTitle: "S3 排障套件 — Titpea",
          description: "并行列桶为 Parquet、体检湖仓布局、录下真实 S3 请求、验证 OpenDAL 改动并经人工审批安全变更。",
          headline: "从慢桶排查到已验证的修复",
          lead: "八款本地工具通过 Parquet、追踪文件与 MCP 衔接，全程不把云端凭证交给任何托管服务。",
          whenTitle: "覆盖三类高频排障任务",
          whenPoints: [
            "用 s3-turbo-list 秒级并行列出数百万对象，再交给 Storage Agent 在人工审阅差异后安全修改。",
            "用 sonde 或 httpmon 录下程序实际发往 S3 的每次请求，再用 oprobe 对 OpenDAL 调优做 A/B 实测验证。",
            "用 Corecut 体检 Parquet、Iceberg、Delta 与 Lance 布局健康度，在重写前看清读写放大。",
          ],
          setupLabel: "Claude Code · MCP 与索引",
          setupCode:
            "# 注册本地存储 MCP 服务器\nclaude mcp add storage-agent -- storage-agent --mcp\nclaude mcp add corecut -- corecut mcp\nclaude mcp add httpmon -- httpmon mcp\n\n# 读取全站机器可读索引\ncurl -s https://titpea.com/llms.txt",
        },
        agents: {
          slug: "coding-agents",
          title: "编码 Agent 驾驶舱",
          metaTitle: "编码 Agent 驾驶舱 — Titpea",
          description: "用一盏菜单栏状态灯盯住九款编码 Agent，实时对比 Markdown 改动，并自动汇总定时调研与 HN 晨报。",
          headline: "并行运行多个 Agent 也不丢上下文",
          lead: "四款克制的本地工具：盯住等待审批的会话、看清刚写出的改动，并把结构化简报交回终端。",
          whenTitle: "适合多会话并行开发",
          whenPoints: [
            "把 Pulse 留在 macOS 菜单栏，一盏安静的状态灯就能看出哪一个 Agent 正在等你批准。",
            "用 Readout 打开计划书和文档，实时高亮自你上次阅读以来新增与改动的内容。",
            "用 pressrun 与 Agent Radar 把每小时更新的 Hacker News 晨报和定时调研写进本地 Markdown。",
          ],
          setupLabel: "MCP 与 Markdown 链路",
          setupCode:
            "# 添加 pressrun 本地 MCP 服务器\nclaude mcp add pressrun -- pressrun mcp\n\n# 直接以 Markdown 读取工具文档\ncurl -s https://titpea.com/zh/pulse.md\ncurl -s https://titpea.com/zh/readout.md",
        },
      },
    },
  },
};
