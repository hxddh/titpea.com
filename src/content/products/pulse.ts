import { defineProduct } from "../schema";

export default defineProduct({
  slug: "pulse",
  line: "agents",
  type: "mac",
  platforms: [{ id: "macos", min: "26" }],
  license: "MIT",
  firstOpen: { macos: "eachRelease" },
  repo: "hxddh/Pulse",
  icon: "/assets/icons/pulse.webp",
  og: "/assets/og-pulse.png",
  schema: {
    category: "DeveloperApplication",
  },
  sectionIndex: false,
  en: {
    title: "Pulse",
    description:
      "A macOS menu-bar lamp for nine coding agents: see which conversation is blocked, and allow or deny Claude Code and OpenCode prompts in place.",
    eyebrow: "Menu-bar lamp for coding agents",
    headline: "See which agent needs you, and answer in place.",
    lead: "One row per live conversation across nine coding agents, with in-place approval for Claude Code and OpenCode.",
    summary: "A menu-bar lamp for nine coding agents, with in-place approval for Claude Code and OpenCode.",
    primaryCta: {
      label: "Download",
      href: "https://github.com/hxddh/Pulse/releases/latest",
    },
    secondaryCta: {
      label: "View source",
      href: "https://github.com/hxddh/Pulse",
    },
    privacy: {
      network: "none",
      networkNote:
        "No network connection: hooks talk to Pulse over a local 0600 Unix socket; no update check, no telemetry.",
      stays: "The event log, snapshot and settings stay on this Mac, readable only by you.",
    },
    releaseHighlights: {
      version: "v42.0.0",
      written: "2026-12-15",
      items: [
        "One row per live conversation: ended sessions and `/clear` resets leave at once, one-shot script runs (`claude -p`, `droid exec`) stay out, and Droid Task subagents fold into the calling row.",
        "Clicking Allow or Deny now drops a row out of red the moment the agent receives the reply, instead of staying red while a long command runs; undelivered replies never pretend they succeeded.",
        "Follows the v41 rebuild: in-place approval with destructive-command guardrails for Claude Code and OpenCode, three new agents (Google Antigravity, Qwen Code, Factory Droid — nine total), and a Liquid Glass tray.",
      ],
    },
    visual: {
      kind: "menuBar",
      label: "Pulse",
      menubarLabel: "Illustrative tray · 9 agents",
      glanceTitle: "1 · 4m",
      headerStatus: "1 needs you · 1 running · 1 done",
      sections: [
        {
          rows: [
            {
              title: "Add a package · Claude",
              meta: "Bash: npm install",
              state: "waiting",
              chip: "4m",
              actions: ["Allow ↩", "Deny ⌫", "Terminal ⌘↩"],
            },
            {
              title: "Fix the flaky test · OpenCode",
              meta: "Bash · swift test · 2m ago",
              state: "running",
              chip: "14m",
            },
            {
              title: "Review failing CI · Codex",
              state: "recent",
              chip: "At prompt · 3m ago",
            },
            {
              title: "Terminal session · no events yet",
              state: "process",
            },
          ],
        },
      ],
      footnotes: ["local 0600 Unix socket", "↩ allow · ⌫ deny · ⌘↩ jump to pane"],
      lampSentence: "Red: Claude Code is waiting for permission.",
      scenes: [
        {
          lamp: "running",
          headerStatus: "2 running · 1 done",
          lampSentence: "Green: agents are working and nothing needs you.",
          rows: [
            { title: "Add a package · Claude", meta: "Read · package.json · now", state: "running", chip: "1m" },
            {
              title: "Fix the flaky test · OpenCode",
              meta: "Bash · swift test · 2m ago",
              state: "running",
              chip: "14m",
            },
            { title: "Review failing CI · Codex", state: "recent", chip: "At prompt · 3m ago" },
            { title: "Terminal session · no events yet", state: "process" },
          ],
        },
        {
          lamp: "waiting",
          glanceTitle: "1 · 4m",
          headerStatus: "1 needs you · 1 running · 1 done",
          lampSentence: "Red: Claude Code is waiting for permission.",
          rows: [
            {
              title: "Add a package · Claude",
              meta: "Bash: npm install",
              state: "waiting",
              chip: "4m",
              actions: ["Allow ↩", "Deny ⌫", "Terminal ⌘↩"],
            },
            {
              title: "Fix the flaky test · OpenCode",
              meta: "Bash · swift test · 2m ago",
              state: "running",
              chip: "14m",
            },
            { title: "Review failing CI · Codex", state: "recent", chip: "At prompt · 3m ago" },
            { title: "Terminal session · no events yet", state: "process" },
          ],
        },
        {
          lamp: "waiting",
          glanceTitle: "1",
          headerStatus: "1 needs you · 1 running · 1 done",
          lampSentence: "Red border: destructive command — Return disabled.",
          rows: [
            {
              title: "Clean build dir · Claude",
              meta: "Bash: rm -rf ./dist /tmp/cache",
              state: "waiting",
              chip: "now",
              danger: "Destructive command — Return disabled",
              actions: ["Allow", "Deny ⌫", "Terminal ⌘↩"],
            },
            {
              title: "Fix the flaky test · OpenCode",
              meta: "Bash · swift test · 2m ago",
              state: "running",
              chip: "14m",
            },
            { title: "Review failing CI · Codex", state: "recent", chip: "At prompt · 3m ago" },
            { title: "Terminal session · no events yet", state: "process" },
          ],
        },
        {
          lamp: "running",
          headerStatus: "2 running · 1 done",
          lampSentence: "Green: reply delivered, row left red at once.",
          rows: [
            { title: "Add a package · Claude", meta: "Bash · npm install · now", state: "running", chip: "5m" },
            {
              title: "Fix the flaky test · OpenCode",
              meta: "Bash · swift test · 2m ago",
              state: "running",
              chip: "14m",
            },
            { title: "Review failing CI · Codex", state: "recent", chip: "At prompt · 3m ago" },
            { title: "Terminal session · no events yet", state: "process" },
          ],
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "One row per live conversation",
        items: [
          {
            title: "Answer Claude and OpenCode in place",
            body: "Allow (`↩`) or deny (`⌫`) over a local `0600` Unix socket, with up to 4,096 command characters shown and secrets redacted. Switch to the terminal and Pulse yields.",
          },
          {
            title: "Guardrails against blind approval",
            body: "Fifteen rules catch raw `rm -rf`, `git push --force`, `sudo` and `curl | sh`: red border, `↩` disabled, no banner Allow. Write, Edit and MCP stay in the tray.",
          },
          {
            title: "Nine agents, honest about limits",
            body: "Six turn red: Claude Code, OpenCode, Copilot CLI, Pi, Qwen Code and Droid. Codex, Cursor and Antigravity have no wait hook, so Pulse never fakes a red lamp.",
          },
          {
            title: "Jump straight to the pane",
            body: "Press `⌘↩` to focus the exact pane in tmux, Zellij, WezTerm, kitty, iTerm2, Terminal, Ghostty 1.4+ or Warp; editor terminals like VS Code and Cursor open the project window.",
          },
          {
            title: "One flat tray, no clutter",
            body: "Ended sessions, `/clear` resets and one-shot `claude -p` runs stay out of the list. No detail sub-views, no auto-approval rules, and no token or cost counters—just four core settings.",
          },
        ],
      },
      {
        kind: "fit",
        id: "fit",
        nav: "Where it fits",
        label: "When to reach for Pulse",
        sub: "Pulse watches which coding agent needs your approval—it never reads your plans or runs scheduled research.",
        columns: ["Job", "Pulse", "Reach for instead"],
        rows: [
          {
            scenario: "Know which parallel agent is blocked on a prompt",
            fit: "One quiet menu-bar lamp across nine agents, with Allow/Deny/Jump shortcuts and destructive-command guards.",
            alternative: "To read the Markdown plan or notes an agent just rewrote, open",
            link: { label: "Readout", href: "/readout/" },
          },
          {
            scenario: "Run scheduled web research or hourly HN briefings",
            fit: "Stays passive in the menu bar and only surfaces live interactive sessions.",
            alternative: "For hourly Hacker News briefings and MCP field reports, use",
            link: { label: "pressrun", href: "/pressrun/" },
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "FAQ",
        items: [
          {
            title: "What does installing the hooks change?",
            body: "Connect from the setup card on first open, or in Settings → Agents. Pulse writes only each vendor’s documented hook or plugin path, and never touches the rest of a shared file.",
            steps: [
              "Claude Code (`PermissionRequest`) and OpenCode (`pulse.js`) can return Allow or Deny when you click; if you are already in the terminal or time out, they fall back silently to the native prompt.",
              "Copilot CLI, Google Antigravity and Factory Droid have only synchronous hooks; Pulse’s launcher discards their stdout and exits 0 so it never makes a decision for them.",
              "Removing hooks restores each file byte for byte, or strips only Pulse’s entries if you edited the file afterwards.",
            ],
            asOf: "v42.0.0",
          },
          {
            title: "Why is an agent not turning red?",
            body: "Open Settings → Agents, where each of the nine agents has a status row showing whether it reports waiting and the last event Pulse heard.",
            steps: [
              "Codex, Cursor and Google Antigravity do not report permission waits; their rows show running and at prompt only.",
              "If a hook row says “needs update” (for example, an older async Claude `PermissionRequest`), click Update so in-place approval works.",
              "For Droid, events defined in `~/.factory/hooks.json` override `~/.factory/settings.json` and will silence Pulse’s entry.",
            ],
            asOf: "v42.0.0",
          },
          {
            title: "How do I remove Pulse?",
            body: "Remove the hooks first, then quit Pulse and delete the app and its local folder.",
            steps: [
              "In Settings → Agents, open the `⋯` menu and choose Remove all.",
              "Right-click the menu-bar icon and choose Quit Pulse.",
              "Drag `Pulse.app` to the Trash and delete `~/Library/Application Support/Pulse`.",
              "If Open at login was enabled, remove Pulse in System Settings → General → Login Items.",
            ],
            asOf: "v42.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Pulse",
    description:
      "支持九个编码 Agent 的 macOS 菜单栏状态灯：每个活跃对话占一行，Claude Code 与 OpenCode 支持在托盘原地放行或拒绝。",
    eyebrow: "编码 Agent 菜单栏状态灯",
    headline: "看清哪个 Agent 在等你，原地放行或拒绝",
    lead: "九个编码 Agent，每个活跃对话占一行，Claude Code 与 OpenCode 可在托盘原地审批。",
    summary: "九个编码 Agent 的菜单栏状态灯，Claude Code 与 OpenCode 支持原地审批。",
    primaryCta: {
      label: "下载",
      href: "https://github.com/hxddh/Pulse/releases/latest",
    },
    secondaryCta: {
      label: "查看源码",
      href: "https://github.com/hxddh/Pulse",
    },
    privacy: {
      network: "none",
      networkNote: "不连网络：hook 只走本机 0600 Unix Socket 与 Pulse 通信；不检查更新，没有遥测。",
      stays: "事件日志、快照和设置都只留在这台 Mac 上，只有你能读。",
    },
    releaseHighlights: {
      version: "v42.0.0",
      items: [
        "一个活跃对话一行：会话结束或 `/clear` 后立刻离开托盘，脚本里的 `claude -p` / `droid exec` 不再占位，Droid 子代理并入调用它的那一行。",
        "在托盘点允许或拒绝后，Agent 收到答复的瞬间灯就离开红色，不再等长命令跑完；未能送达的答复不会假装成功。",
        "承接 v41 重构：Claude Code 与 OpenCode 支持带高危护栏的原地审批，托盘适配 Liquid Glass。另新增 Google Antigravity、Qwen Code 与 Factory Droid，共支持九个 Agent。",
      ],
    },
    visual: {
      kind: "menuBar",
      label: "Pulse",
      menubarLabel: "托盘示意 · 九个 Agent",
      glanceTitle: "1·4分钟",
      headerStatus: "1 需要你 · 1 运行中 · 1 好了",
      sections: [
        {
          rows: [
            {
              title: "添加依赖 · Claude",
              meta: "Bash: npm install",
              state: "waiting",
              chip: "4分钟",
              actions: ["允许 ↩", "拒绝 ⌫", "终端 ⌘↩"],
            },
            {
              title: "修好不稳定的测试 · OpenCode",
              meta: "Bash · swift test · 2分钟前",
              state: "running",
              chip: "14分钟",
            },
            {
              title: "查看失败的 CI · Codex",
              state: "recent",
              chip: "停在提示符 · 3分钟前",
            },
            {
              title: "终端会话 · 尚未收到事件",
              state: "process",
            },
          ],
        },
      ],
      footnotes: ["本机 0600 Unix Socket", "↩ 允许 · ⌫ 拒绝 · ⌘↩ 直达窗格"],
      lampSentence: "红：Claude Code 正在等待授权。",
      scenes: [
        {
          lamp: "running",
          headerStatus: "2 运行中 · 1 好了",
          lampSentence: "绿：Agent 正在工作，没有需要你处理的请求。",
          rows: [
            { title: "添加依赖 · Claude", meta: "Read · package.json · 刚刚", state: "running", chip: "1分钟" },
            {
              title: "修好不稳定的测试 · OpenCode",
              meta: "Bash · swift test · 2分钟前",
              state: "running",
              chip: "14分钟",
            },
            { title: "查看失败的 CI · Codex", state: "recent", chip: "停在提示符 · 3分钟前" },
            { title: "终端会话 · 尚未收到事件", state: "process" },
          ],
        },
        {
          lamp: "waiting",
          glanceTitle: "1·4分钟",
          headerStatus: "1 需要你 · 1 运行中 · 1 好了",
          lampSentence: "红：Claude Code 正在等待授权。",
          rows: [
            {
              title: "添加依赖 · Claude",
              meta: "Bash: npm install",
              state: "waiting",
              chip: "4分钟",
              actions: ["允许 ↩", "拒绝 ⌫", "终端 ⌘↩"],
            },
            {
              title: "修好不稳定的测试 · OpenCode",
              meta: "Bash · swift test · 2分钟前",
              state: "running",
              chip: "14分钟",
            },
            { title: "查看失败的 CI · Codex", state: "recent", chip: "停在提示符 · 3分钟前" },
            { title: "终端会话 · 尚未收到事件", state: "process" },
          ],
        },
        {
          lamp: "waiting",
          glanceTitle: "1",
          headerStatus: "1 需要你 · 1 运行中 · 1 好了",
          lampSentence: "红框警示：高危命令已禁用回车键。",
          rows: [
            {
              title: "清理构建目录 · Claude",
              meta: "Bash: rm -rf ./dist /tmp/cache",
              state: "waiting",
              chip: "刚刚",
              danger: "高危命令 — 已禁用回车键",
              actions: ["允许", "拒绝 ⌫", "终端 ⌘↩"],
            },
            {
              title: "修好不稳定的测试 · OpenCode",
              meta: "Bash · swift test · 2分钟前",
              state: "running",
              chip: "14分钟",
            },
            { title: "查看失败的 CI · Codex", state: "recent", chip: "停在提示符 · 3分钟前" },
            { title: "终端会话 · 尚未收到事件", state: "process" },
          ],
        },
        {
          lamp: "running",
          headerStatus: "2 运行中 · 1 好了",
          lampSentence: "绿：答复已送达，红灯立刻熄灭。",
          rows: [
            { title: "添加依赖 · Claude", meta: "Bash · npm install · 刚刚", state: "running", chip: "5分钟" },
            {
              title: "修好不稳定的测试 · OpenCode",
              meta: "Bash · swift test · 2分钟前",
              state: "running",
              chip: "14分钟",
            },
            { title: "查看失败的 CI · Codex", state: "recent", chip: "停在提示符 · 3分钟前" },
            { title: "终端会话 · 尚未收到事件", state: "process" },
          ],
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "每个活跃对话占一行",
        items: [
          {
            title: "Claude 与 OpenCode 原地审批",
            body: "走本机 `0600` Unix Socket 直接点允许（`↩`）或拒绝（`⌫`），展开最多 4,096 字符完整命令原文并自动打码密钥。切回终端时 Pulse 立刻让路。",
          },
          {
            title: "堵住对着摘要盲批的坑",
            body: "15 条规则检查原文里的 `rm -rf`、`git push --force`、`sudo` 等高危命令：标红框、禁回车，也不许在横幅放行。写文件和 MCP 同样留在托盘审阅。",
          },
          {
            title: "九个 Agent，不伪造红灯",
            body: "Claude Code、OpenCode、Copilot CLI、Pi、Qwen Code 与 Factory Droid 会亮红灯；Codex、Cursor 和 Google Antigravity 没有非拦截等待事件，只如实显示运行中与停在提示符。",
          },
          {
            title: "直达那个分屏或窗格",
            body: "按 `⌘↩` 可切到 tmux、Zellij、WezTerm、kitty、iTerm2、Terminal、Ghostty 1.4+ 与 Warp 对应的窗格；VS Code 和 Cursor 等编辑器会打开项目窗口。",
          },
          {
            title: "平铺到底，绝不堆功能",
            body: "已结束会话、`/clear` 重置和脚本里的 `claude -p` 不留残影。没有二级详情页、没有自动审批规则，也不显示 token 和费用，设置只保留四项。",
          },
        ],
      },
      {
        kind: "fit",
        id: "fit",
        nav: "适用边界",
        label: "什么时候该用 Pulse",
        sub: "Pulse 只负责盯住哪个编码 Agent 在等你批准，不替你读长文档，也不跑定时任务。",
        columns: ["任务场景", "Pulse", "更适合的工具"],
        rows: [
          {
            scenario: "并行开多个会话时，一眼看出谁卡在审批",
            fit: "一盏菜单栏状态灯覆盖九款 Agent，支持键盘批准、拒绝、跳回窗格与危险命令拦截。",
            alternative: "要紧跟 Agent 刚写好的 Markdown 方案和改动，请打开",
            link: { label: "Readout", href: "/zh/readout/" },
          },
          {
            scenario: "定时追踪网页调研或每小时生成 HN 晨报",
            fit: "只静默监视正在运行的交互式终端会话。",
            alternative: "要每小时刷新 Hacker News 晨报并提供 MCP 报告，请用",
            link: { label: "pressrun", href: "/zh/pressrun/" },
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "安装 hook 会改动什么？",
            body: "首次打开在设置卡里一键连接，或在“设置 → Agent”管理。Pulse 只写入厂商官方文档约定的 hook 或插件位置，不动共享文件里的其余字节。",
            steps: [
              "Claude Code（`PermissionRequest`）与 OpenCode（`pulse.js`）只在你亲自点击时返回允许或拒绝；切回终端或超时会自动退回原生提示。",
              "Copilot CLI、Google Antigravity 与 Factory Droid 只有同步 hook，启动器会丢弃全部输出并以 0 退出，绝不替你做决定。",
              "移除时逐字节还原原文件；若你之后改过文件，只删除 Pulse 自己的条目。",
            ],
            asOf: "v42.0.0",
          },
          {
            title: "Agent 为什么没亮红灯？",
            body: "打开“设置 → Agent”，九个 Agent 各占一行，写明它会不会报告等待以及最近一次听到的事件。",
            steps: [
              "Codex、Cursor 和 Google Antigravity 不报告权限等待，只会显示运行中或停在提示符。",
              "若某行提示“需要更新”（例如旧版异步 Claude `PermissionRequest`），点一次更新即可启用原地审批。",
              "Factory Droid 若在 `~/.factory/hooks.json` 定义了同名事件，会覆盖 `~/.factory/settings.json` 里 Pulse 的那一条。",
            ],
            asOf: "v42.0.0",
          },
          {
            title: "怎样卸载 Pulse？",
            body: "先移除所有 hook，再退出应用并删掉应用和本机数据目录。",
            steps: [
              "在“设置 → Agent”右侧 `⋯` 菜单里选“全部移除”。",
              "右键菜单栏图标，选“退出 Pulse”。",
              "把 `Pulse.app` 拖进废纸篓，再删除 `~/Library/Application Support/Pulse`。",
              "开过“开机启动”的话，再到“系统设置 → 通用 → 登录项”里移除 Pulse。",
            ],
            asOf: "v42.0.0",
          },
        ],
      },
    ],
  },
});
