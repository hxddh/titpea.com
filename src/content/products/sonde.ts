import { defineProduct } from "../schema";

// sonde: records a program's S3 traffic and reads it as operations. Facts:
// the repo's README.md, CHANGELOG.md, docs/security.md, docs/recording.md,
// docs/configuration.md, docs/cli.md, docs/ci.md, docs/trials.md, docs/agents.md and
// docs/credentials.md at v31.0.0 (cards) and v37.0.0 (FAQ, rechecked at v40.0.0); the screenshots are
// the repository's docs/images at v31.0.0 (run-view, run-view-zh, run, fix).
// The name is not translated (the app says "sonde" in both languages; its
// Chinese tagline is 对象存储诊断). Pictures: the app's own shots test
// (app/tests/shots.test.tsx), 1x, Nov 2026.
export default defineProduct({
  slug: "sonde",
  line: "storage",
  type: "desktop",
  platforms: [{ id: "macos" }, { id: "windows" }, { id: "linux" }],
  license: "Apache-2.0",
  repo: "hxddh/sonde",
  featured: {
    order: 1,
    image: {
      src: {
        en: "/assets/sonde-runview-en.webp",
        zh: "/assets/sonde-runview-zh.webp",
      },
      width: 1270,
      height: 810,
      alt: {
        en: "A sonde run of a SlateDB program: 172 requests in 467 ms, a chart of requests in flight, and its operations, each with what came before it.",
        zh: "sonde 里一个 SlateDB 程序的运行：467 毫秒内 172 个请求、同时在途的请求图，以及每个操作和它之前发生了什么。",
      },
    },
  },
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
        "No telemetry or background requests: it talks to your S3 endpoints (and STS for an assumed role) for what you start, and checks for updates only when you ask.",
      stays: "Runs, their index, bucket size caches and the audit log, in sonde’s data folder on this computer.",
    },
    stack: ["S3-compatible"],
    releaseHighlights: {
      version: "v40.0.0",
      written: "2026-12-19",
      items: [
        "A run’s head gives one verdict on what limits it; when every request failed, it says why instead, such as a store never reached or AccessDenied, and names the next step.",
        "A trial no longer says a read survived when the SDK gave up on it: it counts the reads given up and says how many attempts to allow.",
        "Runs recorded in the app are held to the program’s runs before, as `sonde run`’s are, and the program a Run started ends if the app is killed or crashes.",
        "A middle click on a run in the runs list opens it in its own window; on Windows 11 the sidebar and toolbar show the window’s Mica, and controls take the system’s accent colour.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "sonde",
      image: {
        src: "/assets/sonde-runview-en.webp",
        alt: "A sonde run of a SlateDB program on the built-in demo: its 467 ms split into the program’s own time and S3 round trips, 172 requests, a chart of requests in flight, and the operations, each with what came before it.",
        width: 1270,
        height: 810,
      },
      caption: "A demo run: its time split into the program and S3 round trips.",
      asOf: "v31.0.0",
    },
    showcases: [
      {
        src: "/assets/sonde-run-en.webp",
        alt: "A run’s Output tab: a curl command’s 18 requests to the demo store, two of them errors, its output on the left and the operations beside it, with Run again at the top.",
        width: 1270,
        height: 810,
        asOf: "v31.0.0",
        title: "Run a command and watch its requests",
        body: "A run’s Output tab sets the program’s output beside the S3 requests it sent.",
      },
      {
        src: "/assets/sonde-fix-en.webp",
        alt: "What to change for a finding: three objects checked with HEAD and then read with GET, about 63 ms of 1.13 s to save, export.py lines 18 and 19, the boto3 code to change, and Apply and run again.",
        width: 1270,
        height: 810,
        asOf: "v31.0.0",
        title: "Each finding says what to change",
        body: "It gives the time the change saves, the line that sent the requests and the setting or SDK code to change; Apply and run again measures it.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "GitHub Releases has terminal binaries for Linux, macOS and Windows, and the desktop app as a macOS .dmg, a Linux tarball and a Windows zip. On Linux the binary needs glibc 2.35 or later, or the static build the script picks.",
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
            body: "It recognises multipart uploads, retries, listings, and commits of Iceberg, Delta Lake, Hudi, Paimon, SlateDB and Lance.",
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
            body: "`show -f json` gives the plan as JSON, each change with its file and line; a rerun says if it worked.",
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
              "sonde sets up Spark, Flink, rclone, the DuckDB CLI and `docker run` commands itself.",
              "When nothing reaches it, it says how to point that program’s client at it.",
            ],
            asOf: "v40.0.0",
          },
          {
            title: "Which stores does it work with?",
            body: "Any S3-compatible endpoint.",
            steps: [
              "Among them: AWS, Cloudflare R2, MinIO, Ceph RGW, Aliyun OSS, Tigris, Backblaze B2, Wasabi and Google Cloud Storage’s XML API.",
              "A replay ends with what the program relies on, such as checksums, conditional writes and ranges, and how that store answers each.",
              "`sonde endpoints test --probes` runs the compatibility probes on an endpoint and sets each verdict beside AWS’s.",
            ],
            asOf: "v40.0.0",
          },
          {
            title: "Can it read production traffic?",
            body: "Yes, without running it through sonde: `sonde import` reads S3 access logs, CloudTrail, HAR files and OpenTelemetry traces as operations, with the same findings (CloudTrail has no timings). That is how to read a job on Kubernetes or serverless.",
            asOf: "v40.0.0",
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
    summary: "让程序经过它运行，把 S3 流量读成操作。",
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
        "没有遥测，也没有后台请求：它只为你启动的事访问你的 S3 端点（扮演角色时还有 STS），只在你要求时检查更新。",
      stays: "运行记录、它们的索引、存储桶大小的缓存和审计日志，都存在这台电脑上 sonde 的数据目录里。",
    },
    stack: ["S3 兼容"],
    releaseHighlights: {
      version: "v40.0.0",
      items: [
        "运行的开头对受限于什么只给一个结论；所有请求都失败时，改为说明原因（比如连不到存储，或 AccessDenied），并写出下一步。",
        "SDK 放弃了某次读取时，试验不再说它“存活”，而是数出放弃了几次读取，并给出应允许的尝试次数。",
        "在应用里录制的运行，和 `sonde run` 一样承接同一程序上一次运行的结论；应用被杀死或崩溃时，它的“运行”启动的程序也随之结束。",
        "在运行列表里用鼠标中键点一个运行，会在单独的窗口里打开它；在 Windows 11 上，侧栏和工具栏透出窗口的 Mica 材质，控件使用系统的强调色。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "sonde",
      image: {
        src: "/assets/sonde-runview-zh.webp",
        alt: "中文界面下 sonde 里一个 SlateDB 程序的运行：467 毫秒分成程序自己的时间和 S3 往返，172 个请求，同时在途请求的图，以及每个操作和它之前发生了什么。",
        width: 1270,
        height: 810,
      },
      caption: "一次演示运行：耗时拆成程序自身和 S3 往返。",
      asOf: "v31.0.0",
    },
    showcases: [
      {
        src: "/assets/sonde-run-en.webp",
        alt: "一次运行的 Output 页（英文界面）：一条 curl 命令对演示存储发出的 18 个请求，其中两个出错；左边是输出，右边是操作，顶上有 Run again。",
        width: 1270,
        height: 810,
        asOf: "v31.0.0",
        title: "运行一条命令，看它发出的请求",
        body: "一次运行的输出页，把程序的输出和它发出的 S3 请求并排列出。",
      },
      {
        src: "/assets/sonde-fix-en.webp",
        alt: "一条发现该改什么（英文界面）：三个对象先用 HEAD 检查再用 GET 读取，约能省下 1.13 秒里的 63 毫秒；它指出 export.py 第 18、19 行，给出要改的 boto3 代码，并提供 Apply and run again。",
        width: 1270,
        height: 810,
        asOf: "v31.0.0",
        title: "每条发现都写明该改什么",
        body: "它写出改了能省多少时间、发出请求的那行代码，以及该改的设置或 SDK 代码；Apply and run again 会实测省下多少。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "GitHub Releases 页面有 Linux、macOS 和 Windows 的终端版，桌面应用则有 macOS 的 .dmg、Linux 的压缩包和 Windows 的 zip。Linux 上的二进制需要 glibc 2.35 或更新版本，不满足时用静态版，安装脚本会自动选它。",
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
            body: "它能认出分段上传、重试、列举，以及 Iceberg、Delta Lake、Hudi、Paimon、SlateDB 和 Lance 的提交。",
          },
          { title: "故障试运行", body: "`--trial` 在存储故障下再运行一次程序。" },
          {
            title: "在 CI 里守住预算",
            body: "超出预算或基线时，`sonde check` 让任务失败；GitHub Action 只保留一条 PR 评论。",
          },
          {
            title: "给编码 Agent 用",
            body: "`show -f json` 以 JSON 给出计划，每项改动都附文件和行号；再运行一次就知道改好没有。",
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
            ],
            asOf: "v40.0.0",
          },
          {
            title: "支持哪些存储？",
            body: "任何兼容 S3 的端点都行。",
            steps: [
              "例如 AWS、Cloudflare R2、MinIO、Ceph RGW、阿里云 OSS 和 Tigris；Backblaze B2、Wasabi 和 Google Cloud Storage 的 XML API 也在其中。",
              "重放结束时会列出程序依赖的功能（比如校验和、条件写入和范围读取），以及那个存储对每项的应答。",
              "`sonde endpoints test --probes` 会在一个端点上运行兼容性探测，并把每项结果和 AWS 的并列。",
            ],
            asOf: "v40.0.0",
          },
          {
            title: "能看生产环境的流量吗？",
            body: "能，而且不用让它经过 sonde。`sonde import` 把 S3 访问日志、CloudTrail、HAR 文件和 OpenTelemetry 链路读成操作，给出同样的发现（CloudTrail 没有耗时）。跑在 Kubernetes 或无服务器平台上的任务就这样看。",
            asOf: "v40.0.0",
          },
        ],
      },
    ],
  },
});
