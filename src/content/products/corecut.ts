import { defineProduct } from "../schema";

// Corecut: a read-only physical inspector for Parquet, Apache Iceberg v1–v3,
// Delta Lake and Lance datasets. Facts: the repository's README.md, crates/
// corecut-gui/nsh.json, locales/zh-CN.json, .github/workflows/release.yml and
// the v4.0.0–v13.0.0 release notes; FAQs verified at v13.0.0. CLI output: the
// Linux v13.0.0 build; screenshots: the same pixels in v13.0.0, its GTK 4 window at 2x (2638×1718), on a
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
      en: { src: "/assets/corecut-zones-en.webp", width: 2638, height: 1718, asOf: "v13.0.0" },
      zh: { src: "/assets/corecut-zones-zh.webp", width: 2638, height: 1718, asOf: "v13.0.0" },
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
      "Shows why queries on Parquet, Iceberg, Delta Lake and Lance read more than they need, and what a rewrite would save. A desktop app and a command, read-only.",
    eyebrow: "Parquet, Iceberg, Delta and Lance inspector",
    headline: "See what slows Parquet, Iceberg, Delta and Lance.",
    lead: "Reads only footers and table metadata to show why queries read more than they need, and simulates what a rewrite saves before touching data.",
    summary:
      "Why queries on your Parquet, Iceberg, Delta and Lance tables read too much, and what a rewrite would save.",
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
        "No telemetry or update checks. It reads only what you open: local paths, S3, Google Cloud or Azure storage, and tables in an Iceberg REST catalog. It never writes to them.",
      stays:
        "`.corecut` snapshots and scan history stay in folders you choose; preferences and recent locations stay in Corecut’s app data folder, and catalog tokens are never saved.",
    },
    stack: ["Rust", "Parquet", "Apache Iceberg", "Delta Lake", "Lance"],
    releaseHighlights: {
      version: "v13.0.0",
      written: "2026-12-26",
      items: [
        "`corecut undelete` takes a whole bucket: one script restores what every broken table in it needs.",
        "`check`, `undelete`, `rescue` and the restore script each end with the next command, ready to paste.",
        "Tables deleted whole are listed, not restored: they may have been dropped on purpose, so each has a command of its own.",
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
      asOf: "v13.0.0",
    },
    showcases: [
      {
        src: "/assets/corecut-zones-en.webp",
        alt: "Corecut’s Zone Maps view for event_time: short separate row-group spans for the first two days, then two stacks of overlapping spans for the last two, the overlap depth drawn underneath and the widest spans listed on the right.",
        width: 2638,
        height: 1718,
        asOf: "v13.0.0",
        title: "Zone-map overlap, drawn to scale",
        body: "Each row group’s min–max span sits on the column’s value axis, with overlap depth below and the widest spans listed beside it.",
      },
      {
        src: "/assets/corecut-fix-en.webp",
        alt: "Corecut’s Fix Plan view sorted by user_id: the query drops from 67.0 to 24.9 MiB, 28 files become 4, 67.1 MiB becomes 37.3 MiB, two recommended plans are ranked by payback, and a DuckDB maintenance script waits at the bottom.",
        width: 2638,
        height: 1718,
        asOf: "v13.0.0",
        title: "Simulate a rewrite before touching data",
        body: "See what each query would read, the files, row groups and bytes left, and how soon the rewrite pays back, with every assumption listed. Then copy a DuckDB, Spark, Iceberg or Trino script, or a Lance maintenance script.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "Download the command or the desktop app from GitHub Releases, and check it against `SHA256SUMS`. The Linux desktop app needs GTK 4.14 and glibc 2.39.",
      items: [
        {
          comment: "Scan a table on S3 or local disk into a `.corecut` snapshot",
          command: "corecut scan s3://bucket/warehouse/events --key event_time -o events.corecut",
        },
        {
          comment: "See what one of your queries reads, and what it skips",
          command: 'corecut inspect events.corecut --query "user_id = 424242"',
          capturedOutput:
            "What your queries read (bytes; every column unless SELECT names some)\n  user_id = ?\n    now       67.0 MiB of 67.0 MiB (100.0%), 80 row groups in 28 files\n    skips nothing by user_id",
          asOf: "v13.0.0",
        },
        {
          comment: "Files deleted by mistake: write one script that restores every broken table in the bucket",
          command: "corecut undelete s3://lake -o ./restore",
          capturedOutput:
            "s3://lake: 2 table(s), 2 with files missing, 0 deleted whole\n\nRESTORABLE s3://lake/db/clicks: 1 deleted file(s), 5.9 KiB, bring it back whole\n\nRESTORABLE s3://lake/db/orders: 1 deleted file(s), 6.0 KiB, bring it back whole",
          asOf: "v13.0.0",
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
            body: "A scan reads each file’s footer and the table’s metadata, not the data itself. It never writes to storage.",
          },
          {
            title: "Order judged on your query keys",
            body: "It looks only at the columns your queries filter on, one partition at a time.",
          },
          {
            title: "Ten rules, each with its SQL",
            body: "Small files, overlap, columns that fell back to PLAIN, piled-up deletes, dead columns, old snapshots, orphans. Each comes with read-only SQL to check it.",
          },
          {
            title: "Broken tables, brought back",
            body: "`corecut check` finds broken tables in a whole bucket, and `corecut undelete` writes one script that restores them. `corecut rescue` builds a new table over what is left.",
          },
          {
            title: "Rewrite only what pays",
            body: "Partitions are ranked by what a rewrite saves. Try a sort, Z-order, Hilbert or another codec first, then copy the script.",
          },
          {
            title: "In CI and for agents",
            body: "`corecut rank` puts the most wasteful tables first, `--fail-on` fails a build, and `corecut mcp` serves coding agents.",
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
            asOf: "v13.0.0",
          },
          {
            title: "Does it ever modify my bucket or table?",
            body: "No. Corecut never writes to storage and never runs maintenance statements for you.",
            steps: [
              "`corecut undelete` only writes a script; you read it, then run it with your own permissions. It needs storage that keeps deleted files: S3 versioning, or soft delete on Google Cloud and Azure.",
              "`corecut rescue` writes the metadata of a new table to a local folder; the broken table is never touched. Keep its files: the new table still reads them.",
              "Use `--dry-run` to list and estimate requests before reading any footer, and `--max-requests` or `--max-transfer-mb` as hard scan budgets.",
              "S3 authentication follows the standard AWS chain, with `--profile`, `--endpoint`, `--region`, `--path-style` and `--no-sign` overrides.",
              "`--redact` anonymises names, paths and statistics in `.corecut` archives before you share them.",
            ],
            asOf: "v13.0.0",
          },
          {
            title: "Can I use it in CI or with coding agents?",
            body: "Yes. Scans, checks and simulations take `--json`, have documented exit codes, and run on a schedule with nobody watching.",
            steps: [
              "`--fail-on <low|medium|high|critical>` exits with code 6 when a finding reaches that severity; `--annotations github` prints GitHub Actions annotations.",
              "`corecut check` on a bucket or catalog exits with 6 when a table is broken, and with 3 when one could not be read.",
              "`--keep-history <dir>` builds a shared timeline that `corecut rank` and the desktop app’s History view read.",
              "`corecut mcp --allow-root <dir>` serves read-only inspection, simulation and SQL tools over stdio; local access stays inside `--allow-root` and loopback or private-IP hosts are refused unless `--allow-internal-hosts` is passed.",
            ],
            asOf: "v13.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Corecut",
    description:
      "查看 Parquet、Apache Iceberg、Delta Lake 和 Lance 表的桌面应用、命令行和 MCP 服务：找出查询为什么多读数据，先算清重写能省多少，再生成脚本。",
    eyebrow: "列存与湖仓表物理诊断",
    headline: "看清是什么拖慢了列存表",
    lead: "只读文件尾和表的元数据，就能看出查询为什么多读，也能在动数据之前算清重写能省多少。",
    summary: "看清 Parquet、Iceberg、Delta 和 Lance 表为什么读得慢，重写之前先算清能省多少。",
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
        "没有遥测，也不检查更新。只读取你打开的内容：本地路径、S3、Google Cloud 或 Azure 存储，以及 Iceberg REST catalog 里的表。从不写入它们。",
      stays:
        "`.corecut` 快照和扫描历史在你选的文件夹里，偏好设置和最近打开的位置在应用自己的文件夹里。catalog 令牌从不保存。",
    },
    stack: ["Rust", "Parquet", "Apache Iceberg", "Delta Lake", "Lance"],
    releaseHighlights: {
      version: "v13.0.0",
      items: [
        "`corecut undelete` 能查整个桶：一个脚本就把里面所有坏表缺的文件恢复回来。",
        "`check`、`undelete`、`rescue` 和恢复脚本都以下一条命令结尾，复制就能接着做。",
        "整张被删的表只列出来，不自动恢复，因为可能是有意删的；每张各附一条恢复命令。",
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
      asOf: "v13.0.0",
    },
    showcases: [
      {
        src: "/assets/corecut-zones-zh.webp",
        alt: "Corecut 中 event_time 列的 Zone Map 视图：前两天的行组区间短而互不重叠，后两天各堆成一摞重叠的长条，下方是取值范围上的重叠深度图，右侧列出最宽的区间。",
        width: 2638,
        height: 1718,
        asOf: "v13.0.0",
        title: "Zone Map 重叠按比例画出",
        body: "每个行组从最小值到最大值画成一条，下面是重叠了多少层，右边列出跨度最宽的几个。",
      },
      {
        src: "/assets/corecut-fix-zh.webp",
        alt: "Corecut 按 user_id 排序的“修复计划”视图：查询从读 67.0 MiB 降到 24.9 MiB，文件从 28 个变成 4 个，体积从 67.1 MiB 降到 37.3 MiB。两个推荐方案按回本次数排列，底部是 DuckDB 维护脚本栏。",
        width: 2638,
        height: 1718,
        asOf: "v13.0.0",
        title: "动数据之前，先看重写值不值",
        body: "每条查询会读多少、剩多少文件、几轮回本，都先算出来，用了哪些假设也列明。满意了再生成 DuckDB、Spark、Iceberg、Trino 或 Lance 脚本。",
      },
    ],
    commands: {
      title: "开始使用",
      sub: "从 GitHub Releases 下载命令行或桌面端，并用 `SHA256SUMS` 校验。Linux 桌面端需要 GTK 4.14 与 glibc 2.39。",
      items: [
        {
          comment: "扫描 S3 或本地表，保存为 `.corecut` 快照",
          command: "corecut scan s3://bucket/warehouse/events --key event_time -o events.corecut",
        },
        {
          comment: "看一条查询要读多少、跳过了多少",
          command: 'corecut inspect events.corecut --query "user_id = 424242"',
          capturedOutput:
            "What your queries read (bytes; every column unless SELECT names some)\n  user_id = ?\n    now       67.0 MiB of 67.0 MiB (100.0%), 80 row groups in 28 files\n    skips nothing by user_id",
          asOf: "v13.0.0",
        },
        {
          comment: "文件被误删了：写出一个脚本，恢复桶里所有缺文件的表",
          command: "corecut undelete s3://lake -o ./restore",
          capturedOutput:
            "s3://lake: 2 table(s), 2 with files missing, 0 deleted whole\n\nRESTORABLE s3://lake/db/clicks: 1 deleted file(s), 5.9 KiB, bring it back whole\n\nRESTORABLE s3://lake/db/orders: 1 deleted file(s), 6.0 KiB, bring it back whole",
          asOf: "v13.0.0",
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
            body: "扫描只取每个文件末尾的说明信息和表的元数据，不下载数据本身。它从不写入存储。",
          },
          {
            title: "按查询键判断顺序",
            body: "只看你的查询用来筛选的列排得好不好，每个分区分开看。",
          },
          {
            title: "十条规则，各附 SQL",
            body: "小文件、乱序、退回 PLAIN 的编码、堆积的删除、死列、旧快照、孤儿文件。每条发现都附只读 SQL，可以自己核对。",
          },
          {
            title: "坏掉的表，救得回来",
            body: "`corecut check` 找出整个桶里坏掉的表，`corecut undelete` 写出一个脚本把它们都恢复。彻底没了的，用 `corecut rescue` 拿剩下的文件拼出一张新表。",
          },
          {
            title: "只重写值得的",
            body: "先修最省的分区。先试算排序、Z-order、Hilbert 或换压缩方式的效果，满意了再复制脚本。",
          },
          {
            title: "接入 CI 和编码 Agent",
            body: "`corecut rank` 把浪费最多的表排在前面，`--fail-on` 能让构建失败，`corecut mcp` 供编码 Agent 使用。",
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
              "Iceberg REST catalog 里的表，直接给出地址，令牌放在 `CORECUT_CATALOG_TOKEN` 里：只发给 catalog，从不保存。",
              "catalog 为这张表签发临时 S3 密钥时，Corecut 会直接用。暂不支持 OAuth2，也不支持 Glue、S3 Tables 这类用 SigV4 签名的 catalog。",
              "表里有上百万个对象时，加 `--no-orphans` 只列元数据目录。适用于 Iceberg、Delta 和 Lance。",
            ],
            asOf: "v13.0.0",
          },
          {
            title: "会改动我的存储桶或数据表吗？",
            body: "不会。Corecut 从不写入存储，也不会替你运行维护语句。",
            steps: [
              "`corecut undelete` 只写出脚本，由你看过之后用自己的权限运行。前提是存储会保留已删除的文件：S3 要开版本控制，Google Cloud 和 Azure 要开软删除。",
              "`corecut rescue` 把新表的元数据写到本地文件夹，坏掉的原表不动。原来的文件要留着，新表仍然读它们。",
              "`--dry-run` 先列出并估算请求数，不读任何文件尾；`--max-requests` 和 `--max-transfer-mb` 是硬上限。",
              "S3 登录沿用标准的 AWS 方式，也可以用命令行参数另外指定配置、服务地址、区域、路径风格或匿名访问。",
              "分享 `.corecut` 快照之前，加 `--redact` 可以隐去名称、路径和统计值。",
            ],
            asOf: "v13.0.0",
          },
          {
            title: "可以接进 CI 或给编码 Agent 调用吗？",
            body: "可以。扫描、检查和模拟都能输出 `--json`，退出码固定，可以定时自动运行。",
            steps: [
              "`--fail-on <low|medium|high|critical>`：发现的问题达到这个级别时，以退出码 6 结束；`--annotations github` 输出 GitHub Actions 注解。",
              "`corecut check` 检查整个桶或目录服务时，有表坏了就以 6 退出，有表读不了则以 3 退出。",
              "`--keep-history <dir>` 把每次扫描存进同一个文件夹，`corecut rank` 和桌面端的“历史”页都从这里读。",
              "`corecut mcp --allow-root <dir>` 通过 stdio 提供只读的查看、模拟和 SQL 工具。本地只能访问 `--allow-root` 里的内容；本机和内网地址默认拒绝，除非加上 `--allow-internal-hosts`。",
            ],
            asOf: "v13.0.0",
          },
        ],
      },
    ],
  },
});
