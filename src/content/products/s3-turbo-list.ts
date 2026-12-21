import { defineProduct } from "../schema";

export default defineProduct({
  slug: "s3-turbo-list",
  line: "storage",
  type: "cli",
  platforms: [{ id: "macos" }, { id: "linux" }],
  license: "Apache-2.0",
  repo: "hxddh/s3-turbo-list",
  icon: "/assets/icons/s3-turbo-list.webp",
  agentAccess: [{ kind: "json" }],
  og: "/assets/og-s3-turbo-list.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "s3-turbo-list",
    description:
      "Lists a large S3-compatible bucket, or compares two, in parallel into a Parquet dataset you can query.",
    eyebrow: "S3 inventory CLI",
    headline: "List or compare large S3 buckets into Parquet.",
    lead: "Run it against one bucket or two, with no config file; query the Parquet output in DuckDB.",
    summary: "Lists a large S3 bucket, or compares two, into a Parquet file you can query.",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/hxddh/s3-turbo-list",
    },
    secondaryCta: {
      label: "Install",
      href: "https://github.com/hxddh/s3-turbo-list#install",
    },
    privacy: {
      network: "onRequest",
      networkNote: "Only the S3 endpoints you list, compare or write to; no update check, no telemetry.",
      stays: "Datasets and checkpoints in your output directory; credentials from your AWS profile or environment.",
    },
    releaseHighlights: {
      version: "v4.1.0",
      written: "2026-12-21",
      items: [
        "Public buckets: `--no-sign-request` lists, diffs and checks without credentials, sending unsigned requests.",
        "Private clouds: s3tl trusts the CA bundle in `AWS_CA_BUNDLE` or the profile’s `ca_bundle`, and fails with `endpoint.tls_error` when that bundle is missing or invalid, rather than falling back to the system roots. A custom endpoint that fails on a bucket subdomain is tried once with path-style addressing.",
        "S3 Express One Zone directory buckets list with their zonal endpoint and session resolved automatically; `diff` and `--versions` say up front that they are not supported there.",
        "Sorted Parquet output now declares its key order, so DuckDB, Polars, Spark and DataFusion can merge and prune without sorting again; `s3tl list … -o - | head -n 1` stops the listing as soon as `head` exits.",
      ],
    },
    stack: ["Rust", "S3-compatible"],
    commands: {
      title: "Get started",
      sub: "Download the binary for your platform from GitHub Releases, verify it with `SHA256SUMS`, then put `s3tl` on your `PATH`.",
      items: [
        {
          comment: "Show settings, then probe with a few requests",
          command: "s3tl check s3://my-bucket/",
        },
        {
          comment: "List everything under `logs/` into `out/`",
          command: "s3tl list s3://my-bucket/logs/ -o out/",
        },
      ],
    },
    visual: {
      kind: "terminalBrief",
      label: "s3tl",
      kicker: "s3tl · README example",
      status: "success",
      command: "s3tl list s3://my-bucket/logs/ -o out/",
      filesLabel: "WRITTEN",
      files: ["out/part-00000.parquet", "out/_result.json"],
      briefLabel: "stdout: one JSON result",
      brief: '{"schema": "s3tl.result/1", "command": "list", "ok": true, "exit_code": 0, …}',
      footnotes: ["one result per run", "query out/part-*.parquet in DuckDB"],
    },
    showcases: [
      {
        kind: "chart",
        title: "2.73 s for 2,763,919 objects",
        body: "Median of five runs (2.59–2.95 s) on one 32-core spot instance against a production S3-compatible store, December 2026; 73× faster than 40 boto3 chains. Export: 3.16 s for 2,763,919 rows.",
        caption: "Time, lower is better.",
        asOf: "v3.3.6",
        chart: {
          groups: [
            {
              label: "Elapsed time · 2,763,919 objects",
              rows: [
                { label: "s3tl -c 128", seconds: 2.727, display: "2.73 s", fast: true },
                { label: "boto3 40 chains", seconds: 198.3, display: "198.3 s" },
              ],
              resources: {
                title: "Resources",
                rows: [
                  {
                    label: "s3tl -c 128",
                    fast: true,
                    values: [
                      { value: "0.94 / 1.89", label: "CPU avg / peak" },
                      { value: "308 MB", label: "peak memory" },
                      { value: "2.39 Gbps", label: "receive avg" },
                    ],
                  },
                  {
                    label: "boto3 40 chains",
                    values: [
                      { value: "1.10 / 32.1", label: "CPU avg / peak" },
                      { value: "138 MB", label: "peak memory" },
                      { value: "0.03 Gbps", label: "receive avg" },
                    ],
                  },
                ],
                note: "On the 356,164-object prefix, the single-chain tools used 0.5–0.8 cores (0.9–1.3 at peak) and 39–87 MB; s3tl used 1.59 cores at peak and 186 MB for 33–109× the speed.",
              },
            },
            {
              label: "Elapsed time · 356,164 objects",
              rows: [
                { label: "s3tl -c 128", seconds: 0.755, display: "0.76 s", fast: true },
                { label: "s5cmd", seconds: 25.285, display: "25.3 s" },
                { label: "rclone", seconds: 28.293, display: "28.3 s" },
                { label: "boto3", seconds: 42.694, display: "42.7 s" },
                { label: "aws s3 ls", seconds: 82.639, display: "82.6 s" },
              ],
            },
          ],
        },
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "List and diff",
        label: "Listing, diffing and versions",
        items: [
          {
            title: "What changed between two buckets",
            body: "A diff writes only the keys that differ: left only, right only, or changed.",
          },
          {
            title: "Every version too",
            body: "`--versions` lists every object version and delete marker, newest first within a key.",
          },
          {
            title: "Settle ETag mismatches",
            body: "`--compare checksum` checks stored checksums when same-size objects have different ETags.",
          },
          {
            title: "Stable for scripts",
            body: "The JSON result carries a stable error code and exit code.",
          },
          {
            title: "Write straight to S3",
            body: "Streams Parquet parts to S3 with `-o s3://bucket/prefix/`, and commits them atomically.",
          },
          {
            title: "Other S3-compatible stores",
            body: "Works with any S3-compatible endpoint, with no provider presets. The docs have MinIO, R2, B2 and OSS examples, and `s3tl check` probes anything else.",
          },
        ],
      },
      {
        kind: "fit",
        id: "fit",
        nav: "Where it fits",
        label: "When to reach for s3-turbo-list",
        sub: "Built for peak-throughput parallel listing and snapshot diffs—not interactive policy audits or runtime traffic capture.",
        columns: ["Job", "s3-turbo-list", "Reach for instead"],
        rows: [
          {
            scenario: "List millions of objects into Parquet or diff two snapshots",
            fit: "Splits keyspace in parallel, streams straight to Parquet/CSV/JSON, and compares runs cleanly.",
            alternative: "To question that Parquet inventory and approve bucket fixes, hand it to",
            link: { label: "Storage Agent", href: "/storage-agent-workbench/" },
          },
          {
            scenario: "Diagnose why a Parquet or Iceberg table scans slowly",
            fit: "Lists keys and object sizes without reading columnar footers or zone maps.",
            alternative: "To inspect row groups, zone maps and rewrite savings, use",
            link: { label: "Corecut", href: "/corecut/" },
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
            title: "Isn’t aws s3 ls enough?",
            body: "For a quick look at a small bucket, often yes. On a large bucket, the measured comparison above is the answer. Set `-c` explicitly on endpoints that throttle; the default hit 1,563 throttles and took 20.04 s here.",
            asOf: "v3.3.6",
          },
          {
            title: "Can an interrupted run pick up where it stopped?",
            body: "Yes, for local `list -o DIR` and `diff -o DIR` runs. Output to S3 does not checkpoint.",
            steps: [
              "Ctrl-C, SIGTERM or a hard kill leaves the parts already written and a `_checkpoint.wal` with the remaining key ranges.",
              "Run the same command again with `--resume`, and the directory ends up holding every key once.",
            ],
            asOf: "v4.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "s3-turbo-list",
    description: "并行列举一个大的 S3 兼容存储桶，或对比两个，结果写成可直接查询的 Parquet 数据集。",
    eyebrow: "S3 清单命令行工具",
    headline: "列举或对比大存储桶，结果写成 Parquet",
    lead: "一个或两个大桶都能并行处理，不需要配置文件；输出 Parquet，可直接用 DuckDB 查询。",
    summary: "并行列举和对比 S3 对象，输出可继续分析的 Parquet。",
    primaryCta: {
      label: "查看 GitHub",
      href: "https://github.com/hxddh/s3-turbo-list",
    },
    secondaryCta: {
      label: "安装",
      href: "https://github.com/hxddh/s3-turbo-list#install",
    },
    privacy: {
      network: "onRequest",
      networkNote: "只访问你要列举、对比或写入的 S3 端点；不检查更新，没有遥测。",
      stays: "数据集和 checkpoint 写在你的输出目录；凭据来自你的 AWS profile 或环境变量。",
    },
    releaseHighlights: {
      version: "v4.1.0",
      items: [
        "公开桶：加 `--no-sign-request` 即可不带凭据列举、对比和检查，请求不签名。",
        "私有云：s3tl 信任 `AWS_CA_BUNDLE` 或 profile 里 `ca_bundle` 指定的 CA 证书。证书缺失或无效时直接报 `endpoint.tls_error`，不退回系统根证书。自定义端点在桶子域名上失败时，会改用 path-style 试一次。",
        "S3 Express One Zone 目录桶可直接列举，可用区端点与会话自动解析；`diff` 和 `--versions` 在这类桶上会预先说明不支持。",
        "排好序的 Parquet 输出会声明 key 顺序，DuckDB、Polars、Spark 和 DataFusion 合并、裁剪时不必再排序；`s3tl list … -o - | head -n 1` 在 `head` 退出后立即停止列举。",
      ],
    },
    stack: ["Rust", "S3 兼容"],
    commands: {
      title: "开始使用",
      sub: "到 GitHub Releases 下载对应平台的二进制文件，用 `SHA256SUMS` 校验，再以 `s3tl` 放进 `PATH`。",
      items: [
        {
          comment: "查看配置，再用几个请求探测端点",
          command: "s3tl check s3://my-bucket/",
        },
        {
          comment: "把 `logs/` 下的全部对象列进 `out/`",
          command: "s3tl list s3://my-bucket/logs/ -o out/",
        },
      ],
    },
    visual: {
      kind: "terminalBrief",
      label: "s3tl",
      kicker: "s3tl · README 示例",
      status: "success",
      command: "s3tl list s3://my-bucket/logs/ -o out/",
      filesLabel: "写出",
      files: ["out/part-00000.parquet", "out/_result.json"],
      briefLabel: "stdout：一份 JSON 结果",
      brief: '{"schema": "s3tl.result/1", "command": "list", "ok": true, "exit_code": 0, …}',
      footnotes: ["每次运行一份结果", "用 DuckDB 查询 out/part-*.parquet"],
    },
    showcases: [
      {
        kind: "chart",
        title: "2,763,919 个对象 2.73 秒",
        body: "5 轮中位 2.59–2.95 秒（一台 32 核抢占实例，S3 兼容存储，2026 年 12 月）；比 boto3 的 40 条并发链快 73 倍。导出 2,763,919 行用了 3.16 秒。",
        caption: "耗时，越短越好。",
        asOf: "v3.3.6",
        chart: {
          groups: [
            {
              label: "耗时 · 2,763,919 个对象",
              rows: [
                { label: "s3tl -c 128", seconds: 2.727, display: "2.73 秒", fast: true },
                { label: "boto3 40 条链", seconds: 198.3, display: "198.3 秒" },
              ],
              resources: {
                title: "资源",
                rows: [
                  {
                    label: "s3tl -c 128",
                    fast: true,
                    values: [
                      { value: "0.94 / 1.89", label: "CPU 平均 / 峰值" },
                      { value: "308 MB", label: "内存峰值" },
                      { value: "2.39 Gbps", label: "接收平均" },
                    ],
                  },
                  {
                    label: "boto3 40 条链",
                    values: [
                      { value: "1.10 / 32.1", label: "CPU 平均 / 峰值" },
                      { value: "138 MB", label: "内存峰值" },
                      { value: "0.03 Gbps", label: "接收平均" },
                    ],
                  },
                ],
                note: "在 356,164 个对象的前缀上，单链工具平均 0.5–0.8 核（峰值 0.9–1.3）、39–87 MB；s3tl 峰值 1.59 核、186 MB，换来 33–109 倍速度。",
              },
            },
            {
              label: "耗时 · 356,164 个对象",
              rows: [
                { label: "s3tl -c 128", seconds: 0.755, display: "0.76 秒", fast: true },
                { label: "s5cmd", seconds: 25.285, display: "25.3 秒" },
                { label: "rclone", seconds: 28.293, display: "28.3 秒" },
                { label: "boto3", seconds: 42.694, display: "42.7 秒" },
                { label: "aws s3 ls", seconds: 82.639, display: "82.6 秒" },
              ],
            },
          ],
        },
      },
    ],
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "列举与对比",
        label: "列举、对比和历史版本",
        items: [
          { title: "两个桶差在哪里", body: "diff 只写出有差别的 key：只在左边、只在右边，或内容有变化。" },
          { title: "历史版本也列", body: "`--versions` 列出每个对象的所有版本和删除标记，同一 key 新版本在前。" },
          { title: "核对 ETag 不一致", body: "大小相同但 ETag 不同时，`--compare checksum` 用存储的校验和来判定。" },
          { title: "方便脚本处理", body: "JSON 结果里的错误码和退出码都是固定的。" },
          {
            title: "直接写到 S3",
            body: "用 `-o s3://` 前缀把 Parquet 分片流式写到 S3，成功后原子提交。",
          },
          {
            title: "其他 S3 兼容存储",
            body: "支持任何 S3 兼容端点，不需要针对服务商的预设。文档里有 MinIO、R2、B2 和 OSS 示例；其他服务先运行 `s3tl check`。",
          },
        ],
      },
      {
        kind: "fit",
        id: "fit",
        nav: "适用边界",
        label: "什么时候该用 s3-turbo-list",
        sub: "专注高速并行列桶与快照对比，不做账号权限审计，也不录制程序流量。",
        columns: ["任务场景", "s3-turbo-list", "更适合的工具"],
        rows: [
          {
            scenario: "把数百万对象高速列成 Parquet 或比对两次快照",
            fit: "并行切分键空间，直接流式写出 Parquet、CSV 或 JSON，并对比增删变化。",
            alternative: "需要接着对这份清单提问并审批修改桶配置时，交给",
            link: { label: "Storage Agent", href: "/zh/storage-agent-workbench/" },
          },
          {
            scenario: "排查 Parquet 或 Iceberg 表为什么查询变慢",
            fit: "只列对象键与体积，不解析列存文件尾或 Zone Map。",
            alternative: "需要分析行组、Zone Map 与重写收益，请用",
            link: { label: "Corecut", href: "/zh/corecut/" },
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
            title: "aws s3 ls 不够用吗？",
            body: "临时看一眼小桶时，通常够用。桶很大时，上面的实测对比就是答案。端点限流明显时要显式设 `-c`：同一次测试里，默认参数触发 1,563 次限流，用了 20.04 秒。",
            asOf: "v3.3.6",
          },
          {
            title: "中断的任务能接着跑吗？",
            body: "本地的 `list -o DIR` 和 `diff -o DIR` 都可以。写到 S3 的输出不保存 checkpoint。",
            steps: [
              "按 Ctrl-C、收到 SIGTERM，甚至进程被强杀时，已经写好的部分会保留，剩下的 key 范围记在 `_checkpoint.wal` 里。",
              "加上 `--resume` 再跑同一条命令，目录里最终是完整的结果，每个 key 只出现一次。",
            ],
            asOf: "v4.0.0",
          },
        ],
      },
    ],
  },
});
