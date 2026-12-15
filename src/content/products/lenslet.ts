import { defineProduct } from "../schema";

// Lenslet: a desktop app with an emulated AWS account inside it and a
// terminal pointed at it; it shows each command's calls, what AWS did because
// of them, and the IAM policy they needed. Facts: the repository's README.md
// and RELEASE_NOTES.md at lenslet-v16.0.0, plus RELEASE_NOTES.md at
// lenslet-v14.0.0 (the CLI, the lock and PR comments were removed there) and
// scripts/ and .github/workflows/release.yml for the builds. The repository
// used to be celagent; that project stopped at v4.1.0; Lenslet's tags are
// lenslet-v*. Picture: the repository's docs/lenslet.png at v16.0.0 (1x).
export default defineProduct({
  slug: "lenslet",
  line: "storage",
  type: "desktop",
  platforms: [{ id: "macos" }, { id: "linux" }],
  license: "Apache-2.0",
  firstOpen: { macos: "once" },
  repo: "hxddh/lenslet",
  icon: "/assets/icons/lenslet.webp",
  og: "/assets/og-lenslet.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "Lenslet",
    description:
      "A desktop app with an emulated AWS account inside it: run your code in its terminal and see every call, what AWS did because of it, and the IAM policy it needed.",
    eyebrow: "A local AWS account in a window",
    headline: "See what AWS did with each command you run.",
    lead: "It opens on an empty AWS account and a terminal pointed at it. Each command you run shows its calls, what AWS did because of them and the IAM policy it needed.",
    summary: "A local AWS account in a window: each command’s calls, and what AWS did because of them.",
    primaryCta: { label: "Download", href: "https://github.com/hxddh/lenslet/releases/latest" },
    secondaryCta: { label: "View source", href: "https://github.com/hxddh/lenslet" },
    privacy: {
      network: "onRequest",
      networkNote:
        "The AWS account is emulated inside the app; only commands you run in its terminal reach further, and the terminal leaves out your real AWS credentials.",
      stays:
        "The account is saved as it changes, one file per project folder that only you can read, and offered back at the next launch, never opened unasked; an IAM policy or session export is saved only where you choose.",
    },
    releaseHighlights: {
      version: "v21.0.0",
      written: "2026-12-09",
      items: [
        "API Gateway (REST v1 and HTTP/WebSocket v2) and SES (v1 and v2) are now served: a local API request appears in the call tree with the Lambda and DynamoDB calls behind it, and verified identities show the emails they sent.",
        "Failed Lambda invocations (including ones triggered by notifications) now mark the call failed with the function’s error and show its logs; policy denials identify which policy blocked the call.",
        "Rewind now tracks all emulator-minted IDs (KMS, SNS, event source mappings, Step Functions) and Run Again compares fixed, new and remaining failures against the previous run.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Lenslet",
      frame: "wide",
      image: {
        src: "/assets/lenslet-app-en.webp",
        alt: "Lenslet after python upload.py: the run succeeded with 4 calls, 2 of them made by AWS; the calls tree shows an S3 PutObject, the Lambda Invoke it triggered and that function’s DynamoDB PutItem, selected, with the inspector saying AWS made the call; the terminal is below.",
        width: 1260,
        height: 780,
      },
      caption: "An S3 upload, the Lambda it set off and that Lambda’s DynamoDB write.",
      asOf: "v16.0.0",
    },
    commands: {
      title: "Get started",
      sub: "Download the build for your system from the latest release; on Linux it needs GTK 4.14 or newer. Lenslet’s terminal already has `AWS_ENDPOINT_URL`, the region and placeholder keys set; for another shell, File → Copy Environment copies them.",
      items: [
        {
          comment: "In Lenslet’s terminal: make a queue",
          command: "aws sqs create-queue --queue-name orders",
        },
        {
          comment: "Or run any program that uses an AWS SDK",
          command: "pytest",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "From a command to what AWS did",
        items: [
          {
            title: "Every command is a run",
            body: "Each command in the terminal shows how it ended, its calls, the first failure and why, what it changed and the IAM policy it needed.",
          },
          {
            title: "What AWS did because of it",
            body: "Deliveries, triggers and your functions’ own calls hang under the call that caused them. On AWS this takes CloudTrail, X-Ray and CloudWatch together.",
          },
          {
            title: "Fix it, run it again",
            body: "Allow for role names the blocking policy and grants what was missing; Rewind restores the account and minted IDs; Run Again diffs fixed, new and remaining failures.",
          },
          {
            title: "Twenty AWS services, opened",
            body: "Inspect buckets, tables, queues, functions, API Gateway routes, SES emails, Step Functions and KMS keys—every call the emulator lacks is marked “not emulated”.",
          },
          {
            title: "Every call, in full",
            body: "Request and response, the client and its retry attempt, the request ID; copy any call as an AWS CLI command, curl or boto3.",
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
            title: "Is it a real AWS account?",
            body: "No. It is AWS Emulator running inside Lenslet, account `000000000000`. Request signatures are not checked, so any credentials work.",
            steps: [
              "It starts in `us-east-1` and follows any other region your code calls.",
              "The account is kept on disk as it changes. Starting a new empty account throws it away, unless you save it first with File → Save Account.",
            ],
            asOf: "v21.0.0",
          },
          {
            title: "Which AWS services are there?",
            body: "Twenty, below. A call the emulator does not support is marked “not emulated”, so a gap in the emulator does not look like a bug in your code.",
            steps: [
              "Storage and streams: S3, DynamoDB and DynamoDB Streams, Kinesis, Firehose.",
              "Messages and events: SQS, SNS, EventBridge, SES, Step Functions.",
              "Code and APIs: Lambda, API Gateway.",
              "Identity and secrets: IAM, STS, KMS, Cognito user pools, Secrets Manager, SSM Parameter Store.",
              "Monitoring: CloudWatch metrics and alarms, CloudWatch Logs.",
            ],
            asOf: "v21.0.0",
          },
          {
            title: "Does my code need changes?",
            body: "No, if its SDK honours `AWS_ENDPOINT_URL`: boto3, the AWS SDKs for JavaScript, Go, Rust, Java and .NET, and the AWS CLI v2 do.",
            steps: [
              "The AWS CLI v1 sends SQS commands to AWS whatever the endpoint says; the terminal’s placeholder keys keep those away from your account.",
              "Runs come from the terminal’s bash or zsh; calls from other shells and programs appear under All Activity.",
            ],
            asOf: "v21.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Lenslet",
    description:
      "内置模拟 AWS 账户的桌面应用：在它的终端里运行代码，就能看到每次调用、AWS 因此做了什么，以及所需的 IAM 策略。",
    eyebrow: "窗口里的本地 AWS 账户",
    headline: "看清每条命令在 AWS 里引发了什么",
    lead: "打开它，就有一个空的 AWS 账户，和一个已经指向它的终端。在终端里运行的每条命令，都能看到它的调用、AWS 因此做了什么，以及它需要的 IAM 策略。",
    summary: "窗口里的本地 AWS 账户：看清每条命令的调用，以及 AWS 因此做了什么。",
    primaryCta: { label: "下载", href: "https://github.com/hxddh/lenslet/releases/latest" },
    secondaryCta: { label: "查看源码", href: "https://github.com/hxddh/lenslet" },
    privacy: {
      network: "onRequest",
      networkNote: "AWS 账户在应用内部模拟；只有你在它的终端里运行的命令会连到别处，终端里也不带你真实的 AWS 凭证。",
      stays:
        "账户随改动存成文件，每个项目文件夹一份，只有你能读；下次启动时会问你是否打开，从不自动打开。IAM 策略和会话导出只存到你选的位置。",
    },
    releaseHighlights: {
      version: "v21.0.0",
      items: [
        "现在支持 API Gateway（REST v1 与 HTTP/WebSocket v2）和 SES（v1 与 v2）。本机 API 请求会和它背后的 Lambda、DynamoDB 调用出现在同一调用树里；已验证身份能看到自己发出的邮件。",
        "报错的 Lambda 调用（含通知触发的函数）现在会标为失败并显示错误和日志；权限拒绝会说明具体是哪条策略拦下的。",
        "“回到这次运行之前”现在会追踪模拟器生成的各类 ID（KMS、SNS、事件源映射、Step Functions）；“再运行一次”会对比上次，列出已修好、新增和仍失败的调用。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Lenslet",
      frame: "wide",
      image: {
        src: "/assets/lenslet-app-en.webp",
        alt: "运行 python upload.py 之后的 Lenslet：这次运行成功，共 4 次调用，其中 2 次由 AWS 发起；调用树里是 S3 PutObject、它触发的 Lambda Invoke，以及那个函数的 DynamoDB PutItem（已选中），检查器写明这次调用由 AWS 发起；下方是终端。",
        width: 1260,
        height: 780,
      },
      caption: "一次 S3 上传、它触发的 Lambda，以及该函数写入 DynamoDB；界面为英文。",
      asOf: "v16.0.0",
    },
    commands: {
      title: "开始使用",
      sub: "从最新发布里下载对应系统的版本；Linux 上需要 GTK 4.14 或更新。Lenslet 的终端里已经设好指向它的 AWS 地址、区域和占位密钥；别的 shell 要用，可以通过“文件 → 复制环境变量”拷过去。",
      items: [
        {
          comment: "在 Lenslet 的终端里建一个队列",
          command: "aws sqs create-queue --queue-name orders",
        },
        {
          comment: "或者运行任何用到 AWS SDK 的程序",
          command: "pytest",
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "从一条命令到 AWS 做了什么",
        items: [
          {
            title: "每条命令都是一次运行",
            body: "终端里的每条命令都能看到它怎么结束、发了哪些调用、第一个失败及原因、改了什么，以及需要的 IAM 策略。",
          },
          {
            title: "AWS 因此做了什么",
            body: "投递、触发器和你的函数自己发出的调用，都挂在引发它们的那次调用下面。在 AWS 上，这要把 CloudTrail、X-Ray 和 CloudWatch 合起来看。",
          },
          {
            title: "改好再跑一次",
            body: "被拒时标出拦下策略并一键补权；“回到之前”把账户与生成的 ID 一并回滚；“再跑一次”列出已修好与新增失败。",
          },
          {
            title: "二十个服务，随时打开",
            body: "覆盖存储桶、表、队列、Lambda、API Gateway 与 SES 等二十个服务；未实现的调用会标为“未模拟”。",
          },
          {
            title: "每次调用的全貌",
            body: "请求和响应、客户端和它的重试次数、请求 ID；任何一次调用都能复制成 AWS CLI 命令、curl 或 boto3 代码。",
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
            title: "这是真的 AWS 账户吗？",
            body: "不是。它是在 Lenslet 内部运行的 AWS Emulator，账户 `000000000000`。请求签名不做校验，任何凭证都能用。",
            steps: [
              "默认区域是 `us-east-1`，代码调用别的区域时会自动跟上。",
              "账户随改动存在磁盘上。新建空账户会丢掉它，除非先用 File → Save Account 存下来。",
            ],
            asOf: "v21.0.0",
          },
          {
            title: "有哪些 AWS 服务？",
            body: "共二十个，见下。模拟器不支持的调用会标成“未模拟”，免得把模拟器的空缺当成你代码的问题。",
            steps: [
              "存储与数据流：S3、DynamoDB 和 DynamoDB Streams、Kinesis、Firehose。",
              "消息与事件：SQS、SNS、EventBridge、SES、Step Functions。",
              "代码与 API：Lambda、API Gateway。",
              "身份与密钥：IAM、STS、KMS、Cognito 用户池、Secrets Manager、SSM Parameter Store。",
              "监控：CloudWatch 指标与告警、CloudWatch Logs。",
            ],
            asOf: "v21.0.0",
          },
          {
            title: "代码要改吗？",
            body: "只要 SDK 会读环境变量里的 AWS 端点地址，就不用改。boto3、JavaScript、Go、Rust、Java 和 .NET 的 AWS SDK，以及 AWS CLI v2 都会读。",
            steps: [
              "AWS CLI v1 不管端点怎么设，SQS 命令都发往 AWS；终端里的占位密钥让这些请求碰不到你的账户。",
              "运行来自终端里的 bash 或 zsh；其他 shell 和程序的调用归在“全部活动”下。",
            ],
            asOf: "v21.0.0",
          },
        ],
      },
    ],
  },
});
