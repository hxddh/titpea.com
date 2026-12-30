import { defineProduct } from "../schema";

export default defineProduct({
  slug: "httpmon",
  line: "storage",
  type: "cli",
  platforms: [{ id: "macos" }, { id: "windows" }, { id: "linux" }],
  license: "MIT",
  repo: "hxddh/https-traffic-inspector",
  icon: "/assets/icons/httpmon.webp",
  agentAccess: [{ kind: "mcp", command: "httpmon mcp" }],
  og: "/assets/og-httpmon.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: true,
  en: {
    title: "httpmon",
    description:
      "A terminal inspector for the HTTP and HTTPS traffic of a command, kept in sessions to query, diff and replay.",
    eyebrow: "HTTP traffic CLI",
    headline: "See what a command sends and gets back over HTTP.",
    lead: "Put httpmon in front of a command like curl to see its HTTP traffic; keep it in a session to query, diff or replay.",
    summary: "Records a command’s HTTP traffic, to search and replay.",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/hxddh/https-traffic-inspector",
    },
    secondaryCta: {
      label: "Usage",
      href: "https://github.com/hxddh/https-traffic-inspector#usage",
    },
    privacy: {
      network: "onRequest",
      networkNote:
        "Relays only the traffic you route through it, and replays only when you ask; no update check, no telemetry.",
      stays:
        "Traffic shows in your terminal and is saved only to a session you start; a run’s temporary CA key never touches disk.",
    },
    releaseHighlights: {
      version: "v5.3.0",
      written: "2026-12-29",
      items: [
        "A download the server cuts short now fails for the command too. Before, `curl` could report success on half a file.",
        "Model calls are spelled out: tool calls with their arguments, reasoning, tokens and speed, for OpenAI, Anthropic, Gemini and Ollama formats.",
        "`--diagnose` groups requests by endpoint. Two places where a credential could be recorded unmasked are closed.",
      ],
    },
    commands: {
      title: "Get started",
      sub: "`go install` needs Go 1.26+. On Windows, use `install.ps1` or a binary from GitHub Releases.",
      items: [
        {
          comment: "Install (Linux, macOS)",
          command:
            "curl -fsSL https://github.com/hxddh/https-traffic-inspector/releases/latest/download/install.sh | sh",
          install: { on: ["linux", "macos"] },
        },
        {
          comment: "Or install with Go",
          command: "go install github.com/hxddh/https-traffic-inspector/v5/cmd/httpmon@latest",
          install: {},
        },
        {
          comment: "Wrap a command and watch its traffic",
          command: "httpmon curl https://api.github.com/users/octocat",
        },
      ],
    },
    visual: {
      kind: "httpTerminal",
      label: "httpmon",
      kicker: "Captured output",
      requestLabel: "REQUEST #1",
      requestMeta: "Host: proxy.golang.org · Accept: */* · User-Agent: curl/8.7.1",
      responseLabel: "RESPONSE #1",
      response: "HTTP/2.0 200 OK (1.144s)",
      responseMeta: "Content-Type: text/plain; charset=UTF-8 · Content-Length: 91",
      body: "v1.3.0 v1.0.2 v1.0.0 v1.1.1 v1.4.1 …",
      footnotes: ["local HTTPS inspection", "original response stream stays with the command"],
      command: "httpmon curl -sS https://proxy.golang.org/github.com/hxddh/https-traffic-inspector/@v/list",
      method: "GET",
      url: "https://proxy.golang.org:443/github.com/hxddh/https-traffic-inspector/@v/list",
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "Features",
        label: "Record, compare and replay",
        items: [
          {
            title: "HTTP/2, gRPC, WebSocket",
            body: "gRPC messages are decoded without a schema; every WebSocket message shows as it passes.",
          },
          {
            title: "Sessions to query",
            body: "`--session` keeps every exchange: `query` searches it, `diff` compares runs and `replay` sends it again.",
          },
          {
            title: "Mocks and faults",
            body: "Answer, delay, reset or redirect matching requests to test failure paths without touching the server.",
          },
          {
            title: "Standing proxy",
            body: "`httpmon proxy` watches browsers, phones, containers and services that httpmon did not start.",
          },
          {
            title: "Output for agents",
            body: "Outside a terminal each exchange is one line, and `httpmon mcp` lets a coding agent read your sessions.",
          },
          {
            title: "Model calls, spelled out",
            body: "For OpenAI, Anthropic, Gemini and Ollama formats it puts the streamed answer together, with its tool calls, tokens and speed.",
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
            title: "Which commands can it wrap?",
            body: "Any proxy-aware command, such as curl, aws, Python, Node, Java, git, cargo or Deno.",
            steps: [
              "Only that child process gets the proxy address and CA; your system settings stay as they are.",
              "Go programs skip the proxy for loopback targets.",
              "A JVM already running before httpmon started, such as a Gradle daemon, is not configured.",
            ],
            asOf: "v5.1.0",
          },
          {
            title: "Does it still check certificates?",
            body: "Yes. httpmon opens the TLS connection and checks each server’s real certificate for the command.",
            steps: [
              "If a certificate fails, the command gets a `502`, and httpmon keeps the certificate’s chain, names and dates for you to read.",
              "`--insecure-upstream` turns the check off. Use it only against hosts you control.",
            ],
            asOf: "v5.1.0",
          },
          {
            title: "Does it diagnose storage errors?",
            body: "No. httpmon shows the traffic and leaves the judgment to you. To diagnose S3-compatible storage errors in Pi, the open-source terminal coding agent, use StorageOps, which captures traces through httpmon.",
            steps: [
              "To read a program’s S3 requests as operations, see their cost and try it under faults, use sonde.",
              "To profile Apache OpenDAL operators and A/B-test layer changes, use oprobe.",
            ],
            link: {
              label: "Open StorageOps",
              href: "/storageops/",
            },
            asOf: "v5.1.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "httpmon",
    description: "在终端查看一条命令的 HTTP/HTTPS 请求与响应，存进会话后可以查询、对比和重放。",
    eyebrow: "HTTP 流量命令行工具",
    headline: "看清一条命令收发的 HTTP 流量",
    lead: "把 httpmon 放在 curl 这类命令前面，就能看到它的 HTTP 流量；存进会话，之后还能查询、对比或重放。",
    summary: "记录一条命令的 HTTP 流量，可查询、对比和重放。",
    primaryCta: {
      label: "查看 GitHub",
      href: "https://github.com/hxddh/https-traffic-inspector",
    },
    secondaryCta: {
      label: "使用方法",
      href: "https://github.com/hxddh/https-traffic-inspector#usage",
    },
    privacy: {
      network: "onRequest",
      networkNote: "只转发你让它经手的流量，只在你要求时重放；不检查更新，没有遥测。",
      stays: "流量显示在终端，只有你开了会话才保存；每次运行的临时 CA 私钥从不写入磁盘。",
    },
    releaseHighlights: {
      version: "v5.3.0",
      items: [
        "服务器中途断开的下载，现在命令这边也会失败。以前 `curl` 可能只拿到半个文件，却报告成功。",
        "大模型的调用列得更清楚：调了什么工具、传了什么参数、推理过程、token 数和速度，支持 OpenAI、Anthropic、Gemini 和 Ollama 的格式。",
        "`--diagnose` 按接口汇总请求。另修好两处可能把凭据原样记下的地方。",
      ],
    },
    commands: {
      title: "开始使用",
      sub: "`go install` 需要 Go 1.26+。Windows 用 `install.ps1`，或从 GitHub Releases 下载二进制文件。",
      items: [
        {
          comment: "安装（Linux、macOS）",
          command:
            "curl -fsSL https://github.com/hxddh/https-traffic-inspector/releases/latest/download/install.sh | sh",
          install: { on: ["linux", "macos"] },
        },
        {
          comment: "或用 Go 安装",
          command: "go install github.com/hxddh/https-traffic-inspector/v5/cmd/httpmon@latest",
          install: {},
        },
        {
          comment: "包住一条命令，看它的流量",
          command: "httpmon curl https://api.github.com/users/octocat",
        },
      ],
    },
    visual: {
      kind: "httpTerminal",
      label: "httpmon",
      kicker: "实际输出",
      requestLabel: "REQUEST #1",
      requestMeta: "Host: proxy.golang.org · Accept: */* · User-Agent: curl/8.7.1",
      responseLabel: "RESPONSE #1",
      response: "HTTP/2.0 200 OK (1.144s)",
      responseMeta: "Content-Type: text/plain; charset=UTF-8 · Content-Length: 91",
      body: "v1.3.0 v1.0.2 v1.0.0 v1.1.1 v1.4.1 …",
      footnotes: ["HTTPS 只在本地解密查看", "原始响应流继续交给命令"],
      command: "httpmon curl -sS https://proxy.golang.org/github.com/hxddh/https-traffic-inspector/@v/list",
      method: "GET",
      url: "https://proxy.golang.org:443/github.com/hxddh/https-traffic-inspector/@v/list",
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        nav: "功能",
        label: "记录、对比和重放",
        items: [
          {
            title: "HTTP/2、gRPC、WebSocket",
            body: "gRPC 消息无需 schema 就能解码；WebSocket 的每条消息经过时都会显示。",
          },
          {
            title: "可查询的会话",
            body: "`--session` 把每次请求和响应存下来：`query` 查找，`diff` 对比两次运行，`replay` 重新发送。",
          },
          { title: "模拟与故障", body: "匹配到的请求可以直接应答、延迟、断开或改道，不碰服务器就能试失败的情况。" },
          {
            title: "常驻代理",
            body: "`httpmon proxy` 能看浏览器、手机、容器和已在运行的服务，它们不必由 httpmon 启动。",
          },
          {
            title: "给 Agent 的输出",
            body: "输出不在终端里显示时，每次请求只占一行；`httpmon mcp` 让编码 Agent 直接查会话。",
          },
          {
            title: "看懂大模型的调用",
            body: "OpenAI、Anthropic、Gemini 和 Ollama 格式的流式回答会拼成整段，并列出工具调用、token 数和速度。",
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
            title: "能包住哪些命令？",
            body: "支持代理的命令都可以，比如 curl、aws、Python、Node、Java、git、cargo 和 Deno。",
            steps: [
              "只有这个子进程拿到代理地址和 CA，系统设置保持不变。",
              "Go 程序访问本机回环地址时不走代理。",
              "httpmon 启动前就在运行的 JVM（比如 Gradle 守护进程）不会被配置。",
            ],
            asOf: "v5.1.0",
          },
          {
            title: "它还会校验证书吗？",
            body: "会。httpmon 解开 TLS 之后，替这条命令校验服务器的真实证书。",
            steps: [
              "校验失败时返回 `502`（`tls_verify`），并记下对方的证书链、域名（SAN）和有效期。",
              "`--insecure-upstream` 会关掉校验，只对你自己控制的主机用。",
            ],
            asOf: "v5.1.0",
          },
          {
            title: "它能诊断存储故障吗？",
            body: "不能。httpmon 只把流量给你看，判断由你来做。要在开源终端编码 Agent Pi 里诊断 S3 兼容存储的故障，用 StorageOps，它会经 httpmon 抓取流量。",
            steps: [
              "想把程序对 S3 的请求读成一个个操作、看费用、试故障，用 sonde。",
              "想剖析 Apache OpenDAL 的 operator，并用 A/B 测试证明改动有效，用 oprobe。",
            ],
            link: {
              label: "打开 StorageOps",
              href: "/zh/storageops/",
            },
            asOf: "v5.1.0",
          },
        ],
      },
    ],
  },
});
