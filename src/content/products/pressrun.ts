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
      "A Hacker News briefing daemon that keeps bilingual digests in Markdown files, plus an MCP server that gives coding agents HN field reports.",
    eyebrow: "Hacker News briefing CLI",
    headline: "Read Hacker News as a Markdown file in your editor.",
    lead: "A daemon refreshes the Markdown briefing from bilingual digests; tick a box to expand comments, or query HN field reports over MCP.",
    summary: "Hacker News as a Markdown briefing, plus HN field reports for coding agents.",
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
      version: "v0.5.0",
      written: "2026-12-24",
      items: [
        "`pressrun audit` now quotes comments that name the subject, first-hand experience first, and searches all of HN once as well as your archive.",
        'Extra words narrow an ambiguous name: `pressrun audit "uv python"`.',
        "Days missed in the past week are filled in by themselves, and a box ticked during a refresh is no longer lost.",
      ],
    },
    commands: {
      title: "Get started",
      sub: "Install a prebuilt binary from GitHub Releases, checked against its `SHA256SUMS.txt`, or with `cargo install`.",
      items: [
        {
          comment: "Seed 30 days of archives and the Show HN and Daily Papers radar",
          command: "pressrun sync --backfill-days 30 --with-radar",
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
      kicker: "As the README describes it, not captured output",
      status: "sync",
      command: "pressrun sync --backfill-days 30 --with-radar",
      filesLabel: "WRITES",
      files: ["today.md", "archive/YYYY-MM-DD.md", "pressrun.sqlite3"],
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
            body: "Change `[ ]` to `[x]` in any editor and pressrun fetches curated community comments inline, then saves the story to `saved.md`.",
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
            body: "Single-instance lock, clean SQLite shutdown and wake backoff; `service install-launchd` sets it up on macOS.",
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
            asOf: "v0.4.3",
          },
          {
            title: "What tools does the MCP server expose, and can it run offline?",
            body: "`pressrun mcp` serves two Markdown tools over stdio; add `--offline` to answer from your local SQLite archive only.",
            steps: [
              "`hn_skeptic_audit` queries a library, service, URL or CVE (180 days by default).",
              "`hn_recent_radar` lists `all`, `show`, `papers` or `ratioed` threads (14 days by default).",
            ],
            asOf: "v0.4.3",
          },
          {
            title: "Can I read it in Obsidian?",
            body: "Yes. Point `briefings_dir` in `~/.config/pressrun/config.toml` at a folder inside your vault and tick boxes as usual; the `--watch` daemon picks up each save within a second.",
          },
        ],
      },
    ],
  },
  zh: {
    title: "pressrun",
    description:
      "Hacker News 本地晨报守护进程，把双语日报写成 Markdown 文件；附带 MCP Server，为编码 Agent 查 HN 上的踩坑记录。",
    eyebrow: "Hacker News 晨报命令行工具",
    headline: "在你的编辑器里读 Hacker News 晨报",
    lead: "守护进程按双语日报刷新晨报，勾选即展开长评，也可通过 MCP 查 HN 踩坑记录。",
    summary: "Markdown 版 Hacker News 晨报，外加给编码 Agent 的 HN 踩坑核查。",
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
      version: "v0.5.0",
      items: [
        "`pressrun audit` 现在直接引用点名谈到它的评论，亲身经历排在前面；除本地归档外，还会在全 HN 搜一次。",
        '名字有歧义时可以加词限定：`pressrun audit "uv python"`。',
        "过去一周漏掉的日子会自动补齐，刷新时勾选的条目也不再丢失。",
      ],
    },
    commands: {
      title: "开始使用",
      sub: "从 GitHub Releases 下载预编译二进制并用 `SHA256SUMS.txt` 校验，或用 `cargo install` 安装。",
      items: [
        {
          comment: "回填最近 30 天归档，并同步 Show HN 与每日论文雷达",
          command: "pressrun sync --backfill-days 30 --with-radar",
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
      kicker: "按 README 所述，并非实际输出",
      status: "sync",
      command: "pressrun sync --backfill-days 30 --with-radar",
      filesLabel: "写入",
      files: ["today.md", "archive/YYYY-MM-DD.md", "pressrun.sqlite3"],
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
            body: "每篇帖子首次入库时就固定栏目和顺位，之后整点刷新只更新分数和热度徽章。",
          },
          {
            title: "勾选展开长评",
            body: "在任意编辑器里把 `[ ]` 改成 `[x]`，pressrun 就拉取精选长评译文，并把帖子存进 `saved.md`。",
          },
          {
            title: "收藏离线也能读",
            body: "`saved.md` 的每条收藏都带着帖子的社区长评，折叠在一个区块里；在这里取消勾选才会移出收藏。",
          },
          {
            title: "给 Agent 的踩坑核查",
            body: "`hn_skeptic_audit` 引用 HN 上点名谈到某个库、服务、URL 或 CVE 的评论，亲身经历排在前面。",
          },
          {
            title: "新项目雷达",
            body: "`hn_recent_radar` 列出近期 Show HN 新项目、高争议讨论和每日论文，开源仓库排在前面。",
          },
          {
            title: "为后台常驻而设计",
            body: "单实例锁、退出前清理 SQLite、休眠唤醒退避；macOS 用 `service install-launchd` 安装。",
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
            asOf: "v0.4.3",
          },
          {
            title: "MCP 服务提供哪些工具？能离线运行吗？",
            body: "`pressrun mcp` 通过 stdio 提供两个返回 Markdown 的工具；加 `--offline` 仅查询本地 SQLite 归档。",
            steps: [
              "`hn_skeptic_audit` 查询库、服务、URL 或 CVE（默认回溯 180 天）。",
              "`hn_recent_radar` 列出 `all`、`show`、`papers` 或 `ratioed` 讨论（默认 14 天）。",
            ],
            asOf: "v0.4.3",
          },
          {
            title: "能在 Obsidian 里读吗？",
            body: "能。把 `~/.config/pressrun/config.toml` 里的 `briefings_dir` 指向 vault 内的一个文件夹，照常勾选即可；`--watch` 守护进程会在一秒内响应每次保存。",
          },
        ],
      },
    ],
  },
});
