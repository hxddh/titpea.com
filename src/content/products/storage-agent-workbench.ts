import { defineProduct } from "../schema";

// Storage Agent, a command (`sagent`) that opens a window in the browser since v55.0.0.
// Facts: the repo's README at the tag and the source (src/engine/ops.ts for the checks,
// fixes and restoring, src/drivers/ for the clouds, src/safety/policy.ts for approval),
// tried with the release's own Linux build on its Sandbox and on a local S3 server:
// import, check, fix and rollback in the window all went through there. The Copilot's
// approval reads a command's text and has gaps, which the FAQ says.
export default defineProduct({
  slug: "storage-agent-workbench",
  line: "storage",
  type: "cli",
  platforms: [{ id: "macos", intel: false }, { id: "windows" }, { id: "linux" }],
  license: "Apache-2.0",
  repo: "hxddh/storage-agent-workbench",
  icon: "/assets/icons/storage-agent-workbench.webp",
  agentAccess: [{ kind: "mcp", command: "sagent mcp" }, { kind: "json" }],
  og: "/assets/og-storage-agent-workbench.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "Storage Agent",
    description:
      "Browse S3, R2, OSS, COS and MinIO in one window, check buckets for public access and waste, and fix what it finds. An AI model is optional.",
    eyebrow: "Object storage workbench",
    headline: "See what is wrong with your buckets, and fix it.",
    lead: "One window for the files in all your clouds. It checks for public access and waste, and shows each fix before making it. You need no AI model.",
    summary:
      "One window for your cloud storage: browse it, check it for public access and waste, and fix what turns up.",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "Installation",
      href: "https://github.com/hxddh/storage-agent-workbench#install--open-in-10-seconds",
    },
    privacy: {
      network: "automatic",
      networkNote:
        "It reaches only the storage you connect. If you set up a model, what you ask the Copilot and what it reads to answer go to that model.",
      stays:
        "Connections, snapshots, chats and saved keys are files in `~/.sagent`. Secrets it recognises are blanked out before a model sees them.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v55.0.0",
      written: "2026-12-26",
      items: [
        "`sagent` now opens a window in your browser: files, space and cost, lakehouse tables and checks, for S3, R2, OSS, COS and MinIO.",
        "One click imports the logins of the AWS, OSS and COS tools, rclone and mc; a sample store lets you try it without any.",
        "Fix what a check finds from the same page: it shows the difference first, and a rollback puts the setting back.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-audit-en.webp",
        alt: "Storage Agent’s window on its sample store: the bucket prod-datalake scores 41 out of 100, with two critical, two high and one medium finding. Each has a button that fixes it, such as Enable All 4 BPA Flags and Remove Public Wildcard Policy",
        width: 2560,
        height: 1600,
      },
      caption: "The check on the sample store that comes with it.",
      asOf: "v55.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-fix-en.webp",
        alt: "A dialog before a fix: the two public access settings about to change from false to true, as a coloured difference; the same change as Terraform; and the buttons Cancel and Apply & Keep Snapshot",
        width: 1092,
        height: 1046,
        asOf: "v55.0.0",
        title: "See the change before it is made",
        body: "Every fix shows the difference and the same change as Terraform. The old setting is kept, so you can roll back.",
      },
      {
        src: "/assets/storage-agent-parquet-en.webp",
        alt: "The Objects tab in the folder orders_delta: four Parquet files on the left, and on the right the opened one as a table of orders with region, category, amount and status, with a note of how much was fetched",
        width: 2560,
        height: 1600,
        asOf: "v55.0.0",
        title: "Open a Parquet file where it lies",
        body: "See its rows and columns without downloading it: only the parts on screen are read. CSV, JSON, logs and images open too.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "Nothing else to install. It opens on a sample store, so you can look around without an account, and imports the cloud logins already on your computer in one click.",
      items: [
        {
          comment: "Install (Linux, macOS)",
          command:
            "curl -fsSL https://raw.githubusercontent.com/hxddh/storage-agent-workbench/main/scripts/install.sh | sh",
          install: { on: ["linux", "macos"] },
        },
        {
          comment: "Install (Windows PowerShell)",
          command: "irm https://raw.githubusercontent.com/hxddh/storage-agent-workbench/main/scripts/install.ps1 | iex",
          install: { on: ["windows"] },
        },
        {
          comment: "Open it in your browser",
          command: "sagent",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "What else it does",
        items: [
          {
            title: "Where the money goes",
            body: "A map of your folders by size, with old versions, unfinished uploads and the small files a cheaper class bills as larger ones.",
          },
          {
            title: "Lakehouse tables",
            body: "Reads Delta Lake and Iceberg tables in place: columns, snapshots, files nothing refers to, and the SQL to tidy up.",
          },
          {
            title: "From one cloud to another",
            body: "Copy or sync a folder between S3, R2, OSS, COS and MinIO. It runs in the background, and you can stop it.",
          },
          {
            title: "Deleted by mistake",
            body: "In a bucket that keeps versions, it finds what was deleted and brings it back.",
          },
          {
            title: "Why was access denied?",
            body: "Paste a presigned link, and it says what is wrong without going online. `sagent eval-access` works through AWS policies layer by layer.",
          },
          {
            title: "In CI, and for agents",
            body: "`sagent audit --fail-on critical` stops a build when a bucket is wide open. `sagent mcp` gives coding agents the checks and a shell for reading.",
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
            title: "Can it change or delete my data?",
            body: "Yes, whatever your cloud login can. Fixes show the difference first and can be rolled back; deleting asks once more, and cannot be undone unless the bucket keeps versions.",
            steps: [
              "A check only reads: up to 20 buckets at a time, and a sample of the files in each.",
              "The Copilot asks before a command that changes something, but judges it by its text and can miss one. Where nothing may change, use a read-only login.",
              "`sagent --plan` makes the Copilot refuse every command it sees as a change; `sagent --yolo` stops it asking altogether.",
            ],
            asOf: "v55.0.0",
          },
          {
            title: "Do I need an AI model?",
            body: "No, everything in the window works without one. To ask the Copilot questions, connect Anthropic, OpenAI, Gemini, DeepSeek, any OpenAI-compatible service, or a local Ollama model, which keeps it all on your computer.",
            asOf: "v55.0.0",
          },
          {
            title: "Is there a desktop app?",
            body: "Not to download: this one runs in your browser. The old desktop app ended with v52.0.0, which you can still get, but it has no updates.",
            link: {
              label: "Get v52.0.0",
              href: "https://github.com/hxddh/storage-agent-workbench/releases/tag/v52.0.0",
            },
            asOf: "v55.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Storage Agent",
    description:
      "在一个窗口里浏览 S3、R2、OSS、COS 和 MinIO，检查存储桶有没有对外公开、白花钱，查出问题直接修。AI 模型可接可不接。",
    eyebrow: "对象存储工作台",
    headline: "查出存储桶的问题，当场修好",
    lead: "几个云上的文件，在一个窗口里看。它会检查有没有对外公开、白花钱，修之前先给你看要改什么。不用 AI 模型。",
    summary: "在一个窗口里浏览云存储，检查有没有对外公开、白花钱，查出问题直接修。",
    primaryCta: {
      label: "在 GitHub 查看",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "安装说明",
      href: "https://github.com/hxddh/storage-agent-workbench#install--open-in-10-seconds",
    },
    privacy: {
      network: "automatic",
      networkNote: "只访问你连上的存储。接了模型的话，你问 Copilot 的问题和它为回答而读到的内容，会发给那个模型。",
      stays: "连接、快照、对话和你保存的密钥都是 `~/.sagent` 里的文件。认得出的密钥会先抹掉，再给模型看。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v55.0.0",
      items: [
        "`sagent` 现在会在浏览器里打开一个窗口：文件、空间与成本、湖仓表和体检都在里面，S3、R2、OSS、COS 和 MinIO 通用。",
        "一键导入 AWS、OSS、COS 命令行以及 rclone、mc 的登录；没有账号，也可以用自带的示例存储试。",
        "体检查出的问题当场就能修：先列出差异，改完还能回滚。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-audit-zh.webp",
        alt: "Storage Agent 打开自带的示例存储：prod-datalake 得 41 分（满分 100），有两个严重、两个高风险和一个中等问题，每个问题右边都有一个直接修复的按钮。菜单是中文，问题描述是英文",
        width: 2560,
        height: 1600,
      },
      caption: "给自带的示例存储体检；问题描述目前是英文。",
      asOf: "v55.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-fix-en.webp",
        alt: "修复之前的对话框：两项公开访问设置将从 false 改为 true，以彩色差异列出，下面是同一改动的 Terraform，有取消和应用并保留快照两个按钮，对话框是英文",
        width: 1092,
        height: 1046,
        asOf: "v55.0.0",
        title: "改动之前，先看清楚",
        body: "每次修复都先列出差异，以及对应的 Terraform。原来的设置会留底，随时可以回滚。",
      },
      {
        src: "/assets/storage-agent-parquet-zh.webp",
        alt: "对象浏览页，orders_delta 文件夹：左边是四个 Parquet 文件，右边把打开的那个显示成订单表，有地区、类别、金额和状态，还标着读取了多少数据",
        width: 2560,
        height: 1600,
        asOf: "v55.0.0",
        title: "Parquet 文件原地打开",
        body: "不用下载就能看到行和列，只读屏幕上要用的部分。CSV、JSON、日志和图片也能直接看。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "不用先装别的。打开就有一份示例存储，没有账号也能先看看；电脑上已有的云登录，点一下就能导入。",
      items: [
        {
          comment: "安装（Linux、macOS）",
          command:
            "curl -fsSL https://raw.githubusercontent.com/hxddh/storage-agent-workbench/main/scripts/install.sh | sh",
          install: { on: ["linux", "macos"] },
        },
        {
          comment: "安装（Windows PowerShell）",
          command: "irm https://raw.githubusercontent.com/hxddh/storage-agent-workbench/main/scripts/install.ps1 | iex",
          install: { on: ["windows"] },
        },
        {
          comment: "在浏览器里打开",
          command: "sagent",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "还能做什么",
        items: [
          {
            title: "钱花在哪里",
            body: "按大小把文件夹画成一张图，标出旧版本、没传完的上传，以及换到低价类别后反而按更大尺寸计费的小文件。",
          },
          {
            title: "湖仓表",
            body: "直接在云上读 Delta Lake 和 Iceberg 表：有哪些列、哪些快照、哪些文件没人引用，并给出清理用的 SQL。",
          },
          {
            title: "从一个云到另一个云",
            body: "在 S3、R2、OSS、COS 和 MinIO 之间复制或同步文件夹。它在后台进行，随时可以停。",
          },
          { title: "误删的文件", body: "存储桶开了版本控制的话，它能找出删掉的文件，再恢复回来。" },
          {
            title: "访问为什么被拒绝",
            body: "粘贴一个预签名链接，不联网就能说出哪里不对。`sagent eval-access` 会逐层核对 AWS 策略。",
          },
          {
            title: "放进 CI，或交给 Agent",
            body: "`sagent audit --fail-on critical` 会在有桶敞开时让构建失败。`sagent mcp` 把体检和一个只读用途的终端交给编码 Agent。",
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
            title: "它会改动或删掉我的数据吗？",
            body: "会，你的云账号能做的，它都能做。修复前会列出差异，改完能回滚；删除会再问一次，桶没开版本控制的话就找不回来。",
            steps: [
              "体检只读取，不改动；一次最多查 20 个桶，每个桶抽查一部分文件。",
              "Copilot 要运行会改东西的命令时会先问你，但它只看命令的文字，可能漏掉。不容出错的地方，请给它只读的登录。",
              "用 `sagent --plan` 打开，Copilot 会拒绝所有它认为会改东西的命令；用 `sagent --yolo` 则完全不再询问。",
            ],
            asOf: "v55.0.0",
          },
          {
            title: "一定要接 AI 模型吗？",
            body: "不用，窗口里的功能没有模型也都能用。想问 Copilot，可以接 Anthropic、OpenAI、Gemini、DeepSeek、任何兼容 OpenAI 的服务，或本机的 Ollama 模型；用本机模型，内容不会离开你的电脑。",
            asOf: "v55.0.0",
          },
          {
            title: "有桌面应用吗？",
            body: "没有可下载的，现在的界面在浏览器里。以前的桌面应用到 v52.0.0 为止，仍可下载，但不再更新。",
            link: {
              label: "下载 v52.0.0",
              href: "https://github.com/hxddh/storage-agent-workbench/releases/tag/v52.0.0",
            },
            asOf: "v55.0.0",
          },
        ],
      },
    ],
  },
});
