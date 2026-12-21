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
    summary: "See what a command actually sent.",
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
      version: "v5.2.0",
      written: "2026-12-19",
      items: [
        "A failed request shows the phase it failed in (DNS, connect, TLS, send, wait or read) and the timings it got that far, so a stalled TLS handshake, a server that never answers and a refused port read differently.",
        "A body that breaks off is marked as cut, with who ended it and how many bytes arrived, where a reset download used to look like a complete `200`; `--diagnose` lists such bodies.",
        "`query --id` shows the server’s own `Server-Timing` beside httpmon’s phase timings, also for sessions recorded earlier, and a HAR export carries each exchange’s TLS state.",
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
      status: "captured",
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
            body: "`--session` keeps every exchange for `query` to search, `diff` to compare across runs and `replay` to re-send.",
          },
          {
            title: "Mocks and faults",
            body: "Answer, delay, reset or redirect matching requests to test failure paths without touching the server.",
          },
          {
            title: "Standing proxy",
            body: "`httpmon proxy` captures browsers, phones, containers and running services that httpmon does not start.",
          },
          {
            title: "Output for agents",
            body: "Off a terminal the output is compact, one line per exchange, and `httpmon mcp` serves sessions to an agent’s MCP client.",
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
            body: "Yes. Because httpmon terminates TLS, it verifies each server’s real certificate on the command’s behalf; a failure returns `502` with `tls_verify` while still recording the upstream certificate chain (`cert_sans`, validity dates and missing intermediates). `--insecure-upstream` turns that off; use it only against hosts you control.",
            asOf: "v5.1.0",
          },
          {
            title: "Does it diagnose storage errors?",
            body: "No. httpmon shows the traffic and leaves the judgment to you. To diagnose S3-compatible storage errors in Pi, the open-source terminal coding agent, use StorageOps, which captures traces through httpmon.",
            steps: [
              "To read a program’s S3 requests as operations, cost findings and fault trials, use sonde.",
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
    summary: "看这条命令实际发出的请求。",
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
      version: "v5.2.0",
      items: [
        "失败的请求会标出失败在哪个阶段（DNS、建连、TLS、发送、等待或读取），以及到那一步为止的耗时。TLS 握手卡住、服务器一直不应答和端口被拒，一眼就能分清。",
        "中途断掉的正文会标为被截断，写明是谁断开的、收到了多少字节；以前服务器中途重置的下载看起来像完整的 `200`。`--diagnose` 会单独列出这类正文。",
        "`query --id` 把服务器自己报的 `Server-Timing` 和 httpmon 的分阶段耗时并排显示，以前录下的会话也一样；导出的 HAR 带上每次交换的 TLS 状态。",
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
      status: "已捕获",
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
            body: "`--session` 保存每次交换，供 `query` 检索、`diff` 对比两次运行、`replay` 重新发送。",
          },
          { title: "模拟与故障", body: "对匹配的请求直接应答、延迟、断开或改道，不碰服务器也能测失败路径。" },
          { title: "常驻代理", body: "`httpmon proxy` 能抓浏览器、手机、容器和已在运行的服务这些不由它启动的流量。" },
          {
            title: "给 Agent 的输出",
            body: "不在终端时输出精简，每次交换一行；`httpmon mcp` 把会话提供给 Agent 的 MCP 客户端。",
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
            body: "会。httpmon 终止了 TLS，所以由它代替命令校验服务器的真实证书；校验失败返回 `502` 与 `tls_verify`，同时记下上游证书链、SAN 与有效期。`--insecure-upstream` 会关掉校验，只在自己管理的主机上用。",
            asOf: "v5.1.0",
          },
          {
            title: "它能诊断存储故障吗？",
            body: "不能。httpmon 只展示流量，判断交给你。想在开源终端编码 Agent Pi 里诊断 S3 兼容存储的故障，请用 StorageOps，它会经 httpmon 采集 trace。",
            steps: [
              "想把程序对 S3 的请求读成操作、费用发现并做故障试运行，用 sonde。",
              "想剖析 Apache OpenDAL 的 operator 并用 A/B 测试验证层改动，用 oprobe。",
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
