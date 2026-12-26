import { defineProduct } from "../schema";

// Storage Agent, a command (`sagent`) since v53.0.0. Facts: the repo's README at the
// tag and, where it is short, the source (src/storage/audit.ts for the checks,
// src/storage/mutate.ts for changes and rollback, src/safety/policy.ts for approval),
// tried with the release's own Linux build on a local S3 server. Two limits found
// that way are in the FAQ: approval reads a command's text and has gaps, and a bucket
// change goes through only on storage saved with `sagent storage`.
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
      "Checks S3, R2, OSS, COS and MinIO buckets for public access and waste, with no AI key. Connect a model, and ask about your storage in plain words.",
    eyebrow: "Object storage agent",
    headline: "Check your buckets, then ask why.",
    lead: "One command looks through your buckets for public access, missing encryption and waste, with no AI key. Connect a model, and you can ask it questions.",
    summary: "Checks your buckets for public access and waste, and answers questions about them.",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "Installation",
      href: "https://github.com/hxddh/storage-agent-workbench#install-10-seconds-zero-dependencies",
    },
    privacy: {
      network: "automatic",
      networkNote:
        "Checks reach only your storage. Questions, and what the commands print, go to the model you set. The terminal view looks up the latest release on GitHub.",
      stays:
        "Sessions, snapshots and any keys you save are files in `~/.sagent`. Existing cloud logins stay where they are, and secrets it recognises are blanked out.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v54.0.0",
      written: "2026-12-26",
      items: [
        "One download that needs nothing else: no Node.js, and no cloud tools for S3-compatible storage.",
        "`sagent audit` checks your buckets for public access, missing encryption and waste, without an AI model.",
        "Changes to a bucket’s settings show the difference and the Terraform first, and `sagent rollback` puts them back.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-audit.webp",
        alt: "Storage Agent’s browser window with no AI key set: four buckets checked, two critical findings and one high. The bucket web-assets is open to everyone, and a lifecycle rule on app-logs would make small files cost more.",
        width: 2560,
        height: 1600,
      },
      caption: "Four test buckets on a local S3 server, checked with no AI key.",
      asOf: "v54.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-change.webp",
        alt: "A card reading Permission required: the four public access settings about to be added to web-assets as a coloured difference, the same change as Terraform, and the buttons Allow & Apply, Allow Category This Session and Deny.",
        width: 1920,
        height: 1308,
        asOf: "v54.0.0",
        title: "See the change before it is made.",
        body: "Policy, lifecycle, public access and encryption changes come with the difference and the Terraform. The settings before are kept, so `sagent rollback` can bring them back.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "Nothing else to install, and no account for a first look: `sagent audit --demo` runs on made-up buckets. `sagent setup` connects a model when you want to ask questions.",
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
          comment: "Check up to 30 buckets with the AWS login you have; `sagent web` does it in the browser",
          command: "sagent audit",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Checks first, questions after",
        items: [
          {
            title: "A report to hand on",
            body: "`--report` writes the findings as a web page you can print. In CI, `--fail-on critical` stops the build when something is wide open.",
          },
          {
            title: "Why was access denied?",
            body: "It works through nine layers of AWS policy, from organization to KMS, and names the one that refused. A presigned link is checked offline.",
          },
          {
            title: "What storage really costs",
            body: "`sagent cost` works out a move to a cheaper class first, with the minimum sizes and fees that make small files dearer.",
          },
          {
            title: "Lakehouse table health",
            body: "Checks Iceberg, Delta Lake and Hudi for small files and old snapshots, and is careful before calling a file unused.",
          },
          {
            title: "Your tools, your logins",
            body: "For Google Cloud and Azure it runs `gcloud` and `az` as you would, and `rclone`, `mc` and DuckDB when they fit.",
          },
          {
            title: "For other agents",
            body: "`sagent mcp` gives coding agents the checks and a shell for reading; commands it sees as changes are refused.",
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
              "Checks only read: up to 30 buckets a run, and a sample of the objects in each.",
              "`sagent --plan` refuses every command it sees as a change; `sagent --yolo` stops asking altogether.",
              "Changes with a difference and a rollback need storage saved with `sagent storage`. On an AWS login it only found on your computer, they stop with an error after you approve.",
            ],
            asOf: "v54.0.0",
          },
          {
            title: "Do I need an AI model?",
            body: "Not for the checks, the cost sums or a presigned link. To ask questions, connect Anthropic, OpenAI, Gemini, an OpenAI-compatible service or a local Ollama model, which keeps everything on your computer.",
            asOf: "v54.0.0",
          },
          {
            title: "Where did the desktop app go?",
            body: "It ended with v52.0.0, along with the Terraform check for CI. That version can still be downloaded, but gets no updates.",
            link: {
              label: "Get v52.0.0",
              href: "https://github.com/hxddh/storage-agent-workbench/releases/tag/v52.0.0",
            },
            asOf: "v54.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Storage Agent",
    description:
      "给 S3、R2、OSS、COS 和 MinIO 的存储桶体检，查公开访问和浪费，不用 AI 密钥；接上模型，还能用平常的话提问。",
    eyebrow: "对象存储 Agent",
    headline: "先给存储桶体检，再问为什么",
    lead: "一条命令检查你的存储桶：有没有对外公开、漏了加密、白花的钱，不用 AI 密钥。接上模型，还可以直接提问。",
    summary: "检查存储桶有没有对外公开、白花钱，也能回答你的问题。",
    primaryCta: {
      label: "在 GitHub 查看",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "安装说明",
      href: "https://github.com/hxddh/storage-agent-workbench#install-10-seconds-zero-dependencies",
    },
    privacy: {
      network: "automatic",
      networkNote: "体检只访问你的存储。提问时，问题和命令的输出会发给你设置的模型。终端界面会到 GitHub 查询最新版本。",
      stays: "会话、快照和你保存的密钥都是 `~/.sagent` 里的文件。已有的云登录留在原处，输出里认得出的密钥会被抹掉。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v54.0.0",
      items: [
        "下载一个程序就能用：不需要 Node.js，S3 兼容的存储也不需要云命令行。",
        "`sagent audit` 检查存储桶有没有对外公开、漏了加密或白花钱，不用 AI 模型。",
        "改存储桶设置前，先列出差异和对应的 Terraform；用 `sagent rollback` 可以恢复。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-audit.webp",
        alt: "没有设置 AI 密钥时的 Storage Agent 浏览器界面：查了四个桶，两个严重问题、一个高风险问题。web-assets 对所有人开放，app-logs 的一条生命周期规则会让小文件更贵。界面为英文。",
        width: 2560,
        height: 1600,
      },
      caption: "本机 S3 服务上的四个测试桶，没有用 AI 密钥；界面为英文。",
      asOf: "v54.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-change.webp",
        alt: "一张“需要批准”的卡片：即将加到 web-assets 上的四项公开访问设置以彩色差异列出，下面是同一改动的 Terraform，有允许并应用、本次会话允许这一类和拒绝三个按钮。界面为英文。",
        width: 1920,
        height: 1308,
        asOf: "v54.0.0",
        title: "改动之前，先看清楚",
        body: "改策略、生命周期、公开访问和加密时，会先列出差异和对应的 Terraform。原来的设置会留底，用 `sagent rollback` 就能恢复。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "不用先装别的，也不用账号就能先看看：`sagent audit --demo` 用的是虚构的桶。想提问时，再用 `sagent setup` 接上模型。",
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
          comment: "用现有的 AWS 登录检查，一次最多 30 个桶；`sagent web` 在浏览器里做同样的事",
          command: "sagent audit",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "先体检，再提问",
        items: [
          {
            title: "能交出去的报告",
            body: "`--report` 把结果写成可以打印的网页。放进 CI，`--fail-on critical` 会在有桶敞开时让构建失败。",
          },
          {
            title: "访问为什么被拒绝",
            body: "逐层核对 AWS 的九层策略，从组织一直到 KMS，指出是哪一层拒绝了请求。预签名链接不联网就能查。",
          },
          {
            title: "存储到底花多少钱",
            body: "`sagent cost` 先算清换到低价存储类别划不划算，连同让小文件更贵的最小计费大小和请求费。",
          },
          {
            title: "湖仓表体检",
            body: "检查 Iceberg、Delta Lake 和 Hudi 的小文件和旧快照；没把握时，不会说某个文件没人用。",
          },
          {
            title: "你的工具，你的登录",
            body: "Google Cloud 和 Azure 用你装好的 `gcloud` 和 `az`，合适时也会用 `rclone`、`mc` 和 DuckDB。",
          },
          {
            title: "也能给其他 Agent 用",
            body: "`sagent mcp` 把这些检查和一个只读用途的终端交给编码 Agent；它认为会改东西的命令一律拒绝。",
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
              "体检只读取，不改动；一次最多查 30 个桶，每个桶抽查一部分对象。",
              "`sagent --plan` 会拒绝所有它认为会改东西的命令；`sagent --yolo` 则完全不再询问。",
              "带差异和回滚的改动，只对用 `sagent storage` 保存过的存储有效；如果用的是电脑上现成的 AWS 登录，批准之后会报错停下。",
            ],
            asOf: "v54.0.0",
          },
          {
            title: "一定要接 AI 模型吗？",
            body: "体检、算钱和查预签名链接都不用。想提问，可以接 Anthropic、OpenAI、Gemini、任何兼容 OpenAI 的服务，或本机的 Ollama 模型；用本机模型，内容不会离开你的电脑。",
            asOf: "v54.0.0",
          },
          {
            title: "桌面应用去哪了？",
            body: "到 v52.0.0 为止，CI 里的 Terraform 检查也一样。那个版本仍可下载，但不再更新。",
            link: {
              label: "下载 v52.0.0",
              href: "https://github.com/hxddh/storage-agent-workbench/releases/tag/v52.0.0",
            },
            asOf: "v54.0.0",
          },
        ],
      },
    ],
  },
});
