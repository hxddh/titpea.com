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
  platforms: [{ id: "macos", intel: "v27.0.0" }, { id: "linux" }],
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
    lead: "An empty local AWS account and a terminal wired to it: every call, what AWS did next, and why it failed.",
    summary: "A local AWS account that shows what each command sets off.",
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
      version: "v32.0.0",
      written: "2027-01-01",
      items: [
        "When AWS refuses a request, it says what is wrong with it: the key the table has and the one you gave, or the condition that was not met and what was there.",
        "When a search finds nothing, it says what may be why, such as `USER#1` written as `user#1`.",
        "Your mistake is no longer blamed on the emulator, and failures in Java, Ruby and PHP point to your line too.",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Lenslet",
      image: {
        src: "/assets/lenslet-tests-en.webp",
        alt: "Lenslet after pytest, with 2 of 3 tests failed. In the terminal both end in KeyError: 'Item'. Above it each has a card of its own: “resize-role may not dynamodb:PutItem”, reached from an upload through the resize function, with Allow and Run Again; and “orders has no item with id orders-1042”, though order-1042 was written. Each card names the file and line.",
        width: 2636,
        height: 1676,
      },
      caption: "Two tests end in the same KeyError, for two different reasons.",
      asOf: "v30.0.0",
    },
    showcases: [
      {
        src: "/assets/lenslet-line-en.webp",
        width: 2636,
        height: 1676,
        asOf: "v30.0.0",
        alt: "The same tests run again: “Fixed: test_photo_is_resized”, and one card left. Beside it orders.py is open with line 19 marked; the total function looks up orders-, while save writes order-.",
        title: "Down to the line of your code",
        body: "Press the line to read it beside the run. Run again, and it says which tests are fixed and which are new.",
      },
    ],
    commands: {
      title: "Get started",
      sub: "Download from Releases (Linux needs GTK 4.14+). Its terminal is already pointed at the local account, with placeholder keys; File → Copy Environment does the same for another shell.",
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
            body: "How each command ended, what it called, what failed first and what it changed. If one never ends, what it is waiting for.",
          },
          {
            title: "What AWS did because of it",
            body: "Triggers, deliveries and Lambda calls nest under the call that started them. On AWS that takes CloudTrail, X-Ray and CloudWatch.",
          },
          {
            title: "Fix it, run it again",
            body: "Allow a missing permission in one click. Run Again puts the account back as it was first, and can undo what an earlier command left.",
          },
          {
            title: "Twenty AWS services, opened",
            body: "Browse buckets, tables, queues, Lambda, API Gateway, SES and KMS; unsupported calls read “not emulated”.",
          },
          {
            title: "Every call, in full",
            body: "Read what was sent and answered, retries included, or copy any call as AWS CLI, curl or boto3.",
          },
          {
            title: "The tests you already have",
            body: "Works with `pytest`, `unittest`, Jest, Vitest, Mocha, `node:test` and `go test`. Under `vitest` and `jest --watch`, each save is a run of its own.",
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
            asOf: "v32.0.0",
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
            asOf: "v32.0.0",
          },
          {
            title: "Does my code need changes?",
            body: "No, if its SDK honours `AWS_ENDPOINT_URL`: boto3, the AWS SDKs for JavaScript, Go, Rust, Java and .NET, and the AWS CLI v2 do.",
            steps: [
              "The AWS CLI v1 sends SQS commands to AWS whatever the endpoint says; the terminal’s placeholder keys keep those away from your account.",
              "Runs come from the terminal’s bash, zsh or fish; calls from other shells and programs appear under All Activity.",
            ],
            asOf: "v32.0.0",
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
    lead: "一个空的本地 AWS 账户，加一个连着它的终端：看到每次调用、AWS 随后做了什么、为什么失败。",
    summary: "窗口里的本地 AWS 账户，看清每条命令引发了什么。",
    primaryCta: { label: "下载", href: "https://github.com/hxddh/lenslet/releases/latest" },
    secondaryCta: { label: "查看源码", href: "https://github.com/hxddh/lenslet" },
    privacy: {
      network: "onRequest",
      networkNote: "AWS 账户在应用内部模拟；只有你在它的终端里运行的命令会连到别处，终端里也不带你真实的 AWS 凭证。",
      stays: "每个项目的账户各存一个只有你能读的文件，下次启动时问你要不要打开。导出的内容只存到你选的地方。",
    },
    releaseHighlights: {
      version: "v32.0.0",
      items: [
        "请求被 AWS 拒绝时，会说清错在哪里：表的键是什么、你给的是什么，或者哪个条件没满足、当时的值是多少。",
        "查询什么都没找到时，会说可能的原因，比如写入的是 `user#1`，查的是 `USER#1`。",
        "你代码里的错不再怪到模拟器头上；Java、Ruby 和 PHP 的失败也能指到你的那一行。",
      ],
    },
    visual: {
      kind: "screenshot",
      label: "Lenslet",
      image: {
        src: "/assets/lenslet-tests-zh.webp",
        alt: "在 Lenslet 里跑完 pytest，3 个测试失败了 2 个。终端里两个都报 KeyError: 'Item'，上方却各有一张卡片。一个是 resize-role 没有写表权限，从一次上传经 resize 函数追到这里，附“允许并重新运行”。另一个是 orders 表里没有 orders-1042，写进去的是 order-1042。两张卡片都标出文件和行号。",
        width: 2636,
        height: 1676,
      },
      caption: "两个测试报同一句 KeyError，原因却不一样。",
      asOf: "v30.0.0",
    },
    showcases: [
      {
        src: "/assets/lenslet-line-zh.webp",
        width: 2636,
        height: 1676,
        asOf: "v30.0.0",
        alt: "再跑一次同样的测试，标着“已修好：test_photo_is_resized”，只剩一张卡片。旁边打开了 orders.py，标出第 19 行；total 函数查的是 orders-，save 写入的却是 order-。",
        title: "一直指到你的那行代码",
        body: "点行号，旁边就显示那行代码。再跑一次，它会说哪些测试修好了，哪些是新坏的。",
      },
    ],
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
            body: "每条命令怎么结束、调用了什么、先在哪里失败、改了哪些资源，都记在一起。一直不结束的，会说它在等什么。",
          },
          {
            title: "AWS 因此做了什么",
            body: "触发器、投递和函数的后续调用，都挂在引发它的那次调用下面。在 AWS 上，这要同时翻 CloudTrail、X-Ray 和 CloudWatch。",
          },
          {
            title: "改好再跑一次",
            body: "缺的权限一键补上。再跑一次时，账户会先回到运行前的样子；更早的命令留下的东西，也能一并撤掉。",
          },
          {
            title: "二十个服务，随时打开",
            body: "存储桶、表、队列、函数、API 和邮件都能打开看。模拟器做不到的调用，标为“未模拟”。",
          },
          {
            title: "每次调用的全貌",
            body: "看完整的请求和响应、重试次数和请求 ID，也能复制成 AWS CLI、curl 或 boto3。",
          },
          {
            title: "就用你现有的测试",
            body: "支持 `pytest`、`unittest`、Jest、Vitest、Mocha、`node:test` 和 `go test`。`vitest` 和 `jest --watch` 每存一次盘，就是一次新的运行。",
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
              "账户随改动存在磁盘上。新建空账户会丢掉它，除非先用“文件 → 保存账户”存下来。",
            ],
            asOf: "v32.0.0",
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
            asOf: "v32.0.0",
          },
          {
            title: "代码要改吗？",
            body: "只要 SDK 会读环境变量里的 AWS 端点地址，就不用改。boto3、JavaScript、Go、Rust、Java 和 .NET 的 AWS SDK，以及 AWS CLI v2 都会读。",
            steps: [
              "AWS CLI v1 不管端点怎么设，SQS 命令都发往 AWS；终端里的占位密钥让这些请求碰不到你的账户。",
              "运行来自终端里的 bash、zsh 或 fish；其他 shell 和程序的调用归在“全部活动”下。",
            ],
            asOf: "v32.0.0",
          },
        ],
      },
    ],
  },
});
