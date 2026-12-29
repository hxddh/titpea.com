import { defineProduct } from "../schema";

// Storage Agent, a command (`sagent`) that opens a window in the browser since v55.0.0,
// and the same window as a Mac app since v55.5.0.
// Facts: the repo's README at the tag and the source (src/engine/ops.ts for the checks,
// fixes and restoring, src/drivers/ for the clouds, src/safety/policy.ts for approval),
// tried with the release's own Linux build on its Sandbox and on a local S3 server:
// import, check, fix and rollback in the window all went through there. The Agent's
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
    summary: "Finds public access and waste in your buckets, then fixes it.",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "Installation",
      href: "https://github.com/hxddh/storage-agent-workbench#install--open-in-10-seconds",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "It reaches the storage you connect. It asks `api.github.com` for the latest release only when you check for updates, unless you turn on automatic checks. If you set up a model, what you ask the Agent or for a query, and what it reads to answer, go to that model.",
      stays:
        "Connections, snapshots, chats and saved keys are files in `~/.sagent`. Secrets it recognises are blanked out before a model sees them.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v60.0.0",
      written: "2026-12-29",
      items: [
        "The Agent can propose a fix, an undelete or a copy in the chat; you see it there and approve it before it runs.",
        "Describe a query in plain words, and it writes the SQL. Without a model it manages the simple ones.",
        "`sagent snapshots` now lists the fixes made in the window too, and can roll them back. A new icon, as well.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-audit-en.webp",
        alt: "Storage Agent’s window on its sample store: the bucket prod-datalake scores 41 out of 100, with two critical, two high and one medium finding. Each has a button that fixes it, such as Enable All 4 BPA Flags and Remove Public Wildcard Policy; Files, Insights and Guard are on the left",
        width: 2560,
        height: 1600,
      },
      caption: "The check on the sample store that comes with it.",
      asOf: "v60.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-fix-en.webp",
        alt: "A dialog before a fix: the two public access settings about to change from false to true, as a coloured difference; the same change as Terraform; and the buttons Cancel and Apply & Keep Snapshot",
        width: 1092,
        height: 1138,
        asOf: "v60.0.0",
        title: "See the change before it is made",
        body: "Every fix shows the difference and the same change as Terraform. The old setting is kept, so you can roll back.",
      },
      {
        src: "/assets/storage-agent-sql-en.webp",
        alt: "The SQL Query tab beside a list of four Parquet files: a query that adds up the paid orders of part-00000.parquet by region, and its result, four regions with 12 orders each and totals from 3078 down to 2778",
        width: 2560,
        height: 1600,
        asOf: "v60.0.0",
        title: "Query a Parquet file where it lies",
        body: "Look at its rows, or ask in SQL, without downloading it first; say it in plain words, and it writes the SQL. CSV, JSON lines and gzipped logs work too; a query reads one file, up to 5,000 rows.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "Nothing else to install. It opens on a sample store, so you can look around without an account, and imports the cloud logins already on your computer in one click. For Apple silicon there is also a Mac app on Releases.",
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
            body: "Reads Delta Lake, Iceberg and Lance tables in place: columns, snapshots, files nothing refers to, and the commands to tidy up.",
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
            body: "`sagent audit --fail-on critical` stops a build when a bucket is wide open. `sagent mcp` gives coding agents the checks, SQL and a preview of each fix.",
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
              "The Agent asks before a command that changes something, but judges it by its text and can miss one. Where nothing may change, use a read-only login.",
              "`sagent --plan` makes the Agent refuse every command it sees as a change; `sagent --yolo` stops it asking altogether.",
            ],
            asOf: "v60.0.0",
          },
          {
            title: "Do I need an AI model?",
            body: "No, everything in the window works without one. To ask the Agent questions, connect Anthropic, OpenAI, Gemini, DeepSeek, any OpenAI-compatible service, or a local Ollama model, which keeps it all on your computer.",
            asOf: "v60.0.0",
          },
          {
            title: "Is there a desktop app?",
            body: "On a Mac with Apple silicon, yes: download the `.dmg` from Releases. On Windows and Linux, `sagent` opens the same window in your browser.",
            steps: [
              "It is not notarized by Apple. If macOS blocks the first launch, allow it in System Settings → Privacy & Security.",
              "It keeps its files in `~/.sagent` too, so it shares connections and saved keys with the command.",
            ],
            asOf: "v60.0.0",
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
    summary: "查出存储桶里的公开访问和浪费，当场就能修好。",
    primaryCta: {
      label: "在 GitHub 查看",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "安装说明",
      href: "https://github.com/hxddh/storage-agent-workbench#install--open-in-10-seconds",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "访问你连上的存储。只有你点了检查更新，才会向 `api.github.com` 查询最新版本；也可以打开自动检查。接了模型的话，你问 Agent 的、要它写的查询，以及它为此读到的内容，会发给那个模型。",
      stays: "连接、快照、对话和你保存的密钥都是 `~/.sagent` 里的文件。认得出的密钥会先抹掉，再给模型看。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v60.0.0",
      items: [
        "Agent 可以直接在对话里提出修复、恢复误删或复制文件，你看过、点了同意才会执行。",
        "用一句话说清想查什么，它来写 SQL；没接模型时，只写得出简单的。",
        "窗口里做过的修复，`sagent snapshots` 现在也列得出、能回滚。图标也换了新的。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-audit-zh.webp",
        alt: "Storage Agent 打开自带的示例存储：prod-datalake 得 41 分（满分 100），有两个严重、两个高风险和一个中等问题，每个问题右边都有一个直接修复的按钮。左侧是文件、洞察和治理",
        width: 2560,
        height: 1600,
      },
      caption: "给自带的示例存储体检。",
      asOf: "v60.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-fix-zh.webp",
        alt: "修复之前的对话框：两项公开访问设置将从 false 改为 true，以彩色差异列出，下面是同一改动的 Terraform，底部有取消和“应用并保留回滚快照”两个按钮",
        width: 1092,
        height: 1138,
        asOf: "v60.0.0",
        title: "改动之前，先看清楚",
        body: "每次修复都先列出差异，以及对应的 Terraform。原来的设置会留底，随时可以回滚。",
      },
      {
        src: "/assets/storage-agent-sql-zh.webp",
        alt: "左边是四个 Parquet 文件，右边是“SQL 查询”页，用一条查询按地区汇总已付款的订单。结果列在下面：四个地区各 12 单，总额从 3078 到 2778",
        width: 2560,
        height: 1600,
        asOf: "v60.0.0",
        title: "Parquet 文件原地查询",
        body: "不用下载就能看里面的行，或写 SQL 查询；说一句想查什么，它也能替你写。CSV、JSONL 和压缩过的日志也可以；一次查一个文件，最多读 5,000 行。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "不用先装别的。打开就有一份示例存储，没有账号也能先看看；电脑上已有的云登录，点一下就能导入。Apple 芯片的 Mac 也可以在 Releases 里下载应用。",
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
            body: "直接在云上读 Delta Lake、Iceberg 和 Lance 表：有哪些列、哪些快照、哪些文件没人引用，并给出整理用的命令。",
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
            body: "`sagent audit --fail-on critical` 会在有桶敞开时让构建失败。编码 Agent 可以用 `sagent mcp` 体检、查 SQL、预览修复。",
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
              "Agent 要运行会改东西的命令时会先问你，但它只看命令的文字，可能漏掉。不容出错的地方，请给它只读的登录。",
              "用 `sagent --plan` 打开，Agent 会拒绝所有它认为会改东西的命令；用 `sagent --yolo` 则完全不再询问。",
            ],
            asOf: "v60.0.0",
          },
          {
            title: "一定要接 AI 模型吗？",
            body: "不用，窗口里的功能没有模型也都能用。想问 Agent，可以接 Anthropic、OpenAI、Gemini、DeepSeek、任何兼容 OpenAI 的服务，或本机的 Ollama 模型；用本机模型，内容不会离开你的电脑。",
            asOf: "v60.0.0",
          },
          {
            title: "有桌面应用吗？",
            body: "Apple 芯片的 Mac 上有，在 Releases 里下载 `.dmg`。Windows 和 Linux 上，`sagent` 会在浏览器里打开同样的窗口。",
            steps: [
              "它没有经过 Apple 公证。第一次打开被拦下时，在“系统设置 → 隐私与安全性”里允许。",
              "它的文件同样放在 `~/.sagent`，和命令行共用连接和保存的密钥。",
            ],
            asOf: "v60.0.0",
          },
        ],
      },
    ],
  },
});
