import { defineProduct } from "../schema";

// oprobe: a profiler for Apache OpenDAL operators. Facts: the repo's README.md,
// README.zh-CN.md, CHANGELOG.md, docs/install.md, docs/app.md and docs/privacy.md
// at v9.10.0 (copy, FAQ and cards). The hero and the demo's captured output are
// the `oprobe demo` run printed in docs/getting-started.md at v9.10.0. The
// repository's only app screenshots show 2.0.1, whose toolbar and commands are
// gone, so the page shows none until there are captures of the current app.
// The name is not translated; the Chinese README calls it an OpenDAL operator 的性能剖析器.
export default defineProduct({
  slug: "oprobe",
  line: "storage",
  type: "desktop",
  platforms: [{ id: "macos" }, { id: "windows" }, { id: "linux" }],
  license: "Apache-2.0",
  firstOpen: { macos: "once", macosFrom: "15", windows: true },
  repo: "hxddh/oprobe",
  icon: "/assets/icons/oprobe.webp",
  og: "/assets/og-oprobe.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "oprobe",
    description:
      "Desktop app and CLI that profiles Apache OpenDAL operators: it traces every backend request, names one change per finding and proves it with an A/B test.",
    eyebrow: "OpenDAL operator profiler",
    headline: "Find the OpenDAL fix, then prove it.",
    lead: "oprobe traces every request your OpenDAL operator sends, stage by stage, names one change for each finding, and A/B-tests it before you ship.",
    summary: "Profile OpenDAL operators and prove each fix.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/oprobe/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/oprobe",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "No telemetry or update checks: it talks to the storage you point it at (and that cloud’s credential services when needed) only for a run or a prove you start; the demo lab stays on this computer.",
      stays:
        "Runs, with their object keys and request IDs but never credentials, in oprobe’s data folder on this computer; a run deletes the test data it wrote.",
    },
    stack: ["Rust", "Apache OpenDAL"],
    releaseHighlights: {
      version: "v9.10.0",
      items: [
        "A run of a proven `op.toml` now measures the change: when the operator has `TailCutLayer`, the run warms up past the layer’s first 10 s, as `prove` does.",
        "`show A B` and the app’s Compare say what a stored prove expected and what the new run observed; after Save, the app offers Run With Saved Operator.",
        "`FoyerLayer` cache misses are no longer counted as hits, and requests after the 512th of an operation now count.",
        "Runs and prove files no longer keep the SSE-C key, `aws_sse_kms_key_id`, WebHDFS’s delegation token or a proxy’s password.",
        "A trace of an S3-compatible service such as R2, B2, Wasabi or MinIO reproduces against that service, not against AWS.",
      ],
    },
    visual: {
      kind: "terminalBrief",
      label: "oprobe",
      kicker: "Output from the getting-started guide",
      status: "Attention",
      command: "oprobe demo",
      filesLabel: "NEXT",
      files: ["oprobe prove 20261130-102347-bb72 tail_stragglers"],
      briefLabel: "The remedy it names",
      brief:
        "remedy: layers.tail_cut + layers.retry.min_delay — re-issue requests far slower than their peers, after a short retry backoff (TailCutLayer + RetryLayer::with_min_delay)",
      footnotes: ["lab://demo · small-files · 8.0 s", "1001.7 ops/s · p50 9.71ms · p99 261ms"],
    },
    commands: {
      title: "Get started",
      sub: "The script installs the app and the CLI. GitHub Releases also has a Windows .msi and PowerShell script, .deb and .rpm packages, and a CLI-only build for servers and CI.",
      items: [
        {
          comment: "Install (macOS, Linux)",
          command: "curl -fsSL https://github.com/hxddh/oprobe/releases/latest/download/install.sh | sh",
        },
        {
          comment: "Profile a misbehaving S3 lab on your laptop: no account needed",
          command: "oprobe demo",
          capturedOutput:
            "[Attention] 2.6% of GetObject, 2.4% of PutObject and 2.3% of HeadObject requests wait far longer for\n  the server's first byte than their peers (stragglers).\n  lab://demo · small-files · 8.0 s · run 20261130-102347-bb72\n  ▲ 1 tail_stragglers (high confidence)\n      123 GetObject stragglers wait ~261ms for the first byte against ~9.57ms for a typical\n      GetObject; 59 PutObject stragglers wait ~261ms for the first byte against ~9.52ms for a\n      typical PutObject; 18 HeadObject stragglers wait ~260ms for the first byte against ~9.52ms for\n      a typical HeadObject; operation p50 9.71ms · p99 261ms\n      remedy: layers.tail_cut + layers.retry.min_delay — re-issue requests far slower than their\n        peers, after a short retry backoff (TailCutLayer + RetryLayer::with_min_delay)\n      note: each cut request is sent again: more requests per operation, and more bytes when the cut\n        one had started its body\n      next: oprobe prove 20261130-102347-bb72 tail_stragglers\n  1001.7 ops/s · 56.4 MiB/s · p50 9.71ms · p99 261ms · errors 0.00%\n  full profile: oprobe show 20261130-102347-bb72 --detail · terms: https://github.com/hxddh/oprobe/blob/v9.10.0/docs/concepts.md#glossary",
          asOf: "v9.10.0",
        },
        {
          comment: "A/B-test the remedy of the top finding",
          command: "oprobe prove last",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "From one run to a proven change",
        items: [
          {
            title: "Every request, stage by stage",
            body: "Under each operation, its backend requests split into queue, connect, send, time to first byte, body and retry backoff.",
          },
          {
            title: "One remedy per finding",
            body: "A finding names its cause and one OpenDAL remedy as an `op.toml` path, such as `layers.tail_cut`. A single run gives no numbers.",
          },
          {
            title: "Proved before you ship",
            body: "`oprobe prove` runs the current operator and the changed one interleaved, A B A B, and gives the layer diff only when the change is better.",
          },
          {
            title: "Profile production",
            body: "Add the `oprobe-trace` layer to your own operator; the `.oprobe` file it saves opens like any other run.",
          },
          {
            title: "A window or a terminal",
            body: "`oprobe` with no command opens the app: a native window when there is a display, the same app in the terminal otherwise, also over SSH.",
          },
          {
            title: "Compare runs side by side",
            body: "Two runs, or the operators of one run, in columns; differences stay a neutral colour, since only `prove` measures a change.",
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
            title: "Which storage services does it work with?",
            body: "The common ones are built in: S3, GCS, Azure Blob, OSS, COS, OBS, B2 and WebDAV, plus the local file system, memory and the lab. A build from source with `--features all-services` adds the rest.",
            asOf: "v9.10.0",
          },
          {
            title: "Is it safe to point at real storage?",
            body: "A run writes only under a fresh `oprobe-run-<id>/` prefix and deletes it at the end; a run killed hard can leave it behind.",
            steps: [
              "`--dry-run` prints the plan and sends nothing.",
              "`--read-only` refuses every write.",
              "`--max-requests`, `--max-bytes` and `--max-duration` are hard budgets.",
            ],
            asOf: "v9.10.0",
          },
          {
            title: "Can I use it as a CI gate?",
            body: "With care: oprobe is a profiler, not a CI gate, and a profile of shared storage varies from run to run.",
            steps: [
              "`-o json` prints one JSON document, and the exit codes are stable.",
              "`oprobe prove` exits with code 3 when a change makes the operator worse.",
            ],
            asOf: "v9.10.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "oprobe",
    description:
      "桌面应用和命令行：剖析 Apache OpenDAL 的 operator，按阶段记录每个后端请求，为每条发现指出一个改动，再用 A/B 测试证明它。",
    eyebrow: "OpenDAL operator 性能剖析器",
    headline: "找出 OpenDAL 的修复，再证明它有效",
    lead: "oprobe 按阶段记录 OpenDAL operator 发出的每个请求，为每条发现指出一个改动，并在上线之前用 A/B 测试证明它。",
    summary: "剖析 OpenDAL operator，并证明每一处修复。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/oprobe/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/oprobe",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "没有遥测，也不检查更新：只有在你启动运行或 prove 时，它才访问你指定的存储（需要时还有该云的凭证服务）；演示实验室只在这台电脑上运行。",
      stays:
        "运行记录（含对象键和请求 ID，但从不含凭证）存在这台电脑上 oprobe 的数据目录里；每次运行结束都会删掉它写入的测试数据。",
    },
    stack: ["Rust", "Apache OpenDAL"],
    releaseHighlights: {
      version: "v9.10.0",
      items: [
        "再次运行已证明的 `op.toml` 时能测出改动了：operator 带 `TailCutLayer` 时，运行会像 `prove` 一样先预热过该层的前 10 秒。",
        "`show A B` 和应用里的对比会写出已存的 prove 预期多少、新运行实际测得多少；保存之后，应用提供“用保存的 Operator 运行”。",
        "`FoyerLayer` 的缓存未命中不再算作命中；一个操作第 512 个之后的请求也计入了。",
        "运行记录和 prove 文件不再留下 SSE-C 密钥、`aws_sse_kms_key_id`、WebHDFS 的委托令牌和代理的密码。",
        "R2、B2、Wasabi、MinIO 等 S3 兼容服务的 trace 会在原服务上复现，而不是在 AWS 上。",
      ],
    },
    visual: {
      kind: "terminalBrief",
      label: "oprobe",
      kicker: "入门指南里的实际输出",
      status: "Attention",
      command: "oprobe demo",
      filesLabel: "下一步",
      files: ["oprobe prove 20261130-102347-bb72 tail_stragglers"],
      briefLabel: "它给出的补救措施",
      brief:
        "remedy: layers.tail_cut + layers.retry.min_delay — re-issue requests far slower than their peers, after a short retry backoff (TailCutLayer + RetryLayer::with_min_delay)",
      footnotes: ["lab://demo · small-files · 8.0 s", "1001.7 ops/s · p50 9.71ms · p99 261ms"],
    },
    commands: {
      title: "开始使用",
      sub: "安装脚本会装上应用和命令行。GitHub Releases 页面还有 Windows 的 .msi 和 PowerShell 脚本、.deb 和 .rpm 软件包，以及给服务器和 CI 用的纯命令行版。",
      items: [
        {
          comment: "安装（macOS、Linux）",
          command: "curl -fsSL https://github.com/hxddh/oprobe/releases/latest/download/install.sh | sh",
        },
        {
          comment: "在本机剖析一个“行为不良”的 S3 实验室，无需任何账号",
          command: "oprobe demo",
          capturedOutput:
            "[Attention] 2.6% of GetObject, 2.4% of PutObject and 2.3% of HeadObject requests wait far longer for\n  the server's first byte than their peers (stragglers).\n  lab://demo · small-files · 8.0 s · run 20261130-102347-bb72\n  ▲ 1 tail_stragglers (high confidence)\n      123 GetObject stragglers wait ~261ms for the first byte against ~9.57ms for a typical\n      GetObject; 59 PutObject stragglers wait ~261ms for the first byte against ~9.52ms for a\n      typical PutObject; 18 HeadObject stragglers wait ~260ms for the first byte against ~9.52ms for\n      a typical HeadObject; operation p50 9.71ms · p99 261ms\n      remedy: layers.tail_cut + layers.retry.min_delay — re-issue requests far slower than their\n        peers, after a short retry backoff (TailCutLayer + RetryLayer::with_min_delay)\n      note: each cut request is sent again: more requests per operation, and more bytes when the cut\n        one had started its body\n      next: oprobe prove 20261130-102347-bb72 tail_stragglers\n  1001.7 ops/s · 56.4 MiB/s · p50 9.71ms · p99 261ms · errors 0.00%\n  full profile: oprobe show 20261130-102347-bb72 --detail · terms: https://github.com/hxddh/oprobe/blob/v9.10.0/docs/concepts.md#glossary",
          asOf: "v9.10.0",
        },
        {
          comment: "对首要发现的补救措施做 A/B 测试",
          command: "oprobe prove last",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "从一次运行到已证明的改动",
        items: [
          {
            title: "逐阶段看每个请求",
            body: "每个操作下列出它的后端请求，分成排队、建连、发送、首字节、传输和重试退避。",
          },
          {
            title: "每条发现只给一个补救",
            body: "发现写明原因和一个 OpenDAL 补救措施，用 `op.toml` 路径表示，比如 `layers.tail_cut`。单次运行不给数字。",
          },
          {
            title: "上线之前先证明",
            body: "`oprobe prove` 交错运行当前的 operator 和改动后的 operator（A B A B），只有改动更好时才给出 layer diff。",
          },
          {
            title: "剖析生产环境",
            body: "给你自己的 operator 加上 `oprobe-trace` 这一层，它存下的 `.oprobe` 文件可以像其他运行一样打开。",
          },
          {
            title: "原生窗口或终端",
            body: "不带命令运行 `oprobe` 就打开应用：有显示器时是原生窗口，否则在终端里打开同一个应用，SSH 下也行。",
          },
          {
            title: "并排对比运行",
            body: "两次运行，或一次运行里的多个 operator，分列对照；差异只用中性色显示，因为只有 `prove` 才能衡量改动。",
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
            title: "支持哪些存储服务？",
            body: "常见的都已内置：S3、GCS、Azure Blob、OSS、COS、OBS、B2 和 WebDAV，还有本地文件系统、内存和实验室。从源码构建时加 `--features all-services` 就包含其余的服务。",
            asOf: "v9.10.0",
          },
          {
            title: "可以直接对真实存储运行吗？",
            body: "一次运行只写在新的 `oprobe-run-<id>/` 前缀下，结束时删除；被强行终止的运行可能留下它。",
            steps: [
              "`--dry-run` 只打印计划，不发出任何请求。",
              "`--read-only` 拒绝一切写入。",
              "`--max-requests`、`--max-bytes` 和 `--max-duration` 是硬性预算。",
            ],
            asOf: "v9.10.0",
          },
          {
            title: "能把它当作 CI 关卡吗？",
            body: "要谨慎：oprobe 是性能剖析器，不是 CI 关卡，共享存储上的剖析结果每次运行都会有出入。",
            steps: [
              "`-o json` 输出一份 JSON 文档，退出码是稳定的。",
              "改动让 operator 变差时，`oprobe prove` 以退出码 3 结束。",
            ],
            asOf: "v9.10.0",
          },
        ],
      },
    ],
  },
});
