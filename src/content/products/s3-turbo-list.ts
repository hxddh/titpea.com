import { defineProduct } from "../schema";

export default defineProduct({
  slug: "s3-turbo-list",
  line: "storage",
  type: "cli",
  platforms: [{ id: "macos" }, { id: "linux" }],
  license: "Apache-2.0",
  repo: "hxddh/s3-turbo-list",
  featured: {
    order: 6,
    frame: "chart",
    chart: { group: 1, caption: { en: "Measured December 2026", zh: "2026 年 12 月实测" } },
  },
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
      "Lists a large S3-compatible bucket, or compares two, into Parquet files you can query. It works in parallel and picks up where it stopped.",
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
      version: "v5.1.1",
      written: "2026-12-27",
      items: [
        "`s3tl check` catches more stores that answer a listing wrongly, such as one that returns nothing after `start-after`.",
        "When an upload’s outcome is unclear, it counts as saved only if the object is the right size and from this run.",
        "Comparing overlapping buckets, or listing many folders, repeats far fewer requests.",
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
      command: "s3tl list s3://my-bucket/logs/ -o out/",
      filesLabel: "WRITTEN",
      files: ["out/part-<run>-00000.parquet", "out/_manifest.json"],
      briefLabel: "stdout: one JSON result",
      brief: '{"schema": "s3tl.result/2", "command": "list", "ok": true, "exit_code": 0, …}',
      footnotes: ["one result per run", "query out/part-*.parquet in DuckDB"],
    },
    showcases: [
      {
        kind: "chart",
        title: "2.44 s for 2,763,919 objects",
        body: "Median of four default runs (2.26–2.87 s) on one 32-core spot instance against a production S3-compatible store, December 2026; 0 throttles; 89× faster than 40 boto3 chains. Export: 2.92 s for 2,763,919 rows.",
        caption: "Time, lower is better.",
        asOf: "v5.1.1",
        chart: {
          groups: [
            {
              label: "Elapsed time · 2,763,919 objects",
              rows: [
                { label: "s3tl default", seconds: 2.438, display: "2.44 s", fast: true },
                { label: "boto3 40 chains", seconds: 217.55, display: "217.6 s" },
              ],
              resources: {
                title: "Resources",
                rows: [
                  {
                    label: "s3tl default",
                    fast: true,
                    values: [
                      { value: "2.33 / 12.58", label: "CPU avg / peak" },
                      { value: "573 MB", label: "peak memory" },
                      { value: "2.99 Gbps", label: "receive avg" },
                    ],
                  },
                  {
                    label: "boto3 40 chains",
                    values: [
                      { value: "1.10 / 32.1", label: "CPU avg / peak" },
                      { value: "138–141 MB", label: "peak memory" },
                      { value: "0.03 Gbps", label: "receive avg" },
                    ],
                  },
                ],
                note: "On the 356,164-object prefix, the single-chain tools used 0.5–0.8 cores (1.0–1.4 at peak) and 39–87 MB; s3tl used 4.38 cores at peak and 216 MB for 35–108× the speed.",
              },
            },
            {
              label: "Elapsed time · 356,164 objects",
              rows: [
                { label: "s3tl default", seconds: 0.781, display: "0.78 s", fast: true },
                { label: "s5cmd", seconds: 27.401, display: "27.4 s" },
                { label: "rclone", seconds: 28.711, display: "28.7 s" },
                { label: "boto3", seconds: 43.435, display: "43.4 s" },
                { label: "aws s3 ls", seconds: 84.595, display: "84.6 s" },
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
            body: "With `-o s3://bucket/prefix/` the Parquet goes straight to S3, and shows up only once it is complete.",
          },
          {
            title: "Other S3-compatible stores",
            body: "Any S3-compatible address works. The docs have examples for MinIO, R2, B2 and OSS, and `s3tl check` tries out anything else.",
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
            body: "For a small bucket, often yes. On millions of objects, the chart above shows the difference; pass `-c` on endpoints that throttle.",
            asOf: "v5.0.1",
          },
          {
            title: "Can an interrupted run pick up where it stopped?",
            body: "Yes, for `-o DIR` and `-o s3://` alike.",
            steps: [
              "Ctrl-C, SIGTERM or a hard kill leaves the parts already written and a `_checkpoint` of what is done.",
              "Run the same command again with `--resume`, and the output ends up holding every key once.",
            ],
            asOf: "v5.0.1",
          },
          {
            title: "How does it fit with Storage Agent and Corecut?",
            body: "s3-turbo-list writes the list of what is in a bucket; the other two take it from there.",
            steps: [
              "Storage Agent opens those Parquet files in its window, and checks the buckets and policies around them.",
              "Corecut shows why queries on tables read more than they need, and plans a rewrite.",
            ],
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
      version: "v5.1.1",
      items: [
        "`s3tl check` 能查出更多应答有误的存储，比如用了 `start-after` 就什么都不返回的。",
        "上传结果不明时，大小一致并确认出自这次运行，才算存好。",
        "对比有重合的桶，或列举目录很多的桶时，重复请求少了很多。",
      ],
    },
    stack: ["Rust", "S3 兼容"],
    commands: {
      title: "开始使用",
      sub: "从 GitHub Releases 下载你的平台对应的程序，用 `SHA256SUMS` 校验，改名为 `s3tl` 放进 `PATH`。",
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
      command: "s3tl list s3://my-bucket/logs/ -o out/",
      filesLabel: "写出",
      files: ["out/part-<run>-00000.parquet", "out/_manifest.json"],
      briefLabel: "stdout：一份 JSON 结果",
      brief: '{"schema": "s3tl.result/2", "command": "list", "ok": true, "exit_code": 0, …}',
      footnotes: ["每次运行一份结果", "用 DuckDB 查询 out/part-*.parquet"],
    },
    showcases: [
      {
        kind: "chart",
        title: "2,763,919 个对象 2.44 秒",
        body: "默认参数跑 4 次取中位数，各次在 2.26–2.87 秒之间，没有遇到限流，比 boto3 的 40 条并发链快 89 倍。2026 年 12 月，在一台 32 核抢占实例上，对生产环境的 S3 兼容存储测得。导出 2,763,919 行用了 2.92 秒。",
        caption: "耗时，越短越好。",
        asOf: "v5.1.1",
        chart: {
          groups: [
            {
              label: "耗时 · 2,763,919 个对象",
              rows: [
                { label: "s3tl 默认", seconds: 2.438, display: "2.44 秒", fast: true },
                { label: "boto3 40 条链", seconds: 217.55, display: "217.6 秒" },
              ],
              resources: {
                title: "资源",
                rows: [
                  {
                    label: "s3tl 默认",
                    fast: true,
                    values: [
                      { value: "2.33 / 12.58", label: "CPU 平均 / 峰值" },
                      { value: "573 MB", label: "内存峰值" },
                      { value: "2.99 Gbps", label: "接收平均" },
                    ],
                  },
                  {
                    label: "boto3 40 条链",
                    values: [
                      { value: "1.10 / 32.1", label: "CPU 平均 / 峰值" },
                      { value: "138–141 MB", label: "内存峰值" },
                      { value: "0.03 Gbps", label: "接收平均" },
                    ],
                  },
                ],
                note: "在 356,164 个对象的前缀上，单链工具平均 0.5–0.8 核（峰值 1.0–1.4）、39–87 MB；s3tl 峰值 4.38 核、216 MB，换来 35–108 倍速度。",
              },
            },
            {
              label: "耗时 · 356,164 个对象",
              rows: [
                { label: "s3tl 默认", seconds: 0.781, display: "0.78 秒", fast: true },
                { label: "s5cmd", seconds: 27.401, display: "27.4 秒" },
                { label: "rclone", seconds: 28.711, display: "28.7 秒" },
                { label: "boto3", seconds: 43.435, display: "43.4 秒" },
                { label: "aws s3 ls", seconds: 84.595, display: "84.6 秒" },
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
            body: "`-o s3://` 把 Parquet 边列边写进 S3，全部写完才算数。",
          },
          {
            title: "其他 S3 兼容存储",
            body: "S3 兼容的端点都能用，不用选服务商。文档里有 MinIO、R2、B2 和 OSS 的例子，其他的先跑 `s3tl check`。",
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
            body: "小桶通常够用；上百万个对象时，看上方的实测对比。端点限流明显的话，用 `-c` 指定并发数。",
            asOf: "v5.0.1",
          },
          {
            title: "中断的任务能接着跑吗？",
            body: "可以，`-o DIR` 和 `-o s3://` 都行。",
            steps: [
              "按 Ctrl-C、收到 SIGTERM，甚至进程被强杀时，已经写好的部分会保留，完成到哪里记在 `_checkpoint` 里。",
              "加上 `--resume` 再跑同一条命令，最终得到完整的结果，每个 key 只出现一次。",
            ],
            asOf: "v5.0.1",
          },
          {
            title: "它和 Storage Agent、Corecut 如何分工？",
            body: "s3-turbo-list 负责把大桶列成 Parquet 清单；另外两个工具各自回答不同的后续问题。",
            steps: [
              "Storage Agent 能在窗口里直接打开这些 Parquet 文件，再检查存储桶和权限策略有没有问题。",
              "Corecut 只读 Parquet、Iceberg、Delta 和 Lance 的文件尾，诊断为什么表查询读了多余的数据，并预估重写收益。",
            ],
          },
        ],
      },
    ],
  },
});
