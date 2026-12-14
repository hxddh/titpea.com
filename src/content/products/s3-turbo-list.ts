import { defineProduct } from "../schema";

export default defineProduct({
  slug: "s3-turbo-list",
  line: "storage",
  type: "cli",
  platforms: [{ id: "macos" }, { id: "linux" }],
  license: "Apache-2.0",
  repo: "hxddh/s3-turbo-list",
  icon: "/assets/icons/s3-turbo-list.webp",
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
    lead: "Lists a large S3 bucket, or compares two, in parallel, without a config file. The result is a Parquet dataset, ready to query in DuckDB.",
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
      version: "v3.3.5",
      written: "2026-12-14",
      items: [
        "S3 XML parsing now does bounded streaming work, so long CDATA, comments and entities no longer rescan the buffer.",
        "A large run with expired credentials shares one provider refresh, and HTTP/2 sends recover from refused streams and GOAWAY on cold connections.",
        "Endpoint redaction follows RFC 3986, and AWS link-local metadata endpoints bypass proxies in both `check` and at runtime.",
        "`list -o -` exits 5 when its result line cannot be written, and `--trace /dev/null` is accepted.",
      ],
    },
    stack: ["Rust", "S3-compatible"],
    commands: {
      title: "Get started",
      sub: "Download the binary for your platform from the project’s GitHub Releases page, check it against the `SHA256SUMS` file there, and put it on your `PATH` as `s3tl`.",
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
        title: "2.85 s for 2,763,919 objects",
        body: "Median of five runs (2.71–3.08 s) on one 32-core instance against Baidu BOS, December 2026; 969k objects/s; 69× faster than 40 boto3 chains. The chart shows both bucket sizes and the full bucket's CPU, memory and receive bandwidth; the Parquet export took 3.01 s for 2,763,919 rows (41.25 MB). The comparison used aws-cli v2.43.7, s5cmd 2.3.0, rclone 1.60.1 and boto3 1.34.46.",
        caption: "Time, lower is better.",
        asOf: "v3.3.5",
        chart: {
          groups: [
            {
              label: "Elapsed time · 2,763,919 objects",
              rows: [
                { label: "s3tl -c 128", seconds: 2.851, display: "2.85 s", fast: true },
                { label: "boto3 40 chains", seconds: 197.2, display: "197.2 s" },
              ],
              resources: {
                title: "Resources",
                rows: [
                  {
                    label: "s3tl -c 128",
                    fast: true,
                    values: [
                      { value: "0.88 / 1.79", label: "CPU avg / peak" },
                      { value: "297 MB", label: "peak memory" },
                      { value: "2.29 Gbps", label: "receive avg" },
                    ],
                  },
                  {
                    label: "boto3 40 chains",
                    values: [
                      { value: "1.10 / 32.1", label: "CPU avg / peak" },
                      { value: "136 MB", label: "peak memory" },
                      { value: "0.03 Gbps", label: "receive avg" },
                    ],
                  },
                ],
                note: "For the 356,164-object prefix below, the single-chain tools used 0.5–0.8 CPU cores on average (1.0–1.2 at peak) and 39–87 MB, but only 0.01–0.04 Gbps; s3tl used 2.39 cores at peak and 183 MB, about 2–5× the memory, for 36–109× the speed. boto3’s chains covered 2,763,916 objects; three loose files sit outside its prefixes.",
              },
            },
            {
              label: "Elapsed time · 356,164 objects",
              rows: [
                { label: "s3tl -c 128", seconds: 0.741, display: "0.74 s", fast: true },
                { label: "s5cmd", seconds: 26.785, display: "26.8 s" },
                { label: "rclone", seconds: 28.293, display: "28.3 s" },
                { label: "boto3", seconds: 42.248, display: "42.2 s" },
                { label: "aws s3 ls", seconds: 80.935, display: "80.9 s" },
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
            body: "Works with any S3-compatible endpoint. Validated on AWS S3, MinIO and Baidu BOS; the README has R2, B2 and OSS examples. Run `s3tl check` first on anything else.",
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
            body: "For a quick look at a small bucket, often yes. On a large bucket, the measured comparison above is the answer. Set `-c` explicitly on endpoints that throttle; the default hit 2,789 throttles and took 19.74 s here.",
            asOf: "v3.3.5",
          },
          {
            title: "Can an interrupted run pick up where it stopped?",
            body: "Yes, for local `list -o DIR` and `diff -o DIR` runs. Output to S3 does not checkpoint.",
            steps: [
              "Ctrl-C, SIGTERM or a hard kill leaves the parts already written and a `_checkpoint.wal` with the remaining key ranges.",
              "Run the same command again with `--resume`, and the directory ends up holding every key once.",
            ],
            asOf: "v3.3.5",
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
    lead: "并行列出一个大的 S3 存储桶，或对比两个桶，不需要配置文件。结果是 Parquet 数据集，可以直接用 DuckDB 查询。",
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
      version: "v3.3.5",
      items: [
        "S3 XML 解析改为有界的流式处理：长 CDATA、注释和实体不再反复扫描缓冲区。",
        "大任务遇到凭据过期时，所有 worker 共用一次凭据刷新；冷连接的 HTTP/2 发送也能从 REFUSED_STREAM 和 GOAWAY 恢复。",
        "端点脱敏遵循 RFC 3986；AWS 链路本地元数据端点现在在 `check` 和运行时都绕过代理。",
        "`list -o -` 写不出结果行时以退出码 5 结束，`--trace /dev/null` 也可用。",
      ],
    },
    stack: ["Rust", "S3 兼容"],
    commands: {
      title: "开始使用",
      sub: "到项目的 GitHub Releases 页面下载对应平台的二进制文件，用那里的 `SHA256SUMS` 校验，再以 `s3tl` 为名放进 `PATH`。",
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
        title: "2,763,919 个对象 2.85 秒",
        body: "5 轮中位 2.71–3.08 秒（一台 32 核实例，百度 BOS，2026 年 12 月），每秒 96.9 万个对象；比 boto3 的 40 条并发链快 69 倍。图中同时给出整桶和前缀耗时，以及整桶的 CPU、内存和接收带宽；Parquet 导出用了 3.01 秒，写出 2,763,919 行、41.25 MB。对比工具为 aws-cli v2.43.7、s5cmd 2.3.0、rclone 1.60.1、boto3 1.34.46。",
        caption: "耗时，越短越好。",
        asOf: "v3.3.5",
        chart: {
          groups: [
            {
              label: "耗时 · 2,763,919 个对象",
              rows: [
                { label: "s3tl -c 128", seconds: 2.851, display: "2.85 秒", fast: true },
                { label: "boto3 40 条链", seconds: 197.2, display: "197.2 秒" },
              ],
              resources: {
                title: "资源",
                rows: [
                  {
                    label: "s3tl -c 128",
                    fast: true,
                    values: [
                      { value: "0.88 / 1.79", label: "CPU 平均 / 峰值" },
                      { value: "297 MB", label: "内存峰值" },
                      { value: "2.29 Gbps", label: "接收平均" },
                    ],
                  },
                  {
                    label: "boto3 40 条链",
                    values: [
                      { value: "1.10 / 32.1", label: "CPU 平均 / 峰值" },
                      { value: "136 MB", label: "内存峰值" },
                      { value: "0.03 Gbps", label: "接收平均" },
                    ],
                  },
                ],
                note: "下面 356,164 个对象的前缀里，单链工具 CPU 平均 0.5–0.8 核（峰值 1.0–1.2 核）、内存 39–87 MB，但接收只有 0.01–0.04 Gbps；s3tl 峰值 2.39 核、183 MB，约 2–5 倍内存，换 36–109 倍速度。boto3 的并发链覆盖 2,763,916 个对象，3 个散文件不在它的顶层目录下。",
              },
            },
            {
              label: "耗时 · 356,164 个对象",
              rows: [
                { label: "s3tl -c 128", seconds: 0.741, display: "0.74 秒", fast: true },
                { label: "s5cmd", seconds: 26.785, display: "26.8 秒" },
                { label: "rclone", seconds: 28.293, display: "28.3 秒" },
                { label: "boto3", seconds: 42.248, display: "42.2 秒" },
                { label: "aws s3 ls", seconds: 80.935, display: "80.9 秒" },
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
            body: "支持任何 S3 兼容端点。已在 AWS S3、MinIO 和百度 BOS 上验证；README 里有 R2、B2 和 OSS 示例。其他服务先运行 `s3tl check`。",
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
            body: "临时看一眼小桶时，通常够用。桶很大时，上面的实测对比就是答案。端点限流明显时要显式设 `-c`：同一次测试里，默认参数触发 2,789 次限流，用了 19.74 秒。",
            asOf: "v3.3.5",
          },
          {
            title: "中断的任务能接着跑吗？",
            body: "本地的 `list -o DIR` 和 `diff -o DIR` 都可以。写到 S3 的输出不保存 checkpoint。",
            steps: [
              "按 Ctrl-C、收到 SIGTERM，甚至进程被强杀时，已经写好的部分会保留，剩下的 key 范围记在 `_checkpoint.wal` 里。",
              "加上 `--resume` 再跑同一条命令，目录里最终是完整的结果，每个 key 只出现一次。",
            ],
            asOf: "v3.3.5",
          },
        ],
      },
    ],
  },
});
