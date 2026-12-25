import { defineProduct } from "../schema";

export default defineProduct({
  slug: "storage-agent-workbench",
  line: "storage",
  type: "desktop",
  platforms: [{ id: "macos" }, { id: "windows" }, { id: "linux" }],
  license: "Apache-2.0",
  repo: "hxddh/storage-agent-workbench",
  icon: "/assets/icons/storage-agent-workbench.webp",
  agentAccess: [{ kind: "mcp", command: "storage-agent --mcp" }],
  og: "/assets/og-storage-agent-workbench.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "Storage Agent",
    description:
      "A local desktop agent for S3 storage and the AWS account around it: ask in plain words; it reads, and changes a setting only after you approve the diff.",
    eyebrow: "Object storage agent",
    headline: "Find S3 problems; nothing changes until you approve.",
    lead: "Ask in plain words across 16 AWS services. Every read shows its raw response, and every write waits for your diff approval.",
    summary: "An agent for S3 and the account around it; it reads, and a change runs only when you approve it.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/storage-agent-workbench/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    privacy: {
      network: "automatic",
      networkNote:
        "Requests go to the model, MCP and storage endpoints you configure, and to a public host the agent probes; packaged builds check GitHub Releases for updates.",
      stays:
        "Keys in the system keychain or an encrypted file; tasks in SQLite and workspace files on this machine; no telemetry.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v45.0.0",
      written: "2026-12-15",
      items: [
        "Any write with a matching read can now be snapshotted and proposed for approval, with one-click rollback on registered pairs.",
        "Follows v44: connect external MCP servers, run a sandboxed `shell` command with account credentials, and delegate background sub-tasks.",
        "View sizes, datasets and the 16k window floor are gone—models down to 4,096 tokens now adapt compaction automatically.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-change-en.webp",
        alt: "Storage Agent after “Block public access on web-assets”: a card titled s3 PutPublicAccessBlock on web-assets, waiting for you, with the reason, the setting now (none) beside the setting after the change, and Approve and Reject.",
        width: 2360,
        height: 1440,
      },
      caption: "On a test S3 server, answered by a demo model.",
      asOf: "v45.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-read-en.webp",
        alt: "The question “Which buckets are public?”, five reads listed with their times, GetBucketPolicyStatus for web-assets opened on its request and the response IsPublic: true, and the answer “web-assets is public” with a citation.",
        width: 2360,
        height: 1440,
        asOf: "v45.0.0",
        title: "Every answer links to its reads",
        body: "Press a citation and the read behind it opens, with the call that was made and what the service returned.",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Account-wide, changes on approval",
        items: [
          {
            title: "Sixteen AWS services, raw traces",
            body: "Reads S3, IAM, KMS, CloudTrail, Config, CloudFront, Security Hub and GuardDuty; credential-handout calls are blocked.",
          },
          {
            title: "Snapshots with rollback",
            body: "`change` captures current state before proposing a diff card; registered bucket edits roll back in one click.",
          },
          {
            title: "Bulk checks in QuickJS and SQLite",
            body: "Run offline QuickJS over thousands of objects, or query logs, S3 Inventory, CSV, JSON and Parquet in local SQLite.",
          },
          {
            title: "External MCP and sandboxed shell",
            body: "Attach external MCP servers under one audit layer, run a scoped `shell` command, or expose `storage-agent --mcp`.",
          },
          {
            title: "Workspace, schedules and delegation",
            body: "Notes, skills, datasets and scripts live in a local folder; run token-capped schedules or parallel sub-investigations.",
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
            title: "Does it need a model?",
            body: "Yes. Every read goes through the agent, so without a model the window asks you to set one up.",
            steps: [
              "OpenAI, Anthropic or any OpenAI-compatible endpoint works.",
              "Models already running in Ollama or LM Studio are one click away.",
            ],
            asOf: "v45.0.0",
          },
          {
            title: "Will a small local model work?",
            body: "Yes, from a 4,096-token window upward, though investigation depth still depends on the model.",
            steps: [
              "On smaller windows, deferred tools stay behind `tool_search` and compaction, reply ceilings and result chunks scale to the reported window.",
              "A local server defaults to whatever context length it advertises; raise it in Ollama or LM Studio for broader multi-bucket runs.",
              "The release notes carry a fake-model harness smoke test, not an answer-quality benchmark.",
            ],
            asOf: "v45.0.0",
          },
          {
            title: "Does it watch my account?",
            body: "Only when you ask it to. A watch you set runs as a schedule in its own task and stops at its token budget when nobody is watching; otherwise it reads only while you ask.",
            asOf: "v45.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Storage Agent",
    description:
      "面向 S3 兼容存储与所在 AWS 账号的本地桌面 Agent：用平常的话提问，它只读调查并展示原始返回，任何改动都等你批准差异后再执行。",
    eyebrow: "对象存储 Agent",
    headline: "排查 S3 问题，任何改动都等你批准",
    lead: "用平常的话跨 16 个 AWS 服务提问。每步都可展开原始返回，每次写入都先审差异再执行。",
    summary: "S3 排查 Agent，覆盖存储所在的整个账号；它负责读取，改动要你批准才执行。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/storage-agent-workbench/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    privacy: {
      network: "automatic",
      networkNote:
        "请求发往你配置的模型、MCP 与存储服务地址，以及 Agent 探测的公网主机；安装版会向 GitHub Releases 检查更新。",
      stays: "密钥存在系统钥匙串或加密文件；任务在 SQLite，工作区文件留在本机；没有遥测。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v45.0.0",
      items: [
        "凡有同名只读接口的写入都可先拍快照再提交审批，已注册配对支持一键回滚。",
        "承接 v44：支持接入外部 MCP、在沙箱跑带账号凭证的 `shell` 命令及后台委派子任务。",
        "取消视图大小、数据集与 16k 窗口固定上限，低至 4,096 token 的模型也能自适应压缩。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-change-zh.webp",
        alt: "对 Storage Agent 说“给 web-assets 关掉公开访问”之后：一张等你决定的变更卡，写着理由，左边是现在的设置（没有），右边是变更之后的设置，下面是“批准”和“拒绝”。",
        width: 2360,
        height: 1440,
      },
      caption: "连接测试用 S3 服务，由演示模型作答。",
      asOf: "v45.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-read-zh.webp",
        alt: "问“哪些桶是公开的？”，下面列出五次读取和用时；读取 web-assets 策略状态的那次已展开，能看到请求和返回的 IsPublic: true；回答是 web-assets 公开，带引用。",
        width: 2360,
        height: 1440,
        asOf: "v45.0.0",
        title: "每个回答都能点开查来源",
        body: "点一下引用，背后的那次读取就地展开：发了什么调用，服务返回了什么。",
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "只读调查，差异审批",
        items: [
          {
            title: "覆盖 16 个 AWS 服务与原始返回",
            body: "只读调用 S3、IAM、KMS、CloudTrail、Config、CloudFront、Security Hub 等服务，自动拦截吐出凭证的读取。",
          },
          {
            title: "先拍快照，支持回滚",
            body: "`change` 先读取现状再给出前后对比卡，已注册的存储桶改动可一键回滚。",
          },
          {
            title: "多对象排查用 QuickJS 与 SQLite",
            body: "用离线 QuickJS 排查大批对象，或把日志、S3 清单、CSV、JSON 与 Parquet 导入本地 SQLite 查询。",
          },
          {
            title: "接外部 MCP，也能服务其他 Agent",
            body: "可在同一审计层下接外部 MCP、在沙箱跑 `shell` 命令，或用 `storage-agent --mcp` 暴露只读能力。",
          },
          {
            title: "工作区、定时巡检与并行委派",
            body: "笔记、技能、数据集和脚本都存在本地文件夹；支持带 token 预算的定时任务与并行子排查。",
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
            title: "需要模型吗？",
            body: "需要。所有读取都经由 Agent，没有模型时窗口会提示你先配置一个。",
            steps: [
              "OpenAI、Anthropic 或任何兼容 OpenAI 的服务都可以。",
              "已在 Ollama 或 LM Studio 里运行的模型一键可选。",
            ],
            asOf: "v45.0.0",
          },
          {
            title: "小的本地模型够用吗？",
            body: "上下文窗口达到 4,096 个 token 即可运行，但排查深度依然取决于模型能力。",
            steps: [
              "在小窗口下，非核心工具会收在 `tool_search` 后按需加载，压缩阈值、回复上限和结果分片都会按窗口自动适配。",
              "本地服务默认按上报的上下文长度运行，跨多桶排查时可在 Ollama 或 LM Studio 里调大窗口。",
              "发布说明只附假模型冒烟测试，不代表回答质量评分。",
            ],
            asOf: "v45.0.0",
          },
          {
            title: "它会在后台巡检吗？",
            body: "会，但只在你要求时。你让它盯着的事会变成一个计划，在自己的任务里运行；没人看着的运行用完 token 预算就停。除此之外，它只在你提问时读取。",
            asOf: "v45.0.0",
          },
        ],
      },
    ],
  },
});
