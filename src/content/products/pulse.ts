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
      "A macOS menu-bar lamp for eight coding agents: see which has finished, failed or is waiting for you, read its reply and diff, then jump to its terminal.",
    eyebrow: "Menu-bar lamp for coding agents",
    headline: "See which agents are done, and which need you.",
    lead: "One lamp in the menu bar of an Apple silicon Mac, for eight coding agents. Read what each one said and changed, then go to its terminal with one key.",
    summary: "A menu-bar lamp for eight coding agents: what finished, what failed and what is waiting for you.",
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
        "No network connection: hooks only write to a database on this Mac, and Git runs locally and read-only; no update check, no telemetry.",
      stays:
        "Prompts, replies and diffs from about the last day sit in a database on this Mac that only you can read; settings stay here too.",
    },
    releaseHighlights: {
      version: "v48.0.0",
      written: "2026-12-25",
      items: [
        "`⌘Z` takes back a Mark Seen, and results you marked in the last 24 hours stay in a list with their diffs.",
        "A result warns you when another agent changed the same file in a different worktree.",
        "It now needs macOS {min:macos}, on Apple silicon; stay on the version you have if your Mac runs an older system.",
      ],
    },
    visual: {
      kind: "menuBar",
      label: "Pulse",
      menubarLabel: "An illustration",
      glanceTitle: "",
      headerStatus: "1 ready to review",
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
              facts: "npm test passed\u00a0· 8m\u00a0· 3 files\u00a0· +120 −34\u00a0· Uncommitted",
              actions: ["Go to Terminal ↩", "Mark Seen ⌘D"],
            },
            { title: "Fix the flaky test", meta: "OpenCode · Bash · swift test", state: "running", chip: "14m" },
            { title: "Review failing CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2m" },
            { title: "2 quiet", state: "recent" },
          ],
        },
      ],
      footnotes: ["/ Filter", "Space Review", "↩ Jump", "⌘D Done", "⌘Z Undo"],
      lampSentence: "1 result ready to review",
      scenes: [
        {
          lamp: "running",
          headerStatus: "3 running",
          lampSentence: "3 agents running",
          rows: [
            { title: "Fix the flaky test", meta: "OpenCode · Bash · swift test", state: "running", chip: "14m" },
            { title: "Upgrade Vite", meta: "Claude · Step 3 of 5 · Run the tests", state: "running", chip: "6m" },
            { title: "Review failing CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2m" },
            { title: "2 quiet", state: "recent" },
          ],
        },
        {
          lamp: "done",
          headerStatus: "1 ready to review",
          headerAgents: "2 running",
          lampSentence: "1 result ready to review",
          rows: [
            {
              title: "Upgrade Vite",
              meta: "Claude · web",
              state: "done",
              chip: "now",
              quote: "Vite is upgraded and all 214 tests pass. Two config files had to change.",
              facts: "npm test passed\u00a0· 8m\u00a0· 3 files\u00a0· +120 −34\u00a0· Uncommitted",
              actions: ["Go to Terminal ↩", "Mark Seen ⌘D"],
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
          headerAgents: "1 ready · 1 running",
          lampSentence: "1 agent needs you",
          rows: [
            {
              title: "Fix the flaky test",
              meta: "OpenCode · storefront",
              state: "waiting",
              chip: "now",
              quote: "git push origin fix/flaky-test",
              actions: ["Go to Terminal ↩", "Dismiss ⌘D"],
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
            body: "A finished or failed turn stays blue until you mark it seen, with its time and test result. `⌘Z` takes that back.",
          },
          {
            title: "Review without leaving",
            body: "`Space` opens the full reply; `⌘Y` opens the diff. It comes from Git and counts only what this turn changed.",
          },
          {
            title: "It only watches",
            body: "A wait turns the lamp red and quotes the request. Pulse never allows or denies it; you answer in the agent’s terminal.",
          },
          {
            title: "Eight agents, honest about limits",
            body: "Claude Code, OpenCode, Qwen Code, Copilot CLI, Pi and Droid turn red when they wait. Codex and Cursor report no waits, so Pulse never fakes one.",
          },
          {
            title: "Jump straight to the pane",
            body: "`↩` focuses the exact pane in tmux, Zellij, WezTerm, kitty, iTerm2, Terminal, Ghostty 1.4+ or Warp.",
          },
          {
            title: "Quiet about short turns",
            body: "A result notifies you, silently, only if the turn took two minutes or failed; those that arrive together become one.",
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
            body: "Click Connect in the panel, or turn an agent on in Settings → Agents. Pulse writes only its own hook or plugin entries and leaves the rest of a shared file alone.",
            steps: [
              "Every hook only listens, so none of them can answer a request for you.",
              "When a hook leaves something out, or a run stops without a word, Pulse can read it from Claude Code’s and Codex’s own session files, read-only; Settings → General turns this off.",
              "Turning an agent off restores its file byte for byte, or strips only Pulse’s entries if you edited the file afterwards.",
            ],
            asOf: "v48.0.0",
          },
          {
            title: "Why is an agent not turning red?",
            body: "Open Settings → Agents → Diagnostics, which shows which agents do not report waits and the last event Pulse heard from each.",
            steps: [
              "Codex and Cursor do not report waits; they show only running, done and failed.",
              "If an agent says “Needs update”, click Update; hooks from an older Pulse may need it.",
              "Test Connection, in the same place, checks that events reach Pulse.",
            ],
            asOf: "v48.0.0",
          },
          {
            title: "How do I remove Pulse?",
            body: "Remove the hooks first, then quit Pulse and delete the app and its local folder.",
            steps: [
              "In Settings → Agents → Diagnostics, choose Disconnect All. If you installed the `pulse` command, remove it in Settings → General.",
              "Right-click the menu-bar icon and choose Quit Pulse.",
              "Drag `Pulse.app` to the Trash and delete `~/Library/Application Support/Pulse`.",
              "If Launch at Login was on, remove Pulse in System Settings → General → Login Items.",
            ],
            asOf: "v48.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Pulse",
    description:
      "支持八个编码 Agent 的 macOS 菜单栏状态灯：哪个做完了、出错了、在等你，一眼看清；读完它的回复和改动，再一键回到终端。",
    eyebrow: "编码 Agent 菜单栏状态灯",
    headline: "哪个 Agent 做完了，哪个在等你",
    lead: "Apple 芯片 Mac 的菜单栏里一枚灯，看住八个编码 Agent。先读它说了什么、改了什么，再按一个键回到它的终端。",
    summary: "八个编码 Agent 的菜单栏状态灯：谁做完了、谁出错了、谁在等你。",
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
      networkNote: "不连网络：hook 只写入这台 Mac 上的数据库，Git 只在本机只读运行；不检查更新，没有遥测。",
      stays: "最近一天左右的提示词、回复和代码改动，存在这台 Mac 上只有你能读的数据库里；设置也只留在本机。",
    },
    releaseHighlights: {
      version: "v48.0.0",
      items: [
        "验收错了按 `⌘Z` 撤回；24 小时内验收过的结果连同改动都还能翻看。",
        "另一个 worktree 里的 Agent 改了同一个文件时，结果顶部会提醒你。",
        "现在需要 macOS {min:macos} 和 Apple 芯片；系统较旧的 Mac 请留在现有版本。",
      ],
    },
    visual: {
      kind: "menuBar",
      label: "Pulse",
      menubarLabel: "示意图",
      glanceTitle: "",
      headerStatus: "1 个待验收",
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
              facts: "npm test 通过\u00a0· 用时 8分钟\u00a0· 改了\u00a03\u00a0个文件\u00a0· +120 −34\u00a0· 未提交",
              actions: ["去终端 ↩", "验收 ⌘D"],
            },
            { title: "修好不稳定的测试", meta: "OpenCode · Bash · swift test", state: "running", chip: "14分钟" },
            { title: "查看失败的 CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2分钟" },
            { title: "2 个安静的", state: "recent" },
          ],
        },
      ],
      footnotes: ["/ 筛选", "Space 审阅", "↩ 跳转", "⌘D 验收", "⌘Z 撤销"],
      lampSentence: "1 个结果待验收",
      scenes: [
        {
          lamp: "running",
          headerStatus: "3 个运行中",
          lampSentence: "3 个 Agent 运行中",
          rows: [
            { title: "修好不稳定的测试", meta: "OpenCode · Bash · swift test", state: "running", chip: "14分钟" },
            { title: "升级 Vite", meta: "Claude · 第 3 项，共 5 项 · 跑测试", state: "running", chip: "6分钟" },
            { title: "查看失败的 CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2分钟" },
            { title: "2 个安静的", state: "recent" },
          ],
        },
        {
          lamp: "done",
          headerStatus: "1 个待验收",
          headerAgents: "2 个在跑",
          lampSentence: "1 个结果待验收",
          rows: [
            {
              title: "升级 Vite",
              meta: "Claude · web",
              state: "done",
              chip: "刚刚",
              quote: "Vite 已升级，214 个测试全部通过，另改了两个配置文件。",
              facts: "npm test 通过\u00a0· 用时 8分钟\u00a0· 改了\u00a03\u00a0个文件\u00a0· +120 −34\u00a0· 未提交",
              actions: ["去终端 ↩", "验收 ⌘D"],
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
          headerAgents: "1 个待验收 · 1 个在跑",
          lampSentence: "1 个 Agent 需要你",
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
            body: "做完或出错的回合一直亮蓝灯，直到你点“验收”；旁边写着用时和测试结果。验收错了，按 `⌘Z` 撤回。",
          },
          {
            title: "不用离开就能审",
            body: "按 `Space` 看完整回复，按 `⌘Y` 逐行看改动。改动以 Git 为准，只算这一轮的。",
          },
          {
            title: "只观察，不代答",
            body: "Agent 停下来等你时亮红灯，并引用请求原文。Pulse 不替你允许或拒绝，回答在它的终端里进行。",
          },
          {
            title: "八个 Agent，不伪造红灯",
            body: "Claude Code、OpenCode、Qwen Code、Copilot CLI、Pi 和 Droid 等你时会亮红灯。Codex 与 Cursor 不报告等待，Pulse 就不假装知道。",
          },
          {
            title: "直达那个分屏或窗格",
            body: "按 `↩` 直达 tmux、Zellij、WezTerm、kitty、iTerm2、Terminal、Ghostty 1.4+ 或 Warp 的对应窗格。",
          },
          { title: "短任务不打扰", body: "回合跑满两分钟或出错时才发通知，不出声；同时到的合成一条。" },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "安装 hook 会改动什么？",
            body: "在面板里点“一键连接”，或在“设置 → Agent”里逐个打开。Pulse 只写入自己的 hook 或插件条目，不动共享文件里的其他内容。",
            steps: [
              "所有 hook 都只听不答，不可能替你回应请求。",
              "hook 漏报了信息，或任务悄悄中断时，Pulse 可以从 Claude Code 和 Codex 自己的会话文件里只读补全；在“设置 → 通用”里可以关掉。",
              "关掉某个 Agent 会逐字节还原它的文件；若你之后改过文件，只删除 Pulse 自己的条目。",
            ],
            asOf: "v48.0.0",
          },
          {
            title: "Agent 为什么没亮红灯？",
            body: "打开“设置 → Agent → 诊断”，那里写明哪些 Agent 不报告等待，以及最近一次听到的事件。",
            steps: [
              "Codex 和 Cursor 不报告等待，只显示运行中、做完了和出错了。",
              "若某个 Agent 提示“需要更新”，点一次“更新”；旧版 Pulse 装的 hook 可能需要更新。",
              "同一处的“测试连接”可以检查事件能不能送到 Pulse。",
            ],
            asOf: "v48.0.0",
          },
          {
            title: "怎样卸载 Pulse？",
            body: "先断开所有 hook，再退出应用并删掉应用和本机数据目录。",
            steps: [
              "在“设置 → Agent → 诊断”里选“全部断开”。装过 `pulse` 命令的话，再到“设置 → 通用”里移除。",
              "右键菜单栏图标，选“退出 Pulse”。",
              "把 `Pulse.app` 拖进废纸篓，再删除 `~/Library/Application Support/Pulse`。",
              "开过“登录时自动打开”的话，再到“系统设置 → 通用 → 登录项”里移除 Pulse。",
            ],
            asOf: "v48.0.0",
          },
        ],
      },
    ],
  },
});
