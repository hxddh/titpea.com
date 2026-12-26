import { defineProduct } from "../schema";

// Storage Agent, rewritten from nothing at v53.0.0: a command (`sagent`) where v52
// had a desktop app. Facts: the repo's README and, where it is short, the source at
// that tag (src/safety/policy.ts for what waits for approval, src/agent/model.ts for
// the models, src/state/files.ts for what is kept, skills/ for what it knows). Its
// approval check reads a command's text and has gaps, so no sentence here promises
// that nothing changes without a yes. The install scripts are the repo's own.
export default defineProduct({
  slug: "storage-agent-workbench",
  line: "storage",
  type: "cli",
  platforms: [{ id: "macos" }, { id: "windows" }, { id: "linux" }],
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
      "An agent for object storage on S3, R2, GCS, Azure Blob and MinIO: ask in plain words, and it investigates with the cloud tools and logins already on your computer.",
    eyebrow: "Object storage agent",
    headline: "Ask your storage what went wrong.",
    lead: "Ask in the terminal or the browser. It investigates with the cloud tools you already have, and asks before running a command it sees as a change.",
    summary: "An agent that investigates object storage with the cloud tools and logins you already have.",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "Quick start",
      href: "https://github.com/hxddh/storage-agent-workbench#quick-start",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "Your questions and what the commands print go to the model you set; the commands reach your storage, and MCP servers only if you add them. No telemetry.",
      stays:
        "Sessions, notes and skills are plain files in `~/.sagent`. Cloud logins stay with your cloud tools, and secrets it recognises are blanked out of what commands print.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v53.0.0",
      written: "2026-12-26",
      items: [
        "Rewritten as one command: `sagent` in the terminal, `sagent web` in the browser. There is no desktop app any more.",
        "It works through the cloud tools and logins on your computer, so there are no accounts to add and no keys to store.",
        "v52.0.0 is the last version with the desktop app, change plans you can roll back, and `sagent ci review`.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-read.webp",
        alt: "The question “Which buckets are public?” in Storage Agent’s browser window: four aws commands with what each printed, then the answer that only web-assets is public, because its policy lets anyone read and nothing blocks it.",
        width: 2560,
        height: 1600,
      },
      caption: "Real commands on a test S3 server, chosen by a demo model.",
      asOf: "v53.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-change.webp",
        alt: "After “Block public access on web-assets”: a card reading Permission required, with the exact aws command and the buttons Allow Once, Allow Category This Session and Deny.",
        width: 2560,
        height: 1280,
        asOf: "v53.0.0",
        title: "It stops before a change",
        body: "You see the exact command first. Allow it once, allow its kind for this session, or refuse; a deletion asks every time.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "Needs Node.js 22 or newer, a model’s API key such as `ANTHROPIC_API_KEY` (or a local Ollama), and your cloud’s own command-line tool. `sagent env` lists what it finds.",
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
          comment: "Open it in your browser; plain `sagent` stays in the terminal",
          command: "sagent web",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Knows storage, uses your tools",
        items: [
          {
            title: "Your tools, your logins",
            body: "It runs `aws`, `gcloud`, `az`, `rclone`, `mc` and DuckDB as you would, with the profiles they already have.",
          },
          {
            title: "Why was access denied?",
            body: "A script it carries works through nine layers of AWS policy, from organization to KMS, and names the one that refused.",
          },
          {
            title: "Lakehouse table health",
            body: "Checks Iceberg, Delta Lake and Hudi for small files and old snapshots, and is careful before calling a file unused.",
          },
          {
            title: "What storage really costs",
            body: "Works out a lifecycle rule in money first, with the minimum sizes and fees that make small files dearer.",
          },
          {
            title: "Keeps what it learned",
            body: "`/learn` turns a solved problem into a skill it can use again, and a `STORAGE.md` file tells it about your project.",
          },
          {
            title: "For other agents",
            body: "`sagent mcp` gives coding agents its skills and a shell for reading; commands it sees as changes are refused.",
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
            body: "It can do whatever your cloud login can. It asks first, but it judges a command by its text and can miss one, so use a read-only login where nothing may change.",
            steps: [
              "Commands it sees as reading run without asking.",
              "`sagent --plan` refuses every command it sees as a change.",
              "`sagent --yolo` stops asking altogether. Keep it away from real data.",
              "A `.sagent/policy.json` file lists commands to always allow, ask about or refuse.",
            ],
            asOf: "v53.0.0",
          },
          {
            title: "Which models work?",
            body: "Anthropic, OpenAI and Gemini with an API key, any OpenAI-compatible service, and local Ollama models.",
            steps: [
              "`--model` picks one for a run; `/model` in the terminal switches and remembers it.",
              "With a local model, what the commands print never leaves your computer.",
            ],
            asOf: "v53.0.0",
          },
          {
            title: "Where did the desktop app go?",
            body: "It ended with v52.0.0, along with change plans, rollback and the Terraform check for CI. That version can still be downloaded, but gets no updates.",
            link: {
              label: "Get v52.0.0",
              href: "https://github.com/hxddh/storage-agent-workbench/releases/tag/v52.0.0",
            },
            asOf: "v53.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Storage Agent",
    description:
      "对象存储 Agent，支持 S3、R2、GCS、Azure Blob 和 MinIO：用平常的话提问，它用你电脑上已有的云命令行和登录去查。",
    eyebrow: "对象存储 Agent",
    headline: "存储出了什么问题，问一句就查",
    lead: "在终端或浏览器里提问，它用你装好的云命令行去查；遇到它认为会改东西的命令，先问过你再执行。",
    summary: "对象存储排查 Agent，用你已有的云命令行和登录去查。",
    primaryCta: {
      label: "在 GitHub 查看",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "快速开始",
      href: "https://github.com/hxddh/storage-agent-workbench#quick-start",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "你的问题和命令的输出会发给你设置的模型；命令会访问你的存储，MCP 服务只有你添加了才会用到。没有遥测。",
      stays:
        "会话、笔记和技能都是 `~/.sagent` 里的普通文件。云账号的登录仍由你的云命令行保管；命令输出里认得出的密钥会被抹掉。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v53.0.0",
      items: [
        "重写成一个命令：终端里用 `sagent`，浏览器里用 `sagent web`。不再有桌面应用。",
        "直接用你电脑上的云命令行和登录，不用添加账号，也不用保存密钥。",
        "桌面应用、可回滚的改动计划和 `sagent ci review` 到 v52.0.0 为止。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-read.webp",
        alt: "在 Storage Agent 的浏览器界面里问“哪些桶是公开的”：四条 aws 命令和各自的输出，下面回答只有 web-assets 公开，因为策略允许任何人读取，又没有设置阻止。界面为英文。",
        width: 2560,
        height: 1600,
      },
      caption: "在测试用 S3 服务上真实执行的命令，由演示模型选择；界面为英文。",
      asOf: "v53.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-change.webp",
        alt: "让它关掉 web-assets 的公开访问之后：一张“需要批准”的卡片，写着完整的 aws 命令，有允许一次、本次会话允许这一类和拒绝三个按钮。界面为英文。",
        width: 2560,
        height: 1280,
        asOf: "v53.0.0",
        title: "改动之前，先停下来问你",
        body: "先看到完整的命令，再决定允许一次、本次会话都允许这一类，还是拒绝；删除每次都会问。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "需要 Node.js 22 或更高版本、一个模型的 API 密钥（如 `ANTHROPIC_API_KEY`，或本机的 Ollama），以及你所用云的命令行工具。`sagent env` 会列出它找到了什么。",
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
          comment: "在浏览器里打开；只输入 `sagent` 就在终端里用",
          command: "sagent web",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "懂存储，用你的工具",
        items: [
          {
            title: "你的工具，你的登录",
            body: "像你一样运行 `aws`、`gcloud`、`az`、`rclone`、`mc` 和 DuckDB，用的就是它们现有的登录。",
          },
          {
            title: "访问为什么被拒绝",
            body: "自带脚本逐层核对 AWS 的九层策略，从组织一直到 KMS，指出是哪一层拒绝了请求。",
          },
          {
            title: "湖仓表体检",
            body: "检查 Iceberg、Delta Lake 和 Hudi 的小文件和旧快照；没把握时，不会说某个文件没人用。",
          },
          {
            title: "存储到底花多少钱",
            body: "先把生命周期规则折算成钱，连同让小文件更贵的最小计费大小和请求费一起算。",
          },
          {
            title: "学到的留下来",
            body: "`/learn` 把解决过的问题存成技能，下次接着用；项目里的 `STORAGE.md` 让它了解你的情况。",
          },
          {
            title: "也能给其他 Agent 用",
            body: "`sagent mcp` 把它的技能和一个只读用途的终端交给编码 Agent；它认为会改东西的命令一律拒绝。",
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
            body: "你的云账号能做的，它都能做。它会先问你，但判断只看命令的文字，可能漏掉；不容出错的地方，请给它只读的登录。",
            steps: [
              "它认为只是读取的命令，不问就执行。",
              "`sagent --plan` 会拒绝所有它认为会改东西的命令。",
              "`sagent --yolo` 完全不再询问，别用在真实数据上。",
              "可以在 `.sagent/policy.json` 里列出总是允许、总是询问或总是拒绝的命令。",
            ],
            asOf: "v53.0.0",
          },
          {
            title: "可以用哪些模型？",
            body: "有 API 密钥的 Anthropic、OpenAI 和 Gemini，任何兼容 OpenAI 的服务，以及本机的 Ollama 模型。",
            steps: [
              "`--model` 只对这一次生效；在终端界面里用 `/model` 切换，会记住你的选择。",
              "用本机模型时，命令的输出不会离开你的电脑。",
            ],
            asOf: "v53.0.0",
          },
          {
            title: "桌面应用去哪了？",
            body: "到 v52.0.0 为止，改动计划、回滚和 CI 里的 Terraform 检查也一样。那个版本仍可下载，但不再更新。",
            link: {
              label: "下载 v52.0.0",
              href: "https://github.com/hxddh/storage-agent-workbench/releases/tag/v52.0.0",
            },
            asOf: "v53.0.0",
          },
        ],
      },
    ],
  },
});
