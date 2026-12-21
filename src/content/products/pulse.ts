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
      version: "v43.0.1",
      written: "2026-12-21",
      items: [
        "Return (`↩`) quick-allow now applies only to a single plain command; multi-command OpenCode bash requests stay in the tray for review.",
        "Follows v43.0.0: replies bind to the exact request ID, destructive rules cover wrapped commands (`sh -c`, `kubectl delete`, `terraform destroy`), and single-session agents stay listed until exit.",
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
            body: "Allow (`↩`) or deny (`⌫`) over a local `0600` Unix socket with secrets redacted; switching to the terminal yields immediately.",
          },
          {
            title: "Guardrails against blind approval",
            body: "Rules flag destructive commands like `rm -rf`, `git push --force` and `sudo` with a red border and disabled `↩`.",
          },
          {
            title: "Nine agents, honest about limits",
            body: "Six report waits and turn red; Codex, Cursor and Antigravity have no wait hook, so Pulse never fakes a red lamp.",
          },
          {
            title: "Jump straight to the pane",
            body: "`⌘↩` focuses the exact pane in tmux, Zellij, WezTerm, kitty, iTerm2, Terminal, Ghostty 1.4+ or Warp.",
          },
          {
            title: "One flat tray, no clutter",
            body: "Ended sessions and one-shot `claude -p` runs stay out. No sub-views, auto-approval rules or cost counters—just four settings.",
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
            asOf: "v43.0.1",
          },
          {
            title: "Why is an agent not turning red?",
            body: "Open Settings → Agents, where each of the nine agents has a status row showing whether it reports waiting and the last event Pulse heard.",
            steps: [
              "Codex, Cursor and Google Antigravity do not report permission waits; their rows show running and at prompt only.",
              "If a hook row says “needs update” (for example, an older async Claude `PermissionRequest`), click Update so in-place approval works.",
              "For Droid, events defined in `~/.factory/hooks.json` override `~/.factory/settings.json` and will silence Pulse’s entry.",
            ],
            asOf: "v43.0.1",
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
            asOf: "v43.0.1",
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
      version: "v43.0.1",
      items: [
        "回车（`↩`）快捷放行改为只认单条普通命令；OpenCode 带多条命令的 bash 请求需在托盘查看后允许。",
        "承接 v43.0.0：答复绑定具体请求 ID，高危规则覆盖 `sh -c`、`kubectl delete` 等绕过写法，单会话 Agent 退出前不提前消失。",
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
            body: "走本机 `0600` Unix Socket 直接允许（`↩`）或拒绝（`⌫`）并自动打码密钥；切回终端立刻让路。",
          },
          {
            title: "堵住盲批的护栏",
            body: "规则自动拦下 `rm -rf`、`git push --force`、`sudo` 等高危命令：标红框并禁用回车。",
          },
          {
            title: "九个 Agent，不伪造红灯",
            body: "六个会报告等待并亮红灯；Codex、Cursor 与 Antigravity 无等待事件，只如实显示状态。",
          },
          {
            title: "直达那个分屏或窗格",
            body: "按 `⌘↩` 直达 tmux、Zellij、WezTerm、kitty、iTerm2、Terminal、Ghostty 1.4+ 或 Warp 对应窗格。",
          },
          {
            title: "平铺到底，绝不堆功能",
            body: "已结束会话与一次性 `claude -p` 不留残影；无二级页、无自动审批、无费用统计，仅四项设置。",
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
            asOf: "v43.0.1",
          },
          {
            title: "Agent 为什么没亮红灯？",
            body: "打开“设置 → Agent”，九个 Agent 各占一行，写明它会不会报告等待以及最近一次听到的事件。",
            steps: [
              "Codex、Cursor 和 Google Antigravity 不报告权限等待，只会显示运行中或停在提示符。",
              "若某行提示“需要更新”（例如旧版异步 Claude `PermissionRequest`），点一次更新即可启用原地审批。",
              "Factory Droid 若在 `~/.factory/hooks.json` 定义了同名事件，会覆盖 `~/.factory/settings.json` 里 Pulse 的那一条。",
            ],
            asOf: "v43.0.1",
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
            asOf: "v43.0.1",
          },
        ],
      },
    ],
  },
});
