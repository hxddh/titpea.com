import { defineProduct } from "../schema";

export default defineProduct({
  slug: "storageops",
  line: "storage",
  type: "pi",
  platforms: [],
  license: "MIT",
  icon: "/assets/icons/storageops.webp",
  agentAccess: [{ kind: "skill", command: "storageops install" }],
  og: "/assets/og-storageops.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "StorageOps",
    description: "A Pi Coding Agent extension and skill pack for diagnosing S3-compatible object storage.",
    eyebrow: "Storage troubleshooting for Pi",
    headline: "Diagnose object storage problems without leaving Pi.",
    lead: "Troubleshoot object storage inside Pi, the open-source coding agent, using the logs and traces you bring. No cloud account is needed.",
    summary: "S3 troubleshooting in the Pi coding agent, from logs and traces you already have.",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/hxddh/storageops",
    },
    secondaryCta: {
      label: "Quick start",
      href: "https://github.com/hxddh/storageops#quick-start",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "What you give Pi goes to the model you configure; install, doctor and --version check PyPI and npm for updates.",
      stays: "Pi sessions under ~/.storageops on this machine; no object storage access keys needed.",
    },
    releaseHighlights: {
      version: "v2.0.0",
      written: "2026-12-09",
      items: [
        "Works with Pi 1.0 and later as one package; `storageops install` removes the loose files that 0.8.x left behind.",
        "Read-only diagnose mode launches Pi without `bash`, `edit` or `write`, replacing shell helpers with `run_analyzer` unless you pass your own tool flags.",
        "`search_cases` replaces `search_memory`: it searches earlier diagnoses kept as redacted case files, and every skill and `submit_diagnosis` now use one set of root-cause names.",
      ],
    },
    stack: ["Python", "Pi", "S3-compatible"],
    commands: {
      title: "Get started",
      sub: "Needs Node.js 22.19+ and Python 3.11+; `storageops install` also installs Pi Coding Agent if it is missing. Configure a model key before your first diagnosis.",
      items: [
        {
          comment: "Install the StorageOps package",
          command: "python3 -m pip install storageops -i https://pypi.org/simple",
          install: {},
        },
        {
          comment: "Install the skills and tools into Pi",
          command: "storageops install",
        },
      ],
    },
    visual: {
      kind: "skillMap",
      label: "StorageOps",
      kicker: "Pi Agent",
      title: "A Pi diagnosis uses skills, then tools",
      body: "StorageOps gives Pi a way through storage problems: a skill picks the method, then a tool removes credentials or traces one command.",
      cards: [
        {
          number: "SKILL",
          title: "16 skill packs",
          body: "Pi loads a focused method for access, protocol compatibility, performance, lifecycle, migration, consistency or another storage area.",
        },
        {
          number: "ROUTE",
          title: "detect_domain",
          body: "Ranks the likely problem areas and suggests which skill Pi should read next.",
        },
        {
          number: "SAFE",
          title: "scan_secrets",
          body: "Removes credential values before anything reaches the model.",
        },
        {
          number: "TRACE",
          title: "capture_http_trace",
          body: "Runs one bounded storage command through httpmon, which StorageOps manages, and records its HTTP traffic.",
        },
      ],
      flow: ["input: error, command, config, redacted log", "Pi: skills + tools + deterministic helpers"],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Skills and tools for Pi",
        items: [
          {
            title: "What to bring",
            body: "The exact error, a log file attached with `@`, a config excerpt or debug output.",
          },
          {
            title: "Methods for specific stacks",
            body: "Skills cover SigV4 signing, IAM, replication and Spark S3A, with scripts that parse logs and policies.",
          },
          {
            title: "Failures it covers",
            body: "AccessDenied, SignatureDoesNotMatch, SlowDown, checksum mismatches and stale reads.",
          },
          {
            title: "Past sessions, searchable",
            body: "`search_cases` searches earlier diagnoses, kept as redacted case records rather than transcripts.",
          },
          {
            title: "Leaves your storage alone",
            body: "It traces at most one command, the one you give it; any change is yours to make.",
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
            title: "Is it a second agent?",
            body: "No, Pi is still the agent. StorageOps isn’t a cloud console either.",
          },
          {
            title: "Does it need my cloud account?",
            body: "No. It does not take cloud credentials or open its own cloud session.",
          },
          {
            title: "When should I open Storage Agent?",
            body: "Choose StorageOps when you already use Pi and want help with storage problems there. Choose Storage Agent when you want a complete desktop app that reads the whole account, analyses locally, keeps a workspace between tasks and changes a bucket setting only when you approve.",
            link: {
              label: "Open Storage Agent",
              href: "/storage-agent-workbench/",
            },
          },
        ],
      },
    ],
  },
  zh: {
    title: "StorageOps",
    description: "面向 S3 兼容对象存储的 Pi Coding Agent 扩展与技能包。",
    eyebrow: "Pi 存储排障扩展",
    headline: "不离开 Pi 就能排查对象存储问题",
    lead: "在开源编码 Agent Pi 里，用你提供的日志和 trace 排查对象存储问题，不需要云账号。",
    summary: "在编码 Agent Pi 里，用你手头已有的日志和 trace 排查 S3 问题。",
    primaryCta: {
      label: "查看 GitHub",
      href: "https://github.com/hxddh/storageops",
    },
    secondaryCta: {
      label: "快速开始",
      href: "https://github.com/hxddh/storageops#quick-start",
    },
    privacy: {
      network: "onRequest",
      networkNote: "你交给 Pi 的内容发往你配置的模型；install、doctor 和 --version 会向 PyPI 与 npm 查询新版本。",
      stays: "Pi 会话留在本机 ~/.storageops 下；不需要对象存储的访问密钥。",
    },
    releaseHighlights: {
      version: "v2.0.0",
      items: [
        "作为一个扩展包支持 Pi 1.0 及以上版本；`storageops install` 会清掉 0.8.x 留下的零散文件。",
        "只读排查模式启动 Pi 时默认关闭 `bash`、`edit` 和 `write`，改用 `run_analyzer` 替代脚本调用（传入自定义工具参数时除外）。",
        "`search_cases` 取代了 `search_memory`：它检索存成脱敏案例文件的以往诊断；所有技能和 `submit_diagnosis` 现在用同一套根因名称。",
      ],
    },
    stack: ["Python", "Pi", "S3 兼容"],
    commands: {
      title: "开始使用",
      sub: "需要 Node.js 22.19+ 和 Python 3.11+；没装 Pi Coding Agent 时，`storageops install` 会一并安装。第一次排查前，先配置模型密钥。",
      items: [
        {
          comment: "安装 StorageOps 软件包",
          command: "python3 -m pip install storageops -i https://pypi.org/simple",
          install: {},
        },
        {
          comment: "把技能包和工具装进 Pi",
          command: "storageops install",
        },
      ],
    },
    visual: {
      kind: "skillMap",
      label: "StorageOps",
      kicker: "Pi Agent",
      title: "Pi 先加载技能包，再调用工具",
      body: "StorageOps 给 Pi 一条排查对象存储问题的路径：先由技能包选定方法，再由工具去掉凭据，或 trace 一条命令。",
      cards: [
        {
          number: "SKILL",
          title: "16 个技能包",
          body: "Pi 可按需加载鉴权、协议兼容、性能、生命周期、迁移、一致性等对象存储领域的排查方法。",
        },
        {
          number: "ROUTE",
          title: "detect_domain",
          body: "给可能出问题的方向排序，并提示 Pi 接下来该读哪个技能包。",
        },
        {
          number: "SAFE",
          title: "scan_secrets",
          body: "任何内容交给模型之前，先去掉其中的凭据值。",
        },
        {
          number: "TRACE",
          title: "capture_http_trace",
          body: "经由 StorageOps 管理的 httpmon 运行一条受限的存储命令，记下它的 HTTP 流量。",
        },
      ],
      flow: ["输入：报错、命令、配置、脱敏日志", "Pi：技能包、工具与确定性辅助脚本"],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "StorageOps 给 Pi 加了什么",
        items: [
          { title: "要带上的材料", body: "原始报错、用 `@` 附上的日志文件、配置片段或 debug 输出。" },
          {
            title: "针对具体技术栈的方法",
            body: "技能包涵盖 SigV4 签名、IAM、复制和 Spark S3A，附带解析日志和策略的脚本。",
          },
          {
            title: "覆盖的故障",
            body: "AccessDenied、SignatureDoesNotMatch、SlowDown、校验和不匹配，以及读到过期数据。",
          },
          { title: "以往的诊断可检索", body: "`search_cases` 检索以往的诊断；存的是脱敏后的案例记录，不是对话原文。" },
          { title: "不动你的存储", body: "它最多 trace 一条你给的命令，任何改动都由你自己来做。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        nav: "常见问题",
        label: "常见问题",
        items: [
          {
            title: "它是另一个 Agent 吗？",
            body: "不是，干活的仍然是 Pi。StorageOps 也不是云控制台。",
          },
          {
            title: "需要接入云账号吗？",
            body: "不需要。它不接收云凭据，也不会自己登录云账号。",
          },
          {
            title: "什么时候改用 Storage Agent？",
            body: "已经在用 Pi、想在里面排查对象存储问题时，选 StorageOps；想要完整的桌面应用，能读整个账户、在本地分析、跨任务保留工作区，并且只在你批准后才改存储桶设置时，选 Storage Agent。",
            link: {
              label: "打开 Storage Agent",
              href: "/zh/storage-agent-workbench/",
            },
          },
        ],
      },
    ],
  },
});
