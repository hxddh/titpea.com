import { defineProduct } from "../schema";

export default defineProduct({
  slug: "pressrun",
  line: "agents",
  type: "cli",
  platforms: [{ id: "macos" }, { id: "linux" }],
  license: "MIT",
  repo: "hxddh/pressrun",
  icon: "/assets/icons/pressrun.webp",
  agentAccess: [{ kind: "mcp", command: "pressrun mcp" }],
  og: "/assets/og-pressrun.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "pressrun",
    description:
      "Keeps a bilingual Hacker News briefing in Markdown files and refreshes it every hour. Its MCP server gives coding agents field reports from HN.",
    eyebrow: "Hacker News briefing CLI",
    headline: "Read Hacker News as a Markdown file in your editor.",
    lead: "It refreshes the briefing every hour. Tick a box to read the comments, or let your coding agent look up field reports on HN.",
    summary: "Hacker News as a Markdown briefing, for you and your agents.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/pressrun/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/pressrun",
    },
    privacy: {
      network: "automatic",
      networkNote:
        "While it syncs, it fetches digests from Zeli, and stories or comments Zeli lacks from the HN Algolia API; `--offline` keeps `audit`, `radar` and MCP local.",
      stays: "On your machine: a local SQLite store and the Markdown files in your briefings folder.",
    },
    stack: ["Rust", "MCP"],
    releaseHighlights: {
      version: "v1.2.1",
      written: "2026-12-29",
      items: [
        "`audit` prefers comments that spell a name with the capitals you typed, so `Linear` no longer returns linear algebra.",
        "A story that Zeli never translates is no longer checked after two weeks, and its block says so.",
        "Two rare ways to lose a tick, or a bookmark you removed, are closed.",
      ],
    },
    commands: {
      title: "Get started",
      sub: "Install a prebuilt binary from GitHub Releases, checked against its `SHA256SUMS.txt`, or with `cargo install`.",
      items: [
        {
          comment: "Write `today.md`, then keep it fresh",
          command: "pressrun",
        },
        {
          comment: "Field reports for a library",
          command: 'pressrun audit "rust/tokio" --days 90',
        },
        {
          comment: "Recent Show HN launches",
          command: "pressrun radar --kind show --days 14",
        },
      ],
    },
    visual: {
      kind: "terminalBrief",
      label: "pressrun",
      kicker: "Drawn from the README",
      command: "pressrun",
      filesLabel: "WRITES",
      files: ["today.md", "saved.md", "pressrun.sqlite3"],
      briefLabel: "Under each story in today.md",
      brief: "- [ ] 展开社区高赞长评 #hn-{id}",
      footnotes: ["Zeli digests · HN Algolia fallback", "local SQLite · any Markdown editor"],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "A briefing you read and tick",
        items: [
          {
            title: "Stories stay where they landed",
            body: "Each story’s section and position are fixed when it first arrives, so hourly refreshes never move what you are reading.",
          },
          {
            title: "Tick to expand comments",
            body: "Change `[ ]` to `[x]` in any editor. pressrun fetches the best comments, the originals until they are translated, and saves the story to `saved.md`.",
          },
          {
            title: "Bookmarks that read offline",
            body: "Each `saved.md` entry keeps the story’s comments in a collapsed block; unchecking it there removes the bookmark.",
          },
          {
            title: "Field reports for agents",
            body: "`hn_skeptic_audit` quotes HN comments that name a library, service, URL or CVE, first-hand experience first.",
          },
          {
            title: "A radar of new launches",
            body: "`hn_recent_radar` lists recent Show HN launches, ratioed threads and Daily Papers, open-source repositories first.",
          },
          {
            title: "Built to run unattended",
            body: "Only one copy runs, it closes its database cleanly, and it holds back after the computer wakes. On macOS, `service install-launchd` starts it at login.",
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
            title: "What language is the briefing in?",
            body: "Chinese: each story shows Zeli’s Chinese title and summary, with the original English title under it. A story with no Chinese version falls back to English.",
            asOf: "v1.2.1",
          },
          {
            title: "Which tools does the MCP server have, and do they work offline?",
            body: "`pressrun mcp` has two, and both answer in Markdown. With `--offline` they use only what is already on your machine.",
            steps: [
              "`hn_skeptic_audit` queries a library, service, URL or CVE (180 days by default).",
              "`hn_recent_radar` lists `all`, `show`, `papers` or `ratioed` threads (14 days by default).",
            ],
            asOf: "v1.2.1",
          },
          {
            title: "Can I read it in Obsidian?",
            body: "Yes. Point `briefings_dir` in `~/.config/pressrun/config.toml` at a folder inside your vault and tick boxes as usual; a running pressrun picks up each save within a second.",
          },
        ],
      },
    ],
  },
  zh: {
    title: "pressrun",
    description:
      "把 Hacker News 写成双语晨报，存成 Markdown 文件，每小时刷新。编码 Agent 还能通过它的 MCP 服务，查 HN 上的踩坑经验。",
    eyebrow: "Hacker News 晨报命令行工具",
    headline: "在你的编辑器里读 Hacker News 晨报",
    lead: "晨报每小时刷新，勾一下就展开评论。编码 Agent 也能用它查 HN 上的踩坑经验。",
    summary: "Hacker News 的 Markdown 晨报，也供编码 Agent 查踩坑经验。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/pressrun/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/pressrun",
    },
    privacy: {
      network: "automatic",
      networkNote:
        "同步时从 Zeli 拉取日报，Zeli 缺的帖子和评论从 HN Algolia API 补齐；`audit`、`radar` 和 MCP 加 `--offline` 只用本地数据。",
      stays: "都在本机：本地 SQLite 数据库，以及晨报文件夹里的 Markdown 文件。",
    },
    stack: ["Rust", "MCP"],
    releaseHighlights: {
      version: "v1.2.1",
      items: [
        "`audit` 会优先找大小写和你输入的一致的评论，查 `Linear` 不再搜出线性代数。",
        "Zeli 一直没翻译的帖子，两周后不再反复查，并会在那里写明。",
        "补上了两处少见的漏洞：勾选没被发现，或移出的收藏又回来。",
      ],
    },
    commands: {
      title: "开始使用",
      sub: "从 GitHub Releases 下载，用 `SHA256SUMS.txt` 校验；或者用 `cargo install` 安装。",
      items: [
        {
          comment: "写好 `today.md`，并持续刷新",
          command: "pressrun",
        },
        {
          comment: "查某个库的踩坑记录",
          command: 'pressrun audit "rust/tokio" --days 90',
        },
        {
          comment: "近期 Show HN 新项目",
          command: "pressrun radar --kind show --days 14",
        },
      ],
    },
    visual: {
      kind: "terminalBrief",
      label: "pressrun",
      kicker: "据 README 绘制",
      command: "pressrun",
      filesLabel: "写入",
      files: ["today.md", "saved.md", "pressrun.sqlite3"],
      briefLabel: "today.md 里每篇帖子下方",
      brief: "- [ ] 展开社区高赞长评 #hn-{id}",
      footnotes: ["Zeli 双语日报 · HN Algolia 兜底", "本地 SQLite · 任意 Markdown 编辑器"],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "能读也能勾选的晨报",
        items: [
          {
            title: "阅读位置不乱跳",
            body: "每篇帖子第一次出现时就定好栏目和位置，之后每小时刷新只改分数和热度。",
          },
          {
            title: "勾选展开长评",
            body: "在任意编辑器里把 `[ ]` 改成 `[x]`，pressrun 就取来精选评论，还没译好的先给原文，并把帖子存进 `saved.md`。",
          },
          {
            title: "收藏离线也能读",
            body: "`saved.md` 里的每条收藏都带着评论，折叠起来。想移出收藏，就在这里取消勾选。",
          },
          {
            title: "给 Agent 的踩坑核查",
            body: "`hn_skeptic_audit` 找出 HN 上点名谈到某个库、服务、URL 或 CVE 的评论，亲身经历排在前面。",
          },
          {
            title: "新项目雷达",
            body: "`hn_recent_radar` 列出最近的 Show HN 新项目、争议大的讨论和每日论文，开源的排在前面。",
          },
          {
            title: "放在后台，不用管",
            body: "同时只运行一个，退出时收好数据库，电脑唤醒后不会一拥而上地请求。macOS 上用 `service install-launchd` 设为登录时启动。",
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
            title: "晨报是什么语言？",
            body: "中文：每篇帖子显示 Zeli 的中文标题和摘要，下方附英文原标题；没有中文版本的帖子显示英文。",
            asOf: "v1.2.1",
          },
          {
            title: "MCP 服务有哪些工具？离线能用吗？",
            body: "两个，都返回 Markdown。加 `--offline` 就只查本机已有的内容。",
            steps: [
              "`hn_skeptic_audit` 查询库、服务、URL 或 CVE（默认回溯 180 天）。",
              "`hn_recent_radar` 列出 `all`、`show`、`papers` 或 `ratioed` 讨论（默认 14 天）。",
            ],
            asOf: "v1.2.1",
          },
          {
            title: "能在 Obsidian 里读吗？",
            body: "能。把 `~/.config/pressrun/config.toml` 里的 `briefings_dir` 指向 vault 内的一个文件夹，照常勾选即可；运行中的 pressrun 会在一秒内响应每次保存。",
          },
        ],
      },
    ],
  },
});
