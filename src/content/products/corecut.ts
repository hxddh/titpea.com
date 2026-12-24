import { defineProduct } from "../schema";

// Corecut: a read-only physical inspector for Parquet, Apache Iceberg v1–v3,
// Delta Lake and Lance datasets. Facts: the repository's README.md, crates/
// corecut-gui/nsh.json, locales/zh-CN.json, .github/workflows/release.yml and
// the v4.0.0–v6.0.1 release notes; FAQs verified at v6.0.1, CLI output
// captured at v4.0.0. Screenshots: the Linux
// v3.1.0 GTK 4 window at 2x (2640×1720) on a sample 4-partition Hive Parquet
// table, in English and Simplified Chinese.
export default defineProduct({
  slug: "corecut",
  line: "storage",
  type: "desktop",
  platforms: [{ id: "macos" }, { id: "windows" }, { id: "linux" }],
  license: "Apache-2.0",
  firstOpen: { macos: "once", windows: true },
  repo: "hxddh/corecut",
  featured: {
    order: 4,
    wide: true,
    frame: "window",
    image: {
      en: { src: "/assets/corecut-zones-en.webp", width: 2640, height: 1720, asOf: "v3.1.0" },
      zh: { src: "/assets/corecut-zones-zh.webp", width: 2640, height: 1720, asOf: "v3.1.0" },
    },
  },
  icon: "/assets/icons/corecut.webp",
  agentAccess: [{ kind: "mcp", command: "corecut mcp" }],
  og: "/assets/og-corecut.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "Corecut",
    description:
      "Read-only desktop app, CLI and MCP server for Parquet, Apache Iceberg, Delta Lake and Lance: inspect zone maps, encodings and orphans, and simulate rewrites.",
    eyebrow: "Parquet, Iceberg, Delta and Lance inspector",
    headline: "See what slows Parquet, Iceberg, Delta and Lance.",
    lead: "Reads only footers and table metadata to show why queries over-read—and simulates what a rewrite saves before touching data.",
    summary: "Read-only layout inspector and rewrite planner for Parquet, Iceberg, Delta and Lance.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/corecut/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/corecut",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "No telemetry or update checks: it reads only the local paths, S3 buckets or Iceberg REST catalog tables you open, using suffix Range requests and never writing to storage.",
      stays:
        "`.corecut` snapshots and scan history stay in folders you choose; preferences and recent locations stay in Corecut’s app data folder, and catalog tokens are never saved.",
    },
    stack: ["Rust", "Parquet", "Apache Iceberg", "Delta Lake", "Lance"],
    releaseHighlights: {
      version: "v8.0.0",
      written: "2026-12-24",
      items: [
        'Name a query with `--query "user_id = 42"` and see what it reads now and after a rewrite; with no known key there is no score.',
        "`corecut prove` compares a table before and after a rewrite, and says for each query whether the gain arrived.",
        "Lance figures are corrected and checked on public tables, a large vector column without an index is a finding, and `hf://` datasets can be scanned.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Corecut",
      image: {
        src: "/assets/corecut-overview-en.webp",
        alt: "Corecut’s Summary view on a 28-file partitioned Parquet table: health score 51/100, 89.2 MiB across 88 row groups, order judged on event_time, three findings, two dirty partition hotspots (dt=2026-12-01 and dt=2026-11-30), and the six columns by size.",
        width: 2640,
        height: 1720,
      },
      caption: "A sample Parquet table: score 51, three findings, two partitions to rewrite.",
      asOf: "v3.1.0",
    },
    showcases: [
      {
        src: "/assets/corecut-zones-en.webp",
        alt: "Corecut’s Zone Maps view for event_time: clean disjoint row-group spans for the first two days followed by stacked overlapping spans for the dirty partitions, an overlap-depth skyline underneath, and the widest spans listed on the right.",
        width: 2640,
        height: 1720,
        asOf: "v3.1.0",
        title: "Zone-map overlap, drawn to scale",
        body: "Each row group’s min–max span sits on the column’s value axis, with overlap depth below and the widest spans listed beside it.",
      },
      {
        src: "/assets/corecut-fix-en.webp",
        alt: "Corecut’s Fix Plan view sorted by event_time: projected drop from 28 to 4 files and 89.2 to 34.2 MiB, a four-stage query pruning funnel, listed assumptions, and a DuckDB maintenance script bar at the bottom.",
        width: 2640,
        height: 1720,
        asOf: "v3.1.0",
        title: "Simulate a rewrite before touching data",
        body: "Project files, row groups, bytes and four pruning stages, inspect every assumption, and copy a DuckDB, Spark, Iceberg or Trino script, or a Lance maintenance script.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "Download the CLI or desktop app from GitHub Releases and verify against `SHA256SUMS`. The Linux desktop app needs GTK 4.14 and glibc 2.39.",
      items: [
        {
          comment: "Scan a table on S3 or local disk into a .corecut snapshot",
          command: "corecut scan s3://bucket/warehouse/events --key event_time -o events.corecut",
        },
        {
          comment: "Inspect overview, findings, hotspots and columns",
          command: "corecut inspect events.corecut",
          capturedOutput:
            "Corecut · Parquet 2 · events\nHealth 52/100   Data 89.2 MiB in 28 files   Rows 448000   Probe read 1.0% (896.0 KiB)\nReclaimable 0 B (orphans 0 B, historical 0 B, dead columns 0 B)\nQuery keys: event_time (declared)\n\nFindings\n  LOW      R4 Small files / small row groups — 88.4 MiB of 89.2 MiB (99.1%)  [ev.r4]\n  LOW      R3 Out-of-order data: overlapping zone maps — 55.7 MiB of 89.2 MiB (62.5%)  [ev.r3]\n           on event_time\n  LOW      R1 Dictionary encoding degraded to PLAIN — 5.9 MiB of 89.1 MiB (6.7%)  [ev.r1]\n           on event_time, user_id, event_type +2\n\nPartition hotspots (rules firing inside one partition; --scope partition=… shows them)\n  dt=2026-12-01                        R3 R4            14 files   51.6 MiB  on event_time\n  dt=2026-11-30                        R3 R4            10 files   36.8 MiB  on event_time",
          asOf: "v4.0.0",
        },
        {
          comment: "Plan a surgical rewrite of dirty partitions and emit SQL",
          command:
            "corecut sim events.corecut --order-by event_time --rewrite dirty --query range:5+partition --emit-sql iceberg --table prod.db.events",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "From footers to a fix plan",
        items: [
          {
            title: "Footers only, never writes",
            body: "Reads Parquet footers, Iceberg manifests, Delta logs and Lance metadata via suffix Range reads—never touches data or writes.",
          },
          {
            title: "Order judged on your query keys",
            body: "Evaluates sort order only on the columns your queries filter on, per partition.",
          },
          {
            title: "Ten rules, each with its SQL",
            body: "Flags small files, overlap, PLAIN fallbacks, deletes, dead columns, old snapshots and orphans—each linked to read-only SQL.",
          },
          {
            title: "Narrow it down",
            body: "Slice in memory by finding, partition, writer or recent writes to see which writer made which files.",
          },
          {
            title: "Rewrite only what pays",
            body: "Ranks dirty partitions by savings; simulate ORDER BY, Z-order, Hilbert or codec changes and copy the script.",
          },
          {
            title: "In CI and for agents",
            body: "`corecut rank` tracks history, `--fail-on` gates CI with GitHub annotations, and `corecut mcp` serves agents over stdio.",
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
            title: "Which table formats and catalogs are supported?",
            body: "Corecut inspects plain and Hive-partitioned Parquet, Apache Iceberg v1–v3, Delta Lake and Lance, on local disk, S3-compatible storage, Hugging Face and Iceberg REST catalogs.",
            steps: [
              "A directory with a `_delta_log/` is read as a Delta table from its log; `--as-parquet` reads it as plain Parquet files instead.",
              "Pass an Iceberg REST catalog table URL with a bearer token in `CORECUT_CATALOG_TOKEN` (sent only to the catalog, never stored).",
              "When the catalog vends short-lived S3 keys for the table, Corecut reads with them; OAuth2 flows and SigV4-signed catalogs such as Glue or S3 Tables are not supported.",
              "`--no-orphans` lists only metadata directories on Iceberg, Delta and Lance tables with millions of objects.",
            ],
            asOf: "v6.0.1",
          },
          {
            title: "Does it ever modify my bucket or table?",
            body: "No. Corecut is strictly read-only: it never writes to storage or runs maintenance statements on your behalf.",
            steps: [
              "Use `--dry-run` to list and estimate requests before reading any footer, and `--max-requests` or `--max-transfer-mb` as hard scan budgets.",
              "S3 authentication follows the standard AWS chain, with `--profile`, `--endpoint`, `--region`, `--path-style` and `--no-sign` overrides.",
              "`--redact` anonymises names, paths and statistics in `.corecut` archives before you share them.",
            ],
            asOf: "v6.0.1",
          },
          {
            title: "Can I use it in CI or with coding agents?",
            body: "Yes. Every CLI command accepts `--json`, returns documented exit codes, and can run unattended on scheduled scans.",
            steps: [
              "`--fail-on <low|medium|high|critical>` exits with code 6 when a finding reaches that severity; `--annotations github` prints GitHub Actions annotations.",
              "`--keep-history <dir>` builds a shared timeline that `corecut rank` and the desktop app’s History view read.",
              "`corecut mcp --allow-root <dir>` serves read-only inspection, simulation and SQL tools over stdio; local access stays inside `--allow-root` and loopback or private-IP hosts are refused unless `--allow-internal-hosts` is passed.",
            ],
            asOf: "v6.0.1",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Corecut",
    description:
      "只读桌面应用、命令行与 MCP 服务：读取 Parquet、Apache Iceberg、Delta Lake 与 Lance 的 Footer 和元数据。诊断乱序、小文件与孤儿文件，预估重写收益并生成维护脚本。",
    eyebrow: "列存与湖仓表物理诊断",
    headline: "看清是什么拖慢了列存表",
    lead: "只读文件尾与表元数据，看清查询为何多读数据，并在动数据前预估重写收益。",
    summary: "只读诊断 Parquet、Iceberg、Delta 与 Lance 数据布局，预估重写收益。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/corecut/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/corecut",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "没有遥测，也不检查更新：只按你的指定读取本地路径、S3 桶或 Iceberg REST catalog 表，仅发送尾部 Range 请求，绝不写入存储。",
      stays:
        "`.corecut` 快照与扫描历史保存在你选定的目录里；偏好设置和最近打开记录存在本机应用数据目录，catalog 令牌从不保存。",
    },
    stack: ["Rust", "Parquet", "Apache Iceberg", "Delta Lake", "Lance"],
    releaseHighlights: {
      version: "v8.0.0",
      items: [
        '用 `--query "user_id = 42"` 写出查询，就能看到它现在和重写后各读多少；不知道查询键时不再打分。',
        "`corecut prove` 对比重写前后的表，逐条查询说明省下的读取有没有兑现。",
        "Lance 的数字已更正并用公开表核对，大向量列没有索引会列为发现；还能扫描 `hf://` 数据集。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Corecut",
      image: {
        src: "/assets/corecut-overview-zh.webp",
        alt: "Corecut 在 28 个文件的分区 Parquet 表上的“概要”视图：健康分 51/100，共 89.2 MiB、88 个行组，按 event_time 判断顺序。页面列出三条发现、两个问题集中的分区以及按大小排列的六列。",
        width: 2640,
        height: 1720,
      },
      caption: "示例 Parquet 表：51 分、三条发现、两个该先重写的分区。",
      asOf: "v3.1.0",
    },
    showcases: [
      {
        src: "/assets/corecut-zones-zh.webp",
        alt: "Corecut 中 event_time 列的 Zone Map 视图：前两天是干净不重叠的阶梯行组区间，后两个脏分区堆叠出宽重叠条，下方是取值范围上的重叠深度图，右侧列出最宽区间。",
        width: 2640,
        height: 1720,
        asOf: "v3.1.0",
        title: "Zone Map 重叠按比例画出",
        body: "每个行组的上下界按值域排布，下方绘出重叠深度，右侧直接列出覆盖最宽的行组文件。",
      },
      {
        src: "/assets/corecut-fix-zh.webp",
        alt: "Corecut 按 event_time 排序的“修复计划”视图：预计文件从 28 个降到 4 个，体积从 89.2 MiB 降到 34.2 MiB。下方展示四阶段查询裁剪漏斗、假设列表与 DuckDB 维护脚本栏。",
        width: 2640,
        height: 1720,
        asOf: "v3.1.0",
        title: "动数据前先预估重写收益",
        body: "推算重写后的文件数、行组数、体积和四阶段裁剪效果，列明每条假设，并生成 DuckDB、Spark、Iceberg、Trino 或 Lance 维护脚本。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "从 GitHub Releases 下载命令行或桌面端，并用 `SHA256SUMS` 校验。Linux 桌面端需要 GTK 4.14 与 glibc 2.39。",
      items: [
        {
          comment: "扫描 S3 或本地表，保存为 .corecut 快照",
          command: "corecut scan s3://bucket/warehouse/events --key event_time -o events.corecut",
        },
        {
          comment: "查看概要、发现、热点分区与各列情况",
          command: "corecut inspect events.corecut",
          capturedOutput:
            "Corecut · Parquet 2 · events\nHealth 52/100   Data 89.2 MiB in 28 files   Rows 448000   Probe read 1.0% (896.0 KiB)\nReclaimable 0 B (orphans 0 B, historical 0 B, dead columns 0 B)\nQuery keys: event_time (declared)\n\nFindings\n  LOW      R4 Small files / small row groups — 88.4 MiB of 89.2 MiB (99.1%)  [ev.r4]\n  LOW      R3 Out-of-order data: overlapping zone maps — 55.7 MiB of 89.2 MiB (62.5%)  [ev.r3]\n           on event_time\n  LOW      R1 Dictionary encoding degraded to PLAIN — 5.9 MiB of 89.1 MiB (6.7%)  [ev.r1]\n           on event_time, user_id, event_type +2\n\nPartition hotspots (rules firing inside one partition; --scope partition=… shows them)\n  dt=2026-12-01                        R3 R4            14 files   51.6 MiB  on event_time\n  dt=2026-11-30                        R3 R4            10 files   36.8 MiB  on event_time",
          asOf: "v4.0.0",
        },
        {
          comment: "只重写脏分区，预估范围查询裁剪并生成 Iceberg 脚本",
          command:
            "corecut sim events.corecut --order-by event_time --rewrite dirty --query range:5+partition --emit-sql iceberg --table prod.db.events",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "从文件尾到修复计划",
        items: [
          {
            title: "只读文件尾，从不写入",
            body: "仅用尾部 Range 请求读 Parquet Footer、Iceberg Manifest、Delta 日志与 Lance 元数据，绝不写存储。",
          },
          {
            title: "按查询键判断顺序",
            body: "只在查询过滤列上逐分区评估顺序，避免无关列干扰判断。",
          },
          {
            title: "十条规则，各附 SQL",
            body: "检查小文件、乱序、PLAIN 退化、删除堆积、死列、旧快照与孤儿文件，每条都附复核 SQL。",
          },
          {
            title: "缩小范围再看",
            body: "在内存里按发现、分区、写入方或近期写入切片排查，定位问题源头。",
          },
          {
            title: "只重写值得的",
            body: "按重写收益排序脏分区，模拟 ORDER BY、Z-order、Hilbert 或换编码并直接复制脚本。",
          },
          {
            title: "接入 CI 和编码 Agent",
            body: "`corecut rank` 追踪历史，`--fail-on` 配合 GitHub 注解守 CI，`corecut mcp` 供 Agent 只读调用。",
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
            title: "支持哪些表格式和 Catalog？",
            body: "支持普通与 Hive 分区 Parquet、Apache Iceberg v1–v3、Delta Lake 与 Lance。表可以在本地磁盘、S3 兼容存储、Hugging Face 或 Iceberg REST catalog 中。",
            steps: [
              "带 `_delta_log/` 的目录按 Delta 表从日志读取；加 `--as-parquet` 则当作普通 Parquet 文件读取。",
              "传入 Iceberg REST catalog 的表地址，并将令牌放在 `CORECUT_CATALOG_TOKEN` 环境变量里（仅发给 catalog，从不落盘）。",
              "catalog 为这张表签发临时 S3 密钥时，Corecut 就用它们读取；暂不支持 OAuth2 流程以及 Glue、S3 Tables 等 SigV4 签名 catalog。",
              "百万级对象的 Iceberg、Delta 或 Lance 表可加 `--no-orphans`，仅列举元数据目录而不扫描 `data/`。",
            ],
            asOf: "v6.0.1",
          },
          {
            title: "会改动我的存储桶或数据表吗？",
            body: "不会。Corecut 严格只读，从不向存储写入数据，也不会替你执行任何维护语句。",
            steps: [
              "先用 `--dry-run` 只列举并估算请求数，再用 `--max-requests` 或 `--max-transfer-mb` 设好硬性预算。",
              "S3 认证沿用标准 AWS 凭证链，可用命令行参数覆盖配置、自定义服务地址、区域、路径风格或匿名访问。",
              "分享 `.corecut` 快照前，可加 `--redact` 对表名、路径和统计值脱敏。",
            ],
            asOf: "v6.0.1",
          },
          {
            title: "可以接进 CI 或给编码 Agent 调用吗？",
            body: "可以。所有命令行子命令都支持 `--json` 输出与约定退出码，适合定时巡检和自动化关卡。",
            steps: [
              "`--fail-on <low|medium|high|critical>` 在命中对应严重级别时返回退出码 6；`--annotations github` 会输出 GitHub Actions 注解。",
              "`--keep-history <dir>` 把每次快照存进共享历史目录，供 `corecut rank` 和桌面端“历史”页读取。",
              "`corecut mcp --allow-root <dir>` 以 stdio 提供只读诊断、模拟与 SQL 工具；本地访问严格限制在 `--allow-root` 内，且默认拒绝回环和内网地址（需传 `--allow-internal-hosts` 才放行）。",
            ],
            asOf: "v6.0.1",
          },
        ],
      },
    ],
  },
});
