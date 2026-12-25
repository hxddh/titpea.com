import { defineProduct } from "../schema";

// Lenslet: a desktop app with an emulated AWS account inside it and a
// terminal pointed at it; it shows each command's calls, what AWS did because
// of them, and the IAM policy they needed. Facts: the repository's README.md
// and RELEASE_NOTES.md at lenslet-v16.0.0, plus RELEASE_NOTES.md at
// lenslet-v14.0.0 (the CLI, the lock and PR comments were removed there) and
// scripts/ and .github/workflows/release.yml for the builds. The repository
// used to be celagent; that project stopped at v4.1.0; Lenslet's tags are
// lenslet-v*. Picture: the repository's docs/lenslet.png at v22.0.0 (2x).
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
    lead: "Opens an empty local AWS account with a terminal wired to it—showing every call, every AWS follow-on action and the IAM policy required.",
    summary: "A local AWS account in a window: each command’s calls, and what AWS did because of them.",
    primaryCta: { label: "Download", href: "https://github.com/hxddh/lenslet/releases/latest" },
    secondaryCta: { label: "View source", href: "https://github.com/hxddh/lenslet" },
    privacy: {
      network: "onRequest",
      networkNote:
        "The AWS account is emulated inside the app; only commands you run in its terminal reach further, and the terminal leaves out your real AWS credentials.",
      stays:
        "Account state is saved per project folder (readable only by you) and offered on next launch; IAM and session exports go only where you choose.",
    },
    releaseHighlights: {
      version: "v25.0.0",
      written: "2026-12-25",
      items: [
        "In a `pytest` or `unittest` run, each failed test is explained by its own calls; tests with one cause share a card.",
        "A call that failed and later went through on a retry is no longer named as the reason.",
        "When every call was answered and the command still failed, it says what the last read found, such as only a first page.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Lenslet",
      image: {
        src: "/assets/lenslet-app-en.webp",
        alt: "Lenslet after python3 checkout.py: 1 of 27 calls failed, shown on a strip of time; the chain runs from an S3 PutObject through the resize function to a DynamoDB PutItem, “resize-role may not dynamodb:PutItem”, with Allow and Run Again; the calls, that call’s details and the terminal around it.",
        width: 2516,
        height: 1596,
      },
      caption: "A Lambda set off by an upload, denied its DynamoDB write.",
      asOf: "v22.0.0",
    },
    commands: {
      title: "Get started",
      sub: "Download from Releases (Linux needs GTK 4.14+). The built-in terminal pre-sets `AWS_ENDPOINT_URL` and placeholder keys; use File → Copy Environment for another shell.",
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
            body: "See each command’s outcome, calls, first failure, resource diffs and required IAM policy.",
          },
          {
            title: "What AWS did because of it",
            body: "Triggers, deliveries and Lambda calls nest under the call that started them—replacing CloudTrail, X-Ray and CloudWatch.",
          },
          {
            title: "Fix it, run it again",
            body: "Grant missing permissions in one click, Rewind account state and minted IDs, and diff failures on Run Again.",
          },
          {
            title: "Twenty AWS services, opened",
            body: "Browse buckets, tables, queues, Lambda, API Gateway, SES and KMS; unsupported calls read “not emulated”.",
          },
          {
            title: "Every call, in full",
            body: "Inspect raw payloads, retries and request IDs, or copy any call as AWS CLI, curl or boto3.",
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
            asOf: "v25.0.0",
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
            asOf: "v25.0.0",
          },
          {
            title: "Does my code need changes?",
            body: "No, if its SDK honours `AWS_ENDPOINT_URL`: boto3, the AWS SDKs for JavaScript, Go, Rust, Java and .NET, and the AWS CLI v2 do.",
            steps: [
              "The AWS CLI v1 sends SQS commands to AWS whatever the endpoint says; the terminal’s placeholder keys keep those away from your account.",
              "Runs come from the terminal’s bash, zsh or fish; calls from other shells and programs appear under All Activity.",
            ],
            asOf: "v25.0.0",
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
    lead: "自带空本地 AWS 账户与指向它的终端：每条命令都列出调用、AWS 的连锁动作和所需 IAM 策略。",
    summary: "窗口里的本地 AWS 账户：看清每条命令的调用，以及 AWS 因此做了什么。",
    primaryCta: { label: "下载", href: "https://github.com/hxddh/lenslet/releases/latest" },
    secondaryCta: { label: "查看源码", href: "https://github.com/hxddh/lenslet" },
    privacy: {
      network: "onRequest",
      networkNote: "AWS 账户在应用内部模拟；只有你在它的终端里运行的命令会连到别处，终端里也不带你真实的 AWS 凭证。",
      stays: "账户状态按项目存为仅本人可读的文件，下次启动询问是否打开；导出内容只存到你选的位置。",
    },
    releaseHighlights: {
      version: "v25.0.0",
      items: [
        "跑 `pytest` 或 `unittest` 时，每个失败的测试都按它自己的调用来解释；原因相同的归到一张卡片。",
        "先失败、重试后又成功的调用，不再被当成原因。",
        "调用都有应答而命令仍然失败时，会写明最后一次读取的情况，例如只读到第一页。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Lenslet",
      image: {
        src: "/assets/lenslet-app-en.webp",
        alt: "运行 python3 checkout.py 之后的 Lenslet（英文界面）：27 次调用里 1 次失败，标在时间条上；从 S3 PutObject 经 resize 函数到 DynamoDB PutItem。它指出 resize-role 缺少写表权限，并提供 Allow and Run Again；周围是调用列表、这次调用的详情和终端。",
        width: 2516,
        height: 1596,
      },
      caption: "一次 S3 上传触发 Lambda，函数写 DynamoDB 时缺少权限；界面为英文。",
      asOf: "v22.0.0",
    },
    commands: {
      title: "开始使用",
      sub: "从 Releases 下载（Linux 需 GTK 4.14+）。内置终端已配好本地地址与占位密钥；其他 shell 可用“文件 → 复制环境变量”。",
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
            body: "列出每条命令的结束状态、调用链、首个失败原因、资源变化与所需 IAM 策略。",
          },
          {
            title: "AWS 因此做了什么",
            body: "触发器、投递与函数后续调用直接挂在源头下——省去拼凑 CloudTrail、X-Ray 与 CloudWatch。",
          },
          {
            title: "改好再跑一次",
            body: "一键补齐缺失权限，“回到之前”回滚账户与资源 ID，“再跑一次”对比失败变化。",
          },
          {
            title: "二十个服务，随时打开",
            body: "覆盖存储桶、表、队列、Lambda、API Gateway 与 SES 等二十个服务；未实现调用标为“未模拟”。",
          },
          {
            title: "每次调用的全貌",
            body: "查看原始请求响应、重试次数与请求 ID，并可一键复制为 AWS CLI、curl 或 boto3。",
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
            asOf: "v25.0.0",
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
            asOf: "v25.0.0",
          },
          {
            title: "代码要改吗？",
            body: "只要 SDK 会读环境变量里的 AWS 端点地址，就不用改。boto3、JavaScript、Go、Rust、Java 和 .NET 的 AWS SDK，以及 AWS CLI v2 都会读。",
            steps: [
              "AWS CLI v1 不管端点怎么设，SQS 命令都发往 AWS；终端里的占位密钥让这些请求碰不到你的账户。",
              "运行来自终端里的 bash、zsh 或 fish；其他 shell 和程序的调用归在“全部活动”下。",
            ],
            asOf: "v25.0.0",
          },
        ],
      },
    ],
  },
});
