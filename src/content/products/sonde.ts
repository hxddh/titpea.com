import { defineProduct } from "../schema";

// sonde: records a program's S3 traffic and reads it as operations. Facts:
// the repo's README.md, CHANGELOG.md, docs/security.md, docs/recording.md,
// docs/configuration.md, docs/cli.md, docs/ci.md, docs/trials.md, docs/agents.md and
// docs/credentials.md at v31.0.0 (cards) and v37.0.0 (FAQ, rechecked at v40.0.0); the screenshots are
// taken from the Linux release (scripts/captures/README.md).
// The name is not translated (the app says "sonde" in both languages; its
// Chinese tagline is 对象存储诊断). Pictures: the app's own shots test
// (app/tests/shots.test.tsx), 1x, Nov 2026.
export default defineProduct({
  slug: "sonde",
  line: "storage",
  type: "desktop",
  platforms: [{ id: "macos", intel: "v46.2.0" }, { id: "windows" }, { id: "linux" }],
  license: "Apache-2.0",
  repo: "hxddh/sonde",
  featured: { order: 4, wide: true, frame: "window" },
  icon: "/assets/icons/sonde.webp",
  agentAccess: [{ kind: "json", command: "show -f json" }],
  og: "/assets/og-sonde.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "sonde",
    description:
      "Desktop app and CLI that records what a program does to S3, reads it as operations and findings, and replays it on another store.",
    eyebrow: "S3 traffic recorder",
    headline: "See what your program actually does to S3.",
    lead: "Run a program through sonde to read its S3 requests as operations: what stands out, what it costs, and whether it survives store faults.",
    summary: "Run a program through it and read its S3 traffic as operations.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/sonde/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/sonde",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "No telemetry or background requests: it talks to your S3 endpoints (and STS for an assumed role) for what you start, and checks for updates only when you ask. `sonde review` hands the run, the program’s code and what it printed to the agent you name, with the secrets it finds masked.",
      stays: "Runs, their index, bucket size caches and the audit log, in sonde’s data folder on this computer.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v56.0.0",
      written: "2027-01-01",
      items: [
        "A write refused for good, or a read never answered, is now a finding even if your program went on, and `sonde check` fails on it.",
        "Two days of production logs side by side say which service stopped, began, failed or slowed, and since when.",
        "Since v53, latency counts only the store’s own time. Record your baselines again before you compare.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "sonde",
      image: {
        src: "/assets/sonde-time-en.webp",
        alt: "The Time tab of a run of etl.py: a coloured band splits its 3.22 s into waiting for the store, 48%, sleeping, 18%, computing, 11%, loading modules, 10%, and smaller parts; below it, what the program did and when.",
        width: 2552,
        height: 1632,
      },
      caption: "A demo run: every moment named, from its start to its exit.",
      asOf: "v52.0.0",
    },
    showcases: [
      {
        src: "/assets/sonde-trial-en.webp",
        alt: "A script’s History tab, Under faults: eight trials. When the store asks to slow down, fails, loses a write’s answer, cuts a download short or refuses a request for good, the script broke; a late first byte degraded it; it survived being killed after a write and two copies at once.",
        width: 2552,
        height: 1632,
        asOf: "v52.0.0",
        title: "Try your program under faults",
        body: "sonde runs the command again, once per fault, and answers some of its requests in the store’s place. Each trial says what the program did and whether it held.",
      },
      {
        src: "/assets/sonde-fix-en.webp",
        alt: "What to change for a finding: three objects checked with HEAD and then read with GET, about 62 ms of 556 ms to save, export.py lines 18 and 19, the boto3 code to change, and Apply and run again.",
        width: 2552,
        height: 1632,
        asOf: "v52.0.0",
        title: "Each finding says what to change",
        body: "It gives the time the change saves, the line that sent the requests and the setting or SDK code to change; Apply and run again measures it.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "GitHub Releases ships CLI and desktop builds for macOS, Linux and Windows (the script picks a static build below glibc 2.35).",
      items: [
        {
          comment: "Install the terminal binary (Linux, macOS)",
          command: "curl -fsSL https://raw.githubusercontent.com/hxddh/sonde/main/install.sh | sh",
          install: { on: ["linux", "macos"] },
        },
        {
          comment: "Take the tour on a built-in store",
          command: "sonde run --demo",
        },
        {
          comment: "Record your own program",
          command: "sonde run -- python etl.py",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "From one run to findings",
        items: [
          {
            title: "Operations, not requests",
            body: "It recognises multipart uploads, retries, listings, and commits of Iceberg, Delta Lake, Hudi, Paimon, SlateDB, Lance, Icechunk and DuckLake.",
          },
          {
            title: "Code that gets data wrong",
            body: "It flags a delete sent before its replacement is written, a marker written ahead of its data, or a listing cut at its first page.",
          },
          {
            title: "Fault trials",
            body: "`--trial` runs the program again under store faults.",
          },
          {
            title: "A budget in CI",
            body: "`sonde check` fails a job over budget or baseline; the GitHub Action keeps one PR comment.",
          },
          {
            title: "For coding agents",
            body: "`show -f json` gives each change with its file and line. `sonde review` checks an agent’s claims against the recording, before and after the fix.",
          },
          {
            title: "Replay on another store",
            body: "`sonde replay` re-enacts a run on another store and shows where its answers differ and what the run costs there.",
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
            title: "Do I need to change my code?",
            body: "Usually not. `sonde run` points the program at a local endpoint with `AWS_ENDPOINT_URL` and re-signs each request with your real credentials.",
            steps: [
              "CI tests boto3, the AWS SDKs for JavaScript v3, Go v2 and Java v2, the AWS CLI and polars.",
              "For Spark, Flink, rclone, the DuckDB CLI and `docker run`, sonde does the setup itself.",
              "When nothing reaches it, it says how to point that program’s client at it.",
              "For general HTTP/HTTPS traffic use httpmon; for profiling Apache OpenDAL operators with A/B tests use oprobe.",
            ],
            asOf: "v56.0.0",
          },
          {
            title: "Which stores does it work with?",
            body: "Any S3-compatible endpoint.",
            steps: [
              "Among them: AWS, Cloudflare R2, MinIO, Ceph RGW, Aliyun OSS, Tigris, Backblaze B2, Wasabi and Google Cloud Storage’s XML API.",
              "A replay ends with what the program relies on, such as checksums, conditional writes and ranges, and how that store answers each.",
              "`sonde endpoints test --probes` runs the compatibility probes on an endpoint and sets each verdict beside AWS’s.",
            ],
            asOf: "v56.0.0",
          },
          {
            title: "Can it read production traffic?",
            body: "Yes, without running it through sonde: `sonde import` reads S3 access logs, CloudTrail, HAR files and OpenTelemetry traces as operations, with the same findings (CloudTrail has no timings). That is how to read a job on Kubernetes or serverless.",
            asOf: "v56.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "sonde",
    description: "桌面应用和命令行：录下程序对 S3 做了什么，读成操作和发现，还能在另一个存储上重放。",
    eyebrow: "S3 流量记录器",
    headline: "看清你的程序对 S3 做了什么",
    lead: "让程序经过 sonde 运行，把它发给 S3 的请求读成一个个操作：哪里值得一看，花了多少钱，存储出故障时能否扛住。",
    summary: "让程序经过它运行，看清对 S3 的每个操作。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/sonde/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/sonde",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "没有遥测，也没有后台请求。它只为你启动的事访问你的 S3 端点，扮演角色时还会访问 STS；你要求时才检查更新。`sonde review` 会把运行记录、代码和程序的输出交给你指定的 Agent，认出的密钥会先遮住。",
      stays: "运行记录、它们的索引、存储桶大小的缓存和审计日志，都存在这台电脑上 sonde 的数据目录里。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v56.0.0",
      items: [
        "写入被彻底拒绝，或读取一直没有应答，即使程序照常往下走，也会列为问题，`sonde check` 也不通过。",
        "两天的线上日志并排看，会说出哪个服务停了、新来了、在失败或变慢，从什么时候开始。",
        "53 版起，延迟只算存储自己的时间。要和以前对比，请先重录基线。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "sonde",
      image: {
        src: "/assets/sonde-time-zh.webp",
        alt: "etl.py 一次运行的“时间”页：一条色带把 3.22 秒拆成等待存储 48%、休眠 18%、计算 11%、加载模块 10% 和几个更小的部分，下面是程序在什么时候做了什么。",
        width: 2552,
        height: 1632,
      },
      caption: "一次演示运行：从启动到退出，每一刻都有名字。",
      asOf: "v52.0.0",
    },
    showcases: [
      {
        src: "/assets/sonde-trial-zh.webp",
        alt: "一个脚本的“历史”页里的“故障演练”，共八项：存储要求降速、存储出错、写入的应答丢失、下载中途中断、请求一直被拒绝，脚本都未通过；首字节来得很晚时降级；写入后被杀掉再运行、两个实例同时运行，都扛住了。",
        width: 2552,
        height: 1632,
        asOf: "v52.0.0",
        title: "让程序在故障下跑一遍",
        body: "sonde 按每种故障各重跑一次命令，代替存储应答其中一些请求，再说明程序当时做了什么、有没有扛住。",
      },
      {
        src: "/assets/sonde-fix-zh.webp",
        alt: "一条发现的“怎么改”：三个对象先用 HEAD 检查再用 GET 读取，约能省下 568 毫秒里的 62 毫秒；它指出 export.py 第 18、19 行，给出要改的 boto3 代码，并提供“应用并再次运行”。",
        width: 2552,
        height: 1632,
        asOf: "v52.0.0",
        title: "每条发现都写明怎么改",
        body: "它写出改了能省多少时间、发出请求的那行代码，以及该改的设置或 SDK 代码；“应用并再次运行”会实测省下多少。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "GitHub Releases 提供 macOS、Linux 与 Windows 的终端版和桌面版（glibc 低于 2.35 时脚本自动选静态版）。",
      items: [
        {
          comment: "安装终端版（Linux、macOS）",
          command: "curl -fsSL https://raw.githubusercontent.com/hxddh/sonde/main/install.sh | sh",
          install: { on: ["linux", "macos"] },
        },
        {
          comment: "在内置存储上走一遍导览",
          command: "sonde run --demo",
        },
        {
          comment: "录下你自己的程序",
          command: "sonde run -- python etl.py",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "sonde 怎样处理一次运行",
        items: [
          {
            title: "按操作看，而不是按请求",
            body: "它能认出分段上传、重试、列举，以及 Iceberg、Delta Lake、Hudi、Paimon、SlateDB、Lance、Icechunk 和 DuckLake 的提交。",
          },
          {
            title: "会弄错数据的写法",
            body: "它会指出：替代内容还没写就先删除、标记写在数据之前，或把列举的第一页当成全部。",
          },
          { title: "故障试运行", body: "`--trial` 在存储故障下再运行一次程序。" },
          {
            title: "在 CI 里守住预算",
            body: "超出预算或基线时，`sonde check` 让任务失败；GitHub Action 只保留一条 PR 评论。",
          },
          {
            title: "给编码 Agent 用",
            body: "`show -f json` 以 JSON 给出计划，每项改动都附文件和行号；`sonde review` 拿运行记录核对 Agent 的说法，改完再核对一遍。",
          },
          {
            title: "在另一个存储上重放",
            body: "`sonde replay` 在另一个存储上重演一次运行，指出哪里应答不同，以及在那里要花多少钱。",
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
            title: "需要改代码吗？",
            body: "一般不用。`sonde run` 用环境变量把程序指向本地端点，再用你的真实凭证给每个请求重新签名。",
            steps: [
              "CI 测试了 boto3、JavaScript v3、Go v2、Java v2 的 AWS SDK、AWS CLI 和 polars。",
              "Spark、Flink、rclone、DuckDB 命令行和 `docker run` 的命令由 sonde 自己配好。",
              "如果没有请求到达，它会说明怎样让这个程序的客户端指向它。",
              "若要看通用 HTTP/HTTPS 原始流量，用 httpmon；若要剖析 Apache OpenDAL 的 operator 并做 A/B 验证，用 oprobe。",
            ],
            asOf: "v56.0.0",
          },
          {
            title: "支持哪些存储？",
            body: "任何兼容 S3 的端点都行。",
            steps: [
              "例如 AWS、Cloudflare R2、MinIO、Ceph RGW、阿里云 OSS 和 Tigris；Backblaze B2、Wasabi 和 Google Cloud Storage 的 XML API 也在其中。",
              "重放结束时会列出程序依赖的功能（比如校验和、条件写入和范围读取），以及那个存储对每项的应答。",
              "`sonde endpoints test --probes` 会在一个端点上运行兼容性探测，并把每项结果和 AWS 的并列。",
            ],
            asOf: "v56.0.0",
          },
          {
            title: "能看生产环境的流量吗？",
            body: "能，而且不用让它经过 sonde。`sonde import` 把 S3 访问日志、CloudTrail、HAR 文件和 OpenTelemetry 链路读成操作，给出同样的发现（CloudTrail 没有耗时）。跑在 Kubernetes 或无服务器平台上的任务就这样看。",
            asOf: "v56.0.0",
          },
        ],
      },
    ],
  },
});
