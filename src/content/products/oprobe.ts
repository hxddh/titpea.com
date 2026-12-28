import { defineProduct } from "../schema";

// oprobe: a profiler for Apache OpenDAL operators. Facts: the repo's README.md,
// README.zh-CN.md, CHANGELOG.md, docs/install.md, docs/app.md and docs/privacy.md
// at v9.10.0 (copy and cards), rechecked with docs/cli.md at v14.0.0 (prove, FAQ). The
// captured outputs are verbatim stdout of `oprobe demo` and `oprobe prove last
// --detail` (its two method notes and its next and save lines left out) on the
// v17.0.0 Linux build, and the screenshots are its GTK 4 window at 2x on that same
// run, with the remedy proved from the window (scripts/captures/README.md).
// The name is not translated; the Chinese README calls it an OpenDAL operator 的性能剖析器.
export default defineProduct({
  slug: "oprobe",
  line: "storage",
  type: "desktop",
  platforms: [{ id: "macos", intel: "v14.0.0" }, { id: "windows" }, { id: "linux" }],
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
        "Runs, with their object keys and request IDs but never credentials, in oprobe’s data folder on this computer; a run deletes the test data it wrote when it ends, though a run killed hard can leave it behind.",
    },
    stack: ["Rust", "Apache OpenDAL"],
    releaseHighlights: {
      version: "v18.0.0",
      written: "2026-12-28",
      items: [
        "A replay keeps the program’s own pace, so a proof on a throttled service matches the real engine more closely.",
        "It shows how many units of work are in progress, and whether they wait for storage, a retry or the program itself.",
        "A healthy service is no longer said to have a bandwidth cap.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "oprobe",
      image: {
        src: "/assets/oprobe-prove-en.webp",
        alt: "oprobe’s Operator view after a prove on its demo lab: goodput +36.3% with a 95% interval of +19.2% to +55.7% over three pairs of trials, marked improved, a forest plot of six metrics with p99 down 68.5%, and the time per operation by stage, server wait falling from 16.0 ms to 10.8 ms.",
        width: 2542,
        height: 1702,
      },
      caption: "One run on the built-in lab, its remedy proved: goodput up 36.3%.",
      asOf: "v17.0.0",
    },
    showcases: [
      {
        src: "/assets/oprobe-profile-en.webp",
        alt: "oprobe’s Profile view of a demo run: about 1,000 operations a second, p99 261 ms, and one finding, server stragglers, with its measurements, the share of operations slower than each latency, the remedy layers.tail_cut and its trade-off.",
        width: 2542,
        height: 1702,
        asOf: "v17.0.0",
        title: "Every finding shows its numbers",
        body: "A run opens on what it found: how many requests lag, the time they cost, the latency curve behind the claim, one remedy and its trade-off.",
      },
      {
        src: "/assets/oprobe-table-en.webp",
        alt: "The table under the finding on server stragglers: 8,012 rows, slowest first, each request with its time, API, key, total, time to first byte, bytes, attempt and status; the ones on screen all took 262 or 263 ms",
        width: 2542,
        height: 1702,
        asOf: "v17.0.0",
        title: "Then open the requests behind it",
        body: "A finding opens into a table of its requests. Sort it, filter it, or pick a row to follow that operation request by request.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "The script installs both app and CLI; GitHub Releases also ships Windows `.msi`, `.deb`/`.rpm` and a CLI-only build.",
      items: [
        {
          comment: "Install (macOS, Linux)",
          command: "curl -fsSL https://github.com/hxddh/oprobe/releases/latest/download/install.sh | sh",
          install: { on: ["macos", "linux"] },
        },
        {
          comment: "Profile a misbehaving S3 lab on your laptop: no account needed",
          command: "oprobe demo",
          capturedOutput:
            "[Attention] 2.2% of PutObject, 2.1% of HeadObject and 2.7% of GetObject requests wait far longer for\n  the server's first byte than their peers (stragglers).\n  lab://demo · small-files · 8.0 s · run 20261227-235155-e9e2\n  ▲ 1 tail_stragglers (high confidence)\n      52 PutObject stragglers wait ~261ms for the first byte against ~9.48ms for a typical\n      PutObject; 16 HeadObject stragglers wait ~261ms for the first byte against ~9.45ms for a\n      typical HeadObject; 132 GetObject stragglers wait ~261ms for the first byte against ~9.50ms\n      for a typical GetObject; operation p50 9.64ms · p99 261ms\n      remedy: layers.tail_cut + layers.retry.min_delay — re-issue requests far slower than their\n        peers, after a short retry backoff (TailCutLayer + RetryLayer::with_min_delay)\n      note: each cut request is sent again: more requests per operation, and more bytes when the cut\n        one had started its body\n      next: oprobe prove 20261227-235155-e9e2 tail_stragglers\n  1001.5 ops/s · 56.5 MiB/s · p50 9.64ms · p99 261ms · errors 0.00%\n  full profile: oprobe show 20261227-235155-e9e2 --detail · terms: https://github.com/hxddh/oprobe/blob/v17.0.0/docs/concepts.md#glossary",
          asOf: "v17.0.0",
        },
        {
          comment: "A/B-test every remedy, keep what helps and print one layer diff",
          command: "oprobe prove last --detail",
          capturedOutput:
            'Set `layers.tail_cut = on`, `layers.tail_cut.percentile = 90`, `layers.retry.min_delay = 20ms`: goodput 1006 ops/s → 1392 ops/s, p99 -68.6 %, high confidence.\n  ✓ kept      tail_stragglers: layers.tail_cut=on layers.tail_cut.percentile=90 layers.retry.min_delay=20ms\n             goodput 1006 → 1392 ops/s, p99 -68.6 %; server −5.08ms, retry +0.52ms per operation\nproven in step 1: 1 change tried, 1 kept\nimproved on goodput: +38.5 %, 95 % interval [+21.2, +58.2] (3 pairs of trials, noise ±2.0 %) · lab://demo (local lab)\nchange by metric (95 % intervals; ┊ no change, ░ noise; only the objective decides):\n  goodput (objective)  +38.5 % [+21.2 %, +58.2 %]                      ┊    ├──●────┤\n  p99                  -68.6 % [-72.3 %, -64.3 %]      ├●┤             ┊\n  requests/op          +2.0 % [-10.1 %, +15.7 %]                     ├─●──┤\n  bytes moved/byte     +0.3 % [-11.5 %, +13.8 %]                     ├─●──┤\n  throttled            +0.00 pp [-0.13 pp, +0.09 pp]    ├───────────────●──────────┤\n  errors               +0.00 pp [-0.13 pp, +0.09 pp]   ├────────────────●───────────┤\ntime per operation by stage (A → B, change with its 95 % interval; not decisive):\n  without the 90 operations a trial\'s end cut short: a wait longer than a trial is not in it\n  server      15.8ms → 10.7ms    −5.08ms [−5.95ms, −4.21ms]\n  retry       0.00ms → 0.52ms    +0.52ms [+0.50ms, +0.54ms]\n  client      0.10ms → 0.14ms    +0.04ms [+0.02ms, +0.06ms]\n  connect     0.00ms → 0.00ms    +0.00ms [+0.00ms, +0.01ms]\n  download    0.00ms → 0.00ms    +0.00ms [−0.00ms, +0.01ms]\n  upload      0.01ms → 0.01ms    +0.00ms [−0.00ms, +0.00ms]\n  queue       0.01ms → 0.01ms    +0.00ms [−0.00ms, +0.00ms]\n+ TailCutLayer::builder().percentile(90).safety_factor(1.5).min_samples(32).min_deadline(Duration::from_millis(50)).max_deadline(Duration::from_secs(10)).build()\n~ RetryLayer::new().with_min_delay(Duration::from_millis(20))\nop.toml:\n[layers]\nretry = { min_delay = "20ms" }\ntail_cut = { percentile = 90 }\nor as options of Operator::from_uri (OpenDAL 0.60):\nlayers=timeout,tail_cut,retry\nlayer.tail_cut.percentile=90\nlayer.tail_cut.safety_factor=1.5\nlayer.tail_cut.min_samples=32\nlayer.tail_cut.min_deadline=50ms\nlayer.tail_cut.max_deadline=10000ms\nlayer.retry.min_delay=20ms',
          asOf: "v17.0.0",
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
            body: "Each backend request is split into queue, connect, send, first byte, body and the wait before a retry.",
          },
          {
            title: "One remedy per finding",
            body: "It names the cause and one `op.toml` change, such as `layers.tail_cut`. Whether it helps is for `prove` to measure.",
          },
          {
            title: "Proved before you ship",
            body: "`oprobe prove` runs each remedy against your current operator (A B A B), keeps what helps and prints one diff.",
          },
          {
            title: "Profile production",
            body: "Add `oprobe-trace` to the operator in your own service; the `.oprobe` file it writes opens like any local run.",
          },
          {
            title: "A window or a terminal",
            body: "`oprobe` opens a window on a desktop, and the same views in the terminal over SSH.",
          },
          {
            title: "Compare runs side by side",
            body: "Set two runs or operators side by side; two production traces also get a verdict: better, unchanged or worse.",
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
            body: "The common ones are built in: S3, GCS, Azure Blob, OSS, COS, OBS, B2 and WebDAV, plus the local file system, memory and the lab.",
            steps: [
              "Build from source with `--features all-services` to add the remaining OpenDAL services.",
              "oprobe profiles Apache OpenDAL operators; to record arbitrary SDKs or CLI tools against S3, use sonde.",
            ],
            asOf: "v18.0.0",
          },
          {
            title: "Is it safe to point at real storage?",
            body: "A run writes only under a fresh `oprobe-run-<id>/` prefix and deletes it at the end; a run killed hard can leave it behind.",
            steps: [
              "`--dry-run` prints the plan and checks access by listing one key and writing and deleting a 1-byte probe; it stores nothing.",
              "`--read-only` refuses every write.",
              "`--max-requests`, `--max-bytes` and `--max-duration` are hard budgets; a first run on real storage gets a time budget unless you set one.",
            ],
            asOf: "v18.0.0",
          },
          {
            title: "Can I use it as a CI gate?",
            body: "With care: oprobe is a profiler, not a CI gate, and a profile of shared storage varies from run to run.",
            steps: [
              "`-o json` prints one JSON document, and the exit codes are stable.",
              "`oprobe prove` exits with code 3 when a change makes the operator worse.",
            ],
            asOf: "v18.0.0",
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
    summary: "剖析 OpenDAL operator，逐一证明修复有效。",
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
        "没有遥测，也不检查更新。你启动运行或 prove 时，它才访问你指定的存储，必要时也访问该云的凭证服务。演示实验室只在这台电脑上运行。",
      stays:
        "运行记录（含对象键和请求 ID，但从不含凭证）存在这台电脑上 oprobe 的数据目录里；运行结束时会删掉它写入的测试数据，但被强行终止的运行可能留下它。",
    },
    stack: ["Rust", "Apache OpenDAL"],
    releaseHighlights: {
      version: "v18.0.0",
      items: [
        "重放会照着程序自己的节奏来，在限流的服务上，证明的结果更接近真实引擎。",
        "能看到同时有多少个任务在进行，以及它们在等存储、等重试，还是在等程序自己。",
        "服务本身正常时，不再误报带宽上限。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "oprobe",
      image: {
        src: "/assets/oprobe-prove-zh.webp",
        alt: "oprobe 在演示实验室上证明之后的 Operator 视图：三对试验中有效吞吐提升 36.8%，95% 区间为 +19.7% 到 +56.3%，结论是有改善。森林图列出六项指标，其中 p99 下降 68.5%；下方是每个操作在各阶段的时间，等待服务端从 16.1 毫秒降到 10.9 毫秒。",
        width: 2538,
        height: 1698,
      },
      caption: "内置实验室的一次运行，改法已证明：有效吞吐提升 36.8%。",
      asOf: "v17.0.0",
    },
    showcases: [
      {
        src: "/assets/oprobe-profile-zh.webp",
        alt: "oprobe 对演示运行的“剖析”视图：每秒约 1000 次操作，p99 为 261 毫秒。唯一一条发现是服务端慢请求，列出各项测量、慢于各延迟的操作占比、改法 layers.tail_cut 和它的代价。",
        width: 2538,
        height: 1698,
        asOf: "v17.0.0",
        title: "每条发现都有数字可查",
        body: "打开一次运行，先看到它的发现：多少请求掉队、占用多少时间、对应的延迟曲线，以及一个改法和它的代价。",
      },
      {
        src: "/assets/oprobe-table-zh.webp",
        alt: "“服务端慢请求”这条发现下面的表格：共 7,939 行，最慢的在前，逐个列出请求的时间、API、键、总耗时、首字节、字节数、第几次尝试和状态码；画面里的请求都用了 262 或 263 毫秒",
        width: 2538,
        height: 1698,
        asOf: "v17.0.0",
        title: "再点开它背后的请求",
        body: "每条发现都能展开成一张请求表。可以排序、筛选；选中一行，就能逐个请求看那次操作。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "安装脚本会装好应用和命令行。GitHub Releases 另有 Windows `.msi`、`.deb`/`.rpm` 和只含命令行的版本。",
      items: [
        {
          comment: "安装（macOS、Linux）",
          command: "curl -fsSL https://github.com/hxddh/oprobe/releases/latest/download/install.sh | sh",
          install: { on: ["macos", "linux"] },
        },
        {
          comment: "在本机一个故意有毛病的 S3 实验室上试，不用账号",
          command: "oprobe demo",
          capturedOutput:
            "[Attention] 2.2% of PutObject, 2.1% of HeadObject and 2.7% of GetObject requests wait far longer for\n  the server's first byte than their peers (stragglers).\n  lab://demo · small-files · 8.0 s · run 20261227-235155-e9e2\n  ▲ 1 tail_stragglers (high confidence)\n      52 PutObject stragglers wait ~261ms for the first byte against ~9.48ms for a typical\n      PutObject; 16 HeadObject stragglers wait ~261ms for the first byte against ~9.45ms for a\n      typical HeadObject; 132 GetObject stragglers wait ~261ms for the first byte against ~9.50ms\n      for a typical GetObject; operation p50 9.64ms · p99 261ms\n      remedy: layers.tail_cut + layers.retry.min_delay — re-issue requests far slower than their\n        peers, after a short retry backoff (TailCutLayer + RetryLayer::with_min_delay)\n      note: each cut request is sent again: more requests per operation, and more bytes when the cut\n        one had started its body\n      next: oprobe prove 20261227-235155-e9e2 tail_stragglers\n  1001.5 ops/s · 56.5 MiB/s · p50 9.64ms · p99 261ms · errors 0.00%\n  full profile: oprobe show 20261227-235155-e9e2 --detail · terms: https://github.com/hxddh/oprobe/blob/v17.0.0/docs/concepts.md#glossary",
          asOf: "v17.0.0",
        },
        {
          comment: "对每个改法做 A/B 测试，留下有用的，输出一份 layer diff",
          command: "oprobe prove last --detail",
          capturedOutput:
            'Set `layers.tail_cut = on`, `layers.tail_cut.percentile = 90`, `layers.retry.min_delay = 20ms`: goodput 1006 ops/s → 1392 ops/s, p99 -68.6 %, high confidence.\n  ✓ kept      tail_stragglers: layers.tail_cut=on layers.tail_cut.percentile=90 layers.retry.min_delay=20ms\n             goodput 1006 → 1392 ops/s, p99 -68.6 %; server −5.08ms, retry +0.52ms per operation\nproven in step 1: 1 change tried, 1 kept\nimproved on goodput: +38.5 %, 95 % interval [+21.2, +58.2] (3 pairs of trials, noise ±2.0 %) · lab://demo (local lab)\nchange by metric (95 % intervals; ┊ no change, ░ noise; only the objective decides):\n  goodput (objective)  +38.5 % [+21.2 %, +58.2 %]                      ┊    ├──●────┤\n  p99                  -68.6 % [-72.3 %, -64.3 %]      ├●┤             ┊\n  requests/op          +2.0 % [-10.1 %, +15.7 %]                     ├─●──┤\n  bytes moved/byte     +0.3 % [-11.5 %, +13.8 %]                     ├─●──┤\n  throttled            +0.00 pp [-0.13 pp, +0.09 pp]    ├───────────────●──────────┤\n  errors               +0.00 pp [-0.13 pp, +0.09 pp]   ├────────────────●───────────┤\ntime per operation by stage (A → B, change with its 95 % interval; not decisive):\n  without the 90 operations a trial\'s end cut short: a wait longer than a trial is not in it\n  server      15.8ms → 10.7ms    −5.08ms [−5.95ms, −4.21ms]\n  retry       0.00ms → 0.52ms    +0.52ms [+0.50ms, +0.54ms]\n  client      0.10ms → 0.14ms    +0.04ms [+0.02ms, +0.06ms]\n  connect     0.00ms → 0.00ms    +0.00ms [+0.00ms, +0.01ms]\n  download    0.00ms → 0.00ms    +0.00ms [−0.00ms, +0.01ms]\n  upload      0.01ms → 0.01ms    +0.00ms [−0.00ms, +0.00ms]\n  queue       0.01ms → 0.01ms    +0.00ms [−0.00ms, +0.00ms]\n+ TailCutLayer::builder().percentile(90).safety_factor(1.5).min_samples(32).min_deadline(Duration::from_millis(50)).max_deadline(Duration::from_secs(10)).build()\n~ RetryLayer::new().with_min_delay(Duration::from_millis(20))\nop.toml:\n[layers]\nretry = { min_delay = "20ms" }\ntail_cut = { percentile = 90 }\nor as options of Operator::from_uri (OpenDAL 0.60):\nlayers=timeout,tail_cut,retry\nlayer.tail_cut.percentile=90\nlayer.tail_cut.safety_factor=1.5\nlayer.tail_cut.min_samples=32\nlayer.tail_cut.min_deadline=50ms\nlayer.tail_cut.max_deadline=10000ms\nlayer.retry.min_delay=20ms',
          asOf: "v17.0.0",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "从一次运行到证明有效",
        items: [
          {
            title: "逐阶段看每个请求",
            body: "每个后端请求拆成排队、建连、发送、等首字节、传输和重试前的等待。",
          },
          {
            title: "每条发现只给一个改法",
            body: "说明原因，再给出一处 `op.toml` 改动，例如 `layers.tail_cut`。到底有没有用，由 `prove` 来测。",
          },
          {
            title: "上线之前先证明",
            body: "`oprobe prove` 让每个改法与现有 operator 交错运行（A B A B），留下有用的，输出一份 layer diff。",
          },
          {
            title: "剖析生产环境",
            body: "给你自己的 operator 加上 `oprobe-trace` 层，存下的 `.oprobe` 文件和本地运行一样打开。",
          },
          {
            title: "原生窗口或终端",
            body: "在桌面上运行 `oprobe` 打开窗口；通过 SSH 或没有显示器时，同样的内容在终端里打开。",
          },
          {
            title: "并排对比运行",
            body: "把两次运行或几个 operator 放在一起看。两份生产记录还会得出结论：变好、没变或变差。",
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
            body: "常见的都已内置：S3、GCS、Azure Blob、OSS、COS、OBS、B2 和 WebDAV，还有本地文件系统、内存和实验室。",
            steps: [
              "从源码构建时加 `--features all-services` 即可包含其余 OpenDAL 服务。",
              "oprobe 专门剖析 Apache OpenDAL 的 operator；想录制任意 SDK 或命令行对 S3 的流量，用 sonde。",
            ],
            asOf: "v18.0.0",
          },
          {
            title: "可以直接对真实存储运行吗？",
            body: "一次运行只写在新的 `oprobe-run-<id>/` 前缀下，结束时删除；被强行终止的运行可能留下它。",
            steps: [
              "`--dry-run` 打印计划，并检查访问权限：列出一个键，写入再删除一个 1 字节的探测文件，什么也不保存。",
              "`--read-only` 拒绝一切写入。",
              "`--max-requests`、`--max-bytes` 和 `--max-duration` 是硬性预算；第一次对真实存储运行时，如果你没设预算，它会自动加一个时间上限。",
            ],
            asOf: "v18.0.0",
          },
          {
            title: "能把它当作 CI 关卡吗？",
            body: "要谨慎。oprobe 是性能剖析器，不是 CI 关卡；共享存储上的结果，每次都会有出入。",
            steps: [
              "`-o json` 输出一份 JSON 文档，退出码是稳定的。",
              "改动让 operator 变差时，`oprobe prove` 以退出码 3 结束。",
            ],
            asOf: "v18.0.0",
          },
        ],
      },
    ],
  },
});
