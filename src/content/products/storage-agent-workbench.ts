import { defineProduct } from "../schema";

export default defineProduct({
  slug: "storage-agent-workbench",
  line: "storage",
  type: "desktop",
  platforms: [{ id: "macos" }, { id: "windows" }, { id: "linux" }],
  license: "Apache-2.0",
  repo: "hxddh/storage-agent-workbench",
  icon: "/assets/icons/storage-agent-workbench.webp",
  agentAccess: [{ kind: "mcp", command: "sagent mcp" }],
  og: "/assets/og-storage-agent-workbench.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "Storage Agent",
    description:
      "A local agent for object storage on S3, R2, MinIO, OSS, GCS and Azure: ask in plain words; it reads, and changes a setting only after you approve the plan.",
    eyebrow: "Object storage agent",
    headline: "Find storage problems, approve every fix.",
    lead: "Ask in plain words about buckets, access and lakehouse tables. Every answer cites what it read, and every change waits for you.",
    summary: "An agent for object storage; it reads, and a change runs only when you approve it.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/storage-agent-workbench/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "Requests go to the model, MCP and storage endpoints you configure, and to a public address you ask it to probe. No telemetry.",
      stays:
        "Tasks and what they read stay in `~/.sagent` on this machine. Keys are encrypted there, or kept in the system keychain if you turn that on.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v51.0.0",
      written: "2026-12-25",
      items: [
        "Rewritten since v45: a small desktop app and the `sagent` command share one window in your browser or on the desktop.",
        "Works beyond S3 now: Alibaba OSS, Google Cloud Storage and Azure Blob, plus Iceberg, Delta Lake and Hudi tables.",
        "Ask for a chart, table or timeline and it is drawn in the answer; `/learn` saves a solved problem as a skill.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-change.webp",
        alt: "Storage Agent after “Block public access on web-assets”: a change plan waiting for approval, with Approve & Apply, Simulate Impact and Reject, the simulated impact marked Caution, and the step it would run.",
        width: 2560,
        height: 1600,
      },
      caption: "On a test S3 server, answered by a demo model.",
      asOf: "v51.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-read.webp",
        alt: "The question “Which buckets are public?”, a table of four buckets with their policy and public access block, the answer that web-assets is public with a citation, and the list of reads behind it.",
        width: 2560,
        height: 1600,
        asOf: "v51.0.0",
        title: "Every answer cites its reads",
        body: "Each claim links to the read behind it, and the calls that were made are listed under the answer.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "GitHub Releases ships desktop builds for macOS (Apple silicon), Windows and Linux. The command-line install needs Node.js 22 or newer.",
      items: [
        {
          comment: "Install the command line (Linux, macOS)",
          command:
            "curl -fsSL https://raw.githubusercontent.com/hxddh/storage-agent-workbench/main/scripts/install.sh | sh",
          install: { on: ["linux", "macos"] },
        },
        {
          comment: "Open the same window in your browser",
          command: "sagent serve",
        },
        {
          comment: "Check a Terraform plan before it merges",
          command: "sagent ci review tfplan.json --fail-on high",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Reads widely, changes on approval",
        items: [
          {
            title: "Why was access denied?",
            body: "It works through identity, bucket, organization and KMS policies in order and names the one that refused.",
          },
          {
            title: "Simulated before, reversible after",
            body: "A plan shows its impact before you approve, and keeps a snapshot to roll back to. It can also be exported as Terraform.",
          },
          {
            title: "SQL over your data",
            body: "DuckDB queries Parquet, CSV, JSON Lines, access logs and S3 Inventory where they lie, on S3, GCS or Azure.",
          },
          {
            title: "Lakehouse table health",
            body: "Checks Iceberg, Delta Lake and Hudi metadata for small files, old snapshots and files no table refers to.",
          },
          {
            title: "Storage review in CI",
            body: "`sagent ci review` checks Terraform and CloudFormation without a model, and writes SARIF and a pull-request summary.",
          },
          {
            title: "For other agents",
            body: "`sagent mcp` serves its reads, SQL and checks to coding agents, and never offers them a way to change anything.",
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
            body: "Yes, to ask questions. Anthropic, OpenAI, Gemini, any OpenAI-compatible endpoint and local Ollama models work.",
            steps: [
              "On first start it looks for AWS profiles, gcloud and Azure sign-ins, and a running Ollama.",
              "`sagent ci review` needs no model.",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "What can it change?",
            body: "Only what you approve. Connect storage read-only and it cannot propose changes at all.",
            steps: [
              "Bucket, policy and KMS settings are changed step by step and can be rolled back in reverse order.",
              "Jobs over many objects start with a dry run, then a small first batch.",
              "The model cannot approve its own plan; approval comes from the window or from `sagent approve`.",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "Where are my keys?",
            body: "Encrypted in `~/.sagent`, with the key to them in a file only you can read. Set `SAGENT_USE_KEYCHAIN=1` to keep that key in the system keychain.",
            asOf: "v51.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Storage Agent",
    description:
      "本地运行的对象存储 Agent，支持 S3、R2、MinIO、OSS、GCS 和 Azure：用平常的话提问，它只读调查；任何改动都等你批准计划后再执行。",
    eyebrow: "对象存储 Agent",
    headline: "排查存储问题，任何改动都等你批准",
    lead: "用平常的话问存储桶、访问权限和湖仓表。每个回答都写明读了什么，每次改动都等你点头。",
    summary: "对象存储排查 Agent；它负责读取，改动要你批准才执行。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/storage-agent-workbench/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    privacy: {
      network: "onRequest",
      networkNote: "请求只发往你配置的模型、MCP 和存储服务，以及你让它探测的公网地址；没有遥测。",
      stays: "任务和读取结果都在本机的 `~/.sagent` 里；密钥加密存放在那里，也可以改用系统钥匙串。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v51.0.0",
      items: [
        "v45 之后全部重写：桌面应用更小，和 `sagent` 命令共用同一个界面，在浏览器里也能打开。",
        "不再只支持 S3：新增阿里云 OSS、Google Cloud Storage 和 Azure Blob，以及 Iceberg、Delta Lake 和 Hudi 表。",
        "图表、表格和时间线直接画在回答里；`/learn` 把解决过的问题存成技能。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-change.webp",
        alt: "让 Storage Agent 关掉 web-assets 的公开访问之后：一份等待批准的改动计划，有批准执行、模拟影响和拒绝三个按钮，模拟结果提示谨慎，下面是将要执行的步骤。界面为英文。",
        width: 2560,
        height: 1600,
      },
      caption: "连接测试用 S3 服务，由演示模型作答；界面为英文。",
      asOf: "v51.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-read.webp",
        alt: "问“哪些桶是公开的”：一张表列出四个存储桶的策略和公开访问设置，回答是 web-assets 公开并带引用，下面列出背后的各次读取。界面为英文。",
        width: 2560,
        height: 1600,
        asOf: "v51.0.0",
        title: "每个回答都能查到来源",
        body: "每条结论都链接到背后的那次读取，发过哪些调用就列在回答下面。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "GitHub Releases 提供 macOS（Apple 芯片）、Windows 和 Linux 桌面版；安装命令行需要 Node.js 22 或更高版本。",
      items: [
        {
          comment: "安装命令行（Linux、macOS）",
          command:
            "curl -fsSL https://raw.githubusercontent.com/hxddh/storage-agent-workbench/main/scripts/install.sh | sh",
          install: { on: ["linux", "macos"] },
        },
        {
          comment: "在浏览器里打开同一个界面",
          command: "sagent serve",
        },
        {
          comment: "合并之前检查 Terraform 计划",
          command: "sagent ci review tfplan.json --fail-on high",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "放手去读，改动先批准",
        items: [
          {
            title: "访问为什么被拒绝",
            body: "依次核对身份、存储桶、组织和 KMS 的策略，指出是哪一条拒绝了请求。",
          },
          {
            title: "先模拟影响，之后能回滚",
            body: "批准之前先看这份计划会影响什么，执行前留下快照供回滚；也可以导出成 Terraform。",
          },
          {
            title: "直接用 SQL 查数据",
            body: "用 DuckDB 原地查询 S3、GCS 或 Azure 上的 Parquet、CSV、JSON Lines、访问日志和 S3 清单。",
          },
          {
            title: "湖仓表体检",
            body: "检查 Iceberg、Delta Lake 和 Hudi 的元数据：小文件、旧快照，以及没有表引用的文件。",
          },
          {
            title: "在 CI 里审存储配置",
            body: "`sagent ci review` 不用模型就能检查 Terraform 和 CloudFormation，输出 SARIF 和 PR 摘要。",
          },
          {
            title: "也能给其他 Agent 用",
            body: "`sagent mcp` 把读取、SQL 和检查能力提供给编码 Agent，但不给它们任何改动的途径。",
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
            body: "提问需要。Anthropic、OpenAI、Gemini、任何兼容 OpenAI 的服务，以及本机的 Ollama 都可以。",
            steps: [
              "第一次启动时，它会找出本机的 AWS 配置、gcloud 和 Azure 登录，以及正在运行的 Ollama。",
              "`sagent ci review` 不需要模型。",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "它能改动什么？",
            body: "只有你批准的改动。以只读方式连接存储时，它连改动计划都提不了。",
            steps: [
              "存储桶、策略和 KMS 设置一步一步改，可以按相反的顺序回滚。",
              "涉及大量对象的任务先演练，再从一小批开始。",
              "模型不能批准自己的计划；批准只能在界面上点，或用 `sagent approve`。",
            ],
            asOf: "v51.0.0",
          },
          {
            title: "密钥存在哪里？",
            body: "加密存放在 `~/.sagent`，解密用的钥匙在一个只有你能读的文件里。设置 `SAGENT_USE_KEYCHAIN=1` 后，这把钥匙改放进系统钥匙串。",
            asOf: "v51.0.0",
          },
        ],
      },
    ],
  },
});
