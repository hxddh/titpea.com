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
      "A macOS menu-bar lamp for nine coding agents: see which conversation has finished, which one failed and which is waiting for you, then jump to its terminal.",
    eyebrow: "Menu-bar lamp for coding agents",
    headline: "See which agents are done, and which need you.",
    lead: "One lamp in the menu bar for nine coding agents. Each result says what was done; one key takes you to its terminal.",
    summary: "A menu-bar lamp for nine coding agents: what finished, what failed and what is waiting for you.",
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
        "No network connection: hooks only add lines to an event log on this Mac, and Git runs locally and read-only; no update check, no telemetry.",
      stays:
        "The event log, which holds your prompts, the snapshot and the settings stay on this Mac, readable only by you; what Git reports is kept only in memory.",
    },
    releaseHighlights: {
      version: "v46.0.0",
      written: "2026-12-25",
      items: [
        "Each finished turn shows what Git says it changed: files, lines, and whether it is committed.",
        "See changes (`⌘Y`) opens the files and their diff, line by line and read-only.",
        "It warns you when two agents share a folder, or edit the same file in different worktrees.",
      ],
    },
    visual: {
      kind: "menuBar",
      label: "Pulse",
      menubarLabel: "An illustration of the tray",
      glanceTitle: "",
      headerStatus: "1 new result",
      headerAgents: "2 running",
      sections: [
        {
          rows: [
            {
              title: "Upgrade Vite",
              meta: "Claude · web",
              state: "done",
              chip: "now",
              quote: "Vite is upgraded and all 214 tests pass. Two config files had to change.",
              facts: "Took 8m\u00a0· 3 files changed\u00a0· +120 −34\u00a0· not committed",
              actions: ["Go to terminal ↩", "Looked at ⌘D"],
            },
            { title: "Fix the flaky test", meta: "OpenCode · Bash · swift test", state: "running", chip: "14m" },
            { title: "Review failing CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2m" },
            { title: "2 quiet", state: "recent" },
          ],
        },
      ],
      footnotes: ["No network connection", "↩ go to terminal"],
      lampSentence: "Blue: there are results you have not looked at.",
      scenes: [
        {
          lamp: "running",
          headerStatus: "No new results",
          headerAgents: "3 running",
          lampSentence: "Green: agents are working and nothing needs you.",
          rows: [
            { title: "Fix the flaky test", meta: "OpenCode · Bash · swift test", state: "running", chip: "14m" },
            { title: "Upgrade Vite", meta: "Claude · Step 3 of 5 · Run the tests", state: "running", chip: "6m" },
            { title: "Review failing CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2m" },
            { title: "2 quiet", state: "recent" },
          ],
        },
        {
          lamp: "done",
          headerStatus: "1 new result",
          headerAgents: "2 running",
          lampSentence: "Blue: there are results you have not looked at.",
          rows: [
            {
              title: "Upgrade Vite",
              meta: "Claude · web",
              state: "done",
              chip: "now",
              quote: "Vite is upgraded and all 214 tests pass. Two config files had to change.",
              facts: "Took 8m\u00a0· 3 files changed\u00a0· +120 −34\u00a0· not committed",
              actions: ["Go to terminal ↩", "Looked at ⌘D"],
            },
            { title: "Fix the flaky test", meta: "OpenCode · Bash · swift test", state: "running", chip: "14m" },
            { title: "Review failing CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2m" },
            { title: "2 quiet", state: "recent" },
          ],
        },
        {
          lamp: "waiting",
          glanceTitle: "1",
          headerStatus: "1 needs you",
          headerAgents: "1 new result · 1 running",
          lampSentence: "Red: an agent is waiting on you.",
          rows: [
            {
              title: "Fix the flaky test",
              meta: "OpenCode · storefront",
              state: "waiting",
              chip: "now",
              quote: "git push origin fix/flaky-test",
              actions: ["Go to terminal ↩", "Ignore ⌘D"],
            },
            {
              title: "Upgrade Vite",
              meta: "Claude · Vite is upgraded and all 214 tests pass.",
              state: "done",
              chip: "3m",
            },
            { title: "Review failing CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2m" },
            { title: "2 quiet", state: "recent" },
          ],
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "Results first, then who is waiting",
        items: [
          {
            title: "Results wait for you",
            body: "A finished or failed turn stays blue until you look at it, with the agent’s last words and the time it took.",
          },
          {
            title: "What really changed",
            body: "Read from Git, not from the agent’s word: files, lines, and whether they are committed. `⌘Y` opens the diff.",
          },
          {
            title: "It only watches",
            body: "A wait turns the lamp red and quotes the request. Pulse never allows or denies it; you answer in the agent’s terminal.",
          },
          {
            title: "Nine agents, honest about limits",
            body: "Six report waits and turn red; Codex, Cursor and Antigravity have no usable wait event, so Pulse never fakes a red lamp.",
          },
          {
            title: "Jump straight to the pane",
            body: "`↩` focuses the exact pane in tmux, Zellij, WezTerm, kitty, iTerm2, Terminal, Ghostty 1.4+ or Warp.",
          },
          {
            title: "Quiet about short turns",
            body: "Only a turn of two minutes or more, or one that failed, sends a silent notification; those that arrive together become one.",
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
            body: "Connect from the setup card on first open, or turn an agent on in Settings → Agents. Pulse writes only each vendor’s documented hook, plugin or extension, and never touches the rest of a shared file.",
            steps: [
              "Every hook only listens, so none of them can answer a request for you.",
              "Copilot CLI, Google Antigravity and Factory Droid have only synchronous hooks; Pulse’s hook prints nothing there, so it never makes a decision for them.",
              "Turning an agent off restores its file byte for byte, or strips only Pulse’s entries if you edited the file afterwards.",
            ],
            asOf: "v46.0.0",
          },
          {
            title: "Why is an agent not turning red?",
            body: "Open Settings → Agents → Diagnostics, which shows whether each agent reports waits and the last event Pulse heard.",
            steps: [
              "Codex, Cursor and Google Antigravity do not report waits; they show only running, done and failed.",
              "If an agent says “Needs update”, click Update: Claude Code’s older `PermissionRequest` hook is one that needs it.",
              "For Droid, events defined in `~/.factory/hooks.json` override `~/.factory/settings.json` and will silence Pulse’s entry.",
            ],
            asOf: "v46.0.0",
          },
          {
            title: "How do I remove Pulse?",
            body: "Remove the hooks first, then quit Pulse and delete the app and its local folder.",
            steps: [
              "In Settings → Agents → Diagnostics, choose Disconnect all.",
              "Right-click the menu-bar icon and choose Quit Pulse.",
              "Drag `Pulse.app` to the Trash and delete `~/Library/Application Support/Pulse`.",
              "If Open at login was on, remove Pulse in System Settings → General → Login Items.",
            ],
            asOf: "v46.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Pulse",
    description:
      "支持九个编码 Agent 的 macOS 菜单栏状态灯：哪个对话做完了、哪个出错了、哪个在等你，一眼看清，再一键回到它的终端。",
    eyebrow: "编码 Agent 菜单栏状态灯",
    headline: "哪个 Agent 做完了，哪个在等你",
    lead: "菜单栏里一枚灯，看住九个编码 Agent。每个结果都写明做了什么，按一个键就回到它的终端。",
    summary: "九个编码 Agent 的菜单栏状态灯：谁做完了、谁出错了、谁在等你。",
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
      networkNote: "不连网络：hook 只往这台 Mac 上的事件日志里添行，Git 只在本机只读运行；不检查更新，没有遥测。",
      stays: "事件日志（其中有你的提示词）、快照和设置都只留在这台 Mac 上，只有你能读；Git 读到的改动只放在内存里。",
    },
    releaseHighlights: {
      version: "v46.0.0",
      items: [
        "每轮做完后写明 Git 看到的改动：几个文件、加减多少行、提交了没有。",
        "点“看改动”（`⌘Y`）打开只读窗口，逐行看每个文件的改动。",
        "两个 Agent 在同一个文件夹干活，或在不同 worktree 改了同一个文件时，会提醒你。",
      ],
    },
    visual: {
      kind: "menuBar",
      label: "Pulse",
      menubarLabel: "托盘示意图",
      glanceTitle: "",
      headerStatus: "1 个新结果",
      headerAgents: "2 个在跑",
      sections: [
        {
          rows: [
            {
              title: "升级 Vite",
              meta: "Claude · web",
              state: "done",
              chip: "刚刚",
              quote: "Vite 已升级，214 个测试全部通过，另改了两个配置文件。",
              facts: "用时 8分钟\u00a0· 改了\u00a03\u00a0个文件\u00a0· +120 −34\u00a0· 未提交",
              actions: ["去终端 ↩", "看过了 ⌘D"],
            },
            { title: "修好不稳定的测试", meta: "OpenCode · Bash · swift test", state: "running", chip: "14分钟" },
            { title: "查看失败的 CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2分钟" },
            { title: "2 个安静的", state: "recent" },
          ],
        },
      ],
      footnotes: ["不连网络", "↩ 去终端"],
      lampSentence: "蓝：有做完的结果还没看。",
      scenes: [
        {
          lamp: "running",
          headerStatus: "没有新结果",
          headerAgents: "3 个在跑",
          lampSentence: "绿：Agent 在工作，没有需要你的事。",
          rows: [
            { title: "修好不稳定的测试", meta: "OpenCode · Bash · swift test", state: "running", chip: "14分钟" },
            { title: "升级 Vite", meta: "Claude · 第 3 项，共 5 项 · 跑测试", state: "running", chip: "6分钟" },
            { title: "查看失败的 CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2分钟" },
            { title: "2 个安静的", state: "recent" },
          ],
        },
        {
          lamp: "done",
          headerStatus: "1 个新结果",
          headerAgents: "2 个在跑",
          lampSentence: "蓝：有做完的结果还没看。",
          rows: [
            {
              title: "升级 Vite",
              meta: "Claude · web",
              state: "done",
              chip: "刚刚",
              quote: "Vite 已升级，214 个测试全部通过，另改了两个配置文件。",
              facts: "用时 8分钟\u00a0· 改了\u00a03\u00a0个文件\u00a0· +120 −34\u00a0· 未提交",
              actions: ["去终端 ↩", "看过了 ⌘D"],
            },
            { title: "修好不稳定的测试", meta: "OpenCode · Bash · swift test", state: "running", chip: "14分钟" },
            { title: "查看失败的 CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2分钟" },
            { title: "2 个安静的", state: "recent" },
          ],
        },
        {
          lamp: "waiting",
          glanceTitle: "1",
          headerStatus: "1 个需要你",
          headerAgents: "1 个新结果 · 1 个在跑",
          lampSentence: "红：有 Agent 在等你。",
          rows: [
            {
              title: "修好不稳定的测试",
              meta: "OpenCode · storefront",
              state: "waiting",
              chip: "刚刚",
              quote: "git push origin fix/flaky-test",
              actions: ["去终端 ↩", "忽略 ⌘D"],
            },
            { title: "升级 Vite", meta: "Claude · Vite 已升级，214 个测试全部通过。", state: "done", chip: "3分钟" },
            { title: "查看失败的 CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2分钟" },
            { title: "2 个安静的", state: "recent" },
          ],
        },
      ],
    },
    sections: [
      {
        kind: "cards",
        id: "features",
        label: "先看结果，再看谁在等你",
        items: [
          {
            title: "结果等你来看",
            body: "做完或出错的回合一直亮蓝灯，直到你看过；旁边写着它最后说的话和用时。",
          },
          {
            title: "真的改了什么",
            body: "以 Git 为准，不听 Agent 自己说：改了几个文件、多少行、提交了没有。按 `⌘Y` 逐行看。",
          },
          {
            title: "只观察，不代答",
            body: "Agent 停下来等你时亮红灯，并引用请求原文。Pulse 不替你允许或拒绝，回答在它的终端里进行。",
          },
          {
            title: "九个 Agent，不伪造红灯",
            body: "六个会报告等待并亮红灯；Codex、Cursor 与 Antigravity 没有可用的等待事件，只如实显示状态。",
          },
          {
            title: "直达那个分屏或窗格",
            body: "按 `↩` 直达 tmux、Zellij、WezTerm、kitty、iTerm2、Terminal、Ghostty 1.4+ 或 Warp 的对应窗格。",
          },
          { title: "短任务不打扰", body: "只有跑了两分钟以上或出错的回合才发一条无声通知，同时到的合成一条。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "安装 hook 会改动什么？",
            body: "首次打开时在设置卡里点“连接”，或在“设置 → Agent”里逐个打开。Pulse 只写入厂商文档约定的 hook、插件或扩展位置，不动共享文件里的其余字节。",
            steps: [
              "所有 hook 都只听不答，不可能替你回应请求。",
              "Copilot CLI、Google Antigravity 与 Factory Droid 只有同步 hook；Pulse 的 hook 在那里什么也不输出，绝不替它们做决定。",
              "关掉某个 Agent 会逐字节还原它的文件；若你之后改过文件，只删除 Pulse 自己的条目。",
            ],
            asOf: "v46.0.0",
          },
          {
            title: "Agent 为什么没亮红灯？",
            body: "打开“设置 → Agent → 诊断”，那里写明每个 Agent 会不会报告等待，以及最近一次听到的事件。",
            steps: [
              "Codex、Cursor 和 Google Antigravity 不报告等待，只显示运行中、做完了和出错了。",
              "若某个 Agent 提示“需要更新”，点一次“更新”；Claude Code 旧版的 `PermissionRequest` hook 就需要更新。",
              "Factory Droid 若在 `~/.factory/hooks.json` 定义了同名事件，会覆盖 `~/.factory/settings.json` 里 Pulse 的那一条。",
            ],
            asOf: "v46.0.0",
          },
          {
            title: "怎样卸载 Pulse？",
            body: "先断开所有 hook，再退出应用并删掉应用和本机数据目录。",
            steps: [
              "在“设置 → Agent → 诊断”里选“全部断开”。",
              "右键菜单栏图标，选“退出 Pulse”。",
              "把 `Pulse.app` 拖进废纸篓，再删除 `~/Library/Application Support/Pulse`。",
              "开过“登录时打开”的话，再到“系统设置 → 通用 → 登录项”里移除 Pulse。",
            ],
            asOf: "v46.0.0",
          },
        ],
      },
    ],
  },
});
