import { defineProduct } from "../schema";

// Corecut: a read-only physical inspector for Parquet, Apache Iceberg v1–v3,
// Delta Lake and Lance datasets. Facts: the repository's README.md, crates/
// corecut-gui/nsh.json, locales/zh-CN.json, .github/workflows/release.yml and
// the v4.0.0–v11.0.0 release notes; FAQs verified at v11.0.0. CLI output: the
// Linux v11.0.0 build; screenshots: v10.0.0 (the same interface), its GTK 4 window at 2x (2638×1718), on a
// sample 4-partition Hive Parquet table, in English and Simplified Chinese.
export default defineProduct({
  slug: "corecut",
  line: "storage",
  type: "desktop",
  platforms: [{ id: "macos", intel: false }, { id: "windows" }, { id: "linux" }],
  license: "Apache-2.0",
  firstOpen: { macos: "once", windows: true },
  repo: "hxddh/corecut",
  featured: {
    order: 4,
    wide: true,
    frame: "window",
    image: {
      en: { src: "/assets/corecut-zones-en.webp", width: 2638, height: 1718, asOf: "v10.0.0" },
      zh: { src: "/assets/corecut-zones-zh.webp", width: 2638, height: 1718, asOf: "v10.0.0" },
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
    lead: "Reads only footers and table metadata to show why queries read more than they need, and simulates what a rewrite saves before touching data.",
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
        "No telemetry or update checks: it reads only the local paths, S3, Google Cloud or Azure storage and Iceberg REST catalog tables you open, using suffix Range requests and never writing to storage.",
      stays:
        "`.corecut` snapshots and scan history stay in folders you choose; preferences and recent locations stay in Corecut’s app data folder, and catalog tokens are never saved.",
    },
    stack: ["Rust", "Parquet", "Apache Iceberg", "Delta Lake", "Lance"],
    releaseHighlights: {
      version: "v11.0.0",
      written: "2026-12-26",
      items: [
        "`corecut undelete` finds the deleted files of a table that the storage still keeps, and writes a script that restores them.",
        "Every command and the app now read Google Cloud Storage and Azure, signed in as `gcloud` and `az` are.",
        "The command-line tool also comes as wheels to install with `pip`, from the release page rather than PyPI.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Corecut",
      image: {
        src: "/assets/corecut-overview-en.webp",
        alt: "Corecut’s Summary view of a 28-file partitioned Parquet table with two queries typed in: user_id = 424242 reads 67.0 of 67.0 MiB and skips nothing, a two-day event_time range reads 33%. Below, out-of-order data to fix first and a recommended sort by user_id that pays back after about 3 rounds.",
        width: 2638,
        height: 1718,
      },
      caption: "A sample Parquet table: one query reads it all, one sort fixes it.",
      asOf: "v10.0.0",
    },
    showcases: [
      {
        src: "/assets/corecut-zones-en.webp",
        alt: "Corecut’s Zone Maps view for event_time: short separate row-group spans for the first two days, then two stacks of overlapping spans for the last two, the overlap depth drawn underneath and the widest spans listed on the right.",
        width: 2638,
        height: 1718,
        asOf: "v10.0.0",
        title: "Zone-map overlap, drawn to scale",
        body: "Each row group’s min–max span sits on the column’s value axis, with overlap depth below and the widest spans listed beside it.",
      },
      {
        src: "/assets/corecut-fix-en.webp",
        alt: "Corecut’s Fix Plan view sorted by user_id: the query drops from 67.0 to 24.9 MiB, 28 files become 4, 67.1 MiB becomes 37.3 MiB, two recommended plans are ranked by payback, and a DuckDB maintenance script waits at the bottom.",
        width: 2638,
        height: 1718,
        asOf: "v10.0.0",
        title: "Simulate a rewrite before touching data",
        body: "See what each query would read, the files, row groups and bytes left, and how soon the rewrite pays back, with every assumption listed. Then copy a DuckDB, Spark, Iceberg or Trino script, or a Lance maintenance script.",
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
          comment: "See what one of your queries reads, and what it skips",
          command: 'corecut inspect events.corecut --query "user_id = 424242"',
          capturedOutput:
            "What your queries read (bytes; every column unless SELECT names some)\n  user_id = ?\n    now       67.0 MiB of 67.0 MiB (100.0%), 80 row groups in 28 files\n    skips nothing by user_id",
          asOf: "v11.0.0",
        },
        {
          comment: "A table deleted by mistake: find its files, and write the script that restores them",
          command: "corecut undelete s3://lake/db/orders -o ./restore",
          capturedOutput:
            "RESTORABLE: 6 deleted file(s), 20.5 KiB, bring the whole table back\n\nthe table with them back:\ndelta table s3://lake/db/orders, version 2\nINTACT: 3 data file(s) with 3000 row(s)",
          asOf: "v11.0.0",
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
            body: "Reads Parquet footers, Iceberg manifests, Delta logs and Lance metadata with small Range requests. It never writes to storage.",
          },
          {
            title: "Order judged on your query keys",
            body: "Evaluates sort order only on the columns your queries filter on, per partition.",
          },
          {
            title: "Ten rules, each with its SQL",
            body: "Flags small files, overlap, PLAIN fallbacks, deletes, dead columns, old snapshots and orphans, each with read-only SQL to check it.",
          },
          {
            title: "Broken tables, brought back",
            body: "`corecut check` lists what a table has lost and `corecut undelete` finds what can return. For files gone for good, `corecut rescue` builds a new table over the rest.",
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
            body: "Corecut inspects plain and Hive-partitioned Parquet, Apache Iceberg v1–v3, Delta Lake and Lance, on local disk, S3-compatible storage, Google Cloud, Azure, Hugging Face and Iceberg REST catalogs.",
            steps: [
              "A directory with a `_delta_log/` is read as a Delta table from its log; `--as-parquet` reads it as plain Parquet files instead.",
              "Pass an Iceberg REST catalog table URL with a bearer token in `CORECUT_CATALOG_TOKEN` (sent only to the catalog, never stored).",
              "When the catalog vends short-lived S3 keys for the table, Corecut reads with them; OAuth2 flows and SigV4-signed catalogs such as Glue or S3 Tables are not supported.",
              "`--no-orphans` lists only metadata directories on Iceberg, Delta and Lance tables with millions of objects.",
            ],
            asOf: "v11.0.0",
          },
          {
            title: "Does it ever modify my bucket or table?",
            body: "No. Corecut is strictly read-only: it never writes to storage or runs maintenance statements on your behalf.",
            steps: [
              "`corecut undelete` only writes a script; you read it, then run it with your own permissions. It needs storage that keeps deleted files: S3 versioning, or soft delete on Google Cloud and Azure.",
              "`corecut rescue` writes the metadata of a new table to a local folder; the broken table is never touched. Keep its files: the new table still reads them.",
              "Use `--dry-run` to list and estimate requests before reading any footer, and `--max-requests` or `--max-transfer-mb` as hard scan budgets.",
              "S3 authentication follows the standard AWS chain, with `--profile`, `--endpoint`, `--region`, `--path-style` and `--no-sign` overrides.",
              "`--redact` anonymises names, paths and statistics in `.corecut` archives before you share them.",
            ],
            asOf: "v11.0.0",
          },
          {
            title: "Can I use it in CI or with coding agents?",
            body: "Yes. Scans, checks and simulations accept `--json`, return documented exit codes, and can run unattended on a schedule.",
            steps: [
              "`--fail-on <low|medium|high|critical>` exits with code 6 when a finding reaches that severity; `--annotations github` prints GitHub Actions annotations.",
              "`--keep-history <dir>` builds a shared timeline that `corecut rank` and the desktop app’s History view read.",
              "`corecut mcp --allow-root <dir>` serves read-only inspection, simulation and SQL tools over stdio; local access stays inside `--allow-root` and loopback or private-IP hosts are refused unless `--allow-internal-hosts` is passed.",
            ],
            asOf: "v11.0.0",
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
        "没有遥测，也不检查更新：只读取你指定的本地路径、S3、Google Cloud 或 Azure 存储，以及 Iceberg REST catalog 表。仅发送尾部 Range 请求，绝不写入存储。",
      stays:
        "`.corecut` 快照与扫描历史保存在你选定的目录里；偏好设置和最近打开记录存在本机应用数据目录，catalog 令牌从不保存。",
    },
    stack: ["Rust", "Parquet", "Apache Iceberg", "Delta Lake", "Lance"],
    releaseHighlights: {
      version: "v11.0.0",
      items: [
        "`corecut undelete` 找出表里已删除、但存储还留着的文件，写出一个把它们恢复回来的脚本。",
        "所有命令和桌面端都能读 Google Cloud Storage 和 Azure，沿用 `gcloud` 和 `az` 的登录。",
        "命令行工具也有 wheel 包，可以用 `pip` 安装；从发布页下载，不在 PyPI 上。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Corecut",
      image: {
        src: "/assets/corecut-overview-zh.webp",
        alt: "Corecut 在 28 个文件的分区 Parquet 表上的“概要”视图，填了两条查询。user_id = 424242 要读全表 67.0 MiB，按 event_time 查两天读 33%。下方是要先修的乱序数据，以及按 user_id 排序、约 3 轮回本的推荐方案。",
        width: 2638,
        height: 1718,
      },
      caption: "示例 Parquet 表：一条查询读了全表，以及能解决它的排序。",
      asOf: "v10.0.0",
    },
    showcases: [
      {
        src: "/assets/corecut-zones-zh.webp",
        alt: "Corecut 中 event_time 列的 Zone Map 视图：前两天的行组区间短而互不重叠，后两天各堆成一摞重叠的长条，下方是取值范围上的重叠深度图，右侧列出最宽的区间。",
        width: 2638,
        height: 1718,
        asOf: "v10.0.0",
        title: "Zone Map 重叠按比例画出",
        body: "每个行组的上下界按值域排布，下方绘出重叠深度，右侧直接列出覆盖最宽的行组文件。",
      },
      {
        src: "/assets/corecut-fix-zh.webp",
        alt: "Corecut 按 user_id 排序的“修复计划”视图：查询从读 67.0 MiB 降到 24.9 MiB，文件从 28 个变成 4 个，体积从 67.1 MiB 降到 37.3 MiB。两个推荐方案按回本次数排列，底部是 DuckDB 维护脚本栏。",
        width: 2638,
        height: 1718,
        asOf: "v10.0.0",
        title: "动数据前先预估重写收益",
        body: "推算每条查询重写后读多少，剩下多少文件、行组和体积，几轮回本，并列明每条假设；然后生成 DuckDB、Spark、Iceberg、Trino 或 Lance 维护脚本。",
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
          comment: "看一条查询要读多少、跳过了多少",
          command: 'corecut inspect events.corecut --query "user_id = 424242"',
          capturedOutput:
            "What your queries read (bytes; every column unless SELECT names some)\n  user_id = ?\n    now       67.0 MiB of 67.0 MiB (100.0%), 80 row groups in 28 files\n    skips nothing by user_id",
          asOf: "v11.0.0",
        },
        {
          comment: "表被误删了：找出还能恢复的文件，写出恢复脚本",
          command: "corecut undelete s3://lake/db/orders -o ./restore",
          capturedOutput:
            "RESTORABLE: 6 deleted file(s), 20.5 KiB, bring the whole table back\n\nthe table with them back:\ndelta table s3://lake/db/orders, version 2\nINTACT: 3 data file(s) with 3000 row(s)",
          asOf: "v11.0.0",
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
            title: "坏掉的表，救得回来",
            body: "`corecut check` 列出表丢了什么，`corecut undelete` 找出还能恢复的。彻底没了的，用 `corecut rescue` 拿剩下的文件拼出一张新表。",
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
            body: "支持普通与 Hive 分区 Parquet、Apache Iceberg v1–v3、Delta Lake 与 Lance。表可以在本地磁盘、S3 兼容存储、Google Cloud、Azure、Hugging Face 或 Iceberg REST catalog 中。",
            steps: [
              "带 `_delta_log/` 的目录按 Delta 表从日志读取；加 `--as-parquet` 则当作普通 Parquet 文件读取。",
              "传入 Iceberg REST catalog 的表地址，并将令牌放在 `CORECUT_CATALOG_TOKEN` 环境变量里（仅发给 catalog，从不落盘）。",
              "catalog 为这张表签发临时 S3 密钥时，Corecut 就用它们读取；暂不支持 OAuth2 流程以及 Glue、S3 Tables 等 SigV4 签名 catalog。",
              "百万级对象的 Iceberg、Delta 或 Lance 表可加 `--no-orphans`，仅列举元数据目录而不扫描 `data/`。",
            ],
            asOf: "v11.0.0",
          },
          {
            title: "会改动我的存储桶或数据表吗？",
            body: "不会。Corecut 严格只读，从不向存储写入数据，也不会替你执行任何维护语句。",
            steps: [
              "`corecut undelete` 只写出脚本，由你看过之后用自己的权限运行。前提是存储会保留已删除的文件：S3 要开版本控制，Google Cloud 和 Azure 要开软删除。",
              "`corecut rescue` 把新表的元数据写到本地文件夹，坏掉的原表不动。原来的文件要留着，新表仍然读它们。",
              "先用 `--dry-run` 只列举并估算请求数，再用 `--max-requests` 或 `--max-transfer-mb` 设好硬性预算。",
              "S3 认证沿用标准 AWS 凭证链，可用命令行参数覆盖配置、自定义服务地址、区域、路径风格或匿名访问。",
              "分享 `.corecut` 快照前，可加 `--redact` 对表名、路径和统计值脱敏。",
            ],
            asOf: "v11.0.0",
          },
          {
            title: "可以接进 CI 或给编码 Agent 调用吗？",
            body: "可以。扫描、检查和模拟都支持 `--json` 输出与约定退出码，适合定时巡检和自动化关卡。",
            steps: [
              "`--fail-on <low|medium|high|critical>` 在命中对应严重级别时返回退出码 6；`--annotations github` 会输出 GitHub Actions 注解。",
              "`--keep-history <dir>` 把每次快照存进共享历史目录，供 `corecut rank` 和桌面端“历史”页读取。",
              "`corecut mcp --allow-root <dir>` 以 stdio 提供只读诊断、模拟与 SQL 工具；本地访问严格限制在 `--allow-root` 内，且默认拒绝回环和内网地址（需传 `--allow-internal-hosts` 才放行）。",
            ],
            asOf: "v11.0.0",
          },
        ],
      },
    ],
  },
});
