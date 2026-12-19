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
  sectionIndex: false,
  en: {
    title: "Storage Agent",
    description:
      "A local desktop agent for S3 storage and the AWS account around it: ask in plain words; it reads, and changes a setting only after you approve the diff.",
    eyebrow: "Object storage agent",
    headline: "Find S3 problems; nothing changes until you approve.",
    lead: "Ask about your S3 storage in plain words. The agent reads across 16 AWS services, shows every raw response, and runs a write only after you approve the before-and-after diff.",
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
        "Keys sealed in the system keychain or an encrypted local file; tasks in SQLite and the agent’s workspace of notes, datasets and scripts in a folder on this machine; no telemetry.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v45.0.0",
      written: "2026-12-15",
      items: [
        "Change proposals are no longer limited to a fixed list of bucket settings: any write with a matching read can be snapshotted and proposed for your approval, with registered pairs keeping one-click rollback.",
        "Follows v44’s native-agent overhaul: connect external MCP servers in Settings, run a sandboxed `shell` command with the named account’s credentials, discover tools on demand, and delegate work in the background.",
        "View sizes, kept datasets and sandbox memory no longer hit fixed caps, and the 16,384-token window floor is gone—models down to 4,096 tokens now adapt compaction and chunk size to their window.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-run.webp",
        alt: "A Storage Agent task on its Prod profile: the question “Which buckets are public?”, then each read listed with its time (S3 ListBuckets, then GetBucketPolicyStatus and GetBucketAcl for web-assets and data-lake, one failing with NoSuchBucketPolicy, HTTP 404) and the answer “web-assets is public” with a citation.",
        width: 2360,
        height: 1410,
      },
      caption: "On a test S3 server, answered by a demo model.",
      asOf: "v42.0.0",
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "Account-wide, changes on approval",
        items: [
          {
            title: "Sixteen AWS services, raw traces",
            body: "Read-only calls across S3, IAM, KMS, CloudTrail, Config, CloudFront, Security Hub and GuardDuty. Every step opens to the raw payload, and credential-handout reads are refused.",
          },
          {
            title: "Diff cards with rollback",
            body: "On accounts allowing changes, `change` snapshots current state first and shows a before-and-after card. Nothing runs until you click Approve; registered bucket changes roll back.",
          },
          {
            title: "Bulk checks in QuickJS and SQLite",
            body: "Runs a network-free QuickJS script across thousands of objects, or loads access logs, S3 Inventory, CSV, JSON and Parquet into local SQLite with every column kept.",
          },
          {
            title: "External MCP and sandboxed shell",
            body: "Attach external MCP servers under the same audit and redaction layer, run a scoped `shell` command, or expose Storage Agent itself over `storage-agent --mcp`.",
          },
          {
            title: "Workspace, schedules and delegation",
            body: "Keeps notes, Markdown skills, datasets, scripts and Home boards in a folder you can edit. Schedule prompts with a token cap, or delegate sub-investigations in parallel.",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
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
    lead: "用平常的话问你的 S3 存储。它只读 16 个 AWS 服务并展开每次原始返回，任何写入都先亮出前后差异，等你批准才执行。",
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
      stays:
        "密钥封存在系统钥匙串或本机加密文件里；任务存在本机的 SQLite 中，Agent 的笔记、数据集和脚本放在本机的工作区文件夹里；不收集遥测。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v45.0.0",
      items: [
        "变更审批不再局限于固定存储桶白名单：凡是有同名只读接口的写入操作，都会先拍快照再请你审批，已注册配对保留一键回滚。",
        "承接 v44 重构：可在设置里接入外部 MCP 服务器、在任务沙箱运行带指定账号凭证的 `shell` 命令、按需搜索工具，并支持后台委派子 Agent。",
        "取消视图大小、保留数据集数量、沙箱内存与 16,384 token 的固定上限——低至 4,096 token 的模型也能按窗口自适应压缩与分片。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-run.webp",
        alt: "Storage Agent 在 Prod 配置下的一次任务：问“哪些桶是公开的？”，下面逐条列出每次读取的 S3 操作和用时，其中一次返回 404；回答是 web-assets 公开，带引用。",
        width: 2360,
        height: 1410,
      },
      caption: "连接测试用 S3 服务，由演示模型作答；界面为英文。",
      asOf: "v42.0.0",
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "只读调查，差异审批",
        items: [
          {
            title: "覆盖 16 个 AWS 服务与原始返回",
            body: "只读调用 S3、IAM、KMS、CloudTrail、Config、CloudFront、Security Hub 和 GuardDuty 等服务。每一步都能展开查看完整返回，会吐出凭证的读取会被自动拦截。",
          },
          {
            title: "先拍快照，再审差异，可回滚",
            body: "在允许改动的账号上，`change` 会先读取现状并在对话里给出前后对比卡。点批准前绝不执行，已注册的存储桶配置改动支持一键回滚。",
          },
          {
            title: "多对象排查用 QuickJS 与 SQLite",
            body: "可用不能联网的 QuickJS 脚本排查大批对象，或将访问日志、S3 清单、CSV、JSON 与 Parquet 导入本地 SQLite 查询。",
          },
          {
            title: "接外部 MCP，也能服务其他 Agent",
            body: "可在设置里接入自定义 MCP 服务器并共用同一套审计与脱敏层，在沙箱里跑单条 `shell` 命令，也能用 `storage-agent --mcp` 把只读能力提供给其他 Agent。",
          },
          {
            title: "工作区、定时巡检与并行委派",
            body: "笔记、Markdown 技能、数据集、脚本和首页看板都存在你可直接编辑的本地文件夹里。支持带 token 预算的定时任务，也能并行委派子 Agent 分头排查。",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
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
