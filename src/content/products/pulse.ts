import { defineProduct } from "../schema";

export default defineProduct({
  slug: "pulse",
  line: "agents",
  type: "mac",
  platforms: [{ id: "macos", min: "26", intel: false }],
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
      "A macOS menu-bar lamp for eight coding agents: see which has finished, failed or is waiting for you, read its reply and diff, answer Claude Code, or jump to the terminal.",
    eyebrow: "Menu-bar lamp for coding agents",
    headline: "See which agents are done, and which need you.",
    lead: "One lamp in the menu bar for eight coding agents. Read what each one said and changed, answer Claude Code’s requests, or go to the terminal with one key.",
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
        "No network connection: hooks talk to Pulse on this Mac and Git runs locally; no update check, no telemetry.",
      stays:
        "Prompts, replies and diffs sit in a database on this Mac that only you can read; results you marked seen are kept for 14 days.",
    },
    releaseHighlights: {
      version: "v49.0.0",
      written: "2026-12-26",
      items: [
        "Pulse can now act, not only watch: answer Claude Code’s permission requests, send or queue a prompt, stage or revert a file.",
        "These controls are on from the start, also after an update; turn them off in Settings → General.",
        "A window of its own, the Workbench, holds the reply, the diff and live terminal output, with 14 days of history to search.",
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
              meta: "OpenCode · web",
              state: "done",
              chip: "now",
              quote: "Vite is upgraded and all 214 tests pass. Two config files had to change.",
              facts: "npm test passed\u00a0· 8m\u00a0· 3\u00a0files\u00a0· +120 −34\u00a0· Uncommitted",
              actions: ["Go to Terminal ↩", "Mark Seen ⌘D"],
            },
            { title: "Fix the flaky test", meta: "Claude · Bash · swift test", state: "running", chip: "14m" },
            { title: "Review failing CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2m" },
            { title: "2 quiet", state: "recent" },
          ],
        },
      ],
      footnotes: ["Space Workbench", "↩ Jump", "⌘D Seen"],
      lampSentence: "1 result ready to review",
      scenes: [
        {
          lamp: "running",
          headerStatus: "3 running",
          lampSentence: "3 agents running",
          rows: [
            { title: "Fix the flaky test", meta: "Claude · Bash · swift test", state: "running", chip: "14m" },
            { title: "Upgrade Vite", meta: "OpenCode · Step 3 of 5 · Run the tests", state: "running", chip: "6m" },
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
              meta: "OpenCode · web",
              state: "done",
              chip: "now",
              quote: "Vite is upgraded and all 214 tests pass. Two config files had to change.",
              facts: "npm test passed\u00a0· 8m\u00a0· 3\u00a0files\u00a0· +120 −34\u00a0· Uncommitted",
              actions: ["Go to Terminal ↩", "Mark Seen ⌘D"],
            },
            { title: "Fix the flaky test", meta: "Claude · Bash · swift test", state: "running", chip: "14m" },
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
              meta: "Claude · storefront",
              state: "waiting",
              chip: "now",
              quote: "git push origin fix/flaky-test",
              actions: ["Approve", "Deny"],
            },
            {
              title: "Upgrade Vite",
              meta: "OpenCode · Vite is upgraded and all 214 tests pass.",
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
            body: "A finished turn stays blue, a failed one orange, until you mark it seen. `⌘Z` takes that back.",
          },
          {
            title: "Review in its own window",
            body: "`Space` opens the Workbench with the full reply; `⌘Y` opens the diff. It comes from Git and counts only what this turn changed.",
          },
          {
            title: "Answer Claude Code",
            body: "Approve or deny its permission requests in Pulse or from the notification. Unanswered, a request goes back to the terminal after 45 seconds.",
          },
          {
            title: "Send the next prompt",
            body: "In tmux, WezTerm, kitty and iTerm2, send a follow-up, stop a run, or queue a prompt for when the turn ends.",
          },
          {
            title: "Eight agents, honest about limits",
            body: "Claude Code, OpenCode, Qwen Code, Copilot CLI, Pi and Droid turn red when they wait. Codex and Cursor report no waits, so Pulse never fakes one.",
          },
          {
            title: "Jump straight to the pane",
            body: "`↩` focuses the exact pane in tmux, Zellij, WezTerm, kitty, iTerm2, Terminal, Ghostty 1.4+ or Warp.",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "FAQ",
        items: [
          {
            title: "Can Pulse answer for me or change my code?",
            body: "Only when you press a button or queue a prompt. The three controls that do it are on from the start; turn them off in Settings → General.",
            steps: [
              "Interactive Approval answers Claude Code’s permission requests. After changing it, or after an update, click Update for Claude Code in Settings → Agents.",
              "Terminal Control Bridge types your prompts into the agent’s terminal and sends Ctrl-C.",
              "Stage & Safe Revert changes the repository. A revert undoes every uncommitted edit in that file, yours too, and first makes a backup.",
            ],
            asOf: "v49.0.0",
          },
          {
            title: "Why is an agent not turning red?",
            body: "Open Settings → Agents → Diagnostics, which shows which agents do not report waits and the last event Pulse heard from each.",
            steps: [
              "Codex and Cursor do not report waits; they show only running, done and failed.",
              "If an agent says “Needs update”, click Update; hooks from an older Pulse may need it.",
              "Test Connection, in the same place, checks that events reach Pulse.",
            ],
            asOf: "v49.0.0",
          },
          {
            title: "How do I remove Pulse?",
            body: "Remove the hooks first, then quit Pulse and delete the app and its local folder.",
            steps: [
              "In Settings → Agents → Diagnostics, choose Disconnect All; its own entries leave each agent’s settings file, and nothing else does. If you installed the `pulse` command, remove it in Settings → General.",
              "Right-click the menu-bar icon and choose Quit Pulse.",
              "Drag `Pulse.app` to the Trash and delete `~/Library/Application Support/Pulse`.",
              "If Launch at Login was on, remove Pulse in System Settings → General → Login Items.",
            ],
            asOf: "v49.0.0",
          },
        ],
      },
    ],
  },
  zh: {
    title: "Pulse",
    description:
      "支持八个编码 Agent 的 macOS 菜单栏状态灯：哪个做完了、出错了、在等你，一眼看清；读它的回复和改动，回应 Claude Code 的请求，或一键回到终端。",
    eyebrow: "编码 Agent 菜单栏状态灯",
    headline: "哪个 Agent 做完了，哪个在等你",
    lead: "菜单栏里一枚灯，看住八个编码 Agent。读回复，看改动，回应 Claude Code 的请求，或一键回到终端。",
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
      networkNote: "不连网络：hook 只和这台 Mac 上的 Pulse 通信，Git 只在本机运行；不检查更新，没有遥测。",
      stays: "提示词、回复和代码改动存在这台 Mac 上只有你能读的数据库里；验收过的结果保留 14 天。",
    },
    releaseHighlights: {
      version: "v49.0.0",
      items: [
        "Pulse 不再只是观察：可以回应 Claude Code 的权限请求，发送或排队下一条指令，暂存或回滚单个文件。",
        "这些功能一开始就开着，升级后也一样；不想用的到“设置 → 通用”里关掉。",
        "新增独立的“工作台”窗口，回复、改动和终端实时输出都在里面，还能搜索 14 天的历史。",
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
              meta: "OpenCode · web",
              state: "done",
              chip: "刚刚",
              quote: "Vite 已升级，214 个测试全部通过，另改了两个配置文件。",
              facts: "npm test 通过\u00a0· 用时 8分钟\u00a0· 改了\u00a03\u00a0个文件\u00a0· +120 −34\u00a0· 未提交",
              actions: ["去终端 ↩", "验收 ⌘D"],
            },
            { title: "修好不稳定的测试", meta: "Claude · Bash · swift test", state: "running", chip: "14分钟" },
            { title: "查看失败的 CI", meta: "Codex · Bash · gh run view", state: "running", chip: "2分钟" },
            { title: "2 个安静的", state: "recent" },
          ],
        },
      ],
      footnotes: ["Space 工作台", "↩ 跳转", "⌘D 验收"],
      lampSentence: "1 个结果待验收",
      scenes: [
        {
          lamp: "running",
          headerStatus: "3 个运行中",
          lampSentence: "3 个 Agent 运行中",
          rows: [
            { title: "修好不稳定的测试", meta: "Claude · Bash · swift test", state: "running", chip: "14分钟" },
            { title: "升级 Vite", meta: "OpenCode · 第 3 项，共 5 项 · 跑测试", state: "running", chip: "6分钟" },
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
              meta: "OpenCode · web",
              state: "done",
              chip: "刚刚",
              quote: "Vite 已升级，214 个测试全部通过，另改了两个配置文件。",
              facts: "npm test 通过\u00a0· 用时 8分钟\u00a0· 改了\u00a03\u00a0个文件\u00a0· +120 −34\u00a0· 未提交",
              actions: ["去终端 ↩", "验收 ⌘D"],
            },
            { title: "修好不稳定的测试", meta: "Claude · Bash · swift test", state: "running", chip: "14分钟" },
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
              meta: "Claude · storefront",
              state: "waiting",
              chip: "刚刚",
              quote: "git push origin fix/flaky-test",
              actions: ["批准", "拒绝"],
            },
            { title: "升级 Vite", meta: "OpenCode · Vite 已升级，214 个测试全部通过。", state: "done", chip: "3分钟" },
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
            body: "做完的回合一直亮蓝灯，出错的亮橙灯，直到你点“验收”。验收错了，按 `⌘Z` 撤回。",
          },
          {
            title: "在单独的窗口里审",
            body: "按 `Space` 打开工作台看完整回复，按 `⌘Y` 逐行看改动。改动以 Git 为准，只算这一轮的。",
          },
          {
            title: "直接回应 Claude Code",
            body: "它请求权限时，在 Pulse 或通知里批准或拒绝。45 秒没理会，就交还给终端。",
          },
          {
            title: "发出下一条指令",
            body: "在 tmux、WezTerm、kitty 和 iTerm2 里，可以追问、中止，或排好下一条，等这轮做完自动发送。",
          },
          {
            title: "八个 Agent，不伪造红灯",
            body: "Claude Code、OpenCode、Qwen Code、Copilot CLI、Pi 和 Droid 等你时会亮红灯。Codex 与 Cursor 不报告等待，Pulse 就不假装知道。",
          },
          {
            title: "直达那个分屏或窗格",
            body: "按 `↩` 直达 tmux、Zellij、WezTerm、kitty、iTerm2、Terminal、Ghostty 1.4+ 或 Warp 的对应窗格。",
          },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        label: "常见问题",
        items: [
          {
            title: "它会替我回应，或改我的代码吗？",
            body: "只有你按下按钮，或排好了下一条指令时才会。做这些事的三个开关一开始就开着，可以在“设置 → 通用”里关掉。",
            steps: [
              "“同步权限审批”用来回应 Claude Code 的权限请求。改过这个开关或升级之后，到“设置 → Agent”里给 Claude Code 点一次“更新”。",
              "“终端控制桥”把你写的指令输入到 Agent 的终端，也用来发送 Ctrl-C。",
              "“暂存与安全回滚”会改动仓库。回滚会撤掉这个文件里所有未提交的改动，包括你自己的，撤之前先备份。",
            ],
            asOf: "v49.0.0",
          },
          {
            title: "Agent 为什么没亮红灯？",
            body: "打开“设置 → Agent → 诊断”，那里写明哪些 Agent 不报告等待，以及最近一次听到的事件。",
            steps: [
              "Codex 和 Cursor 不报告等待，只显示运行中、做完了和出错了。",
              "若某个 Agent 提示“需要更新”，点一次“更新”；旧版 Pulse 装的 hook 可能需要更新。",
              "同一处的“测试连接”可以检查事件能不能送到 Pulse。",
            ],
            asOf: "v49.0.0",
          },
          {
            title: "怎样卸载 Pulse？",
            body: "先断开所有 hook，再退出应用并删掉应用和本机数据目录。",
            steps: [
              "在“设置 → Agent → 诊断”里选“全部断开”，只会从各个 Agent 的配置文件里去掉 Pulse 自己的条目。装过 `pulse` 命令的话，再到“设置 → 通用”里移除。",
              "右键菜单栏图标，选“退出 Pulse”。",
              "把 `Pulse.app` 拖进废纸篓，再删除 `~/Library/Application Support/Pulse`。",
              "开过“登录时自动打开”的话，再到“系统设置 → 通用 → 登录项”里移除 Pulse。",
            ],
            asOf: "v49.0.0",
          },
        ],
      },
    ],
  },
});
