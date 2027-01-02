import { defineProduct } from "../schema";

// Storage Agent, a command (`sagent`) that opens a window in the browser since v55.0.0,
// and the same window as a Mac app since v55.5.0.
// Facts: the repo's README at the tag and the source (src/engine/ for the checks,
// fixes and restoring, src/drivers/ for the clouds, src/change/ for approval),
// tried with the release's own Linux build on its Sandbox at v68.0.0: goals, the plan
// for one and an SQL query. Since v61 every write is a change that is shown, checked
// again and recorded (src/change/); the Agent has no shell. Since v63 the first page
// is goals, and the health score is gone.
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
      "Browse S3, R2, OSS, COS and MinIO in one window, set goals such as “nothing is public”, and fix every bucket that misses them. An AI model is optional.",
    eyebrow: "Object storage workbench",
    headline: "Set goals for your buckets, and fix what misses them.",
    lead: "Nothing public, logs gone after 30 days: say it once, and see which buckets do not meet it. Each fix is shown before it runs. You need no AI model.",
    summary: "Set goals for your buckets, and fix the ones that miss them.",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "Installation",
      href: "https://github.com/hxddh/storage-agent-workbench#install",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "It reaches the storage you connect. It asks `api.github.com` for the latest release only when you check for updates, unless you turn on automatic checks. If you set up a model, what you ask the Agent or for a query, and what it reads to answer, go to that model.",
      stays:
        "Connections, keys, changes and chats stay in `~/.storage-agent`, not encrypted. Secrets it recognises are removed before a model sees them.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v68.0.0",
      written: "2027-01-01",
      items: [
        "New since v63: goals. Say what must stay true, and the first page shows which buckets do not meet it, fixes them in one plan, and stops changes that would break it.",
        "Files work as in Finder: a click selects, a double click opens, and whole folders can be renamed, moved, downloaded or deleted.",
        "Before you upgrade from v62, copy `~/.storage-agent/state.db` if you may want to go back: older versions cannot open it afterwards.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-goals-en.webp",
        alt: "Storage Agent’s first page on its sample store: three goals. The first, not public, is open: one bucket of three misses it, prod-datalake, because a policy lets anyone in under public-exports. Each goal has a Fix button; below are all three buckets with size, objects and growth",
        width: 2560,
        height: 1600,
      },
      caption: "Three goals on the sample store that comes with it.",
      asOf: "v68.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-fix-en.webp",
        alt: "The plan for a goal, logs deleted after 30 days, marked Waiting: a red warning that 5 objects are old enough to go soon, a box to leave out the two buckets without logs, and three steps, one a bucket, each with a tick box. Below are Cancel and Run 3 steps",
        width: 1092,
        height: 1356,
        asOf: "v68.0.0",
        title: "See the whole plan before it runs",
        body: "One plan covers every bucket that misses the goal, and says how much would be deleted. Untick what you do not want; afterwards you can undo one bucket or all.",
      },
      {
        src: "/assets/storage-agent-sql-en.webp",
        alt: "A folder with four Parquet files, part-00000.parquet selected, and beside it the SQL tab: a query that adds up its paid orders by region, and the result, four regions with 12 orders each and totals from 3078 down to 2778",
        width: 2560,
        height: 1600,
        asOf: "v68.0.0",
        title: "Query a Parquet file where it lies",
        body: "Look at its rows, or ask in SQL, without downloading it first; say it in plain words, and it writes the SQL. CSV, JSON lines and gzipped logs work too; a query reads one file, up to 50,000 rows.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "Nothing else to install. It opens on a sample store, so you can look around without an account, and offers the cloud logins already on your computer. For Apple silicon there is also a Mac app on Releases.",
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
            body: "The size and trend of the whole bucket, then a map of its folders, with old versions, unfinished uploads and small files billed as larger ones.",
          },
          {
            title: "Lakehouse tables",
            body: "Reads Delta Lake, Iceberg and Lance tables in place: columns, snapshots, how the files are sized, and the commands to tidy up.",
          },
          {
            title: "Data nobody looks after",
            body: "“Look for it” finds folders that grow by date, such as logs, and that no rule covers. Say how long to keep them, and one plan writes the rules.",
          },
          {
            title: "From one cloud to another",
            body: "Copy or sync a folder between S3, R2, OSS, COS and MinIO. It runs in the background, and you can stop it.",
          },
          {
            title: "A record of every change",
            body: "What you, the Agent and other tools changed is in one list, with an Undo where the old state was kept. Deleted files come back if the bucket keeps versions.",
          },
          {
            title: "In CI, and for agents",
            body: "`sagent check` fails a build when a goal is not met. `sagent mcp` lets coding agents read goals, query files and propose changes, which only you can apply.",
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
            body: "Yes, whatever your cloud login can, but you see each risky change before it happens. Settings can be put back; deleted files only if the bucket keeps versions.",
            steps: [
              "Setting a goal changes nothing by itself, and the first page reads only settings and the cloud’s own monitoring and never lists your files.",
              "The Agent cannot run commands or write files. It proposes a change, and only you can apply it; nothing switches this off.",
              "Its writes are tested on real MinIO and Versity servers and on simulated clouds, not on a real cloud account. Try a test bucket first, or use a read-only login.",
            ],
            asOf: "v68.0.0",
          },
          {
            title: "Do I need an AI model?",
            body: "No, everything in the window works without one. To ask the Agent questions, connect Anthropic, OpenAI, Gemini, DeepSeek, any OpenAI-compatible service, or a local Ollama model, which keeps it all on your computer.",
            asOf: "v68.0.0",
          },
          {
            title: "Is there a desktop app?",
            body: "On a Mac with Apple silicon, yes: download the `.dmg` from Releases. On Windows and Linux, `sagent` opens the same window in your browser.",
            steps: [
              "It is not notarized by Apple. If macOS blocks the first launch, allow it in System Settings → Privacy & Security.",
              "It keeps its files in `~/.storage-agent` too, so it shares connections and saved keys with the command.",
            ],
            asOf: "v68.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Storage Agent",
    description:
      "在一个窗口里浏览 S3、R2、OSS、COS 和 MinIO，给存储桶定下“都不公开”这样的目标，不符合的一次修完。AI 模型可接可不接。",
    eyebrow: "对象存储工作台",
    headline: "给存储桶定好目标，不符合的一次修完",
    lead: "比如“都不公开”“日志 30 天后删除”。说一次，首页就标出哪些桶不符合；动手之前，先给你看要改什么。不用 AI 模型。",
    summary: "给存储桶定好目标，不符合的一次修完。",
    primaryCta: {
      label: "在 GitHub 查看",
      href: "https://github.com/hxddh/storage-agent-workbench",
    },
    secondaryCta: {
      label: "安装说明",
      href: "https://github.com/hxddh/storage-agent-workbench#install",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "访问你连上的存储。只有你点了检查更新，才会向 `api.github.com` 查询最新版本；也可以打开自动检查。接了模型的话，你问 Agent 的、要它写的查询，以及它为此读到的内容，会发给那个模型。",
      stays: "连接、密钥、变更记录和对话都在本机的 `~/.storage-agent` 里，没有加密。认得出的密钥会先抹掉，再给模型看。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v68.0.0",
      items: [
        "63 版起多了“目标”：定下要求，首页就标出哪些桶不符合，用一份计划处理完；会违反目标的改动，直接拦下。",
        "文件用起来和访达一样：单击选中，双击打开；整个文件夹都能改名、移动、下载和删除。",
        "从 62 版升级前，如果还想退回去，先备份 `~/.storage-agent/state.db`：升级后旧版就打不开它了。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Storage Agent",
      image: {
        src: "/assets/storage-agent-goals-zh.webp",
        alt: "Storage Agent 首页，用的是自带的示例存储：定了三个目标。第一个“不公开”展开着，三个桶里有一个不符合：prod-datalake 的一条策略允许任何人访问 public-exports 下的内容。每个目标右边都有处理按钮；下面列出三个桶的容量、对象数和增长",
        width: 2560,
        height: 1600,
      },
      caption: "给自带的示例存储定三个目标。",
      asOf: "v68.0.0",
    },
    showcases: [
      {
        src: "/assets/storage-agent-fix-zh.webp",
        alt: "“30 天后删除”目标的计划，标着“待确认”：红字提醒有 5 个对象已经到期、很快会被删除；可以勾选跳过没有 logs 目录的两个桶；下面三步，一步一个桶，每步前有勾选框。底部有“取消”和“执行 3 步”两个按钮",
        width: 1092,
        height: 1284,
        asOf: "v68.0.0",
        title: "改动之前，先看完整份计划",
        body: "不符合的桶都列在一份计划里，先说清会删掉多少。不想做的取消勾选；做完之后，可以只撤销一个桶，也可以全部撤销。",
      },
      {
        src: "/assets/storage-agent-sql-zh.webp",
        alt: "左边是四个 Parquet 文件，选中了 part-00000.parquet；右边是 SQL 页，用一条查询按地区汇总已付款的订单。结果列在下面：四个地区各 12 单，总额从 3078 到 2778",
        width: 2560,
        height: 1600,
        asOf: "v68.0.0",
        title: "Parquet 文件原地查询",
        body: "不用下载就能看里面的行，或写 SQL 查询；说一句想查什么，它也能替你写。CSV、JSONL 和压缩过的日志也可以；一次查一个文件，最多读 50,000 行。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "不用先装别的。打开就有一份示例存储，没有账号也能先看看；电脑上已有的云登录，它会问你要不要用。Apple 芯片的 Mac 也可以在 Releases 里下载应用。",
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
            body: "先看整个桶多大、涨得多快，再按大小把文件夹画成一张图，标出旧版本、没传完的上传，以及按更大尺寸计费的小文件。",
          },
          {
            title: "湖仓表",
            body: "直接在云上读 Delta Lake、Iceberg 和 Lance 表：有哪些列、哪些快照、文件大小是否合适，并给出整理用的命令。",
          },
          {
            title: "没人管的数据",
            body: "点“查找”，找出按日期越积越多、又没有规则的目录，比如日志。说好留多久，一份计划就把规则写好。",
          },
          {
            title: "从一个云到另一个云",
            body: "在 S3、R2、OSS、COS 和 MinIO 之间复制或同步文件夹。它在后台进行，随时可以停。",
          },
          {
            title: "每次改动都有记录",
            body: "你、Agent 和别的工具改过什么，都在一张列表里；留有旧状态的，可以撤销。桶开了版本控制的话，误删的文件也能恢复。",
          },
          {
            title: "放进 CI，或交给 Agent",
            body: "有目标没达到时，`sagent check` 会让构建失败。编码 Agent 可以用 `sagent mcp` 读目标、查 SQL、提出改动，由你来确认。",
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
            body: "会，你的云账号能做的，它都能做，但有风险的改动会先给你看。设置改了能撤销；删掉的文件，桶开了版本控制才找得回来。",
            steps: [
              "定目标本身什么都不改；首页只读设置和云上的监控数据，不会去列你的文件。",
              "Agent 不能运行命令，也不能写本地文件。它只能提出改动，由你确认才执行，这一点关不掉。",
              "写操作在真实的 MinIO 和 Versity 服务器、模拟的云上测过，还没有在真实的云账号上测过。请先拿测试用的桶试，或者用只读的登录。",
            ],
            asOf: "v68.0.0",
          },
          {
            title: "一定要接 AI 模型吗？",
            body: "不用，窗口里的功能没有模型也都能用。想问 Agent，可以接 Anthropic、OpenAI、Gemini、DeepSeek、任何兼容 OpenAI 的服务，或本机的 Ollama 模型；用本机模型，内容不会离开你的电脑。",
            asOf: "v68.0.0",
          },
          {
            title: "有桌面应用吗？",
            body: "Apple 芯片的 Mac 上有，在 Releases 里下载 `.dmg`。Windows 和 Linux 上，`sagent` 会在浏览器里打开同样的窗口。",
            steps: [
              "它没有经过 Apple 公证。第一次打开被拦下时，在“系统设置 → 隐私与安全性”里允许。",
              "它的文件同样放在 `~/.storage-agent`，和命令行共用连接和保存的密钥。",
            ],
            asOf: "v68.0.0",
          },
        ],
      },
    ],
  },
});
