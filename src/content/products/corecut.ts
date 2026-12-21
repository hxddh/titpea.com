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
  featured: { order: 4 },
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
    lead: "Corecut reads only a table’s footers and metadata, shows why queries on your filter columns read more than they need, and works out what a rewrite would save.",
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
      version: "v6.0.1",
      written: "2026-12-19",
      items: [
        "Delta Lake tables are read from their log, so removed files no longer count and deletion vectors count as deleted rows; a table of more than 1,000 files is modelled from the log’s file statistics.",
        "Very wide tables open in a fraction of the time and memory: on 2 million column chunks, the app reaches the Summary in 2 seconds instead of 12.",
        "Corecut now picks the fix: it ranks the rewrites the table’s engine can run by bytes saved per query and how soon each pays back, and the Summary shows the best one in a line.",
        "When a table gets worse, Compare and `corecut diff` name the metric that slipped and the writers and partitions behind it.",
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
        kind: "demo",
        id: "try",
        nav: "Try it",
        title: "Simulate a rewrite plan before touching data",
        body: "Switch across three lakehouse layouts and toggle between the current footer scan and Corecut's projected rewrite plan.",
        caption: "Interactive sample datasets illustrating footer metrics and projected rewrite savings.",
        demo: {
          kind: "corecutLayout",
          label: "Corecut lakehouse layout and rewrite planner",
          datasets: [
            {
              id: "parquet-small",
              tab: "Parquet · small files",
              format: "Parquet 2",
              path: "s3://warehouse/events/dt=2026-12-01/",
              before: {
                files: "1,420 files",
                avgSize: "1.8 MiB",
                readAmp: "4.6× scan",
                finding:
                  "99.1% of bytes sit in tiny row groups with overlapping event_time zone maps across 1,420 files.",
                bars: [12, 18, 9, 14, 22, 11, 16, 8, 19, 13, 10, 15],
              },
              after: {
                files: "22 files",
                avgSize: "118 MiB",
                readAmp: "1.1× scan",
                finding:
                  "Sorting dirty partitions by event_time compacts into 22 clean files and cuts range-query reads by 76%.",
                bars: [88, 92, 90, 94, 89, 91, 93, 90, 88, 92, 91, 86],
              },
              command: "corecut sim events.corecut --order-by event_time --rewrite dirty --emit-sql duckdb",
            },
            {
              id: "iceberg-deletes",
              tab: "Iceberg · delete files",
              format: "Iceberg v2",
              path: "rest://catalog/prod.orders",
              before: {
                files: "384 data + 96 pos-del",
                avgSize: "14.2 MiB",
                readAmp: "3.4× scan",
                finding:
                  "96 positional delete files force every reader to merge tombstones across four hot partitions.",
                bars: [28, 34, 18, 42, 22, 30, 15, 38, 25, 20, 36, 19],
              },
              after: {
                files: "48 data + 0 pos-del",
                avgSize: "112 MiB",
                readAmp: "1.0× scan",
                finding:
                  "Targeted partition compaction clears all 96 delete files without rewriting untouched cold partitions.",
                bars: [86, 90, 88, 91, 89, 92, 87, 90, 91, 88, 89, 85],
              },
              command: "corecut sim orders.corecut --rewrite dirty --emit-sql iceberg --table prod.orders",
            },
            {
              id: "delta-skew",
              tab: "Delta · skewed partitions",
              format: "Delta Lake",
              path: "s3://lake/telemetry/_delta_log/",
              before: {
                files: "612 files",
                avgSize: "6.4 MiB",
                readAmp: "5.1× scan",
                finding:
                  "Two writers produced PLAIN-encoded fallback columns and a 28× skew between hot and cold partitions.",
                bars: [8, 12, 95, 14, 10, 88, 11, 9, 16, 13, 92, 10],
              },
              after: {
                files: "64 files",
                avgSize: "96 MiB",
                readAmp: "1.2× scan",
                finding:
                  "Z-ordering on (tenant_id, ts) restores dictionary encoding and levels file sizes across partitions.",
                bars: [82, 85, 84, 86, 83, 85, 84, 82, 86, 84, 83, 81],
              },
              command: "corecut sim telemetry.corecut --z-order tenant_id,ts --emit-sql spark",
            },
          ],
          modeInspect: "Current layout",
          modePlan: "Rewrite plan",
          metricFiles: "File count",
          metricAvg: "Median size",
          metricAmp: "Read amplification",
          distributionLabel: "Relative file size distribution",
        },
      },
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "From footers to a fix plan",
        items: [
          {
            title: "Footers only, never writes",
            body: "It reads each file’s footer, Iceberg manifests, the Delta log and Lance metadata, so a large table is inspected without reading its data. Nothing is ever written to storage.",
          },
          {
            title: "Order judged on your query keys",
            body: "A table sorted by one column makes the others look out of order, so Corecut judges order only on the columns your queries filter on.",
          },
          {
            title: "Ten rules, each with its SQL",
            body: "Small files, out-of-order data, PLAIN fallbacks, uncompressed columns, missing indexes, deletes, dead columns, old snapshots, orphans and badly shredded variant columns; each links to read-only SQL.",
          },
          {
            title: "Narrow it down",
            body: "Re-check one slice in memory: a finding’s files, one partition, one writer or recent writes, and see which writer made which files.",
          },
          {
            title: "Rewrite only what pays",
            body: "Partitions are ranked by what a rewrite would save; simulate ORDER BY, Z-order, Hilbert or a new codec, or let Corecut pick the plan, then copy the script.",
          },
          {
            title: "In CI and for agents",
            body: "`corecut rank` ranks every dataset you keep history for, `--fail-on` fails a CI job with GitHub annotations, and `corecut mcp` gives a coding agent the same read-only tools.",
          },
        ],
      },
      {
        kind: "fit",
        id: "fit",
        nav: "Where it fits",
        label: "When to reach for Corecut",
        sub: "Corecut inspects physical table layouts read-only; it never executes rewrites or traces SDK calls.",
        columns: ["Job", "Corecut", "Reach for instead"],
        rows: [
          {
            scenario: "Diagnose slow Parquet / Iceberg / Delta / Lance tables",
            fit: "Reads only footers and manifests, ranks dirty partitions, and estimates rewrite savings before you spend compute.",
            alternative: "If you need to inspect why an engine issues too many S3 calls at runtime, use",
            link: { label: "sonde", href: "/sonde/" },
          },
          {
            scenario: "List a raw bucket without table metadata",
            fit: "Needs columnar files or table logs to inspect row groups and zone maps.",
            alternative: "To list arbitrary prefixes at peak speed into a Parquet dataset, run",
            link: { label: "s3-turbo-list", href: "/s3-turbo-list/" },
          },
          {
            scenario: "Apply bucket policy or lifecycle fixes",
            fit: "Strictly read-only by design; emits maintenance SQL for your own engine.",
            alternative: "For approval-gated bucket configuration changes with rollback, use",
            link: { label: "Storage Agent", href: "/storage-agent-workbench/" },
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
            body: "Corecut inspects plain and Hive-partitioned Parquet, Apache Iceberg v1–v3, Delta Lake and Lance, on local disk, S3-compatible storage and Iceberg REST catalogs.",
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
    lead: "Corecut 只读表的文件尾和元数据，说明按过滤列查询时为什么读了多余的数据，并在你运行重写脚本之前，先算出重写能省下多少。",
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
      version: "v6.0.1",
      items: [
        "Delta Lake 表按事务日志读取：已删除的文件不再计入，删除向量计为已删除的行；超过 1,000 个文件的表直接用日志里的文件统计建模。",
        "超宽的表打开得快得多，内存也少得多：在 200 万个列块上，应用打开到“概要”只要 2 秒，以前要 12 秒。",
        "Corecut 现在会替你选修复方案：按每次查询省下的字节和多久能回本，给表的引擎能执行的重写方案排序，“概要”页用一行写出最好的那个。",
        "表变差时，“对比”页和 `corecut diff` 会指出是哪项指标变差，以及该算在哪些写入方和分区头上。",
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
        kind: "demo",
        id: "try",
        nav: "试一试",
        title: "动数据前先演练重写",
        body: "在三组常见湖仓表布局之间切换，对比当前扫描结果与 Corecut 推算的重写计划。",
        caption: "基于示例表的交互演练，展示文件尾指标与重写前后对比。",
        demo: {
          kind: "corecutLayout",
          label: "Corecut 湖仓布局与重写计划演练",
          datasets: [
            {
              id: "parquet-small",
              tab: "Parquet · 小文件",
              format: "Parquet 2",
              path: "s3://warehouse/events/dt=2026-12-01/",
              before: {
                files: "1,420 个文件",
                avgSize: "1.8 MiB",
                readAmp: "4.6× 扫描放大",
                finding: "99.1% 的数据分散在极小行组中，1,420 个文件的 event_time 区间大面积重叠。",
                bars: [12, 18, 9, 14, 22, 11, 16, 8, 19, 13, 10, 15],
              },
              after: {
                files: "22 个文件",
                avgSize: "118 MiB",
                readAmp: "1.1× 扫描放大",
                finding: "仅对脏分区按 event_time 重排即可合并为 22 个规整文件，范围查询读取量下降 76%。",
                bars: [88, 92, 90, 94, 89, 91, 93, 90, 88, 92, 91, 86],
              },
              command: "corecut sim events.corecut --order-by event_time --rewrite dirty --emit-sql duckdb",
            },
            {
              id: "iceberg-deletes",
              tab: "Iceberg · 删除堆积",
              format: "Iceberg v2",
              path: "rest://catalog/prod.orders",
              before: {
                files: "384 数据 + 96 删除",
                avgSize: "14.2 MiB",
                readAmp: "3.4× 扫描放大",
                finding: "96 个位置删除文件迫使每次读取都在四个热分区上现场合并删除标记。",
                bars: [28, 34, 18, 42, 22, 30, 15, 38, 25, 20, 36, 19],
              },
              after: {
                files: "48 数据 + 0 删除",
                avgSize: "112 MiB",
                readAmp: "1.0× 扫描放大",
                finding: "只针对热分区做合并就能清零 96 个删除文件，不动冷分区节省重写开销。",
                bars: [86, 90, 88, 91, 89, 92, 87, 90, 91, 88, 89, 85],
              },
              command: "corecut sim orders.corecut --rewrite dirty --emit-sql iceberg --table prod.orders",
            },
            {
              id: "delta-skew",
              tab: "Delta · 分区倾斜",
              format: "Delta Lake",
              path: "s3://lake/telemetry/_delta_log/",
              before: {
                files: "612 个文件",
                avgSize: "6.4 MiB",
                readAmp: "5.1× 扫描放大",
                finding: "两个写入方导致字典编码退化为 PLAIN，冷热分区文件体积倾斜达 28 倍。",
                bars: [8, 12, 95, 14, 10, 88, 11, 9, 16, 13, 92, 10],
              },
              after: {
                files: "64 个文件",
                avgSize: "96 MiB",
                readAmp: "1.2× 扫描放大",
                finding: "按 (tenant_id, ts) 执行 Z-order 恢复字典编码，并让各分区文件大小趋于均衡。",
                bars: [82, 85, 84, 86, 83, 85, 84, 82, 86, 84, 83, 81],
              },
              command: "corecut sim telemetry.corecut --z-order tenant_id,ts --emit-sql spark",
            },
          ],
          modeInspect: "当前布局",
          modePlan: "重写计划",
          metricFiles: "文件数量",
          metricAvg: "中位体积",
          metricAmp: "读取放大",
          distributionLabel: "各分区文件体积相对分布",
        },
      },
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "从文件尾到修复计划",
        items: [
          {
            title: "只读文件尾，从不写入",
            body: "只读每个文件的 Footer、Iceberg Manifest、Delta 日志和 Lance 元数据，表再大也不用读数据本身；从不向存储写入。",
          },
          {
            title: "按查询键判断顺序",
            body: "表按一列排序，其他列看起来就都是乱的。Corecut 只在查询会过滤的列上判断顺序（用 `--key` 声明，或取自表的元数据），并在每个分区内单独判断。",
          },
          {
            title: "十条规则，各附 SQL",
            body: "小文件、乱序、字典退化为 PLAIN、未压缩列、缺索引、删除堆积、死列、旧快照、孤儿文件，以及拆分（shredding）不当的 variant 列。每条发现都链接到能复核它的只读 SQL。",
          },
          {
            title: "缩小范围再看",
            body: "在内存里单独评估一部分：某条发现涉及的文件、一个分区、一个写入方或最近写入的文件，并看清哪个写入方写了哪些文件。",
          },
          {
            title: "只重写值得的",
            body: "按重写能省多少给分区排序。模拟 ORDER BY、Z-order、Hilbert 或换编码，也可以让 Corecut 选出回本最快的方案，再复制脚本，重写后扫描一次对比。",
          },
          {
            title: "接入 CI 和编码 Agent",
            body: "`corecut rank` 给保留了历史的所有数据集排序，`--fail-on` 让 CI 任务失败并附 GitHub 注解，`corecut mcp` 把同样的只读工具交给编码 Agent。",
          },
        ],
      },
      {
        kind: "fit",
        id: "fit",
        nav: "适用边界",
        label: "什么时候该用 Corecut",
        sub: "Corecut 专注只读诊断表布局，不替你执行重写，也不录下运行时请求。",
        columns: ["任务场景", "Corecut", "更适合的工具"],
        rows: [
          {
            scenario: "诊断慢 Parquet / Iceberg / Delta / Lance 表",
            fit: "仅读文件尾与元数据清单，标出脏分区并在花计算费前算清重写收益。",
            alternative: "如果想看查询引擎运行时发出了哪些 S3 请求，请用",
            link: { label: "sonde", href: "/zh/sonde/" },
          },
          {
            scenario: "列出没有表元数据的普通前缀",
            fit: "需要列存文件或表事务日志来分析行组与 Zone Map。",
            alternative: "要高速列出任意前缀并导出为 Parquet 清单，请用",
            link: { label: "s3-turbo-list", href: "/zh/s3-turbo-list/" },
          },
          {
            scenario: "修改存储桶权限或生命周期策略",
            fit: "设计上严格只读，只为你生成待执行的维护脚本。",
            alternative: "需要带快照审批与回滚的存储桶变更，请用",
            link: { label: "Storage Agent", href: "/zh/storage-agent-workbench/" },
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
            body: "支持普通与 Hive 分区 Parquet、Apache Iceberg v1–v3、Delta Lake 与 Lance。表可以在本地磁盘、S3 兼容存储或 Iceberg REST catalog 中。",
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
