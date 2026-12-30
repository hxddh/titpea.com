import { defineProduct } from "../schema";

export default defineProduct({
  slug: "agent-radar",
  line: "agents",
  type: "actions",
  platforms: [],
  license: "MIT",
  repo: "hxddh/agent-radar",
  icon: "/assets/icons/agent-radar.webp",
  og: "/assets/og-agent-radar.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "Agent Radar",
    description: "Scheduled research on the agent industry, with sourced Markdown briefs and watchlists saved in Git.",
    eyebrow: "Scheduled Markdown research",
    headline: "Get sourced briefs on AI agents, kept in Git.",
    lead: "On a GitHub Actions schedule, a model drafts Markdown reports from public sources. Every change stays in Git.",
    summary: "Sourced Markdown briefs on AI agents, written on a schedule.",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/hxddh/agent-radar",
    },
    secondaryCta: {
      label: "Quick start",
      href: "https://github.com/hxddh/agent-radar#cli-usage",
    },
    privacy: {
      network: "automatic",
      networkNote:
        "Scheduled GitHub Actions runs fetch public sources and send them to the AI model service you configure.",
      stays: "Reports, telemetry and run logs are committed to your own repository; model keys are repository secrets.",
    },
    stack: ["Python", "GitHub Actions"],
    releaseHighlights: {
      version: "v0.27.0",
      written: "2026-12-29",
      items: [
        "The daily is now written from pages it has read, not from their titles. A fact stays only if its quote is on the page.",
        "A quiet day makes a short report. Links it could not open are listed as not read.",
        "A link covered in the last 14 days is not reported again.",
      ],
    },
    commands: {
      title: "Get started",
      sub: "Run the commands from a clone of the repository. They need Python 3.10 or later and only its standard library.",
      items: [
        {
          comment: "Create the Markdown files",
          command: "python scripts/agent_radar.py init",
        },
        {
          comment: "Create or add to today’s daily note",
          command: "python scripts/agent_radar.py daily",
        },
      ],
    },
    visual: {
      kind: "terminalBrief",
      label: "Agent Radar",
      kicker: "Captured output",
      command: "python scripts/agent_radar.py init",
      filesLabel: "CREATED",
      files: ["radar.md", "agent-watchlist.md", "user-field-notes.md", "playbook.md", "storage-angle.md"],
      briefLabel: "radar.md in the repository · 2026-09-29",
      brief: "1. AI Agents are moving from chat and IDE autocomplete toward task-based execution.",
      footnotes: ["Markdown-first · GitHub Actions", "checks before commit · gaps labeled in Git"],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Research loop",
        label: "What the Markdown files hold",
        items: [
          { title: "Current thesis", body: "In `radar.md`: the current view, how it changed, and open questions." },
          { title: "Watchlist", body: "Mainstream and emerging agents, each source graded from Strong to None." },
          {
            title: "Field notes",
            body: "Real user workflows, complaints, tricks and failures, plus a playbook of reusable patterns.",
          },
          {
            title: "The storage angle",
            body: "`storage-angle.md` collects what agents ask of storage: workspaces, sandboxes, snapshots, checkpoints, artifacts, logs and replay.",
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
            title: "Does it need paid search?",
            body: "No. It collects from free public sources and calls no paid search service; you choose the AI model service.",
            steps: [
              "The setup pinned in the workflow uses GPT-5 Mini to screen sources and draft reports.",
              "Its first run in version 0.27 works out to about $5 a month; it has since been set to use less, which is not measured yet.",
              "Its fallback models are free ones.",
            ],
          },
          {
            title: "Where does it run?",
            body: "On GitHub Actions, daily, weekly and monthly, with reports in English and Chinese. You can also run it on your own computer.",
          },
          {
            title: "Can the daily report be wrong?",
            body: "Yes, but each fact must quote a page it read, and each number must be in that quote; what fails is dropped. The checks do not notice what was left out.",
            asOf: "v0.27.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Agent Radar",
    description: "定时整理 Agent 产业动态，把带来源的 Markdown 报告与观察名单保存在 Git 中。",
    eyebrow: "定时 Markdown 调研",
    headline: "定时生成带来源的 Agent 调研报告",
    lead: "GitHub Actions 定时运行，模型从公开来源起草 Markdown 报告，每次改动都留在 Git 里。",
    summary: "GitHub Actions 定时运行，写出带来源的调研报告。",
    primaryCta: {
      label: "查看 GitHub",
      href: "https://github.com/hxddh/agent-radar",
    },
    secondaryCta: {
      label: "快速开始",
      href: "https://github.com/hxddh/agent-radar#cli-usage",
    },
    privacy: {
      network: "automatic",
      networkNote: "GitHub Actions 定时运行，抓取公开来源，交给你配置的 AI 模型服务。",
      stays: "报告、遥测和运行日志提交到你自己的仓库；模型密钥存为仓库 secret。",
    },
    stack: ["Python", "GitHub Actions"],
    releaseHighlights: {
      version: "v0.27.0",
      items: [
        "日报现在读过网页才写，不再只凭标题。引文在原网页里找不到的，就删掉。",
        "没什么新闻的日子，日报就短；打不开的链接会单独列出，注明没读过。",
        "14 天内报道过的链接，不再重复出现。",
      ],
    },
    commands: {
      title: "开始使用",
      sub: "在仓库的克隆目录里运行这些命令，只需要 Python 3.10 及以上版本和它的标准库。",
      items: [
        {
          comment: "生成 Markdown 文件",
          command: "python scripts/agent_radar.py init",
        },
        {
          comment: "新建或续写今天的日报",
          command: "python scripts/agent_radar.py daily",
        },
      ],
    },
    visual: {
      kind: "terminalBrief",
      label: "Agent Radar",
      kicker: "实际输出",
      command: "python scripts/agent_radar.py init",
      filesLabel: "已创建",
      files: ["radar.md", "agent-watchlist.md", "user-field-notes.md", "playbook.md", "storage-angle.md"],
      briefLabel: "仓库里的 radar.md · 2026-09-29",
      brief: "1. AI Agents are moving from chat and IDE autocomplete toward task-based execution.",
      footnotes: ["Markdown 优先 · GitHub Actions", "提交前校验 · 缺口在 Git 里标明"],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "研究循环",
        label: "Markdown 文件里记了什么",
        items: [
          { title: "当前论点", body: "`radar.md` 写当前判断、判断怎么变了，以及待解的问题。" },
          { title: "观察名单", body: "主流与新兴 Agent，每个来源按强度从 Strong 到 None 分级。" },
          { title: "现场笔记", body: "真实用户的工作流、抱怨、技巧和失败，以及可复用的做法。" },
          {
            title: "存储视角",
            body: "`storage-angle.md` 汇总 Agent 对存储的需求：工作区、沙箱、快照、检查点、产物、日志和回放。",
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
            title: "需要付费搜索吗？",
            body: "不需要。它只从免费公开来源收集，不调用付费搜索服务；AI 模型服务由你选择。",
            steps: [
              "工作流里固定的配置用 GPT-5 Mini 筛选来源、起草报告。",
              "0.27 版首次运行折合每月约 5 美元；之后调低了用量，省下多少还没测。",
              "备用模型都是免费模型。",
            ],
          },
          {
            title: "在哪里运行？",
            body: "在 GitHub Actions 上。日报、周报和月报都是中英双语，中文写得太少时会重写或注明；也可以在本地运行。",
          },
          {
            title: "日报会写错吗？",
            body: "会，但每条事实都要引用它读过的网页，数字也要在引文里，对不上的就删掉。漏掉了什么，它查不出来。",
            asOf: "v0.27.0",
          },
        ],
      },
    ],
  },
});
